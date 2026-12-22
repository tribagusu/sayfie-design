Gilfoyle's review of Day 1 vs today's design phase (2026-10-28): the UX and the screens accepted with the designer's deviations, three questions for the founder, two engineering notes and one bug found in the built Cover pane.

Related: [[brief]], [[ux]], [[spec]], the founder's decisions in `eng/decisions.md` (2026-10-28).

## The UX ([[ux]])

Accepted. It keeps the five decisions and fills what they left open:

- **One slot above the Select row** for the offer, the making state, a failure and the Day 1 card, so the answer appears where the question was, and above the Select row means outside Select by position.
- **Select mode: Day 1 present, dimmed and inert**, not absent. The decision said Select "leaves Day 1 out"; dimmed and never pickable is that, without every card jumping up 90 pt when the mode starts.
- **The offer spent only on Not now or a written video**; a failed or cancelled Keep keeps it. A take's kept length (after the cut) decides the 15 s, any take opened from the list counts.
- **The comparison as a cover** like the Edit page (sideways trim drags would fight a back swipe), a tap never changes a range, Cover's tiles and Pro sheet reused, the Export sheet shortened to the Quality row.
- Three generic "he" in the rules were changed to "the user" (the Dimas walkthrough keeps his).

## The screens ([[spec]], `exports/`)

Accepted. Built from empty in a new `day-one.pen`; the other 16 `.pen` files have the same SHA-256 before and after (checked by Gilfoyle too). I accept the designer's deviations (spec 19):

- **The line at the top uppercased, 50 px, up to two lines**: Cover's renderer uppercases its text too (`CoverTextRenderer`), and one line of 48 characters at 1080 would be unreadable in a feed.
- **The style tiles on the keyboard rider**, so PRO shows while typing; **"40%" as its own text**; **the hint on two lines**; **the label words fading under the held bubble**.
- **The output frame's 1 pt outline when a part is fitted** (C4a): without it a fitted landscape part on the black stage does not show where the video's edges are. It is drawn by the stage, never into the video.
- **C5 with five later takes**: a sample count, not a rule.

## For the founder

1. **Q1, the Day 30 line.** "Record a take and see how far you've come." presumes an improvement, against the copy rule. Recommended, and drawn: "Record this script again to compare it with Day 1."
2. **Q2, the suggested caption for Share.** TikTok and Instagram open their composer from the share sheet, so a caption shown after Share comes too late. Recommended: for Share only, the caption and Copy caption show while the video is prepared (`E2b`); after Save to Photos it stays as decided (`E3`).
3. **Q3, remembering the comparison's settings.** Recommended: no for now; ✕ forgets the layout, the trims and the line, since the app never keeps the video.

## For engineering (record 0072)

- **Keep the screen awake** while a Day 1 copy or a comparison export runs: a 15 to 50 s export outlasts a 30 s Auto-Lock, and the lock would cancel it.
- **Recording during a Day 1 copy** (ux edge 16): the XR check measures whether the camera drops frames while the 5 to 8 s encode runs; until then Record waits for the copy.
- **The Day 1 video is a SwiftData model** (schema V10, deleted with its script), not a sidecar file like the Edit page's documents: it belongs to the script, outlives its take, and goes to iCloud in release 2. To settle in Step 1.

## Found in the built app

Cover's five style tiles (`CoverPaneBody`, 5 x 64 pt and 4 x 8 pt gaps, 352 pt) did not fit the pane's 343 pt on a 375 pt phone (iPhone SE, 12 mini, 13 mini on iOS 18): the row widened the whole pane past its gutter, Reset and the text field ending 7 pt from the edge. Reproduced on an iPhone 13 mini simulator by the tiles' frames (2026-10-28) and fixed in the second UI test audit's pull request (sayfie-app `c6e3ed5`): the tiles share the row, 62 pt there and 64 on wider phones.

## Approved

The founder approved the design on 2026-10-28 ("ok"), with Q1 to Q3 as recommended: the Day N card says "Record this script again to compare it with Day 1."; for Share the suggested caption shows while the video is prepared (`E2b`), after Save to Photos once saved (`E3`); the comparison page opens fresh each time. The spec's own open items (the line at 50 px on up to two lines, the 6 px seam, the output frame outline, the tiles on the rider, C5's five takes) stand as drawn. SAYFIE.md v0.13.40 and the feature doc carry the three answers. Next: record 0072's Step 1, then the build concept by concept.
