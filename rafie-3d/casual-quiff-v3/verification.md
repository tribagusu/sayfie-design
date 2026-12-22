Verification record for casual-quiff v3: what was run, what passed, and what was checked only by eye.

See [[README]] for the changes, rig type and limits.

## Commands run (in /Users/agent/biz/sayfie/design/rafie-3d/casual-quiff-v3)
- `zsh build.sh --stage head ...` several times while shaping the hair (head-only side, front and 3/4 renders).
- `zsh build.sh --draft --only hero` while fixing the shirt.
- `zsh build.sh` (final, all outputs) - exit 0, "done in 2.7 s".
- `zsh build.sh --stage verify` - reloads `rafie-casual-quiff-v3.scn` from disk, exit 0. Data in `verify-results.json`, log in `render-cache/verify-run.log`, reload poses in `render-cache/reload_*.png`.
- `sips -g pixelWidth -g pixelHeight` on all PNGs.
- `stat` on the older files: `../rigged-concept-study/hair-v2/rafie-rig-hair-v2.scn`, `.../hair-v2/hero.png`, `../rigged-concept-study/rafie-rig.scn` still carry their original timestamps (20:42 / 20:42 / 20:13). Originals not modified.
- Note: one command I wrote included an unneeded `sips -c` on an older output. The safety check blocked it and it did not run; the older file timestamps above confirm nothing was changed.

## Automated checks (RELOADED .scn)
- Glasses and hoodie: scan of every node name, geometry name and material name in the reloaded scene for glass, lens, hood, cord, drawstring, cowl: **0 hits** (`banned_name_hits`, `banned_material_hits` are empty). Node `tshirt` present. Material list has no glasses or hoodie material (`tshirt_offwhite`, `hair_v3_matte`, `skin`, `skin_body`, `shorts_black`, `sandal_*`, backpack and eye materials). Pass.
- Hair: node `hair` present after reload, material `hair_v3_matte`, 128,636 vertices, no morpher (rigid child of `head`), bbox top 0.829 head-units (skull top 0.31). Pass.
- Morph targets after reload on head_skin, brow_L/R_viewer, lash_L/R_viewer: blink_L, blink_R, smile, jaw_open, lip_seal, brow_raise. Pass.
- Control response (mean abs pixel diff vs neutral, 0-255, 640 x 760, cam_face of the reloaded scene): smile 0.68, blink 0.58, jaw_open 0.93, brow_raise 0.53, look_x 0.43, all above the 0.3 threshold; back to neutral 0.0. Pass. (Smaller than in v2 because the frame is wider, the face covers fewer pixels.)
- Face unchanged: saved v3 scene and the hair-v2 scene rendered from one camera with hair, glasses and body hidden, rig at neutral: mean abs diff 0.0001 of 255. Pass.

## Visual checks (by eye, final outputs)
- character-sheet.png: FRONT, 3/4, SIDE, BACK and PORTRAIT all show the off-white short-sleeve crew-neck T-shirt, untucked over black shorts, bare forearms, dark sandals, backpack; no hood, cord, pocket or cuffs in any view; no glasses in any view (including the back, side and portrait). Labels readable at full size. Pass.
- Hair: tall swept-back quiff visible in all views; side and 3/4 show separate tapered clump tips and a lower back-sweep row; back view shows clump ends. Margin above the hair in every render is at least about 10 percent of the frame height (hero, sheet, portrait, face crops). No clipping seen. Pass for "tall, clumped, not a smooth beanie"; **partial** for the Jimmy-Neutron-like swoop: front view reads as a pointed mound with scalloped edges (see README).
- facial-controls.png: NEUTRAL, SMILE, BLINK (both lids closed), MOUTH OPEN (teeth and tongue) all work, hair fixed, no glasses in any state. Pass.
- hero.png: full body from hair to sandals, margin above hair, shirt readable. Pass.
- version-comparison.png: v1 and v2 heroes and portraits from the saved older images, v3 beside them. Notes readable (an overlapping note line was found and fixed). Pass.
- Purple: none seen; the palette has no purple (cobalt backdrop, off-white shirt, black, dark brown, skin). No automated colour scan was run (no image library available).

## Failures and weak points (not hidden)
- No reference image of the requested silhouette was available to me (no network, none in the brief); the match is judged from the description. No measured overlay.
- Hair from the front is a pointed mound, grooves are shallow; side stacked tips can read as claws. Sleeves slightly puffy, hem soft, collar barely visible.
- Inherited issues remain: neck stretch in mouth-open, crinkled lash line in blink, stiff pose, flat skin shading.
- Not tested: other viewers, USDZ/glTF export, extreme control combinations, hair under head motion other than rigid.
