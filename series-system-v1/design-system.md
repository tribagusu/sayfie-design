Rafie Series Design System v1 (lean, PROPOSED): it locks only three things for Episode 1 review. Those are the Day/location chips, spoken captions vs inner-thought captions, and the YOU DECIDE A/B/C choice. It is built on the current option A Rafie art and the approved v4 mouth baseline. Nothing here is approved yet.

# Rafie Series Design System v1

Related: [[brand]], [[approval]] (v4 mouth sample), [[verification]], [[design-notes]] (rafie-series v1 component pack, the direction this reuses), [[product]]

- Date: 2026-11-13. Made by Claude Opus 5.5 (claude-opus-5-5), high effort, chosen by the caller.
- **Status: proposal for founder review.** The only approved inputs are listed in section 1. No storyboard, script, animation or episode was made.
- **One entrypoint for future jobs:** this file, then `index.html` (the editable source) and `src/export.sh` (rebuilds everything).

## 1. What is approved and what is proposed

| Item | Status | Source |
|---|---|---|
| Character look: option A (left) of `face-body-options-v3.png`. No glasses, dark short swept-up hair, gray hoodie, black shorts, dark sandals, backpack, youthful adult proportions | **Current target** (per the brief) | `design/rafie-face-study/face-body-options-v3.png` |
| Mouth: nearly straight resting lips with a slight curve, smiles only on purpose, larger vertical speech opening, closures on M/B/P | **Approved as a sample baseline** (founder, Discord `1570796353947312310`: "ok its better now, we can use it"). This approves the mouth sample only. It is not a production rig and not approval of this system | `design/rafie-talking-sample/v4/approval.md`, `talking-sample-v4.mp4` |
| A/B/C with C = "Other suggestion...", no "Option A/B" headings, no purple | **Founder feedback**, applied in rafie-series v1 rev 1 and kept here | `design/rafie-series/v1/design-notes.md` |
| Palette, type sizes, safe area, the 6 components, voice vs thought rules, the 3 layouts | **Proposed** | this folder |

## 2. Deliverables

| File | Size | What it is |
|---|---|---|
| `system-board.png` | 1080 x 6330 | Review board for a phone (single column, smallest text 28 px). It shows the character inset, the mouth reference crops, the palette, the type scale and the 3 components at real size |
| `opening-layout.png` | 1080 x 1920 | Review layout: DAY 1 + location chip + a 2-line spoken caption marked as a placeholder |
| `thought-layout.png` | 1080 x 1920 | Review layout: a thought cloud by the head and a separate spoken caption at the bottom. Generic placeholder copy |
| `choice-layout.png` | 1080 x 1920 | Review layout: YOU DECIDE, A and B as letter + example sentence, and C "Other suggestion..." as an equal full card |
| `overlays/overlay-{opening,thought,choice}.png` | 1080 x 1920, RGBA | The same UI with no scene or character (transparent), so it can go over any future shot |
| `index.html` + `src/tokens.css` + `src/components.css` | | The editable source for all of the above |

**The three layouts are composition studies, not scene-ready art.** They reuse an existing bust and airport still to test placement, readability and face clearance. Each one carries a small "REVIEW LAYOUT" tag in the bottom reserve. The tag is not part of the system (the overlay PNGs leave it out).

## 3. Palette (no purple)

The fixed Sayfie logo colours (saffron `#F0B449`, ink `#1A1300`, white) are used as is. The series colours are saturated teal, cobalt and saffron, with navy and cream. Coral is optional. There is no violet, lavender or periwinkle (hue 248-335 is off limits).

| Token | Hex | Role |
|---|---|---|
| `--saffron` | `#F0B449` | DAY chip, choice A, the optional "word being spoken" highlight |
| `--teal` | `#12B5B0` | Choice B |
| `--coral` | `#FF6F59` | Choice C. Only on solid UI fills, never on scene objects (coral blended into navy turns mauve) |
| `--cobalt` | `#1B4FD8` | YOU DECIDE header, location pin, thought outline and THINKING tag |
| `--navy` | `#0A1A4A` | Spoken caption strip (94% opacity), choice tray |
| `--cream` | `#FFFCF5` | Location chip (brand "raised paper") |
| `--sky` | `#E4EEFF` | Thought cloud fill (a pale cobalt tint, hue 218) |
| `--navy-ink` | `#0C2270` | Thought text |
| `--ink` | `#1A1300` | Text on saffron, teal and coral; letter tiles |

- Solid offset shadows: saffron `#B67A1B`, teal `#0B7473`, coral `#B33F2E`, cobalt `#102F8C`, cream `#B9B1A0`, sky `#8EA8DE`, navy `#040E30`.
- Every block also has a soft drop shadow.
- The look is solid and tactile: flat fills with a darker edge underneath. No glass, blur panels or glossy gradients.

**Contrast (WCAG ratio, measured in `checks/checks.json`):**

| Text on fill | Ratio |
|---|---|
| Spoken white on the navy strip (worst case: strip over pure white) | 14.2 |
| Saffron word on the strip | 7.7 |
| DAY ink on saffron | 10.0 |
| Location ink on cream | 18.0 |
| Thought text on sky | 12.2 |
| THINKING cobalt on sky | 5.7 |
| YOU DECIDE white on cobalt | 6.7 |
| A ink on saffron | 10.0 |
| B ink on teal | 7.3 |
| C ink on coral | 6.8 |

All pairs are 4.5 or higher.

## 4. Type

Fonts: **Bricolage Grotesque** (headings and display, opsz 96) and **Plus Jakarta Sans** (what people read fast). Both are SIL OFL, local copies are in `fonts/`, and no web fonts are used. The logo is not used in frames (brand rule: no logo on exports).

| Use | Font | Size (px on 1080 wide) | Line height | Max lines |
|---|---|---|---|---|
| YOU DECIDE | Bricolage 800 | 96 | 1.0 | 1 |
| Choice sentence | Bricolage 800 | 50 | 1.08 | 3 |
| C helper line | Jakarta 700 | 38 | 1.2 | 1 |
| Spoken caption | Jakarta 700 | 50 | 1.26 | **2** |
| Inner thought | Bricolage 600 (opsz 48) | 46 | 1.18 | 2 |
| DAY chip | Bricolage 800 | 46 | | 1 |
| Location chip, THINKING tag | Jakarta 700 / 800 | 34 | | 1 (**34 px is the smallest text allowed in a frame**) |

**Length limits.** These were measured in Chrome with the real fonts. The audit is the final check, because letter widths vary.

- **Spoken:** up to **30 characters per line**, 2 lines. A 30-character line fits with 44 px to spare. A 37-character line overflowed during testing and the audit flagged it. Editors break the lines by hand. A caption never wraps to a 3rd line. Split it into the next caption instead.
- **Thought:** up to about **24 characters per line**, 2 lines. One short idea.
- **Choice:** up to **3 lines, about 22 characters per line** (about 65 characters in total). Test sentences of 61 and 64 characters fit in 3 lines at the full 50 px. The type is never shrunk to make text fit.

On a 360 px wide phone, 50 px is about 17 px tall and 34 px is about 11 px tall.

## 5. Layout and safe area

- **Recommended essential-text area on 1080 x 1920: x 72 to 920, y 200 to 1600.** The margins are top 200, bottom 320, left 72 and right 160. They keep text away from the platform's top bar, its right-side buttons and the caption/username area at the bottom.
- **This recommendation is NOT verified against the live Instagram UI.** It was not checked on a device or in the app (no login, no posting). Test it on a real phone before publishing.
- **Guides:** review only. Use `index.html?view=opening&guides=1`, or `checks/review-guides-*.png`. The yellow areas are reserves. The dashed teal box is the face box (brows to chin, ear to ear), which no essential element may overlap.

| Layout | Element | Box (x0-x1, y0-y1) |
|---|---|---|
| opening | DAY chip, location chip | 72-280 and 300-666, y 214-302 |
| | Face box | 236-896, 735-1395 |
| | Spoken caption | centred in 72-920, y 1408-1580 |
| thought | Thought cloud | right edge 920, y 214-437 (dot tail to about y 580) |
| | Face box | 246-883, 750-1387 |
| | Spoken caption | y 1408-1580 |
| choice | YOU DECIDE | 72-920, y 200-344 |
| | Face box | 330-678, 577-924 |
| | Tray | from y 924 |
| | Cards A / B / C | 72-920, y 968-1160 / 1180-1372 / 1392-1584. Each is 848 x 192, gap 20 |

- **Padding:**
  - Spoken strip: 22 / 40 / 24 px, radius 32.
  - Thought cloud: 26 / 44 / 34 px, radius 84, 7 px dotted edge.
  - Choice card: 30 px left, 34 px right, radius 44. The letter tile is 128 px with a 92 px letter.
  - DAY chip: height 88, radius 26.
  - Location chip: height 76, fully rounded.
- **Bottom 320 px:** nothing essential goes there. In the choice layout it is plain navy tray.

## 6. Rules

### Spoken vs thought
- **Spoken** (Rafie says it out loud):
  - Solid navy strip, white Plus Jakarta Sans 700, centred, bottom of the text area (bottom edge at y 1580).
  - Max 2 lines.
  - The mouth moves (approved v4 treatment).
  - Optional: the word being spoken turns saffron, timed to the audio, as in the talking sample.
- **Thought** (inner voice):
  - Sky cloud, dotted cobalt edge, a cloud icon + **THINKING** tag, Bricolage 600 in navy ink.
  - Upper text area, on the side Rafie faces, with the dot tail pointing at his head.
  - Max 2 lines.
  - **The mouth stays at the approved resting line.** If the thought is voiced, it plays as voice-over.
- They differ in five ways: shape, fill (dark vs light), typeface, position and label. Colour is never the only signal.
- **Prefer one at a time.** They may share a beat only for a "says one thing, thinks another" moment. Then speech keeps the bottom strip and the thought stays up by the head, smaller (46 vs 50 px) and lighter.
- Speaker labels for other characters are not designed yet (open decision).

### DAY + location
- Top-left, on the first beat of a new story day or a new place. Then they go away.
- They count story days, never a calendar date.
- Place names are placeholders ("Sydney, arrivals") with no airline or venue marks.

### YOU DECIDE + A/B/C
- Each card is a letter tile + sentence. No "Option A/B/C" heading.
- All three cards are identical in size.
- C is always "Other suggestion..." with the optional helper line "Tell Fie in the comments."
- C is a drawn card, not a platform button: no chevron, no tap cue.
- A and B: one short sentence each. Each must make sense without the other.
- **Participation mechanics are unresolved.** Frames show no votes, counts, percentages, usernames, winners, deadlines or "binding" language. "Tell Fie in the comments" is only an invitation. Whether comments are read or counted is not decided.
- Sample comments: none are designed in v1. The earlier comment card (rafie-series v1) always carries "Example comment / placeholder", and real names need permission. Keep that attribution if it is ever used.

### Component use (only these 6 in v1)
- The 6 components: DAY chip, location chip, spoken caption, thought cloud, YOU DECIDE header, choice card (+ tray).
- Show only what the beat needs. Never show all the UI at once.
- Parked, **not part of v1**: result tag, language-answer card, comment card, continuation marker. They stay in `design/rafie-series/v1` as earlier proposals.

### No-purple edges
- Anti-aliasing coral (or its shadow) into navy creates 1-2 px mauve pixels.
- `src/fringe_guard.py` re-hues those pixels after each export, only inside the UI and its shadows:
  - hue 248-291 goes to 232
  - hue 292-335 goes to 350
  - Saturation and value are kept.
- The header's A/B/C mini tiles sit on an ink tray, so coral never touches cobalt.
- Reused artwork outside the UI is not altered. The checks report its few borderline dark hair pixels separately.

## 7. Character provenance and asset map (use only these)

| Path (in this folder) | Copied from | What it is |
|---|---|---|
| `assets/rafie-A-bust-4x-v4restline.png` | `rafie-talking-sample/v4/assets/tex-bust-4x-v4.png` (byte-identical) | Option A face-and-shoulders inset from `face-body-options-v3.png`, cut out in `rafie-animation-sample`, with the v4 resting-lip repair. **4x upscale of a 263 x 406 px source.** |
| `assets/bg-arrivals-mid.png`, `assets/bg-arrivals-soft.png` | `rafie-talking-sample/v4/assets/tex-bg-mid.png` / `tex-bg-soft.png` (byte-identical) | The v4 shot 1 / shot 2 airport plates (blurred) |
| `assets/ref/mouth-rest-f084.png`, `mouth-smile-f299.png`, `mouth-open-f040.png` | Frames 84, 299 and 40 of `talking-sample-v4.mp4` (`src/refs.sh`) | **Reference crops** of the approved mouth: rest ("Sydney!" pause), deliberate sheepish smile, speech opening |
| `assets/ref/rafie-A-fullbody-v3crop.png` | Left figure of `face-body-options-v3.png` (`src/refs.sh`) | Identity and wardrobe reference. Its painted closed smile predates the v4 rest line; follow the v4 mouth |
| `fonts/` | `rafie-series/v1/fonts/` | Bricolage Grotesque, Plus Jakarta Sans, OFL licences |

**About the background.**
- The airport plate comes from `rafie-animation-test/v2/01-arrivals.png`, an image-generated still.
- The older Rafie, who wore glasses, was patched out of it in `rafie-animation-sample`.
- A faint patched area remains low on the left of the floor. All three layouts hide it behind the character or the tray.
- It is 941 x 1672, shown at 1.15x.

**Do NOT use (old or superseded look, ambiguous):**
- `rafie-3d/concepts/rafie-character-sheet-v4.png` and `rafie-series/v1/assets/fie-cutout.png`: glasses, old face.
- `rafie-animation-test/v2/*.png` raw: they contain the old glasses Rafie.
- `rafie-face-study/face-comparison-v1.png` (glasses) and `no-glasses-dark-hair-v2.png`: studies, not the target.
- `rafie-talking-sample/v4/assets/rafie-A-bust.png` and `tex-bust-4x.png`: the old painted smile crescent, superseded by `tex-bust-4x-v4.png`.
- Any cap, T-shirt, chibi or procedural (code-drawn) Rafie.

**Resolution.**
- The bust is shown at 4.26x the source pixels (opening), 4.11x (thought) and 2.24x (choice).
- Upscaling does not create detail. Faces are soft at full size and fine at phone size.
- The source matte leaves a faint light fringe on the hair and hoodie edges.
- The bust texture has hard crops at the sides and bottom. The opening and thought layouts therefore use a bust wider than the frame, and the choice tray covers the bottom crop. That forces close framings: one bust asset cannot make a medium or wide shot.

## 8. Voice workflow (ElevenLabs, founder-run)

1. Each approved line gets a **line ID**, for example `E01-L014` (episode, line). Thoughts use a suffix, for example `E01-L015-T`. The same ID goes on the caption text in the script sheet.
2. **The founder generates the audio in their own ElevenLabs account** and supplies one file per line ID, for example `E01-L014.wav`.
   - Preferred: WAV, 48 kHz, mono, no music, about 0.1 s of silence at each end.
   - Claude jobs never log in to ElevenLabs or handle its keys.
3. Production reads that file:
   - local Whisper word timings, then the existing v4 lip-sync track (`rafie-talking-sample/v4/src/lipsync.py`), then caption timing.
   - Thought lines (`-T`) play as voice-over with the mouth at rest.
4. **The macOS stock voice (Daniel) used in the talking samples is a placeholder.** It is never used in a final episode. If the founder has not supplied a line yet, the cut must be labelled as a placeholder.
5. If a line's wording changes, it needs new audio under a new version (`E01-L014-v2.wav`). Captions must match the audio word for word.

## 9. Shot feasibility (honest limits)

- **What the current method supports.** The approved 2.5D image puppet on the bust can do:
  - small head turns, tilts and nods
  - eye direction, blinks and brows
  - the approved mouth (rest, deliberate smile, speech)
  - breathing
  - slow camera push-ins on a still background
- **What it does not support:**
  - large head turns or profile views
  - walking or any full-body action
  - hands or gestures
  - changing clothes or props
  - different camera angles of the same room
  - new rooms (each needs new background art)
- **Do not promise turns, walks or wide shots** in a storyboard until there is new art or a real rig. The full-body option A image is one static generated pose with a face too small to animate.
- Close and medium-close shots on the bust are the safe base for Episode 1.

## 10. Reproduce

```
zsh src/export.sh    # renders every PNG, overlay, stress test, guide view, phone preview and audit, then runs src/checks.py
zsh src/refs.sh      # rebuilds the reference crops from talking-sample-v4.mp4 and face-body-options-v3.png
node src/render.mjs <opening|thought|choice|board> out.png [--overlay] [--stress] [--guides] [--audit out.json]
```

- Tools: local Chrome 157 (headless, DevTools protocol on localhost), Node 26, ffmpeg 9.
- `checks.py` and `fringe_guard.py` need numpy and scipy. They run on the existing `mlx-whisper` pipx venv Python (`PY=` overrides it). Nothing was installed.
- **To edit:**
  - colours and sizes: `src/tokens.css`
  - component shapes: `src/components.css`
  - copy and placement: `index.html`
  - review in a browser: open `index.html` with no parameters (it has guide and stress toggles)

## 11. Open decisions for the founder

1. Approve or change the palette roles, the type sizes and the 6 components.
2. Spoken caption style: the navy strip (proposed here) vs the strip-less white captions with a saffron active word used in the talking sample. The strip is proposed for readability on busy scenes. The saffron active word is kept as an option.
3. Thought label wording: "THINKING" (proposed; rafie-series v1 used "THINKS").
4. Whether a thought and a spoken line may ever share a beat, or strictly one at a time.
5. Participation mechanics: how A/B/C answers are collected, read or counted, and whether to keep "Tell Fie in the comments."
6. Speaker labels for characters other than Rafie.
7. The safe area on a real phone with the live Instagram UI.
8. Location naming style (for example "Sydney, arrivals").
9. Art for any shot beyond a bust close-up.
