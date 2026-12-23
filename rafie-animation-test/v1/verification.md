Verification of rafie-animation-test v1: all file, size and source-identity checks pass, and I looked at every output myself. The 3 stills are composition studies, not keyframes, and 3 identity gaps remain open (listed below).

# Verification

Related: [[README]], [[assessment]]

Machine reports: `checks/verify-report.json`, `checks/extract-report.json`, `checks/glasses-edit-report.json`, `checks/composite-report.json`, `checks/purple-split.json`. Run `sh src/run.sh` to rebuild and re-check.

## 1. File and dimension checks (automated, `src/verify.py`)

- 64 PNG files were found and listed in `verify-report.json` with their sizes and sha256 prefixes. `manifest.json` loads as valid JSON (43 reference entries, 3 stills).
- Baseline copy `src/rafie-approved-base.png` is sha256 `50777d12...d277`, the same as the assessment original.
- Test stills: all 3 are **1080x1920**. `review-board.png` is 2440x1500. `clean-reference-board.png` is 2560x2560.
- Every upscaled file is exactly 2x its native crop (13 of 13).
- 15 cutouts (13 views plus 2 glasses edits) contain real transparency.

## 2. Source identity (automated)

For all 13 crops:
- `*-sheet.png` is pixel-identical to the source box in `crops.json`.
- In `*-cutout.png`, every fully opaque pixel is identical to the source. About 92 to 94% of each subject's pixels are fully opaque. The rest are the soft outline, where only colour spill was cleaned.
- The only pixels I changed inside the character are the glasses frames: 288 px (front) and 216 px (3/4), and only in the `CHARCOAL-GLASSES-EDIT` files.

| View | Source box x,y,w,h |
|---|---|
| front | 85,82,185,522 |
| three-quarter | 348,83,170,521 |
| side | 616,82,150,522 |
| back | 844,82,186,522 |
| portrait-hero | 1165,18,475,507 |
| expressions | y 660, h 219. Widths split at the midpoints between heads (see `src/crops.json`). |

All boxes stop above the label text (labels start at y=611 and y=881).

## 3. Visual inspection (done by me, on rendered images)

- **Cutouts:** I checked them over magenta, green and teal at 2x. The turnaround is complete: hair tips, both sandals and the backpack are not cut, and no label text is included. The first passes had two problems: a blue patch under the confused and worried busts, and orange fringe in the hair. I found and fixed both, then re-checked.
- **Glasses edit:** I compared it at 8x and at 3x. My first attempt darkened the eyebrows and hair, so I rejected it and tightened the edit to the frame rows. In the final version, the eyes, pupils and brows are unchanged, and the frames read charcoal at normal size. **Remaining:** a few warm pixels on the lower rims at 8x.
- **Stills:** I viewed all 3 side by side and at 100% crop (Fie in shot 1, face in shot 2, face in shot 3).
  - Shot 1: clean at native scale. The figure is small, and the warm/cool depth is moderate.
  - Shot 2: identity holds well at 1.8x, with a slightly hard edge at the ear.
  - Shot 3: recognisable but clearly soft at 5x, with a light halo on the outer hair.
- **Framing:**
  - Heads are fully inside the frame in all 3 stills.
  - Shot 1: the whole body is inside the frame.
  - Shot 2: about 16 px of the left shoulder runs off the frame edge, and the bust's cut bottom is hidden behind the carousel.
  - Shot 3: the bust's bottom edge is placed below the frame on purpose.
- **Caption bands** (kept free of face and key detail; see `checks/*-guides.png`):
  - Shot 1: y 1580 to 1780 (empty floor)
  - Shot 2: y 1520 to 1760 (carousel belt)
  - Shot 3: y 600 to 860 (blurred window above the head)
  - Top 250 px left free for platform UI.
- **Content:** no text, numbers, airline marks, dates or dialogue in any still. The sign uses only a suitcase pictogram and an arrow. The plane has no markings.
- **Boards:** both rendered fully, with no clipped sections. I read the text at display size.

## 4. Colour

Purple is defined as HSV hue 248 to 335, saturation 0.20 or more, value 0.20 or more (the same rule as `design/rafie-series/v1`).
- The environment has **0** purple-range pixels in all 3 stills. A hue guard was applied to the plate only.
- On Fie: 286, 3536 and 3461 px in stills 1, 2 and 3. These pixels are in the untouched source sheet crops too (for example `front-sheet.png` has 275). They are the approved art's dark blue-violet hair shadows, for example RGB 53,48,75, and they read as near-black hair. They were left unchanged to keep the identity, so the founder should look at them.
- Palette in the stills: cobalt, teal, saffron, plus warm glow and cool edge falloff.

## 5. Identity consistency across the stills

| Item | Shot 1 | Shot 2 | Shot 3 |
|---|---|---|---|
| Source | 3/4 full body | hero bust | thinking bust |
| Hair, glasses shape, gray hoodie | yes | yes | yes |
| Charcoal glasses | yes (edited) | yes (source) | dark, slightly warm (source) |
| Backpack | yes | yes (straps) | **no, missing in source** |
| Shorts and sandals | yes | n/a | n/a |
| Apparent age | young adult | young adult | can look a bit younger (source) |
| Lit by the scene | no, studio light | no | no |

## 6. Omissions and blockers

- **Not animation-ready keyframes.** No image-generation or editing model is available locally, and network or paid tools were not allowed. Still missing:
  1. A true "noticing the sign" head-turn pose
  2. A close-up at real resolution with backpack straps
  3. Fie relit by the hall
  4. Any view beyond the sheet's 13 poses
- No upscaled copies of the glasses-edit files were made, because the cutout upscales are enough for review.
- I did not check motion, lip-sync or video, since they are out of scope.
- Unresolved sheet inconsistencies: brown/charcoal glasses, straps missing on busts, hair lock variation, younger-looking busts, and blue glow at the base of the hero bust.
