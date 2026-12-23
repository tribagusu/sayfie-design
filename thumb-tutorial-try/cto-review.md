CTO review of the #198 thumb tutorial design (2026-12-14, Gilfoyle): accepted for the build in the founder's absence, with the designer's seven recommendations taken as drawn.

# CTO review - thumb tutorial, try it on the real text

Related: [[spec]], `design/recording-tips/` [[spec]], records 0030 and 0118.

## Verdict

Accepted for the build on the founder's overnight go-ahead (2026-12-14, "ok setuju, lanjut"). The founder judges the design with the pull request in the morning; the build is a two-way door.

## What I checked

- **The founder's six rules** from the 2026-12-13 grill: coach mark over the real record screen, one drag that moves a line, "Nice." then gone, the text back to the start before Record, Skip always, VoiceOver keeps the card. All six are drawn.
- **Record is never covered:** the bubble grows upward from above the knob; the hand's lowest point stops at the band's top edge; Record is its own live opening (01, 04, 10).
- **The demonstration cannot finish the tutorial:** section 6 counts only lines made while the knob is held. This is the bug the build would most likely have shipped; the package rule gets a test for it.
- **Contrast:** every text pair passes AA with margin (8.54 and 5.88).
- **Sizes:** the SE at AX5 keeps the box's first line in sight (10b).

## Answers to the open questions

1. Record marks it seen: **yes**.
2. Record undimmed: **yes**.
3. Close stays inert: **yes**, Skip is always there.
4. The demonstration moves the real text: **yes**, but with record 0030's existing `nudge` path first; the per-frame smooth slide is built only if the one-step jump reads badly on the XR.
5. Literal opacities for the hand: **yes**, as `ThumbMarks` does.
6. No haptic with "Nice.": **yes**.
7. "Show tips again": stays open, outside this round.

## Weakest assumption

That one line of movement under a held thumb is enough for the user to have learned the knob. Cheapest test: watch one new user on the XR build without a word.
