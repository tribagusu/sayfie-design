"""Builds every Sayfie round-1 asset: SVG marks, icon layers, one-colour versions and the presentation page."""
import os, shutil, math, html
from pathkit import P, mat, mul, fmt
from marks import a_eyes, a_mouth, a_plate, a_symbol_features, b_head, b_body, c_s, c_s_word, c_tile
from words import word, make_round_i, make_custom_s, metrics

OUT = '/Users/tama/.pencil/documents/2cc0fee0-5c75-4d2a-a862-1a2bc6efc855/sayfie-logo'
SAF, INK, WHITE, DARK, PAGE, MONO_BG = '#f0b449', '#1a1300', '#ffffff', '#1d1910', '#f7f4ed', '#141414'

def tf(p, s, tx, ty): return p.transformed((s, 0, 0, s, tx, ty))
def bounds(ps):
    bs = [p.bounds() for p in ps]
    return min(b[0] for b in bs), min(b[1] for b in bs), max(b[2] for b in bs), max(b[3] for b in bs)
def join(ps):
    q = P()
    for p in ps: q = q + p
    return q

# --------------------------------------------------------------------------------------------
# Direction definitions
# --------------------------------------------------------------------------------------------
class Direction:
    pass

def build_a():
    d = Direction(); d.key = 'a'; d.name = 'Quote face'
    eyes, mouth = a_symbol_features(0.96)
    plate = a_plate()
    d.symbol = [(plate, 'plate'), (join([eyes, mouth]), 'ink')]
    d.symbol_mono = join([plate, eyes, mouth])  # evenodd: features knock out of the plate
    d.mono_evenodd = True
    # icon: the tile itself is the face, so only the features go on it
    fe, fm = a_eyes(), a_mouth()
    x0, y0, x1, y1 = bounds([fe, fm]); s = 1024 * 0.64 / (y1 - y0)
    tx = 512 - (x0 + x1) / 2 * s; ty = 512 - (y0 + y1) / 2 * s + 6
    d.icon_layers = [('eyes', tf(fe, s, tx, ty)), ('mouth', tf(fm, s, tx, ty))]
    s2 = s * 0.86; tx2 = 512 - (x0 + x1) / 2 * s2; ty2 = 512 - (y0 + y1) / 2 * s2 + 6
    d.avatar_layers = [tf(fe, s2, tx2, ty2), tf(fm, s2, tx2, ty2)]
    d.word_text = 'sayfie'; d.ax = {'wght': 800, 'opsz': 96, 'wdth': 100}
    d.word_custom = {'i': make_round_i(1.08, 0.0)}
    d.kern = {2: -0.012, 3: 0.022, 4: 0.004}
    d.lock_h = 0.92; d.lock_align = 'center'
    return d

def build_b():
    d = Direction(); d.key = 'b'; d.name = 'Hand up'
    d.symbol = [(join([b_head(), b_body(90)]), 'ink')]
    d.symbol_mono = d.symbol[0][0]; d.mono_evenodd = False
    head = b_head()
    x0, _, x1, _ = bounds([head, b_body(90)]); top = b_body(90).bounds()[1]
    s = 10.2; tx = 512 - (x0 + x1) / 2 * s; ty = 1024 * 0.15 - top * s
    body = b_body((1032 - ty) / s)
    d.icon_layers = [('body', tf(body, s, tx, ty)), ('head', tf(head, s, tx, ty))]
    s2 = 8.6; tx2 = 512 - (x0 + x1) / 2 * s2; ty2 = 1024 * 0.2 - top * s2
    d.avatar_layers = [tf(b_body((1032 - ty2) / s2), s2, tx2, ty2), tf(head, s2, tx2, ty2)]
    d.word_text = 'Sayfie'; d.ax = {'wght': 700, 'opsz': 96, 'wdth': 100}
    d.word_custom = {'i': make_round_i(1.3, 0.035)}
    d.kern = {0: -0.01, 2: -0.012, 3: 0.03, 4: 0.006}
    d.lock_h = 1.0; d.lock_align = 'baseline'
    return d

def build_c():
    d = Direction(); d.key = 'c'; d.name = 'Opening S'
    d.symbol = [(c_s(), 'ink')]
    d.symbol_mono = c_s(); d.mono_evenodd = False
    sp = c_s(); x0, y0, x1, y1 = sp.bounds(); s = 1024 * 0.6 / (y1 - y0)
    d.icon_layers = [('s', tf(sp, s, 512 - (x0 + x1) / 2 * s, 512 - (y0 + y1) / 2 * s))]
    s2 = s * 0.92
    d.avatar_layers = [tf(sp, s2, 512 - (x0 + x1) / 2 * s2, 512 - (y0 + y1) / 2 * s2)]
    d.word_text = 'Sayfie'; d.ax = {'wght': 800, 'opsz': 48, 'wdth': 92}
    d.word_custom = {'S': make_custom_s(c_s_word(), sx=1.1)}
    sx0, sy0, sx1, sy1 = sp.bounds(); ks = 62 / (sy1 - sy0)
    inner = tf(sp, ks, 50 - (sx0 + sx1) / 2 * ks, 50 - (sy0 + sy1) / 2 * ks)
    d.lock_parts = [(c_tile(), 'plate'), (inner, 'ink')]
    d.lock_mono = join([c_tile(), inner])
    d.kern = {0: -0.004, 2: -0.012, 3: 0.022, 4: 0.004}
    d.lock_h = 0.84; d.lock_align = 'center'
    return d

DIRS = [build_a(), build_b(), build_c()]

# --------------------------------------------------------------------------------------------
# Geometry for wordmarks and lockups (all at wordmark size 100)
# --------------------------------------------------------------------------------------------
WS = 100
for d in DIRS:
    ds, w = word(d.word_text, d.ax, WS, 0, 0, kern=d.kern, custom=d.word_custom)
    d.word_d = ''.join(ds); d.word_w = w
    m = metrics('bricolage', d.ax, WS); d.cap, d.xh = m['cap'], m['xh']
    d.asc = d.cap * 1.12
    d.desc = 0.165 * WS

def symbol_bounds(d):
    return bounds([p for p, _ in d.symbol])

def svg_doc(w, h, body, title, vb=None):
    vb = vb or f'0 0 {fmt(w)} {fmt(h)}'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{fmt(w)}" height="{fmt(h)}">'
            f'<title>{html.escape(title)}</title>{body}</svg>\n')

def pth(d, fill, evenodd=False):
    rule = ' fill-rule="evenodd"' if evenodd else ''
    return f'<path fill="{fill}"{rule} d="{d}"/>'

def symbol_body(d, scheme, s=1.0, tx=0.0, ty=0.0, lock=False):
    """scheme: 'colour' | 'colour-dark' | a single fill colour for one-colour use."""
    parts = getattr(d, 'lock_parts', None) if lock else None
    parts = parts or d.symbol
    if scheme in ('colour', 'colour-dark'):
        out = []
        for p, role in parts:
            if scheme == 'colour': fill = SAF if role == 'plate' else INK
            else: fill = SAF if (role == 'plate' or len(parts) == 1) else INK
            out.append(pth(tf(p, s, tx, ty).d(), fill))
        return ''.join(out)
    mono = getattr(d, 'lock_mono', None) if (lock and parts is not d.symbol) else None
    if mono is not None: return pth(tf(mono, s, tx, ty).d(), scheme, True)
    return pth(tf(d.symbol_mono, s, tx, ty).d(), scheme, d.mono_evenodd)

def lockup_geometry(d):
    """Returns (symbol scale, symbol tx, ty, word tx, word baseline, total w, total h)."""
    sx0, sy0, sx1, sy1 = bounds([p for p, _ in getattr(d, 'lock_parts', None) or d.symbol])
    target_h = d.asc * 1.32 * d.lock_h
    k = target_h / (sy1 - sy0)
    gap = target_h * 0.3
    if d.lock_align == 'baseline':
        base = 0.0; sym_bottom = base + 0.0
        ty = sym_bottom - sy1 * k
    else:
        base = 0.0; mid = base - d.asc / 2 - 2
        ty = mid - (sy0 + sy1) / 2 * k
    tx = -sx0 * k
    word_x = (sx1 - sx0) * k + gap
    top = min(ty + sy0 * k, base - d.asc); bottom = max(ty + sy1 * k, base + d.desc)
    pad = 0
    W = word_x + d.word_w; H = bottom - top
    return k, tx, ty - top, word_x, base - top, W, H

# --------------------------------------------------------------------------------------------
# File writers
# --------------------------------------------------------------------------------------------
def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w').write(text)

def word_svg(d, fill, x=0, base=0):
    return pth(P_translate(d.word_d, x, base), fill)

def P_translate(dstr, x, y):
    """Translate an absolute-coordinate path string (our paths only use absolute M/L/C/Q/H/V/Z)."""
    import re
    toks = re.findall(r'[MLCQHVZ]|-?\d*\.?\d+(?:e-?\d+)?', dstr)
    out = []; cmd = None; i = 0; nums = []
    def flush():
        if cmd is None: return
        if cmd in 'MLCQ':
            vals = [float(v) + (x if j % 2 == 0 else y) for j, v in enumerate(nums)]
        elif cmd == 'H': vals = [float(v) + x for v in nums]
        elif cmd == 'V': vals = [float(v) + y for v in nums]
        else: vals = []
        out.append(cmd + ' '.join(fmt(v) for v in vals))
    for t in toks:
        if t in 'MLCQHVZ':
            flush(); cmd = t; nums = []
        else: nums.append(t)
    flush()
    return ''.join(out)

ICON_COLOURS = {'default': (SAF, INK, INK), 'dark': (DARK, SAF, SAF), 'tinted': ('#000000', '#ffffff', '#d9d9d9')}

def icon_svg(d, mode, layers=None):
    bg, fg1, fg2 = ICON_COLOURS[mode]
    layers = layers if layers is not None else [p for _, p in d.icon_layers]
    body = f'<rect width="1024" height="1024" fill="{bg}"/>'
    for i, p in enumerate(layers):
        body += pth(p.d(), fg1 if i == 0 else fg2)
    return body

def files_for(d):
    base = f'{OUT}/svg/{d.key}/sayfie-{d.key}'
    sx0, sy0, sx1, sy1 = symbol_bounds(d)
    pad = 0
    k = 512 / max(sx1 - sx0, sy1 - sy0)
    W, H = (sx1 - sx0) * k, (sy1 - sy0) * k
    write(base + '-symbol.svg', svg_doc(W, H, symbol_body(d, 'colour', k, -sx0 * k, -sy0 * k), f'Sayfie {d.name} symbol'))
    write(base + '-symbol-ink.svg', svg_doc(W, H, symbol_body(d, INK, k, -sx0 * k, -sy0 * k), f'Sayfie {d.name} symbol, ink'))
    # wordmark
    top = -d.asc; Hh = d.asc + d.desc
    write(base + '-wordmark.svg', svg_doc(d.word_w, Hh, pth(P_translate(d.word_d, 0, d.asc), INK), f'Sayfie {d.name} wordmark'))
    # lockup
    k2, tx, ty, wx, wb, LW, LH = lockup_geometry(d)
    body = symbol_body(d, 'colour', k2, tx, ty, lock=True) + pth(P_translate(d.word_d, wx, wb), INK)
    write(base + '-lockup-horizontal.svg', svg_doc(LW, LH, body, f'Sayfie {d.name} horizontal lockup'))
    # one-colour lockups on their grounds
    for name, bg, fg in (('ink-on-white', WHITE, INK), ('white-on-ink', INK, WHITE), ('ink-on-saffron', SAF, INK)):
        m = LH * 0.6
        body = f'<rect x="{fmt(-m)}" y="{fmt(-m)}" width="{fmt(LW + 2 * m)}" height="{fmt(LH + 2 * m)}" fill="{bg}"/>'
        body += symbol_body(d, fg, k2, tx, ty, lock=True) + pth(P_translate(d.word_d, wx, wb), fg)
        write(f'{base}-mono-{name}.svg', svg_doc(LW + 2 * m, LH + 2 * m, body, f'Sayfie {d.name} lockup, {name.replace("-", " ")}',
                                                  vb=f'{fmt(-m)} {fmt(-m)} {fmt(LW + 2 * m)} {fmt(LH + 2 * m)}'))
    # app icon composites
    for mode in ICON_COLOURS:
        write(f'{base}-icon-{mode}.svg', svg_doc(1024, 1024, icon_svg(d, mode), f'Sayfie {d.name} app icon, {mode}'))
    # Icon Composer layers
    for mode, (bg, fg1, fg2) in ICON_COLOURS.items():
        pre = f'{OUT}/svg/{d.key}/icon-composer/sayfie-{d.key}-icon-{mode}'
        write(f'{pre}-layer-0-background.svg', svg_doc(1024, 1024, f'<rect width="1024" height="1024" fill="{bg}"/>', f'Background layer, {mode}'))
        for i, (lname, p) in enumerate(d.icon_layers):
            write(f'{pre}-layer-{i + 1}-{lname}.svg', svg_doc(1024, 1024, pth(p.d(), fg1 if i == 0 else fg2), f'Foreground layer {i + 1} ({lname}), {mode}'))

if os.path.isdir(OUT + '/svg'): shutil.rmtree(OUT + '/svg')
for d in DIRS: files_for(d)

# --------------------------------------------------------------------------------------------
# Presentation page
# --------------------------------------------------------------------------------------------
import presentation
presentation.render(DIRS, globals())
print('built', sum(len(f) for _, _, f in os.walk(OUT + '/svg')), 'svg files')
import board
board.render_board(DIRS, globals())
