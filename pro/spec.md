Pro UI spec (slice 12a, 2026-11-16): the gear on Projects, the Settings page with its Plan card in every state, one Get Pro sheet with every StoreKit state and the App Store's own price pinned with the buy button at every text size, Get Pro above the way out on the Dual, Cover and take-limit sheets and the short panes, the Export sheet's month line and its Free rows, the outlined PRO tag of the Welcome Month beside the filled one, day 31 as a Projects card that opens the user's month, the 9-minute notice and Tight cuts on Free; drawn in pen.dev at 414 x 896 with the founder's defaults.

**Status: for the founder's approval.** Drawn with the defaults the brief set: the outlined PRO tag in the month; day 31 as a card on Projects with "takes", "minutes on camera", "scripts" and the Day 1 row; no Family Sharing state, no struck-through price, no reminder before the month ends, no price comparison line; "Your code worked" only when Pro arrives while Apple's code sheet, opened from one of Sayfie's Redeem buttons, is open.

# Pro - spec for engineers

Related: [[ux]] (this folder's `ux.md`: flows, rules A and B, edge cases, every state, copy, VoiceOver), the dual camera [[spec]] (`design/dual-camera/spec.md`), the Edit page [[spec]] (`design/edit-page/spec.md`), the camera tools [[spec]] (`design/camera-tools/spec.md`), [[brand]], records 0058, 0060, 0063, 0065, 0067, 0068, 0080, 0083.

`ux.md` stays the source for behaviour (sections 2 to 8), copy (13) and accessibility (14). This file adds the look, every number, the components, and the places where the drawing departs from `ux.md` (section 2).

---

## 1. Files

| What | Where |
|---|---|
| Design file (new; built from an empty document by the scripts; no other `.pen` was opened, copied or written, and the SHA-256 of the 19 other `.pen` files under `design/` was the same before and after) | `design/pro/pro.pen` |
| Exports, 2x (828 x 1792 for a screen; the AX5 "whole page" frames are taller, with a cyan line where the XR screen ends) | `design/pro/exports/*.png` |
| Overviews: every 896-tall screen at 400 wide, one row per group | `exports/overview-1-projects-settings.png`, `overview-2-get-pro.png`, `overview-3-pro-moments.png`, `overview-4-day-31-take-limit.png` |
| Scripts that rebuild the `.pen` and every PNG (`sh design/pro/scripts/make.sh`, about 30 s) | `design/pro/scripts/` (`lib.js` tokens, type scale with its AX3 and AX5 sizes, Settings, Get Pro, Projects, Edit page and camera parts; `pages.js` the Pro moments; `s00.js` the boards; `s01.js` to `s08.js` the screens) |
| Every contrast ratio in section 10 (`python3 -I design/pro/scripts/contrast.py`) | `design/pro/scripts/contrast.py` |
| Stand-in pictures, copied from `design/dual-camera/images`, `design/select-delete/images`, `design/camera-tools/images` and `design/edit-page/images` (pictures only) | `design/pro/images/` |

| # | Export | Shows |
|---|---|---|
| 00 | `00-board.png` | 1 the PRO tag filled, outlined, outlined at Increase Contrast, filled at Increase Contrast, and Pro (none), alone at 4x, on the strip, on the camera's band, in a pane bar, in an Export row; 2 the Plan card in all eight states; 3 Get Pro's pinned area at Large, AX3 and AX5 with its height; 4 the glyphs and their SF Symbols; 5 the Projects one-time cards and the Settings code line |
| 00b | `00b-board-summary-numbers-and-contrast.png` | The summary's tiles at Large and as rows at AX3; the contrast pairs |
| 01 | `01-projects-gear.png` | Projects with the gear at the bar's trailing edge |
| 02a | `02a-settings-welcome-month.png` | Settings, Welcome Month: the card with "12 days left", Get Pro, the price line, Redeem a code, Restore Purchases, the Apple ID footer, the version |
| 02b | `02b-settings-free.png` | Free: 9.2's words, the month's end date |
| 02c | `02c-settings-pro.png` | Pro: "Yours for good", no rows |
| 02d | `02d-settings-month-pending-approval.png` | A purchase waiting for approval: the clock notice inside the card |
| 02e | `02e-settings-unknown-try-again.png` | The Keychain could not be read: "Plan", the sentence, Try again |
| 02f | `02f-settings-free-restoring.png` | Restoring: the row's spinner and "Looking for your purchase…", Redeem dimmed |
| 02g | `02g-settings-restore-nothing-found.png` | The restore result line: "No Pro on this Apple ID" |
| 02h | `02h-settings-restore-found-pro.png` | The card turned Pro with "Pro is back" under it |
| 02i | `02i-settings-month-ax5-whole-page.png` | The Welcome Month at AX5, the whole page (the screen ends at the cyan line) |
| 02j | `02j-settings-later-12b-layout-only.png` | LATER (12b, layout only): Storage, Privacy, Developer under Plan |
| 03a to 03n | `03a-get-pro-loading-price.png` ... `03n-get-pro-ax5-whole-scroll.png` | Get Pro: loading the price, ready in the month (banner), ready on Free, offline, purchases turned off, purchasing, purchased, failed, pending, nothing to restore, restored, AX5 (the screen and the whole scroll), a code worked |
| 04a | `04a-dual-pro-sheet-get-pro.png` | The Dual Pro sheet over the camera with Get Pro above Not now |
| 04b | `04b-captions-short-pane-get-pro.png` | The Captions short pane with its kept line, the teaser, Get Pro, Not now |
| 04c | `04c-cover-style-sheet-get-pro.png` | The Cover style sheet with Get Pro above Keep the free style |
| 05a | `05a-export-welcome-month-month-line.png` | Export in the month: outlined tags on Quality and Captions, the month line |
| 05b | `05b-export-free-month-made-take.png` | Export on Free, a take made in the month: 720p, Captions and the new B-roll row with PRO, Get Pro under Share |
| 06a / 06b | `06a-edit-page-month-outlined-tags.png`, `06b-edit-page-free-filled-tags.png` | The Edit strip in the month (outlined, Captions applied) and on Free (filled, as built) |
| 06c / 06d | `06c-camera-month-dual-outlined.png`, `06d-camera-free-dual-filled.png` | The camera's Dual tile outlined (month) and filled (Free, as built) |
| 06e | `06e-captions-pane-month-first-touch-line.png` | The Captions pane as on Pro, in the month, the first-touch line above the bar, the outlined tag in the pane bar |
| 07a | `07a-projects-day-31-card.png` | Projects on day 31: the card above the Select row |
| 07b | `07b-summary-with-numbers.png` | The summary sheet: tiles, the Day 1 row, What happens now, Keep Pro, Carry on free |
| 07c | `07c-summary-zero-use.png` | The summary when nothing was recorded |
| 07d | `07d-projects-day-31-zero-use.png` | The zero-use card ("See what changes") |
| 07e | `07e-projects-pro-is-on-card.png` | The "Pro is on" card (Pro arrived outside the sheet) |
| 07f | `07f-summary-ax5-whole-scroll.png` | The summary at AX5: tiles as rows, the buttons end the scroll |
| 08a | `08a-camera-free-9-minute-notice-get-pro.png` | The camera's 9-minute notice with Get Pro |
| 08b | `08b-take-limit-sheet.png` | The take-limit sheet over the Edit page (the first stop at 9:00) |
| 08c / 08d | `08c-split-take-settings-free-tight-cuts.png`, `08d-split-take-settings-month-tight-cuts.png` | Tight cuts on Free (PRO, Get Pro, "Part of Pro.") and in the month (outlined tag, the switch) |

**How the mockups stand in for the device.** Inter draws the system font (status bar, camera notices, the camera settings Form), lucide icons draw the SF Symbols (the names in this file are the ones to use; all 27 were checked with `NSImage(systemSymbolName:)` on this Mac), the pictures are stand-ins. Everything else is Plus Jakarta Sans or Bricolage Grotesque at the app's styles. Apple's own sheets (payment, Face ID, the code sheet, the Apple ID prompt) are not drawn.

---

## 2. Where I depart from `ux.md`, and why

1. **The outlined tag has an opaque `camBg` face** (`ux.md` 7.1: "1 pt saffron outline, saffron letters", no face). The strip and the camera lay the tag over the icon's top-trailing corner, as built; with no face the icon's strokes run through "PRO" (seen in the first render). With a `camBg` face it masks the corner exactly as the filled tag does, and its letters always sit on `camBg` (9.39 : 1) whatever is under them.
2. **In the month an applied Pro tool shows its saffron icon and the outlined tag, no applied dot.** The dot and the tag occupy the same corner. Production already has the rule "on Free the PRO tag stands in the Pro tools' dot's place" (`EditTool.applied`, round 4, concept a); the month uses it too. VoiceOver still says "Applied". See open question G1.
3. **The price comparison line is left out** (the founder's default): Get Pro's headline stands alone.
4. **Get Pro's notices sit at the top of the pinned area**, above the price line (`ux.md` 10.11 drew them at the end of the scroll, above the hairline). The failure, the Screen Time reason and "No Pro on this Apple ID" then stay on screen with the button they explain, whatever the scroll.
5. **At AX3 and up, the price stays pinned inside the buy button's label** ("Get Pro for $19.00") and the price line moves to the top of the scroll, under the headline (`ux.md` 14.4). This meets the brief's "the price and the button pinned together" while the pinned area stays under a third of the screen (AX5: 212 pt, 24%; with the price line pinned too it would be about 405 pt, 45%). Open question G2.
6. **The result states (purchased, restored, a code, pending) are centred** at 42% of the room between the bar and the pinned area, not at the top (`ux.md` 10.10): a large sheet with one message at its top reads as unfinished.
7. **NoticeBand gains a title line**: footnoteStrong `camText` over the message in footnote `camText2`. Built `NoticeBand` has message (footnote `camText`) then detail (footnoteStrong), which reads bottom-heavy for "The purchase didn't go through." / "Try again in a moment…". The one-line notices (the month banner, the pending line) use NoticeBand as built.
8. **The Plan card's title is `headline` (Bricolage SemiBold 20)**, not `barCompact` (16): the card is the page's content and its title is the one fact the page exists for. The trailing count is `rowBold` `accent`.
9. **The short pane's spacing tightens by 6 pt** so Get Pro and Not now fit above the bar on the XR with the kept line: the teaser 12 under the kept line (built: 14), Get Pro 12 under the teaser, Not now 4 under Get Pro, 8 at the bottom (built: 12). The body ends at 811, the bar's hairline is at 814. The body still scrolls (record "pane bodies scroll").
10. **The camera's 9-minute notice leads with its words and ends with Get Pro**, where camera notices are centred today: with an action at the trailing edge, centred words would collide with it. The whole notice is one button.
11. **The summary's "What happens now" is separate sentences, 8 apart**, not one paragraph, so the conditional ones read as items. The zero-use summary keeps the dates line.
12. **The "Pro is on" card has no code variant** (`ux.md` 8.4 had "Your code worked…"): with the founder's default, "Your code worked" is said only while Apple's code sheet opened from Sayfie is open (Get Pro's result and the Settings line). Open question F1 is about its body's word "purchase".
13. **The gear hides in Select mode**, as New script does (`ux.md` is silent): leaving Projects mid-selection is not a path we want.

---

## 3. Tokens and type

No new colour token. Every colour is an existing colour set (`Theme.Token`).

| Token | Value | Used for |
|---|---|---|
| `black` (the page) | #000000 | Projects and Settings pages |
| `camBg` | #1A1A1A | Sheets, the Plan group, Projects cards, the outlined tag's face, the pinned area |
| `camControl` | white 18% | Notices, the summary tiles and Day 1 row, secondary buttons, Export rows, the pending disc |
| `camLine` | white 16% | Hairlines: Plan group separators, the pinned area's top, the pane bar |
| `camText` | white | Titles, headlines, What Pro adds lines, notice titles |
| `camText2` | white 79% | Bodies, captions, footers, notice messages, the version, Close |
| `accent` | #F0B449 (Increase Contrast #FFC766) | Primary faces, text buttons, the gear, Back, counts, list glyphs, the outlined tag |
| `accentDark` | #D0913A | Primary pressed |
| `accentInk` | #2E2008 | Primary labels, the filled tag's letters, the check on the mint disc |
| `mint` | #43A213 | The success disc; the "Pro is back" and "Pro is on" glyphs |

Radii: `Theme.radius` 8 (cards, groups, buttons, notices, sheets' top corners), `Theme.radiusMark` 4 (the tag, cover stills, the in-pane notice), `Theme.radiusPicture` 6 (the Day 1 still).

| Style (Theme.TextStyle) | Face | Large | AX3 | AX5 | Where |
|---|---|---|---|---|---|
| `largeTitle` | Bricolage Bold | 34 | (bar) | 56 as drawn | "Settings", "Projects" |
| `title` | Bricolage Bold | 28 | 48 | 58 | The summary's title |
| `title2` | Bricolage Bold | 22 | 44 | 56 | Get Pro's headline, result titles |
| `headline` | Bricolage SemiBold | 20 | 43 | 55 | The Plan card's title |
| `bar` | Bricolage SemiBold | 18 | 42.5 | 56 | The short pane's headline |
| `barCompact` | Bricolage SemiBold | 16 | 38 | 51 | Sheet titles, the Projects card titles |
| `button` | Jakarta Bold | 17 | 40 | 53 | Get Pro's buy button (52 tall) |
| `subheadline` | Jakarta SemiBold | 15 | 36 | 49 | Text buttons, action rows |
| `subheadlineMedium` | Jakarta Medium | 15 | 36 | 49 | The price line's words, Cancel |
| `subheadlineBold` | Jakarta Bold | 15 | 36 | 49 | Button labels, "What Pro adds", the price itself |
| `row` / `rowBold` | Jakarta Medium / Bold | 14 | 33 | 44.5 | Bodies, list lines, the count |
| `footnote` / `footnoteStrong` | Jakarta Medium / SemiBold | 13 | 33 | 44 | Notice message / title, the section header, tile labels |
| `captionMedium` | Jakarta Medium | 12 | 32 | 43 | Price line under a button, footers, the month line, the version |
| `mark` | Jakarta ExtraBold | 9 | 23.5 | 32.5 | "PRO" |

Each size is the style's Large size times Apple's ratio for its text style at that size (`UIFontMetrics`), as `Theme.uiFont` already does.

---

## 4. Components

### 4.1 Changed

| Component | Change |
|---|---|
| `ProTag` | Gains a style: `.filled` (as built: `accent` face, `accentInk` letters) and `.outlined` (`camBg` face, 1 pt `accent` stroke inside, `accent` letters). Same box: min height 14, 4 at the sides, `radiusMark`, `mark` style. Increase Contrast: the colour set's high-contrast accent for face or stroke and letters; the outline 1.5 pt. Takes the plan: Free filled, Welcome Month outlined, Pro none |
| `NoticeBand` | Gains an optional `title` (footnoteStrong `camText`) above `message`, which then draws in footnote `camText2`. Without a title it is as built. The glyph slot keeps the first line's height so the glyph sits on the title's line |
| `SheetBar` | Gains a close glyph: `xmark` 20 `camText2` in a 44 x 44 target at x 4, VoiceOver "Close", instead of the Cancel words. Used by Get Pro and the summary |
| `EditButtonStyle.Size` | Gains `.tall`: 52 high, `button` style (FloatingPrimary's height and type), full width; Get Pro's buy button only |
| `DualProSheet`, `CoverProSheet`, `ShortPaneBody` | Get Pro (primary, large) above their exit (section 7) |
| `ExportSheet.Row` | Gains `.bRoll` (and `.music` when it ships) on Free when the take holds them; `isPro` true, no switch. Quality gains a tag in the month only |
| `RecordingSettingsSheet` | The Split take section on Free: the PRO tag after "Tight cuts", Get Pro in the switch's place, " Part of Pro." added to the footer |
| `ToolStrip` / camera `ToolTile` | Pass the tag style from the plan |

### 4.2 New

| Component | What it is |
|---|---|
| `SettingsView` | The pushed black page: large title "Settings", the Plan section, the version foot (section 5) |
| `PlanCard` | The Plan group's card, one per state (section 5.2) |
| `GetProSheet` | The large sheet and its states (section 6) |
| `PriceLine` | `displayPrice` in subheadlineBold `camText` + " · One payment. Not a subscription." in subheadlineMedium `camText2`, centred; while loading a small spinner and "Getting the price from the App Store…" |
| `ProResultBody` | The replaced body: a 56 disc (mint with an `accentInk` checkmark, or `camControl` with an `accent` clock), 16, the title in `title2`, 8, the words in `row` `camText2`, centred, 8 in from the sheet's margins |
| `ProExits` | Get Pro (primary, large) then the free way (secondary, large), 8 apart, full width; one view for Dual, Cover and the take-limit sheet |
| `TakeLimitSheet` | DualProSheet's shape with the take-limit words |
| `ProjectsTopCard` | The one-time card in the Projects list's flow (section 8.1) |
| `MonthSummarySheet` | The day-31 summary (section 8.2) |
| `LimitNotice` | The camera's 9-minute notice with Get Pro (section 9.1) |

---

## 5. Settings

### 5.1 The page (02a, measured on the XR)

- **Projects bar (01):** the gear at the trailing edge: `gearshape`, `accent`, a 44 x 44 bar item at x 352 to 396, y 44 to 88. Nothing else changes on Projects. VoiceOver "Settings, button". Hidden in Select mode. Never a badge.
- **Settings:** pushed; black; the system bar with Back "Projects" (`chevron.backward` + "Projects", `accent`, bodyStrong 17). Large title "Settings" at x 20, y 93 (`largeTitle`), 18 under it.
- **Column:** x 20, 374 wide.
- **Section header "Plan":** footnoteStrong `camText2`, 16 in (x 36), 8 above the group. VoiceOver heading.
- **The Plan group** (`camBg`, radius 8, clipped), y 177 in the month: the card (padding 16 all round), then a full-width `camLine` hairline, Redeem a code (52), a hairline inset 16, Restore Purchases (52).
- **Action rows:** subheadline `accent`, 16 in, 52 tall, no chevron (they do not push). Restoring: a small spinner and "Looking for your purchase…" in `camText2`, the row disabled, Redeem at 45%.
- **A result line** (restore, a code): NoticeBand with a title, x 20, 374 wide, 12 under the group, above the footer.
- **Section footer:** captionMedium `camText2`, 16 in, 8 under the group (or under the result line).
- **Foot:** "Sayfie 1.0 (42)", captionMedium `camText2`, centred, 32 under the footer, selectable.

### 5.2 The Plan card, by state (00 board section 2; 02a to 02h)

Inside the card, top to bottom: the title row (title `headline` `camText`; trailing `rowBold` `accent`, 12 apart, centred on each other); 6; the body sentences (`row` `camText2`, 8 apart); the small line when there is one (captionMedium `camText2`, 8 above); then the card's action: Get Pro (primary, large, 44) 14 under, and 6 under it the price line "One payment of $19.00. Not a subscription." (captionMedium `camText2`, centred). The words are `ux.md` 4.2's.

| State | Title / trailing | Under the body | Action | Rows | Export |
|---|---|---|---|---|---|
| Welcome Month | Welcome Month / 12 days left | - | Get Pro, price line | Redeem, Restore | 02a |
| Day 30 | Welcome Month / Last day | - | Get Pro, price line | Redeem, Restore | board |
| Free | Free | "Your Welcome Month ended on 15 December." (small) | Get Pro, price line | Redeem, Restore | 02b |
| Free after a refund | Free | The refund sentence (small) | Get Pro, price line | Redeem, Restore | board |
| Pro | Sayfie Pro / Yours for good | - | none | none | 02c |
| Pending (over the plan) | as the plan | NoticeBand `clock` "Waiting for approval. Pro turns on by itself when your purchase comes through.", 12 under the body | Get Pro stays | as the plan | 02d |
| Checking (after 0.3 s only) | - | a spinner and "Checking your plan…" (`row` `camText2`) centred in 110 | - | - | board |
| Unknown | Plan | - | Try again (secondary, large) | Redeem, Restore | 02e |

The price line reads "One payment. Not a subscription." while `displayPrice` is unknown; Get Pro never waits for it.

### 5.3 12b (02j, LATER, layout only)

Under the Plan section, 28 apart, each with its header: Storage (one row: "Storage", value "2.4 GB", chevron), Privacy (Privacy; Speech recognition "On"), Developer in debug builds (Speech diagnostics). Rows: `row` `camText`, value `row` `camText2`, `chevron.right` 16 `camText2`, 52 tall, 16 in, 12 at the trailing edge, hairlines inset 16. The Plan section does not change.

---

## 6. The Get Pro sheet

### 6.1 Shape (03c, Free, measured)

- **Large sheet** (`.large`), top at y 54 on the XR, `camBg`, radius 8, no grabber, dark scheme, accent tint. Opened over whatever opened it (it stacks over a Pro sheet).
- **Bar** 54 to 98: Close (xmark) at the leading edge, "Sayfie Pro" centred in `barCompact`.
- **Scrolling body**, 16 at the sides (382 wide):
  - Welcome Month only: the banner, NoticeBand as built (`calendar`, one footnote line "Welcome Month: 12 days left. Buy Pro now and it stays after 15 December."), 8 under the bar (y 106 to 160). Day 30: "Welcome Month: last day. Buy Pro now and it stays after today."
  - The headline "Pay once. Pro is yours for good." `title2` `camText`: 16 under the bar on Free (y 114), 20 under the banner in the month (y 180).
  - 26, "What Pro adds" subheadlineBold `camText` (VoiceOver heading).
  - 12, the list: seven lines 12 apart; each a 24-wide glyph slot (the glyph 18, `accent`, centred on the first line) + 10 + `row` `camText`. Free: y 198 to 414.
  - 20, "Free stays free: no watermark, no limit on scripts or takes." captionMedium `camText2`.
  - 12, the Apple ID line, captionMedium `camText2` ("Your Welcome Month is kept on this iPhone." in the month only).
  - 8, Restore Purchases · Redeem a code: two text buttons (subheadline `accent`, 44 tall), 10 either side of a middle dot (`camText2`, hidden from VoiceOver), centred. Free: y 486 to 530; month: y 568 to 612.
  - 24 at the end of the scroll.
- **Pinned area** over the body's end: `camBg`, a 1 pt `camLine` hairline at its top, 12 above its content, 16 at the sides, 10 between its parts, 42 under (8 + the 34 home area). Ready: the price line (y 772 to 792) and Get Pro for $19.00 (`.tall`, y 802 to 854). Its top is at 760.

| List line | Lucide stand-in | SF Symbol |
|---|---|---|
| Save and share in 1080p, including every take you've already recorded | arrow-down-to-line | `arrow.down.to.line` |
| Takes as long as you need | infinity | `infinity` |
| Captions in your videos | captions | `captions.bubble` |
| Two cameras at once (only where two cameras run) | picture-in-picture-2 | `rectangle.inset.bottomtrailing.filled` |
| B-roll from your photos and videos | images | `photo.on.rectangle.angled` |
| Tight cuts in Split take | fold-horizontal | `arrow.right.and.line.vertical.and.arrow.left` |
| Four more cover styles | type | `textformat` |

### 6.2 Every state

The body stays as ready unless it says "replaced". Notices are NoticeBands with a title, at the top of the pinned area.

| State | Export | Pinned area, top to bottom | Body | Close, Restore, Redeem |
|---|---|---|---|---|
| Loading the price | 03a | spinner + "Getting the price from the App Store…" (subheadlineMedium `camText2`), **Get Pro** disabled 45% | as ready | enabled |
| Ready, month | 03b | price line, **Get Pro for $19.00** | banner + body | enabled |
| Ready, Free | 03c | the same | body | enabled |
| Offline (no product in 10 s, a network error, no product) | 03d | notice `wifi.slash` "Can't reach the App Store right now." / "Check your connection, then try again.", **Try again** (reloads) | as ready | enabled |
| Purchases turned off | 03e | notice `hourglass` "Purchases are turned off on this iPhone" / "They're turned off in Screen Time…", price line, Get Pro for $19.00 disabled 45% | as ready | enabled |
| Purchasing | 03f | price line, spinner + "Waiting for the App Store…" in the button, disabled 45% | as ready | **all at 45%**, no swipe to close |
| Purchased | 03g | **Done** (`.tall`) | replaced: mint disc, "Pro is yours", "Thank you. Every Pro tool is open now, and on any iPhone signed in to this Apple ID." | Close only |
| Failed | 03h | notice `exclamationmark.circle` "The purchase didn't go through." / "Try again in a moment. If the App Store says you paid, tap Restore Purchases.", price line, **Try again** | as ready | enabled |
| Not verified | (words only) | notice `exclamationmark.circle` "Your purchase couldn't be checked" / "Tap Restore Purchases to check it again with the App Store.", price line, Get Pro for $19.00 | as ready | enabled |
| Pending | 03i | **OK** | replaced: `camControl` disc with the `accent` clock, "Waiting for approval", the words | Close only |
| Restoring | (words only) | price line, Get Pro for $19.00 disabled 45% | Restore shows a spinner + "Looking for your purchase…" (`camText2`), Redeem 45% | Close 45% |
| Nothing to restore | 03j | notice `info.circle` "No Pro on this Apple ID" / "If you bought it with another Apple ID…", price line, Get Pro for $19.00 | as ready | enabled |
| Restore failed | (words only) | notice `wifi.slash` "Couldn't reach the App Store" / "Check your connection, then try again.", price line, Get Pro for $19.00 | as ready | enabled |
| Restored | 03k | **Done** | replaced: mint disc, "Pro is back", "Found on this Apple ID. You weren't charged again." | Close only |
| A code worked (Pro arrives while the code sheet opened from Redeem a code is open) | 03m | **Done** | replaced: mint disc, "Pro is yours", "Your code worked. Every Pro tool is open now." | Close only |
| Already Pro (a stale button) | (words only) | **Done** | replaced: mint disc, "Pro is yours", "Bought with this Apple ID. Every Pro tool is open." | Close only |

- **The replaced body** is centred at 42% of the room between the bar (98) and the pinned area: on the XR the disc's top is at 318, the title at 390. The pinned area is then the button alone (top at 790).
- **Changes** cross-fade 0.25 s (cut under Reduce Motion); the check draws in 0.3 s with a success haptic; a replaced state moves VoiceOver focus to its title; a notice is announced.
- **Pinned heights** on the XR, the home area included: ready 136 (15%); with a two-line notice 219; offline 172; a replaced state 106.

### 6.3 Dynamic Type (03l, 03n; board section 3)

- **Up to AX2**: as drawn; the button label wraps before it truncates.
- **AX3 and up**: the price line moves into the scroll, 10 under the headline; the pinned area keeps only the buy button, whose label carries the price ("Get Pro for $19.00", two lines at AX5). Pinned height at AX3 180 (20%), at AX5 212 (24%). Offline: "Try again" alone; a notice moves to the top of the scroll and the scroll returns to the top when it appears.
- Restore Purchases and Redeem a code stack, each a full-width text button with 8 above and below.
- The bar's title grows (`barCompact` 51 at AX5) and fits between Close and the trailing edge; Close stays a 20 pt glyph with the Large Content Viewer.
- The list's glyph grows with the line (0.9 of `row`), the slot keeps it on the first line.

---

## 7. Get Pro on the Pro moments

The exits always read: **Get Pro** (primary, large, 44) first, the free way under it, both full width, 8 apart. After a purchase from a moment, Done closes Get Pro and the moment's sheet and carries on the tap (`ux.md` 6).

| Moment | Export | Layout (XR) |
|---|---|---|
| Dual Pro sheet (camera, Free) | 04a | Fitted (`DualProSheet` as built): top 646; bar 646 to 690 "Two cameras at once"; the sentence (`row` `camText2`) 4 under; Get Pro 20 under the sentence (750 to 794); Not now (secondary) 802 to 846; 16 + home area. The camera behind is dimmed (black 40%) |
| Captions short pane (Edit page, Free) | 04b | `ShortPaneBody`: padding 14 / 16 / 8; headline (`bar`) 510; the sentence 6 under; the kept line 6 under (only when kept); the teaser 12 under; **Get Pro** 12 under the teaser (711 to 755); Not now (rowBold `accent`, 44) 4 under (759 to 803); 8 under it the body ends at 811; the bar's hairline 814. The same for B-Roll, Layout and Music |
| Cover style sheet (Edit page, Free) | 04c | Fitted (`CoverProSheet` as built): top 483; bar "Four more styles with Pro"; the sentence 4 under; the four stills 80 x 142, 12 apart, centred, 16 under the sentence, labels footnoteStrong 6 under; Get Pro 20 under the labels (750 to 794); Keep the free style (secondary) 802 to 846 |
| Take-limit sheet (Edit page, the first stop at 9:00, once per install) | 08b | DualProSheet's shape: top 646; "Takes as long as you need"; "Free takes stop at 9 minutes, and everything you said is kept. With Pro, a take runs until you stop it."; Get Pro; Not now |
| Export sheet, Free | 05b | Get Pro, text button (subheadline `accent`, 44), 4 under Share, only when a row differs from Pro |
| The camera's 9-minute notice | 08a | Section 9.1 |
| Tight cuts, Free | 08c | Section 9.2 |
| Settings, the day-31 summary | 02a, 07b | Sections 5 and 8 |

**AX5:** the fitted sheets grow with their words and become scrollable at the large detent; the exits stay full width, stacked, labels wrapping. The short pane scrolls (its body already does).

---

## 8. Day 31

### 8.1 The Projects cards (07a, 07d, 07e; board section 5)

- **Where:** in the list's flow, 6 under the large title and 4 above the Select row (y 146 to 300 on the XR with the numbers). Scrolls with the cards. Hidden in Select mode. One slot (12b's storage card waits behind it).
- **Card:** `camBg`, radius 8, padding 14 top, 16 leading, 16 bottom, 6 trailing. Title row: the title (`barCompact` `camText`, 2 down) and Close (`xmark` 16 `camText2`, 44 x 44 touch) at the trailing edge; an optional glyph (18) before the title. Body `row` `camText2`, 4 under the title. Button secondary (large, 44), 12 under the body. The words stay 10 clear of the trailing edge.
- **Day 31 with numbers:** "Your Welcome Month is over" / "In your Welcome Month you recorded 9 takes and spent 42 minutes on camera." / **See your month**.
- **Nothing recorded:** "Your Welcome Month is over" / "Sayfie stays free, with everything you need to record your first video." / **See what changes**.
- **Pro arrived outside the sheet** (Ask to Buy approved, a code through Apple's link, a purchase caught at launch): `checkmark.circle` in `mint`, "Pro is on" / "Your purchase came through. Every Pro tool is open.", no button.
- **Motion:** arrives fading and sliding 8 pt; dismissed collapsing 0.2 s (fades under Reduce Motion).

### 8.2 The summary sheet (07b, 07c, 07f; board 00b)

- **Large sheet**, top 54, `camBg`, radius 8, no grabber. Bar with Close only.
- **Body**, 16 at the sides: the title "Your Welcome Month" (`title`, y 98); 4; the dates "16 November to 15 December" (`row` `camText2`); 20; the tiles (y 174 to 275): three `camControl` tiles, radius 8, 8 apart, equal widths and one height (the tallest), padding 14 / 6; the number Bricolage Bold 34 `camText`, 2, the label footnote `camText2` centred; 10; the Day 1 row (285 to 349): `camControl`, radius 8, padding 8 / 4 / 8 / 8, the still 48 (radius 6), 12, the words (`row` `camText`), Open (subheadline `accent`, 44 tall, 12 at its sides); 24; "What happens now" (subheadlineBold); 8; the sentences (`row` `camText`), 8 apart, only those the user's takes call for (`ux.md` 8.3); 24.
- **Pinned** (top 722): Keep Pro (primary, 734 to 778), 8, Carry on free (secondary, same size, 786 to 830), 8, the price line (captionMedium `camText2`, centred).
- **Nothing recorded (07c):** title "Your Welcome Month is over", the dates, no tiles, no Day 1 row, sentences 1 and 5 only.
- **Accessibility sizes (07f):** the tiles become three rows (`camControl`, radius 8, 8 apart, padding 12 / 14: the number at 0.8 of `largeTitle`, 12, the label footnote); the Day 1 row stacks (still, words, Open); the buttons leave the pinned area and end the scroll, with the home area under them.

---

## 9. The take limit and Tight cuts

### 9.1 The camera's 9-minute notice (08a)

- In the notice slot over the picture (above the knob), as built: `thinMaterial` (drawn #2B2B2B at 70% with a 20 blur), radius 12, x 24, 366 wide, its bottom at 550 on the XR.
- Inside: padding 10 / 12; the words (system footnote 13, white, leading, wrapping) then 12, then **Get Pro** (system footnote SemiBold, `accent`) at the trailing edge, centred on the block.
- The whole notice is one button (54 tall here, over 44): VoiceOver "Free takes are 9 minutes long. This script reads in about 11 minutes. Get Pro, button", hint "Opens Sayfie Pro." A tap opens Get Pro over the camera; after a purchase the notice goes and the cap lifts before the next Record.
- Worst case on a white wall under Darkness 60%: `accent` 5.89 : 1, white 10.91 : 1.

### 9.2 Tight cuts in the Split take camera settings (08c, 08d)

- The system Form as built. **Free:** the row reads "Tight cuts" + 6 + the filled tag; the switch's place holds **Get Pro** (a button in the tint, body 17, trailing); the footer "Cuts the quiet between your sentences short when the video is joined. Part of Pro." A tap on Get Pro opens Get Pro over the settings; after a purchase the switch appears, on.
- **Welcome Month:** the outlined tag after "Tight cuts" and the switch; the footer as built.
- **Pro:** as built (no tag).
- VoiceOver on Free: "Tight cuts, Pro", then "Get Pro, button".

### 9.3 The Export sheet (05a, 05b)

Fitted (`ExportSheetView` as built): bar with Cancel and "Export"; the rows group 8 under the bar (`camControl`, radius 8, no separators); Save to Photos 16 under; Share 8 under.

- **Rows:** padding 8 / 14 (12 at the trailing edge with a switch), min 52; the title row (`row` `camText`, the tag 6 after it, the value `row` `camText2` at the trailing edge); the detail (captionMedium `camText2`); a pro line under it. The switch (`PaneToggleStyle`, 40 x 24) 16 from the words; disabled at 45% on Free.
- **Welcome Month (05a):** Quality with the **outlined** tag, "1080p", "Saves and shares in 1080p."; Captions with the outlined tag, the switch live. **The month line** under the group: 12 under it, 14 in (lined up with the rows' words), captionMedium `camText2`: "Welcome Month until 15 December. After that, this take saves in 720p, without its captions." (variants and day 30 in `ux.md` 7.4; no line when nothing would change). Then Save, Share, Share captions file as built. No Get Pro in the month. Sheet top 446 on the XR.
- **Free, a take made in the month (05b):** Quality (no tag) "720p", "Saves a 720p copy. The take stays in full quality in Sayfie.", "Pro saves in 1080p."; Captions with the filled tag, the switch off and disabled, "Kept on this take. Pro puts them in the video."; **B-roll** (new) with the filled tag, no switch, "Kept on this take. Pro puts it in the video."; Save; Share; **Get Pro** (text) 4 under Share. Sheet top 460.

### 9.4 The tag in place and the first-touch line (06a to 06e)

- **The strip (06a):** the tag at the tile's top-trailing corner, 2 in (as built); Captions, B-Roll, Music and Layout wear it, outlined in the month. An applied tool in the month: the saffron icon, the outlined tag, no dot.
- **The camera (06c):** the Dual tile's tag, outlined in the month, at the icon's top-trailing corner as built.
- **The pane bar (06e):** the name and the tag 6 after it; in the month the full pane with ✓.
- **Everywhere else the filled tag stands today:** the Cover pane's style tiles, the Day 1 style tiles, the Export rows (plus Quality in the month), Tight cuts. Never on a free tool.
- **The first-touch line (06e):** once per install, at the first use of a tagged tool in the month, in that place's notice: on the Edit page with a pane open, NoticeRow `inPane` as built (camBg behind, 8 above and below, `camControl` radius 4, 14 in, captionMedium `camText2`) standing just above the bar, 5 s, announced: "PRO tools are open in your Welcome Month, until 15 December." With no pane open it takes the summary's place (NoticeRow as built); on the camera, the notice slot before Record.

---

## 10. Accessibility

### 10.1 VoiceOver labels and order

- **Projects bar:** "Projects, heading"; "Settings, button".
- **Settings:** "Settings, heading"; "Plan, heading"; the card's words as **one element** ("Welcome Month, 12 days left. Every Pro tool is open until 15 December. No card, nothing to cancel. After that, Sayfie stays free."); "Get Pro, button", hint "Opens Sayfie Pro. One payment of $19.00." (the price line is hidden, folded into the hint); "Redeem a code, button", hint "Opens the App Store's code sheet."; "Restore Purchases, button"; the result line (announced when it appears); the footer; the version. Pending: the waiting line is read inside the card's element. Unknown: "Try again, button", hint "Checks your Welcome Month again."
- **Get Pro:** focus starts on "Sayfie Pro, heading"; then "Close, button"; the banner; the headline; "What Pro adds, heading"; the seven lines, one element each; the free line; the Apple ID line; "Restore Purchases, button"; "Redeem a code, button"; the notice (when there is one); the price line ("$19.00, one payment, not a subscription"); "Get Pro for $19.00, button". Disabled: "dimmed" with the reason beside it (loading, Screen Time, purchasing). Announcements: `ux.md` 5.2's last column. A replaced state moves focus to its title. Swipe to close is off while purchasing, and so is the escape gesture.
- **Pro sheets:** the title (heading), the sentence, "Get Pro, button", "Not now, button" (or "Keep the free style, button"); the cover stills one element each, "<style> style, image", as built.
- **Short panes:** as built (one container; the name reads first, the exits last), with "Get Pro, button" before "Not now, button".
- **The tag:** Free "Captions, Pro"; Welcome Month "Captions, Pro, open in your Welcome Month"; Pro "Captions" (`ux.md` 14.2). The same for Dual, the style tiles, the Export rows and Tight cuts.
- **Projects cards:** one container: the title (heading), the body, "See your month, button", "Close, button".
- **Summary:** "Your Welcome Month, heading"; the dates; the tiles as **one element** ("9 takes, 42 minutes on camera, 3 scripts"); "Your Day 1 video is kept, in My First Video"; "Open, button", hint "Opens the script's takes."; "What happens now, heading"; each sentence; "Keep Pro, button"; "Carry on free, button"; the price line. The escape gesture closes it like Close.

### 10.2 Dynamic Type at AX5

| Screen | At AX5 |
|---|---|
| Settings (02i) | The card's title wraps; the trailing count moves under it (4 apart); Get Pro grows to fit its words (padding 14 / 16); the price line wraps centred; action rows grow (padding 14 / 16) and never truncate; the page scrolls; nothing is cut |
| Get Pro (03l, 03n) | Section 6.3 |
| Summary (07f) | Section 8.2 |
| Projects cards | Grow with their words; Close stays at the title's trailing edge, the body and the button full width |
| Export | The rows grow; the tag grows with `mark`; the switch stays 40 x 24 at the trailing edge, centred on the row |
| The strip and the camera's tiles | Keep their size, as built (capped at xxxLarge, the Large Content Viewer shows the words) |
| Fitted sheets | Grow with their words; become scrollable when taller than the large detent |

### 10.3 Contrast (WCAG 2.x, composited; `scripts/contrast.py`)

| Pair | Ratio | Needs |
|---|---|---|
| `camText` on `camBg` | 17.40 | 4.5 |
| `camText2` on `camBg` | 11.16 | 4.5 |
| `camText2` on black (Settings footer, version) | 12.74 | 4.5 |
| `camText` on `camControl` over `camBg` (notice titles, tiles) | 9.86 | 4.5 |
| `camText2` on `camControl` over `camBg` (notice messages) | 6.89 | 4.5 |
| `camText2` on `camControl` over black (Settings result line) | 9.09 | 4.5 |
| `accent` on `camBg` (text buttons, Open, the outlined tag's letters) | 9.39 | 4.5 |
| `accent` on black (the gear, Back) | 11.33 | 3 (glyph) / 4.5 |
| `accentInk` on `accent` (primary buttons, filled tag) | 8.54 | 4.5 |
| The outlined tag's outline vs a `camControl` tile over `camBg` | 5.32 | 3 |
| Increase Contrast accent on `camBg` | 11.28 | 4.5 |
| `mint` disc vs `camBg` | 5.32 | 3 |
| `accentInk` check on `mint` | 4.84 | 3 |
| `accent` Get Pro on the camera notice, white wall worst case | 5.89 | 4.5 |
| White words on the camera notice, the same worst case | 10.91 | 4.5 |
| `accent` Get Pro on the system Form row (#2C2C2E) | 7.52 | 4.5 |

No state is told by colour alone: purchased has a check and words, failure a glyph and words, the month's tag a camBg face and an outline against a fill. `camText3` carries no text here.

### 10.4 Touch targets

The gear, every Close, every switch: 44 x 44. Buttons 44 tall; the buy button 52. Action rows 52. Restore and Redeem on Get Pro 44 each. The camera notice: its whole box. The Projects card's Close: 44 x 44 (the glyph 16).

---

## 11. Open questions

### For the founder

- **F1. The "Pro is on" card's words.** With your default, a code redeemed through Apple's link shows the same card as an approved Ask to Buy: "Pro is on / Your purchase came through." For a free code "purchase" is slightly off. Recommend keeping it (we cannot tell a code apart there, and "came through" is true for both); the alternative is "Pro is on / Every Pro tool is open." for every case.

### For Gilfoyle

- **G1. Applied in the month.** The outlined tag takes the applied dot's place (Free's existing rule), so in the month "applied" is the saffron icon alone on screen (VoiceOver says it). Acceptable to you, or should the dot move to the tile's leading edge in the month?
- **G2. The price at accessibility sizes.** I read the brief's "the price and the button pinned together" as the price pinned inside the buy button's label, with the price line moving to the top of the scroll at AX3 and up (24% of the screen at AX5). Pinning the full price line too costs about 45% of the screen at AX5. Confirm.
- **G3. `EditButtonStyle.tall`** (52, `button` 17) for the buy button only, or reuse `FloatingPrimary`'s style at full width?
- **G4. The short pane's spacing** (section 2, item 9) changes built paddings by 6 pt for every Pro pane so Get Pro fits above the bar on the XR with the kept line. On the iPhone SE the body scrolls anyway; fine to change for all four panes?
- **G5. `NoticeBand`'s title.** A new optional title line, or a separate `StoreNotice` view, so the Script page's and Listen's NoticeBands stay untouched?
- **G6. The gear in Select mode**: hidden (drawn so) or disabled?

Related: [[ux]], [[brand]], [[SAYFIE]], [[decisions]], and the dual camera, Edit page and camera tools specs.
