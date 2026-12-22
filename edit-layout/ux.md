Edit page layout UX (2026-12-06): one fixed preview over a four-layer track, the height budget for four phones, every tool's state, interactions, VoiceOver, copy and five open questions.

## Amendment 2026-12-06, second grill

The founder's second grill ([[decisions]], "2026-12-06 - The Edit page works like CapCut's: apply at once, one Undo, tool bars at the bottom") changes the model of this file: every choice applies at once, one Undo and Redo for the page, a slimmer strip, and a tool bar per tool. The visual spec is `design/edit-layout/spec.md`; where this amendment and the sections below disagree, this amendment wins.

### No longer applies

- **The pane bar with ✕, the pane's name and ✓** (2.3, 3.4 to 3.6, 5.3 items 1 and 2, 5.9's pane rise): panes have no header and nothing to confirm or drop. "Captions changes dropped." with Undo goes.
- **The Overlay row of 80 with ✕, Add, Delete and ✓** (2.4, 3.7, 5.5 items 1 and 6): replaced by the Overlay bar. Add on the saffron face when empty goes too.
- **The 228 budget** (2.3, 9 first bullet): a covering pane over the track and the strip is gone. A sub-tool pane covers the track only, **196**, and the line editor 196 + 64.
- **Open question 1** (Overlay's pane in 80): settled by the Overlay bar.
- **Open question 5** (Frame in 228): settled by splitting Frame into Shape and Rotate.
- Also: the strip of 80 (2.1), the accent glyph and dot on an applied tool, the ring on the Captions tile, Undo inside notices ("Trimmed. Undo", 5.2 and 5.8's Undo kind), the Captions and Cover tab rows (the bar's icons are the tabs), and Cover's "Save to Photos" in the top bar.

### The new rules

1. **Apply at once.** A tap or a finished gesture changes the take at once and is one step of the history (one slider drag is one step). **Undo and Redo** sit at the right of the playback row, dim when there is nothing to undo or redo. The history lives while the Edit page is open. After an Undo or Redo the notice says what it did ("Undone: Trim"), and VoiceOver says the same.
2. **Playback row:** full screen at the left, Play in the middle, Undo and Redo at the right. The time ("0:09 / 0:24") sits at the ruler's left end on black, the ruler's numbers passing under it.
3. **The track is sharp:** no radius on the filmstrip or any block; caption blocks 2 pt apart.
4. **The tool strip is 64**, tiles 52 tall (glyph 22, label 11, 44 or more to the touch). No saffron and no dot for a tool in use; the lanes show it. The 16 pt go to the preview: SE 297, 390 x 844 413, 402 x 874 428, 440 x 956 510.
5. **A tool swaps the strip for its own 64 bar**, "<<" at the left closing it, no name, no ✓:
   - Captions: `<< | Lines Style Text Layout Color | Delete`
   - Cover: `<< | Layout Text Color | Save`
   - Overlay: `<< | Add overlay, Delete` (no pane)
   - Frame: `<< | Shape Rotate Reset`
   - Layout (dual): its one panel opens at once
   - Trim: no bar; its tile is selected and the handles are on the track
6. **Sub-tool panes cover the track only (196)**, with no header; the bar stays below, so switching is one tap. A tap on the selected icon closes the pane and the track is back with the tool still open; "<<" closes the tool. Captions opens with no pane, except on a take with no captions, where Lines opens with the ring. The line editor covers the bar too, with "‹ Lines" at its top.
7. **Frame** is two panes: Shape (the shape tiles and Zoom) and Rotate (the 1° stepper and 90°). Reset is an action in the bar.
8. **The open tool or sub-tool** shows its glyph and label in saffron and its label Bold (others SemiBold), with no face (founder and Gilfoyle, same day), so the choice is not shown by colour alone.
9. **Strip and bars are left-aligned at one item width (56)**: never centred or spread, a new tool goes at the right; "<<" stays at the left, Delete and Save are the last item after a hairline. Overlay's Add shows "Add" (VoiceOver "Add overlay"). A row wider than the screen scrolls sideways: only the Captions bar, on the SE (27 past the edge) and on 390 x 844 (12).

### Still as below

The track and its lanes (5.1), Trim's handles and its one-time hint (5.2), the notice place at the preview's top (Gilfoyle's decision that replaced 5.8's position), the colour picker (5.7), Cover's own frame strip (5.4), "+ Overlay" and "+ Captions", rotation (5.6), edge cases, VoiceOver and copy, except where the lists above say otherwise. Open questions 2 (answered by Gilfoyle), 3 (the saved colour slot) and 4 (ways without a drag) stand; 3 and 4 are still the founder's.

---

**Status: proposed by the UX designer, for Gilfoyle's review, then the ui-designer's mockups and the founder's approval.** Nothing in `repo/` changed and no `.pen` file was opened. ASCII wireframes only.

Related: [[decisions]] ("2026-12-06 - The Edit page keeps one preview size, the timeline grows, B-roll becomes Overlay", ten decisions, and "2026-12-05 - Three Edit changes"), [[product]], [[brand]], `design/edit-page/spec.md` (tokens, component scale, track), `design/captions-tabs/spec.md` (v3), `design/cover-tabs/spec.md`, `design/b-roll-on-screen/spec.md`, `docs/SAYFIE.md` REV-8, REV-15, REV-16, REV-17, AS-6.

All sizes are points at the Large text size unless a size is named. Where this file says nothing, the four specs above still hold. "Overlay" is the user's word for what the code calls `BRoll` (decision 8).

---

## 1. The user goal

Dimas has just recorded a 1-minute take. He wants to **finish it in one sitting**: cut the ends, add captions, maybe a photo over a sentence, pick a cover, export. He knows CapCut a little. Today the picture jumps from 440 to 292 pt every time he opens a tool, and the B-roll pane is mostly empty space.

What this layout must give him:

1. **The picture never jumps.** One preview height on every state of the page.
2. **Everything on the video is visible on the track**: time, the clip, overlays, music, captions, each with room to tap.
3. **One tap from the track to the thing.** An empty lane says "+ Overlay" or "+ Captions"; a block opens itself.
4. **Panes that do not need the track take its place**, so they get a full, calm body; Overlay keeps the track because it is timed on it.

---

## 2. The height budget

### 2.1 The parts

| Part | Height | Source |
|---|---|---|
| Top safe area | SE 20, 390 x 844 47, 402 x 874 62, 440 x 956 62 | iOS |
| Top bar (Close, "Take 1", Export) | **54** on iOS 26 and later (measured: the stage starts at 116 on the 402 x 874 screenshot, 62 + 54); 48 on iOS 18 (44 bar + 4, the XR spec) | `current/01-edit-no-tool.png`, `edit-page/spec.md` |
| **Preview** | what is left: **fixed** on every state of the page | decision 1 |
| Playback row | 36 | `PlaybackRow.height` |
| **Track** | **196**: ruler 20, gap 4, filmstrip 56, gap 4, Overlay lane 36, Music lane 36, Captions lane 36, bottom 4 | decision 2 |
| Tool strip | 80 (tiles 56, 12 above and below) | `ToolStrip.swift` |
| Bottom safe area | 34, SE 0 (the strip's `camBg` runs into it) | iOS |

Inside a 36 lane a block is drawn 30 tall (3 above and below), so blocks in neighbouring lanes stand 6 apart. The ruler: numbers Jakarta SemiBold 11 tabular `camText2` at its top, ticks along its bottom edge on the filmstrip (REV-16 rules for the steps). The playhead runs from the ruler's top to the Captions lane's bottom.

### 2.2 The preview per phone

```
Phone            safe  bar  play track strip safe  PREVIEW  share  9:16 picture  16:9 picture
375 x 667 (SE)    20   54   36   196   80     0     281     42%   158 x 281     375 x 211
390 x 844         47   54   36   196   80    34     397     47%   223 x 397     390 x 219
402 x 874         62   54   36   196   80    34     412     47%   232 x 412     402 x 226
440 x 956         62   54   36   196   80    34     494     52%   278 x 494     440 x 248
```

- **On iOS 18** (bar 48) every preview is **6 taller**: SE 287, 402 x 874 418.
- Against today on 402 x 874: 412 instead of 440 with no tool (28 shorter), and 412 instead of 292 with a pane open (120 taller). The founder's estimates were "about 400" and "about 285": 412 and 281.
- **Nothing else on the page moves either.** The track, the strip and every pane have the same height on every phone; only the preview takes the phone's extra height.

### 2.3 Covering panes: 228 of body on every phone

A covering pane (Captions, the line editor, Cover, Frame, Layout) lies over the track and the tool strip: 196 + 80 = **276**, plus the home area under its bar. Minus the pane bar (48) the **body is 228 on every phone, at every iOS version**. The playback row stays above it.

Content room = 228, minus 36 for a tab row. This assumes notices float over the preview (section 5.8, open question 2); if notices stay inside the pane, subtract 48 while one shows (the last column).

```
Pane, state                         needs   room   fits   with an in-pane notice (room - 48)
Captions, Lines                     scrolls  192   yes    yes (scrolls)
Captions, Lines while listening        92    192   yes    yes (ring re-centres)
Captions, Style                        94    192   yes    yes
Captions, Text                        136    192   yes    yes (144)
Captions, Layout (the "floor")        136    192   yes    yes (144)
Captions, Color, new picker           192    192   yes    scrolls 48
Line editor (no tab row)              218    228   yes    scrolls 38
Cover, Layout + own frame strip       176    192   yes    scrolls 32
Cover, Text                           160    192   yes    scrolls 16
Cover, Color, new picker              192    192   yes    scrolls 48
Frame with rotation, option A         224    228   yes    scrolls 44
Frame with rotation, as built + rows  262    228   NO     no
Layout (dual)                         202    228   yes    scrolls 22
Layout (dual) + the stop warning      246    228   NO     no
```

How each "needs" is counted (top padding, parts, gaps, bottom padding):

- **Captions** tabs and content: `captions-tabs/spec.md` v3 section 11. The founder's floor (Layout tab) is 36 + 136 + 48 = 220 for the whole pane, inside 276.
- **Captions, Color**: 8, title row "Highlight the spoken word" 16, 8, swatch row 44, 8, **picker 100**, 8. The picker only fits with the **hue slider standing upright at the right** of the saturation and brightness area (24 drawn, 44 to the touch). With the hue slider lying under the area, the area is left **48 tall**, too small to aim in. So the shared picker is: area at the left, upright hue at the right (section 5.7).
- **Cover, Color**: 8, swatch row 44, 8, picker 124, 8. Same component, 24 taller because there is no title.
- **Cover, Layout**: 8, **frame strip 48**, 12, shape segmented 30, 12, crop row 30, 12, one hint line 16, 8. "Scroll the track to pick the moment." goes (the strip replaces it). So **one Cover version is enough**: the strip fits, with 16 to spare.
- **Cover, Text**: 8, field 40, 12, styles 40, 12, size slider 44 (small A, rail, large A, no "Size" label), 4.
- **Line editor**: `edit-page/spec.md` 03e: the buttons end at 206, plus 12.
- **Frame, option A** (recommended, open question 5): 8, **shape tiles 56** (glyph, ratio, sub-label; built 72), 12, **Zoom row 44** (name, slider, value on one line; built 48 over two), 4, **Rotate row 44** ((-) angle (+), the 90-degree button), 4, **hint and Reset row 44**, 8. Option B keeps the 72 tiles and turns the hint into a one-time notice (172 + Reset in the Rotate row's end).
- **Layout (dual)**: built tiles 80, Size 50, the line 32 (two lines), paddings. With the camera-stop warning it is 44 more, so **the warning leaves the body** and shows as a notice when the pane opens (it is already a one-time notice on page open, decision 6).

### 2.4 Overlay: the 80 of the tool strip is not enough for a pane

Overlay stops under the track and takes the strip's place: **80**, plus the home area. Today's pane is a body plus a 48 bar; 80 - 48 leaves **32**, and the slimmest body (Add from Photos 36, the gesture line 18, Delete 36, gaps) needs about 118. **It does not fit.**

What has to give: the separate bar and the body. Options:

| Option | What it is | Verdict |
|---|---|---|
| **A. One 80 row** (recommended) | ✕ at the left, tiles **Add** and **Delete** (64 x 56, the strip's own tile), ✓ at the right; the gesture line and the empty sentence become notices (5.8) | Fits exactly, keeps the whole track in sight, and is CapCut's contextual toolbar, which the founder's model already is |
| B. Cover the Music and Captions lanes | The pane starts under the Overlay lane: 80 + 72 = 152, body 104, Add and Delete side by side, the gesture line under them | Fits, but breaks "stops under the track" and hides where captions fall, which is what you time an overlay against |
| C. The pane bar alone (48) with the tools in it | ✕, Add, Delete, ✓ in 48, 32 of strip room above it empty | Wastes 32 and the tiles shrink below the strip's scale |

### 2.5 Accessibility text sizes (AX1 and above)

- **The preview keeps its height.** The track and the strip do not grow with text (block words stay 12, tiles stop at xxxLarge and use the Large Content Viewer, as built), so growing text never needs a shorter picture.
- **What scrolls**: every covering pane's body (vertical), every tab row (sideways, the chosen tab scrolled into view, as built), the Overlay row only if more tiles are added later.
- **Line editor** at AX: the steppers stack (as built), the body scrolls; the words field rides on the keyboard (5.3).
- **Frame** at AX: the Zoom and Rotate rows stack their name above the control; the body scrolls.
- **Notices** wrap and grow upward from their place over the preview's bottom; at AX3 and above Undo goes under the words (as built). A notice is never taller than half the preview; past that its words scroll inside it.
- **Playback row**: the time stops growing at xxxLarge (it runs under Play at AX today, `captions-tabs/spec.md` end note); the Large Content Viewer shows it.
- **Top bar**: the title stops at xxxLarge (as built); "Export" too, with the Large Content Viewer.

---

## 3. Wireframes (ASCII, not to scale in width)

### 3.1 No tool, 402 x 874

```
+--------------------------------------------+  0
| 9:41                                  ▮▮▮  |
|  X            Take 1            [ Export ] |  62-116
+--------------------------------------------+
|                                            |
|              +--------------+              |
|              |              |              |
|              |   picture    |              |  PREVIEW 116-528
|              |   232 x 412  |              |  (412, fixed)
|              |              |              |
|              +--------------+              |
|   [ notice floats here, 8 above the row ]  |
+--------------------------------------------+
| 0:20 / 1:10          >              [ ]    |  play 528-564
+--------------------------------------------+
|  0:15    .  .  0:20  .  .  0:25    .  .    |  ruler 20
|                     |                      |
| [][][][][][][][][][]|[][][][][][][][][][]  |  filmstrip 56
|                     |                      |
| [1 ▣ ]      [2 ▣  ] |                      |  Overlay 36
| ...  (room kept for Music, see 5.1) ...    |  Music 36
| [Hi, I'm Di][mas and to]|[day I want to ]  |  Captions 36
+--------------------------------------------+  760
| Trim Captions Music Cover Frame Overlay    |  strip 80
|                                            |  home 34
+--------------------------------------------+  874
```

### 3.2 No tool, 375 x 667 (SE), empty lanes

```
+-----------------------------------------+
| X           Take 1           [ Export ] |  20-74
+-----------------------------------------+
|             +---------+                 |
|             | picture |                 |  PREVIEW 74-355 (281)
|             | 158x281 |                 |
|             +---------+                 |
+-----------------------------------------+
| 0:00 / 0:42         >             [ ]   |  36
| 0:00 .  .  0:05  .  .  0:10             |  ruler
|                  |[][][][][][][][][][]  |  filmstrip
|                  |( + Overlay        )  |  empty lane, drawn 24
|                  |                      |  Music room
|                  |( + Captions       )  |  empty lane, drawn 24
+-----------------------------------------+
| Trim Captions Music Cover Frame Ov|     |  strip, the last tile cut = it scrolls
+-----------------------------------------+  667
```

### 3.3 Trim (no pane, no buttons)

```
| 0:02.4 / 1:12        >             [ ]   |  original time, tenths
|  0:00   .   0:20   .   0:40   .   1:00   |  zoomed to the widest
| ░░[██████████████|███████████████]░░     |  handles, outline, cut ends dim
|   [1 ▣]          |                       |  lanes stay, live
|                  |                       |
|   [Hi, I'm] [and to]  [day I]            |
+------------------------------------------+
| [Trim] Captions Music Cover Frame Overlay|  Trim tile active
```
Notice over the preview's bottom, first use only: "Drag the ends of the clip to trim." After a release: "Trimmed." with Undo.

### 3.4 Captions pane, Color tab (covering), 402 x 874

```
|              PREVIEW (412, unchanged)      |
+--------------------------------------------+
| 0:20 / 1:10          >              [ ]    |
+--------------------------------------------+  pane top = track top
| Lines Style Text Layout Color      [trash] |  tabs 36
|--------------------------------------------|
| Highlight the spoken word          Saffron |
| (●)(●)(●)(●)(●)(●)(●)                      |  swatches 44
| +--------------------------------+  +--+   |
| |  saturation / brightness area  |  |hu|   |  picker 100
| |              o                 |  |e |   |  (hue upright)
| +--------------------------------+  +--+   |
|--------------------------------------------|
|  X              Captions               ✓   |  bar 48
+--------------------------------------------+
```

### 3.5 Cover pane, Layout tab with its own frame strip

```
+--------------------------------------------+
| Layout  Text  Color                        |  tabs 36
|--------------------------------------------|
| [][][][][][][]┃▓▓┃[][][][][][][][][][][]   |  frame strip 48, the whole kept take
| [ ▯ 9:16 Tall  |  ▭ 16:9 Wide          ]   |  segmented 30
| Crop       (-) 140% (+)          [Reset]   |  30
| Drag and pinch the picture to crop it.     |  16
|--------------------------------------------|
|  X               Cover                 ✓   |
+--------------------------------------------+
```
The playback row reads the cover's time ("0:12"), Play stays disabled (the preview is a still, as built). The top bar holds "Save to Photos" in Export's place (`cover-tabs/spec.md` section 7).

### 3.6 Frame pane with rotation (option A)

```
+--------------------------------------------+
| [▯ 9:16] [□ 1:1] [▭ 16:9] [▯ Fit]          |  tiles 56: glyph, ratio, Reels/Feed/YouTube/As recorded
| Zoom   ----------o----------     Fills     |  44
| Rotate   (-)  -2°  (+)    [⟳ 90°]          |  44
| Pinch, drag or turn the video.   [Reset]   |  44
|--------------------------------------------|
|  X               Frame                 ✓   |
+--------------------------------------------+
```

### 3.7 Overlay (the strip's place, option A)

```
| 0:04 / 1:10          >              [ ]    |
|  0:00   .   0:05   .   0:10   .            |
| [][][][][][][]|[][][][][][][][][][][][]    |  filmstrip (scrubs)
|      ▐[ 1 ▣ photo ]▌                       |  Overlay lane: selected, handles
| ..............|........................    |  Music lane, dim 40%, inert
| [Hi, I'm Di]  |[mas and]                   |  Captions lane, dim 40%, inert
+--------------------------------------------+
|  X     [ + Add ]  [ trash Delete ]     ✓   |  80, the strip's place
+--------------------------------------------+
```

---

## 4. The state table

"Scrub" means a drag on the track moves the playhead and a pinch zooms. ✕ drops the pane's changes, ✓ applies them (as built).

| State | Under the play row | Track touchable? | What a tap does there | ✕ / ✓ | Top bar right |
|---|---|---|---|---|---|
| **No tool** | Track (ruler, filmstrip, three lanes), tool strip | Scrub, pinch | Filmstrip: selects the clip (Trim). Block: opens it. Empty lane: opens its tool. Ruler: moves the playhead there (5.1) | None | Export |
| **Trim** (clip selected) | Same, clip outlined with handles, Trim tile active | Scrub, pinch, drag a handle | Outside the clip, the Trim tile or the preview: ends Trim. Block or tile: ends Trim and opens it | None (saved on release, Undo in the notice) | Export |
| **Captions, any tab** | The pane covers track and strip | No (hidden) | | Pane bar | Hidden |
| **Line editor** | The pane covers track and strip; the tab row is replaced by the editor | No | | ‹ Back (to Lines), ✓ Save line | Hidden |
| **Cover, Layout** | Pane covers; its **own frame strip** picks the moment | No; the frame strip is its own control | Frame strip: moves the cover's moment | Pane bar | Save to Photos |
| **Cover, Text / Color** | Pane covers | No | | Pane bar | Save to Photos |
| **Frame** | Pane covers | No | | Pane bar | Hidden |
| **Layout** (dual only) | Pane covers | No | | Pane bar | Hidden |
| **Overlay, nothing selected** | Track visible; the 80 row in the strip's place | Scrub, pinch; Overlay blocks live; Music and Captions lanes dim and inert | Overlay block: selects it (playhead moves inside it) | In the row, ✕ left, ✓ right | Hidden |
| **Overlay, one selected** | As above, the block with handles and a ring; box and dots on the preview | Scrub, pinch, drag the block or its ends | Another block: selects it. Empty lane space: deselects | In the row | Hidden |
| **Overlay, empty** | As above, the Overlay lane empty (no "+"), Add on the saffron face | Scrub, pinch | | In the row | Hidden |

In every state the **preview** keeps its height and its own touches (play and pause, Cover's crop, Frame's canvas, Overlay's box), and the **playback row** keeps Play and Full screen (disabled in Cover, as built).

---

## 5. Interactions

### 5.1 The track and its lanes

1. **The ruler** always shows. A drag on it scrubs like the rest of the track; **a tap moves the playhead to that time** (0.2 s glide, a cut with Reduce Motion). That gives scrubbing a non-drag way for pointer users (open question 4).
2. **The lanes keep their room whether they hold anything or not**, so the preview never changes size when the first caption or overlay arrives.
3. **An empty lane** draws a 24 tall bar from the clip's start to its end (radius 3, a 1 pt dashed `camText3` edge, no fill) with "+ Overlay" or "+ Captions" in Jakarta SemiBold 12 `camText2`, kept in view at the left edge as the track scrolls. **The whole 36 lane is the touch area.**
   - "+ Overlay": opens the Overlay row **and the Photos picker at once** (one tap less; the picker needs no permission). Cancel in the picker leaves the empty Overlay row.
   - "+ Captions": opens Captions on Lines and starts the listen, as the tile does.
4. **The Music lane** before Music is built: its 36 stays empty black. Recommended for the builds before Music: put the reserved room **under** the Captions lane (Overlay, Captions, room), and move Captions down when Music lands, so the track has no hole in the middle meanwhile. Music is release 1 (decision 9), so users never see the swap. When built, an empty Music lane reads "+ Music".
5. **A tap on a block with no tool open**:
   - A caption block: Captions opens straight on that line's editor, the playhead at the line's start (as built). ‹ goes back to Lines.
   - An overlay block: the Overlay row opens with that item selected, the playhead moved inside it, the box on the preview.
   - The cover mark (diamond on the filmstrip's top edge): Cover opens.
6. **Blocks too narrow to aim at** (a long take at the widest zoom, blocks under 12 pt): a tap there does not guess a line. It opens Captions on **Lines scrolled to the line at that time**; for overlays it selects the nearest item. Pinching in is the precise way, and the ruler now shows the zoom.
7. A tap on empty space in a lane that has blocks does what a tap beside the clip does: it ends Trim if Trim is on, otherwise nothing.

### 5.2 Trim

1. **Start**: tap the filmstrip or the Trim tile. The clip gets its white outline and saffron handles, the cut ends dim, the Trim tile wears its active face, the playback row turns to the original's time in tenths. The track **zooms out to its widest** unless the user pinched on this visit (as built, 2026-12-05).
2. **First use only**: the notice "Drag the ends of the clip to trim." shows over the preview's bottom while the clip stays selected. It shows on every selection **until the first trim is saved**, then never again (an app-wide flag). It fades on the first handle drag.
3. **Drag a handle**: the held bubble shows the time ("0:02.4"); the picture follows the edge. **Release saves at once**: the track settles so the handle's time is under the playhead, and the notice "Trimmed." with Undo shows for 5 s (10 with VoiceOver), as built.
4. **Too short**: a light haptic at the half-second minimum, and "The take needs at least half a second." (as built).
5. **Pinch during Trim** works; if the user pinches, leaving Trim keeps his zoom (as built).
6. **End**: tap the Trim tile again, the preview, the black beside the clip, or open any tool or block. VoiceOver: the escape gesture. The earlier zoom returns, unless he changed it.
7. **No visible buttons.** Start here and End here are VoiceOver actions on the handles (decision 5), and (recommended, open question 4) the same two words in a **long-press menu on each handle** for people who cannot drag precisely.
8. **Failure to save**: the alert "Couldn't apply Trim" (as built), the handles go back.

### 5.3 Covering panes: open, close, the keyboard

1. **Open** (a tile, a block, a lane): the pane rises from the bottom edge over the track and the strip, 0.3 s ease out (`PaneLayout.riseSeconds`). The preview and the playback row **do not move**. ✕ and ✓ ignore taps for 0.3 s (the built tap guard).
2. **Close** with ✕ or ✓: the pane slides down and the track is under it again, at the same zoom and position. A dropped change says "Captions changes dropped." with Undo (as built), in the notice place.
3. **Between Captions' tabs and the line editor**: the pane stays, only its content changes (as built).
4. **The keyboard**: in the line editor the keyboard (about 336 on 402 x 874) is taller than the whole pane (310 with the home area), so the words field would hide under it. The field **rides on the keyboard** the way Cover's text does (`CoverTextRider`): body and bar leave, the field sits on the keyboard with Done; Done brings them back. The preview stays visible above, showing the line live.
5. **Lost with the track**: in the line editor the block's edges no longer move in sight as Start and End step (AS-6 said "with the track in sight"; decision 3 overrides it). The preview shows the caption appear and leave, the steppers show the times, and Play this line checks it.

### 5.4 Cover: picking the moment with its own strip

1. The **frame strip** in the Layout tab shows the whole kept take at once (fitted to the width, no zoom, tiles 27 x 48 on 402), with a **white 2 pt frame round the chosen moment**.
2. **Drag anywhere on the strip** (or tap) moves the frame there; the preview shows that still at once; the playback row shows its time. A light haptic at the ends.
3. Opening Cover: the frame sits at the take's saved cover moment, or at the playhead if there is no cover yet (as built).
4. The strip is the only way to change the moment while Cover is open (the track is covered). Text and Color do not change the moment.
5. On a 30-minute take one strip pixel is about 4 s; fine choice is a VoiceOver swipe (one second each) or, recommended later, a drag that holds still for half a second and then moves slower (not drawn now).

### 5.5 Overlay (option A)

1. **Open** from the tile, a block or "+ Overlay": the strip cross-fades (0.2 s) into the Overlay row; the Music and Captions lanes dim to 40% and stop taking touches; the Overlay lane stays live.
2. **Nothing selected**: the notice "Tap an overlay to place it." shows once per visit.
3. **Add**: the Photos picker. While a file is copied, the Add tile becomes **Stop** with a progress ring round its icon (a tap stops it), and ✓ waits (as built). Done: the new item arrives Placed, 50% wide, centred, selected (`b-roll-on-screen/spec.md`), and the notice "Drag to move. Pinch to size. Drag a corner to crop." shows.
4. **Selected**: box and dots on the preview; block handles on the lane. Delete removes the selected item (disabled, `camText3`, when none is selected, so the row never moves).
5. **Snaps**: reaching Full says "Fills the frame. Pinch in to make it smaller."; the empty area says "Fills the empty area. Drag it out to place it." (the old gesture-line words, now notices when the snap happens or such an item is selected).
6. **Empty**: Add on the saffron face; the notice "Show a photo or video over your take. Your voice keeps playing." stays until Add is tapped or the row closes.
7. **Failures** ("Couldn't add this photo. Try another one.", no space, iCloud): an untimed notice with **Try again**, as the built failure row's words.

### 5.6 Frame and rotation

1. **Two fingers on the preview** pinch, drag and turn together. Within about 3 degrees of upright and each quarter turn the angle snaps with a light haptic (REV-17).
2. **The Rotate row**: the angle shown signed from -180° to 180° ("-2°", "90°"); **(-) and (+) turn by 1°**, hold to repeat (recommended, open question 4: two-finger turning needs a one-finger way, WCAG 2.5.1); the **90°** button turns a quarter clockwise.
3. **Reset** returns shape, zoom and rotation to the start (as built, now rotation too); disabled when nothing changed.
4. Corners a turn leaves empty stay black; captions, overlays and a dual take's window stay upright (REV-17).

### 5.7 The colour picker (Cover Color, Captions Color)

1. **Swatches over the picker** (decision 4): the preset discs in one row (28 in 44 cells, the white ring on the chosen one, as built).
2. **The picker**: a saturation and brightness area (saturation across, brightness down) and an upright hue slider at its right. A drag in either changes the colour live on the preview; the chosen swatch's ring moves to nothing while a custom colour is on.
3. Tapping a swatch after a custom colour drops the custom colour (the pane's ✕ still undoes the visit).
4. **Captions Color** on the Calm style: the built note replaces swatches and picker (Calm has no highlight).
5. The saved colour (one slot in the Cover row today) needs a new trigger, since the iOS picker sheet that "closed" is gone (open question 3).

### 5.8 Notices: one place for the whole page

The summary row that held notices is gone (decision 6). Recommended (open question 2): **one notice place for every state**: floating over the preview's bottom edge, 8 above the playback row, full width minus 32, at least 40 tall, on an opaque face (`camBg` with the `camControl` overlay, so its contrast never depends on the picture). It never moves the layout, and pane bodies never lose height for it.

| Kind | Examples | How long |
|---|---|---|
| Undo | "Trimmed." / "Captions deleted." / "Line deleted." / "Captions changes dropped." + Undo | 5 s, 10 with VoiceOver (as built) |
| Info | "Drag the ends of the clip to trim.", the Overlay gesture lines, the camera stop lines | 6 s, 10 with VoiceOver; Trim's first-use line as 5.2 |
| Question or failure | Overlay's empty sentence, "Couldn't add...", Cover's saved-colour question if kept | Until answered, replaced, or the pane closes |

- **One at a time**; a new one replaces the old one. **On page open** two can be due (a take that stopped, then a dual camera stop): they queue, the stop first.
- **With the keyboard up**: the notice sits 8 above the rider instead.
- **Over captions**: at the default bottom position a 40 tall notice can cover a caption for a few seconds. Accepted; the top of the preview is the fallback if the walk shows it bothers people.

### 5.9 Reduce Motion

- Panes appear and leave with a **0.15 s cross-fade**, no rise.
- The Overlay row cross-fades as it does without Reduce Motion (a fade has no movement).
- The ruler-tap glide, the Trim settle, the zoom-out on Trim and every snap are **cuts**.
- The listen rings jump (as built). Handles appear at once.

---

## 6. Edge cases

Picked by severity, not exhaustively.

| Case | What happens |
|---|---|
| **Empty**: no captions, no overlays | "+ Captions" and "+ Overlay" bars; the preview size is the same as with full lanes |
| **Empty**: Music not built | 36 of black kept (5.1 point 4) |
| **Loading**: page opening | The preview black until the first frame; filmstrip tiles on the `camControl` face until made (as built); ruler and lanes drawn at once from the take's data |
| **Loading**: captions being made with the pane closed | The Captions lane shows its bar with "Generating captions… 40%" in `camText2`; a tap opens Lines with the ring; the Captions tile keeps its ring (as built) |
| **Loading**: an overlay copying | The Add tile is Stop with its ring; the item's block in the lane shows the same ring; ✓ waits |
| **Error**: a trim not saved | Alert "Couldn't apply Trim", handles return |
| **Error**: a pane not applied | The built alert per pane, the pane stays open |
| **Error**: an overlay not added | Untimed notice with Try again (5.5 point 7) |
| **Error**: frames for the strip cannot be made | Plain `camControl` faces; the track still scrubs and trims; Cover's strip shows faces too and still picks a time |
| Very short take (under 3 s) | The track opens at its widest; Trim's minimum notice stops the handles |
| 30-minute take, 400 lines | Ruler in minutes at the widest; narrow blocks per 5.1 point 6; VoiceOver per section 7 |
| Landscape take | 16:9 picture letterboxed in the same fixed preview (402 x 226 on 402 x 874) |
| Dual take | Layout tile in the strip (seven tiles once Music lands: the strip scrolls; on the SE the sixth tile shows half cut, which tells it scrolls) |
| Dual take whose camera stopped | One-time notice on the first open; in the Layout pane the same line as a notice each time it opens, not in the body (2.3) |
| Take stopped by the 9-minute limit or a call | Its line ("kept" words, as built) becomes a one-time notice on the first open, queued before the dual one |
| An overlay wholly in a cut end | Its block stays in the dimmed cut area during Trim; outside Trim it is not shown (as built "Outside the trim") |
| iOS 18 phones | The bar is 48, so the preview is 6 taller; nothing else changes |

---

## 7. VoiceOver and accessibility

### 7.1 Reading order, no tool

1. Close, "Take 1" (heading), Export.
2. The preview (as built).
3. The notice, when one shows (also announced when it appears).
4. The time, Play, Full screen.
5. **Track** (one adjustable element, "Track, 0:20 of 1:10", as built). The ruler is hidden; it repeats the track's value.
6. **The clip**: "Clip, 0:00 to 1:10", button, hint "Double-tap to trim."
7. **Overlay lane**, **Music lane** (when built), **Captions lane** (7.2).
8. The tool tiles, as built ("Overlay" for the old B-Roll tile).

### 7.2 Lanes: one element each (recommended change to record 0060)

Today every block is its own button after the track, with rotors. With 400 lines, a swipe-through user meets 400 buttons before the tools. Proposed: **each lane is one adjustable element**.

| Lane | Label | Value | Swipe up / down | Double-tap |
|---|---|---|---|---|
| Overlay with items | Overlays | "Overlay 1 of 3, photo, 0:04 to 0:09" | Next or previous item, the playhead moves to it | Opens it in the Overlay row, selected |
| Captions with lines | Captions | "Line 3 of 42, Hi, I'm Dimas, 0:06" | Next or previous line, the playhead moves | Opens that line's editor |
| Empty | **Add overlay** / **Add captions** (buttons) | | | Opens the tool. Hints: "Choose a photo or video from your library." / "Sayfie listens to your take on this iPhone." |
| Captions, listening | Captions | "Generating captions, 40 percent" | | Opens Lines |

### 7.3 Trim handles

- **Start handle**: "Start of clip", value "0:02.4", adjustable (swipe up or down moves a tenth, as built hint "Swipe up or down to move. Your original take stays whole."), custom action **"Start here"** (the start moves to the playhead).
- **End handle**: "End of clip", value, adjustable, action **"End here"**.
- After a move: "Trimmed. Undo available." The escape gesture ends Trim, focus returns to the Trim tile (as built).

### 7.4 Overlay

- Tile and pane name: **"Overlay"**. The row: "Overlay" (heading, not visible, so the row has a name), Cancel, Add ("Add from Photos" as the spoken label), Delete ("Delete overlay 1"), Apply.
- Preview element: "Overlay 1, placed" with the built value and actions (`b-roll-on-screen/spec.md` 9.1, "B-roll" read as "Overlay"); crop element "Crop, overlay 1".
- Rotor name, if rotors stay: "Overlays".

### 7.5 Other new controls

| Control | Label | Value | Traits |
|---|---|---|---|
| Cover frame strip | Cover moment | "0:12 of 1:10" | Adjustable, a second per swipe |
| Cover text size slider | Text size | "Medium" | Adjustable; the small and large A hidden |
| Colour area | Saturation and Brightness (two adjustable elements on the same area) | "80 percent" | Adjustable, 5% per swipe |
| Hue slider | Hue | the nearest colour name, "Blue" | Adjustable |
| Rotate | Rotation | "minus 2 degrees" | Adjustable 1° per swipe; the visible (-) and (+) are "Turn left" and "Turn right" |
| 90° button | Turn 90 degrees | | Button |
| Ruler tap | (none; the track's element already moves the playhead) | | |

### 7.6 Targets and contrast

- **Lanes are 36 tall**, under the 44 rule the page otherwise keeps. Accepted because the founder set 36 for the height budget, and every block has a 44 way in: Lines rows, the Overlay row, the tiles, VoiceOver. WCAG 2.5.8 (AA, 24 pt) is met.
- **The trash in Captions' tab row** reached 4 above the row into the track's empty bottom; now that space is the playback row, whose Full screen target (44 in a 36 row) reaches 4 into the pane at the same right edge. The trash's 44 target should reach **0 up and 8 down** instead.
- **Contrast**: "+ Overlay" and "+ Captions" in `camText2` on black (above 11 : 1); never `camText3` for words (4.41, under 4.5). Dimmed lanes in Overlay are inactive and hidden from VoiceOver (exempt under 1.4.3). The notice face is opaque, so its 9.86 and 5.32 (Undo) hold over any picture. Handles `accent` on black pass 3 : 1.

---

## 8. Copy

New or changed (English, short, in the voice of `brand.md`: plain, encouraging):

| Where | Words |
|---|---|
| Top bar | **Export** (no icon) |
| Tool tile, pane, VoiceOver | **Overlay** (was B-Roll) |
| Empty lanes | **+ Overlay**, **+ Captions** (later **+ Music**); VoiceOver "Add overlay", "Add captions" |
| Captions lane while listening | Generating captions… 40% |
| Trim, first use | Drag the ends of the clip to trim. |
| Trim, saved | Trimmed. / Undo |
| Trim handles, VoiceOver | Start of clip, End of clip; actions Start here, End here |
| Overlay row | Add, Stop, Delete |
| Overlay notices | Tap an overlay to place it. / Drag to move. Pinch to size. Drag a corner to crop. / Fills the frame. Pinch in to make it smaller. / Fills the empty area. Drag it out to place it. / Show a photo or video over your take. Your voice keeps playing. |
| Overlay names | Overlay 1, Delete overlay 1, Overlay 1 added., "There's no free stretch of 1 second left. Shorten or remove an overlay first.", "Overlays can't overlap." |
| Cover tabs | Layout, Text, Color |
| Cover Layout hint | Drag and pinch the picture to crop it. |
| Frame | Rotate, 90°, Reset, hint "Pinch, drag or turn the video." |
| Export sheet, first line | Stored only on this iPhone. Saving to Photos keeps a copy. (moved, words unchanged) |
| Dual stop notice | The built `DualStop` lines, unchanged ("The back camera stopped at 0:42. After that, only your face shows.") |

**Removed from the page**: the summary ("12 sec · 51 KB · 720p"), the Favorite star, "Stored only on this iPhone..." under the track, Trim's visible Start here and End here, "Scroll the track to pick the moment.", the Overlay pane's gesture line as a row, the size slider's "Size" label.

Spelling: "Color", as the app shows today (`cover-tabs/spec.md` question 6 is still the founder's to settle).

---

## 9. Notes for Gilfoyle (not founder questions)

- **The covering body is one constant, 228**, so `PaneLayout.stageHeight` and its share and minimum go; the stage height comes from the screen minus fixed parts. A pane is never measured per phone again.
- **`TrackLanes` changes order and size**: ruler, filmstrip, Overlay, Music, Captions; 36 lanes; no thin or hidden forms (a lane is empty, live, or dim).
- **AS-6 "with the track in sight"** and REV-16's "B-Roll's block handles sit on the track while its pane is open" (still true) need the record's wording; AS-6 is superseded for the line editor by decision 3.
- **The in-pane notice row** (captions-tabs v2 and v3 section 10, cover-tabs' question in the notice slot) moves to the preview if open question 2 is accepted.
- **Lanes as one VoiceOver element each** (7.2) replaces the blocks-as-buttons and rotors of record 0060; the built UI tests that find blocks by button will change.

---

## 10. Open questions for the founder

1. **Overlay's pane does not fit in the tool strip's 80 pt.** Recommended: one 80 pt row (✕, Add, Delete, ✓), with the hints shown as short notices over the picture, like CapCut's toolbar for a selected overlay. The other way: let the Overlay pane also cover the Music and Captions lanes, which leaves room for today's pane but hides where the captions fall while you time an overlay.
2. **Where notices go now that the summary row is gone.** Recommended: one place for every screen, floating over the bottom of the picture just above Play ("Trimmed. Undo", the Trim hint, "Captions deleted. Undo"). Pane bodies then never shrink for a notice; without this, Cover's Layout and both Color tabs would scroll whenever a notice shows. The cost: a notice can cover a caption for a few seconds.
3. **The saved colour, with the picker always on screen.** Today "Save this color for next time?" appears when the iOS picker sheet closes; that moment no longer exists. Recommended: keep one saved slot as the first swatch, shared by Cover and Captions; tap the empty "+" slot to save the colour you made, long-press a filled slot for "Replace" or "Remove". The other way: drop the saved colour.
4. **Ways that do not need a drag or two fingers** (WCAG 2.5.1 and 2.5.7, AA). Recommended, all invisible or small: a long-press on a trim handle shows "Start here" or "End here"; Frame's angle gets (-) and (+) for 1 degree next to the 90-degree button; a tap on the ruler moves the playhead there. Without them, people who cannot drag precisely can trim and rotate only with VoiceOver.
5. **Frame's pane with rotation needs 8 pt it does not have.** Recommended (A): the shape tiles go from 72 to 56 tall (ratio and Reels/Feed/YouTube kept) and Zoom fits on one line, so everything shows. The other way (B): keep the tiles, show "Pinch, drag or turn the video." once as a notice instead of a line, and put Reset next to the 90-degree button.
