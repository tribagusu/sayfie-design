# Writes the files that need no composition: the tools menu screens (tools/<slug>.png) and the press screens (press/screens/sayfie-<screen>.png), straight from the real screenshots.
# Run: uv run --with pillow python3 design/site-screens/mockup/post.py
import os, shutil
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.join(HERE, '..', 'app'); OUT = os.path.join(HERE, '..', 'exports')
MENU = {  # slug: (source screenshot, width, height); the first eight replace files the site has, the last four are proposals
    'listen': ('tools-listen-hero', 786, 1704), 'split-take': ('home-feature-split-take', 786, 1704),
    'full-take': ('tools-full-take-hero', 786, 1704), 'thumb-scroll': ('tools-thumb-scroll-hero', 828, 1792),
    'trim': ('tools-trim-hero', 786, 1704), 'cover': ('tools-cover-hero', 786, 1704),
    'captions': ('tools-captions-hero', 786, 1704), 'storage': ('tools-storage-hero', 786, 1704),
    'dual-camera': ('tools-dual-camera-hero', 786, 1704), 'day-1-vs-today': ('tools-day-1-vs-today-hero', 786, 1704),
    'frame': ('tools-frame-hero', 786, 1704), 'b-roll': ('tools-b-roll-hero', 786, 1704),
}
for slug, (src, w, h) in MENU.items():
    im = Image.open(os.path.join(APP, src + '.png')).convert('RGB')
    sh = round(im.height * w / im.width)
    im = im.resize((w, sh), Image.LANCZOS)
    top = (sh - h) // 2
    im.crop((0, top, w, top + h)).save(os.path.join(OUT, 'tools', slug + '.png'), optimize=True)
    print('tools/%s.png %dx%d from %s (scaled to %dx%d, %d px off the top, %d off the bottom)' % (slug, w, h, src, w, sh, top, sh - h - top))
os.makedirs(os.path.join(OUT, 'press', 'screens'), exist_ok=True)
for s in ['listen', 'split-take', 'full-take', 'captions']:
    shutil.copyfile(os.path.join(APP, 'press-%s.png' % s), os.path.join(OUT, 'press', 'screens', 'sayfie-%s.png' % s))
    print('press/screens/sayfie-%s.png from press-%s (unchanged, 1206x2622)' % (s, s))
