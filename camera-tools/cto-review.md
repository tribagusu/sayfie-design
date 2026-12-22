CTO review of the camera tools design (2026-11-10): accepted as drawn, waiting for the founder's approval before Step 1 and the build.

# Camera tools - CTO review

Reviewed 2026-11-10 by Gilfoyle against the founder's six decisions (`~/biz/sayfie/eng/decisions.md`, "the camera tools back above Record"), [[ux]] and [[spec]]. Overviews for the founder: `overview-portrait.png` (screens 01, 03, 06, 08, 11, 12, 13, 14), `overview-more.png` (09, 10, 15, 18), `overview-landscape.png` (16, 17).

## Accepted

- The row inside the 64 pt gap the knob already keeps above Record: Full take loses no room, Record never moves.
- One 76 pt card for every tool, in the knob's place on Full take and the panel's place on Split take, never stacked.
- Resize as a mode with the outline and three handles; the always-shown corner handle goes.
- The row, the band, the gear and the microphone button fading in place while recording, so nothing moves at Record.
- The slim panel buttons (36 pt drawn, 44 pt to the touch, as wide as their words) in the camera palette; the production screenshot's panel drops from 140 to 60 pt.
- The microphone button opening the native pull-down menu of microphones only.
- Landscape as the prototype: the tool column inside the record column on the far side.
- The departures: `Theme.radius` 8 (record 0063), the slim labels in `.rowBold`, the existing `ProTag`, "How Split take works" on a `camBg` 90% face, Tight cuts last in Split take's sheet, the menu's leading checkmark, the 86 pt Listen capsule in landscape.

## Answers to the designer's questions

1. **A fade at the box's bottom edge instead of the hard cut:** not in this round. It changes how the teleprompter text looks (TEL-5, TEL-6), which the founder did not ask for; it is noted as a follow-up for the founder to judge on its own.
2. **`.tint(Theme.accent)` on the gear sheet:** yes. Its toggles show system blue on the XR today, against record 0063; this round fixes it.
3. **Split take's gear sheet scrolling at the medium detent:** yes.
4. **The knob touching the band at y 678:** yes, as drawn.

## What the build supersedes

Record 0025's decision 1 (the tools in the gear sheet, Resize as the corner handle) and record 0024's one sheet behind two buttons; SAYFIE.md TEL-1, SET-1 and REC-8 ("live before Record"). A new record carries them, written after the founder approves this design and agrees the Step 1.

## Revision 2 (the founder's review, 2026-11-10)

The founder asked for four changes to the bottom, all drawn and accepted: the band and Record moved down so the knob clears the band by 12 pt (the knob unchanged at 574 to 678 on the XR; the band from 690; the row 698 to 754); 12 pt between the row and Record (766 to 838); Record as the prototype's (72 pt, a 3 pt white ring, a 6 pt gap, a 54 pt disc, saffron for Record again, a white square or bars on the disc while recording); Flip and Listen at 44 pt, 32 pt from Record on each side, Listen icon only with its VoiceOver label "Listen", Flip alone on Full take. The box keeps three lines in every state; the SE's old-words panel scrolls 39 pt. Answer 4 above (the knob touching the band) is reversed by the founder.

## Revision 3 (the founder's review, 2026-11-10)

Drawn and accepted: Resize leaves the row, since the reader drags the box's corner handle directly; the box keeps today's outline and corner handle while ready (06 is now `06-box-resized-with-handle`). **More** (`circle.grid.2x3.fill`, six dots) is the last tile and opens the camera settings; the gear at the top right goes and the microphone takes its corner. The row: Size, Speed, Darkness, More (Dual before More from slice 11) on Full take, Size, Speed, Darkness, More on Split take. Record: 72 pt, no white, a 2 pt dark ring (#434343), a 3 pt gap, a 62 pt disc; while recording a `camBg` 60% circle with the same ring and a 28 pt red rounded square (radius 6), Split take's Pause with white bars. The designer took 60% over the founder's 40 to 50% for the square's contrast over a bright wall (3.12:1 against 2.78:1); accepted.

**One override of `spec.md` (its revision 3 trade-off and question 4):** the Pause of a clip that replaces a recorded sentence keeps **saffron bars** (6.29:1 at the default Darkness), so record 0055's cue stays during the clip as well as on Record again. The founder did not ask to drop it. The build follows this line, not the spec's "bars always white".

## Revision 4 (the founder's review, 2026-11-10)

Drawn and accepted: no Reset on the Size, Speed and Darkness cards (the slider's rail grows from 238 to 310 pt on the XR; the default stays findable by its 2 x 12 tick, the light haptic and VoiceOver's ", the default"); More as `circle.grid.3x2.fill`, the dots lying across; Flip as `arrow.triangle.2.circlepath`, two curved arrows only; "Mirror output" in the camera settings. Answer 7 of the UX review (Reset on all four) is reversed by the founder. The founder also confirmed 4K stays in release 3 (REC-2).

## Approved (the founder, 2026-11-10)

The founder approved the design after revision 4. The build follows `spec.md` with revisions 2 to 4 and the one override above (a replacing clip's Pause keeps saffron bars). Next: the Step 1 of each concept, a record superseding record 0025's decision 1 and record 0024's one sheet behind two buttons, SAYFIE.md TEL-1, SET-1 and REC-8, then the build on a branch stacked on `pace-global`.
