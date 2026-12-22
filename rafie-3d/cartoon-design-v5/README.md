A new visual character design study for Rafie (RAFIE / FIE), rendered from a real procedural 3D definition in the style of the founder's supplied sheet - a design proposal only, not a rigged mesh and not approved.

Links: [[product]] [[brand]] [[verification]]

# What this is

- Design-first proposal. Rounded, appealing cartoon proportions (about 3.1 heads tall, big round head, SHORT neck, compact torso, soft rounded limbs), large simple dark oval eyes with small highlights, small nose, graphic mouth, matte clay-like skin, soft studio shadows, no plastic shine.
- Rafie canon applied: young adult IT student from Bali studying in Sydney. NO glasses. Plain off-white T-shirt, BLACK shorts, dark sandals, modestly athletic build, thin understated eyebrows.
- Primary design keeps the **plain unbranded navy baseball cap** with modest short dark hair visible under it (sides and back). The supplied sheet was used as a STYLE reference only: no tall quiff, no socks, no Milo identity/text/story.
- Background is saturated navy / cobalt / teal with saffron accents. No purple.
- Nothing here is approved. The founder decides.

# Files

| File | What |
|---|---|
| `character-sheet.png` | 2560x1440. Title RAFIE / FIE, subtitle CHARACTER DESIGN STUDY. Front / 3/4 / side / back (same scale, ground line and head-top guides drawn), large portrait, 7 material swatches, 8 labelled expressions (neutral, happy, thinking, shy, confused, worried, amused, focused). |
| `hero.png` | 1600x2000. Isolated clean three-quarter full body, complete cap and feet, on a clean navy/teal backdrop with a cyan disc and saffron ring. |
| `hero-transparent.png` | Same render with transparent background (alpha) for layout use. |
| `optional-cap-off-study.png` | 1400x1400. OPTIONAL, separately labelled study: the same head without the cap, with a modest short side-swept crop. Not the primary design. Not a tall quiff. |
| `src/shader.js` | **The character.** GLSL: every body part, the cap, hair, clothing, face decals, palette and lighting. |
| `src/engine.js` | WebGL2 wrapper, camera, supersampling, and the 8 expression parameter sets. |
| `src/sheet.html`, `src/hero.html` | Layout / composition pages for the sheet and hero. |
| `src/preview.html`, `src/shot.sh`, `src/montage.sh`, `src/heads.sh` | Quick dev previews used while designing. |
| `src/verify/check-output-colors-and-margins.py` | Output checks (purple hue, margins). |
| `build.sh` | Rebuilds all PNGs and `measure.json` from `src/`. |
| `measure.json`, `verify-results.txt` | Raw evidence behind [[verification]]. |
| `manifest.json`, `verification.md` | Inventory and checks. |

Older versions (v1, concepts, claude-version, rigged-concept-study, casual-quiff-v3, cap-build-v4) were not touched.

# Exact creation method

No image-generation tool was available to this worker (`pen` needs a login, and no login was attempted; no network, no installs, no spend). Blender, ImageMagick and similar were not present. So I built the character myself:

1. Modeled Rafie as **signed-distance-field (implicit) 3D volumes** in a fragment shader: smooth-blended ellipsoids, round cones and capsules (head, jaw, cheeks, ears, nose, neck, torso, arms, hands, legs, feet), plus separate volumes for hair, cap (dome, brim, button, 6 panel seams), T-shirt (collar, hollow sleeves, hem folds), shorts (hollow hems) and sandals (sole, straps, heel cup).
2. Ray-marched that model with local WebGL2 in headless Chrome (Apple M1 GPU, Metal) with soft studio lighting: warm key, cool fill, warm and cool rims, SDF ambient occlusion, soft shadows. Output is 2x supersampled.
3. Eyes, eyebrows, mouth, blush and the sweat drop are **2D decals evaluated on the head surface** and switched by the expression parameter sets in `engine.js`.
4. The four turnaround views are the same model rendered with an identical orthographic camera, only the model yaw changes (0, 35, 90, 180 degrees). The sheet and hero are composed in HTML/CSS and screenshotted with headless Chrome.

To rebuild: `./build.sh` (needs Google Chrome with WebGL2 and a GPU; tested only on the M1).

# Visual design vs rigged mesh (important)

This is a **visual design proposal**. It is not a polygon mesh, not UV-mapped, not skinned, and there is no glTF/USD/FBX/Blend file. The "editable source" is the shader code: you can change a radius, colour or expression and rebuild, but it cannot be dropped into Blender or a game engine as is. Turning the approved design into a real rigged mesh is a separate job (for example sculpt or retopo in a DCC tool using these renders as the model sheet, or mesh extraction from the SDF followed by cleanup). Expression changes are decal changes on a fixed head shape, so they are design references, not a facial rig.

# Honest limitations

- Hands are simple rounded mitten shapes with a thumb and faint finger grooves. Feet have simple toe bumps.
- The head is a very round egg shape: profile nose is subtle in the pure side view.
- Hair under the cap is a plain dark band (sides and back). It reads a little heavy in the back view.
- Shirt and shorts have only light fold detail.
- The cap brim shadow is only partly applied to the face on purpose (stylised lighting) so the eyes stay readable.
- Backpack secondary view was NOT made, to avoid clutter.
- Hex values on swatches are the base albedo colours defined in the shader; rendered appearance is shifted by lighting.
- Alignment of the four views is measured (see [[verification]]), but that is image evidence of same-scale renders of one model, not a mesh-level check.
- Expression row heads are turned about 12 degrees for charm and tilted camera 5 degrees; the expression faces are not an equal-angle turnaround.
- Result quality should be judged by eye by the parent and founder. I believe it is a real step up from the procedural rig in clarity and appeal, but I am not claiming approval.
