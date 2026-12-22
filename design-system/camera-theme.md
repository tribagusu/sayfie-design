A proposal to move the two cameras onto Sayfie's own red, green and fonts, with the contrast numbers, the risks and what to check on the iPhone XR before building it.

- Design: page `Proposal - Camera in the theme` in `sayfie-app.pen`
- Pictures: `exports/09-proposal-camera-in-the-theme.png` for the whole page, `exports/09a` to `09g` for each part at 2x
- Rules it follows: [[spec]]
- Status: waiting for the founder. The camera screens on pages 04, 05 and 11 still show the app as it is.

## Recommendation

Take all three changes, and put a darker face behind the microphone and the sentence dots at the same time.

`mint` is darker than the system green, so on its own it is harder to see over most pictures. On our bright test picture with Darkness at 0%, the microphone drops from 2.19:1 to 1.35:1 and the dots from 3.67:1 to 2.27:1. A graphic needs 3:1. With `camBg` at 85% behind them they pass in every case tested, including a pure white wall.

The page shows each state as `Before`, `After` (the three changes only) and, where it matters, `After, with a dark face` (recommended).

## Gilfoyle's review, 2026-12-22

I agree with the red clock, the fonts and the dark face. I would keep the system green instead of `mint`.

On the same dark face over a white wall, the worst case, the system green (`#30D158`) reaches about 5.3:1 and `mint` 3.35:1. Over black it is about 8.8:1. The microphone level and the saved dots are read at arm's length in the middle of a take, so visibility counts for more here than matching the green used elsewhere. I computed this from the colours; it is not drawn on the page and not tested on a phone. The XR check should compare both greens on the dark face.

## Colours

| Part | Now | Proposed |
|---|---|---|
| Face of the recording clock | `.red` | `recFace`, with white words and dot |
| Saved sentence dots | `.green` | `mint` |
| Level inside the microphone icon | `.green` | `mint` |
| Face behind the dots (recommended) | none | `camBg` 85%, solid with Increase Contrast; 16 tall, 8 wider on each side |
| Face of `RecordingChromeButton` (recommended) | black 35% | `camBg` 85%, solid with Increase Contrast |

`RecordingChromeButton` is shared, so Close, the pencil, the camera switch and Listen get the darker face too. That keeps the round buttons alike, and it helps them: a white glyph over a white wall goes from 2.44:1 to 10.97:1. With two cameras on, the face is `camBg` 60% today. It would need the same 85%, because `mint` on 60% over a white wall is only 1.40:1.

## Contrast

WCAG ratios. For the pictures, the value is against the average colour of the pixels behind the part. "White wall" is pure white.

**White words on the clock** need 4.5:1.

| Face | Ratio |
|---|---|
| System red `#FF453A` (now) | 3.41 |
| `rec` `#E1573A` | 3.73 |
| `recFace` `#C94A2F` (proposed) | 4.66 |
| `recFace` with Increase Contrast | 5.89 |

Only `recFace` passes. The clock's words keep these ratios on any picture, because the face is solid.

**Dots and microphone** need 3:1.

| Part and picture | Now | `mint` only | `mint` on the dark face |
|---|---|---|---|
| Dots, bright picture, Darkness 0% | 3.67 | **2.27** | 4.78 |
| Dots, dark picture, Darkness 70% | 7.59 | 4.69 | 5.22 |
| Dots, white wall, Darkness 0% | **2.02** | 3.27 | 3.35 |
| Dots, white wall, Darkness 70% | 4.21 | **2.60** | 4.89 |
| Microphone, bright picture, Darkness 0% | **2.19** | **1.35** | 3.93 |
| Microphone, dark picture, Darkness 70% | 9.41 | 5.81 | 5.33 |
| Microphone, white wall, Darkness 0% | **1.21** | **1.34** | 3.35 |
| Microphone, white wall, Darkness 70% | 6.37 | 3.93 | 4.89 |

Bold means too low. `camBg` needs at least 82% for `mint` to reach 3:1 over white, so 85% is close to the limit. It is also the opacity the tool row uses already.

## Type

| Where | Now | Proposed |
|---|---|---|
| Recording clock: `RecordingView`, `SplitTakeView` | `.subheadline` semibold, monospaced digits | `subheadline`, even digits |
| Microphone line: `CameraReadout` | `.caption`, monospaced digits | `captionMedium`, even digits |
| Caption under the main button: `CameraBottomStack` | `.footnote` semibold, shadow | `footnoteStrong`, same shadow |
| Pager: `SplitTakeScript` | `.footnote` semibold, monospaced digits | `footnoteStrong`, even digits |
| Notices: `RecordingView`, `SplitTakeControls` | `.footnote` | `footnote` |
| `BackupNotice` words | `.footnote` | `footnote` |
| `BackupNotice` Retry | default button | `.edit(.floating, size: .medium)` |
| `JoiningOverlay` title | `.title3` semibold | `headline` |
| `JoiningOverlay` line | `.subheadline` | `subheadlineMedium` |
| `JoiningOverlay` count | `.footnote` semibold, monospaced digits | `footnoteStrong`, even digits |
| `SplitTakeSheets` titles | `.title2` bold | `title2` |
| `SplitTakeSheets` body | default | `body` |
| `SplitTakeSheets` row titles | `.headline` | `bodyStrong` |
| `SplitTakeSheets` row details | `.subheadline`, secondary | `subheadlineMedium`, `camText2` |
| `SplitTakeSheets` tip numbers | `.footnote` bold | `footnoteBold` |
| `SplitTakeSheets` tips | `.footnote`, secondary | `footnote`, `camText2` |
| `SplitTakeSheets` buttons | system buttons | `.edit(.primary)`, `.edit(.text)`, `.edit(.destructive)` |
| No camera, camera failed: `RecordingView`, `SplitTakeView` | `ContentUnavailableView` | `EmptyState`, neutral |

"Even digits" means `.monospacedDigit()` on the theme font. Plus Jakarta Sans has figures of equal width for this. Without them a 1 is about half as wide as a 0, and the clock would shake.

`RecordingChromeButton` and the pager arrows use the system font only to size SF Symbols, so they stay. The script keeps the system font.

## What the records say

No record chose the system font on purpose for the camera's own words. One chose it for the script:

- **0025, the script:** "TEL-4: the system font in white, 32 pt by default, larger if the device says so."
- **0058, the rest of the cameras:** "The cameras keep their tint as it is today, pinned at their roots (`RecordingView`, `SplitTakeView`), and their remaining accents turn saffron in a later round of their own."
- **0058, a warning about small Jakarta:** "Kept as the fallback for body text if the XR shows 13 pt Jakarta reading worse than SF."

## Risks

1. **`mint` without the dark face is a step back.** It is lower than today in six of the eight cases above, and under 3:1 in four. If the founder does not want the dark face, keep the system green.
2. **The quieter red is easier to miss.** `recFace` is darker than the system red. The clock's shape against a mid-grey picture is only about 2:1, so the white words, the dot and the Stop button have to say that it records.
3. **The dark face adds a shape to the picture.** The dots now sit in a pill, where today they float.
4. **Dots that are not saved yet are faint.** White 30% is at most 2.71:1 on the dark face. The pager says the same in words.
5. **Small text may read worse in Jakarta** over a moving picture, as 0058 warns.

Width is not a risk. I measured both fonts: `Sentence 4 of 9` is 96.5 wide in Jakarta and 99.4 in SF, `12:48` is 41.2 and 43.1. Where Jakarta was wider, it was by 2.4 points at most.

## What to check on the iPhone XR

Hold the phone at arm's length, as people do when they record.

1. Stand before a white wall in daylight, with Darkness at 0%, then 70%. Can you see the microphone level move, and count the saved dots?
2. Do the same in a dark room.
3. While recording, can you tell from the corner of your eye that it records? Compare with today's red.
4. Watch the clock from 0:09 to 0:12. The pill must not change width or shake.
5. Read the pager and the caption under the button. If 13 pt Jakarta reads worse than SF, keep SF for those two.
6. Repeat 1 and 3 with Increase Contrast, Bold Text and the largest text size.
7. Turn two cameras on and check the round buttons again.

## Not covered

- `camTint` blue is still on the progress bar, the Split take explainer and the camera sheets. 0058 expects the camera round to replace it. It needs its own decision.
- Notices on the cameras still use `.thinMaterial` and radius 12.
- The ratios come from two test pictures and pure white. A real camera picture moves and changes its exposure, which is why the XR check comes before the build.
