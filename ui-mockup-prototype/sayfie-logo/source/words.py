import math
from fontTools.pens.recordingPen import RecordingPen, DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from glyphs import glyph, instance_k, metrics
from pathkit import P

def _pts(ax, ch, size, x, baseline):
    f = instance_k('bricolage', tuple(sorted(ax.items())))
    gs = f.getGlyphSet(); name = f.getBestCmap()[ord(ch)]
    s = size / f['head'].unitsPerEm; rp = RecordingPen()
    gs[name].draw(TransformPen(rp, (s, 0, 0, -s, x, baseline)))
    return [pt for op, args in rp.value for pt in args]

def _isect(p1, p2, p3, p4):
    x1, y1 = p1; x2, y2 = p2; x3, y3 = p3; x4, y4 = p4
    den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
    t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den
    return (x1 + t * (x2 - x1), y1 + t * (y2 - y1))

def custom_y(ax, size, x, baseline, desc=0.165, slope=-0.40, hook=0.045):
    """A y with straight arms built from Bricolage's own v, the right arm running on into a descender.
    Bricolage's stock y is a u with a hook, which makes 'Say' read as 'Sau'."""
    bl, tlo, tli, cl, cr, tri, tro, br = _pts(ax, 'v', size, x, baseline)
    yd = baseline + desc * size
    xo = lambda y: tro[0] + slope * (y - tro[1])
    xi = lambda y: tri[0] + slope * (y - tri[1])
    crotch = _isect(tli, cl, tri, (xi(baseline), baseline))
    J = _isect(tlo, bl, tri, (xi(baseline), baseline))
    y1 = yd - 0.07 * size
    Oend = (xo(yd) - hook * size, yd)
    p = P().M(*tlo).L(*tli).L(*crotch).L(*tri).L(*tro).L(xo(y1), y1)
    p.C(xo(y1) + slope * 0.045 * size, y1 + 0.045 * size, Oend[0] + 0.022 * size, yd, *Oend)
    p.L(xi(yd), yd)
    p.L(*J)
    return p.Z(), glyph('bricolage', ax, 'v', size, x, baseline)['adv']

def word(s, ax, size, x=0, baseline=0, kern=None, custom=None):
    """Returns (path P list as d strings, width). custom: {char: fn(ax,size,x,baseline)->(P, adv)}"""
    ds = []; cx = x
    custom = dict(custom or {}); custom.setdefault('y', custom_y)
    for i, ch in enumerate(s):
        if ch in custom:
            p, adv = custom[ch](ax, size, cx, baseline); ds.append(p.d())
        else:
            g = glyph('bricolage', ax, ch, size, cx, baseline); ds.append(g['d']); adv = g['adv']
        cx += adv + (kern or {}).get(i, 0) * size
    return ds, cx - x

def _contours(ax, ch, size, x, baseline):
    f = instance_k('bricolage', tuple(sorted(ax.items())))
    gs = f.getGlyphSet(); name = f.getBestCmap()[ord(ch)]
    s = size / f['head'].unitsPerEm; rp = DecomposingRecordingPen(gs)
    gs[name].draw(TransformPen(rp, (s, 0, 0, -s, x, baseline)))
    out, cur = [], []
    for op, args in rp.value:
        cur.append((op, args))
        if op in ('closePath', 'endPath'): out.append(cur); cur = []
    return out, gs[name].width * s

def _rec_to_P(rec):
    p = P()
    for op, args in rec:
        if op == 'moveTo': p.M(*args[0])
        elif op == 'lineTo': p.L(*args[0])
        elif op == 'curveTo': p.C(*args[0], *args[1], *args[2])
        elif op == 'qCurveTo':
            pts = list(args)
            # TrueType implied on-curve points between consecutive off-curve points
            for i in range(len(pts) - 1):
                c = pts[i]
                e = pts[i + 1] if i == len(pts) - 2 else ((pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2)
                p.Q(*c, *e)
        elif op in ('closePath', 'endPath'): p.Z()
    return p

def make_round_i(r_scale=1.0, lift=0.0, dx=0.0):
    """An i whose dot is a true circle (r_scale x the stem's half width), optionally lifted."""
    def fn(ax, size, x, baseline):
        cs, adv = _contours(ax, 'i', size, x, baseline)
        def top(c): return min(pt[1] for _, a in c for pt in a)
        cs.sort(key=top)
        dot, stem = cs[0], cs[1:]
        sp = [_rec_to_P(c) for c in stem]
        sx = [pt[0] for c in stem for _, a in c for pt in a]; stem_w = max(sx) - min(sx)
        dpts = [pt for _, a in dot for pt in a]
        cx = (min(p[0] for p in dpts) + max(p[0] for p in dpts)) / 2 + dx * size
        cy = (min(p[1] for p in dpts) + max(p[1] for p in dpts)) / 2 - lift * size
        r = stem_w / 2 * r_scale
        p = P()
        for q in sp: p = p + q
        return p + P().circle(cx, cy, r), adv
    return fn

def make_custom_s(shape, overshoot=0.016, sb=0.035, sx=1.0):
    """Use a symbol S (100-grid P) as the S of the wordmark, scaled to cap height."""
    def fn(ax, size, x, baseline):
        cap = metrics('bricolage', ax, size)['cap']
        x0, y0, x1, y1 = shape.bounds()
        k = cap * (1 + 2 * overshoot) / (y1 - y0)
        m = (k * sx, 0, 0, k, x + sb * size - x0 * k * sx, baseline + cap * overshoot - y1 * k)
        return shape.transformed(m), (x1 - x0) * k * sx + 2 * sb * size
    return fn
