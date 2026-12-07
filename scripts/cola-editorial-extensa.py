"""Reconstrucción acotada del transporte editorial. No ejecuta contenido."""
import base64
import gzip
import hashlib
import io
import json
import re

MAX_MARKDOWN=5*1024*1024
MAX_OPERACION=6*1024*1024
BLOQUE=700000
MAX_FRAGMENTOS=6

def exigir(ok,msg):
    if not ok: raise ValueError(msg)

def reconstruir(meta,partes):
    """meta con valores nativos y partes en orden de índice exacto."""
    if 'fragmentos' not in meta:
        payload=meta['payload']
        exigir(isinstance(payload,str) and len(payload.encode())<=400000,'Operación antigua fuera del límite.')
        return json.loads(payload)
    n,codec,size,stored,digest=(meta[k] for k in ('fragmentos','codec','bytes','bytesTransporte','sha256'))
    exigir(type(n) is int and 1<=n<=MAX_FRAGMENTOS and type(size) is int and 400000<size<=MAX_OPERACION and type(stored) is int and 0<stored<=size and (stored+BLOQUE-1)//BLOQUE==n and codec in ('raw','gzip') and isinstance(digest,str) and re.fullmatch(r'[0-9a-f]{64}',digest) and (codec!='raw' or size==stored),'Cabecera fragmentada inválida.')
    exigir(len(partes)==n,'Cantidad de fragmentos inválida.')
    chunks=[];total=0
    for i,p in enumerate(partes):
        exigir(isinstance(p,dict) and set(p)=={'indice','base64'} and type(p['indice']) is int and p['indice']==i and isinstance(p['base64'],str) and 1<=len(p['base64'])<=933336,'Fragmento inválido.')
        raw=base64.b64decode(p['base64'],validate=True)
        exigir(len(raw)==min(BLOQUE,stored-total),'Longitud de fragmento inválida.')
        chunks.append(raw);total+=len(raw)
    raw=b''.join(chunks)
    if codec=='gzip':
        with gzip.GzipFile(fileobj=io.BytesIO(raw)) as gz: raw=gz.read(size+1)
    exigir(len(raw)==size and hashlib.sha256(raw).hexdigest()==digest,'Falló la integridad de la operación.')
    op=json.loads(raw.decode('utf-8'))
    exigir(isinstance(op,dict),'Operación inválida.')
    summary={k:op[k] for k in ('action','section','id','title','group') if k in op}
    if isinstance(op.get('changes'),list):summary['changes']=[{k:c[k] for k in ('action','id','title') if k in c} for c in op['changes']]
    exigir(json.loads(meta['payload'])==summary,'El resumen no coincide con la operación.')
    return op
