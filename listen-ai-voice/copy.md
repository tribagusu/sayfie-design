Every UI string for Listen's AI voice, revised 2026-12-16 to the founder's decisions: the toolbar's ring and voice name, the voice bar's states and notices, the confirmation with its consent sentence, the sentence marks, the voice sheet with flags and favorites, VoiceOver, and the built strings this changes.

# Listen AI voice - UX copy

Written by the ux-designer on 2026-12-16; revised the same day. Related: [[flows]] (the keys below are used there), [[ia]], [[open-questions]]; `design/pro-subscription/copy.md` (Get Pro, the Plan card), `design/listen-dark/ux.md` section 7 (the built Listen words).

**Rules used:** B1 to B2 English; titles of 2 to 6 words; bodies of one or two sentences of about 15 words or fewer; buttons say what happens; no "error", "server" (except in the consent sentence, which is the founder's wording), "quota", "generate", "minutes" or codes; never blame the reader; always say what still works. `{…}` are values filled by the app: `{voice}` a voice name, `{c}` credits this uses, `{left}` credits left now, `{after}` credits left after, `{total}` 300 or 50, `{date}` like "12 January", `{time}` the phone's local time like "7:00", `{done}` and `{all}` sentence counts. Ellipsis is the single character "…". No exclamation marks. "1 credit" in the singular.

---

## 1. Listen toolbar

| Key | Where | Copy |
|---|---|---|
| `T-voice` | Voice name button | "{voice}". VoiceOver: label "Voice", value "{voice}, AI voice" or "{voice}, iPhone voice", hint "Choose who reads your script." |
| `T-ring` | Credits ring chip (Pro, trial) | The number "{left}" beside the ring. VoiceOver: label "Credits", value "{left} of {total} left", hint "Shows when they refill." |
| `P-popover` | Popover on the ring, Pro | **{left} of 300 credits left this month.** Refills {date}. / 1 credit = 100 letters of your script. Replays and previews are free. |
| `P-popover-trial` | Same, trial | **{left} of 50 credits left in your trial.** / 1 credit = 100 letters of your script. Replays and previews are free. |

---

## 2. The voice bar (dock slot)

One title (`camText`, bold), one detail (`camText2`), at most one button. Free's door has a close button (VoiceOver "Close").

### Resting states

| Key | When | Title | Detail | Button |
|---|---|---|---|---|
| `B-none` | AI voice chosen, no audio yet | Hear this script in {voice}'s voice | {c} credits. The iPhone voice reads for now. | **Make AI voice** |
| `B-edited` | Edited or new sentences | Your script changed | {n} sentences need {voice}'s voice again. {c} credits. | **Regenerate** |
| `B-partial` | Some sentences not made (cancelled, ran out, failed earlier) | {voice} read {done} of {all} sentences | The rest use the iPhone voice. {c} credits to make them. | **Make the rest** |
| `B-zero` | Needs making, 0 credits | No credits left | They refill on {date}. The iPhone voice reads for now. (trial: "Your trial's credits are used. The iPhone voice reads for now.") | none |
| `B-offline` | Needs making, offline | You're offline | Making the AI voice needs the internet. Everything else works. | none |
| `B-pro-ended` | Free (was Pro), AI voice, some sentences without audio | Pro has ended | {voice}'s audio still plays. Making new audio needs Pro. | **Get Pro** |
| `B-on-hold` | On hold, needs making | Your Pro is on hold | Apple couldn't take your last payment. Update it, and Pro comes back by itself. | **Update payment** |
| `B-free` | Free, own script, until closed once | Your scripts read with the iPhone voice | AI voices come with Pro. | **Make AI voice** (opens Get Pro) |

### Making

| Key | When | Copy |
|---|---|---|
| `B-making` | Making | Making {voice}'s voice… {done} of {all} · progress bar · **Cancel** |
| `B-waiting` | Making, offline | Waiting for the internet… {done} of {all} · **Cancel** |
| `B-ready` | All made (3 s, then clears) | {voice}'s voice is ready. |
| `A-making` | VoiceOver, at 25%, 50%, 75% | Making {voice}'s voice, {done} of {all}. |
| `A-ready` | VoiceOver | {voice}'s voice is ready. |

**Cancel** hint: "Stops making. Sentences already made are kept."

### Notices (after making stops or ends; each has a close button)

| Key | When | Title | Detail | Button |
|---|---|---|---|---|
| `N-failed` | Some sentences failed twice (`502`, `500`, timeout) | {n} sentences couldn't be made | They used no credits. The iPhone voice reads them. | **Try again** |
| `N-credits-out` | `429 quota`, Pro | Your credits ran out | {voice} read {done} of {all} sentences. The rest use the iPhone voice until {date}. | none |
| `N-credits-out-trial` | `429 quota`, trial that renews | Your trial's credits ran out | {voice} read {done} of {all} sentences. From {date}, Pro gives you 300 credits a month. | none |
| `N-credits-out-trial-ending` | `429 quota`, trial cancelled | Your trial's credits ran out | {voice} read {done} of {all} sentences. The rest use the iPhone voice. | none |
| `N-ceiling` | `503 ceiling` | The AI voice is off for now | It can make the rest at {time} {today/tomorrow}. Made sentences are kept, and the rest used no credits. | none |
| `N-unavailable` | `503 unavailable` | The AI voice isn't available right now | Made sentences are kept. Please try again later. | none |
| `N-retired` | `400 unknown_voice` | {voice} isn't available anymore | Audio already made still plays. Choose another voice to make the rest. | **Change voice** |
| `N-unverified` | `401`, or `403` while the phone still sees Pro | Couldn't check your Pro | Sayfie couldn't check your subscription with the App Store. Try again in a moment. (second time, add: "If this keeps happening, tap Restore Purchases in Settings.") | **Try again** |
| `N-pro-ended`, `N-on-hold` | `403` during making | as `B-pro-ended`, `B-on-hold` | | |

**Button hints:** Make AI voice "Shows the cost, then makes {voice}'s voice for this script." · Regenerate "Shows the cost, then makes the changed sentences again." · Make the rest "Shows the cost, then makes the sentences not made yet." · Try again "Tries those sentences again." · Change voice "Opens the voice list." · Get Pro "Opens Sayfie Pro." · Update payment "Opens your Apple ID's payment settings."

Each notice posts its title to VoiceOver when it appears, and focus moves to it.

**`{time}`:** from `Retry-After`, in the phone's time zone and clock setting; "today" before the phone's midnight, else "tomorrow".

---

## 3. Sentence marks (reading list)

| Key | Mark | Word above the sentence | VoiceOver (added to the sentence) |
|---|---|---|---|
| `S-edited` | Solid saffron rule | Edited | "Edited. Plays the old AI audio until you regenerate." |
| `S-new` | Dashed white rule | New | "New. Read by the iPhone voice until you regenerate." |
| `S-not-made` | Dashed white rule | Not made | "Not made. Read by the iPhone voice." |

---

## 4. The confirmation sheet

The consent sentence (`K-consent`, LIS-16, word for word, always shown):

> Your script is sent to our server and our voice provider to make the voice. The provider may keep it.

The app never names the provider; the Privacy page does. If Inworld's written answer gives a period, the last words follow it (for example "may keep it for up to 30 days"), per LIS-16.

| Key | Title | Credits line | Extra line | Primary | Secondary |
|---|---|---|---|---|---|
| `C-make` | Make the AI voice | Uses {c} credits. {after} left after this. | none | **Make AI voice** | **Cancel** |
| `C-rest` | Make the rest | Uses {c} credits. {after} left after this. | {n} sentences aren't made yet. | **Make the rest** | **Cancel** |
| `C-regenerate` | Regenerate {n} sentences | Uses {c} credits. {after} left after this. | Only the changed sentences are made again. | **Regenerate** | **Cancel** |
| `C-voice` | Make the AI voice with {voice} | Uses {c} credits. {after} left after this. | {old}'s audio stays on your phone, so going back to {old} is free. | **Make with {voice}** | **Cancel** |
| `C-short` (any of the above, cost more than left) | same title | This script needs {c} credits. You have {left}. | Sayfie makes as many sentences as {left} credits allow. The rest read with the iPhone voice until {date}. (trial: "…the iPhone voice.") | same primary | **Cancel** |
| `C-zero` (a voice row, 0 credits) | System alert: **No credits left** | They refill on {date}. (trial: "Your trial's credits are used.") | | **OK** | |

- **Voice row** in the confirmation: "{voice}" with its flag and "Female" or "Male", a preview disc, and **Change** (not on `C-regenerate`). VoiceOver: "{voice}, {accent} accent, {female/male}".
- **Ring** in the confirmation: VoiceOver "Credits: {left} of {total} left. This uses {c}."
- Primary hint: "Sends this script's text to make the voice." Cancel hint: "Nothing is sent."
- `{c}` is never 0 on a confirmation: if nothing needs making, no confirmation opens.

---

## 5. Voice sheet

| Key | Where | Copy |
|---|---|---|
| Sheet title | Bar | Voice (built), **Done** (built) |
| Tabs | Segmented | AI voices · iPhone voices |
| `V-credits-pro` | AI tab, top, with a small ring | {left} of 300 credits left this month. Refills {date}. |
| `V-credits-trial` | AI tab, top, trial | {left} of 50 credits left in your trial. |
| `V-credits-unknown` | AI tab, top, no number yet | Pro includes 300 credits a month. (trial: "Your trial includes 50 credits.") |
| `V-free-band` | AI tab, top, Free | Title **AI voices are part of Pro** · body "Play any voice to hear it. Pro makes AI audio for your own scripts, 300 credits a month." · button **Try 1 month free** (eligible; built label "Try {trial} free") or **Get Pro** |
| Accent button | Filter | "{flag} {Country}" or "All accents", with a chevron. VoiceOver: label "Accent", value "{accent}" ("British") |
| Accent menu | Items | All accents · [US flag] United States (101) · [UK flag] United Kingdom (31) · [AU flag] Australia (13) · [IN flag] India (10) · [SG flag] Singapore (7) · [PH flag] Philippines (6) · [NG flag] Nigeria (5) · [IE flag] Ireland (2) · [Scotland flag] Scotland (1). Flags are the system's emoji flags; counts from the bundled list |
| Gender filter | Segmented | All · Female · Male |
| Section headers | List | Favorites · (no header for the recommended voices) · "{flag} {Country}" per accent group |
| Row | One line | {voice} {flag} {Female/Male} |
| Row, retired | Second line | No longer available |
| Star | Button | VoiceOver label "Favorite", value "On" or "Off" |
| `V-empty` | Filters match nothing | No male voices from Scotland yet. · button **Show all from Scotland** (generic: "No voices match." + **Show all voices**) |
| `V-footer` | AI tab, footer | Previews play from your phone and use no credits. |
| iPhone tab | All | Built words, unchanged |

**VoiceOver for an AI row:** label "{voice}, {accent} accent, {female/male}" (", favorite" when starred); the chosen one has Selected; hint "Chooses this voice." (Free: "Plays a preview."). Preview disc: "Play preview of {voice}" / "Stop preview of {voice}".

The flags are for sight only: every flag has its accent or country in text beside it or in its accessibility label.

---

## 6. Settings, Plan card

`pro-subscription` copy section 3's AI line becomes, with a small ring before it:

- Pro: "AI voice: {left} of 300 credits left. Refills {date}."
- Trial: "AI voice: {left} of 50 credits left in your trial."

---

## 7. Built or approved strings this changes

| Where | Built or approved | New | Why |
|---|---|---|---|
| Listen toolbar | Icon only, label "Voice" | The voice's name; the ring for Pro and trial | Who reads and what is left, always visible |
| Voice sheet | "Voice" with Female and Male only | Tabs AI voices · iPhone voices | One sheet for both |
| `pro-subscription` E6 "A natural AI voice" sheet and the "AI voice" PRO tag | Approved, not built | `B-free` and `V-free-band` | No PRO tag on Listen ([[open-questions]] Q2) |
| `pro-subscription` quota sheets ("This month's AI minutes are used") | Approved | `B-zero`, `N-credits-out*` | Credits, and a notice keeps the reader's place |
| `pro-subscription` "Apple's voices read any script." | Approved | "the iPhone voice" | One name for the free voices |
| `pro-subscription` Plan card "minutes" lines | Approved | Section 6 | Credits since 2026-12-16 |
| Get Pro's AI voice line | "30 minutes of new AI audio a month" | "300 credits of AI voice a month" (Get Pro is not redesigned here; the noun must match) | Credits |
| This folder's first round | One-time consent "It isn't kept.", minute lines, "Getting the next sentence…", hold bands | Removed | Replaced by the founder's decisions |

---

## 8. Words avoided on purpose

| Avoided | Used instead | Why |
|---|---|---|
| quota, minutes, seconds, characters | credits; "100 letters" in the popover | One unit, the founder's; "letters" is easier than "characters" at B1 |
| generate, synthesize, TTS | make, Regenerate (only for edits) | B1; "Regenerate" is the founder's word |
| Inworld, provider names | "our voice provider" | LIS-16: named on the Privacy page only |
| network error, 503 | "isn't available right now", "is off for now", "You're offline" | Say what it means for the reader |
| Upgrade, Unlock | Get Pro, Try 1 month free | The built Pro words |
| Oops, Something went wrong | A title that names what didn't happen | Brand: explain and give a next step |
| Recommended | (no label) | The founder |
| Apple voice | iPhone voice | Where it lives, not whose brand |
