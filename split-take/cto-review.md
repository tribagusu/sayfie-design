# Split take design: CTO review (Gilfoyle, 2026-10-14)

Reviewed `exports/01` to `10` and `spec.md` against SAYFIE.md 8.4 and the built camera chrome.
Verdict: accepted as the basis for the screen round (record 0050), with the answers below as
my recommendations. The developer decides; the build waits for their review.

## What is right

- The chrome is Full take's, so a reader who knows one camera knows the other (TEL-1).
- The caption under the main button (Record, Pause, Resume, Record again) is the one addition
  the Full take button does not have, and it earns its place: one symbol means four things here.
- The guidance panel after Pause ("Sentence 4 is saved. Breathe, then carry on." with Redo and
  Finish) says the one thing a beginner needs to hear.
- The Finish sheet names both the sentences not recorded and the old words (hole S1 closed
  in the design), with the join count in the button.

## Answers to the open questions (recommendations)

1. **No countdown before a sentence.** The gate holds the text and the trim cuts the silence;
   a countdown would be waited through twelve times. Keep Full take's countdown for Full take.
2. **Full take's button stays without a caption** for now; one symbol, one meaning there.
3. **"Saved"**, as designed.
4. **The box keeps Full take's size** (SS-5); long sentences scroll at the pace.
5. **The sentence editor and the "Delete a recorded sentence?" warning are a later small
   round**, after the screen is walked; the pencil can open the script editor (SCR-10) first.
6. **Yes:** `ScriptStore.keepWords(of:)` joins record 0048's contract in the screen round.
7. **Record while the model voice plays stops the voice first and waits for the engine's
   level to settle** before the clip starts; R16 measures the tail on the XR in the walk.
8. **0.5 s** is fine as the "too short to keep" threshold; the trim decision keeps anything
   under 0.3 s whole anyway.
9. **A window of 30 dots** is fine; scripts that long are rare in release 1.
10. **The whole-video clock**, as designed: one recording that pauses and resumes (8.4), and
    the free limit counts the same total.

## Open for the developer

- The camera chrome in dark appearance (decision 12): agree, scoped to the chrome.
- Decision 6 (after Pause the box goes to the next sentence without a recording, not the next
  number): agree, and Redo returns to the one just recorded.
