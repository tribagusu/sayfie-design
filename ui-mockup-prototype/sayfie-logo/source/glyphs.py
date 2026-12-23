import json, sys, functools
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

FONTS = {'bricolage': '../presentation-assets/fonts/bricolage.ttf', 'jakarta': '/tmp/sayfie-fonts/jakarta.ttf'}

@functools.lru_cache(None)
def instance(font, **axes):
    return instantiateVariableFont(TTFont(FONTS[font]), dict(axes), inplace=False)

def instance_k(font, axes):
    return instance(font, **dict(axes))

def glyph(font, axes, ch, size, x=0, baseline=0):
    """SVG path for one character, scaled to `size` px em, placed with left edge at x and baseline y."""
    f = instance_k(font, tuple(sorted(axes.items())))
    gs = f.getGlyphSet(); cmap = f.getBestCmap(); name = cmap[ord(ch)]
    s = size / f['head'].unitsPerEm
    pen = SVGPathPen(gs, ntos=lambda v: ('%.2f' % v).rstrip('0').rstrip('.'))
    gs[name].draw(TransformPen(pen, (s, 0, 0, -s, x, baseline)))
    bp = BoundsPen(gs); gs[name].draw(bp)
    b = bp.bounds or (0, 0, 0, 0)
    return {'d': pen.getCommands(), 'adv': gs[name].width * s, 'lsb': b[0] * s, 'rsb': (gs[name].width - b[2]) * s,
            'bounds': [x + b[0] * s, baseline - b[3] * s, x + b[2] * s, baseline - b[1] * s]}

def metrics(font, axes, size):
    f = instance_k(font, tuple(sorted(axes.items())))
    s = size / f['head'].unitsPerEm
    os2 = f['OS/2']
    return {'xh': os2.sxHeight * s, 'cap': os2.sCapHeight * s}

def text(font, axes, s, size, x=0, baseline=0, tracking=0, kern=None):
    """Lay out a string glyph by glyph. kern: dict index->extra px after that glyph."""
    out = []; cx = x
    for i, ch in enumerate(s):
        g = glyph(font, axes, ch, size, cx, baseline); out.append(g)
        cx += g['adv'] + tracking + (kern or {}).get(i, 0)
    return out, cx - tracking
