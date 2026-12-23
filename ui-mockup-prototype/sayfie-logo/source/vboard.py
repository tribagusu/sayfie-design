"""Quote face round 2 board for the pen.dev canvas."""
from variants import *
from presentation import CSS
SAF, INK, DARK = '#f0b449', '#1a1300', '#1d1910'
def icon(e, m, size, bg=SAF, fg=INK):
    fe, fm = face(e, m)
    d = fe.transformed(ICON_M).d() + fm.transformed(ICON_M).d()
    return (f'<div style="width:{size}px;height:{size}px;border-radius:{size*.225:.0f}px;overflow:hidden;flex:none">'
            f'<svg width="{size}" height="{size}" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="{bg}"/>'
            f'<path fill="{fg}" d="{d}"/></svg></div>')
NOTES = {
 'eyes': ['The current eye. A hand-drawn 66 quote.', 'Plus Jakarta Sans’s own quote mark, so the eyes are real punctuation.',
          'Bigger balls, short tails. Softer and younger.', 'Typewriter quotes. Reads as wide-eyed surprise.',
          'A closing quote. The face looks up, a little dreamy.', 'French quotes as laughing eyes. The most expressive.',
          'One quote, one closed eye. The selfie wink.'],
 'mouths': ['The current mouth. Open mid-word.', 'The mouth is a speech bubble. The most literal “say”.',
            'Mid-word, on an O. Surprised, curious.', 'A closed smile. Calm, friendly, less loud.',
            'Mid-word, on an E. Neutral, matter-of-fact.', 'Round 1’s mouth opened all the way. Pure joy.',
            'Talking out of one side. Casual, a bit cheeky.']}
COMBOS = [('Bigger, rounder + Speech bubble', e_big_ball, m_bubble, 'Friendliest. Both features say “speech”.'),
          ('Wink + Smile', e_wink, m_smile, 'The selfie moment, quieter than round 1.'),
          ('Guillemets + Big laugh', e_guillemets, m_laugh, 'Loudest. Great as an icon, busy as a logo.'),
          ('Straight primes + Oh', e_primes, m_oh, 'Surprised. Very simple at small sizes.'),
          ('Typeset + Side talk', e_typeset, m_side, 'Most typographic, a little sly.')]
css = CSS + """
.board{width:1340px;padding:60px;background:#f7f4ed}
.sec{margin-top:40px}
.grid{display:flex;gap:16px;margin-top:20px}
.cell{flex:1;min-width:0;background:#fffcf5;border:1px solid #e4dece;border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:10px;align-items:center}
.cell .r{display:flex;gap:8px}
.cell h4{margin:4px 0 0;font-size:14px;text-align:center}
.cell p{margin:0;text-align:center}
.cur{border:2px solid #1a1300}
"""
h = [f'<!doctype html><html><head><meta charset="utf-8"><base href="file:///Users/tama/.pencil/documents/2cc0fee0-5c75-4d2a-a862-1a2bc6efc855/sayfie-logo/"><style>{css}</style></head><body style="background:#f7f4ed"><div class="board">',
     '<div class="eyebrow">Sayfie &middot; Logo &middot; Quote face &middot; Round 2</div>',
     '<h1 style="margin-top:12px;font-size:52px">Other eyes, other mouths</h1>',
     '<p class="lede">Same tile, same tilt, same scale as round 1, so only the features change. Each row swaps one feature '
     'and keeps the other as it is now. The outlined card is the current design. Mix any eye with any mouth.</p>']
def row(title, sub, items):
    h.append(f'<div class="sec"><h2 style="margin:0;font-size:24px">{title}</h2><p class="muted" style="margin:6px 0 0">{sub}</p><div class="grid">')
    for i, (n, e, m, note) in enumerate(items):
        h.append(f'<div class="cell{" cur" if i == 0 and title != "Some pairings" else ""}">{icon(e, m, 120)}'
                 f'<div class="r">{icon(e, m, 40)}{icon(e, m, 40, DARK, SAF)}{icon(e, m, 24)}</div>'
                 f'<h4>{n}</h4><p class="small muted">{note}</p></div>')
    h.append('</div></div>')
m1, e1 = m_round1(), e_round1()
row('Eyes', 'With the current mouth.', [(n, f(), m1, NOTES['eyes'][i]) for i, (n, f) in enumerate(EYES)])
row('Mouths', 'With the current eyes.', [(n, e1, f(), NOTES['mouths'][i]) for i, (n, f) in enumerate(MOUTHS)])
row('Some pairings', 'Combinations that feel like a whole character, not just a swap.', [(n, e(), m(), note) for n, e, m, note in COMBOS])
h.append('</div></body></html>')
open('vboard.html', 'w').write(''.join(h))
