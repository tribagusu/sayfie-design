UX plan for theme round 5 (Listen, the voice picker, the voice guide and the Split take sentence editor on the Edit scale; Projects without the gear): a usability review of what is built, ranked and labelled skin or flow, the learner's flow, wireframes, the state inventory, the words, VoiceOver, the AX5 layouts, the measured pairs and answers to the brief's six questions.

# Listen dark - UX

Written by the ux-designer on 2026-10-17 from [[brief]] (`design/listen-dark/brief.md`). The founder's decisions in the brief are taken as given (`eng/decisions.md`, "2026-10-17: Theme round 5's scope" and "2026-10-16: Black and saffron, the whole app"). Related: [[spec]] (the ui-designer's, this round), the Edit scale in `design/edit-page/spec.md`, the dark pages in `design/projects-dark/` ([[ux]], [[spec]], [[cto-review]]) and `design/takes-dark/`, the system-look voice setup in `design/listen-voice/spec.md`, the paper theme's Listen in `design/theme/spec.md`, the sentence editor's first design in `design/split-take-pencil/spec.md`, [[context]], [[product]], [[brand]]. **`spec.md` owns geometry**; this file owns behaviour, states and words. Numbers here show the rules.

Read for this plan, nothing changed in `repo/`: in `sayfie-app` (`main` at `b4ce3b9`) `Sayfie/Listen/` (all seven files), `Features/SplitTake/SentenceEditorSheet.swift` and how `SplitTakeView` presents it, `Features/Projects/ProjectListView.swift`, `Features/Settings/SettingsView.swift`, `Features/Takes/TakesView.swift`, `Components/` (`DiscButtonStyle`, `EditButtonStyle`, `SheetBar`), `App/Theme.swift`, `Theme+Type.swift`, `RootView.swift`, `SayfieApp.swift`, the colour sets; in `SayfieCore` `VoiceGuideCopy`, `ListenVoice` (with `ListenSpeed`, `VoiceChoice`), `VoiceInventory`, `SplitTakeCopy`, `SentenceEditNotes`, `SentenceField`, `TakesCopy`, `SampleScript`; records 0041, 0043, 0061, 0063; `docs/SAYFIE.md` LIS-8 and holes L2. Screenshots: `design/projects-dark/verify/root-xr-6-listen.png`, `root-sim-1-listen.png`, `root-sim-2-voice-guide.png`, `root-xr-8-split-take-settings.png`, and `design/listen-voice/exports/`, `design/split-take-pencil/exports/`.

**How I measured.** Contrast is WCAG 2.x from the asset catalog's values, every white alpha composited on the surface named (a script in my scratchpad). Type was measured with CoreText on the bundled `PlusJakartaSans.ttf` (weight axis 400) and the system font, on the sample script and three longer sentences in a learner's voice. Nothing was built or run on a phone; where a finding comes from reading code it says so, and says what the XR must confirm.

---

## 0. Read first: where I add to or disagree with the brief

1. **Three behaviour problems outrank the whole skin**, and none is skin, so they go to Gilfoyle and the founder (section 2, F1 and F2). From the code: a voice or speed chosen while Listen is paused is not used when Play resumes; and nothing keeps the screen awake, so Auto-Lock stops Listen part way through any script longer than about half a minute. Both need a repro on the XR before a fix (the team's bug rule).
2. **The paper theme did not decide a white disc for Listen.** `design/theme/spec.md` ("Listen dock") drew the play and pause control as a **64 pt saffron disc with an ink glyph**, and record 0063 lists "the play disc" among the one saffron primary per screen (Listen's is the only play disc left in the app; the Edit page plays from a 20 pt glyph). So question 3 is saffron or `camControl`, not white.
3. **"Draw the speed control once" means a custom control.** The paper round's reason still holds (`design/theme/ux.md`, table of system parts): on iOS 18 a SwiftUI segmented picker ignores the tint and the font for its selected segment; only `UISegmentedControl.appearance()` reaches it, which is global and would restyle the camera's own segmented picker (720p / 1080p in the gear sheet, visible in `root-xr-8-split-take-settings.png`). `SayfieUITests/ListenFlowTests` queries `app.segmentedControls` and moves to buttons with the Selected trait.
4. **"Too long" does not exist in the sentence editor.** There is no limit: the field grows from three to six lines, then scrolls inside itself; words that make more than one sentence show "These words make 2 sentences." under the field and are split on Save. I list the states that do exist (section 5.5).
5. **One camera, two tints after this round.** The sentence editor turns saffron while the camera's gear sheet, explainer, finish and saved sheets keep `camTint` blue (#007AFF), and the Split take box's spoken word stays blue at 55% while Listen's becomes saffron. Acceptable for one round; it is the camera round's question (open question 2).

Everything else in the brief I agree with.

---

## 1. The user goal

Rina (22, Surabaya, B1) has a 180-word script for a class video. Before she records, she wants to:

1. **Hear it in a natural English voice**, at a speed she can follow, without touching the phone for a minute or two while her eyes follow the words.
2. **Always see where the voice is**, and find the place again after looking away, a pause, or a call.
3. **Hear one sentence again**, or start from any sentence, with one tap.
4. **Slow it down**, or switch to a male or female voice, and have that change apply the next time she presses Play.
5. **Know why the voice sounds robotic**, and how to get the natural one, without being nagged.
6. **Go straight to recording** when it ends.

In the Split take camera she also wants to **fix one sentence's words** without leaving the camera, and to be told before a change costs her a recording.

What the pages must not do: lose her place, glare for minutes on black, ignore a choice she just made, stop by themselves, or hide the way to Record.

---

## 2. The usability review (as built)

### 2.1 How I walked it

The learner's path through the code, step by step (open from Takes, play, follow, replay, change speed, change voice, finish, Record), with the two Listen screenshots, the guide screenshot, and the picker and notice exports of `design/listen-voice/`. Record 0041's and 0043's walks on the XR (2026-10-13) confirm the happy path; I looked for what they did not try. **Verified** below means seen in a screenshot or stated by a walk; **from code** means read, not run.

### 2.2 Findings, ranked

**Skin** is fixed by this round's drawing. **Flow** changes behaviour and goes to the founder (through Gilfoyle) as its own decision; it is not designed into this round.

| # | Severity | Finding | Evidence | Label | What I suggest |
|---|---|---|---|---|---|
| F1 | **High** | **A voice or speed chosen while Listen is paused is not used when Play resumes.** The common path: Listen reads, Rina taps the voice button (it pauses), picks Male, taps Done, taps Play: the rest of the script still reads in the old voice. The same with speed: paused, she taps 0.75x, taps Play, and it reads at the old speed while the control shows 0.75x. A natural voice downloaded during a reading is also not used until a new Play from a sentence (record 0043 expected "from the next sentence"). | From code: `SpeechVoiceEngine.play(from:)` queues every remaining sentence at once with the voice and rate of that moment; `setVoice` and `setSpeed` (when not speaking) change only the engine's properties; Play on a paused engine calls `resume()`, which continues the old queue. The 0043 walk used "Start listening", which queues again, so it did not meet this | Flow (a bug, no design) | Reproduce on the XR. Then: after a voice or speed change while paused, Play reads the current sentence again from its start with the new choice, as a speed change already does while reading |
| F2 | **High** | **Auto-Lock stops Listen part way through.** Nothing keeps the screen awake while it reads. Rina watches without touching; after the phone's Auto-Lock time (30 s whenever Low Power Mode is on, otherwise her setting, often 30 s or 1 min) the screen dims and locks, the scene leaves `.active`, Listen pauses with no note, and she returns to a paused page with no reason given | From code: `isIdleTimerDisabled` appears nowhere in the app; `ListenView` pauses when the scene phase is not `.active` (pause reason `.user`, so no note). The sample script reads in about half a minute, which is why no walk met it; 180 words read for about 1.5 min | Flow | Keep the screen awake while Listen is speaking, and let it sleep again when paused, finished or left. LIS-8 ("stops when the screen locks") is about the user locking the phone and still holds. Check on the XR with Auto-Lock at 30 s and a 200-word script |
| F3 | Medium | **The current sentence is not marked when no word is lit.** At rest, after Replay, after the end and between sentences, read sentences are dimmed but the current one looks like the ones ahead; after a glance away the eye finds its place only by a small band that is not always there | Verified: `root-xr-6-listen.png` and `root-sim-1-listen.png` show every sentence the same white | Skin | Three states by colour (question 1): the sentence being read `camText`, all others `camText2` |
| F4 | Medium | **The spoken word is faint.** Saffron at 30% over black (#483616) is 1.81 : 1 against the page, so the moving mark is hard to follow at arm's length | Measured; the round 4 patch (`Theme.accent.opacity(0.3)`) | Skin | A full saffron face with the word in ink (question 2) |
| F5 | Medium | **Dock targets under 44 pt.** Previous and Next are bare `title2` glyphs (about 26 x 24 pt to the touch); "Replay sentence" is 13 pt text (about 18 pt tall); the segmented control is 32 pt tall on iOS 18; "How to get Ava" is 13 pt text at the bottom edge beside the home indicator | From code and the screenshots | Skin | Every control 44 pt to the touch (the Edit scale), discs for Previous and Next |
| F6 | Medium | **Listen's Record skips the choice.** It opens the Full take camera directly, while the Takes page's Record asks Full take or Split take and offers to carry on a Split take in progress. A learner who just practised sentence by sentence is the Split take user, and her Split take in progress is ignored | From code: `router.path.append(.record(scriptId))`; record 0061 built `RecordChoiceSheet` so that "Listen's own Record button can present it in a later round" | Flow | Listen's Record presents the Record choice sheet, as Takes does. The button's look in this round does not depend on it |
| F7 | Medium | **The guide's Settings names lose their bold.** `VoiceGuideCopy.steps` marks "Settings", "Accessibility", "Read & Speak", "Voices", "English", "English (US)", "Ava (Enhanced)" in bold, but the root's Jakarta font does not take SwiftUI's bold, so they render regular. These are the words Rina hunts for on six screens of iOS Settings | Verified: `root-sim-2-voice-guide.png` (cropped in my scratchpad: every step one weight) | Skin | The names in SemiBold of the step's style (an attributed run with the theme font, not Markdown's bold) |
| F8 | Medium | **The voice notice is in the wrong place.** It sits under the dock, at the bottom edge on the system material: below the controls, far from the text, its link a short target by the home indicator, and read last by VoiceOver | Verified: `listen-notice.png`; code | Skin | A notice band at the top of the dock (question 5) |
| F9 | Medium (larger text) | **At accessibility sizes the spoken word runs under the dock.** The list scrolls only when the sentence changes, putting the sentence's top 30% down the reading area; a sentence taller than the remaining 70% keeps its last lines hidden while they are read. At AX5 that is any sentence of five lines or more (measured at 56 pt on 374: "First I listen, then I say it, then I record it." takes four lines, and a 20-word sentence 8 to 10, taller than the whole reading area) | From code (`scrollTo(current, anchor: y 0.3)`) and the measured line counts | Skin for the anchor, flow for the rest | At AX sizes anchor the current sentence at the top of the reading area (section 9): it fixes sentences up to six lines. Longer ones (any 20-word sentence at AX5) need the list to scroll with the spoken word's line: a behaviour change, flow, and the one that matters most for larger text |
| F10 | Low | **Control Center, Notification Center or a system alert pause Listen**, and it stays paused with no note: the scene goes `.inactive` without leaving the front | From code; iOS's scene phase for those overlays (confidence medium, check on the XR) | Flow | Pause on `.background` only. Locking the phone still passes through it, so LIS-8 holds |
| F11 | Low | **Edges of the dock.** Next on the last sentence reads the last sentence again, Previous on the first reads the first again; after Replay, Play reads the replayed sentence again before going on; Replay on the last sentence brings up "Now say it in your own voice." | From code (`play(from:)` clamps; `onFinishedSentence` sets `selected` and `finished`) | Flow | Leave as built unless the walk complains; if it does, Next is disabled on the last sentence |
| F12 | Low | **The picker shows "Basic" on a voice that does not exist** ("No English voice on this iPhone yet.") | From code (`QualityBadge` maps `.none` to Basic) | Skin | No badge in that state |
| F13 | Low | **VoiceOver misses four things**: which sentence is current, the paused reason, the finished line, and Magic Tap to play or pause | From code | Skin | Section 8 |
| F14 | Low | **Emptying the sentence field turns Save off without saying why** | From code (`hasChanges` is false on empty; no note) | Skin (one new line of copy) | "Type some words to save this sentence." under the field (section 7) |
| F15 | Low | **Nothing shows that a sentence can be tapped** to read from there (only VoiceOver's hint says so) | From code and screenshots | Flow | Nothing this round; the walk shows whether it matters |

Not findings, checked and fine: Replay reads the current sentence alone (LIS-4); a tap on a sentence reads from there; the speed is remembered (SET-2); a call and lost headphones say why it paused; the guide follows a download live, announces "Ava is ready." and offers Start listening; "Keep the basic voice" hides the notice for good while the picker keeps the way back; the editor's notes, its join warning and its discard alert protect recordings.

---

## 3. The flow, step by step

### 3.1 Listen

1. **Takes page:** the Listen disc (headphones) in the header line pushes Listen. On the first visit with a natural voice missing, the voice guide opens over it by itself (ONB-5).
2. **Guide (first visit):** Rina reads why the voice is robotic and the steps. "Got it" closes it (she downloads later, or now in iOS Settings and comes back: the guide or the notice change by themselves). "Keep the basic voice" closes it and hides the notice.
3. **Listen at rest:** sentence 1 is marked as current (white), the rest in the softer grey. She taps **Play** (the saffron disc).
4. **Follow:** the voice reads; the spoken word sits on a saffron face; each new sentence turns white and the one before goes soft; the list keeps the current sentence about a third of the way down. The screen stays on while it reads (F2, if approved).
5. **Replay:** "Replay sentence" reads the current sentence once more, then stops. Or she taps any sentence to read from there.
6. **Speed:** 0.75x while it reads restarts the sentence slower. (While paused: F1.)
7. **Voice:** the voice button pauses the reading and opens the picker; she taps Male, hears the sample, taps Done, then Play. (F1: the new voice must read.)
8. **Finish:** after the last sentence, "Now say it in your own voice." and **Record** appear at the top of the dock; the play disc steps down to grey (Play would start again from the top).
9. **Record:** opens the Full take camera today (F6: the Record choice sheet).

Interruptions: a call pauses with "Paused: a call came in."; headphones taken off pause with "Paused: the headphones went away."; the phone locked or the app left pauses silently and stays paused until Play; Back stops.

```mermaid
flowchart TD
    T[Takes: Listen disc] --> L0{Natural voice missing and guide not shown yet?}
    L0 -->|yes| G[Voice guide sheet]
    L0 -->|no| R[Listen at rest: sentence 1 current]
    G -->|Got it / Keep the basic voice| R
    G -->|Start listening, voices ready| P
    R -->|Play, tap a sentence, Previous, Next, Replay| P[Playing: word on saffron, list follows]
    P -->|Pause, voice button, scene leaves| Q[Paused: word stays lit]
    P -->|call, headphones off| QN[Paused with a note]
    Q -->|Play| P
    QN -->|Play| P
    P -->|voice button| V[Voice picker: tap plays a sample]
    V -->|Done| Q
    V -->|How to get Ava| VG[Guide content, pushed]
    R -->|notice: How to get Ava| G
    P -->|last sentence ends| F[Finished: Now say it in your own voice. + Record]
    F -->|Play| P
    F -->|Record| C[Full take camera today; Record choice if F6 is approved]
```

### 3.2 The sentence editor (Split take camera)

1. The camera shows sentence 4 in its box; Rina taps the **pencil** (the camera's Listen stops first).
2. A dark sheet rises on the keyboard, the camera dimmed above it: Cancel, "Edit sentence / Sentence 4 of 12", Save (off). The field is focused, the cursor at the end.
3. She types. Notes appear under the field when they apply (the sentence count, a join, what happens to the recording). Save turns on when the words differ and are not empty.
4. **Save** or Return: if the change joins a neighbour and deletes a recording, an alert asks first ("Delete a recorded sentence?": **Save and delete**, **Keep editing**). Otherwise the sheet closes, VoiceOver hears "Sentence 4 changed." and focus returns to the pencil; the box shows the new words.
5. **Cancel** or a swipe down with changes: "Discard your changes?" (**Discard**, **Keep editing**). Without changes it simply closes.

---

## 4. Wireframes

Proportional, on the XR (414 x 896 pt). Tokens in the margin; `spec.md` has the measures.

### 4.1 Listen at rest (01)

```
 9:41                                      wifi batt
+--------------------------------------------------+
| < My First Video        Listen          (voice) |  bar, black; < and voice glyph accent
+--------------------------------------------------+
|                                                  |  page black, text at x 20, 374 wide
|  Hi, my name is Tim.                             |  current: camText, Jakarta 22
|                                                  |  16 between sentences
|  This is my first video in English.              |  others: camText2
|                                                  |
|  I feel a little nervous, and that is            |
|  okay.                                           |  35.7 pt line pitch
|                                                  |
|  I practise one sentence at a time.              |
|  ...                                             |
|                                                  |
+--------------------------------------------------+  camLine hairline
|                                                  |  dock: camBg
|        ( |< )      (( > ))      ( >| )           |  44 grey discs, 56 saffron disc
|                                                  |
|  [ ↺ Replay sentence ]      [0.75x| 0.9x |1x ]   |  small secondary; speed control
|                    ________                      |  home indicator
+--------------------------------------------------+
```

### 4.2 Playing mid-sentence (02)

```
+--------------------------------------------------+
| < My First Video        Listen          (voice) |
+--------------------------------------------------+
|  This is my first video in English.              |  read: camText2
|                                                  |
|  I feel a little [nervous], and that is          |  current: camText; the word on an
|  okay.                                           |  accent face, accentInk, radius 4
|                                                  |  (sentence top about 30% down)
|  I practise one sentence at a time.              |  ahead: camText2
|                                                  |
|  First I listen, then I say it, then I           |
|  record it.                                      |
+--------------------------------------------------+
|        ( |< )      (( || ))     ( >| )           |  Pause: the same saffron disc
|  [ ↺ Replay sentence ]      [0.75x| 0.9x |1x ]   |
+--------------------------------------------------+
```

Paused by the user: the same, the glyph back to Play, the word keeps its face (she sees where it stopped). Paused by a call: one line above the transport row:

```
+--------------------------------------------------+
|  Paused: a call came in.                         |  footnote 13, camText2 on camBg
|        ( |< )      (( > ))      ( >| )           |
```

### 4.3 Finished (03)

```
|  Speak a little slower than you think.           |  camText2
|                                                  |
|  Thank you for watching, and see you             |  the last sentence stays current:
|  next time.                                      |  camText, no face
+--------------------------------------------------+
|  Now say it in your own voice.                   |  subheadline SemiBold 15, camText
|  [ ( ) Record                                  ] |  EditButtonStyle primary, 382 x 44
|                                                  |
|        ( |< )      ( > )        ( >| )           |  play disc now camControl (grey)
|  [ ↺ Replay sentence ]      [0.75x| 0.9x |1x ]   |
+--------------------------------------------------+
```

### 4.4 With the basic-voice notice (04)

```
+--------------------------------------------------+
| +----------------------------------------------+ |  NoticeBand: camControl face on camBg,
| | Samantha reads until you download Ava.       | |  radius 8; message camText2; the link
| | How to get Ava                               | |  a text button, accent, 44 tall, on
| +----------------------------------------------+ |  its own line (one line would be 354
|        ( |< )      (( > ))      ( >| )           |  pt of text in 350 to 358: too tight)
|  [ ↺ Replay sentence ]      [0.75x| 0.9x |1x ]   |
+--------------------------------------------------+
```

With both the notice and a paused note: the band first, then the paused line, then the transport. With the notice and the finished state: the band, then the finished line and Record.

### 4.5 The voice picker (05)

```
 (Listen dimmed above)
+--------------------------------------------------+  fitted dark sheet, camBg, radius 8
|                    Voice                   Done  |  title barCompact; Done accent
|  +--------------------------------------------+  |
|  | Female  [Basic]                         ✓  |  |  row 60: label camText, badge,
|  | Samantha reads until you download Ava.     |  |  subtitle camText2, check accent
|  |--------------------------------------------|  |
|  | Male  [Basic]                              |  |
|  | Aaron reads until you download Tom.        |  |
|  +--------------------------------------------+  |
|  Choosing a voice plays a short sample.          |  footnote camText2
|                                                  |
|  +--------------------------------------------+  |
|  | (↓) How to get Ava and Tom               > |  |  pushes "Get the natural voices";
|  +--------------------------------------------+  |  the sheet grows to large
+--------------------------------------------------+
```

Ready: the badge reads "Enhanced" (or "Premium"), the subtitle "Ava, American English", and the link row is gone.

### 4.6 The voice guide, missing (06a) and ready (06b)

```
+--------------------------------------------------+  large detent, camBg, no grabber
|  [speaker]                                       |  IconTile 44, accent glyph
|  Get two natural voices                          |  headline, header
|  The voices on this iPhone sound robotic. Apple  |  row 14, camText
|  has two natural ones, Ava and Tom. They are     |
|  free, and you download them once.               |
|  +--------------------------------------------+  |
|  | (↓) Ava                           Not yet  |  |  status card
|  |     Female voice, American English         |  |
|  |--------------------------------------------|  |
|  | (↓) Tom                           Not yet  |  |
|  |     Male voice, American English           |  |
|  +--------------------------------------------+  |
|  (wifi) The voices are free from Apple. They     |  footnote camText2
|         are large downloads, so use Wi-Fi.       |
|  (1) Open the **Settings** app.                  |  names in SemiBold (F7)
|  (2) Tap **Accessibility**.                      |  step discs accent, digits accentInk
|  ...                                             |
|  (7) Come back to Sayfie. It switches to the     |
|      new voice by itself.                        |
+--------------------------------------------------+  camLine rule once words scroll under
|  [              Got it                         ] |  primary, pinned
|              Keep the basic voice                |  text button, 44 tall
+--------------------------------------------------+
```

Ready (06b): the tile's glyph becomes a checkmark, the title "Ava and Tom are ready", the message "Listen now reads with a natural voice. Switch between Ava and Tom with the voice button at the top.", both rows "Downloaded", no Wi-Fi note, no steps, and one pinned button, **Start listening**. The sheet shrinks to its content (fitted), since nothing scrolls.

### 4.7 The sentence editor over the Split take camera (07)

```
 9:41
+--------------------------------------------------+
|  (x)                           (mic)  (gear)    |  the running camera, dimmed by the
|           (pencil) +-------------------------+   |  system scrim; the box still shows
|                    | First, we choose the    |   |  the old words
|                    | beans by hand.          |   |
|                    +-------------------------+   |
+--------------------------------------------------+  sheet top about y 343 (one note)
| Cancel          Edit sentence              Save  |  bar 56: accent; title camText,
|                 Sentence 4 of 12                 |  subtitle camText2
|  +--------------------------------------------+  |
|  | First, we pick every bean by hand.|        |  |  field: camControl face, radius 8,
|  |                                            |  |  Jakarta 17, camText, 3 to 6 lines
|  +--------------------------------------------+  |
|    Your recording keeps its old words until     |  notes: footnote 13, camText2
|    you record it again or keep it.               |
+--------------------------------------------------+  y 550
|  I         The          We                       |  system keyboard, dark, QuickType
|  q w e r t y u i o p                             |  (346 pt on the XR)
|  ...                                    [done]   |
+--------------------------------------------------+
```

### 4.8 Projects without the gear (08)

```
+--------------------------------------------------+
|                                            (+)   |  one bar item, accent, 44 to the touch
|  Projects                                        |  large title
|  +--------------------------------------------+  |
|  | [pic] My First Video                    ... |  |  cards as built
```

### 4.9 Listen at AX5 (09)

```
+--------------------------------------------------+
| < Back               Listen             (voice) |  system bar, Large Content Viewer
+--------------------------------------------------+
|  First I listen,                                 |  current sentence anchored at the
|  then I say it,                                  |  top of the reading area (F9),
|  then I [record]                                 |  Jakarta 56, about 91 pt a line
|  it.                                             |
|                                                  |
|  Here is one                                     |  next sentence, camText2
|  small tip for you.                              |
+--------------------------------------------------+
|        ( |< )      (( > ))      ( >| )           |  discs at their caps (56 and 64)
|  [ ↺ Replay sentence                         ]   |  dock text capped at AX1; the row
|  [  0.75x   |    0.9x    |    1x             ]   |  stacks: Replay, then speed, full width
+--------------------------------------------------+
```

The voice notice, at AX sizes, is the list's first item instead (it scrolls away with the script); section 9.

---

## 5. State inventory

What Rina sees, and what she can do.

### 5.1 Listen

| State | What she sees | What she can do |
|---|---|---|
| **Idle at the top** (opened, nothing played) | Sentence 1 `camText`, the rest `camText2`; no word face; the saffron Play disc; Previous and Next discs; Replay sentence; the speed set to her last choice (0.9x the first time) | Play (from sentence 1), tap any sentence (reads from it), Previous or Next (they read at once), Replay (sentence 1 alone), change speed, open the picker, Back |
| **Playing mid-sentence** | The current sentence white, the spoken word on the saffron face, every other sentence soft; the list keeps the current sentence about 30% down (top at AX sizes); Pause on the disc | Pause, tap a sentence, Previous, Next, Replay, change speed (restarts the sentence at the new speed), voice button (pauses, opens the picker) |
| **Loading** (between Play and the first word, up to about a second with an Enhanced voice) | Pause already on the disc, no face yet | Nothing extra; no spinner (a second is not worth one) |
| **Paused by her** | As playing, Play on the disc; the last word keeps its face | Play resumes; any other control as idle (F1: a voice or speed change then Play must read with the new choice) |
| **Paused by a call** | "Paused: a call came in." above the transport | Play; if iOS says the call ended with a resume, it resumes by itself |
| **Paused by headphones** | "Paused: the headphones went away." | Play (through the speaker) |
| **Paused by the screen** (locked, app left, Control Center) | No note; the word keeps its face | Play. F2 (Auto-Lock) and F10 (Control Center) decide whether this happens without her doing anything |
| **Finished** | All sentences soft but the last, which stays white with no face; "Now say it in your own voice." and the saffron **Record** at the top of the dock; the play disc grey | Record (Full take camera today), Play (from sentence 1; the finished line goes), Replay (the last sentence), tap a sentence, Back |
| **Basic-voice notice** | The band at the top of the dock: "Samantha reads until you download Ava." and **How to get Ava** | How to get Ava (the guide sheet); everything else as its state |
| **A voice downloading** | iOS gives no progress, so nothing changes until the download ends; then the notice fades out (a cut under Reduce Motion), VoiceOver hears "Ava is ready.", and the next reading uses Ava (F1: today only from a new Play) | As its state |
| **No English voice at all** (rare) | No notice (the notice copy exists only for a basic voice); the guide on the first visit; Play reads with the phone's default voice, which may not be English | Open the guide from the picker. See edge case E4 |
| **Voice picker or guide open** | A sheet over Listen, which is paused | Listen resumes only on Play (or Start listening in the guide) |

### 5.2 The voice picker

| State | What she sees | What she can do |
|---|---|---|
| **Both basic** | Female and Male rows, each with "Basic" and "Samantha reads until you download Ava." / "Aaron reads until you download Tom."; the check on her choice; the footer; **How to get Ava and Tom** | Tap a row (chooses it and plays the sample line), the link (pushes the guide's content), Done or swipe down (closes, stops the sample) |
| **One natural** | That row "Enhanced" or "Premium" with "Ava, American English"; the link reads "How to get Tom" | As above |
| **Both natural** | Both rows natural; no link section | Rows, Done |
| **A sample playing** | The same as chosen: the check moves to the tapped row; "Hi. I will read your script with you, one sentence at a time." is heard. No visual sign is added: the sample is about four seconds and the sound is the feedback | Tap the same row (starts the sample again), the other row (switches and plays it), Done (stops it) |
| **No English voice** | The row's subtitle "No English voice on this iPhone yet." with **no badge** (F12) | The link |
| **The pushed guide** | "Get the natural voices" with a back button, the status card, the Wi-Fi note and the steps; the sheet at its large detent | Back to the picker, Done |

### 5.3 The voice guide

| State | Title | Body | Buttons |
|---|---|---|---|
| **Both missing** | "Get two natural voices" | The robotic message, two "Not yet" rows, the Wi-Fi note (plural), seven steps | **Got it** (primary), **Keep the basic voice** (text button) |
| **One missing** (Tom) | "Get Tom too" | "Tom is not on this iPhone yet, so the male voice still sounds robotic.", Ava "Downloaded", Tom "Not yet", the singular Wi-Fi note, six steps | Got it, Keep the basic voice |
| **Downloading** (she comes back before it finishes) | As missing | The row still says "Not yet"; it turns "Downloaded" in place when iOS finishes, with "Ava is ready." for VoiceOver | As missing |
| **Ready** | "Ava and Tom are ready" | The ready message, both rows "Downloaded", the tile's checkmark | **Start listening** (closes and reads from the current sentence) |
| **Opened from the notice or the first visit** | The same sheet | | Swipe down closes it too (no grabber drawn, the gesture stays) |

### 5.4 Projects

| State | What she sees | What she can do |
|---|---|---|
| **Cards or empty** | The large title and **one** bar item, the "+" (New script). No gear | New script; the cards as built. Settings is unreachable until slice 12, which loses nothing: it holds one sentence today |

### 5.5 The sentence editor

| State | What she sees | Save | Return |
|---|---|---|---|
| **Opened** | The sentence's words, focused, cursor at the end, keyboard up, no notes | Off | Closes (nothing changed) |
| **Edited** | The new words; notes only when they apply: the structure note ("These words make 2 sentences.", or "With fewer than 3 words, this joins the next sentence.", or "Without a capital letter at the start, this joins the sentence before."), then the recording note ("Your recording keeps its old words until you record it again or keep it.", "Your recording stays with the first one.", or "These are the words you recorded.") | On | Saves |
| **Edited back to the original** | No notes | Off | Closes |
| **Empty** | The placeholder "Sentence 4" in `camText2`; the new note "Type some words to save this sentence." (F14) | Off | Does nothing |
| **Many words** (no "too long" exists) | The field grows to six lines, then scrolls inside itself; the structure note counts the sentences they make | On | Saves (the words are split into sentences) |
| **Save would delete a recording** | The system alert "Delete a recorded sentence?" with the warning sentence | **Save and delete** / **Keep editing** | |
| **Cancel or swipe with changes** | The system alert "Discard your changes?" | **Discard** / **Keep editing** | |
| **Saved** | The sheet closes; the box shows the new words; focus on the pencil | | |

---

## 6. Edge cases

Picked by severity, not exhaustively.

| # | Case | What happens | Why |
|---|---|---|---|
| E1 | **A long script** (180 words or more) **without touching the phone** | Today it stops at Auto-Lock (F2). With the fix, it reads to the end and lets the phone sleep after | The core use: minutes of listening hands-free |
| E2 | **Voice changed mid-reading, while paused** | Today the old voice reads on (F1) | The picker's one job |
| E3 | **A very long sentence at AX5** (taller than the reading area) | Its last lines are under the dock while read (F9) | Larger text users follow the word too |
| E4 | **No US English voice on the phone** | `VoiceChoice.pick` returns nothing, the utterance has no voice, and iOS reads with the phone's default voice: on an iPhone set to Indonesian that may be an Indonesian voice reading English. Every iPhone I know of ships a basic US voice, so this is rare. The guide shows on the first visit; Listen shows no notice. Check once on a phone set to another language | Never read English with a wrong-language voice silently |
| E5 | **Volume at zero, or the silent switch** | `.playback` ignores the silent switch, so the switch is not a problem; at zero volume the words move with no sound. No change | |
| E6 | **VoiceOver on** | The script's voice and VoiceOver's speech talk over each other when focus moves. Magic Tap (section 8) lets a VoiceOver user pause and play without finding the disc | iOS's convention for anything that plays |
| E7 | **A 5,000-word script** (about 300 sentences) | A lazy list; only the current sentence redraws per word. A build check on the XR with the saffron face drawn (it is heavier than a background colour run) | Smooth following is the page |
| E8 | **The guide on the first visit, then she downloads only Ava** | Female reads naturally; the notice shows again only if she picks Male | |
| E9 | **The sentence editor, the keyboard down** (an alert is up) | The sheet sits on the bottom safe area, then rides up again with the keyboard on Keep editing (system) | |
| E10 | **The sentence editor at AX5 with two notes** | The sheet reaches the top limit and its content scrolls under the fixed bar; the field stays first | |
| E11 | **Settings hidden** | No copy points at Sayfie's Settings page; every "Settings" string (the guide, the primers, the Photos failure) means the iOS Settings app, so hiding the gear also removes an ambiguity | |

---

## 7. The words

Everything stays word for word unless it is listed as Changed or New. New strings go into `SayfieCore` beside their neighbours (`VoiceGuideCopy`, `ListenPausedNote`, `SplitTakeCopy`, `TakesCopy`) so the package tests them.

| Where | String | Status | Reason |
|---|---|---|---|
| Listen | "Listen" (title); "Voice" (label), "Choose who reads your script." (hint) | Kept | |
| Listen | The voice button's value: "Ava" when a natural voice reads, "Samantha, basic voice" when a basic one does | **New** (VoiceOver) | A VoiceOver user hears who reads without opening the picker |
| Listen | Each sentence's hint: "Plays from this sentence" | **Changed** to "Plays from this sentence." | The only hint on the page without a full stop; VoiceOver pauses better on it |
| Listen | "Paused: a call came in.", "Paused: the headphones went away." | Kept; **announced** when they appear (new) | |
| Listen | "Now say it in your own voice.", "Record" | Kept; the line **announced** when it appears (new) | |
| Listen | Record's hint: "Opens the camera." | **New** (VoiceOver) | Today it has none. If F6 is approved it becomes Takes' "Asks how you want to record." |
| Listen | "Previous sentence", "Play", "Pause", "Next sentence", "Replay sentence", "Speed", "0.75x", "0.9x", "1x" | Kept | |
| Listen | Play's hint in the finished state: "Plays your script from the start." | **New** (VoiceOver) | Play means something different once it has ended |
| Listen | "Samantha reads until you download Ava.", "How to get Ava", hint "Shows how to download Ava in Settings." | Kept | |
| Listen | "Ava is ready." (announcement) | Kept | |
| Picker | "Voice", "Done", "Female", "Male", "Basic", "Enhanced", "Premium", "Ava, American English", "Samantha reads until you download Ava.", "No English voice on this iPhone yet.", "Choosing a voice plays a short sample.", "How to get Ava and Tom" / "How to get Tom", "Get the natural voices", hint "Plays a sample.", the sample line | Kept | The badge is hidden for "No English voice" (F12): no word changes |
| Guide | The titles, messages, Wi-Fi notes, steps, "Downloaded", "Not yet", "Got it", "Keep the basic voice", "Start listening" and their hints | Kept | The step names keep their emphasis, drawn in SemiBold (F7); no word changes |
| Editor | "Edit sentence", "Sentence 4 of 12", "Cancel", "Save", the field label "Sentence 4", every note, both alerts and their buttons, the announcements | Kept | |
| Editor | "Type some words to save this sentence." | **New** | Under the empty field (F14); plain enough for a B1 reader, and it says what to do rather than what is wrong |
| Projects | "Settings" bar item | **Removed** with the gear | Decision 3 |

Words I considered and kept: "Replay sentence" stays rather than "Hear again" (it names what it replays); "Now say it in your own voice." stays (it is the brand's encouraging voice, and it leads to Record); "Keep the basic voice" stays (it says what she keeps, not what she declines).

---

## 8. VoiceOver

### 8.1 Listen

| Element | Label | Value | Hint | Traits |
|---|---|---|---|---|
| Back | the script's title (system) | | | Button |
| Title | "Listen" (system) | | | Header |
| Voice | "Voice" | "Ava" or "Samantha, basic voice" (new) | "Choose who reads your script." | Button |
| Each sentence | its text | | "Plays from this sentence." | Button; **Selected on the current sentence** (new), the visual white |
| Notice band | the message as text, then "How to get Ava" | | "Shows how to download Ava in Settings." on the link | Static text, button |
| Paused note | its text | | | Static text; **announced once when it appears** (new) |
| Finished line | "Now say it in your own voice." | | | Static text; **announced once** (new) |
| Record | "Record" | | "Opens the camera." (new) | Button |
| Previous, Next | "Previous sentence", "Next sentence" | | | Button |
| Play / Pause | "Play" or "Pause" | | "Plays your script from the start." when finished (new) | Button |
| Replay | "Replay sentence" | | | Button |
| Speed | a group "Speed"; three buttons "0.75x", "0.9x", "1x" | | | Button; Selected on the chosen one (the custom control must say it, as the system's did) |
| The page | | | | **Magic Tap plays or pauses** (new), from anywhere |

**Order:** Back, Listen, Voice; the sentences in order; the notice band (or, at AX sizes, it comes first, before the sentences, as the list's first item); the paused note; the finished line and Record; Previous, Play, Next, Replay sentence, Speed.

**What is not exposed:** the spoken word (the voice is the signal; an announcement per word would talk over it), and the auto-scroll (it never moves VoiceOver focus).

### 8.2 The voice picker

As today: "Voice" header, Done; each row one element, "Female, Basic, Samantha reads until you download Ava.", Selected on the chosen one, hint "Plays a sample."; the footer as text; the link as a button that pushes. The pushed page's title is a header. Escape (the two-finger Z) closes the sheet, as Done.

### 8.3 The voice guide

As today: focus lands on the title (a header); the tile is hidden; the message; each status row one element ("Ava, female voice, American English. Not yet."); the Wi-Fi note; each step one element, "Step 1. Open the Settings app."; the pinned buttons last, with their hints. "Ava is ready." is announced when a download ends, wherever focus is. Escape equals Got it.

### 8.4 The sentence editor

As today: Cancel, "Edit sentence, Sentence 4 of 12" (one header element), Save (dimmed while off), the field "Sentence 4", then the notes. The structure note is announced after a one-second pause in typing; after Save, "Sentence 4 changed." (plus "Its recording has the old words." or "13 sentences now." when they apply) and focus returns to the pencil. The new empty note is read after the field and is not announced (it explains a state she caused, she is in the field already).

### 8.5 Projects

The bar reads "New script" alone. No other change.

---

## 9. Dynamic Type to AX5

The default layouts hold up to the largest non-AX size (xxxLarge: the reading text 28 pt, the sample in 14 lines). From AX1 these rules apply; AX5 is drawn (09). Sizes are iOS's text-style values (title2 56, body 53, footnote 44 at AX5).

### 9.1 Listen

| Zone | At AX sizes |
|---|---|
| **Bar** | The system's: "Listen" and the voice glyph keep their size, Large Content Viewer on a long press; a long back title shortens to "Back" |
| **Reading text** | Grows fully with `title2` (56 pt at AX5, about 91 pt a line with the scaled spacing); it is the content and is never capped. Measured: the sample takes 25 lines at AX5 (11 at the default size); the widest word, "watching," is 258 pt, so no word breaks inside itself on the 374 pt measure |
| **Scroll anchor** | The current sentence sits at the **top** of the reading area (12 pt under the bar's edge) instead of 30% down, so a sentence up to the whole area's height (about six lines) shows in full. A 20-word sentence is 8 to 10 lines at AX5 (measured), so following the word inside it is F9's flow part |
| **Word face** | Grows with the text (its padding scales); its radius stays 4 |
| **Transport** | Previous and Next discs grow to their cap (56, `DiscButtonStyle`); the play disc to 64. Each stays on one row |
| **Replay and Speed** | Their text is capped at **accessibility1** (footnote 23, the control labels 23), like the Script page's footer, and the row **stacks**: "Replay sentence" on its own row, the speed control full width under it, each 44 or taller. Measured at AX1: Replay is about 234 pt wide and the control about 258, too wide for one 382 pt row. Large Content Viewer on both |
| **Paused note** | In the dock, capped at accessibility1 (at most two lines) |
| **Finished line and Record** | Capped at accessibility1: the line on one line (342 pt measured), Record 44 to 50 tall |
| **Voice notice** | Moves out of the dock and becomes the **list's first item**, above sentence 1, uncapped: it scrolls away with the script and is read first by VoiceOver. Pinned at AX5 it would take about 245 pt of a 578 pt reading area |
| **Result on the XR at AX5** | Dock about 230 pt (with the home area), reading area about 578 pt (6 lines); with the finished block about 478 (5 lines) |

### 9.2 The voice picker

The sheet takes the large detent (fitted content no longer fits). The bar keeps "Voice" and Done at their capped size (Large Content Viewer). In each row the badge moves under the label, the subtitle wraps under them at the full inner width, and the check stays top trailing. The footer and the link row wrap. The pushed guide scrolls.

### 9.3 The voice guide

The large detent; the tile hidden (decorative); title and message wrap; each status row stacks (the name, the description, then "Not yet" or "Downloaded" under them) with its glyph at the top leading edge; the step discs grow to 40 at most and keep their column, the step text wraps beside them; the buttons stay **pinned** and grow with their labels (at AX5 Got it one line, Keep the basic voice two). VoiceOver order unchanged (the pinned group last).

### 9.4 The sentence editor (AX5 drawn)

The bar items and the title keep their size (the title is already capped at Large, with the Large Content Viewer). The field grows (body 53 pt), keeps its three-line minimum (about 224 pt), and grows to six; the notes grow uncapped (they say what happens to a recording). At AX5 with one note the sheet fills the room above the keyboard (its top about 54 pt from the screen's top, the status bar's edge) and the content scrolls under the fixed bar, the field first. The camera above it is then hidden, which is acceptable at this size.

### 9.5 Projects

Unchanged from round 4: the "+" keeps its size with the Large Content Viewer.

---

## 10. Contrast: the pairs this round uses

Computed (WCAG 2.x); text needs 4.5, glyphs, faces and edges 3.

| Pair | Ratio | Where |
|---|---|---|
| `camText` on black | 21.00 | The sentence being read |
| `camText2` on black (#C9C9C9) | 12.68 | Every other sentence |
| `camText` vs `camText2`, side by side | 1.66 | The two reading states: **not** a contrast pass, so position and the word face carry the place too (below) |
| `accentInk` on `accent` | 8.54 | The spoken word on its face; Record; the play disc's glyph; step digits |
| `accent` face on black | 11.33 | The word face's edge against the page |
| `accentInk` on `accent` High Contrast (#FFC766) | 10.26 | Increase Contrast |
| `camText` on saffron 30% over black (today) | 11.57 | Readable, but the face is 1.81 against black: the reason for F4 |
| `accent` text among `camText` / `camText2` words | 1.85 / 1.12 | Why saffron text alone is not enough for the word (question 2) |
| `camText2` on `camBg` | 11.17 | Paused note, footer, Wi-Fi note, notes in the editor, the editor's subtitle |
| `camText` on `camBg` | 17.40 | The finished line, sheet titles |
| `camText` on a face over `camBg` (#434343) | 9.89 | Disc glyphs, Replay, picker rows, the editor's words, status rows |
| `camText2` on a face over `camBg` | 6.94 | Notice message, subtitles, the unchosen speeds, placeholder |
| `accent` on `camBg` | 9.39 | Cancel, Save, Done, the play disc's face, Record's face, the step discs |
| `accent` on a face over `camBg` | 5.34 | "How to get Ava" in the band, the check in a picker row, the editor's caret, the guide tile's glyph |
| `#1A1A1A` on white | 17.40 | The chosen speed (a white face) |
| White face vs its track (#434343) | 9.89 | The chosen speed's face |
| Face over `camBg` vs `camBg` | 1.76 | Disc and band faces: decoration, their glyphs and words carry them |
| `camBg` vs black | 1.21 | The dock against the page: decoration, the hairline marks it |
| `camLine` on black / `camBg` | 1.44 / 1.65 | Hairlines: never information |
| `mint` on `camBg` / on a face over `camBg` | 5.32 / **3.02** | A ready check glyph passes on `camBg`; on a face it is at the line (3.02): put mint checks on `camBg`, or draw them `camText` |
| `camText` on `mint` / `accentInk` on `mint` | 3.27 / 4.84 | Not for a 12 pt badge word in white; ink would pass |
| `camText3` on black / `camBg` | 4.43 / 4.47 | Never words; disabled glyphs only |

**Colour is not the only signal for the place.** The current sentence differs from the others by 1.66 : 1 in lightness, so three other cues carry it: the saffron face on the spoken word (11.33 against the page), the position (the current sentence always where the list puts it), and VoiceOver's Selected. That meets 1.4.1 in spirit; if the walk shows the place still gets lost at rest, a 3 pt saffron mark in the leading margin of the current sentence is the fallback (not drawn).

---

## 11. Other settings

- **Increase Contrast:** `accent` turns #FFC766 (the word face, Record, the play disc, the step discs). The other sentences **stay `camText2`** (12.68, above AAA): the difference between the current sentence and the rest is the information, so it must not vanish. This differs from the Script page, where the body turns white, because there every line is equal.
- **Bold Text:** every style steps up one weight (`Theme.weight(_:under:)`). The spoken word **never** changes weight or size on its own, under any setting: a bolder word re-wraps the line and the text jumps several times a second.
- **Reduce Motion:** the list jumps to the current sentence instead of gliding (as built); the word face always moves as a cut (an animated face would lag the voice); the notice and the finished block appear without a fade; sheets are the system's.
- **Reduce Transparency:** nothing to do; the dock is now opaque `camBg` (it was the system material).
- **Touch targets:** every control 44 x 44 or more: the discs 44 to 64, Replay and the speed segments 44 tall (the drawn control may be 30 to 36), the band's link 44 tall, the sentences at least 44 (a one-line sentence at 22 pt is 27.7 + 16 between sentences), Record 44, the sheets' bar items 44.

---

## 12. The six questions

1. **The reading text: Jakarta Regular 22 (`reading`, relative to `title2`) on a 35.7 pt line (`lineSpacing` 8, scaled), at x 20 on a 374 pt measure; the sentence being read `camText`, every other sentence `camText2`.** Why 22: Rina follows a moving word at arm's length, not a cursor at reading distance; measured, Jakarta 22 sets about 36 characters a line on 374 pt against 46 at 17, the length of a subtitle, and the sample takes 11 lines (10 in today's SF 22). Why it still "looks the same as the Script page": the same family, weight and colour (`camText2`, variant D) and the same proportion of line to size (D is 27.4 / 17 = 1.61, this is 35.7 / 22 = 1.62); only the size marks the mode. Why those colours: the only two text tokens that pass on black; read and ahead share `camText2` because position already says which is which, and the white sentence is the "you are here" that today is missing (F3). It also keeps most of a long script soft on black, D's halation argument. Sentences 16 apart (today 12), so a new sentence reads as a break, not a line. Confidence: medium-high.

2. **The spoken word: a full `accent` face behind the word, the word in `accentInk`, radius 4 (`radiusMark`), a little padding (about 2 pt each side, 2 above and below, inside the 8 pt line gap), drawn as decoration so it never changes the text's metrics, moving as a cut.** Why: the face is 11.33 : 1 against the page, the most visible of the three (today's 30% band is 1.81); saffron text differs from white text only by hue (1.85, and 1.12 from `camText2`); an underline is a thin line among descenders and the hardest to follow at speed. The paper theme already decided "saffron behind, ink on it". **No line-height flicker:** a background run or an iOS 18 `TextRenderer` decoration does not touch the layout, and neither weight nor size changes. Confidence: high.

3. **The dock: the play and pause control a 56 pt saffron disc (`accent` face, `accentInk` glyph), Previous and Next `DiscButtonStyle` (44, `camControl`), and a custom dark segmented speed control in our family (drawn once; the paper round's `SpeedControl` shape, the Edit scale's colours: a `camControl` track, the chosen option on a white face with #1A1A1A words), 44 to the touch. Replay sentence stays where it is: the second row, leading, as a small secondary button with its icon and its words.** Why saffron: record 0063 names the play disc as Listen's one saffron primary, and it is the control she presses most. Why a segmented control rather than three buttons: it is one exclusive choice whose value must stay visible, which is what a segmented control says (three loose buttons would look like three actions); and it must be custom for the reason in section 0.3. Why Replay keeps its place and its words: it is the learner's most used action after Play, "Replay sentence" says what it replays (an icon alone would be confused with Previous), and moving it into the transport row would crowd three similar arrows. Confidence: high on the disc, medium-high on the rest.

4. **The finished state: "Now say it in your own voice." and a full-width saffron `EditButtonStyle` primary Record, at the top of the dock (pinned), with the play disc stepping down to `camControl` while it shows.** Why the dock and not the list: if she scrolls up to read again, a Record at the list's end goes with it; pinned, the next step stays under the thumb, as on the Takes page. Why the disc steps down: one saffron primary per screen (record 0063), and after the end the next step is Record, not Play. The line stays a line, not a band: it is encouragement, not a notice. Confidence: medium-high (the alternative, Record in the list after the last sentence, is the ui-designer's call to draw if it reads calmer).

5. **The voice notice: a `NoticeBand` (the Script page's restored note's component), at the top of the dock, with "How to get Ava" as a 44 pt text button on its own line under the message (one line would need 354 pt of text in 350 to 358 pt of room, too tight); at AX sizes it moves into the list as its first item.** Why a band: on black a loose grey line reads as part of the script or the controls, a band reads as a message about the page (the round 4 review's reason). Why the top of the dock and not under it: it is next to the controls it relates to (who reads), off the bottom edge and the home indicator, and before the transport in VoiceOver's order. Why not under the bar: the top third is where the sentence being read sits, and a band there competes with it for minutes. Confidence: medium-high.

6. **The sentence editor: yes, the camera stays visible above the sheet, dimmed by the system's scrim (keep the dim: the camera's controls must not take a tap while she types). The sheet is fitted to its content, sits on the keyboard, has no grabber (the dark sheets' family; swipe down still works and still asks before discarding), and keeps iOS's edit bar: Cancel, the title over "Sentence 4 of 12", Save. The field is the Script page's body (Jakarta Regular 17) on a `camControl` face with `camText` words; the notes under it in `camText2`.** On the XR the keyboard with QuickType is 346 pt (top at y 550), so the whole sheet is always visible at default sizes: with the sheet's 56 pt bar, about 166 pt with no note (top at y 384), about 207 with one two-line note (y 343), about 246 with two (y 304); round 1's drawing had 338 for one note. The camera's top row and most of the box stay visible above it, and the box still shows the old words, which helps her compare. At AX5 the sheet fills the room above the keyboard and scrolls (section 9.4). Why a face on the field when the Script page has none: there the whole page is the editor; here a single field in a sheet over a busy picture needs an edge to read as "type here". Why `camText` and not `camText2`: one sentence, read closely, with no halation problem. Confidence: high on the layout, medium on the face (the ui-designer may prefer the Script page's rule-and-no-face look; both pass).

---

## 13. Engineering notes the build must not miss

1. **The sheets' bar on `camBg`.** The global bar appearance is black once content scrolls under it. In the picker (when its pushed page scrolls) and in the sentence editor (at AX sizes), a black bar would appear on a `camBg` sheet: their bars need the sheet's own background, or a transparent one.
2. **`SheetBar` has neither a trailing button nor a subtitle.** The picker needs Done at the trailing edge; the editor needs Save and "Sentence 4 of 12". Either `SheetBar` grows those, or the two sheets keep the system toolbar with the dark appearance (as the editor does today).
3. **The step names' emphasis** (F7) needs an attributed run with the theme's SemiBold, since Markdown's bold does not reach the Jakarta font; `VoiceGuideCopy.steps` can keep its `**` marks as the source.
4. **The speed control is a custom view**, not `UISegmentedControl.appearance()` (section 0.3); `ListenFlowTests` moves from `segmentedControls` to buttons with the Selected trait.
5. **The word face** must not reflow text: a background run, or an iOS 18 `TextRenderer` for the radius and padding; never a font change.
6. **F1, F2, F10 and the F9 word-follow are behaviour**: none is in the drawings; each needs its own decision and its own test first if approved.

---

## 14. Where I differ from `spec.md`

`spec.md` had not been written when I finished, so this table compares against the ui-designer's **exports** (`design/listen-dark/exports/`, 22:18) and their drawing scripts. They read the first version of this file and aligned on most points (two reading levels, `lineSpacing` 8, sentences 16 apart, the finished block in the dock).

| Point | ux.md | The exports | My view |
|---|---|---|---|
| Sentences already read, and words already spoken | `camText2`; the whole current sentence `camText` | The same (an earlier draft had `camText3`, 4.43 : 1, which fails AA at 22 pt Regular; it stays only as an unused option in their script) | Aligned |
| Reading size, line, gap | Jakarta 22, `lineSpacing` 8, sentences 16 apart | The same (02, 04) | Aligned |
| Word mark | Full `accent` face, `accentInk` word, radius 4 | The same, a 3 pt bleed, the line box tall (02, 09a) | Aligned |
| Play disc | 56 saffron; `camControl` when finished | The same (02, 03) | Aligned |
| Replay, speed | Small secondary, second row; custom segmented with a white chosen face | The same | Aligned |
| Finished block | Pinned at the top of the dock, full-width Record | The same (03) | Aligned |
| AX5 Listen | Current sentence at the top, dock text capped at AX1, Replay and Speed stacked | The same (09a). The drawing also shows F9 plainly: one sentence fills the screen and its last words ("the city.") are under the dock | Aligned; F9's flow part is real |
| Sentence editor | Fitted, no grabber, camera dimmed above, field on a `camControl` face in `camText`, the iOS edit bar | The same (07); the sheet's top at about y 334, close to my 343 | Aligned |
| **Voice notice** | A band at the top of the dock (the list's first item at AX sizes) | **04: the band as the list's first item at every size**; 04-alt: in the dock, as mine | **Differs.** My lean stays the dock (question 5), at medium-high confidence; both are acceptable and it is Gilfoyle's call. Either way, in the dock the link goes **on its own line under the message**, as 04 draws it: in 04-alt the speaker glyph pushes "Ava." onto a line by itself, and even without the glyph one line needs 354 pt of text in 350 to 358 pt of room |
| Band glyph | None specified | `speaker.wave.2` in `camText2` at the band's start | Fine: decorative, hidden from VoiceOver |

## 15. Risks

| # | Risk | What to do |
|---|---|---|
| R1 | **White against soft is too subtle** at a glance in daylight (1.66 : 1 between the states) | The walk at rest and paused, in daylight. Fallback: the 3 pt leading mark (section 10) |
| R2 | **A full saffron face jumping several times a second** feels heavy over minutes | Walk a 2-minute script on the XR. Fallback: the face at a lower opacity is not possible without a new colour; the next step would be the face only behind the word's lower half (a highlighter), drawn once for comparison if needed |
| R3 | **F1 and F2 are judged as skin bugs and slip** | They are the two problems a learner meets first; decide them with this round's approval |
| R4 | **The custom speed control** misses something the system gave (Selected, adjustable) | Its VoiceOver in section 8.1, checked with the Accessibility Inspector |
| R5 | **The sheets' bars turn black** when content scrolls under them | Section 13.1; a simulator screenshot of the picker's pushed page scrolled and the editor at AX5 |
| R6 | **Jakarta at 22 makes long sentences wrap more** (the longest of my three test sentences: 4 lines against 3 in SF) | Accepted: one more line in a long sentence is cheap; the walk with a real long script confirms |

---

## 16. Summary

The skin of this round fixes what makes Listen hard to follow today: a place that is only marked while a word is lit (F3), a faint word mark (F4), small targets (F5), lost emphasis in the guide (F7) and a notice at the wrong edge (F8), with the reading text in Jakarta 22, the sentence being read white and the rest soft, the word on a full saffron face, a saffron play disc, a custom dark speed control, a notice band at the top of the dock and Record pinned there when it ends. Two things the skin cannot fix matter more and go to the founder: a voice or speed chosen while paused is ignored on Play (F1), and Auto-Lock stops Listen part way through (F2); then Listen's Record skipping the Full take or Split take choice (F6) and following the spoken word inside a sentence taller than the screen at AX sizes (F9's flow part), both medium, and two low ones (F10, F11).

**Files**

- `/Users/agent/biz/sayfie/design/listen-dark/ux.md` (this file)
- Measurement scripts, not deliverables: `/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/tools/contrast.py` and `measure.swift`

**Open questions for Gilfoyle**

1. F1 and F2: fix them in this round's build as their own concepts (after an XR repro), or take them to the founder first? My view: F1 is a plain bug and needs no founder decision; F2 changes when the screen sleeps and should be named to the founder in one line.
2. One camera, two tints: accept the saffron editor next to the blue gear sheet and the blue box highlight for now, and move the camera's sheets to saffron in the camera round?
3. F6 (Listen's Record opens the Record choice sheet): take it to the founder with this round's approval, so the Record button's hint is written once?
4. Increase Contrast keeps the other sentences `camText2` on Listen, unlike the Script page: agreed?
5. The voice notice: the band at the top of the dock (my lean, `04-alt`) or as the list's first item (`04`, the ui-designer's main drawing)? Both pass; mine keeps the way out in sight while the robotic voice reads.
