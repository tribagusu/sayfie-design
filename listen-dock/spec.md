Listen dock in one row: replay, previous, Play, next and speed on one line, then a script scrubber. Handoff spec for `ListenDock.swift` (design phase 2026-12-17).

# Listen dock, one row

Source: the founder's request of 2026-12-17 (one row, only Play keeps a disc, previous and next filled, replay as an icon at the left corner, speed as a dropdown at the right corner), plus the scrubber added the same day through Gilfoyle. Related: [[listen-ai-voice spec]] (`design/listen-ai-voice/ui/spec.md`, tokens in section 2, symbols in section 6), record 0065 (the dock as built).

Made as HTML/CSS mockups rendered to PNG with headless Chrome at 3x (pen.dev is not used, see the memory "UI design as HTML mockups"). Nothing in `repo/` was changed.

## 1. Files

```
design/listen-dock/
  spec.md                      this file
  exports/01-paused-voice-bar.png   paused, one row, the voice bar floating above
  exports/02-playing.png            playing, no voice bar
  exports/03-speed-menu.png         the speed menu open
  exports/04-finished.png           finished: slot with Record above the row
  exports/05-dragging.png           dragging the scrubber
  exports/06-ax5.png                AX5: the dock stops at xxLarge, one row
  exports/07-board.png              before and after, anatomy, states, replay glyph, widths
  src/                              build.mjs, dock.mjs, screens.mjs, lib.mjs (copy of listen-ai-voice's), symbols.swift
```

Rebuild: `swift design/listen-dock/src/symbols.swift` once, then `node design/listen-dock/src/build.mjs`. The build logs `OVERLAP` if two controls in the row touch at any rendered width.

## 2. Tokens

No new token. All from the built theme.

```
camBg        #1A1A1A      dock panel (as built)
camLine      white 16%    1 pt hairline on the dock's top edge (as built)
camText      #FFFFFF      replay, previous, next glyphs; speed label; scrubber played part and thumb; elapsed time while dragging
camText2     white 79%    speed chevron; both times at rest
camControl   white 18%    scrubber track (rest of the script); disc face once finished (as built)
  on black   #2E2E2E      the drag face behind the sentence under the thumb
accent       #F0B449      play disc only (pressed: accentDark, as built)
accentInk    #2E2008      play and pause glyph on the disc
```

- **One saffron:** the play disc. The speed control, the scrubber and every icon are neutral. Once finished, the disc goes camControl so Record is the one saffron (as built, `PlayDiscButtonStyle(primary: false)`).
- **Why camText, not camText2, for the icons:** with no disc behind them, previous and next need full white to hold their weight next to the saffron disc. The corners (replay, speed) use the same white so the row reads as one set; the hierarchy comes from size and the disc, not from grey.

## 3. Layout (Large text, iPhone 393 pt wide)

```
dock (camBg, hairline on top)
  padding top 12
  [slot]                 comes and goes, as built (pause note, or "Now say it in your own voice." + Record)
  button row             height 48, horizontal padding 8
    leading slot (flex, leading)   Replay        44 x 44 target, glyph 20
    transport (fixed, centred)     Previous 44 x 44 | gap 20 | Play disc 48 | gap 20 | Next 44 x 44
    trailing slot (flex, trailing) Speed menu    height 44, padding 0 12, label + 4 + chevron
  scrubber strip         height 44, horizontal padding 20
    padding top 6
    track band 12        track 4 tall (6 while dragging), radius half its height, centred in the band
    gap 2
    times row            elapsed (leading) and total (trailing), footnote 13 Medium
  home indicator area (safe area, 34 on this phone)
```

- **Centring:** `HStack(spacing: 0) { replay.frame(maxWidth: .infinity, alignment: .leading); transport; speed.frame(maxWidth: .infinity, alignment: .trailing) }`. The two flexible sides get equal widths, so the disc stays on the screen's centre line whatever the speed label says.
- **Corners line up with the text margin:** with 8 pt row padding and the glyph centred in its 44 target, the replay glyph's left edge lands at about 19 pt and the speed label's right edge at 20 pt from the screen edge, the same 20 pt margin as the script and the scrubber.
- **Play disc:** 48 pt (was 56), glyph 20 semibold (was 24). Holding: the built `ProgressView` tinted accentInk, in the disc.
- **Previous, next, replay:** no face, glyph only, `.font(.system(size: 20, weight: .semibold))`, camText, 44 x 44 `contentShape(Rectangle())`. Pressed: opacity 0.7 for 0.12 s (`EditButtonStyle.pressedOpacity` and `pressDuration`, as `DiscButtonStyle` does today). A new `IconButtonStyle` replaces `.disc` here; `DiscButtonStyle` then has no user left and can go.
- **Speed label:** the current `ListenSpeed.label` ("0.75x", "0.9x", "1x") in `themeFont(.subheadline)` (Plus Jakarta Sans 15 SemiBold), camText, then 4 pt, then `chevron.up.chevron.down` 11 semibold camText2. Plus Jakarta's contextual alternates draw the "x" after a digit as a small multiplication sign, as in today's segmented control; do not add `monospacedDigit()` to this label, it breaks that alternate (seen in the mockups). While the menu is open the label sits at 0.7 opacity (the system does this for a Menu label).
- **Heights, measured in the mockups:**

```
                      as built     new        change
Large, no slot        156 pt       138 pt     -18  (above the home area: 122 -> 104)
Large, finished slot  242 pt       224 pt     -18
xxLarge cap (AX1+)    228 pt       150 pt     -78
```

  Without the scrubber the new row alone would be 98 pt (64 above the home area). The scrubber costs 44, so the net gain at Large is 18 pt. See open question 1.

## 4. The speed menu

- SwiftUI: `Menu { Picker("Speed", selection: speedChoice) { ForEach(ListenSpeed.allCases) { Text($0.label).tag($0) } } } label: { ...label above... }` with the Picker inside `Section("Speed")`, and `.menuOrder(.fixed)` so it reads 0.75x, 0.9x, 1x from the top even though it opens upward from the bottom of the screen.
- The system draws the menu: header "Speed", three rows, a checkmark on the current speed. Its right edge lines up with the button; it opens above the dock. No dimming.
- Choosing a speed calls the existing `model.setSpeed(_:settings:)`; nothing changes in the model.

## 5. The scrubber

### Look

```
track          4 pt, camControl, full width minus 20 + 20
played part    camText (white), from the leading end to the position
thumb          none at rest; while dragging a 12 pt white circle, shadow 0 1 4 black 50%
track (drag)   grows to 6 pt over 0.15 s ease-out, back to 4 on release
times          m:ss, themeFont(.footnote) 13 Medium, camText2, .monospacedDigit()
               while dragging the elapsed time turns camText and shows the position under the finger
touch          the whole 44 pt strip from the row's bottom to the end of the times; a touch anywhere in it starts a drag at that x
```

### Position model (Gilfoyle's)

- The bar measures the whole script, not one sentence. Each sentence has a length in seconds: its AI audio's duration where one is made, otherwise an estimate from its letters (the mockups use 15 letters a second at 1x). The bar's fraction is (sum of the lengths before the current sentence + time into it) / (sum of all).
- Total shows on the right, elapsed on the left, both in m:ss.

### Drag and release

1. **Touch down:** the thumb appears at the finger, the track grows to 6. Audio stops at once (silently, no state note); the disc keeps showing what it showed (pause.fill if it was playing) because play resumes on release.
2. **Drag:** the sentence under the thumb becomes the current one live. The script list scrolls to it with the same follow rule playback uses (30% from the top, the top at AX sizes) and the sentence gets the **drag face**: one camControl-over-black block behind the whole sentence, radius 8, 4 pt top and bottom, 8 pt sides (bleeding into the 20 pt margin), white text. No word highlight while dragging. A light selection haptic (`.sensoryFeedback(.selection, trigger: sentenceIndex)`) each time the sentence under the thumb changes.
3. **Release:** jump to the **start** of that sentence. The thumb hides, the track goes back to 4, the drag face fades out over 0.2 s and the normal current-sentence look takes over. If it was playing before the touch, play resumes from that start; if paused, it stays paused there. The bar settles at that sentence's start (it can move a little back from where the finger let go; this is intended and teaches that it snaps to sentences).
4. **Cancel** (the touch leaves the strip upward more than 60 pt, or a system interruption): nothing moves; back to where it was.
5. **Finished state:** dragging back clears `finished` (the slot with Record goes away) as soon as the release lands on any sentence but the last.

### VoiceOver

- One adjustable element, label "Position", value "Sentence 3 of 8" (plus ", 0:42 of 3:10" only if open question 3 is answered yes). Swipe up: next sentence; swipe down: previous sentence. Each step does what a release does (jump to that sentence's start, keep playing if it was).
- The times are not separate elements; they are in the value or hidden.

## 6. Dynamic Type

- **The dock stops at xxLarge** (`.dynamicTypeSize(...DynamicTypeSize.xxLarge)` on the row and the scrubber), like a toolbar. The slot above keeps its own rule (it grows to AX1, as built).
- At xxLarge and above: row 56, glyphs 24, disc 56 (glyph 24), targets 48 x 48, transport gap 12 (was 20), speed label 19 with chevron 13 and side padding 8, times 17, scrubber strip 48. Mockup: `06-ax5.png` (393 pt) and the W-375 tile on the board: one row still fits on a 375 pt phone with no overlap (the build checks it).
- Every control in the row gets `.accessibilityShowsLargeContentViewer()`, so a long press at AX sizes shows the big label HUD ("Replay sentence", "Previous sentence", "Play", "Next sentence", "Speed, 0.9x"), the same pattern the VoiceChip uses.
- **Fallback if a future label is longer** (a fourth speed, or a translation): `ViewThatFits` with the second layout being the speed menu moving into the slot row above the buttons. Not needed for today's three labels, so not drawn.

## 7. Accessibility labels

```
Replay      Button "Replay sentence"                     (as built)
Previous    Button "Previous sentence"                   (as built)
Play/Pause  Button "Play" or "Pause"                     (as built, also while the spinner shows)
Next        Button "Next sentence"                       (as built)
Speed       Menu, label "Speed", value "0.9x"            (read as "Speed, 0.9x, pop-up button")
Scrubber    Adjustable "Position", value "Sentence 3 of 8"
Record      as built, with TakesCopy.recordHint
```

Order: slot, replay, previous, play, next, speed, scrubber.

## 8. SF Symbols

Rendered from the system by `src/symbols.swift` (all present; minimum iOS noted):

```
arrow.counterclockwise (semibold)    Replay sentence (the glyph Replay already has), iOS 13
backward.end.fill (semibold)         Previous sentence (was backward.end), iOS 13
forward.end.fill (semibold)          Next sentence (was forward.end), iOS 13
play.fill, pause.fill (semibold)     play disc (as built)
chevron.up.chevron.down (semibold)   speed menu label (what a menu Picker shows by default), iOS 13
checkmark                            drawn by the system in the menu
record.circle                        Record in the finished slot (as built)
```

Replay glyph candidates were compared on the board (`07-board.png`): `gobackward` reads as "skip back N seconds", `repeat.1` as a loop mode, `arrow.uturn.backward` as Undo, `arrow.trianglehead.counterclockwise` is iOS 18+ and nearly the same shape. Kept `arrow.counterclockwise`.

## 9. What changes in code (for the build round, not now)

- `ListenDock`: `transport` and `controls` become one `row` plus a new `ListenScrubber` view; `SegmentedChoice` leaves the dock, and the dock is its only user today, so the component can go too.
- New `IconButtonStyle` (glyph only, 44 target, 0.7 pressed). `PlayDiscButtonStyle.size` 56 -> 48, `maxSize` 64 -> 56, glyph 24 -> 20, max 28 -> 24.
- `ListenModel` needs: per-sentence lengths (audio duration or estimate), `seek(toSentence:)` (start of sentence, keep playing state), and a "scrubbing" flag that silences audio and drives the list's follow. The estimate rule belongs in `SayfieCore` so it is unit tested.

## 10. Open questions

1. **The scrubber gives back most of the height the one row saved** (156 -> 98 without it, 138 with it). Is 138 the "simpler" the founder asked for, or should the times go inline (`0:11 ---- 0:39` on one line, strip 32 tall, dock about 126)? Inline is shorter but the track loses about 90 pt of width and it no longer looks like Spotify. I recommend the Spotify layout as drawn, because the founder named it.
2. **Estimated times jump.** The total is partly an estimate from letters. When the AI voice is made (or regenerated after an edit), the real durations replace the estimates and the total and the thumb jump, possibly by many seconds, possibly while playing. Options: (a) accept it, (b) recompute only on Listen's next open, (c) show no total until every sentence has real audio. I recommend (b): the numbers never move under the user's eyes, and the bar is still right in sentences, which is what the release snaps to. iPhone voice speed also varies by voice, so the letter rate needs one measurement per installed voice or it will drift.
3. **Speed and time.** Do the times follow the speed (0.75x makes 0:39 become 0:52) or stay at 1x like Spotify? I recommend 1x time: the total stays the same when the speed changes, which is less confusing, and the speed is visible next to it.
4. **Does audio stop during a drag?** I drew "stop on touch, resume from the sentence start on release". Spotify keeps playing until release; here the list moves away from the voice, so hearing the old sentence while seeing another would confuse a learner.
5. **Sentence ticks on the track?** Small gaps at sentence boundaries would show that the bar snaps to sentences. Left out to keep it Spotify-plain; worth a look if testers are surprised by the snap.
