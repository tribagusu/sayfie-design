UX phase of the sayfie.app redesign: Home cut to four sections, How it works as a "story player" of real app clips, a text-only grouped Tools menu, a lighter tool page template with one table for all 12 tools, Pricing rewritten for the subscription and the AI voice, and the playback rules that keep the site light and accessible.

# Site redesign: UX (2026-12-17)

Written by the ux-designer for Gilfoyle. Related: [[decisions]] (2026-12-17, "The site redesign: grill summary"), [[product]], [[brand]], `design/site-screens/README.md`. All copy is final-draft English; every claim lists its source, and anything I could not confirm is marked **[VERIFY]**.

Sources read: `notes/context.md`, `notes/product.md`, `marketing/brand/brand.md`, `eng/decisions.md` (2026-12-17), `sayfie-marketing/CLAUDE.md` and `src/` (as on `main` `07770f9`), `docs/SAYFIE.md` 5.4, 9.2, 9.3, 9.4, 9.6, 9.8, 10, LIS-1 to LIS-17, the app's `*Copy*.swift` on `origin/main` (`17bce12f`) and on the checked-out `ai-voice-round-1`, `Sayfie/Listen/`, the current screenshots in `design/site-redesign/current/`, and the taste-skill's `copy.md` and `copy-voice.md` (as guidance only; nothing in that folder was run).

---

## 1. Goal, weakest assumption, biggest risk

**User goal.** A non-native English speaker (Dimas, Rina, Priya, Lucas in SAYFIE.md 4), most often on a phone and arriving from a social link, wants to know in about 10 seconds what Sayfie is and whether it is for them, then see how it works without reading, then get the app (after launch) or check the price.

**Business goal.** Show simplicity: one line, real app video, four steps, one closing promise. Every detail moves to the tool pages.

**Weakest assumption.** That a silent, 4 to 8 second screen recording explains a tool without words. Listen is a *sound* feature shown without sound; the word highlight has to carry it. Split take and Edit tools change state on taps, and a simulator recording shows no finger, so a change can look like it happened by itself. Cheapest test: show the four Home clips, muted, to 5 target users with no text and ask "what does this app do?" before the build.

**Biggest risk.** The clips go stale. The app changed 59 commits in two weeks (decisions, 2026-12-17), Listen changes again with the AI voice, and Split take's bar is being redesigned (#200, #201). Every clip must be re-recordable by a script, not by hand, or the site will show an app that no longer exists, which the site's own rule forbids ("real screens from the app").

**Second risk.** Edit page clips (Captions, Post it, Trim, Overlay, Frame) show Tim's still photo at full brightness, because Darkness is a black layer over the camera preview only (`RecordingPicture.swift`, `SplitTakeView.swift`), not part of the recorded take. A video "playing" a frozen face can read as broken. The storyboards below put the motion (captions, playhead, sheets) where the eye goes, and the two tools whose whole point is the faces (Day 1 vs today, Dual camera recording) stay still images.

---

## 2. Flow, step by step

**Primary path (Home, phone):**

1. Lands on Home from a link. Sees the tagline, one short line, "Coming soon on iOS", and two phones playing: Listen reading, then Full take recording.
2. Scrolls once. How it works plays step 1 (Listen) and moves on by itself to Record, Add captions, Post it. Can tap any step.
3. Scrolls to the closing band: the tagline again, the privacy promise, the app status.
4. Footer, or the menu for Tools or Pricing.
5. After launch: the status becomes "Download on iOS" and opens the App Store.

**Secondary paths:**

- Menu > a tool > its clip plays at the top > the details below > Previous or Next tool > the closing band.
- Menu > Pricing > two plan cards > the FAQ.
- Footer > Privacy (the promise, and what leaves the phone for the AI voice).

---

## 3. Home

### 3.1 Order and purpose

| # | Section | Purpose in one sentence |
|---|---|---|
| 1 | Header | Get to Tools or Pricing, and see the app's status, from any scroll position. |
| 2 | Hero | Say the promise in the tagline and show, with Listen and Full take playing, that Sayfie turns your script into a video. |
| 3 | How it works | Show the whole path from script to posted video in four short clips that play in order. |
| 4 | Closing band | Repeat the tagline as the send-off and give the privacy promise in its exact words. |
| 5 | Footer | Every other page, the legal links, the app status. |

Removed from Home (the founder): the eyebrow pill, the hero paragraph, the third proof item, the "One sentence. Four stops." heading and its sub-line, and the four feature blocks (Listen, Split take, Full take, Captions).

### 3.2 Every word on Home

Words per screen, counted outside the app's own UI: hero 30, How it works 35, closing band 36. All under the 60 to 80 budget. No caption under or on any visual.

**Header (every page)**

- Logo (links to `/`, accessible name "Sayfie home")
- `Tools` (opens the menu)
- `Pricing`
- `Coming soon on iOS` (status, not a button, until `site.appStoreUrl` is set; then `Get the app`)
- Phone: logo and a menu button, accessible name `Open the menu`

**Hero**

- h1: **Say what you wanna say. To the world.**
- Short line (recommended, see 3.3): **Practise your English script, then record your video.**
- Status: **Coming soon on iOS** (after launch: **Download on iOS**)
- Fact line: **Free, with every tool. No account needed.**
- Clip names (screen readers only, see 7): "Listen reads the script out loud and lights up each word." / "Full take records with the script scrolling next to the camera."

**How it works**

- h2: **From script to video**
- Step 1: **Listen** / **Hear your script read out loud.**
- Step 2: **Record** / **One sentence at a time, or in one go.**
- Step 3: **Add captions** / **In your script's words, timed to your voice.**
- Step 4: **Post it** / **Save it to Photos, or share it.**
  - Superseded 2026-12-17 (the founder): step 4 shows the user's video spreading across the world, not the app. Its line is **Share your video with the world.** (`design.md` 4, `spec.md` 8.1).
- Control: `Pause` / `Play` (icon button, accessible names "Pause the videos" / "Play the videos")

**Closing band**

- Audience chips (kept, the founder liked the concept): **language learners**, **teachers**, **creators**, **founders**, **job seekers**, **shy people** (four on a phone, as today)
- h2: **Say what you wanna say. To the world.**
- Promise (PRV-1, exact words): **Your voice and your videos stay on your phone. No account needed. No tracking.**
- Status: **Coming soon on iOS**

**Footer (every page)**

- Lockup, then **Sayfie: English on Camera** (the App Store name, so the tagline is not on Home a third time)
- Column "Product": **Tools**, **Pricing**, **Android** with a **Coming** tag
- Column "Company": **About**, **Blog**, **Press kit**, **Contact**
- Column "Help": **Help center**, **Privacy**, **Terms**
- **Coming soon to the App Store** (status; the App Store badge after launch)
- **© 2026 Sayfie** (the "Made for everyone who has something to say." sign-off goes: a footer holds facts)

### 3.3 The short line under the tagline

SAYFIE.md 5.4: the tagline "names neither English, video nor practice, so it never stands alone". The line must name all three in 10 words or fewer.

| Option | Words | Names English / video / practice | Note |
|---|---|---|---|
| Practise your English script. Record it. Post it. (provisional) | 8 | yes / implied / yes | Three fragments; "video" only implied; repeats How it works' step names |
| **Practise your English script, then record your video.** (recommended) | 8 | yes / yes / yes | Plain, one sentence, says "video" |
| Hear your English script, practise it, then film it. | 9 | yes / implied / yes | Leads with Listen, which the hero shows first |
| Your English speaking studio, from script to video. | 8 | yes / yes / implied | Names the category of 5.4; weaker on "practise" |

The page title stays `Sayfie: English on Camera`, so search results carry the category too.

### 3.4 Home wireframes

Desktop, 1440:

```
+--------------------------------------------------------------------------------+
| [sayfie]                                    Tools v   Pricing   (Coming soon on iOS) |
+--------------------------------------------------------------------------------+
|                                                                                |
|        Say what you wanna say.                     .------.                    |
|        [To the world.]                       .------|      |                    |
|                                              |      | FULL |                    |
|        Practise your English script,         |LISTEN| TAKE |                    |
|        then record your video.               | clip | clip |                    |
|                                              |      |      |                    |
|        (Coming soon on iOS)                  '------|      |                    |
|        Free, with every tool. No account needed.   '------'  [||]               |
|                                                                                |
+--------------------------------------------------------------------------------+
|  From script to video                                                          |
|                                                                                |
|   1 Listen        Hear your script read out loud.        .----------.          |
|   ===========                                            |          |          |
|   2 Record        One sentence at a time, or in one go.  |  STAGE   |          |
|   3 Add captions  In your script's words, timed ...      |  (clip   |          |
|   4 Post it       Save it to Photos, or share it.        |  of the  |          |
|                                                          |  step)   |  [||]    |
|   [====|====|====|====]  progress, styled as the         '----------'          |
|                          app's Edit track                                      |
+--------------------------------------------------------------------------------+
|  .--------------------------------------------------------------------------.  |
|  |  (language learners) (teachers) (creators) (founders) (job seekers) ...  |  |
|  |                     Say what you wanna say.                              |  |
|  |                        [To the world.]                                   |  |
|  |   Your voice and your videos stay on your phone. No account needed.      |  |
|  |                           No tracking.                                   |  |
|  |                       (Coming soon on iOS)                               |  |
|  '--------------------------------------------------------------------------'  |
+--------------------------------------------------------------------------------+
| [sayfie]  Sayfie: English on Camera    Product   Company    Help               |
| (Coming soon to the App Store)         Tools     About      Help center        |
|                                        Pricing   Blog       Privacy            |
|                                        Android   Press kit  Terms              |
|                                                  Contact                       |
| (c) 2026 Sayfie                                                                |
+--------------------------------------------------------------------------------+
```

Phone, 390:

```
+------------------------------+
| [sayfie]               [ = ] |   menu button 44 x 44
+------------------------------+
|  Say what you                |
|  wanna say.                  |
|  [To the world.]             |
|                              |
|  Practise your English       |
|  script, then record your    |
|  video.                      |
|                              |
|  (   Coming soon on iOS   )  |   full width status
|  Free, with every tool.      |
|  No account needed.          |
|                              |
|    .-----.                   |
|  .-|     |                   |   two phones overlap: Full take in
|  |L| FULL|                   |   front (about 60% width), Listen
|  |I| TAKE|                   |   behind, peeking left
|  '-|     |  [||]             |
|    '-----'                   |
+------------------------------+
|  From script to video        |
|  [==|==|==|==]  4 segments   |   each segment a 44 px tall tap area
|  1  Listen                   |
|  Hear your script read       |
|  out loud.                   |
|    .----------------.        |
|    |     STAGE      |        |
|    |                |        |
|    '----------------'  [||]  |
+------------------------------+
|  closing band (as desktop,   |
|  4 chips)                    |
+------------------------------+
|  footer, columns stacked     |
+------------------------------+
```

On the phone the hero puts the words first and the phones under them, so the tagline, the line and the status fit the first screen at 390 x 844 and the clips start just below the fold line, where they are already loading.

---

## 4. Header and menu

### 4.1 Contents

Logo left. Right: **Tools** (a menu button), **Pricing**, then the app status (`Coming soon on iOS`, later `Get the app`). Guide returns between Pricing and the status once its page exists (the founder, 2026-12-02).

### 4.2 Behaviour

| | Desktop (1024 and up) | Phone (under 1024) |
|---|---|---|
| Position | Sticky at the top. Transparent over the hero; a solid paper background and a hairline once the page scrolls past 8 px (a CSS scroll-driven style, no scroll listener needed) | Sticky, 56 px tall, solid from the start |
| Contents | Logo, Tools, Pricing, status | Logo, menu button |
| Menu | Tools opens a panel under the bar: click or Enter, and also hover with a mouse (today's 200 ms close delay stays). Escape closes it and returns focus to Tools | The menu button opens a full-screen dialog; Close returns focus to the button |
| Touch targets | Every item at least 44 px tall | The menu button grows from 40 x 40 (today) to **44 x 44** |
| Current page | Tools or Pricing in the accent text colour, with `aria-current="page"` | The same inside the dialog |

The "stronger header" is mostly the ui-designer's job (type, weight, a floating pill bar on scroll are all options). UX asks only that it stays this short: three items and the status.

### 4.3 What happens to the Tools menu (12 tools, not 9)

Today: a mega panel with a screen picture for 9 tools; Frame, B-Roll and Day 1 vs today are left out (`inMenus: false`), and the phone menu loads a thumbnail per tool.

**Recommended:** a text-only menu with **all 12 tools in three groups** that follow How it works. No pictures in any menu: lighter on every page, and 12 names fit as text where 12 pictures did not, which is why three tools were hidden.

| Group | Tools (name, then its line) |
|---|---|
| **Practise and record** | Listen: Hear your script read out loud. / Split take: Record one sentence at a time. / Full take: Say it all, with a teleprompter. / Thumb scroll: Move the script with your thumb. / Dual camera: Front and back camera at once. |
| **Edit** | Trim: Cut the start and the end. / Captions: Captions in your script's words. / Cover: Make a cover for your video. / Frame: Pick the shape your feed wants. / Overlay: Your photos and videos over your take. |
| **Keep** | Day 1 vs today: Your first take next to today's. / Storage: See and clear what uses space. |

Panel foot: **See all tools** and **Compare Free and Pro**. The old `site.priceLine` sentence under them goes (the price line changes, see 9).

Desktop: three columns. Phone dialog: three group headings, each tool a 48 px row (name over line, chevron), then **Pricing**, then the status as a full-width block at the bottom. The `Tools` disclosure that is open by default today goes: the groups are the content.

Rename: **B-Roll becomes Overlay** everywhere (the app's name since record 0135, `BRollCopy.swift`). Its URL moves from `/tools/b-roll/` to `/tools/overlay/` with a permanent redirect **[VERIFY: how Workers static assets serve a redirect without a `main`; engineering's call]**.

---

## 5. How it works: three interaction patterns

All three use the same four clips and the same words (3.2), work with the page scrolling normally, and never take over the scroll.

### Pattern A: one phone, scroll-synced ("sticky phone")

```
desktop                                   phone
+---------------------------+-----------+  falls back to a stacked list:
| 1 Listen                  |  .-----.  |  label, line, clip, label, line,
|   Hear your script...     |  |clip |  |  clip...
|                           |  | of  |  |
| 2 Record   (in view, the  |  |step |  |
|   ...       phone swaps)  |  |  2  |  |
|                           |  '-----'  |
| 3 Add captions            |  sticky   |
| 4 Post it                 |           |
+---------------------------+-----------+
```

The left column is four text blocks, each about 70% of the viewport tall. The phone on the right is sticky; when a block crosses the middle of the viewport, the phone cross-fades to that step's clip.

- **Desktop:** feels like product, one focal point. Needs a tall section (about 3 screens) for 35 words, which works against "simple".
- **Phone:** a sticky phone covers the text at 390, so it must fall back to a plain stacked list, which is today's "too ordinary" design.
- **Accessibility:** fine with reduced motion (swap without fade); a fast scroller misses steps; the swap happens away from focus, so screen readers get the text blocks only.
- **Weight:** four clips, loaded as their block nears.

### Pattern B: the track ("four phones on a timeline")

```
desktop
 1 Listen        2 Record        3 Add captions   4 Post it
 .------.        .------.        .------.         .------.
 | clip |        | clip |        | clip |         | clip |
 |  >   |        | (poster)      | (poster)       | (poster)
 '------'        '------'        '------'         '------'
 [====>----------|---------------|----------------|------]  playhead
```

Four phones in a row on a line drawn like the app's Edit track. A playhead travels along the line and plays each clip in turn; only the clip under the playhead moves.

- **Desktop:** the whole path visible at once; the editor-track idea fits "Sayfie is about making video". At 1440 each phone is about 250 px wide, so the script text inside is small.
- **Phone:** four phones do not fit; it becomes a vertical list, each clip playing when in view (not a sequence), or a swipe carousel, which hides three steps and invites auto-advance on a moving strip.
- **Accessibility:** a sequence across four regions needs one pause control for all; the playhead is decoration.
- **Weight:** four clips on one screen at once on desktop.

### Pattern C (recommended): the story player

Note, 2026-12-17: the founder chose the track (V1). How it moves on, what a pick does and when it stops are now in `design.md` 5.1, which replaces this section where the two differ (the pointer no longer stops it; a pick stays on its step).

```
desktop                                          phone
+--------------------------------------------+   +--------------------------+
| From script to video                       |   | From script to video     |
|                                            |   | [==|==|  |  ]  segments  |
|  1 Listen   Hear your script...   .------. |   | 2  Record                |
|  2 Record   One sentence...  <--  |STAGE | |   | One sentence at a time,  |
|  3 Add captions ...               | clip | |   | or in one go.            |
|  4 Post it  ...                   |      | |   |   .----------------.     |
|                                   '------' |   |   |     STAGE      |     |
|  [====|====|==  |    ]       [||]          |   |   '----------------' [||]|
+--------------------------------------------+   +--------------------------+
```

One stage plays one step's clip. When the clip ends, the next step starts by itself (1, 2, 3, 4, then 1 again) while the section is in view. A progress bar of four segments fills as each clip plays, styled as four clip blocks on the app's Edit track with a playhead (the ui-designer's call). Any step can be chosen at any time; choosing one stops the auto-advance for this visit.

- **Desktop:** all four labels and lines are always visible in a list beside the stage, so a reader sees the whole path; the stage gives the motion. One focal point, and the section is about one screen tall.
- **Phone:** the same component, only rearranged: segments on top, the current step's label and line, the stage under. It is the composition people already know from Stories, which suits the target users (creators who post Reels and TikToks).
- **Accessibility:** built as a tab list (`role="tablist"`, four `role="tab"`, one `role="tabpanel"`); arrow keys move between steps, Home and End jump; auto-advance stops while keyboard focus or a mouse pointer is inside the component, and stops for good once a step is chosen; one Pause button for the component (WCAG 2.2.2); with reduced motion there is no auto-advance and no autoplay (section 7).
- **Weight:** the lightest: only the current clip and the next one are loaded (the next starts loading when the current is halfway).
- **Without JavaScript:** the HTML is an ordered list of four steps, each with its poster and its words; the script turns it into the player. Search engines and no-JS visitors get all four steps.

**Recommendation: C**, confidence medium-high. It is the only pattern that is the same, and equally good, at 390 and 1440, it keeps the section to one screen (the founder's "simplicity"), it plays the clips in the order of the story, and it is the lightest. The weakest point: a visitor who scrolls past quickly sees only step 1 moving. The always-visible list (desktop) and the four segments with the current label (phone) cover that.

---

## 6. Storyboards for the Home clips

### 6.1 How all clips are made

- **When:** in one session after `ai-voice-round-1` merges (decisions, 2026-12-17), from that `main`, Debug build, the iPhone 18 Pro simulator, iOS 27, as in `design/site-screens/README.md`.
- **Recording:** `xcrun simctl io booted recordVideo --codec=h264` while a throwaway XCUITest probe drives the app, so each clip can be made again by running the probe. Status bar fixed at 9:41, full battery.
- **Common arguments:** `-resetStore -fakePermissions granted -fakePhotos saved -fakeCamera <tim.png>`, the tip flags (`-teleprompter.distanceTipSeen YES -teleprompter.thumbTutorialSeen YES -listen.voiceGuideShown YES -listen.voiceNoticeDismissed YES`), `-teleprompter.pauseOnSilence '<false/>'` (boolean arguments need the plist form) so the script scrolls on the simulator's silent microphone.
- **Darker screen (the founder):** `-teleprompter.darkness 0.85` on every camera screen (the key `teleprompter.darkness`, range 0 to 1, default 0.7, `TextSize.swift` `Darkness`). Try 0.80, 0.85 and 0.90 on one frame and pick the value where Tim is a shape, not a face, while the script reads easily. It changes only the camera screens; the Edit page shows the take as recorded.
- **No finger on screen.** The simulator records no touches. Each clip is cut so a state change is readable from the screen itself (a button changes to Stop, a sheet appears). No drawn tap circles (the founder: no drawn animation).
- **Edits allowed on the recording:** trimming, one jump cut over a wait (an export's progress), and a 0.3 s dissolve from the last frames into the first frame so the loop does not jump. Nothing is drawn or retouched.
- **Poster = first frame.** Each clip is trimmed so its first frame is the poster. The poster must tell the story on its own, because many visitors never wait for motion (Low Power Mode, reduced motion, fast scrolling).
- **Encoding:** 720 px wide (1206 x 2622 scaled to 720 x 1564), 30 fps for clips with scrolling text (24 fps judders on a scroll; take 24 if a clip goes over budget), no audio track. Sources in the order AV1, HEVC (`hvc1`), H.264. Poster as AVIF with a WebP fallback.

### 6.2 H1: hero, Listen (6.0 s) - also step 1 of How it works

Reused as step 1, same file, so the browser downloads it once (see question 5).

- **Screen:** Listen on the sample script "My First Video" (`SampleScript.swift`), Pro, the AI voice made beforehand with `-fakePlan pro -fakeAIVoice` (offline, words timed evenly, `FakeAIVoiceServer`), voice Zadie, speed 1x (the AI voice's default, LIS-3).
- **What really moves in the app** (`ListenSentenceText.swift`, `ListenView.swift`): the sentence being read is white and the others grey; the spoken word sits on a saffron run; the list scrolls to keep the current sentence in view. The dock shows Pause while playing. The voice chip shows the credits ring and "Zadie".
- **Poster (0.0 s):** sentence 3, "I feel a little nervous, and that is okay.", white, with **nervous** on saffron; sentences 1 and 2 grey above, 4 to 6 grey below; the dock on Pause.
- **0.0 to 1.6 s:** the highlight moves word by word to "okay."
- **1.6 to 2.0 s:** sentence 4 turns white, sentence 3 grey, the list scrolls up one sentence.
- **2.0 to 4.0 s:** the highlight crosses "I practise one sentence at a time."
- **4.0 to 5.7 s:** sentence 5 turns white; the highlight runs through "First I listen, then I say it,".
- **5.7 to 6.0 s:** dissolve into the poster. **Loop point:** back to "nervous".
- **Check at recording:** that the word highlight runs with the fake AI voice on the simulator; if not, record with the iPhone voice (`-fakePlan free`, the Free bar dismissed for good beforehand).

### 6.3 H2: hero, Full take (6.0 s)

- **Screen:** Full take recording, Tim's photo behind at Darkness 0.85, default text size, the script on the reading marker.
- **What really moves:** the script scrolls at the set speed, read lines dim and leave at the top with a fade (TEL-5), the red timer counts.
- **Poster (0.0 s):** recording at 0:06, red timer, "I feel a little nervous, and that is okay." on the marker, "This is my first video in English." dimmed above, Tim a dark shape behind, the Stop button.
- **0.0 to 5.7 s:** the script scrolls up about two lines; "I practise one sentence at a time." reaches the marker; the timer goes 0:06 to 0:11.
- **5.7 to 6.0 s:** dissolve into the poster. **Loop point:** 0:06.
- Recording starts after the countdown (cut it), so the clip shows a take under way.

### 6.4 S2: step 2, Record with Split take (7.5 s)

- **Screen:** Split take, sentences 1 to 3 already recorded off camera, Darkness 0.85.
- **What really moves** (`SplitTakeCopy.swift` on `main`): Record turns to Stop while recording; after Stop the sentence is saved and the next comes up with "Sentence N of 8" and one more dot filled. The bar after a saved sentence is being redesigned (#200, #201: Play, Redo, Finish) **[VERIFY its look on the day of recording]**.
- **Poster (0.0 s):** "Sentence 4 of 8", three dots done, the sentence box with "I practise one sentence at a time." (the sentence says what the tool does), Record ready.
- **0.0 to 0.8 s:** hold.
- **0.8 s:** Record; the button becomes Stop, the timer starts.
- **0.8 to 4.0 s:** recording the sentence.
- **4.0 s:** Stop; the saved state shows for about a second.
- **5.0 to 7.2 s:** sentence 5 comes up, "Sentence 5 of 8", four dots done.
- **7.2 to 7.5 s:** dissolve into the poster. **Loop point:** sentence 4 ready.

### 6.5 S3: step 3, Add captions (6.0 s)

- **Screen:** the Edit page of Tim's Full take, with `-fakeSpeech heard` (the script heard as written, no ad-lib), Captions already made, the Captions bar open, the default style. `-fakePlan pro` not needed.
- **What really moves:** the take plays; the caption on the preview changes line by line; the playhead moves along the track and its caption lane.
- **Poster (0.0 s):** caption "I feel a little nervous," on the video, caption blocks on the track, the play button showing Pause.
- **0.0 to 5.7 s:** three caption lines in turn ("I feel a little nervous," / "and that is okay." / "I practise one sentence at a time."), the playhead moving.
- **5.7 to 6.0 s:** dissolve. **Loop point:** the first caption.
- **Known weakness:** Tim's face does not move while the take "plays". Frame the stage so the caption sits in the middle of the phone and the track is visible. If 5 test users read it as frozen, the fallback is the generating moment: "Generating captions…" then "Captions ready." (`CaptionsCopy.swift`), then the first caption, which moves without needing the face.

### 6.6 S4: step 4, Post it (5.0 s)

- **Screen:** the Edit page of the same take, **Free plan** (`-fakePlan free`), so the clip shows what a Free user gets (720p, no watermark) and no PRO label is read as "posting needs Pro".
- **What really moves** (`ExportSheet.swift`, `ExportWords.swift`): the Export sheet with Quality, **Save to Photos** and **Share**; saving shows progress; then the notice "Saved to Photos. The take stays in Sayfie too."
- **Poster (0.0 s):** the Export sheet up, Save to Photos and Share both visible.
- **0.0 to 1.0 s:** hold on the sheet.
- **1.0 s:** Save to Photos; progress starts.
- **1.0 to 2.5 s:** progress, with one jump cut over the wait.
- **2.5 to 4.7 s:** the sheet closes; "Saved to Photos. The take stays in Sayfie too." shows on the Edit page.
- **4.7 to 5.0 s:** dissolve. **Loop point:** the sheet.

---

## 7. Playback rules

One small script (an Astro `<script>`, same origin, no library) owns every clip on the site.

| Rule | Behaviour |
|---|---|
| Markup | `<video muted playsinline preload="none" poster="…" width height>`, no `autoplay` attribute (the script starts it), no `controls`, sources AV1, HEVC, H.264. Width and height set so nothing shifts while loading |
| Load | Sources are attached when the clip comes within about one screen of the viewport (`IntersectionObserver`, root margin 100%). Hero clips attach right after the page's `load` event, never before the text and posters |
| Play | When at least half the clip is on screen. Pause when less than a quarter is. Pause all on `visibilitychange` to hidden |
| Loop | Hero and tool clips loop while in view. In the How it works player each clip plays once and hands over to the next |
| Pause control | Every clip, and the How it works player as one, has a visible Play/Pause button, 44 x 44, in the stage's corner, white icon on black at 60% (contrast about 6.7:1), accessible name "Pause the video" / "Play the video". WCAG 2.2.2: the clips loop, so they count as motion over 5 s |
| Pause for the whole visit | Pausing any clip pauses every clip on the page and keeps them paused while the visitor moves around the page. Kept in memory only, so a reload starts fresh (nothing is stored on the device) |
| Reduced motion | `prefers-reduced-motion: reduce`: no clip starts by itself, How it works does not auto-advance. Each clip shows its poster with a Play button; Play plays it once with no loop |
| Autoplay refused | iPhone Low Power Mode and some browsers reject `play()`. When the promise rejects, show the same poster and Play button as reduced motion, and How it works waits for taps |
| Save-Data, slow networks | When `navigator.connection.saveData` is true or `effectiveType` is `slow-2g` or `2g`, sources are never attached: posters with a Play button, and Play loads that one clip. Safari exposes neither, so Safari users get the normal path |
| Failure | A source that fails (`error` on the last `<source>`) leaves the poster in place and hides the Play button. No error text: the poster is the content |
| No JavaScript | The poster shows; nothing plays. How it works shows its four steps as a list |
| Text alternative | Each `<video>` has an `aria-label` of one sentence saying what happens (written per clip in 8). The step's visible words carry the meaning; the clip shows it. No audio, so no captions are needed |
| Origin and storage | Every clip and poster is served from `sayfie.app` itself. The content security policy gains `media-src 'self'` **[VERIFY against `astro.config.mjs` and `public/_headers`]**. No cookies, no `localStorage`, no `sessionStorage`, no embed, no player library |

### Weight budget

| Item | Budget | Basis |
|---|---|---|
| One clip, HEVC | 300 KB or less | stand-in clip measured 258 KB (decisions, 2026-12-17) |
| One clip, H.264 | 400 KB or less | stand-in 379 KB |
| One poster, AVIF | 40 KB or less | stand-in 39 KB |
| Home, first screen (HTML, CSS, fonts, two posters) | 350 KB or less, before any clip | today's hero picture alone is 180 KB |
| Home, all clips after a full scroll | 5 files (S1 reuses H1), about 1.3 MB in HEVC | loaded only as each nears |

A real recording may weigh more than the stand-in (decisions, risk). If a clip goes over, cut it shorter before lowering quality: text that turns blurry is worse than a clip one second shorter.

---

## 8. Tool page template

### 8.1 New structure

Today: a hero with a title, a benefit line, five bullet points, a note and a picture; then one to three sections of screens, each with a title and a body; detail cards; Keep exploring with pictures; the closing band. About 150 to 250 words before the footer.

New, about 60 to 110 words before the footer:

```
+------------------------------------------------------------+
| header                                                     |
+------------------------------------------------------------+
|  (icon) Trim                         .--------.            |
|                                      |  HERO  |            |
|  Trim it. Share it.          (h1)    |  CLIP  |            |
|  Watch your take, cut the ends,      |        |            |
|  then share it.                      |        |  [||]      |
|  Free on every plan.  (fact line)    '--------'            |
+------------------------------------------------------------+
|  In the app                                    (h2)        |
|  Trim it              Share it          (h3 above each)    |
|  .--------.           .--------.                           |
|  | clip or|           | clip or|                           |
|  | still  |           | still  |                           |
|  '--------'           '--------'                           |
+------------------------------------------------------------+
|  The details                                   (h2)        |
|  - Your original file never changes.                       |
|  - Each script numbers its takes.                          |
|  - No watermark, on every plan.                            |
+------------------------------------------------------------+
|  < Previous: Full take          Next: Cover >   (text only)|
+------------------------------------------------------------+
|  closing band: Try Trim on your iPhone. / status           |
+------------------------------------------------------------+
```

1. **Tool hero:** the tool's tag (icon and name), h1 (the tool's card title), one line (8 to 15 words), a fact line (Free or Pro, below), the hero clip. On a phone the clip comes after the words.
2. **In the app:** one to three clips or stills, each with an h3 of two to four words above it, no body under it.
3. **The details:** the old bullet points, cut to two to four short facts (12 words or fewer each). This is for readers who want them, and for search.
4. **Keep exploring:** Previous and Next as text cards (icon, name, line). No pictures.
5. **Closing band:** "Try <Tool> on your iPhone.", the price line, the status.

Fact lines: "Free on every plan." for every tool, with these exceptions: Full take "Free takes are up to 9 minutes. Pro records longer." Trim "Free saves in 720p. Pro saves in 1080p." Day 1 vs today "Free saves in 720p. Pro saves in 1080p." Listen "Free on every plan. The AI voice comes with Pro."

### 8.2 The 12 tools

"Clip" means a real recording as in 6.1. The hero clip's poster is also the tool's card on the Tools page and in Keep exploring (no separate picture).

| Tool | Hero | In the app | Still, and why |
|---|---|---|---|
| **Listen** | Clip: H1 (reused), the word highlight moving through two sentences | Clip "Start anywhere": a tap on sentence 6 moves the highlight there. Clip "The AI voice, with Pro": the voice sheet, accents listed, a voice chosen, the chip changes name | Still "Make AI voice": the confirmation with the credits and "Your script is sent to our server." (nothing moves; it is a sheet to read) |
| **Split take** | Clip: S2 (reused) | Clip "Redo one sentence": swipe back to sentence 2, Record again, Stop, the dots stay. Clip "Finish": Finish, "Putting your video together", the joined take playing | none |
| **Full take** | Clip: H2 (reused) | Clip "Countdown": 3, 2, 1, recording starts. Link card to Thumb scroll (its clip) | Still "Pause on silence": the simulator's microphone is silent, so the script waiting for a voice cannot be recorded; a still with the setting on is honest |
| **Thumb scroll** | Clip: recording, the knob held (it turns white), slid down, the script moves back two lines (down goes back, up reads ahead: TEL-14, `ThumbScroll.swift`; corrected 2026-12-17), let go, the script carries on | none (the hero says it) | none |
| **Dual camera** | Clip: the Edit page's Layout bar, Window in a corner, then another corner, then Split, the preview changing each time | none | Still "Recording with two cameras": the street full screen and the face in a window. Both cameras are still photos on the simulator, so a recording would show two frozen pictures |
| **Trim** | Clip: the start handle dragged, the "0:02.3" tag, let go, "Trimmed" with Undo | Clip "Share it": S4 (reused) | none |
| **Cover** | Clip: scrub the film strip to a moment, the text "My first video" appears, the style changes Band, Block, Outline | none | Five stills "Text styles": the five style crops side by side (`tools-cover-style-*-picture.png`). A row of pictures compares styles at a glance; a clip would show one at a time |
| **Captions** | Clip: S3 (reused) | Clip "Style them": the Customize sheet, the style changing, the caption on the preview changing with it | Still "Said something else?": the difference card with "Use what I said" (it has to be read, and nothing moves) |
| **Frame** | Clip: Frame open, 9:16, then 1:1, then 16:9, the preview reshaping, a pinch to zoom | none | none |
| **Overlay** (was B-Roll) | Clip: the take plays; at its block on the overlay lane the street photo covers the take, then leaves | Clip "Place it": the block's end dragged longer on the track | none |
| **Day 1 vs today** | Still: Day 1 and Day 30 in split screen | none | Hero and Keep: still. Two takes of still photos, so a clip would play two frozen faces; the comparison is the point, and a picture shows it best. Still "Keep your Day 1": the "Keep a Day 1 video?" prompt |
| **Storage** | Still: the Storage page, the space Sayfie uses, takes largest first | none | Still: a list of numbers; nothing in it moves in a way that explains more. Still "Pick and delete": one take selected, the Delete bar |

Count: 15 clip files in total on the site (H1, H2, S2, S3, S4 and 10 tool clips), about 10 stills. No tool page loads more than three clips.

### 8.3 Tools page (`/tools/`)

- h1: **Every tool is free.**
- Line: **Listen, record, edit and keep your videos, all on your iPhone.**
- Status: **Coming soon on iOS**
- Three groups (as the menu, 4.3), each a heading and a grid of cards: the hero poster, the tool's name, its line. Whole card is the link.
- Desktop with a mouse: hovering a card plays its hero clip (loaded on hover, never before). Phone and touch: posters only. This keeps the page at 12 posters instead of 12 clips.
- The "Free and Pro" block shrinks to one line and a link: **Pro adds the AI voice, 1080p saves and longer takes.** / **Compare Free and Pro**
- The privacy band stays, with the PRV-1 words.
- Closing band: **Ready to say it on camera?**

---

## 9. Pricing

### 9.1 What changed (sources)

- Pro is a subscription, monthly or yearly, no lifetime; a 1-month free trial, once per Apple ID; yearly is 10 times monthly ("2 months free" where that holds). SAYFIE.md 9.6.
- Pro adds: the AI voice in Listen (300 credits a month, about 30 minutes; the trial 50), saving and sharing in 1080p including every take already recorded, takes longer than 9 minutes. Everything else is free. SAYFIE.md 9.2, LIS-11.
- **4K is not in the app.** SAYFIE.md 9.2 plans 4K for a take recorded in 4K, but the app's Get Pro says "Save and share in 1080p, including every take you've already recorded" (`GetProCopy.swift`, `main` and `ai-voice-round-1`), `notes/product.md` says 4K is not in code, and the site's own rule is "if it slips, the site drops it". **This page leaves 4K out** (question 3).
- The app reads prices from the App Store only and never shows a typed price (SAYFIE.md 9.3). Indonesia is Rp 49,000 a month; about ten storefronts are set by hand at about US$3.99, and that list is still open (9.6).
- When Pro ends nothing is taken away; AI audio already made keeps playing (9.4).

### 9.2 Structure and words

**Hero**

- h1: **Free, with every tool.**
- Line: **Pro adds the AI voice, 1080p saves and longer takes. Try it free for 1 month.**

**Two plan cards**

Free
- Name: **Free**
- Price: **$0** (no "forever": the 9.4 promise is that nothing free is taken back, said in the FAQ)
- **Every tool, with no watermark**
- **Listen with the iPhone voice**
- **Unlimited scripts and takes**
- **Takes up to 9 minutes**
- **Save and share in 720p**

Pro
- Name: **Pro**
- Price (recommended, question 2): **Monthly or yearly** / small: **Your price is shown in the App Store, in your currency.**
- Trial line: **1 month free. Then it renews unless you cancel.**
- **Everything in Free, plus:**
- **A natural AI voice reads your script in Listen, about 30 minutes a month**
- **Save and share in 1080p, including every take you've already recorded**
- **Record takes longer than 9 minutes**
- Status: **Coming soon on iOS**

If the founder chooses to print US prices: **US$3.99 a month or US$38.99 a year** with **US prices. The App Store shows yours in your currency.**, and "Yearly: 2 months free" may be added for the US only.

**The comparison table goes.** With every tool free on both plans, the table repeats "yes, yes" for 15 rows; the cards already show the four differences.

**FAQ (new and changed)**

1. **Is Pro a subscription?** Yes. Pro is monthly or yearly, paid through the App Store. You can cancel in your Apple ID's subscriptions, at least 24 hours before it renews.
2. **Is there a free trial?** Yes. Pro is free for 1 month, once per Apple ID, with about 5 minutes of AI voice. If you allow notifications, Sayfie reminds you 3 days before it ends. Then the plan you chose starts, unless you cancel.
3. **What does Pro add?** The AI voice in Listen, saving and sharing in 1080p, and takes longer than 9 minutes. Every tool is free without it, with no watermark.
4. **How does the AI voice work?** A natural AI voice reads your script in Listen, in the voice and accent you pick. Pro includes 300 credits a month: 1 credit is 100 characters of your script, about 30 minutes of audio in all. The audio stays on your phone.
5. **What leaves my phone?** Your voice and your videos never do. When you tap Make AI voice, your script's text is sent to our server to make the audio. Our Privacy Policy names the voice provider and what it keeps. (links to `/privacy/`)
6. **What happens if I cancel?** Pro stays on until the end of the period you paid for. Everything you made stays: AI audio keeps playing, and long takes stay whole. New saves go back to 720p.
7. **Will a free tool ever move to Pro?** No. What is free now stays free. (SAYFIE.md 9.4)
8. **Can I get a refund?** Apple handles every payment, so refunds go through Apple, at reportaproblem.apple.com. (unchanged)
9. **I have a new iPhone. How do I get Pro back?** Sign in with the same Apple ID, open Sayfie and tap Restore Purchases. (unchanged)
10. **Is there a watermark on Free?** No. There is no watermark on any plan. (unchanged)
11. **Does Pro carry over to Android?** No. Pro bought on iPhone, through the App Store, doesn't unlock Android.
12. **Which phones does Sayfie work on?** iPhones with iOS 18 or later. Android is coming. **[VERIFY the minimum iOS at launch]**

Removed: "Do new Pro features cost extra?" (folded into 9.6's "every Pro capability while it runs", not worth a question) and "Will there be paid extras later?" (LIS-11 keeps paid credit top-ups open as a later option, so the old "No" answer could become false).

**Closing band:** **Start free today.** / the new price line / status.

### 9.3 Site-wide sentences that change with it

- `site.priceLine`: **Every tool is free. Pro adds the AI voice, 1080p saves and longer takes.**
- `site.promise`: **Your voice and your videos stay on your phone. No account needed. No tracking.** (PRV-1)
- The same build must change `terms.astro`, `help.astro`, `about.astro`, `privacy.astro`, `press/Boilerplate.astro` and every tool page that says "$19", "4K", "B-Roll" or "No account." (all found by text search on `sayfie-marketing` `main`), and `test/words.spec.ts`, which today fails on "cancel anytime" and "Pro monthly", words the subscription now needs.

### 9.4 Pricing wireframe (390)

```
+------------------------------+
| header                       |
+------------------------------+
| Free, with every tool.       |
| Pro adds the AI voice, 1080p |
| saves and longer takes. Try  |
| it free for 1 month.         |
| .--------------------------. |
| | Free            $0       | |
| | - Every tool, no water.. | |
| | - Listen, iPhone voice   | |
| | - Unlimited scripts ...  | |
| | - Takes up to 9 minutes  | |
| | - Save and share in 720p | |
| '--------------------------' |
| .--------------------------. |
| | Pro    Monthly or yearly | |
| | 1 month free. Then it    | |
| | renews unless you cancel.| |
| | Everything in Free, plus:| |
| | - AI voice, ~30 min/month| |
| | - 1080p, every take      | |
| | - Takes over 9 minutes   | |
| | (Coming soon on iOS)     | |
| '--------------------------' |
| Your price is shown in the   |
| App Store, in your currency. |
+------------------------------+
| Questions about plans        |
| [+] Is Pro a subscription?   |   each question a 48 px row
| [+] Is there a free trial?   |
| ...                          |
+------------------------------+
| closing band, footer         |
+------------------------------+
```

---

## 10. Edge cases

| Case | What the visitor sees |
|---|---|
| Before launch (`appStoreUrl` null) | Every app action reads "Coming soon on iOS" or "Coming soon to the App Store", styled as a status: not focusable, no hover, no pointer cursor, contrast 4.5:1 or more. No button on the site leads nowhere |
| After launch | The same places read "Download on iOS" / "Get the app" and the App Store badge; the tests switch by themselves (`test/support/app-store.ts`) |
| Clip still loading | The poster, which is the clip's first frame, so the start of playback is invisible. No spinner |
| Clip fails | The poster stays; no Play button; no message |
| Reduced motion, Low Power Mode, Save-Data, 2G | Posters with a Play button (section 7); How it works waits for taps |
| JavaScript off | Posters; How it works as a plain list of four steps |
| Text zoom 200%, 320 px wide (WCAG 1.4.4, 1.4.10) | The h1 wraps to four lines; How it works' segments stay one row; the phone menu scrolls; nothing is cut off and nothing scrolls sideways |
| Phone in landscape | Treated as under 1024: the phone layout, the stage at most 70% of the screen's height so its Pause button stays visible |
| Keyboard | Visible focus on every link and button; Tools menu and How it works' tab list work with Enter, Space, arrows and Escape; skip link to the main content |
| Screen reader | The clips' `aria-label`s; How it works announces "Step 2 of 4, Record"; the status reads "Coming soon on iOS" as text |
| A visitor in Indonesia, India or Brazil on mobile data | First screen under 350 KB; clips only as they near; Save-Data honoured on Chrome for Android |

---

## 11. Accessibility checks on the brand colours

Computed with the WCAG formula, on the site's tokens:

| Pair | Ratio | Use |
|---|---|---|
| Text `#33302A` on paper `#F7F4ED` | 12.0 | body |
| Text-2 `#57534A` on paper | 7.0 | lines under headings |
| Text-3 `#6F6A5F` on paper | 4.9 | small facts, fine at 14 px and up |
| Accent text `#8A5D12` on paper | 5.2 | current page in the nav, links |
| Ink `#2E2008` on saffron `#F0B449` | 8.5 | the highlight, the closing band |
| White on saffron | 1.85 | **never**: no white text or icon on saffron |
| White icon on black at 60% over a video | about 6.7 | the Pause button |

Touch targets: every link, button, tab and menu row at least 44 x 44 px; the How it works segments get a 44 px tall hit area even when drawn thinner.

---

## 12. Open questions for the founder

1. **The short line under the tagline.** Recommended: "Practise your English script, then record your video." It names English, practice and video in 8 words; the provisional "Practise your English script. Record it. Post it." never says "video".
2. **Does Pricing print a price?** Recommended: not yet. Say "Monthly or yearly", "1 month free" and "Your price is shown in the App Store, in your currency" until the list of hand-set storefronts is final (SAYFIE.md 9.6 leaves it open), because a US$3.99 on the page is wrong for an Indonesian visitor, who pays Rp 49,000. Print the US prices once that list is fixed.
3. **4K on the site.** Recommended: leave it out until the app saves in 4K. The app's own Get Pro says 1080p only, and the site may only claim what the app does.
4. **How it works as a story player (pattern C), with Split take as step 2's clip.** Recommended: yes to both. C is the one pattern that is the same at 390 and 1440 and loads one clip at a time; Split take is the differentiator of SAYFIE.md 5.4, and the step's line still says "or in one go".
5. **Step 1 reuses the hero's Listen clip.** Recommended: yes, it saves about 250 KB and one recording, and the repeat sits one scroll apart. The alternative is a second Listen moment (sentences 6 and 7, "Here is one small tip for you.").
6. **All 12 tools in a text-only menu in three groups, and B-Roll renamed Overlay with a new URL.** Recommended: yes. Pictures were why three tools were hidden; as text, all fit, and the groups teach the order of the app. The lavender Thumb scroll tag question also goes away if tool colours leave the menu.

---

## 13. Notes for Gilfoyle (not for the founder)

- **The app's privacy words are behind the spec.** `PrivacyPromise.swift` still says "Your voice, your videos and your scripts stay on your phone. No account. No tracking." on `main` and on `ai-voice-round-1`, and `PrivacyPageCopy.swift` says "Sayfie has no server and never sends them anywhere." Both contradict the AI voice. If the site ships PRV-1's new words first, site and app disagree.
- **Get Pro still counts minutes.** `GetProCopy.swift` says "30 minutes of new audio a month" and "The trial includes 5 minutes"; LIS-11 is credits (300 and 50). The site says "about 30 minutes" and "about 5 minutes" so it holds either way.
- **`tools/b-roll.astro`'s meta description says "Part of Pro."**, which has been false since 2026-12-04.
- **`notes/context.md`** still says "the founder does not want AI voice services", against the decisions of 2026-12-13 to 2026-12-16. Whoever owns it should update it before marketing copies it.
- **Darkness** is record 0025's black layer (`Darkness` in `TextSize.swift`), not TEL-5 (TEL-5 is the reading marker), in case the record of 2026-12-17 is cited.

## 14. What I could not verify

- How the Split take bar looks after #200 and #201 on the day of recording; the storyboard describes only Record, Stop and the next sentence.
- That the word highlight runs with `-fakeAIVoice` on the simulator (the fake times words evenly, so it should).
- Whether `-fakeCamera` frames and Darkness 0.85 read well in a video at 720 px; to check on one frame before recording.
- The real weight of a recording of the app (only a stand-in was measured).
- How Workers static assets serve a permanent redirect for `/tools/b-roll/` without a `main`.
- Whether the content security policy already allows `media-src 'self'`.
- The minimum iOS version at launch (iOS 18 in `notes/product.md`).
- The voice provider's retention wording for the Privacy page (LIS-8, LIS-16): this document only links to it.
