# WCAG 2.x contrast for the Script and Listen mode design; colours are the sayfie-app.pen tokens, alpha composited over what sits under them.
def hx(h):
    h = h.lstrip('#'); a = int(h[6:8], 16) / 255 if len(h) == 8 else 1.0
    return [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)], a
def over(fg, bg):
    c, a = hx(fg); b, _ = hx(bg) if isinstance(bg, str) else (bg, 1)
    return [c[i] * a + b[i] * (1 - a) for i in range(3)]
def lum(c):
    f = lambda v: v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = map(f, c); return 0.2126 * r + 0.7152 * g + 0.0722 * b
def ratio(a, b):
    la, lb = sorted([lum(a), lum(b)], reverse=True); return (la + 0.05) / (lb + 0.05)
BLACK = hx('#000000')[0]; CAMBG = hx('#1A1A1A')[0]
chip = over('#FFFFFF2E', BLACK)
accent14 = over('#F0B44924', BLACK); accent20 = over('#F0B44933', BLACK)
rows = [
    ('Current sentence camText on black', over('#FFFFFF', BLACK), BLACK, 4.5),
    ('Other sentences camText2 on black', over('#FFFFFFC9', BLACK), BLACK, 4.5),
    ('Spoken word accentInk on accent', hx('#2E2008')[0], hx('#F0B449')[0], 4.5),
    ('Spoken word, increased contrast: accentInk on #FFC766', hx('#2E2008')[0], hx('#FFC766')[0], 4.5),
    ('Words line camText2 on black (Script)', over('#FFFFFFC9', BLACK), BLACK, 4.5),
    ('Edited sentence read: camText on accent 20% tint', over('#FFFFFF', BLACK), accent20, 4.5),
    ('Tint option: camText2 on accent 14% tint', over('#FFFFFFC9', BLACK), accent14, 4.5),
    ('Credits label camText2 on camControl chip', over('#FFFFFFC9', chip), chip, 4.5),
    ('Credits number camText on chip', hx('#FFFFFF')[0], chip, 4.5),
    ('Voice: prefix camText2 on chip', over('#FFFFFFC9', chip), chip, 4.5),
    ('Mode button glyph accent on camControl (non-text)', hx('#F0B449')[0], chip, 3.0),
    ('Save off camText3 on chip (disabled, exempt)', over('#FFFFFF73', chip), chip, 0),
    ('Edited underline accent 85% on black (non-text)', over('#F0B449D9', BLACK), BLACK, 3.0),
    ('New-sentence dashed underline camText3 on black (non-text)', over('#FFFFFF73', BLACK), BLACK, 3.0),
    ('Script button label camText on camControl over black', hx('#FFFFFF')[0], chip, 4.5),
    ('Dock times camText2 on camBg', over('#FFFFFFC9', CAMBG), CAMBG, 4.5),
]
if __name__ == '__main__':
    for name, fg, bg, need in rows:
        r = ratio(fg, bg); verdict = 'n/a' if need == 0 else ('pass' if r >= need else 'FAIL')
        print(f'{r:6.2f}:1  need {need:>3}  {verdict:4}  {name}')
