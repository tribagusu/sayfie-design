Rafie test 01 for the Sayfie onboarding video: Rafie (option A, no glasses, approved v4 closed smile) from the front, raising an iPhone beside his face with the Sayfie Record screen on it, built only by moving existing rafienglish art (2.5D cut-out puppet) plus a hand-drawn phone; the face and phone read well at phone size, the hand and raised sleeve are the weak, visibly assembled parts.

# Rafie test 01: show the phone

Related: [[spec]] (onboarding video spec, section 4 for the page), [[ux]], [[design-system]] (rafienglish, sections 7 and 9), [[pose-system]], [[README]] (rafienglish poses/v1)

- Date: 2026-12-09. Made by the ui-designer agent (Claude Opus 5.5). Design phase only: nothing in any repo was touched, no `.pen` file, no git.
- No network, no image generator, no outside service, no account, nothing installed. Tools: node 26, headless Google Chrome (throwaway profiles in `work/`, deleted after), ffmpeg.

## 1. Files

| File | What it is |
|---|---|
| `test-01-show-phone.png` | **The test still**, 1080 x 1440 (3:4), blurred airport background. A copy of `test-01-show-phone-airport.png` |
| `test-01-show-phone-airport.png` | The same, kept under its background's name |
| `test-01-show-phone-dark.png` | The alternative on a plain warm-dark plate (the onboarding room's wall colours `#3A3024` to `#1E1912`) |
| `test-01-phone-size.png` | Onboarding page 1 on the iPhone XR at its real pixels (828 x 1792, @2x): the still in the 374 x 499 pt video slot at x 20, y 64, with the line, the Pause control, dots and Next, as in spec section 4 |
| `test-01-crop-hand.png` | 600 x 600 at actual pixels (no scaling) around the hand, the phone's lower half and the raised sleeve |
| `src/` | Editable, re-runnable source (section 4) |

## 2. Background: airport, not dark

I chose the **blurred airport** plate (`tex-bg-soft.png`), for three reasons:

- **Silhouettes.** On the dark plate his near-black hair and the black phone both sink into the background; the phone's outline then rests on one thin lit edge. On the airport plate both read at a glance, also at phone size.
- **Light.** The character art was generated in that airport light (teal ambient, warm key from the upper right). On the plain plate the warm rim and the teal bounce on the hoodie have no source, which makes him look cut out.
- **Matte fringe.** The source matte leaves a faint light edge on the hair tips (rafienglish design-system section 7). The mid-tone airport hides it; the dark plate shows it.

The cost: the airport is a public place, while Sayfie's story is a private room at home, and it is the busiest picture on a black onboarding page. A Sayfie room behind Rafie would need new background art, which this method cannot make (section 6).

## 3. Assets used (all copied into `src/`, originals only read)

| Copied to | Source (read only) | What it is |
|---|---|---|
| `src/puppet/character/` | `~/pa/projects/rafienglish/design-system/poses/v1/character/` | The 2.5D puppet (`rig.js`, `halfbody.js`, `rig-landmarks.js`, `tokens.css`) and its textures. `tex-bust-4x-v4.png` is byte-identical (SHA-256 checked) to the approved `design-system/assets/rafie-A-bust-4x-v4restline.png` (option A, no glasses, v4 rest line). `tex-body-3x.png`, `tex-arm{L,R}-3x.png`: the option A half body and sleeves the pose system uses. `tex-bg-soft.png`: the airport plate |
| `src/puppet/components/` | `.../poses/v1/components/` | `poser.js`, `camera.js`, `catalog.js`. **One addition** to the copy of `poser.js`: `window.handCornersAt` (5 lines, marked), which tells the page where the hand sprite sits so the thumb can be drawn over the phone. Nothing else changed |
| `src/puppet/assets/` | `.../poses/v1/assets/` (`hands/`, `sleeves/`, `manifest.{js,json}`) | Hand sprites and sleeves. Used: `hands/hand-grip-R.png` (his left hand, the mirror of the one painted hand, fingers curled) and the sleeves |
| `src/puppet/tools/solve_pose.py` | `.../poses/v1/tools/solve_pose.py` | Arm angle solver (python3, standard library only) |
| `src/tools/render.mjs` | `.../poses/v1/tools/render.mjs` | Headless Chrome frame renderer, unchanged |
| `src/mockup/` | `~/biz/sayfie/design/onboarding-video/mockup/` (`app.mjs`, `lib.mjs`, `character.mjs`, `style.css`, `assets/fonts`, `assets/symbols`) | The onboarding mockup's Record screen code, fonts and SF Symbol masks. **One change** in the copy of `app.mjs`: `record()` takes `o.previewHtml`, so the camera preview can show Rafie instead of the flat illustrated man |

Not used: anything with glasses, `fie-cutout.png`, `rafie-character-sheet-v4.png`, raw `rafie-animation-test/v2/*`, the old painted-smile busts, any code-drawn Rafie (design-system section 7).

## 4. How it is built, and how to rebuild it

```
zsh ~/biz/sayfie/design/onboarding-video/rafie-test/src/build.sh            # everything, about 40 s
CHOSEN=dark zsh ~/biz/sayfie/design/onboarding-video/rafie-test/src/build.sh # the same, with the dark plate as the chosen still
```

1. `src/screen.mjs` writes the Record screen in its **ready** state (script box under the camera with "This is my first video in English. I feel a little nervous, and that is okay.", the red record button, Size, Speed, Darkness, More) from the onboarding mockup code.
2. `src/stage.html?view=preview` renders Rafie at rest, head and shoulders, as the phone's camera preview (`src/build/preview-<bg>.png`).
3. `src/stage.html?bg=<bg>` renders the still on a 1080 x 1920 page; `build.sh` keeps the top 1080 x 1440.
   - **Camera** (`src/shot.js`): one held camera, figure scale 4.0 screen px per body px, his centre line at x 400.
   - **Face**: the approved v4 mouth, closed, in the deliberate friendly smile of talking-sample-v4 shot 1 ("Hi, I'm Rafie": smile 1.2, mouthSmile 0.65, brow 0.6), eyes to the lens, a small yaw and roll toward the phone.
   - **Pose**: his right arm at rest; his left arm (rig R) raised: `sh -0.11, el 3.10, fs 1.0, us 0.8, wr 0.55, hand grip, flip`. The upper arm is shortened (`us 0.8`) to suggest it comes toward the camera; the elbow is below the frame.
   - **Phone** (`src/phone.js`, `src/phone.css`): 245 x 488 px (XR shape, 1 : 1.993), placed from the wrist the poser reports (centre 90 px right of and 295 px above the wrist, turned 4 degrees). Near-black body with a lit edge on the right and top (the puppet's key light is upper right), a black aluminium side on his face's side, a faint glass sheen, the screen inside at the XR's 414 x 896 shape, and a 0.45 px softening so it sits with the soft painted art. No logo.
   - **Layers**, back to front: the puppet (WebGL), the phone's shadow (kept only where his hand is, cast down-left), the phone, then the **thumb**: the thumb of the same hand sprite, cut along the painted index-thumb crease and drawn again over the phone's left edge with its own small shadow on the glass.
4. `src/page.mjs` + Chrome at 2x render the XR page; ffmpeg cuts the hand crop.

To try another pose or phone place without editing files: `node src/tools/render.mjs src/stage.html work/try 15 --opt '{"phone":{"dx":90,"dy":-295},"pose":{...},"debug":true}'` (run from `rafie-test/`; `debug` outlines the sprite and the thumb polygon, `"ghost":0.4` makes the phone see-through).

## 5. Honest limits

### Resolution
- **Face:** the bust is a 263 x 406 px generated still. Here it is shown at about **2.5 screen px per source pixel** (less than the approved opening layout's 4.26x). Soft at 1080 wide, clean at phone size. Upscaling adds no detail.
- **Hoodie and sleeves:** the 300 x 904 px half body at **4x**. The raised forearm is the softest fabric in the picture.
- **Hand:** one painted hand (the back of his right hand, about 90 x 135 px in the counter scene), enlarged 1.5x into the sprite, here at about **2x** its painted pixels.
- **Phone:** drawn as vector shapes, so it is the only truly sharp thing; it is softened by 0.45 px to sit with the art.

### What is fake (the cut-out puppet at work)
- **The hand behind the phone is the back of a right hand,** mirrored for his left and turned at the wrist. A real left hand showing a screen has its palm on the phone's back; the palm side of his hand has never been drawn. Only the edges show (the side of the hand, the heel of the hand below the phone, the thumb), and those read as skin either way.
- **The thumb is a cut-out of the painted thumb** laid over the phone's edge, not a thumb drawn pressing on glass. Its straight-ish inner edge is the crease cut. It reads as a thumb at phone size; at 1:1 it is long and flat, more like a finger.
- **The fingers do not wrap the far edge.** His painted hand is narrower than the phone, so the fingers stay hidden behind it. Real fingers would curl around the right edge.
- **The raised forearm is the hanging sleeve turned upside down:** a rigid tube whose painted folds hang the wrong way. Its right edge is slightly bumpy at 1:1. The round elbow joint is kept out of frame on purpose.
- **The phone is about 1.35 times the width of his hand.** A real XR is a little narrower than an adult hand, but this character's hands are small next to his head, so I sized the phone to his head.
- **No light from the scene on the phone** beyond a generic edge light and sheen; no reflection of the airport. No screen glow on him (the screen faces away from him, so that part is correct).
- **The selfie in the phone is a convention, not physics.** With the screen facing us, the front camera faces us too, so the live preview would show the viewer. It shows Rafie, the usual "look at my app" demo picture.

### Legibility of the app
- **On the XR page the phone's screen is about 76 pt wide**, 0.18 of the real screen. That is half the size of the spec's in-hand shots (0.35 scale, 182 pt).
- **The teleprompter text comes out at about 5.7 pt.** A viewer sees a camera app with a script box and a red record button. They cannot comfortably read the words.

## 6. My assessment: can this method carry 5 to 6 more shots?

**Yes, for front-facing bust shots where the phone is a prop and the app detail is shown elsewhere; no, for the spec's over-the-shoulder and side shots.** Confidence: medium. The founder has to judge the hand at phone size; I would call it acceptable for a 1.5 to 2.5 s beat, not for a held close-up.

What looks integrated:
- the face, smile and eyes
- the phone's shape, edge light and shadow on the hand
- the Record screen at a glance
- the whole picture at phone size (`test-01-phone-size.png`)

What looks assembled (`test-01-crop-hand.png`):
- the long flat thumb
- the stiff raised sleeve with upside-down folds
- the phone being sharper and cleaner than everything around it

Shot by shot:

| Shot | Feasible? | How, and the catch |
|---|---|---|
| Show the phone (this test) | Yes | As here |
| Recording, full-screen Record UI with Rafie as the preview face, talking | **Yes, best fit** | The puppet already lip-syncs with the approved v4 mouth; the Record screen is the onboarding mockup. No hands needed. This is the strongest use of Rafie |
| Listening through the phone (Practise) | Partly | Front bust, the phone held as here, eyes to the phone (gaze), a small nod. The Listen screen with the saffron word would be about 76 pt wide on the page, too small to read: cut to a full-screen Listen beat for the detail. Phone at the ear: possible only as a dark slab half-hidden by the back of his hand (the back of the hand faces the camera there, which matches the art), with no head turn |
| Pressing Share | Risky | His right hand must cross his body to tap: the `point` sprite (index extended, back of the hand, which is correct for a finger on a screen facing us) on an arm turned across his chest. That crossing sleeve is the weakest part of the pose system. The Share button would be about 11 x 6 pt on the page, so the tap only reads if the shot also cuts to the Edit screen full size |
| Making beat 4 / Distance (arm straight, phone held out) | Only as a crop | The phone is the camera and his arm leaves the frame. A side view or an arm reaching toward the camera is impossible |
| Share map zoom-out | Yes | Scaling a finished frame is plain 2D |
| Over the shoulder (Practise 1, 3, 4; Share 1 to 3 in the current spec) | **No** | There is no back of his head or shoulder in the art |

What this method cannot make at all:
- an over-the-shoulder view or any back or profile view
- large head turns, a head tilted down to read a phone in his lap
- an open palm, a wave, a palm-side grip, fingers visibly wrapped around a phone, two hands typing
- an arm or a phone coming toward the camera (foreshortening)
- a close-up of hands on a phone (the one painted hand does not survive a closer camera)
- walking, standing up, full body
- a new room (for example his room at home), new clothes, new props that touch him in new ways

All of these need new art, which the founder's rule (no image generator) currently rules out.

## 7. Open questions

1. **Does the founder accept the hand** at phone size, knowing the 1:1 crop? This decides whether to make the other 5 to 6.
2. **Background:** the airport is the better picture, but it tells a "public place" story while Sayfie is about practising privately. Is that acceptable for onboarding? The only other option within the rules is a plain or gradient plate (`test-01-show-phone-dark.png`), which looks more cut out.
3. **The storyboard has to change** if Rafie replaces the flat man: every over-the-shoulder and side beat in spec section 3 must become a front bust shot plus a full-screen app beat. That is a UX call (ux-designer and Gilfoyle) before any more art.
4. **Phone size:** keep the phone larger than his hand (readable shape), or true to his hand (smaller, less of the app shows)?
5. Making stays full-screen Record with Rafie as the preview face (it already works). Should page 1's poster be that screen, or this "show the phone" still?

# Rafie test 02: the phone held up from below, pages 1 to 3

Round 2 (approved by the founder: front busts, the arm hidden by framing, app detail in full-screen beats, airport plate). The beats for every video are in [[storyboard-v2]].

## Files

- `test-02-show-phone.png`, `test-02-practise.png`, `test-02-share.png`: 1080 x 1440 stills for pages 1, 2 and 3 (Record, Listen, Edit with Share).
- `test-02-phone-size.png`, `test-02-practise-phone-size.png`, `test-02-share-phone-size.png`: each page on the XR at 2x (828 x 1792), with its own line, dots and button.
- `test-02-crop-hand.png`: 600 x 600 at actual pixels around the hand and phone of page 1.
- Sources: `src/stage2.html`, `src/shot2.js` (camera, faces, rest pose), `src/hold2.js` (phone, thumb, fingertips in test 02 only, shadows), `src/phone2.css` (the softened phone), `src/screen2.mjs`, `src/page2.mjs`, `src/build2.sh`. Test 01's files are unchanged and `src/build.sh` still rebuilds it.

## What changed from test 01

- **No raised arm:** the puppet is in its rest pose. The phone's foot runs just past the frame's bottom edge, so his wrist and sleeve are never drawn.
- **The hand is drawn, not cut out:** the thumb is a short, broad shaded shape (66 px wide, about 1.7 times as long as wide where it shows), curled over the right edge with a low-contrast nail. Three fingertips curl round the left edge. They use the hand sprites' own skin colours, sampled from `hand-point-R.png`, and each drops a contact shadow on the glass. The poses/v1 sprites have no thumb or fingertips that hold up at this size. Test 01's cut-out read long and flat, and a turned `grip` sprite under the phone read as a forearm stub (both tried in this round).
- **Softer phone:** blur 0.85 px instead of 0.45 px, a little less contrast, edge light and sheen about halved, and a fine grain on the glass. It now matches the face's sharpness.
- **Placement:** the phone's right edge stays about 66 pt clear of the video's edge on the XR, so the page's Pause control sits on the background. A soft, wide shadow from the phone falls down-left on his hoodie.
- **One more change to a copy:** `src/mockup/app.mjs` `edit()` takes `o.pic`, an image for the preview and filmstrip, so the Edit page shows Rafie's take. The original mockup is untouched.

## Rebuild

```
zsh ~/biz/sayfie/design/onboarding-video/rafie-test/src/build2.sh
```

This takes about 50 s. To try a placement, run `node src/tools/render.mjs "src/stage2.html?shot=show" work/try 15 --opt '{"phone":{"cx":760},"thumb":{"fromBottom":170},"fingers":{"at":[150,195,240]},"debug":true}'` from the `rafie-test/` folder.

## Honest limits

- **Hand:** the thumb and fingertips are clean, smooth shapes. Next to the painted face they read as "drawn", and the fingertips look a little like beans at 1:1. At page size they read as a hand holding a phone.
- **Practise gaze:** the rig's eye warp breaks the lids past about gazeY 0.8 (tried 1.0 to 1.8), so he looks down and to the side with the head pitched. It reads as looking at the phone, but not straight down.
- **Legibility:** the screen is about 90 pt wide on the XR page. The script is about 6.7 pt and the Listen text about 5 pt: you can tell what each screen is, but you cannot read the words.
- **Listen's pause:** the app's saffron pause button sits about 80 pt from the page's Pause control on page 2. They are not next to each other, but both show at once.

# Rafie test 03

The phone held by the thumb alone, and the phone moved clear of the page's Pause control (round 3, 2026-12-09). Made as HTML and canvas rendered with headless Chrome; Pencil was not used.

## Files

- `test-03-show-phone.png`, `test-03-practise.png`, `test-03-share.png`: 1080 x 1440 stills for pages 1, 2 and 3.
- `test-03-phone-size.png`, `test-03-practise-phone-size.png`, `test-03-share-phone-size.png`: each page on the XR at 2x (828 x 1792).
- `test-03-crop-hand.png`: 600 x 600 at actual pixels around the thumb and phone of page 1.
- Sources: `src/build3.sh`, and `src/hold2.js` with `?round=3`. Without it, `hold2.js` draws test 02 as before, so `src/build2.sh` still rebuilds test 02 unchanged.

## What changed from test 02

- **No fingertips on the left edge.** The other fingers are behind the phone. A soft contact shade sits along the phone's lower left edge instead; it is barely visible, which is enough, because the phone's foot runs past the frame's bottom edge and does not float.
- **Clear of the Pause control.** The phone's centre moved from frame x 742 to 662 and the thumb leans 14 degrees instead of 16. The phone and thumb now end at x 872; the Pause target starts at x 930, a gap of 20 pt on the XR (test 02 overlapped it by about 10 pt). The Pause itself did not move. `build3.sh` measures the gap from the rendered layers and fails below 12 pt.

## Rebuild

```
zsh ~/biz/sayfie/design/onboarding-video/rafie-test/src/build3.sh
```

## Honest limits

- **The thumb** is the same drawn shape as test 02: clean and a little smoother than the painted face. With the fingertips gone it reads better, but at 1:1 it is still visibly "drawn".
- **It covers part of the app:** on page 1 the end of the tool row ("More"), on page 2 the speed pill, on page 3 the Music tile. None of them is what the page is about.
