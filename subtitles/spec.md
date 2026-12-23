Subtitles page spec for engineers (slice 9): the files, the tokens and the ten highlight colours, every component's measurements and states, the overlay's metrics, the sheets' detents, the copy drawn, and the answers to the brief's five questions, drawn in pen.dev at 414 x 896 in the warm skin.

# Subtitles - spec for engineers

Related: [[brief]] (`design/subtitles/brief.md`, the CTO's provisional decisions), [[ux]] (`design/subtitles/ux.md`, the flow, every state, the full copy table, edge cases, accessibility, risks and build order), [[theme spec]] (`design/theme/spec.md`, the tokens, type scale and components this page uses as given) and [[cto-review]] (`design/theme/cto-review.md`: flat buttons, rows as cards, the white play disc with an ink glyph, the brown tint `accentText`).

Read for this design, nothing changed in `repo/`: `docs/SAYFIE.md` 8.12, 8.13, 9, 10.1; record 0059 (branch `slice-9-audit`); the prototype's `SubtitlesView.swift`, `SubtitleModel.swift`, `Model/Subtitles.swift`, `Engines/SubtitleEngine.swift` (`SubtitleRenderer`), `App/Theme.swift`, `FINDINGS.md`; in `sayfie-app` `TakeView`, `TakeView+Sheets`, `PlayerCard`, `SaveToPhotosView`, `SharePrepareView`, `PhotosPrimerView`, `PermissionPrimerView`, `ExportWords`, and `SpeechPrimerView` as it was at `ba3159f^`.

**How this file and `ux.md` split the work.** `ux.md` is the authority for behaviour, states and copy (its section 7 has every string with its reason). This file is the authority for what things look like and measure. The ux plan landed while I drew; where it improved on the brief I drew its version, and the section "Where the screens differ from the brief" lists each one.

## Files

| What | Path |
|---|---|
| Design file (pen.dev CLI, headless, drawn from scratch; no other `.pen` was opened, copied or saved, checked by SHA-256 of every other `.pen` before and after) | `design/subtitles/subtitles.pen` |
| Video stand-in (byte copy of `design/theme/images/camera-front.png`) | `design/subtitles/images/camera-front.png` |
| 00. Board: the overlay in three styles, sizes, two lines, position guides, 16:9; fonts by thickness; the ten highlights with contrast; every component and its states | `exports/00-board.png` |
| 01a. Take page, Pro: the Subtitles row "Off" | `exports/01a-take-pro.png` |
| 01b. Take page, Free: the row with PRO and "For viewers with the sound off" | `exports/01b-take-free.png` |
| 01c. "Subtitles are part of Pro" placeholder sheet (until slice 12) | `exports/01c-pro-sheet.png` |
| 02. Speech primer over the Subtitles page (first listen ever) | `exports/02-primer.png` |
| 03. Listening: the band at 40%, the controls at 45% | `exports/03-listening.png` |
| 04a. Ready, Spotlight, playing at 0:18: switch, style strip, lines from the top | `exports/04a-ready.png` |
| 04b. Ready, the list scrolled with the video: the playing line, one Edited line, "Said differently" and the difference card | `exports/04b-ready-lines.png` |
| 05a. Customize (dark), Text tab, Banner chosen | `exports/05a-customize-text.png` |
| 05b. Customize, Layout tab, Position moved up to 0.8 (the overlay moved with it) | `exports/05b-customize-layout.png` |
| 05c. Customize, Color tab | `exports/05c-customize-color.png` |
| 06. Line editor: Starts at its limit (minus disabled, hint), Play line, Delete line | `exports/06-line-editor.png` |
| 07a. Estimated timing band (Split take, no on-device recognizer) | `exports/07a-estimated.png` |
| 07b. Speech recognition refused: estimated band with Open Settings | `exports/07b-permission-off.png` |
| 08a. Save to Photos first step, Pro: Quality 1080p, Subtitles on | `exports/08a-save-pro.png` |
| 08b. Save to Photos first step, Free (subtitles made while Pro): 720p, Subtitles off with PRO | `exports/08b-save-free.png` |
| 08c. Share first step, Pro | `exports/08c-share-pro.png` |

### How to read the mockups

- 414 x 896 pt (iPhone XR), 2x PNGs, iOS 18 chrome. Bricolage Grotesque, Plus Jakarta Sans and Nunito are drawn as they ship. Inter stands in for SF Pro only in the status bar. Lucide icons stand in for SF Symbols (names below).
- The story: "Our Coffee Story", Take 4, a Split take of eight sentences, 1:12, 1080p portrait, 56.4 MB. The lines are the script's real sentences as the theme's Listen screen shows them ("Hi, I'm Tama, and this is our little coffee shop." to "Thank you for watching."), broken at about 18 characters. `ux.md`'s wireframes use placeholder sentences; the copy around them is the same.
- **pen.dev does not render a text stroke**, so the subtitle outline is drawn as 16 black copies of each word offset round a circle. It looks like the export; the export draws it with a real stroke (below).
- System surfaces (status bar, the leave dialog, the permission alert, the share sheet) are system and not drawn, except the bars and sheets themselves.

---

## Tokens

### Theme tokens used (no change)

`bg` #F7F4ED, `bgRaised` #FFFCF5, `bgSunken` #ECE7DC, `bgTint` #FAEEDA, `line` #E4DECE, `lineStrong` #CEC6B3, `text` #33302A, `text2` #57534A, `text3` #6F6A5F, `accent` #F0B449, `accentText` #8A5D12 (the tint), `accentSoft` #FBEACD, `accentInk` #2E2008, `mintText` #2E7A0C, `mintSoft` #EAF7E0, `recOnLight` #B53F27, `camBg` #1A1A1A, `scrim` black 55%. Type: the theme's scale, unchanged (`display.title2`, `display.headline`, `display.bar`, `ui.body`, `ui.bodyStrong`, `ui.button`, `ui.subheadline`, `ui.footnote`, `ui.caption`).

### Camera tokens the dark sheet needs (existing family, add to the token file)

The theme names "the cam* family" but lists only `camBg`. The prototype's `Theme.swift` has them; this page is their first use outside the cameras, so they become asset-catalog colour sets:

| Token | Value | On `camBg` | Use here |
|---|---|---|---|
| `camText` | white | 17.40 | Sheet title, values, font tiles, All caps label |
| `camText2` | white 79% | 11.17 | Section labels, slider ends, unselected segments, the Calm note |
| `camText3` | white 45% | **4.47: fails AA for text** | Not used for text on this sheet. Decoration only |
| `camControl` | white 18% | | Segmented track, font tile face |
| `camLine` | white 16% | | Highlight disc rim |

### Overlay colours (not tokens: part of the rendered video)

| Name | Value | Where |
|---|---|---|
| Letters | white | Every word |
| Outline | black | Spotlight and Calm |
| Shadow | black 45%, y 0.05 x size, blur 0.12 x size | Spotlight and Calm |
| Band | black 62% | Banner |

### The ten highlights (the only new colours; subtitle data, not theme tokens)

Kept as hex in `SubtitleLook` (as in the prototype), never in the asset catalog: they are part of what the user chooses for the video, and they appear only over video and on the dark sheet. "Outline" is the highlighted word against its black outline (Spotlight); "band" is against the 62% band over a mid-grey frame (#313131, Banner); "ink" is `accentInk` on the colour (for any future chip or swatch label); "disc" is the disc on `camBg` (a graphic, 3:1 needed).

| # | Name | Hex | Outline | Band | Ink on it | Disc on camBg |
|---|---|---|---|---|---|---|
| 1 | Saffron (default) | #F0B449 | 11.33 | 7.02 | 8.54 | 9.39 |
| 2 | Yellow | #FFE14D | 16.13 | 9.99 | 12.16 | 13.37 |
| 3 | Orange | #FF8A3D | 8.95 | 5.55 | 6.75 | 7.42 |
| 4 | Red | #EF4444 | 5.58 | **3.46** | **4.21** | 4.62 |
| 5 | Pink | #FF5FA2 | 7.41 | 4.59 | 5.59 | 6.14 |
| 6 | Purple | #A78BFA | 7.72 | 4.78 | 5.82 | 6.40 |
| 7 | Sky | #4FC3F7 | 10.48 | 6.49 | 7.90 | 8.69 |
| 8 | Green | #5BD75B | 11.32 | 7.01 | 8.53 | 9.38 |
| 9 | Lime | #C6F432 | 16.39 | 10.15 | 12.36 | 13.58 |
| 10 | White | #FFFFFF | 21.00 | 13.01 | 15.83 | 17.40 |

Notes: Red in Banner over a light frame drops further (1.65 on a band over white); it is still large bold text inside a band, and the letters around it are white, so it stays legible, but it is the weakest choice and stays last in mind if the founder wants to trim the list. **White highlights nothing** in Spotlight and Banner (the other words are white); Yellow and Lime differ from white mostly by hue (1.30 and 1.28 against white). I kept all ten as AS-4 says; see open question 3. On paper nine of the ten discs fail 3:1 (White 1.10 to Red 3.43), which is the main reason Customize is dark.

---

## The overlay: metrics (the export and the preview share one renderer)

The preview on the page and in full screen is the export's image scaled down (the prototype's `SubtitleRenderer` drawing one cue per image, the overlay `accessibilityHidden`). All sizes are in video pixels, proportional to the frame's **short side** (S).

| Measure | Spotlight and Calm | Banner |
|---|---|---|
| Font size | 0.062 x S x size step | 0.052 x S x size step |
| Size steps | Small 0.95, Medium 1.2 (default), Large 1.5 | same |
| Weight (Thin, Thick, Bold default) | 500, 700, 800 (UIFont medium, bold, heavy) | same |
| Outline | stroke centred on the glyphs, width (14 + 12 x t)% of the size, t = 0, 0.52, 1 for Thin, Thick, Bold, so about 7%, 10%, 13% shows outside the letter | none |
| Shadow | black 45%, y 0.05, blur 0.12 (x size) | none |
| Band | | per line: black 62%, radius 0.22, padding 0.36 sides, 0.12 top and bottom (x size) |
| Padding of the block | 0.2 sides, 0.06 top and bottom (x size) | as the band |
| Highlight | the spoken word redrawn in the highlight colour (Calm: none) | same |
| Long word | set smaller until it fits 92% of the width | same |

**Font sizes in pixels** (9:16 1080 x 1920 and 16:9 1920 x 1080 have the same short side, so the same size; 720p exports scale by 2/3):

| | Small | Medium | Large |
|---|---|---|---|
| Spotlight, Calm, 1080 short side | 64 | 80 | 100 |
| Banner, 1080 short side | 53 | 67 | 84 |
| Spotlight, Calm, 720 short side | 42 | 54 | 67 |
| Banner, 720 short side | 36 | 45 | 56 |

**What that is on screen** (Spotlight Medium): about 14 pt in the page's card (a 9:16 picture 191 pt wide), 16 pt for a 16:9 picture in the card (374 pt wide), 31 pt in full screen on the XR, 20 pt on the board's 270 pt frames.

**Line width.** Characters per line = width share / (size x glyph width), clamped to 10...42. Width share: 0.84 of the width on a portrait frame, 0.66 on a landscape one. Glyph width: 0.6 of the size (Studio, Soft), 0.56 (Poster); x 1.18 with All caps; x (1 + (weight - 0.56) x 0.18) for the weight (UIFont weight values). For Studio Bold on 1080 wide portrait: Small 23, **Medium 18 (AS-5's "about 18")**, Large 15; Medium with All caps 16; Banner Medium 22. On a 1920 wide landscape frame: Small 33, Medium 26, Large 21. Breaks follow `SubtitleCues` (phrase boundaries, never ending on a run of weak words, a minimum time on screen).

**Words on screen.** Eight stops: 1 to 6 words, One line, Two lines; default 5 words, which on Medium portrait usually fills one line. Two lines stack, each Banner line with its own band (board, "Two lines").

**Position.** y = top + position x (bottom - top - block height), with top 6% and bottom 94% of the height on a portrait frame (5% and 95% landscape), centred horizontally. **Default 0.93**, per AS-4 (2026-10-06) and the prototype's code: a one-line Medium block (about 110 px) ends 226 px above the bottom of a 1920 frame, 11.8%, "about a tenth up". FINDINGS' 0.72 predates AS-4 (open question 5 in `ux.md`). The board's "Position guides" frame shows the 6% and 94% lines.

---

## Components

Icons (SF Symbol to build with, lucide stand-in): `captions.bubble` (captions), `waveform` (audio-lines), `slider.horizontal.3` (sliders-horizontal), `pencil` (pencil), `text.bubble` (message-square-text), `checkmark` (check), `play.fill` (drawn triangle), `minus` / `plus`, `trash` (trash-2), `exclamationmark.triangle` (triangle-alert), `mic.slash` (mic-off), `exclamationmark.circle` (circle-alert), `info.circle` (info), `chevron.right`, `arrow.up.left.and.arrow.down.right` (maximize-2), `square.and.arrow.down` (download), `square.and.arrow.up` (share). Every target at least 44 x 44.

### Subtitles row (take page, new use of the secondary surface)

- Full width, under the Save to Photos and Share row, above Trim, 12 pt gaps as the other buttons. Surface of the large secondary: `bgRaised`, 1.5 pt `lineStrong` inside, radius 14; pressed `bgSunken`. One button.
- Content: 16 leading, 14 trailing, 11 top and bottom (at least 60 pt tall with two lines): icon 20 `accentText`; 12; "Subtitles" Jakarta SemiBold 17 `text` over the state line Jakarta Medium 13 `text2` (wraps); trailing the PRO tag (Free) then our chevron 16 `text3`.
- Listening: a 3 pt bar along the bottom edge, `accent` on `bgSunken`, clipped by the radius.
- State lines: `ux.md` 4.1 (Off, Listening… 40%, Waiting to listen…, Ready to add, On · Banner, On · Banner · Check timing, Couldn't listen. Tap to try again., No speech heard, For viewers with the sound off, Kept. They come back with Pro.). Board shows six.
- VoiceOver: "Subtitles, On, Banner, button"; Free "Subtitles, Pro, button".

### PRO tag

20 pt capsule, 7 pt sides, `accent` with `accentInk` "PRO" Jakarta ExtraBold 11, tracking 0.6 (8.54:1). The prototype's tag; it sits on things that can be tapped, so saffron fits the rule. VoiceOver "Pro".

### The page's video zone (pinned, does not scroll)

- Player card: the take page's `PlayerCard` (black, radius 16, full-screen button, clock pill when paused, **white 92% play disc with an `accentInk` glyph**, the CTO's call), at x 20, y 96, width 374, **height capped at 38% of the screen height** (340 pt on the XR). A 9:16 picture is 191 pt wide inside it; a 16:9 picture is 374 x 210 and the cap does not bite. Why: the Customize sheet and the line editor open under the card, so the whole picture, and the subtitle near its bottom, stays visible (`ux.md` section 3).
- The overlay sits on the picture's rect, `allowsHitTesting(false)`, `accessibilityHidden(true)`.
- Scrub row, 44 pt, under the card: time Jakarta SemiBold 13 `text2` tabular; system `Slider` tinted `accent` (track drawn #E2DDD2, the system's light track); length 13 SemiBold `text3`. 12 pt gaps.
- When content scrolls under the zone, a 1 pt `line` hairline at its bottom edge (as the bar's).

### Status and notice bands (under the scrub row, full bleed)

The theme's voice-notice pattern: `bgTint`, 1 pt `line` top and bottom, padding 14 top and bottom, 20 sides, icon 15 `accentText` (1 pt down to sit on the first line), 10 gap, text Jakarta Medium 13 `text2` (6.68:1), link Jakarta Bold 13 `accentText` (5.01:1) with a 44 pt hit area, an optional title Jakarta SemiBold 15 `text`. **Ink, never red** (none of them loses work). Never an alert.

| Band | Icon | Text | Link |
|---|---|---|---|
| Listening | waveform | title "Listening to your take", trailing "40%" 13 SemiBold `text2`; a 4 pt bar `accent` on `bgSunken`; "On this iPhone. Your voice never leaves it." | |
| Heard in part | triangle | Part of this take wasn't heard, so some words are timed by estimate. Watch it through before you share. | Listen again |
| Estimated, Split take | triangle | Timing is estimated within each sentence, because this iPhone can't listen on the device. Watch it through before you share. | |
| Estimated, refused | mic.slash | Timing is estimated, because speech recognition is off for Sayfie. | Open Settings |
| Estimated, primer dismissed | triangle | Timing is estimated until Sayfie listens to your take. | Listen now |
| Failed | exclamationmark.circle | title "Couldn't listen to this take"; Something stopped it part way. Your take is fine. | Try again |
| No speech | info.circle (`text2`) | No words were heard. Subtitles need speech in the take. | |

The other estimated variants and "Timing from your voice is ready" are in `ux.md` 4.9 and use the same band.

### Subtitles on this take (switch row)

Card: `bgRaised`, 1 pt `line`, radius 16, padding 12 / 12 / 12 / 16. "Subtitles on this take" Jakarta SemiBold 17 `text`, under it "They show on the take and go into Save to Photos and Share." 13 Medium `text2`; system `Toggle` tinted `accent`, 12 pt from the text. While listening the whole controls zone is at 45% and disabled. Off: the strip, Customize and the lines hide (`ux.md` 4.6).

### Style strip and tiles (new component)

- Header row 52 pt: caption "STYLE" (Jakarta Bold 12, uppercase, tracking 0.6, `text2`) and trailing **Customize** text button (sliders icon 17 + Jakarta Bold 15 `accentText`, 44 pt tall).
- Three tiles share the width, 10 apart. Each: a ring frame (3 pt padding, radius 15) holding a swatch (`camBg`, 58 pt tall, radius 12) with "say hello" in the style at 17 pt ExtraBold (the second word highlighted in Saffron, except Calm); label under it, 6 pt gap, Jakarta 13.
- Chosen: 2 pt `accentText` ring, a 14 pt check before the label, label Bold `text`. Not chosen: no ring, label SemiBold `text2`. Pressed: swatch at 80%.
- VoiceOver: "Spotlight style", Selected trait on the chosen one.
- AX sizes: the tiles become three rows (swatch 96 wide beside its label).

### Lines list

- Header row: "Lines" Jakarta Bold 15 `text`, trailing "8 sentences" (Full take: "19 lines") 13 Medium `text2`, 24 pt above.
- Group header (Split take only): caption "SENTENCE 3", 16 above, 8 below, 4 inset; trailing chip "Said differently" when the group holds a difference (22 pt capsule, `bgTint`, `text.bubble` 12 + Jakarta Bold 12 `accentText`).
- Group card: `bgRaised`, 1 pt `line`, radius 16, clipped. A Full take is one card.
- Line row (at least 52 pt): 4 pt leading bar (clear unless playing); start time column 44 wide, Jakarta SemiBold 13 tabular `text3`, first baseline with the words; 10; words Jakarta 17 `text`, line height 1.3, wrapping; 44 x 44 pencil button, `pencil` 17 `accentText`. Hairline `line` between rows. **Tap the row: the player seeks to the line's start and plays. Tap the pencil: the editor.** VoiceOver: "0:19.6, every bean by hand. Edited", hint "Plays from here", custom action "Edit line".
- Playing: row `bgTint`, bar `accentText` 4 pt, time `accentText`, words SemiBold; Selected trait. The list follows the video (centres the playing line) unless the user scrolled in the last 3 s; Reduce Motion jumps instead of scrolling.
- Edited chip under the words: 22 pt capsule, `bgSunken`, `pencil` 12 + "Edited" Bold 12 `text2` (6.21:1).
- No end time on the row (the brief asked for it): the video is the check, and the pencil needs the trailing slot. The editor shows both times.

### Difference card ("Use what I said")

Inside the group card, after the line the difference starts in (the prototype's rule), wrapped with 10 pt sides and bottom. Open: `bgTint`, radius 12, padding 12, 8 gap: `text.bubble` 16 + "You said something different here" Jakarta Bold 15 `accentText` (5.01:1); the heard words in curly quotes, Jakarta 17 `text`; actions row, 8 gap: **Use what I said** small primary, **Hear it** small secondary with a play glyph (plays that stretch and stops). Used: a one-line `mintSoft` panel, `checkmark` 16 + "Showing what you said" Bold 15 `mintText` (4.83:1), trailing "Use the script" text button 15. VoiceOver: one container "You said something different here: in tiny batches", then its two buttons.

### Customize sheet (dark)

- `.presentationBackground(Theme.camBg)`, `.preferredColorScheme(.dark)` on the sheet only, grabber visible, top corners as the system.
- **Detent: one custom height whose top edge sits 4 pt under the card** (440 pt from the top on the XR, `.height(screen - cardBottom - 4)`), no large detent. It covers the scrub row; the picture stays whole. `.presentationBackgroundInteraction(.enabled(upThrough:))` so the card still plays and pauses; the page's list is disabled while the sheet is up.
- Content 20 sides, 12 top, 12 gaps: header row 44 pt, "Customize" Bricolage SemiBold 20 `camText`, "Done" Jakarta Bold 17 `accent` (9.39:1); the tab control; the pane.
- **Dark segmented control (new, the theme's SpeedControl in a dark variant):** track `camControl` radius 9, 2 pt inset, 36 pt drawn and 44 hit; chosen face white radius 7 with a soft shadow (y 2, blur 6, black 24%) and Jakarta Bold 15 `text`; others SemiBold 15 `camText2`. Tabs: **Text, Layout, Color**. Accessibility as SpeedControl (a group, each option a button with Selected).
- **Text tab:** "Font" 13 SemiBold `camText2`; three font tiles 10 apart (ring frame 3 pt padding, face `camControl` 52 pt radius 12, the name in its own face at 20: Studio Jakarta ExtraBold, Soft Nunito ExtraBold, Poster Bricolage Bold; chosen: 2 pt `accent` ring); "All caps" row 52 pt (Jakarta SemiBold 17 `camText`, system Toggle `accent`); "Thickness" label and the dark segmented Thin, Thick, Bold.
- **Layout tab:** "Words on screen" with the value trailing (Bold 15 `camText`); a stepped slider (8 stops drawn as 4 pt dots, `accentInk` on the filled part, white 50% beyond) between "1 word" and "2 lines" (end labels in 52 pt columns, 13 SemiBold `camText2`); "Size" with the dark segmented Small, Medium, Large; "Position" with a continuous slider between "Top" and "Bottom". Sliders: 4 pt rail white 20%, fill `accent`, white 28 pt knob with shadow.
- **Color tab:** "Highlight the spoken word" with the chosen name trailing; two rows of five discs (40 pt disc with a 1 pt `camLine` rim inside a 56 pt target; chosen: a 2.5 pt white ring on the target). Calm shows only the note "Calm keeps every word white. Spotlight and Banner light up the word you're saying." (board).
- Every change shows on the card at once; when no line is on screen the player jumps to the nearest line and pauses (the prototype's `showASubtitle`).

### Line editor sheet (paper)

- `.presentationBackground(Theme.bg)`; the same detent rule as Customize (top 4 pt under the card), so the card keeps showing the line as it moves. Grows to `.large` with the keyboard up (accepted, `ux.md` 4.8).
- Bar, 44 pt, 14 from the top: Cancel (Jakarta SemiBold 17 `accentText`), "Line at 0:19" Bricolage SemiBold 18 centred, Save (Bold 17 `accentText`; disabled when the words are empty).
- Content 20 sides, 8 gaps: "Words" Bold 13 `text2`; the text field (`bgRaised`, 1.5 pt `lineStrong`, radius 12, padding 12 / 14, Jakarta 17, multi-line; focused: 2 pt `accentText` border); the two time rows; the hint 13 Medium `text2` only at a limit ("Starts where the line before ends.", "Ends where the next line starts.", "A line shows for at least 0.3 seconds."); **Play line** small secondary; **Delete line** large destructive, full width.
- **Hold-to-step time row (new component):** card `bgRaised`, 1 pt `line`, radius 16, 60 pt tall, padding 16 leading, 8 trailing: label 56 wide ("Starts", "Ends", Jakarta Bold 15); minus button; the value centred ("0" 20 SemiBold, "min" 13 SemiBold `text3`, "19.6" 20 SemiBold tabular, "sec"); plus button. Step button: 44 target, 40 pt `bgSunken` disc, `minus` / `plus` 18 `text`. Held: disc `lineStrong`. At the limit: disc at 45%, glyph `text3`, not hittable. A tap is one 0.1 s step; held, it repeats after 0.45 s every 0.11 s, after eight steps every 0.045 s, and stops at the limit. Each step scrubs the paused card to the new edge. VoiceOver: the row is one adjustable element ("Starts, 0 minutes 19.6 seconds"), increment later, decrement earlier, same limits.

### Primer sheet (speech, first listen ever)

Over the Subtitles page (pushed first, then the sheet), paper, fitted height (`.height` of the content, `.large` at AX sizes), 20 sides, 30 top, 14 gaps: 56 pt `accentSoft` disc with `waveform` 26 `accentText`; title Bricolage Bold 22 `text`; body Jakarta 17 `text` line height 1.45; PRV-1 promise 15 Medium `text2`; the note on Apple's dialog 13 Medium `text2`; **Allow speech recognition** large primary full width; **Not yet** text button. Switched-off variant: `ux.md` 4.3.

### Pro placeholder sheet (until slice 12)

Paper, fitted, over the take page dimmed (black 25%): 56 pt disc with `captions.bubble`; "Subtitles are part of Pro" Bricolage Bold 22 with the PRO tag 10 pt after it; the paragraph Jakarta 17; **Not now** text button full width. Slice 12 adds Get Pro above Not now. For a take with subtitles made while Pro, the extra line from `ux.md` 4.2 goes under the paragraph (13 `text2`).

### Save to Photos and Share: the first step (new step in the existing sheets)

Today `SaveToPhotosView` starts preparing as it opens. When the take has saved subtitles it opens on this step first; without subtitles nothing changes.

- Paper sheet, fitted height (about 350 pt; the theme's `.medium` is also fine), over the take page dimmed. Content 20 sides, 30 top, 16 gaps.
- Title "Save to Photos" or "Share", Bricolage SemiBold 20.
- One card (`bgRaised`, 1 pt `line`, radius 16) with two rows and a hairline: **Quality** row (Jakarta 17 `text`, value "1080p" or "720p" SemiBold 17 `text2` trailing; Free adds "Pro saves in 1080p." 13 `text2`), padding 14 / 16; **Subtitles** row (Jakarta 17 `text`; Free adds the PRO tag; detail 13 `text2` "Banner, in the video" or "Kept on this take. Pro puts them in the video."; system Toggle `accent`), padding 12 / 12 / 12 / 16.
- Primary full width with its icon: "Save to Photos" (`square.and.arrow.down`) or "Share" (`square.and.arrow.up`). No Cancel: the sheet's swipe and the grabber close it (VoiceOver escape works).
- Pro: switch on when the take's subtitles are on; it changes this export only. Free: switch off and disabled, a tap on the row opens the Pro sheet; VoiceOver "Subtitles, Pro, off".
- Then the existing steps, with the preparing title "Adding subtitles to the 1080p copy…" (`ux.md` 7.10).

---

## Screens

| # | Screen | Notes |
|---|---|---|
| 01a | Take page, Pro | Scrolled 72 pt so the row and Trim show; the bar gets its hairline. Note "Saves and shares in 1080p." |
| 01b | Take page, Free | Row "For viewers with the sound off" with PRO; note "Saves a 720p copy. The take stays in full quality in Sayfie." |
| 01c | Pro sheet | Opens only on a tap of the row (9.3) |
| 02 | Primer | Save disabled behind it |
| 03 | Listening | Card playable, no overlay; band 40%; switch and strip at 45%; no lines. On the XR this state lasts about 5 s for Take 4 (below) |
| 04a | Ready | Save enabled (first visit: nothing saved yet). Playing at 0:18, "First, we pick" with "pick" in Saffron |
| 04b | Ready, scrolled | The list followed the video to Sentence 3; Sentence 4 shows "Said differently" and the open card for "in tiny batches" |
| 05a to 05c | Customize | Banner chosen; 05b and 05c show Position at 0.8, the overlay higher than 05a's 0.93 |
| 06 | Line editor | "every bean by hand." at 0:19.6, which is where the line before ends, so Starts minus is disabled and the hint shows |
| 07a, 07b | Estimated | The band pushes the controls down; the lines exist (a Split take is timed per sentence from its anchors) |
| 08a to 08c | Export first step | Behind: the take page with "On · Banner" (08b: "Kept. They come back with Pro.") |

**Listening time, measured:** on the XR the recognizer hears a saved take at about 0.07x realtime, about 5 s for a minute of audio (the B1 probe; `ux.md` has the 10- and 30-minute figures). So the band is brief for ordinary takes but is a real state: it shows for at least 1 s, survives leaving the page and a background trip, and long takes add "About 2 min left".

## Responsive behaviour

- **Card cap 38% of the screen height**: 340 on the XR, 253 on a 667 pt phone (SE), 352 on a 926 pt phone. At AX sizes the cap drops to 30% so the controls keep room.
- **Sheet heights follow the card**, not a fraction: top edge 4 pt under the card on every phone.
- **16:9 takes**: the card is 374 x 210 (no cap needed), the overlay's lines run to 66% of the width; the board shows a 16:9 frame.
- **Dynamic Type** on everything except the overlay (part of the video): rows grow; a line row puts the time above the words at AX sizes; the style tiles become rows; the editor's time value wraps under its label with the step buttons either side; the export first step's rows wrap their detail.
- **Full screen** (AS-3): the overlay draws over the picture's rect in the full-screen player, under the system controls (`ux.md` R8).

## Accessibility (summary; `ux.md` section 8 is the full plan)

The overlay is hidden from VoiceOver; the lines carry the words. Every control 44 pt. Text AA everywhere on paper (theme table) and on the dark sheet (`camText2` at 11.17, never `camText3`). The playing line is marked by fill, a 4 pt `accentText` bar and the Selected trait, not colour alone. Style tiles, font tiles and discs carry names. Sliders and time rows are adjustable elements.

---

## Answers to the brief's open questions

**1. Customize: dark or paper? Dark.** The deciding fact is the highlight colours: they are chosen to read on video, and on paper nine of the ten fail 3:1 as graphics (White 1.10, Lime 1.17, Yellow 1.19, Saffron 1.69), so a paper sheet would show the user swatches they cannot judge. The font tiles have the same problem: white subtitle lettering on paper is invisible, so a paper sheet would need dark swatches inside it anyway. The sheet sits directly under the black card and only while the look is being changed, so it reads as the video's tools, the way the camera chrome does; 05a to 05c show it does not look broken among paper. Conditions: `camText3` is never text (4.47:1), and the camera tokens go into the token file. Confidence: high.

**2. Show subtitles: a switch or an "Off" tile? A switch**, relabelled "Subtitles on this take" with the line "They show on the take and go into Save to Photos and Share." (the ux plan's wording, which I drew). On and off is a different kind of choice from the look, an "Off" tile would read as a fourth style, and the old label "Show subtitles" sounded like a preview toggle for this page, which is how the prototype's "watched it, left, nothing saved" trap happened. Confidence: high on the switch, medium-high on the words.

**3. Save in the bar or auto-save with Undo? Save in the bar**, enabled on a first visit (nothing is saved yet) and after any change, with the leave dialog. The edits are deliberate (a timing nudge, a choice of what was said), and a single Save with Discard is simpler and safer than a multi-step Undo over sliders and lines. The listen result is kept the moment it ends, outside the draft, so nobody waits twice. Confidence: medium-high.

**4. The entry: a row or a tile with a preview? A row**, two lines tall so long states fit and wrap ("On · Banner · Check timing", "Listening… 40%"). One language on the page, and slice 10's Music and Thumbnail can join as the same rows. A 20 pt preview of the style on a tile would be decoration; once saved, the card above shows the real subtitles (AS-3). Confidence: high.

**5. A Full take: one list or grouped by paragraph? One list**, one card, "19 lines" in the header. The script's paragraphs mean nothing in the video, the playing line follows the video, and the difference summary's Next jumps between ad-libs. Confidence: high.

## Where the screens differ from the brief

| Brief | Drawn | Why |
|---|---|---|
| Entry "in the secondary button style" with a state line | Two-line row on the secondary surface, state under the title | Long states wrap; one height for every state |
| Primer button "Continue" | "Allow speech recognition" | Matches "Allow camera and microphone" and "Allow adding to Photos" and says what happens next |
| Primer before the page | The page is pushed, the primer is a sheet over it | The user sees where they are; refusing lands on the estimated page, which is where the brief wants it |
| "Show subtitles" switch | "Subtitles on this take" with a detail line | Question 2 |
| Line: start, words, end | Start, words, pencil | Tap plays (the brief's "tapping a line seeks"), the pencil edits; the editor shows both times |
| Export line "Subtitles on" with a switch | A first step with Quality and "Subtitles" rows | A switch labelled "on" reads wrong when off; the first step is the only place the choice can come before the export (9.3) |
| Start / End | Starts / Ends, "0 min 19.6 sec" | The prototype's words and format, which name the unit for a second-language reader |
| Default position "0.72" (via FINDINGS) | 0.93 | AS-4 (2026-10-06) and the prototype's code; FINDINGS predates them |
| Card same as the take page | Capped at 38% of the height, plus a pinned scrub row | The sheets open under the card and keep the whole picture in view |

## Open questions for Gilfoyle

1. **The default position**: AS-4's 0.93 (drawn) or FINDINGS' 0.72? 0.72 clears TikTok's and Reels' buttons better but sits over the chest on a head-and-shoulders take. One look on a real take on the XR would settle it.
2. **The export first step** adds a tap to Save to Photos and Share for every take with subtitles. Drawn only when there is a choice; confirm that this is the reading of 9.3 you want.
3. **The highlight list**: keep all ten (AS-4), or drop White (it highlights nothing in Spotlight and Banner) and consider Red's 3.46:1 in Banner? I would replace White with nothing and keep Red.
4. **The Customize sheet's height** follows the card (4 pt under it) rather than `.medium`, so the scrub row is hidden while it is open. Fine for you, or should the scrub row stay visible above the sheet (the card would then shrink a further 44 pt while the sheet is up)?
5. **Camera tokens in the token file** now (`camText`, `camText2`, `camControl`, `camLine`), in this slice's foundation, ahead of the camera reskin round.
