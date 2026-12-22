Clean Rafie reference crops (13 views, transparent, source pixels) plus 3 airport-arrival COMPOSITION STUDY stills. The stills are not animation-ready keyframes. Nothing was animated, published, sent or scheduled.

# Rafie animation test v1: clean references and test stills

Related: [[assessment]], [[brand]], [[product]], [[verification]]

- Date: 2026-11-13
- Baseline: `design/rafie-animation-assessment/rafie-approved-base.png` (1672x941). A byte-identical copy is in `src/`. No cap, no-glasses, T-shirt or 3D/procedural Rafie was used.
- Status: for internal review only. The 10-15 s pilot story is **proposed, not approved**.

## Founder decisions applied (assumptions)

- **Charcoal glasses.** Only the front and 3/4 full-body figures had brown frames. They get separate `*-CHARCOAL-GLASSES-EDIT.png` files. The unedited originals are kept.
- **Backpack worn in airport scenes.** It is visible in stills 1 and 2. Still 3 has no straps because the source bust has none (see limits).

## What is here

| Path | What it is |
|---|---|
| `references/native/*-sheet.png` | Plain crops, exact source pixels, original sheet background |
| `references/native/*-cutout.png` | Same crops with a transparent background. Fully opaque pixels are identical to the source. Only the soft outline was cleaned. |
| `references/native/*-CHARCOAL-GLASSES-EDIT.png` | Front and 3/4 with the local glasses-frame recolour (4 files) |
| `references/masks/` | The alpha masks used |
| `references/upscaled-2x/` | 2x lanczos copies, **labelled UPSCALED**. They are interpolation only and add no real detail. |
| `references/clean-reference-board.png` | All references on one board, plus the open issues |
| `test-stills/shot1..3-*.png` | 3 stills, 1080x1920, no text in the artwork |
| `review-board.png` | Side-by-side comparison with method, limits and safe-area guides |
| `checks/` | Guide overlays and machine check reports |
| `manifest.json` | Every file, crop coordinates, native size, upscale status, method, still readiness |
| `src/` | Editable sources: `crops.json` (crop boxes), `shots.json` (composition), scripts, board HTML |

Views: front, 3/4, side, back, hero portrait, and 8 expressions (neutral, happy, thinking, shy, confused, worried, amused, focused).

**Repeat everything (offline, about 30 s):** `sh src/run.sh`. It needs ffmpeg, swiftc, Google Chrome, and the local mlx-whisper Python (numpy + scipy). A rebuild gives byte-identical outputs.

## How it was made (tools used honestly)

- Masks: Apple Vision subject segmentation (built into macOS), then removal of sheet-blue spill. No pixels were painted in.
- Stills: the existing **environment-only** airport plate from `design/rafie-series/v1/assets/` (no character in it), cropped and graded with warm and cool light. Fie is placed from the cutouts above and **only scaled**:
  1. Establishing: 3/4 full body at **1.0x (native)**
  2. Medium 3/4 noticing the sign: hero bust at **1.8x**
  3. Close-up thoughtful: "thinking" bust at **5.0x**
- No image-generation model is available on this machine, and network or paid tools were not allowed. So **no new pose, angle or lighting of Fie was created**. No procedural or 3D character was used.

## Limits (read before showing the founder)

- **All 3 stills are composition studies, not keyframes.** They show framing, colour, depth and caption space. Fie keeps the sheet's studio pose and lighting, so he is not lit by the hall.
- **Shot-still blocker:** to get identity-faithful, animation-ready keyframes, a dedicated image-generation or editing tool is needed. Still missing: a new "noticing the sign" head-turn pose, a close-up at real resolution with backpack straps, and Fie lit by the scene. That needs an APPROVAL NEEDED request (it may cost money or need an account).
- Resolution: full-body figures are about 520 px tall (face about 60 px). Busts are about 200 px. Still 3 is clearly soft and has a light halo on the hair.
- Glasses edit: it reads charcoal at normal size, but at 8x zoom a few warm pixels remain on the lower rims. The neutral bust is still slightly warm.
- Backpack straps are missing from all 8 expression busts in the source.
- Purple scan: the environment has 0 purple-range pixels. A few hundred to a few thousand pixels on Fie fall in the purple hue range. They are the approved art's own dark blue-violet hair shadows (they read as near-black hair). They were not changed, because changing them would alter the approved identity.
- The plate is a simple stylised render with post blur, and its style is flatter than Fie's.

## Not done (out of scope, on purpose)

No video, animation, lip-sync, episode script, dialogue or rig. Nothing was posted, published, sent or scheduled. No money was spent, and no accounts or network services were used. The Instagram reminder stays paused.
