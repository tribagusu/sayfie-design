CTO review of the Parts tab design (ux.md and spec.md with exports 00 to 12): accepted with the answers below; the build waits for the developer's approval of this design and of the four build rounds it proposes.

# Parts tab: CTO review

Reviewed 2026-10-15 by Gilfoyle. Related: [[brief]], [[ux]], [[spec]] (this folder), record 0051 (`sayfie-app/docs/decisions/0051-parts-and-take-numbers.md`), [[split-take-pencil spec]] (the editor sheet reused here).

Reviewed `ux.md` in full, `spec.md`'s structure, tokens, card, rows, Create and camera sections and open questions, and exports 01, 02, 03, 04, 05, 06, 08, 09b, 10 and 12 against the brief and the built page (`TakeView.swift`). Both designers followed the brief's twelve decisions and disagreed in writing where they had a reason, which is what I asked for. The two agree with each other on every point that both touched, including the brief's three questions.

## What is right

- The one confirmation rule (`ux.md` section 6): a question only when a recording made on this page would be deleted; everything else is one tap and undoable. That is the whole safety story of REV-12 in one sentence, and it matches point 6 of the record (undo is state against the original).
- The removed part named by its words, not its old number. Screen 3 shows why: after a removal the numbers shift and "Part 5 removed" would sit under a living Part 5.
- "Recorded again" instead of "Retaken", "All parts" instead of "As joined", "Edit words" and "Undo changes / Back as in Take 6" in the menu. Every change is a reason, not a taste.
- The card readout saying what plays ("All parts except 7 · 0:00") so the preview is never mistaken for the take.
- The Create sheet as the camera's Finish sheet with the Tight cuts toggle bound to the one setting, so the preview and the result are cut the same way.
- The one-part camera reusing the chrome as built, with "Part 3 of 7" where the pager was and nothing else new.
- Screen 12: the rows, marks and buttons scale to AX2 without losing the words, and the card stops pinning there.

## Answers

1. **Copy: `ux.md`'s table is the copy.** Every string in section 8 of `ux.md`, as drawn. Of its four disagreements I take three:
   - **Add a part in browse mode too:** yes. A bordered "Add a part" button after the last row, opening the Add a part sheet and appending the part; Move is hidden while the take has one part (nothing to move). Move mode keeps its own Add a part.
   - **A line under a Create disabled for no changes:** yes, "Change a part to create Take 6.1." A disabled button with no reason is the "is it broken?" moment, worse for our reader.
   - **The script note in the Edit part sheet:** yes, "Only this part changes. Your script stays as it is.", always shown. Point 11 of the record (a draft never follows the script) is invisible otherwise.
   - **After Create: the Parts tab stays**, with the card holding the whole new take, as drawn in 9b. Save and Share are one tab away, and the "Take 6.1 is ready" line tells the user where they are. If the walk shows people hunting for Share, switch to the Take tab; a one-line change.
2. **Pinning: the card only** (the ui-designer's version). The chips and the segmented control are used once per visit, the rows all the time; 395 pt of rows beats 280.
3. **The card cap (0.3 of the screen height) on both tabs of a take with parts, as drawn; the Full take page stays as it is.** One look everywhere would be cleaner, but the Full take page was walked and accepted in slice 4 for a feature this one does not change, and the full screen button is on the card for anyone who wants the video big. Medium confidence; the walk decides. (Weakest assumption: that a 268 pt letterboxed portrait card, about 150 pt of video width, still reads as "the take" on the Take tab. If not, the cap moves to the Parts tab only, animated.)
4. **The camera's reassurance note stays out.** The saffron button and its VoiceOver hint carry it (record 0055); the camera panel stays empty in one-part mode.
5. **The brief's three questions**, where both designers agree and so do I: thumbnails are a later round, low priority (the words find the part, a thumbnail shows a continuity break); Move is a reorder mode with Move up and Move down as VoiceOver actions on each row; Create does not ask every time, the Tight cuts toggle in the sheet is preset from the camera's setting, and the All parts preview is cut with the same setting.
6. **`ux.md`'s ten added decisions: all accepted**, including the card holding the new recording paused after Record again, the interrupted clip keeping the camera open with its notice, and the Take tab's "5 changes in Parts, not in a video yet" line.
7. **Open question 4 of `ux.md` (a clip cut by a crash): silence**, as the camera; the draft shows the part as the take had it, which is true.

## For Step 1 (the engineering notes, with my answers)

- The take page's title and summary pass `revision:` to `TakeLabel.name` (a bug today: Take 6.1's page would read "Take 6"). Ships with the chips.
- The app stays light only this round; screen 2b waits for a decision on dark mode as a whole (`SayfieApp` forces `.light`, a slice 1 decision).
- `recoverUnfinishedClips` applies the identical-draft rule to drafts at launch (not on a page load, so point 8 holds); the UI treats a 0-change draft as no changes either way.
- `SplitTakeView.close()` in one-part mode leaves straight away, never the Saved sheet.
- The preview needs a `pieces` variant that skips parts without a recording (`RevisionJoin.pieces` rightly throws for Create).
- `.menuOrder(.fixed)` on the row menu.
- Move mode's minus: a custom minus button with a Remove confirmation inside the row, as the prototype drew, so the word is "Remove" and nothing is written before Done; SwiftUI's edit-mode delete control says "Delete" and cannot be relabelled.
- Tight cuts has no Pro check in the camera today (SS-16 says Pro); Create follows the same setting and the gate belongs to the entitlement slice for both.
- The Free 9-minute limit across a draft: the one-part camera's clock starts from the other parts' kept length (as `elapsedBefore` does for a session), and Create refuses a Free draft over the limit with the camera's existing words. The exact gate is the entitlement slice's; this round carries the clock.
- The join over the page: Back, More and the edge swipe off while the overlay shows, and the same background-time protection the camera's Finish has.
- Delete take inside a family pops to the Takes list today; switching to the nearest sibling is a small follow-up, not this round.

## Build rounds proposed (the developer approves the split)

The design is one piece; the build is four rounds, one concept each, so the learning model holds:

1. **6a, the page:** the family chips, Take | Parts, the card cap and pinning, the rows with their states and marks, the header, the card playing a part or All parts (`TakePlayer.load(pieces:)`), the title with the revision. Read-only: no change can be made yet.
2. **6b, the changes:** the row menu, Edit words (the round 12 sheet), Record again's return into the row (the camera itself is 6d; until then the menu item is hidden), Remove and its lines, Undo changes, Undo all, Move mode with Add a part, the Take tab's changes line.
3. **6c, Create:** the Create bar and sheet, the joining overlay over the page, `RevisionJoin.create`, the switch in place to the new take, the failure alert.
4. **6d, Record again:** the one-part mode of the Split take camera (a route with the draft and the part), Record / Record again / Stop, the return to the Parts tab.

Each round gets its tests, its record section (0051) and its XR walk; 6a and 6b can be walked together if the developer prefers.

## Verify on the XR when built

The pinned card under a `List` in edit mode (spec engineering note 4: one List or `LazyVStack(pinnedViews:)`), the 268 pt card's legibility on the Take tab (answer 3), the menu opening upwards near the Create bar, and the one-part camera's Stop closing back with the part marked Recorded again.
