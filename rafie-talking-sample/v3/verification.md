Checks of `talking-sample-v3.mp4`: exactly 10 s, with the same audio as v2. The mouth opening is measured about 1.55x taller than v2, and slightly narrower. Lip-sync timing is kept, the lips still close on M/B/P and in pauses, and the jaw, neck and collar hold up at the largest openings.

# Verification: Rafie talking sample v3

Related: [[README]], v2 checks in `../v2/verification.md`

All numbers come from the encoded MP4 files: `talking-sample-v3.mp4` and v2's `../v2/talking-sample-v2.mp4`. Both were measured with the same scripts.

- v3 SHA-256: `387df5c86295f3cb5450005c8a70d8fa34ade81985c45efbc5a6d7f023c4c300`
- v2 is unchanged: SHA-256 `8066d886...3eef`, the same before and after this work.

## 1. Duration and audio

| Check | Result |
|---|---|
| Container / video / audio | 10.000000 s / 300 frames at 30 fps / 10.000 s, AAC 48 kHz stereo |
| Same voice as v2 | Decoded PCM is byte-identical to v2 (SHA-256 `c00f876e...5ae4` for both) |
| Loudness / peak | -16.8 LUFS / -4.4 dBFS |
| Silences (-40 dB, at least 0.25 s) | 0-0.36, 1.71-2.11, 2.60-3.17, 5.24-5.69, 6.74-7.24 and 9.18-10.0 s, the same as v2 |
| Whisper on the v3 MP4 | "Okay, I made it. Sydney. Hi, I'm Rafi, from Bali. I study IT. And I have no idea where the bus is." This is identical to v2's transcript. |

I could not listen with ears. Audibility is shown by the loudness numbers and the transcription.

## 2. Is the opening really bigger? (`src/opening.py`, `checks/opening-summary.json`)

The measure is the tallest column of mouth-interior pixels (cavity, tongue, teeth), in 1080x1920 video pixels. It is taken over the 209 frames where either version is open.

| Measure | v2 | v3 |
|---|---|---|
| Mean opening height | 37.9 px | **58.2 px (1.54x)** |
| 90th percentile / tallest | 72 / 89 px | **113 / 149 px** (1.57x / 1.67x) |
| Frames taller than 60 px | 40 | **92** |
| Mean opening width | 275 px | 268 px (3% narrower, so not a sideways stretch) |
| Height-to-width ratio | 0.14 | **0.22** |
| Tallest opening on a 390 pt wide phone | 32 pt | **54 pt** |

- At the 8 matched frames in `v2-v3-mouth-comparison.png`, v3 is 1.52x to 1.81x taller than v2.
- At the M of "I'm" both measure 4 px, which is the closed lip line.
- An older, different measure (`src/verify.py`, dark-pixel area) agrees: mean open area 5344 px in v2 and 8008 px in v3 (1.50x).

## 3. Sync, closures, pauses (`src/verify.py`, `checks/sync-summary-v3.json`, `checks/sync-plot.png`)

| Check | v2 | v3 |
|---|---|---|
| Mouth area vs loudness correlation, mouth 1 frame early | 0.751 | 0.729 (best lag still +1 frame) |
| Speech frames with an open mouth | 158 of 192 | 157 of 192 |
| Open mouth in clear silence | 15 of 61 (f285-299, the planned end smile) | 15 of 61 (the same frames) |
| Distinct mouth-area levels | 39 | 51 |

- The correlation dips slightly because the mouth now closes down more between syllables within loud speech. This is intended. The sync plot shows the opening following each word and dropping on M/B/P.
- **Closures checked frame by frame:**
  - M of "made" (f36-37), M of "I'm" (f116-118), M of "from" (f142-144) and B of "bus" (f257-259) are shut.
  - Every pause is shut (for example f20-29, f52-61, f73-92, f155-160, f205-213 and f274-284).

## 4. Frames inspected

- **`checks/v3-mouth-f000-160-consecutive.png` and `checks/v3-mouth-f162-299-consecutive.png`** (every frame):
  - Big openings come on "I", "Hi", "I'm", "Ra-", "Ba-", "I.T.", "And", "have", "no", "i-DE-a" and "bus".
  - Consonants drop back between them, for example "And" to "I" (f219), "have" (f230), "idea" to "where" (f244) and "where the" (f252-253).
  - "made it", "Sydney" and "where" stay at mid openings, as unstressed or spread sounds should.
- **`checks/v3-largest-openings-fullres-f121-f227.png`** (full resolution):
  - The cavity is dark, the tongue reads, and the teeth are a strip under the upper lip.
  - The chin moves down cleanly, with no tearing or fold. The neck and hoodie stay in place.
- **`v2-v3-mouth-comparison.png`, phone-size row:** the difference is easy to see at 390 px wide.
- **`checks/v2-v3-diffmap.png`** (maximum per-pixel change over each shot):
  - The changes are in the mouth and the chin line.
  - Faint 1 px outlines on the hair, ears and hood come from the existing jaw-coupled head nod. They are the same kind seen in v1 vs v2.

## 5. Issues found and fixed during the work

1. **Boxy openings with vertical side walls at large heights.** Fixed: the lower lip now tapers into the corners as the opening grows.
2. **The upper lip edge covered skin instead of moving it.** Fixed: the skin between the nose and the lip is pushed up with the lip.
3. **Risk of skin folding under the mouth corners** (the corners stay up while the chin goes down). Fixed: the stretch is spread over the whole lip-to-chin span.
4. **A first draft let the bigger chin move drag the hoodie collar edges by a few px.** Fixed: the chin move narrows under the chin, and the long neck fade is used only at the throat centre. Collar differences against v2 are back to the faint nod outlines.
5. **The first pass of the bigger jaw read as "open the whole time" in shot 2.** Fixed: consonants close down more, stressed and unstressed syllables are weighted, and the open track is smoothed less.

## 6. Not verified, and judgement calls

- **Playback on a real phone or social app.** The file decodes cleanly in ffmpeg (faststart, avc1).
- **Whether this is now "big enough" is the founder's call.**
  - I believe the change is unmistakable: about 1.55x v2 in height. Measured the same way, v1's mean opening was 23.5 px, so v3 (58.2 px) is about 2.5x v1.
  - I stopped here on purpose. Going further with this flat painted-mouth puppet starts to look like a hole cut in the face with a stretched chin.
  - See the limitations in [[README]].
