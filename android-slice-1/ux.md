Android differences for slice 1 (Projects, New script, Script and the Takes shell): how each screen behaves on Android where the iOS code and Android 0018 leave the platform's part open, for keyboard, focus, loading, Select mode, the delete panel, the menu, TalkBack, font scale, wide screens, the Takes shell and the script's length.

# Slice 1 on Android: the UX differences

Related: [[spec]] (ui-designer, same folder: look, sizes, colours, mockups), [[brand]], [[product]], `sayfie-android/docs/decisions/0018-slice-1-scripts.md`, `0011-navigation-back-and-the-dark-theme.md`, `0004-the-lifecycle-and-where-state-lives.md`, `docs/reviews/android-builder-dry-run-2026-12-10.md` (findings B13, D5 to D13, D15), and the iOS design notes `design/projects-dark/ux.md`, `design/select-delete/ux.md`, `design/confirm-panel/spec.md`, `design/takes-dark/ux.md`.

**How to read this.** Behaviour only: what the user meets, what the screen reader says, what stays and what goes. Colours, sizes, radii and motion curves are the ui-designer's (`spec.md`). The iOS code at the pin (`ed16dfd1`) is the reference; where an iOS spec and the iOS code differ, the code was followed. What Android 0004, 0011 and 0018 already decide is not decided again; where I think a record is wrong, it is in "Disagreements". Every new word a user sees or hears is listed in section 12, so it can go wherever finding D2 puts the copy.

**The user.** A non-native English speaker writing or pasting their own script, often in short sessions between other things, who must never lose words. On Android they press Back far more casually than an iOS user taps a back button, and many type on a phone keyboard that hides half the screen.

---

## 1. Keyboard and the footer on the script form

**Decision.**

- **The footer follows the on-screen keyboard, not the focus.** The compact footer (count and "Hide keyboard") shows only while a field has focus **and** the on-screen keyboard is showing. In every other case the footer is the full one (count, read time, Share on the Script page, "Draft not saved", the long advice), exactly as `ScriptFooter.mode` decides with `isEditing` fed by "focused and keyboard showing".
- **Back with the keyboard open** closes the keyboard (the system does this first) and nothing else: the focus stays in the field, the caret stays, the footer turns full (Share appears on the Script page). A second Back leaves the page with the write, as Android 0018 decision 10 says. A tap on the focused field brings the keyboard back and the footer turns compact again.
- **The switch happens when the keyboard starts to move**, using where the keyboard is going, not where it is mid-animation, so the footer never flickers between the two forms while the keyboard slides.
- **"Hide keyboard"** clears the focus (Android 0018 decision 14); the keyboard goes down and the footer turns full.
- **A physical keyboard** (Bluetooth, a Chromebook, a foldable's cover keyboard) shows no on-screen keyboard, so the footer stays full while typing: count, Share, no "Hide keyboard" (there is nothing to hide). Typing works as usual. Keys:
  - Enter or Tab in the title moves to the body (the same as the keyboard's Next).
  - Enter in the body is a new line.
  - Tab in the body moves the focus out of the field to the next control; Shift+Tab goes back to the title. A tab character is never typed into a script.
  - Esc is the system's Back: it leaves the page with the write, like the Back gesture.
  - No app shortcuts (no Ctrl+S) in release 1.

**Why.** "Focused" and "keyboard showing" are one state on iOS and two on Android, and a "Hide keyboard" button with no keyboard on screen is a control that does nothing visible.

**iOS does.** `ScriptForm.footerMode` passes `focus != nil` as `isEditing`; on iOS the keyboard closes only when the focus goes, so the two never differ. iOS has no Back that closes the keyboard, and with a hardware keyboard the iOS footer stays compact, showing a "Hide keyboard" that hides only the shortcut bar.

```
Keyboard up, field focused          Back pressed once                 Back pressed again
+--------------------------+       +--------------------------+      Projects (or Takes),
| <  Script          Save  |       | <  Script          Save  |      words kept as draft
| Title|                   |       | Title|  (caret stays)    |
| ------------------------ |       | ------------------------ |
| body text...             |       | body text...             |
| ------------------------ |       |                          |
| 412 words · 3 min   [v]  |       | ------------------------ |
| [ on-screen keyboard   ] |       | 412 words · 3 min  Share |
+--------------------------+       +--------------------------+
 compact footer                     full footer
```

---

## 2. Focus and one-time effects per screen

**Decision.** Each effect below runs **once per page instance**. Turning the phone, resizing the window and coming back from the background never repeat it, and a page restored after process death does not run its opening effect again.

| Screen | Moment | Effect |
|---|---|---|
| New script | First opened (a fresh page, not a restored one) | Focus on the title; the keyboard opens with word capitalization (Android 0018 decision 13) |
| New script | Restored after process death (decision 11) | **No focus request.** The page shows the typed words with the keyboard down and the full footer; the user taps where they want to go on |
| New script, Script | The keyboard's Next in the title, Enter in the title, or a paste with line breaks | The line breaks become spaces (`ScriptTitle.withoutReturns`) and the focus moves to the body |
| New script | Save | Clear the focus first (keyboard down), then write, then land on the Takes page with the keyboard down. On failure the "Couldn't save" alert shows; after OK the focus is not requested again |
| Script | Opened | No focus request: the page is for reading first. Keyboard down, full footer with Share |
| Script | Save | Clear the focus (keyboard down), write, then announce "Saved." (section 7). The page stays |
| Script | "Discard changes" tapped | Clear the focus first, then show "Discard your changes?". On "Discard changes", the saved words return and "The saved script is back." is announced |
| Projects | Select mode entered | Announce the count ("Tap to select", or "1 selected" after a long press), section 7 |
| Projects | A pick changes | Announce the count ("2 selected", "None selected") |
| Projects | A delete worked | Announce "Project deleted." or "2 projects deleted." |
| New script, Script | A draft write fails | Announce "Draft not saved" once per failure (not again until a write has worked and failed again) |
| Takes shell | none | |

**Why.** A keyboard that jumps up over words the user came back to check hides them, and an effect repeated on a turn of the phone (a second announcement, the keyboard reopening) reads as a glitch.

**iOS does.** `NewScriptView` sets `focus = .title` in `onAppear`, which on iOS runs once per push (iOS starts again at Projects after a kill, so there is no restored page). Save sets `focus = nil` before writing on both pages. `ScriptView` asks for no focus. Announcements go through `AccessibilityNotification.Announcement`; the focus moves of Select mode use `@AccessibilityFocusState`.

---

## 3. Loading and a failed read

**Decision.**

- **Loading draws the frame only.** Until a screen's first state arrives from the store, it shows its top bar and the black page, and nothing that depends on the data: no cards, no "No projects yet", no fields, no footer, no count. No spinner: a local read answers in a frame or two, and a spinner would itself be the flash we are avoiding.
  - Projects: the top bar with "Projects" and the floating "New script" (it is in every Projects state, so it never pops in). No Select row.
  - Takes shell: the Back arrow only; the title, "Script" and the words arrive with the first state.
  - Script, and New script restored after process death: the top bar with Back and the title ("Script", "New script"); **Save hidden and no fields**. The fields appear already holding the stored words.
- **A screen never writes before its first read.** No autosave, no draft, no "Draft not saved" can come from the loading state, so a page cannot store empty fields over a script.
- **A read that fails** replaces the content (never the top bar) with the store-failed words of Android 0016: "Sayfie can't open your scripts." (heading), "They are still on this phone. Nothing was deleted.", then the `FailureReport` line for `openStore` ("Close Sayfie and open it again. If it keeps happening, restart your phone."). No button, as on the store-failed screen. Back works as usual. On Projects the floating "New script" is hidden in this state, and on Script and Takes "Save" and "Script" are hidden. One `failed` diagnostics line per failed read, with none of the script's words.
- **A failed read is never shown as "This script was deleted".** "Deleted" is only the store answering "no such script"; an error is the failure state above.
- **On a cold start the user should not see the Projects frame at all**: see "Disagreements" 2 (the splash should hold until the top screen's first state).

**Why.** "No projects yet" for a fraction of a second tells a user their scripts are gone, which is the worst thing this app can say, and a field that accepts typing before the stored words arrive loses one of the two.

**iOS does.** No loading state: SwiftData's `@Query` answers synchronously inside the view's first render, so Projects, Takes and Script draw with their data in the first frame. The views have no read-failure path (a failed fetch would show as an empty list). A missing script shows `EmptyState(ScriptCopy.deleted)`.

```
Projects, loading            Projects, read failed
+------------------------+   +------------------------+
| Projects               |   | Projects               |
|                        |   | Sayfie can't open your |
|                        |   | scripts.               |
|                        |   | They are still on this |
|                        |   | phone. Nothing was     |
|                        |   | deleted.               |
|                        |   | Close Sayfie and open  |
|          [+ New script]|   | it again. If it keeps  |
+------------------------+   | happening, restart...  |
                             +------------------------+
```

---

## 4. Select mode

**Decision.**

- **Two ways in:**
  1. The **"Select"** button in the Select row, as on iOS (shown from two cards, `SelectCopy.showsRow`).
  2. A **long press on a card**, the Android habit: it enters Select mode with that card already picked ("1 selected"), with the system's long-press haptic. Long press works only where the Select row would show (two cards or more); with one card it does nothing, and More is the way to delete it.
- **In Select mode** a tap or a long press on a card picks or unpicks it; More leaves the card and the empty or checked circle takes its place; the floating "New script" is hidden; the Delete dock rises (iOS behaviour, unchanged). The top bar stays as it is ("Projects"): no Material contextual action bar, because the Select row already carries the count and Cancel, and one app should not have two ways to show a selection.
- **Ways out:** Cancel in the Select row; Back; a delete that worked; a delete that leaves fewer than two cards also hides the row. Back in Select mode ends the mode, clears the picks and stays on Projects (Android 0018 decision 10).
- **Predictive back in Select mode:** the screen intercepts Back only while selecting (a handler enabled by the model's state), so during the gesture the system shows **no** back-to-home preview, as Android 0011 decision 8 requires. When the finger lifts, the mode ends with the same short exit Cancel uses; if the gesture is cancelled, nothing changes. Outside Select mode the system's preview plays as usual. See "Disagreements" 1.
- **The picks are not kept after process death**: Projects comes back at rest, nothing picked, nothing deleted.
- **Select and Cancel are one control at one place**: the button keeps its position and changes its word, so a TalkBack user's focus stays on it after the tap.

**Why.** Android users long-press list items to select them in Gmail, Photos and Files, so a list that ignores it feels broken, while the visible "Select" keeps the way in discoverable for everyone and reachable for TalkBack and Switch Access.

**iOS does.** The "Select" text button in the pinned Select row is the only way in (no long press; the card has no context menu). Cancel, the VoiceOver escape gesture and a successful delete end the mode. The gear is hidden in the mode (not in slice 1). Picks are kept by id, and a card that appears arrives unpicked (`selection.keep`).

---

## 5. The delete confirmation

**Decision.** Already decided by Android 0018 decision 15: the app's own bottom panel built on a Material modal bottom sheet, to `design/confirm-panel/spec.md`. Its behaviour:

- **Opens fully** at the height of its content (no half-open step), no drag handle (the iOS panel has no grabber).
- **Closing it always cancels**: Back (with Material's predictive-back preview of the sheet closing, which is a true preview here), a tap on the dimmed page, a drag down (Material's own threshold), or Cancel. None of these can delete.
- **Buttons and order**, words from `:core`:
  - Portrait, and at a font scale of 1.5 or more in any orientation: stacked, the destructive button first ("Delete project", "Delete 2 projects", with the trash glyph), **Cancel last**, at the bottom, where the Delete dock's button was, so a double tap cancels instead of deleting.
  - A short window (height under 480 dp, a phone in landscape) at a font scale under 1.5: side by side, **Cancel at the start, the destructive button at the end**, which is also Android's dialog order.
- **Title and message** never truncate: when they pass the panel's height cap they scroll and both buttons stay pinned (spec.md section 8).
- **No default button.** Nothing has input focus when the panel opens, so Enter on a physical keyboard deletes nothing; Esc is Back, which cancels.
- **After "Delete"**, the panel closes first, then the delete runs. On success: section 7's announcement, the mode ends. On failure: the panel is already gone, then "Couldn't delete" / "Nothing was deleted. Try again." / OK shows as an alert dialog, with the mode and the picks kept so Delete can be tried again.
- **A turn of the phone** keeps the panel open (the Activity is not recreated, Android 0004). **Process death** brings Projects back without the panel and with nothing deleted.

**Why.** A delete has no undo and no trash in Sayfie, so every quick way out must be the safe one and the destructive button must never sit where the user's thumb just was.

**iOS does.** `ConfirmPanel` over a scrim: title (header, focused after 400 ms), message, destructive then Cancel stacked; side by side (Cancel leading) when the height is compact and the size is not an accessibility size. Backdrop tap, swipe down (25% of the height or 500 pt/s) and the escape gesture cancel; Cancel carries `.cancelAction`. The failure alert waits until the panel is gone.

---

## 6. The card's More menu

**Decision.**

- **Content:** one item, **"Delete project"**, with the trash glyph (`ProjectCard.menu`). A Material dropdown menu anchored to the More button (Android 0018 decision 15).
- **Order rule for later items** (the Takes cards in wave 2): the items in `:core`'s order, destructive items last, after a divider when something non-destructive comes before them, as iOS `CardMoreMenu` does.
- **A destructive item is marked three ways, never by colour alone:** the verb "Delete" in its words, the trash glyph, and the destructive colour from the ui-designer. TalkBack reads the words, which say it.
- **Choosing "Delete project"** closes the menu, then opens the confirmation (section 5). Nothing is deleted from the menu itself.
- **Closing the menu:** Back, a tap outside, or choosing an item. Closing it with Back does not also leave or change Projects (Android 0011 decision 9).
- **Hidden in Select mode** (the circle takes its place, section 4).

**Why.** The menu holds one item today, but the order and marking rules are what keep the Takes cards' longer menu safe when it comes.

**iOS does.** A system `Menu` from the ellipsis, 44 pt square, label "More, <title>", hint "Delete this project."; destructive items get `role: .destructive` (red) and a divider before them.

---

## 7. TalkBack

**Decision.** The table maps every VoiceOver behaviour on these screens to its TalkBack form. Three rules sit under it:

1. **Announcements never use `announceForAccessibility`** (deprecated, and warnings are errors). Each screen has **one announcer**: a polite live region that is part of the screen, draws nothing, holds the latest announcement, and empties itself a few seconds later so a swipe never lands on stale words. The visible "Draft not saved" line is not a second live region, so nothing is spoken twice. The builder proves with TalkBack on the emulator that each announcement is spoken once; if the announcer is not spoken, stop and report (the fallback would be a visible Snackbar, which changes the design and needs the founder).
2. **Accessibility focus is never moved by code**: Compose has no supported way to move TalkBack's focus. Where iOS moves the focus, Android announces what the focus would have read, or relies on the new window's pane title.
3. **Every control is at least 48 dp to the touch** (Material's minimum, which Compose's Material components add on their own); the drawn size is the ui-designer's.

| VoiceOver on iOS | Where | TalkBack on Android | Status |
|---|---|---|---|
| Card label `ProjectCard.spokenName`: "My First Video, 30 sec to read aloud, Draft" | Projects card | The card is one merged node with that `contentDescription` (the middle dots are not read) | Carried |
| Card at rest: no hint | Projects card | `onClickLabel` "open": "Double-tap to open" | Added (TalkBack would otherwise say "activate") |
| No long press | Projects card | `onLongClickLabel` "select", only from two cards at rest: "Double-tap and hold to select" | Android only |
| Selected trait in Select mode | Projects card | `stateDescription` "Selected" or "Not selected", only in Select mode, so both states are spoken | Carried |
| Hint "Adds it to the selection." / "Removes it from the selection." | Card in Select mode | `onClickLabel` "add to selection" / "remove from selection" | Carried, reworded as a verb |
| Selection circle hidden | Card in Select mode | The circle has no semantics | Carried |
| "More, <title>", hint "Delete this project." | More button | `contentDescription` "More, <title>", role Button, `onClickLabel` "show options" | Label carried; hint reworded |
| More not in the tree in Select mode | Card | Not composed in Select mode | Carried |
| "Select", hint "Choose projects to delete." | Select row | Role Button, `onClickLabel` "choose projects to delete" | Carried |
| "Cancel", hint "Nothing is deleted." | Select row | Role Button, `onClickLabel` "end selection without deleting" | Carried, reworded |
| Focus moves to the count after Select | Select row | Announcer: "Tap to select" (or "1 selected" after a long press) | Focus move not carried; replaced by the announcement |
| Announcement "2 selected" / "None selected", high priority | A pick | Announcer, polite. TalkBack reads the card's new state first, then the count | Carried; priority not carried (Android has none) |
| "Delete", value "2 selected", hint "Asks before deleting.", dimmed with no pick | Delete dock | Role Button, `stateDescription` "2 selected", `onClickLabel` "see what will be deleted", disabled with no pick (TalkBack says "disabled") | Carried, hint reworded |
| Panel modal, title as header, focus on the title after 400 ms | Confirm panel | The sheet is its own window, so the page behind is out of reach; the sheet carries `paneTitle` = the panel's title (spoken when it opens); the title is a `heading`; order title, message, destructive, Cancel (side by side: Cancel, destructive) | Carried; the focus move is replaced by the pane title and the order |
| Escape gesture cancels the panel and Select mode | Panel, Projects | Back (Android 0018 decision 10) | Carried |
| Announcement "Project deleted." / "2 projects deleted." | After a delete | Announcer | Carried |
| Focus to "Select" after a delete in Select mode | Projects | Not moved | Not carried (rule 2) |
| Navigation titles are headers | Every top bar | The top bar's title has `heading` | Carried |
| Empty state title is a header ("No projects yet", "This script was deleted") | Projects, Script, Takes | `heading` | Carried |
| "No takes yet" (plain text, not a header) | Takes shell | Plain text | Carried |
| Field labels "Title", "Script"; placeholders "Give it a name", body hint | Script form | Each field's spoken name is "Title" or "Script"; the placeholder is read as the field's hint while empty. Spoken: "Title, edit box, Give it a name" | Carried |
| "Hide keyboard" (icon) | Compact footer | `contentDescription` "Hide keyboard" | Carried |
| "Share" (icon, ShareLink) | Full footer, Script | `contentDescription` "Share"; opens the system chooser | Carried |
| "Discard changes", hint "Brings back the saved script." | Draft band | Role Button, `onClickLabel` "bring back the saved script" | Carried, reworded |
| Announcement "Draft not saved" when a write fails | Script form | Announcer, once per failure | Carried |
| Announcement "Saved." | Script, Save | Announcer | Carried (Android 0018 decision 18 named it; this is the mechanism) |
| Announcement "The saved script is back." | Script, Discard | Announcer | Carried |
| Large Content Viewer on Select (`accessibilityShowsLargeContentViewer`) | Select row | None | Not carried: Android has no such viewer, and the row needs no text cap at Android's largest font scale (section 8) |
| "New script" read last, "Delete" read last in Select mode | Projects | `traversalIndex` puts the floating "New script" (and in Select mode the Delete dock) after the last card | Carried |
| Increase Contrast brightens the body text | Script form | The theme record's answer to high contrast (finding B10) | Owned by the theme record |
| Reduce Motion: fades instead of slides | Dock, pill, panel | With the system's "Remove animations" on, these appear and go without movement; the builder proves the Compose animations follow it | Carried, unproved |

**Voice Access** (Android's Voice Control): every control's name is its visible word ("tap Select", "tap Cancel", "tap Delete", "tap New script", "tap Save", "tap Script"), and a card's name starts with its title, so "tap My First Video" works (WCAG 2.5.3).

**Why.** TalkBack users need the same information at the same moments, and the two Android mechanisms that are stable for that are state on the node and polite live regions.

**iOS does.** Per row above, from `ProjectListView`, `SelectRow`, `DeleteDock`, `ConfirmPanel`, `CardMoreMenu`, `ScriptForm`, `ScriptView` and `select-delete/ux.md` section 8.

---

## 8. Large text (font scale to 2.0) and wide screens (600 dp and wider)

**Decision: large text.**

- "An accessibility size" is a font scale of 1.5 or more (Android 0018 decision 17). From there: the floating "New script" docks full width under the list; More (and the circle) sits at the card's top end; the compact footer keeps one thing beside "Hide keyboard" (the word count, or "Draft not saved" in its place); the long advice waits for the full footer; the confirm panel's buttons stack in every orientation and the trash glyph goes. All as on iOS, fed by the flag.
- **May be cut (one line, ellipsis at the end):** only the **collapsed top bar's title** (a long script title on Takes). The full title is in the expanded bar and in TalkBack's heading.
- **Must wrap, never cut:** card titles, read time and the marks line; the Select row's count (when it no longer fits beside Cancel, Cancel stays on the first line at the end and the count wraps under it, chosen by fit, as on iOS); every button's words ("Delete 2 projects", "Discard changes", "Keep editing"); the menu item; the empty state; the panel's title and message (they scroll past the cap); alert titles and messages; the draft band and its stale line; the footer's lines; the title field (up to three visible lines, then it scrolls inside itself).
- **One cap: the script form's footer** is drawn with the font scale limited to 1.5. It rides above the keyboard, and each line it grows hides a line of the script the user is typing. Nothing else is capped.
- **Top bar actions** ("Save", "Script") stay words, never icons. If the bar's title and the action collide, the title gives way (ellipsis), never the action.

**Decision: wide screens.** The column's width is the ui-designer's; its behaviour:

- One centred column (Android 0011 decision 18). The black page runs the full window.
- **The list scrolls from anywhere in the window**, the empty side margins included; the margins never hold a control and never take a tap.
- **The top bar spans the window**; its title lines up with the column's start edge.
- **The floating "New script" sits at the column's bottom end corner**, not the window's, so it stays next to the cards it belongs to. Docked (large text), it is as wide as the column. The Delete dock is as wide as the column on a black band the full width of the window.
- **The confirm panel** is centred, its content no wider than the column; the rule for stacked or side-by-side buttons is section 5's (window height, font scale).
- **The script form** keeps its fields and footer in the column; "Hide keyboard" and Share sit at the column's end edge.
- **A window that changes size** (split screen, freeform windows, unfolding) relayouts in place: no state, focus or typed word is lost (the Activity is not recreated, Android 0004).
- **A narrow window** (split screen under 360 dp) uses the same rules as large text: everything wraps, nothing is cut but the collapsed bar title.

**Why.** Android's font scale stops at 2.0 (and grows big text less than small text), well below iOS's AX5, so caps that iOS needs mostly fall away; the one that stays protects the only text that competes with the keyboard for the user's own words.

**iOS does.** The footer is capped at `accessibility1` (`.dynamicTypeSize(...accessibility1)`), the Select row's text at `accessibility3` with the Large Content Viewer; the floating primary docks and More moves to the top at accessibility sizes; the panel's buttons stack at accessibility sizes. iOS has no wide-window layout in these screens (iPhone only).

---

## 9. The Takes page as a shell

**Decision.** Until the takes slice, the Takes page shows:

1. The top bar: Back, the script's title (a large bar that collapses as the page scrolls, like Projects), and the **"Script"** text button, which opens the Script page.
2. **The header line**: the word count and read time (`ScriptCopy.count`, "412 words · 3 min to read aloud"). **Without the Listen disc**: Listen is its own slice (Android 0018 decision 2), and a disabled disc would promise something that is not there.
3. **"No takes yet"** and the hint **"Tap Record to make your first take."**, as Android 0018 decision 1 says.
4. Nothing else: no Record, no Select row, no cards.

On the hint: **keep it.** No slice 1 build reaches a user (the onboarding pages are not in wave 1 and "no build without it reaches a user", Android 0018 Consequences), the takes slice adds Record without touching this line or its tests, and a test written now never has to be rewritten. If a wave 1 build is ever handed to a tester outside the team, this decision has to be made again before it goes.

Loading and failure follow section 3; a deleted script shows "This script was deleted" with no "Script" button, as on iOS.

**Why.** The count line is the first proof, right after Save, that the script was kept and how long it is to say, which is worth having before takes exist.

**iOS does.** `TakesView`: a large title, "Script" in the bar, the header row with the count and the Listen disc, the Select row from two cards, the cards, "No takes yet" with `TakesCopy.emptyHint`, and the floating Record. A deleted script shows `EmptyState(ScriptCopy.deleted)` with no bar button.

---

## 10. The script's length

**Decision.**

- **The body holds at most 100,000 characters** (counted as the text's UTF-16 length). That is about 16,000 words, about four times what a 30-minute take can hold, so no real script meets it. Typing at the limit adds nothing.
- **A paste that would pass the limit is refused whole**: the field stays as it was, and the line below explains. Cutting a pasted script somewhere in the middle would keep a broken half without the user noticing.
- **The title holds at most 300 characters.** A longer paste is cut at 300 with no message: the title is a label, the field shows what it kept, and the clipboard still holds the whole text.
- **The words**, shown in the footer (both forms, above the long advice, with the same warning glyph) and spoken once by the announcer:
  - Typing at the limit: **"This script is full. Start a new script for the rest."** It stays while the body is at the limit.
  - A refused paste: **"Too long to paste into one script. Paste it in parts, into a few scripts."** It stays until the body next changes.
- **The rule lives in `:core`** (a pure function with its words and tests), so it can move to iOS unchanged; see the open question.

**Why.** On Android a share goes through a binder transaction of about 1 MB and a database row is read through a cursor window of about 2 MB; with the draft beside the body, 100,000 characters stays under both with room even in the worst encoding (3 bytes per character), and it keeps the text field responsive.

**iOS does.** No limit. `ScriptLength.ceiling` (4,000 words) only shows the long advice ("Long script. A take is at most 30 minutes; split it into a few scripts."), which Android keeps as it is.

---

## 11. Edge cases, by severity

| # | Severity | Case | What happens |
|---|---|---|---|
| 1 | High | Typing into the Script page, or a restored New script, before its words have loaded | Impossible: the fields appear only with the stored words (section 3) |
| 2 | High | The debounced write and the leaving write of New script both make a row | One page makes one project: the page has its id before its first write and every write goes through one lane (finding D5); the user never sees two cards for one page |
| 3 | High | A write from the leaving page after Save | None: after Save the page writes nothing more (iOS `isClosing`), so Save's title and body are what stays |
| 4 | High | A read error shown as "deleted" or as "No projects yet" | Never: section 3's failure state |
| 5 | High | The script's text reaches an autofill service | Both fields are excluded from autofill (`importantForAutofill` no, no content type), because an autofill service can be a third-party app and no script leaves the phone unless the user sends it |
| 6 | Medium | Two quick Backs on New script with the keyboard up | First closes the keyboard, second writes and leaves (Android 0018 acceptance 7); the words are kept either way |
| 7 | Medium | Back during the panel's opening | Closes the panel; nothing is deleted |
| 8 | Medium | Turning the phone with the menu, panel or an alert open | It stays open (the Activity is not recreated) |
| 9 | Medium | Process death in Select mode or with the panel open | Projects returns at rest; nothing is deleted |
| 10 | Medium | A card appears or goes while selecting | Picks are kept by id; a new card arrives unpicked; a card that goes drops out of the count |
| 11 | Low | "Hide keyboard" tapped with TalkBack on | The button goes with the compact footer and TalkBack's focus moves on by itself; the full footer's count is in the same place |
| 12 | Low | Landscape phone with the keyboard up | The title field and the band scroll with the content, so the body keeps visible lines above the compact footer |
| 13 | Low | A paste of a whole script into the title | Line breaks become spaces, the title is cut at 300, the focus moves to the body; the clipboard still holds the script |

---

## 12. Words (new on Android, or used in a new place)

All English; each goes wherever finding D2 puts the screens' copy. TalkBack says "Double-tap to" before an `onClickLabel` and "Double-tap and hold to" before an `onLongClickLabel`, so those are verb phrases in lower case.

| Where | Words | Kind |
|---|---|---|
| Projects card at rest | open | `onClickLabel` |
| Projects card, two cards or more | select | `onLongClickLabel` |
| Card in Select mode | add to selection / remove from selection | `onClickLabel` |
| Card in Select mode | Selected / Not selected | `stateDescription` |
| More button | show options | `onClickLabel` |
| Select | choose projects to delete | `onClickLabel` |
| Cancel in the Select row | end selection without deleting | `onClickLabel` |
| Delete dock | see what will be deleted | `onClickLabel` |
| Draft band's "Discard changes" | bring back the saved script | `onClickLabel` |
| Footer, body at its limit | This script is full. Start a new script for the rest. | Visible and announced |
| Footer, paste refused | Too long to paste into one script. Paste it in parts, into a few scripts. | Visible and announced |
| A failed read (Projects, Script, Takes) | "Sayfie can't open your scripts." / "They are still on this phone. Nothing was deleted." / `FailureReport` `openStore` | Reused from Android 0016 |
| Announcer | "Tap to select", "1 selected", "2 selected", "None selected", "Project deleted.", "2 projects deleted.", "Saved.", "The saved script is back.", "Draft not saved" | Reused from `SelectCopy`, `SelectionDeleteCopy`, `ScriptCopy` |

Every failure sentence on Android says "phone", never "iPhone" (Android 0015 already does this for `FailureWords`).

---

## 13. What the record that completes slice 1 needs from this note

For Gilfoyle, so the builder does not guess (finding D14):

- `ProjectsViewModel`: a long-press event, a loading and a failed state in `ProjectsUiState`, and the announcer's text.
- `NewScriptViewModel`, `ScriptViewModel`: "editing" fed by focus **and** keyboard visibility (section 1), not focus alone; a loading and a failed state; the one-time effects of section 2 with their acknowledgement; the announcer's text; the length rule's two states.
- `TakesUiState`: the count line, a loading and a failed state.
- The splash hold's end condition (Disagreements 2).

---

## Disagreements

1. **Android 0018 decision 10, "Predictive back stays on for all of them".** True for New script and Script (the write happens as the screen leaves), not for Projects in Select mode: there Back does not leave, so the system's back-to-home preview would show a destination the gesture never reaches. Android 0011 decision 8 already says a screen that intercepts Back turns the preview off while it intercepts; that rule should win for Select mode (finding D13). Section 4 follows 0011.
2. **Android 0016 decision 7 ends the splash at `Ready`.** Projects' first read starts only after `Ready`, so a cold start shows Projects without its cards for a frame or two, which is the flash 0016's own alternatives section rejected, and it puts 0016 acceptance 10 ("the first frame is the Projects screen, not a blank") at risk. I recommend the hold lasts until the top screen of the stack has its first state (Projects on a cold start, the restored screen after process death), still within the splash and with no screen of ours. Section 3's frame-only state stays as the net for every other entry.
3. **Android 0018 decision 14, "With a field focused the footer is the compact one".** As written it shows "Hide keyboard" with no keyboard on screen (after Back, or with a physical keyboard). Section 1 makes it "focused and the on-screen keyboard showing"; the Contract's `onFocus(hasFocus)` needs the keyboard's visibility beside it.

## Open questions for the founder

1. **Should the script length limit (section 10) be on both platforms, or Android only?** I recommend **both**: the same 100,000 characters and the same words on iOS through a small `SayfieCore` round, because Sayfie promises the same behaviour on both phones, a script that size also slows the iOS editor, and nobody writing for a 30-minute take ever meets it. Android only is safe too, since no script moves between the two apps.
