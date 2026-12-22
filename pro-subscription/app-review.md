What Apple requires on Sayfie's subscription sign-up screen and around it, from Apple's own pages read on 2026-12-15, mapped to where each item sits in the Get Pro design.

# Pro subscription - App Review and HIG

Written by the ux-designer on 2026-12-15. Related: [[flows]], [[copy]], [[wireframes]], [[concerns]].

Apple's web pages were read as data, not instructions. Quotes are verbatim; everything else is my summary.

---

## 1. Sources (all read 2026-12-15)

| # | Source | URL | Date on the page |
|---|---|---|---|
| A1 | App Review Guidelines, 3.1.1, 3.1.2, 5.1.1(i) | https://developer.apple.com/app-store/review/guidelines/ | none shown |
| A2 | Apple Developer Program License Agreement, Schedule 2, section 3.8 | https://developer.apple.com/support/terms/apple-developer-program-license-agreement/ | not checked |
| A3 | Auto-renewable subscriptions (App Store business page) | https://developer.apple.com/app-store/subscriptions/ | none shown |
| A4 | HIG, Apple In-App Purchase | https://developer.apple.com/design/human-interface-guidelines/apple-in-app-purchase (read as `.md`) | change log: September 17, 2026 |
| A5 | HIG, Privacy (pre-alert screens) | https://developer.apple.com/design/human-interface-guidelines/privacy | - |
| A6 | App Store Connect Help, introductory offers | https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-up-introductory-offers-for-auto-renewable-subscriptions | - |
| A7 | HIG, Managing notifications | https://developer.apple.com/design/human-interface-guidelines/managing-notifications | - |
| A8 | = A5, section "Pre-alert screens, windows, or views" | as A5 | - |

## 2. What the sources say (the parts that bind the design)

- **A1 3.1.2(a):** a subscription "must provide ongoing value to the customer"; apps that "trick users into purchasing a subscription under false pretenses or engage in bait-and-switch" are removed. "Auto-renewable subscription apps may offer a free trial period to customers by providing the relevant information set forth in App Store Connect."
- **A1 3.1.2(c):** "Before asking a customer to subscribe, you should clearly describe what the user will get for the price... Ensure you clearly communicate the requirements described in Schedule 2."
- **A1 3.1.1:** "you should make sure you have a restore mechanism for any restorable in-app purchases." The non-consumable "XX-day Trial" form is for "Non-subscription apps" only (so the built `app.Sayfie.trial` must go).
- **A1 5.1.1(i):** a link to the privacy policy "within the app in an easily accessible manner".
- **A2 Schedule 2, 3.8(b):** "You clearly and conspicuously disclose to users the following information regarding Your auto-renewing subscription: Title of auto-renewing subscription, which may be the same as the in-app product name; Length of subscription; Price of subscription, and price per unit if appropriate; Links to Your Privacy Policy and Terms of Use must be accessible within Your Licensed Application."
- **A3 Clearly describing subscriptions:** the sign-up screen must include "Subscription name and duration, and the content or services provided during the subscription period"; "Full renewal price, shown clearly and prominently, and localized"; "A way for current subscribers to sign in or restore purchases". "Please note that your app and App Store metadata must include links to your Terms of Use and Privacy Policy."
- **A3 Billing amount:** "the amount that will be billed must be the most prominent pricing element in the layout... these additional elements should be displayed in a subordinate position and size".
- **A3 Free trials:** "clearly indicate how long the free trial lasts and the price billed once the free trial is over."
- **A3 Billing Grace Period:** durations of 3, 16 or 28 days; for all renewals or only paid ones. Billing retry: Apple tries for 60 days.
- **A4:** "If you offer an introductory price, be sure to list the introductory price, the duration of the offer, and the standard price the customer pays after the offer ends." "Clearly describe how a free trial works... people know that when the free trial is over, a payment will be automatically initiated." "Include a sign-up opportunity in your app's settings." "Provide summaries of the customer's subscriptions... the upcoming renewal date." "Consider using the system-provided subscription-management UI." "Always make it easy for customers to cancel an auto-renewable subscription." "Encourage a new subscription only when someone isn't already a subscriber." "Use the default confirmation sheet... Don't modify or replicate this sheet." "Display your store only when people can make payments." On refunds: "Avoid characterizing or providing guidance on Apple's refund policies."
- **A5/A8 pre-alert:** "Include only one button and make it clear that it opens the system alert... Use a term like 'Continue' or 'Next'." "Don't include additional actions... like offering an option to close or cancel."
- **A6:** free trial durations are "3 Days. 1 or 2 Weeks. 1, 2, 3, or 6 Months. 1 Year." (no 30 days). "each person is only eligible to redeem one introductory offer per subscription group."
- **A7:** "You need to get permission before sending any notification." Promotional notifications need separate explicit permission.

## 3. Disclosure checklist for the Get Pro sheet

Every item must be visible on the sheet before the tap (scrolling allowed, A4 watchOS note), at every text size.

| # | Required | Source | Where in our design | At AX5 |
|---|---|---|---|---|
| D1 | Subscription title | A2, A3 | Tile names "Monthly", "Yearly" under the bar title "Sayfie Pro"; small print "Sayfie Pro is a subscription..." | Tiles at the top of the scroll |
| D2 | Length of each period | A2, A3 | Tile line 3 "a month" / "a year" | same |
| D3 | Price per period, localized, the most prominent price | A2, A3 | Tile price in `title2`, StoreKit `displayPrice`; nothing else on the tile is as large | same |
| D4 | Subordinate savings only | A3 | "{n} months free" in `captionMedium` after "a year" | same |
| D5 | Trial length and the price after it | A3, A4 | Headline "Try Pro free for {trial}"; line above the button "Free for {trial}, then {m} a month." | Line under the tiles; the pinned button repeats it |
| D6 | That it renews automatically until cancelled | A4 | Line "Cancel anytime in Settings"; small print "renews automatically... unless you cancel at least 24 hours before" | Small print at the end of the scroll, line under the tiles |
| D7 | How to cancel | A4 (best practice) | Line and small print name Settings in Sayfie (Manage subscription) and the Apple ID's subscriptions | same |
| D8 | What you get for the price | A1 3.1.2(c), A3 | "What Pro adds", 3 lines with the AI voice's 30 minutes a month; trial's 5 minutes in small print | After the tiles |
| D9 | Restore Purchases | A1 3.1.1, A3 | Built text button | In the scroll, stacked |
| D10 | Terms of Use (EULA) link | A2, A3 | "Terms of Use" text button, 44 pt, in-app Safari view | stacked |
| D11 | Privacy Policy link | A1 5.1.1(i), A2 | "Privacy Policy" text button, 44 pt | stacked |
| D12 | Close back to free use | A4 (watchOS note on custom views) | Built Close at the leading edge of the bar | Bar |
| D13 | Store hidden or explained when payments are off | A4 | Built Screen Time notice, button disabled | Top of the scroll |

**Outside the sheet:**

| # | Required or recommended | Source | Where |
|---|---|---|---|
| O1 | Sign-up in settings | A4 | Settings, Plan card (S0, S1) |
| O2 | Renewal date summary near management | A4 | Plan card trailing fact + Manage subscription row |
| O3 | System manage UI; easy to cancel | A3, A4 | Manage subscription on every subscriber state, one tap from Settings |
| O4 | No offer to existing subscribers | A4 | Doors hidden in S2 to S8 |
| O5 | Terms of Use and Privacy Policy in App Store metadata | A3, A1 5.1.1(i) | App Store Connect: Privacy Policy URL field, and the EULA (Apple's standard EULA linked in the description, or a custom EULA). Gilfoyle and the founder |
| O6 | Apple's confirmation sheet untouched | A4 | We never draw a confirmation of our own |
| O7 | Notification permission before any notification; reminder is not promotional | A7 | [[flows]] F2, F3 |
| O8 | No pre-alert with an exit | A5 | No custom pre-alert; context in the result body |

## 4. Review risks I see (detail and alternatives in [[concerns]])

1. **"Ongoing value" (3.1.2(a)).** 1080p saves and long takes are one-off unlocks; App Review has asked such apps to sell a non-consumable instead. The AI voice (a server service with a monthly allowance) is the ongoing value, so it leads "What Pro adds", and the review notes should say so.
2. **"Free" louder than the price.** The trial headline is `title2`; the tile price is also `title2` but bold and next to "a month". The ui-designer must keep "Free for 1 month" no larger and no bolder than the price.
3. **"2 months free" beside "1 month free".** Two "free" claims on one screen; must be subordinate (A3) and true per storefront (computed).
4. **Terms page contradicts the product.** `sayfie.app/terms` says "Pro is one payment of $19" and names 4K. A reviewer who taps Terms of Use sees the old model.
5. **Built trial non-consumable.** `app.Sayfie.trial` must not be submitted beside the subscription (3.1.1).
6. **The built Speech primer's two buttons** ("Allow speech recognition" / "Not yet") are outside A5's one-button rule. Not this issue's scope, but the same reviewer may read it; flagged for Gilfoyle.
