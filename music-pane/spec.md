Visual spec for Music on the Edit page (2026-12-20, with the founder's revision: green Music blocks with the song's waveform, teal Overlay blocks): the Music lane's blocks, the Music bar, the Volume and Fade panes, the song picker, import and delete, Storage's My music and Settings' Music credits, built on the approved Edit page and [[ux]].

# Music on the Edit page, visual spec

Source of behaviour and copy: [[ux]] (sections 3 to 8, and section 12 for Gilfoyle's rulings). Source of every Edit page part not named here: `design/edit-layout/spec.md` (approved by the founder): top bar 54, preview, playback row 36, track 196, strip or tool bar 64, panes 196, the notice, `itemSelected`, `itemWidth` 56. Nothing on the Edit page moves for Music except the lane it adds and the playhead's length.

Mockups are HTML/CSS rendered to PNG with headless Chrome (the pen.dev CLI was not used, as for edit-layout since 2026-11-23). 1 CSS px = 1 pt. Sources: `design/music-pane/mockup/` (`lib.mjs` is a copy of edit-layout's with the Music parts added, `screens.mjs`, `build.mjs`, `symbols.swift`). Run `node design/music-pane/mockup/build.mjs`; it measures every Edit screen, lists the bar widths per phone and the contrast pairs, and printed "all checks ok" for this set.

## 1. Screens

All at 402 x 874 (iPhone 16/17) unless named, exported at 3x to `design/music-pane/exports/`.

- `01-no-tool-music.png`: no tool open, take 1:40, two green Chillhop blocks with the song's waveform (0:00 to 1:00, 1:00 to 1:40), the 0.5 s join fades make a V at 1:00, teal Overlay blocks, Undo lit.
- `02-no-tool-empty-se.png`: iPhone SE 375 x 667, a fresh take: the three empty lanes ("+ photo", "+ Captions", "+ Music") and the strip of six tools.
- `03-music-selected.png`: Music bar, the second block selected (white frame, saffron handles), Overlay (teal) and Captions at 40%, the one-time notice "Drag to move. Drag an end to trim."
- `04-volume.png`: Volume pane (196), the block at -20 dB on the Default tick, "Apply to all music" lit.
- `05-fade.png`: Fade pane (196), Fade in 0.5 s, Fade out 2.0 s.
- `06-picker-moods-trying.png`: picker on Moods, Calm Piano being tried (accent disc with Pause, name in accent, the playback row shows Pause), "Powered by Stability AI" at the bottom.
- `07-picker-lofi.png`: picker on Lo-fi, idle.
- `08-picker-my-music.png`: picker on My music: Import from Files, a failed import of a protected file, an import at "Copying… 40%" with Stop, an imported song.
- `09-alert-first-import.png`: the first-import alert "Your own music" over My music's empty state.
- `10-delete-used-song.png`: deleting an imported song used by this take and another, in the app's confirm panel.
- `11-picker-replace.png`: picker in Replace mode on Lo-fi: rows say Use, a song being tried, the notice "Choose a song to replace Chillhop."
- `12-storage-my-music.png` (402 wide, full length): Storage page with "My music" in the breakdown and the "My music, largest first" section.
- `13a-settings-music-credits-row.png` (402 wide, full length): Settings with the new "Music credits" row above the version line.
- `13b-music-credits.png`: the Music credits page: the attribution line, then the licence's text from its start, cut by the screen (the page scrolls).
- `14-missing-song.png` (extra): an imported song whose file can't be read: the block grey and hatched with "Song missing" (no green, no waveform), the one-time notice.
- `15-picker-se.png` (extra): the picker on the SE, about 3.7 rows above the credit line.
- `16-music-bar-none.png` (extra): Music open with nothing selected: Add lit, the other five items dim, the notice "Tap a music block to change it." Green blocks under teal Overlay blocks at 40%.

Redrawn for the founder's revision (2026-12-20): `01`, `03`, `14`, `16` show the new colours; `02` has only empty lanes, and in `04` to `11` and `15` a pane or the picker covers the track. The whole set was rendered again.

The build also lays out 03, 04, 05 and 08 on the SE (not exported): every pane's content fits its 196 or 216, and only the Music bar scrolls (section 3).

## 2. Track: the Music lane

| Part | Value (pt, track coordinates; the track starts at y 580 on 402 x 874) |
|---|---|
| Music lane | y 156 to 192, 36 tall, below Captions (Gilfoyle's ruling: the lane stays at the bottom) |
| Playhead | now runs from y 0 to 192 (it ended at 156 before Music); 2 wide white on a 4 wide black line, as built |
| Block | x = time x + 1, width = length x 32 pt/s - 2 (so two blocks at a join show a 2 pt gap), y 159, height 30, fill `musicBlock` #3B8540 (green), no corner radius (as Overlay's blocks) |
| Waveform | the song's own waveform, drawn first (under the ramps and the name): a filled shape symmetric about the block's middle (y 15 of 30), half-height = peak x 12, so it spans at most 24 of the 30 with 3 clear above and below; at least 0.5 each way, so silence shows as a 1 pt line. Fill `musicWave` #295D2D (the green with black 30%). 20 peaks per second of song, each the largest absolute sample in its 50 ms, scaled to the song's loudest peak = 1, linear; at 32 pt/s that is a point every 1.6 pt, joined into one path. A block shows the part of the song it plays: a copy that starts the song again starts its waveform again (`01`: the second block's quiet intro) |
| Block content | `music.note` 13 camText at the block's visible left + 6, gap 5, then the song name SemiBold 15 (Plus Jakarta Sans 600, camText; Gilfoyle's ruling 4), one line, clipped. The content starts after a fade-in ramp (left = fade-in width + 6), so the glyph never sits on the slope. It stays in view when the block starts left of the screen, like Overlay's number |
| Fade ramp | a triangle from the bottom corner to full height over the fade's length (0.5 s = 16 pt at the default 32 pt/s), filled black 35%, plus a 1 pt slope line in camText3 (white 45%) from the bottom corner to the top. Fade in at the left end, fade out at the right end. Two blocks with join fades make a V |
| Selected block | a 2 pt white frame 3 pt outside the block at the sides and 2 pt above and below (so 34 tall), plus saffron handles 14 x 34 outside the frame (x - 17 and x + w + 3), each with a 2 x 12 accentInk grip, radius 1. Same as Overlay's selected block |
| Dim lanes | with Music open, Overlay and Captions draw at 40% and take no touches; the filmstrip and ruler stay at full strength |
| Missing song | the block keeps its place and length but loses its colour: `laneBlock` #2E2E2E with the B-roll hatch (camControl stripes 2.5 wide every 8.5, 135 degrees), no waveform (there is no file to read), no ramps; content `exclamationmark.triangle` 13 accent, then "Song missing" SemiBold 15 camText2. Grey says "no song here" before the words do |
| Empty lane | the dashed empty bar as Captions (1 pt dashed camText3, 24 tall at y 162, from the take's start to its end); content at its visible left + 8: `plus` 10 semibold camText2, gap 4, "Music" Plus Jakarta 600 12 camText2 |

The empty Overlay lane shows `plus` + `photo` as the founder changed it on 2026-12-07; drawn that way here so the three empty lanes read as one family.

**Overlay blocks are teal** (the founder's revision, 2026-12-20): fill `overlayBlock` #17717A in place of `laneBlock`; the thumbnail, the number (Bold 12 camText), the selected frame and handles, and the dim state are unchanged. **Captions blocks stay `laneBlock`** #2E2E2E and the playing line stays saffron, so each lane has its own colour: Overlay teal, Captions grey, Music green.

**Waveforms, for engineers:** the app never computes a waveform while drawing the track.

- **Built-in songs:** the peaks are computed when the songs are bundled (a build-time step next to the loudness), stored beside each song as 20 values per second, 0 to 255 (one byte each, 1,200 bytes for a 60 s song), and read with the song's metadata.
- **Imported songs:** the peaks are computed once at import, in the same pass as "Checking the volume…" ([[ux]] 5.6), and stored with the copied file; a missing file means no waveform and the grey hatched block.
- **Drawing:** one path per visible block, from the peaks between the block's song start and its end; at other zooms pick or merge peaks so a point lands at least every 1 pt (max of the merged peaks, never an average, so a beat stays visible).
- The mockup's peaks are the real Chillhop (`design/music/library/01-chill-lofi.wav`), computed by `mockup/wave.py` with ffmpeg into `mockup/assets/waves/chillhop.json`.

## 3. Strip and Music bar

- **Strip:** Music is the sixth tool, after Overlay: `music.note` regular, label "Music". Six tools need 4 + 6 x 56 = 340, so the strip fits every phone from the SE up. With the dual tool it is 396 (scrolls 21 on the SE, 6 on 390, as edit-layout already handles).
- **Music bar:** "<<" 44 at x 4, the hairline (9), then six items of 56: Add, Volume, Fade, Duplicate, Replace, Delete. Width 4 + 44 + 9 + 336 = 393. It fits 402 and 440, scrolls 18 on the SE and 3 on 390, like the Captions bar (402). No Trim item (Gilfoyle's ruling: trimming is the block's handles).

| Item | Symbol | Nothing selected | A block selected |
|---|---|---|---|
| Add | `music.note.list` | lit (camText2 glyph and label) | lit |
| Volume | `speaker.wave.2` | camText3, disabled | lit; `itemSelected` when its pane is open |
| Fade | `righttriangle` | camText3, disabled | lit; `itemSelected` when open |
| Duplicate | `plus.square.on.square` | camText3, disabled | lit |
| Replace | `arrow.triangle.2.circlepath` | camText3, disabled | lit; `itemSelected` while the Replace picker is open |
| Delete | `trash` | camText3, disabled | lit |

Items as every bar (edit-layout spec): glyph 22 regular in a 24 box, 4 gap, label Plus Jakarta SemiBold 11 camText2. Selected = accent glyph and Bold label, no face (`itemSelected`).

## 4. Volume pane (196, over the track)

Padding 12 top and bottom, 16 at the sides; content 176 of 196.

| Row | Height | Contents |
|---|---|---|
| Block line | 18 | "Chillhop · 1:00 to 1:40", SemiBold 13 camText2, tabular figures |
| Gap | 12 | |
| Slider row | 44 | `speaker.fill` 15 camText2 in a 24 box, 8, the slider, 8, `speaker.wave.3.fill` 15 camText2 in a 24 box, the value in a 56 column right-aligned SemiBold 13 camText ("-20 dB", hyphen-minus) |
| Default label | 18 | "Default", Plus Jakarta 500 11 camText2, centred under the tick, 4 from the row's top |
| Gap | 16 | |
| Apply to all music | 44 | full width, camControl face, radius 8, Bold 15 camText; at 45% when every block already has this level |

**Slider** (also used by Fade): rail 2 tall, radius 1, white 20%; the filled part accent from the left to the knob; knob 22 white circle with a 0 1 3 black 35% shadow, centred on the value; the hit area is the whole 44 row. Volume's tick: 2 x 12 camText2 at -20 dB (the rail's middle), radius 1. At 402 the volume rail is 250 wide (402 - 32 - 24 - 8 - 8 - 24 - 56); -40 dB at the left, 0 dB at the right.

Screen 04 shows the selected block at -20 dB with Apply lit, which assumes the first block was set to another level earlier (for example -16 dB); with every block at -20 the button would be at 45%.

## 5. Fade pane (196, over the track)

Padding 12/16; content 174 of 196: block line 18, gap 12, Fade in row 44, gap 8, Fade out row 44, gap 8, hint 16, padding 12.

- Row: the name in a 72 column SemiBold 13 camText, the slider (no tick), the value in a 56 column right-aligned SemiBold 13 camText ("0.5 s"). Rail 242 wide at 402. Range 0 to 5 s.
- Hint: "Fades show as slopes at the ends of the block." Medium 13 camText2, wraps if it must.

## 6. Song picker (260, over the track and the bar)

From the track's top (y 580 at 402; 407 on the SE) to the screen's bottom, camBg, above the strip and the bar. The preview, the playback row and the notice stay visible.

| Part | Value |
|---|---|
| Header | 44 tall, 1 pt camLine on top. `chevron.left` 18 semibold camText in a 44 box at x 4 (closes back to the Music bar), the hairline (9), then the tabs |
| Tabs | My music, Moods, Lo-fi. Each 44 tall, padding 0 12, Plus Jakarta 15: selected 700 accent, others 600 camText2. No underline, no face (`itemSelected`) |
| Body | 216 (track 196 + bar 64 - header 44), 1 pt camLine on top. The list is 191 tall with the credit line, 215 without, and scrolls |
| Credit line | Moods and Lo-fi only: 24 tall, pinned at the body's bottom, "Powered by Stability AI" Plus Jakarta 500 11 camText2, centred. Not on My music |
| Home area | the picker's camBg runs under it (34 on Face ID phones, 0 on the SE) |

**Song row** (52): padding 0 16 0 4.

- Try target 44 x 44 at x 4, holding a 32 disc: idle camControl with `play.fill` 13 semibold camText (2 pt right of centre, optical); trying accent with `pause.fill` 13 accentInk; starting a try camControl with a small spinner.
- Name column from x 56 (4 + 44 + 8): name Plus Jakarta 600 15 (camText, accent while trying), detail Medium 12 camText2 ("Cozy, steady · 1:00"), gap 1, one line each.
- Button: 64 x 32, camControl, radius 8, Bold 13 camText, its right edge 16 from the screen's edge (x 322 to 386 at 402), centred vertically. "Add" in Add mode, "Use" in Replace mode, "Stop" on an importing row, "OK" on an error row. The row's whole 52 height is the button's hit area on that side.
- Hairline: 1 pt camLine from x 56 to the right edge; none under the last row.

**My music rows:**

- Import from Files (always first): the disc holds `folder.badge.plus` 15 accent; title "Import from Files" 600 15 accent; detail "Audio files up to 10 minutes". No button.
- Importing: a 32 progress ring (3 pt, camControl track, accent arc) in the try slot; the song's name; detail "Copying… 40%", later "Checking the volume…"; Stop.
- Failed import: its own height (min 52, padding 8); `exclamationmark.triangle` 18 accent at the top of the 44 slot; the file's name 600 15 camText; the message Medium 12 camText2, wrapping, 12 clear of the button; OK. It stays where the import row was, at the top under Import from Files.
- Empty: under the Import row, "Songs you import are copied into Sayfie and stay on this iPhone." Medium 13 camText2, 16 from the top and sides.

**Replace mode:** the same picker on the tab used last, rows say Use, Replace is `itemSelected` in the bar under it (covered), and the notice "Choose a song to replace Chillhop." stays at the preview's top while the picker is open.

**Trying:** the playback row's Play shows `pause.fill` while a song is tried; the other blocks on the take are silent (behaviour in [[ux]] 5.1).

On the SE: 3.7 rows show above the credit line (191 / 52), as [[ux]] 6.6 expected.

## 7. First-import alert and delete confirmation

- **First-import alert** (`09`): the iOS system alert, not a custom view. Title "Your own music", message "Use only music you have the rights to. Songs from Apple Music or Spotify can't be imported.", buttons Cancel and "Choose a song" (preferred, so bold). The mockup draws it in iOS 18's dark style (270 wide, radius 14), as `design/storage-privacy` did; iOS 26 and 27 draw their own, the code uses `.alert`.
- **Delete a used song** (`10`): the built `ConfirmPanel` (`design/confirm-panel/spec.md`), at the screen's bottom over a black 55% scrim: title Bricolage 600 20 `Delete "my-intro-beat"?`, message Medium 15 camText2 "Used in 2 takes, this one too. It's removed from them, and Undo can't bring it back.", a 44 outline button in rec with `trash` 18 and "Delete song", 8, Cancel 44 on camControl; padding 20 16, bottom 8 + home. Behind it the row is swiped 74 left, showing iOS's red Delete action. The message follows [[ux]] 5.7's four variants with "Delete it and remove it from them?" replaced (see section 11).
- **Delete an unused song:** no confirmation (as [[ux]]).

## 8. Storage page, My music (`12`)

- Breakdown: a new row "My music | 3 | 24 MB" after "Day 1 videos", same columns as the built rows (name flex, count 40 right, size 72 right, Medium 14).
- Section header "My music, largest first" (SemiBold 13 camText2, as "Takes, largest first"), after Day 1 videos.
- Song rows: camBg cards, radius 8, 10 apart, padding 8 14 8 8: a 44 tile (camControl, radius 6, `music.note` 18 camText2), 12, then the name Bold 14 camText with the size Bold 15 right, and the detail Medium 12 camText2 "2:14 · Used in 2 takes" or "3:05 · Not used". Largest first.
- Delete: swipe left on a row, the same rules and confirmation as the picker.

## 9. Settings, Music credits (`13a`, `13b`)

- Settings: a group of its own, without a header, between "Storage and privacy" and the version line: one link row "Music credits" (52, Medium 14 camText, `chevron.right` 14 semibold camText2), as the built `SettingsLinkRow`.
- Music credits page: the app's list page (black, "‹ Settings" accent, large title Bricolage 700 34 "Music credits"). A camBg card radius 8 with "Sayfie's songs were made with Stable Audio 3." and "Powered by Stability AI." (Medium 15 camText); the header "Notice"; a second card with, first, the attribution line "This Stability AI Model is licensed under the Stability AI Community License, Copyright © Stability AI Ltd. All Rights Reserved" (Medium 14 camText, 14 below it), then the licence's full text word for word (`design/music/Stability-AI-Community-License-2024-07-05.md`), Medium 14 camText2, one paragraph per licence paragraph, 10 apart, as long as it needs; the page scrolls (Gilfoyle's ruling 3).

## 10. Tokens and symbols

**Tokens** (existing, `design/edit-layout/spec.md`): black #000000, camBg #1A1A1A, camText #FFFFFF, camText2 white 79%, camText3 white 45%, camControl white 18%, camLine white 16%, accent #F0B449, accentInk #2E2008, rec #E1573A, laneBlock #2E2E2E, noticeFace #434343, radius 8 (notices 4). New values, not tokens: the ramp's black 35% and the slider rail's white 20%.

**New tokens** (the founder's revision, 2026-12-20; colour assets in the app's catalogue, dark only like the camera tokens):

| Token | Hex | Use | White text on it |
|---|---|---|---|
| `musicBlock` | #3B8540 (green, hue 124; made a little lighter by the founder, 2026-12-20) | Music block fill | 4.55:1 (song name SemiBold 15) |
| `musicWave` | #295D2D (`musicBlock` with black 30%) | the waveform inside a Music block | 7.78:1; 8.53 on a ramp, 12.2 on a ramp over the wave |
| `overlayBlock` | #17717A (teal, hue 185) | Overlay block fill | 5.71:1 (number Bold 12) |

- **Apart from each other and from saffron:** green and teal differ by 61 degrees of hue and 1.25:1 in lightness, so the lanes are also told apart by what is in them (thumbnail and number vs waveform and song name) and by their place, never by colour alone. Saffron (hue 38) is 2.45:1 against the green and 3.08:1 against the teal, and only marks the selected handles and the playing caption.
- **On the track's black:** green 4.62:1, teal 3.68:1, so a block's edges read as a shape (3:1).
- **Waveform:** 1.71:1 against the green, a texture under the name that never lowers the name's contrast (the wave is darker than the block).
- **Dim 40%** (lanes inert while another tool is open): the number on teal 2.55:1 and the name on green 2.34:1, the teal block 1.43:1 on black; dimmed lanes take no touches and only need to be recognisable, as the grey blocks before them.
- **Selected:** the white frame on the green 4.55:1, the saffron handles on black 11.3:1 (they sit outside the frame, on the black lane).

**Type:** Plus Jakarta Sans for everything on the page, Bricolage Grotesque for page titles and the confirm panel's title, as built.

**Contrast** (from the build): song name on green 4.55, on the waveform 7.78, on a ramp 8.53; Overlay number on teal 5.71; "Song missing" on grey 9.1; "+ Music" 12.7; tried name accent on camBg 9.4; detail and credit camText2 on camBg 11.2; pill words 9.9; "Delete song" rec on camBg 4.66 (as built). The ramp shade against the green is 1.87 (1.57 over the waveform) and its slope line 3.09: decoration, the fade's value is in the Fade pane and VoiceOver.

**SF Symbols**, every one checked with `NSImage(systemSymbolName:)` on this Mac (`mockup/symbols.swift`, all exist):

- New for Music: `music.note` (strip, block, Storage tile), `music.note.list` (Add), `speaker.wave.2` (Volume), `righttriangle` (Fade), `plus.square.on.square` (Duplicate), `arrow.triangle.2.circlepath` (Replace), `trash` (Delete, confirm panel), `speaker.fill` and `speaker.wave.3.fill` (Volume rail ends), `folder.badge.plus` (Import from Files), `exclamationmark.triangle` (failed import, missing song), `plus` (empty lane).
- Already in the app: `xmark`, `chevron.left`, `chevron.left.2`, `chevron.right`, `play.fill`, `pause.fill`, `arrow.up.left.and.arrow.down.right`, `arrow.uturn.backward`, `arrow.uturn.forward`, `scissors`, `captions.bubble`, `photo`, `crop`, `photo.on.rectangle.angled`, `iphone`, `icloud.slash`.
- Checked and not used: `music.note.badge.plus` does **not exist**; `waveform.badge.plus` exists (an alternative for Add).

## 11. Deviations from [[ux]] and additions

1. **Deleting a used song uses the built confirm panel, not an alert** ([[ux]] 5.7 and 6.8). Since 2026-11-30 every delete confirmation in the app is `ConfirmPanel`; an alert here would be the only one. The copy splits into a title (`Delete "<song>"?`) and a message that keeps [[ux]]'s "Used in 2 takes, this one too." and adds that Undo can't bring it back ([[ux]] 10.2). The button says "Delete song". Copy for Gilfoyle to confirm.
2. **The ramp has a 1 pt slope line** (camText3) on top of [[ux]]'s black 35% triangle. Over the waveform the shade alone is 1.57:1 and the V at a join nearly disappears; the line makes the fade's length readable.
3. **The block's content starts after the fade-in ramp**, so the glyph and the name never sit on the slope (not in [[ux]]).
4. **A failed import names the file** above the message ([[ux]] 6.7 shows the message alone), so she knows which song failed when she imported several. The row stays at the top, where the import was.
5. **The picker's list is 191 tall** with the credit line, not 192: the header's and the body's 1 pt camLines both take a point.
6. **The empty Overlay lane shows `plus` + `photo`** in `02`, the founder's change of 2026-12-07 (edit-layout spec), where [[ux]] 3.2 still calls it "+ Overlay".
7. **Music blocks are green with the song's waveform, Overlay blocks teal** (the founder's revision, 2026-12-20). [[ux]] 3.2 and the built app use `laneBlock` grey for both. A missing song keeps the grey, hatched (section 2).

No other deviation: lane order, bar items, pane heights (176 and 174), picker 260, tabs without a face, dB values, the credit line on the song tabs only, and all copy are as [[ux]] and its section 12.

## 12. Open questions

1. **Delete copy** in the confirm panel (deviation 1): keep "It's removed from them, and Undo can't bring it back." or [[ux]]'s "Delete it and remove it from them?" as the message?
2. **Storage's My music rows and Select mode:** the built Storage page selects takes with Select, it has no swipe actions. Should songs join Select (one way to delete on the page) rather than swipe left?
3. **The Notice text** on Music credits must come from the Stable Audio 3 licence (answered by ruling 3 below; `13b` now shows it).
4. **Music names at 13 vs Overlay numbers at 15:** the names follow [[ux]] (SemiBold 13) because they are words that need room; Overlay's selected number is 15. Fine as two kinds of label, or should both be 13?
5. **Add glyph:** `music.note.list` reads as "a list of songs"; `waveform.badge.plus` is the other existing choice if "add" must show.

## Gilfoyle's rulings on the open questions (2026-12-20)

1. **Deleting a used song** uses the built ConfirmPanel with the ui-designer's copy ("Used in 2 takes, this one too. It's removed from them, and Undo can't bring it back.", "Delete song"). ux.md 5.9's alert yields to the panel every delete in the app uses.
2. **Storage page:** imported songs follow the page's built Select and Delete, like takes, not a swipe.
3. **The Notice text** is the licence's own line: "This Stability AI Model is licensed under the Stability AI Community License, Copyright © Stability AI Ltd. All Rights Reserved", with the licence's full text below it (`~/biz/sayfie/design/music/` keeps the copy read on 2026-12-20).
4. **The block's name is SemiBold 15**, like the Overlay number and the caption words, so the three lanes read alike. Redrawn at 15 with the founder's colour revision (`01`, `03`, `14`, `16`).
5. **Add keeps `music.note.list`.**
