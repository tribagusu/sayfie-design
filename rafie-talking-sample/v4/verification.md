Checks of `talking-sample-v4.mp4`: exactly 10 s with the original audio. The resting lip line is about 4x flatter than v3, and its corners no longer hook up. The speech opening is as tall as v3 (1.01x). Closures, sync and the rest of the frame are unchanged.

# Verification: Rafie talking sample v4

Related: [[README]], v3 checks in `../v3/verification.md`

All numbers come from the encoded MP4s, `talking-sample-v4.mp4` and `../v3/talking-sample-v3.mp4`, measured with the same scripts.

- v4 SHA-256: `1ae16a7089a2014011b9ac229825c9f881146833d70a737ee43c6333dd43eda5`
- v3 is unchanged: `387df5c8...c300`, the same as before this work.

## 1. Duration and audio

| Check | Result |
|---|---|
| Container / video / audio | 10.000000 s / 300 frames at 30 fps / 10.000 s, AAC 48 kHz stereo |
| Original voice | Decoded PCM is byte-identical to v3 (SHA-256 `c00f876e...5ae4` for both). `work/voice.wav` and `src/lipsync.js` are byte-identical to v3. |
| Loudness / peak | -16.8 LUFS / -4.4 dBFS (same as v3) |
| Whisper on the v4 MP4 | "Okay, I made it. Sydney. Hi, I'm Rafi, from Bali. I study IT. And I have no idea where the bus is." This is identical to v3. |

I could not listen with ears. Audibility is shown by the loudness numbers and the transcription.

## 2. Resting mouth is flatter (`src/restline.py`, `checks/restline-v3-v4.txt`)

- **curve** = how far the middle of the lip line sits below the straight line between its ends, as % of its length.
- **hook** = how much the outer 15% at each end turns up, left / right.

| Frame | Moment | v3 curve | v4 curve | v3 hook L/R | v4 hook L/R |
|---|---|---|---|---|---|
| f006 | quiet start | 12.3% | **2.7%** | 21 / 28 deg | **3 / 4 deg** |
| f025 | quiet, looking around | 12.3% | **3.4%** | 21 / 28 | **4 / 5** |
| f084 | "Sydney!" pause (founder's frame) | 17.3% | **4.5%** | 17 / 25 | **4 / 6** |
| f090 | "Sydney!" pause | 16.9% | **4.5%** | 17 / 25 | **4 / 7** |
| f160 | pause after "Bali" | 17.1% | **5.0%** | 18 / 25 | **5 / 7** |
| f280 | close-up, quiet before last smile | 14.0% | **5.0%** | 20 / 25 | **6 / 7** |
| f210 | *chosen* proud smile after "I.T." | 14.5% | 8.7% | 13 / 27 | 5 / 11 |
| f299 | *chosen* final sheepish smile | 15.8% | 11.8% | 7 / 19 | 0 / 7 |

- **Founder's red stroke, mapped into the video frame:** slope -0.125. The v4 line at f084 has slope -0.132, so it is nearly the same direction.
- **Mouth drift:** at the "Sydney!" pause the middle of the line is 3 video px higher than in v3. At the quiet start it is 5 px higher. The corners come down; the mouth does not move away.

## 3. Speech opening kept (`src/opening.py`, `checks/opening-summary-v3-v4.json`)

These numbers are over the 210 frames where either version is open.

| Measure | v3 | v4 |
|---|---|---|
| Mean opening height | 58.0 px | **58.3 px (1.01x)** |
| 90th percentile / tallest | 112.5 / 149 px | **114.0 / 148 px** |
| Frames taller than 60 px | 92 | **92** |
| Openings over 80 px, mean ratio | | **1.00x** |
| Mean opening width | 268 px | 251 px (6% narrower, so not wider) |

- Shot 1: 0.99x. Shot 2: 1.02x.
- `jawPx` is 22.5 (v3: 22.0). With 22.0, v4 measured 0.98x, because v3's constant corner curl had stretched the opening about 2% taller.

## 4. Sync and closures (`src/verify.py`, `checks/sync-summary-v4.json`)

| Check | v3 | v4 |
|---|---|---|
| Mouth vs loudness correlation, 1 frame lead | 0.729 | 0.730 |
| Speech frames with an open mouth | 157 / 192 | 161 / 192 |
| Open in clear silence | 15 (f285-299, the planned end smile) | 16 (f284-299) |

- f284 is the first frame of the same planned grin ramp. It crosses the 500 px threshold by 39 px because the new line is slightly darker; it is not an opening.
- M of "made", M of "I'm", M of "from" and B of "bus" are shut in both versions (thin line only). Frame 117 shows a 3 px opening, which is the closed line.

## 5. Frames inspected

- **`v3-v4-mouth-comparison.png`:**
  - Resting frames show a single near-straight line with soft ends in v4.
  - The chosen smiles read as smiles without the hook.
  - Speaking frames are as tall as v3.
  - Phone-size row: the change is easy to see at 390 px wide.
- **`checks/v4-fullres-mouth-zoom.png`** (2x, from the MP4):
  - There is no double lip line, no leftover crescent, no patch edge and no hooked corner.
  - The left tip of the proud smile tapers very slightly down, about 1 px.
- **`checks/texture-cleanup-steps.png` and `-detail-x5.png`:**
  - The crescent, its highlight and the corner crease shading are fully removed.
  - At 5x contrast the fill is a touch smoother than the painting. At normal contrast it is invisible.
- **`checks/v4-mouth-f000-160-every2.png` and `-f162-299-every2.png`:** there are no jumps or drift between frames. The smiles ease in and out.
- **`checks/v3-v4-diffmap.png`** (max difference per pixel over each shot):
  - Real changes are only around the mouth, from the nostrils down to the chin.
  - The faint outlines on hair, eyes, captions and hoodie are re-encoding noise. They are at most 33 levels, mean under 2, with nothing above 30 above the nostrils.

## 6. Not verified, and judgement calls

- Playback on a real phone or social app. The file decodes cleanly in ffmpeg (faststart, avc1).
- **Where the smiles go is a judgement call.** I chose three: "Hi, I'm Rafie", after "I.T.", and the final smile. They are easy to move with the `mouthSmile` keys.
- **How far the right corner should drop is a judgement call.**
  - I followed the founder's stroke direction, but kept the middle of the mouth where v3 had it.
  - The stroke itself sits about 16-18 video px higher than v4's line ends at f084 (about 4 source px). Matching it exactly would move the whole mouth closer to the nose.
