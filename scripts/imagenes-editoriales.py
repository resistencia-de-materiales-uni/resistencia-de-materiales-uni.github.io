"""Gestión de imágenes individuales: no toca código TikZ ni archivos compartidos."""
import re, hashlib, base64, binascii, io

# Mismo subconjunto que el editor web. Excluir bloques no editables y código.
TOKEN=re.compile(r'<(?:script|style|picture)\b[^>]*>[\s\S]*?</(?:script|style|picture)\s*>|<!--[\s\S]*?-->|^[ \t]*```[^\n]*\n[\s\S]*?^[ \t]*```[^\n]*$|^[ \t]*~~~[^\n]*\n[\s\S]*?^[ \t]*~~~[^\n]*$|`[^`\n]*`|!\[(?:\\.|[^\]\n])*\]\(\s*(<[^>\n]+>|[^\s)]+)(?:[ \t]+["\'][^\n]*?["\'])?\s*\)|<img\b[^>]*>',re.I|re.M)
SRC=re.compile(r'\s+src\s*=\s*(["\'])(.*?)\1',re.I|re.S)
LOCAL=re.compile(r'^(?!//|[a-z][a-z0-9+.-]*:|#)[^\x00-\x20<>"\'\\?#]+\.(?:png|jpe?g|webp|svg)$',re.I)
LIMIT=2*1024*1024
# El pie es Markdown corriente; el comentario solo identifica los pies gestionados.
PIE=re.compile(r'(?:\r?\n){2}\*([^*\r\n]+)\*<!-- mc325-pie-imagen -->')
BLOQUES=re.compile(r'<!--.*?(?:-->|\Z)|<(script|style|picture|pre|textarea|div|figure|table|details|section|center|p)\b[^>]*>.*?(?:</\1\s*>|\Z)|^[ \t]*(`{3,}|~{3,})[^\n]*\n.*?(?:^[ \t]*\2[ \t]*$|\Z)|\$\$.*?(?:\$\$|\Z)|\\\[.*?(?:\\\]|\Z)',re.I|re.M|re.S)

def posicion(md,line,check):
    # El textarea usa LF incluso cuando el original tiene CRLF. La línea es
    # un índice independiente de los caracteres Unicode y los bytes UTF-8.
    check(type(line) is int and line>=-1,'Posición inválida.')
    if line==-1:return len(md)
    lines=md.split('\n');check(line<len(lines) and not lines[line].strip(),'Coloca el cursor en una línea vacía entre bloques.')
    pos=sum(len(x)+1 for x in lines[:line])
    # Los bloques anidados de HTML se comprueban además con un contador.
    check(not any(m.start()<=pos<m.end() for m in BLOQUES.finditer(md)),'Elige una línea fuera de las figuras, HTML, código y ecuaciones.')
    stack=[]
    for m in re.finditer(r'<(/?)(div|figure|table|details|section|center|p)\b[^>]*>',md[:pos],re.I):
        tag=m[2].lower()
        if m[1]:
            if tag in stack:stack=stack[:len(stack)-1-stack[::-1].index(tag)]
        elif not m[0].endswith('/>'):stack.append(tag)
    check(not stack,'Elige una línea fuera de un contenedor HTML.')
    return pos

def texto_pie(nombre,nl):
    return nl*2+'*'+nombre+'*<!-- mc325-pie-imagen -->' if nombre else ''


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
    check(mode in ('add','replace','remove','rename') and type(idx) is int and isinstance(h,str),'Operación de imagen inválida.')
    check(isinstance(alt,str) and len(alt)<=180 and not re.search(r'[\[\]\\<>$\x00-\x1f]',alt),'Descripción de imagen inválida.')
    caption=op.get('caption');line=op.get('line',-1)
    check(caption is None or isinstance(caption,str) and len(caption)<=180 and caption==caption.strip() and not re.search(r'[\[\]\\<>$*_`&\x00-\x1f]',caption),'Nombre de figura inválido.')
    check(type(line) is int and (mode=='add' or line==-1),'Posición inválida.')
    nl='\r\n' if '\r\n' in md and not re.search(r'(?<!\r)\n',md) else '\n'
    if mode=='add':check(idx==-1 and h=='' and bool(alt.strip()),'Describe la imagen nueva.')
    else:
        images=list(refs(md));check(0<=idx<len(images) and alt=='','Imagen inexistente.')
        a,b,c,d,src=images[idx];check(hashlib.sha256(md[a:b].encode()).hexdigest()==h,'La referencia de imagen cambió. Recarga.')
    raw=None;dest=None
    if mode!='add':
        pie=PIE.match(md,b);end=pie.end() if pie else b
        # Solo los pies propios y las imágenes editoriales autónomas se gestionan
        # aquí: no duplicar ni sobrescribir leyendas históricas personalizadas.
        standalone=md[a:b].startswith('![') and not md[md.rfind('\n',0,a)+1:a].strip() and not md[b:md.find('\n',b) if '\n' in md[b:] else len(md)].strip()
        editable=bool(pie or (standalone and src.startswith('/assets/imagenes-editoriales/')))
        check(caption is None or editable,'El pie histórico se edita desde el Markdown.')
    if mode=='rename':
        check(fmt=='' and data=='' and caption is not None and editable,'Nombre de imagen inválido.')
        new=md[:b]+texto_pie(caption,nl)+md[end:]
    elif mode=='remove':
        check(fmt=='' and data=='','Una retirada no contiene archivo.');new=md[:a]+md[end:]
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
            pos=posicion(md,line,check)
            new=md[:pos]+nl*2+'!['+alt.strip()+']('+url+')'+texto_pie(caption,nl)+nl*2+md[pos:]
        else:
            new=md[:c]+url+md[d:b]+(md[b:end] if caption is None else texto_pie(caption,nl))+md[end:]
    check(new!=md and len(new.encode())<=5*1024*1024,'Sin cambios o Markdown superior a 5 MiB.')
    return new,dest,raw
