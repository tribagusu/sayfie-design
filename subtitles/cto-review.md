CTO review of the Subtitles page design phase: what the UX plan and the screens get right, my calls on the designers' open questions, what changes in record 0059 because of the design, and what the founder decides.

# Subtitles: CTO review

Written by Gilfoyle on 2026-10-16, in the founder's absence, over [[ux]] (`design/subtitles/ux.md`) and [[spec]] (`design/subtitles/spec.md`, `exports/`). The brief is [[brief]]. Nothing in `repo/` changed in the design phase; the build waits for the founder's approval of this folder, of the audit (record 0059, pull request #59) and of the theme ([[cto-review]] in `design/theme/`), because this page is drawn in the warm skin and uses its components.

## What is right

- **The first-visit trap is found and closed.** In the prototype the page opens with the switch on, but leaving without Save keeps nothing, so a user who watches, likes it and goes back has no subtitles. The plan's rule (Save enabled on a first visit; leaving asks "Add subtitles to Take 4?"; the listen result kept on disk at once, outside the draft) fixes it without breaking AS-3's "off until saved". This alone pays for the design phase.
- **The switch says what it does.** "Subtitles on this take" with "They show on the take and go into Save to Photos and Share." replaces "Show subtitles", which read as a preview toggle. One sentence, the consequence once.
- **The card is shorter on this page, with a reason measured on the XR.** At the take page's 480 pt the default subtitle sits under a half-height sheet. Capped at 38% of the height (340 pt), the whole picture and the subtitle stay in view with Customize or the line editor open. The spec gives both 9:16 and 16:9.
- **Customize is dark, and the contrast numbers make it a rule, not taste.** On paper nine of the ten highlight discs fail 3 : 1; on `camBg` all ten pass. Judging a subtitle colour against paper is judging it against the wrong background. Two conditions go into the spec: `camText3` is never text (4.47 : 1), and the camera tokens (`camText`, `camText2`, `camControl`, `camLine`) join the token file.
- **Every status is a band under the scrub row, in ink, never red, never an alert**, and each estimate says why (no on-device recognizer, permission off, primer dismissed, words not matched). The failed state says "Your take is fine", which answers the first fear. Agreed throughout; the copy tables in `ux.md` section 7 are the strings the build uses.
- **The export first step only when there is a choice** (Quality and Subtitles rows, then Save to Photos). A take without subtitles keeps today's flow the founder already walked. On Free the switch is off and marked PRO, as 9.4 wants.
- **The entry is a two-line row** on the take page between Share and Trim, with the state line ("Off", "On · Banner", "Listening… 40%", "Check timing"), where Music and Thumbnail will sit in slice 10. On Free: a PRO tag and "For viewers with the sound off", the benefit, not the lock (9.2).
- **The lines list**: start time, words, a pencil; tap plays from the line, the pencil edits; a Split take grouped by sentence with "Said differently" on the header; one list for a Full take. The editor's "Starts" and "Ends" with hold-to-step and "Starts where the line before ends." as the limit's explanation.
- **The default position is AS-4's** (the lower edge about a tenth of the frame up, 0.93 on the slider). My brief's 0.72 came from FINDINGS and predates AS-4's change of 2026-10-06; both designers caught it.

## My calls on the open questions

| Question | Call | Why |
|---|---|---|
| First visit (ux 1) | **Save enabled, "Add subtitles to Take 4?" on leaving** | Saving them on automatically overrides AS-3 (off by default) and would put subtitles into a share the user never chose. Confidence: high. |
| Size and position per take or global (ux 2) | **Every look setting with the take; the last saved look is the next take's default** | One mental model: what this take shows is what this take has. A global position would silently move subtitles saved earlier (R5). SET-2's "defaults" are met by "the last used becomes the default". This changes record 0059 point 6. Confidence: medium. |
| Tap a line (ux 3) | **Plays from it; the pencil edits** | Watching is the page's main job. |
| Export first step (ux 4, ui 2) | **Only when there is a choice** | 9.3 asks for the choice before the export, not a step on every save. |
| Default position (ux 5, ui 1) | **Build 0.93, AS-4's** | It is the spec. The slider makes the comparison with 0.72 one tap on the XR, so the founder decides on a real take in the page round, not on a mockup. |
| Thin, Thick, Bold (ux 6) | **Keep AS-4's words** | A spec word; the founder can change it when walking the sheet. Low stakes. |
| The script snapshot (ux 7) | **In scope, round 3** | A take must keep the script text it was recorded with, or a later edit of the script makes the alignment compare the take to words never said. The subtitles file of record 0059 point 5 is written at save for every take with the script text as recorded, and for a Split take the sentence anchors (point 4). No schema change. Confidence: high. |
| The highlight list (ui 3) | **Nine colours, White dropped** | White highlights nothing in Spotlight and Banner; a colour that does nothing is a bug drawn as a choice. AS-4's "ten" becomes nine in SAYFIE.md if the founder agrees; Red stays (3.46 : 1 in Banner is a graphic the user chose, with the word still outlined). Confidence: medium. |
| The sheet hides the scrub row (ui 4) | **Accept** | The card keeps its time pill and plays under the sheet; the scrub row is for finding a line, which the list does. |
| Camera tokens in the token file (ui 5) | **Yes, in the theme's foundation round** | Existing values from the prototype's `Theme.swift`; zero risk, and the camera reskin round reuses them. One line added to the theme's record draft. |

## What changes in record 0059 because of the design

Amended on the audit branch the same day (pull request #59):

1. **Point 5**: the subtitles file is written at save for every take, holding the script text as recorded; the listen fills it later. Point 4's sentence anchors live in it for a Split take.
2. **Point 6**: every look setting is kept with the take; the last saved look is the next take's default. Size and position are no longer one setting for every video.
3. **Point 2**: the first-visit rule and "the listen result kept at once, outside the draft"; one listen at a time; a listen pauses while a camera is open.
4. **Point 12**: the speech usage string is `ux.md` 7.3's ("Sayfie listens to your takes on this iPhone to time your subtitles. Nothing you say leaves your phone."); the probe's temporary string the ux-designer saw in the project was reverted the same hour and never shipped.

## Engineering notes the build must carry

- **Intercepting back while unsaved (R3)**: the system back is replaced by our own only while there is something unsaved, and the pop gesture is disabled then. The prototype's `swipeBack` is the reference, and it was **verified on the iOS 27 simulator the same day** (a probe drove the prototype: no change, the swipe pops; a change, the swipe and the Back button ask, Discard leaves). If the Edit page question ([[exploration]] in `design/edit-page/`) is answered as recommended, nothing on the page is unsaved and R3 goes away.
- **Full screen is `AVPlayerViewController`** (R8): the overlay sits in its content overlay at the picture's rect, under the system's controls. **Verified the same day on the iOS 27 simulator and the XR (iOS 18.1)**: the overlay draws under the controls and `videoBounds` gives the picture's rect within half a second (record 0059, "Verified on device"). No spike is needed in the page round.
- **The "couldn't match" threshold** (R7): a pure rule in `SayfieCore` with a test, so an Indonesian script recognized as English falls back to the estimate instead of dozens of difference cards.
- **One listen at a time, paused while a camera is open**: a small queue beside `BackgroundWork.protect`, tested in the package.
- **pen.dev cannot stroke text**, so the mockups fake the outline with offset copies; the renderer draws a real stroke (about 13% of the size at Bold).
- The seven build steps in `ux.md` section 11 map onto the audit's rounds 4 to 6 (steps 1 to 4 are round 4, 5 and 6 round 5, 7 joins round 6). Each step is checked with simulator screenshots from a seeded subtitles file (`-seedSubtitles`), the XR for anything that listens.

## For the founder to decide

The founder's Edit page idea of the same afternoon (one page in the CapCut shape, a pane per tool, see [[exploration]] in `design/edit-page/`) may turn this page into a pane plus a Lines sheet; the content below survives either way, the Save, the first-visit rule and the entry row do not. Answer the Edit page questions first.

1. **Approve the page as drawn** (`exports/`, with my calls above), or name the screen to redraw. The build does not start before this, before the theme's approval, and before record 0059's Step 1.
2. **The highlight list**: nine (my call) or AS-4's ten with White.
3. **Every look setting with the take** (my call) or size and position shared by every take, the prototype's split.
4. **The export first step** for takes with subtitles: the two rows and one more tap, or a switch inside today's sheets.

## Risks, in order

1. **The back interception on iOS 18 and 27** (R3): a custom back that asks is the one place the page departs from system navigation; if it misbehaves on either phone, the fallback is to save the draft on leaving and offer Undo on return.
2. **Dense difference cards on a take that drifts from its script**: the threshold's value is a guess until the device checks; the founder's own takes are the test.
3. **One dark sheet in a paper app** (R12): the board shows it beside the page so the founder judges it once.
4. **The theme not yet approved**: if the founder flips the lip or the play disc, every screen here changes with the tokens, not by redrawing.
