#!/usr/bin/env python3
"""MC325 6D.1: integrar un aporte autorizado y sus SVG en una rama de prueba.
Los SVG de aportes viven en v2, separados de la caché v1 del compilador anterior.
No escribe Firestore; no despliega Pages; nunca ejecuta Markdown.
"""
import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
import re
import sys


def cargar(nombre, archivo):
    spec = importlib.util.spec_from_file_location(nombre, Path(__file__).with_name(archivo))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


pub = cargar('mc325_publicar', 'publicar-aporte.py')
tikz = cargar('mc325_tikz', 'compilar-tikz-piloto.py')
CARPETA = 'assets/tikz-precompilado/v2'


def preparar(root, entrada):
    item = pub.load_json(entrada)
    # Validación de todos los campos, unidad, catálogo y rutas ya probada en 6B.
    pub.apply(root, item)
    md = item['markdown']
    matches = list(tikz.PATRON.finditer(md))
    figuras = tikz.extraer(md) if matches else []
    hashes = [(hashlib.sha256(c.encode()).hexdigest()+'.svg', c) for c in figuras]
    return item, hashes


def compilar(root, entrada, salida, imagen):
    item, hashes = preparar(root, entrada)
    salida.mkdir(parents=True, exist_ok=False)
    for i, (nombre, codigo) in enumerate(hashes, 1):
        destino = salida / nombre
        try:
            if destino.exists():
                tikz.validar_svg(destino.read_bytes())
            else:
                existente = pub.safe_path(root, CARPETA+'/'+nombre)
                if existente.is_file():
                    destino.write_bytes(tikz.validar_svg(existente.read_bytes()))
                else:
                    destino.write_bytes(tikz.compilar(codigo, imagen))
        except Exception:
            raise ValueError(f'Figura {i}/{len(hashes)}: error de compilación o validación. No se guardará el aporte.') from None
        print(f'Figura {i}/{len(hashes)}: OK', flush=True)
    (salida/'informe.json').write_text(json.dumps({'id': item['id'], 'markdown_sha256': hashlib.sha256(item['markdown'].encode()).hexdigest(),
        'figuras': [nombre for nombre, _ in hashes]}, indent=2)+'\n', encoding='utf-8')
    print(f'Compilación integrada: {len(hashes)} figura(s), {len(set(n for n,_ in hashes))} SVG distintos.')


def integrar(root, entrada, salida):
    item, hashes = preparar(root, entrada)
    informe = pub.load_json(salida/'informe.json')
    nombres = [nombre for nombre, _ in hashes]
    if informe != {'id': item['id'], 'markdown_sha256': hashlib.sha256(item['markdown'].encode()).hexdigest(), 'figuras': nombres}:
        raise ValueError('Informe no corresponde al Markdown autorizado.')
    if {p.name for p in salida.iterdir()} != set(nombres)|{'informe.json'}:
        raise ValueError('Artefacto incompleto o contiene archivos inesperados.')
    validados = {}
    for nombre in sorted(set(nombres)):
        p = salida/nombre
        if not p.is_file() or p.is_symlink(): raise ValueError('SVG no regular.')
        if p.stat().st_size > tikz.MAX_SVG: raise ValueError('SVG demasiado grande.')
        validados[nombre] = tikz.validar_svg(p.read_bytes())
        destino = pub.safe_path(root, CARPETA+'/'+nombre)
        if destino.exists() and (not destino.is_file() or destino.read_bytes()!=validados[nombre]):
            raise ValueError('Colisión de SVG; no se sobrescribe una figura existente.')
    for nombre, raw in validados.items():
        destino = pub.safe_path(root, CARPETA+'/'+nombre)
        destino.parent.mkdir(parents=True, exist_ok=True)
        if not destino.exists(): destino.write_bytes(raw)
    print(f'Integración verificada: Markdown, catálogo y {len(validados)} SVG. Listos para la rama de prueba.')


def main():
    p=argparse.ArgumentParser()
    p.add_argument('modo', choices=['compilar','integrar'])
    p.add_argument('--root', type=Path, required=True)
    p.add_argument('--entrada', type=Path, required=True)
    p.add_argument('--salida', type=Path, required=True)
    p.add_argument('--imagen', default='mc325-tikz-piloto:local')
    a=p.parse_args()
    if a.modo=='compilar': compilar(a.root.resolve(),a.entrada,a.salida,a.imagen)
    else: integrar(a.root.resolve(),a.entrada,a.salida)


if __name__=='__main__':
    try: main()
    except (pub.Invalid, ValueError) as e:
        print('ERROR: '+str(e),file=sys.stderr);sys.exit(1)
    except Exception:
        print('ERROR: fallo de entorno o archivo no válido. Sin push.',file=sys.stderr);sys.exit(1)
