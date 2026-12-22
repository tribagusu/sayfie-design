Onboarding UI spec (slice 12c, 2026-11-29): the three dark pages before Projects (making, practising, sharing), each a drawing band, a title and three glyph lines over a pinned bar with the page dots and one saffron button; forward only, by Next, no Skip, no swipe, no Back; AX5, landscape, Reduce Motion, VoiceOver, the sample-failed alert; drawn as HTML mockups rendered to PNG at 3x.

**Status: approved by the founder on 2026-11-29, with one change: no Skip and no swipe; the user moves forward only with Next.** Drawn from [[ux]] (this folder's `ux.md`) with Gilfoyle's calls of 2026-11-29: page 1 line 3 "Trim your video and add captions." (no Music, no music tile); page 2 line 3 is PRV-1's promise (export 02a; the founder-line variant was declined and removed); Try the sample script opens the sample's Takes page and is the only way out; landscape in two columns; Next saffron primary on every page; the only words inside a drawing are "Day 1" and "Day 30".

# Onboarding - spec for engineers

Related: [[ux]] (flow, the pages rule, edge cases, copy in 3.2, VoiceOver in 4.4; it stays the source for behaviour), [[brand]], `design/storage-privacy/` [[spec]] (the same mockup method), `design/select-delete/` (the empty Projects page), [[SAYFIE]] ONB-1, ONB-7, PRV-1.

---

## 1. Files

The screens are static HTML/CSS mockups rendered by headless Chrome at 3x (pen.dev is no longer used). No `.pen` file was opened or written; nothing in `repo/` changed.

| What | Where |
|---|---|
| Exports, 3x (1242 x 2688 for the XR) | `design/onboarding/exports/*.png` |
| Tokens, type scale with AX5 sizes, the drawings, the page frame | `design/onboarding/mockup/lib.mjs` |
| Screens and board | `design/onboarding/mockup/screens.mjs` |
| Rebuild (`node design/onboarding/mockup/build.mjs [id-prefix]`, about 20 s) | `mockup/build.mjs`, `style.css`, `html/` |
| SF Symbols: checks every name with `NSImage(systemSymbolName:)` and renders the real glyphs the mockups use (`swift design/onboarding/mockup/symbols.swift`) | `mockup/symbols.swift`, `mockup/assets/symbols/` |
| Contrast (`python3 -I design/onboarding/mockup/contrast.py`) | `mockup/contrast.py` |
| Fonts (from `sayfie-app/Sayfie/Resources/Fonts`), the D1 dark app icon (from `marketing/brand/assets/logo-d1-worktree/docs/brand/icon/`) | `mockup/assets/` |

The mockups use the app's Bricolage Grotesque and Plus Jakarta Sans at `Theme+Type.swift`'s sizes, and real SF Symbols (rendered on this Mac), so glyph shapes match the build. The status bar and the system alert use SF Pro.

| # | Export | Shows |
|---|---|---|
| 00 | `00-board-pages-and-contrast.png` | The three pages side by side (XR), every contrast pair measured |
| 01a | `01a-page-1-making-xr.png` | Page 1, XR 414 x 896 |
| 01b | `01b-page-1-making-402x874.png` | Page 1, a current iPhone 402 x 874 (Dynamic Island) |
| 01c | `01c-page-1-making-ax5.png` | Page 1 at AX5: band 140, glyphs gone, words scroll under the pinned bar (scroll indicator and hairline shown) |
| 02a | `02a-page-2-practise-xr.png` | Page 2 with the PRV-1 promise |
| 02c | `02c-page-2-practise-se-375x667.png` | Page 2 on the smallest phone: band 180, the words fit with 4 pt to scroll |
| 03a | `03a-page-3-share-xr.png` | Page 3, Try the sample script |
| 03b | `03b-page-3-share-landscape-xr.png` | Page 3 in landscape, two columns |
| 04 | `04-sample-failed-alert-projects.png` | "Couldn't open the sample script" over the empty Projects page |

---

## 2. Where I depart from `ux.md`, and why

| # | `ux.md` | Drawn | Why |
|---|---|---|---|
| 1 | Title in the large title style | `title` (28, Bricolage Bold, scales with title1) | At 34 the 51-character page 2 title takes 3 lines and pushes line 3 under the bar on 402 x 874. At 28 every page fits without scrolling on the XR and on 402 x 874 |
| 2 | A glyph before each line is optional | A 17 pt saffron glyph per line, hidden from VoiceOver, hidden at accessibility sizes | Each glyph is the app's own glyph for that feature (Speed, Trim, Listen, Share, Captions), so the page previews the controls the user will meet |
| 3 | Drawing 1: Trim, Captions, Music tiles | Speed on the left, Trim and Captions on the right; no Music | Music is not built (Gilfoyle). Speed backs line 2 ("at your speed") |
| 4 | Drawing 3: the app icon on the phone | The D1 dark icon as a badge on the phone's top-leading corner, **outside the video picture** | Inside the picture it would read as a watermark, and the brand rule is no branding on user exports |
| 5 | Line budget 66 characters | Page 2 line 3 is 84 (the PRV-1 promise, word for word), 3 lines on the XR | Gilfoyle's call: the promise in the same words everywhere |
| 6 | A 44 pt top row for Skip | No top row; the page starts 20 under the safe area top | With Skip gone the row only pushed the words toward the bar. The drawing still sits at the same place on all three pages |

---

## 3. Tokens and type (all built; nothing new)

| Token | Value | Used for |
|---|---|---|
| black | #000000 | The page and the bar |
| `camBg` | #1A1A1A | The drawing band |
| `camText` | #FFFFFF | Titles; drawing marks |
| `camText2` | white 79% | The three lines; "Day 1", "Day 30" |
| `camText3` | white 45% | The two other dots only (never words) |
| `camControl` | white 18% | Drawing tiles and discs, the phone's voice bubble |
| `camLine` | white 16% | The bar's top hairline while the words scroll under it |
| `accent` | #F0B449 (Increase Contrast #FFC766) | Line glyphs, the current dot, the button face; drawing accents |
| `accentDark` | #D0913A | The button pressed (built) |
| `accentInk` | #2E2008 | The button's words; ink marks in drawings |
| `rec` | #E1573A | Record in drawing 1 |

| Style (Theme) | Size at Large / AX5 | Where |
|---|---|---|
| `title` | 28 / 58 | Page title, header trait |
| `body` | 17 / 53 | The three lines |
| `button` (via `.edit(.primary, size: .tall)`) | 17 / 53 | Next, Try the sample script |
| `captionStrong` | 12, fixed (inside the drawing) | Day 1, Day 30 |

---

## 4. Components

### 4.1 Built, used as they are

- `EditButtonStyle` **`.edit(.primary, size: .tall)`**: 52 tall, full width, radius 8, `accent` / `accentInk`, pressed `accentDark`. Its label wraps and the button grows at accessibility sizes (as built: min height 52, no extra padding).
- `Theme` tokens and `themeFont`.
- Projects' `EmptyState` ("No projects yet", `text.document` IconTile in `accent`), `FloatingPrimary` (New script), the gear: all as built (04).
- The system alert (SwiftUI `.alert`, one OK button).

### 4.2 New

| Component | Spec |
|---|---|
| **OnboardingView** | A `fullScreenCover` over Projects, presented without animation at launch (ux 2.2). It holds a `page` state (0, 1, 2) and shows **one** `OnboardingPage` at a time (a `switch` or `ZStack` keyed by `page`, with `.id(page)` and a transition). **Not** a paged `TabView` and not a horizontal `ScrollView`: there is no swipe between pages. The bar sits outside the page, so it never moves. Background black, `.environment(\.colorScheme, .dark)`. No toolbar, no Back, no close; `interactiveDismissDisabled()`; `accessibilityAction(.escape)` and the two-finger scrub do nothing |
| **OnboardingPage** | A vertical `ScrollView` (`.scrollBounceBehavior(.basedOnSize)`), padding 20 top (under the safe area top), 20 sides, 24 bottom: the drawing band, 28, the title, 20, the lines (14 apart). Vertical scrolling only, for long text |
| **Drawing band** | `camBg`, radius 8, full column width. Height: 0.44 x the space between the safe area top and the bar, at most 300; **180** when that space is under 560 pt (375 x 667); **140** at accessibility sizes in portrait; not shown at accessibility sizes in landscape. Resulting heights: XR 300, 402 x 874 300, 375 x 667 180. Same height and place on all three pages of one phone, so the drawing stays put as the pages change. Hidden from VoiceOver |
| **OnboardingDrawing** (3) | One fixed 374 x 300 composition per page, drawn in SwiftUI (shapes, SF Symbols, the app icon asset), scaled as one piece with `scaleEffect(min(1, bandHeight / 300, bandWidth / 374))` and centred. Never re-laid out. Geometry in 4.3 |
| **OnboardingLine** | `HStack(alignment: .top, spacing: 14)`: a 24 wide glyph column (17 pt, semibold, `accent`, centred on the first line's height, `accessibilityHidden`), then the line in `body` `camText2`. At accessibility sizes the glyph column is removed and the words take the full width. Each line is its own VoiceOver element |
| **Bar** | Pinned under the page, black, 20 side gutters: the page indicator row (24), 4, the button, then 8 above the bottom safe area (16 on a phone with no bottom inset). A `camLine` hairline on its top edge only while the page's words run under it |
| **PageIndicator** | **Display only, not tappable, not adjustable.** Three capsules 7 tall, 6 apart, centred: the current one 20 wide `accent`, the others 7 wide `camText3`. The current page is shown by shape as well as colour. One VoiceOver element, static text, label "Page N of 3", no adjustable trait (adjusting would be a swipe by another name). Width change 0.2 s ease-in-out (none with Reduce Motion) |

### 4.3 The drawings (canvas 374 x 300, origin top-leading)

Shared: the **figure** is a saffron (`accent`) circle face with two `accentInk` dot eyes and an `accentInk` smile (stroke about 0.09 r, round caps), over white-16% shoulders (a half-capsule 3.5 r wide). The **phone** is a black rounded rectangle (radius 24) with a 2 pt white-22% edge and a soft shadow (black 55%, y 10, blur 28); its screen is inset 5 with the warm "room" gradient `#30281B` to `#120F0A` (top to bottom); a camera pill (36 x 10) at its top centre. Tiles are 52, radius 8, `camControl`, glyph 22 medium white; discs are circles, `camControl`.

- **Drawing 1, making.** Phone at (117, 19), 140 x 262. On its screen: the script box at (9, 24), 96 x 62, radius 8, black 55% with a white-38% 1 pt edge; three text bars 6 tall (62 white, 72 and 50 white 38%); a 24 `accent` disc with `pause.fill` 10 `accentInk` on the box's trailing edge at the first bar ("it waits"); the figure (r 30) at (65, 152); Record at the bottom centre (38 ring white 85%, 3 pt; 26 `rec` disc). Tiles: `gauge.with.dots.needle.33percent` at (40, 96); `scissors` at (282, 70); `captions.bubble` at (282, 138).
- **Drawing 2, practising alone.** `speaker.wave.2.fill` 19 `accent` in a 48 disc at (36, 58); the voice bubble at (96, 40), 186 x 66, `camControl`, radii 18/18/18/4 (tail bottom-leading), two text bars 8 tall (136 white, 92 white 55%). The user's bubble at (92, 128), 186 x 66, `accent`, radii 18/18/4/18 (tail bottom-trailing), 14 `accentInk` waveform bars 4 wide, 4 apart, 10 to 32 tall. `mic.fill` 19 white in a 48 disc at (290, 146). Split take's sentence marks from (96, 233): five 22 circles joined by 14 x 2 white-16% links: the first `accent` with `checkmark` 10 `accentInk`, the second a 2 pt `accent` ring (current), the rest 1.5 pt `camText3` rings. `lock.iphone` 17 `accent` in a 40 disc at (294, 224). No audience.
- **Drawing 3, sharing.** Phone at (54, 34), 128 x 236, the figure (r 28) at (59, 104) on its screen, one caption pill near the bottom (88 x 22, radius 4, black 62%, one white bar 64 x 6). The **D1 dark app icon** (`sayfie-icon-dark.svg` as a vector asset), 44, radius 10, at (38, 18), over the phone's top-leading corner, never inside the picture. Two dashed links (white 32%, 2 pt, 4/5 dash) from the phone's trailing edge to `photo.on.rectangle` and `square.and.arrow.up` (19 medium white) in 48 discs at (240, 50) and (240, 112). Day 1 and Day 30: two 52 x 80 frames (radius 6, the room gradient, a white-16% edge, a small figure r 12) at (232, 172) and (296, 172), each labelled 6 below in `captionStrong` 12 `camText2`, centred: **"Day 1"**, **"Day 30"** (the app's own `ComparisonCopy` words). No hearts, likes or crowds.

---

## 5. Layout per page (portrait)

Every page: status bar, the scrolling page, the bar. Measurements on the XR (414 x 896): band y 64 to 364; title from y 392; bar top y 774 (dots 774 to 798, button 802 to 854), home indicator area under it.

| Page | Title (lines on XR) | Lines (glyph, words) | Button |
|---|---|---|---|
| 1 | Making videos has never been easier. (2) | `text.viewfinder` Your script sits right under the camera, so you look at your viewers. / `gauge.with.dots.needle.33percent` It moves at your speed and waits when you stop talking. / `scissors` Trim your video and add captions. | Next |
| 2 | Practise speaking on camera, with nobody listening. (3) | `headphones` Hear your script read out loud, then say it back. / `film` Record one sentence at a time. Sayfie joins them into one video. / `lock` Your voice, your videos and your scripts stay on your phone. No account. No tracking. | Next |
| 3 | Share it with the world. (1) | `square.and.arrow.up` Save it to Photos, or share it anywhere. / `captions.bubble` Captions help people follow, even with the sound off. / `calendar` Show your Day 1 video next to today's. | Try the sample script |

All copy comes from one `OnboardingCopy` in `SayfieCore` (ux 7). No glyph on the button (a play glyph would promise playback).

At the default size on the XR and 402 x 874 nothing scrolls (spare on the XR: page 1 132 pt, page 2 55 pt, page 3 188 pt; 402 x 874 page 1 92 pt). On 375 x 667 page 2 has 4 pt to scroll.

## 6. Moving between pages

- **Next** (pages 1 and 2) is the only way forward: `page += 1`. **Try the sample script** (page 3) is the only way out (ux 2.2).
- **No swipe** in either direction, **no Back**, no edge gesture, no tap on the dots, no escape. A horizontal drag on the page does nothing; only the vertical scroll of a long page responds.
- **Transition:** the new page slides in from the trailing edge while the old one leaves to the leading edge, 0.3 s ease-in-out (`.asymmetric(insertion: .move(edge: .trailing), removal: .move(edge: .leading))`), the bar and the dots staying put. Under Reduce Motion: a 0.2 s cross-fade (`.opacity`), the dots' width change instant.
- Next is disabled for the length of the transition, so a double tap cannot skip page 2 unseen.
- A new page starts scrolled to its top.

## 7. AX5 (01c)

- Band 140 (the composition at 0.47); glyph columns removed; title 58, lines 53, both wrap freely and never truncate or shrink.
- The page scrolls vertically above the bar; the scroll indicator shows; the bar gets its `camLine` hairline while words are under it.
- The bar never leaves the screen: dots, then the button growing with its label (Next 53 pt; "Try the sample script" wraps to two lines and the button grows).
- Landscape at accessibility sizes: no drawing; the words and the bar take the full width between the safe insets.

## 8. Landscape (03b)

- The status bar is hidden (iOS on a notched phone in landscape). Content between the safe insets (XR: 48 each side, 21 bottom).
- Two equal columns, 28 apart (XR: 386 each). **Leading:** the drawing band from y 28 to the button's bottom (357 tall), composition at 1.0 centred. **Trailing:** the words, scrolling from y 20, and the bar (dots, button) pinned to the column's bottom, 8 above the bottom inset.
- A turn keeps the current page (ux 2.3).

## 9. Motion

- Page changes: section 6. Lowering the cover: the system slide down; under Reduce Motion a fade.
- The drawings are still. Nothing loops, nothing pops.

## 10. VoiceOver (ux 4.4)

| Element | Label | Hint / traits |
|---|---|---|
| Title | the title's words | header; gets focus on appear and after every Next |
| Each line | its words (glyph hidden) | static text |
| Drawing | hidden | |
| Page indicator | Page 1 of 3 (2 of 3, 3 of 3) | static text; **not** adjustable, not a button |
| Next, page 1 / 2 | Next | Shows page 2 of 3. / Shows page 3 of 3. |
| Try the sample script | Try the sample script | Opens My First Video, a short script to practise with. |

Reading order per page: title, line 1, 2, 3, page indicator, the button. The three-finger swipe does not change pages. After Try, focus goes to "My First Video".

## 11. The sample-failed alert (04)

Over the empty Projects page (built `EmptyState` and New script), after the cover lowers: a system alert, title **Couldn't open the sample script**, message **You can still write your own with New script.**, one button **OK**. When it shows: ux 4.2.

## 12. Contrast (measured, `contrast.py`)

| Pair | Ratio | Needs |
|---|---|---|
| `camText` on black (titles) | 21.00 | 4.5 |
| `camText2` on black (lines) | 12.74 | 4.5 |
| `accent` on black (line glyphs) | 11.33 | 4.5 |
| `accentInk` on `accent` (button) | 8.54 | 4.5 |
| `accentInk` on `accentDark` (pressed) | 5.88 | 4.5 |
| Increase Contrast `accent` on black | 13.61 | 4.5 |
| `accentInk` on Increase Contrast `accent` | 10.26 | 4.5 |
| `camText2` on `camBg` (Day 1, Day 30) | 11.16 | 4.5 |
| `accent` dot on black (non-text) | 11.33 | 3.0 |
| `camText3` dots on black (non-text) | 4.41 | 3.0 |
| `accent` on the alert grey #2C2C2E (OK) | 7.52 | 4.5 |

All pass. `camText3` carries no words on these pages.

## 13. SF Symbols (each checked with `NSImage(systemSymbolName:)` on this Mac, 2026-11-29; all exist)

Lines: `text.viewfinder`, `gauge.with.dots.needle.33percent`, `scissors`, `headphones`, `film`, `lock`, `square.and.arrow.up`, `captions.bubble`, `calendar`. Drawings: `gauge.with.dots.needle.33percent`, `scissors`, `captions.bubble`, `pause.fill`, `speaker.wave.2.fill`, `mic.fill`, `checkmark`, `lock.iphone`, `photo.on.rectangle`, `square.and.arrow.up`. Alert page (built): `text.document`, `gearshape`, `plus`. `lock.iphone`, `text.viewfinder` and `gauge.with.dots.needle.33percent` need iOS 16 or later; check them against the app's minimum iOS at build time.

## 14. Open questions

1. **Title at `title` 28** instead of the large title 34 (departure 1).
2. **The app icon as a badge outside the picture** in drawing 3 (departure 4).
3. **Page 3's empty space** under the lines on tall phones is by design (the drawing and title never move).
4. **A reinstalling user** now has to tap Next twice and Try once, then Back, to reach Projects (about 4 taps, once per install). Accepted by the founder's call; noted so nobody adds a Skip back by accident.
