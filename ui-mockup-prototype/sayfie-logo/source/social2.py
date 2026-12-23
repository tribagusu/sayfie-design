"""Social images with the wordmark: stacked-lockup profile pictures and platform banners. Reads docs/brand, never writes there."""
import re
B = '/Users/tama/code/vlodio/docs/brand/lockup'
OUT = '/Users/tama/.pencil/documents/2cc0fee0-5c75-4d2a-a862-1a2bc6efc855/sayfie-logo/marketing'
SAF, INK, DARK, WHITE = '#f0b449', '#1a1300', '#1d1910', '#ffffff'
TAG = 'Say what you wanna say. To the world.'

def svg(name, w):
    s = re.sub(r'<title>[^<]*</title>', '', open(f'{B}/sayfie-lockup-{name}.svg').read())
    vb = [float(v) for v in re.search(r'viewBox="([^"]+)"', s).group(1).split()]
    return re.sub(r'width="[^"]+" height="[^"]+"', f'width="{w:.1f}" height="{vb[3] * w / vb[2]:.1f}"', s, count=1)

# profile pictures: stacked lockup, 62% of the square wide
PROFILES = [('pp-word-saffron', SAF, 'stacked-saffron'), ('pp-word-white', WHITE, 'stacked-light'), ('pp-word-dark', DARK, 'stacked-dark')]
# banners: (id, w, h, lockup width, tagline px, tagline colour, safe area note)
BANNERS = [('banner-x', 1500, 500, 560, 30, 'X header, 1500 x 500'),
           ('banner-youtube', 2560, 1440, 860, 44, 'YouTube banner, 2560 x 1440 (logo inside the 1235 x 338 safe area)'),
           ('banner-facebook', 1640, 624, 600, 32, 'Facebook cover, 1640 x 624'),
           ('banner-linkedin', 1128, 191, 250, 0, 'LinkedIn page cover, 1128 x 191')]

css = ("@font-face{font-family:'Plus Jakarta Sans';src:url('presentation-assets/fonts/jakarta.ttf');font-weight:200 800}"
       "@font-face{font-family:'Bricolage Grotesque';src:url('presentation-assets/fonts/bricolage.ttf');font-weight:200 800}"
       "body{margin:0;background:#f7f4ed;font-family:'Plus Jakarta Sans',sans-serif;color:#33302a}"
       ".board{width:3460px;padding:60px;background:#f7f4ed}.lab{font-size:20px;color:#6f6a5f;margin:14px 0 0}"
       ".a{display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;line-height:0}"
       ".tag{line-height:1.2;font-weight:600;color:#1a1300;letter-spacing:-.01em}"
       ".row{display:flex;gap:48px;align-items:flex-start;margin-top:40px}.circ{border-radius:50%;overflow:hidden;line-height:0}"
       "h1{font:800 64px 'Bricolage Grotesque',sans-serif;color:#1a1300;margin:10px 0 0}")
h = ['<!doctype html><html><head><meta charset="utf-8"><base href="file:///Users/tama/.pencil/documents/2cc0fee0-5c75-4d2a-a862-1a2bc6efc855/sayfie-logo/">'
     f'<style>{css}</style></head><body><div class="board"><div style="font-size:18px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6f6a5f">Sayfie &middot; Social media</div>'
     '<h1>With the wordmark</h1><p style="font-size:24px;max-width:1300px;line-height:1.5;color:#57534a">Profile pictures with the stacked lockup, and banners with the horizontal lockup and the tagline. '
     'Exported at the exact pixel sizes below. The colourways follow the usage sheet: ink on saffron, colour on white, colour symbol with a white wordmark on near-black.</p>'
     '<h2 style="font:800 36px Bricolage Grotesque;color:#1a1300;margin:48px 0 0">Profile pictures, 1080 &times; 1080</h2><div class="row">']
for i, bg, name in PROFILES:
    h.append(f'<div><div class="a" id="{i}" style="width:1080px;height:1080px;background:{bg}">{svg(name, 1080 * 0.62)}</div></div>')
h.append('</div><div class="row" style="align-items:center">')
for i, bg, name in PROFILES:
    for s in (176, 48):
        h.append(f'<div class="circ"><div class="a" style="width:{s}px;height:{s}px;background:{bg}">{svg(name, s * 0.62)}</div></div>')
h.append('<p class="lab" style="margin:0 0 0 20px">As the platforms crop them, at 176 px (profile page) and 48 px (feed)</p></div>')
h.append('<h2 style="font:800 36px Bricolage Grotesque;color:#1a1300;margin:64px 0 0">Banners</h2>')
for i, w, ht, lw, tp, note in BANNERS:
    tag = f'<div class="tag" style="font-size:{tp}px;margin-top:{tp * 0.9:.0f}px">{TAG}</div>' if tp else ''
    if not tp:
        inner = f'<div style="display:flex;align-items:center;gap:36px">{svg("horizontal-saffron", lw)}<div class="tag" style="font-size:22px">{TAG}</div></div>'
    else:
        inner = svg('horizontal-saffron', lw) + tag
    h.append(f'<div style="margin-top:40px"><div class="a" id="{i}" style="width:{w}px;height:{ht}px;background:{SAF}">{inner}</div><p class="lab">{note}</p></div>')
h.append('</div></body></html>')
open(OUT + '/social-wordmark.html', 'w').write(''.join(h)); print('ok')
