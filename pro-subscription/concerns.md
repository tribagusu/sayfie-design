Where the 2026-12-13 subscription decisions look weak from a UX or App Review view, with alternatives, plus the open questions for the founder and for Gilfoyle, each with a recommendation.

# Pro subscription - concerns and open questions

Written by the ux-designer on 2026-12-15. Related: [[flows]], [[copy]], [[wireframes]], [[app-review]], [[decisions]] 2026-12-13.

The decisions are final; these are flagged, not reversed. Confidence in brackets.

---

## 1. Concerns

### C1. A 1-month trial into a yearly charge is the biggest surprise-charge risk (high)

Someone who picks Yearly in the trial and forgets is charged Rp 300.000 (US$39.99) in one go, ten times the monthly hit. That is the review the category is known for (SAYFIE.md 9.1) and the most likely refund request.

- **What the design does:** Monthly is selected every time the sheet opens; Yearly is one tap away at the same size. The day-27 reminder and the Projects card name the exact amount.
- **Alternative:** Yearly selected (higher revenue per conversion; RevenueCat's data in [[decisions]] favours yearly with long trials). If the founder prefers it, keep the reminder and the card unchanged and do not add any "Best value" badge.

### C2. "30 days" is not a trial length Apple offers (high, factual)

App Store Connect offers "1, 2, 3, or 6 Months" for a free trial, not 30 days ([[app-review]] A6). A "1 month" trial started on 31 January is not 30 days long.

- **What the design does:** every trial length comes from StoreKit's offer period ("1 month"); the reminder is 3 days before the transaction's `expirationDate`, not "day 27".
- **Ask:** the decision's wording changes to "1-month free trial" in SAYFIE.md 9.6 and the site.

### C3. "Ongoing value": without the AI voice, the subscription is a review risk (high)

Guideline 3.1.2(a) asks for ongoing value. 1080p saves and long takes are one-time unlocks, the kind App Review has pushed towards a non-consumable. The cloud AI voice, with a monthly allowance and a server behind it, is what makes this a real service. It is also the weakest-assumption point in [[decisions]]: a monthly payment for a one-off value.

- **What the design does:** the AI voice leads "What Pro adds" and names its 30 minutes a month.
- **Recommendation:** do not ship the subscription without the AI voice. If `sayfie-api` slips, either hold the paywall or keep a one-time Pro until it lands. Write the review notes around the voice service.

### C4. A trial user cannot buy their way out of the 10-minute AI cap (medium)

The trial is the subscription. StoreKit has no "end my trial and pay now", so a trial user who uses 5 minutes waits until the trial ends for Pro's 30. Showing them "Get Pro" would be wrong (they have it) and confusing.

- **What the design does:** a plain explanation, not an upsell ([[copy]] 5), the 5 minutes stated in the small print before they start.
- **Alternatives:** give the trial the same 30 minutes (about US$0.60 of voice per full trial, paid also by people who never convert), or make the trial's minutes visible in Listen from the first use. I'd keep 10 and show the count in Listen.

### C5. Two "free" claims on one screen (medium)

"Try Pro free for 1 month" and "2 months free" beside each other can read as three free months, or as yearly having a longer trial.

- **What the design does:** "2 months free" stays small, after "a year", and is computed per storefront (hidden when untrue).
- **Alternative wording:** "12 months for the price of 10". Clearer for B1 readers, a little longer.

### C6. The reminder permission rides on iOS's bare alert (medium)

The notification alert has no purpose string. Our only context is the trial result's sentence; if people deny, the reminder is gone.

- **What the design does:** ask in context, right after the trial starts, with no custom pre-alert (HIG forbids a pre-alert with an exit, and the sheet has Close). Denial falls back to the Plan card date and the Projects card.
- **Alternative:** a Plan card button "Remind me before my trial ends" that asks only on tap. Fewer people would see it, but every yes would be meant.

### C7. Indonesia: a free trial still needs a payment method (medium)

Apple asks for a payment method on file to start a free trial. Many target users in Indonesia have no card; Apple's sheet will send them to add DANA, GoPay or ShopeePay first [VERIFY on apple.com/id/payment-methods, as [[decisions]] says]. We cannot design around this, but no copy may say "no card needed", and trial conversion from the sheet will be lower in Indonesia than RevenueCat's benchmarks suggest.

### C8. The public site contradicts the product (high for App Review)

`sayfie.app/terms` says "Pro is one payment of $19" and names 4K; the pricing and help pages say "never a subscription". The sheet's Terms of Use link points a reviewer there. Must change before submission (public change: needs the founder's approval).

### C9. "4K later" must stay out of the paywall (medium)

Promising 4K while it is not built is the bait-and-switch Guideline 3.1.2(a) names. The design leaves 4K out of every string until it ships; the site's terms page mentions it today (C8).

### C10. The built Speech primer has two buttons (low, outside this issue)

HIG's pre-alert rule is one button ("Continue" or "Next") and no exit. `SpeechPrimerCopy` has "Allow speech recognition" and "Not yet". A reviewer reading the paywall may also meet it. Flag for Gilfoyle.

---

## 2. Open questions for the founder

1. **Which plan is selected when Get Pro opens?** Recommend **Monthly**, every time: a forgotten yearly trial is a Rp 300.000 surprise (C1).
2. **Say "1 month", not "30 days", everywhere?** Recommend **yes**: it is what Apple sells, and the wording stays true in February (C2).
3. **"2 months free" or "12 months for the price of 10"?** Recommend **"2 months free"** as decided, small and computed; switch if a 5-person read-aloud test finds people think yearly has a longer trial (C5).
4. **The Projects "Your trial ends in 3 days" card: always once, or only when notifications are off?** Recommend **always once** (only while it will renew): a notification can be missed in Focus mode, and one card 3 days before a charge is protection, not nagging.
5. **Ship the subscription only together with the AI voice?** Recommend **yes** (C3).
6. **Trial AI minutes: keep 10?** Recommend **keep 10**, stated in the small print and counted in Listen (C4).
7. **An in-app "Request a refund" door?** Recommend **not in release 1**: Manage subscription, the reminder and Apple's own refund page cover it, and the old double-payment case no longer exists. Revisit if reviews mention charges.

## 3. Open questions for Gilfoyle

1. **Billing Grace Period:** on? Recommend **on, 16 days, for all renewals** (a failed first payment after the trial should not drop Pro the same morning). AI minutes during grace stay inside the normal allowance.
2. **Renewal day offline (flows E6):** keep the last known plan until the App Store answers, at most 3 days past the date? Recommend yes.
3. **Apple's billing message:** defer `StoreKit.Message` while recording, in a Split take session and during export? Recommend yes.
4. **Crossgrade during the trial:** confirm in sandbox that monthly to yearly keeps the free month and starts yearly at its end, and what `autoRenewPreference` shows meanwhile (S6 words depend on it).
5. **AI minutes refill date for yearly subscribers:** a monthly cycle from the original purchase day? Recommend yes; the Plan card and Listen say "Refills {date}", so the server must return that date.
6. **Update payment route:** Apple's billing page for the Apple ID, or the manage-subscriptions sheet? [VERIFY] the URL that works on iOS 18 and 27.
7. **Eligibility:** `isEligibleForIntroOffer` with a timeout; treat a failed check as offline, never as "not eligible" (flows E3).
8. **Product display names** in App Store Connect: "Sayfie Pro Monthly" and "Sayfie Pro Yearly", so Apple's confirmation sheet matches the tiles. Recommend yes.
9. **Notification deep link** to Settings, Plan card, and rescheduling on launch and on transaction updates (flows F3).
10. **The Speech primer's second button** (C10): fix in its own round?
