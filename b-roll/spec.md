B-Roll slice spec for engineers (slice 14): six screens (Placed filling the empty area, Placed with no empty area, the page with a Full and a Placed block, adding, couldn't add, empty) and the new parts (the Layout row with its Full | Placed control and glyphs, the Placed glyph on a block, Size, Fill the empty area, the Frame line, the hatched adding block, the adding and failure rows, the selection box and the dashed empty area on the preview), drawn in pen.dev at the Edit page's round 5 scale, with every new contrast pair.

# B-Roll - spec for engineers (slice 14)

Related: [[brief]] (`design/b-roll/brief.md`), [[ux]] (`design/b-roll/ux.md`: behaviour, states, VoiceOver and every word), [[cto-review]] (`design/b-roll/cto-review.md`), the Edit page's [[spec]] (`design/edit-page/spec.md`, round 5: tokens, the component scale, the page geometry, the track; everything there stands).

**How the files split the work.** `ux.md` owns behaviour and words; the Edit page's `spec.md` owns the page, the track and the scale; this file adds only what the B-Roll slice draws new, with sizes, tokens and states. Where a value is not given here, the Edit page's spec holds.

## Files

| What | Path |
|---|---|
| Design file (pen.dev CLI, headless, built from an empty file by the scripts; no other `.pen` was opened in pen, copied or written) | `design/b-roll/b-roll.pen` |
| The scripts that build it and export the PNGs (`sh scripts/make.sh`) | `design/b-roll/scripts/` |
| Contrast check for every pair below (`python3 scripts/contrast.py`) | `design/b-roll/scripts/contrast.py` |
| Stand-in pictures: the speaker (`camera-front.png`), the coffee photo, the latte photo, the shop photo, the filmstrip crops (copied from `design/edit-page/images/`) | `design/b-roll/images/` |
| 00. Board: the six screens, then the Layout row (both states, 1x and 3x, the glyphs), the b-roll lane (blocks at each width, the selected Placed block, the adding block), the preview (the selection box, the dashed empty area mid-drag, the dash detail) and the rows (adding, downloading, the three failures, no free stretch). 2844 x 2576 pt | `exports/00-board.png` |
| 12a. Placed, filling the empty area (1:1, the video at the right edge) | `exports/12a-placed-fill.png` |
| 12b. Placed, no empty area (Frame: Original), the box top right at 50% | `exports/12b-placed-no-empty-area.png` |
| 12c. The page with no pane: the split as exported, a Full and a Placed block on the lane | `exports/12c-page-full-and-placed.png` |
| 12d. Adding a video: the hatched block, the adding row at 40%, Add and ✓ dimmed | `exports/12d-adding.png` |
| 12e. Couldn't add: the iCloud failure row with Try again, no block on the lane | `exports/12e-couldnt-add.png` |
| 12f. Empty: the sentence and the saffron Add from Photos, the reserved empty lane | `exports/12f-empty.png` |

### How to read the mockups

- 414 x 896 pt (iPhone XR), PNG at 2x. Plus Jakarta Sans and Bricolage Grotesque; Inter for SF Pro on the status bar; lucide for SF Symbols (the mapping is in "For the build").
- The story (`ux.md` 3): Take 4, portrait, 1:10 kept, captions on. **B-roll 1** the coffee photo, Full, 0:12 to 0:17. **B-roll 2** the latte photo, 0:20 to 0:25, Placed. **B-roll 3** (12d) a 10 s video from the shop, added at 0:52. Frame **1:1 with the video at the right edge** (black left over: 131.25 of 300, 43.75%), except 12b and 12f (Original).
- Caption times are the Edit page's own up to 0:45.6 (its 07 and 01a tracks); the seven lines after that are stand-ins. The track is drawn at the default 32 pt a second.

---

## Tokens

**No new token, no new colour.** Every part below uses the Edit page's dark tokens: `black` page, `camBg` pane, `camControl` faces and blocks, `camLine` hairlines and tracks, `camText` / `camText2` / `camText3`, `accent` and `accentInk`. One surface is new in combination, not in value:

| Surface | Value | Where |
|---|---|---|
| The open row's face | `camControl` over `camBg` = #434343 | As approved in 07 |
| A control on the open row | `camControl` over #434343 = #656565 | The Layout control's track, the stepper halves, Fill the empty area. **`camText2` fails on it (4.37 : 1)**, so every word and glyph on it is `camText` (5.83 : 1), see "Contrast" |

Radius: 4 on everything 24 pt or taller (rows, buttons, the segmented track, stepper halves), 3 on marks (blocks, the hatched block, the chosen segment), 0 on pictures (thumbnails, the b-roll on the preview, its selection box), round on knobs.

---

## The screens

Pane-open geometry is the Edit page's: status bar 0 to 44, "Take 4" 44 to 88, stage **92 to 392**, playback row **396 to 432**, track **432 to 534** (102: captions folded to a 6 pt bar, the b-roll lane full, the filmstrip), body **534 to 814** (280), pane bar 814 to 862, home area to 896. Body y values below are from the body's top (534).

### 12a Placed, filling the empty area

| Part | Spec |
|---|---|
| Stage | The 1:1 output frame **300 x 300 at (57, 92)**, its 1 pt `camText3` outline. The take at Fit, 168.75 x 300, at the frame's right edge (x 188.25). **B-roll 2 fills the usable empty area: 131.25 x 300 at the frame's left**, the latte photo cropped to fill (aspect-fill). Captions are drawn over both (layer order take, frame, b-roll, captions), centred on the output frame as the export lays them. The **selection box** round the item (below) |
| Playback | "0:22 / 1:10" |
| Track | B-roll 1 (Full) from x -112, 46 pt in view: thumbnail and number at the visible edge. **B-roll 2 (Placed) selected** from x 144, 158 wide: thumbnail, "2", the Placed glyph; the white ring and saffron handles |
| Body | Scrolled 106 so the whole open row shows: **B-roll 2's open row from 2 to 278 (276 tall)**. Add from Photos and B-roll 1's row are above, the gesture line below (both scroll) |
| Open row | Header ("0:20 to 0:25 · 5 sec · Photo · Placed"); **Layout: Placed** chosen; the Placed line (2 lines); **Size 100%** with (+) at its limit (`camText3`); **Fill the empty area disabled** (it already fills it); Starts 0:20.0; Length 5.0 s |

### 12b Placed, no empty area

| Part | Spec |
|---|---|
| Stage | Frame Original: the take 168.75 x 300 centred (x 122.625), no outline. **B-roll 2 as a box in the latte photo's own shape** (1080 x 721), **Size 50%: 84.375 x 56.33**, top right, inset 4% of the frame's shorter side (6.75): at **(200.25, 98.75)** on the screen. The selection box round it |
| Track | As 12a |
| Body | Scrolled 106: the open row from 2; it is **294 tall**, taller than the 280 body, so Length is cut at the bar and scrolls into view (the body cannot show the whole row; it shows its top) |
| Open row | Layout: Placed; the Placed line; **Size 50%**, both buttons on; **the Frame line in Fill's place** (3 lines on the XR); Starts; Length |

### 12c The page with a Full and a Placed block

| Part | Spec |
|---|---|
| Top bar | Back, "Take 4", the Export pill |
| Stage (92 to 560, 468 with two lanes) | The 1:1 frame **374 x 374 at (20, 139)**, centred, its 1 pt `camText3` outline (Frame is not Original). The take 210.375 x 374 at x 183.625; **the latte photo fills 163.625 x 374 at the left**. Captions over both (17 pt at this size). **No selection box**: with the pane closed the preview is the export |
| Playback | 564 to 600, "0:22 / 1:10" |
| Track (600 to 720) | The captions lane (the playing line saffron) and the b-roll lane at full height: **B-roll 1 Full** (thumbnail, number, no mark), **B-roll 2 Placed** (thumbnail, number, the glyph), neither selected |
| Summary, strip | As 01a. **Frame and B-Roll show applied** (accent icon and the 6 pt dot), with Trim and Captions |

### 12d Adding a video

| Part | Spec |
|---|---|
| Stage | The take at 0:52 in the 1:1 frame (black left). **Nothing new on the picture**: an item being added is not drawn |
| Track | B-roll 1 and 2 are off screen to the left. **B-roll 3 as the hatched block** from the playhead (x 208), 10 s (318 pt), running off the right edge |
| Body (not scrolled) | **Add from Photos disabled** at 12; B-roll 1's row at 56; B-roll 2's row at 108 (its detail ends "· Placed"); **B-roll 3's adding row at 160**: the shop video's thumbnail with badge 3, "B-roll 3", "Adding… 40%", **x** in the trash's place, the **2 pt progress bar at 40%**; the gesture line at 216; the sound line at 236 |
| Pane bar | **✓ disabled** (`camText3`); ✕ stays |

### 12e Couldn't add

| Part | Spec |
|---|---|
| Stage, track | As 12d, **no block for the failed item** (it left the lane at once) |
| Body | **Add from Photos enabled**; rows 1 and 2; **the failure row at 160 (95 tall)**: the warning tile, "This video is in iCloud and couldn't be downloaded. Check your connection and try again." (3 lines), **Try again**, x (Dismiss); the gesture line at 263; the sound line scrolls below |
| Pane bar | **✓ enabled**: the failed row is not part of the draft |

### 12f Empty

| Part | Spec |
|---|---|
| Stage | Frame Original (a first visit applies nothing), 0:20 |
| Track | The captions bar, **the b-roll lane reserved and empty** (24 pt of black), the filmstrip |
| Body | At 12: "Show a photo or video over your take for a few seconds. Your voice keeps playing." Jakarta Medium 14, line height 1.35, `camText`, 382 wide (2 lines). 12 below it: **Add from Photos as the primary**: 382 x 36, `accent` face, `image-plus` 16 and SemiBold 14 in `accentInk`. Nothing else |
| Pane bar | ✓ enabled (it simply closes) |

---

## The new parts

### 1. The Layout row and its control (decision 1)

| Part | Spec |
|---|---|
| Place | The first row under the open row's header (the hairline at 48), 7 below the hairline |
| Label row | 30 high, full width inside the row's 12 pt padding: "Layout" Jakarta SemiBold 13 `camText` at the left, the control at the right (its right edge 12 in from the row's, aligned with the steppers) |
| Control | **166 x 30**, `camControl` track (on the row: #656565), radius 4, inset 2, gap 2: two halves of 80 x 26. Each half: the glyph **14** and the word, gap 5, centred |
| Chosen half | White face, radius 3; glyph and word **#1A1A1A**, word Jakarta **Bold 13** (17.40 : 1) |
| Other half | No face; glyph and word **`camText`**, word Jakarta **SemiBold 13** (5.83 : 1). Not `camText2` (4.37 on this doubled face, fails) |
| Line under it | 4 below the control: "Covers the whole frame." (Full) or "Sits in part of the frame. Drag or tap the preview to move it, pinch to resize it." (Placed), Jakarta Medium 12, line height 1.3, `camText2` (6.94 : 1 on the row), full width; Placed's is 2 lines on the XR |
| Touch | Each half 44 tall (the control is drawn 30 and touched 44, as the Edit page's segmented) |
| Motion | The white face slides between the halves in 0.2 s; a cut with Reduce Motion (as `PaneSegmented`) |

### 2. The two glyphs

Drawn on a 24 grid, scaled to 14 (the control) or 12 (a track block); in code **SF Symbols `rectangle.fill` (Full) and `pip.fill` (Placed)**, which have this shape.

| Glyph | On the 24 grid |
|---|---|
| Full | A filled frame 21 x 15 at (1.5, 4.5), radius 2.5 |
| Placed | The same frame as a 2 pt stroke inside it, plus a filled box 8.5 x 6 at (10.5, 10), radius 1, in the lower right |

The same Placed glyph marks the control's half and a Placed block on the track, so the track says what the control set.

### 3. The open row (Full, Placed, Placed with no empty area)

A vertical stack on the row's `camControl` face (radius 4, 382 wide): the 48 pt header with its hairline (49), then the settings with padding 7 (top), 12 (sides), 8 (bottom) and a gap of 8 (4 between the control and its line).

| Element | Height | Full | Placed | Placed, no empty area |
|---|---|---|---|---|
| Header + hairline | 49 | yes | yes ("· Placed" in the detail) | yes |
| Layout control | 30 | Full chosen | Placed chosen | Placed chosen |
| Its line | 16 / 32 | 1 line | 2 lines | 2 lines |
| Size | 28 | | yes | yes |
| Fill the empty area | 30 | | yes | |
| The Frame line | 48 | | | yes (3 lines on the XR) |
| Starts | 28 | yes | yes | yes |
| Length | 28 | yes | yes | yes |
| **Row height on the XR** | | **186** | **276** | **294** |

When the row opens or grows, the body scrolls the least amount that shows the whole row (`ux.md` decision 1); a row taller than the body (294 in 280) is shown from its top.

### 4. Size (the pinch's alternative)

The Edit page's **compact stepper**, **120 wide** (halves 32 x 28, the value 56 wide, Jakarta SemiBold 14 `camText`, tabular), on a 28 pt label row "Size", right-aligned. Steps of 10%; 100% is the largest the item can be in its shape inside the frame; the smallest is where its shorter side reaches a quarter of the frame's shorter side (the last step stops there: **38%** for the latte photo in Original, as drawn on the board). At a limit the glyph is `camText3` and the half still answers (as built in `PaneStepper`). Halves 44 x 44 to the touch, hold to repeat.

| State | (-) | (+) |
|---|---|---|
| 100% (12a) | `camText` | `camText3` |
| 50% (12b) | `camText` | `camText` |
| Smallest (38% on the board) | `camText3` | `camText` |

### 5. Fill the empty area (the snap's alternative)

The **small button**: 30 high, padding 10, gap 5, radius 4, `camControl` face (#656565 on the row), **`square-dashed` 14** (SF `rectangle.dashed`) and "Fill the empty area" Jakarta SemiBold 13, packed left on its own 30 pt row (about 165 wide), 44 tall to the touch.

| State | Glyph and word | When |
|---|---|---|
| Enabled | `camText` (5.83 : 1) | A usable empty area exists and the item does not fill it |
| Disabled | `camText3` (inactive), face kept | The item already fills it (12a); VoiceOver hint "It already fills the empty area." |
| Hidden | | No usable empty area: the Frame line takes its row (12b) |

The dashed glyph ties the button to the dashed outline the preview shows while a finger is down.

### 6. The Frame line

"To keep your video uncovered, make an empty area in Frame: pick a shape that leaves black, then move your video to one edge." Jakarta Medium 12, line height 1.3, `camText2` (6.94 : 1 on the row), full width (358). **Three lines on the XR**, the last holding "edge." alone. Static text, read after Size.

### 7. The Placed glyph on a block (decision 3)

The block itself is unchanged (22 tall in its 24 pt lane, `camControl`, radius 3). Content keeps to the visible leading edge, as built: the 20 x 18 thumbnail 2 in (y 2), the number Jakarta Bold 12 `camText` 4 after it (y 3), and on a Placed block **the glyph 12, `camText`, 4 after the number, y 5**. Full blocks carry no mark.

| Block width | Full | Placed |
|---|---|---|
| 60 pt and wider | thumbnail, number | thumbnail, number, glyph |
| 40 to 60 | thumbnail, number | number (4 in), glyph |
| 24 to 40 | number (4 in) | glyph (4 in) |
| under 24 | nothing | nothing |

Selected (B-Roll open): the approved white ring (2 pt, 3 out at the sides, 2 above and below, radius 4) and saffron handles 14 x 26 with a 2 x 12 `accentInk` grip; the content inside is unchanged. Thin bars in other panes show no layout. The board draws every width at 2x.

### 8. The adding block (decision 5)

| Part | Spec |
|---|---|
| Shape | The block's place and size (22 tall, from start + 1 to end - 1), radius 3, `black` fill, clipped |
| Stripes | `camControl` lines at 45 degrees (rising to the right), 2.5 wide, every 6 pt |
| Edge | 1 pt `camText3` inside the edge (4.43 : 1 on black) |
| Content | None: no thumbnail, no number |
| Length | The item's; while a video downloads and its length is unknown, 4 s or the free stretch if shorter |
| Touch | None: it cannot be selected or moved, and neighbours stop at it |
| On finish | The hatch gives way to the block's content in place (a cut, or a 0.2 s cross-fade; a cut with Reduce Motion) |

In SwiftUI: a `Canvas` (or a `Path` of parallel lines) clipped by a `RoundedRectangle(cornerRadius: Theme.radiusMark)` and stroked with a 1 pt `camText3` border.

### 9. The adding row (decision 5)

A plain 48 pt row (no face) in its place in time order.

| Part | Spec |
|---|---|
| Thumbnail slot (8, 8), 32 x 32 | The file's thumbnail with the number badge once the file is here (12d). **While it downloads: the placeholder tile**: 32 x 32 `camControl` (#434343 on `camBg`), radius 0, `photo.on.rectangle` 16 `camText` centred, no badge |
| Name (50, 7) | "B-roll 3", Jakarta SemiBold 14 `camText` |
| Detail (50, 26) | "Adding… 40%" or "Downloading from iCloud… 40%" (`…` is one character), Jakarta Medium 12 `camText2` (11.17 : 1) |
| Trailing (354, 16) | **x** (`xmark`) 16 `camText2` in the trash's place, 44 x 44 to the touch, "Stop adding B-roll 3" |
| Progress bar | **2 pt at y 44, from x 8 to 374** (366 wide) of the row: the `camLine` track, the `accent` fill (5.68 : 1 against the track, 9.39 against `camBg`), radius 1; it grows left to right with the copy's progress |
| Meanwhile | Add from Photos disabled, ✓ disabled, everything else editable. A photo shows this row only if it takes longer than 0.5 s |

### 10. The failure row (decision 5)

**No face** (on this pane a `camControl` face means the selected, open row; a failure dressed the same would read as selected).

| Part | Spec |
|---|---|
| Thumbnail slot (8, 8) | The **warning tile**: 32 x 32 `camControl`, `exclamationmark.triangle` 16 `camText` (9.89 : 1) centred, no badge |
| Message (50, 8) | Jakarta SemiBold 13, line height 1.3, `camText` (17.40 : 1), 292 wide, wraps (3 lines for the iCloud and free-space messages, 1 for "Couldn't add this video. Try another one.") |
| Try again | Only for the iCloud and free-space cases: the **text button**, "Try again" Jakarta SemiBold 13 `accent` (9.39 : 1), 30 drawn, 2 under the message at x 50, 44 tall to the touch |
| Trailing (354, 16) | x 16 `camText2`, "Dismiss", 44 x 44 |
| Height | The larger of 48 and: 8 + the message + 32 + 4 with Try again, or 8 + the message + 10 without. **95** for the iCloud and free-space messages, **48** for a one-line message |
| Lane | No block; ✓ enabled; the row goes when dismissed, on the next add or when the pane closes |

### 11. The selection box on the preview (decision 4)

Shown round the selected Placed item while the B-Roll pane is open and the item is in view; never with the pane closed.

| Part | Spec |
|---|---|
| Box | 1.5 pt white **inside** the item's edge |
| Black edge | 1 pt black **outside** the item's edge (white against it 21 : 1, so the box holds on light pictures) |
| Knobs | Four 8 pt white circles with a 1 pt black edge outside, centred on the corners of the white line; inert (the whole preview takes the touch) |
| Over the frame outline | Drawn above it (layer order: take, frame, b-roll, captions, the frame outline, the selection box) |

In SwiftUI: the box is an overlay on the item's rectangle in stage coordinates, `strokeBorder(.white, lineWidth: 1.5)` inside a `strokeBorder(.black, lineWidth: 1)` rectangle grown by 1; hidden from VoiceOver (the item's own element carries the actions, `ux.md` 5).

### 12. The dashed empty-area outline (decision 4)

| Part | Spec |
|---|---|
| When | Only while a finger is down on the preview (drag or pinch) and a usable empty area exists; gone on release |
| Shape | The usable empty area's rectangle (12a: 131.25 x 300 at the frame's left), stroked 0.5 inside its edge |
| Stroke | **1 pt `camText3`** (4.43 : 1 on black), **dash 4, gap 3**, butt caps, the pattern restarting at each corner |
| Layer | Over the b-roll, under the captions and the selection box; Frame's thirds are not drawn here |

In SwiftUI: `Rectangle().inset(by: 0.5).stroke(Theme.camText3, style: StrokeStyle(lineWidth: 1, dash: [4, 3]))`.

### 13. Add from Photos and ✓, their states

| State | Spec |
|---|---|
| Normal | Button 382 x 36, `camControl`, `image-plus` 16 + SemiBold 14 `camText` (as approved) |
| Primary (empty pane, 12f) | `accent` face, `accentInk` glyph and word (8.54 : 1) |
| Disabled (adding, 12d; no free stretch) | Face kept, glyph and word `camText3`; VoiceOver "dimmed" with its hint |
| No free stretch (no screen; on the board) | The disabled button, then 8 below it "There's no free stretch of 1 second left. Shorten or remove a b-roll first." Jakarta Medium 12, line height 1.35, `camText2`, 382 wide (2 lines), read as the button's hint |
| ✓ while adding | `checkmark` 22 `camText3`, disabled; ✕ stays enabled |

---

## States at a glance

| State | Add from Photos | Lane | Row | ✓ |
|---|---|---|---|---|
| Empty (12f) | Primary | Reserved, empty | None | Enabled |
| Items, none selected | Normal | Blocks | Closed rows | Enabled |
| Item selected, Full | Normal | Ring and handles | Open, 186 | Enabled |
| Item selected, Placed (12a) | Normal | Ring, handles, glyph | Open, 276 | Enabled |
| Placed, no empty area (12b) | Normal | As above | Open, 294, the Frame line | Enabled |
| Adding (12d) | Disabled | Hatched block | Adding row | Disabled |
| Downloading | Disabled | Hatched, 4 s until known | Adding row, placeholder tile | Disabled |
| Couldn't add (12e) | Normal | No block | Failure row | Enabled |
| No free stretch | Disabled + its line | Blocks | Rows | Enabled |

---

## Responsive behaviour

- **Other phones**: the Edit page's stage rule holds (33.5% of the height or what leaves the body 240, whichever is smaller). On the SE (body 240) a Full open row (186) fits under Add; a Placed row (276 or 294) is taller than the body and shows from its top, the rest scrolls. On the 13 and 14 (242) the same. On the Pro Max (289) a Placed row with Fill fits whole.
- **Wider phones**: the open row, Add and the rows follow the width (16 gutters); the Layout control keeps 166 and stays right-aligned; the steppers keep their size.
- **Landscape takes**: the picture is 374 x 210 with a pane; the empty-area and box rules are the same in that frame.
- **Dynamic Type**: the label rows stack at accessibility sizes (the label above its control), the Layout control grows with its words and goes full width when it no longer fits beside "Layout", Fill goes full width, the lines and the failure message wrap; the body scrolls. Block numbers stay 12 pt; the glyph on a block stays 12.
- **Reduce Motion**: the segmented face, the tap's glide, Fill and the return after a released snap are cuts; drag and pinch follow the finger.

---

## Contrast (WCAG 2.x, computed by `scripts/contrast.py`)

Text needs 4.5 : 1 (all text here is 12 to 14 pt), glyphs and the parts of a control 3 : 1; disabled controls are exempt (WCAG 1.4.3 and 1.4.11, inactive components).

| Pair | Ratio | Needs |
|---|---|---|
| Placed glyph on a block: `camText` on #2E2E2E | 13.58 | 3 |
| Block number: `camText` on #2E2E2E (unchanged) | 13.58 | 4.5 |
| Layout control, chosen word and glyph: #1A1A1A on white | 17.40 | 4.5 |
| Layout control, other word and glyph: `camText` on #656565 | 5.83 | 4.5 |
| (Rejected) `camText2` on #656565 | 4.37 | 4.5, fails |
| Chosen white face against the #656565 track | 5.83 | 3 |
| Labels Layout, Size, Starts, Length and the Size value: `camText` on the row #434343 | 9.89 | 4.5 |
| The Layout line, the Frame line, the header detail: `camText2` on #434343 | 6.94 | 4.5 |
| Stepper glyph: `camText` on a half #656565 | 5.83 | 3 |
| Fill the empty area, enabled: `camText` on #656565 | 5.83 | 4.5 |
| Adding / Downloading line: `camText2` on `camBg` | 11.17 | 4.5 |
| x (stop adding, dismiss): `camText2` on `camBg` | 11.17 | 3 |
| Progress fill: `accent` against its `camLine` track (#3F3F3F) | 5.68 | 3 |
| Progress fill: `accent` on `camBg` | 9.39 | 3 |
| Failure message: `camText` on `camBg` | 17.40 | 4.5 |
| Try again: `accent` on `camBg` | 9.39 | 4.5 |
| Warning and placeholder glyphs: `camText` on a tile #434343 | 9.89 | 3 |
| Hatched block edge: `camText3` on black | 4.43 | 3 |
| Selection box: white against its black edge | 21.00 | 3 |
| Dashed empty-area outline: `camText3` on black | 4.43 | 3 |
| Add from Photos, primary: `accentInk` on `accent` | 8.54 | 4.5 |
| Primary face against `camBg` | 9.39 | 3 |
| The empty sentence: `camText` on `camBg` | 17.40 | 4.5 |
| The no free stretch line: `camText2` on `camBg` | 11.17 | 4.5 |
| Exempt (inactive): Size at a limit and Fill disabled `camText3` on #656565 2.51; Add disabled `camText3` on #434343 3.43; ✓ while adding `camText3` on `camBg` 4.47 | | |
| Decoration (the edge or the fill carries the meaning): the stripes `camControl` on black 1.55; the progress track `camLine` on `camBg` 1.65 | | |

---

## For the build

- **Reuse**: `PaneSegmented` for the Layout control, extended with an optional glyph per option and the other half's colour set to `camText` when it sits on a row face; `PaneStepper` for Size (its labels "Smaller" / "Larger"); the Edit page's row, button and pane bar. No new token in `Theme`.
- **SF Symbols**: `rectangle.fill` (Full), `pip.fill` (Placed, the control and the block), `rectangle.dashed` (Fill the empty area), `photo.on.rectangle` (the placeholder tile), `exclamationmark.triangle` (the warning tile), `xmark` (stop adding, dismiss), `photo.badge.plus` (Add from Photos).
- **The track block**: the b-roll lane is new in this slice (`TrackUIView+Lanes` draws only the caption lane today); draw the glyph with the number from the width table above, and add "placed" to the block's VoiceOver label (`ux.md` 5).
- **Stage layers** while B-Roll is open: take, black, b-roll, captions, frame outline, then the selection box and, while a finger is down, the dashed area under the captions. In the Frame pane no b-roll is drawn (the CTO's call).

---

## Where the screens differ from ux.md

| Topic | ux.md | Drawn | Why |
|---|---|---|---|
| Playhead in 12a, 12b, 12c | 0:21 | **0:22** | At 0:21 the playhead lies on block 2's number and glyph, the very thing these screens show; at 0:22 it is still inside B-roll 2 and the same caption line |
| Caption on the stage at 0:22 | "on a quiet street" (sketch) | "every bean by hand." | The Edit page's track plays that line from 0:19.6 to 0:23.4; the wireframe's words were placeholders |
| The Frame line | 2 lines on the phone | **3 lines** at the row's 358 pt ("edge." alone on the third) | Measured at Jakarta Medium 12. The Placed row with it is 294 tall, over the 280 body, so 12b shows the row from its top with Length cut at the bar (it scrolls). See open question 1 |
| Placed row height | About 272 | 276 (with Fill) | The scale's rhythm (7, 4 and 8 gaps, 2 lines of 16) |
| The other half of the Layout control | The segmented's `camText2` (spec) | `camText` | `camText2` is 4.37 : 1 on a control sitting on the row's face; `camText` is 5.83 |
| The failure row | Drawn inside a box in the wireframe | No face | A face means the selected, open row on this pane |
| Fill the empty area's glyph | Not named (the sketch had ⤢) | `square-dashed` / SF `rectangle.dashed` | ⤢ is the full screen glyph on the playback row; the dashed square matches the dashed area on the preview |
| The knobs of the selection box | The box gets a black edge | The knobs get it too | So the knobs also hold on light pictures |
| The latte box in 12b | "4:3" | The photo's own 1080 x 721 (about 3:2), 84.375 x 56.33 | Decision 2: the picture's own shape |
| Adding row's bar | "Along the row's foot" | y 44, x 8 to 374 | Aligned with the thumbnail's left edge and the trailing glyph's right edge |

Nothing in `ux.md`'s list was left undrawn: the six screens and both board components are drawn, and no free stretch, downloading and the other two failure messages are on the board.

## Open questions

1. **For the ux-designer: the Frame line runs three lines on the XR**, which makes the Placed row with no empty area 294 pt, 14 over the body. Either accept it (the row shows from its top and scrolls, as drawn) or shorten the words to fit two lines at 358 pt; the words are `ux.md`'s to change.
2. **For Gilfoyle: `PaneSegmented` on a row face.** The built control uses `camText2` for the other half; on the B-Roll row's face that is 4.37 : 1. The fix drawn here (`camText` there) is local; applying it wherever a segmented control sits on a `camControl` face is one rule for the component.

## How this file was made

Built by `scripts/make.sh` from an empty file with the pen.dev CLI (headless). `edit-page.pen` was read only as JSON (with `jq` and Python) for exact values; it was never opened in pen, copied or written. The SHA-256 of all fourteen other `.pen` files in `design/` was taken before the work and checked after it: unchanged.
