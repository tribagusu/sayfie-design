# WCAG 2.x contrast for the onboarding video pages and the Distance card.
def lin(c):
    c = c / 255
    return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
def lum(rgb): r, g, b = (lin(x) for x in rgb); return 0.2126 * r + 0.7152 * g + 0.0722 * b
def hx(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
def over(fg, a, bg): return tuple(round(f * a + b * (1 - a)) for f, b in zip(fg, bg))
def ratio(a, b): la, lb = sorted((lum(a), lum(b)), reverse=True); return (la + 0.05) / (lb + 0.05)
W, B = (255, 255, 255), (0, 0, 0)
camBg, acc, ink, wallTop = hx('1A1A1A'), hx('F0B449'), hx('2E2008'), hx('3A3024')
rows = [
    ('Title line, white on black', W, B, 4.5),
    ('Page 2 second line, white 79% on black', over(W, .79, B), B, 4.5),
    ('Next label, ink on saffron', ink, acc, 4.5),
    ('Dots, white 45% on black (non-text)', over(W, .45, B), B, 3),
    ('Pause glyph, white on black 55% over pure white (worst case)', W, over(B, .55, W), 3),
    ('Pause glyph, white on black 55% over the room wall (typical)', W, over(B, .55, wallTop), 3),
    ('Card eyebrow, saffron on camBg', acc, camBg, 4.5),
    ('Card "1 of 2", white 79% on camBg', over(W, .79, camBg), camBg, 4.5),
    ('Card title, white on camBg', W, camBg, 4.5),
    ('Distance check, ink on saffron disc', ink, acc, 3),
    ('Distance cross ring, white on room wall', W, wallTop, 3),
    ('Distance check disc, saffron on room wall', acc, wallTop, 3),
    ('Map card border and arcs, saffron on black (non-text)', acc, B, 3),
    ('Map land dots, white 24% on black (decorative, no minimum)', over(W, 0.24, B), B, 1),
]
for name, fg, bg, need in rows:
    r = ratio(fg, bg); print(f'{r:5.2f}  needs {need}  {"pass" if r >= need else "FAIL"}  {name}')
