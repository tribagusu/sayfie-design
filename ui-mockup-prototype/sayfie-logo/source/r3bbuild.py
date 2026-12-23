"""Builds Sayfie round 3b: the +15% icon as an Icon Composer document with depth, the pop-out symbol and lockups,
the pop motion spec, and the updated usage sheet."""
import contextlib, io, json, os, shutil, subprocess, math
with contextlib.redirect_stdout(io.StringIO()):
    import r3build as R  # round 3 helpers (rebuilding round 3 is deterministic: its files come out identical)
from r3build import tile, pth, svg_doc, write, word_svg, WORDS, ASC, DESC, CSS, OUT, APPEAR, GRID, HOME, DOCK, COMPETITORS, SAF, INK, DARK, WHITE
from pathkit import P, fmt
from r3 import icon_parts, favicon_parts, max_radius, placed, small_face, SMALL_HEIGHT
from r3b import (ICON_SCALE, POP_OUT, RIM, POP_SCALE, PLATE, contained_face, pop_face, die_cut, overshoot, bounds_of)
from r3b import _grow_lift

R3B = OUT + '/round-3b'
SVG = R3B + '/svg'
ICON_DOC = R3B + '/sayfie-r3b.icon'
PREV = R3B + '/previews'
ICTOOL = '/Applications/Xcode.app/Contents/Applications/Icon Composer.app/Contents/Executables/ictool'
CAM = '#1c1b19'

# ------------------------------------------------------------------------------------------
# 1. App icon: +15% face, Icon Composer document with depth
# ------------------------------------------------------------------------------------------
IP = icon_parts(ICON_SCALE)
IPD = dict(IP)
REACH = max_radius(IP, (512, 512))
LAYER_COLS = {'eyes': ('#1a1300', '#f0b449', '#ffffff'), 'mouth': ('#1a1300', '#f0b449', '#ffffff'), 'tongue': ('#f0b449', '#1d1910', '#000000')}
BG_COLS = ('#f0b449', '#1d1910', '#000000')


def srgb(h):
    h = h.lstrip('#'); return 'srgb:' + ','.join(f'{int(h[i:i + 2], 16) / 255:.5f}' for i in (0, 2, 4)) + ',1.00000'


def spec(cols):
    d, k, t = cols
    return [{"value": {"solid": srgb(d)}}, {"appearance": "dark", "value": {"solid": srgb(k)}}, {"appearance": "tinted", "value": {"solid": srgb(t)}}]


def icon_body(mode='default', parts=None):
    cols = APPEAR[mode]; parts = parts or IP
    return f'<rect width="1024" height="1024" fill="{cols[0]}"/>' + ''.join(pth(p.d(), c) for (n, p), c in zip(parts, cols[1:]))


for d in (SVG, PREV, ICON_DOC):
    if os.path.isdir(d): shutil.rmtree(d)
os.makedirs(ICON_DOC + '/Assets')
LAYER_FILES = {n: f'sayfie-r3b-icon-layer-{n}.svg' for n in ('mouth', 'eyes', 'tongue')}
for n, f in LAYER_FILES.items():
    open(f'{ICON_DOC}/Assets/{f}', 'w').write(svg_doc(1024, 1024, pth(IPD[n].d(), LAYER_COLS[n][0]), f'Sayfie icon layer, {n}'))
lay = lambda n: {"image-name": LAYER_FILES[n], "name": n.capitalize(), "fill-specializations": spec(LAYER_COLS[n])}
group = lambda name, layers: {"name": name, "layers": layers, "shadow": {"kind": "neutral", "opacity": 0.5},
                              "translucency": {"enabled": False, "value": 0.5}, "specular": True}
ICON_JSON = {
    "fill": {"solid": srgb(BG_COLS[0])},
    "fill-specializations": spec(BG_COLS),
    # Front to back. Icon Composer lifts each group above the one after it and adds the glass, shadow and specular light.
    "groups": [group("Eyes and tongue (top)", [lay('eyes'), lay('tongue')]), group("Mouth (raised)", [lay('mouth')])],
    "supported-platforms": {"circles": ["watchOS"], "squares": "shared"},
}
json.dump(ICON_JSON, open(ICON_DOC + '/icon.json', 'w'), indent=2)

RENDITIONS = [('Default', 'Default'), ('Dark', 'Dark'), ('TintedLight', 'Tinted, light'), ('TintedDark', 'Tinted, dark')]


def ictool(rendition, w, scale, out):
    subprocess.run([ICTOOL, ICON_DOC, '--export-image', '--output-file', out, '--platform', 'iOS', '--rendition', rendition,
                    '--width', str(w), '--height', str(w), '--scale', str(scale)], check=True, capture_output=True)


os.makedirs(PREV)
for r, _ in RENDITIONS:
    ictool(r, 1024, 1, f'{PREV}/sayfie-r3b-icon-preview-{r.lower()}-1024.png')
    for pt in (60, 40, 29):
        ictool(r, pt, 3, f'{PREV}/sayfie-r3b-icon-preview-{r.lower()}-{pt}pt@3x.png')

# flat SVG icons and per-appearance layer files, for places that do not use the .icon document
for mode, cols in APPEAR.items():
    write(f'{SVG}/sayfie-r3b-icon-{mode}.svg', svg_doc(1024, 1024, icon_body(mode), f'Sayfie app icon, face +15%, {mode}, flat'))
    lp = f'{SVG}/icon-composer/sayfie-r3b-icon-{mode}'
    write(f'{lp}-layer-0-background.svg', svg_doc(1024, 1024, f'<rect width="1024" height="1024" fill="{cols[0]}"/>', f'Layer 0, background, {mode}'))
    for i, ((n, p), c) in enumerate(zip(IP, cols[1:])):
        write(f'{lp}-layer-{i + 1}-{n}.svg', svg_doc(1024, 1024, pth(p.d(), c), f'Layer {i + 1}, {n}, {mode}'))

# 16 px: does the +15% face fit the small master? (it does not: keep the master's own scale)
FAV_KEEP = favicon_parts()
FAV_BIG = placed(small_face(), height=min(SMALL_HEIGHT * ICON_SCALE, 0.98), lift=0.0)[0]
FAV_BIG_REACH = max(max(abs(x - 512), abs(y - 512)) for _, p in FAV_BIG for x, y in [(b[0], b[1]) for b in [p.bounds()]] + [(p.bounds()[2], p.bounds()[3])])

# ------------------------------------------------------------------------------------------
# 2. Symbol and lockups: the pop-out sticker
# ------------------------------------------------------------------------------------------
POP_PARTS, POP_LIFT = pop_face()
POP_TILE = die_cut(POP_PARTS)
CONT_PARTS = contained_face()


def sym_body(kind='pop', s=1.0, tx=0.0, ty=0.0, mono=None):
    tileP, parts = {'pop': (POP_TILE, POP_PARTS), 'contained': (PLATE, CONT_PARTS), 'bare': (PLATE, POP_PARTS)}[kind]
    t = lambda p: p.transformed((s, 0, 0, s, tx, ty))
    if mono:  # the die-cut tile, with the eyes and mouth cut out and the tongue filled back in
        q = tileP
        for _, p in parts: q = q + p
        return pth(t(q).d(), mono, True)
    return pth(t(tileP).d(), SAF) + ''.join(pth(t(p).d(), SAF if n == 'tongue' else INK) for n, p in parts)


def sym_bounds(kind='pop'):
    tileP, parts = {'pop': (POP_TILE, POP_PARTS), 'contained': (PLATE, CONT_PARTS), 'bare': (PLATE, POP_PARTS)}[kind]
    return bounds_of([tileP] + [p for _, p in parts])


PB = PLATE.bounds()  # the tile itself: lockups are aligned on the tile, the tips are allowed to rise above it


def lockup(kind, scheme, sym='pop'):
    """Returns (svg body, width, height, tile height in lockup units, outermost top above the tile)."""
    sx0, sy0, sx1, sy1 = PB; sw, sh = sx1 - sx0, sy1 - sy0
    ox0, oy0, ox1, oy1 = sym_bounds(sym)
    wfill = WHITE if scheme == 'dark' else (INK if scheme == 'light' else scheme)
    mono = None if scheme in ('light', 'dark') else scheme
    ww = WORDS['round'][1]
    if kind == 'horizontal':
        H = ASC * 1.32 * 0.92; k = H / sh; gap = H * 0.3
        tile_top = -ASC / 2 - 2 - H / 2
        art_top = tile_top + (oy0 - sy0) * k
        top = min(art_top, -ASC); bottom = max(tile_top + H, DESC)
        W, Ht = sw * k + gap + ww, bottom - top
        body = sym_body(sym, k, -sx0 * k, tile_top - top - sy0 * k, mono) + word_svg(wfill, 1, sw * k + gap, -top)
        return body, W, Ht, H, (tile_top - art_top)
    Sw = ww * 0.44; k = Sw / sw; Hs = sh * k; gap = Hs * 0.2
    rise = (sy0 - oy0) * k
    W = ww; Ht = rise + Hs + gap + ASC + DESC
    body = sym_body(sym, k, (ww - Sw) / 2 - sx0 * k, rise - sy0 * k, mono) + word_svg(wfill, 1, 0, rise + Hs + gap + ASC)
    return body, W, Ht, Hs, rise


ox0, oy0, ox1, oy1 = sym_bounds('pop'); k = 512 / (oy1 - oy0); SW, SH = (ox1 - ox0) * k, (oy1 - oy0) * k
write(f'{SVG}/sayfie-r3b-symbol.svg', svg_doc(SW, SH, sym_body('pop', k, -ox0 * k, -oy0 * k), 'Sayfie symbol, pop-out'))
for n, c in (('ink', INK), ('white', WHITE)):
    write(f'{SVG}/sayfie-r3b-symbol-{n}.svg', svg_doc(SW, SH, sym_body('pop', k, -ox0 * k, -oy0 * k, c), f'Sayfie symbol, pop-out, one colour, {n}'))
for kind in ('horizontal', 'stacked'):
    for name, scheme in (('light', 'light'), ('saffron', INK), ('dark', 'dark')):
        body, W, H, _, _ = lockup(kind, scheme)
        write(f'{SVG}/sayfie-r3b-lockup-{kind}-{name}.svg', svg_doc(W, H, body, f'Sayfie {kind} lockup, pop-out symbol, for {name} backgrounds'))
    for name, bg, fg in (('ink-on-white', WHITE, INK), ('white-on-ink', INK, WHITE), ('ink-on-saffron', SAF, INK)):
        body, W, H, _, _ = lockup(kind, fg); m = H * 0.5
        bb = f'<rect x="{fmt(-m)}" y="{fmt(-m)}" width="{fmt(W + 2 * m)}" height="{fmt(H + 2 * m)}" fill="{bg}"/>' + body
        write(f'{SVG}/sayfie-r3b-lockup-{kind}-mono-{name}.svg', svg_doc(W + 2 * m, H + 2 * m, bb, f'Sayfie {kind} lockup, pop-out, one colour, {name.replace("-", " ")}',
                                                                        vb=f'{fmt(-m)} {fmt(-m)} {fmt(W + 2 * m)} {fmt(H + 2 * m)}'))

# ------------------------------------------------------------------------------------------
# 3. Motion: the pop
# ------------------------------------------------------------------------------------------
def bezier(x1, y1, x2, y2):
    def f(x):
        lo, hi = 0.0, 1.0
        for _ in range(60):
            u = (lo + hi) / 2; bx = 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u * u * x2 + u ** 3
            if bx < x: lo = u
            else: hi = u
        u = (lo + hi) / 2
        return 3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u * u * y2 + u ** 3
    return f


UP = (0.22, 1.0, 0.36, 1.0)      # 0 -> 108%: fast start, long soft arrival
SETTLE = (0.45, 0.0, 0.55, 1.0)  # 108% -> 100%: gentle ease in-out
T_UP, T_SETTLE, PEAK = 280, 200, 1.08
STAGGER = [('Tile', 0), ('Mouth', 40), ('Eyes and tongue', 80)]
FADE_IN = 120
TOTAL = T_UP + T_SETTLE + STAGGER[-1][1]
_up, _settle = bezier(*UP), bezier(*SETTLE)


def pop_scale(t):
    if t <= 0: return 0.0
    if t < T_UP: return PEAK * _up(t / T_UP)
    if t < T_UP + T_SETTLE: return PEAK + (1 - PEAK) * _settle((t - T_UP) / T_SETTLE)
    return 1.0


def pop_opacity(t): return max(0.0, min(1.0, t / FADE_IN))


FRAMES = [0, 60, 120, 200, 280, 360, 440, 560]


def frame_svg(t, size=120, reduced=False):
    """One key pose: each layer scales about the tile's centre, with the stagger above. Reduced motion: opacity only."""
    cx, cy = (PB[0] + PB[2]) / 2, (PB[1] + PB[3]) / 2
    ox0, oy0, ox1, oy1 = sym_bounds('pop'); pad = 8
    vb = f'{ox0 - pad:.1f} {oy0 - pad:.1f} {ox1 - ox0 + 2 * pad:.1f} {oy1 - oy0 + 2 * pad:.1f}'
    groups = [('Tile', [(POP_TILE, SAF)]), ('Mouth', [(dict(POP_PARTS)['mouth'], INK)]),
              ('Eyes and tongue', [(dict(POP_PARTS)['eyes'], INK), (dict(POP_PARTS)['tongue'], SAF)])]
    out = ''
    for (name, shapes), (_, delay) in zip(groups, STAGGER):
        if reduced:
            s, o = 1.0, max(0.0, min(1.0, _fade(t)))
        else:
            s, o = pop_scale(t - delay), pop_opacity(t - delay)
        if s <= 0.001 or o <= 0.001: continue
        m = (s, 0, 0, s, cx * (1 - s), cy * (1 - s))
        out += f'<g opacity="{o:.2f}">' + ''.join(pth(p.transformed(m).d(), c) for p, c in shapes) + '</g>'
    return f'<svg width="{size}" height="{size}" viewBox="{vb}">{out}</svg>'


FADE = (0.0, 0.0, 0.58, 1.0); T_FADE = 200; _fadef = bezier(*FADE)
def _fade(t): return 0.0 if t <= 0 else (1.0 if t >= T_FADE else _fadef(t / T_FADE))


def curve_svg(w=560, h=200):
    pts = [(t, pop_scale(t)) for t in range(0, TOTAL - STAGGER[-1][1] + 41, 4)]
    X = lambda t: 40 + t / (T_UP + T_SETTLE + 40) * (w - 60); Y = lambda s: h - 30 - s / 1.15 * (h - 60)
    d = 'M' + 'L'.join(f'{X(t):.1f} {Y(s):.1f}' for t, s in pts)
    g = ''.join(f'<line x1="40" x2="{w - 20}" y1="{Y(v):.1f}" y2="{Y(v):.1f}" stroke="#1a1300" stroke-opacity="{.35 if v == 1 else .12}" stroke-dasharray="{"" if v == 1 else "3 4"}"/>'
                f'<text x="34" y="{Y(v) + 4:.1f}" font-size="11" text-anchor="end" fill="#6f6a5f">{int(v * 100)}%</text>' for v in (0, 0.5, 1.0))
    g += f'<text x="{X(T_UP) + 8:.1f}" y="{Y(PEAK) - 8:.1f}" font-size="11" font-weight="700" fill="#1a1300">{int(PEAK * 100)}% at {T_UP} ms</text>'
    g += ''.join(f'<line x1="{X(t):.1f}" x2="{X(t):.1f}" y1="{h - 30}" y2="{h - 24}" stroke="#6f6a5f"/><text x="{X(t):.1f}" y="{h - 10}" font-size="11" text-anchor="middle" fill="#6f6a5f">{t}</text>'
             for t in (0, 120, T_UP, T_UP + T_SETTLE))
    g += f'<circle cx="{X(T_UP):.1f}" cy="{Y(PEAK):.1f}" r="4" fill="#1a1300"/>'
    return f'<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}">{g}<path d="{d}" fill="none" stroke="#1a1300" stroke-width="2.5"/></svg>'


MOTION_MD = f"""# Sayfie pop: motion spec (round 3b)

For later implementation. No code here, only values.

## Where it is used
1. The moment a user is offered to share a take (the share sheet or the "Share this take" card appears).
2. The outro of exported videos.

It plays once per appearance. Never loops, never repeats on scroll, never plays on the app icon.

## Pop (enter)
| | Value |
|---|---|
| Scale | 0% -> {int(PEAK * 100)}% -> 100% |
| Phase 1 | 0-{T_UP} ms, scale 0 -> {PEAK:.2f}, cubic-bezier{UP} |
| Phase 2 | {T_UP}-{T_UP + T_SETTLE} ms, scale {PEAK:.2f} -> 1.00, cubic-bezier{SETTLE} |
| Opacity | 0 -> 1 over the first {FADE_IN} ms of each layer, linear |
| Origin | the centre of the tile (not of the eye tips) |
| Layer stagger | tile 0 ms, mouth +40 ms, eyes and tongue +80 ms (same curves; they echo the icon's depth order) |
| Total | {TOTAL} ms |
| Spring equivalent (in app) | SwiftUI `.spring(response: 0.42, dampingFraction: 0.63)`; Compose `spring(dampingRatio = 0.63f, stiffness = 224f)`. Both overshoot about 8%. |

The tilt never animates. Only scale and opacity change.

## Video outro (30 fps; double every frame number at 60 fps)
| Frames | What happens |
|---|---|
| f0-f8 | Saffron #f0b449 card fades in over the last frame of the take, 267 ms, ease-out cubic-bezier(0, 0, 0.58, 1) |
| f6-f23 | Symbol pops, centred, tile height 28% of the frame height ({TOTAL} ms = 17 frames) |
| f20-f29 | Wordmark fades in and rises 2% of frame height, 300 ms, cubic-bezier(0.22, 1, 0.36, 1) |
| f29-f60 | Hold. Outro total 2.0 s |

## Reduced motion (iOS Reduce Motion, Android "Remove animations", prefers-reduced-motion)
- No scale, no stagger. Opacity 0 -> 1 over {T_FADE} ms, cubic-bezier{FADE}.
- Video outro: the card and the lockup cross-fade in over 300 ms, then hold.

## Don't
- Overshoot past 110%, bounce more than once, loop, or wobble.
- Rotate or re-tilt the face during the motion.
- Scale about the eye tips or any point other than the tile's centre.
"""
# Round 3c: exported user videos never carry the app's name or logo (product rule SHR-3), so this spec, which had a
# video outro, is superseded. The file is kept only as a pointer so nobody implements the outro from it.
open(R3B + '/sayfie-r3b-motion-pop.md', 'w').write(
    '# Superseded\n\nThis round 3b motion spec included a video outro for exported user videos. That is not allowed: exported user '
    'videos never carry the app\'s name or logo, on any plan (product rule SHR-3).\n\nUse `round-3c/sayfie-r3c-motion-pop.md` instead.\n')
NFILES = sum(len(f) for _, _, f in os.walk(SVG))
