#!/usr/bin/env python3
"""6D.3.2: cola editorial inmutable, revisión optimista y compilación aislada."""
import types, subprocess, xml.etree.ElementTree as ET, argparse, datetime, hashlib, json, os, re, sys, importlib.util, html, urllib.parse, base64, binascii, io
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from fuentes_tikz import referencia, leer as leer_fuente, REFERENCIA, CARPETA as CARPETA_FUENTES
spec=importlib.util.spec_from_file_location('motor',Path(__file__).with_name('gestionar-contenido.py'))
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
pub,tikz=m.pub,m.tikz
spec_ext=importlib.util.spec_from_file_location('cola_extensa',Path(__file__).with_name('cola-editorial-extensa.py'))
ext=importlib.util.module_from_spec(spec_ext);spec_ext.loader.exec_module(ext)
spec_opt=importlib.util.spec_from_file_location('optimizar_tikz',Path(__file__).with_name('optimizar-tikz.py'))
opt=importlib.util.module_from_spec(spec_opt);spec_opt.loader.exec_module(opt)
spec_img=importlib.util.spec_from_file_location('imagenes_editoriales',Path(__file__).with_name('imagenes-editoriales.py'))
img=importlib.util.module_from_spec(spec_img);spec_img.loader.exec_module(img)
spec_hist=importlib.util.spec_from_file_location('restauracion_mc325',Path(__file__).with_name('restauracion-mc325.py'))
hist=importlib.util.module_from_spec(spec_hist);spec_hist.loader.exec_module(hist)
RECEIPTS='data/gestion-github.json'; RETIROS=m.RETIROS
ID=re.compile(r'[A-Za-z0-9_-]{1,100}\Z'); SHA=re.compile(r'[0-9a-f]{64}\Z')
def check(ok,msg): m.require(ok,msg)
def read(root,rel): return m.read(root,rel)
def sha(b):return hashlib.sha256(b).hexdigest()
def state(root):
    s=pub.load_json(m.path(root,RECEIPTS));check(isinstance(s.get('operaciones'),dict) and isinstance(s.get('orden'),dict),'Registro editorial inválido');return s
def leer_operacion(doc,ident):
    meta={'payload':pub.field(doc,'payload','stringValue')}
    if 'fragmentos' not in doc.get('fields',{}):return ext.reconstruir(meta,[])
    for k in ('fragmentos','bytes','bytesTransporte'):
        meta[k]=int(pub.field(doc,k,'integerValue'))
    for k in ('codec','sha256'):meta[k]=pub.field(doc,k,'stringValue')
    n=meta['fragmentos'];check(1<=n<=ext.MAX_FRAGMENTOS,'Número de fragmentos inválido')
    # Una consulta limitada a la subcolección del registro autorizado.
    q={'structuredQuery':{'from':[{'collectionId':'fragmentos'}],'limit':ext.MAX_FRAGMENTOS+1}}
    docs=[r['document'] for r in pub.api('/gestion_github/'+ident+':runQuery',q) if 'document' in r]
    check(len(docs)==n,'Operación incompleta o fragmentos inesperados')
    partes={}
    for d in docs:
        idx=int(pub.field(d,'indice','integerValue'));check(0<=idx<n and idx not in partes and d.get('name')==f'projects/mc325-web/databases/(default)/documents/gestion_github/{ident}/fragmentos/{idx}','Identidad del fragmento inválida')
        check(set(d.get('fields',{}))=={'indice','base64'},'Campos de fragmento inválidos')
        partes[idx]={'indice':idx,'base64':pub.field(d,'base64','stringValue')}
    return ext.reconstruir(meta,[partes[i] for i in range(n)])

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
    data=leer_operacion(doc,ident);check(isinstance(data,dict),'Operación inválida');data['opid']=ident
    # Solo el trabajo de lectura autenticado puede aportar evidencia del estado
    # de una publicación antigua. No se aceptan pruebas provistas por el cliente.
    data.pop('legacy',None)
    if data.get('action')=='batch' and data.get('section')=='articulos':
        proofs={}
        changes=data.get('changes')
        if isinstance(changes,list) and len(changes)<=12:
            for c in changes:
                if not isinstance(c,dict) or c.get('action')!='delete':continue
                item=c.get('id');source=c.get('source')
                if not isinstance(item,str) or not re.fullmatch(r'firebase-[A-Za-z0-9_-]{1,100}',item) or not isinstance(source,str) or not re.fullmatch(r'firebase:[0-9]{1,16}',source):continue
                docid=item[len('firebase-'):]
                try: d=pub.api('/publicaciones/'+docid)
                except pub.Invalid as exc:
                    if 'HTTP 404' in str(exc):continue
                    raise
                try:
                    stamp=pub.field(d,'published','timestampValue')
                    assert pub.DATE_RE.fullmatch(stamp)
                    # Firestore JS Timestamp.toMillis() truncado a milisegundos.
                    dt=datetime.datetime.fromisoformat(stamp.replace('Z','+00:00'))
                    delta=dt-datetime.datetime(1970,1,1,tzinfo=datetime.timezone.utc)
                    version='firebase:'+str((delta.days*86400+delta.seconds)*1000+delta.microseconds//1000)
                    if d.get('name')=='projects/mc325-web/databases/(default)/documents/publicaciones/'+docid and d.get('fields',{}).get('githubQueue',{}).get('booleanValue',False) is False and pub.field(d,'section','stringValue')=='articulos' and pub.field(d,'unit','stringValue')==data.get('group') and version==source:
                        proofs[item]={'unit':data['group'],'source':version}
                except (ValueError,KeyError,TypeError,AssertionError,pub.Invalid):continue
        if proofs:data['legacy']=proofs
    out.write_bytes(m.encode(data));print('Operación editorial autorizada seleccionada.')
def ruta(root,s,e):
    r=e.get('ruta');check(isinstance(r,str) and re.fullmatch(r'(?:articulos/unidad\d+|(?:ejercicios|examenes)/articulos)/[^/\\]+\.md',r) and r.startswith(s+'/'),'No es una ruta Markdown editable')
    p=m.path(root,r);check(p.is_file(),'Markdown no disponible');return r

# Scoped preconditions. Old queued operations keep the original whole-catalog
# check; new operations carry the exact records the administrator saw.
def scope_group(root,s,group,rows=None,reg=None):
    key='tipo' if s=='examenes' else 'unidad'
    rows=m.catalog(root,s) if rows is None else rows
    reg=state(root) if reg is None else reg
    docs=pub.load_json(m.path(root,'data/documentos.json')) if s=='articulos' else []
    return {'rows':[x for x in rows if x.get(key)==group],
            'documents':[x for x in docs if x.get('ubicacion')==group],
            'order':reg['orden'].get(s,{}).get(group)}

def check_scope_group(root,op,rows,reg):
    if 'scope' in op:
        check(op['scope']==scope_group(root,op['section'],op['group'],rows,reg),
              'Conflicto: cambió el grupo seleccionado o su orden. Recarga y revisa.')
    else:
        check(sha(read(root,f"data/{op['section']}.json"))==op['catalog'],'Conflicto: cambió el catálogo. Recarga y solicita otra operación.')
        if op['section']=='articulos':check(sha(read(root,'data/documentos.json'))==op['docs'],'Conflicto: cambiaron los documentos')

# Los artículos históricos tienen estilos HTML de autor. No se cambia el lector
# a modo editorial (que los eliminaría). Para esta fase se permiten cambios de
# texto/LaTeX y TikZ ordinario, pero no incorporar HTML/estilos nuevos al lector
# histórico. La gestión de imágenes y HTML personalizado es una fase separada.
class MarcasHTML(HTMLParser):
    def __init__(self,md):
        super().__init__(convert_charrefs=False);self.marcas=[];self.feed(md);self.close()
    def handle_starttag(self,tag,attrs): self.marcas.append(self.get_starttag_text())
    def handle_startendtag(self,tag,attrs): self.marcas.append(self.get_starttag_text())
    def handle_endtag(self,tag): self.marcas.append('</'+tag+'>')
    def handle_decl(self,decl): self.marcas.append('<!'+decl+'>')
    def unknown_decl(self,decl): self.marcas.append('<!['+decl+']>')
    def handle_pi(self,data): self.marcas.append('<?'+data+'>')

def proteccion_historica(anterior,nuevo):
    # Conservar íntegros los bloques de estilo; no introducir nuevas etiquetas
    # ni atributos en el lector histórico. Los comentarios quedan editables.
    a=opt.PATRON.sub('',anterior);b=opt.PATRON.sub('',nuevo)
    if a==b:return
    estilos=lambda x:Counter(re.findall(r'<style\b[^>]*>[\s\S]*?</style\s*>',x,re.I))
    check(estilos(a)==estilos(b),'Los estilos HTML históricos deben conservarse en esta fase.')
    sin_matematicas=lambda x:re.sub(r'\$((?:\\.|[^$\n])+?)\$', '', re.sub(r'\$\$[\s\S]+?\$\$', '', x))
    check(not (Counter(MarcasHTML(sin_matematicas(b)).marcas)-Counter(MarcasHTML(sin_matematicas(a)).marcas)),'La gestión de HTML o imágenes nuevas se habilitará por separado.')
    def protocolos(x):
        for _ in range(2):x=html.unescape(urllib.parse.unquote(x))
        x=re.sub(r'[\x00-\x20\x7f]+','',x).lower()
        return Counter(re.findall(r'javascript:|vbscript:|data:text/html|data:application/xhtml\+xml|data:image/svg\+xml',x))
    check(not (protocolos(b)-protocolos(a)),'Protocolo de enlace no admitido.')

def figuras_editorial(md,anterior,item,seccion):
    check(isinstance(md,str) and bool(md.strip()) and len(md.encode())<=ext.MAX_MARKDOWN and '\x00' not in md,'Markdown inválido (máximo 5 MiB).')
    matches=list(opt.PATRON.finditer(md));check(len(matches)<=160,'Máximo 160 bloques TikZ por artículo.')
    check(not re.search(r'<\s*/?\s*script\b',opt.PATRON.sub('',md),re.I),'Script no permitido.')
    editorial=item.get('tikzEditorial') is True or item['id'].startswith('firebase-')
    if not editorial:proteccion_historica(anterior,md)
    def modo(attrs,code):
        if editorial or (seccion!='examenes' and opt.MARCADO.search(attrs)):return 'v2',code
        if seccion=='articulos' and len(code.encode())>opt.original.LIMITE:return 'v1',code
        return 'v3',opt.original.normalizar(opt.limpiar(code,seccion=='articulos'))
    def clave_match(x):
        code=opt.original.normalizar(x[2]);return modo(x[1],code)
    # Las referencias externalizadas existentes son inmutables durante esta subfase.
    refs=lambda texto:[x[0] for x in opt.PATRON.finditer(texto) if referencia(x[1],x[2])]
    check(refs(anterior)==refs(md),'Conserva las referencias a figuras externas. Utiliza Gestionar figuras TikZ para editarlas.')
    prev={clave_match(x) for x in opt.PATRON.finditer(anterior) if not referencia(x[1],x[2])}
    nuevos={}
    for match in matches:
        if referencia(match[1],match[2]):continue
        code=opt.original.normalizar(match[2]);check(bool(code) and len(code.encode())<=1572864,'Figura vacía o superior a 1,5 MiB.')
        # Mantener también las figuras cuyo código no cambió al corregir texto.
        version,compilar=modo(match[1],code)
        if (version,compilar) in prev:continue
        # El compilador v1 de grandes figuras históricas tiene un proceso distinto.
        # No modificarlo a través del editor hasta completar la fase de gráficos.
        check(version!='v1','La edición de una figura histórica de gran tamaño se habilitará en la siguiente fase; el texto del artículo sí puede editarse.')
        check(bool(compilar),'Figura sin código compilable.')
        nuevos[sha(compilar.encode())+'.svg']=compilar
    check(len(nuevos)<=24,'Máximo 24 figuras nuevas o modificadas en una operación. Las existentes no cuentan.')
    return nuevos

def cambio_figura(root,op,item,rel):
    """Cambiar solo el cuerpo de un bloque; conservar su ubicación y atributos."""
    md=read(root,rel).decode('utf-8'); matches=list(opt.PATRON.finditer(md))
    idx=op['figure']; check(type(idx) is int and 0<=idx<len(matches),'Figura inexistente.')
    match=matches[idx]; attrs,old=match[1],match[2]; ref=referencia(attrs,old)
    if ref: old=leer_fuente(root,ref).decode('utf-8')
    check(SHA.fullmatch(str(op['figureSource'])) and sha(old.encode())==op['figureSource'],'La figura cambió. Recarga.')
    raw=op['code']; check(isinstance(raw,str) and bool(raw.strip()) and len(raw.encode())<=1572864 and '\x00' not in raw and not re.search(r'<\s*/?\s*script\b',raw,re.I),'Código TikZ inválido (máximo 1,5 MiB).')
    check(raw!=old,'La figura no cambió.')
    code=opt.original.normalizar(raw); s=op['section']
    editorial=item.get('tikzEditorial') is True or item['id'].startswith('firebase-')
    version='v2' if editorial or (s!='examenes' and opt.MARCADO.search(attrs)) else 'v3'
    if ref or (version=='v3' and s=='articulos' and max(len(opt.original.normalizar(old).encode()),len(code.encode()))>opt.original.LIMITE):
        version='v1'
    if version=='v3':code=opt.original.normalizar(opt.limpiar(code,s=='articulos'))
    check(bool(code),'Figura sin código compilable.')
    nombre=sha(code.encode())+'.svg'; fuente=None
    if version=='v1':
        # Referencia content-addressed: la fuente anterior y el SVG anterior permanecen.
        fuente=sha(raw.encode()); atributos=REFERENCIA.sub('',attrs)
        bloque=match[0][:match.start(1)-match.start()]+atributos+f' data-mc325-fuente="{fuente}" data-mc325-svg="{nombre[:-4]}">'+match[0][match.end(2)-match.start():]
    else:
        bloque=match[0][:match.start(2)-match.start()]+raw+match[0][match.end(2)-match.start():]
    nuevo=md[:match.start()]+bloque+md[match.end():]
    check(len(nuevo.encode())<=ext.MAX_MARKDOWN,'Markdown resultante supera 5 MiB.')
    return nuevo,version,nombre,code,fuente

def destino_figura(root,op,item,rel):
    _,version,nombre,_,_=cambio_figura(root,op,item,rel)
    return m.path(root,'assets/tikz-precompilado/'+version+'/'+nombre)

def validar_pdf_estatico(raw):
    # Validar estructura sin alterar el PDF ni extraer su contenido.
    check(raw.startswith(b'%PDF-') and raw.rstrip().endswith(b'%%EOF'),'PDF inválido.')
    from pypdf import PdfReader
    try:
        reader=PdfReader(io.BytesIO(raw),strict=True)
        check(not reader.is_encrypted and 1<=len(reader.pages)<=300,'PDF cifrado, vacío o demasiado extenso.')
        # Los enunciados deben ser documentos estáticos, no formularios o adjuntos.
        catalog=reader.trailer['/Root'];check(not any(k in catalog for k in ('/OpenAction','/AA','/AcroForm')),'PDF con acciones o formularios no admitido.')
        names=catalog.get('/Names');check(not names or not any(k in names.get_object() for k in ('/JavaScript','/EmbeddedFiles')),'PDF con scripts o adjuntos no admitido.')
        for page in reader.pages:
            check('/AA' not in page and '/Annots' not in page,'PDF con anotaciones o acciones no admitido.')
    except Exception as exc:raise pub.Invalid('PDF inválido o no estático.') from exc

def cambio_enunciado(root,op,item):
    """Editar solo un enunciado independiente, sin tocar la solución ni sus archivos."""
    s=op['section'];fmt=op['format'];data=op['data'];old=item.get('enunciadoMarkdown')
    check(s in ('ejercicios','examenes') and op['title']==item.get('titulo'),'Material o título cambiado.')
    check(isinstance(data,str) and isinstance(fmt,str) and isinstance(op['statementSource'],str),'Datos de enunciado inválidos.')
    if fmt=='markdown':
        check(s=='ejercicios' and item.get('formato')=='web' and isinstance(old,str) and old.strip(),'No existe un enunciado Markdown independiente.')
        check(sha(old.encode())==op['statementSource'],'El enunciado cambió. Recarga.')
        check(data!=old and 0<len(data.encode())<=100000,'Sin cambios o enunciado mayor a 100 KB.')
        # No añadir etiquetas HTML arbitrarias; el lector ya sanea el Markdown.
        proteccion_historica(old,data)
        figs=figuras_editorial(data,old,item,s)
        return 'enunciadoMarkdown',data,None,figs
    pdf=fmt=='pdf';key='enunciadoPdfRuta' if pdf else 'enunciadoRuta'
    check((pdf and s=='examenes') or (fmt in ('png','jpg','webp') and item.get('formato')=='web' and not old and not item.get('enunciadoPdfRuta')),'Formato de enunciado no admitido.')
    route=item.get(key);pattern=s+r'/'+(r'pdfs/[A-Za-z0-9_.-]+\.pdf' if pdf else r'enunciados/[A-Za-z0-9_.-]+\.(?:png|jpe?g|webp)')
    check(isinstance(route,str) and re.fullmatch(pattern,route,re.I) and m.path(root,route).is_file(),'No existe un archivo de enunciado independiente.')
    original=read(root,route);check(sha(original)==op['statementSource'],'El archivo del enunciado cambió. Recarga.')
    check(0<len(data)<=4*((2097152+2)//3),'Archivo superior a 2 MiB.')
    try:raw=base64.b64decode(data,validate=True)
    except (ValueError,binascii.Error):raise pub.Invalid('Archivo Base64 inválido.') from None
    check(0<len(raw)<=2097152 and raw!=original,'Archivo vacío, idéntico o superior a 2 MiB.')
    if pdf:
        validar_pdf_estatico(raw)
    else:
        from PIL import Image
        try:
            with Image.open(io.BytesIO(raw),formats=[{'png':'PNG','jpg':'JPEG','webp':'WEBP'}[fmt]]) as im:
                check(im.width<=8192 and im.height<=8192 and im.width*im.height<=20000000 and getattr(im,'n_frames',1)==1,'Imagen demasiado grande o animada.');im.verify()
            with Image.open(io.BytesIO(raw)) as im:im.load()
        except (OSError,ValueError,Image.DecompressionBombError,EOFError):raise pub.Invalid('Imagen inválida.') from None
    dest=s+'/'+('pdfs/' if pdf else 'enunciados/')+item['id']+'-enunciado-'+sha(raw)+'.'+fmt
    f=m.path(root,dest);check(not f.exists() or f.read_bytes()==raw,'Colisión de archivo.')
    return key,dest,raw,{}

def destinos_enunciado(root,op,item,nombre):
    # Reutilizar la caché exacta que consultará el lector, también tras desplegar.
    editorial=item.get('tikzEditorial') is True or item['id'].startswith('firebase-')
    versiones=set()
    for match in opt.PATRON.finditer(op['data']):
        if referencia(match[1],match[2]):continue
        raw=opt.original.normalizar(match[2]);v='v2' if editorial or opt.MARCADO.search(match[1]) else 'v3'
        code=raw if v=='v2' else opt.original.normalizar(opt.limpiar(raw,False))
        if sha(code.encode())+'.svg'==nombre:versiones.add(v)
    check(bool(versiones),'Figura de enunciado no identificada.')
    return [m.path(root,'assets/tikz-precompilado/'+v+'/'+nombre) for v in sorted(versiones)]

def destino_operacion(root,op,item,rel,n):
    if op.get('action')=='restore':return m.path(root,'assets/tikz-precompilado/v3/'+n)
    if op.get('action')=='figure':return destino_figura(root,op,item,rel)
    if op.get('action')=='statement':return destinos_enunciado(root,op,item,n)[0]
    return m.path(root,m.mod.CARPETA+'/'+n)

def nuevo_examen_pdf(root,op):
    check(set(op)=={'opid','section','action','catalog','title','format','tipo','pc','ciclo','description','enunciado','solucion'},'Campos de examen inválidos.')
    check(op['section']=='examenes' and op['format']=='pdf' and ID.fullmatch(str(op['opid'])) and SHA.fullmatch(str(op['catalog'])),'Operación PDF inválida.')
    title=op['title'];desc=op['description'];tipo=op['tipo'];pc=op['pc'];ciclo=op['ciclo']
    check(isinstance(title,str) and 3<=len(title.strip())<=100 and not any(c in '<>&' or ord(c)<32 for c in title),'Título inválido.')
    check(isinstance(desc,str) and len(desc)<=500 and not any(c in '<>&' or ord(c)<32 for c in desc),'Descripción inválida.')
    check(tipo in ('pc','parcial','final','sustitutorio') and ((type(pc) is int and 1<=pc<=4) if tipo=='pc' else pc is None),'Tipo de examen o PC inválido.')
    check(isinstance(ciclo,str) and re.fullmatch(r'[0-9]{4}-[12]',ciclo),'Ciclo inválido.')
    rows=m.catalog(root,'examenes');reg=state(root);ident='pdf-'+op['opid']
    check(op['opid'] not in reg['operaciones'] and not any(x['id']==ident for x in rows) and ident not in pub.load_json(m.path(root,RETIROS)),'Examen ya registrado.')
    item={'id':ident,'tipo':tipo,'pc':pc,'ciclo':ciclo,'titulo':title.strip(),'descripcion':desc.strip(),'autor':'Docente','origen':'docente','formato':'pdf','ruta':None,'enunciadoRuta':None,'enunciadoPdfRuta':None,'solucionPdfRuta':None}
    files={};total=0
    for key in ('enunciado','solucion'):
        data=op[key];check(isinstance(data,str) and len(data)<=4*((2097152+2)//3),'PDF superior a 2 MiB.')
        if not data:continue
        try:raw=base64.b64decode(data,validate=True)
        except (ValueError,binascii.Error):raise pub.Invalid('PDF Base64 inválido.') from None
        check(0<len(raw)<=2097152,'PDF vacío o superior a 2 MiB.')
        total+=len(raw);check(total<=3*1024*1024,'Los PDF superan 3 MiB en conjunto.')
        validar_pdf_estatico(raw)
        route=f'examenes/pdfs/{ident}-{key}-{sha(raw)}.pdf';path=m.path(root,route)
        check(not path.exists() or path.read_bytes()==raw,'Colisión de PDF.')
        item[key+'PdfRuta']=route;files[route]=raw
    check(bool(files),'Adjunta al menos un PDF.')
    return rows,item,files

def nuevo_material_pdf(root,op):
    # Reutilizar la validación PDF de exámenes; los catálogos de documentos y
    # ejercicios conservan su propio formato. El archivo se publica sin convertirlo.
    s=op.get('section');art=s=='articulos'
    check(s in ('articulos','ejercicios'),'Sección PDF inválida.')
    fields={'opid','section','action','catalog','title','format','unit','description','solucion'}
    check(set(op)==(fields if art else fields|{'author','origin'}),'Campos PDF inválidos.')
    ident='pdf-'+str(op['opid']);check(ID.fullmatch(str(op['opid'])) and op['format']=='pdf' and SHA.fullmatch(str(op['catalog'])),'Operación PDF inválida.')
    cat='data/documentos.json' if art else 'data/ejercicios.json'
    check(sha(read(root,cat))==op['catalog'],'Conflicto: cambió el catálogo PDF.')
    rows=pub.load_json(m.path(root,cat)) if art else m.catalog(root,s)
    check(isinstance(rows,list) and all(isinstance(r,dict) and isinstance(r.get('id'),str) for r in rows),'Catálogo inválido.')
    check(op['opid'] not in state(root)['operaciones'] and all(r['id']!=ident for r in rows) and ident not in pub.load_json(m.path(root,RETIROS)),'PDF ya registrado.')
    title,desc,unit=op['title'],op['description'],op['unit']
    def texto_valido(v,minimo,maximo):return isinstance(v,str) and minimo<=len(v.strip())<=maximo and len(v)<=maximo and not any(c in '<>&' or ord(c)<32 for c in v)
    check(texto_valido(title,3,160) and texto_valido(desc,0,220 if art else 280),'Título o descripción inválidos.')
    units=pub.load_json(m.path(root,'data/unidades.json'))
    check(isinstance(unit,str) and re.fullmatch(r'[A-Za-z0-9_-]{1,50}',unit) and any(u.get('id')==unit for u in units) and (art or unit!='silabo'),'Unidad inválida.')
    data=op['solucion'];check(isinstance(data,str) and 0<len(data)<=4*((2097152+2)//3),'PDF superior a 2 MiB.')
    try:raw=base64.b64decode(data,validate=True)
    except (ValueError,binascii.Error):raise pub.Invalid('PDF Base64 inválido.') from None
    check(0<len(raw)<=2097152,'PDF vacío o superior a 2 MiB.');validar_pdf_estatico(raw)
    digest=sha(raw);route=f'{s}/pdfs/{ident}-{digest}.pdf';path=m.path(root,route)
    check(not path.exists() or path.read_bytes()==raw,'Colisión de PDF.')
    if art:
        item={'id':ident,'ubicacion':unit,'titulo':title.strip(),'descripcion':desc.strip(),'nombreArchivo':ident+'.pdf','tipo':'pdf','tamano':len(raw),'ruta':route,'revisionArchivo':digest}
    else:
        check(texto_valido(op['author'],1,90) and op['origin'] in ('clase','estudiante'),'Autor u origen inválido.')
        item={'id':ident,'unidad':unit,'titulo':title.strip(),'descripcion':desc.strip(),'autor':op['author'].strip(),'origen':op['origin'],'formato':'pdf','ruta':route,'enunciadoRuta':None}
    return rows,item,{route:raw}

def recursos_editoriales(root,op):
    check(set(op)=={'opid','section','action','catalog','title','recursos'} and op['section']=='recursos' and op['title']=='Recursos Adicionales','Operación de recursos inválida.')
    check(SHA.fullmatch(str(op['catalog'])) and sha(read(root,'data/recursos.json'))==op['catalog'],'Conflicto: cambió el catálogo de recursos.')
    check(op['opid'] not in state(root)['operaciones'],'Operación ya registrada.')
    old=pub.load_json(m.path(root,'data/recursos.json'))
    check(isinstance(old,dict) and old.get('version')==1 and isinstance(old.get('recursos'),list),'Catálogo de recursos inválido.')
    previous={r['id']:r for r in old['recursos']}
    types={'bibliografia':{'Libro','Referencia','Artículo','Manual'},'enlaces':{'Web','Video','Herramienta'},'software':{'Software','Herramienta','Guía'}}
    rows=op['recursos'];check(isinstance(rows,list) and len(rows)<=500,'Máximo 500 recursos.')
    seen=set()
    for r in rows:
        check(isinstance(r,dict) and set(r)=={'id','categoria','tipo','titulo','descripcion','url'} and all(isinstance(v,str) for v in r.values()),'Campos de recurso inválidos.')
        ident=r['id'];check(ID.fullmatch(ident) and ident not in seen,'ID de recurso inválido o repetido.');seen.add(ident)
        check(r['categoria'] in types and r['tipo'] in types[r['categoria']],'Categoría o tipo inválido.')
        check(1<=len(r['titulo'].strip())<=180 and len(r['descripcion'])<=350 and len(r['url'])<=2048 and not any(ord(c)<32 for v in r.values() for c in v),'Texto de recurso inválido.')
        if r['categoria']=='bibliografia':
            check(not r['url'] and ident in previous and r==previous[ident],'La bibliografía se administra exclusivamente en Firebase.')
        if r['url']:
            u=urllib.parse.urlsplit(r['url']);check(u.scheme in ('http','https') and bool(u.hostname) and not u.username and not u.password and not any(c.isspace() for c in r['url']),'URL inválida.')
        else:check(ident in previous and not previous[ident].get('url'),'Se requiere un enlace válido.')
    check([r for r in rows if r['categoria']=='bibliografia']==[r for r in old['recursos'] if r['categoria']=='bibliografia'],'No se permite modificar la bibliografía pública de respaldo.')
    return dict(old,recursos=rows)

def plan_single(root,op):
    check(isinstance(op,dict) and ID.fullmatch(str(op.get('opid',''))),'ID inválido')
    if op.get('action')=='restore':
        check(op['opid'] not in state(root)['operaciones'],'Operación ya registrada')
        try:rows,item,_,_,codes=hist.plan(root,op,types.SimpleNamespace(**globals()))
        except (OSError,subprocess.CalledProcessError,ET.ParseError) as exc:raise ValueError('No se pudieron validar los archivos históricos.') from exc
        return rows,item,None,codes
    if op.get('action')=='resources':
        return recursos_editoriales(root,op),None,None,{}
    if op.get('action')=='create_pdf':
        rows,item,_=(nuevo_examen_pdf(root,op) if op.get('section')=='examenes' else nuevo_material_pdf(root,op))
        return rows,item,None,{}
    s=op.get('section');act=op.get('action');check(s in m.SECTIONS and act in ('edit','delete','order','figure','image','statement'),'Operación inválida')
    fields={'opid','section','action','catalog'}|({'group','ids','docs'} if act=='order' else {'id','source'}|({'title','markdown'} if act=='edit' else {'title','figure','figureSource','code'} if act=='figure' else {'title','imageMode','image','imageSource','alt','format','data'} if act=='image' else {'title','format','data','statementSource'} if act=='statement' else set()))
    check(set(op)==fields|({'scope'} if 'scope' in op else set())|(({ 'line','caption'} & set(op)) if act=='image' else set()),'Campos inesperados');check(SHA.fullmatch(str(op['catalog'])),'Versión inválida')
    reg=state(root);check(op['opid'] not in reg['operaciones'],'Operación ya registrada')
    if 'scope' not in op:check(sha(read(root,f'data/{s}.json'))==op['catalog'],'Conflicto: cambió el catálogo. Recarga y solicita otra operación.')
    rows=m.catalog(root,s)
    if act=='order':
        group=op['group'];check(isinstance(group,str) and len(group)<=50,'Grupo inválido')
        check_scope_group(root,op,rows,reg)
        if s=='articulos':check(SHA.fullmatch(str(op['docs'])),'Versión de documentos inválida')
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
    if 'scope' in op:check(op['scope']=={'item':e},'Conflicto: cambió el registro seleccionado. Recarga y revisa.')
    rel=ruta(root,s,e) if e.get('ruta') and str(e['ruta']).endswith('.md') else None
    check((sha(read(root,rel)) if rel else '')==op['source'],'Conflicto: cambió el archivo fuente.')
    if act=='statement':
        _,_,_,figs=cambio_enunciado(root,op,e)
        return rows,e,rel,figs
    if act=='image':
        check(rel is not None and op['title']==e.get('titulo'),'Material o título cambiado.')
        check(not any(rel in [x.get(k) for k in ('ruta','enunciadoRuta','enunciadoPdfRuta','solucionPdfRuta')] for sec in m.SECTIONS for x in m.catalog(root,sec) if not (sec==s and x['id']==ident)), 'Fuente compartida: edición cancelada.')
        img.cambio(root,op,e,rel,pub,check,read,m.path)
        return rows,e,rel,{}
    if act=='figure':
        check(rel is not None and op['title']==e.get('titulo'),'Material o título cambiado.')
        check(not any(rel in [x.get(k) for k in ('ruta','enunciadoRuta','enunciadoPdfRuta','solucionPdfRuta')] for sec in m.SECTIONS for x in m.catalog(root,sec) if not (sec==s and x['id']==ident)), 'Fuente compartida: edición cancelada.')
        _,_,nombre,code,_=cambio_figura(root,op,e,rel)
        return rows,e,rel,{nombre:code}
    if act=='edit':
        check(not any(rel and rel in [x.get(k) for k in ('ruta','enunciadoRuta','enunciadoPdfRuta','solucionPdfRuta')] for sec in m.SECTIONS for x in m.catalog(root,sec) if not (sec==s and x['id']==ident)), 'Fuente compartida: edición cancelada.')
        check(rel is not None,'Solo se edita Markdown en esta fase');t=op['title'];check(isinstance(t,str) and 3<=len(t.strip())<=250 and not any(c in '<>&' or ord(c)<32 for c in t),'Título inválido')
        # No cambiar ruta, unidad, clasificación, autor ni enlaces del registro original.
        return rows,e,rel,figuras_editorial(op['markdown'],read(root,rel).decode('utf-8'),e,s)
    # Retirar catálogo; no romper enlaces a ejercicios desde artículos.
    for sec in m.SECTIONS:
        for x in m.catalog(root,sec):
            if sec==s and x['id']==ident:continue
            check(x.get('ejercicioId')!=ident,'Otro artículo enlaza este ejercicio. Retira primero el enlace.')
    return rows,e,rel,{}
def plan_batch(root,op):
    check(set(op)-{'legacy','scope'}=={'opid','section','action','catalog','group','docs','ids','changes'},'Campos de lote inválidos')
    s=op['section']; group=op['group']; ident=op['opid']
    check(s in m.SECTIONS and isinstance(group,str) and len(group)<=50,'Grupo inválido')
    changes=op['changes']; ids=op['ids']
    check(isinstance(changes,list) and 1<=len(changes)<=12,'Máximo 12 ediciones o retiradas por lote')
    check(len(json.dumps(op,ensure_ascii=False,separators=(',',':')).encode())<=ext.MAX_OPERACION+32768,'Lote demasiado extenso')
    check(isinstance(ids,list) and len(ids)<=1000 and all(isinstance(i,str) for i in ids) and len(ids)==len(set(ids)),'Orden final inválido')
    pref='articulo:' if s=='articulos' else ''; key='tipo' if s=='examenes' else 'unidad'
    check(ID.fullmatch(str(ident)) and SHA.fullmatch(str(op['catalog'])),'Versión o ID inválido')
    rows=m.catalog(root,s); reg=state(root);check(ident not in reg['operaciones'],'Operación ya registrada')
    check_scope_group(root,op,rows,reg)
    seen=set(); removed=[]; codes={}; plans=[]
    legacy=op.get('legacy',{});check(isinstance(legacy,dict),'Prueba de publicación antigua inválida');used_legacy=set()
    for c in changes:
        check(isinstance(c,dict) and c.get('action') in ('edit','delete'),'Cambio inválido')
        check(set(c)==({'action','id','source','title','markdown'} if c['action']=='edit' else {'action','id','source'}),'Campos de cambio inválidos')
        item=c['id'];check(isinstance(item,str) and item not in seen,'Cambios duplicados');seen.add(item)
        sub={**c,'opid':ident,'section':s,'catalog':op['catalog']}
        if s=='articulos' and c['action']=='delete' and isinstance(c['source'],str) and re.fullmatch(r'firebase:[0-9]{1,16}',c['source']):
            check(re.fullmatch(r'firebase-[A-Za-z0-9_-]{1,100}',item) and not any(x['id']==item for x in rows),'La publicación antigua ya migró o el ID es inválido')
            check(legacy.get(item)=={'unit':group,'source':c['source']},'La publicación antigua cambió, no existe o pertenece a otro grupo')
            check(item not in pub.load_json(m.path(root,RETIROS)),'La publicación ya fue retirada')
            used_legacy.add(item);e={'id':item,'unidad':group};rel=None;figs={}
        else:
            if 'scope' in op:
                # The entire group snapshot was checked above, including metadata.
                sub['scope']={'item':next((x for x in rows if x['id']==item),None)}
            _,e,rel,figs=plan_single(root,sub);check(e.get(key)==group,'Cambio fuera del grupo')
        if c['action']=='delete':removed.append(pref+item)
        else:
            for n,code in figs.items():check(n not in codes or codes[n]==code,'Colisión de figura');codes[n]=code
        plans.append((c,e if item in used_legacy else next(x for x in rows if x['id']==item),rel))
    check(set(legacy)==used_legacy,'Evidencia de publicaciones antiguas inesperada')
    check(len(codes)<=24,'Máximo 24 figuras nuevas o modificadas por lote')
    check(not set(removed).intersection(ids),'Un elemento retirado aparece en el orden final')
    # Valida la permutación sobre el catálogo ANTERIOR a cualquier modificación.
    order=dict(opid=ident,section=s,action='order',catalog=op['catalog'],group=group,docs=op['docs'],ids=ids+removed)
    if 'scope' in op:order['scope']=op['scope']
    plan_single(root,order)
    return rows,plans,None,codes

def plan(root,op):
    return plan_batch(root,op) if isinstance(op,dict) and op.get('action')=='batch' else plan_single(root,op)

def compile_op(root,op,out):
    # Los conflictos terminales se registran, no se reintentan indefinidamente.
    try: _,item,rel,codes=plan(root,op); error=False
    except (ValueError,pub.Invalid,KeyError,TypeError):codes={};error=True
    out.mkdir(parents=True,exist_ok=False)
    for n,c in codes.items():
        existing=destino_operacion(root,op,item,rel,n)
        try:
            cache=m.path(root,'assets/tikz-precompilado/v3/'+n)
            if existing.is_file():raw=tikz.validar_svg(existing.read_bytes())
            elif op.get('action')!='figure' and cache.is_file():raw=tikz.validar_svg(cache.read_bytes())
            else:raw=tikz.compilar(c,'mc325-tikz-piloto:local')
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
    except (ValueError,pub.Invalid,KeyError,TypeError) as exc:
        check(info=={'op_sha':sha(m.encode(op)),'figuras':[],'rechazada':True} and {p.name for p in out.iterdir()}=={'informe.json'},'Rechazo no coincide')
        reg['operaciones'][ident]={'estado':'rechazada','motivo':('Restauración rechazada: '+str(exc)[:240] if op.get('action')=='restore' and isinstance(exc,ValueError) else 'Conflicto o formato no admitido. Recarga y revisa el material.')}
        m.path(root,RECEIPTS).write_bytes(m.encode(reg));print('Operación rechazada sin modificar material.');return
    if info=={'op_sha':sha(m.encode(op)),'figuras':[],'rechazada':False,'fallo_compilacion':True}:
        check(bool(codes) and {p.name for p in out.iterdir()}=={'informe.json'},'Informe de fallo inválido')
        reg['operaciones'][ident]={'estado':'rechazada','motivo':'Una figura TikZ no superó la compilación o validación. Corrige el contenido y solicita otra edición.'}
        m.path(root,RECEIPTS).write_bytes(m.encode(reg));return
    check(info=={'op_sha':sha(m.encode(op)),'figuras':sorted(codes),'rechazada':False} and {p.name for p in out.iterdir()}==set(codes)|{'informe.json'},'Artefacto inválido')
    svg={}
    for n in codes:
        p=out/n;check(p.is_file() and not p.is_symlink() and p.stat().st_size<=tikz.MAX_SVG,'SVG inválido');raw=tikz.validar_svg(p.read_bytes());dst=destino_operacion(root,op,e,rel,n);check(not dst.exists() or dst.read_bytes()==raw,'Colisión SVG');svg[n]=raw
    s,act=op['section'],op['action'];cat=m.path(root,f'data/{s}.json')
    if act=='restore':
        rows,item,updated,writes,_=hist.plan(root,op,types.SimpleNamespace(**globals()))
        for route,raw in writes.items():
            path=m.path(root,route);path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(raw)
        if svg:
            manifest=m.path(root,'assets/tikz-precompilado/v3/manifest.json');index=pub.load_json(manifest) if manifest.exists() else {}
            for n,raw in svg.items():
                dst=destino_operacion(root,op,item,None,n);dst.parent.mkdir(parents=True,exist_ok=True)
                if not dst.exists():dst.write_bytes(raw)
                index[n[:-4]]=opt.dimensiones(raw)
            manifest.write_text(json.dumps(index,sort_keys=True,separators=(',',':'))+'\n',encoding='utf-8')
        item.clear();item.update(updated)
        m.path(root,'data/'+op['kind']+'.json').write_bytes(m.encode(rows))
        reg['operaciones'][ident]={'estado':'aplicada','seccion':s,'accion':act}
        m.path(root,RECEIPTS).write_bytes(m.encode(reg));print('Versión histórica restaurada; pendiente despliegue.');return
    if act=='resources':
        cat.write_bytes(m.encode(rows))
        reg['operaciones'][ident]={'estado':'aplicada','seccion':s,'accion':act}
        m.path(root,RECEIPTS).write_bytes(m.encode(reg));print('Recursos integrados; pendiente despliegue.');return
    if act=='create_pdf':
        rows,item,files=(nuevo_examen_pdf(root,op) if s=='examenes' else nuevo_material_pdf(root,op))
        now=datetime.datetime.now(datetime.timezone.utc)
        if s=='articulos':
            cat=m.path(root,'data/documentos.json');item['fechaRegistro']=int(now.timestamp()*1000)
        else:item['fecha']=now.isoformat().replace('+00:00','Z')
        for route,raw in files.items():
            path=m.path(root,route);path.parent.mkdir(parents=True,exist_ok=True)
            if not path.exists():path.write_bytes(raw)
        rows.append(item);cat.write_bytes(m.encode(rows))
        reg['operaciones'][ident]={'estado':'aplicada','seccion':s,'accion':act}
        m.path(root,RECEIPTS).write_bytes(m.encode(reg));print('Material PDF integrado; pendiente despliegue.');return
    if act=='statement':
        key,value,raw,_=cambio_enunciado(root,op,e)
        if raw is not None:
            f=m.path(root,value);f.parent.mkdir(parents=True,exist_ok=True)
            if not f.exists():f.write_bytes(raw)
        for n,svg_raw in svg.items():
            for dst in destinos_enunciado(root,op,e,n):
                dst.parent.mkdir(parents=True,exist_ok=True)
                if not dst.exists():dst.write_bytes(svg_raw)
                if dst.parent.name=='v3':
                    manifest=dst.parent/'manifest.json';index=pub.load_json(manifest) if manifest.exists() else {}
                    index[n[:-4]]=opt.dimensiones(dst.read_bytes())
                    manifest.write_text(json.dumps(index,sort_keys=True,separators=(',',':'))+'\n',encoding='utf-8')
        e[key]=value
        cat.write_bytes(m.encode(rows))
        reg['operaciones'][ident]={'estado':'aplicada','seccion':s,'accion':act}
        m.path(root,RECEIPTS).write_bytes(m.encode(reg));print('Enunciado independiente integrado; pendiente despliegue.');return
    if act=='image':
        nuevo,dest,raw=img.cambio(root,op,e,rel,pub,check,read,m.path)
        if dest:
            f=m.path(root,dest);f.parent.mkdir(parents=True,exist_ok=True)
            if not f.exists():f.write_bytes(raw)
        e['revision']=sha(nuevo.encode())[:16]
        m.path(root,rel).write_bytes(nuevo.encode());cat.write_bytes(m.encode(rows))
        reg['operaciones'][ident]={'estado':'aplicada','seccion':s,'accion':act}
        m.path(root,RECEIPTS).write_bytes(m.encode(reg));print('Imagen individual integrada; pendiente despliegue.');return
    if act=='figure':
        nuevo,version,nombre,_,fuente=cambio_figura(root,op,e,rel)
        dst=destino_figura(root,op,e,rel); raw=svg[nombre]
        if fuente:
            f=m.path(root,str(CARPETA_FUENTES/(fuente+'.tikz'))); datos=op['code'].encode()
            check(not f.exists() or f.read_bytes()==datos,'Colisión de fuente TikZ.')
        # Todo se valida antes de escribir; no se elimina ninguna versión antigua.
        if fuente:
            f.parent.mkdir(parents=True,exist_ok=True)
            if not f.exists():f.write_bytes(datos)
        dst.parent.mkdir(parents=True,exist_ok=True)
        if not dst.exists():dst.write_bytes(raw)
        # Actualizar el manifiesto local v3, además de la regeneración de Pages.
        if version=='v3':
            manifest=dst.parent/'manifest.json'; index=pub.load_json(manifest) if manifest.exists() else {}
            index[nombre[:-4]]=opt.dimensiones(raw)
            manifest.write_text(json.dumps(index,sort_keys=True,separators=(',',':'))+'\n',encoding='utf-8')
        e['revision']=sha(nuevo.encode())[:16]
        m.path(root,rel).write_bytes(nuevo.encode());cat.write_bytes(m.encode(rows))
        reg['operaciones'][ident]={'estado':'aplicada','seccion':s,'accion':act}
        m.path(root,RECEIPTS).write_bytes(m.encode(reg));print('Figura individual integrada; pendiente despliegue.');return
    def apply_item(c,item,source):
        nonlocal rows
        if c['action']=='edit':
            raw=c['markdown'].encode();previous=read(root,source)
            item['titulo']=c['title'].strip()
            if raw!=previous:
                item['revision']=sha(raw)[:16]
                # No transformar artículos históricos al modo sanitizado de aportes.
                # Mantener las rutas/editorial y el número de capítulos preexistentes
                # si únicamente se corrigen fórmulas, texto o títulos.
                if item.get('modoLectura')=='capitulos':
                    encabezados=lambda t:len(re.findall(r'^#{1,2}\s+.+$',t,re.M))
                    if encabezados(previous.decode('utf-8'))!=encabezados(c['markdown']):item.pop('numeroCapitulos',None)
                m.path(root,source).write_bytes(raw)
        else:
            rows=[x for x in rows if x['id']!=item['id']]; retired=pub.load_json(m.path(root,RETIROS));retired[item['id']]={'seccion':s,'revision_anterior':c['source']};m.path(root,RETIROS).write_bytes(m.encode(retired))
            if source and item['id'].startswith('firebase-') and Path(source).stem==item['id']:
                if not any(source in [x.get(k) for k in ('ruta','enunciadoRuta','enunciadoPdfRuta','solucionPdfRuta')] for sec in m.SECTIONS for x in m.catalog(root,sec) if not(sec==s and x['id']==item['id'])):m.path(root,source).unlink()
    if act=='batch':
        # plan() y todos los SVG ya fueron comprobados antes de escribir.
        for c,item,source in e:apply_item(c,item,source)
    elif act in ('edit','delete'):apply_item(op,e,rel)
    if act in ('order','batch'):
        ranks={i:n for n,i in enumerate(op['ids'])};group=op['group']
        for x in rows:
            k='articulo:'+x['id'] if s=='articulos' else x['id']
            if x.get('tipo' if s=='examenes' else 'unidad')==group and k in ranks:x['orden']=ranks[k]
        if s=='articulos':
            docs=pub.load_json(m.path(root,'data/documentos.json'))
            for x in docs:
                if x.get('ubicacion')==group and 'documento:'+x['id'] in ranks:x['orden']=ranks['documento:'+x['id']]
            m.path(root,'data/documentos.json').write_bytes(m.encode(docs))
        reg['orden'].setdefault(s,{})[group]=op['ids']
    cat.write_bytes(m.encode(rows))
    for n,raw in svg.items():
        dst=m.path(root,m.mod.CARPETA+'/'+n);dst.parent.mkdir(parents=True,exist_ok=True)
        if not dst.exists():dst.write_bytes(raw)
    reg['operaciones'][ident]={'estado':'aplicada','seccion':s,'accion':act}
    m.path(root,RECEIPTS).write_bytes(m.encode(reg));print('Operación editorial integrada; pendiente despliegue.')
def main():
    p=argparse.ArgumentParser();p.add_argument('modo',choices=['elegir','compilar','integrar','necesita-compilar']);p.add_argument('--root',type=Path,required=True);p.add_argument('--entrada',type=Path,required=True);p.add_argument('--salida',type=Path);a=p.parse_args();r=a.root.resolve()
    if a.modo=='elegir':choose(r,a.entrada)
    else:
        op=pub.load_json(a.entrada)
        if a.modo=='necesita-compilar':
            try: _,_,_,codes=plan(r,op)
            except (ValueError,pub.Invalid,KeyError,TypeError):codes={}
            print('true' if codes else 'false')
        else:(compile_op if a.modo=='compilar' else integrate)(r,op,a.salida)
if __name__=='__main__':
    try:main()
    except Exception as e:print('ERROR editorial: '+str(e),file=sys.stderr);sys.exit(1)
