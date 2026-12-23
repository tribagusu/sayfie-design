Design for the Split take pencil round (SS-1, SCR-10): a pencil beside the sentence box opens a dark one-sentence editor sheet over the camera, whose notes say what the new words do to the script and the recording, with a warning before a join deletes a recording and a confirmation before changes are discarded.

# Split take pencil - spec for engineers

Related: [[split-take-walk-fixes spec]] (`design/split-take-walk-fixes/spec.md`, round 10, the camera as it is now), [[split-take-review spec]] (`design/split-take-review/spec.md`), [[split-take spec]] (`design/split-take/spec.md`, round 4, where the pencil's place was set), [[brand]] (`marketing/brand/brand.md`), `docs/SAYFIE.md` SS-1, SS-4, SCR-10. Code read for this design (nothing changed): `sayfie-app/Sayfie/Features/SplitTake/` (`SplitTakeView.swift`, `SplitTakeScript.swift`, `SplitTakeGuidance.swift`, `SplitTakeSheets.swift`, `SplitTakeControls.swift`, `SentenceDots.swift`), `Features/Recording/ScriptBox.swift`, `RecordingView.swift` (`recordingChromeButton`), `Features/Projects/ScriptForm.swift`, `SayfieCore/.../SentenceSplitter.swift`, `SentenceAlignment.swift`, `ScriptBoxMetrics.swift`, `FrontCameraSide.swift`, and the uncommitted contract another session is writing for this round (record 0056: `SayfieCore/.../SentenceEdit.swift`, `SplitTakeModel+Edit.swift`), which this spec follows.

CTO decisions of 2026-10-14 that this design implements (provisional, the founder confirms later): (1) this round is the Split take pencil and the one-sentence editor only, Full take's pencil is another round; (2) the editor is a dark sheet over the camera, "Edit sentence" / "Sentence 4 of 12", a multi-line field with the keyboard up, Cancel and Save, Save off when empty or unchanged, Return saves and pasted line breaks become spaces; (3) notes under the field, only those that apply; (4) a Save that deletes a neighbour's recording asks first; (5) Cancel or swipe down with changes asks "Discard your changes?"; (6) after Save a recorded sentence keeps its recording as old words; (7) the pencil stops Listen first.

## Files

| What | Path |
|---|---|
| Design file (pen.dev CLI, new, drawn from scratch; no other .pen was opened, copied or saved) | `design/split-take-pencil/split-take-pencil.pen` |
| Camera stand-in (a byte-for-byte copy of `design/split-take/images/camera-front.png`) | `images/camera-front.png` |
| 0. Parts: pencil placement (lens right, box widened, lens left) and the states of the pencil, Save and Return | `exports/00-parts.png` |
| 1. Camera ready on sentence 4 (recorded): pencil on the inner side of the box, [Play 4][Finish with 4 sentences], Record again saffron | `exports/01-camera-pencil.png` |
| 2. Editor sheet for sentence 4 (recorded), keyboard up, the recording note | `exports/02-editor.png` |
| 2b. The same in a light sheet, for comparison only (open question 2) | `exports/02b-editor-light-comparison.png` |
| 3. Words that make 2 sentences, their notes | `exports/03-editor-two-sentences.png` |
| 4. "Delete a recorded sentence?" over the sheet (sentence 5 recorded too) | `exports/04-join-warning.png` |
| 5. Camera after Save: new words, yellow dot, Old words panel, Record again saffron | `exports/05-after-save.png` |
| 6. "Discard your changes?" after Cancel with changes | `exports/06-discard.png` |
| 7. Editor sheet at accessibility text size AX2 | `exports/07-editor-ax.png` |
| 8. Lens on the left (iPhone 17e, 390 x 844): box on the left, pencil on its right | `exports/08-pencil-lens-left.png` |

### How to read the mockups

- Same conventions as rounds 9 and 10: 414 x 896 pt (iPhone XR, lens on the right), 2x PNGs, iOS 18 chrome, **Inter stands in for SF Pro, lucide icons for SF Symbols**. Inter is wider than SF, so SF fits a little more on each line.
- Screen 8 is drawn on the **iPhone 17e** (390 x 844), a real lens-left phone (`FrontCameraSide.lensLeft`), rather than an XR with Camera side set to Left; the rule is the same on both.
- The preview is the stand-in photo under the default Darkness (black 60%).
- **The box is drawn 4 lines tall** (186 pt, a size the user chose) so the whole sentence shows; the standard box is 3 lines (154 pt). Nothing in this round depends on the box size except the "box widened" rule in section 1.
- The panel buttons are drawn neutral, as in rounds 9 and 10; the build keeps its bordered style with the accent tint.
- The keyboard is a drawing of the system keyboard (dark, QuickType bar, 346 pt on the XR). Its key colours are approximate; the build gets the real one.

---

## Tokens

Nothing new. Everything is an existing system or Sayfie token.

| Role | SwiftUI | Drawn as (dark) |
|---|---|---|
| Pencil circle | `recordingChromeButton()` (black 35% circle, 44 pt, `.title2` white symbol) | #000000 at 35% |
| Sheet background | system sheet background, dark, elevated | #1C1C1E |
| Field background | `Color(.secondarySystemBackground)`, dark, elevated | #2C2C2E |
| Field text | `.primary`, `.body` | #FFFFFF, 17/22 |
| Notes | `.secondary`, `.footnote` | #EBEBF5 at 60%, 13/18 |
| Cancel, Save, cursor, Return key | `.tint` (system blue; `AccentColor` has no value) | #0A84FF |
| Save off | the system's disabled toolbar button | #EBEBF5 at 30% |
| Destructive button | `role: .destructive` | #FF453A |
| Old words dot and panel title | `.yellow` (as built) | #FFD60A |
| Record again | `Color.recordAgain` (as built, record 0055) | #F0B449 |

| Text style | Where | Size at default (AX2) |
|---|---|---|
| `.headline` | Sheet title "Edit sentence" | 17 semibold (stays 17, see Dynamic Type) |
| `.footnote` | Sheet subtitle "Sentence 4 of 12" | 13 (stays 13) |
| `.body` | Field, Cancel, Save | 17 (field 33; Cancel and Save stay 17) |
| `.footnote` | Notes | 13 (27) |

---

## 1. The pencil (screens 1, 5, 8 and the parts board)

### Look and place

- `Button("Edit sentence", systemImage: "pencil")` with `.recordingChromeButton()`: a 44 pt black 35% circle with the white `pencil` symbol, the same as Close, the microphone and the gear.
- **Top edge level with the box top, 8 pt from the box on its inner side** (the side away from the lens, `FrontCameraSide`):

| Phone | Box | Pencil |
|---|---|---|
| XR, lens right (screens 1, 5) | x 143 to 398, y 120 | **x 91 to 135, y 120 to 164** |
| 17e, lens left (screen 8) | x 16 to 255, y 123 | **x 263 to 307, y 123 to 167** |

- Build it as an overlay on the box, aligned to the box's top inner corner and offset outwards by 52 pt (44 + 8), so it follows the box when the user resizes it and when the side changes.
- **Box widened (parts board, tile B):** when the region leaves less than 52 pt beside the box (`region.width - box.width < 52`), the pencil moves **inside** the box, into the empty 44 pt top inset (`ScriptBoxMetrics.topInset`) at the inner corner, 4 pt from the inner edge and 2 pt from the top. The text starts below the inset, so nothing is covered while the box is at its start. Without this rule a box made full width (it can be, up to the region) pushes the pencil off the screen.

### States

| State | Pencil |
|---|---|
| Ready, paused, saved, old words, listening | Enabled |
| The shown sentence's clip is still being written (`pendingClip?.sentenceIndex == currentIndex`, under a second; the same rule as Play N) | Disabled, 35% opacity |
| Recording | Hidden: opacity 0 and disabled, keeps its place, out of the VoiceOver order (as Close) |
| Joining, the player open, the camera failed (no box) | Not shown, with the rest of the chrome |
| The script changed since the camera opened (`isInStep` false, record 0056) | Enabled, but a tap shows the notice line "The script changed. Close the camera and open it again." (`SplitTakeCopy.scriptChanged`) instead of the sheet, so nobody types a sentence that Save then refuses |

- **Listen playing:** tapping the pencil stops the voice (`stopListening()`), then opens the sheet in the same tap.
- The sheet covers the main button, so nothing can start recording while it is open. The camera keeps running behind it.

---

## 2. The editor sheet (screens 2, 3, 7)

### Structure

```
sheet (dark, height = its content, sits on the keyboard)
├─ grabber 36 x 5, 5 from the top
├─ bar 56: Cancel (leading) · "Edit sentence" / "Sentence 4 of 12" (centre) · Save (trailing, bold)
├─ 8
├─ field: 16 side margins, radius 12, padding 11 / 14, min 3 lines, grows to 6, then scrolls
├─ 8
├─ notes: aligned with the field's text (x 30), 6 apart, only those that apply
└─ 16
keyboard (system, dark, QuickType bar, Return key "done")
```

- In SwiftUI: a `NavigationStack` with `.toolbar` (`.cancellationAction` Cancel, `.confirmationAction` Save, `.principal` the title and subtitle in a `VStack(spacing: 1)`), `.navigationBarTitleDisplayMode(.inline)`, and the field and notes in a `ScrollView` so they scroll under the fixed bar when they outgrow the room.
- **Height:** `.presentationDetents([.height(contentHeight)])`, measured with `onGeometryChange` the way `SplitTakeSavedSheet` already does, with `.presentationDragIndicator(.visible)`. With the keyboard up the sheet sits directly on it; the camera stays visible, dimmed by the system, above it.
- **Focus:** the field is focused on appear (`@FocusState`), so the keyboard is up at once with the cursor at the end of the sentence.

### Measurements (XR, drawn)

| | Screen 2 | Screen 3 | Screen 7 (AX2) |
|---|---|---|---|
| Keyboard | y 550 to 896 | 550 to 896 | 550 to 896 |
| Sheet top | **338** (content 212) | 314 (236) | 221 (329) |
| Field | 402 to 490 (88: 3 lines of 22 + 22) | 378 to 466 | 285 to 427 (142: 3 lines of 40 + 22) |
| Notes | 498 to 534 (one note, 2 lines) | 474 to 534 (two notes) | 435 to 534 (one note, 3 lines) |

- With the keyboard down (screens 4 and 6, while an alert or dialog is up) the sheet sits on the bottom safe area: top 626 (screen 4) and 650 (screen 6).

### The field

- `TextField("Sentence", text: $draft, axis: .vertical)`, `.lineLimit(3...6)`, `.font(.body)`, `.submitLabel(.done)`, autocapitalisation `.sentences` and autocorrection on (the system defaults), placeholder never shown in practice (Save is off when empty).
- **Return never makes a line break. It saves.** A line break arriving any other way (paste, dictation) becomes a space. Implement it in the binding's setter, whatever the field type: if the change is exactly one `\n` inserted at the cursor, treat it as Return; otherwise replace every line break with a space. A vertical `TextField` may insert the newline before `onSubmit` fires; verify on the XR and fall back to a `UITextView` with a `shouldChangeTextIn` delegate if it does.
- **Return:** with changes, the same as Save; with nothing changed, it closes the sheet (as Cancel without changes); with an empty field, it does nothing.
- **Normalising** (for "changed" and for Save): `SentenceEdit.cleaned` (every run of whitespace, line breaks included, becomes one space; the ends are trimmed). Case and punctuation are the user's, except the end mark below.
- **End mark:** when the new words end without `.`, `!`, `?` or `…`, Save adds the old sentence's end mark (`SentenceEdit.apply`, record 0056), so a forgotten full stop never runs into the next sentence. No note is needed; the box shows it after Save.

### Save on or off

| Draft | Save |
|---|---|
| Empty after trimming | Off |
| The same as the sentence after normalising | Off |
| Anything else, a comma included | On |

---

## 3. The notes (what the new words do)

The notes are computed live from the draft, the same way Save will apply it, so they never promise something Save does not do.

**How to compute:** `previewEdit(draft)` (record 0056) gives `SentenceEdit.Result`: `madeSentences` (how many new sentences the words reach into), `landed` (the new index of the first) and `absorbed` (the other old sentences joined in; an index above i means the next, below i the one before). `SentenceAlignment.align(sentences, to: result.sentences, keeping: [i: landed])` (the CTO's rule, see open question 1) says where sentence i's recording goes and which other recordings are dropped. The join reason: fewer than 3 words in the cleaned draft is "fewer than 3 words"; otherwise a first letter in lower case is "capital letter".

### Structure note (first)

| When | Note |
|---|---|
| The draft makes 2 or more sentences | **These words make 2 sentences.** (the count) |
| It joins the next sentence because it has fewer than 3 words | **With fewer than 3 words, this joins the next sentence.** |
| It joins the sentence before (fewer than 3 words and the last in its paragraph) | **With fewer than 3 words, this joins the sentence before.** |
| It joins the sentence before because it starts with a small letter | **Without a capital letter at the start, this joins the sentence before.** |
| It stays one sentence | (none) |

- A sentence alone in its paragraph never joins (the splitter merges only inside a paragraph), so a short heading line gets no note.
- A missing full stop never joins, because Save adds the end mark (section 2).

### Recording note (second, only if sentence i has a recording)

| When | Note |
|---|---|
| The recording's words differ from the new sentence it stays with, one sentence or joined | **Your recording keeps its old words until you record it again or keep it.** |
| The same, and the draft makes 2 or more sentences | **Your recording stays with the first one and keeps its old words until you record it again or keep it.** |
| The words match (`SentenceAlignment.sameWords`, case and punctuation ignored) and the draft makes 2 or more sentences | **Your recording stays with the first one.** |
| The words match, and the sentence had old words before (the user wrote back what they said) | **These are the words you recorded.** |
| The words match otherwise (a punctuation or case fix) | (none: the recording stays saved, green) |
| The draft is unchanged | (none) |

- The notes appear on the first keystroke that changes what they say, under a default animation (none with Reduce Motion), and the sheet's measured height follows.

---

## 4. Save and what the camera shows after it (screen 5)

1. If the alignment drops a recording other than sentence i's (`lostRecordings(in:) > 0`), show the join warning (section 5) first.
2. Write the script (the same store write as the Script screen's Save) and lay the open session out again with the kept pairing, in one main-actor turn, so the box, the dots, the pager and the panel change together. Close the sheet.
3. The box shows the new words from their start.

| Outcome | Box shows | Pager | Dot of the shown sentence | Panel | Main button |
|---|---|---|---|---|---|
| Not recorded, one sentence | the new words, same index | unchanged | unchanged | unchanged | unchanged (Record or Resume, red) |
| Recorded, words differ (screen 5) | the new words | "Sentence 4 of 12" | **yellow** (old words), wide | **Old words**: title, note, "You said", [Play 4][Keep it] / [Finish with 4 sentences] | **Record again, saffron** (as built: the shown sentence has a clip) |
| Recorded, only punctuation or case changed | the new words | unchanged | green | unchanged | Record again, saffron |
| Split into N | the first of the N, same index | "Sentence 4 of 13" | by the recording rule above; the new ones grey | by the state of sentence 4 | by the state of sentence 4 |
| Joined the next | the joined sentence, same index | "Sentence 4 of 11" | by where the recording went | by its state | by its state |
| Joined the sentence before | the joined sentence, **index i - 1** | "Sentence 3 of 11" | | | |

- **"You said" is limited to 2 lines** in the Old words panel (`lineLimit(2)`, tail truncation), as the round 10 review asked of this round; the full words stay in its VoiceOver label and in the player. Screen 5's quote fits on one line, so the panel is 242 pt (y 494 to 736).
- The saved panel's "Sentence N is saved" follows the alignment; if its sentence is gone, it falls back to the panel the shown sentence calls for.
- Old words, Keep it, Play and Record again then work exactly as built (records 0050, 0054, 0055).

---

## 5. Join warning (screen 4)

A system `.alert`, shown when Save would delete a recording because the new words join another sentence.

| Part | Copy |
|---|---|
| Title | **Delete a recorded sentence?** |
| Message, joins the next, too few words | **With these words, sentence 4 joins sentence 5, so the recording of sentence 5 is deleted. A few more words keep it a sentence of its own.** |
| Message, joins the one before, too few words | With these words, sentence 4 joins sentence 3, so the recording of sentence 3 is deleted. A few more words keep it a sentence of its own. |
| Message, joins the one before, small letter | With these words, sentence 4 joins sentence 3, so the recording of sentence 3 is deleted. A capital letter at the start keeps it a sentence of its own. |
| Destructive button | **Save and delete** (`role: .destructive`): saves, deletes that recording, closes the sheet |
| Cancel button | **Keep editing** (`role: .cancel`): back to the field, keyboard up, the draft as it was |

- The numbers make the message concrete (the user knows them from the pager); the brief's wording was "this sentence joins the next one, so that sentence's recording is deleted". `lostRecordings(in:)` returns a count today; naming the sentence needs the dropped indices (the `absorbed` entries whose recording is dropped). With more than one: "...joins sentences 3 and 5, so their recordings are deleted."
- Drawn stacked: "Save and delete" nearly fills its half of a side-by-side alert, so iOS stacks the two, cancel at the bottom.
- The keyboard goes down while the alert is up and comes back on Keep editing (system behaviour).
- Return, when it means Save, goes through this alert too.

## 6. Discard your changes? (screen 6)

- **Cancel with changes** (Save on, or any difference after normalising) shows a `.confirmationDialog` (an action sheet at the bottom, like `SplitTakeSavedSheet`'s delete):

| Part | Copy |
|---|---|
| Title (visible) | **Discard your changes?** |
| Destructive | **Discard**: closes the sheet, nothing is written |
| Cancel | **Keep editing**: back to the field, keyboard up |

- **Cancel without changes** closes at once.
- **Swipe down with changes** must ask the same question. `.interactiveDismissDisabled(hasChanges)` stops the swipe but SwiftUI gives no callback, so the dialog needs UIKit's `presentationControllerDidAttemptToDismiss` (see open question 3). Swipe down without changes closes.
- Leaving the app with the sheet open keeps the sheet and the draft; nothing is written until Save.

---

## Accessibility

### VoiceOver

| Element | Label | Hint / traits |
|---|---|---|
| Pencil | Edit sentence | "Changes the words of this sentence." |
| Sheet title and subtitle | "Edit sentence, Sentence 4 of 12" (one element) | header |
| Cancel | Cancel | |
| Save | Save | dimmed while off (system) |
| Field | Sentence 4 | its value is the text; editing |
| Each note | its text | static text, after the field |

- **Order on the camera** (unchanged from round 4): top row, box, **pencil**, pager, dots, guidance, knob, Flip, main button, Listen.
- **Order in the sheet:** Cancel, title, Save, field, notes. Focus starts in the field with the keyboard up.
- **Live notes:** when the structure note changes (a count, a join), announce it once typing has paused for about 1 s (`AccessibilityNotification.Announcement`), so a VoiceOver user hears "These words make 2 sentences." without leaving the field. The recording note is not announced while typing; it is read with the notes.
- **After Save:** "Sentence 4 changed." Add "Its recording has the old words." when the dot turns yellow, and "13 sentences now." when the count changes. Joined into the sentence before, it names the resulting sentence: "Sentence 3 changed. 11 sentences now." Focus returns to the pencil.
- The alert and the confirmation dialog are system elements and read as they are.

### Dynamic Type (screen 7)

- The field (`.body`) and the notes (`.footnote`) scale to every size; the field keeps its 3-line minimum (142 pt at AX2).
- The bar items (Cancel, Save, the title and subtitle) stay at their default size, as the system's bar items do; cap the custom principal view with `.dynamicTypeSize(...DynamicTypeSize.large)` and give it `.accessibilityShowsLargeContentViewer()`, so a long press shows it large. Cancel and Save stay where the thumb expects them at every size.
- At AX2 on the XR the sheet is 329 pt and fits above the keyboard (top 221). From about AX4 the content reaches the top limit and scrolls under the fixed bar; nothing is cut off.
- The pencil symbol stays its built size (as all chrome symbols).

### Other settings

- **Reduce Motion:** system sheet transitions; the notes appear without animation.
- **Increase Contrast / Reduce Transparency:** system colours and materials adapt; nothing custom.
- **Touch targets:** pencil 44 x 44; Cancel and Save are bar buttons (44 pt tall); keyboard and alerts are system.
- **Colour is never the only signal:** every note is words; old words keep the yellow dot, the panel title and its icon.

---

## Responsive behaviour

- **Lens side:** the pencil is always on the inner side of the box (screens 1 and 8, parts board A and C). The resize handle is at the inner bottom corner on both sides (as built).
- **Box widened:** the inside rule (section 1).
- **iPhone 17e (390 x 844):** screen 8. The sheet has the same structure; the field is 358 pt wide, the notes 330.
- **iPhone SE (375 x 667):** keyboard about 260 pt, about 390 pt left above it; the default sheet (about 212 pt) fits, accessibility sizes scroll sooner.
- **Landscape:** not designed (TEL-12 is P1).

## Complete copy

| Where | Text |
|---|---|
| Pencil (VoiceOver) | Edit sentence / Changes the words of this sentence. |
| Sheet title | Edit sentence |
| Sheet subtitle | Sentence 4 of 12 (`SplitTakeCopy.pager`) |
| Bar | Cancel, Save |
| Return key | done (`.submitLabel(.done)`) |
| Notes | the tables in section 3 |
| Join warning | section 5 |
| Discard | Discard your changes? / Discard / Keep editing |
| Announcements | Sentence 4 changed. / Its recording has the old words. / 13 sentences now. / and the live structure notes |

New copy goes in `SplitTakeCopy` with the rest of Split take's strings.

---

## Engineering notes (verify on the XR)

1. **Dark sheet.** The app runs `.preferredColorScheme(.light)` at the root, and the chrome's `.environment(\.colorScheme, .dark)` does not reach a sheet presented from `SplitTakeView`. Scope dark to the sheet's own content and check on the XR that the background, the field, the keyboard, the alert and the confirmation dialog all come out dark. If the keyboard stays light, set the text view's `keyboardAppearance`; if that is not reachable, see open question 2.
2. **Sheet on the keyboard.** A `.height` detent sheet should ride up on the keyboard and keep its height. If on iOS 18 it jumps to the large detent instead, the design still holds (the field and notes at the top, more camera hidden); say so on the walk.
3. **Return in a vertical field** (section 2).
4. **One write, one layout.** The script write and the session's layout happen together, so the box never shows the new words with the old dots.

---

## Decisions in this design

1. **The pencil is an overlay on the box**, 8 pt outside on the inner side, and moves inside the box's empty top inset when there is no room beside it.
2. **The editor is a system-built sheet**: Cancel, title with subtitle, and Save in the bar (the iOS edit pattern), sized to its content and sitting on the keyboard, so the camera and the box stay visible above it.
3. **The field uses body text with a 3-line minimum**, like the Script screen's editor.
4. **Notes come from running the real splitter and the real alignment** on the draft, in two kinds (structure first, then the recording), each in plain words.
5. **Copy refined from the brief:** "With fewer than 3 words, this joins the next sentence." (and its "sentence before" form), the merged "stays with the first one and keeps its old words" line, and sentence numbers in the join warning.
6. **The join warning is an alert, the discard question an action sheet**: the first needs its message read before a deletion; the second is iOS's usual "discard edits" pattern.
7. **"You said" limited to 2 lines** in the Old words panel.
8. **The pencil checks `isInStep` on tap**, not at Save, so the "script changed" notice comes before any typing.

## Open questions

1. **Which recording survives a join.** The brief keeps sentence 4's recording and deletes sentence 5's (the kept pairing). But after "By hand." joins "Then we roast them slowly, for about twelve minutes.", sentence 5's recording says almost all of the joined sentence (about 80% of its words) and sentence 4's almost none; SS-1's own 60% rule would keep sentence 5's. And if only sentence 5 was recorded, the kept pairing deletes it even though sentence 4 had nothing to keep. **I recommend: keep the pairing when the edited sentence stays on its own or splits, and let the normal alignment decide when it joins.** The warning then appears only when both had recordings, and reads: "With these words, sentence 4 joins sentence 5. Sentence 5 keeps its recording, and the recording of sentence 4 is deleted. A few more words keep it a sentence of its own." Your call, CTO.
2. **Dark or light sheet.** Fact: the four camera sheets built today (Finish, Saved, explainer, camera settings) are light, by round 4's decision 12 (`design/split-take/spec.md`), so a dark editor would be the only dark sheet over the camera. Screen 2b shows the light version. I recommend dark, and moving the other four camera sheets to dark in the same build round for one look over the camera; if that is out of scope, light now, for consistency.
3. **Swipe down with changes.** Asking needs a small UIKit hook (`UIAdaptivePresentationControllerDelegate.presentationControllerDidAttemptToDismiss`). The alternative is a sheet that silently refuses the swipe while there are changes, with only Cancel asking. I recommend the hook.

## Noticed while designing (not changed)

- **The Script screen's draft (SCR-2).** If the project has unsaved edits kept as a draft on the Script screen, the pencil writes the saved script and the draft is then built on old text. Worth a rule before the build: apply the same sentence replacement to the draft, or tell the user on the Script screen that the script changed under the draft.
- **Sentence numbers in the brief's alert** were generic; I numbered them because the pager and dots already teach the numbers.
- The contract being written for this round (record 0056, uncommitted when I looked) already adds the end mark and collapses whitespace, which I had first drawn up as an open question; the spec follows it. I read it only and changed nothing in `repo/`.
