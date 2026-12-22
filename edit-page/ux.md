UX plan for the Edit page (the take page reshaped in the CapCut form, on the dark camera tokens, its few real sheets dark too): a permanent filmstrip track under a fixed playhead, trim done on the track by selecting the clip (round 4), Export in the top bar, caption timing edited by hand, and Captions' Customize (with CapCut-style tabs), Lines and line editor as pane states; the user goal, the flow, the structure, the pane mechanics, the track, ASCII wireframes, every state, the copy, edge cases, accessibility, risks, the build order and answers; round 5 makes the cover a crop of the chosen frame, Music a list drawn for N songs, b-roll movable on the preview and the track, and keeps every control drawn at CapCut's smaller scale 44 pt to the touch.

# The Edit page - UX

Written by the ux-designer on 2026-10-16 from [[brief]] (`design/edit-page/brief.md`) and [[exploration]] (`design/edit-page/exploration.md`). The decisions in the brief are taken as given (the founder's grill of this afternoon and its four addenda, `eng/decisions.md`, "2026-10-16: The Edit page", decisions 1 to 26). Related: the Subtitles design this page absorbs, [[ux]], [[spec]] and [[cto-review]] in `design/subtitles/`; the theme, [[ux]], [[spec]] and [[cto-review]] in `design/theme/`; [[SAYFIE]] (`repo/sayfie-dev-progress/docs/SAYFIE.md` 8.9, 8.11, 8.12, 9, 10.1); [[context]], [[product]], [[brand]]. The ui-designer's `edit-page.pen`, `spec.md` and `exports/` in this folder turn this into screens; **`spec.md` is the authority for geometry**, this file for behaviour, states and words (the CTO's call). The numbers here show the rules.

Read for this plan, nothing changed in `repo/`: in `sayfie-app` (branch `split-take-final-4`) `TakeView`, `TakeView+Sheets`, `PlayerCard`, `TrimPanel`, `TrimStrip`, `SaveToPhotosView`, `SharePrepareView`, `PhotosPrimerView`, and in `SayfieCore` `PlayerCardShape`, `TakeLabel`, `ExportWords`; in the prototype `ReviewView` (the four tiles, the export sheet), `MusicViews`, `ThumbnailEditorView`, `SayfieCore/BackgroundMusic.swift` (track names, details, the level words) and `FINDINGS.md` (background music, SHR-1, thumbnails).

Contrast ratios are WCAG 2.x, computed from the token hex values, white alphas composited on the surface named (script in my scratchpad, not in the repo).

**Round 2** (after the founder saw the first screens): everything inside Edit is dark (3.4); less rounding and a sharp preview (3.2); CapCut is the main model (3.5), so the pane's ✕, name and ✓ sit in a bar at the bottom (3.1, 4, 7, 8, 13).

**Round 3** (Addendum 2, decisions 13 to 17, and [[cto-review]] "Round 2"), what changed in this file:

- **The thin ribbon is gone; a permanent filmstrip track replaces it** (section 5, rewritten as "The track"): the take's thumbnails under a playhead fixed at the centre, pinch to zoom, lanes for captions, b-roll and music above it, the cover mark on it, Trim's and B-Roll's handles on it while their panes are open. Trim and B-Roll lose their own wells; **Cover loses its frame well too** (the frame under the playhead is the cover's frame, 8.4).
- **A playback row** (the time, play and pause, full screen) sits between the preview and the track, as in CapCut; the play disc, the time pill and the full-screen button leave the picture (3.1).
- **Export is a white pill in the top bar** opening the Export sheet (section 9); the Save to Photos and Share row and More are gone (Delete take lives on the takes list). **The summary sits under the track** (3.1).
- **Captions has four pane states**: the pane, Customize, the Lines list and the line editor (8.2). The Lines sheet, the now-playing card and the Customize sheet are gone. Real sheets remain only for Export, the primers and the Pro sheets.
- **Caption timing is edited by hand** in the line editor with Start and End, Play this line and the track in sight; a line timed by hand is marked "Timed by you" and a later listen never retimes it on its own (8.2.2).
- **One rule for every control in the bar**: ✓ keeps what is pending at this level and goes up one level; ✕ and the back chevron go up without keeping it, and a 5-second Undo line follows whenever that drops a change (4).

**Round 4** (Addendum 3, decisions 18 to 22), what changed in this file:

- **No "Edited" and no "Timed by you" chips**, and no clock on a caption block: the marks live in the data only. A later listen still keeps hand-timed lines, Undo all edits still clears them, and the Better timing band now says in words which lines it would touch (7.8, 8.2.2, 12.6).
- **Trim happens on the track, with no pane** (8.1, now "Trim on the track"): a tap on the clip or on the Trim tile selects the clip, its ends are dragged, and every release is written at once with "Trimmed. / Undo"; while the clip is selected a one-line hint with Start here and End here takes the summary's place. The Trim pane, its Starts at / Length / Ends at row and its Reset go. Section 4's one rule gains the no-draft case; the track's interaction, VoiceOver, the edge cases, R17 and the build order follow (5.3, 5.5, 7.4, 11, 14, 15).
- **Tabs in CapCut's style in Customize** (Text, Layout, Color), packed to the left over a line (7.15, 3.5); a shape choice stays a choice control.
- **Size is a slider** in Customize and in Cover (7.10, 7.15, 8.4).
- **B-roll's Placed layout** (decision 22) is one paragraph in 8.6; its detail belongs to the B-Roll slice's design phase.

**Round 5** (Addendum 4, decisions 23 to 26), what changed in this file:

- **The cover is a crop of the chosen frame** (8.4, 7.10): the picture zooms and moves inside the cover's shape with Frame's gestures, and a cover never shows black. A touch that starts on the text moves the text; any other touch moves the picture. A shape change keeps the crop, translated, not reset. A compact zoom stepper is the pinch's alternative and a tap on the picture centres the crop there (the one-finger alternative to dragging). Round 1's crop window goes, folded into this one model.
- **Music is a list drawn for N songs** (8.3, 7.9): None first, then the songs in one scrolling list with the volume pinned under it. A tap on a row chooses the song and plays the take with it mixed in; the disc at the row's left plays a sample of the song alone; one sound plays at a time. A song a later version removes reads as None, with a band that names it. The four names are examples.
- **B-roll moves on the preview and on the track** (8.6, 7.12): one paragraph of gestures and one line in the pane; the rest stays with the B-Roll slice.
- **Drawn small, touched at 44** (13.3): CapCut's component scale draws controls smaller with a 4 pt radius; every touch area stays 44 x 44, and one rule says how neighbours share the space.
- New strings in 12.7, 12.8 and 12.10; new edge cases in 11, R20 in 14, the build order in 15 and two questions in 17.

**Addendum, 2026-10-24** (AS-7 P1, record 0059 point 8): **9.1 The captions file**, a "Share captions file" text button under Share that sends the `.srt` alone, so Share keeps sending one video; the Captions row says "Not in this video" when its switch is off; strings in 9.1 and 12.11, two questions in 17.

**How this plan relates to the Subtitles design.** Everything in `design/subtitles/ux.md` about listening, the bands, the primer, Customize's controls, "what I said", the overlay and the export first step stands, with "subtitles" renamed "captions". This file does not repeat it; it says where each piece now lives and what changes. What goes: the pushed page, its Save, the first-visit rule and its dialog, the back interception (R3), the take page's Subtitles row, and now also the Lines sheet, the Customize sheet and the line editor sheet (all pane states).

---

## 1. The user goal

Dimas has just finished Take 4 of "Our Coffee Story" (a Split take, eight sentences, 1:12, portrait 1080p). Before it leaves his phone he wants to:

1. **See it big and judge it.** Watch it through once, on a screen that feels like the camera he just left.
2. **Finish it in one place.** Cut the cough at the start, add captions for people watching muted and nudge a line that comes late, maybe a soft song under his voice, a cover for TikTok, a photo of the shop over the sentence about the shop.
3. **Never lose what he did, never wonder what will be exported.** What he sees on the preview is what lands in Photos.
4. **Get it out.** Export, then Save to Photos or Share, with no surprise about quality or Pro at the last step.

What the page must not do: look like a video editor he has to learn (one filmstrip he scrubs and whose ends he drags to trim, never clips he splits, moves or stacks), make him wonder whether a change is kept, or ask him to save twice.

---

## 2. The flow, step by step (the brief's story)

Take 4, Pro (Welcome Month), first time on this take's Captions.

| # | Where | What Dimas does | What he sees |
|---|---|---|---|
| 0 | Camera | Taps Finish (or Stop on a Full take) | The Edit page opens for the new take, as the take page does today (REV-1, REV-2) |
| 1 | Takes page | Later, taps "Take 4" | The Edit page is pushed: black, the preview large, the top bar (Back, "Take 4", the white **Export** pill), the playback row ("0:00 / 1:12", play, full screen), the **track** (the filmstrip alone, its start under the centre playhead: nothing applied), the summary ("1 min 12 sec · 61 MB · 1080p", the star, the stored-on-this-iPhone line), the tool strip Trim, Captions, Music, Cover, Frame, B-Roll |
| 2 | Page | Taps play in the playback row (or the picture), watches it through | It plays; the filmstrip slides left under the fixed playhead; the time counts |
| 3 | Page | Taps **Trim** (or taps the clip on the track) | **The clip is selected**: a white outline round it and **a saffron handle on each end**; the track shows the whole original (nothing is cut yet, so nothing is dimmed) and the time under the playhead stays put; the playback row reads the original's time. The summary's place holds one line, "Drag the ends of the clip to trim.", with **Start here** and **End here** beside it. The strip stays, the Trim tile drawn selected. No pane opens, the preview keeps its size, there is no ✕ and no ✓ |
| 4 | Track | Drags the start handle to 0:02.4, past the cough (or scrubs there and taps Start here) | The bubble shows 0:02.4, the preview shows that frame, the part before it dims. **On release the trim is written to the take at once**: the track settles so the new start sits under the playhead, and "Trimmed." with **Undo** shows for 5 seconds in the hint's place |
| 5 | Page | Taps the empty track beside the clip (or Trim again) | The clip is deselected: the outline, the handles and the dimmed end go, the track shows only the kept clip, the summary comes back saying "1 min 10 sec", and the Trim tile carries the applied dot |
| 6 | Page | Taps **Captions** | The Captions pane opens; the track shows an empty caption lane above the filmstrip. First listen ever: the speech primer sheet (dark) over it |
| 7 | Primer, system dialog | Taps Allow speech recognition, then Allow | The sheet closes; the pane shows the listening band, "Listening to your take", 40%, the switch on but greyed, the style strip greyed |
| 8 | Captions pane | Waits about 5 s (the preview still plays) | The lines appear on the preview in Spotlight, Saffron on the spoken word, and **as blocks in the caption lane**, the playing one saffron; the band goes; VoiceOver hears "Captions ready. 19 lines." |
| 9 | Captions pane | Taps **Banner** | The preview shows Banner at once (it jumps to the nearest line if none is on screen) |
| 10 | Captions: Customize | Taps **Customize** | The pane changes state: the bar reads ‹ "Customize" ✓; Text, Layout, Color; he drags Position up, the caption moves on the preview; taps **✓** and is back in the pane |
| 11 | Captions: Lines | Taps **Lines** | The bar reads ‹ "Lines" ✓; the lines grouped "Sentence 1" to "Sentence 8"; he taps a line and it plays on the preview while the track slides to it |
| 12 | Captions: line editor | Taps the pencil on "with my sister" (or taps its block on the track) | The bar reads ‹ "Line at 0:24" ✓. The track slides so the line's start sits under the playhead, its block ringed white. The body: the words, **Start** (-) 0:24.6 (+), **End** (-) 0:26.1 (+), **Play this line**, Delete line |
| 13 | Line editor | Taps Start (-) three times, then **Play this line** | Each tap moves the start 0.1 s earlier, the playhead and the block's edge with it (0:24.3); Play this line plays 0:22.3 to 0:28.1 and stops |
| 14 | Line editor | Taps **✓** | The line is saved to the take's captions at once; back in Lines the row shows its new time (0:24.3) and its block on the track its new edge. Nothing on screen marks it as timed by hand; the take remembers it (8.2.2) |
| 15 | Captions: Lines, then pane | Taps ‹, then **✓** in the pane | Captions are on for this take with the Banner look. The Captions tile carries the applied dot; the caption lane stays on the track |
| 16 | Page | Scrubs the track to 0:12, taps **B-Roll** | The B-Roll pane, empty: one line saying what b-roll is, **Add from Photos**; an empty b-roll lane on the track |
| 17 | System photo picker | Taps Add from Photos, picks a photo of the shop | Back in the pane: a block "1" at 0:12, 4 sec long, selected (white ring, saffron handles) in the b-roll lane; the preview shows the photo over the video |
| 18 | B-Roll pane | Drags the block's right handle to 0:17, taps **✓** | The b-roll lane shows block 1 from 0:12 to 0:17 |
| 19 | Page | Taps **Export** (top right) | The dark Export sheet: Quality 1080p, Captions on "Banner, in the video", then **Save to Photos** and **Share** |
| 20 | Export sheet | Taps Save to Photos | "Adding captions to the 1080p copy…" with progress and Cancel, then the familiar "Saved to Photos in 1080p." question (Keep in Sayfie, Remove from Sayfie) |

On Free (no Welcome Month): Trim, Cover and Frame work the same. Captions, Music and B-Roll carry PRO on the strip; a tap opens the tool's **short pane** (section 8.7): the benefit in one sentence, a teaser that does nothing to the take, and **Not now**. Nothing listens, nothing is added, and the track shows no caption, b-roll or music lane. The Export sheet shows Quality 720p with "Pro saves in 1080p."

### Flow diagram

```mermaid
flowchart TD
    TK[Takes page] --> P[Edit page: no pane]
    CAM[Camera: Finish or Stop] --> P
    P -->|tap a tool other than Trim| PANE[Pane open: preview, playback row and track above; body; bar with ✕ name ✓]
    P -->|Trim tile, or a tap on the clip| SEL[Clip selected: outline, handles, the hint with Start here and End here]
    SEL -->|drag an end and release, or Start here / End here| TW[Written to the take at once; Trimmed. / Undo for 5 s] --> SEL
    SEL -->|tap outside the clip, or Trim again| P
    SEL -->|another tile or a block: deselects first| PANE
    P -->|tap a block on the track: a line, a b-roll, the music lane, the cover mark| PANE
    P -->|tap a Pro tool on Free| SHORT[Short pane: benefit, teaser, Not now]
    SHORT -->|✕ or Not now| P
    PANE -->|✓ apply| W{Write to the take}
    W -->|written| P
    W -->|failed| AL[Alert: Couldn't apply. The pane stays with its draft]
    AL --> PANE
    PANE -->|✕ cancel, then a 5 s Undo line| P
    PANE -->|Captions, first listen ever| PR[Speech primer sheet, dark] --> PANE
    PANE -->|B-Roll: Add from Photos| PK[System photo picker] --> PANE
    P -->|Export pill| EX[Export sheet, dark: Quality, Captions, Music, Cover image]
    EX -->|Save to Photos| PREP[Preparing the copy…] --> DONE[Saved to Photos question]
    EX -->|Share| PREP2[Preparing the copy…] --> SS[System share sheet]
```

The Captions pane's own states (8.2.1), all inside the same pane with the preview and the track live above:

```mermaid
flowchart LR
    CR[Captions: switch, style, Customize, Lines] -->|Customize| CU[Customize]
    CU -->|✓ keeps the look in the pane's draft| CR
    CU -->|‹ drops this visit's look changes, Undo line| CR
    CR -->|Lines| LS[Lines list]
    LS -->|‹ or ✓| CR
    LS -->|pencil, or a line block on the track| ED[Line editor: words, Start, End, Play this line, Delete line]
    CR -->|a line block on the track| ED
    ED -->|✓ saves the line to the take| BACK[The state it came from]
    ED -->|‹ drops the line's changes, Undo line| BACK
```

Every box in these diagrams is dark except the two the system draws (the photo picker and the share sheet), which keep the system's own look (R13).

---

## 3. The page's structure

### 3.1 Zones

One pushed page, black (`spec.md`: the page is `black`, everything that slides over or sits under it is `camBg`). Six zones from the top, on the XR (414 x 896 pt, top safe area 48, home indicator 34). The numbers below are for the brief's take with two lanes (captions and one b-roll); `spec.md` measures them.

```
 y    0 +--------------------------------+
        | status bar (light content)     |
     48 | <           Take 4   [⤓Export]|  top bar, 48
     96 |                                |
        |        PREVIEW REGION          |  flexible: what is left,
        |  (picture aspect-fit, centred, |  440 to 516 with no pane
        |   sharp, nothing drawn on it)  |  (fewer lanes, more picture)
    556 |                                |
        | 0:18 / 1:10     (▶)       [⤢] |  playback row, 36
    596 |               │                |  playhead, fixed at the centre
        | [caption lane ..│.........]    |  lanes: only those with content,
        |   [b-roll lane..│..]           |  24 each, 4 apart
        | ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |  filmstrip, 56, always
    708 |                                |
    716 | 1 min 10 sec · 61 MB · 1080p ☆|  summary, 60
        | Stored only on this iPhone...  |
    780 |--------------------------------|  strip panel, camBg
        | Trim Captions Music Cover ...  |  tool strip
    862 |            ────                |  home indicator
    896 +--------------------------------+
```

With a pane open the summary and the strip are replaced by the pane, and the preview shrinks:

```
     96 | PREVIEW REGION ~304            |  about 34% of 896
    400 | 0:18 / 1:10     (▶)       [⤢] |  playback row, 36
    436 | [thin lanes of other tools]    |  6 pt each, inert
        | [the open tool's lane, 24]     |  if the tool has one
        | ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |  filmstrip, 56
    528 |================================|  pane top edge (camBg)
        |                                |
        |       pane body, ~286          |  ~314 for Frame, Cover
        |                                |
    814 |--------------------------------|  hairline camLine
        | ✕          Captions          ✓ |  pane bar, 48, where the strip was
    862 |            ────                |
    896 +--------------------------------+
```

**Why the summary sits under the track, not above it** (decision 14 left it to me). The track must sit directly under the preview in every state: the eye goes from the picture to the playhead and back on every scrub, and the line editor and Trim are used with both in sight. A summary between them would push the track down by 60 pt on the page and then pull it up by 60 pt the moment a pane opens (the pane hides the summary), so the one control the user is holding would jump on every open and close. Under the track, the summary is simply what the pane replaces, and the track only moves by the preview's shrink. It is also passive information (length, size, quality, where the take lives), which reads fine near the strip.

**The summary is one line plus the privacy line.** "1 min 10 sec · 61 MB · 1080p" with the star at its right (44 pt target), then PRV-2's "Stored only on this iPhone. Saving to Photos keeps a copy." The large "Take 4" of round 2 goes: the top bar already says it, and the track needs those 30 pt. **While the clip is selected for trim, this same place holds the trim hint** with Start here and End here (7.4), so nothing above or below it moves.

**The playback row** (CapCut's row between the preview and the timeline): the time at the left ("0:18 / 1:10", the playhead's time in `camText` and the kept length in `camText2`, Jakarta SemiBold 13, tabular), **play and pause** at the centre (44 pt, a 22 pt `camText` glyph), **full screen** at the right (44 pt). The play disc, the time pill and the full-screen button of round 2 leave the picture, so captions and b-roll on the preview are never covered by controls. A tap on the picture still plays and pauses (with the clip selected it deselects instead, 5.3). While the clip is selected for trim the time reads the original's ("0:02.4 / 1:12", 8.1).

**The pane is the space between the track and the bottom edge.** The body sits between the track and the 48 pt **pane bar** (✕ or ‹, the name, ✓), as CapCut draws it; the bar takes the strip's place, so the thumb finds the exits where it found the tools. The track costs 92 to 120 pt that the ribbon (44) did not, so with a pane open the preview gives up about 36 pt (from 38% to about 34% of the height) and the body about 40 (from 326 to about 286 with a lane, about 314 without). **The target the ui-designer measures against: a body of at least 280 pt on the XR**, enough for the line editor without scrolling at the default text size (7.8.1). Longer bodies (Captions with a band, Cover with its text, B-Roll with an item open) scroll between the track and the pinned bar.

On other phones the same rule: the preview region is about 34% of the screen height with a pane open, the playback row and the track follow, and the pane takes the rest. On a 667 pt SE (top inset 20, no home indicator) the body is about 250 pt and the line editor scrolls a little; the ui-designer confirms the exact figure.

### 3.2 The preview region (answers question 5)

On the dark page the preview is **a region, not a card**: the picture is drawn aspect-fit and centred in the region, **sharp, with no corner radius and no hairline round it**, as CapCut draws its preview (the founder's correction). The region's empty sides are the page. Where the picture's own black meets the page (a Frame that leaves black), the Frame pane draws a sharp 1 pt outline on the frame's edge (8.5). **Nothing else is drawn on the picture** any more: the playback row carries play, the time and full screen (3.1).

**Less rounding everywhere on the page.** Tiles, rows, buttons, bands, chips, lane blocks and the pane's edges take one small radius for the whole page (6 pt, 3 pt on marks under 24 pt, `spec.md`), never the theme's 12 to 16 pt cards. Wherever this file still says "card" for something on the page (a difference card, a row group), read a flat surface with that small radius.

| Take | No pane (region 374 x 440 to 516, by the number of lanes) | Pane open (region 374 x ~304) |
|---|---|---|
| Portrait 9:16 | picture 248 x 440 (three lanes) to 290 x 516 (filmstrip only) | picture 171 x 304 |
| Landscape 16:9 | picture 374 x 210, centred vertically | picture 374 x 210 |
| After Frame 1:1 | 374 x 374 | 304 x 304 |
| After Frame 16:9 on a portrait take | 374 x 210 | 374 x 210 |

The region changes size only when the page changes layout: when a pane opens or closes, and when ✓ adds or removes a lane, which happens in the same transition as the pane closing. While a pane is open its layout never moves (5.2).

The preview is the export's truth: trim (playback inside the kept range), captions (the export's overlay scaled down), music (mixed live under the voice), b-roll (over the picture for its stretch), the frame (the output aspect with the video placed in it). The cover is a still image and shows only while the Cover pane is open.

A tap on the picture plays and pauses (it never opens anything else). In the Frame pane a drag moves the video and a pinch zooms; a tap still plays. In the Cover pane the picture is the still cover: a tap on the text edits it, a drag moves it.

### 3.3 The top bar

- No pane: **Back** (system, `camText`), the title **"Take 4"** (Bricolage SemiBold 18, `camText`), and at the right the **Export** pill (white, `download` glyph and "Export" in `#1A1A1A`, 17.40 : 1; 44 pt hit height), which opens the Export sheet (section 9). **More is gone**: its one item, Delete take, lives on the takes list (decision 14).
- Clip selected for trim (8.1): the no-pane bar, unchanged. **Back and Export stay**, because nothing is pending (every trim is written on release); either one ends the selection first.
- Pane open: the title stays "Take 4"; **Back and Export are hidden**, and with the back button hidden the edge swipe does not pop (SwiftUI's `navigationBarBackButtonHidden`, which `TakeView` already uses while Trim is open). Nothing in the top bar can be tapped. The pane bar's left control (✕ or ‹) and ✓ are the only ways on (section 4). Export is never one tap away from a half-made edit: ✓ first, then Export.

### 3.4 Colour scheme and tint

- The page is `black` and everything over or under it is `camBg` (`spec.md`); text and graphics use the camera tokens (`camText`, `camText2`, `camControl`, `camLine`), `accent` for what can be pressed, what is "now" (the playing line) or what is being held (handles), `accentInk` on saffron. **`camText3` is never text** (4.47 : 1 on `camBg`, 4.41 on `black`).
- **The page and every sheet it opens are pinned dark, with the tint `accent`** (the founder's correction: a user in the middle of an edit is never thrown onto a paper surface). The real sheets left on this page are few: **the Export sheet** and its preparing and saved steps, Share's preparing step, the speech primer and the Photos primer when they open from this page, **Cover's Pro styles sheet**, and the apply-failed and "Undo all edits?" alerts. Each pins dark and the tint again itself, because a sheet does not inherit a pushed page's scheme. The keyboard under Cover's text field and the line editor's words field is the dark keyboard.
- **Customize, the Lines list and the line editor are not sheets any more**: they are states of the Captions pane, on the pane's `camBg`, with the preview and the track live above them (8.2.1).
- **The app's brown tint (`accentText`, 3.03 : 1 on `camBg`) never touches any of these surfaces**: not a toggle, a slider, a menu, a link, a pencil or a dialog's Cancel. Paper roles map to their dark twins (text to `camText`, secondary text to `camText2`); a paper role that was text in `text3` becomes `camText2`, never `camText3`.
- **What does not change.** The camera's own sheets (record 0056) keep their look. The speech primer and the Photos primer are the same views the camera and the rest of the app open, and there they stay light, so **each primer takes its colour scheme from whoever presents it** (built on the theme's semantic roles, never on hard-coded paper colours); the same holds for Save to Photos and Share wherever else the app opens them.
- **What cannot be pinned.** The system photo picker (B-Roll), the system share sheet (after Share's preparing step) and the system permission dialogs (speech, Photos) are drawn by iOS and follow the phone's own appearance, so in Light Mode they show light over the dark page. Accepted: they are the system's surfaces and people know them (R13).

### 3.5 CapCut as the model: what we take, what we leave

The founder's correction of round 2, checked against CapCut's App Store screens in `reference/`. Sayfie's decisions win where they say otherwise. Round 3 moved four rows and round 4 three (marked).

| CapCut element | Taken? | Why, in one line |
|---|---|---|
| Near-black page around the preview | Taken | The user stays in the room he recorded in |
| Sharp preview, no card round it | Taken | Nothing frames the picture but the page |
| Playback row between the preview and the timeline (time, play, full screen) | **Taken (round 3)** | The picture stays clean; the time sits beside the track it describes |
| A filmstrip under a playhead fixed at the centre, pinch to zoom | **Taken (round 3)** | One clip, one filmstrip; scrubbing is the gesture every CapCut user already has |
| Lanes above the clip for text and overlays, a strip for audio | **Taken, as lanes of one clip (round 3)** | They show where captions, b-roll and music sit; they are never separate tracks to arrange |
| Bottom strip of icon-over-label tiles | Taken | Six tools, labelled, one tap each; Sayfie's names |
| Pane bar at the bottom: the name centred, ✓ at the right | Taken | The thumb finds the exits where it found the tool |
| ✓ as a bare glyph | Taken, in saffron | The CTO's call (a 26 pt saffron check, 11.33 : 1); the XR walk decides whether a disc comes back |
| ✕ at the left of that bar | Taken, ours | CapCut's bars show ✓ only; we need Cancel because a pane holds a draft until ✓ (R1) |
| A nested panel with a back control (a tool opening a second level) | **Taken inside Captions only (round 3)** | Customize, Lines and the line editor are states of the Captions pane with ‹ at the left; no other tool is two levels deep |
| Small text tabs packed to the left over a line, the active one underlined thick | **Taken (round 4, decision 19)** | Where a pane switches content (Customize's Text, Layout, Color), with room at the right for tabs to come. A shape (Cover's 9:16 or 16:9, Frame's presets) stays a choice control: it is a value he picks, not a place he goes |
| Export button top right | **Taken (round 3, decision 14)** | The pill opens one sheet with Save to Photos and Share; the named actions survive one tap in (section 9) |
| Small radii, white and grey text | Taken | One small radius (3.2); `camText` and `camText2` only, both AA |
| Everything inside the editor dark | Taken | 3.4 |
| Changes applied live, ✓ only closes, a global undo in the top bar | Not taken, except for trim | A draft per pane, ✓ applies and ✕ cancels, an Undo line after a drop: no undo stack to learn. Trim on the track has no draft, so it is written on release with the same Undo line (round 4, 4) |
| Tap the clip to select it, drag its ends to trim | **Taken (round 4, decision 21)** | The gesture a CapCut user already has; here the selection does one thing, trim |
| Multi-track timeline: a clip toolbar on selection (split, speed, delete), dragging the clip, a second video track | Not taken | One take, one filmstrip; selecting the clip only trims it and the strip stays the six tools; Sayfie is a finishing room, not an editor (REV-8, R17) |
| Dragging a caption block's edges on the timeline | Not taken | Start and End step 0.1 s with a stop at the neighbour (8.2.2); handles exist only on the selected clip and on the selected b-roll block |
| CapCut's teal accent | Not taken | Saffron is Sayfie's one accent (brand) |
| Effects, filters, transitions, animations, stickers, templates | Not taken | Out of scope for a speaking studio (R5) |
| Small low-contrast labels (10 to 11 pt grey) | Not taken | 12 pt minimum (lane words included), AA, 44 pt targets, Dynamic Type |

---

## 4. The pane mechanics

**One rule, two cases.** Where there is a draft (every pane and every Captions state), ✓ keeps it and ✕ or ‹ drops it. **Where there is no draft (trim on the track, 8.1), there is no ✓ and no ✕**: the change is written to the take when the finger lifts (or Start here or End here is tapped), and the same Undo line follows, worded for what was applied ("Trimmed.") rather than what was dropped. Either way the last change can be taken back for 5 seconds, and nothing asks.

| Moment | What happens |
|---|---|
| **Open** | A tap on a strip tile other than Trim, or on a block of the track (5.3). Trim opens no pane: it selects the clip (8.1); with the clip selected, a tap on another tile or on a block deselects it first, then opens that pane. The player pauses. The pane's draft is a copy of what the take holds for that tool. The preview shrinks; the summary fades; the track changes to the pane's form (5.2); **the strip cross-fades into the pane bar in the same place** (✕ at the left, the tool's name in the centre, ✓ at the right); the pane body rises from behind the bar into the space between the track and the bar (0.3 s ease out). Reduce Motion: everything cross-fades and the resizes are instant. VoiceOver focus moves to the tool's name in the pane bar |
| **While open** | Every change shows at once on the preview and on the track (both draw the draft). The preview plays and pauses; the track scrubs and zooms. Blocks of other tools are thin and inert (a tap on them only scrubs). The layout does not move while a pane is open |
| **States inside a pane** (Captions only) | Customize, Lines and the line editor replace the body; the bar's left control becomes **‹** and its name the state's ("Customize", "Lines", "Line at 0:24"). The transition is a short horizontal slide of the body only (0.25 s; a cross-fade with Reduce Motion); the preview, playback row and track do not move (8.2.1) |
| **✓**, bottom right | **Keeps what is pending at this level and goes up one level.** In a pane: writes the draft to the take in one save, the pane closes, the page comes back, the tool's tile shows its state; if the draft equals what the take held, ✓ simply closes. In the line editor: saves the line to the take's captions and returns to the state it came from. In Customize: keeps the look in the pane's draft and returns to the pane. In the Lines list: returns to the pane (nothing is pending there: every action in the list is saved as it happens) |
| **✕**, bottom left of a pane | Drops the draft; the take keeps what it held when the pane opened; the preview and the track go back. No question, whatever was changed (the founder's rule). Then the **Undo line** (below) |
| **‹**, bottom left of a state | Goes back to the state before **without keeping what is pending at this level**: the line editor's unsaved changes, or this visit's Customize changes. Nothing else is touched (saved lines stay saved, the pane's draft stays). If something was dropped, the Undo line follows. If nothing was pending, ‹ just goes back |
| **The Undo line** | Whenever ✕ or ‹ drops a change, a dark line appears for 5 seconds just above the bar (or the strip, after a pane closes): "Music changes dropped." with **Undo**, which reopens the pane or the state with the dropped draft exactly as it was. **After a trim** (a handle released, Start here or End here) it reads "Trimmed." with **Undo**, which puts back the range from before that change and keeps the clip selected; while the clip is selected it sits in the hint's own place, so it never covers Start here and End here (7.4). With VoiceOver on it is announced and stays until focus leaves it or 10 seconds pass (WCAG 2.2.1). A new action replaces it. Decided now, not after the walk (the CTO's round 2 call) |
| **Leaving with a pane open** | Not possible by a tap (Back and Export are hidden, the swipe is off). If the app is killed or the take disappears while a pane is open, the draft is lost, which is the same as ✕. A trip to the background keeps the pane, its state and its draft as they were. **Leaving with the clip selected for trim** is allowed: nothing is pending, so the selection simply ends |
| **Switching tools** | The strip is not on screen while a pane is open; the pane bar holds its place. ✓ or ✕ first, then the other tool: two taps, always predictable. With the clip selected the strip is there: another tile deselects the clip and opens its pane in one tap |
| **A sheet over a pane** | Only the speech primer (first listen) and Cover's Pro styles sheet. They cover the pane's body and bar; ✕ and ✓ come back when the sheet closes |
| **The keyboard** (Cover's text, the line editor's words) | While a field is edited, the keyboard covers the pane bar. The field rides on top of the keyboard with a **Done** text button at its right that only closes the keyboard (not ✓, so the glyph keeps one meaning); the preview above shows the text live, and the track stays above the field. The pane bar comes back when the keyboard goes |
| **The controls' weight** | ✕ and ‹ are quiet glyphs (`camText2`); ✓ is a 26 pt saffron check (11.33 : 1 on `camBg`), so the eye goes to it. VoiceOver: "Cancel", "Back", and per level "Apply" (a pane), "Save line" (the editor), "Done" (Customize, Lines) |
| **VoiceOver order** | When a pane or a state opens, focus lands on its name in the bar (a header: "Music, heading", "Line at 0:24, heading"). The pane reads **the name first, then the body top to bottom, then the left control, then ✓**: the name says where you are, and the two exits come last, where a swipe to the end lands. The preview, the playback row and the track stay reachable above. Going back moves focus to the control that opened the state (the Lines row, the line's row or block, Customize); closing a pane moves focus to the tile that opened it |
| **Escape and Magic Tap** | The VoiceOver escape gesture (two-finger scrub) does nothing in a pane, the same as the hidden Back: no exit throws a draft away without a deliberate ✕. **In a state it acts as ‹** (with the Undo line if it dropped something), which is what escape means on iOS; **with the clip selected it deselects**. Magic Tap (two-finger double tap) plays and pauses the preview, with or without a pane |
| **Apply failed** | The alert "Couldn't apply Music" (dark) over the pane; the pane stays with its draft; focus returns to ✓ when the alert closes. A line editor whose save fails: "Couldn't save this line", the editor stays with its draft. A trim whose write fails: the handle goes back to the saved edge, the alert "Couldn't apply Trim" says the take is as it was, and the clip stays selected |

**What "the draft" holds, per tool.** Trim: nothing; it has no pane and each change is written as it is made (8.1). Captions: the switch, the style, the Customize look. **Line edits are not in the pane's draft**: the line editor's ✓, Delete line, Use what I said and Undo all edits write to the take's captions file as they happen and are not undone by the pane's ✕ (the CTO's call of round 1, unchanged: a line is its own transaction). Music: the song and the level. Cover: the frame, the aspect, the crop of each aspect (8.4), text, style, size, colour. Frame: the preset and the transform. B-Roll: the whole list of items, their times and the files picked (a file picked and then cancelled is deleted, STO-11).

---

## 5. The track

The track replaces the ribbon (decision 13). It is always on the page, with or without a pane, between the playback row and the summary or the pane.

### 5.1 What it is

```
             playhead, fixed at x 207 (the centre), white, over every lane
                               │
 caption lane  [We started w][Th│at was 2019]   [I worked there…]    24
 b-roll lane          [▣ 1        ]                                  24
 music lane    ♪ Calm ▔▔▔▔▔▔▔▔▔▔▔│▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔   16
 filmstrip     ▤▤▤▤▤▤▤▤▤◆▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤   56
               (◆ the cover mark on the filmstrip's top edge)
```

| Part | Rule |
|---|---|
| **Filmstrip** | The take as one strip of thumbnails, about 56 pt tall (`spec.md` sets the size), the small radius on the clip's two ends. With no pane it shows **the kept clip only** (the trim's cut ends are not drawn); while the clip is selected for trim it shows the whole original with the cut ends dimmed (8.1). Before the clip's start and after its end: the page, black. At time 0 the clip's start sits under the playhead, so the left half of the track is empty, as in CapCut |
| **Playhead** | Fixed at the horizontal centre, 2 pt white with a 1 pt black edge (it must hold against light thumbnails: white against a mid-grey frame is only 3.95 : 1 without the edge), running from the top lane to the filmstrip's bottom. The content scrolls under it; it never moves |
| **Caption lane** | When captions are on (and on Pro). One block per line from its start to its end, 22 tall on a 24 pt lane, radius 3, `camControl` face with the line's first words in `camText` Jakarta SemiBold 12 (13.60 : 1 on `camControl` over black), truncated; blocks under 24 pt wide show no words. The gaps between lines are the page. **The playing line's block is `accent` with `accentInk` words** (8.54 : 1). Nothing marks a line timed by hand or a line whose words were edited (decision 18). The selected line (in the line editor) has a 2 pt white ring outside it with a 1 pt black gap |
| **B-roll lane** | When the take has b-roll (and on Pro). One block per item, `camControl` face, a 20 pt thumbnail of the picked photo or video at its leading end when the block is at least 40 pt wide, and its number in `camText` Bold 12. Inside the B-Roll pane the selected block gets the white ring and two saffron handles (11.33 : 1 on black) |
| **Music lane** | When the take has a song (and on Pro). A 12 pt band along the kept range, its colour the open round 2 question (mint drawn, a neutral `camText2` dashed band the CTO's lean), with "♪ Calm" in `camText2` 12 at its start, kept in view at the left edge while it scrolls |
| **Selected clip** | Only while trimming, with no pane open (8.1). A 2 pt white outline round the kept range (a 1 pt black edge outside it, so it holds on light frames), an `accent` handle on each end (14 pt visible, a 44 pt hit), the cut ends under a 65% black scrim. Nothing else on the track changes look |
| **Cover mark** | When a cover is saved. A 12 pt diamond (black fill, 2 pt white stroke) on the filmstrip's top edge at the cover's frame, as round 2 decided |
| **Order** | From the top: captions, b-roll, music, filmstrip. Lanes 4 pt apart. A lane with nothing in it is not drawn (no empty lanes, no placeholders), except the open tool's own lane while its pane is open (5.2) |

Nothing on the track is drawn in `rec` (recording only) or `accentText` (3.03 : 1 on dark). Saffron means "now" (the playing line) or "held" (handles) and nothing else on the track; b-roll blocks are neutral so they do not compete with the playing line.

### 5.2 What it shows, by state

| State | Drawn |
|---|---|
| Loading (the duration is known, no frame decoded yet) | The filmstrip as flat `camControl` tiles at the take's length, the playhead; the playback row "0:00 / 1:12" with play disabled until the first frame |
| Thumbnails not ready yet (first open of a long take) | The tiles fill with frames from the playhead outward as they arrive (5.6); the track scrubs and plays meanwhile. No spinner, no words |
| Nothing applied | The filmstrip and the playhead. Nothing else |
| Trimmed | The kept clip only; the playhead never leaves it; the times are in the kept video |
| **Clip selected (trim)** | The whole original take: the kept range outlined white with a handle on each end, the cut ends dimmed; the lanes keep their full height, blocks in a cut end drawn at 45% over it; times in the original's (8.1) |
| Captions on (Pro) | The caption lane |
| Captions listening | No caption lane on the page (nothing to show yet); the Captions tile carries its ring |
| Music on (Pro) | The music lane |
| Cover saved | The cover mark |
| B-roll (Pro) | The b-roll lane |
| Free with Pro items made while Pro | Trim and the cover mark as above; **no caption, b-roll or music lane** (kept, not shown or exported on Free, 9.4) |
| **A pane open** | The open tool's lane at full height, **even if empty** (Captions: the caption lane; B-Roll: the b-roll lane; Music: the music lane, empty until a song is chosen), so the layout never moves while the pane is open. **The other tools' lanes fold to 6 pt thin bars** (blocks as bars, no words), inert: they say where things are without costing height. Frame and Cover have no lane of their own; Cover moves its mark with the playhead (8.4). **The clip cannot be selected** while a pane is open: a tap on the filmstrip only scrubs |
| A Captions state (Customize, Lines, line editor) | As the Captions pane; in the line editor the line's block carries the white ring and its edges follow the draft live |
| A block in a cut end (b-roll or a line) | Not drawn with no pane (the cut ends are not drawn); with the clip selected, drawn at 45% over the dimmed end (kept, not exported, back if the trim widens) |
| Couldn't open the video | The tiles flat, the playhead, no interaction |

### 5.3 Interaction

| Gesture | Where | What happens |
|---|---|---|
| **Drag horizontally** | Anywhere on the track (any lane, the filmstrip, the selected clip's body) except a handle of the selected clip | **Scrub.** The player pauses and the content moves with the finger; the preview follows with a loose seek while the finger moves and a precise seek when it lifts (5.6). A fling keeps going with the system's deceleration and the preview follows. The content stops at the clip's start and end with **one light haptic** at each; it does not stretch past them (with the clip selected, at the original's start and end). Releasing does not start playback. A drag that starts on a block or on the clip scrubs; only the selected clip's handles and the selected b-roll block in the B-Roll pane are dragged |
| **Pinch** | Anywhere on the track | **Zoom** (5.4), centred on the playhead: the time under the playhead stays put. A light haptic at the closest and the widest zoom. A selection stays |
| **Tap the clip** (the filmstrip, not a block or the cover mark) | No pane | **Selects the clip for trim** (8.1): the outline and the handles appear, the track widens to the whole original about the playhead, the hint takes the summary's place. A tap on the clip while it is selected changes nothing |
| **Drag a handle** | The selected clip | Moves that end of the kept range, the bubble showing its time; on release it is written at once, with "Trimmed. / Undo" (8.1). **Handles exist only while the clip is selected**, so a drag on an end of an unselected clip scrubs |
| **Tap outside the clip** | The clip selected | **Deselects.** On the empty track (before or after the clip, between lanes), on the picture or on the hint's words: deselects and does nothing else. On a block, the music lane or the cover mark: deselects, then does what that tap does with no pane (nothing is pending, the trim is already written). The Trim tile again, another tile, Back and Export also deselect |
| **Tap a caption block** | No pane, the Captions pane, the Lines list | **Opens the line editor for that line** (8.2.1). From the page this opens the Captions pane straight into the editor; ‹ then goes to the Captions pane |
| **Tap a b-roll block** | No pane | Opens B-Roll with that item selected and its start under the playhead |
| **Tap a b-roll block** | B-Roll pane | Selects it (ring and handles), its row opens in the body |
| **Tap the music lane** | No pane | Opens Music |
| **Tap the cover mark** | No pane | Opens Cover on that frame |
| **Tap the filmstrip, a thin bar or a block of another tool** | A pane open | Nothing but the scrub it is part of: other tools stay closed until ✓ or ✕, and **the clip cannot be selected** (trim waits until the pane closes) |
| **Tap a caption block** | The line editor | Seeks to it only: the editor stays on its line, so an unsaved change is never thrown away by a stray tap. To edit another line: ✓ or ‹, then tap it |
| **Long press** | Anywhere | Nothing. No menus, no split, no clip toolbar: a long press that opened nothing teaches less than a menu full of things we do not do |
| **Play** | The playback row, the picture (with no selection), Magic Tap | The content scrolls under the playhead in step with the picture (5.6); the playing caption block turns saffron as its line plays. A touch on the track pauses. With the clip selected, playback stays inside the kept range (from a cut end it starts at the kept start) and the selection stays |

**Which gesture wins, a handle or a scrub.** Handles exist only on the selected clip, so on an unselected clip every drag scrubs and no scrub can trim. On the selected clip:

- A touch that lands inside a handle's hit area (44 pt wide, centred on the handle, the filmstrip's height plus 8 pt above and below, never over a lane block) belongs to the handle. Once it moves past the system's drag distance it moves the handle, never the track; lifted before that it was a tap, and nothing changes.
- Every other touch on the track scrubs or taps as in the table, including one on the selected clip's body.
- When the two hit areas overlap (a kept range narrower than 44 pt at the current zoom), the handle nearer to where the finger landed wins, the start on a tie; pinching in makes both easy to hold.
- A handle drag owns the touch until the finger lifts: a second finger does not pinch and the track does not scrub. Within 32 pt of the screen's edge the track scrolls under the held handle, faster the nearer it is.

Every block is a shortcut: each one also has a route through a 44 pt control (the tool tile, the Lines rows, the B-Roll rows), which matters for the target sizes (13.3).

### 5.4 Zoom

- **Widest**: the whole kept clip fits in the track's width (minus 16 pt each side), so a 30-minute take can be seen whole.
- **Default when the page opens**: about 12 seconds across the width (a caption line's first words fit in its block), or the widest if the take is shorter than that.
- **Closest**: about 2 seconds across the width, so one 0.1 s step of a line edge moves it about 20 pt, which the eye can follow.
- The zoom is kept while the page is open, across panes and states; the next opening of the page starts at the default. Opening the line editor does not change the zoom.
- Zoom changes the lanes' horizontal scale only; heights never change.

### 5.5 VoiceOver

- **The track is one adjustable element.** Label "Track", value "0:18 of 1:10" (with the clip selected, "0:02 of 1:12, original"). Swipe up or down moves 5 seconds forward or back (1 second on takes under 30 seconds); custom actions "Zoom in" and "Zoom out" for the pinch.
- **Blocks are elements of their own, after the track element, in time order**, for the blocks currently on screen (the track is lazy, so the list stays short). A caption block: "Line at 0:24, I worked there with my sister." (button; activating opens the line editor; no hand-timed or edited mark, decision 18). A b-roll block: "B-roll 1, photo, 0:12 to 0:17" (button). The music lane: "Music, Calm" (button). The cover mark: "Cover, frame at 0:05" (button). Inside a pane the thin bars of other tools are hidden from VoiceOver (they are inert).
- **Two custom rotors**, "Lines" and "B-roll", step through every block of the take, scrolling the track as they go, so a 30-minute take with 400 lines is never 400 swipes.
- **Trim's handles exist only while the clip is selected**, as two adjustable elements right after the track: "Trim start, 0:02.4 of 1:12" and "Trim end, 1:12 of 1:12", hint "Swipe up or down to move. Your original take stays whole." A swipe moves the edge 0.5 s (as built). Custom actions: **"Move to the playhead"** (Start here or End here) and **"Back to the take's start"** or **"Back to the take's end"** (the whole take back on that side, the role the pane's Reset had). A burst of swipes is one change: it is written 1 second after the last swipe, and "Trimmed." is announced once with its Undo. For VoiceOver the clip is selected through the **Trim tile** (a toggle, "Trim, selected"), which announces "Clip selected." and moves focus to Trim start; the tile again, or the escape gesture, deselects and returns focus to the tile.
- A selected b-roll block in the B-Roll pane: adjustable, "B-roll 1, 0:12 to 0:17", up and down move it by 0.5 s, custom actions "Longer", "Shorter", "Delete".
- What the take carries (trimmed, captions on, music, b-roll, cover) is read by the strip's tiles ("Trim, trimmed", "Captions, on, Banner"), so the track's label does not repeat it.
- The playing block's colour change is not announced.

Times on the page are in the **kept video** (0:00 is the first kept frame), as the CTO decided, except while the clip is selected for trim, which is about the original file and says so (the handles' values, the playback row's "1:12").

### 5.6 Smooth, as measured criteria

"Smooth" is a requirement with numbers (decision 13). The first track round does not close until T1, T3, T5 and T7 pass on the XR.

| # | Criterion | Target | How it is measured |
|---|---|---|---|
| T1 | **Scrub frame rate** | 60 fps sustained while dragging back and forth for 10 s, at the widest, the default and the closest zoom, with the caption, b-roll and music lanes drawn; hitch time ratio under 5 ms per second | Instruments (Animation Hitches) on the iPhone XR, iOS 18, a release build, a 30-minute 1080p take with about 400 caption lines |
| T2 | **The picture follows the finger** | While dragging, the preview shows a new frame at least 20 times a second and is never more than 0.25 s of video behind the playhead | Seek completion log during the T1 run; a screen recording stepped frame by frame |
| T3 | **Exact frame on release** | The exact frame under the playhead is on the preview within 150 ms of the finger lifting (and at the end of a fling) | Log timestamps (touch end, precise seek completed) |
| T4 | **Thumbnails made once** | One generation pass per take: about one frame per second of the original take (at most 1,800 for 30 minutes), at the tile's pixel size (about 64 x 112 px at 2x), compressed, stored in the app's Caches folder keyed by the take and its file; every zoom level draws the nearest frames from that set; a second opening of the page generates nothing | Log of generation calls; the cache's file count and size (under about 6 MB for 30 minutes) |
| T5 | **First thumbnails** | A cached take: the visible tiles within 0.5 s of the push. An uncached 30-minute take: the visible tiles within 1.5 s, then outward from the playhead in the background. Play, scrub and the tools work before any thumbnail arrives | Log timestamps from the page's appearance |
| T6 | **Memory does not grow with length** | The track keeps about three screens of thumbnails decoded; the page's memory with a 30-minute take is within 20 MB of a 1-minute take | Instruments (Allocations), both takes, after a minute of scrubbing |
| T7 | **Playback sync** | During playback the track's offset is set from the player's clock on every display frame (not a timer); the playhead and the picture never differ by more than one frame; 60 fps while playing | A screen recording at 60 fps compared frame by frame; Animation Hitches |
| T8 | **Pinch** | 60 fps during a pinch; the time under the playhead does not drift | Animation Hitches; the time before and after |
| T9 | **Seek policy** | Loose tolerance while the finger moves (the nearest frame the decoder reaches quickly), at most one seek in flight with the newest position replacing any waiting one, and a zero-tolerance seek on release | Code review against this row; T2 and T3 prove it |

Thumbnails live in Caches, not in the take's folder: they can be rebuilt, iOS may purge them under storage pressure, and they should not count against what the user sees in Storage (T4, R18). The generation pauses while the page is not on screen and on thermal state "serious", and never blocks the main thread.

### 5.7 Motion and haptics

- **Reduce Motion**: the content still scrolls while playing and under the finger (that is the content, not decoration), but every jump the app makes on its own is a cut, not an animated scroll: opening the line editor on its line, a tap on a Lines row, Undo, the track settling after a Trim handle is released, the track widening and narrowing as the clip is selected and deselected (0.25 s without Reduce Motion), the zoom snapping to a limit. Flings decelerate as the system does.
- **Haptics** (light impact, once per event, never repeating while held at a limit): the clip's start and end while scrubbing; the closest and widest zoom; a Trim handle at the minimum length; a b-roll block meeting its neighbour; a line's Start or End reaching its limit (8.2.2). No haptic for passing a block's edge while scrubbing: a 30-minute take would buzz constantly.

---

## 6. The tool strip

- A band on its `camBg` panel at the bottom (`spec.md`: six tiles of 66 x 62). While a pane is open, the pane bar takes this place (4). Six tiles in the order **Trim, Captions, Music, Cover, Frame, B-Roll**. At the default text size on the XR they share the width and nothing scrolls; the row is a horizontal scroll view so that at larger text sizes and on narrow phones the tiles keep their size and the sixth is cut at the edge, which is the cue that it scrolls.
- **Tile**: at least 62 pt tall and 64 wide; icon 24 pt `camText`; label Jakarta SemiBold 12 `camText2` (11.17 : 1). Pressed: a `camControl` face with the page's small radius. The whole tile is one button.
- **Icons** (SF Symbols): Trim `scissors`, Captions `captions.bubble`, Music `music.note`, Cover `photo`, Frame `crop`, B-Roll `photo.on.rectangle`.
- **Applied mark**: when the take has something from that tool, the icon turns `accent` (9.39 : 1) **and** an `accent` dot sits on the icon's top-right corner, so it is not colour alone. Trim: trimmed. Captions: on (a 2 pt `accent` ring fills round the icon while listening). Music: a song. Cover: a cover saved. Frame: anything but Original. B-Roll: one item or more.
- **Trim is a toggle, not a pane opener** (decision 21): a tap selects the clip for trim (8.1) and the tile shows a selected look (a `camControl` face behind an `accent` icon, and the button's Selected trait), a second tap deselects. The applied dot stays when the take is trimmed.
- **PRO tag** on Free for Captions, Music and B-Roll, in place of the applied dot. Never a lock.
- **Large Content Viewer**: the labels stop growing at the largest non-accessibility size (they are bar items); a long press shows the tile's label large, as a tab bar does.
- VoiceOver: "Trim, trimmed", "Trim", "Trim, selected", "Captions, on, Banner", "Captions, listening, 40 percent", "Captions, Pro", "Music, on, Calm", "Music, Pro", "Cover", "Cover, saved", "Frame, square", "B-Roll, 2 items", "B-Roll, Pro". Button trait; hint "Opens the Music tool" (Trim: "Selects the clip to trim." or "Deselects the clip.").

---

## 7. Wireframes

XR, 414 x 896. `▓` saffron fill, `▒` a dark sheet's surface (a step lighter than the page), `░` a notice band on dark, `▤` the filmstrip's thumbnails, `│` the fixed playhead, `[ ]` a control or a block, `( )` a switch or a step button, `‹` the back chevron. Sizes in pt. Only the parts that change between screens are drawn in full.

### 7.1 The page, no pane, Pro (01a: trim, captions and one b-roll applied)

```
+--------------------------------+
| 9:41                    ▮▮▮ ◔  |
| <           Take 4   [⤓Export]|   white pill, 44 hit
|      +------------------+      |
|      |                  |      |   picture ~259 x 460, sharp,
|      |      (face)      |      |   centred; nothing drawn on it
|      |                  |      |   but the video and its captions
|      |                  |      |
|      |  I WORKED THERE  |      |   captions, Banner, as exported
|      |  WITH MY SISTER  |      |
|      +------------------+      |
| 0:18 / 1:10     (▶)       [⤢] |   playback row 36
|               │                |
| [we started][I worked│th…] [ow] |   caption lane: playing block ▓
|          [▣ 1   ]│             |   b-roll lane
| ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |   filmstrip 56, kept clip only
| 1 min 10 sec · 61 MB · 1080p ☆|   summary: 13 camText2, star 44
| Stored only on this iPhone.    |   13 camText2 (PRV-2)
| Saving to Photos keeps a copy. |
|================================|   strip panel, camBg
|  ✂•    ㏄•    ♪     ▣     ⌗    ▤•|   applied: Trim, Captions, B-Roll
| Trim Captions Music Cover Frame B-Roll|
+--------------------------------+
```

The Export pill is the only light surface on the page and the only thing in the top bar besides Back and the title; it reads as "the way out with your video", as in CapCut.

### 7.2 The same take on Free (01b)

```
| <           Take 4   [⤓Export]|
|      +------------------+      |
|      |      (face)      |      |   no captions drawn, no b-roll:
|      |                  |      |   kept, not shown on Free (9.4)
|      +------------------+      |   picture ~290 x 516
| 0:18 / 1:10     (▶)       [⤢] |
| ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |   filmstrip only: no caption,
| 1 min 10 sec · 61 MB · 1080p ☆|   b-roll or music lane on Free
| Stored only on this iPhone...  |
|================================|
|  ✂•   ㏄PRO   ♪PRO   ▣    ⌗  ▤PRO|
| Trim Captions Music Cover Frame B-Roll|
```

The free plan's quality line ("Saves a 720p copy. The take stays in full quality in Sayfie.") moves into the Export sheet, under Quality, where the decision is made (section 9).

### 7.3 A landscape take, no pane (01c)

```
| <           Take 2   [⤓Export]|
|                                |   region 374 x 516:
| +----------------------------+ |   picture 374 x 210,
| |          (desk)            | |   centred vertically
| +----------------------------+ |
|                                |
| 0:00 / 2:05     (▶)       [⤢] |
|               │▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |   nothing applied: at 0:00 the
| 2 min 5 sec · 98 MB · 1080p  ☆|   clip starts under the playhead
```

The unused height stays empty above and below the picture rather than moving the playback row up: the row, the track, the summary and the strip keep the same place on every take with the same lanes, so the thumb learns one layout. Landscape thumbnails are centre crops of the tile's shape (`spec.md`).

### 7.4 Trim on the track, the clip selected (02)

```
| 9:41                    ▮▮▮ ◔  |
| <           Take 4   [⤓Export]|   Back and Export stay: nothing
|      +------------------+      |   is pending
|      |                  |      |   the picture as with no pane
|      |      (face)      |      |   (~259 x 460): no pane opens,
|      |                  |      |   nothing above the hint moves
|      +------------------+      |
| 0:02.4 / 1:12   (▶)       [⤢] |   the original's time while selected
|            [0:02.4]            |   bubble while a handle is held
| [we st][I worked│th…]  [ow]    |   lanes keep their full height
| ░░░░░▐▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▌|   white outline round the kept
|                                |   range, saffron handles, the cut
|                                |   start dimmed (the end is whole)
| Drag the ends of [Start here][End here]|  one row of 44: the hint, 13
| the clip to trim.              |   camText2, two lines at most;
|================================|   two small dark secondaries
|  ✂▓   ㏄•    ♪     ▣     ⌗    ▤•|   strip stays, Trim tile selected
| Trim Captions Music Cover Frame B-Roll|
+--------------------------------+
```

For 5 seconds after a release, in the same row:

```
| Trimmed.  [Undo] [Start here][End here]|  Undo: accent text button, 44
```

**No pane, no ✓, no ✕** (decision 21). The clip is selected by a tap on it or on the Trim tile, and nothing else on the page changes shape: the preview keeps its size, the top bar keeps Back and Export, the strip stays with the Trim tile drawn selected, and only the summary's place changes, to the hint row. That is why the hint is one row: the summary's 64 pt hold the hint at the left (wrapping to two lines at most) with **Start here** and **End here** at the right, each 44 pt tall. At accessibility text sizes the words go above the two buttons and the row grows, the preview giving the height as it does with a pane (13.4).

The track while the clip is selected shows **the whole original take**: the kept range with a 2 pt white outline, a saffron handle on each end (14 pt visible, 44 pt hit), the cut ends under a 65% black scrim (3.5 : 1 against kept frames on a mid-grey picture; the outline marks the edge besides, so the cut never reads by brightness alone). Selecting widens the track to the whole original while the time under the playhead stays put; deselecting narrows it back to the kept clip.

**After a release** the hint's words give way for 5 seconds to "Trimmed." and **Undo**, in the same row, so Start here and End here stay where the thumb expects them; Undo puts back the range from before that release. The kept length is not repeated in the row: the bubble carries the time while a handle moves, and the summary, back the moment the clip is deselected, says "1 min 10 sec". The Trim pane of round 3, its Starts at / Length / Ends at row, its note and its Reset are gone (8.1).

### 7.5 Captions pane, ready, Spotlight (03a)

```
|        +----------+            |
|        |WE STARTED|            |   overlay on the picture,
|        | WITH ONE |            |   Saffron on the spoken word
|        +----------+            |
| 0:03 / 1:10     (▶)       [⤢] |
| [We star│ted with one][That w] |   caption lane, full height
| ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |   (b-roll lane folded thin above
|================================|    it if the take had one)
| Captions on this take    (on)  |   17 SemiBold camText
| They show on the take and go   |   13 camText2
| into what you export.          |
| STYLE                          |   12 Bold caps camText2
| [say hello][say hello][say hel]|   dark tiles, chosen: 2 pt ring
|  ✓Spotlight  Banner    Calm    |
| [ ⚙ Customize               > ]|   row button 50
| [ ≡ Lines           19 lines > ]|  row button 50
|     Said differently in 2 places|  13 camText2 (only when any)
|--------------------------------|
| ✕          Captions          ✓ |
+--------------------------------+
```

Body: switch 64, 8, style header 24, tiles 86, 12, Customize 50, 8, Lines 50 and its line 18: about 320 of 286, so the body scrolls by about one row at the default size. **Customize moves from a link beside STYLE to a row of its own**, like Lines: both now open a state of the pane, and two rows that look alike and behave alike (a chevron, the same transition) teach one pattern. If the ui-designer finds the body must not scroll at the default size, the switch's explanation line is the first thing to cut (the Export sheet says the same).

### 7.6 Captions pane, listening (03c)

```
|        |  (face)  |            |   playable, no overlay yet
| 0:00 / 1:12     (▶)       [⤢] |
| (empty caption lane)           |   reserved, nothing drawn
| ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |
|================================|
| ░ ≋ Listening to your take  40%|
| ░ [▓▓▓▓▓▓▓▓▓---------------]   |   accent on camControl
| ░ On this iPhone. Your voice   |
| ░ never leaves it.             |
| Captions on this take    (on)  |   45%, disabled
| STYLE                          |   45%, disabled
| [Spotlight][ Banner ][ Calm  ] |   45%, disabled
|                                |   Customize and Lines rows hidden
|--------------------------------|   until ready
| ✕          Captions          ✓ |   ✓ enabled: applying now keeps
+--------------------------------+   captions on, lines arrive later
```

The band on dark: a `camControl` band with the small radius, title `camText` SemiBold 15, text `camText2` 13 (6.35 : 1 on `camControl`), link `accent` Bold 13 (5.34 : 1), icon `accent`. Ink, never red. When the lines arrive, the blocks appear in the reserved lane at once (no animation into place).

### 7.7 Captions pane on Free (03d), the short form

```
|        |  (face)  |            |   preview unchanged, nothing drawn
| 0:00 / 1:12     (▶)       [⤢] |
| ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |   filmstrip only, no caption lane
|================================|
| For viewers with the sound off |   Bricolage Bold 22 camText
| Sayfie spells every word from  |   15 camText2
| your script and times it to    |
| your voice.                    |
| [say hello][say hello][say hel]|   the three styles, a teaser,
|  Spotlight   Banner     Calm   |   not buttons
|            Not now             |   text button, accent, 44
|--------------------------------|
| ✕        Captions [PRO]        |   pane bar: ✕ only; the right
+--------------------------------+   slot is empty, nothing to apply
```

Made while Pro, a line under the sentence: "Your captions on this take are kept. They come back with Pro." Slice 12 adds the **Get Pro** primary above Not now.

### 7.8 Captions: the Lines list, a pane state (03b)

```
|        +----------+            |   preview in sight, playing the
|        | WITH MY  |            |   tapped line
|        | SISTER   |            |
|        +----------+            |
| 0:24 / 1:10     (▶)       [⤢] |
| [with my│ sister.][We had one] |   caption lane follows the list
| ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |
|================================|
| ░ You said something different |   differences summary band
| ░ in 2 places          [ Next ]|
| 19 lines          Undo all edits|  13 camText2; link accent, only
|                                |   when there is something to undo
| SENTENCE 3 [Said differently]  |   header; outlined chip
| +----------------------------+ |
| |┃0:24 I worked there with  ✎| |   playing row: saffron bar,
| |┃     my sister.            | |   saffron time, lighter face
| |----------------------------| |
| | You said something         | |   difference card, its own
| | different here             | |   lighter face, no bar
| | "with my little sister"    | |
| | [▓Use what I said▓][▷Hear it]| |
| +----------------------------+ |   (the list scrolls)
|--------------------------------|
| ‹            Lines           ✓ |   ‹ and ✓ both go back to the
+--------------------------------+   pane: nothing is pending here
```

The list, the rows, the playing line, the difference card, "Use what I said" and their copy are the Subtitles design's 4.5 and 7.5 with "captions" for "subtitles", in round 2's dark reading rules (the CTO accepted them): the saffron bar means "playing" and nothing else; **no row carries an "Edited" or a "Timed by you" chip** (decision 18: the marks live in the data only, so a row shows its time and its words and nothing about who set them); "Said differently" an outlined chip with saffron text; the difference card its own lighter surface; "Showing what you said" a mint check with words. What changes as a pane state:

- **No sheet, no detents, no now-playing card.** The preview is always in sight above, so a tapped line plays where he can see it.
- **A tap on a row plays from that line** and the track slides to it; while playing, the list keeps the playing row in view unless he has scrolled it in the last 3 seconds. A tap on the pencil (or on the line's block on the track) opens the line editor.
- **Undo all edits** moves from the sheet's header into the body's first row, at the right of "19 lines", as a saffron text button with a 44 pt target, **shown only when there is something to undo**: with no chips it is the one sign that edits exist, and a button that would do nothing is not shown. Its alert is dark.
- **The bar**: ‹ at the left, "Lines" in the centre, ✓ at the right; both go back to the Captions pane, because every action in the list (Use what I said, Use the script, Undo all edits) is saved as it happens (4). Two controls with one effect is the price of one rule for ✓ on every level; it is safe, because neither can lose anything here.

#### 7.8.1 The line editor, a pane state (03e)

```
|        +----------+            |   paused on the line's start
|        | WITH MY  |            |   (each step moves it)
|        | SISTER   |            |
|        +----------+            |
| 0:24.3 / 1:10   (▶)       [⤢] |   the playhead's time to 0.1 s
| [orked there][⦗with my sist⦘]  |   the line's block ringed white;
| ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |   its edges follow the draft
|================================|
| Words                          |   13 SemiBold camText2, a label
| +----------------------------+ |
| | with my sister.            | |   field 48+, grows to 2 lines
| +----------------------------+ |
| Start                End       |   12 Bold caps camText2
| (-)  0:24.3  (+)  (-) 0:26.1 (+)|  44 pt step buttons, values 17
|                                |   camText tabular
| Starts where the line before   |   13 camText2, only at a limit
| ends.                          |
| [ ▷ Play this line ] [ Delete line ]|  small dark secondary; small
|--------------------------------|   outlined destructive (rec text)
| ‹        Line at 0:24        ✓ |   ✓ "Save line"
+--------------------------------+
```

Body: label 18, field 56, 12, Start and End labels 18, the steppers 44, hint 36, 12, buttons 44: about 240, inside the 280 target, so nothing scrolls at the default size. **Start and End sit side by side** (each `(-)` value `(+)` is 44 + 99 + 44 = 187 pt) so the whole editor is one screen under the track; at accessibility sizes they stack, and the body scrolls.

- **Opening**: the track slides (a cut with Reduce Motion) so the line's start sits under the playhead, the preview paused on that frame, the block ringed. The zoom does not change.
- **The track stays live**: he can scrub and pinch to look around; scrubbing never changes the line, and a tap on another caption block only seeks (5.3). The next step on Start or End brings the playhead back to that edge.
- **The name in the bar is the line's saved start** ("Line at 0:24"); it does not change while he steps, so the bar always says which line this is.

With the keyboard up (the words field focused), as Cover's text (4):

```
|        | with my  |            |   preview shrinks to what is
|        | sister▌  |            |   left, the words live on it
| 0:24.3 / 1:10   (▶)       [⤢] |
| [orked there][⦗with my sist⦘]  |   the track stays above
| ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |
|--------------------------------|
| [ with my sister.▌      ] Done |   field on the keyboard; Done
|--------------------------------|   only closes the keyboard
|  q  w  e  r  t  y  u  i  o  p  |   dark keyboard
```

### 7.9 Music pane (04)

```
|        |  (face)  |            |   plays with the song mixed in
| 0:24 / 1:10     (▶)       [⤢] |
| ♪ Calm ▔▔▔▔▔▔▔▔▔│▔▔▔▔▔▔▔▔▔▔▔▔▔▔ |   music lane, full height (empty
| ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |   while None is chosen)
|================================|
| (⊘) None                       |   a row: disc, name, detail;
|     Just your voice            |   None first, its disc inert
| (▶) Calm                    ✓  |   chosen: name Bold, accent ✓
|     Soft and slow              |
| (▶) Upbeat                     |   the disc plays the song alone
|     Bright and light           |   (drawn small, 44 to the touch);
| (▶) Focus                      |   the row chooses it
|     Steady, stays in the ba... |   the list scrolls; the half row
|--------------------------------|   at the edge says so
| Music volume           Default |   pinned under the list
| Quieter o-----|-----•----- Louder|  13 steps, default tick
| The default sits just under    |   13 camText2
| your voice.            [ Reset ]|
|--------------------------------|
| ✕            Music           ✓ |
+--------------------------------+
```

A tap on a row chooses the song and **plays the take from the playhead with that song under the voice**: the real mix. The disc at the row's left plays **a sample of the song alone** and does not choose it; one sound plays at a time (8.3). None: the volume is disabled with "Choose a song first", and the lane stays reserved and empty. The songs drawn are examples; the list is built for many more (decision 25).

### 7.10 Cover pane (05)

```
|   +--------+                   |   the still cover in its shape, a
|   |[Our   ]|                   |   crop of the frame under the
|   |[Coffee]|                   |   playhead. Touch starts in the
|   |[Story ]|                   |   text's box: the text moves.
|   +--------+                   |   Anywhere else: the picture.
| 0:05 / 1:10     (▶)       [⤢] |   play disabled: Cover is a still
| ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤◆▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |   the mark rides the playhead
|================================|
| [  9:16 Tall  ][  16:9 Wide  ] |   dark segmented, 44
| Scroll the track to pick the   |   13 camText2
| moment.                        |
| Crop       (-) 120% (+) [Reset]|   compact stepper, 44 to the
| Drag and pinch the picture to  |   touch; Reset disabled at 100%
| crop it.                       |   centred
| TEXT                           |
| +----------------------------+ |
| | Our Coffee Story           | |   text field, dark
| +----------------------------+ |
| [Band][Outline][Soft][Serif][Block]|  first free; four PRO on Free
| Size                    Medium |   the value as a word
| Smaller o------•------ Larger  |   the same value the pinch sets
| Color  ● ● ● ●                 |   (body scrolls a little)
|--------------------------------|
| ✕            Cover           ✓ |
+--------------------------------+
```

**The crop** (round 5, decision 24): the preview is the cover in its shape, and the picture zooms and moves inside it with Frame's gestures; the Crop row gives the same zoom without a pinch (8.4). **The frame well goes**: inside Cover, the frame under the playhead is the cover's frame. He scrubs the track to pick the moment, the cover mark sits under the playhead, and the preview shows the still cover with its text on that frame. This is the same move Trim and B-Roll made (one filmstrip, not a second one in the pane), and it saves about 80 pt of body. The play button is disabled inside Cover, because the preview is a still. With the keyboard up, as in 7.8.1: the field rides on the keyboard with Done.

On Free the four PRO styles show the tag; a tap opens the dark Pro sheet with each style on the picked frame (the prototype's "Four more styles with Pro"), and the selection stays on Band. ✓ saves the cover image with the take; the Export sheet offers it (section 9).

### 7.11 Frame pane (06), the video moved and black showing

```
| +----------------------------+ |   output frame 1:1 (304 x 304
| |#####+--------------+#######| |   with a pane), a sharp 1 pt
| |#####|   (face)     |#######| |   outline while the pane is
| |#####+--------------+#######| |   open; black where the video
| +----------------------------+ |   does not cover (drag, pinch)
| 0:18 / 1:10     (▶)       [⤢] |
| ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |   filmstrip only (other lanes thin)
|================================|
| +------++------++------++------+
| | ▯    || □    || ▭    || ▢    | |  four presets, icon + label
| | 9:16 || 1:1  || 16:9 ||Original|
| +------++------++------++------+
| Zoom                     120%  |
| Fit o-----•----|-------- 300%  |   tick where the video fills
| Drag and pinch the video on    |   13 camText2
| the preview. Black fills what  |
| the video doesn't cover.       |
|                       [ Reset ]|
|--------------------------------|
| ✕            Frame           ✓ |
+--------------------------------+
```

### 7.12 B-Roll pane (07), two items, on the track

```
|        | (shop photo)|         |   b-roll 1 over the take
| 0:13 / 1:10     (▶)       [⤢] |
|      ▐[▣ 1 │      ]▌    [▶ 2]  |   b-roll lane, full height:
| ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |   block 1 selected (white ring,
|================================|   saffron handles); drag to move
| [⊞ Add from Photos]            |   dark secondary; adds at the
| +----------------------------+ |   playhead
| | ▣  B-roll 1            🗑  | |   row 56: thumb, times, trash
| |    0:12 to 0:17 · 5 sec    | |   (selected: open)
| |    Starts  (-) 0:12.0 (+)  | |
| |    Length  (-)  5.0 s  (+) | |
| +----------------------------+ |
| | ▶  B-roll 2  video     🗑  | |
| |    0:41 to 0:47 · 6 sec    | |
| +----------------------------+ |
| Drag a block on the track to   |   13 camText2, the gesture line
| move it, or its ends to resize |   (and, for a Placed item, the
| it.                            |   preview line, 8.6)
| B-roll videos play without     |   (body scrolls)
| their sound.                   |
|--------------------------------|
| ✕            B-Roll          ✓ |
+--------------------------------+
```

**The pane's own filmstrip well is gone**: the blocks are moved and resized on the track. Only the **selected** block can be dragged (a tap selects it, a tap on another selects that one, a tap on the empty lane deselects), so a scrub that starts on a block never moves it by accident. Empty: at the top of the body, "Show a photo or video over your take for a few seconds. Your voice keeps playing." and **Add from Photos** as the primary, full width; the b-roll lane is reserved and empty. The system photo picker keeps the system's own look (3.4, R13).

### 7.13 The Export sheet (08)

```
|  (the page, dimmed)            |
|▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒|   dark fitted sheet, camBg
|▒Cancel        Export          ▒|   iOS's top bar: title, Cancel
|▒+----------------------------+▒|   rows on a camControl group,
|▒| Quality              1080p |▒|   small radius, hairlines
|▒| Saves and shares in 1080p. |▒|   13 camText2
|▒|----------------------------|▒|
|▒| Captions              (on) |▒|   only when captions are on
|▒| Banner, in the video       |▒|
|▒|----------------------------|▒|
|▒| Music                      |▒|   only when the take has a song
|▒| Calm, under your voice     |▒|
|▒|----------------------------|▒|
|▒| Cover image           (on) |▒|   only when a cover is saved
|▒| Also saved to Photos as a  |▒|
|▒| picture.                   |▒|
|▒+----------------------------+▒|
|▒[▓   ⤓ Save to Photos      ▓]▒|   the saffron primary
|▒[    ⤒ Share                ]▒|   the dark secondary
+--------------------------------+
then, in the same sheet: "Adding captions to the 1080p copy…"
with a saffron progress bar and Cancel; then the "Saved to Photos
in 1080p." question. Share: "Preparing the 1080p copy…", then
the system share sheet.
```

On Free the Quality row reads "720p" with "Saves a 720p copy. The take stays in full quality in Sayfie." and "Pro saves in 1080p.", and the Captions and Music rows carry the PRO tag with "Kept on this take. Pro puts them in the video." A plain take shows only the Quality row and the two buttons. The Photos primer, when Save to Photos is the first ever, is dark here too (3.4).

### 7.14 The alternative placement for the board (Gilfoyle's lean): the export row kept above every pane

Withdrawn twice: round 1 chose the row only with no pane open, and decision 14 replaced the row with the Export pill. Not drawn.

### 7.15 Captions: Customize, a pane state

```
|        +----------+            |   the caption moves as Position
|        |WE STARTED|            |   is dragged (jumps to the
|        +----------+            |   nearest line if none is shown)
| 0:03 / 1:10     (▶)       [⤢] |
| [We star│ted with one][That w] |
| ▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤│▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤ |
|================================|
| Text   Layout   Color          |   tabs packed left, 44 tall,
|        ━━━━━━                  |   room at the right; the active
|────────────────────────────────|   one camText over a thick line
| Words on screen       5 words  |
| 1 word o-------•------- 2 lines|
| Size                    Medium |   a slider now (decision 20)
| Smaller o-----•-------- Larger |
| Position                  80%  |
| Higher o----------•------ Lower|
|--------------------------------|
| ‹          Customize         ✓ |   ✓ "Done": keeps the look in
+--------------------------------+   the pane's draft
```

The Subtitles design's Customize (Text, Layout, Color, with its controls and words) moved from a sheet into the pane. ✓ keeps this visit's look changes in the Captions pane's draft (they reach the take with the pane's ✓); ‹ drops them, with "Look changes dropped." and Undo (4). Two changes in round 4:

- **The tabs are CapCut's** (decision 19), not a segmented control: the names as small text packed to the left with about 24 pt between them, a hairline (`camLine`) under the whole row, and under the active tab a thick line (the ui-designer picks `camText` or `accent`) with its name in `camText`, the others in `camText2` (11.17 : 1). Each tab's target is 44 pt tall and at least 44 wide. The free space at the right is where later tabs go; when the names no longer fit (larger text, more tabs) the row scrolls sideways, the last one cut at the edge, as the strip does. A tab switches the body at once, with no slide, so it never reads as a pane state, and a sideways swipe on the body does not switch tabs (the body is full of sliders). Customize opens on the tab last used on this page, Text the first time. VoiceOver: each tab is a button with the Selected trait inside a tab bar, "Layout, selected, tab, 2 of 3". **A value stays a choice control**: Cover's 9:16 / 16:9 and Frame's presets are what he picks, not where he goes, so they keep their segmented and tile look.
- **Size is a slider** (decision 20), the same control in Customize and in Cover: "Size" with its value as a word at the right, as Position and Words on screen show theirs, and the slider from **Smaller** to **Larger** (direction words at the ends, like Quieter and Louder on Music). It is continuous, with a tick and a light haptic at the default, and the value word names the band the size is in: Extra small, Small, **Medium** (the default), Large, Extra large. Continuous, because Cover's pinch on the text sets the same value and must be able to land anywhere; a word, because a second-language reader judges "Large" faster than "130%". The range is the ui-designer's (`spec.md`): the largest caption still fits two lines across the frame, the smallest stays readable on a phone. VoiceOver: adjustable, "Size, Medium"; a swipe moves one tenth of the range. Thickness stays a three-option control (not part of decision 20).

---

## 8. The panes, one by one

### 8.1 Trim on the track

- **No pane** (decision 21). Trim is done on the track itself with the clip selected (7.4). A tap on the clip (the filmstrip, not a block or the cover mark) or on the Trim tile selects it; a tap outside the clip, the Trim tile again, another tile, a block, Back or Export deselects it (5.3). **The clip cannot be selected while a pane is open.**
- **Selected**: the track widens to the whole original about the playhead, the kept range outlined white with a saffron handle on each end, the cut ends dimmed; the playback row reads the original's time; the hint row ("Drag the ends of the clip to trim.", Start here, End here) takes the summary's place; the strip stays with the Trim tile drawn selected. Playback stays inside the kept range. The selection is not saved: leaving the page, a pane opening or the app being killed simply ends it.
- **Dragging an end** (5.3 for which touch wins): the bubble shows its time in the original's, to 0.1 s, and the preview shows that frame; the cut part dims as it grows; the track scrolls under a handle held near the screen's edge. A light haptic when the handle reaches the take's own start or end and when it reaches the minimum.
- **Release applies at once**: the range is written to the take (non-destructive: the original file stays whole, only the kept range is stored, as built); the track settles so the handle's time sits under the playhead (a cut with Reduce Motion), so "play from here" starts at the new edge; "Trimmed." with **Undo** shows for 5 seconds in the hint's place. Undo puts back the range from before that release and keeps the clip selected. Each release is its own change and a new one replaces the line, so Undo always takes back the last change only; earlier ones are undone the way they were made, by dragging.
- **Start here and End here** move the start or the end to the playhead and are applied the same way (written at once, the same Undo line). They are the precise, accessible alternative to a 14 pt handle on a 30-minute take: scrub to the cough's end, tap Start here. Each is disabled when it would leave less than the minimum kept length, and the hint's place then reads "The take needs at least half a second." (`TrimHandles.minimumLength`, 0.5 s as built), as it does for 3 seconds when a held handle stops there.
- **No stats, no Reset.** The pane's Starts at / Length / Ends at row goes with the pane: the bubble carries the time while a handle moves, and the summary carries the kept length once the clip is deselected. The whole take comes back by dragging each handle out to the take's own end, where it stops with a haptic (pinch out first on a long take), or with VoiceOver's "Back to the take's start" and "Back to the take's end" (5.5). Open question 1.
- **Times**: in the original's while the clip is selected, the one state on the page that uses them (R7); the kept video's everywhere else.
- **A write that fails**: the handle goes back to the saved edge and the dark alert "Couldn't apply Trim" says the take is as it was (12.5); the clip stays selected.
- **What follows the trim**: captions outside the kept range are not shown or exported, a line crossing an edge is clipped (Subtitles 6); b-roll the same; music is fitted to the kept length and faded; the cover is any frame of the whole take (Cover's track shows the kept clip, so a cover in a cut end is kept but can only be changed to a kept frame). While the clip is selected, caption and b-roll blocks in a cut end are drawn at 45% over the dimmed part, so he sees what a trim hides before he lets go, and nothing is deleted (11).

### 8.2 Captions

| Piece | Where it went | Change |
|---|---|---|
| Subtitles row on the take page | The Captions tile on the strip | State in the tile's mark and VoiceOver |
| The pushed page and its Save | The pane, ✓ and ✕ | The first-visit dialog goes: on a first open the switch shows on; ✓ adds captions, ✕ leaves them off |
| Card capped at 38% plus a scrub row | The preview at about 34%, the playback row and the track | The track's caption lane shows the lines and scrubs |
| Status bands | Top of the pane body (and of the Lines list), on `camControl` | Same words with "captions"; Better timing ready rewritten (8.2.2) |
| Switch, style strip | The pane | Dark |
| Customize sheet | **The Customize state** (7.15) | Its controls unchanged |
| Lines list, difference cards, "Use what I said" | **The Lines state** (7.8) | No sheet, no detents, no now-playing card; Undo all edits in the body |
| The line editor | **The line editor state** (7.8.1) | Start and End side by side, **Play this line**, the track in sight; a hand-timed line marked in the data only (decision 18) |
| Export first step | The Export sheet's Captions row | "Captions" |

Rules that change with the pane:

1. **The listen starts the first time the pane opens on Pro** (after the primer if speech was never asked), and the heard words are kept on disk the moment the listen ends, whatever the user does with ✓ or ✕, so nobody waits twice.
2. **✓ while listening** writes "on" with the look; the lines arrive later and show on the preview and the track by themselves. The tile shows the listening ring. An export started before they arrive waits for them (section 9).
3. **✕ while listening** leaves captions as they were (off on a first visit); the listen carries on and the words are kept. Opening the pane again shows the band at its current percent, or the ready controls.
4. **Leaving the page while listening** is allowed (no pane open); the listen carries on and the tile keeps its ring.
5. **Line edits are saved as they happen** (the editor's ✓, Delete line, Use what I said, Use the script, Undo all edits) into the take's captions file, and the pane's ✕ does not undo them. The Undo line after the pane's ✕ says so when this visit saved any: "Captions changes dropped. Your line fixes are kept."
6. **Ready with the switch off**: "Captions are off for this take. Your lines are kept." and the style strip, Customize and Lines hide; the caption lane is drawn empty while the pane is open.

#### 8.2.1 The four states and how to move between them

| State | Bar | Body | Reached from | ✓ | ‹ or ✕ |
|---|---|---|---|---|---|
| **Captions** (the pane) | ✕ "Captions" ✓ | Bands, switch, style, Customize row, Lines row | The tile; ‹ from the others | Applies the switch, style and look to the take; closes the pane | ✕: drops them; line edits stay |
| **Customize** | ‹ "Customize" ✓ | Text, Layout, Color | The Customize row | Keeps the look in the pane's draft; back to Captions | Drops this visit's look changes (Undo line); back to Captions |
| **Lines** | ‹ "Lines" ✓ | Bands, the list | The Lines row | Back to Captions | Back to Captions (the same: nothing is pending) |
| **Line editor** | ‹ "Line at 0:24" ✓ | Words, Start, End, Play this line, Delete line | A pencil in Lines; a caption block on the track (from the page, the pane or Lines) | Saves the line to the take; back to where it came from | Drops the line's unsaved changes (Undo line); back to where it came from |

- **"Where it came from"**: from Lines, back to Lines with that row in view; from the Captions pane, back to the pane; from the page (a caption block tapped with no pane open), back to the **Captions pane**, which opened around the editor. One rule: back never closes the pane; only ✓ or ✕ in the pane's own bar does.
- **What happens to the editor's draft on ‹ without ✓**: it is dropped, the line stays as it was saved, and "Line changes dropped." with Undo appears for 5 seconds. Undo reopens the editor on that line with the draft exactly as it was. I chose dropping with Undo over keeping the draft silently, because a kept-but-unsaved draft would show on the preview and the track while the take holds something else, which breaks "the preview is the truth"; and over saving on ‹ (the iOS Settings habit), because the founder's bar has a ✓ for saving, and ‹ must not do the same thing as ✓ there.
- **Several lines in a row**: ✓ in the editor returns to Lines (or the pane); a tap on the next line's pencil or block opens it. Two taps per line, and every line is saved the moment he leaves it.

#### 8.2.2 Timing a line by hand: the rules

| Rule | What happens |
|---|---|
| **One step** | A tap on Start (-) or (+) moves the start 0.1 s; End the same. Each step pauses the preview on the new edge (Start: the line's first frame; End: its last), and the track moves with it so the edge stays under the playhead. The block's edges on the track follow the draft live |
| **Hold to repeat** | Holding repeats after 0.45 s, every 0.11 s, then every 0.045 s after eight steps (the prototype's feel). One tap is always one step |
| **Neighbours** | **Lines never overlap and never push.** Start stops at the end of the line before; End stops at the start of the line after. At that point the step button disables (its glyph `camText3`), one light haptic plays, a held repeat stops, and the hint says why: "Starts where the line before ends." / "Ends where the next line starts." **The neighbouring line is never changed**: to make room he edits the neighbour first. Pushing would move a line he did not touch, the same reason b-roll blocks stop and do not push (8.6) |
| **Minimum length** | A line lasts at least 0.3 s, so **Start can never pass End**: Start (+) stops at End minus 0.3 and End (-) at Start plus 0.3, with "A line shows for at least 0.3 seconds." |
| **The first line** | Start stops at 0:00.0 of the kept video: "Starts at the beginning of the take." |
| **The last line** | End stops at the kept video's end: "Ends at the end of the take." |
| **A line crossing the trim** | Its times show in the kept video's time; the edge inside the cut shows as the kept edge (0:00.0 or the kept length) with "Part of this line is cut by the trim." Stepping works inside the kept range; widening the trim later brings the rest back |
| **A line wholly in a cut end** | Listed at the end of Lines under "Outside the trim"; its editor shows the words only (Start and End hidden) with "This line is outside the trim, so it isn't in the video." |
| **Words deleted entirely** | ✓ disables and the hint reads "To remove this line, tap Delete line." ‹ drops the change, so the line comes back as it was |
| **Delete line** | Removes the line at once and returns to where the editor came from, with "Line deleted." and Undo for 5 seconds. No confirmation. Its time becomes a gap; the neighbours do not grow into it |
| **Play this line** | Plays from 2 s before the line's start to 2 s after its end (clamped to the kept video), using the draft's times and words, then pauses at the end of that stretch. While it plays the button reads **Stop**. A step while playing stops playback and shows the new edge |
| **Times on screen** | "0:24.3" (minutes, seconds, tenths), the format of the playback row and the bubble, so the number on the button and the number over the track always match |
| **Saved, then marked, out of sight** | ✓ saves words and times. A line whose times were changed by hand is marked **timed by hand**, a line whose words were changed **edited**, and a line can carry both, **in the data only** (decision 18): no chip in Lines, no clock on its block, nothing on screen. The marks still do their work: a later listen keeps hand-timed times and edited words, and Undo all edits clears both |
| **A later listen** | Listening again (after "Heard in part", after speech is allowed, after "Listen now") **never retimes a line timed by you on its own**. The aligner treats those lines as fixed anchors and fits every other line into the time between them, so nothing overlaps. If any line was timed by hand, the **Better timing ready** band appears in the pane and in Lines and **still asks before touching them**. With no chips, nothing else on screen says which lines are his, so the band says it in words: "Better timing is ready. Your other lines already use it. You changed the timing of 3 lines. Use it for them too?" (for one line: "...You changed the timing of the line at 0:24. Use it for that line too?"), with **Use it** (retimes them too and clears their marks) and **Keep my edits** (closes the band; the safe choice). Until he chooses, the hand-timed lines keep his times. Without any hand-timed line there is no band: the new timing is simply used |
| **Words and a later listen** | A line whose words he edited keeps them; "what I said" is worked out again only for lines whose words he did not touch |
| **Undo all edits** | After its alert, every line goes back to the script timed by the voice: words, times, deleted lines, "Use what I said" choices, and every hand-timed and edited mark in the data. Shown only when there is something to undo (7.8) |

States of the pane (all four states):

| State | Body | ✓ |
|---|---|---|
| Free | Short pane (7.7) | Hidden |
| Free, made while Pro | Short pane with the "kept" line | Hidden |
| Primer up | Pane behind the dark primer sheet | |
| Waiting behind another take | Band "Waiting for Take 3 to finish listening…"; controls at 45% | Enabled |
| Listening | Band with percent and "About 2 min left" past 20 s; controls at 45% | Enabled |
| Matching | Band "Matching your words to the script…" | Enabled |
| Ready | Switch, style strip, Customize row, Lines row | Enabled |
| Ready, heard in part / estimated (four reasons) / couldn't match | The matching band above the ready controls; the body scrolls | Enabled |
| Better timing ready | Band with Use it / Keep my edits, in the pane and in Lines | Enabled |
| Failed | Failed band with Try again; controls hidden | Enabled only if captions were already on (it keeps them) |
| No speech | No-speech band; controls hidden | Hidden |
| Permission refused | Estimated band with Open Settings | Enabled |
| Customize | 7.15 | "Done" |
| Lines, with lines / with differences / with "Outside the trim" | 7.8 | "Done" |
| Line editor: unchanged / changed / at a limit / words empty / playing / outside the trim | 7.8.1, 8.2.2 | "Save line"; disabled while the words are empty |
| Line save failed | Alert "Couldn't save this line", the editor stays with its draft | |

### 8.3 Music

- **A list drawn for N songs** (decision 25). The list grows with app updates; **Calm** ("Soft and slow"), **Upbeat** ("Bright and light") and **Focus** ("Steady, stays in the back"), the prototype's names and details, are examples, not the set. **A list, not a grid**: each song needs a name, a one-line detail that says how it sounds, a sample control and a chosen mark, and a row keeps all four at any text size, where a grid of tiles cuts the detail first; a list also reads in one direction, which is easier for a second-language reader scanning many names, and it is the form CapCut and iOS's own sound pickers use.
- **Order**: **None** ("Just your voice") is always first, then the songs in the catalogue's order, new songs added at the end (not sorted by name, so a song does not move between versions). The chosen song stays in its place and is never moved to the top; opening the pane scrolls the list so the chosen row is in view.
- **A row**: the sample disc at the left (drawn small, 44 pt to the touch, 13.3), the name (SemiBold) with the detail under it (`camText2`), and on the chosen row a ✓ in `accent` at the right and the name in Bold. None's disc is a still "no music" glyph and inert: there is nothing to sample.
- **Choosing**: a tap anywhere on the row except the disc chooses the song and **plays the take from the playhead with the song mixed in** (looped and faded to the kept length, as at export), so he hears it under his own voice. Tapping the chosen row again pauses or plays. The music lane appears in its reserved place on the track.
- **The sample**: the disc plays **the song alone**, from its start, for up to 15 seconds at a fixed level (not the take's music volume); its glyph turns to pause with a ring that fills as it plays, and a second tap stops it. A sample never chooses the song, so browsing a long list leaves the draft as it was.
- **One sound at a time.** Starting a sample stops any other sample and pauses the take. Playing the take (the play button, or choosing a row) stops the sample. Scrubbing the track stops it. Leaving the pane (✓ or ✕), a call or a trip to the background stops everything. Only one disc ever shows pause, so he never has to find what is playing.
- **The volume is pinned under the list**: the list scrolls, the Music volume block does not, so the level is one reach away whatever the list's length. **Music volume**: 13 steps from 18 dB quieter to 18 dB louder than the default, the default (15 dB under the voice) marked by a tick; the value in words ("Default", "Quieter than default", "Louder than default"); Reset to default. The volume shapes the mix, never the sample.
- **A long list** simply scrolls; about four rows show on the XR, and the half row at the bottom edge is the cue. A mood filter above the list is the first thing to add once the songs pass about 20; not drawn now.
- **A song removed in a later version** (the fallback). The take keeps the song's id **and its name** in its data. Where this build has no such song: the take plays and exports with no music, as None; the track draws no music lane; the Music tile has no applied mark and reads "Music, song no longer available" to VoiceOver; the Export sheet's Music row says "Calm is no longer in Sayfie. Saves without music."; opening Music chooses None and puts a band at the top of the body, "Calm is no longer in Sayfie. Choose another song, or keep None.", with the volume kept for the next song. The old id stays in the data until a ✓ writes a new choice, so a version that brings the song back plays it again. Removing a song should be rare (a licence that ends) and is a product decision, not a catalogue tidy-up.
- The take's own sound is never changed; the note says so.
- Free: the short pane, "A soft song under your voice", with **a few songs playable as samples alone** (the same discs and the same one-sound rule), nothing added to the take. Made while Pro: "Your music on this take is kept. It comes back with Pro."
- States: no song (volume disabled, the lane empty), a song chosen, the take playing with it, a sample playing, the list scrolled, a song no longer in the app (the band), a song file missing from this build for any other reason (the same fallback), Free.

### 8.4 Cover

- **Aspect**: 9:16 and 16:9 (REV-8), a dark two-option control. The preview shows the cover in the chosen shape, filled by the frame. Round 1's crop window over the frame goes: it is now the crop below, one model for both shapes.
- **The crop** (decision 24). The cover is a crop of the chosen frame. On the preview, **drag moves the picture and pinch zooms it** inside the shape, Frame's gestures, with one difference: **a cover never shows black**. The zoom runs from 100%, where the picture just fills the shape, to 300%, and the picture's edges stop at the shape's edges, with a light haptic when an edge or 100% is reached. Why no black: a cover is seen as a still among other stills (Photos, a feed), where a black bar reads as broken, and Frame already owns black on purpose for the video. On a 9:16 cover of a portrait take at 100% nothing can move, which is right: there is nothing outside to bring in.
- **Which touch moves what.** The text and the picture share the preview. A drag or a pinch that **starts inside the text's box** (its selection box plus a margin, at least 44 x 44) moves or scales the text; one that starts anywhere else moves or zooms the picture. The box is shown the whole time the pane is open, so the line between the two is visible. With no text there is no box, and the whole preview crops.
- **Scrubbing to another moment keeps the crop**: the same zoom and position apply to the new frame, because he frames first and then hunts for the moment his face is right. The text stays too.
- **Changing the shape after a crop keeps the crop, translated, not reset.** The point at the crop's centre stays at the centre; the zoom stays unless the new shape needs more to fill, then it grows to the new 100%; the position is clamped to the edges. Switching back during the same visit returns the earlier shape's crop exactly (each shape keeps its own crop in the draft), and ✓ saves the shape shown. The reason: he switches shape to compare, a reset would punish comparing, and what he centred (his face, the product) is what he wants to keep. Reset is one tap if he wants to start over. The text keeps its place in proportion to the shape and is pulled inside if it would fall off.
- **The Crop row**: "Crop", a compact zoom stepper ((-) 120% (+), steps of 10%, the same value the pinch sets, 100% to 300%) and **Reset** (back to 100%, centred; disabled there; it resets the crop only, never the text). Under it the one line: "Drag and pinch the picture to crop it." The row sits above Text, so the picture's controls come before the words' (the body scrolls a little more on the XR; `spec.md` sets the geometry at the new scale).
- **Without a gesture.** The stepper is the pinch's alternative. **A tap on the picture centres the crop on the point tapped** (clamped to the edges): the one-finger alternative to dragging (WCAG 2.5.7) and the quick way to say "my face in the middle". A tap inside the text's box does what it did (Double-tap to edit for VoiceOver; the Size slider stays the text pinch's alternative). **VoiceOver**: the picture is one element, "Cover picture, crop 120 percent", with the custom actions Move left, Move right, Move up, Move down (a tenth of the shape each), Zoom in, Zoom out and Reset crop; a clamped move announces "At the left edge" (or right, top, bottom). The text, a separate element read before it, gets the same four Move actions. **Reduce Motion**: drag and pinch follow the finger and are unchanged; what animates on its own (the tap's glide to centre, Reset's return, the re-fit after a shape change, each 0.2 s) becomes a cut.
- **Pick the moment: the track.** The frame under the playhead is the cover's frame; the cover mark rides the playhead while the pane is open, and the preview shows the still cover on that frame as he scrubs. The pane's frame well of round 2 goes (7.10). Opening Cover on a take with a saved cover scrolls the track to the cover's frame first.
- **Text**: a text field ("Your title" as the placeholder); five styles (Band, Outline, Soft, Serif, Block), the first free; **Size as a slider** (decision 20, the control of 7.15: Smaller to Larger, the value as a word), which follows the pinch and is its accessible alternative; four colors. Drag on the preview moves the text; pinch scales it.
- With the keyboard up (dark), the pane bar goes under the keyboard and the text field rides on top of it with **Done**, which only closes the keyboard (4, 7.10); the preview shrinks to the space left and shows the text live. ✓ is reached once the keyboard is down.
- ✓ writes the cover image (rendered once) and its settings with the take; Storage counts it. ✕ keeps the previous cover or none, and the track returns to where it was.
- Free: the frame, aspects, text, size and colour work; four styles carry PRO and open the dark Pro sheet showing them on the picked frame.
- States: no cover yet (the frame at the playhead at 100%, centred, Band, empty text shows the placeholder only in the field, not on the cover), cropped (Reset enabled), at a crop edge or at 300% (the stepper's button disabled with the haptic), a cover saved (the pane opens on it and on its crop), rendering failed (alert, the pane stays), Free.

### 8.5 Frame

- **Presets**: 9:16, 1:1, 16:9, **Original** (the take's own shape). "Original" rather than the brief's "Fit", because "Fit" is also what the zoom does at its lower end.
- **The canvas is the preview**: drag moves the video, pinch zooms, inside the chosen frame; black where the video does not cover. While the pane is open the frame's edge is outlined, **sharp, 1 pt** (`camText3`, a graphic), because black against the page is invisible. After it is applied the outline stays (the CTO accepted round 2's rule).
- **Zoom** slider from Fit (the whole video visible) to 300%, with a tick where the video just fills the frame; a light haptic at that tick and at the centred position while dragging.
- **Reset** returns to Original, centred, Fit.
- Captions and b-roll are laid out on the output frame, not on the take (layer order take, frame, b-roll, captions, decided once in a record).
- The track shows the filmstrip only (the other lanes thin); it is used to find a frame to judge the placement on.
- States: Original, a preset with the default placement, moved or zoomed, Reset disabled at Original.

### 8.6 B-Roll

- **Add from Photos** opens the **system photo picker** (photos and videos). The system picker runs outside the app and needs **no Photos permission**, so there is no primer and no "no access" state for picking; the picked file is copied into the take's folder. The picker keeps the system's look (3.4, R13). If engineering ever needs full library access for an inline grid, that is a privacy decision to raise, not to take silently.
- **Placement of a new item**: **at the playhead**, 4 seconds for a photo, the clip's length for a video, **shortened to the free stretch** if the next item or the end of the kept range comes sooner (and the row says "Shortened to fit"). If the playhead is inside an item or the free stretch there is under 1 second, it goes into the nearest free stretch of at least 1 second after the playhead, else before. If no free stretch of 1 second exists, **Add from Photos is disabled** with "There's no free stretch of 1 second left. Shorten or remove a b-roll first." The new item is selected, and the track keeps the playhead where it was. With the fixed centre playhead, "scrub to the moment, then add" is the whole gesture.
- **Moving and resizing on the track** (7.12): a tap selects a block (white ring, saffron handles, its row opens in the body); the selected block is dragged to move and its handles resize it; the track auto-scrolls near the edges. **Blocks never overlap and never push**: a block stops at its neighbour, with a light haptic and "B-roll can't overlap." for 3 seconds. Unselected blocks only scrub.
- **Gestures, in one paragraph** (decision 23; the full design stays with the B-Roll slice). **On the track** the selected block is dragged in time and its two ends drag its start and its end, as above: it stops at a neighbour, at the kept range's ends, at 1 second, and a video at its own length; nothing overlaps and nothing pushes. **On the preview**, a **Placed** item (decision 22) moves and resizes with Frame's gestures while it is selected (selecting a row or a block scrolls the track so the playhead is inside it): drag moves it, pinch scales it keeping its shape, and **its edges never leave the output frame** (it stops at the edge with a light haptic, and a pinch stops at the frame's own size); it is never smaller than a quarter of the frame's shorter side, so it stays a target. When an edge comes within 8 pt of the black area Frame leaves, it **snaps** to fill that area exactly, with a light haptic; the snap is the quick way back to the split the founder asked for, and a drag past it lets go. In the B-Roll pane a touch on the preview acts on the b-roll, never on the take underneath (the take moves only in Frame). A **Full** item does not move on the preview. The pane says it in one line, "Drag a block on the track to move it, or its ends to resize it.", plus "Drag and pinch it on the preview to place it." while a Placed item is selected. The alternatives: Starts and Length for time; for the place, VoiceOver's Move and Zoom actions plus "Fill the empty area", with a visible one drawn in the B-Roll slice (17).
- **Limits**: at least 1 second; a photo up to the kept length; a video up to its own length, played from its start, without its sound (the voice stays).
- **Each item's row**: a 40 pt thumbnail, "B-roll 1", "0:12 to 0:17 · 5 sec", "Photo" or "Video", a trash button (44 pt, `camText2`). Tapping the row selects the item (the track scrolls to it) and opens two hold-to-step rows: **Starts** in steps of 0.1 s and **Length** in steps of 0.5 s, with the same limits as the drag. Swipe to delete works too. Deleting needs no confirmation: ✕ on the pane brings it back.
- **Display on the preview, and the Placed layout** (decision 22). Each item has a layout. **Full**, the default, fills the output frame (cropped to fill, centred) for its stretch, as drawn here. **Placed** fills the black area Frame leaves (a split of the take and the picture, as the founder asked), then moves and pinches on the preview with Frame's gestures; the rect per item is in the data model from the start, and the layer order stays take, frame, b-roll, captions. Where the choice sits in the pane, what Placed does when Frame leaves no black, and how a placed item reads on the track belong to the B-Roll slice's design phase; nothing of it is drawn now.
- Free: the short pane, "Show what you're talking about", with a static picture of a block over a filmstrip; nothing is picked. Made while Pro: "Your b-roll on this take is kept. It comes back with Pro."
- States: empty (the lane reserved), items, one item selected, picking (the picker up), copying ("Adding… 40%" in the new row and a hatched block on the lane; ✓ disabled until it finishes), iCloud download ("Downloading from iCloud… 40%"), copy failed ("Couldn't add this video. Try another one."), no free space ("There isn't enough free space on this iPhone to add this video."), no free stretch (Add disabled), Free.

### 8.7 A Pro tool on Free: the short pane (answers question 2)

Same chrome as every pane (the preview shrinks, the playback row and the track stay, the pane bar at the bottom), dark like everything on the page. The pane bar has **✕ only** at its left, the tool's name with the PRO tag in its centre, and **nothing at its right**: no greyed ✓, which would read as "you can't apply yet" when there is nothing to apply. The body, from the top: the benefit as the title; one sentence; a teaser that is honest and inert (Captions: the three style swatches; Music: a few songs playable alone; B-Roll: a still drawing); **Not now** (a text button, same as ✕, kept because a word is clearer than a glyph for a second-language reader). It opens only on a tap (9.3), never by itself. The short pane is a pane, not a sheet; the real **Pro sheets** are Cover's Pro styles sheet and, from slice 12, the Get Pro sheet. On a take with things made while Pro, a line under the sentence says they are kept.

---

## 9. Export (answers question 1, revised by decision 14)

**Placement: the white Export pill at the top right**, shown only with no pane open (with a pane, Back and Export hide together, 3.3). It opens **the Export sheet**, dark, fitted, with iOS's top bar ("Cancel", "Export"):

| Row | Shown when | Pro | Free |
|---|---|---|---|
| Quality | Always | "1080p", "Saves and shares in 1080p." | "720p", "Saves a 720p copy. The take stays in full quality in Sayfie." and "Pro saves in 1080p." |
| Captions | The take has captions on | Switch on, "Banner, in the video"; while listening "Still listening… 40%" | Switch off and disabled, PRO, "Kept on this take. Pro puts them in the video." |
| Music | The take has a song | "Calm, under your voice" (no switch: change it in Music) | PRO, "Kept on this take. Pro puts it in the video." |
| Cover image | The take has a cover | Switch on, "Also saved to Photos as a picture." | Same (the cover is free) |

Then **Save to Photos** (the large saffron primary) and **Share** (the large dark secondary), full width, stacked, Save to Photos first. Trim, Frame and b-roll have no row: they are always in the copy, because the preview showed them.

- **Save to Photos** carries on in the same sheet: the Photos primer if it is the first save ever (dark from here), "Adding captions to the 1080p copy…" when captions go in, otherwise "Preparing the 1080p copy…" (frame, b-roll and music also mean a new copy), then "Saving to Photos…" and the "Saved to Photos in 1080p." question (Keep in Sayfie, Remove from Sayfie), as built.
- **Share** carries on in the same sheet: "Preparing the 1080p copy…", then the system share sheet (system look, R13). **The cover image is never shared** (the targets want one video); its row says "to Photos" for that reason, and the row's switch has no effect on Share.
- **Waiting for captions**: a Save or Share tapped while the captions are still being heard first shows "Waiting for your captions… 40%", then carries on; turning Captions off in the sheet exports without waiting. Cancel stops the export, not the listen.
- **Cancel** (top left) closes the sheet before anything starts; once preparing has started, the step's own Cancel stops it, as built.
- The choices in the sheet (the Captions and Cover image switches) apply to this export only; the take keeps what it holds.

**What I said in round 2, and what it becomes.** I argued for a named Save to Photos row: one tap, a named action, the free plan's quality line beside it. The founder chose the pill (decision 14), and the sheet keeps most of what the row gave: the named actions are one tap in, and the quality line sits right above them, where the decision is made (SHR-1, 9.3). The cost that remains is **one more tap on a plain take** (Export, then Save to Photos), where today's row and round 2's row had none; written as R11. "Export" is a word a second-language reader may not use for "save to my gallery", which the sheet's two named buttons answer the moment it opens.

### 9.1 The captions file (addendum, 2026-10-24)

Added by the ux-designer for AS-7 P1 (`SAYFIE.md`: "also a separate `.srt` file (and `.vtt`) for YouTube uploads") and record 0059 point 8 (".srt and .vtt are a pure formatter in the package from the same cues, offered from Share as a second file"). The sheet as built (Quality, Captions, Save to Photos, Share, one video through the system share sheet) is the starting point; nothing above changes except rule 9 below.

**The user goal.** Dimas records a take, keeps the clean video, and uploads it to YouTube from his laptop. YouTube Studio asks for a subtitle file, so he needs the captions he already fixed in Sayfie as a file on his laptop, with the same times as the video he saved. Rina shares the same take to WhatsApp and Instagram, and wants one video, nothing else.

**The flow**, from the Edit page:

1. Export (the white pill). The sheet shows Quality and Captions. Under Share, a third action: **Share captions file**, with the line "For YouTube and other sites. Upload it with a video saved without captions."
2. He turns the Captions switch off (this export only), taps **Save to Photos**, and keeps the take in Sayfie. The sheet closes as built.
3. Export again. He taps **Share captions file**. The file is made at once (no progress step) and the system share sheet opens with one file, `My first intro - Take 4.srt`.
4. He picks AirDrop to his Mac (or Save to Files, or Mail to himself). The share sheet closes and **the Export sheet stays open on its rows**, focus on Share captions file, so the video can still be saved or shared.
5. On the laptop, the video and the `.srt` have the same times; he uploads both. (Had he sent the video with Share to AirDrop or Files instead of Photos, the two would also carry the same name; Photos renames what it keeps.)

The order of 2 and 3 does not matter. Rina's flow (Share, one video) is untouched.

#### Where it goes: the options

| Option | For | Against | Verdict |
|---|---|---|---|
| **A. A text button "Share captions file" under Share**, opening the system share sheet with the file alone | Share keeps one video, so "the targets want one video" holds; the file works with the Captions switch off, which is the YouTube case (a clean video plus the file); instant, no encode; one place for everything that leaves the app; the third level of the sheet's hierarchy (primary, secondary, tertiary) reads as the less common action | A third action in the sheet; the sheet grows by about 74 pt on a take with captions | **Recommended** |
| B. A switch "Also as .srt file" on the Captions row, Share sends the video and the file | No new button | Breaks "the targets want one video": WhatsApp sends a stray document, and share targets that take only video (Instagram, TikTok) drop out of the share sheet or fail with two items; Save to Photos cannot hold an `.srt`, so the switch would act on one button only; on with burn-in on, YouTube shows the words twice | Rejected |
| C. An action in the Captions pane or the Lines state ("Get captions file") | Next to the words he just fixed | Export split over two places; the pane has a draft and ✓, so it is unclear whether the file holds the draft or the applied lines; he looks for it under Export, where every other copy leaves the app | Rejected |
| D. Share as a menu (Video / Captions file) | No new line in the sheet | Share stops being one tap for the common case; a menu hides the option from a reader who does not open it | Rejected |
| E. A fifth row in the group, "Captions file" with a chevron | Sits with the Captions row | The group holds settings for this export (a value or a switch); an action row there would read as one more setting, and a tap on it leaving for the share sheet surprises | Rejected |

#### One file or two

| Option | For | Against | Verdict |
|---|---|---|---|
| **`.srt` only** | Every place our users post takes it: YouTube, LinkedIn, Facebook, Vimeo (`product.md`'s targets); one file, no "which one do I upload?" for a second-language reader; one item keeps the share sheet simple | AS-7 names `.vtt` too; a web developer embedding the video in an HTML player wants `.vtt` | **Recommended** for release 1. The package formatter still writes both (record 0059 point 8), so `.vtt` is a copy change away |
| Both, in one share sheet | Covers the rare `.vtt` user with no extra control | Two files land in Downloads and the user has to know which to upload; Save to Files asks once but saves two | The fallback if the founder wants `.vtt` in release 1 (question in 17) |
| A choice (segmented `.srt` / `.vtt` in the sheet) | Exact | One more decision in the sheet for a format most users have never heard of | Rejected |

#### Rules

1. **Shown** only on the sheet's rows step, only when the Captions row is shown (the take has captions on) **and** the plan is Pro (Pro or the Welcome Month), **and** at least one caption line falls inside the trim, or the captions are still being heard (the lines are not known yet, so the button waits for them). It sits under Share, centred.
2. **Free hides it.** The Captions row already carries PRO and "Kept on this take. Pro puts them in the video."; a second PRO item for the same feature is noise, and 9.3's "Pro is said at the start" is met by the tile and the row. Pro ending (9.4) hides it the same way; the lines stay on the take.
3. **The Captions switch does not affect it.** The switch says whether this video carries the words; the file is the words on their own. Off plus the file is the YouTube case and must work.
4. **The file follows the copy's times**: 0:00 is the first kept frame (the trim's start), lines wholly outside the trim are left out, a line crossing a trim edge is clipped to it (the same rule as the burn-in, `design/subtitles/ux.md` "A trimmed take"). Frame and b-roll do not move time, so the file fits every copy of this take saved from this sheet.
5. **The words are the Lines list's words**, as the list shows them now: the script's words, or "what I said" where the user chose it, with every line edit and hand timing. One cue per line; its start and end are the line's.
6. **The file is plain text, not the look** (question 5): sentence case as written, never All caps; no colour, font or highlight; one cue per line, never the one-word or few-word chunks of "Words on screen". A line is one row; a line longer than 42 characters breaks into two rows at the space nearest its middle; never more than two rows. Why: YouTube and every player draw the file in the viewer's own caption style, so the look cannot travel; capitals read slower and are harder for dyslexic and second-language viewers, and YouTube's auto-translate handles them worse; one-word cues flicker in a player that does not highlight.
7. **Name**: the video's name with `.srt`, from `ExportWords.fileName`: `<Script title> - Take 4.srt`, or `Take 4.srt` when the script has no title (the same `/` and `:` replacement). Same base name as the video Share sends, so a video and its file sent the same way (AirDrop, Files) sit together in Downloads and players such as VLC load the file with the video. A video saved to Photos takes the name Photos gives it, which Sayfie cannot set.
8. **After the share sheet closes**, whatever the user did in it, the Export sheet stays on its rows and focus returns to Share captions file. (Share of the video still closes the sheet, as built.) The temporary file is removed when the share sheet closes.
9. **The Captions row says when the switch is off** (a small change to the built row, made for this flow): on Pro, with the switch off, the detail reads "Not in this video" instead of "Spotlight, in the video". Without it, a user doing the YouTube flow cannot tell from the sheet that his video will be clean.

#### States

| State | Captions row | The captions file area |
|---|---|---|
| Plain take, or captions off on the take | Not shown | Not shown |
| Free, or Pro ended, captions on | PRO, switch off and disabled, "Kept on this take. Pro puts them in the video." | Not shown (rule 2) |
| Pro, captions on, switch on | "Spotlight, in the video" | **Share captions file** and its line |
| Pro, captions on, switch off | "Not in this video" (rule 9) | **Share captions file** and its line (rule 3) |
| Pro, still listening | "Still listening… 40%" | **Share captions file** and its line. A tap shows the existing step "Waiting for your captions… 40%" with Cancel, then opens the share sheet. Cancel goes back to the rows; it stops the wait, not the listen |
| Pro, captions on, no line inside the trim | As built | No button. In its place, centred, "No caption lines in the part you kept." (12 `camText2`, not a control). An empty file helps nobody |
| Pro, couldn't listen, or no speech heard | "Couldn't listen. Saves without captions.", switch off (11) | Not shown: there are no lines, and the row says why |
| Making the file (any length) | | No visible step: 400 lines are written in well under a tenth of a second. The button ignores a second tap until the share sheet is up |
| Listening fails while he waits | | The waiting step turns into the failed step: "Couldn't make the captions file" / "Sayfie couldn't hear the words in this take. You can try again in Captions." / OK (back to the rows, where the row now says "Couldn't listen…") |
| Writing the file fails | | "Couldn't make the captions file" / "Your iPhone may be out of space. Free some space, then try again." / OK (back to the rows) |
| Saving, Saving to Photos, Preparing (the video's steps) | | Not shown (only the rows step has it) |

#### Wireframe, Pro, a take with captions (08c)

```
|  (the page, dimmed)            |
|▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒|
|▒Cancel        Export          ▒|
|▒+----------------------------+▒|
|▒| Quality              1080p |▒|
|▒| Saves and shares in 1080p. |▒|
|▒|----------------------------|▒|
|▒| Captions             (off) |▒|   switched off for this export
|▒| Not in this video          |▒|   rule 9
|▒+----------------------------+▒|
|▒[▓   ⤓ Save to Photos      ▓]▒|   primary
|▒[    ⤒ Share                ]▒|   secondary, one video
|▒      ▤ Share captions file   ▒|   tertiary: text button, accent
|▒   For YouTube and other      ▒|   12 camText2, centred,
|▒   sites. Upload it with a    ▒|   two lines at most at the
|▒   video saved without        ▒|   default size
|▒   captions.                  ▒|
+--------------------------------+
tap: the system share sheet with one file,
"My first intro - Take 4.srt"; closing it returns here.
```

With no line inside the trim, the last block is the single line "No caption lines in the part you kept." and no button.

#### Copy

| String | Where | Note |
|---|---|---|
| Share captions file | The text button | "Share" because it opens the same system share sheet as Share; "captions file" says it is not a video |
| For YouTube and other sites. Upload it with a video saved without captions. | The line under it; also its VoiceOver hint | Says what it is for and how not to get the words twice |
| Not in this video | The Captions row's detail, Pro, switch off | Rule 9 |
| No caption lines in the part you kept. | In the button's place | After a trim that cuts every line |
| Waiting for your captions… 40% | The step after a tap while listening | Kept, the same string as the video's |
| Couldn't make the captions file | Failed step title | |
| Sayfie couldn't hear the words in this take. You can try again in Captions. | Failed step, listening failed | |
| Your iPhone may be out of space. Free some space, then try again. | Failed step, the write failed | |
| OK | Failed step | As built in `SharePrepareView` |
| `<Script title> - Take 4.srt` / `Take 4.srt` | The file name | Rule 7 |

Not used: "Export subtitles", "Download .srt", "SRT" alone as a label (a second-language reader may not know the format; the line under the button says what it is for), "Captions file for YouTube" as the label (too long at the large text sizes, and the file is not only for YouTube).

#### VoiceOver

- Order on the rows step: Cancel, "Export" (header), the Quality row, the Captions row and its switch, Save to Photos, Share, **"Share captions file", button**, with the hint "For YouTube and other sites. Upload it with a video saved without captions." The line under the button is hidden from VoiceOver on its own (it is the hint), so it is not read twice.
- With no line inside the trim, "No caption lines in the part you kept." is read as static text after Share.
- While waiting: the step's title is read when it appears, the progress bar's value as "40 percent", Cancel last; focus starts on the title.
- When the share sheet closes, focus returns to Share captions file; nothing is announced (the share sheet's own result is iOS's).
- The failed step: the title is read first, then the message, then OK.

#### Accessibility and sizes

- The text button is drawn 30 tall and touched 44 x 44 or more (its words' width plus 12 each side), 8 pt under Share's drawn edge, so the two touch areas meet without overlapping (13.3).
- `accent` on `camBg` 9.39 for the button's words and icon; `camText2` on `camBg` 11.17 for the line under it and the "No caption lines" line. Nothing in `camText3`.
- Dynamic Type: the button's words grow and wrap onto two centred lines before they truncate; the line under it wraps freely; the sheet already scrolls when it passes the large detent (13.4).
- Geometry: `spec.md` "08c Export sheet: the captions file".

`.vtt` and the exact share-sheet behaviour of a `.srt` URL (the name and the extension surviving AirDrop to a Mac and Save to Files) are checked on the XR in the build round, as the export's other device checks are.

---

## 10. All states

### 10.1 The page

| State | When | Preview | Track | Below the track |
|---|---|---|---|---|
| Loading | Opened, first frame not decoded | Black picture at the take's aspect; play and full screen disabled | Flat tiles, the playhead | Summary, strip (tools usable; their panes wait for the player); Export enabled |
| Ready, nothing applied | | Picture | Filmstrip and playhead only | As 7.1 without marks |
| Ready, with edits | | As exported | Lanes as 5.2 | Marks on the tiles |
| Clip selected (trim) | The Trim tile, or a tap on the clip | As with no pane; a tap on it deselects | The whole original, outlined, handles, cut ends dimmed (5.2) | The hint row in the summary's place (7.4); the strip with Trim selected; Back and Export stay |
| Pane open | | ~304 region, the draft | The pane's form (5.2) | The pane body, then the pane bar where the strip was |
| A Captions state | | As the pane | As the pane, the selected line ringed in the editor | The state's body; ‹ in the bar |
| Playing | | Plays | Content scrolls under the playhead | Play shows Pause |
| Free | | Captions, music, b-roll not drawn or played | No caption, b-roll or music lane | PRO tags |
| Exporting | The Export sheet is up | Paused | | |
| Couldn't open the video | The file is missing or does not decode | "Couldn't play this take. Its video file can't be read." 15 `camText2` centred in the region | Flat tiles, no interaction | Summary; Export disabled; the strip disabled; under the message, "You can delete it from the takes list." |
| Take deleted elsewhere while open | (the `Query` comes back empty) | "This take was deleted" on dark, the trash glyph | | Nothing else; Back works |
| Couldn't apply | A pane's write failed | | | Alert over the pane (11) |

### 10.2 The track

Section 5.2.

### 10.3 Each pane

Trim on the track 8.1 (no pane, so none of what follows applies to it), Captions 8.2 (with its states, 8.2.1 and the table at the end of 8.2.2), Music 8.3, Cover 8.4, Frame 8.5, B-Roll 8.6, the short pane 8.7. Every pane also has: **opening** (the 0.3 s transition, controls usable at its end), **applying** (✓ shows a 0.15 s pressed state and the pane closes on success; a slow write over 0.5 s shows a spinner in the ✓'s place), **apply failed** (alert, the pane stays with its draft), **dropped** (after ✕ or ‹, the Undo line for 5 seconds).

---

## 11. Edge cases

Picked by severity, not exhaustively.

| Case | What happens | Why |
|---|---|---|
| **A very long take (30 min, Pro) on the track** | Opens at the default zoom (about 12 s across); pinch out shows it whole; thumbnails arrive from the playhead outward (5.6, T5); about 400 caption blocks drawn lazily; VoiceOver's "Lines" rotor steps through them | The track's whole value depends on it staying fast (R18) |
| **A very short take (under 3 s)** | The widest zoom already shows it whole; the default equals the widest; VoiceOver steps 1 s; B-Roll allows one item of at least 1 s | |
| **Thumbnails cannot be made** (a damaged stretch, the cache purged) | The tiles stay flat `camControl`; the track works; a purged cache is rebuilt quietly on the next open | Never an error for a decoration |
| **He selects the clip and looks for more**: a clip toolbar, a long press, dragging the clip | Selecting shows only the outline, the handles and the hint row; a long press does nothing; a drag on the clip's body scrubs and never moves it | R17: the selection does one thing |
| **Trimming over captions or b-roll** (lines or an item in the part being cut) | While a handle moves, their blocks dim with the cut part (45%), so he sees them go; on release they are kept, not shown or exported; a line or an item crossing the new edge is clipped at it; nothing is deleted, and widening the trim brings them back. The Undo line stays "Trimmed." | Trim is reversible, so everything under it must be (REV-2) |
| **The minimum length** (0.5 s) | A held handle stops 0.5 s from the other with a light haptic; a Start here or End here that would leave less is disabled; the hint's place says "The take needs at least half a second." | `TrimHandles.minimumLength` |
| **Trim while another pane is open** | The clip cannot be selected: a tap on the filmstrip only scrubs, and the strip (with the Trim tile) is not on screen. ✓ or ✕ first | One mode at a time: a pane's draft and a live trim never mix |
| **A scrub that starts on the clip's end** | With no selection there are no handles, so it scrubs; with the clip selected only a touch inside a handle's hit area moves it, and "Trimmed. / Undo" covers a slip | The worst accident is one tap from undone |
| **Selected from the tile with both ends off screen** (a long take at the default zoom) | The track widens about the playhead and the handles may be out of view; Start here and End here work at once, and a scrub or a pinch out brings the ends in | No jump he did not ask for |
| **A kept range narrower than 44 pt on screen** | The two handles' hit areas overlap: the one nearer the finger wins, the start on a tie; pinching in separates them | 5.3 |
| **A trim's write fails** | The handle goes back to the saved edge; "Couldn't apply Trim"; the clip stays selected | Nothing on screen may differ from the take |
| **The user tries to drag a caption block's edge** | It scrubs; the block opens nothing on a drag. A tap opens the line editor, where Start and End are | Precision and the no-overlap rule live in the steppers |
| **A line's Start or End reaches its neighbour** | The button disables, one haptic, the hint names the limit; the neighbour does not move | 8.2.2 |
| **Start stepped towards End** | Stops 0.3 s before End: "A line shows for at least 0.3 seconds." | Start can never pass End |
| **The first line or the last line** | Start stops at 0:00.0, End at the kept end, each with its hint | 8.2.2 |
| **All words of a line deleted** | ✓ disabled with "To remove this line, tap Delete line."; ‹ drops the change | A line with no words is not a line |
| **‹ from the line editor after changes** | Dropped, "Line changes dropped." with Undo for 5 s | 8.2.1 |
| **Two ✓ levels misread**: he saves a line, then taps ✕ on the Captions pane thinking it closes | The saved line stays (line edits are their own transaction); the Undo line says "Captions changes dropped. Your line fixes are kept." | The worst case of R1 cannot lose line work |
| **A later listen after lines were timed by hand** | Hand-timed lines keep their times; the rest are fitted between them; the Better timing band says how many lines are his (or names the one) and offers Use it / Keep my edits | Decisions 15 and 18: with no chips, the band is the only place that says it |
| **Trimming after captions were timed by hand** | Lines in a cut end are kept (Outside the trim), a crossing line is clipped in the export and its editor says so; widening the trim brings them back | Trim is reversible, so everything after it must be |
| **A landscape take** | Picture 374 x 210 centred in the region with or without a pane; the layout below does not move. Captions use the landscape line width; Frame offers the same presets | One layout for every take |
| **A take shorter than a b-roll** (a 10 s video on a 6 s kept range) | The item is shortened to the free stretch (6 s), plays from its start; the row says "6 sec of 10 · Shortened to fit" | Never refused for being long, only for having no room |
| **Two b-rolls that would overlap** | A new one goes into free space (8.6); a dragged or resized block stops at its neighbour with a haptic and "B-roll can't overlap." | Predictable; nothing moves that the user did not touch |
| **Trimming so b-roll falls outside** | Nothing is deleted; the B-Roll pane lists the hidden items as "Outside the trim"; with the clip selected they show at 45% over the dimmed ends | Nothing is lost by accident (REV-2) |
| **Applying Captions while the listen runs, then Export** | "Waiting for your captions… 40%" in the sheet, then the export; Cancel stops the export, not the listen | Decision 4 |
| **Listening fails after ✓** | The tile's ring stops; captions stay on with no lines (no caption lane); the tile reads "Captions, on, couldn't listen"; the pane shows the failed band with Try again; the Export sheet's Captions row says "Couldn't listen. Saves without captions." with the switch off | The export cannot wait for something that will not come |
| **No speech recognizer on the device, permission refused, primer dismissed** | The Subtitles design's estimated bands, worded for captions | Fails closed (L1), AS-9 |
| **Pro ends while a Pro pane is open** | The open pane can still apply; Pro is checked when a pane opens | Losing work a minute later would be the worst moment to say Pro |
| **Pro ends with captions, music or b-roll on the take** | Kept, not shown, not played, not exported on Free; no lanes; PRO on the tiles and in the Export sheet; back with Pro (9.4) | SAYFIE.md 9.4 |
| **A b-roll video in iCloud, offline** | "This video is in iCloud and couldn't be downloaded. Check your connection and try again." in place of the row; nothing added | |
| **A very large b-roll video** (a 4K clip of minutes) | Copied while the row shows "Adding… 40%"; Storage counts it; not enough space gives the free-space line. Engineering may copy only the used stretch at the take's resolution, which I recommend | STO-8, STO-11 |
| **The take's song is no longer in the app** (a later version removed it) | Plays and exports as None; no lane; the Export row says "Calm is no longer in Sayfie. Saves without music."; Music opens on None with the band naming the song; the id and the name stay in the data until a ✓ chooses again (8.3) | Never a silent change he discovers in a saved video, and nothing breaks |
| **A sample playing when he taps play or chooses a row** | The sample stops at once and the take plays; starting a sample pauses the take | One sound at a time (8.3) |
| **Cover: a pinch that starts on the text's edge** | The start point decides: inside the box (with its margin) scales the text, outside zooms the picture; ✕ or Reset covers a miss | One rule he can see, since the box is always drawn (R20) |
| **Cover on a landscape take, 9:16 shape** | At 100% the cover is a tall strip of the wide frame, centred; a drag or a tap on his face moves the strip there; the crop is kept when he scrubs | The case the crop exists for |
| **Cover: a shape change after a crop** | The crop's centre and zoom are kept (the zoom grows only to fill), the position clamped; switching back returns the first crop exactly | 8.4 |
| **A Placed b-roll pinched or dragged past the frame** | It stops at the frame's edge or size with a light haptic; it never goes smaller than a quarter of the frame's shorter side | Nothing of a b-roll is ever cut off by the frame without his choosing |
| **A call or a background trip with a pane open** | The pane, its state and its draft stay; playback pauses (as today on `scenePhase`); thumbnail generation pauses | |
| **The app is killed with a pane open** | The draft and an unsaved line are lost (= ✕); everything applied or saved before is safe | The founder's rule; ✓ is one tap |
| **Frame on a portrait take to 16:9** | The preview becomes 374 x 210 with the face at the centre, black at the sides until the user zooms or moves; captions follow the 16:9 layout | The preview is the export |
| **Frame plus b-roll** | A Full item fills the output frame; a Placed item fills the black area Frame leaves (decision 22), its detail in the B-Roll slice's design | Decision 22 |
| **A dual-camera take** | The preview plays it as laid out; Frame applies to the composed picture | The Subtitles design's rule |
| **The take is deleted while it listens** | The listen stops and nothing is kept | |
| **Disk full on ✓ or on a line's ✓** | "Couldn't apply Cover" (or "Couldn't save this line") / "Your changes are still here. Check that your iPhone has some free space, then try again." in a dark alert | The app's alert pattern |
| **✕ tapped by accident** (the bar sits where the thumb rests) | The draft is dropped at once, no question; "Music changes dropped." with Undo for 5 s reopens the pane with the draft | R1; the CTO's round 2 call |
| **Cover's text or a line's words with the keyboard up** | The pane bar is under the keyboard; the field rides on the keyboard with Done; ✓ comes back with the bar | One meaning for ✓ |
| **A sheet open over a pane** (the primer, Cover's Pro styles) | The sheet covers the pane bar; ✕ and ✓ come back when it closes | A sheet is finished before the pane |
| **The phone in Light Mode** | The page, its sheets, alerts and the keyboard are dark (pinned); the system photo picker, the share sheet and the permission dialogs follow the phone and show light | They are iOS's surfaces (R13) |
| **The speech or Photos primer, first opened in the camera** | Light there, dark here: the same view takes the scheme of whoever presents it | Record 0056 |
| **He wants to delete the take from this page** | Not here any more (More is gone); the takes list has Delete take | Decision 14 |

---

## 12. Copy

Status: **Kept** (the app's, the prototype's or the Subtitles design's words, unchanged), **Renamed** (the Subtitles design's string with "subtitles" made "captions"), **Rewritten** (with the reason), **New**, **Dropped**. `…` is the single ellipsis character, as the app uses. All strings are English.

### 12.1 The page

| String | Status | Reason |
|---|---|---|
| Take 4 (title) | Kept | `TakeLabel.name` |
| Export (the pill) / VoiceOver "Export", hint "Save to Photos or share." | New | Decision 14; the hint names the two actions the word stands for |
| More / Delete take / Delete Take 4? … | **Dropped from this page** | Delete take lives on the takes list (decision 14) |
| 1 min 10 sec · 61 MB · 1080p | Kept | `TakeLabel.summary`, the kept length |
| Favorite (VoiceOver) | Kept | |
| Stored only on this iPhone. Saving to Photos keeps a copy. / Saved to Photos. The take stays in Sayfie too. | Kept | PRV-2 |
| 0:18 / 1:10 (playback row); VoiceOver "18 seconds of 1 minute 10 seconds" | New | CapCut's playback row; the time leaves the picture |
| Play / Pause / Full screen (VoiceOver) | Kept | Now in the playback row |
| Couldn't play this take. Its video file can't be read. | New | The missing-file state had no words |
| You can delete it from the takes list. | New | More is gone, so the broken take needs a pointer |
| This take was deleted | Kept | |

### 12.2 The strip

| String | Status | Reason |
|---|---|---|
| Trim / Captions / Music / Cover / Frame / B-Roll | Kept (brief) | "Captions" replaces "Subtitles" (decision 7); "Cover" replaces "Thumbnail"; "B-Roll" is the tool's name as a label, "b-roll" in sentences |
| PRO | Kept | |
| VoiceOver: Trim, trimmed / Captions, on, Banner / Captions, listening, 40 percent / Captions, on, couldn't listen / Captions, Pro / Music, on, Calm / Music, Pro / Cover, saved / Frame, square / B-Roll, 2 items / B-Roll, Pro | New | The state in words, never by colour alone |
| Opens the Music tool (hint) | New | Every tile but Trim |
| Trim, selected / Selects the clip to trim. / Deselects the clip. (VoiceOver value and hints) | New | The Trim tile is a toggle now (decision 21) |

### 12.3 The track

| String | Status | Reason |
|---|---|---|
| Track (VoiceOver label) | New | Replaces round 2's summary label; the tiles say what is applied |
| 0:18 of 1:10 / 0:02 of 1:12, original (VoiceOver value) | New | "original" only while the clip is selected |
| Zoom in / Zoom out (VoiceOver custom actions) | New | The pinch's alternative |
| Lines / B-roll (VoiceOver rotors) | New | |
| Line at 0:24, I worked there with my sister. | New | A caption block; no hand-timed mark (decision 18) |
| B-roll 1, photo, 0:12 to 0:17 | New | A b-roll block |
| Music, Calm / Cover, frame at 0:05 | New | The lane and the mark |
| ♪ Calm (on the music lane) | New | The song's name, as on its tile |
| Drag to move through your take. The tools below change it. | **Dropped** | A tap on the clip now selects it for trim (8.1), so the tip has nothing left to answer |

### 12.4 Pane chrome, states and apply

| String | Status | Reason |
|---|---|---|
| ✕ (VoiceOver "Cancel"), ✓ (VoiceOver "Apply") in a pane | Kept | "Apply" says it changes the take |
| ‹ (VoiceOver "Back") in a state | New | The system's word for the chevron |
| ✓ (VoiceOver "Save line") in the line editor; "Done" in Customize and Lines | New | Each says what that ✓ does at that level |
| Puts it back as it was. / Keeps your changes on this take. (hints on ✕ and ✓) | Kept | |
| Drops your changes to this line. (hint on ‹ in the editor, only when there are changes) | New | Second-language readers meet ‹ as "done"; the hint says what it costs |
| Captions (Music, Cover, Frame, B-Roll, Customize, Lines, Line at 0:24) as a heading in the bar | Kept / New | The pane's or the state's name; Trim has no bar any more |
| Music changes dropped. / Undo | New | The Undo line after ✕, every pane by name (Captions, Music, Cover, Frame, B-Roll) |
| Captions changes dropped. Your line fixes are kept. | New | When this visit saved line edits |
| Line changes dropped. / Look changes dropped. / Line deleted. | New | The Undo line after ‹ or Delete line |
| Couldn't apply Captions (Music, Cover, Frame, B-Roll) / Your changes are still here. Check that your iPhone has some free space, then try again. / OK | Kept | |
| Couldn't save this line | New | The line editor's failure, same body |

### 12.5 Trim on the track

| String | Status | Reason |
|---|---|---|
| Trim (the tile) | Kept | |
| Clip selected. (VoiceOver announcement) | New | Said when the Trim tile selects the clip |
| Drag the ends of the clip to trim. | New (decision 21) | The hint in the summary's place while the clip is selected |
| Start here / End here | Kept (round 3) | Move the start or the end to the playhead; now beside the hint |
| Moves the start to 0:18. / Moves the end to 0:18. (hints) | Kept (round 3) | Says which time |
| Trimmed. / Undo | New (decision 21) | The Undo line after every trim, in the hint's place while the clip is selected |
| The take needs at least half a second. | Kept | In the hint's place, with a disabled Start here or End here, or a handle stopped at the minimum (`TrimHandles.minimumLength`, 0.5 s) |
| Trim start / Trim end (VoiceOver, adjustable) | Kept | Only while the clip is selected |
| 0:02.4 of 1:12 (their value) | New | The original's time |
| Swipe up or down to move. Your original take stays whole. (their hint) | New | The reassurance the pane's note gave, where VoiceOver users meet it; sighted users see the dimmed ends |
| Move to the playhead / Back to the take's start / Back to the take's end (custom actions) | New | Start here and End here, and the role Reset had |
| Couldn't apply Trim / The take is as it was. Check that your iPhone has some free space, then try again. / OK | Rewritten ("Your changes are still here.") | With no draft nothing is "still here": the handle went back to the saved edge |
| Starts at / Length / Ends at | **Dropped** | The pane goes; the bubble carries the time, the summary the length |
| Your original take stays whole. Reset gives the whole take back. / Reset | **Dropped** | No pane; the dimmed ends show the original is still there, and the handles' hint says it to VoiceOver (open question 1) |
| Trim changes dropped. | **Dropped** | Nothing is dropped: every release is applied |
| Puts it back as it was. / Keeps your changes on this take. (hints on ✕ and ✓ in Trim) | **Dropped for Trim** | Trim has no ✕ or ✓; the panes keep them |

### 12.6 Captions pane, its states, primer and bands

Every string of `design/subtitles/ux.md` section 7 stands, with these changes:

| String | Status | Reason |
|---|---|---|
| Captions (pane title) | Renamed | |
| Captions on this take | Renamed | |
| They show on the take and go into what you export. | Rewritten ("…go into Save to Photos and Share.") | The page's word is now Export |
| Captions are off for this take. Your lines are kept. | Renamed | |
| Style / Spotlight / Banner / Calm | Kept | |
| Customize (a row, and the state's name) | Kept | Now a row like Lines, opening a state |
| Lines / 19 lines / 8 sentences | Kept | The row, the state's name, and the Lines state's first row |
| Said differently in 2 places / in 1 place | Kept (round 1) | On the pane's Lines row |
| 19 lines · 2 edited | **Dropped** (round 3's) | No count of edits on screen (decision 18); the row says "19 lines" |
| Undo all edits | Kept | In the Lines body, shown only when there is something to undo |
| Alert: Undo all edits? / The lines go back to your script, timed by your voice. / Undo edits / Cancel | Kept | Now also clears the hand-timed marks in the data |
| Text / Layout / Color (Customize's tabs) | Kept | Now CapCut-style tabs (decision 19); VoiceOver "Layout, selected, tab, 2 of 3" |
| Size / Smaller / Larger / Extra small, Small, Medium, Large, Extra large | Rewritten (Small / Medium / Large segments) | A slider (decision 20): the ends say the direction, the value names the band |
| Captions ready. 19 lines. (VoiceOver) | Renamed | |
| Line at 0:24 (the editor's name in the bar) | Kept | Was the sheet's title |
| Words | Kept | The field's visible label |
| Start / End | Rewritten ("Starts" / "Ends") | The founder's words; shorter over side-by-side steppers |
| 0:24.3 | Rewritten ("0 min 24.3 sec") | The playback row's format, so the two numbers match; VoiceOver still reads "24.3 seconds" |
| Start earlier / Start later / End earlier / End later (VoiceOver) | Kept | |
| Starts where the line before ends. / Ends where the next line starts. | Kept | |
| A line shows for at least 0.3 seconds. | Kept | |
| Starts at the beginning of the take. / Ends at the end of the take. | New | The first and the last line |
| Part of this line is cut by the trim. / This line is outside the trim, so it isn't in the video. / Outside the trim | New | Lines and the trim |
| To remove this line, tap Delete line. | Kept | |
| Play this line / Stop | Rewritten ("Play line") / New | The founder's words; Stop while it plays |
| Plays from 2 seconds before to 2 seconds after. (hint) | New | Says why it starts early |
| Delete line | Kept | |
| Timed by you | **Dropped** (decision 18) | The mark lives in the data only |
| Edited | **Dropped** (decision 18) | The same |
| Better timing is ready. Your other lines already use it. You changed the timing of 3 lines. Use it for them too? / ...You changed the timing of the line at 0:24. Use it for that line too? / Use it / Keep my edits | Rewritten (round 3's "...Use it for the 3 lines you timed yourself too?") | A later listen never touches hand-timed lines on its own; with no chip on them, the band itself must say which lines it means: the count, or the line's time when there is one |
| To time your captions, Sayfie listens to what you recorded and matches it to your script, word by word. | Renamed | |
| Captions use it to time each word to your voice. Two taps in Settings turn it back on, and you land right back here. | Renamed | |
| System speech dialog: Sayfie listens to your takes on this iPhone to time your captions. Nothing you say leaves your phone. | Renamed | |
| No words were heard. Captions need speech in the take. | Renamed | |
| For viewers with the sound off | Kept | The short pane's title |
| Sayfie spells every word from your script and times it to your voice. | Kept (round 1) | |
| Your captions on this take are kept. They come back with Pro. | Renamed | |
| Not now | Kept | |
| Lines (sheet title) / Done (sheet) | **Dropped** | Lines is a pane state with ‹ and ✓ |
| Cancel / Save (line editor sheet) | **Dropped** | ‹ and ✓ in the bar |
| Add subtitles to Take 4? / Keep your changes? / Save subtitles / Discard changes | **Dropped** | No page-level Save, no leaving dialog |
| Subtitles are part of Pro (sheet) | **Dropped** | The short pane replaces it |

### 12.7 Music pane

| String | Status | Reason |
|---|---|---|
| Music | Kept | |
| None / Just your voice | Kept (prototype) | Always the first row |
| Calm / Soft and slow · Upbeat / Bright and light · Focus / Steady, stays in the back | Kept as examples (prototype `MusicSong`) | The list grows (decision 25); every new song gets a name of one or two plain words and a detail under six words that says how it sounds |
| Calm, Soft and slow (VoiceOver of a row) / hint "Plays your take with this song." | New | The row chooses and plays the mix |
| Play Calm sample / Pause Calm sample (VoiceOver of the disc) | Rewritten (was the Free pane's only) | Every row now has a disc, Pro and Free |
| Calm is no longer in Sayfie. Choose another song, or keep None. | New | The band, a removed song (8.3) |
| Music, song no longer available (VoiceOver of the tile) | New | |
| Calm is no longer in Sayfie. Saves without music. | New | The Export sheet's Music row |
| Music volume | Kept | |
| Default / Quieter than default / Louder than default | Kept (`MusicLevel.words`) | |
| Choose a song first | Kept | "Song" in the UI, "track" in docs |
| The default sits just under your voice. | Kept | |
| Reset / Reset music volume to default (VoiceOver) | Kept | |
| Plays under your voice. Your take's own sound never changes. | Kept (round 1) | |
| A soft song under your voice | Kept (round 1) | Free short pane title |
| Songs made to sit under talking. Have a listen first. | Rewritten ("Three songs") | The count grows |
| Play Calm sample / Pause Calm sample (VoiceOver) | Kept | Free short pane only |
| Your music on this take is kept. It comes back with Pro. | Kept (round 1) | 9.4 |

### 12.8 Cover pane

| String | Status | Reason |
|---|---|---|
| Cover | Kept (round 1) | |
| 9:16 Tall / 16:9 Wide | Kept (round 1) | |
| Scroll the track to pick the moment. | Rewritten ("Pick the moment", the well's label) | The well is gone; the sentence says where the moment is picked |
| Text / Your title (placeholder) | Kept | |
| Band / Outline / Soft / Serif / Block | Kept (prototype) | |
| Size / Smaller / Larger / Extra small, Small, Medium, Large, Extra large | Rewritten (Small / Medium / Large) | The slider shared with Customize (decision 20) |
| Color | Kept (round 1) | |
| Drag the text on the cover. Pinch to resize it. | Kept (round 1) | |
| Drag to choose the crop | **Dropped** | The crop window is gone; the Crop row's line says it |
| Crop | New | The row's label (decision 24) |
| Drag and pinch the picture to crop it. | New | The one line under the Crop row |
| 120% (the stepper's value) / Zoom out / Zoom in (VoiceOver of (-) and (+)) | New | 100% means the picture just fills the shape |
| Reset / Reset crop (VoiceOver) | New | Resets the crop only |
| Cover picture, crop 120 percent (VoiceOver of the preview) | New | |
| Move left / Move right / Move up / Move down / Zoom in / Zoom out / Reset crop (VoiceOver custom actions on the picture; the four Move actions on the text too) | New | Frame's words, one set for both canvases |
| At the left edge / At the right edge / At the top / At the bottom (VoiceOver announcement) | New | A clamped move says why nothing moved |
| Done (on the keyboard) | Kept (round 1) | |
| Four more styles with Pro / Here is how each one looks on the frame you picked. / Keep the free style | Kept (prototype) | The dark Pro sheet |
| Cover text, Our Coffee Story, hint "Double-tap to edit" | Kept (round 1) | |

### 12.9 Frame pane

| String | Status | Reason |
|---|---|---|
| Frame | Kept (round 1) | |
| 9:16 / 1:1 / 16:9 / Original | Kept (round 1) | |
| Tall, 9:16 / Square, 1:1 / Wide, 16:9 / Original shape (VoiceOver) | Kept (round 1) | |
| Zoom / Fit / 120% | Kept (round 1) | |
| Drag and pinch the video on the preview. Black fills what the video doesn't cover. | Kept (round 1) | |
| Reset | Kept | |
| Move left / Move right / Move up / Move down / Zoom in / Zoom out (VoiceOver custom actions on the preview) | Kept (round 1) | |

### 12.10 B-Roll pane

| String | Status | Reason |
|---|---|---|
| B-Roll (title) | Kept (round 1) | |
| Show a photo or video over your take for a few seconds. Your voice keeps playing. | Kept (round 1) | The empty state |
| Add from Photos | Kept (brief) | Adds at the playhead |
| B-roll 1 / Photo / Video | Kept (round 1) | |
| 0:12 to 0:17 · 5 sec | Kept (round 1) | |
| Starts / Length / 0:12.0 / 5.0 s | Rewritten ("0 min 12.0 sec") | The track's time format, as in the line editor |
| Start earlier / Start later / Shorter / Longer (VoiceOver) | Kept (round 1) | |
| Delete b-roll 1 (VoiceOver of the trash) | Kept (round 1) | |
| B-roll videos play without their sound. | Kept (round 1) | |
| Drag a block on the track to move it, or its ends to resize it. | New | The gesture line (decision 23), shown when the pane has an item |
| Drag and pinch it on the preview to place it. | New | Shown while a Placed item is selected |
| Fill the empty area (VoiceOver action on a Placed item) | New, provisional | The snap's alternative; the B-Roll slice confirms it |
| B-roll can't overlap. | Kept (round 1) | |
| There's no free stretch of 1 second left. Shorten or remove a b-roll first. | Kept (round 1) | |
| Shortened to fit / 6 sec of 10 | Kept (round 1) | |
| Adding… 40% / Downloading from iCloud… 40% | Kept (round 1) | |
| This video is in iCloud and couldn't be downloaded. Check your connection and try again. | Kept (round 1) | |
| Couldn't add this video. Try another one. | Kept (round 1) | |
| There isn't enough free space on this iPhone to add this video. | Kept (round 1) | |
| Outside the trim | Kept (round 1) | |
| Show what you're talking about / Put photos and videos from your library over your take, while your voice keeps playing. | Kept (round 1) | Free short pane |
| Your b-roll on this take is kept. It comes back with Pro. | Kept (round 1) | |

### 12.11 The Export sheet

| String | Status | Reason |
|---|---|---|
| Export (sheet title) / Cancel | New | Decision 14; iOS's top bar for a real sheet (decision 17) |
| Quality / 1080p / 720p / Pro saves in 1080p. | Kept | |
| Saves and shares in 1080p. / Saves a 720p copy. The take stays in full quality in Sayfie. | Kept (`ExportWords.note`) | Moved from under the old row into the Quality row |
| Captions / Banner, in the video | Renamed / Kept | |
| Kept on this take. Pro puts them in the video. | Kept | |
| Still listening… 40% / Couldn't listen. Saves without captions. | Kept (round 1) | |
| Music / Calm, under your voice / Kept on this take. Pro puts it in the video. | Kept (round 1) | |
| Cover image / Also saved to Photos as a picture. | Rewritten ("Also saved as a picture.") | One sheet now holds Share too; "to Photos" says the cover is not shared |
| Save to Photos / Share (buttons) | Kept | The named actions, one tap in |
| Adding captions to the 1080p copy… / Preparing the 1080p copy… / Waiting for your captions… 40% | Kept | |
| The rest of Save to Photos and Share (Saving to Photos…, the saved question, Keep in Sayfie, Remove from Sayfie, Couldn't save to Photos, Couldn't prepare the video) | Kept | `SaveToPhotosView`, `SharePrepareView`, `ExportWords` |
| Share captions file / For YouTube and other sites. Upload it with a video saved without captions. | New (9.1) | The `.srt` on its own, Pro only |
| Not in this video | New (9.1, rule 9) | The Captions row's detail with the switch off |
| No caption lines in the part you kept. / Couldn't make the captions file / Sayfie couldn't hear the words in this take. You can try again in Captions. / Your iPhone may be out of space. Free some space, then try again. | New (9.1) | The captions file's states |

---

## 13. Accessibility

Targets: WCAG 2.x AA, 44 pt targets, clear labels, Dynamic Type to AX5.

### 13.1 Contrast on the dark page

| Pair | Ratio | Use |
|---|---|---|
| `camText` white on `black` / on `camBg` | 21.00 / 17.40 | Titles, values, icons, the playback row's time |
| `camText2` white 79% on `black` / on `camBg` | 12.74 / 11.17 | Labels, the summary, notes, tile labels, the total in the playback row |
| `camText` on a caption or b-roll block (`camControl` over `black`) | 13.60 | Lane words and numbers |
| `camText2` on a block | 9.09 | Secondary words on a block or band (the clock mark is gone, decision 18) |
| `accentInk` on `accent` | 8.54 | The playing block's words, PRO tags, the primary's label |
| `accent` on `black` / on `camBg` | 11.33 / 9.39 | The playing block (a graphic), handles, ✓, links, applied icons |
| `accent` against an unplayed block | 7.34 | The playing block stands out from its neighbours |
| `#1A1A1A` on the white Export pill | 17.40 | The pill's label |
| `camText3` white 45% | **4.41 on black, 4.47 on `camBg`** | **Never text.** The Frame outline, a disabled stepper glyph (with the button's disabled trait) |
| Playhead white against a mid-grey frame | 3.95 without its edge | Why the playhead carries a 1 pt black edge |
| Cut ends under the 65% scrim against kept frames | about 3.5 on a mid-grey picture | Plus the selected clip's 2 pt white outline at the kept edge (21.00 on black, held on light frames by its 1 pt black edge), so the cut never reads by brightness alone |
| `accentText` (the app's tint) | **3.03, fails for text** | Not used anywhere in Edit |

The real sheets (Export, the primers, the Pro sheets) use the same pairs on `camBg`; `spec.md` tables them. Two rules carry over from paper: `camText3` is never text, and the app's `accentText` never appears.

### 13.2 VoiceOver

- Reading order with no pane: top bar (Back, "Take 4", Export), the preview, the playback row (time, Play, Full screen), the track (5.5) and the visible blocks, the summary (one element: "1 min 10 sec, 61 megabytes, 1080p"), Favorite, the stored note, the six tiles. With the clip selected: the same, with Trim start and Trim end right after the track, and in the summary's place the hint row (its words, or "Trimmed." and Undo, then Start here, End here).
- Reading order with a pane or a state: the title "Take 4", the preview, the playback row, the track and the open tool's visible blocks, then the pane: **the name (a header in the bar, read first), the body top to bottom, the left control (✕ "Cancel" or ‹ "Back"), ✓**. Opening a pane or a state moves focus to the name; going back moves focus to the control that opened the state; closing a pane moves focus to the tile. The escape gesture does nothing in a pane and acts as ‹ in a state; Magic Tap plays and pauses (4).
- On Free, the short pane's bar reads "Captions, Pro, heading", then the body, then ✕ "Cancel"; there is no Apply.
- The line editor: the words field labelled "Words"; **Start and End each one adjustable element** ("Start, 24.3 seconds"), swipe up for later and down for earlier with the same limits as the buttons, the visible (-) and (+) buttons also reachable ("Start earlier", "Start later"); at a limit the element reads the hint ("Starts where the line before ends"). Play this line announces nothing while it plays; its label changes to Stop.
- A Lines row: "0:24, I worked there with my sister." (no edited or hand-timed mark, decision 18). Default action plays from the line ("Plays from here"); a custom action "Edit line" next to the visible pencil; the playing row has the Selected trait; group headers have the header trait.
- The Undo line is announced when it appears and keeps its Undo button reachable until focus leaves it or 10 seconds pass.
- The pane's other controls as before: each Music row is a button ("Calm, Soft and slow", hint "Plays your take with this song.") with the Selected trait when chosen, followed by its disc ("Play Calm sample"); the removed-song band is read first when it shows; the volume slider is adjustable with words; Cover's picture and text are the elements of 8.4; Cover's style tiles say "Band style, selected" and "Outline style, Pro"; Frame's presets have the Selected trait and the preview has move and zoom actions; Trim's Start here and End here say the time in their hints.
- The overlay (captions on the picture) is hidden from VoiceOver; the Lines state and the caption blocks carry the words.
- Announcements: once when a listen starts and once when it ends; "Applied" and "Saved" are not announced (focus moving back to the tile or the row, whose value changed, says it).

### 13.3 Targets and gestures

**Drawn small, touched at 44** (decision 26, the rule written once for the whole page). CapCut's component scale draws many controls under 44 pt: 36 pt buttons, 28 to 32 pt small buttons, the compact stepper's 32 x 28 halves, tabs that are only their words, Music's sample discs, all at a 4 pt radius. **What is drawn and what is touched are two sizes**:

- Every control's touch area is at least **44 x 44 pt**, centred on what is drawn and extended past it (a `contentShape` or padding that draws nothing), never by drawing the control bigger. VoiceOver's frame is the touch area, so the cursor outlines what a finger can hit.
- **Neighbours split the gap.** Where two touch areas would overlap, each ends at the midpoint between the two drawn controls; if that leaves either under 44 in a direction, the spacing grows until it does not, so small controls sit at least 44 pt apart centre to centre. The compact stepper meets it because the value sits between (-) and (+); the value itself is not a target.
- A row's whole height and width is its target (rows are about 44 tall); a tab is 44 tall to the touch, its words' width plus 12 each side; a pane's body keeps 8 pt between a 36 pt button and anything touchable above or below it.
- The pressed state is drawn on the drawn shape, not on the touch area, so the smaller look holds while touching.
- Small text: 11 and 12 pt is allowed only for secondary words in `camText` or `camText2` (11.17 or higher on `black` and `camBg`), never in `camText3`, and never as a control's only label (a control's name is 13 pt or larger); it grows with Dynamic Type like the rest. The radius drop to 4 pt changes nothing here.
- `spec.md`'s scale table lists each drawn size; this rule gives every one of them its touch size. The shell round checks it with the Accessibility Inspector's audit ("hit region") on every pane.

Every control 44 x 44 or larger to the touch: ✕, ‹ and ✓, the Export pill (44 hit), play and full screen, the tiles, Customize's tabs (44 tall), the trim handles (44 wide hits on 14 pt handles), the b-roll handles, step buttons and the compact steppers, Cover's Crop stepper and Reset, Music's rows and sample discs, Start here and End here, trash buttons, swatches and presets.

**One honest exception: the track's blocks.** A lane is 24 pt tall, and three lanes of 44 would cost the preview 60 pt more. A block's hit area is its lane plus half the gap on each side (32 pt tall) and at least 44 pt wide, which passes WCAG 2.2's 24 pt minimum (2.5.8) but not our own 44 rule. Every block is a shortcut with a 44 pt route beside it (the tool's tile, the Lines rows, the B-Roll rows), so nothing is reachable only through a small target. The thin bars of other tools inside a pane are inert, so they need no target.

Every drag or pinch has a control alternative: the track's scrub (the adjustable element and the play button), the zoom (VoiceOver's Zoom in and Zoom out; the default zoom works without it), trim handles (Start here and End here, and the adjustable handles), a b-roll block (its row's Starts and Length), a line's edges (Start and End, which are the only way anyway), Frame (Zoom slider and move actions), Cover's text (the Size slider and its Move actions), **Cover's crop** (the zoom stepper for the pinch, a tap to centre for the drag, and VoiceOver's actions, 8.4), a Placed b-roll on the preview (VoiceOver's actions now, a visible alternative from the B-Roll slice). Frame's move has no one-finger alternative outside VoiceOver yet; Cover's tap to centre would give it one (17). Selecting the clip has the Trim tile beside the tap on the track.

### 13.4 Dynamic Type

- Panes, the summary, notes, bands and every row use the theme's `relativeTo` styles and grow; pane bodies scroll.
- At accessibility sizes: the preview with a pane drops to 28% of the height so the pane keeps room; the line editor's Start and End stack, each with its buttons either side of the value; Music's rows grow and the detail wraps, and once the list would show fewer than two rows the volume block stops being pinned and scrolls with the list; the Crop row's stepper and Reset move under the label; Frame's presets wrap to two rows; Captions' style tiles become rows; the Export sheet's buttons keep full width and the sheet grows to a scrollable large height.
- The playback row's time grows to AX1, then stays. **Lane words stay at 12 pt**: they are labels on a graphic, truncated at any size; the Lines state carries the same words at the reader's size.
- The strip's labels stop growing at the largest standard size, with the Large Content Viewer on a long press.
- The trim hint row stacks at accessibility sizes (the words above Start here and End here); Customize's tabs grow and their row scrolls sideways when they no longer fit.
- The overlay never scales (it is the video).

### 13.5 Motion

Without Reduce Motion, a pane opens as one movement: the strip cross-fades into the pane bar in place (nothing slides at the bottom edge, so the thumb's target does not move under it) while the body rises from behind the bar, the preview shrinks and the track takes its pane form (0.3 s). A state inside Captions slides its body only (0.25 s). Selecting the clip widens the track and deselecting narrows it (0.25 s); a Customize tab switches its body at once. With Reduce Motion: the strip and the bar cross-fade, bodies fade in instead of rising or sliding, resizes are instant, and every jump the track makes on its own is a cut (5.7), as are Cover's tap to centre, Reset and the re-fit after a shape change (8.4).

---

## 14. Risks

| # | Risk | Mitigation |
|---|---|---|
| R1 | **✕ read as "close and keep", in the thumb's path, and now ‹ read as "done".** Many apps use ✕ to close a panel whose changes already apply; ✕ sits at the bottom left where the first tiles were a moment before; a CapCut user has learned ✓ at the bottom right but no ✕ there. Round 3 adds a second form: **‹ in the line editor and Customize**, which iOS's Settings teaches as "back, and your change stays" | **The Undo line after every drop**, decided now (4): nothing asks, and everything dropped can come back for 5 s. ✓ is the strong control (saffron) and ✕ and ‹ quiet; the bar ignores taps for the 0.3 s it takes to appear, so a double tap on a tile never reaches ✕; VoiceOver hints say what ✕ and a dirty ‹ cost. **Line work cannot be lost to the pane's ✕**: a saved line is its own transaction, and the Undo line says "Your line fixes are kept." The XR walk watches for ‹ taps after a step and no ✓ |
| R2 | **The pane height on the XR, now with the track.** The track costs 92 to 120 pt that the ribbon did not; the body falls from 326 to about 286 with a lane | The preview gives part of it (about 34% instead of 38%); other tools' lanes fold to 6 pt inside a pane; the line editor puts Start and End side by side and is designed inside 280 pt; Cover loses its frame well (about 80 pt); Captions moves Customize to a row and may cut the switch's explanation line. The first track round measures the body on the XR and the SE |
| R3 | **Paper to dark on push.** The navigation bar changes appearance between the paper Takes page and the dark Edit page | Per-page bar appearance; a screen recording on the XR and the iPhone 13 in the shell round |
| R4 | **The app's brown tint on dark** (3.03 : 1) reaching a toggle, slider, link or a dialog's Cancel | Pin the scheme and the tint at the page's root and on every sheet; a grep and a screenshot of every sheet and alert in the shell round |
| R5 | **Creep towards an editor.** Each pane invites one more control | The six-tool list in SAYFIE.md; the B-Roll and Frame slices' own design phases decide their pane detail against REV-8 |
| R6 | **"B-Roll" is jargon** for a second-language reader | The empty state's sentence and the Free pane say what it does; the walk decides whether the label stays |
| R7 | **Times in two bases** (the trim in the original's time, everything else in the kept video's) | The selected clip is the only state that shows the original's times: the playback row's total is the original's length and the handles' VoiceOver values say "of 1:12"; the times return to the kept video's the moment the clip is deselected |
| R8 | **Live music mix on the preview** must match the export | The same `MusicMix` drives an `AVAudioMix` on the player; a device check plays the preview and the saved copy back to back |
| R9 | **The b-roll copy's size** (videos from Photos can be gigabytes) | Copy the used stretch only, at the take's resolution; Storage counts it; the free-space line |
| R10 | **Dark sheets over a dark page** | Far fewer now: only Export, the primers and the Pro sheets; each pinned dark with the `accent` tint, its surface a step lighter than the page; the rest of the editing happens in the pane, where there is no edge to lose |
| R11 | **The export's growth and its new extra tap.** Captions, music, frame and b-roll join one composition across three slices; and the Export pill puts **a sheet before every save**, one more tap than today on a plain take, with Share one level down | One layer per slice, one device check of the saved copy per slice, the order recorded once. The sheet earns its tap: the quality line and the Pro rows are seen before the export (SHR-1, 9.3), and the two named buttons are the first thing in it. If the walk shows people hunting for Save to Photos, the pill's label is the first thing to test ("Save" against "Export"), not the structure |
| R12 | **The strip's six tiles fit on the XR**, so "it scrolls" is invisible at default size | Accepted; the cut tile at larger text is the scroll cue |
| R13 | **System surfaces cannot be pinned dark** (the photo picker, the share sheet, permission dialogs) | Accepted; never replaced by a custom grid, which would need full Photos access (8.6) |
| R14 | **Shared sheets change look elsewhere** (the primers, Save to Photos, Share) | Each view takes its scheme from the caller; the shell round screenshots the speech primer from the camera (light) and from Edit (dark) |
| R15 | **A dark sheet over a dark page loses its edge** | Now only the Export sheet and the primers, all fitted and short: the surface step, the grabber, and a hairline on the top edge with Increase Contrast |
| R16 | **The CapCut look raises CapCut's expectations**: changes that apply live, a global undo. Round 4 adds a second model on purpose: trim applies on release with no ✓, every pane keeps a draft | ✓ and ✕ are the same on every pane; the Undo line covers the one moment an undo is needed, in both models; the table in 3.5 is the line we hold. Trim's hint row has no ✓ to look for, and "Trimmed." says it is done. The track's own expectations are R17 |
| R17 | **The track looks like an editor, and now one selection makes it feel like one.** With the clip selectable for trim, a CapCut user expects what follows a selection there: a clip toolbar (Split, Speed, Delete, Volume), dragging the clip to move it, a long press to reorder. He may also look for a ✓ after trimming (every pane has one), or trim by accident when a scrub starts on an end. A user who meets a dead gesture three times decides the app is broken | The selection does one thing and says so: the hint row in the summary's place ("Drag the ends of the clip to trim." with Start here and End here) is the whole toolbar, and the strip stays the six tools. Handles exist only while the clip is selected, so no scrub on an unselected clip can trim; a drag on the clip's body always scrubs; a long press does nothing. "Trimmed. / Undo" after every release answers both "is it saved?" and "I didn't mean that". A caption's timing still has its real answer one tap away (tap the block, then Start and End). **The cheapest test**: on the XR walk, ask the founder without instruction to "cut the first two seconds" and then "make the line 'with my sister' start a bit earlier", and count the dead gestures, the looks for a ✓ and any accidental trim |
| R18 | **Track performance on the XR.** A 2018 phone (A12, 3 GB) scrubbing a 30-minute 1080p take with thumbnails, three lanes and 400 caption blocks; if it stutters, the founder's first impression of Edit is "slow", and the decision to show the track permanently rests on it being smooth | The criteria in 5.6, measured in the track's own round before any pane is built on it (15); thumbnails made once at low resolution and cached in Caches; a lazy track; loose seeks while dragging and one precise seek on release; the playhead driven by the player's clock. **The round does not close until T1, T3, T5 and T7 pass.** Fallbacks in order if they do not: fewer thumbnails at the wider zooms; lane blocks drawn as one layer per lane instead of one view per block; the seek rate capped at 20 a second |
| R19 | **Hand-timed lines and the aligner.** Fitting a new listen around fixed anchors is new logic, and a bug there overlaps lines or moves a line the user set | The rule is pure and lives in `SayfieCore` (anchors in, times out, no overlap, nothing under 0.3 s), tested in the package with the edge cases of 8.2.2 before any screen uses it |
| R20 | **Two things to move on Cover's preview.** The picture (the crop) and the text both answer drag and pinch, so a pinch meant for the text can zoom the picture, and a second-language reader may not guess the rule | The start point decides and the text's box is always drawn, so the line is visible; the box's touch area has a 44 pt minimum; the Crop row's own Reset undoes a stray zoom without touching the text, and ✕ drops it all with Undo. **The cheapest test**: on the XR walk, ask "make the title bigger" and then "put your face in the middle", and count the gestures that land on the wrong thing |

---

## 15. Build order, mapped onto the rounds

Each step is one concept, checked with simulator screenshots from seeds (`-seedTakes`, `-seedCaptions`, a `-seedEdits` for trim, music, cover and b-roll, a 30-minute seeded take for the track, `-fakePro` and its Free twin), and on the XR wherever sound, listening, export, gestures or frame rate matter.

### Theme rounds (the take page round becomes the Edit page shell)

1. **The page shell.** The black page with its pinned scheme and tint, the top bar with the **Export pill**, the **Export sheet** (dark, with Quality and the two buttons, wrapping today's Save to Photos and Share flows, each primer and export view taking its scheme from the caller, R14), the preview region (no card, aspect-fit sharp picture, nothing drawn on it), the **playback row**, the summary in its place under the track's slot, the strip, where the Trim tile keeps today's trim (the built `TrimPanel`) until the track round replaces it. The other five tiles exist behind a debug flag with an empty pane for layout checks, never in a TestFlight build. More and its Delete take leave this page (the takes list has it). Device check: the push from Takes (R3), the tint (R4), the bars on iOS 18 and 27.
2. **The track, a round of its own, with trim on it.** The filmstrip with thumbnails made once and cached, the fixed centre playhead, scrub with loose and precise seeks, flings, playback driven by the player's clock, pinch zoom with its limits and default, the edge haptics, VoiceOver's adjustable element and its zoom actions, Reduce Motion. The lanes, the blocks, the music band and the cover mark drawn from seeded data with their taps opening empty panes, and the rotors over them, so the geometry and the performance are proved with everything drawn. **Trim on the track belongs here**, because it is the track's own gesture and has no pane (decision 21): the clip's selection and the Trim tile's toggle, the outline and the handles, which touch wins between a handle and a scrub (5.3), the bubble and the auto-scroll, the write on release with the settle, **the Undo line** (built here, its first use) with "Trimmed.", the hint row with Start here and End here, the original's time while selected, the handles as adjustable elements with their custom actions, the write-failed alert. This retires `TrimPanel`, the pushed trim mode and its "Discard changes?" dialog. **Device check: the 5.6 criteria on the XR with a 30-minute take** (R18), and on the XR that a drag starting on a handle never scrubs and a scrub on an unselected end never trims; the round closes only when T1, T3, T5 and T7 pass. This is the risk the whole page rests on, so it goes before any pane builds on it.
3. **The pane mechanics, proven on the Captions pane with seeded lines** (the last shell round, which opens slice 9). Open, shrink, the track's pane form (the open tool's lane reserved, the others folded thin, the clip not selectable), the pane bar with ✕ and ✓ and its tap guard, Back and Export hidden, the Undo line on a drop, the apply-failed alert, focus moves, Reduce Motion, carried by the Captions pane's simplest form: the switch and the style strip over seeded captions (`-seedCaptions`), the overlay on the preview and the caption lane. No listening and no states yet. **Captions, not Frame**, because Captions is next in the slice order (slice 9 round 4) and its pane is designed down to the words, while Frame is a later slice whose pane detail waits for its own design phase, and building it first would also pull the export's video composition forward. Captions also exercises every part of the mechanics: a draft with three parts (the switch, the style, the look), a lane reserved while the pane is open, the other lanes folding, and a ✓ that changes what the track draws.

### Slice 9, rounds 4 to 6 (Captions)

4. **Round 4: the Captions pane.** The tile and its states, the short pane on Free, the playing block in the caption lane, listening in the pane with the dark primer and every band, ✓ while listening; **the pane's state machinery** (‹, the state's name, ✓ per level, the slide) proved with **Customize** as the first state, with its CapCut tabs and the Size slider. The Subtitles design's steps 1 to 4, in the pane.
5. **Round 5a: the Lines state.** The list grouped by sentence, tap to play with the track following, the playing row, Use what I said and back, the differences summary, Undo all edits in the body, "Outside the trim". Steps 5 and 6 without the editor.
6. **Round 5b: the line editor state.** The words with the keyboard on Done, Start and End with hold-to-step and every limit of 8.2.2, the haptics, **Play this line**, Delete line, the save as its own transaction, the Undo line on ‹, the hand-timed and edited marks in the data (no chip, no clock), a caption block opening the editor from the page, the pane and Lines; and the aligner's anchors with **Better timing ready** and its count in words (R19, tested in the package first).
7. **Round 6: export with captions.** The Export sheet's Captions row, "Waiting for your captions…", "Adding captions to…", full screen, Free's PRO row. Device check: a burned-in export of a trimmed take with a hand-timed line.

### Slice 10 (Music and Cover)

8. **Music.** The pane as a list for N songs (None first, the chosen row in view), the sample discs and the one-sound rule, the pinned volume, the live mix on the preview (R8), the music lane, the tile's mark, the removed-song fallback (a pure rule in the package, tested with a catalogue that lacks the take's song), the Free short pane with samples, the Export sheet's Music row. Device check: preview against the saved copy, and a sample started while the take plays.
9. **Cover.** The pane, the still cover on the preview, the frame from the track with the mark riding the playhead, **the crop** (drag and pinch with the no-black clamp, which touch moves what, a crop per shape in the draft, the Crop row with its stepper and Reset, the tap to centre, VoiceOver's actions; the clamp and the shape change as pure rules in the package first), text and gestures with their alternatives (the Size slider shared with Customize), the Pro styles sheet, the Export sheet's Cover image row.

### The Frame slice (its own design phase first)

10. **Frame.** Presets, the canvas transform with its alternatives, the outline, Zoom, Reset; the export's video composition; captions laid out on the output frame.

### The B-Roll slice (its own design phase first)

11. **B-Roll.** The picker and the copy into the take's folder (Storage), the b-roll lane's selection, drag and handles on the track, a Placed item's drag, pinch, frame clamp and snap on the preview, placement at the playhead and the no-overlap rules, the rows with Starts and Length, Free's short pane, the export's overlay layer, and the Full and Placed layouts (decision 22) as its design phase details them.

---

## 16. Answers to the brief's five questions

**1. Save to Photos and Share: under the summary, a bottom bar above the strip, or an Export button top right? Superseded by decision 14: the Export pill top right**, opening a sheet with the quality and Pro rows above Save to Photos and Share (section 9). My round 1 and 2 answer was a named row above the strip, shown only with no pane open; the part of it that survives is "only with no pane open" (the pill hides with Back) and the named actions, now one tap in. The cost I argued (one more tap per save) is written as R11. Confidence in the sheet's content: high.

**2. A Pro tool on Free: the pane in a short form, or a sheet? The pane, short form**, unchanged. The strip behaves the same on both plans (a tap always opens a pane under the video), the teaser sits where the real tool will be, and Music's teaser can play the songs on the page. The short pane has ✕ only and Not now; it opens only on a tap (9.3), never with a lock. Confidence: high.

**3. The ribbon's colours on `camBg`, now the track's lanes. Nothing new is needed.** The filmstrip is the take's own pictures; lane blocks are `camControl` with `camText` words (13.60 : 1); the playing caption block is `accent` with `accentInk` words (8.54 : 1), the one saffron fill on the track besides the handles, so saffron there means "now" or "held"; b-roll blocks are neutral with a thumbnail and a number, so they do not compete with the playing line; the music band's hue is the founder's open choice from round 2 (mint drawn, neutral the CTO's lean), its presence carrying the meaning; the cover mark a white-stroked diamond. Not usable: `accentText` (3.03), `camText3` as text (4.41 on black), `rec`. Confidence: high on the ratios.

**4. Switching tools with unapplied changes: apply, ask, or discard? Neither: the strip is not there while a pane is open, so the question never arises**, unchanged. ✕ and ✓ are always in the pane bar; the preview plays and the track scrubs, so the user is not frozen; Back and Export leave the top bar, so no exit throws a draft away silently; ✓ and another tool is two taps. The one trap left is losing work to ✕ or ‹ (R1), which the Undo line now covers. Trim, which has no pane since round 4, never holds a draft: with the clip selected, another tile simply deselects it. Confidence: high.

**5. The preview's height with no pane: the card as `03a`, or taller? A region that fills the space left, with no card, and nothing drawn on the picture.** With no pane the region is 440 to 516 pt on the XR depending on how many lanes the take has (a portrait picture 248 to 290 pt wide, against today's 270 x 480 card), because the Save to Photos row is gone and the summary is one line. With a pane: about 304 pt (171 x 304 portrait), smaller than round 2's 340, because the track now sits above the pane (R2). Confidence: medium; the XR walk decides whether 171 pt wide is enough to judge captions, and if not, the first lever is the pane's preview share (34%), not the track.

---

## 17. Open questions for Gilfoyle

**Answered in [[cto-review]] and decisions 13 to 17** (round 2's three): the export control is the Export pill top right (the founder, decision 14); the Undo line after ✕ is built now, in the pane mechanics round (the CTO), and this round extends it to ‹; light system surfaces over the dark page are accepted (R13). From round 1: line edits are kept by their own save, not undone by the pane's ✕ (unchanged, now for the line editor's ✓); the Lines sheet's height no longer arises (Lines is a pane state); the cover mark is a diamond; the music band's colour is still the founder's.

**Answered in round 3's review** ([[cto-review]] "Round 3"): Customize as a fourth pane state, the playback row taking the picture's controls, and Cover without its frame well, all accepted.

**New, after round 4:**

1. **No Reset for trim.** With the pane gone, the whole take comes back by dragging each handle out to the take's own end (it stops there with a haptic), or with VoiceOver's "Back to the take's start / end"; the Undo line covers the last change. CapCut has no trim reset either, and the hint row stays one row. If the founder wants a visible way back, a third small button, "Whole take", fits at the right of the row and is the first thing to add (8.1, 12.5). My lean: no button until the XR walk shows someone hunting for it.
2. **Size's words.** Decision 20 says "Small to Large, the value as a word". I made the slider continuous (Cover's pinch sets the same value), with direction words at its ends, **Smaller** and **Larger**, and the value naming its band: Extra small, Small, Medium, Large, Extra large (7.15). The alternative is a stepped slider with three stops (Small, Medium, Large), which matches the words but is a segmented control in disguise and fights the pinch. The founder's word settles which.

**New, after round 5:**

1. **Where new songs come from.** Bundled in the app with each update (no new states; the app grows a few MB a song) or downloaded on demand (new states: not downloaded, downloading, offline; and a catalogue server we run, which privacy allows since nothing leaves the device, but it is a server). This decides whether a row ever needs a download glyph. My lean: bundled until the list passes about 20 songs.
2. **Tap to centre on every canvas.** Cover's tap to centre is the one-finger alternative to dragging (WCAG 2.5.7). Frame's move and a Placed b-roll have only VoiceOver's actions today. My lean: the same tap on all three canvases, one rule, decided now so the Frame and B-Roll slices start from it.

**New, with 9.1 (the captions file):**

1. **`.vtt` in release 1.** AS-7 says "a separate `.srt` file (and `.vtt`)". I offer the `.srt` alone: every place our users post (YouTube, LinkedIn, Facebook, Vimeo) takes it, and a second file asks a second-language reader "which one?". The formatter still writes both, so adding `.vtt` later is copy, not design. The founder decides whether `.vtt` ships now (then both files go into the one share sheet, never a choice) or AS-7 reads ".srt now, .vtt later".
2. **The captions file on Free.** I hide it on Free with the rest of captions (9.4). The alternative is showing it with PRO as a second reason to buy; it is the founder's pricing call, not a UX one.
