Camera tools UX (2026-11-10, revision 4): Size, Speed, Darkness and Dual leave the settings sheet for a row of icon-over-label tiles above Record on Full take and Split take, with More last to open the remaining settings (the gear goes); every state with a wireframe, the XR's vertical budget (Full take loses no room, Split take at most 20 pt, the box never drops below three lines), the rules, the copy, the edge cases and the open questions.

# Camera tools - UX

**Revision 4 (2026-11-10, the founder's third review):** **no Reset on any card**: the slider takes its room, and the default tick (now white with a dark edge, so it shows on the empty rail and over the fill) with its light haptic is the way back to the default. More's dots lie horizontally (`circle.grid.3x2.fill`). Flip shows only the two curved arrows (`arrow.triangle.2.circlepath`), in portrait and landscape, still labelled "Flip camera". Camera settings says **"Mirror output"** instead of "Mirror", on both cameras, because it changes the saved video, not the preview.

**Revision 3 (2026-11-10, the founder's second review):** no Resize tile and no Resize mode: the box keeps today's outline and corner handle while ready (record 0025), hidden during the countdown and the take. The row is Size, Speed, Darkness, (Dual,) **More**; More (`circle.grid.2x3.fill`) closes any open tool and opens Camera settings. **The gear goes**; the microphone takes its corner at the top right. **Record is darker and fuller**: no white ring, a 2 pt dark ring, a 62 pt disc while ready; a see-through `camBg` 60% circle with a red square (Stop) or white bars (Pause) while recording. The y values do not change. `spec.md` (its Revision 3 section) has the numbers.

**Revision 2 (2026-11-10, the founder's review):** the band, the row and Record sit lower so the knob stands clear of the band, with a gap between the row and Record; Record takes the prototype's proportions; Flip and an icon-only Listen sit 32 pt from Record on each side. The geometry in 4.1, 4.3 to 4.5, 5.7 and 7 is revision 2; the wireframes in section 6 keep revision 1's y values (their layout still holds), and `spec.md` section 4 has the exact numbers.

Related: [[context]], [[product]], [[brand]], [[decisions]] (2026-11-10, "the camera tools back above Record"), the Edit page's [[ux]] and [[spec]] in `design/edit-page/` (the strip this row is related to).

Sources read: the founder's prototype screenshot and its code (`sayfie-prototype/.../FullTake/FullTakeView.swift`, `TeleprompterSettings.swift`, `UI/CameraChrome.swift`, `SplitTake/SplitTakeView.swift`); production `Features/Recording/` and `Features/SplitTake/`; `SayfieCore` `CameraBottomMetrics` and `ScriptBoxMetrics`; records 0021, 0024, 0025, 0029, 0030, 0050, 0054, 0055, 0073; SAYFIE.md TEL-1 to TEL-15, SET-1, REC-8, REC-11, SS-1 to SS-17. Geometry is the iPhone XR, 414 x 896 pt, safe area 48 top and 34 bottom, measured against the three production screenshots in `reference/`.

---

## 0. In short

**Taken as given (the founder's six decisions):** one design for both cameras, with slimmer Play, Redo, Finish and Play all on Split take; the row Size, Speed, Darkness, Dual, More (Full take) and the same without Dual (Split take), Dual with a PRO tag (revision 3: More replaces the Resize tile and the gear); one tool open at a time, its control just above the row; the row and the microphone button hidden from Record to the end of the take; a column on the far side in landscape; the microphone button opens only the microphone choice.

**My calls inside them (each argued below):**

1. **The row sits under the knob, and the knob keeps its place.** Revision 2: the band starts 12 pt under the knob's drawn capsule, the row 8 pt inside it, and Record 12 pt under the row, in what was the bottom padding. Record moves 16 pt lower, and **Full take still loses no room at all**.
2. **An open tool's control takes the place of what sits above the row**: the knob on Full take, the guidance panel on Split take. Never stacked. Close the tool and they come back.
3. **Every control is one card of one size** (76 pt): the name and the value on top, the slider with its end glyphs under it (no Reset since revision 4). Switching tools changes the card's content in place; nothing jumps.
4. **The row and Record sit on a dark band** (`camBg` 85%), so white labels pass AA over a white wall with Darkness at 0.
5. **The box keeps today's resize handle** (revision 3, the founder's call): the outline and the corner handle show while ready and hide during the countdown and the take, as production draws them. No Resize tile, no Resize mode.
6. **The microphone button opens a native pull-down menu** of microphones with a checkmark; the meter stays on the button.
7. **Slim panel buttons**: 36 pt drawn and 44 pt to the touch, as wide as their words, in one row where they fit, in the camera palette. They pay for the row: **Split take loses 0 to 20 pt** against today.
8. **Hidden keeps its place.** During the countdown and the take the row and its band fade but keep their room, so the box and the knob never move when Record is tapped.

**Budget on the XR:** the standard box (three lines at 32 pt, 154 pt) fits in every state of both cameras. The tightest real state, Split take's old-words panel, leaves room for a 290 pt box (7 lines). Even the stress case of a panel and a card stacked (which this design never shows) leaves 202 pt (4 lines). Section 7.

**Open questions:** 10, in section 14. The one that touches the spec: hiding the microphone button during a take removes the live level REC-8 asks for "during a take".

---

## 1. The user goal

**"Before I press Record, I make the script easy to read over my own face, in one or two taps, while I watch the result, and then I record."** The reader is a second-language speaker who is nervous on camera; every extra screen between them and Record is a reason to stall.

What they adjust, and how often:

| Tool | When | What they watch while adjusting |
|---|---|---|
| Size | Most first takes, after a change of distance or glasses | The words in the box, how many fit a line |
| Darkness | Every new room or light | Their face and the words together |
| Speed | After a take felt rushed or slow | The value; the text moves only in a take |
| Resize (the box's handle) | Once or twice, then rarely | The box's edges against the lens and their face |
| Dual | Per video (Pro) | Which camera shows what |
| Microphone | When AirPods or a wireless mic is in play | The level filling as they speak |

**Why the row beats the sheet for this goal:**

- **The sheet hides what it changes.** In `reference/production-h2-the-camera-settings-sheet.png` the medium sheet covers the screen from y 412 down, dims the preview, and cuts the Speed row off at the bottom edge. The reader changes Darkness without seeing their face and Size without seeing the full box.
- **Two taps and a scroll become one tap.** Gear, then find the row, then drag; against one tile and drag.
- **The sheet mixes once-a-month settings with per-take tools.** Mirror, Quality and Camera side are set once; Size and Darkness change with the room. The row holds the second kind; More opens the first.
- **It is the app's own pattern.** The Edit page's strip (record 0060) is icon over label at the bottom; a reader who has edited a take already knows how a tile behaves.

---

## 2. What changes, before and after

| | Today (production) | After |
|---|---|---|
| Size, Speed, Darkness | Rows in the gear sheet | Tiles in the row, a card above it |
| Camera settings | The gear at the top right | **The More tile, last in the row** (revision 3); the gear goes |
| Resize | A corner handle always shown on the box while ready, and the box's outline | **Unchanged** (revision 3): the same outline and handle while ready, hidden during the countdown and the take |
| Dual | Not built (slice 11) | A switch tile before More, Full take only, PRO tag on Free |
| Settings sheet | Mirror, Thumb scroll, Quality, Text size, Darkness, Camera side, Speed, Pause on silence, Microphone, (Tight cuts) | Mirror output (was "Mirror"), Thumb scroll, Quality, Camera side, Pause on silence, (Tight cuts); opened by More |
| Microphone button | Left of the gear; opens the whole gear sheet | In the gear's corner (top right); opens a menu of microphones only |
| Gear and microphone while recording | Shown, greyed | The microphone hidden (the gear is gone) |
| Split take panel buttons | 50 pt tall, full width, one per row, system bordered | 36 pt drawn (44 to the touch), as wide as their words, side by side where they fit |
| Bottom of the screen | Bare preview | A `camBg` 85% band behind the row and Record, before Record only |
| Record's place and look | y 750 to 822; `record.circle`, `stop.circle.fill`, `pause.circle.fill` | y 766 to 838 (revision 2: 16 pt lower); revision 3: a 2 pt dark ring, a 3 pt gap and a 62 pt disc while ready, a see-through circle with a red square or white bars while recording; Flip and an icon-only Listen 32 pt from it |

---

## 3. The flow, step by step

### 3.1 Full take

1. The reader taps Full take on the script page. The camera starts; the box with its outline and corner handle, the row (Size, Speed, Darkness, Dual once slice 11 lands, More), the knob and Record are there from the first frame.
2. **First visit only:** the thumb tutorial covers the screen with a hole at the knob (record 0030). The row and Record are under the scrim. "Got it" closes it.
3. The words look small. **Tap Size.** The tile shows it is open, the knob gives its place to the Size card, and the card says "Text size 32". Dragging the slider grows the words in the box as the finger moves.
4. **Tap Darkness** (no need to close Size first). The card's content changes to Darkness; the preview darkens as the slider moves.
5. **Tap the picture** (or Darkness again). The card goes and the knob comes back.
6. The box is too narrow for the bigger words. **Drag the box's corner handle**, as today; the words reflow live. No tile and no mode.
7. The reader speaks a word and sees the microphone icon fill green. To use AirPods, **tap the microphone**; a menu lists "iPhone Microphone" (checked) and "AirPods Pro"; they pick AirPods and the menu closes.
8. **Tap Record.** Any open tool closes, then the row (More with it), its band, the microphone and the box's handle fade out in place; the countdown runs 3, 2, 1; the take records with the knob where it was.
9. **Stop** (a red square on a see-through circle). The take saves and the Edit page opens (unchanged).
10. **Mirror output or Quality** (set once): **tap More**. Any open tool closes and the Camera settings sheet opens.

### 3.2 Split take

1. The reader taps Split take. The box shows sentence 1, the pager and dots under it, "How Split take works" above the row, the row, then Flip, Record and Listen.
2. They adjust the tools exactly as in 3.1 (no Dual; More opens the same sheet with Tight cuts). While a tool is open, its card takes the panel's place.
3. **Listen** (optional): any open tool closes; the listening band with 0.75x, 0.9x, 1x takes the slot.
4. **Record**: the row, its band, the microphone and the box's handle fade but keep their room, the pager and dots leave, the box grows by their room, the knob shows above the row's empty place.
5. **Pause** (white bars on a see-through circle): the row comes back; the panel says "Sentence 1 is saved. Breathe, then carry on." with the slim **Play 1** and **Redo 1**, and **Finish with 1 sentence** under them.
6. From two saved sentences the panel offers **Play all** beside Finish (one row).
7. **Finish** joins the sentences (unchanged).

### 3.3 The tool's own state

```mermaid
stateDiagram-v2
    [*] --> Closed
    Closed --> Open: tap a tile (Size, Speed, Darkness)
    Open --> Open: tap another tile (the card's content switches)
    Open --> Closed: tap the open tile, tap the picture, VoiceOver escape
    Open --> Closed: More (and its sheet opens), microphone, the box's handle, pencil, Listen, Play, Close, leaving the app
    Open --> Closed: tap Dual (the tool closes, Dual switches)
    Closed --> Hidden: Record
    Open --> Hidden: Record (the tool closes first, same tap)
    Hidden --> Closed: countdown cancelled, a Split take clip saved
```

The open tool is never remembered: every camera visit and every return from a take starts with no tool open.

---

## 4. Anatomy and geometry (portrait, XR)

### 4.1 The parts

```
 y
  0 +----------------------------------------------+
    |                                              |  status bar
 48 |                                              |
 64 | (X)                                    (mic) |  top row, 44 pt buttons (no gear)
108 |                                              |
132 |              +------------------------------+|  script region starts
    |              |  script box (lens side)      ||
    |              |  standard 255 x 154          ||
286 |             (o)-----------------------------+|  (o) the corner handle, as today
    |                                              |
    |   [Split take: pager 44 and dots 12 here]    |
    |                                              |
    |             camera picture                   |
    |                                              |
566 |  - - - - - - - - - - - - - - - - - - - - - - |  SLOT: knob (touch 566-686, drawn 574-678),
678 |  - - - - - - - - - - - - - - - - - - - - - - |        card or panel; drawn content ends 678
690 |::::::::::::::::::::::::::::::::::::::::::::::|  band (camBg 85%) from 690, 12 under the knob
698 |:  [tile]     [tile]     [tile]     [tile]   :|  ROW 698-754, tiles 56 tall
754 |::::::::::::::::::::::::::::::::::::::::::::::|  gap 12
766 |::::::::(flip)::( REC 72 )::(listen)::::::::::|  CONTROLS 766-838; Flip, Listen 44, 32 from Record
844 |:::::::::::::::::  caption  ::::::::::::::::::|  caption 844-862 (no bottom padding on the XR)
862 |::::::::::::::::::  _______  :::::::::::::::::|  home indicator (safe area 34)
896 +----------------------------------------------+
```

### 4.2 The row

- Inset 16 pt each side (x 16 to 398). **Tiles share the width equally**: 95.5 pt each with four tiles, 76.4 pt with five; each tile is one button, 56 pt tall, its whole area the touch target.
- Order, left to right: **Size, Speed, Darkness, Dual, More** (revision 3). Dual only on Full take, only on a phone that can run both cameras, only once slice 11 is built. More is always last.
- **Tile anatomy, as the Edit strip:** icon 22 pt at the top (y 8 in the tile), label Jakarta Medium 13 under it (y 35), radius 4 for any face. On the camera the label and icon are **white (`camText`)**, not the Edit strip's `camText2`, because the band sits over a live picture (contrast in 10.1).
- Icons (SF Symbols, the prototype's): Size `textformat.size`, Speed `gauge.with.dots.needle.33percent`, Darkness `circle.lefthalf.filled`, Dual `rectangle.inset.bottomtrailing.filled`, More `circle.grid.3x2.fill` (six dots, three across, two down; revision 4).
- **More** looks like every tile but is a plain button: Default and Pressed only, never Open, no card. A tap closes any open tool and opens the Camera settings sheet (6.11).
- **Tile states:**

| State | Look | Not by colour alone | VoiceOver |
|---|---|---|---|
| Default | White icon and label | | "Size, 32 points, button" |
| Pressed | A `camControl` face (white 18%), radius 4 | Face | |
| **Open** (its card shows) | `camControl` face stays, icon in `accent`, label SemiBold | Face and weight | Selected trait |
| **On** (Dual, two cameras running) | Icon in `accent` and a 6 pt `accent` dot at the icon's top right | Dot | Value "on" |
| Switching (Dual) | A small spinner in the icon's place; taps wait | Spinner | Value "switching" |
| Pro (Dual on Free) | The PRO tag (14 pt, `accent`, ExtraBold 8 `accentInk`) at the icon's top right, in place of the dot. Never a lock | Tag word | Label "Dual, Pro" |
| Unavailable (Dual while the camera starts) | Icon and label `camText3` | Dimmed, disabled trait | "dimmed" |

- **Why open is not the prototype's look:** the prototype drew a 2 pt `accent` ring round the open tile and turned both "open" and "on" saffron, so an open Size and a Dual that is on looked the same. Here open is a face, on is a dot.

### 4.3 The band

- `camBg` at 85% from 8 pt above the row (y 690, 12 pt under the knob's drawn capsule) to the bottom edge of the screen, full width, no radius, shown only while the row shows (it fades with the row). Increase Contrast: 100%.
- It is what keeps 13 pt white labels readable over any picture with Darkness at 0 (10.1). It also gives the bottom the same calm surface as the Edit page's strip panel.
- Record, Flip and Listen sit on it before Record; during the take the band is gone and they sit on the picture as today. That is why Record changes look when the take starts (revision 3): ready, an opaque `camBg` plate with a 2 pt dark ring, a 3 pt gap and a 62 pt red disc; recording, a see-through `camBg` 60% circle with the same ring and a red square (Stop) or white bars (Pause).

### 4.4 The card (an open tool's control)

- 76 pt tall, x 16 to 398, its bottom 12 pt above the band, 20 above the row (y 602 to 678). Face `camBg` 90%, radius 4, padding 12 at the sides.
- Inside, top to bottom: 8 pt; **the label row** (16 pt): the tool's name Jakarta SemiBold 13 white at the left, the value SemiBold 13 `camText2` at the right, tabular digits; 4 pt; **the control row** (44 pt to the touch): the slider with an end glyph at each side (14 and 18 pt, `camText2`, 8 pt from the rail); 4 pt. **No Reset** (revision 4): the slider takes the room it had.
- The slider: the Edit page's (a 2 pt rail white 20%, `accent` fill, 18 pt white knob) with **a tick at the default value: 2 x 12 white with a 1 pt `camBg` edge**, so it stays visible on the empty rail and over the `accent` fill; the knob covers it when the value is the default. **310 pt of rail on the XR** (208 in landscape).
- The tick is the only way back to the default, and it is enough: the slider moves in steps that are 11 to 17 pt apart on the XR, a light haptic marks the default, and the value then reads it.
- **One card for every tool**, so switching from Size to Darkness only changes the words and the slider; the card does not close and reopen.

### 4.5 The slot above the row

- The slot's drawn content ends 12 pt above the band (y 678): the knob's capsule, the card and the panel alike. The knob's 120 pt touch area runs from 566 to 686, 4 pt above the band and 12 above the row. The slot reaches up to whichever is higher: the knob's touch area (566) or the card's or panel's top (678 minus its height).
- **What is in the slot**, first match wins:

| Camera | Recording | A tool is open | Otherwise |
|---|---|---|---|
| Full take | The knob (row hidden in place below it) | The card (the knob hides) | The knob (Thumb scroll on) or nothing |
| Split take | The knob | The card (the panel hides) | The guidance panel (`SplitTakeGuidance`), or the listening band |

- Notices (storage, heat, the 9-minute line, a stop) stay **above** the slot, 16 pt apart, in every case: they say why Record is unavailable, so a tool never hides them. (The prototype hid them while a tool was open.)

---

## 5. Interaction rules

### 5.1 Opening, switching, closing

- **Tap a closed tile:** that tool opens. Any other open tool closes in the same moment; its card's content is replaced, not animated out and in.
- **Tap the open tile:** it closes.
- **Tap the picture** anywhere that is not a control and not the box: the open tool closes. A tap on the box never closes it (it may be the start of a scrub, TEL-8). A drag on the box's corner handle closes it, then resizes.
- **These close the tool first and then do their own job, in one tap:** Record, More (it opens Camera settings), the microphone, the box's corner handle, the pencil (Split take), Listen, any panel button (Play, Redo, Play all, Keep it, Finish), "How Split take works", Close, Dual.
- **These leave the tool open:** the slider inside the card, Flip (Darkness often needs a second look after a flip), the pager's arrows and the swipe between sentences on Split take (the reader can check how another sentence fits the new size), the knob (it is hidden while a tool is open anyway on Full take).
- **Leaving the app** closes the tool (the camera stops and restarts; the reader comes back to a clean screen).
- **Rotating the phone** keeps the tool open; its card moves to its landscape place (5.9). A handle drag in progress ends where the finger was.

### 5.2 Values apply live

- **Size:** the words in the box reflow at every step of the slider. A box the reader has resized keeps its size, so fewer or more lines show (record 0025's rule); the standard box follows the text size.
- **Darkness:** the preview darkens at every step.
- **Speed:** the value is set at once and used by the next take (or the next clip); the text does not move before Record, so the card's value in words is the feedback. (Showing the text moving at the new speed is open question 6.)
- **The box's handle** (today's): the box follows the finger; the words reflow while dragging.
- Every value is written to `Settings` as it changes (one setting for every script, record 0073 for Speed) and is there on the next visit. The defaults (Size 32, Speed 130 words a minute, Darkness 60%) are marked by the tick on each slider; there is no Reset (revision 4). The box's size has none either (today's rule: drag it back).
- A light selection haptic when the slider's knob crosses the default value, so the default can be found by feel as well as by the tick on the rail; no haptic at every step. Nothing ticks while recording (the row is hidden then anyway).

### 5.3 The box's resize handle (today's; revision 3)

- **No Resize tile and no Resize mode** (the founder's call in revision 3). The box keeps exactly what production draws while the camera is ready (record 0025): the **outline** (white 40%, 1 pt, radius 12) and the **corner handle** (a 28 pt white circle with the diagonal arrows, 44 x 44 to the touch) at the inner bottom corner, the side away from the lens.
- Both hide during the countdown and the take, with the row, and come back with it.
- The top edge and the lens-side edge do not move: the box stays pinned under the chrome on the lens side (TEL-2). Moving it to the other side stays in Camera settings (Camera side), now opened by More.
- Limits are today's `ScriptBoxMetrics`: two lines and 180 pt at the smallest, the script region (minus the pager and dots on Split take) at the largest.
- On Split take the pencil, the pager and the dots stay as they are: the handle's touch area ends where the pager's begins, so they never share a touch.
- Dragging inside the box still scrubs the text (TEL-8).

### 5.4 Dual (Full take, slice 11)

- **A switch, not a tool with a card.** A tap closes any open tool and turns two cameras on or off; the tile shows the spinner while the camera switches, then the on look.
- When on, before Record, one notice line above the slot: **"Two cameras use about twice the space."** (REC-11's warning). It goes when Dual is turned off or Record is tapped.
- On Free (after the Welcome Month): the tile carries the PRO tag; a tap opens the Pro sheet for Dual (9.2 of the spec, slice 12's sheet) and nothing switches. "Not now" closes the sheet and leaves one camera.
- What the preview looks like with two cameras (the face window, the layout, Darkness behind the box only) and what Flip does then belong to slice 11's own design; this document only places the tile.

### 5.5 The microphone button

- The button moves to **the gear's old corner** (top right, x 354; revision 3: the gear goes) and stays the **live meter** (`MicrophoneLevelIcon`, green filling from the bottom).
- **A tap opens a native pull-down menu** anchored to the button, titled "Microphone", one row per microphone available now, the active one checked. Choosing a row applies it (record 0019's rule: saved only when the engine applied it) and closes the menu; the meter then shows the new microphone's level, which is the confirmation.
- With only the built-in microphone, the menu shows it checked and a dimmed line under it: "Connect AirPods or a mic to see it here."
- The microphone list leaves the settings sheet: one place for each thing.
- Why a menu and not a popover with live levels: it is the platform's control, it is fully accessible for free, it closes itself, and it is compact over the preview. The level a reader needs is on the button they just tapped (open question 2).

### 5.6 Countdown and recording

- **Record** (one tap): the open tool closes; then, over 0.2 s, the row (More with it), its band, the microphone button and the box's outline and handle fade out. **They keep their room** (opacity and hit testing only), so the box, the knob and Record stay exactly where they were.
- Hidden items leave the accessibility tree (not only hidden), so VoiceOver and Switch Control skip them.
- **Full take:** the countdown shows the big number and Record becomes Cancel (unchanged). Record shows Cancel as a white `xmark` on the see-through circle. **Cancel** brings the row, band, microphone and the box's handle back, with no tool open.
- **Split take:** no countdown (record 0050). The pager and dots leave and the box grows by their room (unchanged); the knob shows above the row's empty place.
- **What stays visible during the take:** Close (Full take as today; Split take hides it while a clip records, as today), the red clock pill, the box, the knob (Thumb scroll on), Flip (Split take dims it, as today), Stop (a red square) or Pause (white bars) on the see-through circle, and on Split take Listen (dimmed, as today).
- **After the take:** Full take goes to the Edit page. Split take returns to ready after each clip is saved (the row comes back once the clip is saved, not during "saving").

### 5.7 The knob and its tutorial

- The knob's place does not change: centred, drawn 574 to 678, its 120 pt touch area 566 to 686. Revision 2 moves the band, the row and Record down instead, so the knob stands **12 pt clear of the band** and its touch area **80 pt above Record** (TEL-14; record 0054 keeps at least 64). Before Record the band and row fill most of that gap; during the take it is the row's empty, hidden place.
- **Full take:** the knob shows in ready and during the take (as today) and **hides while a tool is open** (the card takes its place). Tapping Record with a tool open brings the knob back for the take, in the same place.
- **Split take:** the knob shows only while a clip records (as today).
- **Tutorial:** unchanged rule (ready, not seen, knob visible). Because the knob hides while a tool is open, the tutorial never shows over an open card. It appears on the first visit before anything else; the row and Record are under its scrim, so no tool can be opened until "Got it".
- A touch that starts on the knob and slides down onto the row stays with the knob (it never opens a tool): the knob's touch view owns the touch until it ends.

### 5.8 Split take: the panel, the card and the slim buttons

- The panel and an open card **share the slot**: opening a tool hides the panel (its buttons are not needed while sizing); closing the tool brings it back exactly as it was. They are never stacked.
- **Slim buttons** (Play N, Redo N, Keep it, Play all, Finish, Finish with N sentences, "How Split take works"): 36 pt drawn, 44 pt to the touch; icon 16, label Jakarta SemiBold 14, 6 pt between, 12 pt padding; **as wide as their content**, never stretched to the panel's width.
- **Layout:** the buttons of a panel go in one row, centred, 8 pt apart, when they all fit the panel's inner width (358 pt on the XR); otherwise they wrap into a second row, keeping today's order and pairs (Play beside Redo or Keep it, Finish under them). Rows are 8 pt apart, so touch areas meet but never overlap. Measured on width alone (record 0055's lesson).
- **Colours in the camera palette:** a `camControl` face with a white label for every button; Finish when every sentence is saved is the prominent one: an `accent` face with an `accentInk` label. (Today's buttons use the system bordered style, which showed blue on the XR in `reference/production-split-take-panel.png`.)
- The panel's face becomes `camBg` 90% (not a material) so its contrast is known over any picture; radius 4; padding 12; message Jakarta Medium 15 white, centred.
- Which panel shows when, and its words, are unchanged (record 0050, 0054, 0055, 0057).

### 5.9 Landscape

The prototype's arrangement, on the side away from the front camera. The box keeps the lens side's top corner (TEL-2). XR landscape: 896 x 414, safe area 48 at each side and 21 at the bottom; 8 pt padding.

- **The record column** at the far edge (88 wide): Close at its top; Record (72) at its middle with its caption under it; Flip below; on Split take Listen above Record.
- **The tool column** just inside it (76 wide): the tiles stacked (Size, Speed, Darkness, Dual, More, top to bottom), centred top to bottom, 4 pt apart (five tiles: 296 pt; four: 236), on the band (`camBg` 85%, radius 4, the column's width).
- **The script region** fills the rest (604 pt wide): the box column on the lens side (box, and on Split take the pager and dots under it); the **far side of the region** holds the microphone at its top (revision 3: no gear), notices under them, and **the slot at its bottom**: the card or the panel, 280 pt wide, bottom aligned, next to the tool column. A card is "beside the row" in landscape as it is "above the row" in portrait.
- The box's largest width stops 16 pt short of the slot's column (308 pt on the XR), so opening a tool never covers the box and the largest size never changes when a tool opens. A narrow landscape box keeps the eyes near the lens (TEL-15).
- No knob in landscape (TEL-14). Hidden during the take, the tool column keeps its place, as in portrait.
- Turning the phone the other way mirrors everything.

---

## 6. Wireframes

Portrait wireframes are the XR at about 9 pt a character; y values at the left are points. The box is drawn with its edges; while ready it has today's outline and corner handle `(o)` (revision 3). `[::]` is More. The wireframes keep revision 1's y values (the band, row and Record sit 12 to 16 pt lower since revision 2; `spec.md` section 4 has the numbers). `*` marks an open tile. `:` is the band.

### 6.1 Full take, ready, no tool open (four tiles, until slice 11)

```
  0 +----------------------------------------------+
    | 2:51                              SOS  [bat] |
 64 | (X)                                    (mic) |   mic = live level icon
108 |                                              |
132 |                   Hi, my name is Tim.        |   box 255 x 154, lens side (XR: right)
    |                   This is my first           |   3 lines at 32 pt
    |                   video in English.          |
286 |                (o)                           |   the box's corner handle, as today
    |                                              |
    |              (camera picture,                |
    |               Darkness 60%)                  |
    |                                              |
520 |      Free takes stop at 9 minutes.           |   a notice, when it applies
    |                                              |
566 |                   .------.                   |
    |                   |  ^   |                   |
    |                   |  >   |                   |   thumb knob 72 x 104
    |                   |  v   |                   |
678 |:::::::::::::::::::'------':::::::::::::::::::|
686 |:    [Aa]     [gauge]      [(|]      [::]    :|
    |:    Size      Speed     Darkness    More    :|   4 tiles, 95.5 pt each
742 |::::::::::::::::::::::::::::::::::::::::::::::|
750 |:: (flip) :::::::::( (REC) ):::::::::::::::::::|
822 |::::::::::::::::::::::::::::::::::::::::::::::|
862 |:::::::::::::::::  _______  ::::::::::::::::::|
896 +----------------------------------------------+
```

### 6.2 Full take, ready, five tiles (slice 11 on, Free)

```
686 |:  [Aa]    [gauge]   [(|]   [PiP]PRO   [::]  :|
    |:  Size     Speed  Darkness   Dual     More  :|   5 tiles, 76.4 pt each
742 |::::::::::::::::::::::::::::::::::::::::::::::|
```

Pro (or the Welcome Month), Dual off: the same without the tag. Dual on: `[PiP].` with the icon in saffron and the dot (6.7).

### 6.3 The box resized by its handle (no tool open; revision 3)

```
 64 | (X)                                    (mic) |
132 |          +----------------------------------+|   outline white 40%, 1 pt, radius 12 (today's)
    |          | Hi, my name is Tim. This is my   ||   300 x 186 after a drag
    |          | first video in English. I feel   ||
    |          | a little nervous, and that is    ||
318 |        (o)----------------------------------+|   corner handle 28 (44 to the touch), as today
    |                                              |
    |              (camera picture)                |
566 |                   .------.                   |   the knob: no tool is open
678 |:::::::::::::::::::'------':::::::::::::::::::|
686 |:    [Aa]     [gauge]      [(|]      [::]    :|
    |:    Size      Speed     Darkness    More    :|
742 |::::::::::::::::::::::::::::::::::::::::::::::|
750 |:: (flip) :::::::::( (REC) ):::::::::::::::::::|
```

No tile and no mode: the reader drags the handle, as today. On a phone with the lens at the left (iPhone 13, 14, SE), the box and its handle are mirrored: the handle is at the right.

### 6.4 Size open

```
132 |            Hi, my name is                    |   words grow live as the slider moves
    |            Tim. This is my                   |
    |            first video in                    |
286 |                                              |
    |              (camera picture)                |
598 | +------------------------------------------+ |
    | | Text size                             38 | |
    | | a ---------------|------O------------- A | |   tick at 32 (the default); no Reset
674 | +------------------------------------------+ |
686 |:   [Aa]*     [gauge]      [(|]      [::]    :|
    |:    Size      Speed     Darkness    More    :|
```

### 6.5 Speed open

```
598 | +------------------------------------------+ |
    | | Speed                 130 words a minute | |
    | | (tortoise) ---------O------------ (hare) | |   90 to 180, step 5; on 130 the knob covers the tick
674 | +------------------------------------------+ |
686 |:    [Aa]    [gauge]*      [(|]      [::]    :|
    |:    Size      Speed     Darkness    More    :|
```

### 6.6 Darkness open

```
598 | +------------------------------------------+ |
    | | Darkness                             75% | |
    | | (sun) ----------------|---O------ (moon) | |   0 to 100%, step 5; tick at 60%
674 | +------------------------------------------+ |
686 |:    [Aa]     [gauge]     [(|]*      [::]    :|
    |:    Size      Speed     Darkness    More    :|
```

### 6.7 Dual on (Pro) and Dual on Free

Dual on, before Record:

```
 64 | (X)                                    (mic) |
132 |                   Hi, my name is Tim.        |
    |  +--------+       This is my first           |   face window (slice 11 decides
    |  |  face  |       video in English.          |   its place and size)
    |  +--------+                                  |
    |          (back camera, full screen)          |
520 |    Two cameras use about twice the space.    |   notice
566 |                   .------.                   |
    |                   |  knob |                  |
678 |:::::::::::::::::::'------':::::::::::::::::::|
686 |:  [Aa]    [gauge]   [(|]    [PiP].    [::]  :|   Dual: saffron icon + dot = on
    |:  Size     Speed  Darkness   Dual     More  :|
742 |::::::::::::::::::::::::::::::::::::::::::::::|
```

Dual on Free, after a tap (the row stays one camera):

```
    +----------------------------------------------+
    |               (camera, dimmed)               |
452 | +------------------------------------------+ |
    | |                 ----                     | |   Pro sheet (slice 12 owns its final form)
    | |  Two cameras at once              PRO    | |
    | |  Show your face and what you are        | |
    | |  talking about, in one take.            | |
    | |  [            Get Pro               ]   | |
    | |               Not now                   | |
    | +------------------------------------------+ |
    +----------------------------------------------+
```

### 6.8 Countdown and recording (Full take)

Countdown:

```
 64 | (X)                                          |   mic gone (no gear since revision 3)
132 |                   Hi, my name is Tim.        |
    |                   This is my first           |
    |                   video in English.          |
    |                                              |
    |                       3                      |   120 pt, as today
    |                                              |
566 |                   .------.                   |
    |                   |  knob |                  |   knob stays in place
678 |                   '------'                   |
686 |                                              |   row and band hidden, room kept
742 |                                              |
750 |    (flip)          ( (X) )                   |   Cancel: white xmark, see-through circle
```

Recording:

```
 64 | (X)          ( * 0:12 )                      |   red clock pill, as today
132 |                   my first video in          |   the text moves
    |                   English. I feel a          |
    |                   little nervous,            |
566 |                   .------.                   |
    |                   |  knob |  (half strength) |
678 |                   '------'                   |
686 |                                              |   64 pt clear above Stop
750 |    (flip)          ( [] )                    |   Stop: red square, camBg 60% circle
```

### 6.9 The thumb tutorial, first visit

```
    +----------------------------------------------+
    |##############################################|   scrim 77% black over everything
    |##  +----------------------------------+  ####|
    |##  | THUMB SCROLL                     |  ####|   card, words of record 0030
    |##  | Move the script with your thumb  |  ####|
    |##  | ...                              |  ####|
    |##  |            [ Got it ]            |  ####|
    |##  +----------------------------------+  ####|
566 |##################.------.##################|
    |##  Hold to stop  |  ^   |  Slide up    ######|   the hole: the knob, live
    |##  the scroll    |  >   |  to read ahead ####|
    |##                |  v   |  Slide down  ######|
678 |##################'------'##################|
686 |####[Aa]#####[gauge]#####[(|]#######[::]####|   row under the scrim: no taps
750 |######(flip)########( (REC) )###############|   Record under the scrim, as today
    +----------------------------------------------+
```

### 6.10 The microphone list open

```
 64 | (X)                                    (mic) |
    |               +------------------------------+
    |               | Microphone                   |   native pull-down menu
    |               |------------------------------|
    |               | iPhone Microphone          v |   v = checkmark
    |               | AirPods Pro                  |
    |               | USB Audio (receiver)         |
    |               +------------------------------+
    |                                              |   rest of the screen dimmed by iOS
```

Only the built-in microphone:

```
    |               | Microphone                   |
    |               | iPhone Microphone          v |
    |               | Connect AirPods or a mic to  |   dimmed, not a button
    |               | see it here.                 |
```

### 6.11 Camera settings, opened by More (the gear sheet after the change)

The More tile opens it (revision 3); the gear is gone. A tap on More closes any open tool first.

```
    | +------------------------------------------+ |
    | |                 ----                     | |
    | |            Camera settings               | |
    | |  Mirror output                   [on ]   | |
    | |  Thumb scroll                    [on ]   | |
    | |  [   720p   |   1080p   ]                | |
    | |                                          | |
    | |  SCRIPT                                  | |
    | |  [ Auto | Left | Right ]  (Camera side)  | |
    | |  Pause on silence                [on ]   | |
    | |  The text waits when you stop talking.   | |
    | |  In a noisy place, turn this off.        | |
    | |                                          | |
    | |  SPLIT TAKE            (Split take only) | |
    | |  Tight cuts                      [on ]   | |
    | +------------------------------------------+ |
```

On Full take it now fits the medium detent with nothing cut at the bottom; with Split take's Tight cuts about 50 pt scrolls (`spec.md` 2.6). Text size, Darkness, Speed and Microphone are gone from it.

### 6.12 Split take, nothing recorded yet

```
 64 | (X)                                    (mic) |
132 |                    (pencil)  +--------------+|
    |                              | Hi, my name  ||   sentence box
    |                              | is Tim.      ||
286 |                             (o)-------------+|   the corner handle, as today
294 |                          (<) Sentence 1 of 9 (>)   pager 44
346 |                          o . . . . . . . .   |   dots 12
    |                                              |
    |              (camera picture)                |
    |                                              |
638 |          ( ? How Split take works )          |   36 pt drawn, bottom 12 above the row
678 |::::::::::::::::::::::::::::::::::::::::::::::|
686 |:    [Aa]     [gauge]      [(|]      [::]    :|
    |:    Size      Speed     Darkness    More    :|
742 |::::::::::::::::::::::::::::::::::::::::::::::|
750 |:: (flip) :::::::::( (REC) ):::::  (listen) :|
828 |:::::::::::::::::: Record ::::::::::::::::::::|   caption
```

### 6.13 Split take, a sentence saved (the saved panel)

```
294 |                          (<) Sentence 5 of 9 (>)
346 |                          o o o o * . . . .   |
542 | +------------------------------------------+ |
    | |  Sentence 4 is saved. Breathe, then      | |   message, one line on the XR
    | |  carry on.                               | |   (two at larger text sizes)
    | |        ( > Play 4 )  ( <- Redo 4 )       | |   36 pt, as wide as the words
    | |      ( [film] Finish with 4 sentences )  | |   wraps: too wide for one row
674 | +------------------------------------------+ |
686 |:    [Aa]     [gauge]      [(|]      [::]    :|
    |:    Size      Speed     Darkness    More    :|
750 |:: (flip) :::::::::( (REC) ):::::  (listen) :|
828 |:::::::::::::::::: Resume ::::::::::::::::::::|
```

Panel: 12 + 20 (message) + 8 + 36 + 8 + 36 + 12 = **132 pt** (today 172).

### 6.14 Split take, Play all and Finish (the screenshot's case)

The state in `reference/production-split-take-panel.png` (sentence 3 shown, two saved): today two full-width 50 pt buttons in a 140 pt panel. After:

```
294 |                          (<) Sentence 3 of 584 (>)
346 |                          o o * . . . . . . . |
614 | +------------------------------------------+ |
    | | ( [>>] Play all ) ( [film] Finish with 2 sentences )   one row, about 320 of 358 pt
674 | +------------------------------------------+ |
686 |:    [Aa]     [gauge]      [(|]      [::]    :|
```

Panel: 12 + 36 + 12 = **60 pt**. If "Finish with N sentences" ever no longer fits beside Play all (three-digit counts at larger text), Finish wraps to its own row.

### 6.15 Split take, all sentences saved

```
548 | +------------------------------------------+ |
    | |        All 9 sentences are saved.        | |
    | |  Play all to check them. After Finish,   | |   footnote, camText2
    | |  the video is final.                     | |
    | |  ( > Play 9 ) ( [>>] Play all ) ( [film] Finish ) |   Finish prominent: saffron face
674 | +------------------------------------------+ |
```

Panel: 12 + 20 + 4 + 34 + 8 + 36 + 12 = **126 pt**. The row of three is 304 pt wide.

### 6.16 Split take, old words (the tallest panel)

```
498 | +------------------------------------------+ |
    | |  /!\ Old words                           | |   accent title
    | |  You changed this sentence after you     | |
    | |  recorded it. Record it again, or keep it.| |
    | |        ( > Play 5 )  ( v Keep it )       | |
    | |      ( [film] Finish with 6 sentences )  | |
674 | +------------------------------------------+ |
```

Panel: 12 + 20 + 4 + 40 + 8 + 36 + 8 + 36 + 12 = **176 pt** (today 224).

### 6.17 Split take, a tool open (the card takes the panel's place)

```
294 |                          (<) Sentence 5 of 9 (>)   pager and swipe still work
346 |                          o o o o * . . . .   |
598 | +------------------------------------------+ |
    | | Darkness                             70% | |
    | | (sun) ----------------|-O-------- (moon) | |
674 | +------------------------------------------+ |   the saved panel is hidden, not gone
686 |:    [Aa]     [gauge]     [(|]*      [::]    :|
    |:    Size      Speed     Darkness    More    :|
750 |:: (flip) :::::::::( (REC) ):::::  (listen) :|
```

### 6.18 Split take, a clip recording

```
 64 |                ( * 0:41 )                    |   Close and mic gone (Close as today)
132 |                              +--------------+|
    |                              | I feel a     ||   box grown by 72 pt
    |                              | little       ||   (pager and dots gone)
    |                              | nervous, and ||
    |                              | that is okay.||
358 |                              +--------------+|
566 |                   .------.                   |
    |                   |  knob |                  |
678 |                   '------'                   |
686 |                                              |   row and band hidden, room kept
750 |    (flip)          ( || )        (Listen)    |   Pause: white bars; flip, Listen dimmed
828 |                     Pause                    |
```

### 6.19 Landscape, Full take, Darkness open

```
 x  48                                             660  668  744 752   840
    +-----------------------------------------------------------------------+
    |#|  +-------------------------+                 (mic)  | [Aa] |  (X)   |
    |#|  | Hi, my name is Tim.     |                        | Size |        |
    |#|  | This is my first video  |                        |[gaug]|        |
    |#|  | in English.             |                        |Speed |( REC ) |
    |#|  +-----------------------(o)                        | [(|]*|        |
    |#|        (camera picture)                             |Darkn.|        |
    |#|                            +----------------------+ | [PiP]| (flip) |
    |#|                            | Darkness         75% | | Dual |        |
    |#|                            | (sun) ---|-O- (moon) | | [::] |        |
    |#|                            +----------------------+ | More |        |
    +-----------------------------------------------------------------------+
     notch side (front camera)          far side: slot, tool column, record column
```

### 6.20 Landscape, Split take, saved panel

```
    +-----------------------------------------------------------------------+
    |#|  (pencil) +--------------------+            (mic)  | [Aa] |  (X)   |
    |#|           | I feel a little    |                   | Size |        |
    |#|           | nervous, and that  |                   |[gaug]|(Listen)|
    |#|           | is okay.           |                   |Speed |( REC ) |
    |#|           +------------------(o)                   | [(|] | Resume |
    |#|      (<)  Sentence 3 of 9  (>)   +---------------+ |Darkn.|        |
    |#|           o o * . . . . . .      | Sentence 2 is | | [::] | (flip) |
    |#|                                  | saved. ...    | | More |        |
    |#|                                  |(Play2)(Redo 2)| |      |        |
    |#|                                  |(Finish with 2)| |      |        |
    |#|                                  +---------------+ |      |        |
    +-----------------------------------------------------------------------+
```

---

## 7. The vertical budget on the XR

### 7.1 The fixed parts (portrait, 414 x 896)

```
From the top                                      pt    y after
Status bar (safe area)                            48      48
Top row: 16 + 44 (Close, mic) + 16                76     124
Gap to the script region                           8     132

From the bottom                                   pt    y before
Home indicator (safe area)                        34     862
Bottom padding: max(0, 8 - the bottom safe area)   0     862
Controls: Record 72, 6, caption 18                96     766
Gap, row to Record                                12     754
Tool row (tiles 56)                               56     698
Band above the row                                 8     690
Gap, band to the slot's drawn content             12     678
Slot: the knob's touch area (from 566) or the card's or panel's top, whichever is higher
Gap to the script region                           8
```

**Script region = (the slot's top) - 140**: 426 with the knob (566), or 538 minus the panel's or card's height (678 - height - 8 - 132). On Split take the box gives 72 pt of it to the pager and dots (8 + 44 + 8 + 12). A box of N lines at 32 pt is 44 + 32 N + 14 pt (record 0025), so **three lines = 154 pt**, and the lines that fit a box of height h are floor((h - 58) / 32).

### 7.2 Split take between clips (the tightest camera)

```
State                                 slot top  region   largest box   lines at 32
Nothing recorded (pill, 642)              566      426        354            9
Play all + Finish, one row (60)           566      426        354            9
Listening band (60)                       566      426        354            9
A tool's card (76, from 602)              566      426        354            9
All saved (126)                           552      412        340            8
Saved: Play, Redo, then Finish (132)      546      406        334            8
Old words (176)                           502      362        290            7

Never shown, the stress test:
  old-words panel AND a card (264)        414      274        202            4

Today's build, no row (for comparison):
  saved panel (172, 16 pt gap)             -       422        350            9
  old words (224, 16 pt gap)               -       370        298            7
```

- **The standard box (154 pt, three lines) fits every state**, with 136 pt to spare in the tightest real one.
- **The row costs Split take 16 pt in the saved state and 8 pt with old words**; the slim buttons and the bottom padding pay for the rest. The largest box keeps the same number of lines as today in the old-words state (7).
- Even the stacked case this design rules out keeps four lines. At the largest text size (48 pt, three lines = 202 pt) every real state still holds three lines; the stacked case would only just (202 pt), one more reason never to stack.

### 7.3 Split take while a clip records

The pager and dots leave and the box grows by 72; the panel is hidden; the slot holds the knob (touch area from 566); the row is hidden in place. Region 426; the standard box grows to 226 pt (5 lines); the largest is 426 pt. Unchanged from today.

### 7.4 Full take

```
State                                    slot   region   largest box   lines at 32
Ready (knob, 120)                         120     426        426           11
A tool's card (76, in the knob's place)   120     426        426           11
Countdown and recording                   120     426        426           11
Today's build (184 slot, no row)          184     426        426           11
(Revision 2: the knob's touch area still starts at 566, so the region is unchanged.)
```

**Full take loses nothing:** today's bottom stack is 16 + 96 + 184 = 296 pt; revision 2's is 0 (bottom padding) + 96 (controls) + 12 + 56 (row) + 8 (band) + 4 + 120 (the knob's touch area) = 296 pt. The row and the gaps take the old 64 pt gap and the old 16 pt bottom padding.

### 7.5 Landscape (XR, 896 x 414)

Usable height 377 pt (414 - 21 safe - 16 padding). Split take's box column: box 154 + 72 = 226 pt. The far side: the microphone 44 + 8 + the slot, at most 176 (old words) = 228 pt. Both fit with room; the box's largest height is 305 pt (377 - 72), seven lines.

### 7.6 Rule for every phone and text size

**The panel and the card never push the box below the standard box (three lines at the current text size, plus the pager and dots on Split take).** When the content is taller than that allows (accessibility text sizes, a short phone), the panel or card keeps that maximum height and its content scrolls inside it. On the XR this cap is never reached at default text sizes. On a 667 pt phone (iPhone SE, supported: no home indicator, so 8 pt under the caption) the panel is capped at 137 pt and the old-words panel scrolls by 39 pt (open question 8; `spec.md` section 8).

---

## 8. All states

### 8.1 Full take

| Stage | Row | Band | Mic | Knob | Slot | Notes |
|---|---|---|---|---|---|---|
| Starting (camera coming up, black preview) | Shown; Size, Speed, Darkness, More work; Dual dimmed | Shown | Shown; mic icon without level, menu may be empty | Shown (Thumb scroll on) | Knob | Record not shown yet (as today) |
| Ready, no tool | Shown | Shown | Shown | Shown | Knob | 6.1 |
| Ready, the box resized by its handle | Shown | Shown | Shown | Shown | Knob | 6.3 (the outline and handle show whenever ready) |
| Ready, a tool open | Shown, one tile open | Shown | Shown | Hidden | Card | 6.4 to 6.6 |
| Ready, tutorial | Under the scrim | Under the scrim | Under the scrim | In the hole, live | Knob | 6.9 |
| Mic menu open | Shown | Shown | Menu over the screen | As before | As before | 6.10 |
| Camera settings open (More) | Behind the sheet, the tool closed | | | | | 6.11 |
| Countdown | Hidden in place | Hidden | Hidden | Shown | Knob | 6.8 |
| Recording, finishing | Hidden in place | Hidden | Hidden | Shown | Knob | 6.8 |
| Interrupted (a call, another app took the camera) | Shown | Shown | Shown | As ready | As ready | Record disabled (as today) |
| Camera failed | Hidden | Hidden | As today | Hidden | Empty | No box to adjust; the failure message as today |

### 8.2 Split take

| Stage | Row | Slot | Notes |
|---|---|---|---|
| Starting | Shown (Dual absent) | Panel | |
| Ready, nothing recorded | Shown | "How Split take works" | 6.12 |
| Ready, after Pause | Shown | Saved panel | 6.13 |
| Ready, sentence with a clip, two or more saved | Shown | Play N, Play all, Finish | 6.14 |
| Ready, all saved | Shown | All-saved panel | 6.15 |
| Ready, old words | Shown | Old-words panel | 6.16 |
| Listening | Shown | Listening band | A tile tap while listening opens the tool; the voice carries on and the speed chips come back when the tool closes |
| A tool open | Shown, one open | Card | 6.17 |
| Recording a clip | Hidden in place | Knob | 6.18 |
| Saving (the clip finishing) | Hidden in place | Empty | Comes back with the saved panel |
| Reviewing (Play N, Play all) | Not drawn (the player covers the camera) | | The tool was closed by Play |
| Joining | Under the joining overlay | | |

---

## 9. Edge cases

Picked by how much they would hurt, not to be complete.

### 9.1 The four asked about

| Case | What happens | Why |
|---|---|---|
| **A Free user taps Dual** | Any open tool closes; the Pro sheet for Dual opens (6.7); the camera stays single and the tile keeps its PRO tag. "Not now" or a swipe down closes it. It opens only on a tap, never by itself (9.3 of the spec) | Honest about Pro, never blocks the take |
| **A tool is open when the take starts** | Record's one tap closes the tool, then starts the countdown (Full take) or the clip (Split take). Values were already applied live, so nothing is lost. A drag on the box's handle under another finger ends where it was and is kept. The knob is back in its place for the take | The founder's decision 4; no second tap |
| **A phone where both cameras cannot run** | If the phone does not support two cameras at all, there is **no Dual tile**: four tiles, exactly as before slice 11. If it supports them but they cannot start now (too warm, the camera busy), the tile spins, then returns to off with a notice: "Two cameras can't run right now. Try again in a minute." Too warm, known before the tap: "Your iPhone is too warm for two cameras. Let it cool down, then try again." and the tile stays off | No dead control on phones that never can; a reason when it is only now |
| **The microphone hidden while recording** (the gear is gone; More hides with the row) | Nothing to choose mid-take (the engine refuses a microphone or quality change while recording, record 0024). They come back on Cancel, after a Split take clip is saved, or are gone with the screen when a Full take stops. A microphone that drops mid-take is handled by the engine as today; the reader no longer sees the level during the take (open question 1) | The founder's decision 4; a cleaner picture while speaking |

### 9.2 Empty

| Case | What happens |
|---|---|
| No microphone available right now | The menu shows one dimmed line: "No microphone right now". The icon shows no level |
| Only the built-in microphone | The menu shows it checked and the dimmed line "Connect AirPods or a mic to see it here." |
| Split take, nothing recorded | The slot holds "How Split take works" (36 pt); the row works as on Full take |
| Thumb scroll off | The knob's place is empty (kept, so nothing moves); the card still goes in it |
| Dual not built yet, or not supported | Four tiles |

### 9.3 Loading

| Case | What happens |
|---|---|
| The camera is starting | The row is there from the first frame and its tools work (they are settings); Dual is dimmed until the camera runs; the microphone's level appears when the camera runs |
| Dual switching | The tile's spinner; taps on Dual wait; the other tiles still work; Record waits until the switch ends |
| A Split take clip saving after Pause | The row stays hidden in place until the saved panel shows (under a second) |

### 9.4 Error

| Case | What happens |
|---|---|
| The camera failed | The row hides with the box; the failure message as today |
| The chosen microphone disconnects before Record | The engine falls back to the built-in microphone; a notice: "AirPods Pro disconnected. Using the iPhone microphone." (the name is the microphone's) |
| Two cameras fail to start | 9.1 |
| Storage too low or the phone too hot to record | The notice above the slot stays even while a tool is open, so the reader sees why Record is unavailable |

### 9.5 Others worth designing

| Case | What happens |
|---|---|
| A bigger text size leaves a resized box with fewer than three lines | The box keeps the size the reader dragged (record 0025); the Size card's value and the box show it at once; a drag on the box's handle fixes it. No automatic change |
| Rotating with a tool open | The tool stays open and its card moves to the landscape slot; a handle drag ends |
| Split take's look fixed after the first clip | Unrelated to the row: Mirror and Quality stay locked in Camera settings, as today. Size, Speed, Darkness and the box's size change freely between clips (they do not change the video) |
| A Pro user had Dual on, then opens Split take | No Dual tile; one camera (REC-11: Split take stays single camera) |
| The Welcome Month ends with Dual on | The next Full take opens with one camera and the PRO tag; no message (slice 11 and 12 confirm) |

---

## 10. Accessibility

Targets: WCAG 2.x AA, 44 pt touch targets, clear labels, Dynamic Type to AX5, VoiceOver, Reduce Motion.

### 10.1 Contrast, worst case (a white wall, Darkness 0)

Computed against a pure white picture under each surface, so the numbers hold over anything the camera sees.

| Pair | Where | Ratio | Needs |
|---|---|---|---|
| White on the band (`camBg` 85% over white = #3C3C3C) | Tile labels and icons | 11.0 | 4.5 |
| White on the open tile (white 18% over the band) | Open tile's label | 6.4 | 4.5 |
| `accent` icon on the open tile | Open tile's icon | 3.4 | 3 |
| `accent` icon and dot on the band | Dual on | 6.0 | 3 |
| `accentInk` on `accent` | PRO tag, prominent Finish | 8.5 | 4.5 |
| White on the card or panel (`camBg` 90% over white) | Names, messages | 13.0 | 4.5 |
| `camText2` on the card | Values, end glyphs | 8.8 | 4.5 |
| White on a `camControl` button in the panel | Play, Redo, Finish | 7.3 | 4.5 |
| The default tick (white) on the card; its `camBg` edge on the `accent` fill | The way back to the default | 13.0; 9.4 | 3 |
| `accent` slider fill and white knob on the card | Sliders | 7.0 and 13.0 | 3 |
| The box's outline and handle on a white picture | Resizing | White on white, as today (record 0025; unchanged) | |
| `rec` disc on Record's opaque `camBg` plate (revision 3) | Record, Resume | 4.66, on any picture | 3 |
| `accent` disc on the plate | Record again | 9.39 | 3 |
| `rec` square on the `camBg` 60% circle, white wall at Darkness 60% | Stop | 3.12 (1.22 at Darkness 0; Increase Contrast makes the plate opaque: 4.66) | 3 |
| White bars and xmark on the 60% circle, white wall at Darkness 60% | Pause, Cancel | 11.65 (4.57 at Darkness 0) | 3 |
| The 2 pt ring (#434343) on the band | Record's finish | 1.11 to 1.79 | none: the plate and the disc carry the button |

- **Labels are white, never `camText2`, on the band:** `camText2` over the worst-case band would be about 4.0.
- **Increase Contrast:** the band, the card and the panel go to 100%; the outline goes to white 100%.
- `camText3` (45%) is used only for the disabled Dual tile, never for text a reader needs.

### 10.2 Touch targets

| Control | Drawn | To the touch |
|---|---|---|
| Tile | 95.5 or 76.4 x 56 | The whole tile |
| Slider | 2 pt rail, 18 pt knob | 44 tall, the rail's width |
| The box's corner handle (today's) | 28 circle | 44 x 44 |
| More | a tile | the whole tile |
| Panel buttons | 36 tall | 44 tall; rows 8 apart so targets meet without overlapping |
| Close, mic, Flip, Listen (icon only since revision 2) | 44 | 44 |
| Knob | 72 x 104 | 88 x 120 |
| Record | 72 | 72 |

The card's bottom is 12 pt above the band and 20 above the row, so the slider's touch area and the tiles never overlap. On Split take the box's handle's touch area ends where the pager's begins, so the two never share a touch.

### 10.3 VoiceOver

**Reading order, portrait, Full take:** Close; Microphone; the script (the box's text); Resize script box (today's handle); notices; Thumb scroll (the knob) or the open card (its slider); Size; Speed; Darkness; Dual; More; Flip camera; Record.

**Split take:** Close; Microphone; Edit sentence; the sentence; Resize script box; Previous sentence; "Sentence 3 of 9"; Next sentence; the dots; notices; the panel (its message, then its buttons) or the open card; Size; Speed; Darkness; More; Flip camera; Record (with its caption as the label); Listen.

**Landscape:** the same order: the box column, then the far side (Microphone, notices, the slot), then the tool column, then the record column.

**Tiles:** a button each, label the visible word (so Voice Control's "Tap Size" works), the value in words, the Selected trait while open.

| Tile | Label | Value | Hint (closed / open) |
|---|---|---|---|
| Size | Size | "32 points" | "Shows the text size slider." / "Hides the slider." |
| Speed | Speed | "130 words a minute" | "Shows the speed slider." / "Hides the slider." |
| Darkness | Darkness | "60 percent" | "Shows the darkness slider." / "Hides the slider." |
| Dual | Dual (Free: "Dual, Pro") | "off", "on", "switching" | "Records your face and the back camera at once." (Free: "Shows what Pro adds.") |
| More | More | | "Opens the camera settings." (a button; it never takes the Selected trait) |

**Focus:** opening a tool moves VoiceOver focus to its slider; closing it (the tile again, or the escape gesture, a two-finger scrub) returns focus to the tile. Switching tools moves focus to the new slider. Nothing is announced beyond the focus move: the Selected trait and the value say it.

**The card:** the slider is one adjustable element named by the card ("Text size", "Speed", "Darkness"), its value spoken in words ("38 points", "130 words a minute", "75 percent"); swipe up or down steps it (Size 1, Speed 5, Darkness 5%). With no Reset (revision 4) the slider names its default: on it, the value ends with ", the default" ("32 points, the default"), and the hint says where it is ("The default is 32 points.", "The default is 130 words a minute.", "The default is 60 percent."). Flip keeps its label "Flip camera" with the new symbol.

**The box's handle:** today's, unchanged: "Resize script box", adjustable (swipe up or down grows or shrinks the box by 24 pt).

**Hidden items** during the countdown and the take (the row with More, the microphone, the box's handle) leave the accessibility tree, not only the screen.

**The microphone:** "Microphone, iPhone Microphone, button", hint "Chooses the microphone." The menu is the system's and reads its rows with "selected" on the checked one.

**Split take panel buttons:** labels and hints unchanged (`SplitTakeCopy`); focus returns to Play after the player closes (today's rule).

### 10.4 Dynamic Type

- **Tile labels** grow up to xLarge (15 pt), the largest size at which "Darkness" fits a 76 pt tile, then stop; a long press shows the label in the Large Content Viewer (as the Edit strip and the Split take pager do).
- **The card:** the name and the value grow to AX5. When the name and value no longer fit one line, they stack (name above value) and the card grows; the slider row stays 44 pt. Past the cap in 7.6 the card's content scrolls.
- **The panel:** the message and buttons grow; buttons wrap to more rows and, at the accessibility sizes, stack one per row at the panel's width (today's fallback). Past the cap in 7.6 the panel scrolls; the box never drops below three lines.
- Record's caption keeps its AX2 cap, the pager its xxxLarge cap (unchanged).
- The microphone menu and the Camera settings sheet are system controls and grow on their own.

### 10.5 Reduce Motion

| Moment | Default | Reduce Motion |
|---|---|---|
| A card opens | Fades in and rises 8 pt, 0.18 s ease-out | Fades in, 0.15 s |
| Switching tools | The card's content cross-fades in place, 0.12 s | Instant |
| A card closes | Fades out, 0.15 s; the knob or panel fades in | Same fades |
| The box's outline and handle | Fade out with the row on Record and back with it, 0.2 s | Same |
| Record | Row (More with it), band, microphone and the box's handle fade out, 0.2 s; Record's plate and symbol cross-fade, 0.15 s | Same (a fade is not motion) |
| Dual switching | System spinner | System spinner |

Nothing on the row bounces, slides sideways or loops.

---

## 11. UX copy

Short, plain, second-language friendly. No new jargon. Existing strings that stay are marked.

### 11.1 The row

| String | Status | Note |
|---|---|---|
| Size / Speed / Darkness / Dual | New on the camera (the prototype's) | Tile labels |
| More | New (revision 3) | The last tile; VoiceOver hint "Opens the camera settings." |
| PRO | Kept (Edit strip) | Tag on Dual for Free |

### 11.2 The cards

| Card | Name | Value | Other |
|---|---|---|---|
| Size | Text size | 32 (the number alone; VoiceOver "32 points") | |
| Speed | Speed | 130 words a minute | |
| Darkness | Darkness | 60% | |

No Reset on any card (revision 4), so the strings "Reset", "Reset text size", "Reset speed" and "Reset darkness" are not used. VoiceOver strings: the slider's value at the default ends with ", the default"; its hints "The default is 32 points." / "The default is 130 words a minute." / "The default is 60 percent.". The box's handle keeps today's "Resize script box".

### 11.3 Dual

| String | Where |
|---|---|
| Two cameras use about twice the space. | Notice while Dual is on, before Record |
| Two cameras can't run right now. Try again in a minute. | After a failed switch |
| Your iPhone is too warm for two cameras. Let it cool down, then try again. | Too warm, before the switch |
| Two cameras at once | Pro sheet title (slice 12 owns the final sheet) |
| Show your face and what you are talking about, in one take. | Pro sheet body |
| Get Pro / Not now | Pro sheet buttons ("Get Pro" is SET-3's name for the purchase; "Not now" is the app's existing dismiss word) |
| Dual, Pro / off / on / switching | VoiceOver |
| Records your face and the back camera at once. | VoiceOver hint |

### 11.4 The microphone

| String | Where |
|---|---|
| Microphone | Menu title; the button's VoiceOver label (kept) |
| (the microphone's own name) | Menu rows, checkmark on the active one; the button's VoiceOver value |
| Connect AirPods or a mic to see it here. | Dimmed line when only the built-in microphone is there |
| No microphone right now | Kept (moved from the settings sheet) |
| AirPods Pro disconnected. Using the iPhone microphone. | Notice when the chosen microphone goes before Record (the name is the device's) |
| Chooses the microphone. | VoiceOver hint |

### 11.5 Camera settings (opened by More)

Changed (revision 4): "Mirror" becomes **"Mirror output"** on both cameras, so it is clear it changes the saved video, not the preview; one line at the default size on the XR (106 pt, 177 to spare) and the SE (138 to spare). Unchanged strings: "Camera settings", "Thumb scroll", "720p", "1080p", "Script", "Camera side" (Auto, Left, Right), "Pause on silence", "The text waits when you stop talking. In a noisy place, turn this off.", "Split take", "Tight cuts", its footer, "Fixed for this Split take, so the sentences match." Removed: "Text size", "Darkness", "Speed", the Microphone section, and the gear button with its label (the More tile opens the sheet).

### 11.6 Split take panel

Every string kept from `SplitTakeCopy` (Play N, Redo N, Keep it, Play all, Finish, Finish with N sentences, the messages, "How Split take works"). Only their buttons' shape and layout change.

---

## 12. What the prototype did badly, and what we keep

**Keep:** the row of icon-over-label tiles above Record (revision 3: Resize is not a tile; the box keeps today's handle); one tool at a time with its control just above the row; the row hidden during the take with its place kept so the knob holds still; the PRO tag on Dual; no Dual tile on a phone that cannot run both cameras; the landscape column on the far side.

**Do differently:**

| Prototype | Problem | Here |
|---|---|---|
| Tile labels 11 pt with a scale factor down to 0.75 (8 pt) | Too small to read; a control's name is never under 13 (Edit page rule) | 13 pt, a cap and the Large Content Viewer instead of shrinking |
| Open and on both drawn saffron, open with a 2 pt ring | Open Size and Dual on look alike | Open is a face, on is a dot |
| Size and Speed showed a bare number ("32", "18") | A number with no unit or name | A name and a value in words |
| Speed in points a second, 5 to 60 | Changed with the text size (record 0045) | 90 to 180 words a minute (record 0073) |
| Warnings and the distance note hidden while any tool was open | Hid why Record was unavailable | Notices always stay above the slot |
| Listen as the first tile on Split take | Mixed an action with settings | Listen stays beside Record (founder's row) |
| Camera side and Follow my voice inside the Resize and Speed panels | Panels of different heights, the box jumping | Every card one size; those settings stay in Camera settings, behind More |
| Tool band at `camBg` 55% | White labels fall to about 4.7 over a white wall, and the open state to under 3 | 85% |
| Opening a tool did not move VoiceOver focus | A VoiceOver user taps a tile and nothing seems to happen | Focus to the slider, back to the tile |
| Box running up under the notch with Back over it | Rejected in record 0025 | Production's box under the top row |

---

## 13. What this changes in the records and the spec

For the CTO's Step 1 and decision record; none of this is written anywhere yet.

- **Record 0025 decision 1** (the tools in the gear sheet, Resize as an always-shown corner handle): superseded for the tools only; **the always-shown corner handle and outline stay** (revision 3).
- **Record 0024 decision 1** (one sheet from two buttons; the microphone list in the sheet): superseded for the microphone button and the list.
- **Record 0054 decision 5** (the bottom of both cameras): the 184 pt knob slot becomes a 120 pt slot above a 56 pt row plus 8 pt; the knob's 64 pt clearance above Record is unchanged. `CameraBottomMetrics` gains the row and its gap.
- **Record 0055 decision 1**: the panel's buttons change shape (36 pt, hugging); its rows and the box's footer rule stay.
- **Record's look** (revision 3): `recordingMainButton`'s system symbols give way to a drawn button (`spec.md` 5.6); no record covers it yet.
- **SAYFIE.md:** TEL-1 (the tools in a row, More last; resizing stays on the box), TEL-14 (the knob sits above the row; hidden while a tool is open on Full take), SET-1 (Camera settings, opened by More since the gear goes, keeps Mirror, Quality, Thumb scroll, Camera side, Pause on silence, Tight cuts), REC-8 (the microphone choice from its own button; the level live before Record, see open question 1), TEL-12 (landscape layout now designed).

---

## 14. Open questions, with my recommendation

1. **The live microphone level during a take.** REC-8 asks for the level "live before and during a take"; the founder's decision 4 hides the microphone button while recording, so the level is gone during the take. **Recommend:** accept the hiding and change REC-8 to "live before Record", since its stated purpose is to catch a silent microphone before Record. If a microphone dying mid-take turns out to matter, add a notice later ("No sound from your microphone.") after three seconds of digital silence, rather than bring the button back.
2. **Microphone choice as a native menu.** A system pull-down menu, or a small custom list with a live level beside each microphone. **Recommend: the native menu.** It is accessible and compact for free, and the level the reader needs is on the button that stays visible next to it.
3. **Tile widths: equal shares or fixed fifths.** Equal shares (four tiles of 95.5 pt now, five of 76.4 pt with Dual) or five fixed slots on both cameras so each tool sits in the same place on Full take and Split take. **Recommend: equal shares**, as the prototype. The row sits over a centred Record, and an empty fifth slot reads as a missing tool. The cost is that the four tiles shift once when Dual arrives.
4. **The card replaces the knob and the panel, never stacks.** **Recommend: yes.** It keeps the card just above the row (decision 3), keeps Split take's budget (7.2), and one thing in the slot at a time is easier to read. The cost: a Split take reader closes the tool to see Play and Finish again.
5. **The box's height on whole lines.** Withdrawn from this round: revision 3 keeps the box and its handle exactly as production has them. Worth its own small change later (on release, round the height to whole lines with `ScriptBoxMetrics.height(lines:)`), with the founder's yes.
6. **Seeing the speed.** The Speed card shows the value only; the text does not move before Record. A preview (the text moving at the new speed while the card is open, back to the start when it closes) would let the reader feel the pace. **Recommend: not in this round.** It interacts with Pause on silence (the text waits for a voice) and is a feature, not a layout; note it for after the founder has used the row.
7. **Reset on the cards.** Settled by the founder in revision 4: **no Reset on any card.** The default tick on the rail, the haptic at the default and the stepped slider are the way back; VoiceOver hears the default in the value and the hint. If testing shows readers cannot find the default, the next step is a snap at the tick, not Reset again.
8. **Short phones.** iOS 18 also runs on the iPhone SE (667 pt tall), though the brief names the XR as the smallest phone. On the SE, Split take's old-words panel would scroll by about 35 pt to keep the box at three lines. **Recommend:** confirm whether the SE is supported; if it is, accept the scroll and check it on the SE simulator in the build round.

9. **"More" as the tile's word.** It names no setting, so a reader may not guess Mirror and Quality are behind it. **Recommend:** keep the founder's word; the sheet's title "Camera settings" answers the question on the first tap, and VoiceOver's hint says it before.
10. **Record's see-through circle on a bright picture** (revision 3). The red Stop square passes at the default Darkness (3.12 : 1 over a white wall) but not at Darkness 0 (1.22). **Recommend:** accept it with Increase Contrast making the circle opaque; the reader is looking at the words, not Stop, and the clock pill says the take is running. `spec.md` question 2 has the alternatives.

**For the UI designer (no founder decision needed):** the exact tile icon at 22 pt for Dual; whether the band's top edge needs a hairline; the face window's place with Dual on (slice 11); the Pro sheet's final form (slice 12).
