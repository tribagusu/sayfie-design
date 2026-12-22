UX plan for Day 1 vs today (REV-9, slice 10): the once-only offer card on the Takes page with its making and failure states, the Day 1 card above the Select row, the "Today is Day N" card, the menus and confirmations, and the comparison page (layout, take picker, two trim strips, the line at the top, the script note) with its Export sheet and suggested caption; XR wireframes, states, edge cases, VoiceOver, Dynamic Type and copy.

# Day 1 vs today - UX

Written by the ux-designer on 2026-10-28 from [[brief]] (`design/day-one/brief.md`). The founder's five decisions ([[decisions]], "2026-10-28: Day 1 vs today, decided in grill mode") are final here; where I found a problem it is an open question (section 15), never a silent change. Detail: [[day-1-vs-today]] (workspace `docs/features/`, as corrected on the `docs-day-one-decided` branch) and SAYFIE.md REV-9 (v0.13.39), which wins where they differ.

It builds on approved designs and repeats none of them: [[ux]] and [[spec]] in `design/takes-dark/` (cards, More, the thumbnail and its badge), `design/select-delete/` (the Select row, the floating Record, the confirmations), `design/edit-page/` (the cover with ✕, the stage, the playback row, the trim look, Cover's text styles and Pro sheet, the Export sheet, the component scale) and `design/full-screen/` (Day 1 plays there, unchanged).

Read, nothing changed: sayfie-app `TakesView.swift`, `TakesView+Select.swift`, `TakeRows.swift`, `Router.swift`, `SaveToPhotosView.swift`; SayfieCore `TakeCard.swift`, `TakeLabel.swift`, `SelectionDeleteCopy.swift`, `ExportWords.swift`, `PhotosFailure.swift`; the prototype's `Features/DayOne/` and `DayOne.swift`. **`spec.md` will own geometry**; this file owns behaviour, states and words. Numbers here show rules.

---

## 0. Read first

- **"See how far you've come" goes.** The feature doc's Day 30 line presumes an improvement, which the copy rule forbids. I use "Record this script again to compare it with Day 1." (Q1).
- **The suggested caption after Share comes too late.** Share to TikTok or Instagram opens their composer at once; a caption offered after the share sheet closes cannot go in that post. Q2 proposes showing it during the wait, for Share only.
- **Keep the screen awake while a Day 1 video or a comparison is being made.** A 15 to 50 s export outlasts a 30 s Auto-Lock; the lock sends Sayfie to the background, and the rule then cancels the export. No doc says this yet (section 12).
- **Two stale lines in the feature doc** for Gilfoyle's docs PR: the edge case "A Day 1 video needs about 6 MB" (now about 12 MB), and the Day 30 copy (Q1).

---

## 1. The user goal

Dimas (B1) records "Our Coffee Story" for the first time.

- **Day 1:** "Keep how I sound today, so I can hear the difference later", without thinking about files or sizes.
- **Day 30 or later:** "Put my first try next to today's and post it", in a few taps, with nothing that tells him what to think of either.

The two jobs never happen on the same day, so they live apart: **the Takes page keeps** (the offer, the Day 1 card, the Day 30 card) and **the comparison page makes and sends**.

---

## 2. The flows

### F1 The offer (once in the app's life)

| # | Dimas does | He sees |
|---|---|---|
| 1 | Stops his first take (1 min 4 sec). The Edit page rises; he trims the start and taps ✕ | The cover goes down onto the Takes page. Under the header line, above Take 1's card: **"Keep a Day 1 video?"**, naming Take 1 |
| 2 | Taps **Keep my Day 1 video** | The same card: "Keeping your Day 1 video… 40%", a bar, **Cancel**. 5 to 8 s on the XR |
| 3 | Waits | The card becomes the **Day 1 card**: picture, "Day 1 video", "28 Sep · 30 sec · 11.8 MB". VoiceOver hears "Day 1 video kept." |
| 3b | Or taps **Not now** | The card fades out. The offer never comes back; every take's ⋯ still offers Keep as Day 1 video |

### F2 Later, from a menu

- ⋯ on a take card, **Keep as Day 1 video** (no Day 1 yet on this script): no question. The list scrolls to the top and the Day 1 slot shows the making state.
- ⋯ on a take card, **Replace Day 1 video**: a confirmation, then the making state in the Day 1 card's place. The old Day 1 stays until the new one is written.

### F3 Day 30

He opens the script on 27 Oct, Day 30. Above the Day 1 card: **"Today is Day 30"** with **Record again** and **Not now**. Record again opens the Record choice sheet (Split take, Full take), as the floating Record does. He records Take 6, the Edit page rises, ✕ brings him back. The Day 30 card is gone (he tapped it, and a take from day 30 now exists).

### F4 The comparison

| # | Dimas does | He sees |
|---|---|---|
| 1 | ⋯ on Take 6, **Compare with Day 1** (or ⋯ on the Day 1 card, **Compare**) | The comparison page rises from the bottom like the Edit page: "Day 1 vs Day 30", paused on the first frame with the large "Day 1" label |
| 2 | Taps play | Day 1 plays with its voice, then Day 30. Only the playing part is heard |
| 3 | Picks **Split screen** | Day 1 on top, Day 30 below, dimmed while it waits |
| 4 | Types "My English, Day 1 vs Day 30" under LINE AT THE TOP | The line on top of the preview as he types |
| 5 | Taps **Export**, then **Save to Photos** (the sheet said "720p" before he tapped) | "Preparing the 720p video… 40%", "Saving to Photos…", then **"Saved to Photos."** with the suggested caption and **Copy caption** |
| 6 | Copy caption, **Done**, then ✕ | Back on the Takes page, focus on Take 6's card |

### The slot above the Select row

```mermaid
stateDiagram-v2
    [*] --> Offer: back from the Edit page, kept length 15 s or more, offer unspent, no Day 1 in the app
    [*] --> Empty: otherwise
    Offer --> Making: Keep my Day 1 video
    Offer --> Empty: Not now (spends the offer)
    Making --> DayOne: written (spends the offer)
    Making --> Offer: Cancel (from the offer)
    Making --> Empty: Cancel (from a menu)
    Making --> Failed: no space, left the app, write failed
    Failed --> Making: Try again
    Failed --> Empty: Not now (spends the offer), or OK (from a menu)
    Empty --> Making: take menu, Keep as Day 1 video
    DayOne --> Replacing: take menu, Replace Day 1 video, confirmed
    Replacing --> DayOne: written, or Cancel, or failed (the old one stays)
    DayOne --> Empty: Delete Day 1 video, confirmed
```

---

## 3. Decision 1: the offer card

### Place: its own section between the header line and the Select row

The Takes page's `List` gains a section between the header line (words, Listen) and the cards' section, whose header is the Select row. That section holds, top to bottom, the **Day 30 card**, then the **Day 1 slot** (the offer, the making state, a failure, or the Day 1 card). Why:

- **The offer becomes the Day 1 card in place.** Nothing jumps: the answer appears where the question was.
- **Above the Select row means outside Select.** The row heads the takes only, so Day 1 is visibly not part of a selection, and the row's two-card rule counts takes only.
- **Far from the floating Record**, which sits at the bottom right over the last cards; at the top the card is never under it.
- **Above the take it names.** The take just edited is the first finished card (the list runs newest first), right under the offer.
- It scrolls away with the header line; the Select row still pins. "Pinned at the top" (decision 3) means first in the order, not sticky.

### When it shows

- No Day 1 video exists anywhere in the app, and the offer is unspent. **Spent by:** Not now, or a Day 1 video actually written (by this card or by a menu). A Keep that fails or is cancelled does not spend it.
- The user lands on a Takes page by closing the Edit page on a finished take whose **kept length** (after the cut, not the raw length) is **15 s or more**. Any take counts, a new one or an old one opened from the list.
- The card stays while the page stays, through a trip to the Home Screen. If the user leaves the page without answering, it comes back only when the rule above is met again.
- The take it names is deleted: the card goes, unspent.
- Never during recording or playback (PRV-4): it lives on the Takes page only.

### Its states

| State | Content | Actions |
|---|---|---|
| Offer | Calendar glyph, **"Keep a Day 1 video?"**, the body (section 13) | **Keep my Day 1 video** (primary), **Not now** (text) |
| Making | "Keeping your Day 1 video… 40%", a saffron bar on a `camLine` track | **Cancel** (text): back to Offer, nothing kept |
| Made | Becomes the Day 1 card (section 4); VoiceOver: "Day 1 video kept." | |
| Failed: no space | **"Your Day 1 video wasn't kept"** / "There isn't enough space on this iPhone. Free some space, then try again." | **Try again**, **Not now** |
| Failed: left the app | Same title / "Sayfie stopped when you left the app. Nothing was kept." | **Try again**, **Not now** |
| Failed: other | Same title / "The copy couldn't be made. Nothing was kept." | **Try again**, **Not now** |

- **The space check runs before the bar**, against the expected size plus the margin the prototype used (about 50 MB), so "no space" never shows after a wait.
- **No toast on success.** The Day 1 card appearing is the feedback.
- **One look for every prompt card** (the offer, its failures, the Day 30 card): `camBg`, the cards' radius, a 28 pt `camControl` disc with a 14 pt `camText` glyph beside the title, the body under them at full width, then the buttons. Saffron only on the button, as everywhere (saffron is for what can be pressed).

---

## 4. Decision 2: the Day 1 card

### How it reads apart from a take card

| | Take card (`design/takes-dark/`) | Day 1 card |
|---|---|---|
| Place | Under the Select row, newest first | Above the Select row, always first |
| Name | "Take 5" | **"Day 1 video"** |
| Detail | "1 min 6 sec · 54.8 MB · 1080p · today" | **"28 Sep · 30 sec · 11.8 MB"**: the date first, always absolute ("28 Sep", the year only when it differs), because Day 1 is a date |
| Picture | First frame of the kept range | First frame of the Day 1 video, with a **calendar badge** bottom left (the Split take badge's form: 18 x 18, `calendar` 12 `camText` on black 60%) |
| Tap | Opens the Edit page | **Plays it full screen** |
| ⋯ | Favorite, ..., Delete take | **Compare** (only when a take from a later day exists), **Delete Day 1 video** (destructive) |

Words, position and the badge carry the difference; no new colour.

- **Tap: full screen** (`design/full-screen/`, unchanged): no frame, no captions, no b-roll to draw. Opening and closing **cross-fade** (full screen's Reduce Motion path) for everyone, because the grow starts from a square crop that does not match the picture. ✕ or a swipe down returns to the Takes page, focus on the Day 1 card. Its error reads "Couldn't play this video. Its file can't be read." (a Day 1 is not a take).
- **Compare** opens the comparison with the newest take from a later day.

### In Select mode: present, dimmed, inert

The Day 1 card (and any prompt card) stays where it is at 45% (`EditButtonStyle.disabledOpacity`), its ⋯ hidden, not tappable, as Listen and Script are in the mode. Why not absent: hiding it would move every card up by about 90 pt the moment Select is tapped, and the user would lose the card they meant to pick. It sits above the Select row, so it never looks pickable. It never counts toward the row's two cards: with Day 1 and one take there is no Select row.

### The Takes page with Day 1 and no takes

The header line, the Day 1 card, then "No takes yet" and **"Tap Record to make a new take."** ("your first take" would be wrong: Day 1 came from one). No Select row. The Day 1 card's ⋯ holds Delete Day 1 video only.

---

## 5. Decision 3: the "Today is Day N" card

- **Place:** first in the section, above the Day 1 card.
- **Shows** when Day 1 is 29 or more calendar days old (a take made now would be Day 30 or later), N counting up each day it is not answered ("Today is Day 45").
- **Gone** when Record again or Not now is tapped (decision 3: "gone when tapped"), or once a take from day 30 or later exists. It never comes back for this Day 1; a replaced Day 1 starts its own 30 days.
- **Words:** **"Today is Day 30"**, "Record this script again to compare it with Day 1." (Q1).
- **Record again** (primary, `record.circle`): opens the Record choice sheet exactly as the floating Record does, Split take in progress included ("Carry on from sentence 6 of 8."). The card fades out when the sheet opens.
- **Not now** (text). No ✕: one way to say no, in words, the same on both prompt cards.
- No notification, ever.

---

## 6. Decision 4: menus and confirmations

### A take card's ⋯ (finished takes)

Order: Favorite, then the Day 1 items, Delete last (the order `TakeCard.menu` already plans for).

| Item | Glyph | Shown when |
|---|---|---|
| Favorite / Remove favorite | `star` / `star.slash` | Always (built) |
| **Compare with Day 1** | `rectangle.split.1x2` | The script has a Day 1 and this take is from a later calendar day (its Day N is 2 or more). Hidden on Day 1's own day and on earlier takes |
| **Keep as Day 1 video** | `calendar.badge.plus` | The script has no Day 1. Any length. No confirmation |
| **Replace Day 1 video** | `calendar.badge.clock` | The script has a Day 1, on every take, its source included (its cut may have moved) |
| Delete take | `trash`, destructive | Always (built) |

While a Day 1 video is being made anywhere, Keep and Replace are disabled (one copy at a time), and the source take's Delete take is disabled and its card cannot be picked in Select mode (the rule the unfinished card being kept already follows).

More's VoiceOver hint names what the menu holds: "Favorite, compare with Day 1, or delete this take." (built: "Favorite or delete this take.").

### The Day 1 card's ⋯

**Compare** (when a later-day take exists), a separator, **Delete Day 1 video** (destructive). Label "More, Day 1 video"; hint "Compare or delete your Day 1 video." (or "Delete your Day 1 video.").

### Confirmations (the system dialog, dark, as built)

| Action | Title | Message | Button |
|---|---|---|---|
| Replace | "Replace your Day 1 video?" | "Your Day 1 video from 28 Sep will be deleted, and Take 7 (28 Oct) becomes Day 1." | "Replace Day 1 video" (destructive) |
| Delete Day 1 | "Delete your Day 1 video?" | "This deletes the Day 1 video from 28 Sep (11.8 MB). Your takes stay." | "Delete Day 1 video" (destructive) |
| One project | "Delete “Our Coffee Story”?" (built) | "This deletes the script, its 3 takes (156.2 MB) and its Day 1 video." | "Delete project" (built) |
| One project, Day 1 only | as built | "This deletes the script and its Day 1 video." | as built |
| Several projects | "Delete 2 projects?" (built) | "This deletes their scripts, 15 takes (331.8 MB), 1 Split take in progress and 2 Day 1 videos." | "Delete 2 projects" (built) |

The decision's sentence ("Its Day 1 video will be deleted too.") is folded into the list the built messages already use (`TakeLabel.scriptDeleteMessage`, `SelectionDeleteCopy.projects`): same content, one sentence instead of two. Day 1 videos are named, not sized, because the takes carry the weight. The Replace message says the new date because it restarts the 30 days.

---

## 7. Decision 5: the comparison page

### 7.1 Shape: a cover from the bottom, like the Edit page

✕ at the top left (closes to the Takes page), the title **"Day 1 vs Day 30"** centred, the white **Export** pill at the top right. Pinned dark, tint `accent`, portrait only. Why a cover rather than a pushed page:

- **The trim strips are dragged sideways**, the gesture that made the Edit page a cover (decisions, 2026-10-17): a back swipe would fight the handles.
- **It is a mode with a start and an end**: make a video, send it, leave. Nothing is kept, so ✕ needs no question and no auto-save. The page opens fresh each time (Q3).
- It looks and closes like the page the user already knows.

### 7.2 Zones on the XR

The stage and the playback row stay fixed; the controls under them scroll.

| Zone | Rule |
|---|---|
| Top bar | ✕, title, Export (`design/edit-page/` spec, "Top bar"; ✕ in place of Back) |
| Stage | `black`, about 42% of the height (380 on the XR), never under 240; the output aspect-fit (9:16 is 214 x 380; 16:9 is 382 x 215), sharp, radius 0 |
| Playback row | The Edit page's, without full screen: the time ("0:12 / 1:00", the whole comparison), play and pause centred |
| Controls | Scroll. In this order: the script note (only when changed), LAYOUT, PARTS, LINE AT THE TOP. 16 gutter, the Edit page's rhythm |

No full-screen button: the stage already shows exactly what exports, and the full-screen view draws an Edit page stage, not this composition.

### 7.3 The preview

- **One composition for the preview and the export** (brief): every label, the line and the dimming are pixels in the video, never controls over it. So nothing else is drawn on the stage: no play disc, no hint, no handles.
- **A tap** plays and pauses, in both layouts. At the end it stops and returns to 0:00 (the Edit page's rule).
- **Split screen: a drag on a half moves that picture inside its half** (Frame's gesture); a tap still plays and pauses.
- **The labels**, drawn into the video: "Day 1" or "Day 30" in Bricolage Bold, the date under it smaller, both **white on a black 60% plate**. The worst case (the plate over a white frame) is 5.74 : 1, so it reads over any picture. The date stays white: 79% white on that plate is 4.31, a fail.
  - **One after the other:** large and centred in the upper third (above the mouth) for the part's first 1.5 s, then small at the top left for the rest.
  - **Split screen:** small at each half's top left from the start, at full strength even on the dimmed half, so the user always knows which is which.
- **The line at the top**, when written: centred across the top in its Cover style, inside the platforms' top safe zone; the small labels sit under it. In Split screen it crosses the top of the top half, above Day 1's label.
- **The waiting half** (Split screen) is dimmed (black 50% over it) while it waits on its first frame or holds its last.
- Only the playing part is heard. No music, no transitions, no app name.

### 7.4 LAYOUT

The Edit page's segmented control, full width: **One after the other** | **Split screen**. One after the other is the default. Under it, only while Split screen is chosen: "Drag a half to move its picture." (12 `camText2`). Switching keeps the time position, the parts, the crops and the line.

### 7.5 The take picker

The first row of PARTS: **Take**, with "Take 6 · Day 30" at the right.

- **Two or more takes from later days:** a row button (the Edit page's), with `chevron.up.chevron.down`, opening the system menu: "Take 6 · Day 30 · 27 Oct" with a check on the current one, then "Take 5 · Day 12 · 9 Oct", newest first. Only finished takes from a later calendar day than Day 1.
- **Exactly one:** the same words with no face and no chevron, not a button.
- **Changing the take** resets that part's range (its first 30 s) and its crop, keeps the layout, Day 1's range and the line, and updates the title ("Day 1 vs Day 12").

### 7.6 The two trim strips (the brief's question)

**Decision: each part gets a small filmstrip of its whole source with the Edit page's trim look**, plus the Edit page's **Start here** and **End here** as the way that needs no drag. Not steppers, not a zoomable track.

| Part | Rule |
|---|---|
| Label row | Left: "Day 1 · 28 Sep" (13 SemiBold `camText`, date `camText2`). Right: "0:00 to 0:30 · 30 sec" (12 SemiBold `camText2`, tabular) |
| Strip | Full width (382), about 44 tall, tiles of the source's frames. **Day 1:** the whole Day 1 video (30 s or less, about 13 pt a second). **Today:** the take's whole kept range (a 1 min 10 sec take is about 5.5 pt a second, so 30 s is 164 pt) |
| Kept range | Framed as the Edit page's selected clip: the white 2 pt outline, saffron handles just outside each end (they fit in the 16 gutter at the strip's edges), the rest under black 65% |
| Playhead | The 2 pt white line, on the strip of the part under the comparison's time only |
| Drag a handle | Moves that end; the preview pauses and shows the frame under it; the held bubble shows "0:12.4". **At most 30 s:** past it, the other end follows (the prototype's rule); at least 1 s (or the whole source if shorter) |
| Any other drag, or a tap | Moves the playhead there. Inside the kept range it is a seek in the comparison. **Outside it**, the preview pauses on that frame of that part (it is not in the video yet), the way the Edit page shows a cut end while the clip is selected; Play starts from the part's kept start |
| Start here / End here | One hint row under both strips: "Drag the ends of a part to trim it." with **Start here** and **End here** (the Edit page's small buttons). They act on the part the playhead is in, so a tap outside the range then End here extends it. Disabled when the result is unchanged or under 1 s |
| Section caption | "PARTS · UP TO 30 SEC EACH" |

Why this one:

- **It is the trim the user already knows** from the Edit page: the same outline, handles, bubble and buttons, so nothing new to learn.
- **Both sources are short.** Day 1 is 30 s or less, and a re-recorded script is about as long as the first one (this script reads in 1 min 5 sec), so the window is 100 pt or more in the common case.
- **A tap never changes a range.** The prototype's TrimBar, or a "tap outside moves an end" rule, would let a stray tap while scrolling cut a part. Here a tap only moves the playhead; changing a range takes a handle or a named button (WCAG 2.5.7).
- **Steppers** (Starts and Length, B-Roll's pattern) were rejected: four controls, about 180 pt, and no picture of where the cut falls.
- **A zooming track** (the Edit page's) was rejected: two tracks with fixed playheads on one page is too much for a control the decision log already expects to go mostly unused.

The cost: a long take (5 min or more) gives about 1.3 pt a second, so a handle is coarse. The bubble shows the exact time, and Start here and End here are exact. If the walk shows it matters, add Photos' zoom on a held handle later.

### 7.7 LINE AT THE TOP

- A field (the Edit page's): placeholder **"For example: My English, Day 1 vs Day 30"**, with the real N. Empty by default, which means no line in the video.
- **48 characters at most** (one line at 1080 wide). At 48 the field stops and "48 characters at most." shows under it.
- **Cover's style tiles**, always shown: Band (free), then Outline, Soft, Serif, Block with **PRO** on Free. A PRO tile on Free opens Cover's dark Pro sheet showing the styles on the current frame ("Four more styles with Pro" ... "Keep the free style"); the choice stays on Band. Pro chosen while Pro, then Pro ends: the export falls back to Band, as Cover does.
- No size, colour or position: the line has one place and one size.
- **The keyboard** (dark): the field rides on it with **Done**, as in Cover; the stage shrinks to the space left so the line shows live.

### 7.8 The script note

When the script's text differs from Day 1's snapshot: the Edit page's band, first in the controls, `pencil.line` 14 and **"Your script has changed since Day 1."** (13 SemiBold `camText`). Information only: no button, no dismiss, nothing blocked.

### 7.9 Export

The pill opens the Edit page's dark Export sheet, shortened. Everything happens in the one sheet.

| Step | Content |
|---|---|
| Rows | **Quality** row only. Pro: "1080p", "Saves and shares in 1080p." Free: "720p", "Saves and shares in 720p." and "Pro saves in 1080p." Then a footnote: "Sayfie doesn't keep this video. You can make it again any time." Then **Save to Photos** (primary) and **Share** (secondary) |
| Space | Checked on the tap, before any progress: "There isn't enough space on this iPhone. This video needs about 40 MB free." (the expected size plus the margin) |
| Photos primer | The dark primer, the first time ever (built) |
| Preparing | "Preparing the 720p video… 40%", a bar, **Cancel** (back to the rows, nothing left behind). The pill's sheet cannot be swiped away here (built) |
| Saving | "Saving to Photos…" |
| Saved | **"Saved to Photos."**, then SUGGESTED CAPTION: an editable field holding "My English, Day 1 vs Day 30. #Day1vsToday #sayfieapp", the line "For your post. Nothing is added to the video.", **Copy caption** (primary; for 2 s it reads "Copied" with a check, and VoiceOver hears "Copied."), **Done** (text, closes the sheet) |
| Share | Preparing, then the system share sheet over the Export sheet. A completed share: the Export sheet shows the caption step without "Saved to Photos.". A cancelled one: back to the rows, no caption, the file removed |
| Failed | **"Couldn't make the video"** with "Sayfie stopped when you left the app. Nothing was saved." or "The video couldn't be made. Try again."; Photos' own failures keep their built title and words ("Couldn't save to Photos", `PhotosFailure`). **OK** returns to the rows |

- **The quality is said in the sheet before the tap**, never after (SHR-1); the progress line repeats it.
- **No praise anywhere**: "Saved to Photos." and nothing more (the built take message, "The take stays in Sayfie too.", does not apply: nothing is kept).
- After Done the page stays as it was, so the user can also export Split screen, or Share after saving.
- The saved video's name in Files and AirDrop: "Day 1 vs Day 30.mp4".

---

## 8. Wireframes (XR, 414 x 896 pt, default text size)

`[ ]` a button, `( )` a disc, `▤` filmstrip tiles, `░` dimmed, `⋯` More.

### T1 The offer, after the first take

```
 y    0 +--------------------------------+
     44 | < Projects               Script|
     93 | Our Coffee Story               |  large title
    148 | 142 words · 1 min 5 sec  (🎧)  |  header line
    208 | +----------------------------+ |  the Day 1 section
        | | (📅) Keep a Day 1 video?   | |  disc 28 + title
        | | Sayfie keeps the first 30  | |  body 13 camText2,
        | | seconds of Take 1 as a     | |  full card width
        | | separate video, without    | |
        | | your edits. It takes about | |
        | | 12 MB and stays only on    | |
        | | this iPhone. In a few      | |
        | | weeks, record this script  | |
        | | again and watch the two    | |
        | | together.                  | |
        | | [Keep my Day 1 video] Not now| primary 36 + text, 44 touch
        | +----------------------------+ |
        | +----------------------------+ |  one card: no Select row
        | |[pic] Take 1             ⋯  | |
        | |      1 min 4 sec · 52.1 MB | |
        | |      · 1080p · today       | |
        | +----------------------------+ |
    802 |                     [◉ Record] |  floating, unchanged
    896 +--------------------------------+
```

### T2 The slot's other states (card only)

```
Making                                  Failed (left the app)
+----------------------------+          +----------------------------+
| (📅) Keeping your Day 1    |          | (⚠) Your Day 1 video       |
|      video… 40%            |          |     wasn't kept            |
| ████████████░░░░░░░░░░░░░  |          | Sayfie stopped when you    |
| Cancel                     |          | left the app. Nothing was  |
+----------------------------+          | kept.                      |
                                        | [Try again]  Not now       |
                                        +----------------------------+
```

From a menu the failure's second button is **OK** (there is no offer to spend); Replace's failure reads "Your Day 1 video wasn't replaced" and adds "Your Day 1 video from 28 Sep stays."

### T3 Day 30, Day 1 and the takes

```
    148 | 142 words · 1 min 5 sec  (🎧)  |
    208 | +----------------------------+ |
        | | (📅) Today is Day 30       | |
        | | Record this script again   | |
        | | to compare it with Day 1.  | |
        | | [◉ Record again]  Not now  | |
        | +----------------------------+ |
        | +----------------------------+ |
        | |[pic ] Day 1 video       ⋯  | |  calendar badge on the pic
        | |[📅  ] 28 Sep · 30 sec ·    | |
        | |       11.8 MB              | |
        | +----------------------------+ |
        |                         Select |  the Select row pins here
        | +----------------------------+ |
        | |[pic] Take 5             ⋯  | |
        | +----------------------------+ |
        | |[pic] Take 4             ⋯  | |
```

### T4 Select mode

```
        | +----------------------------+ |
        | |░[pic] Day 1 video░░░░░░░░░░| |  45%, no ⋯, inert
        | +----------------------------+ |
        | 2 selected              Cancel |
        | +============================+ |
        | |[pic] Take 5             (✓)| |  picked, saffron ring
        | +----------------------------+ |
        | |[pic] Take 4             ( )| |
```

### T5 Day 1, no takes

```
    148 | 142 words · 1 min 5 sec  (🎧)  |
    208 | +----------------------------+ |
        | |[pic ] Day 1 video       ⋯  | |  ⋯ holds Delete only
        | |[📅  ] 28 Sep · 30 sec ·    | |
        | |       11.8 MB              | |
        | +----------------------------+ |
        | No takes yet                   |
        | Tap Record to make a new take. |
    802 |                     [◉ Record] |
```

### T6 A take's ⋯, Day 30 (the system menu)

```
        | |[pic] Take 6             ⋯  | |
        |          +--------------------+ |
        |          | Favorite         ☆ | |
        |          | Compare with Day 1 ▥| |
        |          | Replace Day 1 video| |
        |          |--------------------| |
        |          | Delete take      🗑 | |  system red
        |          +--------------------+ |
```

### C1 The comparison, One after the other, the large label (0:00.4)

```
 y    0 +--------------------------------+
     44 | ✕      Day 1 vs Day 30  [Export]|  top bar
     92 |         +-------------+        |
        |         |   +-----+   |        |  stage 380: output 9:16,
        |         |   |DAY 1|   |        |  214 x 380, centred
        |         |   |28 Sep   |        |  large label, upper third,
        |         |   +-----+   |        |  white on black 60%
        |         |   (face)    |        |
    472 |         +-------------+        |
    476 | 0:00 / 1:00       (▶)          |  playback row 36
    512 |--------------------------------|  controls scroll from here
        | LAYOUT                         |
        | [One after the other|Split scr]|  segmented 30
        | PARTS · UP TO 30 SEC EACH      |
        | Take           Take 6 · Day 30 ⇕| row button 44 (2+ takes)
        | Day 1 · 28 Sep  0:00 to 0:30 · 30 sec
        |▐|▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤▤|▌| Day 1 whole, all kept
        | Day 30 · 27 Oct 0:00 to 0:30 · 30 sec
        |▐|▤▤▤▤▤▤▤▤▤▤▤▤▤|▌░░░░░░░░░░░░░░░| the take, first 30 s kept
        | Drag the ends of a  [Start here]|
        | part to trim it.    [End here]  |  hint + the two small buttons
        | LINE AT THE TOP                |
        | [For example: My English, Day…]|  field 40
        | [Aa][Aa][Aa][Aa][Aa]           |  Band free, four PRO (Free)
        | Band Outline Soft Serif Block  |
        +--------------------------------+
```

With a script change, the band "✎ Your script has changed since Day 1." comes first, above LAYOUT.

### C2 Later in the Day 30 part, small labels and the line

```
     92 |         +-------------+        |
        |         | My English, |        |  the line, Band style
        |         | Day 1 vs 30 |        |
        |         |[Day 30]     |        |  small label under it
        |         |[27 Oct]     |        |
        |         |   (face)    |        |
    472 |         +-------------+        |
    476 | 0:41 / 1:00       (‖)          |
        | ... Day 30 strip carries the playhead ...
```

### C3 Split screen, portrait, Day 1 playing

```
     92 |         +-------------+        |
        |         |[Day 1]      |        |  top half: Day 1, playing
        |         |[28 Sep]     |        |
        |         |   (face)    |        |
        |         |-------------|        |
        |         |[Day 30]░░░░░|        |  bottom: first frame, dimmed
        |         |░░░(face)░░░░|        |  label at full strength
    472 |         +-------------+        |
    476 | 0:08 / 1:00       (‖)          |
        | LAYOUT                         |
        | [One after the other|Split scr]|  Split chosen
        | Drag a half to move its picture.|
```

### C4 A landscape take against a portrait Day 1 (output portrait)

```
One after the other, Day 30 part          Split screen
+-------------+                           +-------------+
|[Day 30]     |  black                    |[Day 1]      |  Day 1 fills its half,
|             |                           |   (face)    |  cropped a little above
|+-----------+|                           |-------------|  the middle
||(landscape)||  fitted whole,            |[Day 30]     |  the landscape take
|+-----------+|  never cropped            | (face, crop)|  fills its half, cropped
|             |  black                    +-------------+  round the centre
+-------------+
```

Both parts landscape: the output is 16:9 (the stage 382 x 215), Split screen side by side, Day 1 on the left.

### C5 The take picker open

```
        | Take           Take 6 · Day 30 ⇕|
        |      +-------------------------+|
        |      | ✓ Take 6 · Day 30 · 27 Oct||
        |      |   Take 5 · Day 12 · 9 Oct ||
        |      |   Take 3 · Day 2 · 29 Sep ||
        |      +-------------------------+|
```

### C6 A handle held on the Day 30 strip

```
        | Day 30 · 27 Oct 0:08 to 0:30 · 22 sec
        |          [0:08.2]              |  held bubble, saffron
        |░░░░░░▐|▤▤▤▤▤▤▤▤▤|▌░░░░░░░░░░░░░| start handle dragged
```

The stage shows the frame under the handle, paused.

### C7 Writing the line (keyboard up)

```
     44 | ✕      Day 1 vs Day 30  [Export]|
     92 |          +---------+           |  the stage shrinks to what
        |          |My Engli…|           |  is left; the line live
        |          | (face)  |           |
        |          +---------+           |
        | [My English, Day 1 vs Day 30 ][Done]|  field rides the keyboard
        |================================|
        |            keyboard            |
```

### E1 Export, Free

```
        |▒Cancel        Export          ▒|
        |▒+----------------------------+▒|
        |▒| Quality              720p  |▒|
        |▒| Saves and shares in 720p.  |▒|
        |▒| Pro saves in 1080p.        |▒|
        |▒+----------------------------+▒|
        |▒Sayfie doesn't keep this video.▒|
        |▒You can make it again any time.▒|
        |▒[▓   ⤓ Save to Photos       ▓]▒|
        |▒[    ⤒ Share                 ]▒|
```

Pro: "1080p" and "Saves and shares in 1080p." with no third line.

### E2 Preparing, E3 Saved with the caption

```
Preparing                               Saved
+------------------------------+        +------------------------------+
| Preparing the 720p video…    |        | Saved to Photos.             |
| ███████████░░░░░░░░░  40%    |        | SUGGESTED CAPTION            |
| Cancel                       |        | +--------------------------+ |
+------------------------------+        | | My English, Day 1 vs Day | |
                                        | | 30. #Day1vsToday         | |
                                        | | #sayfieapp               | |
                                        | +--------------------------+ |
                                        | For your post. Nothing is    |
                                        | added to the video.          |
                                        | [▓ ⧉ Copy caption         ▓] |
                                        | Done                         |
                                        +------------------------------+
```

---

## 9. Empty, loading, error

| Where | Empty | Loading | Error |
|---|---|---|---|
| Day 1 slot | Nothing drawn (no Day 1, no offer) | The making state, with Cancel | Failed states in the card (section 3); Try again |
| Day 1 card | | The picture slot in `camControl` until the frame is ready (the take card's rule) | Unreadable file: the slot stays grey; full screen shows its error; Compare shows the page error; Delete still works |
| Takes page | "No takes yet" / "Tap Record to make a new take." under the Day 1 card | As built | As built |
| Comparison stage | | Black at the output's shape, a spinner after 0.5 s; the controls work, **Export disabled** until the first frame | "Couldn't make the preview. The Day 1 video's file can't be read." (or "Take 6's file can't be read."), centred, 15 `camText2`; Export disabled; ✕ works |
| Comparison after a change | | The stage holds its last frame while the composition rebuilds (the prototype waited 350 ms after the last change); a spinner only past 0.5 s | As above |
| Trim strips | | Tiles in `camControl` until loaded; handles work at once | Tiles stay grey; trimming still works by time |
| Export sheet | | Preparing with a bar, Saving | Section 7.9 |

---

## 10. Decision 6: VoiceOver and Dynamic Type

### VoiceOver

| Element | Label, value, traits | Hint, actions |
|---|---|---|
| Offer card | Header "Keep a Day 1 video?", then the body as static text | Not focused on appearance and not announced (calm); found in reading order before the takes |
| Keep my Day 1 video / Not now | Buttons | "Not now": hint "The offer won't come back." |
| Making | "Keeping your Day 1 video", value "40 percent", updates frequently; Cancel | On success: announcement "Day 1 video kept." and focus on the Day 1 card |
| Not now done | | Focus moves to the first card under the slot |
| Day 1 card | One button: "Day 1 video, 28 Sep · 30 sec · 11.8 MB" | Hint "Plays it full screen." The badge and picture hidden |
| Its More | "More, Day 1 video" | "Compare or delete your Day 1 video." |
| Day 1 card in Select mode | Dimmed (disabled) | |
| Day 30 card | Header "Today is Day 30", the line, then "Record again" (hint "Asks how you want to record.", Record's) and "Not now" | "Not now": hint "The card won't come back." |
| Comparison title | Header "Day 1 vs Day 30" | |
| ✕ | "Close" | The escape gesture closes the page too |
| Export pill | "Export" | Disabled while the preview loads |
| Stage | "Preview", value "Day 1, then Day 30" (One after the other). The labels and the line are pixels in the video, so the value says them; they are not separate elements | **Magic Tap** plays and pauses |
| Stage halves (Split) | "Day 1 picture" and "Day 30 picture", value "Centred" or "Moved" | Custom actions Move up, Move down, Move left, Move right, Centre (Frame's words) |
| Playback row | The time is one adjustable element "Position", value "12 seconds of 1 minute", 5 s a swipe (1 s under 30 s); Play / Pause button | |
| Layout | The segmented control's own semantics | |
| Take row | "Take, Take 6, Day 30", button with a menu (2+ takes) or static text | "Choose another take of this script." |
| Each part | Two adjustable elements: "Day 1 start", value "0 seconds"; "Day 1 end", value "30 seconds, 30 seconds long". 1 s a swipe, clamped by the 30 s and 1 s rules. The strip picture hidden | |
| Start here / End here | "Start Day 30 here" / "End Day 30 here", naming the part they act on | |
| Line field | "Line at the top", text field, value the text | "Optional. 48 characters at most." |
| Style tiles | "Band, selected"; "Outline, Pro" | |
| Script note | Static text | |
| Export steps | Titles as static text; progress "Preparing the 720p video", value "40 percent"; "Saved to Photos." announced; "Copied." announced | |

**Order on the comparison page:** Close, title, Export, the stage (or its two halves), Position, Play, then the controls top to bottom.

### Dynamic Type (to AX5)

- **Prompt cards:** the disc stays 28 beside the title (top aligned, the title wraps); the body full width; the buttons stack full width, primary on top, Not now under it as a 44 pt full-width text button.
- **Day 1 card:** the take card's AX layout (picture 64 with the name beside it, the detail under the picture, More top aligned).
- **Floating Record** docks at accessibility sizes (built rule); the cards end 12 above the dock.
- **Comparison:** the stage drops to 30% of the height (about 270 on the XR), the controls scroll. LAYOUT becomes two 44 pt rows with a check at accessibility sizes (two long labels cannot share a segmented control). Label rows stack (the part over its times). The hint goes above Start here and End here. Style tiles keep their size; their names wrap under them. The playback time grows; play stays 44.
- **Export sheet:** as the Edit page's (it scrolls).
- Bold Text and Increase Contrast come from the tokens, unchanged.

### Contrast

Every pair is an existing one (`design/takes-dark/` and `design/edit-page/` specs: `camText2` on `camBg` 11.17, `accent` on `camBg` 9.39, the saffron bar on `camLine` over `camBg` 5.68, the badge 5.74). The one new pair is the labels in the video: **white on black 60% over a white frame, 5.74**. The dimmed card in Select mode and the dimmed half are disabled or picture content, which WCAG exempts.

### Targets

Every control 44 x 44 or more: the prompt cards' buttons (36 drawn, 44 touched), More, the Take row, the handles (44 x 60 touch), Start here and End here (30 drawn, 44 touched), the style tiles, ✕, the Export pill.

---

## 11. Edge cases, by severity

| # | Case | Behaviour |
|---|---|---|
| 1 | **Auto-Lock during an export (15 to 50 s) or the making** | The screen stays awake while either runs, so the lock never cancels them |
| 2 | **Leaving the app during either** | Cancelled cleanly, nothing partial kept; on return the card or the sheet says so and offers Try again or OK |
| 3 | **Not enough space** | Checked before the progress, against the expected size plus a margin; said in the card or the sheet |
| 4 | **The source take deleted while its copy is made** | Its Delete is disabled and it cannot be picked until the copy ends |
| 5 | **Replace fails or is cancelled** | The new file is written before the old one goes; on failure or Cancel the old Day 1 card returns, and the failure says "Your Day 1 video from 28 Sep stays." |
| 6 | Day 1 kept from a menu before the offer ever showed | The offer is spent; the card never appears |
| 7 | A take of 1 min 10 sec trimmed to 12 sec | Kept length counts: no offer from it |
| 8 | Day 1's file unreadable (a restore, a failed write found later) | Section 9; Delete works so the user can make a new one |
| 9 | The script edited after Day 1 | The note on the comparison page; nothing blocked |
| 10 | Travelling across time zones | Day N is counted in the phone's current zone (the decision's default; the design found no reason to change it). A label may differ by one between two exports made in different zones |
| 11 | Portrait and landscape mixed | Output portrait; One after the other fits the odd one out on black, Split screen fills each half by cropping (C4). Changing the take to another orientation resets that part's crop |
| 12 | Share cancelled | Back to the rows, no caption, the temporary file removed |
| 13 | Photos access off | The built "Sayfie isn't allowed to add to Photos. Turn it on in Settings." |
| 14 | Day 1 replaced by a newer take | Takes now older than Day 1 lose Compare with Day 1; a Day 30 card dismissed for the old Day 1 can come again 30 days after the new one |
| 15 | A Day 1 shorter than 1 s (kept from a menu) | The part's minimum is its whole length |
| 16 | Record tapped while a copy is being made | The camera opens and the copy carries on. Gilfoyle to check on the XR that recording drops no frame meanwhile; if it does, the camera waits for the copy (section 12) |
| 17 | Leaving the Takes page while a copy is being made | The copy carries on (owned by the store, not the view); the Day 1 card is there on return |

---

## 12. Notes for engineering (for Gilfoyle and `spec.md`)

- **Screen awake:** `isIdleTimerDisabled` while the Day 1 copy or the comparison export runs; restored at the end, on Cancel and on failure.
- **The copy's owner** is the store (or an app-level keeper), not `TakesView`, so leaving the page does not cancel it (edge 17); the scene going to the background does (edge 2). One copy at a time.
- **Rules and words in SayfieCore** (one `DayOneCopy`, one rule type): the offer's eligibility (kept length 15 s or more, no Day 1 in the app, unspent), the Day 30 card's, the menu items per take, Day N, the follow rule of the strips, every string in section 13. Pure, so tested in the package (the test pyramid).
- **The Takes page's `List`** gains one section between the header line and the cards; `cardIDs`, the Select row's count and `selection.keep` stay takes only.
- **Full screen from the Takes page**: the full-screen view presented with a plain source (the Day 1 file), no stage to grow from, the cross-fade.
- **The comparison is a cover** like `Router.editing`, not a route on the path.
- **Labels and the line are composition layers**, the same compositor for the preview and the export (brief), so the 5.74 plate is in the pixels.
- **The strips claim horizontal drags only**, so the controls still scroll vertically over them.

---

## 13. Copy

Status: New, Changed (against built or doc words), Kept. No em or en dash anywhere; numbers are examples.

### The Takes page

| String | Status | Note |
|---|---|---|
| Keep a Day 1 video? | Kept (feature doc) | |
| Sayfie keeps the first 30 seconds of Take 1 as a separate video, without your edits. It takes about 12 MB and stays only on this iPhone. In a few weeks, record this script again and watch the two together. | Changed (tuned) | Same content, plus "without your edits" (shown only when the take has edits beyond the cut), so a Day 1 without captions does not look broken. The size is the take's estimate, rounded |
| Sayfie keeps Take 1 (22 sec) as a separate video, ... | New | The variant for a take under 30 s |
| Keep my Day 1 video / Not now | Kept | |
| Keeping your Day 1 video… 40% / Replacing your Day 1 video… 40% / Cancel | New | |
| Your Day 1 video wasn't kept / Your Day 1 video wasn't replaced | New | Titles of the failures |
| There isn't enough space on this iPhone. Free some space, then try again. | New | |
| Sayfie stopped when you left the app. Nothing was kept. | New | |
| The copy couldn't be made. Nothing was kept. | New | |
| Your Day 1 video from 28 Sep stays. | New | Replace's failure |
| Try again / OK | Kept (system words) | |
| Day 1 video kept. / Day 1 video replaced. / Day 1 video deleted. | New | VoiceOver announcements only |
| Day 1 video / 28 Sep · 30 sec · 11.8 MB | New | The Day 1 card |
| Plays it full screen. / More, Day 1 video / Compare or delete your Day 1 video. | New | VoiceOver |
| Compare / Delete Day 1 video | Kept (decision) | The Day 1 card's menu |
| Today is Day 30 | Kept | |
| Record this script again to compare it with Day 1. | Changed | Was "Record a take and see how far you've come." (Q1) |
| Record again / Not now | Kept / New | |
| Tap Record to make a new take. | New | The empty hint when a Day 1 exists |
| Compare with Day 1 / Keep as Day 1 video / Replace Day 1 video | Kept (decision) | Take menu items |
| Favorite, compare with Day 1, or delete this take. | Changed | More's hint names the items present |
| Replace your Day 1 video? / Your Day 1 video from 28 Sep will be deleted, and Take 7 (28 Oct) becomes Day 1. / Replace Day 1 video | Changed | Was "Your current Day 1 video will be deleted."; the date says the 30 days restart |
| Delete your Day 1 video? / This deletes the Day 1 video from 28 Sep (11.8 MB). Your takes stay. / Delete Day 1 video | New | The built take message's form |
| This deletes the script, its 3 takes (156.2 MB) and its Day 1 video. / ... and 2 Day 1 videos. | Changed | The decision's "Its Day 1 video will be deleted too." folded into the built list |
| Couldn't play this video. Its file can't be read. | New | Full screen's error for a Day 1 |

### The comparison page

| String | Status | Note |
|---|---|---|
| Day 1 vs Day 30 | Kept | The title, the real N |
| Close / Export | Kept | |
| LAYOUT / One after the other / Split screen | Kept (prototype) | |
| Drag a half to move its picture. | Changed | Was on the picture; now under the control |
| PARTS · UP TO 30 SEC EACH | New | |
| Take / Take 6 · Day 30 / Take 6 · Day 30 · 27 Oct | New | The picker |
| Choose another take of this script. | New | VoiceOver hint |
| Day 1 · 28 Sep / 0:00 to 0:30 · 30 sec | New | Label rows |
| Drag the ends of a part to trim it. | New | The Edit page's hint, for parts |
| Start here / End here / Start Day 30 here / End Day 30 here | Kept / New | The VoiceOver labels name the part |
| Day 1 start / Day 1 end / 30 seconds, 30 seconds long | New | VoiceOver |
| LINE AT THE TOP / For example: My English, Day 1 vs Day 30 / 48 characters at most. | New | |
| Band / Outline / Soft / Serif / Block / PRO | Kept (Cover) | |
| Four more styles with Pro / Here is how each one looks on the frame you picked. / Keep the free style | Kept (Cover) | |
| Your script has changed since Day 1. | Kept | |
| Preview / Day 1, then Day 30 / Day 1 picture / Day 30 picture / Centred / Moved / Centre | New | VoiceOver |
| Couldn't make the preview. The Day 1 video's file can't be read. / Take 6's file can't be read. | New | |
| Day 1 / Day 30 / 28 Sep | Kept | Drawn into the video |

### Export

| String | Status | Note |
|---|---|---|
| Export / Cancel / Quality / 1080p / 720p / Pro saves in 1080p. | Kept (Edit page) | |
| Saves and shares in 1080p. / Saves and shares in 720p. | Kept / Changed | Free drops "The take stays in full quality in Sayfie." |
| Sayfie doesn't keep this video. You can make it again any time. | New | Says where the video is not |
| Save to Photos / Share | Kept | |
| There isn't enough space on this iPhone. This video needs about 40 MB free. | New | |
| Preparing the 720p video… 40% | Changed | "copy" becomes "video": there is no take to copy |
| Saving to Photos… / Saved to Photos. | Kept | No praise after it |
| SUGGESTED CAPTION / My English, Day 1 vs Day 30. #Day1vsToday #sayfieapp | Kept | |
| For your post. Nothing is added to the video. | Changed | The prototype's "Copy it into your post, change it, or leave it. Nothing is added to the video.", shorter |
| Copy caption / Copied / Done | Kept (prototype) | |
| Couldn't make the video / Sayfie stopped when you left the app. Nothing was saved. / The video couldn't be made. Try again. | New | |
| Couldn't save to Photos and the `PhotosFailure` messages | Kept | |

---

## 14. Risks

- **The Day 1 section pushes the takes down** by about 90 pt (one Day 1 card) to 230 pt (with the Day 30 card) on a script used only for takes (the decision log's risk). Mitigation: the section scrolls away, and the Day 30 card leaves on its first answer. Judge on the XR walk.
- **The strips may go unused**, and are coarse on long takes (7.6). Cheap to keep; zoom on hold only if the walk asks.
- **Split screen's crop has no visible non-drag control.** VoiceOver and Switch Control get the Move and Centre actions; a pointer user who cannot drag keeps the default crop (a little above the middle, which suits a face). Accepted for this version; a visible Centre button later if needed.
- **The offer depends on closing the Edit page.** A user who records and leaves the app from the Edit page never meets it until later; the menu item still works.
- **System surfaces** (the menu, the dialogs, the share sheet) follow the phone's appearance, as everywhere (`design/edit-page/` ux R13).

---

## 15. Open questions

### For the founder

- **Q1. The Day 30 line.** The feature doc's "Record a take and see how far you've come." presumes an improvement, against the copy rule ("the app never says You improved"). **Recommendation:** "Record this script again to compare it with Day 1." It says what to do and what happens, and the user judges. The cost: a little less pull.
- **Q2. The suggested caption for Share.** Decided: shown after a save or a share that worked. After Save to Photos that fits (the user posts later from Photos). After Share the post is already written: TikTok and Instagram open their composer from the share sheet. **Recommendation:** for Share only, show the caption with Copy caption **during** "Preparing…" (15 to 50 s of waiting), so it is on the clipboard before the composer opens; after Save to Photos keep it as decided. Still nothing copied without a tap.
- **Q3. Remember the comparison's settings?** Today ✕ forgets the layout, the trims and the line, because nothing is kept. **Recommendation:** no, for this version. It is quick to set again, and remembering means a stored draft per script for a video the app never keeps. Revisit if the walk shows people export the same comparison twice.

### For Gilfoyle

- **G1.** Record during the copy (edge 16): does the XR drop a frame while the 5 to 8 s encode runs? If yes, the camera waits for it.
- **G2.** Full screen opened from the Takes page with a plain source (section 12): no change to the view's design, but a new presenter path.
- **G3.** The feature doc's "A Day 1 video needs about 6 MB" (section 6, edge cases) and its Day 30 copy, for the docs PR.

---

## 16. For the ui-designer: the screens to draw

A new `day-one.pen` in `design/day-one/` (never edit an existing `.pen`), exported at 2x to `exports/`, iOS 18 chrome on the XR. The take cards, the Select row, the floating Record, the system menu and dialogs, the stage, the playback row, the trim look, Cover's tiles and the Export sheet are copied from the approved designs, not redrawn.

| File | What |
|---|---|
| `00-board.png` | Every screen, plus the prompt card's states side by side (offer, making, the three failures, Day 30) and the Day 1 card next to a take card |
| `T1-offer.png` | Takes page after the first take: the offer above Take 1 (8, T1) |
| `T2-offer-making.png` | The card making, 40%, Cancel |
| `T3-offer-failed.png` | The card after leaving the app, Try again and Not now |
| `T4-day-one-and-takes.png` | Day 1 card above the Select row and five takes |
| `T5-today-is-day-30.png` | The Day 30 card above the Day 1 card (T3) |
| `T6-take-menu.png` | Take 6's ⋯ open: Favorite, Compare with Day 1, Replace Day 1 video, Delete take |
| `T7-day-one-menu.png` | The Day 1 card's ⋯ open: Compare, Delete Day 1 video |
| `T8-replace-confirmation.png` | Replace's dialog |
| `T9-delete-day-one-confirmation.png` | Delete Day 1 video's dialog |
| `T10-select-mode.png` | Select mode, the Day 1 card dimmed, two takes picked (T4) |
| `T11-day-one-no-takes.png` | Day 1 and no takes (T5) |
| `T12-project-delete-confirmation.png` | Projects, one project's dialog naming its Day 1 video |
| `T13-takes-ax5.png` | AX5: the Day 30 card and the Day 1 card, buttons stacked, Record docked |
| `C1-compare-large-label.png` | One after the other at 0:00.4, the large "Day 1", Free, the script note shown |
| `C2-compare-small-labels-line.png` | In the Day 30 part with the line written (Band), small labels under it |
| `C3-compare-split.png` | Split screen, Day 1 playing, Day 30 dimmed, the drag hint |
| `C4a-compare-landscape-sequence.png` | A landscape take in the portrait output, fitted |
| `C4b-compare-landscape-split.png` | The same pair in Split screen, filled |
| `C5-compare-take-picker.png` | The take menu open, three later takes |
| `C6-compare-trim-held.png` | The Day 30 start handle held, the bubble, the stage paused on that frame |
| `C7-compare-line-keyboard.png` | Writing the line, the field on the keyboard, the PRO tiles (Free) |
| `C8-compare-loading.png` | The stage loading, Export disabled |
| `C9-compare-ax5.png` | AX5: the stage at 30%, LAYOUT as two rows, label rows stacked |
| `E1a-export-free.png` / `E1b-export-pro.png` | The sheet: 720p with the Pro line / 1080p |
| `E2-export-preparing.png` | "Preparing the 720p video… 40%", Cancel |
| `E3-saved-caption.png` | "Saved to Photos." with the caption and Copy caption |
| `E4-export-failed.png` | "Couldn't make the video" after leaving the app |

Not drawn: Day 1 in full screen (`design/full-screen/` F1, F2 and F7 apply as they are) and Storage (slice 12).

Related: [[brief]], [[decisions]], [[day-1-vs-today]], [[SAYFIE]], [[product]], [[brand]].
