Pro plans UX (2026-12-01): the built Get Pro sheet gains two side-by-side choices, Pro lifetime (first, selected) and Pro monthly, with the App Store's prices only; a monthly choice always says "Charged today, then each month until you cancel"; the Plan card learns five subscription states with Manage subscription; a monthly subscriber who buys lifetime is walked straight to Apple's subscription settings and reminded until the renewal is off; day 31, codes and every existing state re-checked; edge cases by severity, AX5, the screens to draw and open questions.

# Pro plans - UX

Written by the ux-designer on 2026-12-01. Related: [[ux]] and [[spec]] in `design/pro/` (approved 2026-11-17, the base this builds on), [[SAYFIE]] 9.2 to 9.9 (v0.13.53), [[decisions]] 2026-12-01 "Pricing: Pro lifetime $49 or Pro monthly $4", [[context]], [[product]], [[brand]].

**Sources read** (nothing in `repo/` changed, no `.pen` opened): `SAYFIE.md` 9.1 to 9.9 and 10; `eng/decisions.md` 2026-12-01; `design/pro/ux.md` and `spec.md`, and the PNGs `02a`, `03b`, `07b`; production `sayfie-app` at `3e81cf0` (read-only worktree): `GetProSheet`, `GetProModel`, `GetProPresenting`, `PlanCard`, `PlanSection`, `PlanActions`, `PriceLine`, `ProResultBody`, `MonthSummarySheet`, `Entitlement`, `ProPurchasing`, and in SayfieCore `GetProCopy`, `GetProState`, `PlanCardCopy`, `PlanNotice`, `MonthEndCopy`, `ProArrival`, `Access`; records 0093 to 0097, 0103, 0105, 0107.

**The rule for this round:** what is built wins. Every built state, word and layout stays unless the second product makes it untrue. Section 13 lists exactly what changes in code-facing copy.

---

## 0. In short

**My calls (each argued below):**

1. **Two tiles, side by side, in the pinned area**, above the one buy button. **Pro lifetime on the leading side and selected when the sheet opens**; Pro monthly on the trailing side. The built rule "the price and the action are always on screen together" now covers both prices.
2. **The buy button names what it buys and what it costs**: "Get Pro lifetime for $49.99" or "Get Pro monthly for $3.99 a month". One button, never two competing ones.
3. **Pro monthly always says, before the tap: "Charged today, then each month until you cancel. Cancel anytime in Settings."** No free period exists, so "charged today" is always true, and it is the sentence that prevents the category's number one complaint.
4. **The honest anchor is Sayfie's own two prices**, computed from StoreKit: "Lifetime costs about what 12 months of monthly do, then nothing more." No other app is named or implied, nothing is struck through, and the number is never typed.
5. **The Plan card names the plan and its next date**: "Pro monthly, Renews 1 January", "Ends 1 January", "Payment problem"; "Pro lifetime, Yours for good". **Manage subscription** is a row on every monthly state and opens Apple's own sheet inside Sayfie.
6. **A monthly subscriber who buys lifetime is not done when they pay.** The result says "One more step" and its primary button is **Stop Pro monthly** (Apple's sheet). Until the renewal is off, the Plan card says so, and Projects shows one card. If a renewal still happens, the card comes back once with **Ask Apple for a refund**.
7. **Day 31 needs one line changed** (the price line under its buttons). "Keep Pro" still reads right, and opens the same two-choice sheet with lifetime selected.
8. **Offer codes: no flow change.** Only the result words learn which product arrived. I recommend codes for lifetime only, never a free period on monthly (it would be the card-required trial by another name).
9. **Terms of Use and Privacy Policy links join the sheet**, because App Review asks for them on any screen that sells an auto-renewable subscription.

**Assumptions** (stated, not asked):

- Product IDs: the built `app.Sayfie.pro` stays the lifetime product (nothing is sold yet, so the display name can become "Sayfie Pro lifetime"); Pro monthly is a new product in its own subscription group. Gilfoyle owns this.
- Billing Grace Period is turned on in App Store Connect (Gilfoyle 1). The states below cover both with and without it.
- US prices on the App Store are price points, so the wireframes show "$49.99" and "$3.99"; the real strings are always StoreKit's `displayPrice`.
- iCloud backup (release 2, "bought Pro only") is out of scope; whether monthly counts is already an open decision.
- The marketing site's "never a subscription" is Jared's and Gilfoyle's, not this design's.

---

## 1. The user goals

| Who | Goal, in their words | What the screens must do |
|---|---|---|
| Dimas, a creator, day 31 | "I'll use this for years. Just let me pay once." | Lifetime already selected, its price on the button, one tap to Apple |
| Rina, a learner, unsure | "I don't want to spend $50 on something I might stop using." | Monthly one tap away, at the same size, with "Charged today, then each month until you cancel" before she taps |
| Rina, two months later | "How do I stop this?" | Settings, Plan, **Manage subscription**: Apple's sheet, inside Sayfie, no searching |
| Rina, month 5 | "I keep paying. Lifetime is cheaper now." | **Switch to Pro lifetime** on her Plan card, and after paying, a direct way to stop the monthly charge |
| Priya, card expired | "Why did my Pro tools lock?" | The Plan card says Apple couldn't take the payment, that Pro comes back by itself, and where to fix it |
| A follower with a code | "I have a lifetime code from a video." | Redeem a code, as built; the result names Pro lifetime |

Under all of them sits the business goal from 9.1 and the founder's brief: Pro is hard to refuse for its features, lifetime is hard to refuse for its price, and **nobody is ever charged by surprise**.

---

## 2. Which plan the user is on

The built `Access` has `pro`, `month`, `free`, `unknown`. Pro now has two sources and the monthly one has a life of its own. The screens need to know which, so I name them (Gilfoyle decides the types; these are the states the copy needs).

```mermaid
stateDiagram-v2
    Free --> Lifetime: buy lifetime, restore, code
    Month --> Lifetime: buy lifetime, restore, code
    Free --> Renewing: buy monthly
    Month --> Renewing: buy monthly
    Renewing --> Cancelled: auto-renew turned off
    Cancelled --> Renewing: turned back on
    Renewing --> Grace: renewal payment fails, grace on
    Grace --> Renewing: payment fixed
    Grace --> OnHold: grace runs out
    Renewing --> OnHold: payment fails, no grace
    OnHold --> Renewing: payment fixed (Apple retries up to 60 days)
    OnHold --> Lapsed: Apple stops retrying
    Cancelled --> Lapsed: end of the paid month
    Renewing --> Refunded: Apple refunds
    Renewing --> Lifetime: buy lifetime (monthly keeps renewing: the double-pay state)
```

| State | Effective access | What it means for the user |
|---|---|---|
| **Lifetime** | Pro | Paid once, for good |
| **Renewing** (monthly, auto-renew on) | Pro | Pays again on the renewal date |
| **Cancelled** (monthly, auto-renew off, inside the paid month) | Pro until the end date | Will not be charged again |
| **Grace** (renewal failed, grace period running) | Pro | Apple is retrying; nothing is locked yet |
| **On hold** (billing retry after grace, or with no grace) | **Free** (9.4) | Pro comes back by itself if the payment goes through |
| **Lapsed** (monthly ended: cancelled and ran out, or Apple stopped retrying) | Free, or Month if the Welcome Month is still running | 9.6: exactly like the end of the Welcome Month |
| **Refunded** (monthly) | Free, or Month | As the built lifetime refund (record 0107) |
| **Lifetime + Renewing** | Pro | **Paying twice.** The one state this design works hardest to end |
| **Lifetime + Cancelled** | Pro | Fine; the monthly runs out on its own |

- **Rule A from `design/pro/ux.md` 2.3 holds for every loss**: when monthly lapses, goes on hold or is refunded, Pro leaves at the next screen that opens. A take being recorded, a copy being saved, an open Edit page keep what they opened with. Gaining Pro still applies at once.
- **Rule B (what was made while Pro) holds unchanged**: a lapsed subscriber keeps everything, exactly as on day 31. 9.6 says so already.

---

## 3. The Get Pro sheet with two choices

### 3.1 What stays exactly as built

The large dark sheet, Close at the leading edge, "Sayfie Pro" in the bar, the month banner, "What Pro adds" and its lines, "Free stays free", the Apple ID line, Restore Purchases and Redeem a code, the pinned area with a hairline, every notice band and its words, the result body with its disc, Close and the swipe off while busy, `pinsLittle` from AX3, the announcements, the success haptic, and record 0097's carry-on (Done on Pro lets the tapped moment go through).

### 3.2 What changes

| Part | Built | New |
|---|---|---|
| Headline | "Pay once. Pro is yours for good." | **"One Pro. Pay once or monthly."** |
| Anchor line under it | none | **"Lifetime costs about what 12 months of monthly do, then nothing more."** Only when both prices are known (section 7) |
| Pinned area | Price line, button | **Two tiles**, the selection's line, the button |
| Price line | "$19.00 · One payment. Not a subscription." | The tiles carry the prices. The line under them says what the selection means (3.4) |
| Button | "Get Pro for $19.00" | **"Get Pro lifetime for $49.99"** or **"Get Pro monthly for $3.99 a month"** |
| Under Restore · Redeem | nothing | **"Terms of Use · Privacy Policy"**, two text buttons, 44 tall, opening in the built `SafariView` |
| Last item of the scroll | nothing | **"About Pro monthly"**: Apple's standard subscription terms in plain words (3.5) |
| A monthly subscriber opening it | (would be "Already Pro") | **Switch mode** (section 5) |
| Results | "Pro is yours" for every purchase | Lifetime as built; monthly **"Pro is on"** with its renewal date (3.6) |

### 3.3 Order and the default: lifetime first, selected

**Recommendation: Pro lifetime leading and selected on every open; Pro monthly trailing, one tap away, same size.**

Why:

- **The safe default is the one with no renewal.** If someone taps the button without reading, the worst outcome must be a one-time payment, never a subscription they didn't notice. Preselecting the subscription is the pattern behind the category's surprise-charge reviews (9.1).
- **It serves the founder's strategy honestly**: lifetime is the first thing seen, its price is on the button, and the anchor line beside it is a true fact about Sayfie's own prices.
- **It keeps the built sheet true**: "One payment. Not a subscription." stays the pinned line for the default selection, so most of the sheet's built behaviour is unchanged.
- **Equal weight, not a trick**: both tiles are the same size and style; selected differs only by its outline and check. No "Best value" badge (it is only true for people who stay longer than a year), no "Most popular" (we have no data), no strikethrough, no countdown.

**The selection resets to lifetime each time the sheet opens.** Remembering "monthly" across opens would make a stray tap next week a subscription.

Alternative considered: no preselection, two buttons ("Pay once" / "Pay monthly"). Simpler semantically, but two primary buttons compete, the pinned area grows taller, and at AX5 two three-line buttons leave no room. Rejected.

### 3.4 The tiles and the line under them

| | Pro lifetime tile | Pro monthly tile |
|---|---|---|
| Line 1 | (check) **Pro lifetime** | (circle) **Pro monthly** |
| Line 2 (the billed amount, the most prominent price) | **$49.99** | **$3.99** |
| Line 3 | one payment | a month |
| Selected | 2 pt `accent` outline, `checkmark.circle.fill` in `accent` | the same |
| Not selected | 1 pt `camLine` outline, `circle` in `camText2` | the same |

The line between the tiles and the button follows the selection:

| Selected | The line |
|---|---|
| Lifetime | **"One payment. Not a subscription."** (built words) |
| Monthly | **"Charged today, then each month until you cancel. Cancel anytime in Settings."** |
| Monthly, while the monthly is on hold | (the tile is unavailable, 4.3) |

- "Settings" here means both Sayfie's Settings (Manage subscription) and the iPhone's; both work, so the short word is true.
- **Never a per-day or per-week breakdown** ("just $0.13 a day"). The billed amount is the biggest price on the tile; App Review asks for exactly that, and it is the honest version.
- **In the Welcome Month** the monthly line is the same. The banner above already says "12 days left", so "Charged today" lets the user see the overlap without us lecturing them. (Founder 3 asks whether to say more.)

### 3.5 About Pro monthly (end of the scroll)

Small print, `captionMedium` `camText2`, under Terms of Use · Privacy Policy:

> **About Pro monthly.** Pro monthly renews automatically each month at the price shown until you cancel. Apple charges your Apple ID when you confirm, and again at each renewal. To avoid the next charge, cancel at least 24 hours before the renewal date, in Settings in Sayfie (Manage subscription) or in your Apple ID's subscriptions. There is no free trial: your Welcome Month is Sayfie's free month, and it needs no card.

Plain and complete, so App Review's subscription disclosure and the user's "what am I agreeing to" are answered in one place.

### 3.6 Every built state, re-checked for two products

| State | Built behaviour | With two products |
|---|---|---|
| **Loading the prices** | Spinner line "Getting the price from the App Store…", button "Get Pro" disabled | One request for both products. **Tiles show their names and a small spinner where the price goes**; no price, no "-", no placeholder number. Button "Get Pro", disabled. Line: "Getting prices from the App Store…". The tiles can be selected while loading (the button's words follow) |
| **Ready** | Price line, "Get Pro for $19.00" | Both prices on the tiles; the line and button per selection; the anchor line appears in the scroll |
| **Only one product came back** | n/a | **New.** Show only that product, as one full-width tile, selected. No message (the user has nothing to do). The anchor line stays hidden. See edge case E5 |
| **Offline, no price** | Notice "Can't reach the App Store right now." + **Try again** | Unchanged. The tiles are not drawn (no prices to show); the pinned area is the notice and Try again, as built |
| **Purchases turned off** (Screen Time) | Notice, button disabled, Restore and Redeem on | Unchanged. Tiles drawn with prices, selectable; button disabled |
| **Purchasing** | Button spinner "Waiting for the App Store…"; Close, Restore, Redeem off; no swipe | Unchanged, plus **the tiles are disabled** (dimmed to 45%), so the selection cannot change under Apple's sheet |
| **Cancelled by the user** | Back to ready, no message | Unchanged; the selection is kept |
| **Failed** | Notice "The purchase didn't go through." + "Try again" | Unchanged. "Try again" buys the same selection |
| **Not verified** | Notice, button back to Get Pro | Unchanged |
| **Pending** (Ask to Buy, the bank) | Result "Waiting for approval" + OK | Unchanged; the words fit a subscription too |
| **Purchased, lifetime** | Result "Pro is yours" / "Thank you. Every Pro tool is open now, and on any iPhone signed in to this Apple ID." | Unchanged |
| **Purchased, monthly** | n/a | **New result:** "Pro is on" / "Thank you. Every Pro tool is open now. Pro monthly renews on 1 January. You can cancel anytime in Settings." + Done. The date is the transaction's expiration date |
| **Restoring** | Spinner on Restore | Unchanged |
| **Restored, lifetime** | "Pro is back" / "Found on this Apple ID. You weren't charged again." | Unchanged |
| **Restored, an active monthly** | n/a | "Pro is back" / "Found Pro monthly on this Apple ID. It renews on 1 January. You weren't charged again." (cancelled: "…It ends on 1 January.") |
| **Restore found only an ended monthly** | "No Pro on this Apple ID…" | **New notice:** "Your Pro monthly ended on 3 March" / "Choose a way to pay below to turn Pro on again." The tiles stay. "No Pro on this Apple ID" would be wrong and would make them think they lost something |
| **Nothing to restore, Restore offline** | Notices | Unchanged |
| **A code arrives** | "Pro is yours" / "Your code worked. Every Pro tool is open now." | Lifetime: unchanged. A monthly code (if the founder ever allows one, founder 4): "Pro is on" / "Your code worked. Pro monthly renews on 1 April at the App Store's price, unless you cancel in Settings." A code arriving for a monthly subscriber: section 5's "One more step" |
| **Already Pro, lifetime** | "Pro is yours" / "Bought with this Apple ID…" + Done | Unchanged |
| **Already Pro, monthly** | n/a | **Switch mode** (section 5) |

**Our own words only, still.** No StoreKit error text, never "nothing was charged" (the built rule).

---

## 4. The Plan card in Settings

### 4.1 What stays

The section header, the card, its title row with the trailing fact in `accent`, the body sentences, the small line, the rows (Redeem a code, Restore Purchases), the notice line under the group, the Apple ID footer, Try again for Unknown, the pending line. Welcome Month, Free and Unknown keep their words, except the price line under Get Pro.

### 4.2 Every state

| State | Title | Trailing | Body | Inside the card | Rows |
|---|---|---|---|---|---|
| **Welcome Month** (built) | Welcome Month | "12 days left" / "Last day" | Built | **Get Pro**; under it **"Pro lifetime $49.99, or Pro monthly $3.99 a month."** (no prices: "Pay once, or monthly.") | Redeem a code; Restore Purchases |
| **Free** (built) | Free | - | Built; small line per 4.3 | Get Pro, the same price line | Redeem a code; Restore Purchases |
| **Pro lifetime** | **Pro lifetime** (was "Sayfie Pro") | Yours for good | Built: "Save and share in 1080p, including every take you've already recorded. Every Pro tool is open." / "Paid once with your Apple ID. On a new iPhone, Restore Purchases brings it back." | - | None (built) |
| **Pro monthly, renewing** | Pro monthly | **Renews 1 January** | "Save and share in 1080p, including every take you've already recorded. Every Pro tool is open." / **"Renews on 1 January for $3.99. Cancel anytime, at least a day before."** | - | **Manage subscription**; **Switch to Pro lifetime**; Redeem a code; Restore Purchases |
| **Pro monthly, cancelled** | Pro monthly | **Ends 1 January** | "Pro monthly is cancelled, so you won't be charged again. Every Pro tool stays open until 1 January, then Sayfie is free. Everything you made stays." | - | Manage subscription; **Get Pro lifetime**; Redeem a code; Restore Purchases |
| **Pro monthly, grace** | Pro monthly | **Payment problem** | The Pro sentence, then a notice band (`exclamationmark.circle`): **"Apple couldn't take your payment. Pro stays on until 18 December while Apple tries again."** | **Update payment** (secondary) | Manage subscription; Redeem a code; Restore Purchases |
| **On hold** (billing retry, access lost) | Free | **On hold** | The Free body; in place of the small line, a notice band: **"Pro monthly is on hold: Apple couldn't take the payment. Update it and Pro comes back by itself."** | **Update payment** (primary). No Get Pro here (4.4) | Manage subscription; Redeem a code; Restore Purchases |
| **Lapsed** | Free | - | The Free body; small line **"Your Pro monthly ended on 1 January."** | Get Pro, the price line | Redeem a code; Restore Purchases |
| **Refunded, monthly** | Free | - | The Free body; small line **"Your Pro monthly was refunded, so Sayfie is free again. Everything you made stays."** | Get Pro, the price line | Redeem a code; Restore Purchases |
| **Refunded, lifetime** (built, record 0107) | Free | - | Built small line, unchanged | Get Pro | Redeem a code; Restore Purchases |
| **Lifetime + monthly renewing** | Pro lifetime | Yours for good | The lifetime body, then a notice band (`exclamationmark.circle`): **"Pro monthly still renews on 1 January for $3.99. You have Pro lifetime, so you don't need it."** | **Stop Pro monthly** (primary) | None |
| **Lifetime + monthly cancelled** | Pro lifetime | Yours for good | The lifetime body; small line **"Pro monthly won't renew. It ends on 1 January."** (until that date, then nothing) | - | None |
| **Pending** (built, over Month or Free) | As the plan | As the plan | Built pending line | Get Pro stays | As the plan |

Notes:

- **The trailing fact is the next thing that happens to the user's money or access.** "Renews 1 January" is the single most useful anti-surprise sentence in the app, so it is where the eye goes first, as "12 days left" is in the month.
- **Manage subscription** is an `accent` action row like Redeem a code, no chevron. It opens Apple's manage-subscriptions sheet over Settings (inside Sayfie, no app switch). VoiceOver hint: "Opens Apple's subscription settings, where you can cancel or change Pro monthly."
- **Switch to Pro lifetime** opens the Get Pro sheet in switch mode (section 5). On a cancelled monthly the same row reads **Get Pro lifetime** and opens the normal sheet with lifetime selected, because there is no double payment to warn about.
- **Update payment** opens Apple's payment-method page for the Apple ID (Gilfoyle 4 confirms the route). The words "Apple couldn't take your payment" never say "your card was declined": we don't know why, and it is Apple's to say.
- **Small line priority on Free** (only one shows): refunded monthly, refunded lifetime, lapsed monthly, then the built "Your Welcome Month ended on…". The most recent fact wins.
- **The footer** (built Apple ID line) stays. For any monthly state it gains nothing; Manage subscription carries the how.

### 4.3 Why no Get Pro on "On hold"

The user is a subscriber whose payment failed. The honest next step is fixing the payment, after which Pro returns with nothing to buy. Putting "Get Pro" (lifetime, $49.99) as the big button at that moment is an upsell to someone in trouble. Lifetime stays reachable from any PRO tag; there the sheet shows the monthly tile as on hold (4.4).

### 4.4 The Get Pro sheet when monthly is on hold

The monthly tile is drawn **disabled** with line 3 reading "on hold", and a notice above the button: **"Your Pro monthly is on hold"** / "Update your payment in Settings and it comes back by itself, or choose Pro lifetime." Lifetime stays selected and buyable. If they buy lifetime, the monthly is still a live subscription in retry, so the result follows section 5's "One more step".

---

## 5. A monthly subscriber buys lifetime

**The problem:** Apple treats the two as separate products. Buying lifetime does not cancel Pro monthly, and Apple does not refund the rest of the month. Without help, Rina pays $49.99 and then $3.99 next month, and every month after, for something she already owns. That is the exact review the category is known for, except this time she would be right.

**The principle:** warn before, act right after, remind until it's fixed, and if a charge slips through, show the way to a refund. Never make the warning a wall between her and the purchase.

### F-S. The flow

1. **Settings, Plan card (Pro monthly, renewing): Switch to Pro lifetime.**
2. **Get Pro in switch mode.** The bar still says "Sayfie Pro". The scroll shows:
   - headline **"Switch to Pro lifetime"**;
   - the anchor line ("Lifetime costs about what 12 months of monthly do, then nothing more.");
   - "What Pro adds" is **hidden** (she already has all of it) and replaced by one sentence: "You keep every Pro tool. You stop paying each month.";
   - the Apple ID line, Restore · Redeem, Terms · Privacy.
   
   The pinned area shows **one lifetime tile** (selected) and, in place of the second tile, a quiet "Your plan: Pro monthly, renews 1 January" row (not selectable). Above the button, an information band (`info.circle`, not a warning colour):
   
   > **Apple won't stop Pro monthly for you**
   > After you buy, Sayfie takes you to Apple's subscription settings to cancel it. The days you've already paid for aren't refunded.
   
   Button: **Get Pro lifetime for $49.99**.
3. **Apple's payment sheet**, Face ID.
4. **The result is not "Done".** The body becomes:
   - disc with a check, **"Pro lifetime is yours"**;
   - "One more step: Pro monthly still renews on 1 January. Stop it so you aren't charged again.";
   - pinned: **Stop Pro monthly** (primary), **Later** (secondary, full width, same height).
   
   VoiceOver focus lands on the title; the announcement is "Pro lifetime is yours. One more step."
5. **Stop Pro monthly** opens Apple's manage-subscriptions sheet over Get Pro. She taps Cancel Subscription and confirms in Apple's UI.
6. **Apple's sheet closes.** Sayfie reads the renewal state again (up to about 5 s, a spinner and "Checking with the App Store…" in place of the buttons).
   - **Auto-renew is off:** the body becomes disc with a check, **"All set"**, "Pro monthly won't renew. It ends on 1 January, and Pro lifetime keeps every tool open after that." + **Done**.
   - **Still renewing** (she closed Apple's sheet without cancelling): the step 4 body stays, its sentence unchanged. No scolding.
   - **Can't tell** (the check timed out, offline): "Couldn't check with the App Store. Your Plan card in Settings will show whether Pro monthly still renews." + **Done**. The Plan card is the source of truth from here.
7. **Later** closes the sheet. The Plan card shows **Lifetime + monthly renewing** (4.2) with **Stop Pro monthly**.

### F-S2. The reminder on Projects

- **When:** the next time Projects shows while the state is Lifetime + monthly renewing, **once**, in Projects' one card slot (record 0109: one card at a time; this one outranks storage cards, because it is about money).
- **Card:** title **"You still have Pro monthly"**, body "It renews on 1 January for $3.99. You have Pro lifetime, so you don't need it.", **Stop Pro monthly** (text button) and ✕.
- ✕ or Stop Pro monthly marks it done. It does not come back by itself (PRV-4), **except** in F-S3.

### F-S3. If a renewal is charged anyway

- **When:** a renewal transaction for Pro monthly arrives dated after the lifetime purchase.
- **Card, once:** **"Pro monthly renewed on 1 January"** / "You were charged $3.99, but you have Pro lifetime. Stop Pro monthly, and you can ask Apple for a refund." Buttons: **Stop Pro monthly**, **Ask Apple for a refund** (StoreKit's refund request sheet for that transaction), ✕.
- Apple decides refunds. We only open the door and never promise the outcome ("you can ask", never "you'll get").

### F-S4. The same rule, wherever the double state comes from

The Plan card's double state and F-S2 apply whatever the order: a lifetime code redeemed by a monthly subscriber, lifetime bought on another iPhone, a monthly code redeemed by a lifetime owner, a restore that finds both. One rule: **Lifetime + monthly renewing always shows Stop Pro monthly.**

### Alternatives considered

| Option | Why not |
|---|---|
| Cancel first, then buy | Two trips to Apple's sheets before paying; some people stop halfway and end up with neither changed. Buying first, then going straight to Apple's sheet, is one flow with the motivation still high |
| Block lifetime for monthly subscribers until they cancel | Makes upgrading harder than staying; reads as a trap |
| Only a warning before buying | People forget the warning the moment they see "Pro is yours". The action must come right after the purchase |
| Cancel the subscription for them | Not possible: only the user can turn off auto-renew, in Apple's UI |

---

## 6. Day 31 and the summary

**What I checked:** `MonthEndCopy` and `MonthSummarySheet` as built.

| Item | Built | Still true? | Change |
|---|---|---|---|
| Card: "Your Welcome Month is over" / "In your Welcome Month you recorded 9 takes…" / See your month | Yes | Yes | None |
| Summary title, dates, tiles, Day 1 row | Yes | Yes | None |
| "What happens now" sentences ("Everything you made stays. From today, Sayfie is free…", the kept extras, "Tools marked PRO need Pro from today.") | Yes | Yes | None |
| **Keep Pro** | Opens Get Pro | Yes: "keep" fits both ways to pay, and lifetime is selected | None |
| **Carry on free** | Closes | Yes | None |
| Line under the buttons: "One payment of $19.00. Not a subscription." | Yes | **No** | **"Pro lifetime $49.99, or Pro monthly $3.99 a month."**; no prices: **"Pay once, or monthly."** |
| Keep Pro's VoiceOver hint | (the Get Pro hint) | Needs both prices | "Opens Sayfie Pro. Pro lifetime $49.99, or Pro monthly $3.99 a month." |

- **No different default on day 31.** It is the same sheet with lifetime selected. A day-31 "try monthly" default would turn the most emotional moment of the product into the moment people slip into a subscription.
- **No discount on day 31** (9.6 forbids automatic patterns). Nothing here changes during a campaign; the App Store's temporary price simply shows as the price.

---

## 7. The price comparison copy

"Pay once. About what speaking apps charge for a month." is untrue at $49. Three honest options, none naming or implying another app:

| | Copy (on Get Pro, under the headline) | Honest because | Risk |
|---|---|---|---|
| **A (recommended)** | **"Lifetime costs about what 12 months of monthly do, then nothing more."** | Computed on the phone from StoreKit's two prices in the same storefront (`floor(lifetime / monthly)`), so it is true in every country and after every price change. It compares Sayfie with Sayfie | During a lifetime campaign (50% off), it reads "about what 6 months…", which is true and is the campaign's best argument. Shown only when the result is between 2 and 36; otherwise hidden |
| B | "No renewals. Every Pro feature on your iPhone, now and later." | States 9.6's lifetime promise; no comparison at all | Weaker as an anchor; "now and later" must stay true (founder 5) |
| C | "Many video and speaking apps charge more than this every month." | True on 2026-12-01 for the monthly price | A category claim that needs [VERIFY] before every release, and it only fits the monthly price. Brand rule: no competitor attacks. Not recommended |

**Recommendation: A under the headline; B's second sentence goes in the lifetime choice's VoiceOver hint** ("No renewals. Every Pro feature on your iPhone, now and later.") so the promise is said without another visible line.

Rules for A: computed only from the two `Product.price` decimals, never typed; "about" because it is rounded down; hidden while either price is loading, when only one product came back, and in switch mode it stays (it is the switch's argument). It never appears outside Get Pro (not on the Plan card, not on day 31: those are not selling moments).

---

## 8. Offer codes

**The flow is unchanged** (`design/pro/ux.md` F5, record 0094): Redeem a code on the Plan card and on Get Pro opens Apple's code sheet; Apple explains wrong or expired codes; a code through Apple's link arrives at the next launch and shows the built "Pro is on" card.

What changes:

1. **Result words name the product** (3.6): lifetime "Your code worked. Every Pro tool is open now." (built); a monthly code, if ever used, names the renewal.
2. **A lifetime code for a monthly subscriber** goes to section 5 step 4 ("One more step") on Get Pro, and to the Plan card's double state in Settings.
3. **The Projects "Pro is on" card** (record 0105) for a code arriving from Apple's link: unchanged words.
4. **Recommendation: codes are for Pro lifetime only.** A code that gives free months of Pro monthly is a free trial that becomes a charge, exactly what 9.2 and the decision of 2026-12-01 rule out. A code that lowers the monthly price is honest but adds nothing the lifetime campaign doesn't do better. (Founder 4.)
5. **[VERIFY, already in 9.6]** offer codes for a non-consumable and the iOS version that redeems them in the app. If the iPhone is too old, Apple's sheet shows its own error; Sayfie's built "Couldn't open the code sheet" covers only a sheet that never opens. The campaign page on `sayfie.app` should name the iOS version.

---

## 9. Wireframes (iPhone XR, 414 x 896 pt)

### 9.1 Get Pro, Free, lifetime selected (default text size)

```
+----------------------------------------------+
| (x)              Sayfie Pro                  |  built bar
|                                              |
| One Pro. Pay once or monthly.                |  title2
| Lifetime costs about what 12 months of       |  row camText2; only with both prices
| monthly do, then nothing more.               |
|                                              |
|  What Pro adds                               |  built, unchanged
|  [hd]  Save and share in 1080p, including    |
|        every take you've already recorded    |
|  [inf] Takes as long as you need             |
|  [cc]  Captions in your videos               |
|  [pip] Two cameras at once                   |
|  [img] B-roll from your photos and videos    |
|  [cut] Tight cuts in Split take              |
|  [Aa]  Four more cover styles                |
|  Free stays free: no watermark, no limit on  |
|  scripts or takes.                           |
|  Pro belongs to your Apple ID. There's no    |
|  Sayfie account.                             |
|   Restore Purchases   ·   Redeem a code      |  built, 44 tall
|   Terms of Use   ·   Privacy Policy          |  NEW, 44 tall, accent
|  About Pro monthly. Pro monthly renews       |  NEW, captionMedium camText2
|  automatically each month ...                |
|----------------------------------------------|  pinned, hairline
| +--------------------+ +--------------------+|
| | (v) Pro lifetime   | | ( ) Pro monthly    ||  tiles: min 76 tall, 10 apart
| |     $49.99         | |     $3.99          ||  price title3 bold camText
| |     one payment    | |     a month        ||  captionMedium camText2
| +====================+ +--------------------+|  selected: 2 pt accent; other 1 pt camLine
|      One payment. Not a subscription.        |  subheadlineMedium camText2, centred
| [###### Get Pro lifetime for $49.99 ######]  |  primary, tall (52)
+----------------------------------------------+
```

### 9.2 Monthly selected (only the pinned area changes)

```
|----------------------------------------------|
| +--------------------+ +--------------------+|
| | ( ) Pro lifetime   | | (v) Pro monthly    ||
| |     $49.99         | |     $3.99          ||
| |     one payment    | |     a month        ||
| +--------------------+ +====================+|
|  Charged today, then each month until you    |  two lines max at default size
|  cancel. Cancel anytime in Settings.         |
| [## Get Pro monthly for $3.99 a month ##]    |
+----------------------------------------------+
```

### 9.3 Loading the prices

```
|----------------------------------------------|
| +--------------------+ +--------------------+|
| | (v) Pro lifetime   | | ( ) Pro monthly    ||
| |     (spinner)      | |     (spinner)      ||  no price, no placeholder text
| +--------------------+ +--------------------+|
|  (spinner) Getting prices from the App Store…|
| [                 Get Pro                 ]  |  disabled, 0.45
+----------------------------------------------+
```

### 9.4 Switch mode (a monthly subscriber)

```
+----------------------------------------------+
| (x)              Sayfie Pro                  |
|                                              |
| Switch to Pro lifetime                       |  title2
| Lifetime costs about what 12 months of       |
| monthly do, then nothing more.               |
| You keep every Pro tool. You stop paying     |  row camText
| each month.                                  |
|  Pro belongs to your Apple ID. ...           |
|   Restore Purchases   ·   Redeem a code      |
|   Terms of Use   ·   Privacy Policy          |
|----------------------------------------------|
| +------------------------------------------+ |
| | (v) Pro lifetime          $49.99         | |  one full-width tile
| |     one payment                          | |
| +==========================================+ |
|  Your plan: Pro monthly, renews 1 January    |  captionMedium camText2, not a control
| +------------------------------------------+ |
| | (i) Apple won't stop Pro monthly for you | |  NoticeBand with title
| |     After you buy, Sayfie takes you to   | |
| |     Apple's subscription settings to     | |
| |     cancel it. The days you've already   | |
| |     paid for aren't refunded.            | |
| +------------------------------------------+ |
| [###### Get Pro lifetime for $49.99 ######]  |
+----------------------------------------------+
```

### 9.5 After the switch: one more step

```
+----------------------------------------------+
| (x)              Sayfie Pro                  |  Close works (nothing is lost)
|                                              |
|                    ( v )                     |  56 mint disc
|            Pro lifetime is yours             |  title2
|   One more step: Pro monthly still renews    |  row camText2, centred
|   on 1 January. Stop it so you aren't        |
|   charged again.                             |
|                                              |
|----------------------------------------------|
| [########## Stop Pro monthly ###########]    |  primary
| [                 Later                  ]   |  secondary, same height
+----------------------------------------------+
```

"All set" replaces the body after a confirmed cancel, with **Done** alone.

### 9.6 Plan card: Pro monthly, renewing

```
| Plan                                         |
| +------------------------------------------+ |
| | Pro monthly          Renews 1 January    | |  headline / rowBold accent
| | Save and share in 1080p, including every | |
| | take you've already recorded. Every Pro  | |
| | tool is open.                            | |
| | Renews on 1 January for $3.99. Cancel    | |
| | anytime, at least a day before.          | |
| |------------------------------------------| |
| | Manage subscription                      | |  action rows, accent, 52 tall
| |   ----------------------------------     | |
| | Switch to Pro lifetime                   | |
| |   ----------------------------------     | |
| | Redeem a code                            | |
| |   ----------------------------------     | |
| | Restore Purchases                        | |
| +------------------------------------------+ |
| Pro belongs to your Apple ID. There's no     |
| Sayfie account.                              |
```

### 9.7 Plan card: paying twice

```
| +------------------------------------------+ |
| | Pro lifetime            Yours for good   | |
| | Save and share in 1080p, ... Every Pro   | |
| | tool is open.                            | |
| | Paid once with your Apple ID. ...        | |
| | +--------------------------------------+ | |
| | | (!) Pro monthly still renews on      | | |  NoticeBand, camControl
| | |     1 January for $3.99. You have    | | |
| | |     Pro lifetime, so you don't need  | | |
| | |     it.                              | | |
| | +--------------------------------------+ | |
| | [######## Stop Pro monthly ##########]  | |  primary
| +------------------------------------------+ |
```

### 9.8 Plan card: on hold

```
| +------------------------------------------+ |
| | Free                            On hold  | |
| | Record in full quality, up to 9 minutes  | |
| | a take. Save and share in 720p.          | |
| | As many scripts and takes as you like,   | |
| | with no watermark.                       | |
| | +--------------------------------------+ | |
| | | (!) Pro monthly is on hold: Apple    | | |
| | |     couldn't take the payment.       | | |
| | |     Update it and Pro comes back by  | | |
| | |     itself.                          | | |
| | +--------------------------------------+ | |
| | [########## Update payment ##########]  | |
| |------------------------------------------| |
| | Manage subscription                      | |
| | Redeem a code                            | |
| | Restore Purchases                        | |
| +------------------------------------------+ |
```

### 9.9 Get Pro at AX5 (whole scroll, monthly selected)

```
+----------------------------------------------+
| (x)       Sayfie Pro                         |
| One Pro.                                     |
| Pay once                                     |
| or monthly.                                  |
| +------------------------------------------+ |  tiles stacked, full width,
| | ( ) Pro                                  | |  in the scroll, at the TOP,
| |     lifetime                             | |  before What Pro adds
| |     $49.99                               | |
| |     one                                  | |
| |     payment                              | |
| +------------------------------------------+ |
| +==========================================+ |
| | (v) Pro                                  | |
| |     monthly                              | |
| |     $3.99                                | |
| |     a month                              | |
| +==========================================+ |
| Charged today,                               |  the selection's line, under
| then each                                    |  the tiles, in the scroll
| month until                                  |
| you cancel.                                  |
| ...                                          |
| Lifetime costs                               |  the anchor after the line
| ...                                          |
| What Pro adds ...                            |
|----------------------------------------------|
| [ Get Pro                                ]   |  pinned: the button only
| [ monthly for                            ]   |  (built pinsLittle rule)
| [ $3.99 a                                ]   |
| [ month                                  ]   |
+----------------------------------------------+
```

---

## 10. Edge cases, by severity

Chosen for harm to the user or to App Review, not for completeness.

| # | Severity | Case | What happens |
|---|---|---|---|
| E1 | **Critical** | A monthly subscriber buys lifetime and keeps being charged | Section 5: warning before, Stop Pro monthly right after, Plan card until fixed, one Projects card, a refund path if a renewal slips through |
| E2 | **Critical** | Someone subscribes without realising it renews | Lifetime is the default; monthly says "Charged today, then each month until you cancel" before the tap and in the button's VoiceOver hint; Apple's sheet says it again; the result names the renewal date; the Plan card's trailing fact is the renewal date |
| E3 | **Critical (App Review)** | The sheet sells a subscription without Terms of Use and Privacy Policy links, or with a derived price louder than the billed one | Links added (3.2); the billed amount is the largest price on each tile; no per-day maths |
| E4 | **High** | Monthly expires during a take, an export or an open Edit page | Rule A: nothing changes in front of the user; Pro leaves at the next screen |
| E5 | **High** | Only one product comes back (the subscription not yet approved, a storefront without it) | Show the one product alone, full width, selected; hide the anchor. Never show a price we don't have |
| E6 | **High** | Renewal day while offline: the phone's cached entitlement expires before the renewal transaction downloads | The user sees PRO tags on a plan they are paying for. Gilfoyle 2: keep the last known monthly for a short tolerance (I suggest until the app next reaches the App Store, at most 3 days past the date) |
| E7 | **High** | Payment fails at renewal | With grace on: Pro stays, the card says "Payment problem" and the date. Without grace or after it: Free, "On hold", Update payment, no Get Pro push |
| E8 | **High** | Apple's own billing-issue message appears while the camera is recording | Gilfoyle 3: defer StoreKit messages while recording or exporting, show them at the next calm screen |
| E9 | **Medium** | Restore finds only an ended monthly | "Your Pro monthly ended on 3 March", not "No Pro on this Apple ID" |
| E10 | **Medium** | Monthly bought inside the Welcome Month | Charged today (the line says so); the month's remaining days are no longer what grants Pro. If the monthly is cancelled and runs out while the month is still open, the user is back on the Welcome Month, not Free (access is "lifetime or monthly or month") |
| E11 | **Medium** | The selection changes while a purchase runs | Tiles disabled while purchasing |
| E12 | **Medium** | Apple's manage sheet closes but the new renewal state arrives late | "Checking with the App Store…" up to about 5 s, then "Couldn't check…", and the Plan card stays the truth |
| E13 | **Medium** | Monthly refunded while the user is inside a Pro tool | Rule A; the Plan card says refunded at the next visit |
| E14 | **Low** | Price increase on the subscription later | Apple asks for consent with its own message; the Plan card shows the renewal price StoreKit reports. Nothing to design now (9.6: start at the price meant to last) |
| E15 | **Low** | A temporary price (campaign) on lifetime | The tiles show whatever StoreKit says; the anchor line recomputes. No "sale" badge, no end date in the app (we cannot read it from StoreKit honestly) |

Not designed, on purpose: Family Sharing (off on both products, 9.6), upgrades inside the subscription group (one product only), Android (sold separately).

---

## 11. Accessibility

### 11.1 VoiceOver on the two choices

- **The two tiles are a group** labelled "How to pay" (an `accessibilityElement(children: .contain)` container), so VoiceOver says the group's name on entering.
- **Each tile is one element**, a button with the selected trait when selected:
  - "Pro lifetime, $49.99, one payment. Selected." Hint: "No renewals. Every Pro feature on your iPhone, now and later."
  - "Pro monthly, $3.99 a month." Hint: "Charged today, then each month until you cancel."
- **The buy button repeats the facts**, because a VoiceOver user may swipe straight to it: label "Get Pro monthly for $3.99 a month", hint "Charged today, then each month until you cancel. Cancel anytime in Settings." Lifetime: hint "One payment. Not a subscription."
- **Changing the selection does not announce** beyond the selected trait; the button's label already changes.
- **Loading tiles** read "Pro lifetime, getting the price." Never a number.
- **Results** keep the built focus on the title. "One more step" is part of the announcement so the user knows the job is not finished.
- **Switch mode's "Your plan" row** is a static text, not a button: "Your plan: Pro monthly, renews 1 January."
- **Rotor order:** headline, anchor, tiles group, the selection's line, button, then the scroll's rest. At default sizes the pinned area comes after the scroll in the tree; put the tiles' group early with `accessibilitySortPriority` so a VoiceOver user meets the choice before 30 swipes of feature list. (Gilfoyle 9.)

### 11.2 Dynamic Type

| Size | Tiles | The selection's line | Button |
|---|---|---|---|
| Up to xxxLarge | Side by side, pinned. If a localized price or name does not fit (`ViewThatFits`), they stack, still pinned | Pinned | Pinned |
| AX1, AX2 | Stacked, full width, **in the scroll at the top** | Pinned | Pinned |
| AX3 to AX5 (built `pinsLittle`) | Stacked in the scroll at the top | **In the scroll, right under the tiles** | Pinned alone; its label wraps, never truncates |

- Nothing truncates anywhere: names, prices and lines wrap.
- At AX5 the button's label is the selection's whole price ("Get Pro monthly for $3.99 a month"), so the price and the action are still together on screen, which is the built rule.
- Plan card rows at AX5: four rows on a renewing monthly; each grows, none truncate (built `rowFrame`). The trailing fact moves under the title (built).

### 11.3 Contrast and touch targets

| Pair | Ratio | Use |
|---|---|---|
| `accent` #F0B449 on `camBg` #1A1A1A | 9.39 : 1 (from `design/pro/spec.md`) | Selected outline, check glyph, action rows, trailing facts |
| `camText` on `camBg` | well over 7 : 1 | Tile names and prices |
| `camText2` (white 79%) on `camBg` | about 11 : 1 (computed, ui-designer to re-run `design/pro/scripts/contrast.py`) | Tile line 3, the selection's line, small print |
| `camText2` on `camControl` | about 5.5 : 1 | Notice bands |
| Unselected circle glyph `camText2` on `camBg` | about 11 : 1 | Non-text, needs 3 : 1 |

- **Selection is never colour alone**: the check-filled circle against the empty circle, and a 2 pt against a 1 pt outline.
- **Targets**: tiles at least 76 pt tall and the whole tile tappable; Terms and Privacy 44 tall; action rows 52 (built); Stop Pro monthly and Later full width, 52.
- **Increase Contrast**: the accent's high-contrast value (#FFC766) for the selected outline and glyph, the unselected outline 1.5 pt (as the built outlined PRO tag).
- **Reduce Motion**: selection changes without animation; the built result fade stays opacity only.

---

## 12. UX copy, all new or changed strings

### Get Pro sheet

| Where | Copy |
|---|---|
| Headline | One Pro. Pay once or monthly. |
| Headline, switch mode | Switch to Pro lifetime |
| Anchor (computed) | Lifetime costs about what {n} months of monthly do, then nothing more. |
| Switch mode sentence | You keep every Pro tool. You stop paying each month. |
| Tiles' group (VoiceOver) | How to pay |
| Lifetime tile | Pro lifetime / {price} / one payment |
| Monthly tile | Pro monthly / {price} / a month |
| Monthly tile on hold | Pro monthly / {price} / on hold |
| Line, lifetime | One payment. Not a subscription. |
| Line, monthly | Charged today, then each month until you cancel. Cancel anytime in Settings. |
| Loading | Getting prices from the App Store… |
| Button, lifetime | Get Pro lifetime for {price} |
| Button, monthly | Get Pro monthly for {price} a month |
| Button, loading | Get Pro |
| Links | Terms of Use · Privacy Policy |
| Small print | About Pro monthly. Pro monthly renews automatically each month at the price shown until you cancel. Apple charges your Apple ID when you confirm, and again at each renewal. To avoid the next charge, cancel at least 24 hours before the renewal date, in Settings in Sayfie (Manage subscription) or in your Apple ID's subscriptions. There is no free trial: your Welcome Month is Sayfie's free month, and it needs no card. |
| Switch notice | **Apple won't stop Pro monthly for you** / After you buy, Sayfie takes you to Apple's subscription settings to cancel it. The days you've already paid for aren't refunded. |
| Switch, your plan | Your plan: Pro monthly, renews {date} |
| On-hold notice | **Your Pro monthly is on hold** / Update your payment in Settings and it comes back by itself, or choose Pro lifetime. |
| Restore found ended monthly | **Your Pro monthly ended on {date}** / Choose a way to pay below to turn Pro on again. |

### Results

| Result | Title | Words | Buttons |
|---|---|---|---|
| Monthly bought | Pro is on | Thank you. Every Pro tool is open now. Pro monthly renews on {date}. You can cancel anytime in Settings. | Done |
| Monthly restored | Pro is back | Found Pro monthly on this Apple ID. It renews on {date}. You weren't charged again. ("…It ends on {date}." when cancelled) | Done |
| Lifetime bought by a subscriber | Pro lifetime is yours | One more step: Pro monthly still renews on {date}. Stop it so you aren't charged again. | Stop Pro monthly / Later |
| Checking | (body unchanged) | Checking with the App Store… | (spinner) |
| Stopped | All set | Pro monthly won't renew. It ends on {date}, and Pro lifetime keeps every tool open after that. | Done |
| Couldn't check | Pro lifetime is yours | Couldn't check with the App Store. Your Plan card in Settings will show whether Pro monthly still renews. | Done |
| Monthly code (only if allowed) | Pro is on | Your code worked. Pro monthly renews on {date} at the App Store's price, unless you cancel in Settings. | Done |

### Plan card

| State | Title / trailing | Body, small line, notice |
|---|---|---|
| Month, Free: price line | - | Pro lifetime {price}, or Pro monthly {price} a month. / no prices: Pay once, or monthly. |
| Get Pro hint | - | Opens Sayfie Pro. Pro lifetime {price}, or Pro monthly {price} a month. / no prices: Opens Sayfie Pro. |
| Lifetime | Pro lifetime / Yours for good | built body |
| Renewing | Pro monthly / Renews {date} | Save and share in 1080p, including every take you've already recorded. Every Pro tool is open. / Renews on {date} for {price}. Cancel anytime, at least a day before. |
| Cancelled | Pro monthly / Ends {date} | Pro monthly is cancelled, so you won't be charged again. Every Pro tool stays open until {date}, then Sayfie is free. Everything you made stays. |
| Grace | Pro monthly / Payment problem | Apple couldn't take your payment. Pro stays on until {date} while Apple tries again. |
| On hold | Free / On hold | Pro monthly is on hold: Apple couldn't take the payment. Update it and Pro comes back by itself. |
| Lapsed | Free | Your Pro monthly ended on {date}. |
| Refunded monthly | Free | Your Pro monthly was refunded, so Sayfie is free again. Everything you made stays. |
| Paying twice | Pro lifetime / Yours for good | Pro monthly still renews on {date} for {price}. You have Pro lifetime, so you don't need it. |
| Lifetime + cancelled monthly | Pro lifetime / Yours for good | Pro monthly won't renew. It ends on {date}. |
| Rows and buttons | - | Manage subscription · Switch to Pro lifetime · Get Pro lifetime · Update payment · Stop Pro monthly |
| Manage subscription hint | - | Opens Apple's subscription settings, where you can cancel or change Pro monthly. |
| Update payment hint | - | Opens your Apple ID's payment settings. |

### Projects cards

| Card | Title | Body | Buttons |
|---|---|---|---|
| Still renewing (F-S2) | You still have Pro monthly | It renews on {date} for {price}. You have Pro lifetime, so you don't need it. | Stop Pro monthly · ✕ |
| Renewed anyway (F-S3) | Pro monthly renewed on {date} | You were charged {price}, but you have Pro lifetime. Stop Pro monthly, and you can ask Apple for a refund. | Stop Pro monthly · Ask Apple for a refund · ✕ |

### Day 31

| Where | Copy |
|---|---|
| Line under Keep Pro / Carry on free | Pro lifetime {price}, or Pro monthly {price} a month. / no prices: Pay once, or monthly. |

**Words I avoided, on purpose:** "Best value", "Save X%", "Only $0.13 a day", "Limited time", "Unlock", "Upgrade now", "Subscribe" (the button says "Get Pro monthly" so the product name carries the meaning, and the line right above says it renews), "Cancel" on a button that does not cancel anything in Sayfie (hence "Stop Pro monthly").

---

## 13. What changes in built code-facing copy (for Gilfoyle's round)

| Built | Change |
|---|---|
| `GetProCopy.headline` "Pay once. Pro is yours for good." | "One Pro. Pay once or monthly." |
| `GetProCopy.priceLine(_:)` "{price} · One payment. Not a subscription." | Becomes the selection's line (lifetime keeps "One payment. Not a subscription.") |
| `GetProCopy.loadingPrice` "Getting the price from the App Store…" | "Getting prices from the App Store…" |
| `GetProState.button` "Get Pro for {price}" | "Get Pro lifetime for {price}" / "Get Pro monthly for {price} a month" |
| `GetProResult` | Adds monthly purchased, monthly restored, one more step, all set, couldn't check |
| `GetProNotice` | Adds the switch notice, on hold, ended monthly |
| `PlanCardCopy.priceLine(_:)` and `getProHint(_:)` | Two prices (section 12) |
| `PlanCardCopy` Pro title "Sayfie Pro" | "Pro lifetime" |
| `PlanCardCopy` | Adds the monthly states and the double state |
| `PlanCardCopy.refundLine` | Gains a monthly wording |
| `MonthSummarySheet`'s line | Uses the new `priceLine` |

Unchanged on purpose: every Pro moment ("Get Pro" / "Not now"), the Export sheet, the take-limit sheet, the month banner, the outlined PRO tag, `ProArrival`, `PlanNotice` words, the summary's sentences.

---

## 14. Screens for the ui-designer

Proposed folder `design/pro-plans/exports/`, XR size, dark, as `design/pro/`. Built parts first (the tile is the only new component; the notice band, the result body and the Plan card are built).

| File | Screen and state |
|---|---|
| `00-tile-component.png` | The choice tile: selected, not selected, loading, disabled (purchasing), on hold; Increase Contrast; the stacked form |
| `01a-get-pro-free-lifetime-selected.png` | Get Pro, Free, default size, lifetime selected (9.1) |
| `01b-get-pro-free-monthly-selected.png` | Monthly selected (9.2) |
| `01c-get-pro-month-monthly-selected.png` | Welcome Month banner with monthly selected |
| `01d-get-pro-loading-prices.png` | Loading (9.3) |
| `01e-get-pro-one-product.png` | Only lifetime came back |
| `01f-get-pro-offline.png` | Offline (built state, tiles absent) |
| `01g-get-pro-purchases-off.png` | Screen Time, tiles drawn, button disabled |
| `01h-get-pro-purchasing-monthly.png` | Purchasing, tiles dimmed |
| `01i-get-pro-purchased-monthly.png` | "Pro is on" with the renewal date |
| `01j-get-pro-restore-ended-monthly.png` | The ended-monthly notice |
| `01k-get-pro-bottom-of-scroll.png` | Terms · Privacy and About Pro monthly |
| `01l-get-pro-ax5-screen.png` | AX5, first screen |
| `01m-get-pro-ax5-whole-scroll.png` | AX5, the whole scroll (9.9) |
| `01n-get-pro-monthly-on-hold.png` | 4.4 |
| `02a-switch-to-lifetime.png` | Switch mode (9.4) |
| `02b-switch-one-more-step.png` | 9.5 |
| `02c-switch-checking.png` | Checking with the App Store |
| `02d-switch-all-set.png` | All set |
| `03a-plan-month-two-prices.png` | Welcome Month card with the new price line |
| `03b-plan-free-monthly-lapsed.png` | Free, "Your Pro monthly ended on…" |
| `03c-plan-monthly-renewing.png` | 9.6 |
| `03d-plan-monthly-cancelled.png` | Ends 1 January |
| `03e-plan-monthly-grace.png` | Payment problem |
| `03f-plan-on-hold.png` | 9.8 |
| `03g-plan-monthly-refunded.png` | Free, refunded monthly |
| `03h-plan-lifetime.png` | The title change |
| `03i-plan-paying-twice.png` | 9.7 |
| `03j-plan-lifetime-monthly-ending.png` | Lifetime with the "won't renew" line |
| `03k-plan-monthly-renewing-ax5.png` | Four rows at AX5 |
| `04a-projects-still-renewing-card.png` | F-S2 |
| `04b-projects-renewed-anyway-card.png` | F-S3 |
| `05a-day-31-summary-two-prices.png` | The summary with the new line |

Not redrawn (unchanged and built): failed, not verified, pending, nothing to restore, restore offline, code sheet failed, already Pro lifetime, the Pro moments, day 31's card.

---

## 15. Open questions

### For the founder

1. **Lifetime first and selected on every open, monthly one tap away at the same size?** Recommend **yes**: the safe default is the one that never renews, and it puts lifetime's price first, which is your strategy.
2. **The anchor copy:** A "Lifetime costs about what 12 months of monthly do, then nothing more." (computed from our own two prices), B (no comparison), or C (the category). Recommend **A**.
3. **In the Welcome Month, should the monthly line say more than "Charged today"** (for example "Your Welcome Month already covers you until 15 December")? Recommend **no extra line**: the banner already shows the days left right above, and "Charged today" is the fact. A second sentence starts to sound like we're talking them out of it.
4. **Offer codes for lifetime only, never free months of monthly?** Recommend **yes**: a free-months code that renews into a charge is the card-required trial 9.2 rejected.
5. **Should the sheet say that lifetime excludes future server services?** Recommend **not now**: "every Pro feature on your iPhone, now and later" (the lifetime hint) is true and already draws the line; naming a service that doesn't exist confuses people.
6. **When a monthly subscription lapses, a one-time Projects card?** Recommend **no**: the user chose to cancel, or Apple's own billing message told them; the Plan card and the PRO tags say the rest. Only the double payment earns a card.
7. **After a charge slips through while they own lifetime, show "Ask Apple for a refund"?** Recommend **yes**: it costs us $3.99 at most and earns exactly the trust the brand is built on.
8. **No "sale" label in the app during a campaign?** Recommend **yes, no label**: we can't read a campaign's end date from StoreKit, so any in-app label would be typed and could go stale. The campaign page carries it.

### For Gilfoyle

1. **Billing Grace Period in App Store Connect:** turn it on, and which length? Recommend **on, 16 days** [VERIFY the lengths Apple offers for a monthly product]. Without it, a failed card locks Pro the same day.
2. **Renewal day offline (E6):** does `Transaction.currentEntitlements` drop the subscription at its expiration date before the renewal is downloaded? If so, recommend keeping the last known monthly for a short tolerance (until the App Store is reached, at most 3 days).
3. **StoreKit messages** (billing issue, price consent): defer them while recording or exporting and show them at the next calm screen. Recommend **yes**, using StoreKit's message listener.
4. **Routes:** `manageSubscriptionsSheet` on iOS 18.0 (with the group ID) and its fallback; where **Update payment** should go (Apple's billing page for the Apple ID) [VERIFY]; `refundRequestSheet` for a renewal transaction.
5. **Reading the states:** which StoreKit fields give renewing, cancelled, grace, on hold, lapsed and refunded, which work offline, and how fast the renewal state updates after Apple's manage sheet closes (the 5 s "Checking" assumes it's quick).
6. **Access as two sources:** the copy needs to know lifetime versus monthly, the renewal or end date, the renewal price and the grace end. Recommend an access value that carries them, so one function still decides every gate (9.9).
7. **Terms of Use and Privacy Policy URLs:** Apple's standard EULA or our own, and does `sayfie.app/privacy` exist before submission? Recommend Apple's standard EULA and our privacy page.
8. **Product IDs:** keep `app.Sayfie.pro` for lifetime (display name "Sayfie Pro lifetime") and add a monthly product in its own group. Recommend **yes**, since nothing has been sold.
9. **VoiceOver order** with the tiles in the pinned area: confirm `accessibilitySortPriority` puts the choice before the feature list without breaking the built result focus.
10. **[VERIFY, from 9.6]** non-consumable offer codes and the minimum iOS that redeems them in the app.
