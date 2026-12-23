Design spec for the Split take camera (SS-1 to SS-9, SS-16, SS-17; TEL-1 to TEL-14): the same camera chrome as Full take, one sentence at a time, with sentence dots, Listen, Pause and Resume, the guidance panel, the Finish and Carry on sheets and the joining overlay.

# Split take camera - spec for engineers

Related: [[SAYFIE]] (8.4 Split take, 8.6 Teleprompter, REC-5, REC-10), [[brand]], [[listen-voice spec]] (`design/listen-voice/spec.md`), records 0047 and 0048, `sayfie-app/Sayfie/Features/Recording/RecordingView.swift`.

## Files

| What | Path |
|---|---|
| Design file (pen.dev) | `design/split-take/split-take.pen` |
| Parts and tokens board | `exports/00-parts.png` |
| 1. Ready, before the first sentence | `exports/01-ready.png` |
| 2. Recording sentence 4 | `exports/02-recording.png` |
| 3. After Pause: sentence 4 saved, sentence 5 shown | `exports/03-paused-next-sentence.png` |
| 4. Every sentence saved | `exports/04-all-saved.png` |
| 5. Listening to sentence 5 | `exports/05-listening.png` |
| 6. Sentence 3 has old words | `exports/06-old-words.png` |
| 7a. Finish sheet, not recorded and old words together | `exports/07a-finish-sheet-both.png` |
| 7b. Finish sheet, not recorded only | `exports/07b-finish-sheet-not-recorded.png` |
| 7c. Joining overlay | `exports/07c-joining.png` |
| 8. Carry on where you stopped? | `exports/08-carry-on.png` |
| 9. How Split take works (explainer, extra) | `exports/09-explainer.png` |
| 10. State 3 on an iPhone 13, lens on the left (extra) | `exports/10-iphone13-paused.png` |
| Camera stand-in image (AI generated in pen.dev, a placeholder person) | `images/camera-front.png` |

### How to read the mockups

- Drawn at **414 x 896 pt (iPhone XR, the walk device)**, lens on the right of the notch, in iOS 18 chrome; screen 10 is the iPhone 13 at 390 x 844, lens on the left. PNGs are at 2x.
- pen.dev has no SF Pro and no SF Symbols. **Inter stands in for SF Pro** and lucide icons stand in for SF Symbols. Build with the system font and the SF Symbol names below. Inter is wider than SF, so SF fits about one more word on each teleprompter line than the PNGs show.
- The camera preview is a still image dimmed by black at 60% (Darkness default, TEL-3).
- Everything already built on the Full take camera (Close, the microphone meter, the gear, the red clock pill, the script box and its resize handle, the thumb knob, Flip, the 72 pt main button) is reused as built. This spec only describes what Split take adds or changes.

---

## Tokens

### Colours

The camera chrome sits on live video, so it uses the **dark appearance** of the system colours: scope `.environment(\.colorScheme, .dark)` to the chrome overlay only (not to the view that presents the sheets), so materials are dark and `.primary` is white over the video. Sheets stay light, as the rest of the app (`preferredColorScheme(.light)`).

| Role | SwiftUI | Value drawn |
|---|---|---|
| Record, Pause, clock pill, dot while recording | `.red` | #FF453A |
| Recorded dot, microphone level | `.green` | #30D158 |
| Old words: dot, panel title and icon | `.yellow` | #FFD60A |
| Tint: Finish (prominent), Stop while playing, Listening icon, spoken word | `.tint` (system blue) | #0A84FF |
| Spoken word highlight | `Color.accentColor.opacity(0.55)` | #0A84FF at 55% |
| Words already spoken while listening | white 55% | |
| Words already read while recording (as built) | white 25% (`readAlpha`) | |
| Not recorded dot | white 30% | |
| Chrome buttons (as built) | `.black.opacity(0.35)` | |
| Guidance panel | `.regularMaterial` in dark | about #1C1C1E at 78% with blur |
| Quiet panel buttons | `.bordered` in dark (white fill about 18%) | |
| Sheets (light) | system: background white, prominent #007AFF, destructive #FF3B30, secondary #3C3C43 at 60% | |
| Old words icon in a light sheet | `exclamationmark.triangle.fill`, palette rendering, black glyph on yellow (#FFCC00) | |

### Text styles (default Dynamic Type size)

| Use | Style | Size |
|---|---|---|
| Teleprompter text (as built) | system regular at `settings.textSize`, line height factor 1.0 | 32 default |
| Clock pill (as built) | `.subheadline.weight(.semibold)`, `.monospacedDigit()` | 15 |
| "Sentence 5 of 12" | `.footnote.weight(.semibold)`, `.monospacedDigit()`, white 90% | 13 |
| Main button caption | `.footnote.weight(.semibold)`, white, small shadow | 13 |
| Listen button label | `.subheadline.weight(.semibold)` | 15 |
| Panel note | `.subheadline`, centred | 15 / 20 |
| Old words title | `.subheadline.weight(.semibold)`, yellow | 15 |
| "You said: ..." | `.footnote`, white 65%, centred | 13 |
| Panel buttons | `.subheadline.weight(.semibold)` | 15 |
| Sheet title | `.title2.bold()` | 22 |
| Sheet body, step text | `.body` | 17 |
| Sheet row title / detail | `.headline` / `.subheadline` secondary | 17 / 15 |
| Sheet footnote | `.footnote` secondary | 13 |
| Joining title / message / step | `.title3.weight(.semibold)` / `.subheadline` white 70% / `.footnote.weight(.semibold)` white 55% | 20 / 15 / 13 |

### SF Symbols

| Where | Symbol |
|---|---|
| Close, microphone, gear, Flip, resize handle, knob | as built |
| Edit sentence | `pencil` |
| Previous / next sentence | `chevron.left` / `chevron.right` |
| Main button: Record, Resume, Record again | `record.circle` (as built) |
| Main button: Pause | `pause.circle.fill` |
| Listen / Stop | `speaker.wave.2.fill` / `stop.fill` |
| Listening label | `waveform` |
| Redo | `arrow.counterclockwise` |
| Finish | `film` |
| Keep it | `checkmark` |
| Old words | `exclamationmark.triangle.fill` |
| Not recorded (sheet) | `circle.dashed` |
| How Split take works | `questionmark.circle` |
| Explainer header / tips | `list.number` / `waveform`, `arrow.left.arrow.right` |

### Measurements on the XR (414 x 896)

| Element | Value |
|---|---|
| Top row | as built: 44 pt buttons, 16 pt padding, y 60 to 104 |
| Sentence box | as built: 2/3 of the region width (255 pt), 3 lines tall (44 + 3 x 32 + 14 = 154 pt), top at y 120, on the lens side |
| Pencil | 44 pt chrome circle, 8 pt from the box on the inner side, aligned to the box top |
| Pager row | box width, 44 pt tall, 8 pt under the box; arrows are 44 pt targets with a 30 pt chrome circle |
| Sentence dots | box width, 12 pt side inset, 8 pt under the pager; dots 4 pt tall, 3 pt apart, share the width; the shown sentence 24 x 6 pt |
| Bottom stack | as built: VStack spacing 16, bottom padding 16; from the bottom: controls, knob (88 x 120 touch, 72 x 104 face), guidance |
| Controls row | 94 pt: main button 72 pt centred, caption 6 pt under it; Flip 32 pt from the leading edge, Listen 32 pt from the trailing edge, both centred on the main button |
| Guidance panel | full width minus 16 pt each side, 14 pt padding, 12 pt between note and buttons, corner radius 18; buttons 44 pt tall, capsule, 10 pt apart |

---

## Layout

Top to bottom, on the same `RecordingView` skeleton:

1. **Top row (as built).** Close at the leading edge; microphone meter and gear at the trailing edge. While a sentence records, Close is hidden (opacity 0, not removed, so nothing moves) and the red clock pill takes the centre, as in Full take.
2. **Script region.** The sentence box on the lens side, the pencil beside it on the inner side, and under the box, in the same column: the pager row ("Sentence 5 of 12" between the arrows) and the sentence dots. The dots live here, by the sentence, not in the top row, so the top row stays exactly Full take's.
3. **Bottom stack.** Notice lines (as built: storage, thermal, take limit), then the **guidance slot**, then the thumb knob in its fixed place, then the controls row: Flip, the main button with its caption, Listen.

The guidance slot is the only part that changes height. The knob and the controls never move (TEL-14), and the box, pager and dots never move, except that while a sentence records the box takes the pager's and the dots' room (2026-10-14).

## Components

### Sentence box

The Full take box (TEL-1 to TEL-5) with **one sentence** as its text (SS-5). Same size setting (`settings.scriptBoxSize`), same resize handle while not recording, same marker 44 pt from the top, same read-text dimming and fades. A sentence longer than the box scrolls exactly like a script: by the voice gate while recording, by the knob, by dragging (TEL-8).

- **Voice gate (record 0044):** while recording, the sentence waits on the marker while the reader is silent and moves at the pace while they speak. Nothing on screen says so; there is no switch.
- **Before each sentence** the text starts with its first line on the marker.
- **While listening** the spoken word is highlighted (tint at 55%, 6 pt corner radius) and the words before it turn white 55%; the box keeps the spoken line on the marker for a long sentence. When the voice ends, the text returns to the first line.
- **Swipe** left or right on the box (60 pt, mostly horizontal) moves to the next or previous sentence, not while recording; a vertical drag still scrubs the text. With Reduce Motion the change is a crossfade, not a slide.

### Pager row and sentence dots

- Label: "Sentence 5 of 12". Arrows: previous and next; at the first or last sentence the arrow is disabled (35%). While recording the whole pager row and the dots leave (0.2 s fade) and the box grows into their 72 pt, back at Pause (changed 2026-10-14 after the developer's walk, Split take round 7: only the sentence in view while it is recorded).
- Dots, one per sentence, coloured by state; the shown sentence is the wide one. See `00-parts.png`.

| Sentence | Dot |
|---|---|
| Not recorded | white 30% |
| Recorded | green |
| Recorded, old words (SS-17) | yellow |
| Recording now | red (always the shown one) |
| The shown sentence | 24 x 6 pt instead of 4 pt tall; white when not recorded, else its state colour |

- **More than 30 sentences** (the dots would get narrower than 4 pt on the XR): show a window of 30 dots around the shown sentence; the first and last dot of the window at 50% opacity when more sentences lie beyond them.
- The dots are not tappable; the arrows and the swipe move between sentences.

### Pencil

Opens the sentence editor (SCR-10, SS-1: edits this sentence's words, which edits the script). Hidden while recording. The editor sheet itself is not part of this design (open question 5).

### Main button and caption

The as-built 72 pt red symbol, now with a caption under it, because its meaning changes from sentence to sentence:

| Situation | Symbol | Caption and VoiceOver label |
|---|---|---|
| Shown sentence not recorded, no sentence recorded yet | `record.circle` | Record |
| Shown sentence not recorded, others recorded | `record.circle` | Resume |
| Shown sentence recorded (old words or not) | `record.circle` | Record again |
| Recording | `pause.circle.fill` | Pause |

Disabled as built (thermal pressure critical, under 150 MB free) and while joining.

### Listen button

A chrome capsule (icon and word, 44 pt tall) opposite Flip, in the thumb zone next to Record.

| State | Look |
|---|---|
| Ready | `speaker.wave.2.fill` + "Listen", black 35% |
| Playing | `stop.fill` + "Stop", filled with the tint |
| Recording | disabled, 35% |

### Guidance slot

A dark material panel between the box and the knob. What it holds, in priority order (the first that applies wins):

| Situation | Content |
|---|---|
| Recording | nothing |
| Listening | "Listening" (`waveform`, tint) and the speed picker 0.75x / 0.9x / 1x (segmented, `.controlSize(.large)`, 0.9x default, the same `settings.listenSpeed` as Listen) |
| The shown sentence has old words | Old words panel (state 6) |
| No sentence recorded yet | only the "How Split take works" pill (a 44 pt capsule on the material, `questionmark.circle` in the tint, white label) |
| Just paused, and the box moved on to another sentence | "Sentence 4 is saved. Breathe, then carry on." with **Redo 4** (quiet) and **Finish with 4 sentences** (quiet) |
| Every sentence has a recording | "All 12 sentences are saved." with **Finish** (prominent, full width) |
| Anything else (the user moved between sentences, or came back later) | only the Finish button, quiet, on the material |

Finish label: "Finish" when every sentence has a recording, else "Finish with N sentences" ("Finish with 1 sentence"). Shown once at least one sentence is recorded.

### Old words panel (SS-17)

- Title row: `exclamationmark.triangle.fill` and "Old words", yellow.
- Note: "You changed this sentence after you recorded it. Record it again, or keep it."
- The words the clip was recorded with, from `SentenceClip.recordedWords`: "You said: “Today I will show you how we roast our beans.”" (curly quotes).
- Buttons: **Keep it** (quiet, `checkmark`) and the Finish button (quiet).
- The main button says Record again.

### Thumb knob

As built, for every sentence (TEL-14): same place, 50% while recording, hidden when Thumb scroll is off or in landscape.

---

## States drawn

| | 1 Ready | 2 Recording | 3 Paused | 4 All saved | 5 Listening | 6 Old words |
|---|---|---|---|---|---|---|
| Close | shown | hidden | shown | shown | shown | shown |
| Clock pill | - | "0:13" | - | - | - | - |
| Box stroke and handle | yes | no | yes | yes | yes | yes |
| Pencil, arrows | yes | hidden | yes | yes | yes | yes |
| Dots (12) | all white 30%, 1 wide white | 1-3 green, 4 red | 1-4 green, 5 wide white | all green | as 3 | 1-7 recorded, 3 yellow |
| Guidance | How Split take works | none | saved note, Redo 4, Finish with 4 sentences | All 12 saved, Finish | Listening, speeds | Old words panel |
| Knob | 100% | 50% | 100% | 100% | 100% | 100% |
| Main button | Record | Pause | Resume | Record again | Resume | Record again |
| Listen | Listen | disabled | Listen | Listen | Stop (tint) | Listen |
| Flip | enabled | disabled | enabled | enabled | enabled | enabled |

---

## Behaviour

### Record, Pause, Resume (SS-3)

- **Record or Resume** starts a new clip for the shown sentence at once. **No countdown** in Split take: the voice gate holds the text until the reader speaks, and the trim (SS-6) removes the silence at the start (open question 1).
- **While recording:** Close hidden, Listen, Flip, pencil, arrows and swipe disabled; gear and microphone as built (the meter keeps moving). The clock shows **the length of the whole video so far**: the kept length of every saved sentence plus this clip, counting up. It is one recording the user pauses and resumes, and REC-10's free limit counts the joined length: from 8:00 the pill reads "8:12 of 9:00", as in Full take.
- **Pause** ends the clip (the store's `completeClip`), the dot turns green, and the box moves on at once (the prototype's "Pause answers at once") while the clip finishes in the background:
  - to the next sentence after this one that has no recording;
  - if there is none after it, to the first sentence without a recording;
  - if every sentence has a recording, it stays, and the panel says "All 12 sentences are saved."
  - Sentences with old words count as recorded here.
- A success haptic on Pause is fine (the clip has ended); nothing vibrates while recording (TEL-14).
- **Too short:** a clip under 0.5 s is not kept; the box stays on that sentence and a notice line says "Too short to keep. Tap Record to try again." (threshold: open question 8).
- **Interruptions (REC-5):** a call, Siri or leaving the app ends the clip and keeps it as that sentence's recording, then behaves like Pause, with the as-built stop notice line.

### Redo and Record again (SS-4)

- **Redo 4** moves the box back to sentence 4. It does not start recording; the main button then says Record again.
- **Record again** records a new clip for the shown sentence. The new one replaces the old one when it completes; earlier attempts are not kept (SS-4, decided 2026-10-07).

### Listen (SS-2)

- **Listen** plays the shown sentence with Apple's voice (the Listen setup, record 0043) at `settings.listenSpeed`, highlighting each word. The button becomes **Stop**, and the guidance slot shows the speed picker.
- Changing the speed while playing restarts the sentence at the new speed.
- When the sentence ends, the button returns to Listen and the guidance slot returns to what it showed before. Listen can be replayed any number of times.
- **Record while listening** stops the voice first, then starts the clip once the audio session has settled, so the model voice is never in the video (SS-3; how long to wait is R16's measurement).
- Moving to another sentence, Close, or leaving the app stops the voice (LIS-8).

### Moving between sentences

Arrows, swipe, and (VoiceOver) the box's custom actions. Each move saves the session's `currentIndex` (`setCurrentIndex`). Not while recording.

### Keep it (SS-17)

Marks the clip's words as the sentence's current words; the dot turns green and the panel goes. **Record 0048's contract has no store call for this** (open question 6).

### Finish (SS-7, SS-17, hole S1)

1. If every sentence has a recording and none has old words, join at once.
2. Otherwise present the **Finish sheet**, which names both kinds of sentence before joining:

| Case | Title | Body | Primary | Secondary |
|---|---|---|---|---|
| Not recorded only | "Sentences 2 and 5 are not recorded yet" | "Your video will skip them. You can record them first." | Join without them | Record sentence 2 |
| Old words only | "Sentence 3 still has its old words" | "You changed its words after you recorded it." | Join as recorded | Record sentence 3 |
| Both | "Some sentences are not ready" | two rows: `circle.dashed` "Not recorded yet" / "Sentences 2 and 5. Your video will skip them."; old-words icon "Old words" / "Sentence 3. It goes in as you recorded it." | Join 10 sentences | Record sentence 2 |

- Number lists: "Sentence 3", "Sentences 2 and 5", "Sentences 2, 4 and 5". Plural forms: "Sentence 3 still has its old words", "Sentences 3 and 7 still have their old words"; "Join 1 sentence".
- "Record sentence N" closes the sheet and moves the box to the first sentence, in script order, that is not recorded or has old words.
- Presentation: fitted height (`.presentationDetents([.height(...)])` from the measured content, at most `.medium`), drag indicator visible. Swipe down cancels and nothing happens.
- Primary button `.borderedProminent`, `.controlSize(.large)`, full width; secondary borderless.

### Joining overlay (state 7c)

- Covers the whole screen; the chrome goes. The camera stops and its last frame stays behind a dark blur (black about 55% over `.ultraThinMaterial`).
- Centred: "Putting your video together", "Joining 10 sentences and cutting the quiet gaps between them.", a linear `ProgressView` (220 pt, tint) and "Sentence 4 of 10".
- Joining a 1-minute session took 0.5 to 0.8 s in the prototype, so: show the overlay only after 0.3 s, and once shown keep it at least 0.6 s, so it never flashes.
- No Cancel. If the join fails: an alert "Sayfie couldn't put your video together." with "Try again" and "Not now"; the session and its clips stay as they were.
- On success the review screen replaces the camera in the path, as Full take does (REV-2), so Back lands on Takes.

### Carry on where you stopped? (SS-9, state 8)

- Shown **over the camera as it opens** (the camera starts behind it), when the script has a Split take in progress with at least one recording. With no recording yet, the camera simply opens on the session's sentence and asks nothing.
- Content: the sentence dots in light colours (green recorded, yellow old words, gray not recorded), title "Carry on where you stopped?", body "You recorded 4 of 12 sentences yesterday. They are all still here.", **Carry on from sentence 5** (prominent), **Start again** (destructive, borderless), footnote "Start again deletes the 4 recorded sentences."
- When: "today", "yesterday", or "on 12 October" (the date without the year in the current year).
- Every sentence recorded: body "You recorded all 12 sentences yesterday. Finish them into a video, or start again.", primary "Carry on".
- Carry on opens on the session's `currentIndex`. Start again deletes the session (`deleteSplitSession`) and begins a new one on sentence 1.
- Swipe down means Carry on (the safe choice), so the sheet can be dismissed.

### How Split take works (state 9)

Opened only from the pill, before the first recording, never by itself (SS-1). Large detent, drag indicator, the family of the voice guide sheet: `list.number` icon (tint, 40 pt), title "What is Split take?", message, four numbered steps (24 pt tint circles), two tips with gray symbols, and a **Got it** button. Button names in the steps are bold (Markdown in the localized strings).

1. Tap **Listen** to hear the sentence.
2. Tap **Record** and say it. Then tap **Pause**.
3. The next sentence comes up. Tap **Resume** and say it.
4. When every sentence is saved, tap **Finish**.

Tips: "The words move while you speak and wait while you are quiet." / "Swipe the sentence, or tap the arrows, to go back. You can record any sentence again."

### Close, gear and the look (SS-8, SS-16)

- **Close** (not while recording) leaves the camera; the session stays (SS-9). No confirmation, since nothing is lost.
- **Gear** opens the as-built Camera settings sheet with one more section, "Split take": **Tight cuts** (SS-16, Pro, on by default). After the first recording, **Mirror** and **Quality** show the session's values, disabled, with the footer "Fixed for this Split take, so the sentences match." (not drawn).
- **Flip** is allowed between sentences, not during a clip (SS-8 says between sentences); the next Record locks the new look.

---

## Copy

| Where | Text |
|---|---|
| Pager | Sentence 5 of 12 |
| Main button | Record / Pause / Resume / Record again |
| Listen button | Listen / Stop |
| Ready pill | How Split take works |
| After Pause | Sentence 4 is saved. Breathe, then carry on. |
| Redo | Redo 4 |
| Finish | Finish / Finish with 4 sentences / Finish with 1 sentence |
| All recorded | All 12 sentences are saved. |
| Listening | Listening |
| Old words | Old words / You changed this sentence after you recorded it. Record it again, or keep it. / You said: “...” / Keep it |
| Too short | Too short to keep. Tap Record to try again. |
| Finish sheet | see the table under Finish |
| Joining | Putting your video together / Joining 10 sentences and cutting the quiet gaps between them. / Sentence 4 of 10 |
| Join failed | Sayfie couldn't put your video together. / Try again / Not now |
| Carry on sheet | Carry on where you stopped? / You recorded 4 of 12 sentences yesterday. They are all still here. / Carry on from sentence 5 / Start again / Start again deletes the 4 recorded sentences. |
| Explainer | What is Split take? / Record your script one sentence at a time. Sayfie joins the sentences into one video and cuts the quiet gaps between them. / the steps and tips above / Got it |

Keep every Split take string in one type in `SayfieCore` (as `VoiceGuideCopy` does), with the number-list and plural rules tested there.

---

## Accessibility

| Element | Label | Value / traits / hint |
|---|---|---|
| Sentence box | the sentence's text | custom actions "Next sentence", "Previous sentence" (not while recording) |
| Pencil | Edit sentence | hint "Changes the words of this sentence." |
| Arrows | Previous sentence / Next sentence | disabled at the ends |
| Dots | one element: "Sentence 5 of 12" | value "4 recorded, 1 with old words"; adjustable: swipe up or down moves to the next or previous sentence |
| Main button | its caption: Record / Resume / Record again / Pause | hint on Record and Resume: "Records this sentence." On Pause: "Saves this sentence and shows the next one." The caption text itself is hidden from VoiceOver |
| Listen | Listen / Stop | hint "Plays this sentence in a model voice." |
| Speed picker | Speed | a segmented Picker; the segments show "0.75x", "0.9x", "1x" and are labelled "Slower", "Standard", "Normal" for VoiceOver (the `ListenSpeed` case names) |
| Redo 4 | Redo sentence 4 | hint "Goes back to sentence 4." |
| Finish | Finish, or Finish with 4 sentences | hint "Joins your sentences into one video." |
| Keep it | Keep the old recording | |
| Clock pill | as built | |

- **Announcements:** after Pause, "Sentence 4 saved. Sentence 5 of 12."; when every sentence is recorded, "All 12 sentences are saved."; after Keep it, "Kept."; the joining overlay is announced with its title, and its progress is the `ProgressView`'s value.
- **Order:** top row, box, pencil, pager, dots, guidance, knob, Flip, main button, Listen.
- **Touch targets:** every control is at least 44 x 44 pt (arrows: 44 pt frame around a 30 pt circle; the dots are not a target).
- **Dynamic Type:** chrome symbols stay their built size; the pager label, caption, panel text and sheet text use the text styles above. At accessibility sizes the panel buttons stack (`ViewThatFits`) and the pager label and caption stop growing at `.accessibility2`. The teleprompter text follows its own Size setting, not Dynamic Type.
- **Reduce Motion:** sentence changes crossfade; the panel and sheets use the default transitions without slides of our own.
- **Reduce Transparency:** the materials become opaque dark gray by themselves; nothing custom.
- **Colour is never the only signal:** dot states are in the dots' VoiceOver value and in the sheet's words; old words also have the icon and the title.

---

## Responsive behaviour

- **Lens side (TEL-2):** the box goes to the lens side from `FrontCameraSide`; the pencil sits on its inner side, the resize handle at its inner bottom corner, and the pager and dots stay under the box (screen 10, iPhone 13, lens on the left).
- **Short screens (iPhone SE, 375 x 667):** the box, pager and dots, the knob and the controls keep their places; the guidance panel takes what is between them and drops, in this order: the "You said" quote, then the note text (still announced to VoiceOver), never its buttons. If even the buttons do not fit, the panel content scrolls inside a maximum height.
- **Large phones:** nothing changes; there is more camera between the dots and the panel.
- **Many sentences:** the window of 30 dots (above).
- **Long sentence:** scrolls in the box (knob, drag, voice gate); the box does not grow (open question 4).
- **Landscape:** follows whatever the Full take camera does; not designed here (TEL-12 is P1).

---

## Design decisions to review

1. **Same chrome as Full take.** The top row is unchanged; the sentence dots and "Sentence N of M" sit under the box, by the sentence, so the clock pill can take the top centre while recording, as in Full take.
2. **Listen sits in the controls row**, opposite Flip and next to Record, as a labelled capsule that turns into a tinted Stop while playing; the speed picker shows only while the sentence plays, in the guidance slot.
3. **The main button has a caption** (Record, Pause, Resume, Record again), new against Full take, because one symbol means four things here and the explainer names the buttons by their words.
4. **The clock counts the whole video so far**, not the clip: one recording paused and resumed, and the same number REC-10's free limit counts.
5. **"saved" instead of the prototype's "safe"** ("Sentence 4 is saved"): the plainer, literal word for non-native readers.
6. **After Pause the box goes to the next sentence without a recording**, not simply to the next index, so a redo in the middle does not walk the user through sentences they already have.
7. **No countdown before a sentence**: the voice gate and the trim make it unnecessary, and twelve countdowns would slow the flow.
8. **Flip is disabled during a clip** (the prototype allowed it), following SS-8's "between sentences".
9. **The Finish sheet names both kinds** (hole S1), and its main button says how many sentences go in ("Join 10 sentences"); the second button goes to the first sentence that needs work.
10. **Carry on is asked over the camera as it opens**, not on the script page; swiping it away means Carry on, and Start again says that it deletes.
11. **The old-words panel shows what was said**, so the user can judge "keep it if it still fits" without listening to the clip.
12. **The camera chrome is scoped to dark appearance** so materials and system colours read on video, while the sheets stay light like the rest of the app.

## Open questions

1. No countdown before each sentence: right, or does a beginner want the 3 s countdown of Full take at least before the first sentence?
2. Should Full take's main button get the same caption, for one camera family?
3. "saved" or "safe"? The design uses "saved".
4. Should the box grow to show the whole sentence before recording and shrink back at Record, so a beginner can read it all while learning it? The design keeps Full take's 3-line box (SS-5 says the same box) and scrolls long sentences.
5. The pencil's sentence editor (SCR-10) is not designed here, nor the prototype's "Delete a recorded sentence?" warning when an edit joins two sentences. A separate small design round?
6. **Keep it needs a store write** that record 0048's contract does not have (set the clip's `recordedWords` to the sentence's current words). Add it to the contract in the screen round.
7. Record while the model voice plays: allowed here (the voice stops first). It depends on R16, how long the voice's tail lasts in the microphone.
8. The "too short to keep" threshold (0.5 s here) and whether a clip with no clear speech should also be refused, or kept whole as the trim rule does.
9. The 30-dot window for long scripts: fine, or show a plain "Sentence 31 of 60" with no dots above some count?
10. The clock showing the whole video so far: the owner's call, since the prototype's record bar did the same but Full take users may expect a clip clock.
