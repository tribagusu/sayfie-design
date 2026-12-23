"""Round 3 follow-up: the app-icon face scaled up 15%, next to the current round-3 icon. The 16 px master is unchanged."""
import contextlib, io
with contextlib.redirect_stdout(io.StringIO()):
    from r3build import tile, pth, GRID, APPEAR, CSS, OUT, SAF, INK
from r3 import icon_parts, max_radius

OPTIONS = [('Current round 3', 1.0), ('Face +15%', 1.15)]

def body(scale, mode='default', grid=False):
    cols = APPEAR[mode]; parts = icon_parts(scale)
    out = f'<rect width="1024" height="1024" fill="{cols[0]}"/>' + ''.join(pth(p.d(), c) for (n, p), c in zip(parts, cols[1:]))
    if grid:
        out += GRID + '<circle cx="512" cy="512" r="410" fill="none" stroke="#1a1300" stroke-width="5"/>'
    return out

EXTRA = """
.page{width:1100px}.tile{overflow:hidden;flex:none}.tile svg{display:block}
.cmp{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:36px}
.cmp .card{display:flex;flex-direction:column;align-items:center;gap:22px}
.sizes{display:flex;gap:36px;align-items:flex-end;justify-content:center;width:100%;border-radius:14px;padding:24px 0 14px}
.sizes figure{text-align:center;font-size:11.5px;display:flex;flex-direction:column;align-items:center;gap:8px}
"""
h = [f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Sayfie - icon face +15%</title><style>{CSS}{EXTRA}</style></head><body><div class="page">',
     '<div class="eyebrow">Sayfie &middot; App icon &middot; Round 3 follow-up</div><h1 style="margin-top:14px;font-size:52px">Face +15%</h1>',
     '<p class="lede">The whole face scaled up 15% on the app icon, about the same optical centre, so the centring rule is unchanged. '
     'The 16 px master is not affected. The bold circle is the keyline circle.</p><div class="cmp">']
for name, s in OPTIONS:
    R = max_radius(icon_parts(s), (512, 512))
    h.append(f'<div class="card"><h3 style="align-self:flex-start;margin:0">{name}</h3>{tile(body(s, grid=True), 300)}'
             f'<p class="small muted" style="margin-top:-8px">Furthest point {R:.0f} from centre &middot; keyline 410 &middot; margin {410 - R:.0f}</p>'
             f'<div class="sizes" style="background:#f7f4ed">'
             f'<figure>{tile(body(s), 60)}60 pt</figure><figure>{tile(body(s), 29)}29 pt</figure></div>'
             f'<div class="sizes" style="background:#1a1a1a;color:#bdb7aa">'
             f'<figure>{tile(body(s, "dark"), 60)}60 pt dark</figure><figure>{tile(body(s, "dark"), 29)}29 pt dark</figure></div></div>')
h.append('</div></div></body></html>')
open(OUT + '/sayfie-icon-round-3-face-plus-15.html', 'w').write(''.join(h))
print('ok')
