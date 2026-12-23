Real iPhone 18 Pro simulator recordings and screenshots of the Sayfie iOS app as it is on `origin/main` (`84a6a401`, 2026-12-18), one file per marketing-site clip or image slot, replacing the 2026-12-02 set in `../app/`.

# Site screens and clips from the real app (2026-12-18)

Related: [[README]] (the 2026-12-02 set and its slot table), `design/site-redesign/ux.md` (6 and 8.2, the storyboards), `design/site-redesign/tool-pages.md`.

## How they were taken

- **App:** `sayfie-app` `origin/main` at `84a6a401` (merge of #215, the AI voice round), Debug build, in a detached worktree. Nothing in the app was changed.
- **Simulator:** a device of its own, "Sayfie shots" (iPhone 18 Pro, iOS 27.0), headless, status bar fixed with `simctl status_bar override --time 9:41 --batteryState charged --batteryLevel 100` and full signal.
- **Screen size:** 402 x 874 pt, 1206 x 2622 px. Every tap and drag below is given in points on that screen.
- **Recordings:** `xcrun simctl io <udid> recordVideo --codec=h264 --force`, while a throwaway XCUITest probe drove the app from a step file. No touches are drawn (the simulator records none). Nothing is cut, drawn or retouched: trimming is left to the editor.
- **Stills:** `XCUIScreen.main.screenshot()` or `simctl io screenshot`, full size.
- **Times in the timelines** are seconds from the start of the file. They come from the probe's log, shifted so the first tap lands on the first frame that changes, so they are good to about 0.2 s. Check the frame before cutting on one.
- **Frames:** the simulator recorder writes a frame only when the screen changes (variable frame rate, 1206 x 2622, H.264). A still stretch is one long frame, and the file's length includes the still tail after the last change.
- **Two files are clean copies:** `tool-trim.mov` and `tool-listen-voice.mov` are re-encoded at a constant 60 frames a second (the recorder's file decoded by the system's AVFoundation into ProRes, then H.264 at CRF 12; same pictures, same times). In the recorder's own files of these two, ffmpeg gives some frames the wrong time (it falls back to decode times): up to 1.3 s early between 4.3 and 6.0 s of `tool-trim`, up to 1.8 s early through most of `tool-listen-voice`. QuickTime and AVFoundation play them right. The recorder's files are kept in `recordings-raw/`. The other 15 recordings were tested the same way (every frame's time from ffmpeg against the file's own presentation times) and read right, to the frame.
- **Launch arguments, common part (C):** `-fakePlan pro -fakeAIVoice -aiVoice Zadie -listen.voiceGuideShown YES -listen.voiceNoticeDismissed YES -fakePermissions granted -fakePhotos saved -fakeCamera <generated-1.png, Tim> -teleprompter.distanceTipSeen YES -teleprompter.thumbTutorialSeen YES -teleprompter.pauseOnSilence '<false/>' -teleprompter.darkness '<real>0.85</real>' -fakeSpeech heard`. The store was reset once (`-resetStore`) at the very start; everything after is the same store, with the built-in project "My First Video".
- **Argument notes:** every README argument still exists on `main` under the same name (`-pickBRollPhoto` too, although the tool is now called Overlay). `-teleprompter.darkness 0.85` as a plain string was ignored (the camera stayed at the default 70 percent); the plist form `'<real>0.85</real>'` works.

## Recordings (`recordings/`)

All checked by pulling 6 to 8 frames from the file and looking at them: right screen, no system alert, no Debug readout, status bar 9:41.

### `step-listen.mov` (22.3 s) - ux.md H1
Listen reads the whole script in the AI voice, the spoken word in a saffron box, the sentence being read in white.
- **Setup:** `-resetStore` + C (without the camera arguments), open "My First Video", tap Listen (headphones, 360,191), tap the offer bar "Make AI voice" and confirm (3 of 30 credits, so the chip reads 27), Speed menu set from 0.9x to 1x.
- **Timeline:** 0.0 still, Play showing, 0:00 / 0:18 · 1.4 tap Play (201,772) · 1.5 sentence 1 · about 3 sentence 2 · 6.5 sentence 3 ("and" boxed) · 10 sentence 5 ("First") · 14 sentence 6 ("small") · 19 sentence 8 · 20.7 the script ends, the button turns back to Play · still to 22.3.
- The whole script fits on the screen at this size, so the list does not scroll.

### `step-record.mov` (31.8 s) - ux.md H2
Full take: the camera with the script box, the countdown, then the take running with the script scrolling and the timer counting.
- **Setup:** C, "My First Video", Record (314,806), "Full take" (201,726). Darkness 85 percent, text size 35 pt, pace 160 words a minute (defaults but the darkness).
- **Timeline:** 0.0 camera ready (script box with its frame, bar Size / Speed / Darkness / Dual / More, red Record) · 1.5 tap Record (201,782), the bar leaves · 1.5 to 4.6 countdown 3, 2, 1 · 4.7 recording: timer pill 0:00, Stop button · the script scrolls on its own from here (12 s: 0:06, 20 s: 0:14, 30 s: 0:25 and the last line) · the file ends at 31.8 with the take still running.
- 27 s of running take, so any 8 s window works. This take is "Take 1" in every Edit clip below.

### `step-captions.mov` (13.4 s) - ux.md S3
The Edit page plays Tim's take with captions on: the caption on the picture with the spoken word in saffron (Spotlight style), the caption blocks lighting up on the track.
- **Setup:** after the take above the Edit page opens by itself; "+ Captions" on the track (301,718) makes the captions (a ring "Generating captions..." for about 2 s, words from `-fakeSpeech heard`, not from speech recognition), Close tool (26,808).
- **Timeline:** 0.0 paused at 0:00, caption "Hi," · 1.6 tap Play (201,562) · plays 0:00 to 0:10, the track sliding under the playhead · 11.7 tap Pause · still to 13.4.

### `tool-listen.mov` (12.7 s) - "Start anywhere"
- **Setup:** C relaunched (so the chip reads 30 again, not 27), Listen.
- **Timeline:** 0.0 still · 1.7 tap Play (201,772), reads sentences 1 and 2 · 5.9 tap sentence 6, "Here is one small tip for you." (201,441): the highlight jumps there and the reading goes on through sentences 7 and 8 · 11.0 tap Pause · still to 12.7.

### `tool-listen-voice.mov` (20.0 s) - choosing and making an AI voice
A reader who has never made an AI voice opens the Voice sheet, picks a voice, makes it and hears it read.
- **Setup:** `-resetStore` + C without the camera arguments and without `-aiVoice`, open "My First Video", tap Listen (headphones, 360,191). Start state: no AI voice made for this script yet. The dock says "Samantha · iPhone voice", the chip says 30, and the offer bar reads "Hear this script in Zadie's voice. 3 credits. The iPhone voice reads for now." with the button "Make AI voice". Zadie is the app's default AI voice, so she is already "Selected" in the sheet.
- **Timeline:** 0.0 still, Listen at 0:00 · 1.3 tap Voice (353,84): the sheet rises from 1.75 to 2.4, AI voices tab, "30 of 30 credits left this month", Favorites with Zadie Selected, All voices below · 3.45 to 4.65 slow scroll, the list moves up 150 pt: finger down at 2.9 on (201,640), moving to (201,480) at 120 pt a second, lifted at about 5.0; All voices with their flags come up · 6.0 tap Select on Alistair, British (339,622): his button turns to "Selected", the line under the tabs changes to "Alistair · AI voice" · 7.75 tap Done (366,90): the sheet falls, the offer bar now reads "Hear this script in Alistair's voice" · 9.55 tap "Make AI voice" on the offer bar (111,673): the sheet "Make the AI voice" is up by 10.3, with Alistair, "Uses 3 credits. 27 left after this." and "Your script is sent to our server. Privacy Policy" · 12.0 tap "Make AI voice" in the sheet (201,746): the bar turns to "Making Alistair's voice…" with a progress line and a count (0 of 8, 3 of 8, 4 of 8, 6 of 8), "Not made" marks on the sentences still waiting, the chip counting down from 30 · 13.0 "Alistair's voice is ready." with a green tick, the dock says "Alistair · AI voice", the chip 27 · 14.45 tap Play (201,772): sentence 1, then sentence 2, read word by word in the saffron box; the ready bar leaves by itself at about 16.0 · 18.05 tap Pause (201,772): "English" stays boxed, 0:03 / 0:20 · still to 20.0.
- **Against the asked order (Voice, tap a voice, the make sheet):** the app does not open "Make the AI voice" from the Voice sheet while the script has no AI audio. There a tap on a voice only chooses it; the make starts from the offer bar on Listen. So the order is Voice, choose, Done, "Make AI voice" on the bar, the sheet, confirm. (The sheet opens inside the Voice sheet only for a change of voice once audio exists: `tools-listen-make-ai-voice.png`.)
- **Alistair, not Zadie:** Zadie is the default and already Selected, so a tap on her does nothing.
- **The top button keeps the word "Voice"** after the make; the voice's name shows in the dock line and in the ready bar.
- **The making takes about 1.0 s** (12.0 to 13.0) with the app's fake voice server (`-fakeAIVoice`); it is left as it ran. The fake voice is silent, and the recordings carry no sound anyway.

### `tool-captions.mov` (24.3 s)
The Captions tool's own tabs (there is no Customize sheet any more): the caption on the picture follows every choice.
- **Setup:** Edit page of Take 1 with captions, Captions tile (88,808), Lines tab, playhead at 0:10 ("and that is okay.").
- **Timeline:** 0.0 Lines tab · 1.7 Style tab (141,808) · 3.3 Banner (132,627) · 5.3 Calm (212,627) · 7.3 Spotlight (52,627) · 9.0 Text tab (197,808) · 10.6 Poster font (340,606) · 12.6 Soft font (240,606) · 14.5 Color tab (309,808) · 16.1 Sky (127,678) · 17.5 Play (201,562): about 5 s of playback with the spoken word in sky blue · 22.8 Pause · still to 24.3.
- At 0:10 the paused caption has no word boxed, so the style and font changes read as shape changes; the colour shows once it plays.

### `tool-cover.mov` (22.9 s)
- **Setup:** Edit page of Take 1, Cover tile (144,808). The cover moment starts at 0:15.
- **Timeline:** 0.0 Cover tool · 1.7 to 5.9 slow drag on the film strip, (120,640) to (330,640), 70 pt a second: the moment moves back to about 0:08 · 6.8 to 10.0 drag (300,640) to (160,640): forward to 0:13 · 10.9 Text (141,808) · 12.5 tap the title field (201,610), the keyboard comes up · 14.6 to 15.3 "My first video" is typed (all at once, no key taps shown) · 16.3 Done (296,518): the cover shows MY FIRST VIDEO in the Band style · 18.8 Block style (336,664) · 20.9 Outline style (120,664) · still to 22.9.
- The app upper-cases the title on the cover. Band and Block look very close at this size.

### `tool-frame.mov` (13.9 s)
- **Setup:** Edit page of Take 1 (captions on, playhead 0:13).
- **Timeline:** 0.0 Edit page · 1.8 Frame tile (200,808) · 3.5 Shape (85,808): 9:16 Reels, 1:1 Feed, 16:9 YouTube, Original · 5.3 9:16 (59,620) · 7.5 1:1 (153,620) · 9.8 16:9 (248,620) · 12.0 1:1 again · the last change is at 12.5.
- Cut at 11.9 to end on 16:9, or keep the tail to end on 1:1.

### `tool-trim.mov` (9.3 s)
- **Setup:** Edit page of Take 1, Trim tile (32,808), track scrolled to 0:00 so the start handle sits at the playhead.
- **Timeline:** 0.0 Trim tool · 1.8 press the start handle (194,632) · 2.4 to 4.8 drag right to (290,632), 40 pt a second: the time tag over the handle counts 0:00.9, 0:01.9, 0:02.9, a "Start here" pill shows · 5.7 release: "Trimmed." at the top, the readout says 0:03.0 / 0:27 · still to 9.3.
- The "Trimmed." notice has no Undo button of its own now; undo is the arrow right of Play (it lights up). The trim was undone after the clip.

### `tool-overlay.mov` (20.8 s)
The take plays, the street photo covers it for its block and leaves, then the block's end is dragged longer.
- **Setup:** C + `-pickBRollPhoto -editNewestTake`. Overlay tile, playhead at 0:01, "Add" (85,808): the app adds its generated test picture as a small window; a two-finger pinch out on the picture takes it to Full ("Fills the frame."). The picture file in the app's container (`Library/Application Support/Sayfie/Takes/BRoll/Media/*.heic`) was then replaced by a 2400 x 1800 crop of `ui-mockup-prototype/images/generated-4.png` (the street), same name and size, as the 2026-12-02 recipe did. The screen itself is untouched.
- **Timeline:** 0.0 Edit page at 0:00, the overlay's block on its lane under the film strip · 1.7 Play (201,562) · 3.0 the street covers the take (the captions stay on top) · 7.0 the block ends, Tim is back · 9.5 Pause · 11.3 Overlay tile (256,808) · 13.1 tap the block (73,682): it is selected with its two handles and the playhead jumps to its end, 0:05 · 15.0 press the end handle (210,682) · 15.6 to 17.8 drag right to (274,682), 30 pt a second: the block grows to 0:07 and the street shows again · still to 20.8.

### `tool-full-take.mov` (12.4 s)
Full take from the ready camera: the countdown 3, 2, 1, then the take starts and the script scrolls.
- **Setup:** C, "My First Video", Record (314,806), "Full take" (201,726). Darkness 85 percent, Pause on silence off.
- **Timeline:** 0.0 camera ready: script box with its resize handle, the bar Size / Speed / Darkness / Dual / More, the Thumb scroll knob, Record · 1.5 tap Record (201,782) · 1.6 "3", the bar fades and Record becomes a cancel cross · 2.6 "2" · 3.6 "1" · 4.7 the take starts, timer 0:00, the box outline is gone · from about 5 the script scrolls · 12.2 timer 0:07 · ends at 12.4 while still recording (the same take goes on in `tool-thumb-scroll.mov`).

### `tool-thumb-scroll.mov` (9.5 s)
While recording, the knob is held and slid down, the script goes back two lines, the knob is let go and the script goes on.
- **Setup:** the same take as `tool-full-take.mov`, 0.5 s later. It starts mid-scroll at 0:08, so there is no still second at the start.
- **Timeline:** 0.0 recording, the script scrolling, the knob an outline · 2.1 thumb down on the knob (201,590): it turns white and the script stops · 2.7 to 4.2 the thumb slides down 60 pt to (201,650), 40 pt a second: the script moves back two lines ("I practise one sentence at a time." comes back to the top) · held to 5.4 · 5.4 let go: the knob is an outline again and the script goes on · 9.5 timer 0:17.
- The knob does not travel with the thumb: it only lights up. 30 pt of thumb is one line.

### `tool-split-take.mov` (16.5 s)
Split take: sentence 1 is recorded and stopped, sentence 2 comes up with the first progress dot green, sentence 2 is recorded and stopped, sentence 3 comes up with two dots.
- **Setup:** C, Record (314,806), "Split take" (201,794), a fresh Split take.
- **Timeline:** 0.0 ready: "Hi, my name is Tim." in the box, "Sentence 1 of 8", eight grey dots, "How Split take works", Record · 1.8 tap Record (201,782): no countdown, only the sentence and the timer show · 6.3 tap Stop (201,782) at 0:04 · 6.7 sentence 2 in the box, "Sentence 2 of 8", the first dot green, the notice "Sentence 1 is saved. Breathe, then carry on." and the bar Play 1 / Redo 1 / Finish · 9.0 tap Record (201,782) · 14.0 tap Stop at 0:09 · 14.3 sentence 3, two green dots, "Sentence 2 is saved." · still to 16.5.
- The timer counts the whole take (0:04 after sentence 1, 0:09 after sentence 2), not each sentence.

### `tool-dual-camera.mov` (11.6 s)
Edit page of a two-camera take: the Layout tool opens, the face window moves to two other corners, then the layout becomes Split.
- **Setup:** C with `-fakeCamera generated-5.png -fakeCameraScene generated-7.png`, Full take, "Dual" in the camera bar (275,706) turned on, an 11 s take, Stop. The Edit page of that take (Take 4) has a sixth tile, Layout.
- **Timeline:** 0.0 Edit page: the street fills the picture, the face in a small window top left · 1.8 tap the Layout tile (200,808): the pane shows Window your face / Window the scene / Split face below / Split face above, Size Small / Medium / Large, and the three free corners as dashed slots on the picture · 4.0 tap the top right slot (281,199): the window moves there · 6.3 tap the bottom right slot (281,400) · 8.5 tap "Split, face below" (248,629): the street on top, the face below, "Each camera fills half of the video." · still to 11.6.

### `tool-dual-camera-recording.mov` (13.9 s) - spare, not in the list
The camera with Dual on: countdown, then the take runs with the street full screen, the face in its window and the script on the right.
- **Setup:** as `tool-dual-camera.mov`, before the take.
- **Timeline:** 0.0 ready, with the notice "Two cameras use about twice the space: about 3 hr left." · 1.6 tap Record (201,782) · 3, 2, 1 · 4.8 the take starts · the script scrolls to 0:08 · ends at 13.9 while still recording.

### `tool-storage.mov` (11.4 s)
The Storage page: a slow scroll from the totals to the takes, Select, one take picked, the Delete bar lights up. Nothing is deleted.
- **Setup:** C, Projects, Settings (gear, 361,84), Storage (201,617). The store holds three takes and one Day 1 video, 21 MB.
- **Timeline:** 0.0 top of the page: "Sayfie uses 21 MB", free space, the breakdown (Takes, Day 1 videos, Thumbnails and cache, Scripts and app data, Other files), the iCloud note · 1.8 to 4.9 slow scroll, finger from (201,640) to (201,300), 140 pt a second: "Takes, largest first" comes up · 6.5 tap Select (356,344): a circle on every row, "Tap to select", the Delete bar at the bottom, dim · 8.8 tap Take 1's row (201,468): checked and outlined in saffron, "1 selected · 4.9 MB", Delete is lit · still to 11.4.

### `tool-day-1.mov` (12.8 s)
The "Day 1 vs Day 30" page: the layout goes from One after the other to Split screen, then it plays for six seconds.
- **Setup:** Take 1 (Tim, `generated-1.png`) kept as the Day 1 video from the card on the Takes page; Take 6 recorded with `-fakeCamera generated-3.png` (the site's `people/today.png`); then a launch with C + `-seedDayOne 29 -compareNewestTake`.
- **Timeline:** 0.0 the page: Day 1 alone in the picture with its tag "Day 1, 19 Nov", Layout "One after the other", the two parts as film strips (Day 1 · 19 Nov, Day 30 · 18 Dec) · 1.8 tap "Split screen" (292,540): Day 1 on top, Day 30 below, each with its tag · 4.5 tap Play (201,474) · it plays from 0:00 to 0:06 of 0:56, the playhead line crossing the Day 1 strip · 11.0 tap Pause · still to 12.8.
- The two pictures do not move while it plays: the fake camera is a still photo, so each take is one frozen face. Only the time and the playhead move.

## Stills (`stills/`)

Same file names as the README's slot table, all 1206 x 2622 (the five `-picture.png` crops are 722 x 1284). "As README" means the moment matches its description; anything else is said. Every README name has a file here. Names marked "(new)" are not in the README.

| File | Moment shown | Steps | Against the README |
|---|---|---|---|
| `home-hero-listen.png` | Listen reading, "Tim." boxed | Listen, Play, burst of screenshots | As README. New look: voice dock, credits chip |
| `home-step-listen.png` | Listen reading, "feel" boxed | same burst | As README |
| `home-feature-listen.png` | Listen reading, "English" boxed | same burst | As README |
| `press-listen.png` | Listen reading, "nervous" boxed | same burst | As README |
| `tools-listen-hero.png` | Listen reading, "first" boxed | same burst | As README |
| `tools-listen-ready.png` | Listen before Play, Zadie's AI voice ready | Listen | As README |
| `home-hero-full-take.png` | Full take recording at 0:07 | Full take, Record | As README. Darkness 85 percent, so Tim is dimmer than on 2026-12-02 |
| `home-feature-full-take.png`, `tools-full-take-hero.png` | Full take recording at 0:11 | same take | As README |
| `tools-full-take-auto-scroll.png`, `press-full-take.png` | Full take recording at 0:15 | same take | As README |
| `tools-full-take-ready.png` | Camera ready: script box, Size / Speed / Darkness / Dual / More, Record | Full take | As README |
| `tools-thumb-scroll-hero.png`, `tools-full-take-thumb-scroll.png`, `tools-thumb-scroll-hold-and-slide.png` | Recording at 0:13, the knob held (white), the script moved back by the thumb | see `tool-thumb-scroll.mov`, shot by the watcher mid-hold | As README |
| `tools-thumb-scroll-auto-scroll-too.png` | The knob let go, the script going on at 0:17 | after the hold | As README |
| `tools-thumb-scroll-left-hand.png` | The knob idle in the middle while recording, 0:11 | Record | As README (the app still has no left-hand mode) |
| `home-hero-split-take.png`, `home-step-record.png`, `press-split-take.png` | Split take recording sentence 3, timer 0:11 | Split take, sentences 1 and 2 recorded | As README |
| `tools-split-take-hero.png`, `home-feature-split-take.png`, `tools-split-take-saved.png` | "Sentence 4 of 8", three dots green, "Sentence 3 is saved. Breathe, then carry on.", Play 3 / Redo 3 / Finish | three sentences recorded | The "saved panel" is now a notice plus a bar above Record. `tools-split-take-hero.png` was "recording" in the README; it is this moment now, as the tool page template asks |
| `tools-split-take-ready.png` | Split take ready, "Sentence 1 of 8" | Split take | As README |
| `tools-dual-camera-ready.png` | Camera with Dual on, the "about twice the space" notice | Full take, Dual | As README |
| `tools-dual-camera-recording.png` (new) | Two cameras recording at 0:05: the street full screen, the face in a window, the script on the right | Record | New name, asked by the tool page template |
| `tools-dual-camera-hero.png`, `tools-dual-camera-layout-pane.png` | Edit page of the two-camera take with the Layout tool open, the face in a window top left | Stop, Layout tile | `tools-dual-camera-hero.png` was "Dual recording" in the README; it is the Edit page with Layout now, as the template asks. The recording moment is `tools-dual-camera-recording.png` |
| `tools-dual-camera-picture-in-picture.png` | Edit page of the two-camera take, tool strip, face in a window | Stop | As README. The strip has a sixth tile, Layout |
| `tools-dual-camera-split-layout.png` | Layout tool, "Split, face below" chosen | Layout, Split face below | As README. No Apply step: the choice is live |
| `tools-dual-camera-split-page.png` | Edit page with the split layout | Close tool | As README |
| `tools-captions-hero.png`, `home-feature-subtitles.png`, `tools-trim-watch-your-take.png` | Edit page playing at 0:09, caption "and that is okay." with "is" in saffron | Captions on, Play | As README, other line |
| `tools-captions-pane.png`, `home-feature-subtitles-pane.png`, `press-captions.png` | Captions tool, Style tab: Spotlight, Banner, Calm | Captions tile, Style | The pane has no switch any more; the tabs Lines / Style / Text / Layout / Color sit in the bottom bar |
| `tools-captions-lines.png` | Captions tool, Lines tab, the line at 0:04 selected | Captions, Lines | No "You said something different" card here: the fake listener heard the script exactly (`-fakeSpeech heard`). The card is in `tools-captions-said-something-else.png` |
| `home-step-fix-subtitles.png`, `tools-captions-edit-a-line.png` | The line editor: Words field, Start and End steppers, Play this line, Delete line | Lines, pencil of the line at 0:00 | The editor is a panel in the page now, not a sheet |
| `tools-captions-said-something-else.png` (new), `tools-captions-check-a-word.png` | Lines tab with the card "You said something different here", the said words, Use what I said, Hear it | launch with `-fakeSpeech adlib`, Take 3, Captions, scroll the list | The words differ from the README's ("this is my first", not "and honestly it works great"): they are what the app's ad-lib listener made of the three-sentence Split take |
| `tools-captions-style-size-and-position.png` | Captions tool, Layout tab: Words on screen, Size, Position | Captions, Layout | Was the Customize sheet, now a tab |
| `tools-captions-style-text.png` | Captions tool, Text tab: Font, Thickness, All caps | Captions, Text | Was the Customize sheet, now a tab |
| `tools-trim-hero.png`, `tools-trim-trim-it.png` | Start handle mid-drag, tag "0:02.2", "Start here" pill | Trim, drag, shot by the watcher | As README |
| `tools-trim-open.png` | Trim open at 0:00 | Trim tile | As README |
| `tools-trim-trimmed.png` | After the drag: "Trimmed." | Trim | No "Undo" in the notice; the undo arrow sits right of Play |
| `tools-trim-share-it.png` | The Export sheet: Quality 1080p, Captions, Cover image, Save to Photos, Share, Share captions file | Export | As README, new sheet |
| `home-step-post-it.png` | Edit page with the notice "Saved to Photos. The take stays in Sayfie too." | Export, Save to Photos, wait for the export | As README |
| `tools-cover-hero.png`, `tools-cover-style-band.png` | Cover tool, Text tab, "MY FIRST VIDEO" in Band, Extra large | Cover, Text, type, Size slider | As README |
| `tools-cover-text.png` | The same at Medium size | before the slider | As README |
| `tools-cover-style-block.png`, `-outline.png`, `-soft.png`, `-serif.png` | The other four styles, Extra large | tap each style | As README |
| `tools-cover-style-*-picture.png` (5) | Only the cover picture, cut from the style still | `ffmpeg crop=722:1284:242:348` | 722 x 1284, not 500 x 880: the picture is larger on the new page |
| `tools-cover-wide.png` | Cover, Layout tab, "16:9 Wide" | Layout, 16:9 Wide | As README |
| `tools-cover-tall.png` | Cover, Layout tab, "9:16 Tall" | 9:16 Tall | As README |
| `tools-cover-page.png` | Edit page after the cover, playhead on the cover frame at 0:13 | Close tool | As README. No Apply step |
| `tools-frame-hero.png`, `tools-frame-square.png` | Frame tool, Shape: 1:1 Feed, Zoom at Fit (the whole picture, black at the sides) | Frame, Shape, 1:1 | The choices sit under a "Shape" tab; 1:1 fits the picture instead of cutting it |
| `tools-frame-wide.png` | Frame tool, Shape: 16:9 YouTube, Zoom at Fit | 16:9 | As above |
| `tools-frame-page.png` | Edit page of Take 1 at 1:1 with the street overlay over the take | Close tool | As README (the frame was undone afterwards) |
| `tools-frame-ready-to-export.png` | Edit page of Take 2 at 1:1 zoomed to 199 percent so the face fills the square, captions on, no overlay | Take 2, Add captions, Frame, 1:1, Zoom slider | Zoomed by hand; the untouched 1:1 is `tools-frame-ready-to-export-fit.png` |
| `tools-frame-square-zoomed.png` (new) | Frame tool, 1:1 at Zoom 199 percent | as above | New, spare |
| `tools-b-roll-hero.png` | Edit page at 0:05: the street photo over the take, its block on the lane under the film strip | see `tool-overlay.mov` | The tool is "Overlay" now. Not at 0:00 |
| `tools-b-roll-block.png` | Overlay tool, the block selected with its handles, 0:01 to 0:07 | tap the block, drag its end | No Full/Placed, Starts, Length rows any more: size by pinch, length by the handles |
| `tools-b-roll-pane.png` | Overlay tool as it opens: Add and Delete in the bottom bar, the block on its lane | Overlay tile | There is no pane with rows any more |
| `tools-day-1-vs-today-keep-your-day-1.png` | Takes page with the card "Keep a Day 1 video?" | close the Edit page of the first take | As README |
| `tools-day-1-vs-today-day-1-card.png` | Takes page with the Day 1 video row (19 Nov) above the takes | after the seed | As README |
| `tools-day-1-vs-today-today-ready.png` | Camera with `today.png`, ready | second take | As README |
| `tools-day-1-vs-today-compare.png` | "Day 1 vs Day 30", One after the other, paused at 0:00 | `-seedDayOne 29 -compareNewestTake` | Paused, not playing (a playing frame looks the same) |
| `tools-day-1-vs-today-hero.png` | "Day 1 vs Day 30", Split screen: Day 1 on top, Day 30 below | Split screen | As README |
| `tools-day-1-vs-today-compare-and-share.png` | The comparison's Export sheet: Quality, Save to Photos, Share | Export | As README |
| `tools-storage-hero.png`, `tools-storage-see-what-uses-space.png` | Storage: "Sayfie uses 21 MB", the breakdown, the first takes | Projects, Settings, Storage | As README |
| `tools-storage-pick-and-delete.png` | One take checked, "1 selected · 4.9 MB", the Delete bar | Select, tap a row | As README |
| `tools-listen-make-ai-voice.png` (new) | The confirmation "Make the AI voice with Curtis": Uses 3 credits, 27 left after this, "Your script is sent to our server." | Listen, Voice, Select on another voice | It is the change of voice, so it also says "Zadie's audio is deleted once Curtis's first sentence is made." |
| `tools-listen-voice-picker.png` (new) | The Voice sheet: AI voices / iPhone voices, credits, accent and gender filters, favorites | Listen, Voice | New, spare |
| `tools-listen-voice-sheet.png` (new) | The Voice sheet as it opens for a reader with no AI voice yet: AI voices tab, 30 of 30 credits, accent and gender filters, Favorites with Zadie (the default) Selected, All voices below | taken during `tool-listen-voice.mov`, at 2.8 s | New |
| `tools-listen-voice-sheet-chosen.png` (new) | The same sheet scrolled up 150 pt, Alistair (British) Selected, voices with Indian, American, British and Nigerian flags in view | same clip, at 7.3 s | New, spare |
| `tools-listen-make-ai-voice-first.png` (new) | The confirmation for the first make: "Make the AI voice", Alistair, Uses 3 credits, 27 left after this, "Your script is sent to our server. Privacy Policy", Make AI voice, Cancel | same clip, at 11.4 s | The first make, so no "audio is deleted" sentence |
| `tools-full-take-pause-on-silence.png` (new) | Camera settings, full height, "Pause on silence" on with its note "The text waits when you stop talking." | camera, More, pull the sheet up, the switch | The switch was turned on for the shot and off again |

## Not made, or made differently

Nothing on the two lists is missing: 15 recordings, one spare, and a file for every README name. What differs from what was asked:

- **`tool-thumb-scroll.mov` has no still first second.** It starts mid-take with the script already scrolling, because the knob only works while recording.
- **`tool-day-1.mov` shows no moving faces.** The fake camera is a still photo, so playing the comparison moves only the time and the playhead.
- **`tool-frame.mov` ends on a second tap of 1:1**, and 1:1 and 16:9 show the whole picture with black at the sides (Zoom at Fit). That is the app's behaviour now, not a mistake in the capture.
- **`step-listen.mov` shows 27 credits, `tool-listen.mov` and the Voice stills 30:** the fake AI voice starts each launch with a full month.
- **The overlay photo** is the app's generated test picture replaced in the app's container by a crop of `generated-4.png` (the street), as the 2026-12-02 recipe did. The screens are untouched.
- **Captions** come from the app's fake listener (`-fakeSpeech heard`, and `adlib` for the difference card), since the simulator has no on-device speech model.
- **`tools-listen-make-ai-voice.png`** is the sheet for a change of voice (to Curtis), not the first make. The first make was done once before any still was taken, for `step-listen.mov`. The first make's sheet is `tools-listen-make-ai-voice-first.png`, taken later on a fresh store.
- **`tools-frame-ready-to-export.png`** is zoomed by hand to 199 percent; the default is in `tools-frame-ready-to-export-fit.png`.
- **Not captured on purpose:** the Projects page (the Debug build shows a "Debug" button in its bar) and the Settings page (it showed the plan card "Free" although the launch had `-fakePlan pro`; not looked into).
- **Store:** one store all the way through. Take 1 Tim 27 s (captions, cover, overlay), Take 2 Tim 19 s, Take 3 the joined Split take 15 s, Take 4 two cameras 11 s, Take 6 "today" 29 s, and the Day 1 video. A two-camera Take 5 recorded by mistake (Dual was still on) was deleted in the app. `tool-listen-voice.mov` and its three stills were taken on a fresh store (`-resetStore`); the store above was copied aside first and put back afterwards.

## What differs from the 2026-12-02 screens

- **Listen:** a credits chip and a "Voice" button in the top bar; a voice dock at the bottom ("Zadie · AI voice", a replay button, previous, Play, next, a speed menu, a scrubber with times); a Voice sheet with AI voices and iPhone voices; a confirmation sheet with the credit cost before an AI voice is made.
- **Camera (Full take, Thumb scroll):** a bar Size / Speed / Darkness / Dual / More under the picture, the script box with a resize handle, the Thumb scroll knob in the middle, a red timer pill at the top while recording. "Pause on silence" lives in More (Camera settings).
- **Split take:** eight progress dots under "Sentence n of 8"; after Stop the next sentence comes up at once with a "Sentence n is saved" notice and a bar Play n / Redo n / Finish, instead of a saved panel. Finish with sentences missing asks "Join without them".
- **Dual camera:** "Dual" is a button in the camera bar. The Edit page of a two-camera take has a Layout tile: Window your face, Window the scene, Split face below, Split face above, a size choice, and corners to tap on the picture. No Apply step.
- **Edit page (every tool):** a dark page with X, the take's name and Export at the top, the picture, a row with full screen, Play, undo and redo, a time ruler with a film strip, an overlay lane and a caption lane, and a tool strip Trim / Captions / Cover / Frame / Overlay. A tool opens in place of the track; its tabs replace the strip, with a double chevron to go back.
- **Trim:** handles on the film strip with a time tag and a "Start here" pill; the "Trimmed." notice has no Undo button (undo is the arrow by Play).
- **Captions:** no Customize sheet and no switch; the tabs Lines / Style / Text / Layout / Color and Delete. Styles Spotlight, Banner, Calm; fonts Studio, Soft, Poster; ten highlight colours. The lines sit as blocks on their own lane. A line is edited in a panel (Words, Start, End, Play this line, Delete line). Differences show as a card under the line with a count at the top ("You said something different in 4 places", Next).
- **Cover:** tabs Layout / Text / Color / Save. A title field with five styles (Band, Outline, Soft, Serif, Block) and a size slider; the title is set in capitals; Layout has 9:16 Tall and 16:9 Wide with a crop zoom.
- **Frame:** tabs Shape / Rotate / Reset. Shape has 9:16 Reels, 1:1 Feed, 16:9 YouTube and Original, with a Zoom slider from Fit to 300 percent. A new shape fits the whole picture first. No Apply step.
- **Overlay (was B-Roll):** the tool is called Overlay. Add and Delete in the bottom bar; a new picture starts as a small window on the take and a pinch makes it fill the frame; its block sits on its own lane with two handles for its length.
- **Export:** one sheet with Quality, a Captions switch, a Cover image switch, Save to Photos, Share and Share captions file; then a progress panel and the notice "Saved to Photos. The take stays in Sayfie too."
- **Day 1 vs today:** the Day 1 video is its own row above the takes; the comparison page has a Layout choice (One after the other, Split screen), the two parts as film strips with trim handles, a line at the top with the five title styles, and Export.
- **Storage:** reached from Settings. Totals and free space, a breakdown by kind, an iCloud note, "Takes, largest first" with where each take is kept, then Select with a count and a Delete bar.
