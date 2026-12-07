"""Gestión de imágenes individuales: no toca código TikZ ni archivos compartidos."""
import re, hashlib, base64, binascii, io

# Mismo subconjunto que el editor web. Excluir bloques no editables y código.
TOKEN=re.compile(r'<(?:script|style|picture)\b[^>]*>[\s\S]*?</(?:script|style|picture)\s*>|<!--[\s\S]*?-->|^[ \t]*```[^\n]*\n[\s\S]*?^[ \t]*```[^\n]*$|^[ \t]*~~~[^\n]*\n[\s\S]*?^[ \t]*~~~[^\n]*$|`[^`\n]*`|!\[(?:\\.|[^\]\n])*\]\(\s*(<[^>\n]+>|[^\s)]+)(?:[ \t]+["\'][^\n]*?["\'])?\s*\)|<img\b[^>]*>',re.I|re.M)
SRC=re.compile(r'\s+src\s*=\s*(["\'])(.*?)\1',re.I|re.S)
LOCAL=re.compile(r'^(?!//|[a-z][a-z0-9+.-]*:|#)[^\x00-\x20<>"\'\\?#]+\.(?:png|jpe?g|webp|svg)$',re.I)
LIMIT=2*1024*1024

def refs(md):
    for m in TOKEN.finditer(md):
        t=m[0]
        if t.startswith('![') and m[1]:
            src=m[1];a,b=m.span(1)
            if src.startswith('<'):src=src[1:-1];a+=1;b-=1
        elif re.match(r'<img\b',t,re.I) and not re.search(r'\s(?:on\w+|srcset)\s*=',t,re.I):
            s=SRC.search(t)
            if not s:continue
            src=s[2];a,b=(m.start()+i for i in s.span(2))
        else:continue
        if LOCAL.fullmatch(src):yield (m.start(),m.end(),a,b,src)

def cambio(root,op,item,rel,pub,check,read,path):
    md=read(root,rel).decode('utf-8');mode=op['imageMode'];idx=op['image'];h=op['imageSource'];alt=op['alt'];fmt=op['format'];data=op['data']
    check(mode in ('add','replace','remove') and type(idx) is int and isinstance(h,str),'Operación de imagen inválida.')
    check(isinstance(alt,str) and len(alt)<=180 and not re.search(r'[\[\]\\<>$\x00-\x1f]',alt),'Descripción de imagen inválida.')
    if mode=='add':check(idx==-1 and h=='' and bool(alt.strip()),'Describe la imagen nueva.')
    else:
        images=list(refs(md));check(0<=idx<len(images) and alt=='','Imagen inexistente.')
        a,b,c,d,src=images[idx];check(hashlib.sha256(md[a:b].encode()).hexdigest()==h,'La referencia de imagen cambió. Recarga.')
    raw=None;dest=None
    if mode=='remove':
        check(fmt=='' and data=='','Una retirada no contiene archivo.');new=md[:a]+md[b:]
    else:
        check(fmt in ('png','jpg','webp','svg') and isinstance(data,str) and 0<len(data)<=4*((LIMIT+2)//3),'Archivo de imagen inválido (máximo 2 MiB).')
        try:raw=base64.b64decode(data,validate=True)
        except (ValueError,binascii.Error):raise pub.Invalid('Base64 inválido.') from None
        check(0<len(raw)<=LIMIT,'Archivo de imagen fuera de límite.')
        if fmt=='svg':
            try:raw=pub.svg_adjunto(raw)
            except (ValueError,UnicodeError,RecursionError):raise pub.Invalid('SVG inválido.') from None
        else:
            from PIL import Image
            try:
                with Image.open(io.BytesIO(raw),formats=[{'png':'PNG','jpg':'JPEG','webp':'WEBP'}[fmt]]) as im:
                    check(im.width<=8192 and im.height<=8192 and im.width*im.height<=20000000 and getattr(im,'n_frames',1)==1,'Imagen demasiado grande o animada.');im.verify()
                with Image.open(io.BytesIO(raw)) as im:im.load()
            except (OSError,ValueError,Image.DecompressionBombError,EOFError):raise pub.Invalid('Imagen raster inválida.') from None
        dest='assets/imagenes-editoriales/'+hashlib.sha256(raw).hexdigest()+'.'+fmt
        f=path(root,dest);check(not f.exists() or f.read_bytes()==raw,'Colisión de imagen.')
        url='/'+dest
        if mode=='add':
            nl='\r\n' if '\r\n' in md and not re.search(r'(?<!\r)\n',md) else '\n'
            new=md+nl*2+'!['+alt.strip()+']('+url+')'+nl
        else:new=md[:c]+url+md[d:]
    check(new!=md and len(new.encode())<=5*1024*1024,'Sin cambios o Markdown superior a 5 MiB.')
    return new,dest,raw
