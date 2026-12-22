Build spec for the four onboarding and tips videos (Making, Practise, Share, Distance) and the screens that hold them: storyboards, character, layout, Pause control, states and contrast. See [[ux]] for the flow and rules.

> **Direction change, the founder's call on 2026-12-08:** the videos are **animation, not filmed and not photos**. Every person shot uses **one flat 2D illustrated Sayfie character** (a generic young adult, casual, no real or famous likeness, not Rafie), the same in all four videos. Screen beats are clean, simplified illustrations of the real UI with the sample's real words, and the face in the Record preview is the same character. Motion stays simple enough to build in code or a small vector animation. The generated photos from `design/ui-mockup-prototype` are dropped entirely.

> **Revision, the founder's calls later on 2026-12-08:**
> 1. **The character is a man** (short dark hair, squarer jaw, heavier brows, broader shoulders), still flat, still one character in every video and on every page, not Rafie.
> 2. **No app UI at real screen size in Practise or Share.** Every app beat there is an *in hand* shot: over his left shoulder, the screen drawn at 0.35 of its size inside the phone he holds. This also fixes the review finding that a full-size Listen screen looked tappable and put a second pause icon next to the video's own Pause. Making keeps its full-frame Record beats as asked ("change only the character"); see open question 1.
> 3. **Share has a new flow and runs 10 s:** captions, then music on the Edit page, a tap on the top-right button drawn as "Share", then the shot zooms out into a dark world map where his video pops up on five continents.

Mockups are HTML/CSS rendered to PNG with headless Chrome at 2x (pen.dev is not used for this topic). Sources are in `mockup/`, exports in `exports/`.

## 1. Files

| File | What it is |
|---|---|
| `exports/00-index.png` | Every export on one board |
| `exports/01-board-making.png` | Storyboard, Making (page 1), 4 beats, 3:4 |
| `exports/02-board-practise.png` | Storyboard, Practise (page 2), 4 beats, 3:4 |
| `exports/03-board-share.png` | Storyboard, Share (page 3), 6 beats over 10 s (3 in hand, 3 on the map), 3:4 |
| `exports/04-board-distance.png` | Storyboard, Distance (tips card), 4 beats plus the authored poster still, 4:3 |
| `exports/05a-page-1-making-xr.png` | Onboarding page 1 on the XR (414 x 896), poster frame, Next |
| `exports/05b-page-2-practise-xr.png` | Page 2 on the XR, with the smaller second line |
| `exports/05c-page-3-share-xr.png` | Page 3 on the XR: the tagline on two lines, the smaller second line, Try the sample script |
| `exports/06-page-2-practise-se.png` | Page 2 on the SE (375 x 667) |
| `exports/06b-page-3-share-se.png` | Page 3 on the SE: proves the tagline and its second line fit |
| `exports/07-page-2-practise-ax5-xr.png` | Page 2 on the XR at AX5 |
| `exports/08a-distance-card-393.png` | The Distance card (393 x 852) with its 4:3 video playing (beat 3) |
| `exports/08b-distance-card-reduce-motion-393.png` | The Distance card under Reduce Motion: the poster still with Play |
| `exports/09-page-1-reduce-motion-xr.png` | Page 1 under Reduce Motion: the poster with Play |
| `exports/10-character-sheet.png` | The character: front expressions, side arm keyframes, the in-hand shot, colours |
| `mockup/build.mjs` | `node build.mjs [id-prefix ...]` rebuilds the PNGs |
| `mockup/character.mjs` | The character and his room as SVG shapes (the source to animate from) |
| `mockup/app.mjs` | The simplified screens: Record, Split take, Listen (full screen for the phone), Edit with the Captions and Music lanes and the "Share" label (the Export sheet and photo viewer are no longer used) |
| `mockup/frames.mjs` | Every beat: time, kind, words, what moves, and its drawing; `inHand()` (the over-the-shoulder phone) and `world()` (the map, pins, arcs, cards) |
| `mockup/contrast.py` | The WCAG contrast check (section 8) |

## 2. The character

- **Who:** one generic young man, casual teal top, short dark hair with a small quiff, warm medium skin, squarer jaw and heavier brows than the first pass. Drawn flat, no outlines, one shade per surface. Not Rafie, not anyone real.
- **His room:** the same warm dark room in every shot: a wall gradient `#3A3024` to `#1E1912`, a saffron lamp glow (accent `#F0B449` at 22%) top-trailing, a small shelf of books and one plant. Saffron appears only as lamp light and as the app's own UI.
- **Palette (inside the videos only; the app's tokens are untouched):** skin `#C68A62`, skin shade `#A96F4E`, hair `#221A16`, top `#3F6970`, top shade `#33585E`, mouth `#6B2E25`, cheek `#E39A7E` (22% on the face), plant `#4F6B48`, phone `#121212`, phone frame in hand `#0B0B0B` with a 1.5 pt `#3A3A3A` edge.
- **Rig (what animates):**
  - **Mouth:** five shapes swapped, never morphed: smile, talk (open), grin, read (small), neutral. Talking is talk and neutral alternating at about 6 per second.
  - **Eyes:** three states: lens, away, down (pupils low under a lowered lid). Blink: lids close for 0.1 s every 3 s or so.
  - **Arm (side view):** two joints (shoulder, elbow) plus the hand; the phone rides the hand. Keyframes bent, in between, straight, in `character.mjs` `ARM`.
  - **Head:** a nod is a 3 pt move down and back over 0.3 s; a breathing sway is 1 pt over 3 s.
  - **In hand:** only the phone's screen, his thumb (on the holding hand) and a fingertip of the other hand move. His head stays still; a 2 pt tilt toward the phone is the most it does.
- **Three views:** front (what the camera sees: Record, Split take, the Edit preview, the map cards, Distance front); side, facing right (Distance, Making beat 4, Practise beat 2); in hand, over his left shoulder (Practise 1, 3, 4; Share 1 to 3).

### The in-hand shot (`frames.mjs` `inHand()`)

- **Frame (300 x 400 design units, the page video's 3:4):** the phone is 156 wide at x 120, y 30, a near-black body with 20 radius; the app's 414 x 896 screen is scaled to 146 wide (0.353) inside it, with 15 radius. On the XR page that makes the app screen about 182 pt wide, under half its real size, so no control reads as tappable.
- **Him:** the back of his head, ear and the edge of his cheek on the left third, his shoulder in the teal top at the bottom left. The holding hand comes in at the bottom right; its thumb rests on the phone's edge or dips onto a tile.
- **A tap from the other hand** (Share beat 3) is a fingertip coming in from the top right.
- **The page's Pause control** sits over his hand at the bottom-trailing corner, so it never lands on the phone's screen and never sits next to an app pause glyph.

## 3. Beats and what moves

Every video is silent, loops with a hard cut (Distance: a 0.2 s dip to black) and is drawn at its frame shape: 3:4 portrait for the pages (720 x 960 file), 4:3 landscape for Distance (960 x 720 file). Screen beats are 3:4 windows cropped from the real 414 pt screen, so every element keeps its built size and place.

### Making (Onboarding page 1, 7 s, 3:4)

| Beat | Time | Kind | What it shows | What moves |
|---|---|---|---|---|
| 1 (poster) | 0.0-2.5 s | screen | Recording, 0:03. His face in the preview, the script right under the camera, scrolling up as he talks. | Script text scrolls up at a steady speed; timer counts; mouth opens and closes. |
| 2 | 2.5-4.0 s | screen | He stops, glances away, smiles. The script holds still: Pause on silence, no marker (the built screen shows none). | Script stops; eyes slide to the side; mouth to a smile; timer keeps counting. |
| 3 | 4.0-5.5 s | screen | He goes on: "I feel a little nervous, and that is okay." The script moves again. | Eyes back to the lens; script scrolls one sentence on; mouth talks. |
| 4 | 5.5-7.0 s | person | From the side, a little in front: arm straight, phone up. He taps Stop and grins at the phone. Hard cut to beat 1. | Thumb dips onto the phone once; mouth opens to a grin; a small head nod. |

### Practise (Onboarding page 2, 7.5 s, 3:4)

| Beat | Time | Kind | What it shows | What moves |
|---|---|---|---|---|
| 1 (poster) | 0.0-2.5 s | in hand | Over his shoulder: Listen plays the sample on the phone in his hand; "I feel a little nervous, and that is okay." is current, the spoken word on saffron. | The saffron word face cuts from word to word inside the phone (as built, no slide); his head tips a little toward the phone. |
| 2 | 2.5-4.0 s | person | From the side: he lowers the phone a little and says the sentence back to himself. Alone in his room. | Mouth talks; a small head bob; the phone edge glows steadily. |
| 3 | 4.0-6.0 s | in hand | Over his shoulder: he records sentence 3 in Split take on the same phone, red timer running, the line in the box under the camera. | Timer counts 0:01 to 0:03; his mouth talks in the phone's preview; cut to beat 4. |
| 4 | 6.0-7.5 s | in hand | Saved: sentence 3 turns green in the row, three done, sentence 4 comes up. Hard cut to beat 1. | Dot 3 turns green and dot 4 widens (0.2 s); the new sentence fades in; the saved panel rises. |

The Listen screen inside the phone is the full built page (nav, seven sentences, the dock with its pause and speed chips), because at 0.35 scale it reads as "the app" and not as a control.

### Share (Onboarding page 3, 10 s, 3:4)

| Beat | Time | Kind | What it shows | What moves |
|---|---|---|---|---|
| 1 (poster) | 0.0-2.0 s | in hand | The Edit page on his phone: Captions lit, "I feel a little nervous" on his video with the spoken word in saffron, caption blocks in their lane; the Music lane still empty ("+ Music"). | The caption fades in on the preview and the caption blocks fill their lane (0.4 s); the lit word steps. |
| 2 | 2.0-3.5 s | in hand | He taps Music: a track drops into the Music lane under the captions. | His thumb dips on the Music tile; the Music block grows from the lane's left edge to the clip's end (0.6 s); its waveform bars rise. |
| 3 | 3.5-4.5 s | in hand | He taps the top-right button, drawn as **"Share"** in this video only (the built button says Export). No sheet. | A fingertip comes in from the top right and dips on Share; the pill greys (`#C9C9C9`) while pressed (0.15 s). |
| 4 | 4.5-6.0 s | map | The camera pulls back: the whole shot of him and his phone shrinks into one saffron spot, and the dark world map comes up around it. | The shot scales from 1 to 0.05 around his phone (1.2 s, ease in-out) inside a 2 pt saffron frame that becomes his pin; the map dots fade in 0 to 100%. |
| 5 | 6.0-8.0 s | map | From his pin, his video pops up as a small portrait card in one place after another, each on a different continent. | Every 0.5 s a dashed saffron arc draws out from his pin (0.3 s) and a card pops on its end (scale 0 to 1.1 to 1, 0.25 s); five cards. |
| 6 | 8.0-10.0 s | map | All five cards stand: his one video, seen across the world. Hold, then hard cut to beat 1. | Nothing new pops; the lit word on each card keeps stepping (a 2 pt saffron bar); his pin pulses once (scale 1 to 1.4 and back, 0.6 s). |

**Why 10 s, not 7.5 s:** two edits (captions, music) need about 1.5 s each to read at 0.35 scale, the tap needs 1 s, the zoom 1.5 s, five pops at 0.5 s take 2.5 s and the end needs a hold of about 1.5 s so the last card is seen. Below 9 s the pops blur together or the edits get cut. With ux.md's 20 s loop cap it plays twice, then rests on the poster.

**The Music lane** (Share beats 1 to 3; the edit-layout design left the lane's content open): the lane sits at y 724 under the Captions lane (moved up from 735 to 688 to make room), 36 tall like every lane. Empty: a 1 pt dashed white 16% bar with "+ Music" in white 45%. Filled: a 30 tall block in the lane-block style (white 18%, radius 4), `music.note` (13 pt, medium) at the leading edge, then 58 waveform bars in white 45%. The Music tile is appended at the end of the tool strip (56 wide, `music.note` 25 pt), lit saffron while its tool is on, like Captions.

**The map** (`frames.mjs` `world()`):

- **Look:** black with a `camBg` radial glow at the centre; land is a grid of 1.05 radius dots every 3.3 units in white 24%, from coarse continent outlines. No names, no borders, no labels, no logos, no server, no cloud.
- **His pin:** a saffron disc (4.2) with an ink centre (1.6) inside a saffron 18% halo, placed on Southeast Asia (the same spot every time; any spot works, it only has to be where the zoom ends).
- **Five places, one per continent other than his:** North America, Europe, South America, Africa, Australia, in that pop order (far, near, far, near, far, so each pop reads as a new place).
- **Arcs:** a quadratic curve from his pin, 1 pt saffron at 50%, dashed 2.5 / 2.5, bowing upward.
- **Cards:** a 24 x 42 portrait (9:16) on a small saffron pointer, 1.6 pt saffron border, radius 3; inside, the room and his front face, mouth talking or smiling, and a caption bar with one saffron word.
- **Privacy reading:** everything starts at his pin and his phone, his tap is the only cause, and nothing passes through a middle point. That reads as him sending his own video, not Sayfie uploading it. The cards are his video, not a feed: no counts, no hearts, no faces of other people.

### Distance (Recording tips card, step 1, 6 s, 4:3)

The poster is not a frame: it is the authored still, close (cross) beside straight (check), split down the middle with a 2 pt black line. It shows before play and under Reduce Motion.

| Beat | Time | Kind | What it shows | What moves |
|---|---|---|---|---|
| 1 | 0.0-1.5 s | person | Side view: the phone close to his face, elbow bent. A white cross in a circle, top-leading. | Nothing but a small breathing sway; the cross is still. |
| 2 | 1.5-2.5 s | person | Front, what the camera sees: his face fills the frame, his eyes drop down to read. He looks like he is reading. | Eyes drop and lids lower (0.2 s), twice; mouth moves a little. |
| 3 | 2.5-4.0 s | person | Side view: his arm goes out straight and the phone moves away. The cross becomes a saffron check when the arm is straight. | Arm rotates out from bent to straight (elbow and wrist joints, 1 s ease-out); the mark swaps at the end (0.15 s scale pop under 1.1). |
| 4 | 4.0-6.0 s | person | Front: farther away now, eyes near the lens, talking naturally. The check stays. Dip to black, cut to beat 1. | Mouth talks; eyes stay on the lens; 0.2 s dip to black at the end (the arm never comes back on screen). |

**Nothing lights words while recording.** The Record and Split take beats show the teleprompter in plain white, as built; Pause on silence shows no marker because the built screen has none.

## 4. Onboarding page layout

| | XR 414 x 896 | SE 375 x 667 | XR at AX5 |
|---|---|---|---|
| Video | 374 x 499 at x 20, y 64 | 295 x 394 at x 40, y 40 (centred) | 150 x 200 at x 132, y 64 (centred) |
| The line | 24 below the video, `title` (Bricolage 600, 28), white, up to 2 lines | same | `title` at AX5 (58), wraps freely |
| Second line (pages 2 and 3) | 8 below the line, `body` (Jakarta 17), white 79% | same | `body` at AX5 (53) |
| Page 3 tagline | breaks after "say." on the XR and wider (2 lines) | wraps naturally: "Say what you wanna / say. To the world." (2 lines, 06b) | wraps freely |
| Bar | top 774: dots 24, gap 4, Next 52 tall (802-854), 8 above the home area | top 571: Next 52, 16 above the bottom edge | top 753: Next grows to 73 for the AX5 label |
| Button | Next on pages 1-2, Try the sample script on page 3; ink on saffron, radius 8 | same | same |

- **Video height** = the smaller of column width x 4/3 and the space left after the line and the bar; width follows at 3:4 and the video centres in the column.
- **Every page reserves page 2's words** (the longest: two title lines plus the second line), so the video has one size and one place on all three pages and only the picture changes on Next.
- **AX sizes:** the video stops shrinking at 200 tall; the words then scroll under the pinned bar (a 0.5 pt `line` hairline appears over the bar while content runs under it). On the XR at AX5 page 2 still fits without scrolling.
- **Video frame:** radius 8, `camBg` behind it while the poster loads, and a 1 pt inner hairline in white 16% so a screen beat (black UI on a black page) still reads as a video and not as the page itself.

## 5. The Pause control

- **Target:** 44 x 44, 8 pt in from the video's bottom-trailing corner. A tap anywhere on the video does the same.
- **Look:** a 36 pt disc inside the target, black 55% with a 1 pt inner ring in white 22%; glyph `pause.fill` or `play.fill` (bold, 14 pt, white; Play nudged 2 pt right to look centred).
- **When the video is narrower than 240 pt** (AX sizes): the control moves outside the video, 8 pt after its trailing edge, bottom-aligned, so it never covers most of a small picture (07).
- **VoiceOver:** "Pause video" / "Play video", a button, after the video element and before the page indicator.
- **In-hand beats keep that corner on his hand,** so the control never covers the phone's screen or sits next to a pause glyph inside the app (the review finding on the first pass).

## 6. States

| State | What shows |
|---|---|
| Playing | The video, Pause glyph (05a, 05b, 05c, 08a) |
| Resting after the loop cap (about 20 s) | The poster frame, Play glyph; tapping plays again from 0 |
| Reduce Motion, or Auto-Play Video Previews off | No autoplay: the poster with Play (09, 08b). The user may still play it |
| Low Power Mode | One loop, then the poster with Play |
| Video missing or fails to decode | The poster stays, the Pause control hides, nothing else changes. Poster missing too: the `camBg` frame and the line carry the page |
| Loading | The poster at once (bundled), the video fades in over 0.2 s on a first frame that matches it |
| Not the visible page | Stopped; the new page starts from 0 |

## 7. The Distance card (393 x 852)

- Card as built by record 0118: width min(w - 48, 360) = 345, top = top inset + 12 = 71, padding 20, `camBg` face, radius 8, 1 pt `camLine` border, black 90% scrim over the dimmed Record screen.
- Eyebrow "GOOD DISTANCE" (`caption`, Jakarta 700 12, saffron, tracking 0.8) and "1 of 2" (white 79%); title "Hold your phone with your arm straight" (`headline`, Bricolage 600 20), 2 lines.
- **Video:** 305 x 229 (4:3), 14 below the title, radius 8, the Pause control in its bottom-trailing corner as on the pages.
- Next 44 tall, 16 below the video. The card is about 414 tall and ends at about y 485, well above the dimmed Record button.
- **Marks inside the video:** the cross is a white 2 pt ring on black 50% with a white bold `xmark`; the check is a saffron disc with an ink bold `checkmark`. Both are 31 pt in the card (12% of the frame height), top-leading. The cross never turns red: closeness is not an error.

## 8. Contrast (WCAG 2.x, `mockup/contrast.py`)

| Pair | Ratio | Needs |
|---|---|---|
| The line, white on black | 21.0 | 4.5 |
| Pages 2 and 3 second line, white 79% on black | 12.7 | 4.5 |
| Next, ink `#2E2008` on saffron | 8.5 | 4.5 |
| Dots, white 45% on black | 4.4 | 3 (non-text) |
| Pause glyph on black 55% over pure white (worst frame) | 4.7 | 3 |
| Card eyebrow, saffron on `camBg` | 9.4 | 4.5 |
| Card "1 of 2", white 79% on `camBg` | 11.2 | 4.5 |
| Distance check, ink on saffron | 8.5 | 3 |
| Distance cross, white on the room wall | 12.9 | 3 |
| Map card border and arcs, saffron on black (non-text) | 11.3 | 3 |
| Map land dots, white 24% on black | 1.9 | decorative, none |

All pass. No page or card text sits on the video.

## 9. Departures from ux.md, with reasons

1. **Illustrated, not filmed** (the founder's call, 2026-12-08). Every person beat is the one character, now a man; ux.md open question 1 (who appears) is answered by it.
2. **Practise beat 1 lights the spoken word on saffron.** The built Listen page puts the current spoken word on a saffron face (`ListenView`), and a video must show the app as built.
3. **Practise and Share show the app only in his hand,** at 0.35 scale (the founder's call, 2026-12-08), not as full-frame screen recordings.
4. **Share no longer shows Trim, the Export sheet, Save to Photos or the photo viewer.** It shows captions, music, a tap on "Share" and the world map (the founder's call). The button is drawn "Share" in this video only; the built Edit page keeps "Export".
5. **Share runs 10 s,** not 7.5 s (reason in section 3).
6. **No status bar inside the videos.** The camera notch stays on the Record frames.
7. **The Pause disc is 36 pt inside the 44 pt target,** not a 44 pt disc, so it covers less of the picture.
8. **SE video is 295 x 394,** not "about 300 x 400", because every page reserves page 2's two lines.
9. **AX sizes move the Pause control outside a video narrower than 240 pt.**
10. **A 1 pt hairline frames the video** on the pages, so a dark beat does not merge into the black page.

## 10. Open questions

1. **Making still shows the Record screen full frame** (as asked: "change only the character"). It is the same problem the founder found on page 2: at real size the Stop button and the timer look tappable. I recommend the same in-hand treatment for Making beats 1 to 3 (the teleprompter text stays readable at 0.35 only if the shot is tighter, about 0.5 scale). Change it?
2. **Page 3 line: decided by the founder on 2026-12-19.** The line stays the built title **"Share it with the world."** and the smaller second line is **"Add captions, then share it anywhere."** The tagline and "captions and music" were dropped: Music moved to release 1.1 and the final Share video (`cardboard/tim/3-share/final/`) shows no music; it ends on the word Share, which the title picks up. No words go inside the videos: they sit under the video, where VoiceOver reads them and Dynamic Type sizes them.
3. **"Share" vs "Export":** the video says Share and the button the user meets says Export. I think that is acceptable for one onboarding video, but it is a small mismatch; renaming the built button is a separate product decision.
4. **The Music lane's look is new:** edit-layout drew the lane but left its block open. The waveform block here should be checked against whatever the Music round designs, and the video re-rendered if it changes.
5. **The character's look:** approve him as Sayfie's one character (marketing reuse is the CMO's call)?
6. **Who animates:** SwiftUI Canvas/TimelineView from these shapes, or exported HEVC files from a small vector tool? The map (about 1,300 dots, arcs, five cards) is easiest as a file.
7. **Brand motion rule "never loop":** ux.md reads it as not covering a product demo with a Pause button. Still needs a yes.
8. **Distance beat 2** shows the close face cropped at the chin, the honest "too close" look; check it does not read as unflattering.
