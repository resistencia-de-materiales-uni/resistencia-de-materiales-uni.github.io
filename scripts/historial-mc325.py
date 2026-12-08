#!/usr/bin/env python3
"""C.5: índice de historial de materiales publicados; no almacena copias del contenido."""
import argparse, hashlib, json, re, subprocess
from pathlib import Path

CAT={'articulos':'articulos','documentos':'documentos','ejercicios':'ejercicios','examenes':'examenes'}
FIELDS=('titulo','ruta','enunciadoMarkdown','enunciadoRuta','enunciadoPdfRuta','solucionPdfRuta','modoLectura','numeroCapitulos','tikzEditorial','formato')
PATHS=('ruta','enunciadoRuta','enunciadoPdfRuta','solucionPdfRuta')
ID=re.compile(r'[A-Za-z0-9_-]{1,128}\Z')
COMMIT=re.compile(r'[0-9a-f]{40}\Z')

def digest(obj):return hashlib.sha256(json.dumps(obj,sort_keys=True,ensure_ascii=False,separators=(',',':')).encode()).hexdigest()
def git(root,*args):return subprocess.check_output(['git','-C',str(root),*args],stderr=subprocess.PIPE)
def safe(rel):return isinstance(rel,str) and bool(rel) and not rel.startswith(('/', '-')) and '\\' not in rel and all(x not in ('','.','..') for x in rel.split('/')) and not any(ord(c)<32 for c in rel)
def tree(root,commit):
    result={}
    for entry in git(root,'ls-tree','-rz',commit).split(b'\0'):
        if not entry:continue
        meta,path=entry.split(b'\t',1);mode,typ,oid=meta.decode().split()
        if typ=='blob' and mode in ('100644','100755'):
            result[path.decode('utf-8')]=oid
    return result

def blob(root,oid):
    if not COMMIT.fullmatch(oid):raise ValueError('Huella Git inválida.')
    return git(root,'cat-file','blob',oid)

def records(root,t,cat):
    oid=t.get(f'data/{CAT[cat]}.json')
    if not oid:return []
    rows=json.loads(blob(root,oid).decode('utf-8-sig'))
    if not isinstance(rows,list):raise ValueError('Catálogo no reconocido.')
    return rows

def snapshot(row,t,cat):
    if not isinstance(row,dict) or not ID.fullmatch(str(row.get('id',''))):return None
    if cat=='documentos' and not str(row.get('ruta','')).lower().endswith('.pdf'):return None
    if cat!='documentos' and row.get('formato') not in (None,'web','pdf'):return None
    fields={k:row[k] for k in FIELDS if k in row}
    files={}
    for k in PATHS:
        rel=fields.get(k)
        if rel:
            if not safe(rel) or rel not in t:return None
            if Path(rel).suffix.lower() not in ('.md','.pdf','.png','.jpg','.jpeg','.webp','.svg'):return None
            files[k]={'path':rel,'blob':t[rel]}
    if not files:return None
    return {'content':digest([fields,files]),'base':digest([row,files]),'fields':fields,'files':files}

def index(root):
    head=git(root,'rev-parse','HEAD').decode().strip(); t=tree(root,head)
    out={cat:{} for cat in CAT};last={}
    for cat in CAT:
        for row in records(root,t,cat):
            snap=snapshot(row,t,cat)
            if snap:out[cat][str(row['id'])]={'base':snap['base'],'versions':[]}
    commits=git(root,'log','--first-parent','--format=%H%x09%cI','HEAD').decode().splitlines()
    # HEAD is authoritative even when the latest commit only changed code.
    date=git(root,'show','-s','--format=%cI',head).decode().strip()
    commits=[head+'\t'+date]+[x for x in commits if not x.startswith(head+'\t')]
    cached={}
    for line in commits:
        commit,date=line.split('\t',1);t=tree(root,commit)
        for cat in CAT:
            oid=t.get('data/'+cat+'.json')
            if not oid:continue
            if (cat,oid) not in cached:
                try:cached[cat,oid]=records(root,t,cat)
                except (ValueError,UnicodeError):cached[cat,oid]=[] # omitir catálogos históricos inválidos
            for row in cached[cat,oid]:
                if not isinstance(row,dict):continue
                ident=str(row.get('id',''));entry=out[cat].get(ident)
                if entry is None or len(entry['versions'])>=20:continue
                snap=snapshot(row,t,cat)
                if not snap:continue
                key=(cat,ident)
                if last.get(key)==snap['content']:
                    # Earliest first-parent commit with this exact content, not an unrelated edit.
                    v=entry['versions'][-1];v.update(commit=commit,date=date)
                    continue
                last[key]=snap['content']
                entry['versions'].append({'commit':commit,'date':date,'title':str(row.get('titulo','')),'files':snap['files']})
    return {'schema':1,'head':head,'materials':out}

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--root',type=Path,required=True);p.add_argument('--output',type=Path,required=True);a=p.parse_args();data=index(a.root.resolve());a.output.parent.mkdir(parents=True,exist_ok=True);a.output.write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8');print('Historial:',sum(len(x) for x in data['materials'].values()),'materiales')
