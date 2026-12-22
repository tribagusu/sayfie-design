A 10-second test of Rafie (option A) speaking one line out loud: a local stock voice, plus a painted mouth and jaw that open and close in time with the audio, on the original option A face artwork.

# Rafie talking sample (exploratory, private)

Related: [[brand]], [[product]], [[assessment]], [[face-body-options-v3]], [[verification]]

- Date: 2026-11-13. Made by Claude Opus 5.5 (claude-opus-5-5). The caller chose the model and effort.
- Status: private exploratory test. It is not an episode, not approved and not published.
- Deliverable: `talking-sample.mp4`. 1080x1920 (9:16), 30 fps, 300 frames, exactly 10.000 s, H.264 video, AAC stereo audio at 48 kHz, about -17 LUFS (normal loudness for social video).

## The spoken line

> "Okay. I made it. Sydney! Hi, I'm Rafie, from Bali. I study I.T. And I have no idea where the bus is."

Rafie has just landed at Sydney arrivals. The line gives his name, where he is from and what he studies, and ends on a small, shy joke. It is in the spirit of the Ozland reference (a first-day arrival with a light worry), but it is not a copy of it.

## What you see

| Time | Shot | Acting |
|---|---|---|
| 0.0 to 5.4 s | Medium close-up in the arrivals hall. The Harbour Bridge is visible through the windows and the yellow baggage sign is on the right. Slow push-in. | He looks up at the hall, says "Okay." to himself, then his eyes and head come to the camera: "I made it." He lifts his brows and head on "Sydney!", tilts his head on "Hi", and nods on "Rafie" and "Bali". |
| 5.4 to 10.0 s | Closer shot, softer background. | A proud little nod on "I.T.", then worried brows on "no idea". His eyes and head turn away, looking for the bus, on "where the bus is". He comes back to the camera with a sheepish smile and a small shrug. |

- **Captions:** word by word, timed to the voice. The word being spoken is in Sayfie saffron `#F0B449`, in Plus Jakarta Sans.
- **Badge:** a small "DAY 1 / Sydney arrivals" badge in Bricolage Grotesque, inspired by the reference's day counter.
- **Colour:** blue, teal and gold airport colours with warm skin tones. There is no purple.

## Method

- **Character.** The pixels are option A's face-and-shoulders inset from `design/rafie-face-study/face-body-options-v3.png`. I reused the cut-out made for `design/rafie-animation-sample`. Nothing about his face, hair or hoodie was redrawn.
- **Body and face motion.** I reused that sample's WebGL mesh puppet: head turn, tilt and nod, breathing, hair lag, eye direction, brows, smile and painted blinks.
- **New: the talking mouth.** This runs as a shader on top of the artwork:
  - The line of his closed smile is measured from the source pixels and fitted as a curve.
  - When he speaks, everything under that line (lower lip and chin) is moved down like a jaw. The gap is painted as a mouth with a dark inside, upper teeth and a tongue.
  - The corners pull in for rounded sounds ("o", "w") and spread for "ee" sounds.
  - Lips close fully for M, B and P.
  - These are smooth, continuously changing shapes, not a fixed set of swapped mouth drawings.
- **Voice.** "Daniel" is a stock macOS English (UK) male voice. It is generated offline by the system speech engine (AVSpeechSynthesizer), with pitch raised by 5% to sound a little younger. It is not a clone of anyone's voice.
- **Lip-sync timing comes from the audio itself:**
  1. The local Whisper model (mlx_whisper, offline) finds when each word starts and ends in the generated audio. Those times are tightened to where the voice energy really is.
  2. Each word is split into sounds using a small hand-written pronunciation list (`src/lipsync.py`). Each sound becomes a mouth shape.
  3. The size of the opening follows the real loudness of the audio. The mouth is forced shut on M, B and P and in pauses.
  4. The mouth moves one frame ahead of the sound, which is a normal animation habit.
- **Render.** Headless Chrome renders 300 frames, and ffmpeg combines them with the voice.

### How to rebuild

Run `./build.sh` from this folder (a few minutes). It:

1. regenerates the voice
2. runs Whisper
3. builds the lip-sync track
4. renders the frames
5. writes `talking-sample.mp4`.

A rebuild gave a byte-identical lip-sync track and landmarks.

### How to edit

| To change | Edit this, then run `./build.sh` |
|---|---|
| The words, voice, speed or pitch | `src/line.sh`. If you add new words, also add them to `LEX` in `src/lipsync.py`. |
| The acting | `src/timeline.js`. It holds head, eyes, brows, smile, blinks, camera, shots and cut time. |
| The mouth look | The speech-mouth block in `src/rig.js`. The mouth-shape table is `VIS` in `src/lipsync.py`. |

For a live preview with sound, open `src/index.html` in Chrome started with `--allow-file-access-from-files`, then click once to start the audio. Add `?t=4.0` to the address to see a single moment.

## Limitations (honest)

- **This is a 2.5D puppet, not generative video and not a 3D rig.**
  - The head can only turn about 10 degrees, because there is one front 3/4 drawing to bend.
  - No hands or arms are visible, and no body acting appears beyond a shrug.
  - Both shots use the same face image; the "cut" is a change of framing.
- **The mouth is simple and stylised.** It follows the shape of his drawn smile, so most open shapes look like a curved open smile with teeth.
  - Rounded sounds ("Okay", "no", "where") are narrower and rounder, but only moderately different.
  - F, V and TH have no real lip or tongue detail.
  - Readability is about the level of a TV cartoon, not film-quality lip sync.
  - It is clearly more than the reference, which I saw using about 4 loosely timed mouth shapes. It is still a prototype.
- **The voice is a placeholder.**
  - It is a synthetic British adult male voice with flat emotion and a slightly robotic sound.
  - No installed stock voice has an Indonesian or Balinese English accent. The only installed Indonesian voice, Damayanti, is female and speaks Indonesian.
  - "Rafie" is pronounced "RAH-fee". Whisper writes it back as "Rafi".
  - A real voice actor, or an approved voice tool, would be the next step. Either needs approval.
- **Resolution.** The face inset is only 263 px wide in the source, so it is enlarged about 4.2 to 5.3 times. The close-up is visibly soft.
- **Matte edge.** The cut-out edge was improved, but a faint warm rim is still visible along the jaw and neck against the blurred background in the close-up.
- **Background.** The airport still comes from an earlier test (`design/rafie-animation-test/v2/01-arrivals.png`, cleaned up in `rafie-animation-sample`). Part of it was patched where an older Rafie used to stand. That area is hidden behind him here.
- **Not proven as a series pipeline.** Every new line needs new timeline acting by hand. The mouth is automatic once the word list covers the words.

## Files

| Path | What it is |
|---|---|
| `talking-sample.mp4` | The sample (video and audio) |
| `build.sh` | One-command rebuild |
| `src/line.sh` | Spoken line, voice, speed and pitch |
| `src/tts.swift` | Local speech synthesis to WAV (system voice, offline) |
| `src/lipsync.py` | Audio and word timings to a per-frame mouth track (writes `src/lipsync.js`) |
| `src/timeline.js` | Editable performance and captions |
| `src/rig.js`, `src/index.html` | WebGL puppet with the speech mouth, captions and badge |
| `src/prep.py` | Background plates and the measured mouth-line curve |
| `src/render.mjs` | Frame renderer (local headless Chrome) |
| `src/verify.py`, `src/contact.mjs`, `src/syncplot.mjs` | Checks that read the finished MP4 |
| `src/fonts/` | Bricolage Grotesque and Plus Jakarta Sans (OFL licences included), copied from Sayfie poster drafts |
| `assets/` | Option A cut-out texture, airport plates and source copies |
| `work/` | Voice WAVs, Whisper word timings, lip-sync debug data |
| `checks/` | Verification images and data. See [[verification]]. |
| `ref-check/` | Frames I pulled from the Ozland reference to study its talking |

## Tools and access

- Only local tools were used: swift and AVFoundation (stock macOS voice), mlx_whisper (model already cached), Python with numpy and scipy from the existing mlx-whisper environment, Node, headless Chrome with a temporary profile, and ffmpeg.
- Nothing was installed, bought, logged in to, uploaded or published. No network services were used.
- Other Sayfie folders were only read. `rafie-animation-sample` and `rafie-face-study` are unchanged.
