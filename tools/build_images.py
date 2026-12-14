"""Builds web-ready images for the site from the client's original files.

Reads the originals from ~/Downloads/Website*/ (as delivered by the studio),
writes responsive WebP files to public/img/ plus src/data/photo-manifest.json
(intrinsic size + average colour, used for placeholders and width/height attrs).

Run:  python3 tools/build_images.py
"""
import json
import os
import subprocess
import sys
import tempfile
from concurrent.futures import ProcessPoolExecutor

from PIL import Image, ImageFilter, ImageOps

Image.MAX_IMAGE_PIXELS = None
SRC = os.path.expanduser("~/Downloads")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "img")
MANIFEST = os.path.join(ROOT, "src", "data", "photo-manifest.json")

WIDTHS = [640, 1080, 1600, 2400]

# slug -> source (relative to ~/Downloads)
PHOTOS = {
    # Intro / statement
    "wedding-bride-portrait": "Website 2/wedding/DSC01084.jpg",
    "engagement-ring-drop": "Website/Engagement/081A2061.jpg",
    # Collection covers
    "wedding-golden-door": "Website/wedding/DSC04557.JPG",
    "prewedding-moonlight": "Website/pre-wedding/_FTP5692.jpg",
    "engagement-rings-monochrome": "Website 3/Engagement/VIP08091.JPG",
    "maternity-blush": "Website 2/Maternity shoot/DSC01438-1.jpg",
    "babyshower-portrait": "Website/Baby shower/_FTP0094.jpg.jpg",
    "newborn-moon": "Website 2/Baby shoot/IMG_20260715_135246.jpg.jpg",
    "birthday-sailor": "Website 2/Birthday shoot/DSC00027.JPG",
    "events-utsava": "Website/Corporate events/_FTP0002.JPG",
    # Gallery — weddings
    "wedding-garlands": "Website 3/wedding/_FTP0678.JPG",
    "wedding-mandap": "Website 3/wedding/_FTP3110.JPG",
    "wedding-forehead-kiss": "Website/wedding/_FTP0371.JPG",
    "wedding-blessings": "Website 3/wedding/DSC04098.JPG",
    "wedding-white-veil": "Website/wedding/_FTP1892.jpg",
    # Gallery — pre-wedding
    "prewedding-lotus-boat": "Website 2/pre-wedding/_FTP0144.jpg",
    "prewedding-blue-gown": "Website 2/pre-wedding/DSC09848.JPG",
    "prewedding-lightbulb": "Website 3/pre-wedding/DSC06446 copy.jpg",
    "prewedding-lake-reflection": "Website 2/pre-wedding/_FTP1491.JPG.jpg",
    "prewedding-curtains": "Website 3/pre-wedding/DSC00794.jpg",
    "prewedding-golden-grass": "Website/pre-wedding/DSC08486.jpg",
    "prewedding-palace": "Website/pre-wedding/_FTP7954.JPG",
    # Gallery — engagement
    "engagement-ring-closeup": "Website 2/Engagement/VIP08066.JPG",
    "engagement-forehead": "Website/Engagement/081A2037.JPG",
    "engagement-rings-rose": "Website 2/Engagement/DSC06295.JPG",
    "engagement-ring-exchange": "Website 2/Engagement/DSC04427.JPG",
    # Gallery — maternity
    "maternity-lanterns": "Website 3/Maternity shoot/DSC01522-1.jpg",
    "maternity-kiss": "Website 2/Maternity shoot/04.jpg.jpeg",
    "maternity-swing": "Website/Maternity shoot/DSC01472-1.jpg",
    "maternity-temple": "Website 3/Maternity shoot/VIP07370.JPG",
    # Gallery — baby shower
    "babyshower-blessing": "Website/Baby shower/_FTP1072.jpg.jpg",
    "babyshower-yellow": "Website 3/Baby shower/DSC00630.JPG",
    "babyshower-smile": "Website 2/Baby shower/_FTP0087.JPG",
    # Gallery — newborn & baby
    "newborn-swing": "Website 3/Baby shoot/IMG_20260715_135222.jpg.jpeg",
    "newborn-heart": "Website 3/Baby shoot/IMG_20260715_135801.jpg.jpg",
    "baby-portrait": "Website 3/Baby shoot/DSC00216.JPG",
    "newborn-chair": "Website 3/Baby shoot/IMG_20260715_135146.jpg.jpg",
    # Gallery — birthdays
    "birthday-sunflower": "Website 2/Birthday shoot/DSC03754.JPG",
    "birthday-princess": "Website 3/Birthday shoot/_FTP6537.JPG",
    "birthday-balloons": "Website/Birthday shoot/_FTP6566.JPG",
    # Gallery — events
    "events-utsava-detail": "Website 2/Corporate events/_FTP0036.JPG",
}

# slug -> (video relative to ~/Downloads, timestamp seconds, ffmpeg crop or None)
FRAMES = {
    "events-inauguration": ("Website 2/Corporate events/Reel 01.mp4", 14.5, None),
    "film-red-and-gold": ("Website 4/wedding/HQ VIDEO 3th.mp4", 54.9, None),
    "film-kiran-mary": ("Website 3/wedding/Cri Wedding Teaser okk.mp4", 23.6, None),
    "film-vasuki-balaji": ("Website/pre-wedding/Vasuki Teaser Final.mp4", 28.1, "1920:832:0:128"),
}


def load(path):
    im = Image.open(path)
    w, h = im.size
    # Fast JPEG decode at reduced scale (still >= the largest output width)
    s = max(WIDTHS) / max(w, h)
    if s < 1:
        im.draft("RGB", (int(w * s) + 1, int(h * s) + 1))
    icc = im.info.get("icc_profile")
    im = ImageOps.exif_transpose(im).convert("RGB")
    return im, icc


def build(job):
    slug, path = job
    im, icc = load(path)
    w, h = im.size
    out = {"w": w, "h": h, "widths": []}
    avg = im.resize((1, 1), Image.Resampling.BOX).getpixel((0, 0))
    out["color"] = "#%02x%02x%02x" % avg
    for tw in WIDTHS:
        if tw > w * 1.02 and out["widths"]:
            break
        tw = min(tw, w)
        th = round(h * tw / w)
        r = im.resize((tw, th), Image.Resampling.LANCZOS)
        r = r.filter(ImageFilter.UnsharpMask(radius=0.6, percent=35, threshold=2))
        kw = {"quality": 80, "method": 6}
        if icc:
            kw["icc_profile"] = icc
        r.save(os.path.join(OUT, f"{slug}-{tw}.webp"), "WEBP", **kw)
        out["widths"].append(tw)
    # aspect ratio stored relative to the largest output
    return slug, out


def main():
    os.makedirs(OUT, exist_ok=True)
    jobs = [(slug, os.path.join(SRC, rel)) for slug, rel in PHOTOS.items()]
    tmp = tempfile.mkdtemp()
    for slug, (rel, t, crop) in FRAMES.items():
        dst = os.path.join(tmp, slug + ".png")
        vf = ["-vf", f"crop={crop}"] if crop else []
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", os.path.join(SRC, rel),
                        "-frames:v", "1", *vf, dst], check=True)
        jobs.append((slug, dst))
    manifest = {}
    with ProcessPoolExecutor() as ex:
        for slug, info in ex.map(build, jobs):
            manifest[slug] = info
            print(f"{slug:34s} {info['w']}x{info['h']}  {info['widths']}", flush=True)
    with open(MANIFEST, "w") as f:
        json.dump(dict(sorted(manifest.items())), f, indent=1)
    # Social share image (JPEG, 1200x630)
    im, _ = load(os.path.join(SRC, PHOTOS["wedding-golden-door"]))
    im = ImageOps.fit(im, (1200, 630), Image.Resampling.LANCZOS, centering=(0.4, 0.45))
    im.save(os.path.join(OUT, "og-image.jpg"), "JPEG", quality=84, optimize=True, progressive=True)
    print("done", len(manifest))


if __name__ == "__main__":
    sys.exit(main())
