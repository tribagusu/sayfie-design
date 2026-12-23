# Writes exports/overview-<page>.png: every export of one site page at half its pixels (its size on the site), labelled with its path and pixel size.
# Run: uv run --with pillow python3 design/site-screens/mockup/overview.py
import os, glob
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'exports')
FONT = os.path.join(HERE, 'assets', 'fonts', 'plus-jakarta-sans-latin-wght-normal.woff2')
try: font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 18); big = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 34)
except OSError: font = big = ImageFont.load_default()
MAXW, GAP, LBL = 2400, 36, 30
def checker(w, h):
    c = Image.new('RGB', (w, h), (236, 236, 236)); d = ImageDraw.Draw(c)
    for y in range(0, h, 16):
        for x in range((y // 16) % 2 * 16, w, 32): d.rectangle([x, y, x + 15, y + 15], fill=(250, 250, 250))
    return c
def sheet(name, title, files):
    tiles = []
    for p in files:
        im = Image.open(p).convert('RGBA'); w, h = im.size
        t = im.resize((max(1, w // 2), max(1, h // 2)), Image.LANCZOS)
        bg = checker(*t.size); bg.paste(t, (0, 0), t)
        tiles.append((os.path.relpath(p, OUT) + '  %dx%d' % (w, h), bg))
    rows, row, x = [], [], GAP
    for lab, t in tiles:
        if row and x + t.width > MAXW: rows.append(row); row, x = [], GAP
        row.append((lab, t)); x += t.width + GAP
    if row: rows.append(row)
    W = max(GAP + sum(t.width + GAP for _, t in r) for r in rows); H = 90 + sum(LBL + max(t.height for _, t in r) + GAP for r in rows)
    c = Image.new('RGB', (max(W, 900), H), (255, 255, 255)); d = ImageDraw.Draw(c)
    d.text((GAP, 28), title, fill=(30, 30, 30), font=big); y = 90
    for r in rows:
        x = GAP
        for lab, t in r:
            d.text((x, y), lab, fill=(90, 90, 90), font=font); c.paste(t, (x, y + LBL)); x += t.width + GAP
        y += LBL + max(t.height for _, t in r) + GAP
    c.save(os.path.join(OUT, 'overview-%s.png' % name), optimize=True); print('overview-%s.png' % name, c.size)
g = lambda pat: sorted(glob.glob(os.path.join(OUT, pat)))
sheet('home', 'Home page (src/assets/home)', g('home/*.png'))
for slug in sorted(os.path.basename(p) for p in g('tools/*') if os.path.isdir(p)):
    new = ' (new page, proposal)' if slug in ('frame', 'b-roll') else ''
    sheet('tools-' + slug, 'Tool page: %s%s' % (slug, new), g('tools/%s/*.png' % slug))
sheet('tools-menu', 'Tools menu screens (src/assets/tools/<slug>.png); dual-camera, day-1-vs-today, frame and b-roll are proposals', g('tools/*.png'))
sheet('press-and-share', 'Press (src/assets/press) and share image (public/sayfie-share.png)', g('press/*.png') + g('public/*.png') + g('press/screens/*.png'))
