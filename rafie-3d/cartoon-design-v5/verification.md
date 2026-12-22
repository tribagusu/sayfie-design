Actual checks run on the final v5 outputs for Rafie (RAFIE / FIE) - results are real, limits noted. See [[README]] and [[manifest.json]].

# 1. Files and sizes (ffprobe on the final PNGs)

| File | Size | Pixel format |
|---|---|---|
| character-sheet.png | 2560x1440 (landscape, over the 1920 minimum) | rgb24 |
| hero.png | 1600x2000 | rgb24 |
| hero-transparent.png | 1600x2000 | rgba |
| optional-cap-off-study.png | 1400x1400 | rgb24 |

# 2. Turnaround alignment (measured, `measure.json`)

Four views rendered with the same orthographic camera and scale (238.2 px per world unit) from one model, only yaw differs. Opaque-pixel bounding box inside each 390x810 cell (shadow excluded):

| View | top | bottom | left | right |
|---|---|---|---|---|
| FRONT | 34 | 789 | 55 | 334 |
| 3/4 | 34 | 789 | 51 | 349 |
| SIDE | 34 | 788 | 23 | 369 |
| BACK | 35 | 787 | 55 | 334 |

Tops differ by at most 1 px and soles by at most 2 px (about 0.4 percent of the 755 px figure height). Side-view brim tip (right edge 369) stays inside the 390 px cell, so nothing is clipped. Horizontal framing of 3/4 and side was shifted slightly for fit only; vertical alignment was not.

Scope of this claim: same-scale, same-camera re-renders of one implicit model with matching silhouettes at the guides. It is NOT a mesh-level geometry check, because there is no mesh.

# 3. Colour direction (no purple)

- Sheet background samples: #071C48, #072050, #0B64A9, #108BB5, #15AEAC (navy -> cobalt -> teal). Saffron #F5A623 is used for FIE, the bar and the ticks.
- Purple-hue scan (hue 255-335 degrees, saturation over 0.2, value over 0.15): sheet 31 of 230400 px (0.013 percent), hero 2 of 200000 (0.001 percent), cap-off study 0 of 122500. The few hits are dark antialiased edge blends between the navy cap and brown hair, not background. An earlier build had 0.112 percent (violet cast in the cap's shaded side from the warm rim light); I changed the cap colour to #0D2240 and reduced the warm rim on the cap, then rebuilt.

# 4. Hero completeness (`hero-transparent.png`)

Opaque-pixel bounding box x 506-1151, y 136-1909 of 1600x2000. Margins: left 506, top 136, right 448, bottom 90 px. Cap top and both sandals are fully inside the frame (confirmed by eye as well).

# 5. Visual inspection (I opened the PNGs)

- Sheet: title and subtitle correct, no overlapping text, views aligned to CAP TOP / CHIN / HEM / GROUND guides, portrait, 7 swatches and 8 expression labels all legible.
- Short neck, round head, simple dark oval eyes with highlights, small nose, matte skin: yes.
- No glasses: yes. Off-white tee, black shorts, dark sandals, no socks: yes. Navy plain cap, no logo: yes. Tall quiff: not present in the primary design.
- Expressions each read differently: neutral, happy (open smile, teeth, tongue), thinking (gaze up, one brow raised), shy (blush, gaze down), confused (uneven brows, wavy mouth), worried (inner brows up, frown, sweat drop), amused (arc eyes, lopsided smile), focused (lowered brows, flat mouth).
- Defects I found and fixed during the work: wood-grain banding (caused by my bounding-volume shortcut giving wrong distances to AO and shadows), clipped side-view brim, face fully shadowed by the brim, shadow streaks on the ground, header text overlap.

# 6. Content rules

- grep for "ozland" and "milo" (case-insensitive) in `src/` and README: no matches. No em dash characters in source files.
- Title text exactly RAFIE / FIE and CHARACTER DESIGN STUDY.
- The reference image was read for style only. No generated sample art, no network, no accounts, no repo edits, nothing outside this folder written.

# 7. Not verified / known gaps

- Only built and viewed on one machine (Apple M1, Chrome WebGL2). Other GPUs untested.
- Backpack view not produced.
- No mesh, rig, glTF or USD exists, so engineering feasibility of a rigged version is untested.
- Appeal is a judgement call. This has not been shown to the founder and is not approved.
