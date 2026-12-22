Final Practise video (onboarding page 2): Tim over his shoulder with the app's real Listen and Split take on his phone, and a side shot of him saying the line.

- `practise.mp4`: the app file. HEVC (hvc1), 720 x 960, 30 fps, 7.5 s, no audio, 1.17 Mbps two-pass, 1.1 MB (ux.md: under 1.5 MB). SSIM 0.991 against the master (the screen's added grain costs the rest).
- `practise-poster.heic`: the poster, the app file's first frame, 32 KB.
- `practise-master-1080x1440.mp4`: the H.264 master (crf 14), the founder's approved draft v4.

Source: `../t1-over-shoulder-green.mp4` (from `../s1-over-shoulder-green-v2.png`) and `../t2-side-talking.mp4` (from `../s2-side-talking.png`), made by Codex with Cardboard; the UI is the app's own, recorded on the simulator (`../build/ui-listen-30fps.mp4`, `../build/ui-split-take-green-30fps.mp4` over a green fake camera at Darkness 0); his face in Split take's preview is `../../1-making/t1-tim-talking.mp4` at Darkness 0.7. Composited by `../build/compose.py`: the screen is tracked from lines fitted to the green's four edges, the clip is stabilized to a 0.75 s smoothed path, and the screen gets a 6 px black border, lifted blacks, the room's warm cast, a lamp reflection, softening and grain. See [[spec]] and [[ux]].

Timeline: 0 to 2.5 s Listen plays sentence 3, the lit word steps; 2.5 to 4.0 s from the side he says it back; 4.0 to 6.0 s Split take records sentence 3; 6.0 to 7.5 s "Sentence 3 is saved", sentence 4 up. Loops with a hard cut.
