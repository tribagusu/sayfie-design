"""Sayfie round 3b: the +15% icon face, and the pop-out symbol whose quote-mark eye tips break the top of the sticker tile."""
import math
import pathops
from pathkit import P, mat
from r3 import placed, main_face, polygons, max_radius, icon_parts
from marks import a_plate

ICON_SCALE = 1.15          # approved: the app-icon face, 15% larger than round 3
POP_OUT = 5.0              # how far the eye tips break out of the tile's edge, on the 100 grid
RIM = 2.4                  # die-cut rim around the tips where they leave the tile
SYM_BOTTOM_MARGIN = None   # filled in below: round 3's gap under the mouth, kept


# ------------------------------------------------------------------------------------------
# pathkit <-> skia pathops
# ------------------------------------------------------------------------------------------
def to_sk(p):
    s = pathops.Path(); open_ = False
    for op, pts in p.ops:
        if op == 'M':
            if open_: s.close()
            s.moveTo(*pts[0]); open_ = True
        elif op == 'L': s.lineTo(*pts[0])
        elif op == 'C': s.cubicTo(*pts[0], *pts[1], *pts[2])
        elif op == 'Z': s.close(); open_ = False
    return s


def from_sk(s):
    q = P()
    for verb, pts in s.segments:
        if verb == 'moveTo': q.M(*pts[0])
        elif verb == 'lineTo': q.L(*pts[0])
        elif verb == 'curveTo': q.C(*pts[0], *pts[1], *pts[2])
        elif verb == 'qCurveTo':
            for i in range(len(pts) - 1):
                c = pts[i]
                e = pts[i + 1] if i == len(pts) - 2 else ((pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2)
                q.Q(*c, *e)
        elif verb == 'closePath': q.Z()
    return q


def op(a, b, kind):
    return pathops.op(a, b, kind, fix_winding=True)


def union(*ps):
    out = ps[0]
    for p in ps[1:]: out = op(out, p, pathops.PathOp.UNION)
    return out


def stroked(s, width):
    t = pathops.Path(); t.addPath(s)
    t.stroke(width, pathops.LineCap.ROUND_CAP, pathops.LineJoin.ROUND_JOIN, 4)
    t.convertConicsToQuads()
    return t


def dilate(s, r):
    return union(s, stroked(s, 2 * r))


def erode(s, r):
    return op(s, stroked(s, 2 * r), pathops.PathOp.DIFFERENCE)


# ------------------------------------------------------------------------------------------
# The symbol
# ------------------------------------------------------------------------------------------
PLATE = a_plate()
PLATE_POLY = polygons(PLATE)[0]
PLATE_SK = to_sk(PLATE)


def outside_distance(pt):
    """How far a point lies outside the tile (0 if inside)."""
    if PLATE_SK.contains(pt): return 0.0
    best = 1e9
    for (x0, y0), (x1, y1) in zip(PLATE_POLY, PLATE_POLY[1:] + PLATE_POLY[:1]):
        dx, dy = x1 - x0, y1 - y0; L = dx * dx + dy * dy
        t = max(0, min(1, ((pt[0] - x0) * dx + (pt[1] - y0) * dy) / L)) if L else 0
        best = min(best, math.dist(pt, (x0 + t * dx, y0 + t * dy)))
    return best


def overshoot(parts):
    return max(outside_distance(pt) for poly in polygons(dict(parts)['eyes']) for pt in poly)


def contained_face():
    """Round 3's symbol face: the face centred on the tilted tile, everything inside."""
    return placed(main_face(), size=100, height=0.6, lift=0.012)[0]


def _bottom(parts):
    return max(p.bounds()[3] for _, p in parts)


def _grow_lift(base, k, target):
    b = bounds_of([p for _, p in base]); cx, cy = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2
    g = [(n, p.transformed((k, 0, 0, k, cx * (1 - k), cy * (1 - k)))) for n, p in base]
    lo, hi = -10.0, 40.0
    for _ in range(40):
        mid = (lo + hi) / 2
        if overshoot([(n, p.transformed(mat(1, 0, -mid))) for n, p in g]) < target: lo = mid
        else: hi = mid
    return [(n, p.transformed(mat(1, 0, -hi))) for n, p in g], hi


POP_SCALE = 1.35  # the face on the sticker grows 35% and lifts; see the round 3b page for 1.25 / 1.44


def pop_face(target=POP_OUT, k=POP_SCALE):
    """The face jumps up and comes forward: it grows about its centre and lifts until the eye tips break out of the
    tile's top edge by `target`. At 1.35x the face is big on the tile and the gap under the mouth stays close to
    round 3's; lifting alone would leave an empty chin, and 1.44x (round 3's exact chin) crowds the sides."""
    return _grow_lift(contained_face(), k, target)


def die_cut(parts, rim=RIM, fillet=1.6):
    """The sticker outline: the tile, plus a thin rim that wraps the eye tips where they leave it,
    with the inside corners filleted the way a die-cut sticker is."""
    eyes = to_sk(dict(parts)['eyes'])
    u = union(PLATE_SK, dilate(eyes, rim))
    return from_sk(erode(dilate(u, fillet), fillet))


def symbol_geometry(kind='pop'):
    """Returns (tile outline P, face parts). kind: 'contained' (round 3) | 'pop' | 'bare' (tips with no rim)."""
    if kind == 'contained': return PLATE, contained_face()
    parts, _ = pop_face()
    return (PLATE if kind == 'bare' else die_cut(parts)), parts


def bounds_of(ps):
    bs = [p.bounds() for p in ps]
    return min(b[0] for b in bs), min(b[1] for b in bs), max(b[2] for b in bs), max(b[3] for b in bs)


if __name__ == '__main__':
    parts, k = pop_face()
    print('pop face grown', round(k, 3), 'overshoot', round(overshoot(parts), 2))
    print('contained overshoot', round(overshoot(contained_face()), 2))
    t, _ = symbol_geometry('pop'); print('die-cut bounds', [round(v, 1) for v in t.bounds()], 'plate', [round(v, 1) for v in PLATE.bounds()])
    print('icon +15% reach', round(max_radius(icon_parts(ICON_SCALE), (512, 512)), 1))
