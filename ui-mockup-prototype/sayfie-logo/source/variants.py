"""Quote face, round 2: alternative eyes and mouths, all on the same 100 grid, tilt and icon placement as round 1."""
import math
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from pathkit import P, rot, mat, mul
from marks import TILT, a_eyes, a_mouth
from glyphs import instance_k
from words import _rec_to_P

T = rot(TILT, 50, 50)
EYE_L, EYE_R, EYE_Y = 37.5, 61.5, 41


def join(ps):
    q = P()
    for p in ps: q = q + p
    return q


def capsule(c1, r1, c2, r2):
    """Hull of two circles: a tapered stroke with round ends."""
    (x1, y1), (x2, y2) = c1, c2
    d = math.hypot(x2 - x1, y2 - y1); ux, uy = (x2 - x1) / d, (y2 - y1) / d
    s = (r1 - r2) / d; c = math.sqrt(1 - s * s)
    nr = (s * ux - c * uy, s * uy + c * ux)
    nl = (s * ux + c * uy, s * uy - c * ux)
    ang = lambda n: math.degrees(math.atan2(n[1], n[0]))
    ar, al = ang(nr), ang(nl)
    p = P()
    p.M(x1 + r1 * nl[0], y1 + r1 * nl[1])
    p.L(x2 + r2 * nl[0], y2 + r2 * nl[1])
    a1 = ar
    while a1 < al: a1 += 360
    while a1 - al > 360: a1 -= 360
    p.arc(x2, y2, r2, r2, al, a1)
    p.L(x1 + r1 * nr[0], y1 + r1 * nr[1])
    a2 = al
    while a2 < ar: a2 += 360
    p.arc(x1, y1, r1, r1, ar, a2)
    return p.Z()


def band(cx, cy, R, w, a0, a1):
    """A thick arc with round caps (a0 < a1, screen angles)."""
    rad = math.radians
    p = P()
    p.arc(cx, cy, R + w, R + w, a0, a1, move=True)
    p.arc(cx + R * math.cos(rad(a1)), cy + R * math.sin(rad(a1)), w, w, a1, a1 + 180)
    p.arc(cx, cy, R - w, R - w, a1, a0)
    p.arc(cx + R * math.cos(rad(a0)), cy + R * math.sin(rad(a0)), w, w, a0 + 180, a0 + 360)
    return p.Z()


def rrect(x0, y0, x1, y1, r):
    k = 0.5523 * r; p = P()
    p.M(x0 + r, y0).L(x1 - r, y0).C(x1 - r + k, y0, x1, y0 + r - k, x1, y0 + r).L(x1, y1 - r)
    p.C(x1, y1 - r + k, x1 - r + k, y1, x1 - r, y1).L(x0 + r, y1)
    p.C(x0 + r - k, y1, x0, y1 - r + k, x0, y1 - r).L(x0, y0 + r).C(x0, y0 + r - k, x0 + r - k, y0, x0 + r, y0).Z()
    return p


def ellipse(cx, cy, rx, ry):
    return P().arc(cx, cy, rx, ry, 0, 360, move=True).Z()


def quote66(cx, cy, r=8.4, tail=(7, 25), bend=1.0):
    """Round 1's eye, with the ball size and tail reach exposed."""
    tx, ty = tail
    q = P()
    q.M(cx - r, cy)
    q.C(cx - r, cy - r * 1.49 * bend, cx - 3.5 * r / 8.4, cy - ty * 0.84, cx + tx, cy - ty)
    q.C(cx + tx - 4, cy - ty + 5.5, cx + 1.5, cy - r - 6.1 * r / 8.4, cx + r * 0.31, cy - r + 0.4)
    q.arc(cx, cy, r, r, -72, 180)
    return q.Z()


def face(eyes, mouth):
    return eyes.transformed(T), mouth.transformed(T)


# Eyes -------------------------------------------------------------------------------------
def e_round1():
    return a_eyes().transformed(rot(-TILT, 50, 50))


def e_typeset(font='jakarta', axes=(('wght', 800),)):
    """A typeset opening quote (Plus Jakarta Sans, the UI face), so the eyes are real punctuation."""
    f = instance_k(font, axes)
    gs = f.getGlyphSet(); name = f.getBestCmap()[0x201C]
    rp = DecomposingRecordingPen(gs); gs[name].draw(TransformPen(rp, (1, 0, 0, -1, 0, 0)))
    g = _rec_to_P(rp.value)
    x0, y0, x1, y1 = g.bounds(); k = 34 / (y1 - y0)
    return g.transformed((k, 0, 0, k, 49.5 - (x0 + x1) / 2 * k, 49.4 - y1 * k))


def e_primes():
    """Straight typewriter quotes: tall, tapering, slightly slanted."""
    return join([capsule((x + 2.5, 22), 7.4, (x - 1.5, 44), 3.6) for x in (EYE_L, EYE_R)])


def e_closing():
    """A closing quote: the ball on top, the tail dropping away. The face looks up."""
    m = rot(180, 0, 0)
    out = []
    for x in (EYE_L, EYE_R):
        e = quote66(0, 0).transformed(m)
        out.append(e.transformed(mat(1, x, 24.6)))
    return join(out)


def e_big_ball():
    """Rounder, friendlier: big balls, short flicked tails."""
    return join([quote66(x, 41, r=11, tail=(6, 19), bend=0.8) for x in (EYE_L - 2.5, EYE_R + 2.5)])


def e_guillemets():
    """French quotation marks turned into laughing eyes: > <"""
    w = 3.9; out = []
    for x, s in ((EYE_L, 1), (EYE_R, -1)):
        tip = (x + 5.5 * s, 33); a = (x - 5 * s, 23); b = (x - 5 * s, 43)
        out += [capsule(a, w, tip, w), capsule(tip, w, b, w)]
    return join(out)


def e_wink():
    """One quote mark, one closed eye: the selfie wink."""
    return join([quote66(EYE_L, 41), band(EYE_R + 0.5, 42, 9, 4.8, 205, 335)])


# Mouths -----------------------------------------------------------------------------------
def m_round1():
    return a_mouth().transformed(rot(-TILT, 50, 50))


def m_bubble():
    """The mouth is a speech bubble."""
    b = rrect(31, 56, 69, 77, 10)
    tail = P().M(36, 73).L(47, 73).C(43, 79, 37, 83.5, 30.5, 86).C(34, 81.5, 35.5, 78, 36, 73).Z()
    return b + tail


def m_oh():
    return ellipse(50, 67.5, 9.5, 11.5)


def m_smile():
    return band(50, 49, 20, 4.6, 28, 152)


def m_pill():
    return rrect(33, 61, 67, 73, 6)


def m_laugh():
    """Round 1's mouth opened all the way: wider and deeper."""
    m = P(); r = 6; x0, x1, y = 26, 74, 55; rx = (x1 - x0) / 2
    m.M(x0 + r, y).L(x1 - r, y)
    m.C(x1 - r * 0.45, y, x1, y + r * 0.45, x1, y + r)
    m.arc((x0 + x1) / 2, y + r, rx, 24, 0, 180)
    m.C(x0, y + r * 0.45, x0 + r * 0.45, y, x0 + r, y).Z()
    return m


def m_side():
    """Talking out of one side: a smaller, lopsided open mouth."""
    p = P()
    p.M(38, 58).L(68, 56.5).C(71, 56.4, 72, 58.5, 71.2, 61.5).C(68.5, 73, 61, 79.5, 52.5, 79.5)
    p.C(44.5, 79.5, 38.5, 72, 35.4, 62.5).C(34.7, 60, 35.7, 58.1, 38, 58).Z()
    return p


EYES = [('Round 1', e_round1), ('Typeset', e_typeset), ('Bigger, rounder', e_big_ball), ('Straight primes', e_primes),
        ('Closing quote', e_closing), ('Guillemets', e_guillemets), ('Wink', e_wink)]
MOUTHS = [('Round 1', m_round1), ('Speech bubble', m_bubble), ('Oh', m_oh), ('Smile', m_smile),
          ('Pill', m_pill), ('Big laugh', m_laugh), ('Side talk', m_side)]

# Icon placement is fixed from round 1, so every variant sits at the same scale.
_fe, _fm = a_eyes(), a_mouth()
_b = [p.bounds() for p in (_fe, _fm)]
_x0, _y0, _x1, _y1 = min(b[0] for b in _b), min(b[1] for b in _b), max(b[2] for b in _b), max(b[3] for b in _b)
S = 1024 * 0.64 / (_y1 - _y0)
ICON_M = (S, 0, 0, S, 512 - (_x0 + _x1) / 2 * S, 512 - (_y0 + _y1) / 2 * S + 6)
