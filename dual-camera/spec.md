Dual camera UI spec (slice 11, REC-11, 2026-11-13): the camera showing the whole 9:16 frame with the face window at its free corner, Darkness only behind the script, dual's darker chrome faces, the switch's words, the Edit page's Layout tool (four tiles, three sizes, four snap corners, the selection and corner outlines), split layouts both turns, the short pane on Free, the stopped-camera line and the Dual badge, with one layout rule for the window shared by the camera, the Edit preview, full screen, the thumbnail and the export; drawn in pen.dev at 414 x 896.

**Approved by the founder on 2026-11-13**, with the nine open questions of `ux.md` section 13 answered as recommended and the status bar kept with a shade.

# Dual camera - spec for engineers

Related: [[ux]] (this folder's `ux.md`: behaviour, flows, edge cases, states, copy, VoiceOver), the camera tools [[spec]] (`design/camera-tools/spec.md`: the row, the band, Record, the landscape columns), the Edit page [[spec]] (`design/edit-page/spec.md`), B-roll's [[spec]] (`design/b-roll/spec.md`), [[brand]], records 0017, 0054, 0060, 0063, 0069, 0070, 0074, 0076.

`ux.md` stays the source for behaviour (sections 2 to 9), copy (10) and VoiceOver (10.4, 11.1). This file adds the look, every number, and the places where the drawing departs from it (section 2). The CTO's review is applied: the nine calls of `ux.md` section 0 stand, the founder questions 1 to 8 are drawn with `ux.md`'s recommended answers, the darker chrome faces apply in dual only, and the window's look is one drawing with its numbers as shares of the frame (section 3).

---

## 1. Files

| What | Where |
|---|---|
| Design file (new; built from an empty document by the scripts; no other `.pen` was opened, copied or written, and the SHA-256 of the 18 other `.pen` files under `design/` was the same before and after) | `design/dual-camera/dual-camera.pen` |
| Exports, 2x (XR 828 x 1792, iPhone 13 780 x 1688, SE 750 x 1334, sideways 1792 x 828; the board 3520 x 7000) | `design/dual-camera/exports/*.png` |
| Overviews: every portrait frame 400 wide in three rows; the two sideways frames 800 wide | `exports/overview-portrait.png`, `exports/overview-landscape.png` |
| Scripts that rebuild the `.pen` and every PNG (`sh design/dual-camera/scripts/make.sh`, about 45 s) | `design/dual-camera/scripts/` (`lib.js` the parts and the layout rule, `edit.js` the Edit page, `s00.js` the board, `s01.js`, `s05.js`, `s06.js`, `s10.js` the screens, `overviews.sh`) |
| Every ratio in section 9 (`python3 -I scripts/contrast.py`) | `design/dual-camera/scripts/contrast.py` |
| Stand-in pictures: the speaker (`face.png`, copied from `design/edit-page/images/camera-front.png`) and the coffee shop as the back camera's scene (`scene.jpg`, from `design/b-roll/images/shop.jpg`) | `design/dual-camera/images/` |

| # | Export | Shows |
|---|---|---|
| 00 | `00-board.png` | 1 the layout rule and worked examples, with upright and sideways diagrams; 2 the window's look, three sizes on a white wall and in a dim room in a 1080 x 1920 export, the export's corner at 1 px = 1 pt, the camera's window at 1:1, the two Edit preview sizes; 3 the four corners with the default captions and an app's overlay, both turns; 4 the layout tiles both turns and the eight mini-frames at 4x; 5 Darkness behind the script on a white wall and on the scene, with its profile; 6 the switch's capsule; 7 dual's chrome faces on a white wall and the status shade; 8 the Layout preview's marks at 3x; 9 the Dual badge (1:1 and 3x) and the strip once Music lands (as built and proposed); 10 the new contrast pairs |
| 01a | `01a-camera-dual-ready-xr.png` | XR, lens on the right: the scene filling the width from the top, black below 736, the window top left, Darkness behind the box only, the space note, Dual on, no Flip |
| 01b | `01b-camera-dual-ready-iphone-13-lens-left.png` | iPhone 13 (390 x 844, lens on the left): the box at the left, the window top right under the microphone |
| 02 | `02-camera-switching-to-two-cameras.png` | The frozen one-camera frame blurred under black 40%, "Starting two cameras…", the Dual spinner, More waiting, Flip fading (drawn at 40%), Record at 45% |
| 03 | `03-camera-dual-recording.png` | Recording: the window stays, the darkened area stays, outline and handle gone, row, band and microphone gone, Stop in the black under the frame |
| 04 | `04-camera-dual-warm-and-low-on-space.png` | The low-space warning with both counts and the dual heat line, in the one notice box production draws |
| 05a | `05a-camera-sideways-lens-left-ready.png` | Sideways, lens on the left: the 736 x 414 frame, black under the record column, the window bottom left under the box, the note at the top of the slot, Dual on in the tool column, no Flip |
| 05b | `05b-camera-sideways-lens-left-recording.png` | The same recording: the clock at the slot's top right, Stop, the tool column gone |
| 06 | `06-edit-page-dual-take.png` | The Edit page of a dual take: the take as recorded, "· 2 cameras" in the summary, Layout in the strip before Frame |
| 07a | `07a-layout-pane-window-after-tap-bottom-right.png` | The Layout pane: the window moved to the bottom right at Medium, its selection, dashed outlines at the other three corners; Window / your face chosen, Medium chosen, the line |
| 07b | `07b-layout-pane-dragging.png` | Dragging: every corner outlined, the nearest (bottom left) solid; the cyan circle marks the finger and is not UI |
| 08a | `08a-layout-pane-split-face-below.png` | Split / face below: scene above, face below, no gap; no Size, no corners; the split line |
| 08b | `08b-edit-page-sideways-split-face-right.png` | A sideways dual take in Split / face right, no pane; Layout applied (saffron icon, dot) |
| 09 | `09-layout-pane-on-free.png` | Free: the short pane over a split made while Pro, kept; "Layout" with PRO in the bar, no ✓ |
| 10a | `10a-edit-page-back-camera-stopped-early.png` | The back camera stopped at 2:10: at 2:13 the face fills the frame; the filmstrip turns to the face's frames at 2:10; the summary's warning line |
| 10b | `10b-takes-page-dual-badge.png` | The Takes page: Take 5's thumbnail as laid out with the Dual badge where Split take's sits |
| 11 | `11-iphone-se-dual-ready.png` | iPhone SE (375 x 667, lens on the left): the frame is the screen; the window top right; the band over the frame from 487 |

**How the mockups stand in for the device.** Inter draws the system font (the script, notices, status bar, clock), lucide icons draw the SF Symbols (the names in this file are the ones to use; `picture-in-picture-2` stands in for `rectangle.inset.bottomtrailing.filled`), the pictures are photographs used as stand-ins. Everything new is Plus Jakarta Sans or Bricolage Grotesque as in the app. Production's radii are used: `Theme.radius` 8, `Theme.radiusMark` 4, `Theme.radiusPicture` 6.

---

## 2. Where I depart from `ux.md`, and why

1. **The insets are tuned** (`ux.md` 4.3 invited it): top corners start **18%** down (was 17%), bottom corners end **24%** up (was 22%), the sideways side inset is **7.5%** of the width (was 8%).
   - 18%: on the XR the window's top lands at 132.48, level with the script box's top (132) instead of 7 pt above it, and it clears the iPhone 13's microphone by 17.8 pt (11 at 17%).
   - 24%: the default captions are two rows upright (about 19 characters a row at Spotlight, size 1.2), and at 78% the bottom window's edge met the caption block within 1.4 px; at 76% they keep 40 px (2%) of air (board 3).
   - 7.5%: the camera's box sits 56 pt from the lens edge sideways (48 safe area + 8), and 7.5% of 736 is 55.2, so the window lines up with the box's edge (8% put it 3 pt off). Mirrored, the right edges meet at 840 and 840.8.
   - Consequences: XR upright window at y 132.48 (`ux.md`: 125); sideways at y 211.1 (219); the sideways box's dual limit 195 tall (203), still four lines at 32; the SE window at y 120 (113); the SE sideways box limit 175 (183), still three lines.
2. **Medium is exactly a third** of the shorter side (`ux.md`: 33%): 360 x 480 in a 1080 x 1920 export, whole pixels.
3. **The window's look: a white edge inside and a black 45% line outside, no shadow.** It reads on a white wall (the grey line, 3.36 : 1) and in a dark room (the white edge, 16.67 : 1), and two strokes are drawn identically by SwiftUI, Core Image and the compositor at every scale, where a blur is drawn differently by each and costs a pass a frame.
4. **The window does not change with Increase Contrast** (`ux.md` 11.4: "the window's edge goes stronger"). It is part of the video: a stronger edge in the camera would no longer be what the export holds. The chrome around it does follow Increase Contrast.
5. **The selection on the Layout preview is the playhead's line bent round the window**, not B-roll's box: 1 black, 2 white, 1 black, centred 2.5 pt outside the window's edge, no knobs. The window already wears a white edge and a grey line, so B-roll's 1.5 white with a 1 black edge drawn on that edge would barely change it; the outside ring clearly says "selected". B-roll's corner knobs promise a pinch that Layout does not have.
6. **Layout tiles are Frame's tiles as built**, which share the row (`FrameShapeTile`: `minWidth 72, maxWidth .infinity`): 89.5 x 72 on the XR, not 72 packed left; the sub-label is `.caption` (Jakarta Bold 12) as built, not 11.
7. **The short pane on Free follows `ShortPaneBody` as built**: headline, sentence, the kept line, then the teaser tiles, then Not now; the kept line at `.row` 14 `camText2` (`ux.md` 7.13 put it under the tiles at 12).
8. **Notices stay one box** with their lines 4 apart, as `RecordingView.noticeLines` draws them (`ux.md` 7.4 drew two boxes); in dual the box's face is `camBg` 90%.
9. **A status shade in dual (new).** With the picture no longer darkened, the system's white status words vanish on a bright scene; `ux.md` 11.4 lists every other piece of chrome but not the status bar. Upright only (iOS hides it sideways). Alternative in section 11.
10. **More during a switch is drawn Unavailable** (`camText3`, disabled): `ux.md` says it waits; this is its look.
11. **The lens-left phone is drawn on an iPhone 13** (390 x 844), the founder's phone, rather than the XR with Camera side set to Left.
12. **The mini-frames' window sits at a fixed corner** (top left upright, bottom left sideways), not the draft's corner: the tiles name an arrangement, the preview shows the place.

---

## 3. The face window: one rule, one drawing

### 3.1 The rule (a pure function of the output frame)

Inputs: the output frame W x H (pixels in the export, points on a screen), the corner (top left, top right, bottom left, bottom right), the size (Small, Medium, Large). S is the shorter side of the frame. Upright means H >= W.

| Part | Upright take | Sideways take |
|---|---|---|
| Shape | 3:4 (w:h) | 4:3 |
| The window's shorter side | **Small 0.25 S** (the camera's), **Medium S / 3**, **Large 0.40 S** | the same |
| Side inset (left corners: x; right corners: W - inset - w) | **0.04 W** | **0.075 W** |
| Top corners: y | **0.18 H** | 0.18 H |
| Bottom corners: y + h | **0.76 H** | 0.76 H |
| Corner radius | **0.03 S** | 0.03 S |
| Edge, a stroke inside the window's rect | **0.005 S, white 100%** | the same |
| Line, a stroke outside the window's rect | **0.0025 S, black 45%** | the same |
| Content | the other camera's frame, **centre-cropped** to the window's shape (the face mirrored as Mirror output decides, as today) | the same |
| The camera's corner (the camera never moves it) | top, away from the script box | bottom, on the box's side |

```
func window(frame W, H, corner, size) -> (rect, radius, edge, line)
  S = min(W, H); upright = H >= W
  short = S * [0.25, 1/3, 0.40][size]
  (w, h) = upright ? (short, short * 4/3) : (short * 4/3, short)
  inset = (upright ? 0.04 : 0.075) * W
  x = corner.isLeft ? inset : W - inset - w
  y = corner.isTop ? 0.18 * H : 0.76 * H - h
  return (CGRect(x, y, w, h), 0.03 * S, 0.005 * S, 0.0025 * S)
```

It belongs in `SayfieCore` beside `FrameFit` (`ux.md` question 14). Every place calls it with its own frame size, so the numbers below are results, never constants.

**The drawing**, back to front: the large picture (or the split) filling the frame; the window's content clipped to a rounded rect of `radius`; the edge stroked inside that rect; the line stroked outside it. Nothing else: no shadow, no blur, no Increase Contrast variant.

### 3.2 Worked results

| Place | Frame | Small | Medium | Large | Radius | Edge / line |
|---|---|---|---|---|---|---|
| Export upright (px) | 1080 x 1920 | 270 x 360; tl 43.2, 345.6; tr 766.8, 345.6; bl 43.2, 1099.2; br 766.8, 1099.2 | 360 x 480; br 676.8, 979.2 | 432 x 576; br 604.8, 883.2 | 32.4 | 5.4 / 2.7 |
| Export sideways (px) | 1920 x 1080 | 360 x 270; tl 144, 194.4; bl 144, 550.8; br 1416, 550.8 | 480 x 360; br 1296, 460.8 | 576 x 432; br 1200, 388.8 | 32.4 | 5.4 / 2.7 |
| XR camera upright (pt) | 414 x 736 at 0, 0 | **103.5 x 138 at 16.56, 132.48** (tl, lens right) | | | 12.42 | 2.07 / 1.03 |
| XR camera sideways, lens left | 736 x 414 at 0, 0 | **138 x 103.5 at 55.2, 211.14** (bl) | | | 12.42 | 2.07 / 1.03 |
| XR camera sideways, lens right | 736 x 414 at 160, 0 | **at 702.8, 211.14** (br) | | | 12.42 | 2.07 / 1.03 |
| iPhone 13 camera upright, lens left | 390 x 693.33 | **97.5 x 130 at 276.9, 124.8** (tr) | | | 11.7 | 1.95 / 0.97 |
| SE camera upright, lens left | 375 x 666.67 | **93.75 x 125 at 266.25, 120** (tr) | | | 11.25 | 1.88 / 0.94 |
| Edit page preview (screen pt) | 294.75 x 524 at 59.63, 92 | 73.69 x 98.25; tl 71.42, 186.32 | 98.25 x 131 | 117.9 x 157.2 | 8.84 | 1.47 / 0.74 |
| Layout pane preview (screen pt) | 168.75 x 300 at 122.63, 92 | 42.19 x 56.25; tl 129.38, 146 | **56.25 x 75; br 228.38, 245** | 67.5 x 90 | 5.06 | 0.84 / 0.42 |
| Sideways take on the page | 374 x 210.38 at 20, 248.81 | 70.13 x 52.59 | 93.5 x 70.13 | 112.2 x 84.15 | 6.31 | 1.05 / 0.53 |
| Takes thumbnail (aspect-filled) | 64 x 113.78, centred on 64 x 64 | 16 x 21.3 at 2.56, 20.48 in the frame, so its top sits at y -4.4 in the square and 4.4 pt is cut | | | 1.92 | 0.32 / 0.16 |

Full screen and Day 1 use the same function at their own frame size. The thumbnail is made from the laid-out frame (`ux.md` 5.7), so a top window shows only partly in the 64 pt square (board 9).

### 3.3 Split

- Upright: two halves, each W x H/2, the first on top; sideways: each W/2 x H, the first at the left. No gap, square corners, no edge.
- "face below" and "face right" put the scene first; "face above" and "face left" put the face first.
- Each half is a centre crop of its camera's frame: upright a 9:8 band from 25% to 75% of the height; sideways an 8:9 band from 25% to 75% of the width.

### 3.4 Layer order (camera, preview, full screen, export)

The large picture or the split; Frame's crop of it; **the window** (it keeps its corner of Frame's shape); b-roll (a Full b-roll covers the window, record 0070 unchanged); captions over everything. On screen only, never exported: the camera's Darkness area, its chrome, and the Layout preview's marks.

---

## 4. The camera with Dual on

### 4.1 Geometry, upright

| Part | XR (414 x 896), lens right | iPhone 13 (390 x 844), lens left | SE (375 x 667), lens left |
|---|---|---|---|
| The frame (9:16, full width, from y 0) | 414 x 736; black 736 to 896 | 390 x 693.33; black below | 375 x 666.67 (the screen) |
| Status shade | 0 to 64 | 0 to 64 | 0 to 36 (solid to 18) |
| Close, Microphone (44) | 16, 64 and 354, 64 | 16, 63 and 330, 63 | 16, 36 and 315, 36 |
| Window (Small) | 103.5 x 138 at 16.56, 132.48 (tl) | 97.5 x 130 at 276.9, 124.8 (tr) | 93.75 x 125 at 266.25, 120 (tr) |
| Script box, standard | 255 x 154 at 143, 132 | 239 x 154 at 16, 131 | 229 x 154 at 16, 104 |
| Box to window | 22.9 | 21.9 | 21.25 |
| Box's largest width in dual (stops 8 before the window) | 270 (from x 128.06) | 253 (to x 268.9) | 242 (to x 258.25) |
| Darkened area (box + 6, radius 18) | 267 x 166 at 137, 126 | 251 x 166 at 10, 125 | 241 x 166 at 10, 98 |
| Notices, bottom edge (16 above the knob's touch area) | 550 | 498 | 347 |
| Knob drawn (72 x 104) | 171, 574 | 159, 522 | 151.5, 371 |
| Band, row (five tiles) | 690; 698 to 754, tiles 76.4 | 638; 646 to 702, tiles 71.6 | 487; 495 to 551, tiles 68.6 |
| Record (72), no Flip | 171, 766 | 159, 714 | 151.5, 563 |
| Switch capsule centre | 207, 448 | 195, 422 | 187.5, 333.5 |

- **Before Record** the band covers the frame's last 46 pt on the XR (55 on the 13, 180 on the SE). The band's `camBg` 85% sits over the scene to 736 and over black below, so its colour steps very slightly at 736; that is the frame's edge, left visible on purpose.
- **During the take** Stop sits in the black under the frame on the XR and the 13, over the picture on the SE (as with one camera).
- **Turning Dual off** gives back the full-screen one-camera picture, Flip and the box's own saved size.

### 4.2 Geometry, sideways (XR 896 x 414; `CameraLandscapeLayout` unchanged)

| Part | Lens on the left (05a, 05b) | Lens on the right (mirrored, x' = 896 - x - w) |
|---|---|---|
| The frame (16:9, full height, from the lens edge) | 736 x 414 at 0; black 736 to 896 | at 160; black 0 to 160 |
| Window (Small, bottom, under the box) | 138 x 103.5 at 55.2, 211.14 | at 702.8, 211.14 |
| Box, standard | 205 x 154 at 56, 8 | at 635, 8 |
| Box's largest height in dual (stops 8 above the window) | 195 (four lines at 32; two at 48) | the same |
| Darkened area | 217 x 166 at 50, 2 | at 629, 2 |
| Microphone | 616, 8 | 236, 8 |
| Notices | top of the slot, from y 60, centred at x 520, text at most 232 wide | centred at x 376 |
| Tool column, five tiles (band 41 to 353) | 668 to 744, straddling the frame's edge at 736 | 152 to 228 |
| Close, Record (no Flip) | 774, 8 and 760, 160.5 | 78, 8 and 64, 160.5 |
| Clock pill (recording) | right edge at 660, the microphone's row | left edge at 236 |

No status bar and no knob sideways, as today. The screen holds its turn during a take (record 0076).

### 4.3 Darkness behind the script (dual only)

- **Shape**: the box's rectangle grown by **6 pt** on every side, corner radius **18** (the box's 12 + 6), black at the Darkness value (default 60%), blurred with a Gaussian of **standard deviation 5 pt**. Drawn over the picture and under the box's words, outline and handle.
- **Profile** from the box's edge outwards (board 5): 100% under the words (12 pt in), 88% at the edge, 50% at 6 pt out, 12% at 12, 2% at 16. That profile is the contract: SwiftUI's `.blur(radius:)` maps its radius to the Gaussian differently from Core Image and from pen.dev (whose radius is about 1.87 sigma), so check the built result against these numbers with a screenshot and set the radius by it.
- It follows the box live as it is resized, and stays during the countdown and the take (only the outline and handle hide).
- The scene and the window are never darkened. One camera keeps today's whole-screen Darkness.

### 4.4 Dual's chrome faces (dual only; one camera keeps today's)

| Part | One camera (today) | Dual |
|---|---|---|
| Close, Microphone discs | black 35% | **`camBg` 60%** (#1A1A1A99) |
| Notices | `.thinMaterial`, radius 12 | **`camBg` 90%** (#1A1A1AE6), radius 12, padding 8, lines 4 apart, system footnote 13 white, centred, at most 366 wide (XR) |
| Knob face | black 45% | **black 60%**; its 1.5 pt white 70% stroke and glyphs unchanged |
| Countdown | the 120 pt number with a shadow | the number on a **160 pt `camBg` 60% disc** |
| Status bar (upright) | over the darkened picture | over the **status shade**: a vertical gradient, black 45% from y 0 to 30 (under the words), fading to 0 at y 64 (SE: to 18, then 0 at 36) |
| Switch capsule | | `camBg` 90%, radius 20, padding 10 / 16, Jakarta Medium 15 (`.subheadlineMedium`) white |

Increase Contrast: discs, notices, the capsule, the knob and the status shade go to 100% of their colour. During a switch the old one-camera faces stay until the new picture shows.

### 4.5 The Dual tile and the switch (camera tools 5.2's tile, unchanged in size)

| State | Tile | Picture | Others |
|---|---|---|---|
| Off | default, white icon | one camera, full screen | Flip shown |
| Switching | the system spinner (20) in the icon's place, taps ignored | the last frame frozen, blurred (20 pt, 0.2 s), black 40% veil; the capsule "Starting two cameras…" or "Back to one camera…" centred on the screen (the frozen picture fills it) | More Unavailable (`camText3`); Flip fades out over 0.2 s (02 draws it at 40%); Record at 45% and disabled |
| On | `accent` icon, 6 pt `accent` dot with a 1.5 pt `camBg` ring at the icon's top right | 4.1 or 4.2 | Flip hidden, out of the accessibility tree |
| Pro (Free) | `ProTag` at the icon's top right | one camera | |
| Unavailable (camera starting) | `camText3` | black | |

The new picture cross-fades in over 0.25 s. A failure or 5 s without both cameras returns to one camera with the notice (`ux.md` 3.6).

### 4.6 Notices in dual (`ux.md` 3.7, 3.8; one box, as built)

- The space note replaces `SpaceLeft`'s line: "Two cameras use about twice the space: about 40 min left." One line on the XR (13 pt, about 350 wide); two on the 13 and the SE.
- Below 500 MB: "About 6 min of space left with two cameras, or 12 min with one."; at serious heat a second line in the same box: "The phone is getting warm. Two cameras make it warmer, so a long take may stop by itself." (04).
- Gone at Record and when Dual turns off.

### 4.7 Ready, countdown, recording

As `ux.md` 3.9; drawn in 01a (ready) and 03 (recording). The window, the frame's black and the darkened area show in all three; the outline, handle, note, row, band and microphone hide from the countdown on; the knob goes to half strength during the take; Record becomes Cancel, then Stop on its `camBg` 60% plate.

---

## 5. The Edit page with a dual take

### 5.1 Page geometry (XR; the Edit page spec's, unchanged)

| Zone | No pane | With the stopped-camera line | Pane open |
|---|---|---|---|
| Top bar | 44 to 88: Back, "Take 5", Export pill | the same | "Take 5" only |
| Stage | 92 to 616; picture 294.75 x 524 at 59.63 | 92 to 578; picture 273.38 x 486 at 70.31 | 92 to 392; picture 168.75 x 300 at 122.63 |
| Playback row | 620 to 656 | 582 to 618 | 396 to 432 |
| Track (filmstrip only, 64) | 656 to 720 | 618 to 682 | 432 to 496 |
| Summary | 728 to 770 | 690 to 770 | hidden |
| Strip / pane body | strip 780 to 896 | strip 780 to 896 | body 496 to 814 (318), bar 814 to 862 |

A sideways dual take: the picture 374 x 210.38, centred in the stage (no pane: at 20, 248.81; pane open: at 20, 136.81).

### 5.2 The page's parts

- **Summary**: "1 min 24 sec · 154 MB · 1080p · 2 cameras" (`.captionStrong` 12 `camText2`, one line on the XR), the star; then the stored line. The size is both files.
- **The stopped-camera line** (10a): under the summary's first line, `exclamationmark.triangle.fill` 13 `accent` at x 16, then the words at x 34, `.captionMedium` 12 `camText2`, 330 wide, wrapping (two lines on the XR: "The back camera stopped at 2:10. After that, only your face shows."; the face stopped: "The front camera stopped at 2:10. After that, only the back camera shows, with no sound."); 6 pt under it the stored line. The block grows by 38 and the stage gives up the same 38, on that take only. In the Layout pane the same line, in the same style, sits 12 pt under the pane's own line (`ux.md` 5.2's table and the 11.1 order; not drawn).
- **Filmstrip**: the large picture's frames (in split, the first half's); one cached set per camera file (`ux.md` question 13). After a camera stops, the tiles switch to the other camera at that time (10a: the face from 2:10, x 111 at 2:13).
- **Strip**: Trim, Captions, Cover, **Layout**, Frame, B-Roll (today's five built tools plus Layout: six 64 x 56 tiles from x 15 to 399). Layout: `rectangle.inset.bottomtrailing.filled` 22, "Layout" Medium 13, `camText2`; applied (the layout differs from the recording): `accent` icon and the 6 pt dot (08b); Free: the `ProTag` at its top right.

### 5.3 The Layout pane (07a, 07b, 08a)

| Part | Spec |
|---|---|
| Tiles (body + 12, 508 to 580) | Four, 8 apart from x 16, sharing 382: **89.5 x 72** each (Frame's `FrameShapeTile` as built). `camControl` face, radius 8. Top to bottom: the mini-frame (glyph slot 24 tall, from 6), the label at 34 (`.footnoteStrong` 13 white, centred), the sub-label at 51 (`.caption` 12 `camText2`, centred, `minimumScaleFactor` 0.85). Chosen: a 2 pt `accent` ring inside and the mini-frame in `accent`; others white |
| Tile words | Window / your face; Window / the scene; Split / face below; Split / face above. A sideways take: Split / face right; Split / face left |
| Mini-frames | Upright 14 x 24, sideways 24 x 14; outline 1.5 inside, radius 2. **Filled = your face, hollow = the scene.** Window / your face: an empty frame with a filled 6 x 8 window (8 x 6 sideways) 3 in from the side, 4 from the top (3 from the bottom sideways), radius 1. Window / the scene: a filled frame with a hollow window (the tile's face colour, a 1 pt outline) and a 1 pt gap round it. Split: the face's half filled (bottom, top, right or left) |
| Size (window layouts) | "Size" `.footnoteStrong` 13 white at 596 to 612; 4 below, **`PaneSegmented`** 382 x 30 (44 to the touch) at 616: Small, Medium, Large. Chosen: white face, radius 4, `.footnoteBold` `camBg`; others `.footnoteStrong` `camText2` |
| The line | Window layouts at 658: "Tap a corner of the picture to move the window there, or drag it." (two lines). Split at 596: "Each camera fills half of the video." `.captionMedium` 12 `camText2`, 382 wide |
| Bar | ✕, "Layout", ✓ (the pane bar as built) |

The body uses 194 of 318 pt (window layouts) and nothing scrolls on the XR at the default size; on the SE (240) it fits too.

### 5.4 The preview's marks (window layouts, pane open; never exported)

| Mark | Spec |
|---|---|
| The window, selected | A ring centred **2.5 pt outside** the window's rect, radius = the window's + 2.5: **1 pt black, 2 pt white, 1 pt black** (drawn as a 4 pt black stroke under a 2 pt white one). White against its own edges 21 : 1 on any picture. No knobs |
| The other three corners | The window's rounded rect at that corner, at the current size: **dashed 4 on, 3 off**, white **1.5** over black 60% **3**, butt caps, both strokes with the same dash phase |
| While dragging | All four corners outlined; the **nearest one solid** (the same two strokes, no dash); the window follows the finger clamped inside the frame |
| On release or a tap | The window glides to the corner (0.2 s ease-out, a light haptic; a cut under Reduce Motion); a tap picks the corner of the quarter tapped |
| Split | No marks; a tap plays and pauses, as on any pane |

### 5.5 Free (09)

`ShortPaneBody` with Layout's words: "Arrange your two cameras" (`.bar` Bricolage Bold 18), 6, "Put your face or the scene in a window, or split the video in two." (`.row` 14 `camText2`), 6, "This take keeps its layout. Changing it needs Pro." (`.row` 14 `camText2`, always shown: a dual take always has a layout), 14, the four tiles as a still (no ring, inert, one image to VoiceOver), 4, "Not now" (`.rowBold` 14 `accent`, 44 tall). The bar: ✕, "Layout" with the 16 pt PRO tag, no ✓. The preview, full screen and every export keep the take's layout.

### 5.6 Frame, B-roll, captions

No new drawing. Frame's preview draws the window in its corner of the new shape (it does not move with Frame's drag); B-roll's Placed fallback box starts top left when the window is at the top right (`ux.md` 5.5); captions keep their place and are drawn over the window. Board 3 shows that the default captions never meet a bottom corner.

---

## 6. The Takes page

The Dual badge on a dual take's thumbnail (10b), `TakeThumbnail`'s badge as built: `rectangle.inset.bottomtrailing.filled` 12 semibold `camText`, padding 3, on black 60%, radius 4 (`Theme.radiusMark`), 4 pt in from the thumbnail's bottom left (18 x 18). The thumbnail is the take as laid out, aspect-filled into the 64 pt square (radius 6), so an upright take's top window shows partly. VoiceOver: "Take 5, two cameras". The summary line is unchanged; the size is both files.

---

## 7. States at a glance

| Situation | Picture | Window | Darkness | Chrome | Tile |
|---|---|---|---|---|---|
| Off | one camera, full screen | none | whole screen | today's faces, Flip | default |
| Switching | frozen, blurred, black 40% veil, the capsule | (in the frozen frame) | none drawn | today's faces; More Unavailable; Flip fading; Record 45% | spinner |
| On, ready | the 9:16 frame from the top, black below | camera's corner, Small | behind the box | dual faces, status shade, note | on |
| On, countdown and take | the same | the same | the same | Close and the clock; Stop | hidden with the row |
| Warm or low on space | the same | the same | the same | the notice box with both lines | on |
| Free | one camera | none | whole screen | today's | PRO |
| Edit page, a dual take | as laid out | as laid out | | Layout in the strip | |
| A camera stopped early | both while both ran, then the other alone | | | the summary's line | |

---

## 8. Motion

| Moment | Default | Reduce Motion |
|---|---|---|
| Switch | freeze, blur 20 and veil 0.2 s; the new picture cross-fades in 0.25 s; Flip fades 0.2 s | cross-fades, no blur animation |
| The window with a turn (before Record) | moves with the rotation | cut |
| Tap or release to a corner | 0.2 s glide, light haptic | cut, haptic |
| Changing layout or size | cross-fade 0.2 s | cut |
| The segmented control's face | slides 0.2 s (as built) | cut |

---

## 9. Accessibility

### 9.1 Contrast (WCAG 2.x, computed by `scripts/contrast.py`, worst case a white wall)

| Pair | Ratio | Needs |
|---|---|---|
| White symbol on Close and Microphone, `camBg` 60% over white (#767676) | **4.54** | 3 (today's black 35%: 2.43, fails) |
| White words on a notice or the switch capsule, `camBg` 90% over white (#313131) | **13.01** | 4.5 |
| White glyphs on the knob, black 60% over white (#666666) | **5.74** | 3 (today's 45%: 3.36) |
| The countdown on its `camBg` 60% disc over white | **4.54** | 3 |
| Words in the box over Darkness 60% on white (#666666) | **5.74** | 4.5 |
| Status words over the shade (black 45%) on white (#8C8C8C) | **3.36** | 3 |
| Window edge, white against a dark room (#1E1E1E) | **16.67** | 3 (graphic) |
| Window line, black 45% against a white wall | **3.36** | 3 (graphic) |
| Selection ring, white against its black edges | **21.00** | 3 |
| Dashed outline, white against its black 60% edge on white | **5.74** | 3 |
| Layout tile label, white on #434343 | **9.89** | 4.5 |
| Tile sub-label, `camText2` on #434343 | **6.94** | 4.5 |
| Chosen ring and mini-frame, `accent` on #434343 | **5.34** | 3 |
| Size, other words `camText2` on #434343; chosen `camBg` on white | **6.94; 17.40** | 4.5 |
| The pane's line and the short pane's words, `camText2` on `camBg` | **11.17** | 4.5 |
| Stopped-camera line, `camText2` on black | **12.68** | 4.5 |
| Its glyph, `accent` on black | **11.33** | 3 |
| Dual badge glyph, white on black 60% over white | **5.74** | 3 |

The window's edge and line are part of the video, not a control: the numbers say it reads on both extremes, they are not a WCAG requirement. Everything else unchanged keeps the camera tools' and the Edit page's numbers.

### 9.2 Touch targets

No new camera target (the window is not a control in the camera; a tap on it is a tap on the picture). Layout tiles 89.5 x 72; Size's segments 44 tall; the whole preview takes the tap and the drag, so the window (42 to 68 pt wide on the pane preview) is never the target itself.

### 9.3 VoiceOver, Dynamic Type

As `ux.md` 10.4 and 11.1 to 11.3. The tiles are buttons labelled "Your face in a window" and so on with the Selected trait; the teaser on Free is one element; `ux.md` 10.4 gives it no label, so I propose "Four layouts: two windows and two splits" (new copy, for the CTO). Tile labels stop at xLarge with the Large Content Viewer; at accessibility sizes the four tiles wrap two by two (each half the width) and the body scrolls. The stopped-camera line grows and the stage gives up its height.

---

## 10. Responsive behaviour

- **The frame in the camera** is always the take's whole frame fitted to the screen's width (upright) or height (sideways), from the top (upright) or the lens edge (sideways). On a 16:9 screen (SE) it is the screen. On a Pro Max (430 x 932) it is 430 x 764.4, black below.
- **The window** is always the function of section 3 on that frame, so it scales with the phone; the chrome does not.
- **The box's dual limit** is the window's near edge minus 8 (upright width, sideways height), recomputed per phone and turn; the standard box fits on every phone in both turns.
- **The Edit page** follows its own stage rule; the window is computed on whatever picture size the stage gives.
- **Wider phones**: the tiles share the wider row; Size stays full width.

---

## 11. Open questions

For the founder (`ux.md` 13, drawn with its recommended answers, the CTO's call): no swap in the camera; Small by default; no layout memory; a Full b-roll covers the window; captions keep their place; Free cannot change the layout; centre crop in split; Darkness behind the script only (to be checked outdoors on the XR). One more:

1. **A bottom right window sits partly under TikTok's and Reels' column of buttons** (board 3, an approximate overlay). Recommend no change and no warning in release 1: it is true of any picture in that corner, and the user sees where the window is.

For Gilfoyle:

2. **Status bar in dual: the shade (drawn) or hide it** (iOS Camera's choice). The shade keeps the battery and time readable at 3.36 : 1 and touches only the top 64 pt, which is above the window and the box; hiding is simpler but differs from one camera. Recommend the shade.
3. **The darkened area's blur**: set SwiftUI's radius by the profile in 4.3 with a device screenshot, since the radius conventions differ.
4. **The window ignores Increase Contrast** (section 2, point 4): confirm.
5. **The strip once Music lands** (board 9): as built, the seventh tile shows only 15 pt (the edge of "B-Roll"'s B), so the strip barely shows that it scrolls. Recommend, in the Music round, tiles of (width - 15) / 6.5 when there are more than six tools: 61.4 pt on the XR, half of the seventh icon showing.
6. **The SE's and the 13's notice wraps** at production's width ("…about 40 / min left."). Acceptable; `ux.md` could shorten it to "Two cameras use twice the space: 40 min left." if the founder minds.
