Version 3 of the 10-second Rafie talking test: the mouth now opens clearly TALLER when he speaks (about 1.55x v2's height, measured from the videos), with dark mouth cavity and tongue showing. Voice, line, shots, captions, clothes, setting and smile acting are the same as v2.

# Rafie talking sample v3 (exploratory, private)

Related: [[brief]], [[verification]], the v2 notes in `../v2/README.md`, [[brand]], [[product]]

- Date: 2026-11-13. Made by Claude Opus 5.5 (claude-opus-5-5), high effort, chosen by the caller.
- Status: private exploratory test. Not approved, not published.
- Deliverables:
  - `talking-sample-v3.mp4`: 1080x1920, 30 fps, 300 frames, exactly 10.000 s, H.264 + AAC stereo 48 kHz.
  - `v2-v3-mouth-comparison.png`: the same 8 frames from the v2 and v3 MP4s, each labelled with its measured opening height, plus a phone-size row (full frame shown 390 px wide).
- Method is the same as v1 and v2: a **2.5D image puppet**. The option A painting is bent by a mesh and a shader. It is not a 3D rig and not generated video.

## What changed (founder feedback: "open the mouth BIGGER when speaking")

| Feedback point | What v3 does |
|---|---|
| Clearly bigger vertical opening | The jaw drop at a full "ah" is 22 source px (v2: 13.6, v1: 10.5). The upper lip also lifts up to 7 px. Measured from the MP4s, the opening is on average **1.54x as tall as v2** (p90 1.57x, tallest 149 vs 89 px). |
| Not a wider smile | The mouth corners come in slightly as the jaw drops. The opening is 3% **narrower** than v2 on average, and the height-to-width ratio went from 0.14 to 0.22. The smile acting (`src/timeline.js`) is unchanged. |
| Voiced vowels and stressed syllables | Vowels open further and consonants (T/D/N, K/G, F/V, SH) close down more. Stressed syllables (RA-fie, BA-li, SYD-ney, i-DE-a) open more than unstressed ones (the, from, -ie). The opening is smoothed less (22 instead of 35 ms), so each syllable has a visible open-close beat. |
| Not gaping throughout | Loud vowels have a soft limit above a full "ah". Mid shapes stay mid. Between syllables the mouth drops back. The contact sheets show the open/close rhythm. |
| Lip closure and pauses | Same rules as v2: shut on M/B/P and in every pause. The only exception is v2's planned final silent smile with parted lips (9.5 to 10 s). |
| Plausible mouth interior | Teeth are still a strip under the upper lip, at most 4.8 source px. In a tall opening that is about a fifth of the height, so the dark cavity and the tongue read. The tongue is a bit stronger on open vowels. |
| Face, jaw and neck integrity | The upper lip now **pushes** the skin above it upward, instead of painting over it, and eases out under the nose. The lower lip rides exactly on the jaw. The chin move is spread over the whole lip-to-chin span, so the skin under the corners stretches gently and does not fold. The chin tucks over the throat shadow, and it is kept off the hoodie collar. |

**Unchanged from v2:** the voice audio (decoded PCM byte-identical), word timings, captions, head, eye and brow acting, smile and grin keys, camera, shots, cut, background, clothes, and the matte/edge shader.

## How to rebuild and edit

- `./build.sh` rebuilds everything in about 1 minute and writes `talking-sample-v3.mp4`.
  - By default it reuses the v1/v2 voice and Whisper timings (same bytes, copied into `work/`).
  - `FULL=1 ./build.sh` regenerates the voice and the timings.
- What to edit:
  - **How big the mouth opens:** the `RIG` constants at the top of `src/rig.js`:
    - `jawPx`: lower-lip drop at a full "ah".
    - `upLiftMax`: cap for the upper-lip rise.
    - `openPull`: how much the corners come in.
    - The shader parts changed in v3 are marked `v3:`.
  - **Mouth shape per sound and stress:** `VIS` and `STRESS` in `src/lipsync.py`. The v2 values are in the comments.
- Live preview: open `src/index.html` in Chrome started with `--allow-file-access-from-files`. Add `?t=4.03` to the address to see one moment.
- Checks:
  - `src/opening.py <v2.mp4> <v3.mp4>`: measures opening height and width in both MP4s with the same code.
  - `src/verify.py <mp4> <tag>`: measures sync, closures and teeth.
  - `src/diffmap.py`: shows where v3 differs from v2.
  - `src/cmp.sh`: rebuilds the comparison image (layout in `src/before-after.html`).
  - `src/contact.mjs`: makes contact sheets of rendered frames.

## Limitations (honest)

- **It works, but this is close to what this puppet can do.**
  - The opening is a painted shape cut into one flat painting, with corners pinned to the painted smile line.
  - Openings much bigger than this start to look like a cut-out hole with an elongated chin, not a jaw.
  - If the founder wants still more, or real lip shapes (an O pout, lips over teeth on F/V, lower teeth, a visible tongue tip on L/TH), the next step is a different method: a sculpted 3D head, or redrawn mouth shapes for each sound. More tuning of this shader will not get there.
- **Rounded sounds ("oh", "no", "okay") look D-shaped.** The opening has fairly straight sides. A short end of the painted smile line still shows past the narrowed corner, which reads like a dimple.
- **The upper lip is a skin edge, not a modelled lip.** It is fine at phone size but simple up close.
- **No lower teeth or gums**, same as v2.
- **The chin gets longer at the biggest openings.** That is how the jaw drop is shown, and it can look slightly long-faced in a still frame. In motion it reads as speech.
- **Thin openings still show a shaded teeth band**, as in v2, for example at the end of "it" and "is".
- **Known flaws carried over from v1 and v2:**
  - A faint warm rim along the jaw in the close-up.
  - A soft close-up, because the source face is 263 px wide.
  - A placeholder synthetic voice.
  - The built-in smile line.

## Files

| Path | What it is |
|---|---|
| `talking-sample-v3.mp4` | The v3 sample |
| `v2-v3-mouth-comparison.png` | v2 vs v3 at 8 matched frames, with measured heights, plus a phone-size row |
| `verification.md` | Measured checks |
| `build.sh`, `src/` | Editable source (copied from v2, then changed) |
| `assets/`, `work/` | Textures, the voice and word timings (copied from v2), and the comparison crops |
| `checks/` | Consecutive-frame sheets, a full-resolution crop of the largest openings, the sync plot, v2 vs v3 numbers and the difference map |

- Only local tools were used: Node, headless Chrome, ffmpeg, mlx_whisper, and Python with numpy and scipy.
- Nothing was installed, bought, logged in to or published.
- The v2 folder was only read. Its MP4 hash is unchanged.
