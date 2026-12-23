Split take review design: the CTO's review and answers to the designer's open questions (Gilfoyle, 2026-10-14).

# Split take review: CTO review

Related: [[spec]] (this folder), [[split-take spec]] (`design/split-take/spec.md`), `~/biz/sayfie/eng/decisions.md` (2026-10-14, reviewing sentences in the camera).

Reviewed `exports/00` to `10` and `spec.md` against the decisions of 2026-10-14 and the built
cameras. Verdict: accepted as the basis for Split take round 9, with the answers below as my
recommendations. The developer decides; nothing is built before their review.

## What is right

- The knob moves up by exactly what the 64 pt rule needs and no more, with the reach reasoning
  written down and a check for the walk. One reserved slot above the controls, so nothing
  jumps when the knob comes and goes.
- Play sits beside the action it informs (Redo, Keep it), and Finish gets its own row instead
  of three cramped buttons.
- The player's big centre button is Play/Pause, not Record again: after Pause the centre button
  usually says Resume, and a reflex tap there must never replace a good sentence.
- Replay at the end instead of looping or closing: the reader decides.

## Answers to the open questions (recommendations)

1. **Full take's Record moves up 22 pt into the shared slot.** Record, Flip and the knob in the
   same places on both cameras is worth more than leaving Full take untouched.
2. **The player plays the sentence's range from the join as it would be now** (record 0049's
   `joinRanges`): the first recorded sentence keeps its start and the last its end, so "As it
   will be in your video" stays true.
3. **Yes, a third tip in "How Split take works"** about the knob while recording.
4. **Keep "As it will be in your video":** it explains why the silence at the edges is gone.
5. **The progress bar is not draggable** in this round; sentences are a few seconds and Replay
   covers it.
6. **Close at the bottom right plus swipe down is enough;** the camera's own X is hidden while
   the player is up, and the thumb is already at the bottom.
7. **The ringer switch not silencing playback is accepted:** it is the camera's audio session,
   the same as Listen in the camera today.
8. **158 pt for the saved panel is fine:** the 136 pt of knob and gap it replaces are gone from
   that state, so the screen is calmer overall.

## Build issues the designer found (fixed in round 9)

- Flip and Listen sit about 12 pt below the main button's centre in `SplitTakeControls`: align
  them to the button, not to the button plus its caption.
- At accessibility sizes the pager label does not fit between its arrows, and the Listen label
  has no size cap: cap Listen's label and let the pager label wrap or shrink.
- Close while recording: Full take shows it disabled, Split take hides it. Left as built; the
  Split take spec's "as in Full take" was loose wording, not a requirement.
