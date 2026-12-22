The voice sheet revised: a fixed strip naming the selected voice, "Favorites" then "All voices" A to Z, a Select button on every row, flag and gender under the name; plus the system's pause note as a pill floating above Listen's dock. Handoff spec for `VoicePickerSheet`, `AIVoiceTab`, `AIVoiceRow`, `AIVoiceCatalog` and `ListenView` (design phase 2026-12-17).

# Voice sheet: Select, the strip, Favorites and All voices

Source: the founder's requests of 2026-12-17 with Gilfoyle's calls on the open points. Related: [[listen-voice-name spec]] (`design/listen-voice-name/spec.md`, the toolbar "Voice" and the dock's voice line, revised the same day for the pill), [[listen-ai-voice ui spec]] (`design/listen-ai-voice/ui/spec.md` 3.5, the sheet as first designed), record 0163 (the AI tab), record 0164 (the change confirmation).

HTML/CSS mockups rendered to PNG at 3x with headless Chrome (pen.dev is no longer used). Nothing in `repo/` was changed. Every number marked "measured" comes from the build log, not an estimate.

## 1. Files

```
design/listen-voice-picker/
  spec.md                           this file
  exports/01-ai-top.png             390 x 844  AI tab at the top: strip, credits, filters, Favorites (Avery, Curtis, Zadie, Zoe), the start of All voices; Curtis Selected
  exports/01-ai-top-se.png          375 x 667  the same on the iPhone SE
  exports/02-ai-scrolled.png        390 x 844  scrolled into All voices: bar, tabs and strip stay; Curtis Selected here too; Cordelia's preview plays
  exports/02-ai-scrolled-se.png     375 x 667  the same on the SE
  exports/03-iphone.png             390 x 844  iPhone tab: the same strip ("Ava · iPhone voice"), play disc, Select on the right
  exports/03-iphone-se.png          375 x 667  the same on the SE
  exports/04-free.png               390 x 844  Free: the Pro band scrolls with the list, every button reads Select, nothing Selected
  exports/04-free-se.png            375 x 667  the same on the SE
  exports/05-just-selected.png      390 x 844  right after Select on Celeste: her button is saffron "Selected", the strip says Celeste
  exports/06-change-confirm.png     390 x 844  Select on Alistair while the script has Curtis audio: the existing cost confirmation
  exports/07-ax5.png                390 x 844  AX5: strip and pinned controls capped at AX1; Select under the flag and gender line
  exports/10-paused-call.png        390 x 844  Listen paused by a call: the pill above the dock
  exports/11-paused-se-long.png     375 x 667  SE, the longest note: one line, the dock does not grow
  exports/12-paused-with-bar.png    390 x 844  the pill 8 pt above the voice bar
  exports/13-paused-se-with-bar.png 375 x 667  SE with the voice bar and the longest note: the tightest case
  exports/14-paused-ax5.png         390 x 844  AX5: the pill stops at xxLarge with the dock
  exports/20-board.png              old row vs new row, anatomy, Select states, fit at 320/375/390, the strip, the note before/after
  src/                              build.mjs, screens.mjs, sheet.mjs (new), dock.mjs (+ pill), lib.mjs, style.css, voices.json (the 176 catalog voices, A to Z)
```

Rebuild with `node design/listen-voice-picker/src/build.mjs [prefix ...]`. The log prints `ROW available/needed` (name column), `TOUCH` if a star and a Select target overlap, `PIN` (pinned top height / sheet height), `PILL width/available x height`, `CUR` (current sentence bottom / visible list height) and `COVER-pill` / `COVER-voicebar` if the current sentence touches either.

Also revised: `design/listen-voice-name/spec.md` (sections 1, 2, 4 to 9) and its exports `03b`, `04`, `04b`, `05`, `06-board`, rebuilt with the pill.

## 2. Key decisions

1. **Two sections, A to Z:** "Favorites", then "All voices". The unlabelled recommended group and the country groups are gone. The accent and gender filters filter both. A favorite shows in both sections; the selected voice shows "Selected" in both.
2. **Default favorites:** Avery, Curtis, Zadie, Zoe, seeded once. Un-starring them sticks.
3. **Select, not row tap.** Each row ends with a Select button. The row body is inert; the disc plays the preview; the star toggles the favorite. The selected voice's button is saffron and reads "Selected".
4. **Fixed strip** under the tabs: `Name · kind`, the dock's voice-line style. It never scrolls, and changes the moment Select lands.
5. **The credits line and Free's band scroll** with the list (Gilfoyle's call; I agree, see 4.2 for why).
6. **Flag, then gender** on one small line under the name.
7. **iPhone tab uses the same pattern** (play disc + Select). Open question 1 for the founder; recommended yes.
8. **The pause note is a pill above the dock**, inside the list's bottom inset, so it can never sit on the sentence being read.

## 3. Tokens

All from the built theme; nothing new.

```
camBg        #1A1A1A                sheet face, strip face
camText      #FFFFFF                names, strip name, pill text, Select label
camText2     white 79%              gender, strip " · kind", section headers, footers
camControl   white 18%              Select face (normal); on #434343 rows it composites to about #5E5E5E
  on camBg   #434343                row groups
  on black   #2E2E2E                pill face (same as the voice bar)
camLine      white 16%              hairlines, strip's bottom edge, pill edge
accent       #F0B449                Select face when selected, filled star, playing disc
accentDark   #D0913A                Selected, pressed
accentInk    #2E2008                "Selected" label
radius 8 on faces; pill radius = height / 2
Type         Plus Jakarta Sans: subheadline 15 SemiBold (names), captionMedium 12 (gender), footnoteStrong 13 (Select, strip name, headers), footnote 13 Medium (strip kind)
```

## 4. The sheet

### 4.1 Layout (390 x 844, Large)

```
large sheet (top 64; SE top 30), camBg, radius 8
PINNED (does not scroll)                                       measured: 133 pt at Large, 157 at AX5
  SheetBar "Voice" + Done                       44, top padding 6
  4
  tabs  AI voices | iPhone voices               34, inset 16
  strip                                          37: 8 above, then 10 | 17 line | 10, text inset 30, 1 pt camLine under
SCROLLS (each tab its own ScrollView, as built)
  AI tab:   credits line (Pro, trial) or Free band  ->  filters  ->  [retired row]  ->  "Favorites" + group  ->  "All voices" + group  ->  footer
  iPhone:   group of Female, Male  ->  footer  ->  "How to get ..." link row (as built)
```

On the SE the pinned top is 133 of a 637 pt sheet (21%), which leaves about 7 rows visible below it (02-ai-scrolled-se).

### 4.2 Why the credits line scrolls (Gilfoyle asked for a view)

I agree it should scroll. Pinning it would add 38 pt (Pro) or about 150 pt (Free band) to a pinned top that is already 133 pt, so on the SE the list would get less than two thirds of the sheet. The credits are a fact you read once on opening, and the toolbar ring already carries them on Listen. What you need while scrolling is "who is selected", and the strip gives that in 37 pt.

### 4.3 The strip

- Text: `Text(name)` footnoteStrong 13 SemiBold camText + `Text(" · AI voice")` or `Text(" · iPhone voice")` footnote 13 Medium camText2, one concatenated `Text`, U+00B7 with plain spaces. No icon, as in the dock.
- Leading, inset 30 pt from the screen (lines up with the section headers), 10 pt above and below, a 1 pt camLine at its bottom as the pinned area's edge.
- **What it names (rule):** the tab's own choice.
  - AI tab, Pro and trial: the chosen AI voice (`ai.voice`), including a retired one. "Curtis · AI voice".
  - AI tab, Free and on hold: nothing is selected there, so it names the voice that reads: the iPhone voice. "Ava · iPhone voice".
  - iPhone tab: the chosen iPhone voice by its spoken name (the natural voice if installed, else the basic one, as the dock does). "Ava · iPhone voice".
  - The single-picker sheet (no AI at all): the same strip, iPhone voice.
- Changes at once when Select lands (or when the confirmation is confirmed), with a 0.2 s opacity crossfade; none with Reduce Motion.
- Not a control: no touch target, no pressed state.

### 4.4 Sections

- **Favorites:** the favorites that pass the filters, A to Z. Hidden when none pass.
- **All voices:** every catalog voice that passes the filters, A to Z, favorites and the selected one included.
- Headers: footnoteStrong 13 camText2, padding 20 14 8 14, `.isHeader`.
- **Empty filter:** when All voices is empty, the existing empty state (flag 34, line, "Show all from ..." button) replaces both sections.
- **Retired voice:** `AIVoiceRetiredRow` unchanged, above Favorites. It keeps its check (it has no Select: it cannot be selected again, only left).
- Footer unchanged: "Previews play from your phone and use no credits."

### 4.5 The AI row

```
Large (min height 56, padding 6 left, 8 right; group #434343, hairline inset 58)
disc 44 | 8 | name / flag + gender (flex) | 4 | star 44 | 2 | Select (77 x 44 touch, 30 face)
```

- **Disc:** as built (36 face, play.fill; playing = saffron with stop.fill and the 2 pt progress ring).
- **Name:** subheadline 15 SemiBold camText, `lineLimit(1)`. No check after the name any more; "Selected" says it.
- **Flag + gender:** one line under the name, 2 pt below: the flag emoji at 13 pt, 6 pt gap, gender in captionMedium 12 camText2 ("🇺🇸  Male"). Scotland keeps its fallback (the word "Scotland" in caption) where the subdivision flag is missing.
- **Star:** as built, 17 pt regular in a 44 x 44 target.
- **Fit (measured):** the name column is 165 pt at 390, 150 at 375 and 95 at 320 (Display Zoom). The longest name, "Seraphine", needs 73 pt. It fits everywhere with room to spare, so no truncation rule is needed beyond `lineLimit(1)`. Star and Select targets do not overlap (no TOUCH in the log); they sit 2 pt apart.

### 4.6 The Select button

`EditButtonStyle` size `.small` (face 30 tall, radius 8, side padding 10, footnoteStrong 13, touch 44 tall). Its width is the width of "Selected" (measured 77 pt), so the column never moves when the label changes: in SwiftUI, a `ZStack` of `Text("Selected").hidden()` and the shown label.

```
state              face          label             label colour
normal             camControl    Select            camText
pressed            camControl    Select            camText, whole button opacity 0.7 (EditButtonStyle.pressedOpacity)
selected           accent        Selected          accentInk
selected, pressed  accentDark    Selected          accentInk
disabled           (not used in this sheet; would be EditButtonStyle.disabledOpacity 0.45)
```

What a tap does (`AIVoiceCatalog.tap`):

```
Pro / trial, the script has no AI audio, or its audio is this voice   -> choose: Selected at once, strip changes
Pro / trial, the script has another voice's audio                    -> change: AIVoiceConfirmSheet (record 0164) opens;
                                                                         the button stays "Select" until "Make with ..." is tapped
Free, on hold                                                        -> getPro: the same Get Pro door as the band's button; nothing is selected
Selected already                                                     -> nothing
```

Selecting does not play a preview and does not dismiss the sheet (except "Make with ..." in the confirmation, which dismisses as built). Select stops a playing preview.

### 4.7 The iPhone tab

```
disc 44 | 8 | "Female" + quality badge / "Ava, American English" (flex) | 8 | Select       min height 62, hairline inset 58
```

- Disc: plays the short sample (`VoiceSampler.speak`), with the same playing look as the AI disc. Select: `model.setVoice`. The row body is inert, as on the AI tab.
- The subtitle may wrap to two lines ("Aaron reads until you download Tom.").
- Footer: for Pro and trial (an AI tab exists) "The iPhone voice reads any sentence that has no AI audio yet." It replaces "Choosing a voice plays a short sample.", which is no longer true. Free: no footer.
- The "How to get ..." link row stays as built.

### 4.8 Accessibility sizes (07-ax5)

- The pinned top (tabs, strip) stops at AX1, as the sheet's pinned controls already do; the strip wraps instead of truncating (measured 49 pt tall at AX5).
- Row at AX sizes: disc top left, then the name (wraps), the flag + gender line, and the Select button under them, leading with the name; the star stays top right. Select's label stops at AX1 (23 pt) and its face grows to about 44 pt with padding 8 16.
- iPhone rows: Select moves under the subtitle the same way.

## 5. VoiceOver and Voice Control

```
Strip            one element (.accessibilityElement(children: .ignore)), label "Selected voice: Curtis, AI voice", static text
Disc             as built: "Play preview of Curtis" / "Stop preview of Curtis"
Name + meta      hidden (the Select button carries them)
Star             as built: "Favorite", value On/Off
Select           Button, label "Select Curtis", value "American accent, male" (+ ", favorite"), trait .isSelected when selected
                 hint: Pro "Reads your script with this voice."  change "Asks before using credits."  Free "AI voices come with Pro."
                 accessibilityInputLabels ["Select Curtis", "Curtis"] so Voice Control works on a "Selected" button too
iPhone row       disc "Play sample of the female voice"; Select label "Select Female", value "Ava, American English, Enhanced"
```

Order per row: disc, Select, star (three stops, the same count as today). Order in the pinned top: Done, tabs, strip. When Select lands, focus stays on the button; VoiceOver reads its new "selected" state, so no announcement is needed.

## 6. Dynamic Type summary

- Rows grow fully (names, meta), as today. Select label capped at AX1.
- Pinned controls and the strip capped at AX1.
- The pill is capped at xxLarge with the dock (section 7).

## 7. The paused pill (Listen)

```
pill       capsule, min height 32 (40 at xxLarge), padding 6 14, radius = height / 2
face       camControl on black (#2E2E2E), 1 pt camLine edge, shadow 0 6 20 black 60% (the voice bar's)
text       ListenPausedNote.text(for:), 13 SemiBold camText (17 at the xxLarge cap), centred, wraps, no line limit
place      centred, 10 pt above the dock's top edge; 8 pt above the voice bar when one shows; max width = screen - 32
```

- **Measured:** "Paused: a call came in." 168 pt; "Paused: the headphones went away." 257 pt, one line on the SE (343 available). At the xxLarge cap 327 x 40 pt, still one line at 390.
- **When:** shown while `model.state == .paused(reason)` and `ListenPausedNote.text(for: reason)` is not nil (a call, the headphones). Gone the moment playback resumes (Play, or Replay, Previous, Next if they start playback). A pause by the reader never shows it. Appears and leaves with a 0.2 s opacity plus a 6 pt rise; opacity only with Reduce Motion.
- **Why it never covers the sentence being read:** it is not an overlay. It goes into the list's bottom `safeAreaInset`, the same inset the voice bar uses (the 28 pt fade, then the pill, then the voice bar if any, on black). So the list's visible area ends above it, and the follow anchor (30% of the visible area, `ListenReading.followAnchor`) is computed inside that area. If the reader had scrolled the current sentence near the bottom by hand, then when the pill appears the view scrolls the current sentence back to the follow anchor if its frame now ends below the visible area. Measured current-sentence bottom / visible list height: 243/519 (390), 210/410 (SE), 245/407 (390 with bar), 212/298 (SE with bar, the tightest). No COVER in any frame.
- **The dock does not change:** the voice line is always one line now (listen-voice-name spec 4), dock 157 pt at 390, 123 on the SE.
- **Accessibility:** static text, not a button, `allowsHitTesting(false)`. When it appears, post `AccessibilityNotification.Announcement` with its text once, because the audio stopped for a reason the reader did not cause. Order: after the list, before the voice bar and the dock.

## 8. Screens and what they prove

```
01 / 01-se     top of the AI tab, Pro, Curtis selected in Favorites and in All voices
02 / 02-se     scrolled: the pinned top holds; Selected repeats in All voices; a preview plays
03 / 03-se     iPhone tab with the strip and Select
04 / 04-se     Free: band scrolls, all Select, preview plays, strip names the iPhone voice
05             immediate selection: strip and button change together
06             change with existing audio: the confirmation first
07             AX5
10 to 14       the pill: 390, SE long, with bar, SE with bar, AX5
20             board
```

## 9. What changes in code (the build round, not now)

- `SayfieCore/AIVoiceCatalog`:
  - `sections(accent:gender:favorites:)` returns at most two: `.favorites` (A to Z) and a new `.all` (A to Z). Remove `Kind.recommended`, `Kind.accent` and `recommended`. Sort with `localizedStandardCompare` so a later non-ASCII name sorts as people expect.
  - Add `defaultFavorites = ["Avery", "Curtis", "Zadie", "Zoe"]`.
  - `AIVoiceRowTap.preview` becomes `.getPro` (Free and on hold now open Get Pro instead of previewing).
  - These are shared with Android through fixtures: run `Scripts/fixtures.sh`, commit the fixtures with the change and name it in the pull request.
- `SayfieCore/AIVoiceSheetCopy`: `rowLabel` becomes the Select button's value; add `selectLabel(name)` ("Select Curtis"), `selectHint(tap)`, `stripLabel(name, isAI)` ("Selected voice: Curtis, AI voice"), the iPhone footer line. Unit test the words there, not through the screen.
- `Settings.listenAIVoiceFavorites`: default `AIVoiceCatalog.defaultFavorites` when the key is absent (`?? defaultFavorites` instead of `?? []`). A stored empty list stays empty, so un-starring all four sticks.
- `AIVoiceRow`: new layout (section 4.5); the row body stops being a `Button`; `onTap` becomes `onSelect`; a new `SelectButton` view (or `EditButtonStyle(.secondary/.primary, size: .small)` with the hidden widest label) shared with the iPhone rows. Identifiers: keep `aiVoiceRow.<name>` on the Select button, `aiVoiceStar.<name>` unchanged, so UI flows need only the tap target renamed.
- `AIVoiceTab`: `header(.all)` reads "All voices"; drop the country headers.
- `VoicePickerSheet`: the strip goes in the pinned `VStack` after `tabs` (and after the bar in `single`); iPhone rows get a disc and Select; the footer copy changes.
- `ListenDock` / `ListenView`: the pause note leaves `ListenDock.slot` and goes into `aiVoiceBarInset` (rename it, for example `bottomInset`), above the voice bar.
- Tests: the section order and the filters are package tests; one UI flow (the existing AI voice choice flow) changes its tap from the row to Select. The pill and the strip are checked with simulator screenshots, not new UI tests.

## 10. Open questions

1. **iPhone tab with Select (Gilfoyle's call, for the founder):** recommended yes. One way to choose across the sheet; the cost is that choosing a Female/Male voice no longer plays a sample by itself, the disc does. Mockups 03 and 03-se.
2. **What the strip names on the iPhone tab for Pro.** I made it the tab's own choice ("Ava · iPhone voice"), because the founder wants Select to change the strip at once on both tabs. The risk: a Pro reader may think Ava now replaces Curtis. The footer line "The iPhone voice reads any sentence that has no AI audio yet." is there to stop that. The alternative is a strip that always names the script's main voice (Curtis on both tabs), which is truer but does not react to Select on the iPhone tab. Recommend: keep the tab's own choice; check it in the first walk on the phone.
3. **On hold:** Select opens Get Pro, the same as Free, because `canChoose` treats them alike today. A reader whose Pro is on hold already pays, so "Update payment" (the voice bar's door) fits better. Recommend: route on-hold to the payment URL; it is a one-line change in `AIVoiceTab.tap`.
4. **Filters stay in the scroll.** Deep in 176 voices, filtering means scrolling back up (or tapping the status bar). Pinning them would add 44 pt to the pinned top (177 pt, 28% of the SE sheet). Recommend: leave them scrolling, as the founder did not ask, and watch for it.
5. **Pill and the finished prompt:** if the system pauses at the very last sentence, the dock's finished slot ("Now say it in your own voice.") and the pill could both show. That is rare and they do not touch (the pill is outside the dock), so no special case is planned.
