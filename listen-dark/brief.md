CTO brief for theme round 5: Listen, its voice picker and voice guide, and the Split take camera's sentence editor drawn on the Edit scale, the last pages off it; Settings hidden until slice 12.

# Listen dark: design brief

Written by Gilfoyle (CTO) on 2026-10-17 for the design team (ux-designer, ui-designer). The scope is the founder's, decided in grill mode (`eng/decisions.md`, "2026-10-17: Theme round 5's scope"). The design is what the build follows once the founder approves it. **Design only: nothing in `repo/` changes.** Write everything in `design/listen-dark/`.

## Read first

- **The scope decision** (`eng/decisions.md`, 2026-10-17, "Theme round 5's scope") and the direction it serves ("2026-10-16: Black and saffron, the whole app").
- **The surfaces, tokens and component scale** are the Edit page's: `design/edit-page/spec.md` ("Surfaces and tokens", "The component scale"). **Radii changed since:** 8 pt on everything 24 pt or taller, 4 on marks, 6 on pictures inside a card, round only for discs and dots (record 0063 concept 6 in `repo/sayfie-app/docs/decisions/0063-the-whole-app-dark.md`). Do not invent a colour; every pair you use is measured there or you measure it and list it.
- **The approved and built dark pages, your models:** `design/projects-dark/spec.md`, `ux.md`, `cto-review.md` (the Script page's body in variant D, Jakarta Regular 17 `camText2` on a 27.4 pt line; the `NoticeBand`; the fitted dark sheets; `EditButtonStyle`'s primary, secondary, destructive outline and the new `.text` role) and `design/takes-dark/`. Built screens on the XR: `design/projects-dark/verify/*.png` (the `script-*`, `primer-*`, `discard-*`, `radius-*` files are the newest).
- **Listen's voice setup as designed before** (system components): `design/listen-voice/spec.md` and its `exports/`.
- **The screens of this round as they are today**, read, do not change:
  - `repo/sayfie-app/Sayfie/Listen/ListenView.swift`: each sentence a button in SF `title2` with 6 pt line spacing; sentences already read dimmed to `.secondary`; the spoken word on a 30% saffron band; the paused note; when finished "Now say it in your own voice." with a Record button; the dock (previous sentence, a large play or pause, next sentence; Replay sentence; an iOS segmented speed control 0.75x, 0.9x, 1x) on the system bar material; the basic-voice notice line with "How to get the voice"; the voice button (`person.wave.2`) in the bar.
  - `VoicePickerSheet.swift`, `VoiceGuideSheet.swift` (same folder), `repo/sayfie-app/Sayfie/Features/SplitTake/SentenceEditorSheet.swift` (one sentence in a vertical `TextField` on the system's grouped background, from the pencil on the Split take camera).
  - Screenshots: `design/projects-dark/verify/root-xr-6-listen.png` (the XR) and `root-sim-1-listen.png` (iOS 27).
- Conventions of earlier rounds: 414 x 896 pt (iPhone XR), 2x PNGs (828 x 1792), iOS 18 chrome, a board as `exports/00-*.png`, `spec.md` for engineers. The copy stays exactly what the app has today unless you say what changes and why.
- **Pencil files:** create a **new** file, `design/listen-dark/listen-dark.pen`. Never open, copy or edit any other `.pen` file (editing a copy once changed its original); take the other rounds from their exports and specs.

## What the user is doing

- **Listen**: a non-native speaker hears their own script in a natural English voice before recording it, follows the words as they are spoken, replays a sentence, slows down, then taps Record. They look at the text, not the controls, for minutes at a time.
- **The voice picker**: choose the voice and hear a sample. **The voice guide**: the steps to download a natural (Enhanced) voice in iOS Settings, shown when only a basic voice is installed.
- **The sentence editor**: on the Split take camera, fix one sentence's words without leaving the camera (the pencil), then save.

## Decisions (the founder's, not open)

1. **Listen keeps its layout and flow**: the sentence list, the dock, the notices, the voice button. This round changes its skin to the Edit scale: the script in Jakarta, the karaoke highlight in saffron, the dock on `camBg`, a dark speed control from our button family.
2. **The voice picker, the voice guide and the sentence editor** are drawn in this round; **the camera's gear sheets are not** (they keep the camera family's blue `camTint`, record 0056).
3. **Settings is hidden until slice 12**: draw the Projects bar without the gear (only "+" remains), and nothing for Settings.
4. Every page black; sheets and panels `camBg`; faces `camControl`; text `camText`, `camText2`; `camLine` hairlines; `accent` for what can be pressed; `accentInk` on saffron; red only as text or an outline. No light mode.
5. Accessibility unchanged or better: AA on every pair (list them), 44 pt targets, Dynamic Type to AX5 with the layouts named, VoiceOver as today or better.

## The usability review first (ux-designer)

Before the skin, a short review of Listen and its sheets **as built**, against the flow a learner has (open Listen from Takes, play, follow, replay, change speed, change voice, finish, Record). Rank what you find by severity and say for each whether it is **skin** (this round fixes it) or **flow** (I take it to the founder as a separate decision; do not design it into this round).

## Deliverables

- **ux-designer**: `design/listen-dark/ux.md`: the review above; the state inventory (idle at the top, playing mid-sentence, paused by a call or the screen, finished with Record, the basic-voice notice, a voice downloading, the picker with a sample playing, the guide missing and ready, the sentence editor empty, edited, too long if that exists); the words (unchanged unless you say why); VoiceOver; the AX5 layouts.
- **ui-designer**: `design/listen-dark/listen-dark.pen` (new) and `exports/`: 00 the board (the reading text in its states, the karaoke word, the dock and the speed control, the notice line, the sheets' parts); 01 Listen at rest; 02 playing mid-sentence with a dimmed sentence above; 03 finished with Record; 04 with the basic-voice notice; 05 the voice picker; 06 the voice guide, missing and ready; 07 the sentence editor over the Split take camera; 08 Projects' bar without the gear; 09 AX5 for Listen, the picker and the sentence editor. `design/listen-dark/spec.md` with every measure, token, pair and AX5 layout.
- Both: end with a short summary, the file paths and your open questions. Read each other's file mid-round and align where you can; where you differ, say so in a table.

## Open questions I want your view on

1. **The reading text.** Today it is SF 22 (`title2`) because the learner follows it at arm's length while listening; the Script page reads at Jakarta 17 (variant D). Keep a larger reading size in Jakarta (a `reading` style at 22 existed and retired unused in round 4; it can return), or the Script page's 17 so the script looks the same in both places? Which colours for the sentence being read, the ones already read and the ones ahead, measured?
2. **The spoken word.** A saffron band behind the word (today 30%, measure it against white text), saffron text, or an underline? It moves several times a second; it must be easy to follow and must not flicker the line height.
3. **The dock.** The play control: the white disc the paper theme decided for Listen, our `DiscButtonStyle` (a 44 pt `camControl` disc), or a saffron primary disc? The speed control: a dark segmented control in our family (draw it once, it may serve elsewhere), or three small buttons? Where does Replay sentence sit?
4. **The finished state.** "Now say it in your own voice." and Record: a saffron `EditButtonStyle` primary, in the list or in the dock?
5. **The voice notice.** A `NoticeBand` like the Script page's restored note, or a line in the dock as today?
6. **The sentence editor.** The Script page's form for one sentence in a fitted dark sheet with a bar (Cancel, the title, Save), over the camera: does the camera stay visible behind it, and what does the keyboard leave of the sheet on the XR?
