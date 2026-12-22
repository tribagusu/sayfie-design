Full-screen view UX (record 0070, after concept e): Sayfie's own full screen, drawn by the Edit page's stage so it shows what the export draws, with ✕ at the top left, a bottom band (a scrubber over the kept range, the time, play) that fades 3 seconds into playback, a tap that plays and pauses as on the page, landscape only for wide frames, a grow to open and a swipe down to close, plus XR wireframes, states, edge cases, VoiceOver and copy.

# Full screen - UX

Written by the ux-designer on 2026-10-27 from [[brief]] (`design/full-screen/brief.md`). It builds on the approved Edit page: [[ux]] (`design/edit-page/ux.md` 3.1 the playback row, 3.2, 3.3, 5.5, 5.7, 10.1, 12.1, 13) and [[spec]] (`design/edit-page/spec.md`: tokens, "Playback row", the component scale). It also builds on the B-Roll design ([[ux]] in `design/b-roll/`, section 4), on `SAYFIE.md` REV-7, AS-3 and 9.4 ("what the user made while Pro"), and on the code as built, which I only read: `PlaybackRow`, `FullScreenPlayer`, `FullScreenHandoff`, `FrameStage`, `TakePlayer`, `CaptionLook`, `CaptionMetrics`. Everything there stands; this file adds only what full screen decides. Nothing in `repo/` or in any `.pen` changed.

Contrast ratios are WCAG 2.x, computed from the token values over the worst picture (pure white) under the scrim. The script is in my scratchpad, not in the repo.

---

## 1. The user goal and the flow

**Goal.** "See it the way people will see it, big, before it leaves my phone." Dimas wants to know four things. Is my face framed right? Does the photo of the shop come in on the right word? Can the caption be read at phone size? Does it end cleanly after the last word? Then he goes back to fix something, or on to Export.

**The rule everything below follows: full screen is the preview at full size.** It draws the same layers from the same document as the page's stage (`FrameStage`): the take in its frame (black where the video does not cover the frame), the b-roll item on at that time, and the caption on top. It also plays the music mixed under the voice (ux 3.2, R8). While a pane is open, that means the pane's draft, as on the preview. Two differences from the stage:

- **No editing aids.** Frame's thirds, a Placed item's selection box and the dashed empty-area outline are never drawn. The frame's outline shows only with the controls (decision 2).
- **Every layer the export has.** B-roll is drawn even when full screen opens from the Frame pane, whose preview leaves b-roll out (b-roll ux 4).

On Free it draws the frame and nothing that is Pro: no captions, no b-roll, no music (9.4).

**The flow.** The story of the b-roll design: Take 4, portrait, 1:10 kept, captions on (Banner), B-roll 1 (a coffee photo, Full, 0:12 to 0:17), Pro.

| # | What Dimas does | What he sees |
|---|---|---|
| 1 | On the Edit page, playing at 0:10, taps full screen (the right of the playback row) | The picture grows from the stage to fill the screen, black around it. The voice carries on without a break. ✕ is at the top left; the scrubber, "0:10 / 1:10" and Pause are at the bottom |
| 2 | Watches | After 3 seconds the controls fade and only the video is on screen. At 0:12 the coffee photo covers the frame, with the caption on top |
| 3 | Taps the picture at 0:24 | It pauses and the controls come back. The caption "I worked there with my sister." stays clear above them |
| 4 | Drags the scrubber back to 0:11 | The picture follows the finger, inside the kept range only; the time reads 0:11 |
| 5 | Taps the picture (or Play) | It plays, and 3 seconds later the controls fade |
| 6 | Lets it run to the end | It holds on the last frame; the controls come back with Play again |
| 7 | Swipes down (or taps ✕) | The picture shrinks back into the stage. The page is at the same time and in the same playing state he left full screen in |

With a 16:9 frame he can turn the phone at step 2, and full screen turns with it (decision 4).

**The controls' states.** With VoiceOver or Switch Control running, "Playing, shown" never moves to "Playing, hidden".

```mermaid
stateDiagram-v2
    [*] --> PausedShown: open from a paused page
    [*] --> PlayingShown: open from a playing page
    PlayingShown --> PlayingHidden: 3 s with no touch
    PlayingShown --> PausedShown: tap the picture, Pause, Magic Tap
    PlayingHidden --> PausedShown: tap the picture, Magic Tap, an interruption
    PausedShown --> PlayingShown: tap the picture, Play, Magic Tap
    PlayingShown --> EndShown: reaches the kept end
    PlayingHidden --> EndShown: reaches the kept end
    EndShown --> PlayingShown: tap the picture, Play again (from the kept start)
    PausedShown --> [*]: ✕, swipe down, escape
    PlayingShown --> [*]: ✕, swipe down, escape
    PlayingHidden --> [*]: swipe down, escape
    EndShown --> [*]: ✕, swipe down, escape
```

---

## 2. Decisions

### Decision 1: the layout in portrait

**Recommendation: fit the output frame to the screen minus the notch's inset (the top, in portrait), centre it on the screen, on black.** The status bar is hidden for the whole visit, and the home indicator hides with the controls. The picture has no corner radius, and no outline while the controls are hidden.

| Frame | Picture on the XR, portrait | Where (y) |
|---|---|---|
| 9:16 (a portrait take's Original) | 414 x 736 | 80 to 816 |
| 1:1 | 414 x 414 | 241 to 655 |
| 16:9 (a portrait take framed wide) | 414 x 233 | 332 to 564 |

The 9:16 frame is width-bound on every iPhone with a notch or a Dynamic Island, so it never reaches the notch, the island, the rounded corners or the home indicator. On a 667 pt home-button iPhone (a 9:16 screen) it fills the screen. With the status bar hidden, nothing is drawn over it.

Why:

- **Largest, centred**: while it plays there are no controls, so the picture sits where the eye expects a video. On the XR the 9:16 frame has about twice the area of the page's largest stage picture (295 x 524).
- **Status bar hidden**: the clock and battery would be the only things on screen that are not the video.
- **Home indicator** (iOS's auto-hide): it fades with the controls and comes back with them. The home gesture is never deferred.

Rejected: **fitting the picture above a band reserved for always-visible controls.** On the XR the 9:16 frame would lose only 6 pt of width, but on a 393 pt iPhone it loses 4% and on a 667 pt home-button iPhone 13%. It would also sit off-centre for the whole watch to save a fade the controls do anyway.

### Decision 2: the controls

**Recommendation: three controls and the time, nothing else.**

- **✕ Close**, top left: a 44 pt target at x 16, y 48 on the XR, drawn as a 15 pt `xmark` in `camText` on a 32 pt `scrim` disc so it holds over any picture. It overlaps the 9:16 frame's top by 6 pt, inside the caption's top margin.
- **The scrubber**, a full-width row at the bottom (16 pt gutters), 44 pt tall. **The whole row is the target**: a touch anywhere on it moves the knob there and drags from there.
  - It runs over **the kept range only** (REV-7): its start is the first kept frame and its end the last. The cut ends do not exist here.
  - While the finger is down, the picture follows it (the page's seek policy, ux 5.6 T9). Playback pauses during the drag and resumes on release if it was playing.
  - A light haptic at the kept start and end, as the track (ux 5.7).
  - Drawn as the page's slider (spec: rail 2, knob 18), with **the knob and the played part in `camText`** and the rest of the rail white 30%.
- **The playback row** under the scrubber, the page's row in its place. **The time** is at the left: "0:24 / 1:10", the kept length, tabular, read as on the page. **Play or pause** is centred (44 pt target, a larger glyph than the page's 20; the ui-designer sizes it). Where the page has full screen at the right, there is nothing, because ✕ closes.
- **The frame's outline.** The page's 1 pt `camText3` line round a frame that is not Original shows with the controls and goes with them. So the frame's edge can be judged while paused, and nothing is drawn while playing.

**The band.** The scrubber row and the playback row together are 88 pt, sitting on the bottom of the safe area (XR portrait: 774 to 862). Behind them is `scrim` (black 55%), from the band's top edge to the screen's bottom, fading in over 24 pt above the band. **The time is all `camText`** (the position SemiBold, " / 1:10" Medium): over a white picture under the scrim, `camText2` falls to 3.66 : 1 (section 7).

**Where the controls sit against the caption.** `CaptionMetrics` lays a portrait caption out inside the frame between 6% margins, and the default Position (93%) puts its bottom edge about 11% of the frame above the frame's bottom. On the XR the band overlaps the 9:16 frame by 42 pt, which is inside its 44 pt bottom margin. So **in portrait the controls never cover a caption, at any Position.** The default caption (about 685 to 732 for one Banner row, 651 to 732 for two) is 42 pt clear of the band. With 1:1 and 16:9 frames, the band and ✕ sit on black. Landscape is the exception (decision 4).

Why:

- **It is the page's playback row, grown up.** The time is at the left and play in the centre, where the thumb found them on the page. The scrubber is what full screen adds, because the track stays on the page.
- **✕ at the top left** is where the system player put it in every build he has walked, and where the app's own Edit page closes (its ✕ "Close", record 0060). It is also the most widely read glyph for a reader whose first language is not English. The thumb's way out is the swipe down (decision 5).
- **The whole row is the target** because a knob is small to catch over a moving picture.
- **White, not saffron, for the knob and the played part.** Over a white picture under the scrim, white holds 4.76 : 1 and saffron 2.57 : 1. What shows the state must hold 3 : 1 (ux 13.1).

**Not in this version:**

- **±10 s buttons.** One drag reaches any moment. Two more targets beside play would crowd the thumb's row, and the page has none either.
- **AirPlay.** AirPlay hands the player's video to the TV, but the frame, the b-roll and the captions are drawn by Sayfie's view on the phone. The TV would show the bare take, which is not what will export. Screen Mirroring (Control Center) still works and shows exactly the phone's screen.
- **Speed.** Full screen is for judging how the video looks and sounds to viewers. A faster or slower play misjudges the pace of his speech, and the export has no speed.
- **Picture in picture.** It floats the player's video alone, without the frame, b-roll or captions (the AirPlay reason). Nothing in Sayfie needs the take playing over another app.
- **Pinch or double tap to zoom to fill.** It would crop what will export; full screen shows true scale.
- **Export, Share, the take's name.** Full screen is for looking. Export is one ✕ away.

Rejected:

- **An exit-full-screen glyph at the playback row's right** (where the page's button is). It would make one control group instead of two, closer to the thumb. But inward arrows say "smaller", not "close", to a reader who has not met them. The swipe down already gives the thumb its way out.
- **The time split at both ends of the scrubber.** The page reads "0:24 / 1:10" in one place, so the same words in the same place need no learning.

### Decision 3: showing and hiding the controls

**Recommendation: a tap on the picture plays and pauses, as on the page (ux 3.1).**

- **When the controls show**: whenever it is paused or at the end.
- **While it plays**: they fade 3 seconds after the last touch, and a tap brings them back and pauses.
- **Touches**: a touch on a control restarts the 3 seconds, and a held scrubber keeps them up.
- **"The picture"** is the whole screen outside the controls, black included, so the target is never small.
- **The fade**: 0.25 s in and out. It is a fade, not a movement, so Reduce Motion keeps it.
- **On opening** the controls show, playing or not, so the first thing seen is where ✕ is.
- **With VoiceOver or Switch Control running, the controls never hide**: they are reachable because they are there. Turning either on while the controls are hidden shows them at once.

Why:

- **A tap means one thing in the whole Edit page.** The page's preview plays and pauses on a tap, and so do TikTok and YouTube Shorts, where his viewers will see this video. Full screen behaves like what it previews.
- **There is no mode where a tap shows the controls while playback goes on**, so he never taps and wonders whether it paused.
- **The controls are needed while paused** (to scrub, to close, to read the time); while it plays, he needs them for a few seconds at most.

**The cost, accepted.** In landscape with a 16:9 frame there is no clean paused frame: the band covers the default caption while paused (decision 4). In portrait the band sits in the caption margin, so a paused frame is clean where it matters. The caption is judged at true scale while playing, which is how people will see it.

Rejected:

- **A tap shows and hides the controls, and play is only on its button** (the system player, YouTube). It gives a clean paused frame in landscape, but a tap would mean one thing on the page and another in full screen, one screen apart. Open question 9.1, because it differs from the system player he has walked.
- **Controls that never hide.** Something would be on the picture while the take plays, which is what full screen exists to avoid.

### Decision 4: landscape

**Recommendation: full screen turns with the phone only when the frame is wider than tall** (16:9, or Original of a landscape take). 9:16 and 1:1 frames stay portrait, whatever the phone does. The Edit page stays portrait. With Portrait Orientation Lock on, nothing turns (iOS's rule, respected).

**On the XR (896 x 414):**

- **The picture**: the 16:9 frame takes the full height, 736 x 414, centred (x 80 to 816), clear of the notch's side inset (48). It runs under the home indicator's inset, and the indicator hides with the controls.
- **The controls** are the same, in the same arrangement. ✕ is at the top left of the safe area, over the picture's corner on its disc. The band (scrubber, then time and play centred) spans the safe area's width (x 64 to 832) at its bottom (y 305 to 393), over the scrim.
- **Turning the phone while open** keeps the time, the playing state and whether the controls show. The system animates the turn, and Reduce Motion makes it a cross-fade.
- **The cost**: while the band shows, it covers the frame's bottom 109 pt (26%), including the default caption (326 to 370). It shows only while paused or for 3 seconds after a touch (decision 3).

Why:

- **Size.** On the XR a 16:9 frame is 414 x 233 in portrait and 736 x 414 in landscape, 3.2 times the area. A 9:16 frame would shrink from 414 x 736 to 233 x 414, and 1:1 stays 414 x 414, so turning those gains nothing.
- **Turning the phone is the gesture everyone already uses for a wide video**: nothing to learn, no button.
- **One arrangement in both orientations**: the same rows in the same order, only wider.

Rejected:

- **Turning every frame** (the system player today): a 9:16 take turned by accident drops to a third of its size.
- **Opening a wide frame in landscape at once**, even held upright and with the lock on (YouTube's model). The picture would show sideways in his hand until he turns the phone, overriding a lock he set. Open question 9.2.
- **One row in landscape** (play, time, scrubber in a line, 44 pt). It covers half as much, but still covers the default caption (the row would be 349 to 393), and the controls would change places when the phone turns.
- **A "turn your phone" hint** for a wide frame in portrait: words on a view that should have none, for a gesture everyone knows.

### Decision 5: opening and closing

**Opening** (the full-screen button at the right of the playback row, in every page state where it is enabled):

- **Time and state.** It opens at the page's time, playing if the page was playing, paused if not. **The sound carries on with no gap and no repeat**, with the music in its mix. From a cut end (the clip selected for trim and the playhead outside the kept range), it opens at the kept start.
- **Motion.** The picture grows from where it sits on the stage to its full-screen place while the black fades in around it (0.3 s, ease out), and the controls fade in at the end. With Reduce Motion it is a cross-fade (0.2 s) with no growth.
- **The page under it keeps everything**: a pane and its draft, a Captions state, the selected clip, the track's zoom. Opening full screen applies nothing and drops nothing.
- **VoiceOver**: focus moves to Play or Pause.

**Closing** (✕, a swipe down on the picture, or the VoiceOver escape gesture):

- **Time and state.** The page comes back at full screen's time and in the playing state at the moment of closing. A swipe down while playing returns playing; ✕ after a tap returns paused. After the end, the page is at the kept end and its play starts from the kept start, as it does now (`TakePlayer.play`).
- **The swipe down.** The picture follows the finger down and shrinks a little (to about 90% at 200 pt), and the black fades to show the page. Released past 100 pt, or with a fast flick, it closes into the stage; otherwise it springs back. It starts anywhere on the picture, not on the band while the band shows. With Reduce Motion the picture does not follow, and a swipe of 100 pt closes with the cross-fade.
- **Motion.** The reverse of opening: the picture shrinks into the stage. Closing in landscape always cross-fades, because the page is portrait and there is no place to shrink into.
- **VoiceOver**: focus returns to the Full screen button.

Why:

- **Same moment, same state**: the brief asks for it, and the system player does it today (`FullScreenHandoff`).
- **The grow ties the big picture to the small one**: he sees it is the same video, larger. If the grow costs a hitch or a second player, the cross-fade is fine for everyone.
- **The swipe down is the thumb's way out**, since ✕ is at the top. The system player and Photos close the same way.
- **The page keeps its state because full screen is a look, not a step**: trim, check big, trim again.

Rejected:

- **Opening full screen ends the clip selection or closes a pane** (as Back and Export end the selection, ux 3.3). Back and Export leave the page, but full screen only looks at it, and trimming is where a big look in between helps most.
- **No swipe down.** ✕ alone is a stretch on a 6.1-inch phone held in one hand.

### Decision 6: the states

| State | Picture | Controls | Note |
|---|---|---|---|
| **Loading** (first frame not decoded) | Black, at the frame's shape; a white spinner centred in it after 0.5 s | Shown. ✕ works; play and the scrubber are disabled; the time reads | Full screen opens only once the page has its first frame (its button is disabled before, ux 10.1). So this shows only if a seek or a new player must decode first |
| **Playing** | The video | Hidden 3 s after the last touch | Nothing but the video on screen |
| **Paused** | The video | Shown, Play | The frame's outline shows if the frame is not Original |
| **At the kept end** | **The last frame, held** | Shown. The centre glyph becomes **Play again** (`arrow.counterclockwise`), and the time reads "1:10 / 1:10" | A tap on the picture or Play again plays from the kept start. It never loops |
| **Nothing applied** | The take, Original, full width | As above, no outline | Nothing differs and nothing is said |
| **Free** | The frame; no captions, no b-roll, no music | As above | No PRO mark and no Pro words here. The tiles and the Export sheet already say it (9.3, 9.4) |
| **Couldn't play** (it stops decoding while open) | "Couldn't play this take. Its video file can't be read." centred in the frame, Jakarta Medium 15 `camText2` on black | ✕ only | On close the page shows its own state (ux 10.1) |
| **VoiceOver or Switch Control** | As above | Never hide | Section 5 |

**Why hold the last frame rather than rewind, as the page does.** The last second is part of the check: did the trim cut the last word, is the last caption up long enough, does the b-roll end where he wanted? A rewind to the first frame hides it the moment it ends. The page can keep its rewind, because its track shows where the playhead is. Today's `TakePlayer` rewinds at the end; full screen needs that off (question 9.4).

---

## 3. Wireframes (XR, 414 x 896 pt)

The story of section 1. `:::` is b-roll, `[ ]` a Banner caption, `(✕)` the close disc, `━●─` the scrubber (played part, knob, rest), `...` the scrim's fade.

### 3.1 Portrait, playing, controls hidden (F1)

```
 y    0 +--------------------------------+
        |                                |  status bar hidden: black
     80 |::::::::::::::::::::::::::::::::|  9:16 frame, 414 x 736
        |::::::::::::::::::::::::::::::::|  B-roll 1, the coffee photo,
        |::::::::::  coffee  ::::::::::::|  Full, at 0:14
        |::::::::::  photo   ::::::::::::|
        |::::::::::::::::::::::::::::::::|
        |::::::::::::::::::::::::::::::::|
        |::::::::::::::::::::::::::::::::|
        |::::::::::::::::::::::::::::::::|
    685 |::::[ and this is our shop. ]:::|  caption over the b-roll
    816 |::::::::::::::::::::::::::::::::|
        |                                |  home indicator hidden
    896 +--------------------------------+
```

Nothing else is on the screen: no ✕, no time, no outline, no status bar.

### 3.2 Portrait, paused, controls shown (F2)

```
 y    0 +--------------------------------+
        |                                |  status bar hidden
     48 | (✕)                            |  Close: 44 target at x 16
     80 |--------------------------------|  frame top (9:16, 414 x 736)
        |                                |
        |                                |
        |             (face)             |
        |                                |
        |                                |
        |                                |
    651 |   [ I worked there with my ]   |  caption, Banner, Position 93%
    732 |   [ sister.                ]   |  42 pt clear of the band
    750 |................................|  scrim fades in (24)
    774 | ━━━━━━━━━━━●────────────────── |  scrubber, kept range only, 44
    816 |--------------------------------|  frame bottom, inside the band
    818 | 0:24 / 1:10      (▶)           |  time, play centred, 44
    862 |             ────               |  home indicator, shown
    896 +--------------------------------+
```

### 3.3 Portrait, a 16:9 frame, paused (F3)

Frame 16:9 on the portrait take, the video at Fit (black either side of it inside the frame).

```
 y    0 +--------------------------------+
     48 | (✕)                            |  on black
        |                                |
    332 |┌──────────────────────────────┐|  16:9 frame, 414 x 233; its
        |│          ▐ face ▌            │|  1 pt outline shows with the
        |│ [ I worked there with my ]   │|  controls only (top and bottom
    564 |└──────────────────────────────┘|  edges; the sides are the screen's)
        |                                |
    774 | ━━━━━━━━━━━●────────────────── |  the band sits on black
    818 | 0:24 / 1:10      (▶)           |
    862 |             ────               |
    896 +--------------------------------+
```

Turning the phone gives 3.4.

### 3.4 Landscape, a 16:9 frame (F4a playing, F4b paused)

```
 F4a, playing, controls hidden
      x 0    80                                                  816   896
 y    0 +-----+---------------------------------------------------+-----+
        |     |                                                   |     |
        |notch|                     (face)                        |     |
        |side |                                                   |     |
        |     |                                                   |     |
    326 |     |          [ I worked there with my sister. ]       |     |
    370 |     |                                                   |     |
    414 +-----+---------------------------------------------------+-----+

 F4b, paused, controls shown
      x 0    80                                                  816   896
 y    0 +-----+---------------------------------------------------+-----+
        |   (✕)                                                   |     |
        |     |                     (face)                        |     |
        |     |                                                   |     |
    281 |     |...................................................|     |
    305 |   ━━━━━━━━━━━━━━━━━━━━━━━●─────────────────────────────────   |
    349 |   0:24 / 1:10                (▶)                              |
    393 |     |                       ────                        |     |
    414 +-----+---------------------------------------------------+-----+
```

In F4b the caption (326 to 370) is under the band. The band spans the safe area (x 64 to 832), ✕ sits at x 56, y 8.

### 3.5 At the end (F5)

As F2 with the knob at the kept end and Play again in the centre:

```
    774 | ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━● |  knob at the kept end
    818 | 1:10 / 1:10      (↻)           |  Play again
```

### 3.6 Loading (F6) and couldn't play (F7)

```
 F6 loading                            F7 couldn't play
 +--------------------------------+    +--------------------------------+
 | (✕)                            |    | (✕)                            |
 |--------------------------------|    |                                |
 |                                |    |                                |
 |              ( ◌ )             |    |  Couldn't play this take. Its  |
 |                                |    |  video file can't be read.     |
 |--------------------------------|    |                                |
 | ───────────────────────────────|    |                                |
 | 0:24 / 1:10      (▶)  disabled |    |   (no scrubber, no play)       |
 +--------------------------------+    +--------------------------------+
```

---

## 4. Edge cases

Picked by severity, not exhaustively.

| Severity | Case | What happens | Why |
|---|---|---|---|
| High | **Opened from inside a pane** | It shows the pane's draft, as the preview does, without editing aids. From the Frame pane it draws b-roll too. The pane, its draft and its state are unchanged on return | Full screen answers "what will this look like", and a pane is where that question comes up |
| High | **Opened with the clip selected and the playhead in a cut end** | Opens at the kept start; the selection stays. On return the page reads the original's time again (ux 8.1) | The cut ends are not in the export; check big between two trims |
| High | **A call, Siri, the app sent away, the phone locked, AirPods taken out** | It pauses, the controls show and full screen stays open. Back in the app it is where it was, paused | As the page (`scenePhase`); nothing to find again |
| High | **VoiceOver or Switch Control turned on while the controls are hidden** | They show at once and stay | Never hidden from someone who cannot see where to tap |
| High | **The video stops decoding while open** | The "Couldn't play" state with ✕ (decision 6) | There is always a way out |
| Medium | **Music on the take** | Plays mixed at its volume, as on the page (R8). On Free it does not play | The export's sound, not only its picture |
| Medium | **A wide frame with Portrait Orientation Lock on** | It stays portrait at 414 x 233, still larger than the page's 374 x 210. No prompt | His lock, his choice |
| Medium | **Captions applied while the listen still runs** | Lines appear in full screen as they arrive, as on the preview | The same document as the stage |
| Medium | **A b-roll picture not decoded yet after a jump** | The take shows until it is, as on the stage; the stage decodes the next items ahead, at full screen's size | `FrameStage` already does this at the page's size |
| Medium | **A 30-minute take** | The scrubber moves about 4.7 s per point on the XR. For an exact moment he uses the page's track; VoiceOver steps 5 s | Full screen is for looking, the track for placing |
| Medium | **The Cover pane open** | The full-screen button is disabled, as play is there (spec "Playback row"), because that pane's preview is the still cover. **A change from the build**, where it opens | A video opened from a still-editing pane breaks the pane's model |
| Medium | **Turning the phone during a scrub** | The scrub ends where the finger was, then the view turns | |
| Low | **An AirPlay or Bluetooth speaker, or Screen Mirroring** | Sound goes to the speaker, and mirroring shows exactly the phone's screen. The player never hands its video to AirPlay | AirPlay video would show the bare take (decision 2) |
| Low | **Pro ends while full screen is open** | What it shows does not change until it closes | Never change a picture under his eyes |
| Low | **A very short take (under 3 s)** | The same; it may end before the controls fade, and the end shows them anyway. VoiceOver steps 1 s | |
| Low | **The button tapped twice, or ✕ during the grow** | One opening. ✕ during the grow closes from where it is | |

---

## 5. VoiceOver

| Element | Label, value, traits | Actions and hints |
|---|---|---|
| Full screen (on the page) | "Full screen", button | Hint "Shows your video at full size, as it will be exported." Disabled in Cover |
| ✕ | "Close", button | |
| The scrubber | "Position", adjustable. Value "24 seconds of 1 minute 10 seconds" (`PlaybackClock.spoken`, the page's words), updates frequently | Swipe up or down moves 5 seconds (1 second on takes under 30 seconds), as the track (ux 5.5); it stops at the kept start and end |
| The visible time | Hidden | The scrubber's value says it, so it is never read twice |
| Play / Pause / Play again | Button, the label by state | |
| The picture and its caption | Hidden, as the closed stage and the caption overlay are (ux 13.2) | **Magic Tap** plays and pauses; the **escape gesture** closes |
| The loading spinner | "Loading" | |
| The couldn't-play message | Static text, after Close | |

- **Order**: Close, Position, then Play (or Pause or Play again), in both orientations.
- **Opening** moves focus to Play or Pause; **closing** returns it to the page's Full screen button.
- **The controls never hide** while VoiceOver runs (decision 3).
- **No announcements**: the controls' labels carry the state, and nothing is said on pausing, at the end or on turning.

---

## 6. Copy

Status as in ux 12. Full screen has almost no words: the time and one error.

| String | Status | Reason |
|---|---|---|
| Full screen (VoiceOver, the page's button) | Kept | |
| Shows your video at full size, as it will be exported. (its hint) | New | Says what full screen is for: the export's look |
| Close (VoiceOver, ✕) | Kept | The Edit page's ✕ uses the same word |
| Play / Pause | Kept | |
| Play again | New | The end state's button, holding the last frame |
| Position (VoiceOver, the scrubber) | New | Plain English for the scrubber |
| 0:24 / 1:10 and "24 seconds of 1 minute 10 seconds" | Kept | `PlaybackClock`, as the page |
| Couldn't play this take. Its video file can't be read. | Kept | ux 12.1, the page's words |
| Loading | System | The spinner's own label |

---

## 7. Accessibility notes

- **Contrast** over a pure white picture under `scrim` (black 55%), the worst case. Over black every pair is as on the page (ux 13.1).
  - `camText` (the time, ✕, play, the knob and the played part): **4.76 : 1**, passes AA for text.
  - `camText2` falls to 3.66 and `accent` to 2.57 there, so neither is used in the band (decision 2).
  - The rail's unplayed part (white 30%) is 1.75. It is not the cue: the knob and the played part carry the position.
  - In portrait the playback row sits under the 9:16 frame, on black (21.00); only the scrubber row is over the picture.
- **Targets**: ✕ 44 x 44, the scrubber's whole row (382 x 44 in portrait), play 44 x 44 (ux 13.3). A touch in the band that misses a control does nothing while the band shows.
- **Dynamic Type**: the time grows to AX1, then stays, as the page (ux 13.4). The glyph controls keep their size, and the Large Content Viewer shows ✕ and play on a long press. The caption never scales (it is the video).
- **Reduce Motion**: the open and close are cross-fades, the swipe down does not move the picture, and the controls' fade stays (decisions 3 and 5).
- **Haptics**: light at the kept start and end while scrubbing; nothing else.
- **No timing trap**: the controls hide only while playing, never while paused, never with VoiceOver or Switch Control, and a tap anywhere brings them back.

---

## 8. For the ui-designer

A new `design/full-screen/full-screen.pen` (read `edit-page.pen` and `b-roll.pen`, never edit them), the story of section 1, exported to `design/full-screen/exports/`:

1. **F1** Portrait, playing, controls hidden: 0:14, the coffee photo over the frame, the caption on it (3.1).
2. **F2** Portrait, paused at 0:24, controls shown: the Banner caption clear of the band (3.2).
3. **F3** Portrait, Frame 16:9 at Fit, paused: the outline, the band on black (3.3).
4. **F4a / F4b** Landscape, 16:9, playing then paused: the band over the picture and the caption (3.4).
5. **F5** At the end: Play again, the knob at the end (3.5).
6. **F6 / F7** Loading and couldn't play (3.6).

On the board: the band at portrait and landscape widths; ✕ on its disc over a white and a dark picture; the scrubber idle, held and disabled; the play, pause and play-again glyphs; and three frames of the grow (the page, halfway, full screen). Free is F2 without the caption, a note, not a screen. Measure the band against the caption margin on a 393 pt iPhone too: there it may touch a caption set at Position 100% by a few points.

---

## 9. Open questions

1. **For the founder: what a tap on the picture does.** I recommend **play and pause**, as on the page and in TikTok and YouTube Shorts, with the controls shown while paused (decision 3). The alternative is the system player's and YouTube's: a tap shows the controls, and play is only on its button. That gives a clean paused frame in landscape, but a tap would mean different things one screen apart, and it is what he walked in the builds so far.
2. **For the founder: landscape.** I recommend that **a wide frame turns when he turns the phone** and nothing else turns (decision 4). The alternative is YouTube's: a wide frame opens in landscape at once, even held upright and with the lock on. It is always bigger, but the picture shows sideways until he turns, against his lock.
3. **For Gilfoyle: the Edit page's orientation.** Nothing locks the page to portrait today. The target allows landscape on iPhone (`INFOPLIST_KEY_UISupportedInterfaceOrientations_iPhone`), no view limits its orientations, and the camera reacts to the compact size class. So the page turns with the phone unless the lock is on (read in the code, not seen on a device). Decision 4 needs the page held in portrait, with full screen allowed to turn only for wide frames.
4. **For Gilfoyle: one player or two.** The ux needs the sound to carry on without a gap across opening and closing, the music in its mix, the kept range only, and the last frame held at the end. Full screen covers the page, so reusing the page's `TakePlayer` gives all of that with no handoff, provided two things are off while full screen is up: `reachesCutEnds` and the rewind at the end (`rewindsAtEnd`). A second player (today's `FullScreenHandoff`) also works if it gets the music mix and holds at the end.

Related: [[brief]], [[ux]], [[spec]], [[cto-review]], [[decisions]].
