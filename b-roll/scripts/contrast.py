"""WCAG 2.x contrast for the B-Roll slice: every new text and glyph pair spec.md lists, from the asset catalog's values (white alphas composited on the surface named)."""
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
camBg = hx('1A1A1A'); acc = hx('F0B449'); ink = hx('2E2008'); seg = hx('1A1A1A')
t2 = lambda bg: over(W, .79, bg); t3 = lambda bg: over(W, .45, bg); ctl = lambda bg: over(W, .18, bg); line = lambda bg: over(W, .16, bg)
block = ctl(K)           # a track block: camControl over black, #2E2E2E
row = ctl(camBg)         # the open row's face: camControl over camBg, #434343
onRow = ctl(row)         # a control face on the open row (segmented track, stepper halves, Fill), #656565
tile = ctl(camBg)        # a tile on a plain row (warning, placeholder): camControl over camBg, #434343
def hexs(c): return '#%02X%02X%02X' % c
rows = [
 ('Placed glyph on a block: camText on #2E2E2E', W, block, 3),
 ('Block number (unchanged): camText on #2E2E2E', W, block, 4.5),
 ('Segmented, chosen word and glyph: #1A1A1A on white', seg, W, 4.5),
 ('Segmented, other word and glyph: camText on the track (#656565), as drawn', W, onRow, 4.5),
 ('Not chosen: camText2 on the track (#656565), fails, so not used', t2(onRow), onRow, 4.5),
 ('Segmented chosen face against its track: white on #656565 (component)', W, onRow, 3),
 ('Layout / Size / Starts / Length labels: camText on the row (#434343)', W, row, 4.5),
 ('Layout line and Frame line: camText2 on the row (#434343)', t2(row), row, 4.5),
 ('Header detail "... Placed": camText2 on the row (#434343)', t2(row), row, 4.5),
 ('Size value: camText on the row (#434343)', W, row, 4.5),
 ('Stepper glyph: camText on a half (#656565)', W, onRow, 3),
 ('Stepper glyph at a limit: camText3 on #656565 (inactive, exempt)', t3(onRow), onRow, 0),
 ('Fill the empty area, enabled: camText on #656565', W, onRow, 4.5),
 ('Fill the empty area, disabled: camText3 on #656565 (inactive, exempt)', t3(onRow), onRow, 0),
 ('Adding / Downloading line: camText2 on camBg', t2(camBg), camBg, 4.5),
 ('x (stop adding, dismiss): camText2 on camBg', t2(camBg), camBg, 3),
 ('Progress fill: accent against its camLine track over camBg (#3C3C3C)', acc, line(camBg), 3),
 ('Progress fill: accent on camBg', acc, camBg, 3),
 ('Progress track: camLine on camBg (decoration, the fill carries it)', line(camBg), camBg, 0),
 ('Failure message: camText on camBg', W, camBg, 4.5),
 ('Try again: accent on camBg', acc, camBg, 4.5),
 ('Warning and placeholder glyphs: camText on a tile (#434343)', W, tile, 3),
 ('Hatched block edge: camText3 on black', t3(K), K, 3),
 ('Hatched block stripes: camControl on black (decoration, the edge carries it)', block, K, 0),
 ('Selection box: white against its black edge', W, K, 3),
 ('Dashed empty-area outline: camText3 on black', t3(K), K, 3),
 ('Add from Photos, disabled: camText3 on its face over camBg (inactive, exempt)', t3(row), row, 0),
 ('Add from Photos, primary (12f): accentInk on accent', ink, acc, 4.5),
 ('Add from Photos, primary face against camBg (component)', acc, camBg, 3),
 ('Empty sentence: camText on camBg', W, camBg, 4.5),
 ('No free stretch line: camText2 on camBg', t2(camBg), camBg, 4.5),
 ('Apply while adding: camText3 on camBg (inactive, exempt)', t3(camBg), camBg, 0),
 ('Frame outline (unchanged): camText3 on black', t3(K), K, 3),
]
for name, a, b, need in rows:
    r = cr(a, b); verdict = 'n/a' if need == 0 else ('pass' if r >= need else 'FAIL')
    print(f'{name:78s} {hexs(a)} on {hexs(b)}  {r:6.2f}  needs {need if need else "-"}  {verdict}')
