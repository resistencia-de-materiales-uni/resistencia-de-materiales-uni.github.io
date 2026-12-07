#!/usr/bin/env python3
"""Conservar los enlaces originales fuera del repo y retirar las URL bibliográficas públicas."""
import json
from pathlib import Path

root=Path(__file__).resolve().parents[1]
path=root/'data'/'recursos.json'
backup=root.parent/(root.name+'-bibliografia-original.json')
data=json.loads(path.read_text(encoding='utf-8-sig'))
rows=data['recursos']
bib=[r for r in rows if r['categoria']=='bibliografia']
if not any(r.get('url') for r in bib):
    print('No quedan URL bibliográficas en el catálogo público. Respaldo:',backup)
else:
    # Nunca sustituir un respaldo anterior sin intervención explícita.
    original=json.dumps({'version':1,'recursos':bib},ensure_ascii=False,indent=2)+'\n'
    if backup.exists() and backup.read_text(encoding='utf-8')!=original:
        raise SystemExit('Ya existe un respaldo diferente fuera del repositorio. Renómbralo antes de continuar: '+str(backup))
    if not backup.exists():
        backup.write_text(original,encoding='utf-8')
    for r in bib:r['url']=''
    tmp=path.with_suffix('.json.tmp')
    tmp.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    tmp.replace(path)
    print(f'{len(bib)} referencias preservadas. URL retiradas del catálogo público.')
    print('Importa desde Modo Docente este archivo (NO lo subas a GitHub):',backup)
