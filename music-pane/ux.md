Music on the Edit page, UX (2026-12-20): songs as blocks on the Music lane, a Music bar like Overlay's, a song picker over the track that lets you try a song under your own voice, import from Files, every state, VoiceOver, copy and open questions.

**Status: proposed by the UX designer, for Gilfoyle's review, then the ui-designer's mockups and the founder's approval.** Nothing in `repo/` changed. ASCII wireframes only.

Related: [[ux]] and [[spec]] of `design/edit-layout/` (the approved page this builds on), [[decisions]] ("2026-12-20 - Music in release 1", the source of every product rule here), `docs/SAYFIE.md` REV-14 (v0.15.18), REV-15, REV-16, [[product]], [[brand]]. Code read for this file: `TrackUIView+BRoll*.swift`, `BRollPaneBody.swift`, `TakeView+BRoll.swift`, `ToolBar.swift`, `SayfieCore/BRollTimeline.swift`, `BRollDrag.swift`, `BRollCopy*.swift`, `TrackLanes.swift`, `StoragePageCopy.swift`.

All sizes are points at the Large text size. Where this file says nothing, `design/edit-layout/spec.md` holds (tokens, the 64 bar, the 196 pane, notices at the preview's top with no buttons, Undo and Redo in the playback row).

---

## 1. The user goal

Rina has a 1:40 take with captions. She wants **a calm song under her voice that does not fight it**, and to be done in under a minute. She does not know what dB means, and she will not open a mixing panel.

What Music must give her:

1. **Hear it before choosing.** A song is tried under her own voice, at the level it will have, before it lands on the take.
2. **One tap fills the take.** The song covers the whole take, the ends faded, without placing anything by hand.
3. **Change it later the same way as an overlay.** Tap a block, the same handles, the same drag, the same Undo.
4. **Her own song, safely.** Import from Files, with a plain line about rights and a clear "no" for Apple Music or Spotify files.

## 2. Principles

1. **Music is Overlay with sound.** Selecting, moving, trimming, the stop at a neighbour, the bar, the dim lanes: all as built for Overlay (record 0070, 0133, 0134). A user who learned one has learned the other.
2. **Every change applies at once and is one Undo step**: one tap, one slider drag, one handle release, one Add (however many copies it makes), one "Apply to all music".
3. **Try in context.** A try plays the take with the song under the voice at -20 dB, not the song alone, because "does it fit my voice?" is the real question.
4. **Defaults do the work.** -20 dB, the copies, the join fades and the end fade are set for her; Volume and Fade are there to correct, not to start from.
5. **The library is small on purpose.** 20 songs in two groups, no search, no categories deeper than one level.

---

## 3. The track and the bar

### 3.1 Where the Music lane sits

The built code and the approved `spec.md` (4.2) keep the Music room at the **bottom**: ruler 0 to 20, filmstrip 24 to 80, Overlay 84 to 120, Captions 120 to 156, **Music 156 to 192**, 4 spare. The playhead today runs to 156; with Music it runs to **192**. This file draws Music at the bottom (open question 1 asks whether it should move between Overlay and Captions, as the first draft of `edit-layout/ux.md` 5.1 said).

### 3.2 Music blocks

- **Size and face:** 30 tall, 3 inside the 36 lane, square, `laneBlock`, like Overlay's.
- **Inside the block:** `music.note` 12 camText2 at left 6, then the song's name SemiBold 13 camText, clipped at the block's end. Every copy shows the name (copies are separate blocks).
- **Fades are drawn:** a fade is a ramp at the block's end, a triangle from the block's bottom corner up to full height across the fade's length, filled black 35% over the block. A 0.5 s join fade at 32 pt per second is 16 pt wide, so it shows at the default zoom.
- **Join:** two blocks that touch show their two ramps meeting, a V at the join. That is how "every join gets 0.5 s out and 0.5 s in" is visible without opening anything.
- **Selected:** 2 pt white frame and square saffron handles 14 x 34 (ink grip 2 x 12) on both ends, as Overlay's.
- **No "playing" colour:** captions turn saffron under the playhead; music blocks do not (sound has no "current line").
- **Outside the trim:** a block wholly in a cut end is hidden outside Trim and dimmed inside it, as Overlay's.

### 3.3 Empty lane

A 24 tall dashed bar along the clip, "**+ Music**" (plus 10, SemiBold 12 camText2), pinned 8 inside the visible start, like "+ Captions". The whole 36 lane is the touch area. A tap opens the Music tool **and the song picker at once** (one tap less, as "+ Overlay" opens Photos).

### 3.4 The Music tile

`music.note`, label "Music", **after Overlay** (a new tool goes at the right, spec 4.4): Trim, Captions, Cover, Frame, Overlay, Music. Six tiles are 340 and fit every phone; a dual take's seven (396) scroll on the SE and on 390 x 844.

- Lane empty: the tile opens the Music bar **and the picker at once**.
- Lane has music: the tile opens the Music bar with nothing selected.

### 3.5 The Music bar (64, in the strip's place)

```
| <<  |  Add   Volume  Fade  Duplicate  Replace  Delete |
4 44  9   56     56     56      56         56       56     = 393
```

| Item | Glyph (ui-designer to verify) | With nothing selected | With a block selected |
|---|---|---|---|
| Add | `plus` in a `music.note` badge, or `music.note.list` | Opens the picker | Opens the picker; the song goes in the free stretch at the playhead (5.1) |
| Volume | `speaker.wave.2` | camText3, disabled | Opens the Volume pane (196) |
| Fade | `waveform.path` or a ramp glyph | disabled | Opens the Fade pane (196) |
| Duplicate | `plus.square.on.square` | disabled | One tap: a copy (5.5), no pane |
| Replace | `arrow.triangle.2.circlepath` | disabled | Opens the picker in Replace mode (5.6) |
| Delete | `trash` | disabled | Deletes the selected block |

- **Trim is not a bar item.** As with Overlay and the clip, the selected block's handles are the trim. A Trim item would open nothing. (The decision's "Trim (handles, like the video's)" is kept; see open question 7.)
- **Delete sits in line, no hairline before it**, as Overlay's (it deletes one block, not all music like Captions' Delete).
- **Width 393**: fits 402 and 440; scrolls 18 on the SE and 3 on 390 x 844, under the 28 pt fade, like the Captions bar. Delete stays tappable.
- The bar never changes its items with the selection; items dim instead, so nothing moves under a thumb.

### 3.6 Lanes while Music is open

The Overlay and Captions lanes dim to 40% and stop taking touches; the Music lane is live. The preview stays as is (no box, music has no picture).

---

## 4. The state table

"Scrub" means a drag on the track moves the playhead and a pinch zooms.

| State | What is visible | Gestures on the track | Tap targets | Notice (top of preview) |
|---|---|---|---|---|
| **No tool, lane empty** | "+ Music" dashed bar in the Music lane | Scrub, pinch | Lane (36 x width): Music bar + picker | None |
| **No tool, lane has music** | Blocks with names and ramps | Scrub, pinch (a drag on a block scrubs) | Block: Music bar with it selected, playhead moved inside it | None |
| **Music bar, nothing selected** | Bar, Add lit, the rest dim; other lanes 40% | Scrub, pinch | Block: selects. Gap: nothing | First time: "Tap a music block to change it." |
| **Music bar, block selected** | Frame and handles on the block; all items lit | Scrub, pinch; drag the body moves it; drag a handle trims it | Another block: selects it. Gap: deselects. Handle long-press: "Start here" / "End here" | First selection ever: "Drag to move. Drag an end to trim." |
| **Dragging** | Block follows the finger; time bubble over the handle on trim ("0:42.5") | The drag | | At a neighbour: "Music blocks can't overlap." (3 s) and a light haptic |
| **Volume pane** | Pane over the track (196); bar below, Volume selected | None (covered) | Slider (44 tall), Apply to all music (44) | None |
| **Fade pane** | Pane over the track; Fade selected | None | Two sliders (44 rows) | None |
| **Picker, Add mode** | Picker over the track **and** the bar (260), tabs, song rows | None (covered) | ‹ (44), tabs (44 tall), row (52) = try, Add (44) | None |
| **Picker, trying a song** | That row's glyph is Pause; the take plays from the playhead | | Same row: stop. Another row: switch | None (the row shows it) |
| **Picker, Replace mode** | Same, rows say "Use" | | | "Choose a song to replace Chillhop." (stays while the picker is open) |
| **Picker, My music empty** | Import row and one line | | Import (52) | None |
| **Picker, importing** | New row at the top of My music: ring, "Copying… 40%", Stop | | Stop (44) | None |
| **Picker, import failed** | The row turns into its error, with Try again or OK | | Try again / OK (44) | None (VoiceOver announces the row) |
| **No free stretch** | Add dim in the bar | | | When Add is tapped while dim (VoiceOver hint) or the bar opens on a full lane: nothing; the hint says why |

In every state the preview keeps its height and the playback row keeps Full screen, Play, Undo and Redo.

---

## 5. Flows

### 5.1 Add a song (the main task)

1. Tap "+ Music" (or the Music tile on an empty lane). The Music bar replaces the strip and the picker rises over the track and the bar (0.3 s, a cross-fade with Reduce Motion). If the take was playing, it pauses.
2. The picker opens on **My music** if she has imported songs, else on **Moods**; after that, on the tab she used last.
3. **Tap a row to try it.** The take plays from the playhead (from its start if the playhead is in the last 3 s) with that song from its beginning at -20 dB under the voice. The row's glyph turns to Pause. Every other music block on the take is silent during a try.
4. Tap another row: the try switches song and **starts again from the same place**, so she compares two songs under the same sentence. Tap the playing row, or Play in the playback row: pause.
5. **Tap Add** on a row. The picker closes, the try stops, and the song goes in:
   - **Where:** the free stretch the playhead is in, from that stretch's start. On an empty lane the free stretch is the whole take, so the song starts at 0:00 (the decision). If the playhead is inside a block, the next free stretch after it, else the nearest one before it (Overlay's placement rule, `BRollTimeline.placement`). A stretch must be at least 1 s.
   - **How:** back-to-back copies of the song until the stretch ends. Each block at -20 dB. Every join gets 0.5 s out on the left block and 0.5 s in on the right one.
   - **The end:** where the copies meet the take's end, the last copy is cut there with a 2 s fade-out. Where they meet another block, the last copy is cut there with the 0.5 s join fades.
   - **A tail under 5 s is not added:** a 61 s take gets one 60 s copy with a 2 s fade-out, not a 1 s blip after it (open question 5).
6. The first new block is selected, the playhead moves to its start, and VoiceOver hears "Chillhop added, 2 blocks." One Undo step removes the whole add ("Undone: Music").
7. She taps Play to hear it. If it is too loud, Volume is one tap away, because a block is already selected.

### 5.2 Change the volume

1. Tap a block (no tool: opens Music with it selected; Music open: selects it). The playhead moves inside the block if it was outside, so Play hears it.
2. Tap Volume. The pane covers the track; its first line names the block ("Chillhop · 0:00 to 1:00"), since the block is now hidden.
3. Drag the slider. **While the finger is down the take plays** from the playhead with the new level; on release it pauses and the playhead goes back to where the drag began, so every try hears the same sentence. One drag is one Undo step.
4. **Apply to all music** sets every music block of this take to this level, one step. The button dims when every block already has it. VoiceOver hears "All music set to -14 dB."
5. Tap Volume again or another item to close the pane; "<<" closes the tool.

### 5.3 Fade in and out

1. With a block selected, tap Fade. Two rows: Fade in, Fade out, each 0 to 5 s in 0.1 s steps (VoiceOver 0.5 s a swipe).
2. A fade cannot be longer than the block allows: fade in + fade out is at most the block's audible length; a slider stops there with a light haptic.
3. The ramps on the block change when the pane closes (the pane covers them meanwhile); the preview plays as in Volume while a slider is held.

### 5.4 Move and trim a block

Exactly Overlay's model (`BRollDrag`, `BRollTimeline`):

- **Move:** drag the selected block's body. It keeps its length and stops at a neighbour or the take's ends, with a light haptic and, at a neighbour, the notice "Music blocks can't overlap." The track scrolls when the finger nears an edge.
- **Trim:** drag a handle. **The start handle cuts into the song** (the song's beginning is skipped, the rest stays where it is in time), like trimming the clip. The end handle shortens or lengthens the block. Limits: 1 s at least; no longer than what is left of the song after its cut start; never past a neighbour or the take's ends.
- **Fades stay with their ends:** a trimmed end keeps its fade length (shortened only if the block gets too short for it).
- **Moves never change fades.** Join fades are made only by Add and Duplicate, where Sayfie itself makes the join. Dragging two blocks together does not add fades (open question 6).
- **Without a drag** (WCAG 2.5.7): a long-press on a handle offers "Start here" or "End here" (moves that end to the playhead), as the clip's handles do; VoiceOver swipes move the block half a second and Longer / Shorter step its length by half a second.

### 5.5 Duplicate

1. With a block selected, tap Duplicate. The copy has the same song, cut start, length, volume and fades.
2. **Where:** right after the block, if the space after it is free. If a neighbour is closer than the block's length, the copy is shortened to the free space (1 s at least). If there is no free second right after it, the next free stretch after it, else the nearest one before it (Overlay's placement, with the block's end as the "playhead").
3. **The join:** a copy that touches the original gets the 0.5 s join fades on both sides of that join (the original's fade-out becomes 0.5 s there).
4. **The copy is selected** and the track scrolls to show it, so tapping Duplicate again keeps filling. One step each.
5. **No room:** nothing changes, a light haptic, notice "No room for a copy. Shorten or delete a music block first."

### 5.6 Replace the song

1. With a block selected, tap Replace. The picker opens in Replace mode; rows say **Use**; the notice says "Choose a song to replace Chillhop."
2. Trying works as in 5.1, at the selected block's volume.
3. Tap Use: **every block on this take that plays the same song** gets the new song, keeping each block's place, length, volume and fades; the cut start goes back to 0:00 of the new song. One step. VoiceOver hears "Replaced in 3 blocks." (open question 2).
4. A new song shorter than a block (an imported 20 s song replacing a 60 s block) shortens that block to the song's length; the gap stays empty.

### 5.7 Delete a block

With a block selected, tap Delete: the block goes, one step, nothing selected afterwards. VoiceOver hears "Chillhop block deleted." No notice (Undo is in the playback row, as everywhere on the page).

### 5.8 Import a song from Files

1. Picker, **My music** tab, first row "Import from Files".
2. **First import ever:** an alert before Files opens.
   - Title: "Your own music"
   - Message: "Use only music you have the rights to. Songs from Apple Music or Spotify can't be imported."
   - Buttons: "Choose a song" (default), "Cancel".
   - Never again after "Choose a song" (an app-wide flag); "Cancel" shows it again next time.
3. The iOS Files picker, audio files only, one at a time.
4. A row appears at the top of My music: a ring and "Copying… 40%", then "Checking the volume…" (the loudness is measured once, here), with **Stop** (44) in Add's place. The picker can be used meanwhile; closing the picker keeps the import running, and the row is there next time.
5. **Checks, in this order**, each with its own message (section 8): readable, not protected (DRM), has sound, 1 s to 10:00 long, enough free space, downloaded from iCloud.
6. **Done:** the row shows the song's name (its title tag, else the file name without the extension) and its length; VoiceOver hears "Song name imported." She tries it and taps Add like any other song.
7. **Already imported** (same file): no second copy; the existing row scrolls into view, and the row's detail line reads "Already in My music" for 4 s.

### 5.9 Delete an imported song

From the picker's My music tab (swipe left on the row, or a long-press menu "Delete"; VoiceOver action "Delete") and from the Storage page's My music section (swipe left).

- **Not used by any take:** deleted at once, no question (the original is still in Files). VoiceOver: "Song name deleted."
- **Used by takes:** an alert first.
  - "Used in 2 takes. Delete it and remove it from them?"
  - One take, not this one: "Used in 1 take. Delete it and remove it from that take?"
  - Only this take: "Used in this take. Delete it and remove it from this take?"
  - This take and others: "Used in 3 takes, this one too. Delete it and remove it from them?"
  - Buttons: "Delete" (destructive), "Cancel".
- After a delete, its blocks are gone from those takes. This is **not an Undo step** (the file is gone); see note 10.2.

---

## 6. Wireframes

Sizes in pt. 402 x 874 unless named: top safe 62, top bar 54 (to 116), preview 428 (to 544), playback row 36 (to 580), track 196 (to 776), bar or strip 64 (to 840), home 34.

### 6.1 No tool, music on the take

```
+--------------------------------------------+  0
|  X            Take 1            [ Export ] |  62-116
+--------------------------------------------+
|              +--------------+              |
|              |   picture    |              |  PREVIEW 116-544 (428)
|              |   241 x 428  |              |
|              +--------------+              |
+--------------------------------------------+
| [<>]                 >             (<) (>) |  play row 544-580
+--------------------------------------------+
|0:20 / 1:40  0:20   .   0:25   .   0:30     |  ruler 580-600
| [][][][][][][][][][]|[][][][][][][][][][]  |  filmstrip 604-660
| [1 ▣ ]      [2 ▣  ] |                      |  Overlay 664-700
| [Hi, I'm Di][mas and|to][day I want to ]   |  Captions 700-736
| ♪ Chillhop        \/♪ Chillhop             |  Music 736-772, join V at 1:00
+--------------------------------------------+  776
| Trim Captions Cover Frame Overlay Music    |  strip 64, 776-840
|                                            |  home 34
+--------------------------------------------+  874
```

The playhead runs from 580 to 772 (ruler top to the Music lane's bottom).

### 6.2 No tool, empty lanes, SE 375 x 667

```
+-----------------------------------------+
| X           Take 1           [ Export ] |  20-74
+-----------------------------------------+
|             +---------+                 |
|             | picture |                 |  PREVIEW 74-371 (297)
|             +---------+                 |
+-----------------------------------------+
| [<>]              >           (<) (>)   |  371-407
| 0:00 .  .  0:05  .  .  0:10             |  ruler
|                  |[][][][][][][][][][]  |  filmstrip
|                  |( + [photo]        )  |  Overlay, empty
|                  |( + Captions       )  |  Captions, empty
|                  |( + Music          )  |  Music, empty: whole 36 lane tappable
+-----------------------------------------+  603
| Trim Captions Cover Frame Overlay Mu|   |  strip, 6 tiles = 340, fits 375
+-----------------------------------------+  667
```

### 6.3 Music bar, a block selected

```
|    [ notice: Drag to move. Drag an end to trim. ]   |  first selection only
|              PREVIEW (428, unchanged)               |
+-----------------------------------------------------+
| [<>]                 >                   (<) (>)    |
+-----------------------------------------------------+
|0:58 / 1:40   0:55   .   1:00   .   1:05             |
| [][][][][][][][][][][]|[][][][][][][][][][][][]     |  filmstrip (scrubs)
| ..[1 ▣]...............|.........................    |  Overlay 40%, inert
| ..[mas and]...........|.[to][day I want]........    |  Captions 40%, inert
| ♪ Chillhop     ▐[\♪ Chillhop       ]▌               |  Music: selected block,
|                                                     |  white frame, saffron handles
+-----------------------------------------------------+
| << | Add  Volume  Fade  Duplicate  Replace  Delete  |  64, all lit
+-----------------------------------------------------+
```

### 6.4 Volume pane (over the track, 196)

```
+-----------------------------------------------------+  580 (track top)
|  Chillhop · 1:00 to 1:40                            |  12 + 18, SemiBold 13 camText2
|                                                     |  12
|  (spk1) ----------------o----------- (spk3)  -20 dB |  44: glyphs 24, rail, value 56
|                         ^ Default                   |  4 + 14, Medium 11 camText2
|                                                     |  16
|  [            Apply to all music              ]     |  44, camControl face, radius 8
|                                                     |  12   = 176 of 196
+-----------------------------------------------------+  776
| << | Add [Volume] Fade  Duplicate  Replace  Delete  |  Volume in accent, Bold
+-----------------------------------------------------+
```

- Range -40 dB to 0 dB, 1 dB steps, a tick at -20 labelled "Default". The rail runs left quiet, right loud.
- The value is shown in dB ("-20 dB"); the speaker glyphs at the ends carry the meaning for people who do not read dB (open question 8).

### 6.5 Fade pane (over the track, 196)

```
+-----------------------------------------------------+
|  Chillhop · 1:00 to 1:40                            |  12 + 18
|                                                     |  12
|  Fade in    -o---------------------------   0.5 s  |  44: name 72, rail, value 56
|                                                     |  8
|  Fade out   -------o---------------------   2.0 s  |  44
|                                                     |  8
|  Fades show as slopes at the ends of the block.     |  16, Medium 13 camText2
|                                                     |  12   = 174 of 196
+-----------------------------------------------------+
| << | Add  Volume [Fade] Duplicate  Replace  Delete  |
+-----------------------------------------------------+
```

### 6.6 Song picker, Moods tab, trying a song (over the track and the bar, 260)

```
|              PREVIEW (428, plays the take)          |
+-----------------------------------------------------+
| [<>]                 ||                  (<) (>)    |  Play shows Pause while trying
+-----------------------------------------------------+  580
|  ‹  |  My music   [Moods]   Lo-fi                   |  header 44: ‹ 44, tabs 44 tall
|-----------------------------------------------------|  1 pt camLine
| (▶)  Chillhop                              [ Add ]  |  52: try 44, name 15, Add 64x32
|      Cozy, steady · 1:00                            |      detail 12 camText2
| (❚❚) Calm Piano                            [ Add ]  |  the row being tried: Pause,
|      Calm, reflective · 1:00                        |  name in accent
| (▶)  Warm Acoustic                         [ Add ]  |
|      Friendly, personal · 1:00                     |
| (▶)  Upbeat Pop ...                                 |  list scrolls (192 tall)
|            Powered by Stability AI                  |  24, Medium 11 camText2, pinned
+-----------------------------------------------------+  840
|                                                     |  home 34
+-----------------------------------------------------+  874
```

- The header's ‹ closes the picker back to the Music bar (it is not "<<": the bar is under the picker, as with the line editor's "‹ Lines").
- Selected tab: accent and Bold (the page's `itemSelected`), with no face.
- On the SE the picker is 407 to 667, the list 216 minus the credit line: about 3.7 rows show.

### 6.7 Song picker, My music tab

```
|  ‹  | [My music]  Moods   Lo-fi                     |
|-----------------------------------------------------|
| (📁+) Import from Files                             |  52, the first row, always
|       Audio files up to 10 minutes                  |
| ( 40%) Morning Walk                        [ Stop ] |  importing: ring, Stop
|       Copying… 40%                                  |
| (▶)  my-intro-beat                         [ Add ]  |  an imported song
|      2:14                                           |
| (!)  This song is protected, so Sayfie can't use    |  a failed import: wraps,
|      it. Songs from Apple Music or Spotify can't    |  its own height
|      be imported.                          [ OK ]   |
+-----------------------------------------------------+
```

Empty (no imports yet):

```
| (📁+) Import from Files                             |
|       Audio files up to 10 minutes                  |
|                                                     |
|   Songs you import are copied into Sayfie and stay  |  Medium 13 camText2, 16 in
|   on this iPhone.                                   |
```

### 6.8 Deleting a used song (alert over the picker)

```
          +-------------------------------+
          |  Used in 2 takes. Delete it   |
          |  and remove it from them?     |
          |-------------------------------|
          |            Delete             |  destructive
          |-------------------------------|
          |            Cancel             |
          +-------------------------------+
```

### 6.9 Storage page, My music

```
| Sayfie uses 1.4 GB                                  |
|  Takes ............................... 1.2 GB      |
|  My music, 3 songs ...................  24 MB      |  new kind in the breakdown
|  ...                                                |
|                                                     |
| MY MUSIC, LARGEST FIRST                             |  after Day 1 videos
|  my-intro-beat           Used in 2 takes    9.1 MB  |  swipe left: Delete (5.9)
|  Morning Walk            Not used           8.4 MB  |
```

The bundled songs are part of the app and are not listed. An imported song is not counted in any take's size (several takes can share it), only here.

### 6.10 Settings, Music credits

A row "Music credits" in Settings, above the version line, opens a plain page:

```
| ‹ Settings        Music credits                     |
|                                                     |
|  Sayfie's songs were made with Stable Audio 3.      |
|  Powered by Stability AI.                           |
|                                                     |
|  NOTICE                                             |
|  (the licence's Notice text, as shipped)            |
```

---

## 7. Edge cases

Picked by severity.

| Case | What happens |
|---|---|
| **Take trimmed shorter** than the music | Blocks wholly in a cut end are hidden outside Trim (dim inside it), as overlays. A block crossing the kept end is cut there at export, and **its fade-out follows the cut**: the fade is applied at the audible end, so a cut never stops the music dead. The kept start does the same with fade-in. Nothing is rewritten; trimming back brings it all back |
| **Take made longer again** (a trim undone or widened) | The new stretch has no music; the lane shows it empty there. Add with the playhead in it fills just that stretch (5.1) |
| **Take longer than the song** | Back-to-back copies (5.1), each a block |
| **Song longer than the take** (an imported 3-minute song on a 40 s take) | One block, cut at the take's end with the 2 s fade-out |
| **Tail under 5 s** | Not added; the previous copy gets the 2 s end fade instead |
| **Very short take** (under 1 s kept) | No stretch of 1 s: Add rows dim in the picker, VoiceOver hint "The take is too short for music." |
| **Lane full, Add tapped** | Add is dim; its hint: "There's no free stretch of 1 second left. Shorten or delete a music block first." (Overlay's line, with "music block") |
| **Duplicate with no room** | 5.5 point 5 |
| **Fades longer than a short block** | Each fade shrinks so fade in + fade out fit the block; the 2 s end fade on a 3 s block becomes up to 2.5 s with a 0.5 s fade-in |
| **Imported song missing** (the file could not be read when the take opens) | Its blocks are hatched with "Song missing", play silent and export silent; a one-time notice on open: "A song in this take can't be found. Its music won't play." Replace or Delete fixes it |
| **Bundled song renamed in a later version** | Blocks keep the song's id, so the new name shows; a bundled song is never removed from the app (note 10.4) |
| **Phone call or Siri during a try** | The try stops; the row shows Play again |
| **Headphones unplugged during a try** | Pauses (iOS's rule) |
| **Picker opened while playing** | Playback pauses; closing the picker returns the playhead to where it was |
| **Loading: a try starting** | The row's glyph shows a 16 pt spinner until sound starts (about 0.3 s); a tap on another row cancels it |
| **Loading: import** | Ring and percent in the row, "Checking the volume…" for the loudness pass (a 10-minute song may take a few seconds) |
| **Error: write failed** | The page's built alert, "Couldn't change the music", message "Your take is as it was. Check that your iPhone has some free space, then try again." |
| **Error: import** | The row turns into its message (section 8); Try again only where it can help (space, iCloud) |
| **Dual take** | Nothing special: one take, one Music lane |
| **30-minute take** | 30 blocks of a 60 s song; at the widest zoom blocks are about 12 pt, so a tap selects the nearest block, and pinching in is the precise way (as captions in `edit-layout/ux.md` 5.1 point 6) |

---

## 8. Copy

Plain, short, encouraging (`brand.md`). Song names in Title Case; "lo-fi" written "Lo-fi".

### 8.1 Song names (display name · detail line)

Two groups in the picker: **Moods** (the 10 genres) and **Lo-fi** (the 10 chill lo-fi hip hop variations). 01 becomes "Chillhop" so Moods has no "Lo-fi" in it and the two tabs do not overlap. The detail is two mood words and the length.

```
File                 Name              Detail                      Tab
01-chill-lofi        Chillhop          Cozy, steady · 1:00         Moods
02-calm-piano        Calm Piano        Calm, reflective · 1:00     Moods
03-warm-acoustic     Warm Acoustic     Friendly, personal · 1:00   Moods
04-upbeat-pop        Upbeat Pop        Bright, energetic · 1:00    Moods
05-minimal-tech      Minimal Tech      Confident, focused · 1:00   Moods
06-ambient-focus     Ambient Focus     Airy, thoughtful · 1:00     Moods
07-soft-jazz         Cafe Jazz         Relaxed, warm · 1:00        Moods
08-inspiring         Inspiring         Hopeful, gentle · 1:00      Moods
09-light-funk        Light Funk        Playful, groovy · 1:00      Moods
10-chill-rnb         Smooth R&B        Smooth, late night · 1:00   Moods
11-lofi-jazzy        Lo-fi Jazzy       Jazz piano, easy · 1:00     Lo-fi
12-lofi-boombap      Lo-fi Boom Bap    Head-nodding · 1:00         Lo-fi
13-lofi-guitar       Lo-fi Guitar      Mellow guitar · 1:00        Lo-fi
14-lofi-piano        Lo-fi Piano       Soft, peaceful · 1:00       Lo-fi
15-lofi-neosoul      Lo-fi Neo-Soul    Warm keys, smooth · 1:00    Lo-fi
16-lofi-dreamy       Lo-fi Dreamy      Floating, calm · 1:00       Lo-fi
17-lofi-upbeat       Lo-fi Upbeat      Bouncy, positive · 1:00     Lo-fi
18-lofi-deepbass     Lo-fi Deep Bass   Bass up front · 1:00        Lo-fi
19-lofi-sunset       Lo-fi Sunset      Golden, nostalgic · 1:00    Lo-fi
20-lofi-focus        Lo-fi Focus       Steady, quiet · 1:00        Lo-fi
```

Order inside a tab: the file order above (01 first, the founder's favourite lo-fi). The longest name, "Lo-fi Deep Bass", fits a 52 row at 402 beside Add with room to spare.

### 8.2 Every string

| Where | Words |
|---|---|
| Strip tile, bar's VoiceOver name | Music |
| Empty lane | + Music (VoiceOver "Add music", hint "Choose a song to play under your voice.") |
| Bar items | Add, Volume, Fade, Duplicate, Replace, Delete |
| Bar VoiceOver labels | "Add music", "Volume", "Fade", "Duplicate block", "Replace song", "Delete block". Hints when dim: "Select a music block first." |
| Add dim (no stretch) | There's no free stretch of 1 second left. Shorten or delete a music block first. |
| Notice, Music opened, nothing selected (once) | Tap a music block to change it. |
| Notice, first selection (once) | Drag to move. Drag an end to trim. |
| Notice, at a neighbour | Music blocks can't overlap. |
| Notice, Duplicate with no room | No room for a copy. Shorten or delete a music block first. |
| Notice, Replace mode | Choose a song to replace Chillhop. |
| Undo / Redo notice | Undone: Music / Redone: Music |
| Volume pane | block line "Chillhop · 1:00 to 1:40"; value "-20 dB"; tick "Default"; button "Apply to all music" |
| After Apply to all (VoiceOver) | All music set to -14 dB. |
| Fade pane | Fade in, Fade out, "0.5 s"; hint "Fades show as slopes at the ends of the block." |
| Picker header | ‹ (VoiceOver "Close songs"), tabs "My music", "Moods", "Lo-fi" |
| Picker row buttons | Add (Replace mode: Use); importing: Stop |
| Picker credit | Powered by Stability AI |
| Import row | Import from Files / Audio files up to 10 minutes |
| My music empty | Songs you import are copied into Sayfie and stay on this iPhone. |
| First import alert | Title "Your own music". Message "Use only music you have the rights to. Songs from Apple Music or Spotify can't be imported." Buttons "Choose a song", "Cancel" |
| Import progress | Copying… 40% / Checking the volume… |
| Import done (VoiceOver) | Morning Walk imported. |
| Already imported | Already in My music |
| Error: protected | This song is protected, so Sayfie can't use it. Songs from Apple Music or Spotify can't be imported. |
| Error: too long | This song is longer than 10 minutes. Choose a shorter one. |
| Error: too short | This song is shorter than 1 second. Choose another one. |
| Error: unreadable or no sound | Sayfie can't play this file. Choose another song. |
| Error: no space | There isn't enough free space on this iPhone to import this song. Free some space, then try again. |
| Error: iCloud | This song is in iCloud and couldn't be downloaded. Check your connection and try again. |
| Error buttons | Try again (space, iCloud), OK (the others) |
| Delete song alert | Used in 2 takes. Delete it and remove it from them? (variants in 5.9). Buttons "Delete", "Cancel" |
| Delete done (VoiceOver) | Morning Walk deleted. / Morning Walk deleted and removed from 2 takes. |
| Missing song | Block: "Song missing". Notice: "A song in this take can't be found. Its music won't play." |
| Write failure alert | Couldn't change the music / Your take is as it was. Check that your iPhone has some free space, then try again. |
| Storage page | Breakdown "My music"; section "My music, largest first"; row detail "Used in 2 takes" / "Used in 1 take" / "Not used" |
| Settings | Row "Music credits"; page "Sayfie's songs were made with Stable Audio 3. Powered by Stability AI." then the Notice |

---

## 9. Accessibility

### 9.1 VoiceOver

Follows the built Overlay elements (`BRollElement`), not the lanes-as-one proposal that was not built.

| Element | Label | Value | Traits and actions |
|---|---|---|---|
| Empty Music lane | Add music | | Button; hint "Choose a song to play under your voice." |
| Music block | "Music 2, Chillhop" | "1:00 to 1:40, minus 20 decibels" | Button; selected: Selected and Adjustable (swipe up or down moves it half a second), actions Longer, Shorter, Duplicate, Delete, Start here, End here |
| Volume slider | Volume | "minus 20 decibels" | Adjustable, 1 dB a swipe |
| Apply to all music | Apply to all music | | Button; dim: hint "All music already has this volume." |
| Fade rows | Fade in / Fade out | "0.5 seconds" | Adjustable, 0.5 s a swipe |
| Picker tab | My music / Moods / Lo-fi | | Button, Selected on the open tab, in a tab group |
| Song row | "Chillhop, cozy, steady, 1 minute" | "Playing" while tried | Button: double-tap tries or stops; custom action "Add" (or "Use"); imported rows also "Delete" |
| Add button on a row | "Add Chillhop" | | Button (a separate element too, for Switch Control) |
| Import row | Import from Files | | Button; hint "Audio files up to 10 minutes." |
| Importing row | "Morning Walk, copying, 40 percent" | | Updates frequently; action Stop |

Reading order on the track: the track, the clip, Overlay blocks, Caption blocks, **Music blocks**, then the bar. A try announces "Playing Chillhop with your take." and "Stopped."

### 9.2 Targets and contrast

- **Lanes are 36**, under 44, accepted for the whole track in `edit-layout/ux.md` 7.6; every block has a 44 way in through VoiceOver actions and the bar. WCAG 2.5.8 (24) is met.
- **Handles**: the built 44 pt hit area about each 14 pt handle (`BRollHandleHit`).
- **Picker**: rows 52, try button 44 x 44, Add 64 x 32 drawn in a 64 x 44 target, tabs 44 tall, ‹ 44 x 44.
- **Panes**: sliders 44 tall, Apply to all 44.
- **Contrast** (same tokens as `spec.md` 8): song names camText on camBg 17.4; detail and "+ Music" camText2 11+; Add pill camText on camControl over camBg about 12; selected tab accent on camBg 9.39 and Bold; the credit camText2 on camBg 11.16; ramps are decoration (the fade value is in the Fade pane and VoiceOver).
- **Colour alone** never marks a state: the tried row also changes its glyph to Pause, the selected tab is Bold.

### 9.3 Dynamic Type

- **The track and the bar do not grow** (as built): block names stay 13, bar labels stop at xxxLarge with the Large Content Viewer.
- **Picker rows grow**: at accessibility sizes the name and detail wrap, the row grows, the Add button moves under the name at the left; the list scrolls. Tabs scroll sideways if they no longer fit.
- **Panes scroll** (the rule since 2026-11-05): Volume's row stacks the value above the rail; Fade's rows stack the name above the rail.
- **Alerts** are iOS's own and grow by themselves.

### 9.4 Reduce Motion

The picker appears and leaves with a 0.15 s cross-fade; the track's scroll to a duplicated block is a cut.

### 9.5 iPhone SE (375 x 667)

- The strip of 6 tiles (340) fits; the Music bar (393) scrolls 18 under the fade, Delete showing 38 of its 56.
- Volume (176) and Fade (174) fit the 196 pane.
- The picker list shows about 3.7 rows in Moods and Lo-fi, 4.1 in My music (no credit line there).

---

## 10. Notes for Gilfoyle (not founder questions)

1. **Reuse, do not fork**: `BRollTimeline` (placement, moved, resized, stops), `BRollDrag`, `BRollHandleHit` and the lane's tap and edge-scroll rules carry Music with three differences: the longest a block can be is the song's length after its cut start; the start handle moves the cut start; the item has volume and two fades. A generic "timed block" in `SayfieCore` that both use is the clean shape.
2. **Deleting an imported song with the Edit page open** removes blocks outside the history. The simplest safe rule: drop the page's history steps that name that song (or the whole history) and say nothing. Undo must never try to bring back a song whose file is gone.
3. **Join fades are data, not a rule**: stored on each block when Add or Duplicate makes the join. The end-fade-follows-the-cut rule (section 7, first row) is computed at playback and export, not stored.
4. **Bundled songs are forever**: a later version may rename or add songs but never remove one, or old takes lose their music. Store a stable song id per block, never the display name.
5. **Storage**: a new `StorageKind` "My music"; imported songs live in one shared folder, not beside each take, so a take's size does not include them.
6. **Persisted schema**: blocks and the library need a versioned migration (the decision's risk); Android needs the same model.
7. **Try playback** mutes the take's own music and mixes the candidate at the target volume through the same audio mix the export uses, so what she hears is what she gets.

---

## 12. Gilfoyle's rulings on the open questions (2026-12-20)

1. **The Music lane stays at the bottom** (156 to 192), as the approved `spec.md` and the built code have it. Audio under the picture is every editor's order.
2. **Replace** changes every block on the take that plays the same song.
3. **A try plays the take with the song under the voice** at -20 dB.
4. **The picker is a 260 pane** over the track and the bar, not a sheet, so the preview stays.
5. **A tail under 5 s is not added.**
6. **Join fades are made only by Add and Duplicate.**
7. **No Trim item in the bar:** the handles are the trim, as the clip's. This is the founder's "trim seperti video"; the founder sees it on the mockups.
8. **Volume reads in dB**, the founder's own unit ("-20db").
9. **"Powered by Stability AI"** under the Moods and Lo-fi tabs, plus "Music credits" in Settings with the Notice; the IP lawyer confirms "prominently".
10. Accepted as the decision's known cost.

## 11. Open questions

Recommendation first, then the reason.

1. **Where the Music lane sits.** Recommended: **at the bottom, as built** (Overlay, Captions, Music). Audio under the pictures is the convention in every editor (CapCut, iMovie, Premiere), captions stay right under the overlays they are timed with, and the built code and `spec.md` already have it there. The other way, between Overlay and Captions, was the first draft's plan and your brief; it means moving the Captions lane down when Music lands.
2. **Replace changes every block with that song, or only the selected one.** Recommended: **every block with that song** on this take, because one Add makes several copies, and changing one minute of a three-minute bed is almost never what someone wants. The cost: two songs that happen to be the same cannot be changed separately (delete and add instead).
3. **What a try plays.** Recommended: **the take with the song under the voice at -20 dB**, because "does it fit my voice" is the real question and it needs no second mode. The other way: the song alone at full volume, faster for judging the song itself; it could come later as a long-press on the row.
4. **The picker's size.** Recommended: **over the track and the bar (260)**, like the line editor, so the picture and Play stay visible while she tries; about 3.7 rows show and the list scrolls. The other way: a sheet with more rows, which hides the preview and breaks REV-16's "real iOS sheets only for Export, the primers and Pro".
5. **A tail copy under 5 s.** Recommended: **not added**, the previous copy fades out instead; the music then ends up to 5 s before the take. The other way: the 1 to 5 s blip after a join, which sounds like a mistake.
6. **Join fades only where Sayfie makes the join.** Recommended: Add and Duplicate set them; dragging blocks together does not, so a move never changes a sound she set. The other way: fades appear whenever two blocks touch, which is friendlier but changes settings behind her back.
7. **Trim is the handles, not a bar item.** Recommended: no Trim item in the Music bar, as Overlay and the clip have none; a Trim item would open nothing. If the founder wants the word visible, it can be a bar item that only shows the hint "Drag an end to trim."
8. **Volume shown in dB.** Recommended: **"-20 dB" with speaker glyphs at the rail's ends** and a "Default" tick, honest and matching the founder's own words; the glyphs carry it for people who do not read dB. The other way: no number, only Quieter and Louder.
9. **"Powered by Stability AI" placement.** Recommended: **pinned at the bottom of the Moods and Lo-fi tabs** (always visible where the songs are chosen) **and a "Music credits" page in Settings** with the Notice. The IP lawyer's check should confirm this meets "prominently displayed".
10. **A risk the design cannot fix** (the decision's own): 60 s songs repeat every minute under 1 to 3 minute takes. The V-shaped join fades make the repeat audible as a soft dip, which is honest but noticeable. If the walk shows it grates, the decision already says to make that song 2 minutes; the UX does not change.
