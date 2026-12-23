Takes page spec for engineers, theme round 3: the page black with camBg cards on the Edit page's scale, a 64 pt thumbnail on every take card, a More menu (Favorite, Delete) in place of the chevron, a saffron star on favourite takes, a Split take badge on thumbnails of takes joined from a Split take, the Split take card as one button with no Carry on, three-letter months, one full-width saffron Record button in the dock, and the dark Record choice sheet (Full take, Split take), with every measure, token, state and AX5 layout; drawn in pen.dev at 414 x 896.

# Takes page, dark - spec for engineers (theme round 3)

Related: [[brief]] (`design/takes-dark/brief.md`), [[ux]] (`design/takes-dark/ux.md`: behaviour, states, words, VoiceOver), the Edit page's [[spec]] (`design/edit-page/spec.md`: surfaces, the component scale, radius, real sheets), the theme's [[spec]] (`design/theme/spec.md`, "02 Takes page", superseded by this file).

**How this file and `ux.md` split the work.** `ux.md` owns behaviour, states and words; this file owns what things look like and measure. `ux.md` was written while the screens were drawn; every word on the screens is its copy (section 10), and its token choices are followed except the four places listed in "Where I differ from ux.md".

## Files

| What | Path |
|---|---|
| Design file (pen.dev CLI, headless; a new file, no other `.pen` opened or saved) | `design/takes-dark/takes-dark.pen` |
| The scripts that draw it (pen.dev `execute` snippets and the runner), to regenerate after a change | `design/takes-dark/scripts/` |
| Stand-in thumbnails and source frames (the Edit page's stand-in speaker, `design/edit-page/images/camera-front.png`, cropped and dimmed with ffmpeg; 256 px squares; mockup only, never shipped) | `design/takes-dark/images/` |
| 00. Board: every component and state on black (the take rows with their thumbnail and its loading state, the thumbnail's crop rule, More on the cards, a favourite take, the More menu open, a finished take from a Split take with its badge, the Record choice sheet carrying on), the pairs used. 1720 x 1581 pt | `exports/00-components.png` |
| 01. The page: a Split take in progress (no thumbnail, More), an unfinished take and three finished takes (each with its thumbnail and More; Take 3 a favourite, with its star) | `exports/01-takes.png` |
| 01b. Empty: "No takes yet" and "Tap Record to make your first take." | `exports/01b-takes-empty.png` |
| 01c. Only a Split take in progress: its card (no thumbnail), then "No takes yet" and the Split take hint | `exports/01c-takes-split-only.png` |
| 02. The Record choice sheet over the page, **carrying on**: the page has a Split take in progress (5 of 8), so the Split take row reads "Carry on from sentence 6 of 8." | `exports/02-record-choice-sheet.png` |
| 03a. The page at AX5 (the thumbnail stays 64) | `exports/03a-takes-ax5.png` |
| 03b. The page at AX5, scrolled (the inline title; the unfinished and finished cards with the picture beside the title and the rest under it) | `exports/03b-takes-ax5-scrolled.png` |
| 03c. The Record choice sheet at AX5, carrying on | `exports/03c-record-choice-sheet-ax5.png` |

### How to read the mockups

- 414 x 896 pt (iPhone XR), PNG at 2x, iOS 18 chrome (notch status bar, text back button). Bricolage Grotesque and Plus Jakarta Sans; Inter for SF Pro on the status bar and the system swipe action; lucide icons stand in for SF Symbols (the names to build with are in the tables).
- The story: "Our Coffee Story", 142 words. A Split take in progress (5 of 8 sentences, one with old words, touched today), an unfinished take (38 sec, today), Take 3 (today), Take 2 (yesterday, joined from a Split take, so its thumbnail carries the badge), Take 1 (12 Oct, a landscape take). Take 3 and Take 1 are Full takes. The thumbnails are the same stand-in speaker in a dim room, cropped as each take's first frame would be: Take 3 and Take 2 portrait, Take 1 landscape (a closer square, because aspect-fill keeps the frame's full height).
- AX5 is drawn with the sizes `UIFontMetrics` gives each style at AX5 (row 14 to about 45, caption 12 to 43, footnote 13 to 44, subheadline 15 to 49, barCompact 16 to 51, the large title 34 to about 56). They are close, not exact; the build is checked on the XR.

---

## What changes against `design/theme/spec.md` "02 Takes page"

| Topic | Paper (theme round 1) | Dark (this round) |
|---|---|---|
| Page | `bg` paper | `black` |
| Bar | `bg`, title `text`, items `accentText` | Black (standard appearance `black`, shadow `camLine`, scroll edge transparent); title `camText`; Back system white, "Script" `accent` |
| Header line | Jakarta Medium 15 `text2` | `subheadlineMedium` 15 `camText2`; **the list's first row**, so it scrolls (`ux.md` 12.2) |
| Listen | 44 round secondary, `lineStrong` border, `accentText` glyph | 44 disc, `camControl` over black (#2E2E2E), `headphones` 18 `camText`, no border |
| Cards | `bgRaised`, 1 pt `line` border, radius 16, title Jakarta SemiBold 17 | `camBg`, no border, **radius 4**, title `row` 14, details `captionMedium` 12 |
| Card dates | Right-aligned "Oct 15, 8:40 PM" in `text3` | **Folded into the summary** as a day word ("· today", "· yesterday", "· 12 Oct"), `ux.md` 10.1. **The month is three letters** ("12 Oct", the founder, 2026-10-16): one rule in `SplitSessionCopy.day`, so every card follows. Use the abbreviated month format (`.dateTime.day().month(.abbreviated)`, which gives "12 Oct" in an en-GB or en-AU locale and "Oct 12" in en-US; keep the day-month order the app uses today) |
| Carry on | 32 pt saffron capsule, Bold 15 ink | **Removed** (the founder, 2026-10-16): the whole Split take card is the button that opens the Split take camera; the dots stay inside it, More beside it |
| Split take badge | None | **New**: `rectangle.split.3x1.fill` 12 `camText` on black 60%, radius 3, padding 3, bottom-left of the thumbnail, only on a finished take joined from a Split take |
| Keep / Delete | Small secondary / small destructive (outlined, `recOnLight`), 36, radius 10 | Small buttons 30, radius 4: Keep `camControl` face `camText`; Delete **no face, 1 pt `rec` border, `rec` text** |
| Sentence dots | saved `mint`, old words `accentDark`, not yet `lineStrong` | saved `mint`, old words `accent`, not yet `camLine` |
| Chevron | `text3` 13 | **Removed**: More (`ellipsis` 20 `camText2`, its own 44 target) marks the card's end on finished and Split take cards (the founder, 2026-10-16) |
| Favourite | None | **New**: Favorite / Remove favorite in More; a favourite shows `star.fill` 12 `accent` after its name |
| Long-press menu | Proposed in `ux.md` 12.3 | **Withdrawn**: More does its job in plain sight; no `contextMenu` on any card |
| Thumbnail | None | **New**: 64 x 64, radius 0, aspect-fill, on the finished and unfinished cards (not the Split take card); finished cards 80 tall, unfinished 92 (the founder's change after the review) |
| Dock | **Record** primary + **Split take** secondary, side by side, 50 high, radius 14 | **Record alone**, full width, `EditButtonStyle(.primary)`: 44 high, radius 4. A tap opens the Record choice sheet |
| Empty | "No takes yet" `text2` | "No takes yet" `subheadlineMedium` 15 `camText` + "Tap Record to make your first take." `footnote` 13 `camText2` (new copy, `ux.md` 12.1) |
| Sheets | Paper, system grabber | The Record choice sheet: dark, the Export sheet's shape; Full take's disc glyph `video.fill` |
| Unchanged | | Structure top to bottom, cards 10 apart, the order of the list, the swipe to delete, the system dialogs and alerts, the permission primer (paper, redrawn in round 4) |

---

## Surfaces and tokens

**No new token, no new colour.** The Edit page's two surfaces: the page is `black`; cards and the sheet are `camBg`; faces are `camControl` (white 18%).

| Token | Value | Role on this page |
|---|---|---|
| `black` | #000000 | Page, bar, dock |
| `camBg` | #1A1A1A | Cards, the Record choice sheet, the Split take disc in the sheet |
| `camControl` | white 18% | Listen disc (over black: #2E2E2E), the Keep face, the sheet's two rows (over `camBg`: **#434343**), a pressed card's face (#2E2E2E), the thumbnail slot while its picture loads (#434343; on a pressed card #545454) |
| `camLine` | white 16% | Not-yet sentence dots; the bar's shadow line when the list scrolls under it |
| `camText` | white | Large and inline title, card names, Keep, Listen glyph, the Split take badge's glyph, the sheet's title and row titles, "No takes yet" |
| `camText2` | white 79% | Header line, card details, the More glyph, the sheet's chevrons, the empty hint, the sheet rows' lines, the keeping spinner |
| `accent` | #F0B449 | Record's face, "Script", Cancel, the Full take disc, old-words dots, the favourite star |
| `accentDark` | #D0913A | Record pressed |
| `accentInk` | #2E2008 | Record's label and glyph, the Full take disc's glyph |
| `rec` | #E1573A | Delete on the unfinished card (text, `trash` glyph, 1 pt border); nothing else |
| `mint` | #43A213 | Saved sentence dots |
| `camText3` | white 45% | Not used on this page |

**Tint rule.** The page pins `.preferredColorScheme(.dark)` and `.tint(Theme.accent)` (and the dark environment, as the Edit page does); the Record choice sheet pins both again. Nothing under the Takes feature uses `accentText` any more.

**A correction to the Edit spec.** White 18% over #1A1A1A composites to **#434343**, not the #474747 the Edit spec's table uses; `accent` on it is 5.34, not 5.01 (`ux.md` 0.2 found the same). All pairs below are computed from the asset catalog's values.

### Pairs used (WCAG 2.x; text needs 4.5, glyphs and edges 3)

| Pair | Ratio | Where |
|---|---|---|
| `camText` on black / `camBg` / #2E2E2E / #434343 | 21.00 / 17.40 / 13.58 / 9.89 | Title; card names; Listen glyph; Keep, sheet row titles |
| `camText` badge glyph on the black 60% scrim | 5.74 at worst (scrim over pure white, #666666), 21.00 over black | The Split take badge; a glyph needs 3, so it passes over any frame |
| `camText2` on black / `camBg` / #2E2E2E / #434343 | 12.68 / 11.17 / 9.07 / 6.94 | Header line; details and the More glyph; details on a pressed card; sheet row lines |
| `accent` on black / `camBg` / #2E2E2E | 11.33 / 9.39 / 7.33 | "Script"; Cancel; old-words dots; the favourite star (on a pressed card 7.33) |
| The system menu (light material, black text, system red) | system | Platform surface, the system's colours (like the dialogs); none of ours |
| `accent` disc on #434343 | 5.34 | Full take disc |
| `accentInk` on `accent` / `accentDark` | 8.54 / 5.88 | Record, default and pressed; the Full take glyph |
| `rec` on `camBg` | 4.66 | Delete (text, glyph and border) |
| `rec` on #434343 / #2E2E2E | **2.65 / 3.64, fail** | Not used. See "Found while drawing" |
| `mint` on `camBg` / `camLine` dot | 5.32 / 3.22 | Saved dots against the card and against not-yet dots |
| `camBg` card on black | 1.21 | Surface, not information: every card is identified by its words |
| Thumbnail loading slot (`camControl` over `camBg`, #434343) on `camBg` | 1.76 | A placeholder, not information; the card's words carry everything (the picture is decorative to VoiceOver) |
| White on the system swipe red | about 3.4 | System surface, unchanged (`ux.md` R7) |

---

## Type (every style already in `Theme+Type.swift`)

| Element | Style | Font | Token |
|---|---|---|---|
| Large title | `largeTitle` | Bricolage Bold 34 | `camText` |
| Inline title (scrolled) | `bar` | Bricolage SemiBold 18 | `camText` |
| Back, "Script" | the global bar item font (`bodyStrong`) | Jakarta SemiBold 17 | system white / `accent` |
| Header line | `subheadlineMedium` | Jakarta Medium 15 | `camText2` |
| Card name | `row` | Jakarta Medium 14 | `camText` |
| Card detail and summary | `captionMedium` | Jakarta Medium 12 | `camText2` |
| Keep, Delete | `footnoteStrong` | Jakarta SemiBold 13 | `camText` / `rec` |
| "No takes yet" | `subheadlineMedium` | Jakarta Medium 15 | `camText` |
| Empty hint | `footnote` | Jakarta Medium 13 | `camText2` |
| Record | `subheadlineBold` (`EditButtonStyle.textStyle`) | Jakarta Bold 15 | `accentInk` |
| Sheet Cancel | `subheadlineMedium` | Jakarta Medium 15 | `accent` |
| Sheet title | `barCompact` | Bricolage SemiBold 16 | `camText` |
| Sheet row title | `subheadlineBold` | Jakarta Bold 15 | `camText` |
| Sheet row line | `captionMedium` | Jakarta Medium 12 | `camText2` |

Bold Text steps each weight up once (`Theme.weight(_:under:)`), as everywhere.

---

## The page (01)

### Geometry on the XR (414 x 896), default text size

| Zone | y | Detail |
|---|---|---|
| Status bar | 0 to 44 | System |
| Bar | 44 to 88 | System navigation bar. Back "Projects" (system chevron and label) at the left, "Script" at the right |
| Large title | 93 to 134 | "Our Coffee Story", x 20 |
| Header line | 148 to 192 | The line at x 20, vertically centred on the disc; Listen disc 44 at x 350 |
| List | from 208 | 16 under the header line; cards x 20, **374 wide**, **10 apart** |
| Split take in progress card | 208 to 280 (72) | |
| Unfinished take card | 290 to 382 (92) | Thumbnail at x 28, y 304 (centred on the card); text column at x 104, 276 wide |
| Finished take cards | 392 to 472, 482 to 562, 572 to 652 (**80 each**) | Thumbnail at x 28, 8 from the card's top; text column at x 104, 254 wide, centred on the picture |
| List bottom | 798 | The list ends 12 above Record and never scrolls under it |
| Dock | 798 to 896, `black` | **Record** at x 20, y 810, 374 x 44; 8 to the home area (854 to 862) |
| Home indicator | 862 to 896 | |

**The side margin is the system layout margin**: 20 on the XR (where iOS puts the large title), 16 on 375 to 402 pt phones. A SwiftUI `List` row and the large title both use it by default, so the cards align with the title on every phone. Do not hard-code 16 or 20.

### Bar

- Standard appearance: background `black`, shadow `camLine` (shows once the list scrolls under). Scroll edge appearance: transparent (the black page shows through). On iOS 26 and 27 a scroll edge with a background hides the large title (`Theme.configureNavigationBar`'s comment, `ux.md` R2), so keep it transparent and check the XR (iOS 18) and an iOS 27 phone with a list long enough to scroll.
- The large title collapses into the inline title (`bar` 18 `camText`, centred) when scrolled (03b).

### Header line (the list's first row)

"142 words · 1 min 5 sec to read aloud" (`ReadTime`, unchanged words), `subheadlineMedium` 15 `camText2`, one line on the XR at the default size; the Listen disc trailing, 12 after the text, centred on it. No card, no separator, no swipe, `listRowBackground` clear. It scrolls away with the list (`ux.md` 12.2).

**Listen disc.** 44 x 44 drawn and touched, a circle (discs may be round), `camControl` over black (#2E2E2E), `headphones` 18 semibold `camText`. Pressed: 70% (`EditButtonStyle.pressedOpacity`). Label "Listen", hint "Reads your script aloud." (`ux.md` 9.1).

### Cards (common)

| Part | Value |
|---|---|
| Card | `camBg`, radius 4, no border, no separator; `.listRowBackground` is the rounded `camBg` shape, `.listRowInsets` 0, `.listRowSpacing(10)`, `.scrollContentBackground(.hidden)` on a black page |
| Text column | Name `row` 14 `camText`; detail `captionMedium` 12 `camText2`, 2 under the name; wraps, never truncates |
| Pressed (Split take and finished cards, the cards that are buttons) | The card's face becomes `camControl` over black (#2E2E2E); every pair on it passes (table above) |
| Swipe (Split take and finished cards) | The system destructive swipe action, unchanged, no full swipe: iOS's second route to Delete beside More. The unfinished card has no swipe (it shows Delete) |
| More (Split take and finished cards) | A `Menu` with a 44 x 44 label (no face), `ellipsis` 20 semibold `camText2`, the card's trailing padding 2, so the glyph's right edge sits 14 in from the card's edge where the chevron was; centred on the card below AX sizes, top aligned with the title at AX sizes (the glyph up to 28). Its own target, beside the card's button, never inside it: in a `List` row two buttons both fire on any tap unless each has `.buttonStyle(.plain)` (or `.borderless`), so give the card's `Button` and the `Menu` that style and lay them out as siblings in an `HStack`. Pressed: the system's highlight on the glyph. Label "More, Take 3" (the card's name appended, open question 7), hint "Favorite or delete this take." (Split take: "Delete this Split take."), for `ux.md` to confirm |

### Split take in progress card (`SplitSessionRow`)

| Part | Value |
|---|---|
| Padding | 10 top, 12 bottom, 14 leading, 2 trailing (More's 44 target takes the rest); 72 tall with one-line words |
| Layout | Text column (fills, **310 wide** on the XR), 4, **More**, centred vertically; at AX sizes More is top aligned with the title (03a). No `AnyLayout` switch any more: the column and More sit side by side at every size |
| Button | The card minus More is one `Button` (`.buttonStyle(.plain)`) that opens the Split take camera for this session, as Carry on did (same route, same permission path); More is its sibling. Label "Split take in progress, 5 of 8 sentences, today", hint "Opens the camera to carry on." (the hint Carry on had, for `ux.md` to confirm) |
| More | The common More (above); its menu holds **Delete Split take** only (destructive role, the system red), which opens the existing Split take delete dialog |
| Words | "Split take in progress"; "5 of 8 sentences · today" (`SplitSessionCopy`, unchanged) |
| Dots | `SentenceDots(summary: true)` 8 under the detail, filling the text column (310 wide on the XR): capsules 4 high (6 at AX sizes), 3 apart, a window of 30. Saved `mint`, old words `accent`, not yet `camLine`. Replace the `light` colours (`.green`, `.yellow`, `systemGray4`) with these tokens |
| Carry on | **Removed.** `SplitSessionRow`'s Carry on face and its `AnyLayout` go; nothing replaces them inside the card |

### Unfinished take card (`UnfinishedTakeRow`)

| Part | Value |
|---|---|
| Padding | 8 top, bottom and leading, 14 trailing; **92 tall** |
| Thumbnail | 64 x 64 at the leading edge ("Thumbnail" below); 12 to the text column; the picture and the column are centred on each other (`HStack(alignment: .center, spacing: 12)`), so with the column 76 tall the picture sits 14 from the top and bottom |
| Words | "Unfinished take"; "38 sec · 29.4 MB · 1080p · today" (`TakeLabel.summary` plus " · " and `SplitSessionCopy.day`) |
| Buttons | In the text column, 10 under the summary (8 plus the line's own), side by side, 8 apart, packed left at the column's leading edge (x 104) |
| Keep | Small button 71 x 30 (at x 104, y 342): `camControl` face, radius 4, padding 10, `checkmark.circle` 14 + 5 + "Keep" `footnoteStrong` 13, both `camText` |
| Delete | Small button 81 x 30 (at x 183): **no face**, a 1 pt `rec` border inside, radius 4, `trash` 14 + "Delete" 13 SemiBold, both `rec` |
| Touch | Each 44 tall to the touch (7 above and below the drawn 30, inside the card's padding), never overlapping (both wider than 44, 8 apart) |
| Keeping | Both buttons at 45% (`EditButtonStyle.disabledOpacity`) and disabled; the system `ProgressView` in `camText2`, 8 after Delete |
| AX sizes | The picture stays 64 with the title beside it (top aligned, wrapping there); the summary and the buttons go under the picture at the card's text inset (x 14 in the card); Keep and Delete stack, Keep on top, 8 apart, each the card's full inner width (346), content left aligned (03b) |

The card is not a button: no pressed state.

### Finished take card (`TakeRow`)

| Part | Value |
|---|---|
| Padding | 8 top, bottom and leading, 2 trailing; **80 tall** (64 plus 8 above and below) |
| Thumbnail | 64 x 64 at the leading edge ("Thumbnail" below); 12 to the text column (x 104, 240 wide on the XR), which is centred on the picture. A take joined from a Split take carries the **Split take badge** on it (below); a Full take carries none |
| Words | "Take 3"; "1 min 4 sec · 52.1 MB · 1080p · today". The right-aligned date and time go (`ux.md` 10.1) |
| Favourite star | `star.fill` 12 `accent`, 4 after the name, centred on the title line (`@ScaledMetric(relativeTo:)` the row style, 24 at most); hidden from VoiceOver, and the card's label gains ", favorite". Only on a favourite take |
| More | The common More (above), 4 after the text column, at x 348 to 392 on the XR (glyph centred at 370). Its menu: **Favorite** (`star`) or **Remove favorite** (`star.slash`) when set, then **Delete take** (`trash`, destructive role, the system red), which opens the existing delete dialog. More items can join later, Delete stays last |
| Chevron | **Removed.** More marks the card's end; the whole card is the affordance, as on Projects |
| AX sizes | The picture stays 64, the title (and star) beside it (top aligned), the summary under the picture at the card's text inset (x 14 in the card), More trailing, top aligned with the title (03a, 03b) |
| Pressed | The face `camControl` (#2E2E2E); the picture is not dimmed |
| Swiped | The whole card moves, picture included (00) |
| Button | The card minus More is a `Button { router.path.append(.take(id)) }` (`.buttonStyle(.plain)`), not a `NavigationLink`, so no system disclosure chevron appears; More is its sibling, not its child |

### Split take badge (00, "from a Split take"; 01, Take 2)

| Part | Value |
|---|---|
| Where | On the thumbnail of a finished take that was joined from a Split take; never on a Full take, the unfinished card or the loading slot (it appears with the picture) |
| Shape | 18 x 18: `rectangle.split.3x1.fill` 12 `camText`, padding 3, on black 60% (`Color.black.opacity(0.6)`, the same black as `black`, no new token), radius 3 (a mark) |
| Position | Bottom-left corner of the picture, 4 in from its left and bottom edges (at x 12, y 50 from the card's top-left corner: 8 + 4 and 8 + 64 - 4 - 18). Photos' Live Photo badge pattern |
| Size | Fixed at every text size, like the thumbnail it sits on |
| Glyph | The same as the Record choice sheet's Split take row, so the two read as one thing |
| VoiceOver | Hidden; the card's label gains ", Split take" ("Take 2, Split take, 58 sec, ...") |
| Data | A new stored field on `Take` (how it was made), set by the join; old takes read as Full takes. Schema V9, a lightweight migration (the CTO's note in `cto-review.md`) |

Why only the exception is marked: a Full take is the common case, and saffron stays reserved for what can be pressed, so a badge on every Full take would be noise (the founder's call).

### The More menu (00, "More menu open")

- The system `Menu`, unstyled: on iOS 18 it is light (the app's root is still light; it turns dark with the root, like the dialogs). It opens anchored to More with no dim; the page under it stays as it is.
- Items are plain `Button`s with `Label`s (title left, symbol right, the system's 17 pt): Favorite (`star`) or Remove favorite (`star.slash`), a hairline, Delete take (`trash`, `role: .destructive`, so the system draws it red). Split take card: Delete Split take alone.
- Favorite toggles at once, with no confirmation and no toast: the star appearing beside the name is the feedback. Delete take and Delete Split take open the same confirm dialogs the swipe opens; nothing new can go wrong.
- No colour of ours inside the menu, so no new token; red here is the system's, not `rec`.

### Thumbnail (finished and unfinished cards)

| Part | Value |
|---|---|
| Size | **64 x 64 pt** at every text size (a picture, not text: it never scales with Dynamic Type) |
| Fit | Aspect-fill, centred, clipped to the square: `Image(uiImage:).resizable().scaledToFill().frame(width: 64, height: 64).clipped()`. A portrait take shows the middle of its height, a landscape take the middle of its width, so both fill the same square (00, "Thumbnail") |
| Radius | **0** (see "Radius: 0, not 3" below) |
| Border, overlay, shadow | None. No play glyph, no duration badge: the summary carries the duration |
| Content | The **first frame of the kept range** (the trim's start; a trimmed take shows what it opens on), or the **Cover image** once the Cover tool sets one |
| Loading | Until the picture is ready: the same 64 square in `camControl` (over `camBg`: #434343), radius 0, no spinner, no glyph. The picture replaces it with no animation; the words never move (00, both rows) |
| Failed | The slot stays as the loading square for that take; the card keeps working (it opens the Edit page, Keep and Delete work). No error on the page: the take itself is fine |
| VoiceOver | `.accessibilityHidden(true)`: decorative. The card's label stays as built |
| Not on | The Split take in progress card: its clips are not a take yet, and the dots say where it stands |

**How it is made (for the build).**

1. Once per take, off the main actor, with `AVAssetImageGenerator` on the take's file: `appliesPreferredTrackTransform = true` (a portrait take comes out upright, mirrored or not exactly as playback shows it), `maximumSize` 384 x 384 (the short side is then at least 216 px, above the 192 px a 64 pt square needs at 3x), `requestedTimeToleranceBefore` and `After` `.zero` so the frame is the trim's start, not the nearest keyframe.
2. Cached on disk beside the take's file as a JPEG (quality about 0.8, roughly 15 to 25 KB), the "thumbnails" storage category STO-1 already lists; deleted with the take.
3. Regenerated when the trim's start or the cover changes; a Cover image is used as it is, aspect-filled the same way.
4. The list reads the cached file; nothing is generated while scrolling, and a missing cache file is regenerated once, in the background.

**Radius: 0, not 3.** I chose 0, for three reasons:

- **It is the Edit page's rule for pictures.** The preview, the filmstrip frames (32 x 56) and the b-roll thumbnails are all radius 0; 3 belongs to marks (dots, capsules, the b-roll item chips), which are not pictures. The same frame shows in the Edit filmstrip, so the take looks the same on both pages.
- **It is the concentric answer.** The card is radius 4 and the picture is inset 8; a nested radius is the outer radius minus the inset, 4 - 8, so below zero, which means square. A 3 pt corner 8 pt inside a 4 pt corner reads as a separate tile or a button.
- **It reads as a video frame**, which is what it is (CapCut's drafts and the Photos grid do the same).

### Empty states (01b, 01c)

- Nothing at all: "No takes yet" (`subheadlineMedium` 15 `camText`) and "Tap Record to make your first take." (`footnote` 13 `camText2`), 2 apart, left aligned, 20 under the header line (the list's second row, unboxed). The dock is unchanged.
- Only a Split take in progress (at most one per script): its card, then the same pair with `SplitSessionCopy.emptyHint` (drawn as **"Tap your Split take to carry on, then tap Finish to make your first take."**, 20 under the last card). The built copy, "Carry on, then tap Finish to make your first take.", names a button that no longer exists; the new line is my proposal for `ux.md` to confirm (open question 8).
- Both go into the same `List` as the cards, so the page has one scroll container in every state (`ux.md` 12.2).

### Dock and Record

`EditButtonStyle(.primary)`, unchanged: 44 high, full width (374 on the XR), radius 4, `accent` face (`accentDark` pressed), `record.circle` 18 semibold + 8 + "Record" Bold 15, both `accentInk`. The dock is `black`, the list ends 12 above the button, 8 between the button and the home area. Label "Record", hint "Asks how you want to record." (`ux.md` 9.1). The dock's Split take button is removed.

---

## The Record choice sheet (02)

A reusable view (`RecordChoiceSheet`), not built inside `TakesView`: Listen's Record button opens it too in round 5 (`ux.md` 12, note).

| Part | Value |
|---|---|
| Sheet | `.presentationBackground(Theme.camBg)`, `.presentationCornerRadius(Theme.radius)`, `.presentationDragIndicator(.hidden)`, one fitted detent measured as the Export sheet measures its content, the system dim, `.preferredColorScheme(.dark)`, `.tint(Theme.accent)` |
| Height on the XR | 236 with the home area: its top at **660** |
| Bar | 44 high, 6 from the sheet's top (666 to 710): **Cancel** at x 16 (`subheadlineMedium` 15 `accent`, 44 to the touch), the title **"Record"** centred (`barCompact` 16 `camText`, a header for VoiceOver). Copy the Export sheet's `bar` view |
| Rows | Two, 8 under the bar and 8 apart: Full take 718 to 778, Split take 786 to 846; 16 to the home area |
| Row | 382 x **60** (grows with text), `camControl` face over `camBg` (#434343), radius 4, padding 12 top and bottom, 14 at the sides; the whole row is the target |
| Disc | 32 round at x 30, centred, 12 to the text. Full take: `accent` with **`video.fill`** 16 `accentInk` (the camera: the founder's call, 2026-10-16; lucide `video` stands in on the mockups). Split take: `camBg` with `rectangle.split.3x1.fill` 16 `camText` |
| Words | Title `subheadlineBold` 15 `camText`, the line `captionMedium` 12 `camText2`, 2 under it, text at x 74. Full take: "Full take" / "The whole script in one go." Split take: "Split take" / "One sentence at a time. Redo any sentence." (`ux.md` 10.2) |
| Carrying on | **One Split take in progress per script** (the founder, 2026-10-16; record 0053's "several are allowed" is withdrawn). While the script has one, the Split take row **carries it on** instead of starting a new one, and only its line changes: **"Carry on from sentence 6 of 8."** (the next unsaved sentence over the sentence count, the same numbers as the card's dots). Glyph, title, disc, chevron, size and order stay. Keep "6 of 8" together with non-breaking spaces (`6\u{00A0}of\u{00A0}8`) so the count never splits across lines at large sizes (03c). With no session in progress the line is "One sentence at a time. Redo any sentence." (00, both states; 02 and 03c draw the carrying-on state, since the page behind has a 5 of 8 card) |
| Starting over | Only through More > Delete Split take on the card, then Record > Split take. The sheet never offers "start new", so nothing is deleted by surprise. The store enforces the rule: `beginSplitSession` refuses when the script already has a session in progress |
| VoiceOver | The row reads its line as it shows it ("Split take, Carry on from sentence 6 of 8."); no extra hint |
| Chevron | `chevron.right` 14 semibold `camText2`, 14 in from the right, centred |
| Pressed | The row at 70% |
| After a tap | Both rows disable at once (no double push); the route is pushed, or the primer presented, in the sheet's `onDismiss`, never while it is on screen (`ux.md` 8) |

The primary is carried by the saffron disc, not a saffron face: both rows have the same shape, so Split take does not read as the escape (question 2 below). The rejected alternative, two stacked buttons, is on the board (00, "Not chosen").

---

## States

| State | Drawn | Notes |
|---|---|---|
| Normal | 01 | |
| Pressed: Split take card, finished card | 00 | Face #2E2E2E |
| Pressed: Listen, Record, sheet rows | 00 | Listen and rows 70%, Record `accentDark` |
| Keeping | 00 | Buttons 45%, spinner |
| Thumbnail loading (finished and unfinished cards) | 00 | The empty `camControl` 64 square, radius 0 |
| Swiped | 00 | System action |
| Favourite | 00, 01 | The star after the name (Take 3) |
| More menu open | 00 | The system menu over the next card |
| Empty, only a Split take in progress | 01b, 01c | |
| Sheet open | 02 | Page under the system dim; the Split take row carrying on |
| Sheet open, no Split take in progress | 00 ("Record choice sheet") | The Split take row's usual line |
| Scrolled | 03b | Inline title, `camLine` bar shadow |
| No permission yet, errors, a deleted script | not drawn | As `ux.md` 2 and 6: the paper primer after the sheet closes, the system "Couldn't save" alert, `ContentUnavailableView` on the dark page |

---

## Dynamic Type and other phones

- **Up to xxxLarge**: the default layout holds; text grows, card heights follow, drawn controls follow their labels (never under 30 for small buttons, 44 for Record), touch areas stay 44.
- **AX sizes (03a to 03c)**:
  - Bar: the system's. The large title is drawn truncated ("Our Coffee…") because `UINavigationBar` truncates a large title rather than wrapping it on iOS 18 as far as I know; `ux.md` 7 expects it to wrap. Check on the XR at AX5 and follow what iOS does; VoiceOver reads the full title either way.
  - Header line: wraps beside the disc (three lines at AX5); the disc trailing, top-aligned with the first line, `@ScaledMetric` capped at **56** (glyph about 30). It scrolls away.
  - Split take card: the column with More beside it, top aligned; no Carry on, so the card is about 88 pt shorter at AX5 than before (Carry on's 74 plus the 14 gap).
  - Thumbnail: **stays 64**. The title sits beside it (top aligned, 12 apart) and wraps there; the summary, and on the unfinished card the buttons, go under the picture, 8 below it, at the card's text inset (14). Build it as an `AnyLayout` switch on `dynamicTypeSize.isAccessibilitySize`, the same switch the Split take card uses: below AX sizes the column sits beside the picture and the card grows past 80 when the column is taller (the picture stays centred); at AX sizes the layout above. A true text flow around the picture is not worth a custom layout: below AX the column always fits beside it, at AX it never does.
  - Unfinished card: Keep and Delete stacked, full inner width (346 x 74 at AX5); the card 408 tall.
  - Finished card: the title beside the picture, the summary under it; More top aligned with the title (glyph up to 28); 244 tall (296 for Take 1, whose summary wraps to four lines).
  - Record: full width, pinned, about **80** high at AX5 (its label and the scaled icon); the dock grows to 120 (776 to 896).
  - Sheet: the bar stacks (Cancel above the title, both left aligned), as the built Export sheet does; each row stacks the disc (44 at most, glyph 24) above the title and line, the chevron trailing and centred; the sheet is 789 tall at AX5 (its top at 107) and fits; above the large detent it scrolls (`scrollBounceBehavior(.basedOnSize)`).
- **Other phones**: cards and Record follow the width at the system margin; the sheet's rows follow the width at 16; nothing else moves. The thumbnail stays 64 on every phone, the text column takes what is left. The SE (667) shows the header, the Split take card, the unfinished card and about half a finished card above Record at the default size (the cards are 28 taller than before).
- **Reduce Motion**: the system sheet fades; card removal is a cut.

---

## Answers to the brief's open questions

1. **Finished take row: fold the date, keep the chevron** (the chevron was later replaced by More, the founder's call after the review; the reasoning about the date stands). I agree with `ux.md` 13: the right-aligned date is the first thing to break at large sizes, and with the day folded in all three kinds of card speak about time the same way ("· today" is already on the Split take card). The chevron stays because it is the only mark that separates a card that opens a page (finished) from one that opens the camera (Split take, with its Carry on face) and one that is not a button (unfinished, with its own buttons); the Projects rows carry one too. `TakeLabel.summary` stays as it is (the Edit page uses it); the row appends " · " and `SplitSessionCopy.day`.
2. **Record choice sheet: two rows in their own `camControl` faces, a leading disc and a chevron each, Full take's disc saffron.** I first drew two stacked buttons (saffron and grey) and moved to rows after reading `ux.md` 13: for a nervous first-time user the choice is made on the second line ("the whole script in one go" or "one sentence at a time"), which a row shows where the eye goes, and saffron next to grey reads as "main action and escape", while Split take is an equal way in (and the easier one for a beginner). Equal shapes keep the reading fast (two 60 pt targets, Full take on top), the disc still marks the founder's primary, and the page keeps one saffron fill (Record). Not one grouped list like the Export sheet's: those rows are settings, these are two actions, and separate faces give each its own pressed state. Confidence medium; the founder's walk with a first-time user is the cheap test (`ux.md` R6).
3. **Keep and Delete: small buttons (30 drawn, 44 to the touch), side by side and packed left; stacked at full inner width from AX1.** Full-width buttons would make the recovery card louder than Record, which is the page's one big action; the small button is already on the Edit scale. Delete is outlined (no face, `rec` border and text, 4.66 on `camBg`) because red text on `camControl` fails AA (2.65 on a `camBg` card).

## Where I differ from `ux.md`

| Topic | `ux.md` | Drawn | Why |
|---|---|---|---|
| Side margin | 16, cards 382 | The system layout margin: 20 on the XR (cards 374), 16 on narrower phones | The large title sits at the system margin (20 on the XR); a fixed 16 puts every card 4 pt left of the title. A `List` follows the margin by default, so this is also less code |
| Chevrons in the cards and the sheet | `camText3` | `camText2` | The Edit spec reserves `camText3` for disabled glyphs and never text; a `camText3` chevron reads as disabled. `camText2` is the Edit page's quiet glyph (its ✕ and ‹), 11.17 on `camBg`, 6.94 in the sheet |
| Card padding | 12 top and bottom for every card | Finished 8 (52 tall), Split take 10 / 12, unfinished 10 / 10 | 12 would make a finished card 60, against `ux.md`'s own "about 52 (the Export row)"; 52 is the measured two-line row |
| Large title at AX | Wraps to three lines | Drawn truncated | What I expect `UINavigationBar` to do on iOS 18; to verify on the XR, either is acceptable |

Agreed and drawn as `ux.md` says: the copy (section 10), Back white and "Script" saffron, the header line at 15 and as the first list row, the 44 Listen disc, old-words dots `accent`, Delete outlined, the choice rows with discs, the dock 12 under the list with no hairline.

## Found while drawing (for Gilfoyle)

- **`EditButtonStyle.destructive` fails AA where it is used.** Its `rec` label on a `camControl` face measures 2.65 on a `camBg` sheet (3.64 over black). "Remove from Sayfie" in the Export sheet's Save to Photos step draws it today. Fix: the destructive role draws no face, a 1 pt `rec` border inside and `rec` text, as the Delete on this page (4.66). `ux.md` 14.1 asks whether that is its own fix first; I agree it should be, since it is shipping.
- **The Edit spec's #474747 composite** should read #434343 (accent on it 5.34).

## Open questions

1. **The permission primer stays paper this round** (the brief). A dark choice sheet, then a bright primer, then the black camera is the worst moment in this flow (`ux.md` R3). Pinning the primer dark now is one view; I would do it in this round's build if you allow it.
2. **The large title at AX sizes**: truncation or wrapping, decided by what iOS 18 and 27 actually do on the XR and an iOS 27 phone. If iOS truncates and you want the full title visible, the alternative is `.navigationBarTitleDisplayMode(.inline)` at AX sizes only, which I do not recommend (it changes the page's shape for one setting).
3. **Back white, "Script" saffron** (`ux.md` 14.4): drawn as `ux.md` proposes, matching the built Edit page. If you prefer both bar items saffron (the old tint rule), it is one appearance change and nothing else moves.
4. **The system swipe action** keeps the system red fill, the only red fill on the page. It is a platform surface like the dialogs; tinting it `camControl` would obey "never a red fill" but would weaken the warning on the one destructive gesture. I lean system red.
5. **The unfinished take's thumbnail.** An unfinished take is a file recovered after an interruption; if the generator cannot read a frame from it before Keep finishes the file, the slot stays as the loading square (drawn as "Failed" above) and is retried once after Keep. If the build finds the generator reads these files fine, nothing changes. Worth one check on the XR with a take cut by a call.
6. **Favourite needs a stored field.** An `isFavorite` flag on the take is a persisted-schema change (a versioned migration, per the workspace rule), not just a view. Drawn: a favourite only gains its star; it is not pinned to the top, not filtered, and the list order stays newest first. If the founder wants favourites first, that is one sort rule and nothing on the card changes.
7. **More's VoiceOver label.** Four "More" buttons on one page read the same in the rotor; I propose "More, Take 3" (the card's name appended) for `ux.md` to confirm.
8. **The Split take empty hint.** With Carry on gone, `SplitSessionCopy.emptyHint` ("Carry on, then tap Finish to make your first take.") points at nothing. Drawn: "Tap your Split take to carry on, then tap Finish to make your first take." for `ux.md` to confirm or reword.

### Closed

- **`ux.md` 11, "Split take chosen while one is in progress"** (a new session started beside the old one, record 0053) and **`ux.md` 14 open question 2** (whether the row's detail should change when a session exists) are closed by the founder's call: one Split take in progress per script, and the Split take row carries it on with "Carry on from sentence 6 of 8."
