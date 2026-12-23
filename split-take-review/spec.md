Design spec for Split take round 9: a Play button in the guidance panel opens a full-screen player of that sentence's clip over the running camera, the Split take knob shows only while recording, and the knob moves to one shared place 64 pt above the controls on both cameras.

# Split take review and the knob's new place - spec for engineers

Related: [[split-take spec]] (`design/split-take/spec.md`, the camera this builds on), `design/split-take/cto-review.md`, [[split-take-sessions spec]] (`design/split-take-sessions/spec.md`), [[SAYFIE]] SS-3, SS-4, TEL-14, `sayfie-app/Sayfie/Features/SplitTake/SplitTakeView.swift`, `SplitTakeGuidance.swift`, `SplitTakeControls.swift`, `SplitTakeScript.swift`, `Sayfie/Features/Recording/RecordingView.swift`, `RecordingThumbKnob.swift`, `ThumbKnob.swift`, `ThumbTutorial.swift`.

## Files

| What | Path |
|---|---|
| Design file (pen.dev, new; no existing .pen was opened or copied) | `design/split-take-review/split-take-review.pen` |
| Camera stand-in image (a copy of `design/split-take/images/camera-front.png`, byte for byte) | `images/camera-front.png` |
| Parts board: Play in the panel, the player's controls, the knob's place before and after with measurements, thumb reach | `exports/00-parts.png` |
| 1. Split take after Pause: sentence 4 saved, sentence 5 shown, Play 4, Redo 4, Finish, no knob | `exports/01-paused-play-redo.png` |
| 2. Recorded sentence 2 reached by the arrows: Play 2 and Finish, main button Record again | `exports/02-recorded-sentence-play.png` |
| 3. Old words on sentence 3: Play 3, Keep it, Finish, main button Record again | `exports/03-old-words-play.png` |
| 4. Split take recording: box grown, knob in its new place | `exports/04-recording-knob.png` |
| 5. Player: sentence 4 playing | `exports/05-player-playing.png` |
| 6. Player: sentence 4 played to the end (Replay) | `exports/06-player-ended.png` |
| 7. Full take ready: knob in the same new place | `exports/07-full-take-ready.png` |
| 8. Full take recording: knob in the same place | `exports/08-full-take-recording.png` |
| 9. Full take thumb tutorial pointing at the knob in its new place | `exports/09-full-take-thumb-tutorial.png` |
| 10. Screen 1's panel at Dynamic Type AX2 (a board: the bottom 566 pt of the screen) | `exports/10-panel-ax2.png` |

### How to read the mockups

- Drawn in the pen.dev CLI (headless `pen interactive`), at **414 x 896 pt (iPhone XR)**, iOS 18 chrome, exported at 2x. Same conventions as the Split take design: **Inter stands in for SF Pro**, lucide icons stand in for SF Symbols (the symbols to build with are listed below). Inter's footnote line is 16 pt where SF's is 18 pt, so in the build everything above the controls sits 2 pt higher than drawn; the rules below (gaps, slots) are what matter, not the absolute y.
- The camera preview is the still image dimmed by black at 60% (Darkness default). In the player the same image is **not** dimmed: it stands for the clip.
- Everything not mentioned here is as built and as in `design/split-take/spec.md`.

---

## Tokens (reused; three new fills, all in the player)

| Role | SwiftUI | Value drawn |
|---|---|---|
| Record, Record again, Pause, Stop | `.red` (dark appearance) | #FF453A |
| Recorded dot, microphone level | `.green` | #30D158 |
| Old words: title, icon, player tag | `.yellow` | #FFD60A |
| Prominent Finish, tutorial accent, measurement marks on the board | `.tint` | #0A84FF |
| Chrome buttons (as built) | `.black.opacity(0.35)` | |
| Guidance panel (as built) | `.regularMaterial`, dark | #1C1C1E at 78% with blur |
| Quiet panel buttons, Play N (as built) | `.bordered` in dark | white about 18% |
| **Player Close fill** (new use) | `.white.opacity(0.18)`, the quiet button fill | #FFFFFF2E |
| **Player top scrim** (new) | `LinearGradient` black 55% to clear | 0 to 200 pt from the top |
| **Player bottom scrim** (new) | `LinearGradient` clear to black 80% | from y 470 to the bottom (426 pt) |
| **Player ended veil** (new) | `.black.opacity(0.3)` over the last frame | |
| Player Play/Pause | white circle, glyph #1C1C1E (palette rendering) | |

### Text styles (default size)

| Use | Style | Size |
|---|---|---|
| Play N | `.subheadline.weight(.semibold)` (as the other panel buttons) | 15 |
| Player title "Sentence 4 of 12" | `.subheadline.weight(.semibold)`, white | 15 |
| Player subtitle | `.footnote`, white 70% | 13 |
| Player words | `.title3.weight(.semibold)`, white, centred, small shadow | 20 / 25 |
| Player times | `.footnote.weight(.semibold).monospacedDigit()`, white 75% | 13 |
| Player captions (Record again, Pause / Play / Replay, Close) | `.footnote.weight(.semibold)`, white, small shadow (the main button caption's style) | 13 |
| Old words tag in the player | `.footnote.weight(.semibold)`, yellow | 13 |

### SF Symbols

| Where | Symbol |
|---|---|
| Play N in the panel | `play.fill` |
| Player centre button | `pause.circle.fill` / `play.circle.fill` at 72 pt, `.symbolRenderingMode(.palette)`, glyph #1C1C1E, circle white |
| Player Record again | `record.circle` at 52 pt, red (the main button's symbol, smaller) |
| Player Close | `xmark` in a 52 pt circle |
| Player old words tag | `exclamationmark.triangle.fill` |
| Knob, tutorial, Redo, Keep it, Finish | as built (`arrow.counterclockwise`, `checkmark`, `film`) |

Replay uses `play.circle.fill` with the caption "Replay", not a circular arrow: `arrow.counterclockwise` already means Redo in this camera.

---

## The bottom of both cameras

### The rule

1. **Controls slot** (both cameras): main button 72 pt, 6 pt, then the caption line (footnote semibold, capped at `.accessibility2` as built). 94 pt drawn, 96 pt with SF at the default size. **Full take reserves the same slot** with an empty caption line, so its main button moves up into the same place as Split take's (decision 5).
2. **Knob slot** (both cameras): directly above the controls slot, **184 pt = knob touch area 120 + gap 64**. The knob sits at its top; the 64 pt under it stays empty. The slot is reserved even when the knob is not shown (Split take not recording, Thumb scroll off), so the script region and the box never move when the knob comes and goes.
3. **Guidance panel** (Split take, not recording): bottom-aligned in the same slot area, **16 pt above the controls slot** (the stack's spacing, as now). It may be taller than 184 pt (old words); then it pushes the script region up, as the guidance slot does today.
4. **Notices** (as built): above the knob slot (or the panel, when taller), 16 pt apart.
5. Bottom padding 16 pt above the safe area, as built.

```
chrome VStack
├─ top row (as built)
├─ script region (GeometryReader, takes the rest, as built)
└─ bottom stack, .padding(.bottom, 16)
    ├─ notices (as built)                                 16 pt above the next item
    ├─ ZStack(alignment: .bottom), minHeight 184
    │   ├─ guidance panel  .padding(.bottom, 16)          Split take, not recording
    │   └─ knob (88 x 120) .padding(.bottom, 64)          Full take always; Split take while recording
    └─ controls slot: 72 + 6 + caption line                Full take: same height, empty caption line
```

A shared view for both cameras (for example `CameraBottomStack(notices:, guidance:, knob:, controls:)`) keeps the two in step at every text size. In Full take the empty caption line can be a hidden `Text(" ")` with the caption's font and cap, `.accessibilityHidden(true)`, so both slots measure the same.

### Measurements on the XR (drawn, y from the top of the screen)

| Element | Value |
|---|---|
| Safe area bottom | 862 (34 pt home indicator area) |
| Controls slot | y 752 to 846 (94) |
| Main button | x 171 to 243, y 752 to 824, centre (207, 788), both cameras |
| Main button caption | top at y 830 |
| Flip | x 32 to 76, y 766 to 810: **centred on the main button**, not on the slot (see "Noticed in the build") |
| Listen | trailing edge at x 382, y 766 to 810 |
| **Gap, knob touch area to the controls** | **64 pt** (y 688 to 752); it was 16 pt (y 736 to 752) |
| Knob touch area | x 163 to 251, **y 568 to 688** (88 x 120), centre (207, 628) |
| Knob face | x 171 to 243, y 576 to 680 (72 x 104) |
| Knob slot | y 568 to 752 (184) |
| Knob from the safe-area bottom | 174 pt drawn (16 + 94 + 64), 176 pt with SF's caption line |
| Guidance panel | x 16 to 398, bottom at y 736 |
| Panel heights and tops (drawn) | saved 158 (top 578); recorded sentence 72 (top 664); old words 256 (top 480); all saved 104 (top 632); "How Split take works" pill 44 (top 692) |
| Split take box while recording (as built) | y 120 to 346 (154 + 72) |
| Full take main button, before | centre (207, 810) in a 72 pt row; now (207, 788) |

`00-parts.png` shows the before and after crops with the 16 pt and 64 pt gaps marked.

### Why 64 pt and no higher: thumb reach on the XR

- The XR draws 1 pt as 2 px at 326 ppi, so 1 pt is about 0.156 mm. **64 pt is about 10 mm**, roughly the width of a thumb's contact on glass; the as-built 16 pt is 2.5 mm.
- Held in one hand, the base of the thumb sits near the lower side edge, about level with the controls. A comfortable thumb reach is roughly 35 to 60 mm from there (about 225 to 385 pt). **This is an assumption** from the usual one-handed grip findings (Hoober's observations of how people hold phones, and the thumb reach models in the HCI literature), not a measurement of the owner's hand.
- New knob centre (207, 628): about 47 mm from the thumb's base; two lines up (60 pt) reach about 54 mm, still comfortable. Record at (207, 788): about 35 mm. A knob centred at y 450 would be about 69 mm away, a stretch, and sliding up from there leaves the comfortable band.
- So the knob moves up by exactly what the 64 pt rule needs (48 pt) and no further. It is centred, so a left hand gets the same distances.
- **Check in the walk:** hold the XR in one hand, slide the knob up two lines and back while recording, then tap Pause. Neither should need a change of grip, and no slide should end on Pause.

### Split take

| | Knob | Guidance | Pager and dots | Box |
|---|---|---|---|---|
| Not recording | **hidden** (slot reserved) | shown, 16 pt above the controls | shown | as built |
| Recording | shown at 50% (100% while held), as built | hidden | hidden | grown by 72 pt, as built |

- At Record the guidance, pager and dots fade out and the knob fades in, in the same 0.2 s ease-in-out that already moves the pager and dots; at Pause the reverse.
- Before Record a long sentence can still be read by dragging the text (TEL-8) and with Listen; the knob is for reading while speaking.
- Thumb scroll off, or landscape: no knob, as built; the slot stays empty in portrait.

### Full take

- The knob is in the same place, before Record and while recording, with the as-built rules (`settings.thumbScroll`, not compact height, stages ready to finishing).
- The thumb tutorial is unchanged: it already draws from the knob's frame (`knobFrame`), so only the frame moves. On the XR the card's room shrinks by 48 pt: the card may end at the hole's top minus 52 (y 516); the drawn card ends at y 458. Its `ViewThatFits` fallbacks cover smaller phones as before.

---

## Play in the guidance panel

### When it shows

Play appears whenever the sentence the panel is about has a complete clip:

| Panel (as built) | Play acts on | Buttons, in order |
|---|---|---|
| Saved after Pause ("Sentence 4 is saved. Breathe, then carry on.") | the sentence just saved (Redo's number), not the shown one | row 1: **Play 4**, Redo 4 (equal width); row 2: Finish with 4 sentences (full width) |
| Finish only, shown sentence recorded (arrows, swipe, carried-on session) | the shown sentence | **Play 2**, Finish with 7 sentences (Play hugs its label, Finish fills) |
| Finish only, shown sentence not recorded | - | Finish only, as built |
| Old words | the shown sentence | row 1: **Play 3**, Keep it (equal width); row 2: Finish with 7 sentences |
| All saved ("All 12 sentences are saved.") | the shown sentence (the one just saved) | **Play 12**, Finish (prominent, fills) |
| How Split take works pill, Listening, Recording | - | no Play |

- Two rows where three buttons would not fit side by side on the XR: the first row is about the sentence (watch it, redo or keep it), the second is Finish. Implement as a VStack of the sentence row and Finish, each row an `HStack` inside `ViewThatFits` that stacks when it does not fit (see Dynamic Type).
- Look: the quiet panel button (`.bordered`, `.capsule`, `.controlSize(.large)`), `play.fill`, label "Play N". 44 pt tall.
- Disabled (35%) while that sentence's clip is still being written (`pendingClip` for that index). In practice the panel appears after `completeClip`, so this is a guard, not a state users will see.

### Behaviour

- **Tap Play** opens the player for that sentence. If the model voice is playing (the panel would then show the speed picker, so this happens only through a race or an accessibility action), Play stops it first (`stopListening`, as moving between sentences does) and opens the player once it has stopped.
- Play does not move the box: after "Play 4" with sentence 5 shown, closing the player returns to sentence 5 and the same panel.
- If the clip cannot be read (file missing or unreadable), the player does not open; a notice line says "Sayfie couldn't play sentence 4." (the as-built notice area, cleared on the next move or Record).

---

## The player (screens 5 and 6)

### Layout

- **Clip layer:** the clip fills the screen with aspect fill (`AVPlayerLayer`, `.resizeAspectFill`), the same crop as the live preview, so it looks the size it was recorded. Not dimmed by Darkness. It covers the preview; **the capture session keeps running** behind it.
- **Scrims:** top 0 to 200 pt, black 55% to clear; bottom from y 470, clear to black 80%.
- **Top:** "Sentence 4 of 12" and under it "As it will be in your video", centred in the top row's band (y 60 to 104). The camera's Close, microphone and gear are hidden.
- **Words:** the clip's `recordedWords`, centred, 32 pt side insets, up to 4 lines, bottom 20 pt above the progress track (drawn bottom y 684).
- **Progress:** 4 pt track (white 30%) with a white fill, x 32 to 382, y 704; elapsed time under its left end and the clip's kept length under its right end (y 714). Not draggable (open question 5).
- **Controls**, in the camera's controls slot (y 752 to 846), captions on one baseline (y 830):

| Place | Button | Size | Caption |
|---|---|---|---|
| Left, centred at x 62 | Record again: `record.circle`, red | 52 pt, bottom-aligned with the centre button (y 772 to 824) | Record again |
| Centre, the main button's place | Play/Pause: white circle | 72 pt (y 752 to 824) | Pause / Play / Replay |
| Right, centred at x 352 | Close: `xmark` on white 18% | 52 pt (y 772 to 824) | Close |

- Each side button's touch target is the whole column (button and caption, about 90 x 74 pt).
- The camera's main button never appears in the player. A reflex tap on the big centre button only pauses; it never records (decision 3).

### What plays

- The sentence's clip, **from the start to the end of its kept range**: the per-clip decision the join uses (`TrimDecision` with `.tight` when Tight cuts is on, else `trimStart` to `trimEnd ?? duration`), so the silence before and after the sentence is not played. Seek to the range start and set `forwardPlaybackEndTime` to its end.
- The joined video keeps the outer silence of its very first and last piece (the join never cuts the video's own start and end); the player still cuts them, because it is about the sentence (open question 2).
- The file as recorded: with Mirror my video off it looks flipped against the live preview, which is correct; it is how the video will look.
- Sound through the current route: the speaker, or headphones and AirPods when connected. The camera's audio session is play-and-record, so make sure playback goes to the **speaker, not the receiver** (`.defaultToSpeaker`), or it plays quietly at the ear. The ringer switch does not silence it (open question 7).

### States

| State | Centre | Caption | Progress | Picture |
|---|---|---|---|---|
| Playing (opens in this state) | `pause.circle.fill` | Pause | moves | plays |
| Paused | `play.circle.fill` | Play | holds | holds the frame |
| Ended (screen 6) | `play.circle.fill` | Replay | full, times "0:03 / 0:03" | last frame under a 30% black veil |

### Behaviour

| Action | Result |
|---|---|
| Tap Play in the panel | The player fades in (0.2 s) over the running camera and plays at once. VoiceOver: "Playing sentence 4." |
| Pause / Play | Toggles. A tap anywhere on the picture does the same. |
| Clip ends | Ended state. It does not close, loop or replay by itself. |
| Replay (or a tap on the picture when ended) | Seeks to the range start and plays; the veil goes. |
| Close (or swipe down more than 80 pt, mostly vertical) | Stops playback, fades out (0.2 s), back to the live camera on the same sentence with the same panel. Nothing in the session changes. VoiceOver focus returns to the Play button that opened it. |
| Record again | Stops playback and closes the player. If that sentence is not the one shown (Play 4 with sentence 5 shown), the box moves to it first, as Redo 4 does. Then it **records that sentence at once, exactly as the main button would** (no countdown), after the audio session has settled from playback (the same wait as Record while the model voice plays, R16's measurement). The camera shows its recording state; the new clip replaces the old one when it completes (SS-4); a new clip under 0.5 s is dropped and the old one stays (as built). |
| Leaving the app, a call, Siri, the screen locking | Playback stops and the player closes; the camera follows its as-built scene policy. |
| Thermal pressure or low storage | Playing is allowed; Record again is disabled when the main button would be (critical pressure, under 150 MB). |

- While the player is open, nothing under it is reachable: no Close, gear, Listen, arrows, swipe or knob.
- A clip with old words plays with a yellow "Old words" tag above its words (parts board), so the reader hears what they said before deciding on Keep it.

---

## Copy

| Where | Text |
|---|---|
| Panel | Play 4 (the number of the sentence it plays) |
| Player title | Sentence 4 of 12 (`SplitTakeCopy.pager`) |
| Player subtitle | As it will be in your video |
| Player centre captions | Pause / Play / Replay |
| Player left | Record again |
| Player right | Close |
| Player old words tag | Old words |
| Clip cannot be read (notice line) | Sayfie couldn't play sentence 4. |
| VoiceOver announcement on open | Playing sentence 4. |
| Thumb tutorial | as built |

Add these to `SplitTakeCopy` (`play(index:)`, `playerSubtitle`, `couldNotPlay(index:)`, `playing(index:)`), with the numbering tested there like `redo(index:)`.

---

## Accessibility

| Element | Label | Hint / traits / value |
|---|---|---|
| Play N in the panel | Play sentence 4 | hint "Plays your recording of sentence 4." |
| Player (whole layer) | | `.accessibilityAddTraits(.isModal)`; focus moves to the title on open; the announcement above |
| Player title | Sentence 4 of 12 | `.isHeader` |
| Player subtitle | As it will be in your video | |
| Player words | the recorded words; with old words: "Old words. Today I will show you how we roast our beans." | |
| Progress | Playback | value "1 of 3 seconds"; not adjustable |
| Centre | Pause / Play / Replay | Replay hint "Plays sentence 4 again from the start." |
| Record again | Record sentence 4 again | hint "Closes the player and records this sentence. The new recording replaces this one." |
| Close | Close | hint "Back to the camera." |
| Picture | hidden from VoiceOver | Magic Tap (two-finger double tap) toggles play and pause; the escape gesture (two-finger Z) closes |
| Knob | as built ("Thumb scroll", "Slide up or down to move the script.") | |

- **Order in the player:** title, subtitle, words, progress, Record again, centre button, Close.
- **Order in the camera:** unchanged; the panel's buttons read Play, then Redo or Keep it, then Finish.
- **Touch targets:** all 44 pt or more; the player's side buttons take their whole column.
- **Reduce Motion:** the player and the knob already crossfade; no slides.
- **Reduce Transparency:** the panel material turns opaque by itself; the scrims are gradients and stay.
- **Colour is never the only signal:** the old words tag has its icon and word; Record again has its caption and label.

## Dynamic Type

- **Panel:** each row stays side by side while it fits (`ViewThatFits`), up to xxxLarge on the XR; at accessibility sizes, or wherever a row does not fit, every button takes its own full-width row, in the order Play, Redo or Keep it, Finish, and long labels wrap (screen 10, AX2: the saved panel is 346 pt tall and sits 16 pt above the controls).
- **Controls slot and knob:** the caption grows up to its built cap (`.accessibility2`), the slot grows with it, and the knob moves up by the same amount on both cameras, so the gap stays 64 pt (at AX2 about 111 pt of slot, knob touch area 191 pt above the safe-area bottom).
- **Player:** title, subtitle, captions and times follow their styles up to `.accessibility2`; the words up to `.accessibility2` with a 6-line limit and the whole text in the VoiceOver label.
- **The knob and the player's buttons** keep their sizes, as the camera chrome does.

## Responsive behaviour

- **iPhone SE (375 x 667, no home indicator):** the same offsets from the bottom (knob touch area 174 pt above the screen's bottom, y 373 to 493); the box column fits above it. "Play 2" and "Finish with 7 sentences" do not fit side by side there (315 pt of panel content) and stack; the two-up rows fit. In the player the words wrap to more lines.
- **Large phones:** the same offsets from the bottom; more camera between the box and the knob.
- **Lens on the left:** no effect on the bottom of the screen.
- **Landscape:** the knob is hidden as built; the player follows the camera's landscape, not designed here (TEL-12 is P1).

---

## Design decisions to review

1. **Play acts on the sentence the panel is about:** the one just saved after Pause (as Redo does), otherwise the shown sentence when it is recorded. Play comes first in its row: watch, then redo or keep.
2. **Two rows in the saved and old words panels:** the sentence's actions side by side, Finish alone underneath. Three buttons in one row do not fit on the XR, and stacking all three would make the panel taller than the knob it replaces.
3. **The player's centre button is Play/Pause, not Record again.** After Pause the big red button usually says Resume, so a reflex tap there in the player would re-record a good take and replace it. Record again sits left (red, smaller, captioned), Close right, the layout of iOS's own review-after-capture screen (Retake, play, Use).
4. **Close is at the bottom right, with swipe down, instead of an X at the top left:** reachable with the thumb, and a double tap cannot land on the camera's own X underneath.
5. **Full take's main button joins Split take's 94 pt slot** (moves up 22 pt): Record, Flip and the knob are then in the same places on both cameras, and one bottom layout serves both. The alternative is to leave Full take's button where it is; the knob stays in the same place either way, with an 86 pt gap in Full take.
6. **The knob moves exactly 48 pt** (64 pt gap, the minimum), because higher costs reach.
7. **The player is not dimmed and says "As it will be in your video":** the point is to judge how one looks and sounds, and the trimmed range is what goes in.
8. **No auto-close and no loop** at the end: the end is where the user decides between Close, Replay and Record again.

## Open questions

1. **Full take's main button in the shared slot** (decision 5): agree to move it up 22 pt, or keep it and accept that Record sits in different places on the two cameras?
2. **First and last sentence:** the player cuts the silence at both ends of every sentence; the joined video keeps the silence before its first sentence and after its last. Fine, or play exactly the joined range?
3. **The knob is never introduced in Split take.** A user who starts with Split take first meets the knob while recording, with no tutorial. Add a tip to "How Split take works": "While you record, slide the knob above Pause to move the words."? I recommend yes; it is one line in the existing sheet.
4. **The subtitle "As it will be in your video":** keep it, or only the title?
5. **Scrubbing:** the progress is not draggable; clips are a few seconds and Replay restarts. Add dragging later if the walk asks for it?
6. **Close at the bottom right** (decision 4): enough for someone who looks for an X at the top? Swipe down also closes.
7. **The ringer switch** does not silence the player (the camera's play-and-record session). Right for a review, or should a silent phone play silently with a hint?
8. **Saved panel height:** 158 pt against 104 pt today. If the walk finds it heavy, "Finish with 4 sentences" could shorten to "Finish (4)", which fits one row with Play and Redo; I kept the as-built label.

## Noticed in the build (not changed by this design)

- `SplitTakeControls` centres Flip and Listen on the whole column (button and caption), so they sit about 12 pt below the main button's centre; the approved design centres them on the button. The shared controls slot is a good moment to align them (`ZStack(alignment: .top)` with 14 pt top padding on the side row).
- At accessibility sizes the pager label ("Sentence 5 of 12", capped at `.accessibility2`, 23 to 27 pt) needs about 200 to 240 pt but has 167 pt between the arrows on the XR; and the Listen label has no cap, so at AX sizes it grows under the main button. Suggest capping both at `.xxxLarge` with `.accessibilityShowsLargeContentViewer()`. Screen 10 draws Listen capped that way.
- Full take keeps its Close visible while recording (`RecordingView`), while `design/split-take/spec.md` says the Split take hides it "as in Full take". Not part of this round; flagged so the two camera specs agree.
