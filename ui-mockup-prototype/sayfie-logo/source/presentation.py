"""Renders sayfie-logo-directions.html from the built directions."""
import os, math, shutil, html

COPY = {
    'a': dict(
        idea='Your face, made of your own words.',
        rationale=("Sayfie is a selfie that speaks, so the mark is a face caught mid-sentence. The eyes are an opening "
                   "quotation mark: the face is built from the first stroke of something you are about to say, in your own "
                   "words, not a generated voice. The mouth is open and smiling, the moment you hear yourself and think "
                   "“I sound better than I thought”. The whole face tilts eight degrees, the way you tilt your head "
                   "for a selfie. In the app icon the tile itself becomes the face; on its own, the face sits on a tilted "
                   "tile, like a sticker on a story. It is the warmest of the three and the most familiar to people coming "
                   "from Duolingo, without a character or a body to animate."),
        apart=("Duolingo is the only other face on the shelf: a full owl with big round eyes and a beak, on green. This has "
               "no character and no round eyes, and it sits on saffron. ELSA, Speak and BoldVoice are abstract sound shapes; "
               "this is a person."),
        watch=("A yellow face sits close to emoji. The quote-mark eyes are what make it ownable, so they must never be "
               "simplified to dots. Choose it to lead with warmth."),
        word=("Lower case sayfie in ExtraBold. Straight-armed y (see below), an i-dot redrawn as a true circle to match "
              "the eyes, y-f tightened and f-i opened so the fi never fuses."),
        layers='two ink foreground layers, the eyes and the mouth, so the mouth can sit a step forward in the glass'),
    'b': dict(
        idea='Raise your hand. Hold up the phone.',
        rationale=("Raising your hand is the first brave thing a shy learner does: it means “I have something to "
                   "say”. It is also exactly how you hold up a phone for a selfie. Hand up keeps both meanings in three "
                   "bold shapes: a head, shoulders and one raised arm. In the icon the shoulders run off the bottom edge, "
                   "cropped the way the front camera crops you. It is about the user, a person, not a microphone or a "
                   "studio, and it shows courage without shouting: one hand, raised a little higher than feels comfortable."),
        apart=("No app on the shelf shows a person. Speak and BoldVoice show sound, Teleprompter.com shows lines of text, "
               "BIGVU and CapCut are abstract shapes, Instagram is a camera. Hand up is the only icon that shows the user."),
        watch=("Person pictograms are common in accessibility, fitness and HR apps. The raised arm and the front-camera crop "
               "do the distinguishing work, so the arm must stay the tallest thing in the mark. Choose it to lead with "
               "courage."),
        word=("Sayfie in Bold with a capital S. Straight-armed y, and an i-dot enlarged and lifted: a small echo of the "
              "raised head."),
        layers='two ink foreground layers, the body with the raised arm and the head, so the head can float in the glass'),
    'c': dict(
        idea='Starts quiet, finishes out loud.',
        rationale=("The S of Say, drawn as one stroke that changes as it goes. It starts tight and curled in at the top, "
                   "like a voice in a private practice room, and finishes wide and open at the bottom, out in the world. "
                   "The stroke gets heavier on the way down, the way confidence builds take by take. It is the quietest and "
                   "most typographic of the three, and the same S becomes the first letter of the wordmark, so symbol and "
                   "name are one system. No bubble, no wave, no face, and it survives a 16 px favicon best of the three."),
        apart=("Praktika already owns a letter drawn as a speech bubble (a white P on violet) and BoldVoice a letter made of "
               "sound bars. This S has neither, which also moves it away from the earlier Sayfie S with a speech-bubble "
               "tail. Saffron with dark ink is unused on the shelf."),
        watch=("A single letter is the least emotional option and leans on colour and the wordmark to feel like Sayfie. "
               "S-marks are common, so the trademark search matters most here. Choose it to lead with clarity."),
        word=("Sayfie in ExtraBold at a narrower width. The capital S is the symbol’s opening S, weighted up to sit "
              "with the other letters. Straight-armed y."),
        layers='one ink foreground layer, the S'),
}

COMPETITORS = [('elsa', 'ELSA Speak'), ('speak', 'Speak'), ('boldvoice', 'BoldVoice'), ('praktika', 'Praktika'),
               ('duolingo', 'Duolingo'), ('teleprompter', 'Teleprompter.com'), ('bigvu', 'BIGVU'), ('capcut', 'CapCut'),
               ('instagram', 'Instagram')]

HOME = [('whatsapp', 'WhatsApp'), ('instagram', 'Instagram'), ('tiktok', 'TikTok'), ('capcut', 'CapCut'),
        ('youtube', 'YouTube'), ('spotify', 'Spotify'), ('SAYFIE', 'Sayfie'), ('duolingo', 'Duolingo'),
        ('grab', 'Grab'), ('shopee', 'Shopee'), ('gojek', 'Gojek'), ('canva', 'Canva'),
        ('telegram', 'Telegram'), ('gmail', 'Gmail'), ('netflix', 'Netflix'), ('elsa', 'ELSA Speak')]
DOCK = ['google', 'zoom', 'speak', 'boldvoice']

def superellipse(n=5.0, size=1024, steps=240):
    pts = []
    for i in range(steps):
        t = 2 * math.pi * i / steps; c, s = math.cos(t), math.sin(t)
        x = math.copysign(abs(c) ** (2 / n), c); y = math.copysign(abs(s) ** (2 / n), s)
        pts.append(f'{size / 2 + x * size / 2:.1f} {size / 2 + y * size / 2:.1f}')
    return 'M' + 'L'.join(pts) + 'Z'

CSS = r"""
@font-face{font-family:'Bricolage Grotesque';src:url('presentation-assets/fonts/bricolage.ttf');font-weight:200 800;font-stretch:75% 100%}
@font-face{font-family:'Plus Jakarta Sans';src:url('presentation-assets/fonts/jakarta.ttf');font-weight:200 800}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#f7f4ed;color:#33302a;font-family:'Plus Jakarta Sans',sans-serif;font-size:15px;line-height:1.55;-webkit-font-smoothing:antialiased}
.page{width:1320px;margin:0 auto;padding:72px 60px 120px}
h1,h2,h3{font-family:'Bricolage Grotesque',sans-serif;color:#1a1300;font-weight:800;letter-spacing:-.01em;line-height:1.08}
h1{font-size:64px;font-variation-settings:'opsz' 96}
h2{font-size:40px;font-variation-settings:'opsz' 96}
h3{font-size:20px;font-variation-settings:'opsz' 24;margin-bottom:6px}
.eyebrow{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6f6a5f}
.lede{font-size:19px;line-height:1.5;color:#57534a;max-width:780px;margin-top:18px}
.muted{color:#6f6a5f}.small{font-size:13px}
section{margin-top:96px}
.rule{height:1px;background:#e4dece;margin:96px 0 0}
.cols3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.card{background:#fffcf5;border:1px solid #e4dece;border-radius:20px;padding:28px}
.panel{border-radius:16px;display:flex;align-items:center;justify-content:center;position:relative}
.panel .tag{position:absolute;left:14px;top:12px;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
.ov-icon{display:flex;justify-content:center;padding:18px 0 26px}
.ov-letter{font-family:'Bricolage Grotesque';font-weight:800;font-size:15px;color:#1a1300;background:#f0b449;border-radius:99px;width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center;margin-right:10px}
.ov-head{display:flex;align-items:center;margin-bottom:4px}
.shelf{display:flex;gap:13px;align-items:flex-start;flex-wrap:wrap}
.shelf figure{width:80px;text-align:center;font-size:11.5px;color:#57534a;line-height:1.3}
.shelf img,.shelf svg.ic{width:72px;height:72px;border-radius:16px;display:block;margin:0 auto 8px}
.shelf .ours{color:#1a1300;font-weight:700}
.divider{width:1px;align-self:stretch;background:#d9d2c0;margin:0 6px}
.dir-head{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:start;margin-top:22px}
.dir-head p{margin-bottom:14px}
.note{border-left:3px solid #f0b449;padding:2px 0 2px 16px;margin-bottom:16px}
.note b{color:#1a1300}
.block{margin-top:56px}
.block>.eyebrow{margin-bottom:14px;display:block}
.grid-ident{display:grid;grid-template-columns:300px 1fr;gap:20px}
.grid-lock{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:20px}
.icons-row{display:flex;gap:28px;align-items:flex-end;flex-wrap:wrap}
.icons-row figure{text-align:center;font-size:12.5px;color:#57534a}
.icons-row figure svg{display:block;margin:0 auto 10px}
.layers{display:flex;gap:14px;align-items:flex-end;margin-left:auto}
.checker{background-color:#fff;background-image:linear-gradient(45deg,#e9e4d8 25%,transparent 25%),linear-gradient(-45deg,#e9e4d8 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#e9e4d8 75%),linear-gradient(-45deg,transparent 75%,#e9e4d8 75%);background-size:16px 16px;background-position:0 0,0 8px,8px -8px,-8px 0;border-radius:14px}
.mock{display:grid;grid-template-columns:393px 1fr;gap:56px;align-items:start}
.phone{width:393px;height:852px;border-radius:56px;overflow:hidden;position:relative;box-shadow:0 0 0 10px #1b1b1d,0 0 0 11px #3a3a3c,0 30px 60px rgba(40,30,10,.25);font-family:-apple-system,'SF Pro Text',system-ui,sans-serif}
.wall{position:absolute;inset:0;background:radial-gradient(120% 70% at 20% 10%,#5b7fb9 0%,transparent 60%),radial-gradient(90% 60% at 90% 80%,#9a6fb0 0%,transparent 60%),linear-gradient(170deg,#2f4a7a,#4b3f7d 55%,#7a4e86)}
.status{position:absolute;top:0;left:0;right:0;height:54px;display:flex;justify-content:space-between;align-items:center;padding:6px 34px 0 46px;color:#fff;font-weight:600;font-size:17px}
.island{position:absolute;top:11px;left:50%;transform:translateX(-50%);width:124px;height:36px;border-radius:20px;background:#000}
.sicons{display:flex;gap:6px;align-items:center}
.sicons i{display:block;background:#fff;border-radius:2px}
.hgrid{position:absolute;top:72px;left:27px;right:27px;display:grid;grid-template-columns:repeat(4,60px);justify-content:space-between;row-gap:26px}
.app{width:60px;text-align:center;color:#fff;font-size:11.5px;line-height:1.2;letter-spacing:.01em;text-shadow:0 1px 2px rgba(0,0,0,.25)}
.app img,.app svg{width:60px;height:60px;border-radius:13.4px;display:block;margin-bottom:5px}
.app span{white-space:nowrap;display:block;overflow:visible;margin:0 -10px}
.search{position:absolute;bottom:128px;left:50%;transform:translateX(-50%);background:rgba(255,255,255,.22);backdrop-filter:blur(10px);color:#fff;font-size:13px;font-weight:600;padding:6px 14px;border-radius:20px}
.dock{position:absolute;left:12px;right:12px;bottom:12px;height:96px;border-radius:38px;background:rgba(255,255,255,.22);display:flex;justify-content:space-around;align-items:center;padding:0 14px}
.dock img{width:60px;height:60px;border-radius:13.4px}
.side{display:flex;flex-direction:column;gap:40px}
.ios{width:393px;background:#fff;border-radius:28px;overflow:hidden;box-shadow:0 1px 0 #e4dece,0 12px 30px rgba(40,30,10,.08);font-family:-apple-system,system-ui,sans-serif;color:#000}
.as{padding:18px 18px 20px}
.as-row{display:flex;gap:12px;align-items:center}
.as-row svg{width:62px;height:62px;flex:none}
.as-t{flex:1;min-width:0}.as-t b{font-size:16px;font-weight:600;display:block}.as-t span{font-size:13px;color:#8a8a8e;display:block}
.get{background:#eef0f5;color:#0a7aff;font-weight:700;font-size:15px;padding:5px 20px;border-radius:20px}
.stars{font-size:12px;color:#8a8a8e;margin:10px 0 12px}
.shots{display:flex;gap:8px}
.shot{flex:1;height:250px;border-radius:14px;padding:14px 12px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
.shot b{font-family:'Bricolage Grotesque';font-weight:800;font-size:19px;line-height:1.05;font-variation-settings:'opsz' 24}
.shot .scr{height:150px;border-radius:12px 12px 0 0;margin:0 6px -14px;padding:12px 10px}
.tt{padding:20px 18px 22px;text-align:center}
.tt .handle{font-weight:700;font-size:17px;margin-top:10px}
.tt .stats{display:flex;justify-content:center;gap:26px;margin:12px 0 14px;font-size:12.5px;color:#8a8a8e}
.tt .stats b{display:block;color:#000;font-size:16px}
.tt .btns{display:flex;gap:8px;justify-content:center}
.tt .btns span{padding:9px 0;width:150px;border-radius:6px;font-weight:600;font-size:14.5px}
.tt .bio{font-size:13.5px;margin-top:12px}
.comment{display:flex;gap:10px;align-items:center;padding:14px 18px;border-top:1px solid #efefef;font-size:13.5px;text-align:left}
.sizes{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.sizes .panel{justify-content:flex-start;gap:34px;padding:44px 34px 26px;align-items:flex-end}
.sizes figure{text-align:center;font-size:11.5px}
.sizes figure svg{display:block;margin:0 auto 8px}
.mono3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.mono3 .panel{height:200px}
.mono3 .sym{position:absolute;right:16px;bottom:14px}
footer{margin-top:96px;font-size:13px;color:#6f6a5f}
code{font-size:12.5px;background:#ece7dc;padding:1px 6px;border-radius:5px}
ul.files{columns:2;column-gap:40px;margin-top:12px;list-style:none}
ul.files li{padding:3px 0;font-size:13.5px;break-inside:avoid}
"""

def render(DIRS, g):
    OUT = g['OUT']; SAF, INK, WHITE, DARK = g['SAF'], g['INK'], g['WHITE'], g['DARK']
    P_translate, pth, tf, fmt = g['P_translate'], g['pth'], g['tf'], g['fmt']
    symbol_bounds, symbol_body, lockup_geometry, icon_svg = g['symbol_bounds'], g['symbol_body'], g['lockup_geometry'], g['icon_svg']

    assets = OUT + '/presentation-assets'
    os.makedirs(assets + '/apps', exist_ok=True); os.makedirs(assets + '/fonts', exist_ok=True)
    for f in os.listdir('/tmp/sayfie-research'):
        if f.endswith('.jpg'): shutil.copy('/tmp/sayfie-research/' + f, assets + '/apps/' + f.replace('home-', ''))
    for f in ('bricolage.ttf', 'jakarta.ttf'): shutil.copy('/tmp/sayfie-fonts/' + f, assets + '/fonts/' + f)

    def icon(d, mode='default', size=120, clip='sq', layers=None, cls=''):
        return (f'<svg class="{cls}" width="{size}" height="{size}" viewBox="0 0 1024 1024">'
                f'<g clip-path="url(#{clip})">{icon_svg(d, mode, layers)}</g></svg>')

    def symbol(d, scheme, h):
        x0, y0, x1, y1 = symbol_bounds(d); k = h / (y1 - y0); w = (x1 - x0) * k
        body = symbol_body(d, scheme, k, -x0 * k, -y0 * k)
        return f'<svg width="{w:.1f}" height="{h}" viewBox="0 0 {w:.2f} {h}">{body}</svg>'

    def wordmark(d, fill, h):
        H = d.asc + d.desc; k = h / H
        return (f'<svg width="{d.word_w * k:.1f}" height="{h}" viewBox="0 0 {d.word_w:.2f} {H:.2f}">'
                f'{pth(P_translate(d.word_d, 0, d.asc), fill)}</svg>')

    def lockup(d, scheme, h, word_fill=None):
        k2, tx, ty, wx, wb, LW, LH = lockup_geometry(d)
        sym = symbol_body(d, scheme, k2, tx, ty, lock=True)
        wf = WHITE if scheme == 'colour-dark' else (INK if scheme == 'colour' else scheme)
        s = h / LH
        return (f'<svg width="{LW * s:.1f}" height="{h}" viewBox="0 0 {LW:.2f} {LH:.2f}">{sym}'
                f'{pth(P_translate(d.word_d, wx, wb), word_fill or wf)}</svg>')

    defs = (f'<svg width="0" height="0" style="position:absolute"><defs><clipPath id="sq"><path d="{superellipse()}"/></clipPath>'
            f'<clipPath id="circ"><circle cx="512" cy="512" r="512"/></clipPath></defs></svg>')

    h = []
    h.append(f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Sayfie - logo and app icon, round 1</title><style>{CSS}</style></head><body>{defs}<div class="page">')
    # ---------------- cover
    h.append('<div class="eyebrow">Sayfie &middot; Logo and app icon &middot; Round 1 &middot; 1 October 2026</div>')
    h.append('<h1 style="margin-top:14px">Three directions</h1>')
    h.append('<p class="lede">Three different ideas, not three versions of one. Each has a symbol, a wordmark, a lockup and an app icon '
             'in default, dark and tinted, shown at real size next to the apps your users already have. Pick one; the chosen '
             'direction then gets refined: spacing, optical balance, the full icon set and a short usage sheet. '
             '<b>Sayfie</b> is a working name and every mark here is subject to the pending trademark checks.</p>')
    # ---------------- overview
    h.append('<section><div class="cols3">')
    for d in DIRS:
        c = COPY[d.key]
        h.append(f'<div class="card"><div class="ov-head"><span class="ov-letter">{d.key.upper()}</span><h3 style="margin:0">{d.name}</h3></div>'
                 f'<p class="muted">{c["idea"]}</p><div class="ov-icon">{icon(d, size=168)}</div>'
                 f'<div class="panel" style="background:#f7f4ed;height:120px;margin-bottom:12px">{lockup(d, "colour", 58)}</div>'
                 f'<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">'
                 f'<div class="panel" style="background:{DARK};height:96px">{icon(d, "dark", 56)}&nbsp;&nbsp;&nbsp;{icon(d, "tinted", 56)}</div>'
                 f'<div class="panel" style="background:{SAF};height:96px">{symbol(d, INK, 54)}</div></div></div>')
    h.append('</div></section>')
    # ---------------- shared wordmark note
    h.append('<section style="margin-top:56px"><div class="card" style="display:grid;grid-template-columns:1fr 1.25fr;gap:40px;align-items:center">'
             '<div><span class="eyebrow">Shared fix in all three wordmarks</span><h3 style="margin-top:8px">The y is redrawn so “Say” always reads first</h3>'
             '<p class="muted" style="margin-top:6px">Bricolage Grotesque’s own y is shaped like a u with a hook, so at a glance “Say” can read '
             'as “Sau”, and the name drifts towards “Safie”. Every direction replaces it with a straight-armed y built from Bricolage’s '
             'own v, same weight and angles, running on into a clean descender. All letters are outlined from the font and then edited, never typed.</p></div>')
    # before/after
    from words import word as _word
    ax = DIRS[1].ax
    ds_stock, w_stock = _word('Sayfie', ax, 100, 0, 0, kern=DIRS[1].kern, custom={'y': lambda a, s, x, b: (__import__('pathkit').P(), 0)} )
    from glyphs import glyph as _glyph
    gs = []; cx = 0
    for i, ch in enumerate('Sayfie'):
        gg = _glyph('bricolage', ax, ch, 100, cx, 0); gs.append(gg['d']); cx += gg['adv'] + DIRS[1].kern.get(i, 0) * 100
    H = 100 * 0.92
    h.append('<div style="display:flex;gap:44px;align-items:center;justify-content:center">'
             f'<figure style="text-align:center"><svg width="{cx * .62:.0f}" height="{H * .62:.0f}" viewBox="0 -76 {cx:.1f} {H}"><path fill="#b9b2a3" d="{"".join(gs)}"/></svg><div class="small muted">Stock Bricolage y</div></figure>'
             f'<figure style="text-align:center">{wordmark(DIRS[1], INK, int(H * .62))}<div class="small muted">Redrawn y</div></figure></div></div></section>')
    # ---------------- research
    h.append('<section><span class="eyebrow">Before drawing: the shelf</span><h2 style="margin-top:8px">How each direction stands apart</h2>'
             '<p class="lede">The nine App Store icons named in the brief, as they appear today, with the three directions at the same size.</p>'
             '<div class="card" style="margin-top:28px"><div class="shelf">')
    for k, name in COMPETITORS:
        h.append(f'<figure><img src="presentation-assets/apps/{k}.jpg" alt="{name}">{name}</figure>')
    h.append('<div class="divider"></div>')
    for d in DIRS:
        h.append(f'<figure class="ours">{icon(d, size=72, cls="ic")}{d.key.upper()} &middot; {d.name}</figure>')
    h.append('</div><div class="cols3" style="margin-top:30px;gap:36px">'
             '<div><h3>What is on the shelf</h3><p class="muted">ELSA: gradient star on white. Speak: blue waveform pills. BoldVoice: a pink '
             'gradient B made of sound bars. Praktika: a white P drawn as a speech bubble, on violet. Duolingo: the green owl. '
             'Teleprompter.com: lines of script. BIGVU: white glyphs in a magenta glow. CapCut: a black bow-tie shape. Instagram: '
             'a camera on its gradient.</p></div>'
             '<div><h3>The gaps</h3><p class="muted">The shelf is blue, violet, green, magenta, and black on white or dark. None is a warm '
             'yellow, so saffron alone already separates Sayfie. Three draw sound or speech (a waveform, sound bars, a bubble) and one '
             'draws text. Only one shows a face, and it is a mascot. None shows the person who is speaking.</p></div>'
             '<div><h3>The three answers</h3><p class="muted"><b>A</b> is a face but not a character: no body, no round eyes. '
             '<b>B</b> is the only icon that shows the user. <b>C</b> is a letter with no bubble and no sound bars, unlike Praktika and '
             'BoldVoice. All three avoid microphones, waveforms, teleprompters, sparkles and plain speech bubbles.</p></div>'
             '</div></div></section>')

    # ---------------- direction details
    shot_copy = [('Practise in private', '#fbeacd', INK), ('Hear it said well', '#f0b449', INK), ('Say it to the world', '#1d1910', '#ffffff')]
    for d in DIRS:
        c = COPY[d.key]
        h.append('<div class="rule"></div>')
        h.append(f'<section style="margin-top:72px"><span class="eyebrow">Direction {d.key.upper()}</span>'
                 f'<h2 style="margin-top:8px">{d.name}</h2><p class="lede" style="margin-top:8px">{c["idea"]}</p>'
                 f'<div class="dir-head"><div><p>{c["rationale"]}</p></div><div>'
                 f'<div class="note"><b>How it stands apart.</b> {c["apart"]}</div>'
                 f'<div class="note"><b>Watch out.</b> {c["watch"]}</div>'
                 f'<div class="note"><b>Wordmark.</b> {c["word"]}</div></div></div>')
        # identity
        h.append('<div class="block"><span class="eyebrow">Symbol, wordmark, lockup</span><div class="grid-ident">'
                 f'<div class="panel" style="background:#fffcf5;border:1px solid #e4dece;height:300px"><span class="tag muted">Symbol</span>{symbol(d, "colour", 170)}</div>'
                 f'<div class="panel" style="background:#fffcf5;border:1px solid #e4dece;height:300px"><span class="tag muted">Wordmark</span>{wordmark(d, INK, 128)}</div></div>'
                 '<div class="grid-lock">'
                 f'<div class="panel" style="background:#fffcf5;border:1px solid #e4dece;height:190px"><span class="tag muted">Lockup on light</span>{lockup(d, "colour", 62)}</div>'
                 f'<div class="panel" style="background:{SAF};height:190px"><span class="tag" style="color:{INK}">On saffron</span>{lockup(d, INK, 62)}</div>'
                 f'<div class="panel" style="background:#1a1a1a;height:190px"><span class="tag" style="color:#bdb7aa">Over the camera</span>{lockup(d, "colour-dark", 62)}</div>'
                 '</div></div>')
        # icon
        lay = ''.join(f'<figure class="small muted" style="text-align:center"><div class="checker" style="width:92px;height:92px">'
                      f'<svg width="92" height="92" viewBox="0 0 1024 1024">{pth(p.d(), INK)}</svg></div>{i + 1}. {n}</figure>'
                      for i, (n, p) in enumerate(d.icon_layers))
        h.append('<div class="block"><span class="eyebrow">App icon, 1024 &times; 1024, built for Icon Composer</span>'
                 '<div class="card" style="display:flex;gap:40px;align-items:flex-end;flex-wrap:wrap"><div class="icons-row">'
                 f'<figure>{icon(d, "default", 190)}Default</figure><figure>{icon(d, "dark", 190)}Dark</figure>'
                 f'<figure>{icon(d, "tinted", 190)}Tinted</figure></div>'
                 f'<div class="layers"><figure class="small muted" style="text-align:center"><div style="width:92px;height:92px;background:{SAF};border-radius:14px"></div>0. background</figure>{lay}</div>'
                 f'<p class="small muted" style="flex-basis:100%;margin-top:4px">A flat saffron background layer and {c["layers"]}. '
                 'Dark: warm near-black background, saffron foreground. Tinted: white foreground on black, which the system recolours '
                 'with the user’s tint. No text, no baked gradients or shadows: Icon Composer adds the glass and light. '
                 'Layer files for all three appearances are in <code>svg/' + d.key + '/icon-composer/</code>.</p></div></div>')
        # mockups
        grid = []
        for k, name in HOME:
            if k == 'SAYFIE': grid.append(f'<div class="app">{icon(d, "default", 60)}<span>Sayfie</span></div>')
            else: grid.append(f'<div class="app"><img src="presentation-assets/apps/{k}.jpg" alt=""><span>{name}</span></div>')
        dock = ''.join(f'<img src="presentation-assets/apps/{k}.jpg" alt="">' for k in DOCK)
        shots = ''.join(
            f'<div class="shot" style="background:{bg};color:{fg}"><b>{t}</b><div class="scr" style="background:{"#fffcf5" if i < 2 else "#2b261b"}">'
            f'<div style="height:8px;width:60%;border-radius:4px;background:{"#e4dece" if i < 2 else "#4a4335"};margin-bottom:8px"></div>'
            f'<div style="height:8px;width:85%;border-radius:4px;background:{"#f0b449" if i == 1 else ("#e4dece" if i < 2 else "#4a4335")};margin-bottom:8px"></div>'
            f'<div style="height:8px;width:70%;border-radius:4px;background:{"#e4dece" if i < 2 else "#4a4335"}"></div></div></div>'
            for i, (t, bg, fg) in enumerate(shot_copy))
        av = d.avatar_layers
        h.append('<div class="block"><span class="eyebrow">In context, at real size (1 px = 1 pt)</span><div class="mock">'
                 f'<div><div class="phone"><div class="wall"></div><div class="status"><span>9:41</span><div class="sicons">'
                 '<i style="width:17px;height:11px"></i><i style="width:15px;height:11px;border-radius:6px"></i><i style="width:25px;height:12px;border-radius:4px"></i></div></div>'
                 f'<div class="island"></div><div class="hgrid">{"".join(grid)}</div><div class="search">&#9906; Search</div><div class="dock">{dock}</div></div>'
                 '<p class="small muted" style="margin-top:22px;width:393px">iPhone home screen, 60 pt icons, between Spotify and Duolingo.</p></div>'
                 '<div class="side">'
                 f'<div><div class="ios as"><div class="as-row">{icon(d, "default", 62)}<div class="as-t"><b>Sayfie</b><span>Speak English on camera</span></div><span class="get">Get</span></div>'
                 f'<div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;&nbsp; 4.8 &middot; 2.1K &nbsp;&nbsp; Education</div><div class="shots">{shots}</div></div>'
                 '<p class="small muted" style="margin-top:12px">App Store search result.</p></div>'
                 f'<div><div class="ios"><div class="tt"><div style="display:flex;justify-content:center">{icon(d, "default", 96, "circ", av)}</div>'
                 '<div class="handle">@sayfie.app</div><div class="stats"><div><b>18</b>Following</div><div><b>48.2K</b>Followers</div><div><b>1.1M</b>Likes</div></div>'
                 '<div class="btns"><span style="background:#fe2c55;color:#fff">Follow</span><span style="background:#f1f1f2;color:#000">Message</span></div>'
                 '<div class="bio">Say what you want to say. To the world.</div></div>'
                 f'<div class="comment">{icon(d, "default", 32, "circ", av)}<div><b>sayfie.app</b> Take 3 is the one. You sound so much calmer.</div></div></div>'
                 '<p class="small muted" style="margin-top:12px">TikTok profile and a comment: the circle crop at 96 and 32 pt. The circle uses a slightly smaller foreground so nothing touches the edge.</p></div>'
                 '</div></div></div>')
        # small sizes
        def sizes(bg, mode, sym_scheme, fg):
            out = ''.join(f'<figure style="color:{fg}">{icon(d, mode, s)}{s} pt</figure>' for s in (60, 40, 29))
            out += f'<figure style="color:{fg}">{symbol(d, sym_scheme, 16)}16 px symbol</figure>'
            return f'<div class="panel" style="background:{bg};border:1px solid {"#e4dece" if bg != "#1a1a1a" else bg}">{out}</div>'
        h.append('<div class="block"><span class="eyebrow">Small-size check</span><div class="sizes">'
                 + sizes('#fffcf5', 'default', 'colour', '#6f6a5f') + sizes('#1a1a1a', 'dark', 'colour-dark', '#bdb7aa') +
                 '</div><p class="small muted" style="margin-top:10px">60 pt home screen, 40 pt Spotlight and notifications, 29 pt Settings. The 16 px symbol is the favicon and browser-tab size.</p></div>')
        # one colour
        def mono(bg, fg, label, lab_col):
            return (f'<div class="panel" style="background:{bg};{"border:1px solid #e4dece;" if bg == WHITE else ""}">'
                    f'<span class="tag" style="color:{lab_col}">{label}</span>{lockup(d, fg, 54)}<span class="sym">{symbol(d, fg, 26)}</span></div>')
        h.append('<div class="block"><span class="eyebrow">One-colour versions</span><div class="mono3">'
                 + mono(WHITE, INK, 'Ink on white', '#6f6a5f') + mono(INK, WHITE, 'White on ink', '#bdb7aa') + mono(SAF, INK, 'Ink on saffron', INK) +
                 '</div></div></section>')

    # ---------------- files
    h.append('<div class="rule"></div><section style="margin-top:72px"><span class="eyebrow">Files</span><h2 style="margin-top:8px">What is in the folder</h2>'
             '<p class="lede">Every mark is a hand-built vector: lines, arcs and curves, letters outlined from the fonts and then edited. No raster, no image generator. '
             'Files follow <code>sayfie-&lt;direction&gt;-&lt;asset&gt;.svg</code>.</p><ul class="files">'
             '<li><code>svg/a|b|c/sayfie-x-symbol.svg</code> symbol, full colour</li>'
             '<li><code>sayfie-x-symbol-ink.svg</code> symbol, one colour</li>'
             '<li><code>sayfie-x-wordmark.svg</code> wordmark, outlined</li>'
             '<li><code>sayfie-x-lockup-horizontal.svg</code> symbol and wordmark</li>'
             '<li><code>sayfie-x-icon-default|dark|tinted.svg</code> 1024 app icon, flattened</li>'
             '<li><code>icon-composer/sayfie-x-icon-&lt;appearance&gt;-layer-N-&lt;name&gt;.svg</code> layers for Icon Composer</li>'
             '<li><code>sayfie-x-mono-ink-on-white.svg</code></li><li><code>sayfie-x-mono-white-on-ink.svg</code></li>'
             '<li><code>sayfie-x-mono-ink-on-saffron.svg</code></li></ul>'
             '<p class="muted" style="margin-top:22px">Not yet done, by design: clear space, minimum sizes, optical tuning and the usage sheet come in round 2 for the chosen direction only.</p></section>')
    h.append('<footer>Competitor icons shown for comparison only and belong to their owners. Typefaces: Bricolage Grotesque and Plus Jakarta Sans, SIL Open Font License.</footer>')
    h.append('</div></body></html>')
    open(OUT + '/sayfie-logo-directions.html', 'w').write(''.join(h))
