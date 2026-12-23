Checks of the finished `talking-sample.mp4`: it is exactly 10 s, has clearly audible speech, and its mouth opens and closes with the audio (measured from the encoded file). The character stays consistent and no inset edge shows; a few small visual flaws are listed below.

# Verification: Rafie talking sample

Related: [[README]], [[assessment]]

All numbers below were measured from the delivered `talking-sample.mp4` itself, after encoding, unless a line says otherwise. File SHA-256: `97ad34e78b01573264123a769a8a0150dbfaf3bc6f7aab4b979af73bc300b18d` (3.7 MB).

## 1. Reference inspected (not assumed)

- I checked that the supplied attachment is byte-identical (same SHA-256) to `rafie-animation-assessment/ozland-reference.mp4`. It is 1080x1920, 30 fps, 61.8 s, with AAC audio.
- I pulled frames at 12 fps around three talking moments: `ref-check/ref-00s-12fps.jpg`, `ref-28s-12fps.jpg` and `ref-47s-12fps.jpg`. The transcript comes from the earlier Whisper pass in the assessment folder.
- What I saw:
  - The talking is done with a few drawn mouth shapes: an "O", an open smile with teeth, and a closed smile. Each is held for several frames, and they are only loosely timed to the words.
  - Word-by-word captions build up on the character's chest.
  - A "DAY 1" badge sits at the top left.
  - Shots are medium and medium-close, with gentle camera moves.
- At 0 to 2 s (the opening line in bed) the same open-smile mouth is held for the whole 2 s while the voice starts "Rent went...".
- This tells me the visual technique only. It does not prove which software or pipeline made it.

## 2. Duration and streams

| Check | Result |
|---|---|
| Container duration | 10.000000 s |
| Video | H.264, 1080x1920, 300 frames at 30 fps = 10.000 s |
| Audio | AAC, 48 kHz, stereo, 10.000 s, about 162 kb/s |

## 3. Audio is present and audible

| Check | Result |
|---|---|
| Integrated loudness (ffmpeg ebur128) | -16.8 LUFS |
| Peak level | -4.4 dBFS (no clipping) |
| Mean volume | -20.7 dB |
| Silences (silencedetect, -40 dB, at least 0.25 s) | only the planned gaps: 0-0.36, 1.71-2.11, 2.60-3.17, 5.24-5.69, 6.74-7.24 and 9.18-10.0 s |

Speech-to-text from the MP4 file (mlx_whisper, offline):

> "Okay, I made it. Sydney. Hi, I'm Rafi, from Bali. I study IT. And I have no idea where the bus is."

- All 22 words come back correctly.
- "Rafie" is written as "Rafi", which is the same sound.
- I could not listen with ears. Audibility is shown by the loudness numbers and the transcription.

## 4. Mouth movement follows the speech

Script: `src/verify.py`. For every MP4 frame it counts the visible dark mouth-interior pixels in a box around the mouth, minus that shot's closed-mouth baseline. It compares this with the loudness of the matching 1/30 s of the MP4 audio.

| Check | Result |
|---|---|
| Frames with a visibly open mouth | 168 of 300 |
| Frames with speech audio | 192 |
| Speech frames with a visibly open mouth | 154 of 192. The rest are mostly closures and quiet consonants such as M in "made"/"I'm", B in "bus", and S/T. |
| Clear-silence frames with an open mouth | **0 of 61** |
| Correlation of mouth area with loudness, same frame | r = 0.70 |
| Correlation with the mouth 1 frame earlier | **r = 0.75**. This is the highest value across lags from -6 to +6 frames. The intended one-frame lead shows up in the output. |

- The full lag table is in `checks/sync-summary.json`, and the per-frame data is in `checks/sync.csv`.
- **Anticipation:** 14 frames have an open mouth while the audio is still quiet. Each one sits 1 to 2 frames before a word starts ("Okay", "I", "Sydney", "Hi", "I'm", "from", "I", "And"), or inside the silent stop of "st" in "study". This is anticipation, not a mismatch.
- **Plot:** `checks/sync-plot.png` shows loudness (blue) above the open-mouth area (red), with word spans marked. The mouth opens on every word and returns to closed in every pause.

## 5. Mouth shapes visibly change (frames inspected)

- **`checks/mouth-shot1-frames000-070-consecutive.png`** (every frame, "Okay. I made it. Sydney!"):
  - On "Okay" (f9-f13) the mouth is rounder and narrower.
  - On "I" (f31-f33) it is wide open with teeth.
  - On the M of "made" (f36-f37) the lips are closed.
  - On "made / it" it is a smaller open smile with upper teeth.
  - Between phrases (f20-f29, f52-f61) it is the closed smile.
- **`checks/mouth-shot1-frames090-131-consecutive.png`** (every frame, "Hi, I'm Rafie"):
  - It opens wide on "Hi" (f96-f100).
  - It closes on the M of "I'm" (f116-f117).
  - It reopens on "Ra-", narrows on the F, then opens again on "-fie".
- **`checks/mouth-shot2-frames210-282-every2nd.png`** ("And I have no idea where the bus is."):
  - The opening is different on almost every word.
  - The lips close on the B of "bus" (f258).
  - The mouth settles closed after "is." (f274 onward).
- **`checks/fullres-mouth-f244-f098-f260.png`** (full resolution):
  - The open mouth shows a dark inside, upper teeth and a tongue.
  - The chin moves down with the jaw, with no tearing or holes.
- By the brightness-and-area measure the mouth reaches 26 different open sizes. It is a continuously changing shape, not 2 or 3 swapped drawings.

## 6. Character consistency and clipping

- **`checks/contact-sheet-2fps.png`** (20 frames from the MP4):
  - The same option A face, hair, hoodie and backpack straps appear in every frame. No frame shows another character design.
  - Shot 1 opens with him looking around the hall; shot 2 has the glance away on "where the bus is".
- **`checks/cut-frames-158-166.png`:** the cut at frame 162 falls in the silent pause after "Bali.". The same identity continues on both sides of it, and the mouth is closed on both sides.
- **Clipping:**
  - The first draft showed the vertical right edge of the cut-out inset in the medium shot. I fixed this, and checked again on the final frames: both inset edges and the bottom edge stay off-screen in both shots for the whole camera move.
  - The top of his hair touches the frame edge in the close-up. That is a framing choice, not a broken edge.
  - Captions stay inside the frame, centred over the hoodie.
- **Known small flaws:**
  - A faint warm rim and slightly soft edge are visible along the jaw and neck against the blurred background in the close-up. It is reduced from the first draft but not gone.
  - The close-up is soft, because the source face inset is small.
  - The caption's pop animation briefly squeezes the space before the active word.

## 7. Reproducibility

- `./build.sh` was run from scratch (voice, Whisper, prep, lip-sync, render, mux) to make the delivered file.
- An earlier full rebuild produced a byte-identical `src/lipsync.js` and `src/rig-landmarks.json`, so the voice and timing steps are deterministic on this Mac.
- The last rebuild changed only the matte-edge shader. All checks above were re-run on the final file after that rebuild.

## 8. Not verified

- **Playback in a phone app or social platform.** It plays in ffmpeg and decodes cleanly. The container uses faststart and the avc1 tag for wide compatibility.
- **Subjective appeal** of the voice and mouth acting. That is for the founder and the parent agent to judge.
