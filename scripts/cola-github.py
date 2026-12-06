#!/usr/bin/env python3
"""Selecciona una publicación con autorización explícita; sin escritura Firestore."""
import argparse
import importlib.util
import json
import os
from pathlib import Path
import sys
import time

spec = importlib.util.spec_from_file_location('mc325_pub', Path(__file__).with_name('publicar-aporte.py'))
pub = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pub)


def ids_publicados(root):
    return {str(e['id']) for s in pub.SECTIONS for e in pub.load_json(root/'data'/f'{s}.json')}


def candidatos(root):
    existentes = ids_publicados(root)
    retiros=root/"data/retiros-github.json"
    if retiros.exists(): existentes.update(pub.load_json(retiros))
    q = {'from':[{'collectionId':'publicaciones'}],
         'where':{'fieldFilter':{'field':{'fieldPath':'githubQueue'},'op':'EQUAL','value':{'booleanValue':True}}},
         'select':{'fields':[{'fieldPath':'githubQueue'}]},
         'orderBy':[{'field':{'fieldPath':'__name__'},'direction':'ASCENDING'}], 'limit':51}
    rows = [r['document'] for r in pub.api(':runQuery',{'structuredQuery':q}) if 'document' in r]
    pub.require(len(rows)<=50, 'Cola transitoria superior a 50 registros. Se requiere archivar antes de continuar.')
    pendientes = []
    for d in rows:
        name=d['name']; ident=name.rsplit('/',1)[-1]
        pub.require(pub.ID_RE.fullmatch(ident) and name=='projects/mc325-web/databases/(default)/documents/publicaciones/'+ident,'Identificador de cola inválido.')
        if 'firebase-'+ident not in existentes:
            pendientes.append(ident)
    return pendientes


def elegir(root):
    ids=candidatos(root)
    if not ids:
        return None
    # Rotación por ejecución, para que un aporte con errores no monopolice la cola.
    try: turno=int(os.environ.get('GITHUB_RUN_NUMBER', '0'))
    except ValueError: turno=int(time.time()//300)
    return ids[turno % len(ids)]


def main():
    p=argparse.ArgumentParser();p.add_argument('--root',type=Path,required=True);p.add_argument('--salida',type=Path,required=True)
    a=p.parse_args(); ident=elegir(a.root)
    if ident is None:
        print('Cola: no hay publicaciones nuevas autorizadas.');return
    item=pub.snapshot(ident)
    a.salida.write_text(json.dumps(item,ensure_ascii=False),encoding='utf-8')
    print('Cola: un aporte autorizado seleccionado. No se muestran datos del autor ni contenido.')

if __name__=='__main__':
    try: main()
    except pub.Invalid as e:
        print('ERROR: '+str(e),file=sys.stderr);sys.exit(1)
    except Exception:
        print('ERROR: fallo consultando la cola.',file=sys.stderr);sys.exit(1)
