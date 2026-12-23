UX plan for the Subtitles page of slice 9: the user goal, the flow from the take page to the export, ASCII wireframes of every state, the full state list, the copy for every string, the edge cases, accessibility, risks, the build order and answers to the brief's five questions.

# Subtitles - UX

Written by the ux-designer on 2026-10-16 from [[brief]] (`design/subtitles/brief.md`), in the founder's absence. Related: [[SAYFIE]] (`repo/sayfie-dev-progress/docs/SAYFIE.md` 8.11, 8.12, 8.13, 9, 10.1), [[0059-auto-subtitles-the-audit]] (`sayfie-app`, branch `slice-9-audit`), the theme's [[ux]] and [[spec]] and [[cto-review]] in `design/theme/` (the design system this page uses as given), [[context]], [[product]], [[brand]]. The ui-designer's `spec.md` and `exports/` in this folder turn this into screens.

Read for this plan, nothing changed in `repo/`: the prototype's `SubtitlesView.swift`, `SubtitleModel.swift`, `Model/Subtitles.swift`, `App/Theme.swift` (the `cam*` tokens) and `FINDINGS.md` (8.12, 9, "Subtitle timing", the export notes); in `sayfie-app` (branch `split-take-final-4`) `TakeView`, `TakeView+Sheets`, `PlayerCard`, `PlayerCardShape`, `FullScreenPlayer`, `TakePlayer`, `SaveToPhotosView`, `SharePrepareView`, `PhotosPrimerView`, `PermissionPrimerView`, `Permissions/`, `ExportWords`, `PrivacyPromise`, `ClipJoin`, `SchemaV8.Take`, the project's speech usage string, and `SpeechPrimerView` as it was before `ba3159f`.

Contrast ratios are WCAG 2.x, computed from the token hex values (script in my scratchpad, not in the repo).

**Measured facts this plan uses** (the B1 probe on the XR, iOS 18, given by Gilfoyle): the recognizer hears a saved take at about 0.07x realtime (1 min of audio in 4.9 s, 10 min in 42 s, 30 min in 129 s), the first piece is ready after 2.4 s, memory 47 MB, no thermal warm-up. So Take 4 (1:12) listens in about 5 to 6 seconds. Listening is short for an ordinary take, but it still has to be a real state, and it has to survive leaving the page and a background trip, because a 30-minute take listens for over two minutes.

---

## 1. The user goal

Dimas finished Take 4 and wants it to work for people who scroll with the sound off, and for viewers who find his accent hard to follow. He wants:

1. **Subtitles that are right without typing them.** Every word spelled as in his script, timed to his voice.
2. **A look that suits the platform** he posts to, chosen from three ready styles, with a few knobs if he cares.
3. **A quick check and a fix** where a line is late or he ad-libbed.
4. **No surprise at the end.** He knows before he starts that it is Pro, and when he saves or shares, the subtitles are in the video.

What the page must not do: make him wait without saying why, make him read timing numbers to check timing (the video is the check), lose his fixes, or send his voice anywhere.

---

## 2. The flow, step by step (the brief's story)

Take 4 of "Our Coffee Story": a Split take of eight sentences, 1:12 long, Pro (Welcome Month), first time on any Subtitles page.

| # | Where | What Dimas does | What he sees |
|---|---|---|---|
| 1 | Take page | Taps **Subtitles** (the row under Save to Photos and Share, state "Off") | The Subtitles page is pushed: the player card, paused on the first frame |
| 2 | Primer sheet (first listen ever) | Reads it, taps **Allow speech recognition** | The system's speech permission dialog over the sheet |
| 3 | System dialog | Taps Allow | The sheet closes by itself and listening starts on the page |
| 4 | Page, listening | Waits about 5 s (he can play the video meanwhile) | "Listening to your take", a bar, the percent, "On this iPhone. Your voice never leaves it."; at the end, for a moment, "Matching your words to the script…" |
| 5 | Page, ready | Nothing: the lines appear all at once | The card shows the subtitles in Spotlight, Saffron on the spoken word, exactly as they will export. The switch "Subtitles on this take" is on. The lines, grouped "Sentence 1" to "Sentence 8". Save in the bar is enabled (nothing is saved yet). VoiceOver hears "Subtitles ready. 19 lines." |
| 6 | Page | Taps play on the card and watches it through | The line playing is marked in the list, which follows the video |
| 7 | Page | Taps the **Banner** tile in the style strip | The card shows Banner at once; if no line is on screen, the video jumps to the nearest line so the change shows |
| 8 | Customize sheet | Taps **Customize**, the Layout tab, drags **Position** up a little, taps Done | A dark sheet over the bottom half; the card stays in sight above it and moves the subtitle as he drags |
| 9 | Page | Sees that "with my sister" in sentence 3 appears late; taps the pencil on that line | The line editor sheet: "Line at 0:24", the words, Starts and Ends |
| 10 | Line editor | Taps **minus** on Starts three times (0:24.6 to 0:24.3), taps **Play line**, then **Save** | The card replays the line with the new start; back on the page the line carries "Edited" |
| 11 | Page | Taps **Save** in the bar | The page pops back to the take page |
| 12 | Take page | | The card now shows the subtitles over the video (AS-3). The row says "On · Banner" |
| 13 | Save to Photos sheet | Taps **Save to Photos** | A short first step, because the take has subtitles: "1080p" and "Subtitles" with its switch on, and **Save to Photos**. He taps it: "Adding subtitles to the 1080p copy…" with progress, then the familiar "Saved to Photos" question |
| 14 | Share | Taps Share later | The same first step with **Share**, then the system share sheet |

On the free plan (no Welcome Month, no Pro), step 1 opens the sheet "Subtitles are part of Pro" instead, and nothing listens. A take that got subtitles while Pro shows them nowhere on Free, and the export first step shows "Subtitles" off with PRO (section 6, "Pro ends").

### Flow diagram

```mermaid
flowchart TD
    T[Take page: Subtitles row] -->|Free| P[Sheet: Subtitles are part of Pro]
    T -->|Pro, first listen ever| PR[Primer sheet]
    T -->|Pro, already listened| R[Page: ready]
    T -->|Pro, listening elsewhere| L
    PR -->|Allow, then system Allow| L[Page: listening]
    PR -->|Not yet| E1[Page: estimated, Listen now]
    PR -->|System Don't Allow| E2[Page: estimated, Open Settings]
    L --> M[Matching your words]
    M --> R
    L -->|stopped| F[Page: Couldn't listen, Try again]
    M -->|no speech| N[Page: No words were heard]
    R --> C[Customize sheet] --> R
    R --> ED[Line editor sheet] --> R
    R -->|Save| T2[Take page: On · Banner]
    R -->|Back with changes| D{Keep your changes?}
    D -->|Save subtitles| T2
    D -->|Discard changes| T
    T2 --> X[Save to Photos or Share: first step with Subtitles switch]
    X --> Y[Adding subtitles to the 1080p copy…]
```

---

## 3. The page's structure

One pushed page, title "Subtitles", inline, the system back button labelled with the take ("Take 4"), **Save** as the confirming bar item (Bold, `accentText`, disabled until there is something to save).

Two zones:

- **The video zone, pinned at the top:** the player card (the take page's `PlayerCard`, with the subtitle overlay) and under it a slim scrub row (time, slider, length). It never scrolls away, so every change is seen on the video.
- **The controls zone, scrolling under it:** the status band (listening or a notice), the switch, the style strip with Customize, then the lines.

**The card is shorter on this page than on the take page.** On the take page a portrait card is 374 x 480 on the XR (`PlayerCardShape.tallest` 0.78). Here it is capped at **38% of the screen height** (340 pt on the XR; a 9:16 picture 191 pt wide inside, a 16:9 picture uncapped at 374 x 210). Two reasons, both measured on the XR's 896 pt:

1. The Customize sheet sits at half the screen (top edge at about 448 pt). The card runs from 96 to 436, so the whole picture, and the subtitle near its bottom edge (AS-4's default), stays visible above the sheet. At 480 tall, the default subtitle would sit at about 528 pt, under the sheet, which defeats "a sheet that keeps the video in sight".
2. With 480 pt of card only about three lines of the list fit; with 340 there is room for the switch, the strip and the first lines.

The subtitle drawn in the smaller card is the export scaled down (Medium on 9:16 is about 14 pt here); full screen shows it at true scale.

---

## 4. Wireframes

XR, 414 x 896. `[ ]` a control, `( )` a switch, `▓` saffron fill, `░` a notice band (`bgTint`), `▒` the dark Customize surface. Sizes in pt.

### 4.1 Take page, the Subtitles row (Pro and Free)

```
Pro, before anything                  Free
+--------------------------------+    +--------------------------------+
| < Back       Take 4        (…) |    | < Back       Take 4        (…) |
| +----------------------------+ |    | +----------------------------+ |
| |        player card         | |    | |        player card         | |
| |            (>)             | |    | |            (>)             | |
| +----------------------------+ |    | +----------------------------+ |
| Take 4                      *  |    | Take 4                      *  |
| 1 min 12 sec · 61 MB · 1080p   |    | 1 min 12 sec · 61 MB · 1080p   |
| Stored only on this iPhone...  |    | Stored only on this iPhone...  |
| [▓ Save to Photos ▓][ Share  ] |    | [▓ Save to Photos ▓][ Share  ] |
| +----------------------------+ |    | +----------------------------+ |
| | [cc] Subtitles           > | |    | | [cc] Subtitles   [PRO]   > | |
| |      Off                   | |    | |      For viewers with the  | |
| +----------------------------+ |    | |      sound off             | |
| [ Trim ]                       |    | +----------------------------+ |
| Saves and shares in 1080p.     |    | [ Trim ]                       |
+--------------------------------+    | Saves a 720p copy. The take    |
                                      | stays in full quality...       |
                                      +--------------------------------+
```

The row: full width, the large secondary's surface (`bgRaised`, 1.5 pt `lineStrong`, radius 14), at least 60 pt tall, 16 pt leading. Icon `captions.bubble` 20 pt `accentText`; "Subtitles" Jakarta SemiBold 17 `text`; the state line Jakarta Medium 13 `text2` under it; trailing our chevron `text3`, or the PRO chip then the chevron. Pressed: `bgSunken`. The whole row is one button.

The state line in each state:

| State | State line | Trailing |
|---|---|---|
| Never listened | Off | chevron |
| Listening (page left mid-listen) | Listening… 40% (and a 3 pt `accent` bar along the row's bottom edge, on its `bgSunken` track) | chevron |
| Waiting behind another take | Waiting to listen… | chevron |
| Listened, never saved | Ready to add | chevron |
| Saved, on | On · Banner | chevron |
| Saved, on, timing estimated | On · Banner · Check timing | chevron |
| Saved, off | Off | chevron |
| Listening failed | Couldn't listen. Tap to try again. | chevron |
| No speech in the take | No speech heard | chevron |
| Free, nothing made | For viewers with the sound off | PRO chip, chevron |
| Free, made while Pro | Kept. They come back with Pro. | PRO chip, chevron |

### 4.2 The Pro sheet (placeholder until slice 12)

```
+--------------------------------+
|              ---               |   medium detent, paper
|                                |
|  (cc)  72 pt accentSoft disc   |
|                                |
|  Subtitles are part of Pro     |   Bricolage Bold 22
|                                |
|  Sayfie times your script to   |   Jakarta 17 text
|  your voice, so every word is  |
|  spelled right. Pick a style,  |
|  fix any line, and put them in |
|  the videos you save and share.|
|                                |
|  [when made while Pro:]        |
|  Your subtitles on this take   |   13 text2
|  are kept. They come back with |
|  Pro.                          |
|                                |
|          Not now               |   text button, 44 pt
+--------------------------------+
```

Slice 12 adds the "Get Pro" primary above "Not now" and the price line; until then the placeholder has only "Not now", and it must not look like a dead end that hides a button. It opens only on a tap of the row (9.3: never by itself).

### 4.3 The primer (first listen ever)

```
+--------------------------------+
|              ---               |   sheet over the Subtitles page
|  (wave) 72 pt accentSoft disc  |
|                                |
|  Sayfie listens to your take   |   Bricolage Bold 22
|  on this iPhone                |
|                                |
|  To time your subtitles,       |   17 text
|  Sayfie listens to what you    |
|  recorded and matches it to    |
|  your script, word by word.    |
|                                |
|  Your voice, your videos and   |   15 text2 (PRV-1)
|  your scripts stay on your     |
|  phone. No account. No         |
|  tracking.                     |
|                                |
|  The iOS message that comes    |   13 text2
|  next says speech data may be  |
|  sent to Apple. That's Apple's |
|  standard notice. Sayfie only  |
|  listens on this iPhone, so    |
|  nothing you say leaves it.    |
|                                |
| [▓ Allow speech recognition ▓] |   large primary
|            Not yet             |   text button
+--------------------------------+
```

Switched-off variant (the permission was refused earlier and the user taps "Open Settings" in the band, or switches it back on from the page):

```
|  Speech recognition is off     |
|  for Sayfie                    |
|  Subtitles use it to time each |
|  word to your voice. Two taps  |
|  in Settings turn it back on,  |
|  and you land right back here. |
| [▓      Open Settings      ▓]  |
|            Not now             |
```

### 4.4 Listening

```
+--------------------------------+
| < Take 4     Subtitles    Save |   Save greyed
| +----------------------------+ |
| |##|                      |##| |   card 340 tall, picture 191 wide
| |##|          (>)         |##| |   playable while listening,
| |##|                      |##| |   no subtitles drawn yet
| |##|0:00                  |##| |
| +----------------------------+ |
| 0:00  o-------------------  1:12|  scrub row, 44 pt
|--------------------------------|  (zone edge: line hairline on scroll)
| ░ Listening to your take   40% |   status band
| ░ [▓▓▓▓▓▓▓▓------------------] |   accent fill on bgSunken track
| ░ On this iPhone. Your voice   |
| ░ never leaves it.             |
|                                |
| ( ) Subtitles on this take     |   45%, disabled
| Style                          |
| [Spotlight][ Banner ][ Calm  ] |   45%, disabled
| [ Customize ]                  |   45%, disabled
|                                |   no lines yet
+--------------------------------+
```

- Over 20 seconds left, a second line under the percent: "About 2 min left" (from the measured rate, then corrected by progress).
- The last moment (aligning): the bar full and the title "Matching your words to the script…".
- The band shows for at least one second, so a short take never flashes it.
- Waiting behind another take: the title "Waiting for Take 3 to finish listening…", no bar.
- Lines appear all at once when listening ends; nothing trickles in.

### 4.5 Ready: Spotlight, a Split take, one Edited line, one difference

```
+--------------------------------+
| < Take 4     Subtitles    Save |   Save enabled (first visit)
| +----------------------------+ |
| |##|                      |##| |
| |##|        (face)        |##| |
| |##|  WE STARTED WITH ONE |##| |   overlay, Saffron on "ONE"
| |##|      SMALL CART      |##| |
| +----------------------------+ |
| 0:03  ---o----------------  1:12|
|--------------------------------|
| (on) Subtitles on this take    |   system toggle, accent track
|      They show on the take and |   13 text2
|      go into Save to Photos    |
|      and Share.                |
|                                |
| Style                          |   13 Bold text2
| +--------+--------+--------+   |
| |▒SPOT-▒ |▒Banner▒|▒ Calm ▒|   |   three tiles, dark swatches,
| |▒LIGHT▒ |▒      ▒|▒      ▒|   |   chosen one: 2 pt accentText
| +--------+--------+--------+   |   ring + check badge
|  Spotlight  Banner    Calm     |   labels under the tiles
| [ (sliders) Customize ]                |   small secondary
|                                |
| Lines              8 sentences |
| You said something different   |   only when 2 or more
| in 2 places           [ Next ] |
|                                |
| SENTENCE 1                     |   12 Bold caps text2, header
| ┃0:00  We started with one   ✎ |   playing line: bgTint fill,
| ┃      small cart.             |   4 pt accentText bar
|  0:02  in the corner of a    ✎ |
|        market.                 |
| SENTENCE 2                     |
|  0:05  Every morning we made ✎ |
|        coffee for              |
|  0:08  the people walking    ✎ |
|        to work.   [✎ Edited]   |   chip bgSunken, text2
| SENTENCE 3                     |
|  0:11  I worked there        ✎ |
|        with my sister.         |
| +----------------------------+ |
| | You said something         | |   difference card, bgTint,
| | different here             | |   1 pt line border
| | "with my little sister"    | |   17 text, quotes
| | [ Use what I said ] [▷ Hear it] |
| +----------------------------+ |
|  0:14  ...                     |
+--------------------------------+
```

- **A line row**: start time (Jakarta SemiBold 13, tabular, `text3`), the words (Jakarta 17 `text`), the pencil button trailing (44 x 44, `pencil` 17 pt `accentText`). Tapping the row plays the video from that line. Tapping the pencil opens the editor. "Edited" is a chip under the words.
- **The line playing**: `bgTint` fill and a 4 pt `accentText` bar on the leading edge (5.01 : 1 on the tint, so the mark is not colour alone at low contrast). While the video plays the list keeps it in view, unless the user scrolled in the last 3 seconds.
- **Group headers** ("SENTENCE 3") only for a Split take; a Full take is one list with "19 lines" in the header.
- **Difference card** after the line it begins in, as the prototype placed it.
- After "Use what I said", the card shrinks to one row on `mintSoft`: "✓ Showing what you said" and "Use the script" (text button). The lines over that stretch are laid out again from what was said.
- **With edits**: the header gets a trailing text button "Undo all edits".

### 4.6 Switch off

```
| (off) Subtitles on this take   |
|       They show on the take    |
|       and go into Save to      |
|       Photos and Share.        |
|                                |
| Subtitles are off for this     |   15 text2, the strip, Customize
| take. Your lines are kept.     |   and the lines are hidden
```

Turning it back on brings everything back as it was. The overlay is hidden while off.

### 4.7 Customize (dark, half the screen)

```
+--------------------------------+
| +----------------------------+ |   card stays in sight above,
| |##|  WE STARTED WITH ONE |##| |   playing or paused on a line
| |##|      SMALL CART      |##| |
| +----------------------------+ |
|▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒|   sheet top about 448
|▒             ---               |
|▒ Customize                Done |   Bricolage 20 camText; Done accent
|▒ [  Text  ][ Layout ][ Color ] |   dark segmented, 44 pt
|▒                               |
|▒ Text tab:                     |
|▒ Font                          |   13 camText2
|▒ [ Studio ][  Soft  ][ Poster ]|   each in its own face
|▒ All caps                 (on) |
|▒ Thickness                     |
|▒ [  Thin  ][ Thick  ][  Bold  ]|
+--------------------------------+

Layout tab:                         Color tab:
|▒ Words on screen     5 words  |   |▒ Highlight the spoken word    |
|▒ 1 word o----------•---- 2 lines|  |▒ (●)(●)(●)(●)(●)              |
|▒ Size                          |   |▒ (●)(●)(●)(●)(●)              |
|▒ [ Small ][ Medium ][ Large ]  |   |▒  ring on the chosen disc     |
|▒ Position                      |   |▒                              |
|▒ Top  o------------•---  Bottom|   |▒ Calm: "Calm keeps every word |
                                    |▒ white. Spotlight and Banner   |
                                    |▒ light up the word you're      |
                                    |▒ saying."                      |
```

- One detent (the card's bottom plus 12 pt, about half the screen on the XR), the grabber, no large detent: the point of the sheet is the video above it. The page behind does not take taps while it is up, except the card, which still plays and pauses.
- Every change shows at once on the card. If no line is on screen when a control is touched, the video jumps to the nearest line and pauses there (the prototype's `showASubtitle`).
- Size and Thickness are three options each, drawn as the theme's `SpeedControl` in a dark variant (new on the board, once). Words on screen is a stepped slider with eight stops (1 to 6 words, one line, two lines), its value named above it. Position is a continuous slider.
- Done or a swipe down closes it. The changes are part of the page's unsaved draft (Save on the page keeps them).

### 4.8 The line editor

```
+--------------------------------+
| +----------------------------+ |   card above, paused on the line
| |##|      WITH MY SISTER  |##| |
| +----------------------------+ |
|--------------------------------|   paper sheet, fitted height
| Cancel     Line at 0:24   Save |   text buttons; Save Bold
|                                |
| Words                          |   13 Bold text2, visible label
| +----------------------------+ |
| | I worked there with my     | |   text field, 17, multi-line
| | sister.                    | |
| +----------------------------+ |
| +----------------------------+ |
| | Starts  (-)  0 min 24.3 sec (+) | 44 pt round step buttons
| +----------------------------+ |
| | Ends    (-)  0 min 26.1 sec (+) |
| +----------------------------+ |
| Starts where the line before   |   13 text2, only at a limit
| ends.                          |
| [ ▷ Play line ]                |   small secondary
| [ (bin) Delete line ]          |   large destructive, outlined
+--------------------------------+
```

- No keyboard for times. A tap steps 0.1 s; holding repeats after 0.45 s, every 0.11 s, then every 0.045 s after eight steps (the prototype's feel). Each step moves the paused video to the new edge, so the change is seen.
- A step button disables at its limit: a line cannot start before the line before ends, end after the next starts, or be shorter than 0.3 s. The hint line under the rows says which limit was hit.
- Words left empty: Save disables and the hint reads "To remove this line, tap Delete line."
- Delete line takes effect at once inside the page's draft (no confirmation: Discard on the page undoes it).
- Cancel or a swipe down drops the line's changes. With the keyboard up the sheet rises over the card; that is accepted, the card comes back when typing ends.

### 4.9 Notice bands (one place, under the scrub row)

```
Heard in part                         Estimated, no recognizer
| ░ ⚠ Part of this take wasn't  |    | ░ ⚠ Timing is estimated,       |
| ░ heard, so some words are    |    | ░ because this iPhone can't    |
| ░ timed by estimate. Watch it |    | ░ listen on the device. Watch  |
| ░ through before you share.   |    | ░ it through before you share. |
| ░ Listen again                |    |                                |

Permission refused                    Primer dismissed ("Not yet")
| ░ ⚠ Timing is estimated,      |    | ░ ⚠ Timing is estimated until  |
| ░ because speech recognition  |    | ░ Sayfie listens to your take. |
| ░ is off for Sayfie.          |    | ░ Listen now                   |
| ░ Open Settings               |    |                                |

Failed                                No speech
| ░ ⚠ Couldn't listen to this   |    | ░ ⓘ No words were heard.       |
| ░ take                        |    | ░ Subtitles need speech in the |
| ░ Something stopped it part   |    | ░ take.                        |
| ░ way. Your take is fine.     |    | (switch, strip and lines       |
| ░ Try again                   |    |  hidden; Save disabled)        |

Better timing ready (listened again after edits)
| ░ Timing from your voice is ready                 |
| ░ Using it times the lines to what you said, and  |
| ░ undoes your edits.                              |
| ░ [ Use it ]   Keep my edits                      |
```

The band is the theme's voice-notice pattern: `bgTint`, a 1 pt `line` top edge, 16 pt padding, the message Jakarta Medium 13 `text2` (6.68 : 1), its link Jakarta Bold 13 `accentText` (5.01 : 1) with a 44 pt tall hit area, an icon 15 pt `accentText`. Ink, never red: none of these loses work (theme rule "red is narrow"). The failed band's title is SemiBold 15 `text`.

### 4.10 Leaving with something unsaved

```
First visit, nothing changed but      Changes made
the switch's "on"
+------------------------------+      +------------------------------+
| Add subtitles to Take 4?     |      | Keep your changes?           |
| They'll show on the take and |      | Your subtitles stay as they  |
| go into what you save and    |      | were unless you save them.   |
| share.                       |      |------------------------------|
|------------------------------|      | Save subtitles               |
| Add subtitles                |      | Discard changes   (red)      |
| Not now                      |      | Cancel                       |
| Cancel                       |      +------------------------------+
+------------------------------+
```

System `confirmationDialog` (the page is not a sheet, so the popover problem of record 0056 does not arise). While anything is unsaved, the back swipe also asks.

### 4.11 Save to Photos and Share, the first step

Today `SaveToPhotosView` starts preparing the moment it opens. When the take has saved subtitles, it opens on a first step instead, so the choice is seen before the export (9.3). A take without subtitles keeps today's flow, with no extra tap.

```
Pro                                   Free (subtitles made while Pro)
+--------------------------------+    +--------------------------------+
|              ---               |    |              ---               |
| Save to Photos                 |    | Save to Photos                 |
|                                |    |                                |
| Quality                1080p   |    | Quality                 720p   |
|--------------------------------|    | Pro saves in 1080p.            |
| Subtitles               (on)   |    |--------------------------------|
| Banner, in the video           |    | Subtitles  [PRO]       (off)   |
|                                |    | Kept on this take. Pro puts    |
| [▓     Save to Photos      ▓]  |    | them in the video.             |
|                                |    |                                |
+--------------------------------+    | [▓     Save to Photos      ▓]  |
                                      +--------------------------------+
then: "Adding subtitles to the 1080p copy…" with progress and Cancel
```

- Medium detent, paper. Rows in a `bgRaised` card (1 pt `line`, radius 16). The switch is on by default when the take's subtitles are on, and off when they are off. It changes this save only, not the take.
- On Free the switch is off and disabled; tapping the row (or the PRO chip) opens the Pro sheet. VoiceOver: "Subtitles, Pro, off".
- Share's first step is the same with the title "Share" and the primary "Share".
- The preparing title gains "with subtitles": a subtitled copy always re-encodes, so even a Pro save that used to pass through now shows progress (about 11 to 17 s for a minute of 1080p, the prototype's numbers).

---

## 5. All states

### 5.1 The page

| State | When | Video zone | Controls zone | Save |
|---|---|---|---|---|
| Primer | First listen ever, speech not asked yet | Card, paused | Primer sheet over the page | Off |
| Listening | Listen running (also on return mid-listen) | Card, playable, no overlay | Listening band; switch, strip, Customize at 45% and disabled; no lines | Off |
| Waiting | Another take is listening | As above | Band "Waiting for Take 3…" | Off |
| Matching | Words heard, being placed on the script | As above | Band "Matching your words to the script…" | Off |
| Ready, heard | Normal | Card with overlay | Switch, strip, lines | On if unsaved first visit or a change |
| Ready, heard in part | Recognizer stopped in some pieces | Overlay | "Part of this take wasn't heard" band + Listen again; everything else as Ready | As Ready |
| Ready, estimated | No on-device recognizer, permission refused, primer dismissed, or the words could not be matched | Overlay | The matching estimated band; Split takes say "within each sentence" | As Ready |
| Better timing ready | A new listen finished after edits were made | Overlay (old timing) | Band with Use it / Keep my edits | As Ready |
| Failed | Listening stopped and could not resume | Card, no overlay | Failed band + Try again; controls hidden | Off |
| No speech | Nothing heard | Card, no overlay | No-speech band; controls hidden | Off |
| Switch off | User turned it off | Card, no overlay | "Subtitles are off for this take. Your lines are kept." | On if it was on when saved |
| Unsaved changes | Any change to switch, style, look, line, "what I said" | | | On; back asks |
| Saving failed | The file could not be written | | Alert "Couldn't save subtitles"; the draft stays | On |
| Free | | Not reachable: the row opens the Pro sheet | | |

### 5.2 The states the brief names, and what happens

| Brief's state | Behaviour |
|---|---|
| Listening | 4.4. Short for normal takes (1:12 in about 5 s), with time left past 20 s |
| Ready | 4.5 |
| Heard in part | 4.9, with "Listen again", which listens to the whole take again |
| Estimated | 4.9, one of four reasons, each with its own words; entry says "Check timing" |
| Failed | 4.9, "Try again"; the reason is ours in plain words, never the system error text |
| No words | 4.9, everything else hidden, Save off |
| Free | 4.1 and 4.2: PRO on the row, the Pro sheet, nothing listens |
| Permission refused | Estimated band with "Open Settings"; back from Settings with it on, listening starts by itself (or "Better timing ready" if edits exist) |
| A background trip during listening | Listening carries on inside `BackgroundWork.protect`; when iOS stops the reader, it resumes from where it stopped once the app is active (the prototype's fix, up to five reopenings). The page shows the same band and percent; nothing to say unless it finally fails. If iOS killed the app, the next open starts the listen again from 0 |
| Leaving mid-listen | Listening carries on. The take page's row shows "Listening… 40%" with its bar; coming back shows the band at its current percent, or the lines if it finished. The heard words are kept on disk the moment the listen ends, whatever happens to the draft |

---

## 6. Edge cases

Picked by severity, not exhaustively.

| Case | What happens | Why |
|---|---|---|
| **A trimmed take** | The listen always covers the whole file; the lines follow the trim. Lines wholly outside the kept range are not listed, shown or exported; a line crossing a trim edge is clipped to it. Times on the page start at the trim's start (0:00 is the first kept frame). Trimming later needs no new listen, and widening the trim brings the lines back | Trim is reversible, so the subtitles must be too |
| **Trim while listening** | Nothing special: the listen is on the file, the trim applies when lines are drawn | |
| **A take with no speech** | "No words were heard" band; switch, strip and lines hidden; Save off; the row says "No speech heard"; the export first step does not appear | Nothing to subtitle, and nothing to fix |
| **No on-device recognizer for the language** (older iPhone, or the English model not on the phone) | Fails closed (L1): nothing listens off the device. A Split take spreads each sentence's words over that sentence's stretch (its anchors from point 4); a Full take spreads the script over the speech. Estimated band; row "Check timing" | AS-9 and the privacy rule |
| **The words cannot be matched** (a script in another language, or a take that does not follow its script at all) | When too few of the script's words are found in what was heard, the page uses the estimate with "Sayfie couldn't match what you said to your script, so timing is estimated" instead of dozens of difference cards | Without this, an Indonesian script recognized as English fills the page with "You said something different" cards. The threshold is an engineering call |
| **Subtitles saved while Pro, then Pro ends** | Nothing is deleted (9.4). On Free they are not drawn on the take page or in full screen, not put into a save, the row says "Kept. They come back with Pro." with PRO and opens the Pro sheet with the "kept" line, and the export first step shows the switch off with PRO. With Pro again, everything is back as saved | 9.4, 2026-10-07 |
| **Pro ends while the page is open** (the month rolls over) | The page checks Pro when it opens; a page already open can still save | Losing edits made a minute earlier would be the worst moment to say Pro |
| **The script was edited after the take** | Risk, see section 9: the alignment would compare the take to the new text | |
| **Deleting the take while it listens** | The listen stops and nothing is kept | |
| **Two takes opened for subtitles** | One listen at a time; the second waits ("Waiting to listen…" on its row, "Waiting for Take 3 to finish listening…" on its page) and starts by itself | Two recognizers at once would only make both slower |
| **A camera opens while a take listens** | The listen pauses while a camera is open and resumes when it closes | Recognition beside recording costs frames and heat; the listen is never urgent |
| **A very long take** (30 min, Pro) | About 2 min of listening, with "About 2 min left"; the list holds several hundred lines and is lazy; "Next" in the differences summary jumps between them | |
| **Very short take** (under 3 s) | Listening still shows at least 1 s; a single line is fine | |
| **Disk full on Save** | Alert "Couldn't save subtitles", the draft stays, the page stays | The prototype's toast; the theme has no toasts, alerts are the app's pattern |
| **Speech permission revoked later in iOS Settings** | Saved subtitles keep their timing; only a new listen needs the permission | The timing is already on the phone |
| **Full screen** | The subtitles show in full screen as they export (AS-3), drawn over the picture, under the system's controls | |

---

## 7. Copy

Kept: the prototype's or the app's words, unchanged. Rewritten: with the reason. New: not in the prototype. `…` is the single ellipsis character, as the app's "Preparing the 720p copy…" uses.

### 7.1 Take page row

| String | Status | Reason |
|---|---|---|
| Subtitles | Kept | |
| Off | Kept | |
| Listening… 40% | New | The audit's "Listening... 2 min left" is right for long takes; a percent reads better on a row and matches the page |
| Waiting to listen… | New | |
| Ready to add | New | Says that a listen finished while he was away; "Off" alone would look like nothing happened |
| On · Banner | Kept (brief) | |
| On · Banner · Check timing | New | AS-9's "check timing" mark, where he decides to share |
| Couldn't listen. Tap to try again. | New | |
| No speech heard | New | |
| For viewers with the sound off | New | The Free row's teaser says the benefit, not the feature (9.2 "teasers beat locks") |
| Kept. They come back with Pro. | New | 9.4: what he made is not lost |
| PRO | Kept | The app's chip word |

### 7.2 Pro sheet

| String | Status | Reason |
|---|---|---|
| Subtitles are part of Pro | Kept (prototype) | |
| Sayfie times your script to your voice, so every word is spelled right. Pick a style, fix any line, and put them in the videos you save and share. | New | Says the one advantage over captioning apps (8.12: the words come from the script) in plain words |
| Your subtitles on this take are kept. They come back with Pro. | New | Only for a take with subtitles made while Pro |
| Not now | Kept | |

### 7.3 Primer and permission

| String | Status | Reason |
|---|---|---|
| Sayfie listens to your take on this iPhone | Kept (brief) | |
| To time your subtitles, Sayfie listens to what you recorded and matches it to your script, word by word. | New | Explains why before the system asks |
| Your voice, your videos and your scripts stay on your phone. No account. No tracking. | Kept (PRV-1) | |
| The iOS message that comes next says speech data may be sent to Apple. That's Apple's standard notice. Sayfie only listens on this iPhone, so nothing you say leaves it. | Rewritten from `SpeechPrimerView` (before `ba3159f`) | Same honest warning about the system's wording, shorter sentences |
| Allow speech recognition | Kept (old primer) | The brief says "Continue"; "Allow ..." matches "Allow camera and microphone" and "Allow adding to Photos" and says what happens next |
| Not yet | Kept | As the other primers |
| Speech recognition is off for Sayfie | Rewritten ("...is switched off for Sayfie") | Shorter; "off" is the word the page's band uses |
| Subtitles use it to time each word to your voice. Two taps in Settings turn it back on, and you land right back here. | Rewritten | Follow my voice no longer needs it (record 0042), so the old "Follow my voice needs it" is wrong. "turn", not "turns": two taps. The camera and Photos primers have the same slip and could take the same fix |
| Open Settings / Not now | Kept | |
| System dialog (`NSSpeechRecognitionUsageDescription`): Sayfie listens to your takes on this iPhone to time your subtitles. Nothing you say leaves your phone. | New | Today's string is the probe's ("Probe: speech recognition stays on this iPhone.") and must not ship |

### 7.4 Listening

| String | Status | Reason |
|---|---|---|
| Listening to your take | Kept | |
| 40% | Kept | |
| About 2 min left / About 40 sec left | New | Only past 20 s; long takes deserve an end in sight |
| On this iPhone. Your voice never leaves it. | Kept | PRV-1 where he waits |
| Matching your words to the script… | Kept | |
| Waiting for Take 3 to finish listening… | New | |
| VoiceOver: Subtitles ready. 19 lines. | New | One announcement at the end, not a stream of percents |

### 7.5 The page

| String | Status | Reason |
|---|---|---|
| Subtitles (title) | Kept | |
| Save | Kept | |
| Subtitles on this take | Rewritten ("Show subtitles") | The switch decides what goes into the saved and shared videos, not only what this page shows. "Show" made the prototype's trap likely: he sees them, leaves, and they are not on |
| They show on the take and go into Save to Photos and Share. | New | Says the consequence once |
| Subtitles are off for this take. Your lines are kept. | New | |
| Style | Kept | |
| Spotlight / Banner / Calm | Kept (AS-4) | |
| Customize | Kept | |
| Lines | New | |
| 19 lines / 8 sentences | Rewritten ("8 parts") | Record 0057's word is "sentence" for a Split take |
| SENTENCE 3 | Rewritten ("PART 3") | Same |
| Tap a line to play from there. | Rewritten ("Tap a line to fix it") | A tap now plays; fixing has its own pencil (question in section 10) |
| Edited | Kept | |
| Edit line (VoiceOver label of the pencil) | New | |
| You said something different in 2 places / in 1 place | Kept | |
| Next | Rewritten ("Check") | It goes to the next place each time; "Check" sounded like an instruction to verify |
| You said something different here | Kept | |
| "with my little sister" | Kept (the heard words in curly quotes) | |
| Use what I said | Kept (AS-2) | |
| Hear it | Kept | It plays that stretch and stops at its end |
| Showing what you said | Kept | |
| Use the script | Kept | |
| Undo all edits | Rewritten ("Undo fixes") | "Edited" is the word on the lines; one word for one thing |
| Alert: Undo all edits? / The lines go back to your script, timed by your voice. / Undo edits / Cancel | Rewritten ("Undo your fixes?", "...timed by your take", "Keep them") | Same word as above; "Cancel" is the system's |
| Couldn't save subtitles / Your changes are still here. Check that your iPhone has some free space, then try again. / OK | Rewritten (the prototype's toast) | An alert, the app's pattern; adds the likely cause and a next step |

### 7.6 Notice bands

| String | Status | Reason |
|---|---|---|
| Part of this take wasn't heard, so some words are timed by estimate. Watch it through before you share. | Kept | |
| Listen again | New | A way out of "in part" |
| Timing is estimated, because this iPhone can't listen on the device. Watch it through before you share. | Rewritten ("Timing is estimated. Watch it through before you share.") | Says why, so he doesn't think he did something wrong |
| Timing is estimated within each sentence, because this iPhone can't listen on the device. Watch it through before you share. | New | A Split take's estimate is better and should say so |
| Timing is estimated, because speech recognition is off for Sayfie. / Open Settings | New | Permission refused, never a dead end (ONB-4) |
| Timing is estimated until Sayfie listens to your take. / Listen now | New | Primer dismissed; "Listen now" reopens the primer |
| Sayfie couldn't match what you said to your script, so timing is estimated. Watch it through before you share. | New | The unmatched case |
| Couldn't listen to this take | Kept | |
| Something stopped it part way. Your take is fine. | Rewritten (the system's `localizedDescription`) | System error text is English-for-engineers and sometimes scary; "Your take is fine" answers the first fear |
| Try again | Kept | |
| No words were heard. Subtitles need speech in the take. | Kept | |
| Timing from your voice is ready | Kept | |
| Using it times the lines to what you said, and undoes your edits. | Rewritten ("Using it times the subtitles by what you said, and undoes your fixes to the lines.") | Shorter, one word for edits |
| Use it / Keep my edits | Kept / Rewritten ("Keep my fixes") | |

### 7.7 Customize

| String | Status | Reason |
|---|---|---|
| Customize / Done | Kept | |
| Text / Layout / Color | Rewritten ("Style / Layout / Color") | Style moved to the page's strip; the first tab holds the letters |
| Font / Studio / Soft / Poster | Kept | |
| All caps | Kept | |
| Thickness / Thin / Thick / Bold | Kept (AS-4) | Owner's words; see open question 6 |
| Words on screen / 1 word ... 6 words / One line / Two lines | Kept | |
| 1 word / 2 lines (slider ends) | Kept | |
| Size / Small / Medium / Large | Kept | |
| Position / Top / Bottom | Kept | |
| Highlight the spoken word | Kept | |
| Saffron, Yellow, Orange, Red, Pink, Purple, Sky, Green, Lime, White (VoiceOver names) | Kept | |
| Calm keeps every word white. Spotlight and Banner light up the word you're saying. | Rewritten (dropped "in the colour you pick here", "you are" to "you're") | Shorter; there is nothing to pick on Calm |

### 7.8 Line editor

| String | Status | Reason |
|---|---|---|
| Line at 0:24 | Kept | |
| Cancel / Save | New / Kept | The theme's sheets carry Cancel; the prototype had none, so dismissing was the only way back |
| Words | New | A visible label; a placeholder alone fails as a label |
| Starts / Ends | Kept | |
| 0 min 24.3 sec | Kept | |
| Start earlier / Start later / End earlier / End later (VoiceOver) | Kept | |
| Starts where the line before ends. | New | The limit, said |
| Ends where the next line starts. | New | |
| A line shows for at least 0.3 seconds. | New | |
| To remove this line, tap Delete line. | New | Replaces the prototype's silent "empty means delete" |
| Play line | New | Check the timing without leaving the sheet |
| Delete line | Kept | |
| New words here change part N too... | **Dropped** | A joined Split take has no parts to write to since record 0057 (the audit's stale AS-1 line) |

### 7.9 Leaving

| String | Status | Reason |
|---|---|---|
| Add subtitles to Take 4? / They'll show on the take and go into what you save and share. / Add subtitles / Not now | New | The first-visit case (open question 1) |
| Keep your changes? / Your subtitles stay as they were unless you save them. | Kept | |
| Save subtitles / Discard changes | Kept | |

### 7.10 Export sheets

| String | Status | Reason |
|---|---|---|
| Save to Photos / Share (titles) | New | |
| Quality / 1080p / 720p | New | 9.3: the quality before the save |
| Pro saves in 1080p. | New | Mirrors "Pro saves in higher quality" in `ExportWords.savedLine` |
| Subtitles | Rewritten ("With subtitles") | The switch already says on or off |
| Banner, in the video | New | Which look is going in |
| Kept on this take. Pro puts them in the video. | New | Free, made while Pro |
| Adding subtitles to the 1080p copy… | Rewritten ("Preparing the 1080p copy…") | Says why it takes longer this time |

---

## 8. Accessibility

Targets: WCAG 2.x AA, 44 pt targets, clear labels, Dynamic Type to AX5.

**Contrast.** Paper surfaces use the theme's table as given. The dark Customize sheet needs the camera tokens, which the theme spec does not list yet (the prototype's `Theme.swift`):

| Pair on the dark sheet (`camBg` #1A1A1A) | Ratio | Call |
|---|---|---|
| `camText` white | 17.40 | Titles, values |
| `camText2` white 79% | 11.16 (6.32 on `camControl`) | Section labels, slider ends |
| `camText3` white 45% | **4.47 (2.53 on `camControl`)** | **Fails AA for text: never text.** Decoration only |
| `accent` (Done, slider fill, selected option) | 9.39 | Pass |
| `accentInk` on `accent` (selected option label) | 8.54 | Pass |
| The ten highlight discs | 4.62 (Red) to 17.40 (White) | All pass 3 : 1 as graphics |
| The same discs on paper `bg` | 1.10 (White) to 3.43 (Red) | Nine of ten fail 3 : 1. A main reason the sheet stays dark |

- The overlay itself: white letters with a black outline (and Banner's dark band) read on any frame; Saffron on black is 11.33. The highlighted word is also bolder in Spotlight, so the word being said is not colour alone; in Banner it is colour only, which is accepted because the overlay is decoration (below).
- The playing line: `bgTint` plus a 4 pt `accentText` bar (5.01 : 1) plus the Selected trait.
- PRO, Edited, ON states always in words, never colour alone.

**VoiceOver.**

- The overlay is `accessibilityHidden`: the lines list carries the same words in order. The card keeps its own labels (Play, Pause, Full screen).
- A line row: "0:24, I worked there with my sister. Edited." Default action plays from the line ("Plays from here" as hint); a custom action "Edit line" next to the visible pencil; the playing line has the Selected trait. No announcement on every line change while playing.
- Group headers have the header trait, so the rotor jumps sentence by sentence.
- Difference card: one container, "You said something different here: with my little sister", then its two buttons.
- Style tiles: "Spotlight style", "Banner style, selected"; font tiles "Studio font"; highlight discs named ("Saffron, selected").
- Sliders are adjustable: "Words on screen, 5 words", "Position, 80 percent down".
- Starts and Ends: each row one adjustable element, "Starts, 0 minutes 24.3 seconds", swipe up for later, down for earlier, the same limits as the buttons; at a limit it reads the hint ("Starts where the line before ends").
- Listening: the band is a live region announced once at the start ("Listening to your take") and once at the end ("Subtitles ready. 19 lines." or the notice that replaced it). The bar's value is readable on demand.
- Row on the take page: "Subtitles, On, Banner, button" / "Subtitles, Pro, button".

**Targets.** Every line row is at least 44 pt tall; the pencil, the step buttons, the discs and the Customize options are 44 x 44 or larger; band links get a 44 pt hit area; the switch and the bar's Save are system.

**Dynamic Type.** The lines list, the bands, the editor, the export first step and the row use the theme's `relativeTo` styles. At AX sizes: the line's time sits above its words, the style tiles become a vertical list of three rows (tile and name side by side), the editor's time rows wrap the value under the label with the step buttons on either side, and the card's cap drops to 30% of the screen so the controls keep room. The overlay never scales with Dynamic Type: it is part of the video.

**Motion.** With Reduce Motion the list jumps to the playing line instead of scrolling, and the "jump to the nearest line" in Customize does not animate.

**Hold-to-step.** Holding repeats, but one tap is always one step, and VoiceOver's adjustable action gives the same steps without holding.

---

## 9. Risks

| # | Risk | Mitigation |
|---|---|---|
| R1 | **The first-visit trap.** In the prototype the page opens with the switch on, but leaving without Save keeps nothing, so he watches, likes it, goes back, and the take has no subtitles | Save is enabled on a first visit and leaving asks "Add subtitles to Take 4?" (open question 1) |
| R2 | **Customize covering the subtitle.** At the take page's card size, the default subtitle sits under a half-height sheet | The shorter card on this page (section 3); the ui-designer checks both 9:16 and 16:9 with the sheet up |
| R3 | **Intercepting back on iOS 18.** SwiftUI has no clean way to ask before a back swipe; the prototype needed its own `swipeBack` | Engineering: hide the system back only while unsaved (a custom back that asks) and disable the pop gesture while unsaved; prove it on the XR |
| R4 | **A new first step on Save to Photos and Share** changes a flow the founder already walked | Only for takes that have subtitles (later music too), and 9.3 asks for the choice before the export |
| R5 | **Size and position for every take** (the prototype's split) silently change takes saved earlier | Open question 2: keep every look setting with the take |
| R6 | **The take keeps no copy of its script.** `SchemaV8.Take` points at the script; if the script is edited after the take, the alignment compares the take to text he never said | Engineering: snapshot the script text the take was recorded with (a Split take's sentences at Finish, beside the anchors of point 4) |
| R7 | **Too many difference cards** when the take does not follow the script | The "couldn't match" estimate and its threshold; "Next" jumps for the real ones |
| R8 | **Full screen** is `AVPlayerViewController`; the overlay must sit in its content overlay at the picture's rect and stay under the system controls | Engineering spike in the page round; the simulator shows it |
| R9 | **The brief's default position (0.72, from FINDINGS) is stale.** SAYFIE.md AS-4 (2026-10-06) and the prototype's code say the subtitle's lower edge about a tenth of the frame up (0.93 on the prototype's slider) | Follow AS-4; open question 5 |
| R10 | **The speech usage string** is today's probe text | 7.3 gives the words; a fresh-install device check reads the real dialog (point 12) |
| R11 | **Listening beside recording** on a warm phone | Pause while a camera is open (section 6) |
| R12 | **One dark sheet in a paper app** reads as a mistake | It sits only over the video, like the camera's chrome; the ui-designer shows it beside the page on the board so the founder judges it once |

---

## 10. Answers to the brief's five questions

**1. Customize: dark or paper? Dark.** I agree with the lean, and the numbers make it more than taste: the ten highlight colours are picked to read on video, so on paper nine of them fail 3 : 1 as graphics (White 1.10, Yellow 1.19, Lime 1.17, Saffron 1.69), while on `camBg` all ten pass (4.62 to 17.40). The style tiles already draw on dark swatches, and judging a subtitle colour against a light page is judging it against the wrong background. The page does not read broken because the sheet sits directly under the dark card and only while the look is being changed; it reads as the video's own tools, as the camera's chrome does. Two conditions: `camText3` is never text (4.47 : 1), and the camera tokens (`camText`, `camText2`, `camControl`, `camLine`) go into the theme's token file. Confidence: high.

**2. Show subtitles: a switch or an "Off" tile? A switch,** as you lean, but **relabelled "Subtitles on this take"** with one line saying they go into Save to Photos and Share, and with the strip and lines hidden while it is off. On and off is a different kind of choice from the look, and an "Off" tile would make "no subtitles" look like a fourth style. The label change matters more than the control: "Show subtitles" reads as a preview toggle for this page, which is how the prototype's first-visit trap happens. Confidence: high on the switch, medium-high on the wording.

**3. Save in the bar or auto-save with Undo? Save,** as you lean, with two fixes: on a first visit Save is already enabled and leaving asks "Add subtitles to Take 4?", and a failed save is an alert that keeps the draft. Auto-save would remove R3's back-button work, but the edits here are deliberate (a timing nudge, a choice of what was said), a discard path matters, and a multi-step Undo for sliders and lines is more machinery than one Save. The listen result itself is kept at once, outside the draft, so nobody ever waits twice. Confidence: medium-high.

**4. The entry: a row or a tile with a preview? A row.** One language on the page, and it is where Music and Thumbnail land in slice 10: a short group of rows each with its own state line ("On · Banner", "Off"), which a tile grid cannot carry at AX sizes. A small preview of the style on the row would be decoration at 20 pt; the card above already shows the real thing once they are on (AS-3). Make it a two-line row (title, state line) rather than a 50 pt button, so "On · Banner · Check timing" and "Listening… 40%" fit and wrap. Confidence: high.

**5. A Full take: one list or grouped by paragraph? One list.** The script's paragraphs mean nothing in the video, and the header's count plus the playing line following the video are enough to find your place. For long takes the "Next" jump between differences does the work grouping would. Confidence: high.

---

## 11. Build order for the page

This follows the audit's rounds 4 to 6; each step is one concept, checked with simulator screenshots from a seeded subtitles file (a `-seedSubtitles` launch argument beside `-seedTakes`), and the XR for anything that listens.

1. **The row and the page shell, read-only.** The take page's row with every state line from a fake model, the Pro placeholder sheet behind `-fakePro`, the pushed page with the shorter card, the overlay drawn from seeded cues, the scrub row, the lines list (grouped and flat), tap to play, the playing line. No listening, no editing. Proves the card size, the overlay's position and the list.
2. **Listening on the page.** The primer and the permission, the listening band, matching, the minimum display time, every notice band (heard in part, the four estimates, failed, no speech, refused), the row's live progress, leaving and coming back, the background trip, one listen at a time. Device check: a 10- and a 30-minute take, a background trip.
3. **The switch, the style strip, Save.** The first-visit rule, the leave dialog, the save failure alert, the defaults for the next take, the take page drawing saved subtitles (and not on Free).
4. **Customize.** The dark sheet, its three tabs, the dark three-option control, the jump to the nearest line.
5. **The line editor.** Hold-to-step with its limits and VoiceOver, Play line, Delete line, Edited, Undo all edits.
6. **What you said.** Difference cards, Hear it, Use what I said and back, the "Next" summary, the "couldn't match" threshold, Better timing ready.
7. **The export first step and full screen.** The Save to Photos and Share first step with the switch, Free's PRO state, "Adding subtitles to the 1080p copy…", the overlay in full screen. Device check: a burned-in export of a trimmed take played on Android and WhatsApp.

Steps 1 to 4 are the audit's round 4, 5 and 6 its round 5, 7 joins its round 6.

---

## 12. Open questions for Gilfoyle

1. **First visit:** Save enabled and "Add subtitles to Take 4?" on leaving (my call), or subtitles saved as on automatically once the listen ends (fewer taps, but it overrides the brief's "off in the video until saved")?
2. **Size and position:** kept with each take like the rest of the look, the last save becoming the next take's default (my call), or one setting for every take as in the prototype, with a line in the sheet saying so? The brief and the prototype also differ on caps, words and thickness: the prototype kept only style and font with the take.
3. **Tapping a line:** plays from it, with a pencil to edit (my call, because watching is the main job and the brief says a tap seeks), or opens the editor as in the prototype ("Tap a line to fix it")?
4. **The export first step only when there is a choice** (subtitles now, music later), or on every save, which 9.3 could be read to ask for?
5. **The default position:** AS-4's "lower edge about a tenth up" (my reading, also the prototype's code) or FINDINGS' 0.72 that the brief quotes? The founder should see both on a real take, because 0.72 clears TikTok's and Reels' buttons better.
6. **"Thin, Thick, Bold"** are AS-4's words; for a reader of English as a second language "Thick" and "Bold" are close. Keep, or "Regular, Bold, Heavy"? I kept the spec's words.
7. **The script snapshot (R6):** is it in slice 9's scope, or a known limit for release 1?
