# Every new pair in spec.md, WCAG 2.x, alphas composited on the named surface. Run: python3 -I contrast.py
def lin(c):
    c = c / 255
    return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
def L(rgb):
    r, g, b = rgb
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
def over(fg, a, bg):
    return tuple(round(f * a + b * (1 - a)) for f, b in zip(fg, bg))
def ratio(x, y):
    a, b = sorted((L(x), L(y)), reverse=True)
    return (a + 0.05) / (b + 0.05)
W, K = (255, 255, 255), (0, 0, 0)
camBg, accent = (0x1A, 0x1A, 0x1A), (0xF0, 0xB4, 0x49)
room = (0x1E, 0x1E, 0x1E)
t2 = lambda bg: over(W, 0.79, bg)
face434 = over(W, 0.18, camBg)
pairs = [
    ("White on Close / Mic, camBg 60% over a white wall", W, over(camBg, 0.6, W), 3),
    ("  (today's black 35% over a white wall)", W, over(K, 0.35, W), 3),
    ("White on a notice or the switch capsule, camBg 90% over white", W, over(camBg, 0.9, W), 4.5),
    ("White glyphs on the knob, black 60% over white", W, over(K, 0.6, W), 3),
    ("  (today's black 45% over white)", W, over(K, 0.45, W), 3),
    ("Countdown number on a camBg 60% disc over white", W, over(camBg, 0.6, W), 3),
    ("Words in the box over Darkness 60% on white", W, over(K, 0.6, W), 4.5),
    ("Window edge: white against a dark room (#1E1E1E)", W, room, 3),
    ("Window line: black 45% against a white wall", over(K, 0.45, W), W, 3),
    ("Window line against the white edge on a white wall", over(K, 0.45, W), W, 3),
    ("Status words over the shade (black 45%) on white", W, over(K, 0.45, W), 3),
    ("Selection: white against its black edges", W, K, 3),
    ("Dashed outline: white against its black 60% edge on white", W, over(K, 0.6, W), 3),
    ("Layout tile label, white on camControl over camBg", W, face434, 4.5),
    ("Layout tile sub-label, camText2 on the tile", t2(face434), face434, 4.5),
    ("Chosen ring and glyph, accent on the tile", accent, face434, 3),
    ("Unchosen glyph, white on the tile", W, face434, 3),
    ("Size segmented, other words camText2 on camControl over camBg", t2(face434), face434, 4.5),
    ("Size segmented, chosen word camBg on white", camBg, W, 4.5),
    ("Short pane sentence and kept line, camText2 on camBg", t2(camBg), camBg, 4.5),
    ("The line in the pane, camText2 on camBg", t2(camBg), camBg, 4.5),
    ("Stopped-camera line, camText2 on black", t2(K), K, 4.5),
    ("Its glyph, accent on black", accent, K, 3),
    ("Dual badge glyph, white on black 60% over white", W, over(K, 0.6, W), 3),
    ("Strip label camText2 on camBg (Layout tile, unchanged)", t2(camBg), camBg, 4.5),
]
for name, a, b, need in pairs:
    r = ratio(a, b)
    print(f"{r:6.2f}  needs {need:<3}  {'pass' if r >= need else 'FAIL'}  {name}  ({'#%02X%02X%02X' % b})")
