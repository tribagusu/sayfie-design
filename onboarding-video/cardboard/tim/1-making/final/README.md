Final Making video (onboarding page 1): Tim's Cardboard clips keyed under the app's real Record and Edit UI.

- `making.mp4`: the app file. HEVC (hvc1), 720 x 960, 30 fps, 8.5 s, no audio, 1.18 Mbps two-pass, 1.26 MB (ux.md: under 1.5 MB). SSIM 0.995 against the master.
- `making-poster.heic`: the poster, the app file's first frame, 33 KB.
- `making-master-1080x1440.mp4`: the H.264 master (crf 14) the app file is encoded from.

No status bar inside the video (the founder, 2026-12-20): the page shows the phone's own, so the Record frames key the status rows to the camera and the Edit frames blacken them. Re-rendered and re-encoded that day: 1.18 Mbps, 1.26 MB, SSIM 0.995.

Source: `../t1-tim-talking.mp4` (0 to 2.53 s and 4.83 s on) and `../t2-tim-pause.mp4` (the 3 s pause, colour matched at both seams), composited by `../build/compose.py` over `../build/ui-green-30fps.mp4`. See [[spec]] and [[ux]].

Timeline: 0 to 2.5 s he reads, saffron ring at the lens; 2.5 to 4.7 s he looks away and the script holds; 4.7 to 7.0 s he reads on; 7.0 to 8.5 s the Edit page plays the take with captions. Loops with a hard cut.
