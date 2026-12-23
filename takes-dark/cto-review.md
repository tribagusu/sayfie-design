Gilfoyle's review of the dark Takes page design (theme round 3): what the two designers agreed on, my calls where they differ, what the founder decides, and what the build takes from here.

# CTO review: Takes page, dark

Reviewed 2026-10-16, the same night the design was drawn. Inputs: `brief.md`, `ux.md` (ux-designer), `takes-dark.pen`, `exports/`, `spec.md` (ui-designer). Nothing in `repo/` changed.

## What both agree on, and I accept

- The page: black, `camBg` cards 10 pt apart with radius 4, the Edit page's scale and text styles (`row` 14 for names, `captionMedium` 12 for details), the large title Bricolage Bold 34 in white, one saffron fill on the page: **Record**, `EditButtonStyle.primary` full width, pinned at the bottom.
- The **Record choice sheet** as two rows in `camControl` faces (not two stacked buttons): a leading 32 pt disc, the title, one line of detail, a chevron; **Full take** first with the saffron disc, "The whole script in one go."; **Split take** second, "One sentence at a time. Redo any sentence." Title "Record", Cancel. Their reason holds: a saffron button over a grey one reads as yes/no, and Split take is an equal way in, the easier one for a beginner.
- The order of the flow when permission is missing: the choice first, then the primer from the sheet's dismissal, then the chosen camera; the intent is kept.
- The dates fold into the summary line as a day word ("· today", "· yesterday", "· 12 October", from `SplitSessionCopy.day`), the time of day goes; the chevron stays on finished rows as the one sign of "opens a page".
- Carry on and Keep are small `camControl` buttons with white text; **Delete is outlined** (1 pt `rec` border, `rec` text, no face): the brief's red text on a `camControl` face measures 2.65 : 1 and fails AA. Both designers measured it; I checked the composite myself (#434343, 2.65; on `camBg` 4.66).
- Sentence dots: saved `mint`, old words `accent`, not yet `camLine` (3.22 : 1 against mint; `camText3` would be 1.19 and indistinguishable for colour-blind readers).
- Keep and Delete as small buttons (30 drawn, 44 to the touch), stacked full width from AX1.

## Where they differ, my calls

| Point | ux.md | spec.md | Call |
|---|---|---|---|
| Side margin | 16, the Edit scale | 20, the system layout margin, so cards align with the large title | **20 on list pages with a large title** (the title's inset is the system's and not worth fighting); the Edit page keeps 16, it has no large title |
| Chevron colour | `camText3` | `camText2` | **`camText2`**: the Edit spec keeps `camText3` for disabled glyphs, and a chevron carries information |
| Finished card padding | 12 | 8, the row 52 tall | **8**: 52 is the scale's two-line row |
| Large title at AX5 | wraps | truncates | Whatever the system does; today's page already uses the system title. Checked on the XR in the round's device check, not designed around |

## The three proposals in ux.md: I recommend all three

1. The empty state gains "Tap Record to make your first take." (one string, names the one button).
2. The header line becomes the list's first row and scrolls with it (one rule at every size; at AX5 it otherwise eats the page).
3. A long-press menu with Delete on every card (the swipe is invisible, and since the Edit page lost More it is the only delete for a finished take; same dialog, nothing new can go wrong).

## What the build takes from the review

- `EditButtonStyle.destructive` as built (a `camControl` face with `rec` text, "Remove from Sayfie") has the same 2.65 : 1 fault. **Fixed in this round**, the same shape as Delete here: no face, a 1 pt `rec` border; its test changes with it.
- The choice sheet is a reusable view, not inside `TakesView`: Listen's finished state has its own Record button that goes straight to Full take and should open the same sheet (round 5).
- The Edit spec's composite was wrong (#474747, 5.01); corrected tonight to #434343, 5.34.
- The large title on a dark bar: the scroll edge stays transparent (the black page shows through), only the standard appearance is black; iOS 27 hides the large title otherwise (round 1's finding).
- Not in this round: the permission primer stays paper (round 4 redraws it dark; one more bright surface for a few days is cheaper than a half-skinned primer), the system delete dialogs and the swipe's red fill stay the system's, "Script" in the bar takes the tint and Back stays white (the all-dark bar round decides one colour for bar items).

## What the founder decides

1. Approve the page and the sheet as drawn (`exports/01-takes.png`, `02-record-choice-sheet.png`).
2. The three proposals above (yes to all three is my recommendation).
3. The folded dates on the finished rows (the time of day goes).

## Risks

- Full take as the marked primary may steer first-timers to the harder path (ux.md R6). Kept as the founder decided; the cheap test is to watch which row the next new person picks and whether they finish, and swap the disc's colour, not the order, if they stall.
- One more tap per take (accepted with decision 14's sibling, "One Record button").
- Cards inside a system `List` on black can show a seam at the corners when swiped; the build checks it with a screenshot on both systems.

## The founder's change after the review (2026-10-16, night)

The time of day going is approved. **Every take gets a thumbnail** in its card. My shape, sent to the ui-designer the same night: a leading 64 x 64 slot, the picture aspect-filled and centred (portrait and landscape takes fill the same square, as Photos does), the first frame of the kept range (the trim's start; a trimmed take shows what it opens on), replaced by the Cover image once the Cover tool sets one; generated once per take with `AVAssetImageGenerator` at a low size and cached on disk beside the take's file (STO-1 already lists thumbnails as a storage category), regenerated when the trim's start or the cover changes. The unfinished take card gets the same thumbnail (it has a file); the Split take in progress card does not (its clips are not a take yet; the dots say where it stands). The card grows to 80 pt (64 plus 8 above and below); title and summary sit beside the picture, centred.

**Full take's glyph (the founder, the same night):** the Full take disc carries a camera (`video.fill`), still saffron with ink. The founder first asked for a red disc; I argued red is kept for "a file is being written" (the camera's Record and its indicator), nothing records in this sheet and Split take records too, so red on Full take alone would read as danger or as the main action and make Split take second class again. The founder chose the saffron disc with the camera icon.

**Redrawn with the thumbnails and the camera glyph (the same night):** thumbnails at radius 0 (the Edit rule for pictures, and a card radius of 4 minus an 8 pt inset leaves no corner anyway), the finished card 80 pt, the unfinished card 92 pt with Keep and Delete inside the text column (accepted: a separate button row would cost 118 pt), the thumbnail fixed at 64 at AX sizes with the text beside the picture and the buttons under it; loading and failed states are an empty `camControl` square, the picture `accessibilityHidden`. Generation as decided above, `AVAssetImageGenerator` with the preferred transform, a 384 pt maximum, zero tolerance, a JPEG beside the take's file. Open for the build: an unfinished take's recovered file may not read before Keep (the slot stays the empty square and tries once more after Keep; checked on the XR with a cut-off take); on the SE only half a finished card shows above Record, accepted.

**More on every take card (the founder, the same night):** each finished take card gets a **More** button (`ellipsis`) at its right end, a 44 pt target of its own, whose menu holds **Favorite** (or "Remove favorite" when set) and **Delete take** (red); more items can join later. Tapping the card itself opens the Edit page, so the chevron goes (More marks the card's end instead, and the whole card is the affordance, as on Projects). The Split take in progress card gets More with Delete Split take only; the unfinished card keeps Keep and Delete as its buttons (the decision the row asks for must stay visible) and gets no More. The swipe stays as iOS's second route; the ux-designer's long-press menu is withdrawn, More does its job in plain sight. A favourite take shows a small saffron star beside its name, so the menu's action has a visible result on the list. The menu is the system's (light until the root turns dark, like the dialogs).

**Review of the More boards (the same night):** accepted as drawn (00, 01, 01c, 02, 03a, 03b, 03c re-exported). Answers to the ui-designer's questions: (1) no schema change: `Take.isFavorite` and `ScriptStore.setFavorite` exist since record 0031 (REV-3), the Edit page's toolbar star uses them, so More's Favorite reuses that call; favourites stay in place, newest first, no pinning and no filter (the star is the whole effect until a real need shows); (2) VoiceOver label "More, Take 3" accepted, the card's name appended, and the card's own label gains ", favorite"; (3) the 92 pt unfinished card is accepted (its two buttons need the height); the recovered-file thumbnail stays a build check on the XR; half a card above Record on the SE is accepted (the list scrolls, and the SE is not a target device). Build note taken: the card `Button` and the `Menu` are siblings with `.buttonStyle(.plain)` so a List row does not fire both.

**Three more calls (the founder, the same night, after the More boards):** (1) the day label shortens the month to three letters, "13 Oct" (one rule, `SplitSessionCopy.day`, so the Split take card follows); (2) the Split take in progress card loses its Carry on button: the whole card is the button that opens the Split take camera, the dots stay inside it, More keeps "Delete Split take"; (3) a finished take that came from a Split take carries a small badge on its thumbnail, `rectangle.split.3x1.fill` 12 in white on a black scrim in the thumbnail's bottom-left corner, Photos' Live Photo pattern, the same glyph as the Record choice sheet; a Full take carries no badge, since it is the common case and saffron stays reserved for what can be pressed (the founder first asked for a saffron camera badge on Full takes and agreed to mark only the exception). The badge needs one new field on `Take` (schema V9, lightweight migration, old takes read as Full takes), set by the join.

**Review of the final boards (the same night):** accepted as drawn. The empty hint on 01c becomes "Tap your Split take to carry on, then tap Finish to make your first take." (`SplitSessionCopy.emptyHint` changes with its test), and the Split take card's VoiceOver hint stays Carry on's, "Opens the camera to carry on." Build note on the month: the spec's `.month(.abbreviated)` would print "Oct 12" under en-US, so the rule keeps today's shape with `shortStandaloneMonthSymbols` on the en_US calendar, day first ("12 Oct", "12 Oct 2025"). The design is ready for the founder's approve; everything after it is the build (record, tests, round 3 on `theme-3`).

**One Split take in progress per script (the founder, the same night):** record 0053's "several are allowed" is withdrawn. A script holds at most one Split take in progress, so the page shows at most one such card and never a stack with the same title. While one exists, the Record choice sheet's Split take row carries it on instead of starting a new one, and its detail says so before the tap: "Carry on from sentence 6 of 8." (the next unsaved sentence over the count; "One sentence at a time. Redo any sentence." when none is in progress). Starting over means More > Delete Split take on the card first, the only route, so nothing is ever deleted by surprise. The store enforces it: `beginSplitSession` refuses when the script already has an in-progress session. The ux.md 11 row "Split take chosen while one is in progress" and its open question 2 are closed by this. The ui-designer adds the row's carry-on state to boards 00 and 02.

**Review of the carry-on sheet (the same night):** accepted. 02 and 03c show the Split take row carrying on ("Carry on from sentence 6 of 8.", non-breaking spaces around the count so it never splits at AX sizes). The ui-designer's remaining questions are all answered above (the empty hint and the card's VoiceOver hint accepted as drawn, `isFavorite` exists, "More, Take 3", the 92 pt card, the recovered thumbnail as an XR build check). The design is complete and waits for the founder's approve.

**Built, concept 1 (2026-10-17, `theme-3-record-choice`):** the sheet as drawn on the simulator and the XR (`verify/choice-*.png`). One departure: SwiftUI's `Text` breaks at a non-breaking space like a plain one (the XR at AX5 wrapped "sentence 2 of" / "8."), so the carry-on line uses plain spaces and the count may wrap at the largest sizes; the spec's non-breaking spaces cannot be honoured by a single `Text`.
