Checks for Rafie Series Design System v1. Every hard check passes:

- dimensions, fonts loaded, safe area, face clearance, line limits, text overflow, smallest type, equal card size, contrast and no purple in the UI
- two full rebuilds gave byte-identical PNGs
- the source folders are unchanged.

Visual review is below, with the issues that remain.

# Verification: series-system-v1

Related: [[design-system]], [[brand]], [[approval]]

The numbers come from `checks/checks.json` and `checks/audit-*.json`, written by `zsh src/export.sh` (`src/render.mjs` DOM audit + `src/checks.py`). Tools: Chrome 157.0.8103.78 headless, Node 26.11.0, ffmpeg 9.0.2.

## 1. Dimensions (read from the PNG headers)

| File | Size |
|---|---|
| opening-layout.png, thought-layout.png, choice-layout.png | 1080 x 1920 RGB |
| overlays/overlay-opening.png, -thought.png, -choice.png | 1080 x 1920 RGBA |
| system-board.png | 1080 x 6330 RGB |

The overlays really are transparent. These are the shares of fully transparent pixels:

| Overlay | Transparent |
|---|---|
| opening | 84.5% |
| thought | 80.8% |
| choice | 34.3% (the tray is opaque by design) |

## 2. Fonts and images

- In every audited view, `document.fonts.check` is true for Bricolage Grotesque 800 and 600 and for Plus Jakarta Sans 700 and 600.
- Both `@font-face` entries report `loaded`. They load from the local `fonts/`; no remote fonts are used.
- All 10 images loaded (`naturalWidth > 0`).

## 3. Layout audit (DOM, at 1080 x 1920)

| View | Safe area x72-920 y200-1600 | Face-box overlap | Lines | Text overflow | Smallest text |
|---|---|---|---|---|---|
| opening | pass | none | spoken 2 | none | 34 px |
| thought | pass | none | thought 2, spoken 2 | none | 34 px |
| choice | pass | none | A 2, B 2, C 1 (+ helper) | none | 38 px |
| opening, stress (30 + 30 characters) | pass | none | spoken 2 | none | 34 px |
| thought, stress | pass | none | thought 2, spoken 2 | none | 34 px |
| choice, stress (61- and 64-character sentences) | pass | none | A 3, B 3, C 1 | none | 38 px |

- **Choice cards** measure 848 x 192 for A, B and C, in both the normal and the stress test. C is equal in size.
- **No "Option A/B/C" text** appears in any frame. This was checked on the rendered text.
- **The failure was found and fixed:**
  - The first spoken stress line had 37 characters. The audit flagged it as `text overflows`, and the PNG showed the line running past the strip.
  - That measurement set the documented limit of 30 characters per line. The stress copy now sits at that limit and passes.
- **Copy:** only placeholder or example copy is used. There is no episode dialogue, and no votes, usernames, metrics, deadlines or winner states.

## 4. Contrast (WCAG ratio)

| Text on fill | Ratio |
|---|---|
| Spoken white on the navy strip (worst case: strip over white) | 14.23 |
| Saffron word on the strip | 7.68 |
| DAY ink on saffron | 9.96 |
| DAY number on the ink tile | 9.96 |
| Location ink on cream | 18.02 |
| Thought text on sky | 12.16 |
| THINKING on sky | 5.69 |
| YOU DECIDE white on cobalt | 6.65 |
| A ink on saffron | 9.96 |
| B ink on teal | 7.27 |
| C ink on coral | 6.75 |
| Letter tiles | 9.96 / 7.27 / 6.75 |

All are at 4.5 or higher.

## 5. No purple

Purple here means HSV hue 248-335 with saturation and value of at least 0.20. This is the same working definition as rafie-series v1.

- **Source hexes:** 26 unique colours in `tokens.css`, `components.css` and `index.html`. None is purple.
- **After export:**

| Image | Purple pixels |
|---|---|
| All 3 overlays (every visible UI pixel) | 0 |
| UI + shadow area of each layout | 0 |
| system-board.png | 0 |
| Mouth reference crops | 0 |

- **Fringe guard (`checks/fringe-guard-log.txt`).** These are the pixels it re-hued:

| Image | Pixels re-hued |
|---|---|
| opening-layout | 15 |
| thought-layout | 249 |
| choice-layout | 162 |
| overlay-choice | 72 |
| system-board | 104 |

  - In thought-layout the 249 pixels are mostly dark hair tips under the thought cloud's soft shadow (y 447-500). The largest change is 10/255 per channel and the mean is 2.2. That is not visible.
  - The rest are 1-2 px UI edges and shadow pixels, most of them where coral meets navy.
- **Reused artwork outside the UI is left untouched.** It still holds a few borderline dark pixels (hair and shadows, saturation 0.2-0.3, value about 0.2-0.25):

| Source | Borderline pixels |
|---|---|
| opening | 22 |
| thought | 15 |
| choice | 6 |
| full-body reference crop | 2 |

  They read as near-black brown, not purple.
- **Limit:** this is a threshold test. It cannot prove that nobody would see a given blue as purple.

## 6. Phone previews and visual review

- **Files:** `checks/phone/*-360x640.png` (the three layouts plus the choice stress test) and `checks/phone/system-board-390w.png`. I viewed all of them.
- **At 360 x 640:**
  - DAY 1, the location, both caption types, YOU DECIDE and all three choice sentences are readable.
  - The THINKING tag (about 11 px) is the smallest text and is still legible.
  - Rafie's eyes and mouth are clear in all three layouts.
- **Board:** single column, components at real size, smallest board text 28 px (about 10 px at 390 wide).

**Issues found during visual review:**

1. **Fixed.** The first draft placed a 1000 / 900 px bust, which showed the texture's hard left/right shoulder crops as vertical lines. Opening and thought now use a bust wider than the frame (1120 / 1080), and the choice tray hides the bottom crop. Because of this, both full-bleed layouts are close-ups with similar framing. Thought uses the softer (more blurred) background to set it apart.
2. **Fixed.** Coral mini tile against cobalt in the YOU DECIDE header made a mauve edge. The tiles now sit on an ink tray. A coral note on the navy board was changed to saffron. The board stages use solid cobalt-navy instead of the darkened airport photo.
3. **Remains.** A faint light matte fringe runs along the hair and hoodie edges (from the source cutout). It is visible at full size and hard to see on a phone.
4. **Remains.** The faces are soft at full size. The bust is a 263 x 406 px source shown at 4.26x (opening), 4.11x (thought) and 2.24x (choice). Upscaling does not add detail.
5. **Remains, accepted for review.** In thought-layout the dot tail lands on the top of the hair. In choice-layout the tray cuts at the neck, just under the chin.
6. **Remains.** In the opening and thought layouts the 2-line spoken strip sits about 15-30 px under the chin.

## 7. Reproducibility and untouched sources

- **Rebuilds:** I ran `zsh src/export.sh` twice. All 7 deliverable PNGs were byte-identical (SHA-256 is in `checks/checks.json` and `manifest.json`).
  - Found and fixed: earlier, about 1 run in 3 made a board that differed by 148 pixels (max 8/255). They sat at the four rounded corners of the full-body image clip.
  - That image is now shown at 1:1 with square corners. 5 board renders in a row were then identical, and so were two more full rebuilds.
- **`src/refs.sh`** reproduces the board's mouth crops from the MP4. They were re-extracted with it.
- **Source hashes** (`checks/source-sha256.txt`):
  - `talking-sample-v4.mp4` is still `1ae16a70...3eda5` (same as its own verification).
  - The rafie-series v1 PNGs match their recorded SHA-256 values.
  - No file in `rafie-series/`, `rafie-talking-sample/` or `rafie-face-study/` is newer than this job's start.
- **Nothing else was touched:** nothing was installed, bought, logged in to, sent or published, and no repo was edited.

## 8. Not verified

- The safe area against the live Instagram (or any platform) UI on a real phone.
- Any device other than Chrome on this Mac.
- Motion: these are stills, and the components have no animation spec yet.
- English wording review of the final copy (all copy is placeholder).
