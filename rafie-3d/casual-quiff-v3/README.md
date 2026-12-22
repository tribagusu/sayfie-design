Rafie editable 3D character, "casual-quiff v3": glasses removed, hoodie replaced by a plain off-white T-shirt, and the hair rebuilt as a much taller quiff swept up and back, on top of the hair-v2 model with the same face and working facial controls.

Related: [[verification]], [[hair-v2 README]] (previous version, untouched), [[product]], [[brand]]. Status: prototype study, not approved, not published, not production polish.

## Founder's explicit changes (they replace the earlier locked hoodie/glasses rules)
1. **No glasses.** The frame and lens meshes, their materials and their code were deleted. A name scan of the reloaded scene finds no glass, lens, hood, cord or drawstring node or material.
2. **Taller, exaggerated hair**, swept up and back, inspired by the tall swooping silhouette of Jimmy Neutron's hair. It is *not* his face, costume or atom logo, and Rafie is still a young adult (same head, face and body).
3. **Hoodie replaced by a simple casual shirt.** The whole hoodie is gone: hood, rolled cowl, drawstrings, pouch pocket, rib cuffs and long sleeves.

**T-shirt assumption (the brief gave a default and I used it):** plain off-white (#D9D3C5) short-sleeved crew-neck T-shirt, untucked (the hem hangs over the shorts waist), no logo, no print. If the founder meant a button shirt or polo, the shirt function in `src/Body.swift` (`tshirt`) is the only part to change.

Kept as before: black shorts, dark sandals, dark backpack (straps now sit on the shirt, the pack does not hide it), warm skin, thin brows, lean adult proportions, face and every facial control. No purple anywhere.

## Files (all in `casual-quiff-v3/`)
| File | What |
|---|---|
| `character-sheet.png` | FRONT, 3/4, SIDE, BACK full body plus a large PORTRAIT, labelled. 3498 x 1322 |
| `hero.png` | Full body 3/4 view. 1350 x 1800 |
| `facial-controls.png` | NEUTRAL, SMILE, BLINK, MOUTH OPEN, same camera, no glasses. 3160 x 1268 |
| `version-comparison.png` | Original rig study, hair v2 and v3, hero row and portrait row (older images are the saved earlier outputs, read only). 2204 x 2222 |
| `rafie-casual-quiff-v3.scn` | Editable, reloadable SceneKit scene (60.5 MB), same node names, morph targets and cameras as before |
| `facial-controls.json` | Control interface (unchanged) |
| `src/`, `build.sh` | Full build and render source (Swift, `/usr/bin/swiftc`, SceneKit, Metal) |
| `manifest.json`, `verification.md`, `verify-results.json` | Record of outputs and checks |
| `render-cache/` | Intermediate renders (per view, per state, reload poses) and the build log |
| `brief.md` | The brief |

## Rig type and limitations
- **Rig type:** blendshape face rig on a rigid skeleton-less scene graph. Skin, brows and lashes are `SCNMorpher` targets (`blink_L`, `blink_R`, `smile`, `jaw_open`, `lip_seal` internal, `brow_raise`); eyeballs (`look_x`, `look_y`), teeth and tongue are rigid parts; hair is one rigid mesh child of `head`. Controls are in `facial-controls.json` and are the same names and ranges as before.
- **No body skeleton.** Static relaxed A-pose, no IK, no cloth or hair physics, no per-clump hair rig. Not an animation-ready production rig.
- Meshes are dense marching-cubes surfaces from signed distance fields (hair 128k vertices), not optimised, not UV-unwrapped; materials are procedural PBR. Only tested in SceneKit (no USDZ or glTF export test).
- The shirt is a single rigid mesh; arms are separate bare skin meshes under short sleeves.

## Commands (local only, no installs, no network)
```
cd /Users/agent/biz/sayfie/design/rafie-3d/casual-quiff-v3
zsh build.sh                         # compile and render everything (about 15 s)
zsh build.sh --draft                 # coarser and faster
zsh build.sh --only hero|sheet|states|compare|scene
zsh build.sh --stage verify          # reload the saved .scn, drive the controls, scan for glasses/hoodie, write verify-results.json
zsh build.sh --stage head --az 1.57 --dist 3.2 --ty 0.2 --dy 0.2 --file render-cache/head_side.png   # head-only debug render
```

## How the new hair is made (`src/Hair.swift`)
One signed-distance field meshed into a single editable mesh:
1. a thin cap that hugs the skull (tight sides, low nape) with the old hairline table (broad front, angled temples, low behind the ear);
2. a front fan of **9 tapered swoop clumps**: each is a curved tube that starts at the forehead hairline, rises, rolls back over the crown and tapers to a point. Heights (0.26 to 0.60), leans, widths and tip sweep differ clump to clump, so the top is a swooping crest, not a dome;
3. a lower **back row of 3 clumps** that starts on the crown and sweeps back and down;
4. a solid core under the wave so it reads as one thick mass, and small blend radii (0.022) so grooves between clumps stay visible.
Hair node bounding box top is 0.83 head-units above the skull centre; the skull top is 0.31, so the hair stands about 0.52 above the skull. Hair v2 stood about 0.12. I did not shorten the hair to fit frames: cameras were widened (hero and sheet 12.8 units, portrait 5.0, face 3.9), and all renders keep clear margin above the hair.

## Honest comparison
**Against the older versions:** glasses and hoodie are gone, the hair is about 4 times higher above the skull than v2 and structured as directional clumps with tapered tips, instead of v1 tufts or the v2 rounded cap. Face geometry is unchanged: a face-only render of the saved v3 scene against the hair-v2 scene (hair and glasses hidden, body hidden, same camera) differs by 0.0001 of 255.

**Against the requested silhouette (Jimmy Neutron style, tall and swooping):** no reference image was in the brief and I had no network, so I judged from the description only. Matches: very tall, clear upward lift, back sweep with separate pointed tips, visible in the side and 3/4 views. Gaps:
- Jimmy's hair is a single bold wave that curls forward and up with a clean curved outline. Mine is more of a **tall tapered mound**: from the front and in the facial-controls crops it reads as a pointed mound with scalloped edges, and the clump grooves are shallow there. In the side view the stacked clump tips look a little like claws or fingers.
- The tallest point is centred, not an asymmetrical swoop; the lean toward viewer-left is small.
- Hair is a solid surface: no strands, no hair cards, no secondary motion.
**Wardrobe and body gaps:** sleeves are a bit puffy at the shoulder and the hem is a soft blob; the crew-neck collar is barely visible because the neck is long and thin (inherited from the parent body); the shirt is flat white-ish with little cloth detail. Inherited from the parent study and not fixed: neck stretches (pink strip) in the mouth-open pose, crinkled lash line in the blink pose, rounder face than the first concept, stiff A-pose, flat skin shading.

Nothing here is approved, published or production polish.
