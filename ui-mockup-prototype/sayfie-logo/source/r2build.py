"""Builds Sayfie icon round 2: SVG files, Icon Composer layers and the presentation page."""
import os, shutil
from pathkit import P, fmt
from r2 import *
from presentation import CSS, COMPETITORS, HOME, DOCK
from variants import e_round1, m_round1, face as r1_face, ICON_M as R1_ICON_M

OUT = '/Users/tama/.pencil/documents/2cc0fee0-5c75-4d2a-a862-1a2bc6efc855/sayfie-logo'
R2 = OUT + '/round-2'

MOUTH_SIZES = [('M', 46, 30), ('L', 50, 34), ('XL', 54, 38)]
TILTS = [12, 18, 24]
CY = {12: 500, 18: 492, 24: 484}
NOTES = {
    'a': ('12&deg; tilt, medium mouth', 'The closest to round 1: a happy laugh with the chin up. Calmest, and the cleanest at 16 px.'),
    'b': ('18&deg; tilt, large mouth', 'Clearly voicing out loud. The mouth is now the biggest shape, with the eyes still fully readable.'),
    'c': ('24&deg; tilt, extra-large mouth', 'Head right back, belting it out. The loudest, and the most motion, but it is the first to blur at small sizes.'),
}

# ------------------------------------------------------------------------------------------
# Files
# ------------------------------------------------------------------------------------------
def svg_doc(w, h, body, title, vb=None):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb or f"0 0 {fmt(w)} {fmt(h)}"}" width="{fmt(w)}" height="{fmt(h)}">'
            f'<title>{title}</title>{body}</svg>\n')


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True); open(path, 'w').write(text)


def symbol_body(mk, mono=None):
    parts = symbol_parts(mk)
    if mono:  # one colour: plate, with the mouth and eyes cut out and the tongue filled back in
        q = P()
        for _, p in parts: q = q + p
        return f'<path fill="{mono}" fill-rule="evenodd" d="{q.d()}"/>'
    cols = {'plate': SAF, 'eyes': INK, 'mouth': INK, 'tongue': SAF}
    return ''.join(f'<path fill="{cols[n]}" d="{p.d()}"/>' for n, p in parts)


def files_for(mk):
    base = f'{R2}/svg/{mk.key}'
    pre = f'{base}/sayfie-r2{mk.key}'
    for mode in APPEARANCES:
        write(f'{pre}-icon-{mode}.svg', svg_doc(1024, 1024, icon_body(mk, mode), f'Sayfie round 2 {mk.key.upper()} ({mk.name}) app icon, {mode}'))
        write(f'{pre}-favicon-16-{mode}.svg', svg_doc(16, 16, favicon_body(mk, mode), f'Sayfie round 2 {mk.key.upper()} 16 px master, {mode}', vb='0 0 1024 1024'))
        cols = APPEARANCES[mode]
        lp = f'{base}/icon-composer/sayfie-r2{mk.key}-icon-{mode}'
        write(f'{lp}-layer-0-background.svg', svg_doc(1024, 1024, f'<rect width="1024" height="1024" fill="{cols[0]}"/>', f'Background, {mode}'))
        for i, ((n, p), c) in enumerate(zip(icon_layers(mk), cols[1:])):
            write(f'{lp}-layer-{i + 1}-{n}.svg', svg_doc(1024, 1024, f'<path fill="{c}" d="{p.d()}"/>', f'Layer {i + 1}, {n}, {mode}'))
    write(f'{pre}-symbol.svg', svg_doc(512, 512, symbol_body(mk), f'Sayfie round 2 {mk.key.upper()} symbol', vb='-2 -2 104 104'))
    for name, fg in (('ink', INK), ('white', WHITE)):
        write(f'{pre}-symbol-{name}.svg', svg_doc(512, 512, symbol_body(mk, fg), f'Sayfie round 2 {mk.key.upper()} symbol, one colour {name}', vb='-2 -2 104 104'))


if os.path.isdir(R2 + '/svg'): shutil.rmtree(R2 + '/svg')
for mk in CANDIDATES: files_for(mk)

# ------------------------------------------------------------------------------------------
# Page
# ------------------------------------------------------------------------------------------
def tile(body, size, shape='sq', cls=''):
    rad = '50%' if shape == 'circ' else f'{size * 0.225:.1f}px'
    return (f'<div class="tile {cls}" style="width:{size}px;height:{size}px;border-radius:{rad}">'
            f'<svg width="{size}" height="{size}" viewBox="0 0 1024 1024">{body}</svg></div>')


def ic(mk, size, mode='default', shape='sq', scale=1.0):
    return tile(icon_body(mk, mode, scale), size, shape)


def fav(mk, mode='default'):
    return tile(favicon_body(mk, mode), 16)


def r1_icon(size):
    e, m = r1_face(e_round1(), m_round1())
    d = e.transformed(R1_ICON_M).d() + m.transformed(R1_ICON_M).d()
    return tile(f'<rect width="1024" height="1024" fill="{SAF}"/><path fill="{INK}" d="{d}"/>', size)


EXTRA = """
.page{width:1480px}
.tile{overflow:hidden;flex:none}
.tile svg{display:block}
.cand{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:28px}
.cand .card{display:flex;flex-direction:column;gap:18px}
.trio{display:flex;gap:14px;justify-content:center}
.spec{font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6f6a5f}
.matrix{display:grid;grid-template-columns:70px repeat(3,1fr);gap:16px;align-items:center;margin-top:24px}
.matrix .h{font-size:13px;font-weight:700;color:#57534a;text-align:center}
.matrix .c{background:#fffcf5;border:1px solid #e4dece;border-radius:18px;padding:18px;display:flex;gap:14px;align-items:flex-end;justify-content:center}
.matrix .c.pick{border:2px solid #1a1300}
.matrix .c span{font-size:11px;color:#6f6a5f;font-weight:700}
.sz{display:grid;grid-template-columns:160px 1fr 1fr;gap:20px;margin-top:24px;align-items:center}
.szl{display:flex;align-items:center;color:#1a1300}
.szp{border-radius:16px;padding:26px 22px 18px;display:flex;gap:22px;align-items:flex-end;justify-content:center}
.szp figure{text-align:center;font-size:11px;display:flex;flex-direction:column;align-items:center;gap:8px}
.phones{display:flex;gap:44px;margin-top:28px;justify-content:center}
.phones>div{display:flex;flex-direction:column;align-items:center;gap:20px}
.tts{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:24px}
.tts .ios{width:auto}
.lay{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:24px}
.lay .card{display:flex;gap:10px;justify-content:center;align-items:flex-end;padding:22px}
.lay figure{text-align:center;font-size:11px;color:#6f6a5f;display:flex;flex-direction:column;align-items:center;gap:6px}
.checks{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:24px}
.checks li{margin:0 0 8px 18px}
"""

h = [f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Sayfie - app icon, round 2</title>'
     f'<style>{CSS}{EXTRA}</style></head><body><div class="page">']
h.append('<div class="eyebrow">Sayfie &middot; App icon &middot; Round 2 &middot; 1 October 2026</div>'
         '<h1 style="margin-top:14px">Voice up, with quote mark eyes</h1>'
         '<p class="lede">One direction, combined from two round-1 explorations. From <b>Voice up</b>: the head thrown back and tilted, '
         'and the open, laughing D-shaped mouth with the tongue showing. From <b>Quote face</b>: the eyes are an opening quotation mark, '
         'rotated with the head. Three tilt angles and mouth sizes, side by side. Pick one, or name a cell in the grid below, '
         'and that one gets finished.</p>')

# candidates
h.append('<section style="margin-top:56px"><div class="cand">')
for mk in CANDIDATES:
    spec, note = NOTES[mk.key]
    h.append(f'<div class="card"><div class="ov-head"><span class="ov-letter">{mk.key.upper()}</span><h3 style="margin:0">{mk.name}</h3></div>'
             f'<div class="spec">{spec}</div><div style="display:flex;justify-content:center;padding:6px 0">{ic(mk, 220)}</div>'
             f'<div class="trio">{ic(mk, 96, "dark")}{ic(mk, 96, "tinted")}{ic(mk, 96, shape="circ", scale=0.86)}</div>'
             f'<p class="small muted" style="text-align:center;margin-top:-8px">Dark &middot; Tinted &middot; Circle crop</p>'
             f'<p class="muted">{note}</p></div>')
h.append('</div></section>')

# matrix
h.append('<section style="margin-top:72px"><span class="eyebrow">Mix and match</span><h2 style="margin-top:8px">Tilt &times; mouth size</h2>'
         '<p class="lede">A, B and C are the diagonal (outlined). Any other cell can be picked instead, for example a 12&deg; tilt with the large mouth. '
         'Each cell shows 120 pt and 29 pt.</p><div class="matrix"><div></div>')
h += [f'<div class="h">{t}&deg; tilt</div>' for t in TILTS]
for mi, (mn, w, d) in enumerate(MOUTH_SIZES):
    h.append(f'<div class="h" style="text-align:left">Mouth {mn}</div>')
    for ti, t in enumerate(TILTS):
        mk = Mark('m', t, w, d); mk.cy = CY[t]
        h.append(f'<div class="c{" pick" if mi == ti else ""}">{ic(mk, 120)}<div style="display:flex;flex-direction:column;gap:8px;align-items:center">'
                 f'{ic(mk, 29)}{"<span>" + "ABC"[mi] + "</span>" if mi == ti else ""}</div></div>')
h.append('</div></section>')

# sizes
h.append('<section style="margin-top:72px"><span class="eyebrow">Small-size check, at real size</span><h2 style="margin-top:8px">60, 40, 29 pt and 16 px</h2>'
         '<p class="lede">60 pt home screen, 40 pt Spotlight and notifications, 29 pt Settings. The tongue is what keeps the mouth from reading as a cup, '
         'so it is checked at every size. 16 px (favicon, browser tab) uses a small-size master: the same eyes and tilt, with the face larger on the tile, '
         'a thicker ink rim under the tongue and a slightly deeper mouth.</p><div class="sz">')
for mk in CANDIDATES:
    h.append(f'<div class="h szl"><span class="ov-letter">{mk.key.upper()}</span><b>{mk.name}</b></div>')
    for bg, mode, fg, bd in (('#fffcf5', 'default', '#6f6a5f', '#e4dece'), ('#1a1a1a', 'dark', '#bdb7aa', '#1a1a1a')):
        figs = ''.join(f'<figure style="color:{fg}">{ic(mk, s, mode)}{s} pt</figure>' for s in (60, 40, 29))
        figs += f'<figure style="color:{fg}">{fav(mk, mode)}16 px</figure>'
        h.append(f'<div class="szp" style="background:{bg};border:1px solid {bd}">{figs}</div>')
h.append('</div></section>')

# shelf
h.append('<section style="margin-top:72px"><span class="eyebrow">Next to the round-1 shelf</span><h2 style="margin-top:8px">How it stands apart</h2>'
         '<p class="lede">The same nine App Store icons as round 1, with round 1&rsquo;s Quote face and the three round-2 candidates at the same size.</p>'
         '<div class="card" style="margin-top:28px"><div class="shelf">')
for k, name in COMPETITORS:
    h.append(f'<figure><img src="presentation-assets/apps/{k}.jpg" alt="{name}">{name}</figure>')
h.append('<div class="divider"></div>')
h.append(f'<figure>{r1_icon(72)}<div style="margin-top:8px">Round 1 &middot; A</div></figure><div class="divider"></div>')
for mk in CANDIDATES:
    h.append(f'<figure class="ours">{ic(mk, 72)}<div style="margin-top:8px">{mk.key.upper()} &middot; {mk.name}</div></figure>')
h.append('</div><p class="muted" style="margin-top:24px">Still the only warm yellow on the shelf, and still the only face that is not a mascot. Duolingo&rsquo;s owl '
         'has big round eyes on green; this face has quote marks for eyes, no outline, no body, and moves: the head is caught mid-shout. '
         'It also keeps away from the yellow smiley: no circle, no round dot eyes, no thin smile line.</p></div></section>')

# home screens
h.append('<section style="margin-top:72px"><span class="eyebrow">In context, at real size (1 px = 1 pt)</span><h2 style="margin-top:8px">On the home screen</h2>'
         '<p class="lede">iPhone home screen, 60 pt icons, between Spotify and Duolingo.</p><div class="phones">')
for mk in CANDIDATES:
    grid = []
    for k, name in HOME:
        if k == 'SAYFIE': grid.append(f'<div class="app">{ic(mk, 60)}<span>Sayfie</span></div>')
        else: grid.append(f'<div class="app"><img src="presentation-assets/apps/{k}.jpg" alt=""><span>{name}</span></div>')
    dock = ''.join(f'<img src="presentation-assets/apps/{k}.jpg" alt="">' for k in DOCK)
    h.append('<div><div class="phone"><div class="wall"></div><div class="status"><span>9:41</span><div class="sicons">'
             '<i style="width:17px;height:11px"></i><i style="width:15px;height:11px;border-radius:6px"></i><i style="width:25px;height:12px;border-radius:4px"></i></div></div>'
             f'<div class="island"></div><div class="hgrid">{"".join(grid)}</div><div class="search">&#9906; Search</div><div class="dock">{dock}</div></div>'
             f'<p class="small muted"><b>{mk.key.upper()} &middot; {mk.name}</b></p></div>')
h.append('</div></section>')

# tiktok
h.append('<section style="margin-top:72px"><span class="eyebrow">Circle crop</span><h2 style="margin-top:8px">On TikTok</h2>'
         '<p class="lede">Profile photo at 96 pt and a comment at 32 pt. The circle uses the same face at 86% so the mouth and the eye tails never touch the edge.</p><div class="tts">')
for mk in CANDIDATES:
    h.append(f'<div><div class="ios"><div class="tt"><div style="display:flex;justify-content:center">{ic(mk, 96, shape="circ", scale=0.86)}</div>'
             '<div class="handle">@sayfie.app</div><div class="stats"><div><b>18</b>Following</div><div><b>48.2K</b>Followers</div><div><b>1.1M</b>Likes</div></div>'
             '<div class="btns"><span style="background:#fe2c55;color:#fff">Follow</span><span style="background:#f1f1f2;color:#000">Message</span></div>'
             '<div class="bio">Say what you want to say. To the world.</div></div>'
             f'<div class="comment">{ic(mk, 32, shape="circ", scale=0.86)}<div><b>sayfie.app</b> Take 3 is the one. You sound so much calmer.</div></div></div>'
             f'<p class="small muted" style="margin-top:10px"><b>{mk.key.upper()} &middot; {mk.name}</b></p></div>')
h.append('</div></section>')

# layers
h.append('<section style="margin-top:72px"><span class="eyebrow">App icon, 1024 &times; 1024, built for Icon Composer</span><h2 style="margin-top:8px">Four layers</h2>'
         '<p class="lede">Background, eyes, mouth, tongue. The mouth layer is the whole D, and the tongue sits on top of it as its own layer, in the '
         'background colour of each appearance (saffron, warm near-black, black for tinted), so it can come forward in the glass. '
         'No third colour, no red, no baked gradients or shadows.</p><div class="lay">')
for mk in CANDIDATES:
    figs = f'<figure><div class="tile" style="width:74px;height:74px;border-radius:12px;background:{SAF}"></div>0. background</figure>'
    for i, (n, p) in enumerate(icon_layers(mk)):
        c = SAF if n == 'tongue' else INK
        ghost = f'<path fill="#1a130033" d="{icon_layers(mk)[1][1].d()}"/>' if n == 'tongue' else ''
        figs += (f'<figure><div class="checker tile" style="width:74px;height:74px;border-radius:12px"><svg width="74" height="74" viewBox="0 0 1024 1024">'
                 f'{ghost}<path fill="{c}" d="{p.d()}"/></svg></div>{i + 1}. {n}</figure>')
    h.append(f'<div><div class="card">{figs}</div><p class="small muted" style="margin-top:8px"><b>{mk.key.upper()} &middot; {mk.name}</b> '
             f'&middot; <code>round-2/svg/{mk.key}/icon-composer/</code></p></div>')
h.append('</div><p class="small muted" style="margin-top:12px">The tongue layer is shown over a faint outline of the mouth so its position is visible.</p></section>')

# checks
h.append('<section style="margin-top:72px"><div class="checks"><div class="card"><h3>Kept</h3><ul class="muted" style="margin-top:10px">'
         '<li>Eyes are the round-1 opening quotation mark, unchanged in shape, rotated with the head.</li>'
         '<li>Open, laughing D-shaped mouth with soft corners and the tongue showing, at every size.</li>'
         '<li>Saffron #f0b449 and ink #1a1300 only. Default, dark and tinted appearances.</li>'
         '<li>Icon Composer layers: background, eyes, mouth, tongue.</li></ul></div>'
         '<div class="card"><h3>Avoided</h3><ul class="muted" style="margin-top:10px">'
         '<li>No ^ ^ arc eyes and no &gt; &lt; eyes.</li><li>No mouth running off the frame, no squared mouth with corners.</li>'
         '<li>No circle face, no round dot eyes, no thin smile line: nothing that reads as the yellow smiley.</li>'
         '<li>No red, including the tongue.</li></ul></div></div>'
         '<p class="muted" style="margin-top:28px">Not done yet, by design: the wordmark lockup, clear space, the usage sheet and the final optical pass '
         'are for the chosen candidate only. Files are in <code>round-2/svg/a|b|c/</code>: flattened icons for each appearance, the 16 px masters, '
         'the symbol on the tilted tile in colour and one colour, and the Icon Composer layers.</p></section>')
h.append('<footer>Competitor icons shown for comparison only and belong to their owners. Typefaces: Bricolage Grotesque and Plus Jakarta Sans, SIL Open Font License.</footer>')
h.append('</div></body></html>')
open(OUT + '/sayfie-icon-round-2.html', 'w').write(''.join(h))
print('svg files:', sum(len(f) for _, _, f in os.walk(R2 + '/svg')))
