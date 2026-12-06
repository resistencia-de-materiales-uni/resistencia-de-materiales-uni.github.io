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

def apply(root, item):
    required={'id','section','unit','title','author','published','type','pc','cycle','markdown'}
    require(isinstance(item,dict) and required<=set(item)<=required|{'enunciadoPng','enunciadoMarkdown'}, 'Formato de transferencia inválido.')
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
