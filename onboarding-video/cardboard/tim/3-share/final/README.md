Final Share video (onboarding page 3): Tim's phone over his left shoulder with the app's real Edit page and Export sheet, a quick pull back to a small card, then the word Share on the site's dark globe while its dots light up.

- `share.mp4`: the app file. HEVC (hvc1), 720 x 960, 24 fps (the source clip's own rate; 30 fps with repeated frames judders), 6.0 s, no audio, 1.23 Mbps two-pass, 0.9 MB (ux.md: under 1.5 MB). SSIM 0.997 against the master.
- `share-poster.heic`: the poster, the app file's first frame, 35 KB.
- `share-master-1080x1440.mp4`: the H.264 master, the founder's approved draft v7 (2026-12-19).

Source: `../t1-left-shoulder-green.mp4`, made by Codex with Cardboard (Kling 3.0 Pro on fal, US$0.896); the UI is the app's own, recorded on the simulator (`Share30.mp4`, the Edit page with captions, then Export). Composited by `../build/compose_share.py` with the tracks from `../build/track.py` (`raw.npy`):

- The source camera is locked, so the room is never moved; the screen is tracked per frame, unsmoothed, from robust lines on the green's left, right and bottom edges and the phone's flat top.
- Frames 57 to 60 (2.38 to 2.5 s), where the generated phone bulges and blurs, are rebuilt from the clean frames 56 and 61, moved to the interpolated screen and blended over the empty room.
- Edges stay straight: curved edges were tried and bent the screen inward where the model drew white icons on the green.

Timeline: 0 to 1.0 s full frame, the Edit page plays with captions; 1.0 to 1.9 s the shot pulls back to a 40% card (smootherstep), done before his thumb presses Export at 2.0 s; 2.0 to 2.9 s the Export sheet; 2.9 to 3.6 s the card shrinks into the middle and fades; 3.2 to 3.8 s the share glyph and "Share" (Bricolage Grotesque 700) come up over the faint globe; 3.9 to 5.4 s fourteen dots light one by one; holds to 6.0 s. Loops with a hard cut.

The page's words sit under the video in the app (`OnboardingCopy`, page 3 title "Share it with the world."), not in the video. See [[spec]] and [[ux]].
