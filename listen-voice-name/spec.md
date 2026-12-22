The toolbar's voice button becomes "Voice" (a setting). The name of the voice reading the sentence at the playhead moves into the dock as plain text, right above the speed menu. Handoff spec for `AIVoiceChipView.swift` and `ListenDock.swift` (design phase 2026-12-17).

# Listen: "Voice" in the toolbar, the reading voice in the dock

**Revised 2026-12-17 (same day):** the founder approved this design except the pause note. A system pause ("Paused: a call came in.") no longer lives in the dock; it floats as a pill above the dock's top edge. So the voice line only ever holds the voice and never stacks. Sections 1, 2, 4, 5, 6, 7, 8 and 9 below are updated; the pill itself is specified in [[listen-voice-picker spec]] (`design/listen-voice-picker/spec.md`, section 7).

Source: the founder's decision of 2026-12-17, relayed by Gilfoyle. Related: [[listen-dock spec]] (`design/listen-dock/spec.md`, record 0165, the one-row dock), [[listen-ai-voice spec]] (`design/listen-ai-voice/ui/spec.md`, tokens in section 2, the chip in 3.1), record 0167 (the chip names the voice at the playhead).

These are HTML/CSS mockups rendered to PNG at 3x with headless Chrome. pen.dev is not used (memory "UI design as HTML mockups"). Nothing in `repo/` was changed.

## 1. Files

```
design/listen-voice-name/
  spec.md                              this file
  exports/01-pro-iphone-voice.png      390 x 844, Pro, Curtis chosen but not made: "Ava · iPhone voice", voice bar above
  exports/02-pro-ai-voice.png          390 x 844, Pro, Curtis made and reading: "Curtis · AI voice"
  exports/03-free.png                  390 x 844, Free: toolbar "Voice" alone, "Ava · iPhone voice", paused by the reader
  exports/03b-free-paused-note.png     390 x 844, Free, paused by a call: the note floats as a pill above the dock (revised)
  exports/04-se-long-stacked.png       375 x 667 (iPhone SE), the longest note in the pill, "Sebastian · AI voice" alone in the dock (revised; the name is kept, nothing stacks now)
  exports/04b-se-short-one-line.png    375 x 667, the call note in the pill (revised)
  exports/05-ax5.png                   390 x 844, AX5: the script grows, the dock, the voice line and the pill stop at xxLarge (revised)
  exports/06-board.png                 toolbar before/after, voice line anatomy, the voice line with and without a pause at 375/390 x Large/xxLarge, tone and icon options (revised)
  src/                                 build.mjs, screens.mjs, dock.mjs, lib.mjs, style.css (copied from listen-dock, frame made settable)
```

Rebuild with `node design/listen-voice-name/src/build.mjs`. For each voice line the build logs `FIT one|stack|nokind (needed/available pt)`, `PILL width/available x height` for the pause pill, `COVER-pill` if the current sentence touches it, and `OVERLAP` when two dock controls touch.

## 2. Decisions

1. **Toolbar:** the capsule stays. Its right half reads "Voice" in saffron, never a name. Pro and trial: ring + credits | Voice. Free and on hold: "Voice" alone.
2. **Dock:** a new **voice line** sits above the button row with `Name · kind` at the trailing edge, lined up with the speed label 20 pt from the screen edge. (Revised: the pause note is no longer in this line; it floats above the dock as a pill.)
3. **Plain text, not a control:** no touch target, no pressed state, no saffron.
4. **The kind is dimmer than the name:** the name is camText SemiBold, " · AI voice" / " · iPhone voice" is camText2 Medium. This is the same pair of tones the dock already uses (speed label white, chevron and times camText2).
5. **No icon.** The words already say the kind. An icon (`person.wave.2`, the old Voice glyph, or `waveform`) makes a status look tappable, `waveform` is already the voice bar's "Make AI voice" glyph, and the icon costs about 18 pt on a 375 pt line. All three options are compared on the board.
6. **Nothing truncates.** The line holds only the voice, which fits at every width we ship (section 4). The pause note never shares it.

## 3. Toolbar: the Voice button

```
capsule        height 32, radius 16, camControl over black (as built), 44 pt touch height
Pro / trial    padding 0 12 0 7 | ring 20 (stroke 3.5) + 6 + credits subheadlineBold 15 camText | 10 + 1x16 camLine + 10 | "Voice"
Free, on hold  padding 0 12 | "Voice"
"Voice"        themeFont(.subheadline), Plus Jakarta Sans 15 SemiBold, Theme.accent, lineLimit 1
Type size      pinned at .large (as built); long press shows the Large Content Viewer
```

- The words come from `AIVoiceCopy.chipVoiceLabel` ("Voice"), which already exists. `AIVoiceChip.name` and `isAI` are no longer drawn here. They feed the dock instead (section 4).
- A side benefit: the capsule's width no longer changes mid-play when the reading voice switches (Curtis to Ava on an unmade sentence), so the title "Listen" stops shifting.
- Large Content Viewer: `Label("Voice", systemImage: "person.wave.2")`.

## 4. Dock: the voice line

### Layout (Large, 390 pt)

```
dock (camBg, 1 pt camLine on top)
  padding top 12
  [finished slot]          as built (Now say it in your own voice. + Record); the pause note no longer lives here
  voice line               horizontal padding 20, bottom padding 2
    one row:   Spacer  |  Name · kind (trailing)
  button row               48, as built
  scrubber                 44, as built
  home area                34
```

- **Note (revised):** `ListenPausedNote.text(for:)` moves out of the dock altogether and becomes the floating pill (`design/listen-voice-picker/spec.md` section 7).
- **Voice:** `Text(name)` in `themeFont(.footnoteStrong)` 13 SemiBold camText, then `Text(" · iPhone voice")` or `Text(" · AI voice")` in `themeFont(.footnote)` 13 Medium camText2. The separator is U+00B7 with plain spaces. The text is one `Text` concatenation so it baselines and wraps as one run, with `lineLimit(1)`.
- **Line height** 17 at Large. The 2 pt bottom padding plus the row's centred 44 targets put about 17 pt of air between this line and the speed label. Measured in the mockups, that reads as one group without touching.
- **Which name:** the voice reading the sentence at the playhead, which is exactly what `AIVoiceChip.state(...)` with `reading(_:line:)` already computes (record 0167). An AI voice counts while its line plays or is being made; otherwise it is the iPhone voice (`model.readingVoice?.name ?? model.voice.basic`).
- **When it changes** (at a sentence boundary, or when a scrub lands): a 0.2 s opacity crossfade (`.contentTransition(.opacity)`), none with Reduce Motion. No VoiceOver announcement, because it would talk over the audio.

### Heights (measured)

```
                         record 0165    with the voice line (revised: same with or without a pause)
390, Large               138            157   (+19)
390, Large, paused       163 (slot)     157   (the pill floats above, outside the dock)
375 SE, Large            104 (no home)  123
390, xxLarge cap         150            173
```

The voice line is always present, so the dock is 19 pt taller at rest. A system pause used to add a 25 pt slot; now it adds nothing to the dock. See open question 1.

### The fit rule (revised)

With the note gone, the line is `Name · kind` alone, `lineLimit(1)`, trailing. Measured (needed / available pt, from the build log):

```
                          375 Large   390 Large   375 xxLarge
Sebastian · AI voice      120/335     120/350     157/335      one row everywhere
```

Keep one fallback for widths we do not mock up (Display Zoom 320, bigger Dynamic Type inside the xxLarge cap on a narrow phone): `ViewThatFits { full; nameOnly }`, so the kind drops before the name truncates. VoiceOver still reads the kind.

## 5. States

```
Pro / trial, AI audio not made      toolbar ◔ 232 | Voice     dock  Ava · iPhone voice      (+ voice bar "Hear this script in Curtis's voice")
Pro / trial, AI audio reading       toolbar ◔ 232 | Voice     dock  Curtis · AI voice
Pro, partly made                    the dock switches per sentence: Curtis · AI voice on made ones, Ava · iPhone voice on the rest
Line being made (playback waits)    Curtis · AI voice (as reading() does today)
Free / on hold                      toolbar Voice             dock  Ava · iPhone voice
Pro ended, old AI audio plays       toolbar Voice             dock  Curtis · AI voice       (the audio still plays, so the line says so)
Paused by the system                the floating pill above the dock (listen-voice-picker spec 7); the voice line is unchanged
Finished                            finished slot above, voice line unchanged
Scrubbing                           the line follows the sentence under the thumb, crossfading
```

## 6. VoiceOver and Large Content Viewer

```
Toolbar credits   as built: "Credits", value "232 of 300 left", hint "Shows when they refill."
Toolbar Voice     Button "Voice", hint "Choose who reads your script."  No value (the name moved to the dock).
Pause pill        not in the dock any more: see listen-voice-picker spec 7 (announced once when it appears)
Dock voice        static text, one element, label "Voice: Curtis, AI voice"
                  = "Voice: " + AIVoiceCopy.chipVoiceValue(chip)   (.accessibilityElement(children: .ignore))
```

Order in the dock: voice, replay, previous, play, next, speed, scrubber. The pill comes before the dock, after the list.

The line stops growing at xxLarge (section 7), so add `.accessibilityShowsLargeContentViewer { Text("Curtis · AI voice") }` on the voice text. A long press at AX sizes should show it big. This needs checking on the device, because the viewer is mostly used on controls.

## 7. Dynamic Type

- The voice line is inside the dock's `.dynamicTypeSize(...DynamicTypeSize.xxLarge)` group, together with the row and the scrubber. At xxLarge and above: 17 pt text, line height 21, padding unchanged. Mockup: `05-ax5.png` and the xxLarge column on the board.
- **Change from record 0165:** the pause note used to grow to AX1 in the slot. It is now the floating pill, which stops at xxLarge like the dock and wraps rather than truncating (listen-voice-picker spec 7).

## 8. What changes in code (build round, not now)

- `AIVoiceChipView`: the name button shows `AIVoiceCopy.chipVoiceLabel` and drops `.accessibilityValue`.
- `ListenDock`: `slot` loses the pause note (the finished prompt stays). A new `voiceLine` view (the voice alone, the ViewThatFits fallback above) goes before `row`, inside the xxLarge cap. The pause note becomes the floating pill in `ListenView`'s bottom inset (listen-voice-picker spec 9). The dock needs the `AIVoiceChip` (or its `name` and `isAI`), which `ListenView+AIVoice` already builds.
- `SayfieCore`: add a `voiceLineLabel(_ chip:) -> String` ("Voice: Curtis, AI voice") next to `chipVoiceValue` and unit test it there, so no UI test is needed for the words.

## 9. Open questions

1. **The dock is 19 pt taller at rest** (138 to 157 at Large), because the voice line is always shown. That is the price of the founder's choice. The alternative would be to show it only while playing or when it changes, but that makes it flicker and hides it exactly when someone pauses to check. I recommend accepting the 19 pt.
2. ~~"Paused: the headphones went away." always stacks~~ Resolved by the pill (revised 2026-12-17): the longest note is 257 pt wide in the pill, one line even on the SE (343 available).
3. **iPhone voice names with brackets.** Some iOS voices are named like "Grandpa (English (US))", or carry a quality suffix on some iOS versions. I recommend showing the name up to the first " (", because the kind already says "iPhone voice". Engineering should confirm what `AVSpeechSynthesisVoice.name` returns on iOS 18 and 27.
4. **320 pt width (iPhone SE with Display Zoom):** the record 0165 button row already overlaps Next and the "0.75x" speed label there (the board build logged `OVERLAP 3/4`). That is not caused by this change, but it should go on the dock's list.
5. **Toolbar VoiceOver value:** I dropped "Curtis, AI voice" from the Voice button, because the dock now says it. Keep it if VoiceOver users testing it want it on the toolbar too.
