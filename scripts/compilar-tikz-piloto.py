#!/usr/bin/env python3
"""Fase 6C: prueba aislada, solo genera SVG en un directorio temporal."""
import argparse
import hashlib
import json
import math
import re
import subprocess
import sys
import uuid
from pathlib import Path
import xml.etree.ElementTree as ET

PATRON = re.compile(r'<script\s+type=["\']text/tikz["\'][^>]*>([\s\S]*?)</script\s*>', re.I)
RUTA = re.compile(r'(?:articulos/unidad\d+|(?:ejercicios|examenes)/articulos)/firebase-[A-Za-z0-9_-]{1,100}\.md\Z')
SVG = 'http://www.w3.org/2000/svg'
XLINK = 'http://www.w3.org/1999/xlink'
TAGS = set('svg g defs path use rect circle ellipse line polyline polygon clipPath mask pattern linearGradient radialGradient stop symbol title desc'.split())
ATTRS = set('id viewBox width height x y x1 y1 x2 y2 cx cy r rx ry d points transform fill fill-rule fill-opacity stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset opacity clip-path clip-rule clipPathUnits mask maskUnits maskContentUnits patternUnits patternContentUnits patternTransform gradientUnits gradientTransform spreadMethod offset stop-color stop-opacity fx fy fr preserveAspectRatio'.split())
MAX_SVG = 5 * 1024 * 1024


def exigir(ok, msg):
    if not ok:
        raise ValueError(msg)


def extraer(md):
    exigir(len(md) <= 60000 and '\x00' not in md, 'Markdown fuera del limite.')
    figuras = [m.group(1).replace('\r\n', '\n').replace('\r', '\n').strip(' \t\n') for m in PATRON.finditer(md)]
    exigir(1 <= len(figuras) <= 24, 'Se necesita entre 1 y 24 figuras TikZ.')
    exigir(all(0 < len(c) <= 20000 for c in figuras), 'Figura fuera del limite del piloto.')
    exigir(not re.search(r'<\s*/?\s*script\b', PATRON.sub('', md), re.I), 'Script no permitido fuera de TikZ.')
    return figuras


def leer_prueba(repo):
    # Leer blobs, no ejecutar archivos de la rama. Solo el Markdown nuevo del commit de 6B.
    def git(*args):
        return subprocess.check_output(['git', '-C', str(repo), *args], stderr=subprocess.DEVNULL, timeout=30)
    cambios = git('diff-tree', '--no-commit-id', '--name-only', '--diff-filter=A', '-r', '-z', 'HEAD').decode().split('\0')
    rutas = [r for r in cambios if RUTA.fullmatch(r)]
    exigir(len(rutas) == 1, 'El ultimo commit de la rama de prueba debe incorporar exactamente un Markdown del piloto 6B.')
    ruta = rutas[0]
    sha = git('rev-parse', 'HEAD').decode().strip()
    exigir(re.fullmatch(r'[0-9a-f]{40}', sha), 'Commit invalido.')
    modo = git('ls-tree', 'HEAD', '--', ruta).decode().split()[0]
    exigir(modo == '100644', 'Se esperaba un archivo regular de Markdown.')
    return sha, ruta, git('show', 'HEAD:' + ruta).decode('utf-8')


def tex(codigo):
    return ('\\documentclass[tikz,border=2pt]{standalone}\n\\usepackage{amsmath,amssymb}\n'
            '\\begin{document}\n' + codigo + '\n\\end{document}\n').encode()


def validar_svg(raw):
    exigir(0 < len(raw) <= MAX_SVG, 'Salida SVG vacia o demasiado grande.')
    texto = raw.decode('utf-8')
    exigir(not re.search(r'<!\s*(?:DOCTYPE|ENTITY)|<\?(?!xml\s)', texto, re.I), 'Declaracion XML prohibida.')
    raiz = ET.fromstring(texto)
    exigir(raiz.tag == '{'+SVG+'}svg', 'Raiz SVG invalida.')
    try:
        v = [float(n) for n in raiz.attrib['viewBox'].replace(',', ' ').split()]
        exigir(len(v) == 4 and all(math.isfinite(n) and abs(n) <= 100000 for n in v) and v[2] > 0 and v[3] > 0, 'viewBox invalido.')
    except (ValueError, KeyError):
        raise ValueError('viewBox invalido.') from None
    ids = set()
    referencias = []
    for nodo in raiz.iter():
        exigir(nodo.tag.startswith('{'+SVG+'}') and nodo.tag.split('}', 1)[1] in TAGS, 'Elemento SVG no permitido.')
        for attr, val in nodo.attrib.items():
            if attr in ('href', '{'+XLINK+'}href'):
                exigir(nodo.tag == '{'+SVG+'}use' and re.fullmatch(r'#[A-Za-z0-9_.:-]+', val), 'Referencia SVG no local.')
                referencias.append(val[1:]); continue
            exigir(attr in ATTRS and '\\' not in val, 'Atributo SVG no permitido.')
            if attr == 'id':
                exigir(re.fullmatch(r'[A-Za-z0-9_.:-]+', val) and val not in ids, 'ID SVG invalido o duplicado.')
                ids.add(val)
            if re.search(r'url\s*\(', val, re.I):
                m = re.fullmatch(r'url\(\s*#([A-Za-z0-9_.:-]+)\s*\)', val, re.I)
                exigir(attr in ('fill', 'stroke', 'clip-path', 'mask') and m, 'Recurso SVG no local.')
                referencias.append(m.group(1))
    exigir(all(x in ids for x in referencias), 'Referencia SVG sin destino.')
    return raw


def compilar(codigo, imagen):
    nombre = 'mc325-tikz-' + uuid.uuid4().hex
    # Sin volúmenes del host ni credenciales. Solo se transmite el TeX por stdin.
    args = ['docker', 'run', '--rm', '-i', '--name', nombre, '--network', 'none', '--read-only',
            '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges', '--user', '65534:65534',
            '--cpus', '1', '--memory', '512m', '--memory-swap', '512m', '--pids-limit', '64',
            '--ulimit', 'fsize=16777216:16777216', '--ulimit', 'core=0:0',
            '--tmpfs', '/work:rw,nosuid,nodev,noexec,size=128m,mode=1777',
            '--tmpfs', '/tmp:rw,nosuid,nodev,noexec,size=64m,mode=1777',
            '--workdir', '/work', '--env', 'HOME=/work', '--env', 'openin_any=p', '--env', 'openout_any=p',
            '--env', 'TEXMFVAR=/work/texmf-var', '--env', 'TEXMFCONFIG=/work/texmf-config', imagen,
            '/bin/sh', '-ec', 'cat > figura.tex; timeout 60s pdflatex -no-shell-escape -halt-on-error -interaction=nonstopmode figura.tex > compilacion.log 2>&1; timeout 30s pdftocairo -svg figura.pdf figura.svg > conversion.log 2>&1; test -s figura.svg; test "$(wc -c < figura.svg)" -le 5242880; cat figura.svg']
    try:
        res = subprocess.run(args, input=tex(codigo), stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, timeout=110)
        exigir(res.returncode == 0, 'LaTeX o conversion SVG fallo dentro del contenedor (o excedio sus limites).')
        return validar_svg(res.stdout)
    except subprocess.TimeoutExpired:
        raise ValueError('Se excedio el tiempo de compilacion.') from None
    finally:
        subprocess.run(['docker','rm','-f',nombre], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=20, check=False)


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--repo', type=Path, required=True)
    p.add_argument('--salida', type=Path, required=True)
    p.add_argument('--imagen', default='mc325-tikz-piloto:local')
    args = p.parse_args()
    sha, ruta, md = leer_prueba(args.repo)
    figuras = extraer(md)
    print(f'Commit de prueba: {sha[:12]}; figuras detectadas: {len(figuras)}', flush=True)
    args.salida.mkdir(parents=True, exist_ok=False)
    informe = {'commit': sha, 'markdown': ruta, 'figuras': []}
    errores = []
    for i, codigo in enumerate(figuras, 1):
        nombre = hashlib.sha256(codigo.encode()).hexdigest() + '.svg'
        destino = args.salida / nombre
        try:
            if destino.exists():
                raw = validar_svg(destino.read_bytes())
            else:
                raw = compilar(codigo, args.imagen)
                destino.write_bytes(raw)
            informe['figuras'].append({'numero': i, 'archivo': nombre, 'bytes': len(raw)})
            print(f'Figura {i}/{len(figuras)}: OK ({len(raw)} bytes SVG)', flush=True)
        except (ValueError, ET.ParseError, OSError, subprocess.SubprocessError):
            errores.append(i)
            print(f'Figura {i}/{len(figuras)}: ERROR de compilacion o validacion', flush=True)
    exigir(not errores, 'No se generara un artefacto parcial. Figuras con error: ' + ', '.join(map(str, errores)))
    (args.salida / 'informe.json').write_text(json.dumps(informe, indent=2)+'\n')
    print('Prueba TikZ correcta. No se modificaron GitHub ni Firestore.', flush=True)


if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError, subprocess.SubprocessError, ET.ParseError) as exc:
        # Los mensajes externos no se vuelcan a registros publicos.
        print('ERROR: ' + (str(exc) if type(exc) is ValueError else 'Fallo de lectura o entorno.'), file=sys.stderr)
        sys.exit(1)
