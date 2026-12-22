Brief for the full-screen view's design phase (record 0070, after concept e, 2026-10-27, Gilfoyle): Sayfie's own full screen, drawn by the Edit page's stage, in place of Apple's system player.

## Where we are

The Edit page is designed and approved in `design/edit-page/` ([[ux]] 3.1 the playback row, its full-screen button at the right; [[spec]] "Playback row"). Today the button opens **Apple's system player** (`AVPlayerViewController`) over the page: it plays the kept range alone, so its scrubber runs over the trim only (REV-7), it opens at the page's time, carries playing on, and hands its time back on closing; the captions are an overlay in it (AS-3: captions "show on the Edit page's preview and in full screen as they will export").

What it does not show: **the frame** (Frame tool, record 0069) and **the b-roll** (record 0070). Full screen is where the take is checked at true scale before export, so it must show what the export draws: the take framed (black where the video does not cover the output frame), the b-roll item on at that time, the caption on top.

Apple's player cannot draw them: on iOS 27 it plays no video composition (an Apple bug report agrees), so the founder chose on 2026-10-27 **our own full-screen view, drawn by the same stage as the page's preview** (`FrameStage`: the take in its frame, the b-roll, the captions). Apple's controls go with it (the scrubber, ±10 s, speed, AirPlay, picture in picture); we design our own.

## What this phase decides and draws

1. **The layout in portrait**: the output frame at the largest size the screen allows (9:16, 1:1, 16:9, Original), centred on black; what happens to the safe areas, the status bar and the home indicator.
2. **The controls**: close, play and pause, the time ("0:18 / 1:10", the kept length), a scrubber over the kept range only (REV-7); whether anything else earns a place (±10 s, a restart at the end). Do they hide after a few seconds of playing and come back on a tap? Where do they sit so they never cover the caption more than they must?
3. **Landscape**: the iPhone app allows landscape; a 16:9 frame in portrait is small. Decide whether full screen follows the phone's rotation (the page itself stays portrait) and draw it.
4. **Opening and closing**: from the playback row's button and back, at the same time and playing state; Reduce Motion; a swipe down to close or not.
5. **States**: loading (first frame not decoded), playing, paused, at the kept end, a take with nothing applied (just the take), Free (the frame shows, b-roll and captions do not, as on the page: ux 9.4), VoiceOver (the controls reachable while hidden, the scrubber adjustable, the time read as on the page).

## Engineering constraints to design with

- The stage already draws the picture; full screen is a larger stage with its own controls, presented over the Edit page. No new renderer.
- Dark tokens of the Edit page (`camBg`, `camText`, `camText2`, `camControl`, `accent`), Jakarta, 44 pt targets, the XR (414 x 896 pt) the smallest screen.
- Nothing on the picture but the take, its frame, the b-roll and the captions while the controls are hidden; the controls may sit over the picture while shown (it is a player, not the page).
- No AirPlay, no speed, no picture in picture in this version; say so in the ux, with the reason.

## Deliverables

- `ux.md` here: decisions 1 to 5 with the reasoning, wireframes, edge cases, VoiceOver, copy. Short; reference the Edit page's sections instead of repeating them.
- Then the ui-designer: screens in a new `full-screen.pen` here (never edit `design/edit-page/edit-page.pen`, `design/b-roll/b-roll.pen` or any other existing .pen; read them only), exported to `exports/`, and `spec.md` for engineering.
