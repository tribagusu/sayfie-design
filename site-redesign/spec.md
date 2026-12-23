Engineering spec for the sayfie.app redesign (direction A, cheerful): tokens, type scale, shared components with their states, phone behaviour, motion, assets per page and the site limits, for Home, Pricing, Tools and the tool page template.

Related: [[ux]] (every word, playback rules, the 12 tools table), [[tool-pages]] (the words of every tool page), [[directions]] (why it looks like this, rounds 1 to 10), [[brand]].

**Round 10 (current, on top of round 9):** the dark ending meets the paper on a straight full-width edge, and the banner is three centred lines ("Let's go," / the word box / "Say what you wanna say. To the world!"), 12.6; round 10b made rows 1 and 3 larger and breaks the tagline between its sentences below 1024. Mockups: `home-10.html`, `pricing-10.html`, `tools-10.html`, `tool-thumb-scroll-10.html` (`r10.css` after `r9.css`). Renders: `exports/r10-*.png`.

**Round 9 (every page, still current where round 10 does not change it):** the body is light paper (header, hero, How it works, inner pages) and every page ends in one dark #1e1e1e block, the banner and the footer. **Section 12 is the single source of truth.** Mockups: `home-9.html`, `pricing-9.html`, `tools-9.html`, `tool-thumb-scroll-9.html` (`r9.css` on top of the round 8 stack). Renders: `exports/r9-*.png`.

**Round 8 (superseded):** the site dark at #2c2c2c, ending in a light paper banner and footer. Renders: `exports/r8-*.png`.

**Round 7 (superseded):** the whole site is dark. Section 12 was then the source of truth for Home, Pricing, Tools and the tool page; where it differs from sections 2 to 11, section 12 wins. Sections 2 to 9 (the light paper direction) are **superseded** and stay as a record and for the parts section 12 points back to (type scale, the How it works mechanics, the page structure); section 1 (site limits) still binds. Section 11 (round 6) is superseded where 12 changes it: the header (N-2 now), the hero (the Tim scene, not H-1 or H-3), the Pause buttons (gone) and the banner. Mockups: `home-7.html`, `pricing-7.html`, `tools-7.html`, `tool-thumb-scroll-7.html` (`base.css`, `site.css`, `pages.css` on inner pages, `how.css`, `r6.css`, `r7.css`). Renders: `exports/r7-*.png`.

Mockups (reference only, not production code): `design/site-redesign/mockup/`. Shared style: `site.css` (with `base.css` for fonts, wrap, grid, phone frame). Page style: `pages.css`. Home, two versions until the founder picks (round 5): `home-5a.html` (round 1's Home A kept: `base.css`, `a.css`, `how.css`, `r5a.css`) and `home-5b.html` (round 4's style: `base.css`, `site.css`, `pages.css`, `how.css`). How it works V1 and the step 4 globe live in `how.css`, shared by both; `.how.calm` is 5-A's quiet skin of the same parts. `home.html` (round 4) and `r2.html` stay only as records. Pricing: `pricing.html`. Tools: `tools.html`. Tool page: `tool-thumb-scroll.html`. Renders: `design/site-redesign/exports/r5-*.png` (current); `r4-*`, `r3-*` and `r2-*` are history.

## 1. Site limits (non-negotiable)

- No inline `style` attribute in production. The mockups use one only for the hidden SVG filter; build it as a class.
- No `define:vars`. Values that change per element (a stage height, a rider position) are classes or `data-*` attributes with CSS rules.
- Two fonts only: Bricolage Grotesque (display, `opsz` 96, weight 800) and Plus Jakarta Sans (UI, 500 to 800). Both self-hosted.
- Nothing from another origin: fonts, icons (inline `lucide-static` SVGs, as today), posters and clips are all served from `sayfie.app`. The CSP needs no change: `default-src 'self'` in `astro.config.mjs` already covers video from the site's own origin (checked by Gilfoyle, 2026-12-17).
- One breakpoint: `1024px`. Every size between 390 and 1440 is a `clamp()` interpolated linearly: `clamp(a, a - (b - a) * 390 / 1050 + (b - a) / 10.5 vw, b)`.
- No tracking, no storage: the "paused for the whole visit" state lives in memory only.

## 2. Tokens

> **Superseded (round 7):** the light tokens below are history; the site uses the dark tokens of 11.1 and 12.1. The same goes for the light looks in sections 4 to 9: section 12 restyles them.

Names from `sayfie-marketing/src/styles/tokens.css` are reused as they are. Only the ones marked **new** are added.

```
token            value                                  note
--bg             #f7f4ed                                page
--bg-raised      #fffcf5                                cards, header capsule, Play/Pause
--sunny-soft     #fdf0d9                                hover fill, open FAQ icon ground, Pro note (r2.css called it --tint)
--line           #e4dece                                hairlines, FAQ rows, fact cards
--line-strong    #cec6b3                                dashed paths, inactive steps
--text           #33302a                                body (12.0:1 on --bg)
--text-2         #57534a                                leads, card lines (7.0:1; 7.48:1 on --bg-raised)
--text-3         #6f6a5f                                small facts (4.9:1)
--sunny          #f0b449                                stage, ribbon, Free card, closing band
--sunny-ink      #2e2008                                outlines, hard shadows, ink on saffron (8.5:1)
--sunny-text     #8a5d12                                current page, links (5.2:1 on --bg, 5.1:1 on --sunny-soft)
--sunny-dark     #d0913a   new (live site's name)       the ribbon's inset bottom edge, as `.highlight` in `Hero.astro` today
--ink            #1a1300                                Pro card ground
--on-ink-2       #d9cfb8   new                          quiet text on --ink (11.9:1)
--pop            0 4px 0 var(--sunny-ink)    new        hard shadow, pressable things
--pop-lg         0 6px 0 var(--sunny-ink)    new        active step, plan cards, hovered tool card
--pop-sm         0 3px 0 var(--sunny-ink)    new        Play/Pause, wall pills
--shadow-phone   0 30px 60px -14px rgba(46,32,8,.35), 0 6px 16px rgba(46,32,8,.14)   new
--radius-pill    100px                                  (exists)
--radius-xl      26px                                   (exists)
--radius-card    clamp(22px, 20.51px + .381vw, 26px)    new
--radius-stage   clamp(28px, 23.54px + 1.143vw, 40px)   new
--gutter         replace the stepped 20/40/80 with clamp(24px, 3.2px + 5.333vw, 80px)
--content        1280px                                 (exists)
--col-gap        clamp(12px, 7.54px + 1.143vw, 24px)    new
--ease           cubic-bezier(.2, .8, .2, 1)            new
```

Retired by this redesign: every `--tool-*-soft/-tag/-ink` (no tool colours anywhere; the purple Thumb scroll tag goes), `--mint*`, `--night` on the marketing pages. `--bg-tint` (#faeeda) is unused; keep or drop.

Never: white text or icons on saffron (1.85:1). Ink on saffron is the approved pair.

Never: the D1 mark on anything but its **saffron tile with the ink face** (the founder, round 6: "only the yellow-ground logo, the others look bad, don't use them"). That rules out the ink tile, the white one-colour master and the round 5 white-tile proposal (`proposed-d1-symbol-white-tile.svg` is withdrawn). On dark grounds use `sayfie-lockup-horizontal-dark.svg` (saffron tile, ivory word); on light grounds `sayfie-lockup-horizontal-light.svg`. A saffron ground gets no mark at all, because the tile would vanish into it. The favicon is out of scope. The step numbers (01 to 04) may stay ink; they are not the mark.

## 3. Type scale (390 to 1440)

```
role          token          390    1440   clamp
Home h1       --h1           50     102    clamp(50px, 30.5px + 5vw, 102px)
Page h1       --t-h1         46     84     clamp(46px, 31.89px + 3.619vw, 84px)
Tool h1       (tool page)    42     67     clamp(42px, 32.71px + 2.381vw, 67px)
h2            --t-h2         34     56     clamp(34px, 25.83px + 2.095vw, 56px)
h3            --t-h3         22     26     clamp(22px, 20.51px + .381vw, 26px)
Closing h2    --t-close      46     100    clamp(46px, 25.94px + 5.143vw, 100px)
Lead          --t-lead       18     24     clamp(18px, 15.77px + .571vw, 24px)
Body          --t-body       16     17     clamp(16px, 15.63px + .095vw, 17px)
Free price    (plan)         76     132    clamp(76px, 55.2px + 5.333vw, 132px)
UI labels     fixed          13-17  13-20  weight 700-800, Jakarta
```

Display text: Bricolage, weight 800, `opsz` 96, line height .95 to 1.05, letter spacing -.03em to -.045em. Body: Jakarta 500 to 700, line height 1.4 to 1.55.

## 4. Components

Common states for every interactive component:

- **Focus:** `:focus-visible` gets a 3px `--sunny-ink` outline with a 3px offset. Never removed.
- **Disabled:** none on the site. Before launch, app actions are the status label, which is a label, not a disabled button.
- **Reduced motion:** every transition and animation goes to 0 s; nothing tilts on hover; clips follow ux.md 7.

```
component        what it is                                                    hover                         active (press)                       notes
Header           raised capsule, 2px ink border, --pop, sticky; 60 to 72 tall   link fills --sunny-soft      -                                    current page: --sunny-text, --sunny-soft fill, 2px inset ring, aria-current="page"
                 desktop: grid 1fr auto 1fr: logo left, Tools and Pricing
                 centred in the capsule, status right (founder, round 4)
Tools count      saffron 26px badge "12" in the Tools button                   -                            -                                    tabular numbers
Phone menu       full-screen paper sheet; bar repeats the capsule; 12 tools    -                            -                                    focus trapped; Close returns focus to the menu button; 44x44 buttons
                 as text in 3 groups; See all tools, Pricing; status block
Status label     saffron pill, ink dot with a soft ring, "Coming soon on iOS"  none (not focusable)          none                                 variants: lg (60px), ink (on saffron), block (full width). After launch it becomes the App Store badge or "Get the app" button
Button (.btn)    raised pill, 2px ink border, --pop                            fill --sunny-soft             moves down 4px into its shadow       e.g. "Compare Free and Pro"
Sticker          the D1 master SVG, own tilt, absolute, pointer-events none   -                            -                                    never recoloured, re-tilted, outlined or shadowed; clear space 1/4 of its height; never on an ink tile (section 2). No hero sticker since round 5
Ribbon           <mark> on its own line: a rounded box rising to the right     -                            -                                    as the live site's `.highlight` but `rotate(-1.5deg)` (round 10c), `box-shadow: inset 0 -5px 0 var(--sunny-dark)`,
                 (no page-edge bleed since round 5)                                                                                                radius .16em, padding 0 .14em .06em, margin-left -.07em so the text lines up with the h1. Variants:
                                                                                                                                                   saffron (heroes); `--light` (closing, recommended: --bg-raised, ink text, inset --line-strong);
                                                                                                                                                   `--ink` (closing option: ink, saffron text, inset #000). No sticker beside it. Phone: same
Clip stage       saffron (or --sunny-soft) rounded stage, phone frame, video   -                            -                                    the phone image is the poster; Play/Pause bottom right
Play/Pause       44x44 raised circle, 2px ink border, --pop-sm                 fill --sunny-soft             moves down 3px                        aria-label "Pause the video" / "Play the video"; pausing one pauses all (ux.md 7)
Closing band     saffron section: sticker, h2 with the light ribbon, price     -                            -                                    phone: sticker in flow above the h2 (56px); desktop: 168px at the top right. No sticker since round 6 (no mark on saffron)
                 line or who pills, privacy promise; sizes to its content                                                                          (section 2); Home has the banner instead (11.7)
Footer           own strip on --bg under a 2px ink rule: colour lockup         underline 2px                -                                    "Android Coming" tag --sunny-text on --sunny-soft; column heads --sunny-text
                 (d1-lockup-light.svg, 30px), name, status, 3 link columns
Price card       Free: saffron, ink border, --pop-lg, no sticker, $0, 5      -                            -                                    equal height on desktop; Free list sits at the bottom of its card (items 19px, 26px apart, so no gap opens under $0)
                 checks. Pro: --ink ground, saffron name, saffron hard
                 shadow, dashed saffron trial box, 3 plus items, status block
FAQ              native <details>/<summary>, 2px --line rows, 60 to 64 tall    icon fills --sunny-soft       -                                    open row becomes a raised card with ink border and --pop; icon turns saffron, plus becomes minus (rotate .2s). Works without JS
Tool card        whole card is one link; raised, 2px ink border, poster 4:5    lifts 4px, tilts -1deg,       moves down 2px, shadow 0             desktop with a mouse only: hover attaches and plays the hero clip, thin saffron progress bar on the poster; leaves: pause, back to poster
                 (top of the screen), name (display), line                      --pop-lg
Tool tag         icon in a saffron circle + name, raised pill, ink border      -                            -                                    replaces the coloured tags
Wall pill        /tools/ hero: tool name + icon, raised pill, --pop-sm         lifts 2px, tilts -2deg        moves down 3px                       jump link to the card; desktop pills carry a fixed ±1.5deg tilt
Fact card        icon in saffron circle + one fact, raised, 2px --line          -                            -                                    max 4, 12 words or fewer each
Step block       How it works: one of 4 track blocks, number + name           lifts 2px (desktop)          -                                    done: ink; active: saffron up to the progress, --pop-lg; next: raised, --text-3. role=tab
Video tile       step 4: a 9:16 crop of Tim's real take, 2px ink border,       -                            -                                    the only "screen" of step 4; no platform chrome, no counts, no names
                 10px radius, --pop-sm, a thin saffron progress line
Who pill         closing on Home: audience words as pills, the first ink        tilts -3deg (desktop)         -                                    phone shows 4 of 6
Pager card       Previous / Next text card: arrow label, icon, name, line      fill --sunny-soft, lifts 2px moves down 4px                        no pictures
```

**Tilt (round 10c):** the ribbon, the banner's word box (12.6) and the banner's saffron "To the world!" are all tilted 1.5deg counter-clockwise (rotate(-1.5deg)), the right side higher; the founder, round 10c; the live site's 1.5deg clockwise is not kept. The inset bottom edge stays at the bottom, because it is drawn inside the box and turns with it. The Tools wall pills, the card hover and the phones keep their own tilts.

## 5. Pages

### Home (two versions until the founder picks, round 5)

Both: nav centred on desktop, hero with the tilted saffron ribbon and no sticker, How it works V1 with the dark globe as step 4 ("Share your video with the world."), the closing band (light ribbon, who pills, promise) and the paper footer.

- **5-A** (`home-5a.html`, round 1's Home A kept): paper page, soft raised header capsule (no ink line, no hard shadow), dark status pill, a pale `--sunny-soft` hero stage with two upright overlapping phones. How it works in the calm skin (`.how.calm`): blocks without borders or hard shadows (next: ink at 7%, done: `--text`, active: a flat saffron fill), a 12px dark dot instead of the symbol on the playhead, a `--sunny-soft` stage. Closing: light ribbon, no sticker.
- **5-B** (`home-5b.html`, round 4's style): ink-outlined header with `--pop`, saffron status, saffron hero stage with tilted phones, the full track (ink outlines, the D1 symbol on the playhead). Closing: light ribbon (its white-tile sticker is withdrawn since round 6). Superseded for Home by section 11.

### Pricing

1. Hero: h1 "Free, with / every tool." (ribbon on line 2), the lead, then the two cards. Desktop: words in columns 1 to 5, cards in 6 to 12 side by side. Phone: words, Free, Pro, stacked.
2. Questions about plans: the 12 FAQs from ux.md 9.2, the first open by default. Desktop: h2 in columns 1 to 4, list in 5 to 12.
3. Closing: "Start free / today.", the price line, the promise, the footer.

No price figure, no 4K, no comparison table. "Your price is shown in the App Store, in your currency." sits as one quiet line under the two cards (centred under them on desktop), as ux.md 9.4 places it; it left the Pro card in round 4 so both cards hold the same amount and the Free card has no gap.

### Tools (`/tools/`)

1. Hero: h1 "Every tool / is free.", the line, the status. Right (desktop) or below (phone): the wall, the 12 names in 3 groups as jump links. No pictures on the first screen.
2. Practise and record (5 cards), 3. Edit (5 cards), 4. Keep (2 cards) with the Pro note beside it ("Pro adds the AI voice, 1080p saves and longer takes." and the "Compare Free and Pro" button).
5. Closing: "Ready to say it / on camera?"; the privacy band's PRV-1 words are the closing's promise line.

Desktop: cards 5 across. Phone: 2 across, posters only, nothing plays.

### Tool page (template, Thumb scroll built)

1. Hero: tool tag, h1 (ribbon on the second line, `white-space: nowrap`), line, fact with a check. Desktop: words in columns 1 to 5, stage in 6 to 12 with the phone at 300px. Phone: words, then the stage (480px tall, phone 214px), both on the first screen.
2. In the app (optional slot, kept in the template): one to three clips or stills under an h3, only for a tool whose hero clip cannot show the whole gesture. Thumb scroll has none (round 4): its clip already shows hold, slide and let go.
3. The details: up to 4 fact cards (2 by 2 on desktop), then Previous and Next. This section sizes to its content (112px above, 120px below on desktop), not to a screen.
4. Closing: "Try <Tool> / on your iPhone.", the price line, the promise.

## 6. Below 1024px

- Header: logo and the 44x44 menu button; the full-screen menu replaces the Tools panel.
- Sections size to their content instead of one screen each; the inner page hero top is 116px. The closing band sizes to its content on every width.
- Grids collapse: page heroes stack (words first), plans stack, FAQ is one column, tool cards 2 across, fact cards 1 column, pager 2 across.
- Hover-only behaviour (card lift, clip on hover) is off; `(hover: hover) and (min-width: 1024px)` gates it.
- Landscape phone counts as under 1024; a clip stage is at most 70% of the viewport height so Play/Pause stays visible.

## 7. Motion

```
what                         duration   easing    note
Hover fills                  150 ms     --ease    links, buttons, FAQ icon
Press into shadow            90 ms      --ease    buttons, Play/Pause, pills (translateY to the shadow depth)
Card lift on hover           160 ms     --ease    tool cards, pager, wall pills
FAQ plus to minus            200 ms     --ease    rotation of the vertical bar
How it works step change     600 ms     --ease    playhead, phone and disc slide to the active block; block fill grows with the clip
Step 4 globe (S4-a)          see section 8.1
Sticker "pop"                once       -         plays once on load, never loops (brand rule)
```

`prefers-reduced-motion: reduce` sets all of these to 0, no tilts, no auto-advance, no autoplay.

How it works at its edges (the order, step 4's 5.0 s, what a pick does, what stops it): `design.md` 5.1. Step 4's animation plays each time step 4 becomes the active step, never looping inside the step.

## 8. How it works on Home (V1 "the track", final)

The founder chose V1 in round 4. V2 is dropped.

- **Structure:** h2 "From script to video", then the track (ruler with 5 timecodes on desktop, four step blocks), then one big saffron stage that fills the rest of the screen. The playhead carries the small D1 symbol; its line runs from the ruler through the active block and on into the stage (`.v1__line`), so track and stage read as one piece.
- **Playhead position:** `left: calc((100% + 8px) / 4 * (s - 1) + (100% - 24px) / 4 * p)`, `s` the step (1 to 4) and `p` the clip's progress (0 to 1), from `data-*` attributes and CSS, never inline style.
- **Stage, steps 1 to 3:** a `--sunny-soft` disc (470px desktop, 300px phone) and the phone (316px desktop, 210px phone) hang under the playhead; on desktop their centre is clamped to 230px from each stage edge. The step label (number chip + name) and the sentence (44 to 56px display) sit on the free side: right for steps 1 and 2, left for 3 and 4. The phone bleeds off the stage bottom on purpose.
- **Phone (under 1024):** blocks show the number only, 52px tall; the stage holds the label and sentence on top, the disc and phone below.
- **Step 4 "Post it":** sentence "Share your video with the world." No phone and no app screen: the stage shows Tim's real take spreading to the world (below). It connects to the hero's "To the world.".
- **Behaviour:** one clip at a time, each plays once and hands over to the next step; blocks are tabs (arrow keys); reduced motion and JS off follow ux.md 7 (the active step's still, step 1 by default).

### 8.1 Step 4: S4-a "the dark globe" (founder, round 5)

S4-b "Day and night" is dropped. The globe is CSS and SVG over still images, never a video file. The world box is one 600 x 560 SVG `viewBox` with the tiles absolutely placed in the same units (as %), so lines and tiles stay aligned at every width. Desktop: `width: min(540px, 46%)`, 56px from the stage's right edge, vertically centred. Phone: 12px from each stage edge, centred at 59% of the stage height (under the sentence). Mockups: `home-5a.html` and `home-5b.html` with `?state=4&frame=1|2|3`.

```
part            style                                                               note
globe body      fill --ink; 3px --sunny-ink stroke (5-B), no stroke (5-A)           dark so the saffron dots show (founder)
grid            latitude and longitude ellipses, stroke #fffcf5 at .2, clipped      rim ring #fffcf5 at .14
dots            6; unlit: #fffcf5 at .3; lit: --sunny + a saffron glow at .28        light as their tile lands
arcs            two strokes on one path, both dash .1 13, round caps:               the ink under-stroke keeps the dots readable on cream
                under 8px --sunny-ink (5-A: 7px --text), top 4px #fffcf5            and on saffron, and over the globe
tiles           14% of the box, 3px #fffcf5 border, 11px radius,                    the light edge separates a dark take from the dark globe
                0 0 0 2px --sunny-ink ring (5-A: 1px at .5), soft drop shadow,
                thin saffron progress line at the bottom
sparkles        3, ink (5-B) or --sunny-text (5-A), end frame only
```

Frame 1: the take, big (a third of the box), over a small faded globe (scale .6, opacity .55), no arcs, no dots lit. Frame 2: the globe grows to full size, the take settles at its bottom edge, two copies travel up along arcs to the upper left and right, their dots light. Frame 3 (end and reduced-motion still): four copies around the globe, four arcs, all six dots lit, sparkles.

Motion (once per visit of step 4, never looping): 0 to 400 ms the main tile settles (scale and position); 300 to 1400 ms copies appear in turn, 150 ms apart, each moving from the main tile along its arc (CSS `offset-path` on the arc's path, or a translate keyframe to the end position) while its arc's dashes draw in (`stroke-dashoffset`); dots fill as their tile lands; sparkles fade in last. `--ease`, total about 1.6 s. Reduced motion: frame 3 at once.

Rules: tiles are real app output only (crops of Tim's take with his captions); no platform logos or screens, no view counts, comments, names or invented viewers, no hearts; sparkles are the only reaction. No non-Latin text.

## 9. Assets per page

All clips: `<video muted playsinline preload="none" poster>`, AV1, HEVC (300 KB or less), H.264 (400 KB or less). Posters AVIF 40 KB or less, the clip's first frame. Recording screens use the app's raised Darkness; screens already captured dark are not darkened again.

```
page            clips                                              posters / stills
Home            H1 Listen, H2 Full take, S2 Split take,            4 posters (H1 reused by step 1) + 4 video tiles for
                S3 Captions (4 files); step 4 has no clip           step 4: AVIF 450x800, 25 KB or less each, cropped
                                                                    from the take (see below)
Pricing         none                                               none (SVG brand only)
Tools           10 hero clips, attached on hover only              12 posters: 10 clip first frames + Day 1 vs today
                (desktop with a mouse); none on phones              still + Storage still. 4:5, top of the screen
Thumb scroll    1: the knob held (white), slid up, script back     1 poster (no In the app stills since round 4)
                two lines, let go, script carries on
Other tools     per ux.md 8.2 table, never more than 3 per page     per ux.md 8.2
```

Step 4 tiles today: `mockup/assets/post/take-first.png` ("This is my first"), `take-name.png` ("my name is Tim."), `take-hi.png` ("Hi,"), `take-street.png` (the overlay street photo), cropped to the video only from `tools-captions-hero`, `tools-captions-edit-a-line`, `tools-captions-lines` and `tools-b-roll-hero`. For the build, export them from the real take in the app instead of cropping screenshots. The globe, arcs, dots and sparkles are inline SVG drawn by hand; no map data. If the founder later wants real continents, a public-domain world outline (for example Natural Earth, simplified) is an asset to find and check at build time, not now.

Tools posters: Trim starts lower on its screen (`margin-top: -49.75%`) to show the trim handles and the 0:02.3 tag; Captions uses `tools-captions-lines` started lower (`-74.6%`) to show the Lines pane, so the two no longer look alike.

Source screens today: `design/site-screens/app/tools-<slug>-hero.png` (Overlay still uses `tools-b-roll-*`; its tab bar says "B-Roll", so the card crops to the top of the screen and the new recording must show "Overlay").

## 10. What the mockups fake

- `--screen` stands in for `100svh`; sections are `min-height: 100svh` on desktop in production.
- The SVG gamma filter stands in for the app's Darkness setting; production posters are captured with Darkness on.
- `?hover=1` shows one hovered tool card (Split take); `?menu=1` opens the phone menu.

## 11. Home, round 6: dark (superseded by section 12 where they differ)

> **Round 7:** 11.1, 11.2, 11.6 and 11.8 still hold. Replaced by section 12: 11.3 (header), 11.5 and 11.11 (hero), every Pause button (11.5, 11.6, 11.7), 11.7 (banner ground and layout) and 11.9 (other pages). 11.4 holds except "where" (12.3).

Four parts, in order: the hero (a video panel), How it works (V1 from 5-B, dark), the banner, the footer. No closing band and no "Coming soon" pill anywhere.

### 11.1 Dark tokens (new)

```
token            value      contrast                  use
--bg             #1c1c1c    -                         page, with a fine grain tile (grain.avif, 240 px, 4 KB or less, same origin)
--surface        #262626    -                         hero panel (H-1), next step blocks, chips
--surface-2      #303030    -                         done step blocks, Download hint, footer tag
--line           #3a3a3a    -                         hairlines, footer rule, next block border
--line-strong    #5a5a5a    -                         ruler ticks
--text           #f4f0e8    15.0:1 on --bg            headings, links
--text-2         #bdb8ae    8.6:1 bg, 7.7:1 surface   lead, promise, footer links
--text-3         #9a958c    5.7:1 bg, 5.1:1 surface   small facts, next step labels, ruler times
--max            1200px     -                         the widest any section's content gets (centred)
```

Saffron stays the one accent: `--sunny` on `--bg` is 9.2:1; ink (`--sunny-ink`) on saffron 8.5:1. Focus ring on dark: 3px `--sunny`, 3px offset. `--sunny-soft`, `--bg-raised` survive only inside the saffron stage (disc, Play/Pause).

### 11.2 Max width

Everything under the hero sits in `width: min(100% - 2 * --gutter, 1200px)`, centred (the reference uses about 1090 of 1440). The hero's words start on the same left edge; only the hero's video panel runs to the window's right edge. Checked at 1920 (`exports/r6-first-screen-1920.png`): the column stays 1200, the panel widens, nothing else does.

### 11.3 Header

No capsule, no ground, no border; absolute over the hero and it scrolls away (a transparent sticky header would sit on top of content). Height 72 phone, 92 desktop. N-1 (used, the literal reading of the founder's words): one group in the window's centre: lockup (30px), Tools with its "12" count (ivory on white at 12%), Pricing, Download; 28px gaps. N-2 (alternative, as the reference): grid `1fr auto 1fr`, lockup left in the column, links centred, Download right. Links: 16px, 700, ivory, hover fill white at 8%. Phone: lockup and the 44x44 menu button (white at 10%); the menu is the full-screen sheet, now dark, with a full-width Download and its hint at the bottom.

### 11.4 Download button (replaces every status pill)

```
part        spec
look        saffron pill, ink text 800, download icon (lucide "download"); header 44px tall, hero 56px; no border, no hard shadow
state       before launch: a <button aria-disabled="true" aria-describedby="hint">; click does nothing; cursor default
hint        "Coming soon on iOS", 13px 700 on --surface-2, 10px radius, saffron dot; shown on hover, keyboard focus and tap;
            header: under the button with a small arrow; hero: to the right of the button, so it never covers the line under it;
            phone menu: always shown under the button. role="tooltip"
after       becomes a real link to the App Store; the hint goes. No platform logo either way
where       header (desktop), hero, phone menu. Nowhere else
```

### 11.5 Hero

- **Height:** 100svh on desktop (min 640). Words left, in the 1200 column, 440px wide, vertically centred (nudged 4% up).
- **Words:** h1 "Say what you wanna say. To the world." at `clamp(40px, 34.06px + 1.524vw, 56px)`, ivory, line height 1.02; "To the world." in the saffron ribbon (rotate 1.5deg, inset 4px `--sunny-dark`). Lead "Practise your English script, then record your video." at `clamp(17px, 15.89px + .286vw, 20px)`, `--text-2`. Then Download (56px) and "Free, with every tool. No account needed." (15px, `--text-3`).
- **Video panel:** absolute from `left: column-left + 400px` to the right, top and bottom edges, under the transparent header. Overlay: `--bg` fading out over its left 34%, a 20% top scrim (so the header reads) and a 16% bottom fade into the page. Play/Pause 44x44 at the bottom right, on the column's right edge: dark glass (`--bg` at 55%, blur 6px, 1.5px ivory at 50% ring, ivory icon).
- **H-1 (recommended, used):** the panel is `--surface` with a soft saffron light (radial, 34% at the centre to 0) behind two upright phones: H1 Listen (`--w` 34.5% of the screen height) behind, H2 Full take (36.5%) in front and slightly higher, centred between the words and the column's right edge.
- **H-2 (alternative):** the Full take itself fills the panel (no frame), darkened to 62%, and two cards cut from the real Listen screen float in front (the script lines with "Tim." highlighted, and the player controls), 1px white-16% edge, 14px radius.
- **Phone:** words first (top 112), then the panel full-bleed, 500px tall, top and bottom fades.

### 11.6 How it works, dark

The markup and behaviour of section 8 (V1, 5-B's version, the dark globe at step 4) inside the 1200 column. Only the parts outside the stage change: h2 ivory; ruler ticks `--line-strong`, times `--text-3`; blocks: next = `--surface` with a 1.5px `--line` border and `--text-3`, done = `--surface-2` with ivory text, active = saffron border, saffron up to the clip's progress and `#f6d595` after it (so ink text reads over both), no hard shadow; the playhead line ivory, its head the saffron-tile symbol. The stage stays saffron: it is the page's one big colour field, and the dark globe disappears on a dark stage. The step sentence is 40% of the stage wide (was 44%) so it clears the phone in the 1200 column.

### 11.7 Banner (before the footer)

- **Words:** "Say what you wanna say." with a small "To the world." ribbon, `clamp(18px, 16.51px + .381vw, 22px)`, `--text-2`. Then the big line: "For" (ivory) and one audience word in a saffron box (ink text, rotate 1.5deg, inset 6px `--sunny-dark`, radius .16em), `clamp(36px, 14.46px + 5.524vw, 94px)`; the box never wraps. Then the privacy promise (16px, `--text-2`, saffron lock icon). No button, no pill, no logo.
- **Ground:** dark, the word in saffron (recommended). The alternative, a saffron panel in the column with the word in an ink box, is drawn in `exports/r6-banner.png`; it makes a second big saffron field right after the How it works stage.
- **Motion:** the words, in order: language learners, teachers, creators, founders, job seekers, shy people. Each holds 1.8 s, then slides up out of the box while the next comes up from below (0.4 s, `--ease`) and the box's width eases to the new word. It loops, starts only when the banner is in view, and stops when it leaves.
- **Stopping it (WCAG 2.2.2):** a 44x44 Pause button (ivory ring, no fill) at the banner's bottom right, in flow under the promise on phones; hover or focus inside the banner also pauses. Paused keeps the current word. Its label: "Pause the words" / "Play the words".
- **Reduced motion and JS off:** "For" and the six words as saffron chips (ink text, 2.05em tall), no box, no Pause.
- **Screen readers:** the h2 reads "For language learners, teachers, creators, founders, job seekers and shy people" (visually hidden text); the moving box is `aria-hidden`.

### 11.8 Footer

Dark, a 1px `--line` rule on top, `sayfie-lockup-horizontal-dark.svg` (28px), "Sayfie: English on Camera" in `--text-2`, no pill. Column heads saffron, links `--text-2` (ivory on hover, 2px underline), "Android Coming" tag `--surface-2` with `--text-2`, legal `--text-3`.

### 11.9 Other pages if they go dark too (not drawn this round)

Pricing, Tools and the tool page would take the same tokens, header, Download and footer, and lose their closing bands (the banner pattern or nothing). What needs real design work: the Free card (saffron on dark stays, but its ink outline and hard shadow go), the Pro card (today `--ink` on paper; on dark it needs `--surface` with a saffron edge so it still reads as the paid plan), the FAQ rows and tool cards (`--surface` with hairlines instead of ink outlines and `--pop`), the Tools wall pills, and the tool page's saffron clip stage, which can stay as Home's stage does. The Free card's sticker goes (no mark on saffron).

### 11.10 Assets and budgets

- `grain.avif` (new, same origin), the dark lockup masters (exist in `docs/brand/lockup/`).
- **The hero clips are now wider:** H-1 shows each phone about 310 to 330px wide at 1440 and up to 395px at 1920 (H-2 would fill up to 1140 x 1080). Section 9's 720px-wide budget (AV1, HEVC 300 KB or less, H.264 400 KB or less) has to be measured again at the new display size before the clips are encoded; Gilfoyle decides the new budget. H-2 would also need a landscape Full take recorded for the site, because a portrait take filling a wide panel blows the script text up to about 75px.
- `prefers-reduced-motion`: the hero clips show their posters, the banner shows the chips.

### 11.11 Hero H-3 (round 6b, recommended over H-1 if the take can be recorded)

The panel holds one sideways Full take, edge to edge, darkened to about 50% and faded into `--bg` over its left 26% (a mask on the picture, not over the chrome). Over it, the app's own chrome during a take, placed by `CameraLandscapeLayout` (lens on the left) on the panel below the header, at `--s` = 1.2 px per pt (1440), 1.44 (1920), 0.56 (phone):

```
part           app value (pt)                        place
script box     204 x 153, text 32, 1.5 white 42%     left 52, top 8
clock          red capsule, white dot, 15 semibold   right edge 232 from the far side, top 15
Stop           72 ring, 28 square radius 6, #e5573b  centre 96 from the far side, vertical middle
Flip           44 circle                             under Stop, 90 apart
hidden         tools, microphone, close X            (X left out of the site clip)
```

Listen floats as one upright phone (`--w` 16.5% of the screen height, 84px on phones) at the panel's lower left, under the script box. Phone: the panel is a 300px strip under the words. `prefers-reduced-motion`: the poster frame. The site clip is a composite (the take file plus the chrome) and needs its own weight budget (11.10).

## 12. Light body, dark ending (single source of truth, round 9)

Round 9 (the founder, 2026-12-17: "bagian atas terang ... lalu bagian bawahnya gelap, sekitar #1e1e1e") turns round 8 round: **the page body is light paper** (header, hero, How it works, every inner page) and **every page ends in one dark block**, the banner and the footer, at #1e1e1e. Home, Pricing, Tools and every tool page share one header, one banner and one footer. Section 1 (site limits) still binds. Words: ux.md for Home and Pricing (Pricing unchanged, ux.md 9), [[tool-pages]] for tool pages. Where 12 differs from sections 2 to 11, 12 wins; where 12 points back to a section, that section's values apply as written.

Build note: the mockups stack `r6.css`, `r7.css`, `r8.css` and `r9.css` on the round 3 files. **Build from this section, not from the stack**: most of r6 to r8 is now overridden. One token set for the page, one for the dark block (12.1), and the components in 12.2 to 12.10.

### 12.1 Tokens

**The paper body.** The values of section 2 again (round 8 had renamed them `--paper-*`; that renaming is dropped). I kept `#f7f4ed`: it is the paper the founder has seen since round 1, warm enough that the dark block and the saffron both sit well on it, and every text token below passes AA on it. Contrast is WCAG.

```
token          value      contrast                                          use
--bg           #f7f4ed    -                                                  page ground, no grain
--surface      #fffcf5    --text 12.8:1, --text-3 5.3:1                      (= --bg-raised) track blocks, cards, FAQ open row, pager
--surface-2    #ece7dc    --text 10.6:1, --text-2 6.2:1, never --text-3      (= --bg-sunken) quiet fills
                          (4.4:1, fails)
--line         #e4dece    -                                                  hairlines
--line-strong  #cec6b3    -                                                  block borders, ruler ticks
--text         #33302a    12.0:1 on --bg                                     h1, h2, links
--text-2       #57534a    7.0:1                                              leads, card lines
--text-3       #6f6a5f    4.9:1                                              ruler times, small notes
--sunny-text   #8a5d12    5.2:1 on --bg, 5.1:1 on --sunny-soft               current nav link, menu group heads, tags
--sunny        #f0b449    1.7:1 on --bg (a shape, never text on paper)       the one saffron field, Download, the ribbon
--sunny-ink    #2e2008    8.5:1 on --sunny, 14.1:1 on --sunny-soft           text on saffron, the Download hint chip
--max          1200px                                                        column
```

**The dark block (new).** `.band6` and `.foot6` re-declare the same token names, so the banner and footer rules read the dark set without a second copy of them:

```
token          value      contrast                                          use
--night        #1e1e1e    ivory 14.7:1, saffron 9.0:1                        the block's ground (and the Pro card, 12.8)
--surface      #2a2a2a    ivory 12.9:1, --text-2 7.8:1                       (not used in the block yet)
--surface-2    #333333    ivory 11.1:1, --text-2 6.9:1                       the "Coming" tag
--line         #3a3a3a    -                                                  the hairline between banner and footer
--text         #f4f0e8    14.7:1                                             "For", the footer name
--text-2       #c4bfb5    9.1:1                                              tagline, footer links, the promise
--text-3       #9a958c    5.6:1                                              the legal line
saffron        #f0b449    9.0:1                                              footer column heads, the lock icon
```

Also checked: the Download pill's ink text on saffron 8.5:1; the hint (`--bg-raised` #fffcf5 on `--sunny-ink`) 15.5:1; the Pro card's quiet lines (#d9cfb8 on --night) 10.8:1; the menu's group heads (`--sunny-text` on paper) 5.2:1.

**Grain.** The paper has none: noise on light paper reads as dust, and it would cost a request for nothing. The dark block keeps a fine grey grain, as the dark site had: a 160 px tile, **AVIF 3.3 KB** (`assets/r9/grain.avif`, SVT-AV1 at CRF 8; above about CRF 20 the encoder smooths the noise away and the tile goes flat). `background: var(--night) url(grain.avif)`; the tile's mean is #1e1e1e, so the block reads #1e1e1e if the tile fails.

Saffron is the one accent. **One big saffron field per page** (12.7). The paper body uses the round 5 light components (section 4) without their stickers, status pills and Pause buttons: the active track block, the Free card, the wall pills, the open FAQ row and the pager keep their 2px ink edge and hard `--pop`. Focus ring: 3px `--sunny-ink` with a 3px offset on paper, 3px `--sunny` in the dark block and inset 3px `--sunny` on the hero scene.

### 12.2 Header (N-2, every page)

- **Layout:** as round 7: no ground, no capsule, no border; absolute over the page top, scrolls away. Desktop: `grid-template-columns: 1fr auto 1fr` in the 1200 column, height 92: the **light-ground lockup** (`d1-lockup-light.svg`, saffron tile, ink word, 30px) left, Tools (with its "12" count) and Pricing centred, Download right.
- **Links:** 16px 700 `--text`, hover fill `rgba(46, 32, 8, .06)`. The count: `--text` on `rgba(46, 32, 8, .08)`. The current page: `--sunny-text` on `--sunny-soft`, `aria-current="page"` (Tools is current on Tools and every tool page).
- **Phone (under 1024):** height 72, the small light lockup and the 44x44 menu button (`--text` on `rgba(46, 32, 8, .07)`). The menu is a full-screen **paper** sheet: the 12 tools in three groups (heads `--sunny-text`, names `--text`), "See all tools" and "Pricing" in `--text-2` under a `--line` hairline, then a full-width Download with its hint shown under it in `--text-2`.

### 12.3 Download

Look and behaviour as 11.4: saffron pill, ink 800, lucide "download"; before launch a `<button aria-disabled="true">`. On paper it gains the ribbon's darker saffron bottom edge (`box-shadow: inset 0 -3px 0 var(--sunny-dark)`) so it sits up off the paper; no outline. **The hint** "Coming soon on iOS" (hover, focus, tap) is an ink chip: `--sunny-ink` ground, `--bg-raised` text, a saffron dot, a 1px light ring (`rgba(255, 252, 245, .16)`) so it parts from the hero scene when it overlaps it.

```
place                       desktop (1024 and up)   phone
header                      yes, 44px                no (the menu button takes its place)
phone menu                  -                        yes, full width, hint always shown
page hero (every page)      no                       yes, 56px, after the lead (after the fact on tool pages)
anywhere else               no                       no
```

### 12.4 Home hero

**The clip (round 9b, real):** the HeyGen scene with the Full take screen laid on the phone. Files are in `design/site-redesign/hero/draft/`, measured:

```
file                         size        what
hero-scene-1280.hevc.mp4     126,245 B   HEVC, 1280 x 732, 5.83 s (140 frames), no audio, first <source>
hero-scene-1280.h264.mp4     211,573 B   H.264, 1280 x 732, same clip, second <source>
hero-scene-poster.jpg        43,943 B    1280 x 732, the clip's first frame: poster, reduced-motion and JS-off picture
hero-scene-master.mp4        1,069,241 B H.264, 1344 x 768, the master; not shipped
```

The second cut (2026-12-17, round 10, `hero/build-loop.sh`): the whole clip, still at both ends, plus 16 eased in-between frames from the last pose back to the first, so the loop has no cut and no fade; the script on the phone scrolls exactly one period (six lines) per loop, over a camera picture darkened to the app's Darkness 0.95 (round 10b). The first cut is kept in `hero/draft-v1/`.

The loop is seamless, so no forward-then-backward trick. One file serves every width: **no special cut and no phone encode** (see "Crop" below for why).

**Markup:**

```html
<div class="hero6__media scene9" tabindex="0" role="img"
     aria-label="Video: Tim records his English script with Sayfie on a phone on a small tripod. Press Space to pause.">
  <video class="scene9__video" autoplay muted loop playsinline preload="auto"
         poster="/hero/hero-scene-poster.jpg" aria-hidden="true">
    <source src="/hero/hero-scene-1280.hevc.mp4" type='video/mp4; codecs="hvc1"'>
    <source src="/hero/hero-scene-1280.h264.mp4" type="video/mp4">
  </video>
</div>
```

- The poster is the first thing painted and very likely the page's LCP: `<link rel="preload" as="image" href="/hero/hero-scene-poster.jpg" fetchpriority="high">` in the head. Same origin, no other host.
- The HEVC source must carry the `hvc1` tag (not `hev1`) or Safari skips it; Chrome and Firefox fall through to H.264.
- Reduced motion: no `autoplay` attribute; the script adds `play()` only when `prefers-reduced-motion` is not `reduce`, so the poster stays. Pause and play as 12.5.
- The mockup (`home-9.html`) has the same markup without `autoplay` and with `preload="none"`, so the renders show the poster.

**Crop (the panel is not 16:9, the clip is):** the clip covers the panel at its height, and **frame x 23% is pinned to the panel's left edge**, so the phone (its screen is at frame x 27.5% to 34.7%, y 35.5% to 63.7%) is always in, whatever shape the panel has. The frame only right-aligns when pinning would leave a gap on the right (a very wide panel). No `object-fit`, no breakpoint, container query units:

```css
.scene9 { position: relative; overflow: hidden; container-type: size; cursor: pointer;
          background: #2a1d14; border-radius: var(--radius-stage); }
.scene9__video { --sw: max(100cqw, 174.86cqh);           /* 174.86 = 100 x 1280 / 732 */
                 position: absolute; top: 50%; translate: 0 -50%;
                 width: var(--sw); height: auto; aspect-ratio: 1280 / 732;
                 left: max(-0.23 * var(--sw), 100cqw - var(--sw)); }
```

`#2a1d14` is the room's dark brown, shown only for the instant before the poster paints. What the panel shows, from the renders:

```
width   panel (CSS px)   frame shown (x)   phone screen on page   Tim
390     342 x 380        23% to 74.5%      48 x 107 px            ear, glasses, cheek at the right edge
1024    566 wide         23% to about 70%  about 80 px wide       out: the phone wins (see weaknesses)
1440    920 x 784        23% to 90%        99 x 221 px            the side of his face, glasses, ear
1920    1160 x 964       23% to 92%        121 x 272 px           as 1440, larger
```

Tim's hand (frame x 60% to 80%, y 75% to 95%) shows at 1440 and 1920 and partly on the phone.

**Why no special cut:** an 80% cut (frame x 21% to 74.7%, y 14% to 94%) makes the phone 1.25x larger but leaves only Tim's cheek, and the scene stops reading as "a person looking at his phone" (`exports/parts/r9b-cut-compare.png`, full frame left, the cut right). A phone cut is worse: any box narrower than about 50% of the frame loses Tim entirely. The relationship between Tim and the phone is the picture, so the full frame stays.

**On paper the scene is a framed picture, not a fade.** No scrims and no `::after`. A hard edge and the stage radius (`--radius-stage`, 28 to 40px).

- **Desktop:** the h1 (with the "To the world." ribbon, tilted 1.5deg counter-clockwise (rotate(-1.5deg)), the right side higher; the founder, round 10c; the live site's 1.5deg clockwise is not kept) and the lead, nothing else: no Download, no fact line. The panel is absolute: `top: 92px` (under the header, so the centred links never sit on the picture), `bottom: 24px`, `left: column-left + 400px`, `right: 0`. It **bleeds off the right edge**: radius on the two left corners only. The words are centred on the panel's middle (`top: calc(92px + (100% - 116px) / 2); translate: 0 -50%`). The hero is the screen's height.
- **Phone:** the h1, the lead, Download (56px), then the panel inside the gutters, **380px tall** (was 440: at 440 the cover crop is narrower and Tim drops to a sliver), all four corners at `--radius-stage`, 30px under the Download.
- **Stopping it:** 12.5. The focus ring on desktop is drawn inset (3px `--sunny`, the panel touches the window edge); on phones outside (3px `--sunny-ink`, 3px offset).

### 12.5 Videos: no visible Pause button, the mechanism stays

The founder's call: no Play/Pause button on any video (Home hero, How it works, the tool clip stage) or on the banner. Every looping or auto-playing thing still has a way to stop (WCAG 2.2.2), without a shape:

- **Click or tap on the video** toggles pause and play. Cursor `pointer` on desktop. The paused state lasts for the visit (in memory only).
- **Keyboard:** the video (or its wrapper) has `tabindex="0"` and an `aria-label` that says what it shows and "Press Space to pause"; Space and Enter toggle it. After a toggle, a visually hidden `aria-live="polite"` line says "Paused" or "Playing".
- **`prefers-reduced-motion: reduce`:** nothing moves on its own: the poster (12.4) or the step's still; the banner shows one word, still (12.6). JS off: posters, the first word.
- **Off screen:** every clip and the banner run only while in view (IntersectionObserver) and stop when they leave.

### 12.6 The dark ending: banner and footer as one block (every page)

**The meeting edge (round 10): straight.** The block starts right after the last paper section and runs to the bottom of the page, full width, with **a straight top edge, no radius** (the founder's call, replacing round 9's round corners). No gradient, no shadow: paper #f7f4ed meets #1e1e1e on one hard line. Grain only on the dark block. `html { background: var(--night) }`, so a bottom overscroll shows the block, not paper.

**Banner (round 10)**

- **Padding:** 112 top and 120 bottom on desktop, 72 and 80 on phones (unchanged).
- **Three centred rows, read top to bottom as one sentence:**

```
row   words                                     type                                                        colour
1     Let's go,                                 Bricolage 800, clamp(30px, 12.17px + 4.571vw, 78px),        --text #f4f0e8 (14.7:1)
                                                line-height 1.1, letter-spacing -.04em
      gap clamp(10px, 7.03px + .762vw, 18px)
2     the word box: language learners,          Bricolage 800, clamp(38px, 13.49px + 6.286vw, 104px),       ink #2e2008 on saffron (8.5:1)
      teachers, creators, founders,             the box of round 7: padding 0 .2em, radius .16em,
      job seekers, shy people (lower case,      inset 0 -6px 0 --sunny-dark, rotate -1.5deg, 
      no full stop)                             the row 1.3em tall
      gap clamp(22px, 17.54px + 1.143vw, 34px)
3     Say what you wanna say. To the world!     Bricolage 800, clamp(22px, 17.17px + 1.238vw, 35px),        "Say what you wanna say." --text-2 #c4bfb5 (9.1:1);
                                                line-height 1.25, letter-spacing -.02em                      "To the world!" --sunny (9.0:1), inline-block, rotate -1.5deg,
                                                                                                            no box
```

- **The box is the biggest thing;** "Let's go," is about three quarters of it (30 of 38px at 390, 78 of 104px at 1440, round 10b) and must never reach the box's size; the tagline is about a third. "To the world!" is saffron text tilted like the hero ribbon, so the page closes on the same words it opens with, without a second saffron box.
- **Tagline line break (round 10b), on purpose, never inside a phrase:** below 1024 the tagline is two lines, "Say what you wanna say." then "To the world!" (`.band10__say { display: block }`, `.band10__world { margin-top: .12em }`); from 1024 it is one line (`display: inline`, the break gone). Each sentence is `white-space: nowrap` with a no-break space inside, so neither ever splits. At 360 both lines fit (about 237px and 120px of 312).
- **Tilt (round 10c):** the box and "To the world!" are tilted 1.5deg counter-clockwise (rotate(-1.5deg)), the right side higher; the founder, round 10c; the live site's 1.5deg clockwise is not kept. In every frame, the slide included, the raised right corner clears "Let's go," above and the tagline below at 1440, 390 and 360.
- **Lower case in the box stays:** after "Let's go," the word continues the sentence, so lower case is correct ("Let's go, language learners."). A capital would read as a new sentence.
- **No chips.** With three rows the banner already has its message, and the chips were the round 9 still state; a fourth row of six saffron pills would crowd the one box that matters.
- **Width rule (nothing jumps):** each row is its own block, centred on its own. Row 2 has a fixed height (`1.3em` of the box size) and the box inside it takes the width of its word (`width` eased .4s with the slide), centred. So when the word changes, only the box's width changes; rows 1 and 3 never move, up, down or sideways. The longest word, "language learners", fits in one line at 390 (about 300 of 342px); at 360 the 38px box is about 290px wide and its tilted right corner reaches about 4px into the right gutter, still inside the screen.
- **Motion:** as before: 1.8 s hold, a 0.4 s slide (the old word up and out, the new one in from below, inside the box with `overflow: hidden`), looping only while in view.
- **Pause, no button:** hover on the banner, keyboard focus on the heading (`tabindex="0"`, focus ring 3px `--sunny`, offset 10px) or a tap pauses it; a second tap plays.
- **Reduced motion and JS off:** one word, still ("language learners"), no slide. Same layout as frame 1.

**Banner markup (screen readers hear one sentence, once):**

```html
<h2 class="band10" id="band-h" tabindex="0">
  <span class="vh">Let's go, language learners, teachers, creators, founders, job seekers and shy people.
                   Say what you wanna say. To the world!</span>
  <span class="band10__go" aria-hidden="true">Let's go,</span>
  <span class="band10__slot" aria-hidden="true"><span class="w6">...the changing word...</span></span>
  <span class="band10__tag" aria-hidden="true">Say what you wanna&nbsp;say. <span class="band10__world">To&nbsp;the&nbsp;world!</span></span>
</h2>
```

- The hidden sentence names all six audiences (the moving box is `aria-hidden`, so otherwise a screen reader user would only ever hear one). No `aria-live` anywhere in the banner, so the changing word is never announced.
- `.vh` is the usual visually hidden rule (`position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap`).

**Footer**

- **Same field:** the footer continues the block; a 1px `--line` (#3a3a3a) hairline across the 1200 column separates it from the banner. Padding under the hairline 56 top and 60 bottom on desktop, 40 and 44 on phones.
- **Lockup:** the dark-ground master (`sayfie-lockup-horizontal-dark.svg`: saffron tile, ink face, **ivory word**), 28px, `alt="Sayfie"`. The face appears only on its saffron tile. Below it "Sayfie: English on Camera" in `--text-2`, 700.
- **Privacy promise:** "Your voice and your videos stay on your phone. No account needed. No tracking." under the name, 14px 600 `--text-2`, a 16px lucide "lock" in saffron, max 34ch.
- **Columns:** heads saffron (9.0:1). Links `--text-2`, turning `--text` with a 2px underline on hover. "Android Coming": the tag `--text-2` on `--surface-2`. Legal `--text-3`. Focus ring 3px `--sunny`.

### 12.7 The saffron field per page

```
page            the one saffron field                        works on paper?
Home            the How it works stage (r5-B, section 8)     yes: it was drawn on paper in round 5
Pricing         the Free card                                yes, next to the dark Pro card (12.8)
Tools           the wall (the 12 names as jump links)        yes: the round 5 wall, paper pills with ink edges
tool page       the clip stage                               yes
```

None of the four stopped working on paper; all four are the round 5 light versions. The hero has no saffron field: its colour is the scene and the ribbon. The banner's word box and the Download pill are small saffron marks, not fields.

### 12.8 Pricing

Words unchanged (ux.md 9). Structure and components as section 5 Pricing and section 4 (price card, FAQ), without the sticker, the status pill and the closing band (the dark block takes its place).

- **Free card:** saffron, 2px ink edge, `--pop-lg`, ink check discs on `--bg-raised`.
- **Pro card: stays dark.** Ground `--night` #1e1e1e (the ending's own colour, replacing round 5's `--ink` #1a1300, so the page has one dark), border the same colour, the saffron 6px bottom edge of round 5 (`0 6px 0 var(--sunny)`), "Pro" in saffron, ivory price line, the trial in its dashed saffron box, "Everything in Free, plus:" and the small lines in #d9cfb8 (10.8:1), plus icons saffron discs with ink. Why: next to the saffron Free card a paper Pro card would be a weak white box and the two plans would stop reading as a pair at a glance; dark makes "free" and "paid" two clear objects, and it ties Pro to the dark ending instead of adding a third surface.
- **Price note** `--text-2`, centred under the cards. **FAQ:** as section 4 (2px `--line` rows; the open row a raised `--bg-raised` card with the ink edge and `--pop`, the toggle saffron).

### 12.9 Tools

As section 5 Tools without stickers: the hero h1 "Every tool / is free.", the line, Download on phones only; the **saffron wall** with paper pills (2px ink edge, `--pop-sm`, `--sunny-soft` icon discs, the alternate 1.5deg tilts on desktop); group h2 with the saffron count disc; cards `--bg-raised` with the ink edge, hover lifts with `--pop-lg` (`hover: hover` only); the Pro note `--sunny-soft` with the ink edge and the "Compare Free and Pro" button.

### 12.10 Tool page (Thumb scroll drawn)

As section 5 Tool page: the tag pill, h1 "Lost your place? / Use your thumb.", the line, **"Free on every plan."** with its saffron check (kept), Download on phones after it; the **saffron clip stage** (no Pause button, 12.5); "The details" with the four fact cards on `--bg-raised` and `--line`; the pager (two raised cards with the ink edge, "Previous" / "Next" in `--sunny-text`). Then the dark block.

### 12.11 Renders

- Round 10, 10b and 10c (same names, each overwrote the last): `exports/r10-first-screen-1440.png` (the first screen at 1440, 390 and 360 with the ribbon rising to the right; replaces `r9-first-screen-1440.png`), `exports/r10-banner-footer.png` (1440, 390 and 360, frame 1, and Home at both widths), `exports/r10-home-1440.png`, `r10-home-390.png`, `exports/parts/r10-banner-states.png` (three words, the mid-slide frame and reduced motion, 1440 and 390). Parts: `exports/parts/r10-band-*.png` (with `r10-band-360-1.png`), `r10-pricing-1440.png`, `r10-tools-1440.png`, `r10-tool-thumb-scroll-1440.png`.
- Round 9b: the real hero scene in `r9-home-1440.png`, `r9-home-390.png`, `r9-first-screen-1440.png`, `r9-overview.png`; the edge widths `exports/parts/r9b-first-1024.png` and `r9b-first-1920.png`; the rejected 80% cut `exports/parts/r9b-cut-compare.png` and `r9b-cut-desktop-preview.png`.
- Round 9: `exports/r9-home-1440.png`, `r9-home-390.png`, `r9-first-screen-1440.png` (1440, 390, the menu, the Download hint), `r9-banner-footer.png` (round 9: round corners and the straight comparison, the "For" banner; superseded by r10), `r9-pricing-1440.png`, `r9-tools-1440.png` (the Split take card hovered), `r9-tool-thumb-scroll-1440.png`, `r9-overview.png` (all four pages at 1440 and 390). Parts: `exports/parts/r9-*`.
- Mockups: `home-9.html`, `pricing-9.html`, `tools-9.html`, `tool-thumb-scroll-9.html` on `r9.css` (round 10: the `-10.html` pages with `r10.css`; `?band=1|2|3|4|still` the banner frame there), `?state=1..4` the How it works step, `?band=1|2|3|still` the banner frame.
- History: round 8 (`r8-*`, dark #2c2c2c body, paper ending) and round 7 (`r7-*`, all dark) are superseded; their text lives in [[directions]].

## 13. After staging: the founder's notes of 2026-12-17 (supersedes section 12 where they differ)

The founder looked at round 4 on staging and asked for the changes below. They are built on the site's branch `redesign-feedback-home`; the numbers here are the built ones.

### 13.1 Home hero, from 1024 px (a phone keeps 12.4)

- The scene starts at the window's top, under the header: `top: calc(-1 * var(--header-h))`, `left: max(42.4%, column + words + 32px)`, right edge of the window, only the lower left corner round (`--radius-stage`).
- Its foot stands at `clamp(520px, 74svh, 800px)` from the window's top, so "From script to video" begins higher (y 754 at 1440 x 900).
- The tagline is `clamp(54px, 5.3vw, 76px)` (54, 65 and 76 px at 1024, 1222 and 1440; 50, 53 and 56 before); the words' column is `clamp(335px, 32.86vw, 471px)`.
- On Home only, Tools and Pricing stand on a paper pill (`--bg-raised`, 4 px padding), since they lie over the scene. Download keeps its own ground. The other pages keep N-2 with no ground.

### 13.2 From script to video

- The steps hold 4, 5, 4 and 4 s (17 s; 24.5 s before). The ruler reads 0:00, 0:04, 0:09, 0:13, 0:17.
- Every step's screen moves, driven by the playhead only: each layer is a paused animation whose `animation-delay` is `calc(var(--p, 1) * -1s)`. The layers are cut from the app's own screenshots by `steps/build-layers.cjs` (this folder).
- **Listen:** the highlight goes word by word through "I feel a little nervous, and that is okay." (nine stops, a 120 ms slide between two words of a line, a jump to the next line), its corners round by 1.2% of the phone's width.
- **Record:** the Full take screen at 0:07; the script scrolls four lines, to where the app stands at 0:11, behind the app's own fades. The timer stays at 0:07.
- **Add captions:** the take runs from 0:00 to the screenshot's 0:03.4: the track passes under the playhead (100 px a second at 3x), the caption is "Hi," until 0:00.4, "my name is Tim." until 0:02.2, then "This is my first", the chip of the line being said is saffron, and the clock counts 0:00 to 0:03. Tim's picture stands still; round 6's recording replaces the whole screen.
- **Post it:** the main take lands, then the four copies fly out one at a time, 0.6 s apart (top left, top right, right, left), each with its dotted path and its light on the globe, then the sparks.

### 13.3 Banner

- The word never stops for a pointer, a click or a tap. Space or Enter on the heading, with the focus put there by a keyboard, holds it and lets it go; after a click Space scrolls the page as usual.
- Above and under the box, the word before and the word after show as slices at 16% opacity, tilted with the box and faded out by a mask, so the box reads as a list that scrolls. The box's slot has `0.52em` above and `0.3em` under it, so the slices touch neither "Let's go," nor the last line.

### 13.4 Footer

- The promise line with its lock is gone. Privacy and About keep the sentence.

### 13.5 Renders

- `feedback-1-shots/`: the hero at 1440, 1222, 1024, 1920 and 390; the banner at 1440, 390 and 320; each step at several moments of its play.


## 14. The founder's notes of 2026-12-18 (supersedes sections 12 and 13 where they differ)

### 14.1 The nav

- Tools and Pricing stand beside Download, on the right, on a dark pill (`--night`, 4 px padding, pill radius; the links in `--night-text`, hover `--night-surface-2`). The open page and the open Tools menu are saffron with ink text. The same on every page: Home's paper pill (13.1) is gone. The bar is the logo on the left, then the pill 12 px before Download.

### 14.2 From script to video: the picture stays in the centre

- The phone (or Post it's globe) stands in the stage's centre in every step and does not follow the playhead (13.2's playhead-driven layers stay until 14.4 replaces them).
- From 1024 px the step's name ends 48 px before the picture, right aligned, and its sentence starts 48 px after it; both are `clamp(36px, 5.48cqw - 13.75px, 52px)`. The phone's half width is 158 px, the globe's `min(240px, 20cqw)`. On a phone the words stand over the picture, as before.

### 14.3 Pro's price on Pricing, by country

- The Pro card prints its price: a small "About" (15 px, 800), the figure in saffron at `clamp(44px, 36.57px + 1.905vw, 64px)`, "a month" (18 px, 800) on the same line; under it "or about ... a year" (16 px, 700, `--night-text-warm`); then the dashed box. "Your price is shown in the App Store, in your currency." stays under both cards.
- Three tiers, from `docs/SAYFIE.md` 9.6: Indonesia "Rp 49.000" a month and "Rp 490.000" a year, without "about"; the high-income storefronts "About US$3.99" and "US$38.99"; everywhere else "About US$2.99" and "US$29.99". The page as built carries the last; a Worker on `/pricing/` alone fills the two lines for the country Cloudflare names.

### 14.4 The steps' and the tools' clips (in work)

- A step's stage becomes one video that fills it (`object-fit: cover`), saffron ground included, so no seam shows: a 3D phone standing still in the centre, facing the front, with a soft shadow on the saffron wall, a few 3D objects floating in the corners, and a real recording of the app on the phone's screen. The words stay live HTML over it.
- Two renders per step: wide (1920 x 1080, of which the stage shows the middle 1920 x 822 band, and a narrow window crops up to 234 px from each side) and tall (1080 x 1920, the top 24% plain saffron for the words).
- A clip is as long as its step (4, 5, 4 and 4 s) and loops exactly: every motion is periodic in the clip's length, and the recording's tail dissolves into its head.
- Post it has no phone: the dark globe in the centre, with the copies of the take arriving one by one.
- Each of the twelve tools gets a short looping clip made the same way, from a recording of the app's current screens (`design/site-screens/app-2026-12-18/`), with the first frame equal to the last.
- The scenes are written as Cardboard code graphics (a pure function of time) by a subagent on Opus 5.5 high (the founder, 2026-12-18). Cardboard's free tier stamps "Made with Cardboard" on an export, so until the founder decides on a plan the files are rendered from the same scene code by `clips/render.mjs` (this folder).
