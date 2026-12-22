Listen keeps every AI voice made for a script, moves the voice name into a chip above the dock that opens a menu of ready voices, adds Gender and Age dropdowns and a "Made" badge to the voice sheet, and drops the notice band.

# Listen: ready voices (design spec)

Source: the founder's XR walk on 2026-12-18. Builds on [[listen-voice-picker/spec]] and [[listen-voice-name/spec]].

The mockups are static HTML/CSS rendered to PNG at 3x with headless Chrome. Pen was not used, per the standing decision of 2026-11-23. Every size in this file is in points and was measured in the rendered page.

## Files

- `exports/01-chip.png` and `exports/01-chip-se.png`: the chip alone above the dock.
- `exports/02-chip-pill.png` and `-se`: the chip with the pause pill.
- `exports/03-chip-bar.png` and `-se`: the chip with the voice bar ("Zadie read 12 of 30 sentences").
- `exports/04-chip-pill-bar.png` and `-se`: the chip, the bar and the pill. This is the tightest layout.
- `exports/05-ax5-chip-pill.png` and `exports/05b-ax5-chip-pill-bar.png`: AX5, with the chip and pill capped at xxLarge.
- `exports/06-menu.png` and `-se`: the open menu on Pro, with two AI voices made and Zadie checked.
- `exports/07-menu-iphone-chosen.png`: the same menu after Ava (an iPhone voice) was picked.
- `exports/08-menu-free.png`: a Free user, or a script with no AI audio. The menu has no AI section.
- `exports/09-banner-before.png` and `exports/09-banner-after.png`: Listen with the notice band, then without it.
- `exports/10-sheet-made.png` and `-se`: the AI tab with three dropdowns and "Made" badges.
- `exports/11-sheet-age-menu.png`: the Age dropdown open.
- `exports/12-sheet-filtered.png` and `-se`: filtered by United Kingdom, Male and Middle-aged. On the SE the row wraps.
- `exports/13-sheet-empty.png`: the empty result (Australia + Elderly).
- `exports/14-sheet-new-voice.png`: the confirmation for a voice not yet made, with the new copy.
- `exports/15-sheet-ax5.png`: the AI tab at AX5.
- `exports/20-board.png`: the comparison board, with before/after, anatomy, states, menu variants, system menu vs popover, filters, badge and banner.
- `src/`: the generator. Rebuild with `node src/build.mjs [id-prefix]`. The symbols come from `swift src/symbols.swift`.

## Key decisions (the founder can change each one)

1. **Every made voice stays.** Audio for a script is kept per voice, and switching to a voice that has audio costs nothing and asks nothing.
2. **The chip shows the selected voice**, not the voice reading at the playhead. This reverses record 0167's playhead naming for this control. A partly made voice is already visible through the "Not made" marks and the voice bar. This is open question 1.
3. **The chip sits above the dock, trailing**, 12 from the screen edge, which is the same edge as the voice bar. Its face sits 8 above the dock's top edge.
4. **The chip is always the piece nearest the dock**, so it never moves. The voice bar stacks above it, then the pause pill, then the 28 fade.
5. **The dock loses its voice line** and goes back to 138 (Large, 390) and 104 (SE), as in record 0165.
6. **The menu is the system SwiftUI `Menu`** with `.menuOrder(.fixed)`. The custom popover was drawn on the board and not picked (reasons below).
7. **Menu groups:** "AI voices for this script" first, then "iPhone voices", then "More voices…". A checkmark marks the current voice.
8. **The voice sheet's AI tab gets three dropdowns**: accent, gender and age. The gender segmented control goes.
9. **A "Made" badge** (mint) follows the name of every AI voice with audio for this script, partial or complete.
10. **The confirmation for a new voice** no longer says the old audio is deleted.
11. **The notice band goes.** The first-visit voice guide and the iPhone tab's "How to get Ava" link stay.
12. **The toolbar keeps "Voice"**, which opens the sheet as today.

## Tokens

Every token already exists in `Theme.swift`. Nothing new is added.

```
camBg        #1A1A1A
camText      #FFFFFF
camText2     white 79%
camControl   white 18%  (#2E2E2E over black, #434343 over camBg)
camLine      white 16%
accent       #F0B449
accentInk    #2E2008
mint         #43A213
radius       8
```

Type (Plus Jakarta Sans):

```
footnoteStrong   13 / 600
footnote         13 / 500
captionStrong    12 / 600
subheadline      15 / 600
```

## The chip

### Anatomy

- **Face:** a capsule 32 tall (40 at the xxLarge cap), padding 0 12, gap 6. The fill is camControl over black (#2E2E2E), with a 1 pt camLine stroke inside and the pause pill's shadow (black 60%, radius 10, y 6).
- **Text:** `VoiceNameText` as built: the name in footnoteStrong camText, then " · AI voice" or " · iPhone voice" in footnote camText2. It uses `lineLimit(1)`, and the existing `ViewThatFits` drops the kind before the name truncates.
- **Chevron:** `chevron.up.chevron.down`, 11 semibold, camText2. This is the speed menu's glyph (13 at the cap).
- **Touch target:** the face grows 6 above and 6 below to 44 with `contentShape`. It is never wider than the screen minus 24.
- **Measured widths:** "Zadie · AI voice" is 133 x 32, "Ava · iPhone voice" 152 x 32, "Samantha · iPhone voice" 192 x 32. At AX5 "Zadie · AI voice" is 163 x 40.
- **Placement:** trailing, with 12 to the screen edge. The chip's chevron ends 4 left of the speed menu's chevron. Exact alignment was tried, and the 12 edge shared with the voice bar reads cleaner.
- **Dynamic Type:** capped at `.xxLarge`, like the dock and the pill.

### States

- **Default:** as above.
- **Pressed, or menu open:** opacity 0.7. The system Menu does this.
- **AI voice:** "Zadie · AI voice", whether the audio is complete or partial.
- **iPhone voice:** "Ava · iPhone voice". The name is the voice that actually reads, so on a phone with no natural voice it is "Samantha".
- **Disabled:** never. While a sentence is being made, the chip still opens the menu, and picking a voice cancels the make the way the sheet does today.

### Where it sits (the bottom inset)

All of the floating pieces live in the reading list's bottom `safeAreaInset`, on black, in this order from the dock up:

1. The chip, with its face 8 above the dock.
2. `AIVoiceBarView`, when it shows, with its bottom 8 above the chip face. Its horizontal padding stays 12.
3. `ListenPausePill`, when it shows, 8 above the topmost piece below it.
4. The 28 fade, above the topmost piece.

Measured reading-list heights, at Large 390 x 844 and SE 375 x 667:

```
state               390   SE    current sentence bottom / list
chip                540   431   249/540   217/431
chip + pill         500   391   273/500   240/391
chip + bar          411   302   246/411   214/302
chip + pill + bar   371   262   234/371   202/262
AX5 chip + pill     472    -    216/472
AX5 chip+pill+bar   233    -    144/233
before (band+line)  589    -    (dock 157, band on top)
```

The current sentence clears every floating piece in every state, with nothing covered. The worst case is the SE with all three pieces, where 262 still holds three lines of the current sentence.

### Motion

- When the voice changes, the chip's text crossfades over 0.2 s and the width animates with the default spring.
- When the bar or pill appears or disappears, it slides with opacity, as the pill does today.
- **Reduce Motion:** opacity only, over 0.2 s, with no slide and no width animation.

### VoiceOver

- **Label:** "Voice"
- **Value:** "Zadie, AI voice" (or "Ava, iPhone voice")
- **Hint:** "Shows the voices ready for this script."
- **Traits:** button. The system Menu adds the menu behaviour.

## The menu

### Content and order

`.menuOrder(.fixed)` keeps this order from the top, so "More voices…" sits nearest the chip.

1. **Section "AI voices for this script"**: every AI voice with at least one sentence made for this script, sorted A to Z.
   - Title: the voice name.
   - Subtitle, only when the voice is partial: "12 of 30 sentences". A complete voice has no subtitle.
   - The section is left out when no AI voice has audio for this script, including on Free.
2. **Section "iPhone voices"**: always two rows, Female and Male.
   - Title: the name that actually reads on this phone ("Ava", or "Samantha" when Ava is not downloaded).
   - Subtitle: "Female · Enhanced", "Male · Basic". The quality comes from `VoiceInventory` (Basic, Enhanced or Premium).
3. **"More voices…"**, with the `person.wave.2` icon, in its own section.

The current voice gets the system checkmark. There is exactly one check in the menu.

Measured on a 390 screen: 250 wide, 347 tall with two AI voices and 202 tall with none. It opens above the chip.

### Behaviour

- **Tap the chip:** the menu opens.
- **Pick an AI voice:** it becomes the selected voice at once, with no confirmation and no credit cost. Sentences that are not made yet read with the iPhone voice, and the voice bar offers "Make the rest" as today.
- **Pick an iPhone voice:** that voice reads every sentence. The AI voice is turned off for this script, and its audio is kept. See open question 3.
- **Pick the current voice:** nothing happens.
- **"More voices…":** opens the existing voice sheet on the tab of the current voice's kind.
- **Playback:** if a sentence is playing when the voice changes, it stops and the same sentence restarts in the new voice, the way the sheet's Select does today.

### VoiceOver

- Each row reads its title, then its subtitle ("Zadie, 12 of 30 sentences").
- The checked row adds "selected". The system Menu does this.
- The section headers read as headers.

### Why the system Menu

It gives VoiceOver, Voice Control, Dynamic Type, Reduce Transparency, haptics, outside-tap dismissal, and the same look as the speed menu one row down, all for free.

The cost is that it cannot show flags or a saffron check, and the subtitle is plain grey. The custom popover on the board could show those, but it needs its own focus handling, dismissal, sizing at AX sizes and a popover adaptation on iPhone. It would also look like a second design language next to the speed menu.

## The voice sheet

### AI tab filters

- **Layout:** three dropdown buttons, leading-aligned, 8 apart, in the place of today's accent menu and gender segmented control: accent, then gender, then age.
- **Each button:** 32 tall, padding 0 10 0 12, gap 6, camControl over camBg (#434343), radius 8, subheadline camText, and the `chevron.up.chevron.down` 11 camText2. The 44 touch target comes from the row's padding. Each one is a SwiftUI `Menu`.
- **Unfiltered labels:** "All accents", "All genders", "All ages". The default is All for each.
- **Filtered labels:** the value, such as "United Kingdom" with its flag, "Male" or "Middle-aged".
- **Menu items, with counts across the whole catalog:**
  - Accent, as today: "United Kingdom (31)".
  - Gender: "All genders", "Female (81)", "Male (95)".
  - Age: "All ages", "Young (44)", "Middle-aged (125)", "Elderly (7)".
- **Fit:** use `ViewThatFits`. On one line when they fit (318 of 358 at 390). Otherwise the accent goes on its own line and gender and age go on the next (on the SE with "United Kingdom", 368 needed of 343). At accessibility sizes all three stack, one per line.

### Empty result

Some combinations have no voices. Every empty combination includes an accent, for example Australia + Elderly.

- **Line:** "No {age} {gender} voices from {Country} yet."
  - Only the active filters are named. For example: "No elderly voices from Australia yet." or "No young male voices from India yet."
  - With no accent filter the list is never empty, so the line has no "from" form in practice. The code still handles it: "No elderly voices yet."
- **Button:** "Show all from {Country}". It clears gender and age and keeps the accent. Without an accent filter it reads "Show all voices" and clears everything.
- **Layout:** the flag 34, the line in subheadline camText2, centred, then the small secondary button.

### "Made" badge

- **Shape:** 18 tall, padding 0 6, radius 4, mint face, captionStrong in camBg ink, the text "Made". This is the quality badge's shape.
- **Place:** after the name, 6 apart, in the same row. The name truncates before the badge does.
- **AX sizes:** the badge grows with its text (min height 18, padding 2 8), capped at AX1 like Select.
- **When:** the voice has at least one sentence made for this script, partial or complete. The sheet shows no count, because the menu and the voice bar show it.
- **VoiceOver:** the row's value adds "made for this script".

### Select rule

`AIVoiceCatalog.tap` gains one case. A voice with audio for this script now **chooses** (switches at once, with no confirmation and no credits), even when it is not the selected voice. Only a voice with no audio goes to the confirmation. The getPro and updatePayment cases are unchanged.

### Confirmation copy

The `.voice(old, new)` extra line changes.

- **Before:** "{Old}'s audio is deleted once {New}'s first sentence is made."
- **After:** "Audio you made before stays, so switching back is free."

The rest of the confirmation is unchanged (exports/14).

## The notice band

- **Before (09-banner-before):** a camControl band under the toolbar reading "Samantha reads until you download a natural voice." with "How to get a natural voice".
- **After (09-banner-after):** gone. The chip says who reads, and the sheet's iPhone tab keeps the "How to get Ava" link. The reading list gains the band's height.

In code, remove the `voiceNotice` view from `ListenView`. `ListenModel.notice` and `VoiceGuideCopy.notice` can go when nothing else reads them. `takeFirstVisitGuide` and the first-visit `VoiceGuideSheet` stay.

## What changes in code

- **`ListenDock`:** remove `voiceLine`. The dock goes back to 138 / 104.
- **New `ListenVoiceChip`:** a `Menu` whose label is the chip face around `VoiceNameText`, placed as the bottom item of the list's bottom `safeAreaInset` in `ListenView+AIVoice.bottomInset`. Stack `AIVoiceBarView` and `ListenPausePill` above it, with 8 between each.
- **Storage:** keep made audio per script and per voice, and stop deleting the old voice's audio when a new voice is made. Each voice needs a made-sentence count for the menu caption and the badge.
- **Selection:** stored per script (see open question 2). Picking an iPhone voice in the menu turns the AI voice off for this script, and the audio stays.
- **`AIVoiceTab`:** replace the gender `SegmentedChoice` with a gender `Menu`, and add an age `Menu`. Add `age` to the catalog entries (Young, Middle-aged, Elderly, from `voice-test/spike-2026-12-16/voices.md`). Update `AIVoiceCopy.emptyFilter` to take the age.
- **`AIVoiceRow`:** add the Made badge.
- **`AIVoiceCatalog.tap`:** add the choose-when-made rule.
- **`AIVoiceCopy`:** change the confirm extra line.
- **`ListenView`:** remove the notice band.
- **Tests:** the package gets the tap rule, the menu's item list (sections, order, captions, check), the empty-filter copy for each combination, and the filter counts.

## Open questions for the founder

1. **Chip as selection or playhead?** The design shows the selected voice. Record 0167 named the voice at the playhead.
2. **Is the selection stored per script?** `settings.listenAIVoice` is global today. The design assumes per script, because the menu says "for this script".
3. **After an iPhone voice is picked**, should the voice bar stop offering "Make the rest"? The design assumes yes, until an AI voice is picked again.
4. **Should Select on a new voice skip the confirmation entirely**, now that nothing is deleted? The design keeps it, because it still spends credits.
5. **"All" or "All genders" / "All ages"?** The design uses the long form to match "All accents".
6. **Show the age on each row** ("Female · Young")? Not drawn, because the row is already full at SE and AX sizes.
7. **Add a "Made for this script" section** at the top of the AI tab? Not drawn, because the badge and the menu cover it.
8. **Menu subtitles:** check on a device that iOS 18 and iOS 27 render the subtitle under the title in a `Menu` row, as drawn.
9. **Copy:** the existing filter copy says "from United States" without "the". The design keeps it, and it could become "from the United States".
10. **List height:** the list now loses about 49 compared with today's dock with the voice line (138 + 40 + 28 against 157), but it gains the band's height when the band shows.
