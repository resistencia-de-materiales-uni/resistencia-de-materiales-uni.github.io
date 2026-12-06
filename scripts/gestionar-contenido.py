#!/usr/bin/env python3
"""Motor piloto 6D.3: operaciones sobre catálogos Git, sin credenciales ni Firestore.
La rama de pruebas nunca se despliega. El registro de retiradas es preparatorio:
la cola de producción deberá respetarlo antes de habilitar las retiradas en main.
"""
import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
import re
import sys

spec = importlib.util.spec_from_file_location('integracion', Path(__file__).with_name('integrar-aporte.py'))
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)
pub, tikz = mod.pub, mod.tikz
SECTIONS = pub.SECTIONS
RETIROS = 'data/retiros-github.json'
EDIT = 'firebase-KQ717j0lmGgtuoWpG8Fd'
DELETE = 'firebase-Pv6yzelVz8XMZEt8wJP3'
NEW_TIKZ = r'''<script type="text/tikz">
\begin{tikzpicture}
\draw[thick] (0,0) rectangle (4,1);
\draw[->,thick,red] (2,1)--(2,2) node[above] {$F$};
\end{tikzpicture}
</script>'''

def require(ok, msg):
    if not ok: raise ValueError(msg)

def digest(raw): return hashlib.sha256(raw).hexdigest()
def encode(obj): return (json.dumps(obj,ensure_ascii=False,indent=2)+'\n').encode()
def path(root, rel): return pub.safe_path(root, rel)
def read(root, rel): return path(root,rel).read_bytes()
def catalog(root,s):
    require(s in SECTIONS,'Sección inválida.')
    records=pub.load_json(path(root,f'data/{s}.json'))
    require(isinstance(records,list) and all(isinstance(e,dict) and isinstance(e.get('id'),str) for e in records),'Catálogo inválido.')
    require(len({e['id'] for e in records})==len(records),'IDs duplicados.')
    return records

def locate(root,s,ident):
    records=catalog(root,s)
    matches=[e for e in records if e['id']==ident]
    require(len(matches)==1,'El elemento no existe o es ambiguo.')
    e=matches[0]; rel=e.get('ruta','')
    require(re.fullmatch(r'firebase-[A-Za-z0-9_-]{1,100}',ident),'El piloto solo edita o retira material transferido.')
    require(isinstance(rel,str) and tikz.RUTA.fullmatch(rel) and Path(rel).stem==ident and rel.startswith(s+'/'),'Ruta de Markdown inválida.')
    if s=='articulos': require(rel==f'articulos/{e.get("unidad")}/{ident}.md','Unidad/ruta inconsistente.')
    return records,e,rel

def fingerprint(root,s,ident):
    _,e,rel=locate(root,s,ident)
    return digest(encode(e)+b'\0'+read(root,rel))

def figures(md):
    require(isinstance(md,str) and 0<len(md.strip())<=60000 and len(md)<=60000 and '\x00' not in md,'Markdown inválido.')
    require(not re.search(r'<\s*/?\s*script\b',tikz.PATRON.sub('',md),re.I),'Script no permitido.')
    codes=tikz.extraer(md) if tikz.PATRON.search(md) else []
    return {digest(c.encode())+'.svg':c for c in codes}

def group_records(root,s,group):
    records=catalog(root,s); key='tipo' if s=='examenes' else 'unidad'
    require(isinstance(group,str) and any(e.get(key)==group for e in records),'Grupo inexistente.')
    members=[(e['id'],e) for e in records if e.get(key)==group]
    if s=='articulos':
        members=[('articulo:'+i,e) for i,e in members]
        docs=pub.load_json(path(root,'data/documentos.json'))
        members += [('documento:'+e['id'],e) for e in docs if e.get('ubicacion')==group]
    require(len({i for i,_ in members})==len(members),'Identificadores duplicados en el grupo.')
    return members

def group_version(root,s,group):
    return digest(encode(group_records(root,s,group)))

def plan(root):
    _,e,rel=locate(root,'articulos',EDIT)
    _,d,_=locate(root,'articulos',DELETE)
    require(e['titulo']=='Prueba de publicación automática 3' and d['titulo']=='Prueba de publicación automática 2','Los artículos de prueba han cambiado de nombre; se cancela el piloto.')
    md=read(root,rel).decode()+'\n\n### Verificación editorial (piloto)\n\n'+NEW_TIKZ+'\n\n*Figura 3. Prueba de actualización vectorial.*\n'
    group=e['unidad']; members=group_records(root,'articulos',group)
    ids=['articulo:'+EDIT]+[i for i,_ in members if i!='articulo:'+EDIT]
    return {'edit':{'section':'articulos','id':EDIT,'expected':fingerprint(root,'articulos',EDIT),'title':e['titulo']+' — edición piloto','markdown':md},
            'delete':{'section':'articulos','id':DELETE,'expected':fingerprint(root,'articulos',DELETE)},
            'order':{'section':'articulos','group':group,'expected':group_version(root,'articulos',group),'ids':ids}}

def compile_plan(root,out,imagen):
    p=plan(root); codes=figures(p['edit']['markdown']);out.mkdir(parents=True,exist_ok=False)
    for name,code in codes.items():
        existing=path(root,mod.CARPETA+'/'+name)
        raw=tikz.validar_svg(existing.read_bytes()) if existing.is_file() else tikz.compilar(code,imagen)
        (out/name).write_bytes(raw)
        print('SVG validado: '+name,flush=True)
    (out/'plan.json').write_bytes(encode(p))

def apply(root,p,svgdir):
    edit,delete,order=(p[k] for k in ('edit','delete','order'))
    s,ident=edit['section'],edit['id']; ds,did=delete['section'],delete['id']; os,group=order['section'],order['group']
    require((s,ident)!=(ds,did),'Edición y retiro incompatibles.')
    require(fingerprint(root,s,ident)==edit['expected'],'Conflicto: el Markdown o metadatos cambiaron antes de editar.')
    require(fingerprint(root,ds,did)==delete['expected'],'Conflicto: el material cambió antes de retirar.')
    require(group_version(root,os,group)==order['expected'],'Conflicto: el grupo cambió antes de reordenar.')
    title=edit['title'];require(isinstance(title,str) and 3<=len(title.strip())<=100 and not any(c in '<>&' or ord(c)<32 for c in title),'Título inválido.')
    codes=figures(edit['markdown']); require({f.name for f in svgdir.iterdir()}==set(codes)|{'plan.json'},'Artefacto de figuras incompleto o inesperado.')
    svg={}
    for n in codes:
        f=svgdir/n;require(f.is_file() and not f.is_symlink() and f.stat().st_size<=tikz.MAX_SVG,'SVG no válido.')
        raw=tikz.validar_svg(f.read_bytes());dst=path(root,mod.CARPETA+'/'+n)
        require(not dst.exists() or dst.read_bytes()==raw,'Colisión SVG.')
        svg[n]=raw
    members=group_records(root,os,group); ids=order['ids']; require(isinstance(ids,list) and len(ids)==len(members) and set(ids)=={i for i,_ in members},'El orden no es una permutación exacta del grupo.')
    records={x:catalog(root,x) for x in set([s,ds,os])}
    _,_,rel=locate(root,s,ident);_,_,drel=locate(root,ds,did)
    # No borrar un archivo utilizado por otro registro, ni referencias de navegación.
    for sec in SECTIONS:
        for e in catalog(root,sec):
            if sec==ds and e['id']==did: continue
            require(drel not in [e.get(k) for k in ('ruta','enunciadoRuta','enunciadoPdfRuta','solucionPdfRuta')],'Archivo compartido; retiro cancelado.')
            require(e.get('ejercicioId')!=did,'Otro artículo enlaza este ejercicio; retiro cancelado.')
    tomb=path(root,RETIROS); removed=pub.load_json(tomb) if tomb.exists() else {}
    require(isinstance(removed,dict) and did not in removed,'Registro de retiradas inválido o ID ya retirado.')
    # Preparar cambios antes de escribir. Mantener metadatos, autor, ruta y fecha.
    e=next(e for e in records[s] if e['id']==ident);e['titulo']=title;e['revision']=digest(edit['markdown'].encode())[:16]
    records[ds]=[e for e in records[ds] if e['id']!=did]
    removed[did]={'seccion':ds,'revision_anterior':delete['expected']}
    docs=None
    if os=='articulos': docs=pub.load_json(path(root,'data/documentos.json'))
    ranks={i:n for n,i in enumerate(ids)}
    for e in records[os]:
        key='articulo:'+e['id'] if os=='articulos' else e['id']
        if key in ranks:e['orden']=ranks[key]
    if docs is not None:
        for e in docs:
            if 'documento:'+e['id'] in ranks:e['orden']=ranks['documento:'+e['id']]
    path(root,rel).write_bytes(edit['markdown'].encode());path(root,drel).unlink()
    for sec,rows in records.items():path(root,f'data/{sec}.json').write_bytes(encode(rows))
    if docs is not None and docs!=pub.load_json(path(root,'data/documentos.json')):path(root,'data/documentos.json').write_bytes(encode(docs))
    tomb.write_bytes(encode(removed))
    for n,raw in svg.items():
        dst=path(root,mod.CARPETA+'/'+n);dst.parent.mkdir(parents=True,exist_ok=True)
        if not dst.exists():dst.write_bytes(raw)
    print('Edición, retirada y orden registrados. SVG compartidos conservados. Sin despliegue.')

def main():
    p=argparse.ArgumentParser();p.add_argument('modo',choices=['compilar','integrar']);p.add_argument('--root',type=Path,required=True);p.add_argument('--artefacto',type=Path,required=True);p.add_argument('--imagen',default='mc325-tikz-piloto:local');a=p.parse_args();root=a.root.resolve()
    if a.modo=='compilar':compile_plan(root,a.artefacto,a.imagen)
    else:
        expected=plan(root);actual=pub.load_json(a.artefacto/'plan.json');require(actual==expected,'El plan no coincide con el código confiable y el commit de partida.');apply(root,actual,a.artefacto)

if __name__=='__main__':
    try:main()
    except (ValueError,pub.Invalid,OSError,KeyError,TypeError) as e:
        print('ERROR: '+str(e),file=sys.stderr);sys.exit(1)
