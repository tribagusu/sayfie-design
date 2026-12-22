UI spec for select-and-delete on Projects and Takes (revised for the founder on 2026-10-18): the floating primaries ("+ New script" and Record, one 52 pt size), the Select row in plain saffron text at rest and pinned, Select mode (circles in More's slot, the selected ring, the count, the Delete dock), the summed confirmations, the empty pages (the sample now made at first launch) and AX5, with every measure, token, measured pair, state and responsive rule.

# Select and delete: UI spec

Written by the ui-designer on 2026-10-18 from [[brief]] (`design/select-delete/brief.md`) and the founder's nine decisions (`eng/decisions.md`, "2026-10-18: Select and delete on Projects and Takes, the primary buttons floating"), beside [[ux]] (`design/select-delete/ux.md`). **`ux.md` owns behaviour, states and words; this file owns geometry, tokens and pairs.** I read `ux.md` mid-round and aligned with it; what still differs is in section 16. **Revision 1 (2026-10-18, the founder, relayed by the coordinator), drawn in every export:** Select and Cancel are plain saffron text with no face; the count is `camText2`; both floating buttons are 52 tall with the same type and padding; the sample script is made at first launch, so "Try the sample script" leaves the app and the empty Projects page shows only after every project is deleted (09a redrawn, 09a-alt removed). Gilfoyle's calls in `cto-review.md` are drawn too (the bar keeps its own hairline when the row pins; the ring and the check together). **Revision 2:** the empty Projects message is `ux.md`'s ("Tap New script to write or paste what you want to say."), and the Select row shows only from two cards up (board B draws the one-card first launch). Models: `design/edit-page/spec.md` (surfaces, tokens, the component scale), `design/projects-dark/` and `design/takes-dark/` (the pages as built), `design/listen-dark/spec.md` section 10 (the Projects bar), record 0063 (radius 8, marks 4, pictures 6; round only for discs and dots; red only as text or an outline). Nothing in `repo/` changed.

---

## 1. Files and tool

**Tool: the pen.dev CLI worked** (`pen interactive`, headless, on the Mac mini). No HTML fallback was needed. `select-delete.pen` is a new file, built from an empty document by the scripts below. No other `.pen` file was opened, copied or edited: the SHA-256 of the 13 other `.pen` files in the workspace was taken during the round and checked at the end (unchanged).

| Path | What it is |
|---|---|
| `design/select-delete/select-delete.pen` | The design file: the board and 13 screens, each frame named after its export |
| `design/select-delete/scripts/make.sh` | Rebuilds the `.pen` and every export from nothing (`sh design/select-delete/scripts/make.sh`, about a minute) |
| `design/select-delete/scripts/*.js` | `lib.js` (tokens, scale, cards, the circle, the Select row, the floats, the Delete dock, the system action sheet), `pages.js` (the two page builders and the story's takes), `dlg.js` (the dialogs' words, from `ux.md` 7, and the empty Projects words), the screens in `s00.js` (board), `s01.js`, `s02.js`, `s03.js` (03, 04), `s05.js` (05, 06), `s07.js` (07, 08), `s09.js` (09a, 09b), `s10.js` (10a, 10b); `run.mjs` drives `pen interactive` |
| `design/select-delete/scripts/contrast.py` | Every ratio in this file, computed from the asset catalog's values (WCAG 2.x, white alphas composited on the named surface) |
| `design/select-delete/images/` | Stand-in pictures for the thumbnails (copied from the takes-dark and projects-dark rounds) |

### Exports (2x: 828 x 1792 for 414 x 896 pt, iPhone XR, iOS 18 chrome)

| File | Shows |
|---|---|
| `exports/00-board.png` (5600 x 4800) | A the floating primaries (one size, pressed, over a card, the bottom inset; capsule and round not chosen), B the Select row (at rest on both pages, none with one card (the first launch), pinned, Select mode with none and two picked, pinned in Select mode, the AX cap, the two-line fallback on a 375 pt phone; uncapped not chosen), C the circle on every card kind (4x anatomy, empty and checked on project, take and Split take cards, pressed, the unfinished card in Select mode and while kept; no ring and a camText3 ring not chosen), D Delete (enabled, disabled, pressed, the hairline over cards, AX5; floating and saffron Delete not chosen), E five confirmations, F the pairs |
| `exports/01-projects-at-rest.png` | Projects, eight scripts ("My First Video" is the sample made at first launch), "Select" above the first card, "+ New script" floating |
| `exports/02-projects-scrolled-pinned.png` | Projects scrolled to the end: the inline title, the Select row pinned, the last card 12 above the float |
| `exports/03-projects-select-two.png` | Select mode, "Practice: Ordering Coffee" and "My First Video" picked, the Delete dock (hairline: cards pass under it) |
| `exports/04-projects-confirmation.png` | 03 with the summed confirmation (system action sheet, dark) |
| `exports/05-takes-at-rest.png` | Takes: the header line with Listen, the Select row, the Split take in progress and Take 5 to Take 1, Record floating |
| `exports/06-takes-scrolled-pinned.png` | Takes with nine takes, scrolled 236 pt: the row pinned under the bar with Back, the inline title and Script |
| `exports/07-takes-select-three.png` | Select mode: the Split take, Take 4 and Take 1 picked; Listen and Script at 45%; the Delete dock (no hairline: the list ends above it) |
| `exports/08-takes-confirmation.png` | 07 with the summed confirmation |
| `exports/09a-projects-empty.png` | The empty Projects page, which now shows only after every project was deleted: the empty words and the floating "+ New script"; no sample button |
| `exports/09b-takes-empty.png` | The empty Takes page: no Select row, Record floating |
| `exports/10a-projects-select-ax5.png` | Projects at AX5 in Select mode, scrolled, the row pinned |
| `exports/10b-takes-select-ax5.png` | Takes at AX5 in Select mode, scrolled, the row pinned |

**How to read the mockups.** The status bar, the bar, the action sheet and the home indicator are drawings of iOS 18's. Glyphs are Lucide stand-ins (`circle-dot` for `record.circle`, `trash-2` for `trash`, `file-text` for `text.document`, `columns-3` for the Split badge's `rectangle.split.3x1.fill`); **the build keeps the SF Symbols named in this file.** Inter stands in for SF Pro on system surfaces. The faces in the thumbnails are stand-in photos.

---

## 2. What changes against the pages as built

| Part | Today (`ProjectListView`, `TakesView`) | This round |
|---|---|---|
| New script | "+" in the bar, the bar's only item | **Floating at the bottom right**, "+ New script", **161 x 52** (section 6). The bar is empty on Projects |
| Record | Docked, full width (374 x 44), the list ending above it | **Floating at the bottom right**, **129 x 52**: the same height, type and padding as New script, the width following the label |
| The sample script | "Try the sample script" in the empty Projects page's dock, the first launch's primary | **Made automatically at first launch** (the founder): "My First Video" is the first project. "Try the sample script" leaves the app. Assumption, not yet confirmed: it is made once, and a deleted sample does not come back |
| Empty Projects page | The first launch: tile, words, the docked pair | Only after every project is deleted: tile and words, **no buttons in it**, "+ New script" floating (09a) |
| Select | None | **The Select row** (from two cards up), the cards' section header: plain saffron "Select" right above the first card at rest, pinned under the bar once the list scrolls (section 7) |
| Select mode | None | Select becomes Cancel (plain text); the count at the left in `camText2`; every "..." becomes the selection circle in the same slot; a picked card gets the accent ring; the float hides; the **Delete dock** rises (sections 8 to 10) |
| Unfinished card in Select mode | (n/a) | Keep and Delete hide, the card shrinks to 80, the circle takes the trailing slot (section 8.4) |
| Listen and Script in Select mode | (n/a) | 45% and disabled; Back works |
| Swipe to delete | On project, Split take and take cards | **Removed** from all three (decision 4) |
| One confirmation | One dialog per item | One summed dialog for the pick (section 11); one card keeps today's dialog |
| Unchanged | | The cards (sizes, words, marks, pictures, the pressed face), the header line, the bar's look and hairline, the dialogs' system look, More's menus and their single dialogs, the empty Takes words |

## 3. Surfaces and tokens

**No new token, no new colour.** The pages are `black`; cards `camBg`; faces `camControl` (white 18%: #2E2E2E over black, #434343 over `camBg`).

| Token | Value | Role in this round |
|---|---|---|
| `black` | #000000 | Pages, the bar, the pinned Select row, the Delete dock, the AX dock; the floats' shadow (at 50%) |
| `camBg` | #1A1A1A | Cards |
| `camControl` | white 18% | The pressed card (#2E2E2E), the Listen disc, `IconTile`, the script tile (#434343). **Not** behind Select or Cancel |
| `camLine` | white 16% | The bar's own 1 px hairline (kept when the row pins), the dock's top edge while cards pass under it |
| `camText` | white | Card titles, "No projects yet", "No takes yet" |
| `camText2` | white 79% | **The count** ("2 selected") and "Tap to select", the empty circle's ring, card details, More's glyph, the header line, the empty messages |
| `camText3` | white 45% | **Not used** (drawn on the board as a rejected ring only) |
| `accent` | #F0B449 | **Select and Cancel** (plain text), the floats' face, the checked disc, the selected ring, bar items (Back, Script), the star, the waiting dot, the old-words dots, `IconTile`'s glyph |
| `accentDark` | #D0913A | A float pressed |
| `accentInk` | #2E2008 | The floats' words and glyphs, the check |
| `rec` | #E1573A | Delete only: its words, `trash` and its 1 pt outline. Never a face |
| `mint` | #43A213 | Saved sentence dots (unchanged) |
| System | | The action sheet (its red #FF453A, its material), the dim under it |

**Radii** (record 0063): 8 on everything 24 pt or taller (cards, the floats, Delete, the selected ring, `IconTile`); 4 on marks (the Split badge); 6 on pictures (thumbnails, the script tile); round only for discs and dots (the circle and its disc, the Listen disc, the waiting dot, the sentence dots).

**Tint rule** (as built): `RootView`'s `.tint(Theme.accent)`. The action sheet's Cancel takes the tint.

## 4. Pairs (WCAG 2.x; text needs 4.5, glyphs and edges 3)

From `scripts/contrast.py`, every white alpha composited on the surface named.

| Pair | Ratio | Where |
|---|---|---|
| `accent` on black | 11.33 | Select and Cancel (plain text, on the page and the pinned row); a float's edge over the page; the selected ring outside the card |
| `camText2` on black | 12.68 | The count, "Tap to select", the empty messages |
| `camText2` ring on `camBg` | 11.17 | The empty circle (a shape: 3) |
| `camText2` ring on #2E2E2E | 9.07 | The empty circle on a pressed card |
| `accent` on `camBg` | 9.39 | The checked disc, the selected ring inside the card, a float's edge over a card |
| `accent` on #2E2E2E | 7.33 | The checked disc on a pressed card; `IconTile`'s glyph |
| `accentInk` on `accent` | 8.54 | The check; the floats' words and glyphs |
| `accentInk` on `accentDark` | 5.88 | A float pressed |
| `rec` on black | 5.63 | Delete's words, `trash` and outline |
| `rec` 70% on black | 3.15, **under 4.5** | Delete while pressed: momentary, as built for every Edit button (`ux.md` 0 found it too); see section 17 |
| `rec` 45% on black | 1.86 | Delete disabled: inactive, exempt |
| `accent` 45% on black | 2.84 | Script disabled in Select mode: inactive, exempt |
| `camLine` on black | 1.44 | Hairlines: decoration |
| `camBg` on black | 1.21 | Cards: a surface; every card is named by its words |
| System red #FF453A on the sheet (#2A2A2C) | 4.20 | The dialog's destructive button: the system's, not ours |
| `accent` on the sheet | 7.73 | The dialog's Cancel (the tint) |
| #EBEBF5 60% on the sheet | 5.38 | The dialog's title and message (the system's) |
| Not chosen: `camText3` ring on `camBg` | 4.47 | Passes for a shape, but reads as disabled next to `camText2` words |
| Not chosen: `rec` on `camBg` | 4.66 | A floating Delete with a card face |

The count in `camText2` sits a step under the cards' white titles: it reads as status, and the saffron Cancel beside it stays the row's only control.

## 5. Type (every style already in `Theme+Type.swift`)

| Element | Style | Font | Token |
|---|---|---|---|
| Large title "Projects", "Our Coffee Story" | `largeTitle` | Bricolage Bold 34 | `camText` |
| Inline title (scrolled) | `bar` | Bricolage SemiBold 18 | `camText` |
| Back, Script | the global bar item font | Jakarta SemiBold 17 | `accent` |
| Select, Cancel | `subheadline` | Jakarta SemiBold 15 | `accent` |
| The count, "Tap to select" | `subheadline` | Jakarta SemiBold 15 | `camText2` |
| "+ New script", Record (floating) | `button` | **Jakarta Bold 17, both** | `accentInk` |
| Delete | `subheadlineBold` | Jakarta Bold 15 | `rec` |
| Empty Projects title / message | `headline` / `subheadlineMedium` (as built) | Bricolage SemiBold 20 / Jakarta Medium 15 | `camText` / `camText2` |
| Cards, header line, empty Takes words | as built | | |
| Action sheet | the system's (SF Pro 13 SemiBold title, 13 message, 20 buttons) | | |

Bold Text steps each weight up once (`Theme.weight(_:under:)`), as everywhere.

## 6. The floating primaries

**One size for both** (the founder's call): the same height, type and padding; the width follows the label.

| Part | Value |
|---|---|
| Height | **52**, both (the page's main thumb target) |
| Face | `accent`, radius 8; pressed `accentDark` |
| Content | Glyph 22 semibold (`plus` for New script, `record.circle` for Record) + 8 + the label in Jakarta Bold 17 (`button`), both `accentInk`; padding 20 at the sides |
| Width on the XR | "+ New script" **161**, Record **129** |
| Shadow | `black` at 50%, y 4, blur 16, no spread. Invisible over the black page; over a card it lifts the face off it |
| Position | Trailing edge on the layout margin (x 394 on the XR: 20 from the edge, 16 on 375 to 402 pt phones); bottom **8 above the safe area** (y 854 on the XR), where the docked Record's bottom was: **y 802 to 854**. On a phone without a home indicator, 16 from the screen's bottom edge |
| Touch | The drawn face |
| Action | New script pushes New script (`router.path.append(.newScript)`); Record opens the Record choice sheet as today (`isChoosing = true`); the sheet, the primer and both cameras unchanged |
| VoiceOver | "New script" / "Record" (hint "Asks how you want to record."), last in the reading order |
| In Select mode | **Hidden** (fades out, 0.2 s, and 8 pt down); back when the mode ends |

**The list's bottom margin.** The float lies over the list, so the list gets a bottom content margin of **52 + 8 + 12 = 72 on both pages** (`.contentMargins(.bottom, 72, for: .scrollContent)`), on top of the safe area. Scrolled to the end, the last card ends 12 above the float (02: "Untitled" ends at y 790, the float starts at 802), so its "..." is always reachable. Mid-list the float covers the trailing end of whichever card is under it (06: Take 1's "..."; on Projects, New script's 161 pt also cover the end of that card's words); `ux.md` 0.1 names this, and Gilfoyle's call is to float and judge it on the XR walk.

**Build.** One view for both, `FloatingPrimary(title:systemImage:action:)`, placed with `.overlay(alignment: .bottomTrailing)` on the page, padded by the layout margin and 8: the `EditButtonStyle(.primary)` look without `fillsWidth`, 52 tall, the `button` text style, a 22 glyph, padding 20, and the shadow. The dock in `TakesView.dock(for:)` goes; its `.sheet`s move to the float. On Projects the empty state's actions go too (`EmptyState` without actions, as the deleted-script state uses it).

**At the accessibility sizes the primary docks** (section 13): full width, `EditButtonStyle(.primary)` as built, in a black dock with the list ending 12 above it (today's Takes dock), because at AX5 either label would be close to the full width and cover whole lines of a card (`ux.md` 9 agrees).

## 7. The Select row

| Part | Value |
|---|---|
| What it is | The cards' **section header** in the plain `List` (`Section { cards } header: { SelectRow(...) }`), so it pins under the bar by default. On Takes the header line stays a row of an earlier section, so it scrolls away and the Select row pins. Header insets: 0 top and bottom, the layout margin at the sides (as `cardRow()`); `.textCase(nil)` |
| Height | **44** at the default size (63 at accessibility3 and above, see section 13) |
| Background | `black`, opaque, always: cards never show through its words when pinned |
| At rest | Nothing at the left; **Select** at the trailing edge (x 394 on the XR) |
| Select / Cancel | **Plain text, no face** (the founder's call): `subheadline` Jakarta SemiBold 15 in `accent` (11.33), the `EditButtonStyle(.text)` role. 44 to the touch, at least 44 wide; the trailing edge stays put when the word changes. Pressed 70% (as built). `.accessibilityShowsLargeContentViewer()` |
| In Select mode | **The count** at the leading edge (x 20) in `subheadline` 15 **`camText2`** (12.68), at every count: "Tap to select" with nothing picked, then "1 selected", "2 selected"; at least 16 between the count and Cancel; one line, never truncated |
| Projects, at rest | Row at **y 140 to 184** (6 under the large title's frame); the first card at 184 |
| Takes, at rest | Header line 148 to 192; row at **y 196 to 240** (4 under it), so Select sits under the Listen disc at the trailing edge; the first card at 240 |
| Pinned | Once the list scrolls: **y 88 to 132**, under the bar with the inline title |
| Hairline | **The bar keeps its own 1 px `camLine` shadow at y 88; none goes under the row** (Gilfoyle's call in `cto-review.md`: one line under the row would need a per-page bar appearance, the workaround record 0063 deleted). The row's opaque black is what separates it from the cards passing under it |
| Two cards or more | **The row shows only from two cards up** (Gilfoyle, after `ux.md` 2): with one card there is nothing to choose between and "..." deletes it, and at the first launch Projects holds the sample "My First Video" alone. Every selectable card counts: project cards; on Takes the Split take in progress, unfinished and finished cards. With one card or none there is no row and the list starts where it does today (Projects 148, 14 under the title; Takes 208, 16 under the header line). When a delete leaves fewer than two cards, the mode ends and the row goes with it. Board B draws the one-card first launch; 09a and 09b have none |

**Under "Script" on Takes.** Pinned, saffron "Select" sits 44 pt under the bar's saffron "Script" at the same edge (06): the twin `ux.md` 0.2 warned about. The founder accepted the risk and chose plain text; the grey face is gone from the board.

## 8. The selection circle and the selected card

### 8.1 The circle

| Part | Value |
|---|---|
| Where | In **the 44 x 44 slot where "..." was**, the same centre (x 370 on the XR, centred on the card below AX sizes, top aligned with the title at AX sizes), so nothing on the card moves. `CardMoreMenu` leaves the tree in Select mode |
| Empty | SF Symbol `circle`, 22 pt, regular weight: a 1.5 pt `camText2` ring (11.17 on `camBg`) |
| Checked | `checkmark.circle.fill`, 22 pt, palette rendering: the disc `accent` (9.39), the check `accentInk` (8.54) |
| Size | `@ScaledMetric(relativeTo: .body)` 22, **30 at most** (More's glyph goes 20 to 28 the same way); at AX5 30, ring 2, check 18 |
| VoiceOver | Hidden: the card carries the state (the selected trait, `ux.md` 8) |
| Not a target | The whole card is the target; the circle only shows the state |

### 8.2 The selected card

A picked card also gets a **2 pt `accent` ring inside its edge**, radius 8 (`.overlay(RoundedRectangle(cornerRadius: Theme.radius).strokeBorder(Theme.accent, lineWidth: 2))`): the Edit page's chosen ring. Down a long list a pick then reads at a glance, not only at the right edge under the thumb. The face, picture and words do not change; the ring is 9.39 against the card and 11.33 against the page. "The check alone" is on the board as not chosen.

### 8.3 Pressed in Select mode

A tap shows the card's pressed face (#2E2E2E, `DarkCardButtonStyle`) for the press, then the circle flips; nothing opens. On the pressed face the ring is 9.07 and the disc 7.33.

### 8.4 Each card kind in Select mode

| Card | In Select mode |
|---|---|
| Project (`ProjectRow`) | The circle in More's slot; the card one `Button` that toggles |
| Split take in progress (`SplitSessionRow`) | The circle in More's slot; picks, never opens the camera; its dots keep their colours |
| Finished take (`TakeRow`) | The circle in More's slot; star and Split badge unchanged |
| Unfinished take (`UnfinishedTakeRow`) | **Keep and Delete hide**; the card becomes one toggling `Button`, **80 tall** (64 + 8 + 8, from 92), trailing padding 2 (from 14) and the 44 slot with the circle |
| Unfinished take being kept | The system `ProgressView` (`camText2`) in the slot instead of a circle; cannot be picked; arrives as a finished card, unchecked, when Keep ends |
| Thumbnail loading | Unchanged, can be picked |

---

## 9. Takes in Select mode: the bar and Listen

"Script" and the Listen disc go to **45%** (`EditButtonStyle.disabledOpacity`) and are disabled ("Script, dimmed", "Listen, dimmed"); Back works and ends the mode (`ux.md` 2). The Listen disc keeps its place, so the list does not move.

---

## 10. The Delete dock

| Part | Value |
|---|---|
| Dock | `black`, full width, **y 798 to 896** on the XR: 12 above the button, the button 44, 8 to the safe area, 34 of home area. In `.safeAreaInset(edge: .bottom)`; the list gets a further 12 of bottom margin, so the last card ends 12 above the dock |
| Hairline | 1 px `camLine` along its top **while the list's content passes under it** (03, 10a, 10b); none when the list ends above it (07). The same rule as the bar's shadow |
| Delete | `EditButtonStyle(.destructive)` at its large size, **full width (374 x 44)**: no face, a 1 pt `rec` outline inside, radius 8, `trash` 18 semibold + 8 + "Delete" Jakarta Bold 15, all `rec` (5.63) |
| Disabled | With nothing picked: 45%, not hit-testable ("Delete, dimmed") |
| Pressed | 70% (as built) |
| VoiceOver | Label "Delete", value "2 selected", hint "Asks before deleting." (`ux.md` 7.1); last in the reading order |
| Dialog | Attached to the Delete button (`ux.md` 11.4), so on iOS 26 and later its popover points at it |
| Motion | Rises from the bottom edge as the float fades (`.transition(.move(edge: .bottom))`, 0.25 s ease out); Reduce Motion: opacity only |

Why docked and full width: one action in the mode, reachable with either thumb where Record used to be; a solid black backing so an outline button never floats over cards; it never covers a circle. Floating Delete and a saffron Delete are on the board as not chosen.

---

## 11. The confirmations

The system `confirmationDialog`, dark, unchanged in look (iOS 18: an action sheet at the bottom, 8 from the sides, its group radius 13, the destructive button in the system red, Cancel in the tint; iOS 26 and later: a popover on Delete without Cancel). The words are `ux.md` 7.2's, drawn as written:

| Pick | Title / message / button | Drawn |
|---|---|---|
| Projects, two or more | "Delete 2 projects?" / "This deletes their scripts, 15 takes (331.8 MB) and 1 Split take in progress." / "Delete 2 projects" | 04, board |
| One project | Today's: "Delete “My First Video”?" / "This deletes the script and its 15 takes (331.8 MB)." / "Delete project" | board |
| Takes only | "Delete 4 takes?" / "This deletes their videos (820 MB)." / "Delete 4 takes"; with a favourite in the pick, "1 of the takes is a favorite." follows (`ux.md` open question 6) | board |
| Takes and the Split take | "Delete 3 items?" / "This deletes 2 takes (116.1 MB) and 1 Split take in progress (5 sentences, 21.4 MB)." / "Delete 3 items" | 08, board |
| One take | Today's: "Delete Take 4?" / "This deletes the take's video (57.2 MB)." / "Delete take" | board |

The longest message (08) wraps to two lines in the 366 pt sheet at the default size.

---

## 12. Screens: geometry on the XR (414 x 896), default text size

| Zone | Projects (01 to 04) | Takes (05 to 08) |
|---|---|---|
| Status bar | 0 to 44 | 0 to 44 |
| Bar | 44 to 88, **empty**, transparent at rest | 44 to 88: Back "Projects" and "Script" in `accent` |
| Large title | 93 to 134 | 93 to 134 |
| Header line | | 148 to 192 (the Listen disc 44 at x 350) |
| Select row | 140 to 184 | 196 to 240 |
| Cards | 184 to 264, then every 90 (80 tall, 10 apart) to 814 to 894 | Split take 240 to 310 (70), Take 5 320 to 400, Take 4 410 to 490, Take 3 500 to 580, Take 2 590 to 670, Take 1 680 to 760 |
| At rest | "+ New script" 233 to 394, 802 to 854 | Record 265 to 394, 802 to 854; with five takes the list ends at 760, 42 above it: nothing covered |
| Scrolled (02, 06) | Inline "Projects" and the bar's hairline at 88; row pinned 88 to 132; scrolled to the end, "Untitled" ends at 790 | Nine takes, scrolled 236: inline "Our Coffee Story" between Back and Script; row pinned 88 to 132 |
| Select mode (03, 07) | "2 selected" (`camText2`) at x 20; "Cancel" (plain `accent` text) 343 to 394, 44 to the touch; "Practice: Ordering Coffee" and "My First Video" picked; dock 798 to 896 with its hairline | "3 selected"; the Split take, Take 4 and Take 1 picked; Script and Listen 45%; dock 798 to 896, no hairline (the list ends at 760) |
| Confirmation (04, 08) | Dim black 40%; the sheet's bottom at 862 | the same |

**Note.** With the Split take and five takes the Takes page does not scroll on the XR at the default size, so 06 draws the same script with nine takes to show the row pinned.

**Empty pages (09).**

| Zone | 09a Projects (only after every project was deleted) | 09b Takes |
|---|---|---|
| Select row | None (no card) | None (no card) |
| Words | `EmptyState` as built, without actions: `IconTile` 154 to 198 (`text.document` 22 `accent` on #2E2E2E), "No projects yet" 214 to 238, the message 244 to 284 (two lines) | Header line 148 to 192; "No takes yet" 212 to 232, "Tap Record to make your first take." 234 to 251 |
| Actions | "+ New script" floating, 233 to 394, 802 to 854. Nothing in the column, no dock | Record floating |
| Message | **"Tap New script to write or paste what you want to say."** (`ux.md`'s words; the built message offered the sample, which is now made at first launch). One `subheadlineMedium` line that wraps to two on the XR | |

---

## 13. Dynamic Type and other phones

| Zone | Up to xxxLarge | Accessibility sizes |
|---|---|---|
| Floats | 52 tall, grow with their labels, content width | **Dock full width** at the bottom (`EditButtonStyle(.primary)` as built), the list ending 12 above it |
| Select row | 44; the count and Select / Cancel grow | **Text capped at accessibility3** (`.dynamicTypeSize(...DynamicTypeSize.accessibility3)` on the row): the count and Select / Cancel at subheadline 36 (a 47 pt line), 8 above and below: the row is **63 tall**. Large Content Viewer on Select and Cancel |
| Select row, too wide | | **One line while it fits, otherwise two** (`ViewThatFits`, horizontal first; `ux.md` 9): Cancel on the first line at the trailing edge where Select was, the count on the second at the leading edge, wrapping. Measured at the cap: "12 selected" 196 + 16 + Cancel about 120 = 332 and "Tap to select" 221 + 16 + 120 = 357, both of 374: one line on the XR. On a 375 pt phone (343 inside the margins) "Tap to select" stacks (board B) |
| Pinned row | Pins at its height | Pins at 63 (or its two-line height), opaque; the bar keeps its hairline |
| Circle | 22 | Scales, 30 at most; top aligned with the title where More sits at AX sizes |
| Cards | As built | As built at AX sizes (`design/projects-dark/spec.md`, `design/takes-dark/spec.md`); in Select mode the circle replaces More in place. 10a: project cards 263 to 491 tall; 10b: take cards 244 (296 when the summary wraps to four lines), the Split take card 312 |
| Unfinished card | Keep and Delete hidden in the mode | The same: it loses its two stacked full-width buttons, so it is far shorter than at rest |
| Delete dock | 44 | Uncapped: Jakarta Bold 49, `trash` 40, **88 tall**, the dock **142** (754 to 896 on the XR) |
| Bar, dialog | The system's | The system's; the action sheet scrolls at AX5 |

**What AX5 leaves for the cards (10a, 10b).** Pinned row 88 to 151, dock 754 to 896: 603 pt of list, about one and a half project cards or two and a half take cards. Uncapped, the row would stack to about 130 and leave about 530 (board B, not chosen).

**Other phones.** Everything follows the system layout margin (20 on the XR, 16 on 375 to 402 pt phones): the cards, the Select row's edges, the floats' trailing edge, the dock's button. The floats keep their sizes; the SE (no home indicator) puts their bottom 16 above the screen's edge. Nothing else moves.

**iOS 26 and later.** The bar is Liquid Glass with a scroll edge effect instead of a hairline; the pinned row stays opaque black under it (check on an iOS 27 simulator with a list long enough to scroll that the effect does not fade the row). The confirmation is a popover on Delete without Cancel (`ux.md` 0). The floats and the dock are ours and draw the same.

---

## 14. Motion

| Moment | Motion |
|---|---|
| Enter Select mode | "..." cross-fades into the empty circle in place (0.16 s, `EditButtonStyle.pressDuration`); "Select" cross-fades to "Cancel" and the count fades in; the float fades out and moves 8 down (0.2 s); the dock rises (0.25 s ease out) |
| A pick | The circle fills and the ring appears together, a cross-fade (0.16 s), no bounce |
| Leave (Cancel, Back, after Delete) | The reverse; circles clear |
| Delete confirmed | The cards leave with the `List`'s removal; the mode ends as above |
| Reduce Motion | Opacity only; cards leave without sliding |
| Haptics | None (the lists have none today; `ux.md` 10) |

---

## 15. States

| State | Drawn | Notes |
|---|---|---|
| Projects at rest, scrolled | 01, 02 | "My First Video" is the sample made at first launch |
| Projects Select mode, two picked; its dialog | 03, 04 | |
| Takes at rest, scrolled | 05, 06 | |
| Takes Select mode, Split take and two takes; its dialog | 07, 08 | |
| Select mode, nothing picked ("Tap to select", Delete disabled) | board B, D | |
| Pinned in Select mode | board B, 10a, 10b | |
| Every card kind empty, checked, pressed; unfinished card in the mode and while kept | board C | |
| Delete enabled, disabled, pressed, with cards under it, AX5 | board D | |
| Five confirmations | board E, 04, 08 | |
| Empty pages | 09a (after every project was deleted), 09b | |
| AX5 in Select mode | 10a, 10b; the row's two-line fallback on a 375 pt phone, board B | |
| Not drawn | | "Couldn't delete" (the system alert, dark, `ux.md` 5.3), the iOS 26 popover, the Takes page with only a Split take in progress, the floats docked at AX sizes at rest, the first launch (it lands on 01's list with "My First Video" alone) |

## 16. Where I differ from `ux.md`

Read mid-round. After reading it I changed the words ("Tap to select", "their scripts", "Delete 3 items?", the favourites sentence), the unfinished card while kept (spinner in the slot) and drew the row's two-line fallback. The founder's revision then settled the open design questions differently from `ux.md` in two places, both drawn as the founder decided:

| Topic | `ux.md` | Drawn (revision 1) | Why |
|---|---|---|---|
| Select's look (0.2) | A glyph or a quiet face, so it does not twin "Script" | **Plain saffron text** | The founder's call; he accepted the twin risk |
| The count's colour | `camText` once something is picked | **`camText2` at every count** | The founder's call |
| The empty Projects page (0.3) | Today's docked pair with the sample as primary | **The empty words and the floating "+ New script" only** | The sample is now made at first launch, so the page shows only after every project was deleted; `ux.md` 0.3's activation argument no longer applies |
| The empty Projects message | "No projects yet" / "Tap New script to write or paste what you want to say." | The same, in 09a | Aligned |
| Delete at AX5 | About 80 tall | 88 (Bold 49 on a 60 line, 14 above and below) | Measured |
| The Select row with one card | | | Aligned (revision 2): hidden below two cards |
| The float in Select mode, the Delete dock, the AX dock, the selected ring, Listen and Script dimmed, no haptics, the dialog words | | | Aligned |

## 17. Found while drawing (for Gilfoyle)

- **The Takes page with the story's five takes does not scroll on the XR**, so the row never pins there; 06 uses nine takes. Pinning matters from about seven takes on.
- **At 161 pt, "+ New script" covers more of the card under it** than Record does: on 01 the end of "Untitled"'s words as well as its "...". Scrolling frees it, as on Takes.
- **The disabled Listen disc almost disappears**: its face at 45% is #151515 on black; the glyph (white at 45%) still shows. Disabled, so exempt; it reads as "off", which is the point.
- **`EditButtonStyle.destructive` pressed is 3.15** (`rec` at 70% on black), as `ux.md` found. Momentary and already built; a fix (keep the label at full `rec` and fade only the outline) belongs to the next change of that style.
- **The system red on the dark action sheet is 4.20** for 20 pt regular words: the system's own colours, not ours.
- **The Bricolage large title "Our Coffee Story" overflows at AX5** (464 pt in 374): the system truncates it, as the takes-dark spec noted. Not new.

## 18. Open questions for Gilfoyle

1. **The sample made once** (the coordinator's assumption, not yet confirmed by the founder): if the user deletes "My First Video", it never comes back, and the empty page offers only New script. Confirm, or say where the sample can be had again (Settings, later).
2. **The first launch**: should the sample's Takes page open straight away (as "Try the sample script" did), or does the app open on Projects with "My First Video" as the only card? That is behaviour (`ux.md`); the screens are the same either way.

Closed by `cto-review.md` and the founder's revision: Record floats (judged on the XR walk), the bar keeps its hairline when the row pins, the ring and the check together, Select as plain text, the count in `camText2`, both floats 52 tall, the empty page without the sample and with `ux.md`'s words, the Select row from two cards up.
