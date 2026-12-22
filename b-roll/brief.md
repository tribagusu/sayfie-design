Brief for the B-Roll slice's design phase (slice 14, 2026-10-26, Gilfoyle): the four details the Edit page design left to this slice, plus the pane states it listed but never drew.

## Where we are

The Edit page is designed and approved in `design/edit-page/` ([[ux]] sections 7.12, 8.6, 5.x for the track; [[spec]]; screen `exports/07-b-roll.png`). Everything there stands: the pane, the rows with Starts and Length, Add from Photos at the playhead, blocks moved and resized on the track, no overlap, the Free short pane, the component scale (decision 26), the dark tokens. Frame and Cover are built in the app; Frame leaves black where the video does not cover the output frame (9:16, 1:1, 16:9, Original; zoom Fit to 300 percent).

The founder's decisions (`eng/decisions.md`, 2026-10-16): 22, each b-roll item has a layout, **Full** (the whole output frame, cropped to fill, the default) or **Placed** (it fills the black area Frame leaves, a split of the take and the picture, then moves and pinches on the preview with Frame's gestures); 23, a Placed item is dragged and pinched freely inside the output frame, never leaving it, never smaller than a quarter of the frame's shorter side, snapping to fill the black area within 8 pt. Layer order: take, frame, b-roll, captions.

## What this phase decides and draws

1. **Where the Full / Placed choice sits in the pane**, per item, inside the selected item's open row (with Starts and Length) or elsewhere; its words.
2. **What Placed does when Frame leaves no black** (Original at Fit, or a shape the video fills): a fallback place, or the choice disabled with a pointer to Frame; its words.
3. **How a Placed item reads on the track**, so the lane tells Full from Placed at a glance (the block is 24 pt tall, a 20 pt thumbnail at its leading edge).
4. **A visible alternative to the preview gestures** for a Placed item (ux 8.6 point 17): at least "Fill the empty area", and whatever else makes placing possible without a drag or a pinch; VoiceOver's actions follow from it.
5. **The states 8.6 lists and nothing draws**: empty, copying ("Adding... 40%" in the new row, a hatched block, ✓ disabled), iCloud download, copy failed, no free space, no free stretch (Add disabled with its line). Pick the ones worth a screen; the rest as notes.

## Engineering constraints to design with

- The system photo picker needs no Photos permission: no primer, no "no access" state (eng/decisions.md said "the Photos primer"; ux 8.6 is right, the picker runs outside the app).
- A picked video is likely re-encoded on add (cut to the take's length, no sound, a size the export can use; Gilfoyle's recommendation, not yet agreed by the founder), so adding a video can take several seconds with a progress; a photo is near instant. Design the copying state for that.
- A b-roll video plays muted; the voice continues.
- The XR (414 x 896 pt) is the smallest screen; the pane body scrolls.

## Deliverables

- `ux.md` here: decisions 1 to 5 with the reasoning, wireframes, edge cases, VoiceOver, copy. Short; reference the Edit page's sections instead of repeating them.
- Then the ui-designer: screens in a new `b-roll.pen` here (never edit `design/edit-page/edit-page.pen` or any other existing .pen; read it only), exported to `exports/`.
