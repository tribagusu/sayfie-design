"""Find arm angles that put the cuff (wrist) at a wanted place. Same maths as components/poser.js. Local only.
(copied from fie-pose-library-v1/src/tools/solve_pose.py; paths now design-system/poses/v1)
usage: solve_pose.py <L|R> <x> <y> [fs=1] [us=1]     x, y in BODY px (300 x 904 cut-out; his chin is near 152, 140)
prints the solutions (elbow on either side) with the forearm direction, so wr can be chosen for the hand."""
import json, math, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)   # design-system/poses/v1
HB = json.loads(open(os.path.join(ROOT, 'character/src/halfbody.js')).read().split('window.HALFBODY = ', 1)[1].rstrip().rstrip(';'))
PA = json.load(open(os.path.join(ROOT, 'assets/manifest.json')))
side, tx, ty = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); fs = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0; us = float(sys.argv[5]) if len(sys.argv) > 5 else 1.0
arm, m = HB['arms'][side], PA['arms'][side]; sgn = -1 if side == 'L' else 1
S, E, Wr, Ec, cuff = arm['shoulder'], arm['elbow'], arm['wrist'], m['elbowC'], m['cuff']
def unit(a, b): d = (b[0] - a[0], b[1] - a[1]); l = math.hypot(*d); return (d[0] / l, d[1] / l)
def rot(x, y, c, a): cs, sn = math.cos(a), math.sin(a); dx, dy = x - c[0], y - c[1]; return (c[0] + dx * cs - dy * sn, c[1] + dx * sn + dy * cs)
f, u = unit(E, Wr), unit(S, E); foreLen = (cuff[0] - Ec[0]) * f[0] + (cuff[1] - Ec[1]) * f[1]; tEc = (Ec[0] - S[0]) * u[0] + (Ec[1] - S[1]) * u[1]
def fore(x, y, sh, el, shorten=False):
    X, Y = x + f[0] * (fs - 1) * foreLen, y + f[1] * (fs - 1) * foreLen
    X, Y = rot(X, Y, Ec, sgn * el); X += u[0] * tEc * (us - 1); Y += u[1] * tEc * (us - 1)
    return rot(X, Y, S, sgn * sh)
best = []
for i in range(-130, 131):
    sh = i * 0.01
    for j in range(-160, 420):
        el = j * 0.01; c = fore(cuff[0], cuff[1], sh, el); d = math.hypot(c[0] - tx, c[1] - ty)
        if d < 1.2: best.append((d, sh, el))
seen = []
for d, sh, el in sorted(best):
    if all(abs(sh - a) > 0.15 or abs(el - b) > 0.3 for a, b in seen):
        seen.append((sh, el)); e = fore(Ec[0], Ec[1], sh, el); c = fore(cuff[0], cuff[1], sh, el); c2 = fore(cuff[0] + f[0] * 10, cuff[1] + f[1] * 10, sh, el)
        ang = math.degrees(math.atan2(c2[0] - c[0], -(c2[1] - c[1])))
        print(f'sh {sh:+.2f}  el {el:+.2f}   elbow at ({e[0]:.0f}, {e[1]:.0f})   forearm points {ang:+.0f} deg from up (+ = screen right)   miss {d:.1f} px')
if not seen: print('not reachable with this fs / us')
