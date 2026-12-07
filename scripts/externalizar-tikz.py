#!/usr/bin/env python3
"""B.2.1: externaliza solo figuras históricas pesadas con SVG v1 existente.
Por defecto, simulación sin escritura. --aplicar conserva el contenido actual.
No modifica catálogos, SVG, estilos ni referencias de figuras ya migradas.
"""
import argparse, json, re, os, tempfile
from pathlib import Path
import xml.etree.ElementTree as ET
from fuentes_tikz import CARPETA, PATRON, referencia, normalizar, digest, restaurar

LIMITE=65536

def ejecutar(raiz, aplicar):
    # Git no debe normalizar los saltos de línea de las fuentes archivadas.
    if 'assets/tikz-fuentes/*.tikz -text' not in (raiz/'.gitattributes').read_text(encoding='utf-8').splitlines():
        raise ValueError('Falta la regla -text en .gitattributes. Instala primero los archivos B.2.1.')
    datos=json.loads((raiz/'data/articulos.json').read_text(encoding='utf-8-sig'))
    cambios={}; fuentes={}; cuenta=0
    for e in datos:
        rel=e.get('ruta','')
        if not isinstance(rel,str) or not re.fullmatch(r'articulos/unidad\d+/[^/\\]+\.md',rel) or e.get('tikzEditorial') is True or str(e.get('id','')).startswith('firebase-'):continue
        ruta=raiz/rel
        if not ruta.is_file() or ruta.is_symlink():continue
        original=ruta.read_bytes(); md=original.decode('utf-8'); bloques=[]
        def sustituir(m):
            if referencia(m[1],m[2]):return m[0]
            codigo=m[2]; norm=normalizar(codigo).encode()
            if len(norm)<=LIMITE or len(codigo.encode())>1572864 or re.search(r'\bdata-precompilado\s*=\s*(["\'])true\1',m[1],re.I):return m[0]
            svg=digest(norm); archivo=raiz/'assets/tikz-precompilado/v1'/(svg+'.svg')
            if not archivo.is_file():return m[0]
            nodo=ET.parse(archivo).getroot()
            if nodo.tag!='{http://www.w3.org/2000/svg}svg' or not nodo.get('viewBox'):raise ValueError('SVG histórico inválido: '+str(archivo))
            raw=codigo.encode(); fuente=digest(raw); dest=raiz/CARPETA/(fuente+'.tikz')
            if dest.exists() and (dest.is_symlink() or dest.read_bytes()!=raw):raise ValueError('Colisión de fuente: '+str(dest))
            fuentes[dest]=raw; bloques.append((fuente,svg))
            return m[0][:m.end(1)-m.start()]+f' data-mc325-fuente="{fuente}" data-mc325-svg="{svg}">'+m[0][m.end(2)-m.start():]
        nuevo=PATRON.sub(sustituir,md)
        if bloques:
            # Reconstrucción exacta ANTES de escribir, incluso comentarios y CRLF.
            def reconstruir(m):
                ref=referencia(m[1],m[2])
                if not ref or ref not in bloques:return m[0]
                from fuentes_tikz import REFERENCIA
                return m[0][:m.start(1)-m.start()]+REFERENCIA.sub('',m[1])+'>'+fuentes[raiz/CARPETA/(ref[0]+'.tikz')].decode()+m[0][m.end(2)-m.start():]
            if PATRON.sub(reconstruir,nuevo)!=md:raise ValueError('No se pudo reconstruir exactamente '+rel)
            cambios[ruta]=(original,nuevo.encode());cuenta+=len(bloques)
            print(f'{rel}: {len(bloques)} figuras; {len(original):,} -> {len(nuevo.encode()):,} bytes')
    if aplicar:
        # Verificar que no hubo modificaciones desde la lectura.
        if any(p.read_bytes()!=a for p,(a,_) in cambios.items()):raise ValueError('Cambió un artículo durante la revisión. Vuelve a ejecutar.')
        for p,raw in fuentes.items():
            p.parent.mkdir(parents=True,exist_ok=True)
            if not p.exists():
                with p.open('xb') as f:f.write(raw)
            elif p.read_bytes()!=raw:raise ValueError('La fuente cambió durante la revisión.')
        for p,(a,b) in cambios.items():
            if restaurar(raiz,b.decode())!=restaurar(raiz,a.decode()):raise ValueError('Falló reconstrucción final: '+str(p))
        for p,(a,b) in cambios.items():
            if p.read_bytes()!=a:raise ValueError('Cambió el artículo: '+str(p))
            with tempfile.NamedTemporaryFile(dir=p.parent,delete=False) as tmp:
                tmp.write(b); nombre=tmp.name
            os.replace(nombre,p)
    print(f'{cuenta} figuras, {len(cambios)} artículos. '+('Aplicado.' if aplicar else 'Simulación: no se modificó nada.'))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[1]);p.add_argument('--aplicar',action='store_true');a=p.parse_args();ejecutar(a.root.resolve(),a.aplicar)
