"""Sayfie icon, round 3: the final mark. 12 degree tilt, large mouth, quote mark eyes. Geometry on the 100 grid."""
import math
from pathkit import P, rot, mat, mul
from variants import quote66
from r2 import d_mouth, tongue


def quote_eye(cx, cy, r=9.0, th=2.2, tx=0.62, waist=0.9):
    """An opening quotation mark, the 66 shape, built like a typeset one: a round head and a short tail
    that springs from the left of the head, curls over the top and ends in a blunt tip pointing right.
    r: head radius. th: tip height above the head's centre, in r. tx: tip x right of centre, in r.
    The tail only rises (th - 1) r above the head, so the mark stays as compact as a real quote."""
    T = (cx + tx * r, cy - th * r)
    a_in = math.radians(-70)
    J = (cx + r * math.cos(a_in), cy + r * math.sin(a_in))
    q = P()
    q.M(cx - r, cy)
    q.C(cx - r, cy - waist * r, T[0] - 1.25 * r, T[1] + 0.08 * r, T[0] - 0.12 * r, T[1])  # outer edge, over the top
    q.C(T[0] + 0.12 * r, T[1], T[0] + 0.2 * r, T[1] + 0.22 * r, T[0] + 0.06 * r, T[1] + 0.34 * r)  # blunt tip
    q.C(T[0] - 0.3 * r, T[1] + 0.62 * r, J[0] - 0.2 * r, J[1] - 0.32 * r, *J)  # inner edge, back into the head
    q.arc(cx, cy, r, r, -70, 180)
    return q.Z()


def eye_pair(kind, tilt, gap=24, y=41):
    """kind: 'r2' (round 2's eye) or 'r3' (the rebalanced quote mark). Rotated with the head."""
    m = rot(-tilt, 50, 52)
    if kind == 'r2':
        e = quote66(50 - gap / 2, y) + quote66(50 + gap / 2, y)
    else:
        e = quote_eye(50 - gap / 2, y + 1) + quote_eye(50 + gap / 2, y + 1)
    return e.transformed(m)


# ------------------------------------------------------------------------------------------
# Measuring
# ------------------------------------------------------------------------------------------
def polygons(p, n=24):
    """Flatten a path into closed polygons (one per subpath)."""
    out, cur, pos = [], None, None
    for op, pts in p.ops:
        if op == 'M': cur = [pts[0]]; out.append(cur); pos = pts[0]
        elif op == 'L': cur.append(pts[0]); pos = pts[0]
        elif op == 'C':
            (x0, y0), (x1, y1), (x2, y2), (x3, y3) = pos, *pts
            for i in range(1, n + 1):
                t = i / n; u = 1 - t
                cur.append((u**3*x0 + 3*u*u*t*x1 + 3*u*t*t*x2 + t**3*x3, u**3*y0 + 3*u*u*t*y1 + 3*u*t*t*y2 + t**3*y3))
            pos = pts[2]
    return out


def area_centroid(p):
    A = cx = cy = 0.0
    for poly in polygons(p):
        for (x0, y0), (x1, y1) in zip(poly, poly[1:] + poly[:1]):
            c = x0 * y1 - x1 * y0; A += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c
    return A / 2, cx / (3 * A) if A else 0, cy / (3 * A) if A else 0


def ink_centroid(parts):
    """Centre of the ink: eyes and mouth, minus the tongue (which is background colour)."""
    tot = sx = sy = 0.0
    for n, p in parts:
        a, x, y = area_centroid(p); a = abs(a) * (-1 if n == 'tongue' else 1)
        tot += a; sx += a * x; sy += a * y
    return sx / tot, sy / tot


def max_radius(parts, c):
    return max(math.dist(c, pt) for _, p in parts for poly in polygons(p) for pt in poly)


# ------------------------------------------------------------------------------------------
# The face
# ------------------------------------------------------------------------------------------
TILT = 12


class Face:
    def __init__(self, tilt=TILT, gap=24, eye_y=40, eye_r=9.0, mouth_y=58.5, w=48, depth=33, tongue_kw=None, eye_kw=None):
        m = rot(-tilt, 50, 55)
        ek = dict(r=eye_r, **(eye_kw or {}))
        self.eyes = (quote_eye(50 - gap / 2, eye_y, **ek) + quote_eye(50 + gap / 2, eye_y, **ek)).transformed(m)
        x0, x1 = 50 - w / 2, 50 + w / 2
        self.mouth = d_mouth(x0, x1, mouth_y, depth).transformed(m)
        self.tongue = tongue(x0, x1, mouth_y, depth, **(tongue_kw or {})).transformed(m)
        self.eye_bottom = eye_y + eye_r; self.mouth_top = mouth_y

    def parts(self):
        return [('eyes', self.eyes), ('mouth', self.mouth), ('tongue', self.tongue)]

    def bounds(self):
        bs = [p.bounds() for _, p in self.parts()]
        return min(b[0] for b in bs), min(b[1] for b in bs), max(b[2] for b in bs), max(b[3] for b in bs)


def placed(face, size=1024, height=0.62, lift=0.015):
    """Scale the face so it is `height` of the tile tall, then centre it optically. Horizontally on the ink's centre of
    mass, so the tilt does not push it sideways (the tilted bounding box would). Vertically on its height, lifted a touch
    above centre: the mass sits low in the mouth, so centring on mass would float the face to the top."""
    x0, y0, x1, y1 = face.bounds(); s = size * height / (y1 - y0)
    cx, _ = ink_centroid(face.parts())
    m = (s, 0, 0, s, size / 2 - cx * s, size / 2 - lift * size - (y0 + y1) / 2 * s)
    return [(n, p.transformed(m)) for n, p in face.parts()], m


# ------------------------------------------------------------------------------------------
# Small-size master (16 px favicon): same eyes and tilt, rounder heads, deeper mouth, thicker rim,
# a tongue sized to survive as 2 px, face larger on the tile.
# ------------------------------------------------------------------------------------------
SMALL = dict(w=51, depth=38, mouth_y=57.5, eye_r=9.8, tongue_kw=dict(rim=6.4, span=44, height=0.22, dip=0))
SMALL_HEIGHT = 0.82


def main_face(): return Face()
def small_face(): return Face(**SMALL)


def icon_parts(scale=1.0):
    return placed(main_face(), height=0.62 * scale, lift=0.015 * scale)[0]


def favicon_parts():
    return placed(small_face(), height=SMALL_HEIGHT, lift=0.0)[0]


# ------------------------------------------------------------------------------------------
# Wordmark i: round 1's round dot, or a dot that is the quote mark itself
# ------------------------------------------------------------------------------------------
from words import _contours, _rec_to_P


def make_quote_i(r_scale=1.08, drop=0.0):
    """An i whose dot is one opening quotation mark, tilted like the face. The head matches round 1's dot."""
    def fn(ax, size, x, baseline):
        cs, adv = _contours(ax, 'i', size, x, baseline)
        top = lambda c: min(pt[1] for _, a in c for pt in a)
        cs.sort(key=top); dot, stem = cs[0], cs[1:]
        sx = [pt[0] for c in stem for _, a in c for pt in a]; stem_w = max(sx) - min(sx)
        dpts = [pt for _, a in dot for pt in a]
        cx = (min(p[0] for p in dpts) + max(p[0] for p in dpts)) / 2
        dot_bottom = max(p[1] for p in dpts)
        r = stem_w / 2 * r_scale
        cy = dot_bottom - r + drop * size
        q = quote_eye(cx, cy, r).transformed(rot(-TILT, cx, cy))
        p = P()
        for c in stem: p = p + _rec_to_P(c)
        return p + q, adv
    return fn
