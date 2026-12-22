Decisions the AI voice design still needs, revised after the founder's grill on 2026-12-16: what is now closed, what stays open for the founder and for Gilfoyle, each open item with the ux-designer's recommendation and a one-line reason.

# Listen AI voice - open questions

Written by the ux-designer on 2026-12-16; revised the same day after the grill (`eng/decisions.md`, "The AI voice in Listen: grill after the UX phase"; SAYFIE.md v0.15.12). Related: [[flows]], [[ia]], [[copy]]. The design assumes every recommendation below; a different answer changes the files named.

---

## Closed by the founder on 2026-12-16

| # | Question | Decision | Where it lands |
|---|---|---|---|
| Q3 | A line to read, or a yes to tap? | A tap on every confirmation that sends the script (Make AI voice, Regenerate, a new voice); no one-time sheet | [[flows]] F1, [[copy]] section 4 |
| Q4 | Can we say "It isn't kept."? | No. "Your script is sent to our server and our voice provider to make the voice. The provider may keep it." Inworld keeping the text is accepted; Inworld is named on the Privacy page only; the last words follow Inworld's written answer on how long | [[copy]] `K-consent` |
| Q5 | Is 5 minutes enough for the trial? | Replaced by credits: trial 50, Pro 300 a month, 1 credit = 100 characters | [[ia]] section 6 |
| Q6 | Does Split take use the AI voice? | Yes, with the same rules: made audio plays, an edited sentence plays its old audio as a whole, a new one reads with the iPhone voice. Split take never makes audio | [[flows]] F3 |
| Q8 | Default speed for the AI voice? | 1x; the iPhone voice stays 0.9x; the reader's choice holds once made | [[flows]] E12 |
| New | When is audio made? | Only when the reader taps Make AI voice, Regenerate or a new voice, never on Play | [[flows]] F1, F2 |
| New | The picker's look | Flags for accents, gender on the name's line, flag and country in the accent menu, recommended on top without a label, favorites | [[ia]] section 4 |

---

## Still open, for the founder

### Q1. Is the voice kept per script, or one voice for every script?

- **Recommendation: per script; a new script starts with the voice chosen last.**
- **Why:** a script's AI audio is in the voice it was made in, so the script is the natural owner of the voice; it also keeps "go back to Zadie, free" true per script. Since making now needs a tap, a global voice would no longer spend by surprise, so this matters less than before.
- **Changes if no:** [[ia]] section 5.

### Q2. Free's doors: the voice bar's "Make AI voice" and the AI tab's band, instead of the approved "Apple voice | AI voice PRO" toggle on Listen?

- **Recommendation: yes, replace `pro-subscription` W6c.** The founder's "Free: Make AI voice opens Get Pro" fits the voice bar directly.
- **Why:** a PRO tag on Listen is seen on every visit (SAYFIE.md 9.3), and the toggle takes reading height.

### Q7. Which voices go on top (the recommended ones)?

- **Recommendation: add at least one British, one Australian and one Indian voice that pass the founder's ear, and balance women and men; keep it under 10.**
- **Why:** today all seven are American and five are men (Avery, Curtis, Josh, Simon, Timothy); the accent choice is LIS-17's selling point. Listed as open in `eng/decisions.md`.

### Q9. When Pro starts, do existing scripts switch their voice to Zadie or Curtis?

- **Recommendation: yes, for scripts whose voice was never chosen by hand; nothing is made until the reader taps.**
- **Why:** someone who starts a trial for the voice should see "Hear this script in Zadie's voice" on their scripts without visiting a picker. It costs nothing.

### Q10. When a script costs more than the credits left, make what fits?

- **Recommendation: yes. The confirmation says so ("Sayfie makes as many sentences as 8 credits allow"), and the rest read with the iPhone voice.**
- **Why:** it matches the decided behaviour when credits run out during making, and a reader near the end of the month still hears most of the script. The alternative (refusing until there is enough) leaves credits unused.

### Q11. Free's "Make AI voice" on Listen: always there, or closable once?

- **Recommendation: shown on Free's own scripts with a close button; once closed, it never comes back; the AI tab's band stays.**
- **Why:** one quiet door on every script is a door, not a nag; a door that cannot be closed starts to feel like an ad (SAYFIE.md 9.3, PRV-4's spirit).

### Q12. The accent menu's country names: "United Kingdom" beside "Scotland"?

- **Recommendation: "United Kingdom" with the UK flag for the 31 British voices, and "Scotland" with the Scottish flag for Rebecca.**
- **Why:** the founder asked for country names; "England" would be wrong for some British voices, and the Scottish flag is what a Scottish reader looks for. Low stakes; one line in the bundled list.

---

## For Gilfoyle (engineering, no founder decision needed)

**Decided on 2026-12-16** (`eng/decisions.md`): G1 `GET /v1/quota`; G3 audio kept by the sentence's words and the voice; G4 other voices' audio kept (going back is free); G5 a 20 s client timeout per sentence; G6 `429 quota` told from `429 rate` by its `error`; G8 StoreKit refreshed on `403`; G9 sentences over 600 characters split on the phone; the rate limit raised so a whole script can be made.

| # | Question | Recommendation | Reason |
|---|---|---|---|
| G2 | Making order and concurrency | From the sentence Listen is on to the end, then from the start; 2 or 3 requests at a time within the rate limit | Playback catches up less often; a 24-sentence script in about 15 s |
| G7 | Retry policy | `voice_failed`, `500`, timeout: one retry after 2 s, then skip and report at the end; `rate`: wait `Retry-After`; `ceiling`: stop until `Retry-After`; `unavailable`: stop for 10 minutes | Keeps making moving without hammering a server that said no |
| G10 | Rounding credits | The server counts characters; the app shows credits left rounded down and a job's cost as its characters / 100 rounded up | "Cost shown = cost charged" holds, and "left after this" never shows more than the reader will have |
| G11 | Edited or New | A changed sentence between the same unchanged neighbours (or at the same index with no insertions around it) is Edited and keeps its old audio for playback; anything else without audio is New | The founder's rule needs a pairing; this one is simple and wrong only on heavy rewrites, where New is the honest answer |
| G12 | The `429 quota` field for credits left | Named in `sayfie-api` round 6; the app shows it rounded down | Copy says "credits left" whatever the field is |
| G13 | Making while away from Listen | Goes on while Sayfie is in front; pauses in the background and resumes on return, inside the confirmed job | Nothing is sent that the reader did not confirm, and the job survives a trip to the Script page |
| G14 | One confirmed job | The confirmation fixes the list of sentences and the voice; edits during making do not add to it | Guarantees "the cost shown is the cost charged" (E1, E5) |

---

## Notes outside this design

- `notes/context.md` still says "the founder does not want AI voice services", against the 2026-12-13 and 2026-12-16 decisions; marketing agents reading it may write the opposite of the product.
- `marketing/brand/brand.md` "Do" list still says "Be explicit about one-time Pro payment", now a subscription.
- Get Pro, the App Store text and the marketing site still speak of "30 minutes" of AI voice; they need "300 credits a month" (or a plain "about 30 minutes of audio" beside it, the founder's call).
- The Privacy page (SET-4) must name the voice provider and its retention (LIS-16).
