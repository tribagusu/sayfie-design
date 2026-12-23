"""Measured checks for series-system-v1 (local only). Run by src/export.sh, or directly:
   "<python with numpy>" -I src/checks.py      (uses ffmpeg to decode PNGs)
Writes checks/checks.json and prints a summary. Exit code 1 if any hard check fails."""
import json, hashlib, subprocess, struct, sys, os, re, glob
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
res, fails = {}, []

def png_info(p):
    b = open(p, 'rb').read(33)
    w, h, bd, ct = struct.unpack('>IIBB', b[16:26])
    return w, h, {2: 'RGB', 6: 'RGBA'}.get(ct, str(ct))

def rgba(p):
    w, h, _ = png_info(p)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(h, w, 4)

# 1. dimensions
expect = {'opening-layout.png': (1080, 1920), 'thought-layout.png': (1080, 1920), 'choice-layout.png': (1080, 1920),
          'overlays/overlay-opening.png': (1080, 1920), 'overlays/overlay-thought.png': (1080, 1920), 'overlays/overlay-choice.png': (1080, 1920)}
res['dimensions'] = {}
for p, wh in expect.items():
    w, h, ct = png_info(p); res['dimensions'][p] = f'{w}x{h} {ct}'
    if (w, h) != wh: fails.append(f'{p} is {w}x{h}, expected {wh}')
w, h, ct = png_info('system-board.png'); res['dimensions']['system-board.png'] = f'{w}x{h} {ct}'
if w != 1080: fails.append('system-board.png not 1080 wide')

# 2. overlays really transparent where the scene was (alpha 0 share) and scene-free
res['overlay_alpha'] = {}
for v in ('opening', 'thought', 'choice'):
    a = rgba(f'overlays/overlay-{v}.png')[..., 3]
    res['overlay_alpha'][v] = {'transparent_pct': round(float((a == 0).mean() * 100), 1), 'opaque_pct': round(float((a == 255).mean() * 100), 1)}
    if (a == 0).mean() < 0.3: fails.append(f'overlay-{v} is not mostly transparent')

# 3. no-purple scan of the UI. Purple = HSV hue 248-335 deg, sat >= .20, val >= .20 (same definition as rafie-series/v1).
#    Overlays are scanned in full (opaque pixels only). Full layouts are reported too, but they include the reused airport plate and artwork.
def purple_count(img, mask=None):
    rgb = img[..., :3].astype(np.float32) / 255; mx = rgb.max(-1); mn = rgb.min(-1); d = mx - mn
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    hue = np.zeros_like(mx); nz = d > 1e-6
    hr = nz & (mx == r); hg = nz & (mx == g) & ~hr; hb = nz & ~hr & ~hg
    hue[hr] = (60 * ((g - b)[hr] / d[hr])) % 360; hue[hg] = 60 * ((b - r)[hg] / d[hg]) + 120; hue[hb] = 60 * ((r - g)[hb] / d[hb]) + 240
    sat = np.where(mx > 0, d / np.maximum(mx, 1e-6), 0)
    p = (hue >= 248) & (hue <= 335) & (sat >= .20) & (mx >= .20)
    if mask is not None: p &= mask
    return int(p.sum())
res['purple_pixels'] = {}
from scipy import ndimage as ndi
for v in ('opening', 'thought', 'choice'):
    o = rgba(f'overlays/overlay-{v}.png'); n = purple_count(o, o[..., 3] > 0)
    res['purple_pixels'][f'overlay-{v} (all visible UI pixels)'] = n
    if n: fails.append(f'purple pixels in overlay-{v}')
    lay = rgba(f'{v}-layout.png'); ui = ndi.binary_dilation(o[..., 3] > 0, iterations=2)
    n = purple_count(lay, ui); res['purple_pixels'][f'{v}-layout (UI + shadows area)'] = n
    if n: fails.append(f'purple pixels in UI area of {v}-layout')
    res['purple_pixels'][f'{v}-layout (artwork outside UI, reused, not altered)'] = purple_count(lay, ~ui)
n = purple_count(rgba('system-board.png')); res['purple_pixels']['system-board (whole)'] = n
if n: fails.append('purple pixels in system-board')
for p in sorted(glob.glob('assets/ref/*.png')): res['purple_pixels'][p + ' (reference crop, untouched)'] = purple_count(rgba(p))

# 4. palette hex scan of the editable sources
hexes = set()
for p in ('src/tokens.css', 'src/components.css', 'index.html'):
    hexes |= {h.upper() for h in re.findall(r'#[0-9A-Fa-f]{6}\b', open(p).read())}
def hsv(hx):
    r, g, b = (int(hx[i:i + 2], 16) / 255 for i in (1, 3, 5)); mx, mn = max(r, g, b), min(r, g, b); d = mx - mn
    if d == 0: return 0, 0, mx
    h = (60 * ((g - b) / d)) % 360 if mx == r else (60 * ((b - r) / d) + 120 if mx == g else 60 * ((r - g) / d) + 240)
    return h, d / mx, mx
purple_hex = sorted(h for h in hexes if 248 <= hsv(h)[0] <= 335 and hsv(h)[1] >= .2 and hsv(h)[2] >= .2)
res['source_hex'] = {'count': len(hexes), 'purple': purple_hex}
if purple_hex: fails.append(f'purple hex in sources: {purple_hex}')

# 5. WCAG contrast of every text/fill pair used in the frames
def lum(hx):
    c = [int(hx[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c]
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]
def cr(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True); return round((la + .05) / (lb + .05), 2)
def over(fg, bg, a):  # alpha-composite fg over bg
    f = [int(fg[i:i + 2], 16) for i in (1, 3, 5)]; b = [int(bg[i:i + 2], 16) for i in (1, 3, 5)]
    return '#' + ''.join(f'{round(f[i] * a + b[i] * (1 - a)):02X}' for i in range(3))
strip_worst = over('#0A1A4A', '#FFFFFF', .94)   # 94% navy strip over pure white = lightest possible strip
pairs = {
    'spoken white on navy strip (worst case: strip over white)': ('#FFFFFF', strip_worst),
    'spoken saffron word on navy strip (worst case)': ('#F0B449', strip_worst),
    'DAY ink on saffron': ('#1A1300', '#F0B449'), 'DAY number saffron on ink tile': ('#F0B449', '#1A1300'),
    'location ink on cream': ('#1A1300', '#FFFCF5'),
    'thought navy-ink on sky': ('#0C2270', '#E4EEFF'), 'THINKING cobalt on sky': ('#1B4FD8', '#E4EEFF'),
    'YOU DECIDE white on cobalt': ('#FFFFFF', '#1B4FD8'),
    'choice A ink on saffron': ('#1A1300', '#F0B449'), 'choice B ink on teal': ('#1A1300', '#12B5B0'), 'choice C ink on coral': ('#1A1300', '#FF6F59'),
    'letter tile A saffron on ink': ('#F0B449', '#1A1300'), 'letter tile B teal on ink': ('#12B5B0', '#1A1300'), 'letter tile C coral on ink': ('#FF6F59', '#1A1300'),
}
res['contrast'] = {k: cr(*v) for k, v in pairs.items()}
for k, v in res['contrast'].items():
    if v < 4.5: fails.append(f'contrast {k} = {v} < 4.5')

# 6. DOM audits (fonts loaded, safe area, face box, line counts, overflow, min font, card sizes, "Option A" text)
res['audits'] = {}
for p in sorted(glob.glob('checks/audit-*.json')):
    a = json.load(open(p)); name = os.path.basename(p)
    entry = {'fonts_loaded': a['fonts'], 'images_ok': all(i['ok'] for i in a['images'])}
    if not all(a['fonts'].values()): fails.append(f'{name}: font not loaded')
    if not entry['images_ok']: fails.append(f'{name}: image failed to load')
    for fid, f in a['frames'].items():
        entry[fid] = {'issues': f['issues'], 'min_font_px': f['minFontPx'], 'essentials': f['essentials'], 'cards': f.get('cardSizes')}
        if f['issues']: fails.append(f'{name} {fid}: {f["issues"]}')
        if f['minFontPx'] < 34: fails.append(f'{name} {fid}: font below 34 px')
    res['audits'][name] = entry

# 7. no em dash in the deliverable text files
res['em_dash'] = {p: open(p).read().count('—') for p in ('design-system.md', 'verification.md', 'index.html', 'src/tokens.css', 'src/components.css') if os.path.exists(p)}
for p, n in res['em_dash'].items():
    if n: fails.append(f'em dash in {p}')

# 8. checksums
res['sha256'] = {p: hashlib.sha256(open(p, 'rb').read()).hexdigest() for p in
                 sorted(glob.glob('*.png') + glob.glob('overlays/*.png') + glob.glob('assets/*.png') + glob.glob('assets/ref/*.png'))}
res['fails'] = fails
json.dump(res, open('checks/checks.json', 'w'), indent=1)
print(json.dumps({k: res[k] for k in ('dimensions', 'overlay_alpha', 'purple_pixels', 'source_hex', 'contrast', 'em_dash')}, indent=1))
for n, e in res['audits'].items():
    print(n, {k: (v['issues'], v['min_font_px']) for k, v in e.items() if isinstance(v, dict) and 'issues' in v}, 'fonts ok' if all(e['fonts_loaded'].values()) else 'FONT FAIL')
print('FAILS:', fails or 'none')
sys.exit(1 if fails else 0)
