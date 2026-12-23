CTO brief for theme round 3: the Takes page drawn black and saffron with one Record button, the first page outside the studio to take the app's final skin.

# Takes page, dark: design brief

Written by Gilfoyle (CTO) on 2026-10-16 for the design team (ux-designer, ui-designer). The founder decided the direction the same evening; the design is what the build follows once the founder approves it. Design only: nothing in `repo/` changes in this phase.

## Read first

- **The decision**: `eng/decisions.md`, "2026-10-16: Black and saffron, the whole app" (the whole app always dark, no light mode; black pages, `camBg` cards, panels and sheets; the camera tokens replace the paper tokens; `accent` is the tint everywhere, brown is gone) and "2026-10-16: One Record button on the Takes page" (one Record button; a tap offers Full take above and Split take below in a small sheet, always asked, nothing remembered; not a system dialog).
- **The surfaces, tokens, component scale and radii are the Edit page's**: `design/edit-page/spec.md` ("Surfaces and tokens", "The component scale", "Radius", "Real sheets") and `ux.md` 3.4. Do not invent a colour; every pair you use is already measured there. Radius 4 on everything 24 pt or taller, 3 on marks, round only for discs and dots.
- **The Edit page as built** (round 2, merged tonight): `repo/sayfie-dev-progress/sayfie-app/Sayfie/Features/Edit/` (`TakeView`, `PlaybackRow`, `ToolStrip`, `ExportPill`, `ExportSheetView`), `Sayfie/Components/EditButtonStyle.swift`, `ProTag.swift`, the text styles in `Sayfie/App/Theme+Type.swift` (`bar` 18, `barCompact` 16, `row` 14, `subheadline` 15, `captionStrong` and `captionMedium` 12, `mark` 9, and the paper scale: `largeTitle` 34, `title2` 22, `body` 17, `footnote` 13). The Export sheet is the model for every dark sheet: `camBg`, corner radius 4, no grabber, a 44 pt bar drawn in the sheet (Cancel in Jakarta Medium 15 `accent`, the title Bricolage SemiBold 16), 16 pt gutters, its height fitted to its content. Screenshots of the built page on the XR: `design/edit-page/verify/shell-xr-*.png`.
- **The Takes page as built** (read, do not change): `Sayfie/Features/Projects/TakesView.swift` and `SplitSessionRow.swift`; the copy in `SayfieCore` (`SplitSessionCopy`, `TakeLabel`, `ReadTime`). What the page holds today, top to bottom: the large title (the script's title, Bricolage), the bar button "Script"; the header line "112 words · 50 sec to read aloud" with the round Listen button (`headphones`) at the right; the list: Split take in progress rows (title, "3 of 7 sentences · today", the sentence dots, the "Carry on" pill; the whole row a button), the unfinished take row ("Unfinished take", summary, date; Keep and Delete buttons, a spinner while keeping), finished take rows ("Take 2", "2 min 14 sec · 128 MB · 1080p", the date, a chevron; swipe left to Delete); the empty states ("No takes yet", and with only Split takes in progress "No takes yet" plus `SplitSessionCopy.emptyHint`); the dock: **Record** (primary) and **Split take** (secondary) side by side. The system delete dialogs and the permission primer stay as they are in this round (the primer is redrawn in round 4).
- **The paper version of this page**, drawn before tonight's decision and now superseded: `design/theme/exports/02-takes.png`, `design/theme/spec.md` "02 Takes page", `design/theme/ux.md` (the Takes page wireframe). Keep its structure where it still holds (cards 10 pt apart, the header line, the round Listen, the dock pinned at the bottom); replace its colours, its radii and its two-button dock.
- Conventions of earlier design rounds: 414 x 896 pt (iPhone XR), 2x PNGs, iOS 18 chrome, a board as `exports/00-*.png`, `spec.md` for engineers. The copy stays exactly what the app has today unless you say what changes and why.

## What the user is doing

Opening a script to record it, or coming back to the takes they already made. The page must answer, at a glance: what is in progress, what is finished, and where the one button is that starts a new take. Then one tap on Record, one choice (the whole script in one go, or one sentence at a time), and the camera.

## Decisions (the founder's, not open)

1. The page is **black**; cards, the sheet and faces are `camBg` and `camControl`; text `camText` and `camText2`; `camLine` hairlines; `accent` for what can be pressed, `accentInk` on saffron; red (`rec`) only as text on a destructive control, never a fill; mint for the done dots as today.
2. **One Record button**, the page's one saffron primary, full width in the dock. A tap opens the **Record choice sheet**: dark, fitted, two large rows, **Full take** first and primary ("the whole script in one go"), **Split take** second ("one sentence at a time"); always asked, nothing remembered. The words above are my first draft; the ux-designer owns the final copy.
3. Listen stays on the page as the round button in the header line.
4. The component scale, radii and type are the Edit page's. The large title stays Bricolage Bold 34 in `camText` (the bar is black, as on the Edit page).
5. Accessibility unchanged or better: AA on every pair (list them), 44 pt targets, Dynamic Type to AX5 with the layouts named (the dock, the rows, the sheet), VoiceOver labels as today.

## Deliverables

- ux-designer: `design/takes-dark/ux.md`: the flow (page, Record, the choice, the camera; Carry on; Keep and Delete; the swipe), the Record choice sheet in full (its words, its order, what Cancel does, what happens with no permission yet, the accessibility labels), the inventory of the page's elements with the token and the text style for each, the contrast table, the empty, loading and error states, the AX5 layout of every zone, the risks, and the two or three things you would change in the copy or the structure with the reason. Say where you disagree with the brief.
- ui-designer: `design/takes-dark/takes-dark.pen` and `exports/`: 00 the page's components on black (card row, the Split take in progress row with its dots and pill, the unfinished row with its two buttons, the finished row, the Listen disc, the Record primary, the choice sheet's two rows); 01 the Takes page with a Split take in progress, an unfinished take and three finished takes; 01b empty ("No takes yet"); 02 the Record choice sheet over the page; 03 the page and the sheet at AX5. `spec.md` for engineers: every measure, token and state, and what changes against `design/theme/spec.md` "02 Takes page".
- Both: end with a short summary, the file paths and open questions. Never change anything in `repo/`.

## Open questions I want your view on

1. The finished take row: date at the right as today, or the Edit page's quieter summary line with the date folded in? Keep the chevron or let the whole card be the affordance (the Projects rows have a chevron today)?
2. The Record choice sheet: two stacked large buttons (one saffron, one `camControl`), or two rows in one `camControl` group with a chevron each, like the Export sheet's rows? Which reads faster for a nervous first-time user, and why?
3. The unfinished take row's Keep and Delete: small buttons (30 pt drawn, 44 to the touch) as the scale says, or the row's whole width? Delete is red text on `camControl`, never a red fill.
