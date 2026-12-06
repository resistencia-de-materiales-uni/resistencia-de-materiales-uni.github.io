#!/usr/bin/env python3
"""6F.1: auditoría sin escritura de las copias de publicaciones.
No transmite contenido ni credenciales a terceros; solo GET a Pages sin token.
No emite autorizaciones de borrado. Una divergencia requiere revisión docente.
"""
import hashlib
import json
import re
import urllib.parse
import urllib.request
from pathlib import Path

SITE='https://resistencia-de-materiales-uni.github.io/'
LIMIT=8*1024*1024
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

def read_site(rel):
    if not isinstance(rel,str) or not re.fullmatch(r'[A-Za-z0-9_./-]+',rel) or any(p in ('','.','..') for p in rel.split('/')):
        raise ValueError('Ruta pública no admitida')
    # No incluir ACCESS_TOKEN ni otro secreto en peticiones al sitio público.
    url=SITE+urllib.parse.quote(rel,safe='/')
    req=urllib.request.Request(url,headers={'Cache-Control':'no-cache','User-Agent':'MC325-auditoria-6F1'})
    with urllib.request.build_opener(NoRedirect()).open(req,timeout=20) as res:
        if res.status!=200:raise ValueError('Respuesta pública inesperada')
        raw=res.read(LIMIT+1)
    if len(raw)>LIMIT:raise ValueError('Archivo público demasiado grande')
    return raw

def audit(pub,root,rows,fetch=read_site):
    root=Path(root)
    secs=pub.SECTIONS
    local={s:pub.load_json(pub.safe_path(root,f'data/{s}.json')) for s in secs}
    live={s:json.loads(fetch(f'data/{s}.json').decode('utf-8-sig')) for s in secs}
    for cats in (local,live):
        pub.require(all(isinstance(v,list) and all(isinstance(e,dict) and isinstance(e.get('id'),str) for e in v) for v in cats.values()),'Catálogo de auditoría inválido')
    rel='data/retiros-github.json'
    removed=pub.load_json(pub.safe_path(root,rel)); live_removed=json.loads(fetch(rel).decode('utf-8-sig'))
    pub.require(isinstance(removed,dict) and isinstance(live_removed,dict),'Registro de retiradas inválido')
    # Cargar el mismo compilador de confianza que usa el workflow existente.
    import importlib.util
    spec=importlib.util.spec_from_file_location('audit_tikz',root/'scripts/compilar-tikz-piloto.py')
    tikz=importlib.util.module_from_spec(spec);spec.loader.exec_module(tikz)
    counts={k:0 for k in ('coinciden','version_distinta','retirados_confirmados','bloqueados')}
    def result(ident,key,reason):
        counts[key]+=1
        print(f'{ident} | {key} | {reason}')
    def matches(cats,eid):return [(s,e) for s,entries in cats.items() for e in entries if e['id']==eid]
    def file_bytes(rel):
        p=pub.safe_path(root,rel);pub.require(p.is_file() and p.stat().st_size<=LIMIT,'Archivo GitHub ausente o excede límite');return p.read_bytes()
    for row in rows:
        ident=row.get('name','').rsplit('/',1)[-1]
        pub.require(pub.ID_RE.fullmatch(ident) and row['name']=='projects/mc325-web/databases/(default)/documents/publicaciones/'+ident,'Identificador inválido')
        eid='firebase-'+ident; sec=row.get('fields',{}).get('section',{}).get('stringValue')
        try:
            a,b=matches(local,eid),matches(live,eid)
            if eid in removed:
                proof=removed[eid]
                pub.require(sec in secs and isinstance(proof,dict) and proof.get('seccion')==sec and not a and not b and live_removed.get(eid)==proof,'Retirada sin confirmar en ambos catálogos')
                result(eid,'retirados_confirmados','Ausente de catálogos; retirada coincide en main y Pages');continue
            pub.require(sec in secs and len(a)==1 and a[0][0]==sec and a==b and eid not in live_removed,'Registro ausente, duplicado o diferente en Pages')
            e=a[0][1]; route=e.get('ruta','')
            expected=(f'articulos/{e.get("unidad")}/{eid}.md' if sec=='articulos' else f'{sec}/articulos/{eid}.md')
            pub.require(isinstance(route,str) and route==expected and re.fullmatch(r'(?:articulos/unidad\d+|(?:ejercicios|examenes)/articulos)/firebase-[A-Za-z0-9_-]+\.md',route),'Ruta de publicación no reconocida')
            md=file_bytes(route);pub.require(bool(md.strip()) and fetch(route)==md,'Markdown ausente o diferente en Pages')
            text=md.decode('utf-8')
            for code in tikz.extraer(text) if tikz.PATRON.search(text) else []:
                name='assets/tikz-precompilado/v2/'+hashlib.sha256(code.encode()).hexdigest()+'.svg'
                svg=file_bytes(name);tikz.validar_svg(svg);pub.require(fetch(name)==svg,'SVG ausente o diferente en Pages')
            item=pub.snapshot(ident)
            pub.require(item['section']==sec,'Sección cambió durante la consulta')
            expected_md,expected_images=pub.preparar_adjuntos(root,item,route)
            listed=e.get('imagenesAdjuntas',[])
            pub.require(isinstance(listed,list) and len(listed)<=12 and len(set(listed))==len(listed),'Manifiesto de imágenes inválido')
            for rel_image in listed:
                pub.require(isinstance(rel_image,str) and re.fullmatch(re.escape(sec)+r'/adjuntos/'+re.escape(eid)+r'/[0-9a-f]{64}\.(png|svg)',rel_image),'Ruta de imagen no reconocida')
                raw_image=file_bytes(rel_image);pub.require(hashlib.sha256(raw_image).hexdigest()==Path(rel_image).stem and fetch(rel_image)==raw_image,'Imagen diferente o ausente en Pages')
            pub.require(set(expected_images)<=set(listed) and all(file_bytes(k)==v for k,v in expected_images.items()),'Adjuntos originales no confirmados; conservar copia')
            equal=(expected_md.encode()==md and set(expected_images)==set(listed) and item['title']==e.get('titulo') and item['author']==e.get('autor') and item['published']==e.get('fecha'))
            if sec=='examenes':equal=equal and (item['type'],item['pc'],item['cycle'])==(e.get('tipo'),e.get('pc'),e.get('ciclo'))
            else:equal=equal and item['unit']==e.get('unidad')
            # El enunciado original no debe perderse si existe.
            if 'enunciadoPng' in item or e.get('enunciadoRuta'):
                image=e.get('enunciadoRuta');pub.require(image==f'{sec}/enunciados/{eid}.png','Ruta de enunciado no reconocida')
                raw=file_bytes(image);pub.require(fetch(image)==raw,'Enunciado diferente en Pages')
                equal=equal and 'enunciadoPng' in item and pub.normalizar_png(item['enunciadoPng'])==raw
            equal=equal and item.get('enunciadoMarkdown')==e.get('enunciadoMarkdown')
            if equal:result(eid,'coinciden','Metadatos esenciales, Markdown y recursos verificados')
            else:result(eid,'version_distinta','GitHub y Pages coinciden; Firebase difiere. Revisar versión vigente antes de limpiar')
        except (ValueError,TypeError,KeyError,AttributeError,OSError,pub.Invalid):
            result(eid,'bloqueados','No se pudo confirmar integridad, catálogo o despliegue; conservar copia')
    print('RESUMEN 6F.1 | '+' | '.join(f'{k}: {v}' for k,v in counts.items()))
    print('Solo lectura. No se han eliminado documentos ni concedido permisos de escritura.')
    return counts
