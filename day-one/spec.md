Day 1 vs today (REV-9) spec for engineers: the Day 1 section on the Takes page (the offer and its states, the Day 1 card, the Day 30 card, menus, dialogs, Select mode, AX5), the comparison cover (stage composition in output pixels, LAYOUT, the take picker, two trim strips, the line at the top, loading and errors, the keyboard rider, AX5) and the shortened Export sheet (Free, Pro, preparing, the caption, failed), drawn in pen.dev on the XR (414 x 896, iOS 18 chrome) with the app's tokens and radii as built.

# Day 1 vs today - spec for engineers

Related: [[ux]] (the source: flows, rules, copy, VoiceOver), [[brief]]. Components carried unchanged are specified in `design/takes-dark/spec.md`, `design/select-delete/spec.md`, `design/edit-page/spec.md` and `design/full-screen/spec.md`; this file names them and gives only what is new or different. Where a drawing and the app as built disagree, **the app as built wins** (`Theme.swift`, `Theme+Type.swift`, `EditButtonStyle.swift`, `CoverPaneBody.swift`, `CoverTextRider.swift`, `TakeRows.swift`), and this spec says so where it matters.

---

## 1. Files

| Path | What |
|---|---|
| `design/day-one/day-one.pen` | The design file, made from an empty file by the scripts below |
| `design/day-one/exports/*.png` | 33 PNGs at 2x (screens 828 x 1792; `00-board.png` 7932 x 8080; `00b-parts.png` 5600 x 1920) |
| `design/day-one/scripts/` | `make.sh` rebuilds the `.pen` and every PNG; `lib.js`, `takes.js`, `cmp.js`, `sheets.js`, `board.js` hold the parts; `sT*.js`, `sC*.js`, `sE.js`, `s00*.js` the screens and boards |
| `design/day-one/images/` | Stand-in pictures: `face.png` (Day 30, from `design/b-roll/`), `day1.jpg` (the same face flipped, cooler and softer, for Day 1), `landscape.jpg` (a 16:9 crop of the face, the form `design/select-delete/` used), square crops and strip tiles (`thumbs/`) |

The PNGs, with the screen each one is in `ux.md` section 8:

| File | Shows |
|---|---|
| `00-board.png` | Every screen in order, the prompt card in all nine states, the Day 1 card beside a take card, its Select and loading looks, the badge at 3x |
| `00b-parts.png` | The composition (large label, small label under the line, the plate over a white frame), the rules table in output pixels, the line in Cover's five styles, a strip held, the Take row's two forms, Copied, the field at its limit, Export's no-space failure, the stage's preview error |
| `T1-offer.png` | The offer above Take 1 (ux T1) |
| `T2-offer-making.png` | Making, 40%, Cancel (T2) |
| `T3-offer-failed.png` | Failed after leaving the app (T2) |
| `T4-day-one-and-takes.png` | The Day 1 card above the Select row, five takes |
| `T5-today-is-day-30.png` | Today is Day 30 above the Day 1 card (T3) |
| `T6-take-menu.png` | Take 6's More menu: Favorite, Compare with Day 1, Replace Day 1 video, Delete take (T6) |
| `T7-day-one-menu.png` | The Day 1 card's More menu: Compare, Delete Day 1 video |
| `T8-replace-confirmation.png` | Replace's dialog (Take 7 on 28 Oct) |
| `T9-delete-day-one-confirmation.png` | Delete Day 1 video's dialog |
| `T10-select-mode.png` | Select mode, the Day 1 card at 45%, Take 6 and Take 4 picked (T4) |
| `T11-day-one-no-takes.png` | The Day 1 card and no takes (T5) |
| `T12-project-delete-confirmation.png` | Projects, one project's dialog naming its Day 1 video |
| `T13-takes-ax5.png` | AX5, top: the Day 30 card stacked, Record docked |
| `T13b-takes-ax5-scrolled.png` | AX5 scrolled: the Day 1 card's AX layout above the Select row (extra) |
| `C1-compare-large-label.png` | One after the other at 0:00.4, the large "Day 1", the script note (C1) |
| `C2-compare-small-labels-line.png` | In the Day 30 part at 0:41, the line (Band), the small label under it, controls scrolled to LINE AT THE TOP (C2) |
| `C3-compare-split.png` | Split screen at 0:08, Day 1 playing, Day 30 dimmed, the drag hint (C3) |
| `C4a-compare-landscape-sequence.png` | A landscape Take 6 in the portrait output, fitted on black (C4) |
| `C4b-compare-landscape-split.png` | The same pair in Split screen, filled (C4) |
| `C5-compare-take-picker.png` | The take picker open (C5) |
| `C6-compare-trim-held.png` | Day 30's start handle held at 0:08.2 (C6) |
| `C7-compare-line-keyboard.png` | Writing the line: the rider on the keyboard (C7) |
| `C8-compare-loading.png` | The stage loading, Export and Play disabled, strips grey |
| `C9-compare-ax5.png` | AX5: the stage at 269, the time grown, LAYOUT as two rows |
| `C9b-compare-ax5-scrolled.png` | AX5 scrolled: the Take row and the part labels stacked (extra) |
| `E1a-export-free.png` / `E1b-export-pro.png` | The sheet's rows: 720p with the Pro line / 1080p (E1) |
| `E2-export-preparing.png` | "Preparing the 720p video…" 40%, Cancel (E2) |
| `E2b-export-preparing-share-caption.png` | Q2's alternative: for Share only, the caption and Copy caption under the progress (extra, for the founder's choice) |
| `E3-saved-caption.png` | "Saved to Photos." with the suggested caption (E3) |
| `E4-export-failed.png` | "Couldn't make the video" after leaving the app |

The story on every screen: Day 1 kept from Take 1 on 28 Sep; today is 27 Oct (Day 30); Take 6 (1 min 10 sec) recorded today; Take 7 on 28 Oct in T8. Take dates and sizes agree across screens. Numbers are examples.

---

## 2. What is new, what is carried

| Part | Status | Source |
|---|---|---|
| Takes page: bar, large title, header line, Listen disc, take cards, Select row, floating Record, Delete dock, AX dock, Projects page | Carried | `design/select-delete/spec.md`, `design/takes-dark/spec.md` |
| **The Day 1 section** (prompt cards, Day 1 card) | New | Sections 5 and 6 here |
| Take menus and the system dialogs (dark) | Carried, new items | Section 7 |
| Comparison: top bar, playback row, segmented control, row button, small buttons, held bubble, trim look, field, Cover's style tiles, PRO tag, the Pro sheet | Carried | `design/edit-page/spec.md` (top bar, playback row, scale), the app's `EditButtonStyle`, `CoverPaneBody`, `CoverTextRider` |
| **The stage's composition** (labels, plate, the line, seam, dimming, mixed shapes) | New | Section 9 |
| **The controls column** (note band, LAYOUT, PARTS, two strips, hint row, LINE AT THE TOP) | New arrangement of carried parts | Section 10 |
| Export sheet | Carried, shortened | `ExportSheetView`, `SaveToPhotosView`, `SharePrepareView`; section 12 |
| Day 1 in full screen | Carried, not drawn | `design/full-screen/` (F1, F2, F7), cross-fade both ways (ux 4) |

---

## 3. Surfaces and tokens

**No new token.** Pages and the stage `black`; cards and sheets `camBg`; faces `camControl`. Radii as built (`Theme.swift`, record 0063): `radius` 8 on everything 24 pt or taller, `radiusMark` 4 on marks (badges, the bubble, handle corners, the segmented chosen face), `radiusPicture` 6 on pictures inside a card (thumbnails, strip ends); the stage and its output 0.

| Token | Value | New uses here |
|---|---|---|
| `black` | #000000 | The stage, the Split seam |
| `camBg` | #1A1A1A | Prompt cards, the Day 1 card, the keyboard rider, the Export sheet |
| `camControl` | white 18% | The prompt card's 28 disc, the note band, segmented track, the Take row, small buttons, the field, style tiles, strip slots before tiles load, the Quality group, the caption field |
| `camLine` | white 16% | Progress tracks, the hairline when controls scroll under the playback row, the rider's top hairline |
| `camText` | white | Titles, the part's day, the field text, the playback position |
| `camText2` | white 79% | Bodies, percent, dates, ranges, captions, the hint, the time's total |
| `camText3` | white 45% | **The 1 pt outline of the output frame** on the stage when a part is fitted on black (C4a), a control over the preview like Frame's; disabled small buttons |
| `accent` | #F0B449 | Primary faces, text buttons, progress fill, handles, bubble, the chosen tile ring, the focused field border and caret, the picker check |
| `accentInk` | #2E2008 | Words and glyphs on `accent` |
| `rec` | #E1573A | The Select mode Delete dock only (carried) |
| System | | Menus #2C2C2E at 96%, radius 13, rows 44, separators white 14%, a group gap 8 of black 36%; dialogs opaque #2C2C2E groups, title and message #EBEBF5 60% 13, destructive #FF453A 20, Cancel 20 SemiBold in the tint; the sheet dim black 40%; the keyboard (dark) |

Values that are **pixels in the video**, not tokens (they live in the compositor, SayfieCore constants):

| Constant | Value |
|---|---|
| Label plate | black 60% (#00000099), white words |
| Waiting half | black 50% over the picture |
| Seam (Split) | 6 px black at 1080 wide |
| Line styles | Cover's (`CoverTextRenderer`), unchanged |

---

## 4. Type (every style already in `Theme+Type.swift`)

| Element | Style | Font |
|---|---|---|
| Prompt card title, comparison title, Export sheet title | `barCompact` | Bricolage SemiBold 16 |
| Prompt card body | `footnote` | Jakarta Medium 13, `camText2`, line height 1.35 |
| Prompt card percent "40%" | `footnoteStrong` | Jakarta SemiBold 13, `camText2`, tabular |
| Prompt card primary | `EditButtonStyle` small primary: `footnoteStrong` | Jakarta SemiBold 13 `accentInk` |
| Prompt card text button | `EditButtonStyle` small text: `subheadline` | Jakarta SemiBold 15 `accent` |
| Day 1 card name / detail | `row` / `captionMedium` (the take card's) | Jakarta Medium 14 / Medium 12 |
| Section captions LAYOUT, PARTS · UP TO 30 SEC EACH, LINE AT THE TOP, SUGGESTED CAPTION | `caption`, tracking 0.6 (as `StyleStrip`) | Jakarta Bold 12, `camText2` |
| Note band, part label (day and date) | `footnoteStrong` | Jakarta SemiBold 13 |
| Take row value | `captionMedium` | Jakarta Medium 12, `camText2` |
| Take row name | `rowBold` | Jakarta Bold 14 |
| Ranges "0:00 to 0:30 · 30 sec", the playback time | `captionStrong`, tabular | Jakarta SemiBold 12 |
| Hint, split hint, "48 characters at most.", "For your post…", sheet details and footnote | `captionMedium` | Jakarta Medium 12 |
| Field text and placeholder, Quality row title and value, caption text | `row` | Jakarta Medium 14 |
| Small buttons (Start here, End here), style tile names, segmented labels | `footnoteStrong` (segmented chosen Bold 13 #1A1A1A) | |
| Held bubble | `footnoteBold` | Jakarta Bold 13 `accentInk` |
| Sheet headlines ("Preparing the 720p video…", "Saved to Photos.", "Couldn't make the video") | `headline` | Bricolage SemiBold 20 |
| Sheet large buttons / text buttons | `subheadlineBold` / `subheadline` | Jakarta Bold 15 / SemiBold 15 |
| Labels and the line **in the video** | Not Dynamic Type; fixed in output pixels (section 9) | Bricolage Bold, Jakarta SemiBold, Cover's styles |

Bold Text steps each weight once (`Theme.weight(_:under:)`), as everywhere. The video's pixels never follow Dynamic Type or Bold Text.

---

## 5. Takes page: the Day 1 section

### Place (T1, T4, T5)

A new `List` section between the header line and the takes' section (whose header is the Select row). Column x 20, width 374 (the page's 20 gutter, as built).

| Measure | Value |
|---|---|
| Section top padding | 12 under the header line (header line ends at y 196 on the XR; first card at 208) |
| Between cards in the section | 10 (Day 30 card, then the Day 1 slot) |
| Section bottom | 0 when the Select row follows (it carries its own 44); 16 when no Select row follows (one take, or no takes) |
| Day 1 card | 80 tall, so T4: Day 1 card 208 to 288, Select row 288 to 332, Take 5 from 332 |
| T5 | Day 30 card 208 to 328 (120), Day 1 card 338 to 418, Select row 418 to 462 |

It scrolls with the header line; the Select row still pins.

### The prompt card (one look for every state)

| Part | Value |
|---|---|
| Card | `camBg`, radius 8, full column width, padding 12 top and bottom, 14 at the sides; rows 8 apart |
| Title row | The disc and the title, 10 apart, centred vertically |
| Disc | 28, `camControl`, glyph 14 `camText`: `calendar` (offer, making, replacing, Day 30), `exclamationmark.triangle` (failed) |
| Title | `barCompact`, wraps; in the making state the percent sits at the row's end |
| Body | Full card width under the title row |
| Progress | 4 tall, `camLine` track, `accent` fill, radius 2, full width |
| Buttons | An HStack, spacing 8, the drawn buttons 12 under the body (the card's 8 plus 4; the touch areas reach 7 above the drawn 30, as on the unfinished card): primary `EditButtonStyle` **small** (30 drawn, 44 to the touch, side padding 10, icon 14 semibold, gap 5), then the **small text** button. Day 30's primary carries `record.circle` |

Heights on the XR at the default size: offer 174, making 106, failed with a two-line body 138, Day 30 120.

| State | Title | Body | Buttons |
|---|---|---|---|
| Offer | Keep a Day 1 video? | Sayfie keeps the first 30 seconds of Take 1 as a separate video, without your edits. It takes about 12 MB and stays only on this iPhone. In a few weeks, record this script again and watch the two together. | Keep my Day 1 video / Not now |
| Making | Keeping your Day 1 video… + "40%" | (the bar) | Cancel |
| Replacing | Replacing your Day 1 video… + "40%" | (the bar) | Cancel |
| Failed, no space | Your Day 1 video wasn't kept | There isn't enough space on this iPhone. Free some space, then try again. | Try again / Not now |
| Failed, left the app | Your Day 1 video wasn't kept | Sayfie stopped when you left the app. Nothing was kept. | Try again / Not now |
| Failed, write | Your Day 1 video wasn't kept | The copy couldn't be made. Nothing was kept. | Try again / Not now |
| Failed, kept from a menu | as above | as above | Try again / OK |
| Replace failed | Your Day 1 video wasn't replaced | Sayfie stopped when you left the app. Nothing was kept. Your Day 1 video from 28 Sep stays. | Try again / OK |
| Today is Day 30 | Today is Day 30 | Record this script again to compare it with Day 1. | Record again / Not now |

The under-30 s variant of the offer body ("Sayfie keeps Take 1 (22 sec) as a separate video, …") and "without your edits" only when the take has edits beyond the cut follow ux 13. All nine states are on `00-board.png`.

**Saffron only on what can be pressed**: the disc is `camControl`, never `accent`.

---

## 6. The Day 1 card

The take card exactly (`design/takes-dark/spec.md`, `TakeRow`), with:

| Part | Value |
|---|---|
| Name | "Day 1 video" (`row`, `camText`) |
| Detail | "28 Sep · 30 sec · 11.8 MB": the date first, always absolute, the year only when it differs (`captionMedium`, `camText2`) |
| Thumbnail | 64 x 64, radius 6, the Day 1 video's first frame |
| Badge | The Split take badge's form: 18 x 18 at (4, 42) inside the thumbnail, black 60%, radius 4, `calendar` 12 `camText`; hidden from VoiceOver |
| More | `ellipsis` 20 `camText2`, 44 target; "More, Day 1 video" |
| Tap | Plays the Day 1 video full screen (cross-fade) |
| Select mode (T10) | Opacity 0.45 (`EditButtonStyle.disabledOpacity`), More's slot empty, inert, never counted |
| Picture loading or unreadable | The `camControl` slot, no badge (00-board) |

No new colour; place, name, the date-first detail and the badge set it apart. **No takes (T11):** the Day 1 card, 16, then "No takes yet" (`row`-weight title as built) and "Tap Record to make a new take." (`captionMedium` `camText2`); no Select row.

---

## 7. Menus and dialogs

The system menu and action sheet in the app's dark window (record 0063), as `design/select-delete/` drew them.

| Where | Items (glyph at the right) |
|---|---|
| A take, the script has a Day 1, the take is from a later day (T6) | Favorite `star` / Compare with Day 1 `rectangle.split.1x2` / Replace Day 1 video `calendar.badge.clock` / (group gap 8) / Delete take `trash`, destructive |
| A take, no Day 1 | Favorite / Keep as Day 1 video `calendar.badge.plus` / (gap) / Delete take |
| The Day 1 card (T7) | Compare `rectangle.split.1x2` (only when a later-day take exists) / (gap) / Delete Day 1 video `trash`, destructive |
| The take picker (C5) | "Take 6 · Day 30 · 27 Oct" with a leading check, then the others newest first; opens upward from the Take row when there is no room under it |

| Dialog | Title | Message | Destructive |
|---|---|---|---|
| Replace (T8) | Replace your Day 1 video? | Your Day 1 video from 28 Sep will be deleted, and Take 7 (28 Oct) becomes Day 1. | Replace Day 1 video |
| Delete Day 1 (T9) | Delete your Day 1 video? | This deletes the Day 1 video from 28 Sep (11.8 MB). Your takes stay. | Delete Day 1 video |
| One project (T12) | Delete “Our Coffee Story”? | This deletes the script, its 6 takes (319.9 MB) and its Day 1 video. | Delete project |

The other project messages (Day 1 only, several projects) are ux 6's words in the same dialog.

---

## 8. Takes page at AX5 (T13, T13b)

As built for take cards (picture 64 beside the name, the detail under, More top aligned) and as ux 10 for prompt cards: the disc stays 28, top aligned to the title's first line; the title wraps; the body full width; the buttons stack full width, primary on top (padding 10, icon 44, label 44), the text button under it, 44 tall, centred. Card padding 14, rows 12 apart. Record docks full width (as built). The Day 30 card alone fills the first screen (601 tall), which is why T13b shows the Day 1 card.

---

## 9. The comparison page

A cover from the bottom like the Edit page, pinned dark, portrait only.

### Zones on the XR

| Zone | y | Content |
|---|---|---|
| Status bar | 0 to 44 | |
| Top bar | 44 to 88 | Close `xmark` 20 `camText` (44 target at x 4); title "Day 1 vs Day 30" `barCompact` centred; the Export pill (white, 80 x 30, radius 8, `download` 14 + Bold 13 #1A1A1A, at x 318, y 51; 45% while disabled) |
| Stage | 92 to 472 (380, about 42% of the height, never under 240) | `black`, the output aspect-fit: 9:16 is 213.75 x 380 at x 100.125; 16:9 is 382 x 215 |
| Playback row | 476 to 512 (36) | Time at x 16, `captionStrong` tabular, position `camText`, " / 1:00" `camText2` (the whole comparison); play or pause 20 centred, 44 target; no full-screen button |
| Controls | 512 to the bottom, scroll | Section 10. While scrolled, a 0.5 `camLine` hairline at 512 |

### The composition (pixels in the video; the preview and the export use one compositor)

All values in pixels of a 1080 x 1920 output; scale by the output's width (k = 213.75 / 1080 on the XR stage).

| Part | Rule |
|---|---|
| Large label | One after the other, a part's first 1.5 s: "Day N" Bricolage Bold 151, the date Jakarta SemiBold 59 under it (gap 4), centred; plate padding 49 x 27, radius 22, black 60%; centred at y 384 (20%, above the mouth), or 24 under the line when the line would overlap |
| Small label | 72 and 42, gap 2, padding 28 x 18, radius 14, at x 49, top 163 (8.5%, inside the platforms' top safe zone), or 24 under the line |
| The line | Cover's style (`CoverTextRenderer`), uppercased, 50 px, centred, **at most two lines in 90% of the width**, top 163. In Split screen it crosses the top of the top half, above Day 1's label |
| Split screen | Two halves of 957 px with a 6 px black seam; each picture fills its half (cropped, centre at 43% of the height for a portrait part, the middle for a landscape one); each half's small label at its own top left (the bottom half's 58 px under the seam) |
| Waiting half | Black 50% over the half while it waits on its first frame or holds its last; its label stays at full strength |
| Mixed shapes | A portrait output: One after the other fits a landscape part whole on black (C4a); Split screen fills each half (C4b). Both landscape: 1920 x 1080, halves side by side, Day 1 left |
| Plate contrast | White on black 60% over a white frame: 5.74 (the worst case); the date stays white |

**Output frame outline (C4a):** when the shown part is fitted with black bars, the stage draws a 1 pt `camText3` outline inside the output frame, as the Edit page does for a Frame other than Original. It is a control over the preview, never in the video. This is an addition to ux 7.3 (which says nothing else is drawn on the stage); without it the fitted part floats in black and the 9:16 frame cannot be seen.

### Loading and errors

| State | Stage | Elsewhere |
|---|---|---|
| Loading (C8) | Black, `ProgressView` (white, 0.5 s delay) centred on the output | Export 45%, Play `camText3`, the time `camText2`; strips show `camControl` without tiles; handles work |
| Rebuilding after a change | Holds its last frame; a spinner only past 0.5 s | |
| Preview error | "Couldn't make the preview. The Day 1 video's file can't be read." (or "Take 6's file can't be read."), `subheadlineMedium` 15 `camText2`, centred, 300 wide | Export disabled, Close works (`00b-parts.png`) |

---

## 10. The controls column

Gutter 16 (width 382). y measured from the top of the scroll content (512 on the XR at rest).

| y | Part | Spec |
|---|---|---|
| 12 | Script note band (only when the script changed) | 40 tall, `camControl`, radius 8, padding 0 x 12, `pencil.line` 14 + "Your script has changed since Day 1." `footnoteStrong` `camText`; 14 under it |
| | LAYOUT | Caption, 6 under it the segmented control: 382 x 30, `camControl`, 2 inset, the chosen face white with radius 4 and a soft shadow, Bold 13 #1A1A1A; others SemiBold 13 `camText2`. "One after the other" / "Split screen" |
| | Split hint | Only in Split screen: "Drag a half to move its picture." `captionMedium` `camText2`, 6 under the control |
| +14 | PARTS · UP TO 30 SEC EACH | Caption, 6, then the Take row |
| | Take row | 2 or more later takes: the Edit page's row button, 382 x 44, `camControl`, radius 8, padding 0 x 12: `film` 16, "Take" `rowBold`, the value "Take 6 · Day 30" `captionMedium` `camText2` at the right, `chevron.up.chevron.down` 14 `camText2`; opens the system menu. Exactly one: the same words with no face, no icons, not a button |
| +10 | Part label row | 18 tall: left "Day 1" `footnoteStrong` `camText` + 4 + "· 28 Sep" `camText2`; right the range `captionStrong` `camText2` tabular |
| +8 | Strip | Section 11. 12 under it the next label row |
| +12 | Hint row | 32 tall: "Drag the ends of a part to trim it." `captionMedium` `camText2` in 140 width (two lines), a spacer, **Start here** (`arrow.right.to.line`) and **End here** (`arrow.left.to.line`), `EditButtonStyle` small secondary, 8 apart; disabled ones `camText3` words on the face |
| +16 | LINE AT THE TOP | Caption, 6, then the field: Cover's text button, 382 x 40, `camControl`, radius 8, text inset 12, `row`; empty shows "For example: My English, Day 1 vs Day 30" in `camText2`. A tap opens the rider (C7) |
| +10 | Style tiles | Cover's `CoverStyleTile` as built: 64 x 40 `camControl`, radius 8, the swatch "AA" in the style; names `footnoteStrong` 6 under (`camText` chosen, `camText2` others); 8 apart from x 16; the chosen one a 2 pt `accent` ring inside; PRO tag at the top trailing corner offset (4, -6) on Free for Outline, Soft, Serif, Block |
| +24 | End of content | |

At the default size on the XR the column is longer than the space under the playback row, so the hint row sits at the bottom edge and LINE AT THE TOP is reached by scrolling (C2 shows it scrolled). That partial row is the scroll cue.

At the limit the field shows 48 characters and "48 characters at most." `captionMedium` `camText2` 6 under it (`00b-parts.png`).

---

## 11. The strips

The Edit page's trim look at a small size (`TrackStripView`, `TrackUIView`'s bubble; `design/edit-page/spec.md` "The track").

| Part | Value |
|---|---|
| Strip | 382 x 44 at x 16, ends radius 6, clipped, `camControl` until tiles load |
| Tiles | 24.75 x 44 (9:16), frames of the whole source: Day 1's whole video (30 s: about 12.7 pt a second); today's whole kept range (1 min 10 sec: about 5.5 pt a second, so 30 s is 164 pt) |
| Kept range | A 2 pt white line above and below the range (outside the strip, y -2 and +44) |
| Handles | 14 x 48, `accent`, outer corners 4, grip 2 x 14 `accentInk` radius 1 centred; just outside each end, so at the strip's ends they sit in the 16 gutter; 44 x 60 to the touch |
| Cut | Black 65% over the tiles outside the range (the built `trimDim` colour) |
| Playhead | 2 pt white with a 1 pt black edge each side, 56 tall (6 above and below), only on the strip of the part under the time |
| Held (C6) | The bubble 62 x 22, `accent`, radius 4, `footnoteBold` `accentInk`, centred on the held handle, 5 above the outline; while it shows, the part's left words ("Day 30 · 27 Oct") fade to 0 so the bubble never sits on text; the range on the right updates live ("0:08 to 0:30 · 22 sec"); the stage shows the frame under the handle, paused, and the time reads the comparison's position |

Strips claim horizontal drags only, so the column still scrolls vertically over them.

---

## 12. The keyboard rider (C7)

Cover's `CoverTextRider` plus the style tiles above it, so a PRO style can be seen and picked while typing:

| Part | Value |
|---|---|
| Rider | Full width, `camBg`, 0.5 `camLine` hairline at its top, 131 tall on the XR: tiles row at 10 (tiles 40, names to about 73), then the field row at 83 |
| Field row | The text field (`row`, `camControl`, radius 8, 40 tall, inset 12, focused: 2 pt `accent` border inside and the tint caret) and Done (`EditButtonStyle` text, `subheadline` `accent`), 12 apart, gutter 16 |
| Stage | Shrinks to the space above the rider (92 to 415 on the XR, the output 181.7 x 323), so the line shows live; the playback row and the controls are hidden under the rider |
| Keyboard | System, dark; Done or return closes it |

---

## 13. AX5 on the comparison (C9, C9b)

| Part | AX5 |
|---|---|
| Top bar | As built (the title does not grow past the bar) |
| Stage | 30% of the height: 92 to 361 (269), output 151.3 x 269 |
| Playback row | 60 tall: the time grown (`captionStrong` at AX5) at x 16, Play 44 at the right edge (x 354) |
| LAYOUT | Two choice rows instead of the segmented control: 382 wide, `camControl`, radius 8, padding 10 x 14, the label at AX size, a 30 `checkmark` `accent` on the chosen one; 8 apart |
| Take row | The row button stacked: `film` + "Take" + chevron on the first line, the value under it |
| Part labels | Stacked: the day and date (12 apart) over the range |
| Strips | Fixed size (44 tall) at every text size |
| Hint | Goes above Start here and End here (ux 10; below the drawn area) |
| Style tiles | Keep their size; names wrap under them (ux 10; below the drawn area) |

---

## 14. The Export sheet (E1 to E4)

The Edit page's dark sheet (`ExportSheetView`), shortened. System dim black 40%; panel `camBg`, radius 8 on the top corners, one fitted detent, no grabber; a 44 bar with "Export" `barCompact` centred and **Cancel** (`subheadlineMedium` `accent`) at x 16 only on the rows step; content padding 8 top, 16 sides, 16 bottom; the home area 34.

| Step | Content, top to bottom |
|---|---|
| Rows, Free (E1a) | Group `camControl` radius 8 with one Quality row (padding 8 x 14): "Quality" `row` + "720p" `row` `camText2` at the right; "Saves and shares in 720p." and "Pro saves in 1080p." `captionMedium` `camText2`. Footnote (padding 8 x 14): "Sayfie doesn't keep this video. You can make it again any time." 16, **Save to Photos** (large primary, `arrow.down.to.line`, as built), 8, **Share** (large secondary, `square.and.arrow.up`) |
| Rows, Pro (E1b) | "1080p", "Saves and shares in 1080p.", no Pro line |
| Preparing (E2) | "Preparing the 720p video…" `headline` centred, 14, the progress row (4 tall `camLine` track with `accent` fill, radius 2, the percent `captionStrong` `camText2` 10 after it), 6, **Cancel** (large text button, 44) |
| Preparing with the caption (E2b, Q2's alternative, Share only) | As E2 (leading), then 20, the caption block as in E3, 4, then Cancel |
| Saved (E3) | "Saved to Photos." `headline` (leading), 16, SUGGESTED CAPTION, 6, the caption field (editable, `camControl` radius 8, padding 10 x 12, `row` line height 1.4): "My English, Day 1 vs Day 30. #Day1vsToday #sayfieapp", 6, "For your post. Nothing is added to the video." `captionMedium` `camText2`, 16, **Copy caption** (large primary, `doc.on.doc`), 4, **Done** (large text, 44) |
| Copied (2 s) | The primary reads "Copied" with `checkmark` (`00b-parts.png`); VoiceOver hears "Copied." |
| Failed (E4) | "Couldn't make the video" `headline`, 12, "Sayfie stopped when you left the app. Nothing was saved." (or "The video couldn't be made. Try again.") `row` `camText`, 16, **OK** (large primary) |
| No space | Same layout: "There isn't enough space on this iPhone. This video needs about 40 MB free." (`00b-parts.png`), checked on the tap, before any progress |

The page under the sheet stays as it was (the drawings use C2 paused at 0:41 with the line).

---

## 15. Contrast (WCAG 2.x; text 4.5, glyphs and edges 3)

Computed with white alphas composited on the surface named.

| Pair | Ratio | Where |
|---|---|---|
| White on black 60% over a white frame | 5.74 | Labels in the video (worst case), the Day 1 badge |
| White on black 60% over a dimmed white frame | 12.63 | A label on the waiting half |
| `camText2` on `camBg` | 11.17 | Prompt bodies, percent, the rider's tile names |
| `camText2` on black | 12.68 | Captions, ranges, the hint, the time's total |
| `camText` on `camControl` over black | 13.58 | Note band, Take row, small buttons |
| `camText2` on `camControl` over black | 9.07 | Segmented others, the Take value, the placeholder |
| `camText2` on `camControl` over `camBg` | 6.94 | The Quality value and details in the sheet |
| `camText` on `camControl` over `camBg` | 9.89 | The Quality title, the caption text, rider tiles |
| `accent` on black / on `camBg` | 11.33 / 9.39 | Text buttons, handles, ring, Done |
| `accentInk` on `accent` | 8.54 | Primaries, the bubble, grips, PRO |
| #1A1A1A on white | 17.40 | The Export pill, the segmented chosen face, Band and Block lines |
| `accent` bar on `camLine` over `camBg` | 5.68 | Progress |
| `camText3` outline on black | 4.43 | The output frame outline (a shape: 3) |
| `accent` handle on black 65% over a white tile | 3.78 | A handle over the cut (a shape: 3) |

Exempt: the Day 1 card at 45% in Select mode (inactive), the dimmed half (picture content), disabled small buttons.

---

## 16. States

| Element | States drawn |
|---|---|
| Day 1 slot | Empty, offer, making, replacing, three failures, two menu-path failures, the Day 1 card (normal, Select mode, picture loading) |
| Day 30 card | Shown; gone after either button |
| Comparison stage | Large label, small labels with the line, Split (one half waiting), fitted landscape with the outline, filled landscape, a handle held (paused on the frame), loading, error |
| Take row | Menu (2 or more later takes), static (one) |
| Strips | Normal, playhead on one, held with the bubble, loading (no tiles) |
| Start here / End here | Enabled, disabled (`camText3`) |
| Field | Empty (placeholder), filled, focused on the rider, at the 48 limit |
| Style tiles | Free (PRO on four, Band chosen), the ring on the chosen |
| Export | Rows Free, rows Pro, preparing, preparing with the caption (alternative), saved, copied, failed, no space |

Pressed looks are `EditButtonStyle`'s (primary to `accentDark`, others 70%).

---

## 17. VoiceOver

As ux 10, word for word; the drawings name every element with its label in the `.pen` layer names. Two points for engineering:

- **The labels and the line are pixels**, so the stage's value says them ("Day 1, then Day 30"); they are never separate elements. The badge and the strip pictures are hidden.
- **Order on the comparison:** Close, title, Export, the stage (or its two halves), Position, Play, then the controls top to bottom. The part's two adjustable elements ("Day 1 start", "Day 1 end") replace the strip for VoiceOver.

---

## 18. Other phones and Dynamic Type

| Width | Rule |
|---|---|
| All | The stage is 42% of the screen height (never under 240); the output aspect-fits inside it; the composition scales with the output's width, so its proportions never change |
| 375 (SE, mini) | Gutter 16 leaves 343: the strips, the segmented control, the Take row and the field shrink to 343. **The five style tiles need 352** (5 x 64 + 4 x 8): see section 20, item 2 |
| 430 (Pro Max) | Strips 398 wide; tiles keep 64 |
| Takes page | The Day 1 section takes the column's width (20 gutter) |
| Dynamic Type | Sections 8 and 13; the Export sheet scrolls as the Edit page's does |

---

## 19. Where I differ from `ux.md`

1. **Redrawn, not copied.** ux 16 says the carried parts are copied from the approved designs; the brief's hard rule forbids opening any other `.pen`, so every carried part was redrawn from the approved PNGs, specs and the Swift files. The `.pen` was built from empty; the 16 other `.pen` files have the same SHA-256 before and after.
2. **Radii and buttons as built**, not as the older mockups: radius 8, marks 4, pictures 6 (record 0063), and the prompt card's buttons use `EditButtonStyle` small (30) as the unfinished take card does, not a 36 pt button (the app has no 36 size).
3. **The line at the top: 50 px, uppercased, up to two lines** in 90% of the width. ux 7.7 says one line at 1080 for 48 characters, which would need under 30 px (under 6 pt on the XR stage, unreadable in a phone feed). The 48-character limit stays.
4. **The rider carries the style tiles** above Cover's field row, so PRO tiles show while typing (ux C7 asks for them; Cover's rider has only the field).
5. **C5 lists five later takes** (Take 6 to Take 2), to keep one story across the screens; ux says three. It opens upward because the Take row sits low.
6. **"40%" is its own text** at the end of the making title row (tabular, `camText2`), so the title never jumps as the number changes; ux writes "Keeping your Day 1 video… 40%" as one string.
7. **The hint wraps to two lines** (140 wide) so Start here and End here fit beside it on one 32 row.
8. **The part's left words fade under the held bubble**, so the bubble never covers text (ux does not say).
9. **The output frame outline** for a fitted part (section 9), against ux 7.3's "nothing else is drawn on the stage".
10. **Extra files:** `T13b`, `C9b` (AX5 cannot show all its parts on one screen), `E2b` (Q2's alternative, no new words), `00b-parts.png` (the board's 2x export is capped at 8192 px, so the parts moved to their own board).
11. **T1's body keeps "without your edits"** as ux's wireframe does, even though Take 1 in the story has only a cut (the rule in ux 13 would drop it).
12. **T12's message says "its 6 takes (319.9 MB)"** to match the story; ux's example says 3 takes.

---

## 20. Found while drawing (for Gilfoyle)

1. **The Record float covers the last visible card** in T5 (as built everywhere); the Day 1 section pushes takes down by 92 (Day 1 card) to 222 (with the Day 30 card).
2. **Cover's style tiles overflow at 375 pt** (352 needed, 343 available) in the built `CoverPaneBody` too. Suggest the tile row scrolls horizontally, or the gap drops to 6 (346) with 62 wide tiles, for both Cover and this page.
3. **pen.dev measures "Day 30" 2.5 pt wider than it draws**, so the drawings use a smaller gap after a two-digit day to look like the specified 4 (12 at AX). Build to the spec's numbers, not the pixels.

---

## 21. Open questions

- **Q1 to Q3 (ux 15) stay with the founder.** The drawings use Q1's recommended Day 30 line; E2b shows Q2's alternative next to E3 (the decided path); Q3 needs no drawing.
- **The line's size and two lines** (section 19, item 3): confirm 50 px.
- **The 6 px seam** in Split screen: kept thin so the halves read as one video; 0 would let two similar walls merge.
- **The output frame outline** (section 9): keep, or leave the stage bare as ux says.
- **Tiles on the rider** (section 19, item 4).
- **C5 with five takes or three.**

---

## 22. How this file was made

`sh design/day-one/scripts/make.sh` deletes `day-one.pen`, runs the pen.dev CLI headless (`pen interactive`) with the scripts in order (tokens, fonts warmed, the screens, the boards), then exports every top-level frame at 2x and renames the PNGs to ux 16's names. No other `.pen` is opened, read by pen or written. Nothing in `repo/` was changed; the Swift files were read only.
