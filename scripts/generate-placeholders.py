"""Generates clearly labelled placeholder images referenced by /data/*.ts.

Run from the project root:  python3 scripts/generate-placeholders.py
Existing files are NOT overwritten, so real photos dropped into
/public/images are kept. Delete a placeholder to regenerate it.
"""
import os
import re
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public")
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
FONT_REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

def load(path, size):
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.load_default()

def gradient(w, h):
    top, bottom = (205, 230, 165), (243, 248, 226)
    img = Image.new("RGB", (w, h))
    d = ImageDraw.Draw(img)
    for y in range(h):
        t = y / max(h - 1, 1)
        d.line([(0, y), (w, y)], fill=tuple(int(a + (b - a) * t) for a, b in zip(top, bottom)))
    return img

def make(rel, w, h, label):
    path = os.path.join(OUT, rel.lstrip("/"))
    if os.path.exists(path):
        return
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img = gradient(w, h)
    d = ImageDraw.Draw(img)
    m = max(8, min(w, h) // 40)
    d.rectangle([m, m, w - m, h - m], outline=(201, 162, 39), width=max(2, m // 4))
    size = max(18, min(w, h) // 14)
    title = load(FONT, size)
    while size > 14 and d.textbbox((0, 0), label, font=title)[2] > w * 0.82:
        size -= 2
        title = load(FONT, size)
    small = load(FONT_REG, max(12, min(w, h) // 32))
    lines = [(label, title, (11, 74, 38)), ("PLACEHOLDER", small, (168, 132, 26)),
             (f"{os.path.basename(path)}  ·  {w}×{h}", small, (92, 107, 96))]
    heights = [d.textbbox((0, 0), t, font=f)[3] for t, f, _ in lines]
    y = (h - sum(heights) - 20 * (len(lines) - 1)) // 2
    for (text, font, color), lh in zip(lines, heights):
        tw = d.textbbox((0, 0), text, font=font)[2]
        d.text(((w - tw) // 2, y), text, font=font, fill=color)
        y += lh + 20
    img.save(path, "JPEG", quality=70, optimize=True, progressive=True)

def scan(file):
    return open(os.path.join(ROOT, "data", file), encoding="utf-8").read()

# Products: images("<slug>", "<Name>", ["<pack 1>", ...]) -> 1200x1200 each:
# first pack shot, back label, then the other variants' pack shots.
for slug, name, packs in re.findall(r'images\("([^"]+)",\s*"([^"]+)",\s*\[(.*?)\]', scan("products.ts"), re.S):
    packs = re.findall(r'"([^"]+)"', packs)
    for i, view in enumerate([packs[0], "back label", *packs[1:]], start=1):
        make(f"/images/products/{slug}-{i}.jpg", 1200, 1200, f"{name}: {view}")

# Categories: img("<slug>", "<Name>") -> 800x600
for slug, name in re.findall(r'img\("([^"]+)",\s*"([^"]+)"\)', scan("categories.ts")):
    make(f"/images/categories/{slug}.jpg", 800, 600, name)

# Banners: heroImages("<name>", ...) -> desktop 1920x800, mobile 800x1000
for name in re.findall(r'heroImages\("([^"]+)"', scan("banners.ts")):
    make(f"/images/banners/{name}-desktop.jpg", 1920, 800, f"Hero: {name}")
    make(f"/images/banners/{name}-mobile.jpg", 800, 1000, f"Hero: {name}")

# Blog covers: cover("<slug>", ...) -> 1200x750
for slug in re.findall(r'cover\("([^"]+)"', scan("blog.ts")):
    make(f"/images/blog/{slug}.jpg", 1200, 750, slug.replace("-", " ").title()[:34])


# Content-page photos: photo("/images/...", w, h, "alt") or { src: "/images/...", alt, width, height }.
for file in ("about.ts", "export.ts", "quality.ts"):
    text = scan(file)
    for src, w, h, alt in re.findall(r'photo\(\s*"([^"]+)",\s*(\d+),\s*(\d+),\s*"([^"]+)"', text):
        make(src, int(w), int(h), os.path.splitext(os.path.basename(src))[0].replace("-", " ").title())
    for src, alt, w, h in re.findall(r'src: "(/images/[^"]+)",\s*alt: "([^"]+)",\s*width: (\d+),\s*height: (\d+)', text):
        make(src, int(w), int(h), os.path.splitext(os.path.basename(src))[0].replace("-", " ").title())

print("done")
