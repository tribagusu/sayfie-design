Design notes for the Rafie series v1 static visual pack: an airport-arrival opening frame study, an A/B choice frame and a reusable component board, for founder review before any script or animation.

Related: [[brand]], [[say-it-next-story-bible]], [[character-direction-update]], [[product]]. Review board: `index.html`. Checks: `verification.md`. Files: `manifest.json`.

Status: design proposal only. Nothing here is approved, posted, sent or scheduled. All wording in the frames is placeholder.

## What is in the pack

| File | Size | What it is |
|---|---|---|
| `opening-frame.png` | 1080 x 1920 | Proposed Sydney airport arrival first screen |
| `you-decide-frame.png` | 1080 x 1920 | A/B overlay demo in the same scene |
| `components-board.png` | 3480 x 3620 | Nine reusable components with states |
| `index.html` | n/a | Editable review board, single source for all three PNGs |

## How the art is made (read this first)

- **Environment: real 3D, original.** The airport hall is a procedural scene built from real geometry, materials, lights and a camera in Apple SceneKit, rendered locally with Metal at 2x and downsampled. Source: `src/scene/airport.swift`. Editable scene file: `assets/airport-scene.scn`. Plates: `assets/plate-a-bg.png` (hall) and `assets/plate-a-fg.png` (carousel, transparent, sits in front of Fie).
- **Fie: a cutout of generated concept art, not a 3D model.** He is cut from the large portrait on `rafie-character-sheet-v4.png` (an image-generation output). The matte is built by `src/tools/cutout.swift`, then upscaled 2x. He is a flat image placed into a 3D plate. No mesh, rig or turnaround exists. Do not read this pack as proof that a 3D Fie is solved.
- **Result:** a composition study, not final cinematic art. Final scene art with a real Fie model is pending. The earlier SceneKit character attempt in `design/rafie-3d/v1` was not used.
- **UI layer:** HTML and CSS in `index.html`, rendered to PNG by headless Chrome.
- Tools inspected: Chrome (used), SceneKit/Metal via `swiftc` (used), `pen` CLI (help text only, it needs a login so it was not used), ffmpeg (present, not needed). Not available: Blender, ImageMagick, PIL, numpy.

## Design choices

1. **One memorable thing: Fie big, in a rich cool room.** Warm skin and a neutral gray hoodie against deep cobalt, violet and teal, with saffron as the only warm accent besides him. This follows the founder's reference principles (matte solid colour, warm face against rich cool environment) without copying its character, mascots or composition.
2. **Gaze direction.** Fie sits left of centre and glances toward the window on the right. The saffron baggage sign (suitcase and arrow pictograms, no words) sits up and right, along that gaze. Lead room goes where he looks.
3. **Restrained airport cues.** Window wall with an unmarked aircraft at dusk, an overhead baggage sign, a carousel in the foreground. No airline marks, no real signage, no invented date.
4. **Carousel as a practical device.** It hides the flat lower edge of the cutout and gives the subtitle strip a calm dark base.
5. **Opening frame has three overlays only:** Day chip, location chip, subtitle strip. No vote UI. The choice frame has a different three: header and two cards. The lab shows all nine.
6. **Solid fills and tactile shadows.** Each block has a solid colour offset shadow below it plus a soft drop, like a physical button. No glossy gradients on UI. The only gradients are the dusk sky in the 3D scene and a light scrim for legibility.
7. **Two families, never mixed.** Decide = saffron, periwinkle, purple. Learn = mint. A language answer is never purple, a vote result is never mint.
8. **A and B do not rely on colour.** Different letter, different label, different colour. Cards are drawn, not tappable.
9. **Thought and speech are different shapes.** Thought: lavender cloud, dotted purple edge, dot tail. Speech: solid night strip, white type, two lines maximum.
10. **Face protection.** In the choice frame a solid tray holds the cards. It starts at y 1040, below Fie's chin. The header sits above his hair. Nothing crosses the face area.
11. **No Sayfie logo in the frames.** The brand's own rule is no logo on user exports. These are series frames, so a logo is a founder decision, not assumed.

## Palette roles

Fixed logo colours (do not change): Saffron `#F0B449`, Ink `#1A1300`, White `#FFFFFF`. Source: [[brand]]. Series colours below are new proposals and need not match the cream app UI.

| Role | Token | Hex | Used for |
|---|---|---|---|
| Logo saffron | `--saffron` | `#F0B449` | Day chip, Option A, scene sign |
| Logo ink | `--ink` | `#1A1300` | Text on saffron, mint, periwinkle; letter tiles |
| Night | `--night` | `#120F4A` | Subtitle strip, choice tray, board |
| Cobalt | `--cobalt` | `#2640C9` | Scene walls, pin tile |
| Purple | `--purple` | `#5B3FB5` | YOU DECIDE header, result tag |
| Plum | `--plum` | `#2A1763` | Text on thought bubble |
| Periwinkle | `--periwinkle` | `#8FA6FF` | Option B |
| Mint | `--mint` | `#7FE0C8` | Learn: language answer card |
| Lavender | `--lavender` | `#E9E4FA` | Inner thought bubble |
| Paper | `--paper` | `#FFFCF5` | Location chip, comment card (brand raised paper) |
| Teal | scene only | `#0B6470` | Floor, one suitcase (`#1FB8A6`) |

Shadow tones: saffron `#B67A1B`, periwinkle `#4C60C4`, mint `#2E9F86`, purple `#2F1C78`, paper `#B9B1A0`, lavender `#9A8FD0`, night `#05042A`.

Contrast (computed, see `checks/contrast.txt`): every text pair is 5.6:1 or higher. Subtitle white on night is 17.6:1.

## Fonts

Bricolage Grotesque (display, weight 800, optical size 96) and Plus Jakarta Sans (body and labels). Both are SIL OFL and loaded from local copies in `fonts/`, copied from the brand fonts already in the repo (`content/drafts/posters/2026-11-10-three-line-script/fonts/`, same files as the app resources). No remote fonts. Both load in Chrome (checked, see `verification.md`).

## Type scale (px on a 1080 wide frame)

| Token | px | Use |
|---|---|---|
| `--fs-display` | 96 | YOU DECIDE |
| `--fs-title` | 58 | Option titles, answer phrase (x1.1) |
| `--fs-chip` | 46 | Day chip, result tag, continuation |
| `--fs-sub` | 50 | Spoken subtitle (thought bubble 46) |
| `--fs-body` | 40 | Comment text |
| `--fs-caption` | 34 | Location chip, helper lines. **Smallest allowed in a frame** |
| `--fs-lab` | 30 | Board annotations only, never in a story frame |

On a 360 pt wide phone this is about 12 pt for the smallest frame text and 18 pt for subtitles. A `--ts` slider in the review board scales all of it.

## Safe area (1080 x 1920, essential text)

Top 200 px, bottom 320 px, left 72 px, right 160 px. Text region is x 72 to 920, y 200 to 1600. Guides exist in review mode only (checkbox in `index.html`, or `?guides=1`). They are never in exports. Background art may bleed everywhere. Every `data-essential` element passed the automated check.

## Limitations

- Fie is a flat cutout. He cannot turn, change expression or be lit by the scene. The scene lighting was tuned to match his soft front light, not the other way round.
- The cutout edge is soft at the hood (upper right) because the source is soft there. Faint halo possible on a very bright background.
- The source portrait is only 520 px wide. It is upscaled 2x (Lanczos) and then shown at about 1.15x more, so about 2.3x in total. Face detail is slightly soft at full size.
- The 3D plate is stylised and simple: low object count, no real material detail, depth blur is a uniform post blur, not true depth of field. The chunky matte style matches the direction, but it is not studio quality.
- Only one camera angle is delivered. The choice frame reuses the same plate, shifted.
- The sign shows pictograms only (suitcase, arrow). A readable word like "Arrivals" would need text in the scene.
- Placeholder wording only. English review is still needed.
- Components board is wide (3480 px). Zoom in to read.
- Tested in Chrome only.

## Unapproved assumptions

- Vertical 9:16 Reels as the surface.
- Airport arrival as the first screen. Not an approved opening plot, and no script exists.
- Fie's look follows concept sheet v4: light gray hoodie, glasses, thin brows, messy black hair, backpack. The shorts and sandals are not visible in this crop (head and shoulders only). The lock still stands for any full-body frame.
- Day chip counts story days. The story bible's **11 NOV 2026** anchor is not shown, so no date is invented.
- The choice is made in comments. This follows the bible's proposed rule, which is not approved. The header says nothing about how choices are counted, closing times or likes.
- The comment card is a concept. A real commenter name needs permission, per the bible.
- No Sayfie logo or watermark in frames.

## Biggest risk

**The mismatch between a flat generated 2D Fie and a real 3D room.** It reads well as a still because the light and colour are matched, but it will break in motion: he cannot move, turn or emote against a moving camera. If the series is animated, the room is a good start and Fie must be rebuilt as a real model or a layered 2D rig first.

## Alternative

**Full 2D layered illustration series.** Fie, set and UI all in one flat, chunky 2D style (like the brand's rounded stickers), built in layers so every shot can move. It is cheaper to animate and avoids the 2D-in-3D mismatch, but gives up the tactile 3D look the founder referenced. Worth comparing side by side once a real Fie model attempt exists.

## Reproduce

```
zsh src/tools/export.sh            # the three PNGs from index.html (headless Chrome)
zsh src/tools/export.sh --scene    # also re-render the 3D plates (SceneKit)
zsh src/tools/cutout.sh            # rebuild the Fie cutout from the concept sheet
```

Exports keep older versions: an existing PNG is moved to `exports/previous/` with a timestamp before it is replaced.
