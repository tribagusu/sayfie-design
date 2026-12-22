UX design for the Parts tab (REV-12, REV-13, record 0051 point 10): the user goal, the flows from the take page to Create Take 6.1 and through Record again, wireframes, edge cases, final copy, and answers to the brief's three questions.

# Parts tab - UX

Written by the ux-designer on 2026-10-15 from [[brief]] (`design/parts-tab/brief.md`). Related: [[split-take spec]] (`design/split-take/spec.md`), [[split-take-review spec]] (`design/split-take-review/spec.md`), [[split-take-pencil spec]] (`design/split-take-pencil/spec.md`), [[brand]] (`marketing/brand/brand.md`), [[product]] (`notes/product.md`), [[context]] (`notes/context.md`). The ui-designer's [[spec]] and `exports/` in this folder turn this into screens.

Read for this design, nothing changed: `docs/SAYFIE.md` REV-2, REV-12, REV-13, SS-4, SS-16, SS-17, STO-3, STO-8 to STO-10; record 0051 (rounds 2 to 5); `sayfie-app` `TakeView.swift`, `TakeView+Sheets.swift`, `PlayerCard.swift`, `TakePart.swift`, `ScriptStore+Draft.swift`, `ScriptStore+SplitTake.swift`, `RevisionJoin.swift`, `PartChanges.swift`, `StorageLedger.swift`, `TakeLabel.swift`, `SplitTakeCopy.swift`, `SplitTakeView.swift`, `SplitTakeControls.swift`, `SplitTakeGuidance.swift`, `SplitTakeSheets.swift`, `SentenceEditorSheet.swift`, `SplitTakeModel*.swift`, `RecordingSettingsSheet.swift`; the prototype's `ReviewView.swift` parts code and its `SplitTakeView.swift` one-part mode.

The brief's twelve decisions are followed. Where I add something the brief does not say, it is under "Design decisions added"; where I would do it differently, it is under "Disagreements", and the wireframes still show the brief's version.

---

## 1. The user goal

**Job:** "My video is almost right. Let me fix the one or two bits I don't like, without recording everything again, and without losing the video I already have."

Dimas joined a 7-sentence Split take into Take 6 on Monday. On Thursday he watches it and winces at sentence 3. He also wants sentence 5 gone and one more line at the end. He is a B1 English speaker, nervous on camera, holding the phone in one hand.

What he needs from the page, in order of importance:

1. **Safety.** Take 6 never changes. Every change is visible and can be undone. He is told before anything he recorded is thrown away.
2. **Recognition over recall.** He finds the part by its words (he wrote them), not by a number or a timecode.
3. **Watch before committing.** He sees the new version play as it would be, before Sayfie makes a file.
4. **One clear finish.** One button makes the new take, and its name (Take 6.1) says what it will be.

What he does not need: a timeline editor, trimming per part, thumbnails to find a part, or any choice he did not ask for.

### Principles for this page

- The card always shows what the user last picked: a part, or all parts.
- A change is one tap and is written at once (except in Move mode, which writes at Done). Nothing asks "are you sure?" unless a recording would be deleted.
- Numbers ("Part 3") are where a part is **now**. Something that is no longer in the list (a removed part) is named by its words, because the numbers have shifted.
- Words are plain and short: verbs on buttons, nouns on marks.

---

## 2. The page and its states

```
Take page
 |- family chips (only when the number has 2 or more takes)
 |- player card
 |- Take | Parts   (only when the take has parts)
 |   |- Take tab: as built today (+ one line when the parts have changes)
 |   '- Parts tab
 |       |- header: changes and Undo all, or a hint
 |       |- part rows, removed lines between them
 |       '- bottom bar: Create Take N.M and one line under it
 '- More menu: Remove parts, Delete take (as built)

Modes of the Parts tab: browse (default) | Move mode | creating (overlay)
Out of the page: the Edit part sheet, the Create sheet, the one-part camera
```

| Page state | Chips | Take, Parts | Card shows | Bottom bar |
|---|---|---|---|---|
| Full take, or parts removed | if family | hidden | the take | none (Take tab content only) |
| Parts, no changes | if family | Parts selected | Part 1 | Create disabled, hint line (see Disagreements 2) |
| Parts with changes, all recorded | if family | Parts | All parts | Create enabled, "Take 6 stays as it is." |
| Parts with changes, a part not recorded | if family | Parts | All parts except it | Create disabled, "Record part 7 to create it." |
| Move mode | disabled | Take disabled | folded away | Create disabled |
| Creating | covered | covered | covered | covered by the joining overlay |
| Just created (until the page is left) | new take selected, "New" | Parts | the new take, all parts | Create disabled |

---

## 3. Layout on the XR (414 x 896 pt)

**Design decision added: on the Parts tab the card is pinned and compact.** A portrait take fills a 382 x 490 pt card today (`PlayerCardShape.tallest` 0.78). Under it, only one part row would show above the bottom bar, and tapping part 6 would play it in a card scrolled out of sight. So on the Parts tab:

- The chips, the card and the Take | Parts control stay put. The header and the rows scroll under them.
- The card is **about 280 pt tall** (the ui-designer settles the number; the rule is "at least two and a half rows of a two-line part show above the bottom bar"). The video is letterboxed inside the card's black, as the card does today for a landscape take.
- The card animates between its Take tab height and its Parts tab height when the tab changes (no animation with Reduce Motion).
- The Create bar is pinned at the bottom, in thumb reach, at every text size.
- At accessibility text sizes (AX1 and up) nothing is pinned except the Create bar: the page scrolls as one, and tapping a row scrolls the card into view before it plays (section 9).

Approximate vertical plan with a family (without one, everything moves up 52 pt):

| y (pt) | What |
|---|---|
| 0 to 88 | status bar, navigation bar ("< Takes", "Take 6", More) |
| 96 to 140 | family chips, 44 tall, scroll sideways |
| 148 to 428 | card, compact |
| 440 to 484 | Take \| Parts, 44 tall |
| 492 to 772 | header and rows (scroll) |
| 772 to 862 | Create button (50) and its line |
| 862 to 896 | home indicator |

---

## 4. Wireframes

Drawn at 414 pt wide. `( )` is a round button, `[ ]` a button or control, `(...)` the row's menu button, `>>` marks the row playing in the card. The ui-designer's exports 01 to 12 match these numbers.

### W1. Take tab, with a family (brief export 01)

```
+------------------------------------------------+
| < Takes             Take 6               (...) |
+------------------------------------------------+
| [ Take 6 ]  ( Take 6.1 )                       |  chips: selected is filled
| +--------------------------------------------+ |
| |                                       [<>] | |  full screen
| |                                            | |
| |                 ( > )                      | |  card as built (0.78)
| |                                            | |
| | 0:00                                       | |
| +--------------------------------------------+ |
| [        Take        |        Parts        ]   |  Take selected
|                                                |
| Take 6                                    (*)  |
| 0:42 · 38 MB · 1080p                           |
| Stored only on this iPhone. Saving to Photos   |
| keeps a copy.                                  |
| 5 changes in Parts, not in a video yet     >   |  only while a draft has changes
| [ Save to Photos ]  [ Share ]                  |
| [ Trim ]                                       |
| Exports at 720p ...                            |
+------------------------------------------------+
```

The "changes in Parts" line is a borderless button that switches to the Parts tab (design decision added: a user who comes back days later must see that unfinished changes exist).

### W2. Parts tab, no changes, part 1 selected (brief export 02)

```
+------------------------------------------------+
| < Takes             Take 6               (...) |
+------------------------------------------------+
| +--------------------------------------------+ |
| | [= All parts]                         [<>] | |  compact card, pinned
| |                 ( > )                      | |
| | Part 1 · 0:00                              | |  readout: source and time
| +--------------------------------------------+ |
| [        Take        |        Parts        ]   |
| ---------------------------------------------- |  rows scroll from here
| Tap a part to watch it.                        |  header, no changes
| +--------------------------------------------+ |
| |>> Part 1 · 0:05                      (...) | |  selected: tinted
| | Hi, I'm Dimas, and today I want to talk    | |
| | about cooking at home.                     | |
| +--------------------------------------------+ |
| +--------------------------------------------+ |
| | Part 2 · 0:07                        (...) | |
| | So I started cooking every day, and it     | |
| | changed how I eat.                         | |
| +--------------------------------------------+ |
|   ...                                          |
+------------------------------------------------+
| [            Create Take 6.1            ]      |  disabled
| Change a part to create Take 6.1.              |  see Disagreements 2
+------------------------------------------------+
```

### W3. Parts tab with changes (brief export 03)

Take 6 had 7 parts. In the draft: part 2 recorded again, part 3 moved up, part 4 given new words (its recording has the old ones), Take 6's part 5 removed, a new part 7 added and not recorded.

```
+------------------------------------------------+
| < Takes             Take 6               (...) |
+------------------------------------------------+
| +--------------------------------------------+ |
| |                                       [<>] | |  All parts selected,
| |                 ( > )                      | |  so no All parts button
| | All parts except 7 · 0:00                  | |
| +--------------------------------------------+ |
| [        Take        |        Parts        ]   |
| ---------------------------------------------- |
| 5 changes since Take 6            [ Undo all ] |
| +--------------------------------------------+ |
| | Part 1 · 0:05                        (...) | |
| | Hi, I'm Dimas, and today I want to talk    | |
| | about cooking at home.                     | |
| +--------------------------------------------+ |
| +--------------------------------------------+ |
| | Part 2 · 0:07                        (...) | |
| | So I started cooking every day, and it     | |
| | changed how I eat.                         | |
| | (rec) Recorded again                       | |
| +--------------------------------------------+ |
| +--------------------------------------------+ |
| | Part 3 · 0:06                        (...) | |
| | My friends laughed at first.               | |
| | (^v) Moved                                 | |
| +--------------------------------------------+ |
| +--------------------------------------------+ |
| | Part 4 · 0:08                        (...) | |
| | Then I add the onions and a little salt.   | |
| | (pencil) New words                         | |
| | +----------------------------------------+ | |
| | | (!) Your recording has the old words.  | | |  yellow mark, words too
| | | [ Record again ]   [ Keep it ]         | | |
| | +----------------------------------------+ | |
| +--------------------------------------------+ |
| + - - - - - - - - - - - - - - - - - - - - -  + |  dashed, quiet
| | Removed: "Then we roast them slo..." [Undo]| |
| + - - - - - - - - - - - - - - - - - - - - -  + |
| +--------------------------------------------+ |
| | Part 5 · 0:06                        (...) | |
| | ...                                        | |
| +--------------------------------------------+ |
| +--------------------------------------------+ |
| | Part 6 · 0:04                        (...) | |
| +--------------------------------------------+ |
| +--------------------------------------------+ |
| | Part 7 · Not recorded yet            (...) | |
| | Thanks for watching, see you next week.    | |
| | (+) Added                                  | |
| | [ (o) Record ]                             | |
| +--------------------------------------------+ |
+------------------------------------------------+
| [            Create Take 6.1            ]      |  disabled
| Record part 7 to create it.                    |
+------------------------------------------------+
```

Notes:
- Marks combine on one line and wrap: "(rec) Recorded again  (pencil) New words".
- "New words" is a **change** (the words differ from Take 6). The yellow strip is a **to-do** (the recording does not say the words). After Keep it, the strip goes and the mark "New words" stays, because the words still differ from Take 6. After Record again, the strip goes and the marks read "Recorded again, New words".
- The removed line sits where the part would go back (`PartChanges.placeBack`). It is not a part: no number, no menu, not tappable except Undo.
- The added part's row shows no length; its whole row (like its Record button) opens the camera.

### W4. A row's menu (brief export 04)

```
| | Part 4 · 0:08                        (...) | |
| | Then I add the onions...  +----------------------+
|                             | Record again   (rec) |
|                             | Edit words  (pencil) |
|                             | Move          (^v)   |
|                             |----------------------|
|                             | Undo changes  (undo) |
|                             | Back as in Take 6    |  subtitle
|                             |----------------------|
|                             | Remove      (trash)  |  destructive, red
|                             +----------------------+
```

A system `Menu` on the `(...)` button, `.menuOrder(.fixed)` so the order does not flip when the menu opens upwards near the bottom bar.

| Item | Shown when | What it does |
|---|---|---|
| Record again | the part has a recording | opens the one-part camera (flow F2) |
| Record | the part has no recording (an added part) | the same, red Record |
| Edit words | always | opens the Edit part sheet (flow F3) |
| Move | always (Move mode holds Add a part) | opens Move mode (flow F4) |
| Undo changes | the part came from Take 6 and changed | puts it back as in Take 6; asks first if a new recording would be deleted (section 6) |
| Remove | more than one part | removes it; asks first if a new recording would be deleted (section 6) |

An added part has no "Undo changes": Remove is its undo.

### W5. Move mode (brief export 05)

```
+------------------------------------------------+
| Cancel            Move parts              Done |  replaces Back and More
+------------------------------------------------+
| ( Take 6 )  ( Take 6.1 )      [disabled]       |
| [   Take (disabled)  |        Parts        ]   |
| Drag a part to move it. Tap (-) to remove it.  |
| +--------------------------------------------+ |
| | (-)  Hi, I'm Dimas, and today I want  ==  | |  words, 2 lines max
| |      to talk about cooking at home.        | |
| +--------------------------------------------+ |
| | (-)  So I started cooking every day,  ==  | |
| |      and it changed how I eat.             | |
| +--------------------------------------------+ |
| | (-)  My friends laughed at first.     ==  | |
| +--------------------------------------------+ |
|   ... (all parts, the card is folded away)     |
| (+) Add a part                                 |
+------------------------------------------------+
| [            Create Take 6.1            ]      |  disabled
| Tap Done to keep the new order.                |
+------------------------------------------------+
```

- A system `List` in edit mode: the minus at the start, the drag handle at the end. A minus tap shows the system's red confirm button on the row; that two-step is the confirmation, so Move mode never asks again.
- The last part has no minus (`deleteDisabled`).
- **The card folds away in Move mode** (design decision added): nothing plays while arranging, and the list gets the whole height (about 8 rows on the XR instead of 3), which makes a one-handed drag across the list possible without auto-scroll.
- Removed lines and marks are not shown in this mode; each row is just the part's words, numbered implicitly by its place.
- Add a part opens the Add a part sheet (the Edit part sheet with an empty field, W6); the new part appears at the end of the list, ready to drag.
- **Done** writes everything as one change (`arrange`), the card unfolds and shows All parts. Done with nothing changed writes nothing.
- **Cancel** with something changed asks "Discard your changes?" (Discard / Keep editing), as Trim does on this page. Without changes it leaves at once.

### W6. Edit part sheet (brief export 06)

```
+------------------------------------------------+
|              (page, dimmed)                    |
+------------------------------------------------+
|                    -----                       |
| Cancel           Edit part                Save |
|                 Part 4 of 7                    |
| +--------------------------------------------+ |
| | Then I add the onions and a little salt.   | |
| |                                            | |
| +--------------------------------------------+ |
|   Your recording keeps the old words until     |  only when recorded
|   you record this part again or keep it.       |  and the words differ
|   Only this part changes. Your script stays    |  always (Disagreements 3)
|   as it is.                                    |
+------------------------------------------------+
| keyboard                                       |
+------------------------------------------------+
```

- The round 12 `SentenceEditorSheet` in light, as the brief says: sized to its content on the keyboard, Return saves, Save off when empty or unchanged, pasted line breaks become spaces.
- **No join or split notes.** A part is one part whatever punctuation is typed (point 11), so the structure notes and the join warning of the camera's editor never appear here.
- Cancel or swipe down with changes: "Discard your changes?" alert (Discard / Keep editing), as round 12.
- **Add a part** uses the same sheet: title "Add a part", subtitle "Part 8 of 8", empty field, the confirm button reads **Add** (off while empty). No recording note (nothing recorded yet).

### W7. Undo all (brief export 07)

```
+------------------------------------------------+
|                 Undo all changes?              |
|  Every part goes back to how it is in Take 6.  |
|  Your 2 new recordings are deleted.            |  only when there are some
| ---------------------------------------------- |
|                   Undo all                     |  destructive (red)
| ---------------------------------------------- |
|                    Cancel                      |
+------------------------------------------------+
```

A `confirmationDialog` with its title visible, the pattern of Delete take and Remove parts on this page.

### W8. Create sheet (brief export 08)

Create is enabled (every part recorded). Part 4 still has old words.

```
+------------------------------------------------+
|                    -----                       |
| Create Take 6.1                                |  title2 bold, header
| Sayfie joins your 7 parts into a new video.    |
| Take 6 stays as it is.                         |
|                                                |
| Tight cuts                             [ on ]  |  Toggle, the camera's setting
| Cuts the quiet between parts short.            |
|                                                |
| (!) Old words                                  |  only when some
|     Part 4 goes in as you recorded it.         |
|                                                |
| [            Create Take 6.1            ]      |  borderedProminent, large
| [             Record part 4             ]      |  or "Not now" without old words
+------------------------------------------------+
```

- The camera's `SplitTakeFinishSheet` layout (medium detent, grabber), in the page's appearance.
- The **Tight cuts** toggle is bound to the same setting as the camera's settings sheet (`settings.tightCuts`). Changing it here changes it there, and the card's preview is rebuilt with it, so what plays is what gets made (open question 3).
- "Not recorded yet" never appears here: Create is disabled until every part has a recording.

### W9. Creating, then the new take (brief export 09)

```
+------------------------------------------------+      +------------------------------------------------+
|                                                |      | < Takes            Take 6.1              (...) |
|                                                |      +------------------------------------------------+
|                                                |      | ( Take 6 )  [ Take 6.1 . New ]                 |
|        Putting your video together             |      | +--------------------------------------------+ |
|  Joining 7 parts and cutting the quiet gaps    | ---> | |                 ( > )                [<>] | |
|  between them.                                 |      | | All parts · 0:00                           | |
|        [==========-------------]               |      | +--------------------------------------------+ |
|               Part 4 of 7                      |      | [        Take        |        Parts        ]   |
|                                                |      | Take 6.1 is ready. Take 6 is still here.       |
|   (page behind: dark blur, nothing tappable)   |      | +--------------------------------------------+ |
|                                                |      | | Part 1 · 0:05                        (...) | |
+------------------------------------------------+      |   ... rows, no marks                           |
                                                        +------------------------------------------------+
                                                        | [            Create Take 6.2            ]      |
                                                        | Change a part to create Take 6.2.              |
                                                        +------------------------------------------------+
```

- The camera's `JoiningOverlay` over the whole page, navigation bar included: Back, More and the edge swipe are off while it shows. It comes after 0.3 s and stays at least 0.6 s, as in the camera.
- Then the page switches in place: the chip "Take 6.1" with "New" is selected, the title is "Take 6.1", the Parts tab shows Take 6.1's parts with no marks, and the **card holds the whole new take, ready to play** (not part 1: the user just made it and wants to watch it). VoiceOver hears "Take 6.1 created. Take 6 is still here."
- "New" and the header line stay until the page is left.

### W10. One-part camera, ready (brief export 10)

```
+------------------------------------------------+
| (X)                              (mic) (gear)  |
|                  Part 4 of 7                   |  static label, no arrows
|            +------------------------------+    |
|            | Then I add the onions and a  |    |  the part's words only
|            | little salt.                 |    |
|            +------------------------------+    |
|                                                |
|               (camera preview)                 |
|                                                |  guidance slot empty
|                                                |  (no pill, no panels,
| (flip)            ( (o) )            (Listen)  |   no Finish)
|                 Record again                   |  saffron (red for Record)
+------------------------------------------------+
```

- The Split take camera in its one-part mode (point 10). Gone: the pager arrows, the dots, Finish, the pencil, the explainer pill and every guidance panel. Kept: Close, the microphone, the camera settings, the box (resizable), Flip, Listen (and its speed panel while it plays), the notice lines.
- **"Part 4 of 7" is a static label** where the pager was (design decision added): the box alone does not say which part this is. It is not a pager and does nothing on tap.

### W11. One-part camera, recording (brief export 11)

```
+------------------------------------------------+
|                 ( * 0:03 )                     |  red pill, clock
|            +------------------------------+    |
|            | Then I add the onions and a  |    |  box moves with the voice
|            | little salt.                 |    |
|            +------------------------------+    |
|                                                |
|                    [knob]                      |
| (flip, off)        ( [] )         (Listen off) |
|                     Stop                       |  saffron here (replaces);
+------------------------------------------------+  red for an added part
```

### W12. Parts tab at AX2 (brief export 12, a board)

```
+------------------------------------------------+
| < Takes          Take 6                  (...) |  bar text stays system size
| [ Take 6 ]  ( Take 6.1 )  ->  (scrolls)        |
| +--------------------------------------------+ |  card scrolls with the page
| |  ...                                       | |
| +--------------------------------------------+ |
| [      Take      |      Parts      ]           |
| 5 changes since                                |
| Take 6                                         |
| [ Undo all ]                                   |  on its own line
| +--------------------------------------------+ |
| | Part 4                               (...) | |
| | 0:08                                       | |
| | Then I add the                             | |
| | onions and a                               | |
| | little salt.                               | |
| | (pencil) New                               | |
| | words                                      | |
| | (!) Your recording                         | |
| | has the old words.                         | |
| | [ Record again ]                           | |  stacked, full width
| | [ Keep it ]                                | |
| +--------------------------------------------+ |
+------------------------------------------------+
| [ Create Take 6.1 ]                            |  pinned, wraps if needed
| Record part 7 to                               |
| create it.                                     |
+------------------------------------------------+
```

---

## 5. Flows

### F1. From Take 6 to Take 6.1 and back (the main flow)

1. **Open the take.** Takes list, tap Take 6. The page opens on the **Take** tab, as today. Because Take 6 has parts, "Take | Parts" shows under the card. If a draft with changes exists, the Take tab shows "5 changes in Parts, not in a video yet" (W1).
2. **Open Parts.** Tap Parts. The card becomes compact and pinned. With no changes the card loads **Part 1** and the header says "Tap a part to watch it." (W2). With changes it loads **All parts** and the header says "5 changes since Take 6" with Undo all (W3).
3. **Watch a part.** Tap a row. The card plays that part at once, cut as the join cuts it (`joinRange`). The row is highlighted. The readout says "Part 3". An "All parts" button appears at the card's top left.
4. **Record part 3 again** (F2), **change part 5's words** (F3), **remove part 5** (menu, Remove), **add a closing line** (F4). Each change appears at once: a mark on the row, a removed line, the header count.
5. **Watch the whole.** Tap "All parts" on the card. The card plays every recorded part in the new order, cut as the join will cut it, using the Tight cuts setting.
6. **Undo what you don't like.** Row menu, Undo changes (one part), or the dashed line's Undo (a removed part), or Undo all (everything, W7).
7. **Create.** When every part has a recording, Create Take 6.1 is enabled and says "Take 6 stays as it is." Tap it. The Create sheet (W8) says what will happen; tap Create Take 6.1.
8. **Joining.** The overlay (W9) covers the page with progress "Part 4 of 7".
9. **Take 6.1.** The page switches in place to Take 6.1 with "New" on its chip, the card holding the whole new video. Its Parts tab has no changes.
10. **Back to Take 6, or share.** Tap the "Take 6" chip: the page switches in place to Take 6, untouched, its draft gone (it became Take 6.1). Or tap Take to reach Save to Photos and Share for 6.1. Back returns to the Takes list.

Leaving the page at any step before 7 keeps the changes (the draft is stored). Coming back days later, steps 1 and 2 show them again.

### F2. Record again: the round trip into the camera

1. On the Parts tab, part 4's menu, **Record again** (or the strip's Record again, or an added part's Record, or a tap on an unrecorded row). The card pauses.
2. The one-part camera opens full screen (W10): "Part 4 of 7", the part's words in the box (its new words when it has old words), **Record again** saffron (or **Record** red for a part with no recording).
3. Optional: **Listen** plays the words in the model voice, with the speed panel. Record stops the voice first, as in the camera.
4. Tap **Record again**. The camera records as it does for a sentence: red pill and clock, the box moving with the voice, the knob (W11). The button says **Stop**, saffron (red for a new part).
5. Tap **Stop**. The clip is saved as part 4's recording in the draft (the take's own file is untouched), and the **camera closes back to the Parts tab**.
6. On the Parts tab: part 4 is selected, scrolled into view, marked "Recorded again", its old-words strip gone; the card holds the new recording, **paused and ready** (no sudden sound). VoiceOver hears "Part 4 recorded again." (or "Part 7 recorded." for an added part). The header count updates; if it was the last unrecorded part, Create becomes enabled.

Branches:

| What happens | Result |
|---|---|
| **Close** before recording | Back to the Parts tab. Nothing changes; no draft is made just by opening the camera. |
| Stop after less than 0.5 s | The camera stays. Notice: "Too short to keep. Part 4 keeps its earlier recording." (or "Too short to keep. Tap Record to try again." when it had none). The button goes back to Record again or Record. |
| The clip is stopped by the system (a call, leaving the app, low storage, heat, the take limit) | As the camera does today (SS-9): the clip so far is kept if it is long enough. **The camera stays open** with the stop notice ("... Your recording so far is kept."), the button reads Record again, and Close returns to the Parts tab with the part marked "Recorded again". Design decision added: an interrupted line is rarely the one you want, so the user should be one tap from trying again. |
| Record again on a part that is already "Recorded again" | The newest replaces the draft's recording (SS-4), with no question: the saffron button already says it replaces. Take 6's recording is still there for Undo changes. |
| The app is killed mid-recording | See edge case E6. |

### F3. Edit words

1. Row menu, **Edit words**. The Edit part sheet opens (W6) with the keyboard up and the cursor at the end.
2. Type. The recording note appears if the part has a recording and the words now differ from what was said.
3. **Save** (or Return). The sheet closes. The row shows the new words, the mark "New words", and, if it has a recording, the yellow strip with Record again and Keep it. VoiceOver hears "Part 4 changed. Its recording has the old words."
4. **Keep it** (the recording already says close enough): the strip goes, "New words" stays. **Record again**: F2.
5. Edit words back to exactly Take 6's words: the "New words" mark goes (the draft compares with Take 6); if that was the only change, the draft disappears and the header says "Tap a part to watch it."

### F4. Move, add, remove

1. Row menu, **Move**. Move mode (W5): the card folds, the bar shows Cancel and Done, the chips, the Take tab and Create are disabled.
2. Drag a handle to move a part. Tap a minus, then the row's red confirm, to remove one. Tap **Add a part**, type the words, **Add**: the part appears at the end; drag it into place.
3. **Done.** One write. The card unfolds on All parts. Moved parts show "Moved", the removed ones dashed lines, the added one "Added" and "Not recorded yet". VoiceOver hears "Parts changed."
4. The added part needs a recording before Create: tap its row or its Record (F2).

Remove outside Move mode: row menu, **Remove**. The row turns into the dashed line at once (VoiceOver: "Part 5 removed."). Undo on the line puts it back where it was, with Take 6's recording ("Part 5 is back.").

### F5. Family switch

1. The chips row lists every take of this number, in order: Take 6, Take 6.1, Take 6.2. The current one is filled.
2. Tap another chip: the page switches in place (no push, no Back added). The title, the card, the tab content and the More menu all belong to the new take. The selected tab stays if the new take has parts; otherwise the page shows its Take tab and no "Take | Parts".
3. Each take has its own draft. Switching never touches a draft.
4. Back always returns to the Takes list.

---

## 6. Rules

### What the card shows

| When | Card |
|---|---|
| Parts tab opens, with changes | All parts |
| Parts tab opens, no changes | Part 1 |
| A row is tapped | that part, playing |
| "All parts" is tapped | all recorded parts in order, playing |
| Back from the camera with a new recording | that part, paused |
| The selected part is removed, or Move mode's Done | All parts, paused |
| Undo all | Part 1, paused |
| Just created | the new take, all parts, paused |
| Take tab | the take's own video with its trim, as today |

- "All parts" skips parts with no recording and says so in the readout: "All parts except 7".
- Without changes, All parts is the take as joined (the same cuts), so it plays the take's own video file.
- Playing never records anything, and never changes the draft.
- Any action that leaves the page area (a sheet, the camera, Move mode, Create) pauses the card first.

### Part states, from the data

| State | Data (record 0051, `PartChanges`) | Mark | Strip | Row tap |
|---|---|---|---|---|
| As in the take | origin set, nothing changed | none | none | plays |
| Recorded again | `retaken` | (rec) Recorded again | none | plays |
| Moved | `moved` | (^v) Moved | none | plays |
| New words | `reworded` | (pencil) New words | none | plays |
| Old words | the clip's `recordedWords` differ from the part's words (`SentenceAlignment.sameWords` false) | adds to the marks above | yellow: "Your recording has the old words." Record again, Keep it | plays |
| Added, not recorded | origin nil, no clip | (+) Added | Record | opens the camera |
| Added, recorded | origin nil, clip | (+) Added | none | plays |
| Removed | in `removed` | dashed line, not a row | "Removed: ..." Undo | only Undo |

Colour is never the only signal: every mark has an icon and a word.

### When the page asks first

One rule: **an action that deletes a recording made on this page asks first. Everything else happens at once and can be undone.**

| Action | Asks? | Question |
|---|---|---|
| Remove a part from Take 6 that was not recorded again | No | (its line can Undo) |
| Remove a part that was recorded again here | Yes | "Remove part 2?" / "Your new recording of it is deleted. Undo on its line brings back the one from Take 6." / Remove, Cancel |
| Remove an added part with a recording | Yes | "Remove part 7?" / "Its recording is deleted. This part is not in Take 6, so it can't come back." / Remove, Cancel |
| Remove an added part with no recording | No | |
| Undo changes on a part recorded again | Yes | "Undo changes to part 2?" / "Part 2 goes back to how it is in Take 6. Your new recording of it is deleted." / Undo changes, Cancel |
| Undo changes otherwise | No | |
| Undo all | Always (brief) | W7, the second sentence only when there are new recordings |
| Record again | No | the saffron button is the warning (record 0055) |
| Move mode, minus | System two-step | the row's red confirm |
| Move mode, Cancel with changes | Yes | "Discard your changes?" / Discard, Keep editing |

All are `confirmationDialog`s with a visible title, like Delete take on this page.

---

## 7. Edge cases

### E1. One part only

- No Remove in its menu (a take keeps at least one part). Move is still there, because Move mode holds Add a part; its list has one row with no minus.
- Undo changes, Edit words and Record again work as usual.

### E2. A draft with every part removed but one

Take 6 had 7 parts; the draft keeps only its part 4.

```
| 6 changes since Take 6            [ Undo all ] |
| Removed: "Hi, I'm Dimas, and today..."  [Undo] |
| Removed: "So I started cooking every..."[Undo] |
| Removed: "My friends laughed at first." [Undo] |
| Part 1 · 0:08                          (...)   |  no Remove in its menu
| Removed: "Then we roast them slowly..." [Undo] |
| Removed: "And the best part: no..."     [Undo] |
| Removed: "Thanks for watching, see..."  [Undo] |
| [ Create Take 6.1 ]   Take 6 stays as it is.   |
```

- Each removed line stays separate and undoable on its own (the store restores one origin at a time). Lines are compact (44 pt) so six of them are about one screen.
- Create is enabled: a one-part Take 6.1 is a valid video.
- The remaining part is not "Moved" (one part is always in order).

### E3. A part added and not recorded

- W3's part 7: "Not recorded yet" instead of a length, the "Added" mark, a Record button, the whole row opening the camera.
- All parts skips it: "All parts except 7".
- Create disabled: "Record part 7 to create it." With more: "Record parts 4 and 7 to create it.", "Record parts 2, 4 and 7 to create it."
- Removing it never asks (nothing recorded).

### E4. A family of five (Take 6 to 6.4)

- Five chips, about 90 pt each: wider than the screen, so the row scrolls sideways, starting scrolled to show the selected chip. No wrapping (one predictable row).
- Create on any of them makes the next revision under the root, flat: from Take 6.3 the button says "Create Take 6.5" (record 0051 point 5, `nextRevisionName`), and the line says "Take 6.3 stays as it is."
- A deleted member leaves a gap: chips 6, 6.1, 6.3, 6.4; the button still says 6.5 (a number is never given twice).
- Deleting the root (Take 6) keeps the family together: chips 6.1 to 6.4 (point 3, the family is the number).
- "New" is on at most one chip, the take just created, until the page is left.

### E5. A failed Create

- The overlay goes, and an alert: "Couldn't create the take" / "Your changes are still here. Try again." / **Try again** (runs Create again, without the sheet), **Not now**.
- The draft and the page stay exactly as they were.
- The claimed revision is spent (record 0051 round 5): the button now reads "Create Take 6.2", and no chip for 6.1 ever appears. Accepted: explaining it would cost more words than the gap costs confusion.
- Not enough space (proposed check before the join): Create disabled with "Not enough space on this iPhone to create a take." rather than a failure after the wait.
- Leaving the app during the join: the join runs on for a few seconds; if it fails, the alert shows on return.

### E6. The page opened after the camera was killed mid-recording

- **The app was killed** (crash, force quit, the phone restarted) while part 4 was recording. At the next launch the store removes the unfinished clip (`recoverUnfinishedClips`, record 0048 decision 4). The user comes back to Take 6's Parts tab: part 4 is exactly as before (its earlier recording, or "Not recorded yet" for an added part). No message, as in the Split take camera today. They record it again.
- If the draft existed only for that recording, it is now identical to Take 6. The page must treat **a draft with 0 changes as no changes**: the header says "Tap a part to watch it.", never "0 changes", and Create is disabled (see engineering note 3).
- **The camera was stopped but the app lived** (a call, another app took the camera): F2's "stopped by the system" branch.
- The page never reopens into the camera by itself.

### E7. VoiceOver

See section 9. In short: each row is one element that reads number, length, words and state; its actions are in the rotor (so no menu hunting and no dragging); Move up and Move down are row actions, so VoiceOver users never need Move mode to reorder.

### E8. Dynamic Type at AX2

See section 9 and W12. Nothing is cut off; the card stops being pinned; buttons stack; the bottom bar wraps.

### Empty, loading and error states

| Kind | State | Shown |
|---|---|---|
| Empty | No changes | Header "Tap a part to watch it."; Create disabled with "Change a part to create Take 6.1." |
| Empty | No parts (Full take, or Remove parts done) | No "Take \| Parts"; the Take tab only. If the Parts tab was open when Remove parts ran, the page moves to Take and VoiceOver hears "Parts removed." |
| Empty | Take tab with no draft | No changes line |
| Loading | The page | The card is black until its first frame, as built; the rows show at once (they come from the store) |
| Loading | A part or All parts is being prepared | After 0.3 s, a spinner in the middle of the card; the row stays highlighted |
| Loading | The camera starting | The camera's own starting state |
| Loading | Create | The joining overlay |
| Error | A change could not be written | Alert "Couldn't save" / "Your parts are as they were. Try again." / OK. The row shows its state before the change |
| Error | A part could not play | In the card: "Sayfie couldn't play part 4." The row stays usable (Record again works) |
| Error | Create failed | E5 |
| Error | The camera failed | The camera's own states ("The camera couldn't start."); Close returns to Parts, nothing changed |

### Other edges worth naming

- **A take joined with old words** (the camera's "Join as recorded"): its own parts can show the yellow strip on the first visit, with no changes yet. That is true, and Keep it clears it. It must not count as a change.
- **The script edited after the take**: the parts keep their own words; the script is never read here (point 11). The Edit part sheet says so.
- **Delete take while a draft exists**: the existing dialog lists "its changes not joined yet" (round 4).
- **Remove parts while a draft exists**: the existing dialog names the changes; after it, no Parts tab.
- **Trim**: Take 6's trim belongs to Take 6's file. Take 6.1 starts untrimmed. No message; worth checking on the walk that nobody expects otherwise.

---

## 8. Final UX copy

Kept from the brief unless the last column gives a reason. Numbers are examples.

### Take page

| Where | Copy | Change and reason |
|---|---|---|
| Segmented control | Take, Parts | kept |
| Navigation title | Take 6 / Take 6.1 | kept (see engineering note 1) |
| Family chip | Take 6, Take 6.1 | kept |
| New marker on a chip | New | kept |
| Take tab, draft line | 5 changes in Parts, not in a video yet | new: a returning user must see the unfinished changes |
| Take tab, one change | 1 change in Parts, not in a video yet | |

### Parts tab

| Where | Copy | Change and reason |
|---|---|---|
| Header, no changes | Tap a part to watch it. | new (the prototype's line): an empty header teaches nothing |
| Header, changes | 5 changes since Take 6 / 1 change since Take 6 | kept |
| Header button | Undo all | kept |
| Header after Create | Take 6.1 is ready. Take 6 is still here. | new |
| Row top line | Part 3 · 0:07 | kept |
| Row, no recording | Part 7 · Not recorded yet | kept |
| Mark | Recorded again | **was "Retaken"**: "retake" is film jargon a B1 reader may not know; it echoes the button the user tapped |
| Mark | Moved | kept |
| Mark | New words | kept |
| Mark | Added | kept |
| Old words strip | Your recording has the old words. | kept (the prototype's and the camera's idea, SS-17) |
| Old words buttons | Record again, Keep it | kept (the camera's words) |
| Unrecorded part button | Record | kept |
| Removed line | Removed: "Then we roast them slowly..." · Undo | **was "Part 5 removed · Undo"**: after a removal the parts renumber, so "Part 5 removed" would sit next to a different, living "Part 5". The words say which one. One line, truncated |
| Card button | All parts | **was "As joined"**: "joined" reads as done in the past, but a draft is not joined yet; "All parts" says what plays |
| Card readout | Part 3 · 0:02 / All parts · 0:12 / All parts except 7 · 0:12 | new |
| Create button | Create Take 6.1 | kept |
| Under Create, enabled | Take 6 stays as it is. | kept |
| Under Create, a part not recorded | Record part 7 to create it. / Record parts 4 and 7 to create it. | kept, with the plural |
| Under Create, no changes | Change a part to create Take 6.1. | **was nothing**: see Disagreements 2 |
| Under Create, Move mode | Tap Done to keep the new order. | new: says why it is off |
| Under Create, no space | Not enough space on this iPhone to create a take. | new, if the check is built |

### Row menu

| Item | Copy | Change and reason |
|---|---|---|
| Record | Record again / Record | kept |
| Words | Edit words | **was "New words"**: every other item is a verb; "New words" stays as the mark that results |
| Move | Move | kept |
| Undo | Undo changes, subtitle "Back as in Take 6" | **was "Undo"**: alone, "Undo" can read as "undo my last action"; this says what it undoes and to what |
| Remove | Remove | kept |
| Menu button (VoiceOver) | Options for part 3 | new |

### Move mode

| Where | Copy |
|---|---|
| Title | Move parts |
| Bar | Cancel, Done |
| Hint line | Drag a part to move it. Tap (-) to remove it. (VoiceOver: "Drag a part to move it. Tap Remove to remove it.") |
| Last row | Add a part |
| Cancel with changes | Discard your changes? / Discard / Keep editing |

### Sheets

| Where | Copy | Change and reason |
|---|---|---|
| Edit part title | Edit part | kept |
| Subtitle | Part 3 of 7 | kept |
| Bar | Cancel, Save | kept |
| Field label (VoiceOver) | Part 3 | |
| Recording note | Your recording keeps the old words until you record this part again or keep it. | kept |
| Script note | Only this part changes. Your script stays as it is. | **added**: see Disagreements 3 |
| Discard | Discard your changes? / Discard / Keep editing | kept (round 12) |
| Add a part title | Add a part | |
| Subtitle | Part 8 of 8 | |
| Confirm | Add | |
| After Save (VoiceOver) | Part 4 changed. Its recording has the old words. | |
| After Add (VoiceOver) | Part 8 added. | |

### Dialogs

| Where | Copy | Change and reason |
|---|---|---|
| Undo all title | Undo all changes? | kept |
| Undo all message | Every part goes back to how it is in Take 6. | **was "Parts you recorded, moved, added or removed go back as they are in Take 6."**: shorter, and the list of four verbs is hard to parse |
| Second sentence, with new recordings | Your 2 new recordings are deleted. / Your new recording is deleted. | **added**: the one irreversible effect must be said |
| Buttons | Undo all, Cancel | kept |
| Remove, recorded again | Remove part 2? / Your new recording of it is deleted. Undo on its line brings back the one from Take 6. / Remove, Cancel | new (section 6) |
| Remove, added and recorded | Remove part 7? / Its recording is deleted. This part is not in Take 6, so it can't come back. / Remove, Cancel | new |
| Undo changes, recorded again | Undo changes to part 2? / Part 2 goes back to how it is in Take 6. Your new recording of it is deleted. / Undo changes, Cancel | new |
| Save failed | Couldn't save / Your parts are as they were. Try again. / OK | the page's alert today shows the system error text; plain words instead |

### Create

| Where | Copy | Change and reason |
|---|---|---|
| Sheet title | Create Take 6.1 | |
| Sheet body | Sayfie joins your 7 parts into a new video. Take 6 stays as it is. | |
| Toggle | Tight cuts | the camera's label |
| Toggle footnote | Cuts the quiet between parts short. | the camera's footnote, "sentences" made "parts" |
| Old words row | Old words / Part 4 goes in as you recorded it. / Parts 4 and 5 go in as you recorded them. | the camera's Finish sheet wording |
| Primary | Create Take 6.1 | |
| Secondary | Record part 4 (old words) / Not now (otherwise) | |
| Overlay title | Putting your video together | the camera's |
| Overlay body | Joining 7 parts and cutting the quiet gaps between them. | "sentences" made "parts" |
| Overlay step | Part 4 of 7 | |
| After (VoiceOver) | Take 6.1 created. Take 6 is still here. | |
| Failure | Couldn't create the take / Your changes are still here. Try again. / Try again, Not now | title kept; message and buttons added, as the camera's join failure |

### One-part camera

| Where | Copy | Change and reason |
|---|---|---|
| Label above the box | Part 4 of 7 | new (W10) |
| Main button, part with a recording | Record again (saffron) | kept |
| Main button, part without | Record (red) | kept |
| While recording | Stop | kept |
| Record again hint (VoiceOver) | Records this part again. Take 6 keeps its own recording. | |
| Record hint | Records this part. | |
| Stop hint | Saves this part and goes back to the parts. | |
| Close hint | Goes back to the parts. Nothing changes. | |
| Too short, had a recording | Too short to keep. Part 4 keeps its earlier recording. | **changed from the camera's "Too short to keep. Tap Record to try again."**: the button says Record again here, and the user's worry is whether the old one survived |
| Too short, had none | Too short to keep. Tap Record to try again. | the camera's |
| Back on the Parts tab (VoiceOver) | Part 4 recorded again. / Part 7 recorded. | |

### Other announcements (VoiceOver)

| Event | Announcement |
|---|---|
| Remove | Part 5 removed. |
| Undo on a removed line | Part 5 is back. |
| Undo changes | Part 2 is back as in Take 6. |
| Keep it | Kept. (the camera's) |
| Move mode Done | Parts changed. |
| Undo all | All changes undone. |
| Chip switch | Take 6.1. (the new title is read) |

---

## 9. Accessibility

### VoiceOver

Order: chips, card (play, All parts, full screen), Take | Parts, header (text, Undo all), rows and removed lines in list order, Create, the line under it.

| Element | Label | Hint, traits, actions |
|---|---|---|
| Chip | Take 6.1 / Take 6.1, new | button; selected trait on the current one |
| Take, Parts | system segmented | selected trait |
| Card "All parts" | All parts | "Plays every part in order." |
| Header | 5 changes since Take 6 | |
| Undo all | Undo all | "Asks before undoing." |
| Part row | "Part 4, 8 seconds. Then I add the onions and a little salt. New words. Your recording has the old words." | hint "Plays this part." (or "Opens the camera to record this part."); selected trait when in the card; custom actions: Record again, Edit words, Keep it (only with old words), Move up, Move down, Undo changes, Remove (each only when it applies) |
| Row menu button | Options for part 4 | |
| Removed line | "Removed from Take 6: Then we roast them slowly, for about twelve minutes." | |
| Its Undo | Undo, put this part back | |
| Create, disabled | Create Take 6.1 | dimmed; the line under it is read as its hint |
| Create, enabled | Create Take 6.1 | "Makes a new video. Take 6 stays as it is." |

- The row is one element: the words, marks and strip read together, the strip's buttons are the custom actions, and the visible buttons stay reachable by swiping too.
- **Move up and Move down** are row actions, each one write, announcing "Part 4 is now part 3." VoiceOver users never need drag and drop.
- After the camera closes, focus goes to the part's row; after a sheet closes, to the row it came from; after Create, to the title.

### Dynamic Type

- Rows, header, the strip, the Create line, chips and the sheets scale to AX2 (and beyond; nothing is capped except the bar items, as the system does).
- From **AX1**: the card is not pinned, the page scrolls as one, and tapping a row scrolls the card to the top before it plays (instant with Reduce Motion). The Create bar stays pinned.
- Row at AX2: the "Part 4" and "0:08" line wraps, the menu button stays at the top trailing corner, marks wrap, the strip's buttons stack full width (`ViewThatFits`, as the camera's panel does).
- Header at AX2: the count on its own lines, Undo all below it.
- The one-part camera keeps the camera's caps (the chrome and Listen are capped as built); "Part 4 of 7" gets the Large Content Viewer.

### Touch targets and contrast

- 44 x 44 pt minimum: chips, the segmented control (`.controlSize(.large)`, check it reaches 44), Undo all, the row's menu button, Undo on a removed line, the strip's buttons, Record, Add a part, the card's All parts and full screen buttons. Create is 50 tall.
- **The camera's yellow fails on a light page.** `#FFD60A` on white is about 1.4:1. On the light page the old-words icon and text need at least 3:1 (icon) and 4.5:1 (text): the brand's accent text `#8A5D12` on white is about 5.7:1, on soft saffron `#FDF0D9` about 5.1:1. The ui-designer picks; this is the constraint.
- Saffron as a fill on the light page needs ink text (`#1A1300`), never white (white on `#F0B449` is about 1.9:1).
- The dashed removed line must still be visible at 3:1 against the page (its border is a graphic that carries meaning).
- Reduce Motion: no card height animation, no list animations. Increase Contrast and Reduce Transparency: system colours and materials.

---

## 10. Answers to the brief's open questions

### Q1. Thumbnails per part: a later round, or never?

**A later round, low priority. Not never.** Words find a part better than pictures for this user: they wrote them, and parts are a few seconds of the same face. Where a picture does help is **continuity**: part 4 recorded on Thursday in a different shirt or light, next to parts from Monday. All parts already shows that, but only by watching. A small thumbnail (about 40 x 52 pt at the row's start) makes a mismatch visible at a glance. It is on-device and cheap (one frame per clip), so no privacy cost. Do it after this round's walk shows whether people notice mismatches; if they don't, drop it. Confidence: medium.

### Q2. Move as a reorder mode, or Move up / Move down in the menu: which is easier one-handed on an XR?

**Reorder mode, with the card folded away while it is on.** Move up and down costs two taps per place (open menu, choose), and the most common move is the worst case: Add a part puts the new part at the end, and getting it from 8 to 3 is ten taps with the list jumping under the thumb. A drag is one gesture, the handle sits at the right edge (the right thumb's side), and with the card folded the list has the whole screen, so the drag rarely needs auto-scroll. Two extras make it work for everyone: Move up and Move down as VoiceOver actions on each row, and the system's minus-then-confirm so a slip of the thumb does not remove a part. Confidence: medium-high. Check on the walk: a left-handed reach to the handle, and a drag from the bottom row to the top.

### Q3. Should Create ask standard or tight cuts every time, or remember the camera's last choice?

**Remember it: it is one setting, shared with the camera, shown in the Create sheet as a toggle, never asked fresh.** The decisive reason: the card's All parts preview must be cut the way the new take will be cut, or "watch it as it would join" is not true. So the choice has to exist **before** Create, and the camera's Tight cuts setting (on by default, SS-16) is already that choice. Asking in the sheet would mean the user watched one cut and gets another. Showing it as a pre-set toggle in the sheet keeps it visible and changeable at the moment it matters, at no extra tap. Confidence: high.

---

## 11. Design decisions added (not in the brief)

1. **The card is pinned and compact on the Parts tab** (section 3), and folds away in Move mode (W5), so the part you tap is the part you see.
2. **One rule for questions:** only actions that delete a recording made on this page ask first (section 6). The brief's Remove and Undo stay one tap in every other case.
3. **"Part 4 of 7" label in the one-part camera**, static, where the pager was.
4. **An interrupted clip keeps the camera open** with its notice, instead of closing back (F2): Stop closes, the system's stop does not.
5. **After Record again the card holds the new part paused**, not playing.
6. **After Create the card holds the new take**, and a header line confirms it.
7. **A line on the Take tab** when the parts have changes.
8. **Removed parts are named by their words**, not their old number.
9. **"All parts" skips unrecorded parts** and says which.
10. **Move up / Move down as VoiceOver actions** on every row.

---

## 12. Disagreements

The wireframes show the brief's version unless marked; these are what I would change, with the reason.

1. **Add a part is hidden behind "Move".** Nobody looks for "add" under "Move", and with one part, Move is the only way to add. **Alternative:** an "Add a part" button at the end of the parts list in browse mode too (a bordered button after the last row; it opens the Add a part sheet and puts the part at the end), and hide Move when there is only one part. Move mode keeps its own Add a part. Cost: one button.
2. **A disabled Create with no line under it** (no changes) gives no reason, and a disabled button with no reason is the most common "is it broken?" moment, worse for a non-native reader. **Alternative:** "Change a part to create Take 6.1." under it. W2 and W9 show this line; drop it if you disagree, the layout holds.
3. **The Edit part sheet's single note.** People will expect editing a part to edit the script, or the reverse (point 11 says neither happens). **Alternative:** a second, always-shown footnote: "Only this part changes. Your script stays as it is." W6 shows it.
4. **After Create, the Parts tab is the brief's choice; I lean to the Take tab.** Right after making 6.1, the next things are watch, Save to Photos, Share, which live on the Take tab; the Parts tab of a fresh take is an empty state. I designed the brief's version (Parts tab, the card holding the whole new take, which already covers "watch it"). If the walk shows people hunting for Share, switch to the Take tab. Low conviction.

---

## 13. Engineering notes (noticed while designing, nothing changed)

1. **The take page's title ignores the revision.** `TakeView` sets `.navigationTitle(TakeLabel.name(number: take.number))` and the summary uses the same call without `revision:`, so Take 6.1's page reads "Take 6". The Delete dialog already passes the revision. Must be fixed with the chips.
2. **The app is light only.** `SayfieApp` applies `.preferredColorScheme(.light)` at the root, so the brief's "light and dark" has no effect until that is lifted. Design dark anyway; flag it for the build.
3. **A draft can survive with 0 changes after a crash.** `recoverUnfinishedClips` deletes the cut clip with `abandonClip`, which does not run the identical-draft rule (point 8), and it skips drafts. The UI handles it (E6), but the launch cleanup could apply the rule to drafts too; that is at launch, not on a page load, so point 8 still holds.
4. **Close in one-part mode must not show the Saved sheet.** `SplitTakeView.close()` shows `SplitTakeSavedSheet` whenever `recordedCount > 0`, which in a draft is almost always. One-part mode closes straight back.
5. **The preview has to skip unrecorded parts.** `RevisionJoin.pieces` throws `partWithoutRecording`; All parts needs a variant that leaves them out (the prototype did `compactMap`).
6. **`.menuOrder(.fixed)`** on the row menu, or iOS reverses it when it opens upwards near the bottom bar.
7. **Move mode's system confirm says "Delete".** SwiftUI's edit-mode delete button cannot be relabelled; "Remove" needs UIKit's `titleForDeleteConfirmationButton` or a custom minus. "Delete" is acceptable if not, since nothing is written before Done.
8. **Tight cuts has no plan check** in the camera today (`finish(tight: settings.tightCuts)`), though SS-16 makes it Pro. Create follows the same setting; the gate belongs to slice 12 for both.
9. **The Free 9-minute limit across a draft.** The one-part camera's clock should start from the other parts' length (as `elapsedBefore` does for a session), and Create should not make a Free take over 9:00 from added parts. Needs a rule.
10. **The join over the page** needs Back, More and the edge swipe off while it runs, and the same background-time protection the camera's Finish has.
11. **Delete take inside a family** pops to the Takes list today. Switching to the nearest sibling would keep the user in context; a small follow-up, not this round.

---

## 14. Open questions

1. Add a part in browse mode too (Disagreements 1)?
2. The line under a disabled Create with no changes (Disagreements 2)?
3. After Create, Parts tab (brief) or Take tab (Disagreements 4)?
4. The crashed-clip case (E6) shows no message, as the camera. Is silence right here, where the user came back days later to a specific part? I'd keep silence; a notice would need a stored flag.
5. The Free limit across a draft (engineering note 9): which rule?
