"""Restauración acotada a material vigente y commits de la rama publicada."""
import hashlib, importlib.util, re, posixpath, urllib.parse, html, subprocess
from pathlib import Path

spec=importlib.util.spec_from_file_location('historial_mc325',Path(__file__).with_name('historial-mc325.py'))
h=importlib.util.module_from_spec(spec);spec.loader.exec_module(h)

def require(ok,msg):
    if not ok:raise ValueError(msg)
def git_oid(raw):return hashlib.sha1(f'blob {len(raw)}\0'.encode()+raw).hexdigest()
def plan(root,op,engine):
    require(set(op)=={'opid','action','section','kind','id','base','commit'},'Campos de restauración inválidos.')
    cat=op['kind'];section=op['section'];ident=op['id'];commit=op['commit']
    require(isinstance(cat,str) and cat in h.CAT and section==('articulos' if cat=='documentos' else cat),'Sección inválida.')
    require(isinstance(ident,str) and engine.ID.fullmatch(ident) and isinstance(commit,str) and h.COMMIT.fullmatch(commit) and isinstance(op['base'],str) and engine.SHA.fullmatch(op['base']),'Identidad inválida.')
    require(commit in h.git(root,'rev-list','--first-parent','HEAD').decode().splitlines(),'La versión no pertenece al historial de main.')
    now=h.tree(root,'HEAD');old=h.tree(root,commit)
    rows=engine.pub.load_json(engine.m.path(root,'data/'+cat+'.json'))
    matches=[x for x in rows if x.get('id')==ident];prior=[x for x in h.records(root,old,cat) if x.get('id')==ident]
    require(len(matches)==len(prior)==1,'Material retirado, ambiguo o inexistente en esta versión.')
    item=matches[0];previous=prior[0];current=h.snapshot(item,now,cat);target=h.snapshot(previous,old,cat)
    require(current and target and current['base']==op['base'],'El material cambió desde la consulta. Recarga.')
    require(current['content']!=target['content'],'La versión seleccionada ya es la vigente.')
    require(item.get('formato')==previous.get('formato'),'Cambio histórico de formato: recuperar manualmente.')
    for f in current['files'].values():
        require(git_oid(engine.read(root,f['path']))==f['blob'],'El archivo actual difiere del commit de referencia.')
    # No modificar clasificación, orden, autor ni vínculos de otros materiales.
    updated=dict(item)
    for k in h.FIELDS:
        if k in target['fields']:updated[k]=target['fields'][k]
        else:updated.pop(k,None)
    writes={};codes={};sources=[]
    others=[x for c in h.CAT for x in engine.pub.load_json(engine.m.path(root,'data/'+c+'.json')) if not(c==cat and x.get('id')==ident)]
    def unchanged(rel,oid):
        p=engine.m.path(root,rel)
        return p.is_file() and git_oid(p.read_bytes())==oid
    def check_deps(md,rel,statement=False):
        require(len(md.encode())<=engine.ext.MAX_MARKDOWN and '\0' not in md and not re.search(r'<\s*/?\s*script\b',engine.opt.PATRON.sub('',md),re.I),'Markdown histórico incompatible.')
        matches=list(engine.opt.PATRON.finditer(md));require(len(matches)<=160,'Demasiadas figuras históricas.')
        for mt in matches:
            ref=engine.referencia(mt[1],mt[2]);code=engine.opt.original.normalizar(mt[2]);editorial=updated.get('tikzEditorial') is True or ident.startswith('firebase-')
            if ref:
                engine.leer_fuente(root,ref);v='v1';name=ref[1]+'.svg'
            else:
                require(bool(code) and len(code.encode())<=1572864,'Figura histórica incompatible.')
                if editorial or ((section!='examenes' or statement) and engine.opt.MARCADO.search(mt[1])):v='v2'
                elif section=='articulos' and len(code.encode())>engine.opt.original.LIMITE:v='v1'
                else:v='v3';code=engine.opt.original.normalizar(engine.opt.limpiar(code,section=='articulos'))
                require(bool(code),'Figura vacía.');name=engine.sha(code.encode())+'.svg'
            svg=engine.m.path(root,'assets/tikz-precompilado/'+v+'/'+name)
            if svg.is_file():engine.tikz.validar_svg(svg.read_bytes())
            elif v=='v3':codes[name]=code
            else:raise ValueError('Falta el SVG histórico '+v+'; restauración manual necesaria.')
        # Verificar referencias raster/SVG locales habituales. Nunca reemplazar un recurso compartido.
        for *_,src in engine.img.refs(md):
            src=urllib.parse.unquote(html.unescape(src));candidates=[posixpath.normpath(src.lstrip('/'))]
            if not src.startswith('/') and rel:candidates.append(posixpath.normpath(posixpath.join(posixpath.dirname(rel),src)))
            candidates=list(dict.fromkeys(x for x in candidates if h.safe(x)))
            historical=[x for x in candidates if x in old]
            require(historical and all(unchanged(x,old[x]) for x in historical),'Una imagen histórica no está disponible o cambió; recuperar manualmente.')
    for k,f in target['files'].items():
        rel=f['path'];raw=h.blob(root,f['blob']);suffix=Path(rel).suffix.lower()
        # El archivo se obtuvo de un catálogo histórico y del árbol Git, no de una ruta suministrada por el cliente.
        require(len(raw)>0 and len(raw)<=25*1024*1024,'Archivo histórico fuera del límite de 25 MiB.')
        if suffix=='.md':
            require(rel.startswith(section+'/') and re.fullmatch(r'(?:articulos/unidad\d+|(?:ejercicios|examenes)/articulos)/[^/\\]+\.md',rel),'Ruta histórica Markdown no admitida.')
            require(rel==item.get(k) or unchanged(rel,f['blob']),'Cambió la ruta Markdown; recuperar manualmente.')
            check_deps(raw.decode('utf-8'),rel)
            if not unchanged(rel,f['blob']):
                require(not any(rel in [x.get(key) for key in h.PATHS] for x in others),'Fuente Markdown compartida.')
                writes[rel]=raw
        elif suffix=='.pdf':
            require(raw.startswith(b'%PDF-'),'PDF histórico inválido.')
            if not unchanged(rel,f['blob']):
                rel=section+'/pdfs/restaurado-'+engine.sha(raw)+'.pdf'
                p=engine.m.path(root,rel);require(not p.exists() or p.read_bytes()==raw,'Colisión de PDF histórico.')
                if not p.exists():writes[rel]=raw
            updated[k]=rel
            if cat=='documentos':updated['tamano']=len(raw);updated['revisionArchivo']=engine.sha(raw);updated['nombreArchivo']=previous.get('nombreArchivo',Path(f['path']).name)
        else:
            require(unchanged(rel,f['blob']),'El enunciado en imagen cambió o falta; recuperar manualmente.')
    if isinstance(updated.get('enunciadoMarkdown'),str) and updated['enunciadoMarkdown'].strip():check_deps(updated['enunciadoMarkdown'],None,True)
    require(len(codes)<=24,'Demasiadas figuras por recompilar; recuperar manualmente.')
    updated['revision']=h.digest([target['content'],updated.get('ruta')])[:16]
    return rows,item,updated,writes,codes
