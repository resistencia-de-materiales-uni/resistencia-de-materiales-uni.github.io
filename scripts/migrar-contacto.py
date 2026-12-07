#!/usr/bin/env python3
"""Respalda Contacto fuera del repositorio y retira correos y teléfonos del JSON público."""
import json
from pathlib import Path
root=Path(__file__).resolve().parents[1]
path=root/'data'/'contacto.json'
backup=root.parent/(root.name+'-contacto-original.json')
data=json.loads(path.read_text(encoding='utf-8-sig'))
if data.get('version')!=1 or not all(isinstance(data.get(k),dict) for k in ('docente','delegado','curso')):
    raise SystemExit('Formato de Contacto no reconocido. No se modificó nada.')
original=json.dumps(data,ensure_ascii=False,indent=2)+'\n'
for role in ('docente','delegado'):
    data[role].update(correo='',celular='',mostrarCorreo=False,mostrarCelular=False)
clean=json.dumps(data,ensure_ascii=False,indent=2)+'\n'
if backup.exists() and original not in (clean,backup.read_text(encoding='utf-8')):
    raise SystemExit('Ya existe un respaldo diferente. Renómbralo antes de continuar: '+str(backup))
if not backup.exists():
    with backup.open('x',encoding='utf-8') as f: f.write(original)
if original!=clean:
    tmp=path.with_suffix('.json.tmp'); tmp.write_text(clean,encoding='utf-8'); tmp.replace(path)
print('Respaldo listo (NO subir a GitHub):',backup)
print('Importa este archivo desde Contacto → Modo Docente.')
