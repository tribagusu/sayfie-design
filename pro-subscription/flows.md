Pro subscription UX flows (issue #204, 2026-12-15): the user goal, every way into Get Pro, starting the free trial, the reminder permission, restore, plan change, and what the user sees in each of the 13 subscription states, with edge cases by severity.

# Pro subscription - flows

Written by the ux-designer on 2026-12-15 for Gilfoyle. Related: [[copy]], [[wireframes]], [[app-review]], [[concerns]] (this folder); [[decisions]] 2026-12-13 "Pricing becomes a subscription" and "Cloud voice for Listen"; `design/pro/` and `design/pro-plans/` (the earlier approved Pro designs this reuses); [[product]], [[brand]], [[context]].

**Sources read** (nothing in `repo/` changed): `eng/decisions.md` 2026-12-13 and 2026-12-14; `SAYFIE.md` 9.1 to 9.9 and LIS-8 to LIS-16; `design/pro-plans/ux.md` and `spec.md`; `sayfie-app` `main` read-only: `GetProCopy`, `GetProState`, `Plan`, `Access`, `PlanCardCopy`, `PlanNotice`, `TrialCopy`, `ProArrival`, `ExportSheet`, `StopOnEdit` (TakeLimitCopy), `GetProSheet`, `TrialOffer`, `ProSheet`, `TakeLimitNotice`, `ScriptForm`, `ExportSheetView`; `sayfie-marketing/src/pages/terms.astro`; Apple's official pages listed in [[app-review]].

**Rule for this round:** what is built stays unless the subscription makes it untrue. The built sheet shape (dark large sheet, Close at the leading edge, a scroll with a pinned area under it, result bodies, notice bands, the `pinsLittle` rule from AX3) is reused. The one new component is the plan tile, already drawn for `pro-plans` (`PlanTile`), now Monthly and Yearly.

---

## 0. In short

1. **One Get Pro sheet, two tiles: Monthly and Yearly.** Monthly is selected each time the sheet opens (see [[concerns]] C1; the founder decides). The billed price is the biggest price on each tile; "2 months free" sits small under the yearly price and is computed, never typed.
2. **The trial is the headline, never a second button.** When the Apple ID is eligible: "Try Pro free for 1 month", button "Try 1 month free", and right above the button "Free for 1 month, then Rp 30.000 a month. Cancel anytime in Settings." When not eligible, the trial disappears completely and the line says "Charged today".
3. **"1 month", not "30 days".** App Store Connect offers a free trial of 1 month, not 30 days ([[app-review]] A6). Every trial length in the UI comes from StoreKit's offer period.
4. **The reminder permission is asked in context, with no custom pre-alert screen.** The trial's result says "Sayfie can remind you on 9 January, 3 days before it ends", then iOS's own alert appears over it. Whatever the answer, the result says what happens next. Denied is fine: the Plan card always shows the date and Projects shows one card in the last 3 days.
5. **The Plan card always names the next thing that happens to the user's money**: "Free until 12 January", "Renews 12 February", "Ends 12 February", "Payment problem". **Manage subscription** is on every subscriber state.
6. **Trial users are subscribers.** They never see Get Pro or PRO prompts; when their 10 AI minutes run out, they get an explanation, not an upsell (they cannot buy their way out of a trial early).
7. **No selling on Projects.** Projects shows only a card when Pro arrives where no screen said it, and the one trial-ending card.

**Assumptions** (stated, not asked):

- One subscription group "Sayfie Pro" with two products, monthly and yearly, at the same service level, so monthly to yearly is a crossgrade of a different duration that starts at the next renewal (Schedule 2, 3.8(a)). Gilfoyle owns the IDs.
- The introductory offer is a 1-month free trial on both products; Apple allows one introductory offer per group per Apple ID ([[app-review]] A6).
- Billing Grace Period is on (Gilfoyle's call: 3, 16 or 28 days). States below cover both with and without it.
- Prices in wireframes are placeholders for StoreKit's `displayPrice`: "Rp 30.000" and "Rp 300.000" (Indonesia), "$3.99" and "$39.99" (US).
- The AI voice's Listen screens are a separate design (the Listen redesign). This folder only defines the doors from Listen into Get Pro and the quota words, so they match.
- No account, no login. "Pro belongs to your Apple ID. There's no Sayfie account." stays true in release 1.

---

## 1. The user goal

| Who | Goal, in their words | What the screens must do |
|---|---|---|
| Rina, learner, Surabaya, on Free | "I want that nicer voice to read my script, but I don't want a surprise charge." | Trial in one tap, the price after it and how to cancel on the same screen, a reminder before the charge |
| Dimas, creator, Jakarta, recording a 12-minute video | "Let me record past 9 minutes and save in 1080p, now." | Get Pro from the 9-minute line or the Export sheet, back to what he was doing as soon as Pro is on |
| Priya, after the trial | "How do I stop this before I'm charged?" | Day-27 reminder; Settings, Plan, **Manage subscription** opens Apple's sheet inside Sayfie |
| Lucas, monthly for 3 months | "Yearly is cheaper now. How do I switch?" | Plan card row **Switch to yearly**, Apple's sheet, then the card says when yearly starts |
| Anyone whose card failed | "Why did my AI voice stop?" | Plan card says Apple couldn't take the payment, Pro returns by itself, and where to fix it |

**Business goal underneath:** convert people who already felt the value (a long take, a save, the voice) without ever charging by surprise (SAYFIE.md 9.1: surprise charges are about 18% of the category's negative reviews).

---

## 2. Entry points into Get Pro

All doors open the **same Get Pro sheet** (built `.getPro(isPresented:)`), and after Pro arrives the thing the user tapped carries on (built, records 0097 and 0100). A trial counts as Pro the moment it starts.

| # | Where | What the user sees before | Door | After Pro arrives |
|---|---|---|---|---|
| E1 | **Export sheet** (Edit page, Save to Photos / Share) on Free, when Pro would save larger | Quality row "720p" with its Pro line (built) | "Get Pro" text button under Share (built) | The sheet re-reads the plan: Quality shows 1080p; nothing is saved until the user taps Save |
| E2 | **Day 1 vs today** export on Free | Same as E1 (built) | "Get Pro" | Same |
| E3 | **Script page**, script read time over 9 minutes, Free (record 0142) | "This script takes about 11 min to read. Free takes stop at 9 minutes." (built words) | "Get Pro" trailing the line | The line disappears |
| E4 | **Record screen**, before Record, same condition (built `TakeLimitNotice`) | The 9-minute notice | Whole notice is a button ending "Get Pro" | The notice disappears; Record records without a cap |
| E5 | **After a free take stops at 9:00**, over the Edit page (built `ProSheet.takeLimit`) | "Takes as long as you need" fitted sheet | "Get Pro" / "Not now" | Nothing carries on (the take is already kept); the next take has no cap |
| E6 | **Listen, AI voice**, Free, on any script but the sample (new; LIS-10, LIS-15) | The voice choice shows "AI voice" with an outlined PRO tag; the sample plays it free | Tapping AI voice opens a fitted Pro sheet "A natural AI voice" with "Get Pro" / "Not now" | The AI voice is chosen; the one-time line "Your script is sent to make the AI voice. It isn't kept." (LIS-16) shows before the first audio is made |
| E7 | **Settings, Plan card** on Free | The card, its price line | "Try 1 month free" or "Get Pro" inside the card | The card shows the new state |
| - | **Projects** | No selling card, by design (SAYFIE.md 9.3: no pop-ups, no nagging). Projects only carries the cards in section 6 | - | - |

Rules for every door:

- **A subscriber never sees a door.** Trial, active, cancelled-but-active and grace all count as Pro, so E1 to E7 do not show. HIG: "Encourage a new subscription only when someone isn't already a subscriber."
- **On hold** (billing retry, Pro off) shows the doors, but the Get Pro sheet opens on the on-hold notice (section 5, S9), not on a new offer.
- Gate buttons keep the one word "Get Pro" whether or not the trial is available. Eligibility is asynchronous; the gate must not wait for it, and the sheet makes the offer honestly once it knows.

---

## 3. The main flows

### F1. Start the free trial (eligible Apple ID)

1. **Door** (any of E1 to E7). Get Pro opens.
2. **Loading**: one request for both products and the eligibility (`isEligibleForIntroOffer`). Tiles show names with a spinner where the price goes; "Getting prices from the App Store…"; button "Get Pro" disabled. **No trial words until eligibility is known** (edge case E3).
3. **Ready, eligible**: headline "Try Pro free for 1 month". Monthly selected. Pinned: the tiles, the line "Free for 1 month, then Rp 30.000 a month. Cancel anytime in Settings.", button **Try 1 month free**.
4. The user may tap Yearly: the line becomes "...then Rp 300.000 a year..."; the button stays "Try 1 month free". VoiceOver: the button's hint carries the line.
5. **Tap the button**: purchasing state (built): button "Waiting for the App Store…", tiles dimmed, Close, swipe, Restore and Redeem off.
6. **Apple's confirmation sheet** shows the trial and price (Apple's own; never imitated, HIG "Use the default confirmation sheet"). Face ID or password.
7. **Result "Your trial has started"**, the success haptic, VoiceOver focus on the title. Body: "Pro is on until 12 January, then Rp 30.000 a month. Sayfie can remind you on 9 January, 3 days before it ends."
8. About 1 s later (after the VoiceOver announcement), **iOS's notification alert** appears over the result (F2).
9. The body's second sentence updates to the answer (F2). Button **Done**.
10. **Done** closes the sheet; the tapped thing carries on (section 2).

### F2. The reminder permission

**When:** right after a trial starts on this iPhone (F1 step 8), or after a restore that finds an active trial on this iPhone (F6), or from the Projects "Your trial has started" card (section 6) when the trial began outside Sayfie (App Store, an offer code link). Never at launch, never for paid plans (there is no trial to remind about; Apple handles renewals), never twice.

**Why no custom pre-alert screen:** Apple's HIG says a pre-alert view must have one button that opens the alert and no way out (Close, Cancel) ([[app-review]] A8). Our sheet always has Close, so a pre-alert inside it would break that rule. Instead the result body is the context ("Sayfie can remind you on 9 January..."), and iOS's alert follows with no extra tap. The notification alert has no purpose string, so this sentence is the only explanation the user gets; it must be on screen before the alert.

| Current permission | What happens | Result body's second sentence |
|---|---|---|
| Not asked yet | iOS alert appears | Before: "Sayfie can remind you on {reminder}, 3 days before it ends." |
| -> Allow | Schedule the day-27 notice | "Sayfie will remind you on {reminder}." |
| -> Don't Allow | Nothing scheduled | "Notifications are off, so there's no reminder. Settings in Sayfie shows the date." |
| Already allowed | Schedule silently, no alert | "Sayfie will remind you on {reminder}." |
| Denied earlier | No alert (iOS would not show it) | "Notifications are off for Sayfie, so there's no reminder. Settings in Sayfie shows the date." |
| Provisional / ephemeral | Treat as allowed; schedule | As allowed |

**After a denial:** no second ask, no nag. The Plan card (trial states) shows a quiet line "Reminder: off" with a row **Turn on reminders** that opens Sayfie's page in iOS Settings (notification settings URL). The day-27 Projects card (section 6) shows whatever the permission is.

**Rejected alternatives:** provisional authorization (delivers quietly to Notification Center, so the one message that prevents a surprise charge would likely go unseen); a calendar event (EventKit is a second permission, or a system sheet the user must save; worth reconsidering only if denial rates are high).

### F3. The day-27 reminder

- **What:** one local notification, title "Your trial ends in 3 days", body "Sayfie Pro is free until {end}. Then it's {price} a {period}, unless you cancel in Settings." No actions, no badge, no sound beyond default.
- **When:** 3 days before the trial transaction's `expirationDate`, at **10:00 local time** that day; if that moment has passed when scheduling, at the next 10:00 before the end, or not at all if fewer than 12 hours remain. Computed from Apple's date, never from "day 27" counted on the phone's clock.
- **Reschedule** on every app launch and every transaction update: removed when auto-renew is turned off (nothing will be charged, so no reminder); words refreshed when the plan changes (monthly to yearly changes the price and period); re-created after a reinstall if permission is already granted.
- **Tap:** opens Sayfie at Settings, Plan card (trial state), where Manage subscription is one tap away.
- **Not a marketing message.** It never says "Keep Pro!" or offers a discount; HIG requires separate opt-in for promotional notifications.
- **If the user cancelled in iOS Settings without opening Sayfie**, the notice still fires; "unless you cancel" stays true.

### F4. Subscribe without a trial (not eligible: trial used before, lapsed, refunded)

Same sheet, minus every trial word: headline "Get Sayfie Pro", line "Charged today, then every month until you cancel. Cancel anytime in Settings.", button "Get Pro for Rp 30.000 a month" (yearly: "Get Pro for Rp 300.000 a year"). Result "Pro is on" / "Thank you. Pro renews on {date} for {price}. You can cancel anytime in Settings." No notification ask.

### F5. Cancel

1. Settings, Plan card, **Manage subscription**: Apple's manage-subscriptions sheet over Settings (`showManageSubscriptions`), inside Sayfie.
2. The user cancels in Apple's UI.
3. Sheet closes. The card shows "Checking with the App Store…" for up to about 5 s, then the cancelled state (S4 or S7). If the state cannot be read, the card keeps its last state; it refreshes on the next transaction update.
4. No "are you sure" screen of ours, no retention offer. HIG allows one; the brand does not need it, and the cancel path must stay short ("Always make it easy for customers to cancel").

### F6. Restore Purchases

Get Pro and Plan card both have it (built). Outcomes:

| Found | Get Pro result / Plan notice |
|---|---|
| Active trial | "Pro is back" / "Found your trial on this Apple ID. It's free until {end}." then F2 (ask for the reminder on this iPhone) |
| Active paid plan | "Pro is back" / "Found Pro {monthly} on this Apple ID. It renews on {date}. You weren't charged again." (cancelled: "...It ends on {date}.") |
| Only an ended subscription | Notice "Your Pro ended on {date}" / "Choose a plan below to turn it on again." (never "No Pro on this Apple ID": that would read like a loss) |
| Nothing | Built: "No Pro on this Apple ID" / "If you bought it with another Apple ID, sign in with that one in the App Store, then try again." |
| Offline | Built: "Couldn't reach the App Store" |

### F7. Monthly to yearly (and back)

1. Plan card on Pro monthly (trial or paid), row **Switch to yearly** (hint: "Opens Apple's subscription settings, where you can choose yearly."). Yearly subscribers have no special row; Manage subscription covers going to monthly.
2. Apple's manage-subscriptions sheet; the user picks Yearly and confirms in Apple's UI.
3. Back in Sayfie, "Checking with the App Store…", then the card shows the scheduled change: trailing "Yearly from 12 February", body "On 12 February, Pro yearly starts at Rp 300.000 a year." During a trial: "Free until 12 January, then Pro yearly at Rp 300.000 a year."
4. The day-27 notice's words are refreshed (F3).

Why Apple's sheet and not a purchase from our tiles: Apple shows the timing and proration rules in its own words, and we never have to explain them. [VERIFY in sandbox: that a monthly-to-yearly crossgrade during the trial keeps the free month and starts yearly at its end.]

### F8. Ask to Buy and other pending purchases

Result "Waiting for approval" (built glyph `clock`, button OK). Words: "This needs an OK first, from a parent or guardian, or from your bank. You can keep using Sayfie. Pro turns on by itself when it comes through." The Plan card keeps the built pending line. When it comes through, the Projects card "Pro is on" or "Your trial has started" (section 6) appears once.

### F9. Payment problems

- **Apple's own billing message** (StoreKit `Message`, shown automatically) is deferred while recording, during a Split take session and during an export, and shown at the next calm screen (Projects, Settings, the Takes page). A system sheet over a running take would be a real harm.
- **Grace** (Pro stays): Plan card S8; no Projects card (Apple's message already told them).
- **On hold** (Pro off): Plan card S9; Get Pro, if opened from a door, shows the on-hold notice first.
- **Recovered**: Pro returns; Projects card "Pro is back" once (section 6).

### F10. Pro ends (expiry, refund, trial cancelled and over)

Rule A (built, SAYFIE.md 9.4): Pro leaves at the next screen that opens. A take being recorded, an export running and an open Edit page keep what they opened with. Rule B: nothing made while Pro is taken away; AI audio already made keeps playing. No card on Projects; the Plan card's small line says what happened (S10, S11). The Export sheet shows 720p with its Pro line as on any Free day.

---

## 4. The 13 states (what the user sees)

Access is Pro for S2 to S8, Free for S0, S1, S9 to S11. "Pro doors" means E1 to E7. Exact words are in [[copy]] section 3; wireframes in [[wireframes]] W5.

| # | State | How we know (for Gilfoyle) | Plan card title / trailing | Pro doors | Get Pro sheet opens on |
|---|---|---|---|---|---|
| S0 | **Free, never subscribed, trial available** | No transaction in the group; `isEligibleForIntroOffer` true | Free / - ; "Try 1 month free" in the card | Shown | The trial offer |
| S1 | **Free, no trial** (trial used, lapsed, refunded, or ineligible) | Eligibility false, no active entitlement | Free / - ; "Get Pro"; small line per history | Shown | The paid offer ("Charged today") |
| S2 | **Trial, renews** | Active, offer type introductory, auto-renew on | Pro trial / Free until {end} | Hidden | "You have Pro" |
| S3 | **Trial, last 3 days** | S2 and fewer than 3 days left | Pro trial / Ends in 3 days, Ends tomorrow, Ends today | Hidden | "You have Pro" |
| S4 | **Trial, cancelled** | Introductory, auto-renew off | Pro trial / Ends {end} | Hidden | "You have Pro" |
| S5 | **Pro monthly or yearly, renews** | Paid period, auto-renew on | Pro monthly or Pro yearly / Renews {date} | Hidden | "You have Pro" |
| S6 | **Plan change scheduled** | `autoRenewPreference` is the other product | Pro monthly / Yearly from {date} | Hidden | "You have Pro" |
| S7 | **Cancelled, active until X** | Paid period, auto-renew off | Pro monthly / Ends {date} | Hidden | "You have Pro" |
| S8 | **Grace period** (payment failed, Pro on) | `isInBillingGracePeriod` / grace expiration | Pro monthly / Payment problem | Hidden | "You have Pro" |
| S9 | **On hold, billing retry** (Pro off) | Expired with reason billing error, Apple still retrying (up to 60 days) | Free / On hold | Shown | The on-hold notice, then the paid offer |
| S10 | **Expired** | Expired, not retrying | Free / - ; small line "Your Pro ended on {date}." (trial: "Your trial ended on {date}.") | Shown | The paid offer |
| S11 | **Refunded** | Transaction `revocationDate` set | Free / - ; small line "Your Pro was refunded, so Sayfie is free again. Everything you made stays." | Shown | The paid offer |
| S12 | **Pending** (overlay on S0 or S1) | Purchase result `.pending` kept locally | As the underlying state plus the pending line | Shown | The underlying offer, with "Waiting for approval" notice |
| (S13) | **Unknown** (first launch offline, nothing cached) | No read yet | Built: "Couldn't check your plan" + Try again | Treated as Free for gates (never blocks recording) | Offline notice |

Notes:

- **Rows on the Plan card:** every Pro state (S2 to S8) has **Manage subscription**; monthly in S2, S3, S5 also has **Switch to yearly**; S8 and S9 have **Update payment**; every state keeps **Redeem a code** and **Restore Purchases** (whether a code applies to a current subscriber is Apple's to judge, in its own sheet).
- **Trial reminder line** (S2, S3 only): "Reminder on {date}." or "Reminder: off." with the row **Turn on reminders**.
- **AI voice minutes** (S2 to S8): one small line "AI voice: {n} of 30 minutes left this month. Refills {date}." (trial: "{n} of 5 minutes left in your trial."). Read from the last server answer; hidden if never fetched. Optional for the first build; Listen shows the same number.
- **Plan card small line priority on Free** (only one shows): refunded, then ended, then trial ended.
- **Already-Pro result** ("You have Pro") on Get Pro only appears if a door is opened by a stale screen; its button is Done, and it carries a **Manage subscription** text button.

---

## 5. The Get Pro sheet's own states

| State | Pinned area | Notes |
|---|---|---|
| Loading prices and eligibility | Tiles with spinners, "Getting prices from the App Store…", "Get Pro" disabled | No price, no trial words, no placeholder number |
| Ready, eligible | Tiles, trial line, "Try 1 month free" | |
| Ready, not eligible | Tiles, "Charged today" line, "Get Pro for {price} a {period}" | |
| Only one product came back | That product as one full-width tile, selected; no "2 months free" | No message |
| Offline (no products) | Built notice "Can't reach the App Store right now." + Try again; no tiles | |
| Purchases turned off (Screen Time) | Tiles drawn, built notice, button disabled; Restore and Redeem on | HIG: show why the store isn't available |
| Purchasing / starting the trial | Button spinner "Waiting for the App Store…", tiles dimmed 45%, Close off | |
| Cancelled in Apple's sheet | Back to ready, selection kept, no message | |
| Failed | Built notice "The purchase didn't go through." (trial: "The trial didn't start.") + button "Try again" | Our words only, never StoreKit's |
| Not verified | Built notice "Your purchase couldn't be checked" | |
| Pending | Result "Waiting for approval" | |
| On hold (S9) | Notice "Your Pro is on hold" / "Apple couldn't take your last payment. Update it in Settings and Pro comes back by itself." Tiles drawn, button "Update payment" | No new purchase pushed on someone in trouble; buying again would be the same group and Apple would treat it as a resubscribe [VERIFY] |
| Restore found ended | Notice "Your Pro ended on {date}" | |
| Results | Trial started (F1), Pro is on (F4), Pro is back (F6), Your code worked, You have Pro | Built result body |

---

## 6. Projects cards (one card slot, record 0109)

| Card | When | Once? | Actions |
|---|---|---|---|
| **Your trial ends in 3 days** | From the reminder moment (F3) while S2/S3 with auto-renew on, whatever the notification permission | Once; ✕ or the action marks it seen | **Manage subscription**, ✕ |
| **Your trial has started** | A trial arrived where no screen showed it (App Store, Ask to Buy approved, an offer code link) | Once | **Remind me** (only if permission not yet asked: opens iOS's alert directly; the card is the context) or nothing, ✕ |
| **Pro is on** (built `ProArrival`, new words) | A paid plan arrived where no screen showed it | Once | ✕ |
| **Pro is back** | S9 recovered to S5 | Once | ✕ |

Priority over storage cards: the trial-ending card first (it is about money), then arrival cards, then storage.

---

## 7. Edge cases, by severity

Chosen for harm to the user or to App Review, not for completeness.

| # | Severity | Case | What happens |
|---|---|---|---|
| E1 | **Critical** | Trial converts and the user did not expect a charge | Trial length and the price after it on the sheet before the tap, in the button's VoiceOver hint, in Apple's sheet, in the result, on the Plan card's trailing fact, in the day-27 notice and the Projects card |
| E2 | **Critical (App Review)** | Sheet sells the subscription without the disclosures or with "free" louder than the price | [[app-review]] checklist; the billed price is the largest price element; "Free for 1 month" is never larger than the price |
| E3 | **Critical** | Trial words shown to someone not eligible, or "Charged today" shown to someone who is (StoreKit applies an eligible offer automatically) | Trial or no-trial words appear only once eligibility is known; unknown eligibility counts as loading; a failed check counts as offline |
| E4 | **High** | Pro ends during a take, an export or the Edit page | Rule A (F10) |
| E5 | **High** | Trial user runs out of the 10 AI minutes | An explanation, not an upsell (copy section 5): they are already subscribed and cannot end the trial early; Pro's 30 minutes start at the trial's end |
| E6 | **High** | Renewal day while offline: the cached entitlement expires before the renewal downloads | Gilfoyle: keep the last known active plan for a short tolerance (suggest until the App Store answers, at most 3 days past the date) so PRO doors don't appear for a paying user |
| E7 | **High** | Apple's billing message would cover a running take | Deferred (F9) |
| E8 | **High** | Reminder permission denied | Plan card date + "Reminder: off" + Turn on reminders; Projects trial-ending card still shows |
| E9 | **Medium** | Trial started on another iPhone; this iPhone has no scheduled reminder | Restore or the next transaction update finds S2: Projects "Your trial has started" card with Remind me (only if not asked) |
| E10 | **Medium** | Reinstall during the trial (local notifications are lost; permission resets) | On first launch with S2 found: the same card as E9 |
| E11 | **Medium** | Monthly to yearly while the reminder is scheduled | F3 rescheduling refreshes price and period |
| E12 | **Medium** | Apple's manage sheet closes but the new state arrives late | "Checking with the App Store…" up to about 5 s; the card is the truth afterwards |
| E13 | **Medium** | Only one product loads (yearly not approved yet, or a storefront without it) | One tile; no "2 months free" |
| E14 | **Medium** | "2 months free" is not true in a storefront (price points break the 10x ratio) | Computed: `12 - yearly / monthly`, rounded; shown as "{n} months free" only when n is 1 or more; hidden otherwise |
| E15 | **Low** | Phone clock changed to skip the trial | All dates come from Apple's transactions, never the phone's clock |
| E16 | **Low** | Price increase later | Apple asks for consent in its own message; the Plan card shows the renewal price StoreKit reports |
| E17 | **Low** | Dynamic Type AX5 | [[wireframes]] W2 and W5.9; nothing truncates; the button stays pinned |

Not designed on purpose: Family Sharing (off, SAYFIE.md 9.6), Android (Play Billing, its own record), Flowditor bundle (release 2), a one-time AI top-up (later).

---

## 8. Accessibility

- **Tiles:** a group labelled "Choose a plan"; each tile one button with the selected trait: "Monthly, Rp 30.000 a month. Selected." / "Yearly, Rp 300.000 a year, 2 months free." Selection is never colour alone (filled check versus empty circle, 2 pt versus 1 pt outline).
- **Main button** label is the visible title; its hint is the line above it ("Free for 1 month, then Rp 30.000 a month. Cancel anytime in Settings."), so a VoiceOver user who swipes straight to the button still hears the terms.
- **Order:** headline, tiles, the line, button, then the feature list. Give the pinned group an early sort priority (built note in `pro-plans` 11.1).
- **Results:** focus on the title; the announcement includes the trial end date.
- **Targets:** tiles at least 76 pt tall, whole tile tappable; text buttons (Restore, Redeem, Terms, Privacy) 44 pt; Plan rows 52 pt (built); Projects card actions 44 pt.
- **Contrast** (from `design/pro-plans/spec.md` 9.2, same tokens): `camText` on `camBg` 17.40:1; `camText2` on `camBg` 11.16:1; `accent` on `camBg` 9.39:1 (text and outlines); `camText2` on `camControl` 6.89:1 (notice messages). The ui-designer re-runs `pro-plans/mockup/contrast.py` for any new pair. No text below 4.5:1.
- **Reduce Motion:** selection changes without animation; result fade opacity only (built).
- **Dynamic Type:** up to xxxLarge tiles side by side and pinned; AX1, AX2 tiles stack, still pinned; AX3 to AX5 (`pinsLittle`) tiles and the line move to the top of the scroll and the pinned button carries the whole term: "Try 1 month free, then Rp 30.000 a month". Nothing truncates.
