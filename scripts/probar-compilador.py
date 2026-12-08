#!/usr/bin/env python3
"""Prueba de integración real del entorno de compilación, sin tocar el repositorio."""
import importlib.util
from pathlib import Path
import tempfile
import xml.etree.ElementTree as ET


def cargar(archivo):
    p = Path(__file__).with_name(archivo)
    spec = importlib.util.spec_from_file_location(p.stem, p)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def main():
    aislado = cargar('compilar-tikz-piloto.py')
    complejo = cargar('compilar-tikz.py')
    codigo = r'''\begin{tikzpicture}
\draw[->] (0,0) -- (4,0) node[right] {$x$};
\draw[blue,thick] (0,0) parabola (2,1) -- (4,0);
\node at (2,2) {$\frac{PL}{4}$};
\end{tikzpicture}'''
    imagen = 'mc325-tikz-piloto:local'
    raw = aislado.compilar(codigo, imagen)
    aislado.validar_svg(raw)
    print('OK: compilación aislada v2/v3, SVG vectorial validado.')
    # Un bloque complejo representativo del material real, con fuente externalizada si procede.
    root = Path(__file__).resolve().parents[1]
    candidatos = []
    for archivo in sorted((root/'articulos').rglob('*.md')):
        for m in complejo.PATRON_REFERENCIAS.finditer(archivo.read_text(encoding='utf-8')):
            ref = complejo.referencia(m[1],m[2])
            c = complejo.normalizar(complejo.leer(root,ref).decode('utf-8') if ref else m[2])
            if len(c.encode()) > complejo.LIMITE:
                candidatos.append(c)
    if not candidatos:
        candidatos = [codigo+'\n'+'% prueba de fuente larga\n'*4000]
    with tempfile.TemporaryDirectory() as d:
        destino = Path(d)/'compleja.svg'
        complejo.compilar(min(candidatos,key=lambda x:len(x.encode())), destino, imagen)
        assert ET.parse(destino).getroot().get('viewBox')
        print(f'OK: compilación v1 aislada ({destino.stat().st_size} bytes).')

if __name__ == '__main__':
    main()
