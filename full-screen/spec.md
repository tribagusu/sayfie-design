Full-screen view spec for engineers (record 0070, after concept e): the output frame fitted and centred on black, Close (✕) on a scrim disc at the top left, an 88 pt band (a scrubber over the kept range, then the time and a 26 pt play) on a black 55% scrim that fades 3 s into playback, the frame's outline with the controls only, landscape for wide frames, the grow to open, and every size, token, state and timing, drawn in pen.dev on the XR.

# Full screen - spec for engineers

Related: [[brief]] (`design/full-screen/brief.md`), [[ux]] (`design/full-screen/ux.md`: behaviour, states, VoiceOver and every word), the Edit page's [[spec]] (`design/edit-page/spec.md`, round 5: tokens, the component scale, the playback row), the B-Roll [[spec]] (`design/b-roll/spec.md`: the story's pictures).

**How the files split the work.** `ux.md` owns behaviour, states, VoiceOver and words; this file owns what full screen looks like and measures. Where a value is not given here, the Edit page's spec holds.

## Waiting for the founder

Two of ux.md's decisions are drawn as ux.md recommends but **wait for the founder's approval**:

1. **A tap on the picture plays and pauses** (ux.md decision 3, open question 9.1). If the founder chooses the alternative (a tap shows the controls, play only on its button), nothing in these drawings changes except that the picture keeps playing while the controls show, and F2, F4b and F5 stay valid.
2. **Only a wide frame turns with the phone** (decision 4, 9.2): 16:9, or Original of a landscape take. 9:16 and 1:1 stay portrait. If the founder chooses YouTube's model (a wide frame opens in landscape at once), F4a and F4b are still the landscape screens; F3 would no longer appear for a wide frame.

Decided by Gilfoyle on 2026-10-27 and drawn that way: **the Edit page is locked to portrait**, only full screen with a wide frame turns (9.3); **full screen uses the page's `TakePlayer`** (9.4), which has no visual effect.

## Files

| What | Path |
|---|---|
| Design file (pen.dev CLI, headless, built from an empty file by the scripts; no other `.pen` was opened in pen, copied or written) | `design/full-screen/full-screen.pen` |
| The scripts that build it and export the PNGs (`sh design/full-screen/scripts/make.sh`) | `design/full-screen/scripts/` |
| Contrast check for every pair below (`python3 -I design/full-screen/scripts/contrast.py`) | `design/full-screen/scripts/contrast.py` |
| Stand-in pictures, copied from `design/b-roll/images/`: the speaker, the coffee photo, the filmstrip crops | `design/full-screen/images/` |
| 00. Board: the eight screens; the states, Free and the two founder questions; the grow (three frames); the band against the caption margin on a 393 pt iPhone and the XR (3x zooms) with a table for every iPhone; the band in portrait (2x) and landscape with measurements; Close over white, black and a photo (3x and 1x); the glyphs (3x); the scrubber idle, held, disabled and at the end, and the knob at 3x; the timing table. 2844 x 4028 pt | `exports/00-board.png` |
| F1. Portrait, playing, controls hidden: 0:14, B-roll 1 (Full) over the 9:16 frame, the caption on it | `exports/F1-portrait-playing.png` |
| F2. Portrait, paused at 0:24, controls shown: the two-row Banner caption clear of the band | `exports/F2-portrait-paused.png` |
| F3. Portrait, Frame 16:9 at Fit, paused: the outline, the band on black | `exports/F3-portrait-16x9-paused.png` |
| F4a. Landscape, 16:9, playing, controls hidden | `exports/F4a-landscape-playing.png` |
| F4b. Landscape, 16:9, paused: the band over the picture and the caption | `exports/F4b-landscape-paused.png` |
| F5. At the kept end: the last frame held, Play again, the knob at the end | `exports/F5-at-the-end.png` |
| F6. Loading: black frame, the spinner, the scrubber and Play disabled | `exports/F6-loading.png` |
| F7. Couldn't play: the message and Close | `exports/F7-couldnt-play.png` |

### How to read the mockups

- 414 x 896 pt portrait and 896 x 414 pt landscape (iPhone XR), PNG at 2x (the board too: 5688 x 8056). Plus Jakarta Sans; Inter and Bricolage only on the page in the grow's first frames. The glyphs are drawn as SF Symbols' filled shapes (`play.fill`, `pause.fill`), as `PlaybackRow` uses them; `xmark` is two round-capped strokes; `arrow.counterclockwise` is lucide's `rotate-ccw`, which has its shape.
- **The story** (ux.md 1): Take 4, portrait, 1:10 kept, captions on (Banner, size 1.2, Position 93%, the spoken word in saffron), B-roll 1 the coffee photo, Full, 0:12 to 0:17, Pro. The caption words are ux.md's walk; see "Where this differs from ux.md".
- **Captions are laid out exactly as `CaptionMetrics` and `CaptionRenderer` lay them** (font = round(short side x 0.052 x 1.2) px of the frame, rows of `lineHeight + 2 x 0.12 x font`, a per-row band at black 62%, radius 0.22 x font, 6% margins in portrait and 5% in landscape), scaled to the frame on screen. The scripts compute every position from that, so the numbers below are the code's.
- No status bar is drawn on any full-screen frame: it is hidden for the whole visit.

---

## Tokens

**No new theme token.** Full screen uses the Edit page's dark tokens and the one that was waiting for it:

| Token | Value | Where in full screen |
|---|---|---|
| `black` | #000000 | The whole screen, the output frame where the video does not cover it |
| `camText` | white | Close's glyph, the time (both parts), play / pause / play again, the knob, the scrubber's played part, the spinner |
| `camText2` | white 79% | Only the couldn't-play message (on black). **Never in the band**: over a white picture under the scrim it falls to 3.64 : 1 |
| `camText3` | white 45% | The frame's outline (with the controls, frames that are not Original); disabled play, knob and played part while loading |
| `camLine` | white 16% | The disabled scrubber's rail |
| `scrim` | black 55% (#0000008C) | The band's background and Close's disc. The Edit page spec lists it as "not used on the page any more"; full screen is its use |
| `accent` | #F0B449 | **Not used in full screen.** Over a white picture under the scrim it is 2.56 : 1, under the 3 : 1 a state needs. The saffron word in the caption is the look's highlight colour (`CaptionLook.highlight`), not the theme's accent |

**One local value: `scrubRail`, white 30% (#FFFFFF4D)**, the scrubber's unplayed rail. It is a constant of the scrubber view, like the page slider's rail (white 20%, also local, not a token), not a new theme token. Why not an existing one: the rail sits over moving pictures under the scrim, where the page's 20% fades to 1.66 : 1 on black (30%: 2.48) and the rail's end, which shows where the kept range ends, gets lost; `camText3` (45%) already means "disabled" in this view (F6), so the enabled rail cannot use it.

The caption's band (black 62%, `CaptionMetrics.bandAlpha`) and the highlight belong to the video, as on the page.

## Geometry on the XR

### Portrait (414 x 896; safe area top 48, bottom 34)

| Element | Rect or position (pt) | Notes |
|---|---|---|
| Status bar | Hidden | `.statusBarHidden(true)` for the whole visit |
| Output frame 9:16 | 414 x 736 at (0, 80) | Original of a portrait take; width-bound, centred |
| Output frame 1:1 | 414 x 414 at (0, 241) | |
| Output frame 16:9 | 414 x 232.88 at (0, 331.56) | F3 |
| Close, target | 44 x 44 at (16, 48) | The safe area's top left, 16 in |
| Close, disc | 32, at (22, 54), centre (38, 70) | `scrim`; overlaps the 9:16 frame's top by 6, inside the caption's top margin |
| Scrim | (0, 750) to (414, 896) | 0% at 750, 55% at 774, 55% to the bottom (linear over the 24 pt) |
| The band | 774 to 862 (88) | On the safe area's bottom |
| Scrubber row | 774 to 818; target x 16 to 398 (382 x 44) | Rail x 16 to 398, y 795 to 797 (centre 796); the knob's centre travels x 25 to 389 |
| Playback row | 818 to 862 | Time from x 16, vertically centred at 840; play target 44 x 44 at (185, 818), the glyph centred at (207, 840); nothing at the right |
| Home indicator | System, (140, 882) 134 x 5 | Shown with the controls, hidden with them (`persistentSystemOverlays(.hidden)` while the controls are hidden) |
| Caption, default, 9:16 | One row 690.65 to 729.37; two rows 655.00 to 732.05 | Font 25.68 pt, row 38.53. 41.95 above the band |
| Caption, default, 16:9 in portrait | 517.86 to 539.64 | Font 14.45 pt, row 21.67 |
| Caption, default, 1:1 | 568.75 to 607.47 | |

### Landscape (896 x 414; safe area 48 left and right, 21 at the bottom)

| Element | Rect or position (pt) | Notes |
|---|---|---|
| Output frame 16:9 | 736 x 414 at (80, 0) | Height-bound; clear of the side insets; runs under the home indicator's inset |
| Close, target | 44 x 44 at (64, 8) | The safe area's left + 16, y 8 (no top inset in landscape); disc at (70, 14), centre (86, 30) |
| Scrim | (0, 281) to (896, 414) | 0% at 281, 55% at 305 |
| The band | 305 to 393 | x 64 to 832 (the side insets + 16) |
| Scrubber row | 305 to 349; target 768 x 44 | Rail x 64 to 832, centre y 327; the knob's centre travels 73 to 823 |
| Playback row | 349 to 393 | Time from x 64; play centred at (448, 371) |
| Frame outline | x 79 and x 816 (the sides) | Top and bottom fall off the screen |
| Home indicator | System, about (343, 401) 210 x 5 | With the controls |
| Caption, default | 331.20 to 369.92 | Font 25.68 pt. Under the band while it shows (the accepted cost, ux.md decision 3) |

### The rule on every phone

1. **Frame**: fit the output frame's ratio into (screen width) x (screen height minus the top safe inset) in portrait, or (screen width minus both side insets) x (screen height) in landscape; centre it on the screen; in portrait, if its top would be above the top inset, move it down to the inset.
2. **Band**: 88 tall, its bottom on the safe area's bottom, **but at least 8 pt from the screen's bottom** (home-button iPhones have no bottom inset); 16 in from the safe area's sides.
3. **Close**: 44 x 44 at (safe left + 16, max(safe top, 8)).
4. **Scrim**: from the band's top minus 24 to the screen's bottom, full width.

The board computes the table below from this rule (9:16 frame, the two-row caption, controls shown):

```
iPhone                       Frame y, h      Band        Over frame  Margin  At 100%       At 93%        Touches from
SE 2nd, 3rd (375 x 667)      0.17, 666.67    571 to 659  95.83       40.00   covers 55.90  covers 19.79  89.2%
12 to 14, 16e (390 x 844)    75.33, 693.33   722 to 810  46.67       41.60   covers 5.14   clear 32.42   99.1%
15, 16 (393 x 852)           76.67, 698.67   730 to 818  45.33       41.92   covers 3.49   clear 34.36   99.4%
16 Pro (402 x 874)           79.67, 714.67   752 to 840  42.33       42.88   clear 0.47    clear 39.18   never
XR, 11 (414 x 896)           80.00, 736.00   774 to 862  42.00       44.16   clear 2.08    clear 41.95   never
15 Pro Max, 16 Plus (430)    83.78, 764.44   810 to 898  38.22       45.87   clear 7.56    clear 48.97   never
16 Pro Max (440 x 956)       86.89, 782.22   834 to 922  35.11       46.93   clear 11.74   clear 54.11   never
```

"Over frame" is how far the band reaches into the frame; "Margin" is the caption's 6% bottom margin; "At 100%" and "At 93%" are the band against a caption at that Position; "Touches from" is the lowest Position at which the caption reaches the band. **On the 393 pt iPhone asked for in ux.md 8: the band touches a caption only at Position 99.4% or more, by up to 3.5 pt, while paused; the default is 34.4 pt clear.** The 390 pt phones touch from 99.1% by up to 5.1 pt. The SE is the exception (open question 1).

---

## Components

### Close (✕)

| Part | Spec |
|---|---|
| Target | 44 x 44 (geometry above) |
| Disc | 32 circle, `scrim`, centred in the target. Over a white picture the disc reads #737373 and the glyph holds 4.74 : 1; over black the disc does not show |
| Glyph | SF `xmark`, 15 pt, semibold, `camText` |
| States | One state. It never disables, including while loading and in Couldn't play |
| VoiceOver | "Close", button (ux.md 5) |

### The scrubber

The kept range only (REV-7): its start is the first kept frame, its end the last. The target is the whole row inside the gutters; a touch anywhere on it moves the knob there and drags from there.

| State | Rail (unplayed) | Played part | Knob | When |
|---|---|---|---|---|
| Idle | 2 pt, `scrubRail`, radius 1 | 2 pt, `camText`, from the rail's start to the knob's centre | 18, white, shadow black 20% y 2 blur 8 (the page slider's) | Paused, at the end, the first seconds of playing |
| Held | **4 pt**, radius 2 | 4 pt | **24**, same shadow | A finger on the row; 0.15 s to grow, back on release |
| Disabled | 2 pt, `camLine` | 2 pt, `camText3` | 18, `camText3`, no shadow | Loading (F6) |
| At the kept end | As idle | The whole rail | At the end (centre 9 in from the rail's end) | F5 |

- **The knob's centre travels 9 pt in from each end of the rail** (UISlider's inset of half the knob), so the knob never overhangs the gutter. Held keeps the same centre, so the knob grows in place.
- The rail's ends are round (radius half its height). The page's slider is the model; the differences are the colours (white not saffron, ux.md decision 2) and the rail value.
- While held: the picture follows the finger (loose seek while moving, exact on release); playback pauses and resumes on release if it was playing; a light haptic at the kept start and end; the controls stay shown.
- A custom view (the knob, two capsules and a drag gesture) is simpler than restyling `Slider`, which cannot set a held size or a 2 pt rail. VoiceOver: one adjustable element "Position" (ux.md 5).

### The playback row

| Part | Spec |
|---|---|
| Time | "0:24" Jakarta **SemiBold 13** `camText` + " / 1:10" Jakarta **Medium 13** `camText`, tabular (`monospacedDigit()`), at the row's left (x 16 portrait, x 64 landscape), vertically centred. Hidden from VoiceOver (the scrubber's value says it) |
| Play / Pause / Play again | 44 x 44 target centred on the band; SF `play.fill`, `pause.fill`, `arrow.counterclockwise` at **26 pt semibold**, `camText`. Disabled (`camText3`) while loading |
| Right side | Nothing. Close closes |

The page's row uses 12 pt and a 20 pt glyph in 36 pt; full screen's row is 44 tall, so the time is one step up (13, the scale's control-name size) and the glyph 26.

### The scrim

A `LinearGradient` in a rectangle from the band's top minus 24 to the screen's bottom, full width: clear at the top, `scrim` (black 55%) at 24 pt down, `scrim` to the bottom. It fades with the controls. Over a white picture it turns white into #737373, under which every `camText` element holds 4.74 : 1.

### The frame's outline

The Edit page's 1 pt `camText3` outline, **drawn just outside the frame's edge** (a rectangle 2 pt larger than the frame, its 1 pt border on the inside), shown only with the controls and only for a frame that is not Original. Outside, so it never covers a pixel of the picture at true scale, and when the frame fills the width (F3) or the height (F4b) the sides on the screen's edge fall off the screen. It fades with the controls.

### The picture

`FrameStage`'s layers at full size, in this order: black, the take in its frame, the b-roll item on at that time, the caption. **No editing aids**: no thirds, no selection box, no dashed empty area. B-roll is drawn even when full screen opens from the Frame pane. Radius 0. Nothing else is drawn on the picture while the controls are hidden.

### Loading (F6)

The frame black at its shape; **`ProgressView()` with `.controlSize(.large)` and `.tint(.white)`** centred in the frame, shown 0.5 s after loading starts. Close works; the scrubber and Play are disabled; the time reads. The band and scrim show as when paused.

### Couldn't play (F7)

"Couldn't play this take." and "Its video file can't be read." on two lines (a line break between the sentences), Jakarta **Medium 15**, line height 1.4, `camText2`, centred, 300 wide, centred in the frame. Close only: no scrim, no band, no outline. Home indicator shown.

### Status bar and home indicator

The status bar is hidden for the whole visit. The home indicator shows with the controls and hides with them (`persistentSystemOverlays`); the home gesture is never deferred.

## Type

| Role | Font |
|---|---|
| The time's position | Jakarta SemiBold 13, tabular, `camText` |
| The time's total (" / 1:10") | Jakarta Medium 13, tabular, `camText` |
| Couldn't play | Jakarta Medium 15, line height 1.4, `camText2`, centred |
| The caption | The look's (the video's), as on the page; never scales with Dynamic Type |

Dynamic Type: the time grows to AX1, then stays (as the page, ux.md 13.4); at AX1 it is about 17 pt and still fits left of the play target on a 375 pt screen. Glyphs keep their size; the Large Content Viewer shows Close and play on a long press.

## Glyphs (SF Symbols)

| Control | Symbol | Size | Colour |
|---|---|---|---|
| Close | `xmark` | 15 pt semibold, on a 32 pt `scrim` disc | `camText` |
| Play (paused) | `play.fill` | 26 pt semibold | `camText`; `camText3` disabled |
| Pause (playing) | `pause.fill` | 26 pt semibold | `camText` |
| Play again (at the kept end) | `arrow.counterclockwise` | 26 pt semibold | `camText` |
| Loading | `ProgressView` large | System (37 pt) | White |

The glyph swaps with the symbol's replace transition (`.contentTransition(.symbolEffect(.replace))`), a cut with Reduce Motion.

## Motion and timing

| What | Spec |
|---|---|
| Controls hide | 3 s after the last touch while playing; a 0.25 s ease-in-out fade of Close, the band, the scrim, the outline and the home indicator together. A touch on a control restarts the 3 s; a held scrubber keeps them. Never while paused, at the end, or with VoiceOver or Switch Control running. Kept with Reduce Motion (a fade, not a movement) |
| Controls show | 0.25 s fade in, on a tap that pauses, at the end, on an interruption, when VoiceOver or Switch Control turns on |
| Open | The picture grows from its rect on the stage to its full-screen rect in **0.3 s, ease out**; the black fades in round it over the same 0.3 s; then the controls fade in (0.25 s). Drawn on the board: the stage's (75.38, 92, 263.25 x 468), halfway (37.69, 86, 338.63 x 602), full screen (0, 80, 414 x 736) |
| Close | The reverse: the controls fade out over the first 0.15 s while the picture shrinks into the stage in 0.3 s ease in out and the black fades out. **In landscape always a 0.2 s cross-fade** (the page is portrait) |
| Reduce Motion | Open and close are 0.2 s cross-fades with no growth; the swipe down does not move the picture |
| Swipe down | Starts anywhere on the picture (not on the band while it shows). The picture follows the finger and scales linearly to 90% at 200 pt; the black's opacity falls to 50% at 200 pt, showing the page. **Released past 100 pt, or flicked down faster than 800 pt/s**: it closes into the stage from where it is. Otherwise a spring back (response 0.3, damping 0.85). The controls fade out when the drag starts |
| Knob held | 18 to 24 and the rail 2 to 4 in 0.15 s, back on release |
| Spinner | Shows 0.5 s after loading starts |
| Turning the phone | The system's rotation; a cross-fade with Reduce Motion. Time, playing state and whether the controls show are kept |

## States at a glance

| State | Screen | Picture | Close | Band | Scrim | Outline | Home indicator |
|---|---|---|---|---|---|---|---|
| Playing, hidden | F1, F4a | The video | Hidden | Hidden | Hidden | Hidden | Hidden |
| Playing, shown (3 s after opening or a touch) | Board, grow 3 | The video | Shown | Pause | Shown | If not Original | Shown |
| Paused | F2, F3, F4b | The video | Shown | Play | Shown | If not Original | Shown |
| At the kept end | F5 | The last frame, held | Shown | Play again, knob at the end, "1:10 / 1:10" | Shown | If not Original | Shown |
| Loading | F6 | Black frame, spinner | Shown | Disabled, the time reads | Shown | If not Original | Shown |
| Couldn't play | F7 | The message | Shown | None | None | None | Shown |
| Nothing applied | (as F2) | The take, Original | As above | As above | As above | None | As above |
| Free | (as F2, a note) | The frame only: no caption, no b-roll, no music | As above | As above | As above | If not Original | As above |
| VoiceOver or Switch Control | Any | As above | Never hides | Never hides | Never hides | Never hides | Shown |

No PRO mark and no Pro words appear on Free (ux.md 9.3, 9.4).

## Contrast (WCAG 2.x, computed by `scripts/contrast.py`)

The worst case is a pure white picture under the scrim (#737373). The tokens' alphas are their hex bytes (scrim 8C, camText2 C9, camText3 73); ux.md's 4.76 and 3.66 used 55% and 79% exactly.

| Pair | Ratio | Needs |
|---|---|---|
| `camText` (time, Close, play, knob, played part) on the scrim over white | 4.74 | 4.5 |
| `camText` on black (the portrait playback row, Close above the frame) | 21.00 | 4.5 |
| `camText2` on the scrim over white (rejected for the band) | 3.64 | 4.5, fails |
| `accent` on the scrim over white (rejected for the knob and played part) | 2.56 | 3, fails |
| `camText2` on black (the couldn't-play message) | 12.68 | 4.5 |
| `camText3` on black (the frame outline) | 4.43 | 3 |
| Played part against the unplayed `scrubRail`, over white | 2.70 | Decoration: the knob (4.74) and the played part against the background carry the position |
| `scrubRail` on the scrim over white / on black | 1.75 / 2.48 | Decoration |
| Close's disc against a white picture | 4.74 | Decoration (the glyph is the control) |
| Exempt (inactive): `camText3` play, knob, played part on black 4.43; `camLine` disabled rail on black 1.44 | | |

## Responsive behaviour

- **Other phones**: the rule and the table under "Geometry". The band and Close keep their sizes; the scrubber's rail and target stretch with the width.
- **Landscape**: only for a wide frame (16:9, or Original of a landscape take), with the same rows only wider. 9:16 and 1:1 stay portrait whatever the phone does; with Portrait Orientation Lock on nothing turns, and a wide frame stays at its portrait size (still larger than the page's).
- **Dynamic Type**: the time grows to AX1, then stays; glyphs fixed; Large Content Viewer on Close and play.
- **Reduce Motion**: cross-fades for open and close, no movement on the swipe down, the controls' fade kept.
- **VoiceOver and Switch Control**: no visual change except that the controls never hide; order Close, Position, Play (ux.md 5).

## Where this differs from ux.md

| Topic | ux.md | Drawn | Why |
|---|---|---|---|
| Close in landscape | Target at x 56, y 8 | **x 64, y 8** | The same rule as portrait (safe area left + 16), so Close's left edge lines up with the time's (x 64) as it does in portrait (x 16). The disc still sits over the frame's top left corner |
| The frame's outline | The page's 1 pt `camText3` line round the frame | The same line, **just outside the frame's edge** | At true scale it never covers a pixel of the picture, and its sides fall off the screen when the frame fills the width (F3) or height (F4b) |
| The scrubber's held look | Not drawn | Knob 18 to 24, rail 2 to 4 | Shows the finger has it over a moving picture; the knob grows in place |
| The knob's travel | The rail with 16 pt gutters | The rail x 16 to 398, **the knob's centre 9 in from each end** | UISlider's behaviour; the knob never overhangs the gutter at 0:00 or at the end |
| The band on home-button iPhones | "On the bottom of the safe area" | At least 8 pt from the screen's bottom | The SE has no bottom inset; the playback row would touch the screen's edge |
| Couldn't play | One string | The two sentences on two lines | At 15 pt the string otherwise breaks after "can't" |
| Caption words in F5 | "As F2" | "See you soon.", the last line, running to the kept end | The end state should show the last caption held on the last frame (ux.md decision 6's reason) |
| The grow's time | 0:10 | 0:10.5 (the clock reads 0:10) | At 0:10.0 no line is on in the Edit page's caption track; 0:10.5 shows "outside a bookshop" |
| Caption lines in the story | ux.md's walk words | ux.md's words, with the Edit page's track lines around them adjusted in `scripts/story.js` | Only the grow's first frame shows the track (3.5 s to 16.5 s), where "and this is our shop." replaces "on a quiet street." so the track and F1 agree |

Nothing in ux.md 8's list was left undrawn: F1 to F7 are screens; the band in both orientations, Close over white and dark pictures, the scrubber idle, held and disabled, the three glyphs, the three grow frames, the Free note and the 393 pt measurement are on the board.

## Open questions

1. **For Gilfoyle: the iPhone SE (667 pt), if it is supported.** A 9:16 frame fills that screen, so the band reaches 95.8 pt into it and covers the default caption by 19.8 pt (two rows) while paused or for 3 s after a touch. Options: accept it, as landscape accepts it (my lean: it is the smallest phone and only while paused), or, on screens where the band reaches further into the frame than the caption's margin, fit the frame above the band (ux.md's rejected alternative, which costs the SE 13% of the picture).
2. **For the founder, through Gilfoyle (with question 9.1): landscape while paused.** F4b shows the cost ux.md accepts: the caption reads through the band under Play and the scrubber. Either answer to 9.1 keeps it while paused. I drew nothing to soften it, because the caption is judged while playing.
3. **For Gilfoyle: `scrubRail`** as a constant in the scrubber view (my lean, like the page slider's 20%) or as `Theme.scrubRail`.
4. **For Gilfoyle: Close over the outline in landscape.** While paused, the disc (x 70 to 102) covers the frame's left edge (x 79) from y 14 to 46. Moving Close inside the frame (x 80) clears it but breaks the alignment with the time. Drawn at x 64; worth a look on the XR.
5. **For the build: the play glyph's size.** 26 pt is a step up from the page's 20; check it on the XR in a simulator screenshot before the round closes.

## PNGs

- `design/full-screen/exports/00-board.png`
- `design/full-screen/exports/F1-portrait-playing.png`
- `design/full-screen/exports/F2-portrait-paused.png`
- `design/full-screen/exports/F3-portrait-16x9-paused.png`
- `design/full-screen/exports/F4a-landscape-playing.png`
- `design/full-screen/exports/F4b-landscape-paused.png`
- `design/full-screen/exports/F5-at-the-end.png`
- `design/full-screen/exports/F6-loading.png`
- `design/full-screen/exports/F7-couldnt-play.png`

## How this file was made

Built by `scripts/make.sh` from an empty file with the pen.dev CLI (headless, `pen interactive --out full-screen.pen`). `edit-page.pen` was read only as JSON with Python for the slider knob's shadow; it was never opened in pen, copied or written. `b-roll.pen` was not read at all; the B-Roll scripts were read as text and their primitives ported (`scripts/run.mjs` is a copy of theirs). The caption layout was read from `SayfieCore/Sources/SayfieCore/CaptionMetrics.swift` and `Sayfie/Features/Edit/CaptionRenderer.swift` (read only); nothing in `repo/` changed. SHA-256 of `design/edit-page/edit-page.pen` and `design/b-roll/b-roll.pen` taken before the work and after it: unchanged (see the hand-off report).
