#!/usr/bin/env python3
"""Precompila TikZ tradicional sin cambiar sus fuentes ni el catálogo."""
import argparse
import concurrent.futures
import hashlib
import importlib.util
import json
import re
from pathlib import Path
import xml.etree.ElementTree as ET


def cargar(nombre, archivo):
    spec = importlib.util.spec_from_file_location(nombre, Path(__file__).with_name(archivo))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod

original = cargar('original', 'compilar-tikz.py')
aislado = cargar('aislado', 'compilar-tikz-piloto.py')
PATRON = re.compile(r'<script\s+type=["\']text/tikz["\']([^>]*)>([\s\S]*?)</script\s*>', re.I)
MARCADO = re.compile(r"(?:^|\s)data-precompilado\s*=\s*([\"'])true\1", re.I)
DESTINO = Path('assets/tikz-precompilado/v3')


def limpiar(codigo, es_articulo):
    # Replica las transformaciones históricas de los tres lectores.
    codigo = re.sub(r'^[ \t]*%.*$', '', codigo, flags=re.M)
    codigo = re.sub(r'([^\\])%.*$', r'\1', codigo, flags=re.M)
    codigo = re.sub(r'\\boldsymbol\s*\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}', r'\1', codigo)
    if not es_articulo:
        codigo = re.sub(r'\\dfrac\s*\{', lambda _: r'\frac{', codigo)
    codigo = re.sub(r'\\text\s*\{', lambda _: r'\mathrm{', codigo)
    codigo = codigo.replace(r'$\val$', r'\val')
    def formula(m):
        return '$' + re.sub(r'(\d)\.(\d)', lambda x: x[1]+r'\mbox{.}'+x[2], m[1]).replace('/',r'\mbox{/}') + '$'
    return re.sub(r'\$([^$]+)\$', formula, codigo).strip()


def fuentes(raiz):
    trabajos = {}
    for carpeta, catalogo in [('articulos','articulos'),('ejercicios/articulos','ejercicios'),('examenes/articulos','examenes')]:
        datos = json.loads((raiz/'data'/f'{catalogo}.json').read_text(encoding='utf-8-sig'))
        editoriales = {e.get('ruta') for e in datos if e.get('tikzEditorial') is True}
        registro = raiz/'data/gestion-github.json'
        if registro.exists():
            editoriales.update(json.loads(registro.read_text(encoding='utf-8-sig')).get('rutas',{}))
        fuentes_md = []
        for archivo in sorted((raiz/carpeta).rglob('*.md')):
            ruta = archivo.relative_to(raiz).as_posix()
            if ruta in editoriales or re.fullmatch(r'firebase-[A-Za-z0-9_-]{1,100}\.md', archivo.name):
                continue
            fuentes_md.append((ruta, archivo.read_text(encoding='utf-8-sig')))
        # Los enunciados independientes también son material Git, no aportes en Firebase.
        for e in datos:
            if e.get('tikzEditorial') or e.get('ruta') in editoriales or str(e.get('id','')).startswith('firebase-'):
                continue
            for campo in ('enunciadoMarkdown','contenido'):
                if isinstance(e.get(campo),str):
                    fuentes_md.append((f'data/{catalogo}.json · {e.get("id")} · {campo}', e[campo]))
        for ruta, markdown in fuentes_md:
            for n,m in enumerate(PATRON.finditer(markdown),1):
                if catalogo != "examenes" and MARCADO.search(m[1]):
                    continue # conserva el SVG v2 y los ajustes originales
                crudo = original.normalizar(m[2])
                if catalogo=='articulos' and len(crudo.encode())>original.LIMITE:
                    continue # conserva v1 y su aspecto original
                codigo = original.normalizar(limpiar(crudo,catalogo=='articulos'))
                if codigo:
                    id = hashlib.sha256(codigo.encode()).hexdigest()
                    trabajos.setdefault(id,(codigo,f'{ruta} · {n}'))
    return trabajos


def dimensiones(raw):
    aislado.validar_svg(raw)
    raiz = ET.fromstring(raw)
    return [float(v) for v in raiz.attrib['viewBox'].replace(',',' ').split()]


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[1])
    p.add_argument('--imagen',help='Imagen Docker aislada para CI; sin ella, compilador local de confianza.')
    p.add_argument('--jobs',type=int,default=4)
    p.add_argument('--faltantes',action='store_true',help='Cuenta figuras sin SVG válido y termina.')
    args=p.parse_args(); raiz=args.root.resolve(); carpeta=raiz/DESTINO
    carpeta.mkdir(parents=True,exist_ok=True)
    trabajos=fuentes(raiz)
    if args.faltantes:
        faltantes=0
        for id in trabajos:
            try: dimensiones((carpeta/(id+'.svg')).read_bytes())
            except Exception: faltantes+=1
        print(faltantes)
        return
    def ejecutar(item):
        id,(codigo,etiqueta)=item; destino=carpeta/(id+'.svg')
        try:
            if destino.exists():
                try: return id,dimensiones(destino.read_bytes()),'reutilizado',etiqueta
                except Exception: pass
            if args.imagen:
                raw=aislado.compilar(codigo,args.imagen)
                caja=dimensiones(raw); destino.write_bytes(raw)
            else:
                temporal=destino.with_suffix('.tmp')
                try:
                    original.compilar(codigo,temporal)
                    caja=dimensiones(temporal.read_bytes()); temporal.replace(destino)
                finally:
                    temporal.unlink(missing_ok=True)
            return id,caja,'compilado',etiqueta
        except Exception as exc:
            return id,None,'respaldo: '+str(exc).splitlines()[-1][:180],etiqueta
    manifest={}; fallos=[]; contadores={}
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1,min(args.jobs,8))) as pool:
        for id,caja,estado,etiqueta in pool.map(ejecutar,trabajos.items()):
            contadores[estado.split(':')[0]]=contadores.get(estado.split(':')[0],0)+1
            if caja: manifest[id]=caja
            else: fallos.append(etiqueta); print(f'{estado} — {etiqueta}',flush=True)
    # No se eliminan archivos fuente ni SVG previos; solo se anuncian los validados.
    (carpeta/'manifest.json').write_text(json.dumps(manifest,sort_keys=True,separators=(',',':'))+'\n',encoding='utf-8')
    print(f'{len(trabajos)} figuras distintas; {contadores}; {len(fallos)} con TikZJax de respaldo.',flush=True)

if __name__=='__main__': main()
