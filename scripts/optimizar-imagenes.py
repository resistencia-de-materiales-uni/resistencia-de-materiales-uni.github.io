#!/usr/bin/env python3
"""Copias WebP sin pérdida; las fotografías originales nunca se modifican."""
import argparse
from pathlib import Path
from PIL import Image

NOMBRES = ('acueducto','cubierta_01','cubierta_02','cubierta_03','puente_arco','vigas_curvas','ganchos_grua')

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[1]); args=p.parse_args()
    salida=args.root/'assets/imagenes-optimizadas'; salida.mkdir(parents=True,exist_ok=True)
    total_original=total_opt=0
    for nombre in NOMBRES:
        fuente=args.root/'articulos/unidad4'/f'1795987813957-{nombre}.png'
        destino=salida/(fuente.stem+'.webp')
        if not fuente.is_file():
            destino.unlink(missing_ok=True); continue
        with Image.open(fuente) as im:
            # RGB/RGBA only, preserve pixels and color profile; skip unsupported formats.
            if im.mode not in ('RGB','RGBA') or im.getexif():
                destino.unlink(missing_ok=True); continue
            opciones={'lossless':True,'quality':90,'method':6,'exact':True}
            if im.info.get('icc_profile'): opciones['icc_profile']=im.info['icc_profile']
            if im.info.get('exif'): opciones['exif']=im.info['exif']
            temporal=destino.with_suffix('.tmp')
            im.save(temporal,'WEBP',**opciones)
            with Image.open(temporal) as opt:
                if opt.size!=im.size or opt.convert(im.mode).tobytes()!=im.tobytes() or opt.info.get('icc_profile')!=im.info.get('icc_profile'):
                    temporal.unlink(missing_ok=True); destino.unlink(missing_ok=True); continue
            if temporal.stat().st_size>=fuente.stat().st_size:
                temporal.unlink(); destino.unlink(missing_ok=True); continue
            temporal.replace(destino)
        total_original+=fuente.stat().st_size; total_opt+=destino.stat().st_size
        print(f'{fuente.name}: {fuente.stat().st_size} → {destino.stat().st_size} bytes (píxeles idénticos)',flush=True)
    print(f'Fotografías optimizadas: {total_original} → {total_opt} bytes. Originales intactos.')

if __name__=='__main__': main()
