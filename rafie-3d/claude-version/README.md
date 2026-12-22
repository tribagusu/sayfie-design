Claude's own procedural 3D character study of Rafie / Fie (editable SceneKit model, four-view sheet, hero, portrait) for comparison with the image-generated concept. It is a prototype, not a final approved character.

Related: [[character-direction-update]] (wardrobe and personality direction this study follows), concept reference `../concepts/rafie-character-sheet-v4.png`.

## Result

| File | What | Size |
|---|---|---|
| `character-sheet.png` | Title "RAFIE / FIE", subtitle "CLAUDE CHARACTER STUDY", front / 3/4 / side / back, portrait, material swatches, three detail crops | 3200 x 1800 |
| `hero.png` | Full-body three-quarter, feet and hair inside frame | 1350 x 1800 |
| `portrait.png` | Head and shoulders for face review | 1200 x 1400 |
| `rafie.scn` | Editable SceneKit scene: 37 geometry nodes (about 709k triangles incl. backdrop), 19 named materials, 4 lights, 6 named cameras (`cam_front`, `cam_threeQuarter`, `cam_side`, `cam_back`, `cam_hero`, `cam_portrait`) | 16 MB |
| `rafie.usdz` | Optional export of the character only (geometry and materials, no rig) | 9.7 MB |
| `manifest.json` | Deliverables, dimensions, scene reload check | |

All four views, hero, portrait and detail crops are rendered from the same geometry. Only the camera rig turns. Nothing is collaged from the reference art and no image generation was used.

## Renderer and commands (all run and verified)

Renderer: SceneKit `SCNRenderer` offscreen on Metal (Apple M1), PBR materials, forward shadows, SSAO, 2x supersampling, written in Swift. Only `/usr/bin/swiftc` and system frameworks are used. No installs, no network.

```
cd /Users/agent/biz/sayfie/design/rafie-3d/claude-version
zsh build.sh            # full quality, about 15 s total on the M1 (compile + build + all renders)
zsh build.sh --draft    # coarser meshes, 1x supersampling, for quick iteration
```

`build.sh` runs `swiftc -O src/*.swift`, then `render-cache/rafie_build --out <this folder>`. Debug stages used while building: `--stage head` (face only, with `--az --dist --dy --ty --noglass`) and `--stage body`.

## How the model is made

Every part is a signed distance field (smooth unions, carves, surface-conforming overlays) polygonized with the surface-nets mesher. `src/SDF.swift` and `src/Mesher.swift` are copied unmodified from `../v1/src` (they were already proven there). Everything else is new: the v1 character (cobalt overshirt, long trousers, purple backdrop) was not reused.

- `src/Head.swift`: face, almond eyelids carved down to separate eyeball nodes (sclera, iris, rim, pupil, catchlight), thin brows and lash lines as skin-hugging overlays, lips, glasses frame and transparent lenses, messy short hair from swept clumps.
- `src/Body.swift`: hoodie (rolled hood collar and bunched hood at the back, drawstrings, kangaroo pocket, ribbed hem and cuffs, sleeve and waist folds), black shorts with hollow legs, bare legs, hands, sandals (sole, instep straps, ankle strap), backpack with pocket, handle and conforming shoulder straps.
- `src/Studio.swift`, `src/Sheet.swift`, `src/main.swift`: lights, cameras, rendering, sheet layout, scene export, manifest.

Eye gaze is a real control: both eye nodes are rotated toward the camera, clamped to a natural range (views 3/4 and hero look at the camera, side and back look forward).

## Limitations (honest)

- Not rigged: no skeleton, no skin weights, no blendshapes. The head node is separate from the body, and the eyes rotate, but that is all. Not ready for animation or lip-sync.
- No expression sheet. There are no facial controls beyond eye gaze, so none was supplied.
- Static, stiff A-pose. Arms are straight and symmetrical-ish, so it reads as a character turnaround, not a performance.
- Quality is below the image-generated concept. Procedural modeling gives clean forms but weaker appeal in the face (long neck, slightly mature face, plain mouth, hard-edged bangs), hair that is chunky and bowl-like instead of soft and curly, no fabric texture (folds are geometry only), hands that are simple mitts, and a hood that reads as a rolled cowl collar rather than a full hood.
- Hoodie reads light gray with a slight cool cast from the blue environment. Skin is a warm medium brown chosen by eye, not sampled from a reference.
- The sheet ground shadows are 2D soft ellipses added in compositing. Hero and portrait have real shadows. Material swatches are real 3D spheres with the model's own materials.
- Sandals are legible (dark sole, straps, ankle strap, bare toes). The ankle strap ring is a little thin and sits close to the ankle.
- Wardrobe follows the locked direction: light gray plain hoodie, black shorts, dark sandals, bare lower legs, dark-framed glasses with transparent lenses, thin brows, short messy black hair, dark backpack. No purple. Nothing in the model infers religion or ethnicity beyond a neutral warm skin tone.
- Not approved or published. Parent review of the images is still required.
