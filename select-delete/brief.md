CTO brief for the select-and-delete round: Projects and Takes get one Select pattern for deleting several items at once, and their primary buttons ("+ New script", Record) float at the bottom right.

# Select and delete: design brief

Written by Gilfoyle (CTO) on 2026-10-18 for the design team (ux-designer, ui-designer). The decisions are the founder's, made in grill mode (`eng/decisions.md`, "2026-10-18: Select and delete on Projects and Takes, the primary buttons floating"). **Design only: nothing in `repo/` changes.** Write everything in `design/select-delete/`.

## Read first

- **The decision** above, all nine points. They are not open.
- **The pages as built and their designs:** `design/projects-dark/` (spec "01 Projects", "01b Projects, empty", the cards, More with Delete project, the delete dialog) and `design/takes-dark/` (spec "The page (01)": the header line with the Listen disc, the take cards, the Split take in progress card, the docked Record, the Record choice sheet). Theme round 5 has since removed the gear from the Projects bar (`design/listen-dark/spec.md` section 10): "+" is the bar's only item today.
- **Built screens:** `design/projects-dark/verify/projects-xr-*.png`, `radius-xr-1-projects.png`, `root-xr-3-takes.png`; `design/takes-dark/verify/page-*.png`, `more-*.png`, `cards-xr-*.png`.
- **The surfaces, tokens and scale:** the Edit page's (`design/edit-page/spec.md`, "Surfaces and tokens", "The component scale"), with radii 8 on everything 24 pt or taller, 4 on marks, round only for discs and dots (record 0063). Red only as text or an outline. Every pair you use is measured there, or you measure it and list it.
- **The code, read only:** `repo/sayfie-app/Sayfie/Features/Projects/ProjectListView.swift`, `ProjectRow.swift`; `Features/Takes/TakesView.swift`, `TakeRows.swift`, `SplitSessionRow.swift`; `Components/CardMoreMenu.swift`, `EditButtonStyle.swift`, `DiscButtonStyle.swift`, `EmptyState.swift`; in `SayfieCore` `TakeLabel` (the delete messages) and `SplitSessionCopy`.
- Conventions: 414 x 896 pt (iPhone XR), 2x PNGs, iOS 18 chrome (the XR runs iOS 18.1; note anything iOS 26 or later draws differently), a board as `exports/00-*.png`, `spec.md` for engineers. **Pencil:** create a new file, `design/select-delete/select-delete.pen`; never open, copy or edit any other `.pen` file.

## What the user is doing

A learner keeps one project per script and records several takes of each. Over weeks the Takes page fills with tries they no longer want, each 50 to 500 MB, and the Projects page with practice scripts. Today they delete one at a time (More, or a swipe). They want to pick several and delete them in one go, and to reach New script and Record with the thumb wherever the list is scrolled.

## The decisions, as they shape the screens

1. **Floating primaries, bottom right, as wide as their content:** "+ New script" on Projects; Record on Takes, a little larger (it is the page's main action and opens the Record choice sheet as today). They float over the list, so the list needs a bottom inset that lets the last card's "..." scroll clear of them.
2. **The Select row:** right above the cards' top right corner on both pages (on Takes, under the header line with Listen). At rest it sits right above the first card; when the list scrolls it **pins under the bar**.
3. **Select mode:** Select turns into the way out (your word: Cancel or Done); every card's "..." becomes an empty circle; a tap on a card checks or unchecks it and opens nothing; the count shows at the row's left ("2 selected"); **Delete appears at the bottom**. Decide what happens to the floating primary meanwhile.
4. **One item:** "..." only. Swipe to delete goes from both pages, the Split take in progress card included.
5. **One confirmation for the selection**, summing what goes with it: "Delete 3 projects?" / "This deletes 12 takes (1.4 GB) and 1 Split take in progress." / [Delete 3 projects]; "Delete 4 takes?" / "This deletes their videos (820 MB)." / [Delete 4 takes]. A Split take in progress card can be selected and is counted ("and 1 Split take in progress (5 sentences)" or similar: write the words).
6. **No Select All.**

## The review first (ux-designer)

Before drawing: the flow on both pages (enter Select, pick, deselect, delete, cancel, the confirmation, what the page shows after), the state inventory, and the edge cases ranked by severity, not exhaustively: one card only, the empty pages (is there a Select row at all?), a selection that includes the Split take in progress, Delete with nothing selected, leaving the page or the app in Select mode, a take still being made (an unfinished take's card, `TakeLabel.unfinishedName`), VoiceOver (the selected trait, the count announced, the circles' labels), Dynamic Type to AX5 (where the count and Select go when the row cannot hold both). Name anything in the decisions you think is a usability mistake, with the reason; I take it to the founder.

## Deliverables

- **ux-designer:** `design/select-delete/ux.md`: the flows, the state inventory, the edge cases, the words (every new string, and every changed one with why), VoiceOver, the AX5 layouts.
- **ui-designer:** `design/select-delete/select-delete.pen` (new) and `exports/`: 00 the board (the floating pills, the Select row at rest and pinned, the circle unchecked and checked on both card kinds, the Delete control enabled and disabled, the dialogs); 01 Projects at rest with eight scripts; 02 Projects scrolled, the row pinned; 03 Projects in Select mode, two selected; 04 its confirmation; 05 Takes at rest with a Split take in progress and five takes; 06 Takes scrolled, the row pinned; 07 Takes in Select mode with the Split take card and two takes selected; 08 its confirmation; 09 the empty pages with the floating primary; 10 AX5 for Projects and Takes in Select mode. `design/select-delete/spec.md` with every measure, token, pair, state and AX5 layout.
- Both: read each other's file mid-round and align; where you differ, say so in a table. End with a short summary, the file paths and your open questions.
