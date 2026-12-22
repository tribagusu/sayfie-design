Where the AI voice lives in Sayfie, revised 2026-12-16 to the founder's decisions: the credits ring and the voice's name in Listen's toolbar, a voice bar in the dock, one confirmation sheet for every send, one voice sheet with AI and iPhone tabs (flags, favorites, recommended on top), and the voice kept per script.

# Listen AI voice - information architecture

Written by the ux-designer on 2026-12-16; revised the same day. Related: [[flows]], [[copy]], [[open-questions]]; `design/listen-dark/ux.md`, `design/listen-voice/spec.md`, `design/pro-subscription/flows.md`.

---

## 1. The map

```mermaid
flowchart TD
    SP[Script page] -->|Listen disc| L[Listen]
    TK[Takes page] -->|Listen disc| L
    L -->|toolbar: ring| PO[Credits popover]
    L -->|toolbar: voice name| VS[Voice sheet]
    L -->|voice bar: Make AI voice, Regenerate, Make the rest| CF[Confirmation sheet]
    L -->|voice bar, Free: Make AI voice| GP[Get Pro sheet, built]
    L -->|voice bar: Change voice| VS
    L -->|voice bar: Update payment| AP[Apple's payment settings]
    VS --> AI[Tab: AI voices]
    VS --> IP[Tab: iPhone voices, built picker]
    AI -->|choose a voice with missing audio| CF
    AI -->|accent button| AM[Accent menu: flag and country]
    AI -->|Free: Try 1 month free| GP
    CF -->|Change| AI
    IP -->|How to get Ava and Tom| VG[Voice guide, built]
    ST[Settings] --> PC[Plan card: credits line with ring]
```

Nothing new at the app's top level. The AI voice is a property of a script, made and heard in Listen.

---

## 2. Listen's new parts

| Part | Where | Who | What |
|---|---|---|---|
| **Credits ring** | Toolbar, before the voice name | Pro, trial | A 22 pt ring (fill = credits left of 300 or 50) and the number. Tap: popover. Always visible on Listen (the founder: credits left always shown) |
| **Voice name** | Toolbar, trailing | Everyone | The script's voice ("Zadie", "Samantha"). Tap: voice sheet |
| **Voice bar** | The dock's slot | Everyone, when there is something to do or report | One line of title, one of detail, and at most one button. States in [[copy]] section 2 |
| **Sentence marks** | Reading list | Pro, trial, Pro ended; only when the script's voice is AI | **Edited** (solid saffron rule), **New** and **Not made** (dashed white rule), each with its word above the sentence |

**Why the ring is in the toolbar, not the dock:** the dock's slot shows one thing at a time (the finished line, a paused note, progress), so a ring there would come and go. The toolbar is the one place always on screen. The back button's title shortens to "Back" when space is short, as iOS does.

**Why the voice bar is in the dock's slot:** it is where Listen already talks to the reader (paused notes, the finished line), right above Play, so "make it, or just play" sits next to Play. It takes no reading height when there is nothing to say.

---

## 3. One confirmation for every send

**Make AI voice**, **Make the rest**, **Regenerate** and choosing a new voice all open the same fitted sheet:

1. Title (what will be made).
2. The voice: preview disc, name, flag, gender, and **Change** (not on Regenerate, which keeps the voice).
3. The credits: the ring showing what is left and the part this uses; "Uses 14 credits. 36 left after this."
4. A line only for a new voice: "Zadie's audio stays on your phone, so going back to Zadie is free."
5. The consent sentence, always, in full (LIS-16).
6. The primary button (the reader's yes), then **Cancel**.

There is no "don't ask again": every send is a tap (the founder, 2026-12-16).

---

## 4. One voice sheet, two tabs

**One Voice sheet with a segmented control at the top: "AI voices" and "iPhone voices".** It opens on the tab of the script's voice.

| Option | For | Against |
|---|---|---|
| **A. One sheet, two tabs** (chosen) | One button, one question: "Who reads your script?". The iPhone picker is reused unchanged as a tab. The two kinds stay apart, which matters because one uses credits and the internet, the other is free and offline | The iPhone tab is one tap further for Pro (rare) |
| B. A mode toggle on Listen plus two pickers | Very visible; `pro-subscription` W6c | Costs reading height; a PRO tag on every Free visit (SAYFIE.md 9.3); two places to change one thing |
| C. One flat list of 178 voices | Simplest | Hides that iPhone voices are free and offline |

### The AI tab, top to bottom

1. **Credits line** with a small ring (Pro, trial): "232 of 300 credits left this month. Refills 12 January." Free: the Pro band instead.
2. **Filters:** the **accent button** (flag and country name, or "All accents") opening a menu, and **All / Female / Male** (segmented).
3. **Favorites**, with a "Favorites" header, only when the reader has starred a voice that matches the filters. My call on where favorites show (the coordinator suggested the top): a reader who stars a voice wants it first.
4. **The recommended voices**, with no header (the founder), only when they match the filters: Avery, Curtis, Josh, Simon, Timothy, Zadie, Zoe for now ([[open-questions]] Q7).
5. **Every voice by accent**, each group headed by its flag and name ("United Kingdom"), A to Z inside. A favorite or recommended voice also appears in its group.
6. **Footer:** "Previews play from your phone and use no credits." (the consent sentence lives in the confirmation, where it is a yes).

### A voice row

`[preview disc 44 pt]  Alistair  [UK flag]  Male  ...  [check]  [star 44 pt]`

- The **name, flag and gender sit on one line** (the founder). Gender is the word "Female" or "Male" in `camText2`. At large text sizes the gender wraps under the name.
- The **disc** plays or stops the bundled preview. The **star** marks a favorite (outline, or filled in saffron). The **row** chooses the voice (Pro and trial; it may open the confirmation) and plays the preview; for Free it only plays the preview.
- The **check** shows the script's voice.

### The accent menu

A system menu: "All accents", then each accent as **flag + country name + count**: United States (101), United Kingdom (31), Australia (13), India (10), Singapore (7), Philippines (6), Nigeria (5), Ireland (2), Scotland (1). Counts come from the bundled list. The country name is what the reader sees; VoiceOver still says the accent ("British accent"), since SAYFIE.md calls it an accent, never a language. "United Kingdom" next to "Scotland" is a naming question for the founder ([[open-questions]] Q12).

### The iPhone tab

The built picker, unchanged: Female and Male rows with Basic, Enhanced or Premium, the footer, How to get Ava and Tom, the pushed guide.

---

## 5. Where the voice is stored: per script

**Each script keeps its own voice; a new script starts with the voice chosen last** ([[open-questions]] Q1). With audio made only on a tap, a global voice can no longer spend by surprise, but per script still fits how the audio lives: a script's AI audio is in the voice it was made in, and LIS-17 talks about "the script's audio".

- The script's voice is either an iPhone voice or one AI voice. With an AI voice, sentences with audio in it play that audio; the rest read with the iPhone voice and are marked.
- Choosing an iPhone voice keeps all AI audio; choosing that AI voice again is free.
- Pro or trial starts: scripts whose voice was never chosen by hand get Zadie or Curtis (by the iPhone voice's gender), with nothing made ([[open-questions]] Q9).
- Pro ends: scripts keep their voice and audio; new scripts start with the iPhone voice.
- The sample script is Zadie for everyone, from the bundled audio.

---

## 6. Where the credits show

| Place | Who | What | When |
|---|---|---|---|
| **Listen toolbar** | Pro, trial | Ring and number ("232") | Always |
| **Credits popover** | Pro, trial | "232 of 300 credits left this month. Refills 12 January." and "1 credit = 100 letters of your script." | On tapping the ring |
| **AI tab, top** | Pro, trial | The same line with a small ring | Always |
| **Confirmation** | Pro, trial | The ring with the part this uses; "Uses 14 credits. 218 left after this." | Every send |
| **Settings, Plan card** | Pro, trial | "AI voice: 232 of 300 credits left. Refills 12 January." with a small ring | Always, once known |

**Where the number comes from:** `GET /v1/quota` when Listen or the voice sheet opens, then each voice answer (decisions 2026-12-16). Shown as whole credits rounded **down**; a job's cost is its characters divided by 100, rounded **up** ([[open-questions]] G10). Before any number is known (offline on first use): "Pro includes 300 credits a month." and no ring.

---

## 7. Labels

| Thing | Label | Why |
|---|---|---|
| Cloud voices | **AI voices** (tab), "AI voice" (sentences) | The founder's word |
| Apple's voices | **iPhone voices** (tab), "the iPhone voice" | Says where it lives; hints free and offline |
| The budget | **credits** | The founder's decision; one credit = 100 letters, said in the popover |
| Making audio | **Make AI voice**, **Make the rest**, **Regenerate**, "making" | Regenerate is the founder's word for an edit; "make" everywhere else is easier at B1 |
| Sentence marks | **Edited**, **New**, **Not made** | Each says why the sentence sounds different |
| Accent | flag + country name (menu, headers); "British accent" (VoiceOver) | The founder's picker look |
| Gender filter | **All / Female / Male** | As built |
| Favorites | **Favorites** (header), star | |

---

## 8. What changes in built or approved screens

| Screen | Change |
|---|---|
| Listen toolbar | The icon-only Voice button becomes the voice's name; the credits ring joins it for Pro and the trial |
| Listen dock slot | The voice bar (progress, notices, resting states) |
| Listen reading list | Sentence marks (Edited, New, Not made); an edited sentence highlights as a whole |
| Listen speed | AI voice 1x by default, iPhone voice 0.9x, until the reader changes it |
| Voice picker sheet | Becomes the iPhone tab; the sheet grows to the large detent for the AI tab |
| Split take | Plays the script's AI audio with the same rules; no making, no bands |
| Settings Plan card | Credits line with a small ring, in place of minutes |
| `pro-subscription` E6 door (W6c) and quota sheets | Replaced by the voice bar, the AI tab's band and the voice bar notices |
| Privacy page | Names the voice provider (Inworld) and what it may keep (LIS-16); out of this round, for Gilfoyle |
