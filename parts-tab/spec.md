Design for the Parts tab (slice 8 round 6; REV-12, REV-13, record 0051 point 10): the take page's Take | Parts control and family chips, the part rows and their marks, the row menu, Move mode, the Edit part sheet, Undo all, Create Take 6.1 with its sheet and overlay, and Record again as the Split take camera in a one-part mode.

# Parts tab - spec for engineers

Related: [[brief]] (`design/parts-tab/brief.md`, the CTO's provisional decisions), [[ux]] (`design/parts-tab/ux.md`, flows, edge cases and the final copy), [[split-take spec]] (`design/split-take/spec.md`, the camera chrome), [[split-take-review spec]] (`design/split-take-review/spec.md`, saffron Record again), [[split-take-pencil spec]] (`design/split-take-pencil/spec.md`, the sentence editor sheet), [[brand]] (`marketing/brand/brand.md`), `docs/SAYFIE.md` REV-2, REV-12, REV-13, SS-4, SS-16, SS-17, STO-3, STO-8 to STO-10.

Code read for this design (nothing changed): `sayfie-app/docs/decisions/0051-parts-and-take-numbers.md`; `Sayfie/Features/Review/` (`TakeView.swift`, `TakeView+Sheets.swift`, `PlayerCard.swift`, `RevisionJoin.swift`); `Sayfie/Persistence/` (`TakePart.swift`, `ScriptStore+Draft.swift`); `SayfieCore/.../` (`PartChanges.swift`, `TakeLabel.swift`, `SplitTakeCopy.swift`, `ExportWords.swift`); `Sayfie/Features/SplitTake/` (`SplitTakeView.swift`, `SplitTakeControls.swift`, `SplitTakeGuidance.swift`, `SplitTakeSheets.swift`, `SentenceEditorSheet.swift`); `Features/Recording/RecordingSettingsSheet.swift`; `App/SayfieApp.swift`; the prototype's `Features/Review/ReviewView.swift` (`familyRow`, `tabs`, `partsHeader`, `partCard`, `changeBadges`, `removedRow`, `reorderList`, `joinBar`) and `ReviewPlayer.swift` (`PreviewCard`).

**Copy:** the brief asked the ux-designer for the final copy, and `ux.md` section 8 changed some of the brief's strings. The mockups use `ux.md`'s copy table ("Recorded again", "All parts", "Edit words", "Undo changes", "Removed: ...", "Move parts"), but keep the brief's version wherever `ux.md` lists a change under "Disagreements" (no Add a part in browse mode, no line under a Create disabled for no changes, no script note in the Edit part sheet, the Parts tab after Create). Open question 1 lists every place the two differ.

## Files

| What | Path |
|---|---|
| Design file (pen.dev CLI, new, drawn from scratch; no other .pen was opened, copied or saved) | `design/parts-tab/parts-tab.pen` |
| Camera stand-in (a byte-for-byte copy of `design/split-take/images/camera-front.png`) | `images/camera-front.png` |
| 0. Parts board: every row state, header, chips, segmented control, card overlays, Create bar states, both menus, the camera's main button, tokens | `exports/00-parts.png` |
| 1. Take tab with the family chips (Take 6 selected, Take 6.1) | `exports/01-take-tab-family.png` |
| 2. Parts tab, no changes, part 1 in the card | `exports/02-parts-no-changes.png` |
| 2b. The same in dark (see engineering note 2) | `exports/02b-parts-no-changes-dark.png` |
| 3. Parts tab with changes, drawn at its full scroll length: Recorded again, Moved, New words with the old-words strip, the removed line, Added and not recorded, Undo all, Create disabled | `exports/03-parts-with-changes.png` |
| 4. The row menu open on part 3, page scrolled, the card pinned | `exports/04-part-menu.png` |
| 5. Move mode: card folded, chips and Take disabled, a part being dragged, Add a part | `exports/05-move-mode.png` |
| 6. Edit part sheet (part 5), keyboard up | `exports/06-edit-part-sheet.png` |
| 7. Undo all confirmation | `exports/07-undo-all-dialog.png` |
| 8. Create enabled and the Create sheet (Tight cuts, old words) | `exports/08-create-sheet.png` |
| 9a. Creating: the joining overlay over the page | `exports/09a-creating-overlay.png` |
| 9b. The page switched to Take 6.1, marked New | `exports/09b-take-6-1-new.png` |
| 10. One-part camera, ready, Record again saffron | `exports/10-camera-one-part.png` |
| 11. One-part camera, recording, Stop saffron | `exports/11-camera-one-part-recording.png` |
| 12. Parts tab at AX2 (a board, two phones) | `exports/12-parts-ax2.png` |

### How to read the mockups

- 414 x 896 pt (iPhone XR), 2x PNGs, iOS 18 chrome, **Inter stands in for SF Pro, lucide icons for SF Symbols** (the names to build with are in Tokens). Inter is wider than SF, so SF fits a little more on each line.
- The story: Take 6 has 7 parts. In its draft, part 3 was recorded again, Take 6's part 6 ("Every cup is made to order.") moved up to 4, part 5 got new words and keeps its old recording, Take 6's part 5 ("The smell fills the whole street.") was removed, and part 7 was added. That is 5 changes.
- Screens 3 and 12 are drawn scrolled or at full length so every state is visible; on the phone the Create bar is always pinned at the bottom.
- The card shows the stand-in photo for any video; a portrait take is letterboxed in the card's black.
- The keyboard (6), the menu (4), the confirmation dialog (7) and the switch (8) are drawings of system components; the build gets the real ones.

---

## Tokens

Nothing new except one optional colour asset (see the yellow note). Everything else is a system colour, a system text style or the existing `Color.recordAgain`.

### Colours

| Role | SwiftUI | Drawn as (light / dark) |
|---|---|---|
| Page | `Color(.systemBackground)` (the page as built) | #FFFFFF / #000000 |
| Parts list background | `Color(.secondarySystemBackground)` | #F2F2F7 / #1C1C1E |
| Words | `.primary` | #000000 / #FFFFFF |
| Part number, length, header, notes | `.secondary` | #3C3C43 60% / #EBEBF5 60% |
| Separators, dashed removed line | `Color(.separator)` (removed line: `.tertiary`) | #3C3C43 29% |
| Tint: buttons, menu button, Undo all, selected chip, All parts | `.tint` (`AccentColor` has no value, so system blue) | #007AFF / #0A84FF |
| Selected row | `.tint.opacity(0.08)` (dark 0.16) | |
| Unselected chip, bordered buttons | `.bordered` (tint at about 12%) | |
| Recorded again mark | `.green`, mark fill `.green.opacity(0.15)` | #34C759 |
| Moved mark | `.indigo`, fill 12% | #5856D6 |
| New words mark | `.orange`, fill 14% | #FF9500 |
| Added mark | `.tint`, fill 12% | #007AFF |
| Old-words strip | `.yellow.opacity(0.16)` fill; icon `exclamationmark.triangle.fill` with `.symbolRenderingMode(.palette)` and `.foregroundStyle(.black, .yellow)`, as the camera's Finish sheet; text `.primary` | #FFCC00 at 16% |
| Record (unrecorded part), Remove, minus | `.red` (`role: .destructive` for Remove) | #FF3B30 |
| Disabled Create | the system's disabled `.borderedProminent` | tertiarySystemFill, tertiary label |
| Create bar | `.bar` material with a top hairline | |
| Card overlays (as built) | `.black.opacity(0.55)`, white text | |
| Camera, one-part mode | as built: Record `.red`, Record again and its Stop `Color.recordAgain` (#F0B449) | |

- **Why orange for New words and yellow only for the strip.** In the camera, yellow means "the recording has old words" (SS-17). Here "New words" is a change against Take 6, and "the recording has the old words" is a to-do; keeping yellow for the to-do keeps the camera's meaning, and orange stays readable as a mark on light. The mark always carries a pencil and its word, so colour is never the only signal.
- **Yellow on a light page fails contrast** as text or a thin icon (`ux.md` 9). So yellow appears only as the strip's fill and the palette triangle's fill (black glyph inside); the strip's sentence is `.primary`.

### Text styles (default size; AX2 in brackets)

| Style | Where | Size |
|---|---|---|
| `.headline` | navigation title (system), sheet titles in the bar | 17 semibold |
| `.subheadline.weight(.semibold)` | "Part 3", chips, Undo all, Undo, old-words buttons, All parts, Record | 15 (30) |
| `.subheadline` + `.monospacedDigit()` | "· 0:05", "Not recorded yet", the removed line | 15 (30) |
| `.body` | the part's words (full, never truncated), sheet body, menu items (system) | 17/22 (33/40) |
| `.footnote` | Parts header, Create status line, sheet notes, Tight cuts footer | 13/18 (27/33) |
| `.footnote.weight(.semibold)` | the old-words strip's sentence | 13 (27) |
| `.caption.weight(.semibold)` | marks, the card's readout (as built) | 12 (26) |
| `.title2.bold()` | Create sheet title | 22 |
| segmented control | system | 13 |

### SF Symbols

| Where | Symbol |
|---|---|
| Row menu button (and the page's More, as built) | `ellipsis.circle`, `.title3` |
| Selected row, paused / playing | `play.fill` / `waveform`, before "Part 3" |
| Recorded again (mark), Record again and Record (menu, strip, row) | `record.circle` |
| Moved (mark), Move (menu) | `arrow.up.arrow.down` |
| New words (mark), Edit words (menu) | `pencil` |
| Added (mark) | `plus` |
| Not recorded yet | `circle.dashed` |
| Old-words strip | `exclamationmark.triangle.fill` (palette) |
| Keep it | `checkmark` |
| Undo changes (menu) | `arrow.uturn.backward` |
| Remove (menu), removed line | `trash` |
| All parts (card button) | `list.and.film` |
| Create Take 6.1 | `film.stack` |
| Full screen (as built) | `arrow.up.left.and.arrow.down.right` |
| Move mode minus, Add a part, drag handle | the system's edit-mode controls (`minus.circle.fill`, `plus.circle.fill`, `line.3.horizontal`) |
| Camera Stop | `stop.circle.fill` |

---

## 1. Page structure (screens 1, 2, 3, 9b)

```
NavigationStack page (inline title "Take 6", Back, More menu as built)
ScrollView, VStack(spacing: 16), padding 16
 ├─ family chips            only when 2+ takes share the number
 ├─ player card             268 pt tall on the XR (see "Card"); pinned on the Parts tab
 ├─ Picker Take | Parts     .segmented, only when take.hasParts
 └─ tab content
     ├─ Take: the page as built (summary, star, stored line, Save to Photos, Share, Trim, export note)
     └─ Parts: header, parts list
safeAreaInset(.bottom): Create bar        Parts tab only
```

### Measurements on the XR, unscrolled, with a family

| Element | y (pt) | Notes |
|---|---|---|
| Navigation bar | 44 to 88 | as built |
| Family chips | 104 to 140 | 36 visual, 44 touch; without a family everything below moves up 52 |
| Card | 156 to 424 | 382 x 268, radius 16 |
| Take \| Parts | 440 to 472 | full width, 32 tall (system); give it a 44 pt hit area |
| Parts header | 488 to 520 | 32 tall |
| Parts list | from 528 | radius 12 |
| Create bar | 760 to 896 with a status line, 786 to 896 without | |

- The chips sit **above the card**: picking a take changes everything under it, the card included (`ux.md` W1 has the same order).
- The segmented control appears only for `take.hasParts`; a Full take, or a take whose parts were removed, shows today's page with no control.

### Family chips (REV-13)

- An `HStack` of capsule buttons in a horizontal `ScrollView` (a family of five scrolls): selected `.borderedProminent`, others `.bordered`, both `.buttonBorderShape(.capsule)`, label `.subheadline.weight(.semibold)`, 36 tall, 8 apart, 44 pt hit area.
- The family is every take of the script with the same `number` (record 0051 point 3), ordered by revision; the current take is selected.
- Tapping a chip switches the page in place (no push): title, card, tab content and the More menu all follow. The selected tab stays if the other take has parts, otherwise Take.
- **New**: after Create, the new take's chip carries a "New" capsule (`.caption2.bold()`, white on the selected chip with tint text) until the page is left.
- Disabled (35%) in Move mode.

### Take tab (screen 1)

Exactly the page as built under the card. One addition from `ux.md` (design decision 7): while the take has a draft, a footnote line under the summary, "5 changes in Parts, not in a video yet" (parts board). Not drawn on screen 1 because Take 6's draft there is already joined into 6.1.

---

## 2. The card

- **Height capped at 0.3 x the screen height (268 pt on the XR, 253 on an iPhone 17e)** on both tabs of a take with parts, the video aspect-fit and letterboxed in the card's black. The same height on both tabs, so switching tabs never makes the card jump. See open question 3 (today a portrait take fills a 490 pt card).
- **Pinned on the Parts tab** while the rows scroll: build the parts section with `LazyVStack(pinnedViews: [.sectionHeaders])` and the card (on a `systemBackground` band, 8 pt above and below) as the section's header. Scrolled, the card sits at y 96 to 364 and the rows scroll under it from 372 to the Create bar (screen 4). The chips and the segmented control scroll away.
- **Not pinned from AX1 up**: the page scrolls as one, so the words get the room (screen 12). Tapping a row then scrolls the card into view before it plays (instant with Reduce Motion).
- Overlays, as built: play button, Full screen top trailing, the readout pill bottom leading (shown while paused).
- **Readout** (the time pill, now with what plays): "All parts · 0:00", "All parts except 7 · 0:00" (unrecorded parts are skipped), "Part 3 · 0:02". On the Take tab it stays the plain time, as built.
- **All parts button**: bottom trailing, 10 pt in, capsule 36 tall (44 hit area), black 55%, `list.and.film` + "All parts", `.subheadline.weight(.semibold)`. Shown only while a part is in the card.

| When | The card shows |
|---|---|
| Parts tab opens with changes | All parts (screen 3) |
| Parts tab opens with no changes | Part 1 (screen 2) |
| A row is tapped | that part, cut as the join cuts it (`joinRange`), playing |
| All parts tapped | the draft as it would join (`TakePlayer.load(pieces:)`, round 5), playing |
| Back from the camera with a new recording | that part, paused |
| The shown part is removed, or Move mode's Done | All parts, paused |
| Just created | the new take, All parts, paused (screen 9b, as `ux.md` W9) |
| Take tab | the take's own video with its trim, as built |

Playing never records and never changes the draft. Any action that leaves the page area (a sheet, the menu, the camera, Move mode, Create) pauses the card first.

---

## 3. Parts header

| State | Content |
|---|---|
| No changes | "Tap a part to watch it." (`.footnote`, secondary) |
| Changes | "5 changes since Take 6" / "1 change since Take 6", and **Undo all** at the trailing edge (`.subheadline.weight(.semibold)`, tint, 44 tall) |
| Move mode | "Drag a part to move it. Tap ⊖ to remove it." (VoiceOver: "Drag a part to move it. Tap Remove to remove it.") |
| Just created | "Take 6.1 is ready. Take 6 is still here." |

The count is `PartChanges.count` (a part with several changes counts once, each removed part counts one).

---

## 4. Part rows (screens 2, 3; parts board)

```
row: HStack(alignment: .top, spacing: 2), padding top 12, bottom 12, leading 16, trailing 2
├─ VStack(alignment: .leading, spacing: 4)
│   ├─ "Part 3" · "0:05"          or "Part 7" · ◌ "Not recorded yet"
│   ├─ the words                   .body, full, wraps
│   ├─ marks                       HStack(spacing: 6), 4 pt above; wraps at large sizes
│   ├─ old-words strip             only when the recording's words differ
│   └─ Record button               only for a part with no recording
└─ menu button                     44 x 44, ellipsis.circle, aligned to the top
separator: hairline, inset 16
```

- Build the list as one rounded `secondarySystemBackground` group (radius 12) with hairline separators inset 16; a `List` section with `.insetGrouped` styling gives the same look and makes Move mode free (engineering note 4).
- **Selected row** (the part in the card): `.tint.opacity(0.08)` across the row, "Part 3" in tint with `play.fill` before it (`waveform` while playing).
- **Mark**: a capsule, padding 3 / 8, fill the mark colour at 12 to 15%, icon in the colour, label `.caption.weight(.semibold)` in `.primary`. Several marks sit side by side and wrap.

| State | From | Number line | Marks | Extra | Row tap |
|---|---|---|---|---|---|
| As in the take | origin set, nothing changed | Part 2 · 0:04 | none | | plays it |
| Recorded again | `retaken` | Part 3 · 0:05 | Recorded again (green) | | plays it |
| Moved | `moved` | Part 4 · 0:03 | Moved (indigo) | | plays it |
| New words | `reworded` | Part 5 · 0:06 | New words (orange) | | plays it |
| Old words | the clip's `recordedWords` differ from the part's words (`SentenceAlignment.sameWords` false) | | adds no mark | the strip | plays it |
| Added, not recorded | origin nil, no clip | Part 7 · ◌ Not recorded yet | Added (tint) | Record button | opens the camera |
| Added, recorded | origin nil, clip | Part 7 · 0:03 | Added | | plays it |

- **Old-words strip**: a rounded rect (radius 10, padding 10 / 12, gap 8) filled yellow 16%: the palette triangle and "Your recording has the old words." (`.footnote.weight(.semibold)`, primary), then **Record again** and **Keep it**, `.bordered`, `.buttonBorderShape(.capsule)`, `record.circle` and `checkmark`, side by side and stacked at accessibility sizes (`ViewThatFits`, as the camera's panel). After Keep it the strip goes and the New words mark stays (the words still differ from Take 6). After Record again the strip goes too.
- **Record** (unrecorded part): `.bordered`, tinted `.red`, `record.circle` + "Record". The whole row also opens the camera.
- **Length** is the part's cut length (`joinRange`), `M:SS`, monospaced digits.

### Removed line

- Where the part would go back (`PartChanges.placeBack`), between rows, not a row: no number, no menu, not tappable except Undo.
- A dashed hairline above and below (1 pt, dash 6 / gap 4, `.tertiary`), and between them `trash` + "Removed: “The smell fills the whole street.”" (`.subheadline`, secondary, one line, tail truncated; wraps at accessibility sizes) + **Undo** (`.subheadline.weight(.semibold)`, tint, 44 tall) which calls `restore(_:of:)`.
- It names the part by its words, not "Part 5 removed": after a removal the parts renumber, and a "Part 5 removed" line would sit beside a living Part 5 (screen 3 has exactly that case).

---

## 5. Row menu (screen 4)

A system `Menu` on the row's `ellipsis.circle` button, with `.menuOrder(.fixed)` so it does not reverse when it opens upwards near the Create bar. iOS draws it; screen 4 shows it opening below part 3's button.

| Item | Symbol | Shown when |
|---|---|---|
| Record again / Record | `record.circle` | the part has a recording / has none |
| Edit words | `pencil` | always |
| Move | `arrow.up.arrow.down` | always (opens Move mode) |
| (section) **Undo changes**, subtitle "Back as in Take 6" | `arrow.uturn.backward` | the part came from Take 6 and changed |
| (section) **Remove** | `trash`, `role: .destructive` | more than one part |

- An added part has no Undo changes: Remove is its undo (parts board, second menu).
- `ux.md` section 6 asks first before Remove or Undo changes when they would delete a recording made on this page ("Remove part 3?" / "Your new recording of it is deleted. ..."). Those are `confirmationDialog`s like screen 7; their copy is in `ux.md` 8.
- VoiceOver label of the button: "Options for part 3".

---

## 6. Move mode (screen 5)

- The page becomes a `List` in edit mode (`.environment(\.editMode, .constant(.active))`), the parts section with `onMove` and `onDelete`, `.deleteDisabled` on the last part.
- **The card folds away** while Move mode is on (`ux.md` decision 1): nothing plays, and the list gets the height (7 parts and Add a part fit on the XR).
- Navigation bar: **Cancel** (leading), "Move parts", **Done** (trailing, semibold), replacing Back and More, as Trim does on this page. Cancel with changes asks "Discard your changes?" (Discard / Keep editing); without changes it leaves at once.
- Chips 35% and disabled; the segmented control's Take segment disabled; Create disabled with "Tap Done to keep the new order."
- Rows: the system minus, "Part 4 · 0:03" (`.footnote.weight(.semibold)`, secondary), the words (`.body`, 2 lines, tail truncated), the system drag handle. Separators inset 50. Removed lines and marks are not shown in this mode.
- **Add a part** as the last row (system green plus, tint label, `.moveDisabled(true)`): opens the Edit part sheet as "Add a part" / "Part 8 of 8" with an empty field and an **Add** button; the new part lands at the end, ready to drag.
- The minus shows the system's red confirm on the row (it reads "Delete"; see engineering note 7). Nothing is written until **Done**, which calls `arrange(_:as:)` once.

---

## 7. Edit part sheet (screen 6)

The round 12 `SentenceEditorSheet`, light, re-titled for a part:

| Part | Value |
|---|---|
| Bar | Cancel · "Edit part" over "Part 5 of 7" · Save (semibold, off when empty or unchanged) |
| Field | `TextField(axis: .vertical)`, 3 to 6 lines, `.body`, `secondarySystemBackground`, radius 12, padding 11 / 14, focused on appear, Return labelled done and saving |
| Note | "Your recording keeps the old words until you record this part again or keep it." (`.footnote`, secondary), only when the part has a recording and the words differ from it |
| Height | sized to its content on the keyboard: sheet top 338 on the XR (bar 56, field 88, note 36, padding) |

- **No structure notes and no join warning**: a part's words stay one part whatever punctuation is typed (point 11).
- Cancel or swipe down with changes: "Discard your changes?" alert (Discard / Keep editing), as round 12.
- Save writes the part's words into the draft (`arrange`); the row shows New words and, when it has a recording, the old-words strip.

---

## 8. Undo all (screen 7)

- A `confirmationDialog` with its title visible, the pattern of Delete take and Remove parts on this page (`ux.md` W7):
  - Title: **Undo all changes?**
  - Message: **Every part goes back to how it is in Take 6.** plus, when the draft holds new recordings, **Your new recording is deleted.** / **Your 2 new recordings are deleted.**
  - **Undo all** (`role: .destructive`) calls `discardDraft(of:)`; Cancel.
- Afterwards the header shows "Tap a part to watch it.", the card Part 1 paused, VoiceOver hears "All changes undone."

---

## 9. Create Take 6.1 (screens 3, 8, 9a, 9b)

### The Create bar

- `safeAreaInset(edge: .bottom)` with `.bar` background and a top hairline, padding 12 / 16; button `.borderedProminent`, `.controlSize(.large)`, full width, 50 tall, `film.stack` + **Create Take 6.1** (the name from `nextRevisionName(for:)`, point 7); the status line `.footnote`, secondary, centred, 6 below.

| State | Button | Line |
|---|---|---|
| No changes | disabled | none (brief; `ux.md` disagreement 2 proposes "Change a part to create Take 6.1.") |
| A part has no recording | disabled | "Record part 7 to create it." / "Record parts 4 and 7 to create it." |
| Move mode | disabled | "Tap Done to keep the new order." |
| Ready | enabled | "Take 6 stays as it is." |

### The Create sheet (screen 8)

The camera's `SplitTakeFinishSheet` layout, light, sized to its content (top 423 on the XR):

| Part | Copy and component |
|---|---|
| Title | **Create Take 6.1** (`.title2.bold()`, header) |
| Body | Sayfie joins your 7 parts into a new video. Take 6 stays as it is. |
| Tight cuts | a grouped `Toggle("Tight cuts")` bound to `settings.tightCuts` (the camera's setting, SS-16), footer "Cuts the quiet between parts short." |
| Old words row | only when some part has old words: palette triangle, **Old words**, "Part 5 goes in as you recorded it." / "Parts 4 and 5 go in as you recorded them." |
| Primary | **Create Take 6.1**, `.borderedProminent`, large |
| Secondary | **Record part 5** (the first part with old words; opens the camera) or **Not now** (closes) |

- The toggle is the one setting, so the card's All parts preview (cut with the same setting) matches what Create makes; changing it here rebuilds the preview.

### Creating (screen 9a) and after (9b)

- The camera's `JoiningOverlay` over the whole page, navigation bar included (black 55% over `.ultraThinMaterial`): "Putting your video together", "Joining 7 parts and cutting the quiet gaps between them.", the progress bar 220 wide, "Part 4 of 7". It comes after 0.3 s and stays at least 0.6 s, as in the camera. Back, More and the edge swipe are off while it shows.
- On success the page switches in place to Take 6.1: title "Take 6.1", the chip selected with New, the Parts tab with no marks, header "Take 6.1 is ready. Take 6 is still here.", the card on All parts paused, Create Take 6.2 disabled. VoiceOver: "Take 6.1 created. Take 6 is still here."
- On failure: alert **Couldn't create the take** / "Your changes are still here. Try again." / Try again, Not now. The draft stays; the spent revision means the next button reads Take 6.2 (record 0051 round 5).

---

## 10. Record again: the one-part camera (screens 10, 11)

The Split take camera (`SplitTakeView`) opened on one part of the draft. Everything not listed is as built (`design/split-take/spec.md`, record 0055).

| Element | One-part mode |
|---|---|
| Top row | Close, microphone, gear, as built |
| Box | the part's words only (x 143 to 398, y 120 on the XR, resizable as built) |
| Pencil | none (Edit words lives on the Parts tab) |
| Pager arrows and dots | none |
| "Part 3 of 7" | a static label in the pager's place, under the box (`.footnote.weight(.semibold)`, white 90%), Large Content Viewer |
| Guidance slot | empty: no explainer pill, no saved panel, no Finish; the Listen speed panel and the notice lines as built |
| Main button | **Record again** (`Color.recordAgain`, `record.circle`) for a part with a recording; **Record** (`.red`) for one without |
| While recording | **Stop**, `stop.circle.fill`, saffron when it replaces (red for an added part); Close hidden, red clock pill, knob, Flip and Listen at 35%, the box takes the label's room (as built) |

- **Stop** ends the clip, writes it as the part's recording in the draft (a plain replace, point 1) and closes back to the Parts tab: the part shows Recorded again (or loses Not recorded yet), the card holds it paused, focus goes to its row.
- **Too short to keep** stays in the camera, with "Too short to keep. Part 3 keeps its earlier recording." (or the camera's line for a part with none).
- **Close without recording** changes nothing and never shows the Saved sheet (engineering note 5).
- VoiceOver hints: Record again "Records this part again. Take 6 keeps its own recording."; Stop "Saves this part and goes back to the parts."; Close "Goes back to the parts. Nothing changes."

---

## States not drawn

| State | Behaviour |
|---|---|
| One part only | no Remove in its menu, no minus in Move mode; Move still opens for Add a part |
| A draft with every part removed but one | as one part; the removed lines all show, each with Undo |
| Loading the parts | the rows come from the store synchronously; the card shows black until ready (as built) |
| The camera killed mid-recording | the draft keeps the earlier recording; the row shows its state as stored |
| Saving a change fails | alert "Couldn't save" / "Your parts are as they were. Try again." / OK |

`ux.md` section 7 has the full edge-case list.

---

## Accessibility

### VoiceOver

Order: chips, card (play, All parts, full screen), Take | Parts, header (text, Undo all), rows and removed lines in list order, Create, its status line.

| Element | Label | Hint, traits, actions |
|---|---|---|
| Chip | "Take 6.1" / "Take 6.1, new" | button, selected trait on the current one |
| Card All parts | All parts | "Plays every part in order." |
| Row | "Part 5, 6 seconds. Then we roast them slowly, for twelve minutes. New words. Your recording has the old words." | "Plays this part." (added and not recorded: "Opens the camera to record this part."); selected trait when in the card; custom actions for Record again, Edit words, Keep it, Move up, Move down, Undo changes, Remove, each only when it applies |
| Menu button | Options for part 5 | |
| Removed line | "Removed from Take 6: The smell fills the whole street." | its Undo: "Undo, put this part back" |
| Create | Create Take 6.1 | disabled: the status line is read as its hint; enabled: "Makes a new video. Take 6 stays as it is." |

- The row is one element; the strip's buttons are both custom actions and reachable by swiping.
- **Move up and Move down** are custom actions on every row (one write each, "Part 4 is now part 3."), so drag is never needed.
- Announcements: `ux.md` 8 ("Part 5 removed.", "Part 5 is back.", "All changes undone.", "Take 6.1 created. Take 6 is still here.").

### Dynamic Type (screen 12)

- Rows, marks, the strip, the header, the removed line, the Create button and its line scale to every size (drawn at AX2: body 33/40, subheadline 30, footnote 27, caption 26).
- At accessibility sizes: the number and the length go on two lines, marks wrap and stack, Record again and Keep it stack full width (56 tall), Undo all goes under the change count, the removed line wraps its words with Undo at the end, Create grows to 72 and its line wraps, and **the card is not pinned**.
- The chips and the segmented control stop at `.xxxLarge` with `.accessibilityShowsLargeContentViewer()`; the camera keeps its built caps.

### Other

- Touch targets 44 x 44 or more: chips, the segmented control's hit area, Undo all, the menu button, Undo, the strip's buttons, Record, All parts, Full screen. Create is 50.
- Reduce Motion: no list animations, no card scroll animation. Increase Contrast and Reduce Transparency: system colours and materials. Colour is never the only signal: every mark has an icon and a word.

---

## Responsive behaviour

- **Without a family**, the chips row goes and everything moves up 52.
- **iPhone 17e (390 x 844)**: card cap 253, rows 358 wide; the same layout.
- **iPhone SE (375 x 667)**: card cap 200; pinned it still leaves about 240 pt of rows above the Create bar (two parts).
- **Dark**: screen 2b. All colours are system colours, so dark comes for free once the app allows it (engineering note 2).
- **Landscape**: not designed (as the camera).

---

## Engineering notes (verify on the XR)

1. **The page title ignores the revision.** `TakeView` uses `TakeLabel.name(number: take.number)` for the navigation title and the summary, so Take 6.1's page reads "Take 6". Use `name(number:revision:)` (the Delete dialog already does). Must ship with the chips.
2. **The app is light only.** `SayfieApp` sets `.preferredColorScheme(.light)` at the root, so screen 2b has no effect until that is lifted. Nothing here depends on it.
3. **The preview has to skip unrecorded parts.** `RevisionJoin.pieces` throws `partWithoutRecording`; the card's All parts needs a variant that leaves them out and says which ("All parts except 7").
4. **One List for the parts.** Build the Parts tab's rows as a `List` section (inset-grouped styling, hidden scroll background) so Move mode is the same list with `editMode` on, rather than swapping a `VStack` for a `List`. The pinned card then is the section header (plain-style lists pin headers), or the `LazyVStack(pinnedViews:)` route in section 2 if the List fights the chips.
5. **Close in one-part mode.** `SplitTakeView.close()` shows `SplitTakeSavedSheet` whenever `recordedCount > 0`, which in a draft is almost always. One-part mode closes straight back.
6. **`.menuOrder(.fixed)`** on the row menu.
7. **The edit-mode confirm says "Delete".** SwiftUI cannot relabel it; "Remove" needs UIKit's `titleForDeleteConfirmationButton` or a custom minus. "Delete" is acceptable, since nothing is written before Done.
8. **Tight cuts has no plan check** in the camera today; Create follows the same setting. The Pro gate (SS-16, 9.2) belongs to both at once.
9. **The joining overlay over the page** needs the background-time protection the camera's Finish has, and Back, More and the swipe off while it runs.

---

## Decisions in this design (inside the brief's frame)

1. **Card capped at 0.3 x the screen height on both tabs, pinned on the Parts tab** (not at accessibility sizes), so the part you tap is the part you see and the tab switch never jumps.
2. **Chips above the card**, the segmented control under it (the brief asked only that the chips sit above the control).
3. **Rows in one rounded group**, words in full in `.body`, marks as small tinted capsules under the words, the old-words strip as a separate yellow to-do with its two buttons.
4. **New words orange, yellow only for the old-words strip**, keeping the camera's meaning of yellow and passing contrast on light.
5. **The removed line named by its words between two dashed hairlines.**
6. **The card's readout says what plays**, and an All parts button brings the whole draft back.
7. **Move mode folds the card and replaces Back and More with Cancel and Done**, as Trim does on this page.
8. **Undo all as a confirmation dialog**, as Delete take and Remove parts.
9. **Create sheet with the Tight cuts toggle bound to the camera's setting** and the Finish sheet's old-words row.
10. **"Part 3 of 7" label in the one-part camera**, in the pager's place under the box, and an empty guidance slot.

## Open questions

1. **Copy: brief or `ux.md`?** The mockups use `ux.md`'s copy table, which changed the brief's strings: Retaken to **Recorded again**, As joined to **All parts**, New words (menu) to **Edit words**, Undo to **Undo changes** with "Back as in Take 6", "Part 5 removed · Undo" to **Removed: "...words..." · Undo**, the Undo all message, and the Create sheet's wording. I agree with every one; the removed line especially, because screen 3 shows the brief's version would have put "Part 5 removed" right under a living Part 5. I did not draw `ux.md`'s four disagreements (Add a part in browse mode, a line under a Create disabled for no changes, a script note in the Edit part sheet, the Take tab after Create); of those I would take the second, since a disabled button with no reason is the classic "is it broken?" moment. Your call, CTO.
2. **Where the card pins.** `ux.md` pins the chips, the card and the segmented control (about 280 pt of rows left); I pin only the card and let the chips and the control scroll away (about 395 pt of rows, 4 to 5 parts). I recommend mine: the chips and the tabs are used once per visit, the rows all the time.
3. **The card's height on the Take tab.** Today a portrait take fills a 382 x 490 pt card (`PlayerCardShape.tallest` 0.78). Capping it at 268 on both tabs keeps the page steady and the controls in view, but makes the Take tab's video smaller than today for takes with parts, and a Full take's page would differ unless it gets the cap too. Alternatives: the cap on the Parts tab only, animated (as `ux.md` suggests), or the cap on every take page. I lean to the cap on every take page for one look; it is a visible change to the page as built.
4. **Panel note in the one-part camera.** I first drew a quiet note, "Your new recording replaces part 3. Take 6 keeps its own.", in the guidance slot; I removed it to match `ux.md` (the same words are the main button's VoiceOver hint). If the walk shows people afraid of losing Take 6's recording, put it back.

### The brief's three questions (my view; `ux.md` 10 has the UX view, and we agree)

- **Thumbnails per part:** a later round, not never. Words find a part better for this reader, but a thumbnail shows continuity breaks (other shirt, other light) at a glance. Medium confidence.
- **Reorder mode or Move up / Move down:** reorder mode, with the card folded so a drag rarely needs auto-scroll, plus Move up / Move down as VoiceOver actions. Medium-high confidence.
- **Ask standard or tight cuts every time?** No: show the one setting as a toggle in the Create sheet, preset from the camera's choice. The preview has to be cut the way Create will cut, so the choice must exist before the sheet. High confidence.
