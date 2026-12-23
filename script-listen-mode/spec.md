Engineering spec for the Script page with two modes (Script and Listen) and the new Takes header, designed in pen.dev (`script-listen-mode.pen`, page "12 Script and Listen mode").

Related: [[brand]], [[SAYFIE]]. Source design system: `design/design-system/sayfie-app.pen` (read only; this file is a copy).

## 1. Files

- **Design:** `design/script-listen-mode/script-listen-mode.pen`, page `12 Script and Listen mode`. New components sit in the frame `Components - Script and Listen mode`.
- **Exports (pen, 2x):** `design/script-listen-mode/exports/*.png`, 30 files, listed in section 2.
- **Generators:** `pen/gen.mjs` (screens), `pen/boards/*.js` with `pen/boards/run-boards.sh` (boards), `pen/export.mjs` (PNG export), `pen/run.mjs` (pen driver), `pen/measure.mjs` with `pen/layout.json` (word boxes measured in Chrome with Plus Jakarta Sans).
- **Contrast:** `src/contrast.py` (run it with `python3`).
- **HTML reference from the first round:** `exports-html/` and `src/` (not the deliverable).

## 2. Screens

All at iPhone 16 Pro 402 x 874 unless marked SE (375 x 667). Sample script: 126 words, 12 sentences, 5 paragraphs, one newline between paragraphs.

```
01-takes                       Takes: large title, project title row with Script, 3 takes
01b-takes-long-title           long project title wraps, Script stays on its first line
01c-takes-long-title-se        same on SE
02-script                      Script mode, nothing changed (Save off)
02b-script-se                  Script mode on SE
03-script-keyboard             Script mode typing, scrolled 150, caret after "hills", Save on
03b-listen-from-keyboard       mode button tapped from 03: keyboard down, text did not move
04-listen-playing              Listen, Pro, playing sentence 4, spoken word "grows"
04b-listen-playing-se          Listen on SE
04c-listen-follow-long         auto-follow: read sentence held at 30% of the visible area
05-listen-paused               paused: sentence stays white, no word highlight
05b-listen-paused-call         paused by a call (pause pill, as built)
06a-listen-free                free user: no credits chip, AI voice bar (free), iPhone voice
06b-edited-underline           edited sentences, option 1: underline (recommended)
06c-edited-tint                edited sentences, option 2: tint plus gutter tick
06d-edited-underline-other-sentence  option 1 while an unedited sentence is read
07a-spacing-today / 07b-spacing-A / 07c-spacing-B   spacing variants in Listen
07e-blank-line-as-typed / 07f-blank-line-drawn-short  blank line handling
07-spacing-board               today vs A vs B side by side
07-paragraph-board             one newline vs blank line as typed vs blank line drawn short
08-listen-ax5 / 08b-script-ax5 Accessibility size AX5 (title2 = 56 pt)
09-board                       before and after (Takes, Script, Listen)
10-proof-board                 Script vs Listen with 50% overlay and measured numbers
11-transitions-board           mode switch timeline
12-first-listen-guide          VoiceGuideSheet on the first Listen (copy changed)
13-header-board                every header state, 402 and SE, plus the new parts
```

## 3. Key decisions

1. **One page, one text view.** Script and Listen are two modes of the same page and the same text view (`UITextView` or the TextKit view already used by the editor). Switching changes only attributes that do not change metrics (foreground colour, background highlight drawn behind glyphs) and the chrome around the text. Font, size, kerning, line and paragraph spacing never change between modes, so no line can rewrap.
2. **Page always opens in Script mode.** The mode button is the last bar item in both modes at the same frame: headphones in Script, `doc.text` in Listen.
3. **No navigation title in either mode.** The script title in the page already says where you are, and the bar stays the same height in both modes.
4. **Words line: shown in Script, kept invisible in Listen (recommended).** "126 words · 1 min to read aloud" keeps its 29 pt row in Listen at opacity 0 and is hidden from VoiceOver. Proof in `10-proof-board`: Words line y 158, h 29 in both modes; text view top 188 in both. Alternative: remove it from both modes (the text then starts 29 pt higher in both, and the count moves to Takes or nowhere). I prefer keeping it, because writers use the count while editing and the reserved row costs only 29 pt in Listen.
5. **Spacing A (recommended):** lineSpacing 6, paragraphSpacing 16 at 22 pt. B is 4 and 12. Both are `@ScaledMetric(relativeTo: .title2)`.
6. **One newline is one paragraph.** A blank line typed or pasted by the user is kept in the stored text but drawn short (recommended): the empty paragraph gets a line height of 8 pt and paragraphSpacing 0, so it reads as one clear break (24 pt of extra space, not 60).
7. **Edited sentences: underline (option 1, recommended).** Shown in Listen only, and only while an AI voice exists for an older version of the script.
8. **Header in Listen:** credits chip (ring, number, "Credits") left of the mode button, Pro only. Footer: the dock and the bigger voice chip "Voice: Zoe". Record is hidden.

## 4. Measured layout (pt)

### Script page, 402 x 874

```
Status bar           0..62
Bar row              y 62, height 44
  Back               x 16, 44 circle (Bar button, system glass: back)
  Mode button        x 342 (width - 60), 44 circle, glass (camControl fill)
  Item left of it    trailing edge 8 pt before the mode button
                     Script: Save capsule (Bar button: "text, off" until dirty, then "text")
                     Listen: CreditsChip, 32 tall, y 68 (centred on the bar)
Page (scroll view)   from y 106
  Title row          padding 12 / 20, fieldTitle 600/22 camText, wraps
  Words line         padding 0 20 10 20, 500/15 camText2, row height 29
  Rule               1 pt camLine, inset 20
  Text view          top 188 (screen), textContainerInset top 12, left/right 20
                     first baseline line box at y 200
Script footer        Record (FloatingPrimary record) x width-20-135, bottom 34 + 8
Listen footer        Dock (ListenDock) height 118 at y 722, home area 34 camBg below it
                     VoiceChip: right 12, bottom 8 above the dock (y 678, 36 tall)
                     Fade: black, 28 pt gradient above the topmost floating item
Keyboard (Script)    typing row 44 (keyboard.chevron.compact.down, accent) + keyboard 336
```

### SE 375 x 667

Status bar 20, bar row at y 20, page from y 64, text view top 146. The dock sits on the bottom edge (no home area). Mode button x 315.

### Text

```
Font            Plus Jakarta Sans 400, 22 pt (.reading, relativeTo .title2)
Natural line    27.72 pt (1.26 x size)
Line spacing    6   (A)   or 4  (B)
Paragraph gap   16  (A)   or 12 (B)
Blank paragraph line height 8, paragraphSpacing 0 (drawn short)
Column          width - 40 (362 on 402, 335 on SE)
Height, sample  A 806, B 746, today's Listen 1014 (all at 402)
AX5             56 pt, lineSpacing 15.3, paragraph 40.7 (scaled by 56/22)
```

### Highlights (Listen)

- **Current sentence:** camText (#FFFFFF). Other sentences: camText2.
- **Spoken word:** a rect behind the word, fill accent, corner radius 4 (radiusMark), inset 2 pt left and right of the glyph run (5 at AX5), height = the line box (28 pt at 22, top 2 pt below the line top). Word text turns accentInk. The rect is drawn in the text view's background layer (e.g. a `CAShapeLayer` from `boundingRect(forGlyphRange:)`), never by adding attributes that change advance widths.
- **Paused:** the current sentence stays white, the word highlight goes away.
- **Script mode:** all text camText, no highlights, caret accent.

### Edited marks (Listen only)

- **Option 1, underline (recommended):** edited sentence: 2 pt line, accent at 85%, at y = line top + 27 (just under the descenders), radius 1. New sentence (no voice yet): 2 pt dashed line, camText3, dash 4/4. While an edited sentence is read: accent 20% tint behind it (radius 4) plus the underline, no word highlight (there are no word timings for the stale audio).
- **Option 2, tint:** accent 14% tint behind the sentence (radius 4), plus a 3 pt accent gutter tick at x 8 for each of its lines; new sentences get a white 10% tint and a dashed tick.
- The AI voice bar (`AIVoiceBarView`, partial) above the voice chip says "Your script changed" with "2 sentences need Zoe's voice again. 9 credits." and **Regenerate**.

### Takes header

```
Large title "Takes"     navigationBarAppearance large title, 34/700, x 16
Project title row       padding 6 20 4 20, gap 12
  Project title         fieldTitle 600/22 camText, wraps, fills the row
  Script button         EditButtonStyle secondary small (73 x 30, camControl, radius 8),
                        doc.text 15, label "Script" 13/600; hit area 44 tall
                        aligned to the title's first line
Select row, takes       as built
Removed                 the Script toolbar button, the words line, the headphones button
```

## 5. Components (new in this file)

- **ModeButton** (`Qbp2t`), variants `mode: script | listen`. 44 circle, camControl, glyph accent 24 pt: `headphones` or `doc.text`. Labels "Listen" and "Script".
- **CreditsChip** (`P3yuIb`). AIVoiceChipView "shown" without the divider and the Voice half; ring, number 700/15 camText, "Credits" 600/15 camText2, gap 6, 32 tall, padding 0 12 0 7. Opens the credits popover as built.
- **VoiceChip** (`b8mQT`). ListenVoiceChip one step up: 36 tall, radius 18, padding 0 14, "Voice:" 500/15 camText2, name 600/15 camText, `chevron.up.chevron.down`. Same menu as built.
- **Status bar 402 / SE** and **Keyboard 402**: drawing helpers only.

Everything else is the design system as built: Bar button system glass, ListenDock, Floating capsule (pause pill), AIVoiceBarView, FloatingPrimary, TakeRow, SelectRow, navigationBarAppearance, EditButtonStyle.

## 6. Tokens used

accent #F0B449 (increased contrast #FFC766), accentInk #2E2008, recFace #C94A2F, camBg #1A1A1A, camText #FFFFFF, camText2 #FFFFFFC9, camText3 #FFFFFF73, camControl #FFFFFF2E, camLine #FFFFFF29, scrim #0000008C, black. radius 8, radiusMark 4. font-ui Plus Jakarta Sans, font-display Bricolage Grotesque. New literal values: accent at 85% (underline), 20% (edited sentence being read) and 14% (tint option). If these ship, add them as tokens (`markLine`, `markRead`, `markTint`).

## 7. Contrast (measured, `src/contrast.py`)

```
21.00:1  current sentence camText on black
12.68:1  other sentences camText2 on black
 8.54:1  spoken word accentInk on accent   (10.26 with increased contrast)
15.17:1  camText on the edited-read tint (accent 20%)
10.44:1  camText2 on the tint option (accent 14%)
 9.05:1  "Credits" / "Voice:" camText2 on the chip
 7.33:1  mode button glyph on its circle (non-text, needs 3)
 8.21:1  edited underline (non-text, needs 3)
 4.43:1  new-sentence dashed underline (non-text, needs 3)
11.12:1  dock times camText2 on camBg
 4.05:1  Save off (disabled, exempt)
```

All pass. Note: current sentence vs other sentences differ only by 1.66:1 in brightness, so the current sentence is never the only cue; the spoken word highlight and VoiceOver carry it.

## 8. States and transitions

- **Enter the page:** Script mode, keyboard down, Save off.
- **Script to Listen** (tap the mode button, `11-transitions-board`): header items crossfade in place 0 to 0.2 s; Record fades out 0 to 0.15; words line fades to 0 (keeps its space); the dock slides up 0.05 to 0.35; the voice chip fades in 0.25 to 0.4; text colours change in 0.2. The text never moves. Reduce Motion: every change is a 0.2 s crossfade.
- **Keyboard open when switching** (`03`, `03b`): unsaved edits stay in the draft (Save stays as is, no prompt); the keyboard goes down with system timing while the scroll offset is compensated, so the text keeps its screen position; the dock takes the keyboard's place. Listen starts **paused** on the sentence that held the caret. Without a caret it starts on the first sentence whose top is visible.
- **Listen to Script:** playback pauses, the same lanes run backwards, no keyboard until the user taps the text.
- **Tap a sentence in Listen:** plays from that sentence (one tap; also when paused).
- **Follow while playing** (`04c`): the read sentence is kept with its top at 30% of the visible area (page top to the topmost floating item). At large sizes, when a sentence is taller than 70% of the area (`08`), follow the spoken word's line at 30% instead. A user scroll pauses follow until the next sentence starts or 4 s pass.
- **Paused** (`05`): current sentence stays white, no word highlight; a call shows the pause pill as built (`05b`).
- **Free user** (`06a`): no credits chip, iPhone voice in the voice chip, AI voice bar "free" as built.
- **First Listen** (`12`): VoiceGuideSheet shows the first time Listen opens while no natural iPhone voice is downloaded. Copy change: "Then pick one with the voice chip at the bottom of Listen." (today it points to a voice button at the top, which no longer exists).

## 9. Accessibility

- Mode button: label "Listen" (Script mode) or "Script" (Listen mode), hint "Hears your script read aloud" / "Edits your script". Same frame in both modes so VoiceOver focus stays on it after the switch; post a layout change notification with the button as the focus.
- Listen: each sentence is one accessibility element, hint "Plays from this sentence"; the reading sentence gets the selected trait. The words line is hidden from VoiceOver in Listen.
- Credits chip: "232 credits", button. Voice chip: "Voice, Zoe", button, opens the menu.
- Dynamic Type: the text, the title and the words line scale (`08`, `08b`). Bar items keep 44 pt; chips grow with their text up to AX3 and then truncate the label "Credits" before the number.
- Increased contrast swaps accent to #FFC766 (token theme axis), and the dashed underline to camText2.
- All targets at least 44 pt (the Takes Script button has a 44 pt hit area around its 30 pt face).

## 10. Responsive

- Width only changes the text column (width - 40) and the item x positions (mode button at width - 60). Heights of bar, dock and chips stay fixed.
- SE: status bar 20, no home area under the dock, the dock sits on the bottom edge.
- Long project titles on Takes wrap with no line limit; the Script button stays top right.

## 11. Proof that the text does not move

Numbers read from the .pen by `pen/boards/b4-proof.js` (every line's first word x and y inside the screen, and the line's words):

```
02-script vs 04-listen-playing           top 188/188, 22 lines, 0 moved, largest shift 0
02-script vs 05-listen-paused            top 188/188, 22 lines, 0 moved, largest shift 0
02-script vs 06a-listen-free             top 188/188, 22 lines, 0 moved, largest shift 0
02b-script-se vs 04b-listen-playing-se   top 146/146, 22 lines, 0 moved, largest shift 0
03-script-keyboard vs 03b-listen-from-keyboard  top 38/38 (scrolled), 0 moved
Words line: y 158, h 29 in both modes (opacity 1 / 0)
```

The mockup places both modes from the same measured layout, so this proves the design, not the build. In the build, a UI test (or a snapshot) should compare `layoutManager` line fragment rects before and after the switch.

## 12. Open questions

1. Words line: reserved and invisible in Listen (recommended) or removed from both modes?
2. No navigation title in either mode: ok?
3. Spacing A (recommended) or B?
4. Blank line drawn short (recommended) or as typed?
5. Edited marks: underline (recommended) or tint?
6. Takes Script button: EditButtonStyle secondary small (as drawn) or a text button in accent?
7. VoiceGuideSheet copy change as in section 8.
8. Remove the old `.listen` route and its page once Listen lives in the Script page?
9. Which sentence is current when Listen opens without a caret: first visible (recommended) or where playback last stopped?
