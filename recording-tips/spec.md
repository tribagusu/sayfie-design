Recording tips UI spec (2026-11-30): before the first Full take, one flow of two tips on one card, Distance (1 of 2) then the Thumb scroll tutorial as built (2 of 2), over a darker scrim (black 90%, was 77%), shown once per install.

**Status: proposed, waiting for the founder's approval.** Drawn as HTML mockups rendered to PNG with headless Chrome (pen.dev retired 2026-11-23). Nothing in `repo/` changed.

# Recording tips - spec for engineers

Related: [[brand]], `design/camera-tools/` [[spec]] (the record screen's geometry), `design/confirm-panel/` (the same mockup method), record `0030-the-thumb-tutorial.md`, SAYFIE.md TEL-14 and TEL-15.

---

## 1. Files

| What | Where |
|---|---|
| Exports (single phones at 3x, boards at 2x) | `design/recording-tips/exports/*.png` |
| Tokens, type scale (Large, xxxLarge, AX5), record screen behind, scrim, card, drawings, marks | `mockup/lib.mjs` |
| Screens, contrast pairs | `mockup/screens.mjs` |
| Rebuild: `node design/recording-tips/mockup/build.mjs [id-prefix]` | `mockup/build.mjs`, `style.css`, `html/` |
| SF Symbols, checked to exist and rendered: `swift design/recording-tips/mockup/symbols.swift` | `mockup/assets/symbols/` |

Read from the app (tf-main): `ThumbTutorial.swift`, `RecordingThumbTutorial.swift`, `ThumbTutorialRule.swift`, `ThumbKnob.swift`, `RecordingThumbKnob.swift`, `ThumbKnobRule.swift`, `Theme.swift`, `Theme+Type.swift`, `EditButtonStyle.swift`, the colour sets. Reference only: the prototype's `RecordingTips.swift`.

## 2. Exports

| # | File | Shows |
|---|---|---|
| 00 | `00-board.png` | Every state on one page |
| 01 | `01-step1-distance-393.png` | Step 1, Distance, 393 x 852 |
| 02 | `02-step2-thumb-393.png` | Step 2, Thumb scroll, the knob lit through the hole, the demo thumb mid-slide |
| 02b | `02b-step2-thumb-reduce-motion-393.png` | Step 2 with Reduce Motion: no demo thumb |
| 03 | `03-scrim-077-vs-090.png` | Today's 77% against the proposed 90%, both steps, with the measured contrast |
| 04 | `04-step1-distance-se-375.png` | Step 1 on the iPhone SE (375 x 667) |
| 05 | `05-step2-thumb-se-375.png` | Step 2 on the SE: the new "short" fit, nothing scrolls |
| 06 | `06-distance-only-landscape-852.png` | Landscape: no knob, so Distance alone, two columns, "Got it" |
| 07a, 07b | `07a-...-ax5-393.png`, `07b-...-scrolled.png` | Step 1 at AX5: the words scroll, Next stays pinned; top and end |
| 08 | `08-step2-thumb-ax5-393.png` | Step 2 at AX5: the words scroll, Got it pinned, the marks capped at xxxLarge |
| 09 | `09-distance-only-393.png` | Distance alone in portrait (the thumb tutorial already seen, e.g. the founder's own phone) |
| 10 | `10-anatomy-and-voiceover.png` | Sizes, tokens, VoiceOver order and card contrast |

---

## 3. Flow

```mermaid
flowchart TD
    R[Full take reaches ready] --> S{RecordingTipsRule.steps}
    S -->|empty| N[nothing shows]
    S -->|distance + thumb| A["Step 1 Distance, '1 of 2', Next"]
    A -->|Next: distanceTipSeen = true| B["Step 2 Thumb scroll, '2 of 2', Got it"]
    B -->|Got it: thumbTutorialSeen = true| N
    S -->|distance only| C["Distance, no step count, Got it"]
    C -->|Got it: distanceTipSeen = true| N
    S -->|thumb only| D["Thumb scroll, no step count, Got it (today's case)"]
    D -->|Got it: thumbTutorialSeen = true| N
```

- **Which steps.** Worked out once, when the overlay appears in `ready` on Full take: Distance if `distanceTipSeen` is false; Thumb scroll if `thumbTutorialSeen` is false **and** the knob is on screen (Thumb scroll on, portrait). The list is kept for that showing, so "1 of 2" and "2 of 2" stay right after Next writes the first flag.
- **Step count** shows only when the showing has two steps. With one step the eyebrow has no count and the button says "Got it".
- **Each flag is written when its step is left** (Next for Distance, Got it for Thumb scroll), so a user who leaves the app on step 2 sees only step 2 next time.
- **Only the button moves on.** No tap on the scrim, no swipe, no other way out (TEL-14's "only Got it closes it", now for both steps). Record stays under the scrim, so the countdown cannot start until the last step closes.
- **Double tap guard.** Next and Got it sit in the same place, so a tap on the button within 0.5 s of a step change is ignored. Without it a double tap on Next skips the thumb tutorial for good.
- **Turning sideways on step 2** hides the knob, so step 2 hides with it, unwritten, as today; back in portrait it shows again, alone.
- **Landscape on first visit:** the knob is not there, so Distance shows alone; the thumb tutorial waits for portrait, as today.
- **Existing installs** (thumb tutorial already seen) get the Distance tip once, alone.
- Full take only. Split take shows the knob only while a clip records, so its tutorial never reaches `ready` (open question 2).

### Contract (proposed)

```swift
// Settings, added (key teleprompter.distanceTipSeen, default false; DebugReset clears it with thumbTutorialSeen)
var distanceTipSeen: Bool

enum RecordingTip: Equatable { case distance, thumbScroll }
enum RecordingTipsRule {
    /// Empty unless stage == .ready; distance first.
    static func steps(stage: RecordingStage, distanceSeen: Bool, thumbSeen: Bool, knobVisible: Bool) -> [RecordingTip]
}
```

`RecordingThumbTutorial` becomes `RecordingTips`; `ThumbTutorialRule` is replaced by `RecordingTipsRule` (package tests for the cases above). `ThumbTutorial`'s marks, demonstration and `putBack` stay as built.

---

## 4. Scrim

- **Black 90%**, was 77%. New colour set `tipScrim`: #000000, alpha 0.90 (record 0058: no colour in Swift). The 0.77 literal in `ThumbTutorial` goes.
- Why 0.90: the founder asked for the camera to step back. At 0.90 the script behind the card falls from 1.74 : 1 to 1.16 : 1 and the brightest wall of the picture from 1.15 to 1.06 : 1 against black, so the screen reads as "dark, with something behind". The knob's outline in the hole gains (11.60 to 12.66 : 1 against the scrim beside it), and the card's hairline edge gains (1.72 to 1.88). Not 1.0: a faint camera keeps the user oriented ("this is the record screen") and keeps the hole reading as a window onto it.
- What 0.90 costs: the demonstration moves the real script, and it is now barely visible. It was mostly under the card already (the card covers the script box on every phone), so the cue that remains is the thumb and the knob's tick.
- **Step 1: no hole.** Everything is under the scrim, the knob too, and nothing behind it takes a touch.
- **Step 2: the hole at the knob's frame** (`ThumbKnob.touchSize` 88 x 120, the frame the overlay already gets), even-odd, corner = half the width, as `Scrim` does. The knob stays live in it.
- **Opening the hole on Next:** draw `Scrim(hole: knob)` always, and on step 1 a black 90% capsule exactly filling the hole (with its own content shape, so it blocks the knob). On Next the patch fades 1 to 0 over 0.25 s with the ring and the marks, then stops hit testing. No double darkening, because the patch covers only the hole.
- Increase Contrast: unchanged (the scrim is already near black).

## 5. The card (both steps)

| Part | Value |
|---|---|
| Frame | x: centred; width min(screen width - 48, 360) (345 on 393, 327 on the SE) |
| Top | **top inset + 12** (71 on 393, 32 on the SE). Was max(top, 48) + 26: Close and the microphone are under the scrim, so the card no longer clears them, which buys step 2 the room it lacked |
| Bottom limit | Step 1: 24 above the bottom inset. Step 2: 52 above the knob's frame, as built (room for "Hold to stop the scroll") |
| Face | `camBg`, opaque, radius `Theme.radius` 8, 1 pt `camLine` inner border. Was white 9% at 96%, radius 20 |
| Padding | 20 at the sides and top; the footer 16 above the button, 20 below |
| Eyebrow row | topic `.caption` (Jakarta 700 12) `accent`, tracking 0.8; trailing "1 of 2" `.captionMedium` `camText2`; wraps under the topic when they do not fit (AX sizes) |
| Title | `.headline` (Bricolage 600 20) `camText` |
| Body | `.subheadlineMedium` `camText2` |
| Button | `.edit(.primary)`, `.large`: 44 tall, full width of the card, `accent` face, `accentInk` words. "Next" or "Got it". Pinned under the words, never inside the scroll |
| Overflow | The words scroll; the button does not. While they overflow, a 1 pt `camLine` hairline sits over the footer and the scroll indicator shows |
| Step change | Card height animates and the content cross-fades, 0.25 s ease in out. Reduce Motion: cross-fade only, the height jumps |
| Appear | Fades in 0.2 s, as today |

Accent: the card, the ring and the marks move from `camTint` (system blue) to `accent`, so the tips match the camera tools (open tile, slider fill) and the rest of the dark app. The record screen's `.tint(Theme.camTint)` is untouched.

### Step 1, Distance

- Eyebrow "GOOD DISTANCE" (the founder's edit, 2026-11-30; the mockups still say "DISTANCE"); title "Hold your phone with your arm straight".
- **Two panels**, side by side, 8 apart (at accessibility sizes, stacked). Each: padding 10, radius 8, the drawing (72 tall, 56 in the compact fit), 8, then a label row (glyph at footnote size + 1, 5 apart, `.footnoteBold` `camText`) and the detail (`.captionMedium` `camText2`).
  - **Not like this:** no face, 1 pt `camLine` border; `xmark.circle` in `camText2`; "Too close" / "Your eyes move down to read".
  - **Do this:** `accent` at 12% face, 1.5 pt `accent` at 70% border; `checkmark.circle` in `accent`; "Arm straight" / "Your eyes don’t move much".
- Body: "When the phone is farther away, your eyes move less. Viewers see you talking, not reading."
- Fits (a `ViewThatFits` as step 2 has): roomy (drawing 72, gaps 14), compact (drawing 56, gaps 10), then the words scroll.
- **Landscape:** width min(560, safe width - 48), centred in the safe area; two columns 20 apart: eyebrow, title and body on the left (flex 1), the panels on the right (flex 1.25, drawing 64); the button full width underneath.

### The drawings (a SwiftUI `Canvas` or `Shape`s, drawn in a 124 x 76 box, aspect-fit)

The improvement on the prototype's eye and cone: a head in profile, an arm, and the phone, with the **wedge between the lens and the marker's line**, which is how far the eyes move to read. Same head, same phone in both; only the distance changes, so the wedge does the talking.

| Element | Geometry (in the 124 x 76 box) | Colour |
|---|---|---|
| Shoulders | path from (6,76) up to y 56, centre x 23 | white 22% |
| Head | profile path (see `distanceDrawing` in `lib.mjs`), about x 8 to 35, y 18 to 50 | white 22% fill, white 80% 1.4 stroke |
| Eye | circle (23, 35) r 2.3 | white |
| Phone | rect 20 x 44 at x P, y 9, radius 4 (P = 40 close, 100 far) | fill #111, stroke white 1.8 |
| Lens | circle (P + 10, 15) r 1.9 | white close, `accent` far |
| Marker line | triangle at (P + 3, 29) in `accent`, then a white bar 9 x 1.8; two grey bars below (white 45%) 5 apart | |
| Wedge | triangle eye, (P + 9, 15), (P + 5, 29); stroke 1.2 | close: white 16% fill, white 55% stroke; far: `accent` 32% fill, `accent` stroke |
| Arm | stroke 5, round cap, white 55%: close bends up to the phone, far reaches out to it | |

The wedge opens about 24 degrees close against 10 far, an exaggeration of TEL-15's 6 against 2 so it reads at this size. The drawing is `accessibilityHidden`; the panel carries the words.

### Step 2, Thumb scroll (the existing tutorial in the new card)

Words unchanged (record 0030): "THUMB SCROLL"; "Move the script with your thumb"; the four steps; the note; "Or try it on the knob now"; "Got it". Changes:

- The shell, type and colours of section 5 (theme fonts: steps `.subheadlineMedium` `camText2`, note `.captionMedium` `camText2`, hint `.footnoteStrong` `camText2` with an `arrow.down` in `accent` before it).
- Step icons: 30 pt `camControl` disc, glyph 14 semibold in `accent`.
- The hint moves out of the footer into the words, last line; the footer holds only the button.
- **Fits** (`ViewThatFits`, in order): roomy (gaps 14 and 12) / compact (10 and 6) / compact without the note / **short, new**: the title, only the last step ("Let go, and the scroll carries on from there.") and the hint, because the marks round the knob already say hold, slide up and slide down / finally the full compact words in a scroll view, with the button pinned.
  - 393 x 852: compact fits (card 394 of 399).
  - SE: short fits (251 of 279); today the SE shows one step and scrolls.
  - AX sizes: the scroll.
- Marks round the knob as built, recoloured: the ring 2 pt `accent` at the knob's frame; "Hold to stop the scroll" pill (white 10%, `hand.raised` in `accent`, `.captionStrong`) centred 24 above the frame; "Slide up / to read ahead" and "Slide down / to go back" 78 out from each side (`.subheadlineBold` and `.captionMedium` `camText2`, arrows in `accent`). Capped at `.xxxLarge` (`dynamicTypeSize(...DynamicTypeSize.xxxLarge)`): they live in fixed geometry around a fixed-size knob, and the card says the same words at full size.
- Demonstration unchanged. With Reduce Motion it is not drawn and nothing moves, as today.

---

## 6. States

| State | What happens | Export |
|---|---|---|
| 393 x 852 portrait | Step 1 roomy; step 2 compact | 01, 02 |
| SE 375 x 667 | Step 1 roomy (card 416 tall, ends at y 448, over the dimmed knob, which is fine on step 1); step 2 short | 04, 05 |
| Landscape | Distance alone, two columns; thumb step waits for portrait | 06 |
| AX1 to AX5 | Panels stack; the words scroll with indicator and hairline; the button pinned; step 2's marks capped at xxxLarge | 07a, 07b, 08 |
| Bold Text | The theme fonts step up a weight, as everywhere | |
| Reduce Motion | No demo thumb; step change and appear are fades only | 02b |
| Increase Contrast | `accent` takes its high-contrast value from the asset; nothing else changes | |
| Thumb scroll off | No knob, so Distance alone | 09 |
| Thumb tutorial already seen | Distance alone, once | 09 |

## 7. Accessibility

- The overlay is modal (`.accessibilityAddTraits(.isModal)`); the camera and chrome under it are out of VoiceOver's reach, except the knob on step 2 (live, as today).
- Order, step 1: (1) eyebrow as one element, "Good distance, tip 1 of 2" (with one step: "Good distance"); (2) title, `.isHeader`, focused on appear; (3) "Not like this: Too close. Your eyes move down to read."; (4) "Do this: Arm's length. Your eyes don’t move much."; (5) body; (6) "Next".
- Order, step 2: (1) "Thumb scroll, tip 2 of 2"; (2) title, `.isHeader`, focused when the step changes (`AccessibilityFocusState`); (3) the four steps; (4) note; (5) hint; (6) "Got it"; (7) the knob.
- Each panel is one element (`children: .ignore`) with the labels above; the drawing is hidden.
- The pill and side labels round the knob are hidden from VoiceOver (the card says the same words); today they are read, twice over.
- The VoiceOver escape gesture does nothing, as "only the button closes it" holds for everyone; the button is always on screen.
- Targets: the button 44 tall, full width.

Contrast on the card (WCAG, composited; from `build.mjs`):

```
17.40  camText on camBg                 title, panel titles
11.16  camText2 on camBg                body, steps, "1 of 2"
 9.39  accent on camBg                  eyebrow
 8.54  accentInk on accent              Next, Got it
 9.15  camText2 on the Do-this face     detail under "Arm straight"
 5.32  accent on camControl over camBg  step icons (needs 3)
 5.22  accent 70% outline vs camBg      Do-this border (needs 3)
 1.64  camLine vs camBg                 Not-this border (information; its words identify it)
```

## 8. Copy (final, English)

- Step 1: "GOOD DISTANCE" · "1 of 2" · "Hold your phone with your arm straight" · "Too close" · "Your eyes move down to read" · "Arm straight" · "Your eyes don’t move much" · "When the phone is farther away, your eyes move less. Viewers see you talking, not reading." · "Next" (or "Got it" when alone).
- Step 2: unchanged from record 0030, plus "2 of 2".
- VoiceOver: "tip 1 of 2", "Not like this:", "Do this:".
- Apostrophes are typographic (U+2019). No em or en dash anywhere.

## 9. Open questions

1. **Should the darker scrim stay at 0.90 or go further?** 0.90 is my pick; the comparison (export 03) is for the founder's eye on the XR. 0.95 would hide the camera almost fully.
2. **Split take:** should the Distance tip also show before the first Split take? Distance matters there as much, but its knob shows only while a clip records, so its flow would be Distance alone.
3. **"Show tips again" in More (Camera settings):** still open from record 0030; with two tips now it has more reason to exist.
4. **Restyling step 2** (camBg card, radius 8, theme fonts, accent instead of `camTint`) goes beyond what was asked; one card for both steps needs one look. Keep the blue if the camera's blue is meant to stay.
5. Is the step 2 short fit on the SE acceptable, dropping three of the four steps from the card when the marks say them?

## Approved

Approved by the founder on 2026-11-30, with the eyebrow changed to "GOOD DISTANCE". Answers to the open questions (Gilfoyle's, accepted with the approval): the scrim at 0.90; the Distance tip also before the first Split take, once per install on whichever camera opens first; no "Show tips again" row yet (Debug's Reset covers testing); step 2 restyled to match step 1; the SE's short fit as designed.


## Copy change (2026-11-30)

The founder asked for simpler words for non-native speakers: the title "Hold your phone with your arm straight", the panels "Arm straight" / "Your eyes don’t move much" and "Your eyes move down to read", and the body "When the phone is farther away, your eyes move less. Viewers see you talking, not reading." Approved: "ok".
