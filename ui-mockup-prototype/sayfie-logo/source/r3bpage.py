"""Renders sayfie-icon-round-3b.html: depth, pop-out, motion, and the updated usage sheet."""
from r3bbuild import *
from r3bbuild import _fade, _grow_lift
from r3build import ic as r3_ic, fav as r3_fav, shelf_img, face_tile, eyes_only

PV = 'round-3b/previews'
KEYLINE = '<circle cx="512" cy="512" r="410" fill="none" stroke="#1a1300" stroke-width="6"/>'


def prev(r, size, pt=None):
    src = f'{PV}/sayfie-r3b-icon-preview-{r.lower()}-{pt}pt@3x.png' if pt else f'{PV}/sayfie-r3b-icon-preview-{r.lower()}-1024.png'
    return f'<img src="{src}" alt="" style="width:{size}px;height:{size}px;display:block">'


def flat(size, mode='default', parts=None, extra=''):
    return tile(icon_body(mode, parts), size)


def fav16(parts, mode='default', size=16):
    cols = APPEAR[mode]
    b = f'<rect width="1024" height="1024" fill="{cols[0]}"/>' + ''.join(pth(p.d(), c) for (n, p), c in zip(parts, cols[1:]))
    return tile(b, size)


def sym(h, kind='pop', mono=None):
    x0, y0, x1, y1 = sym_bounds(kind); k = h / (PB[3] - PB[1])  # h is the tile height
    w, hh = (x1 - x0) * k, (y1 - y0) * k
    return f'<svg width="{w:.1f}" height="{hh:.1f}" viewBox="0 0 {w:.2f} {hh:.2f}">{sym_body(kind, k, -x0 * k, -y0 * k, mono)}</svg>'


def lock(kind, scheme, h, sym_kind='pop'):
    body, W, H, _, _ = lockup(kind, scheme, sym_kind)
    return f'<svg width="{W * h / H:.1f}" height="{h:.1f}" viewBox="0 0 {W:.2f} {H:.2f}">{body}</svg>'


def stack_diagram(w=560, h=470):
    """Exploded view of the icon's layers, front to back, as Icon Composer stacks them."""
    iso = lambda ty: f'matrix(0.24 0.12 -0.24 0.12 {w / 2 - 70:.0f} {ty:.0f})'
    sq = 'M224 0H800C924 0 1024 100 1024 224V800C1024 924 924 1024 800 1024H224C100 1024 0 924 0 800V224C0 100 100 0 224 0Z'
    out = ''
    planes = [(200, [(sq, SAF, None)], '0 &middot; Background, flat'),
              (110, [(sq, 'none', '#1a130055'), (IPD['mouth'].d(), INK, None)], '1 &middot; Mouth, raised'),
              (20, [(sq, 'none', '#1a130055'), (IPD['eyes'].d(), INK, None), (IPD['tongue'].d(), SAF, None)], '2 &middot; Eyes and tongue, top')]
    for ty, shapes, label in planes:
        g = ''.join(f'<path d="{d}" fill="{f}"' + (f' stroke="{s}" stroke-width="10" stroke-dasharray="40 30"' if s else '') + '/>' for d, f, s in shapes)
        out += f'<g transform="{iso(ty)}">{g}</g>'
        out += f'<line x1="{w / 2 + 160:.0f}" x2="{w - 160:.0f}" y1="{ty + 123:.0f}" y2="{ty + 123:.0f}" stroke="#1a130055"/><text x="{w - 4}" y="{ty + 127:.0f}" font-size="13" font-weight="700" text-anchor="end" fill="#1a1300">{label}</text>'
    return f'<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}">{out}</svg>'


EXTRA = """
.page{width:1480px}.tile{overflow:hidden;flex:none}.tile svg{display:block}
.row{display:flex;gap:18px;align-items:flex-end}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:24px}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:20px}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:24px}
.card figure,.szp figure,.strip figure,.minis figure{text-align:center;font-size:11.5px;display:flex;flex-direction:column;align-items:center;gap:8px;margin:0}
.szrow{display:grid;grid-template-columns:150px 1fr;gap:20px;align-items:center;margin-top:14px}
.szp{border-radius:16px;padding:24px 30px 14px;display:flex;gap:34px;align-items:flex-end}
.lk .panel{height:240px}
.cam{background:radial-gradient(70% 90% at 35% 40%,#3b3a37 0%,#1c1b19 55%,#0f0f0e 100%)}
.rec{position:absolute;right:16px;top:12px;font-size:11px;font-weight:700;letter-spacing:.1em;color:#fff;background:#ffffff22;padding:3px 9px;border-radius:20px}
.cmp .panel{height:250px;gap:30px}
.strip{display:grid;grid-template-columns:repeat(8,1fr);gap:10px;margin-top:16px}
.strip figure{background:#fffcf5;border:1px solid #e4dece;border-radius:14px;padding:12px 4px 10px}
.strip b{font-size:12px;color:#1a1300}
table.spec{border-collapse:collapse;width:100%;font-size:13.5px;margin-top:6px}
table.spec td{border-top:1px solid #e4dece;padding:9px 10px;vertical-align:top}
table.spec td:first-child{font-weight:700;color:#1a1300;width:190px}
.tl{position:relative;height:74px;background:#f7f4ed;border-radius:12px;margin-top:12px}
.tl span{position:absolute;height:22px;border-radius:6px;font-size:11px;font-weight:700;color:#1a1300;padding:3px 8px;white-space:nowrap}
.sheet{background:#fffcf5;border:1px solid #e4dece;border-radius:24px;padding:48px;margin-top:28px}
.sgrid{display:grid;grid-template-columns:1fr 1fr;gap:40px 56px;margin-top:8px}
.minis{display:flex;gap:28px;align-items:flex-end;margin-top:14px;flex-wrap:wrap}
.cs{position:relative;display:inline-block;flex:none;background:#f7f4ed;border-radius:10px}
.cs .box{position:absolute;border:1.5px dashed #1a130080}
.cs i{position:absolute;font-style:normal;font-size:11px;font-weight:700;color:#1a1300aa}
.pairs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px}
.pairs>div{border-radius:12px;height:118px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;position:relative}
.pairs span{font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;text-align:center;padding:0 8px}
.dont{display:grid;grid-template-columns:repeat(5,1fr);gap:18px;margin-top:14px}
.dont figure{position:relative;color:#57534a;text-align:center;font-size:11.5px;display:flex;flex-direction:column;align-items:center;gap:6px;margin:0}
.dont .x{font-weight:800;color:#1a1300;font-size:12px;letter-spacing:.08em}
.strike{position:absolute;left:0;top:0;width:76px;height:76px}
.rules li{margin:0 0 8px 18px}
.new{display:inline-block;font-size:10px;font-weight:800;letter-spacing:.1em;background:#f0b449;color:#1a1300;border-radius:20px;padding:1px 8px;margin-left:8px;vertical-align:middle}
"""
h = [f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Sayfie - round 3b, pop out</title><style>{CSS}{EXTRA}</style></head><body><div class="page">']
h.append('<div class="eyebrow">Sayfie &middot; App icon and logo &middot; Round 3b &middot; 2 October 2026</div>'
         '<h1 style="margin-top:14px">Pop out</h1>'
         '<p class="lede">The approved +15% face, and a &ldquo;pop out&rdquo; feeling that says <i>ready to show your words to the world</i>, in three places: '
         'depth in the app icon, eye tips that break out of the sticker tile, and a pop motion for sharing and video outros. '
         'The usage sheet at the end includes the new rules.</p>')

# ---------------- 1. App icon
h.append('<section style="margin-top:56px"><span class="eyebrow">1 &middot; App icon, built in Icon Composer</span><h2 style="margin-top:8px">The face floats; nothing leaves the tile</h2>'
         '<p class="lede">iOS clips anything outside the icon, so the pop comes from depth instead. The background is flat. The mouth is one group up, '
         'and the eyes and tongue are one group further, so Icon Composer&rsquo;s glass, shadow and specular light lift the face off the tile. '
         'Nothing is baked into the artwork: no shadows, no highlights, no extrusion.</p>'
         f'<div class="g2"><div class="card" style="display:flex;justify-content:center">{stack_diagram()}</div>'
         '<div class="card"><h3>How the document is set up</h3><table class="spec">'
         '<tr><td>Background</td><td>Solid fill, not a layer: saffron #f0b449; dark #1d1910; tinted black. No automatic gradient.</td></tr>'
         '<tr><td>Group 1 &middot; Mouth</td><td>The whole D. Liquid glass on, specular on, neutral shadow 50%, translucency off.</td></tr>'
         '<tr><td>Group 2 &middot; Eyes and tongue</td><td>Front-most group, same settings. Its shadow falls on the mouth, so the tongue sits up out of the mouth and the eyes float highest.</td></tr>'
         '<tr><td>Colours per appearance</td><td>Set on the layers as fill specialisations: ink face on saffron, saffron face on near-black, white face on black for tinted (the system tints it).</td></tr>'
         f'<tr><td>Face size</td><td>+15% on round 3. Furthest point {REACH:.0f} from centre, inside the 410 keyline circle.</td></tr>'
         '<tr><td>File</td><td><code>round-3b/sayfie-r3b.icon</code>, opens in Icon Composer. Previews below are rendered from it by Icon Composer 1.5 (<code>ictool</code>), not mocked up.</td></tr>'
         '</table></div></div>')
h.append('<div class="g4">' + ''.join(f'<div class="card" style="display:flex;flex-direction:column;align-items:center;gap:12px"><b class="small">{n}</b>{prev(r, 230)}</div>' for r, n in RENDITIONS) + '</div>')
h.append(f'<div class="g2"><div class="card" style="display:flex;gap:30px;align-items:center;justify-content:center">'
         f'<figure>{flat(200)}<span class="small muted">Flat artwork (Android, web, print)</span></figure>'
         f'<figure>{prev("Default", 200)}<span class="small muted">Icon Composer, default</span></figure></div>'
         f'<div class="card" style="display:flex;gap:30px;align-items:center;justify-content:center">'
         f'<figure>{r3_ic(200)}<span class="small muted">Round 3</span></figure>'
         f'<figure>{tile(icon_body("default") + GRID + KEYLINE, 200)}<span class="small muted">+15%, on the keyline grid</span></figure></div></div>')

# check 1
h.append('<h3 style="margin-top:40px">Check 1, re-run with the +15% face</h3><p class="muted">60, 40 and 29 pt rendered by Icon Composer at @3x and shown at real size; 16 px is the flat favicon master.</p>')
for r, lab, bg, fg, bd in (('Default', 'Default', '#fffcf5', '#6f6a5f', '#e4dece'), ('Dark', 'Dark', '#1a1a1a', '#bdb7aa', '#1a1a1a'),
                           ('TintedLight', 'Tinted, light', '#d9d4ea', '#4a4560', '#d9d4ea'), ('TintedDark', 'Tinted, dark', '#15131f', '#b9b4cc', '#15131f')):
    mode = {'Default': 'default', 'Dark': 'dark'}.get(r, 'tinted')
    figs = ''.join(f'<figure style="color:{fg}">{prev(r, s, s)}{s} pt</figure>' for s in (60, 40, 29))
    figs += f'<figure style="color:{fg}">{fav16(FAV_KEEP, mode)}16 px</figure>'
    h.append(f'<div class="szrow"><b style="color:#1a1300">{lab}</b><div class="szp" style="background:{bg};border:1px solid {bd}">{figs}</div></div>')
h.append('<div class="card" style="margin-top:20px;display:flex;gap:40px;align-items:center">'
         f'<figure>{fav16(FAV_KEEP, size=16)}{fav16(FAV_KEEP, size=64)}<span class="small muted">16 px master, own scale (kept)</span></figure>'
         f'<figure>{fav16(FAV_BIG, size=16)}{fav16(FAV_BIG, size=64)}<span class="small muted">16 px master at +15%</span></figure>'
         '<p class="muted" style="max-width:640px">The 16 px master already fills more of its tile than the icon does. At +15% its face comes within <b>0.5 px</b> of the tile edge at 16 px '
         '(measured on the outline), against 1.5 px now, so the eye tips and the mouth corners crowd the rounded corners. <b>The 16 px master keeps its own scale.</b> The +15% applies to the app icon from 29 pt up.</p></div></section>')

# ---------------- 2. Symbol
ow = POP_OUT; rim = RIM
h.append('<div class="rule"></div><section style="margin-top:72px"><span class="eyebrow">2 &middot; Symbol and lockups</span><h2 style="margin-top:8px">The eyes jump out of the sticker</h2>'
         f'<p class="lede">On the tilted sticker tile, the face grows {int(round((POP_SCALE - 1) * 100))}% and lifts, so the tips of the quote-mark eyes break out of the top edge by '
         f'{ow:.0f}% of the tile. A thin die-cut rim ({rim:.1f}% of the tile) wraps the tips, the way a real sticker&rsquo;s cut follows anything that sticks out. '
         'Without the rim the ink tips would disappear over a dark camera frame, and in one colour the eyes would change colour where they cross the edge.</p>'
         '<div class="g3 cmp">'
         f'<div class="panel" style="background:#fffcf5;border:1px solid #e4dece;flex-direction:column"><span class="tag muted">Round 3, contained</span><div class="row" style="align-items:center;gap:26px">{sym(150, "contained")}<div class="cam" style="padding:16px;border-radius:12px">{sym(70, "contained")}</div></div></div>'
         f'<div class="panel" style="background:#fffcf5;border:2px solid #1a1300;flex-direction:column"><span class="tag" style="color:#1a1300">Round 3b, pop out</span><div class="row" style="align-items:center;gap:26px">{sym(150, "pop")}<div class="cam" style="padding:16px;border-radius:12px">{sym(70, "pop")}</div></div></div>'
         f'<div class="panel" style="background:#fffcf5;border:1px solid #e4dece;flex-direction:column"><span class="tag muted">Why the rim: bare tips</span><div class="row" style="align-items:center;gap:26px">{sym(150, "bare")}<div class="cam" style="padding:16px;border-radius:12px">{sym(70, "bare")}</div></div></div>'
         '</div><p class="small muted" style="margin-top:10px">Right: without the rim, the tips vanish over dark. The pop-out is for the symbol and the lockups only; the app icon stays contained.</p>')
for kind, hh in (('horizontal', 70), ('stacked', 160)):
    h.append(f'<h3 style="margin-top:30px">{kind.capitalize()} lockup</h3><div class="g3 lk" style="margin-top:12px">'
             f'<div class="panel" style="background:#fffcf5;border:1px solid #e4dece"><span class="tag muted">On light</span>{lock(kind, "light", hh)}</div>'
             f'<div class="panel" style="background:{SAF}"><span class="tag" style="color:{INK}">On saffron</span>{lock(kind, INK, hh)}</div>'
             f'<div class="panel cam"><span class="tag" style="color:#d5d0c4">Over the camera</span><span class="rec">&#9679; REC</span>{lock(kind, "dark", hh)}</div></div>')
# minimum sizes
def mins(bg, fg, kind_sym):
    return (f'<div class="szp" style="background:{bg};gap:30px;align-items:flex-end">'
            f'<figure style="color:{fg}">{sym(24, kind_sym, None)}symbol, 24 px tile</figure>'
            f'<figure style="color:{fg}">{lock("horizontal", "light" if bg != CAM else "dark", 22, kind_sym)}horizontal, 22 px</figure>'
            f'<figure style="color:{fg}">{lock("stacked", "light" if bg != CAM else "dark", 56, kind_sym)}stacked, 56 px</figure></div>')
h.append('<h3 style="margin-top:30px">At the minimum sizes</h3><p class="muted">The usage sheet&rsquo;s minimums, unchanged: they are measured on the tile, so the tips add a little on top.</p>'
         f'<div class="g2"><div><p class="small muted"><b>Round 3, contained</b></p>{mins("#fffcf5", "#6f6a5f", "contained")}<div style="height:10px"></div>{mins(CAM, "#bdb7aa", "contained")}</div>'
         f'<div><p class="small muted"><b>Round 3b, pop out</b></p>{mins("#fffcf5", "#6f6a5f", "pop")}<div style="height:10px"></div>{mins(CAM, "#bdb7aa", "pop")}</div></div>')
# one colour
def mono(bg, fg, label, lab):
    return (f'<div class="panel" style="background:{bg};height:250px;flex-direction:column;gap:22px;{"border:1px solid #e4dece;" if bg == WHITE else ""}"><span class="tag" style="color:{lab}">{label}</span>'
            f'{lock("horizontal", fg, 52)}<div class="row" style="align-items:center;gap:30px">{sym(60, "pop", fg)}{lock("stacked", fg, 100)}</div></div>')
h.append('<h3 style="margin-top:30px">One colour</h3><div class="g3">' + mono(WHITE, INK, 'Ink on white', '#6f6a5f') + mono(INK, WHITE, 'White on ink', '#bdb7aa')
         + mono(SAF, INK, 'Ink on saffron', INK) + '</div><p class="small muted" style="margin-top:10px">The rim is part of the tile, so in one colour the eyes stay cut out all the way to their tips.</p></section>')

# ---------------- 3. Motion
strip = ''.join(f'<figure>{frame_svg(t, 118)}<b>{t} ms</b><span class="muted">tile {pop_scale(t) * 100:.0f}%</span></figure>' for t in FRAMES)
rstrip = ''.join(f'<figure>{frame_svg(t, 118, reduced=True)}<b>{t} ms</b><span class="muted">opacity {_fade(t) * 100:.0f}%</span></figure>' for t in (0, 50, 100, 150, 200, 260, 320, 400))
h.append('<div class="rule"></div><section style="margin-top:72px"><span class="eyebrow">3 &middot; Motion spec, for later implementation</span><h2 style="margin-top:8px">The pop</h2>'
         '<p class="lede">For the moment a user is offered to share a take, and for the outro of exported videos. The symbol springs from 0% to about 108% and settles at 100%. '
         'The layers arrive in the icon&rsquo;s depth order (tile, mouth, then eyes and tongue), so the eyes are the last thing to land. Values only, no code. '
         'The same spec is in <code>round-3b/sayfie-r3b-motion-pop.md</code>.</p>'
         f'<div class="g2"><div class="card"><h3>Timing and easing</h3><table class="spec">'
         f'<tr><td>Scale</td><td>0% &rarr; {int(PEAK * 100)}% &rarr; 100%, about the centre of the tile</td></tr>'
         f'<tr><td>Phase 1, 0&ndash;{T_UP} ms</td><td>0 &rarr; {PEAK:.2f}, <code>cubic-bezier({", ".join(str(v) for v in UP)})</code></td></tr>'
         f'<tr><td>Phase 2, {T_UP}&ndash;{T_UP + T_SETTLE} ms</td><td>{PEAK:.2f} &rarr; 1.00, <code>cubic-bezier({", ".join(str(v) for v in SETTLE)})</code></td></tr>'
         f'<tr><td>Opacity</td><td>0 &rarr; 1 over the first {FADE_IN} ms of each layer, linear</td></tr>'
         '<tr><td>Stagger</td><td>Tile 0 ms &middot; mouth +40 ms &middot; eyes and tongue +80 ms</td></tr>'
         f'<tr><td>Total</td><td>{TOTAL} ms</td></tr>'
         '<tr><td>Spring, in the app</td><td>SwiftUI <code>.spring(response: 0.42, dampingFraction: 0.63)</code>; Compose <code>spring(dampingRatio = 0.63f, stiffness = 224f)</code>. Both overshoot about 8%.</td></tr>'
         '<tr><td>Never</td><td>Loop, bounce twice, rotate or re-tilt, or overshoot past 110%.</td></tr></table></div>'
         f'<div class="card"><h3>Scale over time (tile layer)</h3>{curve_svg()}<p class="small muted">Peak {int(PEAK * 100)}% at {T_UP} ms, settled at {T_UP + T_SETTLE} ms. Mouth and eyes follow the same curve, 40 and 80 ms later.</p></div></div>'
         f'<h3 style="margin-top:28px">Key poses</h3><div class="strip">{strip}</div>'
         f'<h3 style="margin-top:28px">Reduced motion: a simple fade</h3><p class="muted">With Reduce Motion (iOS), Remove animations (Android) or prefers-reduced-motion: no scale, no stagger. Opacity 0 &rarr; 1 over {T_FADE} ms, '
         f'<code>cubic-bezier({", ".join(str(v) for v in FADE)})</code>. The video outro cross-fades its card and lockup in over 300 ms.</p><div class="strip">{rstrip}</div>')
fps = lambda f: f / 60 * 100
h.append('<div class="card" style="margin-top:28px"><h3>Video outro, at 30 fps (double the frame numbers at 60 fps)</h3><div class="tl">'
         f'<span style="left:{fps(0):.1f}%;width:{fps(8):.1f}%;top:8px;background:#f0b449">f0&ndash;8 saffron card fades in</span>'
         f'<span style="left:{fps(6):.1f}%;width:{fps(17):.1f}%;top:40px;background:#1a1300;color:#fff">f6&ndash;23 symbol pops</span>'
         f'<span style="left:{fps(20):.1f}%;width:{fps(9):.1f}%;top:8px;background:#e4dece">f20&ndash;29 wordmark fades up</span>'
         f'<span style="left:{fps(29):.1f}%;width:{fps(31):.1f}%;top:40px;background:#fffcf5;border:1px solid #e4dece">f29&ndash;60 hold, 2.0 s total</span></div>'
         '<p class="small muted" style="margin-top:10px">The card fades in over the last frame of the take (267 ms, ease-out). The symbol is centred, with its tile 28% of the frame height. '
         'The wordmark fades in and rises 2% of the frame height over 300 ms. For the share offer, the pop plays once when the share card appears, never on scroll.</p></div></section>')

# ---------------- usage sheet
def strike(): return '<svg class="strike" viewBox="0 0 76 76"><line x1="6" y1="70" x2="70" y2="6" stroke="#1a1300" stroke-opacity=".8" stroke-width="2.5" stroke-linecap="round"/></svg>'
base = IP
from r3build import DONTS as R3_DONTS
def badge_tile(inner, size=76, bg='#fffcf5'):
    return f'<div style="width:{size}px;height:{size}px;border-radius:{size * .225:.1f}px;background:{bg};display:flex;align-items:center;justify-content:center;overflow:hidden">{inner}</div>'
over_edge = placed(small_face(), height=1.05, lift=0.06)[0]
def sym_custom(h, target=16):
    parts, _ = _grow_lift(contained_face(), POP_SCALE, target); t = die_cut(parts)
    x0, y0, x1, y1 = bounds_of([t] + [p for _, p in parts]); k = h / (PB[3] - PB[1])
    body = pth(t.d(), SAF) + ''.join(pth(p.d(), SAF if n == 'tongue' else INK) for n, p in parts)
    return f'<svg width="{(x1 - x0) * k:.1f}" height="{(y1 - y0) * k:.1f}" viewBox="{x0:.1f} {y0:.1f} {x1 - x0:.1f} {y1 - y0:.1f}">{body}</svg>'
NEW_DONTS = [
    ('Face over the icon edge', face_tile(over_edge, 76)),
    ('Bare tips, no rim', badge_tile(sym(44, 'bare'), bg=CAM)),
    ('Baked shadow or 3D', f'<div style="filter:drop-shadow(5px 7px 0 #1a1300)">{face_tile(base, 70)}</div>'),
    ('Tips out too far', badge_tile(sym_custom(40), bg='#fffcf5')),
]
wrap = lambda t: f'<div style="position:relative;width:76px;height:76px;display:flex;align-items:center;justify-content:center">{t}{strike()}</div>'
dont_h = ''.join(f'<figure>{wrap(t)}<span class="x">DON&rsquo;T</span>{n}</figure>' for n, t in R3_DONTS) + \
         ''.join(f'<figure>{wrap(t)}<span class="x">DON&rsquo;T<span class="new">NEW</span></span>{n}</figure>' for n, t in NEW_DONTS)
# clear space, from the outermost point
def cs_box(inner, w, hgt, pad):
    lab = f'<i style="left:{pad / 2 - 3:.0f}px;top:{pad + hgt / 2 - 7:.0f}px">x</i><i style="left:{pad + w / 2 - 3:.0f}px;top:{pad / 2 - 8:.0f}px">x</i>'
    return (f'<div class="cs" style="width:{w + 2 * pad:.1f}px;height:{hgt + 2 * pad:.1f}px"><div class="box" style="inset:0;border-radius:10px"></div>'
            f'<div class="box" style="left:{pad:.1f}px;top:{pad:.1f}px;width:{w:.1f}px;height:{hgt:.1f}px;border-style:solid;border-color:#1a130030"></div>{lab}'
            f'<div style="position:absolute;left:{pad:.1f}px;top:{pad:.1f}px">{inner}</div></div>')
sx0, sy0, sx1, sy1 = sym_bounds('pop'); th = 96; kk = th / (PB[3] - PB[1]); sw_, sh_ = (sx1 - sx0) * kk, (sy1 - sy0) * kk
_, LW, LH, LT, _ = lockup('horizontal', 'light'); lh = 50; lw = LW * lh / LH; xl = LT * 0.25 * lh / LH
_, SW2, SH2, ST, _ = lockup('stacked', 'light'); sth = 124; stw = SW2 * sth / SH2; xs = ST * 0.25 * sth / SH2
h.append('<div class="rule"></div><section style="margin-top:72px"><span class="eyebrow">Usage sheet, updated for round 3b</span><h2 style="margin-top:8px">Using the Sayfie mark</h2><div class="sheet"><div class="sgrid">'
         '<div><h3>Minimum sizes</h3><div class="minis">'
         f'<figure>{prev("Default", 29, 29)}<span>App icon<br><b>29 pt</b>, system sizes</span></figure>'
         f'<figure>{fav16(FAV_KEEP)}<span>Favicon<br><b>16 px</b> master</span></figure>'
         f'<figure>{sym(24)}<span>Symbol<br><b>24 px</b> tile / 7 mm</span></figure>'
         f'<figure>{lock("horizontal", "light", 22)}<span>Horizontal<br><b>22 px</b> / 6 mm</span></figure>'
         f'<figure>{lock("stacked", "light", 56)}<span>Stacked<br><b>56 px</b> / 15 mm</span></figure></div>'
         '<p class="small muted" style="margin-top:12px">From 16 to 23 px use the 16 px master, which keeps its own, smaller face. Symbol sizes are measured on the tile; the eye tips add 5% on top.</p></div>'
         f'<div><h3>Clear space<span class="new">UPDATED</span></h3><p class="muted small">x is a quarter of the tile&rsquo;s height. It is measured from the <b>outermost point</b> of the artwork, '
         'including the eye tips and their rim, not from the edge of the tile.</p><div class="row" style="gap:20px;align-items:flex-start;flex-wrap:wrap;margin-top:12px">'
         + cs_box(sym(th), sw_, sh_, th * 0.25) + cs_box(lock('stacked', 'light', sth), stw, sth, xs) + cs_box(lock('horizontal', 'light', lh), lw, lh, xl) + '</div></div>'
         '<div><h3>Allowed colour pairs</h3><p class="muted small">Saffron #f0b449, ink #1a1300, white, and the dark-mode near-black #1d1910. Nothing else.</p><div class="pairs">'
         f'<div style="background:{SAF}">{flat(52)}<span style="color:{INK}">Ink face on saffron</span></div>'
         f'<div style="background:{DARK}">{flat(52, "dark")}<span style="color:#d5d0c4">Saffron face on near-black</span></div>'
         f'<div style="background:#000">{flat(52, "tinted")}<span style="color:#ccc">White on black, tinted</span></div>'
         f'<div style="background:#fffcf5;border:1px solid #e4dece">{lock("horizontal", "light", 30)}<span style="color:#6f6a5f">Colour on light</span></div>'
         f'<div class="cam">{lock("horizontal", "dark", 30)}<span style="color:#d5d0c4">Colour, white word, on dark</span></div>'
         f'<div style="background:{SAF}">{lock("horizontal", INK, 30)}<span style="color:{INK}">Ink on saffron</span></div>'
         f'<div style="background:#fff;border:1px solid #e4dece">{lock("horizontal", INK, 30)}<span style="color:#6f6a5f">Ink on white</span></div>'
         f'<div style="background:{INK}">{lock("horizontal", WHITE, 30)}<span style="color:#bdb7aa">White on ink</span></div>'
         f'<div style="background:#efe7d6">{lock("horizontal", "light", 30)}<span style="color:#6f6a5f">Colour on paper</span></div></div></div>'
         '<div><h3>Depth, pop-out and motion<span class="new">NEW</span></h3><ul class="muted small rules" style="margin-top:10px">'
         '<li><b>App icon depth.</b> Background flat; mouth one group up; eyes and tongue one group further. Icon Composer adds the glass, shadow and light. Never bake them into artwork.</li>'
         '<li><b>Nothing crosses the app icon edge.</b> The icon is always contained; iOS clips anything outside it.</li>'
         f'<li><b>Pop-out is for the symbol and lockups only.</b> Only the eye tips break out, only through the top edge, by {POP_OUT:.0f}% of the tile, always wrapped by the die-cut rim. Never more, never other parts.</li>'
         '<li><b>The 16 px master stays contained</b> and keeps its own scale.</li>'
         '<li><b>Motion: the pop</b> plays once, for the share offer and the video outro only. 0 &rarr; 108% &rarr; 100%, tile, mouth, then eyes. With reduced motion, a 200 ms fade instead.</li>'
         '<li><b>Flat artwork</b> (Android, web, print) uses the same +15% face without any effects.</li></ul></div>'
         f'<div style="grid-column:1 / -1"><h3>Don&rsquo;t</h3><p class="muted small">Round 3&rsquo;s rules still hold, plus four new ones.</p><div class="dont">{dont_h}</div></div>'
         '</div></div></section>')

# files
h.append('<section style="margin-top:72px"><span class="eyebrow">Files</span><h2 style="margin-top:8px">New in round 3b</h2>'
         f'<p class="lede">{NFILES} new hand-built vector SVGs in <code>round-3b/svg/</code>, plus the Icon Composer document and its rendered previews. Round 3 files are unchanged.</p><ul class="files">'
         '<li><code>sayfie-r3b.icon</code> Icon Composer document: flat fill, two groups, layer SVGs inside</li>'
         '<li><code>previews/sayfie-r3b-icon-preview-&lt;rendition&gt;-1024.png</code> and <code>-60|40|29pt@3x.png</code>, rendered by Icon Composer</li>'
         '<li><code>sayfie-r3b-icon-default|dark|tinted.svg</code> flat, +15% face</li>'
         '<li><code>icon-composer/sayfie-r3b-icon-&lt;appearance&gt;-layer-0..3.svg</code> per-appearance layers</li>'
         '<li><code>sayfie-r3b-symbol.svg</code>, <code>-symbol-ink.svg</code>, <code>-symbol-white.svg</code> pop-out</li>'
         '<li><code>sayfie-r3b-lockup-horizontal|stacked-light|saffron|dark.svg</code></li>'
         '<li><code>sayfie-r3b-lockup-horizontal|stacked-mono-ink-on-white|white-on-ink|ink-on-saffron.svg</code></li>'
         '<li><code>sayfie-r3b-motion-pop.md</code> the motion spec as text</li>'
         '<li>The 16 px favicon is still <code>round-3/svg/sayfie-r3-favicon-16-*.svg</code> (unchanged)</li></ul>'
         '<p class="muted" style="margin-top:22px">Nothing has been registered or filed. Sayfie is still a working name pending trademark checks.</p></section>')
h.append('<footer>Icon previews rendered with Icon Composer 1.5 (ictool). Typefaces: Bricolage Grotesque and Plus Jakarta Sans, SIL Open Font License.</footer></div></body></html>')
open(OUT + '/sayfie-icon-round-3b.html', 'w').write(''.join(h))
print('page ok, svg files', NFILES)
