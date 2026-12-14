"""Builds the favicon set: an "FT" monogram in antique gold on ink.

Writes public/img/favicon.svg, favicon-32.png and apple-touch-icon.png (180px).
PNG glyphs are rendered from macOS's Didot; the SVG uses a Didot/Bodoni stack.
Swap these for the studio's official logo mark once it is supplied.

Run:  python3 tools/build_icons.py
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "img"
DIDOT = "/System/Library/Fonts/Supplemental/Didot.ttc"
INK, GOLD, GOLD_LIGHT = (22, 19, 15), (198, 163, 109), (226, 205, 165)

SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="13" fill="#16130f"/>
  <text x="32" y="43.5" text-anchor="middle" font-family="Didot, 'Bodoni 72', 'Bodoni MT', 'Times New Roman', serif"
        font-size="31" font-weight="700" letter-spacing="-.5" fill="#c6a36d">FT</text>
</svg>
"""


def monogram(size, face, frame):
    s = size * 4  # supersample, then downscale for smooth edges
    im = Image.new("RGB", (s, s), INK)
    d = ImageDraw.Draw(im)
    if frame:
        inset = round(s * 0.085)
        d.rectangle([inset, inset, s - inset, s - inset], outline=GOLD, width=max(2, s // 180))
    font = ImageFont.truetype(DIDOT, round(s * (0.42 if frame else 0.56)), index=face)
    text = "FT"
    l, t, r, b = d.textbbox((0, 0), text, font=font)
    x = (s - (r - l)) / 2 - l
    y = (s - (b - t)) / 2 - t
    d.text((x, y), text, font=font, fill=GOLD_LIGHT if frame else GOLD)
    return im.resize((size, size), Image.Resampling.LANCZOS)


def main():
    (OUT / "favicon.svg").write_text(SVG)
    monogram(32, 2, frame=False).save(OUT / "favicon-32.png", optimize=True)
    monogram(180, 0, frame=True).save(OUT / "apple-touch-icon.png", optimize=True)
    print("icons written")


if __name__ == "__main__":
    main()
