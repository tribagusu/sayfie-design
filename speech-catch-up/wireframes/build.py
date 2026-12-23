"""Wireframes for the speech catch-up (record 0141, concept c), revision 2: the catch-up's own switch.

Run: python3 -I build.py  (writes html/*.html, then renders exports/*.png with headless Chrome).
Mid-fidelity on purpose: the app's real dark look (camBg, saffron tint, iOS dark grouped Form) so
the disabled switch and the contrast can be judged, but no polish beyond that. All copy lives in
the constants below, so the PNGs and spec.md cannot drift apart.
"""

import html
import pathlib
import subprocess

HERE = pathlib.Path(__file__).resolve().parent
OUT_HTML = HERE / "html"
OUT_PNG = HERE.parent / "exports"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

# ---------------------------------------------------------------------------
# Copy. Unchanged strings are marked; everything else is new in revision 2.
# ---------------------------------------------------------------------------

PROMISE = "Your voice, your videos and your scripts stay on your phone. No account. No tracking."  # unchanged
NOTICE = "iOS asks you next, on its own screen."  # unchanged

# The door primer (unchanged words, revision 1)
ASK_TITLE = "Text that keeps up with your voice"
ASK_BODY = ("While you record, Sayfie can listen for your script's words on this iPhone. "
            "Then the text keeps moving in a noisy room, and catches up when it falls behind you. "
            "It also times your captions.")
ALLOW = "Allow speech recognition"
CONTINUE = "Continue without it"

# The switched-off fallback (body changed: it no longer leans on Pause on silence)
OFF_TITLE = "Speech recognition is off for Sayfie"
OFF_BODY = ("Without it, the text can't catch up with you. "
            "Two taps in Settings turn it back on. Then come back to Sayfie.")

# The purpose string (unchanged from revision 1, still true)
USAGE = ("Sayfie listens to your voice on this iPhone, to time your captions and to keep the text "
         "with you as you read. Nothing you say leaves your phone.")

# Camera settings
PAUSE = "Pause on silence"
SWITCH = "Listen for your words"
P_RUNS = "The text waits when you stop talking."
P_OLD = "The text waits when you stop talking. In a noisy place, turn this off."  # today's footer
L_WHAT = "The text keeps moving while you talk, even in a noisy room, and catches up when it falls behind you."
L_ALLOWED = L_WHAT + " Speech recognition listens for English words, only on this iPhone."
L_NOT_ASKED = L_WHAT + " It needs speech recognition, which listens for English words only on this iPhone."
L_REFUSED = L_WHAT + " It needs speech recognition, which is off for Sayfie."
ROW_NOT_ASKED = "Allow speech recognition"
ROW_REFUSED = "Turn on speech recognition"

# VoiceOver
VO_SWITCH_HINT_NOT_ASKED = "Works after you allow speech recognition."
VO_SWITCH_HINT_REFUSED = "Works after you turn on speech recognition in iPhone Settings."
VO_ROW_HINT_NOT_ASKED = "iOS asks you next."
VO_ROW_HINT_REFUSED = "Opens iPhone Settings."

# Privacy page, "Your voice"
VOICE_NEW = ("Pause on silence listens only to how loud you are. While the camera is open, speech "
             "recognition also listens for your script's words, so the text keeps up with you. Nothing "
             "it hears is saved. To stop it, turn off Listen for your words in Camera settings. Captions are "
             "timed by speech recognition too. It runs only on this iPhone, and if it can't run on the "
             "phone, Sayfie doesn't use it.")
VOICE_REV1 = ("Pause on silence listens to how loud you are and, with speech recognition, for the words "
              "of your script, so the text keeps up with you. Nothing it hears is saved. Captions are timed "
              "by speech recognition too. It runs only on this iPhone, and if it can't run on the phone, "
              "Sayfie doesn't use it.")
VOICE_OLD = ("Pause on silence listens only to how loud you are, not to your words. Captions are timed by "
             "speech recognition that runs on this iPhone, and if it can't run on the phone, Sayfie "
             "doesn't use it.")  # unchanged on iOS 18 to 25

# ---------------------------------------------------------------------------
# Look
# ---------------------------------------------------------------------------

CSS = """
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: -apple-system, 'SF Pro Text', Helvetica, Arial, sans-serif; background: #ffffff; color: #111; padding: 24px; }
.head { font-size: 13px; letter-spacing: .06em; text-transform: uppercase; color: #555; margin-bottom: 4px; }
h1 { font-size: 22px; margin-bottom: 16px; }
.row { display: flex; gap: 28px; align-items: flex-start; }
.phone { width: 390px; height: 844px; border: 2px solid #222; border-radius: 44px; overflow: hidden; position: relative; background: #000; color: #fff; flex: none; }
.cap { font-size: 12px; color: #555; margin-top: 6px; text-align: center; width: 390px; }
.status { height: 47px; display: flex; justify-content: space-between; align-items: center; padding: 0 28px; font-size: 15px; font-weight: 600; color: #fff; position: relative; z-index: 3; }
.notes { font-size: 14px; line-height: 1.5; color: #222; max-width: 420px; }
.notes p { margin-bottom: 8px; }
.notes h2 { font-size: 15px; margin: 14px 0 6px; }
.notes ol, .notes ul { padding-left: 20px; }
.notes li { margin-bottom: 6px; }
.notes code { font-size: 12.5px; background: #f1f1f1; padding: 0 3px; border-radius: 3px; }
.tag { display: inline-block; font-size: 12px; border: 1px solid #333; border-radius: 4px; padding: 0 5px; margin-right: 4px; background: #fff; }
.key { display: inline-block; width: 14px; height: 10px; vertical-align: middle; margin-right: 4px; }
.key.chg { outline: 2px solid #19c3e6; } .key.tgt { outline: 1.5px dashed #ff3bd4; }

/* change and touch-target markers: colours outside the app's palette so they never read as design */
.changed { outline: 2px solid #19c3e6; outline-offset: -2px; }
.target { outline: 1.5px dashed #ff3bd4; outline-offset: -1px; }

/* Takes page under the door primer */
.under { position: absolute; inset: 47px 0 0 0; padding: 12px 16px; }
.navtitle { font-size: 34px; font-weight: 700; margin: 6px 4px 14px; }
.card { background: #1c1c1e; border-radius: 8px; height: 74px; margin-bottom: 10px; }
.dim { position: absolute; inset: 0; background: rgba(0,0,0,.55); z-index: 1; }

/* the primer (record 0059's sheet: camBg, 20 gutter, 24 top, 12 spacing, 44 buttons, radius 8) */
.sheet { position: absolute; left: 0; right: 0; bottom: 0; background: #1a1a1a; color: #fff; border-radius: 8px 8px 0 0; padding: 24px 20px 38px; z-index: 2; }
.tile { width: 52px; height: 52px; border-radius: 8px; background: rgba(255,255,255,.18); display: flex; align-items: center; justify-content: center; margin-bottom: 12px; }
.tile svg { width: 26px; height: 26px; }
.s-title { font-size: 20px; font-weight: 700; margin-bottom: 12px; line-height: 1.25; }
.s-body { font-size: 17px; line-height: 1.38; margin-bottom: 12px; }
.s-promise { font-size: 13px; line-height: 1.38; color: rgba(255,255,255,.79); margin-bottom: 12px; }
.s-notice { font-size: 12px; color: rgba(255,255,255,.79); margin-bottom: 16px; font-weight: 600; }
.btn { height: 44px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 600; }
.btn.primary { background: #ffc766; color: #2e2008; margin-bottom: 4px; }
.btn.text { color: #ffc766; }

/* the iOS alert */
.alert { position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%); width: 270px; background: rgba(40,40,42,.97); border-radius: 14px; text-align: center; overflow: hidden; z-index: 4; color: #fff; }
.alert .a-body { padding: 18px 16px 14px; }
.alert b { display: block; font-size: 17px; margin-bottom: 6px; }
.alert p { font-size: 13px; line-height: 1.35; }
.alert .a-btns { display: flex; border-top: 1px solid #48484a; }
.alert .a-btns div { flex: 1; height: 44px; display: flex; align-items: center; justify-content: center; font-size: 17px; color: #ffc766; }
.alert .a-btns div + div { border-left: 1px solid #48484a; font-weight: 600; }

/* the camera behind Camera settings */
.camera { position: absolute; inset: 0; background: linear-gradient(#3a3a3a, #262626); }

/* Camera settings: a dark grouped Form in a sheet (sheet #1C1C1E, cells #2C2C2E, secondary label 60 %) */
.settings { position: absolute; left: 0; right: 0; bottom: 0; background: #1c1c1e; border-radius: 10px 10px 0 0; padding: 8px 0 30px; overflow: hidden; z-index: 2; }
.grab { width: 36px; height: 5px; border-radius: 3px; background: #5a5a5e; margin: 0 auto 10px; }
.settings .bar { text-align: center; font-weight: 600; font-size: 17px; margin-bottom: 18px; }
.group { background: #2c2c2e; border-radius: 10px; margin: 0 16px; }
.cell { min-height: 44px; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 11px 16px; font-size: 17px; line-height: 1.29; position: relative; }
.cell + .cell::before { content: ''; position: absolute; top: 0; left: 16px; right: 0; border-top: .5px solid #48484a; }
.cell .lbl.dimmed { color: rgba(235,235,245,.6); }
.toggle { width: 51px; height: 31px; border-radius: 16px; background: #ffc766; position: relative; flex: none; }
.toggle::after { content: ''; position: absolute; right: 2px; top: 2px; width: 27px; height: 27px; border-radius: 50%; background: #fff; }
.toggle.off { background: #39393d; } .toggle.off::after { right: auto; left: 2px; }
.toggle.disabled { opacity: .5; }
.seg { flex: 1; height: 32px; border-radius: 9px; background: rgba(118,118,128,.24); display: flex; font-size: 13px; font-weight: 500; }
.seg span { flex: 1; display: flex; align-items: center; justify-content: center; }
.seg span:first-child { background: #636366; border-radius: 7px; margin: 2px; }
.ghdr { font-size: 13px; color: rgba(235,235,245,.6); text-transform: uppercase; padding: 0 32px 7px; }
.gftr { font-size: 13px; color: rgba(235,235,245,.6); padding: 7px 32px 0; line-height: 1.38; margin-bottom: 26px; }
.action { color: #ffc766; }
.glyph { color: rgba(255,255,255,.79); font-size: 17px; flex: none; }

/* AX5: system sizes at accessibility extra extra extra large (body 53, footnote 44 -> scaled for the 390 frame) */
.ax .settings { top: 47px; padding-top: 6px; }
.ax .bar { font-size: 22px; }
.ax .cell { font-size: 40px; line-height: 1.18; padding: 14px 16px; align-items: center; }
.ax .ghdr { font-size: 30px; }
.ax .gftr { font-size: 30px; line-height: 1.22; }
.ax .scroll { position: absolute; right: 3px; width: 3px; border-radius: 2px; background: #8e8e93; }

/* Privacy page */
.priv { position: absolute; inset: 47px 0 0 0; padding: 6px 16px; }
.priv .pt { font-size: 17px; font-weight: 600; text-align: center; margin-bottom: 18px; }
.fact { display: flex; gap: 12px; background: #1c1c1e; border-radius: 8px; padding: 14px; margin-bottom: 10px; }
.fact .ic { width: 28px; flex: none; color: #ffc766; font-size: 13px; }
.fact b { display: block; font-size: 17px; margin-bottom: 4px; }
.fact p { font-size: 15px; line-height: 1.38; color: rgba(255,255,255,.79); }
.fact.faded { opacity: .4; }
"""

WAVEFORM = ('<svg viewBox="0 0 26 26" fill="#fff"><rect x="2" y="10" width="2.6" height="6" rx="1.3"/>'
            '<rect x="7" y="6" width="2.6" height="14" rx="1.3"/><rect x="12" y="2" width="2.6" height="22" rx="1.3"/>'
            '<rect x="17" y="7" width="2.6" height="12" rx="1.3"/><rect x="22" y="10" width="2.6" height="6" rx="1.3"/></svg>')

LEGEND = ('<p style="font-size:12.5px;color:#555"><span class="key chg"></span>changed in revision 2 '
          '&nbsp; <span class="key tgt"></span>touch target, 44 pt or more</p>')


def esc(s):
    return html.escape(s)


def page(fid, title, phones, notes_html):
    width = 24 * 2 + 420 + 28 + len(phones) * 418
    blocks = "".join(f'<div><div class="phone{extra}"><div class="status"><span>9:41</span><span>●●●</span></div>'
                     f'{body}</div>{f"<div class=cap>{esc(cap)}</div>" if cap else ""}</div>'
                     for body, extra, cap in phones)
    return f"""<!doctype html><html><head><meta charset="utf-8"><title>{esc(title)}</title>
<style>{CSS} body {{ width: {width}px; }}</style></head><body>
<div class="head">Speech catch-up · revision 2 · {fid}</div><h1>{esc(title)}</h1>
<div class="row">{blocks}<div class="notes">{LEGEND}{notes_html}</div></div></body></html>"""


def takes_under():
    cards = "".join('<div class="card"></div>' for _ in range(6))
    return f'<div class="under"><div class="navtitle">Takes</div>{cards}</div><div class="dim"></div>'


def primer(title, body, actions, promise=True, notice=True, changed_body=False):
    body_cls = "s-body changed" if changed_body else "s-body"
    parts = [f'<div class="sheet"><div class="tile">{WAVEFORM}</div>',
             f'<div class="s-title">{esc(title)}</div>',
             f'<div class="{body_cls}">{esc(body)}</div>']
    if promise:
        parts.append(f'<div class="s-promise">{esc(PROMISE)}</div>')
    if notice:
        parts.append(f'<div class="s-notice">{esc(NOTICE)}</div>')
    else:
        parts.append('<div style="height:4px"></div>')
    parts.append(f'<div class="btn primary target">{esc(actions[0])}</div>')
    parts.append(f'<div class="btn text target">{esc(actions[1])}</div></div>')
    return "".join(parts)


def toggle(on=True, disabled=False):
    cls = "toggle" + ("" if on else " off") + (" disabled" if disabled else "")
    return f'<div class="{cls}"></div>'


def catch_up_section(state, switch_on=True, changed=True):
    """state: allowed | not_asked | refused. Returns the new section, or '' when hidden."""
    ready = state == "allowed"
    dimmed = switch_on and not ready
    label_cls = "lbl dimmed" if dimmed else "lbl"
    rows = [f'<div class="cell target"><span class="{label_cls}">{esc(SWITCH)}</span>{toggle(switch_on, dimmed)}</div>']
    if dimmed and state == "not_asked":
        rows.append(f'<div class="cell target"><span class="action">{esc(ROW_NOT_ASKED)}</span></div>')
    if dimmed and state == "refused":
        rows.append(f'<div class="cell target"><span class="action">{esc(ROW_REFUSED)}</span><span class="glyph">↗</span></div>')
    footer = {"allowed": L_ALLOWED, "not_asked": L_NOT_ASKED, "refused": L_REFUSED}[state]
    mark = " changed" if changed else ""
    return (f'<div class="group{mark}">{"".join(rows)}</div>'
            f'<div class="gftr{mark}">{esc(footer)}</div>')


def settings_sheet(state=None, switch_on=True, top=150):
    """state None = iOS 18 to 25 or Split take: today's sheet."""
    runs = state == "allowed" and switch_on
    p_footer = P_RUNS if runs else P_OLD
    p_mark = " changed" if runs else ""
    new = catch_up_section(state, switch_on) if state else ""
    return f"""<div class="camera"></div><div class="settings" style="top:{top}px"><div class="grab"></div><div class="bar">Camera settings</div>
<div class="group"><div class="cell">Mirror output{toggle()}</div>
<div class="cell">Thumb scroll{toggle()}</div>
<div class="cell"><div class="seg"><span>720p</span><span>1080p</span><span>4K</span></div></div></div>
<div class="gftr" style="margin-bottom:14px"></div>
<div class="ghdr">Script</div>
<div class="group"><div class="cell"><div class="seg"><span>Auto</span><span>Left</span><span>Right</span></div></div>
<div class="cell target">{esc(PAUSE)}{toggle()}</div></div>
<div class="gftr{p_mark}">{esc(p_footer)}</div>{new}</div>"""


def ax_sheet(scroll_top, thumb_top):
    """AX5, refused state, the sheet at the large detent, scrolled by scroll_top px."""
    body = f"""<div class="ghdr">Script</div>
<div class="group"><div class="cell"><div class="seg" style="height:44px;font-size:22px"><span>Auto</span><span>Left</span><span>Right</span></div></div>
<div class="cell target">{esc(PAUSE)}{toggle()}</div></div>
<div class="gftr">{esc(P_OLD)}</div>
<div class="group changed"><div class="cell target"><span class="lbl dimmed">{esc(SWITCH)}</span>{toggle(True, True)}</div>
<div class="cell target"><span class="action">{esc(ROW_REFUSED)}</span><span class="glyph" style="font-size:36px">↗</span></div></div>
<div class="gftr changed">{esc(L_REFUSED)}</div>"""
    return (f'<div class="camera"></div><div class="settings"><div class="grab"></div><div class="bar">Camera settings</div>'
            f'<div style="position:absolute;left:0;right:0;top:{80 - scroll_top}px">{body}</div>'
            f'<div class="scroll" style="top:{thumb_top}px;height:150px"></div></div>')


# ---------------------------------------------------------------------------
# Frames
# ---------------------------------------------------------------------------

FRAMES = []

FRAMES.append(("01-door-primer-ask", "Record door: the Speech primer (words unchanged, conditions changed)",
    [(takes_under() + primer(ASK_TITLE, ASK_BODY, [ALLOW, CONTINUE]), "", None)],
    f"""<p><span class="tag">When</span> After the Record choice sheet closes, before the camera screen is pushed. Never on the camera screen.</p>
<h2>Shows only if all hold</h2><ol><li>iOS 26 or later.</li><li>Full take, with <b>{esc(SWITCH)}</b> on (on by default). <i>Revision 2: was "Pause on silence on".</i> Never for Split take.</li>
<li>Speech recognition is <i>Not asked yet</i> (never answered, here or for captions).</li><li>This phone has an on-device English, when that is knowable before asking (open in <code>eng/decisions.md</code>).</li>
<li>The door has never shown it (flag set on showing, whatever the answer).</li><li>The camera primer did not run in this same door opening.</li></ol>
<h2>Actions</h2><ul><li><b>{esc(ALLOW)}</b>: iOS alert (02). Either answer: sheet closes, camera opens.</li>
<li><b>{esc(CONTINUE)}</b>: sheet closes, camera opens. The switch <b>stays on</b>, drawn dimmed in Camera settings (05) until Speech is allowed.</li><li>Swipe down: same as {esc(CONTINUE)}.</li></ul>
<p>Words checked against revision 2: none names Pause on silence, so title, body and buttons stay as approved.</p>
<p>Buttons: 44 pt tall, full width (<code>EditButtonStyle</code> large).</p>"""))

FRAMES.append(("02-ios-alert", "Record door: the iOS alert (purpose string unchanged)",
    [(takes_under() + f"""<div class="alert"><div class="a-body"><b>“Sayfie” Would Like to Access Speech Recognition</b>
<p>{esc(USAGE)}</p></div><div class="a-btns"><div>Don’t Allow</div><div>Allow</div></div></div>""", "", None)],
    """<p>The alert is the system's. Only the body line is ours: <code>NSSpeechRecognitionUsageDescription</code>.</p>
<p><b>Revision 2: no change.</b> The string names the two uses (captions, keeping the text with you) and never names a switch, so tying the listening to its own switch keeps it true.</p>
<p>The system draws the alert in its own accent, not ours; shown in saffron here only to match the frame.</p>
<h2>After the answer</h2><ul><li>Allow: the camera opens with the catch-up on.</li><li>Don't Allow: the camera opens, level gate only. Camera settings then shows 06.</li></ul>"""))

FRAMES.append(("03-door-primer-switched-off", "Speech primer, switched-off fallback (body changed)",
    [(takes_under() + primer(OFF_TITLE, OFF_BODY, ["Open Settings", CONTINUE], promise=False, notice=False, changed_body=True), "", None)],
    f"""<p><span class="tag">Fallback</span> The door never opens the primer when Speech is already Off. This variant appears only if the shared view stays on screen after a refusal.</p>
<p>Recommended (unchanged): on a refusal from the door, close the sheet and open the camera; do not show this.</p>
<p><b>Revision 2:</b> the body said "the text follows only how loud you are". With Pause on silence off that is false (the text scrolls at the Speed), so it now names what is lost, whatever Pause on silence is: "{esc(OFF_BODY)}"</p>"""))

FRAMES.append(("04-settings-ios26-allowed", "Camera settings, iOS 26+, Full take, Speech allowed",
    [(settings_sheet("allowed"), "", "Sheet drawn at the large detent")],
    f"""<p><span class="tag">State</span> iOS 26+, Full take, Speech allowed, both switches on (the default).</p>
<h2>Layout</h2><p>A new section right under the Script section, no header: the <b>{esc(SWITCH)}</b> switch and its own footer. Each switch keeps its own footer, so no footer explains both.</p>
<h2>Footers</h2><ul><li>Pause on silence: "{esc(P_RUNS)}" The old "In a noisy place, turn this off" is dropped while the catch-up runs: in noise the words now keep the text moving, so turning the gate off would be the wrong advice.</li>
<li>{esc(SWITCH)}: what it does, then that it listens for English, only on this iPhone.</li></ul>
<p>At the medium detent the new section is below the fold; the Form scrolls (<code>presentationContentInteraction(.scrolls)</code>, as today).</p>"""))

FRAMES.append(("05-settings-ios26-not-asked", "Camera settings, iOS 26+, Speech not asked yet",
    [(settings_sheet("not_asked"), "", "Sheet drawn at the large detent")],
    f"""<p><span class="tag">State</span> iOS 26+, Full take, the switch on, Speech never answered (Continue without it at the door, or a path that skips the door).</p>
<h2>The dimmed switch</h2><ul><li>The switch keeps <b>on</b>, drawn with the system's disabled look (50 %). Its saffron still reads as on: 3.4 : 1 against the cell.</li>
<li>Its label stays at the secondary label colour, 5.3 : 1, not the system's 2.4 : 1 dimmed grey.</li>
<li>VoiceOver: "{esc(SWITCH)}, switch button, on, dimmed. {esc(VO_SWITCH_HINT_NOT_ASKED)}"</li></ul>
<h2>The action row</h2><ul><li>"<b>{esc(ROW_NOT_ASKED)}</b>", saffron, a full Form row (44 pt), right under the switch. The same words as the primer's button and the iOS alert.</li>
<li>Tap: the iOS alert at once, no second sheet. VoiceOver: "{esc(ROW_NOT_ASKED)}, button. {esc(VO_ROW_HINT_NOT_ASKED)}"</li>
<li>Allow: the row goes, the switch lights, the footers become 04's, and the catch-up starts in this camera session. Don't Allow: 06.</li></ul>
<p>Pause on silence keeps today's footer: until speech recognition runs, "turn this off" in noise is still right.</p>"""))

FRAMES.append(("06-settings-ios26-refused", "Camera settings, iOS 26+, Speech refused",
    [(settings_sheet("refused"), "", "Sheet drawn at the large detent")],
    f"""<p><span class="tag">State</span> iOS 26+, Full take, the switch on, Speech refused (here, at the door, for captions, or later in iPhone Settings).</p>
<h2>The action row</h2><ul><li>"<b>{esc(ROW_REFUSED)}</b>" with a trailing <code>arrow.up.right</code> (the Privacy page's "Privacy policy" row pattern: saffron title, glyph in camText2). The arrow says "this leaves Sayfie".</li>
<li>Tap: iPhone Settings, Sayfie's page. VoiceOver: "{esc(ROW_REFUSED)}, button. {esc(VO_ROW_HINT_REFUSED)}" The arrow is hidden from VoiceOver.</li>
<li>The switch's VoiceOver hint: "{esc(VO_SWITCH_HINT_REFUSED)}"</li></ul>
<p>The footer says why ("which is off for Sayfie"); the row says what to do. Status in the footer, action in the row, so nothing is said twice.</p>
<p>Leaving for Settings backgrounds the app and stops the camera (<code>ScenePolicy</code> <code>.leave</code>); this sheet cannot open during a take. On return the sheet reads the permission again: allowed means 04.</p>"""))

FRAMES.append(("07-settings-ios26-switched-off", "Camera settings, iOS 26+, the reader turned the catch-up off",
    [(settings_sheet("allowed", switch_on=False), "", "Sheet drawn at the large detent")],
    f"""<p><span class="tag">State</span> iOS 26+, Full take, Speech allowed, the reader turned <b>{esc(SWITCH)}</b> off (for example a script in another language).</p>
<ul><li>The switch is enabled; no action row.</li><li>Its footer is the same as 04: iOS footers describe the setting, not its value.</li>
<li>Pause on silence's footer goes back to today's, "turn this off" in noise, because nothing keeps the text moving in noise now. It changes live when the catch-up switch flips.</li>
<li>Both switches work alone: Pause on silence off with the catch-up on means a steady scroll that only glides forward.</li></ul>
<h2>Off, with Speech not allowed</h2><p>The switch is <b>never dimmed while off</b>, so it is never a dead end. Turning it on with Speech not allowed shows 05 or 06 (dimmed on, with the action row); it does not pop the iOS alert by itself. The footer follows the Speech state in every case.</p>"""))

FRAMES.append(("08-settings-ios18-25", "Camera settings, iOS 18 to 25, and every Split take (unchanged)",
    [(settings_sheet(None), "", "Today's sheet, word for word")],
    f"""<p><span class="tag">State</span> iOS 18 to 25 (the XR), any Speech answer. Also the Split take camera on every iOS, whose sheet keeps its Tight cuts section below.</p>
<p>No switch, no row, today's footer: "{esc(P_OLD)}"</p>
<p>Also used on iOS 26+ once the phone is known to have no on-device English (fails closed): the switch is hidden rather than offered for something that cannot run.</p>"""))

FRAMES.append(("09-privacy-voice-fact", "Privacy page, \"Your voice\" fact, iOS 26+",
    [(f"""<div class="priv"><div class="pt">Privacy</div>
<div class="fact faded"><div class="ic">▢</div><div><b>Your scripts and videos</b><p>Your scripts, takes and Day 1 videos are saved inside Sayfie on this iPhone…</p></div></div>
<div class="fact changed"><div class="ic">≋</div><div><b>Your voice</b><p>{esc(VOICE_NEW)}</p></div></div>
<div class="fact faded"><div class="ic">☁</div><div><b>Not in iCloud Backup</b><p>Sayfie keeps its files out of your iPhone's iCloud Backup…</p></div></div></div>""", "", None)],
    f"""<p><span class="tag">iOS 26+</span> shown, changed again in revision 2.</p>
<p>Revision 1 said Pause on silence listens for the words. Now the words belong to their own switch, so Pause on silence goes back to "only how loud you are", and the fact names the switch that turns the listening off.</p>
<p>"While the camera is open" is exact: the recognizer runs while the camera is up, though words move the text only while a take records.</p>
<p><span class="tag">iOS 18 to 25</span> unchanged, still true there:</p><p style="font-style:italic">{esc(VOICE_OLD)}</p>
<p>Title, glyph and the order of facts unchanged. The "What Sayfie can use" footer stays true.</p>"""))

FRAMES.append(("10-settings-ax5", "Camera settings at AX5, Speech refused (the longest state)",
    [(ax_sheet(0, 120), " ax", "Large detent, top of the Script section"),
     (ax_sheet(560, 520), " ax", "Scrolled to the end")],
    f"""<p><span class="tag">Size</span> Accessibility Extra Extra Extra Large (AX5). Text drawn at about 0.75 of its real size so the frame fits; the proportions hold.</p>
<ul><li><b>The sheet opens at the large detent</b> at accessibility sizes (the primer's rule, <code>typeSize.isAccessibilitySize</code>); at the medium detent only one row would show.</li>
<li>The Form scrolls; nothing is pinned, nothing is cut. Labels wrap, the switch stays trailing and centred on its label.</li>
<li>The action row wraps to three lines and grows; its whole height is the touch target.</li>
<li>Footers wrap freely. The refused footer is the longest at about 160 characters.</li>
<li>Reading order (VoiceOver and the eye): Pause on silence, its footer, {esc(SWITCH)}, the action row, its footer.</li></ul>"""))


def main():
    OUT_HTML.mkdir(exist_ok=True)
    OUT_PNG.mkdir(exist_ok=True)
    keep = {fid for fid, *_ in FRAMES}
    for stale in list(OUT_HTML.glob("*.html")) + list(OUT_PNG.glob("*.png")):
        if stale.stem not in keep:
            stale.unlink()
    for fid, title, phones, notes in FRAMES:
        path = OUT_HTML / f"{fid}.html"
        path.write_text(page(fid, title, phones, notes), encoding="utf-8")
        width = 24 * 2 + 420 + 28 + len(phones) * 418 + 20
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                        "--force-device-scale-factor=2", f"--window-size={width},980",
                        f"--screenshot={OUT_PNG / (fid + '.png')}", path.as_uri()],
                       check=True, capture_output=True)
        print("rendered", fid)


if __name__ == "__main__":
    main()
