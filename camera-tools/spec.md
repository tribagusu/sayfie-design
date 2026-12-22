Camera tools UI spec (2026-11-10, revision 4): the row of Size, Speed, Darkness (Dual) and More tiles on a camBg 85% band above Record on Full take and Split take, one 76 pt card with no Reset in the knob's or the panel's place, More (`circle.grid.3x2.fill`) opening Camera settings instead of the gear, the script box's outline and corner handle as production draws them, the microphone in the gear's old corner, a darker Record, and Flip as two curved arrows; every size, token, state and the contrast numbers, drawn in pen.dev at 414 x 896.

# Camera tools - spec for engineers

Related: [[ux]] (this folder's `ux.md`, the brief: flow, rules, copy, VoiceOver strings), [[cto-review]], [[brand]], the Edit page's [[spec]] (`design/edit-page/spec.md`, the strip this row borrows from), records 0024, 0025, 0050, 0054, 0055, 0060, 0063, 0073.

`ux.md` stays the source for behaviour (sections 3, 5, 8, 9), copy (11) and VoiceOver (10.3). This file adds what it leaves to the UI: the look, the exact numbers, and where I departed from it.

---

## Revision 4 (2026-11-10, the founder's third review)

Four small changes, all the founder's.

| Part | Revision 3 | Revision 4 |
|---|---|---|
| The card | name and value, then low glyph, slider (238 pt rail), high glyph and **Reset** 60 x 30 | **No Reset on any card.** Label row unchanged (name left, value right). Control row: low glyph 14, 8, **the slider (310 pt of rail on the XR, x 34 to 344 in the card; 208 in landscape)**, 8, high glyph 18. Still 76 tall |
| The default tick | 2 x 10, `camText2` | **2 x 12 white with a 1 pt `camBg` edge** (4 x 14 drawn), so it shows on the empty rail (13.03 : 1) and over the `accent` fill (the edge, 9.39 : 1). It is now the only way back to the default, with the light selection haptic as the knob crosses it |
| More's symbol | `circle.grid.2x3.fill` (2 across, 3 down) | **`circle.grid.3x2.fill`**: three across, two down |
| Flip's symbol | `arrow.triangle.2.circlepath.camera` | **`arrow.triangle.2.circlepath`**: the two curved arrows only, the same 44 pt disc and face, the same in landscape; VoiceOver "Flip camera" unchanged |
| Camera settings | "Mirror" | **"Mirror output"**, on both cameras: it changes the saved video, not the preview |

- **Getting back to the default without Reset:** the slider is stepped, and the steps are far apart on the 310 pt rail (Size 11.1 pt a step, Speed 17.2, Darkness 15.5; landscape 7.4, 11.6, 10.4), so the knob lands on the tick easily; the haptic confirms it, and the value then reads the default. When the knob sits on the default it covers the tick. No snap is needed.
- **"Mirror output" fits one line:** 106 pt at 17 (Inter standing in for SF Pro) on the XR, with 177 pt to spare before the toggle; on the SE the row is 39 pt narrower, so 138 pt to spare. It wraps only past about AX2.
- Re-exported: every screen and the board (the row's More and Flip appear on almost every frame; the cards on 03, 04, 05, 14, 16; "Mirror output" on 10 and 10b), and the three overviews with the same layout. `ux.md` sections 4.4, 5.1, 5.2, 10.2, 10.3, 11 and 14 say the same.

---

## Revision 3 (2026-11-10, the founder's second review)

Two changes, both the founder's.

**1. No Resize tile, no Resize mode; More instead; no gear.**

| Part | Revision 2 | Revision 3 |
|---|---|---|
| Row, Full take | Resize, Size, Speed, Darkness (Dual) | **Size, Speed, Darkness, More** (four tiles until slice 11), then **Size, Speed, Darkness, Dual, More** |
| Row, Split take | Resize, Size, Speed, Darkness | **Size, Speed, Darkness, More** |
| More | | `circle.grid.2x3.fill` (six dots, 2 across, 3 down; **`circle.grid.3x2.fill` since revision 4**), label "More". Drawn like every tile, Default and Pressed only: **no open state, no card**. A tap closes any open tool and opens the Camera settings sheet |
| The box | outline and three handles only in Resize mode | **today's look, unchanged** (record 0025): `ScriptBox`'s outline (white 40%, 1 pt, radius 12) and its corner handle (a 28 pt white circle, `arrow.up.right.and.arrow.down.left` 13 bold black, 44 x 44 touch) at the inner bottom corner, **while ready**; hidden during the countdown and the take |
| Gear | Camera settings at x 354, y 64 | **removed** |
| Microphone | x 302, y 64 | **x 354, y 64: the gear's corner** (landscape x 616, y 8; SE x 315, y 36). Close stays at x 16 |
| While recording | row, band, gear, microphone hidden | **row (More included), band, microphone and the box's handle hidden**, their room kept |

**2. Record, darker and fuller.**

| State | Revision 3 |
|---|---|
| Ready (Record, Resume) | 72 outside; **no white ring**; a **2 pt ring** in `camControl` over `camBg` (#434343, drawn opaque); a **3 pt gap** in `camBg`; a **62 pt disc** in `rec`. The whole plate is opaque `camBg` |
| Record again | the same with an `accent` disc (record 0055) |
| Recording, Full take (Stop) | a 72 circle of **`camBg` at 60%** (the picture shows through), **the same 2 pt ring**, a **28 pt `rec` square, radius 6**, centred |
| Recording, Split take (Pause) | the same circle and ring, **two white bars** 7 x 24, radius 2, 8 apart. I chose white: red bars on the see-through circle fall to 3.12 : 1 at best on a bright picture, white bars hold 11.65 |
| Countdown (Cancel) | the same circle and ring, a white `xmark` 26 |
| Disabled (storage, heat) | the ready button at 45% |

- **Why 60%, not the founder's 40 to 50%:** at 50% the red square is 2.78 : 1 over a white wall at the default Darkness (60%), under the 3 : 1 a control needs; 60% is the lowest round step that passes (3.12). It still reads as see-through (board, section 7).
- **The budget does not move:** Record is still 72 outside, the row 56 and the top row 44, so section 8's numbers stand. Every target is still 44 or more (section 9.2).
- **Trade-offs:** the dark ring is a finish, not the button's edge: over the band it is 1.11 to 1.79 : 1, and the opaque plate and the 62 pt disc (4.66 : 1 on it) carry the button. During a take over a very bright picture at Darkness 0 the red square drops to 1.22 : 1; Increase Contrast turns the plate opaque (4.66). The saffron Pause (replacing a recording) is gone: the bars are always white, and Record again keeps the saffron cue (question 4).

Frames: **06** is now "The box resized by its corner handle" (`06-box-resized-with-handle.png`, 300 x 186, no tool open); **10 and 10b** are renamed "Camera settings from More" (`10-camera-settings-from-more-full-take.png`, `10b-camera-settings-from-more-split-take.png`); **15b (Split take Resize mode) is dropped**. Every other screen is re-exported with the new row, top row and Record; the board's sections 1, 3, 4, 6 and 7 are redrawn; the three overviews are rebuilt with the same layout. `ux.md` sections 0, 2, 3, 4, 5, 6, 8, 10, 11 and 14 now say the same.

---

## Revision 2 (2026-11-10, the founder's review of the overviews; Record's look and the gear superseded by revision 3)

What moved, on the XR (414 x 896):

| Part | Revision 1 | Revision 2 |
|---|---|---|
| Knob | drawn 574 to 678, touch 566 to 686 | **unchanged** |
| Band top | 678 (touching the knob) | **690**: 12 pt clear of the knob's capsule |
| Tool row | 686 to 742 | **698 to 754** |
| Gap, row to Record | 8 | **12** |
| Record | 750 to 822 | **766 to 838** (72 outside, unchanged) |
| Caption | 828 to 846, 16 pt padding under it | **844 to 862**: ends at the safe area, 20 pt above the home indicator |
| Card | 598 to 674 (12 above the row) | **602 to 678** (12 above the band, like the knob) |
| Panel bottom | 674 | **678** |
| Flip | x 32 | **x 95**: 32 pt left of Record |
| Listen | a 97 x 44 capsule with the word, right edge 382 | **icon only, 44 disc, x 275**: 32 pt right of Record; VoiceOver label still "Listen" |
| Record's look | `record.circle` in system red: a thick ring and a small dot | The prototype's: a 3 pt white ring, a 6 pt `camControl` gap, a 54 pt disc in `rec` (#E1573A) (**replaced in revision 3**) |

- **The knob does not move**, so Full take's script region stays 426 pt. The row, the gaps and Record take the old 16 pt bottom padding instead: the stack under the knob is still 296 pt.
- **Bottom padding** is now `max(0, 8 - the bottom safe area)`: 0 on the XR (the caption ends at the safe area line, 20 pt above the home indicator), 8 on the iPhone SE (no home indicator).
- **Split take gains 4 pt** in every panel state (the panel ends at 678, not 674). The old-words state keeps 7 lines and the standard box fits every state (section 8).
- **Full take keeps Flip where Split take has it** (32 pt left of Record) and leaves the right side empty. I chose this over centring Flip and Record as a pair: the same button in the same place on both cameras is worth more than symmetry on one of them.
- **Landscape:** Listen (icon only) 32 pt above Record and Flip 32 pt below it, in the record column; Full take keeps Flip in the same place.
- **Following the CTO review:** the box keeps today's hard cut at its edges (my fade proposal is not in this round), so the drawings show that again; the settings sheet's toggles take `.tint(Theme.accent)`.

Re-exported then: every screen (00 to 18 with 09b, 10b, 15b) and the three overviews (`overview-portrait.png`, `overview-more.png`, `overview-landscape.png`). `ux.md` sections 4.1, 4.3 to 4.5, 5.7, 7 and 10.2 now carry the same numbers.

---

## 1. Files

| What | Where |
|---|---|
| Design file (new; no earlier `.pen` was opened or copied) | `design/camera-tools/camera-tools.pen` |
| Exports, 2x of the device (XR 828 x 1792, landscape 1792 x 828, SE 750 x 1334) | `design/camera-tools/exports/*.png` |
| Overviews for the founder (portrait frames 400 wide, landscape 800) | `overview-portrait.png` (01, 03, 06, 08 / 11, 12, 13, 14), `overview-more.png` (09, 10, 15, 18), `overview-landscape.png` (16 over 17) |
| The scripts that draw every frame from an empty file (`sh scripts/make.sh` rebuilds the `.pen` and the exports) | `design/camera-tools/scripts/` |
| The camera pictures: drawn from shapes and blur by `scripts/picture.html` in headless Chrome, no photograph | `design/camera-tools/images/camera-*.png` |

| # | Export | Shows |
|---|---|---|
| 00 | `00-board.png` | Tile states and More, five-tile fit, slim buttons and their states, the card's anatomy and four cards, **the box's outline and handle as today**, tokens, the contrast table, **Record in every state (ready on the band, recording over a dim picture and a white wall) with both anatomies** |
| 01 | `01-full-take-ready.png` | Ready, Size, Speed, Darkness, More, no tool open; the box's outline and handle; the microphone in the gear's old corner |
| 02 | `02-full-take-five-tiles-dual-free.png` | Five tiles once slice 11 lands (Dual before More), Dual with the PRO tag (Free) |
| 03 | `03-size-open.png` | Size open at 38: the words and the standard box follow; a notice stays above the slot |
| 04 | `04-speed-open.png` | Speed open at 130 words a minute: the value is the feedback; on the default the knob covers the tick |
| 05 | `05-darkness-open.png` | Darkness open at 75%: the preview darkens live |
| 06 | `06-box-resized-with-handle.png` | The box after a drag of its corner handle (300 x 186), no tool open: the outline and handle as today |
| 07 | `07-dual-on.png` | Dual on (Pro): the back camera, a face window placeholder, the on dot, the two-camera notice |
| 08 | `08-full-take-recording.png` | Recording: row, band, microphone and the box's handle gone, their room kept; the knob at half strength; Stop on its see-through circle |
| 09 | `09-microphone-menu.png` | The native pull-down from the microphone button, the active one checked |
| 09b | `09b-microphone-menu-built-in-only.png` | Only the built-in microphone: the dimmed line |
| 10 | `10-camera-settings-from-more-full-take.png` | Camera settings, opened by More, Full take, with "Mirror output": fits the medium detent |
| 10b | `10b-camera-settings-from-more-split-take.png` | The same with Split take's Tight cuts: about 50 pt scrolls at the medium detent |
| 11 | `11-split-take-nothing-recorded.png` | Sentence 1 of 9, "How Split take works" alone in the slot |
| 12 | `12-split-take-sentence-saved.png` | Sentence 1 saved: Play 1, Redo 1, then Finish with 1 sentence (132 pt panel) |
| 13 | `13-split-take-play-all-and-finish.png` | The production screenshot's case redone: Play all beside Finish with 2 sentences in one row (60 pt panel, was 140) |
| 14 | `14-split-take-tool-open.png` | Darkness open: the card in the panel's place, the panel hidden |
| 15 | `15-split-take-clip-recording.png` | A clip recording: the box grown by 72, the knob above the row's empty place, Pause (white bars) |
| 16 | `16-landscape-full-take-darkness.png` | Landscape, Full take, Darkness open, five tiles (More last) in the tool column; the microphone at x 616 |
| 17 | `17-landscape-split-take-saved.png` | Landscape, Split take, the saved panel beside the tool column |
| 18 | `18-iphone-se-split-take-old-words.png` | iPhone SE: the old-words panel capped at 137 pt so the box keeps three lines; its 176 pt content scrolls by 39; Record again in saffron |

How the mockups stand in for the device: **Inter draws the system font** (SF Pro: the script, the notices, the pager, the caption, the clock, the system menu and sheet), **lucide icons draw the SF Symbols** (the symbol names below are the ones to use), and the pictures are drawings. Everything new is Plus Jakarta Sans, as in the app.

---

## 2. Where I departed from `ux.md`, and why

1. **Radius 8, not 4**, for the tile face, the card, the panel and the slim buttons. `Theme.radius` went from 4 to 8 in record 0063 for everything 24 pt or taller; the Edit strip's tile face already uses it. The PRO tag keeps `Theme.radiusMark` (4); the script box's outline keeps its own 12.
2. **Slim button labels are Jakarta Bold 14 (`.rowBold`), not SemiBold 14.** The app's only 36 pt buttons today (the Edit page's line editor, `LineEditorBody`) use `.rowBold` on `camControl`; no SemiBold 14 style exists.
3. **The PRO tag is the existing `ProTag`** (`.mark`: ExtraBold 9), not 8 pt. Placed at the icon's top right as `ux.md` asks (x = icon x + 14, y = 2 in the tile), not at the tile's corner as on the Edit strip, because a 95.5 pt tile puts its corner far from the icon.
4. **One contrast number corrected:** `camText2` on the worst-case band is **7.56 : 1**, not "about 4.0". Labels stay white anyway: one colour for icon and label keeps the tile one object, and white is 10.97 : 1.
5. **"How Split take works", alone in the slot, sits on the panel's `camBg` 90% face**, not `camControl`. White 18% over a bright picture would leave white words at about 1.5 : 1; on camBg 90% it is 13.0 : 1.
6. **Camera settings (now opened by More): the Split take section goes last** (as `ux.md` 6.11 draws it; today's code puts it second), so the rows both cameras share sit in the same place on both. Its toggles take the app's **saffron tint** (`.tint(Theme.accent)`, agreed in the CTO review); today's sheet shows system blue on the XR. And a correction to 6.11: **only Full take's sheet fits the medium detent**; with Tight cuts its last footer ends about 50 pt under the fold and scrolls (10b).
7. **The microphone menu is drawn as iOS draws it:** the checkmark at the leading edge (UIMenu's place for a selected item) and no dim behind it (iOS 18 pull-down menus do not dim).
8. **Revision 3, Record's see-through circle is `camBg` at 60%**, not the 40 to 50% the founder gave as an example: at 50% the red Stop square is 2.78 : 1 over a bright picture at the default Darkness, and 60% is the lowest round step over 3 : 1. (Revision 1's centred corner handle is withdrawn: the box keeps production's handle exactly.)
9. **Record's colour (revision 2, kept):** the disc and the Stop square are the `rec` token (#E1573A), the prototype's red and already in the asset catalogue, instead of SwiftUI's system red (#FF453A). The clock pill stays system red for now (open question 1).
10. **Revision 3, the Pause bars are white**, the founder's other option being red: red bars on the see-through circle are at best 3.12 : 1 on a bright picture, white ones 11.65.
11. **The UI designer's items in `ux.md` 14:** the Dual icon `rectangle.inset.bottomtrailing.filled` reads well at 22, kept. No hairline on the band's top edge: since revision 2 the band stands 12 pt clear of the knob, and its own edge is enough. The face window with Dual (slice 11) and the Pro sheet (slice 12) are placeholders here, not designs.

---

## 3. Tokens

No new token. Surfaces that need an opacity are a token at an alpha.

| Token | Value | Used for |
|---|---|---|
| `camBg` | #1A1A1A | **Band at 85%** (#1A1A1AD9), **card and panel at 90%** (#1A1A1AE6); the default tick's 1 pt edge; **Record's plate**: opaque while ready (the 3 pt gap), **60% while recording** (#1A1A1A99, opaque under Increase Contrast); the on dot's 1.5 pt ring |
| `camText` | #FFFFFF | Tile icons and labels, card names, panel messages, slim button labels, the slider knob and **its default tick**, the box's handle (today's), **the Pause bars and Cancel's xmark** |
| `camText2` | white 79% | Card values, end glyphs |
| `camText3` | white 45% | The unavailable Dual tile only |
| `camControl` | white 18% | Tile face (pressed, open), slim buttons, **Record's 2 pt ring, composited over `camBg` and drawn opaque (#434343)** so it looks the same over the band and over the picture |
| `rec` | #E1573A | **Record's 62 pt disc (Record, Resume) and the Stop square** |
| `accent` | #F0B449 (Increase Contrast: #FFC766, in the asset) | Open tile icon, on dot, slider fill, PRO tag, prominent Finish, the Old words title, **Record's disc for Record again** (record 0055) |
| `accentDark` | #D0913A | Prominent Finish pressed |
| `accentInk` | #2E2008 | Words on accent (PRO, prominent Finish) |
| System red | #FF453A (SwiftUI `.red`, dark) | The clock pill (unchanged) |
| System green | #30D158 | The microphone level, saved dots (unchanged) |
| Black at Darkness | 0 to 100%, default 60% | The preview's dim (unchanged) |

Rail white 20% (#FFFFFF33) and the box's outline white 40% (#FFFFFF66, today's) are drawing values, as on the Edit page.

**Radii:** `Theme.radius` 8 (tile face, card, panel, slim buttons), `Theme.radiusMark` 4 (PRO tag), 12 (the script box outline, today's), round (slider knob, on dot, chrome discs, the box's handle, Record). The Stop square: 6; the Pause bars: 2 (drawing values).

**Type** (all `Theme.TextStyle`, so Dynamic Type and Bold Text work as elsewhere):

| Where | Style | Font |
|---|---|---|
| Tile label | `.footnote` | Jakarta Medium 13 |
| Tile label, open | `.footnoteStrong` | Jakarta SemiBold 13 |
| Card name, card value (`camText2`, monospaced digits) | `.footnoteStrong` | Jakarta SemiBold 13 |
| Size card end glyphs | `.footnoteStrong` at 14 and 18 | "A" small and large, `camText2` |
| Panel message | `.subheadlineMedium` | Jakarta Medium 15, line 20, centred |
| Old words title | `.subheadline` | Jakarta SemiBold 15, `accent` |
| All-saved footnote | `.footnote` | Jakarta Medium 13, `camText2` |
| Slim button label | `.rowBold` | Jakarta Bold 14 |
| PRO | `.mark` | Jakarta ExtraBold 9 (`ProTag`) |
| Notices, pager, caption, clock, the script | unchanged | the system font, as today |

---

## 4. Geometry, portrait (XR 414 x 896; safe area 48 top, 34 bottom)

| y | Part | Notes |
|---|---|---|
| 64 to 108 | Close (x 16), **Microphone (x 354, the gear's old place)**: 44 discs, black 35%, symbol at `.title2` | Revision 3: the gear is gone |
| 132 | Script region starts | |
| 132 to 286 | Script box, standard 255 x 154 at x 143 (lens on the right) | 44 above the lines, 14 below, 12 at the sides; follows Size. While ready: today's outline and corner handle (centre 14 in from the inner and bottom edges, 157 x 272 on the standard box; 44 x 44 touch, 250 to 294) |
| 294 to 338, 346 to 358 | Split take: pager (44) and dots (12) under the box, its width | Unchanged; the handle's touch area ends where the pager's begins (294), no overlap |
| above the slot, 16 apart | Notices | Always shown, also with a tool open |
| 566 to 686 | **Knob's touch area** (88 x 120), drawn 574 to 678 (72 x 104 at x 171) | Unchanged; 4 above the band, 12 above the row, 80 above Record |
| 602 to 678 | **Card**, x 16 to 398 | 12 above the band |
| bottom 678 | **Panel**, x 16 to 398; "How Split take works" alone at 642 to 678 | 12 above the band; grows upward |
| 690 to 896 | **Band**, full width, camBg 85% | Before Record only; 12 under the knob's capsule |
| 698 to 754 | **Tool row**, x 16 to 398 | Four tiles 95.5, five 76.4; More always last (x 302.5 or 321.6 to 398) |
| 766 to 838 | **Record** 72 at x 171; **Flip** 44 at x 95, y 780; **Listen** (Split take) 44 at x 275, y 780 | 12 under the row; Flip and Listen 32 pt from Record's edge |
| 844 to 862 | Caption (Split take; Full take keeps the line empty) | Ends at the safe area, 20 above the home indicator |

**`CameraBottomMetrics` changes** (record 0054's constants):

| Constant | Today | Revision 2 |
|---|---|---|
| `knobTouchHeight` | 120 | 120 (unchanged) |
| `knobGap` (the knob to the controls) | 64 | replaced by the parts below; the knob's touch area ends 80 above Record |
| new `slotToBand` | | 12 (the slot's drawn content to the band; the knob's touch area ends 4 above it) |
| new `bandInset` | | 8 (band above the row) |
| new `toolRowHeight` | | 56 |
| new `rowToControls` | | 12 |
| `panelGap` | 16 (to Record) | 12 (to the band) |
| `mainButton`, `sideButton`, `captionSpacing` | 72, 44, 6 | unchanged |
| new `sideGap` | | 32 (Flip and Listen to Record's edge) |
| `CameraBottomStack`'s bottom padding | 16 | `max(0, 8 - safeAreaInsets.bottom)` |

Full take's stack under the knob stays 296 pt (0 + 96 + 12 + 56 + 8 + 4 + 120), so Full take loses no room.

---

## 5. Components

### 5.1 The band

- `camBg` at 85%, from 8 above the row (y 690) to the screen's bottom edge, full width, no radius, 12 pt below the slot's drawn content. In landscape: the tool column's width, radius 8, 8 pt above the first and below the last tile.
- Shown with the row only: it fades with the row on Record (0.2 s, opacity and hit testing only, its room kept).
- Increase Contrast: 100% (`camBg`).

### 5.2 The tool row and its tile

- Row: x 16 to 398, y 698 to 754, tiles **share the width equally** (95.5 with four, 76.4 with five). Order: Size, Speed, Darkness, Dual (Full take, slice 11), **More, always last**. No gap between tiles: each tile's whole area is its button.
- Tile anatomy (the Edit strip's, at the camera's colours): icon 22 centred, its top at y 8 in the tile; label centred, top at y 35, line 16, one line; face (when shown) the whole tile, radius 8.
- Symbols: Size `textformat.size`, Speed `gauge.with.dots.needle.33percent`, Darkness `circle.lefthalf.filled`, Dual `rectangle.inset.bottomtrailing.filled`, **More `circle.grid.3x2.fill`** (six dots, three across, two down; revision 4).
- **More** is a plain button in the tile's look: Default and Pressed only, never Open (it has no card). A tap closes any open tool (its value is already applied) and presents the Camera settings sheet (5.8); the sheet's dismissal leaves no tool open. VoiceOver: label "More", hint "Opens the camera settings."

| State | Face | Icon | Label | Extra | Traits |
|---|---|---|---|---|---|
| Default | none | `camText` | `camText`, Medium | | Button |
| Pressed | `camControl` | `camText` | `camText`, Medium | | |
| **Open** (its card shows) | `camControl`, stays | `accent` | `camText`, **SemiBold** | | Selected |
| **On** (Dual, two cameras) | none | `accent` | `camText` | 6 pt `accent` dot, 1.5 pt `camBg` ring, at the icon's top right (x icon + 19, y 5) | Value "on" |
| Switching (Dual) | none | the system spinner (20) in the icon's place | `camText` | taps on Dual wait | Value "switching" |
| Pro (Dual on Free) | none | `camText` | `camText` | `ProTag` at x icon + 14, y 2 | Label "Dual, Pro" |
| Unavailable (Dual while the camera starts) | none | `camText3` | `camText3` | | Disabled |

- Never stack "open" and "on": Dual is a switch and never opens a card.
- Dynamic Type: the label grows to xLarge (15 pt) and stops; "Darkness" is 58 pt wide at 13 and 67 at 15, so it fits a 76.4 tile at the cap with 9 pt to spare. Past the cap, the Large Content Viewer on a long press (as `ToolStrip`).
- Build: a `CameraToolRow` beside `ToolStrip`, reusing its tile style (`ToolTileStyle`'s face, `ProTag`, the applied dot) with the camera's white icons and labels instead of `camText2`, and a variable tile width.

### 5.3 The card (an open tool's control)

- 76 tall, x 16 to 398, y 602 to 678 (landscape: 280 wide), `camBg` 90%, radius 8, padding 12 at the sides.
- Top to bottom: 8; **label row** 16 (name left, value right, both `.footnoteStrong`, value `camText2` with monospaced digits); 4; **control row** 44 (low glyph 14, 8, the slider, 8, high glyph 18, vertically centred; **no Reset since revision 4**); 4.
- On the XR the rail is **310 pt** (x 34 to 344 in the card); in landscape 208.
- **One card for every tool**: switching tools replaces its words and slider in place (a 0.12 s cross-fade, instant under Reduce Motion), never closes and reopens.

| Tool | Name | Value | Range, step | Default (the tick) | Glyphs (low / high) |
|---|---|---|---|---|---|
| Size | Text size | "38" (VoiceOver "38 points") | 20 to 48, 1 | 32 | "A" 14 / "A" 18 |
| Speed | Speed | "130 words a minute" | 90 to 180, 5 | 130 | `tortoise` / `hare` |
| Darkness | Darkness | "75%" | 0 to 100%, 5 | 60% | `sun.min` / `moon` |

- **No Reset** (revision 4). The way back to the default is the tick: the steps are 11.1 (Size), 17.2 (Speed) and 15.5 pt (Darkness) apart on the XR's rail, the haptic marks the default, and the value says it.
- **Slider** (the Edit page's): rail 2 pt white 20%, `accent` fill from the start to the knob, knob 18 white with a soft shadow (0, 1, blur 4, black 35%), **the default tick 2 x 12 white with a 1 pt `camBg` edge** (so it reads on the empty rail and over the fill; the knob covers it on the default), 44 pt tall to the touch across the rail. A light selection haptic when the knob crosses the default.
- Dynamic Type: the name and value grow to AX5; when name and value no longer fit one line they stack and the card grows; past the cap in section 8 the card's content scrolls.

### 5.4 The script box's outline and handle (today's, record 0025; revision 3)

- **No Resize tile and no Resize mode.** The box is resized the way it is today, and `ScriptBox` stays as it is: this round changes nothing in it.
- While the camera is ready (`isResizable`): the **outline**, `strokeBorder` white 40%, 1 pt, radius 12; the **handle**, a 28 pt white circle with `arrow.up.right.and.arrow.down.left` (13 bold, black; mirrored `arrow.up.left.and.arrow.down.right` when the lens is on the left) in a 44 x 44 frame at the box's inner bottom corner, offset 8 out and 8 down, so the circle sits in the corner with its centre 14 in from both edges and its touch area reaches 8 pt past them.
- Hidden during the countdown and the take, with the row. VoiceOver: "Resize script box", adjustable (24 pt a step), as today.
- Split take: the pencil, the pager and the dots stay as they are (never dimmed). The handle's touch area ends at the pager's top edge (y 294 on the XR, 266 on the SE): they meet, never overlap.
- The box's text keeps today's hard cut at the box's edges (the next line's top shows in the 14 pt bottom inset), as the CTO review decided. The handle sits over the last line's start, as today.

### 5.5 Split take's panel and the slim button

- **Panel**: x 16 to 398, `camBg` 90%, radius 8, padding 12, content centred; its bottom at y 678, 12 above the band; it grows upward.
- **Slim button**: 36 drawn, 44 to the touch (8 pt between rows, so targets meet and never overlap), padding 12 at the sides, icon 16, 6 between icon and label, label `.rowBold`, radius 8, **as wide as its content**. Faces: `camControl` with white words for every button; **prominent** (Finish when every sentence is saved) `accent` with `accentInk` words, pressed `accentDark`. Pressed: 70%; disabled: 45% (`EditButtonStyle`'s values). Best built as a third `EditButtonStyle.Size` (`.medium`: 36, `.rowBold`, icon 16, gap 6, padding 12, hugging) rather than a new style.
- Symbols (unchanged from `SplitTakeGuidance`): Play `play.fill`, Redo `arrow.counterclockwise`, Keep it `checkmark`, Play all `play.square.stack`, Finish `film`, How Split take works `questionmark.circle`, Old words `exclamationmark.triangle.fill` (now `accent`, was `.yellow`).
- **Layout** (measured on width alone, record 0055's lesson): all buttons in one row, centred, 8 apart, when they fit the panel's inner width (358 on the XR); otherwise wrap, keeping Play beside Redo or Keep it and Finish under them. At the accessibility sizes, one per row at the panel's width (today's fallback).
- "How Split take works" alone (nothing recorded): a slim button on a `camBg` 90% face, centred, y 642 to 678, no panel round it.

Measured on the XR, Jakarta Bold 14:

| Button | Width |
|---|---|
| Play 1 to Play 9 | 87 |
| Redo 1 | 93 |
| Keep it | 95 |
| Play all | 96 |
| Finish | 88 |
| Finish with 1 sentence | 202 |
| Finish with 2 sentences | 209 |
| How Split take works | 194 |

| Panel | Rows | Height (was) | Top on the XR |
|---|---|---|---|
| Saved: message, Play N + Redo N, Finish with N | 12 + 20 + 8 + 36 + 8 + 36 + 12 | **132** (172) | 546 |
| Play all + Finish with N (no message) | 12 + 36 + 12; the row is 313 of 358 | **60** (140) | 618 |
| All saved: message, footnote, Play N + Play all + Finish (prominent) | 12 + 20 + 4 + 34 + 8 + 36 + 12; the row is 287 | **126** | 552 |
| Old words: title, note, Play N + Keep it, Finish with N | 12 + 20 + 4 + 40 + 8 + 36 + 8 + 36 + 12 | **176** (224) | 502 |

Three-digit counts at larger text: if "Finish with 584 sentences" no longer fits beside Play all, Finish wraps to its own row (the same rule).

### 5.6 Record and its neighbours (revision 3)

- **Ready**: 72 outside. An opaque `camBg` plate; on it a **2 pt ring** of `camControl` over `camBg`, drawn as the opaque #434343 inside the 72; a **3 pt gap** (`camBg`); a **62 pt disc** (86% of the outside) in `rec`, or `accent` for Record again. No white anywhere. A soft shadow under the plate (0, 1, blur 4, black 30%).
- **Recording and countdown**: the same 72 and the same 2 pt ring, but the plate is **`camBg` at 60%**, so the picture shows through; the symbol sits on it, centred.

| State | Plate | Inside the ring |
|---|---|---|
| Record, Resume | `camBg` | `rec` disc 62 |
| Record again (the shown sentence has a recording, record 0055) | `camBg` | `accent` disc 62 |
| Stop (Full take recording) | `camBg` 60% | `rec` square 28 x 28, radius 6 |
| Pause (Split take recording) | `camBg` 60% | two **white** bars 7 x 24, radius 2, 8 apart |
| Cancel (countdown) | `camBg` 60% | white `xmark` 26 |
| Disabled (storage, heat) | as its state | the whole button at 45% |

- Increase Contrast: the recording plate turns opaque `camBg` (the square is then 4.66 : 1, the bars 17.4).
- Build: a `RecordButtonStyle` (or a small view) drawing the plate, the ring and the disc or symbol, replacing `recordingMainButton`'s 72 pt `record.circle` / `stop.circle.fill` / `pause.circle.fill`. The plate's opacity and the symbol change with a 0.15 s cross-fade. The button's label stays the caption's word for VoiceOver ("Record", "Resume", "Record again", "Stop", "Pause", "Cancel").
- **Flip** (`arrow.triangle.2.circlepath`, the two curved arrows only, since revision 4; VoiceOver "Flip camera") and **Listen** (`speaker.wave.2.fill`, **icon only**): 44 discs, black 35%, white symbol at `.title2`, centred on Record vertically, **32 pt from Record's edge** on each side (portrait: Flip x 95 to 139, Listen x 275 to 319, y 780 to 824). Listen keeps its VoiceOver label "Listen", its hint "Plays this sentence in a model voice.", the Large Content Viewer, and its 35% while a clip records; while listening its face takes the tint, as today.
- **Full take**: Flip in the same place, nothing on the right.

### 5.7 The microphone button and its menu

- The button stays the **live meter** (`MicrophoneLevelIcon`: `mic` white, `mic.fill` green from the bottom by the level), 44, black 35%, before Record only. **Revision 3: it moves to the gear's old place**, the top row's right end (x 354, y 64 on the XR), and hides during the countdown and the take. The menu keeps its trailing edge on the button's (x 398).
- Tap: a **native pull-down menu** (`Menu` with a `Picker` inside, or `UIMenu` with single selection), title "Microphone", one row per microphone now available, the active one checked (the system's leading checkmark). Choosing applies it (record 0019's rule) and the menu closes itself.
- Only the built-in microphone: it checked, then a disabled row "Connect AirPods or a mic to see it here." (system secondary text, wraps to two lines). No microphone: one disabled row "No microphone right now".
- VoiceOver: "Microphone", value the microphone's name, hint "Chooses the microphone."

### 5.8 Camera settings, opened by More

The sheet the gear opened today, now presented by the More tile; nothing else opens it. System `Form`, medium and large detents, `.tint(Theme.accent)`. Rows: **Mirror output** (revision 4: it changes the saved video, not the preview), **Thumb scroll**, **Quality** (720p | 1080p); **SCRIPT**: Camera side (Auto | Left | Right), Pause on silence, its footer; **SPLIT TAKE** (Split take only, last): Tight cuts, its footer. Removed: Text size, Darkness, Speed, the Microphone section. Content ends at y 785 on Full take (fits the medium detent, top at about 412); at y 912 on Split take (scrolls about 50 pt at medium).

### 5.9 Dual (slice 11; placement only)

- The fifth tile, Full take only, only on a phone that can run two cameras. A tap closes any open tool and switches; Free shows the Pro sheet instead (slice 12).
- While on, before Record: the notice "Two cameras use about twice the space." above the slot (07).
- The face window in 07 (108 x 144 at x 16, y 132, radius 8, 1 pt white 35% edge) is a placeholder; slice 11 designs it.

### 5.10 Unchanged parts, for reference

Close: a 44 disc, black 35%, white symbol at `.title2`. The script box's outline and handle (5.4). The knob (`ThumbKnob`). The clock pill. The pager and dots. Notices (`.thinMaterial`, radius 12, `.footnote`).

---

## 6. States, screen by screen

Behaviour is `ux.md` 3.3 and 8; this is what the screen shows.

| Situation | Row and band | Microphone | Box outline and handle | Slot | Notes |
|---|---|---|---|---|---|
| Ready, no tool | shown | shown | shown | Full take: knob; Split take: panel or the lone pill | 01, 06, 11, 12, 13 |
| A tool open | shown, its tile open | shown | shown | the card (knob or panel hidden, not removed) | 03, 04, 05, 14 |
| Mic menu open | shown | menu over the screen | shown | as before | 09, 09b |
| Camera settings open (More) | behind the sheet, any tool closed | | | | 10, 10b |
| Countdown, recording | hidden, room kept (More with it) | hidden | hidden | Full take: knob at 50%; Split take: knob | 08, 15; Split take also hides Close, dims Flip and Listen to 35% |
| Split take saving | hidden, room kept | hidden | hidden | empty | Comes back with the saved panel |

Open tool is never remembered across visits or takes.

**Motion** (`ux.md` 10.5): card in: fade and rise 8 pt, 0.18 s ease-out (Reduce Motion: fade 0.15 s); switching tools: content cross-fade 0.12 s (instant); card out: fade 0.15 s, the knob or panel fades in; Record: row, band, microphone and the box's handle fade out 0.2 s. Record's plate, disc and symbol change with a 0.15 s cross-fade. Nothing slides sideways, bounces or loops.

---

## 7. Landscape (XR 896 x 414; the lens on the left in the drawings, mirrored the other way)

| Part | Frame | Notes |
|---|---|---|
| Script box | x 56, y 8; standard 205 x 154 (Full take), 203 x 154 (Split take) | The lens side's top corner; largest width 308 (stops 16 short of the slot); the handle at its inner bottom corner (the right one) |
| Split take: pencil, pager, dots | pencil at the box's inner side + 8, top-aligned; pager 8 under the box (44); dots 8 under it (12) | 17 shows a box resized to four lines (186) |
| Microphone | **x 616, y 8** (the gear's old place) | The far side of the script region, at its top, 8 pt left of the tool column |
| Slot: card or panel | 280 wide, x 380 to 660, bottom at y 385 | "Beside the row" as it is "above the row" in portrait |
| Tool column | x 668 to 744; tiles 76 x 56, 4 apart, centred top to bottom; band radius 8, 8 above and below | Size, Speed, Darkness, (Dual,) More top to bottom. Four tiles: band 252 tall (y 71); five: 312 (y 41) |
| Record column | x 752 to 840, centre 796 | Close at y 8; **Listen (icon only, Split take) 44 at y 84**; **Record centred at y 196** (160 to 232); caption 238 to 256; **Flip 44 at y 264**. Listen and Flip are each 32 pt from Record's edge; Full take keeps Flip at 264 with nothing above Record |

No knob in landscape (TEL-14). The tool column keeps its place, hidden, during the take. No status bar (iOS hides it in landscape on notched iPhones). The usable height (8 to 385) holds the record column with 77 pt to spare.

---

## 8. The vertical budget, small phones and large text

Revision 3 moves nothing vertically (Record is still 72 outside, the row 56, the top row 44; the microphone takes the gear's place), so the numbers below stand.

**XR, Split take between clips** (script region = the slot's top minus 140; the box gives 72 of it to the pager and dots; lines = floor((box - 58) / 32)):

| State | Slot top | Region | Largest box | Lines at 32 |
|---|---|---|---|---|
| Nothing recorded, Play all + Finish, listening, a card | 566 (the knob's touch area) | 426 | 354 | 9 |
| All saved (126) | 552 | 412 | 340 | 8 |
| Saved (132) | 546 | 406 | 334 | 8 |
| Old words (176) | 502 | 362 | 290 | 7 |
| Never shown: old words and a card stacked | 414 | 274 | 202 | 4 |

The standard box (154, three lines) fits every state, with 136 pt to spare in the old-words state; at the largest text size (48 pt, three lines = 202) every real state still holds three lines. While a clip records and on Full take the region is 426 (the knob's touch area still starts at 566).

**Rule (`ux.md` 7.6):** the panel or the card never pushes the box below the standard box (three lines at the current size, plus Split take's pager and dots). Past that height the panel or card keeps the cap and its content scrolls inside it, with the system scroll indicator and a 24 pt fade at its bottom edge (`camBg` 0% to 90%) so the cut reads as "more below".

**iPhone SE (375 x 667, 20 pt status bar, no home indicator), drawn in 18:** top row y 36 (Close x 16, microphone x 315); region from 104; box 229 x 154 at x 130 (229 = two thirds of the 343 pt region); pager 266, dots 318 to 330; slot content ends at 475 (the knob, when shown, drawn 371 to 475, touch 363 to 483); band from 487; row 495 to 551 (four tiles of 85.75); Record 563 to 635 (centre 599, x 151.5); Flip x 75.5 and Listen x 255.5, both 44 at y 577; caption 641 to 659, **8 pt above the screen's edge**. The panel's bottom is 475 and its top may not rise above 338, so **the cap is 137 pt**: the old-words panel (176) scrolls by 39 (4 pt more than revision 1, the cost of the two gaps). Every other panel (60 to 132) and the card (76) fit without scrolling. Full take on the SE keeps a 251 pt region (six lines at 32).

---

## 9. Accessibility

### 9.1 Contrast, worst case (Darkness 0 on a pure white picture)

Computed with the WCAG 2.x formula on the composited colours (band = #3C3C3C, card or panel = #313131, open tile face = #5F5F5F, `camControl` in a card = #565656, Record's ring = #434343). The recording rows are composited over the picture, since the band is hidden then.

| Pair | Ratio | Needs | |
|---|---|---|---|
| White tile label and icon on the band | **10.97** | 4.5 | pass |
| `camText2` on the band (not used; for the record) | 7.56 | 4.5 | pass |
| `camText3` on the band (unavailable Dual, disabled) | 3.61 | none (disabled) | |
| White label on the open tile | **6.35** | 4.5 | pass |
| `accent` icon on the open tile | **3.42** | 3 (graphic) | pass |
| `accent` icon and on dot on the band | **5.92** | 3 | pass |
| `accentInk` on `accent` (PRO, prominent Finish) | **8.54** | 4.5 | pass |
| `accentInk` on `accentDark` (prominent Finish pressed) | 5.88 | 4.5 | pass |
| White on the card or panel | **13.03** | 4.5 | pass |
| `camText2` on the card (values, glyphs) | **8.76** | 4.5 | pass |
| White on `camControl` in the panel (Play, Redo, Keep it) | **7.34** | 4.5 | pass |
| `accent` title on the panel (Old words) | 7.03 | 4.5 | pass |
| `accent` slider fill, white knob on the card | 7.03, 13.03 | 3 | pass |
| **`rec` disc on Record's opaque plate** | **4.66** | 3 | pass, on any picture: the plate is opaque |
| **`accent` disc (Record again) on the plate** | **9.39** | 3 | pass |
| Record's 2 pt ring on the band (Darkness 0 / 60% / dim room) | 1.11 / 1.55 / 1.79 | none: a finish; the plate and disc carry the button | |
| Record's ring over the picture while recording (white wall Darkness 0 / Darkness 60%) | 9.86 / 1.72 | none: the symbol carries the button | |
| **Stop square on the 60% plate, white wall at Darkness 60% (default)** | **3.12** | 3 | pass (50% would be 2.78) |
| Stop square on the 60% plate, dim room (Darkness 0 / 60%) | 4.41 / 4.86 | 3 | pass |
| Stop square on the 60% plate, white wall at Darkness 0 | 1.22 | 3 | **fails**: Increase Contrast makes the plate opaque (4.66) |
| **White Pause bars and xmark on the 60% plate**, white wall (Darkness 0 / 60%) | 4.57 / **11.65** | 3 | pass |
| Rail white 20% on the card | 1.89 | decorative; the knob and fill carry the control | |
| **Default tick** (white) on the card; its `camBg` edge on the `accent` fill | **13.03**; **9.39** | 3 | pass |
| The box's outline and handle on a white picture | white on white, as today | | unchanged (record 0025) |

Increase Contrast: band, card, panel and Record's recording plate to 100% `camBg`; `accent` takes its high-contrast value (#FFC766) from the asset.

### 9.2 Touch targets

| Control | Drawn | To the touch |
|---|---|---|
| Tile, More included | 95.5 or 76.4 x 56 (landscape 76 x 56) | the whole tile |
| Slider | 2 pt rail, 18 pt knob | 44 tall, the rail's width |
| The box's handle (today's) | 28 | 44 x 44, reaching 8 pt past the box's inner and bottom edges; meets the pager at 294, no overlap |
| Slim buttons | 36 tall | 44 tall; rows 8 apart |
| Close, microphone, pencil | 44 | 44; the microphone 8 pt clear of the tool column in landscape |
| **Flip, Listen** | 44 | 44, 32 pt clear of Record on each side |
| Pager arrows | 30 | 44 |
| Knob | 72 x 104 | 88 x 120 (ends 12 above the row) |
| Record | 72 | 72 |

The card's bottom is 12 above the band and 20 above the row, so the slider's 44 pt touch band never reaches a tile; the knob's touch area ends 12 above the tiles.

### 9.3 VoiceOver, Dynamic Type, motion

As `ux.md` 10.3 to 10.5: tiles are buttons labelled by their visible word with the value in words and the Selected trait while open; opening a tool moves focus to its slider, closing it returns focus to the tile; hidden items during the take (the row with More, the microphone, the box's handle) leave the accessibility tree; More is a button labelled "More" with the hint "Opens the camera settings."; the card's slider is one adjustable element named by the card, its value followed by ", the default" when it sits there and its hint naming the default ("The default is 32 points."; revision 4, since Reset is gone); Listen is labelled "Listen" though it shows only its icon. Dynamic Type caps: tile labels at xLarge with the Large Content Viewer; the card, panel and buttons grow to AX5 within section 8's cap.

---

## 10. Open questions for the CTO

1. **One red or two?** Record's disc and the Stop square are `rec` (#E1573A, the prototype's); the clock pill is still system red (#FF453A), and they show together during a take (08, 15). Recommend moving the clock pill to `rec` in the same round, so the camera has one red.
2. **The Stop square on a very bright picture.** At the default Darkness it passes (3.12 on a white wall); at Darkness 0 over a white wall it is 1.22, and only Increase Contrast fixes that. If the founder wants it to hold everywhere, the plate goes to 70% (3.50 at default) or opaque (4.66), at the cost of the see-through look he asked for.
3. **The ring reads faintly over the band** (1.11 to 1.79 : 1), as a dark ring on a dark band must. If it should show more, a lighter grey (white 30% over `camBg`, #5F5F5F) roughly doubles it, but it is then a grey ring rather than a dark one.
4. **The saffron Pause is gone.** Revision 2 showed a saffron Pause while a clip replaced a recording (record 0055); the bars are now always white and the cue lives on Record again only. If the cue matters during the clip, saffron bars on the plate are 6.29 : 1 at the default Darkness (2.46 at Darkness 0).
5. **Full take's Flip** sits 32 pt left of Record with the right side empty, matching Split take. If the founder finds it lopsided, the alternative is to centre the pair (Flip and Record) on Full take, at the cost of Record not being centred.
6. **The XR's caption ends at the safe area line** (no bottom padding, 20 pt above the home indicator). Worth a look on the XR in the build round; if it feels low, the knob can move up 4 pt to give it back.
