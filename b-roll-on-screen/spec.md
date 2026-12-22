B-roll on screen UI spec (2026-12-05): a b-roll is placed, sized, cropped and snapped on the preview itself; the B-Roll pane shrinks to Add from Photos, one gesture line and Delete.

**Status: approved by the founder on 2026-12-06 ("1. ok"), with the recommendations to the open questions 1 to 4; reviewed by Gilfoyle.** Drawn as HTML/CSS mockups rendered to PNG with headless Chrome (pen.dev is retired since 2026-11-23). Nothing in `repo/` changed and no `.pen` file was opened.

# B-roll on screen - spec for engineers

Related: [[decisions]] (2026-12-05, "Captions in five tabs, B-roll placed on the screen", B-roll part), `design/b-roll/spec.md` and `ux.md` (the slice 14 design this replaces in part), `design/captions-tabs/` (the mockup method and the pinned Delete), `design/edit-page/spec.md` (tokens, the pane, the track), record 0070 (concept g: `BRollPlace`, the snap, VoiceOver on the preview).

All sizes are points at the Large text size unless a size is named. Where this file says nothing, `design/b-roll/spec.md` and the Edit page's spec still hold.

---

## 1. Files

| What | Where |
|---|---|
| Exports (phones at 3x, boards at 2x) | `design/b-roll-on-screen/exports/*.png` |
| Tokens, type, the page, the stage with the b-roll, the pane | `design/b-roll-on-screen/mockup/lib.mjs` |
| Screens, boards, contrast pairs | `design/b-roll-on-screen/mockup/screens.mjs` |
| Rebuild: `node design/b-roll-on-screen/mockup/build.mjs [id-prefix]` (prints the gesture line's height and width, then contrast) | `mockup/build.mjs` |
| SF Symbols, each checked to exist: `swift design/b-roll-on-screen/mockup/symbols.swift` | `mockup/assets/symbols/` |

## 2. Exports

| File | Shows |
|---|---|
| `01-new-placed.png` | A new b-roll as it arrives: Placed, 50% of the frame's width, its own shape, centred, selected, the four dots. The pane with Add from Photos, the gesture line, Delete |
| `01b-new-placed-small.png` | The same on the 375 x 667 phone |
| `02-crop.png` | Cropping: the top-left dot held and dragged in, the cut parts shown at 35% |
| `03-snap-full.png` | Pinched out past its largest: snapped to Full (no dots), the Full gesture line |
| `04-snap-empty-area.png` | Dragged over a split frame (1:1, take at the right edge): snapped into the empty area |
| `05-pane-states.png` | Every pane state: Placed, Full, Fills the empty area, none selected, adding, empty |
| `06-empty.png` | The empty pane |
| `07-no-selection.png` | B-roll on the take, none selected: it shows on the preview with no box |
| `00-board-gestures.png` | The dot and its touch area, the touch routing, crop in three moments, the Full snap (both rules), the empty-area catch band |

The phones are the captions-tabs pair: 402 x 874 (stage 292 high with the B-Roll pane open, the 9:16 frame 164 x 292) and 375 x 667 (stage 167, frame 94 x 167). The track is the B-Roll pane's 102 (`TrackLanes(captions: .thin, bRoll: .full)`).

---

## 3. What changes, in one table

| Before (slice 14, record 0070) | Now |
|---|---|
| A new item copies the layout of its nearest item | **Placed, 50% of the frame's width, its own shape (no crop), centred** (decision 1). Taller than the frame at that width: fitted to the frame's height. Shorter side under the smallest: grown to the smallest. A dual take's window is not avoided |
| Layout Full / Placed, Size, Fill, Starts, Length in an open row | **Gone.** Position and size on the preview, start and length on the track only |
| Item rows with thumbnail, detail and trash | **Gone.** The track's blocks are the list. The adding row and the failure row stay, under Add from Photos |
| Knobs on the box are inert | **Corner dots crop** (section 5) |
| Full is chosen in the pane | **Full is a snap**: pinched out past the edges (section 6). Saved Full stays Full |
| Fill the empty area is a button | **The empty area is a snap** on a drag, as built (section 7), with wider catch and release |

## 4. The pane

From top to bottom inside `PaneLayout`'s body (246 on 402 x 874, 240 on 375 x 667), the body a `ScrollView` as every pane:

1. **Add from Photos**, `EditButtonStyle .medium` (36), full width, 12 from the top, 16 gutters. `.secondary` normally, `.primary` on the empty pane, disabled while an add runs (as built).
2. **The adding row or the failure row**, when there is one, 0 to 4 under Add (as built, `design/b-roll/spec.md` 9 and 10).
3. **The gesture line**, 12 under the row above it.
4. **Delete**, pinned above the bar, only while an item is selected: Captions' Delete exactly (`.destructive`, `.small`, 30 drawn, centred in a 36 band, 44 to the touch, `trash` 14 and "Delete").
5. **The bar**: ✕, "B-Roll", ✓ (✓ disabled while adding, as built).

### 4.1 The gesture line

One line: a 15 pt glyph in `camText2` (regular weight; `rectangle.fill` and `rectangle.dashed` semibold), 5 gap, the words in `captionMedium` 12 `camText2`; items 12 apart; wraps only when the line does not fit (AX sizes).

| State | Glyph and words | Measured width |
|---|---|---|
| Placed, selected | `hand.draw` "Drag to move", `hand.pinch` "Pinch to size", `crop` "Crop at corners" | about 336, one line on the 343 of the small phone (rendered) |
| Full, selected | `rectangle.fill` "Fills the frame. Pinch in to make it smaller." | 258 |
| Fills the empty area, selected | `rectangle.dashed` "Fills the empty area. Drag it out to place it." | 262 |
| Items, none selected | `hand.tap` "Tap a b-roll to place it." | about 155 |
| Adding (the selection kept) | The selected item's line | |
| Empty | No line: "Show a photo or video over your take for a few seconds. Your voice keeps playing." then the primary Add (as built) | |

`BRollCopy` gets `gesturePlaced`, `gestureFull`, `gestureArea`, `gestureNone`; `gestureLine` (the track sentence), `layout`, `full`, `placed`, `fullLine`, `placedHint`, `placedLine`, `size`, `sizeLabels`, `fill`, `fillDone`, `frameLine`, `starts`, `length` and their labels go with the controls. "Drag to move" first because moving is what everyone tries; crop last because it is the least expected.

### 4.2 States

| State | Add from Photos | Line | Delete | Preview |
|---|---|---|---|---|
| Empty (06) | Primary | The empty sentence above Add | No | Nothing |
| Items, none selected (07) | Secondary | `hand.tap` line | No | The item under the playhead shows, no box. A tap on it selects it |
| Placed, selected (01) | Secondary | Placed line | Yes | Box and four dots |
| Full, selected (03) | Secondary | Full line | Yes | Box on the frame's edge, no dots |
| Fills the empty area, selected (04) | Secondary | Area line | Yes | Box on the area, no dots |
| Adding (05, panel 5) | Disabled | The selected item's | Yes, for the selected item | As its state |
| Couldn't add | Secondary | As its state | As its state | As its state |

Selecting a block on the track moves the playhead inside it (as built, `revealTime`), so a selected item is always on the preview. Delete deletes the selected item, the block and its file reference in the draft, and the selection clears; the pane's ✕ still undoes everything in the visit.

---

## 5. The selected b-roll on the preview

Shown only while the B-Roll pane is open, round the selected item. Layer order: take, black, b-roll (with its ghost under it while cropping), the dashed targets, captions, frame outline, selection box.

### 5.1 The box and the dots

| Part | Spec |
|---|---|
| Box | 1.5 white inside the item's edge, 1 black outside it (as built in `BRollSelectionBox`) |
| Dots (Placed only) | **12** white circles with a 1 black ring (14 in all), centred on the corners of the white line's middle. The built 8 pt knobs grow to 12 because they are now controls |
| Dot touch | **44 x 44** centred on the corner. When a side of the box is under 88, each dot's area is trimmed inside the box to a third of that side, so a touch in the box's middle third always moves it. The outer 22 is never trimmed |
| Full, Fills the empty area | The box only, no dots (section 6.4) |

### 5.2 Where a touch goes

1. One finger within a dot's area: **crop** from that corner.
2. One finger anywhere else on the stage: a drag **moves** the item (from where it is, never jumping to the finger); a tap puts its centre at the point tapped (as built, 0.2 s glide, a cut with Reduce Motion).
3. Two fingers anywhere on the stage: **pinch** to resize about the fingers (as built); a pinch also drags with the fingers' midpoint.
4. A touch pauses the playback first (as built).
5. With nothing selected, a tap on a b-roll shown on the preview selects it; anywhere else it does nothing.

A drag on a Full item does nothing (no target to move to, and it must not leave Full by accident).

### 5.3 Crop (decision 2, the dots)

| Rule | Spec |
|---|---|
| What moves | The held dot moves its two sides; the opposite corner and the picture stay still. Free shape, no ratio lock |
| Outward | A side stops at the picture's own edge and at the frame's edge (the box never leaves the frame, as built) |
| Inward | A side stops where the box's width or height reaches the smallest: a quarter of the frame's shorter side (`BRollPlace.usableShare`, as built for Size). Light haptic at the stop |
| While a dot is held | **The cut parts show**: the whole picture at **35% opacity**, clipped to the frame, under the box. They go when the finger lifts (02 and the board, section 2) |
| Kept | The crop stays through moves, pinches and both snaps; a pinch scales the cropped box; the largest and the smallest are computed on the cropped shape |
| Undo | The pane's ✕ (the whole visit), and VoiceOver's "Undo crop". No undo button: the founder kept the pane to Delete |

### 5.4 The data this needs

`BRollBox` gains a crop, the share cut from each side of the picture (`left`, `top`, `right`, `bottom`, 0 to under 1), and its `width` and `height` become the cropped box's. A new item has none. `.full` and `.fillsEmptyArea` keep the last free box (with its crop) so leaving a snap goes back to it; today only the pane visit remembers it (`placedBefore`). Both are a persisted schema change, so a versioned migration: Gilfoyle's call, not drawn here.

---

## 6. The Full snap (decision 3)

### 6.1 Catch

The pinch is measured as **reach**: the size the fingers ask for, as a share of the item's largest (1 = its cropped shape touching two opposite frame edges; it is drawn no larger than 1).

| The item's largest covers | Catches Full at | Why |
|---|---|---|
| 85% of the frame's area or more (a picture near the frame's shape, or cropped to it) | **reach 0.94**, just before its edges touch the frame's | "Near the frame's edges" literally |
| Less (a landscape photo in a tall frame) | **reach 1.15**, the fingers spreading 15% past the point it stopped growing | So a full-width band in a tall frame stays possible: that look is common and the founder's named risk is a snap fighting it |

From reach 1 (the largest, light haptic as built) to the catch, the **frame's edge shows as a dashed outline**: 1 white, dash 4 gap 3, 0.5 inside the edge. It is the target, so a user who stopped at the largest sees there is more. At the catch the item covers the frame (aspect fill, centred, as today's Full) with a **medium impact haptic** and VoiceOver says "Fills the frame."

### 6.2 Release

Pinch in until reach is **0.10 below the catch** (0.84 or 1.05). The item comes out at its largest in its last free box's crop (no crop for an item saved Full or never placed), centred where the fingers are, then follows them; light haptic. Lifting the fingers between catch and release leaves it Full.

### 6.3 Saved Full

An item saved Full stays Full (decision 3). Its pane line is the Full one; pinching in frees it as above.

### 6.4 No dots on Full

Full fills the frame by definition, so a crop would mean nothing until it leaves; showing dots would invite a drag that cannot work. The crop is remembered and comes back when it leaves Full. The box (1.5 white inside the frame's edge) still says what is selected.

---

## 7. The empty-area snap (decision 4)

Only over a frame with a usable empty area (a band at least a quarter of the frame's shorter side, `BRollPlace.emptyAreas`, as built).

| | Spec |
|---|---|
| Shown | While a finger is down on the preview: the area's dashed outline, 1 `camText3`, dash 4 gap 3 (as built). Hidden once the item fills it |
| Catch | A drag, a tap or a VoiceOver move puts the item's centre within **24 pt** of the area's middle line across the band (a 48 pt band). Built: 8, which a finger misses at this stage size. Medium impact haptic, "Fills the empty area." |
| Fill | The item fills the area (aspect fill, centred, as built) |
| Release by drag | The centre more than **40 pt** from that line (16 pt of hysteresis, so it does not flicker at the edge). It leaves in the shape, crop and size of its last free box, centred under the finger. Light haptic |
| Release by pinch | A pinch never catches the area (as built). A pinch in on a filled item frees it as a box in the area's shape, keeping what showed as its crop |
| Pinch out | Can catch Full by section 6 |
| No dots while filling | As Full. Leaving the area gives the dots back |

Catch and release are in stage points, not frame shares, because they are about a finger: on the 375 x 667 phone the 1:1 frame is 167, its empty area 73 wide, so the 48 pt band is most of it. That is intended: on a phone that small, filling the area is what almost every drag into it means.

---

## 8. Tokens

**No new token or colour.** Every part uses the Edit page's tokens (`lib.mjs` `C`).

| Part | Token |
|---|---|
| Gesture line | `camText2` on `camBg` (11.16 : 1) |
| Delete | `rec` on `camBg` (4.66 : 1), as Captions' |
| Dots, box | White with a black ring (21 : 1) |
| Full target outline | White, dashed (21 : 1 on black) |
| Empty-area outline | `camText3`, dashed (4.41 : 1 on black) |
| Cut-away ghost | The picture at 35% opacity (decoration, no text) |
| Haptics | Snap in: `.impact(weight: .medium)`. Snap out, frame edges, largest, smallest, a crop stop: `.impact(weight: .light)` (as built) |
| Motion | The tap's glide 0.2 s ease out; a snap in or out animates 0.15 s ease out; a cut with Reduce Motion. Drag, pinch and crop follow the finger |

Contrast is printed by `build.mjs` and all pairs pass.

---

## 9. VoiceOver

Gestures alone are not enough, so the preview keeps one element per job, after the track in the reading order.

### 9.1 The b-roll element (as built, extended)

Label "B-roll 1, placed" (or "full", "fills the empty area"). Value "50 percent, centre" as built, plus ", cropped" when it is. Actions, each listed only when it can do something:

| Action | Does | Announces |
|---|---|---|
| Move left, right, up, down | A tenth of the frame, catching the empty area within half of one (as built) | "At the left edge", "Fills the empty area." |
| Larger, Smaller | A tenth of the largest (as built). Larger at the largest is not listed; "Fill the frame" is | "Largest size.", "Smallest size." |
| Fill the frame | Full (the snap) | "Fills the frame." |
| Place in part of the frame | From Full or the area: its last free box, or 50% centred | "Placed, 50 percent, centre." |
| Fill the empty area | As built, when an area exists and it does not fill it | "Fills the empty area." |
| Delete | As the pane's Delete | "B-roll 1 deleted." |

### 9.2 The crop element (new)

Only for a Placed item: "Crop, B-roll 1", value "whole picture" or "left 28 percent, top 8 percent cut". Its frame is the box, reached by a swipe after the b-roll element. Actions: **Cut more from the left, right, top, bottom** (a tenth of the picture's side, stopping at the smallest: "Can't cut more."), **Undo crop** (whole picture, kept inside the frame). Two elements keep each action list short enough to scan.

### 9.3 The pane

Add from Photos, the gesture line read as one sentence ("Drag to move, pinch to resize, drag a corner dot to crop. Or use the actions on the b-roll."), Delete read as "Delete b-roll 1".

---

## 10. Responsive

- **Small phone (375 x 667)**: the stage is 167, the 9:16 frame 94 x 167, so a new b-roll is 47 x 31 and its four 44 pt dot areas cover it all; the middle-third rule keeps a move zone of 16 x 10, and a drag outside the box still moves it. The founder accepted crowded dots (decision 5). The gesture line fits in one line (rendered at 343).
- **Wider phones**: Add and the line follow the width; the stage rule is the Edit page's.
- **Landscape takes, other frames**: the same rules in that frame; catch and release stay in points.
- **Dynamic Type**: the gesture line wraps (items stay whole); Delete takes Captions' AX5 form; the body scrolls. The dots do not scale.
- **Reduce Motion**: the snaps and the tap are cuts.

---

## 11. For the build

- **Remove**: `BRollPlaceRows`, the open part of `BRollItemRow` and the item rows themselves, the Starts and Length steppers on the pane, `PaneSegmented`'s glyph and on-face options if nothing else uses them.
- **Keep**: `BRollAddingRow`, `BRollFailedRow`, Add from Photos, the lane (blocks, handles, drag, VoiceOver on blocks), `BRollPlace` (extended).
- **`BRollPlace`**: a new-item box (50% wide, centred); crop on `BRollBox` and in `rect`, `pictureRect`, `gestured`; `cropped(corner:by:)` with its stops; `reach` and the Full catch and release (0.94 or 1.15, minus 0.10, the 85% coverage line); `snapPoints` 8 becomes a catch of 24 and a release of 40 with the last free box kept; new stops `.full` and `.cropEdge` for the haptic. All pure rules, so tests in `SayfieCore`.
- **`BRollPlacingLayer`**: dot hit testing first (the trimmed 44 squares), then drag, pinch and tap; the ghost while a dot is held; the dashed frame between reach 1 and the catch.
- **The export and full screen** draw the crop through the same `BRollPlace.rect` and `pictureRect`, so the preview and the file agree.
- **SF Symbols** (all checked by `symbols.swift`): `hand.draw`, `hand.pinch`, `crop`, `hand.tap`, `rectangle.fill`, `rectangle.dashed`, `photo.badge.plus`, `trash`, `pip.fill` (the block glyph, unchanged).

## 12. Open questions for the founder

1. **Add from Photos stays on the pane in every state.** Decision 5 says the pane keeps only Delete; I read that as the open row's controls, because without Add there is no way to add a second b-roll. Recommend: keep it.
2. **The item rows go too** (thumbnail, times, trash). The track shows the same and a block's VoiceOver reads its times. Recommend: remove.
3. **The Full catch for a landscape photo in a tall frame needs a 15% overpinch** past full width, so the full-width band look stays possible. The alternative, catching at 94% for every shape, turns every near-full-width pinch into Full. Recommend: the two rules as drawn.
4. **No way to choose which part of the picture shows in Full or in the empty area** (both centre it). A drag could pan it, but that is a new gesture on a state where drag does nothing today. Recommend: not in this round.
5. **The time ruler and track zoom** (2026-12-05) are not drawn here; this design assumes they land with or before it, since starts and length now live only on the track.
