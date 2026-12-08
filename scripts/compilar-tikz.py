#!/usr/bin/env python3
"""Compila figuras TikZ pesadas de Desarrollo del Curso sin alterar Markdown."""
import argparse, hashlib, os, re, shutil, subprocess, tempfile, json, uuid
from pathlib import Path
import xml.etree.ElementTree as ET
from fuentes_tikz import PATRON as PATRON_REFERENCIAS, referencia, leer

LIMITE = 65536  # bytes UTF-8; coincide con js/tikz-precompilado.js
PATRON = re.compile(r'<script\s+type=["\']text/tikz["\'][^>]*>([\s\S]*?)</script>', re.I)
CARPETA = Path('assets/tikz-precompilado/v1')

def normalizar(codigo):
    return codigo.replace('\r\n','\n').replace('\r','\n').strip(' \t\n')

def clave(codigo):
    return hashlib.sha256(codigo.encode('utf-8')).hexdigest()

def compilar(codigo, destino, imagen=None):
    # Contenido oficial revisado. Directorio temporal y sin shell escape.
    with tempfile.TemporaryDirectory(prefix='mc325-tikz-') as temporal:
        trabajo = Path(temporal)
        tex = '\\documentclass[tikz,border=2pt]{standalone}\n\\usepackage{amsmath,amssymb}\n\\begin{document}\n' + codigo + '\n\\end{document}\n'
        (trabajo/'figura.tex').write_text(tex, encoding='utf-8')
        if imagen:
            nombre = 'mc325-tikz-v1-' + uuid.uuid4().hex
            args = ['docker','run','--rm','-i','--name',nombre,'--network','none','--read-only',
                    '--cap-drop','ALL','--security-opt','no-new-privileges','--user','65534:65534',
                    '--cpus','2','--memory','2g','--memory-swap','2g','--pids-limit','64',
                    '--ulimit','fsize=67108864:67108864','--ulimit','core=0:0',
                    '--tmpfs','/work:rw,nosuid,nodev,noexec,size=256m,mode=1777',
                    '--tmpfs','/tmp:rw,nosuid,nodev,noexec,size=64m,mode=1777','--workdir','/work',
                    '--env','HOME=/work','--env','openin_any=p','--env','openout_any=p',
                    '--env','TEXMFVAR=/work/texmf-var','--env','TEXMFCONFIG=/work/texmf-config',imagen,
                    '/bin/sh','-ec','cat > figura.tex; timeout 240s pdflatex -no-shell-escape -halt-on-error -interaction=nonstopmode figura.tex > compilacion.log 2>&1; timeout 120s pdftocairo -svg figura.pdf figura.svg > conversion.log 2>&1; test -s figura.svg; cat figura.svg']
            try:
                proceso = subprocess.run(args, input=tex.encode('utf-8'), stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, timeout=390)
                if proceso.returncode or not proceso.stdout:
                    raise RuntimeError('Falló la compilación SVG compleja dentro del contenedor')
                (trabajo/'figura.svg').write_bytes(proceso.stdout)
            finally:
                subprocess.run(['docker','rm','-f',nombre],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=20,check=False)
        else:
            proceso = subprocess.run(['pdflatex','-no-shell-escape','-halt-on-error','-interaction=nonstopmode','figura.tex'], cwd=trabajo, env=dict(os.environ,openin_any='p',openout_any='p'), stdout=subprocess.PIPE, stderr=subprocess.STDOUT, timeout=240)
            if proceso.returncode:
                raise RuntimeError(proceso.stdout.decode(errors='replace')[-4000:])
            subprocess.run(['pdftocairo','-svg','figura.pdf','figura.svg'],cwd=trabajo,check=True,timeout=120)
        svg = trabajo/'figura.svg'
        raiz = ET.parse(svg).getroot()
        if raiz.tag != '{http://www.w3.org/2000/svg}svg' or not raiz.get('viewBox'):
            raise RuntimeError('Salida SVG inválida')
        for nodo in raiz.iter():
            if nodo.tag.rsplit('}',1)[-1] in {'image','script','foreignObject'}:
                raise RuntimeError('Se esperaba un gráfico vectorial sin imágenes incrustadas ni scripts')
            for atributo,valor in nodo.attrib.items():
                if atributo.rsplit('}',1)[-1]=='href' and not valor.startswith('#'):
                    raise RuntimeError('Referencia externa no permitida')
        destino.parent.mkdir(parents=True,exist_ok=True)
        shutil.copyfile(svg,destino)

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[1])
    parser.add_argument('--force',action='store_true',help='Recompilar aunque ya exista el SVG')
    parser.add_argument('--imagen',help='Compilador Docker aislado; omitir para compilación local de confianza')
    parser.add_argument('--faltantes',action='store_true',help='Contar SVG ausentes sin ejecutar LaTeX')
    args=parser.parse_args(); raiz=args.root.resolve()
    if not (raiz/'articulos').is_dir(): parser.error('No se encontró articulos/ en --root')
    salida=raiz/CARPETA; salida.mkdir(parents=True,exist_ok=True)
    esperados=set(); faltantes=set(); errores=[]
    editoriales={e.get("ruta") for e in json.loads((raiz/"data/articulos.json").read_text(encoding="utf-8-sig")) if e.get("tikzEditorial") is True}
    registro=raiz/"data/gestion-github.json"
    if registro.exists(): editoriales.update(json.loads(registro.read_text(encoding="utf-8-sig")).get("rutas",{}))
    for archivo in sorted((raiz/'articulos').rglob('*.md')):
        # Aportes exportados: solo compilación aislada; SVG persistentes en v2.
        if archivo.relative_to(raiz).as_posix() in editoriales or re.fullmatch(r'firebase-[A-Za-z0-9_-]{1,100}\.md', archivo.name): continue
        for n,bloque in enumerate(PATRON_REFERENCIAS.finditer(archivo.read_text(encoding='utf-8')),1):
            ref=referencia(bloque[1],bloque[2])
            codigo=normalizar(leer(raiz,ref).decode('utf-8') if ref else bloque[2]); tamano=len(codigo.encode('utf-8'))
            if tamano<=LIMITE: continue
            nombre=clave(codigo)+'.svg'; esperados.add(nombre); destino=salida/nombre
            etiqueta=f'{archivo.relative_to(raiz)} · bloque {n} ({tamano} bytes)'
            disponible=destino.is_file() and destino.stat().st_size>0 and not args.force
            if args.faltantes:
                if not disponible: faltantes.add(nombre)
                continue
            if disponible:
                print(f'Reutilizado: {etiqueta}',flush=True); continue
            print(f'Compilando: {etiqueta}',flush=True)
            try:
                compilar(codigo,destino,args.imagen); print(f'  OK: {destino.stat().st_size} bytes',flush=True)
            except Exception as exc:
                errores.append(etiqueta); print(f'  ERROR: {exc}',flush=True)
    if args.faltantes:
        print(len(faltantes))
        return
    if errores: raise SystemExit('Se cancela publicación: '+', '.join(errores))
    # Conservar SVG históricos; el hash del código impide utilizar una versión incorrecta.
    print(f'Figuras precompiladas disponibles: {len(esperados)}',flush=True)

if __name__=='__main__': main()
