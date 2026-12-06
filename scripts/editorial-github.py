#!/usr/bin/env python3
"""6D.3.2: cola editorial inmutable, revisión optimista y compilación aislada."""
import argparse, hashlib, json, os, re, sys, importlib.util
from pathlib import Path
spec=importlib.util.spec_from_file_location('motor',Path(__file__).with_name('gestionar-contenido.py'))
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
pub,tikz=m.pub,m.tikz
RECEIPTS='data/gestion-github.json'; RETIROS=m.RETIROS
ID=re.compile(r'[A-Za-z0-9_-]{1,100}\Z'); SHA=re.compile(r'[0-9a-f]{64}\Z')
def check(ok,msg): m.require(ok,msg)
def read(root,rel): return m.read(root,rel)
def sha(b):return hashlib.sha256(b).hexdigest()
def state(root):
    s=pub.load_json(m.path(root,RECEIPTS));check(isinstance(s.get('operaciones'),dict) and isinstance(s.get('orden'),dict),'Registro editorial inválido');return s
def choose(root,out):
    done=state(root)['operaciones']; pending=[]
    # Proyectar solo ID; leer contenido de una operación autorizada por vez.
    q={'from':[{'collectionId':'gestion_github'}],'select':{'fields':[{'fieldPath':'creado'}]},'orderBy':[{'field':{'fieldPath':'__name__'},'direction':'ASCENDING'}],'limit':51}
    rows=[x['document'] for x in pub.api(':runQuery',{'structuredQuery':q}) if 'document' in x]
    check(len(rows)<=50,'Cola editorial superior a 50 registros; archivar operaciones confirmadas antes de continuar.')
    for d in rows:
        n=d['name']; ident=n.rsplit('/',1)[-1];check(ID.fullmatch(ident) and n=='projects/mc325-web/databases/(default)/documents/gestion_github/'+ident,'ID de operación inválido')
        if ident not in done:pending.append(ident)
    if not pending:return
    ident=pending[int(os.getenv('GITHUB_RUN_NUMBER','0'))%len(pending)]
    doc=pub.api('/gestion_github/'+ident);check(doc.get('name','').endswith('/gestion_github/'+ident),'Documento inesperado')
    check(pub.field(doc,'publico','booleanValue') is True,'Falta autorización pública')
    data=json.loads(pub.field(doc,'payload','stringValue'));check(isinstance(data,dict),'Operación inválida');data['opid']=ident
    out.write_bytes(m.encode(data));print('Operación editorial autorizada seleccionada.')
def ruta(root,s,e):
    r=e.get('ruta');check(isinstance(r,str) and re.fullmatch(r'(?:articulos/unidad\d+|(?:ejercicios|examenes)/articulos)/[^/\\]+\.md',r) and r.startswith(s+'/'),'No es una ruta Markdown editable')
    p=m.path(root,r);check(p.is_file(),'Markdown no disponible');return r

def plan(root,op):
    check(isinstance(op,dict) and ID.fullmatch(str(op.get('opid',''))),'ID inválido')
    s=op.get('section');act=op.get('action');check(s in m.SECTIONS and act in ('edit','delete','order'),'Operación inválida')
    fields={'opid','section','action','catalog'}|({'group','ids','docs'} if act=='order' else {'id','source'}|({'title','markdown'} if act=='edit' else set()))
    check(set(op)==fields,'Campos inesperados');check(SHA.fullmatch(str(op['catalog'])),'Versión inválida')
    reg=state(root);check(op['opid'] not in reg['operaciones'],'Operación ya registrada')
    check(sha(read(root,f'data/{s}.json'))==op['catalog'],'Conflicto: cambió el catálogo. Recarga y solicita otra operación.')
    rows=m.catalog(root,s)
    if act=='order':
        group=op['group'];check(isinstance(group,str) and len(group)<=50,'Grupo inválido')
        if s=='articulos':check(sha(read(root,'data/documentos.json'))==op['docs'],'Conflicto: cambiaron los documentos')
        else:check(op['docs']=='','Campo docs inesperado')
        members=m.group_records(root,s,group); ids=op['ids'];check(isinstance(ids,list) and len(ids)<=1000 and all(isinstance(i,str) for i in ids) and len(ids)==len(set(ids)),'Orden inválido')
        actual={i for i,_ in members}; check(actual.issubset(ids),'El grupo GitHub cambió o hay registros omitidos.')
        pref='articulo:' if s=='articulos' else ''
        all_ids={pref+x['id'] for x in rows}; retired=pub.load_json(m.path(root,RETIROS))
        # Permitir únicamente referencias a aportes antiguos de Firebase en el orden
        # transitorio. No se exporta el contenido ni se crea un registro académico.
        for i in set(ids)-actual:
            check(i not in all_ids and re.fullmatch(re.escape(pref)+r'firebase-[A-Za-z0-9_-]{1,100}',i) and i[len(pref):] not in retired,'Referencia de orden inválida.')
        return rows,None,None,{}
    ident=op['id'];check(isinstance(ident,str) and ID.fullmatch(ident),'ID de contenido inválido');e=next((x for x in rows if x['id']==ident),None);check(e is not None,'El elemento no está en GitHub')
    rel=ruta(root,s,e) if e.get('ruta') and str(e['ruta']).endswith('.md') else None
    check((sha(read(root,rel)) if rel else '')==op['source'],'Conflicto: cambió el archivo fuente.')
    if act=='edit':
        check(not any(rel and rel in [x.get(k) for k in ('ruta','enunciadoRuta','enunciadoPdfRuta','solucionPdfRuta')] for sec in m.SECTIONS for x in m.catalog(root,sec) if not (sec==s and x['id']==ident)), 'Fuente compartida: edición cancelada.')
        check(rel is not None,'Solo se edita Markdown en esta fase');t=op['title'];check(isinstance(t,str) and 3<=len(t.strip())<=250 and not any(c in '<>&' or ord(c)<32 for c in t),'Título inválido')
        # No cambiar ruta, unidad, clasificación, autor ni enlaces del registro original.
        return rows,e,rel,m.figures(op['markdown'])
    # Retirar catálogo; no romper enlaces a ejercicios desde artículos.
    for sec in m.SECTIONS:
        for x in m.catalog(root,sec):
            if sec==s and x['id']==ident:continue
            check(x.get('ejercicioId')!=ident,'Otro artículo enlaza este ejercicio. Retira primero el enlace.')
    return rows,e,rel,{}
def compile_op(root,op,out):
    # Los conflictos terminales se registran, no se reintentan indefinidamente.
    try: _,_,_,codes=plan(root,op); error=False
    except (ValueError,pub.Invalid,KeyError,TypeError):codes={};error=True
    out.mkdir(parents=True,exist_ok=False)
    for n,c in codes.items():
        existing=m.path(root,m.mod.CARPETA+'/'+n)
        try:
            raw=tikz.validar_svg(existing.read_bytes()) if existing.is_file() else tikz.compilar(c,'mc325-tikz-piloto:local')
            (out/n).write_bytes(raw)
        except Exception:
            for f in out.iterdir():f.unlink()
            (out/'informe.json').write_bytes(m.encode({'op_sha':sha(m.encode(op)),'figuras':[],'rechazada':False,'fallo_compilacion':True}))
            print('Compilación fallida; se registrará el rechazo sin cambiar el material.');return
    (out/'informe.json').write_bytes(m.encode({'op_sha':sha(m.encode(op)),'figuras':sorted(codes),'rechazada':error}))

def integrate(root,op,out):
    info=pub.load_json(out/'informe.json');check(info.get('op_sha')==sha(m.encode(op)),'Artefacto no corresponde a operación')
    reg=state(root);ident=op.get('opid','');check(ID.fullmatch(str(ident)) and ident not in reg['operaciones'],'Operación inválida o repetida')
    try: rows,e,rel,codes=plan(root,op)
    except (ValueError,pub.Invalid,KeyError,TypeError):
        check(info=={'op_sha':sha(m.encode(op)),'figuras':[],'rechazada':True} and {p.name for p in out.iterdir()}=={'informe.json'},'Rechazo no coincide')
        reg['operaciones'][ident]={'estado':'rechazada','motivo':'Conflicto o formato no admitido. Recarga y revisa el material.'}
        m.path(root,RECEIPTS).write_bytes(m.encode(reg));print('Operación rechazada sin modificar material.');return
    if info=={'op_sha':sha(m.encode(op)),'figuras':[],'rechazada':False,'fallo_compilacion':True}:
        check(bool(codes) and {p.name for p in out.iterdir()}=={'informe.json'},'Informe de fallo inválido')
        reg['operaciones'][ident]={'estado':'rechazada','motivo':'Una figura TikZ no superó la compilación o validación. Corrige el contenido y solicita otra edición.'}
        m.path(root,RECEIPTS).write_bytes(m.encode(reg));return
    check(info=={'op_sha':sha(m.encode(op)),'figuras':sorted(codes),'rechazada':False} and {p.name for p in out.iterdir()}==set(codes)|{'informe.json'},'Artefacto inválido')
    svg={}
    for n in codes:
        p=out/n;check(p.is_file() and not p.is_symlink() and p.stat().st_size<=tikz.MAX_SVG,'SVG inválido');raw=tikz.validar_svg(p.read_bytes());dst=m.path(root,m.mod.CARPETA+'/'+n);check(not dst.exists() or dst.read_bytes()==raw,'Colisión SVG');svg[n]=raw
    s,act=op['section'],op['action'];cat=m.path(root,f'data/{s}.json')
    if act=='edit':
        e['titulo']=op['title'].strip();e['revision']=sha(op['markdown'].encode())[:16];e['tikzEditorial']=True
        reg.setdefault('rutas',{})[rel]=True
        if e.get('modoLectura')=='capitulos':
            # El lector calcula los capítulos a partir de los encabezados reales.
            e.pop('numeroCapitulos',None)
        m.path(root,rel).write_bytes(op['markdown'].encode());
    elif act=='delete':
        rows=[x for x in rows if x['id']!=e['id']]; retired=pub.load_json(m.path(root,RETIROS));retired[e['id']]={'seccion':s,'revision_anterior':op['source']};m.path(root,RETIROS).write_bytes(m.encode(retired))
        # Solo borrar físicamente Markdown de aportes transferidos que no es compartido.
        # Fuentes originales y binarios se conservan para no romper enlaces históricos.
        if rel and e['id'].startswith('firebase-') and Path(rel).stem==e['id']:
            if not any(rel in [x.get(k) for k in ('ruta','enunciadoRuta','enunciadoPdfRuta','solucionPdfRuta')] for sec in m.SECTIONS for x in m.catalog(root,sec) if not(sec==s and x['id']==e['id'])):m.path(root,rel).unlink()
    else:
        ranks={i:n for n,i in enumerate(op['ids'])};group=op['group']
        for x in rows:
            k='articulo:'+x['id'] if s=='articulos' else x['id']
            if k in ranks:x['orden']=ranks[k]
        if s=='articulos':
            docs=pub.load_json(m.path(root,'data/documentos.json'))
            for x in docs:
                if 'documento:'+x['id'] in ranks:x['orden']=ranks['documento:'+x['id']]
            m.path(root,'data/documentos.json').write_bytes(m.encode(docs))
        reg['orden'].setdefault(s,{})[group]=op['ids']
    cat.write_bytes(m.encode(rows))
    for n,raw in svg.items():
        dst=m.path(root,m.mod.CARPETA+'/'+n);dst.parent.mkdir(parents=True,exist_ok=True)
        if not dst.exists():dst.write_bytes(raw)
    reg['operaciones'][ident]={'estado':'aplicada','seccion':s,'accion':act}
    m.path(root,RECEIPTS).write_bytes(m.encode(reg));print('Operación editorial integrada; pendiente despliegue.')
def main():
    p=argparse.ArgumentParser();p.add_argument('modo',choices=['elegir','compilar','integrar']);p.add_argument('--root',type=Path,required=True);p.add_argument('--entrada',type=Path,required=True);p.add_argument('--salida',type=Path);a=p.parse_args();r=a.root.resolve()
    if a.modo=='elegir':choose(r,a.entrada)
    else:
        op=pub.load_json(a.entrada)
        (compile_op if a.modo=='compilar' else integrate)(r,op,a.salida)
if __name__=='__main__':
    try:main()
    except Exception as e:print('ERROR editorial: '+str(e),file=sys.stderr);sys.exit(1)
