import math
def fmt(v):
    s = ('%.2f' % v).rstrip('0').rstrip('.')
    return '0' if s in ('-0', '') else s

class P:
    """Tiny path builder. Everything is stored as M/L/C/Z so any affine transform can be baked in."""
    def __init__(self): self.ops = []; self.cur = None
    def M(self, x, y): self.ops.append(('M', [(x, y)])); self.cur = (x, y); return self
    def L(self, x, y): self.ops.append(('L', [(x, y)])); self.cur = (x, y); return self
    def C(self, x1, y1, x2, y2, x, y): self.ops.append(('C', [(x1, y1), (x2, y2), (x, y)])); self.cur = (x, y); return self
    def Q(self, x1, y1, x, y):
        x0, y0 = self.cur
        return self.C(x0 + 2/3*(x1-x0), y0 + 2/3*(y1-y0), x + 2/3*(x1-x), y + 2/3*(y1-y), x, y)
    def Z(self): self.ops.append(('Z', [])); return self
    def arc(self, cx, cy, rx, ry, a0, a1, move=False):
        """Elliptical arc, angles in degrees, screen coords (0 = right, 90 = down). Goes from a0 to a1."""
        n = max(1, int(math.ceil(abs(a1 - a0) / 90 - 1e-9)))
        step = (a1 - a0) / n
        for i in range(n):
            t0 = math.radians(a0 + i*step); t1 = math.radians(a0 + (i+1)*step)
            k = 4/3 * math.tan((t1 - t0) / 4)
            p0 = (cx + rx*math.cos(t0), cy + ry*math.sin(t0)); p3 = (cx + rx*math.cos(t1), cy + ry*math.sin(t1))
            p1 = (p0[0] - k*rx*math.sin(t0), p0[1] + k*ry*math.cos(t0))
            p2 = (p3[0] + k*rx*math.sin(t1), p3[1] - k*ry*math.cos(t1))
            if i == 0:
                if move or self.cur is None: self.M(*p0)
                elif math.dist(self.cur, p0) > 1e-6: self.L(*p0)
            self.C(*p1, *p2, *p3)
        return self
    def circle(self, cx, cy, r, ccw=False):
        return self.arc(cx, cy, r, r, 0, -360 if ccw else 360, move=True).Z()
    def transformed(self, m):
        a, b, c, d, e, f = m; q = P()
        for op, pts in self.ops:
            q.ops.append((op, [(a*x + c*y + e, b*x + d*y + f) for x, y in pts]))
        return q
    def bounds(self):
        xs = [x for _, pts in self.ops for x, _ in pts]; ys = [y for _, pts in self.ops for _, y in pts]
        return min(xs), min(ys), max(xs), max(ys)
    def d(self):
        out = []
        for op, pts in self.ops:
            out.append(op + ' '.join(fmt(x) + ' ' + fmt(y) for x, y in pts))
        return ''.join(out)
    def __add__(self, o): q = P(); q.ops = self.ops + o.ops; return q

def rot(deg, cx=0, cy=0):
    t = math.radians(deg); co, si = math.cos(t), math.sin(t)
    return (co, si, -si, co, cx - co*cx + si*cy, cy - si*cx - co*cy)
def mat(s=1, tx=0, ty=0): return (s, 0, 0, s, tx, ty)
def mul(m2, m1):
    a1, b1, c1, d1, e1, f1 = m1; a2, b2, c2, d2, e2, f2 = m2
    return (a2*a1 + c2*b1, b2*a1 + d2*b1, a2*c1 + c2*d1, b2*c1 + d2*d1, a2*e1 + c2*f1 + e2, b2*e1 + d2*f1 + f2)

def bez_pt(b, t):
    (x0, y0), (x1, y1), (x2, y2), (x3, y3) = b; u = 1 - t
    return (u**3*x0 + 3*u*u*t*x1 + 3*u*t*t*x2 + t**3*x3, u**3*y0 + 3*u*u*t*y1 + 3*u*t*t*y2 + t**3*y3)
def bez_split(b, t):
    p0, p1, p2, p3 = b
    l = lambda a, c: (a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t)
    a, bb, c = l(p0, p1), l(p1, p2), l(p2, p3); d, e = l(a, bb), l(bb, c); f = l(d, e)
    return (p0, a, d, f), (f, e, c, p3)
def bez_line_t(b, p, q):
    """Smallest t where cubic b crosses the infinite line p->q (bisection on sign change)."""
    side = lambda pt: (q[0] - p[0]) * (pt[1] - p[1]) - (q[1] - p[1]) * (pt[0] - p[0])
    N = 400; prev = side(bez_pt(b, 0))
    for i in range(1, N + 1):
        t = i / N; s = side(bez_pt(b, t))
        if (s > 0) != (prev > 0):
            lo, hi = (i - 1) / N, t
            for _ in range(50):
                mid = (lo + hi) / 2
                if (side(bez_pt(b, mid)) > 0) == (side(bez_pt(b, lo)) > 0): lo = mid
                else: hi = mid
            return (lo + hi) / 2
        prev = s
    return None
