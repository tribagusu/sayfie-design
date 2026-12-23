"""WCAG 2.x contrast for select-delete: every pair spec.md lists, computed from the asset catalog's values (white alphas composited on the surface named)."""
def hx(h):
    h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))
def over(fg, a, bg):
    return tuple(round(f*a + b*(1-a)) for f, b in zip(fg, bg))
def lum(c):
    def ch(v):
        v /= 255; return v/12.92 if v <= 0.04045 else ((v+0.055)/1.055)**2.4
    r, g, b = (ch(v) for v in c); return 0.2126*r + 0.7152*g + 0.0722*b
def cr(a, b):
    la, lb = lum(a), lum(b); hi, lo = max(la, lb), min(la, lb); return (hi+0.05)/(lo+0.05)
W = (255, 255, 255); K = (0, 0, 0)
camBg = hx('1A1A1A'); acc = hx('F0B449'); accD = hx('D0913A'); ink = hx('2E2008'); rec = hx('E1573A')
t2 = lambda bg: over(W, .79, bg); t3 = lambda bg: over(W, .45, bg); ctl = lambda bg: over(W, .18, bg); line = lambda bg: over(W, .16, bg)
ctlK, ctlB = ctl(K), ctl(camBg)
dim = lambda c: over(K, .40, c)  # the system dim under a dialog, black 40%
sheet = over(hx('2C2C2E'), .95, K)
def hexs(c): return '#%02X%02X%02X' % c
rows = [
 ('Select / Cancel: accent on black (page, pinned row)', acc, K, 4.5),
 ('The count and "Tap to select": camText2 on black', t2(K), K, 4.5),
 ('Empty circle ring: camText2 on camBg', t2(camBg), camBg, 3),
 ('Empty circle ring on a pressed card (#2E2E2E)', t2(ctlK), ctlK, 3),
 ('Checked disc: accent on camBg', acc, camBg, 3),
 ('Checked disc on a pressed card: accent on #2E2E2E', acc, ctlK, 3),
 ('Check glyph: accentInk on accent', ink, acc, 3),
 ('Selected ring: accent on camBg (inside the card)', acc, camBg, 3),
 ('Selected ring: accent on black (outside the card)', acc, K, 3),
 ('Float label: accentInk on accent', ink, acc, 4.5),
 ('Float label pressed: accentInk on accentDark', ink, accD, 4.5),
 ('Float face against the page: accent on black', acc, K, 3),
 ('Float face over a card: accent on camBg', acc, camBg, 3),
 ('Delete label and outline: rec on black', rec, K, 4.5),
 ('Delete pressed (70%, momentary, as built): rec 70% on black', over(rec, .7, K), K, 0),
 ('Delete disabled (45%): rec 45% on black (exempt: inactive)', over(rec, .45, K), K, 0),
 ('Script disabled in Select mode: accent 45% on black (exempt: inactive)', over(acc, .45, K), K, 0),
 ('IconTile glyph: accent on #2E2E2E', acc, ctlK, 3),
 ('Empty words: camText2 on black', t2(K), K, 4.5),
 ('Hairlines: camLine on black (decoration)', line(K), K, 0),
 ('Card on black: camBg (surface, decoration)', camBg, K, 0),
 ('Pressed card face #2E2E2E on black (surface)', ctlK, K, 0),
 ('Not chosen: camText3 ring on camBg', t3(camBg), camBg, 3),
 ('Not chosen: rec on camBg (a floating Delete with a camBg face)', rec, camBg, 4.5),
 ('Under the dim: accent float 40% dimmed on black', dim(acc), K, 0),
 ('Dialog: system red #FF453A on the sheet (system)', hx('FF453A'), sheet, 4.5),
 ('Dialog: Cancel accent on the sheet (tint)', acc, sheet, 4.5),
 ('Dialog: title and message #EBEBF5 60% on the sheet (system)', over(hx('EBEBF5'), .6, sheet), sheet, 4.5),
]
for name, a, b, need in rows:
    r = cr(a, b); verdict = 'n/a' if need == 0 else ('pass' if r >= need else 'FAIL')
    print(f'{name:66s} {hexs(a)} on {hexs(b)}  {r:6.2f}  needs {need if need else "-"}  {verdict}')
