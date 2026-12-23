Thumb tutorial UI spec (issue #198, 2026-12-14): the Thumb scroll card becomes a coach mark over the live record screen (a hand on the knob, "Drag to move your text", Skip), done after one drag that moves the text a line ("Nice."), the text back at its first line before Record, Record never covered.

**Status: proposed, waiting for the founder's approval.** Drawn as HTML mockups rendered to PNG with headless Chrome (pen.dev retired 2026-11-23). Nothing in `repo/` changed.

# Thumb tutorial, try it on the real text - spec for engineers

Related: [[brand]], `design/recording-tips/` [[spec]] (the tips flow this changes, approved 2026-11-30), `design/camera-tools/` (the record screen's geometry), records `0030-the-thumb-tutorial.md` and `0118-the-recording-tips.md`, `eng/decisions.md` 2026-12-13 (#198).

---

## 1. Files

| What | Where |
|---|---|
| Exports (single phones at 3x, boards at 2x) | `design/thumb-tutorial-try/exports/*.png` |
| Tokens, type scale (Large, xxxLarge, AX2, AX5), record screen, dim, rings, bubble, hand | `mockup/lib.mjs` |
| The Distance card and the VoiceOver card as built (a copy of the recording tips library) | `mockup/tipcard.mjs` |
| Screens and the measured contrast | `mockup/screens.mjs` |
| Rebuild: `node design/thumb-tutorial-try/mockup/build.mjs [id-prefix]` | `mockup/build.mjs`, `style.css`, `html/` |
| SF Symbols, checked to exist and rendered: `swift design/thumb-tutorial-try/mockup/symbols.swift` | `mockup/assets/symbols/` |

Read from the app (branch `split-take-bar`, read only): `RecordingTips.swift`, `RecordingTipsRule.swift`, `TipCard.swift`, `ThumbTutorial.swift` (`ThumbTip`, `ThumbMarks`), `ThumbKnob.swift`, `ThumbKnobRule.swift`, `RecordingThumbKnob.swift`, `TeleprompterHandle.swift`, `TeleprompterTextView+Scrub.swift`, `RecordingView.swift`, `CameraBottomStack.swift`, `RecordButtonStyle.swift`, `Theme.swift`, the colour sets.

## 2. Exports

| # | File | Shows |
|---|---|---|
| 00 | `00-board.png` | The whole flow from Distance to ready, then every variant |
| 01 | `01-coach-start-393.png` | The coach mark appears: hand pressing on the knob, bubble, rings, the dim with three openings |
| 02 | `02-coach-hand-mid-393.png` | The hand halfway up its slide; the real text half a line up |
| 03 | `03-user-dragging-393.png` | The user drags: hand gone, the knob held (white face), the text one line up |
| 04 | `04-nice-393.png` | Finger up after a line: "Nice." |
| 05 | `05-back-to-start-393.png` | Leaving: the coach mark fading, the text gliding back |
| 05b | `05b-ready-after-393.png` | After: ready, the text at its first line |
| 06 | `06-reduce-motion-393.png` | Reduce Motion: the hand still, an arrow on the knob |
| 07 | `07-voiceover-card-393.png` | VoiceOver: the text card as built, "Got it" |
| 08, 08b | `08-se-375.png`, `08b-se-375-nice.png` | iPhone SE 375 x 667 |
| 09 | `09-xr-414.png` | iPhone XR 414 x 896 |
| 10, 10b, 10c | `10-ax5-393.png`, `10b-ax5-se-375.png`, `10c-ax5-393-nice.png` | AX5 (the bubble capped at AX2), also on the SE |
| 11 | `11-landscape-852.png` | Landscape: no knob, so no coach mark |
| 12 | `12-anatomy-and-timing.png` | Sizes and tokens, what a touch does, the hand's loop as a timeline |

---

## 3. Flow

```mermaid
flowchart TD
    R[Full take reaches ready] --> S{RecordingTipsRule.steps}
    S -->|distance + thumb| A["Distance card, '1 of 2', Next (as approved)"]
    A -->|Next: distanceTipSeen = true| C
    S -->|thumb only| C{VoiceOver running?}
    C -->|no| M[Coach mark over the live record screen]
    C -->|yes| V["Thumb scroll card as built, Got it"]
    M -->|a knob drag moves the text a line, finger up| N["'Nice.' 1.2 s"]
    N --> E[coach mark fades, text glides to line 1, thumbTutorialSeen = true]
    M -->|Skip| E
    M -->|Record| F[coach mark gone at once, text at line 1, seen, countdown]
    M -->|turned sideways, Close not possible, app left| U[gone, text at line 1, not written: shows again next time]
    V -->|Got it| E
```

- **Which steps** stays `RecordingTipsRule.steps` as built: the thumb step is due while `thumbTutorialSeen` is false, the stage is `ready` and the knob is on screen (Thumb scroll on, portrait, no tool card open). Only how the step is drawn changes.
- **From Distance to the coach mark.** Distance keeps "1 of 2" and "Next" (something follows). On Next the card fades out (0.25 s) while the dim animates from `tipScrim` (black 90%) to `scrim` (black 55%) and the three openings appear; the rings and the bubble fade in over 0.25 s starting 0.1 s later; the hand's loop starts 0.4 s after that. The `RecordingTipsShowing` tap guard (0.5 s) also covers Skip, so a double tap on Next cannot land on Skip.
- **Alone** (Distance already seen, the usual case on existing installs): the coach mark fades in 0.2 s when `ready` is reached, no count anywhere.
- Full take only, as today: Split take shows the knob only while a clip records, so its tutorial never reaches `ready`.

---

## 4. The screen under the coach mark

The record screen stays live and real: the camera runs, the script box shows the real script at its real size, the knob is the real knob.

| Part | While the coach mark shows |
|---|---|
| Dim | The `scrim` colour set (black 55%) over the whole screen, edge to edge, even-odd with three openings. It takes every touch outside the openings and does nothing with it. Hidden from VoiceOver |
| Opening 1, script box | The box's frame grown by 4 on every side, corner 16. **Visible but not touchable**: a clear hit blocker sits over it, so the box's own scroll and its corner handle wait. The knob is the only way to move the text. The corner handle half under the dim is accepted |
| Opening 2, knob | The knob's frame (`ThumbKnob.touchSize` 88 x 120), corner half its width, as the old hole. The knob is **live** |
| Opening 3, Record | A circle r 40 round Record's centre (Record is 72, so 4 outside it). Record is **live and undimmed**; no part of the coach mark is ever drawn over it or its opening |
| Rings | 2 pt `accent`: at the knob's frame (as built), and at the box's opening |
| Close, microphone, tools, Flip, the picture | Under the dim, inert. Skip is always on screen, so nobody is trapped |
| Notices above the knob | Under the dim; the bubble may cover them for the few seconds the coach mark lasts |

Why a light dim and not none: a tap on a tool opens its card in the knob's slot, which takes the knob off screen and would end the coach mark on a stray touch; the dim also tells the user "this is a moment to try one thing". Why 55% and not 90%: the user must see the camera, the box and Record as they will be when recording.

---

## 5. The coach mark

### 5.1 The bubble

| Part | Value |
|---|---|
| Frame | x centred; width min(screen width - 32, 360): 360 on 393 and the XR, 343 on the SE |
| Bottom | Knob frame top - 6 - 8 (393: 522 - 14 = 508; XR 552; SE 349). It grows **upward** from there |
| Ceiling | Never above the script box's top + 56, so the box's first lines stay in sight even at AX5 on the SE. If the content is still taller (it is not at any size drawn), the title takes `minimumScaleFactor(0.8)` |
| Pointer | A 16 x 8 triangle in `accent`, centred, its tip 6 above the knob's frame |
| Face | `accent`, radius `Theme.radius` (8), shadow black 35%, radius 16, y 4 (the hairline is not needed: 7.80 : 1 against the brightest dimmed picture) |
| Padding | 8 top, bottom and trailing; 12 leading (plus 4 inside the title) |
| Title | "Drag to move your text", `.headline` (Bricolage 600 20), `accentInk`, one line at Large |
| Skip | "Skip", `.subheadline` (Jakarta 600 15), `accentInk` on an `accentDark` capsule 32 tall, padding 14 at the sides; its touch target is **at least 44 x 44** (the capsule inside a 44 tall frame, `contentShape` the full frame). Trailing, vertically centred on the title |
| Layout | Large to xxxLarge: one row, the title leading, Skip trailing (`ViewThatFits(in: .horizontal)`). When the row does not fit: stacked, the title then Skip under it, leading |
| Dynamic Type | Capped at `.accessibility2` (`dynamicTypeSize(...DynamicTypeSize.accessibility2)`): the bubble lives in fixed geometry between a fixed-size box and a fixed-size knob, as the old marks were capped at xxxLarge. Skip shows the Large Content Viewer (`accessibilityShowsLargeContentViewer`) |

**"Nice." state.** The title and Skip cross-fade (0.15 s) to `checkmark.circle` (semibold, the title's size) and "Nice." in `.headline` `accentInk`; the bubble's width springs to fit (`.spring(duration: 0.25)`), still centred on the knob. Skip is gone: nothing is left to skip.

### 5.2 The hand

| Part | Value |
|---|---|
| Glyph | `hand.point.up.left.fill`, 52 tall, `camText` (white), with `hand.point.up.left` (the outline glyph) over it in black 45% so the fingers read, shadow black 50%, radius 4, y 2. Hidden from VoiceOver, no hit testing |
| Fingertip | 22% across and 13% down the glyph's frame (measured on the rendered symbol); it is the point that sits on the knob |
| Start | The knob's centre line, 22 below the knob's centre (on the lower chevron) |
| Touch dot | A 40 circle, white 25% fill, 1.5 pt white 80% edge, centred on the fingertip while it presses |
| Travel | 30 up (`ThumbScroll.pointsPerLine`, so exactly one line of the real text) |

**The loop** (3.2 s, `12-anatomy-and-timing.png`), repeated until done, Skip or Record:

| Time | What |
|---|---|
| 0.0 to 0.3 s | The hand fades in and rises 12 into its start |
| 0.3 to 0.5 s | Press: the dot grows 0.6 to 1, the hand scales to 94% round the fingertip |
| 0.5 to 1.3 s | Slide up 30, ease in out. **The real text follows**: the demonstration drives `thumbBegan`, `thumbMoved(by:)` each frame for the hand's travel, `thumbEnded`, so the script slides one line smoothly (not the one-step `nudge` jump) |
| 1.3 to 1.7 s | Hold |
| 1.7 to 2.0 s | Lift: dot and hand fade out |
| 2.0 to 2.4 s | The text glides back the line the demonstration moved |
| 2.4 to 3.2 s | Rest, then again |

- **A touch on the knob stops the loop at once**: the hand and the dot fade in 0.1 s. Whatever the demonstration had moved stays where it is under the user's thumb (no jump); it is put right when the coach mark leaves (5.4).
- If the finger lifts **without** a line, the loop starts again 2 s later.
- The demonstration's lines tick as built (record 0030, decision 3). They never count as the user's line (section 6).

### 5.3 While the user drags

The bubble stays as it is ("Drag to move your text", Skip). The knob shows its own held state as built (white face, the way it moves in black). The text moves under the thumb with the knob's tick per line, exactly as on any other day: nothing extra is drawn.

### 5.4 Leaving

| How | What happens | Written |
|---|---|---|
| **Done** (section 6) | "Nice." shows for **1.2 s**. Then the coach mark (dim, rings, bubble) fades out over 0.3 s and, starting with the fade, the text **glides back to its first line** over 0.45 s, ease in out. If a finger is on the knob at that moment, both wait for it to lift | `thumbTutorialSeen = true` when "Nice." appears |
| **Skip** | The coach mark fades out 0.2 s; the text glides back to its first line (0.45 s) if it moved | `thumbTutorialSeen = true` |
| **Record** (a tap at any moment, "Nice." included) | The coach mark goes at once (no fade); the text is **set** to its first line without animation, then the countdown begins as today. Nothing of the coach mark is left on screen during the countdown | `thumbTutorialSeen = true` |
| Turned sideways, a tool card, the app sent to the background, leaving the screen | It goes at once, the text set to its first line | Not written: it shows again next time, from the start |

"The start" is the script's first line at the marker (`contentOffset.y = -markerTop`), not where the text was when the coach mark appeared. On a first visit both are the same; the founder's rule is the first line.

---

## 6. What counts as "a line"

- **A line** is a change of `markerLine` caused by the user's own hold on the knob: the same moment `TeleprompterTextView` calls `onThumbLine` (the knob's tick), while `KnobTouchView` is holding. Up or down both count. Sliding down at the first line moves nothing (the offset is clamped), so it does not count; the hand shows up for that reason.
- **Done** is the end of that hold (`thumbEnded` from the knob, finger up) after at least one line. "Nice." appears then, not mid drag, so the reward lands when the user lets go and the text is never moved back under a thumb.
- **Lines from the demonstration never count.** `nudge` and the demonstration go through the same `thumbBegan` / `thumbMoved` / `onThumbLine` path as the thumb, so a counter on `onThumbLine` alone would finish the tutorial by itself. Count only between the knob's `onHold(true)` and `onHold(false)` (or give `TeleprompterHandle` a source flag).
- **A script that cannot move a line** (one line long, so `endOffset` leaves nothing to scroll): the coach mark does not show and nothing is written; it shows the next time a longer script reaches `ready`. Rule input: `handle.lineCount >= 2` beside `knobVisible`.

---

## 7. Variants

| Variant | What changes | Export |
|---|---|---|
| 393 x 852 | As drawn | 01 to 05b |
| iPhone XR 414 x 896 | Bubble 360 wide, bottom at 552 (knob at 566, camera-tools spec 4); more room above, nothing else | 09 |
| iPhone SE 375 x 667 | Bubble 343 wide, bottom 349; at Large it fits under the box (box ends 258, bubble 289 to 349) | 08, 08b |
| AX1 to AX5 | Title and Skip stack; type capped at AX2 (title 37, Skip 30). On 393 the bubble is 163 tall, clear of the box. On the SE it rises over the box's lower part to its ceiling (box top + 56): the first line, where the text moves, stays clear | 10, 10b, 10c |
| Bold Text | The theme fonts step up a weight, as everywhere | |
| Reduce Motion | No loop and no demonstration: the hand sits still, pressed, at its start, with a 30 circle in `camBg` holding `arrow.up` (18, semibold, `accent`) between the fingertip and the top chevron. Every change is a fade: the coach mark in and out, "Nice.", and the text's return (the text fades out 0.15 s, is set to its first line, fades in 0.15 s) | 06 |
| VoiceOver running | **The text card as built** (record 0118's step 2: card, 90% scrim, hole at the knob, the marks, "Got it"), with "2 of 2" after Distance. Read `accessibilityVoiceOverEnabled` live: if it turns on while the coach mark shows, the card replaces it, and the other way round | 07 |
| Switch Control, Voice Control | The coach mark as drawn; they reach Skip ("Skip") and Record. The bubble's title is a static text element so Voice Control users can read it | |
| Increase Contrast | `accent`, `accentDark` and `accentInk` take their assets' values; the dim stays 55% | |
| Landscape | The knob is not on screen sideways (`RecordingThumbKnob`: compact height), so the coach mark never shows there; it waits for portrait, as the card does today | 11 |
| Thumb scroll off | No knob, no coach mark (as today) | |

---

## 8. Accessibility

- The coach mark is not drawn under VoiceOver (section 7), so it needs no reading order of its own. The card keeps record 0118's order: eyebrow ("Thumb scroll, tip 2 of 2"), title (header, focused), the four steps, the note, the hint, "Got it", the knob.
- Without VoiceOver: the dim and the hand are `accessibilityHidden`; the bubble's title is plain text; Skip is a button "Skip"; Record keeps its label.
- Targets: Skip at least 44 x 44; the knob 88 x 120 as built; Record 72.
- The hand never reaches Record or its opening: at its start its lowest point touches the band's top edge (the knob's frame ends 4 above it), and Record starts 72 below that edge, on every phone drawn.

Contrast (WCAG, composited, from `build.mjs`):

```
 8.54  accentInk on accent                 "Drag to move your text", "Nice.", the check   (needs 4.5)
 5.88  accentInk on accentDark             "Skip"                                          (needs 4.5)
 7.80  accent vs brightest dimmed picture  bubble edge, rings                              (needs 3)
10.72  accent vs a dark dimmed picture     bubble edge                                     (needs 3)
 6.84  accent ring vs the knob at rest     (needs 3)
12.68  white hand vs the knob at rest      (needs 3)
14.45  white hand vs the dimmed picture    (needs 3)
 6.66  script text in the box opening      unchanged by the dim                            (needs 4.5)
 3.99  dimmed tool label                   information: inert while the coach mark shows
 1.45  accentDark Skip face vs the bubble  information: its word names it
```

---

## 9. Tokens

Only colour sets that exist in `Theme.Token`: `scrim` (the dim, black 55%), `tipScrim` (the Distance card and the VoiceOver card, black 90%), `accent` (bubble, rings, pointer, arrow), `accentDark` (Skip's face), `accentInk` (bubble words, check), `camBg` (Reduce Motion's arrow disc), `camText` (the hand). The hand's outline (black 45%), its shadow and the touch dot (white 25%, white 80% edge) are literals of the same kind `ThumbMarks` and `ThumbKnob` already use (`.black.opacity`, `.white.opacity`); if record 0058 should cover them, they become colour sets (open question 5). `Theme.radius` 8. No new colour set.

## 10. Copy (final, English)

- "Drag to move your text" · "Skip" · "Nice."
- The VoiceOver card keeps record 0030's words.
- No em or en dash anywhere.

---

## 11. Engineering notes (contract changes)

- `RecordingTips` draws `.thumbScroll` as the coach mark when VoiceOver is off, as `ThumbTip` + `ThumbMarks` when it is on.
- New frames, reported up with `onGeometryChange` the way `knobFrame` is: the **script box** and **Record**. The dim needs both for its openings, and the box's hit blocker needs the box.
- `TipScrim`'s full-screen `onTapGesture {}` must not swallow Record: the coach mark's dim has Record's opening in its `contentShape` as well as its fill.
- The text's return: a `TeleprompterHandle` call that sets the offset to the first line, animated (a glide like `endScrub`'s) or not (Record, leaving). It replaces `ThumbMarks.putBack`, which returns to where the text was, for this flow.
- Done and Skip and Record write `settings.thumbTutorialSeen`; "Got it" on the VoiceOver card as today.
- Package rule worth a test: `ThumbTutorialProgress` (or similar) in `SayfieCore`: lines from the user's holds, done on the hold's end after at least one line, demonstration lines ignored, `lineCount < 2` never shows.

## 12. Open questions, with my recommendation

1. **Should Record during the coach mark mark the tutorial seen?** Recommended: **yes**. A user who goes straight to Record has chosen; showing it again on every visit until they drag would nag. The cost: some never try the knob, and the card's hint for that ("It works while you record too") is gone.
2. **Record undimmed, or dimmed but live?** Recommended: **undimmed** (drawn). The founder's rule is that the coach mark must not cover Record; dimming it would read as "not now" while it works. The cost: the red disc competes a little with the bubble for the eye.
3. **Should Close stay live?** Recommended: **no** (drawn): Skip is always one tap away and Close mid coach mark would leave it unwritten anyway. If the founder wants Close live, it becomes a fourth opening (r 26 round the 44 disc), and leaving that way writes nothing.
4. **Does the demonstration move the real text?** Recommended: **yes** (drawn): the hand on the knob and the text moving in the box together are what link the two, which is the whole lesson. It keeps record 0030's decision 3 and its tick. The alternative is a hand that moves alone, simpler in code, but then nothing says which text the knob moves.
5. **The hand's outline, shadow and touch dot as literal opacities** (as `ThumbMarks` and `ThumbKnob` do today) or new colour sets under record 0058? Recommended: literals, matching the code they sit next to; the founder's brief says only existing tokens.
6. **A success haptic with "Nice."?** Not drawn. Recommended: **no**: the knob already ticks per line, and "nothing vibrates" is part of the knob's promise while recording; a second kind of buzz here teaches the wrong thing.
7. **"Show tips again" in More:** still open from record 0030; unchanged by this design.

## 13. What in the code goes against the founder's decisions (to change in the build)

- **Record is blocked today.** Record 0030 decision 1 and record 0118: "Record is under the scrim, by design: the countdown cannot start until the card is closed", and `TipScrim` takes every touch. The founder: the coach mark must not cover Record.
- **"Only Got it closes it."** Today nothing else marks the tutorial seen. The founder: Skip or done marks it seen (and this design adds Record, open question 1).
- **Where the text goes back to.** `ThumbMarks.putBack` returns the text by what the demonstration moved, so to where it was. The founder: the text returns to **the start** before Record.
- **Counting would be fooled by the demonstration.** `nudge` walks the same path as the thumb and fires `onThumbLine`, so "done after one line" cannot be read from `onThumbLine` alone (section 6).
- **The card is the only form.** Today the thumb step is always the text card; the founder keeps it only for VoiceOver.
