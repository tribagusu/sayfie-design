"""Builds Sayfie round 3: the final icon set, wordmark, lockups, usage sheet and presentation page."""
import os, re, shutil, math
from pathkit import P, rot, mat, fmt
from r3 import *
from r2 import Mark as R2Mark
from marks import a_plate
from words import word, make_round_i, metrics
from presentation import CSS, COMPETITORS, HOME, DOCK

OUT = '/Users/tama/.pencil/documents/2cc0fee0-5c75-4d2a-a862-1a2bc6efc855/sayfie-logo'
R3 = OUT + '/round-3'
SVG = R3 + '/svg'
SAF, INK, DARK, WHITE, PAPER = '#f0b449', '#1a1300', '#1d1910', '#ffffff', '#f7f4ed'
APPEAR = {  # background, eyes, mouth, tongue. The tongue is always the background colour, on a layer of its own.
    'default': (SAF, INK, INK, SAF),
    'dark': (DARK, SAF, SAF, DARK),
    'tinted': ('#000000', '#ffffff', '#ffffff', '#000000'),
}


# ------------------------------------------------------------------------------------------
# Geometry helpers
# ------------------------------------------------------------------------------------------
def tf_d(d, s, tx, ty):
    """Scale and move an absolute SVG path string (M L C Q H V Z, as written by our paths and fontTools)."""
    toks = re.findall(r'[MLCQHVZ]|-?\d*\.?\d+(?:e-?\d+)?', d)
    out, cmd, nums = [], None, []
    def flush():
        if cmd is None: return
        if cmd in 'MLCQ': vals = [float(v) * s + (tx if j % 2 == 0 else ty) for j, v in enumerate(nums)]
        elif cmd == 'H': vals = [float(v) * s + tx for v in nums]
        elif cmd == 'V': vals = [float(v) * s + ty for v in nums]
        else: vals = []
        out.append(cmd + ' '.join(fmt(v) for v in vals))
    for t in toks:
        if t in 'MLCQHVZ': flush(); cmd = t; nums = []
        else: nums.append(t)
    flush()
    return ''.join(out)


def pth(d, fill, evenodd=False):
    rule = ' fill-rule="evenodd"' if evenodd else ''
    return f'<path fill="{fill}"{rule} d="{d}"/>'


def svg_doc(w, h, body, title, vb=None):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb or f"0 0 {fmt(w)} {fmt(h)}"}" width="{fmt(w)}" height="{fmt(h)}">'
            f'<title>{title}</title>{body}</svg>\n')


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True); open(path, 'w').write(text)


# ------------------------------------------------------------------------------------------
# Icon
# ------------------------------------------------------------------------------------------
def icon_body(mode='default', parts=None):
    cols = APPEAR[mode]; parts = parts or icon_parts()
    return f'<rect width="1024" height="1024" fill="{cols[0]}"/>' + ''.join(pth(p.d(), c) for (n, p), c in zip(parts, cols[1:]))


def favicon_body(mode='default'):
    return icon_body(mode, favicon_parts())


# ------------------------------------------------------------------------------------------
# Symbol: the face on round 1's tilted tile (the sticker), 100 grid
# ------------------------------------------------------------------------------------------
PLATE = a_plate()
SYM_FACE = placed(main_face(), size=100, height=0.6, lift=0.012)[0]
SYM_B = PLATE.bounds()


def symbol_body(s=1.0, tx=0.0, ty=0.0, mono=None):
    t = lambda p: p.transformed((s, 0, 0, s, tx, ty))
    if mono:  # plate, with the eyes and mouth cut out and the tongue filled back in
        q = PLATE
        for _, p in SYM_FACE: q = q + p
        return pth(t(q).d(), mono, True)
    return pth(t(PLATE).d(), SAF) + ''.join(pth(t(p).d(), SAF if n == 'tongue' else INK) for n, p in SYM_FACE)


# ------------------------------------------------------------------------------------------
# Wordmark: round 1 A, lower case, ExtraBold, straight-armed y, y-f tightened, f-i opened
# ------------------------------------------------------------------------------------------
AX = {'wght': 800, 'opsz': 96, 'wdth': 100}
KERN = {2: -0.012, 3: 0.022, 4: 0.004}
WS = 100
_m = metrics('bricolage', AX, WS); CAP, XH = _m['cap'], _m['xh']
ASC, DESC = CAP * 1.12, 0.165 * WS
WORDS = {}
for key, fn in (('round', make_round_i(1.08, 0.0)), ('quote', make_quote_i(drop=0.045))):
    ds, w = word('sayfie', AX, WS, 0, 0, kern=KERN, custom={'i': fn})
    WORDS[key] = (''.join(ds), w)
WORD_D, WORD_W = WORDS['round']


def word_svg(fill, s, tx, ty, key='round'):
    return pth(tf_d(WORDS[key][0], s, tx, ty), fill)


# ------------------------------------------------------------------------------------------
# Lockups (word size 100, baseline 0). Returns (body fn, width, height).
# ------------------------------------------------------------------------------------------
def lockup(kind, scheme, key='round'):
    """kind: 'horizontal' | 'stacked'. scheme: 'light' | 'dark' (colour symbol) or a single colour (one colour)."""
    sx0, sy0, sx1, sy1 = SYM_B; sw, sh = sx1 - sx0, sy1 - sy0
    wfill = WHITE if scheme == 'dark' else (INK if scheme == 'light' else scheme)
    mono = None if scheme in ('light', 'dark') else scheme
    ww = WORDS[key][1]
    if kind == 'horizontal':
        H = ASC * 1.32 * 0.92; k = H / sh; gap = H * 0.3
        sym_cy = -ASC / 2 - 2
        top = min(sym_cy - H / 2, -ASC); bottom = max(sym_cy + H / 2, DESC)
        W, Ht = sw * k + gap + ww, bottom - top
        body = (symbol_body(k, -sx0 * k, (sym_cy - H / 2) - top - sy0 * k, mono)
                + word_svg(wfill, 1, sw * k + gap, -top, key))
        lockup.sym_h = H
    else:
        Sw = ww * 0.44; k = Sw / sw; Hs = sh * k; gap = Hs * 0.2
        W = ww; Ht = Hs + gap + ASC + DESC
        body = symbol_body(k, (ww - Sw) / 2 - sx0 * k, -sy0 * k, mono) + word_svg(wfill, 1, 0, Hs + gap + ASC, key)
        lockup.sym_h = Hs
    return body, W, Ht


# ------------------------------------------------------------------------------------------
# Files
# ------------------------------------------------------------------------------------------
if os.path.isdir(SVG): shutil.rmtree(SVG)
pre = SVG + '/sayfie-r3'
for mode, cols in APPEAR.items():
    write(f'{pre}-icon-{mode}.svg', svg_doc(1024, 1024, icon_body(mode), f'Sayfie app icon, {mode}'))
    write(f'{pre}-favicon-16-{mode}.svg', svg_doc(16, 16, favicon_body(mode), f'Sayfie favicon, 16 px master, {mode}', vb='0 0 1024 1024'))
    lp = f'{SVG}/icon-composer/sayfie-r3-icon-{mode}'
    write(f'{lp}-layer-0-background.svg', svg_doc(1024, 1024, f'<rect width="1024" height="1024" fill="{cols[0]}"/>', f'Layer 0, background, {mode}'))
    for i, ((n, p), c) in enumerate(zip(icon_parts(), cols[1:])):
        write(f'{lp}-layer-{i + 1}-{n}.svg', svg_doc(1024, 1024, pth(p.d(), c), f'Layer {i + 1}, {n}, {mode}'))
sx0, sy0, sx1, sy1 = SYM_B; k = 512 / (sy1 - sy0); SW, SH = (sx1 - sx0) * k, (sy1 - sy0) * k
write(f'{pre}-symbol.svg', svg_doc(SW, SH, symbol_body(k, -sx0 * k, -sy0 * k), 'Sayfie symbol'))
for n, c in (('ink', INK), ('white', WHITE)):
    write(f'{pre}-symbol-{n}.svg', svg_doc(SW, SH, symbol_body(k, -sx0 * k, -sy0 * k, c), f'Sayfie symbol, one colour, {n}'))
for n, c in (('ink', INK), ('white', WHITE)):
    write(f'{pre}-wordmark-{n}.svg', svg_doc(WORD_W, ASC + DESC, word_svg(c, 1, 0, ASC), f'Sayfie wordmark, {n}'))
write(f'{pre}-wordmark-alt-quote-dot-ink.svg', svg_doc(WORDS['quote'][1], ASC + DESC, word_svg(INK, 1, 0, ASC, 'quote'), 'Sayfie wordmark, alternative quote-mark i-dot (not recommended)'))
for kind in ('horizontal', 'stacked'):
    for name, scheme in (('light', 'light'), ('saffron', INK), ('dark', 'dark')):
        body, W, H = lockup(kind, scheme)
        write(f'{pre}-lockup-{kind}-{name}.svg', svg_doc(W, H, body, f'Sayfie {kind} lockup, for {name} backgrounds'))
    for name, bg, fg in (('ink-on-white', WHITE, INK), ('white-on-ink', INK, WHITE), ('ink-on-saffron', SAF, INK)):
        body, W, H = lockup(kind, fg); m = H * 0.5
        bodyb = f'<rect x="{fmt(-m)}" y="{fmt(-m)}" width="{fmt(W + 2 * m)}" height="{fmt(H + 2 * m)}" fill="{bg}"/>' + body
        write(f'{pre}-lockup-{kind}-mono-{name}.svg', svg_doc(W + 2 * m, H + 2 * m, bodyb, f'Sayfie {kind} lockup, one colour, {name.replace("-", " ")}',
                                                              vb=f'{fmt(-m)} {fmt(-m)} {fmt(W + 2 * m)} {fmt(H + 2 * m)}'))
NFILES = sum(len(f) for _, _, f in os.walk(SVG))


# ------------------------------------------------------------------------------------------
# Page helpers
# ------------------------------------------------------------------------------------------
def tile(body, size, shape='sq', vb='0 0 1024 1024', extra=''):
    rad = '50%' if shape == 'circ' else f'{size * 0.225:.1f}px'
    return (f'<div class="tile" style="width:{size}px;height:{size}px;border-radius:{rad};{extra}">'
            f'<svg width="{size}" height="{size}" viewBox="{vb}">{body}</svg></div>')


def ic(size, mode='default', shape='sq', scale=1.0):
    return tile(icon_body(mode, icon_parts(scale)), size, shape)


def fav(mode='default', size=16):
    return tile(favicon_body(mode), size)


def sym(h, mono=None):
    w = h * (sx1 - sx0) / (sy1 - sy0); k = h / (sy1 - sy0)
    return f'<svg width="{w:.1f}" height="{h}" viewBox="0 0 {w:.2f} {h}">{symbol_body(k, -sx0 * k, -sy0 * k, mono)}</svg>'


def lock(kind, scheme, h=None, w=None, key='round'):
    body, W, H = lockup(kind, scheme, key)
    if h: w = W * h / H
    else: h = H * w / W
    return f'<svg width="{w:.1f}" height="{h:.1f}" viewBox="0 0 {W:.2f} {H:.2f}">{body}</svg>'


def wordm(h, fill=INK, key='round'):
    W = WORDS[key][1]; H = ASC + DESC
    return f'<svg width="{W * h / H:.1f}" height="{h}" viewBox="0 0 {W:.2f} {H:.2f}">{word_svg(fill, 1, 0, ASC, key)}</svg>'


def face_tile(parts, size, cols=(SAF, INK, INK, SAF), shape='sq', outline=False, stretch=1.0, rot_deg=0, extra=''):
    body = f'<rect width="1024" height="1024" fill="{cols[0]}"/>' if shape == 'sq' else ''
    if shape == 'circle-only':
        body = f'<circle cx="512" cy="512" r="470" fill="{cols[0]}" stroke="{INK}" stroke-width="22"/>'
    g = ''.join(pth(p.d(), c) for (n, p), c in zip(parts, cols[1:]) if p is not None)
    tr = []
    if stretch != 1: tr.append(f'translate({512 * (1 - stretch):.1f} 0) scale({stretch} 1)')
    if rot_deg: tr.append(f'rotate({rot_deg} 512 512)')
    body += f'<g transform="{" ".join(tr)}">{g}</g>' if tr else g
    if outline: body += f'<rect x="14" y="14" width="996" height="996" rx="220" fill="none" stroke="{INK}" stroke-width="28"/>'
    rad = '0' if shape == 'circle-only' else f'{size * 0.225:.1f}px'
    bg = 'transparent' if shape == 'circle-only' else 'none'
    return f'<div class="tile" style="width:{size}px;height:{size}px;border-radius:{rad};{extra}"><svg width="{size}" height="{size}" viewBox="0 0 1024 1024">{body}</svg></div>'


def eyes_only(size, parts=None, bg=SAF, fg=INK):
    parts = parts or icon_parts()
    return tile(f'<rect width="1024" height="1024" fill="{bg}"/>' + pth(parts[0][1].d(), fg), size)


def r2_eyes_only(size):
    mk = R2Mark('r2', 12, 50, 34); x0, y0, x1, y1 = mk.bounds(); s = 9.6
    m = (s, 0, 0, s, 512 - (x0 + x1) / 2 * s, 500 - (y0 + y1) / 2 * s)
    return tile(f'<rect width="1024" height="1024" fill="{SAF}"/>' + pth(mk.eyes.transformed(m).d(), INK), size)


GRID = ('<g fill="none" stroke="#1a1300" stroke-opacity=".35" stroke-width="3">'
        '<circle cx="512" cy="512" r="410"/><circle cx="512" cy="512" r="256"/><rect x="102" y="102" width="820" height="820"/>'
        '<rect x="186" y="186" width="652" height="652"/><line x1="512" y1="0" x2="512" y2="1024"/><line x1="0" y1="512" x2="1024" y2="512"/>'
        '<line x1="0" y1="0" x2="1024" y2="1024"/><line x1="1024" y1="0" x2="0" y2="1024"/></g>')


def shelf_img(k, size=60):
    return f'<img src="presentation-assets/apps/{k}.jpg" alt="" style="width:{size}px;height:{size}px;border-radius:{size * 0.225:.1f}px;display:block">'


# ------------------------------------------------------------------------------------------
# Page
# ------------------------------------------------------------------------------------------
EXTRA = """
.page{width:1480px}
.tile{overflow:hidden;flex:none}.tile svg{display:block}
.app .tile{margin-bottom:5px}.app .tile svg{margin:0;border-radius:0}
.hero{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:40px}
.hero .card{display:flex;flex-direction:column;align-items:center;gap:18px}
.row{display:flex;gap:18px;align-items:flex-end}
.szrow{display:grid;grid-template-columns:150px 1fr;gap:20px;align-items:center;margin-top:16px}
.szp{border-radius:16px;padding:26px 30px 16px;display:flex;gap:34px;align-items:flex-end}
.szp figure,.eyes figure,.dont figure,.minis figure{text-align:center;font-size:11.5px;display:flex;flex-direction:column;align-items:center;gap:8px}
.eyes{display:grid;grid-template-columns:repeat(6,1fr);gap:16px;margin-top:24px}
.eyes .card{display:flex;flex-direction:column;align-items:center;gap:12px;padding:20px 12px}
.eyes .r{display:flex;gap:14px;align-items:flex-end;justify-content:center;min-height:30px}
.emo{font-family:'Apple Color Emoji','Segoe UI Emoji',sans-serif;line-height:1}
.ctx{display:grid;grid-template-columns:393px 1fr;gap:56px;align-items:start;margin-top:28px}
.shelf2{display:grid;grid-template-columns:repeat(4,1fr);gap:22px 14px}
.shelf2 figure{text-align:center;font-size:11.5px;color:#57534a;display:flex;flex-direction:column;align-items:center;gap:7px}
.shelf2 .ours{color:#1a1300;font-weight:700}
.tts{display:grid;grid-template-columns:420px 1fr;gap:40px;align-items:center;margin-top:24px}
.wm{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:24px}
.wm .card{display:flex;flex-direction:column;gap:18px}
.wm .panel{height:170px}
.lk{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:20px}
.lk .panel{height:230px}
.cam{background:radial-gradient(70% 90% at 35% 40%,#3b3a37 0%,#1c1b19 55%,#0f0f0e 100%)}
.cam:before,.cam:after{content:'';position:absolute;width:26px;height:26px;border:2px solid #ffffff66}
.cam:before{left:16px;bottom:16px;border-right:0;border-top:0}.cam:after{right:16px;bottom:16px;border-left:0;border-top:0}
.rec{position:absolute;right:16px;top:12px;font-size:11px;font-weight:700;letter-spacing:.1em;color:#fff;background:#ffffff22;padding:3px 9px;border-radius:20px}
.mono3 .panel{height:270px;flex-direction:column;gap:22px;padding-top:34px}
.lay{display:flex;gap:16px;align-items:flex-end;margin-top:20px}
.lay figure{text-align:center;font-size:11.5px;color:#6f6a5f;display:flex;flex-direction:column;align-items:center;gap:8px}
.sheet{background:#fffcf5;border:1px solid #e4dece;border-radius:24px;padding:48px;margin-top:28px}
.sheet h3{font-size:22px}
.sgrid{display:grid;grid-template-columns:1fr 1fr;gap:40px 56px;margin-top:28px}
.minis{display:flex;gap:30px;align-items:flex-end;margin-top:14px;flex-wrap:wrap}
.cs{position:relative;display:inline-block;margin:14px 0 0;flex:none}
.cs i{position:absolute;font-style:normal;font-size:11px;font-weight:700;color:#1a1300aa}
.cs .box{position:absolute;border:1.5px dashed #1a130080}
.pairs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px}
.pairs>div{border-radius:12px;height:118px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;position:relative}
.pairs span{font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;text-align:center;padding:0 8px}
.dont{display:grid;grid-template-columns:repeat(5,1fr);gap:18px;margin-top:14px}
.dont figure{position:relative;color:#57534a}
.dont .x{font-weight:800;color:#1a1300;font-size:12px;letter-spacing:.08em}
.strike{position:absolute;left:0;top:0;width:76px;height:76px;pointer-events:none}
"""
h = [f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Sayfie - app icon, round 3</title>'
     f'<style>{CSS}{EXTRA}</style></head><body><div class="page">']
h.append('<div class="eyebrow">Sayfie &middot; App icon and logo &middot; Round 3 &middot; 2 October 2026</div>'
         '<h1 style="margin-top:14px">The final mark</h1>'
         '<p class="lede">Round 2&rsquo;s chosen cell, refined: a 12&deg; tilt with the large mouth. The eyes are an opening quotation mark, '
         'the mouth is open and laughing with the tongue showing, and the whole face tips back with joy. Below: every check from the brief, '
         'the wordmark and lockups, then a one-page usage sheet. <b>Sayfie</b> is still a working name, pending trademark checks.</p>')

# Hero
fp = icon_parts()
grid_icon = tile(icon_body('default') + GRID, 300)
h.append('<section style="margin-top:48px"><div class="hero">'
         f'<div class="card"><span class="eyebrow" style="align-self:flex-start">App icon, default</span>{ic(300)}'
         f'<div class="row">{ic(96, "dark")}{ic(96, "tinted")}</div><p class="small muted">Dark &middot; Tinted</p></div>'
         f'<div class="card"><span class="eyebrow" style="align-self:flex-start">On the icon grid</span>{grid_icon}'
         '<p class="muted">Centred by eye, not by bounding box. A 12&deg; tilt pushes the bounding box to the left, so the face is centred on '
         'the ink&rsquo;s centre of mass horizontally, and on its height vertically, lifted 1.5% above centre (centring on mass would float it to '
         'the top, because the mouth is the heavy shape). The face sits inside the keyline circle and clear of the corners.</p></div>'
         '</div></section>')

# What changed
h.append('<section style="margin-top:56px"><div class="cols3">'
         '<div class="card"><h3>Eyes rebalanced</h3><p class="muted">The round-2 quote mark had a long, pointed tail, and as the head tilted it started '
         'to read as a flame or a drop. It is now built like a heavy typeset &ldquo;: a rounder head and a short tail that curls over and ends in a blunt '
         'tip pointing right. The tail rises only 1.2 head radii above the head. At 12&deg; it still reads as a quotation mark (check 2), so the tilt stays at 12&deg;.</p></div>'
         '<div class="card"><h3>More room at 29 pt</h3><p class="muted">The gap between the eyes and the mouth went up from 5 to 9.5 units on the 100 grid, and the '
         'mouth came down a touch, from 50 &times; 34 to 48 &times; 33. The eyes are smaller overall because the tail is shorter, so the face breathes '
         'at Settings size without losing energy.</p></div>'
         '<div class="card"><h3>Small-size masters</h3><p class="muted"><b>29 pt</b> needed no separate drawing: at @2x and @3x the quote marks, the gap and '
         'the tongue all read. <b>16 px</b> has its own master: same eyes and tilt, rounder heads, a deeper mouth, a thicker ink rim and a tongue sized to '
         'survive as two pixels, with the face larger on the tile.</p></div>'
         '</div></section>')

# Check 1
h.append('<section style="margin-top:72px"><span class="eyebrow">Check 1 &middot; At real size</span><h2 style="margin-top:8px">60, 40, 29 pt and 16 px</h2>'
         '<p class="lede">60 pt home screen, 40 pt Spotlight and notifications, 29 pt Settings, and the 16 px favicon master, in all three appearances.</p>')
for mode, bg, fg, bd, lab in (('default', '#fffcf5', '#6f6a5f', '#e4dece', 'Default'), ('dark', '#1a1a1a', '#bdb7aa', '#1a1a1a', 'Dark'),
                              ('tinted', '#2d3440', '#c9ced8', '#2d3440', 'Tinted')):
    figs = ''.join(f'<figure style="color:{fg}">{ic(s, mode)}{s} pt</figure>' for s in (60, 40, 29))
    figs += f'<figure style="color:{fg}">{fav(mode)}16 px</figure>'
    figs += f'<figure style="color:{fg};margin-left:auto">{fav(mode, 64)}16 px master, enlarged</figure>'
    h.append(f'<div class="szrow"><div class="ov-head"><b style="color:#1a1300">{lab}</b></div><div class="szp" style="background:{bg};border:1px solid {bd}">{figs}</div></div>')
h.append('<p class="small muted" style="margin-top:10px">The tinted row sits on a dark wallpaper tone. In tinted mode iOS recolours the white foreground with the user&rsquo;s tint.</p></section>')

# Check 2
h.append('<section style="margin-top:72px"><span class="eyebrow">Check 2 &middot; The eyes alone</span><h2 style="margin-top:8px">Quotation marks, not flames</h2>'
         '<p class="lede">The eyes on their own at 29 pt and 16 px, next to the flame, droplet and sweat-drop emoji at the same size. A flame has several '
         'tongues and no round head; a drop is symmetrical with a point straight up. The quote mark has a round head and a tail that curls to the right.</p><div class="eyes">')
items = [('Final eyes, 12&deg;', lambda s: eyes_only(s), True), ('Round 2 eyes, 12&deg;', r2_eyes_only, True)]
for n, f, _ in items:
    h.append(f'<div class="card"><b class="small">{n}</b>{f(120)}<div class="r"><figure>{f(29)}29 pt</figure><figure>{f(16)}16 px</figure></div></div>')
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
def classic_quote(size):
    """Georgia Bold's opening quote, outlined: the classic 66 shape, for reference only."""
    f = TTFont('/System/Library/Fonts/Supplemental/Georgia Bold.ttf'); gs = f.getGlyphSet(); g = gs[f.getBestCmap()[0x201C]]
    bp = BoundsPen(gs); g.draw(bp); x0, y0, x1, y1 = bp.bounds; k = 0.62 / (y1 - y0)
    pen = SVGPathPen(gs); g.draw(TransformPen(pen, (k, 0, 0, -k, 0.5 - (x0 + x1) / 2 * k, 0.5 + (y0 + y1) / 2 * k)))
    return f'<svg width="{size}" height="{size}" viewBox="0 0 1 1"><path fill="#1a1300" d="{pen.getCommands()}"/></svg>'
def emoji(name, size):
    return f'<img src="presentation-assets/emoji/{name}.png" alt="" style="width:{size}px;height:{size}px;display:block">'
for key, n in (('flame', 'Flame'), ('droplet', 'Droplet'), ('sweat-drops', 'Sweat drops'), (None, 'Classic quote mark, for reference')):
    f = (lambda s, k=key: emoji(k, s)) if key else classic_quote
    big = f'<div style="width:120px;height:120px;display:flex;align-items:center;justify-content:center">{f(104 if key else 120)}</div>'
    h.append(f'<div class="card"><b class="small">{n}</b>{big}<div class="r"><figure>{f(29)}29 pt</figure><figure>{f(16)}16 px</figure></div></div>')
h.append('</div><p class="muted" style="margin-top:16px">Verdict: at 12&deg; the rebalanced eyes read as quotation marks at both sizes, so the 9&ndash;10&deg; fallback was not needed. '
         'The round-2 eye is shown for comparison: its longer, pointed tail is what pulled it towards a drop.</p></section>')

# Check 3
grid = []
for k, name in HOME:
    if k == 'SAYFIE': grid.append(f'<div class="app">{ic(60)}<span>Sayfie</span></div>')
    else: grid.append(f'<div class="app"><img src="presentation-assets/apps/{k}.jpg" alt=""><span>{name}</span></div>')
dock = ''.join(f'<img src="presentation-assets/apps/{k}.jpg" alt="">' for k in DOCK)
shelf = [(k, n) for k, n in COMPETITORS] + [('shopee', 'Shopee')]
shelf_h = ''.join(f'<figure>{shelf_img(k)}{n}</figure>' for k, n in shelf) + f'<figure class="ours">{ic(60)}Sayfie</figure>'
h.append('<section style="margin-top:72px"><span class="eyebrow">Check 3 &middot; In context, 1 px = 1 pt</span><h2 style="margin-top:8px">On the home screen, beside the shelf</h2>'
         '<div class="ctx"><div><div class="phone"><div class="wall"></div><div class="status"><span>9:41</span><div class="sicons">'
         '<i style="width:17px;height:11px"></i><i style="width:15px;height:11px;border-radius:6px"></i><i style="width:25px;height:12px;border-radius:4px"></i></div></div>'
         f'<div class="island"></div><div class="hgrid">{"".join(grid)}</div><div class="search">&#9906; Search</div><div class="dock">{dock}</div></div>'
         '<p class="small muted" style="margin-top:22px;width:393px">Between Spotify and Duolingo, one row above Shopee.</p></div>'
         f'<div><div class="card"><span class="eyebrow">The round-1 shelf, at 60 pt</span><div class="shelf2" style="margin-top:18px">{shelf_h}</div></div>'
         '<p class="muted" style="margin-top:20px">The only warm yellow on the shelf. Duolingo is the only other face and it is a mascot with round eyes and a beak; '
         'Shopee is a bag on orange. Sayfie is a face without a character: quote marks for eyes, a laughing mouth, no outline and no body.</p></div></div></section>')

# Check 4
h.append('<section style="margin-top:72px"><span class="eyebrow">Check 4 &middot; Circle crop</span><h2 style="margin-top:8px">TikTok, at 96 and 32 pt</h2>'
         '<div class="tts"><div class="ios"><div class="tt"><div style="display:flex;justify-content:center">' + ic(96, shape='circ', scale=0.86) + '</div>'
         '<div class="handle">@sayfie.app</div><div class="stats"><div><b>18</b>Following</div><div><b>48.2K</b>Followers</div><div><b>1.1M</b>Likes</div></div>'
         '<div class="btns"><span style="background:#fe2c55;color:#fff">Follow</span><span style="background:#f1f1f2;color:#000">Message</span></div>'
         '<div class="bio">Say what you want to say. To the world.</div></div>'
         f'<div class="comment">{ic(32, shape="circ", scale=0.86)}<div><b>sayfie.app</b> Take 3 is the one. You sound so much calmer.</div></div></div>'
         '<p class="muted">Platforms crop the avatar to a circle, so the circle version uses the same face at 86% of its icon size. The eye tails and the '
         'mouth corners stay inside the circle with room to spare, and the whole saffron field is kept: it is a crop of the tile, never a face drawn on a circle.</p></div></section>')

# Wordmark
h.append('<section style="margin-top:72px"><span class="eyebrow">Wordmark</span><h2 style="margin-top:8px">Does the i-dot still belong?</h2>'
         '<p class="lede">Round 1 A&rsquo;s lower-case <b>sayfie</b>: ExtraBold, the straight-armed y, y-f tightened, f-i opened. In round 1 the round i-dot echoed '
         'the round eyes. The eyes are now quote marks, so here are both options.</p><div class="wm">')
for key, title, note in (('round', 'A &middot; Round dot (recommended)', 'The round dot echoes the head of the quote mark without repeating the whole mark. The face carries the quote marks; the name stays calm and reads as one word at every size.'),
                         ('quote', 'B &middot; Quote-mark dot', 'The dot becomes one quote mark, tilted like the face. Ownable up close, but at small sizes the tail reads as an accent or an apostrophe, so the name drifts towards &ldquo;sayf&iacute;e&rdquo;.')):
    h.append(f'<div class="card"><h3>{title}</h3><div class="panel" style="background:#fffcf5;border:1px solid #e4dece">{wordm(96, INK, key)}</div>'
             f'<div class="row" style="align-items:center;gap:26px">{wordm(32, INK, key)}{wordm(18, INK, key)}{lock("horizontal", "light", h=40, key=key)}</div>'
             f'<p class="muted">{note}</p></div>')
h.append('</div><p class="muted" style="margin-top:16px"><b>Recommendation: A, the round dot.</b> The quote mark is the one ownable element, and it works hardest when it appears '
         'once, in the face. In the wordmark it competes with the eyes and costs legibility. The rest of this page uses A.</p></section>')

# Lockups
h.append('<section style="margin-top:72px"><span class="eyebrow">Lockups</span><h2 style="margin-top:8px">Horizontal and stacked</h2>'
         '<p class="lede">The symbol is the face on round 1&rsquo;s tilted tile, like a sticker on a story. The face keeps its 12&deg; tilt, so the eyes are '
         'identical to the app icon. On saffron the tile turns ink and the face is cut out of it.</p>')
for kind, hh in (('horizontal', 66), ('stacked', 150)):
    h.append(f'<h3 style="margin-top:28px">{kind.capitalize()}</h3><div class="lk">'
             f'<div class="panel" style="background:#fffcf5;border:1px solid #e4dece"><span class="tag muted">On light</span>{lock(kind, "light", h=hh)}</div>'
             f'<div class="panel" style="background:{SAF}"><span class="tag" style="color:{INK}">On saffron</span>{lock(kind, INK, h=hh)}</div>'
             f'<div class="panel cam"><span class="tag" style="color:#d5d0c4">Over the camera</span><span class="rec">&#9679; REC</span>{lock(kind, "dark", h=hh)}</div></div>')
h.append('</section>')

# Check 5
def mono(bg, fg, label, lab):
    return (f'<div class="panel" style="background:{bg};{"border:1px solid #e4dece;" if bg == WHITE else ""}"><span class="tag" style="color:{lab}">{label}</span>'
            f'{lock("horizontal", fg, h=52)}<div class="row" style="align-items:center;gap:30px">{sym(64, fg)}{lock("stacked", fg, h=96)}</div></div>')
h.append('<section style="margin-top:72px"><span class="eyebrow">Check 5</span><h2 style="margin-top:8px">One-colour versions</h2><div class="mono3" style="margin-top:24px">'
         + mono(WHITE, INK, 'Ink on white', '#6f6a5f') + mono(INK, WHITE, 'White on ink', '#bdb7aa') + mono(SAF, INK, 'Ink on saffron', INK) +
         '</div><p class="small muted" style="margin-top:10px">One colour: the tile is solid, the eyes and mouth are cut out of it, and the tongue is filled back in, so the tongue survives even in one colour.</p></section>')

# Layers
lay = f'<figure><div class="tile" style="width:96px;height:96px;border-radius:16px;background:{SAF}"></div>0. background</figure>'
for i, (n, p) in enumerate(icon_parts()):
    ghost = pth(icon_parts()[1][1].d(), '#1a130026') if n == 'tongue' else ''
    lay += (f'<figure><div class="checker tile" style="width:96px;height:96px;border-radius:16px"><svg width="96" height="96" viewBox="0 0 1024 1024">'
            f'{ghost}{pth(p.d(), SAF if n == "tongue" else INK)}</svg></div>{i + 1}. {n}</figure>')
h.append('<section style="margin-top:72px"><span class="eyebrow">App icon, 1024 &times; 1024, for Icon Composer</span><h2 style="margin-top:8px">Four layers</h2>'
         f'<div class="card" style="margin-top:24px;display:flex;gap:40px;align-items:flex-end"><div class="lay">{lay}</div>'
         '<p class="small muted" style="max-width:520px">Background, eyes, mouth, tongue. The mouth layer is the whole D; the tongue sits on top in the background colour of each '
         'appearance (saffron, warm near-black, black for tinted), so Icon Composer can bring it forward in the glass. No third colour, no red, no baked gradients or shadows. '
         'Files: <code>round-3/svg/icon-composer/</code>. The tongue is shown over a faint mouth so its position is visible.</p></div></section>')

# Usage sheet
def strike():
    return '<svg class="strike" viewBox="0 0 76 76"><line x1="6" y1="70" x2="70" y2="6" stroke="#1a1300" stroke-opacity=".8" stroke-width="2.5" stroke-linecap="round"/></svg>'
face = main_face()
def parts_with(eyes=None, mouth=None, tongue=False):
    base = icon_parts()
    e = eyes if eyes is not None else base[0][1]
    return [('eyes', e), ('mouth', base[1][1]), ('tongue', base[2][1] if tongue is None or tongue else None)]
base = icon_parts()
# don't examples
_, mtx = placed(main_face(), height=0.62, lift=0.015)
def eye_centres():
    f = Face(); out = []
    for gx in (-12, 12):
        x, y = 50 + gx, 40
        c, s = math.cos(math.radians(-12)), math.sin(math.radians(-12))
        rx, ry = 50 + (x - 50) * c - (y - 55) * s, 55 + (x - 50) * s + (y - 55) * c
        out.append((mtx[0] * rx + mtx[4], mtx[3] * ry + mtx[5]))
    return out
dot_eyes = P()
for (x, y) in eye_centres(): dot_eyes = dot_eyes + P().circle(x, y, 9 * mtx[0])
flame = P()
from variants import quote66
for (x, y) in eye_centres():
    q = quote66(0, 0, r=7, tail=(3, 34)).transformed(rot(-28, 0, 0)).transformed((mtx[0], 0, 0, mtx[0], x, y + 40))
    flame = flame + q
DONTS = [
    ('Dot eyes', face_tile([('e', dot_eyes), ('m', base[1][1]), ('t', base[2][1])], 76)),
    ('Flame or drop eyes', face_tile([('e', flame), ('m', base[1][1]), ('t', base[2][1])], 76)),
    ('Tongue removed', face_tile([('e', base[0][1]), ('m', base[1][1])], 76)),
    ('Face recoloured', face_tile(base, 76, cols=(SAF, '#2f5fd0', '#2f5fd0', SAF))),
    ('Any red', face_tile(base, 76, cols=(SAF, INK, INK, '#e0453a'))),
    ('Outline added', face_tile(base, 76, outline=True)),
    ('Circle-only face', face_tile(base, 76, cols=(SAF, INK, INK, SAF), shape='circle-only')),
    ('Stretched', face_tile(base, 76, stretch=1.35)),
    ('Re-tilted', face_tile(base, 76, rot_deg=-16)),
    ('Wrong background', face_tile(base, 76, cols=('#5b7fb9', INK, INK, '#5b7fb9'))),
]
dont_h = ''.join(f'<figure>{t}{strike()}<span class="x">DON&rsquo;T</span>{n}</figure>' for n, t in DONTS)
# clear space diagrams
def cs_box(inner, w, h, pad):
    lab = f'<i style="left:{pad / 2 - 3:.0f}px;top:{pad + h / 2 - 7:.0f}px">x</i><i style="left:{pad + w / 2 - 3:.0f}px;top:{pad / 2 - 8:.0f}px">x</i>'
    return (f'<div class="cs" style="padding:{pad:.1f}px;width:{w + 2 * pad:.1f}px;height:{h + 2 * pad:.1f}px;background:#f7f4ed;border-radius:10px">'
            f'<div class="box" style="inset:0;border-radius:10px"></div>'
            f'<div class="box" style="left:{pad:.1f}px;top:{pad:.1f}px;width:{w:.1f}px;height:{h:.1f}px;border-style:solid;border-color:#1a130030"></div>{lab}{inner}</div>')
sh = 96; sw_ = sh * (sx1 - sx0) / (sy1 - sy0)
_, LW, LH = lockup('horizontal', 'light'); xh_ = lockup.sym_h * 0.25; lh = 50; lw = LW * lh / LH
_, SWk, SHk = lockup('stacked', 'light'); xs_ = lockup.sym_h * 0.25; sth = 120; stw = SWk * sth / SHk
x_sym = sh * 0.25; x_h = xh_ * lh / LH; x_s = xs_ * sth / SHk
h.append('<div class="rule"></div><section style="margin-top:72px"><span class="eyebrow">Usage sheet</span><h2 style="margin-top:8px">Using the Sayfie mark</h2>'
         '<div class="sheet"><div class="sgrid">'
         # minimum sizes
         '<div><h3>Minimum sizes</h3><p class="muted small">Below these sizes the quote marks and the tongue stop reading.</p><div class="minis">'
         f'<figure>{ic(29)}<span>App icon<br><b>29 pt</b>, system sizes only</span></figure>'
         f'<figure>{fav("default")}<span>Favicon<br><b>16 px</b>, 16 px master</span></figure>'
         f'<figure>{sym(24)}<span>Symbol<br><b>24 px</b> / 7 mm</span></figure>'
         f'<figure>{lock("horizontal", "light", h=22)}<span>Horizontal lockup<br><b>22 px</b> / 6 mm tall</span></figure>'
         f'<figure>{lock("stacked", "light", h=56)}<span>Stacked lockup<br><b>56 px</b> / 15 mm tall</span></figure></div>'
         '<p class="small muted" style="margin-top:12px">Between 16 and 23 px, always use the 16 px master (the favicon files), never the main icon scaled down.</p></div>'
         # clear space
         '<div><h3>Clear space</h3><p class="muted small">Keep a margin of <b>x</b> on every side, where x is a quarter of the symbol&rsquo;s height. '
         'Nothing else, including text, other logos and the edge of the frame, enters it.</p><div class="row" style="gap:22px;align-items:flex-start;flex-wrap:wrap">'
         + cs_box(sym(sh), sw_, sh, x_sym) + cs_box(lock('stacked', 'light', h=sth), stw, sth, x_s)
         + cs_box(lock('horizontal', 'light', h=lh), lw, lh, x_h) +
         '</div><p class="small muted" style="margin-top:10px">Dashed line: clear-space boundary. In the lockups x is a quarter of the symbol inside the lockup.</p></div>'
         # colour pairs
         '<div><h3>Allowed colour pairs</h3><p class="muted small">Saffron <code>#f0b449</code>, ink <code>#1a1300</code>, plus white and the dark-mode near-black <code>#1d1910</code>. Nothing else.</p><div class="pairs">'
         f'<div style="background:{SAF}">{ic(52)}<span style="color:{INK}">Ink face on saffron</span></div>'
         f'<div style="background:{DARK}">{ic(52, "dark")}<span style="color:#d5d0c4">Saffron face on near-black</span></div>'
         f'<div style="background:#000">{ic(52, "tinted")}<span style="color:#ccc">White on black, tinted</span></div>'
         f'<div style="background:#fffcf5;border:1px solid #e4dece">{lock("horizontal", "light", h=30)}<span style="color:#6f6a5f">Colour lockup on light</span></div>'
         f'<div class="cam" style="position:relative">{lock("horizontal", "dark", h=30)}<span style="color:#d5d0c4">Colour, white word, on dark</span></div>'
         f'<div style="background:{SAF}">{lock("horizontal", INK, h=30)}<span style="color:{INK}">Ink on saffron</span></div>'
         f'<div style="background:#fff;border:1px solid #e4dece">{lock("horizontal", INK, h=30)}<span style="color:#6f6a5f">Ink on white</span></div>'
         f'<div style="background:{INK}">{lock("horizontal", WHITE, h=30)}<span style="color:#bdb7aa">White on ink</span></div>'
         f'<div style="background:#efe7d6">{lock("horizontal", "light", h=30)}<span style="color:#6f6a5f">Colour on paper</span></div>'
         '</div></div>'
         # don'ts
         f'<div><h3>Don&rsquo;t</h3><p class="muted small">The eyes are always the quote mark, the tongue is always there, and the face is never redrawn, recoloured, '
         f'outlined, stretched or re-tilted.</p><div class="dont">{dont_h}</div></div>'
         '</div></div></section>')

# Files
h.append('<section style="margin-top:72px"><span class="eyebrow">Files</span><h2 style="margin-top:8px">What is in the folder</h2>'
         f'<p class="lede">{NFILES} hand-built vector SVGs in <code>round-3/svg/</code>, every letter outlined from the font and then edited. No raster, no image generator.</p><ul class="files">'
         '<li><code>sayfie-r3-icon-default|dark|tinted.svg</code> 1024 app icon, flattened</li>'
         '<li><code>sayfie-r3-favicon-16-default|dark|tinted.svg</code> 16 px master</li>'
         '<li><code>icon-composer/sayfie-r3-icon-&lt;appearance&gt;-layer-0..3-background|eyes|mouth|tongue.svg</code></li>'
         '<li><code>sayfie-r3-symbol.svg</code>, <code>-symbol-ink.svg</code>, <code>-symbol-white.svg</code></li>'
         '<li><code>sayfie-r3-wordmark-ink|white.svg</code>, and <code>-wordmark-alt-quote-dot-ink.svg</code> (option B, for reference)</li>'
         '<li><code>sayfie-r3-lockup-horizontal|stacked-light|saffron|dark.svg</code> transparent, for those backgrounds</li>'
         '<li><code>sayfie-r3-lockup-horizontal|stacked-mono-ink-on-white|white-on-ink|ink-on-saffron.svg</code> with background</li></ul>'
         '<p class="muted" style="margin-top:22px">Nothing has been registered or filed. Sayfie remains a working name until the trademark checks come back.</p></section>')
h.append('<footer>Competitor icons shown for comparison only and belong to their owners. Emoji shown are Apple Color Emoji, for comparison only. '
         'Typefaces: Bricolage Grotesque and Plus Jakarta Sans, SIL Open Font License.</footer></div></body></html>')
open(OUT + '/sayfie-icon-round-3.html', 'w').write(''.join(h))
print('files', NFILES)
