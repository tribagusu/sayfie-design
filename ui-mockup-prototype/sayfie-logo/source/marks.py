"""The three Sayfie symbols, drawn on a 100 x 100 grid. Every shape is built from lines, arcs and cubic curves."""
import math
from pathkit import P, rot, mat, mul, bez_split, bez_line_t

# A - Quote face ---------------------------------------------------------------------------
TILT = -8

def _eye(cx, cy, r=8.4):
    """An opening quote mark: a round ball with a tail that rises up and to the right."""
    q = P()
    q.M(cx - r, cy)
    q.C(cx - r, cy - 12.5, cx - 3.5, cy - 21, cx + 7, cy - 25)
    q.C(cx + 3, cy - 19.5, cx + 1.5, cy - 14.5, cx + 2.6, cy - r + 0.4)
    q.arc(cx, cy, r, r, -72, 180)
    return q.Z()

def a_eyes():
    return (_eye(37.5, 41) + _eye(61.5, 41)).transformed(rot(TILT, 50, 50))

def a_mouth():
    m = P(); r = 5; x0, x1, y = 29, 71, 56; rx = (x1 - x0) / 2
    m.M(x0 + r, y).L(x1 - r, y)
    m.C(x1 - r * 0.45, y, x1, y + r * 0.45, x1, y + r)
    m.arc((x0 + x1) / 2, y + r, rx, 20, 0, 180)
    m.C(x0, y + r * 0.45, x0 + r * 0.45, y, x0 + r, y).Z()
    return m.transformed(rot(TILT, 50, 50))

def a_plate(r=27):
    """The tilted tile the face sits on in the symbol: the front-camera frame, held at an angle."""
    p = P(); k = 0.5523 * r
    p.M(r, 0).L(100 - r, 0).C(100 - r + k, 0, 100, r - k, 100, r).L(100, 100 - r)
    p.C(100, 100 - r + k, 100 - r + k, 100, 100 - r, 100).L(r, 100)
    p.C(r - k, 100, 0, 100 - r + k, 0, 100 - r).L(0, r).C(0, r - k, r - k, 0, r, 0).Z()
    return p.transformed(rot(TILT, 50, 50))

def a_symbol_features(scale=0.84):
    m = mul(mat(1, 50, 50), mul(mat(scale), mat(1, -50, -48.5)))
    return a_eyes().transformed(m), a_mouth().transformed(m)

# B - Hand up ------------------------------------------------------------------------------
def b_head():
    return P().circle(40, 36.5, 12.5)

def b_body(bottom=90):
    """Shoulders and one raised arm, as a single outline."""
    ax0, ay0, ax1, ay1, w = 60, 76, 71, 22, 7.6
    ux, uy = ax1 - ax0, ay1 - ay0; n = math.hypot(ux, uy); ux, uy = ux / n, uy / n
    px, py = -uy, ux
    ang = math.degrees(math.atan2(py, px))
    inner = ((ax0 - w * px, ay0 - w * py), (ax1 - w * px, ay1 - w * py))
    top = ((40, 59), (51, 59), (62, 62.5), (67.5, 70.5))
    t1 = bez_line_t(top, *inner); a, _ = bez_split(top, t1)
    oy = 66
    ox = ax1 + w * px + (oy - (ay1 + w * py)) / uy * ux
    b = P()
    b.M(12, bottom)
    b.C(12, 71, 24, 59, 40, 59)
    b.C(*a[1], *a[2], *a[3])
    b.L(*inner[1])
    b.arc(ax1, ay1, w, w, ang + 180, ang + 360)
    b.L(ox, oy)
    b.C(ox - ux * 9, oy - uy * 9, 73, oy + 10, 73, oy + 20)
    b.L(73, bottom)
    b.Z()
    return b

# C - Opening S ----------------------------------------------------------------------------
def _circ_x(c1, r1, c2, r2):
    (x1, y1), (x2, y2) = c1, c2
    d = math.hypot(x2 - x1, y2 - y1)
    a = (r1 * r1 - r2 * r2 + d * d) / (2 * d); h = math.sqrt(max(r1 * r1 - a * a, 0))
    xm, ym = x1 + a * (x2 - x1) / d, y1 + a * (y2 - y1) / d
    return [(xm + h * (y2 - y1) / d, ym - h * (x2 - x1) / d), (xm - h * (y2 - y1) / d, ym + h * (x2 - x1) / d)]

def c_s(tR=19, tr=7, bR=27, br=12, ct=31, ball=True, bx=1.5, a_top=-32):
    """One stroke: curled tight into a ball at the top, wide open and heavier at the bottom. One outline."""
    tc = (50, ct)
    bi = (50, ct + tR + br)
    bo = (50 + bx, ct + tr + bR)
    ang = lambda c, pt: math.degrees(math.atan2(pt[1] - c[1], pt[0] - c[0]))
    p = P()
    if not ball:
        p.arc(*tc, tR, tR, a_top, -270, move=True)
        p.arc(*bi, br, br, -90, 150)
        p.arc(*bo, bR, bR, 152, -90)
        p.arc(*tc, tr, tr, -270, a_top)
        return p.Z()
    rm = (tR + tr) / 2; rb = (tR - tr) / 2 * 1.05
    tb = math.radians(a_top - 2)
    B = (tc[0] + rm * math.cos(tb), tc[1] + rm * math.sin(tb))
    # where the ball meets the outer and inner edges, on the stroke side (smaller angle around tc)
    po = min(_circ_x(tc, tR, B, rb), key=lambda q: ang(tc, q))
    pi = min(_circ_x(tc, tr, B, rb), key=lambda q: ang(tc, q))
    ao, ai = ang(tc, po), ang(tc, pi)
    p.arc(*tc, tR, tR, ao, -270, move=True)
    p.arc(*bi, br, br, -90, 150)
    p.arc(*bo, bR, bR, 152, -90)
    p.arc(*tc, tr, tr, -270, ai)
    bi_a, bo_a = ang(B, pi), ang(B, po)
    # go round the outside of the ball, from the inner edge to the outer edge
    end = bo_a
    while end <= bi_a: end += 360
    mid = math.radians((bi_a + end) / 2)
    mpt = (B[0] + rb * math.cos(mid), B[1] + rb * math.sin(mid))
    if ang(tc, mpt) < a_top: end -= 360
    p.arc(*B, rb, rb, bi_a, end)
    return p.Z()

def c_s_word():
    """The wordmark S: same idea, less extreme, so it sits at cap height with Bricolage ExtraBold."""
    return c_s(tR=21, tr=5.5, bR=26.5, br=8.5, bx=1.2)

def c_tile(r=23):
    p = P(); k = 0.5523 * r
    p.M(r, 0).L(100 - r, 0).C(100 - r + k, 0, 100, r - k, 100, r).L(100, 100 - r)
    p.C(100, 100 - r + k, 100 - r + k, 100, 100 - r, 100).L(r, 100)
    p.C(r - k, 100, 0, 100 - r + k, 0, 100 - r).L(0, r).C(0, r - k, r - k, 0, r, 0).Z()
    return p
