Prototype rebuild of the image-generated Rafie concept as an editable 3D SceneKit model with a working blendshape face rig (blink, smile, jaw open, brow raise, eye gaze), a hero render, a comparison against the concept and a 4 second control loop. It is a feasibility and look study, not a production character.

Related: [[character-direction-update]] (wardrobe and personality direction), [[product]], [[brand]]. Target image: `../concepts/rafie-character-sheet-v4.png`. Earlier procedural blockout (left untouched): `../claude-version/`.

## Short answer
The concept PNG cannot be "converted" into a rig. What I did instead is rebuild the design in geometry (copying the SDF/mesher tooling from `../claude-version`), targeting the concept by eye, and then rigged the face. The face controls really work and survive save and reload. The look is clearly below the concept (see comparison.png).

## Files
| File | What |
|---|---|
| `comparison.png` | IMAGE CONCEPT (cropped from v4, enlarged) next to 3D RIG STUDY, with mismatches written under it. 2400 x 1596 |
| `facial-controls.png` | NEUTRAL / SMILE / BLINK / MOUTH OPEN, same model and camera. 2680 x 1068 |
| `hero.png` | Full body, unclipped. 1350 x 1800 |
| `portrait.png` | 3D portrait used in the comparison. 1100 x 1180 |
| `facial-demo.mp4` | 4.0 s, 24 fps, 720 x 856, H.264, no audio. Neutral, smile, blink, jaw open with brow lift, back to neutral |
| `rafie-rig.scn` | Editable SceneKit scene (56 MB): geometry, materials, morph targets, 4 lights, cameras `cam_hero`, `cam_portrait`, `cam_face` |
| `facial-controls.json` | The named control interface and values |
| `src/`, `build.sh` | Complete source and build |
| `verification.md`, `verify-results.json`, `manifest.json` | Checks actually run, with numbers |

## Rig type (exact)
- **Mesh deformation (real blendshapes):** facial skin, brows and lash lines use `SCNMorpher` (additive) with 6 targets: `blink_L`, `blink_R`, `smile`, `jaw_open`, `lip_seal`, `brow_raise`. Target shapes come from analytic deformers in `src/Face.swift` (`Deform`): lids close by sliding on a sphere around the eyeball, the jaw rotates about a hinge with falloff weights (lower lip and chin move, upper lip stays), smile lifts mouth corners and cheeks. The mouth is a real slot carved in the skin mesh; `lip_seal` closes it for the neutral pose and is driven automatically by `jaw_open`.
- **Transforms (rigid parts):** eyeballs (gaze), lower teeth and tongue (jaw pivot node `rig_jaw_pivot`), upper teeth, hair and glasses. Glasses are fixed to the skull and never move in expressions (checked).
- **Shader paint, not geometry:** lips colour and cheek blush are painted by a surface shader from rest-pose face coordinates stored in the UVs, so they stay on the skin while it deforms.
- **Not present:** no skeleton, no artist-painted skin weights, no phonemes or visemes, no lip-sync, no body rig, no corrective shapes beyond `lip_seal`. The body and hair are static meshes.

## Control interface (`FaceRig` in `src/Face.swift`)
`rig.set(["smile": 1, "jaw_open": 0.85])`; names and ranges (all documented in `facial-controls.json`):

| Control | Range | Neutral | Mechanism |
|---|---|---|---|
| `blink_L`, `blink_R` (viewer-left / right) | 0..1 | 0 | morph |
| `smile` | 0..1 | 0 | morph |
| `jaw_open` | 0..1 (1 = 12.3 degrees) | 0 | morph + jaw pivot transform |
| `brow_raise` | 0..1 | 0 | morph |
| `look_x`, `look_y` | -1..1 | 0 | eyeball transforms (0.35 / 0.22 rad) |

Poses in `facial-controls.png`: NEUTRAL all 0; SMILE `smile` 1.0; BLINK `blink_L` 1.0 and `blink_R` 1.0; MOUTH OPEN `jaw_open` 0.85. Weights are driven by morph target name, so the same works on the reloaded `.scn`.

## Build and render (all run locally, no installs, no network)
```
cd /Users/agent/biz/sayfie/design/rafie-3d/rigged-concept-study
zsh build.sh                 # compiles with /usr/bin/swiftc, renders all outputs (about 20 s on this Mac)
zsh build.sh --draft         # coarser, faster
zsh build.sh --stage verify  # reloads rafie-rig.scn from disk, drives controls by name, measures frame differences
zsh build.sh --stage head --pose "smile=1" --az 0.4 --dist 2.6 --ty -0.02 --dy 0.03   # head-only debug render
```
The video is encoded with the installed `ffmpeg` (libx264) from frames rendered by the same code.

## Fidelity to the concept (honest)
Wardrobe and identity follow the locked direction: light gray hoodie, black shorts, dark sandals, thin transparent-lens dark glasses, thin brows, short messy black hair, backpack, no purple. Face aims at round and warm. It does not reach the concept:
- Face is rounder and wider with a shorter chin; the concept has a narrower oval face, finer lids, softer skin and prominent ears.
- Hair is the biggest gap: chunky sculpted clumps (reads like a cap with tufts) versus many fine soft strands and a clear side-swept fringe.
- Hoodie has a low rolled collar and no big soft hood; no fabric texture, no folds like the concept.
- Skin is plain PBR plus a cheap warm lift, no subsurface scattering. Lighting is simpler.
- Hero body is a stiff, generic A-pose; legs and hands are simple.

## Known defects
- Closed eyelids show a slightly crinkled lash line and a couple of small dimples on the cheeks near the eye in the BLINK pose.
- Open mouth: teeth read as two flat white bars; the tongue is a simple shape; the interior is a flat dark tunnel.
- Morph targets are procedural and tuned by eye; extreme combinations (for example smile 1 plus jaw_open 1) were not reviewed.
- `.scn` is 56 MB because meshes are dense; not optimised.

## Not production ready
This is not a production rig. Production would need a modelled low-poly head with clean topology and edge loops, hand-sculpted corrective shapes, proper hair (cards or strands), fabric textures, a skeleton and skin weights for the body, an approved viseme set, and an export path (the morph targets saved in `.scn` have not been tested in USDZ, glTF or other tools). Nothing here is approved or published.
