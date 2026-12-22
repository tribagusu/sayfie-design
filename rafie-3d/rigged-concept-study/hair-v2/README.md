Hair-only revision (v2) of the editable Rafie facial rig study: the old chunky-tuft hair is replaced by compact, rounded hair swept up and back with a broad raised front quiff, as in the founder's new reference; face, body, glasses and facial controls are unchanged and still work.

Related: [[README]] (parent rig study, left untouched), [[verification]], [[product]], [[brand]]. Status: prototype study, not approved, not published.

## Files (all in `hair-v2/`)
| File | What |
|---|---|
| `hair-comparison.png` | OLD HAIR (v1) row above NEW HAIR (v2) row: front, 3/4, side, back. Same model, cameras, lights, pose. 2360 x 1904 |
| `hair-turnaround.png` | New hair only: front, 3/4, side, back, close portrait, crown (high back angle), all live renders of the same geometry. 2196 x 1938 |
| `silhouette-check.png` | Crops of the supplied reference (hairstyle only) over new renders at matching angles, used for the silhouette inspection. 2360 x 1756 |
| `hero.png` | Full body with new hair. 1350 x 1800 |
| `portrait.png` | 3/4 head-and-shoulders, same camera as the parent portrait. 1100 x 1180 |
| `facial-controls.png` | NEUTRAL / SMILE / BLINK / MOUTH OPEN with the new hair. 2680 x 1068 |
| `rafie-rig-hair-v2.scn` | Editable SceneKit scene (57.7 MB). Same node names, morph targets and cameras as the parent, hair node `hair` is the new mesh |
| `facial-controls.json` | Control interface (unchanged from the parent) |
| `src/`, `build.sh` | Full source and build. New hair is `src/Hair.swift`; the old hair stays in `src/Head.swift` as `hairV1` |
| `manifest.json`, `verification.md`, `verify-results.json` | Record of outputs and checks |
| `ref-study/` | Enlarged crops of the reference that I studied (read only copy, for the hairstyle notes) |
| `brief.md` | The brief |

Previous version is preserved: `../rafie-rig.scn`, `../hero.png` etc. were not modified (timestamps checked).

## Commands (local only, no installs, no network)
```
cd /Users/agent/biz/sayfie/design/rafie-3d/rigged-concept-study/hair-v2
zsh build.sh                   # compiles with /usr/bin/swiftc and renders everything (about 15 s)
zsh build.sh --draft           # faster, coarser
zsh build.sh --only hair       # only hair-comparison.png and silhouette-check.png
zsh build.sh --stage verify    # reloads rafie-rig-hair-v2.scn from disk, drives the controls by name, compares to the parent scene
zsh build.sh --stage head --hair v2 --az 0.6 --dist 2.6 --ty -0.02 --dy 0.04 --file render-cache/head.png   # head only debug render, use --hair v1 for the old hair
```

## Mechanism (how the new hair is made)
The hair is one signed-distance-field surface meshed to a single editable mesh (60,499 vertices), rigid child of the `head` node, so it never moves with expressions. In `src/Hair.swift`:
1. **Squared dome**: super-ellipsoid (exponent 4) sheared so the front rises and the back falls (the up-and-back sweep in side view). Below the crown it is intersected with a skull-hugging shell, so sides and nape stay tight and low.
2. **Front crest (quiff)**: two blended round cones start inside the forehead hairline, rise forward and up, and roll back over the crown. Slight lean toward character's right (viewer's left).
3. **Lobes and shallow valleys**: four valleys cut as curves from the front hairline that converge on a crown whorl, so ridges flow backward with soft channels. A small whorl dimple sits at the crown.
4. **Hairline**: a table over the angle around the head: broad, nearly flat front with a very shallow dip, angled temples, above the ear, then sloping down behind the ear to a rounded nape. No bangs, no separate fringe tufts.
5. **Material**: `hair_v2_matte`, PBR, near black brown `#0F0A08`, roughness 0.74, a faint rim lift. Matte with broad soft highlights.

The old hair (about 30 separate round cones) is still in the source as `Head.hairV1`; `build.sh` builds it hidden only for the comparison and removes it before saving the scene, so the saved scene holds only the new hair.

## Two small non-hair fixes (deviation from "hair only", please note)
Back views, which the old study never rendered, exposed two bugs from the parent that were visible next to the hair:
- A dark rectangle on the back of the neck: back-of-head triangles at mouth height were assigned the dark mouth-interior material (`Head.swift`, now requires `z > 0.05`).
- A faint pink smudge at the nape: the lip and blush paint shader uses (x, y) only, so it also painted the back of the head (back vertices now get UVs outside the paint range).
Both only affect the back of the head. The old-hair row in `hair-comparison.png` is rendered with these fixes too, so the old hair does not show the dark patch. Front-face render with hair hidden is identical to the parent (mean abs diff 0.001 of 255).

## What was NOT changed
Face and head shape, eyes, brows, glasses, ears, hoodie, shorts, sandals, backpack, body, lights, camera and all facial controls. Rig names and ranges are the same (`blink_L`, `blink_R`, `smile`, `jaw_open`, `brow_raise`, `look_x`, `look_y`).

## Limits and honest gaps
- **Not a match in every detail.** Against the reference: broad quiff, swept up/back, tight sides, low back, no bangs, no spikes, matte near-black are achieved. Gaps: the reference top is flatter and more squared with taller vertical sides; mine is still slightly rounder like a soft cap, and from the full-body `hero.png` distance it can read as a beanie. The reference hairline across the forehead is a crisp flat edge; mine is a soft rounded rim with a small visible thickness. The reference forward overhang in side view is more pronounced.
- Ridges and valleys are subtle (shallow by request) and mostly visible in close views; at hero size the hair reads as one smooth mass, which loses some of the reference's flowing clumps.
- Reference highlights are warm-brown at the edges; mine are cooler gray-brown in this lighting.
- The reference is a very low-resolution image; silhouette judgement is by eye, not a measured overlay. The reference's face proportions differ from Rafie's, so hair-to-face proportions cannot match exactly (Rafie's face was not changed).
- Hair is a solid polygon mesh: no strands or cards, no hair physics, no per-clump rig. Mesh is dense (60k vertices) and not optimised; the scene is 57.7 MB.
- The parent's known gaps remain: face rounder and wider than the original concept, flat skin shading, crinkled lash line and cheek dimples in the blink pose, flat teeth, stiff A-pose body, low hoodie collar. Not tested outside SceneKit (USDZ, glTF).
- Nothing here is approved or published.
