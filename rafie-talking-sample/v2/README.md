Version 2 of the 10-second Rafie talking test, changed after founder feedback: a bigger, less stiff mouth, upper teeth when he smiles, and a bigger smile with cheek lift and softly smiling eyes. Voice, line, shots, clothes and setting are the same as v1.

# Rafie talking sample v2 (exploratory, private)

Related: [[brief]], [[verification]], the v1 notes in `../README.md`, [[brand]], [[product]]

- Date: 2026-11-13. Made by Claude Opus 5.5 (claude-opus-5-5), high effort, chosen by the caller.
- Status: private exploratory test. Not approved, not published.
- Deliverables:
  - `talking-sample-v2.mp4`: 1080x1920, 30 fps, 300 frames, exactly 10.000 s, H.264 + AAC stereo 48 kHz.
  - `before-after-mouth.png`: the same 6 frames from v1 (top) and v2 (bottom).
- Method is the same as v1: a **2.5D image puppet**. The option A painting is bent by a mesh and a shader. It is not a 3D rig and not generated video.

## What changed (founder feedback, point by point)

| Feedback | What v2 does |
|---|---|
| Open the mouth a bit bigger | The jaw opens 30% further (13.6 instead of 10.5 source px at a full "ah"). Mid shapes ("ee", "t/d/n", "k/g") open a little more. Measured from the MP4, the open mouth area is about 1.5x v1 on average. |
| Show upper teeth when smiling | The upper lip lifts more when he smiles, so the upper teeth come into view. The teeth are now an arch tucked under the lip, not a thin white line. They have a soft bump per tooth, a shadow from the lip, and get darker toward the corners. |
| Smile more | The smile curves have higher peaks: on "I made it", "Sydney!", "Hi, I'm Rafie", "I.T." and the end. The smile warp is stronger and broader, so it lifts the cheeks around the mouth, not just the corner tips. |
| Cheek lift and eyes | New cheek-apple lift with a little warm light. The lower lids rise earlier and more (smile squint). In a big smile the upper lids come down slightly. |
| Softer smile changes | "o"/"w" sounds now relax the smile only partly (45% instead of 75%), averaged over 120 ms, so the smile no longer twitches on every rounded sound. The smile keys are spread over at least 0.3 s. |
| More varied mouth shapes | The upper and lower lips now have separate shapes. The lower lip is a rounder U on "ah"/"oh" and flatter and wider on "ee". "oh" and "sh" are rounder, and "ee" spreads wider. |
| Close in pauses and on M/B/P | Same rules as v1: the mouth is forced shut on M, B, P and in pauses. The **one deliberate exception** is the final silent smile (9.5 to 10 s). There his lips part slightly to show the upper teeth (new `grin` track in `src/timeline.js`). |
| Avoid gaping mouth, permanent grin, teeth bars, rubbery chin | The smile still dips for the worried "no idea". In thin openings the teeth are shaded and stay in the middle, so no bright stripe runs along the crescent. The chin travels 85% of the lower lip, and the neck fade starts slightly higher. |

**Unchanged:** the voice audio (decoded audio is byte-identical to v1), word timings, captions, head, eye and brow acting, camera, shots, cut, background, clothes, and the matte/edge shader.

## How to rebuild and edit

- `./build.sh` rebuilds everything in about 1 minute. It writes `talking-sample-v2.mp4`.
  - By default it reuses v1's voice and Whisper timings, which are copied into `work/`.
  - `FULL=1 ./build.sh` regenerates the voice and timings with the v1 settings.
- What to edit:
  - **Mouth and face look:** the `RIG` constants at the top of `src/rig.js`: `jawPx`, `smilePx`, `cheekPx`, `squintPx`, `smileLid`. The shader parts changed in v2 are marked `v2:`.
  - **Mouth-shape table:** `VIS` in `src/lipsync.py`.
  - **Smile and end-smile acting:** `smile` and `grin` in `src/timeline.js`. The v1 values are kept there in comments.
- Live preview: open `src/index.html` in Chrome started with `--allow-file-access-from-files`. Add `?t=9.9` to the address to see one moment.
- Checks:
  - `src/verify.py <mp4> <tag>` measures an MP4.
  - `src/diffmap.py` shows where v2 differs from v1.
  - `src/pairs.sh` makes side-by-side crops.
  - `src/before-after.html` lays out the comparison image.

## Limitations (honest)

- **Still a 2.5D puppet of one painting.**
  - The head can only turn about 10 degrees.
  - There are no hands.
  - Both shots use the same face image.
- **Teeth and lips are painted by a shader**, not modelled.
  - From the side there is no real depth inside the mouth.
  - Only upper teeth are shown; there are no lower teeth or gums.
  - F/V and TH still have no real lip or tongue detail.
- **The drawn smile is built in.** The source art has a smile line, so even the worried "no idea" moment keeps a mild smile.
- **The end smile shows only a modest strip of teeth.** I kept it small so it does not turn into a grin or a white bar.
- **Thin openings can still show a little teeth while talking.** "where" and the end of "is" show a narrow shaded band. It is much less of a stripe than in v1, but not zero.
- **Small side effects of the bigger smile:**
  - The nose wings lift slightly with the smile.
  - The cheeks get a light warm tint, which can read as a slight blush.
- **Known flaws carried over from v1:**
  - A faint warm rim along the jaw and neck in the close-up. It is the same as v1, not worse.
  - A soft close-up, because the source face is only 263 px wide.
  - A placeholder British synthetic voice.
- **Rough edge in the checks:** the mouth-area measure counts dark pixels, so it slightly under-counts large openings, where more of the area is teeth and tongue.

## Files

| Path | What it is |
|---|---|
| `talking-sample-v2.mp4` | The v2 sample |
| `before-after-mouth.png` | v1 vs v2 at 6 matching frames (talking and smiling) |
| `verification.md` | Measured checks |
| `build.sh`, `src/` | Editable source (copied from v1, then changed) |
| `assets/`, `work/` | Textures, plus v1's voice and word timings (copied) |
| `checks/` | Contact sheets, sync plot, v1 vs v2 numbers and difference map |

- Only local tools were used: Node, headless Chrome, ffmpeg, mlx_whisper, and Python with numpy and scipy.
- Nothing was installed, bought, logged in to or published.
- The v1 files in the parent folder were only read; its MP4 hash is unchanged.
