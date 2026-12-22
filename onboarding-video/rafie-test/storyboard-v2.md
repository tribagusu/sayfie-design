Storyboard v2 for the onboarding videos (pages 1 to 3) and the Distance card with Rafie: front busts with the phone held up from the frame's bottom edge, full-screen app beats for detail, the world map for Share. It replaces section 3 of [[spec]]; everything else in [[spec]] and [[ux]] stands unless a line below says otherwise.

> **Founder approved (2026-12-09):** the phone held by the thumb alone, taps shown as a touch ring, the airport background, and front busts with full-screen beats for the app's detail. Reference stills: `rafie-test/test-03-*.png`.

## What changed and why

- **Who:** Rafie (Fie) from rafienglish, 3D style, option A outfit without glasses, the v4 mouth, in front of the blurred airport plate. He replaces the flat 2D man of the 2026-12-08 revision (founder's call, round 2 of the Rafie test).
- **No over-the-shoulder and no side views.** The puppet is drawn from the front only. Every such beat is now a **bust** (Rafie from the front, the phone in his hand) or a **screen** beat (a 3:4 window of the real 414 pt screen, full frame).
- **No arm ever moves.** His arms stay in the rest pose; the hand holding the phone comes up from the frame's bottom edge and only the thumb shows, over the phone's right edge. The other fingers are behind the phone and never drawn; a soft contact shade along the phone's lower left edge says a hand is there. No sleeve is drawn. See `rafie-test/test-03-*.png`.
- **Allowed motion, and nothing else:** a small head turn, tilt or nod (about 0.1 rad at most), eyes (blink, glance; looking down is limited, below), mouth (closed smile, v4 lip sync), breathing, a camera push or pull (a scale on the whole frame), and the app screen inside the phone (its own state changes). A tap is shown as a small white **touch ring** on the screen (the iOS screen-recording convention), because the thumb never moves to the button. Spec below.
- **Taps and app detail move to screen beats,** which the founder approved in round 2. Making stays an in-hand shot throughout, as asked.

## Kinds of beat

- **bust:** the test 03 framing. Rafie's head in the upper left, the phone at his lower left (screen right), held by the thumb on its right edge. The phone and thumb end at frame x 872 of 1080, which is 20 pt clear of the Pause control's target on the XR (rule below).
- **screen:** a 3:4 window of a real screen at its built size, as in [[spec]] v1. The window is chosen so its **bottom-trailing corner holds no app control**, because the page's Pause control sits there (the first-pass review finding).
- **map:** the dark world map of [[spec]] section 3, unchanged except that the cards show Rafie.

## The page's Pause control and the clearance rule

- **Where it stays:** the Pause control does not move. It keeps the place of [[spec]] section 5: a 44 x 44 pt target, 8 pt in from the video's bottom-trailing corner, with a 36 pt disc (black 55%) and the `pause.fill` glyph. On the XR's 374 x 499 pt video that target covers frame px x 930 to 1080 and y 1290 to 1440 of the 1080 x 1440 frame (1 pt = 2.888 frame px). Moving it to the leading corner was considered and rejected: the trailing corner is where iOS puts a video's own controls, and the leading corner would sit on Rafie's backpack strap and shoulder.
- **What moved instead:** the phone (its centre from frame x 742 to 662) and the thumb (leaned 14 degrees instead of 16), so nothing of the hand or the phone enters the target's column.
- **The rule, for every bust and every frame of a push:** nothing of the phone or the thumb within 12 pt (35 frame px) left of the Pause target, that is right of frame x 895 in the frame's lower 150 px. `src/build3.sh` measures this from the rendered layers and fails the build below 12 pt; test 03 has 20 pt on all three pages.
- **A camera push** (Making beats 2 to 4, scale 1.0 to 1.3) grows the phone outward from the push's anchor, so the anchor decides whether the rule holds. Anchor it at frame x 860 (just inside the phone's right edge), at the height of the phone's screen centre: the phone then grows left and up, and its right edge stays at about x 875. Around the frame centre it would reach about x 970, around the phone's centre about x 935, both inside the Pause column. Each push is checked at its last frame.
- **Screen beats:** unchanged, the window is chosen so its bottom-trailing 150 x 150 frame px hold no app control.

## The touch ring

A small ring that marks where a tap lands, like iOS's screen-recording touches. It is drawn on the phone's screen layer, so it scales and turns with the screen (it is never a page overlay).

- **Size:** 40 pt outer diameter in the app screen's own points, centred on the control. On a bust that is about 9 pt on the page (the screen is about 90 pt wide), on a screen beat about 40 to 50 pt.
- **Look:** a 2.5 pt white stroke at 80% over a white fill at 20%, with a 4 pt blur shadow of black 25% so it shows on the white Share pill and the light preview alike.
- **Timing, 0.52 s in all:** in over 0.12 s (scale 0.85 to 1.0, opacity 0 to 1, ease-out `cubic-bezier(0.2, 0, 0, 1)`); hold 0.15 s; out over 0.25 s (scale 1.0 to 1.1, opacity 1 to 0, ease-in `cubic-bezier(0.4, 0, 1, 1)`).
- **The app reacts at the start of the hold,** 0.12 s after the ring appears (the record button turns to the stop square, the Share pill greys), so cause reads before effect.
- **Reduce Motion:** opacity only, no scale. The page shows its poster anyway when Reduce Motion is on ([[spec]] section 5), so this only matters in the frames of the poster's own beat.
- **One tap at a time,** at least 0.3 s between rings.

## Making (page 1, 7 s, 3:4, in hand throughout)

| Beat | Time | Kind | What is seen | What moves | Art |
|---|---|---|---|---|---|
| 1 (poster) | 0.0-1.5 s | bust | Rafie smiles at us; Record, ready, on his phone: the script box under the camera, the red button, his own face in the preview. | Breath; one blink at 0.9 s. | **Exists:** `test-03-show-phone.png` |
| 2 | 1.5-2.0 s | bust | Recording starts. | Screen only: a touch ring on the red button (0.52 s, spec above), the button turns into the stop square, the timer pill appears at 0:00, the box's edge fades. The camera starts a slow push toward the phone (1.0 to 1.3 over beats 2 to 4, ease-in-out). | **New:** the Record screen's recording state is in `mockup/app.mjs`; the touch ring is new (spec above). |
| 3 | 2.0-4.5 s | bust | He talks; the script scrolls up under the camera; his face in the preview talks with him. | Mouth: v4 lip sync on both his face and the preview face; eyes on us; timer 0:01 to 0:03; script scrolls at a steady speed. | **New:** about 75 talking frames of the preview (the same puppet, `shot=preview&mouth=talk` per frame). |
| 4 | 4.5-5.8 s | bust | He pauses, glances to the side and smiles. The script holds still (Pause on silence, no marker). | Mouth closes to the smile; eyes slide away (gazeX 0.6) and back; the timer keeps counting; the script stops. | Exists (rig and screen); timing only. |
| 5 | 5.8-7.0 s | bust | He goes on: "I feel a little nervous, and that is okay." Hard cut to beat 1 (the push resets). | Mouth talks; the script moves one sentence on. | Exists. |

- **Legibility:** at the end of the push the phone's screen is about 115 pt wide on the XR page (90 pt in the still) and the script about 9 pt (6.7 pt in the still). It reads as "a script under the camera", not as words. If the words must be read, beat 3 needs a screen beat instead, which breaks "in hand throughout" (open question 1).
- **The selfie preview is a convention:** the phone faces us, yet its preview shows him. We kept test 01's choice because it explains the app in one look.

## Practise (page 2, 7.5 s, 3:4)

| Beat | Time | Kind | What is seen | What moves | Art |
|---|---|---|---|---|---|
| 1 (poster) | 0.0-2.5 s | bust | Rafie listens to his own phone: Listen plays the sample, "I feel a little nervous, and that is okay." current, the spoken word in saffron. His eyes are on the phone. | Screen: the saffron word cuts from word to word (as built, no slide). A small nod at 1.6 s; one blink. | **Exists:** `test-03-practise.png` |
| 2 | 2.5-4.0 s | bust | He says the sentence back to us. | Screen: Listen pauses (the pause glyph turns to play). Eyes come up from the phone to us (0.2 s); mouth talks; a small head bob. | Exists (rig); the paused Listen state is one flag in `mockup/app.mjs`. |
| 3 | 4.0-6.0 s | screen | Split take records sentence 3: red timer, the line in the box under the camera, his face in the preview talking. | Timer 0:01 to 0:03; preview mouth talks. | **New:** the Split take screen exists in `mockup/app.mjs` (`splitTake`); the preview needs the talking frames of Making beat 3; the window must keep the app's Pause out of the bottom-trailing corner. |
| 4 | 6.0-7.5 s | screen | Saved: sentence 3 turns green in the row, three done, sentence 4 comes up. Hard cut to beat 1. | Dot 3 turns green and dot 4 widens (0.2 s); the new sentence fades in; the saved panel rises. | Exists in `mockup/app.mjs` (`splitTake` saved state). |

- **Looking down is limited:** the rig's eye warp breaks the lids past about half an iris radius down, so beat 1 looks down and to the side with the head pitched down a little. It reads as "looking at the phone" at page size; a straight-down read is not possible.

## Share (page 3, 10 s, 3:4)

Kept from the founder's direction: captions, then music, a tap on **Share**, then the zoom out to the world map where his video pops up in other countries ("Say what you wanna say. To the world.").

| Beat | Time | Kind | What is seen | What moves | Art |
|---|---|---|---|---|---|
| 1 (poster) | 0.0-1.5 s | bust | Rafie smiles at us; the Edit page of his take on his phone, no captions yet, the Music lane empty ("+ Music"), "Share" at the top right. | Breath; one blink. | **New:** one render of `test-03-share` with captions off and the Music lane empty (two flags). |
| 2 | 1.5-3.0 s | screen | Captions: a touch ring on the Captions tile; "I feel a little nervous" appears on his video, the caption blocks fill their lane. | The caption fades in (0.4 s); the lit word steps; blocks fill left to right. | Exists in `mockup/app.mjs` (`edit`, with this copy's `pic` option for Rafie's picture). |
| 3 | 3.0-4.3 s | screen | Music: a touch ring on the Music tile; a track drops into the Music lane. | The Music block grows from the lane's left edge (0.6 s); its waveform bars rise. | Exists (`edit` with `lanes`, `music`, `musicW`). |
| 4 | 4.3-5.0 s | screen | A touch ring on **Share** at the top right; the pill greys while pressed. No sheet. | The pill greys to `#C9C9C9` for 0.15 s. | Exists (`exportPressed`, `topLabel: 'Share'`). |
| 5 | 5.0-6.2 s | pull back | The screen shrinks into the phone in his hand (the bust, finished edit: captions and music in place), and the whole bust keeps shrinking into one saffron spot that becomes his pin; the map comes up around it. | One continuous camera pull (1.2 s, ease in-out): full screen to the phone's screen rect in the bust (0.5 s), then the bust from 1 to 0.05 around the phone inside a 2 pt saffron frame (0.7 s); the map dots fade in. | **Exists:** `test-03-share.png` is the bust it passes through; the map is `world()` in `mockup/frames.mjs`. |
| 6 | 6.2-8.7 s | map | From his pin his video pops up as a small portrait card on five other continents. | Every 0.5 s a dashed saffron arc draws out (0.3 s) and a card pops on its end (0 to 1.1 to 1, 0.25 s). | **New:** the card's face is Rafie (one small render of the preview), not the flat man. |
| 7 | 8.7-10.0 s | map | All five cards stand. Hold, then hard cut to beat 1. | The lit word on each card steps; his pin pulses once (1 to 1.4 and back, 0.6 s). | Exists. |

- **Why the poster is the bare Edit page:** the loop starts on the poster, so it has to be the first frame. With captions and music already on, beats 2 and 3 would show the work going backwards. The finished edit shows in beat 5 instead, as the pull back passes through his hand.

## Distance (Recording tips card, step 1, 6 s, 4:3)

Without a side view his arm can never be seen straightening. So the video shows **what his phone sees** (a front view), and the camera pull is the arm going out. The card's title, "Hold your phone with your arm straight", says the rest.

| Beat | Time | Kind | What is seen | What moves | Art |
|---|---|---|---|---|---|
| Poster | - | still | Split down the middle with a 2 pt black line: too close (his face filling the frame, cut at forehead and chin, a white cross) beside the right distance (head and shoulders, a saffron check). | - | **New:** both halves from the two framings below. |
| 1 | 0.0-1.5 s | bust, close | Too close: his face fills the frame; eyes drop to read. A white cross in a circle, top-leading. | Eyes drop and the head pitches down a little (0.2 s), twice; breath. | **New:** the close framing (puppet scale about 2x the bust's; see the limits below). |
| 2 | 1.5-2.7 s | pull back | The phone moves away: the frame pulls back from the close framing to head and shoulders. The cross becomes a saffron check at the end. | Camera pull, 1.0 s ease-out; the mark swaps (0.15 s pop under 1.1). | New (camera preset); the marks exist in `mockup/frames.mjs`. |
| 3 | 2.7-6.0 s | bust, 4:3 | The right distance: eyes on the lens, talking naturally; the check stays. A 0.2 s dip to black at the end. | Mouth talks (v4 lip sync); one blink. | **New:** a 4:3 framing of the bust (the same puppet and plate). |

- **The close framing is soft:** his face fills the 4:3 frame only at about 3x the source art, so it looks soft at full size. In the card it is 305 x 229 pt, where that softness is mostly hidden. It needs checking on the XR before we build it.

## Art to make, in order

1. The talking preview frames (Making 3, Practise 3, and the card faces). One puppet render per frame.
2. The bare Edit variant of `test-03-share` (Share poster).
3. The Distance framings: close and 4:3 bust, plus the split poster.
4. The touch ring, to the spec in its own section (one SVG plus its timing).
5. Then the timed assembly, frame by frame, with the existing headless Chrome renderer.

## Open questions

1. **Making's legibility:** keep page 1 in hand throughout (the script reads as shapes, about 9 pt), or allow one 1.5 s screen beat for the words?
2. **Distance as the phone's view:** does the pull back explain "arm straight" clearly enough without the arm?
3. **Share poster:** the bare Edit bust (my choice, because the loop starts on it), or the finished edit (`test-03-share.png`) with the loop starting on it too?
