Every marketing-site composition image re-made around real, unedited screenshots of the current app, at the old files' exact pixel sizes, plus new Frame and B-Roll sets and the tools menu screens.

# Site screens: real app screenshots in the site compositions

Design phase only: nothing in any repo was changed. Source: the 79 screenshots in `design/site-screens/app/` (1206 x 2622, iPhone 18 Pro, see [[README]]). Built as HTML/CSS mockups rendered with headless Chrome (pen.dev is no longer used, the founder's call). Related: [[brand]].

## How to use the exports

- **Where:** `design/site-screens/exports/` mirrors the site. `home/`, `tools/<slug>/`, `tools/<slug>.png` and `press/` map to `sayfie-marketing/src/assets/...`; `public/sayfie-share.png` maps to `public/`.
- **Format:** PNG at the old file's exact pixel size (checked file by file, see Verification). Convert to WebP q92 for every file that is `.webp` on the site today; `tools/<slug>.png`, `press/screens/*.png` and `public/sayfie-share.png` stay PNG.
- **No code change is needed** for the 121 replaced compositions and 8 replaced menu screens: same names, same sizes, same transparency (only an opaque panel where the old file had stray semi-transparent edge pixels).
- **Review sheets:** `exports/overview-*.png`, one per page, every image at half its pixels (its size on the site).

## Rebuild

- `cd ~/biz/sayfie && node design/site-screens/mockup/build.mjs [out-prefix ...]` renders every composition in `mockup/comps.mjs` (4 Chrome workers, a few minutes for all of them) and prints a WARN line if a crop is ever shown above its native pixels (none do).
- `uv run --with pillow python3 design/site-screens/mockup/post.py` writes the menu screens and press screens.
- `uv run --with pillow python3 design/site-screens/mockup/overview.py` writes the review sheets.
- Source: `mockup/style.css` (tokens and components), `mockup/comps.mjs` (every file's layout), `mockup/html/` (the rendered pages), `mockup/assets/` (site fonts, lucide icons, logo lockup).

## Content rules followed

- **Inside the phone:** the screenshot exactly as captured. No redrawing, no added or removed app elements, no brightening (Darkness left at default), the 9:41 status bar kept. Only scaling (always down, between 0.18x and 1.00x) and cropping.
- **Callouts:** where the old art had a drawn UI callout, it is now a crop of the same real screenshot (or of a sibling screenshot of the same flow), never above 1.00x of its pixels.
- **Outside the phone:** chips only with words the site already uses on that page. Five chips are new to their image (listed under Deviations); each phrase is copied from that page.
- **The "Illustration, not a real screen" badge** on Dual camera is gone: it was baked into the old images, not the page code.

## Design decisions

1. **Kept the site's art direction:** cream panels with large radii, the tag colour behind cards, tilted phones with a warm soft shadow, white, saffron and dark label chips. Only the phone content changed, from the old light mock screens to the real dark app.
2. **One phone component everywhere:** dark frame `#141414`, a 1 px inner rim `#3a3a3a`, the screenshot inside, a drawn Dynamic Island (part of the frame, not the app). On black screens the island disappears into the screen, as on a real iPhone.
3. **Phones sit where the old phones sat** (same x, y and width per slot type, measured from the old files), so the page rhythm does not move. Two exceptions: the Listen hero and feature phones are slightly narrower (770 instead of 826) so the speed callout fits under the script without covering it.
4. **Dark scenes stay dark:** Full take's home feature and its two section screens use the existing dark panel `#2c2823` with a deeper shadow, as the old art did.
5. **Steps (How it works):** full-width crops of the real screen without a frame, as before, cut at line boundaries so no text or button is sliced.
6. **Day 1 vs today:** the old drawn illustrations become real screens (the comparison in split screen, the Day 1 prompt on the Takes page, the comparison's Export sheet). The explore tile keeps its old 608 x 528 box with a real phone.
7. **Share image:** same layout idea (saffron, logo, headline, a tilted phone) with the real Split take "saved" screen.

## Tokens and layout

| Token | Value | Use |
|---|---|---|
| cream panel | `linear-gradient(180deg,#fcf0d9,#fbefd8)` | heroes, section screens, press |
| showcase panel | `linear-gradient(180deg,#f9e1b3,#fdeed8)` | home hero showcase |
| dark panel | `#2c2823` | Full take scenes |
| phone / rim / island | `#141414` / `#3a3a3a` inset 1 px / `#000` | every phone |
| chip light | `#fffcf5` on ink `#33302a` | neutral label |
| chip sunny | `#f0b449` on `#2e2008` | the one key promise per image |
| chip dark | `#2e2b26` on `#fff` | label on a light area where a light chip would vanish |
| card tags | listen `#cbe6f7`, split `#f7ddb0`, full `#f5d0c3`, thumb `#dcd2f5`, dual `#c3e7e1`, trim `#d2ecbf`, cover `#f4cfe0`, captions `#cfd7f5`, day 1 `#f7d9b9`, storage `#d8dfca` | as on the site |
| proposed tags | frame `#ebd2ef`, b-roll `#d3dde6` | new pages, see Frame and B-Roll |
| type | Plus Jakarta Sans 700 (chips), Bricolage Grotesque 800 (share headline) | the site's own font files |

Phone geometry for outer width `w`: bezel `0.0254w`, screen width `sw = w - 2 x bezel`, screen height `sw x 2622/1206`, screen radius `0.13 sw`, outer radius screen radius + bezel, island `0.311 sw` x `0.092 sw` at `37/2622` of the screen height. Shadow: `0 0.045w 0.11w rgba(46,32,8,.22), 0 0.01w 0.025w rgba(46,32,8,.12)`; on the dark panel `0 0.05w 0.12w rgba(0,0,0,.5)`.

Slot layouts (px, output size; phone x, y, width):

```
hero 1280x1600 r96         phone centred, y148, w826 (Listen w770)
hero-phone 700x920 r60     phone centred, y76, w464
card 822/836x684           phone centred, y84, w472
card 800x1200 / 800x666    phone x124, y84, w552
card-phone 716x460         phone x172, y60, w372 (opaque)
explore 400x860 (dual 868) phone full width w400, no shadow
section 811x1120 r60       phone x159.5, y68, w492
section 1248x1200          phone x378, y68, w492
section 592x1120           phone x60, y68, w472
section-phone 520x800 r52  phone x74, y52, w372 (dual 560x800: x104, w352)
day 1 section 1248x1040    phone x394, y34, w460; phone 580x760: x104, y52, w372
press 604x1000 r48         phone x86, y42, w432; phone 300x600: x34, y52, w232
steps 552x842, 702 wide    full-width crop, r52
cover styles 480x300 r40   crop [8,381,484,302.5] of the style picture
```

## Deviations from the old images

- **Home hero showcase:** the old "Subtitles, fixed in a tap" chip is dropped, because that wording is not on the home page. Listen, Split take and Full take chips stay.
- **home/feature-split-take (and -phone):** no callout. The real screen already shows "Sentence 4 of 8", the progress bars and the saved panel at a readable size; a zoom on top covered the saved panel's buttons.
- **home/feature-subtitles:** the callout is the "You said something different here" card cropped from `tools-captions-check-a-word`, the same take a moment later, because the feature screenshot has no difference card on screen.
- **home/step-post-it-phone:** shows the Take 1 header with Export and the video, while the desktop step shows the "Saved to Photos" line. At the phone crop's height the saved line could not be included without cutting Tim's head.
- **home/step-record and the camera screens:** Tim's hair is cut at the top. That is the real app's framing: the record screen fills the tall screen with the photo, as a real iPhone fills it with the camera feed (checked by pixel overlay, 2026-12-02), not a crop of ours.
- **New chips (each phrase is on that page already):** "The script waits for you." (home feature Full take, the Full take page title), "Hold and slide" and "Let go" (Thumb scroll hero), "No watermark" (Trim hero), "On your phone" (Storage hero).
- **Day 1 vs today:** illustrations replaced by real screens (see decision 6).
- **Share image:** the sub line now uses the site hero's copy, "Listen to your script, record it one sentence at a time, then add captions in your own words.", because the old "fix your subtitles" wording is gone from the site.
- **press/screens/sayfie-<screen>.png:** the real screenshot at its original 1206 x 2622 (the old files were 786 x 1704), as the brief asked; the press page links them as downloads, so the larger size is the point.
- **tools/thumb-scroll/left-hand:** the app has no left-hand mode; the slot shows the idle knob in the middle mid-recording (README).
- **Not replaced:** `src/assets/people/*` (day-1.png, today.png, dual-camera-scene.png, dual-camera-you.webp). They feed the code-drawn Dual camera and Day 1 tiles in the tools menu (`ToolVisual.astro`, kinds `dual-camera` and `day-1`), not a composition image. Proposal below.

## Added beyond the brief

- **tools/<slug>.png menu screens** (8 replaced, 786 x 1704, Thumb scroll 828 x 1792): the old ones were light mock screens, so the tools menu would have been the last place with the old look. Each is the tool's hero screenshot scaled down (0.65x or 0.69x), cut 2 to 4 px at the top and bottom. The site rounds their corners in CSS.
- **Proposed menu screens:** `tools/dual-camera.png` and `tools/day-1-vs-today.png` (to switch those two tiles from the drawn `dual-camera` and `day-1` kinds to `kind: "screen"`, which retires the four people images), plus `tools/frame.png` and `tools/b-roll.png` for the new pages.

## Frame and B-Roll (new pages, proposals)

Gilfoyle writes the page words; these are the suggested section titles and the files ready for them. Both use the same slot sizes as Cover (1248 x 1200 sections, 520 x 800 phone versions).

```
tools/frame/   hero, hero-phone, card, card-phone, explore   tools-frame-hero (Frame pane, 1:1 Feed)
               wide, wide-phone        "16:9 for YouTube"    tools-frame-wide (16:9 YouTube picked)
               square, square-phone    "1:1 for the feed"    tools-frame-square (1:1 Feed picked)
tools/b-roll/  hero, hero-phone, card, card-phone, explore   tools-b-roll-hero (the street photo over the take, its block on the track)
               add-a-photo, -phone     "Add from Photos"     tools-b-roll-pane (B-Roll pane, "B-roll 1" row)
               place-it, -phone        "Place it"            tools-b-roll-block (Layout Full/Placed, Starts, Length)
```

- **Tag colours:** frame `#ebd2ef` (the retired Music tag, already in the site's palette), b-roll `#d3dde6` (a new cool grey-blue, distinct from captions `#cfd7f5` and storage `#d8dfca`). Cards and card-phones use them.
- **Frame "applied" was dropped:** `tools-frame-page` (the Edit page after 1:1 is applied) shows the b-roll street photo at 0:00, because the b-roll was added to the same take, so it does not show the frame at all. `square` uses the 1:1 pane state instead, which repeats the hero. A reshot applied page (without b-roll, or scrubbed past it) would make a better third section.

## Alt texts and page words to update (Gilfoyle)

- `pages/tools/dual-camera.astro`: four alts start "An illustration of..." and the section body is "These are illustrations."; both are now real screens.
- `pages/tools/day-1-vs-today.astro` and `pages/tools/index.astro`: the same for Day 1 vs today and the two menu entries.
- Alts that describe old details ("0.9x", "sentence 2 of 10" and similar) should be checked against the new images: the real screens show 0.9x selected on Listen, "Sentence 4 of 8" on Split take, "Day 1 vs Day 30" on the comparison.
- `KeepExploring.astro` adds an `illustration` class when a tool has an `explore-phone` image (only Day 1 vs today has one); the image is now a real phone, so the class name is out of date, the layout still works.

## Verification

- **Sizes:** the old site has 121 WebP images plus the share PNG; 121 of those 122 are replaced at the identical pixel size (a script compared every pair), the one left is `people/dual-camera-you.webp` (see Deviations). The 8 menu screens match their old sizes; the 4 press screens are larger on purpose. New on top: 18 Frame/B-Roll files and 4 proposed menu screens. 155 PNGs in all, plus 15 review sheets.
- **Transparency:** every file matches the old one's alpha use. Five 822 x 684 cards (captions, cover, day 1, dual, trim) had a 1 px semi-transparent right edge in the old WebP; the new ones are fully opaque, which looks the same.
- **Scaling:** no crop or phone screen is shown above 1.00x of its native pixels (build.mjs warns otherwise; no warnings).
- **Looked at:** every PNG, at full size where text or a face sat near an edge. Chips were moved off the status bar and real buttons where they first landed (Trim hero, Thumb scroll hero).

## Open questions for the founder

1. **Frame third section:** reshoot the applied Edit page without the b-roll, or keep two sections (wide, square)?
2. **B-roll tag colour** `#d3dde6` and **frame** reusing the retired Music lilac: fine, or new colours?
3. **Dual camera and Day 1 menu tiles:** switch them to the real screens proposed here (retiring the people images)?
4. **Camera screen framing:** resolved by Gilfoyle, 2026-12-02: not a bug, the screens ship as they are.

## File table

Every composition, its source screenshot and how it is scaled or cropped. Crops are `[x, y, width, height]` in the screenshot's 1206 x 2622 pixels; "screen at 0.37x" is the phone screen's scale against the screenshot.

### home

| File | Size | Content |
|---|---|---|
| `home/hero-showcase.png` | 2560x1440 | phone `home-hero-listen` w800 (screen at 0.63x) rot -6; phone `home-hero-split-take` w800 (screen at 0.63x) rot 6; phone `home-hero-full-take` w840 (screen at 0.66x); chip "Listen"; chip "Split take"; chip "Full take" |
| `home/hero-showcase-phone.png` | 700x880 | phone `home-hero-listen` w290 (screen at 0.23x) rot -6; phone `home-hero-split-take` w290 (screen at 0.23x) rot 6; phone `home-hero-full-take` w330 (screen at 0.26x); chip "Listen"; chip "Split take"; chip "Full take" |
| `home/step-listen.png` | 552x842 | full-width crop of `home-step-listen` [0,510,1206,1840] at 0.46x, no phone frame |
| `home/step-listen-phone.png` | 702x682 | full-width crop of `home-step-listen` [0,380,1206,1172] at 0.58x, no phone frame |
| `home/step-record.png` | 552x842 | full-width crop of `home-step-record` [0,190,1206,1840] at 0.46x, no phone frame |
| `home/step-record-phone.png` | 702x802 | full-width crop of `home-step-record` [0,200,1206,1378] at 0.58x, no phone frame |
| `home/step-fix-subtitles.png` | 552x842 | full-width crop of `home-step-fix-subtitles` [0,400,1206,1840] at 0.46x, no phone frame |
| `home/step-fix-subtitles-phone.png` | 702x742 | full-width crop of `home-step-fix-subtitles` [0,1225,1206,1275] at 0.58x, no phone frame |
| `home/step-post-it.png` | 552x842 | full-width crop of `home-step-post-it` [0,455,1206,1840] at 0.46x, no phone frame |
| `home/step-post-it-phone.png` | 702x802 | full-width crop of `home-step-post-it` [0,180,1206,1378] at 0.58x, no phone frame |
| `home/feature-listen.png` | 1280x1600 | phone `home-feature-listen` w770 (screen at 0.61x); zoom `home-feature-listen` [630,2372,540,116] at 0.89x |
| `home/feature-listen-phone.png` | 700x920 | phone `home-feature-listen` w464 (screen at 0.37x); zoom `home-feature-listen` [630,2372,540,116] at 0.54x |
| `home/feature-split-take.png` | 1280x1600 | phone `home-feature-split-take` w826 (screen at 0.65x) |
| `home/feature-split-take-phone.png` | 700x920 | phone `home-feature-split-take` w464 (screen at 0.37x) |
| `home/feature-full-take.png` | 1280x1600 | phone `home-feature-full-take` w826 (screen at 0.65x); chip "The script waits for you." |
| `home/feature-full-take-phone.png` | 700x920 | phone `home-feature-full-take` w464 (screen at 0.37x); chip "The script waits for you." |
| `home/feature-subtitles.png` | 1280x1600 | phone `home-feature-subtitles` w826 (screen at 0.65x); zoom `tools-captions-check-a-word` [70,1848,1100,372] at 0.64x |
| `home/feature-subtitles-phone.png` | 700x920 | phone `home-feature-subtitles` w464 (screen at 0.37x); zoom `tools-captions-check-a-word` [70,1848,1100,372] at 0.36x |

### tools/listen

| File | Size | Content |
|---|---|---|
| `tools/listen/hero.png` | 1280x1600 | phone `tools-listen-hero` w770 (screen at 0.61x); zoom `tools-listen-hero` [630,2372,540,116] at 0.89x |
| `tools/listen/hero-phone.png` | 700x920 | phone `tools-listen-hero` w464 (screen at 0.37x) |
| `tools/listen/card.png` | 836x684 | phone `tools-listen-hero` w472 (screen at 0.37x) |
| `tools/listen/card-phone.png` | 716x460 | phone `tools-listen-hero` w372 (screen at 0.29x) |
| `tools/listen/explore.png` | 400x860 | phone `tools-listen-hero` w400 (screen at 0.31x) |

### tools/split-take

| File | Size | Content |
|---|---|---|
| `tools/split-take/hero.png` | 1280x1600 | phone `tools-split-take-hero` w826 (screen at 0.65x); zoom `tools-split-take-saved` [70,1612,1066,216] at 0.66x |
| `tools/split-take/hero-phone.png` | 700x920 | phone `tools-split-take-hero` w464 (screen at 0.37x) |
| `tools/split-take/card.png` | 800x1200 | phone `tools-split-take-hero` w552 (screen at 0.43x) |
| `tools/split-take/card-phone.png` | 716x460 | phone `tools-split-take-hero` w372 (screen at 0.29x) |
| `tools/split-take/explore.png` | 400x860 | phone `tools-split-take-hero` w400 (screen at 0.31x) |

### tools/full-take

| File | Size | Content |
|---|---|---|
| `tools/full-take/hero.png` | 1280x1600 | phone `tools-full-take-hero` w826 (screen at 0.65x) |
| `tools/full-take/hero-phone.png` | 700x920 | phone `tools-full-take-hero` w464 (screen at 0.37x) |
| `tools/full-take/card.png` | 800x1200 | phone `tools-full-take-hero` w552 (screen at 0.43x) |
| `tools/full-take/card-phone.png` | 716x460 | phone `tools-full-take-hero` w372 (screen at 0.29x) |
| `tools/full-take/explore.png` | 400x860 | phone `tools-full-take-hero` w400 (screen at 0.31x) |
| `tools/full-take/auto-scroll.png` | 811x1120 | phone `tools-full-take-auto-scroll` w492 (screen at 0.39x) |
| `tools/full-take/auto-scroll-phone.png` | 520x800 | phone `tools-full-take-auto-scroll` w372 (screen at 0.29x) |
| `tools/full-take/thumb-scroll.png` | 811x1120 | phone `tools-full-take-thumb-scroll` w492 (screen at 0.39x) |
| `tools/full-take/thumb-scroll-phone.png` | 520x800 | phone `tools-full-take-thumb-scroll` w372 (screen at 0.29x) |

### tools/thumb-scroll

| File | Size | Content |
|---|---|---|
| `tools/thumb-scroll/hero.png` | 1280x1720 | phone `tools-thumb-scroll-auto-scroll-too` w740 (screen at 0.58x) rot -7; phone `tools-thumb-scroll-hero` w826 (screen at 0.65x); chip "Let go"; chip "Hold and slide" |
| `tools/thumb-scroll/hero-phone.png` | 700x920 | phone `tools-thumb-scroll-hero` w464 (screen at 0.37x); chip "Hold and slide" |
| `tools/thumb-scroll/card.png` | 836x684 | phone `tools-thumb-scroll-hero` w472 (screen at 0.37x) |
| `tools/thumb-scroll/card-phone.png` | 716x460 | phone `tools-thumb-scroll-hero` w372 (screen at 0.29x) |
| `tools/thumb-scroll/explore.png` | 400x860 | phone `tools-thumb-scroll-hero` w400 (screen at 0.31x) |
| `tools/thumb-scroll/hold-and-slide.png` | 592x1120 | phone `tools-thumb-scroll-hold-and-slide` w472 (screen at 0.37x) |
| `tools/thumb-scroll/hold-and-slide-phone.png` | 520x800 | phone `tools-thumb-scroll-hold-and-slide` w372 (screen at 0.29x) |
| `tools/thumb-scroll/auto-scroll-too.png` | 592x1120 | phone `tools-thumb-scroll-auto-scroll-too` w472 (screen at 0.37x) |
| `tools/thumb-scroll/auto-scroll-too-phone.png` | 520x800 | phone `tools-thumb-scroll-auto-scroll-too` w372 (screen at 0.29x) |
| `tools/thumb-scroll/left-hand.png` | 592x1120 | phone `tools-thumb-scroll-left-hand` w472 (screen at 0.37x) |
| `tools/thumb-scroll/left-hand-phone.png` | 520x800 | phone `tools-thumb-scroll-left-hand` w372 (screen at 0.29x) |

### tools/dual-camera

| File | Size | Content |
|---|---|---|
| `tools/dual-camera/hero.png` | 1280x1600 | phone `tools-dual-camera-hero` w826 (screen at 0.65x) |
| `tools/dual-camera/hero-phone.png` | 700x920 | phone `tools-dual-camera-hero` w464 (screen at 0.37x) |
| `tools/dual-camera/card.png` | 822x684 | phone `tools-dual-camera-hero` w472 (screen at 0.37x) |
| `tools/dual-camera/card-phone.png` | 716x460 | phone `tools-dual-camera-hero` w372 (screen at 0.29x) |
| `tools/dual-camera/explore.png` | 400x868 | phone `tools-dual-camera-hero` w400 (screen at 0.31x) |
| `tools/dual-camera/picture-in-picture.png` | 1248x1200 | phone `tools-dual-camera-picture-in-picture` w492 (screen at 0.39x) |
| `tools/dual-camera/picture-in-picture-phone.png` | 560x800 | phone `tools-dual-camera-picture-in-picture` w352 (screen at 0.28x) |
| `tools/dual-camera/split-layout.png` | 1248x1200 | phone `tools-dual-camera-split-layout` w492 (screen at 0.39x) |
| `tools/dual-camera/split-layout-phone.png` | 560x800 | phone `tools-dual-camera-split-layout` w352 (screen at 0.28x) |

### tools/trim

| File | Size | Content |
|---|---|---|
| `tools/trim/hero.png` | 1280x1600 | phone `tools-trim-hero` w826 (screen at 0.65x); chip "No watermark" |
| `tools/trim/hero-phone.png` | 700x920 | phone `tools-trim-hero` w464 (screen at 0.37x); chip "No watermark" |
| `tools/trim/card.png` | 822x684 | phone `tools-trim-hero` w472 (screen at 0.37x) |
| `tools/trim/card-phone.png` | 716x460 | phone `tools-trim-hero` w372 (screen at 0.29x) |
| `tools/trim/explore.png` | 400x860 | phone `tools-trim-hero` w400 (screen at 0.31x) |
| `tools/trim/watch-your-take.png` | 811x1120 | phone `tools-trim-watch-your-take` w492 (screen at 0.39x) |
| `tools/trim/watch-your-take-phone.png` | 520x800 | phone `tools-trim-watch-your-take` w372 (screen at 0.29x) |
| `tools/trim/trim-it.png` | 811x1120 | phone `tools-trim-trim-it` w492 (screen at 0.39x) |
| `tools/trim/trim-it-phone.png` | 520x800 | phone `tools-trim-trim-it` w372 (screen at 0.29x) |
| `tools/trim/share-it.png` | 811x1120 | phone `tools-trim-share-it` w492 (screen at 0.39x) |
| `tools/trim/share-it-phone.png` | 520x800 | phone `tools-trim-share-it` w372 (screen at 0.29x) |

### tools/cover

| File | Size | Content |
|---|---|---|
| `tools/cover/hero.png` | 1280x1600 | phone `tools-cover-hero` w826 (screen at 0.65x); zoom `tools-cover-hero` [36,1812,1134,150] at 0.58x |
| `tools/cover/hero-phone.png` | 700x920 | phone `tools-cover-hero` w464 (screen at 0.37x) |
| `tools/cover/card.png` | 822x684 | phone `tools-cover-hero` w472 (screen at 0.37x) |
| `tools/cover/card-phone.png` | 716x460 | phone `tools-cover-hero` w372 (screen at 0.29x) |
| `tools/cover/explore.png` | 400x860 | phone `tools-cover-hero` w400 (screen at 0.31x) |
| `tools/cover/tall.png` | 1248x1200 | phone `tools-cover-tall` w492 (screen at 0.39x) |
| `tools/cover/tall-phone.png` | 520x800 | phone `tools-cover-tall` w372 (screen at 0.29x) |
| `tools/cover/wide.png` | 1248x1200 | phone `tools-cover-wide` w492 (screen at 0.39x) |
| `tools/cover/wide-phone.png` | 520x800 | phone `tools-cover-wide` w372 (screen at 0.29x) |
| `tools/cover/style-band.png` | 480x300 | zoom `tools-cover-style-band-picture` [8,381,484,303] at 0.99x |
| `tools/cover/style-block.png` | 480x300 | zoom `tools-cover-style-block-picture` [8,381,484,303] at 0.99x |
| `tools/cover/style-outline.png` | 480x300 | zoom `tools-cover-style-outline-picture` [8,381,484,303] at 0.99x |
| `tools/cover/style-serif.png` | 480x300 | zoom `tools-cover-style-serif-picture` [8,381,484,303] at 0.99x |
| `tools/cover/style-soft.png` | 480x300 | zoom `tools-cover-style-soft-picture` [8,381,484,303] at 0.99x |

### tools/captions

| File | Size | Content |
|---|---|---|
| `tools/captions/hero.png` | 1280x1600 | phone `tools-captions-hero` w826 (screen at 0.65x); zoom `tools-captions-hero` [360,1400,486,150] at 1.00x |
| `tools/captions/hero-phone.png` | 700x920 | phone `tools-captions-hero` w464 (screen at 0.37x) |
| `tools/captions/card.png` | 822x684 | phone `tools-captions-hero` w472 (screen at 0.37x) |
| `tools/captions/card-phone.png` | 716x460 | phone `tools-captions-hero` w372 (screen at 0.29x) |
| `tools/captions/explore.png` | 400x860 | phone `tools-captions-hero` w400 (screen at 0.31x) |
| `tools/captions/check-a-word.png` | 811x1120 | phone `tools-captions-check-a-word` w492 (screen at 0.39x) |
| `tools/captions/check-a-word-phone.png` | 520x800 | phone `tools-captions-check-a-word` w372 (screen at 0.29x) |
| `tools/captions/edit-a-line.png` | 811x1120 | phone `tools-captions-edit-a-line` w492 (screen at 0.39x) |
| `tools/captions/edit-a-line-phone.png` | 520x800 | phone `tools-captions-edit-a-line` w372 (screen at 0.29x) |
| `tools/captions/style-size-and-position.png` | 811x1120 | phone `tools-captions-style-size-and-position` w492 (screen at 0.39x) |
| `tools/captions/style-size-and-position-phone.png` | 520x800 | phone `tools-captions-style-size-and-position` w372 (screen at 0.29x) |

### tools/day-1-vs-today

| File | Size | Content |
|---|---|---|
| `tools/day-1-vs-today/hero.png` | 1280x1600 | phone `tools-day-1-vs-today-hero` w826 (screen at 0.65x); zoom `tools-day-1-vs-today-hero` [0,1978,1206,440] at 0.58x |
| `tools/day-1-vs-today/hero-phone.png` | 700x920 | phone `tools-day-1-vs-today-hero` w464 (screen at 0.37x) |
| `tools/day-1-vs-today/card.png` | 822x684 | phone `tools-day-1-vs-today-hero` w472 (screen at 0.37x) |
| `tools/day-1-vs-today/card-phone.png` | 716x460 | phone `tools-day-1-vs-today-hero` w372 (screen at 0.29x) |
| `tools/day-1-vs-today/explore.png` | 608x528 | phone `tools-day-1-vs-today-hero` w400 (screen at 0.31x) |
| `tools/day-1-vs-today/explore-phone.png` | 240x400 | phone `tools-day-1-vs-today-hero` w232 (screen at 0.18x) |
| `tools/day-1-vs-today/keep-your-day-1.png` | 1248x1040 | phone `tools-day-1-vs-today-keep-your-day-1` w460 (screen at 0.36x) |
| `tools/day-1-vs-today/keep-your-day-1-phone.png` | 580x760 | phone `tools-day-1-vs-today-keep-your-day-1` w372 (screen at 0.29x) |
| `tools/day-1-vs-today/compare-and-share.png` | 1248x1040 | phone `tools-day-1-vs-today-compare-and-share` w460 (screen at 0.36x) |
| `tools/day-1-vs-today/compare-and-share-phone.png` | 580x760 | phone `tools-day-1-vs-today-compare-and-share` w372 (screen at 0.29x) |

### tools/storage

| File | Size | Content |
|---|---|---|
| `tools/storage/hero.png` | 1280x1600 | phone `tools-storage-hero` w826 (screen at 0.65x); chip "On your phone" |
| `tools/storage/hero-phone.png` | 700x920 | phone `tools-storage-hero` w464 (screen at 0.37x); chip "On your phone" |
| `tools/storage/card.png` | 800x666 | phone `tools-storage-hero` w552 (screen at 0.43x) |
| `tools/storage/card-phone.png` | 716x460 | phone `tools-storage-hero` w372 (screen at 0.29x) |
| `tools/storage/explore.png` | 400x860 | phone `tools-storage-hero` w400 (screen at 0.31x) |
| `tools/storage/see-what-uses-space.png` | 1248x1200 | phone `tools-storage-see-what-uses-space` w492 (screen at 0.39x) |
| `tools/storage/see-what-uses-space-phone.png` | 520x800 | phone `tools-storage-see-what-uses-space` w372 (screen at 0.29x) |
| `tools/storage/pick-and-delete.png` | 1248x1200 | phone `tools-storage-pick-and-delete` w492 (screen at 0.39x) |
| `tools/storage/pick-and-delete-phone.png` | 520x800 | phone `tools-storage-pick-and-delete` w372 (screen at 0.29x) |

### tools/frame

| File | Size | Content |
|---|---|---|
| `tools/frame/hero.png` | 1280x1600 | phone `tools-frame-hero` w826 (screen at 0.65x) |
| `tools/frame/hero-phone.png` | 700x920 | phone `tools-frame-hero` w464 (screen at 0.37x) |
| `tools/frame/card.png` | 822x684 | phone `tools-frame-hero` w472 (screen at 0.37x) |
| `tools/frame/card-phone.png` | 716x460 | phone `tools-frame-hero` w372 (screen at 0.29x) |
| `tools/frame/explore.png` | 400x860 | phone `tools-frame-hero` w400 (screen at 0.31x) |
| `tools/frame/wide.png` | 1248x1200 | phone `tools-frame-wide` w492 (screen at 0.39x) |
| `tools/frame/wide-phone.png` | 520x800 | phone `tools-frame-wide` w372 (screen at 0.29x) |
| `tools/frame/square.png` | 1248x1200 | phone `tools-frame-square` w492 (screen at 0.39x) |
| `tools/frame/square-phone.png` | 520x800 | phone `tools-frame-square` w372 (screen at 0.29x) |

### tools/b-roll

| File | Size | Content |
|---|---|---|
| `tools/b-roll/hero.png` | 1280x1600 | phone `tools-b-roll-hero` w826 (screen at 0.65x) |
| `tools/b-roll/hero-phone.png` | 700x920 | phone `tools-b-roll-hero` w464 (screen at 0.37x) |
| `tools/b-roll/card.png` | 822x684 | phone `tools-b-roll-hero` w472 (screen at 0.37x) |
| `tools/b-roll/card-phone.png` | 716x460 | phone `tools-b-roll-hero` w372 (screen at 0.29x) |
| `tools/b-roll/explore.png` | 400x860 | phone `tools-b-roll-hero` w400 (screen at 0.31x) |
| `tools/b-roll/add-a-photo.png` | 1248x1200 | phone `tools-b-roll-pane` w492 (screen at 0.39x) |
| `tools/b-roll/add-a-photo-phone.png` | 520x800 | phone `tools-b-roll-pane` w372 (screen at 0.29x) |
| `tools/b-roll/place-it.png` | 1248x1200 | phone `tools-b-roll-block` w492 (screen at 0.39x) |
| `tools/b-roll/place-it-phone.png` | 520x800 | phone `tools-b-roll-block` w372 (screen at 0.29x) |

### press

| File | Size | Content |
|---|---|---|
| `press/listen.png` | 604x1000 | phone `press-listen` w432 (screen at 0.34x) |
| `press/listen-phone.png` | 300x600 | phone `press-listen` w232 (screen at 0.18x) |
| `press/captions.png` | 604x1000 | phone `press-captions` w432 (screen at 0.34x) |
| `press/captions-phone.png` | 300x600 | phone `press-captions` w232 (screen at 0.18x) |
| `press/full-take.png` | 604x1000 | phone `press-full-take` w432 (screen at 0.34x) |
| `press/full-take-phone.png` | 300x600 | phone `press-full-take` w232 (screen at 0.18x) |
| `press/split-take.png` | 604x1000 | phone `press-split-take` w432 (screen at 0.34x) |
| `press/split-take-phone.png` | 300x600 | phone `press-split-take` w232 (screen at 0.18x) |

### public

| File | Size | Content |
|---|---|---|
| `public/sayfie-share.png` | 1200x630 | saffron panel, logo lockup in a cream pill, headline, sub line and `sayfie.app` (text, see Share image below); phone `tools-split-take-saved` w330 (screen at 0.26x) rot 8 |

### Without a composition (post.py)

| File | Size | Content |
|---|---|---|
| `tools/listen.png`, `split-take`, `full-take`, `trim`, `cover`, `captions`, `storage` | 786x1704 | `tools-<slug>-hero` scaled to 786 x 1709, 2 px off the top, 3 off the bottom |
| `tools/thumb-scroll.png` | 828x1792 | `tools-thumb-scroll-hero` scaled to 828 x 1800, 4 px off the top and the bottom |
| `tools/dual-camera.png`, `day-1-vs-today`, `frame`, `b-roll` (proposals) | 786x1704 | as above, from each tool's hero |
| `press/screens/sayfie-listen.png`, `split-take`, `full-take`, `captions` | 1206x2622 | `press-<screen>.png`, unchanged |
