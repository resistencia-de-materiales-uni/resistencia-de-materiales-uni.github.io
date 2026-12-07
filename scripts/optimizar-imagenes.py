#!/usr/bin/env python3
"""Copias WebP verificadas, sin modificar los archivos de origen."""
import argparse
import hashlib
import json
from pathlib import Path
from PIL import Image

NOMBRES = ('acueducto','cubierta_01','cubierta_02','cubierta_03','puente_arco','vigas_curvas','ganchos_grua')

def equivalente(im, opt):
    return (im.size == opt.size and opt.convert(im.mode).tobytes() == im.tobytes()
            and opt.info.get('icc_profile') == im.info.get('icc_profile'))

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[1]); args=p.parse_args()
    root=args.root.resolve(); salida=root/'assets/imagenes-optimizadas'; salida.mkdir(parents=True,exist_ok=True)
    total_original=total_opt=0; manifest={}
    for directorio in ('articulos','ejercicios','examenes','assets/imagenes-editoriales'):
        for fuente in sorted((root/directorio).rglob('*')):
            if not fuente.is_file() or fuente.suffix.lower() not in ('.png','.jpg','.jpeg','.webp'): continue
            ruta=fuente.relative_to(root).as_posix()
            try:
                with Image.open(fuente) as im:
                    if getattr(im,'is_animated',False) or im.getexif(): continue
                    entrada={'w':im.width,'h':im.height}
                    manifest[ruta]=entrada
                    if (fuente.suffix.lower()=='.webp' or im.mode not in ('RGB','RGBA')
                        or any(k in im.info for k in ('gamma','srgb','chromaticity','transparency','xmp'))): continue
                    if ruta in [f'articulos/unidad4/1795987813957-{n}.png' for n in NOMBRES]:
                        destino=salida/(fuente.stem+'.webp')
                    else:
                        destino=salida/(hashlib.sha256(fuente.read_bytes()).hexdigest()+'.webp')
                    valido=False
                    if destino.is_file():
                        try:
                            with Image.open(destino) as opt: valido=equivalente(im,opt) and destino.stat().st_size<fuente.stat().st_size
                        except OSError: pass
                    if not valido:
                        opciones={'lossless':True,'quality':90,'method':6,'exact':True}
                        if im.info.get('icc_profile'): opciones['icc_profile']=im.info['icc_profile']
                        temporal=destino.with_suffix('.tmp')
                        try:
                            im.save(temporal,'WEBP',**opciones)
                            with Image.open(temporal) as opt:
                                valido=equivalente(im,opt) and temporal.stat().st_size<fuente.stat().st_size
                            if valido: temporal.replace(destino)
                        finally: temporal.unlink(missing_ok=True)
                    if not valido: continue
                    entrada['webp']=destino.relative_to(root).as_posix()
                    total_original+=fuente.stat().st_size; total_opt+=destino.stat().st_size
                    print(f'{ruta}: {fuente.stat().st_size} -> {destino.stat().st_size} bytes',flush=True)
            except (OSError,ValueError) as error:
                print(f'Se conserva {ruta}: {error}',flush=True)
    (salida/'manifest.js').write_text('window.MC325ImagenesManifest = '+json.dumps(manifest,ensure_ascii=True,sort_keys=True,separators=(',',':'))+';\n',encoding='utf-8')
    print(f'Copias verificadas: {total_original} -> {total_opt} bytes. Originales intactos.')
if __name__=='__main__': main()
