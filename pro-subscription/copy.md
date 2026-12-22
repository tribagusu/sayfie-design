Every UI string for Pro as a subscription (issue #204): the Get Pro sheet, results and notices, the Plan card in all 13 states, Projects cards, the Pro doors and AI voice quota, the reminder permission, the day-27 notification, errors and pending, and which built strings change.

# Pro subscription - UX copy

Written by the ux-designer on 2026-12-15. Related: [[flows]], [[wireframes]], [[app-review]], [[concerns]], [[brand]].

**Placeholders:** `{m}` monthly `displayPrice`, `{y}` yearly `displayPrice`, `{price}` and `{period}` the selected or current plan ("a month" / "a year"), `{trial}` the introductory offer's period from StoreKit ("1 month"; also "1 week", "2 weeks" if it ever changes), `{end}` trial or period end, `{reminder}` the reminder date, `{date}` any other date, `{n}` a number. Dates use the built `PlanDate.said` (region format, year only when not this year). **Never type a price or a trial length.**

**Voice:** short sentences, B1 English, "you" and "Sayfie", no exclamation marks, no pressure. Words avoided on purpose are at the end.

---

## 1. Get Pro sheet

| Where | Eligible for the trial | Not eligible |
|---|---|---|
| Bar title (built) | Sayfie Pro | Sayfie Pro |
| Close (built) | Close | Close |
| Headline | Try Pro free for {trial} | Get Sayfie Pro |
| Heading (built) | What Pro adds | What Pro adds |
| Line 1 (glyph `waveform`) | A natural AI voice reads your script in Listen: 30 minutes of new audio a month | same |
| Line 2 (built, glyph `arrow.down.to.line`) | Save and share in 1080p, including every take you've already recorded | same |
| Line 3 (built, glyph `infinity`) | Record takes longer than 9 minutes | same |
| Free stays free (built) | Every tool stays free, with no watermark and no limit on scripts or takes. | same |
| Apple ID line (built) | Pro belongs to your Apple ID. There's no Sayfie account. | same |
| Tiles group (VoiceOver) | Choose a plan | Choose a plan |
| Monthly tile | Monthly / {m} / a month | same |
| Yearly tile | Yearly / {y} / a year · {n} months free | same |
| Line above the button, monthly | Free for {trial}, then {m} a month. Cancel anytime in Settings. | Charged today, then every month until you cancel. Cancel anytime in Settings. |
| Line above the button, yearly | Free for {trial}, then {y} a year. Cancel anytime in Settings. | Charged today, then every year until you cancel. Cancel anytime in Settings. |
| Button, up to AX2 | Try {trial} free | Get Pro for {m} a month / Get Pro for {y} a year |
| Button, AX3 to AX5 | Try {trial} free, then {m} a month / ...then {y} a year | as above |
| Button hint (VoiceOver) | the line above the button | the line above the button |
| Button while loading | Get Pro (disabled) | Get Pro (disabled) |
| Button while waiting (built) | Waiting for the App Store… | Waiting for the App Store… |
| Loading line | Getting prices from the App Store… | same |
| Ways back (built) | Restore Purchases · Redeem a code | same |
| Links (new, 44 pt) | Terms of Use · Privacy Policy | same |
| Small print heading | About Pro | About Pro |

**Small print, eligible:**

> **About Pro.** Sayfie Pro is a subscription that renews automatically: Monthly at {m} a month or Yearly at {y} a year. With the free trial you pay nothing for {trial}, then the plan you chose is charged to your Apple ID and renews at the end of each period, unless you cancel at least 24 hours before. Cancel anytime in Settings in Sayfie (Manage subscription) or in your Apple ID's subscriptions. The trial includes 5 minutes of new AI voice; paid Pro includes 30 minutes a month. AI audio you've made keeps playing after Pro ends.

**Small print, not eligible:** the same without the trial sentences:

> **About Pro.** Sayfie Pro is a subscription that renews automatically: Monthly at {m} a month or Yearly at {y} a year. Your Apple ID is charged when you confirm and again at the end of each period, unless you cancel at least 24 hours before. Cancel anytime in Settings in Sayfie (Manage subscription) or in your Apple ID's subscriptions. Pro includes 30 minutes of new AI voice a month. AI audio you've made keeps playing after Pro ends.

**VoiceOver, tiles:** "Monthly, {m} a month." / "Yearly, {y} a year, {n} months free." Selected trait on the chosen one. Loading: "Monthly, getting the price."

---

## 2. Get Pro results and notices

### Results (body replaces the sheet's; built `ProResultBody`)

| Result | Title | Message | Button |
|---|---|---|---|
| Trial started, before the alert | Your trial has started | Pro is on until {end}, then {price} {period}. Sayfie can remind you on {reminder}, 3 days before it ends. | Done |
| ...reminder allowed (or already allowed) | Your trial has started | Pro is on until {end}, then {price} {period}. Sayfie will remind you on {reminder}. | Done |
| ...reminder denied now | Your trial has started | Pro is on until {end}, then {price} {period}. Notifications are off, so there's no reminder. Settings in Sayfie shows the date. | Done |
| ...denied before | Your trial has started | Pro is on until {end}, then {price} {period}. Notifications are off for Sayfie, so there's no reminder. Settings in Sayfie shows the date. | Done |
| Paid plan bought | Pro is on | Thank you. Pro renews on {date} for {price}. You can cancel anytime in Settings. | Done |
| Restored, trial | Pro is back | Found your trial on this Apple ID. It's free until {end}. | Done (then the reminder step, as the trial result) |
| Restored, paid, renews | Pro is back | Found Pro {monthly/yearly} on this Apple ID. It renews on {date}. You weren't charged again. | Done |
| Restored, paid, cancelled | Pro is back | Found Pro {monthly/yearly} on this Apple ID. It ends on {date}. You weren't charged again. | Done |
| Code worked | Pro is on | Your code worked. {Apple's offer, as StoreKit reports it: "Pro is free until {end}." or "Pro renews on {date}."} | Done |
| Already Pro | You have Pro | Your Pro is on with this Apple ID. Settings shows when it renews. | Done; text button "Manage subscription" |
| Pending | Waiting for approval | This needs an OK first, from a parent or guardian, or from your bank. You can keep using Sayfie. Pro turns on by itself when it comes through. | OK |

VoiceOver announces the title; for the trial, the title plus "until {end}".

### Notices (built `NoticeBand`; title / message)

| Notice | Title | Message |
|---|---|---|
| Offline (built) | Can't reach the App Store right now. | Check your connection, then try again. |
| Purchases off (built) | Purchases are turned off on this iPhone | They're turned off in Screen Time. Whoever manages Screen Time can turn them on. |
| Purchase failed (built) | The purchase didn't go through. | Try again in a moment. If the App Store says you paid, tap Restore Purchases. |
| Trial failed (built, kept) | The trial didn't start. | Try again in a moment. |
| Not verified (built) | Your purchase couldn't be checked | Tap Restore Purchases to check it again with the App Store. |
| Nothing to restore (built) | No Pro on this Apple ID | If you bought it with another Apple ID, sign in with that one in the App Store, then try again. |
| Restore found ended (new) | Your Pro ended on {date} | Choose a plan below to turn it on again. |
| Restore offline (built) | Couldn't reach the App Store | Check your connection, then try again. |
| Code sheet failed (built) | Couldn't open the code sheet | Try again in a moment, or redeem the code in the App Store app. |
| On hold (new) | Your Pro is on hold | Apple couldn't take your last payment. Update it, and Pro comes back by itself. |

On hold's button: **Update payment** (hint: "Opens your Apple ID's payment settings.").

---

## 3. Plan card in Settings

Section header (built): **Plan**. Footer (built): "Pro belongs to your Apple ID. There's no Sayfie account."

Pro body sentence, used by S2 to S8 (replaces the built one): **"The AI voice in Listen, 1080p saves and takes longer than 9 minutes are on."**

| State | Title | Trailing (accent) | Body | In the card | Rows |
|---|---|---|---|---|---|
| S0 Free, trial available | Free | - | Record in full quality, up to 9 minutes a take. Save and share in 720p. / Every tool, as many scripts and takes as you like, with no watermark. (built) | Button **Try {trial} free**; under it: "Then {m} a month, or {y} a year. Cancel anytime." (no prices yet: button **Get Pro**, no line) | Redeem a code · Restore Purchases |
| S1 Free, no trial | Free | - | built Free body | Button **Get Pro**; under it: "{m} a month, or {y} a year." | Redeem a code · Restore Purchases |
| S2 Trial, renews | Pro trial | Free until {end} | Pro body / On {end}, Pro {monthly/yearly} starts at {price} {period}. Cancel at least 24 hours before if you don't want it. | Small: "Reminder on {reminder}." or "Reminder: off." | Manage subscription · Switch to yearly (monthly only) · Turn on reminders (only when off) · Redeem a code · Restore Purchases |
| S3 Trial, last 3 days | Pro trial | Ends in {n} days / Ends tomorrow / Ends today | as S2 | as S2 | as S2 |
| S4 Trial, cancelled | Pro trial | Ends {end} | You cancelled, so nothing will be charged. Pro stays on until {end}, then Sayfie is free. Everything you made stays. | - | Manage subscription · Redeem a code · Restore Purchases |
| S5 Pro, renews | Pro monthly / Pro yearly | Renews {date} | Pro body / Renews on {date} for {price}. Cancel anytime, at least 24 hours before. | Small: AI minutes line (below) | Manage subscription · Switch to yearly (monthly only) · Redeem a code · Restore Purchases |
| S6 Change scheduled | Pro monthly | Yearly from {date} | Pro body / On {date}, Pro yearly starts at {y} a year. (during a trial: "Free until {end}, then Pro yearly at {y} a year.") | Small: AI minutes line | Manage subscription · Redeem a code · Restore Purchases |
| S7 Cancelled, active | Pro monthly / Pro yearly | Ends {date} | You cancelled, so you won't be charged again. Pro stays on until {date}, then Sayfie is free. Everything you made stays. | - | Manage subscription · Redeem a code · Restore Purchases |
| S8 Grace | Pro monthly / Pro yearly | Payment problem | Pro body, then notice: "Apple couldn't take your payment. Pro stays on until {date} while Apple tries again." | Button **Update payment** (secondary) | Manage subscription · Redeem a code · Restore Purchases |
| S9 On hold | Free | On hold | built Free body, then notice: "Your Pro is on hold because Apple couldn't take the payment. Update it, and Pro comes back by itself." | Button **Update payment** (primary); no Get Pro | Manage subscription · Redeem a code · Restore Purchases |
| S10 Expired | Free | - | built Free body; small: "Your Pro ended on {date}." (trial: "Your trial ended on {date}.") | Button **Get Pro**, price line as S1 | Redeem a code · Restore Purchases |
| S11 Refunded | Free | - | built Free body; small: "Your Pro was refunded, so Sayfie is free again. Everything you made stays." | as S10 | Redeem a code · Restore Purchases |
| S12 Pending | as underlying | as underlying | + pending line (built): "Waiting for approval. Pro turns on by itself when your purchase comes through." | as underlying | as underlying |
| S13 Unknown (built) | Couldn't check your plan | - | built | **Try again** | Restore Purchases |
| Checking (after Apple's sheet) | as before | as before | as before | Small with spinner: "Checking with the App Store…" | as before |

**AI minutes line** (S2 to S8, optional): trial "AI voice: {n} of 5 minutes left in your trial." / Pro "AI voice: {n} of 30 minutes left. Refills {date}."

**Row hints (VoiceOver):**

- Manage subscription: "Opens Apple's subscription settings, where you can cancel or change your plan."
- Switch to yearly: "Opens Apple's subscription settings, where you can choose yearly."
- Update payment: "Opens your Apple ID's payment settings."
- Turn on reminders: "Opens Sayfie's notification settings."
- Get Pro (card and every door): "Opens Sayfie Pro. {m} a month, or {y} a year." (no prices: "Opens Sayfie Pro.")
- Try {trial} free (card): "Opens Sayfie Pro. Free for {trial}, then {m} a month, or {y} a year."

---

## 4. Projects cards

| Card | Title | Body | Actions |
|---|---|---|---|
| Trial ending | Your trial ends in 3 days | Pro is free until {end}. Then it's {price} {period}, unless you cancel. | Manage subscription · ✕ |
| Trial arrived elsewhere | Your trial has started | Pro is free until {end}, then {price} {period}. | Remind me (only if never asked) · ✕ |
| Paid plan arrived elsewhere (built `ProArrival`, new body) | Pro is on | Your purchase came through. The AI voice, 1080p saves and takes past 9 minutes are on. | ✕ |
| Recovered from on hold | Pro is back | Your payment went through, so Pro is on again. | ✕ |

"Trial ending" uses "3 days" / "tomorrow" / "today" by the actual time left ("Your trial ends tomorrow").

---

## 5. Pro doors and the AI voice

| Door | Title | Sentence | Buttons |
|---|---|---|---|
| E5 take stopped at 9:00 (built `TakeLimitCopy`, unchanged) | Takes as long as you need | Free takes stop at 9 minutes, and everything you said is kept. With Pro, a take runs until you stop it. | Get Pro · Not now |
| E3, E4 9-minute lines (built, unchanged) | - | built words | Get Pro |
| E1, E2 Export sheet (built, unchanged) | - | Quality row's Pro line, built | Get Pro |
| **E6 AI voice on Free** (new fitted `ProSheet`) | A natural AI voice | Hear your own script read by a natural AI voice, then say it after it. Pro includes 30 minutes of new audio a month. The sample script's AI voice is free. | Get Pro · Not now |
| AI voice tag on Free (voice choice) | - | AI voice, outlined tag "PRO"; VoiceOver: "AI voice, Pro." | - |

**Quota messages** (fitted sheet with one button OK; owned by the Listen redesign, words fixed here):

| Case | Title | Sentence |
|---|---|---|
| Trial, minutes used, renews | Your trial's AI minutes are used | Your trial includes 5 minutes of new AI voice, and you've used them. Audio already made keeps playing, and Apple's voices read any script. From {end}, Pro gives you 30 minutes a month. |
| Trial, minutes used, cancelled | Your trial's AI minutes are used | Your trial includes 5 minutes of new AI voice, and you've used them. Audio already made keeps playing, and Apple's voices read any script. |
| Pro, minutes used | This month's AI minutes are used | Pro includes 30 minutes of new AI voice a month. They refill on {date}. Audio already made keeps playing, and Apple's voices read any script. |
| Pro ended, AI voice chosen | Pro has ended | AI audio you've made keeps playing. New AI audio needs Pro. Apple's voices read any script. (button Get Pro · Not now) |

---

## 6. Reminder permission and the day-27 notification

**iOS's alert** (system words, no purpose string exists for notifications): "“Sayfie” Would Like to Send You Notifications" / Don't Allow · Allow. Our context sentence is the trial result's second sentence (section 2), on screen before the alert.

**The notification:**

| Part | Copy |
|---|---|
| Title | Your trial ends in 3 days |
| Body | Sayfie Pro is free until {end}. Then it's {price} {period}, unless you cancel in Settings. |
| Tap | Opens Settings in Sayfie, Plan card |

Rules: no emoji, no "Don't miss out", no offer. The body is fixed when scheduled and refreshed by the app on each launch (see [[flows]] F3).

**Plan card, reminder off:** small line "Reminder: off." Row **Turn on reminders**.

---

## 7. Errors and pending, in one place

| Situation | Where | Copy |
|---|---|---|
| Ask to Buy / bank approval | Get Pro result | Waiting for approval / This needs an OK first, from a parent or guardian, or from your bank. You can keep using Sayfie. Pro turns on by itself when it comes through. / OK |
| Pending, later | Plan card | Waiting for approval. Pro turns on by itself when your purchase comes through. |
| Approved later | Projects | "Pro is on" or "Your trial has started" card (section 4) |
| Declined by the parent | Nothing (Apple tells them); the pending line disappears | - |
| Purchase failed | Get Pro notice | The purchase didn't go through. / Try again in a moment. If the App Store says you paid, tap Restore Purchases. Button: Try again |
| Trial failed | Get Pro notice | The trial didn't start. / Try again in a moment. Button: Try again |
| Not verified | Get Pro notice | Your purchase couldn't be checked / Tap Restore Purchases to check it again with the App Store. |
| Offline | Get Pro notice | Can't reach the App Store right now. / Check your connection, then try again. Button: Try again |
| Screen Time | Get Pro notice | Purchases are turned off on this iPhone / They're turned off in Screen Time. Whoever manages Screen Time can turn them on. |
| Manage sheet can't open | Plan notice | Couldn't open subscription settings / Try again, or open Settings on your iPhone, tap your name, then Subscriptions. |
| Plan state can't be read after Apple's sheet | Plan card | (keeps the last state; no message) |

Never StoreKit's error text; never "nothing was charged" (we can't know); never "your card was declined" (Apple's to say).

---

## 8. Built strings that change (for Gilfoyle's round)

| Built | Change |
|---|---|
| `GetProCopy.headline` "Pay once. About what speaking apps charge for a month." | "Try Pro free for {trial}" / "Get Sayfie Pro" |
| `GetProCopy.adds` (2 lines) | 3 lines, AI voice first (section 1) |
| `GetProCopy.priceLine` "{price} · One payment. Not a subscription." | The line above the button (section 1) |
| `GetProCopy.loadingPrice` | "Getting prices from the App Store…" |
| `GetProCopy.banner` (trial banner) | Removed: trial users never see the offer |
| `GetProState.button` "Get Pro for {price}" | Section 1 buttons |
| `GetProResult.purchased`, `.alreadyPro`, `.codeWorked`, `.trialStarted`, `.restored` | Section 2 |
| `TrialCopy.button` "Try Pro free for 7 days", `.buttonHint`, `.disclosure`, `.banner` | Removed; the trial is the main button |
| `TrialCopy.ends`, `.ended` | Kept as the Plan card's "Ends {date}" and "Your trial ended on {date}." |
| `TrialExportLine` "Your trial ends on {date}. After that, this take saves in 720p." | Only for S4 (trial cancelled); a renewing trial does not go back to 720p |
| `PlanCardCopy` Pro "Sayfie Pro" / "Yours for good" / "Paid once with your Apple ID..." | Section 3 states S2 to S8 |
| `PlanCardCopy` trial "Pro trial" body | Section 3 S2 to S4 |
| `PlanCardCopy.refundLine` "Your Pro purchase was refunded..." | "Your Pro was refunded, so Sayfie is free again. Everything you made stays." |
| `PlanCardCopy.priceLine` "One payment of {price}. Not a subscription." | "Then {m} a month, or {y} a year. Cancel anytime." (S0) / "{m} a month, or {y} a year." (S1) |
| `PlanCardCopy.getProHint` | Section 3 hints |
| `ProArrival.body` | Section 4 |
| `GetProNotice` | Adds `restoreFoundEnded`, `onHold` |

Unchanged on purpose: `TakeLimitCopy`, the 9-minute lines, the Export sheet's Quality row and Get Pro button, `PlanNotice` words except as listed, the footer.

**Outside the app, before submission:** `sayfie.app/terms` still says "Pro is one payment of $19" and mentions 4K (`terms.astro` line 40); `pricing.astro`, `help.astro` and `Plans.astro` say "never a subscription". They must match before App Review reads the Terms link (Jared and Gilfoyle).

---

## 9. Words avoided, on purpose

"Unlock", "Upgrade now", "Limited time", "Best value", "Most popular", "Only Rp 1.000 a day" (per-day maths), "Cancel" on a button that does not cancel in Sayfie, "Subscribe" as a button (the line above says it renews; "Get Pro for {price} a month" names product and price together), "We'll miss you", "Don't lose your progress", "4K" (not shipped; promising it would be bait-and-switch, Guideline 3.1.2(a)), "30 days" (Apple's trial is 1 month).
