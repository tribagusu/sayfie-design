Captions tabs UI spec, v3 (2026-12-05, evening): five tabs, Lines, Style, Text, Layout, Color; Delete as a trash icon at the right end of the tab row; while Sayfie listens, a ring with the percent in the middle of Lines and a small ring in the trash's place on the other tabs; the slot under the tabs is gone; the notice row of v2 stays.

**Status.** v1 (three tabs) and v2 (five tabs, the bottom slot) were built on `sayfie-app` branch `captions-tabs`. **v3 proposed, waiting for Gilfoyle's review**, for the founder's calls in [[decisions]] "2026-12-05 - Captions: the listen as a ring in Lines, Delete as a trash icon by the tabs". Drawn as HTML/CSS mockups rendered to PNG with headless Chrome (pen.dev is retired). Nothing in `repo/` changed.

Sections marked **[v3]** changed on 2026-12-05 (evening). Sections marked [v2] are v2 as proposed and built, unchanged. The v2 exports are in `exports/v2-slot/`, the v1 exports in `exports/v1-three-tabs/`.

# Captions tabs - spec for engineers

Related: [[brand]], [[decisions]] (2026-12-05, four entries), `design/cover-tabs/` (the tab form), `design/edit-page/` (the pane, the sliders), `docs/SAYFIE.md` REV-16 and AS-1 to AS-9, record 0130.

All sizes are points at the Large text size, unless a size is named. v3 is drawn on the **iPhone XR, 414 x 896** (iOS 18, inline bar 44: the pane body is 294) and on **375 x 667** (body 240). v2 was drawn on 402 x 874 (body 256).

---

## 1. Files [v3]

| What | Where |
|---|---|
| v3 exports (phones at 3x, boards at 2x) | `design/captions-tabs/exports/v3-*.png` |
| v2 exports, superseded | `design/captions-tabs/exports/v2-slot/*.png` |
| v1 exports, superseded | `design/captions-tabs/exports/v1-three-tabs/*.png` |
| Tokens, type, the page, the pane (v3 is `page3` and the parts after the "v3" line: `XR`, `V3`, `tabs3`, `ringBig`, `ringSvg`) | `mockup/lib.mjs` |
| Screens, boards, the tab row measurements, contrast pairs | `mockup/screens.mjs` (v2: `mockup/v2/screens-v2.mjs`, v1: `mockup/v1/screens-v1.mjs`) |
| Rebuild: `node design/captions-tabs/mockup/build.mjs [--v1 or --v2] [id-prefix]`. It prints each body's visible height and overflow, each tab row's width against its room ("tabs row/room"), then contrast. `node .../build.mjs m-tabs` prints only the tab row table of section 4 | `mockup/build.mjs` |

## 2. Exports [v3]

| File | Shows |
|---|---|
| `v3-00-board.png` | Every v3 screen side by side |
| `v3-01-lines-generating.png` | The first visit: opens on Lines, the ring at 40%, the trash's corner empty |
| `v3-02-lines.png` | Lines after the listen, the trash at the right of the tabs |
| `v3-03-lines-permission-card.png` | Lines with "Captions can be timed by your voice" on top, the trash showing |
| `v3-04-style-generating.png` | Style during the listen: the small ring in the trash's place |
| `v3-05-text.png` | Text with the trash |
| `v3-06-small-375-lines-generating.png` | 375 x 667, Lines with the ring |
| `v3-07-small-375-color.png` | 375 x 667 at **xLarge**: the tabs scrolled to Color, a fade at the left, the trash where it always is. At Large with the proposed spacing the five tabs fit on 375 (section 4), so xLarge is the first size where this happens |
| `v3-08-ax3-tabs.png` | The tab row at AX3 on 414 and 375 (opened on Lines while listening, Style, Color scrolled in), and Lines with the ring at AX3 |
| `v3-09-sizes.png` | The tab row on both phones with 8 and 4 between tabs, the trash and its 44 target, the big ring at 0, 40, 100%, the small ring |

---

## 3. The structure [v3]

From top to bottom, inside the pane body that `PaneLayout` gives:

1. **The tab row**, 36: the five tabs (Lines, Style, Text, Layout, Color) at the left, the **corner** at the right (the trash, the small ring, or nothing; sections 5 and 7). A 1 pt `camLine` hairline under both. The pane **opens on Lines** every visit; the tab is remembered while the pane stays open (v2).
2. **The tab's content**, a `ScrollView` that takes all the rest. Every tab stays a scroll view.
3. **The notice row**, only while a notice shows, 48 (section 10, v2).
4. **The bar**, 48: ✕, Captions, ✓, as built.

What goes from v2: the slot (v2 section 3 item 3 and section 6) in full, so the content gains its 36 (42 in Lines, with the hairline and the 6 above it). Section 16 lists the removed parts.

**The line editor** is unchanged: it replaces the tab row, corner included, with its own Delete line. It cannot open during a listen, since Lines has no rows then.

## 4. The tab row [v3]

### Layout

| Part | Size |
|---|---|
| Leading inset | 16 |
| Each tab | the name plus 10 inside on each side (min 44), 34 for the name, 2 for the underline; `rowBold` as built |
| Between tabs | **4** (proposed for Captions; v2 passed 8, Cover keeps 20) |
| Trailing inset | 4, inside the scroll content, before the corner |
| The corner column | **47**: the 44 target and 3 to the phone's edge (as the bar's ✓, which sits 3 from the edge). Fixed: it never scrolls, never moves, never changes width |

The tabs live in a horizontal `ScrollView` whose frame ends where the corner column starts (`PaneTabs` with the `spacing` parameter and a trailing accessory). So the room for the tabs is the phone's width minus 47: **367 on 414, 355 on 402, 328 on 375**.

### Measured (Chrome, Plus Jakarta Sans Bold, `rowBold` scaled with `callout`)

Row = 16 + the five tabs + the gaps + 4. "fits (n)" leaves n spare; "over n" scrolls.

```
Size    row, gap 8 / gap 4   414 (room 367)          402 (room 355)          375 (room 328)
                             gap 8      gap 4        gap 8      gap 4        gap 8      gap 4
Large   336 / 320            fits (31)  fits (47)    fits (19)  fits (35)    over 8     fits (8)
xLarge  362 / 346            fits (5)   fits (21)    over 7     fits (9)     over 34    over 18
xxLarge 382 / 366            over 15    fits (1)     over 27    over 11      over 54    over 38
xxxL    408 / 392            over 41    over 25      scrolls    scrolls      scrolls    scrolls
AX1     454 / 438            over 87    over 71      scrolls    scrolls      scrolls    scrolls
AX3     592 / 576            over 225   over 209     scrolls    scrolls      scrolls    scrolls
```

Words at Large: Lines 35.2, Style 35.1, Text 28.6, Layout 47.0, Color 37.7, 184 in all. xLarge is measured at 16 (the mockup rounds 15.75 up), so xLarge rows are about 3 wider than the phone will draw; no verdict changes. xxLarge on 414 with 4 fits by 1 on paper: SwiftUI may measure a point differently, and either outcome is a designed state.

### The fix for 375 at Large

With v2's 8 the row is **8 over on 375 at Large**: Color would sit under the fade at the default size. The options, smallest first:

| Change | Result on 375, Large | Verdict |
|---|---|---|
| **Spacing 8 to 4** | 320 in 328, **8 spare**. Names stand 24 apart (10 + 4 + 10), v2 had 28 | **Recommended.** One number on a parameter v2 already added |
| Spacing 8 to 6 | 328 in 328, 0 spare | No: any rounding scrolls it |
| Inside padding 10 to 8, spacing 8 | 316, 12 spare | Works, but it is a second parameter on `PaneTabs` (or changes Cover too), and the underline hugs the names tighter |
| Corner to the edge (3 to 0) and trailing inset 4 to 0 | 329, still 1 over | Not enough alone |
| Smaller trash glyph (17 to 20) | No change | The 44 target sets the column, not the glyph |
| Leading inset 16 to 8 | 328, 0 spare | No: breaks the pane's 16 side line |

With 4 the row fits without scrolling up to **Large on 375, xLarge on 402, xxLarge on 414**. Above that only the tabs scroll.

### Scrolling (as v2, now inside the tab frame)

- **The chosen tab scrolls fully into view**, 16 from the edge of the tab frame (to its end for Color), on open and on every selection (`ScrollViewReader.scrollTo`). 0.2 s ease in out, none with Reduce Motion.
- **A 24 pt fade** (`camBg` to clear) at an edge of the **tab frame** that has tabs past it: at the right it ends where the corner column starts, so it never lies over the trash; at the left only when tabs are scrolled out there. Drawn over the names, not over the hairline, no touches.
- The corner does not move when the tabs scroll (`v3-07`, `v3-08`).

At AX3 on 375, opened on Lines, Layout starts just past the frame's edge, so no name is cut and the fade lies on empty space (`v3-08`). The row still scrolls on a swipe, and VoiceOver reads "1 of 5". Accepted (section 17, question 5).

## 5. The trash [v3]

| | |
|---|---|
| Symbol | `trash`, **18 semibold**, `camText2` (the bar's ✕ colour) |
| Target | **44 x 44**, from 4 above the 36 row to 4 under the hairline: the track's empty bottom 4 and the content's top padding (every tab has at least 4). 3 from the phone's edge. The glyph sits in its middle, 18 from the row's top, in line with the tab names (17) |
| Colour choice | `camText2`, not `rec`: it is on screen on every tab all the time, so a red icon would shout over the content and read as an alert; iOS itself tints toolbar trash icons as ordinary controls and keeps red for the destructive moment, and Undo covers a wrong tap |
| Does not scale | Fixed 18 at every text size (like the bar's icons). At the accessibility sizes the **Large Content Viewer** shows it: `accessibilityShowsLargeContentViewer { Label("Delete captions", systemImage: "trash") }` |
| Pressed | The built button highlight (opacity 0.5 while pressed). No haptic |
| Shows | Whenever no listen runs: ready, a card showing, a failed listen, no lines |
| During a listen | Hidden (`opacity(0)`, `accessibilityHidden`, no hit testing) but **laid out**, so its place stays reserved and the tabs never shift. On Lines the corner is empty; on the other tabs the small ring stands there (section 7) |
| Swap | Small ring to trash, and back, cross-fade 0.2 s in the same 44 frame. Reduce Motion: the same cross-fade (no movement) |

**How the target reaches past the row.** Put the corner in an `.overlay(alignment: .topTrailing)` on the pane body (so it is above the content's `ScrollView` in z-order), with a 44 x 44 frame offset 4 up from the body's top. Check on the XR that a tap 3 above and 3 below the glyph's box lands on the trash, and that the content's top row still scrolls. Fallback if it does not: a 44 row for Captions' tabs (costs 8 of content). See open question 3.

What a tap does is v1 and v2's Delete, unchanged:

| When | Result |
|---|---|
| Captions are ready | Acts at once, no question. The pane closes, the caption leaves the picture, the caption lane leaves the track, the Captions tile loses its dot. The notice stands in the summary's place: "Captions deleted." and Undo |
| Undo | The lines, the edits and the look come back as they were when the trash was tapped, also changes not yet confirmed with ✓. The pane stays closed |
| Undo not tapped | Gone after 5 seconds, 10 with VoiceOver (`HintLine.undoSeconds`). Any other edit, leaving the page or a new notice ends it too |
| The delete cannot be saved | The pane stays open, nothing changes, the alert "Couldn't delete captions" with the built message |
| Captions opened again later | A new listen, with the last saved look |

## 6. The listen in Lines: the big ring [v3]

While a listen runs (`CaptionsBand.listening`), Lines' content is one centred group instead of its rows:

| | |
|---|---|
| Ring | **64** across, stroke **4**. Track `camControl`, fill `accent` (saffron), `lineCap: .round`, starting at 12 o'clock and running clockwise (`Circle().trim(from: 0, to: p)`, rotated -90°). At 0% only the track |
| Percent | Inside the ring, centred: `subheadline` (Plus Jakarta Sans 15 semibold) `camText`, **monospaced digits** (`.monospacedDigit()`), "40%". It scales with the text size up to **xxLarge** and stops there (`dynamicTypeSize(...xxLarge)` on the number only), so "100%" stays inside the ring's 56 inner width at every size |
| Words | 12 under the ring: "Generating captions…" (one ellipsis character, U+2026), `footnote` `camText2`, centred, any number of lines, 32 from the sides |
| Position | The group is centred vertically and horizontally in Lines' content area (from the hairline under the tabs to the bar, or to the notice row when one shows). It does not scroll |
| Ring size | Fixed 64 at every text size. At AX3 the group is about 120 high in 236 of room on 414 (`v3-08`); the words keep one line on 414 and wrap to two on 375 |
| Progress | `CaptionsBand.percent`, as built; each change animates the fill `.linear(0.3)`, as the built rail did. **Reduce Motion: no animation, the fill jumps to each value** |
| The end | Done: the fill reaches 100% (0.3 s), then the group fades out and the rows fade in, 0.2 s, and the list opens on the line being spoken. Reduce Motion: 100% shows, and 0.3 s later the rows replace it at once |
| Failed or no speech | The group leaves; the failure card shows as the first row of Lines (section 8), above the rows if there are any |
| Not a button | No action, no touch target |

**Any listen**, the first one and one after Allow or Try again on a take that already has lines: the ring replaces the rows until it ends ("the lines appear when it ends"). See open question 2.

The picture and the caption lane are empty during the first listen, as built.

## 7. The listen on the other tabs: the small ring [v3]

On Style, Text, Layout and Color, while a listen runs, the corner shows a small ring instead of the trash. On Lines the corner stays empty, since the big ring shows the listen.

| | |
|---|---|
| Ring | **20** across, stroke **2.5**, track `camControl`, fill `accent`, round caps, from 12 o'clock. **No number** |
| Place | Centred in the trash's 44 place (the same frame, so nothing shifts when they swap) |
| Progress | The same value and animation as the big ring; Reduce Motion: jumps |
| Not a button | `allowsHitTesting(false)`: a tap there does nothing |
| The end | The ring cross-fades to the trash, 0.2 s, in the same frame |

## 8. The cards at the top of Lines [v2, one line changed]

Every `CaptionsBand` except `.listening` is a card: `ListeningBand` as built (the `camControl` face, 12 inside, title, detail, its text button or, for Better timing, Use it and Keep my edits).

| Card | Title | Shows in |
|---|---|---|
| `.notAsked` | Captions can be timed by your voice. Detail: "Sayfie listens on this iPhone. Your voice never leaves it." Button: Allow speech recognition | Lines only |
| `.estimated`, `.nothingHeard`, `.heardInPart`, `.failed` | As built | Lines only |
| `.newTiming` | Better timing is ready, as built | Lines only |

- **Place**: the list's first row, 8 above and 8 below it, above the count row. It scrolls with the list.
- Style, Text, Layout and Color never show a card.
- The trash shows while a card shows (`v3-03`).
- **[v3]** After Allow, the card leaves (0.2 s fade) and the big ring takes Lines' content; the corner empties on Lines and shows the small ring on the other tabs.
- If there are no lines and no listen runs (a failure before any lines), the card is the tab's only content.

## 9. Style, Text, Layout, Color [v2]

- **Style**: the three tiles of `StyleStrip` with their names, 12 above and below, nothing else. During the first listen it looks the same, with the small ring in the corner. The choice waits for the words, as built.
- **Text, Layout, Color**: v1's Customize parts as built, unchanged inside, each its tab's whole content in a `ScrollView`. Text and Layout get 4 above their first 44 row; Color keeps its built 8.

## 10. The notice row, every pane [v2]

Unchanged from v2: the notice is its own row between the body and `PaneBar` (48 at Large: 4, `NoticeRow`'s 40 face, 4), the pane keeps its height, the body loses the row's height at its bottom, scroll views keep their offset, `.easeInOut(0.25)` in and out, Reduce Motion: no height animation, a 0.15 s opacity fade only.

**[v3]** In Captions the order at the bottom is now: content, notice row, bar. The trash is at the top and never moves for a notice. If a notice shows during a listen (rare: Captions raises none then), the big ring re-centres in the shorter content area.

## 11. Heights [v3]

The slot's 36 goes to the content. Room = body - 36 (tabs), and 48 less while a notice shows.

| Tab | Content | 414 (body 294): room / with a notice | 375 (body 240): room / with a notice |
|---|---|---|---|
| Lines, rows | 700+ (scrolls) | 258 / 210 | 204 / 156 |
| Lines, the ring | about 92 (64, 12, 16) | 258, centred | 204, centred |
| Style | 94 | fits | fits |
| Text | 136 | fits | fits, also with a notice (156) |
| Layout | 136 | fits | fits, also with a notice |
| Color | 116 | fits | fits |

v2's open question 4 is gone: Text's All caps and Layout's Position no longer scroll for a notice on the smallest body. On 402 (body 256) the room is 220, and 204 once the time ruler lands (body 240): everything still fits.

## 12. Copy [v3]

| Where | Words |
|---|---|
| Tabs | Lines, Style, Text, Layout, Color |
| Trash, VoiceOver label and Large Content Viewer | Delete captions |
| Trash, VoiceOver hint | You can undo this for a few seconds. |
| Big ring | Generating captions… / 40% |
| Rings, VoiceOver | Generating captions / 40% |
| Announcement when a listen ends with lines | Captions ready. |
| Permission card (built) | Captions can be timed by your voice / Sayfie listens on this iPhone. Your voice never leaves it. / Allow speech recognition |
| Notices (built) | Line deleted. / Captions deleted. / Undo |
| Alert, a delete not saved (v1) | Couldn't delete captions / built message |

Removed: "Delete" (the visible button label), "Listening to your take", "Your lines show here when it's done."

In code: `CaptionsCopy.delete` ("Delete") goes; `CaptionsCopy.deleteLabel` ("Delete captions") stays; new `CaptionsCopy.generating` ("Generating captions…"), `CaptionsCopy.generatingLabel` ("Generating captions") and `CaptionsCopy.ready` ("Captions ready.").

## 13. VoiceOver and accessibility [v3]

**Order**: the bar's name (heading, focused on open, as built), the tabs ("Lines, selected, tab, 1 of 5"), **the corner** (the trash, or the small ring; nothing on Lines during a listen), the tab's content, the notice when it shows, then ✕ and ✓.

| Element | Label | Value | Traits, other |
|---|---|---|---|
| Trash | Delete captions | | Button. Hint "You can undo this for a few seconds." Large Content Viewer with the trash and "Delete captions" |
| Small ring | Generating captions | "40%" | `updatesFrequently`. Not a button. Takes the trash's place in the order |
| Big ring and its words | Generating captions | "40%" | One element (`accessibilityElement(children: .ignore)`), `updatesFrequently` |

- **When a listen ends** with lines, post the announcement "Captions ready." (the change is otherwise silent on Style, Text, Layout, Color). If the focus was on the big ring, it moves to the count row ("12 lines"); if it was on the small ring, to the trash.
- **When it fails**, the failure card's title is announced, as built.
- After a delete, as v1: focus to the Captions tile, "Captions deleted. Undo available."
- **Reduce Motion**: the rings' fill jumps without animation; the ring to rows swap and the tab scroll happen at once; the small ring to trash swap stays a cross-fade (no movement).
- **Touch targets**: the trash 44 x 44. The tabs stay as built (36 high, at least 44 wide).

## 14. Large type and other phones [v3]

| Type size | What happens |
|---|---|
| Large | The tab row fits on 414, 402 and 375 (with spacing 4) |
| xLarge | Fits on 414 and 402; scrolls on 375 (`v3-07`) |
| xxLarge | Fits on 414 by 1 on paper; scrolls on 402 and 375. Text and Layout switch to their built form, as v1 |
| xxxLarge and accessibility sizes | The tabs scroll on every phone, the chosen tab scrolled into view, the fade at the cut edge of the tab frame. The trash and the small ring stay 18 and 20; the corner stays 47 wide; the tab row grows in height as built (the names' height plus 10) and the corner centres on the names. The percent stops growing at xxLarge; the words under the ring keep growing and wrap |

## 15. Color and contrast [v3]

Only built tokens. Measured by the mockup script (WCAG 2.x, alpha composited on `camBg` #1A1A1A):

| Pair | Ratio | Needs |
|---|---|---|
| Trash: `camText2` on `camBg` (chosen) | 11.16 | 3 (icon) |
| Trash, the other choice: `rec` on `camBg` | 4.66 | 3 |
| Big ring percent: `camText` on `camBg` | 17.40 | 4.5 |
| "Generating captions…": `camText2` on `camBg` | 11.16 | 4.5 |
| Ring fill: `accent` on `camBg` (both rings) | 9.39 | 3 |
| Ring fill against its track: `accent` on `camControl` | 5.32 | 3 |
| Ring track: `camControl` on `camBg` | 1.77 | decorative: the fill and the percent carry the meaning |
| Tab names, idle: `camText2` on `camBg` | 11.16 | 4.5 |
| Notice words / Undo on `camControl` (v2) | 9.86 / 5.32 | 4.5 |
| Card button: `accent` on `camControl` | 5.32 | 4.5 |

## 16. Removed from v2 [v3]

- **The slot** under the tabs (v2 section 3 item 3, section 6): its fixed 36 band, the `ZStack` that held both faces at the taller height, and the hairline with 6 above it in Lines.
- **`SlotListeningBand`**: the one-line band with the waveform, "Listening to your take", the percent and the 2 pt rail.
- **`DeleteCaptionsButton` with words**: the small destructive button "Delete" (`rec` outline, 30 drawn), and its AX2 full-width form.
- **`LinesWaiting`**: "Your lines show here when it's done." on Lines during the first listen.
- `CaptionsCopy.delete` ("Delete").

## 17. Open questions [v3]

1. **Spacing 4 for Captions.** Needed for 375 at Large (section 4). Cover keeps 20. One spacing for every pane is more consistent; Cover's three tabs fit at 4 too. Recommended: 4 for Captions only now, Gilfoyle's call.
2. **A second listen on a take with lines** (after Allow on estimated lines, or Try again): drawn as the founder said, the ring replaces the rows until it ends. The alternative keeps the rows and shows only the small ring in the corner. Recommended: the ring, because the rows would change under the user's eyes anyway and editing them during the listen is lost work.
3. **The trash's target reaches 4 past the 36 row** on both sides, through an overlay. If that does not hit test reliably on the XR, the fallback is a 44 tab row for Captions, which costs the content 8.
4. **Still open from v2, question 1: no Delete during a listen.** The trash is hidden while the ring runs, so ✕ is the only way out. Recommended as in v2: ✕ on the first visit leaves the take without captions and stops the listen, with "Captions changes dropped." and Undo.
5. **AX3 on 375, opened on Lines**: Layout begins just past the tab frame, so no name is cut and the fade shows nothing. Low severity (a swipe scrolls, VoiceOver says 1 of 5); accepted unless the walk shows people missing the tabs.

Seen while drawing, not part of this change (still open from v1): at AX sizes the time ("0:09 / 0:24") runs under the Play button (`v3-08`).
