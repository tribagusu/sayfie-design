Split take sessions design: the CTO's review and answers to the designer's open questions (Gilfoyle, 2026-10-14).

# Split take sessions: CTO review

Related: [[spec]] (this folder), [[split-take spec]] (`design/split-take/spec.md`), record 0050.

Reviewed `exports/00` to `06` and `spec.md` against the built Takes page (`TakesView.swift`),
the built Projects list (`ProjectListView.swift`, which already shows "1 unfinished take") and
the Split take camera. Verdict: accepted as the basis for Split take round 6, with the answers
below as my recommendations. The developer decides; nothing is built before their review.

## What is right

- The session row is a sibling of the take row (same type, insets and secondary detail), so
  the page reads as one list; the pill says the action ("Carry on"), which is the user's
  actual problem.
- "Split take in progress" never collides with "Unfinished take", which already means a
  take cut by a crash.
- The Close sheet says the one reassuring fact ("Your 4 sentences are saved") and where to
  find them, and never offers a "Save" that would suggest they are not.
- The delete dialog follows the take's as-built dialog, so the page's two dialogs sound alike.

## Answers to the open questions (recommendations)

1. **The dock keeps "Split take"** for the walk; it becomes "New Split take" while sessions
   exist only if the walk shows people starting new sessions by mistake.
2. **Yes to the Projects mark** ("2 Split takes in progress"): one footnote line in the
   as-built pattern, and it answers "not visible anywhere" at the level where the app opens.
3. **Keep the empty-state hint** ("Carry on, then tap Finish to make your first take.").
4. **The as-built delete message** ("This deletes the 4 sentences you recorded (18 MB).").
5. **"Close camera" without a "Keep recording" button is enough:** swiping the sheet down
   returns to the camera, and the sheet is not destructive.
6. **"· 12 October" without "on"** in the row, as drawn.
7. **The session is created at the first Record**, not as the camera opens: an empty session
   never reaches the store in the normal path. Two edge cases still leave one, so both are
   handled in the store, not in the UI: a first clip dropped as too short (the camera's Close
   deletes a session with no complete clip silently) and a crash during the first clip
   (`recoverUnfinishedClips` removes the clip at launch, then deletes in-progress sessions
   left with no clip).
8. **No limit** on sessions per script in release 1; the Storage screen (slice 12) surfaces
   sessions untouched for 30 days (STO-3).
9. **"Touched" = a clip completed, Keep it, or a move between sentences**, as specified;
   opening and closing the camera does not reorder the list.
10. **No Finish in the Close sheet:** the camera's panel already shows Finish prominently.

## For the build (Split take round 6)

- `Route.splitTake(UUID)` becomes `.splitTake(script: UUID, session: UUID?)`; the dock passes
  `nil` (a new session at the first Record), a row passes its session.
- Removed: `SplitTakeCarryOnSheet`, `offersCarryOn`, `carryOn()`, `startAgain()`, the
  carry-on and start-again strings in `SplitTakeCopy`, the "Carry on" section of
  `design/split-take/spec.md` and its decision 10.
- `SentenceDots` gets a summary form (no wide dot, no inner padding), the 30-dot window
  centred on the session's sentence for long scripts.
- SAYFIE.md SS-9 and record 0050 are amended in the round.
