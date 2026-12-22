B-Roll slice UX (slice 14): the Full / Placed choice as a "Layout" row in the selected item's open row, Placed kept usable when Frame leaves no black (a box in the top right, plus a line on how to make room in Frame), a Placed glyph on the track's block, Size, a tap to place and "Fill the empty area" as the visible alternatives to drag and pinch, and the adding, failed, no-free-stretch and empty states, with wireframes, edge cases, VoiceOver and copy.

# B-Roll - UX (slice 14)

Written by the ux-designer on 2026-10-26 from [[brief]] (`design/b-roll/brief.md`). Builds on the approved Edit page design: [[ux]] (`design/edit-page/ux.md` 3.2, 4, 5, 7.11, 7.12, 8.5 to 8.7, 11, 12.10, 13) and [[spec]] (`design/edit-page/spec.md`, component scale, 06, 07), decisions 22 and 23 (`eng/decisions.md`, 2026-10-16), the CTO's call "tap to centre on every canvas" ([[cto-review]] round 5) and Frame as built (record 0069: the clamp, a tap in place of play, VoiceOver's seven actions). Everything there stands; this file adds only what the slice decides. Nothing in `repo/` or `design/edit-page/` changed.

---

## 1. The user goal and the flow

**Goal.** "Show what I'm talking about without hiding myself": a photo or short video beside the speaker (or in a corner) for a few seconds, set up in a minute, without learning an editor. Full (the picture covers the frame) stays the default; Placed is for keeping the face in view.

**The split, step by step** (the founder's case, decision 22):

1. **Frame**: pick 1:1, drag the video to the right edge, ✓. Black is left on the left.
2. **B-Roll**: scroll the track to the moment, **Add from Photos**, pick a photo. It lands at the playhead, Full, selected, its row open (8.6).
3. **Layout: Placed**. The picture moves into the empty area at once: the split.
4. Optional: drag, tap or pinch on the preview, or Size; **Fill the empty area** puts it back.
5. Time it on the track (drag the block or its ends) or with Starts and Length.
6. ✓.

**Without black** (most takes: Frame's default is Original at Fit): step 3 gives a box in the top right over the video, and one line in the row says how to make room in Frame (decision 2).

---

## 2. Decisions

### Decision 1: where the Full / Placed choice sits, and its words

**Recommendation: a "Layout" row inside the selected item's open row, the first row under the header**, a two-option segmented control **Full | Placed** (spec's segmented, 30 drawn, 44 to the touch, right-aligned with the steppers). Under it one line says what the chosen layout does. With Placed chosen, the place controls follow (Size, then Fill the empty area or the Frame line), then Starts and Length. The row's detail line gains "· Placed" for a Placed item, so a closed row says it too.

```
 open row, Full                      open row, Placed
 [▣2 B-roll 2              🗑]       [▣2 B-roll 2              🗑]
 Layout      [▐Full▌| Placed]       Layout      [ Full |▐Placed▌]
 Covers the whole frame.            Sits in part of the frame. Drag or tap
 Starts      (-) 0:20.0 (+)         the preview to move it, pinch to resize it.
 Length      (-)  5.0 s (+)         Size          (-) 100% (+)
                                    [Fill the empty area]
                                    Starts      (-) 0:20.0 (+)
                                    Length      (-)  5.0 s (+)
```

Why:

- **Layout is per item** (decision 22), so it lives with the item, in the one place that already holds that item's settings. A control anywhere else would have to say which item it changes.
- **First, not last**: it is the one setting that exists only here (time also has the track), and choosing Placed opens the place controls right under the finger. Nothing above the touched control moves.
- **Words.** "Full" and "Placed" are the founder's names (decisions 22, 23, REV-15), so the screen, the records and the code say the same thing; the line under the control does the teaching for a second-language reader. Each segment carries a small glyph (Full: a filled frame; Placed: a frame with a smaller filled box, SF `pip.fill` or Lucide `picture-in-picture-2`), the same glyph that marks a Placed block on the track (decision 3).
- **Height on the XR.** A Placed row is about 272 pt (header 48, Layout 36, the line 32, Size 36, Fill 36, Starts 36, Length 36, padding), inside the 280 pt body. When a row opens or grows, the body scrolls the least amount that shows the whole row, so Add from Photos scrolls out above it; a Full row (about 180) fits under Add without scrolling.

Rejected: **"Split" as the second option's name**. It is wrong once the box is dragged over the video, and "Split take" is already a recording mode in Sayfie (REV-15), so a reader would look for a link that does not exist. Also rejected: a long press on the block for a layout menu (a long press does nothing anywhere on the track, ux 5.3).

### Decision 2: Placed when Frame leaves no black

**Recommendation: Placed stays available. With no usable empty area it starts as a box in the picture's own shape, at half its largest size (Size 50%), in the top right of the frame**, inset 4% of the frame's shorter side. In the open row, **Fill the empty area is replaced by one line**: "To keep your video uncovered, make an empty area in Frame: pick a shape that leaves black, then move your video to one edge."

**What counts as the empty area** (Frame's clamp, record 0069, leaves black along one axis only, as one band or two):

- A **usable** band is one whose shorter side is at least a quarter of the frame's shorter side (decision 23's minimum, so a Placed item can fill it). Thinner bands are ignored: a portrait take centred in 1:1 leaves two bands of 22%, so it counts as "no empty area".
- One usable band: Placed fills it. Two (a portrait take centred in 16:9): it fills the nearer one to the item, on a tie the larger, on a tie again **the top or the right band** (the top keeps clear of the captions, which sit low; the right follows the over-the-shoulder habit of news graphics).

Why:

- **Frame's default leaves no black.** Original at Fit has none, and neither has a portrait take in 9:16. A disabled Placed would be dead on most takes, so most users would never find it.
- **The founder's model already allows it.** Decision 23 lets a Placed item sit anywhere inside the output frame; the empty area is its starting point and its snap, not a requirement.
- **Top right**: captions sit low by default and are drawn over b-roll, so the top keeps both readable; a talking head is centred, so a corner covers the least of the face. One tap on the preview moves it anywhere (decision 4).
- **The picture's own shape** with no empty area: nothing of it is cropped until the user chooses a shape by snapping into an area.

Rejected: **the choice disabled with a pointer to Frame.** It would greet most users with a greyed control and a detour (✓, open Frame, shape, drag, ✓, back to B-Roll, select, Placed). A button that applies B-Roll and opens Frame was also rejected: it would apply a draft without a ✓, which breaks the one rule of the pane bar (ux 4).

### Decision 3: how a Placed item reads on the track

**Recommendation: the Placed glyph** (the Layout control's glyph, 12 pt `camText`, 13.58 : 1 on a block) after the number on a Placed block. Full blocks stay exactly as approved: the default carries no mark, the exception does. The content drops by width, so the layout survives the longest:

| Block width | Full (as approved) | Placed |
|---|---|---|
| 60 pt and wider | thumbnail, number | thumbnail, number, glyph |
| 40 to 60 | thumbnail, number | number, glyph (thumbnail dropped) |
| 24 to 40 | number | glyph |
| under 24 | nothing | nothing |

At the default zoom (32 pt a second) the shortest item (1 s) is 32 pt, so every block shows its layout. The selected block keeps the white ring and saffron handles over the same content. Thin bars in other panes show no layout (they are inert). VoiceOver adds "placed" to the block's label (section 5).

Why: a white glyph reads on any thumbnail and at a glance, it is the same picture as the control that set it, and it costs no height and no new colour (saffron stays "now" or "held", ux 5.1).

Rejected: **an outlined (hollow) block face for Placed.** It reads as disabled or still loading, and it would clash with the white selection ring and the hatched "adding" block (decision 5).

### Decision 4: a visible alternative to the preview gestures

**Recommendation: three controls, each a one-finger, no-drag path** (WCAG 2.5.1 and 2.5.7):

| Gesture | Visible alternative | Rule |
|---|---|---|
| Pinch | **Size** compact stepper, (-) 50% (+) in the open row | Steps of 10%. 100% is the largest the box can be in its shape inside the frame; the smallest is where its shorter side reaches a quarter of the frame's shorter side (the last step stops there, whatever percent that is). Scales about the box's centre, clamped inside the frame. (+) disabled at 100%, (-) at the smallest |
| Drag | **A tap on the preview places it**: the box's centre goes to the point tapped, clamped inside the frame | The b-roll form of the one tap rule (Cover and Frame bring the point tapped to the centre; a box goes to the point tapped: in both, "tap where you mean"). 0.2 s glide, a cut with Reduce Motion. A tap outside the output frame does nothing |
| The snap | **Fill the empty area**, a small button in the open row | Fills the usable empty area nearest the item (decision 2's tie rule). Disabled, as Reset is at the default, while the item already fills it. Hidden, and replaced by the Frame line, when there is no usable empty area |

**When the preview takes the touch.** Only while the selected item is Placed and in view (the playhead inside it): drag moves it, pinch resizes it, a tap places it, and a tap never plays (as in Frame); play stays on the playback row. Otherwise a tap on the preview plays and pauses, as everywhere (ux 3.2). A drag or pinch pauses playback first. Changing Layout, Size or tapping Fill scrolls the track first so the playhead is inside the item, so the change is seen.

**On the preview while selected** (pane open only): Cover's selection box round the item (1.5 pt white, the 8 pt corner knobs, inert, plus a 1 pt black edge outside so it holds on light pictures), one look for "the thing a touch moves" on every canvas. While a finger is down, the usable empty area shows a 1 pt dashed `camText3` outline: the snap target made visible. With the pane closed nothing is drawn: the preview is the export.

**The snap, settled** (8.6 left one gap): while the finger is down, an edge within 8 pt of the empty area snaps the item to fill it (light haptic); dragging on past it lets go and **restores the shape and size the item had when the drag started**, so crossing the area never changes the box by accident. Released while snapped, it fills the area.

Rejected: **a nudge pad of four arrow buttons.** Four more 44 pt targets in a 280 pt body, about ten taps to cross the frame, and a control no other canvas has; one tap does the same, and VoiceOver keeps the precise moves. Also rejected: draggable corner knobs (a second resize gesture on a 169 pt preview; pinch works anywhere on the preview, so a small box is never a small target).

### Decision 5: the states

**Worth a screen**: adding a video (copying), couldn't add (the failure row), and the empty pane (seen by every user on every take's first visit). **Notes plus a wireframe here**: no free stretch, iCloud download (the adding row with other words), no free space and couldn't add a photo (the failure row with other words), picking (the system picker over the pane, nothing else changes).

**Adding** (a photo is near instant; a video is cut and re-encoded, several seconds):

- The picker closes, and the new item appears at once **in its place in the list** and on the lane as a **hatched block** (diagonal stripes of `camControl` on black, a 1 pt `camText3` edge, nothing inside), at the place 8.6 gives it. Until a video's length is known (while it downloads) the block is 4 s, or the free stretch if shorter, and takes its real length when known.
- The row: a placeholder tile (the `photo.on.rectangle` glyph on `camControl`) until the file arrives, then its thumbnail; "B-roll 3" and **"Downloading from iCloud… 40%"** while iOS fetches it, then **"Adding… 40%"** while it is copied and prepared; a 2 pt progress bar along the row's foot (`camLine` track, `accent` fill); an **✕** (16 `camText2`, 44 to the touch) in the trash's place that stops the add and removes the row.
- While it runs: **Add from Photos is disabled** (one add at a time), **✓ is disabled** (8.6), ✕ stays (it stops the add with everything else). Other items stay fully editable; the hatched block cannot be selected or moved and acts as a neighbour.
- A photo shows the adding state only if it takes longer than 0.5 s, so nothing flashes.
- **Numbers follow time order** (the lane reads 1, 2, 3 from the left): an item added between two others takes its place and those after it are renumbered. Blocks cannot pass each other, so only adding and deleting renumber.
- When it finishes: the hatch fills with the block's content, the row becomes a normal row, and the item is selected (8.6) **unless the user selected another item meanwhile**; a selection is never taken away.

**Couldn't add**: the row stays in its place with the message instead of the progress, a warning glyph in the thumbnail slot, and the ✕ (now "Dismiss"); the hatched block goes from the lane at once (nothing was added). **Try again** (a text button under the message) appears for the iCloud and the free-space cases, where waiting or freeing space can fix it; never for an unreadable file ("Try another one"). A failed row is not part of the draft: ✓ works, and it goes when dismissed, on the next add or when the pane closes.

**No free stretch**: Add from Photos disabled (as Start here is disabled) with the approved line under it. VoiceOver reads the line as the button's hint.

---

## 3. Wireframes (XR, 414 x 896 pt)

The story for every screen: Take 4, portrait, 1:10 kept, captions on (Banner). **B-roll 1**, a coffee photo, Full, 0:12 to 0:17. **B-roll 2**, a latte photo, 0:20 to 0:25. Frame **1:1 with the video at the right edge** (black on the left, 43.75% of the frame) unless the screen says Original. `:::` is b-roll, `◧` the Placed glyph, `o` a knob of the selection box.

### 3.1 Placed, filling the empty area (12a)

```
 y    0 +--------------------------------+
     44 |            Take 4              |  Back and Export hidden (pane)
     92 |   o-----------o---------+      |  stage 300: the 1:1 frame 300 x 300
        |   |:::::::::::|         |      |  with its 1 pt outline
        |   |:::latte:::| (face)  |      |  b-roll 2, Placed, fills the empty
        |   |:::photo:::|         |      |  area: 131 x 300 at the left
        |   |:::::::::::| quiet st|      |  selection box with knobs round it
        |   o-----------o---------+      |  captions drawn over both
    396 | 0:21 / 1:10     (▶)       [⤢] |  playback row
    432 |  ▬▬▬ ▬▬▬▬ ▬▬▬ │▬▬▬▬ ▬▬▬  ▬▬▬   |  captions folded to 6 pt bars
        | ▣ 1   ]   ▐[▣ 2 ◧│        ]▌   |  b-roll lane: 1 Full, 2 Placed,
        | ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |  2 selected (ring, handles)
    534 |================================|  body 280, scrolled to the row
        | +----------------------------+ |
        | | ▣2 B-roll 2             🗑 | |  header 48
        | |    0:20 to 0:25 · 5 sec ·  | |  (one line on the phone)
        | |    Photo · Placed          | |
        | |----------------------------| |
        | | Layout   [ Full |▐Placed▌] | |  segmented, glyph + word
        | | Sits in part of the frame. | |  12 camText2, 2 lines
        | | Drag or tap the preview to | |
        | | move it, pinch to resize it.| |
        | | Size        (-) 100% (+)   | |  + disabled (largest)
        | | [⤢ Fill the empty area]    | |  small button, disabled: it fills
        | | Starts    (-) 0:20.0 (+)   | |
        | | Length    (-)  5.0 s (+)   | |
        | +----------------------------+ |  (B-roll 1's row, the gesture line
    814 |--------------------------------|   and the sound line scroll above
        | ✕            B-Roll          ✓ |   and below)
    862 |             ────               |
    896 +--------------------------------+
```

While a finger is on the preview: the dashed outline of the empty area, the thirds of Frame are not drawn (they belong to framing the take). After a drag over the video and a release, Fill the empty area turns enabled and Size reads the new percent.

### 3.2 Placed, no empty area (12b)

Frame is Original (the take as recorded, 169 x 300 with a pane open, no outline).

```
     92 |          +---------+           |  the take, no black anywhere
        |          |   o----o|           |  b-roll 2, Placed: a box in the
        |          |   |::::||           |  latte photo's own shape (4:3),
        |          |   o----o|           |  Size 50%, top right, 4% in
        |          | (face)  |           |
        |          |         |           |
        |          | on a qu.|           |
        |          +---------+           |
    396 | 0:21 / 1:10     (▶)       [⤢] |
    432 | (track as 3.1)                 |
    534 |================================|
        | +----------------------------+ |
        | | ▣2 B-roll 2             🗑 | |
        | |    0:20 to 0:25 · 5 sec ·  | |
        | |    Photo · Placed          | |
        | |----------------------------| |
        | | Layout   [ Full |▐Placed▌] | |
        | | Sits in part of the frame. | |
        | | Drag or tap the preview to | |
        | | move it, pinch to resize it.| |
        | | Size        (-)  50% (+)   | |
        | | To keep your video         | |  replaces Fill the empty area;
        | | uncovered, make an empty   | |  12 camText2, 2 lines on the phone
        | | area in Frame: pick a shape| |
        | | that leaves black, then    | |
        | | move your video to one edge.| |
        | | Starts    (-) 0:20.0 (+)   | |
        | | Length    (-)  5.0 s (+)   | |
        | +----------------------------+ |
    814 | ✕            B-Roll          ✓ |
```

### 3.3 The page, a Full and a Placed block (12c)

No pane, playhead at 0:21 inside b-roll 2.

```
     44 | <           Take 4   [⤓Export]|
     92 | +------------------------------+|  stage 468: the 1:1 frame
        | |:::::::::::::|              | |  374 x 374, centred
        | |::: latte :::|    (face)    | |  the split, as exported
        | |::: photo :::|              | |
        | |:::::::::::::| on a quiet st| |
        | +------------------------------+|
    560 | 0:21 / 1:10     (▶)       [⤢] |
    596 | [ed with my][Th│at was 2019] [ |  caption lane
        | ▣ 1     ]  [▣ 2 ◧│         ]   |  b-roll lane: 1 Full, 2 Placed
        | ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |  filmstrip
    720 |                                |
    728 | 1 min 10 sec · 61 MB · 1080p ☆|  summary
        | Stored only on this iPhone...  |
    780 |--------------------------------|
        | Trim Captions Music Cover ...  |  B-Roll tile: accent icon + dot
```

**Detail for the board** (beside the phone, at 2x): the two blocks at each width of decision 3's table, the selected Placed block (ring, handles, glyph), and the hatched block.

```
 60+ pt   [▣ 2 ◧      ]   [▣ 1        ]
 40-60    [2 ◧ ]          [▣ 1 ]
 24-40    [◧ ]            [1 ]
 selected ▐[▣ 2 ◧     ]▌
 adding   [//////////]
```

### 3.4 Adding a video (12d)

Playhead at 0:52; a 10 s video picked; the free stretch runs to the end (1:10).

```
     92 | (stage: the take at 0:52)      |  nothing new on the picture
    396 | 0:52 / 1:10     (▶)       [⤢] |
    432 |  ▬▬▬ ▬▬▬▬ ▬▬▬ │▬▬▬▬ ▬▬▬  ▬▬▬   |
        |                │[/////////////  |  b-roll 3 hatched from the
        | ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |  playhead, 10 s, 1 pt edge
        |                                |  (1 and 2 are off screen, left)
    534 |================================|
        | [⊞ Add from Photos]  (dimmed)  |  disabled while adding
        | | ▣1 B-roll 1             🗑 | |
        | |    0:12 to 0:17 · 5 sec ·  | |
        | |    Photo                   | |
        | | ▣2 B-roll 2             🗑 | |
        | |    0:20 to 0:25 · 5 sec ·  | |
        | |    Photo · Placed          | |
        | | ▣3 B-roll 3             ✕  | |  thumbnail once the file is here
        | |    Adding… 40%             | |  12 camText2
        | |▬▬▬▬▬▬▬▬▬▬▬------------------| |  2 pt bar, accent on camLine
        | Drag a block on the track to   |
        | move it, or its ends to resize |
    814 | ✕            B-Roll          ✓ |  ✓ dimmed (camText3) until done
```

Downloading from iCloud is the same screen with a placeholder tile and "Downloading from iCloud… 40%"; the block is 4 s until the length is known.

### 3.5 Couldn't add (12e)

```
    534 |================================|
        | [⊞ Add from Photos]            |  enabled again
        | | ▣1 B-roll 1 ...         🗑 | |
        | | ▣2 B-roll 2 ...         🗑 | |
        | | ⚠  This video is in iCloud ✕| |  13 SemiBold camText, 2 to 3 lines
        | |    and couldn't be         | |  ✕ = Dismiss
        | |    downloaded. Check your  | |
        | |    connection and try      | |
        | |    again.                  | |
        | |    Try again               | |  text button, accent
        | Drag a block on the track ...  |
    814 | ✕            B-Roll          ✓ |  ✓ enabled (nothing pending)
```

The lane shows no block for it. The other messages (section 6) take the same row; "Couldn't add this video. Try another one." has no Try again.

### 3.6 No free stretch (note)

A 9 s take covered by two items, 0:00 to 0:05 and 0:05 to 0:09.

```
    534 |================================|
        | [⊞ Add from Photos]  (dimmed)  |  disabled, as Start here is
        | There's no free stretch of 1   |  12 camText2, read as the
        | second left. Shorten or remove |  button's hint
        | a b-roll first.                |
        | | ▣1 B-roll 1 ...         🗑 | |
        | | ▣2 B-roll 2 ...         🗑 | |
```

### 3.7 Empty (12f)

As 7.12 describes, drawn now: at the top of the body "Show a photo or video over your take for a few seconds. Your voice keeps playing." (14 `camText`), then **Add from Photos** as the primary (`accent` face, `accentInk` label, 382 x 36); the b-roll lane reserved and empty on the track; nothing else. ✓ simply closes.

---

## 4. Edge cases

Picked by severity, not exhaustively.

| Severity | Case | What happens | Why |
|---|---|---|---|
| High | **Frame changed after a split** (the video moved, another shape, Reset) | An item that **fills the empty area stays attached to it**: after Frame's ✓ it fills the new usable area nearest its old place; with none it is drawn as decision 2's box, and it fills again whenever an area comes back. An item placed as a box keeps its shape, its size in proportion to the frame's shorter side and its centre in proportion, clamped inside the frame and above the minimum | The split is an intent, not a rectangle; a Frame tweak must not leave a picture half over the face |
| High | **Frame opened with a b-roll at the playhead** | In the Frame pane the preview draws no b-roll, so the take itself can be framed (a Full item would hide it completely). Everywhere else the layer order holds. This changes the built Frame stage (question 2) | Without it, Frame is unusable for the length of every Full item |
| High | **✕ or the app killed during an add** | The add stops and its partial file is deleted (STO-11). The Undo line appears only if something else was changed; Undo brings back those changes, not the stopped add | Nothing half-copied stays on disk |
| High | **A slow add** (a 4K video of minutes) | Progress in the row, ✕ in the row stops it, the rest of the pane works, ✓ waits; only the take's kept length is prepared (brief) | The waiting is honest and escapable |
| High | **The fallback box covers the face** | One tap on the preview moves it; Fill the empty area or Frame gives the split | A fixed corner is predictable; face-aware placing would move it differently each time |
| Medium | **Thin bands** (a video centred in 1:1) | Treated as no empty area: the box and the Frame line show | Placed can never be smaller than the minimum, so it cannot fill a thinner band |
| Medium | **Two usable bands** (a portrait take centred in 16:9) | Fills the nearer; on a tie the larger, then the top or the right one | Decision 2 |
| Medium | **Dragged across the empty area** | Snaps within 8 pt; dragging on restores the shape and size it had at the drag's start | The snap never reshapes a box by accident |
| Medium | **The selected Placed item scrolled out of view** | Preview taps play again; Layout, Size and Fill bring the playhead back inside it first | No change made where it cannot be seen |
| Medium | **An add finishes while another item is selected** | The new item is not selected; its row and block simply appear | A selection is never taken away |
| Medium | **The app goes to the background during an add** | The pane, its draft and the row stay; the add goes on, or restarts by itself on return; if it cannot, the failure row | ux 4's background rule |
| Medium | **A video's length unknown while it downloads** | A 4 s hatched block (or the free stretch, if shorter) that takes its real length once known | The place shows at once |
| Low | **Full, then Placed, then Full, then Placed** | The item's place is kept while it is Full, so Placed returns to it | Comparing never costs the placement |
| Low | **Captions over a Placed item** | Captions are drawn over b-roll (layer order) and stay readable | Decision 22 |
| Low | **A Live Photo or a GIF** | Added as a photo (its still) | One kind of still |
| Low | **A landscape take** | The same rules; the preview with a pane is 374 x 210 | ux 11 |
| Low | **Free, with Placed items made while Pro** | Kept, not shown, back with Pro (8.6, 9.4) | Unchanged |

---

## 5. VoiceOver

| Element | Label, value, traits | Actions and hints |
|---|---|---|
| Layout | "Layout", a segmented control: "Full" and "Placed", the chosen one Selected | Hints "Covers the whole frame." / "Sits in part of the frame." |
| Size | Adjustable, "Size, 50 percent" | Swipe up or down by 10%; the (-) and (+) buttons are "Smaller" and "Larger"; at a limit "Smallest size." or "Largest size." |
| Fill the empty area | Button | Disabled hint "It already fills the empty area." |
| The Frame line | Static text | Read after Size |
| **The Placed item on the preview** (pane open, item selected, Placed, in view) | "B-roll 2, placed", value "fills the empty area" or "50 percent, top right" (top, middle or bottom with left, centre or right) | Move left, Move right, Move up, Move down (a tenth of the frame; a blocked move says "At the left edge"), Larger, Smaller, Fill the empty area (only when it can). Announces "Fills the empty area." when a move or the action snaps it |
| A b-roll block | "B-roll 2, photo, placed, 0:20 to 0:25" (Full items unchanged: "B-roll 1, photo, 0:12 to 0:17") | As ux 5.5 |
| The adding block | "B-roll 3, adding, 40 percent", not a button | |
| The adding row | "B-roll 3, adding, 40 percent" (or "downloading from iCloud"), updates frequently | ✕: "Stop adding B-roll 3" |
| A failure row | The message | ✕: "Dismiss"; "Try again" button |
| Add from Photos, disabled | "Add from Photos, dimmed" | Hint: "Wait until B-roll 3 is added." or the no-free-stretch line |
| ✓ while adding | "Apply, dimmed" | Hint "Waits until B-roll 3 is added." |

**Order inside the open row**: the header, Layout, its line, Size, Fill or the Frame line, Starts, Length, trash. The preview's item element sits where the preview is in the page order (before the playback row). **Announcements**, since an add ends while focus is elsewhere: "B-roll 3 added." once, and a failure's message once. Applying is not announced (ux 13.2).

---

## 6. Copy

Status as in ux 12. `…` is the single ellipsis character. Strings not listed here are 12.10's, unchanged.

| String | Status | Reason |
|---|---|---|
| Layout | New | The row's label |
| Full / Placed | New | Decision 22's names; the line under them teaches |
| Covers the whole frame. | New | Full's line, and its VoiceOver hint |
| Sits in part of the frame. Drag or tap the preview to move it, pinch to resize it. | **Rewritten** (was "Drag and pinch it on the preview to place it.") | Placed's line, inside the open row; names the tap and maps each gesture to its result. "Sits in part of the frame." is also its VoiceOver hint |
| Size / 50% | New | The pinch's alternative |
| Smaller / Larger (VoiceOver) | New | The Size slider's end words (ux 7.15) |
| Fill the empty area | **Kept, now visible** | Was a provisional VoiceOver action; now the button and the action |
| It already fills the empty area. (VoiceOver hint, disabled) | New | |
| To keep your video uncovered, make an empty area in Frame: pick a shape that leaves black, then move your video to one edge. | New | Decision 2; uses Frame's own word, black |
| 0:20 to 0:25 · 5 sec · Photo · Placed | New | The row's detail for a Placed item |
| B-roll 2, photo, placed, 0:20 to 0:25 | **Rewritten** (adds "placed") | A Placed block for VoiceOver |
| B-roll 2, placed / fills the empty area / 50 percent, top right | New | The item on the preview for VoiceOver |
| Move left / Move right / Move up / Move down / At the left edge | Kept | Frame's and Cover's words |
| Fills the empty area. / Smallest size. / Largest size. | New | Announcements |
| Adding… 40% / Downloading from iCloud… 40% | Kept | |
| B-roll 3, adding, 40 percent / Stop adding B-roll 3 / B-roll 3 added. | New | VoiceOver |
| Wait until B-roll 3 is added. / Waits until B-roll 3 is added. | New | Hints on the disabled Add and ✓ |
| Couldn't add this video. Try another one. | Kept | |
| Couldn't add this photo. Try another one. | New | The photo's twin |
| This video is in iCloud and couldn't be downloaded. Check your connection and try again. | Kept | Now with Try again |
| There isn't enough free space on this iPhone to add this video. Free some space, then try again. | **Rewritten** (adds the second sentence) | Says what to do before Try again, as 9.1's captions file does |
| Try again / Dismiss (VoiceOver of the ✕) | New in this pane | |
| There's no free stretch of 1 second left. Shorten or remove a b-roll first. | Kept | Now drawn under the disabled button |
| Show a photo or video over your take for a few seconds. Your voice keeps playing. | Kept | The empty pane |

---

## 7. Accessibility notes

- **Contrast**: no new pair. Glyph and words on blocks `camText` on `camControl` (13.58); the row's lines `camText2` on `camControl` over `camBg`; disabled controls as Start here and Reset (`camText3`, an inactive control, ux 13.1); the hatched block's 1 pt `camText3` edge 4.43 on black; the progress fill `accent` on a `camControl` face (5.34); the selection box white with a black edge (21.00), as the selected clip's outline.
- **Targets**: every control 44 x 44 to the touch however it is drawn (ux 13.3): the segmented halves, Size's buttons, Fill, ✕ in a row, Try again. The preview takes drags, pinches and taps anywhere inside the frame, so a small box is never a small target.
- **Dynamic Type**: at accessibility sizes the label rows stack (label above its control), Fill goes full width, the lines wrap; the body scrolls.
- **Reduce Motion**: the tap's glide, Fill and the return after a released snap are cuts; drag and pinch follow the finger.
- **Haptics** (light, once): the snap, an edge of the frame, the smallest size (8.6); none for Fill or a tap.

---

## 8. For the ui-designer

A new `design/b-roll/b-roll.pen` (read `edit-page.pen`, never edit it), the story of section 3, exported to `design/b-roll/exports/`. Six screens:

1. **12a Placed, filling the empty area** (3.1): the 1:1 frame with the video at the right and the latte photo filling the left, the selection box with knobs; the lane with 1 Full and 2 Placed (selected, with the glyph); the open row scrolled to the top with Layout on Placed, its two lines, Size 100% with (+) disabled, Fill the empty area disabled, Starts, Length.
2. **12b Placed, no empty area** (3.2): Original frame, the box top right at 50% in the photo's own shape over the take; the Frame line in Fill's place; Size 50%.
3. **12c The page with a Full and a Placed block** (3.3): no pane, the split on the stage at 0:21, captions over both; beside the phone, the block detail at each width, the selected Placed block and the hatched block.
4. **12d Adding a video** (3.4): the hatched block on the lane, the adding row at 40% with its bar and ✕, Add from Photos and ✓ disabled.
5. **12e Couldn't add** (3.5): the iCloud failure row with the warning glyph, Try again and ✕; no block on the lane; ✓ enabled.
6. **12f Empty** (3.7): the sentence and the saffron Add from Photos, the reserved empty lane.

Also, as components on the board: the Layout segmented with its two glyphs (Full chosen, Placed chosen), and the dashed empty-area outline shown while a finger is down. No free stretch (3.6) is a note: the disabled button as Start here's, the approved line under it.

---

## 9. Open questions

1. **For the founder: a new item's layout.** Decision 23 says Full is the default. I recommend **a new item copies the layout and place of the item before it on the track** (Full when there is none, or when that item is Full). Reason: a split video with several photos in the empty area stays a split with no extra taps per photo; the first item is still Full. The alternative is always Full, one tap on Placed per item.
2. **For Gilfoyle: Frame's preview without b-roll** (section 4, second row). The built `FrameStage` draws the take only today, so the change lands with the b-roll layer: in the Frame pane, b-roll is not drawn. My lean: yes; the alternative, drawing Placed items and hiding Full ones, makes the attached split visible while framing but is two rules for one layer.
3. **For Gilfoyle: the re-encode on add** (brief, not yet agreed). The adding state holds either way; without the re-encode only the duration of "Adding…" changes.

Related: [[brief]], [[ux]], [[spec]], [[cto-review]], [[decisions]].
