UX plan for the dark Takes page with one Record button (theme round 3): the user goal, the flow, the Record choice sheet in full, every element with its token and text style, the measured contrast pairs, the empty, loading and error states, the AX5 layout of each zone, edge cases, copy, risks, three proposed changes and answers to the brief's three questions.

# Takes page, dark - UX

Written by the ux-designer on 2026-10-16 from [[brief]] (`design/takes-dark/brief.md`). The founder's decisions in the brief are taken as given: `eng/decisions.md`, "2026-10-16: Black and saffron, the whole app" and "2026-10-16: One Record button on the Takes page". Related: [[spec]] and [[ux]] in `design/edit-page/` (tokens, the component scale, radii, the dark sheets; section 3.4 for the tint rule), [[spec]] and [[ux]] in `design/theme/` (the paper Takes page this one replaces), [[context]], [[product]], [[brand]]. The ui-designer's `takes-dark.pen`, `spec.md` and `exports/` turn this into screens; **`spec.md` owns geometry**, this file owns behaviour, states and words. The numbers here show the rules.

Read for this plan, nothing changed in `repo/`: in `sayfie-app` (main, after PR #64) `Features/Projects/TakesView.swift`, `SplitSessionRow.swift`, `Features/SplitTake/SentenceDots.swift`, `Features/Recording/PermissionPrimerView.swift`, `RecordingView.swift` and `SplitTakeView.swift` (where the camera lands after a take), `Listen/ListenView.swift` (its Record button), `Features/Edit/TakeView.swift`, `ExportSheetView.swift`, `Components/EditButtonStyle.swift`, `App/Theme.swift`, `App/Theme+Type.swift`, the colour sets in the asset catalog; in `SayfieCore` `SplitSessionCopy`, `TakeLabel`, `ReadTime`, `PermissionCopy`; record 0060.

Contrast ratios are WCAG 2.x, computed from the asset catalog's values (not from the spec tables), white alphas composited on the surface named. Script in my scratchpad, not in the repo.

---

## 0. Where I disagree with the brief (read first)

1. **"Delete is red text on `camControl`" fails AA.** `rec` (#E1573A) on a `camControl` face inside a `camBg` card composites to #434343 and measures **2.65 : 1** (needs 4.5 for 13 to 15 pt text, 3 for its trash glyph). On a face over black it is 3.64, still a fail. The only measured red pair that passes inside a card is `rec` straight on `camBg`, **4.66**, which is how the Edit page draws "Delete line" (text, icon and a 1 pt `rec` border, no face). So the unfinished row's Delete is **outlined, no face** (section 4.4). **The same fail is already built**: `EditButtonStyle.destructive` (a `camControl` face, `rec` label) draws "Remove from Sayfie" in `SaveToPhotosView` inside the `camBg` Export sheet, at 2.65 : 1. That is a must-fix for Gilfoyle, outside this round's screens.
2. **The Edit spec's composite for `camControl` over `camBg` is off**: it says #474747 and 5.01 for `accent` on it; the asset catalog's white 18% over #1A1A1A is **#434343**, and `accent` on it is **5.34**. Both pass; the table should be corrected so nobody builds on the wrong number. (`camText2` on black is 12.68, not 12.74; also harmless.)
3. **Full take as the saffron primary, mildly.** The spec calls Split take the beginners' path, and a nervous first-timer is exactly who reads saffron as "the right answer". I keep the founder's order and primary, but the primary is carried by a **saffron disc** on the Full take row, not a saffron fill (question 2), which nudges less. The cheap test is in the risks (R6).
4. **"Large button 44: sheets only"** in the Edit scale: the dock's Record uses that same component (`EditButtonStyle.primary`). The page has no other full-width button, and reusing the built style beats a new size.

Everything else in the brief I agree with.

---

## 1. The user goal

Rina (22, Surabaya) opens "Our Coffee Story" from Projects. She did half a Split take yesterday, the app crashed once during a Full take, and she has three finished takes. She wants to know, at a glance:

1. **What is still in progress** (the Split take, with how far she got), and what needs a decision (the unfinished take: keep it or not).
2. **What is finished** (Take 3, Take 2, Take 1), to open one in the Edit page.
3. **Where the one button is** that starts a new take, and then one clear choice: the whole script in one go, or one sentence at a time.

What the page must not do: show two record buttons, make her guess what "Split take" means at the moment of choosing, make deleting a take a hidden trick, or throw her onto a bright surface between the black page and the black camera.

---

## 2. The flow, step by step

| # | Where | What Rina does | What she sees |
|---|---|---|---|
| 0 | Projects | Taps "Our Coffee Story" | The Takes page pushes in: black, the large title "Our Coffee Story" (Bricolage Bold 34, white), Back "Projects" and "Script" in the bar; the header line "142 words · 1 min 5 sec to read aloud" with the round Listen disc; the cards; **Record** saffron, full width, pinned at the bottom |
| 1 | Page | Reads the list top to bottom | Order as today: Split takes in progress (newest touched first), unfinished takes (oldest first), finished takes (newest number first). Cards `camBg`, 10 pt apart |
| 2 | Page | Taps **Record** | The **Record choice sheet** rises (dark, fitted, about 236 pt tall with the home area): Cancel, "Record"; **Full take** "The whole script in one go." with a saffron disc; **Split take** "One sentence at a time. Redo any sentence." |
| 3a | Sheet | Taps **Full take** | The sheet closes; the Full take camera pushes. After Stop, the Edit page replaces the camera in the path (REV-2), so Back from it lands here with the new take on top of the finished list |
| 3b | Sheet | Taps **Split take** | The sheet closes; the Split take camera pushes with sentence 1 (a new session, even if another is in progress: section 8). Finish replaces the camera with the Edit page; closing the camera before Finish lands here with the session's row on top |
| 3c | Sheet | Taps **Cancel**, swipes the sheet down, or taps the dimmed page | The sheet closes; nothing changes; focus goes back to Record |
| 4 | Page | Taps the **Split take in progress** card (anywhere, or its Carry on button, which is part of the same button) | The Split take camera opens on that session where she left it (record 0053) |
| 5 | Page | On the **Unfinished take** card, taps **Keep** | A spinner beside the buttons, both dimmed; then the card goes and the take appears as "Take 4" at the top of the finished takes. VoiceOver hears "Kept as Take 4." (new, section 10) |
| 5b | Page | Taps **Delete** instead | The system dialog "Delete the unfinished take?" / "This deletes the take's video (29.4 MB)." / **Delete take** / Cancel. Confirmed: the card goes |
| 6 | Page | Taps **Take 3** | The Edit page pushes for Take 3 |
| 7 | Page | Swipes **Take 2** to the left | The system's red **Delete** action; a tap opens "Delete Take 2?" / "This deletes the take's video (47.3 MB)." / **Delete take**. A Split take in progress swipes the same way to "Delete this Split take?" / "Delete Split take" |
| 7b | Page | Long-presses **Take 2** (proposed, section 12.3) | A menu with **Delete take** (red); it opens the same dialog |
| 8 | Page | Taps the **Listen** disc | Listen pushes |
| 9 | Page | Taps **Script** | The Script page pushes |

### The choice when the camera and microphone are not allowed yet

The choice comes first, then the primer, then the chosen camera. Rina's intent is kept; she never answers the same question twice.

| # | Where | What happens |
|---|---|---|
| P1 | Sheet | She taps Full take (or Split take). The row's hint already said "Asks for the camera and microphone first." to VoiceOver |
| P2 | Page | The choice sheet closes; **then** the permission primer presents (as built, paper, this round; redrawn dark in round 4). The two sheets never overlap: the primer is shown from the choice sheet's `onDismiss` |
| P3 | Primer | Allow camera and microphone, then the system dialogs | When both are allowed the primer closes and **the chosen camera** opens (today's `cameraAfterPermission`) |
| P4 | Primer | Not yet | Back on the page; nothing is remembered; the next Record asks the choice again |
| P5 | Primer, switched off (denied before) | The primer's switched-off state: Open Settings. Back from Settings with both allowed, the chosen camera opens; with Not now, the page |

Carry on without permission: the same primer, then that session's camera, as today.

### Flow diagram

```mermaid
flowchart TD
    PR[Projects] --> TK[Takes page]
    TK -->|Record| SH[Record choice sheet]
    SH -->|Cancel, swipe, tap dim| TK
    SH -->|Full take| G{Camera and mic allowed?}
    SH -->|Split take| G
    G -->|yes| CAM[Chosen camera]
    G -->|no| PM[Permission primer]
    PM -->|allowed| CAM
    PM -->|Not yet| TK
    TK -->|Carry on card| G2{Allowed?}
    G2 -->|yes| ST[Split take camera, that session]
    G2 -->|no| PM2[Primer] -->|allowed| ST
    CAM -->|Stop or Finish| ED[Edit page, Back lands on Takes]
    ST -->|Finish| ED
    ST -->|close camera| TK
    TK -->|finished card| ED
    TK -->|Keep / Delete / swipe| TK
```

---

## 3. The page's structure

Four zones, top to bottom. Only the bar and the dock are pinned.

| Zone | What | Pinned? |
|---|---|---|
| Z1 Bar | System navigation bar: Back "Projects" (system, white on a dark bar, record 0060 decision 10), "Script" (`accent`), the large title, which collapses into the inline title as the list scrolls | Yes (system) |
| Z2 Header line | "142 words · 1 min 5 sec to read aloud" and the Listen disc | **No: the list's first row** (proposal 12.2) |
| Z3 List | Cards: Split takes in progress, unfinished takes, finished takes; or the empty state | Scrolls |
| Z4 Dock | **Record**, full width | Yes, on black, above the home area |

The page pins itself dark as the Edit page does (`.environment(\.colorScheme, .dark)`, `.preferredColorScheme(.dark)`, `.tint(Theme.accent)`, a black background), because the app's root is still pinned light until round 4. The choice sheet pins dark and the tint again (a sheet does not inherit a pushed page's scheme).

### 3.1 Wireframe: the page, default text size (01)

```
+--------------------------------------------+  black
| 9:41                                  [##] |
| < Projects                         Script  |  system Back, white · "Script" accent
| Our Coffee Story                           |  largeTitle Bricolage Bold 34, camText
|                                            |
| 142 words · 1 min 5 sec to read     ( hp )  |  subheadlineMedium 15 camText2 · Listen
| aloud                                      |  disc 44, camControl, headphones camText
|                                            |
| +----------------------------------------+ |  card camBg, radius 4
| | Split take in progress   [ Carry on ]  | |  row 14 camText · small secondary 30
| | 5 of 8 sentences · today               | |  captionMedium 12 camText2
| | == == == == == -- -- --                | |  dots: mint saved, accent old words,
| +----------------------------------------+ |        camLine not yet
|                                            |  10 apart
| +----------------------------------------+ |
| | Unfinished take                        | |  row 14 camText
| | 38 sec · 29.4 MB · 1080p · today       | |  captionMedium 12 camText2
| | [ (v) Keep ]  [ (bin) Delete ]         | |  small secondary · small outlined, rec
| +----------------------------------------+ |
|                                            |
| +----------------------------------------+ |
| | Take 3                               > | |  row 14 camText · chevron 14 camText3
| | 1 min 4 sec · 52.1 MB · 1080p · today  | |  captionMedium 12 camText2
| +----------------------------------------+ |
| +----------------------------------------+ |
| | Take 2                               > | |
| | 58 sec · 47.3 MB · 1080p · yesterday   | |
| +----------------------------------------+ |
| +----------------------------------------+ |
| | Take 1                               > | |
| | 1 min 12 sec · 58.9 MB · 1080p ·       | |  wraps when it must; never truncates
| | 12 October                             | |
| +----------------------------------------+ |
|                                            |
| [##########  (o) Record  ################] |  EditButtonStyle.primary 382 x 44:
|                                            |  accent, record.circle 18 + Bold 15 accentInk
+--------------------------------------------+
```

The header line wraps here only because the wireframe is narrow; on the XR at the default size it fits on one line beside the disc, as on the paper drawing.

### 3.2 Wireframe: empty (01b)

```
+--------------------------------------------+  black
| < Projects                         Script  |
| Our Coffee Story                           |
|                                            |
| 142 words · 1 min 5 sec to read     ( hp )  |
| aloud                                      |
|                                            |
| No takes yet                               |  subheadlineMedium 15 camText
| Tap Record to make your first take.        |  footnote 13 camText2 (new, 12.1)
|                                            |
|                                            |
|                                            |
| [##########  (o) Record  ################] |
+--------------------------------------------+
```

With only Split takes in progress, the session cards come first, then "No takes yet" and "Carry on, then tap Finish to make your first take." (today's `SplitSessionCopy.emptyHint`), as today.

### 3.3 Wireframe: the Record choice sheet over the page (02)

```
|  (the page, under the system dim)          |
|▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒|  sheet camBg, top corners radius 4,
|▒ Cancel            Record                 ▒|  no grabber. Bar 44: Cancel subheadline-
|▒                                          ▒|  Medium 15 accent; title barCompact 16
|▒ +--------------------------------------+ ▒|
|▒ | (##)  Full take                    > | ▒|  face camControl, radius 4, 382 x 60;
|▒ | (##)  The whole script in one go.    | ▒|  disc 32 accent, glyph accentInk;
|▒ +--------------------------------------+ ▒|  title subheadlineBold 15 camText;
|▒                                          ▒|  detail captionMedium 12 camText2;
|▒ +--------------------------------------+ ▒|  chevron 14 camText3. 8 apart
|▒ | (||)  Split take                   > | ▒|  disc 32 camBg, glyph camText
|▒ | (||)  One sentence at a time. Redo   | ▒|
|▒ |       any sentence.                  | ▒|  (wraps only if it must)
|▒ +--------------------------------------+ ▒|
|▒                                          ▒|  16 to the home area
+--------------------------------------------+
```

Glyphs (SF Symbols, the ui-designer may match Lucide in the drawing): Full take `rectangle.fill` (one block), Split take `rectangle.split.3x1.fill` (the block in pieces). The pair says "one piece or pieces" without words; the Split take glyph is the one the dock's Split take button carries today, so it is not new.

---

## 4. Inventory: every element, its token and its text style

Text styles are the ones in `Theme+Type.swift`; no new style and no new colour. Gutters 16 at both sides (the Edit scale), cards 382 wide on the XR.

### 4.1 Bar and header

| Element | Token | Text style | Notes |
|---|---|---|---|
| Bar background | `black` | | Standard appearance coloured black; the scroll edge stays transparent (risk R2) |
| Back "Projects" | system, white on the dark bar | the app's bar item font (`bodyStrong` 17, global) | As the Edit page (record 0060 decision 10); not forced to saffron |
| "Script" | `accent` | `bodyStrong` 17 (global bar item) | 11.33 on black |
| Large title | `camText` | `largeTitle` Bricolage Bold 34 | Wraps to two lines as today; inline title `bar` 18 when collapsed |
| Header line | `camText2` | `subheadlineMedium` 15 | A page header beside a 34 pt title, not a row; the Edit scale's 12 would look lost here, so it keeps the paper size |
| Listen disc | face `camControl` over black (#2E2E2E), glyph `camText` | | 44 round drawn and touched; `headphones` 18 semibold. Round is allowed: it is a disc |

### 4.2 Cards (all three kinds)

| Part | Token | Text style | Notes |
|---|---|---|---|
| Card | `camBg` on black | | Radius 4; 10 apart (`listRowSpacing`); separators hidden; padding 12 top and bottom, 14 at the sides (the Export sheet's row) |
| Pressed card (tappable cards only) | face `camControl` over black (#2E2E2E) | | Drawn on the card's shape; text pairs on it all pass (section 5) |
| Name ("Take 3", "Unfinished take", "Split take in progress") | `camText` | `row` 14 Medium | The Export sheet's row title |
| Detail line | `camText2` | `captionMedium` 12 | Wraps; never truncated |
| Chevron (finished takes only) | `camText3` | | `chevron.right` 14 semibold, trailing, centred on the card; a graphic, 4.47 |
| Swipe action | system destructive (red fill, white label and trash) | system | Platform surface, kept (R7) |

### 4.3 Split take in progress card

| Part | Token | Text style | Notes |
|---|---|---|---|
| Whole card | one `Button` | | As built; the hit area is the card |
| "Split take in progress" | `camText` | `row` 14 | |
| "5 of 8 sentences · today" | `camText2` | `captionMedium` 12 | `SplitSessionCopy.detail` |
| Sentence dots | saved `mint`, old words `accent`, not yet `camLine` | | 4 high (6 at AX), 3 apart, radius round (dots), 8 under the detail, filling the text column. `camLine` is the Edit page's "progress track" role, so the not-yet dots read as the empty part of a bar; it also keeps them far from `mint` in brightness (3.22 : 1 between them), which `camText3` would not (1.19), so a colour-blind reader still sees how far it got |
| Carry on | face `camControl` over `camBg` (#434343), label `camText` | `footnoteStrong` 13 SemiBold | **Small secondary button**, 30 drawn, radius 4 (not a capsule: round is only for discs and dots), 10 padding, no icon; trailing, centred on the text column. Not saffron: Record is the page's one saffron fill. A visual part of the card's one button, never its own target |

### 4.4 Unfinished take card

| Part | Token | Text style | Notes |
|---|---|---|---|
| Card | `camBg` | | Not a button; no pressed state, no swipe (it has its own buttons) |
| "Unfinished take" | `camText` | `row` 14 | |
| "38 sec · 29.4 MB · 1080p · today" | `camText2` | `captionMedium` 12 | The date folded in (question 1) |
| Keep | face `camControl` over `camBg` (#434343), label and `checkmark.circle` 14 `camText` | `footnoteStrong` 13 | Small secondary, 30 drawn, 44 to the touch, sized to its label (about 78 wide); 10 under the detail |
| Delete | **no face**, 1 pt `rec` border inside, label and `trash` 14 `rec` | `footnoteStrong` 13 | Small, outlined, 30 drawn, 44 to the touch (about 84 wide), 8 after Keep. 4.66 on `camBg` (section 0.1) |
| Keeping | both buttons at 45% (`EditButtonStyle.disabledOpacity`), a system `ProgressView` in `camText2` 8 after Delete | | The disabled trait on both; never the only cue (the spinner is beside them) |

### 4.5 Finished take card

| Part | Token | Text style | Notes |
|---|---|---|---|
| Whole card | one `Button` pushing the Edit page | | A `Button { router.path.append(.take) }`, not a `NavigationLink`, so the system's grey disclosure does not show beside our chevron (the paper spec's approach) |
| "Take 3" | `camText` | `row` 14 | |
| "1 min 4 sec · 52.1 MB · 1080p · today" | `camText2` | `captionMedium` 12 | `TakeLabel.summary` (unchanged, the Edit page uses it too) plus " · " and `SplitSessionCopy.day` |
| Chevron | `camText3` | | 14, trailing |

Card heights at the default size, as the rules give them (the spec fixes them): finished about 52 (the Export row), Split take about 72, unfinished about 100.

### 4.6 Empty state

| Element | Token | Text style |
|---|---|---|
| "No takes yet" | `camText` | `subheadlineMedium` 15 |
| "Tap Record to make your first take." / the Split take empty hint | `camText2` | `footnote` 13 |

Top-left under the header line, 20 below it, as today. Not the paper `EmptyState` component (it retires with the paper skin): two lines of text are enough when the one action sits pinned below.

### 4.7 Dock

| Element | Token | Text style | Notes |
|---|---|---|---|
| Dock | `black` | | No hairline: the list ends above it (a `VStack`, as built), so nothing scrolls under it. 12 between the list and the button, 8 above the home area |
| Record | `EditButtonStyle.primary`: face `accent` (`accentDark` pressed), label and `record.circle` 18 `accentInk` | `subheadlineBold` 15 | 382 x 44 drawn and touched, radius 4. The page's only saffron fill |

### 4.8 The Record choice sheet

| Element | Token | Text style | Notes |
|---|---|---|---|
| Sheet | `camBg`, top corners radius 4, the system dim behind | | One fitted detent (the content's height, the Export sheet's measuring), no grabber, `.preferredColorScheme(.dark)`, `.tint(Theme.accent)` |
| Bar | 44 high, 6 from the sheet's top | | As the Export sheet |
| Cancel | `accent` | `subheadlineMedium` 15 | Left, 44 to the touch |
| Title "Record" | `camText` | `barCompact` Bricolage SemiBold 16 | Centred; a header for VoiceOver |
| Choice row (x2) | face `camControl` over `camBg` (#434343) | | 382 wide, 60 high at the default size (grows with text), radius 4, 8 apart, 8 under the bar; padding 14 at the sides, 12 top and bottom; the whole row is the target |
| Disc, Full take | `accent`, glyph `accentInk` | | 32 round, glyph 16 semibold, 12 to the text. Carries "primary" (question 2) |
| Disc, Split take | `camBg`, glyph `camText` | | 32 round, the same glyph size. An inverse well inside the face, so both rows have the same shape and only colour marks the primary |
| Row title | `camText` | `subheadlineBold` 15 | The large button's label style: these rows are the sheet's actions |
| Row detail | `camText2` | `captionMedium` 12 | 2 under the title |
| Chevron | `camText3` | | 14, trailing, centred; says "goes somewhere" |
| Pressed row | the row at 70% (`EditButtonStyle.pressedOpacity`) | | As the secondary button, so a pressed row never drops a pair below AA for longer than the touch |

---

## 5. Contrast table

Every pair the page and the sheet use, on both surfaces where it can sit. Text needs 4.5 (all of it here is under 18.67 px bold, so none counts as large); graphics and component edges need 3.

### 5.1 Text and glyphs

| Pair | on `black` | on `camBg` | on a `camControl` face over black (#2E2E2E) | on a `camControl` face over `camBg` (#434343) | Used for |
|---|---|---|---|---|---|
| `camText` (white) | 21.00 | 17.40 | 13.58 | 9.89 | Title, names, Listen glyph, Carry on, Keep, sheet titles, Split take disc glyph (on `camBg`) |
| `camText2` (white 79%) | 12.68 | 11.17 | 9.07 | 6.94 | Header line, details, empty hint, row details in the sheet |
| `accent` #F0B449 | 11.33 | 9.39 | 7.33 | 5.34 | "Script", Cancel, old-words dots, the Full take disc |
| `accentInk` #2E2008 on `accent` | 8.54 | | | | Record's label and glyph, the Full take disc's glyph |
| `accentInk` on `accentDark` (Record pressed) | 5.88 | | | | |
| `rec` #E1573A | 5.63 | **4.66** | 3.64 (fails) | **2.65 (fails)** | Delete on the unfinished card: on `camBg`, no face, so 4.66 |
| `mint` #43A213 | 6.42 | 5.32 | 4.15 | 3.02 | Saved dots (graphic) |
| `camText3` (white 45%) | 4.43 | 4.47 | 4.04 | 3.43 | **Never text.** Chevrons (graphics, 3 : 1), a disabled glyph |
| white on system red (the swipe action) | | | | | 3.41 (dark) to 3.73 (`rec`): the system's own surface, R7 |

### 5.2 Surfaces and edges

| Pair | Ratio | Verdict |
|---|---|---|
| `camBg` card on `black` | 1.21 | The card edge is decoration: every card is identified by its words, so 1.4.11 does not require the edge. Same as the Edit page's strip on black |
| `camControl` face on `black` (Listen disc) / on `camBg` (Carry on, Keep, sheet rows) | 1.55 / 1.76 | The same: each control is identified by its glyph or label (13.58, 9.89) |
| `accent` fill (Record) on `black` | 11.33 | The primary's edge passes on its own |
| `rec` 1 pt border on `camBg` | 4.66 | Delete's outline passes 3 : 1 |
| `accent` disc on a `camControl` row | 5.34 | |
| `camBg` disc on a `camControl` row | 1.76 | Decoration; its glyph is 17.40 |
| `mint` against a `camLine` dot | 3.22 | Saved and not-yet dots differ by brightness, not only hue |
| `accent` against `mint` | 1.77 | Old words and saved differ by hue only, so the words carry it: VoiceOver's label says "2 with old words" (built), and the camera shows each sentence |
| `camLine` not-yet dot on `camBg` | 1.65 | Supplementary: the count is in the detail line |

### 5.3 Inside a pressed card or a disabled state

| Pair | Ratio | Note |
|---|---|---|
| `camText` / `camText2` on a pressed card (#2E2E2E) | 13.58 / 9.07 | Pass |
| `camText` on Carry on over a pressed card (#545454) | 7.57 | Pass. Had Carry on stayed saffron text, it would drop to **4.09** under the finger; one more reason it is `camText` |
| `mint` on a pressed card | 4.15 | Graphic, passes 3 |
| Keep and Delete at 45% while keeping | exempt (disabled) | The spinner beside them is the cue |

---

## 6. States

| State | What shows | Notes |
|---|---|---|
| **Empty** (no takes, nothing in progress) | Header line, "No takes yet", "Tap Record to make your first take.", Record | 3.2 |
| **Only Split takes in progress** | Their cards, then "No takes yet" and "Carry on, then tap Finish to make your first take." | As built |
| **Normal** | 3.1 | |
| **Loading** | None for the list: SwiftData is local and the page draws at once. The one wait is **Keep**: spinner, both buttons dimmed and disabled, then the card goes. A Keep that takes over 2 s on a 30-minute take is still fine: the spinner says it is working |
| **Choice sheet open** | 3.3; the page under the system dim, Record not pressed any more | |
| **Choice made, no permission** | The sheet closes, the primer presents (paper this round) | 2, "The choice when the camera and microphone are not allowed yet" |
| **Error: Keep, Delete or Delete Split take fails** | The system alert "Couldn't save" with the error's message and OK, as today; the card stays as it was | Light until round 4 turns the root dark (R3) |
| **Error: the script was deleted** (another path, a restored store) | The system `ContentUnavailableView` "This script was deleted" with `trash`, on the dark page | Its dark redraw goes with the paper `EmptyState`'s replacement in round 4 |
| **Disabled** | Keep and Delete while keeping. Nothing else on the page is ever disabled: Record and the choice rows always work (the primer handles permission) | |

---

## 7. Dynamic Type to AX5, zone by zone

The default layout holds up to the largest non-AX size (xxxLarge). From AX1 the rules below apply; AX5 is drawn (03).

| Zone | At AX sizes |
|---|---|
| **Z1 Bar** | The system's. The large title grows and wraps; Back shows the chevron, then the title, as iOS decides; "Script" stays a text button. The bar is the system's on purpose (swipe back, UI tests' `navigationBars`) |
| **Z2 Header line** | It is the list's first row, so it scrolls away (proposal 12.2). The words wrap in the space left of the disc; the disc stays trailing, top-aligned with the first line, and grows to 56 at most (`@ScaledMetric`, capped) |
| **Z3 Split take card** | As built: `AnyLayout` switches to a `VStack`: the name, the detail (wraps), the dots (6 high), then **Carry on** under them, left aligned, at its own width (the card is still the one button) |
| **Z3 Unfinished card** | Name, detail (wraps), then **Keep and Delete stacked, each the card's full inner width**, Keep on top, 8 apart; the spinner under them, left |
| **Z3 Finished card** | Name and detail wrap; the chevron stays trailing, centred on the card; it never grows above 20 |
| **Z4 Dock** | Record stays full width and pinned; its height follows its label (about 64 at AX5), the glyph grows with it (`EditLabelStyle`'s scaled icon). Pinned at AX5 still leaves about 470 pt of list on the XR because the header scrolls away |
| **Sheet bar** | As the Export sheet: Cancel above the title, both left aligned (a grown Cancel would run under a centred title) |
| **Sheet rows** | The disc moves **above** the title (an `AnyLayout` `VStack`, the `SplitSessionRow` pattern), so the words get the row's full width; the disc grows to 44 at most; title and detail wrap; the chevron stays trailing, centred. The sheet's height is still its content's; above the large detent it scrolls (`scrollBounceBehavior(.basedOnSize)`, as Export). On the XR at AX5 it is about 560 pt and fits |

### 7.1 Wireframe: the page at AX5 (03)

```
+--------------------------------------------+
| <                                  Script  |
| Our                                        |
| Coffee                                     |
| Story                                      |
|                                            |
| 142 words ·                        ( hp )   |  first list row, scrolls away
| 1 min 5 sec                                |
| to read aloud                              |
| +----------------------------------------+ |
| | Split take in                          | |
| | progress                               | |
| | 5 of 8 sentences                       | |
| | · today                                | |
| | ===== ===== ===== -----                | |
| | [ Carry on ]                           | |
| +----------------------------------------+ |
| +----------------------------------------+ |
| | Unfinished                             | |
| | take                                   | |
| | 38 sec · 29.4 MB                       | |
| | · 1080p · today                        | |
| | [        (v) Keep                    ] | |  full inner width at AX
| | [        (bin) Delete                ] | |
| +----------------------------------------+ |
|   (scrolls)                                |
| [############# (o) Record ##############] |  about 64 high, pinned
+--------------------------------------------+
```

### 7.2 Wireframe: the sheet at AX5 (03)

```
|▒ Cancel                                   ▒|
|▒ Record                                   ▒|  stacked bar, left aligned
|▒ +--------------------------------------+ ▒|
|▒ | (##)                               > | ▒|  disc above the words
|▒ | Full take                            | ▒|
|▒ | The whole script                     | ▒|
|▒ | in one go.                           | ▒|
|▒ +--------------------------------------+ ▒|
|▒ +--------------------------------------+ ▒|
|▒ | (||)                               > | ▒|
|▒ | Split take                           | ▒|
|▒ | One sentence at a                    | ▒|
|▒ | time. Redo any                       | ▒|
|▒ | sentence.                            | ▒|
|▒ +--------------------------------------+ ▒|
+--------------------------------------------+
```

Bold Text: the custom fonts step one weight up (`Theme.weight(_:under:)`); nothing else changes.

---

## 8. Edge cases

Picked by severity, not exhaustively.

| Case | What happens | Why |
|---|---|---|
| **Split take chosen while one is in progress** | A new session starts (several are allowed, record 0053). The old one stays as its card and keeps its sentences; the new one gets a card once it has a recorded sentence (`isShownInProgress`) | Nothing is lost, so I do not add a third row or a question to the sheet. The Carry on card is the way back, and it sits above everything else on the page. If the founder's walk shows people expecting the sheet to continue, see open question 2 |
| **No permission yet, or switched off** | Choice, then primer, then the chosen camera (section 2) | Intent is kept; one rule for "not asked" and "denied" |
| **Double tap on a choice row** | The first tap disables both rows; the second does nothing | Two pushes of a camera would stack two capture sessions |
| **The sheet closing and the push at once** | The route is stored on tap and pushed (or the primer presented) in the sheet's `onDismiss`, never while the sheet is still on screen | SwiftUI drops or doubles presentations made during a dismissal |
| **App goes to the background with the sheet open** | The sheet stays; on return it is still there. Nothing records until a row is tapped | |
| **An unfinished take and Record** | Record works as usual; the unfinished card stays until Keep or Delete | Recovery never blocks a new take (REC-7) |
| **Keep fails** (disk full, a damaged file) | "Couldn't save" with the message; the card comes back with both buttons enabled | Nothing on screen may claim a take that does not exist |
| **Many cards** (20 takes, two sessions) | The list scrolls; the header scrolls away; Record stays pinned | |
| **A long script title** | The large title wraps to two lines (more at AX); the inline title truncates in the middle, as iOS does | |
| **Swipe on the unfinished card** | No swipe action: it already shows Delete | One way per card, no duplicate red |
| **Deleting the last take** | The card goes; the empty state appears in its place; focus moves to "No takes yet" | VoiceOver must not land on nothing |
| **Long-press on a Split take card** (proposal 12.3) | Its menu holds **Delete Split take** only; Carry on stays the card's tap | |

---

## 9. Accessibility

### 9.1 VoiceOver

Reading order on the page: Back "Projects", the title (header), "Script", the header line ("142 words, 1 minute 5 seconds to read aloud", one element), Listen, then the cards in order, then Record.

| Element | Label | Hint | Traits and actions |
|---|---|---|---|
| Listen | "Listen" (kept) | "Reads your script aloud." (new) | Button |
| Split take card | `SplitSessionCopy.accessibilityLabel`, e.g. "Split take in progress, 5 of 8 recorded, 1 with old words, today" (kept) | "Opens the camera to carry on." (kept) | Button; actions: Delete (the swipe, built), Delete Split take (the menu, proposed) |
| Unfinished card | A container: "Unfinished take, 38 seconds, 29.4 megabytes, 1080p, today", then Keep, then Delete | | Keep and Delete are buttons; while keeping both have the disabled trait and the spinner reads "Keeping" |
| After Keep | Announcement "Kept as Take 4." (new), focus to the new "Take 4" card | | The card under focus disappears, so the announcement says where the take went |
| Finished card | "Take 3, 1 minute 4 seconds, 52.1 megabytes, 1080p, today" | none (a card that opens is self-evident) | Button; action Delete (swipe and menu) |
| Record | "Record" | "Asks how you want to record." (new) | Button |
| Sheet title | "Record" | | Header. **Focus lands here when the sheet opens** |
| Full take row | "Full take. The whole script in one go." | "Opens the camera." or, before permission, "Asks for the camera and microphone first." (new) | Button |
| Split take row | "Split take. One sentence at a time. Redo any sentence." | The same two hints | Button |
| Cancel | "Cancel" | | Button; the escape gesture (two-finger Z) does the same |

Reading order in the sheet: the title, Full take, Split take, Cancel. Cancel last because the choice is the reason the sheet exists, and the escape gesture is always there; Cancel is still the first thing a sighted user sees at the top left.

### 9.2 Targets

- Every control is at least 44 x 44 to the touch, centred on what is drawn (the Edit page's "drawn small, touched at 44", its `ux.md` 13.3): the Listen disc (44 drawn), Keep and Delete (30 drawn, the hit extends 7 above and below inside the card's 12 pt padding; they sit 8 apart and are each 78 or more wide, so their hit areas never overlap), the cards (the whole card), Record (44), Cancel (44 high), the choice rows (60 high, full width).
- Carry on is never a separate target: the card is one button, so a slip on its edge still carries on, which is what the card means.

### 9.3 Motion

The sheet rises with the system's presentation; with Reduce Motion it fades (system). Cards removed by Keep or Delete use the list's default removal; with Reduce Motion, a cut.

---

## 10. Copy

Everything the page shows today stays word for word unless it is listed as New or Changed.

### 10.1 The page

| String | Status | Reason |
|---|---|---|
| The script's title; "Script"; "Projects" (Back) | Kept | |
| "142 words · 1 min 5 sec to read aloud" | Kept | `ReadTime` |
| "Split take in progress" / "5 of 8 sentences · today" / "Carry on" | Kept | `SplitSessionCopy` |
| "Unfinished take" / "Keep" / "Delete" | Kept | |
| "38 sec · 29.4 MB · 1080p · today" | **Changed**: the date folded in as a day word | Question 1. The words come from `SplitSessionCopy.day` ("today", "yesterday", "12 October", the year only when not this one), so all three cards speak one way about time |
| "Take 3" / "1 min 4 sec · 52.1 MB · 1080p · today" | **Changed**, the same way | The right-aligned "Oct 15, 8:40 PM" goes; the time of day goes with it (the take number already orders them) |
| "No takes yet" | Kept | |
| "Tap Record to make your first take." | **New** | Proposal 12.1 |
| "Carry on, then tap Finish to make your first take." | Kept | `SplitSessionCopy.emptyHint` |
| "Record" | Kept | The dock's word, now the only button |
| "Split take" (the dock's second button) | **Removed** from the dock | Decision: one Record button. The words move into the sheet |
| Delete dialogs, "Couldn't save" | Kept | System, unchanged this round |
| "Delete take" (long-press menu, finished and unfinished takes) / "Delete Split take" (menu, sessions) | **New place**, existing words | Proposal 12.3 |

### 10.2 The Record choice sheet

| String | Status | Reason |
|---|---|---|
| "Record" (title) | New | The button's word is the sheet's title, as Export's pill opens "Export". A question ("How do you want to record?") was considered: warmer, but longer at AX5 and it duplicates what two labelled rows already ask |
| "Cancel" | Kept (system word) | |
| "Full take" | Kept (the app's term) | |
| "The whole script in one go." | New (the founder's draft, as a sentence) | Short, symmetric with Split take, no jargon. "With the teleprompter" was cut: both ways show the words, so it does not help choose |
| "Split take" | Kept | |
| "One sentence at a time. Redo any sentence." | New (the founder's draft plus four words) | The nervous user's fear is getting it wrong; "Redo any sentence" says a mistake costs one sentence, and it is true (SS-4). Labels like "Best for beginners" were rejected: the brand is encouraging without judging the reader |

### 10.3 Accessibility words (new)

"Asks how you want to record." · "Opens the camera." · "Asks for the camera and microphone first." · "Reads your script aloud." · "Keeping" · "Kept as Take 4." (`TakeLabel.name`). New strings go in `SayfieCore` (a `RecordChoiceCopy` beside `SplitSessionCopy`), so the package tests them, per the test pyramid.

---

## 11. Risks

| # | Risk | What to do |
|---|---|---|
| R1 | **`rec` on `camControl` over `camBg` is 2.65 : 1**, and `EditButtonStyle.destructive` already draws "Remove from Sayfie" that way in the Export sheet | Delete here is outlined on `camBg` (4.66). Fix the built style the same way (no face, a 1 pt `rec` border), for Gilfoyle |
| R2 | **The large title on a dark bar on iOS 27.** `toolbarBackground(.visible)` gives the scroll edge a background, and from iOS 26 on that hides the large title over scrolling content (the comment in `Theme.configureNavigationBar` and the iOS 27 note in the team's memory). The Edit page avoided it with an inline title | Colour only the standard appearance black and keep the scroll edge transparent (the black page shows through); check on the iPhone 13 (iOS 27) and the XR (iOS 18) with a list long enough to scroll |
| R3 | **Light surfaces over the black page until round 4**: the permission primer (paper) right after the dark choice sheet, the system delete dialogs and "Couldn't save" (they follow the root, pinned light). The primer is the worst: dark sheet, then a bright one, then the black camera | Accepted by the brief for this round. Round 4 redraws the primer dark and turns the root dark, which fixes the dialogs too. If the walk shows the jump hurts, pin the primer dark first: it is one view |
| R4 | **The extra tap.** Every take costs one more tap | Accepted by the founder. The sheet sits at the bottom (about 660 pt down on the XR), so both rows are in thumb reach of where Record was |
| R5 | **Swipe-only delete.** The Edit page dropped More (decision 14), so a swipe is the only way to delete a finished take, and nothing on screen says it exists | Proposal 12.3 adds a second, standard route. VoiceOver already has the action |
| R6 | **Full take as primary steers first-timers to the harder path** (section 0.3) | The cheap test: on the founder's walk with a new user (or the next person the founder hands the phone to), note which row a first-timer picks and whether they finish. If most pick Full take and stop, swap the disc's colour, not the order |
| R7 | **The system swipe's white on red is about 3.4 : 1** | A platform surface we cannot restyle without rebuilding the swipe; the trash glyph and the word both carry it, and the confirm dialog follows. Accepted, written down |
| R8 | **Cards in a system `List` on black**: row backgrounds, spacing and swipe reveal can draw a seam at the card's corners | The spec draws the swipe state; the build checks it on both systems with a screenshot |
| R9 | **Muscle memory**: until now Split take was one tap on the right of the dock | Only the founder has the build. No migration copy |

---

## 12. Three changes I would make (beyond the brief)

### 12.1 The empty state says what to do: "Tap Record to make your first take."

"No takes yet" alone, on a black page, leaves a first-time user with a statement and no next step. The hint names the one button and matches the sentence the app already uses when only Split takes are in progress ("Carry on, then tap Finish to make your first take."), so the two empty forms read as one family. It costs one string.

### 12.2 The header line scrolls with the list

Today the header line sits outside the `List`, so it never scrolls. At AX5 it wraps to three or four lines and, with the large title and the dock, leaves little room for the takes. As the list's first row (no card, no separator, no swipe) it scrolls away like the large title, and only the dock stays pinned. One rule at every size, so there is no AX special case to test. The empty state goes into the same `List` (one unboxed row), so the page has one scroll container in every state, which is also what the large title needs to collapse properly.

### 12.3 A second way to delete: a long-press menu

Since the Edit page lost More, the swipe is the only delete for a finished take, and a swipe is invisible. A `contextMenu` on the finished, unfinished and Split take cards with one red item ("Delete take", "Delete Split take") is the iOS convention people try next, it is reachable by Voice Control ("long press Take 2") and by people who cannot swipe reliably, and it opens the same confirm dialog, so nothing new can go wrong. No preview in the menu (the card is the preview).

### A note for round 5 (not counted above)

Listen's finished state has its own **Record** button, which goes straight to the Full take camera. With "one Record button, always asked", that button should open the same choice sheet, so Record means the same thing everywhere. It belongs to the Listen round; I raise it now so the sheet is built as a reusable view, not inside `TakesView`.

---

## 13. Answers to the brief's open questions

### Question 1: the finished take row's date and chevron

**Fold the date into the summary line as a day word, and keep the chevron.**

- **Date folded**: "1 min 4 sec · 52.1 MB · 1080p · today". The right-aligned date is what breaks first at large sizes (a narrow column of wrapped date beside wrapped details); one line wraps naturally. It also makes the three kinds of card speak about time the same way ("· today" is already on the Split take card). The time of day goes: the take number orders the takes, and "today" is what people actually scan for. The Edit page's own summary stays as it is (`TakeLabel.summary` unchanged; the row appends the day).
- **Chevron kept** (`camText3`, 14): it is the only thing that tells a card that opens a page from a card that opens the camera (Split take, with Carry on) or one that is not a button at all (unfinished, with its two buttons). The Projects rows have one too, and those two lists should read alike. It costs about 20 pt of width.

### Question 2: the choice sheet, two stacked buttons or two rows

**Rows, each in its own `camControl` face, with a title, a detail line, a leading disc and a chevron. Full take carries the saffron disc.**

Why rows read faster for a nervous first-time user:

- **The words are the choice.** "Full take" and "Split take" are our names, not hers; she chooses on the detail line ("the whole script in one go" or "one sentence at a time"). A button holds one label; a two-line button is a pattern iOS users do not scan as a choice. Rows put the explanation where the eye already goes.
- **Saffron plus grey reads as "yes / no".** Two stacked buttons, one saffron and one grey, is the Export sheet's pattern of a main action and a lesser one; under the main one, a grey button reads as the escape. Split take is not an escape, it is an equal way in, so both rows share one shape and only the disc's colour marks the primary.
- **Same position, same size**: two equal 60 pt rows are an easy target either way, and the order (Full take on top) still makes Full take the default reading.

Why two faces and not one grouped list with a hairline: the Export sheet's group is a list of settings with switches; these are two actions. Separate faces give each its own pressed state and a clear edge at every text size, and at AX5 two tall stacked rows inside one group start to look like one long block.

### Question 3: Keep and Delete, small or full width

**Small buttons (30 drawn, 44 to the touch), side by side and packed left, at default sizes; stacked at full width from AX1. Keep a secondary, Delete outlined in `rec` with no face.**

- Full-width buttons would make the unfinished card the loudest thing on the page, louder than Record, and the brief's whole point is that Record is the page's one big action. The unfinished take is a recovery item: important, but not urgent (nothing is lost while it waits).
- The small buttons are the Edit scale's small button, so no new size. Each is wider than 44 and they sit 8 apart, so the hit areas never overlap.
- Delete cannot be red text on a `camControl` face (2.65 : 1, section 0.1); outlined on `camBg` it is 4.66, the Edit page's own Delete line pattern. Keep stays a secondary rather than saffron, so the page keeps one saffron fill.
- At AX sizes, side by side would push Delete into a wrapped second line at an awkward width, so they stack, each the card's full inner width, Keep on top.

---

## 14. Open questions for Gilfoyle

1. **The built `EditButtonStyle.destructive`** (2.65 : 1 on `camBg` sheets): fix it in this round's branch (outlined, no face), or as its own small fix first? I lean its own fix first, because it is shipping now in the Export sheet.
2. **Split take chosen while a session is in progress**: my plan starts a new one silently (section 8). If you would rather the Split take row's detail change to "Starts a new one. Yours in progress stays in the list." when a session exists, it is one conditional string; I lean against it until a walk shows confusion, because it adds reading to the one moment that should be fastest.
3. **The primer in this round**: the brief keeps it paper. Pinning it dark now (one view, its colours mapped to the camera tokens) would remove the worst jump in this flow (R3). Is that acceptable as part of round 3, or strictly round 4?
4. **Back in the dark bar is white** (as on the Edit page), "Script" saffron. Do you want the bar's two items in one colour? I lean as written: Back is system chrome, Script is an action.
