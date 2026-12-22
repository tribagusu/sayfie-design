Onboarding video UX (2026-12-08, revised the same day: a male illustrated character, the app only in his hand on pages 2 and 3, Share ends on a world map): the storyboard for four short, silent, looping videos (onboarding pages Making, Practise, Share, and the Distance tip) that replace the drawings and most of the words, with shot lists, page layout, playback and accessibility rules, the end of the flow if Try lands on the script page, and open questions.

# Onboarding with short videos - UX

Written by the ux-designer on 2026-12-08, design only (nothing in `repo/` changed, no `.pen` opened). Related: [[2026-12-08-onboarding-video]] (Gilfoyle's notes), `design/onboarding/` [[ux]] and [[spec]] (record 0116, built), `design/recording-tips/` [[spec]] (record 0118), [[product]], [[brand]], [[context]].

**Facts this design rests on** (read on 2026-12-08): the pages' words in `OnboardingCopy.swift`; the sample "My First Video" in `SampleScript.swift`; `Router.openSample` sets the path to `[.takes(id)]`, and the script page is pushed from the Takes page (`TakesView` appends `.script`); Listen highlights **sentences**; Pause on silence uses the **sound level only, no recognizer** (product.md). So **nothing in the app highlights words as you speak while recording**, and no video may show that. Word highlighting exists only in the captions on the Edit page.

---

## 1. Goal and weakest assumption

**User goal:** "Show me what this does in a few seconds, then let me try it." **Business goal:** the first minute ends on the sample script with Record in reach (ONB-7), and the user believes three things: the script sits under the camera, you can practise alone, the video is easy to finish and share.

**Weakest assumption:** that people who skip text will watch a video instead. Many will tap Next within a second, so **the poster frame (the first frame) must tell the story on its own**, and the money shot goes first in every loop. Second risk: Sayfie has no analytics (privacy rule), so we cannot measure drop-off in the app. The only honest test is a hallway test with 5 people of the target age (watch them, time them, ask what the app does).

**Third risk:** the videos show the real app, and the app changes (the Edit page redesign is on a branch now). A stale video lies about the UI. The screens inside the videos should be composited from screen recordings, so a changed screen means re-rendering one shot, not re-filming the person.

---

## 2. Shot lists

Rules for all four:

- **Three kinds of shot, all flat illustration** (the founder's calls, 2026-12-08): *person* (one illustrated young man, casual clothes, at home, seen from outside), *screen* (the app simplified, full frame; Making only, which shows his face because the record screen is the front camera) and *in hand* (over his shoulder, the app small inside the phone he holds; Practise and Share). Inside Practise and Share no app UI appears at its real size, so nothing in the video looks tappable and no app pause glyph sits next to the video's own Pause. Share adds a *map* shot. No real or famous person, not Rafie.
- **Script words on screen are the sample's real words** ("This is my first video in English. I feel a little nervous, and that is okay."), so the user meets the same words when the sample opens. Never "Hi, my name is Tim", since the person on screen is not Tim.
- **No words burned into the video** except the app's own UI. The one line lives under the video as real text (section 3). Marks inside a video: only a check and a cross, as symbols.
- **No likes, hearts, view counts, crowds or scores.** No third-party app or social platform logos, no Sayfie server or cloud.
- **Loop seam:** each video ends on a hard cut back to beat 1, with a 0.2 s dip to black where the motion would otherwise run backwards.

### 2.1 Making (page 1), 7 s

| Beat | Time | Shot | On screen |
|---|---|---|---|
| 1 | 0.0-2.5 | screen | **Poster beat.** The Record screen, recording (red timer pill, 0:03). His face in the preview, the script box right under the camera: "This is my first video in English." scrolls up as he talks, eyes near the lens |
| 2 | 2.5-4.0 | screen | He stops, glances away, smiles. The script holds still (Pause on silence; show whatever the built screen shows, nothing more) |
| 3 | 4.0-5.5 | screen | He goes on: "I feel a little nervous, and that is okay." and the script moves again |
| 4 | 5.5-7.0 | person | From the side and a little in front: arm straight, phone up, he taps Stop and grins at the phone. Cut to beat 1 |

**Line:** "Your script, right under the camera." (6 words)

### 2.2 Practise (page 2), 7.5 s

| Beat | Time | Shot | On screen |
|---|---|---|---|
| 1 | 0.0-2.5 | in hand | **Poster beat.** Over his shoulder: Listen plays the sample on the phone in his hand, "I feel a little nervous, and that is okay." current, the spoken word lit (silent video: the highlight and the play state carry it) |
| 2 | 2.5-4.0 | person | From the side, alone in his room, he lowers the phone a little and says the sentence back to himself. Nobody else in the room |
| 3 | 4.0-6.0 | in hand | Split take on the same phone: he records that one sentence, red timer running |
| 4 | 6.0-7.5 | in hand | Saved: its mark in the sentence row turns done, three done, the next sentence comes up. Cut to beat 1 |

**Line:** "Hear it first. Then say it." (6 words, the site's own line, [[brand]]). **Second line, smaller:** "No account. No tracking." (open question 3)

### 2.3 Share (page 3), 10 s

| Beat | Time | Shot | On screen |
|---|---|---|---|
| 1 | 0.0-2.0 | in hand | **Poster beat.** The Edit page on his phone (the layout that ships, open question 8): Captions on, "I feel a little nervous" with the spoken word lit in saffron; the Music lane still empty |
| 2 | 2.0-3.5 | in hand | He taps Music: a track drops into the Music lane under the captions (Music is in release 1 again) |
| 3 | 3.5-4.5 | in hand | He taps the top-right button, drawn as "Share" in this video only (the built button says Export). No export sheet |
| 4 | 4.5-6.0 | map | The shot of him and his phone shrinks into one saffron pin and a flat dark world map comes up around it |
| 5 | 6.0-8.0 | map | From his pin, his video pops up as a small portrait card in one place after another, five continents, one every 0.5 s |
| 6 | 8.0-10.0 | map | All five cards stand. Hold, cut to beat 1 |

**Why 10 s:** two edits, a tap, a zoom, five pops and a hold do not fit 7.5 s without the pops blurring together; with the 20 s loop cap it plays twice.

**Privacy reading:** everything starts at his pin and his phone and his tap is the only cause; no logos, no server, no cloud, no counts or hearts. It reads as him sending his own video, not Sayfie uploading it.

**Line:** the tagline **"Say what you wanna say. To the world."** (8 words, broken after "say." on wide screens), with the smaller second line **"Add captions and music, then share."** (my recommendation, open question 11). The tagline is what the map shows, and [[brand]] says it must never stand alone without saying what the app does, which the second line covers. The old line "Add captions. Share it anywhere." is the fallback. Day 1 vs today stays out of the pages (open question 4).

### 2.4 Distance (tips card, step 1), 6 s

| Beat | Time | Shot | On screen |
|---|---|---|---|
| 1 | 0.0-1.5 | person, side | Phone close to his face, elbow bent. A white cross in a circle, top-leading |
| 2 | 1.5-2.5 | person, front (what the camera sees) | His eyes drop down to read: he looks like he is reading |
| 3 | 2.5-4.0 | person, side | His arm goes out straight, the phone moves away; the cross becomes a saffron check when the arm is straight |
| 4 | 4.0-6.0 | person, front | Eyes near the lens, talking naturally. Check stays. Dip to black, cut to beat 1 (the arm never comes back in on screen) |

**Line (the card title, as approved on 2026-11-30):** "Hold your phone with your arm straight" (7 words; reused, so no new approval). The two panels and the body sentence leave the card; the video shows the "why" (open question 7).

**Poster (Distance only):** an authored still, not a frame: side view close with the cross on the left half, arm straight with the check on the right half, because no single frame shows both.

---

## 3. Layout

### 3.1 Onboarding page (iPhone XR 414 x 896, default text size)

```
+------------------------------------------+
| 9:41                            ull  [=] |
|  +------------------------------------+  |  y 64, 20 gutters
|  |                                    |  |
|  |                                    |  |
|  |        VIDEO, 3:4 portrait         |  |
|  |        374 x 499, radius 8         |  |
|  |        poster under it             |  |
|  |                                    |  |
|  |                             +----+ |  |
|  |                             | || | |  |  Pause, 44 x 44
|  +-----------------------------+----+-+  |  y 563
|                                          |  24
|  Your script, right under                |  the line: title 28,
|  the camera.                             |  white, header trait
|                                          |
|                  =  .  .                 |  dots (display only)
|  +------------------------------------+  |
|  |               Next                 |  |  52 tall, saffron
|  +------------------------------------+  |  y 802-854
+------------------------------------------+
```

- **Video:** 3:4 portrait (fits a person and a phone screen), the column's width, **height = the smaller of width x 4/3 and the space left** after the line and the bar, then centred with its width shrunk to keep 3:4. XR: 374 x 499. SE (375 x 667): about 300 x 400. Same place on all three pages, so only the picture changes on Next. Black behind it, `camBg` while the poster loads.
- **Pause / Play:** 44 x 44 inside the video's bottom-trailing corner, 8 in; a black 55% disc with a white `pause.fill` or `play.fill`. A tap anywhere on the video does the same.
- **The line:** `title` (Bricolage 28, `camText`), left-aligned like the built pages, 2 lines at most at default size. Page 2's second line in `body`, `camText2`.
- **The bar:** as built (dots, then Next or Try the sample script). Forward only by Next, no Skip, no swipe, no Back (record 0116, unchanged).
- **AX sizes:** the video shrinks to no less than 200 tall; past that the page scrolls under the pinned bar. **Landscape:** two columns as built, the video on the leading side.

### 3.2 Distance card (393 x 852)

```
+------------------------------------+
| GOOD DISTANCE               1 of 2 |
| Hold your phone with your arm      |
| straight                           |
| +--------------------------------+ |
| |                                | |
| |   VIDEO, 4:3 landscape         | |  305 x 229
| |   (side view needs width) +--+ | |
| |                           |||| | |  Pause 44
| +---------------------------+--+-+ |
| +--------------------------------+ |
| |             Next               | |  44, saffron
| +--------------------------------+ |
+------------------------------------+
```

Card shell, scrim, step flow, Next / Got it and the double-tap guard stay as record 0118 built them. On the SE the card is about 420 tall and still ends above the dimmed Record button. Landscape: words left, video right, button under both. AX sizes: the video keeps the card's width, the words scroll, the button stays pinned.

### 3.3 Option: one page instead of three

One page with one 12 s video (Making 1 and 3, Practise 1 and 3, Share 1 and 3), the line "Say what you wanna say. To the world." and Try the sample script. One tap to the sample instead of three. **Cost:** 12 s is long for one loop, so most people see only the first 3 s; the privacy line has nowhere to sit. **My call: keep three pages,** because each page shows one idea and its poster can carry it alone, and the founder chose Next-only pages on 2026-11-29. Cut both versions from the same footage and let the hallway test decide (open question 9).

---

## 4. Rules

### 4.1 Playback

- **Autoplay, looping, silent.** The files carry **no audio track**, so they never stop the user's music and never ask for anything. Sound is open question 2.
- **Loop cap:** loops until about 20 s have played (2 or 3 loops), then rests on the poster with Play. Saves battery and stops the motion WCAG 2.2.2 worries about (open question 5).
- **Only the visible page plays.** Next stops it; the new page starts its video from 0. Rotation keeps the position. Leaving the app pauses; coming back resumes.
- **Never gates anything.** Next and Try work from the first frame.

### 4.2 Accessibility

- **WCAG 2.2.2 (Pause, Stop, Hide):** motion over 5 s needs a way to stop it, hence the visible Pause button on every video.
- **Reduce Motion** or **Settings > Accessibility > Motion > Auto-Play Video Previews off** (`UIAccessibility.isVideoAutoplayEnabled`): no autoplay. The poster shows, with Play; the user may still play it.
- **VoiceOver order:** the line (header, focused on appear and after Next), the video as one image element with its description, Pause, page indicator, the button. The second line on page 2 follows the line.
- **Captions:** the line is the caption. With sound added later, real captions become required (WCAG 1.2.2).
- **Smart Invert:** the video and poster ignore it (`accessibilityIgnoresInvertColors`).
- **Contrast:** the line `camText` on black 21:1; page 2's line `camText2` 12.7:1; Next as built 8.5:1; the Pause glyph white on black 55% over the brightest frame is about 4.7:1 (needs 3:1). Words never sit on the video.
- **Targets:** Pause 44 x 44, Next 52 tall, Next on the card 44 tall.

### 4.3 Files and power

- **Bundled in the app,** never streamed or downloaded (privacy rule, and it works offline on first launch). Not On-Demand Resources.
- **HEVC, 30 fps, no audio.** Pages 720 x 960, Distance 960 x 720, about 1.2 Mbps: **under 1.5 MB each (Share, at 10 s, about 1.6 MB), about 6 MB for all four**. Posters as HEIC, about 100 KB each.
- **Low Power Mode:** one loop, then the poster. One player alive at a time.

### 4.4 Edge cases, by severity

- **High, video missing or fails to decode:** the poster stays, the Pause button hides, the page works as normal. No error message: nothing the user can do about it. If the poster is missing too, the `camBg` frame stays and the line carries the page.
- **High, the sample fails on Try:** unchanged from record 0116 (the alert over the empty Projects page).
- **Medium, loading:** the poster shows at once (bundled image, no spinner); the video fades in over 0.2 s on its first frame, which matches the poster, so nothing jumps.
- **Medium, a phone call or Siri mid-video:** pause; resume on return.
- **Low, a tap on Next mid-transition:** the built double-tap guard covers it.

---

## 5. The end of the flow if Try opens the script page (item 3)

Today Try sets the path to `[.takes(sample)]`. With item 3 it becomes **`[.takes(sample), .script(sample)]`**, set with no animation under the cover, then the cover lowers onto the script page "My First Video". Back goes to its Takes page, then Projects, the same path a user builds by hand (the script page is pushed from the Takes page). VoiceOver focus goes to the title "My First Video". The first words the user reads are the ones they just saw in the videos.

**Item 3 depends on item 4:** today's script page has Share and no Record, so landing there leaves Record one Back away. Ship item 3 only with Record on the script page, or keep the Takes page as the landing. The button stays "Try the sample script"; its hint "Opens My First Video, a short script to practise with." stays true.

---

## 6. Copy

| Where | Words |
|---|---|
| Page 1 line | Your script, right under the camera. |
| Page 2 line, second line | Hear it first. Then say it. / No account. No tracking. |
| Page 3 line, second line | Say what you wanna say. To the world. / Add captions and music, then share. |
| Distance card | GOOD DISTANCE · 1 of 2 · Hold your phone with your arm straight · Next (Got it when alone) |
| Pause / Play (VoiceOver) | Pause video / Play video |
| VoiceOver, page 1 video | Video: a man records with the phone at arm's length. The script scrolls right under the camera and waits when he stops talking. |
| VoiceOver, page 2 video | Video: his phone reads a sentence out loud, then he says it back and records one sentence at a time. |
| VoiceOver, page 3 video | Video: he adds captions and music to his video and taps Share. A world map shows his video reaching places on five continents. |
| VoiceOver, Distance video | Video: with the phone close, his eyes move down to read. With his arm straight, his eyes stay near the camera. |

Every line says what the app does today. No voice, AI, grading or improvement claims; no plan words. No em or en dashes.

---

## 7. Open questions for Gilfoyle

1. **Who is in the videos?** Resolved (the founder, 2026-12-08): one flat illustrated character, a young man, not Rafie, the same in every video ([[spec]] section 2).
2. **Sound:** I recommend silent with no audio track. Any sound means captions and an audio-session decision.
3. **Page 2's privacy line:** "No account. No tracking." alone, the full PRV-1 promise (which breaks the one-line idea), or none (it lives on the Privacy page)?
4. **Day 1 vs today** drops out of onboarding. Acceptable, or a fifth beat on page 3?
5. **Loop cap** of about 20 s, then rest on the poster, against looping forever?
6. **Brand motion rule "never loop":** I read it as written for the pop and our marketing, not for a product demo with a Pause button. Agree?
7. **Distance card:** drop the two panels and the body sentence, as drawn, or keep the body under the video?
8. **Timing:** draw the screen shots after the Edit redesign ships (Share uses the Edit page), and who re-renders a shot when a screen changes?
9. **One page or three:** decided by a 5-person hallway test with both cuts, since the app has no analytics. OK?
10. **Item 3's path:** `[.takes, .script]` (Back to Takes) as drawn, or `[.script]` alone (Back to Projects)?
11. **Page 3 line:** the tagline "Say what you wanna say. To the world." with "Add captions and music, then share." under it (my recommendation), or the old "Add captions. Share it anywhere."?
12. **Making beats 1 to 3** still show the Record screen at full size. The same in-hand shot as pages 2 and 3 would remove real-size controls from every video; I recommend it.
