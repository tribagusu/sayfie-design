Home redesign for sayfie.app: round 1 compared direction A "Paper stage" with B "Night studio"; the founder chose A, round 2 made A final and more cheerful with two How it works versions, round 3 carried the style to Pricing, Tools and the Thumb scroll tool page, round 4 moved Home onto the shared stylesheet with How it works V1 and two step 4 proposals, and round 5 applies the founder's four corrections (dark globe, no mark on black, the tilted ribbon) in two Home versions, 5-A and 5-B, round 6 turns Home dark after the founder's stability.ai reference, and round 7 makes the dark site final (header N-2, the Tim scene hero, no Pause buttons, the darker banner) and carries it to Pricing, Tools and the tool page, round 8 lightens the charcoal to #2c2c2c, drops two lines and ends every page in a light paper banner and footer, round 9 turns that round: a light paper body and one dark #1e1e1e ending, round 9b puts the real HeyGen hero scene in, and round 10 straightens the dark ending's top edge and rewrites the banner as "Let's go," / the word box / "Say what you wanna say. To the world!", with [[spec]] (section 12) for engineers.

Related: [[ux]] (copy, wireframes, clip storyboards), [[brand]], the grill summary in `eng/decisions.md` (2026-12-17).

## Files

- Mockups: `mockup/a.html` + `a.css`, `mockup/b.html` + `b.css`, shared `mockup/base.css`. Render with `node mockup/render.mjs` (headless Chrome, one process at a time, a fresh temporary profile per run).
- State frames: `?state=1..4` picks the active step, `?only=how` shows How it works alone, `?menu=1` opens A's Tools menu.
- Exports (`exports/`):
  - `home-a-1440.png`, `home-a-390.png`, `home-b-1440.png`, `home-b-390.png`: full pages (390 at 2x).
  - `home-a-first-screen-1440.png`, `home-b-first-screen-1440.png`: the first 1440 x 900 screen.
  - `home-a-how-it-works.png`, `home-b-how-it-works.png`: the four states at 1440 and at 390.
  - `home-a-menu-open-1440.png`: the text-only Tools menu, open (A only).
  - `overview.png`: both directions side by side, readable on a phone.
  - `parts/`: the single state frames the sheets are built from.

Both use the ux.md 3.2 copy word for word and the same page order: header, hero (alone on screen 1), How it works (screen 2), the closing band with the footer (screen 3).

## A. Paper stage

**Idea.** The site keeps today's warm paper ground, so the black app screens read as objects on a table, and saffron marks only what Sayfie highlights in the app. "To the world." sits in a saffron highlight box, the same mark Listen puts on the spoken word, and How it works is ux pattern C, one stage that plays the steps in turn.

**Tokens** (from the current site's `tokens.css`, nothing new):

- Colour: ground `#f7f4ed`, raised `#fffcf5`, stage tint `#fdf0d9`, text `#33302a` / `#57534a` / `#6f6a5f`, idle step text `#b3ab99`, saffron `#f0b449`, ink on saffron `#2e2008`, ink `#1a1300`.
- Type: Bricolage Grotesque opsz 96, weight 800, for h1 `clamp(50px, 24px + 6.667vw, 120px)`, h2 `clamp(34px, 25.83px + 2.095vw, 56px)`, step words 36 to 60, closing tagline 46 to 100, audience pills 16 to 25. Plus Jakarta Sans for all text: lead 18 to 22, step lines 15 to 16, labels 14 to 15.
- Radius: pills 100px, stage 26px (`--radius-xl`), track blocks 10px, menu 26px.
- Spacing: gutter `clamp(24px, 3.2px + 5.333vw, 80px)` (24 at 390, 80 at 1440), section top 96 to 120, section bottom 48 to 72, column gap 12 to 24, 12 columns at 1024 and up, content 1280.

**Header.** A floating capsule (raised paper, hairline, 24px from the top): the D1 lockup, Tools with a chevron, Pricing, and the "Coming soon on iOS" status as an ink pill. Tools opens a text-only mega menu: 3 groups, 12 tools, each with its ux one-liner, and two foot links (`home-a-menu-open-1440.png`). On phone the capsule keeps the lockup and a 44px menu button.

**Video framing.** Whole phones (the device frame drawn round the screen) standing on a saffron-tint stage. In the hero the Listen phone sits low and left, the Full take phone high and right, overlapping, with one 44 x 44 Play/Pause in the stage's corner for both clips. At 390 the stage fills what is left of the first screen and the Full take phone bleeds off its bottom.

**How it works: the story player (ux pattern C).**

- 1440: h2, the four steps as a list (number disc, step word in Bricolage, one line), and under them a track of four blocks styled like the Edit track, with a 2px playhead and knob. The stage on the right holds one phone playing the active step's clip; Play/Pause sits in the stage's corner.
- States: the active step is ink with a saffron disc, done steps keep an ink outline, steps to come are idle grey; done track blocks turn ink, the active block fills saffron up to the playhead (`home-a-how-it-works.png`, 4 states).
- 390: h2, then the track (numbers only, so it fits), then only the active step's word and line, then the stage with the phone. The list of four is replaced by the track, which is still tappable.
- Behaviour: the clip plays, then advances to the next step by itself; tapping a step or a track block jumps to it; Pause stops the advance and the clip. Tablist semantics, each step a tab.

**Closing and footer.** One saffron band holding both: the tagline with "To the world." reversed in an ink box, the audience as a sentence of pills ("For language learners, teachers, ..."; the active pill filled ink, job seekers and shy people hidden on phone), the privacy promise with a lock, then the footer on the same saffron with the saffron lockup, "Sayfie: English on Camera", the App Store status, three link columns and the legal line.

**Motion.** Once on load the h1 rises in by line (about 500ms, staggered 80ms), then the two phones slide up 24px and fade in. Moments: the story player itself, and the highlight box on "To the world." wiping in from left to right once after the h1 lands. Hovers: buttons and pills lift 2px, track blocks brighten, menu rows get a tint. Nothing fades in on scroll; no parallax.

**Harder to build.**

- The story player is a small state machine (active step, clip ended, paused, jump, reduced motion, out of view) on top of four `<video>` elements, only one decoding at a time.
- The phone frame component must hold the island and the radius at every width between 390 and 1440.
- The highlight box on a multi-line h1 needs `box-decoration-break: clone` and careful line height so it never touches the line above.

**Weaknesses.**

- Idle step words in `#b3ab99` on `#f7f4ed` are about 2:1, under the 3:1 a large heading needs; production should use `#8f8878` or show the idle words at full ink with lower weight.
- Someone who scrolls past fast only ever sees step 1 moving (ux.md says this about pattern C too).
- The highlight box hangs about 8px past the left edge line, on purpose (the text inside it is on the line), but it can read as an unequal edge.
- The light ground makes the dark app screens heavy, so the hero's right half weighs more than the type.
- Whole phones cost about 12% of the visual width in bezel that shows no product.

## B. Night studio

**Idea.** The page is as dark as the app's camera screen, so the screens melt into it without a device drawn round them and the site feels like the inside of the product. How it works is the app's own Edit track at page width: four clips laid end to end under a timecode ruler, with a saffron playhead walking across them.

**Tokens:**

- Colour: ground `#0f0e0b`, raised `#1d1910`, hairline white at 10%, text white / 72% / 56%, idle labels white at 38%, saffron `#f0b449`, ink on saffron `#2e2008`, soft saffron `#fdf0d9` (chip text on ink). The darks are warm, from the app's `camBg` family, not a new hue.
- Type: Bricolage opsz 96, weight 800, h1 `clamp(50px, 26px + 6.667vw, 120px)` in white with "To the world." in saffron text (no box), h2 34 to 56, step labels 18 to 28, closing tagline 44 to 100. Jakarta for text, and Jakarta tabular figures for the timecodes and step numbers, which is B's typographic signature.
- Radius: pills 100px, frameless screens `width x 0.13` (the device's own corner), the strip 20px on its outer corners and 4px between clips, chips 12px (the caption blocks on the app's track).
- Spacing: the same gutter, section padding and 12 columns as A.

**Header.** Transparent on the dark ground: the dark D1 lockup (saffron tile, white wordmark), then Tools and Pricing in a segmented control drawn like the app's speed picker (dark track, the current page as a white segment; Home has none), then "Coming soon on iOS" as a saffron pill with an ink dot, the one bright thing in the bar. Phone: lockup and a round 44px menu button.

**Video framing.** Frameless screens: the real screen, its own corner radius, a 1px white hairline so black meets black cleanly, and a long soft shadow. In the hero Listen (232 wide) and Full take (296 wide) stand side by side, bottoms aligned at the first screen's lower edge; the hero text runs top to bottom on the left (h1 at the top, status and fact line at the bottom). The Play/Pause sits in Full take's corner and controls both clips.

**How it works: the track (ux pattern B, reworked).**

- 1440: h2, a ruler with timecodes (0:00, 0:06, 0:13, 0:19, 0:24, the ux storyboard durations) and ticks, the four step labels with their lines in columns under it, then the strip of four clips end to end, 4px apart. The ruler fills saffron up to the playhead knob; a 2px saffron line runs down through the active clip; the other clips are dimmed under a 58% ground overlay. One Play/Pause in the strip's bottom right.
- States: the playhead moves along the ruler, the active label turns white with a saffron number, the active clip lights up (`home-b-how-it-works.png`, 4 states).
- 390: the strip folds into a 2 x 2 grid of clips with their labels, a progress bar on top, the active clip outlined in saffron, and the active step's line under the grid next to the Play/Pause.
- Behaviour: the playhead walks the four clips in 24 seconds, only the clip under it plays (the others hold their poster); tapping a clip or a label moves the playhead there; Pause stops everything.

**Closing and footer.** A full-bleed saffron band with the tagline in ink, the audience as six equal chips styled like the track's caption blocks (ink with soft text, the active one white), and the privacy promise; then a dark footer in the same screen with the dark lockup, "Sayfie: English on Camera", the App Store status as an outlined pill, three link columns and the legal line over a hairline. On phone four chips in a 2 x 2 grid.

**Motion.** Once on load the h1 lines rise in, then the two screens rise 32px and fade in, Full take 120ms after Listen. Moments: the playhead walking the strip, and the ruler's ticks drawing in once from left to right when How it works first comes into view (one time, 600ms). Hovers: a dimmed clip lightens, segments get a white 8% fill, chips lift 2px. No fade-in per section, no parallax.

**Harder to build.**

- Four clips on screen at once on desktop: four posters load at once and the playhead logic has to start and stop each `<video>` (only one decodes at a time). About 4 x 40KB of posters on screen 2, versus 1 x 40KB in A.
- Two different layouts for one component (a strip at 1024 and up, a 2 x 2 grid below), so two sets of tests.
- A dark page needs every brand asset in its dark version and all text contrast checked on `#0f0e0b`; the light pages (Tools, Pricing, legal) would then sit next to a dark Home, so the whole site has to decide one way.
- The crops of the four clips are chosen per clip (object-position) and must be re-chosen when the clips are recorded.

**Weaknesses.**

- At 1440 the strip shows four 302 px wide crops of portrait screens, so each clip is cut to roughly its middle 60%; the step's point (the Listen highlight, the caption block) can fall outside the crop.
- The dark Home breaks from the light Tools, Pricing and blog pages unless they all go dark too, which is a bigger job than Home.
- The 390 grid shows four small clips, each about 165 px wide, which is too small to read the app's text.
- Dark pages hide the saffron less: the status pill, the playhead and the closing band all compete for the one accent.
- The hero's Play/Pause sits over the Full take screen's own lower right, close to app controls.

## Recommendation

**A, with one thing taken from B.** Confidence: medium.

1. A keeps the light ground the rest of the site already has, so Home can ship without restyling Tools, Pricing, the blog and the legal pages. B only works if the whole site goes dark.
2. The story player shows one clip big enough to read at 390, which is where most visitors will be; B's 2 x 2 grid at 390 is too small to read the app's text.
3. A loads one How it works clip at a time, B four posters and a playhead over four videos, so A fits the weight budget in ux.md section 7 more easily.
4. From B, take the ruler idea into A's track: timecodes over the four blocks make the track read as the app's Edit track, which is the point of the pattern, at almost no cost.

The weakest assumption in this recommendation: that visitors watch the story player long enough to see past step 1. If the analytics after launch (if any are allowed; see open questions) or a hallway test show they don't, B's strip, where all four steps are visible at once, is the better pattern.

## Notes on the mockups

- The posters are app screenshots from `design/site-screens/app/` dated 2026-12-02; some screens have changed since. The "same sentence through all four steps" idea from ux.md needs the new recordings (after `ai-voice-round-1`). The record screens use the hero Full take and the step Record screenshots, which show different sentences.
- Darkness 0.85 is imitated with an SVG gamma filter (exponent 1.4) on the recording screens. The real clips will be recorded with Darkness raised in the app, so the site needs no filter.
- The mockups size each section with a `--screen` variable (900px at 1024 and up, 844px below) instead of `100svh`, so a full-page screenshot keeps the section heights. Production uses `min-height: 100svh` with these as the fallbacks.
- Inline `style` attributes appear only in the mockups (the object-position of B's crops and the hidden SVG filter). Production moves them to classes.
- Footer social icons (Instagram, TikTok, X, YouTube) are left out because they are third-party logos; ux.md does not list them for Home.
- The 390 renders are a 390 px iframe inside a wider headless window, cropped, because headless Chrome will not open a window narrower than about 500 px.
- Only A shows the open Tools menu; B's menu would be the same content on `#1d1910`.

## Open questions

1. Is the whole site allowed to go dark? If yes, B becomes a real option; if no, B is out and the question is closed.
2. Analytics are ruled out by the privacy rule for the app. Is a privacy-friendly count (no cookies, no personal data) allowed on the marketing site, so the story player's watch-through can be measured? Without it the "only step 1 gets seen" risk can only be tested by hand.
3. Should the closing band keep the audience pills as a sentence (A) or as equal chips (B)? The sentence reads better, the chips scale better if the list grows.
4. Does the founder want the h1 mark as a box (A) or as saffron text (B)? It is the one decision that changes how the brand looks on every page header.
5. The hero's one Play/Pause controls both clips. ux.md section 7 says every clip gets its own; one per stage is my reading. Confirm with the ux designer.

## Round 2

The founder chose A (light), because the Sayfie logo is cheerful and a light page lets visitors feel that and dare to make a video in English. B is dropped; only its timecode ruler survives, in V1's track.

### Files

- Mockup: `mockup/r2.html` + `mockup/r2.css` (on `base.css`). Query: `?how=v1|v2` (default v2), `?state=1..4`, `?only=how`, `?menu=1`. Sheets: `mockup/r2sheet.html`, `mockup/r2overview.html`.
- Exports: `r2-home-1440.png`, `r2-home-390.png` (full page with V2), `r2-home-first-screen-1440.png`, `r2-how-v1.png`, `r2-how-v2.png` (4 states each at 1440 and 390), `r2-menu-390.png`, `r2-overview.png`; single frames in `exports/parts/r2-*`.
- Round 1 files stay as they were (`a.html`, `b.html`, `home-a-*`, `home-b-*`).

### What changed

- **More cheer, inside the brand.**
  - The hero stage is full saffron `#f0b449`, not the soft tint.
  - The D1 symbol is the one motif, used as a sticker: the master file with its own 12 degree tilt. It closes the hero's ribbon in ink (ink on saffron, about 56 px at 1440), rides V1's playhead (34 to 48 px, the small master below 48), travels V2's loop (46 to 60 px), and sits in ink next to the closing tagline (64 to 168 px). It is never recoloured, redrawn, put on a circle or given a shadow, and it keeps a quarter of its height clear.
  - Pressable things are "stickers": 2 px ink outline and a hard ink shadow (`0 4px 0` / `0 6px 0` `#2e2008`): the header capsule, the track blocks, the active stop, the Play/Pause buttons. Labels (the status pill, the audience pills) have no hard shadow, so they do not read as buttons.
  - Corners are rounder: stages `clamp(28px, ..., 40px)`, blocks 22 px, cards 22 px. The active stop card tilts 2 degrees.
  - No new colours: every value is from `tokens.css` or the brand (paper, raised, tint, line-strong, text 1 to 3, saffron, sunny-ink, sunny-text). No purple, no people, no emoji.
- **Round 1 defects fixed.**
  - Hero gap: the text block is centred as one group (h1, lead, status), no longer pinned top and bottom.
  - Hero phones: Listen and Full take stand side by side at the same size (258 px at 1440, 148 px at 390), tilted -3 and +3 degrees, both screens whole.
  - Contrast: idle step names and lines use `#6f6a5f` (4.9:1 on paper, 4.78:1 on tint, 5.25:1 on raised), so small text passes 4.5:1 too. Text on saffron is always `#2e2008` (8.5:1).
  - The h1 mark is now a **ribbon**: the saffron runs in from the left edge of the page to just past "world.", so the words sit on the edge line and the overhang is plainly on purpose. The ink sticker sits at the ribbon's end, like a smile after the sentence. The closing band repeats the ribbon in ink.
- **Header.** A paper capsule with the ink sticker outline, the D1 lockup (the small master on phone), Tools with a saffron "12" count, Pricing, and the saffron status pill with a breathing ink dot. Phone: the capsule with an ink round menu button. The open phone menu (`r2-menu-390.png`) is a full-screen paper sheet: the 12 tools as text in the 3 groups, two per row, in Bricolage 23 px with 44 px rows, then "See all tools" and "Pricing", and the status pill at the bottom.
- **Closing band.** Same concept: the "For" sentence of pills (the first pill ink, the rest raised paper with an ink outline), the ink ribbon, the privacy promise, the big ink sticker on the right. The footer uses the ink-on-saffron lockup, a 2 px ink rule and full-ink text.

### Tokens (round 2)

```
colour   paper #f7f4ed  raised #fffcf5  tint #fdf0d9  line-strong #cec6b3
         text #33302a / #57534a / #6f6a5f  saffron #f0b449  ink-on-saffron #2e2008  sunny-text #8a5d12
type     h1 clamp(50px, 30.5px + 5vw, 102px)  lead 18 to 24  h2 34 to 56  close 46 to 100
         V1 blocks 36 (1440)  V1 big line 54 (1440) / 26 (390)  V2 stops 36 (1440) / 30 (390)
radius   pill 100  stage 28 to 40  block and card 22 (14 on phone)  sticker shadow 0 4px 0 / 0 6px 0
space    gutter 24 to 80  How it works top 80 to 88, bottom 40 to 56  hero top 96 to 130
```

### How it works, V1 "the track"

- **1440:** h2; a timecode ruler (0:00, 0:06, 0:13, 0:19, 0:24) with ticks; four big blocks (104 px tall) that hold the step number and name, so the names are the track. Done blocks are ink with paper text, the active block fills saffron up to the playhead, blocks to come are raised paper with a light outline. An ink playhead line runs down through the active block, and the D1 sticker rides it on the ruler. Under it a full-width tint stage: the phone (226 px) stands under the active block and walks right as the steps go, and the step's line is set big (54 px Bricolage) on the other side of the phone.
- **390:** h2, the ruler with ticks only, four number blocks (52 px) with the sticker on the playhead, then the label ("01 Listen" and the line in 26 px), then the stage with the phone (206 px) centred.
- **Behaviour:** each clip plays and the playhead advances; at its end the next block becomes active and the phone slides to it (600 ms). Tapping a block jumps. One Play/Pause in the stage's bottom-right stops the clip and the advance.

### How it works, V2 "four stops" (recommended)

- **1440:** h2 centred. One big stage in the middle: a 500 px saffron disc with the phone (256 px) standing in it. The four steps are cards on the four corners of a rounded loop that runs round the stage, clockwise: 1 Listen top-left, 2 Record top-right, 3 Add captions bottom-right, 4 Post it bottom-left. The loop is dotted ahead and solid saffron behind; the D1 sticker travels along it as the clip plays. The active card turns saffron with the sticker outline and a 2 degree tilt, done cards get an ink outline and an ink number, cards to come stay light. Play/Pause sits at the phone's lower right.
- **390:** h2, a row of four numbered stops on a dashed line with the saffron progress and the sticker riding it, then the active step as a saffron card (name and line), then the stage: the disc and the phone (200 px).
- **Behaviour:** as V1: the clip plays while the sticker moves from stop to stop; arriving flips the next card active. Tapping a card or a stop jumps; one Play/Pause stops everything.

### Recommendation: V2

Confidence: medium.

1. It is the more cheerful of the two, which is what the founder asked for: a saffron sun, a board-game loop and a sticker on a journey read as "you can do this", while V1 reads as a tool.
2. The stage is in the middle and the four steps are all visible round it, so a visitor who scrolls fast still sees the whole route, the weak point of the round 1 story player.
3. It stays readable at 390: the same order ux.md asks for (stops, label, stage), with a 200 px phone.

V1 is the better choice if the site should look like the product: its track is the app's Edit page, and it is simpler to build. Take V1 if V2's loop feels too playful for teachers and founders.

### Weaknesses

- **V2:** the loop and the card positions are drawn for the 1280 px content box; between 1024 and 1440 the loop must be recomputed from the box size (an SVG path built in script, or four fixed layouts). The clockwise order puts step 3 bottom-right and step 4 bottom-left, against reading order; the numbers and the moving sticker carry it, but a fast reader may read 1, 2, 4, 3. The phone is 256 px wide, larger than round 1 only by the stage around it.
- **V1:** the phone walking left and right leaves a large empty part of the stage in every state, and the moving phone is one more thing the eye has to follow. The 390 version is close to round 1's.
- **Both:** the sticker is used four times on Home; more would cheapen it. The hard ink shadows are a new style for the site, so Tools and Pricing have to adopt them too, or Home will look like a different site.
- The hero tilt and the hard shadows are the "playful" part; the founder should judge whether they still feel grown-up.

### Harder to build

- V2's loop: the path, the progress (`stroke-dasharray` on a `pathLength="100"` path) and the sticker's position (`offset-path` on the same path, with `offset-rotate: 0deg` so the sticker keeps its own tilt and is never re-tilted) all come from one geometry that has to follow the box size.
- V1's phone position follows the active block (`left` from the block index), and the big line swaps sides with it.
- The ribbon needs `overflow: hidden` on its section and a pseudo-element that runs to the page edge; with `box-decoration-break` it must never wrap across lines (it is one short line in both places).
- Reduced motion: the sticker jumps instead of travelling, the phone in V1 does not slide, the card tilt stays.

### Motion (round 2)

- Hero, once on load: the h1 lines rise in (500 ms, 80 ms apart), the ribbon wipes in from the left edge under "To the world.", the two phones rise and settle into their tilt, then the ribbon's sticker pops once (the brand's pop, never looped).
- How it works: the sticker travelling the loop (V2) or riding the playhead (V1) is the section's one moment.
- Hovers: blocks and cards lift 2 px, pills tilt 3 degrees, Play/Pause presses down into its shadow.
- No fade-in per section, no scroll-jacking, no parallax.

### Open questions (round 2)

1. V1 or V2? I recommend V2.
2. Are the hard ink shadows ("sticker" style) welcome site-wide? If yes, Tools and Pricing take them in the next round.
3. Is four stickers on one page the right amount, or should the closing band drop its sticker?
4. The phone menu shows tool names only (no one-liners) so all 12 fit without scrolling. Is that enough, or do we want the one-liners and a scrolling sheet?

## Round 3

Pricing, the Tools page and one tool page (Thumb scroll) in round 2's style. Home is unchanged.

### Files

- Shared style: `mockup/site.css` (tokens, header, menu, status, button, sticker, ribbon, clip stage, Play/Pause, tool tag, closing band, footer). `base.css` still holds the fonts, wrap, grid and phone frame. Page-only rules: `mockup/pages.css`.
- Pages: `mockup/pricing.html`, `mockup/tools.html`, `mockup/tool-thumb-scroll.html`; `mockup/page.js` (mockup switches, page height).
- Exports: `exports/r3-pricing-1440.png`, `r3-pricing-390.png`, `r3-tools-1440.png`, `r3-tools-390.png`, `r3-tool-thumb-scroll-1440.png`, `r3-tool-thumb-scroll-390.png`, `r3-overview.png`.
- Engineering spec: `spec.md`.

### Pricing

- **Key decision: Free is saffron with the ink sticker, Pro is ink.** Free carries the page's main message, so it gets the brand colour, the biggest number ($0) and the sticker; Pro is different in kind (dark ground, saffron name, a saffron hard shadow), not a highlighted "better" card. Neither looks second-class.
- Pro shows "Monthly or yearly" with "Your price is shown in the App Store, in your currency." under it, the trial in a dashed saffron box, then the three additions and the status. No price figure, no 4K.
- FAQ: native `details` rows; the open one becomes a raised sticker card. Desktop puts the h2 on the left and the list on the right.
- The h1 ribbon has no sticker here, because the Free card's sticker sits right beside it; two would crowd.

### Tools

- **Key decision: the first screen has no pictures.** The hero is the answer ("Every tool is free.") and a wall of the 12 names as sticker pills in the three groups, which jump to the cards. The visitor sees all 12 at once, the first screen stays light, and the rule "hero alone on the first screen" holds.
- Then three group sections with cards (poster 4:5 from the top of the screen, name, line). 12 posters, no clip loads until a desktop visitor hovers a card; phones never load a tool clip here. Day 1 vs today and Storage are stills (ux.md 8.2).
- Keep shares its screen with the Pro note and its "Compare Free and Pro" button; the privacy band's words are the closing's promise line.

### Thumb scroll

- **Key decision: the clip is the page.** One large saffron stage with one phone (300 px on desktop, on the first screen on a phone too) and Play/Pause; the words are short beside it. The purple tag is gone; the tool tag is ink outline with a saffron icon disc.
- In the app: two stills cropped to the knob and the script, "Hold and slide" (white knob) and "Let go" (outline knob). Cropping shows the one thing that changes; whole screens side by side looked identical.
- The details: the old four points as fact cards; Previous (Full take) and Next (Dual camera) as text cards.

### Weaknesses

- Free card on desktop: with equal heights a gap of about 100 px sits between $0 and its list; acceptable, but a shorter Pro list would remove it.
- Trim and Captions posters show almost the same frame (same take, same moment); the real hero clips differ, but the posters do not tell them apart. Better first frames would.
- The Thumb scroll stills are crops of the same take as the hero; they explain the knob but add little a visitor did not see in the clip. ux.md 8.2 says this page needs no "In the app" at all.
- The Overlay screenshots still say "B-Roll" in the app's tab bar (old capture); the crop hides it, a new capture is needed.
- Desktop sections are less than a screen tall on Tools; the page reads as a directory, not one-screen-per-section.

### Open questions (round 3)

1. Thumb scroll's "In the app": keep the two knob stills, or drop the section as ux.md 8.2 suggests (the hero already shows it)? I lean to keeping them, because the white versus outline knob is the one detail the clip passes quickly.
2. Is the wall of names on /tools/ welcome, given the same 12 names are in the menu? It is the first screen's only content besides the answer.
3. Pro's saffron hard shadow on an ink card: a nice pop, or one accent too many?

## Round 4

The founder chose V1 (the track), asked for the desktop nav in the centre, liked Home A's style for every page, and asked that step 4 show the user's video going around the world instead of the app.

Files: `mockup/home.html` (Home on `site.css` and `pages.css`), `mockup/assets/post/take-*.png` (four 9:16 crops of Tim's take), `mockup/r4sheet.html` and `r4overview.html` (review sheets). Renders: `exports/r4-*.png`. `r2.html` stays as the round 2 record only.

### What changed

- **Header:** on desktop the capsule is a 3-column grid: logo left, Tools and Pricing in the exact centre, status right. Phone unchanged. One rule in `site.css`, so every page has it.
- **How it works V1:** track and stage are now one composition. The saffron stage fills the rest of the screen under the track; the playhead's line continues from the active block into the stage and the phone (316 px, was 226) and a soft disc hang under it. The sentence is big (56 px) with a label chip, on the free side. No state is half empty any more; at 390 the sentence sits on top of the stage, the phone under it.
- **Step 4 "Post it":** "Share your video with the world." with no phone: Tim's real take, cropped to the video only, multiplied into tiles that go out to the world. Two proposals, S4-a and S4-b (below).
- **Fixes from round 3:** the price line left the Pro card and sits under both cards (ux.md 9.4), and the Free list is larger, so the gap under $0 is gone. Thumb scroll lost "In the app" (the slot stays in the template), its details size to content, and the closing band now sizes to content on every page, so no empty band sits above the footer. On Tools, Trim's poster now shows the trim handles and the 0:02.3 tag, Captions shows the Lines pane.

### Step 4: S4-a or S4-b

- **S4-a "The globe" (recommended).** The take lands in front of a hand-drawn globe; copies travel along dashed arcs to four places around it, dots light up saffron. It says "the world" in one glance, in any language, and its end frame is a complete picture on its own, which makes it the reduced-motion still too. It also echoes the hero's ribbon "To the world." most directly.
- **S4-b "Day and night".** A half disc, day on the left and night on the right; the take travels the arc from morning to night. It says "people watch it at every hour, everywhere", which is a nicer thought, but it needs a second to read and at first sight can look like a sunrise or a weather icon. The ink night half is also the heaviest dark area on the page.

### Weaknesses

- Every tile is the same person in the same room (one take, four moments); that is honest (it is one video spreading), but the tiles are small and read alike. The street overlay tile helps; a second real take would help more, without inventing people.
- S4-a's start frame hides the small globe behind the big tile, so in motion the first 400 ms are only the tile; fine in motion, weak as a still. The still is frame 3 anyway.
- The globe has no continents (no map data by rule), so it is "a globe" by its grid only. Real outlines are a build-time asset to find (public domain, simplified), only if the founder asks.
- At 390 the step 4 tiles are about 45 px wide; the captions inside them do not read, only the face does.
- Steps 1 to 3 still carry app screens with small text; at 390 the phone is 210 px, readable as a picture, not as text.

### Harder to build

- S4-a: tiles travelling along curved arcs. `offset-path` with the same path data as the SVG arcs is the clean way, but the tiles are HTML and the arcs are in the SVG's units, so the path must be scaled to the box (or the tiles moved with simple translate keyframes to their end place, which looks almost the same). The dashes drawing in need `pathLength` and `stroke-dashoffset`.
- S4-b is simpler: the tiles sit on one arc and fade and scale in turn; only the day and night shapes and the moon cut-out are custom SVG.
- Both: the playhead and phone sliding between blocks need the step and progress as `data-*` attributes and CSS (no inline style); progress updates during a clip need a small script setting a class per step or a CSS custom property through a stylesheet rule.

### Open questions (round 4)

1. S4-a or S4-b for step 4? I recommend S4-a.
2. Should step 4 tiles use a second real take (another script by Tim, in another place) for variety, if the app team can record one?
3. Is a world map with continents wanted later, or does the drawn grid globe stay as the brand's way of saying "world"?

## Round 5

The founder's corrections: step 4 is S4-a with a dark globe so the saffron dots show; no Sayfie mark on a black ground (the face looks scary there), use a yellow or white tile; "To the world." tilts slightly as on today's sayfie.app; and he asked whether Home is round 1's `home-a-1440.png`, so there are two versions to pick from.

Files: `mockup/home-5a.html` (round 1's Home A kept, on `a.css` plus `how.css` and `r5a.css`), `mockup/home-5b.html` (round 4's style), `mockup/how.css` (V1 and the globe, shared; `.how.calm` is 5-A's skin), `mockup/assets/brand/proposed-d1-symbol-white-tile.svg` (proposed, see below), `mockup/r5sheet.html`, `mockup/r5overview.html`. Renders: `exports/r5-*.png`.

### What changed

- **Ribbon:** the live site's `.highlight` copied: a rounded box, `rotate(1.5deg)` clockwise, `inset 0 -5px 0 --sunny-dark`. No page-edge bleed any more. Left edge lines up with the h1; checked at 1440 and 390, it touches neither the line above nor the lead below. Same tilt in the closing band and on Pricing, Tools and Thumb scroll.
- **No mark on black:** the hero sticker is gone (both versions). The closing sticker and the Free card sticker became a white tile with the ink face; the footer moved off the saffron band onto its own paper strip with the colour lockup, so it needs no new asset. Step numbers 01 to 04 stay ink.
- **Dark globe:** ink body, cream grid at 20%, cream dots that turn saffron with a glow as tiles land. Arcs are two strokes (an ink dotted under-stroke, a cream dotted top) so they read over the cream stage, the saffron stage and the globe. Tiles got a 3px cream edge and a thin ink ring, so a dark take separates from the dark globe. All six dots are lit in the end frame.
- **5-A:** home-a's paper page, soft capsule header, dark status pill, pale stage with upright overlapping phones, kept as it was. The only changes are the centred nav, V1 in a calm skin (blocks without borders or hard shadows, a plain dark dot on the playhead, a pale stage), the tilted ribbon and the closing and footer without an ink mark.
- **5-B:** round 4's Home as it was, with the tilted ribbon, no hero sticker, the dark globe, the light closing ribbon and the white-tile sticker.

### Hero sticker: dropped

The tilted saffron ribbon now carries the brand gesture by itself, the header shows the mark on the same screen, and a saffron-tile sticker next to a saffron ribbon disappears into it, while a white tile there would be one more object on the busiest screen. Without it the hero reads faster.

### Closing band ribbon: light, recommended

Options in `exports/r5-closing-band.png`: (1) light ribbon with the white-tile sticker, (2) ink ribbon with the white one-colour master, (3) light ribbon with no sticker. I recommend (1): the cream box reads as a sticker on saffron, keeps the band light (the founder's reason for direction A) and removes the last big ink block. If the white-tile variant is not approved, take (3); (2) uses only approved assets, but the white one-colour mark shows a saffron face on a white tile, which reads as a cut-out, not the character.

### 5-A or 5-B: I recommend 5-A

The founder named home-a twice (round 4 "saya suka yang home a", round 5 "yang dipakai adalah home-a-1440.png kan?"), and 5-A is the calmer page: one saffron moment per screen (the ribbon, the active step, the closing band) instead of saffron, ink outlines and hard shadows everywhere. The globe also reads best on the pale stage. 5-B is the more playful, more "sticker" page, and it already matches Pricing, Tools and the tool page.

### Weaknesses

- **5-A does not match the inner pages.** Pricing, Tools and Thumb scroll are built in round 4's outlined style. If 5-A wins, those pages need a calm pass (header, cards, pills) so the site is one system; that is a round of its own.
- 5-A's first screen at 1440 keeps home-a's gap between the h1 and the lead (the words sit at the top and bottom of the stage's height). Faithful to home-a, but it reads a little empty; it can close up if the founder agrees.
- The white-tile mark is a new variant of the logo. It changes only the tile colour, but the brand rule says the master is never recoloured, so it needs the founder's yes.
- The globe tiles at 390 stay about 45 px wide: the face reads, the captions do not.

### Open questions (round 5)

1. Home 5-A or 5-B? I recommend 5-A, with a calm pass for the inner pages afterwards.
2. May the white-tile D1 variant (`proposed-d1-symbol-white-tile.svg`) become a brand file? If not, the closing band and the Free card go without a sticker.
3. Closing ribbon light or ink? I recommend light.

## Round 6

The founder changed Home's direction: dark, with stability.ai as the reference for mood and layout (a screen-high hero, small words left, a big video right to the edges, a transparent header, content capped in width). Home is now four parts: hero video, How it works (5-B's V1, dark), a banner about who it is for, the footer. "Coming soon" became a Download button that does nothing yet. The logo appears only on its saffron tile; the globe stays.

Files: `mockup/home-6.html`, `mockup/r6.css`, `mockup/assets/r6/` (the hero crops and the grain tile), `mockup/r6sheet.html`, `mockup/r6overview.html`. Renders: `exports/r6-*.png`. Nothing from the reference site was copied: no assets, fonts or code, only the layout idea.

### What I decided

- **Hero: H-1, two phones on the dark panel.** H-2 (the Full take filling the panel) is closer to the reference, but our footage is a portrait phone screen: filling a wide panel blows the script text up to about 75px, bigger than our h1, and crops Tim's face to the eyes. It reads as a second headline, not as a video. H-1 shows the real app at a readable size, says "iPhone app" without a store badge, and the saffron light behind the phones gives the panel warmth. H-2 becomes the better choice only if the app team records a landscape Full take for the site.
- **Header: N-1** (one group in the middle) on the page, as the literal reading; N-2 drawn beside it. N-1 is calmer with only four items; N-2 is what visitors know from most sites.
- **Download:** saffron pill, `aria-disabled`, with a "Coming soon on iOS" hint on hover, focus or tap (under it in the header, to its right in the hero, always shown in the phone menu). Without the hint a button that does nothing reads as broken.
- **Max width: 1200px**, centred. At 1440 it leaves 120px each side (the reference uses about 1090); at 1920 only the hero panel grows.
- **How it works:** the stage stays saffron as the one big colour field; the track goes dark. The active block's remainder is light saffron, because ink text on a dark brown remainder did not read.
- **Banner: dark ground, saffron word, looping with a Pause button.** The founder asked for the focus on "For: language learners, teachers...", so the big changing word must stay, not settle into chips after five seconds. A loop needs a stop (WCAG 2.2.2), and a 44x44 Pause is the same component the clips already use. Reduced motion shows the six as chips. The saffron-panel alternative is drawn; it puts a second big saffron field right after the How it works stage.
- **Footer:** dark, the dark-ground lockup master, no pill.

### Weaknesses

- The hero's phones are still small pictures of text at 390 (the Listen lines read, barely).
- The banner's mid-slide frame is busy for 0.4 s; in motion it is fine, as a still it is not.
- Dark Home and light Pricing, Tools and tool pages now disagree until they get their own pass (spec 11.9).
- The hero clips are wider than the 720px the clip budget was set for; it has to be measured again.
- N-1 puts the logo in the middle of the window, so on the hero it sits over the start of the video panel; the top scrim keeps it readable, but it is less anchored than N-2.

### Open questions (round 6)

1. H-1 (recommended) or H-2? If H-2, can the app team record a landscape Full take for the site?
2. Header N-1 or N-2?
3. Banner: dark with saffron word (recommended) or the saffron panel?
4. Do Pricing, Tools and the tool page go dark in the next round?

## Round 6b

Gilfoyle's review of round 6: H-1 is tidy but does not give the founder's "big video, full on the right". The panel blends into the page, so what you see is two phones, not a video. H-3 answers that with a **sideways Full take** filling the panel to the top, right and bottom edges, using the landscape layout the app already has (TEL-12, record 0074). Files: `mockup/home-6.html?hero=h3` (`.media-h3` in `mockup/r6.css`) and `mockup/assets/r6/h3-room.jpg`. Render: `exports/r6b-first-screen-1440.png`, which shows H-1 and H-3 at 1440, then H-3 at 390, at 1920 and without Listen.

### Where the landscape layout comes from

There is no real screenshot of a sideways take **while recording**. The real sideways captures in `design/camera-tools/` and `design/landscape-player-trim/current/` show the camera before a take (tools out) or Split take, and their camera picture is a blurred stand-in. So the chrome follows the code:

- **Layout rule:** `CameraLandscapeLayout` in `SayfieCore` and `CameraChrome.sideways`, lens on the left.
- **Script box:** at the lens-side top corner (204 x 153 pt at text size 32 on the XR, as in the real capture).
- **Clock:** the red capsule "0:07" at the top of the far side, ending where the tool band begins.
- **Stop and Flip:** Stop (72 pt ring, 28 pt square) in the middle of the far edge, Flip 90 pt under it.
- **Hidden during a take:** the tools and the microphone (`showsTools: !isBusy`, `MicrophoneSlot(isShown: !isBusy)`).
- **Left out on purpose:** the close X. An X at a web page's top right reads as "close this page".

The layout is laid out on the panel under the header, at 1.2 pt to the px at 1440 (1.44 at 1920, 0.56 on phones). The script text is 38px at 1440 and 46px at 1920, under the 56px h1.

The camera picture is a **stand-in**: the Tim photo from `design/ui-mockup-prototype/images/generated-1.png` in the middle, darkened, on a blurred room made from the photo's own edges (`h3-room.jpg`). A real recording replaces it.

### What I recommend

**H-3, with Listen.** It is the only proposal that delivers what the founder described and the reference shows: one big moving picture, edge to edge. And it shows the product working (a script box being read on camera with the clock running), not a picture of a phone.

Listen goes in as one small upright phone (16.5% of the screen height). It sits in the free space below the script box and left of Tim, so it covers neither the face nor the script. Without Listen (drawn for comparison) the panel is calmer, but the hero would lose half of the founder's "Listen and Full take".

### Weaknesses

- **The clip is a composite:** no phone screen is this shape. It has to be built from the take file plus the chrome placed by the layout rule (motion design or a rebuilt overlay), not one screen recording.
- **Two round buttons:** the app's Stop button in the video sits near the page's own Pause button, and a visitor may try to press Stop.
- **Phone size:** at 390 the strip is 300px tall and the Listen phone is 84px wide, which is decorative at best.
- **Weight:** a full-panel clip (up to 1160 x 1080 at 1920) is far heavier than the 720px phone clips. The budget has to be set again (Gilfoyle).

### What has to be recorded for H-3

1. **The take:** a sideways Full take of Tim (or whoever plays him) with the lens on the left, 4K 16:9, phone on a stand. Frame him right of centre with his head in the middle third, and leave the upper left clear for the script box. He reads the real script, 8 to 10 seconds, so it loops.
2. **The chrome:** a screen recording of the same take on the phone, so the box, the clock and Stop are real pixels to rebuild the overlay from.
3. **Listen:** the existing Listen clip, unchanged.

### Open questions (round 6b)

1. Can the app team record the sideways take and its screen recording?
2. Is the composite clip acceptable, or should the panel show the phone's exact screen shape with the camera picture running past it above and below?

## Round 7

The founder picked the dark Home with five changes, and Gilfoyle set how to build them. This round makes Home final and carries the dark style to Pricing, Tools and the Thumb scroll tool page. [[spec]] section 12 is now the single source of truth; the light sections are marked superseded.

Files: `mockup/home-7.html`, `pricing-7.html`, `tools-7.html`, `tool-thumb-scroll-7.html`, all on `mockup/r7.css` after `r6.css`. Sheets: `mockup/r7sheet.html`, `mockup/r7overview.html`. Renders: `exports/r7-home-1440.png`, `r7-home-390.png`, `r7-first-screen-1440.png`, `r7-first-screen-1920.png`, `r7-banner.png`, `r7-pricing-1440.png`, `r7-pricing-390.png`, `r7-tools-1440.png`, `r7-tools-390.png`, `r7-tool-thumb-scroll-1440.png`, `r7-tool-thumb-scroll-390.png`, `r7-overview.png`.

### What changed on Home

- **Header N-2:** the logo on the left, Tools and Pricing centred, Download on the right, no ground. The current page's link reads saffron.
- **Hero:** one looping video. Tim is seen from behind, his head big at the bottom right and a hand, recording himself on a phone on a stand at the left-centre. The real Full take is on the phone's screen. There is no Download in the desktop hero; on phones it comes after the lead, then the fact line, then the scene.
- **No Pause buttons:** none on the hero, How it works or the banner. Click or tap pauses, the video takes keyboard focus and Space toggles it, and reduced motion shows the poster.
- **Banner:** a full-width `#121212` ground below the `#1c1c1c` page, everything centred. "To the world." has no ribbon and the small line is larger. "For" sits with the saffron word box, and the chips are centred too.

### The hero scene is a stand-in

The founder will make the scene with an image or video tool later. The mockup uses a blurred room (`assets/r6/h3-room.jpg`), a silhouette I drew of Tim's head, shoulders and one hand from behind, and a CSS phone on a stand with the real Full take screenshot. Only the framing counts. Per Gilfoyle's correction, [[spec]] 12.4 describes the real clip as **one file**: the generated scene with a locked camera and small movement, with the real app clip laid on the phone's screen before encoding. It loops for 4 to 6 s with no sound, and the poster is its first frame. Gilfoyle sets the weight budget after measuring the real clip. The phone's screen is never generated.

### The saffron field per page (my proposal)

- **Home:** the How it works stage.
- **Pricing:** the Free card, with no sticker, outline or hard shadow. Pro is a `--surface` card with a 1.5px saffron edge, so it still reads as the paid plan.
- **Tools:** the wall of 12 names, its pills dark with saffron icon discs. Tool cards and the Pro note are on `--surface`.
- **Tool page:** the clip stage. The tag, the fact cards and the pager are on `--surface`.

The banner's word box and the Download pill are small saffron marks, not fields. The Pricing and Thumb scroll words are unchanged (ux.md 9, [[tool-pages]]).

### Weaknesses I see

- **The silhouette is crude.** At 1440 the head reads as a dark round shape and the hand as a blur. It shows where things go, not how the scene should look. Judge the composition, not the drawing.
- **The hidden pause is hard to find.** WCAG 2.2.2 asks for a way to pause moving content, and click-to-pause has no visible cue. A mouse user can guess it from the pointer cursor, a keyboard user hears it in the label, but a touch user has no hint. If an audit asks, the smallest fix is a hint that shows only on focus or hover ("Click to pause"), not a button.
- **Three loops on Home.** The hero, How it works and the banner all move. Each runs only while in view, so at most two move at once, but Home is busier than round 6.
- **The phone crop needs its own encode.** One 16:9 file cropped to 390 x 420 would lose the phone or the head, so the spec asks for a second, phone-shaped encode.
- **Pricing's gap.** On desktop the hero is still one screen tall, which leaves about 200px of empty dark between the cards and the FAQ. Production sizes it to its content.
- **Banner frames** show the footer under them, because they are cut from the page as it is.

### Open questions (round 7)

1. Who makes the scene, and with which tool? The coordinator rules out image and video generators for me, so it is the founder's job. The spec lists what the scene needs (12.4).
2. Should a focus-only or hover-only "Click to pause" hint be allowed, or does "no Pause button" also rule out any text?
3. Should the Pro card's saffron edge stay, or should Pro go fully neutral, leaving Free as the only saffron on Pricing?

## Round 8

The founder asked for four things: a lighter dark, about #2c2c2c; no "Free, with every tool. No account needed." in the hero; no privacy line in the banner; and the banner and footer tried in a light colour. Gilfoyle set the details: paper as the main version on every page, a dark comparison for Home only, and the promise moved to the footer.

Files: `mockup/home-8.html`, `pricing-8.html`, `tools-8.html`, `tool-thumb-scroll-8.html` on `mockup/r8.css` (after `r7.css`; `?foot=dark` shows the comparison), the new grain tile `mockup/assets/r8/grain.png`, and the sheets `mockup/r8sheet.html` and `r8overview.html`. Renders: `exports/r8-home-1440.png`, `r8-home-390.png`, `r8-first-screen-1440.png`, `r8-banner-footer.png`, `r8-pricing-1440.png`, `r8-tools-1440.png`, `r8-tool-thumb-scroll-1440.png`, `r8-overview.png`.

### What changed

- **Ground #2c2c2c:** the surfaces moved up with it (#363636, #414141, lines #484848 and #6a6a6a). `--text-2` became #c4bfb5 and `--text-3` became #ada89d, so every text pair still passes AA: ivory 12.3:1, `--text-2` 7.6:1 and `--text-3` 5.9:1 on the page, and `--text-3` 5.1:1 on `--surface` ([[spec]] 12.1). The grain tile is opaque, so it was re-made for the new ground; the old one painted the page back to near #1c1c1c.
- **Hero:** the h1 and the lead only, centred on the screen's height. On phones Download follows the lead, then the scene.
- **Banner:** the tagline line, then "For" and the word box, with nothing under them. The padding is tighter (112 and 120 on desktop).
- **Footer:** the promise sits under the lockup with a small lock icon, so Home keeps it.
- **Inner pages:** they take the new ground and the light ending. "Free on every plan." stays on the tool page, because it is a fact about the tool.

### Light ending, how it is built

- **One paper field:** the banner and the footer share one `--paper` (#f7f4ed) field, with a 1px hairline across the 1200 column between them. The dark page meets it on a straight full-width edge, and the window under the footer stays paper.
- **The saffron box on paper:** saffron against paper is only 1.7:1 as a shape, so the box gets lift instead of an outline. It keeps its darker saffron bottom edge and the 1.5deg tilt, and adds a soft warm drop shadow; the chips get the same treatment.
- **Lockup:** the light-ground master (saffron tile, ink face, ink word).

### My recommendation: light

I recommend the light banner and footer, with medium confidence.

- **It works as an ending:** after two dark screens, the paper block reads as the end of the page, and the saffron word box is the brightest thing on it, which is where the founder wants the focus.
- **It brings back the brand's paper:** the warm paper of the earlier rounds returns without the whole site going light.
- **Dark loses contrast:** at #2c2c2c the dark banner is only one step from the page (#222 against #2c2c2c), so the banner nearly disappears. In round 7 the step was bigger.
- **The cost:** a light ending makes a hard switch. On a phone that scrolls fast, the jump from dark to paper is bright, especially at night.

### Weaknesses I see

- **The hero has less substance:** with the fact line gone, nothing in the hero on desktop says "free" or "no account". The first trust line a visitor meets is now in the footer.
- **The phone hero is quiet:** at 390 the hero is h1, lead, then Download, and the Download floats with no fact under it.
- **The paper block is tall on phones:** the banner plus the footer is about 640px at 390, three quarters of a screen of bright paper.
- **The scene is still a stand-in:** the coordinator's rule against image and video generators stays, so I did not use HeyGen, even though the founder said its key is connected to the Mac mini. The scene is still the drawn silhouette.
- **The grain tile is 106 KB as a PNG in the mockup.** Production needs the AVIF of 4 KB or less from 11.10, made for #2c2c2c.

### Open questions (round 8)

1. Light or dark ending? I recommend light.
2. Should a short trust line come back to the hero in another form (for example "Free. No account."), or is the footer enough?
3. Who makes the hero scene now that HeyGen is connected? Gilfoyle or the founder decides whether the generator rule changes.

## Round 9

The founder changed his mind and turned round 8 round: "bagian atas terang (hero dan from script to video section), lalu bagian bawahnya gelap (sekitar #1e1e1e)". So the body is light paper again and every page ends in one dark block, the banner and the footer. Gilfoyle set the details: the How it works section goes back to r5-B light with the dark globe in step 4, the banner keeps "For" and the saffron box as its focus, the promise stays in the footer, and the inner pages follow.

Files: `mockup/home-9.html`, `pricing-9.html`, `tools-9.html`, `tool-thumb-scroll-9.html` on `mockup/r9.css` (after `r8.css`; `?edge=straight` shows the comparison edge), the dark block's grain `mockup/assets/r9/grain.avif` (with its source `grain.png`), and the sheets `mockup/r9sheet.html` and `r9overview.html`. Renders: `exports/r9-home-1440.png`, `r9-home-390.png`, `r9-first-screen-1440.png`, `r9-banner-footer.png`, `r9-pricing-1440.png`, `r9-tools-1440.png`, `r9-tool-thumb-scroll-1440.png`, `r9-overview.png`.

### What I decided

- **Paper stays #f7f4ed.** It is the paper of every light round, and every text token passes AA on it (`--text` 12.0:1, `--text-2` 7.0:1, `--text-3` 4.9:1). I saw no reason to move it. The one trap: `--text-3` on `--surface-2` is 4.4:1, so that pair is banned ([[spec]] 12.1).
- **The dark block re-declares the tokens.** `.band6` and `.foot6` set the same token names to the dark values (`--text` #f4f0e8 14.7:1, `--text-2` #c4bfb5 9.1:1, `--text-3` #9a958c 5.6:1 on #1e1e1e), so the round 7 banner and footer rules work inside it unchanged.
- **The meeting edge: round top corners.** The block's top corners take the stage radius, so the ending is one panel rising over the paper, in the same rounded language as the scene, the stage and the cards. The straight line of round 8 is drawn as the comparison. It works, but on a light page it looks like a second document starting.
- **The hero scene is a framed picture.** The room is warm and dim, so a fade from it into paper turns grey. There are no scrims: the panel has a hard edge and the stage radius. On desktop it bleeds off the right edge (round left corners only), starts under the header so the centred links never sit on the dark picture, and stops 24px above the fold. The words are centred on the panel's middle. On phones it sits inside the gutters, all four corners round.
- **Download on paper:** the same saffron pill with the ribbon's darker bottom edge, so it lifts off the paper. The hint is an ink chip with a faint light ring, so it reads on paper and over the scene.
- **Grain only on the dark block.** On paper, noise looks like dust. The dark block's tile is 160 px, AVIF 3.3 KB (SVT-AV1 CRF 8; at CRF 20 and above the encoder flattens the noise), so it fits the 4 KB budget.
- **The saffron fields:** the How it works stage, the Free card, the wall and the clip stage. All four are the round 5 light versions, drawn on paper first, so none stopped working.
- **The Pro card stays dark,** now #1e1e1e (the ending's own colour) with round 5's saffron bottom edge. Next to the saffron Free card, a paper Pro card would be a weak white box, and Free and paid would stop reading as a pair. Dark keeps them two clear objects and ties Pro to the ending instead of adding a third dark tone (round 5 used `--ink` #1a1300).
- **Inner pages:** the round 5 light components without stickers, status pills or Pause buttons (ink edges and `--pop` on the active things). "Free on every plan." stays on the tool page.

### What I checked in the renders, and what I did not

- **Seen:** every export, the 390 Home, the menu, the hint, the banner frames (both edges, the mid-slide frame, the still chips, 390), How it works steps 2 and 4 (the dark globe on the saffron stage), and all three inner pages at 1440 and 390 (in the overview). I sampled pixels at the banner-footer seam (#1e1e1e on both sides): the first pass rendered the banner at #222 because a round 8 rule still won, and it is fixed.
- **Not checked:** real hover and focus states other than the hint and the hovered tool card; the menu sheet on inner pages (same markup as Home); 1920 and 1024 widths; how the AVIF grain decodes in Safari (Chrome only).

### Weaknesses I see

- **The hero is quiet on desktop.** h1, lead and a picture, with no trust line and no button. The first thing that says "free" or "no account" is in the footer, or on Pricing.
- **Two styles meet on Home.** The header and the hero are flat (no outlines), while How it works keeps r5-B's ink edges and the hard shadow on the active block. It reads acceptably, but it is a seam the founder may notice.
- **The scene is still a stand-in.** The framing (phone left of centre, head bottom right) is what to judge, not the drawing. Gilfoyle is making the real scene.
- **The rounded top corners show paper at the window's edges.** On a very wide screen (1920) the two paper notches are small but visible, and some may read them as a mistake. The straight edge has no such risk.
- **The mockup is a stack of four layers (r6 to r9),** most of which r9 overrides. A builder must work from [[spec]] section 12, not from the CSS.

### Open questions (round 9)

1. Round top corners or a straight edge for the dark ending? I recommend round, with medium confidence.
2. Should How it works lose its ink edges and hard shadow to match the flat header and hero, or stay r5-B as approved?
3. Does the desktop hero need one quiet trust line again, now that the page is light and calmer?

## Round 9b

The coordinator answered round 9: round top corners stay (straight edge kept as the comparison), How it works stays r5-B as approved, and no trust line in the hero (the founder removed it himself). The real hero scene arrived: a HeyGen clip with the Full take screen laid on the phone, a seamless 4.58 s loop, no sound, in `hero/draft/` (HEVC 99 KB and H.264 173 KB at 1280 x 732, poster JPG 44 KB, master 1344 x 768). This round puts it in the Home hero.

Files: `mockup/home-9.html` (the stand-in room, CSS phone and silhouette are gone; a `<video>` with the two sources and the poster, `preload="none"` and no autoplay in the mockup so renders show the poster) and `mockup/r9.css` (`.scene9`). Renders: `exports/r9-home-1440.png`, `r9-home-390.png`, `r9-first-screen-1440.png`, `r9-overview.png`, plus `exports/parts/r9b-first-1024.png`, `r9b-first-1920.png`, `r9b-cut-compare.png` and `r9b-cut-desktop-preview.png`.

### What I decided

- **The panel keeps its shape; the clip covers it.** Making the panel 16:9 would shrink it on desktop (920 x 526 instead of 920 x 784) and make the phone smaller, not larger.
- **The crop pins frame x 23% to the panel's left edge,** instead of an `object-position` percentage. A percentage that looked right at 1440 (61%) cut the phone out completely at 1024, because a narrow, tall panel shows only half the frame. With container query units the phone stays in at every width, and no breakpoint is added ([[spec]] 12.4 has the CSS).
- **No special cuts.** I tried an 80% cut (frame x 21% to 74.7%, y 14% to 94%): the phone gets 1.25x larger, but Tim becomes a cheek and the picture stops being "a man looking at his phone". A phone cut is worse, since any box narrower than about half the frame loses Tim. One 1280 file serves every width.
- **The phone panel is 380 tall, not 440.** At 440 the crop is narrower and Tim is only a sliver; at 380 his glasses and ear are in.

### Does the phone read as a Sayfie screen? (from the poster, not the moving clip)

- **1440 (screen about 99 x 221 px):** yes, as a recording screen with a script over the camera: Tim's face in the dark camera view, a few white lines of script ("that is okay. I practise one sentence at a time. First I listen, then I say it, then I record it."), the red recording pill at the top and the red record button at the bottom. The words are just about legible at 1x.
- **390 (about 48 x 107 px):** it reads as "a phone recording on a tripod". The script turns into grey lines and the screen could be any camera app.
- **Not Sayfie-specific at any size:** the screen has no saffron and no mark, so the brand comes from the page around it, not from the phone.

### What I checked and what I did not

- **Seen:** the poster itself, the first screen at 390, 1024, 1440 and 1920, the whole Home at 1440 and 390, the first-screen sheet and the overview, and the 80% cut next to the full frame.
- **Not checked:** the moving clip (I did not play it in the page: the loop seam, the hand, whether the script on the phone moves), Safari and the HEVC `hvc1` tag, and how the 1280 source looks on a 2x screen in a real browser.

### Weaknesses

- **Soft on retina.** At 1440 on a 2x screen the 1280 clip is drawn about 2.7x its pixels, so the phone's text will be soft. The master is 1344 wide, so it does not help. Only a higher-resolution generation would.
- **1024 loses Tim.** The panel there is 566 wide and taller than the screen, so it shows about frame x 23% to 70%: the phone stays, Tim is out. It is a narrow band of widths (small laptops, tablets in landscape), so I accept it.
- **The phone is small on phones** (48 px wide screen). The scene sells the mood (warm room, a person, a phone on a tripod) more than the product. How it works, right below, carries the real screens.
- **The poster is the LCP** at 44 KB; it must be preloaded or the hero paints late.

### Open questions (round 9b)

1. Is a soft phone screen on retina acceptable, or should the scene be generated again at 1920 wide or more?
2. The phone shows the real Full take screen, whose recording marks are red, so nothing on it says Sayfie at a glance. I would leave it true to the app rather than paint saffron on it. Agreed?

## Round 10

The founder changed two things in the dark ending: "ujung atas bukan rounded harusnya", and the banner now reads from the top "Let's go," / the audience word / "Say what you wanna say. To the world!". Gilfoyle set the details: the straight edge on every page, the box stays the focus, the tagline stays small but must read at 390, the screen reader hears one sentence, the chips go if they crowd.

Files: `mockup/home-10.html`, `pricing-10.html`, `tools-10.html`, `tool-thumb-scroll-10.html` on `mockup/r10.css` (after `r9.css`; `?band=1|2|3|4|still` picks the banner frame), the sheet `mockup/r10sheet.html`. Renders: `exports/r10-banner-footer.png`, `exports/r10-home-1440.png`, `r10-home-390.png`, `exports/parts/r10-banner-states.png`, plus `exports/parts/r10-band-*.png` and the three inner pages at 1440 (`exports/parts/r10-pricing-1440.png`, `r10-tools-1440.png`, `r10-tool-thumb-scroll-1440.png`).

### What I decided

- **Straight edge, no radius,** on all four pages. Paper meets #1e1e1e on one hard line. The `?edge` switch is gone from the round 10 pages.
- **Three rows, three sizes.** "Let's go," in ivory at about half the box's size (24 to 56px), the saffron box unchanged (38 to 104px) as the biggest thing, the tagline at about a quarter (20 to 28px, up from 19 to 26, since it is now the closing line). The tagline is `--text-2` and "To the world!" saffron text, tilted 1.5deg like the hero ribbon, with no box, so the page closes on the words it opens with.
- **Lower case in the box stays.** After "Let's go," the word continues the sentence ("Let's go, language learners."), so lower case is correct. A capital would read as a new sentence.
- **No chips.** Three rows already carry the message. A row of six saffron pills under them would compete with the one box. Reduced motion shows one word, still.
- **Nothing jumps.** Each row is centred on its own and the box's row has a fixed height, so a new word only changes the box's width. Every frame renders at exactly the same height (872 at 1440, 709 at 390), and rows 1 and 3 sit at the same pixels in all of them.
- **One sentence for screen readers.** The h2 holds a visually hidden sentence naming all six audiences, the visible rows are `aria-hidden`, and there is no `aria-live`. I named all six, not just "language learners", because the moving word is hidden from screen readers, so otherwise they would only ever hear one audience. The h2 takes focus (`tabindex="0"`), and focus pauses it.

### What I checked in the renders, and what I did not

- **Seen:** the banner at 1440 and 390 in all five frames (language learners, the mid-slide frame, job seekers, teachers, still), both sheets, Home at 1440 and 390, and the endings of Pricing, Tools and the Thumb scroll page at 1440 (all straight, the same banner).
- **Not checked:** the motion itself (the mockup shows frames, not the animation), the focus ring on the heading, a real screen reader reading the h2, inner pages at 390, and widths below 390 (the tagline should wrap before "To the world!", by the no-break spaces, but I did not render it).

### Weaknesses

- **The tagline nearly fills 390** (about 328 of 342px). On a 360 phone it wraps into two lines, which is fine but less tidy.
- **A focusable heading is unusual.** It is the cheapest way to give keyboard users a pause without a visible button, but some screen readers announce "heading, clickable". An alternative is to make the box itself focusable, which then cannot stay `aria-hidden`.
- **The founder wrote "Content creator".** The list still says "creators". "content creators" is longer than "language learners" and would make the widest box wider at 390 (it still fits, about 330px, not rendered).

### Open questions (round 10)

1. "creators" or "content creators" in the list? I would keep "creators": it is shorter and covers more than video makers.
2. Tagline in two colours (grey, then saffron "To the world!"), or all one colour? I recommend two, because the saffron ties the ending to the hero.

## Round 10b

The founder asked for a bigger "Let's go," and a slightly bigger tagline, nothing else. Files are the round 10 ones, changed in place: `mockup/r10.css`, the four `-10.html` pages (the first sentence of the tagline now has its own span, `band10__say`), `mockup/r10sheet.html`, and `mockup/frame.html` with `render.mjs` (a `fw` width so a 360 render is possible). Renders, overwritten under the same names: `exports/r10-banner-footer.png` (now with 360), `exports/r10-home-1440.png`, `r10-home-390.png`, `exports/parts/r10-banner-states.png`, plus `exports/parts/r10-band-360-1.png`.

### What I decided

- **"Let's go," at clamp(30px, 12.17px + 4.571vw, 78px):** 30 of the box's 38 at 390 and 78 of its 104 at 1440, so about three quarters, as Gilfoyle suggested. It is now clearly a headline of its own, and the box still leads by a quarter. Going bigger would turn the two rows into a pair of equals.
- **The tagline at clamp(22px, 17.17px + 1.238vw, 35px),** line-height 1.25. At 1440 it stays one line (about 575px).
- **A planned line break under 1024:** "Say what you wanna say." on the first line, "To the world!" on the second, each kept whole. The two lines also read better than one squeezed line did, because the saffron "To the world!" gets a line of its own as the last word.
- **Gaps:** "Let's go," to the box clamp(10px to 18px), the box to the tagline unchanged (22 to 34px). The three rows still read as one sentence, and every frame is still the same height (906 at 1440, 750 at 390), so rows 1 and 3 never move.

### What I checked, and what I did not

- **Seen:** all five frames at 1440 and 390, frame 1 at 360, both sheets, Home at 1440 and 390 (the hero in those renders is the poster that was in `hero/draft/` at the time).
- **Not checked:** the motion, the focus ring, inner pages (same CSS, not rendered again), widths between 390 and 1024 (the two-line tagline holds there by the rule, but no render).

### Weaknesses

- **At 360 the box's tilted right corner is about 4px into the gutter** (the box stays 38px under 390). It is still inside the screen. Lowering the box's minimum would fix it, but needs a second breakpoint or a clamp that starts below 390.
- **Seen in passing, not mine to change:** at 360 the footer's "Help center" wraps onto two lines in the three columns.

## Round 10c

The founder: "untuk box saffron nya salah posisinya, harusnya yang sebelah kiri di bawah, sebelah kanan di atas, jadi miring ke atas bukan ke bawah", and the same for the hero's "To the world." ribbon. So every saffron ribbon and word box is now tilted 1.5deg counter-clockwise (rotate(-1.5deg)), the right side higher; the founder, round 10c; the live site's 1.5deg clockwise is not kept.

### What I flipped

- **The hero ribbon "To the world."** on Home (`.ribbon`, 1440 and phones).
- **The h1 ribbon on the three inner pages:** "every tool." on Pricing, "is free." on Tools, "Use your thumb." on the tool page. They use the same `.ribbon`, so they flip with it.
- **The banner's word box** (`.w6`, every frame, the slide included) and **the banner's saffron "To the world!"** (`.band10__world`).
- **Not flipped:** the Tools wall pills (their alternating ±1.5deg), the card hover tilt, the phones, the Download hint's arrow.

It is one rule at the end of `mockup/r10.css` (`.ribbon, .w6 { transform: rotate(-1.5deg); }`), plus `.band10__world` changed in place. The angle is unchanged; only the direction changed.

### Renders and checks

Renders: `exports/r10-first-screen-1440.png` (new: the first screen at 1440, 390 and 360; it replaces `r9-first-screen-1440.png` as the current one), `exports/r10-banner-footer.png`, `exports/r10-home-1440.png`, `r10-home-390.png`, `exports/parts/r10-banner-states.png`, and `exports/parts/r10-first-*.png`, `r10-band-*.png`, `r10-pricing-1440.png`, `r10-tools-1440.png`, `r10-tool-thumb-scroll-1440.png`.

- **Seen:** the hero ribbon at 1440, 390 and 360, where its raised right end clears "wanna say." (closest at the phone widths, about 3 css px under the "y" of "say."); all five banner frames at 1440 and 390, and frame 1 at 360, where the raised corner clears "Let's go," and the tagline; the dark inset edge still at the bottom of every box; the three inner pages' ribbons at 1440.
- **Not checked:** the inner pages on phones, the motion, widths between 390 and 1024.
