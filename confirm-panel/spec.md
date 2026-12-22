Confirm panel UI spec (2026-11-30): one Sayfie bottom panel, drawn by the app so it is the same on iOS 18 and iOS 27, flush with the bottom edge over the scrim; it replaces all 12 `confirmationDialog`s (title, message, one destructive button, Cancel), and the Record sheet moves onto the same surface.

**Status: proposed, waiting for the founder's approval.** Option B, the founder's choice. Drawn as HTML mockups rendered to PNG at 3x (no pen.dev, no `.pen` file opened; nothing in `repo/` changed).

# Confirm panel - spec for engineers

Related: [[brand]], `design/onboarding/` [[spec]] (the same mockup method), `design/select-delete/` (the Delete dock, the selection copy), `design/takes-dark/` (the Record sheet as built), `design/day-one/` (Replace and Delete Day 1), `design/storage-privacy/` (the Storage page's dialogs).

---

## 1. Files

| What | Where |
|---|---|
| Exports, 3x (1242 x 2688 for the XR) | `design/confirm-panel/exports/*.png` |
| Tokens, type scale with AX5 sizes, the pages behind, `confirmPanel` and `recordPanel` | `design/confirm-panel/mockup/lib.mjs` |
| Screens, the copy used, the anatomy and the board | `design/confirm-panel/mockup/screens.mjs` |
| Rebuild (`node design/confirm-panel/mockup/build.mjs [id-prefix]`, about 30 s) | `mockup/build.mjs`, `style.css`, `html/` |
| SF Symbols: checks every name with `NSImage(systemSymbolName:)` (all 18 exist) and renders the glyphs (`swift design/confirm-panel/mockup/symbols.swift`) | `mockup/symbols.swift`, `mockup/assets/symbols/` |
| Contrast (`python3 -I design/confirm-panel/mockup/contrast.py`) | `mockup/contrast.py` |
| Fonts (from `sayfie-app/Sayfie/Resources/Fonts`, via `design/onboarding/`), the take photos (from `design/select-delete/` and `design/storage-privacy/`) | `mockup/assets/` |

Read from the app (tf-main, `9eadad3`): `RecordChoiceSheet.swift`, `SheetBar.swift`, `DebugSheet.swift`, `EditButtonStyle.swift`, `DeleteDock.swift`, `DarkCardButtonStyle.swift`, `FloatingPrimary.swift`, `Theme.swift`, `Theme+Type.swift`, the asset catalog's colour sets, and the copy types `TakeLabel`, `SelectionDeleteCopy`, `SplitSessionCopy`, `DayOneCopy`, `RecordChoice`.

## 2. Exports

| # | Export | Shows |
|---|---|---|
| 00 | `00-board-panels-and-contrast.png` | 1, 2 and 5 side by side (XR), every contrast pair measured |
| 01 | `01-delete-project-projects-xr.png` | Delete "My First Video"? over Projects |
| 02 | `02-delete-take-takes-xr.png` | Delete Take 1? over the Takes page (the case the founder saw at the top on iOS 27) |
| 03 | `03-delete-selection-takes-select-xr.png` | Delete 3 takes? over Select mode; the Delete dock is under the panel and Cancel sits exactly where the dock's Delete was |
| 04 | `04-day-one-replace-xr.png` | Replace your Day 1 video? (the one action that is not a plain delete: no trash glyph) |
| 05 | `05-record-panel-long-list-xr.png` | The Record panel over a long, scrolled takes list: it reaches the bottom edge, nothing of the list shows under it |
| 06 | `06-delete-take-402x874.png` | Delete take on a current iPhone (402 x 874, Dynamic Island): the same panel, the same 247 pt |
| 07a | `07a-delete-project-ax5-xr.png` | Delete project at AX5: everything fits, the panel is 571 pt, nothing scrolls |
| 07b | `07b-longest-message-ax5-xr.png` | The longest message the app has (a mixed pick on Storage) at AX5: the words scroll, the buttons stay pinned, hairline and scroll indicator shown |
| 07c | `07c-longest-message-ax5-scrolled-xr.png` | The same, scrolled to the end |
| 08 | `08-delete-take-landscape-xr.png` | Delete take in landscape: a 480 pt column, Cancel and Delete side by side |
| 09 | `09-anatomy-delete-take-xr.png` | The panel part by part, with tokens and sizes |

---

## 3. Decisions (one line each)

- **Destructive role: `.edit(.destructive)`, not a filled red.** Measured: white on `rec` is 3.73 and `accentInk` on `rec` is 4.24, both fail 4.5 for 15 pt bold words, while `rec` words on `camBg` pass at 4.66. It is also the exact button the user just tapped in the Delete dock and on the unfinished take card, so it reads as "the destructive one" in this app's own language.
- **Trash glyph on every Delete; none on Replace.** The glyph says what happens and gives a second cue beside colour (red outline vs grey face). Replace deletes the old Day 1 video but its verb is not Delete, so a trash would contradict the words. Hidden at accessibility sizes so the words keep the width.
- **Cancel: a full-width `.edit(.secondary)` button under the destructive one, not SheetBar's top-left Cancel.** Three reasons: it is where iOS 18's action sheet put Cancel, so XR users keep their muscle memory; both choices are 44 pt targets in thumb reach; and Cancel lands at y 810 to 854 on the XR, exactly where the dock's Delete was, so a double tap cancels instead of deleting. A confirmation's title (up to about 45 characters) would also collide with a top-left Cancel in a centred bar.
- **The Record and Debug panels keep SheetBar's Cancel top-left.** They are choosers whose rows are the actions; a Cancel at the bottom would read as a third row. The family rule: a confirmation ends with Cancel, a chooser starts with it. (Open question 1.)
- **Default:** no button is the default action, so Return never deletes. Cancel takes `keyboardShortcut(.cancelAction)` (Escape, Command-period).
- **Backdrop tap, swipe down and the VoiceOver escape (two-finger Z) all cancel.** None of them can confirm, so every quick way out is the safe one, as with the system action sheet.
- **VoiceOver:** focus lands on the title on appear; the panel is announced as modal (`.isModal`), the backdrop is hidden from VoiceOver; order title, message, destructive, Cancel (landscape: Cancel, destructive, the visual order).
- **Reduce Motion:** the panel slides up and the scrim fades in; with Reduce Motion both only fade (the brand's "reduced motion uses opacity", and DeleteDock's own `reduceMotion ? .opacity : .move(edge: .bottom)`).
- **Height:** the content's height, plus the bottom safe area filled with `camBg`; at most the screen minus the top safe area minus 24 pt, past which the words scroll and the buttons stay pinned.

---

## 4. Tokens and type (all built; one new value, the scrim's use)

| Token | Value | Used for |
|---|---|---|
| `scrim` | black 55% (built token) | The backdrop over the whole screen, status bar area included |
| `camBg` | #1A1A1A | The panel, and the bottom safe area under it |
| `camLine` | white 16% | The panel's 1 pt top edge; the hairline over the pinned buttons while the words scroll |
| `camText` | #FFFFFF | Title; Cancel's words; Record rows' titles; SheetBar title |
| `camText2` | white 79% | Message; Record rows' details and chevrons |
| `camControl` | white 18% | Cancel's face; Record rows' faces |
| `rec` | #E1573A | The destructive button's 1 pt outline, words and glyph |
| `accent` | #F0B449 (Increase Contrast #FFC766) | The Record panel's SheetBar Cancel; Full take's disc |
| `accentInk` | #2E2008 | Full take's glyph |
| `Theme.radius` | 8 | Panel top corners, buttons, rows |

| Style (Theme) | Size at Large / AX5 | Where |
|---|---|---|
| `headline` | 20 / 55 (Bricolage semibold, title3) | Panel title, header trait |
| `subheadlineMedium` | 15 / 49 | Message; SheetBar Cancel |
| `subheadlineBold` | 15 / 49 | Both buttons (EditButtonStyle `.large`); Record rows' titles |
| `barCompact` | 16, capped by SheetBar | Record panel title |
| `captionMedium` | 12 / 43 | Record rows' details |

The `camLine` top edge is new on a sheet surface (the dock uses it the same way). Why: the panel against the dimmed page is 1.21 : 1 and against a dimmed card 1.13 : 1; the hairline raises the edge to 1.85 : 1. WCAG asks nothing here, but on a black app the panel's top otherwise melts into the cards behind it.

---

## 5. ConfirmPanel (new component)

Geometry on the XR at Large (export 09). All measures in pt.

| Part | Spec |
|---|---|
| Panel | `camBg`, full screen width, bottom edge flush with the screen's (runs under the home indicator), no side margin. `UnevenRoundedRectangle` top corners 8, bottom 0 (the display's corners clip it). 1 pt `camLine` inset along the top edge. Padding 20 top, 16 leading and trailing (the sheets' inset, SheetBar's 16) |
| Title | `headline`, `camText`, leading, wraps freely, `.isHeader`. VoiceOver's first focus |
| Message | 6 under the title. `subheadlineMedium`, `camText2`, leading, wraps freely |
| Destructive | 20 under the message. `Button(button, systemImage: glyph)` in `.edit(.destructive)` (`.large`: min 44 tall, full width, 1 pt `rec` outline, `rec` words, glyph 18 semibold 8 before the words). Label `.titleOnly` at accessibility sizes. Pressed: opacity 0.7, as built |
| Cancel | 8 under the destructive one. `Button("Cancel")` in `.edit(.secondary)` (`camControl` face, `camText` words), `.keyboardShortcut(.cancelAction)` |
| Bottom | 8 under Cancel, then the bottom safe area (34 on the XR and 402 x 874), all `camBg`. A phone with no bottom inset gets 16 instead of 8 + 0 |
| Resulting height | 228 (one-line message, 01) or 247 (two lines, 02 to 06) on the XR |

Inputs: `title`, `message`, `button` (all from the existing copy types, unchanged), `glyph: String?` (`"trash"`, or nil for Replace), `onConfirm`. Cancel's word is "Cancel" (`DayOneCopy.cancel`, `RecordChoice.cancel` already hold it).

### 5.1 The 12 call sites

All keep their copy and their action; only the presenter changes.

| Call site | Title / button | Glyph |
|---|---|---|
| `ProjectListView` (More) | `Delete "<title>"?` / Delete project | trash |
| `ProjectListView` (Select) | `SelectionDeleteCopy.projects` | trash |
| `TakesView` take | `TakeLabel.deleteTitle` / Delete take | trash |
| `TakesView` Split take | `SplitSessionCopy.deleteTitle` / `.deleteButton` | trash |
| `TakesView+Select` | `SelectionDeleteCopy.takes` | trash |
| `TakesView+DayOne` replace | `DayOneCopy.replaceTitle` / `.replaceButton` | none |
| `TakesView+DayOne` delete | `DayOneCopy.deleteTitle` / `.deleteButton` | trash |
| `SplitTakeSheets` (inside a sheet) | `SplitSessionCopy.deleteTitle` / `.deleteButton` | trash |
| `StorageView` Split take | `SplitSessionCopy` | trash |
| `StorageView+Select` selection | `SelectionDeleteCopy.storage` | trash |
| `StorageView+Select` take | `TakeLabel.deleteTitle` / Delete take | trash |
| `StorageView+Select` Day 1 | `DayOneCopy.deleteTitle` / `.deleteButton` | trash |

## 6. The Record panel (RecordChoiceSheet on the new surface)

Same surface as 5 (`camBg`, flush, top corners 8, `camLine` top edge, scrim, same presenter, same dismiss rules, same VoiceOver and Reduce Motion rules). Content as built: `SheetBar` (Cancel leading in `accent` `subheadlineMedium`, "Record" centred in `barCompact`, 44 tall, 16 sides), then the two rows (8 top, 8 apart, 16 sides, min 60, `camControl`, radius 8, the 32 disc, the chevron gone at accessibility sizes), then 16 and the bottom safe area in `camBg` (export 05: 230 pt on the XR). The `.height` detent, `presentationBackground` and `presentationCornerRadius` go: the floating iOS 26 sheet and the strip of list under it (problem 2) go with them. At the height cap, SheetBar stays pinned and the rows scroll. The Debug sheet may move too, but it is debug-only and nothing requires it.

## 7. How it is presented (engineering notes, to verify on device)

- **Per call site, not a root overlay.** One modifier, for example `.confirmPanel(item:)` / `.bottomPanel(isPresented:)`, built on `fullScreenCover` with `.presentationBackground(.clear)`, presented inside `Transaction(disablesAnimations: true)` so the system slide never runs; the panel and scrim animate themselves on appear and before dismiss. A root overlay would draw under `SplitTakeSheets` (that confirmation is presented from inside a sheet). Fallback if the transparent cover misbehaves on iOS 18: a `UIViewController` with `.overFullScreen` and no transition, hosting the same SwiftUI view.
- **Present from the page, not the Delete dock.** Three selection dialogs hang off `DeleteDock`, which leaves the hierarchy when Select mode ends after the delete. Move them to the list or page view.
- **Sequence the failure alert.** "Couldn't delete" must present after the cover is gone (its `onDismiss`), or it is dropped.
- **Motion.** In: panel from `offset(y: height)` to 0 with `.smooth(duration: 0.3)`, scrim opacity 0 to 1 in step. Out: 0.2 s ease-in, then dismiss. Reduce Motion: opacity only, 0.2 s both ways. No haptic (the system dialog has none).
- **Swipe down.** A drag on the panel follows the finger downward (upward is resisted, at most 8 pt); release past 25% of the panel's height or faster than 500 pt/s cancels, otherwise it springs back. No grabber, as the built sheets hide theirs.
- **VoiceOver.** Panel container `.accessibilityElement(children: .contain)`, `.accessibilityAddTraits(.isModal)`, `.accessibilityAction(.escape) { cancel() }`; scrim `.accessibilityHidden(true)`; title focused with `@AccessibilityFocusState` once the panel has appeared (focus set before the cover settles can be lost: check on the XR).
- **Testing.** The pure parts (glyph per kind, landscape layout switch, height cap) belong in `SayfieCore`; one UI flow per presenter path (a page, the dock, inside a sheet) is enough. `XCUITest` used to find these as `app.sheets` on iOS 18 (memory note "device check queries on iOS 18"); those queries change to identifiers on the panel's buttons.

## 8. Dynamic Type (exports 07a to 07c)

- Everything scales with its text style; the panel grows with its content.
- The cap is the screen minus the top safe area minus 24 (828 on the XR), so a strip of the dimmed page always shows and the panel still reads as a panel.
- Past the cap, **the title and message scroll; both buttons stay pinned** with 12 above them, and a `camLine` hairline appears on the buttons' top edge while words run under it (as the onboarding bar and the dock do). Cancel can never scroll out of reach.
- Delete project at AX5 (07a) fits at 571 pt. Only the longest messages scroll at AX5, for example Storage's mixed pick (07b, 222 pt of overflow).
- Buttons wrap their words and grow. **Proposed:** 8 pt vertical padding inside `EditButtonStyle` at accessibility sizes (drawn in 07); as built, two-line words touch the outline. This touches every large button, so it is the founder's call (open question 2).

## 9. Landscape (export 08)

The surface stays full width and flush (nothing of the list shows below or beside it at the bottom), but the content sits in a column at most 480 wide, centred inside the safe area. Below the message the two buttons sit side by side, **Cancel leading, destructive trailing** (the iOS alert's order), each half the column less 4. At accessibility sizes they stack again, as in portrait. Bottom: 8 + the 21 pt landscape inset. The XR panel is 163 pt of 414.

## 10. Contrast (contrast.py, on the board)

Every text pair passes: title 17.40, message 11.16, destructive words 4.66 (needs 4.5, the narrowest), Cancel words 9.86, Record Cancel 9.39 (11.28 Increase Contrast), row details 6.89. Non-text: the destructive outline 4.66, Full take's glyph 8.54. Information only: Cancel's face against the panel 1.77 (its words identify it), Delete pressed 2.90 (transient), the panel edge 1.21 / 1.13, the hairline 1.85.

---

## 11. Where the brief is weak, or wrong

1. **"Full width, no side margin" holds for portrait only.** In landscape full-width buttons would be about 800 pt long; I kept the flush surface and capped the content at 480 (section 9).
2. **"Identical because the app draws it" is true of the panel, not of the presenter.** `fullScreenCover` is still Apple's container; its transparent background and the disabled transition must be checked on the XR (iOS 18) and on iOS 27 before the 12 sites move. This is the biggest risk in the change.
3. **The dock and the Split take sheet are awkward hosts** (section 7): one leaves the hierarchy mid-delete, the other is itself a sheet. The brief treats the 12 sites as one swap; three of them need the presentation moved.
4. **Two Cancel placements in one family.** I think it is right (section 3), but it is a real inconsistency the founder should accept knowingly.
5. **Red for destructive** is listed in `brand.md` as an open consistency issue (red reserved for recording). The app already uses `rec` for its destructive role in `EditButtonStyle` and `DeleteDock`, so this panel adds no new use; I did not reopen it.
6. **Small:** `EditButtonStyle`'s doc comment says radius 4; the code uses `Theme.radius` (8). The panel follows the code.

## 12. Open questions

1. Keep the Record panel's Cancel top-left (my recommendation), or move it under the rows so every panel ends with Cancel?
2. Add 8 pt vertical padding to `EditButtonStyle` at accessibility sizes, app-wide (recommended), or only in this panel?
3. Move the Debug sheet onto the panel too, or leave it (debug-only)?
