"""Writes boards/clean-reference-board.html and boards/review-board.html, renders them to PNG with headless Chrome."""
import os, json, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); V1 = os.path.abspath(os.path.join(HERE, ".."))
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
crops = {k: v for k, v in json.load(open(os.path.join(HERE, "crops.json"))).items() if not k.startswith("_")}
CSS = """
@font-face{font-family:Jak;src:url(../fonts/PlusJakartaSans.ttf)}
@font-face{font-family:Bri;src:url(../fonts/BricolageGrotesque.ttf)}
*{box-sizing:border-box;margin:0}
body{background:#F7F4ED;color:#33302A;font-family:Jak;padding:56px 64px}
h1{font-family:Bri;font-size:52px;font-weight:800;letter-spacing:-.5px}
h1 b{color:#D0913A}
.sub{font-size:22px;color:#57534A;margin-top:8px;max-width:1900px;line-height:1.4}
h2{font-family:Bri;font-size:30px;margin:40px 0 16px;display:flex;gap:14px;align-items:center}
h2 i{font-style:normal;font-family:Jak;font-size:18px;color:#6F6A5F;font-weight:500}
.row{display:flex;gap:22px;align-items:flex-end;flex-wrap:wrap}
.card{background:#E3EEF0;border:2px solid #CEC6B3;border-radius:18px;padding:14px 14px 10px;display:flex;flex-direction:column;align-items:center}
.card img{display:block}
.cap{font-size:17px;font-weight:700;margin-top:8px}
.meta{font-size:14px;color:#6F6A5F}
.flag{background:#FDF0D9;border-left:8px solid #F0B449;border-radius:10px;padding:16px 22px;font-size:19px;line-height:1.5;margin-top:10px}
.flag b{color:#8A5D12}
"""
def card(src, w, h, cap, meta, scale=2):
    return f'<div class="card"><img src="{src}" width="{w*scale}" height="{h*scale}"><div class="cap">{cap}</div><div class="meta">{meta}</div></div>'

def face_zoom(src, w, sc, top, h, cap):
    return (f'<div class="card"><div style="width:{int(w*sc)}px;height:{int(h*sc)}px;overflow:hidden">'
            f'<img src="{src}" width="{int(w*sc)}" style="margin-top:-{int(top*sc)}px"></div><div class="cap">{cap}</div></div>')

def ref_board():
    nat = "../../references/native/"
    turn = "".join(card(nat + f"{n}-cutout.png", *crops[n]["box"][2:], lab, f'native {crops[n]["box"][2]}x{crops[n]["box"][3]} px') for n, lab in
                   [("front", "FRONT"), ("three-quarter", "3/4"), ("side", "SIDE"), ("back", "BACK")])
    gl = ""
    for n, lab in [("front", "FRONT"), ("three-quarter", "3/4")]:
        w = crops[n]["box"][2]
        gl += '<div class="row" style="gap:16px;flex-wrap:nowrap">' + face_zoom(nat + f"{n}-cutout.png", w, 2.5, 10, 80, f"{lab} as in sheet (brown)") + \
              face_zoom(nat + f"{n}-cutout-CHARCOAL-GLASSES-EDIT.png", w, 2.5, 10, 80, f"{lab} charcoal edit") + "</div>"
    hero = card(nat + "portrait-hero-cutout.png", 475, 507, "PORTRAIT (hero 3/4 bust)", "native 475x507 px, bottom edge cut by the sheet's panel", 1.5)
    names = ["neutral", "happy", "thinking", "shy", "confused", "worried", "amused", "focused"]
    ex = "".join(card(nat + f"expr-{n}-cutout.png", *crops["expr-" + n]["box"][2:], n.upper(), f'{crops["expr-"+n]["box"][2]}x{crops["expr-"+n]["box"][3]} px', 1.35) for n in names)
    return f"""<html><head><style>{CSS}
.top{{display:flex;gap:48px;flex-wrap:nowrap;align-items:flex-start}} .ex{{display:grid;grid-template-columns:repeat(4,auto);gap:14px}}
.card{{background:#E3EEF0}}</style></head><body>
<h1>Rafie / Fie <b>clean references</b></h1>
<div class="sub">Cut from the approved sheet <code>rafie-approved-base.png</code> (1672x941). Solid character pixels are unchanged source pixels. Only the soft outline was cleaned. Shown here at 2x (portrait 1.5x, expressions 1.35x) so they are easier to see. The PNG files are at native size. No new detail was created.</div>
<div class="top">
 <div><h2>Turnaround <i>glasses as in the sheet</i></h2><div class="row" style="flex-wrap:nowrap">{turn}</div></div>
 <div><h2>Portrait</h2>{hero}</div>
</div>
<div class="top">
 <div><h2>Charcoal glasses <i>separate edited files, originals kept · 2.5x zoom</i></h2><div style="display:flex;flex-direction:column;gap:14px">{gl}</div></div>
 <div><h2>Expressions <i>the sheet busts have no backpack straps</i></h2><div class="ex">{ex}</div></div>
</div>
<h2>Open issues (not fixed here)</h2>
<div class="flag"><b>Glasses:</b> front and 3/4 full-body frames are brown in the sheet. The charcoal edit fixes this at normal size, but at 8x zoom a few warm pixels remain on the lower rims. Side, hero and all 8 busts already look charcoal to dark gray, and the neutral bust is still slightly warm.<br>
<b>Backpack:</b> the straps are in the turnaround and the hero, but missing from all 8 expression busts. A close-up made from a bust has no straps.<br>
<b>Resolution:</b> full-body figures are about 520 px tall (face about 60 px). Expression heads are about 200 px. Larger use is softer, and upscaling does not add real detail.<br>
<b>Hair and age:</b> loose locks change shape from head to head, and some busts (neutral, confused) look younger than the full-body figures. Both come from the sheet.<br>
<b>Blue edge glow:</b> the bottom 10 to 15 px of the hero bust, and a few pixels at the base of some busts, carry the sheet's blue lighting in the hoodie itself. This is not background, so it was kept. Crop it off if a plain edge is needed.</div>
</body></html>"""

def review_board():
    st = "../../test-stills/"; ck = "../../checks/"
    rep = json.load(open(os.path.join(V1, "checks", "composite-report.json")))
    shots = [("shot1-establishing-arrivals", "1 · Establishing, full body in arrivals", "3/4 full-body cutout with the charcoal edit, at <b>1.0x (native pixels, no upscale)</b>.", "Closest of the three to usable. The figure is small (about 520 px tall). Lighting is the sheet's studio light, not the hall's."),
             ("shot2-medium-notices-signage", "2 · Medium 3/4, notices the sign", "Hero 3/4 bust, <b>upscaled 1.8x (lanczos)</b>. He looks up toward the pictogram sign. Carousel in front hides the bust's cut edge.", "Soft at full size. The pose is the hero pose, not a new 'noticing' pose. The shoulders end behind the carousel."),
             ("shot3-closeup-thoughtful", "3 · Close-up, thoughtful, looks just off camera", "'Thinking' bust, <b>upscaled 5.0x (lanczos)</b>. Eyes up and to the right, hand on chin.", "Clearly soft, with a light halo on the hair. <b>No backpack straps</b> (the source bust has none). The face sits low, so the caption band is above the head (y 600 to 860).")]
    cols = "".join(f"""<div class="col"><div class="t">{t}</div>
<div class="pair"><img src="{st}{n}.png" width="486" height="864"><img src="{ck}{n}-guides.png" width="243" height="432" class="g"></div>
<div class="lbl">Left: the still (clean, no text). Right: review guides only. Top line = 250 px UI band, two lines = caption band, side lines = 6% margins.</div>
<div class="d">{d}</div><div class="w"><b>Limits:</b> {w}</div></div>""" for n, t, d, w in shots)
    return f"""<html><head><style>{CSS}
.cols{{display:flex;gap:40px;margin-top:28px}} .col{{width:760px}} .t{{font-family:Bri;font-size:28px;font-weight:700;margin-bottom:12px}}
.pair{{display:flex;gap:14px;align-items:flex-start}} .pair img{{border-radius:12px;border:2px solid #CEC6B3}} .g{{opacity:.95}}
.lbl{{font-size:15px;color:#6F6A5F;margin-top:8px}} .d{{font-size:19px;line-height:1.45;margin-top:12px}} .w{{font-size:18px;line-height:1.45;margin-top:10px;background:#FDF0D9;border-radius:10px;padding:12px 16px}}
.stamp{{display:inline-block;background:#33302A;color:#FFFCF5;font-weight:700;border-radius:999px;padding:8px 18px;font-size:19px;margin-top:14px}}
</style></head><body>
<h1>Airport arrival test stills <b>composition studies</b></h1>
<div class="sub">These are 3 proposed design stills for a possible 10-15 s pilot. The story is not approved. Each still is 1080x1920. The environment is the existing original airport plate (no character in it). Fie is cut directly from the approved sheet and only scaled, not redrawn. <b>These are NOT animation-ready keyframes.</b> New poses, scene lighting on Fie, and enough resolution all need a dedicated image-generation step, which is not available here.</div>
<span class="stamp">Status: composition study · not approved · not for animation · nothing published</span>
<div class="cols">{cols}</div>
</body></html>"""

def render(html, name, w, h):
    p = os.path.join(HERE, "boards", name + ".html"); open(p, "w").write(html)
    out = os.path.join(V1, name + ".png") if name == "review-board" else os.path.join(V1, "references", name + ".png")
    subprocess.run([CHROME, "--headless", "--hide-scrollbars", "--disable-gpu", f"--window-size={w},{h}", f"--screenshot={out}",
                    "--allow-file-access-from-files", "file://" + p], capture_output=True, timeout=120)
    print("wrote", out)
render(ref_board(), "clean-reference-board", 2560, 2560)
render(review_board(), "review-board", 2440, 1500)
