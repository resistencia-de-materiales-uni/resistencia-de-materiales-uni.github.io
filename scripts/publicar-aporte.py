#!/usr/bin/env python3
"""MC325 fase 6B piloto: transferencia de una publicación aprobada a una rama de prueba.
No ejecuta Markdown/TeX. No escribe Firestore. No accede a aportes privados.
"""
import argparse
import base64
import binascii
import struct
import zlib
import datetime as dt
import hashlib
import json
import os
from pathlib import Path
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

BASE = 'https://firestore.googleapis.com/v1/projects/mc325-web/databases/(default)/documents'
SECTIONS = ('articulos', 'ejercicios', 'examenes')
ID_RE = re.compile(r'[A-Za-z0-9_-]{1,100}\Z')
DATE_RE = re.compile(r'\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,9})?Z\Z')

class Invalid(Exception):
    pass

def require(ok, message):
    if not ok:
        raise Invalid(message)

def api(path, payload=None):
    token = os.environ.get('ACCESS_TOKEN')
    require(token, 'Falta el token temporal de lectura.')
    request = urllib.request.Request(BASE + path,
        data=None if payload is None else json.dumps(payload).encode(),
        headers={'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            return json.load(response)
    except urllib.error.HTTPError as e:
        raise Invalid(f'Firestore devolvió HTTP {e.code}. No se cambió ningún documento.') from None
    except (OSError, ValueError):
        raise Invalid('Error de conexión o respuesta de Firestore.') from None

def query(limit=501):
    # Solo metadatos: no leer cuerpos, autores, correos ni solicitudes privadas.
    return api(':runQuery', {'structuredQuery': {'from': [{'collectionId':'publicaciones'}],
        'select': {'fields': [{'fieldPath':k} for k in ('section','githubQueue')]},
        'orderBy':[{'field':{'fieldPath':'__name__'},'direction':'ASCENDING'}], 'limit':limit}})

def field(doc, name, kind):
    value = doc.get('fields', {}).get(name, {})
    require(kind in value, 'Metadatos de publicación incompletos o inválidos.')
    return value[kind]

INVENTORY_STATES=('en_github','retirados','en_cola','solo_firebase','revisar')

def classify_inventory(root, rows):
    catalogs={s:load_json(safe_path(root,f'data/{s}.json')) for s in SECTIONS}
    require(all(isinstance(v,list) and all(isinstance(e,dict) and isinstance(e.get('id'),str) for e in v) for v in catalogs.values()), 'Catálogo no válido para inventario.')
    rp=safe_path(root,'data/retiros-github.json')
    removed=load_json(rp) if rp.exists() else {}
    require(isinstance(removed,dict),'Registro de retiradas no válido.')
    counts={s:{k:0 for k in INVENTORY_STATES} for s in (*SECTIONS,'otros')}
    for d in rows:
        name=d.get('name',''); ident=name.rsplit('/',1)[-1]
        require(ID_RE.fullmatch(ident) and name=='projects/mc325-web/databases/(default)/documents/publicaciones/'+ident,'Documento de inventario inesperado.')
        sec=d.get('fields',{}).get('section',{}).get('stringValue')
        group=sec if sec in SECTIONS else 'otros'
        q=d.get('fields',{}).get('githubQueue',{})
        eid='firebase-'+ident
        matches=[s for s,entries in catalogs.items() for e in entries if e['id']==eid]
        if group=='otros' or (q and q.get('booleanValue') is not True and q.get('booleanValue') is not False) or (matches and matches!=[sec]) or (matches and eid in removed): state='revisar'
        elif eid in removed: state='retirados'
        elif matches: state='en_github'
        elif q.get('booleanValue') is True: state='en_cola'
        else: state='solo_firebase'
        counts[group][state]+=1
    return counts

def preview_counts():
    root=Path(__file__).resolve().parent.parent
    rows=[r['document'] for r in query() if 'document' in r]
    limited=len(rows)>=501
    counts=classify_inventory(root,rows[:500])
    print('MC325 - Inventario fase 6E.1 (solo metadatos, sin escritura)')
    print('Seccion | En GitHub | Retirados | En cola | Solo Firebase | Revisar')
    for section,values in counts.items():
        print(section+' | '+' | '.join(str(values[k]) for k in INVENTORY_STATES))
    total={k:sum(v[k] for v in counts.values()) for k in INVENTORY_STATES}
    print('TOTAL | '+' | '.join(str(total[k]) for k in INVENTORY_STATES))
    print('Registros analizados:',sum(total.values()))
    print('Inventario PARCIAL (limite 500); no usar para limpieza.' if limited else 'Inventario completo dentro del limite de consulta.')
    print('En GitHub: presencia del ID en el catalogo de este commit, no prueba de igualdad de contenido ni de despliegue.')
    print('Solo Firebase: sin autorizacion registrada para GitHub; requiere revision antes de transferir.')
    print('No se han transferido ni eliminado documentos.')
    if limited or any(total[k] for k in ('en_cola','solo_firebase','revisar')):
        print('6F.1 omitida: inventario parcial o contenido pendiente.')
        return
    print('MC325 - Fase 6F.1: verificar copias en main y sitio publicado (sin escritura)')
    import importlib.util
    spec=importlib.util.spec_from_file_location('audit_copies',Path(__file__).with_name('verificar-copias.py'))
    audit=importlib.util.module_from_spec(spec);spec.loader.exec_module(audit)
    audit.audit(sys.modules[__name__],root,rows)

def snapshot(docid):
    require(ID_RE.fullmatch(docid), 'Identificador inválido. Usa el ID de Firestore sin el prefijo firebase-.')
    # La consulta por nombre obtiene un readTime; leer ambos documentos en el mismo instante.
    name = 'projects/mc325-web/databases/(default)/documents/publicaciones/' + docid
    response = api(':runQuery', {'structuredQuery': {'from':[{'collectionId':'publicaciones'}],
        'where':{'fieldFilter':{'field':{'fieldPath':'__name__'},'op':'EQUAL','value':{'referenceValue':name}}},'limit':1}})
    rows = [r for r in response if 'document' in r]
    require(len(rows)==1, 'No existe la publicación aprobada indicada.')
    row = rows[0]
    doc = row['document']
    require(doc.get('name') == name, 'La publicación recibida no coincide con el ID solicitado.')
    readtime = row.get('readTime','')
    require(DATE_RE.fullmatch(readtime), 'No se obtuvo una fecha de lectura consistente.')
    # Firestore REST acepta precisión de microsegundos; readTime normalmente ya la usa.
    frac = readtime.partition('.')[2].rstrip('Z')
    require(len(frac)<=6 or not frac[6:].strip('0'), 'Precisión de lectura no admitida; reintenta.')
    if len(frac)>6: readtime = readtime.split('.')[0]+'.'+frac[:6]+'Z'
    content = api('/publicaciones/'+docid+'/contenido/texto?'+urllib.parse.urlencode({'readTime':readtime}))
    pc = doc.get('fields',{}).get('examPc',{})
    require('nullValue' in pc or 'integerValue' in pc, 'Clasificación de examen inválida.')
    item={'id':docid, 'section':field(doc,'section','stringValue'),
        'unit':field(doc,'unit','stringValue'), 'title':field(doc,'title','stringValue'),
        'author':field(doc,'authorName','stringValue'), 'published':field(doc,'published','timestampValue'),
        'type':field(doc,'examType','stringValue'), 'pc':int(pc['integerValue']) if 'integerValue' in pc else None,
        'cycle':field(doc,'examCycle','stringValue'), 'markdown':field(content,'markdown','stringValue')}
    if 'enunciadoPng' in content.get('fields',{}):
        item['enunciadoPng']=field(content,'enunciadoPng','stringValue')
    if 'enunciadoMarkdown' in content.get('fields',{}):
        item['enunciadoMarkdown']=field(content,'enunciadoMarkdown','stringValue')
    if 'adjuntosJson' in content.get('fields',{}):
        item['adjuntosJson']=field(content,'adjuntosJson','stringValue')
    return item

def load_json(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))

def safe_path(root, rel):
    p=root
    for part in Path(rel).parts:
        require(part not in ('..','.','/'), 'Ruta no admitida.')
        p=p/part
        require(not p.is_symlink(), 'Ruta con enlace simbólico; operación cancelada.')
    return p

def normalizar_png(value):
    # Only accept bounded RGB/RGBA PNGs, without metadata, executable attachments or trailing bytes.
    require(isinstance(value,str) and 0<len(value)<=400000,'Enunciado fuera del límite.')
    try: raw=base64.b64decode(value,validate=True)
    except (ValueError,binascii.Error): raise Invalid('Enunciado base64 inválido.') from None
    require(len(raw)<=300000 and raw.startswith(b'\x89PNG\r\n\x1a\n'),'Enunciado PNG inválido.')
    pos=8; header=None; data=[]; ended=False; seen_idat=False; closed_idat=False; count=0
    while pos<len(raw):
        count+=1; require(count<=1024 and pos+12<=len(raw),'Estructura PNG inválida.')
        n=struct.unpack_from('>I',raw,pos)[0]; typ=raw[pos+4:pos+8]; end=pos+12+n
        require(end<=len(raw) and re.fullmatch(rb'[A-Za-z]{4}',typ),'Bloque PNG inválido.')
        block=raw[pos+8:pos+8+n]
        require(zlib.crc32(typ+block)==struct.unpack_from('>I',raw,pos+8+n)[0],'CRC PNG inválido.')
        pos=end
        if header is None:
            require(typ==b'IHDR' and n==13,'Cabecera PNG inválida.')
            w,h,depth,color,comp,filt,interlace=struct.unpack('>IIBBBBB',block)
            require(1<=w<=1800 and 1<=h<=1800 and depth==8 and color in (2,6) and (comp,filt,interlace)==(0,0,0),'Dimensiones o formato PNG no admitidos.')
            header=block; row=1+w*(3 if color==2 else 4)
        elif typ==b'IDAT':
            require(not closed_idat,'Bloques IDAT no consecutivos.');seen_idat=True;data.append(block)
        elif typ==b'IEND':
            require(n==0 and seen_idat and pos==len(raw),'Final PNG inválido.');ended=True;break
        else:
            require(typ[0:1].islower(),'Bloque crítico PNG no admitido.')
            if seen_idat: closed_idat=True
    require(ended,'Falta el final PNG.')
    try:
        dec=zlib.decompressobj(); pixels=dec.decompress(b''.join(data),row*h+1)
        require(len(pixels)==row*h and dec.eof and not dec.unused_data and not dec.unconsumed_tail,'Datos PNG inválidos.')
    except zlib.error: raise Invalid('Compresión PNG inválida.') from None
    require(all(pixels[i]<5 for i in range(0,len(pixels),row)),'Filtro PNG inválido.')
    def chunk(t,b): return struct.pack('>I',len(b))+t+b+struct.pack('>I',zlib.crc32(t+b))
    # Preserve only the actual pixel data; remove any ancillary metadata.
    return b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',header)+chunk(b'IDAT',b''.join(data))+chunk(b'IEND',b'')

# Las imágenes adjuntas se validan en el runner antes de crear archivos públicos.
# SVG estático: reconstrucción XML con lista de elementos/atributos y CSS permitidos.
_SVG='http://www.w3.org/2000/svg'
_XLINK='http://www.w3.org/1999/xlink'
_IMG_EXT=re.compile(r'\.(?:png|jpe?g|webp|svg)\Z',re.I)
_SVG_TAGS=set('svg g defs path use rect circle ellipse line polyline polygon clipPath mask pattern linearGradient radialGradient stop symbol title desc text tspan textPath marker'.split())
_SVG_CSS=set('fill fill-rule fill-opacity stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset opacity clip-path clip-rule mask stop-color stop-opacity color font-family font-size font-weight font-style font-variant font-stretch text-anchor dominant-baseline alignment-baseline baseline-shift letter-spacing word-spacing text-decoration display visibility vector-effect paint-order marker-start marker-mid marker-end shape-rendering text-rendering overflow'.split())
_SVG_ATTRS=_SVG_CSS|set('id class style role aria-label aria-hidden version viewBox width height x y x1 y1 x2 y2 cx cy r rx ry d points transform clipPathUnits maskUnits maskContentUnits patternUnits patternContentUnits patternTransform gradientUnits gradientTransform spreadMethod offset fx fy fr preserveAspectRatio dx dy rotate textLength lengthAdjust startOffset method spacing refX refY markerWidth markerHeight markerUnits orient'.split())

def adjunto_path(p):
    return isinstance(p,str) and 0<len(p)<=220 and all(x and x not in ('.','..') and len(x)<=120 and not x.startswith('.') and not re.search(r'[\\:\x00-\x1f\x7f<>"\'?#%]',x) for x in p.split('/'))

def svg_adjunto(raw):
    import xml.etree.ElementTree as ET
    import math
    require(0<len(raw)<=300000,'SVG fuera del límite.')
    text=raw.decode('utf-8-sig')
    require(not re.search(r'<!\s*(?:DOCTYPE|ENTITY)|<\?(?!xml\s)',text,re.I),'SVG con declaración externa prohibida.')
    try: root=ET.fromstring(text)
    except ET.ParseError: raise Invalid('SVG XML inválido.') from None
    require(root.tag==f'{{{_SVG}}}svg','Raíz SVG inválida.')
    ids=set(); refs=[]; use_targets=[]; by_id={}; count=0
    # Se eliminan solo metadatos de editores (nunca se publican sus XML arbitrarios).
    ignored_namespaces={'http://www.inkscape.org/namespaces/inkscape','http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd'}
    def safe_value(k,v):
        require(len(v)<=100000 and not re.search(r'[\\\x00-\x08\x0b\x0c\x0e-\x1f<>]|(?:https?:|data:|javascript:|@import|expression\s*\(|var\s*\(|/\*)',v,re.I),'Valor SVG no permitido.')
        if re.search(r'url\s*\(',v,re.I):
            m=re.fullmatch(r'url\(\s*["\']?#([A-Za-z0-9_.:-]+)["\']?\s*\)',v,re.I)
            require(k in ('fill','stroke','clip-path','mask','marker-start','marker-mid','marker-end') and m,'Recurso SVG no local.')
            refs.append(m.group(1))
        elif k in _SVG_CSS:
            require(not re.search(r'[{};@]',v),'CSS SVG no permitido.')
        return v
    def walk(node,depth=0):
        nonlocal count
        count+=1;require(count<=12000 and depth<=60,'SVG demasiado complejo.')
        require(node.tag.startswith(f'{{{_SVG}}}') and node.tag.split('}',1)[1] in _SVG_TAGS,'Elemento SVG no admitido (solo dibujo estático).')
        kind=node.tag.split('}',1)[1]
        for key,val in list(node.attrib.items()):
            if key.startswith('{') and key.split('}',1)[0][1:] in ignored_namespaces:
                del node.attrib[key];continue
            if key in ('href',f'{{{_XLINK}}}href'):
                require(kind in ('use','linearGradient','radialGradient','pattern','textPath') and re.fullmatch(r'#[A-Za-z0-9_.:-]+',val),'Enlace SVG externo o no permitido.')
                refs.append(val[1:]);use_targets.append((kind,val[1:]));continue
            if key in ('{http://www.w3.org/XML/1998/namespace}space','{http://www.w3.org/XML/1998/namespace}lang'):
                require(len(val)<=50,'Atributo XML no admitido.');continue
            require(key in _SVG_ATTRS,'Atributo SVG no admitido.')
            if key=='id':
                require(re.fullmatch(r'[A-Za-z0-9_.:-]+',val) and val not in ids,'ID SVG inválido o duplicado.');ids.add(val);by_id[val]=node
            elif key=='style':
                styles=[]
                for part in val.split(';'):
                    if not part.strip():continue
                    prop,sep,value=part.partition(':');prop=prop.strip().lower();value=value.strip()
                    require(sep and prop in _SVG_CSS and value,'Propiedad CSS SVG no admitida.')
                    styles.append(prop+':'+safe_value(prop,value))
                node.set('style',';'.join(styles))
            else:safe_value(key,val)
        for child in list(node):
            if child.tag==f'{{{_SVG}}}metadata' or (child.tag.startswith('{') and child.tag.split('}',1)[0][1:] in ignored_namespaces):node.remove(child)
            else:walk(child,depth+1)
    walk(root)
    if 'viewBox' in root.attrib:
        try:v=[float(x) for x in re.split(r'[\s,]+',root.attrib['viewBox'].strip())]
        except ValueError:raise Invalid('viewBox SVG inválido.') from None
        require(len(v)==4 and all(math.isfinite(x) and abs(x)<=100000 for x in v) and min(v[2:])>0,'viewBox SVG inválido.')
    else:
        for k in ('width','height'):
            m=re.fullmatch(r'([0-9]+(?:\.[0-9]+)?)(?:px|pt|mm|cm|in)?',root.get(k,''))
            require(m and 0<float(m.group(1))<=10000,'SVG requiere viewBox o dimensiones válidas.')
    require(all(r in ids for r in refs),'Referencia SVG local sin destino.')
    # Bloquea ciclos de referencias y expansiones recursivas de <use>.
    def dependencies(node):
        result=set()
        for n in node.iter():
            for k,v in n.attrib.items():
                if k in ('href',f'{{{_XLINK}}}href'):result.add(v[1:])
                else:result.update(re.findall(r'url\(\s*["\']?#([A-Za-z0-9_.:-]+)["\']?\s*\)',v,re.I))
        return result
    # Solo analizar destinos referenciados, con límite de trabajo.
    require(len(set(refs))<=1000 and len(refs)<=12000,'Demasiadas referencias SVG.')
    graph={r:dependencies(by_id[r]) for r in set(refs)}
    done=set();active=set()
    def visit(r,depth=0):
        require(depth<=16 and r not in active,'Referencia SVG recursiva.')
        if r in done:return
        active.add(r)
        for t in graph.get(r,()):visit(t,depth+1)
        active.remove(r);done.add(r)
    for r in graph:visit(r)
    for kind,r in use_targets:
        if kind=='use':require(not any(n.tag==f'{{{_SVG}}}use' for n in by_id[r].iter()),'No se admite use anidado en SVG.')
    ET.register_namespace('',_SVG);ET.register_namespace('xlink',_XLINK)
    return ET.tostring(root,encoding='utf-8',xml_declaration=True)

def preparar_adjuntos(root,item,route):
    """Devuelve Markdown con rutas públicas y archivos validados. Sin escritura."""
    import posixpath,html
    md=item['markdown']; payload=item.get('adjuntosJson')
    if payload is None:return md,{}
    require(isinstance(payload,str) and 0<len(payload.encode())<=(240000 if item.get('enunciadoPng') else 440000),'Adjuntos fuera del presupuesto temporal.')
    try:data=json.loads(payload)
    except ValueError:raise Invalid('Adjuntos JSON inválidos.') from None
    require(isinstance(data,dict) and set(data)=={'v','documento','imagenes'} and type(data['v']) is int and data['v']==1,'Formato de adjuntos inválido.')
    doc=data['documento'];images=data['imagenes']
    require(doc=='' or (adjunto_path(doc) and re.search(r'\.(md|txt)\Z',doc,re.I)),'Ruta del Markdown ZIP inválida.')
    require(isinstance(images,list) and 1<=len(images)<=12,'Máximo 12 imágenes por aporte.')
    refs={}; output={}; lower=set()
    for e in images:
        require(isinstance(e,dict) and set(e)=={'path','format','data'},'Imagen adjunta inválida.')
        p,fmt,b64=e['path'],e['format'],e['data']
        require(adjunto_path(p) and _IMG_EXT.search(p) and p.lower() not in lower,'Nombre duplicado o ruta de imagen no permitida.')
        lower.add(p.lower())
        require(isinstance(fmt,str) and fmt==('svg' if p.lower().endswith('.svg') else 'png') and isinstance(b64,str) and 0<len(b64)<=400000,'Tipo o tamaño de imagen no permitido.')
        if fmt=='png':raw=normalizar_png(b64)
        else:
            try:raw=svg_adjunto(base64.b64decode(b64,validate=True))
            except (ValueError,binascii.Error,UnicodeError) as exc:
                if isinstance(exc,Invalid):raise
                raise Invalid('SVG adjunto inválido.') from None
        dest=f'{item["section"]}/adjuntos/firebase-{item["id"]}/{hashlib.sha256(raw).hexdigest()}.{fmt}'
        safe_path(root,dest);refs[p]=dest;output[dest]=raw
    used=set()
    def resolve(src):
        decoded=urllib.parse.unquote(html.unescape(src))
        if re.match(r'^(?:https?://|//|data:|#)',decoded,re.I):return src
        require(not re.match(r'^[a-z][a-z0-9+.-]*:',decoded,re.I) and '\\' not in decoded,'Referencia de imagen no permitida.')
        local=decoded.split('#',1)[0].split('?',1)[0]
        normalized=posixpath.normpath(posixpath.join(posixpath.dirname(doc),local)) if not local.startswith('/') else local.lstrip('/')
        match=normalized if normalized in refs else None
        if match is None and not doc:
            base=posixpath.basename(local); matches=[p for p in refs if p==base]
            if len(matches)==1:match=matches[0]
        if match is not None:used.add(match);return '/'+refs[match]
        # Las referencias a imágenes ya presentes en el repositorio se mantienen.
        choices=[posixpath.normpath(posixpath.join(posixpath.dirname(route),local)),posixpath.normpath(local.lstrip('/'))] if not local.startswith('/') else [posixpath.normpath(local.lstrip('/'))]
        for rel in choices:
            if not rel.startswith('../') and rel!='..' and not rel.startswith('/') and _IMG_EXT.search(rel) and not any(x.startswith('.') for x in rel.split('/')):
                if safe_path(root,rel).is_file():return '/'+urllib.parse.quote(rel,safe='/')
        raise Invalid('Imagen local no encontrada. Adjunta los archivos con los nombres y rutas del Markdown.')
    # Evitar modificar TeX y ejemplos de código. Admitir Markdown en línea,
    # definiciones de referencia e HTML img con src entre comillas.
    protect=re.compile(r'<script\s+type=["\']text/tikz["\'][^>]*>[\s\S]*?</script\s*>|^\s*```[^\n]*\n[\s\S]*?^\s*```[^\n]*$|^\s*~~~[^\n]*\n[\s\S]*?^\s*~~~[^\n]*$',re.I|re.M)
    inline=re.compile(r'(!\[(?:\\.|[^\]\n])*\]\(\s*)(<[^>\n]+>|[^\s)]+)(?=\s|\))')
    definitions=re.compile(r'^( {0,3}\[[^\]\n]+\]:\s*)(<[^>\n]+>|[^\s]+)',re.M)
    htmlimg=re.compile(r'<img\b[^>]*>',re.I)
    srcattr=re.compile(r'(\s+src\s*=\s*)(["\'])(.*?)\2',re.I|re.S)
    def rewrite(s):
        def ref(m):
            dest=m.group(2);raw=dest[1:-1] if dest.startswith('<') else dest
            return m.group(1)+resolve(raw)
        s=inline.sub(ref,s)
        def definition(m):
            raw=m.group(2).strip('<>');path=urllib.parse.unquote(raw).split('?',1)[0].split('#',1)[0]
            return ref(m) if _IMG_EXT.search(path) else m.group(0)
        s=definitions.sub(definition,s)
        def tag(m):
            t=m.group(0);require(not re.search(r'\bsrcset\s*=',t,re.I),'Usa src simple, no srcset, para imágenes adjuntas.')
            require(srcattr.search(t),'Usa src entre comillas en las imágenes HTML.')
            return srcattr.sub(lambda a:a.group(1)+a.group(2)+resolve(a.group(3))+a.group(2),t,count=1)
        return htmlimg.sub(tag,s)
    chunks=[];pos=0
    for m in protect.finditer(md):chunks.extend((rewrite(md[pos:m.start()]),m.group(0)));pos=m.end()
    chunks.append(rewrite(md[pos:]));md=''.join(chunks)
    require(len(md)<=60000,'El Markdown con rutas definitivas supera el límite de 60 000 caracteres.')
    # Archivos no referenciados también se conservan (por ejemplo, referencias de uso futuro).
    return md,output

def apply(root, item):
    required={'id','section','unit','title','author','published','type','pc','cycle','markdown'}
    require(isinstance(item,dict) and required<=set(item)<=required|{'enunciadoPng','enunciadoMarkdown','adjuntosJson'}, 'Formato de transferencia inválido.')
    ident, section, unit = item['id'],item['section'],item['unit']
    require(isinstance(ident,str) and ID_RE.fullmatch(ident), 'ID inválido.')
    require(section in SECTIONS, 'Sección no admitida.')
    units={u['id'] for u in load_json(safe_path(root,'data/unidades.json')) if u['id']!='silabo'}
    require(isinstance(unit,str) and unit in units and re.fullmatch(r'unidad\d+',unit), 'Unidad no presente en el catálogo actual.')
    for key,minlen,maxlen in [('title',3,100),('author',1,100)]:
        v=item[key]
        require(isinstance(v,str) and minlen<=len(v.strip())<=maxlen and not any(ord(c)<32 or ord(c)==127 for c in v) and not any(c in '<>&' for c in v), 'Título o autor requiere revisión antes de exportar.')
        require(not re.search(r'\S+@\S+\.\S+',v), 'Título o autor contiene una dirección de correo.')
    date=item['published']
    require(isinstance(date,str) and DATE_RE.fullmatch(date), 'Fecha inválida.')
    try: dt.datetime.fromisoformat(date.replace('Z','+00:00'))
    except ValueError: raise Invalid('Fecha inválida.') from None
    tipo,pc,ciclo=item['type'],item['pc'],item['cycle']
    if section=='examenes':
        require(tipo in ('pc','parcial','final','sustitutorio') and isinstance(ciclo,str) and re.fullmatch(r'\d{4}-[12]',ciclo) and ((tipo=='pc' and type(pc) is int and 1<=pc<=4) or (tipo!='pc' and pc is None)), 'Clasificación de examen inválida.')
    else: require(tipo=='' and pc is None and ciclo=='', 'Clasificación no válida para esta sección.')
    md=item['markdown']
    require(isinstance(md,str) and md.strip() and len(md)<=60000 and '\x00' not in md, 'Markdown vacío o fuera del límite de 60 000 caracteres.')
    # Solo etapa de transferencia: fuente inerte, no abrirla en el lector web ni mezclar a main.
    # Detectar scripts distintos de TikZ como filtro inicial, no como sanitizador completo.
    pat=re.compile(r'<script\s+type=["\']text/tikz["\'][^>]*>([\s\S]*?)</script\s*>',re.I)
    figures=pat.findall(md)
    require(len(figures)<=24 and all(0<len(f.strip())<=20000 for f in figures), 'Límites de figuras TikZ excedidos.')
    require(not re.search(r'<\s*/?\s*script\b',pat.sub('',md),re.I), 'Se detectó un script distinto de TikZ.')
    # Los identificadores coinciden con los que usa el catálogo Firebase hoy.
    entry_id='firebase-'+ident
    retiros=safe_path(root,'data/retiros-github.json')
    require(not retiros.exists() or entry_id not in load_json(retiros),'Este aporte fue retirado; no se puede republicar.')
    route=f'articulos/{unit}/{entry_id}.md' if section=='articulos' else f'{section}/articulos/{entry_id}.md'
    md,adjuntos=preparar_adjuntos(root,item,route)
    enunciado=item.get('enunciadoMarkdown')
    if 'enunciadoMarkdown' in item:
        require(section=='ejercicios' and 'enunciadoPng' not in item and isinstance(enunciado,str) and enunciado.strip() and len(enunciado)<=20000 and '\x00' not in enunciado and not re.search(r'<\s*/?\s*script\b',enunciado,re.I),'Enunciado Markdown inválido o no admitido.')
    image=None; image_route=None; image_out=None
    if 'enunciadoPng' in item:
        require(section in ('ejercicios','examenes'),'No se admite enunciado en esta sección.')
        image=normalizar_png(item['enunciadoPng']); image_route=f'{section}/enunciados/{entry_id}.png'; image_out=safe_path(root,image_route)
    catalog=safe_path(root,f'data/{section}.json')
    out=safe_path(root,route)
    records=load_json(catalog)
    require(isinstance(records,list) and all(isinstance(e,dict) and 'id' in e for e in records), 'Catálogo inesperado.')
    existing=[e for e in records if str(e['id'])==entry_id]
    require(len(existing)<=1, 'El ID está duplicado en el catálogo.')
    require(not any(e.get('ruta')==route and str(e['id'])!=entry_id for e in records), 'Colisión con la ruta de otro material.')
    for other in SECTIONS:
        if other!=section:
            require(not any(str(e['id'])==entry_id for e in load_json(safe_path(root,f'data/{other}.json'))), 'El ID existe en otra sección.')
    record={'id':entry_id,'titulo':item['title'],'ruta':route,'autor':item['author'],'origen':'estudiante','fecha':date}
    if adjuntos:record['imagenesAdjuntas']=sorted(adjuntos)
    if section=='articulos':
        record.update(unidad=unit,revision=hashlib.sha256(md.encode()).hexdigest()[:16])
    elif section=='ejercicios':
        record.update(unidad=unit,descripcion='Aporte aprobado',formato='web',enunciadoRuta=image_route)
        if enunciado is not None: record['enunciadoMarkdown']=enunciado
    else:
        record.update(tipo=tipo,pc=pc,ciclo=ciclo,descripcion='Aporte aprobado',formato='web',enunciadoRuta=image_route,enunciadoPdfRuta=None,solucionPdfRuta=None)
    if image_route:
        for sec in SECTIONS:
            require(not any(str(e['id'])!=entry_id and image_route in [e.get(k) for k in ('ruta','enunciadoRuta','enunciadoPdfRuta','solucionPdfRuta')] for e in load_json(safe_path(root,f'data/{sec}.json'))),'Ruta de enunciado compartida.')
    if existing:
        require(all(safe_path(root,r).is_file() and safe_path(root,r).read_bytes()==raw for r,raw in adjuntos.items()),'Imagen adjunta existente distinta.')
        require(image_out is None or (image_out.is_file() and image_out.read_bytes()==image),'Enunciado existente distinto.')
        # No sobrescribir un registro preexistente distinto, ni una revisión de otro origen.
        require(existing[0].get('ruta')==route and out.is_file() and out.read_bytes()==md.encode('utf-8') and all(existing[0].get(k)==v for k,v in record.items()), 'Ya existe una versión distinta de este ID. No se sobrescribe en el piloto.')
        print('Material ya transferido: sin cambios.')
        return False
    require(not out.exists() and (image_out is None or not image_out.exists()), 'Ya existe el archivo de destino; no se sobrescribe.')
    # No reordenar archivos existentes; el orden compartido se migrará en fase 6D.
    if section in ('articulos','ejercicios'):
        record['orden']=max([e['orden'] for e in records if e.get('unidad')==unit and type(e.get('orden')) is int and 0<=e['orden']<9007199254740990]+[-1])+1
        # Mantener al final de los registros sin posición: omitir orden si alguno no tiene orden.
        if any(e.get('unidad')==unit and not isinstance(e.get('orden'),int) for e in records): record.pop('orden',None)
    require(all(not safe_path(root,r).exists() for r in adjuntos),'Colisión con imágenes adjuntas existentes.')
    for r,raw in adjuntos.items():
        target=safe_path(root,r);target.parent.mkdir(parents=True,exist_ok=True);target.write_bytes(raw)
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_bytes(md.encode('utf-8'))
    if image_out is not None:
        image_out.parent.mkdir(parents=True,exist_ok=True); image_out.write_bytes(image)
    catalog.write_text(json.dumps(records+[record],ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'Transferencia preparada: sección {section}; {len(figures)} figura(s) TikZ; {len(md.encode())} bytes de Markdown.')
    return True

def main():
    parser=argparse.ArgumentParser()
    subs=parser.add_subparsers(dest='cmd',required=True)
    subs.add_parser('inventario')
    p=subs.add_parser('leer');p.add_argument('--id',required=True);p.add_argument('--salida',type=Path,required=True)
    p=subs.add_parser('aplicar');p.add_argument('--root',type=Path,required=True);p.add_argument('--entrada',type=Path,required=True)
    args=parser.parse_args()
    if args.cmd=='inventario': preview_counts()
    elif args.cmd=='leer':
        item=snapshot(args.id)
        args.salida.write_text(json.dumps(item,ensure_ascii=False),encoding='utf-8')
    else: apply(args.root.resolve(),load_json(args.entrada))

if __name__=='__main__':
    try: main()
    except Invalid as exc:
        print('ERROR: '+str(exc),file=sys.stderr);sys.exit(1)
    except (OSError,ValueError,TypeError,KeyError,AttributeError):
        print('ERROR: entrada, catálogo o respuesta no válida. No se realizará el push.',file=sys.stderr);sys.exit(1)
