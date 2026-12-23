The design of the sayfie.app redesign, for the founder's approval before any build: what changes, why, what was decided and by whom, what is built in which order, and what is left to the builder.

# Site redesign: the design (2026-12-17, the light page with the dark ending)

Written by Gilfoyle. Status: **approved by the founder on 2026-12-17** ("ok setuju"); the build runs round by round, the plans are in `repo/sayfie-dev-progress/docs/plans/site-redesign-round-*-site.md`. Related: [[ux]] (every word, storyboards, the 12 tools), [[spec]] (section 12 is the single source: tokens, header, Download, hero, videos, banner, pages), [[tool-pages]] (the words of the 12 tool pages), [[directions]] (the ten design rounds), [[decisions]] (2026-12-17), [[site-screens]] (how the current screens were made).

Pictures: `exports/r10-home-1440.png`, `r10-home-390.png`, `r10-first-screen-1440.png`, `r10-banner-footer.png` and `exports/parts/r10-*.png` (round 10: the straight edge, the banner in three lines, the tilt rising to the right, on every page; Pricing, Tools and the Thumb scroll tool page at 1440 are in `exports/parts/`). The `exports/r9-*.png` pictures still show the old tilt and the old banner. Mockup sources in `mockup/` (`home-10.html`, `pricing-10.html`, `tools-10.html`, `tool-thumb-scroll-10.html`, `r10.css` on `r9.css`). The hero's video, as a draft: `hero/draft/` (the second cut, built by `hero/build-loop.sh`; the first cut is kept in `hero/draft-v1/`).

This is the third direction of 2026-12-17. The morning's design was light ("direction A, the paper stage"); after stability.ai the founder made the whole site dark; then the founder turned it over: the page is light and only its ending is dark. What the earlier rounds settled still holds and is kept below: stability.ai's structure (a first screen as tall as the window, a large video on the right, sections in a column, the header without a ground, the banner), the track, the globe, the words, the clips.

## 1. Why

- The home page holds too many words and too much information. It should show how simple Sayfie is.
- Sayfie is about making video, so the site should show video more than pictures, except where a picture fits better.
- Every screen on the site dates from 2026-12-02 and the app has changed since (the Edit page, Split take, Export, Listen with the AI voice).
- Pricing is wrong: it still says "$19 once, not a subscription". Pro has been a subscription with a 1-month trial since 2026-12-13, and the AI voice is not on the site at all.
- The look: stability.ai's structure, with a large video on the first screen, on a light page that ends in a dark block (the founder, 2026-12-17). The light page carries the logo's cheer; the dark ending and the dark app screens give it weight.

## 2. Goals, non-goals, what would make it a failure

**Goals**

1. A visitor on a phone understands in about ten seconds what Sayfie is, then sees how it works without reading.
2. Home is four parts and the footer: header, the hero with its video, "From script to video", the banner.
3. Tool pages explain with one short clip instead of five bullets.
4. Every word about price, Pro, privacy and tool names matches the app and `SAYFIE.md` today.
5. The site stays light to load: clips cost about what today's pictures cost, and the hero's video is the one larger file, with a ceiling (section 6).

**Non-goals**

- No change to the brand (logo, saffron, the two fonts) and no new brand colour. The mark appears only on its saffron tile: no black, white or one-colour variant (the founder).
- No new pages and no new blog posts. Blog, Help, About, Contact, Press, Privacy, Terms, Android waitlist and 404 get the new shell (header, footer, tokens, type, banner) and corrected words, not a new layout.
- No analytics, no counters, no cookies, no storage, nothing loaded from another origin. These rules stay as they are in `sayfie-marketing/CLAUDE.md`.
- No Android page beyond what exists.
- No change in `sayfie-app` (the stale privacy and Get Pro words found there are listed in section 9 for a separate round).

**Failure even if it works**

- A clip that shows an app screen that no longer exists, or a phone screen in any picture that is not the real app.
- A page that feels heavy on a phone on mobile data.
- A made-up proof (view counts, comments, a platform's logo) anywhere on the site.
- A claim the app does not keep (4K, a typed price that is wrong in the visitor's country).
- A video that moves forever with no way to stop it.

## 3. Approaches considered

| Approach | What it is | Trade-off | Outcome |
|---|---|---|---|
| Light page, dark ending | stability.ai's structure on paper (`#f7f4ed`): the hero and the sections light, one dark block (`#1e1e1e`) holding the banner and the footer | The logo's cheer is back and the dim room and the dark app screens sit in a clear frame; the hero's video no longer melts into the page, it is a panel with an edge | **Chosen by the founder** (2026-12-17, the last word) |
| Dark site, after stability.ai | Charcoal page, a header with no ground, a large video filling the right of the first screen, sections in a 1200 px column, saffron as the one accent | Shows video at its best and matches the app's dark screens; the whole site turns dark, and the cheer rests on saffron alone | Chosen, then turned over: its structure stays, its colours do not |
| Light A, the paper stage | Light page, phones on saffron stages, ink outlines and stickers | Cheerful; the dark app screens need a frame, and the video never fills the screen | Chosen first, then replaced; its saffron stages and ink outlines are back in How it works, Pricing and Tools |
| How it works V1, the track | The Edit track across the page with a timecode ruler; the stage under it shows the active step | Looks like the product; simpler to build | **Chosen by the founder** |
| How it works V2, four stops | One stage, four cards on a loop | More playful; reads 1, 2, 4, 3 on the bottom row | Dropped |
| Hero H-1, two phones | Listen and Full take as two phones on a dark panel | Real screens, light files; not "a large video filling the right" | Dropped |
| Hero H-3, the landscape take | The app's landscape Full take without a phone frame, edge to edge | A real recording; no phone has that shape, so the picture must be assembled | Chosen by the founder, then simplified into the scene below |
| Hero, the scene | A few seconds of Tim seen from behind, recording himself with Sayfie on a phone on a stand, in a loop | Says "you, recording yourself" at a glance and is one calm picture; the scene is generated, so only the phone's screen is the real app | **Chosen by the founder** |
| Header N-1 / N-2 | Everything in one group in the middle / logo left, links centre, Download right | N-1 puts the logo mid-screen; N-2 is the settled pattern | **N-2, chosen by the founder** |
| Clips as drawn animation | Illustrated instead of recorded | Not the real app | Dropped. App clips are recordings of the real app with the still photo |

## 4. What was decided

**By the founder**

1. A full visual redesign with stability.ai's structure. The page is light (the hero and From script to video); its ending is dark, about `#1e1e1e` ("kita balik", the last word, replacing the charcoal page of the same day). Sections below the first screen keep a maximum width.
2. Home: the hero video, then "From script to video" (also video), then the banner, then the footer. The hero's paragraph and the four feature blocks leave Home; tool pages carry the detail.
3. The hero's video: Tim recording himself with Sayfie, seen from behind (the back of his head and his hand), the phone upright at the left-centre of a wide frame, the same room. A few seconds, in a loop, light on the page. The text on the left is not large: the headline and one line, nothing else.
4. Header: logo left, Tools and Pricing in the centre, Download right, no ground (N-2).
5. "Coming soon" becomes a **Download** button that cannot be pressed yet. No "coming soon" pill. On desktop the hero has no Download; on a phone it has.
6. How it works is the most important section. It is V1, the track, in its light form (r5-B).
7. Step 4, Post it, does not show the app. It shows the user's video spreading across the world: the dark globe with saffron dots.
8. The banner before the footer: a simple animation that puts the audiences first, centred, in three lines read from the top (the founder, round 10): "Let's go," above the box, the audience in the saffron box, and under it "Say what you wanna say. To the world!". The tagline is small there: only the box is a saffron field. The privacy line leaves the banner. The banner and the footer are the page's dark ending, and its top edge is straight (the founder, round 10: "ujung atas bukan rounded harusnya").
9. "To the world." in the hero's headline is tilted a little, rising to the right: the left side lower, the right side higher, `rotate(-1.5deg)` (the founder, round 10c: "miring ke atas bukan ke bawah"). Today's site tilts it the other way (`rotate(1.5deg)` in `Hero.astro`); that is not kept. The saffron box and "To the world!" in the banner tilt the same way.
10. No Pause button on any video.
11. Tool page pictures become short, light clips: recordings of the real app with the still photo behind the camera and the screen made darker, so the script leads.

**By Gilfoyle, shown in the mockups and open to correction**

1. One short line stays under the tagline: "Practise your English script, then record your video." (`SAYFIE.md` 5.4: the tagline never stands alone.)
2. **The phone's screen in the hero is the real app.** The scene is generated; the Full take clip is laid over the phone's screen before the file is encoded. For that to hold, the scene has a locked camera, the phone on a stand facing the lens, and small movement only.
3. **No visible Pause, but every moving thing can be stopped.** A click or tap on a video pauses and resumes it; Space and Enter do the same on keyboard focus; reduced motion shows stills. No text hint is drawn; the focus ring and the accessible name carry it (`spec.md` 12.5).
4. The dead Download button is a real button marked unavailable, and says "Coming soon on iOS" on hover, focus or tap, so a press is answered.
5. One large saffron field per page (Home: the How it works stage; Pricing: the Free card; Tools: the wall of 12 names; a tool page: the clip stage). The Pro card is dark (`#1e1e1e`, the ending's colour) with a saffron edge: a light Pro card would be a weak white box beside the saffron Free card.
6. Listen leaves the hero (the founder asked for a simple scene); it is step 1 right below. Split take is step 2's picture.
7. "Darker" in the app clips is the app's own Darkness setting raised while recording, not a filter on the clip.
8. Step 4 uses the app's real output (Tim's take with its captions) as the tiles. No platform logo or look-alike screen, no view counts, comments, usernames or invented viewers. The step's line is "Share your video with the world."
9. Pricing prints no price figure ("Monthly or yearly", "Your price is shown in the App Store, in your currency.") and no 4K, until the storefront list is final and the app saves 4K.
10. The Tools menu is text only: 12 tools in three groups (Practise and record, Edit, Keep). B-Roll is named Overlay everywhere, with a redirect from the old address.
11. Day 1 vs today, Storage, Dual camera's recording and Pause on silence stay still pictures.
12. The footer's small "Coming" tag beside Android stays: it says where Android is, and is not the app's status pill.
13. The privacy promise moves to the footer as one small line under the logo, on every page. It left the hero's fact line and the banner on the founder's word; it does not leave the site's first page altogether, because it is the reason a shy speaker dares to try.
14. Grain sits on the dark block only. (The rounded top corners Gilfoyle chose for the block in round 9 were turned down by the founder in round 10; the edge is straight, decision 8.) In the banner the audience words stay lower case, because they continue the sentence after "Let's go,"; the row of six chips under the box is gone, three lines carry it; "To the world!" is saffron text, tilted, with no box.
15. The hero's video is a panel with a hard edge that starts under the header and reaches the window's right edge. It does not fade into the paper: a dim room turns grey when faded to a light ground.
16. How it works keeps r5-B's ink outlines and hard shadows as approved, although the hero above it is flat.
17. taste-skill is used for its rules and its checkers against localhost only. Its fonts, assets, runtime and download scripts are not used.

**Still open (the founder)**

- Nothing. The round 10 pictures (10c: the tilt turned) and this document were approved on 2026-12-17.

**Settled by the founder on 2026-12-17, after round 10b:** the hero's video is accepted as it is in `hero/draft/` ("video sudah oke"): the 768p scene, Tim from behind and a little to the side, the cheek moving slightly, the hand in several beats. No further generation; 7 credits stay unspent. The box says "creators", not "content creators".

## 5. The pages

Words are in `ux.md` and `tool-pages.md`, measures and states in `spec.md` section 12. In short:

- **Header (every page):** no ground, over the top of the page, scrolls away. Logo left, Tools (with its count) and Pricing in the centre, Download right. The open page's link is dark saffron. Under 1024 px: logo and a menu button; the menu is a full-screen sheet of text with Download at its end.
- **Home, first screen:** as tall as the window. Left: the tagline with "To the world." on a tilted saffron ribbon and the short line (and Download on a phone). Right: the hero's video as a panel from under the header to the window's right edge, its left corners rounded. On a phone: words first, then the video inside the page's margins, all corners rounded. One 1280 px file serves every width: the video covers the panel with the frame's x 23% pinned to the panel's left edge, so the phone is always in view (`spec.md` 12.4).
- **From script to video (V1):** a ruler and four blocks (Listen, Record, Add captions, Post it) on the paper ground. The saffron stage under it shows the active step: steps 1 to 3 a phone playing that step's clip with the step's sentence beside it, step 4 the dark globe. Under 1024 px: the blocks shrink to numbers, the sentence sits above the stage. How it behaves is in 5.1.
- **Banner and footer (every page):** one dark block (`#1e1e1e`) across the window, meeting the paper on a straight line. The banner, centred, in three lines: "Let's go," in ivory, about three quarters of the box's size (the founder, round 10b: larger); one audience in a tilted saffron box, the biggest thing there, the audience changing every 2.2 s (language learners, teachers, creators, founders, job seekers, shy people); then the line "Say what you wanna say. To the world!" (22 to 35 px, a little larger since round 10b) with "To the world!" in saffron text, tilted; one line from 1024, two below it, broken between the two sentences. Each line is centred on its own, so only the box's width changes with the word. No button, no chips; reduced motion shows one word, still; a screen reader hears one sentence that names all six audiences (`spec.md` 12.6). Under a hairline, the footer: the logo, "Sayfie: English on Camera", the privacy promise in one small line, the three link columns.
- **Pricing:** "Free, with every tool." and two cards (Free in saffron with $0, Pro dark with a saffron edge), twelve questions, the banner. No comparison table.
- **Tools:** "Every tool is free.", the 12 names as jump links on the saffron wall, then 12 cards in three groups. On a desktop with a mouse a card plays its clip on hover; on a phone cards are pictures only.
- **Tool page (12 pages, one template):** the tool's tag, a two-line headline, one line, one fact; the clip on a saffron stage, in view on the first screen at 390; up to four facts; Previous and Next; the banner. A second picture ("In the app") only where `ux.md` 8.2 lists one.
- **Other pages:** the new shell and corrected words (section 7); their layout unchanged (5.2).
- **Width:** every section sits in a 1200 px column. Only the hero's video and the dark ending reach the window's edges.

### 5.1 How it works, at its edges (Gilfoyle's calls; they replace `ux.md` 5C where the two differ)

- **Order:** 1, 2, 3, 4, then 1 again, while the section is in view. Out of view it stops and starts again from the step it was on.
- **Each step's length** is its clip's length (6.0, 7.5, 6.0 s). Step 4 has no clip: its animation runs 1.6 s and the end picture holds, 5.0 s in all, as the ruler shows. The active block fills over the step's length, driven by the clip's time for steps 1 to 3 and by a timer for step 4.
- **Picking a step** (click, tap, arrow keys) shows that step, plays it once and stays on it: moving on by itself stops. A click or tap on the stage, or Space, starts it moving on again from that step. This lasts for the page view, in memory only.
- **Stopping it:** a click or tap on the stage pauses everything in the section; the same again resumes. The pointer resting on the stage does not stop it (the stage fills the screen).
- **Reduced motion, Low Power Mode, Save-Data:** nothing moves by itself. Each step shows its poster; step 4 shows its end picture; a click or tap plays the step once.

### 5.2 The other nine pages and the shared parts (Gilfoyle's calls)

- Every page takes the tokens of `spec.md` 12 (paper page, dark ending), the header, the banner, the footer, the Button as drawn there, the question list as on Pricing (Help uses it) and the page hero in the new type scale. The ribbon stays on a page's headline; long text (Blog, Privacy, Terms) is ink on paper at the reading width it has today.
- Today's tokens are replaced by those of `spec.md` 12. `PrivacyBand` is removed: the footer carries the promise. `Feature.astro` goes with Home's feature blocks.
- No mockup exists for these pages. Round 2's pull request carries a screenshot of each at 390 and 1440, which is where the founder sees them.

### 5.3 After launch (Gilfoyle's call)

Both states are built now, as today: `site.appStoreUrl` decides, and the tests cover both. With a link set, every Download button becomes a link to the App Store in the same place, look and size, and its "Coming soon on iOS" hint is gone. No Apple logo on a button (the site's rule); the footer keeps Apple's own badge component as it is today.

## 6. Clips

**The app clips**

- **What:** 15 clip files for the whole site and about 10 still pictures (`ux.md` 8.2, `spec.md` 9). Home uses three in "From script to video" (Listen, Split take, Captions) and the Full take clip inside the hero's scene. Step 4 is a CSS and SVG animation of still pictures, not a clip. The Export clip (S4 in `ux.md` 6.6) is still recorded: Trim's page uses it.
- **How they are made:** an XCUITest probe drives the app in the iPhone 18 Pro simulator while `simctl io recordVideo` records. Storyboards with launch arguments are in `ux.md` 6.
- **Who and where:** Gilfoyle (Claude Code) runs the session. The probes are kept under `design/site-redesign/probes/`, one file per clip with the command that made it, copied into `sayfie-app`'s UI test target for the session and removed after it. Nothing is committed to `sayfie-app`.
- **Also shot in that session:** the Press kit's four screenshots and its zip, and `public/sayfie-share.png`, because they show the same stale screens.
- **When:** in one session after `ai-voice-round-1` merges into `sayfie-app` `main`, because Listen changes with it and this Mac runs one `xcodebuild` at a time. Until then the build uses the 2026-12-02 screenshots as posters and has no clips; the layout, the words and the playback script do not wait.
- **Weight:** 4 to 8 s, 720 px wide, no audio track; sources AV1, HEVC, H.264; a poster (the first frame) shows first; a clip's sources are attached when it nears the screen and it plays only in view. Budget per clip 300 KB in HEVC, 400 KB in H.264, poster 40 KB. Measured on a stand-in: 177 KB AV1, 258 KB HEVC, 379 KB H.264; today's hero picture is 180 KB.

**The hero's video**

- **What it is:** one file, about 6 s, no sound, looping. A generated scene (the room, Tim from behind, his hand, a phone on a tripod) with the real Full take screen laid onto the phone's screen before encoding (`spec.md` 12.4). It starts still and ends still (the founder, round 10): Tim sits still for most of a second, his head moves, his hand makes one movement, he comes back to rest, and the script on the phone scrolls all the while.
- **How it was made (2026-12-17):** HeyGen Video 1, reference-to-video with the photo of Tim's room as the reference, 16:9, 5 s, through the connection on the Mac mini (Gilfoyle never reads or stores a key). Four tries at 5 plan credits each; 7 credits are left. Try 4 is used: a locked camera, the phone sharp on a tripod at the left-centre with a black screen, Tim blurred at the right, his hand lifting once. In tries 1 and 3 the phone was too small; in try 2 the phone was large but Tim faced away from it.
- **What Gilfoyle did to it (the second cut, `hero/build-loop.sh`):** removed a white globe the model drew beside the lamp. Kept the whole clip, which already runs in the order the founder asked for: frames 0 to 17 still, the head from frame 20, the hand from 45 to 92, at rest again from 113. The last pose is not the first one (the head sits a little differently), so 16 in-between frames, motion compensated and eased, carry the last pose back to the first: the loop is 140 frames, 5.83 s, and its last frame flows into its first with no cut and no fade. The first cut (`hero/draft-v1/`) had dropped the still start and faded the last half second into the first, which ghosted Tim for that half second.
- **The phone's screen:** the real Full take screenshot, with its script scrolling. The script was lifted off the screenshot, and six of its lines ("I practise one sentence at a time. First I listen, then I say it, then I record it.") repeat as one period; the text moves exactly one period (630 px of the 1206 px screen) per loop, so it is in the same place at both ends. The window fades at the top and the bottom as `TeleprompterTextView` does. The camera picture behind the script is darker than in the screenshot (the founder, round 10b: darker, unless the character moves inside the recording too): the app's Darkness at 0.95 where the screenshot was taken at about 0.85, so the still face keeps a third of its light and is nearly gone, while the script, the timer and the buttons keep theirs. This is a stand-in: in round 6 the recorded Full take clip replaces it, recorded with a script that repeats, at Darkness 0.95, and cut to exactly one period. The timer on the screen stays at 0:07 in the stand-in; in the recording it will jump back at the loop, which is 1 px tall in the frame.
- **How the seam was checked:** measured, not watched in a browser. Between the last frame and the first, the mean change in the encoded file is 1.1 of 255 levels and the mean brightness differs by 0.16; the busiest frames inside the clip change by 2.9. What differs at the seam is the encoder's texture and one step of the scrolling text.
- **Its limits:** the master is 1344 x 768, the model's default, so on a 2x desktop screen the panel draws it at about 2.7 times its size and it is soft. The phone's screen is 98 x 216 px in the master: at 1440 it reads as the recording screen with the script over the camera, at 390 only as a phone recording on a tripod. At 1024 Tim falls outside the panel; the phone stays. Tim is seen from behind and a little to the side. A 1080p run or a closer framing costs credits and was not tried.
- **Weight, measured at 1280 wide:** H.264 212 KB, HEVC 126 KB, poster 44 KB (the first cut was 173 and 99 KB: the loop is longer and the text moves). The ceiling stays 1 MB for the desktop file, 500 KB for the phone cut, 80 KB for the poster. The poster is what the page paints first; the video's sources attach after it.
- **If the founder does not accept the scene:** another try, or a still picture of the same scene with only the phone's screen moving. The page's layout does not change.

**Playback rules** (`spec.md` 12.5, replacing `ux.md` 7 where the two differ): no visible Play or Pause button anywhere. A click or tap on a clip pauses and resumes it, Space and Enter on keyboard focus; a paused state lasts for the visit, in memory only. No autoplay under reduced motion, in Low Power Mode or with Save-Data: the poster stands in. Clips and the banner run only in view. Without JavaScript the posters and the banner's six chips show.

## 7. Words that change

- Pro: a monthly or yearly subscription, 1 month free, with the AI voice in Listen (about 30 minutes a month), saving in 1080p and takes longer than 9 minutes. Every tool is free.
- `site.priceLine`: "Every tool is free. Pro adds the AI voice, 1080p saves and longer takes."
- `site.promise`: "Your voice and your videos stay on your phone. No account needed. No tracking."
- The app's status: the button says "Download". "Coming soon on iOS" lives only in that button's hint.
- What leaves the phone: the script's text, only when the user asks for the AI voice. Privacy and Pricing say so.
- "B-Roll" becomes "Overlay"; "$19", "not a subscription", the 7-day trial and "4K" go, on every page that carries them (pricing, terms, help, about, privacy, press, tool pages).
- `test/words.spec.ts` changes first: it bans the retired words and stops banning the words a subscription needs ("cancel", "monthly").

**Privacy and Terms.** Both stay drafts under their banner ("Draft. The final text will come after a legal review."); the builder corrects the facts and does not write new legal text beyond them. The facts, with their sources:

- The AI voice sends the script's text to Sayfie's server and to the voice provider, Inworld, only when the user asks for it. Sayfie's server keeps none of it. Inworld may keep the text (`SAYFIE.md` LIS-8 and LIS-16, accepted by the founder on 2026-12-16). The page names Inworld.
- The server stores how much AI voice a subscription has used and a list of refunded purchases, each under a one-way code of the purchase, with no name, email or script (`sayfie-api` record 0005). There is still no account.
- Audio and video never leave the phone unless the user shares or exports them. Apple's voices in Listen send nothing.
- Terms: Pro renews by itself each month or year until cancelled in the App Store's subscriptions; the first month is free once; Apple handles payment and refunds.
- Not yet confirmed in writing: Inworld's retention for our account (`sayfie-api` record 0005, open until its round 5). The page says "may keep" until it is.

**Tool pages.** The words for all 12 pages (headline, line, facts, each clip's accessible name) are in [[tool-pages]], written by the ux-designer against the app as it is on `main` plus the AI voice branch, reviewed by Gilfoyle. A page whose tool changes before round 5 gets its words checked again in that round.

## 8. Build order

One branch per round in `sayfie-marketing`, tests first, `pnpm lint`, `pnpm test` and `pnpm build` green on every commit, one pull request per round, assigned to the founder.

1. **Words and prices.** The word tests, then Pricing's content, the site-wide sentences, Overlay with its redirect, Privacy and Terms. This round fixes what is wrong today and can ship before the new look.
2. **The shell.** Tokens, type scale, the header, the phone menu, the Download button in both states, footer, banner, the Button, the ribbon. Every page gets it.
3. **Home.** The hero (with a poster in place of the video), How it works V1 with the step 4 globe, the playback script, with posters in place of clips.
4. **Pricing and Tools** in the new layout.
5. **The tool page template** and the 12 pages.
6. **Clips.** The recording session, the hero's video, the encoding script, clips and posters in place, weight tests.
7. **Checks.** taste-skill's checkers against the local build, an accessibility pass, the staging deploy on the founder's word.

## 9. Risks

- **The generated scene is a draft from a 768p master**, and its phone is small. It was checked on contact sheets of its frames, not yet inside the built page at every width.
- **A generated picture on a site whose rule is real screens.** The rule is kept where it matters: the phone's screen is the real app. `sayfie-marketing/CLAUDE.md` gets one line saying the hero's room and figure are generated and the screen never is.
- **Pausing by click has no sign.** A visitor who wants to stop a video may not find how. Reduced motion covers those who set it; if testing shows people look for a button, a small one returns on hover and focus only.
- **Three things move on Home** (hero, How it works, banner). Each runs only in view, so at most two move at once.
- **Clips go stale** when the app changes. Every app clip is made by a probe, so it is recorded again, not redrawn; the hero needs only its screen clip laid on again.
- **A silent clip may not explain a sound feature** (Listen). Cheapest test: show the Home clips, muted, to five target users before round 6 ends.
- **Edit page clips show a still, bright face** (Darkness covers the camera screens only). The storyboards put the motion in captions and the playhead.
- **A real recording may weigh more** than the stand-in. Cut a clip shorter before lowering its quality.
- **Autoplay is refused** in Low Power Mode. The poster must tell the story alone.
- **The first screen no longer says "free" or "no account".** On the founder's word the hero is the headline and one line. The promise is in the footer and "free" is the first word of Pricing and Tools; if the five users ask what it costs, one short line returns.
- **The direction changed three times in one day.** The weakest assumption is that this one holds. Round 1 (words and prices) depends on no colour and can be built first; the colours live in one token file, so a fourth turn costs a day, not a rebuild.
- **The hero is flat and How it works is outlined.** The two styles meet on Home. If it reads as a seam in the build, the hero's panel takes the ink outline, not the other way round.
- **Found in `sayfie-app`, outside this work:** `PrivacyPageCopy.swift` says "Sayfie has no server", `PrivacyPromise.swift` holds the old promise, `GetProCopy.swift` counts the AI voice in minutes. The site must not launch saying something the app contradicts.

## 10. Left to the builder

- How the redirect from `/tools/b-roll/` is served by Workers static assets without a Worker script (a `_redirects` file, to be verified on staging).
- The component split in Astro, class names, and how the step 4 tiles travel (keyframes to end positions, or `offset-path`).
- The exact Darkness value (0.80 to 0.90, picked on one frame), each clip's exact cut, 24 or 30 fps per clip within the budget.
- Whether AV1 is worth a third source once real recordings are measured, and the hero's final weight against its ceiling.
- Test names and where the weight test reads the built files.

## 11. Settled after round 2 (the founder, 2026-12-17)

- The Tools button toggles its menu for a keyboard and a tap; a mouse keeps opening it on the way to the button. Built in round 3.
- The footer's links are 44 px tall on a phone (they were 27 px). Built in round 3.
- No eyebrow pill above a page's headline, as the mockup has none. Home's goes in round 3 with the hero; rounds 4 and 5 remove it from the pages they rebuild.
- Round 3's plan (`repo/sayfie-dev-progress/docs/plans/site-redesign-round-3-site.md`) ships the accepted hero video now, not a poster in its place, and lists its other rulings at its end.
