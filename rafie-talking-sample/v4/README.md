Version 4 of the 10-second Rafie talking test: the resting mouth is now an almost straight lip line with a slight soft curve, instead of v3's painted smile with hooked corners. The bigger v3 speech opening, the voice, timing, shots, captions and outfit are unchanged.

# Rafie talking sample v4 (exploratory, private)

Related: [[brief]], [[verification]], the v3 notes in `../v3/README.md`, [[brand]], [[product]]

- Date: 2026-11-13. Made by Claude Opus 5.5 (claude-opus-5-5), high effort, chosen by the caller.
- Status: private exploratory test. Not approved, not published.
- Deliverables:
  - `talking-sample-v4.mp4`: 1080x1920, 30 fps, 300 frames, exactly 10.000 s, H.264 + AAC stereo 48 kHz. The audio is the original voice (decoded PCM is byte-identical to v3).
  - `v3-v4-mouth-comparison.png`: the same frames from the v3 and v4 MP4s, in three sections:
    1. Resting mouth, including the founder's "Sydney!" pause (frame 84) and quiet rests.
    2. The chosen smiles and a lip closure.
    3. Speaking frames, which show the opening is kept.
    - It ends with a phone-size row.
- Method is the same 2.5D image puppet as v1 to v3, with a local repair of the face painting. It is not 3D and not generated video.

## What changed (founder feedback: "the default closed mouth is too curved")

| Feedback point | What v4 does |
|---|---|
| Resting lips almost straight, slight soft curve | The painted crescent is **removed from the face texture** and a new, flatter line is painted in its place (`src/mouthline.py`). At rest, the middle now sits 3-5% of the mouth width below a straight line between the corners. In v3 it was 12-17%. |
| No hooked or upturned corners (especially viewer's right) | The new line ends in soft tapers. At rest the corner ends turn up 3-7 degrees (v3: 17-28 degrees, right corner worst). The right corner sits about 5 source px lower than v3's hook tip, close to the founder's red stroke. |
| No permanent painted smile, keep warmth in eyes and cheeks | The mouth-corner curl now has its own track, `mouthSmile` in `src/timeline.js`. The eyes (smiling lids), cheek lift and cheek warmth still follow v3's `smile` track, unchanged. |
| Deliberate smiles at chosen moments | There are three smiles: <ul><li>a friendly one on "Hi, I'm Rafie"</li><li>a proud closed smile in the pause after "I.T." (7.0 s)</li><li>v2's sheepish final smile with upper teeth (9.3-10 s)</li></ul>Everywhere else the lips rest almost straight. |
| Keep v3's bigger vertical opening | Measured from the MP4s, the mean opening height is **1.01x v3**. On the big openings (over 80 px) it is 1.00x, and the tallest is 148 px (v3: 149). The opening is 6% **narrower** than v3, so it is not a sideways stretch. |
| No mouth drift | The broad lift that raises the whole mouth with the cheeks stays on the `smile` track, as in v3. Only the corners come down. At the "Sydney!" pause, the middle of the line is 3 video px *higher* than in v3, not lower. |

**Unchanged from v3:**
- The voice, word timings and lip-sync track (`src/lipsync.js` is byte-identical).
- The captions, head, eye and brow acting, the `smile` and `grin` keys, camera, shots, cut, background and clothes.
- The original face texture `assets/tex-bust-4x.png` (v4 writes a new file next to it).

## How the cleanup works (`src/mouthline.py`)

1. It traces the painted line in the 4x face texture, sub-pixel, per column.
2. It removes the line and everything that belongs to it:
   - the shading above it (underside of the upper lip) and the highlight below it (lower lip edge)
   - the soft dimple/crease shading just past both hooked ends
   
   The removal is a harmonic (smooth membrane) fill from the surrounding skin, plus fine grain matched to the painting.
3. It measures the original line's cross-section as a per-channel darkening/lightening profile.
4. It paints a new line with exactly that profile along the flatter curve, with tapered ends and a tiny soft corner shadow.
5. It moves the shader's mouth curve and corner points to the new line. The speech opening, jaw, lip closure and upper-lip push all follow the new line, so there is only one lip line.

`checks/texture-cleanup-steps.png` shows the original, the cleaned skin and the v4 texture. `checks/texture-cleanup-detail-x5.png` shows the same at 5x contrast, which makes patch edges visible.

## How to rebuild and edit

- `./build.sh` rebuilds everything in about 1 minute and writes `talking-sample-v4.mp4`. The texture step is deterministic (fixed grain seed).
- What to edit:
  - **Resting line shape:** `MOUTH` at the top of `src/mouthline.py`:
    - `yL` / `yR`: corner heights
    - `sag`: the slight curve, in source px
  - **When and how much the mouth smiles:** the `mouthSmile` keys in `src/timeline.js`. The values are in the same units as `smile`. 1.4 is v3's full smile.
  - **Eye and cheek warmth:** the `smile` keys (unchanged from v3).
  - **Opening size:** `jawPx` in `src/rig.js`. It is 22.5 here (v3: 22.0), +2% so the on-screen height matches v3. The reason: v3's constant corner curl stretched the opening slightly.
- Checks (all read the encoded MP4s):
  - `src/restline.py <v3.mp4> <v4.mp4> v3 v4`: curve and hook of the resting line
  - `src/opening.py ... v3 v4`: opening height and width
  - `src/verify.py talking-sample-v4.mp4 v4`: sync and closures
  - `src/diffmap.py`: where v4 differs from v3
  - `src/cmp.sh`: rebuilds the comparison image

## Limitations (honest)

- **This is a repair of one flat painting, not a re-sculpted mouth.**
  - The lower-lip volume shading under the line is the original painting. It has a soft U-shaped shadow under the middle, which reads as the lower lip and chin.
  - The line itself is synthesized from the original line's own profile. Up close it is a little softer than the original crisp stroke.
- **The shapes are still not symmetric.** The head is tilted, so the line rises toward the viewer's right.
  - In the deliberate smiles the right corner lifts more than the left (up to about 11 degrees at "I.T.").
  - In those smiles the far left tip tapers very slightly downward (about 1 video px). It is not visible at phone size.
- **The patched skin is invisible at normal contrast.** At 5x contrast you can see the filled zone is a touch smoother than the painting. A faint broad cheek shading remains above-right of the right corner, because it is part of the cheek form.
- **Speech shapes are the same as v3,** with the same limits: D-shaped rounded vowels, no lower teeth, and a longer chin at the biggest openings. In v4 the top edge of the opening is flatter, which follows the new line.
- **Known flaws carried over:** placeholder synthetic voice, soft close-up (the source face is 263 px wide), and a faint warm rim on the jaw.

## Files

| Path | What it is |
|---|---|
| `talking-sample-v4.mp4` | The v4 sample |
| `v3-v4-mouth-comparison.png` | v3 vs v4 at matched frames: rest (incl. "Sydney!"), chosen smiles, closure, speech, phone size |
| `verification.md` | Measured checks |
| `build.sh`, `src/` | Editable source (copied from v3). New: `src/mouthline.py`, `src/restline.py`. Changed: `rig.js`, `timeline.js`, `cmp.sh`, `before-after.html`, `opening.py`, `diffmap.py` |
| `assets/tex-bust-4x-v4.png` | The repaired face texture (the original `tex-bust-4x.png` is kept, unchanged) |
| `checks/` | Resting-line and opening numbers, sync summary, texture-cleanup views, full-res mouth zoom, every-2nd-frame mouth sheets, v3-v4 difference map |
| `work/` | Voice and timings (copied from v3), comparison crops, Whisper output |

- Only local tools were used: Node, headless Chrome, ffmpeg, mlx_whisper, and Python with numpy and scipy.
- The founder's annotated screenshot was only read for measurement. Its red stroke and download icon are not in any output.
- Nothing was installed, bought, logged in to or published. The v3 folder was only read; its MP4 hash is unchanged.
