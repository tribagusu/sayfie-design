Dual camera UX (slice 11, REC-11, 2026-11-13): in Dual the camera shows the video's whole frame with the face in a fixed small window at the corner the script box leaves free (top, away from the box upright; bottom, under the box sideways), Darkness only behind the words, Flip hidden; after recording the Edit page's new Layout tool offers four layouts (your face or the scene in a window, or a split either way), four snap corners and three sizes, drawn by one rule in the camera, on the Edit page and in the export; with the flows, wireframes for the XR in both turns, edge cases by severity, states, copy, accessibility and open questions.

# Dual camera - UX

Written by the ux-designer on 2026-11-13 for slice 11. Related: [[context]], [[product]], [[brand]]; the camera tools design this extends, [[ux]] and [[spec]] in `design/camera-tools/` (approved 2026-11-10); the Edit page, [[ux]] and [[spec]] in `design/edit-page/`; B-roll, [[ux]] and [[cto-review]] in `design/b-roll/`; `design/full-screen/`; [[SAYFIE]] REC-1, REC-6, REC-11, TEL-1, TEL-12, TEL-14, STO-6, STO-8, STO-9, 9.2 to 9.4.

**Sources read** (nothing in `repo/` changed, no `.pen` opened): production `Features/Recording/` (`RecordingView`, `RecordingModel`, `CameraChrome`, `CameraToolRow`, `ThumbKnob`), `Features/Edit/` (`HintNotices`, `NoticeRow`), `Features/Takes/`, and in `SayfieCore` `CameraTool`, `CameraLandscapeLayout`, `EditTool`, `ShortPaneCopy`, `PaneCopy`, `ExportWords`, `StopReason`, `Pressure`, `SpaceLeft`, `TakeCard`, `TakeLabel`, `FrontCameraSide`; records 0017 (interruptions and pressure), 0069 (Frame), 0070 (B-roll), 0074 (camera tools), 0076 (a take films the turn the screen shows); `docs/reviews/prototype-holes.md` R19, R20, E6; the prototype's `FINDINGS.md`, "Dual camera spike" (measured on the XR, 2026-10-05).

**Taken as given** (the CTO's brief, seven decisions): Dual is Full take only, Pro, a tile before More (PRO on Free); two files, face (front, with the sound) and scene (back, picture only), combined at export, so the layout changes after recording: picture in picture (scene large, face in a movable window, the default) or split (scene above, face below), the larger view swappable; Dual works sideways too, split is then side by side, and the screen holds still during a take (record 0076); a layout made while Pro stays after Pro ends, only changing it needs Pro, and a dual take made while Pro plays and exports on Free; the twice-the-space note before recording, the heat rules of record 0017; switching rebuilds the session (about a second), Flip has no job in dual; the XR records both cameras at 1080p; Split take stays single camera; a lost file keeps the take with what survived and says so (R19); export re-encodes into one file, the two files are never exported apart in release 1 (E6).

---

## 0. In short

**My calls (each argued below):**

1. **In Dual the camera shows the video's whole frame, not a full-screen crop.** One camera keeps today's full-screen picture with its sides cut off (REC-1). With two, the window sits inside the frame, so the camera fills the width and shows the 9:16 frame from the top edge, black below it behind the band and Record. On the XR that is 414 x 736 pt. This is what makes the camera, the Edit page and the export look the same (section 3.1). The prototype filled the screen and found the saved window "a little in from the edge" of where it was seen.
2. **The face window does not move in the camera.** It always sits at the one corner the camera leaves free: **upright, the top corner away from the script box; sideways, the bottom corner under the box**, at the Small size. The layout is changed after recording anyway, and a movable window on this screen lands on the script, the knob or under the band (the prototype's own problem). Section 4.
3. **After recording, the window snaps to four corners**, never free placement: one rule gives the same rectangle on the camera, the Edit preview, full screen and every export, whatever Frame's shape or the window's size. A tap on a corner of the picture moves it there, a drag snaps to the nearest corner, VoiceOver has four Move actions. Section 4.
4. **A Layout tile on the Edit page, on dual takes only, before Frame.** Its pane: four layout tiles ("Window, your face", "Window, the scene", "Split, face below", "Split, face above"; sideways "face right" and "face left"), Size (Small, Medium, Large) for the window layouts, one line of help. Same ✕ and ✓ as every pane. Section 5.
5. **Darkness darkens only behind the script while Dual is on**, with a soft edge; the scene and the face window show as filmed. At 60% over the whole screen the scene is too dark to frame (the prototype's finding). Because the picture is no longer dimmed, the chrome over it (Close, Microphone, notices, the knob, the countdown) gets its own dark face in dual, so it keeps AA on a white wall (11.4).
6. **Flip hides while Dual is on** and comes back when Dual is off. Record stays centred; nothing moves.
7. **The twice-the-space note says the minutes**: "Two cameras use about twice the space: about 40 min left." It is the space line in dual, counted for two cameras, and it turns into the low-space warning below 500 MB ("..., or 12 min with one").
8. **When one camera's file is lost or stops early, the video shows both while both ran and the other one alone after**, filling the frame; the Edit page's summary says so in one plain line. Section 8.
9. **Frame, B-roll and captions keep their rules.** Frame shapes the finished video (the window keeps its corner of the new shape); a Full b-roll covers the window too (the layer order of record 0070 stands); captions keep their place and are drawn over everything, and the default places never meet. One small new rule: B-roll's Placed fallback box avoids the window's corner. Section 5.4 to 5.6.

**Open questions:** 8 for the founder, 6 for Gilfoyle, in section 13. The two that matter most: whether a swap belongs in the camera before Record (I say no for release 1), and whether the face window should stay above a Full b-roll (I say not in release 1).

---

## 1. The user goal

**"I show what I'm talking about and my face at the same time, in one take, without thinking about the layout while I speak. Afterwards I arrange the two pictures the way I like and share one video."**

Who and why (REC-11's uses): Dimas reviewing a coffee grinder, the grinder on the table in front of the back camera and his face in the front one; Rina describing in English what she sees from a window. Both hold the phone with two hands (TEL-14 was designed for this) and read the script near the lens.

What the camera must do: show the scene well enough to frame it, show the face well enough to check it, keep the script readable and near the lens, and say honestly that two cameras cost twice the space and more heat. Nothing else; every extra control before Record is a reason to stall (camera tools, section 1).

What the Edit page must do: let them choose, in a few taps, between the face small or large, or a split, move the window off something it hides, and trust that the export is what they see.

---

## 2. The flows, step by step

### 2.1 Turning Dual on (Pro or the Welcome Month), upright

1. Full take opens with one camera (the front, full screen, as today). The row: Size, Speed, Darkness, **Dual**, More.
2. **Tap Dual.** Any open tool closes. The tile shows a spinner; the picture freezes on its last frame, blurs and darkens; "Starting two cameras…" sits in its middle; Flip fades out; Record dims and waits. Other tiles still work, except More (a quality change would start a second rebuild). Taps on Dual wait. (0.56 to 0.87 s on the XR in the prototype, after its fix.)
3. The new picture fades in: **the back camera's scene filling the width from the top edge**, black below the frame; **your face in a small window at the top corner away from the script box** (top left on the XR, top right on the iPhone 13 and 14 and the SE); the script box where it was; Darkness now only behind the words. The tile turns saffron with its dot. A notice: "Two cameras use about twice the space: about 40 min left." VoiceOver hears "Two cameras on."
4. Size, Speed and Darkness work as on one camera.
5. **Record.** As today: any tool closes, the row with More, the band, the microphone and the box's handle fade in place; the countdown; the take. **The face window stays**; the note goes.
6. **Stop** (or a stop by the system, 8). Both files close together; the Edit page opens and shows the take exactly as the camera showed it.
7. **Next visit:** Dual is remembered (like Size and Darkness). The camera opens straight into two cameras, with no switch.

### 2.2 Turning Dual off

Tap Dual (on). "Back to one camera…" over the frozen picture, the spinner, then the camera that was in use before Dual (the front one unless the user had flipped), full screen, Flip back, the note gone. VoiceOver hears "One camera."

### 2.3 Free

Tap Dual (PRO). Any open tool closes; the Pro sheet for Dual opens (slice 12's sheet; camera tools 6.7). "Not now" or a swipe down: one camera, nothing changed. **Get Pro** succeeds: the sheet closes and Dual turns on (2.1 from step 2), because that is what the tap asked for. The sheet opens only on a tap, never by itself (9.3).

### 2.4 Sideways

- Turned before Record: the picture turns with the screen; **the window moves to the bottom corner under the script box** (bottom left with the lens on the left, bottom right with it on the right). The tool column holds Dual; Flip in the record column is hidden.
- Record: the screen holds its turn until the take ends (record 0076); the window stays.
- Split, sideways, is side by side, chosen on the Edit page (2.5).

### 2.5 The take's page: changing the layout

1. The Edit page shows the take as recorded: the scene with the face window. The strip has **Layout**, before Frame. The summary reads "1 min 24 sec · 154 MB · 1080p · 2 cameras".
2. **Tap Layout.** The pane opens like every pane (the preview shrinks, ✕ Layout ✓ at the bottom). On the preview the window wears the selection look and the three other corners show dashed outlines of its size. The body: four layout tiles ("Window, your face" chosen), **Size** (Small chosen), the line "Tap a corner of the picture to move the window there, or drag it."
3. **Tap the bottom right of the picture.** The window glides to that corner (light haptic). Or drag it there: it follows the finger and snaps to the nearest corner when let go.
4. **Tap Medium.** The window grows in its corner.
5. **Tap "Split, face below".** The preview splits, scene above, face below; Size and the dashed corners go; the line becomes "Each camera fills half of the video."
6. **✓.** Written to the take at once; the tile gets the applied dot; the Takes page card and full screen follow. **✕** instead drops it, with "Layout changes dropped." and Undo for 5 seconds (Edit page rule, section 4 of its ux).
7. **Export, Save to Photos.** "Preparing the 1080p copy…" with "Two cameras take longer to save. Keep Sayfie open." under the progress, then the usual saved step.

### 2.6 Free after Pro

The take plays, shows in full screen and exports in the layout it had (the founder's decision 4). The Layout tile wears PRO; a tap opens the short pane (5.8). The camera's Dual tile wears PRO; a remembered Dual opens as one camera with no message (camera tools 9.5).

### 2.7 The camera's Dual states

```mermaid
stateDiagram-v2
    [*] --> Off
    Off --> ProSheet: tap Dual on Free
    ProSheet --> Off: Not now
    ProSheet --> TurningOn: Get Pro succeeds
    Off --> TurningOn: tap Dual (Pro), not critical heat
    Off --> Off: tap Dual at critical heat (notice, nothing switches)
    TurningOn --> On: both cameras run (about 0.6 to 0.9 s)
    TurningOn --> Off: failed or over 5 s (notice; the old camera restored, R20)
    On --> TurningOff: tap Dual
    TurningOff --> Off: one camera runs
    On --> Recording: Record, countdown
    Recording --> EditPage: Stop, or a system stop (both files kept)
```

---

## 3. The camera with two cameras

### 3.1 The picture shows the video's whole frame

| | One camera (unchanged, REC-1) | Two cameras |
|---|---|---|
| What is shown | The take filling the screen; on a 19.5:9 phone about 9% of each side is recorded but not shown | **The whole 9:16 frame** (16:9 sideways), fitted to the screen's width (its height sideways) |
| Where | Edge to edge | **From the top edge upright** (under the status bar, as today), **from the lens edge sideways** (under the notch, as today); black on the rest |
| XR, upright | 414 x 896, the take is 504 pt wide | **414 x 736 at y 0**; black from 736, behind the band and Record |
| XR, sideways | 896 x 414 | **736 x 414 from the lens edge**; black on the far side, behind the record column |
| SE (16:9 screen) | The frame is the screen | The same: nothing changes |

**Why:** the window is part of the video, so its place on the camera must be its place in the video. With the frame cropped, a window at the screen's edge sits 9% in from the video's edge, and the scene's own sides (the grinder's handle, a plate at the edge) are filmed but never seen. Showing the frame is what the iOS Camera app does in video mode. The change happens during the switch (the frozen, blurred picture covers it), and the picture is a different camera anyway.

**What it costs:** upright, the picture ends 160 pt above the bottom on the XR. Before Record the band covers the frame's last 46 pt (6%); during the take Record sits in black, clear of the picture.

### 3.2 The face window in the camera

- **One place per turn, never moved in the camera** (section 4 says why): upright, **the top corner away from the script box**; sideways, **the bottom corner on the box's side**, under the box. It follows the box, so Camera side's Left or Right override (More, Camera settings) moves the window to the other side too.
- **Size Small**: the window's shorter side is a quarter of the frame's shorter side; 3:4 upright, 4:3 sideways. The face is centre-cropped from the front camera's picture, mirrored as the preview always is (Mirror output decides the saved video, as today).
- **Its look** (the same drawing as on the Edit page and in the export, scaled): rounded corners and an edge that reads on a light and a dark scene. The UI designer sets the numbers (14).
- It is not a control in the camera: a tap on it is a tap on the picture (it closes an open tool).

| XR (414 x 896) | Frame | Window (Small) | Script box (standard) | Clearance |
|---|---|---|---|---|
| Upright, lens right | 414 x 736 at 0, 0 | 104 x 138 at x 17, y 125 (to 120, 263) | 255 x 154 at x 143, y 132 | 23 pt to the box; 17 pt under Close (64 to 108) |
| Sideways, lens left | 736 x 414 at 0, 0 | 138 x 104 at x 59, y 219 (to 197, 323) | 205 x 154 at x 56, y 8 | 57 pt under the box; 183 pt left of the slot (380) |
| Sideways, lens right | 736 x 414 at 160, 0 | mirrored: x 699 to 837 | mirrored | mirrored |

### 3.3 The script box and the window

- The box keeps its place, its outline and its handle (camera tools 5.3). Only its **largest size** shrinks while Dual is on, so it never runs into the window: **upright its far edge stops 8 pt before the window** (largest width 270 pt on the XR, was 382); **sideways its bottom stops 8 pt above the window** (largest height 203 pt, four lines at 32 pt, was 305).
- A box the user made bigger than that before turning Dual on **shows at the dual limit while Dual is on and gets its own size back with one camera**; the saved size is never overwritten.
- The standard box (three lines) fits in both turns on every phone (section 7.10 for the SE).

### 3.4 Darkness with two cameras

- **While Dual is on, Darkness darkens only behind the script box**: the box's rectangle with a soft edge (about 16 pt, the UI designer's number), at the Darkness value (default 60%). The scene and the face window show as filmed.
- **Why:** with one camera the whole screen is darkened so white words read over a face. With two, the scene is what the user is framing and the prototype found it "too dark to judge its exposure or framing" at 60%. Behind the box only was its recommended default, and nothing is lost for reading.
- Same tile, same card, same value for both modes; no new choice (the prototype's three-way choice is not kept).
- During the countdown and the take the darkened area stays (it is what makes the words readable); the box's outline and handle hide as today.
- **Consequence:** chrome over the undimmed picture brings its own dark face in dual (11.4).

### 3.5 Flip

**Hidden while Dual is on** (fades with the switch, leaves the accessibility tree). In dual the face is always the front camera and the scene the back, so a dimmed Flip would only ask "why can't I tap this?". Record stays centred and nothing moves, since Flip's place stays empty (as on Full take's right side today). Turning Dual off brings back Flip and the camera in use before Dual.

### 3.6 The Dual tile and the switch

| State | Tile (camera tools 4.2) | Picture | Record |
|---|---|---|---|
| Off | Default | One camera | Ready |
| Turning on or off | Spinner in the icon's place | Frozen last frame, blurred and darkened (black 40%), "Starting two cameras…" or "Back to one camera…" in its middle on a `camBg` 90% capsule | Dimmed (45%), waits |
| On | Saffron icon, 6 pt dot | Two cameras (3.1) | Ready |
| Pro (Free) | PRO tag | One camera | Ready |
| Unavailable (the camera starting) | Dimmed | Black, as today | Not shown, as today |

- **One switch at a time**: taps on Dual during a switch are ignored (the prototype froze on repeated taps before this rule).
- The words show for the whole switch because the founder, in the prototype, found the moment long enough to tap again; a visible "it's working" stops the second tap.
- **A switch that fails, or runs over 5 seconds**, goes back to one camera with the camera in use before (R20: the old input stays until the new one is confirmed) and a notice: "Two cameras can't run right now. Try again in a minute."

### 3.7 The space note

- While Dual is on and before Record, one notice above the slot: **"Two cameras use about twice the space: about 40 min left."** The minutes are counted for two cameras (the prototype measured 92 MB a minute at 1080p, face 46.2 and scene 45.5). From 120 minutes it says hours: "about 3 hr left".
- It **is** the space line in dual: it replaces `SpaceLeft`'s line, never stacks with it.
- **Below 500 MB** it becomes the warning (REC-6) with both counts, so the way out is visible: "About 6 min of space left with two cameras, or 12 min with one."
- It goes at Record, or when Dual turns off. It shows on every visit with Dual on: it carries the minutes, so it is information, not a nag (STO-6).

### 3.8 Heat

Two cameras warm the phone faster (the prototype: serious at 27.6 minutes on a desk at night; the hand and the sun are the founder's checks). The engine watches both cameras' system pressure and acts on the worse (record 0017).

| Level | Before Record, Dual on | Tap on Dual (off) | During a dual take |
|---|---|---|---|
| Nominal, fair | Nothing | Switches | Nothing |
| **Serious** | Notice: "The phone is getting warm. Two cameras make it warmer, so a long take may stop by itself." | Switches; then that notice | Today's notice: "The phone is getting warm. A long take may stop by itself." |
| **Critical, shutdown** | Record disabled while it lasts (today's rule) | **Nothing switches**; notice: "The phone is too warm for two cameras. Let it cool down, then try again." | **The take stops cleanly, both files kept**: "The phone got too hot, so the take stopped." "What you said was kept." Then the Edit page |

- No automatic turn-off of Dual after a heat stop: Dual stays the user's choice, and Record is off until the level falls anyway. The serious notice before the next Record says that one camera makes less heat.
- A heat stop's sentence must be seen. From a read of `RecordingView` (not run): a completed take navigates to the Edit page at once, so the camera's stop line may never be read. Gilfoyle's question 10.

### 3.9 Ready, countdown, recording

| Part | Ready | Countdown | Recording |
|---|---|---|---|
| Scene, black below | Shown | Shown | Shown |
| Face window | Shown | Shown | Shown |
| Darkness behind the box | Shown | Shown | Shown |
| Box outline and handle | Shown | Hidden | Hidden |
| Space note | Shown | Hidden | Hidden |
| Row (Dual, More), band, microphone | Shown | Hidden in place | Hidden in place |
| Knob (Thumb scroll on) | Shown (hidden while a tool is open) | Shown | Shown, half strength |
| Flip | Hidden | Hidden | Hidden |
| Record | Ready plate | Cancel | Stop, in the black below the frame |

### 3.10 Sideways, both turns

- **Lens on the left** (the phone turned so the front camera is on the left, the record column on the right): the frame from x 0 to 736, black from 736 under the record column; the tool column (668 to 744) straddles the frame's edge on its own band. The box at the top left, the window under it, the slot and notices on the far side of the picture (380 to 660), as camera tools 7.
- **Lens on the right**: everything mirrored; the frame from x 160 to 896, the window at the bottom right.
- No knob sideways (TEL-14), as today.

---

## 4. Where the face window may go

**Recommendation: four corners with a snap. In the camera the window stays at the camera's free corner; on the Edit page it snaps to any of the four.**

### 4.1 Why corners, not free placement

1. **The same in every place.** A corner and a size give one rectangle in the output frame, drawn by one piece of layout code shared by the camera, the Edit preview, full screen and the export (the prototype recommended exactly this, its `DualLayout`). Free placement needs clamping rules when Frame changes the shape or the size changes, and the prototype's free window had to be pushed to "the corner nearest where it was left" at export: it moved past where it was seen.
2. **Corners are where a picture-in-picture looks meant.** FaceTime, BeReal and Instagram's dual camera all keep the small picture in a corner; a window floating over the middle of the scene reads as a mistake.
3. **They keep clear of what covers a video.** The insets below keep the window under TikTok's and Reels' top bar, above their words at the bottom, and clear of the default captions.
4. **One tap, no path.** A tap on a corner of the picture is the single-pointer alternative to the drag (WCAG 2.5.7), and VoiceOver gets four named moves instead of a nudge pad.

### 4.2 Why not movable in the camera

1. **There is one free corner.** Upright, the box owns the top on the lens side, the knob and notices the middle bottom, the band the bottom; sideways, the tool and record columns own the far side. The prototype let the window be dragged anywhere and noted "nothing keeps the face window off the script or the knob".
2. **The layout changes after recording anyway** (decision 2), so a window placed while nervous before Record is not worth a gesture on the busiest screen in the app.
3. **Fewer things before Record** (camera tools, the user goal).

The cost: a user who knows they want the window at the bottom right moves it on the Edit page for each take. Open question 3 asks whether new takes should start with the last take's layout; my answer is no for release 1, because the camera could not show most layouts truthfully (5.3).

### 4.3 The rule (output frame, both turns)

| | Upright take | Sideways take |
|---|---|---|
| Window shape | 3:4 | 4:3 |
| Window size: its shorter side as a share of the frame's shorter side | **Small 25%** (default, the camera's), Medium 33%, Large 40% | Same |
| Side inset | 4% of the frame's width | 8% of the frame's width (clears the notch side's safe area in the camera) |
| Top corners | Top edge 17% of the frame's height down (clears the camera's top row on the XR, the 13 and the SE, and the apps' top bars) | Same |
| Bottom corners | Bottom edge 22% of the frame's height up (above the default captions and the apps' words) | Same |
| The camera's corner | Top, away from the script box | Bottom, on the box's side |

In pixels, an upright 1080 x 1920 take, Small at the top left: 270 x 360 at 43, 326. A sideways 1920 x 1080 take, Small at the bottom left: 360 x 270 at 154, 572. The UI designer checks the four corners on the board (14) and may tune the insets; whatever they are, they are one table used everywhere.

---

## 5. The Edit page: the Layout tool

### 5.1 The tile

- **Only on dual takes.** Name **Layout**, icon the Dual tile's (`rectangle.inset.bottomtrailing.filled`), so the two are recognisably one feature.
- **In the strip before Frame**: Trim, Captions, Music, Cover, **Layout**, Frame, B-Roll. The picture tools sit together, and Trim and Captions keep their places on every take. With today's five built tools plus Layout, six tiles fit the XR; once Music lands, seven scroll and B-Roll is cut at the edge (the strip's scroll cue, Edit page ux 6). The UI designer checks the cue is visible.
- **Applied dot** when the layout differs from how the take was recorded (as Frame's dot means "not Original").
- **On Free, the PRO tag** in the dot's place; a tap opens the short pane (5.8).
- The word "Layout" also names Captions' Customize tab and B-Roll's Full or Placed row; they are never on screen together (one pane at a time), so the overlap is accepted.

### 5.2 The pane

Body, top to bottom (XR, about 228 pt of the 280 to 318 available, so nothing scrolls at the default text size):

| Part | What | Rule |
|---|---|---|
| Layout tiles | Four choice tiles, 72 x 72, 8 apart, packed left (Frame's shape tiles): a drawn mini-frame each, a 13 pt label and an 11 pt sub-label | **Window / your face** (the default), **Window / the scene**, **Split / face below**, **Split / face above**. Sideways takes: the mini-frames turn and the split ones say **face right** and **face left**. Chosen: a 2 pt `accent` ring inside |
| Size | Label row "Size", then a segmented control **Small, Medium, Large** | Window layouts only; it sizes the window, whichever camera is in it |
| The line | 12 pt `camText2` | Window: "Tap a corner of the picture to move the window there, or drag it." Split: "Each camera fills half of the video." |
| A camera stopped early | The summary's line (8), repeated here | Only on such a take |

**On the preview while the pane is open** (window layouts):

- The window wears B-roll's selection look (1.5 pt white with a 1 pt black edge); the other three corners show **dashed outlines of the window's size** (white, dashed, with a black edge so they hold on a light picture), so the four places are visible before any touch.
- **A tap anywhere on the picture** sends the window to the corner of the quarter tapped (0.2 s glide, light haptic; a cut with Reduce Motion). A tap on the window's own corner does nothing.
- **A drag that starts anywhere on the picture** moves the window with the finger, clamped inside the frame; the nearest corner's outline turns solid; on release it glides there. The whole picture takes the touch, so the window (42 x 56 pt on the 169 x 300 preview) is never a small target.
- **No pinch**: Size is the one way to resize, with three steps that look intentional in every corner.
- **A tap never plays here** (as in Frame and B-roll's Placed): play stays on the playback row.
- In split, the picture behaves as on any pane: a tap plays and pauses.

**The draft** (Edit page ux 4): the layout, which camera is first, the corner and the size. ✓ writes it in one save; ✕ drops it with "Layout changes dropped." and Undo; apply failed: "Couldn't apply Layout", the pane keeps its draft.

**Changing layouts keeps the other choices**: from "Window, your face" at the bottom right Medium to a split and back, the window returns to the bottom right at Medium. Swapping (your face or the scene in the window) keeps the corner and the size.

### 5.3 Split

- **Upright: two halves stacked**, each 1080 x 960 in a 1080 x 1920 take; **sideways: side by side**, each 960 x 1080. No gap between them, square corners.
- Each picture is centre-cropped into its half. No moving a picture inside its half in release 1 (open question 7).
- "Split, face below" puts the scene first (top or left); "Split, face above" (or "face left") the face first.
- **Why split is not in the camera:** upright, the knob, the notices and the band sit on the lower half and the script box on the upper one, so the face would be under the knob or under the words; sideways, the tool and record columns cover the far half. The camera can show picture in picture truthfully; split it cannot.

### 5.4 With Frame

**Frame shapes the finished video.** In a window layout it moves and zooms the picture that fills the frame; **the window keeps its corner of the new shape**, so a 1:1 or 16:9 Frame can never crop the window away. In split it moves and zooms the two halves together, as one picture. The window is drawn in Frame's preview (it is part of the take) and does not move with Frame's drag. The layer order becomes: the large picture or the split, Frame, the window, b-roll, captions.

### 5.5 With B-roll

- **Unchanged:** a **Full** b-roll covers the whole frame, the window included, for its stretch; the voice carries on (record 0070's layer order, take then b-roll). A user who wants the face in view uses **Placed**, which exists for that.
- **One new rule:** with no empty area, Placed starts as a box at the **top right, or the top left when the face window is at the top right**, so it never starts on the window.
- Placed filling Frame's black area may cover a window in that corner; the preview shows it, and the window moves with one tap.
- Whether the face window should stay above a Full b-roll is open question 4.

### 5.6 With captions

- **Captions keep their place** (Customize, Position) in every layout and are drawn over everything, the window included.
- The defaults never meet: captions sit low (their lower edge about a tenth up), the default window is high, and the bottom corners stop 22% up.
- In an upright split with the face below, captions at their default sit over the lower picture, around the chin; the user moves them in Customize if they like. Moving them to the line between the pictures automatically is open question 5.
- Captions listen to the face file, the only one with sound.

### 5.7 The rest of the page and the app

| Place | A dual take |
|---|---|
| Preview, full screen, export | As laid out, from the same layout code |
| Filmstrip on the track | The large picture's frames (in split, the first half's); one cached set per camera file, so a swap shows the other set without making new ones |
| Trim | One timeline for both files |
| Cover | Frames as laid out |
| Takes page thumbnail | As laid out; remade when the layout is applied |
| Export | Always re-encoded into the layout (E6). Under the progress: "Two cameras take longer to save. Keep Sayfie open." (the prototype: 15 to 22 s for a minute, about 3 min for 9 minutes at 1080p on the XR) |
| Day 1 | Kept as it looks now, one video in its layout (Gilfoyle's question 12) |

### 5.8 On Free

The Edit page's short pane (Edit page ux 8.7): the pane bar with ✕ and "Layout" with its PRO tag; the headline **"Arrange your two cameras"**; the sentence **"Put your face or the scene in a window, or split the video in two."**; the four layout tiles drawn as a still, doing nothing; the line **"This take keeps its layout. Changing it needs Pro."**; **Not now**. The preview, full screen and every export keep the layout (decision 4). Every change is Pro, including going back to "Window, your face" from a split made while Pro (the founder's rule; open question 6).

---

## 6. The Takes page, Storage and Delete

- **Card:** the thumbnail as laid out, with the Dual glyph as a small badge at its bottom left, where a Split take's badge sits. The summary is unchanged ("1 min 24 sec · 154 MB · 1080p · today"); the size is both files (STO-8). VoiceOver: "Take 5, two cameras" (", favorite" after, as today).
- **The Edit page's summary** adds "· 2 cameras", which also explains a size twice the usual.
- **Storage** (slice 12): one row per dual take, its size both files plus the take's other files, "2 cameras" in its detail; counted once in the totals; one Delete.
- **Delete** (the card's More, or Storage) removes both files with everything else of the take. The confirmation: "This deletes the take's video from both cameras (154 MB)."
- **An unfinished dual take after a crash** (REC-7): one card for the pair, with the badge when both files can be read. Keep keeps what can be read (8, rows 1 to 3); Delete deletes both.

---

## 7. Wireframes

XR, 414 x 896 pt. Camera wireframes are 46 characters wide (about 9 pt each), y values at the left in points, as in camera tools section 6; Edit page wireframes are 32 wide, as in the Edit page ux. `[F]` the face window, `:` the band, `%` the darkened area behind the box, `#` black outside the frame, `(o)` the box's handle, `[PiP].` Dual on.

### 7.1 Camera, upright, Dual on, ready (lens on the right)

```
  y
  0 +----------------------------------------------+  frame 414 x 736 from y 0
    | 9:41                                  [bat]  |  status bar over the picture
 64 | (X)                                    (mic) |  discs on camBg 60% in dual
108 |                                              |
125 | +----------+                                 |  face window, Small, 104 x 138
132 | |          |  +%%%%%%%%%%%%%%%%%%%%%%%%%%%%%+|  box 255 x 154 at x 143,
    | |  (face)  |  |% Hi, my name is Tim.       %||  darkened behind it only
    | |          |  |% This is my first          %||
    | |          |  |% video in English.         %||
263 | +----------+  |%%%%%%%%%%%%%%%%%%%%%%%%%%%%%||
286 |              (o)----------------------------+|  handle, as today
    |                                              |
    |          (the scene, back camera,            |
    |           as filmed, not darkened)           |
    |                                              |
500 |  +----------------------------------------+  |  space note on camBg 90%
    |  | Two cameras use about twice the space: |  |
    |  | about 40 min left.                     |  |
550 |  +----------------------------------------+  |
566 |                   .------.                   |  knob, face black 60% in dual
    |                   | knob |                   |
678 |                   '------'                   |
690 |::::::::::::::::::::::::::::::::::::::::::::::|  band from 690
698 |:  [Aa]   [gauge]   [(|]   [PiP].    [::]    :|  Dual on: saffron + dot
    |:  Size    Speed  Darkness   Dual     More   :|
754 |::::::::::::::::::::::::::::::::::::::::::::::|  frame ends at 736, under the band
766 |:::::::::::::::::( (REC) )::::::::::::::::::::|  Record centred, no Flip
838 |::::::::::::::::::::::::::::::::::::::::::::::|
862 |::::::::::::::::::  _____  :::::::::::::::::::|
896 +----------------------------------------------+
```

On the iPhone 13 and 14 and the SE (lens on the left) the box is at the left and the window at the top right, under the microphone.

### 7.2 Camera, upright, switching

```
  0 +----------------------------------------------+
 64 | (X)                                    (mic) |
132 |               +-----------------------------+|  the box and its words stay
    |               | Hi, my name is Tim.         ||
    |               | This is my first            ||
286 |              (o)----------------------------+|
    |                                              |
    |     (the last frame, frozen, blurred,        |
    |      darkened)                               |
420 |        +----------------------------+        |
    |        |  Starting two cameras...   |        |  camBg 90% capsule
460 |        +----------------------------+        |  (Back to one camera...)
    |                                              |
566 |                   .------.                   |
678 |                   '------'                   |
690 |::::::::::::::::::::::::::::::::::::::::::::::|
698 |:  [Aa]   [gauge]   [(|]    [ @ ]    [::]    :|  Dual: spinner; More waits
    |:  Size    Speed  Darkness   Dual     More   :|
766 |:: (flip) ::::::( (REC) ):::::::::::::::::::::|  Flip fading; Record at 45%
896 +----------------------------------------------+
```

### 7.3 Camera, upright, Dual on, recording

```
  0 +----------------------------------------------+
 64 | (X)          ( * 0:12 )                      |  clock pill; mic hidden
125 | +----------+                                 |
132 | |          |  +%%%%%%%%%%%%%%%%%%%%%%%%%%%%%+|  outline and handle hidden,
    | |  (face)  |  |% my first video in         %||  the darkened area stays
    | |          |  |% English. I feel a         %||
263 | +----------+  |% little nervous,           %||
286 |               +%%%%%%%%%%%%%%%%%%%%%%%%%%%%%+|
    |                                              |
    |          (the scene)                         |
    |                                              |
566 |                   .------.                   |  knob, half strength
678 |                   '------'                   |
690 |                                              |  row and band hidden, room kept
736 |##############################################|  the frame ends: black below
766 |##################( [] )######################|  Stop on its see-through plate
838 |##############################################|
896 +----------------------------------------------+
```

### 7.4 Camera, upright, Dual on, warm and low on space

```
430 |  +----------------------------------------+  |  notices stack above the slot,
    |  | About 6 min of space left with two     |  |  each on camBg 90%
    |  | cameras, or 12 min with one.           |  |
    |  +----------------------------------------+  |
    |  +----------------------------------------+  |
    |  | The phone is getting warm. Two cameras |  |
    |  | make it warmer, so a long take may     |  |
    |  | stop by itself.                        |  |
550 |  +----------------------------------------+  |
566 |                   .------.                   |
```

At critical: Record dimmed (today's rule); a tap on Dual (off) gives "The phone is too warm for two cameras. Let it cool down, then try again." and nothing switches.

### 7.5 Camera, upright, Free (Dual with PRO)

As camera tools 6.2 and 6.7: one camera full screen, Flip shown, the tile `[PiP]PRO`. A tap opens the Pro sheet (slice 12's): "Two cameras at once", "Show your face and what you are talking about, in one take.", Get Pro, Not now.

### 7.6 Camera, sideways, lens on the left, Dual on, ready

About 12.6 pt a character; x values on top.

```
 x 0    56            261       380       616 660 668  744 752     840 896
   +-------------------------------------------------------------------------+
   |##  +%%%%%%%%%%%%%%%%%+                         (mic)  | [Aa] |  (X)   |#|
   |##  |% Hi, my name is %|                               | Size |        |#|
   |##  |% Tim. This is my%|        (the scene,            |[gaug]|        |#|
   |##  |% first video in %|         as filmed)            |Speed |        |#|
   |##  +%%%%%%%%%%%%%%%%(o)                               | [(|] |( REC ) |#|
   |#                               +--------------------+ |Darkn.|        |#|
   |#   +-----------+               | Two cameras use    | |[PiP].|        |#|
   |#   |  (face)   |               | about twice the    | | Dual |        |#|
   |#   +-----------+               | space: about 40    | | [::] |        |#|
   |                                | min left.          | | More |        |#|
   +-------------------------------------------------------------------------+
     frame 736 x 414 from x 0 (the notch over its left edge, as today);
     black from 736; window 138 x 104 at x 59, y 219; no Flip
```

Lens on the right: everything mirrored, the frame from x 160 to 896, the window at the bottom right.

### 7.7 Camera, sideways, recording

```
   +-------------------------------------------------------------------------+
   |##  +%%%%%%%%%%%%%%%%%+                                         ( X )  |#|
   |##  |% my first video %|           ( * 0:12 )                          |#|
   |##  |% in English. I  %|                                               |#|
   |##  +%%%%%%%%%%%%%%%%%+        (the scene)                     ( [] )  |#|
   |#                                                                      |#|
   |#   +-----------+                                                      |#|
   |#   |  (face)   |                     tool column hidden, room kept    |#|
   |#   +-----------+                                                      |#|
   +-------------------------------------------------------------------------+
```

### 7.8 Edit page, a dual take, no pane (upright)

```
  0 +--------------------------------+
    | 9:41                    [bat]  |
 44 | <           Take 5   [Export]  |   Back, title, white pill
 92 |      +------------------+      |   picture 295 x 524
    |      | +---+            |      |   the window as recorded
    |      | |[F]|            |      |   (74 x 98 here)
    |      | +---+            |      |
    |      |    (the scene)   |      |
    |      |                  |      |
    |      +------------------+      |
620 | 0:00 / 1:24     (>)      [<>]  |   playback row
656 |               |##############  |   filmstrip: the scene's frames
720 |                                |
728 | 1 min 24 sec . 154 MB . 1080p .|   summary with "2 cameras"
    | 2 cameras                    * |
    | Stored only on this iPhone...  |
780 |================================|   strip panel
792 | Trim Capt Music Cover LAYOUT Fr|   Layout before Frame;
    |                                |   B-Roll scrolls in once Music lands
896 +--------------------------------+
```

### 7.9 Edit page, Layout pane, window layout, a tap at the bottom right

```
 44 |            Take 5              |   Back and Export hidden
 92 |          +---------+           |   picture 169 x 300
    |          |+--+  .. |           |   the window: selection look;
    |          ||F |  : :|           |   dashed outlines at the
    |          |+--+  .. |           |   three other corners
    |          | (scene) |           |
    |          |..   +--+|           |   after the tap: it glides
    |          |: :  |F ||           |   to the bottom right
    |          |..   +--+|           |
    |          +---------+           |
396 | 0:12 / 1:24     (>)      [<>]  |
432 | ##############|############### |   filmstrip only (64)
496 |================================|   body 318
508 | +------+ +------+ +------+ +---|   four tiles 72 x 72
    | | [=F] | | [=S] | | S/F  | | F/|   (mini-frames)
    | +------+ +------+ +------+ +---|
    | Window   Window   Split    Spli|   label 13
    | your fa  the sce  face be  face|   sub-label 11, camText2
602 | Size                           |
    | [ Small |>Medium<| Large ]     |   segmented 30, 44 to the touch
652 | Tap a corner of the picture to |   12 camText2
    | move the window there, or drag |
    | it.                            |
814 |--------------------------------|
    | X            Layout          V |   Cancel, Apply
862 +--------------------------------+
```

The tiles' text is cut in this drawing only; at 72 pt each label fits ("Window" 50 pt, "your face" 52 pt at 11).

### 7.10 Edit page, Layout pane, dragging

```
 92 |          +---------+           |
    |          |..    ...|           |   all four corners outlined;
    |          |: :   : :|           |   the nearest one solid
    |          |..  +--+.|           |
    |          |    |F | |           |   the window under the finger
    |          |##  +--+ |           |
    |          |##      #|           |   (solid = the corner it will
    |          |##      #|           |    land in on release)
    |          +---------+           |
```

### 7.11 Edit page, Layout pane, Split, face below (upright)

```
 92 |          +---------+           |
    |          |         |           |   the scene, top half
    |          | (scene) |           |
    |          |---------|           |   no gap
    |          | (face)  |           |   the face, bottom half
    |          |         |           |
    |          +---------+           |
496 |================================|
508 | [=F]   [=S]   [S/F]*  [F/S]    |   "Split, face below" chosen
    | Window Window Split   Split    |
    | your.. the..  face b. face a.  |
602 | Each camera fills half of the  |   no Size, no corners
    | video.                         |
814 | X            Layout          V |
```

### 7.12 Edit page, a sideways dual take, Split, face right, no pane

```
 92 |                                |
    | +------------------------------+   picture 374 x 210
    | |  (scene)      |   (face)     |   side by side, no gap
    | |               |              |
    | +------------------------------+
    |                                |
620 | 0:00 / 2:05     (>)      [<>]  |
```

In the pane, the split tiles of a sideways take read "face right" and "face left", and their mini-frames are sideways.

### 7.13 Edit page, Free, the Layout short pane

```
 92 |          +---------+           |   the take as it is (a split
    |          | (scene) |           |   made while Pro): kept
    |          |---------|           |
    |          | (face)  |           |
    |          +---------+           |
496 |================================|
    | Arrange your two cameras       |   Bricolage Bold 18
    | Put your face or the scene in a|   14 camText
    | window, or split the video in  |
    | two.                           |
    | [=F]  [=S]  [S/F]  [F/S]       |   a still: does nothing
    | This take keeps its layout.    |   12 camText2
    | Changing it needs Pro.         |
    |            Not now             |   text button, accent
814 |--------------------------------|
    | X          Layout PRO          |   no check mark
```

### 7.14 Edit page, a camera stopped early

```
728 | 2 min 40 sec . 210 MB . 1080p .|
    | 2 cameras                    * |
    | ! The back camera stopped at   |   warning glyph accent, words
    |   2:10. After that, only your  |   12 camText2; stays on this take
    |   face shows.                  |
    | Stored only on this iPhone...  |
780 |================================|
```

The stage gives up the line's height on that take only. The same line opens the Layout pane's body. VoiceOver announces it once, the first time the page opens for the take.

### 7.15 Takes page card

```
 | +--------+                                 |
 | |  [F]   |  Take 5                     ... |   thumbnail as laid out
 | |(scene) |  1 min 24 sec . 154 MB . 1080p  |
 | |[D]     |  . today                        |   [D] = the Dual badge,
 | +--------+                                 |   where Split take's sits
```

### 7.16 iPhone SE (375 x 667), notes

- **Upright:** the 9:16 frame is the screen, so Dual changes nothing in the framing. Lens on the left: box 229 x 154 at x 16, y 104; window Small 94 x 125 at x 266, y 113 (to 360, 238), under the microphone (x 315, y 36 to 80) with 33 pt to spare; box largest width 242 while Dual is on. The band covers the frame from 487 before Record; during the take Record (563 to 635) sits over the picture, as with one camera.
- **Sideways (667 x 375):** window 125 x 94 at x 53, y 199 (to 178, 293); box largest height 183 (three lines at 32) while Dual is on.
- The Layout pane's body on the SE is 240 pt (Edit page spec): the window layouts need about 228, so it fits; at larger text it scrolls.

---

## 8. Edge cases, by severity

Picked by how much they would hurt, not to be complete.

| Severity | Case | What happens | Why |
|---|---|---|---|
| High | **The scene file is lost** (the back camera's writer failed, a crash before its first fragment) | The take is kept as a one-camera take from the face file: no Layout tile, no badge, no "2 cameras". The summary line: "The back camera's video wasn't saved, so this take has only your face." | R19: kept, and said |
| High | **The face file is lost** (and with it the sound) | The take is kept as the scene alone, silent: "Your face and voice weren't saved. This take has only the back camera's video, with no sound." Captions show their no-speech state. Delete stays on the card. Gilfoyle's question 9 would make this case lose no sound | Never deleted on a guess (REC-7) |
| High | **One camera stops partway** | Both show while both ran; after that **the other one fills the frame** until it ends. Scene stopped: "The back camera stopped at 2:10. After that, only your face shows." Face stopped: "The front camera stopped at 2:10. After that, only the back camera shows, with no sound." Trim can cut the rest | Uses everything recorded; one rule for both cameras |
| High | **Heat reaches critical during a dual take** | The take stops cleanly, both files kept, today's two sentences, Record off until the level falls (3.8) | Record 0017 |
| High | **Heat at serious before Record** | The dual warning notice; Record works | Honest before the take, not after |
| High | **Low storage** | Below 500 MB: "About 6 min of space left with two cameras, or 12 min with one." Below 150 MB: Record blocked, "The phone is out of space for a new take." During the take at 150 MB: stops, both kept, "The phone ran out of space, so the take stopped." (REC-6, counted for both writers) | The way out (one camera) is in the sentence |
| High | **Free after Pro** | Dual takes play and export in their layout; Layout shows PRO and opens the short pane; the camera opens with one camera and a PRO tile, no message | Decision 4; 9.4 |
| High | **A long dual export** | The preparing step says "Two cameras take longer to save. Keep Sayfie open."; leaving the app follows today's export rule | 9 minutes took about 3 min on the XR |
| Medium | **The switch fails or runs over 5 s** | Back to the camera in use before, "Two cameras can't run right now. Try again in a minute." | R20: never left with no camera |
| Medium | **A phone that cannot run two cameras** | No Dual tile (four tiles), as camera tools 9.1. Every phone iOS 18 runs has an A12 or later, so this is a guard, not a case users meet | No dead control |
| Medium | **Two cameras cannot run at the chosen quality** | The engine steps down (the prototype: the face first, then the scene) and the space note gains a line: "Two cameras record in 720p on this iPhone." The take's summary shows what was recorded. One camera keeps the chosen quality | Said before the take |
| Medium | **A call or Siri during a dual take** | Today's rule: the take stops, both files kept at the same point, "A call or Siri interrupted your take." "What you said was kept." | Record 0017 |
| Medium | **Turning the phone during a take** | The screen holds its turn (record 0076); the window stays | Unchanged |
| Medium | **Turning the phone before Record** | The window moves to the new turn's corner with the rotation; the box limits switch (3.3) | One free corner per turn |
| Medium | **A box made wider than the dual limit before Dual** | Shown at the limit while Dual is on, its own size back with one camera | A setting is never overwritten |
| Medium | **Quality changed in Camera settings with Dual on** | Both cameras rebuild: the frozen picture and the spinner, no words (R19's other half: the dual session follows the new quality) | Same look as a switch |
| Medium | **Get Pro from Dual's sheet** | Dual turns on | The tap asked for it |
| Medium | **Dual on, then Split take** | One camera, no Dual tile (REC-11) | Unchanged |
| Medium | **An unfinished dual take after a crash** | One card; Keep keeps what can be read (the first three rows); Delete deletes both | REC-7 |
| Low | **Mirror output off** | The camera's window shows the face mirrored, the video does not, as with one camera | Unchanged rule |
| Low | **Camera side set to the other side** | The window takes the other top corner (it follows the box) | 3.2 |
| Low | **Placed b-roll with no empty area and the window at the top right** | Its box starts at the top left | 5.5 |
| Low | **Keep as Day 1 on a dual take** | Kept as it looks now, one video | Gilfoyle's question 12 |

---

## 9. Empty, loading and error states

| Kind | Where | What shows |
|---|---|---|
| Empty | A take that is not dual | No Layout tile, no badge |
| Empty | A dual take never changed | The camera's layout; Layout has no dot |
| Loading | The camera opening with Dual remembered | Black, as today; Dual dimmed; then the dual picture, no switch |
| Loading | Turning Dual on or off | 3.6: frozen picture, words, spinner, Record waiting |
| Loading | The Edit page opening a dual take | The picture waits for both files' first frame (no half-drawn layout); the filmstrip fills as today |
| Loading | Export | Today's preparing step with the dual line |
| Error | The switch failed | Back to one camera, the notice |
| Error | Critical heat on a tap on Dual | Nothing switches, the notice |
| Error | A camera's file lost or stopped | The summary line (7.14), in the Layout pane too |
| Error | Apply failed | "Couldn't apply Layout", the pane keeps its draft |

---

## 10. UX copy

Short, plain, for a B1 reader. `…` is the one ellipsis character. "The phone" matches the app's existing heat and stop sentences.

### 10.1 Camera

| String | Where | Status |
|---|---|---|
| Dual | Tile | Camera tools |
| Starting two cameras… / Back to one camera… | Over the frozen picture during a switch | New (the prototype said "Starting both cameras") |
| Two cameras use about twice the space: about 40 min left. | The space note while Dual is on | **Rewritten** (camera tools: "Two cameras use about twice the space.") |
| …about 3 hr left. | The same, from 120 minutes | New |
| About 6 min of space left with two cameras, or 12 min with one. | Below 500 MB, Dual on | New |
| Less than 1 min of space left with two cameras. | The same, under a minute | New |
| Two cameras record in 720p on this iPhone. | When the chosen quality cannot run with two | New |
| The phone is getting warm. Two cameras make it warmer, so a long take may stop by itself. | Serious, before Record, Dual on | New |
| The phone is too warm for two cameras. Let it cool down, then try again. | A tap on Dual at critical | **Rewritten** from camera tools' "Your iPhone is too warm…" |
| Two cameras can't run right now. Try again in a minute. | The switch failed | Camera tools |
| The phone is getting warm. A long take may stop by itself. / The phone got too hot, so the take stopped. / What you said was kept. | During the take; at critical | Kept |
| Two cameras at once / Show your face and what you are talking about, in one take. / Get Pro / Not now | Pro sheet | Camera tools (slice 12 owns it) |

### 10.2 Edit page

| String | Where | Status |
|---|---|---|
| Layout | Tile, pane name | New |
| Window / your face; Window / the scene; Split / face below; Split / face above; Split / face right; Split / face left | Layout tiles, label and sub-label | New |
| Size / Small / Medium / Large | Window layouts | New |
| Tap a corner of the picture to move the window there, or drag it. | Window layouts | New |
| Each camera fills half of the video. | Split | New |
| Layout changes dropped. / Couldn't apply Layout | Undo line, alert | `PaneCopy` patterns |
| Arrange your two cameras / Put your face or the scene in a window, or split the video in two. / This take keeps its layout. Changing it needs Pro. / Not now | Short pane on Free | New (`ShortPaneCopy` pattern) |
| 2 cameras | Edit summary, Storage detail | New |
| The back camera's video wasn't saved, so this take has only your face. | Scene file lost | New |
| Your face and voice weren't saved. This take has only the back camera's video, with no sound. | Face file lost | New |
| The back camera stopped at 2:10. After that, only your face shows. | Scene stopped early | New |
| The front camera stopped at 2:10. After that, only the back camera shows, with no sound. | Face stopped early | New |
| Two cameras take longer to save. Keep Sayfie open. | Export, preparing | New |

### 10.3 Takes and Delete

| String | Where | Status |
|---|---|---|
| This deletes the take's video from both cameras (154 MB). | Delete confirmation, dual take | New (`TakeLabel.takeDeleteMessage`'s twin) |

### 10.4 VoiceOver

| Element | Label | Value | Hint, actions, announcements |
|---|---|---|---|
| Dual tile | "Dual" (Free: "Dual, Pro") | "off", "on", "switching" | "Records your face and the back camera at once." Announces "Two cameras on." or "One camera." when a switch ends |
| Camera picture (dual only) | "Camera picture" | "The back camera fills the screen. Your face is in a small window, top left." (the corner named) | Not a button |
| Layout tile | "Layout" (Free: "Layout, Pro") | "your face in a window, top left", "the scene in a window, bottom right", "split, your face below" | "Opens the Layout tool." |
| Layout tiles | "Your face in a window", "The scene in a window", "Split, your face below", "Split, your face above" (sideways "on the right", "on the left") | Selected trait on one | |
| Size | "Size" | "Small", "Medium", "Large" | A segmented control |
| The window on the preview (pane open) | "Your face, small window" or "The scene, medium window" | "top left" | Actions: "Move to top left", "Move to top right", "Move to bottom left", "Move to bottom right" (the current one left out), "Larger", "Smaller". Announces the new corner ("Bottom right.") |
| Take card | "Take 5, two cameras" (", favorite") | | As today |

---

## 11. Accessibility

### 11.1 VoiceOver order

- **Camera, upright, Dual on:** Close; Microphone; the script; Resize script box; **Camera picture**; notices; Thumb scroll or the open card; Size; Speed; Darkness; Dual; More; Record. Flip is out of the tree while Dual is on.
- **Sideways:** the box column, the camera picture, the far side (Microphone, notices, the slot), the tool column, the record column.
- **During a switch** focus stays on Dual; its value reads "switching"; the end is announced.
- **Layout pane:** "Layout, heading"; the four tiles; Size; the line; the stopped-camera line if any; Cancel; Apply. The window's element sits where the preview is in the page order, before the playback row. Closing the pane returns focus to the Layout tile (Edit page rule).

### 11.2 Touch targets

- No new camera targets: the window is not a control there. The Dual tile is a camera tools tile (76.4 x 56).
- Layout tiles 72 x 72; Size's segments 44 tall to the touch; the whole picture takes the tap and the drag in the pane, so the window is never a small target.

### 11.3 Dynamic Type

- Layout tile labels cap at xLarge with the Large Content Viewer on a long press (as the strip and Frame's tiles); at accessibility sizes the four tiles wrap two by two and the body scrolls.
- Notices, the switch's words and the summary's line grow; the line wraps and the stage gives up its height on that take only.

### 11.4 Contrast (WCAG 2.x AA)

Dual takes away the darkening of the whole picture, so every control over the picture brings its own face. Worst case a white wall, computed on the composited colours:

| Pair, in dual | Ratio | Needs |
|---|---|---|
| White symbol on Close and Microphone at `camBg` 60% (#767676) | 4.54 | 3 (was black 35%: 2.44) |
| White words on a notice at `camBg` 90% (#313131) | 13.0 | 4.5 (`.thinMaterial` is not known over a bright scene) |
| White words on the switch's capsule, `camBg` 90% | 13.0 | 4.5 |
| Knob's white glyphs on a black 60% face, ready | 5.74 | 3 (was black 45%: 3.3) |
| The countdown number on a `camBg` 60% disc | 4.54 | 3 (large text) |
| The words in the box over the darkened area | As one camera at the same Darkness | 4.5 at 60% |
| Record, the band, the tiles, the card | Unchanged (camera tools 9.1) | |
| The selection look and dashed corners on the Edit preview | White with a 1 pt black edge: 21.0 against its edge | 3 |

Applying the darker discs, notices and knob face to one camera as well is Gilfoyle's question 11 (at Darkness 0 the same failures exist today).

Increase Contrast: the discs, notices and the switch capsule go to 100% `camBg`; the window's edge goes stronger.

### 11.5 Motion

| Moment | Default | Reduce Motion |
|---|---|---|
| Switch | Freeze, blur and darken 0.2 s; the new picture cross-fades in 0.25 s | Cross-fades, no blur animation |
| The window moving with a turn | Moves with the rotation | Cut |
| Tap or drag to a corner | 0.2 s glide, light haptic | Cut, haptic |
| Changing layout | Cross-fade 0.2 s | Cut |

---

## 12. What this changes in the spec and the records

For Gilfoyle's Step 1; none of it is written anywhere yet.

- **REC-11:** the camera shows the whole frame in dual; the window fixed at the camera's free corner; four corners and three sizes on the Edit page; Flip hidden; Darkness behind the script; the space note's minutes; the lost-camera rule (both while both ran, then the other alone).
- **REC-1:** "fills the whole screen" holds for one camera only.
- **TEL-1:** in dual, the darkening is behind the script box only.
- **9.2, the Dual camera row:** "a dual take made while Pro still plays and exports picture in picture" becomes "plays and exports in its layout" (decision 4); "moving the face window" means its corner and size.
- **STO-6 and REC-6:** minutes counted for two cameras; the low warning names one camera's minutes.
- **STO-8, STO-9:** a dual take's size and Delete cover both files; the confirmation's words.
- **REV-16:** a Layout tile on dual takes, before Frame. **REV-17:** Frame shapes the finished video and the window keeps its corner. **REV-15:** Placed's fallback box avoids the window.
- **Records:** 0074 (the Dual tile's states and the switch's words), 0017 (both cameras' pressure, the worse one acts; the dual notices), 0069 and 0070 (the layer order with the window), 0060 (the strip), and a new record for the layout model shared by the camera, the player and the export.

---

## 13. Open questions, with my recommendation

### For the founder

1. **Swap before Record.** A tap on the face window (Instagram's habit) or Flip's empty place as "Swap" would let the face be large in the camera. **Recommend: no for release 1.** The camera stays one layout, and most dual uses (a product, cooking, travel, describing a view) want the scene large; swapping is one tap on the Edit page.
2. **The window's default size.** **Recommend Small** (a quarter of the short side): it fits beside the standard script box on every phone, and Medium or Large is one tap later. Medium in the camera would make the box narrower.
3. **New dual takes start with the last take's layout?** **Recommend no.** The camera must show a take's first layout truthfully, and it can only show picture in picture at its free corner; a split or another corner would be invisible until the Edit page.
4. **Keep the face window above a Full b-roll** (the news-anchor look: a photo fills the frame, the face stays in its corner). **Recommend not in release 1**: one layer order everywhere, already built and checked, and Placed b-roll keeps the face in view today. Worth a look after the founder records a few dual takes with b-roll.
5. **Captions on the line between the two halves in split** (CapCut's habit). **Recommend no**: captions keep the place the user set in every layout; one rule, no surprise.
6. **Going back to "Window, your face" on Free.** The founder's rule makes every change Pro, so a Free user cannot undo a split made while Pro. **Recommend keep the rule**: nothing is lost, the take plays and exports, and one rule is easier to say.
7. **Moving a picture inside its half in split.** **Recommend not in release 1** (centre crop only); it adds a Frame inside the Layout pane.
8. **Darkness behind the script only, in dual.** The prototype's recommendation, seen only in the simulator. **Recommend yes**, checked by the founder outdoors on the XR with a real scene before the round closes.

### For Gilfoyle

9. **Write the sound into both files.** Today's plan puts it in the face file only, so losing that file loses the voice. Audio is about 1 MB a minute. **Recommend yes**; the lost-face case then keeps the voice under the scene.
10. **A system stop's sentence is not seen.** From a read of `RecordingView` and `RecordingModel` (not run): `completedTakeId` navigates to the Edit page as soon as a stopped take is completed, so "The phone got too hot, so the take stopped." may never be read. Carry it to the Edit page as a hint notice; this affects one-camera takes too.
11. **The darker chrome faces (11.4) for one camera too.** At Darkness 0 on a white wall today's Close and Microphone discs are 2.44 : 1. **Recommend yes**, in the dual round.
12. **Day 1 from a dual take.** **Recommend:** keep renders the layout into one video at that moment, so Day 1 never depends on two files and a layout.
13. **The filmstrip.** One cached set per camera file, the track showing the large picture's (5.7), rather than frames of the composite remade on every layout change.
14. **The layout model** as pure code in `SayfieCore` (a corner, a size, the arrangement, which camera is first, the insets of 4.3, the lost-camera times) shared by the camera, the Edit preview, full screen, the thumbnail and the export, as the prototype's `DualLayout` was. The "looks the same" promise rests on it.

---

## 14. For the UI designer

A new `design/dual-camera/dual-camera.pen` (read the camera tools and Edit page designs as reference; never open, copy or edit an existing `.pen`), exported to `design/dual-camera/exports/`:

1. Camera, upright, Dual on, ready (7.1), and the same on a lens-left phone.
2. Camera, upright, switching (7.2).
3. Camera, upright, recording (7.3).
4. Camera, upright, warm and low on space (7.4).
5. Camera, sideways, lens left, ready (7.6), and recording (7.7).
6. Edit page, a dual take, no pane (7.8).
7. Layout pane, window layout after a tap (7.9), and dragging (7.10).
8. Layout pane, split (7.11); a sideways split take (7.12).
9. Layout pane on Free (7.13).
10. The stopped-camera line (7.14) and the Takes card's badge (7.15).
11. iPhone SE, upright, Dual on (7.16).

On the board: the face window's look (radius and edge, on a white wall and on a dark room, in the camera and in a 1080 x 1920 export, all three sizes), the four corners of 4.3 drawn on an upright and a sideways frame with the default captions and TikTok's overlay for reference, the four layout tiles' mini-frames in both turns, the darkened area behind the box (its soft edge), the switch's capsule, and the contrast pairs of 11.4.

Related: [[ux]] and [[spec]] in `design/camera-tools/` and `design/edit-page/`, [[ux]] in `design/b-roll/`, [[SAYFIE]], [[decisions]].
