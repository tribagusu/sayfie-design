UI spec for the AI voice in Listen: the final screens, components, tokens, states, motion and accessibility, built on the approved UX ([[flows]], [[ia]], [[copy]], [[open-questions]]).

# Listen AI voice - UI spec

Status: approved by the founder on 2026-12-16, with two last changes (smaller, thinner star; final consent wording), both in this spec and the PNGs.
Sources: [[flows]], [[ia]], [[copy]], [[open-questions]], the founder's decisions in `eng/decisions.md` (2026-12-16 grill), [[brand]], `design/theme/spec.md`, `design/listen-dark/spec.md`, `sayfie-app/Sayfie/Listen/ListenDock.swift` (read only).

Tool: HTML/CSS mockups rendered to PNG with headless Chrome at 2x (393 x 852 pt), not Pencil or pen.dev, per the founder's 2026-11-23 call ("html saja").

## 1. Files

- `exports/*.png` - every screen and board (below).
- `src/lib.mjs` - every component as a function, with its geometry. It is the source of truth for any number this spec leaves out.
- `src/screens.mjs` - the screens and boards. `src/build.mjs` renders them: `node design/listen-ai-voice/ui/src/build.mjs [id-prefix]`. The build reports text that overflows its box (`CUT`) and a voice bar that comes within 28 pt of the spoken sentence (`COVER`). The last run reported neither.
- `src/symbols.swift` - renders the SF Symbols from the system, so every name below is proven to exist on this Mac (macOS 27 SDK).

### Screens

```
01-listen-made-playing          Pro, fully made, Zadie plays from the phone
02-listen-not-made-trial        Trial, no AI audio yet: B-none in the floating bar
03-listen-free-own-script       Free, own script: B-free, closable for good
04-confirm-make                 C-make: voice, ring, consent, Make AI voice
05-making-progress              B-making while playing, the chip counts down
06-listen-edited                Edited plays its old audio (whole sentence), New, B-edited
06b-listen-edited-new-playing   The New sentence read by the iPhone voice
07-listen-credits-out           N-credits-out with Not made marks
08-voice-sheet-ai-pro           AI tab, Pro: Favorites, recommended (no label), preview playing
09-voice-sheet-ai-uk-male       Filtered to United Kingdom + Male
10-accent-menu                  The accent menu: flag, country, count
11-confirm-new-voice            C-voice over the sheet (Alistair)
12-voice-sheet-ai-free          AI tab, Free: the Pro band, previews only
13-voice-sheet-iphone           iPhone tab: the built picker, unchanged
14-voice-sheet-filter-empty     V-empty: Scotland + Male
15-credits-popover              P-popover from the chip's ring
16-listen-ax5                   AX5 Listen with the voice bar
17-voice-sheet-ax5              AX5 voice sheet
20-board-voice-bar-states       Every B- and N- state of the voice bar
21-board-confirm-variants       C-regenerate, C-rest, C-short, C-zero, the consent line
22-board-chip-marks-rows        VoiceChip states, sentence marks, voice row columns
23-board-ring-placement         Where the ring lives: chosen vs wireframe vs pill
```

## 2. Tokens

All from the built theme (`design/theme/spec.md`, the app is always dark). Nothing new except one tint.

```
black        #000000                 Listen page
camBg        #1A1A1A                 sheets, dock
camText      #FFFFFF                 titles, current sentence
camText2     white 79%               details, other sentences, gender
camText3     white 45%               dashed mark rules only, never words
camControl   white 18%               secondary buttons, rows, chip
  on black   = #2E2E2E               chip, voice bar face
  on camBg   = #434343               rows, filters inside sheets
camLine      white 16%               hairlines, bar edge, ring track
accent       #F0B449                 (Increase Contrast #FFC766)
accentInk    #2E2008                 text on accent
mint         #43A213                 B-ready check only
editTint     accent 20% (NEW)        Edited sentence while it plays
```

- Radius 8 on every face 24 pt tall or more (record 0063); the word face keeps radius 4; the chip is a capsule (radius 16) like iOS toolbar items.
- One saffron primary per screen. On Listen it is the play disc, so every button inside the voice bar is a **small secondary** (camControl face, white text). The confirmation sheet's primary is saffron because the play disc is under the scrim.
- Type: Bricolage Grotesque for titles (headline 20 on sheets), Plus Jakarta Sans for the rest (reading 22, subheadline 15 SemiBold, footnote 13 Medium, footnoteStrong 13 SemiBold, caption 12). Dynamic Type follows the built `UIS` map in `lib.mjs`.

## 3. Components

### 3.1 VoiceChip (toolbar, trailing) - where the credits ring lives

The wireframe put a loose ring, a number and a voice name in the toolbar, which pushed "Listen" off centre and read as three separate things. The chip groups them in one capsule:

```
[ (ring 20) 232 | Zadie ]     height 32, capsule, face #2E2E2E
  padding 7 left, 12 right; ring stroke 3.5; gap 6 to the number
  number: subheadlineBold white, tabular figures
  divider: 1 x 16 camLine, 10 pt each side
  name: subheadline accent
```

- **Two targets in one capsule:** the ring and number open the credits popover (P-popover); the name opens the voice sheet. Each half is at least 44 pt tall (the capsule sits in the 44 pt nav row; extend the hit area to the full row height).
- **Ring:** saffron arc = credits left out of the plan's total (300 Pro, 50 trial); track camLine. No warning colour when low: the number says it (board 22).
- **States:** Pro and trial show ring + number + name (also when Pro reads with an iPhone voice, decision 4). Free, or Pro ended: the name alone, no ring. 0 credits: empty track, "0".
- **Back button** shortens to "Back" on Listen, as iOS does when the title row is tight; the "Listen" title stays centred.
- **Dynamic Type:** the chip keeps its Large size at every text size, like iOS bar buttons, and supports the Large Content Viewer on a long press (screen 16).
- It replaces today's `person.wave.2` toolbar button.

Why the toolbar and not the floating bar: the toolbar is always on screen and costs no reading height; the floating bar comes and goes (it is gone on a fully made script, screen 01), so it cannot hold something that must always show. The alternative (a pill floating above the dock) is on board 23: it covers reading text on every scroll and would fight the voice bar for the same spot.

### 3.2 Credits popover (screen 15)

- iOS popover from the ring half, arrow on the ring, width 274, radius 13, face #2C2C2E.
- Ring 36 (stroke 5), then P-popover's two lines: "232 of 300 credits left this month." (subheadlineBold) / "Refills 12 January." (footnote camText2), a hairline, then "1 credit = 100 letters of your script. Replays and previews are free." (footnote camText2).
- Trial: "{left} of 50 credits left in your trial." and no refill line.

### 3.3 Floating voice bar

The voice bar floats separately from the dock (founder decision 1).

```
left/right 12 from the screen edges, width 369
bottom = dock top - 10
face #2E2E2E, 1 pt camLine edge, radius 8, shadow 0 6 20 black 60%
padding 12 top/bottom, 14 sides
layout: glyph 18 (accent) | title (subheadline white) / detail (footnote camText2) | close xmark (44 target, notices only)
button: small secondary (height 30, padding 12, footnoteStrong), under the text, aligned with it
making: title + "9 of 24" (tabular) on one row, a 4 pt progress bar (accent on camLine), Cancel on the right
```

- **Never covers the spoken sentence.** The reading list's bottom content inset = bar height + 10 + 28, so the end of the script can scroll above the bar. Auto-follow keeps the spoken sentence's top at 30% of the visible area above the bar (at AX sizes, the spoken word's line, because one sentence can be taller than the screen).
- **Scroll edge:** the list fades to black over the 28 pt above the bar and stays black behind it, so text never peeks around the bar's corners (screen 07).
- **Dock unchanged:** the built dock (156 tall at Large, 228 at AX5) keeps its paused note and finished block in its own slot; the voice bar never goes inside the dock.
- **States** (board 20), copy keys from [[copy]] section 2. Glyphs:

```
B-none, B-partial, B-pro-ended, B-free, B-making   waveform
B-edited                                           pencil
B-zero, N-credits-out*, N-ceiling                  clock
B-offline, B-waiting                               wifi.slash
B-on-hold                                          creditcard
B-ready                                            checkmark.circle.fill (mint)
N-failed, N-unavailable, N-unverified              exclamationmark.circle
N-retired                                          person.crop.circle.badge.questionmark
```

- Notices (N-) and B-free carry the close button. B-free closed once never comes back (stored per install). B-ready shows for 3 s, then leaves.
- Only one bar at a time; the priority order is the one in [[flows]].

### 3.4 Sentence marks (board 22, screens 06, 06b, 07)

Edited and New differ by **line style, glyph and word**, not only colour (decision 7):

```
Edited     3 pt SOLID accent rule at x 8 (left of the text), pencil + "Edited" in accent (captionStrong 12)
New        3 pt DASHED camText3 rule, plus + "New" in camText2
Not made   3 pt DASHED camText3 rule, minus.circle + "Not made" in camText2
```

- The label sits above the sentence, 4 pt gap; the rule spans label and sentence.
- **Edited while playing:** it plays the old AI audio, whose word timings no longer match, so there is no word face. The whole sentence gets the editTint face (accent 20%, radius 4, 3 pt bleed) with a 2 pt accent underline at 55%, text white. It is clearly calmer than the full saffron word face but still reads as "this is playing".
- **New and Not made while playing:** the iPhone voice reads them with word timings, so they use the normal saffron word face.
- Marks clear when the sentence is made again (Regenerate or Make the rest).

### 3.5 Voice sheet (screens 08 to 14, 17)

Large sheet (top at y 64, radius 8, camBg). Pinned top: SheetBar ("Voice", Done in accent), then the segmented tabs **AI voices | iPhone voices** (height 34). The rest scrolls.

AI tab, top to bottom:

1. **Credits line:** ring 24 + "232 of 300 credits left this month." (footnoteStrong white) + " Refills 12 January." (footnote camText2). Trial and unknown use V-credits-trial and V-credits-unknown.
2. **Filters:** the accent menu button (height 32, #434343, flag + country or "All accents", `chevron.up.chevron.down`) on the left; the gender segmented control (All, Female, Male; width 186) on the right.
3. **Favorites** (section header) when there is at least one.
4. **Recommended voices, with no label** (Avery, Curtis, Josh, Simon, Timothy, Zadie, Zoe), 20 pt below Favorites.
5. One group per accent, headed by flag + country name, in the order of the accent menu.
6. Footer V-footer.

**Voice row** (decision 2), a 5-column grid so columns line up row to row:

```
disc 44 | name (flex) | gender 60 | flag 28 | star 44     column gap 8, padding left 6, min height 56
```

- **Disc:** 36 circle on camControl with play.fill; playing = accent disc with stop.fill and a 2 pt progress ring (42) around it.
- **Name:** subheadline white. The selected voice shows an accent `checkmark` (15, semibold) right after the name, inside the name column, so the other columns never move.
- **Gender:** footnote camText2, "Female" or "Male".
- **Flag:** emoji flag at 19 pt. Scotland uses the subdivision flag; its fallback (a device without the glyph) is the plain text "Scotland" in caption.
- **Star:** star (camText2) or star.fill (accent), 17 pt, weight regular (the size of a normal iOS list row symbol), centred in a 44 x 44 tap target. At AX sizes 22 pt regular.
- **Retired voice:** "No longer available" under the name (captionMedium camText2).
- Rows sit in groups on #434343, radius 8, hairlines inset 58.

**Accent menu** (screen 10): a standard SwiftUI `Menu`. Items: "All accents", then flag + country + count: United States (101), United Kingdom (31), Australia (13), India (10), Singapore (7), Philippines (6), Nigeria (5), Ireland (2), Scotland (1). United Kingdom and Scotland are separate entries (decision 3). The menu button gets a 1.5 pt accent outline while open.

**Empty filter** (screen 14): flag 34, V-empty line, "Show all from Scotland" secondary button that clears the gender filter.

**Free** (screen 12): V-free-band at the top (#434343 card, radius 8: title subheadline, body footnote, full-width primary "Try 1 month free" or "Get Pro"). No credits line. Previews and stars work; no checkmark, because tapping a row only previews.

**iPhone tab** (screen 13): the built picker, moved under the tab without changes.

### 3.6 Confirmation sheet (screens 04, 11, board 21)

Fitted sheet from the bottom over a 55% black scrim, camBg, radius 8 at the top. Padding 20 top, 16 sides.

```
title            headline 20 (Bricolage), e.g. "Make the AI voice"
voice row        #434343, min 56: disc 44 | name + gender + flag 18 (same order as the sheet rows) | "Change" (accent, only C-make and C-rest)
credits          ring 52 (stroke 7) | "Uses 14 credits." (subheadlineBold) / "36 left after this." (footnote)
legend           white dot "This uses", saffron dot "Left after" (captionMedium)
extra line       C-voice, C-regenerate, C-rest or C-short text (footnote camText2)
hairline
consent line     see 3.7
primary          full width, 44, saffron: "Make AI voice" / "Make with Alistair" / "Regenerate" / "Make the rest"
Cancel           full width, 44, secondary
```

- The ring shows the effect of the tap: saffron = left after, white = what this uses, track = already used this month (decision 6).
- **C-short** (decision 8): "This script needs 14 credits. You have 8." The ring shows what is left, no legend, and the extra line says Sayfie makes what fits and the rest reads with the iPhone voice until the refill date. The primary stays "Make AI voice".
- **C-zero:** a system alert ("No credits left" / "They refill on 12 January." / OK). Nothing is sent, so no consent line.
- **The primary button is the consent** (decision 6). No checkbox, no second step.

### 3.7 Consent line

```
"Your script is sent to our server." + " " + "Privacy Policy"
footnote camText2; the link footnoteStrong accent, underlined (1 pt, offset 2)
```

- **Final wording** (the founder's decision, 2026-12-16). Build it from two strings in the string catalog: `consent.body` = "Your script is sent to our server." and `consent.link` = "Privacy Policy". A later wording change only edits `consent.body`; the layout wraps to any length.
- Build it as one `Text` with a Markdown or `AttributedString` link, so VoiceOver reads the sentence and then offers the link ("Privacy Policy, link"). The link opens the privacy policy in an in-app Safari view.

## 4. Motion

Keep it short; everything respects Reduce Motion.

- **Voice bar in/out:** slides up 12 pt and fades in over 0.25 s (ease out); leaves with a 0.2 s fade and 8 pt slide down. Reduce Motion: fade only. A change of state inside a visible bar crossfades the content (0.2 s) and animates its height; the reading list's bottom inset animates with it.
- **B-ready:** holds 3 s, then leaves as above.
- **Making progress:** the progress bar width animates linearly between updates (0.3 s). The chip's ring and number count down as each sentence's credits are spent (ring 0.3 s ease out; the number changes without a roll).
- **Preview disc:** the progress ring runs linearly with the preview's playback; stop returns to the play disc at once.
- **Edited tint and word face:** appear and move without animation, as the built word face does, so they never lag the audio.
- **Sheets, menu, popover, alert:** system presentations.

## 5. Accessibility

- **Targets:** every control is 44 x 44 pt or more. The small secondary buttons in the voice bar are 30 pt tall visually; extend their hit area to 44 with `contentShape` and padding. The chip's two halves each get the full 44 pt nav row height.
- **VoiceOver** (strings from [[copy]]):
  - Chip ring half: label "Credits", value "{left} of {total} left", hint "Shows when they refill." Name half: "Voice, Zadie", hint "Changes the voice."
  - Voice row: one element, "Zadie, Female, United States", plus ", Selected" and ", Favorite" when true; custom actions "Play preview" and "Add to Favorites" / "Remove from Favorites". The disc and star are not separate stops.
  - Sentence marks: the sentence is read with its mark first ("Edited.", "New.", "Not made.") and the VoiceOver lines in copy.md S-edited, S-new, S-not-made.
  - Voice bar: a container; title and detail read as one; the button and close are separate stops. A new notice is announced with `AccessibilityNotification.Announcement`.
  - Making progress: "Making Zadie's voice, 9 of 24 sentences", updated as a value, not announced on every sentence.
- **Dynamic Type** (screens 16, 17):
  - The reading text scales fully (built behaviour).
  - The voice bar's text grows only to AX1. At AX sizes it stacks (glyph, title, detail) and its button goes full width.
  - Pinned sheet controls (tabs, filters, credits line) grow only to AX1. The filters stack: the accent menu full width, then the gender control full width.
  - At AX sizes the voice rows stack: disc, then the name with the check, then flag and gender under it; the star stays at the right.
  - The VoiceChip keeps Large and supports the Large Content Viewer.
- **Contrast:** text is camText or camText2 only; camText3 is used for the dashed rules, never for words. Under Increase Contrast, accent becomes #FFC766 and the editTint goes to 28%.
- **Not colour alone:** Edited and New differ by solid vs dashed rule, glyph and word.

## 6. SF Symbols

All rendered from the system by `src/symbols.swift`, so the names exist:

```
chevron.backward (semibold)       back
backward.end, forward.end         dock (built)
play.fill, pause.fill             dock, preview disc
stop.fill                         preview disc playing
arrow.counterclockwise            Replay sentence (built)
waveform                          voice bar
pencil (semibold)                 Edited mark, B-edited
plus (semibold)                   New mark
minus.circle (semibold)           Not made mark
clock                             B-zero, N-credits-out*, N-ceiling
wifi.slash                        B-offline, B-waiting
creditcard                        B-on-hold
checkmark.circle.fill             B-ready
exclamationmark.circle            N-failed, N-unavailable, N-unverified
person.crop.circle.badge.questionmark   N-retired
xmark                             notice close
star, star.fill (regular)         favorite
checkmark (semibold)              selected voice, iPhone tab, menu
chevron.up.chevron.down           accent menu button
chevron.right, arrow.down.circle  iPhone tab "How to get Ava and Tom" (built)
```

`person.wave.2` leaves the Listen toolbar (the chip replaces it).

## 7. Where this differs from the wireframes

- The credits ring is inside one VoiceChip with the voice name (wireframe: three loose items).
- The voice bar floats 10 pt above the dock with its own shadow (wireframe: attached to the dock).
- The Edited sentence plays with a 20% tint and an underline, not the full saffron fill (wireframe 05).
- Voice rows are a fixed column grid with the check inside the name column (wireframe: check in its own column).
- Recommended voices have no section label; Favorites sit above them.
- The voice bar's buttons are secondary, not saffron, to keep one saffron per screen.

## 8. Open items

Settled on 2026-12-16 by the founder: the consent wording ("our server" only), the VoiceChip in the toolbar for the ring, and the secondary button in the voice bar.

1. **Recommended voices:** the seven from `voices.ts` are all US voices. A mix of accents (one UK, one AU) would make the top of the list feel less US-only; the product owner should pick.
2. **Scotland flag:** the subdivision emoji renders on iOS, but if a device lacks it the fallback is the plain word. Worth checking on the XR (iOS 18).
3. **Increase Contrast and motion values** (sections 4 and 5) are proposals; tune them on the device.
