Pro subscription (issue #204) - the UI spec for engineers: every screen of [[wireframes]] W7 drawn on the iPhone XR, the components reused from the build (and the PlanTile built once for pro-plans), tokens, spacing, states per screen, AX5 behaviour, measured contrast, and the notes for Gilfoyle.

# Pro subscription - UI spec

Written by the ui-designer on 2026-12-15. Inputs: [[flows]], [[copy]], [[app-review]], [[wireframes]], [[concerns]] (this folder, unchanged); `design/pro-plans/spec.md` (the tile); `sayfie-app` `main` at `b357c483`, read only (`GetProSheet`, `PriceLine`, `ProLineRow`, `ProResultBody`, `PlanCard`, `PlanSection`, `SheetBar`, `NoticeBand`, `ProjectsCard`, `ProSheet`, `GetProCopy`, `PlanCardCopy`, `GetProState`) and `PlanTile` / `PlanChoice` / `GetProLinks` as built at `6ade829d` before `4cf02f5d` removed them.

**Status:** design, waiting for Gilfoyle's review and the founder's answers in [[concerns]] section 2. Mockups are **HTML/CSS rendered to PNG with headless Chrome** (pen.dev is not used since 2026-11-23). Nothing in `repo/` was changed.

**Defaults used for the founder's open questions** (the ux-designer's recommendations): Monthly selected every time the sheet opens; the trial is "1 month", never "30 days"; "2 months free" stays, small, under the yearly price; Indonesian prices (Rp 30.000 a month, Rp 300.000 a year) everywhere, US$3.99 / US$39.99 once (01l) to check the length.

**Sample data:** trial ends 12 January, reminder 9 January (10:00), renewal 12 February, grace until 28 February, an ended plan 3 March, a paid plan bought today renews 15 January. iPhone XR 414 x 896 pt, rendered at 2x (828 x 1792), always dark.

---

## 1. Files

All in `~/biz/sayfie/design/pro-subscription/`.

| Path | What |
|---|---|
| `spec.md` | This file |
| `exports/*.png` | 40 screens plus `00-board.png` |
| `mockup/lib.mjs` | Tokens, the type scale with Dynamic Type sizes, the built parts redrawn from the code, the tile, the term line, iOS's alert |
| `mockup/screens.mjs` | One `add()` per PNG, and the board |
| `mockup/build.mjs` | Writes `mockup/html/*.html`, measures each page in headless Chrome (cut text, tile overflow, the pinned area's top, and a **"free" check**: any text containing "free" set larger, or as large and bolder, than a tile price fails), then screenshots. `node mockup/build.mjs [id prefixes]` |
| `mockup/contrast.py` | WCAG 2.x ratios of every pair (section 9) |
| `mockup/symbols.swift` | Renders and checks every SF Symbol named here (`NSImage(systemSymbolName:)`, 36 of 36 exist) |
| `mockup/assets/` | Fonts, sample thumbnails, symbol PNGs, the app icon layers (from `sayfie.icon`) |

### Exports

| File | Screen | Wireframe |
|---|---|---|
| `00-board.png` | Every export below, grouped, with one line each (1660 wide) | - |
| `01a-get-pro-trial-monthly.png` | Get Pro, eligible, Monthly selected (the default) | W1 |
| `01b-get-pro-trial-yearly.png` | Yearly selected: only the tiles' outline and the line change | W1b |
| `01c-get-pro-no-trial.png` | Not eligible: "Get Sayfie Pro", "Charged today", "Get Pro for Rp 30.000 a month" | W1c |
| `01d-get-pro-loading.png` | Loading prices and eligibility: no headline, no trial words, Get Pro disabled | W1d |
| `01e-get-pro-offline.png` | Offline: no tiles, the built notice, Try again | W1e |
| `01f-get-pro-screen-time.png` | Purchases off: notice, tiles selectable, the button disabled | W1e |
| `01g-get-pro-purchasing.png` | Waiting for the App Store: tiles, Close and links at 45% | W1e |
| `01h-get-pro-failed.png` | "The trial didn't start." and Try again | W1e |
| `01i-get-pro-bottom-of-scroll.png` | Scrolled to the end: Terms of Use, Privacy Policy, About Pro | W1 |
| `01j-get-pro-ax5-first-screen.png` | AX5, the first screen | W2 |
| `01k-get-pro-ax5-whole.png` | AX5, the whole scroll (414 x 5073) | W2 |
| `01l-get-pro-trial-monthly-us.png` | 01a with US prices ($3.99 / $39.99) | W1 note |
| `01m-get-pro-one-product.png` | Only Monthly came back: one full-width tile, no "2 months free" (extra) | flows E13 |
| `01n-get-pro-restore-ended.png` | Restore found an ended plan: notice above the tiles (extra) | W1c note |
| `01o-get-pro-ax5-no-trial-whole.png` | AX5, not eligible, the whole scroll (414 x 4694) (extra) | W2 |
| `02a-trial-started.png` | Your trial has started, before iOS asks | W3a |
| `02b-trial-alert.png` | iOS's notification alert over it (system UI) | W3b |
| `02c-trial-allowed.png` | "Sayfie will remind you on 9 January." | W3c |
| `02d-trial-denied.png` | "Notifications are off, so there's no reminder..." | W3c |
| `02e-pro-is-on.png` | A paid plan bought (no trial) | W3d |
| `02f-pending.png` | Waiting for approval | W3d |
| `03a-get-pro-on-hold.png` | Get Pro opened from a door in S9: notice and Update payment, no tiles | W4 |
| `04a-plan-s0-free-trial.png` | Plan card S0 | W5.1 |
| `04b-plan-s1-free-no-trial.png` | S1 | W5.1 |
| `04c-plan-s2-trial.png` | S2 trial, renews | W5.2 |
| `04d-plan-s2-reminder-off.png` | S2, "Reminder: off." and Turn on reminders | W5.2 |
| `04e-plan-s3-trial-last-days.png` | S3, "Ends in 3 days" | W5.3 |
| `04f-plan-s4-trial-cancelled.png` | S4 | W5.3 |
| `04g-plan-s5-monthly-renews.png` | S5 | W5.4 |
| `04h-plan-s6-change-scheduled.png` | S6, "Yearly from 12 February" | W5.5 |
| `04i-plan-s7-cancelled.png` | S7 | W5.5 |
| `04j-plan-s8-grace.png` | S8 payment problem | W5.6 |
| `04k-plan-s9-on-hold.png` | S9 on hold | W5.6 |
| `04l-plan-s10-expired.png` | S10 | W5.1 note |
| `04m-plan-s11-refunded.png` | S11 | W5.1 note |
| `04n-plan-checking.png` | S5 while checking after Apple's sheet | W5.7 |
| `04o-plan-s2-ax5.png` | S2 at AX5, the whole page (414 x 3168; a blue line marks where the XR screen ends) | W5.8 |
| `05a-projects-trial-ending.png` | Projects card "Your trial ends in 3 days" | W6a |
| `05b-notification.png` | The day-27 notification on the lock screen (system layout) | W6b |
| `05c-ai-voice-door.png` | The AI voice door on Free (built fitted `ProSheet`), over a stand-in Listen page | W6c |

W7 lists the Plan card exports as "04a to 04l" but names 15 states; they run 04a to 04o here.

---

## 2. Where I depart from the ux files, and why

| # | ux files say | Here | Why |
|---|---|---|---|
| D1 | W1: headline "Try Pro free for 1 month" in `title2`, "regular" | **`headline` style** (Bricolage 600, 20 pt at Large) for both headlines ("Try Pro free for 1 month", "Get Sayfie Pro"), and it **stops growing at AX1** (31 pt) | The app's `title2` is Bricolage **700**: there is no regular `title2`, so the trial headline would be exactly as large and bold as the tile price. With `headline` the billed price (`title2`, 22 / 700) is strictly the largest and boldest price-like text (App Review A3; task rule). Without the cap the headline grows to 55 pt at AX5 against the price's 56, which reads as equal; capped, it is 31 |
| D2 | W3a: the trial result in the built place (centred at 42% of the room) | The **trial results** (02a to 02d) sit with their centre at **24%** of the room; other results keep 42% | iOS's alert is centred on the screen and, at 42%, covered the sentence that explains it ("Sayfie can remind you on 9 January..."), which is the only context the alert gets ([[flows]] F2). At 24% the whole message stays above the alert on the XR (02b). Applying it to all four trial results keeps the block from jumping when the answer comes back |
| D3 | W6a: "Manage subscription" as an accent text button on the Projects card | The built `ProjectsCard` action: **secondary large** button, full width | `ProjectsCard` has one action style; pro-plans D6 settled the same question |
| D4 | W1d: the headline slot "shows nothing" while loading | The slot is **held at its one-line height** (empty) while eligibility is unknown, and the words fade in | Nothing below jumps when the answer lands. At AX sizes the slot can still grow when the headline wraps (acceptable: the user cannot act until the prices load) |
| D5 | W4: on hold, not stated | On hold (03a) has **no headline and no held slot** | No headline in [[copy]] fits someone whose payment failed; "Get Sayfie Pro" would push a purchase, which W4 rules out |
| D6 | W1d, W1e: About Pro not mentioned | **About Pro is hidden while loading and offline** (01d, 01e) and shows the moment prices are known | Its sentences carry the prices; nothing can be bought until then, so no disclosure is missing at the moment of purchase |
| D7 | W5.1: the card's button "primary, 52" | The built `PlanCard` button: `.edit(.primary)`, **.large, 44** | Built wins; the only tall (52) buttons are in sheets' pinned areas |
| D8 | W1: the line above the button, all `subheadlineMedium camText2` | The billed price in the line is **`subheadlineBold camText`** ("Free for 1 month, then **Rp 30.000** a month...") | The built `PriceLine` pattern; it makes the price after the trial the loudest part of the line and keeps "Free for 1 month" in the quieter grey |
| D9 | W1: yearly line 3 "a year ·" then "2 months free" on a new line | Line 3 is one `captionMedium camText2` string, **"a year · 2 months free"**, that wraps only if it must (it fits on one line on the XR at Large, wraps from xxxLarge) | One text, one VoiceOver read; the wrap happens by itself |
| D10 | W2: pinned button "about 260 pt" at AX5 | Measured: the pinned area starts at **y 566** at AX5 (330 pt including the home area): the label "Try 1 month free, then Rp 30.000 a month" wraps to 4 lines | The built `button` style at AX5 is 53 pt. The first screen still shows the headline, the whole Monthly tile and most of Yearly (01j). See Notes N2 |
| D11 | - | Three extra exports: 01m (one product), 01n (restore found ended), 01o (AX5 not eligible) | They are states [[flows]] names with their own words; 01o shows the not-eligible disclosures at AX5 too |

---

## 3. Tokens and type

**No new token.** All from `Assets.xcassets`:

| Token | Value | Use here |
|---|---|---|
| `camBg` | #1A1A1A | Sheets, the Plan card, the Projects card |
| black | #000000 | Settings and Projects pages, behind the sheet |
| `camText` | #FFFFFF | Names, prices, the headline, notice titles |
| `camText2` | white 79% | Line 3 of a tile, the line above the button, small print, small lines, empty circle |
| `camControl` | white 18% | Notice bands, secondary buttons, a pressed tile |
| `camLine` | white 16% | Hairlines, the unselected tile outline |
| `accent` | #F0B449 (Increase Contrast #FFC766) | Selected outline and check, links, rows, trailing facts, primary buttons, the PRO tag |
| `accentInk` | #2E2008 | Primary button text |
| `mint` | #43A213 | The result disc |
| `scrim` | black 55% | Behind the fitted AI voice sheet |
| Radius | 8 | Tiles, cards, buttons, notices, sheets |
| Disabled | opacity 0.45 | Tiles while purchasing, Close and links while purchasing, disabled buttons |

**Type** (built `Theme` styles, scaled by `UIFontMetrics`; pt at Large / xxxLarge / AX1 / AX3 / AX5):

| Style | Use here | L | xxxL | AX1 | AX3 | AX5 |
|---|---|---|---|---|---|---|
| `title2` (Bricolage 700, tabular figures in tiles) | Tile price (the billed amount); result titles | 22 | 28 | 34 | 44 | 56 |
| `headline` (Bricolage 600), **capped at AX1** on Get Pro | Get Pro headline; Plan card title | 20 | 26 | 31 | 31 (Get Pro) / 43 (Plan card) | 31 / 55 |
| `barCompact` | SheetBar title, Projects card title, fitted sheet title | 16 | 22 | 26 | 38 | 51 |
| `subheadlineBold` | Tile name; "What Pro adds"; the billed price inside the line | 15 | 21 | 25 | 36 | 49 |
| `subheadlineMedium` | The line above the button; the loading line | 15 | 21 | 25 | 36 | 49 |
| `subheadline` | Restore Purchases, Redeem a code, Plan rows | 15 | 21 | 25 | 36 | 49 |
| `button` | Tall buttons in the pinned area | 17 | 23 | 28 | 40 | 53 |
| `row` | What Pro adds lines, result message, Plan card body, card body | 14 | 22 | 26 | 38 | 51 |
| `rowBold` | Plan card trailing fact | 14 | 22 | 26 | 38 | 51 |
| `footnoteStrong` | Terms of Use, Privacy Policy, notice titles, section header | 13 | 19 | 23 | 33 | 44 |
| `captionMedium` / `captionStrong` | Line 3, small print ("About Pro." in `captionStrong camText`), small lines, footers | 12 | 18 | 22 | 32 | 43 |

---

## 4. Components

### 4.1 Built, reused unchanged

`SheetBar` (Close glyph `xmark` 20 in a 44 box at x 4, title "Sayfie Pro"), `NoticeBand`, `ProResultBody` (56 disc, 16, `title2`, 8, `row camText2`, padding 24), `ProLineRow` (glyph `@ScaledMetric` 18 relative to body, slot `max(24, glyph + 6)`, 10 to the words), `PlanCard`, `PlanSection` (rows 52, inset 16, hairline full width above the first row and inset 16 between rows), `ProjectsCard`, the fitted `ProSheet`, `EditButtonStyle` (.large 44, .tall 52), `SafariView`.

### 4.2 Rebuilt from git: `PlanTile` and `PlanChoice` (record 0125, removed by `4cf02f5d`)

Bring back the files as they were at `6ade829d` (`Sayfie/Features/Settings/PlanTile.swift`, `PlanChoice.swift`), with only the words changed. Geometry is unchanged from `design/pro-plans/spec.md` 4.3:

- Whole tile is the `Button`; min height **76**; padding **12** (full form 12 / 14 / 12 / 12); radius 8; no fill at rest, `camControl` while pressed.
- HStack spacing 8, first-baseline aligned: glyph (`@ScaledMetric` 22 relative to subheadline, capped at **34**), then a VStack spacing 1 (2 when stacked): name `subheadlineBold camText`, price `title2 camText .monospacedDigit()`, line 3 `captionMedium camText2`.
- Outline drawn inside (`strokeBorder`): selected 2 pt `accent` + `checkmark.circle.fill` `accent`; not selected 1 pt `camLine` + `circle camText2`; Increase Contrast 2 pt #FFC766 / 1.5 pt white 36%. Selection is never colour alone.
- Loading: the name and a small `ProgressView` holding the height of price plus line 3 (nothing jumps when prices land).
- Purchasing: the tile at 45%, disabled.
- `PlanChoice`: **Monthly leading, Yearly trailing**, Monthly selected on every open (selection is `@State` in the sheet, not remembered). Side by side up to xxxLarge (equal widths, 10 apart, one height; on the XR each tile is **186 x 87** with Yearly's line 3 setting the height), `ViewThatFits` stacks if a localized price will not fit; stacked from AX1 (8 apart). One product: the full form, full width, selected. The container is `.contain` with the label "Choose a plan" (was "How to pay").

Words (copy section 1): name "Monthly" / "Yearly"; line 3 "a month" / "a year · {n} months free" (or "a year" when n < 1, flows E14); price is StoreKit's `displayPrice`.

### 4.3 Changed

| Part | Change |
|---|---|
| `GetProSheet` pinned area | `PriceLine` and `TrialOffer` go. In order: notice (if any), `PlanChoice`, the **term line**, the main button. Spacing 10, padding 12 top / 16 sides / 8 bottom plus the home area (as built) |
| The term line (replaces `PriceLine`) | `subheadlineMedium camText2`, centred; the billed price in `subheadlineBold camText` (D8). Eligible: "Free for {trial}, then **{price}** {period}. Cancel anytime in Settings." Not eligible: "Charged today, then every {month/year} until you cancel. Cancel anytime in Settings." It is the main button's VoiceOver hint |
| Main button | `.edit(.primary, size: .tall)`; labels per [[copy]] section 1; at AX3+ the long label ("Try 1 month free, then Rp 30.000 a month"); the built waiting spinner |
| `GetProSheet` scroll | Headline in `headline` style capped at AX1 (D1), 16 top; "What Pro adds" 22 under it (28 when the tiles are in the scroll); 3 lines 12 apart; free-stays-free 20; Apple ID line 12; Restore · Redeem 8 (44 tall each); **Terms of Use · Privacy Policy** (`footnoteStrong accent`, 44 tall, the `GetProLinks` view from `6ade829d`); **About Pro** 12 (`captionStrong camText` lead run into `captionMedium camText2`, the `AboutProMonthly` view from `6ade829d` with the new words) |
| `ProResultBody` | A position parameter: 0.42 (built) or 0.24 for the trial results (D2) |
| `PlanCard` | Its action button takes any title and role ("Try 1 month free", "Get Pro", "Update payment" primary or secondary); an optional `NoticeBand` 12 under the body; several small lines (8 apart); a checking line (14 spinner, 8, "Checking with the App Store…") in place of the small lines |
| `PlanSection` rows | The row list varies by state (section 6) |

### 4.4 New

- **iOS's alert (02b)** and **the lock screen (05b)** are system UI, drawn only so the founder sees the moment; nothing to build except the words of the notification.
- **The AI voice tag** on 05c: "PRO" in `caption accent`, 1 pt `accent` outline, radius 4, padding 1 / 6, 8 after "AI voice". The Listen page behind it is a **stand-in**; the Listen redesign owns that page.

---

## 5. The Get Pro sheet, state by state

Measured pinned top at Large: **643** for the eligible and not-eligible sheets (pinned area 253 tall with the home area, against the ux estimate of 254), so the whole scroll down to the end of About Pro fits on the XR without scrolling at the default size (01a).

| PNG | Headline | Pinned area | Scroll |
|---|---|---|---|
| 01a | Try Pro free for 1 month | Tiles (Monthly selected), term line, **Try 1 month free** | About Pro (eligible) |
| 01b | same | Yearly selected; line "...then **Rp 300.000** a year..."; button unchanged | same |
| 01c | Get Sayfie Pro | Tiles, "Charged today, then every month until you cancel...", **Get Pro for Rp 30.000 a month** | About Pro (not eligible) |
| 01d | (slot held empty, D4) | Tiles with spinners, "Getting prices from the App Store…" with a 16 spinner, **Get Pro** at 45%. Pinned top 662 | No About Pro (D6) |
| 01e | (slot held empty) | `wifi.slash` notice, **Try again**; no tiles. Pinned top 723 | No About Pro |
| 01f | Try Pro free for 1 month | `hourglass` notice, tiles (selectable), term line, the button at 45%. Pinned top 560 | Restore and Redeem stay on |
| 01g | same | Tiles at 45%, term line, the button's spinner "Waiting for the App Store…" at 45% | Close, Restore, Redeem, Terms, Privacy at 45%; no swipe to close |
| 01h | same | `exclamationmark.circle` (`camText2`) notice "The trial didn't start." / "Try again in a moment.", tiles, term line, **Try again**. Pinned top 577 | |
| 01i | same | as 01a | Scrolled to the end (on the XR at Large it is already all visible) |
| 01l | same (US) | "$3.99 / a month", "$39.99 / a year · 2 months free", line "Free for 1 month, then **$3.99** a month..." | Nothing wraps differently from 01a |
| 01m | same | One full tile: Monthly, "a month", price trailing; term line; button. Pinned top 654 | About Pro names only Monthly |
| 01n | Get Sayfie Pro | `info.circle` notice "Your Pro ended on 3 March" / "Choose a plan below to turn it on again.", tiles, "Charged today..." line, Get Pro for... | |
| 03a | none (D5) | `exclamationmark.circle` **`accent`** notice "Your Pro is on hold" / "Apple couldn't take your last payment...", **Update payment** (primary) | About Pro (not eligible) |

Results (02a to 02f) replace the scroll with `ProResultBody`; Close stays; the pinned area holds one tall button (Done or OK, pinned top 789).

| PNG | Title | Message | Position |
|---|---|---|---|
| 02a | Your trial has started | Pro is on until 12 January, then Rp 30.000 a month. Sayfie can remind you on 9 January, 3 days before it ends. | 24% |
| 02b | same, under iOS's alert (about 1 s later, after the VoiceOver announcement) | same | 24% |
| 02c | same | ...Sayfie will remind you on 9 January. | 24% |
| 02d | same | ...Notifications are off, so there's no reminder. Settings in Sayfie shows the date. | 24% |
| 02e | Pro is on | Thank you. Pro renews on 15 January for Rp 30.000. You can cancel anytime in Settings. | 42% |
| 02f | Waiting for approval (`clock` in `accent` on `camControl`) | This needs an OK first... Pro turns on by itself when it comes through. Button **OK** | 42% |

Not redrawn (built, words in [[copy]] section 2): purchase failed (paid), not verified, nothing to restore, restore offline, code sheet failed, restored results, code worked, already Pro.

---

## 6. The Plan card in Settings

Built geometry: Settings page side padding 20, the card's padding 16; title `headline camText`, trailing `rowBold accent` (moves under the title at AX sizes, built); body `row camText2` 6 under the title, 8 apart; small lines `captionMedium camText2` 8 above; notice 12 above; button 14 above (.large 44); price line `captionMedium camText2` centred 6 under the button. Rows `subheadline accent`, 52 tall.

| PNG | Title / trailing | Body, small lines, notice, button | Rows |
|---|---|---|---|
| 04a S0 | Free / - | Free body; **Try 1 month free** (primary); "Then Rp 30.000 a month, or Rp 300.000 a year. Cancel anytime." | Redeem a code, Restore Purchases |
| 04b S1 | Free / - | Free body; **Get Pro**; "Rp 30.000 a month, or Rp 300.000 a year." | Redeem, Restore |
| 04c S2 | Pro trial / Free until 12 January | Pro body; "On 12 January, Pro monthly starts at Rp 30.000 a month. Cancel at least 24 hours before if you don't want it."; small "Reminder on 9 January." and "AI voice: 3 of 5 minutes left in your trial." | Manage subscription, Switch to yearly, Redeem, Restore |
| 04d S2 off | same | small "Reminder: off." | + **Turn on reminders** after Switch to yearly |
| 04e S3 | Pro trial / Ends in 3 days | as S2 | as S2 |
| 04f S4 | Pro trial / Ends 12 January | "You cancelled, so nothing will be charged..." | Manage, Redeem, Restore |
| 04g S5 | Pro monthly / Renews 12 February | Pro body; "Renews on 12 February for Rp 30.000. Cancel anytime, at least 24 hours before."; small "AI voice: 18 of 30 minutes left. Refills 12 February." | Manage, Switch to yearly, Redeem, Restore |
| 04h S6 | Pro monthly / Yearly from 12 February | Pro body; "On 12 February, Pro yearly starts at Rp 300.000 a year."; AI line | Manage, Redeem, Restore |
| 04i S7 | Pro monthly / Ends 12 February | "You cancelled, so you won't be charged again..." | Manage, Redeem, Restore |
| 04j S8 | Pro monthly / Payment problem | Pro body; notice (`exclamationmark.circle accent`) "Apple couldn't take your payment. Pro stays on until 28 February while Apple tries again."; **Update payment** (secondary) | Manage, Redeem, Restore |
| 04k S9 | Free / On hold | Free body; notice "Your Pro is on hold because..."; **Update payment** (primary); no Get Pro | Manage, Redeem, Restore |
| 04l S10 | Free / - | Free body; small "Your Pro ended on 3 March."; Get Pro + S1 price line | Redeem, Restore |
| 04m S11 | Free / - | small "Your Pro was refunded, so Sayfie is free again. Everything you made stays."; as S10 | Redeem, Restore |
| 04n checking | as S5 | The small lines become a 14 spinner and "Checking with the App Store…" (up to about 5 s); nothing else moves | as S5 |
| 04o S2 AX5 | trailing under the title (built) | every line wraps; nothing truncates; the page is 3168 tall | rows grow (built `rowFrame`) |

Footer (built): "Pro belongs to your Apple ID. There's no Sayfie account." Not drawn: S12 pending (the built `clock` notice line, unchanged) and S13 unknown (built).

---

## 7. Projects, the notification, the AI voice door

- **05a** `ProjectsCard`: title "Your trial ends in 3 days", Close; body "Pro is free until 12 January. Then it's Rp 30.000 a month, unless you cancel."; **Manage subscription** (secondary large, D3). First in the card slot (flows section 6).
- **05b** Lock screen at 10:00 on Saturday 9 January: the system notification with the app icon, title "Your trial ends in 3 days", body "Sayfie Pro is free until 12 January. Then it's Rp 30.000 a month, unless you cancel in Settings.", "now". Our part is only the words; the layout is iOS's and changes with the iOS version.
- **05c** The built fitted `ProSheet`: title "A natural AI voice", the sentence (`row camText2`), **Get Pro** (primary large), **Not now** (secondary large), over the scrim. Behind it, a stand-in Listen page with the voice choice and the PRO tag.

---

## 8. Dynamic Type and AX5

| Size | Tiles | Term line | Button | Notice |
|---|---|---|---|---|
| Large to xxxLarge | Side by side, pinned | Pinned | Pinned, short label | Pinned, above the tiles |
| AX1, AX2 | Stacked, at the top of the scroll under the headline | Pinned | Pinned, short label | Pinned |
| AX3 to AX5 (`pinsLittle`) | Stacked under the headline | In the scroll under the tiles, leading aligned | **Pinned alone**, long label with the whole term | Top of the scroll (built) |

- **AX5 first screen (01j):** the headline (31 pt, capped, D1), the whole Monthly tile, most of the Yearly tile, then the pinned button "Try 1 month free, then Rp 30.000 a month" (4 lines). Price and action are never apart.
- **AX5 whole scroll (01k, 01o):** every disclosure D1 to D11 of [[app-review]] is on the page in order: tiles (title, period, price, savings), the term line (trial length, price after it, renews, how to cancel), What Pro adds (with the 30 AI minutes), Restore, Redeem, Terms of Use, Privacy Policy, About Pro (renews automatically, 24 hours, where to cancel, trial's 10 AI minutes). The build checks every text box: nothing is cut.
- The yearly price wraps never; "a year · 2 months free" wraps to two lines.
- The tile glyph stops at 34 pt; the SheetBar title grows as built.
- **Plan card at AX5 (04o):** the trailing fact moves under the title; the page scrolls; the card has no pinned parts.

---

## 9. Accessibility

### 9.1 VoiceOver

- Tiles group "Choose a plan"; each tile one button with the Selected trait: "Monthly, Rp 30.000 a month." / "Yearly, Rp 300.000 a year, 2 months free." Loading: "Monthly, getting the price."
- Main button: label as shown; hint = the term line, so the terms are heard on the button.
- Reading order: headline, tiles, term line, button, then the scroll (`accessibilitySortPriority` on the pinned group, as checked for record 0125).
- Results: focus on the title; the trial announces "Your trial has started, until 12 January".
- Plan card rows: hints in [[copy]] section 3.

### 9.2 Contrast (`mockup/contrast.py`, composited WCAG 2.x)

| Ratio | Needs | Pair | Where |
|---|---|---|---|
| 17.40 | 4.5 | `camText` on `camBg` | Tile name and price, the billed price in the term line, headline |
| 11.16 | 4.5 | `camText2` on `camBg` | Line 3, term line, About Pro, small lines |
| 9.39 | 3.0 | `accent` on `camBg` (non-text) | Selected outline and check |
| 11.28 | 3.0 | #FFC766 on `camBg` (non-text) | Same, Increase Contrast |
| 11.16 | 3.0 | `camText2` on `camBg` (non-text) | Empty circle |
| 1.64 | info | `camLine` on `camBg` | 1 pt unselected outline (circle and words carry the state) |
| 3.34 | 3.0 | white 36% on `camBg` (non-text) | Unselected outline, Increase Contrast |
| 4.47 | info | `camText` at 45% | Disabled tiles (WCAG exempts disabled controls) |
| 9.86 | 4.5 | `camText` on `camControl` | Pressed tile, secondary buttons, notice titles |
| 6.89 | 4.5 | `camText2` on `camControl` | Notice messages |
| 9.39 | 4.5 | `accent` on `camBg` | Links, rows, trailing facts, PRO tag |
| 8.54 | 4.5 | `accentInk` on `accent` | Primary buttons |
| 2.81 | info | a primary button at 45% | Disabled Get Pro / Try 1 month free; the term line or the notice above says the same in full |
| 5.32 | 3.0 | `accent` on `camControl` (non-text) | Payment notice glyph, pending clock |
| 6.89 | 3.0 | `camText2` on `camControl` (non-text) | Other notice glyphs |
| 5.32 | 3.0 | `mint` on `camBg` (non-text) | Result disc |
| 4.84 | 3.0 | `accentInk` on `mint` (non-text) | Disc check |
| 12.74 | 4.5 | `camText2` on black | Footers, version |

Every pair with a requirement passes. iOS's alert and the lock screen are system UI.

### 9.3 Targets

Tiles 186 x 87 (stacked: full width x at least 76); tall buttons full width x 52; card and fitted-sheet buttons full width x 44; Restore, Redeem, Terms, Privacy 44 tall; Close 44 x 44; Plan rows 52; Projects card Close 44 x 44.

### 9.4 Motion

Reduce Motion: selection changes without animation (else 0.15 s on the outline, built); the result fades by opacity only (built).

---

## 10. Notes for Gilfoyle

Things I could not decide, or doubt:

- **N1. The headline style (D1).** I moved the Get Pro headline from `title2` to `headline` and capped it at AX1 so "free" never matches the billed price. The ux-designer wanted a "regular title2", which the type scale does not have. If you would rather add a `title2Regular` style, the cap is still needed at AX5. Confidence: high that the price must win; medium on the exact style.
- **N2. The AX5 pinned button is tall (330 pt with the home area).** It keeps the full term next to the action (W2's intent). An alternative is to cap the button's text at AX3 (`.dynamicTypeSize(...accessibility3)`), which gives about 100 pt more scroll. I kept the ux choice; your call.
- **N3. Trial results at 24% (D2).** This is a new parameter on `ProResultBody`. At accessibility sizes the message grows and iOS's alert grows too, so they may overlap again; the 1 s delay after the VoiceOver announcement (flows F1) is then what makes the sentence read first. Worth one look on the XR at AX3.
- **N4. The `infinity` glyph at AX5.** In the mockup (same math as the built `ProLineRow`: an 18 pt `@ScaledMetric` glyph in a `max(24, glyph + 6)` frame) the infinity symbol, which is about 1.5 times as wide as tall, runs past its slot and touches "Record" at AX5 (01k). If the built row does the same on the device, the frame should use the glyph's width, or `.fixedSize()` with a minimum width. Not new to this issue; seen while drawing it.
- **N5. On hold has no headline (D5).** [[copy]] has none for S9. If you want one, my suggestion is nothing, or the notice title moved up as the headline at AX3+ (built behaviour already moves the notice to the top there).
- **N6. Board export.** `00-board.png` is 3320 x 14970 px; the AX5 whole-scroll exports are cut at 1300 pt in it, the files are complete.
- **N7. The 15 Plan card exports** run 04a to 04o, not 04a to 04l as W7's table says (it lists 15 states).
- **N8. The alert drawing** is iOS 18's (the XR). On a current iOS it looks different; only the order of events matters here.
- **N9. Open founder questions (from [[concerns]])** that would change screens: Yearly selected by default (redraw 01a, 01j, 01k), "12 months for the price of 10" instead of "2 months free" (all tiles; a longer line 3 that wraps at Large), the Projects card shown only when notifications are off (05a).
- **N10. Outside the app:** `sayfie.app/terms` still describes a one-time payment and 4K (concerns C8); the Terms of Use link on every sheet points there.

No change was made to any file in `repo/` or to the ux files in this folder.
