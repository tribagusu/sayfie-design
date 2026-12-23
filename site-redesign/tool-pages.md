The final words for the 12 tool pages of sayfie.app (tag, URL, two-line headline, line, fact line, up to four facts with their sources, every clip's accessible name and every still's alt, meta title and description), checked against the app as it is on `ai-voice-round-1`, with the claims I could not prove and the spec-versus-code differences at the end.

# Site redesign: tool pages (2026-12-17)

Written by the ux-designer for Gilfoyle. Related: [[ux]] (8.1 the template, 8.2 the clips and stills, 7 the playback rules), [[design]] (4 the decisions, 7 the words that change), [[spec]].

Sources read: `ux.md`, `design.md`, `mockup/tool-thumb-scroll.html` and `exports/r4-tool-thumb-scroll-390.png`; `sayfie-marketing` `src/data/tools.ts` and `src/pages/tools/*.astro` (`main`, `07770f9`, as material only); `docs/SAYFIE.md` 8.3 to 8.14 and 9; `sayfie-app` on the checked-out branch `ai-voice-round-1` (`94a770db`), read only: `SayfieCore/Sources/SayfieCore/*Copy*.swift` and the rule files named in the Source column, `Sayfie/Listen/`, `Sayfie/Features/`. Where the spec and the code differ, the page follows the code, and the difference is listed in "Checks".

## How to read this

- **h1** is two lines with a line break between them; the second line sits on the saffron ribbon. The numbers are characters, spaces and punctuation included. Line 2 is 15 characters or fewer, so it never wraps at 390 px. Line 1 is 16 or fewer, the length of "Lost your place?", which fits at 390 in `r4-tool-thumb-scroll-390.png`.
- **Line** is the sentence under the h1, with its word count.
- **Fact line** is the short line with the tick under it (`ux.md` 8.1).
- **The details** are the facts list: a label of 1 to 3 words, then one sentence. In the mockup's list the label is shown as the first words in bold; the builder may also show the sentence alone and keep the label for the icon's meaning. The **Source** column is for us and never goes on the site.
- **Clips and stills** follow `ux.md` 8.2. A clip's `aria-label` tells what happens in it, in one or two short sentences, because the clips have no sound and no other text alternative. A still's `alt` says what the picture shows. The **h3** is the two-to-four-word title above an "In the app" picture (`ux.md` 8.1).
- **Meta title** is 60 characters or fewer; **meta description** 155 or fewer. Both counted.
- Every page ends with the same closing band ("Try <Tool> on your iPhone.", the price line, the promise, the status) and the Previous and Next cards, whose lines are the menu lines of `ux.md` 4.3, in the order of this file (Listen first, Storage last).

Word rules kept on every page: plain English for a B1 reader, British spelling ("practise" as the verb, "colour"), no em or en dash, no emoji, no "coach", no price figure, no "4K", no "B-Roll", no "not a subscription", no 7-day trial. The example speaker is Tim.

---

## 1. Listen

- **Tag:** Listen
- **URL:** `/tools/listen/`
- **h1:** Hear it first. (14) / Then say it. (12)
- **Line (15 words):** Listen reads your script out loud, and each word lights up as it is read.
- **Fact line:** Free on every plan. The AI voice comes with Pro.

**The details**

| Label | Sentence | Source |
|---|---|---|
| The iPhone voice | Free, works offline, and sends nothing off your phone. | LIS-1, LIS-8; `ListenVoice.swift`, `SpeechVoiceEngine.swift` |
| Your speed | Slow it down to 0.75x or 0.9x, or play it at 1x. | LIS-3; `ListenVoice.swift` (`ListenSpeed`) |
| The AI voice | Pro adds a natural voice, about 30 minutes a month. | LIS-10, LIS-11; `AIVoiceSheetCopy.swift` ("Pro includes 300 credits a month.") |
| Only when you ask | For the AI voice, your script's text goes to our server. | LIS-8, LIS-16; `AIVoiceCopy.swift` (`consentBody`, "Your script is sent to our server.") |

**Clips and stills**

| Where | Kind | h3 | aria-label / alt |
|---|---|---|---|
| Hero | Clip H1 (reused from Home) | - | aria-label: "Listen reads Tim's script out loud. The sentence being read turns white, and a saffron mark moves along it word by word." |
| In the app | Clip | Start anywhere | aria-label: "A tap on the sentence 'Here is one small tip for you.' moves the highlight there, and Listen reads on from that sentence." |
| In the app | Clip | The AI voice, with Pro | aria-label: "The voice sheet opens on AI voices, each with its accent. A voice is chosen, and the voice button at the top of Listen shows its name." |
| In the app | Still | Make AI voice | alt: "The Make the AI voice sheet: the credits this script uses, the credits left after it, the line 'Your script is sent to our server.', and the Make AI voice button." |

- **Meta title (55):** Listen: hear your English script read out loud | Sayfie
- **Meta description (115):** Listen reads your script out loud and lights up each word. Free with the iPhone voice. Pro adds a natural AI voice.

---

## 2. Split take

- **Tag:** Split take
- **URL:** `/tools/split-take/`
- **h1:** One sentence. (13) / Then the next. (14)
- **Line (15 words):** Record your script one sentence at a time, and Sayfie joins them into one video.
- **Fact line:** Free on every plan.

**The details**

| Label | Sentence | Source |
|---|---|---|
| Listen first | Hear each sentence before you record it. | SS-2; `SplitTakeCopy.swift` ("Tap **Listen** to hear the sentence.") |
| Redo one | Record any sentence again, and the others stay as they are. | SS-4; `SplitTakeCopy.swift` ("You can record any sentence again.", "Redo N") |
| Clean cuts | Sayfie cuts the quiet gaps between your sentences. | SS-6, SS-16; `SplitTakeCopy.swift` ("Joining N sentences and cutting the quiet gaps between them."), `TightCuts.swift` |
| Finish later | Your sentences stay saved, so you can carry on another day. | SS-9; `SplitSessionCopy.swift` ("Your sentences stay saved.", "Carry on later") |

**Clips and stills**

| Where | Kind | h3 | aria-label / alt |
|---|---|---|---|
| Hero | Clip S2 (reused from Home) | - | aria-label: "Split take shows sentence 4 of 8, with three sentences done. Record starts, Stop saves the sentence, and sentence 5 comes up." |
| In the app | Clip | Redo one sentence | aria-label: "A swipe goes back to sentence 2. It is recorded again, and the other saved sentences stay as they were." |
| In the app | Clip | Finish | aria-label: "Finish is tapped. 'Putting your video together' shows, then the joined video plays." |

- **Meta title (50):** Split take: record one sentence at a time | Sayfie
- **Meta description (127):** Split take records your script one sentence at a time. Hear each one, redo any one, and Sayfie joins them into one video. Free.

---

## 3. Full take

- **Tag:** Full take
- **URL:** `/tools/full-take/`
- **h1:** Say it all (10) / in one take. (12)
- **Line (13 words):** Record your whole script in one go, with the words near the camera.
- **Fact line:** Free takes are up to 9 minutes. Pro records longer.

**The details**

| Label | Sentence | Source |
|---|---|---|
| Pause on silence | Stop talking, and the words wait for you. | VF-10; `CameraSettingsCopy.swift` ("The text waits when you stop talking."), `Settings.swift` (on by default in Full take) |
| Your speed | Set how fast the words move. | TEL-7; `RecordingScript.swift`, `TeleprompterText.swift` (the pace in words a minute) |
| Easy to read | Make the text bigger and the camera darker behind it. | TEL-3, TEL-4; `TextSize.swift` (`Darkness`), `SplitTakeCopy.swift` ("Shows Size, Speed, Darkness and More.") |
| Turn it sideways | Record with your phone upright or on its side. | TEL-12; `RecordingThumbKnob.swift` (the landscape layout) |

**Clips and stills**

| Where | Kind | h3 | aria-label / alt |
|---|---|---|---|
| Hero | Clip H2 (reused from Home) | - | aria-label: "Full take records Tim's script over a dark camera picture. The words move up line by line, and the red timer counts from 0:06 to 0:11." |
| In the app | Clip | Countdown | aria-label: "Record is tapped. The screen counts 3, 2, 1, then the red timer starts and the words begin to move." |
| In the app | Link card to Thumb scroll (its hero poster) | - | The card's text names the tool, so the poster's alt is empty (`alt=""`). |
| In the app | Still | Pause on silence | alt: "The camera settings with Pause on silence switched on, and its note: The text waits when you stop talking. In a noisy place, turn this off." |

- **Meta title (57):** Full take: a teleprompter for your iPhone videos | Sayfie
- **Meta description (134):** Full take records your whole script in one go. The words sit near the camera, move at your speed and wait when you stop talking. Free.

---

## 4. Thumb scroll

Words as in `mockup/tool-thumb-scroll.html`, unchanged: each one checked and true. Only the clip's storyboard needed a fix (Checks, item 1).

- **Tag:** Thumb scroll
- **URL:** `/tools/thumb-scroll/`
- **h1:** Lost your place? (16) / Use your thumb. (15)
- **Line (13 words, two short sentences, kept from the mockup):** Move the script back or ahead while you record. One hand is enough.
- **Fact line:** Free on every plan.

**The details**

| Label | Sentence | Source |
|---|---|---|
| (knob icon) | A small knob sits in the middle, above the controls. | TEL-14; `ThumbKnob.swift`, `RecordingThumbKnob.swift` |
| (gauge icon) | Let go, and the script goes on from the new line. | TEL-14, VF-12; `ScrollSpeed.swift` (`resumeDelay`), `TeleprompterTextView+Scrub.swift` |
| (sound icon) | While you hold it, the text stays still, even when you talk. | VF-12 |
| (hand icon) | Right hand or left hand. The knob works for both. | TEL-14 (centred on the screen); inferred, see Checks item 2 |

The mockup shows these four without labels; if the template needs labels: **In the middle**, **Let go**, **Hold to stop**, **Either hand**.

**Clips and stills**

| Where | Kind | h3 | aria-label / alt |
|---|---|---|---|
| Hero | Clip | - | aria-label: "While Tim records, the knob under the script is held and turns white. A slide down moves the script back two lines, then the knob is let go and the script moves on." |

- **Meta title (54):** Thumb scroll: move your script with one thumb | Sayfie
- **Meta description (140):** Thumb scroll moves the script back or ahead with your thumb while you record. Hold the knob, and the text waits for you. Free on every plan.

---

## 5. Dual camera

- **Tag:** Dual camera
- **URL:** `/tools/dual-camera/`
- **h1:** Show your face (14) / and the view. (13)
- **Line (14 words):** Record with the front and back cameras at once, then choose the layout later.
- **Fact line:** Free on every plan.

**The details**

| Label | Sentence | Source |
|---|---|---|
| Window or split | One camera in a small window, or each in half the video. | REC-11; `LayoutCopy.swift` ("Window", "Split", "Each camera fills half of the video.") |
| Change it later | Pick the layout after you record, on the take's Edit page. | REC-11; `EditTool.swift` (Layout, shown on a take with two cameras) |
| Any corner | Move the window to any corner, small, medium or large. | REC-11; `LayoutCopy.swift` ("Small", "Medium", "Large", the four corners) |
| Script on screen | The teleprompter keeps working while both cameras record. | REC-11; see Checks item 9 |

**Clips and stills**

| Where | Kind | h3 | aria-label / alt |
|---|---|---|---|
| Hero | Clip | - | aria-label: "On the Edit page, the Layout bar puts Tim's face in a small window in one corner, then in another corner, then changes to a split. The preview changes each time." |
| In the app | Still | Recording with two cameras | alt: "Recording with two cameras: a busy street from the back camera fills the screen, Tim's face sits in a small window in a corner, and the script is on top." |

- **Meta title (51):** Dual camera: record front and back at once | Sayfie
- **Meta description (140):** Dual camera records your face and the scene in front of you at the same time. Pick a window or a split after you record. Free on every plan.

---

## 6. Trim

- **Tag:** Trim
- **URL:** `/tools/trim/`
- **h1:** Trim it. (8) / Share it. (9)
- **Line (15 words):** Cut the start and the end of your take, then save it or share it.
- **Fact line:** Free saves in 720p. Pro saves in 1080p.

**The details**

| Label | Sentence | Source |
|---|---|---|
| Drag the ends | Tap the clip, then drag its ends to cut. | REV-7, REV-16; `TrimCopy.swift` ("Drag the ends of the clip to trim.") |
| Undo | Tap Undo to bring back what you cut. | REV-16; `TrimCopy.swift` ("Trimmed.", "Undo"), `EditHistory.swift` |
| Your take stays whole | Trimming never changes the video you recorded. | REV-7; `TrimCopy.swift` ("Your original take stays whole.") |
| No watermark | Your videos never carry a watermark, on any plan. | SHR-3, 9.5; `GetProCopy.swift` (`freeStaysFree`) |

**Clips and stills**

| Where | Kind | h3 | aria-label / alt |
|---|---|---|---|
| Hero | Clip | - | aria-label: "On the Edit page, the start of the clip is dragged in and a time tag shows 0:02.3. When it is let go, a notice says Trimmed, with an Undo button." |
| In the app | Clip S4 (the Export clip) | Share it | aria-label: "The Export sheet shows Save to Photos and Share. Save to Photos is tapped, and then the page says: Saved to Photos. The take stays in Sayfie too." |

- **Meta title (50):** Trim: cut the start and end of your video | Sayfie
- **Meta description (128):** Trim cuts the start and the end of your take on your iPhone. Your recording stays whole. Save it or share it, with no watermark.

---

## 7. Captions

- **Tag:** Captions
- **URL:** `/tools/captions/`
- **h1:** Captions from (13) / your script. (12)
- **Line (13 words):** The words come from your script, and the timing comes from your voice.
- **Fact line:** Free on every plan.

**The details**

| Label | Sentence | Source |
|---|---|---|
| Spelled right | Names and words are spelled the way you wrote them. | AS-1; `Captions.swift`, `CaptionWords.swift` |
| Made on your iPhone | Your voice never leaves your phone to make them. | AS-1, AS-9, 10; `CaptionsCopy.swift` ("Generating captions…"), on-device recognition (`Speech/`) |
| Said something else? | Keep what you said, or what the script says. | AS-2; `LinesCopy.swift` ("Use what I said", "Use the script") |
| In the video, or a file | Add them to your video, or share a captions file for YouTube. | AS-7; `ExportSheet.swift` ("Share captions file", "For YouTube and other sites."), `CaptionsFileWriter.swift` (.srt) |

**Clips and stills**

| Where | Kind | h3 | aria-label / alt |
|---|---|---|---|
| Hero | Clip S3 (reused from Home) | - | aria-label: "Tim's take plays on the Edit page. The caption changes line by line, 'I feel a little nervous,' then 'and that is okay.', while the playhead moves along the caption blocks." |
| In the app | Clip | Style them | aria-label: "In the Captions panel the style is changed, and the caption on the video changes with it each time." |
| In the app | Still | Said something else? | alt: "A caption line marked 'You said something different here', with two buttons: Use what I said, and Hear it." |

- **Meta title (55):** Captions: auto captions in your script's words | Sayfie
- **Meta description (146):** Sayfie makes captions on your iPhone from your script's words, timed to your voice. Pick a style, edit any line, and add them to your video. Free.

---

## 8. Cover

- **Tag:** Cover
- **URL:** `/tools/cover/`
- **h1:** Pick a moment. (14) / Add your title. (15)
- **Line (14 words):** Turn a moment from your video into a cover picture with your own text.
- **Fact line:** Free on every plan.

**The details**

| Label | Sentence | Source |
|---|---|---|
| Two shapes | 9:16 for tall videos, or 16:9 for YouTube. | REV-8; `TakeCover.swift` ("9:16 Tall", "16:9 Wide") |
| Five text styles | Band, Outline, Soft, Serif and Block, in any colour. | REV-8; `TakeCover.swift` (`CoverTextStyle`), `CoverColorRow.swift` (six colours and the colour picker) |
| Crop it | Drag and pinch the picture to choose what shows. | REV-8; `TakeCover.swift` ("Drag and pinch the picture to crop it.") |
| A picture in Photos | Save the cover to Photos, ready to upload with your video. | REV-8; `ExportSheet.swift` ("Also saved to Photos as a picture."), `CoverPhotosSave.swift` |

**Clips and stills**

| Where | Kind | h3 | aria-label / alt |
|---|---|---|---|
| Hero | Clip | - | aria-label: "On the Edit page, the track is scrolled to a moment of Tim's video. The title 'My first video' appears on the picture, and its style changes from Band to Block to Outline." |
| In the app | Five stills in a row | Text styles | alt, one each: "The words My first video in the Band style." / "...in the Outline style." / "...in the Soft style." / "...in the Serif style." / "...in the Block style." (each written in full). Each still also has its style name as visible text under it. |

- **Meta title (51):** Cover: make a cover picture for your video | Sayfie
- **Meta description (130):** Cover turns a moment of your video into a picture with your own text, in 9:16 or 16:9, and saves it to Photos. Free on every plan.

---

## 9. Frame

- **Tag:** Frame
- **URL:** `/tools/frame/`
- **h1:** One video, (10) / every shape. (12)
- **Line (14 words):** Pick the shape your feed wants, then drag and pinch your video into place.
- **Fact line:** Free on every plan.

**The details**

| Label | Sentence | Source |
|---|---|---|
| Four shapes | 9:16 for Reels, 1:1 for the feed, 16:9 for YouTube, or the original. | REV-17; `TakeFrame.swift` ("Reels", "Feed", "YouTube", "As recorded") |
| Zoom and turn | Zoom in up to 300%, and turn a video that is tilted. | REV-17; `TakeFrame.swift` (`maxZoom` "300%", Rotate, "90°") |
| Black edges | Black fills the space your video does not cover. | REV-17 |
| Your take stays whole | Change the shape any time, and your recording stays the same. | REV-17; `TakeFrame.swift` ("Reset frame") |

**Clips and stills**

| Where | Kind | h3 | aria-label / alt |
|---|---|---|---|
| Hero | Clip | - | aria-label: "On the Edit page, the Frame panel switches from 9:16 to 1:1 to 16:9, and Tim's video changes shape each time. Then a pinch zooms the video in." |

- **Meta title (48):** Frame: 9:16, 1:1 or 16:9 for every feed | Sayfie
- **Meta description (142):** Frame gives your video the shape each app wants: 9:16 for Reels, 1:1 for the feed, 16:9 for YouTube. Drag, pinch and turn it into place. Free.

---

## 10. Overlay

- **Tag:** Overlay
- **URL:** `/tools/overlay/` (the old address `/tools/b-roll/` redirects here for good, `ux.md` 4.3; the old name never appears on the page)
- **h1:** Show what you (13) / talk about. (11)
- **Line (14 words):** Put photos and videos from your phone over your take while you keep talking.
- **Fact line:** Free on every plan.

**The details**

| Label | Sentence | Source |
|---|---|---|
| From your Photos | Add several photos and videos to one take, one after another. | REV-15; `BRollCopy.swift` ("Overlay N", "Photo", "Video", "Overlays can't overlap.") |
| Your timing | Drag its block to choose when it starts and how long it stays. | REV-15; `TrackUIView+BRollDrag.swift`, `BRollCopy.swift` ("Shorter", "Longer") |
| Full or placed | Fill the whole frame, or only the space Frame leaves empty. | REV-15; `BRollCopy+OnScreen.swift` ("Fill the frame", "Place in part of the frame") |
| Your voice plays on | Your voice keeps playing under every overlay. | REV-15; `BRollCopy.swift` ("Your voice keeps playing."), `BRollPlayers.swift` (overlay video muted) |

**Clips and stills**

| Where | Kind | h3 | aria-label / alt |
|---|---|---|---|
| Hero | Clip | - | aria-label: "Tim's take plays. When the playhead reaches the overlay block, a photo of a busy street covers the video for a few seconds, then Tim comes back." |
| In the app | Clip | Place it | aria-label: "On the track, the end of an overlay block is dragged to the right, so the photo stays on screen longer." |

- **Meta title (50):** Overlay: photos and videos over your take | Sayfie
- **Meta description (145):** Overlay puts photos and videos from your iPhone over your take while your voice keeps playing. Choose when each one shows and for how long. Free.

---

## 11. Day 1 vs today

- **Tag:** Day 1 vs today
- **URL:** `/tools/day-1-vs-today/`
- **h1:** See how far (11) / you have come. (14)
- **Line (14 words):** Keep the start of your first video, then watch it next to today's take.
- **Fact line:** Free on every plan.

**The details**

| Label | Sentence | Source |
|---|---|---|
| Your Day 1 | Sayfie keeps the first 30 seconds of a take you choose. | REV-9; `DayOne.swift` (`partLength` 30), `DayOneCopy.swift` ("Keep a Day 1 video?") |
| Day 30 | After 30 days, Sayfie invites you to record the script again. | REV-9; `DayOne.swift` (`dayCardFrom` 30), `DayOneCopy.swift` ("Today is Day N", "Record this script again to compare it with Day 1.") |
| Two ways to watch | One after the other, or both at once in split screen. | REV-9; `ComparisonSplit.swift` (`oneAfterTheOther`, `split`) |
| No scores | Sayfie shows you both videos and never judges them. | REV-9; see Checks item 10 |

**Clips and stills**

| Where | Kind | h3 | aria-label / alt |
|---|---|---|---|
| Hero | Still | - | alt: "Day 1 vs today in split screen: Tim's Day 1 video on the top half, his Day 30 video on the bottom half, each with its label." |
| In the app | Still | Keep your Day 1 | alt: "A card on the script's Takes page asks 'Keep a Day 1 video?', with the buttons Keep my Day 1 video and Not now." |

- **Meta title (57):** Day 1 vs today: your first video next to today's | Sayfie
- **Meta description (146):** Keep the first 30 seconds of a video as your Day 1. A month later, record the script again and watch both, one after the other or in split screen.

---

## 12. Storage

- **Tag:** Storage
- **URL:** `/tools/storage/`
- **h1:** Your videos stay (16) / on your phone. (14)
- **Line (14 words):** See how much space your takes use, and delete the ones you don't need.
- **Fact line:** Free on every plan.

**The details**

| Label | Sentence | Source |
|---|---|---|
| Largest first | Your takes are listed by size, with the space each one uses. | STO-1, STO-4; `StoragePageCopy.swift` ("Takes, largest first") |
| Pick and delete | Select several takes and see how much space you get back. | STO-1, STO-9; `StoragePageCopy.swift` ("Choose videos to delete.", "N freed.") |
| In Photos or not | Each take says if it is in Photos or only on this iPhone. | STO-1; `StoragePageCopy.swift` ("Saved to Photos", "Only on this iPhone") |
| Not in iCloud Backup | Takes stay out of iCloud Backup, so save your favourites to Photos. | 10, PRV-5; `StoragePageCopy.swift` ("Sayfie asks your iPhone to leave its scripts and takes out of iCloud Backup... To keep a take, save it to Photos.") |

**Clips and stills**

| Where | Kind | h3 | aria-label / alt |
|---|---|---|---|
| Hero | Still | - | alt: "The Storage page: the space Sayfie uses, split into takes, Day 1 videos and other files, then Tim's takes listed largest first with their sizes." |
| In the app | Still | Pick and delete | alt: "One take selected on the Storage page, with its size and the Delete button." |

- **Meta title (53):** Storage: see and clear the space Sayfie uses | Sayfie
- **Meta description (144):** Your Sayfie takes stay on your iPhone. The Storage page lists them largest first, so you can see what uses space and delete what you don't need.

---

## Gilfoyle's review (2026-12-17)

- Day 1 vs today's fact line is "Free on every plan.": the tool is free, and the save quality belongs on Trim's page.
- Dual camera says nothing about 720p on some iPhones or about Full take only: the page makes no quality claim, so silence is honest.
- The Thumb scroll storyboard in `ux.md` 8.2 is corrected: the thumb slides down to go back.
- Trim's time tag and Dual camera's script on screen are checked on the recording day; each `aria-label` then says what the screen shows.
- Listen gains a line about free previews only when LIS-15 is in the app.

## Checks (for Gilfoyle, never on the site)

### Claims I doubt or could not prove

1. **Thumb scroll's storyboard has the direction backwards.** `ux.md` 8.2 says "slid up, the script moves back two lines". In the code a thumb moving up scrolls the script ahead and a thumb moving down goes back (`ThumbKnob.swift` `touchesMoved`, `thumb = point.y - lastY`; `ThumbScroll.offset` subtracts it; TEL-14: "up reads ahead, down goes back"). The clip must slide **down** to move back; its `aria-label` above says so. Fix the storyboard before the recording session.
2. **"Right hand or left hand. The knob works for both."** (mockup) is an inference: the knob is centred (TEL-14), and nothing in the code is made for one hand. I kept it because it is true of a centred knob, but no one has tested it left-handed.
3. **The knob is not always there:** Split take shows it only while a sentence records (`ThumbKnobRule.swift`), it hides in landscape (`RecordingThumbKnob.swift`, `verticalSizeClass != .compact`), and a switch in the camera settings turns it off. The page says "while you record", which holds.
4. **The sample script's AI audio (LIS-15) is not in the code I read.** Only the voice previews ship (`Sayfie/Resources/AIVoicePreviews`, "Previews play from your phone and use no credits."). So no page says Free users can hear the AI voice read the sample. If it lands, Listen could add "Play any AI voice's preview for free."
5. **Pro's 1080p.** The Export sheet says "Pro saves in <the take's own resolution>" (`ExportSheet.swift`), so a take recorded in 720p saves in 720p on Pro too. "Pro saves in 1080p" is true for the default (`RecordingQuality.standard` is 1080p) and matches the Get Pro line; fine as written, but no page should say "every video in 1080p".
6. **Dual camera's quality.** Some iPhones record two cameras in 720p only (`DualCopy.swift`: "Two cameras record in 720p on this iPhone."), so the Dual page makes no quality claim. Dual is Full take only (no dual code under `Features/SplitTake/`); the page does not say otherwise.
7. **Trim's "0:02.3" tag** in the hero clip comes from the `ux.md` storyboard; I did not find the tag's code. Check it on the day of recording and change the `aria-label` to what the screen shows.
8. **Captions on a phone that cannot recognise speech on the device.** AS-9 promises sentence timing or an estimate marked "check timing"; I did not trace that path in code. The page claims only "timed to your voice", which is the normal case.
9. **Dual camera's "The teleprompter keeps working"** is from REC-11 only; I did not open the dual recording view. Low risk (the camera screen is shared), but check it on the still.
10. **Day 1's "never judges them"** is the spec's promise (REV-9). Nothing in the code scores a take, so it holds, but it is proven by absence.
11. **"About 30 minutes a month"** for the AI voice comes from LIS-11 (300 credits); the app's own Get Pro still says "30 minutes of new audio a month" (`GetProCopy.swift`). Both agree with "about 30 minutes"; the Listen page avoids the word "credits".
12. **Overlay's own sound.** The page says your voice keeps playing; an overlay video is muted in the preview (`BRollPlayers.swift`, `isMuted = true`). I did not check the export's audio mix, so the page does not say "overlay videos are silent".

### Spec versus code

1. **4K.** REC-2, SHR-1 and 9.2 put 4K at 30 fps in release 1; the code records 720p and 1080p only (`RecordingQuality.swift`). The pages leave 4K out.
2. **Following the words.** SAYFIE.md 8.8 (VF-14) says word-level following is a later release, not release 1. The code ships "Listen for your words" beside Pause on silence on iOS 26 and later (`CameraSettingsCopy.swift`, `RecordingSettingsSheet.swift`, record 0141, accepted 2026-12-12). The spec was not updated. The Full take page does not mention it, because it needs iOS 26 and speech recognition and would be a claim with conditions.
3. **"Nothing is deleted automatically" (STO-7).** The Storage page says "Pieces of recordings that never became a take. Sayfie clears them 7 days after finding them." (`StoragePageCopy.swift`). The spec names only Finish as an exception. The Storage page above avoids any "never deletes" claim.
4. **Dual camera's space warning.** REC-11 says the app tells the reader that a dual take uses about twice the space before recording; I found no such string in `SayfieCore` (only the warmth notes in `DualCopy.swift`). Either it lives elsewhere or it was dropped.
5. **Music.** SAYFIE.md 14 puts background music (REV-14) back in release 1 since 2026-12-06; the code shows the Music tool only behind a debug flag "until its round lands" (`EditTool.swift`, `shown(includingUnbuilt:)`). No tool page names it, and the Tools page has 12 tools without it.
6. **AI voice quota words.** LIS-11 counts credits (300, trial 50); `GetProCopy.swift` still counts minutes (30, trial 5); SAYFIE.md 9.6's note says "the AI voice's 5 minutes". Already in `ux.md` 13; still open.
7. **LIS-17's "with the minutes it uses"** for a voice change: the code shows credits ("Make the AI voice with <name>", "Uses N credits", `AIVoiceCopy.swift`). The spec line is stale.
8. **The sample's bundled AI audio (LIS-15)** is in the spec and not in the code on this branch (Checks above, item 4).
