Checks of the delivered `talking-sample-v2.mp4`: exactly 10 s, audio present and identical to v1, a bigger mouth opening, upper teeth shown much more often, the same lip-sync timing, and the mouth closed in every pause except the planned final smile. The jaw and neck edge are no worse than v1.

# Verification: Rafie talking sample v2

Related: [[README]], v1 checks in `../verification.md`

All numbers were measured from the encoded MP4 files: `talking-sample-v2.mp4` and, for comparison, v1's `../talking-sample.mp4`. They were measured with the same script, `src/verify.py`.

- v2 SHA-256: `1625262a0f6468fd05379077554336ca645eb90d49e82d7b9be35ed2429c0dad` (3.8 MB)
- v1 is unchanged (SHA-256 `97ad34e7...b18d`, the same as its own verification.md).

## 1. Duration and audio

| Check | Result |
|---|---|
| Container / video / audio duration | 10.000000 s / 300 frames at 30 fps / 10.000 s |
| Streams | H.264 1080x1920; AAC 48 kHz stereo, about 162 kb/s |
| Same voice as v1 | Decoded audio PCM is byte-identical to v1 (SHA-256 `c00f876e...5ae4` for both) |
| Loudness / peak | -16.8 LUFS / -4.4 dBFS |
| Silences (-40 dB, at least 0.25 s) | 0-0.36, 1.71-2.11, 2.60-3.17, 5.24-5.69, 6.74-7.24 and 9.18-10.0 s, the same as v1 |
| Whisper on the v2 MP4 | "Okay, I made it. Sydney. Hi, I'm Rafi, from Bali. I study IT. And I have no idea where the bus is." All 22 words; "Rafi" is the same sound as "Rafie". |

I could not listen with ears. Audibility is shown by the loudness numbers and the transcription.

## 2. v1 vs v2, measured with the same script

| Measure | v1 | v2 |
|---|---|---|
| Open-mouth area, mean over open frames (dark mouth pixels) | 3626 px | **5344 px (1.47x)** |
| Open-mouth area, 90th percentile / max | 5972 / 8731 px | 8957 / 11922 px |
| Frames with visible upper teeth (more than 150 bright pixels in a box under the nose) | 132 | **164** |
| Teeth pixels, mean over open frames / max | 919 / 2207 | **1996 / 3595 (about 2.2x)** |
| Different mouth-area levels (300 px bins) | 27 | **39** (more varied shapes) |
| Correlation of mouth area with loudness, mouth 1 frame early | 0.752 | 0.751 (best lag still +1 frame) |
| Speech frames with an open mouth | 154 of 192 | 158 of 192 |
| Open mouth in clear silence | 0 of 61 | **15 of 61**: frames 285-299 only |

- Frames 285-299 are the planned final sheepish smile, with the lips slightly parted to show the upper teeth. Every other pause closes, as in v1.
- Data files: `checks/sync-summary-v1.json`, `checks/sync-summary-v2.json`, `checks/sync-v1.csv`, `checks/sync-v2.csv` and `checks/sync-plot.png`.

## 3. Consecutive frames inspected

- **`checks/v2-mouth-f000-070-consecutive.png`** ("Okay. I made it. Sydney!"):
  - "Okay" is rounder and narrower.
  - "I" is wide with teeth.
  - The lips close on the M of "made" (f36-37).
  - The mouth is closed in the pauses (f20-29, f52-61).
  - "Sydney" is a wider, flatter shape with teeth.
  - The closed smile deepens over the shot.
- **`checks/v2-mouth-f090-131-consecutive.png`** ("Hi, I'm Rafie"):
  - It opens wide with an upper-teeth arch on "Hi" (f96-100).
  - The lips close on the M of "I'm" (f116-118).
  - It reopens on "Ra-".
  - Thin openings show shaded teeth only in the middle.
- **`checks/v2-mouth-f210-299-consecutive.png`** ("And I have no idea where the bus is." plus the end smile):
  - The shapes change word to word: "no" is round and dark, and "where" is flatter and wider.
  - The lips close on the B of "bus" (f257-259).
  - The mouth is closed from f274.
  - The lips part softly from about f285 into the teeth smile.
- **`checks/v2-face-every15.png`** (whole face): the smile size varies through the take. It is calmer at the start, bigger on "Sydney"/"Hi"/"Rafie"/"I.T." and the end, and eased down on the worried "no idea". So it is not a permanent grin. Cheek lift and the lower-lid squint follow the smile.
- **`before-after-mouth.png`:** v1 and v2 at the same 6 frames.

## 4. Teeth, clipping, halos, jaw and neck

- **Teeth stay inside the mouth.** They are drawn only inside the painted opening, under the upper lip.
  - Full-resolution crops at f98, f227, f260 and f296 show no teeth outside the lips.
  - They show no bright full-length stripe in thin openings. That stripe was seen in an early v2 draft and fixed by shading teeth in narrow gaps.
- **Halo and edges:**
  - The matte and edge shader code is unchanged from v1.
  - A 2x crop of the jaw/neck edge at the biggest close-up opening (f227) shows the same faint warm rim as v1. It is not stronger or wider.
  - `checks/v1-v2-diffmap.png` (maximum per-pixel difference over each shot) shows the changes are concentrated in the mouth, the eyes (smile squint and lids), the nose wings and the chin/jaw line.
  - The faint outline differences elsewhere come from the small head nod that follows the jaw. It is the same rule as v1, but the mouth values are larger.
- **Chin and neck:** the chin moves down with the jaw. There is no tearing or visible neck stretch at the biggest openings, and the neck and collar stay put.
- **Clipping:** the camera and framing are unchanged. No inset edges show, and the captions stay in frame.

## 5. Issues found and fixed during the work

1. **First pass:** the rim shadow covered the top of the teeth, so they still looked like a thin line. Fixed with a thinner, lighter upper rim.
2. **Small openings:** they showed a bright white crescent along the whole mouth (the "pasted teeth bar" look). Fixed: in narrow gaps the teeth are shaded and only show in the middle.
3. **Stronger smile test (`smilePx` 6.2):** it hooked the mouth corners up sharply. I used 5.4 with a broader cheek pull instead.

## 6. Not verified

- **Playback on a phone or social app.** It decodes cleanly in ffmpeg (faststart, avc1).
- **Subjective appeal.** Whether the bigger mouth and smile feel natural is for the founder and the parent agent to judge.
