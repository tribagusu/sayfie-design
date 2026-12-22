Listen's AI voice UX flows, revised after the founder's grill (2026-12-16, SAYFIE.md v0.15.12): credits with a ring, the AI voice made only on the reader's tap, Regenerate after an edit, a consent tap on every confirmation, and every server answer, ranked by severity.

# Listen AI voice - flows

Written by the ux-designer on 2026-12-16 for Gilfoyle; revised the same day to the founder's decisions. Related: [[ia]], [[copy]], [[open-questions]] (this folder); `design/listen-dark/ux.md` (the built Listen this extends), `design/listen-voice/spec.md` (the iPhone voice picker and guide), `design/pro-subscription/flows.md` (Get Pro, the Plan card, the E6 door this replaces); [[product]], [[brand]], [[context]].

**Sources** (nothing in `repo/` changed): `SAYFIE.md` v0.15.12, LIS-1 to LIS-17 (LIS-3, LIS-8, LIS-11, LIS-12, LIS-16 and LIS-17 as revised on 2026-12-16), 9.2 to 9.9, section 10, PRV-1 to PRV-7; `eng/decisions.md` "The AI voice in Listen: grill after the UX phase"; `sayfie-app` `main` at `17bce12f` (Listen, read only); `sayfie-api` records 0003, 0004, 0006 and `src/voice/route.ts`.

**Rule for this round:** Listen's built shape stays (the reading list, the dock with its slot above a transport that never moves, the speed control, Replay, the Record door). The AI voice adds a credits ring and the voice's name to the toolbar, one **voice bar** in the dock's slot, one confirmation sheet, sentence marks after an edit, and the voice sheet.

---

## 0. In short

1. **Playing never waits for the internet.** A script has no AI voice until the reader taps **Make AI voice**. Until then, and for any sentence without AI audio, Play reads with the iPhone voice. Making runs in one go with progress, before or while listening; playback only uses audio already on the phone.
2. **Credits, always visible.** 1 credit = 100 characters of the script, counted before anything is made, so the cost shown is the cost charged. Pro has 300 a month, the trial 50. A **ring with the number** sits in Listen's toolbar for Pro and the trial, and again in the voice sheet, every confirmation and the Plan card.
3. **Every send is a tap.** Make AI voice, Regenerate and a new voice each open the same **confirmation sheet**: the voice, the credits it uses, the credits left after, and "Your script is sent to our server and our voice provider to make the voice. The provider may keep it." The button is the reader's yes. There is no one-time consent sheet.
4. **After an edit, the script says so.** Edited and new sentences are marked in the reading list, and the voice bar offers **Regenerate** with the credits for those sentences only. Until then an edited sentence plays its old AI audio, highlighted as a whole sentence, and a new sentence reads with the iPhone voice. The same holds in Split take.
5. **One voice sheet, two tabs** (AI voices, iPhone voices). AI voices show the accent as a flag and the gender on the name's line, can be marked as favorites, and the recommended voices sit on top without a label. Choosing a voice the script has no audio in opens the confirmation; going back to a voice already made is free.
6. **Free hears, Pro makes.** Free plays every preview and the bundled sample (Zadie). Free's own scripts read with the iPhone voice; **Make AI voice** opens Get Pro with the 1-month trial.
7. **Speed:** the AI voice starts at 1x, the iPhone voice at 0.9x; once the reader changes the speed, their choice holds.

---

## 1. The user goal

| Who | Goal, in their words | What the screens must do |
|---|---|---|
| **Rina**, B1 learner, Surabaya, trial day 2 | "I want a real person's voice to read my class script, so I can copy how it sounds." | One clear button, a cost she understands, the voice within seconds, the word highlight to follow |
| **Dimas**, creator, Jakarta, Pro monthly | "I want a British voice for my travel video, and I don't want to waste credits testing." | Filter by flag, hear previews free, see the exact cost before anything is sent |
| **Rina**, after fixing two sentences | "Did my change break the voice?" | Show which sentences changed, what still plays, and what one tap costs to fix it |
| **Priya**, Pro, on a train | "I'm offline. Can I still practise?" | Everything plays: AI audio already made, the rest with the iPhone voice. Making waits for the internet |
| **Lucas**, Free | "Is the AI voice worth paying for?" | Hear the sample and every preview; one quiet door to the trial; never blocked from Listen |

**What the flows must not do:** spend credits without a tap, charge more than they showed, block Listen behind a server, lose the reader's place, nag Free, or show raw errors.

**Business goal:** the AI voice is the clearest reason to subscribe (SAYFIE.md 9.2). The trial must make it easy to hear in the first minute, and Pro must trust the credits.

---

## 2. Entry points

| # | From | What opens | Notes |
|---|---|---|---|
| L1 | Script page or Takes page, the Listen disc | Listen, with the script's voice | Built, unchanged |
| L2 | Listen toolbar, the voice name | The voice sheet, on the tab of the script's voice | Replaces the built icon-only button |
| L3 | Listen toolbar, the credits ring | A small popover: credits left, refill date, what a credit is | Pro and trial only |
| L4 | Listen voice bar: **Make AI voice**, **Regenerate**, **Make the rest** | The confirmation sheet (Free: Get Pro) | |
| L5 | Voice sheet, a voice row the script has no audio in | The confirmation sheet | Pro and trial |
| L6 | Settings, Plan card | The credits line with its ring (text only) | `pro-subscription`, words changed in [[copy]] |
| L7 | Split take camera | Plays the script's made AI audio; never makes audio | Same rules as Listen (LIS-12) |

---

## 3. The main flows

### F1. A Pro or trial reader makes the AI voice (severity: critical)

1. Rina starts the trial. Her scripts' voice becomes **Zadie** (or **Curtis**, if her iPhone voice was Male), unless she chose an iPhone voice by hand ([[open-questions]] Q9). Nothing is made or sent.
2. She opens Listen on her script. The toolbar shows the ring with **50** and **Zadie**. The voice bar in the dock says: "Hear this script in Zadie's voice" / "14 credits. The iPhone voice reads for now." / **Make AI voice**.
3. She can press **Play** right away: the iPhone voice reads, as today.
4. She taps **Make AI voice**. Listen pauses and the **confirmation sheet** rises: title "Make the AI voice"; Zadie's row with a preview disc and **Change**; the ring showing 50 with 14 taken; "Uses 14 credits. 36 left after this."; the consent sentence; **Make AI voice** / **Cancel**.
5. **Make AI voice:** the sheet closes. The voice bar becomes progress: "Making Zadie's voice… 3 of 24" with a bar and **Cancel**. The ring counts down as sentences are made.
6. She may press Play while it makes. Made sentences play in Zadie with the word highlight. If playback reaches a sentence still being made, it holds there until that sentence is ready (seconds), because making starts from where Listen is ([[open-questions]] G2).
7. Done: the voice bar says "Zadie's voice is ready." for 3 s (VoiceOver announces it), then clears. The slot is empty at rest from then on.

**Cancel** (during making) stops sending. Sentences already made stay and are paid; the rest are marked **Not made** and read with the iPhone voice. The voice bar then offers **Make the rest** with its credits.

**Change** in the confirmation opens the voice sheet's AI tab; choosing a voice there comes back to the confirmation with the new voice and the same cost.

```mermaid
flowchart TD
    A[Listen: voice Zadie, no AI audio. iPhone voice reads] -->|Make AI voice| C[Confirmation: voice, credits, consent]
    A -->|Play| PI[Plays with the iPhone voice]
    C -->|Cancel| A
    C -->|Make AI voice| M[Making: n of N, Cancel]
    M -->|all made| R[Zadie's voice is ready]
    M -->|Cancel| P[Partial: made sentences in Zadie, rest Not made]
    M -->|problem| N[Voice bar notice, section 4]
    P -->|Make the rest| C
    R -->|Play| PA[Plays Zadie from the phone, offline too]
```

### F2. Making, in detail (severity: critical)

| Moment | What happens | What the reader sees |
|---|---|---|
| Order | From the sentence Listen is on to the end, then from the start | Progress counts sentences, not seconds |
| A sentence has no words ("…") | Never sent, never charged | Not counted |
| A sentence over 600 characters | The app splits it at punctuation before sending | Nothing |
| `words: null` (often numbers) | Plays with the whole sentence marked | No message |
| Playback catches up with making | Holds at the end of the current sentence | The progress stays; the play disc shows a spinner |
| Offline, or the connection drops | Making waits and goes on by itself when it returns | "Waiting for the internet… 9 of 24" with **Cancel** |
| Reader leaves Listen | Making goes on while Sayfie is in front | Back in Listen, the progress shows where it is |
| Sayfie goes to the background | Making pauses; it goes on when Sayfie comes back | Progress where it stopped |
| Reader edits the script during making | The confirmed sentences finish; the edited ones then show as Edited | F3 |

### F3. Edit the script, then Listen (severity: high)

1. Rina changes two words in sentence 4 and adds a new sentence 9. The script had Zadie's audio for every sentence.
2. Back in Listen, the reading list marks sentence 4 **Edited** (a saffron rule at the leading edge and the word "Edited") and sentence 9 **New** (a dashed rule and the word "New"). The voice bar says: "Your script changed" / "2 sentences need Zadie's voice again. 2 credits." / **Regenerate**.
3. **Regenerate** opens the confirmation: "Regenerate 2 sentences", "Uses 2 credits. 230 left after this.", the consent sentence, **Regenerate** / **Cancel**. Then F2's progress, short.
4. **If she plays first:** sentences 1 to 3 and 5 to 8 play in Zadie as before. Sentence 4 plays its **old** AI audio (she paid for it), highlighted as a **whole sentence**, since its word timings belong to the old words. Sentence 9 reads with the **iPhone voice**, with its own word highlight. So every sentence can be heard.
5. Moving a sentence costs nothing: audio is kept by the sentence's words and the voice, not its place.
6. **Split take** follows the same rules for the one sentence it plays, and never makes audio itself.

**Edited or New:** a changed sentence in the place of an old one, between the same unchanged neighbours, is **Edited** and keeps its old audio; anything else without audio is **New** ([[open-questions]] G11). Deleted sentences lose their audio when the script is saved.

### F4. Change the AI voice (severity: high)

1. In Listen, Dimas taps **Zadie** in the toolbar. Listen pauses. The sheet opens on **AI voices**, its top showing the ring and "232 of 300 credits left this month. Refills 12 January."
2. He opens the accent menu and picks the UK flag, then **Male**. He taps the preview disc on **Alistair**: the bundled line plays. Free, offline, nothing asked.
3. He taps the **Alistair** row. The script has no Alistair audio, so the confirmation rises over the sheet: "Make the AI voice with Alistair", "Uses 14 credits. 218 left after this.", "Zadie's audio stays on your phone, so going back to Zadie is free.", the consent sentence, **Make with Alistair** / **Cancel**.
4. **Make with Alistair:** both sheets close; Listen shows **Alistair** and the making progress (F2). **Cancel** leaves Zadie chosen.
5. Later he taps **Zadie** again: her audio is all there, so the check moves at once, her preview plays, and nothing is asked.

**The rule:** choosing an AI voice opens the confirmation when the script has sentences with no audio in that voice; the cost is those sentences only. It never opens for previews, for a voice with all its audio, or for the iPhone tab.

```mermaid
flowchart TD
    A[Voice sheet, AI tab] -->|preview disc| P[Plays bundled preview, free]
    A -->|star| F[Favorite on or off]
    A -->|tap a voice row| B{Free?}
    B -->|yes| P
    B -->|no| C{Audio missing in this voice?}
    C -->|no| S[Chosen at once, preview plays]
    C -->|yes| D[Confirmation: Make with voice]
    D -->|Make with voice| M[Listen, making progress]
    D -->|Cancel| A
```

### F5. Credits low, short and used up (severity: high)

- **Low:** no warning band. The ring is always there and empties as credits are used. The popover says when they refill.
- **Short** (the cost is more than what is left): the confirmation says "This script needs 14 credits. You have 8." / "Sayfie makes as many sentences as 8 credits allow. The rest read with the iPhone voice until 12 January." The button is still **Make AI voice** ([[open-questions]] Q10).
- **None left:** the voice bar shows "No credits left" / "They refill on 12 January. The iPhone voice reads for now." with no button. Choosing a voice with missing audio in the sheet shows a small alert, "No credits left", with **OK**.
- **Used up during making** (`429 quota`): the sentences made stay; the rest are marked **Not made** and read with the iPhone voice. The voice bar: "Your credits ran out" / "Zadie read 18 of 24 sentences. The rest use the iPhone voice until 12 January." On refill, the voice bar offers **Make the rest**.
- **Trial:** "Your trial's credits ran out" / "Zadie read 18 of 24 sentences. From 12 January, Pro gives you 300 credits a month." (a trial that does not renew drops the last sentence). No Get Pro door: trial readers are subscribers.

### F6. Offline (severity: medium, since playback no longer needs the network)

1. Priya opens Listen offline. Everything plays: Zadie's made sentences, and the iPhone voice for any sentence without AI audio.
2. If the script needs making, the voice bar shows "You're offline" / "Making the AI voice needs the internet. Everything else works." with no button.
3. Offline during making: F2's "Waiting for the internet…".

### F7. The server can't make audio (severity: medium)

All of these happen only while making. Made audio always plays; the voice bar shows a notice in place of the progress; every notice can be closed.

| Answer | What the app does | Notice (keys in [[copy]]) |
|---|---|---|
| `502 voice_failed`, `500`, app timeout (20 s) | Retries that sentence once after 2 s; if it fails again, skips it and goes on | At the end: "2 sentences couldn't be made" / "They used no credits. The iPhone voice reads them." / **Try again** (`N-failed`) |
| `429 rate` | Waits `Retry-After` and goes on; the limit is raised so a whole script fits (decisions 2026-12-16) | Progress only |
| `503 ceiling` | Stops until `Retry-After` | "The AI voice is off for now" / "It can make the rest at 7:00 tomorrow. Made sentences are kept, and the rest used no credits." (`N-ceiling`) |
| `503 unavailable` | Stops; no requests for 10 minutes | "The AI voice isn't available right now" / "Made sentences are kept. Please try again later." (`N-unavailable`) |
| `400 unknown_voice` | Stops | "Alistair isn't available anymore" / "His audio already made still plays. Choose another voice to make the rest." / **Change voice** (`N-retired`) |
| `401`, or `403` while the phone still sees Pro | Refreshes entitlements; stops | "Couldn't check your Pro" / … / **Try again** (`N-unverified`) |

### F8. Pro ends, or is on hold (severity: high)

SAYFIE.md 9.4: nothing made under Pro is taken away.

- **Pro ended** (expired, refunded, trial over): the ring leaves the toolbar. Scripts keep their AI voice and their made audio plays. If a script has sentences without audio, the voice bar says "Pro has ended" / "Zadie's audio still plays. Making new audio needs Pro." / **Get Pro**. New scripts start with the iPhone voice.
- **On hold:** "Your Pro is on hold" / "Apple couldn't take your last payment. Update it, and Pro comes back by itself." / **Update payment**.
- **`403` during making:** making stops; entitlements refresh; one of the two notices above.

### F9. Free and the trial door (severity: high for conversion, low for harm)

1. **First launch:** the sample "My First Video" reads with **Zadie** from the bundled audio, offline, free (LIS-15). The toolbar shows **Zadie**, no ring.
2. **Free's own script:** reads with the iPhone voice. The voice bar says "Your scripts read with the iPhone voice" / "AI voices come with Pro." / **Make AI voice** and a close button. **Make AI voice** opens the built Get Pro sheet with the 1-month trial. Closed once, it does not come back on any script ([[open-questions]] Q11); the AI tab keeps the door.
3. **Voice sheet, AI tab, Free:** one band on top, "AI voices are part of Pro" / "Play any voice to hear it. Pro makes AI audio for your own scripts, 300 credits a month." / **Try 1 month free** (or **Get Pro** when not eligible). Every row plays its preview; stars work; there is no checkmark.
4. **The trial starts** (from either door): Get Pro closes, the script's voice becomes the voice Free last previewed (or Zadie or Curtis), the ring appears with 50, and the confirmation of F1 opens at once, because the reader asked to make the voice. Nothing is sent without that tap.

This replaces the approved `pro-subscription` W6c toggle and the one-time line of the first UX round ([[open-questions]] Q2).

---

## 4. Server answers to UI states (for Gilfoyle)

`POST /v1/voice`, as built, with round 6's changes (credits counted in characters; the `429 quota` field for what is left is named in that round; the copy says "credits left").

| Status, error | When the reader meets it | Auto action | UI | Key in [[copy]] |
|---|---|---|---|---|
| `200` | Making | Store audio and words; update the ring | Progress | `B-making` |
| `200`, `words: null` | Playing | Whole sentence marked | - | - |
| `400 no_words`, `413 too_large` | Never (the app filters and splits) | Skip | - | - |
| `400 unknown_voice` | Making | Stop | Notice | `N-retired` |
| `400 bad_request`, `500 internal`, `502 voice_failed`, timeout | Making | One retry after 2 s (not for 400), then skip | Notice at the end | `N-failed` |
| `401 unverified` | Making | Refresh entitlements, stop | Notice | `N-unverified` |
| `403 not_entitled` | Making | Refresh; Free means Pro ended, still Pro means `401` | Notice | `N-pro-ended`, `N-on-hold`, `N-unverified` |
| `429 quota` | Making | Stop; store what is left | Notice; rest Not made | `N-credits-out`, `N-credits-out-trial` |
| `429 rate` | Making | Wait `Retry-After` | Progress only | - |
| `503 ceiling` | Making | Stop until `Retry-After` | Notice | `N-ceiling` |
| `503 unavailable` | Making | Stop 10 min | Notice | `N-unavailable` |
| No network | Making | Wait for the path | Progress, waiting | `B-waiting` |

---

## 5. The dock's slot: one thing at a time

The built slot holds the paused notes and the finished line. The voice bar lives there too. Only the highest shows:

1. **Making progress** (with Cancel), or **waiting for the internet**.
2. **A notice** from making (section 4), until closed or acted on.
3. **A built paused note** (a call, headphones).
4. **Finished:** "Now say it in your own voice." and Record (built).
5. **The voice bar's resting state:** Make AI voice, Regenerate, Make the rest, no credits, offline, Pro ended, on hold, or Free's door.
6. **Nothing**, when the script is fully made and up to date, or reads with an iPhone voice by choice.

The built voice notice ("Samantha reads until you download Ava.") stays the reading list's first item.

---

## 6. States inventory (Listen, Pro or trial, AI voice chosen)

| State | Toolbar | Reading list | Play disc | Slot |
|---|---|---|---|---|
| No AI audio yet | Ring, voice name | Built | Play (iPhone voice) | `B-none` |
| Making | Ring counting down | Built; current sentence marked when playing | Play or Pause; spinner if caught up | `B-making` |
| Fully made | Ring, voice name | Built, word highlight in the AI voice | Play | Empty |
| Partial (cancelled, ran out, failed) | Ring | Not made sentences marked | Play | `B-partial` or a notice |
| Edited | Ring | Edited and New sentences marked | Play | `B-edited` |
| Offline, needs making | Ring | Built | Play | `B-offline` |
| No credits, needs making | Ring at 0 | Built | Play | `B-zero` |
| Confirmation open | Dimmed | Dimmed | - | - |

---

## 7. Edge cases, by severity

| # | Case | What happens | Severity |
|---|---|---|---|
| E1 | **The cost changes between the confirmation and the server** (an edit in between, a second iPhone spending) | The app sends only what was confirmed. If the server says `quota` early, F5's "ran out" notice; never a silent overspend | High |
| E2 | **Trial reader tries three voices on one script** | Each costs the whole script (14 of 50 credits), each shown before the tap. Previews are free, which is the place to compare | High |
| E3 | **Playback catches up with making on a slow network** | Holds at a sentence boundary with the spinner; it never switches to the iPhone voice mid-making, so the voice doesn't jump | High |
| E4 | **Pro ends with audio made** | Made audio plays forever (9.4); only making needs Pro | High |
| E5 | **The reader edits while making** | The confirmed sentences finish; the edited ones then show as Edited; nothing extra is sent without a tap | Medium |
| E6 | **Very long script** (10 minutes, about 120 sentences, about 70 credits) | Progress counts sentences; Cancel keeps what is made; the rate limit fits a whole script | Medium |
| E7 | **Making while offline** | The confirmation still opens (the tap is the yes); making waits for the internet with Cancel. Nothing is charged until sent | Medium |
| E8 | **VoiceOver** | The ring's value "232 of 300 credits left"; each mark is read ("Edited", "New", "Not made"); progress announces every 25%; notices are announced and take focus | Medium |
| E9 | **Two iPhones, one Apple ID** | Credits are shared, audio is per phone; the ring is corrected by `GET /v1/quota` when Listen opens | Low |
| E10 | **Delete the script** | Its AI audio is deleted with it (LIS-12) | Low |
| E11 | **Storage** | About 1 MB a minute per voice; counted with the script on the Storage page | Low |
| E12 | **Speed** | The AI voice starts at 1x and the iPhone voice at 0.9x until the reader changes the speed; then their choice holds for both (LIS-3) | Low |

---

## 8. Accessibility

- **Touch targets:** the ring chip, the voice name, the preview disc, the star, each row (56 pt or more), the filters, every voice bar button: all 44 pt or more.
- **Contrast** (WCAG AA, the app's tokens; text 4.5, graphics 3): `camText` on `camBg` 17.40; `camText2` on `camBg` 11.17; `accent` on `camBg` 9.39 (ring fill, Edited rule, links); `accentInk` on `accent` 8.54; `camText` on the control face 9.89; `camText2` on the face 6.94; `accent` on the face 5.34. The ring's empty track (`camLine`, white 16%) is decoration; the number beside it carries the meaning. The New and Not made dashed rule is white 45% (4.47, enough for a graphic). No new colour.
- **Never colour alone:** marks carry the words Edited, New, Not made; favorites use a filled or outlined star plus VoiceOver's "Favorite"; the chosen voice has a checkmark and Selected.
- **Flags are never the only accent signal:** VoiceOver reads "British accent"; the accent menu shows the country name beside the flag.
- **Dynamic Type to AX5:** the voice bar's button goes full width under its text; voice rows wrap the gender under the name; the confirmation scrolls. Wireframe 15.
- **Plain English:** short titles, one or two sentences, buttons that say what happens. "Credits" is the one new word; the popover explains it once: "1 credit = 100 letters of your script."

---

## 9. Wireframes

Low fidelity, iPhone XR (414 x 896 pt), dark, in `wireframes/` (PNG at 2x, numbered notes in a side column). Source: `wireframes/src/build.mjs`. The ui-designer draws the final screens from these, with `design/listen-dark/spec.md` for Listen's geometry.

| File | Shows |
|---|---|
| `01-listen-made.png` | Pro, fully made: the ring and the voice name in the toolbar, an empty slot |
| `02-listen-not-made.png` | No AI audio yet: the voice bar with Make AI voice |
| `03-confirm-make.png` | The confirmation: voice, ring, credits, consent |
| `04-making-progress.png` | Making while playing: progress and Cancel |
| `05-listen-edited.png` | Edited and New marks, Regenerate, an edited sentence playing as a whole |
| `06-voice-sheet-ai-pro.png` | AI tab: ring line, accent filter, recommended on top without a label, favorites, a preview playing |
| `07-accent-menu.png` | The accent menu with flags and country names |
| `08-confirm-new-voice.png` | Choosing Alistair: the confirmation over the sheet |
| `09-voice-sheet-ai-free.png` | AI tab for Free: the trial band, previews only |
| `10-voice-sheet-iphone.png` | iPhone tab: the built picker |
| `11-voice-sheet-filter-empty.png` | A filter with no voices |
| `12-listen-free-own-script.png` | Free's own script: the voice bar's door to the trial |
| `13-voice-bar-states.png` | The voice bar's resting states and notices |
| `14-credits-and-confirm-variants.png` | The ring at several levels, its popover, the Regenerate, short and no-credits confirmations |
| `15-listen-ax5.png` | The voice bar at AX5 |
