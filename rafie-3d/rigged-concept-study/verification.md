Verification log for the rigged concept study: what was run, what passed, and what was only checked by eye.

See [[README]] for the rig description and limits.

## Commands run (in /Users/agent/biz/sayfie/design/rafie-3d/rigged-concept-study)
- `zsh build.sh --draft` (several times while iterating), then `zsh build.sh` (final quality) - compile and render all outputs; exit OK.
- `zsh build.sh --stage verify` - reload `rafie-rig.scn` from disk and drive the rig; exit OK.
- `./render-cache/rafie_build --stage head ...` - head-only debug renders.
- `ffprobe` on `facial-demo.mp4`; `sips -g pixelWidth -g pixelHeight` on the PNGs; `ffmpeg` tile extract of video frames 0, 24, 50, 70 and viewed.

## Dimensions (measured)
| File | Size |
|---|---|
| comparison.png | 2400 x 1596 (needs >= 1920 wide: pass) |
| facial-controls.png | 2680 x 1068 (>= 1920 wide: pass) |
| hero.png | 1350 x 1800 (>= 1080 tall: pass) |
| portrait.png | 1100 x 1180 |
| facial-demo.mp4 | h264, 720 x 856, 24 fps, 96 frames, duration 4.000 s, no audio stream; opens in ffprobe and ffmpeg decode |

## Automated checks (verify-results.json, from the RELOADED .scn)
- Morph nodes found after reload: head_skin, brow_L_viewer, brow_R_viewer, lash_L_viewer, lash_R_viewer, each with 6 targets (blink_L, blink_R, smile, jaw_open, lip_seal, brow_raise). Pass.
- Mean absolute pixel difference vs neutral (0-255 scale, whole 640 x 760 frame): smile 1.99, blink 1.45, jaw_open 2.27, brow_raise 1.75, look_x 1.04. All above the 0.3 threshold. Pass.
- Back to neutral gives difference 0.0 (rig is reversible). Pass.
- Glasses node transform identical across all poses. Pass.
- Note: the whole-frame metric is small because the face is a small part of the frame; the visible change is in `facial-controls.png`.

## Visual checks (by eye, on final-quality outputs)
- facial-controls.png: blink closes both lids (eyes hidden), smile lifts mouth corners and cheeks, mouth open parts the lips with jaw drop and visible teeth and tongue. Glasses stay in place and eyes are visible in NEUTRAL, SMILE and MOUTH OPEN. Pass.
- hero.png: full body inside the frame, hair to sandals, no clipping. Wardrobe: light gray hoodie, black shorts, dark sandals, glasses, backpack, no purple. Pass.
- Video frames at 0 s, 1 s, 2.1 s, 2.9 s show neutral, smile, blink, open mouth; loop starts and ends neutral. Pass.
- comparison.png: labels IMAGE CONCEPT and 3D RIG STUDY present, mismatches written under the images. Pass.

## Failures and weak points (not hidden)
- Likeness to the concept is only partial: hair, face shape, hood and skin shading are clearly worse (see comparison.png).
- Blink pose has a crinkled lash line and small cheek dimples; open-mouth teeth look like flat bars.
- Not tested: opening the .scn in any other tool, USDZ or glTF export of the morph targets, extreme control combinations, performance in a real-time app.
- The reload render uses the saved camera `cam_face` without the per-view eye aiming, so its gaze differs slightly from the build renders; this does not affect the difference numbers between poses.
