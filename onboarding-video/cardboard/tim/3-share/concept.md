Concept for the Share onboarding video (page 3) in the photoreal Tim style: the app's real Edit page and Export sheet on his phone, then his take travelling to the world on the site's dark globe. See [[spec]] and [[ux]].

## What changes from `spec.md` (the 2D Share of 2026-12-08)

- **Real UI, not drawn:** the Edit page with captions and the Export sheet are recorded on the simulator, as in Making and Practise.
- **"Export", not "Share":** the button keeps its built label. The sheet's own Share row is what he taps, so the word "Share" still appears, on the real UI.
- **No Music beat yet:** the Music pane is not built (an empty container behind `-showEditTools`), so there is no real UI to record. When it is built, a 1.5 s Music beat goes in after Captions and only the composite is redone; the plate is shot long enough for it now (see below). Music itself: `sayfie-app` #219.
- **The map becomes the site's dark globe** (approved 2026-12-17 for the site's step 4: Tim's take in front of a drawn globe, copies travelling on arcs), so the app and the site tell the same story in the same picture.

## Timeline (10 s, 3:4, 720 x 960)

```
0.0-2.5  in hand   Edit page, Captions on: his take plays in the preview, the caption's lit word
                   steps in saffron, the caption blocks sit in their lane.
2.5-3.2  in hand   His thumb taps Export (top right); the real Export sheet slides up.
3.2-4.0  in hand   His thumb taps Share in the sheet.
4.0-5.5  zoom      The shot shrinks into one saffron dot on the dark globe (1.0 to 0.05, ease in-out).
5.5-8.0  globe     From his dot, a saffron arc draws out every 0.5 s and a small 9:16 card of his
                   take (his face, a caption line) pops at its end: five cards, five continents.
8.0-10.0 globe     All five cards play; his dot pulses once. Hard cut to the start.
```

Privacy reading stays as in `spec.md`: every arc starts at his dot, nothing passes a middle point, no counts or hearts, no other faces.

## What is made where

- **Cardboard (credits, APPROVAL NEEDED):** one new still and one clip, the same two-stage way as Practise.
  - Still: over his **left** shoulder this time (Practise was the right), sitting on the sofa, phone held lower in his right hand, the screen flat green, his thumb free over the screen's lower half.
  - Clip, 8 s, locked camera: he holds the phone still and looks at it; at about 2.5 s his thumb taps once near the top right of the screen, at about 3.5 s once lower down; at about 5.5 s and 6.5 s two more taps (spare, for the Music beat later); between taps the thumb rests on the edge.
  - The taps' exact times are read from the clip and the UI is timed to them, so the model only has to tap, not hit a time.
- **Simulator (free):** a probe records the Edit page of a Tim take with captions on, then Export, then Share in the sheet.
- **Compositor (free):** tracking, stabilizing, the screen look and the black border from Practise; the zoom and the globe drawn in code; the cards use Making's `t1-tim-talking.mp4` with a caption line.

## Options for the plate

1. **New over-the-shoulder clip (recommended):** a visible thumb tap sells "he shares it", and a different angle stops page 3 looking like page 2 replayed. Cost: one still and one clip in credits, as for Practise.
2. **Reuse Practise's plate (0 credits):** the same shot as the page before, and no tap anywhere: the UI changes by itself in his hand. Cheaper, but it reads as a repeat.

## Risks

- **The tap:** video models often blur or bend a thumb crossing a screen. If it fails, the fallback is the same clip without taps and a soft press ring drawn on the UI where he would tap.
- **The globe at 0.35 page size:** five cards 24 x 42 units wide are small on the SE; the spec's sizes were checked at 3:4 on the XR, and they will be checked again on a still before the full render.
