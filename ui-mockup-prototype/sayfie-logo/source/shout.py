"""Quote face, round 3: loud faces. Same 100 grid, tilt and icon placement as rounds 1 and 2."""
import math
from pathkit import P, rot, mat, mul
from variants import (join, capsule, band, rrect, ellipse, quote66, e_round1, e_guillemets, m_round1, m_laugh,
                      EYE_L, EYE_R, T, ICON_M)


def reversed_path(p):
    """The same outline wound the other way, so it cuts a hole under the nonzero fill rule."""
    subs, cur = [], None
    for op, pts in p.ops:
        if op == 'M': cur = [pts[0], []]; subs.append(cur)
        elif op in ('L', 'C'): cur[1].append((op, pts))
    q = P()
    for start, segs in subs:
        ends = [start] + [s[1][-1] for s in segs]
        q.M(*ends[-1])
        for i in range(len(segs) - 1, -1, -1):
            op, pts = segs[i]
            if op == 'L': q.L(*ends[i])
            else: q.C(*pts[1], *pts[0], *ends[i])
        q.Z()
    return q


def flip_x(p, cx):
    return p.transformed((-1, 0, 0, 1, 2 * cx, 0))


def d_mouth(x0, x1, y, depth, r=6):
    """Round 1's mouth shape at any size: flat top, round bottom."""
    m = P(); rx = (x1 - x0) / 2
    m.M(x0 + r, y).L(x1 - r, y)
    m.C(x1 - r * 0.45, y, x1, y + r * 0.45, x1, y + r)
    m.arc((x0 + x1) / 2, y + r, rx, depth - r, 0, 180)
    m.C(x0, y + r * 0.45, x0 + r * 0.45, y, x0 + r, y).Z()
    return m


def tongue(cx, y_top, y_bot, rx):
    """A tongue cut out of the bottom of a mouth: a dome with a flat underside."""
    t = P()
    t.M(cx - rx, y_bot - 1.5)
    t.C(cx - rx, y_top + (y_bot - y_top) * 0.15, cx - rx * 0.55, y_top, cx, y_top)
    t.C(cx + rx * 0.55, y_top, cx + rx, y_top + (y_bot - y_top) * 0.15, cx + rx, y_bot - 1.5)
    t.C(cx + rx, y_bot - 0.6, cx + rx - 0.8, y_bot, cx + rx - 1.6, y_bot)
    t.L(cx - rx + 1.6, y_bot)
    t.C(cx - rx + 0.8, y_bot, cx - rx, y_bot - 0.6, cx - rx, y_bot - 1.5).Z()
    return reversed_path(t)


def yell_mouth():
    """Tall, open, a little wider at the bottom: the shape of a yell."""
    m = P()
    m.M(41, 51).L(59, 51).C(63.5, 51, 66.2, 53.2, 67.2, 57.5).L(71.2, 77)
    m.C(72.8, 84.5, 68.2, 89, 61.5, 89).L(38.5, 89).C(31.8, 89, 27.2, 84.5, 28.8, 77).L(32.8, 57.5)
    m.C(33.8, 53.2, 36.5, 51, 41, 51).Z()
    return m


def squeeze_eyes(w=4.5):
    """> <, squeezed shut with the effort of shouting."""
    out = []
    for x, s in ((EYE_L - 1, 1), (EYE_R + 1, -1)):
        tip = (x + 6 * s, 32); a = (x - 5.5 * s, 21); b = (x - 5.5 * s, 42)
        out += [capsule(a, w, tip, w), capsule(tip, w, b, w)]
    return join(out)


def sound_arcs(cx, cy, radii, w=2.9, a0=-38, a1=38):
    return join([band(cx, cy, r, w, a0, a1) for r in radii])


def burst(cx, cy, rx, ry, n=11, depth=0.26, phase=-90):
    """A shout balloon: a spiky speech bubble."""
    p = P()
    for i in range(2 * n):
        a = math.radians(phase + i * 180 / n)
        k = 1 if i % 2 == 0 else 1 - depth
        pt = (cx + rx * k * math.cos(a), cy + ry * k * math.sin(a))
        (p.M if i == 0 else p.L)(*pt)
    return p.Z()


# Faces ------------------------------------------------------------------------------------
# Each returns (path, extra transform applied before the shared tilt).
def f_shout():
    return squeeze_eyes() + yell_mouth() + tongue(50, 74, 85.5, 13.5)


def f_scream():
    eyes = join([quote66(x, 33, r=9.4, tail=(6, 19)) for x in (EYE_L - 2, EYE_R + 2)])
    return eyes + ellipse(50, 68, 10.5, 17)


def f_megaphone():
    m = P()
    m.M(32, 61.5).L(60.5, 52.2).C(67, 50.2, 71.5, 55.5, 71.5, 65.5).C(71.5, 75.5, 67, 80.8, 60.5, 78.8)
    m.L(32, 69.5).C(28.8, 68.4, 28.8, 62.6, 32, 61.5).Z()
    return e_round1() + m + sound_arcs(57, 65.5, (24, 32), a0=-34, a1=34)


def f_too_loud():
    """A mouth so big it runs off the bottom of the frame."""
    return e_round1().transformed(mat(1, 0, -3)) + d_mouth(21, 79, 54, 52, r=7)


def f_sound_lines():
    lines = []
    for a in (-172, -150, -128, -52, -30, -8):
        t = math.radians(a)
        lines.append(capsule((50 + 42 * math.cos(t), 50 + 42 * math.sin(t)), 2.9,
                             (50 + 49 * math.cos(t), 50 + 49 * math.sin(t)), 2.9))
    return e_round1() + d_mouth(28, 72, 55, 30) + join(lines)


def f_fierce():
    """Quote marks flaring outwards like raised brows, mouth wide on an AH."""
    eyes = flip_x(quote66(EYE_L, 41), EYE_L) + quote66(EYE_R, 41)
    m = rrect(27, 53, 73, 87, 13) + tongue(50, 72, 83, 13)
    return eyes + m


def f_voice_up():
    """Head thrown back, eyes shut, belting it out."""
    eyes = join([band(x, 40, 8.2, 4.5, 200, 340) for x in (EYE_L - 1, EYE_R + 1)])
    face = eyes + d_mouth(31, 69, 52, 34, r=6) + tongue(50, 74, 82, 9)
    return face.transformed(mul(mat(1, 0, -4), rot(-14, 50, 55)))


def f_burst():
    return e_round1() + burst(50, 68, 24, 17, n=9, depth=0.3)


FACES = [
    ('Shout', f_shout, 'Eyes squeezed shut, mouth wide open, tongue showing. The classic yell.'),
    ('Scream', f_scream, 'Wide eyes, a tall O. Surprised, then loud.'),
    ('Megaphone', f_megaphone, 'The mouth is a megaphone, and the sound comes out of it.'),
    ('Too loud to fit', f_too_loud, 'A mouth so big it runs off the bottom of the frame.'),
    ('Sound lines', f_sound_lines, 'A comic book shout: the whole head is ringing.'),
    ('Fierce', f_fierce, 'The quote marks flare up like raised brows. Determined, not just loud.'),
    ('Voice up', f_voice_up, 'Head thrown back, eyes shut, belting it out. The most joyful.'),
    ('Shout bubble', f_burst, 'The spiky balloon comics use for shouting, as the mouth.'),
]


def m_whisper():
    return rrect(42, 63, 58, 69, 3)


VOLUME = [
    ('Whisper', lambda: e_round1() + m_whisper()),
    ('Say', lambda: e_round1() + m_round1()),
    ('Speak up', lambda: e_round1() + m_laugh()),
    ('Shout', f_shout),
]


def icon_d(face):
    return face.transformed(T).transformed(ICON_M).d()
