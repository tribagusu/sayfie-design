Gilfoyle's review of theme round 5's design (Listen, the voice picker and guide, the sentence editor, Projects without the gear): what I accept, my calls where the designers differ, the bugs the review found that the build fixes, and the flow decisions that go to the founder.

# CTO review: Listen dark

Reviewed 2026-10-17, the day the design was drawn. Inputs: [[brief]], [[ux]] (ux-designer), `listen-dark.pen`, `exports/`, [[spec]] (ui-designer). Nothing in `repo/` changed, and the other `.pen` files hash the same before and after. I checked the claims that decide the build against the code on `main` (`b4ce3b9`); each is marked below.

## Verdict

**Approve as drawn, with the notice in the list (04).** The screens follow the Edit scale, every pair is measured and passes AA where it carries words, AX5 is drawn for the three pages that need it, and the copy is unchanged except one new line (F14). The two designers agree on everything that shapes the build; they differ on six small points, settled below.

## What both agree on, and I accept

- **Reading text:** Jakarta Regular 22 (the `reading` style returns, relative to `title2`), a 35.7 pt line, 16 pt between sentences. A subtitle's measure (about 36 characters a line) at arm's length beats the Script page's 17.
- **Two levels, not three:** the sentence being read in `camText` (21.00), every other sentence in `camText2` (12.68). This changes one behaviour: today the sentences already read are dimmed and the ones ahead are white; now only the current one is white. I accept it, because white marks "you are here" even at rest, and `camText3` for a third level fails AA at 22 pt (4.43).
- **The spoken word:** a full `accent` face with the word in `accentInk` (11.33 against the page, 8.54 on the face), radius 4, drawn by a `TextRenderer` so the line never reflows. Today's 30% band is 1.81. The renderer is the one technical risk of the round (below).
- **The dock:** opaque `camBg` with a `camLine` edge; a 56 pt saffron play disc between two 44 pt `DiscButtonStyle` discs; Replay sentence a small secondary button (its hit height is 44, checked in `EditButtonStyle.Size.hitHeight`); the new dark segmented speed control. The transport never moves: anything that comes and goes enters above it.
- **The speed control is custom.** On iOS 18 the system segmented picker ignores the font and the selected colour, and `UISegmentedControl.appearance()` would restyle the camera's 720p / 1080p picker. Drawn once, it may serve elsewhere.
- **Finished:** "Now say it in your own voice." over a full-width saffron Record at the top of the dock, and the play disc steps down to `camControl`, so the screen keeps one saffron primary.
- **The sheets:** the voice picker fitted with Done, the guide large with pinned Got it and Keep the basic voice, the sentence editor fitted on the keyboard with Cancel, "Edit sentence" over "Sentence 4 of 12", and Save. The camera stays visible above the editor, so the old words in the box can be compared.
- **Projects:** "+" alone in the bar; `SettingsView` stays in the code for slice 12.
- **Saffron play disc:** record 0058 contradicts itself on Listen's disc (saffron, then "stays white" in the same paragraph); 0063 and the build today use saffron (`root-xr-6-listen.png`). Saffron stands, and the round's record says so in one line.

## Where they differ, my calls

| Point | Call | Why |
|---|---|---|
| **The voice notice** | **The list's first row (04)** | It explains once why the voice sounds robotic; it is not a control. In the dock it costs 66 pt of reading for the whole session and wraps to two lines on the XR. The way back after it scrolls away is the Voice button, one tap. Medium confidence; the walk judges it |
| Guide step names | Bold 14, as drawn | Matches the copy's own `**` marks and reads apart from Medium at arm's length |
| Ready checks | `mint` on the grey face (3.02), `camText` under Increase Contrast | Passes 1.4.11 for a glyph, and the word "Downloaded" carries the state |
| Natural badge words | #1A1A1A on `mint` (5.32) | The higher ratio from an existing value |
| Record's width | 374 | Aligned with the reading text's 20 pt edges |
| Editor's bar | 44 tall | The title and the pager fit; a taller bar only pushes the sheet over the camera |

## Bugs the review found (the build fixes them, no decision needed)

The founder's rule: a bug is fixed when seen, and the fix starts with an end-to-end repro on the XR. These three are confirmed in the code; each gets its repro before its fix.

1. **F1, a voice or speed chosen while paused is lost.** `SpeechVoiceEngine.play(from:)` queues every remaining sentence with the voice and rate of that moment, and `resume()` continues that queue. So Voice, pick Male, Done, Play reads the rest in the old voice, and a speed change while paused is lost too. `setVoice`'s own comment ("The next utterance reads with it") is wrong even while playing. Fix: a change while paused re-queues from the current sentence on Play, as `setSpeed` already does while playing.
2. **F7, the guide's bold names render regular today.** Markdown bold does not reach the Jakarta root font (`root-sim-2-voice-guide.png`). The new attributed runs fix it.
3. **New, Record on Listen skips the permission primer.** `ListenView` appends `.record(scriptId)` directly; only `TakesView.open(_:)` checks `permissions.canRecord`, and the record screen has no denied state of its own. A first-run user who listens to the sample script and then taps Record reaches the camera without the primer. The fix routes Listen's Record through the same door as Takes (see F6 below for which door).

## Flow decisions for the founder

Not drawn into this round. My recommendation on each:

1. **F6, Listen's Record opens the Record choice sheet** (Full take or Split take) and then the primer, exactly as the Takes page's Record does. **Recommend yes**: one Record, one door, and it fixes the primer bug above at the same time. Record's hint changes with it.
2. **F2, keep the screen awake while Listen speaks.** Nothing in the app sets `isIdleTimerDisabled`, so Auto-Lock ends a long listen and the scene change pauses it with no note. **Recommend yes**, only while speaking, released on pause and on leaving. **The same gap may hit the cameras**: nothing keeps the screen awake during a take either. Whether a running capture session holds the screen on is not something I know for certain (medium confidence that it does not), so it needs a repro on the XR before anything else (the founder's to-do). If a take does get cut by Auto-Lock, that is a recording bug and gets its own round ahead of this one.
3. **F10, Control Center or the notification shade pauses Listen.** The scene goes `.inactive`, and Listen pauses on anything but `.active`. **Recommend pausing on `.background` only**, so pulling Control Center down to change the volume no longer stops the voice. LIS-8's intent (leave the app, it pauses) holds.
4. **F9, at AX sizes a sentence taller than the reading area runs under the dock.** The skin part (anchor the current sentence at the top at AX sizes) is in this round. Following the word inside one sentence is not. **Recommend parking it** as a hole for a later round: it needs AX sizes and very long sentences together.
5. **F11, Previous on the first sentence and Next on the last replay that sentence.** **Recommend leaving it**: harmless, and a disabled control at the ends is a new state for little gain.

## Risks

- **The `TextRenderer` face** (iOS 18 API, the app's minimum is 18.0): only the current sentence's `Text` changes per word, but it is new to the app. The build starts with a throwaway XR probe on a 5,000-word script (scroll, play, the word face moving several times a second) before the concept commits to it. If it stutters, the fallback is the plain `backgroundColor` run at full saffron with `accentInk` words (no radius, no bleed), which already passes AA.
- **Two tints on the camera:** the sentence editor turns saffron while the camera's gear sheets and the Split take box's spoken word keep `camTint` blue. This follows from the founder's call to leave the gear sheets out, so I accept it for now and it goes to the camera round.
- **Tests that move:** the speed control changes five lines of `ListenFlowTests` (segmented control to buttons with Selected); hiding the gear touches `ProjectsFlowTests` and `DeviceChecks+Projects`.

## How the build splits (after approval, each concept through Step 1)

1. Projects without the gear.
2. The reading text and the spoken-word face (the XR probe first).
3. The dock: the discs, Replay, the speed control, the paused note and the finished block.
4. The voice notice as a general `NoticeBand`.
5. The voice picker and the voice guide dark (`SheetBar` grows a trailing action and a subtitle).
6. The sentence editor dark.
7. The bugs: F1, and F6 with the primer, and F10. (F2 was built in the round `kept-on-lock`, record 0064, 2026-10-18: Listen holds the screen awake while it speaks.)

One record for the round (0065, "Listen dark"; 0064 went to the lost take of 2026-10-17), tests first, stacked branches as in round 4.
