Projects, New script, Script and camera primer spec for engineers, theme round 4: every page black with camBg cards on the Edit page's scale, the project card as a Takes card (64 pt thumbnail or a script tile, Bricolage 16 title, a saffron waiting dot with the marks on one line, More with Delete project), the dark empty state with its buttons in the dock, the Script page with the long-script variants A to D (D recommended: camText2, Jakarta 17 on a 27.4 pt line), a compact footer with Hide keyboard while typing, and the camera primer as a fitted dark sheet; every measure, token, pair and AX5 layout; drawn in pen.dev at 414 x 896.

# Projects and Script, dark - spec for engineers (theme round 4)

Related: [[brief]] (`design/projects-dark/brief.md`), [[ux]] (`design/projects-dark/ux.md`: behaviour, states, words, VoiceOver, the long-script reasoning), the Edit page's [[spec]] (`design/edit-page/spec.md`: surfaces, the component scale, radius, real sheets), the dark Takes page's [[spec]] and [[cto-review]] (`design/takes-dark/`), the theme's [[spec]] (`design/theme/spec.md`, "01 Projects list, 01b empty", superseded by this file).

**How this file and `ux.md` split the work.** `ux.md` owns behaviour, states and words; this file owns what things look like and measure. They were written at the same time; where the drawings differ from `ux.md`, the section "Where I differ from ux.md" lists it, and the CTO decides at review.

## Files

| What | Path |
|---|---|
| Design file (pen.dev CLI, headless; a **new** file; no other `.pen` opened, copied or saved) | `design/projects-dark/projects-dark.pen` |
| The scripts that draw it, to regenerate after a change: `sh scripts/make.sh` (runner `run.mjs`, round 3's `lib.js` with Back saffron, this round's `lib4.js`, the long script in `story.js`, one file per screen, `exall.js` and `name-exports.sh` for the PNG names) | `design/projects-dark/scripts/` |
| Stand-in thumbnails (round 3's six, plus two new crops of the Edit page's stand-in speaker made with ffmpeg; mockup only, never shipped) | `design/projects-dark/images/` |
| 00. Board: the project card in every state (marks, script tile, loading, pressed, long title, swiped, the dark More menu), the chips not chosen, the ux.md title for comparison, the empty and deleted states, the dock buttons and their pressed state, the dark delete dialog, the title field, the four editor variants side by side, both footers, the notice band with Discard changes and its dark alert, IconTile, both primer states, the pairs. 1720 x 2179 pt | `exports/00-components.png` |
| 01. Projects with five scripts (a Split take in progress, an unfinished take, a draft with no take yet, two plain, one of them with no take) | `exports/01-projects.png` |
| 01b. Projects empty, the first launch | `exports/01b-projects-empty.png` |
| 01b-alt. The same, centred with inline buttons as `ux.md` 4.2 draws it, **for comparison only** | `exports/01b-alt-projects-empty-centred.png` |
| 02. New script, empty, the title focused, keyboard up | `exports/02-new-script.png` |
| 03a. Script, the sample script (62 words), keyboard down | `exports/03a-script-short.png` |
| 03b-A, B, C, D. Script, "Our Coffee Story" (697 words), keyboard down, the same scroll position | `exports/03b-A-long-keyboard-down.png` and `-B`, `-C`, `-D` |
| 03c-A, B, C, D. The same, dark keyboard up, the caret mid-paragraph after "control." | `exports/03c-A-long-keyboard-up.png` and `-B`, `-C`, `-D` |
| 03d. Script with the restored and stale notes and Discard changes, "Draft not saved" and the long script advice (4212 words), Save enabled | `exports/03d-script-notes-and-footer.png` |
| 03e. "This script was deleted" | `exports/03e-script-deleted.png` |
| 04a. The camera primer asking, over the Takes page | `exports/04a-primer-asking.png` |
| 04b. The camera primer, both switched off | `exports/04b-primer-switched-off.png` |
| 05a. Projects at AX5 | `exports/05a-projects-ax5.png` |
| 05b. The empty state at AX5, scrolled to its buttons | `exports/05b-projects-empty-ax5.png` |
| 05c. Script at AX5 | `exports/05c-script-ax5.png` |
| 05d. The camera primer at AX5 | `exports/05d-primer-ax5.png` |

### How to read the mockups

- 414 x 896 pt (iPhone XR), PNG at 2x: **828 x 1792, the XR's own pixel grid**, so a PNG opened full screen on the XR is pixel for pixel what the build will show. iOS 18 chrome. Bricolage Grotesque and Plus Jakarta Sans; Inter stands in for SF Pro on system surfaces (status bar, keyboard, menus, dialogs); lucide icons stand in for SF Symbols (the names to build with are in the tables).
- The keyboard is a drawing of the system's dark keyboard as the founder's XR shows it (two keyboards, so a globe key and the emoji key in the bottom row): **301 pt without the QuickType bar** on the title field (measured from `design/theme/verify/first-run-xr-new-script.png`), **346 pt with it** in the editor. Key colours are sampled from earlier dark drawings and approximate; the build gets the real one.
- pen.dev rounds a text line to whole points: the 25.4 pt line renders as 25 and the 27.4 pt line as 27. Over 22 lines that is about 9 pt less text height than the phone will show; nothing else changes.
- The editor's text is cut at its top and bottom edges on purpose where it meets the rule or the footer: it scrolls.
- AX5 uses the sizes `UIFontMetrics` gives each style at AX5 (row 14 to 45, caption 12 to 43, footnote 13 to 44, subheadline 15 to 49, barCompact 16 to 51, body 17 to 53, fieldTitle 22 to 56, headline 20 to 55, the large title about 56). Bar items and the inline title are the system's and do not grow.
- The story: "Our Coffee Story", a non-native speaker's own words about her family's coffee shop in Bandung, 22 short paragraphs separated by an empty line, 697 words, "5 min 20 sec to read aloud" (`ReadTime`, 130 words a minute). The short script is the real `SampleScript` (62 words, "30 sec to read aloud").

---

## What changes against `design/theme/spec.md` "01 Projects list, 01b empty" and today's code

| Topic | Paper (theme round 1, built) | Dark (this round) |
|---|---|---|
| Root | `.preferredColorScheme(.light)` on `SayfieApp`; `.tint(accentText)` on `RootView`; `UIWindow.appearance().tintColor = accentText`; the global bar appearance paper | Dark everywhere: `.preferredColorScheme(.dark)` at the root (and `UIUserInterfaceStyle` Dark in the Info.plist, `ux.md` 12.5); the tint **`accent`** in both places (brown `accentText` is 3.66 on black and fails; it is why Back still shows brown on the XR walk, `design/takes-dark/verify/walk-xr-1-*.png`); the global bar appearance becomes `navigationBarAppearance(.dark)`. System menus, dialogs, alerts, the swipe and the keyboard become the system's dark versions |
| Page | `paperPage()`, `bg` | `black` (`Color.black.ignoresSafeArea()`), the environment `colorScheme` dark, as `TakesView` |
| Bar | `bg`, title `text`, items `accentText` | Black once content scrolls under (standard appearance, `camLine` shadow), transparent at rest; titles `camText`; Back and every bar item `accent` |
| Project card | `CardButtonStyle`: `bgRaised`, 1 pt `line` border, radius 16; title Bricolage SemiBold 20 (`headline`); read time `footnote` 13 `text2`; `MarkChip` chips; `CardChevron` | `DarkCardButtonStyle`: `camBg`, no border, **radius 4**; a **64 pt thumbnail** (or the script tile) at the leading edge; title **`barCompact` Bricolage SemiBold 16** `camText`; read time `captionMedium` 12 `camText2`; the marks on **one line with a 6 pt `accent` dot**; **More** (`ellipsis`) in place of the chevron |
| Marks | Chips, 24 high, `bgTint` / `bgSunken` | Folded into one line: "Split take in progress · 1 unfinished take · Draft" (today's order, joined by " · "; the "1" dropped for one Split take, see "Copy"), `captionStrong` 12 `camText`, after the dot. `MarkChip` retires |
| Delete | Swipe only, system red, the dialog | More > **Delete project** (the same dialog), and the swipe kept as iOS's second route, now the dark system red |
| Empty state | Paper `EmptyState`, centred: 72 pt `accentSoft` disc, Bricolage Bold 22 title, body 17 `text2` message, `SayfieButtonStyle` primary and secondary in the column | `EmptyState` **rewritten dark**: left aligned at the list's first row, `IconTile` 44, `headline` Bricolage SemiBold 20 `camText`, `subheadlineMedium` 15 `camText2` message; **the two buttons in the dock** at the bottom, `EditButtonStyle` primary and secondary |
| Title field | `fieldTitle` (Jakarta SemiBold 22) `text`, prompt `text3`, single line | `fieldTitle` unchanged in size and font, `camText`; prompt **`camText2`**; caret `accent`; **a vertical-axis field** (`TextField(..., axis: .vertical)`, `lineLimit(1...3)`), so a long name wraps instead of scrolling sideways |
| Rule under the title | `line` 1 pt, full width | `camLine` 1 pt, **inset 20 to 394** (it reads as the field's rule, not as a bar edge); removed in variant C |
| Editor | `body` Jakarta Regular 17 `text`, `.lineSpacing(4)`, placeholder `text3` | Recommended **D**: `body` 17 **`camText2`**, **`.lineSpacing(6)`** (scaled), placeholder `camText2`, caret `accent`; `camText` under Increase Contrast (`ux.md` 2.2) |
| Footer, keyboard down | `line` 1 pt, then count, "Draft not saved" (`recOnLight`) and Share in one `HStack`, the advice under; 16 / 20 padding; `bg` | `camLine` rule; the count and Share in a 44 row; **"Draft not saved" and the advice on their own lines under it**; `rec` for "Draft not saved"; black |
| Footer, keyboard up | The same full footer above the keyboard (77 pt) | **New compact footer**: one 44 row on the keyboard with the count and **Hide keyboard**; Share hidden; the advice on a line above when it applies |
| Restored notes | Two `footnote` `text2` lines above the title field, no way back | A **notice band** (the Edit scale's band): `camControl` face, radius 4, a glyph, the stale line in `camText` SemiBold, and **Discard changes** (new) with its alert |
| Deleted script | Paper `EmptyState` with `trash` | The dark `EmptyState`, neutral tile, no message; **Save hidden** (`ux.md` 9) |
| Camera primer | Full-height sheet, `bg`; 72 pt `accentSoft` disc with `video` 28 `accentText`; `title2` Bricolage Bold 22; body 17; `SayfieButtonStyle` primary; `TextButtonStyle` "Not yet" at the leading edge | **A fitted dark sheet** like Export and Record choice: `camBg`, radius 4, no grabber; `IconTile` 44 with `video` 22 `accent`; `headline` Bricolage SemiBold 20 (as the built Photos primer); body `row` 14; `EditButtonStyle` primary; "Not yet" centred under it; switched off: **"Still works:" above Open Settings** (as `ux.md` 15 proposes) |
| Retired | | `SayfieButtonStyle`, `TextButtonStyle`, `CardButtonStyle` (move `spacing`, `gutter` and `cardRow()` to the dark card file first: `TakesView` uses them, `ux.md` 0.6), the paper `EmptyState`, `MarkChip`, `CardChevron`, `paperPage()`, `SpeedControl`'s paper tones (round 5) |
| Unchanged | | Structure top to bottom on every page, the copy (word for word, see "Copy"), the order of the list (`ScriptOrder.activity`), the swipe, the dialogs and alerts (now dark), the draft behaviour, Save's rules |

---

## Surfaces and tokens

**No new token, no new colour.** The Edit page's two surfaces: pages are `black`; cards, panels and sheets `camBg`; faces `camControl` (white 18%).

| Token | Value | Role in this round |
|---|---|---|
| `black` | #000000 | Every page, the bars, the docks, both footers |
| `camBg` | #1A1A1A | Project cards, the camera primer sheet, variant C's editor panel |
| `camControl` | white 18% | Over black (#2E2E2E): a pressed card, the secondary button, `IconTile` on a page, the notice band. Over `camBg` (#434343): the script tile, the thumbnail loading slot, `IconTile` in the primer |
| `camLine` | white 16% | The rule under the title, the footer rules, the bar's shadow once content scrolls under |
| `camText` | white | Titles, card titles, the marks line, the title field, the body in A and C, the primer's title and body, "Still works:" and its rows, the stale line |
| `camText2` | white 79% | Read time, the count, the advice, both prompts, the body in **B and D**, the privacy promise, the restored line, More, the script tile's glyph, the deleted state's tile glyph, the empty state's message |
| `camText3` | white 45% | **Not used** (4.43 on black: never text) |
| `accent` | #F0B449 | Primary faces, every bar item, Share, Hide keyboard, the caret, "Not yet" / "Not now", the waiting dot, the `IconTile` glyph on Projects and in the primer |
| `accentDark` | #D0913A | Primary pressed |
| `accentInk` | #2E2008 | Labels on saffron |
| `rec` | #E1573A | "Draft not saved" (text and triangle) only |
| `mint` | #43A213 | The checkmarks under "Still works:" |
| System | | The swipe's red (#FF453A dark), menus, dialogs, alerts, the keyboard, the disabled Save |

**Tint rule.** One tint for the whole app: `accent`, set on `RootView` and on `UIWindow.appearance()`, and the `AccentColor` asset made #F0B449 as well (iOS 27 ignores it, the XR's iOS 18 reads it). Every real sheet pins `.preferredColorScheme(.dark)` and `.tint(Theme.accent)` again, as the Export sheet does. A grep for `accentText` in the app must come back empty when round 5 is done; after this round it is left only in Listen and Settings code paths that `ux.md` 12 patches.

### Pairs used (WCAG 2.x; text needs 4.5, glyphs and edges 3)

Computed from the asset catalog's values, every white alpha composited on the surface named.

| Pair | Ratio | Where |
|---|---|---|
| `camText` on black / `camBg` / #2E2E2E / #434343 | 21.00 / 17.40 / 13.58 / 9.89 | Titles, card titles, marks, body (A), body in C's panel, the secondary label, the stale line, the primer |
| `camText2` on black / `camBg` / #2E2E2E / #434343 | 12.68 / 11.17 / 9.07 / 6.87 | Body (B, D), prompts, count, read time, More, the restored line, the script tile's glyph |
| `accent` on black / `camBg` / #2E2E2E / #434343 | 11.33 / 9.39 / 7.33 / 5.34 | Bar items, Share, Hide keyboard, the caret, the dot, text buttons; `IconTile` glyph on a page (7.33) and in the primer (5.34) |
| `accentInk` on `accent` / `accentDark` | 8.54 / 5.88 | Primaries, default and pressed |
| `rec` on black | 5.63 | "Draft not saved" and its triangle |
| `mint` on `camBg` | 5.32 | Checkmarks (a glyph needs 3) |
| Waiting dot `accent` on `camBg` / pressed #2E2E2E | 9.39 / 7.33 | A mark (3) |
| `camLine` on black | 1.44 | Rules: decoration, never information |
| `camBg` on black | 1.21 | Card and panel surfaces: decoration |
| Script tile #434343 on `camBg` | 1.76 | A placeholder surface; its glyph carries it (6.87) |
| System surfaces (dark menu, dialog, alert, keyboard, swipe) | the system's | Their own colours, none of ours, except Cancel in the tint (`accent` on the dark dialog about 7.5) |
| `camText3` on black | 4.43, **fails** | Not used for words |
| `accentText` on black | 3.66, **fails** | Today's tint; replaced by `accent` |

---

## Type (every style already in `Theme+Type.swift`)

| Element | Style | Font | Token |
|---|---|---|---|
| Large title "Projects" | `largeTitle` | Bricolage Bold 34 | `camText` |
| Inline titles "Script", "New script", "Projects" scrolled | `bar` | Bricolage SemiBold 18 | `camText` |
| Back, bar items | global bar item font (`bodyStrong`) | Jakarta SemiBold 17 | `accent` |
| Save | done style (`button`) | Jakarta Bold 17 | `accent`; disabled: the system's |
| Project card title | `barCompact` | Bricolage SemiBold 16 | `camText` |
| Read time | `captionMedium` | Jakarta Medium 12 | `camText2` |
| Marks | `captionStrong` | Jakarta SemiBold 12 | `camText` |
| Empty state title, primer title | `headline` | Bricolage SemiBold 20 | `camText` |
| Empty state message | `subheadlineMedium` | Jakarta Medium 15 | `camText2` |
| Buttons (primary, secondary) | `subheadlineBold` (`EditButtonStyle.textStyle`) | Jakarta Bold 15 | `accentInk` / `camText` |
| Text buttons "Not yet", "Not now" | `subheadline` | Jakarta SemiBold 15 | `accent` |
| Title field and its prompt | `fieldTitle` | **Jakarta** SemiBold 22 (the `.ui` family; the brief's "Bricolage" is not what the code has, and I keep Jakarta: it is a field) | `camText` / `camText2` |
| Editor body and its hint | `body` | Jakarta Regular 17 | per variant (D: `camText2`) |
| Count, advice | `footnote` | Jakarta Medium 13 | `camText2` |
| "Draft not saved" | `footnoteStrong` | Jakarta SemiBold 13 | `rec` |
| Band lines | `footnote` / `footnoteStrong` | Jakarta Medium / SemiBold 13 | `camText2` / `camText` |
| Primer body, check rows | `row` | Jakarta Medium 14 | `camText` |
| Privacy promise | `footnote` | Jakarta Medium 13 | `camText2` |
| "Still works:" | `footnoteStrong` | Jakarta SemiBold 13 | `camText` |

Bold Text steps each weight up once (`Theme.weight(_:under:)`), as everywhere.

---

## 01 Projects

### Geometry on the XR (414 x 896), default text size

| Zone | y | Detail |
|---|---|---|
| Status bar | 0 to 44 | System |
| Bar | 44 to 88 | Transparent at rest; `+` (New script) and `gearshape` (Settings) in `accent`, system 44 targets at about x 303 and 358 |
| Large title | 93 to 134 | "Projects", x 20 |
| List | from 148 | 14 under the title; cards x 20, **374 wide** (the system layout margin, as on Takes), **10 apart** |
| Cards | 148 to 228, 238 to 318, 328 to 408, 418 to 498, 508 to 588 | **80 each** with a one-line title |
| Home indicator | 862 to 896 | No dock on the list |

### The project card (`ProjectCard`, rewritten)

| Part | Value |
|---|---|
| Card | `camBg`, radius 4, no border; `DarkCardButtonStyle` (pressed face #2E2E2E); `.listRowBackground` clear, `.listRowInsets` 0, `.listRowSpacing(10)` on a plain `List`, `.scrollContentBackground(.hidden)` |
| Padding | 8 top, bottom and leading; 2 trailing (More's target takes the rest). **80 tall** with up to three short lines; grows with the words, never shrinks below 80 |
| Picture | 64 x 64 at x 28, centred on the words; `TakeThumbnail` with the **newest finished take's** file and trim start (the Cover image once set), aspect-fill, **radius 0**, `accessibilityHidden`. No Split take badge here. Loading or failed: the empty `camControl` square (#434343), as on Takes |
| Script tile | A project with no finished take: the same 64 square in `camControl` (#434343), radius 0, **`text.document` 22 `camText2`** centred (6.87). Hidden from VoiceOver. A new small view (`ScriptTile`) |
| Words | A column at x 104, **240 wide**, 12 after the picture, centred on it: the title `barCompact` 16 `camText` (wraps, never truncates); 2; the read time `captionMedium` 12 `camText2` ("1 min 5 sec to read aloud"); 2; the marks line when something waits |
| Marks line (`MarksLine`, new) | An HStack, top aligned: a **6 pt `accent` circle** centred on the first line (a 16 pt slot at the default size), 6, then the marks in `captionStrong` 12 `camText`, wrapping under themselves. The dot grows with `@ScaledMetric(relativeTo: .caption)`, **10 at most**. Text: today's strings in today's order joined by " · " (the one-Split-take mark without its "1", see "Copy"): `SplitSessionCopy.mark(count:)`, `TakeLabel.unfinishedMark(count:)`, "Draft". The dot is `accessibilityHidden`; the card's label carries the marks |
| More | `TakeMoreMenu`'s shape: a 44 x 44 label, `ellipsis` 20 semibold `camText2`, at x 348 to 392 (the glyph's centre at 370, where Takes has it); its menu holds **Delete project** (`trash`, destructive role), which opens the existing confirmation dialog. The card `Button` and the `Menu` are siblings with `.buttonStyle(.plain)` (the Takes build note). Label "More, Our Coffee Story", hint per `ux.md` 10.1 |
| Button | The card minus More: `Button { router.path.append(.takes(id)) }`, not a `NavigationLink` (no system chevron) |
| Swipe | The system destructive action, `.tint(.red)` so the saffron tint does not colour it (the Takes walk), no full swipe |
| Pressed | Face #2E2E2E; the picture not dimmed |

### States drawn (00, 01)

Default; something waiting; all three marks wrapping; no finished take (script tile); thumbnail loading; pressed; a long title on two lines (the card grows to 88); swiped; the dark More menu open; the dark delete dialog (the system's, unchanged words, Cancel in `accent`).

## 01b Projects, empty (the first launch)

| Zone | y | Detail |
|---|---|---|
| Bar, large title | as 01 | `+` and the gear stay |
| `EmptyState` (dark) | from 154 | The list's first row, 6 under its top, left aligned at x 20: `IconTile` 44 (154 to 198; `camControl` over black #2E2E2E, `text.document` 22 `accent`, 7.33); 16; "No projects yet" `headline` 20 `camText` (214 to 238); 6; the message `subheadlineMedium` 15 `camText2`, two lines (244 to 283) |
| Dock | 746 to 896, black | 12 above the buttons: **Try the sample script** `EditButtonStyle(.primary)` 374 x 44 at y 758; 8; **New script** `EditButtonStyle(.secondary)` 374 x 44 at y 810 (`camControl` over black, `camText` 13.58); 8 to the home area |

Why the dock: it is where Record sits on the next page, so the first thing a new user taps is where the main action of every list page lives; it is in thumb reach on a 6.1 inch phone; and the words left aligned under the large title match the Takes page's empty words. `ux.md` 4.2 centres the group with the buttons inline; drawn as **01b-alt** for comparison, the CTO decides.

The sample button disables after the first tap (`ux.md` 9). VoiceOver: "No projects yet" is a header.

---

## The Script page (02, 03a to 03e)

### Geometry on the XR, default text size

| Zone | y | Detail |
|---|---|---|
| Bar | 44 to 88 | Inline. Back: `chevron.left` and the previous page's title ("Projects", or the script's title) in `accent`. Title "Script" or "New script" `bar` 18 `camText`, centred. Save: Jakarta Bold 17 `accent`; disabled: the system's grey. "Our Coffee Story" as the back label is 138 pt wide and ends at x 168, the centred "Script" starts at 182; a longer title is shortened by iOS ("Back") |
| Notice band (03d only) | 100 to 156 | See "Notice band" |
| Title field | 88 to 146 (or 156 to 214 under the band) | x 20, 374 wide, **58 tall** (12 above and below a 34 pt line, as the XR shows today); `fieldTitle` Jakarta SemiBold 22 `camText`; prompt "Give it a name" `camText2`; caret 2 x 24 `accent`. Vertical axis, up to 3 lines (AX: 05c) |
| Rule | 146 | `camLine` 1 pt, x 20 to 394 |
| Editor | 147 to the footer | `TextEditor`, `.padding(.horizontal, 16)`, so the text sits at x 21 (UITextView's 5 pt line fragment padding), **measure 372**; 8 pt top inset; `.scrollContentBackground(.hidden)` on black; caret `accent`; selection the system's from the tint. The hint "Paste your script here, or type it. Short sentences are easier to say on camera." in the body style, `camText2`, at x 21, y +8 |
| Footer, keyboard down | 780 to 862 (count only) | See "Footer" |
| Footer, keyboard up | 506 to 550 | On the keyboard (346 pt with QuickType, top at 550) |
| Keyboard | 550 to 896 (editor) or 595 to 896 (title field) | System, dark |

Lines visible on the XR (D; A, B and C in the variant table): keyboard down about 22.8 (155 to 780), keyboard up about 12.8 (155 to 506).

### The long-script variants (03b, 03c)

The same text, the same scroll position (paragraph 7, "Every morning, we start at six o'clock...", at the top of the editor's text area), the same caret (after "control." in paragraph 8, mid-paragraph, a 2 x 22 `accent` bar).

| Variant | Body colour | Contrast | Font, size | Line pitch | Measure, x | Background | Lines visible (down / up) |
|---|---|---|---|---|---|---|---|
| **A** | `camText` (#FFFFFF) | 21.00 | Jakarta Regular 17 | 25.4 (`.lineSpacing(4)`, today) | 372 at x 21 | black | 24.6 / 13.8 |
| **B** | `camText2` (white 79%, #C9C9C9 on black) | 12.68 | Jakarta Regular 17 | 25.4 (`.lineSpacing(4)`) | 372 at x 21 | black | 24.6 / 13.8 |
| **C** | `camText` | 17.40 | Jakarta Regular 17 | 25.4 (`.lineSpacing(4)`) | **340** at x 37 | a `camBg` panel at x 20, 374 wide, radius 4, 12 under the title field and 12 above the footer, 12 inside (plus the 5 pt fragment padding); no rule under the title | 22.7 / 11.7 |
| **D (recommended)** | `camText2` | 12.68 | Jakarta Regular 17 | **27.4 (`.lineSpacing(6)`)**, scaled with `@ScaledMetric(relativeTo: .body)` | 372 at x 21 | black | 22.8 / 12.8 |

Paragraphs are separated by an empty line, so the gap between paragraphs is one line pitch. Jakarta's own line at 17 is 21.4 pt (ascender 1038, descender 222, no line gap, per 1000), so `lineSpacing` 4 gives 25.4 and 6 gives 27.4.

**My pick: D, agreeing with `ux.md` 2.3.** From the drawings: A is the crispest at a glance and the most glaring as a page of paragraphs on black; B lowers the glare but the lines feel packed once the strokes stop glowing; D keeps B's softer text and gives each line air, which reads calmest over 03b's 22 lines; C turns the page into a form (a box in a box), narrows the measure to 340 and barely changes the glare (white glyphs still), so it is the fallback only if OLED smear shows on the iPhone 13 (`ux.md` R9). The honest cost of D: the user's words share `camText2` with the count and with the hint (see open question 3). Under Increase Contrast the body turns `camText`.

### Footer

**Keyboard down (full).** A `camLine` rule across the width, then padding 16 top, 16 bottom, 20 leading, 8 trailing:

| Row | Value |
|---|---|
| Count and Share | A 44 row: the count `footnote` 13 `camText2` ("697 words · 5 min 20 sec to read aloud"), wrapping; Share (`square.and.arrow.up` 20 semibold `accent`) in its 44 x 44 target at x 362 to 406 |
| Draft not saved | Only when the draft failed: `exclamationmark.triangle` 14 + 6 + "Draft not saved" `footnoteStrong` 13, both `rec` (5.63); 6 under the row |
| Long script | Only above 4,000 words: the triangle 14 + 6 + "Long script. A take is at most 30 minutes; split it into a few scripts." `footnote` 13 `camText2`, wrapping under itself; 6 under the line before |

82 tall with the count alone (rule at 780), 139 with both notes (rule at 723). The footer shows when there are words or a failed draft, as today.

**Keyboard up (compact, new).** Shown while the editor or the title field has focus and there are words; driven by the focus state, not a keyboard toolbar (`ux.md` R3). One 44 row directly on the keyboard, black, a `camLine` rule above it: the count at x 20 (`footnote` 13 `camText2`; when the draft failed, "4212 words" then the triangle and "Draft not saved" in `rec`), a flexible space, **Hide keyboard** (`keyboard.chevron.compact.down` 20 `accent`, 44 x 44 target at x 362 to 406; it sets focus to nil). Share does not show. When the script is long, the advice sits on its own line above the row (10 above it, 20 at the sides). The swap between the two footers follows the keyboard's own animation; a cut under Reduce Motion.

### Notice band (03d)

The Edit scale's band, a new small view (`NoticeBand`): x 20, 374 wide, 12 under the bar; `camControl` over black (#2E2E2E), radius 4, padding 10 top and bottom, 12 at the sides; `clock.arrow.circlepath` 14 `camText2` centred on the first line, 8 to the lines; lines 2 apart in `footnote` 13. "Restored your unsaved changes." in `camText2` (9.07) when the stale line follows, `camText` when alone; "The script changed since this draft." in `footnoteStrong` `camText` (13.58), the line that matters. 56 tall with both lines. The title field follows directly (its own 12 above). A band, not two plain lines, because on black two grey lines above a title read like part of the script; the band reads as a message about it.

**Discard changes** (decided at review, `ux.md` 14.2). A text button at the right end of the band's **first line**: "Discard changes" in `footnoteStrong` Jakarta SemiBold 13 `accent` (7.33 on #2E2E2E), no face, 12 from the band's trailing edge, at least 12 after the restored line, on the restored line's baseline. On the XR its label runs from x 278 to 382 at y 110 to 127, and the restored line (202 pt) keeps one line beside it. It sits on the first line, not centred on the band, because the stale line (219 pt) would then wrap and leave "draft." alone on a line; tied to "Restored your unsaved changes." it also reads as undoing exactly that. The band keeps its height (56 with both lines, 37 with the restored line alone). **44 tall to the touch, centred on that line**, so the target overflows the band by about 4 pt at the top (y 96.5 to 140.5), as Undo all edits overflows the Edit page's 36 pt band; the overflow must not grow the band (for example the label padded 14 above and below for `contentShape`, then padded back by -14). Label "Discard changes", hint "Brings back the saved script." (`ux.md` 10).

- **Larger text sizes:** the restored line is the flexible part and wraps under itself; the button keeps its one line. From `accessibility1` up the button moves to its own row under the lines, aligned with them, 44 tall (not drawn).
- **The alert:** tapping it opens a system alert, drawn dark on the board: title "Discard your changes?", message "The script goes back to the last saved version.", **Discard changes** (`role: .destructive`, the system red) and **Keep editing** (`role: .cancel`, bold, in the tint `accent`). Both labels are too long to share a row at 270 pt, so iOS stacks them with Keep editing last. An `.alert`, not a `.confirmationDialog`: with the keyboard up iOS 27 turns a dialog into a popover without its Cancel (the same reason as the Split take sentence editor).
- **Confirmed:** the saved script shows in the title field and the editor, the band goes, the draft is cleared, Save is disabled again. **Keep editing:** nothing changes.

### 02 New script

Back "Projects"; "New script"; Save disabled until the body has words. The title field focused (prompt and caret), the rule, the editor's hint, **no footer** (no words yet), the keyboard without QuickType (301 pt, "next" on the return key).

### 03e This script was deleted

The dark `EmptyState`, neutral: `IconTile` 44 at x 20, y 108 (20 under the bar), `trash` 22 `camText2` (9.07 on #2E2E2E); 16; "This script was deleted" `headline` 20 `camText`; no message, no button. **Save hidden** (it would do nothing, `ux.md` 9). The Takes page's deleted state (`ContentUnavailableView`, SF type) should use the same view.

---

## 04 The camera primer

A fitted dark sheet, the Export and Record choice sheets' family: `.presentationBackground(Theme.camBg)`, `.presentationCornerRadius(Theme.radius)`, `.presentationDragIndicator(.hidden)`, one detent measured from the content (`onGeometryChange`, as `RecordChoiceSheet`), the system dim over the Takes page, `.preferredColorScheme(.dark)`, `.tint(Theme.accent)`. No bar: "Not yet" / "Not now" closes it, as the Photos primer.

| Part | Value |
|---|---|
| Column | x 20, 374 wide; 24 from the sheet's top; 12 between parts; 16 before the primary; 4 between the primary and the text button; the home area under it |
| `IconTile` (new, shared) | 44 drawn, radius 4, `camControl` over `camBg` (#434343), `video` 22 `accent` (5.34). Replaces the 72 pt `accentSoft` disc. `accessibilityHidden` |
| Title | `headline` Bricolage SemiBold 20 `camText`, a header; focus lands here |
| Body | `row` 14 `camText` |
| Privacy promise (asking) | `footnote` 13 `camText2`, `PrivacyPromise.text` |
| Still works (switched off) | 16 after the body: "Still works:" `footnoteStrong` 13 `camText`; 8; two rows 8 apart: `checkmark` 14 semibold `mint` (5.32), 8, `row` 14 `camText`; the checks hidden from VoiceOver |
| Primary | `EditButtonStyle(.primary)` 374 x 44: "Allow camera and microphone" or "Open Settings" |
| Text button | "Not yet" / "Not now": `subheadline` SemiBold 15 `accent`, **centred** under the primary, 44 tall, full width to the touch. The built Photos primer has it at the leading edge; make both centred |

On the XR: asking, the sheet's top at **552** (344 tall with the home area); switched off, at **489** (407 tall). The page behind stays visible: "I am about to record this script".

---

## Dynamic Type to AX5 (05)

| Zone | At AX sizes |
|---|---|
| Bars | The system's: "Projects" grows to about 56 and fits; bar items and inline titles keep their size (Large Content Viewer) |
| Project card (05a) | **The picture and More on the first row** (picture 64 at the leading edge, More top right, its glyph up to 28), **the words under them at the card's inner width** (inset 14, 346 wide): title, read time, the marks line (dot 10). About 430 tall at AX5 with a two-line title. Different from the Takes card (title beside the picture) on purpose: project titles are the user's own sentences and need the width; "Take 3" does not |
| Empty state (05b) | `IconTile` hidden (decorative); the title, message and **both buttons in the scrolling column** (20 under the message, 8 apart, full width, growing with their labels), not docked: a docked pair would take a third of the screen. At rest on the XR the primary shows in full; 05b is drawn scrolled 90 pt so both show (the large title collapsed into the inline bar) |
| Title field (05c) | Wraps (vertical axis), up to three lines, then scrolls inside itself; 166 tall with two lines at AX5 |
| Editor (05c) | The body grows to 53 with D's line (about 72.8); about seven lines show with the keyboard down on the XR |
| Footer (05c) | Its text capped at **accessibility1** (`.dynamicTypeSize(...DynamicTypeSize.accessibility1)` on the footer; footnote then 23 pt): the count takes two lines instead of three and the editor keeps a line more. The count is secondary to the words being edited, so the cap costs little |
| Compact footer | The count alone ("697 words"), or "Draft not saved" in its place; Hide keyboard stays 44; the advice waits for the keyboard to go down (`ux.md` 8) |
| Camera primer (05d) | The sheet takes the large detent (top at 54); `IconTile` hidden; the words scroll; **the primary and the text button pinned at the bottom** (`safeAreaInset(edge: .bottom)`), a `camLine` rule above them once words scroll under. At AX5 the primary is 208 tall (three lines) and still visible without scrolling. VoiceOver keeps the reading order title, body, promise, actions (give the pinned group a lower `accessibilitySortPriority`) |

Other phones: cards, buttons and footers follow the width at the system margin (16 on 375 to 402 pt phones); the thumbnail stays 64; the editor's measure is the width minus 42. On the SE (667 pt) Projects shows about five cards; with the keyboard up (about 260 pt) the editor shows about seven lines at D's pitch.

---

## States

| State | Drawn | Notes |
|---|---|---|
| Projects normal, waiting, no take, loading, pressed, long title, swiped, More open, dialog | 00, 01 | |
| Projects empty | 01b (01b-alt for comparison), 05b | |
| New script empty, focused | 02 | Typing: the compact footer appears with the first word, Save enables |
| Script clean, keyboard down | 03a, 03b | Save disabled |
| Script editing, keyboard up | 03c | Save `accent` once dirty (drawn disabled: the caret only moved) |
| Restored and stale, draft not saved, long | 03d | Save enabled |
| Deleted | 03e | Save hidden |
| Primer asking, switched off | 04a, 04b | The three switched-off titles from `PermissionCopy` share the layout |
| AX5 | 05a to 05d | |
| Not drawn | | "Couldn't save" alerts (system, dark), the system permission dialog over the primer, the sample's double tap, the share sheet (system, dark) |

---

## Copy

Word for word as the app has it today, except these changes, decided at review (2026-10-17) and drawn:

| Where | Today | This round | Why |
|---|---|---|---|
| Projects card, the mark for one Split take | "1 Split take in progress" | **"Split take in progress"**. `SplitSessionCopy.mark(count:)` returns the bare words for 1; "N Split takes in progress" stays for older data with more than one | A script holds one Split take at a time (record 0061: `beginSplitSession` refuses a second), so the "1" is noise. Drawn in 01, 05a and the board |
| Camera primer, both switched off | "Recording needs it. Two taps in Settings turns it back on, and you land right back here." | **"Recording needs them. Two taps in Settings turn them back on. Then come back to Sayfie."** | Grammar ("them" for two permissions, "taps ... turn"), and iOS probably ends the app when a permission is changed in Settings, so "you land right back here" may not be true. Drawn in 04b |
| Camera primer, one switched off (camera or microphone) | The same sentence | **"Recording needs it. Two taps in Settings turn it back on. Then come back to Sayfie."** | As above. Not drawn: the layout is 04b's |
| Delete project dialog, message, when the project has a Split take in progress | "This deletes the script and its 3 takes (158.3 MB)." (the Split take not named) | **"This deletes the script, its 3 takes (158.3 MB) and its Split take in progress."**; with one take "This deletes the script, its take (52.1 MB) and its Split take in progress."; with no take "This deletes the script and its Split take in progress." (`ux.md` 11) | Its recorded sentences go too, so the dialog says so. The size still counts the takes. Without a Split take the message is today's. Drawn on the board |
| Script page, restored notes | (none) | **"Discard changes"**; alert "Discard your changes?" / "The script goes back to the last saved version." / "Discard changes" / "Keep editing"; hint "Brings back the saved script." | New, see "Notice band (03d)". Drawn in 03d and the board |

The VoiceOver additions `ux.md` 11 proposes are behaviour, not drawn; they follow `ux.md`.

**Not in this round's screens:** the Photos primer (`PhotosPrimerView`) has the same sentence, "Saving needs it. Two taps in Settings turns it back on, and you land right back here.", with the same grammar slip and the same promise. It should follow ("Saving needs it. Two taps in Settings turn it back on. Then come back to Sayfie.") when its page is redrawn (round 5).

---

## Answers to the brief's open questions

1. **The Projects card: mirror the Takes card, with a thumbnail, More, and a title one step up in Bricolage.** The card family (camBg, radius 4, 64 pt picture, More at the end, the whole card the button) makes the two lists one tap apart read as one app. The title is `barCompact` Bricolage SemiBold 16: the project's own words, in the family they wear as the Takes page's large title, one step above Takes' generated "Take 3" in `row` 14, and still on the Edit scale (not the paper 20). The thumbnail earns its place: on the home page your own face says "this one has a video" faster than reading, and Takes already makes it. No finished take: the script tile (`text.document` on `camControl`), so it never looks like a picture still loading. More with Delete project, the swipe kept as iOS's second route. `ux.md` prefers Jakarta SemiBold 15 for the title; the board draws both.
2. **The marks: folded into one line behind a 6 pt saffron dot, not chips.** A `camControl` chip on a `camBg` card is 1.76 : 1 against it, so its shape barely shows on black; to stand out it would need a saffron fill, which means "button" everywhere else. A dot at the start of a line, always in the same place, is the fastest scan cue for "something waits here" (Mail's unread dot), and the white SemiBold words under the grey read time say what. One line wraps cleanly at AX sizes, where chips stacked one per row. The chips are on the board as "Not chosen". Same answer as `ux.md`.
3. **The editor.** D (above). The title field stays `fieldTitle`, which is **Jakarta** SemiBold 22 in the code (not Bricolage), `camText`, now a vertical-axis field. The rule stays (`camLine`, inset 20): with two empty prompts on black it is what tells the name from the body; C replaces it with the panel's edge. With the keyboard up the footer becomes the compact 44 row on the keyboard (count, "Draft not saved", Hide keyboard), the advice on a line above when it applies, Share only with the keyboard down.
4. **The primer: a fitted dark sheet.** The full-height paper sheet was two thirds empty; fitted, the Takes page stays in view, the actions are in thumb reach, and the flow from the Record choice sheet to the primer to the camera stays one dark family. The 72 pt `accentSoft` disc becomes `IconTile` (44, radius 4, `camControl` #434343, `video` 22 `accent`, 5.34), the same tile the speech primer drew and the empty states use. "Still works:" with `mint` checkmarks: **5.32 on `camBg`, passes 3 : 1** for a glyph; the words beside them are `camText` (17.40). I moved the list above Open Settings, as `ux.md` proposes, so both states end with the same pair of actions.
5. **The first launch: the saffron primary and the grey secondary, both full width, are still right on black; I moved them into the dock.** Do not show a fake project: the sample button already makes a real one in one tap, and a ghost card would read as content that does not open. The dock puts the first tap where Record lives on the next page and in thumb reach; the words sit at the list's first row, as on the Takes page.

---

## Where I differ from `ux.md`

| Topic | `ux.md` | Drawn | Why |
|---|---|---|---|
| Card title | `subheadline` Jakarta SemiBold 15 | `barCompact` Bricolage SemiBold 16 | The project's name in the family of its own large title; both on the board (00, column B) |
| Card at AX sizes | Title beside the picture, as Takes | Picture and More on the first row, the words under them at full inner width | User titles are sentences; beside a 64 pt picture they get 240 pt and wrap to six lines at AX5 |
| Empty state | Centred group, buttons inline | Left aligned, buttons in the dock; drawn both (01b, 01b-alt) | Thumb reach, and the same place as Record on the next page |
| `IconTile` at AX sizes | Grows to 56 | Hidden | Decorative; at AX5 its 56 pt push the buttons below the fold |
| Primer at AX sizes | Nothing pinned | Actions pinned at the bottom | The one action must stay visible; the reading order is kept with a sort priority |
| Footer at AX sizes | Wraps freely | Text capped at accessibility1 | Keeps one more line of the script in view; the count is secondary |
| Restored notes | Two plain lines, "Discard changes" under them | A notice band, "Discard changes" at the right end of its first line (as the review asked) | On black, loose grey lines above the title read as script; the button on the first line keeps the band at its height |
| Script tile glyph | 24 | 22 | The Edit scale's tile glyph |
| Marks dot at AX5 | 10 at most | 10 at most | Aligned |

Aligned with `ux.md` after reading it mid-round: the title field in Jakarta with a `camText2` prompt; variant D's exact values; the footer's 16 pt padding; the primer's spacing, the centred "Not yet" and "Still works:" above Open Settings; Save hidden on a deleted script; the keyboard without QuickType on the title field.

## Found while drawing (for Gilfoyle)

- **The brief calls the title field Bricolage; the code has Jakarta** (`fieldTitle` is in the `.ui` family). Drawn Jakarta.
- **The tint is why Back looks brown on the XR walk** (`walk-xr-1`): `UIWindow.appearance().tintColor` is still `accentText`. It must become `accent` in this round, with `RootView`'s `.tint`.
- **The prompt "Give it a name" in `camText2` reads like a typed title** on black (02): 12.68 : 1 is close to the white of a real title. See open question 3.
- **The founder's XR shows no QuickType bar on the title field** and a globe layout; the editor gets QuickType. The compact footer must sit on whichever keyboard height comes up.
- **Long back labels**: "Our Coffee Story" fits beside "Script" on the XR; iOS shortens longer titles to "Back" on its own, nothing to build.

## Open questions

All five were decided by Gilfoyle at review on 2026-10-17:

1. **Card title**: decided, **Bricolage SemiBold 16** (`barCompact`), as drawn. The ux.md Jakarta 15 sample stays on the board for the record only.
2. **Empty state**: decided, **docked and left aligned (01b)**. 01b-alt is not used.
3. **The title prompt**: decided, **`camText2`**, judged on the XR walk with 02.
4. **AX layouts**: decided, **as drawn**: the primer's actions pinned, the footer's text capped at accessibility1, `IconTile` hidden at AX sizes, the card's words under the picture.
5. **"Discard changes"**: decided, **accepted** this round. Drawn in 03d and on the board with its alert, see "Notice band (03d)".

Still open: the XR walk's verdict on D and on the `camText2` prompt.
