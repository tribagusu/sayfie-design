Design spec for Split takes in progress: a row per unfinished Split take on the Takes page (tap to carry on, swipe to delete), the dock's Split take button always starting a new one, and a "saved" sheet when the camera closes with sentences recorded; it replaces the "Carry on where you stopped?" sheet.

# Split takes in progress - spec for engineers

Related: [[split-take spec]] (`design/split-take/spec.md`, the camera this builds on), `design/split-take/cto-review.md`, [[SAYFIE]] 8.4 (SS-9), records 0048 and 0050, `sayfie-app/Sayfie/Features/Projects/TakesView.swift`, `sayfie-app/Sayfie/Features/SplitTake/SplitTakeSheets.swift`, `SentenceDots.swift`.

## Files

| What | Path |
|---|---|
| Design file (pen.dev, new) | `design/split-take-sessions/split-take-sessions.pen` |
| Camera background for screen 4 (a copy of the approved `split-take/exports/03-paused-next-sentence.png`) | `images/camera-paused.png` |
| Parts and tokens board | `exports/00-parts.png` |
| 1. Takes page, two Split takes in progress above two takes | `exports/01-takes-two-in-progress.png` |
| 2. Takes page, one Split take in progress, no takes yet | `exports/02-takes-in-progress-no-takes.png` |
| 3a. Swipe to delete a Split take | `exports/03a-swipe-to-delete.png` |
| 3b. "Delete this Split take?" confirmation | `exports/03b-delete-confirmation.png` |
| 4. Split take camera after Close, 4 sentences recorded: the saved sheet | `exports/04-close-saved-sheet.png` |
| 5. The row at Dynamic Type AX2, next to the default size (a board, not a full screen) | `exports/05-row-accessibility-ax2.png` |
| 6. Projects list with a "Split take in progress" mark (proposal, extra) | `exports/06-projects-mark-proposal.png` |

### How to read the mockups

- Drawn at **414 x 896 pt (iPhone XR)**, iOS 18 chrome, PNGs at 2x, the same conventions as the Split take design: **Inter stands in for SF Pro**, lucide icons for SF Symbols. Text sizes and line heights are drawn at SF's values (body 17/22, subheadline 15/20, footnote 13/18, title2 22/28, large title 34/41). Build with the system font and the text styles below.
- The Takes page is drawn **as built** (large title, header with the word count and the Listen circle, plain `List`, the dock). Only the new row, the empty-state line and the delete dialog are new there. The take rows, header and dock are redrawn only for context; where they differ from the build by a point or two, the build wins.
- Screen 4 uses the approved camera render as its background, so the camera chrome is exactly the Split take design's state 3.
- The `split-take/split-take.pen` file was not opened or copied; this is a new file.

---

## Tokens (all reused, nothing new)

### Colours

The Takes page and every sheet are light (`preferredColorScheme(.light)`, as built). Only system colours.

| Role | SwiftUI | Value drawn |
|---|---|---|
| Row title | `.primary` | #000000 |
| Row detail, empty-state lines | `.secondary` | #3C3C43 at 60% |
| Recorded dot | `.green` | #34C759 |
| Recorded, old words dot | `.yellow` | #FFCC00 |
| Not recorded dot | `Color(.systemGray4)` (as `SentenceDots(light: true)`) | #D1D1D6 |
| Carry on label | `.tint` (system blue, the app has no custom accent) | #007AFF |
| Carry on background | the `.bordered` button fill | #787880 at 16% |
| Swipe action, destructive buttons | `role: .destructive` (system red) | #FF3B30 |
| Close camera | `.borderedProminent` | #007AFF |

### Text styles (default Dynamic Type size)

| Use | Style | Size |
|---|---|---|
| Row title "Split take in progress" | `.body` (as the take row's "Take 2") | 17 |
| Row detail "4 of 12 sentences · yesterday" | `.footnote`, `.secondary` (as the take row's summary) | 13 |
| Carry on | `.subheadline.weight(.semibold)`, `.tint` | 15 |
| "No takes yet" | `.body`, `.secondary` (as built) | 17 |
| Empty-state hint | `.subheadline`, `.secondary` | 15 |
| Saved sheet title | `.title2.bold()` (as the Finish and Carry on sheets) | 22 |
| Saved sheet body | `.body` | 17 |
| Saved sheet buttons | `.controlSize(.large)` labels | 17 |
| Projects mark | `.footnote`, `.secondary` (as "1 unfinished take") | 13 |

### SF Symbols

| Where | Symbol |
|---|---|
| Swipe action Delete | `trash` (as on take rows; icon only, as SwiftUI shows swipe labels) |
| Row, pill, sheet | none |

---

## The Split take in progress row

### Layout

```
List row, insets (top 0, leading 0, bottom 0, trailing 16), the same as take rows
HStack(alignment: .center, spacing: 16)
├─ VStack(alignment: .leading, spacing: 2)
│   ├─ "Split take in progress"                  .body
│   ├─ "4 of 12 sentences · yesterday"           .footnote .secondary
│   └─ sentence dots, 10 pt under the detail     4 pt tall, 3 pt apart, the column's width
└─ "Carry on" pill                               28 pt capsule, 12 pt side padding
padding: top 9, bottom 11
```

- About 74 pt tall at the default size (the drawing is 77 because Inter is taller than SF). The pill's trailing edge lines up with the take rows' chevrons.
- **The whole row is one Button** (`Button { ... } label: { row }`), not a `NavigationLink`, because a tap goes through the same permission check as the dock (`open(_:)`). The pill is a **label inside that button**, styled like a small bordered capsule; it is not a button of its own. There is no disclosure chevron: the pill says what a tap does.
- **Dots:** the light `SentenceDots` (green, yellow, systemGray4) with **no wide "shown" dot**: the row is a summary, not a pager. Today the view takes a `current` index and pads itself by 12 pt; the row needs `current: nil` (or a flag) and no inner padding. More than 30 sentences: the same window of 30 as the camera, centred on the session's `currentIndex`.
- The dots and the detail must say exactly what the camera will show when it opens: take the states from the same `SplitTakeProgress` the camera uses (old words count as recorded and draw yellow).

### Where the rows go on the page

1. Header (as built).
2. The list, in this order: **Split takes in progress**, then unfinished takes (the crash rows, as built), then takes.
3. Split takes in progress are ordered by **`updatedAt`, newest first** ("last touched"). In screen 1 the session touched today (1 of 12) is above the one from yesterday (4 of 12).
4. No section headers: the rows' own shape (dots, pill, no chevron) separates them from the takes.

The page shows the list when there is any Split take in progress, unfinished take or take; "No takes yet" alone only when all three are empty (as built).

### Screen 2: in progress, but no takes yet

Under the last Split take row, a list row with no separator (`.listRowSeparator(.hidden)`), 20 pt above it:

- "No takes yet" (`.body`, secondary, as built)
- "Carry on, then tap Finish to make your first take." (`.subheadline`, secondary)

It tells a first-time user that the row is not yet a video, and the one thing that makes it one.

---

## Behaviour

### Which sessions get a row

- Every `SplitSession` of this script with status in progress and **at least one complete clip** (`clip(for:)`'s rule: a clip still recording does not count).
- A session with no complete clip never gets a row. The camera deletes it silently when it closes (below). If the app is killed or crashes with an empty session open, it is left behind: sweep empty in-progress sessions on launch (or when the Takes page appears), the same place unfinished takes are found. Creating the session only at the first Record would avoid this altogether (open question 7).
- After Finish succeeds, the session is no longer in progress: its row goes and Take N appears at the top of the takes, as now.

### The detail line

| Case | Text |
|---|---|
| Some sentences recorded | "4 of 12 sentences · yesterday" |
| Every sentence recorded (old words count) | "All 12 sentences · today" |
| A one-sentence script, recorded | "1 sentence · today" |

- Recorded = sentences with a complete clip, old words included (they draw yellow, the camera's rule).
- The day is `updatedAt`: "today", "yesterday", else "12 October", with the year only when it is not this year ("12 October 2025"). This is `SplitTakeCopy.when` **without its leading "on "**, which reads wrong in a fragment after a middle dot (open question 6).
- `updatedAt` changes when a clip completes, on Keep it, and when the sentence moves (`setCurrentIndex`). Opening and closing the camera without doing anything does not change it, so just looking at an older session does not move its row to the top (open question 9).

### Tap

Opens the Split take camera **on that session, at its `currentIndex`**, through the same permission check as the dock (`open(_:)`, `PermissionPrimerView` first when needed). No sheet is asked as the camera opens: the Carry on sheet is gone (SS-9 is now the row). The guidance slot follows its as-built rules: an opened session counts as "came back later", so it shows only the Finish button, or the "All 12 sentences are saved." panel when every sentence is recorded.

The route needs the session: for example `.splitTake(scriptId, session: UUID?)`, where `nil` means a new session.

### The dock's Split take button

**Always starts a new session**, on sentence 1, with the "How Split take works" pill (no recording yet). Any number of sessions may be in progress per script. The label stays "Split take" (open question 1).

### Swipe to delete (screens 3a, 3b)

- `.swipeActions(allowsFullSwipe: false)` with `Button("Delete", systemImage: "trash", role: .destructive)`, exactly as on take rows.
- It presents a `confirmationDialog` (`titleVisibility: .visible`), the same shape as the take dialog:
  - Title: "Delete this Split take?"
  - Message: "This deletes the 4 sentences you recorded (18 MB)."
  - Buttons: **Delete Split take** (destructive), Cancel.
- Size: the sum of the session's complete clips' `fileSize`, formatted by `TakeLabel.size(bytes:)` (`ByteCountFormatter`, file style).
- Delete removes the session and its clip files (the store's `deleteSplitSession`). The row animates out; VoiceOver announces "Split take deleted."
- Cancel closes the dialog; the row closes its swipe.

### Close (X) in the Split take camera (screen 4)

The X is hidden while a sentence records (as built), so this is about the paused camera.

| Complete clips in the session | X does |
|---|---|
| 0 | Closes the camera at once. The empty session is deleted silently; no UI. |
| 1 or more | Presents the **saved sheet**. |

**The saved sheet** (light, over the camera; the skeleton of the Carry on sheet it replaces):

1. The light sentence dots (the row's look, the full content width), so the user sees the same picture they will find on the Takes page.
2. Title (`.title2.bold()`): "Your 4 sentences are saved".
3. Body (`.body`): "Carry on later, here or in another place. You'll find this Split take at the top of your takes."
4. **Close camera** (`.borderedProminent`, `.controlSize(.large)`, full width).
5. **Delete this Split take** (`role: .destructive`, borderless, `.controlSize(.large)`, full width).

Padding as the built sheets: 20 pt sides, 30 pt top, 16 pt bottom, 20 pt between blocks, 4 pt between the buttons. Fitted height (`.presentationDetents([.height(measured)])`, at most `.large`, scrolling inside when it does not fit), drag indicator visible.

| Action | Result |
|---|---|
| Close camera | Pops the camera; the Takes page shows the session's row (top of the list, since it was just touched). |
| Swipe down or tap the dimmed camera | Dismisses the sheet; the camera stays as it was. Nothing is changed or deleted. |
| Delete this Split take | The same confirmation dialog as the row's swipe ("Delete this Split take?", "This deletes the 4 sentences you recorded (18 MB).", Delete Split take / Cancel), presented from the sheet. Delete: deletes the session and pops the camera to the Takes page. Cancel: stays on the sheet. |

- If the model voice is playing when X is tapped, it stops first (LIS-8, as built).
- If a clip is still finishing in the background just after Pause, the sheet waits for it (the count includes it). It is the 0.1 to 0.3 s the clip takes to complete; no spinner.
- Leaving the camera any other way (the app goes to the background, a call) shows nothing: the session stays, as built.
- No "Save" anywhere: every Pause has already saved the sentence. The title says so, and the primary button only says what it does.

| Recorded | Title | Body |
|---|---|---|
| 1 | "Your sentence is saved" | "Carry on later, here or in another place. You'll find this Split take at the top of your takes." |
| 2 to N-1 | "Your 4 sentences are saved" | same |
| All (old words count) | "All 12 sentences are saved" | "Finish them into a video later, here or in another place. You'll find this Split take at the top of your takes." |

### Removed

- `SplitTakeCarryOnSheet`, `Sheet.carryOn`, `model.offersCarryOn` and the Start again path.
- `SplitTakeCopy.carryOnTitle`, `carryOnBody`, `carryOn(from:allRecorded:)`, `startAgain`, `startAgainNote`.
- `design/split-take/exports/08-carry-on.png`, the "Carry on where you stopped?" section of `design/split-take/spec.md` and its design decision 10 are superseded by this spec.

---

## Copy

All of it in one type in `SayfieCore` (with `SplitTakeCopy`, or a sibling `SplitSessionCopy`), with the plural and day rules tested there.

| Where | Text |
|---|---|
| Row title | Split take in progress |
| Row detail | 4 of 12 sentences · yesterday / All 12 sentences · today / 1 sentence · today |
| Row day | today / yesterday / 12 October / 12 October 2025 |
| Row pill | Carry on |
| Empty state | No takes yet / Carry on, then tap Finish to make your first take. |
| Swipe action | Delete |
| Delete dialog title | Delete this Split take? |
| Delete dialog message | This deletes the 4 sentences you recorded (18 MB). / This deletes the sentence you recorded (4.2 MB). |
| Delete dialog buttons | Delete Split take / Cancel |
| Saved sheet title | Your 4 sentences are saved / Your sentence is saved / All 12 sentences are saved |
| Saved sheet body | Carry on later, here or in another place. You'll find this Split take at the top of your takes. |
| Saved sheet body, all recorded | Finish them into a video later, here or in another place. You'll find this Split take at the top of your takes. |
| Saved sheet buttons | Close camera / Delete this Split take |
| Deleted (VoiceOver announcement) | Split take deleted. |
| Projects mark (proposal, screen 6) | 1 Split take in progress / 2 Split takes in progress |

Notes on the copy:

- "in progress", not "unfinished": "Unfinished take" already names a take cut off by a crash (the Keep/Delete row), a different thing.
- The delete message follows the as-built take dialog ("This deletes the take's video (18 MB).") instead of the brief's "Its 4 recorded sentences, 18 MB, are deleted. This can't be undone.", so both dialogs on one page read alike (open question 4).
- "here or in another place" instead of "here or somewhere else": "somewhere else" can be read as somewhere else in the app.
- The page has no "Takes" heading (its title is the script's name), so the sheet says "at the top of your takes", not "on the Takes page".

---

## Accessibility

| Element | Label | Value / traits / hint |
|---|---|---|
| Row | "Split take in progress, 4 of 12 sentences recorded, yesterday" | Button. Hint "Opens the camera to carry on." With old words: "..., 4 of 12 sentences recorded, 1 with old words, yesterday". All: "Split take in progress, all 12 sentences recorded, today". Older: "..., 12 October". |
| Row's dots and pill | hidden (`.accessibilityElement(children: .ignore)` on the row with the label above) | |
| Row's Delete | the swipe action appears in the rotor's Actions as "Delete" (automatic) | |
| Delete dialog | system | |
| Saved sheet title | its text | `.isHeader` |
| Saved sheet dots | hidden | the title carries the count |
| Close camera | Close camera | hint "Your sentences stay saved." |
| Delete this Split take | Delete this Split take | hint "Asks before deleting." |

- **Order on the Takes page:** header, Listen, the Split take rows, unfinished takes, takes, Record, Split take.
- **Announcement** after a delete: "Split take deleted."
- **Touch targets:** the whole row is the target (74 pt tall); the dialog and sheet buttons are 50 pt or system.
- **Colour is never the only signal:** the detail line and the VoiceOver label carry the counts; the yellow dot's meaning is in the label.
- **Reduce Motion:** system transitions only.

## Dynamic Type and responsive behaviour

- **Up to xxxLarge:** the row keeps its layout; the title and detail wrap, the pill stays at the trailing edge, centred.
- **Accessibility sizes (AX1 to AX5, screen 5 at AX2):** the row stacks: title, detail, dots, then the pill under the dots at the leading edge. Use `dynamicTypeSize.isAccessibilitySize` to switch between an `HStackLayout` and a `VStackLayout` (`AnyLayout`), so the views keep their identity. Dots 6 pt tall at accessibility sizes, 10 pt under the detail, 14 pt above the pill.
- **The saved sheet:** its height follows the content; at accessibility sizes it grows up to `.large` and scrolls inside, buttons last.
- **Small phones (iPhone SE, 375 pt):** the dots get narrower (about 17 pt each for 12 sentences); nothing else changes.
- **Many sessions:** no cap; they push the takes down and the list scrolls (open question 8).

---

## Screen 6 (proposal): a mark on the Projects list

The brief's problem is that a half-done Split take is "not visible anywhere". The Takes page row fixes that one level down; the Projects list is where the app opens. The row of a script with sessions in progress gets one more footnote line, exactly like the as-built "1 unfinished take" mark: "2 Split takes in progress", `.footnote`, secondary, after the read time and before the unfinished mark. Drawn with the automatic list style as inset grouped (check against the build). Not in the brief: the CTO decides (open question 2).

---

## Design decisions to review

1. **The row is a sibling of the take rows** (body title, footnote detail, the same insets) with the light sentence dots of the old Carry on sheet, so one picture of the session appears in three places: the camera, the row and the saved sheet.
2. **A "Carry on" pill instead of a chevron.** The problem was users not knowing how to continue; the pill names the action. It is part of the row's button, so the whole row stays one big target.
3. **Split takes in progress sit above unfinished takes and takes**, newest touched first, with no section headers.
4. **Screen 2 keeps "No takes yet"** and adds one line on how a Split take becomes a take.
5. **The delete dialog copies the take dialog's pattern** (title, "This deletes ... (size).", one destructive button).
6. **The saved sheet replaces the Carry on sheet's place and skeleton**: dots, "saved" in the title, "Close camera" (not Save, not a bare Close that could mean "close this sheet"), and a destructive button that asks before deleting. Swiping it away returns to the camera, the safe choice.
7. **At accessibility sizes the row stacks** and the pill moves under the dots.
8. **A Projects list mark** (proposal only).

## Open questions

1. **The dock's "Split take" while a session is in progress.** It always starts a new session, as decided; a user who means to carry on may tap it and then see every dot gray. My recommendation: keep "Split take" for the walk and watch for it; if it happens, label it "New Split take" while this script has a session in progress (it fits in the dock on the XR and the SE).
2. **The Projects mark (screen 6):** add it? I recommend yes; it is one footnote line in the as-built pattern.
3. **The empty-state hint** "Carry on, then tap Finish to make your first take.": keep it, or only "No takes yet"?
4. **Delete message:** the as-built pattern "This deletes the 4 sentences you recorded (18 MB)." or the brief's "Its 4 recorded sentences, 18 MB, are deleted. This can't be undone."? The design uses the first, for one voice on the page.
5. **"Close camera"** as the saved sheet's primary button, and no "Keep recording" button (swipe down goes back to the camera). Enough for someone who tapped X by mistake?
6. **The day without "on"** in the row ("· 12 October") needs a sibling of `SplitTakeCopy.when`. Fine, or reuse "on 12 October"?
7. **When the session is created:** at the first Record (no empty session can ever be left behind) or as the camera opens (then deleted when it closes empty, plus a launch sweep for crashes)? A store question for the round's record, not a design one, but it decides whether the sweep is needed.
8. **Many sessions:** no cap or "Show more" in release 1. Fine?
9. **What counts as "touched"** for the order and the day: clip completed, Keep it and moving between sentences (as specified), or only recording?
10. **All sentences recorded and X:** the sheet says "Finish them into a video later"; should it offer **Finish** right there? I recommend no: the camera's panel already shows a prominent Finish in that state.
