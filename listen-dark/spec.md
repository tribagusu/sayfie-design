UI spec for theme round 5: Listen, its voice picker, its voice guide and the Split take sentence editor on the Edit scale (black pages, saffron accent), and the Projects bar without the gear, with every measure, token, measured pair, type style, target, VoiceOver note and AX5 layout.

# Listen dark: UI spec

Written by the ui-designer on 2026-10-17 from [[brief]] (`design/listen-dark/brief.md`), beside [[ux]] (the ux-designer's file for the same round). **`ux.md` owns behaviour, states and words; this file owns geometry, tokens and pairs.** Where the two differ, the table in "Where I differ from ux.md" says so. Models: `design/edit-page/spec.md` (surfaces, tokens, component scale), `design/projects-dark/` and `design/takes-dark/` (the dark pages built), `design/listen-voice/spec.md` (the voice setup as first designed), record 0063 (radii, one saffron primary per screen). Nothing in `repo/` changed.

---

## 1. Files and tool

**Tool: the pen.dev CLI worked** (`pen interactive`, headless, on this Mac). No HTML fallback was needed. `listen-dark.pen` is a new file, built from an empty document by the scripts below. No other `.pen` file was opened, copied or edited: the SHA-256 of every other `.pen` under `design/` was taken before the round and checked after it.

| Path | What it is |
|---|---|
| `design/listen-dark/listen-dark.pen` | The design file: the board and 13 screens, each frame named after its export |
| `design/listen-dark/scripts/make.sh` | Rebuilds the `.pen` and every export from nothing, in about 25 s (`sh design/listen-dark/scripts/make.sh`) |
| `design/listen-dark/scripts/*.js` | `lib.js` (tokens, type, the reading-text layout and the word face), `listen.js` (bar, notice, dock, page), `sheets.js` (sheet bar, picker, guide, camera, editor), `projects.js`, `story.js` (the sample script "Our Coffee Story", 70 sentences, 697 words); the screens in `s00.js` (board), `s01.js`, `s05.js`, `s07.js`, `s09.js` |
| `design/listen-dark/scripts/contrast.py` | Every ratio in this file, computed from the asset catalog's values (WCAG 2.x, alphas composited on the named surface) |
| `design/listen-dark/images/` | Stand-in pictures: the Projects thumbnails from the projects-dark round, and the Split take camera's photo |

### Exports (2x, 828 x 1792 for 414 x 896 pt, iPhone XR, iOS 18 chrome)

| File | Shows |
|---|---|
| `exports/00-board.png` (6920 x 4358) | The parts and their states, with the alternatives not chosen: A the reading text, B the spoken word (anatomy and four treatments), C the dock (states, play faces, speed as buttons, Replay in the row, the speed control's anatomy), D the notices, E the sheets' parts, F the sentence editor's states and the two alerts, G the Projects bar before and after, and the pairs table |
| `exports/01-listen-at-rest.png` | Listen opened, nothing played: sentence 1 current |
| `exports/02-listen-playing.png` | Playing sentence 4, the word "coffee" spoken; sentences 1 to 3 above it soft; the bar black with its hairline (content under it) |
| `exports/03-listen-finished.png` | The end: the last sentence current without a face; "Now say it in your own voice." and Record in the dock; the play disc stepped down |
| `exports/04-listen-voice-notice.png` | The basic-voice notice as a `NoticeBand`, the list's first row (**my recommendation**) |
| `exports/04-alt-listen-notice-in-dock.png` | The same notice at the top of the dock (**ux.md's recommendation**, drawn for the decision) |
| `exports/05-voice-picker.png` | The voice picker over Listen (both voices basic, the link row) |
| `exports/06a-voice-guide-missing.png` | The guide, both natural voices missing (large detent, pinned Got it and Keep the basic voice) |
| `exports/06b-voice-guide-ready.png` | The guide, both ready (fitted, Start listening) |
| `exports/07-sentence-editor.png` | The sentence editor over the Split take camera, one recording note, the keyboard up |
| `exports/08-projects-no-gear.png` | Projects with "+" alone in the bar |
| `exports/09a-listen-ax5.png` | Listen at AX5, playing |
| `exports/09b-voice-picker-ax5.png` | The picker at AX5 (large detent, scrolls) |
| `exports/09c-sentence-editor-ax5.png` | The sentence editor at AX5 (fills the room above the keyboard, scrolls) |

**How to read the mockups.** The status bar, the keyboard, the alerts and the camera picture are drawings of the system's. Glyphs are drawn with Lucide stand-ins; **the build keeps the SF Symbols named in this file** (they are the ones built today). Plus Jakarta Sans draws "x" between digits as "×" (its contextual alternates), so "0.9x" shows as "0.9×": the strings stay "0.75x", "0.9x", "1x".

---

## 2. What changes from today

| Part | Built today | This round |
|---|---|---|
| Reading text | SF `title2` 22, `lineSpacing` 6, 6 above and below each sentence; read sentences `.secondary`, the rest `.primary`; inside the current sentence the words before the spoken one `.secondary` | Jakarta Regular 22 (the `reading` style returns), `lineSpacing` 8, 8 above and below; **the current sentence `camText`, every other sentence `camText2`**; words already spoken stay `camText` |
| Spoken word | `backgroundColor` accent at 30% (1.81 against the page) | A full `accent` face, the word in `accentInk`, radius 4, a 2 pt bleed, drawn without touching the layout |
| Dock | System bar material; bare glyphs (Previous and Next `title2`, Play `largeTitle`); Replay as footnote text; the iOS segmented control | Opaque `camBg` with a `camLine` top edge; Previous and Next in `DiscButtonStyle`; a 56 pt saffron play disc; Replay as a small secondary button; a new dark segmented control |
| Finished | `headline` line and a `borderedProminent` Record above the dock | `subheadline` line and an `EditButtonStyle` primary Record at the top of the dock; the play disc steps down to `camControl` |
| Voice notice | A footnote line under the dock, on `.thinMaterial` | A `NoticeBand` with a speaker glyph, the list's first row (04); the dock variant drawn as 04-alt |
| Voice picker | System list in a sheet | Fitted dark sheet: `SheetBar` with Done, a `camControl` group of two rows, the footer, a link row |
| Voice guide | System sheet | Dark sheet: `IconTile`, the status group, numbered steps with their names in bold, pinned buttons |
| Sentence editor | System grouped form in a sheet | Fitted dark sheet: `SheetBar` with Cancel, title and pager, Save; a `camControl` field; notes in `camText2` |
| Projects bar | Gear and "+" | "+" alone |

---

## 3. The six questions: my answers

1. **Reading text: Jakarta Regular 22 (`reading`, relative to `title2`), `lineSpacing` 8 (a 35.7 pt line pitch), 16 pt between sentences; the sentence being read `camText` (21.00), every other sentence `camText2` (12.68).** Reason: she follows a moving word at arm's length for minutes, so the size of a subtitle (36 characters a line) beats the Script page's 17, while the family, weight, colour and line-to-size proportion (1.62 against D's 1.61) keep it the same script. Two levels, not three: `camText3` (4.43) fails AA at 22 pt (not WCAG large text), and white marks "you are here" at rest, when no word is lit.
2. **The spoken word: a full `accent` face behind the word, the word in `accentInk`, radius 4, a 2 pt bleed (scaled), never changing the text's metrics, moving as a cut.** Reason: the face is 11.33 against the page and the word 8.54 on it, against 1.81 for today's band, a hue-only 1.85 for saffron text, and a thin underline lost among descenders.
3. **The dock: a 56 pt saffron play disc (`accent` face, `accentInk` glyph) between two `DiscButtonStyle` discs (44, `camControl`); Replay sentence a small secondary button on the second row, leading; speed a new dark segmented control (a `camControl` track, the chosen option on a white face).** Reason: Play is the control she presses most and record 0063 names Listen's play disc as its one saffron primary; a segmented control says "one value, always visible", which three loose buttons do not.
4. **The finished state: "Now say it in your own voice." (`subheadline`, `camText`) over a full-width `EditButtonStyle` primary Record, at the top of the dock; the play disc steps down to `camControl` while it shows.** Reason: pinned in the dock it stays under the thumb if she scrolls back to read again, and one saffron primary per screen means Record takes the saffron once the reading is over.
5. **The voice notice: a `NoticeBand`, as the sentence list's first row, at every size (04).** Reason: it is a one-time explanation, not a control, so it should not cost the reading area 66 pt for the whole reading or move the transport; on the XR with the dock's edges and the band's glyph it wraps to two lines in the dock (section 6.7). ux.md prefers the top of the dock; both are drawn, Gilfoyle's call.
6. **The sentence editor: a fitted dark sheet on the keyboard (`camBg`, radius 8 on top, no grabber), `SheetBar` with Cancel, "Edit sentence" over "Sentence 4 of 12", and Save; the Script page's body (Jakarta Regular 17, 27.4 pt line) in `camText` on a `camControl` field; notes in `camText2`. The camera stays visible above it, dimmed by the system.** Reason: on the XR the keyboard with QuickType tops out at y 550, so with one two-line note the sheet is 216 pt tall (top at y 334) and the camera's top row and the sentence box with the old words stay in view, which helps her compare.

---

## 4. Surfaces and tokens

Only tokens of the Edit scale and the dark specs. No new colour.

| Token | Value | Used for here |
|---|---|---|
| `black` | #000000 | Listen's page and its bar; Projects' page |
| `camBg` | #1A1A1A | The dock; every sheet; the Basic badge's face; the chosen speed's words (#1A1A1A) and the natural badge's words |
| `camControl` | white 18% (#2E2E2E over black, #434343 over `camBg`) | Disc faces, the speed track, small buttons, the notice band (over black in the list, over `camBg` in the dock), the picker's group and link row, the guide's status group and tile, the editor's field |
| `camText` | white | The current sentence, sheet titles, row names, button words on a face, the editor's words, the finished line |
| `camText2` | white 79% | Every other sentence, paused notes, details, footers, notes, the pager, the unchosen speeds, the placeholder, the notice glyph |
| `camText3` | white 45% | **Never words.** Not used in this round's screens (drawn on the board only as the rejected third level) |
| `camLine` | white 16% | The dock's top edge, the bar's hairline when content scrolls under, hairlines between grouped rows (inset 14), the rule over the guide's pinned buttons |
| `accent` | #F0B449 (Increase Contrast #FFC766) | The spoken word's face, the play disc, Record, bar items (back, voice button, Cancel, Done, Save, "+"), the notice link, checkmarks, the caret, step discs, the link row's glyph, the guide tile's glyph |
| `accentDark` | #D0913A | Pressed primary faces (Record, Got it, Start listening, the play disc) |
| `accentInk` | #2E2008 | Words and glyphs on saffron: the spoken word, the play glyph, Record, step numbers |
| `mint` | #43A213 | The natural-voice badges' face (Enhanced, Premium); the guide's ready glyphs |
| `rec` | #E1573A | Not used in these screens (the editor's alerts are the system's, with its own red) |
| `camTint` | #007AFF | Not used: the camera's own sheets keep it (record 0056); the keyboard's "done" key is the system's blue |

**Radii** (record 0063): 8 on every face 24 pt tall or more (the band, groups, the link row, buttons 30 and 44 tall, the speed track, the field, the tile, sheet tops); the speed's chosen face 6 (concentric inside the track's 2 pt inset, the existing `radiusPicture` value); 4 on marks (the word face, the quality badges); round only for discs (transport, step numbers).

---

## 5. Type

The app's `Theme.TextStyle`s; one returns. Sizes are at the default text size; every style scales with the iOS style named.

| Style | Font, weight, size | Relative to | Used for |
|---|---|---|---|
| **`reading` (returns)** | Jakarta **Regular** 22 | `title2` | Listen's sentences only. `lineSpacing` 8 and 8 above and below each sentence, both `@ScaledMetric(relativeTo: .title2)` |
| `bar` | Bricolage SemiBold 18 | `headline` | "Listen" (as built) |
| `barCompact` | Bricolage SemiBold 16 | `callout` | Sheet titles ("Voice", "Edit sentence") |
| `headline` | Bricolage SemiBold 20 | `title3` | The guide's title |
| `body` | Jakarta Regular 17 | `body` | The editor's words and placeholder (27.4 pt line: `lineSpacing` 6) |
| `subheadline` | Jakarta SemiBold 15 | `subheadline` | The finished line, voice row names, status row names, text buttons ("Keep the basic voice") |
| `subheadlineMedium` | Jakarta Medium 15 | `subheadline` | Cancel |
| `subheadlineBold` | Jakarta Bold 15 | `subheadline` | Record, Got it, Start listening, Done, Save |
| `row` | Jakarta Medium 14 | `callout` | The guide's message and steps (names in Bold 14 as an attributed run), the picker's link row |
| `footnote` | Jakarta Medium 13 | `footnote` | The notice line, paused notes, the picker's footer, the Wi-Fi note, the editor's notes, status words |
| `footnoteStrong` | Jakarta SemiBold 13 | `footnote` | The notice link, Replay sentence, the unchosen speeds |
| `footnoteBold` | Jakarta Bold 13 | `footnote` | The chosen speed, step numbers |
| `captionMedium` | Jakarta Medium 12 | `caption1` | Voice and status row details, the editor's pager |
| `captionStrong` | Jakarta SemiBold 12 | `caption1` | Quality badges |

`reading` is Regular because the Script page's body is (variant D); under Bold Text `Theme.weight` steps it to SemiBold, like every style. The spoken word **never** changes weight, size or kerning (section 6.3).

---

## 6. Listen (01 to 04)

### 6.1 Frame

Status bar 0 to 44; navigation bar 44 to 88; the sentence list from 88 to the dock's top edge; the dock to the screen's bottom (it includes the 34 pt home area). Measures in screen points on the XR.

### 6.2 The bar (as built, the round 4 appearance)

- Back: chevron and the script's title ("Our Coffee Story") in `accent` (11.33 on black). Title "Listen" in `bar`, `camText`. Trailing: the Voice button, `person.wave.2`, `accent`, a 44 x 44 target at x 358.
- Over black at rest; once content scrolls under it the appearance's black background with a `camLine` hairline at y 88 (drawn in 02, 03 and 09a). If the built appearance has no hairline, keep what is built.

### 6.3 The sentence list

- `ScrollView` with a `LazyVStack`, 20 pt side padding (374 pt measure), 12 pt above the first sentence and below the last.
- **Each sentence**: a plain `Button` (tap reads from it, as built) with its `Text` in `reading`, `lineSpacing` 8, 8 above and below, full width, leading, `contentShape(Rectangle())`, **at least 44 pt tall** (a one-line sentence is 43.7 without it).
- Line box 27.7 (Jakarta 22: ascent 22.84, descent 4.88), line pitch 35.7, sentence pitch 16. Measured: a two-line sentence block is 79.4 tall, three lines 115.2.
- **Colours**: the current sentence `camText` (21.00); every other sentence, read or ahead, `camText2` (12.68). Inside the current sentence every word is `camText`, before and after the spoken one. The two states differ by 1.66 in lightness, which is not a contrast pass and is not meant to be one: the face, the position and VoiceOver's Selected carry the place (ux.md section 10).
- **At rest** (01): sentence 1 is current (white), no face. **Paused**: the last spoken word keeps its face. **Finished** (03): the last sentence is current, white, no face.
- **Follow** (02): as built, `scrollTo(current, anchor: UnitPoint(x: 0, y: 0.3))` on each new sentence, animated 0.3 s ease in-out, a jump under Reduce Motion. Measured in 02: sentence 4 (115.2 tall) sits with its 30% point at the reading area's 30% point (y 283.6).
- **AX sizes** (accessibility1 and up): `anchor: .top` (section 11.1).

### 6.4 The spoken-word face

| Measure | Value |
|---|---|
| Face | `accent` (11.33 against the page; #FFC766 under Increase Contrast, 13.61) |
| Word | `accentInk` on it (8.54; 10.26 under Increase Contrast) |
| Radius | 4 (`radiusMark`) |
| Bleed | 2 pt past the letters at each side, 2 above the ascenders, 2 below the descenders; `@ScaledMetric(relativeTo: .title2)` (5 at AX5) |
| Vertical extent | From the baseline minus (0.757 em + bleed) to the baseline plus (0.22 em + bleed): Jakarta's ascender ("h", 16.65 at 22) and descender ("g", 4.84), measured with CoreText on the bundled font at weight 400 |
| Size at 22 pt | 25.5 tall; "coffee" 75 x 25.5. At AX5 (56 pt) 64.7 tall; "coffee" 190 x 64.7 |
| Against its neighbours | At 22 the face starts 4.2 below its line box's top and ends 2 below its bottom, inside the 8 pt line gap: faces on consecutive lines are 10.2 apart and never touch |
| Punctuation | A trailing comma or full stop stays outside the face, in `camText` (the face follows the range the speech engine reports) |
| Motion | A cut from word to word, under every setting (an animated face lags the voice) |

**How to build it** (iOS 18): mark the spoken range with a custom `TextAttribute` and `foregroundColor` `accentInk`, and draw the text through a `TextRenderer` that, for each run slice carrying the attribute, fills a `RoundedRectangle(cornerRadius: 4)` with the rect above, then draws the slice. Never a font, weight or kerning change on the range: that reflows the line several times a second. Only the current sentence's `Text` changes per word (ux.md E7: check a 5,000-word script on the XR).

### 6.5 The dock

An opaque `camBg` panel in `.safeAreaInset(edge: .bottom)`, its background through the home area, with a 1 pt `camLine` top edge (not a `Divider`, whose colour is the system separator). Padding 12 top, 20 at the sides. From the top:

1. **The slot** (nothing at rest): a paused note, or the finished block, or (04-alt only) the notice. Anything that comes and goes enters here, so the dock grows upward and **the transport never moves**.
2. **The transport row**, 56 tall: Previous, Play or Pause, Next, centred, 28 between.
3. 6 pt.
4. **Row 2**, 44 tall: Replay sentence leading, the speed control trailing.
5. 4 pt, then the home area (34).

At rest the dock is **156 pt** (top edge at y 740; transport y 752 to 808, discs centred on y 780; row 2 y 814 to 858). With a paused note 181; finished 242 (y 654); the notice in the dock 222.

| Control | Spec | Pairs | Target |
|---|---|---|---|
| Previous sentence, Next sentence | `DiscButtonStyle` as built: 44 disc, `camControl` (#434343 over `camBg`), `backward.end` / `forward.end` 18 SemiBold `camText`; 0.7 while pressed. At x 107 and 263 | glyph 9.89 on its face; face vs `camBg` 1.76 (decoration) | 44 |
| Play / Pause | A 56 disc, `accent` face, `play.fill` / `pause.fill` 24 `accentInk`; `accentDark` while pressed. At x 179. **Finished**: the face steps down to `camControl` with a `camText` glyph, same size (no jump) | glyph 8.54 (pressed 5.88); face 9.39 on `camBg`; stepped down 9.89 | 56 |
| Replay sentence | `EditButtonStyle(.secondary, size: .small)`: 30 tall, 10 side padding, `arrow.counterclockwise` 14, 5 gap, `footnoteStrong` `camText`, radius 8; 143 wide at x 20 | 9.89 | 44 (the style's hit height) |
| Speed | Our segmented control (6.6); 160 x 30 at x 234 | 6.6 | 44 per segment |

### 6.6 The speed control (new, drawn once for the app)

The paper round's `SpeedControl` shape (record 0058: a raised face in a sunken track, no saffron) on the Edit scale. **Custom, not the system's**: on iOS 18 a SwiftUI segmented picker ignores the font and colour of its selected segment, and `UISegmentedControl.appearance()` would also restyle the camera's own 720p / 1080p picker (ux.md 0.3).

| Part | Spec |
|---|---|
| Track | `camControl` over `camBg` (#434343), radius 8, 2 pt inset, 30 tall; 160 wide (three 52 pt segments) |
| Chosen segment | White face, radius 6, 26 tall; its words `footnoteBold` #1A1A1A (17.40); the face vs the track 9.89 |
| Other segments | No face; `footnoteStrong` `camText2` (6.94) |
| Labels | "0.75x", "0.9x", "1x" (`ListenSpeed.label`), centred |
| Target | Each segment 52 wide and 44 tall to the touch (7 above and below the track) |
| Change | The face moves to the new segment with a 0.16 s ease out (the press duration), a cut under Reduce Motion; the speed applies as built |
| AX sizes | Full width (374), segments equal, labels capped at accessibility1 (23), 46 tall (11.1) |
| VoiceOver | A container labelled "Speed"; each segment a button with its label and **Selected** on the chosen one (ux.md 8.1); `ListenFlowTests` moves from `segmentedControls` to `buttons` with `isSelected` |

Not chosen, on the board: three small buttons with the chosen one saffron (reads as three actions and adds a second saffron to the screen).

### 6.7 The dock's slots

| Slot | Spec | Pairs |
|---|---|---|
| **Paused note** | `footnote` `camText2`, leading, full width, up to two lines; 8 above the transport. "Paused: a call came in." / "Paused: the headphones went away." (unchanged) | 11.17 |
| **Finished block** (03) | "Now say it in your own voice." `subheadline` `camText`, leading, then 8, then Record: `EditButtonStyle(.primary)` large, 374 x 44, radius 8, `record.circle` 18 and "Record" `subheadlineBold` `accentInk`; 14 above the transport. Block 86 tall; Record at y 693.5 | line 17.40; Record 8.54 (pressed 5.88); face 9.39 on `camBg` |
| **Notice in the dock** (04-alt, ux.md's lean) | The band of 6.8 over `camBg` (#434343), the link on the message's line, 12 above the transport. **On the XR it wraps to two lines**: inside the dock's 20 pt edges, with the band's 12 pt padding and the 14 + 8 pt glyph, the line has 328 pt and "Samantha reads until you download Ava." + 12 + "How to get Ava" needs 354 (ux.md's one-line count assumes 16 pt edges and no glyph). Band 54, dock 222, reading area 586 | line 9.89, link 5.34, glyph 6.94 |

With the notice and a paused note in the dock (04-alt only): the band, then the note, then the transport. With the notice and the finished block: the band, then the block.

### 6.8 The voice notice (04, recommended)

A `NoticeBand` as the `LazyVStack`'s first item, above sentence 1, at every text size:

| Part | Spec | Pair |
|---|---|---|
| Band | `camControl` over black (#2E2E2E), radius 8, padding 10 vertical and 12 horizontal, 374 wide at x 20, 12 below the bar's edge; 60 tall | face vs black 1.55 (decoration) |
| Glyph | `speaker.wave.2` 14 Medium `camText2`, on the first line's baseline, 8 before the words (new: the line had no glyph) | 9.07 |
| Line | "Samantha reads until you download Ava." `footnote` `camText`, wraps | 13.58 |
| Link | "How to get Ava" `footnoteStrong` `accent`, on its own line 6 below (the band's AX layout, used at every size here); 44 to the touch with `NoticeBand`'s overflow (14 above and below, given back to the layout) | 7.33 |
| After it | 4, then sentence 1's block (its own 8 pt top padding): the first sentence's text starts at y 172 | |

When Ava arrives the band goes (a 0.25 s fade, a cut under Reduce Motion) and the list closes up; VoiceOver hears "Ava is ready." (as built).

### 6.9 States and their screens

| State | Screen | What differs |
|---|---|---|
| At rest | 01 | Sentence 1 current; Play on the saffron disc; list 652 tall (y 88 to 740) |
| Playing mid-sentence | 02 | Sentence 4 current with the face on "coffee"; sentences 1 to 3 soft above; Pause on the disc; the bar black with its hairline |
| Paused by her | board C | As playing, Play on the disc, the face stays |
| Paused by a call or headphones | board C | The paused note in the slot; dock 181 |
| Loading (up to a second) | none | Pause on the disc, no face yet, no spinner (ux.md 5.1) |
| Finished | 03 | Last sentence current, no face; the finished block; the play disc `camControl`; list 566 tall, showing its end |
| Basic voice | 04 (04-alt) | The band first in the list (or at the top of the dock) |

---

## 7. The voice picker (05)

A sheet over Listen (which pauses, as built), the system's dim behind it.

| Part | Spec | Pairs |
|---|---|---|
| Sheet | `presentationBackground(camBg)`, `presentationCornerRadius(8)`, no grabber (`presentationDragIndicator(.hidden)`), swipe down closes; detents: fitted (318 on the XR with the link row, top at y 578; 258 without it) and `.large` when the guide's page is pushed. Padding 6 top, 16 at the sides, 16 plus the home area at the bottom | |
| Bar | `SheetBar` (grown, section 13): "Voice" `barCompact` `camText` centred; **Done** trailing, `subheadlineBold` `accent`; 44 tall | title 17.40; Done 9.39 |
| Group | 8 below the bar; `camControl` over `camBg` (#434343), radius 8, 382 wide; rows separated by a 1 pt `camLine` hairline inset 14; 125 tall | face vs `camBg` 1.76 (decoration) |
| Voice row | 62 tall (12 above and below, 14 at the sides): the name ("Female", "Male") `subheadline` `camText`, 8, the quality badge; 2 below, the detail `captionMedium` `camText2`; trailing a 24 pt slot with the checkmark (`checkmark` 18 `accent`) on the chosen row. The whole row is one button | name 9.89; detail 6.94; check 5.34 |
| Quality badge | 18 tall, radius 4, 6 side padding, `captionStrong`. **Basic**: `camBg` face, `camText2` words. **Enhanced, Premium**: `mint` face, #1A1A1A words. **No badge** when the row says "No English voice on this iPhone yet." (ux.md F12) | Basic 11.17 (face vs row 1.76); natural 5.32 (face vs row 3.02) |
| Footer | "Choosing a voice plays a short sample." `footnote` `camText2`, 8 below the group, inset 14 | 11.17 |
| Link row | 16 below the footer: `camControl` face, radius 8, 44 tall, 14 padding, `arrow.down.circle` 16 `accent`, 10, the label ("How to get Ava and Tom" / "How to get Tom") `row` `camText`, `chevron.right` 14 `camText2` trailing. Pushes "Get the natural voices" | glyph 5.34; label 9.89; chevron 6.94 |
| A sample playing | No visual: the check moves to the tapped row and the sound is the feedback (ux.md 5.2) | |

The pushed page "Get the natural voices" is the guide's content (section 8) under a bar with the system back button; that bar must stay `camBg` or transparent, never the global black appearance (section 13.3).

---

## 8. The voice guide (06a, 06b)

Opened by itself on the first visit, from the notice's link, or pushed from the picker.

| Part | Missing (06a) | Ready (06b) |
|---|---|---|
| Sheet | `.large` (top at y 54), `camBg`, radius 8 on top, no grabber | Fitted to its content: 399 tall, top at y 497 |
| Column | x 20, 374 wide, 24 below the sheet's top | same |
| Tile | `IconTile` 44: `camControl` (#434343), radius 8, `speaker.wave.2` 22 `accent` (5.34); decorative, hidden from VoiceOver | `checkmark` 22 `mint` (3.02) |
| Title | 16 below: "Get two natural voices" `headline` `camText` (17.40), a header | "Ava and Tom are ready" |
| Message | 8 below: `row` `camText` (17.40) | The ready message |
| Status group | 20 below: `camControl` group, radius 8, hairline inset 14; rows 58 (10 above and below, 14 at the sides): glyph 20 (`arrow.down.circle` `camText2` 6.94), 12, the name `subheadline` `camText` (9.89) over the description `captionMedium` `camText2` (6.94), the status word trailing `footnote`: "Not yet" `camText2` (6.94) | Glyph `checkmark.circle.fill` `mint` (3.02); "Downloaded" `camText` (9.89) |
| Wi-Fi note | 10 below the group, inset 14: `wifi` 14 `camText2`, 8, the note `footnote` `camText2` (11.17), two lines | Absent |
| Steps | 20 below: seven steps, 12 apart. A 24 pt disc, `accent` (9.39 on `camBg`), its number `footnoteBold` `accentInk` (8.54); 12; the words `row` `camText` (17.40) with the app's names ("Settings", "Accessibility", "Spoken Content", "Voices", "English", "English (US)", "Ava", "Ava (Enhanced)", "Tom") in **Bold 14** as an attributed run (ux.md F7; Markdown's bold does not reach the theme font). Step 3 reads "Spoken Content" through iOS 18 and "Read & Speak" from iOS 26 (`VoiceGuideCopy`, as built) | Absent |
| Pinned actions | `safeAreaInset(edge: .bottom)` on `camBg`, a 1 pt `camLine` rule on top, padding 12 top and 20 at the sides: **Got it** (`EditButtonStyle` primary, 374 x 44), 4, **Keep the basic voice** (`.text` role, `subheadline` `accent`, 44 tall). 142 tall with the home area | **Start listening** (primary) alone; 94 tall |

At the default size the missing guide's content (643 pt) fits above the pinned buttons on the XR; the large detent stays so the sheet does not jump when a voice arrives or the text grows. The one-missing state ("Get Tom too") is the same layout with one "Downloaded" row, the singular Wi-Fi note and six steps.

---

## 9. The sentence editor (07)

From the pencil on the Split take camera. The camera keeps running under the system's dim, which also keeps its controls from taking a tap.

| Part | Spec | Pairs |
|---|---|---|
| Sheet | Fitted to its content, sitting on the keyboard; `camBg`, radius 8 on top, no grabber (swipe down still asks before discarding, as built). Padding 6 top, 16 at the sides, 16 at the bottom | |
| On the XR | Keyboard with QuickType 346 tall (top at y 550). Sheet 174 tall with no note (top y 376), **216 with one two-line note (top y 334, drawn)**, 239 with a one-line and a two-line note (top y 311). The camera's top row (y 60 to 104), the pencil and the sentence box (y 120 to 306) stay visible above it, dimmed; the box still shows the old words | |
| Bar | `SheetBar` (grown, section 13), 44 tall: **Cancel** leading `subheadlineMedium` `accent`; centred "Edit sentence" `barCompact` `camText` over "Sentence 4 of 12" `captionMedium` `camText2`, 1 apart; **Save** trailing `subheadlineBold` `accent`, at 0.45 while off | Cancel and Save 9.39; title 17.40; pager 11.17; Save off 2.91 (disabled, exempt) |
| Field | 8 below the bar: 382 wide, `camControl` (#434343), radius 8, padding 12 vertical and 14 horizontal; `body` (Jakarta Regular 17) `camText`, `lineSpacing` 6 (27.4 pt line); **3 lines minimum (100.3 tall), 6 maximum (182.5), then it scrolls inside**; the caret `accent` (the sheet's `.tint`); the placeholder "Sentence 4" `camText2` | words 9.89; caret 5.34; placeholder 6.94 |
| Notes | 8 below the field, inset 14 so they align with the field's text (x 30): `footnote` `camText2`, 6 between notes; the structure note first, then the recording note (ux.md 5.5) | 11.17 |
| Empty field (board F) | Save off; the new note "Type some words to save this sentence." (ux.md F14) under the field | 11.17 |
| Alerts | "Discard your changes?" and "Delete a recorded sentence?" stay the system's dark alerts, words unchanged (board F) | system |

---

## 10. Projects (08)

The gear goes until slice 12. "+" (New script) stays the bar's only item, trailing: `plus` 24 `accent` (11.33 on black), a 44 x 44 target at x 358, y 44; Large Content Viewer as built. The large title and the cards are unchanged. VoiceOver reads "New script" alone in the bar.

---

## 11. Dynamic Type and AX5

Up to xxxLarge the default layouts hold (the reading text 28 pt). From accessibility1 these rules apply; AX5 is drawn for Listen, the picker and the editor.

### 11.1 Listen (09a)

| Zone | At AX sizes | AX5 on the XR |
|---|---|---|
| Reading text | Grows with `title2`, never capped; `lineSpacing` and the sentence padding scale with it | 56 pt, line pitch 91 (20.4 spacing), 20.4 above and below each sentence; the widest word ("watching,", 258) fits the 374 measure |
| Follow | `scrollTo(current, anchor: .top)`: the current sentence's block at the top of the reading area, its first line 20.4 under the bar's edge | Shows six lines of a sentence. Sentence 4 of the sample is 657 tall, taller than the 580 pt area: its last line is under the dock while read (ux.md F9, flow) |
| Word face | Grows with the text; the bleed scales, the radius stays 4 | 64.7 tall, bleed 5 |
| Transport | Previous and Next at `DiscButtonStyle`'s cap (56, glyph 30); the play disc `@ScaledMetric(relativeTo: .title2)` 56 capped at 64, its glyph 24 capped at 28; one row, 28 between | Row 64 tall |
| Replay and speed | Text capped at accessibility1 (`footnote` 23); the row **stacks**: Replay (its own width, 46 tall, icon 22) then the speed control full width (46 tall), 8 between; Large Content Viewer on both | Replay 235 x 46; speed 374 x 46 |
| Paused note, finished block | Capped at accessibility1 (the line 25, Record grows with its label) | |
| Voice notice | The list's first item (as at every size), uncapped | |
| Bar | The system's: the title and the voice glyph keep their size, Large Content Viewer on a long press | |
| Result | Dock 228 (padding 12, transport 64, 10, the stacked row 100, 8, home 34); reading area 580 (y 88 to 668) | |

### 11.2 The voice picker (09b)

The `.large` detent (top at y 54); the content scrolls under the fixed bar. The bar keeps one row at 44 with its words capped at `.large` and the Large Content Viewer (section 13.2). In each row the badge moves under the name (badge words capped at accessibility1, 22, so the badge is 72 x 32), the detail wraps under them at the row's full inner width, and the check stays top trailing (30). The footer and the link row wrap. Measured at AX5: rows 288 and 340, the group 629, the footer 170, the link row 189 (below the fold, reached by scrolling).

### 11.3 The voice guide (not drawn at AX5)

As ux.md 9.3: the `.large` detent; the tile hidden; the title and message wrap; each status row stacks (name, description, then the status word) with its glyph at the top leading edge; the step discs grow to 40 at most and keep their column; the pinned buttons grow with their labels and stay pinned. VoiceOver order unchanged.

### 11.4 The sentence editor (09c)

The bar keeps one row at 44 (words capped at `.large`, Large Content Viewer). The field grows with `body` (53 pt at AX5, 18.7 spacing): its three-line minimum is 261.7 tall, up to six lines, then it scrolls inside. Notes grow uncapped. The sheet reaches the top limit (y 54) and fills the room above the keyboard (496 pt); its content scrolls under the fixed bar, the field first. The camera above is then hidden, which is acceptable at this size.

---

## 12. VoiceOver and other settings

**VoiceOver: ux.md section 8 is the spec**, word for word. What the drawing needs from it:

- Each sentence a button, its text as the label, hint "Plays from this sentence." (full stop added), **Selected on the current sentence** (the white one).
- The spoken word and its face are not exposed; the auto-scroll never moves focus.
- The speed control a "Speed" container of three buttons with Selected (6.6). **Magic Tap** plays or pauses from anywhere.
- The notice band: the line as text, then "How to get Ava" as a button with its hint. In the list it is read before the sentences.
- The paused note and the finished line are announced once when they appear. Record's hint "Opens the camera."; Play's hint when finished "Plays your script from the start."
- The Voice button's value "Ava" or "Samantha, basic voice".
- Decorative and hidden: the notice glyph, the guide's tile, step discs (the step's label says "Step 1. ..."), the dock's edge, hairlines.

**Increase Contrast**: `accent` turns #FFC766 by itself (the asset's high-contrast value): the word face 13.61 against the page, the word on it 10.26, Record and the play disc likewise. The other sentences **stay `camText2`**: the difference from the current sentence is the information (ux.md 11). New in this spec: the guide's ready glyphs (`mint`, 3.02 on #434343) draw in `camText` (9.89) under Increase Contrast, since `mint` has no high-contrast value.

**Bold Text**: every style steps up one weight (`Theme.weight`): the reading text SemiBold, the guide's step words SemiBold and their names Heavy. The spoken word never changes weight on its own.

**Reduce Motion**: the list jumps instead of gliding (as built); the face is always a cut; the notice and the finished block appear and go without a fade; the speed face moves as a cut.

**Reduce Transparency**: nothing to do; the dock is opaque now.

**Targets**: every control 44 x 44 or more (discs 44 to 64, Replay and the speed segments 44 to the touch, the band's link 44, sentences 44 at least, Record 44, bar items 44).

---

## 13. Engineering notes found while drawing

1. **`NoticeBand` is the Script page's today** (`ScriptCopy`, the clock glyph, Discard). Listen needs it generalised: a glyph, the message, an optional link (label, hint, action), and where the link sits (its own row always on Listen; on the first line, own row at AX sizes, on the Script page). Keep its 44 pt overflow touch.
2. **`SheetBar` grows** a trailing action (Done, Save: `subheadlineBold` `accent`, disabled at 0.45) and a subtitle (`captionMedium` `camText2`, 1 under the title). With a trailing action it keeps **one row at every size**, its words capped at `.large` with the Large Content Viewer, instead of today's stacked AX layout (three items do not stack well).
3. **The picker's pushed page** gets a navigation bar inside the sheet, which the global appearance turns black when content scrolls under it: give it the sheet's `camBg` or a transparent background (ux.md 13.1).
4. **Sheets pin their own environment**: `.environment(\.colorScheme, .dark)` and `.tint(Theme.accent)` on the picker, the guide and the editor, so the caret, the field's selection and the system back button are saffron (iOS 27 ignores the accent asset; the camera's other sheets keep `camTint`).
5. **The `reading` style** comes back in `Theme+Type.swift`: family `.ui`, weight `.regular`, size 22, relative to `.title2`.
6. **The word face** needs a `TextRenderer` (6.4). A plain `backgroundColor` run gives neither the radius nor the bleed and would hug the line box.
7. **The speed control** is custom; `ListenFlowTests` lines 17, 24, 25, 36 and 37 query `segmentedControls` and move to `buttons[...]` with `isSelected`.
8. **Hiding the gear** touches `ProjectsFlowTests` and `DeviceChecks+Projects`, which reference "Settings"; `SettingsView` stays for slice 12.
9. **The play disc's record wording**: record 0058 decision 5 lists "the play disc on Listen" among the saffron primaries and, in the same paragraph, says "the play disc on Listen stays white with an ink glyph"; record 0063 lists the play disc as a saffron primary on black. I followed 0063; the decision record of this round should say so in one line.
10. **The `TextField`'s line spacing** on the vertical axis (27.4 pt line in the editor) is the Script page's; confirm on the XR that `lineSpacing` reaches a vertical `TextField` on iOS 18, as it does on the Script page's editor.

---

## 14. Where I differ from ux.md

ux.md's section 14 compared an earlier state of my drawing. After reading it I changed five things to match: two reading levels instead of three (I had `camText3` for read sentences, which fails AA at 22 pt), the words already spoken stay white, Increase Contrast keeps the others `camText2`, `lineSpacing` 8 with 16 between sentences, and the paused note leading instead of centred. What still differs:

| Point | ux.md | This spec | Why |
|---|---|---|---|
| **The voice notice** | At the top of the dock; the list's first item at AX sizes | The list's first item at every size (04); the dock variant drawn (04-alt) | It explains, once, why the voice is robotic; it is not a control, so it should not take 66 pt of the reading area for the whole reading or push the transport around. In the dock on the XR it wraps to two lines (6.7). ux.md's point stands: in the list it scrolls away by sentence 10, and the way back is the Voice button's picker. **Gilfoyle's call** |
| Guide step names | SemiBold of the step's style | Bold 14 | Medium 500 to SemiBold 600 at 14 pt on `camBg` reads as one weight at arm's length; Bold matches the copy's own `**` marks; under Bold Text they stay apart (SemiBold words, Heavy names) |
| Ready glyphs on a face | Put `mint` checks on `camBg`, or draw them `camText` | `mint` on #434343 (3.02), `camText` under Increase Contrast | It passes 1.4.11 at 3.02, the word "Downloaded" carries the state, and the green check is the guide's one sign of "done" |
| Natural badge words | `accentInk` on `mint` (4.84) | #1A1A1A on `mint` (5.32) | A higher ratio from an existing value |
| Record's width | 382 | 374 | The dock's 20 pt edges, aligned with the reading text above it |
| The editor's bar | 56 tall | 44 tall | "Edit sentence" (19.2) over the pager (15.6) fits in 44; the sheet's top is y 334 with one note, ux.md estimated 343 |

Same in both: Jakarta Regular 22 on a 35.7 line; two levels; the full saffron face with ink; the 56 saffron play disc stepping down when finished; Previous and Next as `DiscButtonStyle`; Replay on the second row; the custom dark segmented control; the finished block at the top of the dock; the AX5 dock (capped at accessibility1, stacked); the editor's fitted sheet over the dimmed camera; F14's new note; the picker without a badge when no English voice exists.

---

## 15. Alternatives on the board (not chosen)

- **Reading size**: the Script page's 17 on 27.4 (46 characters a line, the moving word small at arm's length); three levels with `camText3` (fails AA).
- **The spoken word**: today's 30% band (1.81), saffron words (1.85, hue only), a 2 pt underline.
- **The play control**: a white disc with a #1A1A1A glyph (17.40), a `camControl` disc (no primary on the screen while reading).
- **Speed**: three small buttons with the chosen one saffron.
- **Replay**: a fourth disc in the transport row (three similar arrows side by side).
- **The notice**: at the top of the dock (04-alt).

---

## 16. Open questions

1. **The notice's place** (04 or 04-alt): the list's first row, or the top of the dock? Gilfoyle's call; ux.md and I disagree at medium confidence each.
2. **One camera, two tints**: the editor turns saffron while the camera's gear, explainer and finish sheets and its spoken-word highlight stay `camTint` blue (ux.md open question 2). Accept for this round, and take the camera's sheets in the camera round?
3. **Flow items not designed** (ux.md F1, F2, F6, F9, F10): the voice or speed chosen while paused, Auto-Lock, Listen's Record opening the Record choice sheet (it changes Record's hint), the word-follow at AX5 for sentences taller than the reading area, and Control Center pausing Listen.
4. **`mint` at 3.02 on a face**: acceptable with the `camText` swap under Increase Contrast, or move the ready checks to `camText` everywhere?
5. **The `TextRenderer` face on a long script**: needs the XR check with a 5,000-word script (ux.md E7) before the build commits to it.
