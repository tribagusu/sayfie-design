"""Staging page: the final lockup at the marketing page sizes, and the social profile pictures. Reads docs/brand, never writes there."""
import re
B = '/Users/tama/code/vlodio/docs/brand'
OUT = '/Users/tama/.pencil/documents/2cc0fee0-5c75-4d2a-a862-1a2bc6efc855/sayfie-logo/marketing'

def sized(path, h=None, w=None):
    s = open(path).read()
    s = re.sub(r'<title>[^<]*</title>', '', s)
    vb = [float(v) for v in re.search(r'viewBox="([^"]+)"', s).group(1).split()]
    if h: w = vb[2] * h / vb[3]
    else: h = vb[3] * w / vb[2]
    return re.sub(r'width="[^"]+" height="[^"]+"', f'width="{w:.2f}" height="{h:.2f}"', s, count=1)

css = ("body{margin:0;background:#f7f4ed;font:13px 'Plus Jakarta Sans',sans-serif;color:#33302a}"
       ".stage{display:flex;gap:40px;padding:40px;align-items:flex-end}.stage>div{display:inline-block;line-height:0}"
       ".board{width:1340px;padding:60px;background:#f7f4ed}.row{display:flex;gap:28px;align-items:flex-end;margin-top:24px}"
       "figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:10px;font-size:12px;color:#6f6a5f}"
       ".sq{overflow:hidden;line-height:0}.circ{overflow:hidden;border-radius:50%;line-height:0}h1{font:800 44px 'Bricolage Grotesque',sans-serif;color:#1a1300;margin:0}"
       ".card{background:#fffcf5;border:1px solid #e4dece;border-radius:20px;padding:28px}")
h = [f'<!doctype html><html><head><meta charset="utf-8"><base href="file:///Users/tama/.pencil/documents/2cc0fee0-5c75-4d2a-a862-1a2bc6efc855/sayfie-logo/"><style>@font-face{{font-family:"Bricolage Grotesque";src:url("presentation-assets/fonts/bricolage.ttf")}}@font-face{{font-family:"Plus Jakarta Sans";src:url("presentation-assets/fonts/jakarta.ttf")}}{css}</style></head><body>']
h.append('<div class="stage">' + ''.join(f'<div id="lockup-{x}">{sized(B + "/lockup/sayfie-lockup-horizontal-light.svg", h=x)}</div>' for x in (36, 32, 28)) + '</div>')
icon = lambda mode, px: sized(f'{B}/icon/sayfie-icon-{mode}.svg', h=px)
h.append('<div class="board" id="social"><div style="font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6f6a5f">Sayfie &middot; Social media</div>'
         '<h1 style="margin-top:12px">Profile pictures</h1>'
         '<p style="font-size:17px;max-width:760px;line-height:1.5;color:#57534a">The app icon artwork, flat, on the full saffron square. Every platform crops it to a circle; the face sits inside 76% of the circle&rsquo;s radius, so nothing is cut. Upload the 1080 &times; 1080 PNG.</p>'
         '<div class="row">'
         f'<figure><div class="sq" id="pp-default">{icon("default", 540)}</div>Primary, saffron</figure>'
         f'<figure><div class="sq" id="pp-dark">{icon("dark", 260)}</div>Alternative, dark</figure></div>'
         '<div class="card" style="margin-top:32px"><b style="color:#1a1300">As the platforms crop it</b><div class="row" style="align-items:center">'
         + ''.join(f'<figure><div class="circ">{icon("default", s)}</div>{n}</figure>' for s, n in ((176, 'Instagram profile, 176 px'), (96, 'TikTok profile, 96 pt'), (88, 'YouTube channel, 88 px'), (48, 'X post, 48 px'), (32, 'Comment, 32 px')))
         + '</div></div></div></body></html>')
open(OUT + '/staging.html', 'w').write(''.join(h)); print('ok')
