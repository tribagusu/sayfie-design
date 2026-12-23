"""Sayfie round 3c: two corrections to round 3b.
1. No video outro: exported user videos never carry the app's name or logo (product rule SHR-3).
2. The round-3 contained symbol is the primary symbol again; the pop-out is a marketing variant, pending the owner's call.
Everything else from round 3b stays as it is."""
import contextlib, io, os
with contextlib.redirect_stdout(io.StringIO()):
    from r3bpage import *          # rebuilds round 3b exactly as delivered (deterministic), and gives us its helpers
    from r3bpage import _fade, _grow_lift
from r3build import DONTS as R3_DONTS

R3C = OUT + '/round-3c'
os.makedirs(R3C, exist_ok=True)
CONT = 'contained'

# ------------------------------------------------------------------------------------------
# Motion spec, corrected
# ------------------------------------------------------------------------------------------
MOTION = f"""# Sayfie pop: motion spec (round 3c)

For later implementation. No code here, only values. Replaces `round-3b/sayfie-r3b-motion-pop.md`.

## Where it is used
1. In the app, at the moment a user is offered to share a take (the share card or sheet appears).
2. In Sayfie's own marketing videos (ads, social posts, the App Store preview).

**Never on a user's exported video.** Exported user videos never carry the app's name or logo, on any plan (product rule SHR-3).
It plays once per appearance. Never loops, never repeats on scroll, never plays on the app icon.

## Pop (enter)
| | Value |
|---|---|
| Scale | 0% -> {int(PEAK * 100)}% -> 100% |
| Phase 1 | 0-{T_UP} ms, scale 0 -> {PEAK:.2f}, cubic-bezier{UP} |
| Phase 2 | {T_UP}-{T_UP + T_SETTLE} ms, scale {PEAK:.2f} -> 1.00, cubic-bezier{SETTLE} |
| Opacity | 0 -> 1 over the first {FADE_IN} ms of each layer, linear |
| Origin | the centre of the tile |
| Layer stagger | tile 0 ms, mouth +40 ms, eyes and tongue +80 ms (same curves; they echo the icon's depth order) |
| Total | {TOTAL} ms |
| Spring equivalent (in app) | SwiftUI `.spring(response: 0.42, dampingFraction: 0.63)`; Compose `spring(dampingRatio = 0.63f, stiffness = 224f)`. Both overshoot about 8%. |

The symbol is the round-3 contained symbol. The tilt never animates; only scale and opacity change.
In a marketing video at 30 fps the pop is 17 frames (34 at 60 fps).

## Reduced motion (iOS Reduce Motion, Android "Remove animations", prefers-reduced-motion)
No scale, no stagger. Opacity 0 -> 1 over {T_FADE} ms, cubic-bezier{FADE}.

## Don't
- Put the pop, the symbol, the wordmark or the name on a user's exported video, as an intro, outro, watermark or end card.
- Overshoot past 110%, bounce more than once, loop, or wobble.
- Rotate or re-tilt the face during the motion.
- Scale about any point other than the tile's centre.
"""
open(R3C + '/sayfie-r3c-motion-pop.md', 'w').write(MOTION)

FILES = """# Sayfie mark: which files to use (round 3c)

## Primary
| Use | File |
|---|---|
| App icon (iOS) | `round-3b/sayfie-r3b.icon` (Icon Composer document, +15% face, depth) |
| App icon, flat (Android, web, print) | `round-3b/svg/sayfie-r3b-icon-default|dark|tinted.svg` |
| App icon layers per appearance | `round-3b/svg/icon-composer/` |
| Favicon, 16 to 23 px | `round-3/svg/sayfie-r3-favicon-16-default|dark|tinted.svg` (own scale) |
| Symbol | `round-3/svg/sayfie-r3-symbol.svg`, `-symbol-ink.svg`, `-symbol-white.svg` (contained) |
| Wordmark | `round-3/svg/sayfie-r3-wordmark-ink|white.svg` |
| Lockups | `round-3/svg/sayfie-r3-lockup-horizontal|stacked-light|saffron|dark.svg` and `-mono-*.svg` |
| Motion | `round-3c/sayfie-r3c-motion-pop.md` |

## Marketing variant, pending the owner's decision
| Use | File |
|---|---|
| Pop-out symbol, Sayfie's own marketing only | `round-3b/svg/sayfie-r3b-symbol.svg`, `-symbol-ink.svg`, `-symbol-white.svg` |

## Do not use
- `round-3b/svg/sayfie-r3b-lockup-*.svg` (lockups with the pop-out symbol; lockups use the contained symbol)
- `round-3b/sayfie-r3b-motion-pop.md` (superseded: it had a video outro)
"""
open(R3C + '/sayfie-r3c-files.md', 'w').write(FILES)

# ------------------------------------------------------------------------------------------
# Page
# ------------------------------------------------------------------------------------------
EXTRA_C = EXTRA + """
.fix{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:28px}
.fix .card h3{display:flex;align-items:center;gap:10px}
.num{font-family:'Bricolage Grotesque';font-weight:800;font-size:14px;background:#f0b449;color:#1a1300;border-radius:99px;width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center}
.vs{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:24px}
.vs .card{display:flex;flex-direction:column;gap:16px}
.vs .pair{display:flex;gap:28px;align-items:flex-end;justify-content:center;border-radius:14px;padding:26px 20px 14px}
.vs figure{text-align:center;font-size:11.5px;display:flex;flex-direction:column;align-items:center;gap:10px;margin:0}
.share{width:340px;background:#fff;border-radius:22px;box-shadow:0 1px 0 #e4dece,0 12px 30px rgba(40,30,10,.10);padding:20px;font-family:-apple-system,system-ui,sans-serif;color:#000;display:flex;gap:14px;align-items:center}
.share b{display:block;font-size:15px}.share span{font-size:12.5px;color:#8a8a8e}
.share i{font-style:normal;margin-left:auto;background:#1a1300;color:#fff;font-size:13px;font-weight:600;padding:7px 14px;border-radius:20px}
"""
h = [f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Sayfie - round 3c</title><style>{CSS}{EXTRA_C}</style></head><body><div class="page">']
h.append('<div class="eyebrow">Sayfie &middot; App icon and logo &middot; Round 3c &middot; 2 October 2026</div>'
         '<h1 style="margin-top:14px">Two corrections</h1>'
         '<p class="lede">Round 3b with two changes. Everything else stays as delivered: the Icon Composer document and its depth, the +15% face, '
         'the 16 px master at its own scale, and the rest of the motion spec.</p>'
         '<div class="fix">'
         '<div class="card"><h3><span class="num">1</span>No video outro</h3><p class="muted">Exported user videos never carry the app&rsquo;s name or logo, on any plan '
         '(product rule SHR-3). The outro is removed from the motion spec and the usage sheet. The pop plays only for the in-app share offer, and may be used '
         'in Sayfie&rsquo;s own marketing videos. New motion rule: <b>never on a user&rsquo;s exported video</b>.</p></div>'
         '<div class="card"><h3><span class="num">2</span>The contained symbol is primary again</h3><p class="muted">At real size the pop-out eye tips read as two ears on top '
         'of the tile, which turns the face into a character. The round-3 contained symbol is the primary symbol and the one in every lockup. The pop-out is kept only as a '
         'marketing variant, shown below next to the contained one so you can keep it or drop it.</p></div></div>')

# --- correction 2: the decision
def pair(kind, bg, fg):
    return (f'<div class="pair" style="background:{bg}">'
            f'<figure style="color:{fg}">{sym(120, kind)}120 px</figure><figure style="color:{fg}">{sym(24, kind)}24 px</figure></div>')
h.append('<section style="margin-top:64px"><span class="eyebrow">Correction 2 &middot; Your call</span><h2 style="margin-top:8px">Keep or drop the pop-out variant?</h2>'
         '<p class="lede">Both symbols side by side at 120 px and 24 px, on light and over a dark camera frame. Sizes are the tile&rsquo;s height; the pop-out&rsquo;s tips add 5% on top.</p><div class="vs">'
         f'<div class="card" style="border:2px solid #1a1300"><h3>Contained &middot; primary</h3>{pair(CONT, "#f7f4ed", "#6f6a5f")}{pair(CONT, CAM, "#bdb7aa")}'
         '<p class="muted small">The round-3 symbol. Used in every lockup and everywhere in the product.</p></div>'
         f'<div class="card"><h3>Pop-out &middot; marketing variant</h3>{pair("pop", "#f7f4ed", "#6f6a5f")}{pair("pop", CAM, "#bdb7aa")}'
         '<p class="muted small">At 120 px the tips read as eyes breaking out. At 24 px they read as two bumps on the head, so the face starts to look like a creature with ears.</p></div></div>'
         '<div class="card" style="margin-top:20px"><h3>If you keep it</h3><ul class="muted small rules" style="margin-top:8px">'
         '<li>Only in Sayfie&rsquo;s own marketing: ads, social posts, the App Store preview, merchandise. Never in the product UI, the app icon or a lockup.</li>'
         '<li>Only at 64 px tile height or larger (or 20 mm in print), where the tips still read as eyes rather than ears.</li>'
         '<li>Always the symbol on its own, with its die-cut rim.</li></ul>'
         '<p class="muted small" style="margin-top:10px"><b>My recommendation: drop it.</b> The share-offer pop already delivers the &ldquo;ready to show the world&rdquo; '
         'moment in motion, so the static mark does not need to carry it, and a second symbol is one more thing to keep consistent. If you drop it, the '
         '<code>sayfie-r3b-symbol*.svg</code> files are simply retired.</p></div></section>')

# --- lockups, primary
h.append('<section style="margin-top:64px"><span class="eyebrow">Correction 2 &middot; Primary lockups</span><h2 style="margin-top:8px">Lockups with the contained symbol</h2>'
         '<p class="lede">These are the round-3 lockup files, unchanged. I checked them point by point against lockups rebuilt with the contained symbol; they are identical, so no new files were needed.</p>')
for kind, hh in (('horizontal', 70), ('stacked', 160)):
    h.append(f'<h3 style="margin-top:26px">{kind.capitalize()}</h3><div class="g3 lk" style="margin-top:12px">'
             f'<div class="panel" style="background:#fffcf5;border:1px solid #e4dece"><span class="tag muted">On light</span>{lock(kind, "light", hh, CONT)}</div>'
             f'<div class="panel" style="background:{SAF}"><span class="tag" style="color:{INK}">On saffron</span>{lock(kind, INK, hh, CONT)}</div>'
             f'<div class="panel cam"><span class="tag" style="color:#d5d0c4">Over the camera</span>{lock(kind, "dark", hh, CONT)}</div></div>')
h.append(f'<h3 style="margin-top:26px">At the minimum sizes</h3><div class="g2">{mins("#fffcf5", "#6f6a5f", CONT)}{mins(CAM, "#bdb7aa", CONT)}</div></section>')

# --- correction 1: motion
def frame_c(t, size=118, reduced=False):
    """One key pose of the pop, with the contained symbol: each layer scales about the tile's centre, staggered."""
    cx, cy = (PB[0] + PB[2]) / 2, (PB[1] + PB[3]) / 2
    pad = 8; vb = f'{PB[0] - pad:.1f} {PB[1] - pad:.1f} {PB[2] - PB[0] + 2 * pad:.1f} {PB[3] - PB[1] + 2 * pad:.1f}'
    P_ = dict(CONT_PARTS)
    groups = [[(PLATE, SAF)], [(P_['mouth'], INK)], [(P_['eyes'], INK), (P_['tongue'], SAF)]]
    out = ''
    for shapes, (_, delay) in zip(groups, STAGGER):
        s_, o = (1.0, _fade(t)) if reduced else (pop_scale(t - delay), pop_opacity(t - delay))
        if s_ <= 0.001 or o <= 0.001: continue
        m = (s_, 0, 0, s_, cx * (1 - s_), cy * (1 - s_))
        out += f'<g opacity="{o:.2f}">' + ''.join(pth(p.transformed(m).d(), c) for p, c in shapes) + '</g>'
    return f'<svg width="{size}" height="{size}" viewBox="{vb}">{out}</svg>'


strip = ''.join(f'<figure>{frame_c(t)}<b>{t} ms</b><span class="muted">tile {pop_scale(t) * 100:.0f}%</span></figure>' for t in FRAMES)
rstrip = ''.join(f'<figure>{frame_c(t, reduced=True)}<b>{t} ms</b><span class="muted">opacity {_fade(t) * 100:.0f}%</span></figure>' for t in (0, 50, 100, 150, 200, 260, 320, 400))
share = f'<div class="share">{sym(46, CONT)}<div><b>Take 3 is ready</b><span>Show it to the world?</span></div><i>Share</i></div>'
h.append('<div class="rule"></div><section style="margin-top:72px"><span class="eyebrow">Correction 1 &middot; Motion spec</span><h2 style="margin-top:8px">The pop, without an outro</h2>'
         '<p class="lede">Unchanged values from round 3b. What changed is where it may play, and the symbol it animates: the contained one.</p>'
         '<div class="g2"><div class="card"><h3>Where it plays</h3><table class="spec">'
         f'<tr><td>In the app</td><td>Once, when the user is offered to share a take: the share card or sheet appears.<div style="margin-top:12px">{share}</div></td></tr>'
         '<tr><td>Marketing videos</td><td>Sayfie&rsquo;s own: ads, social posts, the App Store preview. At 30 fps the pop is 17 frames (34 at 60 fps).</td></tr>'
         '<tr><td>Never</td><td><b>On a user&rsquo;s exported video.</b> Exported user videos never carry the app&rsquo;s name or logo, on any plan (product rule SHR-3): no intro, outro, watermark or end card.</td></tr>'
         '</table></div>'
         f'<div class="card"><h3>Timing and easing</h3><table class="spec">'
         f'<tr><td>Scale</td><td>0% &rarr; {int(PEAK * 100)}% &rarr; 100%, about the centre of the tile</td></tr>'
         f'<tr><td>Phase 1, 0&ndash;{T_UP} ms</td><td>0 &rarr; {PEAK:.2f}, <code>cubic-bezier({", ".join(str(v) for v in UP)})</code></td></tr>'
         f'<tr><td>Phase 2, {T_UP}&ndash;{T_UP + T_SETTLE} ms</td><td>{PEAK:.2f} &rarr; 1.00, <code>cubic-bezier({", ".join(str(v) for v in SETTLE)})</code></td></tr>'
         f'<tr><td>Opacity</td><td>0 &rarr; 1 over the first {FADE_IN} ms of each layer, linear</td></tr>'
         f'<tr><td>Stagger and total</td><td>Tile 0 ms &middot; mouth +40 ms &middot; eyes and tongue +80 ms &middot; {TOTAL} ms in all</td></tr>'
         '<tr><td>Spring, in the app</td><td>SwiftUI <code>.spring(response: 0.42, dampingFraction: 0.63)</code>; Compose <code>spring(dampingRatio = 0.63f, stiffness = 224f)</code>; about 8% overshoot.</td></tr>'
         '<tr><td>Never</td><td>Loop, bounce twice, rotate or re-tilt, or overshoot past 110%.</td></tr></table></div></div>'
         f'<div class="card" style="margin-top:20px"><h3>Scale over time (tile layer)</h3>{curve_svg(900, 210)}</div>'
         f'<h3 style="margin-top:26px">Key poses</h3><div class="strip">{strip}</div>'
         f'<h3 style="margin-top:26px">Reduced motion: a simple fade</h3><p class="muted">No scale, no stagger. Opacity 0 &rarr; 1 over {T_FADE} ms, '
         f'<code>cubic-bezier({", ".join(str(v) for v in FADE)})</code>.</p><div class="strip">{rstrip}</div>'
         '<p class="muted" style="margin-top:14px">Spec as text: <code>round-3c/sayfie-r3c-motion-pop.md</code>. The round-3b file is now a pointer to it, so the old outro cannot be implemented by mistake.</p></section>')

# --- unchanged
h.append('<section style="margin-top:64px"><span class="eyebrow">Unchanged from round 3b</span><h2 style="margin-top:8px">App icon</h2>'
         '<p class="muted">The Icon Composer document, its depth and the +15% face, as rendered by Icon Composer; the 16 px master at its own scale. Details on the round 3b page.</p>'
         '<div class="g4" style="grid-template-columns:repeat(5,1fr)">' + ''.join(f'<div class="card" style="display:flex;flex-direction:column;align-items:center;gap:10px"><b class="small">{n}</b>{prev(r, 150)}</div>' for r, n in RENDITIONS)
         + f'<div class="card" style="display:flex;flex-direction:column;align-items:center;gap:10px"><b class="small">16 px master</b><div style="height:150px;display:flex;align-items:center;gap:14px">{fav16(FAV_KEEP)}{fav16(FAV_KEEP, size=64)}</div></div></div></section>')

# --- usage sheet
sx0, sy0, sx1, sy1 = sym_bounds(CONT); th = 96; kk = th / (PB[3] - PB[1]); sw_, sh_ = (sx1 - sx0) * kk, (sy1 - sy0) * kk
_, LW, LH, LT, _ = lockup('horizontal', 'light', CONT); lh = 50; lw = LW * lh / LH; xl = LT * 0.25 * lh / LH
_, SW2, SH2, ST, _ = lockup('stacked', 'light', CONT); sth = 124; stw = SW2 * sth / SH2; xs = ST * 0.25 * sth / SH2
watermark = (f'<div class="cam" style="width:76px;height:76px;border-radius:12px;position:relative;overflow:hidden">'
             f'<div style="position:absolute;right:5px;bottom:6px">{lock("horizontal", "dark", 11, CONT)}</div></div>')
pop_lock = badge_tile(lock('horizontal', 'light', 18, 'pop'), bg='#fffcf5')
NEW = [('Face over the icon edge', face_tile(over_edge, 76)),
       ('Baked shadow or 3D', f'<div style="filter:drop-shadow(5px 7px 0 #1a1300)">{face_tile(IP, 70)}</div>'),
       ('Logo on a user&rsquo;s exported video', watermark),
       ('Pop-out in a lockup or the product', pop_lock),
       ('Pop-out without its rim', badge_tile(sym(44, 'bare'), bg=CAM))]
wrap = lambda t: f'<div style="position:relative;width:76px;height:76px;display:flex;align-items:center;justify-content:center">{t}{strike()}</div>'
dont_h = ''.join(f'<figure>{wrap(t)}<span class="x">DON&rsquo;T</span>{n}</figure>' for n, t in R3_DONTS) + \
         ''.join(f'<figure>{wrap(t)}<span class="x">DON&rsquo;T<span class="new">NEW</span></span>{n}</figure>' for n, t in NEW)
h.append('<div class="rule"></div><section style="margin-top:72px"><span class="eyebrow">Usage sheet, round 3c</span><h2 style="margin-top:8px">Using the Sayfie mark</h2><div class="sheet"><div class="sgrid">'
         '<div><h3>Minimum sizes</h3><div class="minis">'
         f'<figure>{prev("Default", 29, 29)}<span>App icon<br><b>29 pt</b>, system sizes</span></figure>'
         f'<figure>{fav16(FAV_KEEP)}<span>Favicon<br><b>16 px</b> master</span></figure>'
         f'<figure>{sym(24, CONT)}<span>Symbol<br><b>24 px</b> / 7 mm</span></figure>'
         f'<figure>{lock("horizontal", "light", 22, CONT)}<span>Horizontal<br><b>22 px</b> / 6 mm</span></figure>'
         f'<figure>{lock("stacked", "light", 56, CONT)}<span>Stacked<br><b>56 px</b> / 15 mm</span></figure></div>'
         '<p class="small muted" style="margin-top:12px">From 16 to 23 px use the 16 px master, which keeps its own, smaller face.</p></div>'
         '<div><h3>Clear space</h3><p class="muted small">x is a quarter of the tile&rsquo;s height, measured from the outermost point of the artwork. '
         'For the primary symbol that is the tile; for the marketing variant it includes the eye tips and their rim.</p>'
         '<div class="row" style="gap:20px;align-items:flex-start;flex-wrap:wrap;margin-top:12px">'
         + cs_box(sym(th, CONT), sw_, sh_, th * 0.25) + cs_box(lock('stacked', 'light', sth, CONT), stw, sth, xs) + cs_box(lock('horizontal', 'light', lh, CONT), lw, lh, xl) + '</div></div>'
         '<div><h3>Allowed colour pairs</h3><p class="muted small">Saffron #f0b449, ink #1a1300, white, and the dark-mode near-black #1d1910. Nothing else.</p><div class="pairs">'
         f'<div style="background:{SAF}">{flat(52)}<span style="color:{INK}">Ink face on saffron</span></div>'
         f'<div style="background:{DARK}">{flat(52, "dark")}<span style="color:#d5d0c4">Saffron face on near-black</span></div>'
         f'<div style="background:#000">{flat(52, "tinted")}<span style="color:#ccc">White on black, tinted</span></div>'
         f'<div style="background:#fffcf5;border:1px solid #e4dece">{lock("horizontal", "light", 30, CONT)}<span style="color:#6f6a5f">Colour on light</span></div>'
         f'<div class="cam">{lock("horizontal", "dark", 30, CONT)}<span style="color:#d5d0c4">Colour, white word, on dark</span></div>'
         f'<div style="background:{SAF}">{lock("horizontal", INK, 30, CONT)}<span style="color:{INK}">Ink on saffron</span></div>'
         f'<div style="background:#fff;border:1px solid #e4dece">{lock("horizontal", INK, 30, CONT)}<span style="color:#6f6a5f">Ink on white</span></div>'
         f'<div style="background:{INK}">{lock("horizontal", WHITE, 30, CONT)}<span style="color:#bdb7aa">White on ink</span></div>'
         f'<div style="background:#efe7d6">{lock("horizontal", "light", 30, CONT)}<span style="color:#6f6a5f">Colour on paper</span></div></div></div>'
         '<div><h3>Depth, symbol and motion<span class="new">UPDATED</span></h3><ul class="muted small rules" style="margin-top:10px">'
         '<li><b>App icon depth.</b> Background flat; mouth one group up; eyes and tongue one group further. Icon Composer adds the glass, shadow and light. Never bake them into artwork.</li>'
         '<li><b>Nothing crosses the app icon edge.</b> iOS clips anything outside it.</li>'
         '<li><b>The contained symbol is primary</b>: in every lockup, in the product and on its own.</li>'
         '<li><b>Pop-out symbol: marketing variant only</b>, pending your decision. Sayfie&rsquo;s own marketing, at 64 px tile height or larger, always with its rim; never in a lockup or the product.</li>'
         '<li><b>The 16 px master stays contained</b> and keeps its own scale.</li>'
         '<li><b>Motion: the pop</b> plays once, for the in-app share offer, and may be used in Sayfie&rsquo;s own marketing videos. With reduced motion, a 200 ms fade.</li>'
         '<li><b>Never on a user&rsquo;s exported video.</b> No name or logo on exported user videos, on any plan (product rule SHR-3).</li></ul></div>'
         f'<div style="grid-column:1 / -1"><h3>Don&rsquo;t</h3><p class="muted small">Round 3&rsquo;s rules still hold, plus five for depth, motion and the variant.</p><div class="dont">{dont_h}</div></div>'
         '</div></div></section>')

h.append('<section style="margin-top:72px"><span class="eyebrow">Files</span><h2 style="margin-top:8px">Which files to use</h2>'
         '<p class="lede">No new artwork in round 3c: the primary symbol and lockups are the round-3 files, the app icon is round 3b&rsquo;s. '
         'The list is also in <code>round-3c/sayfie-r3c-files.md</code>.</p><ul class="files">'
         '<li><b>App icon:</b> <code>round-3b/sayfie-r3b.icon</code>; flat <code>round-3b/svg/sayfie-r3b-icon-*.svg</code></li>'
         '<li><b>Favicon:</b> <code>round-3/svg/sayfie-r3-favicon-16-*.svg</code></li>'
         '<li><b>Symbol:</b> <code>round-3/svg/sayfie-r3-symbol*.svg</code> (contained)</li>'
         '<li><b>Lockups:</b> <code>round-3/svg/sayfie-r3-lockup-*.svg</code></li>'
         '<li><b>Wordmark:</b> <code>round-3/svg/sayfie-r3-wordmark-*.svg</code></li>'
         '<li><b>Motion:</b> <code>round-3c/sayfie-r3c-motion-pop.md</code></li>'
         '<li><b>Marketing variant (pending):</b> <code>round-3b/svg/sayfie-r3b-symbol*.svg</code></li>'
         '<li><b>Do not use:</b> <code>round-3b/svg/sayfie-r3b-lockup-*.svg</code>; <code>round-3b/sayfie-r3b-motion-pop.md</code> (superseded)</li></ul>'
         '<p class="muted" style="margin-top:22px">Nothing has been registered or filed. Sayfie is still a working name pending trademark checks.</p></section>')
h.append('<footer>Icon previews rendered with Icon Composer 1.5 (ictool). Typefaces: Bricolage Grotesque and Plus Jakarta Sans, SIL Open Font License.</footer></div></body></html>')
open(OUT + '/sayfie-icon-round-3c.html', 'w').write(''.join(h))
print('ok')
