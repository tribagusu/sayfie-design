Speech catch-up UX spec (record 0141, concept c), revision 2 of 2026-12-11: the catch-up gets its own switch, "Listen for your words", on by default, beside Pause on silence (Full take, iOS 26+), drawn dimmed-but-on with an action row while Speech is not allowed; the door primer now follows that switch; the Privacy "Your voice" fact is rewritten again. Revision 1 (the primer at the Record door, the purpose string) was approved on 2026-12-11 and stands where not marked.

**Status: revision 2, for Gilfoyle's review, then the founder's approval.** Design only; nothing in `repo/` was touched.

Related: [[product]], [[brand]], record 0141 (decisions 2, 6, 7), `eng/decisions.md` ("Speech catch-up gets its own switch", 2026-12-11), record 0059 (the Speech primer), record 0063 (the camera primer at the Record door), record 0118 (the recording tips), record 0112 (the Privacy page), `design/storage-privacy/ux.md`.

---

## 0. What changed in revision 2, and why

The founder decided on 2026-12-11 (after the b2 walk) that the catch-up gets a switch of its own. Everything that tied the listening to Pause on silence had to move. Marked **[R2]** below.

| Where | Revision 1 | Revision 2 | Why |
|---|---|---|---|
| Camera settings | Pause on silence alone, one footer with three states, plus a "Speech recognition: Off" row or an "Allow" row | A second switch **Listen for your words** in its own section, its own footer, a dimmed-but-on state with an action row | Decision 2: its own switch, on by default |
| "Speech recognition: Off" row (state B) | A status row | **Removed**, replaced by the action row "Turn on speech recognition" | The disabled switch already says "not working"; the row now says what to do |
| Pause on silence footer | Three states, mentioning speech | Two states, never mentions speech | Each switch explains itself; no footer says the same thing twice |
| Door primer condition 2 | Pause on silence on | **Listen for your words on** | Decision 6 |
| Door primer words | as approved | **unchanged** (checked: none names Pause on silence) | still true |
| Switched-off fallback body | "the text follows only how loud you are" | "the text can't catch up with you" | false with Pause on silence off |
| Purpose string | as approved | **unchanged** (checked) | names uses, not switches |
| Privacy "Your voice", iOS 26+ | Pause on silence listens for words | Pause on silence listens only to loudness; speech recognition listens for words; how to stop it | the words now belong to their own switch |
| AX5 | one note | a frame, and the sheet opens at the large detent at accessibility sizes | two sections no longer fit the medium detent |
| Wireframes | greyscale | the app's dark look (camBg, saffron, dark grouped Form) | the disabled state and the contrast can only be judged in the real colours |

---

## 1. Files

| What | Where |
|---|---|
| This spec | `design/speech-catch-up/spec.md` |
| Wireframes, 2x PNG, one per state, with notes beside each | `design/speech-catch-up/exports/01-door-primer-ask.png` to `10-settings-ax5.png` |
| Wireframe source (all copy lives in one place there, so PNGs and spec match); rebuild with `python3 -I build.py` | `design/speech-catch-up/wireframes/build.py`, `wireframes/html/` |

**[R2]** The PNGs are renumbered. Old `04-settings-ios26-on`, `05-settings-ios26-off`, `06-settings-ios26-not-asked`, `07-settings-ios18-25` and `08-privacy-voice-fact` are gone (the build deletes stale files).

| PNG | State |
|---|---|
| `01-door-primer-ask.png` | Record door primer (words unchanged, conditions changed) |
| `02-ios-alert.png` | The iOS alert (purpose string unchanged) |
| `03-door-primer-switched-off.png` | Switched-off fallback (body changed) |
| `04-settings-ios26-allowed.png` | iOS 26+, Speech allowed, both switches on |
| `05-settings-ios26-not-asked.png` | iOS 26+, Speech not asked: dimmed on, "Allow speech recognition" |
| `06-settings-ios26-refused.png` | iOS 26+, Speech refused: dimmed on, "Turn on speech recognition" |
| `07-settings-ios26-switched-off.png` | iOS 26+, the reader turned the catch-up off |
| `08-settings-ios18-25.png` | iOS 18 to 25 and every Split take: today's sheet |
| `09-privacy-voice-fact.png` | Privacy page, "Your voice", iOS 26+ |
| `10-settings-ax5.png` | AX5, refused state (the longest), two scroll positions |

Change markers in the PNGs: a cyan outline is "changed in revision 2", a magenta dashed outline is "touch target, 44 pt or more". Neither colour is in the app's palette.

---

## 2. The user goal

"I want to read my script on camera and have the text stay with me, even when the room is not quiet, without having to understand or manage anything."

What this means for the design:

- The reader should meet the question **once, at a calm moment, before they are in "performing" mode**.
- Saying no must cost nothing: recording works exactly as it does today.
- **[R2]** Once Speech is allowed, the catch-up works at once, without finding a switch (the founder's reason for the dimmed "on").
- **[R2]** A reader who does not want it (another language, or simply no) can turn it off in one place, and the Privacy page says where.
- Every place that explains what Sayfie hears must stay true on every iOS version.

---

## 3. When the primer opens (the timing decision)

Unchanged from revision 1 except condition 2.

### Decision: at the Record door, not on the camera screen

The primer opens **after the Record choice sheet closes and before the camera screen is pushed**, in `RecordDoor` (where the camera and microphone primer already lives, record 0063). The camera screen itself never presents it. Record 0141 decision 6 now says this.

### Why

1. **The founder's biggest risk was the dialog appearing when the user is ready to record.** At the door, the camera is not running, the reader is not framed, and a countdown cannot exist yet.
2. **The camera screen's first visit is already full** with the Good distance tip and the Thumb scroll tutorial (record 0118).
3. **The iOS alert would sit over the reader's own live face.** At the door it sits over the Takes page.
4. **The pattern already exists**: the camera primer at the same door.

### Can a user mid-countdown ever see it?

**No.** The door is the only place that opens the primer. The only other ask on iOS 26+ is the "Allow speech recognition" action row in Camera settings (section 5.4), and Camera settings cannot be opened during a countdown or a take (the tool row is hidden while `isBusy`).

### The conditions (all must hold)

1. iOS 26 or later.
2. **[R2]** The chosen camera is Full take and **Listen for your words is on** (on by default). Was: "its Pause on silence is on". Pause on silence no longer matters here. Split take never shows this primer.
3. Speech recognition is not determined (never answered, here or for captions).
4. The phone has an on-device English for `DeviceSpeech`. **Engineering check, still open** (`eng/decisions.md`): if this cannot be known before the permission is granted, drop this condition rather than guess.
5. The door has never shown this primer. A new flag (for example `speechPrimerAtDoorSeen`) is set when the primer appears, whatever the answer, including a swipe down.
6. **One ask per door opening:** if the camera and microphone primer ran in this same opening, skip the speech primer; it opens at the next door opening. (Now in record 0141 decision 6.)

---

## 4. The flow

```mermaid
flowchart TD
    A[Takes or Listen: Record] --> B[Record choice sheet: Full take or Split take]
    B --> C{Camera and mic allowed?}
    C -- no --> D[Camera primer, iOS alerts]
    D --> J[Camera screen]
    C -- yes --> E{iOS 26+, Full take, Listen for your words on,<br/>Speech not asked, door never asked?}
    E -- no --> J
    E -- yes --> F[Speech primer, record words]
    F -- Allow speech recognition --> G[iOS Speech alert]
    G -- Allow --> J2[Camera screen, catch-up running]
    G -- Don't Allow --> J
    F -- Continue without it or swipe down --> J
    J -.->|Camera settings| S[Listen for your words: dimmed on, action row]
    S -- Allow speech recognition --> G2[iOS Speech alert] --> J2
    S -- Turn on speech recognition --> I[iPhone Settings] -->|back in Sayfie, allowed| J2
```

ASCII, the same flow:

```
Record -> Record choice -> [camera/mic missing?] --yes--> camera primer -> camera screen
                                  | no
                                  v
       [iOS 26+ & Full take & Listen for your words on & Speech not asked & door never asked?]
                          | no -> camera screen
                          | yes
                          v
                   Speech primer -> Allow -> iOS alert -> Allow       -> camera screen (catch-up runs)
                                |                       -> Don't Allow -> camera screen (switch dimmed on)
                                -> Continue without it / swipe down    -> camera screen (switch dimmed on)

Camera settings, switch dimmed on:
   not asked -> "Allow speech recognition"   -> iOS alert      -> Allow -> catch-up runs, no switch touched
   refused   -> "Turn on speech recognition" -> iPhone Settings -> on   -> back in Sayfie, catch-up runs
```

After any answer at the door the sheet closes and the camera opens. There is **no "go to Settings" sheet after a refusal at the door**.

---

## 5. Copy, every string and its place

Proposed constant names are suggestions for `SayfieCore`; the words are the deliverable.

### 5.1 The Speech primer, record words (`SpeechPrimerCopy`, new `record...` members)

Wireframe: `01-door-primer-ask.png`. **[R2] Words checked, unchanged.** None of them names Pause on silence or the switch, and each is still true with the switch.

| Slot | Words | Note |
|---|---|---|
| Title (`recordAskTitle`) | **Text that keeps up with your voice** | Mirrors the captions title "Captions timed by your voice" |
| Body (`recordAskBody`) | **While you record, Sayfie can listen for your script's words on this iPhone. Then the text keeps moving in a noisy room, and catches up when it falls behind you. It also times your captions.** | "It also times your captions" says that one permission serves both |
| Promise line | Your voice, your videos and your scripts stay on your phone. No account. No tracking. | Unchanged, `PrivacyPromise.text` |
| Notice | iOS asks you next, on its own screen. | Unchanged, shared `notice` |
| Primary | **Allow speech recognition** | Unchanged, shared `allow` |
| Secondary (`continueWithout`) | **Continue without it** | **[R2]** Still right: it continues to the camera without Speech. It leaves the switch on, so Camera settings shows the dimmed state (05) |

Buttons are 44 pt tall and full width (`EditButtonStyle` large; revision 1 said 50 pt, the code says 44). I considered adding "You can turn this off in Camera settings" to the body and rejected it: the body is already about 190 characters, and the reader who wants it off taps Continue without it, which costs nothing.

### 5.2 The Speech primer, switched-off fallback, record words

Wireframe: `03-door-primer-switched-off.png`. A **fallback** only: the door never opens the primer when Speech is already off. Recommended: from the door, close the sheet on any answer (section 4).

| Slot | Words |
|---|---|
| Title | Speech recognition is off for Sayfie (unchanged, shared `switchedOffTitle`) |
| Body (`recordSwitchedOffBody`) | **[R2]** **Without it, the text can't catch up with you. Two taps in Settings turn it back on. Then come back to Sayfie.** |
| Primary | Open Settings (unchanged) |
| Secondary | **Continue without it** |

Why the body changed: revision 1 said "the text follows only how loud you are", which is false when Pause on silence is off (the text then scrolls at the Speed). The new sentence names what is lost whatever Pause on silence is.

### 5.3 The iOS alert's purpose string (`NSSpeechRecognitionUsageDescription`)

Wireframe: `02-ios-alert.png`. **[R2] Checked, unchanged.**

- **Today in the project:** "Sayfie listens to your takes on this iPhone to time your captions. Nothing you say leaves your phone."
- **New (revision 1, still right):** **Sayfie listens to your voice on this iPhone, to time your captions and to keep the text with you as you read. Nothing you say leaves your phone.**

It names the two uses, not a switch, so moving the listening onto its own switch keeps it true. One string serves every iOS; on iOS 18 to 25 it names a use the phone will not have (open question 3).

### 5.4 Camera settings (`RecordingSettingsSheet`) **[R2] rewritten**

Wireframes: `04` to `08`, and `10` for AX5.

#### 5.4.1 The switch's name

Candidates, all short and shaped like "Pause on silence" (a verb, then what it reacts to):

| Candidate | For | Against |
|---|---|---|
| **Listen for your words** (recommended) | "Silence" against "words": two plain, opposite nouns a B1 reader knows, so the two switches cannot be confused. "Pause" and "Listen" are different verbs too. Honest: the switch that turns word-listening on and off says "listen", so the Privacy page can point to it by name. Apple uses the same shape ("Listen for 'Hey Siri'") | Names what it does, not what the reader gets; the footer's first sentence gives the benefit |
| Keep up with your voice | Names the benefit; echoes the primer title "Text that keeps up with your voice" | "Voice" is also what Pause on silence reacts to, so a B1 reader cannot tell which switch does what. Hides that it listens to words |
| Catch up to your voice | The team's own word, "catch-up" | Says only the jump, not "keeps moving in noise"; "catch up to" is less natural English; same "voice" overlap |

**Recommendation: Listen for your words.** Confidence: medium-high. The weakest point is that it describes the mechanism; I judge clarity between the two switches and privacy honesty to be worth more here, and the footer carries the benefit.

#### 5.4.2 Layout

Section order (Full take, iOS 26+):

1. First section: Mirror output, Thumb scroll, Quality (unchanged).
2. **Script** section: Camera side, Pause on silence, then the Pause on silence footer.
3. **New section, no header**, right under it: **Listen for your words**, then the action row when it applies, then its own footer.

Two sections, so **each switch has its own footer** and no footer explains both. Hidden entirely on iOS 18 to 25 and in every Split take (decisions 2 and 3), and on iOS 26+ once the phone is known to have no on-device English (fails closed; see 6.8).

#### 5.4.3 Footers, every state

Pause on silence footer (depends on whether the catch-up can run: the switch on and Speech allowed):

| When | Footer |
|---|---|
| The catch-up can run | **The text waits when you stop talking.** |
| Otherwise (switch off, Speech not allowed, iOS 18 to 25, Split take) | The text waits when you stop talking. In a noisy place, turn this off. (today's, unchanged) |

Why it changes: while the catch-up runs, the heard words keep the text moving in noise, so "turn this off" would be the wrong advice. When the catch-up cannot run, that advice is still the only help in a noisy room, and the readers who turn the catch-up off for another language need it most. The footer updates live when Listen for your words flips, which iOS footers commonly do.

Listen for your words footer (depends on the Speech permission only, not on the switch's value):

| Speech | Footer |
|---|---|
| Allowed | **The text follows your English words, even in a noisy room. It listens only on this iPhone.** |
| Not asked | **The text follows your English words, even in a noisy room. It needs speech recognition, which runs only on this iPhone.** |
| Refused | **The text follows your English words, even in a noisy room. Speech recognition is off for Sayfie.** |

Shortened after the c1 walk (2026-12-12, the founder: "too long"). Was "The text keeps moving while you talk, even in a noisy room, and catches up when it falls behind you." plus a longer second sentence. "Follows" carries both "keeps moving" and "catches up"; "English" moved into the first sentence.

- The first sentence is the same in every state: what the switch does. It matches the primer body's words ("keeps moving in a noisy room", "catches up when it falls behind you").
- "English words" is the only place that tells a reader of another language that this is not for them (decision 4: no language detection). It is one word, not a warning.
- No footer repeats another: Pause on silence talks about silence and noise; Listen for your words talks about words and speech recognition. In the refused state, the footer gives the reason and the row gives the action.

#### 5.4.4 The dimmed switch and the action row

**Rule:** the switch is **dimmed only while it is on and Speech is not allowed.** While it is off, it is always enabled, so it is never a dead end.

| State | Switch | Row under it |
|---|---|---|
| Speech allowed | enabled, its value | none |
| Not asked, switch on | **on, dimmed** | **Allow speech recognition** (saffron, no glyph). Tap: the iOS alert at once |
| Refused, switch on | **on, dimmed** | **Turn on speech recognition** (saffron) with trailing `arrow.up.right`. Tap: iPhone Settings, Sayfie's page |
| Not asked or refused, switch off | off, enabled | none |

The look:

- The switch uses the system's disabled look (about 50 % opacity). Its saffron still reads as on: **3.4 : 1** against the cell (`#2C2C2E`).
- The label stays at the **secondary label colour, 5.3 : 1**, not the system's dimmed grey (tertiary, 2.4 : 1, which WCAG exempts for disabled controls but a B1 reader still needs to read). Engineering: if SwiftUI forces the dimmed grey onto a disabled `Toggle`'s label, build the row as a `Text` plus a `Toggle` with `labelsHidden()`, combined into one accessibility element.
- The action row is a standard Form row (44 pt minimum), saffron title on `#2C2C2E` at **9.0 : 1**. The refused row follows the Privacy page's "Privacy policy" row (`SettingsLinkRow`: saffron title, `arrow.up.right` in camText2); the arrow says "this leaves Sayfie", the not-asked row has none because the iOS alert comes over Sayfie.
- The words: "Allow speech recognition" is the primer's button and the iOS alert's word, so the reader meets one phrase three times. "Turn on speech recognition" is what the reader does in iPhone Settings (a switch named Speech Recognition), so the row's words match the next screen. Both start from "speech recognition", the iOS name used on the Privacy page.

What happens:

- **Allow speech recognition → Allow:** the row goes, the switch lights up (still on, no touch needed), the footers become 04's, and the catch-up starts in this camera session (the gate's restart, as when the switch flips). **→ Don't Allow:** the row becomes "Turn on speech recognition".
- **Turn on speech recognition:** the app goes to the background and the camera stops (`ScenePolicy` `.leave`); no take can be lost because this sheet cannot open during a take. On return the sheet reads the permission again (`Permissions` refreshes on becoming active, as the Privacy page does): allowed means 04.
- **Turning the switch on while Speech is not allowed:** it goes to the dimmed-on state with the action row. It does **not** pop the iOS alert by itself: the row is the one way to ask, so a switch flip never brings a system dialog.
- **The waiting switch is grey and disabled** (the founder's call after the c1 walk, 2026-12-12; it reverses the "dimmed but can still be turned off" of 2026-12-11). Its track is grey, not saffron, and a tap does nothing until Speech is allowed. Accepted cost: a reader who never allows Speech cannot turn it off, which is harmless because nothing listens without Speech.

#### 5.4.5 VoiceOver

| Element | Label | Value and traits (system) | Hint |
|---|---|---|---|
| Switch, enabled | Listen for your words | on / off, switch button | none (the footer follows) |
| Switch, dimmed, not asked | Listen for your words | on, switch button, dimmed | **Works after you allow speech recognition.** |
| Switch, dimmed, refused | Listen for your words | on, switch button, dimmed | **Works after you turn on speech recognition in iPhone Settings.** |
| Row, not asked | Allow speech recognition | button | **iOS asks you next.** (the primer's notice words) |
| Row, refused | Turn on speech recognition | button | **Opens iPhone Settings.** The arrow glyph is hidden |

Reading order: Pause on silence, its footer, Listen for your words, the action row, its footer. Nothing is announced when the catch-up glides (decision 7).

#### 5.4.6 Dynamic Type, AX1 to AX5

Wireframe: `10-settings-ax5.png` (the refused state, the longest).

- **The sheet opens at the large detent at accessibility sizes** (`typeSize.isAccessibilitySize`, the primer's own rule); today it opens at medium, where at AX5 only one row would show. At standard sizes it stays `[.medium, .large]`, and the new section sits below the medium fold, reached by scrolling, as the Tight cuts section is in a Split take.
- The Form scrolls (`presentationContentInteraction(.scrolls)`, already there). Nothing is pinned, nothing is cut, no fixed heights.
- Labels wrap ("Listen for your words" takes two lines at AX5, "Turn on speech recognition" three). The switch stays trailing; the whole wrapped row is the touch target.
- Footers wrap freely; the refused footer is the longest at about 160 characters.

#### 5.4.7 What does not change

- iOS 18 to 25 (the XR): the sheet is today's, word for word (`08`).
- Split take, every iOS: today's sheet with Tight cuts (`08`). The Split take's own Pause on silence (`splitTakePausesOnSilence`) is untouched.
- The heat guard (decision 5): no words. The footer says what the switch does, not a live status, so a session where the guard stopped the catch-up shows nothing new (decision 7).

### 5.5 The Privacy page, "Your voice" fact (`PrivacyPageCopy.facts[1]`) **[R2] rewritten**

Wireframe: `09-privacy-voice-fact.png`. Title "Your voice" and the `waveform` glyph stay. The body is chosen by iOS version:

- **iOS 26 and later (new in R2):** **Pause on silence listens only to how loud you are. While the camera is open, speech recognition also listens for your script's words, so the text keeps up with you. Nothing it hears is saved. To stop it, turn off Listen for your words in Camera settings. Captions are timed by speech recognition too. It runs only on this iPhone, and if it can't run on the phone, Sayfie doesn't use it.**
- **iOS 18 to 25:** unchanged, still true: "Pause on silence listens only to how loud you are, not to your words. Captions are timed by speech recognition that runs on this iPhone, and if it can't run on the phone, Sayfie doesn't use it."

Revision 1's iOS 26 text ("Pause on silence listens to how loud you are and, with speech recognition, for the words of your script...") is withdrawn: it put the words under Pause on silence, which is no longer where they live.

How it meets the brief:

- **Which part listens to what:** Pause on silence, loudness only; speech recognition, the script's words.
- **When:** "While the camera is open" is exact. The recognizer runs while the camera is up (decision 2); words move the text only while a take records, but they are heard before that, so "while you record" would be too narrow.
- **Nothing stored:** "Nothing it hears is saved" (the words stay in memory until the camera closes, Gilfoyle, 2026-12-11).
- **Control:** "To stop it, turn off Listen for your words in Camera settings" names the switch, which a privacy page should.
- **On-device and fails closed:** the page's existing last sentence.

The "What Sayfie can use" footer ("Sayfie asks for each one the first time a tool needs it. To change one, tap it to open iPhone Settings.") stays true and is unchanged.

---

## 6. Edge cases (by severity)

1. **Refused Speech earlier for captions.** No primer at the door, ever (condition 3). Camera settings shows the switch dimmed on with "Turn on speech recognition" (06); the Privacy row says "Off". The text behaves exactly as today. No nagging: one quiet row in a sheet the reader opened.
2. **Granted Speech earlier for captions.** The catch-up starts on iOS 26+ without any new screen (record 0141 decision 6: not asked again). The switch is visible and on in Camera settings, and the footer, Privacy page and purpose string tell the truth.
3. **A reader of another language.** The recognizer never matches 3 words, so the text runs on the gate as today, but the recognizer runs for nothing. The footer's "English words" is their cue to turn the switch off; their Pause on silence footer then gets back "In a noisy place, turn this off".
4. **Continue without it at the door.** The door never asks again. The switch stays on, dimmed, with "Allow speech recognition" (05). The captions band's Allow also works; after either, the catch-up starts without touching the switch.
5. **Speech revoked in iPhone Settings while the switch is on.** On return the sheet shows 06. If the camera was up, the catch-up has already stopped (no permission fails closed, decision 4).
6. **The reader turned the switch off, Speech not allowed.** The switch is enabled and off, no row (07's rule). Turning it on shows 05 or 06; no dialog pops by itself.
7. **Split take.** No switch, no primer, today's sheet (08).
8. **iOS 26+ phone without on-device English.** The switch is hidden (08's sheet), because offering something that cannot run is a broken promise. If that can only be known after Speech is allowed, the switch shows until then and disappears once known. Rare; the probe in `eng/decisions.md` settles it.
9. **VoiceOver.** The primer keeps record 0059's behaviour (focus on the title, header trait, then body, promise, notice, the two buttons). Camera settings: section 5.4.5.
10. **Reduce Motion.** The catch-up glide uses `Glide.reducedMotionDuration` (decided 2026-12-11; record 0141 b2 contract).
11. **Accessibility text sizes.** Primer: the shared sheet's pinned layout already scrolls the words under pinned actions. Camera settings: section 5.4.6.
12. **A path that skips the door.** Storage's "Split take in progress" row pushes the Split take camera directly; Split take never asks anyway.

Loading and error states: there are none to design. The primer has no loading step (the iOS alert is the system's), and every failure (no permission, no on-device model, busy recognizer, heat) is silent by decision 4, falling back to today's behaviour.

---

## 7. Accessibility checklist

- **Touch targets:** primer buttons 44 pt tall, full width; the new switch and the action row are standard Form rows, 44 pt minimum, growing with the text. No links inside footers (a footer link is about 18 pt tall).
- **Contrast** (dark Form in a sheet: cell `#2C2C2E`, sheet `#1C1C1E`; computed with the WCAG formula):
  - Footer text, secondary label on the sheet: 5.9 : 1.
  - Dimmed switch's label, kept at secondary label on the cell: 5.3 : 1 (the system's dimmed grey would be 2.4 : 1).
  - Action row, saffron `#FFC766` on the cell: 9.0 : 1.
  - Dimmed switch's saffron track at 50 % against the cell: 3.4 : 1, so "on" stays visible.
  - Primer: camText2 on camBg 11.2 : 1; ink on saffron 10.3 : 1 (record 0059's tokens, unchanged).
- **Clear labels:** every button says what happens ("Allow speech recognition", "Turn on speech recognition", "Continue without it", "Open Settings"). The permission is always "speech recognition", the iOS name, in the primer, the alert, the rows, the footers and the Privacy page.
- **Plain English (B1):** "silence" against "words" separates the two switches; no "on-device recognition", "on this iPhone" carries it; no idioms.

---

## 8. Open questions

1. **Resolved (2026-12-12): the waiting switch is grey and disabled** (the founder, after the c1 walk; on 2026-12-11 it was "still turns off"). Was: as decided it is disabled, so a reader who refused Speech and also does not want the catch-up cannot express that until Speech is allowed. Harmless today (nothing listens), but if they later allow Speech for captions, the catch-up starts without asking. My recommendation: keep it disabled as decided, because the case is rare and edge case 2 already accepts a start without a new screen. Alternative: a disabled look that still accepts a tap to turn off. Confidence: medium.
2. **Resolved (2026-12-11): "Listen for your words", approved.** Was: recommended "Listen for your words" (5.4.1). Needs Gilfoyle's and the founder's pick, since it also names the Privacy page's sentence.
3. **One purpose string for every iOS version** (carried from revision 1): iOS 18 to 25 users read about a use their phone will not have. Captions-only wording would be false on iOS 26+, which is worse for App Review. Recommendation: accept.
4. **On-device English before asking** (carried, engineering): decides primer condition 4 and edge case 8.
5. **The large detent at accessibility sizes** changes the sheet for every AX user, not only for this feature. Recommendation: accept; it is the primer's existing rule and AX users already scroll a medium sheet.

Resolved since revision 1: Full take only; the reduced-motion glide; condition 6 (now in record 0141 decision 6); the primer's place in record 0141's wording; readers who granted Speech for captions are not asked again (decision 6).
