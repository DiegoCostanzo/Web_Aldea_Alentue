"""Recorta, achica y le pone la marca de agua de Aldea Alentue a una foto.

Uso: marca-agua.py ENTRADA SALIDA [--aspecto 1.5] [--foco 0.5,0.5] [--ancho 1400]
Requiere Pillow. Usar siempre la foto original, sin marca.
"""
import argparse
from pathlib import Path
from PIL import Image, ImageFilter, ImageOps

LOGO = Path(__file__).with_name("logo-marca-agua.png")


def marcar(entrada, salida, aspecto=None, foco=(0.5, 0.5), ancho=1400):
    im = ImageOps.exif_transpose(Image.open(entrada)).convert("RGB")
    if aspecto:
        im = ImageOps.fit(im, (int(min(im.width, im.height * aspecto)),
                               int(min(im.height, im.width / aspecto))), centering=foco)
    if im.width > ancho:
        im = im.resize((ancho, round(im.height * ancho / im.width)), Image.LANCZOS)
    logo = Image.open(LOGO).getchannel("A")
    # Abajo al centro: es la zona que sobrevive a los recortes de la web.
    lado = round(min(im.width, im.height) * 0.24)
    logo = logo.resize((lado, lado), Image.LANCZOS)
    x, y = (im.width - lado) // 2, round(im.height * 0.95) - lado
    capa = Image.new("L", im.size, 0)
    capa.paste(logo, (x, y))
    sombra = capa.filter(ImageFilter.GaussianBlur(lado / 40)).point(lambda v: int(v * 0.45))
    im.paste((0, 0, 0), mask=sombra)
    im.paste((255, 255, 255), mask=capa.point(lambda v: int(v * 0.72)))
    Path(salida).parent.mkdir(parents=True, exist_ok=True)
    im.save(salida, quality=84, optimize=True, progressive=True)


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("entrada")
    p.add_argument("salida")
    p.add_argument("--aspecto", type=float)
    p.add_argument("--foco", default="0.5,0.5")
    p.add_argument("--ancho", type=int, default=1400)
    a = p.parse_args()
    marcar(a.entrada, a.salida, a.aspecto, tuple(map(float, a.foco.split(","))), a.ancho)
