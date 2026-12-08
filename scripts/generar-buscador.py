#!/usr/bin/env python3
"""Índice público de búsqueda. No consulta Firebase ni copia rutas privadas/URL externas."""
import argparse,json,re,unicodedata
from pathlib import Path
from urllib.parse import urlencode

def clean(s):
    s=re.sub(r'<script\b[^>]*>.*?</script\s*>|<!--.*?-->', ' ', s, flags=re.I|re.S)
    s=re.sub(r'^ {0,3}(`{3,}|~{3,})[^\n]*\n.*?(?:^ {0,3}\1[ \t]*$|\Z)', ' ',s,flags=re.M|re.S)
    s=re.sub(r'\$\$.*?\$\$|\\\[.*?\\\]|\$[^\n$]*\$', ' ',s,flags=re.S)
    s=re.sub(r'!?\[([^\]]*)\]\([^\n)]*\)',r'\1',s)
    s=re.sub(r'<[^>]+>|https?://\S+',' ',s)
    return ' '.join(re.sub(r'[#*`|_{}\\]+',' ',s).split())

def chapters(md):
    # Mismo criterio del lector de materiales: encabezados fuera de código y TeX.
    def mask(m): return re.sub(r'[^\r\n]',' ',m[0])
    s=re.sub(r'^ {0,3}(`{3,}|~{3,})[^\n]*\n.*?(?:^ {0,3}\1[ \t]*$|\Z)',mask,md,flags=re.M|re.S)
    s=re.sub(r'<script\b[^>]*>.*?</script\s*>|<!--.*?-->|\$\$.*?\$\$',mask,s,flags=re.I|re.S)
    hs=[(len(m[1]),re.sub(r'[ \t]+#+$','',m[2].strip()).replace('**','').replace('`',''),m.start()) for m in re.finditer(r'^ {0,3}(#{2,4})[ \t]+([^\n]+)',s,re.M)]
    special=any(re.match(r'Problema\s+\d+',h[1],re.I) for h in hs)
    main=[h for i,h in enumerate(hs) if (h[0]==3 or (h[0]==2 and i>0))] if special else [h for h in hs if h[0]==2]
    return [(h[1],md[0 if i==0 else h[2]:main[i+1][2] if i+1<len(main) else len(md)]) for i,h in enumerate(main)]

def make(root):
    def read(n): return json.loads((root/'data'/f'{n}.json').read_text(encoding='utf-8-sig'))
    units={u['id']:u['nombre'] for u in read('unidades')}
    rows=[]
    def add(kind,title,meta,url,body='',detail=''):
        rows.append(dict(kind=kind,title=str(title),meta=str(meta),url=url,body=clean(body)[:14000],detail=clean(detail)[:260]))
    def markdown(item):
        if not item.get('ruta'): return ''
        p=(root/item['ruta']).resolve()
        if not p.is_relative_to(root.resolve()) or p.suffix.lower()!='.md' or not p.is_file(): return ''
        return p.read_text(encoding='utf-8-sig')
    for a in read('articulos'):
        url='materiales.html?'+urlencode({'articulo':a['id']}); meta=units.get(a.get('unidad'),''); md=markdown(a)
        ch=chapters(md) if a.get('modoLectura')=='capitulos' else []
        add('articulos',a['titulo'],meta,url,'' if ch else md,a.get('descripcion') or '')
        for i,(title,body) in enumerate(ch,1):
            add('articulos',title,meta+' · '+a['titulo'],url+'&capitulo='+str(i),body,clean(body)[:220])
    for a in read('documentos'):
        add('articulos',a['titulo'],units.get(a.get('ubicacion'),'Documento'), 'materiales.html?'+urlencode({'documento':a['id']}),a.get('descripcion') or '',a.get('descripcion') or '')
    for a in read('ejercicios'):
        md=markdown(a); en=markdown({'ruta':a.get('enunciadoRuta')}); desc=a.get('descripcion') or ''
        add('ejercicios',a['titulo'],units.get(a.get('unidad'),''),'ejercicios.html?'+urlencode({'ejercicio':a['id']}),desc+' '+en+' '+md,desc)
    for a in read('recursos')['recursos']:
        if a.get('categoria')=='bibliografia': continue # Firebase es la fuente vigente de bibliografía
        add('recursos',a['titulo'],{'enlaces':'Enlaces de interés','software':'Software útil'}.get(a.get('categoria'),'Recursos'),'recursos.html?'+urlencode({'recurso':a['id']}),a.get('descripcion') or '',a.get('descripcion') or '')
    return rows

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--root',type=Path,default=Path('.'));p.add_argument('--output',type=Path,required=True);a=p.parse_args()
    rows=make(a.root);a.output.parent.mkdir(parents=True,exist_ok=True);a.output.write_text(json.dumps({'version':1,'items':rows},ensure_ascii=False,separators=(',',':')),encoding='utf-8');print(f'{len(rows)} resultados públicos, {a.output.stat().st_size} bytes')
