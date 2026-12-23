"""Page for the app icon background experiment: plain vs gradient vs spotlight, all rendered by Icon Composer (ictool)."""
from presentation import CSS, HOME, DOCK

OUT = '/Users/tama/.pencil/documents/2cc0fee0-5c75-4d2a-a862-1a2bc6efc855/sayfie-logo'
RD = 'bg-experiment/renders'
V = [('plain', 'Plain', 'The final icon as it is: a solid saffron fill.'),
     ('gradient', 'Gradient', 'Icon Composer&rsquo;s automatic gradient on the same saffron. Nothing baked into the artwork.'),
     ('spotlight', 'Spotlight', 'A soft circle, a little lighter than the tile, behind the face. Palette colours only, no hard edge, no pattern.')]
R = [('default', 'Default'), ('dark', 'Dark'), ('tintedlight', 'Tinted light'), ('tinteddark', 'Tinted dark')]
CONTRAST = {  # face vs the background around it, contrast ratio, measured from the renders (bg-experiment/contrast.txt)
    '29pt': {'default': (2.75, 2.84, 2.84), 'dark': (8.50, 8.50, 7.45), 'tintedlight': (3.02, 3.02, 2.42), 'tinteddark': (2.73, 2.73, 2.60)},
    '1024': {'default': (3.12, 3.27, 3.26), 'dark': (8.88, 8.88, 7.75), 'tintedlight': (3.04, 3.04, 2.39), 'tinteddark': (3.00, 3.00, 2.88)},
}


def img(v, r, size, pt=None, show=None):
    src = f'{RD}/{v}-{r}-{pt}pt@3x.png' if pt else f'{RD}/{v}-{r}-1024.png'
    s = show or size
    return f'<img src="{src}" alt="" style="width:{s}px;height:{s}px;display:block">'


EXTRA = """
.page{width:1480px}
.grid{display:grid;grid-template-columns:170px repeat(4,1fr);gap:16px;margin-top:24px;align-items:stretch}
.grid .h{font-size:13px;font-weight:700;color:#57534a;text-align:center;align-self:end}
.grid .vh{display:flex;flex-direction:column;justify-content:center;gap:6px}
.cell{background:#fffcf5;border:1px solid #e4dece;border-radius:18px;padding:16px;display:flex;flex-direction:column;align-items:center;gap:14px}
.cell.dk{background:#1a1a1a;border-color:#1a1a1a}
.cell.tl{background:#d9d4ea;border-color:#d9d4ea}
.cell.td{background:#15131f;border-color:#15131f}
.sm{display:flex;gap:14px;align-items:flex-end}
.sm figure{margin:0;text-align:center;font-size:10.5px;display:flex;flex-direction:column;align-items:center;gap:5px}
.dk .sm figure,.td .sm figure{color:#bdb7aa}.tl .sm figure{color:#4a4560}.sm figure{color:#6f6a5f}
table.c{border-collapse:collapse;width:100%;font-size:13.5px;margin-top:12px}
table.c th,table.c td{border-top:1px solid #e4dece;padding:9px 12px;text-align:center}
table.c th:first-child,table.c td:first-child{text-align:left}
table.c td.best{font-weight:800;color:#1a1300}
.zoom{display:grid;grid-template-columns:170px repeat(4,1fr);gap:16px;margin-top:16px;align-items:center}
.zoom .cell{flex-direction:row;justify-content:center;gap:12px}
.zoom img{image-rendering:pixelated}
.phones{display:flex;gap:44px;margin-top:28px;justify-content:center}
.phones>div{display:flex;flex-direction:column;align-items:center;gap:18px}
.op{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:24px}
"""
h = [f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Sayfie app icon - background experiment</title><style>{CSS}{EXTRA}</style></head><body><div class="page">']
h.append('<div class="eyebrow">Sayfie &middot; App icon &middot; Background experiment &middot; 2 October 2026</div>'
         '<h1 style="margin-top:14px">Plain, gradient or spotlight?</h1>'
         '<p class="lede">Three backgrounds for the same final icon. Every image on this page is rendered by Icon Composer (<code>ictool</code>) from a copy of '
         '<code>docs/brand/icon/sayfie.icon</code>; the repo is not touched. The face, its layers and its depth are identical in all three.</p>')

# matrix
h.append('<section style="margin-top:48px"><span class="eyebrow">All appearances, 1024 and at 60, 40, 29 pt</span><div class="grid"><div></div>')
h += [f'<div class="h">{n}</div>' for _, n in R]
cls = {'default': '', 'dark': 'dk', 'tintedlight': 'tl', 'tinteddark': 'td'}
for v, name, note in V:
    h.append(f'<div class="vh"><h3 style="margin:0">{name}</h3><p class="small muted">{note}</p></div>')
    for r, _ in R:
        smalls = ''.join(f'<figure>{img(v, r, s, s)}{s} pt</figure>' for s in (60, 40, 29))
        h.append(f'<div class="cell {cls[r]}">{img(v, r, 230)}<div class="sm">{smalls}</div></div>')
h.append('</div></section>')

# 29 pt enlarged
h.append('<section style="margin-top:56px"><span class="eyebrow">29 pt, the hardest size</span><h2 style="margin-top:8px">29 pt, enlarged</h2>'
         '<p class="lede">The 29 pt renders at @3x (87 &times; 87 device pixels), shown at 2&times; so the device pixels are visible. Left to right: plain, gradient, spotlight.</p><div class="zoom"><div></div>')
h += [f'<div class="h">{n}</div>' for _, n in R]
h.append('<div class="vh"><b>Plain &middot; Gradient &middot; Spotlight</b></div>')
for r, _ in R:
    h.append(f'<div class="cell {cls[r]}">' + ''.join(img(v, r, 0, 29, 87) for v, _, _ in V) + '</div>')
h.append('</div></section>')

# measurements
def row(size, r, label):
    vals = CONTRAST[size][r]; best = max(vals)
    return f'<tr><td>{label}</td>' + ''.join(f'<td class="{"best" if x == best else ""}">{x:.2f}</td>' for x in vals) + '</tr>'
h.append('<section style="margin-top:56px"><span class="eyebrow">Measured</span><h2 style="margin-top:8px">What the renders show</h2><div class="op">'
         '<div class="card"><h3>Face against the background around it</h3><p class="small muted">Contrast ratio (WCAG formula) between the face and the tile right around it, '
         'measured on the Icon Composer renders. Glass highlights and anti-aliasing make the numbers lower than the flat colours (ink on saffron is 9.6 flat); '
         'compare them across a row. Bold is the highest.</p><table class="c"><tr><th>29 pt</th><th>Plain</th><th>Gradient</th><th>Spotlight</th></tr>'
         + ''.join(row('29pt', r, n) for r, n in R) +
         '<tr><th>1024</th><th>Plain</th><th>Gradient</th><th>Spotlight</th></tr>' + ''.join(row('1024', r, n) for r, n in R) + '</table></div>'
         '<div class="card"><h3>What the renders taught us</h3><ul class="muted small rules" style="margin-top:10px">'
         '<li><b>The gradient only exists in default.</b> In dark, tinted light and tinted dark, Icon Composer ignores the automatic gradient: those renders are '
         'pixel-identical to plain (max difference 0). In default it changes pixels by up to 37 of 255, a soft light-to-deep wash from top to bottom.</li>'
         '<li><b>The spotlight needs two layers, not one.</b> No single image works in every appearance: a white soft circle lifts the saffron tile but turns '
         'into a solid disc in dark; a saffron circle with <code>plus-lighter</code> glows in dark and tinted but changes the saffron tile by exactly 0. Swapping '
         'the image per appearance is not honoured by Icon Composer, and a per-appearance fill throws away the softness. So the spotlight is one background '
         'group with two layers, one shown per appearance: white in default, saffron with <code>plus-lighter</code> in dark and tinted. White and saffron are '
         'both palette colours; no new colour is defined.</li>'
         '<li>The spotlight lifts the tile only behind the face; the corners are unchanged in every appearance.</li></ul></div></div></section>')

# home screens
h.append('<section style="margin-top:56px"><span class="eyebrow">In context, 1 px = 1 pt</span><h2 style="margin-top:8px">On the home screen</h2>'
         '<p class="lede">Default appearance, 60 pt, between Spotify and Duolingo, rendered by Icon Composer.</p><div class="phones">')
for v, name, _ in V:
    grid = []
    for k, n in HOME:
        if k == 'SAYFIE': grid.append(f'<div class="app"><img src="{RD}/{v}-default-60pt@3x.png" alt=""><span>Sayfie</span></div>')
        else: grid.append(f'<div class="app"><img src="presentation-assets/apps/{k}.jpg" alt=""><span>{n}</span></div>')
    dock = ''.join(f'<img src="presentation-assets/apps/{k}.jpg" alt="">' for k in DOCK)
    h.append('<div><div class="phone"><div class="wall"></div><div class="status"><span>9:41</span><div class="sicons">'
             '<i style="width:17px;height:11px"></i><i style="width:15px;height:11px;border-radius:6px"></i><i style="width:25px;height:12px;border-radius:4px"></i></div></div>'
             f'<div class="island"></div><div class="hgrid">{"".join(grid)}</div><div class="search">&#9906; Search</div><div class="dock">{dock}</div></div>'
             f'<p class="small muted"><b>{name}</b></p></div>')
h.append('</div></section>')

# opinion
h.append('<section style="margin-top:56px"><span class="eyebrow">My view</span><h2 style="margin-top:8px">Which is strongest</h2><div class="op">'
         '<div class="card"><h3>At 29 pt</h3><p class="muted">OPINION_29</p></div>'
         '<div class="card"><h3>In tinted</h3><p class="muted">OPINION_TINT</p></div></div>'
         '<p class="muted" style="margin-top:18px">OPINION_OVERALL</p>'
         '<p class="small muted" style="margin-top:18px">Files: <code>bg-experiment/sayfie-plain.icon</code>, <code>sayfie-gradient.icon</code>, <code>sayfie-spotlight.icon</code>; '
         'renders in <code>bg-experiment/renders/</code>; measurements in <code>bg-experiment/contrast.txt</code>. Nothing in <code>docs/brand/</code> was changed.</p></section>')
h.append('<footer>Icon renders by Icon Composer 1.5 (ictool). Other app icons shown for comparison only and belong to their owners.</footer></div></body></html>')
PAGE = ''.join(h)
if __name__ == '__main__':
    import sys
    op = dict(a.split('=', 1) for a in sys.argv[1:])
    for k in ('OPINION_29', 'OPINION_TINT', 'OPINION_OVERALL'):
        PAGE = PAGE.replace(k, op.get(k, k))
    open(OUT + '/sayfie-icon-bg-experiment.html', 'w').write(PAGE)
    print('ok')
