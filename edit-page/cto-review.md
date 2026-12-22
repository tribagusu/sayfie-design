CTO review of the Edit page design phase: round 5 (CapCut's component scale on every frame, the cover crop, a growing song list, b-roll gestures), round 4 (trim on the track with no pane, CapCut-style tabs, no edit chips, the size slider), round 3 (the permanent filmstrip track, Export in the top bar, Lines and the line editor as pane states with hand timing on the track) with my calls; round 2 (everything dark, CapCut as the model, small radii, a sharp preview); then the round 1 review: what the UX plan and the screens get right, my calls on the designers' open questions (the export row hidden while a pane is open, times in the kept video everywhere but Trim, the Lines sheet at the under-the-preview height, line edits kept by their own Save), what changes in the records and the spec, and the two things the founder decides.

# The Edit page: CTO review

Written by Gilfoyle on 2026-10-16, the same afternoon the founder decided the page in grill mode (`eng/decisions.md`), over [[ux]] (`design/edit-page/ux.md`, 1058 lines) and [[spec]] (`design/edit-page/spec.md`, `edit-page.pen`, 14 PNGs in `exports/`). The brief is [[brief]], the exploration [[exploration]]. Nothing in `repo/` changed; the build waits for the founder's approval of this folder and of the theme ([[cto-review]] in `design/theme/`), because the page is drawn on the theme's tokens.

## Round 5 (2026-10-16, night): CapCut's component scale, the cover crop, the song list

After round 4 the founder found the buttons, steppers, rows and tabs too big and inconsistent (the app's design mixed with CapCut's) and asked for CapCut's sizes and a little less rounding; he also asked whether b-roll and the cover picture can be moved and resized, and said more songs will come (decisions 23 to 26, the brief's Addendum 4). The ui-designer measured CapCut's screens and wrote the scale into `spec.md` ("The component scale"): body 14, control names 13, secondary 12, captions 11; rows 44; buttons 36 (small 30, 44 only in the sheets); compact steppers (−) 32 x 28, value, (+); fields 40, segmented 30, toggles 40 x 24, slider rows 28; tabs 14 SemiBold in a 36 row; strip tiles 64 x 56; icons 22 / 20 / 16 / 14 / 12; radius 4, 3 on marks under 24 pt, 0 on every picture; touch 44 x 44 always. All 20 PNGs re-exported; the Lines rows went from 17 pt / 52 to 14 pt / 44, Add from Photos to 36 tall, the Export pill to 80 x 30. The ux-designer's round (ux 8.3, 8.4, 8.6, 11, 13) carries the rules.

What the round settles, and I accept:

- **The cover is a crop**: zoom 100 to 300 %, the picture's edges stop at the shape's edges so a cover never shows black (black on purpose belongs to Frame); a drag or pinch inside the text's box moves the text, anywhere else the picture; changing the shape keeps the crop, translated; a Crop row with a compact zoom stepper and Reset (crop only), a tap on the picture centres the crop there, VoiceOver actions Move, Zoom, Reset crop.
- **Music is a list**, None first, songs in catalogue order with new ones at the end, a 28 pt sample disc per row that plays the song alone (up to 15 s) without choosing it, a tap on the row chooses it and plays the take with it; one sound at a time; the volume pinned under the list. A song a later version no longer ships: the take keeps its id and name, plays and exports as None, a band names it, and the song returns if a later version brings it back.
- **B-roll gestures**: a Placed item stays inside the output frame, never smaller than a quarter of the frame's shorter side, snaps to fill Frame's black area within 8 pt; in the B-Roll pane touches on the preview act on the b-roll, never on the take; on the track the block moves in time and its ends resize.
- **Drawn small, touched at 44**: every control's touch area is at least 44 x 44 however small it is drawn; overlapping areas split at the midpoint, and spacing grows if that leaves one under 44; 11 and 12 pt text is secondary only, never a control's only label.

My calls on the open questions:

| Question | Call | Why |
|---|---|---|
| Control names 13 pt (ux 13.3's floor) or CapCut's 11 | **13** | A second-language reader on an XR; CapCut's 11 is the one size we do not copy. |
| The 40 x 24 toggle: a custom `ToggleStyle` or the 51 x 31 system switch as the one control outside the scale | **Custom** | A single out-of-scale control is exactly the inconsistency the founder named; a `ToggleStyle` is small, and VoiceOver still reads it as a switch. |
| New songs: bundled with each update, or downloaded | **Bundled** | A download means a catalogue server of ours, and the privacy rule says no server; revisit if the list passes about 20 songs. |
| Tap to centre on every canvas (Cover, Frame, a Placed b-roll) | **One rule for all three** | Decided now so the Frame and B-Roll slices start from it. |
| Three small departures from ux.md in the drawing (the volume note in the list footer, the colour dots of Cover on the TEXT row, 32 pt b-roll thumbnails in 48 rows) | **The drawing** | Each is a tighter use of the pane at the new scale; `ux.md` follows. |

## Round 4 (2026-10-16, night): trim on the track, tabs, no chips

The founder approved round 3 and asked for five small things (decisions 18 to 22, the brief's Addendum 3): no "Edited" or "Timed by you" chips, CapCut-style tabs in Customize, Size as a slider, trim directly on the track with no pane, and b-roll placed in the frame's empty area (a note for the B-Roll slice). Both designers updated in parallel: `ux.md` (1439 lines) and `edit-page.pen` with `spec.md`; the PNGs that changed are `02-trim`, the new `02b-trim-undo`, `03b-lines-list`, `05-cover`, `11-customize`, the board, and the four frames that carried the clock on a hand-timed block.

What the round settles, and I accept:

- **Trim on the track** (ux 8.1, 5.3): the clip can be selected only with no pane open; a drag on the clip's body always scrubs; the handles exist only while the clip is selected, so a scrub can never trim; a touch inside a handle's 44 pt area owns the drag; release writes at once and "Trimmed. / Undo" replaces the hint's words for 5 s, never covering Start here and End here; a tap on a block or the picture deselects. Times while selected are the original's (the playback row reads "0:02.4 / 1:12"), playback stays inside the kept range. No Reset button: the whole take comes back by dragging a handle out to the take's end (VoiceOver gets "Back to the take's start / end"); the XR walk decides whether a "Whole take" button is needed.
- **The tabs** (`11`): SemiBold 15 in one weight so the row never shifts, a thin `camLine` under the row, the active tab's 2 pt line `camText`, not saffron: white means "where you are" (the chosen ring, the playhead, the selected clip), saffron means "do" or "running", and the saffron slider right under the tabs would fight a saffron line. Switching tabs swaps the body with no slide; Customize opens on the tab last used.
- **Size** as a continuous slider (Cover's pinch sets the same value), "Smaller" and "Larger" at the ends, the value as a word (Extra small to Extra large, Medium the default), range 0.85 to 1.6; the top of the range is checked on the XR in the Captions round (a two-line Spotlight caption must fit a 9:16 frame).
- **The Lines list** shows "23 lines" and "Undo all edits" only when there is something to undo; the "Better timing ready" band names the lines it means ("You changed the timing of 3 lines").
- **Build order**: the track round includes trim and the Undo line; the pane mechanics are proven on Captions, not Frame (Captions is next in the slice order, fully designed, and exercises the three-part draft, the reserved lane and the folding of the other lanes).

## Round 3 (2026-10-16, late evening): the track, Export in the top bar, Lines as pane states

After round 2 the founder asked for a scrubbable timeline when a caption's timing is stepped with − / +, chose the Export pill (`01d`), and asked why panes and not sheets; the grill ended in decisions 13 to 17 (`eng/decisions.md`, the brief's Addendum 2): a permanent one-clip filmstrip track in CapCut's way, Export in the top bar with More gone, caption timing edited by hand with the track in sight and "Play this line", Lines and the line editor as pane states, the bottom bar for panes and iOS's top bar for the few real sheets. Both designers redrew in parallel: `ux.md` (1367 lines, section 5 now "The track" with the measured smoothness criteria T1 to T9, 8.2.1 the Captions states, 8.2.2 the hand-timing rules, risks R17 to R19) and `edit-page.pen` with `spec.md` and 19 PNGs (`03b-lines-list`, `03e-line-editor`, `03f-track-zoomed`, `08-export-sheet`, `11-customize` among them; `01d`, `03b-lines-sheet` and `08-save-to-photos` retired).

What the round settles, and I accept:

- **The track** (spec): a 36 pt playback row above it ("0:20 / 1:10", play, full screen; the picture carries nothing any more, CapCut's row), the filmstrip 56 pt in portrait tiles of 32 x 56 (faces whole, about 6 MB of cache for a 30-minute take), lanes above it only when they have content (captions 24, b-roll 24, music 16), a 2 pt white playhead fixed at the centre, 32 pt a second by default, 200 at the closest, the whole take at the farthest, pinch about the playhead. With a pane open its own lane always shows and the others fold to 6 pt bars, so nothing moves under the thumb. With no pane the track shows the kept clip; Trim shows the whole original with the cut ends dimmed and handles on the clip, releasing a handle scrolls the edge under the playhead, and Start here / End here set an edge from the playhead.
- **The summary under the track**, one line plus the privacy line, the large name gone (the top bar carries it): the track must not jump by 60 pt every time a pane opens.
- **One bar rule on every level**: ✓ keeps what is pending and goes up one level; ✕ and ‹ go up without keeping it; a 5-second Undo line follows any drop. In the Lines list ✓ and ‹ do the same, since every action there is saved as it happens.
- **The hand-timing rules** (ux 8.2.2): a line lasts at least 0.3 s, Start never passes End, a line stops at its neighbour with a haptic, a disabled button and a hint, the neighbour never moves; "Play this line" plays the unsaved edit from 2 s before to 2 s after and turns into Stop; "Timed by you" beside "Edited"; a later listen treats hand-timed lines as fixed points and fits the rest between them, and the "Better timing ready" band asks before touching them. To be tested in `SayfieCore` first (R19).
- **Customize is a fourth pane state** (`11`), not a sheet, and **Cover loses its frame well**: the frame under the playhead is the cover's frame, as CapCut does it. Both the ux-designer's proposals, taken because decision 16 leaves real sheets only for Export, the primers and the Pro pane.
- **The Export sheet** (`08`): iOS's top bar (Cancel, "Export"), Quality, Captions, Music, Cover image ("Also saved to Photos as a picture"), Save to Photos and Share stacked. The cover is never shared.

My calls on the open questions:

| Question | Call | Why |
|---|---|---|
| Hide the top bar while a pane is open (it holds only the name; 44 pt for the stage) | **Keep it** | The name is the user's bearing while the rest of the page changes shape; 44 pt of stage is not worth losing it. CapCut keeps its top bar too. |
| Thumbnails 32 x 56 portrait or 56 x 56 square like CapCut | **Portrait** | Faces stay whole, the cache is a third smaller, and a landscape take gets its own 56 x 32 tiles. |
| The music lane: mint (drawn) or neutral | **Mint, my lean reversed** | CapCut's audio lane is green and CapCut is now the model; the lane's hue is a familiarity cue, not a status. The founder's word closes it. |
| The Trim pane's extra buttons, Start here and End here (the ux-designer's addition) | **Keep** | Setting an edge from the playhead is the precise path a scrubbable track invites, and CapCut has no equivalent to confuse it with. |

For the build to carry, besides the earlier rounds' notes: the track is its own round and closes only when T1 (60 fps scrub on the XR with a 30-minute take), T3 (the exact frame within 150 ms of release), T5 (thumbnails once, about one a second, low resolution, in Caches) and T7 (memory flat with take length) pass on the XR; the playhead is driven by the player's clock; the hand-timing rules land in the package with their tests before any screen; Captions round 5 splits into 5a (the Lines list) and 5b (the line editor and the timing rules).

## Round 2 (2026-10-16, the same evening): CapCut as the model

The founder saw six screens and changed three things, now decisions 10 to 12 in `eng/decisions.md` and the brief's addendum: everything inside Edit is dark, the sheets too; less rounding, a sharp preview picture; CapCut as the main model so the user feels at home. Both designers redrew in parallel: `ux.md` (1144 lines, a revision note at its top, section 3.5 "CapCut as the model: what we take, what we leave") and `edit-page.pen` plus `spec.md` and 18 PNGs (four new: `01d` export in the top bar, `03e` the dark line editor, `09` the Pro short pane, `10` the dark speech primer).

What the redraw settles, and I accept:

- **The page is black** (status bar, top bar, stage, ribbon, summary), and everything that slides over it or sits under it (the strip, the pane, the bottom bar, every sheet) is `camBg`. The preview blends into the page as in CapCut. No new token; the theme's `rec` appears once, for "Delete line".
- **One radius, 6 pt**, on tiles, rows, buttons, bands, fields, wells, thumbnails and the top corners of every sheet; 0 on the picture, the stage, the Frame outline and the cover's selection box; 3 on marks under 24 pt; circles stay round. The radius table is in `spec.md`.
- **The pane bar at the bottom, CapCut's way**: 48 pt, the pane's name centred (PRO beside it on Free), ✕ left in `camText2`, ✓ right as a bare 26 pt saffron check, 44 pt targets; the pane body sits between the ribbon and the bar (326 pt on the XR). The strip cross-fades into the bar; the bar ignores taps for 0.3 s so a double tap on a tile cannot land on ✕. VoiceOver: the name (a heading), the body, ✕, ✓; the escape gesture does nothing while a pane is open.
- **Every sheet pins dark and `.tint(accent)` again itself** (a sheet does not inherit the page's tint); the primers and the export sheets take their scheme from the caller, dark from Edit and light from the camera (ux R14). The app's brown tint appears nowhere in Edit. Every new pair is tabled with its ratio in `spec.md` (the lowest: `rec` on `camBg` 4.66, the `camText3` border 3.41, all passing).
- **The dark Lines sheet's reading rules** (ux 7.8): the saffron bar means "playing" and nothing else; "Edited" is an outlined grey chip; "Said differently" an outlined chip with saffron text; the difference card its own lighter surface; "Showing what you said" a mint check with words, never a mint fill.
- **Cover's keyboard**: the bar goes under the keyboard, the text field rides on it with a "Done" that only closes the keyboard, so ✓ keeps one meaning.
- **A Frame that is not Original shows a 1 pt `camText3` outline** around the output frame, in the pane and after it is applied. This replaces round 1's rule "black on the preview is black in the export", which a black stage cannot carry; the outline carries it better, because it shows the export's edge even where the video fills it. Accepted.

My calls on the new questions:

| Question | Call | Why |
|---|---|---|
| Save to Photos and Share as a row under the summary (`01a`) or an Export pill in the top bar like CapCut (`01d`) | **The row (`01a`)**, my recommendation; the founder's word closes it, since `01d` is the more CapCut-like top bar | The pill adds a tap to every save (Export, then Save or Share), needs the word "Export" that ux.md argued against for a second-language reader, and hides Share. The 64 pt of picture it gains matter less on a page whose picture already runs 468 pt. Confidence: medium. |
| ✕ in the bottom bar, which CapCut's App Store screens do not show (they show only the name and ✓) | **Keep ✕ at the left** | Decision 4 wants a cancel per pane and no "Keep your changes?"; CapCut's ✓ at the right is the habit we reuse, and ✕ beside the name is self-explanatory. The risk R1 ("✕ read as close and keep") stays. |
| The 5-second Undo line after ✕ ("Trim changes dropped." with Undo), now or after the walk | **Now, in the pane mechanics round** | ✕ is in the thumb's path at the bottom and CapCut gives users no ✕ habit; the line is cheap and is the fix the walk would ask for anyway. |
| The ✓ without a disc | **Keep** | It is CapCut's, 11.33 : 1 on black; the XR walk decides whether the disc comes back. |
| iOS's own surfaces (the photo picker, the share sheet, permission dialogs) light over the dark page in Light Mode | **Accept** | They cannot be pinned without replacing them; a custom photo grid would need full Photos access, against the privacy rule's spirit. Written as ux R13. |

Two things for the build to carry from the redraw, besides the round 1 notes below: inside Trim the ribbon's right label must read the original's length (1:12 in the sample), as the call "the original's time only inside Trim" says; `02` still shows 1:10. And the three screens the ui-designer specified but did not draw (a no-pane page with a Frame applied, the Lines sheet at its large detent with the dark now-playing card, Customize) are checked with simulator screenshots in their rounds, not redrawn.

## Round 1 (2026-10-16, the afternoon)

### What is right

- **The page reads as a finishing room, not an editor.** One picture, one ribbon, six labelled tools, Save to Photos the only saffron button. Nothing on `01a` invites splitting or layering, which is the whole argument against CapCut's timeline, and the ribbon still shows at a glance what the take carries (the trim marks, the b-roll block, the cover mark).
- **The preview is a region, not a card** (ux 3.2, spec): on a dark page the letterbox disappears into the page and a portrait take is 247 pt wide with no pane. Black on the preview always means black in the export (the Frame screen, `06`, shows it: the uncovered side is black inside a hairline). The ux-designer corrected my brief: `03a` was never a 16:9 frame but a 0.78 card, so the preview could not be taller; dropping the card is the real gain.
- **The pane mechanics are complete** (ux 4): the draft per tool, ✓ as the strong control (a saffron disc), ✕ quiet, Back and More hidden while a pane is open so the swipe cannot throw a draft away, the apply-failed alert that keeps the draft, Reduce Motion, VoiceOver focus. `TakeView` already hides the back button for Trim, so this is not a custom back and risk R3 of the Subtitles design is gone.
- **The ribbon has numbers** (ux 5): kept range `camText2`, cut ends `camControl` (6.35 : 1 between them), b-roll blocks `accent` with a `camBg` ring (saffron against the kept bar alone is 1.19 : 1), the music lane under the bar, 44 pt targets on 6 pt marks, one adjustable VoiceOver element with the summary as its label ("Trimmed 0:02 to 1:12, 1 min 10 sec kept. Captions on. One b-roll at 0:12. Music on. Cover at 0:05."). No new token.
- **B-Roll's rules are decided before its slice** (ux 8.6): the system photo picker needs no Photos permission (so no primer and no "no access" state), a new item goes into free space and is shortened to fit, blocks never overlap and never push, Add from Photos is disabled with a line when no free second is left, a b-roll video brings no sound, the file is copied into the take's folder and counted. `07` shows the pane: the filmstrip well with the blocks, the rows with a trash, Add from Photos.
- **The Captions pane keeps the Subtitles design's content** (ux 8.2 maps every piece): the switch's words, the style strip, Customize dark, the bands, the listen kept on disk whatever ✓ or ✕ does, the Lines sheet light with the editor pushed inside. `03a` and `03b` show both.
- **The Pro short pane** (ux 8.7, `03d`): same chrome, ✕ only, the benefit as the title, an honest teaser (Music plays the songs alone), Not now. The Subtitles design's Pro sheet is dropped; the strip behaves the same on both plans.
- **The export first step grows without a new tap for plain takes** (ux 9): Quality, Captions, Music, Cover image, shown only when one of the last three exists; "Waiting for your captions… 40%" when a save starts before the listen ends.
- Copy calls I agree with: **"Cover"** for the prototype's "Thumbnail" (the founder's own word in the grill), **"Original"** for the brief's "Fit" (Fit is also the zoom's lower end), "song" in the UI and "track" in the docs, the Frame presets' sublabels (Reels, Feed, YouTube, As recorded).

### My calls on the open questions (round 1)

| Question | Call | Why |
|---|---|---|
| The export row above every pane (my brief's lean) or only with no pane open (ux 9, spec) | **Only with no pane open.** My lean is withdrawn | It would cost 66 of the pane's 322 pt, and an export from an open pane must either ignore the draft (breaking "the preview is the truth") or ask (ruled out). ✓ then Save to Photos is two taps in the order people think. Confidence: high. |
| The ribbon's time labels: the take's time and full length (drawn in `01a`: 0:18 and 1:12) or the kept video's (ux 5.4) | **The kept video's, everywhere on the page but inside Trim.** The spec and the PNGs change | One base on the page: the time pill, the ribbon's labels, the Lines sheet and the b-roll rows all say the same number for the same frame. The bar still draws the cut ends dimmed, unlabelled; the Trim pane is the only place "Starts at 0:02" in the original's time appears, and says so (ux R7). Confidence: high. |
| The Lines sheet: full height with a now-playing card (drawn in `03b`) or opened just under the preview with full height as the large detent (ux 8.2) | **Under the preview by default, full height as the large detent, the now-playing card only at full height.** Both designers landed here | A tapped line must play in sight; that is the page's reason to exist. Decision 8 said "full height"; the founder's intent was "not inside the pane", and the sheet still reaches full height with a pull. Flagged below. Confidence: medium-high. |
| Line edits and the pane's ✕ (ux 1) | **The line editor's Save writes to the take; ✕ on the Captions pane undoes the switch, style and look, not saved line edits** | A sheet is its own transaction, as the camera's editor sheet is. Ten minutes of line fixes lost to one ✕ is the worst version of risk R1; "Undo all edits" in the Lines sheet is the way back. Confidence: high. |
| B-roll on Free after Pro ends (ux 3) | **Kept, not shown, back with Pro, like captions and music.** Written into SAYFIE.md 9.4 today (docs PR #68) | One rule for the three Pro overlays. |
| B-roll inside a Frame's black area (ux 4) | **A full-frame cutaway in this design; the placed layout belongs to the B-Roll slice's design phase.** The founder's intent stands in REV-15 and REV-17 ("b-roll can sit there") | The data model allows it from the start: a b-roll item carries a rect in the output frame, the whole frame by default, so the later layout is a pane change, not a migration. Goes into the B-Roll slice's record. |
| The cover in Save to Photos (ux 5) | **A switch row in the first step, on by default; not in Share** | SHR-1 says the thumbnail goes to Photos with the take; one path, no button inside the pane. |
| "Original" and "Cover" (ux 6) | **Both stay** | Above. REV-8 now says "called Cover in the app". |
| The music lane: mint or a neutral dashed lane (ux 7, ui 3) | **My lean: neutral, a dashed `camText2` lane**; the founder decides | Green already means "done" on the camera's sentence dots; the lane's presence carries the meaning, not its hue. Low stakes. |
| The cover mark: a diamond on the track (drawn) or a dot above it (ux) | **The diamond** | It never reads as a knob and stays inside the 44 pt row. |
| The Cover pane below the fold (ui 5) | **Accept** | The body scrolls under the pinned title row; the frame strip and the styles are the first screen, the text field and colours the second. |
| The pane and preview numbers: ux 440 / 496 / 314 or spec 468 / 488 / 322 | **The spec's**, because they are drawn and measured; `ux.md` is the authority for everything but geometry | One source for engineers. |

### What changes because of the design

1. **Record 0059** (slice 9, pull request #59): "subtitles" becomes "captions" throughout; point 2 (the listen on the first open of the page) becomes the first open of the Captions pane with ✓ and ✕ as above; point 9 (the page) becomes the pane plus the Lines sheet; the first-visit rule and the back interception go; the export waits for the lines when captions were applied while listening. Amended on the audit branch today.
2. **The theme's rounds**: the take page round becomes the **Edit page shell** (ux 15, steps 1 to 3: the dark page with its pinned scheme and tint, the preview region, the summary, the export row, the strip with Trim live and the other tiles behind a debug flag; then the ribbon; then the pane mechanics with Trim, which retires `03d`'s pushed mode and its "Discard changes?"). Record 0058's draft gains a line.
3. **SAYFIE.md** already carries the decisions (v0.13.31, docs PR #68); the Lines sheet's height and the music lane's colour are not spec matters.
4. **Slices 13 and 14** (Frame, B-Roll) start from ux 8.5, 8.6 and 11 as their audit's Context; each gets a short design phase for its pane detail (the B-Roll filmstrip's scale, the in-frame layout).

### Engineering notes the build must carry

- **The page pins its colour scheme to dark and its tint to `accent` at its root** (ux 3.4, R4): the app's brown tint is 3.03 : 1 on `camBg` and must not reach a toggle, a slider, a menu or the Delete dialog's Cancel; every sheet pins dark and the tint again (round 2). A grep and screenshots in the shell round.
- **The bar's change from paper to dark on push** (R3): per-page bar appearance; a screen recording on the XR and the iPhone 13 in the shell round.
- **The preview plays the draft**: trim range, captions overlay, music mixed live (`AVAudioMix` from the same `MusicMix` the export uses, R8), b-roll over the picture, the frame's transform. Full screen keeps the overlay in `AVPlayerViewController`'s content overlay at `videoBounds` (verified on iOS 27 and the XR today, record 0059).
- **The layer order** (take, frame, b-roll, captions) is decided once in a record and is the same in the preview and in `Exporter+Transcode`'s composition; each slice adds its layer.
- **Times**: one base on the page (the kept video); the original's time only inside Trim.
- **The draft is in memory**; a killed app loses it (= ✕); a background trip keeps it. ✓ is one save per pane, with the alert on failure.
- **Seeds** for the simulator screenshots: `-seedTakes`, `-seedSubtitles` (renamed `-seedCaptions`), a `-seedEdits` for trim, music, cover and b-roll, `-fakePro` and its Free twin.

## For the founder to decide (updated in round 5)

1. **Approve the page as drawn in round 5** (`exports/`, with my calls above), or name the screen to change. The order of the walk through the PNGs: `01a`, `02`, `02b`, `03a`, `03b`, `03e`, `03f`, `04`, `05`, `06`, `07`, `08`, `11`, then the board.
4. The export control: settled in round 3 (the pill, `01a`).
2. **The Lines sheet opens just under the preview** (so a tapped line plays in sight) and reaches full height with a pull, rather than always full height as decision 8 said. My recommendation: yes.
3. **The music lane's colour**: mint (drawn) or neutral. My lean since round 3: mint, CapCut's hue.

### Risks, in order

1. **✕ read as "close and keep"** (ux R1): the cheapest fix if the XR walk shows it is a 5-second Undo line after ✕, not a dialog.
2. **The pane height on the XR** for Captions with a band and Cover with the keyboard: the bodies scroll; the first build round measures it on the phone.
3. **The export's growth** across three slices in one composition (ux R11): one layer per slice, one device check of the saved copy per slice, the order recorded once.
4. **"B-Roll" is jargon** for a second-language reader (ux R6): the walk decides whether the label stays; the empty state's sentence carries the meaning.
5. **The theme not yet approved**: the page is drawn on its tokens and components; a change to the skin changes the page through the tokens, not by redrawing.
