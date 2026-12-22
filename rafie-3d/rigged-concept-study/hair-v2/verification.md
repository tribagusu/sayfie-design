Verification record for hair v2: what was run, what passed, and what was only checked by eye.

See [[README]] for the mechanism and limits.

## Commands run (in /Users/agent/biz/sayfie/design/rafie-3d/rigged-concept-study/hair-v2)
- `zsh build.sh --stage head ...` many times while shaping the hair (head-only renders from front, 3/4, side, back).
- `zsh build.sh --draft --only hair` while iterating the comparison sheets.
- `zsh build.sh` (final, all outputs) - exit 0. Log: `render-cache/render-cache-build.log`.
- `zsh build.sh --stage verify` - reloads `rafie-rig-hair-v2.scn` from disk, exit 0. Log: `render-cache/verify-run.log`, data in `verify-results.json`.
- `sips -g pixelWidth -g pixelHeight` on all PNGs.
- `ls -la` on the parent files: `../rafie-rig.scn`, `../hero.png`, `../README.md` still have their original timestamps (20:13 / 20:14), not modified.

## Dimensions (measured)
hair-comparison.png 2360 x 1904, hair-turnaround.png 2196 x 1938, silhouette-check.png 2360 x 1756, hero.png 1350 x 1800, portrait.png 1100 x 1180, facial-controls.png 2680 x 1068. rafie-rig-hair-v2.scn 57,687,155 bytes.

## Automated checks (from the RELOADED .scn, verify-results.json)
- Hair node `hair` present after reload, material `hair_v2_matte`, 60,499 vertices, no morpher (rigid child of `head`). Pass.
- Previous hair node `hair_v1_reference` is absent from the saved scene. Pass.
- Morph targets after reload: head_skin, brow_L_viewer, brow_R_viewer, lash_L_viewer, lash_R_viewer, each with blink_L, blink_R, smile, jaw_open, lip_seal, brow_raise. Pass.
- Mean abs pixel difference vs neutral (0-255, 640 x 760 frame): smile 1.99, blink 1.45, jaw_open 2.27, brow_raise 1.68, look_x 1.04; all above the 0.3 threshold. Back to neutral: 0.0000007. Pass.
- Glasses node transform identical in all poses. Pass.
- Face unchanged: render of the new scene and of the parent scene (`../rafie-rig.scn`, loaded read only) from `cam_face`, hair hidden in both, both at rig neutral: mean abs diff 0.001 of 255. Pass (only the hair differs for the front view).

## Visual checks (by eye, final outputs)
- hair-comparison.png: both rows same four cameras and lights, labelled OLD HAIR (v1) and NEW HAIR (v2), per-panel tags. Old tufts and fringe clearly replaced by one smooth swept mass. Pass.
- silhouette-check.png against the supplied reference: broad quiff swept up/back, tight sides, lower back, exposed forehead, angled temples, no bangs, no spikes, no disconnected undercut - match in intent. Partial: reference is squarer and flatter on top with a crisper hairline and bigger forward overhang (see README limits).
- hair-turnaround.png: front, 3/4, side, back, close portrait and crown all from the same geometry; no floating pieces, no holes, nape clean. Pass.
- facial-controls.png: neutral, smile, blink (both lids close), mouth open (teeth, tongue) all work; hair stays fixed and clear of glasses and brows in all four. Pass.
- hero.png: full body, hair to sandals, gray hoodie, black shorts, sandals, glasses, backpack, no purple. Pass. Hair reads slightly beanie-like at this distance.
- No purple in any output (the reference's purple palette was not adopted).

## Failures and weak points (not hidden)
- Silhouette is similar but not identical to the reference (see above). No numeric overlay was computed.
- Two non-hair bugs from the parent (dark nape patch, pink nape smudge) were found and fixed; this goes beyond "hair only" and is listed in README.
- Not tested: opening the .scn in other tools, USDZ/glTF export, extreme control combinations, hair under head motion other than rigid.
