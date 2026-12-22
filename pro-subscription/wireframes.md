ASCII wireframes for Pro as a subscription on the iPhone XR (414 x 896 pt) at the default text size and at AX5: the Get Pro sheet with Monthly and Yearly and the trial, its results with the reminder permission, the Plan card in every state, Projects cards, the notification and the AI voice door.

# Pro subscription - wireframes

Written by the ux-designer on 2026-12-15. Related: [[flows]], [[copy]], [[app-review]], [[concerns]]; visual tokens and built components in `design/pro-plans/spec.md` and `design/pro/spec.md`.

**Frame:** iPhone XR, 414 x 896 pt, safe area 44 top and 34 bottom, always dark (`camBg` #1A1A1A sheet, black page). Side gutter 16, so content is 382 wide. Prices are placeholders for StoreKit's `displayPrice`; Indonesia shown, US in brackets once.

**Legend:** `[### X ###]` primary button (accent fill, `accentInk` text, 52 tall); `[   X   ]` secondary (camControl, 52); plain accent words = text button, 44 tall; `(v)` filled check, `( )` empty circle; `+===+` 2 pt accent outline (selected); `+---+` 1 pt camLine outline; `|----|` hairline.

---

## W1. Get Pro, Free, trial available, Monthly selected (default size)

```
+----------------------------------------------+  y=0
|  status bar                                  |  44
| (x) Close          Sayfie Pro                |  built SheetBar, 56
|                                              |
| Try Pro free for 1 month                     |  title2, camText
|                                              |
| What Pro adds                                |  subheadlineBold, header trait
| [wave] A natural AI voice reads your script  |  row, camText; glyph 24 accent
|        in Listen: 30 minutes of new audio a  |
|        month                                 |
| [down] Save and share in 1080p, including    |
|        every take you've already recorded    |
| [inf]  Record takes longer than 9 minutes    |
|                                              |
| Every tool stays free, with no watermark and |  captionMedium, camText2
| no limit on scripts or takes.                |
| Pro belongs to your Apple ID. There's no     |
| Sayfie account.                              |
|    Restore Purchases  .  Redeem a code       |  accent, 44 tall
|    Terms of Use  .  Privacy Policy           |  accent, 44 tall  (NEW)
| About Pro. Sayfie Pro is a subscription that |  captionMedium camText2, heading
| renews automatically ... (scroll)            |  captionStrong camText
|----------------------------------------------|  pinned starts ~y=642, hairline
| +====================+ +--------------------+|  tiles 186 x 88, 10 apart
| | (v) Monthly        | | ( ) Yearly         ||  subheadlineBold camText
| |     Rp 30.000      | |     Rp 300.000     ||  title2 bold, monospacedDigit
| |     a month        | |     a year .       ||  captionMedium camText2
| |                    | |     2 months free  ||
| +====================+ +--------------------+|
|  Free for 1 month, then Rp 30.000 a month.   |  subheadlineMedium camText2,
|  Cancel anytime in Settings.                 |  centred, 2 lines
| [########## Try 1 month free ##########]     |  primary tall 52
|                                              |  8 + home indicator 34
+----------------------------------------------+  y=896
```

- Pinned area at default size: 12 + 88 + 10 + 40 + 10 + 52 + 8 + 34 = **254 pt**, so the scroll keeps about 542 pt: the headline and all three Pro lines show without scrolling.
- US: "$3.99 / a month", "$39.99 / a year . 2 months free", line "Free for 1 month, then $3.99 a month."
- The tile price and "Try Pro free for 1 month" are both title2, but the price is bold and the headline regular: the billed amount stays the most prominent price ([[app-review]] D3).

### W1b. Yearly selected (pinned area only)

```
|----------------------------------------------|
| +--------------------+ +====================+|
| | ( ) Monthly        | | (v) Yearly         ||
| |     Rp 30.000      | |     Rp 300.000     ||
| |     a month        | |     a year .       ||
| |                    | |     2 months free  ||
| +--------------------+ +====================+|
|  Free for 1 month, then Rp 300.000 a year.   |
|  Cancel anytime in Settings.                 |
| [########## Try 1 month free ##########]     |
+----------------------------------------------+
```

### W1c. Not eligible (trial used, lapsed, refunded)

Headline "Get Sayfie Pro". Pinned:

```
|----------------------------------------------|
| +====================+ +--------------------+|
| | (v) Monthly        | | ( ) Yearly         ||
| |     Rp 30.000      | |     Rp 300.000     ||
| |     a month        | |     a year .       ||
| |                    | |     2 months free  ||
| +====================+ +--------------------+|
|  Charged today, then every month until you   |
|  cancel. Cancel anytime in Settings.         |
| [##### Get Pro for Rp 30.000 a month #####]  |
+----------------------------------------------+
```

With a restore that found an ended plan, a notice band sits above the tiles: `(i) Your Pro ended on 3 March / Choose a plan below to turn it on again.`

### W1d. Loading prices and eligibility

```
|----------------------------------------------|
| +====================+ +--------------------+|
| | (v) Monthly        | | ( ) Yearly         ||
| |     (spinner)      | |     (spinner)      ||  spinner holds price + line 3 height
| |                    | |                    ||
| +====================+ +--------------------+|
|  (spinner) Getting prices from the App Store…|
| [                Get Pro                 ]   |  disabled, 45%
+----------------------------------------------+
```

Headline while loading: "Sayfie Pro" is already in the bar, so the headline slot shows **nothing** until eligibility is known (no "Try free" that might turn false). The Pro lines show.

### W1e. Offline / Screen Time / purchasing / failed (pinned area)

```
Offline (no tiles):                       Screen Time:
|------------------------------------|    |------------------------------------|
| +--------------------------------+ |    | +--------------------------------+ |
| |(wifi) Can't reach the App Store| |    | |(hourglass) Purchases are turned| |
| |       right now.               | |    | | off on this iPhone / They're   | |
| |       Check your connection,   | |    | | turned off in Screen Time...   | |
| |       then try again.          | |    | +--------------------------------+ |
| +--------------------------------+ |    |  tiles drawn, selectable           |
| [######### Try again ##########]   |    | [ Try 1 month free ] disabled 45%  |

Purchasing:                               Failed:
|  tiles dimmed 45%, not tappable    |    | (!) The trial didn't start.        |
|  line unchanged                    |    |     Try again in a moment.         |
| [## (spin) Waiting for the App   ##]    |  tiles, line                       |
| [##        Store…                ##]    | [########## Try again ##########]  |
|  Close disabled, no swipe          |
```

---

## W2. Get Pro at AX5, whole scroll (eligible, Monthly selected)

At AX3 to AX5 (`pinsLittle`) the tiles and the line move to the top of the scroll; the pinned area keeps only the button, whose label carries the whole term. XR at AX5 fits about 13 characters per line of body text.

```
+----------------------------------------------+
| (x)   Sayfie Pro                             |  bar grows, title may wrap
|                                              |
| Try Pro free                                 |  title2 at AX5
| for 1 month                                  |
| +==========================================+ |  tiles stacked, full width
| | (v) Monthly                              | |
| |     Rp 30.000                            | |
| |     a month                              | |
| +==========================================+ |
| +------------------------------------------+ |
| | ( ) Yearly                               | |
| |     Rp                                   | |  price may wrap; never truncates
| |     300.000                              | |
| |     a year .                             | |
| |     2 months                             | |
| |     free                                 | |
| +------------------------------------------+ |
| Free for 1                                   |  the line, right under the tiles
| month, then                                  |
| Rp 30.000 a                                  |
| month. Cancel                                |
| anytime in                                   |
| Settings.                                    |
| What Pro adds                                |
| [wave] A natural AI voice reads your ...     |  each line about 8 lines tall
| [down] Save and share in 1080p ...           |
| [inf]  Record takes longer than 9 minutes    |
| Every tool stays free ...                    |
| Pro belongs to your Apple ID ...             |
| Restore Purchases                            |  stacked, 44+ each
| Redeem a code                                |
| Terms of Use                                 |
| Privacy Policy                               |
| About Pro. Sayfie Pro is a subscription ...  |  full small print, last
|----------------------------------------------|  pinned
| [ Try 1 month free,                      ]   |  label wraps to about 5 lines,
| [ then Rp 30.000                         ]   |  about 260 pt with padding
| [ a month                                ]   |
+----------------------------------------------+
```

- **First screen at AX5** (about 896 - 44 - 70 - 294 = 488 pt of scroll, the pinned button being about 260 plus the 34 home area): the headline and the Monthly tile; the pinned button already states trial, price and period, so price and action are never apart.
- Every disclosure (D1 to D11) is reachable by scrolling; nothing truncates.
- At AX5 the selection can change while the button label follows it ("...then Rp 300.000 a year").

---

## W3. Results and the reminder permission

### W3a. Trial started, the moment before iOS's alert

```
+----------------------------------------------+
| (x) Close          Sayfie Pro                |
|                                              |
|                    ( v )                     |  56 mint disc (built)
|            Your trial has started            |  title2, centred, VO focus
|   Pro is on until 12 January, then           |  row camText2, centred
|   Rp 30.000 a month. Sayfie can remind you   |
|   on 9 January, 3 days before it ends.       |
|                                              |
|----------------------------------------------|
| [################ Done ################]     |
+----------------------------------------------+
```

### W3b. iOS's alert over it (about 1 s later; system UI, not ours)

```
+----------------------------------------------+
|   (dimmed result behind)                     |
|      +------------------------------+        |
|      | "Sayfie" Would Like to Send  |        |
|      | You Notifications            |        |
|      | Notifications may include    |        |
|      | alerts, sounds, and icon     |        |
|      | badges...                    |        |
|      |------------------------------|        |
|      |  Don't Allow   |   Allow     |        |
|      +------------------------------+        |
+----------------------------------------------+
```

### W3c. After the answer (only the message changes)

```
Allowed:                                    Denied:
|   Pro is on until 12 January, then   |    |   Pro is on until 12 January, then   |
|   Rp 30.000 a month. Sayfie will     |    |   Rp 30.000 a month. Notifications   |
|   remind you on 9 January.           |    |   are off, so there's no reminder.   |
|                                      |    |   Settings in Sayfie shows the date. |
```

### W3d. Paid plan (no trial) and pending

```
|                    ( v )                     |      |                  ( clock )                   |
|                  Pro is on                   |      |             Waiting for approval             |
|   Thank you. Pro renews on 12 February for   |      |   This needs an OK first, from a parent or   |
|   Rp 30.000. You can cancel anytime in       |      |   guardian, or from your bank. You can keep  |
|   Settings.                                  |      |   using Sayfie. Pro turns on by itself when  |
| [################ Done ################]     |      |   it comes through.                          |
                                                      | [################# OK #################]     |
```

---

## W4. Get Pro on hold (S9, opened from a door)

```
|----------------------------------------------|
| +------------------------------------------+ |
| | (!) Your Pro is on hold                  | |  NoticeBand, glyph accent
| |     Apple couldn't take your last        | |
| |     payment. Update it, and Pro comes    | |
| |     back by itself.                      | |
| +------------------------------------------+ |
| [########### Update payment ###########]     |
+----------------------------------------------+
```

Tiles are not drawn (no new purchase pushed on someone in a payment problem).

---

## W5. Plan card in Settings (default size)

Built `PlanCard`: padding 16, title `headline` camText, trailing `rowBold` accent, body `row` camText2, small `captionMedium`, action rows `subheadline` accent 52 tall, hairlines. Footer under the group: "Pro belongs to your Apple ID. There's no Sayfie account."

### W5.1 S0 Free, trial available

```
| PLAN                                         |
| +------------------------------------------+ |
| | Free                                     | |
| | Record in full quality, up to 9 minutes  | |
| | a take. Save and share in 720p.          | |
| | Every tool, as many scripts and takes as | |
| | you like, with no watermark.             | |
| | [######## Try 1 month free ########]     | |  primary, 52
| |  Then Rp 30.000 a month, or Rp 300.000   | |  captionMedium camText2, centred
| |  a year. Cancel anytime.                 | |
| |------------------------------------------| |
| | Redeem a code                            | |
| | Restore Purchases                        | |
| +------------------------------------------+ |
```

S1 is the same with **Get Pro** and "Rp 30.000 a month, or Rp 300.000 a year."; S10 and S11 add the small line ("Your Pro ended on 3 March." / "Your Pro was refunded, so Sayfie is free again. Everything you made stays.") above the button.

### W5.2 S2 Trial, renews (monthly)

```
| +------------------------------------------+ |
| | Pro trial          Free until 12 January | |  trailing wraps under title if long
| | The AI voice in Listen, 1080p saves and  | |
| | takes longer than 9 minutes are on.      | |
| | On 12 January, Pro monthly starts at     | |
| | Rp 30.000 a month. Cancel at least 24    | |
| | hours before if you don't want it.       | |
| | Reminder on 9 January.                   | |  small
| | AI voice: 7 of 5 minutes left in your   | |  small, optional
| | trial.                                   | |
| |------------------------------------------| |
| | Manage subscription                      | |
| | Switch to yearly                         | |
| | Redeem a code                            | |
| | Restore Purchases                        | |
| +------------------------------------------+ |
```

Reminder off: small "Reminder: off." and a row **Turn on reminders** after Switch to yearly.

### W5.3 S3 last 3 days, S4 cancelled

```
| | Pro trial                 Ends in 3 days | |    | | Pro trial               Ends 12 January | |
| | (body as S2)                             | |    | | You cancelled, so nothing will be       | |
                                                    | | charged. Pro stays on until 12 January, | |
                                                    | | then Sayfie is free. Everything you     | |
                                                    | | made stays.                             | |
                                                    | |-----------------------------------------| |
                                                    | | Manage subscription                     | |
                                                    | | Redeem a code                           | |
                                                    | | Restore Purchases                       | |
```

### W5.4 S5 Pro monthly, renews (yearly: title "Pro yearly", no Switch row)

```
| +------------------------------------------+ |
| | Pro monthly          Renews 12 February  | |
| | The AI voice in Listen, 1080p saves and  | |
| | takes longer than 9 minutes are on.      | |
| | Renews on 12 February for Rp 30.000.     | |
| | Cancel anytime, at least 24 hours before.| |
| | AI voice: 18 of 30 minutes left.         | |
| | Refills 12 February.                     | |
| |------------------------------------------| |
| | Manage subscription                      | |
| | Switch to yearly                         | |
| | Redeem a code                            | |
| | Restore Purchases                        | |
| +------------------------------------------+ |
```

### W5.5 S6 change scheduled, S7 cancelled

```
| | Pro monthly     Yearly from 12 February | |    | | Pro monthly          Ends 12 February | |
| | (Pro body)                              | |    | | You cancelled, so you won't be        | |
| | On 12 February, Pro yearly starts at    | |    | | charged again. Pro stays on until 12  | |
| | Rp 300.000 a year.                      | |    | | February, then Sayfie is free.        | |
| |-----------------------------------------| |    | | Everything you made stays.            | |
| | Manage subscription                     | |    | |---------------------------------------| |
| | Redeem a code . Restore Purchases       | |    | | Manage subscription ...               | |
```

### W5.6 S8 grace, S9 on hold

```
| +------------------------------------------+ |    | +------------------------------------------+ |
| | Pro monthly          Payment problem     | |    | | Free                             On hold | |
| | (Pro body)                               | |    | | (Free body)                              | |
| | +--------------------------------------+ | |    | | +--------------------------------------+ | |
| | | (!) Apple couldn't take your payment.| | |    | | | (!) Your Pro is on hold because Apple| | |
| | |     Pro stays on until 28 February   | | |    | | |     couldn't take the payment. Update| | |
| | |     while Apple tries again.         | | |    | | |     it, and Pro comes back by itself.| | |
| | +--------------------------------------+ | |    | | +--------------------------------------+ | |
| | [         Update payment          ]      | |    | | [######## Update payment ########]       | |
| |------------------------------------------| |    | |------------------------------------------| |
| | Manage subscription                      | |    | | Manage subscription                      | |
| | Redeem a code                            | |    | | Redeem a code                            | |
| | Restore Purchases                        | |    | | Restore Purchases                        | |
```

Grace: Update payment is secondary (Pro still works). On hold: primary, and no Get Pro.

### W5.7 Checking after Apple's sheet

```
| | Pro monthly          Renews 12 February  | |  unchanged until the answer
| | (spinner) Checking with the App Store…   | |  small, replaces the small lines, up to ~5 s
```

### W5.8 S2 at AX5 (whole card)

```
| Pro trial                    |  title; trailing moves under it (built)
| Free until                   |
| 12 January                   |  accent
| The AI voice in              |
| Listen, 1080p saves          |
| and takes longer             |
| than 9 minutes are           |
| on.                          |
| On 12 January, Pro           |
| monthly starts at            |
| Rp 30.000 a month.           |
| Cancel at least 24           |
| hours before if you          |
| don't want it.               |
| Reminder on                  |
| 9 January.                   |
|------------------------------|
| Manage                       |  rows grow, never truncate (built rowFrame)
| subscription                 |
| Switch to yearly             |
| Redeem a code                |
| Restore                      |
| Purchases                    |
```

The page scrolls; the card has no pinned parts.

---

## W6. Projects card, the notification, the AI voice door

### W6a. Trial-ending card (Projects' one card slot, built `ProjectsCard`)

```
| +------------------------------------------+ |
| | Your trial ends in 3 days            (x) | |  headline; Close 44 x 44
| | Pro is free until 12 January. Then it's  | |  row camText2
| | Rp 30.000 a month, unless you cancel.    | |
| | Manage subscription                      | |  accent text button, 44
| +------------------------------------------+ |
```

### W6b. Day-27 notification (lock screen; system layout)

```
+----------------------------------------------+
| [icon] SAYFIE                          now   |
| Your trial ends in 3 days                    |
| Sayfie Pro is free until 12 January. Then    |
| it's Rp 30.000 a month, unless you cancel in |
| Settings.                                    |
+----------------------------------------------+
```

Tap: Sayfie opens on Settings, Plan card (W5.3 S3).

### W6c. AI voice door on Free (fitted dark `ProSheet`, built shape)

```
+----------------------------------------------+
| A natural AI voice                           |  SheetBar title
| Hear your own script read by a natural AI    |  row camText2
| voice, then say it after it. Pro includes 30 |
| minutes of new audio a month. The sample     |
| script's AI voice is free.                   |
| [############### Get Pro ##############]     |
| [               Not now                ]     |
+----------------------------------------------+
```

---

## W7. For the ui-designer: screens to draw

Built parts first (tile from `pro-plans` `PlanTile`, notice band, result body, Plan card, Projects card, ProSheet). Proposed exports, XR, dark:

| File | Screen |
|---|---|
| `01a-get-pro-trial-monthly.png` | W1 |
| `01b-get-pro-trial-yearly.png` | W1b |
| `01c-get-pro-no-trial.png` | W1c |
| `01d-get-pro-loading.png` | W1d |
| `01e-get-pro-offline.png`, `01f-get-pro-screen-time.png`, `01g-get-pro-purchasing.png`, `01h-get-pro-failed.png` | W1e |
| `01i-get-pro-bottom-of-scroll.png` | Terms, Privacy, About Pro |
| `01j-get-pro-ax5-first-screen.png`, `01k-get-pro-ax5-whole.png` | W2 |
| `02a-trial-started.png`, `02b-trial-alert.png`, `02c-trial-allowed.png`, `02d-trial-denied.png` | W3a to W3c |
| `02e-pro-is-on.png`, `02f-pending.png` | W3d |
| `03a-get-pro-on-hold.png` | W4 |
| `04a` to `04l` Plan card S0, S1, S2, S2 reminder off, S3, S4, S5, S6, S7, S8, S9, S10, S11, checking, S2 at AX5 | W5 |
| `05a-projects-trial-ending.png`, `05b-notification.png`, `05c-ai-voice-door.png` | W6 |
