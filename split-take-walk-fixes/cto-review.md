CTO review of the Split take walk fixes (round 10): accepted as drawn, built in sayfie-app on `split-take-round-10` (record 0055).

Reviewed 2026-10-14 by Gilfoyle, in the developer's absence (they agreed the three decisions in chat the same day and asked for my best recommendation on any choice left open).

## Accepted

- The saved panel: [Play N][Redo N] over [Finish with N sentences], the dots 18 pt above it on the XR and the iPhone 17e.
- Saffron `#F0B449` (`Color.recordAgain`, colour set `RecordAgain`), with `#FFC766` for Increase Contrast. It is the brand accent, and its lightness keeps it apart from red with red-green colour blindness.
- When it is saffron: Record again, and the Pause of a clip started over a recorded sentence. The as-built rule reads the shown sentence's state, which cannot change before the clip completes and the box moves in the same main-actor turn, so it needs no separate "retake" flag set at Record; `SplitTakeModelTests` pins it.
- The player without Record again, its left column kept empty so nothing moves.
- The VoiceOver hints for Record again and the retake's Pause.

## Answers to the open questions

1. Darkness 0% on a white wall (saffron 1.45:1): accepted. The caption and shadow carry it; the outline is the fallback if the walk finds it hard to see.
2. A saffron Pause with the same caption: enough, with the hint.
3. iPhone SE with the old words panel: out of this round. The box shrinks to what is left while the panel is up and grows back when Record hides it; limiting "You said" to two lines is noted for the pencil round, which reworks that panel anyway.
4. The Increase Contrast variant: accepted.

## Not in this round

- The pencil on the box in screens 01, 02 and 04 belongs to the next round (editing a sentence's words); it is not built here.
- The panel buttons are drawn neutral; the as-built bordered style with the accent tint stays.
