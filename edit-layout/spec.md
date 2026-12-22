Edit page layout, the visual spec for engineers after the second grill (2026-12-06): every choice applies at once with Undo and Redo in the playback row, a sharp 196 pt track, a 64 pt tool strip that a tool swaps for its own 64 pt bar, and sub-tool panes over the track only.

**Status:** approved by the founder on 2026-12-06 ("ok"), with the saved colour slot and the ways without a drag (long press on a trim handle, a tap on the ruler, Rotate's 1° steps); reviewed by Gilfoyle.

Related: [[ux]] (`design/edit-layout/ux.md`, its "Amendment 2026-12-06, second grill" at the top says which parts still hold), [[decisions]] (`eng/decisions.md`, "2026-12-06 - The Edit page works like CapCut's: apply at once, one Undo, tool bars at the bottom", and the entry before it), the earlier specs this one changes: `design/edit-page/spec.md`, `design/captions-tabs/spec.md`, `design/cover-tabs/spec.md`, `design/b-roll-on-screen/spec.md`, `design/dual-camera/spec.md` (5.3 Layout).

Mockups are HTML/CSS rendered to PNG with headless Chrome (pen.dev is retired). 1 CSS px = 1 pt. Phones at 3x, the board at 2x.

## 1. Files

| File | What it shows |
|---|---|
| `exports/01-no-tool.png` | 402 x 874, no tool: the time on the ruler's left end, filmstrip, Overlay lane (2 blocks), Captions lane (the playing block in saffron), the empty Music room; Undo lit, Redo dim |
| `exports/01b-no-tool-se.png` | 375 x 667, a fresh take: empty lanes "+ Overlay" and "+ Captions", Undo and Redo both dim |
| `exports/01c-no-tool-pro-max.png` | 440 x 956, no tool |
| `exports/02-trim.png` | Trim: its tile selected, widest zoom, square saffron handles, the one-time notice "Drag the ends of the clip to trim." |
| `exports/02b-undone.png` | After Undo: "Undone: Trim" in the notice place, Undo and Redo both lit |
| `exports/03-captions.png` | Captions open with no pane: the Captions bar, the track in view, the Overlay lane at 40% |
| `exports/03a-captions-style.png` | Captions, Style selected: its pane over the track (three StyleStrip tiles) |
| `exports/03b-captions-color.png` | Captions, Color selected: saved slot empty ("+"), ten presets, saturation and brightness area, upright hue slider |
| `exports/03c-line-editor.png` | The line editor over the track and the bar, "‹ Lines" at its top |
| `exports/03d-captions-generating.png` | Captions on a take with no captions: Lines opens by itself with the 64 pt ring at 40%; Delete dim |
| `exports/03e-captions-se.png` | 375 x 667, Captions open: the bar runs 27 past the edge, Delete cut about in half under the fade |
| `exports/04-cover-layout.png` | Cover, Layout: its own frame strip, Tall or Wide, Crop; Play dim; Save at the bar's end |
| `exports/04b-cover-text.png` | Cover, Text: field, five styles, size rail between a small A and a large A |
| `exports/04c-cover-color.png` | Cover, Color: saved slot filled and chosen, six basics, picker |
| `exports/05-frame-shape.png` | Frame, Shape: four shape tiles, Zoom on one row, the pinch hint |
| `exports/05b-frame-rotate.png` | Frame, Rotate: the 1° stepper and 90°; the video turned -4° with black corners |
| `exports/06-overlay-selected.png` | Overlay with one selected: box and corner dots on the preview, handles on its block, Captions lane at 40%, the gesture notice |
| `exports/06b-overlay-empty.png` | Overlay with nothing added: "+ Overlay" lane, Delete dim, the empty notice |
| `exports/07-layout-dual.png` | Layout for a dual take: its panel open at once, the camera-stop notice at the preview's top |
| `exports/08-export-sheet.png` | Export sheet, first line "Stored only on this iPhone. Saving to Photos keeps a copy." |
| `exports/09-board-preview-heights.png` | Board: four phones with the preview height marked; today (440 / 292) against new (428 / 428) at 402 x 874 |
| `mockup/lib.mjs`, `mockup/screens.mjs`, `mockup/build.mjs` | The source. `node design/edit-layout/mockup/build.mjs` rebuilds every PNG and prints the checks. It also lays out every pane on the SE and measures it there, without exporting it |
| `mockup/symbols.swift` | Checks and renders every SF Symbol used (48, all exist) |

## 2. Geometry

Fixed parts, top to bottom: top safe area, top bar 54, **preview (takes the rest)**, playback row 36, track 196, tool strip or tool bar 64, bottom safe area. A sub-tool pane lies over the track, so nothing above the track moves, ever.

| Phone | Top safe | Preview | Bottom safe | Preview share | Picture (9:16) | iOS 18 preview |
|---|---|---|---|---|---|---|
| 375 x 667 (SE) | 20 | **297** | 0 | 45% | 167 x 297 | 303 |
| 390 x 844 | 47 | **413** | 34 | 49% | 232 x 413 | 419 |
| 402 x 874 | 62 | **428** | 34 | 49% | 241 x 428 | 434 |
| 440 x 956 | 62 | **510** | 34 | 53% | 287 x 510 | 516 |

The first draft (80 strip) was 16 lower on every phone. Today at 402 x 874 (the built app): 440 with no tool, 292 with any pane open. New: 428 always.

`build.mjs` measured every rendered screen, at 402 x 874 and again on the SE for every pane:

| Check | Result |
|---|---|
| Preview | 297 / 413 / 428 / 510 on every screen, as the table |
| Track | 196 |
| Strip and every tool bar | 64 above the home area, at the same top |
| Strip and bar items | every one 56 x 52, no label wider than its item (Bold included) |
| Sub-tool pane | 196, its top on the track's top |
| Line editor | 260 above the home area (44 back row + 216 body) |

All pass; nothing was shrunk to fit.

## 3. Tokens

Colours are the existing camera tokens: black `#000`, camBg `#1A1A1A`, camText `#FFF`, camText2 white 79%, camText3 white 45%, camControl white 18%, camLine white 16%, accent `#F0B449`, accentInk `#2E2008`, rec `#E1573A`. Radii: 8 (controls), 4 (notice, small tiles). **The track has no radius at all.**

| Token | Value | Use |
|---|---|---|
| `noticeFace` | `#434343` (camControl over camBg, flattened, opaque over the picture) | Notice background |
| `laneBlock` | `#2E2E2E` | Overlay and caption blocks |
| `dimmedLane` | opacity 0.4 | A lane the open tool does not edit |
| `itemSelected` | glyph and label in accent, label Bold (others SemiBold), no face | The open tool's tile, the open sub-tool's icon (founder and Gilfoyle, 2026-12-06) |
| `itemWidth` | 56 | Every item in the strip and in every bar; fits the longest label, "Captions" (48.7 at Bold 11), with 3.6 each side |

## 4. Components

### 4.1 Playback row (36)

| Part | Place | Glyph |
|---|---|---|
| Full screen | 44 x 44 at left 6 | `arrow.up.left.and.arrow.down.right` 18, camText |
| Play | 44 x 44, centred | `play.fill` 20, camText (camText3 while Cover is open) |
| Undo | 44 x 44, right edge 50 | `arrow.uturn.backward` 20 regular |
| Redo | 44 x 44 at right 6 | `arrow.uturn.forward` 20 regular |

Undo and Redo are camText with a step to take, camText3 and disabled without one. They stay in place on every screen, the line editor included.

### 4.2 Track (196, sharp)

- **Ruler 0 to 20:** labels Plus Jakarta Sans SemiBold 11, tabular, camText2; major tick 1 x 6, minor 1 x 3 (camText3). Steps by zoom (pt per second): 48 or more 1 s / 0.5 s, 24 or more 2 s / 1 s, 10 or more 5 s / 1 s, 4 or more 10 s / 5 s, else 60 s / 10 s. Default 32 pt/s; widest = (width - 32) / length.
- **Time tag** at the ruler's left end: 20 tall, padding 16 left and 8 right, black. "0:09" SemiBold 12 tabular camText, " / 0:24" camText2; tenths ("0:12.0") while trimming or in the line editor. A 16 pt fade from black to clear at its right edge, so a ruler number passing under it fades out instead of being cut. It sits above the ruler and below the playhead. Width 86 ("0:09 / 0:24") to 97 ("0:12.0 / 0:24").
- **Filmstrip 24 to 80:** 56 tall, square ends.
- **Lanes 36 each:** Overlay 84 to 120, Captions 120 to 156, Music room 156 to 192 (empty until Music ships), 4 spare.
- **Blocks:** 30 tall, inset 3 in the lane, square, `laneBlock`. Caption blocks 2 pt apart (1 pt off each end). Overlay block: thumbnail 28 x 24 at left 4, then its number SemiBold 15 camText. Caption block: its words SemiBold 15 camText, clipped; the block under the playhead is accent with accentInk words.
- **Empty lane:** a 24 tall bar, 1 pt dashed camText3, square, the clip's length; "+ Overlay" / "+ Captions" (plus 10, SemiBold 12 camText2) pinned 8 inside the visible start.
  Changed by the founder on 2026-12-07: the Overlay lane shows the plus and the `photo` glyph (12, camText2) with no word, VoiceOver "Add overlay"; the Captions lane keeps "+ Captions".
- **Generating:** the same bar in the Captions lane with a 14 pt ring and "Generating captions… 40%".
- **Playhead:** 2 pt white on a 4 pt black, from the ruler's top to the Captions lane's bottom (156).
- **Selected overlay block:** 2 pt white frame, square saffron handles 14 x 34 on both ends (ink grip 2 x 12).

### 4.3 Trim (on the filmstrip, no bar)

- The Trim tile takes `itemSelected`; the strip stays (no bar for Trim).
- Handles 14 x 60, accent, square, ink grip 2 x 18, outside the kept range. Kept range: 2 pt white lines on the filmstrip's top and bottom. Cut ends: black 65%.
- Opens at the widest zoom with the whole clip selected. A release is one Undo step; no notice after a trim.

### 4.4 Tool strip (64)

- camBg, 64 plus the home area. Items **left-aligned** from x 4, each `itemWidth` 56 x 52, 6 from the top, no gap. Never centred, never spread; a new tool goes at the right.
- Item: glyph 22 regular in a 24 box, 4 gap, label Plus Jakarta Sans SemiBold 11 / 14 camText2; the open tool's glyph and label in accent and its label Bold (`itemSelected`), with no face.
- **No saffron face and no dot** for a tool that is in use but not open; the lanes show it.
- Tiles: Trim `scissors`, Captions `captions.bubble`, Cover `photo`, (Layout `rectangle.inset.bottomtrailing.filled` for a dual take), Frame `crop`, Overlay `photo.on.rectangle.angled`. Five until Music ships, no disabled Music tile.
- A row wider than the screen scrolls sideways; a 28 pt fade from clear to camBg sits on the right edge while it does.

### 4.5 Tool bar (64, in the strip's place)

```
| <<  |  sub   sub   sub   sub   sub  |  end      (scrolls past the edge)
4 44  9   56    56    56    56    56   9   56
```

- camBg, 64 plus the home area, items 6 from the top as in the strip.
- **"<<"** `chevron.left.2` 18 semibold camText in 44 x 52 at x 4; it closes the tool (and any pane). No name, no ✓. It stays put when the bar scrolls.
- A hairline 1 x 28 camLine, 4 each side (9 in all), after "<<". Sub-tools start right after it, left-aligned, 56 each, no gap.
- The end action (Captions Delete, Cover Save) is **the last item, after another hairline**, in line with the others, not pinned to the right edge.
- Selected sub-tool: accent glyph and label, label Bold, no face. An item with nothing to act on: camText3, disabled.
- The part after "<<" scrolls sideways when it runs past the screen's right edge, with the same 28 pt fade.

| Tool | Sub-tools (glyph) | End | Row width |
|---|---|---|---|
| Captions | Lines `text.alignleft`, Style `textformat`, Text `textformat.size`, Layout `rectangle.bottomhalf.inset.filled`, Color `paintpalette` | Delete `trash` (camText3 while there are no captions) | 402 |
| Cover | Layout `aspectratio`, Text `textformat`, Color `paintpalette` | Save `square.and.arrow.down` | 290 |
| Overlay | Add `photo.badge.plus` (VoiceOver: "Add overlay"), Delete `trash` (camText3 with nothing selected) | none | 169 |
| Frame | Shape `aspectratio`, Rotate `rotate.right`, Reset `arrow.counterclockwise` (an action, not a pane) | none | 225 |
| Layout (dual) | Layout, selected, its panel open at once | none | 113 |
| Trim | no bar: the Trim tile selected in the strip | | |

Which rows scroll (row width against the screen; the strip of 5 is 284, of 6 is 340):

```
row             375 (SE)      390          402          440
strip, 5        fits          fits         fits         fits
strip, 6 dual   fits          fits         fits         fits
Captions bar    scrolls 27    scrolls 12   fits (402)   fits
Cover bar       fits          fits         fits         fits
Frame bar       fits          fits         fits         fits
Overlay bar     fits          fits         fits         fits
Layout bar      fits          fits         fits         fits
```

Only the Captions bar scrolls, on the SE (Delete shows 29 of its 56, under the fade, 03e) and on 390 x 844 (Delete shows 44 of 56). At 402 x 874 it fits exactly, Delete ending on the screen's edge (03b).

Delete is camText2 like every item, not rec: it is one Undo away, and a red icon sitting in the bar all the time is loud.

### 4.6 Sub-tool pane (196, over the track only)

- Top on the track's top, 196 tall, camBg, a 1 pt camLine on its top edge. No header, no name, no ✓ or ✕.
- The bar stays below it, so switching sub-tool is one tap. A tap on the selected icon closes the pane; the track is back with the tool still open. "<<" closes both.
- Every change applies at once to the preview. The playback row (with Undo and Redo) stays above.
- Content per pane, measured at 402 and on the SE:

| Pane | Content (top pad, parts, bottom pad) | Needs of 196 |
|---|---|---|
| Captions, Lines | the list of captions-tabs v3, the current line centred | scrolls |
| Captions, Lines while listening | ring 64 (stroke 4, accent on camControl, "40%" SemiBold 15 inside), 12, "Generating captions…" Medium 13 camText2, centred in the 196 | 196 (centred) |
| Captions, Style | 16, three tiles 72 x 48 (radius 4, camControl, chosen 2 pt accent ring) with names under them (6 gap), 12 | 98 |
| Captions, Text and Layout | captions-tabs v3 bodies, unchanged | 136 |
| Captions, Color | 8, title row 16, 8, swatch row 44, 8, picker 100, 8 | 192 |
| Cover, Layout | 12, frame strip 48, 12, Tall or Wide 30, 12, Crop row 30, 12, hint 16, 8 | 180 |
| Cover, Text | 12, field 40, 12, styles 40, 12, size rail 44, 4 | 164 |
| Cover, Color | 8, swatch row 44, 8, picker 124, 8 | 192 |
| Frame, Shape | 12, shape tiles 56, 12, Zoom row 44, 8, hint 16, 12 | 160 |
| Frame, Rotate | 12, Rotate row 44, 8, hint 16 (one line at 402, two on the SE), 12 | 92 |
| Layout (dual) | 12, tiles 72, 12, Size 30, 12, the line (one line at 402, two on the SE), 12 | 165 (180 on the SE) |

### 4.7 Line editor (over the track and the bar)

- Top on the track's top, to the screen's bottom: back row 44 + body 216 + home area.
- Back row: "‹" `chevron.left` 18 plus "Lines" SemiBold 14, camText, a 44 tall target at left 4; it returns to the Lines pane.
- Body: Words field 40, START and END steppers, Play this line and Delete line (36 each): 208 of 216.
- The keyboard: the Words field rides on the keyboard as before (ux.md 5.3, item 4).

### 4.8 Notice

- At the preview's top: 8 under the top bar, left and right 16, above the picture. `noticeFace`, radius 4, shadow 0 2 10 black 45%, padding 10 x 14, min height 40; words SemiBold 13 camText, wrapping (53 tall at two lines).
- **No action button** in any notice; Undo lives in the playback row.
- After Undo or Redo: "Undone: Trim" / "Redone: Trim" (the step's tool name), the same face, VoiceOver says it.

### 4.9 Colour picker, Cover frame strip, Frame rows, stepper

Unchanged from the first draft:

| Part | Size |
|---|---|
| Swatch row | 44 tall; swatch 28 in a 44 cell; chosen ring 36, 2 pt white; saved slot first (empty: 28, 1.5 dashed camText2, plus 12), a 1 x 24 divider, the presets; a 28 fade at the right when it scrolls |
| Picker area | saturation across, brightness down, radius 4; 100 tall in Captions, 124 in Cover |
| Hue slider | upright, 24 wide, 16 right of the area, red at the top; knobs 22 with a 2.5 white ring |
| Cover frame strip | 48 tall, 16 in from each side, 14 frames; moment box 31 x 52, 2 pt white plus 1 pt black inside and out |
| Shape tiles | 56 tall, gap 8; glyph and ratio on one line (SemiBold 13), the use under it (Medium 11 camText2); chosen 2 pt accent ring, glyph in accent |
| Zoom row | 44: name 56, rail with a mark at 100%, value 44 |
| Rotate row | 44: name 56, stepper, 90° button (`rotate.right`) at the right |
| Stepper | 124 x 28, camControl, radius 8; minus and plus 32 wide, value SemiBold 15 tabular |

## 5. States

- **No tool:** the strip, 5 tiles (6 for a dual take). Undo and Redo lit or dim by the history.
- **A fresh take:** empty lanes "+ Overlay" and "+ Captions"; a tap opens that tool.
- **Trim:** 02. The first open shows the hint notice once; after that, no notice.
- **Undo or Redo tapped:** 02b. The step is reversed on the preview and the track; "Undone: <tool>" shows for 2 s (4 s with VoiceOver, the designer's proposal), replacing any notice.
- **Captions, no pane:** 03. The Overlay lane dims to 40%; the Captions lane stays live (a block tap opens the line editor).
- **Captions on a take with no captions:** 03d. Lines opens by itself with the ring; Delete is dim. When the captions arrive the ring gives way to the list.
- **Cover open:** Play dim (the preview shows the cover still), the time reads the cover's moment, Save at the bar's end, Export stays at the top.
- **Overlay:** 06 (one selected: Delete lit) and 06b (none: "+ Overlay" lane, Delete dim, the empty notice). The Captions lane and Music room dim to 40%.
- **Layout (dual):** the panel opens with the tool; the camera-stop notice when the take has one.
- **Export sheet:** the page dims to black 45% under it.
- **History:** one tap or one finished gesture is one step (one slider drag, one handle release). It lives while the Edit page is open and is dropped when the user leaves.

## 6. Responsive behaviour

- Only the preview changes height. Track, strip, bars, panes and the line editor are the same on every phone.
- Every pane fits its 196 on the SE and at 402 (table 4.6); the line editor needs 208 of 216.
- Item widths never change with the phone; a row that does not fit scrolls sideways (table in 4.5): only the Captions bar, on the SE and on 390 x 844.
- Dynamic Type: pane bodies scroll (rule from 2026-11-05); strip and bar labels stop at xxxLarge and use the Large Content Viewer; the time tag stops at xxxLarge.

## 7. Differences from the first draft and the earlier specs

- **Apply at once:** no ✕, ✓ or pane name anywhere, no "Trimmed. Undo" or "Captions changes dropped." notices. Undo and Redo in the playback row replace them.
- **Playback row:** full screen moves to the left, Undo and Redo take the right, the time moves to the ruler.
- **Track:** every radius goes to 0; caption blocks 2 apart (was 1).
- **Strip:** 80 to 64, items 56 x 52 with 11 labels, left-aligned; the open tool in accent with a Bold label and no face; no applied colour, no dot, no ring on Captions while generating (the lane shows progress).
- **Bars:** the same 56 items, left-aligned after "<<"; Delete and Save are the last item after a hairline, not pinned right. Overlay's "Add overlay" shows as "Add" (VoiceOver keeps "Add overlay").
- **Panes:** cover the track only (196), not the track and the strip (228 body plus a 48 bar); no tab rows, the bar's icons are the tabs.
- **Overlay:** the 80 row with ✕, Add, Delete and ✓ becomes the 64 Overlay bar (Add overlay, Delete).
- **Frame:** one pane becomes Shape and Rotate; Reset moves into the bar.
- **Cover:** Save moves from the top bar into the Cover bar; the top bar keeps Export.
- **Layout (dual):** the tiles stay 72 (80 in dual-camera 5.3), in 196.

## 8. Contrast (WCAG, printed by build.mjs)

| Pair | Ratio |
|---|---|
| "+ Overlay" / "+ Captions", ruler numbers, the time tag's length: camText2 on black | 12.74 |
| Dashed lane edge: camText3 on black (non-text) | 4.41 |
| Undo and Redo: camText on black (non-text) | 21.00 |
| Notice words: camText on `#434343` | 9.89 |
| Trim handles: accent on black (non-text) | 11.33 |
| Block words: camText on `#2E2E2E` | 13.58 |
| Playing block: accentInk on accent | 8.54 |
| Strip and bar labels (11): camText2 on camBg | 11.16 |
| Selected item label (11) and glyph: accent on camBg | 9.39 |
| "<<": camText on camBg (non-text) | 17.40 |
| Export pill: `#1A1A1A` on white | 17.40 |
| Dimmed lane words at 40%, disabled Undo, Redo and bar items (exempt) | 3.66 to 4.47 |

Accent against the unselected camText2 is only 1.19 in lightness, so colour alone would not mark the selection (WCAG 1.4.1). The selected label is also Bold (others SemiBold), and VoiceOver gets the Selected trait.

## 9. Known doubts

- The ruler number that passes under the time tag fades through 16 pt; at the widest zoom (Trim) the first number ("0:05") is mostly hidden.
- At the widest zoom caption blocks are too short for their words and show as empty grey blocks.
- A notice covers the top 48 to 61 pt of the preview; in 07 it clears the dual take's top windows.
- Frame's Shape and Cover's Layout use the same `aspectratio` glyph, in different bars.
- Bold against SemiBold at 11 pt is a small difference; the walk on a phone will tell whether it reads.
