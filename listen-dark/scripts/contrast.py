"""WCAG 2.x contrast for listen-dark: every pair the spec lists, computed from the asset catalog's values."""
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
camBg = hx('1A1A1A'); acc = hx('F0B449'); accHC = hx('FFC766'); accD = hx('D0913A'); ink = hx('2E2008'); mint = hx('43A213'); rec = hx('E1573A')
t2 = lambda bg: over(W, .79, bg); t3 = lambda bg: over(W, .45, bg); ctl = lambda bg: over(W, .18, bg); line = lambda bg: over(W, .16, bg)
ctlK, ctlB = ctl(K), ctl(camBg)
def hexs(c): return '#%02X%02X%02X' % c
rows = [
 ('camText on black', W, K), ('camText2 on black', t2(K), K), ('camText3 on black', t3(K), K), ('accent on black', acc, K),
 ('camText on camBg', W, camBg), ('camText2 on camBg', t2(camBg), camBg), ('camText3 on camBg', t3(camBg), camBg), ('accent on camBg', acc, camBg),
 ('mint on camBg', mint, camBg), ('rec on camBg', rec, camBg),
 ('camText on #2E2E2E', W, ctlK), ('camText2 on #2E2E2E', t2(ctlK), ctlK), ('accent on #2E2E2E', acc, ctlK),
 ('camText on #434343', W, ctlB), ('camText2 on #434343', t2(ctlB), ctlB), ('accent on #434343', acc, ctlB), ('mint on #434343', mint, ctlB),
 ('camText3 on #434343', t3(ctlB), ctlB),
 ('accentInk on accent', ink, acc), ('accentInk on accentDark', ink, accD), ('accentInk on accent (Increase Contrast #FFC766)', ink, accHC),
 ('accent band on black', acc, K), ('accent (IC) band on black', accHC, K),
 ('today: accent 30% band on black', over(acc, .3, K), K), ('today: camText on the 30% band', W, over(acc, .3, K)),
 ('accent text next to camText (luminance step)', W, acc), ('accent text next to camText3', acc, t3(K)),
 ('camText vs camText2 (tone step)', W, t2(K)), ('camText2 vs camText3 (tone step)', t2(K), t3(K)), ('camText vs camText3 (tone step)', W, t3(K)),
 ('#1A1A1A on white (play glyph, chosen segment)', camBg, W), ('white disc on camBg', W, camBg), ('white chosen segment on #434343 track', W, ctlB),
 ('#434343 track on camBg', ctlB, camBg), ('#2E2E2E face on black', ctlK, K), ('camBg on black', camBg, K), ('camLine on camBg', line(camBg), camBg), ('camLine on black', line(K), K),
 ('camText2 on mint? (no)', t2(mint), mint), ('#1A1A1A on mint (Enhanced badge)', camBg, mint), ('camText on mint (no)', W, mint),
 ('camText2 on camBg (badge Basic face)', t2(camBg), camBg), ('camBg badge face on #434343 row', camBg, ctlB),
 ('accent 45% over camBg (Save disabled)', over(acc, .45, camBg), camBg), ('camText 45% over camBg (disabled)', over(W, .45, camBg), camBg),
 ('accent on #434343 (caret in the field)', acc, ctlB),
 ('camText2 on black 40% dim over camBg? n/a', t2(camBg), camBg),
]
for name, a, b in rows:
    print(f'{name:55s} {hexs(a)} on {hexs(b)}  {cr(a, b):6.2f}')
