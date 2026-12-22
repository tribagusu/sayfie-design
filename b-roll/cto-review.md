Gilfoyle's review of the B-Roll slice's design phase (2026-10-26): the UX accepted with its two own calls, one open question put to the founder with a narrower rule, the engineering consequences listed.

Related: [[brief]], [[ux]], [[spec]], the Edit page's [[cto-review]].

## The UX ([[ux]])

Accepted. The five decisions answer what the Edit page design left to this slice, and they stay inside the approved design: no new tool, no new gesture, the pane bar's one rule kept.

- **Decision 1, a Layout row in the open item** with Full | Placed: right place, since layout is per item. Rejecting "Split" as a name is correct; Split take is a recording mode.
- **Decision 2, Placed stays available with no empty area**: correct. Frame's default leaves no black, so a disabled Placed would be dead on most takes. The quarter-of-the-shorter-side threshold matches decision 23's minimum size, so the rules agree.
- **Decision 3, the Placed glyph on the block**: cheap and readable; the width table keeps it visible down to 24 pt.
- **Decision 4, Size, tap to place, Fill the empty area**: covers WCAG 2.5.7 without a nudge pad. The tap rule is consistent with Frame's (a tap in the pane never plays while a Placed item is selected and in view).
- **Decision 5, the states**: one add at a time and ✓ disabled while adding keep the draft simple. Numbers in time order are right.
- **The designer's two calls, accepted**: a Placed item that fills the empty area stays attached to it when Frame changes later (falling back to the corner box when no area is left); the Frame pane draws no b-roll.

## Put to the founder

- **A new item's layout.** The designer recommends copying the layout of the item before it on the track. I recommend a slightly wider rule: copy the nearest item's layout (the one before it, else the one after it), Full when the take has none. Adding at the start of a take should not drop a split the user set up everywhere else.

## Engineering consequences

- **The layout is three cases in the data, two on screen**: Full, Placed filling the empty area (attached, recomputed from the frame), and Placed at a rectangle in the output frame (unit coordinates). The user sees Full and Placed; Fill the empty area moves an item to the attached case, and a drag or a pinch detaches it.
- **Frame's preview loses the b-roll layer** while the Frame pane is open; nothing else in Frame changes.
- **The empty-area geometry lives in the package** next to `FrameFit`: the usable bands, the tie rule, the snap, the minimum size, so the preview and the export share it as they share the frame's.

## The screens ([[spec]], `exports/`)

Accepted. The six screens and the board match the approved Edit page: the tokens, the component scale, the pane bar, the track's lanes, the outlined frame of a framed take. The Edit page's design file was checked byte for byte after the phase (sha256 unchanged), as were the other .pen files.

- **The designer's contrast fix is right and stays local**: a segmented control on a `camControl` face (the open item row) draws its unchosen label in `camText`, since `camText2` there is 4.37 : 1. The two built uses (Customize's Thickness, Cover's Shape) sit on the pane body, where `camText2` passes, so nothing built changes; the rule goes into the component as a parameter for the face it sits on.
- **The Frame line is shortened** to fit two lines on the XR, so a Placed row with no empty area fits the body without hiding Length: "To place it beside your video, make an empty area in Frame first." The Frame pane teaches the rest (its hint and its shapes).
- **Playhead at 0:22, the failure row without a face, the dashed Fill glyph**: accepted as drawn.
