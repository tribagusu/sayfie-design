How Sayfie's bundled songs are made: Stable Audio 3 Medium on the Mac mini, through `gen.sh` only, so no song is clipped or asked for crackle.

## Make a song

`sh gen.sh <folder> <name> <seed> <seconds> "<prompt>"`, for example `sh gen.sh library calm-piano 5101 120 "Calm instrumental ..."`. It writes `<name>.wav`, `<name>.m4a` (AAC 192k, for listening), `<name>.json` (the proof: prompt, negative prompt, seed, model, weights snapshot, runtime commit, date, licence) and `<name>.log`.

## The three rules it enforces (learned 2026-12-20)

1. **No hard clipping.** The model's raw output peaks above full scale (1.17 to 1.39 on the lo-fi tests), and Stability's `save_wav` cuts it off with `np.clip`, which sounds like crackle. `sa3_clean.py` wraps `sa3_mlx.main()` and scales the whole song to a -1 dBFS peak instead. `gen.sh` refuses a file with any clipped sample.
2. **Never ask for noise.** No "vinyl crackle", "dusty", "tape" or "hiss" in a prompt; ask for a "clean modern mix".
3. **The negative prompt** always carries vocals and speech (the songs sit under a voice) and crackle, hiss, noise, distortion and clipping.

It also passes `--decoder same-l` and stdin from `/dev/null`, because the script otherwise waits forever at an interactive picker, and it will not start while an `xcodebuild` runs.

## Setup

The runtime is a sparse clone of `github.com/Stability-AI/stable-audio-3` (`optimized/mlx`) in `~/biz/sayfie/tools/stable-audio-3`, with a uv venv on Python 3.11; the weights (`stabilityai/stable-audio-3-optimized`, not gated) sit in `~/biz/sayfie/tools/hf-cache`. Medium makes 2 minutes in about 100 s on the M1.

## Folders

- `samples/`: the first Calm, Upbeat, Focus tests (clipped, made before the rules).
- `samples-lofi/`: three lo-fi tests (clipped, lofi-1 asked for crackle). The founder liked lofi-3.
- `samples-lofi-v2/`: lofi-3 made the clean way, three seeds; the founder: "sudah jauh lebih baik".
- `library-2min/`: the first 10 songs, 2 minutes each (superseded the same day).
- `library/`: the 20 bundled songs, 60 s each (the founder, 2026-12-20): the 10 genres, then 10 chill lo-fi hip hop variations, made by `make-library.sh`.

Licence: Stability AI Community License (free under USD 1M revenue a year, registration for commercial use, "Powered by Stability AI" credit). The decision is tracked in issue #219.
