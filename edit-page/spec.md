Edit page spec for engineers, round 5: one component scale, CapCut's, on every frame (text 11 to 14, 36 pt buttons, 30 pt small buttons, a compact 32 x 28 stepper, 64 to 72 pt tiles, a 4 pt radius, 44 pt to the touch), the cover cropped inside its shape, Music as a list drawn for N songs, and the b-roll gesture line; rounds 3 and 4 stand otherwise. Drawn in pen.dev at 414 x 896.

# Edit page - spec for engineers (round 5)

Related: [[brief]] (`design/edit-page/brief.md`, decisions, Addenda 2 to 4), [[cto-review]], [[ux]] (`design/edit-page/ux.md`, round 5: behaviour, states and copy; 13.3 is the touch rule this scale relies on), [[exploration]], the theme's [[spec]] (`design/theme/spec.md`), the Subtitles design's [[spec]] (`design/subtitles/spec.md`).

**How this file and `ux.md` split the work.** `ux.md` owns behaviour, states and words; this file owns what things look like and measure. Round 5 was drawn while `ux.md` round 5 was written; the CTO relayed its two layout calls mid-round (Music a list with the volume pinned; Cover's Crop row with a stepper and Reset), and both are drawn. The words come from `ux.md` 12.7, 12.8 and 12.10.

## What changed in round 5

The founder approved round 4's structure but found the components too big and inconsistent, a mix of the app's own sizes and CapCut's (Addendum 4, points 14 to 17; `eng/decisions.md` 23 to 26). All of it is drawn, and **every PNG was re-exported**:

1. **One component scale, CapCut's** (the table below). Measured from CapCut's App Store screens in `reference/` (each phone is about 640 px wide in a 784 px upscale, so 1 pt is about 1.64 px): its pane bar is about 48 pt with a 14 to 15 pt name, its tabs 14 pt with no face, its thumbnail tiles 56 to 80 pt with 11 to 12 pt labels, its slider a 2 pt rail with a 16 pt knob, its radius 3 to 4 pt. The founder's named examples are fixed: the Lines list's words drop from 17 to 14 (rows from 52 to 44), the b-roll Starts / Length steppers from 44 + 104 + 44 to the compact 32 x 28 pair (124 wide), Add from Photos from 50 pt and 17 Bold to a 36 pt button with a 14 SemiBold label, tabs from 15 to 14, every button to 36 or 30, the pane bar's name from 16 to 15, the top bar's name from 18 to 16, the Export pill from 90 x 32 to 80 x 30.
2. **Radius 4 pt** everywhere (it was 6, with 5, 4, 2 in between); 3 pt on marks under 24 pt; 0 on every picture (b-roll thumbnails included, which were 6 and 2).
3. **Cover crops** (05): the picture zooms and moves inside the 9:16 or 16:9 shape with Frame's gestures; drawn mid-pinch at 140%, the picture outside the shape dimmed. A Crop row (a compact zoom stepper and Reset) and the line "Drag and pinch the picture to crop it." (`ux.md` 8.4).
4. **Music is a list for N songs** (04): None first, then the songs; a 28 pt sample disc per row (44 to the touch) that plays the song alone; a tap on the row chooses; the chosen row Bold with an accent check; the volume pinned under the list. 04 shows four rows and a half (the cue that it scrolls); the board shows the whole list of eight songs.
5. **B-roll gestures** (07): the line "Drag a block on the track to move it, or its ends to resize it." under the rows; the compact steppers in the open row.

Two places follow `ux.md` 13.3 rather than the brief's lowest numbers: **a control's name is never under 13 pt** (strip labels, tile labels, small buttons), so 11 and 12 pt carry only secondary words; and every touch area stays 44 x 44.

Round 4's `.pen`, `spec.md` and PNGs are backed up in the session scratchpad (`backup5/`).

## Files

| What | Path |
|---|---|
| Design file (pen.dev CLI, headless; round 5 regenerated from the round 4 build with the scale applied in the shared components; no other `.pen` opened or saved, SHA-256 of the other nine checked before and after: unchanged) | `design/edit-page/edit-page.pen` |
| Track thumbnails for the mockups (crops of the stand-in take, 64 x 112 px) | `design/edit-page/images/thumbs/` |
| 00. Board: tokens, radius (round 5), track anatomy and blocks, the track in nine states, zoom, page geometry, CapCut table, top bar and summary, pane bars, strip, sheets, **the component scale with samples**, **Music's whole list**, tabs, size slider, trim hint, Undo line. 4080 x 2360 pt | `exports/00-board.png` |
| 01a. Page, Pro, no pane | `exports/01a-page-pro.png` |
| 01b. Page, Free | `exports/01b-page-free.png` |
| 01c. A landscape take, nothing applied | `exports/01c-page-landscape.png` |
| 02. Trim on the track: the clip selected, the start handle held | `exports/02-trim.png` |
| 02b. Trim released: "Trimmed." and Undo | `exports/02b-trim-undo.png` |
| 03a. Captions pane, ready (Customize and Lines as rows) | `exports/03a-captions-ready.png` |
| 03b. Captions, Lines state | `exports/03b-lines-list.png` |
| 03c. Captions pane, listening | `exports/03c-captions-listening.png` |
| 03d. Captions on Free (short pane) | `exports/03d-captions-free.png` |
| 03e. Captions, line editor state | `exports/03e-line-editor.png` |
| 03f. The page with the track zoomed to 96 pt a second | `exports/03f-track-zoomed.png` |
| 04. Music: the list, Calm chosen, Upbeat's sample playing, the volume pinned | `exports/04-music.png` |
| 05. Cover: the cover being cropped (140%, mid-pinch), the Crop row | `exports/05-cover.png` |
| 06. Frame, 1:1, the video moved, black showing | `exports/06-frame.png` |
| 07. B-Roll: block 1 selected, its row open with the compact steppers, the gesture line | `exports/07-b-roll.png` |
| 08. Export sheet over the page | `exports/08-export-sheet.png` |
| 09. Music on Free (short pane, the same rows, samples only) | `exports/09-pro-pane.png` |
| 10. Speech primer (dark sheet) | `exports/10-primer.png` |
| 11. Captions, Customize state (Layout) | `exports/11-customize.png` |

### How to read the mockups

- 414 x 896 pt (iPhone XR), PNG at 2x (the board at 2x is 8160 x 4720), iOS 18 chrome. Bricolage Grotesque and Plus Jakarta Sans; Inter for SF Pro on system surfaces; lucide for SF Symbols.
- The story: "Our Coffee Story", Take 4, 1:12 recorded, trimmed 0:02 to 1:12 (1:10 kept), 61 MB, 1080p. B-roll 1 (photo) 0:12 to 0:17, b-roll 2 (video) 0:41 to 0:46. Cover at 0:05.
- **All times on the page are the kept video's, except while the clip is selected for trimming.**
- The song names after Focus (Morning, Mellow, Piano, Acoustic, Sunday) and their details are placeholders that show the list's length, not proposals for the catalogue.
- The thumbnails repeat six crops of one still; pen.dev cannot stroke text, so Spotlight's outline is twelve black copies.

---

## Surfaces and tokens

**No new token.** Two surfaces as in round 2: the **page is `black`** (status bar, top bar, stage, playback row, track, summary); **everything that slides over or sits under it is `camBg`** (strip, pane, pane bar, every real sheet).

| Token | Value | Role inside Edit | on black | on camBg |
|---|---|---|---|---|
| `black` | #000000 | Page, stage, playback row, track background, the playhead's edge, the cover mark's fill | | 1.21 |
| `camBg` | #1A1A1A | Strip, pane, pane bar, every real sheet | 1.21 | |
| `camControl` | white 18% | Faces: tiles, rows, buttons, bands, fields, steppers; **caption and b-roll blocks, thin bars**, the clip under thumbnails not yet loaded | 1.54 (face) | 1.77 (face) |
| `camLine` | white 16% | Hairlines: the bar's top edge, dividers, progress tracks, **the tab row's foot** | 1.44 | 1.64 |
| `camText` | white | Titles, values, icons, **block words, the playhead, the selected ring, the selected clip's outline, the active tab and its line** | 21.00 | 17.40 |
| `camText2` | white 79% | Details, the playback row's total, the summary, **the trim hint, inactive tabs**, the quiet ✕ and ‹ | 12.74 | 11.16 |
| `camText3` | white 45% | **Never text.** Disabled glyphs, the "Said differently" chip border, the Frame outline, disabled play in Cover | 4.43 | 4.47 |
| `accent` | #F0B449 | ✓, primaries, toggles, chosen rings, slider fills, **the playing caption block, trim and b-roll handles, the held bubble, Undo** | 11.33 | 9.39 |
| `accentInk` | #2E2008 | Every glyph and label on saffron | | 8.54 on `accent` |
| `rec` | #E1573A | "Delete line" (text, icon, 1 pt border) only | 5.63 | 4.66 |
| `mint` | #43A213 | The music band: a 30% fill and a 1.5 pt top edge (colour still the founder's call: mint drawn, a neutral band the CTO's lean) | 6.42 | 5.32 |
| `scrim` | black 55% | Not used on the page any more (the time pill left the picture) | | |

**Tint rule (unchanged).** The page root pins `.preferredColorScheme(.dark)` and `.tint(Theme.accent)`; every real sheet pins both again. A grep for `accentText` under the Edit feature folder must come back empty.

### New pairs in round 3 (all pass)

| Pair | Where | Ratio | Needs |
|---|---|---|---|
| `camText` on a block (`camControl` over black, #2E2E2E) | Caption words, b-roll number | 13.58 | 4.5 |
| `accentInk` on `accent` | The playing block's words, the held bubble | 8.54 | 4.5 |
| `camText` on the music band (mint 30% over black, #143106) | "♪ Calm" | 14.27 | 4.5 |
| `camText2` on black | Playback row total, summary, the trim hint | 12.74 | 4.5 |
| `accent` on black | Trim handles, b-roll handles, held bubble | 11.33 | 3 |
| White ring on black | Selected caption or b-roll block, the selected clip's 2 pt outline | 21.00 | 3 |
| `camText2` on `camBg` | Inactive tabs | 11.16 | 4.5 |
| `accent` on a `camControl` face over black (#2E2E2E) / over `camBg` (#434343) | Undo in the Undo line, on the page / in a pane | 7.33 / 5.34 | 4.5 |
| `camText` on a `camControl` face over black | The Undo line's message, Start here / End here | 13.58 | 4.5 |
| `camText3` border on black or `camBg` | The "Said differently" chip (the only outlined chip left) | 4.43 / 4.47 | 3 |
| `rec` border and text on `camBg` | Delete line | 4.66 | 4.5 |
| `#1A1A1A` on white | Export pill label, the segmented control's chosen label | 17.40 | 4.5 |
| White playhead | Over any frame: a 1 pt black edge each side carries it (white on a mid-grey frame alone is 3.95) | 21.00 against its edge | 3 |

## The component scale (round 5)

One scale for the whole page, CapCut's. **Drawn** is what the eye sees; **every control is touched at 44 x 44 pt** or more, centred on what is drawn (`contentShape` or padding that draws nothing; neighbours split the gap, `ux.md` 13.3). Sizes are points at the default text size; text grows with Dynamic Type.

### Type

| Role | Font | Where |
|---|---|---|
| Page title | Bricolage SemiBold 16 | "Take 4" in the top bar; a real sheet's title |
| Short pane and primer headline | Bricolage Bold 18 | 03d, 09, 10 |
| Pane name | Jakarta SemiBold 15 | The pane bar |
| Body | Jakarta Medium or SemiBold 14 | Row words (Lines, songs, b-roll rows), field text, row-button labels, button labels, the stepper's value, a sheet row's title |
| Control name | Jakarta SemiBold 13 (Medium 13 on the strip) | Label rows (Size, Crop, Zoom, Music volume) and their values, small buttons, segmented labels, tile and strip labels, the Export pill (Bold), text buttons (Undo all edits, Next, Not now at 14) |
| Tabs | Jakarta SemiBold 14 | Customize |
| Secondary | Jakarta Medium 12 | Details under a name, hints and gesture lines, the summary, slider end words, row times (SemiBold), the playback time (SemiBold, tabular) |
| Caption | Jakarta Bold 11, uppercase, tracking 0.5 | STYLE, SHAPE, TEXT, START, END, SENTENCE 3; also the sub-label under a shape tile (Medium 11) |
| Marks | Jakarta SemiBold 12 (blocks), ExtraBold 8 to 9 (PRO, badges) | Track blocks keep 12 (`ux.md` 5); PRO and the b-roll badge are marks, not words |

Never under 13 for a control's only name; 11 and 12 only for secondary words in `camText` or `camText2` (`ux.md` 13.3).

### Sizes

| Component | Drawn | Detail |
|---|---|---|
| Pane bar | 48 high | ✕ `xmark` 20 or ‹ `chevron.left` 22 in `camText2` at the left, the name centred, ✓ 22 `accent` at the right |
| Top bar | 44 | Back: chevron 22 + "Back" Jakarta Medium 15; Export pill: white, **80 x 30**, `download` 14 + "Export" Bold 13 #1A1A1A, at x 318, y 51 |
| Playback row | 36 | Time SemiBold 12 tabular at x 16; play 20; full screen 18 at x 380 |
| Row | **44** | One or two lines (name 14 + detail 12 fit in 44); leading icon 16 or a 28 pt disc or a 32 pt thumbnail; trailing icon 16 (pencil, trash, check) or a 14 chevron |
| Row button (Customize, Lines) | 44 | `camControl` face, icon 16, label 14 SemiBold, value 12 `camText2`, chevron 14 |
| Button | **36** | Label 14 SemiBold, icon 16, gap 6, padding 12; full width (382) or half (187) in a pane |
| Small button | **30** | Label 13 SemiBold, icon 14, gap 5, padding 10: Start here (92), End here (80), Reset (60), the Export pill |
| Large button | 44 | **Sheets only** (Save to Photos, Share, a primer's primary): label 15 Bold, icon 18 |
| Text button | 30 drawn | 13 or 14 SemiBold `accent`, no face (Undo all edits, Not now, Not yet, Undo) |
| **Compact stepper** | **(−) 32 x 28, value, (+) 32 x 28** | Glyph `minus` / `plus` 14; the value Jakarta SemiBold 14 tabular, 56 to 60 wide, between them; 120 to 124 in all. At a limit the glyph is `camText3`. Each button 44 x 44 to the touch (the value between keeps them 92 pt apart centre to centre). Hold to repeat |
| Field | 40 | Text 14, 12 in, `camControl` |
| Segmented | 30 | 2 pt inset; the chosen face white with #1A1A1A Bold 13, others SemiBold 13 `camText2` |
| Toggle | 40 x 24 | `accent` on, white 20% off, knob 20 with the shadow; 44 to the touch. In SwiftUI a custom `ToggleStyle` (the system switch is 51 x 31 and cannot be resized cleanly) |
| Slider | 28 row | Rail 2 (white 20%), fill `accent`, knob 18 white with the shadow, default tick 2 x 10 `camText2`, stop dots 3; end words 12 `camText2`; 44 tall to the touch |
| Label row (over a slider or stepper) | 16 | Name 13 SemiBold `camText` left, value 13 SemiBold `camText2` right; 4 above its control |
| Tabs | 36 drawn, 44 hit | Labels 14 SemiBold packed left from x 16, 20 apart; hairline at the foot; active line 2 pt `camText` |
| Strip tile | **64 x 56** | Icon 22 at the top (y 8), label 13 Medium at y 35; six tiles 384 wide at x 15, y 792; the applied dot 6; PRO tag 14 high |
| Choice tiles | **64 to 72** | Caption style 72 x 48; Frame shape 72 x 72 (shape glyph, ratio 13, sub-label 11); Cover text style 64 x 40; labels 13 under, 6 below; 8 apart, packed left; chosen: a 2 pt `accent` ring inside |
| Sample disc | 28 | `camControl` circle, play 9 x 11 glyph; playing: pause 12 and a 2 pt ring, `camLine` track, `accent` progress; None: `ban` 20 `camText2`, inert |
| Chip | 20 | 1 pt `camText3` border, icon 12 + 12 SemiBold |
| PRO tag | 14 (16 in a bar) | `accent`, ExtraBold 8 (9) `accentInk` |
| Band (said differently, listening) | 36 (listening: content height) | `camControl`, padding 12, icon 14 to 16, 13 SemiBold |
| Undo line | 40 | Message 13 SemiBold, Undo `undo-2` 14 + Bold 13 `accent` |
| Thumbnails | b-roll row 32, block 20 x 18, filmstrip 32 x 56 | Radius 0 |

### Icons, spacing

| | Values |
|---|---|
| Icons | 22 strip and ✓; 20 ✕ and play; 16 in rows and buttons; 14 in small buttons, steppers, the Export pill and bands; 12 in chips |
| Gutter | 16 at both sides of every pane, the page and the sheets (was 20 for text) |
| Vertical rhythm in a pane | 12 from the body's top to the first control; 4 from a label row to its control; 8 to 12 between controls; 16 before a new group (a divider or a caption) |
| Gaps | Tiles 8; icon to label 5 or 6; stepper parts touch |

### Radius (round 5: one value, 4 pt)

| Radius | Applies to |
|---|---|
| **0** | Every picture: the stage, the output frame and its outline in Frame, the cover's shape and its text band and selection box, each thumbnail (filmstrip tiles, b-roll rows, the thumbnail inside a b-roll block) |
| **4** | Everything 24 pt or taller: tiles and the active tile's face, rows, buttons, steppers' halves, fields, segmented controls, bands, the Undo line, the filmstrip's two ends, the trim handles' outer corners, the Export pill, the selected ring round a block, the top corners of every sheet |
| **3** | Marks under 24 pt: caption and b-roll blocks, thin bars, the music band, chips, PRO tags, the b-roll badge, the held bubble, b-roll handles' outer corners, the chosen face inside a segmented control |
| **1** | The active tab's 2 pt line; rails |
| **Round** | Toggles, slider knobs and stop dots, sample discs, the applied dot, colour dots, the cover's corner knobs |

In code: one `Theme.radius = 4` and `Theme.radiusMark = 3`; nothing else.

---

## The page

### Geometry on the XR (414 x 896)

| Zone | No pane | Pane open |
|---|---|---|
| Status bar | 0 to 44 | 0 to 44 |
| Top bar (`black`) | 44 to 88: Back, "Take 4", **Export pill** | 44 to 88: "Take 4" only (Back and Export hidden, the swipe off) |
| Stage (`black`) | 92 to the playback row minus 4: **468** with two lanes (01a), **524** with the filmstrip alone (01b, 01c), 448 with three lanes | **92 to 392: 300** (33.5%) |
| Playback row | 36, directly above the track | 396 to 432 |
| Track | ends at **720**; 64 to 140 tall by its lanes (01a: 600 to 720) | from 432; 84 to 106 tall (below) |
| Summary (or the trim hint, or the Undo line) | 728 to 770 | hidden |
| Strip panel (`camBg`) | 780 to 896, tiles 792 to 848 (64 x 56) | hidden |
| Pane panel (`camBg`) | | track bottom to 896 |
| Pane body | | track bottom to 814: **280 to 298** |
| Pane bar | | 814 to 862 (48), hairline at 814 |
| Home indicator | 862 to 896 | 862 to 896, on `camBg` |

**Body per pane on the XR** (the 01a take): Captions and its states 280, Music 278 (the list 200 plus the pinned volume 78), Cover 298 (scrolls by one row), Frame 298, B-Roll 280, the Free short panes 290 (Captions) and 298 (Music).

**Rules.**
- No pane: the stage takes what is left above the playback row. It changes height only when a lane appears or goes, which happens in the same transition as a pane closing.
- Pane open: the stage is **33.5% of the height, or what leaves the body 240 pt, whichever is smaller**; the playback row, the track and the body follow; the layout never moves while the pane is open (the open tool's lane is reserved, `ux.md` 5.2).
- Other phones, pane open, measured with a 102 pt track: **SE (667)**: stage 169, body 240 (Captions, Cover and B-Roll scroll). **13, 14 (844)**: stage 283, body 242. **Pro Max (932)**: stage 312, body 289. **AX text sizes**: stage 26%, the body scrolls.
- Landscape takes: the picture 374 x 210 centred in the stage, with or without a pane.

### The stage

- `black`, flush with the page. The picture aspect-fit and centred, **radius 0, no hairline**. Portrait 263 x 468 (01a), 295 x 524 (01b), 169 x 300 (pane open).
- **Nothing is drawn on the picture** but the video, its captions, b-roll and the frame's result (round 2's play disc, time pill and full-screen button moved to the playback row). A tap on the picture plays and pauses.
- A Frame that is not Original keeps round 2's 1 pt `camText3` square outline round the output frame.

### Top bar and Export pill

Back (chevron 22 + "Back" Jakarta Medium 15, `camText`) at x 10, "Take 4" Bricolage SemiBold 16 centred, the **Export pill** at the right: white, 80 x 30 at x 318, y 51, radius 4, `download` 14 and "Export" Jakarta Bold 13 in #1A1A1A, 44 to the touch. With a pane open only the name stays.

### Playback row

36 pt on `black`, above the track: the time at x 16 ("0:20" `camText` + " / 1:10" `camText2`, Jakarta SemiBold 12 tabular; tenths while the clip is selected, in the line editor and from 64 pt a second); **play / pause** 20 centred; **full screen** 18 at x 380; 44 targets. In Cover play is disabled (`camText3`).

### Summary (under the track)

At 728: "1 min 10 sec · 61 MB · 1080p" Jakarta SemiBold 12 `camText2` at x 16, the star 20 at x 378 (44 hit); then "Stored only on this iPhone. Saving to Photos keeps a copy." 12 `camText2`. Hidden while a pane is open. **While the clip is selected the trim hint row takes this slot**, and after a pane closes the Undo line does.

### Tool strip and pane bar

Strip: six **64 x 56** tiles at x 15, y 792 on the `camBg` panel (780 to 896): icon 22, label Jakarta Medium 13 `camText2`; applied: the icon `accent` and a 6 pt dot with a 1.5 pt `camBg` ring; PRO: a 14 pt tag at the top right; pressed and **active** (Trim while the clip is selected): a `camControl` face, radius 4, the label `camText`. Pane bar, 48 pt with a `camLine` hairline:

| Kind | Left | Centre | Right |
|---|---|---|---|
| Pane | ✕ `xmark` 20 `camText2` at x 25. "Cancel" | Name, Jakarta SemiBold 15 `camText` | ✓ `checkmark` 22 `accent` at x 367. "Apply" |
| State (Customize, Lines, line editor) | ‹ `chevron.left` 22 `camText2`. "Back" | The state's name | ✓. "Done" or "Save line"; disabled `camText3` when the editor's words are empty |
| Free short pane | ✕ | Name + PRO tag (16 high, 9 pt) | none |

---

## The track

### Anatomy

From the top, on `black`, full width:

| Part | Height | Rule |
|---|---|---|
| Top padding | 4 | |
| Captions lane | 24 | Shown when captions are on (Pro), or while Captions is open (reserved even when empty) |
| B-roll lane | 24 | Shown when the take has b-roll (Pro), or while B-Roll is open |
| Music lane | 16 | Shown when the take has a song (Pro), or while Music is open |
| Gap | 4 | After every lane shown |
| **Filmstrip** | **56** | Always |
| Bottom padding | 4 | Room for the selected clip's outline and the rings |

**Track height = 4 + sum(lane + 4) + 56 + 4**: 64 (filmstrip alone), 92 (one lane), 120 (captions and b-roll), 140 (all three). With a pane open, the open tool's lane is full height (even empty) and every other lane that has content folds to a **6 pt thin bar** (plus its 4 pt gap): Cover and Frame 84, Captions and B-Roll 102, Music 104 on the story's take.

**Playhead**: 2 pt white with a 1 pt black edge each side (a 4 pt black rect under a 2 pt white one), fixed at x = width / 2, from the top padding to the filmstrip's bottom. Drawn over every lane and block; only the held bubble and the cover mark (when it sits under the playhead) are drawn over it.

**Position**: x(t) = width / 2 + (t - t_playhead) x scale, t in the kept video's time (the original's while the clip is selected). Before the clip's start and after its end: the page, black. At 0:00 the clip's start sits under the playhead and the left half is empty, as in CapCut.

### Filmstrip

- **Tiles 32 x 56 pt** (64 x 112 px at 2x), portrait 9:16 centre crops of the frame at each tile's centre time; landscape takes use the same tile shape (a centre crop). Sharp, contiguous; the clip as a whole has radius 4 at its two ends and a `camControl` face under tiles not loaded yet.
- **Thumbnails generated once per take** (decision 13, `ux.md` 5.6 T4): about one frame per second of the original, at most 1,800, JPEG or HEIC at 64 x 112 px (about 3.5 KB each, about 6 MB for 30 minutes), in Caches keyed by the take and its file. Every zoom level draws the cached frame nearest each tile's centre; zoomed in past 32 pt a second neighbours repeat, zoomed out frames are skipped. A lazy track keeps about three screens of tiles decoded.
- **The clip selected** (02, 02b; no pane, so every lane keeps its full height): the whole original in original time; the cut ends under black 65%; a **2 pt white outline** (`camText`) top and bottom along the kept range, outside the tiles; **handles 14 x 60** (`accent`, outer corners 4, a 2 x 18 `accentInk` grip, touch area 44 x 60) just outside each end of the kept range, so outline and handles read as one frame. While a handle is held, a **held bubble** (62 x 22, `accent`, radius 3, Jakarta Bold 13 `accentInk`, "0:02.4") sits 5 pt above the filmstrip, centred on the handle, drawn over any lane. On release the trim applies at once (non-destructive), the track settles so the handle's time is under the playhead, and the Undo line shows (`ux.md` 8.1).

### Lane blocks

| Block | Spec |
|---|---|
| **Caption line** | 22 tall in its 24 pt lane (1 pt above and below), from the line's start + 1 to its end - 1 (so neighbours show a 2 pt gap), radius 3, `camControl`. The first words that fit, Jakarta SemiBold 12 `camText`, 6 pt in from the visible left edge (they stay in view while the block scrolls off to the left); no words under 24 pt of visible width |
| **Playing line** | `accent` face, `accentInk` words. The line under the playhead, playing or paused. The only saffron block |
| **Selected line** (line editor) | A 2 pt white ring outside the block with a 1 pt black gap (ring 6 pt wider and 4 pt taller than the block, radius 4). The block's edges follow the draft as Start and End step |
| **B-roll item** | 22 tall, radius 3, `camControl` (neutral, so it never competes with the playing line), a 20 x 18 thumbnail (radius 0) at its leading end from 40 pt wide, then the number Jakarta Bold 12 `camText` |
| **Selected b-roll** (B-Roll open, the tapped block) | The white ring as a selected line, plus **handles 14 x 26** `accent` outside each end (outer corners 3, a 2 x 12 `accentInk` grip), 44 x 44 touch areas. Only the selected block can be dragged (`ux.md` 8.6) |
| **Music band** | 12 tall in its 16 pt lane, the kept length, mint 30% with a 1.5 pt mint top edge, radius 3; "♪ Calm" Jakarta SemiBold 12 `camText`, kept in view at the left edge |
| **Thin bar** (another tool's lane while a pane is open) | 6 tall, radius 3, `camControl` for captions and b-roll (one bar per block), mint 40% for music. No words, inert, hidden from VoiceOver |
| **Cover mark** | A 12 pt diamond, `black` fill, 2 pt white stroke, centred on the filmstrip's top edge at the cover's frame. In Cover it sits under the playhead and is drawn over it |

### Zoom

| | Value |
|---|---|
| **Default** | **32 pt a second** (12.9 s across the XR; a 3 s line is 96 pt). A take shorter than the width at that scale opens at the widest |
| **Widest** | The whole kept take inside the width minus 16 each side: (width - 32) / length. 70 s: 5.5 pt a second; 30 min: 0.21 |
| **Closest** | **200 pt a second** (about 2 s across; a 0.1 s step of a line edge is 20 pt) |
| Gesture | Pinch anywhere on the track, anchored at the playhead (the time under it never moves), continuous; a light haptic at the widest and the closest |
| Kept | While the page is open, across panes and states; the next opening starts at the default. Opening the line editor does not change it |
| Heights | Never change with zoom |

03f shows 96 pt a second (3x): each line's words in full, the b-roll lane kept (the take has b-roll), the time in tenths.

### Interaction and VoiceOver

As `ux.md` 5.3 and 5.5: a drag anywhere scrubs (loose seek while moving, exact seek on release), a fling decelerates, a light haptic at the clip's ends; **a tap on the filmstrip (or on the Trim tile) selects the clip; a drag that starts on a handle trims, any other drag still scrubs; a tap outside the clip or on the Trim tile again deselects**; a tap on a caption block opens the line editor; a tap on a b-roll block opens B-Roll (or selects it inside B-Roll); the track is one adjustable element ("Track, 0:20 of 1:10"), blocks are buttons after it, with "Lines" and "B-roll" rotors. Touch targets: blocks are shortcuts, each also reachable by a 44 pt control (tiles, Lines rows, B-Roll rows); handles have 44 pt touch areas.

**Smooth** is measured, not judged: `ux.md` 5.6 T1 to T9 (60 fps scrub and pinch on the XR with a 30-minute take and 400 lines, the exact frame within 150 ms of release, thumbnails once, memory flat with length).

---

---

## The panes

Body coordinates are from the body's top edge (the track's bottom); x from the screen's left; the gutter is 16 (x 16 to 398). Every control is from the scale above.

### 02 Trim on the track (no pane)

| Part | Spec |
|---|---|
| Page | As 01a, the playback row in original time ("0:02.4 / 1:12") |
| Track | The clip selected: white outline, saffron handles (outer corners 4), cut ends dimmed, the bubble while a handle is held |
| Hint (summary's slot, 728) | "Drag the ends of the clip to trim." Jakarta Medium 12 `camText2` at x 16, one line (204 wide). **Start here** (small button 92 x 30 at x 222) and **End here** (80 x 30 at x 318), y 734: `camControl`, `arrow-right-to-line` / `arrow-left-to-line` 14 + SemiBold 13; 44 to the touch. Disabled (`camText3`) when the move would leave less than 0.5 s. At the first AX size the hint and the buttons stack |
| Strip | Stays, the Trim tile active. No bar, no ✓ ✕ |

### 02b Trim released

The hint's words give way for 5 s to "Trimmed." (Jakarta SemiBold 13 `camText` at x 16) and **Undo** (`undo-2` 14 + Bold 13 `accent`, a text button at x 78, 44 to the touch). Start here and End here stay where they were.

### 03a Captions, ready

Body 280. "Captions on this take" 14 SemiBold at 12, "They show on the take and go into what you export." 12 `camText2` at 32, the toggle (40 x 24) at x 358, y 18; divider at 60; "STYLE" at 72; three style tiles **72 x 48** at 90 (x 16, 96, 176), labels 13 at 144 (the chosen one SemiBold `camText`, a 2 pt `accent` ring); **Customize** and **Lines** as row buttons (44) at 172 and 222 (`ux.md` 7.5 moved Customize to a row; "23 lines" as the value). Ends at 266; nothing scrolls on the XR.

### 11 Customize (state)

Tabs (Text, Layout, Color) 0 to 36; "Words on screen" / "5 words" at 52 with the stepped slider (8 stops) at 72; "Size" / "Medium" at 114, the size slider at 134; "Position" / "80%" at 176, the slider at 196 (ends at 224 of 280).

### 03b Lines (state)

The said-differently band (382 x 36) at 8; "23 lines" 12 `camText2` at 59 with **Undo all edits** (13 SemiBold `accent` text button) at the right; "SENTENCE 3" at 90; **rows 44** from 106: time 12 SemiBold at x 28 (`accent` on the playing row), **words Jakarta Medium 14** at x 76 (280 wide, wrap to a second line when long, the row grows), pencil 16 `camText2`; the playing row has a `camControl` face and a 2 pt `accent` bar; divider at 197 (from x 76); "SENTENCE 4" at 210 with the "Said differently" chip (20 high); the list scrolls under the pinned bar. Round 4 drew 17 pt words in 52 pt rows.

### 03e Line editor (state)

| y | Element |
|---|---|
| 12 | "Words" 12 SemiBold `camText2` |
| 30 | Field 382 x 40, text 14; focused: a 2 pt `accent` border inside |
| 86 | "START" at x 16, "END" at x 211 (11 caps) |
| 104 | **Two compact steppers** (124 x 28 each) at x 16 and x 211; at a limit the glyph is `camText3` |
| 142 | The limit hint, 12 `camText2`, only at a limit |
| 170 | **Play this line** (button 187 x 36, `play` 16; reads Stop while playing) and **Delete line** (187 x 36 at x 211, no fill, 1 pt `rec` border, `trash-2` 16 + 14 SemiBold `rec`) |

At accessibility sizes the steppers stack.

### 03c Captions, listening

The listening band (382 wide, `camControl`, padding 12): `audio-lines` 16, "Listening to your take" 13 SemiBold, "40%" 12; a 2 pt progress rail; "On this iPhone. Your voice never leaves it." 12. Under it, the 03a controls at 45%.

### 03d Captions on Free and 09 Music on Free (the Pro short pane)

Headline Bricolage Bold 18 at 14; the sentence 14 `camText2` at 42 (two lines at most); the teaser: Captions' three style tiles (inert), or **three song rows with their sample discs** (09: Calm's sample playing; no chosen mark, nothing is added to the take; "Songs made to sit under talking. Have a listen first.", `ux.md` 12.7); **Not now** as a 14 SemiBold `accent` text button centred under it. Bar: ✕, the name and PRO, no ✓.

### 04 Music (a list for N songs)

Body 278 (the track is 104 with the music lane open).

| Part | Spec |
|---|---|
| The list (0 to 200, scrolls, clipped) | **Rows 44**, no face, no dividers: the **sample disc** (28 at x 16, 44 x 44 to the touch) then the name Jakarta SemiBold 14 `camText` and the detail 12 `camText2` at x 56 (one line, tail-truncated). **None** first (its disc is the `ban` glyph, inert). **Chosen** (Calm): the name Bold and a `check` 16 `accent` at the right (x 372). **A sample playing** (Upbeat): the disc shows pause 12 and a 2 pt ring filling in `accent` over a `camLine` track. 04 shows four rows and the top half of a fifth; the half row is the scroll cue (`ux.md` 8.3). No scroll indicator is drawn; the system one shows while scrolling |
| Pinned volume (200 to 278) | A `camLine` hairline at 200; "Music volume" 13 SemiBold at 215 with "Default" 13 SemiBold `camText2` right-aligned before **Reset** (small button 60 x 30 at x 338, y 208); the slider "Quieter ... Louder" (28 row) at 242 with the default tick. With None chosen the slider is disabled (knob #8C8C8C, fill `camText3`) and "Choose a song first" replaces "Default" |
| The note | "The default sits just under your voice." sits as the list's footer, after the last song (12 `camText2`, 16 in), not in the pinned block: the pinned block keeps only what is touched |
| Hit areas | Row: its full 44 x 382 minus the disc's 44 x 44; the disc plays the song alone, the row chooses (`ux.md` 8.3, one sound at a time) |

At the largest text sizes the rows grow (two lines of detail) and the pinned block stays; the list keeps at least two rows visible, else the pinned block scrolls with the list.

### 05 Cover (the crop)

Body 298 (track 84); the body scrolls a little on the XR, as `ux.md` 7.10 expects.

| y | Element |
|---|---|
| 10 | Segmented "9:16 Tall / 16:9 Wide", **220 x 30** at x 16 |
| 48 | "Scroll the track to pick the moment." 12 `camText2` |
| 72 | **Crop row**: "Crop" 13 SemiBold at x 16; the compact zoom stepper ((−) **140%** (+), 120 wide) at x 206; **Reset** (small button 60 x 30) at x 338. Steps of 10%, 100% to 300%; the − is disabled at 100%, the + at 300%; Reset disabled at 100% centred (it resets the crop only, never the text) |
| 106 | "Drag and pinch the picture to crop it." 12 `camText2` |
| 134 | "TEXT" caption, the four colour dots (18 drawn, 44 to the touch, 24 apart) at the right from x 306 |
| 152 | Text field 382 x 40 |
| 204 | Five text style tiles **64 x 40**, 8 apart, labels 13 under; the four Pro ones carry the 14 pt PRO tag; Band chosen (2 pt `accent` ring) |
| 276 | "Size" / "Medium", the size slider at 294 (below the fold on the XR) |

**The preview while cropping** (05 is drawn mid-pinch): the cover's shape (9:16: 168.75 x 300, the full stage height; 16:9: 374 x 210 centred) shows the crop; its edge is a 1 pt white line inside, with rule-of-thirds lines (white 30%) while a finger is down. The picture is zoomed (140% drawn) and moved; **while a finger is down, the picture outside the shape shows dimmed (black 70%) inside the stage**, so he sees what he is cropping away; on release the outside goes back to the page's black and only the shape shows. The picture's edges never come inside the shape (no black, `ux.md` 8.4). The text keeps its selection box (1.5 pt white, 8 pt round knobs) the whole time Cover is open: a touch that starts in the box moves the text, any other touch crops. Scale: zoom 100% = the picture just fills the shape; the stepper's value and the pinch are the same number.

### 06 Frame

Body 298. "SHAPE" at 12; four **shape tiles 72 x 72** at 30 (x 16, 96, 176, 256): a 1.5 pt shape glyph (12 x 20, 18 x 18, 26 x 15, 12 x 20; `accent` when chosen), the ratio 13 SemiBold, the sub-label 11 (Reels, Feed, YouTube, As recorded); chosen 1:1 with the 2 pt `accent` ring. "Zoom" / "Fills the frame" at 118, the slider "Fit ... 300%" at 138 with the fill tick; divider at 180; the hint 12 `camText2` (300 wide, two lines) at 192 with **Reset** (60 x 30) at the right. On the stage: the 300 x 300 output frame, the 1 pt `camText3` outline, thirds while dragging.

### 07 B-Roll

Body 280.

| y | Element |
|---|---|
| 12 | **Add from Photos**: button 382 x **36**, `image-plus` 16 + "Add from Photos" SemiBold 14 (round 4: 50 high, 17 Bold) |
| 56 | **B-roll 1, selected and open** (`camControl`, radius 4, 130 high): thumbnail **32** (radius 0) at 8 with the 14 pt number badge; "B-roll 1" 14 SemiBold and "0:12 to 0:17 · 5 sec · Photo" 12 `camText2` at x 50; trash 16 `camText2` (44 hit); a hairline at 48; **Starts** 13 SemiBold with the compact stepper "0:12.0" (124 wide, right-aligned at 12 in) at 57; **Length** with "5.0 s" at 93 |
| 190 | B-roll 2, a plain 48 pt row |
| 246 | **The gesture line**: "Drag a block on the track to move it, or its ends to resize it." 12 `camText2` (`ux.md` 12.10), shown when the pane has an item. While a Placed item is selected a second line follows: "Drag and pinch it on the preview to place it." (not drawn; Placed belongs to the B-Roll slice) |
| 266 | "B-roll videos play without their sound." 12 `camText2` (the body scrolls) |

On the track: drawn at 7 pt a second, block 1 selected (ring radius 4, handles 14 x 26 with outer corners 3).

---

## Components carried from round 4, at the new scale

### Tabs (CapCut style)

| Part | Spec |
|---|---|
| Row | 36 drawn (44 to the touch), full panel width, on `camBg`, no face |
| Labels | Jakarta SemiBold 14, packed left from x 16, 20 apart; active `camText`, inactive `camText2` (one weight, nothing shifts) |
| Hairline | 1 pt `camLine` across the width at the row's foot (y 35) |
| Active line | 2 pt `camText`, the label's width, radius 1, on the hairline. Slides in 0.2 s (a cut under Reduce Motion) |
| Targets | Each tab its label + 10 each side drawn, 44 tall to the touch (it extends 4 above and below the row) |
| Overflow | New tabs take the free space at the right; past the width the row scrolls, never wraps |

White, not saffron, for the line: white means where you are, saffron means do or now (round 4's reasoning, unchanged).

### Size slider

Customize and Cover. The label row ("Size" left, the value word right, both 13 SemiBold), then the slider between "Smaller" and "Larger" (12 `camText2`): a 2 pt rail, `accent` fill, an 18 pt white knob, a 2 x 10 tick at the default with a light haptic. Continuous, 0.85 to 1.6 of the base size, default 1.2 ("Medium"); value words Extra small, Small, Medium, Large, Extra large (round 4's table stands).

### Undo line

382 x **40** at x 16, radius 4, `camControl`; message 13 SemiBold `camText` 14 in; Undo (`undo-2` 14 + Bold 13 `accent`) 12 in from the right, 44 to the touch. On the page in the summary's slot after a pane closes; in a pane just above the bar. 5 s, then a 0.2 s fade.

## Real sheets (dark)

Only the Export sheet (and its later steps), Share preparing, the speech and Photos primers, Cover's Pro styles sheet and the Get Pro sheet. Each: `.presentationBackground(Theme.camBg)`, `.presentationCornerRadius(4)`, `.preferredColorScheme(.dark)`, `.tint(Theme.accent)`, one fitted detent, no grabber, the system dim. **iOS's top bar, 44**: Cancel (Jakarta Medium 15 `accent`) at the left, the title Bricolage SemiBold 16 centred.

### 08 Export sheet

Fitted; on the XR with all four rows its top is at 465 (431 tall with the home area).

| y (in the sheet) | Element |
|---|---|
| 6 | Cancel, "Export" (44 bar) |
| 58 | A `camControl` group (382 wide, radius 4, `camLine` hairlines inset 14), **52 pt rows** (title 14 Medium, detail 12 `camText2`), each shown only when the take has it: Quality ("1080p" 14 `camText2`), Captions (toggle 40 x 24), Music (no switch), Cover image (toggle) |
| 285 | **Save to Photos**: large button 382 x 44 (`accent`, `download` 18 + Bold 15 `accentInk`) |
| 337 | **Share**: large button 382 x 44 (`camControl`, `share` 18 + Bold 15) |

A plain take shows Quality and the two buttons (a 222 pt sheet).

### 08c Export sheet: the captions file (addendum, 2026-10-24, `ux.md` 9.1)

No mockup was drawn for this addendum (the `.pen` file was not touched); the wireframe is ASCII in `ux.md` 9.1, and the ui-designer draws it in the next pass. Shown only on the rows step, on Pro, when the Captions row is shown and at least one line falls inside the trim. Every element below uses a component already in the scale.

| y (in the sheet, all four rows) | Element |
|---|---|
| 389 (8 under Share's drawn edge; 282 on a take with Quality and Captions only) | **Share captions file**: the **text button** (30 drawn, no face), centred in the 382 column: `file-text` 14 (`doc.text` in SF Symbols) + "Share captions file" Jakarta SemiBold 14 `accent`, gap 5. Touched at least 44 tall and its drawn width plus 12 each side (about 178 x 44), centred on the drawn button, so its touch area runs from 382 to 426 and meets Share's without overlapping |
| 423 (4 under the button's drawn edge) | The line under it: "For YouTube and other sites. Upload it with a video saved without captions." Jakarta Medium 12 `camText2`, centred, 16 line height, at most 2 lines at the default size (350 wide, x 32), wraps freely at larger sizes. Hidden from VoiceOver on its own (it is the button's hint) |
| 455 + 16 | The sheet's bottom padding (16, as built) |

- **Sheet height**: with all four rows, 471 pt of content plus the home area (505 on the XR, its top at 391), up from 431. With Quality and Captions only, 364 plus the home area (398, top at 498). The sheet stays one fitted detent; at large text sizes it scrolls, as built.
- **No line inside the trim**: no button; in its place, at Share's drawn edge + 12, the single line "No caption lines in the part you kept." Jakarta Medium 12 `camText2`, centred, static text (not a control).
- **The Captions row, switch off (Pro)**: its detail reads "Not in this video" (12 `camText2`, the row's detail style); nothing else on the row changes.
- **Waiting and failed steps**: the existing Share preparing layout in the same sheet (`SharePrepareView`: the headline, the saffron progress bar, Cancel 44 tall; failed: the headline, the message 14 `camText`, OK as the primary), with the strings in `ux.md` 9.1. No new component.
- **Contrast**: `accent` on `camBg` 9.39; `camText2` on `camBg` 11.17. Both pass AA for 12 to 14 pt text.
- **The file** (for the package formatter, record 0059 point 8): SubRip, UTF-8 without a byte order mark, cues numbered from 1, `HH:MM:SS,mmm --> HH:MM:SS,mmm`, a blank line between cues, one cue per Lines list line in sentence case, at most two rows of 42 characters (break at the space nearest the middle), times shifted by the trim's start and clipped to the kept range. Shared as a file URL in a temporary folder named `<Script title> - Take 4.srt` (`ExportWords.fileName` with `.srt`), removed when the share sheet closes.

### 10 Speech primer, Photos primer, Pro sheets

A column at x 20, 12 apart: an icon tile 44 (radius 4, `audio-lines` 22 `accent`), the title Bricolage Bold 18, the body 14 `camText`, the privacy line 13 `camText2`, Apple's notice 12 `camText2`, the primary (large button 44, "Allow speech recognition" Bold 15), **Not yet** as a 14 SemiBold `accent` text button. The sheet's top is at 452 on the XR.

---

## Responsive behaviour

- No pane: the stage takes what is left above the playback row; the track grows by its lanes; summary and strip fixed at the bottom.
- Pane open: the stage rule above; the body scrolls under the pinned bar when its content is taller (Cover on the XR by one row; on the SE Captions, Cover, B-Roll and the Music list). Music's volume block stays pinned above the bar; it scrolls with the list only when fewer than two rows would show.
- Wider phones: the track is full width; the playhead is always at width / 2; full-width buttons and rows follow the width; tiles keep their size and pack left (more room shows at the right, as in CapCut).
- Dynamic Type: text grows, drawn controls grow with it (a 36 button's height follows its label, never below 36); touch areas stay at least 44; the trim hint and its two buttons stack from the first AX size; the line editor's steppers and Cover's Crop row stack at AX sizes (the stepper under its label); tab labels grow and the row scrolls; block words stay 12 pt; strip labels and the bar title stop at the largest non-AX size and use the Large Content Viewer.
- Reduce Motion: the content still scrolls under the finger; every jump the app makes (opening the editor on its line, Undo, settling after a handle, the crop's glide to centre, Reset) is a cut.

---

## CapCut: what is taken, what is not

| CapCut | Sayfie | How |
|---|---|---|
| Near-black page, sharp preview flush with it, grey panels | Taken (round 2) | Page `black`, panels `camBg`, picture radius 0 |
| **Playback row between the preview and the timeline** | **Taken** | Time, play, full screen; nothing on the picture |
| **Filmstrip under a playhead fixed at the centre** | **Taken** | One clip, 32 x 56 tiles, the content scrolls |
| **Pinch to zoom** | **Taken** | 32 pt a second default, 200 closest, the whole take widest |
| **Lanes over the clip for text and overlays, a band for audio** | **Taken, as lanes of one clip** | Only lanes with content; thin bars while another tool's pane is open |
| **Trim by selecting the clip, no panel** | **Taken (round 4)** | A tap selects; white outline, saffron handles; applied on release with a 5 s Undo line; Start here / End here for precision |
| **Text tabs with a line under the active one** | **Taken (round 4)** | Customize: Text, Layout, Color; the line white |
| **Export button top right** | **Taken** | A white pill opening the Export sheet with Save to Photos and Share |
| **Panel states with a back control** | **Taken, in Captions only** | Customize, Lines, the line editor |
| Tool name centred in a bottom bar, check at the right | Taken (round 2) | Plus ✕ at the left (Sayfie's cancel) |
| Bottom strip of icon-over-label tiles | Taken (round 2) | Six Sayfie tools |
| Time ruler above the clip | Not taken | The playback row carries the time; the height goes to the picture |
| Split, layers, clip selection, a second video track, "+" to add clips | Not taken | One take |
| Dragging caption edges on the timeline | Not taken | Start and End steppers, 0.1 s, a stop at the neighbour |
| Undo and redo row, keyframes, effects, templates | Not taken | A finishing room; ✕ and the Undo line (also after a trim) |
| Teal accent, white check, white trim handles | Not taken | Saffron handles; white means "selected" (the rings, the selected clip's outline, the active tab) |
| **Component sizes: 14 pt text, 36 pt buttons, compact steppers, 4 pt radius** | **Taken (round 5)** | One scale table for every frame; 44 pt to the touch kept |
| **A list of sounds with a play disc per row** | **Taken (round 5)** | Music: None first, the disc plays the song alone, the row chooses |
| **Crop by pinching the picture inside a frame** | **Taken (round 5)** | Cover; never black, 100% to 300% |

## Where the screens differ from ux.md

| Topic | ux.md | Drawn | Why |
|---|---|---|---|
| Music's note | Under the slider, beside Reset (7.9) | The list's footer; Reset sits on the "Music volume" line | Keeps the pinned block to 78 pt, so four rows and a half show on the XR |
| Cover's colours | "Color ● ● ● ●" as the last row (7.10) | The four dots at the right of the TEXT caption | They colour the text; one row saved; the body scrolls less |
| B-roll row | 40 pt thumbnail, row 56 (8.6, 7.12) | 32 pt thumbnail, row 48 | The scale's row; the thumbnail stays the row's tap target with the row |
| Music lane | 16 with a 12 pt band | Same; mint drawn | The colour is still the founder's call |

## Open questions for Gilfoyle

1. **Control names at 13, not 11.** The brief's scale allows 11 to 12 pt captions; CapCut's strip and tile labels are about 11. `ux.md` 13.3 says a control's only name is never under 13, so the strip's and the tiles' labels are 13 (Medium on the strip, so they read lighter). If you want CapCut's exact 11 there, it is one number, but it overrides ux.md's accessibility rule.
2. **The toggle at 40 x 24** needs a custom `ToggleStyle`; the system switch is 51 x 31 and only scales with `scaleEffect`, which blurs and shifts its hit area. I lean custom (it is one small view, and it matches the rest of the scale); the alternative is keeping the system switch as the one control off the scale.

Still open from earlier rounds, unchanged: the size range 0.85 to 1.6 (checked on the XR), hiding the top bar while a pane is open, portrait 32 x 56 tiles, the music band's colour (mint drawn).
