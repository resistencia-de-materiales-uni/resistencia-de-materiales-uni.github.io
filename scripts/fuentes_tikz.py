#!/usr/bin/env python3
"""Referencias inmutables a fuentes TikZ históricas (v1). No ejecuta TeX."""
import hashlib
import re
from pathlib import Path

CARPETA = Path('assets/tikz-fuentes')
PATRON = re.compile(r'<script\s+type=["\']text/tikz["\']([^>]*)>([\s\S]*?)</script\s*>', re.I)
REFERENCIA = re.compile(r' data-mc325-fuente="([0-9a-f]{64})" data-mc325-svg="([0-9a-f]{64})"\Z')

def digest(raw):
    return hashlib.sha256(raw).hexdigest()

def normalizar(codigo):
    return codigo.replace('\r\n','\n').replace('\r','\n').strip(' \t\n')

def referencia(attrs, codigo):
    if not re.search(r'data-mc325-(?:fuente|svg)\b', attrs, re.I):
        return None
    m = REFERENCIA.search(attrs)
    if not m or codigo or re.search(r'data-mc325-(?:fuente|svg)\b', attrs[:m.start()], re.I):
        raise ValueError('Referencia TikZ externa inválida.')
    return m.groups()

def leer(raiz, ref):
    fuente, svg = ref
    ruta = Path(raiz)/CARPETA/(fuente+'.tikz')
    if ruta.is_symlink() or not ruta.is_file() or ruta.stat().st_size > 1572864:
        raise ValueError('Fuente TikZ externa ausente o inválida: '+fuente)
    raw = ruta.read_bytes()
    if digest(raw) != fuente or digest(normalizar(raw.decode('utf-8')).encode()) != svg:
        raise ValueError('La fuente TikZ externa no coincide con sus huellas: '+fuente)
    return raw

def restaurar(raiz, md):
    def reemplazar(m):
        ref = referencia(m[1], m[2])
        if ref is None: return m[0]
        return m[0][:m.start(1)-m.start()] + REFERENCIA.sub('',m[1]) + '>' + leer(raiz,ref).decode('utf-8') + m[0][m.end(2)-m.start():]
    return PATRON.sub(reemplazar,md)
