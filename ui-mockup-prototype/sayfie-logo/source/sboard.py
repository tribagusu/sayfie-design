"""Quote face round 3 board: loud faces."""
from shout import *
from presentation import CSS
SAF, INK, DARK = '#f0b449', '#1a1300', '#1d1910'
def ic(f, size, bg=SAF, fg=INK):
    return (f'<div style="width:{size}px;height:{size}px;border-radius:{size*.225:.0f}px;overflow:hidden;flex:none">'
            f'<svg width="{size}" height="{size}" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="{bg}"/>'
            f'<path fill="{fg}" d="{icon_d(f())}"/></svg></div>')
css = CSS + """
.board{width:1340px;padding:60px;background:#f7f4ed}
.sec{margin-top:40px}
.grid{display:flex;gap:20px;margin-top:20px}
.cell{flex:1;min-width:0;background:#fffcf5;border:1px solid #e4dece;border-radius:18px;padding:20px;display:flex;flex-direction:column;gap:12px;align-items:center}
.cell .r{display:flex;gap:8px;align-items:center}
.cell h4{margin:4px 0 0;font-size:16px;text-align:center}
.cell p{margin:0;text-align:center}
.ladder{display:flex;align-items:center;gap:20px;margin-top:20px;background:#fffcf5;border:1px solid #e4dece;border-radius:18px;padding:28px 36px}
.step{display:flex;flex-direction:column;align-items:center;gap:10px}
.arrow{flex:1;height:2px;background:#d8cfbb}
"""
B = '<base href="file:///Users/tama/.pencil/documents/2cc0fee0-5c75-4d2a-a862-1a2bc6efc855/sayfie-logo/">'
h = [f'<!doctype html><html><head><meta charset="utf-8">{B}<style>{css}</style></head><body style="background:#f7f4ed"><div class="board">',
     '<div class="eyebrow">Sayfie &middot; Logo &middot; Quote face &middot; Round 3</div>',
     '<h1 style="margin-top:12px;font-size:52px">Loud faces</h1>',
     '<p class="lede">Sayfie is about speaking up, so the face should be loud, not just talking. Same tile, tilt and scale as before, '
     'and the quote mark eyes stay wherever they help. Each face is shown at icon size, on dark, and at 24px.</p>']
h.append('<div class="sec"><h2 style="margin:0;font-size:24px">Eight ways to be loud</h2>')
for chunk in (FACES[:4], FACES[4:]):
    h.append('<div class="grid">')
    for n, f, note in chunk:
        h.append(f'<div class="cell">{ic(f, 168)}<div class="r">{ic(f, 48)}{ic(f, 48, DARK, SAF)}{ic(f, 24)}</div>'
                 f'<h4>{n}</h4><p class="small muted">{note}</p></div>')
    h.append('</div>')
h.append('</div>')
h.append('<div class="sec"><h2 style="margin:0;font-size:24px">One face, volume up</h2>'
         '<p class="muted" style="margin:6px 0 0">The logo can be the loudest step, and the quieter steps can live in the app: '
         'a whisper while you read the script, a shout when you hit record.</p><div class="ladder">')
for i, (n, f) in enumerate(VOLUME):
    if i: h.append('<div class="arrow"></div>')
    h.append(f'<div class="step">{ic(f, 120)}<h4 style="margin:0;font-size:15px">{n}</h4></div>')
h.append('</div></div></div></body></html>')
open('sboard.html', 'w').write(''.join(h))
