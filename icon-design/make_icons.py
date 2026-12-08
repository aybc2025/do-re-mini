"""Do-Re-Mini app icons: three toy-piano keys (Do Re Mi) with their colour bands, on the lacquer piano body.
Run: python3 icon-design/make_icons.py  -> writes public/icons/*.png
Drawn at 8x and downsampled with LANCZOS for crisp edges."""
from pathlib import Path
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parent.parent / "public" / "icons"
LACQUER, PAPER, KEYSHADOW, BLACK = "#2B2340", "#FFF8EC", "#CDBFA6", "#463A66"
BANDS = ["#E5484D", "#F2832B", "#F5C518"]
S = 4096


def draw(scale, rounded):
    """scale = fraction of the canvas the keys occupy (smaller for maskable safe zone)."""
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if rounded:
        d.rounded_rectangle([0, 0, S, S], radius=int(S * 0.22), fill=LACQUER)
    else:
        d.rectangle([0, 0, S, S], fill=LACQUER)
    w = S * scale
    x0, y0 = (S - w) / 2, (S - w * 0.95) / 2
    h = w * 0.95
    gap = w * 0.04
    kw = (w - 2 * gap) / 3
    r = int(kw * 0.22)
    for i, band in enumerate(BANDS):
        x = x0 + i * (kw + gap)
        d.rounded_rectangle([x, y0 + h * 0.04, x + kw, y0 + h + h * 0.04], radius=r, fill=KEYSHADOW)
        d.rounded_rectangle([x, y0, x + kw, y0 + h], radius=r, fill=PAPER)
        d.rounded_rectangle([x, y0 + h * 0.62, x + kw, y0 + h], radius=r, fill=band)
        d.rectangle([x, y0 + h * 0.62, x + kw, y0 + h * 0.75], fill=band)
    bw = kw * 0.56
    for i in range(2):
        cx = x0 + (i + 1) * (kw + gap) - gap / 2
        d.rounded_rectangle([cx - bw / 2, y0, cx + bw / 2, y0 + h * 0.5], radius=int(bw * 0.25), fill=BLACK)
    return im


def save(im, size, name):
    im.resize((size, size), Image.LANCZOS).save(OUT / name)


OUT.mkdir(parents=True, exist_ok=True)
full = draw(0.66, rounded=False)
save(full, 512, "icon-512.png")
save(full, 192, "icon-192.png")
save(full, 180, "apple-touch-icon.png")
save(draw(0.74, rounded=True), 32, "favicon-32.png")
save(draw(0.5, rounded=False), 512, "icon-512-maskable.png")
print("icons written to", OUT)
