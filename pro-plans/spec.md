Pro plans (Pro lifetime and Pro monthly) - the UI spec for engineers: every screen of [[ux]] section 14, the one new component (the choice tile), tokens, states, Dynamic Type to AX5, VoiceOver, measured contrast and every deviation from [[ux]].

Status: design, waiting for the founder's review. Mockups: HTML/CSS rendered to PNG with headless Chrome (pen.dev is not used since 2026-11-23, the founder: "html saja"). Built on [[spec|design/pro/spec.md]] and the code as built; read that spec first, this one only lists what changes.

# Pro plans - spec for engineers

Sources, in order of weight: the built code (`GetProSheet`, `PriceLine`, `ProResultBody`, `PlanCard`, `PlanSection`, `GetProCopy`, `PlanCardCopy`, `GetProState`, `NoticeBand`, `SheetBar`, `EditButtonStyle`, `ProjectsCard`, `MonthSummarySheet`, `MonthEndCopy`, `SettingsView`), then `design/pro/spec.md`, then `design/pro-plans/ux.md` sections 3-9 and 11-14. Where they disagree, built wins and the row is in section 2.

Sample data: Pro lifetime **$49.99**, Pro monthly **$3.99** (StoreKit's `displayPrice`, never typed in code), renewal 1 January, grace until 18 December, ended monthly 3 March, Welcome Month until 15 December (12 days left). iPhone XR, 414 x 896 pt, rendered @2x, always dark.

---

## 1. Files

Everything lives in `~/biz/sayfie/design/pro-plans/`. No repo, and no `.pen` file, was opened or changed.

| Path | What |
|---|---|
| `ux.md` | The UX (input, unchanged) |
| `spec.md` | This file |
| `exports/*.png` | 35 PNGs at 828 x 1792 (XR @2x), except the tall ones noted |
| `mockup/lib.mjs` | Tokens, the type scale, built parts re-drawn from the code, and `tile()` / `tiles()` (the new part) |
| `mockup/screens.mjs` | One `add()` per PNG |
| `mockup/build.mjs` | Writes `mockup/html/*.html`, measures each in headless Chrome (cut text, tile overflow, pinned top), then screenshots. `node build.mjs [id prefixes]` |
| `mockup/contrast.py` | Composited WCAG 2.x ratios of every new pair (section 9) |
| `mockup/symbols.swift` | Checks every SF Symbol named here exists (`NSImage(systemSymbolName:)`, 30 of 30 found) and renders it for the mockups |
| `mockup/assets/` | Fonts (Plus Jakarta Sans, Bricolage Grotesque), the sample thumbnails, the symbol PNGs |

### Exports

| File | Screen |
|---|---|
| `00-board.png` | Founder's phone review: 01a, 01b, 01h, 01i, 03c, 02a, 02b, 03i, 03f, 05a with short labels (840 wide) |
| `00-tile-component.png` | The tile: selected, not selected, pressed, loading, purchasing, on hold, one product, Increase Contrast, stacked at AX1, stacked at AX5, with measurements (900 wide) |
| `01a-get-pro-free-lifetime-selected.png` | Get Pro, Free, lifetime selected (the default on every open) |
| `01b-get-pro-free-monthly-selected.png` | Monthly selected: only the pinned area changes |
| `01c-get-pro-month-monthly-selected.png` | Welcome Month banner, monthly selected |
| `01d-get-pro-loading-prices.png` | Loading: names and a spinner, no price, button disabled |
| `01e-get-pro-one-product.png` | Only lifetime came back: one full-width tile |
| `01f-get-pro-offline.png` | Offline: no tiles, the built notice and Try again |
| `01g-get-pro-purchases-off.png` | Screen Time: tiles drawn and selectable, button disabled |
| `01h-get-pro-purchasing-monthly.png` | Purchasing: tiles, Close and the links at 45% |
| `01i-get-pro-purchased-monthly.png` | "Pro is on" with the renewal date |
| `01j-get-pro-restore-ended-monthly.png` | Restore found only an ended monthly |
| `01k-get-pro-bottom-of-scroll.png` | Terms of Use · Privacy Policy and About Pro monthly |
| `01l-get-pro-ax5-screen.png` | AX5, the first screen |
| `01m-get-pro-ax5-whole-scroll.png` | AX5, the whole scroll (414 x 5278) |
| `01n-get-pro-monthly-on-hold.png` | Monthly on hold: the monthly tile unavailable |
| `02a-switch-to-lifetime.png` | Switch mode, a monthly subscriber |
| `02b-switch-one-more-step.png` | After the switch: one more step |
| `02c-switch-checking.png` | Checking with the App Store |
| `02d-switch-all-set.png` | All set |
| `03a-plan-month-two-prices.png` | Plan card, Welcome Month, the two-price line |
| `03b-plan-free-monthly-lapsed.png` | Free, "Your Pro monthly ended on 1 January." |
| `03c-plan-monthly-renewing.png` | Pro monthly, renewing |
| `03d-plan-monthly-cancelled.png` | Pro monthly, ends 1 January |
| `03e-plan-monthly-grace.png` | Payment problem (grace period) |
| `03f-plan-on-hold.png` | On hold |
| `03g-plan-monthly-refunded.png` | Free after a refund |
| `03h-plan-lifetime.png` | Pro lifetime (the title change) |
| `03i-plan-paying-twice.png` | Lifetime and a renewing monthly |
| `03j-plan-lifetime-monthly-ending.png` | Lifetime and a monthly that won't renew |
| `03k-plan-monthly-renewing-ax5.png` | The renewing card at AX5, the whole page (414 x 2835, a line marks where the XR screen ends) |
| `04a-projects-still-renewing-card.png` | Projects card F-S2 |
| `04b-projects-renewed-anyway-card.png` | Projects card F-S3 |
| `05a-day-31-summary-two-prices.png` | The Day 31 summary with both prices |

---

## 2. Where I depart from `ux.md`, and why

| # | ux.md | Here | Why |
|---|---|---|---|
| D1 | 3.6: "only one product came back", no headline rule | The headline falls back to the built **"Pay once. Pro is yours for good."** when only lifetime came back (01e). If only monthly came back I propose **"Pro monthly. Cancel anytime."** (not drawn) | "One Pro. Pay once or monthly." is untrue with one choice on screen. Gilfoyle confirmed the monthly headline (G1) |
| D2 | 3.5: About Pro monthly is the last item of the scroll | Hidden when the monthly product is unknown (01e, 01f) and in switch mode (02a) | Disclosure for a product we cannot sell on this screen is noise. It comes back the moment a monthly price is known |
| D3 | 9.4: switch mode's "Your plan" row | One centred `captionMedium` `camText2` line in the pinned area, between the tile and the notice | It is a fact, not a control; centred, it reads as the tile's caption, like the selection's line |
| D4 | 3.4: on-hold monthly tile "unavailable" | The tile keeps its name and price at 45%, line 3 reads **"on hold"**, and the glyph is **`pause.circle`** instead of `circle` | The unavailable state needs a shape cue, not only dimming (selection and state never by colour alone) |
| D5 | 3.2: Terms of Use · Privacy Policy as two text buttons | `footnoteStrong` `accent`, 44 tall, under Restore Purchases · Redeem a code (`subheadline`) | Legal links one step quieter than the two actions people actually use; still 9.39 : 1 and 44 tall |
| D6 | F-S2: "Stop Pro monthly" as a text button on the Projects card | A **secondary large** button, full width (04a) | The built `ProjectsCard` has one action, and it is a secondary large button. A text button would be a second style for the same slot |
| D7 | F-S3: the card's actions | "Stop Pro monthly" (secondary large) and a **new optional second action**, "Ask Apple for a refund", a centred `subheadline` `accent` text button 44 tall (04b) | `ProjectsCard` has no second action today. This is the one addition to it; it only shows when the renewal was charged |
| D8 | Payment notices' glyph colour not stated | `exclamationmark.circle` in `accent` on the grace, on-hold and paying-twice notices; `info.circle`, `wifi.slash`, `hourglass` stay `camText2` (built) | A money problem should catch the eye before the words do; 5.32 : 1 on `camControl` |
| D9 | 9.5: "Checking with the App Store" (5 s) | The two buttons are replaced by a row 112 tall (the height of the two buttons and their gap) with a 16 spinner and "Checking with the App Store…" | Nothing jumps when it resolves to Done or back to the two buttons |
| D10 | ux.md has no press state | The tile's face fills `camControl` while touched (`ButtonStyle`'s `isPressed`) | The same feedback as every built secondary button |
| D11 | ux.md wireframe puts Close at the trailing edge in one sketch | Close stays where it is built: leading, a 44 box at x 4 | Built wins |
| D12 | 11.3: Increase Contrast unselected outline 1.5 pt | 1.5 pt at **white 36%** | 32% measured 2.91 : 1 (under 3); 36% measures 3.34 : 1 |
| D13 | 3.1: What Pro adds stays exactly as built | The last line "Four more cover styles" becomes **"Covers for your videos, with your title"**, glyph `textformat` unchanged. `GetProCopy.swift` (`adds`) must change the same way in the build round | Since 2026-11-30 the whole Cover tool is Pro (record 0121, merged), so "Four more cover styles" is no longer true. `textformat` kept over `photo.on.rectangle`: B-roll already uses the photo glyph, and "Aa" says title |
| D14 | 3.4: the tiles' line 3 under the price | Line 3 is `captionMedium` `camText2`; while loading, the spinner holds the price **and** line 3 height | No layout jump when the prices land |

---

## 3. Tokens and type

No new token. All from the built theme:

| Token | Value | Use here |
|---|---|---|
| `camBg` | #1A1A1A | Sheet, cards |
| `camText` | #FFFFFF | Tile name and price |
| `camText2` | white 79% | Line 3, the selection's line, small print, the empty circle |
| `camControl` | white 18% | Notice bands, secondary buttons, a pressed tile |
| `camLine` | white 16% | Hairlines, the unselected tile outline |
| `accent` | #F0B449 (Increase Contrast #FFC766) | Selected outline and check, links, trailing facts, primary buttons |
| `accentInk` | #2E2008 | Primary button text |
| `mint` | #43A213 | The result disc |
| Radius | 8 | Tiles, cards, buttons |
| Disabled | opacity 0.45 | Purchasing tiles, the on-hold tile, disabled buttons and links |

Type: the built text styles, scaled with `UIFontMetrics` by their iOS text style. The ones the tile uses:

| Style | L | xxxL | AX1 | AX3 | AX5 |
|---|---|---|---|---|---|
| `subheadlineBold` (tile name) | 15 | 21 | 25 | 36 | 49 |
| `title2` (tile price, tabular figures) | 22 | 28 | 34 | 44 | 56 |
| `captionMedium` (line 3, About Pro monthly) | 12 | 18 | 22 | 32 | 43 |
| `subheadlineMedium` (the selection's line) | 15 | 21 | 25 | 36 | 49 |
| `button` (Get Pro …) | 17 | 23 | 28 | 40 | 53 |
| Tile glyph (`@ScaledMetric` 22, relative to subheadline, capped at 34) | 22 | 31 | 34 | 34 | 34 |

---

## 4. Components

### 4.1 Built, reused unchanged

`SheetBar`, `NoticeBand`, `ProResultBody`, `PlanCard` and `PlanSection`, `ProjectsCard`, `MonthSummarySheet`, `EditButtonStyle` (`.tall`, 52), the built `SafariView` for Terms and Privacy. Measurements are in `design/pro/spec.md`.

### 4.2 Changed

| Part | Change |
|---|---|
| `GetProSheet` pinned area | `PriceLine` is replaced by `PlanChoice` (the tiles), the selection's line, then the buy button. Gap 10, padding 12 / 16 / 8 plus the home area, as built |
| `GetProSheet` scroll | The anchor line under the headline (`row`, `camText2`, only when both prices are known); Terms of Use · Privacy Policy under Restore · Redeem; About Pro monthly last |
| `ProjectsCard` | An optional second action: a text button (D7) |
| `PlanCard` | New titles and trailing facts (section 6). Its parts are unchanged |
| `MonthSummarySheet` | The price line reads both prices (05a) |

### 4.3 New: the choice tile (`PlanTile`) and its pair (`PlanChoice`)

See `exports/00-tile-component.png`.

**Shape**

- A `Button` with a custom `ButtonStyle`, the whole tile is the hit area.
- Min height **76**, padding **12** (the full form: 12 / 14 / 12 / 12), radius 8, no fill.
- Content: an HStack, spacing 8, top aligned:
  - The glyph, centred on the first line's height.
  - A VStack, spacing 1 (2 when stacked): the name (`subheadlineBold`, `camText`), the price (`title2`, `camText`, `.monospacedDigit()`), line 3 (`captionMedium`, `camText2`): "one payment" or "a month".
- The **full** form (one product, switch mode): the name over line 3 on the leading side, the price trailing, centred vertically.
- Side by side at the default size: each **186 wide x 86 tall** on the XR (414 - 2 x 16 - 10, halved).

**Outline**, drawn inside the bounds (`strokeBorder`) so the size never changes with the selection:

| State | Outline | Glyph |
|---|---|---|
| Selected | 2 pt `accent` | `checkmark.circle.fill` `accent` (monochrome: the check is knocked out, not filled) |
| Not selected | 1 pt `camLine` | `circle` `camText2` |
| Selected, Increase Contrast | 2 pt #FFC766 | `checkmark.circle.fill` #FFC766 |
| Not selected, Increase Contrast | 1.5 pt white 36% | `circle` `camText2` |

Selection is never colour alone: a filled check against an empty ring, and a 2 pt against a 1 pt outline.

**States**

| State | Look | Tap |
|---|---|---|
| Ready | As above | Selects; no animation under Reduce Motion, else a 0.15 s ease of the outline |
| Pressed | Face fills `camControl` while touched (D10) | |
| Loading | The name; a 16 spinner in the space of the price **and** line 3 (same height as ready, D14); **no price, no "-", no number** | Still selects (the button's words follow) |
| Purchasing | The whole tile at 45% | Disabled |
| On hold (monthly only) | 45%, `pause.circle` glyph, line 3 "on hold" (D4) | Disabled |
| One product | The full form, selected, full width | |

**The pair (`PlanChoice`)**

- Lifetime leading and selected on every open, monthly trailing. The selection is `@State` in the sheet and is **not** remembered across opens.
- Up to xxxLarge: side by side, equal widths, spacing 10, the same height (the taller one sets it). A `ViewThatFits` falls back to the stacked form if a localized name or price would not fit; at xxxLarge on the XR the English pair still fits side by side.
- AX1 and up: stacked, full width, spacing 8, in the scroll under the headline (section 7).
- The container is `accessibilityElement(children: .contain)` with the label "How to pay".

---

## 5. The Get Pro sheet

### 5.1 Shape (01a, measured)

- The scroll, in order: the month banner (Welcome Month only), headline "One Pro. Pay once or monthly." (`title2` Bricolage), the anchor line, What Pro adds and its seven lines, "Free stays free…", "Pro belongs to your Apple ID…", Restore Purchases · Redeem a code, Terms of Use · Privacy Policy, About Pro monthly.
- The pinned area at the default size: hairline at **y 662** (lifetime) or **y 643** (monthly, its line takes two lines), then the tiles, the selection's line, the button (52, `Get Pro lifetime for $49.99` / `Get Pro monthly for $3.99 a month`).
- The selection's line: lifetime "One payment. Not a subscription."; monthly "Charged today, then each month until you cancel. Cancel anytime in Settings." (`subheadlineMedium` `camText2`, centred).
- About Pro monthly: "About Pro monthly." in `captionStrong` `camText`, run into the paragraph in `captionMedium` `camText2` (01k).

### 5.2 Every state

| PNG | State | Pinned area | Scroll |
|---|---|---|---|
| 01a | Ready, lifetime (default) | Tiles, "One payment. Not a subscription.", Get Pro lifetime for $49.99 | Anchor line shown |
| 01b | Ready, monthly | Tiles, the two-line monthly line, Get Pro monthly for $3.99 a month | Unchanged |
| 01c | Welcome Month, monthly | As 01b | The built banner on top ("12 days left") |
| 01d | Loading | Tiles with spinners, a spinner row "Getting prices from the App Store…", **Get Pro** disabled (45%) | Anchor line hidden; About Pro monthly shown (no price in it) |
| 01e | Only lifetime | One full tile, selected, "One payment. Not a subscription.", the buy button | Built headline (D1), no anchor, no About Pro monthly (D2) |
| 01f | Offline | Built notice (`wifi.slash`) "Can't reach the App Store right now." / "Check your connection, then try again." and **Try again**; no tiles | No anchor, no About Pro monthly |
| 01g | Purchases off | Built notice (`hourglass`), tiles with prices and selectable, the buy button disabled | As 01a |
| 01h | Purchasing monthly | Tiles at 45%, the button's built spinner "Waiting for the App Store…" at 45% | Close, Restore, Redeem, Terms, Privacy at 45%; no swipe down |
| 01i | Purchased monthly | Done | The result: "Pro is on" / "Thank you. Every Pro tool is open now. Pro monthly renews on 1 January. You can cancel anytime in Settings." |
| 01j | Restore found an ended monthly | Notice (`info.circle`) "Your Pro monthly ended on 3 March" / "Choose a way to pay below to turn Pro on again.", then the tiles | As 01a |
| 01k | The end of the scroll | As 01a | Scrolled to the end |
| 01n | Monthly on hold | Notice (`exclamationmark.circle` `accent`) "Your Pro monthly is on hold" / "Update your payment in Settings and it comes back by itself, or choose Pro lifetime.", the monthly tile on hold (D4), lifetime selected | As 01a |

Not redrawn (built, words unchanged): cancelled, failed, not verified, pending, nothing to restore, restore offline, the code sheet, already Pro lifetime, the restored results.

### 5.3 Switch mode and after (02a to 02d)

| PNG | What |
|---|---|
| 02a | A monthly subscriber opens Get Pro. The scroll is short: headline "Switch to Pro lifetime" (`title2` Bricolage), the anchor line, "You keep every Pro tool. You stop paying each month." (`row` `camText`), the Apple ID line, Restore · Redeem, Terms · Privacy. No What Pro adds (they have every tool already) and no About Pro monthly (D2). Pinned: the full lifetime tile (selected), "Your plan: Pro monthly, renews 1 January" (D3), the notice (`info.circle`) "Apple won't stop Pro monthly for you" / "After you buy, Sayfie takes you to Apple's subscription settings to cancel it. The days you've already paid for aren't refunded.", Get Pro lifetime for $49.99. Hairline at y 578 |
| 02b | Result "Pro lifetime is yours" / "One more step: Pro monthly still renews on 1 January. Stop it so you aren't charged again." Pinned: **Stop Pro monthly** (primary, 52) and **Later** (secondary, 52), 8 apart. Close works and equals Later |
| 02c | Same result; the two buttons become a 112 row: 16 spinner and "Checking with the App Store…" (D9). Close stays on |
| 02d | Result "All set" / "Pro monthly won't renew. It ends on 1 January, and Pro lifetime keeps every tool open after that." + Done |

If the check finds the monthly still renewing, 02b comes back unchanged (no error).

---

## 6. The Plan card in Settings (03a to 03k)

The built `PlanCard` (padding 16, title `headline`, trailing fact `rowBold` `accent`, body `row` `camText2` 8 apart, the small line `captionMedium`, action rows `subheadline` `accent` 52 tall). Hairline above the rows full width, between rows inset 16, as built.

| PNG | Title | Trailing | Body, small line, notice, button | Rows |
|---|---|---|---|---|
| 03a | Welcome Month | 12 days left | Built body; Get Pro (primary); price line "Pro lifetime $49.99, or Pro monthly $3.99 a month." | Redeem a code, Restore Purchases |
| 03b | Free | (none) | Built Free body; small "Your Pro monthly ended on 1 January."; Get Pro + the two-price line | Redeem, Restore |
| 03c | Pro monthly | Renews 1 January | Pro body; "Renews on 1 January for $3.99. Cancel anytime, at least a day before." | Manage subscription, Switch to Pro lifetime, Redeem, Restore |
| 03d | Pro monthly | Ends 1 January | "Pro monthly is cancelled, so you won't be charged again. Every Pro tool stays open until 1 January, then Sayfie is free. Everything you made stays." | Manage subscription, Get Pro lifetime, Redeem, Restore |
| 03e | Pro monthly | Payment problem | Pro body; notice (`exclamationmark.circle` `accent`) "Apple couldn't take your payment. Pro stays on until 18 December while Apple tries again."; **Update payment** (secondary) | Manage subscription, Redeem, Restore |
| 03f | Free | On hold | Built Free body; notice "Pro monthly is on hold: Apple couldn't take the payment. Update it and Pro comes back by itself."; **Update payment** (primary). No Get Pro (ux 4.3) | Manage subscription, Redeem, Restore |
| 03g | Free | (none) | Small "Your Pro monthly was refunded, so Sayfie is free again. Everything you made stays."; Get Pro + two-price line | Redeem, Restore |
| 03h | Pro lifetime | Yours for good | Pro body; "Paid once with your Apple ID. On a new iPhone, Restore Purchases brings it back." | none |
| 03i | Pro lifetime | Yours for good | Lifetime body; notice "Pro monthly still renews on 1 January for $3.99. You have Pro lifetime, so you don't need it."; **Stop Pro monthly** (primary) | none |
| 03j | Pro lifetime | Yours for good | Lifetime body; small "Pro monthly won't renew. It ends on 1 January." | none |
| 03k | 03c at AX5 | Moves under the title (built) | Every line wraps; the card is 2835 tall as a whole page | Each row grows; none truncate |

The footer under the card is built ("Pro belongs to your Apple ID. There's no Sayfie account."); 03a adds the built Welcome Month sentence.

---

## 7. Projects cards and Day 31

| PNG | What |
|---|---|
| 04a | `ProjectsCard`: title "You still have Pro monthly", Close, "It renews on 1 January for $3.99. You have Pro lifetime, so you don't need it.", **Stop Pro monthly** (secondary large, D6) |
| 04b | Title "Pro monthly renewed on 1 January", "You were charged $3.99, but you have Pro lifetime. Stop Pro monthly, and you can ask Apple for a refund.", **Stop Pro monthly** (secondary large), **Ask Apple for a refund** (text button, 44, D7) opening `refundRequestSheet` for that renewal |
| 05a | `MonthSummarySheet` as built; the price line under Keep Pro and Carry on free reads "Pro lifetime $49.99, or Pro monthly $3.99 a month." Hairline at y 721 |

---

## 8. Dynamic Type

| Size | Tiles | The selection's line | Button |
|---|---|---|---|
| Large to xxxLarge | Side by side, pinned (`ViewThatFits` stacks them if they would not fit) | Pinned | Pinned |
| AX1, AX2 | Stacked, full width, in the scroll right under the headline | Pinned | Pinned |
| AX3 to AX5 (`pinsLittle`) | Stacked in the scroll under the headline | In the scroll under the tiles, leading aligned | Pinned alone; its label wraps to four lines at AX5 and never truncates |

- At AX5 (01l, 01m) the anchor line moves under the selection's line, so the choice is on the first screen: the headline, the whole lifetime tile and the top of the monthly one, then the pinned button with the full price "Get Pro monthly for $3.99 a month". Pinned top at AX5: y 566.
- The tile glyph stops growing at 34 (AX1) so the name keeps its width; the name and the price wrap ("Pro / lifetime") inside the tile.
- The whole AX5 scroll is 5278 tall (pinned button from y 4948); nothing truncates (the build checks every text box for clipping).
- The sheet's bar title grows as built; the Close glyph stays 20 in its 44 box (built).
- Plan card at AX5 (03k): the trailing fact under the title, four rows each growing.

---

## 9. Accessibility

### 9.1 VoiceOver

- `PlanChoice` is a container labelled **"How to pay"**; each tile is one element with the button trait, plus `.isSelected` when selected.
  - "Pro lifetime, $49.99, one payment. Selected." Hint: "No renewals. Every Pro feature on your iPhone, now and later."
  - "Pro monthly, $3.99 a month." Hint: "Charged today, then each month until you cancel."
  - Loading: "Pro lifetime, getting the price." Never a number.
  - On hold: "Pro monthly, on hold. Dimmed." (disabled trait).
- The buy button carries the price in its label and the selection's line as its hint.
- A selection change announces nothing beyond the trait; the button's label changes.
- Order: headline, anchor, the tiles group, the selection's line, the button, then the rest of the scroll. At default sizes the pinned area is later in the tree, so give `PlanChoice` and the button a higher `accessibilitySortPriority` than the scroll (to verify against the built result focus, ux.md Gilfoyle 9).
- Switch mode's "Your plan…" is static text.
- Results keep the built focus on the title.

### 9.2 Contrast (WCAG 2.x, composited; `mockup/contrast.py`)

| Ratio | Needs | Pair | Where |
|---|---|---|---|
| 17.40 | 4.5 | `camText` on `camBg` | Tile name and price |
| 11.16 | 4.5 | `camText2` on `camBg` | Line 3, the selection's line, Your plan, About Pro monthly |
| 9.39 | 3.0 | `accent` on `camBg` (non-text) | Selected outline, check glyph |
| 11.28 | 3.0 | #FFC766 on `camBg` (non-text) | The same, Increase Contrast |
| 11.16 | 3.0 | `camText2` on `camBg` (non-text) | The empty circle |
| 1.64 | info | `camLine` on `camBg` | The 1 pt unselected outline; the circle and the words carry the state |
| 3.34 | 3.0 | white 36% on `camBg` (non-text) | Unselected outline, Increase Contrast |
| 4.47 | info | `camText` at 45% | A disabled tile (WCAG exempts disabled controls) |
| 3.29 | info | `camText2` at 45% | "on hold" on the disabled tile; the notice above says it in full |
| 9.86 | 4.5 | `camText` on `camControl` | A pressed tile's name and price; secondary buttons; notice titles |
| 6.89 | 4.5 | `camText2` on `camControl` | A pressed tile's line 3; notice messages |
| 9.39 | 4.5 | `accent` on `camBg` | Terms, Privacy, action rows, trailing facts |
| 8.54 | 4.5 | `accentInk` on `accent` | Primary buttons |
| 5.32 | 3.0 | `accent` on `camControl` (non-text) | The payment notices' glyph |
| 6.89 | 3.0 | `camText2` on `camControl` (non-text) | info, wifi.slash, hourglass glyphs |
| 5.32 | 3.0 | `mint` on `camBg` (non-text) | The result disc |
| 4.84 | 3.0 | `accentInk` on `mint` (non-text) | The disc's check |
| 12.74 | 4.5 | `camText2` on black | The Plan footer, the version |

Every pair with a requirement passes.

### 9.3 Touch targets

| Target | Size |
|---|---|
| Tile | 186 x 86 side by side; full width x at least 76; the whole tile |
| Buy, Try again, Done, Stop Pro monthly, Later | Full width x 52 |
| Restore Purchases, Redeem a code, Terms of Use, Privacy Policy | Text width plus padding x 44 |
| Close | 44 x 44 |
| Plan card rows | Full width x 52 |
| Ask Apple for a refund | Full card width x 44 |

### 9.4 Motion

Reduce Motion: the selection changes without animation; the built result fade (opacity) stays.

---

## 10. Assumptions

1. The monthly result's date is the transaction's `expirationDate`, shown in the user's locale as "1 January" (day and month, no year), like the built dates.
2. While loading, a tap on a tile still selects it (ux.md 3.6); the button stays "Get Pro" disabled until both are known.
3. If prices fail for one product, the other is sold alone (01e) with no message.
4. "Update payment" in 03e is secondary because Pro is still on; in 03f it is primary because Pro is off. Both open Apple's billing page (route to verify, ux.md Gilfoyle 4).
5. The Welcome Month card (03a) keeps the built Get Pro primary button; only its price line changes.
6. The status bar is drawn as on the XR at 9:41; the sample Projects list is the one in `design/pro/`.

---

## 11. Open questions

### For Gilfoyle (answered 2026-12-01)

- **G1.** Answered (Gilfoyle): yes, "Pro monthly. Cancel anytime." when only monthly came back; not drawn. (D1)
- **G2.** `accessibilitySortPriority` for the pinned tiles and the built result focus: checked during the build (Gilfoyle). (9.1)
- **G3.** Answered (Gilfoyle): the refund action stays on `ProjectsCard`, because that card appears exactly when the charge happens. (D7)
- **G4.** Answered (Gilfoyle): the on-hold tile stays visible and disabled. (D4)

### For the founder (from ux.md, unchanged)

The design follows ux.md's recommendations on lifetime first and selected, anchor copy A, no extra Welcome Month line, and showing "Ask Apple for a refund". If any of those answers changes, the screens to redraw are 01a to 01c (anchor, order), 01c (the Welcome Month line) and 04b (refund).
