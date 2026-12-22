Verification record for the Rafie series v1 pack, revision 1 (A/B/C choices, no purple): what was actually checked, what was not, and what is still open.

Related: [[design-notes]]. Date of checks: 2026-11-12. Machine: Apple M1, headless Google Chrome, Apple SceneKit/Metal. The first run of this revision stopped early (max turns). This record covers the finished state after the final re-export of all three PNGs from `index.html`.

## Real checks performed

| Check | Method | Result |
|---|---|---|
| Dimensions | `sips -g pixelWidth -g pixelHeight` after the final export | `opening-frame.png` 1080 x 1920, `you-decide-frame.png` 1080 x 1920, `components-board.png` 3480 x 4171. Pass. Checksums in `checks/png-sha256.txt` and `manifest.json` |
| Three-choice layout | Opened `you-decide-frame.png` and its 360 x 640 downsample (`checks/phone/`) | A (saffron), B (teal), C (coral) rows, each a letter tile plus sentence, all 192 px high, same type size (50 px). C reads "Other suggestion..." with "Tell Fie in the comments." Face unobstructed. Pass |
| No "Option A/B/C" text | Audit `redundantOptionText` for opening, decide, stress and components | Empty in all four. Pass |
| Room for real sentences | Stress mode: three-line sentences for A and B at full type size | Cards stay 192 px, no overflow, C still fully visible (`checks/audit-decide-stress.json`). Pass |
| Fonts loaded | Chrome `document.fonts` in audit mode | Bricolage Grotesque and Plus Jakarta Sans `loaded`, weights 800 and 700 check true. No remote requests. Pass |
| Safe area | Audit of every `data-essential` element | 0 outside x 72 to 920, y 200 to 1600 in both frames. Pass |
| Clipping | Audit overflow, line limits, scroll size | None. Subtitle is 2 lines. Pass |
| Smallest text | Audit minimum font size | Frames: 34 px (opening), 38 px (decide). Board: 29.92 px (the "THINKS" tag, board only) |
| No purple | `src/tools/purplecheck.sh`, hue 248 to 335, saturation >= 0.20, value >= 0.20 | Final PNGs: 0 purple-range pixels in all three. Assets (Fie cutout, both plates): 0. Source hexes: 73 checked, 0 flagged. Result PASS. See `checks/purple-scan.txt` |
| Contrast | WCAG ratios, `checks/contrast.txt` | Lowest text pair 5.2:1 (helper line on cobalt). Pass |
| Previous versions kept | Listed `exports/previous/` | 43 items, including the full rev 0 copy `rev0-purple-AB-20261112-185509/`. Each export moves the old PNG there before overwriting |
| Image inspection | Opened both frames and a downscaled view of the board | Three rows readable, no clipped text, colours are teal, cobalt, saffron, coral, navy, cream, mint. Pass |

## Limits of the purple check

- The scan is a threshold test with my definition of purple. A different threshold gives different counts. It cannot prove nobody will call a deep blue "purple-ish". The ceiling blues (hue about 225 to 232) are the closest to the line. Look at them first.
- A small palette pass (`src/tools/hueguard.swift`) adjusts 1 px anti-alias fringes between coral and navy after export (about 0.05% of pixels in the frames, 0.14% on the board). Before the pass, a few hundred pixels per frame were in the purple range. This is a pixel fix in the exported file, so a re-render of the HTML in a browser, without the export script, would show those fringes.
- The review-board colour pickers in `index.html` can produce purple on purpose. Exports use the defaults.

## Still open (not fixed)

- Fie is a flat generated cutout, not a 3D render. The torso cutoff is softened with a contact shadow and a rounded tray, not solved. Shorts and sandals are not visible in this crop, so they could not be checked.
- The hood edge on the right is soft. The cutout is upscaled about 2.3x, so face detail is soft.
- Depth blur is a uniform post blur, not true depth of field.
- The ceiling is a heavy blue. The area below the subtitle and the choice cards is plain navy, in the 320 px reserve for platform UI.
- A and B sentences are placeholders, marked "Placeholder:". No script exists.
- `checks/audit-components.json` was written with a 3480 x 3700 window by `audit.sh` but the page itself reports 4171 high, so the audit covers the whole board.

## Not checked

- Browsers other than Chrome. A real phone or the Instagram and Reels UI. Full accessibility audit (contrast and size only).
- Founder review. Everything here is unapproved. No script, animation or publication was made.

## Commands exercised

```
zsh src/tools/export.sh            (re-exports all three PNGs, keeps old ones)
zsh src/tools/audit.sh ; zsh src/tools/audit.sh stress
zsh src/tools/purplecheck.sh
sips -g pixelWidth -g pixelHeight <png>
sips -z 640 360 <png> --out checks/phone/<name>-360x640.png
shasum -a 256 <png>
```
