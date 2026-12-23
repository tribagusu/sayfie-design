Design delta for the Split take round 9 walk fixes: the saved panel keeps its two rows and never covers the pager and dots (the sentence box gives way instead), the main button turns brand saffron #F0B449 when the take will replace a recorded sentence, and the sentence player loses its Record again button.

# Split take walk fixes - spec for engineers

Related: [[split-take-review spec]] (`design/split-take-review/spec.md`, the round 9 design this changes), [[split-take spec]] (`design/split-take/spec.md`), [[brand]] (`marketing/brand/brand.md`, saffron), `sayfie-app/Sayfie/Features/SplitTake/SplitTakeGuidance.swift`, `SplitTakeControls.swift`, `SplitTakeScript.swift`, `SentencePlayerView.swift`, `SplitTakeModel.swift`, `Sayfie/Features/Recording/CameraBottomStack.swift`, `RecordingView.swift` (`recordingMainButton`), `SayfieCore/.../ScriptBoxMetrics.swift`, `SplitTakeCopy.swift`.

Founder decisions of 2026-10-14 that this design implements and does not reopen: (1) the saved panel is [Play N][Redo N] over [Finish with N sentences], the old words panel [Play N][Keep it] over Finish, and the box above gives way so the panel never covers the pager and dots; (2) Record again and the Pause of a retake are saffron, everything else stays red, the clock badge stays red, Full take is unchanged; (3) the player has no Record again: Pause / Play / Replay in the centre, Close on the right, nothing on the left.

## Files

| What | Path |
|---|---|
| Design file (pen.dev CLI, new, drawn from scratch; no other .pen was opened, copied or saved) | `design/split-take-walk-fixes/split-take-walk-fixes.pen` |
| Camera stand-in (a byte-for-byte copy of `design/split-take/images/camera-front.png`) | `images/camera-front.png` |
| Colour-blind renders of the colour board's tiles (generated, see "How the colour board was made") | `images/cvd/*.png` |
| 1. Saved panel: sentence 5 shown, pager and dots above the panel, [Play 4][Redo 4] / [Finish with 4 sentences], Resume red | `exports/01-saved-panel.png` |
| 2. Back on sentence 4 (recorded) with the left arrow: Record again in saffron, [Play 4] + [Finish with 4 sentences] in one row | `exports/02-record-again.png` |
| 3. Recording sentence 4 again: Pause in saffron, clock badge red, knob 64 pt above the controls | `exports/03-retake-recording.png` |
| 4. Screen 1 on iPhone 17e (390 x 844) | `exports/04-saved-panel-17e.png` |
| 5. Player, sentence 4 playing, no Record again | `exports/05-player-playing.png` |
| 6. Player, sentence 4 played to the end (Replay) | `exports/06-player-ended.png` |
| 7. Colour board: red and saffron on dark and bright previews, contrast numbers, deuteranopia and protanopia | `exports/07-colour-board.png` |

### How to read the mockups

- Same conventions as round 9: 414 x 896 pt (XR) and 390 x 844 pt (17e), exported at 2x, Inter standing in for SF Pro (SF's caption line is 2 pt taller, so in the build everything above the controls sits 2 pt higher than drawn), lucide icons standing in for SF Symbols.
- The preview is the stand-in photo under the default Darkness (black 60%). The player shows it undimmed, standing for the clip.
- Screens 1 to 4 draw the **worst case for the bug**: a sentence box the user made as tall as it goes (the box size is shared with Full take, `settings.scriptBoxSize`, where there is no pager, so a box made tall there arrives tall here). A box of the standard size has more room and does not move.
- The main button's shadow (`.shadow(radius: 4)`, black 33%) is drawn as a 4 pt blur of the symbol's shape.
- Everything not mentioned here is as built and as in `design/split-take-review/spec.md`.

---

## 1. The saved panel and the box (screens 1, 2, 4)

### What went wrong in the build

The guidance panel shares the bottom stack with the knob slot, and the script region above (a `GeometryReader`) is clamped by `ScriptBoxMetrics` to its **whole** height. The pager and dots sit under the box in the same region, so a tall box pushes them 72 pt past the region's bottom, under the panel. The panel itself was proposed less than its height, and `ViewThatFits` (which checks both axes) fell through to the stacked form: Play, Redo and Finish in three rows.

### The rule

1. **The panel always gets its full height.** In `CameraBottomStack`, the guidance keeps its ideal height (`.fixedSize(horizontal: false, vertical: true)`); the script region takes what is left.
2. **Rows decide side by side or stacked on width only.** Every `ViewThatFits` in the panel uses `ViewThatFits(in: .horizontal)`; a short proposed height must never stack a row.
3. **The pager and the dots always have their room.** While not recording, the box is at most the region's height minus **72 pt** (`SplitTakeScript.recordingRoom`: spacing 8 + pager 44 + spacing 8 + dots 12). While recording, the pager and dots leave and the box grows by the same 72 pt, up to the whole region (as built). So a capped box grows to exactly the region when Record is tapped and comes back at Pause.
4. **The cap is a display clamp, never written back** to `settings.scriptBoxSize`: Full take has no pager and keeps the size the user chose. While resizing in Split take, the handle stops at the cap.
5. **The box is the only thing that gives way.** Panel, pager, dots, knob slot and controls keep their sizes. A box smaller than the cap stays as chosen and does not move when panels swap.

```
script region (GeometryReader, takes the rest)
├─ box          height = min(chosen, region - 72)      not recording
│               height = min(chosen + 72, region)      recording (as built)
├─ 8
├─ pager 44     hidden while recording
├─ 8
└─ dots 12      hidden while recording
(chrome VStack spacing, 8)
bottom stack
├─ ZStack, height max(184, panel + 16)
│   └─ guidance panel, ideal height, 16 above the controls
└─ controls slot 94 (96 with SF)
```

### Panel arrangement per state

| Panel (as built) | Row 1 | Row 2 |
|---|---|---|
| Saved after Pause ("Sentence 4 is saved. Breathe, then carry on.") | **Play 4, Redo 4**, equal width (each fills half) | **Finish with 4 sentences**, full width |
| Old words | **Play 3, Keep it**, equal width | **Finish with 7 sentences**, full width |
| Finish only, shown sentence recorded (screen 2) | **Play 4** (hugs its label) + **Finish with 4 sentences** (fills), one row | - |
| Finish only, shown sentence not recorded | Finish, full width | - |
| All saved | Play 12 (hugs) + Finish (prominent, fills), one row | - |

- Row 1 always reads Play first. Both rows are 44 pt, 10 pt apart, inside the 14 pt panel padding; the message line sits 12 pt above row 1. Saved panel: **158 pt** drawn.
- Only at accessibility text sizes, or where a row does not fit across, does a row stack (round 9 screen 10, unchanged). The three-row form at default sizes is the bug.

### Measurements (drawn, y from the top of the screen)

| | iPhone XR (414 x 896) | iPhone 17e (390 x 844) |
|---|---|---|
| Safe area | top 44, bottom 862 | top 47, bottom 810 |
| Top row | 60 to 104 | 63 to 107 |
| Script region | 120 to 560 (440) | 123 to 508 (385) |
| Box at the cap (screens 1, 2) | x 143 to 398, **y 120 to 488 (368)** | x 135 to 374, **y 123 to 436 (313)** |
| Pager | 496 to 540 | 444 to 488 |
| Dots row | 548 to 560 | 496 to 508 |
| Knob slot (ZStack) | 568 to 752 | 516 to 700 |
| Saved panel | x 16 to 398, **578 to 736 (158)** | x 16 to 374, **526 to 684 (158)** |
| Gap, dots to panel | **18** (8 spacing + 10 left in the 184 slot) | **18** |
| Row 1 buttons | 2 x 172 wide | 2 x 160 wide |
| Finish-only panel (screen 2) | 664 to 736 (72) | - |
| Controls slot | 752 to 846, main button 171 to 243 | 700 to 794, main button 159 to 231 |
| Recording (screen 3): box | 120 to 560 (440 = 368 + 72) | - |
| Recording: knob touch area | 568 to 688 | - |

- With the old words panel (256 pt on the XR) the slot grows to 272 pt, the region ends at y 472 and the cap is 280 pt: the box shrinks by 88 pt while that panel shows. That is the as-built behaviour of a tall guidance, now with the pager and dots kept.
- iPhone SE (375 x 667), computed, not drawn: saved panel, cap 197 pt; old words panel, cap about 85 pt, which is under one line at the default text size (see open question 3).

---

## 2. Saffron for Record again and the retake's Pause (screens 2, 3, 7)

### Token

| Role | SwiftUI | Value |
|---|---|---|
| Record, Resume, Pause of a new sentence, Full take, clock badge | `.red` (unchanged) | #FF453A drawn (system red, dark) |
| **Record again, Pause of a retake** | **`Color.recordAgain`**, asset catalog colour set `RecordAgain` in `Sayfie/Assets.xcassets` (Xcode generates the symbol) | **#F0B449**, sRGB 240 / 180 / 73 |
| Same, Increase Contrast | `RecordAgain`, High Contrast appearance | **#FFC766** |
| Main button caption | white, as built | #FFFFFF with its shadow |

- **#F0B449 is Sayfie's brand saffron** (`marketing/brand/brand.md`, Accent; the app icon tile). The brand forbids red in the mark, not in the interface, so red stays the recording colour and saffron becomes the "this replaces what you have" colour.
- **Why this value and not a deeper or brighter saffron:** it is twice as light as red (relative luminance 0.516 against 0.258, 1.84 : 1), and that lightness gap is what survives colour blindness: 1.62 : 1 with deuteranopia, 2.40 : 1 with protanopia. The brand's deep saffron #D0913A would be only 1.26 : 1 from red and 1.13 : 1 with deuteranopia, nearly the same olive. A brighter #FFB840 gains little (1.98 : 1) and leaves the brand.
- **One value for Any and Dark.** The camera is always dark: the button sits on the preview and its Darkness veil, never on a system background, so the appearance does not change what it sits on.
- **Increase Contrast** brightens it the way system red brightens to #FF6961; the two stay 1.83 : 1 apart.
- The style is the as-built `recordingMainButton(_:)` with the colour passed in: `record.circle` or `pause.circle.fill`, 72 pt, `.shadow(radius: 4)`. No other change to the symbol.

### When the main button is saffron

| Split take state | Symbol | Caption | Colour |
|---|---|---|---|
| Ready, nothing recorded yet | `record.circle` | Record | red |
| Ready, the shown sentence has no clip, others do | `record.circle` | Resume | red |
| Ready, **the shown sentence has a clip** (saved or old words) | `record.circle` | **Record again** | **saffron** |
| Recording or saving **a sentence that had a complete clip when Record was tapped** | `pause.circle.fill` | Pause | **saffron** |
| Recording or saving a sentence that had none | `pause.circle.fill` | Pause | red |
| Clock badge, any state | | | red, unchanged |
| Full take, any state | | | unchanged (Record and Stop red, Cancel white) |

- Saffron exactly when the caption is Record again, plus the Pause of the take that started from it. Implement as one model property, for example `isRetake`: not recording, `states[currentIndex] != .none` (the caption's own condition); recording or saving, `states[pendingClip.sentenceIndex] != .none`. The sentence's state only changes when the new clip completes (SS-4), so the colour is decided at Record and never flips during the take.
- Paths into a retake: the arrows or a swipe to a recorded sentence (screen 2), Redo N in the saved panel, a carried-on session showing a recorded sentence, an old words sentence. All show Record again in saffron.
- After the retake's Pause: the new clip replaces the old one and the box moves on as built; the main button then follows the table for the sentence now shown. A retake under 0.5 s is dropped and the old clip stays (as built), so the button is Record again again.
- Disabled (critical pressure, under 150 MB) works as built on both colours.

### The colour board, in numbers (`07-colour-board.png`)

WCAG contrast of the button colour against the mean of the preview behind the 72 pt button (WCAG 1.4.11 asks 3 : 1 for the shape of a control):

| Preview | Red | Saffron |
|---|---|---|
| A. Darkness 60% (default), the olive shirt | 3.06 | **5.81** |
| B. Darkness 60% (default), a white wall (the brightest the default allows) | 1.99 | **3.66** |
| C. Darkness 0%, the olive shirt | 1.30 | 1.51 |
| D. Darkness 0%, a white wall in daylight (worst case) | **2.66** | 1.45 |
| A with deuteranopia / protanopia | 3.65 / 2.14 | 6.11 / 5.32 |
| D with deuteranopia / protanopia | 2.23 / 3.81 | 1.38 / 1.59 |

- **At the default Darkness, saffron is the easier of the two to see on any preview**, and it is the only one that keeps 3 : 1 against a white wall.
- **With Darkness at 0% on a bright scene, saffron has less lightness contrast than red.** It stays easy to find by its colour (strong yellow against a neutral wall, an axis protanopia and deuteranopia keep), its shadow and its white caption, the way all white camera chrome depends on Darkness there. See open question 1.
- **Red against saffron:** 1.84 : 1 normal, 1.62 : 1 deuteranopia, 2.40 : 1 protanopia. In the simulations red reads as a dark olive and saffron as a light yellow, so the two stay apart by light and dark, which is what the founder asked for.
- Saffron is close in hue to the old words yellow (#FFD60A, panel title and dots) and, with deuteranopia, to the recorded green of the dots. They never share an element with the main button, and each has its own words or shape; no change proposed.

### How the colour board was made

- Tiles drawn in the .pen (the same button, shadow and caption as the screens), exported at 2x, then simulated with Machado, Oliveira and Fernandes (2009) at full severity, applied in linear sRGB to every pixel; the simulated tiles are the images in `images/cvd/`, placed back on the board. Contrast is measured on the exported pixels (mean relative luminance inside the button's 72 pt circle on a background-only render).
- Darkness is drawn as black 60% over the preview, composited in gamma-encoded sRGB, as SwiftUI's `Color.black.opacity(0.6)` overlay does.

---

## 3. The player without Record again (screens 5, 6)

| Place | Button | Size | Caption |
|---|---|---|---|
| Left | **nothing**: an empty column 90 pt wide keeps the layout | - | - |
| Centre, the main button's place | Play/Pause, white circle, as built | 72 pt, y 752 to 824 | Pause / Play / Replay |
| Right, centred at x 352 | Close, as built | 52 pt, y 772 to 824 | Close |

- Implementation: replace the left `column(SplitTakeCopy.recordAgain)` with `Color.clear.frame(width: 90)` (or keep the `HStack` with an equal spacer), so the centre button stays on the screen's centre line and Close stays at x 352 on every width.
- Everything else as round 9: title and subtitle, words, progress, scrims, ended veil, swipe down and Close, tap on the picture to pause, Magic Tap, escape.
- The way to re-record from here: Close, then the main button (Record again, saffron) or Redo N in the panel. A reflex tap on the big centre button still only pauses.
- **Remove the dead path:** `SplitTakeModel.recordAgainFromPlayer()`, `SplitTakeCopy.recordAgainLabel(index:)` and the tests and UI test steps that only serve them. Keep `SplitTakeCopy.recordAgain`, the main button's caption.
- VoiceOver order in the player: title, subtitle, words, progress, centre button, Close.

---

## Accessibility

| Element | Label | Hint (change in bold) |
|---|---|---|
| Main button, Record again | Record again | **"Records this sentence again. The new recording replaces the old one."** (was "Records this sentence.") |
| Main button, Pause of a retake | Pause | **"Saves this sentence in place of your earlier recording, and shows the next one."** |
| Main button, Pause of a new sentence | Pause | as built ("Saves this sentence and shows the next one.") |
| Panel buttons | as built | as built |

- Colour is never the only signal for Record again: the caption says it. For the Pause of a retake the caption is the same word as a new sentence's Pause (founder decision), so the colour and the VoiceOver hint carry it; the user started that take by tapping Record again or Redo N a moment before.
- Increase Contrast uses the High Contrast value of `RecordAgain`. Reduce Transparency: no change.
- Touch targets unchanged.

## Dynamic Type

- Panel: rows side by side up to xxxLarge on the XR, each row stacking only when it does not fit across (round 9 screen 10 at AX2: 346 pt panel, 16 pt above the controls). The box cap shrinks with the taller panel; the pager and dots keep their room.
- Captions under the main button and in the player: as built, capped at `.accessibility2`, white.

## Responsive behaviour

- **iPhone 17e (390 x 844):** screen 4. Two rows fit (row 1 buttons 160 pt each, Finish 330 pt), the message stays on one line, and the dots end 18 pt above the panel.
- **iPhone XR:** screens 1 to 3, as measured above.
- **Large phones:** more region, a higher cap; nothing else changes.
- **iPhone SE:** the cap applies the same way; see open question 3 for the old words panel.
- **Landscape:** not designed here (TEL-12 is P1); the same rules apply: panel at its ideal height, box first to give way.

---

## Decisions in this design

1. **Saffron = brand #F0B449**, token `recordAgain`, chosen for its lightness gap from red, which is what keeps the two apart for colour-blind users.
2. **One value in light and dark**, a High Contrast variant #FFC766.
3. **The box is the only element that gives way**, capped at the region minus 72 pt, never written back to the shared box size.
4. **The retake colour is decided once, at Record**, from the sentence's state at that moment.
5. **The player's left column stays as an empty 90 pt column**, so nothing else in the player moves.

## Open questions

1. **Darkness 0% on a bright scene** (board column D): saffron is 1.45 : 1 against a white wall, red 2.66 : 1. I recommend accepting it: the default Darkness is where people record, saffron wins there, and at 0% every white control on the camera has the same problem. If the walk finds the saffron ring hard to see with Darkness off, the cheapest fix is a 1 pt black 25% outline around the saffron ring only. Check: Darkness 0%, phone pointed at a white wall, find Record again.
2. **The Pause of a retake is saffron with the same caption as any Pause.** Enough, or should the clock area say "Replacing sentence 4" while it records? I recommend no for now; revisit if the walk shows someone surprised that the old take is gone.
3. **iPhone SE with the old words panel:** the cap leaves about 85 pt, under one line at the default text size. Proposed order of giving way: the box down to one line (top inset + one line + bottom inset, 96 pt at the default size), then the old words panel's "You said: ..." line limited to 2 lines (the words are also in the player). Agree, or is SE out of scope for this round?
4. **Increase Contrast #FFC766:** fine, or keep a single value?

## Noticed while designing (not changed)

- Pressing Redo 4 in the saved panel moves the box to sentence 4, where the main button now turns saffron with Record again: the colour change is the confirmation that Redo did something. No extra design needed.
- The round 9 player's `.disabled` rule for Record again (pressure, storage) disappears with the button.
