Landscape player and trim row UI spec (2026-11-30): the Split take sentence player gets one layout both ways (Close top right, a small play/pause with the time right above a progress bar on the bottom edge), and the Edit page's trim row sits right under the track at its own height, the hint on one line and Start here / End here as two equal halves.

**Status: proposed, waiting for the founder's approval.** Drawn as HTML/CSS mockups rendered to PNG with headless Chrome (pen.dev retired 2026-11-23). Nothing in `repo/` changed.

# Landscape player and trim row - spec for engineers

Related: [[brand]], `design/full-screen/` [[spec]] (the Edit page's full screen player: its Close disc, scrim token and time are reused here), `design/recording-tips/` (the same mockup method), records 0054, 0055, 0057 (the sentence player), 0060 round 2 (trim).

---

## 1. Files

| What | Where |
|---|---|
| Exports (single phones at 3x, boards at 2x) | `design/landscape-player-trim/exports/*.png` |
| Today's screens (XR and simulator), the evidence | `design/landscape-player-trim/current/*.png` |
| Tokens, type scale (Large, XXXL, AX1, AX2, AX5), the player and Edit page drawings, every number below | `mockup/lib.mjs` (`P` and `T` hold the geometry) |
| Screens, anatomy overlays, boards, the contrast pairs | `mockup/screens.mjs` |
| Rebuild: `node design/landscape-player-trim/mockup/build.mjs [id-prefix]` (prints the contrast table) | `mockup/build.mjs`, `style.css`, `html/` |
| SF Symbols, each checked to exist and rendered: `swift design/landscape-player-trim/mockup/symbols.swift` | `mockup/assets/symbols/` |

Read from the app (tf-main): `SentencePlayerView.swift`, `SplitTakeCopy.swift`, `FullScreenControlsView.swift`, `TrimHintRow.swift`, `TakeView.swift` (page, `summaryAndStrip`, `summary`), `NoticeRow.swift`, `PlaybackRow.swift`, `ToolStrip.swift`, `EditButtonStyle.swift`, `TrackLanes.swift`, `TrimAtPlayhead.swift`, `Theme+Type.swift`.

The speaker picture is the stand-in from `design/full-screen/images/camera-front.png`. In landscape the mockup widens it with a soft copy of itself, because no landscape take of that room exists; on the phone the sentence's own video fills the screen.

## 2. Exports

| # | File | Shows |
|---|---|---|
| 00 | `00-board-player.png` | Player now (XR) against proposed, landscape and portrait, playing, paused, ended |
| 00 | `00-board-trim.png` | Trim row now (simulator) against proposed: normal, End here disabled, AX5 |
| P1-P3 | `P1-portrait-playing.png`, `P2-portrait-paused.png`, `P3-portrait-ended.png` | Player, portrait, XR 414 x 896 |
| P4-P6 | `P4-landscape-playing.png`, `P5-landscape-paused.png`, `P6-landscape-ended.png` | Player, landscape, XR 896 x 414 |
| P7, P8 | `P7-landscape-ax2-old-words.png`, `P8-portrait-ax2-old-words.png` | AX2 (the player's cap), a long sentence with the Old words mark |
| P9 | `P9-landscape-play-all.png` | Play all: no sentence, the joined length |
| P10 | `P10-landscape-tap-feedback.png` | The moment after a tap on the video paused it (recommended, open question 2) |
| P11, P12 | `P11-landscape-anatomy.png`, `P12-portrait-anatomy.png` | Sizes, safe areas, VoiceOver order |
| T1 | `T1-trim-normal.png` | Clip selected, playhead mid clip, both buttons enabled |
| T2 | `T2-trim-end-disabled.png` | Playhead on the clip's start: End here disabled |
| T3 | `T3-trim-ax5.png` | AX5: the hint wraps, the buttons stack full width |
| T4 | `T4-trim-notice-undo.png` | After a trim: "Trimmed." with Undo in the hint's line |
| T5 | `T5-trim-anatomy.png` | Sizes and VoiceOver order |

---

## 3. The sentence player

### What changes and why

The founder found on the XR that in landscape the progress bar sits mid screen and the 64 pt Play and the Close column sit over the bottom third of the video. The cause is that the player stacks the camera's bottom controls slot (`CameraBottomMetrics`, built for portrait) under the words and the bar, so sideways everything is pushed up. The founder's direction, followed here:

1. **The progress bar goes to the bottom edge**, its row resting on the safe area.
2. **Close goes to the top right.**
3. **Play/pause becomes a small glyph right above the bar**, at the bar's start, with the time beside it. The 64 pt button and its caption go. A tap anywhere on the video still plays and pauses.

**One layout for both orientations.** Same places, same sizes; only the widths and the safe area insets differ. Reason: the player opens from the camera, which turns with the phone, so a user sees both; one pattern is learned once. The one cost: in portrait, Close leaves the thumb zone (it was bottom right). Swipe down still closes from anywhere, as today, so one-handed closing stays. I do not think that is reason enough for a second layout.

**Theme fonts.** The player used the system font; it now uses the theme's (Plus Jakarta Sans, Bricolage for the sentence), as full screen and the recording tips do.

### Layers, back to front

1. The video, aspect fill, under every safe area (unchanged), with the tap to play/pause.
2. **Ended only:** black 30% over the video (unchanged).
3. **Top scrim:** black 60% from the screen's top to the header's bottom (Close's bottom), then fading to 0 over 56 pt. Was black 55% fading over min(200, 25% of the height); in portrait that faded before the title, which measured 1.84 : 1 on a white wall.
4. **Bottom group** (sentence, control row, bar row) with its scrim as its background: clear 48 pt above the group's top, black 55% at the group's top (the sentence's top, or the control row's when there is no sentence), black 75% at the screen's bottom. Anchored to the content, so a one-line sentence leaves the face clear and a three-line one still reads. Was two fixed gradients that pushed Close and Replay off the bottom sideways.
5. Header (title and subtitle) and Close.
6. The tap feedback disc (open question 2).

### Geometry (iPhone XR; every value from `playerGeo` in `lib.mjs`)

Inset `I` = 20 from the safe area at the sides for the bar, the play glyph and the time. Close's 32 pt disc also ends 20 from the safe area (its 44 target 14).

| Element | Portrait 414 x 896 (safe: top 48, bottom 34) | Landscape 896 x 414 (safe: left and right 48, bottom 21) |
|---|---|---|
| Close target 44 x 44 | (356, 52); disc centre (378, 74) | (790, 8); disc centre (812, 30) |
| Header box | x 66 to 348 (282 wide), top 52, min height 44, content centred in it | x 114 to 782 (668 wide), top 8, min height 44 |
| Bar row (20 tall) | y 842 to 862, x 20 to 394 | y 373 to 393, x 68 to 828 |
| Rail (4 tall, radius 2) | centred in the bar row, y 850 to 854 | y 381 to 385 |
| Control row (44 tall) | y 798 to 842 | y 329 to 373 |
| Play/pause target 44 x 44 | x 8 to 52 (glyph's left edge at x 20, the bar's start) | x 56 to 100 (glyph at x 68) |
| Time | starts 4 after the target (x 56), centred in the row | x 104 |
| Sentence | bottom 8 above the control row (y 790), 350 wide (x 32 to 382), max 4 lines | bottom y 321, max 640 wide centred (x 128 to 768), max 3 lines; at accessibility sizes the full 760 |

Rules behind the numbers, for other phones:

- Close target: x = width - right inset - 14 - 44; y = top inset + 4 in portrait, 8 in landscape (no top inset there).
- Header width = screen width - 2 x (right inset + 14 + 44 + 8), so the centred title never runs under Close. Header top = Close's top; it grows down when the text wraps.
- Bar row bottom = height - max(bottom inset, 8) (8 keeps it off the edge on a phone with a home button).
- The safe area insets are equal on both sides of notched and Dynamic Island iPhones, so the layout is the same with the notch on the left or the right.
- The home indicator stays visible (no `persistentSystemOverlays` change) and sits under the bar row, never on it.

### Components

| Part | Value |
|---|---|
| Close | Button, 44 x 44 target; `scrim` (black 55%) circle 32; `xmark` 15 semibold `camText`. The same control as full screen's Close |
| Title | `SplitTakeCopy.pager` ("Sentence 1 of 8") or `playAllHeader` ("All 8 sentences"), `.subheadline` (Jakarta 600 15) `camText` |
| Subtitle | "As it will be in your video", `.footnote` (Jakarta 500 13) **`camText`, not `camText2`**: over a white picture under the scrim, 79% white falls to 3.6 : 1 (the full screen spec's rule) |
| Old words mark | As today: `exclamationmark.triangle.fill` and "Old words", `.footnoteStrong` `accent`, 6 above the sentence |
| Sentence | `model.recordedWords(of:)`, `.headline` (Bricolage 600 20) `camText`, centred, shadow radius 2 (as today), line limit 4 portrait / 3 landscape |
| Play/pause | `pause.fill` while playing, `play.fill` when paused, 20 pt semibold `camText`, `.contentTransition(.symbolEffect(.replace))`, 44 target |
| Replay (ended) | One button: `arrow.counterclockwise` 20 semibold, 6, "Replay" `.footnoteStrong` `camText`; target 44 tall from 12 before the glyph to 10 after the word. The word is there only at the end, where the choice (again or close) is the point |
| Time | "0:01" `.footnoteStrong` + " / 0:05" `.footnote`, both `camText`, monospaced digits, `TakeLimit.clock` as today; grows to AX1, then stays (full screen's rule) |
| Bar | Display only, not a scrubber (sentences are seconds long). Rail white 30% (full screen's `scrubRail`), played part `camText`, both 4 tall, radius 2. No knob |

### States

| State | What shows | Export |
|---|---|---|
| Playing | `pause.fill`, time running, bar filling | P1, P4 |
| Paused (tap on the video or the glyph) | `play.fill`; nothing else changes, nothing new covers the video | P2, P5 |
| Ended | Black 30% over the last frame; the slot becomes "Replay" with its glyph; time "0:05 / 0:05"; bar full. A tap on the video or on Replay plays from the start (as today) | P3, P6 |
| Play all | Title "All N sentences", no sentence, so the bottom scrim starts above the control row; time and bar over the joined length | P9 |
| Old words | The mark above the sentence | P7, P8 |
| Swipe down | Closes, as today; the whole screen follows the finger | |

**Tap feedback (recommended, open question 2).** With the big button gone, a tap on the video changes only a 20 pt glyph in the corner, which is easy to miss. So a tap on the video (not on the small glyph) shows a 72 pt `scrim` disc at the screen's centre with the new state's glyph (30 pt `pause.fill` after pausing, `play.fill` after playing): fade in 0.1 s, hold 0.4 s, fade out 0.3 s, no scale. Same under Reduce Motion (it is a fade). Hidden from VoiceOver and never hit tested.

### Hit testing

- The video's tap gesture covers the whole screen. The sentence, the time, the bar and both scrims do not hit test, so a tap on them toggles too.
- Only Close and the play/pause/Replay button take their own taps.
- The swipe down stays on the whole view (`DragGesture(minimumDistance: 20)`, as today).

### Accessibility

- Modal (`.isModal`), magic tap toggles, escape closes, the announcement on appear: all unchanged.
- **VoiceOver order** (set with `accessibilitySortPriority`, since Close now comes first on screen): (1) the header as one element, "Sentence 1 of 8, As it will be in your video", `.isHeader`, focused on appear; (2) the sentence, "Old words, <sentence>" when marked (combined, as today); (3) Pause / Play / Replay (Replay keeps today's hint); (4) "Playback", value "1 second of 5 seconds" (the bar and the time as one element; the time is hidden on its own); (5) Close, hint "Back to the camera.".
- **Targets:** Close and play/pause 44 x 44, Replay 44 tall.
- **Dynamic Type:** title, subtitle, sentence and Old words capped at AX2, as today. The time grows to AX1, then stays. The glyphs stay fixed, so Close and play/pause get `accessibilityShowsLargeContentViewer()`, as full screen's do. At accessibility sizes in landscape the sentence takes the full safe width (760 on the XR) to keep its three lines (P7).
- **Bold Text:** theme fonts step up a weight, as everywhere.
- **Increase Contrast:** nothing changes; every pair already passes on a white picture (section 6).

### What goes in the code

- `SentencePlayerView`: the `controls`, `column`, `caption`, `sideColumn` and the `CameraBottomMetrics` padding go; `scrims` becomes the top scrim sized from the header plus the bottom group's own background gradient (`.background(alignment: .top)` with a 48 pt lead above it). Header and Close as an overlay at the top; one bottom `VStack(spacing: 0)` of sentence (padding bottom 8), control row (44) and bar row (20), padded by the safe area.
- No new token, no new copy; `SplitTakeCopy.replay`, `pager`, `playAllHeader`, `playerSubtitle` and the hints stay.

---

## 4. The trim row (Edit page, portrait only)

### What is wrong today, and why

With the clip selected, the hint wraps to two lines in a narrow left column, the buttons sit at the right, and the whole row floats far below the track with a large black gap above and below (`current/trim-*-sim.png`).

The cause is one modifier. In `TrimHintRow.words`, `.frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)` makes the row **vertically flexible**. The page's `VStack` then splits the free height between the two flexible children, the stage and this row: on the 402 x 874 simulator the stage got 287 pt and the row 270 pt, with its contents centred in those 270. So the picture also **shrinks by about 190 pt the moment the clip is selected** (the summary in the same slot is not flexible). Fixing the layout fixes both.

### Proposed

The row is exactly as tall as its contents and sits right under the track; the stage is the page's only flexible part again.

```
track (64: strip 56)
  hint line, 36:   Drag the ends of the clip to trim.
  buttons, 44:     [ ->| Start here ]  [ |<- End here ]
  12
tool strip
```

- **Hint on its own line,** full width, left aligned at 16 like the summary. One line at Large in every phone width (190 pt of words).
- **Two buttons as equal halves** below it, 8 apart, 16 from the edges (181 pt each on a 402 pt phone). Start here on the left and End here on the right, matching the clip's start and end on the track above, so their place says what they move.
- **12 to the strip**, so the row no longer touches the strip's top.
- The picture keeps its room: on the simulator the upright take's stage is 462 tall with the clip selected (today 287).

### Geometry (402 x 874)

| Part | Value |
|---|---|
| Row | Padding: 16 at the sides, 0 at the top (the track already ends 4 below its strip), 12 at the bottom. Height at Large: 36 + 44 + 12 = **92** |
| Hint line slot | min height 36, content vertically centred. `TrimCopy.hint`, `.captionMedium` `camText2`, line limit 1 at standard sizes. Tapping the line deselects the clip (today's `onDeselect`, unchanged) |
| Notice in the line | `notices.notice` replaces the hint in the same slot: "Trimmed." `.footnoteStrong` `camText` and Undo (`.edit(.text, size: .small)`, `arrow.uturn.backward`), as built. Undo's 30 pt face fits the 36 slot; its 44 touch reaches 4 into the track's empty bottom padding and 4 below, where nothing else takes a touch |
| Buttons slot | 44 tall (the touch height), two buttons `frame(maxWidth: .infinity)`, 8 apart |
| Button | `.edit(.secondary, size: .medium)`: 36 face, `camControl`, radius 8, `.rowBold` (Jakarta 700 14) `camText`, icon 16, gap 6. Icons as today: `arrow.right.to.line` (Start here), `arrow.left.to.line` (End here). Give each a 44 tall content shape around the 36 face (`.medium` lays out at 36) |
| Disabled | `TrimAtPlayhead.move` returns nil (less than half a second would be left): `.disabled`, the style's 45% opacity, hint `TrimCopy.minimum`. Both as built (T2) |

### Dynamic Type

- **Standard sizes:** as above. The buttons switch to the stacked form only when a label no longer fits its half (`ViewThatFits`, horizontal first), not at a fixed size.
- **Accessibility sizes** (T3, AX5): row padding 8 at the top; the hint wraps with no line limit; the two buttons stack full width, 8 apart, 8 under the hint, each face its text plus 8 above and below (`EditButtonStyle.accessibilityPadding`). Undo goes under the notice's words, as `NoticeRow` already does. At AX5 the row is about 260 tall and the stage still about 270 (T3).
- The tool strip keeps its cap (`...xxxLarge`), unchanged.

### Accessibility

- VoiceOver order: the hint (or notice), Undo when shown, Start here, End here; then the strip, as today. Hints unchanged (`TrimCopy.movesHint`, `TrimCopy.minimum`).
- Targets: each button 44 tall and half the width; Undo 44 tall.

### What goes in the code

- `TrimHintRow`: drop `maxHeight: .infinity` from `words` (keep `maxWidth`); `body` becomes a `VStack(alignment: .leading, spacing: 0)` of the line (min height 36) and the buttons (`HStack`, or `VStack` via `ViewThatFits`), padded 16 / 0 / 12. The `typeSize.isAccessibilitySize` branch keeps the stacked form.
- `TakeView.summaryAndStrip`: unchanged call; `minHeight: summaryHeight` stays, so the row is never shorter than the summary it replaces.
- With the summary about 78 tall and the row 92, selecting the clip still moves the stage by about 14 pt (was about 190). Open question 4 asks whether to remove that too.

---

## 5. Tokens

No new token and no new colour set. Used: `black`, `camBg` #1A1A1A (strip), `camText` white, `camText2` white 79% (trim hint only, on black), `camControl` white 18% (buttons), `accent` #F0B449 (Old words, Undo, track handles), `scrim` black 55% (Close disc, tap feedback disc). Local values, as in full screen: the rail at white 30%, the top scrim at black 60%, the bottom scrim's black 55% to 75%, the ended dim at black 30% (today's).

## 6. Contrast (worst case: a white picture under the scrim; from `build.mjs`)

```
5.74  title and subtitle (camText) under the top scrim       portrait and landscape   needs 4.5
4.76  Close glyph on its disc over white                                              needs 3
4.92  sentence, top line of one line          portrait  (4.94 landscape)   large text, needs 3
4.88  sentence, top line of three lines       portrait  (4.89 landscape)
6.53  play glyph and time, under a sentence   portrait  (6.77 landscape)              needs 4.5
5.63  play glyph and time, Play all           portrait  (5.78 landscape)
3.68  played bar against the rail             information
12.74 trim hint camText2 on black                                                      needs 4.5
13.60 trim button words on camControl                                                  needs 4.5
11.33 Undo accent on black                                                             needs 4.5
```

Today's portrait title measured 1.84 : 1 with the old fixed scrim; the anchored scrims fix that.

## 7. Copy

No new words. "Replay" now sits beside its glyph in the control row (was the caption under the big button). Every string stays in `SplitTakeCopy` and `TrimCopy`.

## 8. Open questions

1. **Close top left or top right across the app?** Full screen (the Edit page's player) has Close at the top left; this player now has it at the top right, as asked. My recommendation: keep top right here and move full screen's to the top right in a later small round, so both players match.
2. **Tap feedback disc** (P10): recommended, because a tap on the video otherwise only swaps a 20 pt glyph in the corner. Approve or drop.
3. **Replay's word:** "Replay" shows next to the glyph only at the end. Fine, or glyph only for a stricter "small icon"?
4. **Stage jump on selecting the clip:** about 14 pt remains (summary 78 against the row 92). Removing it means giving the summary a 92 min height (14 more black under the summary) or shrinking the row. I would accept the 14 pt.
5. **Should the bar scrub?** Drawn display only, as today. A sentence is 2 to 10 seconds, so I see no need.
