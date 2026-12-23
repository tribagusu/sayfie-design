CTO review of the Split take pencil and sentence editor: accepted with three answers below; the build waits for the developer's approval of this design (record 0056 proposed).

Reviewed 2026-10-14 by Gilfoyle, in the developer's absence. The pure edit, the store's one write and the camera model's preview and edit are built on `split-take-round-11` (they sit under this design and follow its rules); the pencil and the sheet are not built.

## Accepted

- The pencil on the box's inner side, 8 pt off and aligned to its top, moving into the box's empty top inset when the side has less than 52 pt; disabled while the shown sentence's clip is written; hidden while recording; "The script changed..." shown on the tap, not after typing.
- The sheet: Cancel, "Edit sentence" over "Sentence 4 of 12", Save; the field at least three lines; the sheet sized to its content above the keyboard so the box stays in sight; Return labelled done, saving when the words changed and closing when they did not.
- The notes from `previewEdit`, structure first, then the recording; the copy as tidied in the spec.
- The join warning as an alert with stacked buttons, naming the sentences by number; Discard as a confirmation dialog.
- After Save: the box shows the new words; a recorded sentence turns old words (yellow dot, the Old words panel, saffron Record again); the announcements as specified. "You said" limited to two lines.

## Answers to the open questions

1. **Which recording survives a join: the designer is right, and the rule is changed.** Forcing the edited sentence to keep its slot when its words join a neighbour deleted the neighbour's recording even when it covered most of the joined sentence, and even when the edited sentence had no recording. Now the edited sentence keeps its recording whatever the match only when its words stand alone or split; a join is left to the 60% rule, and the warning names the sentence whose recording goes (`lostRecordings` returns the sentence numbers). Pinned in `ScriptStoreEditSentenceTests` and `SplitTakeEditTests`.
2. **Light, as the other camera sheets.** Round 4's decision 12 made the camera's sheets light; one dark sheet among four light ones would read as a different place. Dark camera sheets for all of them is a fair proposal for its own small round; the developer decides.
3. **Swipe down with changes: the UIKit hook** (`presentationControllerDidAttemptToDismiss`), so a swipe asks the same Discard question as Cancel instead of bouncing silently.

## Noticed, for Step 1

- The Script screen's unsaved draft is left as it is by a pencil edit (record 0056, decision 5). The designer suggests applying the replacement to the draft too or saying on the Script screen that the script changed under it; I lean to the second, as a line on the draft banner, and ask the developer.

## Verify on the XR when built

The keyboard and alert appearance over the camera, the sheet rising with the keyboard, and Return in the vertical field not inserting a line break (spec, "Engineering notes").
