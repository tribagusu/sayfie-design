# WCAG 2.x contrast for every pair full screen draws: python3 -I design/full-screen/scripts/contrast.py
def lin(c):
    c = c / 255
    return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
def lum(rgb):
    r, g, b = (lin(v) for v in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
def over(fg, a, bg):
    return tuple(fg[i] * a + bg[i] * (1 - a) for i in range(3))
def ratio(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)
W, K = (255, 255, 255), (0, 0, 0)
ACC = (0xF0, 0xB4, 0x49)
# the tokens' alphas as their hex bytes: camText2 C9, camText3 73, camLine 29, scrim 8C, scrubRail 4D
T2, T3, LN, SC, RL = 0xC9 / 255, 0x73 / 255, 0x29 / 255, 0x8C / 255, 0x4D / 255
scrimW = over(K, SC, W)          # the scrim over a pure white picture: the worst case
scrimK = K                          # the scrim over black
rows = [
    ("camText (time, Close, play, knob, played part) on the scrim over white", ratio(W, scrimW), 4.5),
    ("camText on black (the playback row in portrait, Close above the frame)", ratio(W, K), 4.5),
    ("camText2 on the scrim over white (rejected for the band)", ratio(over(W, T2, scrimW), scrimW), 4.5),
    ("accent on the scrim over white (rejected for the knob and played part)", ratio(ACC, scrimW), 3),
    ("scrubRail (white 30%) on the scrim over white", ratio(over(W, RL, scrimW), scrimW), 0),
    ("scrubRail (white 30%) on black", ratio(over(W, RL, K), K), 0),
    ("page slider's white 20% on black (for comparison)", ratio(over(W, 0.20, K), K), 0),
    ("played part (camText) against the unplayed scrubRail over white", ratio(W, over(W, RL, scrimW)), 0),
    ("the Close disc (scrim) against a white picture", ratio(scrimW, W), 0),
    ("camText2 on black (the couldn't-play message)", ratio(over(W, T2, K), K), 4.5),
    ("camText3 on black (the frame outline)", ratio(over(W, T3, K), K), 3),
    ("camText3 on black (disabled knob, played part, Play: exempt)", ratio(over(W, T3, K), K), 0),
    ("camLine on black (disabled rail: exempt)", ratio(over(W, LN, K), K), 0),
]
for name, r, need in rows:
    print(f"{r:6.2f}  {'needs ' + str(need) if need else 'decoration or exempt'}  {name}")
