Design notes for the Rafie series v1 static visual pack, revision 1: airport opening frame, a three-choice A/B/C frame and a reusable component board, with the founder's feedback applied (no purple, A/B/C, no "Option" headings).

Related: [[brand]], [[say-it-next-story-bible]], [[character-direction-update]], [[product]], [[verification]]. Review board: `index.html`. Files: `manifest.json`. Brief for this revision: `revision-brief.md`.

Status: design proposal only. Nothing here is approved, posted, sent or scheduled. All wording in the frames is placeholder. Revision 0 (the purple, two-choice version) is kept in `exports/previous/rev0-purple-AB-20261112-185509/`.

## What changed in revision 1

| Founder feedback | What was done |
|---|---|
| Three choices: A, B, C. C means "Other suggestion..." | Choice frame, header tiles, card component, states, usage list and notes all use A/B/C. C is a full-size card, same height and weight as A and B. Sentence: **Other suggestion...** with a short second line **Tell Fie in the comments.** It is a drawn card, not a clickable platform button: no chevron, no pill, no tap cue. |
| Remove redundant "Option A" / "Option B" headings | Gone everywhere. Each card is now a letter tile plus the choice sentence only. The audit checks the text of every frame and the board for "Option A/B/C": none found. |
| Use the freed space for the actual sentence | Sentence is 50 px Bricolage 800. A and B carry visibly marked placeholder sentences (they start with "Placeholder:"). They are not script. |
| No purple anywhere | All violet, purple, plum, lavender and periwinkle removed from the 3D scene, the HTML tokens, the shadows, states, thought bubble, comment avatar and board backgrounds. See "No-purple method" below. |
| Saturated teal, cobalt, saffron, warm coral, navy, cream; keep the solid tactile look | New palette below. Same solid fills and offset shadows as before. |
| Rafie identity | Same cutout of concept sheet v4: gray hoodie, glasses, thin brows, messy black hair, backpack. See limits: shorts and sandals are not visible in this crop. |

## What is in the pack

| File | Size | What it is |
|---|---|---|
| `opening-frame.png` | 1080 x 1920 | Proposed Sydney airport arrival first screen |
| `you-decide-frame.png` | 1080 x 1920 | A/B/C choice overlay demo in the same scene |
| `components-board.png` | 3480 x 4171 | Nine reusable components with states (rev 0 was 3480 x 3620, the board is taller because of the C card and its states) |
| `index.html` | n/a | Editable review board, single source for all three PNGs |

## How the art is made (read this first)

- **Environment: real 3D, original.** The airport hall is a procedural scene with real geometry, materials, lights and a camera in Apple SceneKit, rendered locally with Metal at 2x and downsampled. Source: `src/scene/airport.swift`. Scene file: `assets/airport-scene.scn`. Plates: `assets/plate-a-bg.png` (hall) and `assets/plate-a-fg.png` (carousel, transparent, in front of Fie). Rev 1 re-coloured the whole scene.
- **Fie: a flat cutout of generated concept art, not a 3D model.** He is cut from the large portrait on `rafie-character-sheet-v4.png` by `src/tools/cutout.swift`, upscaled 2x. No mesh, rig or turnaround exists. This pack does not show that a 3D Fie is solved. It is still a composition study, and final scene art with a real Fie model is pending.
- **UI layer:** HTML and CSS in `index.html`, rendered to PNG by headless Chrome.
- **Torso cutoff (rev 1):** the cutout is a head-and-shoulders crop with a flat bottom edge, and that edge showed as a hard line. Three small changes, none of which add body or claim new rendering: (1) a soft navy contact shadow, masked to Fie's own pixels (`.fie-shade`), darkens his lower hoodie where it meets the carousel rim or the choice tray, so the crop line reads as him sitting behind a foreground edge; (2) the choice tray has a rounded top with a faint cream lip; (3) the ragged, semi-transparent matte on the right hood and sleeve was smoothed (that region only, in `cutout.swift`). The crop line is still a crop line. A real model would fix it properly.

## Design choices

1. **Fie big, in a rich cool room.** Warm skin and neutral gray hoodie against cobalt, teal and navy, with saffron as the warm accent. Follows the founder's reference principles (solid matte colour, warm face against a rich cool environment) without copying their character, mascots or composition.
2. **Gaze direction.** Fie sits left of centre and glances to the right. The saffron baggage sign (suitcase and arrow pictograms, no words) sits up and right along that gaze.
3. **Restrained airport cues.** Window wall with an unmarked aircraft at dusk, an overhead baggage sign, a carousel in front. No airline marks, no real signage, no date.
4. **Carousel as a practical device.** It hides the flat lower edge of the cutout and gives the subtitle strip a calm base.
5. **Overlays per frame.** Opening: Day chip, location chip, subtitle strip. Choice frame: YOU DECIDE header and three cards. The lab shows all nine components.
6. **Solid fills and tactile shadows.** Every block has a solid darker offset shadow plus a soft drop shadow. No glossy gradients on UI.
7. **Two families.** Decide = cobalt header and result tag, saffron A, teal B, coral C. Learn = mint language answer card. A language answer is never cobalt, a story result is never mint.
8. **Colour plus letters plus labels.** A, B and C differ by letter tile and colour. The learn card says SAY IT, the thought bubble says THINKS, the result tag carries the chosen letter. Nothing relies on colour alone.
9. **Speech, thought, language reveal and story result stay four different things.** Thought: pale cobalt-tint cloud, dotted cobalt edge, dot tail. Speech: solid navy strip, white type, two lines max. Language reveal: mint ticket with side notches. Story result: cobalt pill with a letter tile.
10. **Face protection and space for real sentences.** In the choice frame the header sits at y 200 to 343 and Fie's hair starts at about y 366. His face and neck are clear down to the tray at y 908. The cards are 192 px tall, y 960 to 1580, all inside the 1600 px limit. 192 px holds a three-line sentence at full 50 px size (tested with the stress switch). Type was not shrunk to fit C.
11. **Bottom 320 px.** The tray fills it with plain navy. Nothing essential is there.
12. **No Sayfie logo in the frames** (brand rule for exports, a founder decision for series frames).

## Palette roles (rev 1)

Fixed logo colours (do not change): Saffron `#F0B449`, Ink `#1A1300`, White `#FFFFFF`. Source: [[brand]].

| Role | Token | Hex | Used for |
|---|---|---|---|
| Logo saffron | `--saffron` | `#F0B449` | Day chip, choice A, scene sign, carousel rim |
| Logo ink | `--ink` | `#1A1300` | Text on saffron, teal, coral, mint; letter tiles |
| Navy | `--night` | `#0A1A4A` | Subtitle strip, choice tray, board |
| Cobalt | `--cobalt` | `#1B4FD8` | YOU DECIDE header, result tag, location pin (scene walls use close cobalts, hue 222 to 228) |
| Teal | `--teal` | `#12B5B0` | Choice B, chapter chip |
| Coral | `--coral` | `#FF6F59` | Choice C |
| Mint | `--mint` | `#8BE5B5` | Learn: language answer card |
| Sky | `--sky` | `#E4EEFF` | Inner thought bubble (pale cobalt tint) |
| Navy ink | `--navy-ink` | `#0C2270` | Text on the thought bubble |
| Paper (cream) | `--paper` | `#FFFCF5` | Location chip, comment card |

Shadow tones: saffron `#B67A1B`, teal `#0B7473`, coral `#B33F2E`, mint `#3A9F73`, cobalt `#102F8C`, paper `#B9B1A0`, sky `#8EA8DE`, navy `#040E30`.

Scene colours (`airport.swift`): floor teal `#0A7C86`, pillars `#14B0B0`, cobalt walls `#1B4FD8`, `#1650BE`, `#3F72EE`, ceiling `#1747A8`, beams `#0A2468`, apron `#0B4A5C`, aircraft cream `#F6EAD3`, left suitcase saffron-orange `#F7A13B`, right suitcase teal `#1FB8A6`, dusk sky from cobalt `#173FB5` through cyan `#35B6C6` to pale saffron `#F3D58C` and coral-orange `#F4875A`.

Every earlier violet hex is gone: `#5B3FB5`, `#2A1763`, `#8FA6FF`, `#E9E4FA`, `#4A2FA8`, `#7A4FD0`, `#120F4A`, `#8C97E8` and the others.

Why the left suitcase is not coral: a coral object darkened by the navy scrim passes through mauve, which reads as purple. Warm-to-navy blends are the main purple risk in this palette, so the scene's warm objects are saffron and teal. Coral lives in the UI (choice C, header tile) on solid fills.

Contrast: every text pair is 5.2:1 or higher (`checks/contrast.txt`). Choice sentences: A 10.0:1, B 7.3:1, C 6.7:1. Subtitle 16.7:1.

## No-purple method and honest limits

Purple here means HSV hue 248 to 335 degrees with saturation 0.20 or more and value 0.20 or more. Cobalt sits at about hue 222 to 228. This is my working definition, and a different threshold would give different counts. Neutral grays, near-blacks and warm colours are outside it.

1. Palette: all source hexes changed. `src/tools/purplecheck.sh` scans every hex in `index.html` and `airport.swift`: 73 colours, 0 flagged.
2. Lighting: the scene fog, ambient light and background were re-tinted (they were a violet cast over everything).
3. Hue guard in the scene render (`airport.swift`): blur and anti-aliasing can blend a warm light and a navy edge into a 1 px mauve line. Pixels in hue 233 to 337 are pulled to cobalt (or desaturated above hue 290). About 17,700 pixels in the background plate and 1,200 in the carousel plate.
4. Hue guard on Fie's cutout (`cutout.swift`): the generated source has a faint violet sheen in the hair highlights (about 0.8% of his pixels, hue 246 to 337). Those are pulled to neutral blue-black. Skin, hoodie, glasses and backpack are not touched. This is a small change to the concept art. It keeps his hair black.
5. Hue guard on the final exports (`src/tools/hueguard.swift`, run by `export.sh`): Chrome's anti-aliasing blends coral edges into navy as 1 px mauve lines (a few hundred pixels per frame, 0.05% of the frame, up to 0.14% of the board). They are pulled to blue or neutral. Near-neutral grays (saturation under 0.17) are left alone, so the hoodie is unchanged. Before this pass the fresh renders had 74 to 3,400 such pixels. After it: 0 in all three PNGs.
6. Removed a soft orange screen-blend glow behind Fie, because screening orange over blue produced a lavender haze. It is now a plain saffron glow.
7. Review-mode safe-area guides were red over blue (which looks purple). They are now amber.

Limits: this is a threshold-based pixel test. It cannot prove that nobody would call a given blue "purple-ish". The deep blues in the ceiling are saturated ultramarine-leaning cobalt (hue about 225 to 232), the closest thing in the pack to the line. The founder should look at the ceiling first. The review board's colour pickers can still produce purple if someone picks it, on purpose, for what-if review. The exports use the defaults.

## Fonts

Bricolage Grotesque (display, weight 800, optical size 96) and Plus Jakarta Sans (body and labels). Both SIL OFL, local copies in `fonts/`, no remote fonts. Both load in Chrome (audited, see [[verification]]).

## Type scale (px on a 1080 wide frame)

| Token | px | Use |
|---|---|---|
| `--fs-display` | 96 | YOU DECIDE |
| `--fs-choice` | 50 | Choice sentence on A, B, C (new in rev 1) |
| `--fs-choice-sub` | 38 | "Tell Fie in the comments." (new in rev 1) |
| `--fs-title` | 58 | Language answer phrase (x1.1) |
| `--fs-chip` | 46 | Day chip, result tag, continuation |
| `--fs-sub` | 50 | Spoken subtitle (thought bubble 46) |
| `--fs-body` | 40 | Comment text |
| `--fs-caption` | 34 | Location chip, helper lines. Smallest allowed in a frame |
| `--fs-lab` | 30 | Board annotations only, never in a story frame |

Smallest text in the choice frame is 38 px. On a 360 px wide phone, choice sentences are about 17 pt and the instruction line about 13 pt. A `--ts` slider in the review board scales all type.

## Safe area (1080 x 1920, essential text)

Top 200 px, bottom 320 px, left 72 px, right 160 px. Text region x 72 to 920, y 200 to 1600. Guides only in review mode (checkbox, or `?guides=1`), never in exports. The audit measured every essential element: none outside, including with the long-sentence stress test on.

## Choice frame vertical budget

| Zone | y range | Note |
|---|---|---|
| Top reserve | 0 to 200 | Platform UI |
| Header | 200 to 343 | Compact, no helper line in the frame |
| Fie's hair, face, neck | about 366 to 908 | No overlay |
| Tray top | 908 | Rounded, cream lip |
| Card A | 960 to 1152 | 192 px |
| Card B | 1174 to 1366 | 192 px |
| Card C | 1388 to 1580 | 192 px, 20 px of slack before 1600 |
| Bottom reserve | 1600 to 1920 | Plain navy |

If real choice sentences need more than three lines at 50 px, the layout has no spare room. Fie would need to shrink or the header would need to go. That is the cost of three equal rows.

## Limitations

- Fie is a flat cutout. He cannot turn, change expression or be lit by the scene. Scene light was tuned to his soft front light.
- Only head, neck and shoulders are in the crop, so **the black shorts and dark sandals from the locked wardrobe are not visible in any frame**. The lock still applies to any full-body frame. The gray hoodie, glasses, thin brows, messy black hair and backpack straps are visible and unchanged. I removed the saturation and contrast filter that rev 0 applied to him in the frames so the hoodie gray is closer to the source.
- The hood edge is cleaner but still slightly stair-stepped when zoomed. The source portrait is 520 px wide, upscaled about 2.3x in total, so face detail is soft at full size.
- The contact shadow on the torso is shading, not geometry. The cut is still a cut.
- The 3D plate is stylised and simple. The depth blur is a uniform post blur, not true depth of field. One camera angle only. The choice frame reuses the plate, shifted.
- The sign shows pictograms only. A readable word like "Arrivals" would need text in the scene.
- Warm objects in the scene are limited (saffron sign, saffron-orange suitcase, a faint peach horizon) because coral and navy blend through mauve. The scene is mostly cool.
- Placeholder wording only. English review is still needed.
- Components board is wide. Zoom in to read.
- Tested in Chrome only. The `pen` CLI was not used (it needs a login).

## Unapproved assumptions

- Vertical 9:16 Reels.
- Airport arrival as the first screen. Not an approved plot. No script exists.
- C is read as "Other suggestion..." where viewers tell Fie their own idea in the comments. The pack invents **no voting rules, counts, percentages, closing times or real viewer comments**. The words "Tell Fie in the comments." are an optional instruction, and whether comments are counted or read is not decided.
- Day chip counts story days. The bible's 11 NOV 2026 anchor is not shown, so no date is invented.
- The comment card is a concept and carries "Example comment / placeholder". A real commenter name needs permission, per the bible.
- No Sayfie logo or watermark in frames.
- The three card colours (saffron, teal, coral) and the cobalt header are proposals for review.

## Biggest risk

**The mismatch between a flat generated 2D Fie and a real 3D room.** It reads well as a still but breaks in motion: he cannot move, turn or emote against a moving camera. If the series is animated, the room is a good start and Fie must be rebuilt as a real model or a layered 2D rig first. New in rev 1: a second, smaller risk. Three equal cards leave no spare vertical room for long sentences, so the real choice text must stay short (three lines of about 25 characters).

## Alternative

**Full 2D layered illustration series.** Fie, set and UI all in one flat chunky 2D style, built in layers so every shot can move. Cheaper to animate and avoids the 2D-in-3D mismatch, but gives up the tactile 3D look. For the choice frame, a smaller alternative is a **side-by-side C**: A and B stacked, C as a narrower tab. That saves 214 px but makes C less equal, which goes against the feedback, so it is not recommended.

## Reproduce

```
zsh src/tools/export.sh --scene    # re-render 3D plates, then the three PNGs (headless Chrome), previous PNGs kept in exports/previous/
zsh src/tools/export.sh            # PNGs only
zsh src/tools/export.sh --scratch  # same, into checks/scratch/export/, no versioning
zsh src/tools/cutout.sh            # rebuild Fie's cutout from the concept sheet
zsh src/tools/audit.sh [stress]    # DOM audit: fonts, safe area, clipping, card geometry, "Option A/B/C" text
zsh src/tools/purplecheck.sh       # no-purple scan of PNGs, assets and source hexes (exit 0 = pass)
```

Approval needed from the founder before any script, animation or publication.
