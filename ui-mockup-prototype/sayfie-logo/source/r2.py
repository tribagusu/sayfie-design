"""Sayfie icon, round 2: Voice up x Quote face. Geometry on the 100 grid."""
import math
from pathkit import P, rot, mat, mul
from variants import quote66, EYE_L, EYE_R
from marks import a_plate, TILT as PLATE_TILT


def d_mouth(x0, x1, y, depth, r=6):
    """Round 1's laughing mouth at any size: flat upper lip, softened corners, round bottom."""
    m = P(); rx = (x1 - x0) / 2
    m.M(x0 + r, y).L(x1 - r, y)
    m.C(x1 - r * 0.45, y, x1, y + r * 0.45, x1, y + r)
    m.arc((x0 + x1) / 2, y + r, rx, depth - r, 0, 180)
    m.C(x0, y + r * 0.45, x0 + r * 0.45, y, x0 + r, y).Z()
    return m


def tongue(x0, x1, y, depth, r=6, rim=4.8, span=50, height=0.2, dip=1.4):
    """The tongue: the bottom of the mouth's inside, inset by an ink rim, with a soft two-lobed top.
    span: half-angle of the tongue around the bottom of the mouth. height: rise of the lobes above the
    tongue's ends, as a share of the inner depth."""
    cx, cy = (x0 + x1) / 2, y + r
    rx, ry = (x1 - x0) / 2 - rim, depth - r - rim
    a = math.radians(90 - span)
    R = (cx + rx * math.cos(a), cy + ry * math.sin(a))
    L = (cx - rx * math.cos(a), R[1])
    yp = R[1] - height * (depth - rim)
    px = rx * 0.44
    t = P()
    t.arc(cx, cy, rx, ry, 90 - span, 90 + span, move=True)
    t.C(L[0] + rx * 0.02, L[1] - (L[1] - yp) * 0.75, cx - px - rx * 0.26, yp, cx - px, yp)
    t.C(cx - px + rx * 0.2, yp, cx - rx * 0.13, yp + dip, cx, yp + dip)
    t.C(cx + rx * 0.13, yp + dip, cx + px - rx * 0.2, yp, cx + px, yp)
    t.C(cx + px + rx * 0.26, yp, R[0] - rx * 0.02, R[1] - (R[1] - yp) * 0.75, *R)
    return t.Z()


class Mark:
    """One candidate: total head tilt (degrees, counter-clockwise) and a mouth size."""
    def __init__(self, key, tilt, w, depth, eye_y=41, mouth_y=56, label='', tongue_kw=None):
        self.key, self.tilt, self.w, self.depth, self.label = key, tilt, w, depth, label
        x0, x1 = 50 - w / 2, 50 + w / 2
        m = rot(-tilt, 50, 52)
        self.eyes = (quote66(EYE_L, eye_y) + quote66(EYE_R, eye_y)).transformed(m)
        self.mouth = d_mouth(x0, x1, mouth_y, depth).transformed(m)
        self.tongue = tongue(x0, x1, mouth_y, depth, **(tongue_kw or {})).transformed(m)

    def parts(self):
        return [('eyes', self.eyes), ('mouth', self.mouth), ('tongue', self.tongue)]

    def bounds(self):
        bs = [p.bounds() for _, p in self.parts()]
        return min(b[0] for b in bs), min(b[1] for b in bs), max(b[2] for b in bs), max(b[3] for b in bs)


SAF, INK, DARK, WHITE = '#f0b449', '#1a1300', '#1d1910', '#ffffff'
APPEARANCES = {  # background, eyes, mouth, tongue. The tongue is always the background colour, a layer of its own.
    'default': (SAF, INK, INK, SAF),
    'dark': (DARK, SAF, SAF, DARK),
    'tinted': ('#000000', '#ffffff', '#ffffff', '#000000'),
}
ICON_S = 9.6


def icon_matrix(mk, scale=1.0, fill=None):
    x0, y0, x1, y1 = mk.bounds(); s = ICON_S * scale if fill is None else fill * 1024 / max(x1 - x0, y1 - y0)
    return (s, 0, 0, s, 512 - (x0 + x1) / 2 * s, mk.cy - (y0 + y1) / 2 * s * 1 + (512 - mk.cy) * (1 - scale))


def icon_layers(mk, scale=1.0, fill=None):
    m = icon_matrix(mk, scale, fill)
    return [(n, p.transformed(m)) for n, p in mk.parts()]


def icon_body(mk, mode='default', scale=1.0, fill=None):
    cols = APPEARANCES[mode]
    out = f'<rect width="1024" height="1024" fill="{cols[0]}"/>'
    for (n, p), c in zip(icon_layers(mk, scale, fill), cols[1:]):
        out += f'<path fill="{c}" d="{p.d()}"/>'
    return out


def symbol_parts(mk, k=0.86):
    """The face on round 1's tilted tile, for the 16 px favicon and the lockup."""
    plate = a_plate()
    x0, y0, x1, y1 = mk.bounds(); s = k * 64 / (y1 - y0)
    m = (s, 0, 0, s, 50 - (x0 + x1) / 2 * s, 50 - (y0 + y1) / 2 * s - 1.5)
    return [('plate', plate)] + [(n, p.transformed(m)) for n, p in mk.parts()]


CANDIDATES = []
SMALL_TONGUE = dict(rim=6.2, span=40, height=0.14, dip=0)


def _c(key, name, tilt, w, depth, cy, note):
    mk = Mark(key, tilt, w, depth); mk.name, mk.cy, mk.note = name, cy, note
    # 16 px master: same eyes and tilt, mouth a step deeper, thicker rim and a bigger tongue, face fills the tile
    mk.small = Mark(key + '-16', tilt, w + 2, depth + 4, tongue_kw=SMALL_TONGUE); mk.small.cy = 512
    CANDIDATES.append(mk); return mk
_c('a', 'Lift', 12, 46, 30, 500, '')
_c('b', 'Belt', 18, 50, 34, 492, '')
_c('c', 'Thrown back', 24, 54, 38, 484, '')


SMALL_FILL = 0.84
def favicon_body(mk, mode='default'):
    return icon_body(mk.small, mode, fill=SMALL_FILL)
