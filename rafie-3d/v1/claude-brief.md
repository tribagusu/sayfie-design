# Claude task: build Rafie's first real 3D character prototype

The founder explicitly asks Claude to create the first 3D character design now. This is authorized local creative production, not a Sayfie app code change. Do not make episode scripts.

Work ONLY in /Users/agent/biz/sayfie/design/rafie-3d/v1. You may read relevant Sayfie notes and this supplied reference. No writes to source repos, shared directories or other profiles. No installs, subscriptions, paid API/service calls, account access, credential reads, purchases, network, publishing or Git actions. Use installed system tooling. Do not print environment variables or secrets.

## Deliverable, not just a proposal

Produce an actual original editable 3D scene/model and render local images. Model Rafie using real geometry, materials, lights and cameras, not an SVG/2D approximation, image-generation placeholder, or copied screenshot. Exercise the scene by rendering it successfully. Leave commands/source for reproducibility. If rendering fails, try a permitted installed alternative; report an honest blocker rather than fabricated PNG/model.

Blender/bpy are NOT installed. macOS has /usr/bin/swift and Apple SceneKit/AppKit/Metal/CoreGraphics. Prefer a procedural Swift SceneKit scene, export rafie.scn and high-resolution PNGs using SCNRenderer/SCNView or another genuinely available offline renderer. Keep Swift caches under this output directory (swift -module-cache-path .swift-module-cache ...). Do not write temp files elsewhere. The file `style-reference.png` is an authorized copy of the founder's supplied visual reference. Read/inspect it if your image support allows. No network dependencies.

## Original character

- Name Rafie, male Indonesian international student, just finished high school and starting a bachelor's in business/marketing in Sydney. Roughly 18-19 adult, not a schoolboy or middle-aged office worker. Exact appearance is a creative proposal awaiting founder review.
- First time living abroad alone. Shared house with Australian and international students. Funny, charming, warm, upbeat and capable. IELTS 6.5 per founder. Future cafe part-time job. Do not model him through ethnic caricatures, costume stereotypes or a perpetual confused expression.
- Vibe: bold saturated colors, rounded tactile stylized 3D, clear silhouette, expressive brows and mouth, warm human appeal. The reference has a large stylized head, chunky dark hair and saturated yellow jacket under warm light. Borrow proportions/material/light principles, NOT the distinctive full package of round glasses, long middle-part hair, yellow puffer and three branded mascots. No copied IP, watermark, tech mascot or app logo as a face.
- Give Rafie his own short sculpted dark hairstyle, warm medium-brown complexion (individual proposal, not national stereotype), curious expressive dark eyes, thick separate brows, nose/ears and a charming asymmetrical smile. Avoid a bald sphere with flat dot face. Smooth attractive connected forms, deliberate hair clumps and neck, natural joints. Design face with easily poseable named nodes for future expressions; no need to claim a production animation rig.
- Outfit: bold saffron/cobalt combination, e.g. cobalt short-sleeve overshirt open over light shirt with small saffron panel/strap, dark trousers and cream/saffron sneakers. A simple campus backpack supports the student identity. No school uniform, real university logo, glasses unless genuinely needed (default no glasses to distinguish reference).
- Mature stylized student proportions, not toddler: oversized head but visible neck, shoulders, hands and limbs. Pose with relaxed asymmetry and one friendly hand gesture. Good facial visibility from three-quarter camera. Hands/feet should be intentional, not crude spikes. Use enough geometry and shading quality to feel designed rather than a toy assembled from unrelated primitives.
- No background scene yet: a studio character study with rich clean backdrop, grounding shadow, warm key and gentle fill/rim lights. Neutral backdrop can be light, but character colors must read bold rather than washed out. Avoid gold-colored skin and blown highlights.

## Requested files

1. `rafie.scn` (or genuinely editable real 3D equivalent) plus `build_rafie.swift` and any helper sources.
2. `rafie-hero.png`, preferably at least 1200 px in its long dimension, flattering three-quarter full-body character portrait.
3. `rafie-turnaround.png`, a contact sheet of front, side and back views from the SAME geometry. Export intermediate views if useful.
4. Optional `rafie-expressions.png` if feasible: happy, thinking, surprised. Do not sacrifice hero/model quality to add this.
5. `README.md`: how to reproduce; what is included; proposed character palette; what is NOT included (e.g. production rig, lip-sync, detailed skinning) and any limitations; actual render validation. Do not claim animation rendered unless delivered.
6. `result.json` with absolute artifact paths and render checks. If you create alternative failed experiments, distinguish final deliverables.

Use only clear English with no em dashes in original text. Local creative draft only, not final character approval.

Inspect actual render output if you can. Verify PNG dimensions and nonblank pixels, model/source existence, multi-view geometry consistency and all shapes within frame. You may run Swift/Python/system commands needed for local rendering under the stated path. No downloaded tools. Finish with exact output paths and truthful execution summary.
