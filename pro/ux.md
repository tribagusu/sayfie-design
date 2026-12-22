Pro UX (slice 12a, 2026-11-16): a gear on Projects opens Settings with the Plan section first (Welcome Month, Free, Pro); one Get Pro sheet, the same from Settings and from every Pro sheet, short pane and PRO label, owns every purchase, restore and code state with the App Store's own price; in the Welcome Month the PRO tags stay, outlined, and the Export sheet says what a take will lose before it is saved; day 31 is a card on Projects that opens the user's own month; one rule for what was made while Pro; with flows, wireframes for the XR, edge cases by severity, states, copy, accessibility and open questions.

# Pro - UX

Written by the ux-designer on 2026-11-16 for slice 12a. Related: [[context]], [[product]], [[brand]], [[decisions]]; the dark sheets and panes of `design/edit-page/`, `design/camera-tools/` and [[ux]] in `design/dual-camera/`; [[SAYFIE]] SET-3, PRV-1, PRV-3, PRV-4, 9.2 to 9.6, 9.9, SS-16, REC-10, STO-5.

**Sources read** (nothing in `repo/` changed, no `.pen` opened): `SAYFIE.md` on `main` (8.1, 8.13, 9, 10) and the `docs-dual-camera` diff for 9.2 and 9.4 (a dual take keeps its layout on Free); `eng/decisions.md` 2026-11-16 (the split, StoreKit 2 directly, the month in the Keychain, "unknown, try again"); `docs/reviews/prototype-holes.md` N1 to N5, W8, D2; production `sayfie-app` at `bcd3ab8` (`dual-camera-round-1`): `DualProSheet`, `DualCopy`, `CoverProSheet`, `TakeCover` copy, `ShortPaneBody`, `ShortPaneCopy`, `ProTag`, `ExportSheet`, `ExportSheetView`, `ExportWords`, `TakeLimit`, `StopReason`, `EditTool`, `TakeLabel`, `ProjectListView`, `RecordingSettingsSheet`, `HintNotices`, `PrivacyPromise`, the colour sets; records 0060 (round 4, the short pane), 0063, 0065 (Settings removed), 0067 (the floating New script); the prototype's `UpgradeSheet.swift` and `PlanView.swift`.

**Taken as given** (the founder, 2026-11-16): 12a is Pro only, Storage and Privacy are 12b, onboarding pages 12c, but the Settings home is laid out whole now; StoreKit 2 directly, one non-consumable "Sayfie Pro", $19 in the US and Apple's equivalent elsewhere, the price always the App Store's localized price; never a subscription, no App Store trial; the Welcome Month is 30 days of Pro from the first launch, no card, no sign-up, kept in the Keychain, everything but iCloud backup; then Free under 9.4.

---

## 0. In short

**My calls (each argued below):**

1. **A gear in the Projects bar opens Settings**, a pushed black page. The bar's trailing slot is free since New script floats (record 0067). Plan comes first; Storage and Privacy (12b) slot in under it; the version sits at the foot. **The gear never wears a badge**, a gift or a day count (the prototype's flaw).
2. **One Get Pro sheet, the same everywhere**: from Settings, every Pro sheet, every short pane, the Export sheet, the 9-minute notice and the day-31 summary. It owns every state: price loading, offline, purchasing, purchased, cancelled, failed, pending, restoring, restored, nothing to restore, a code arriving. **Restore reads and behaves the same on Settings and on Get Pro** (the prototype's flaw).
3. **Every Pro sheet and short pane gains Get Pro above its existing exit.** After a purchase, the thing the user tapped happens: Dual turns on, the style applies, the pane opens as the real tool.
4. **The price comes only from the App Store.** While it loads or the store cannot be reached, no price is shown at all, never a typed "$19". No struck-through launch price (StoreKit cannot give one).
5. **In the Welcome Month the PRO tag stays, outlined** (saffron outline and letters, "open now"), where the filled tag stands on Free. One line, once, the first time a Pro tool is used, says what it means. This is 9.3's "Pro is said at the start" applied to the month: the user learns what day 31 changes while they use it, not after.
6. **Days left show in Settings and on Get Pro only.** No countdown on Projects, no reminder before the end. The **Export sheet names the end date and what this take would lose**, because that is the moment it matters (hole W8).
7. **Day 31 is a card at the top of Projects, never a pop-up** (9.3: no pop-ups on launch). It carries the month in one sentence and opens the summary: the user's own numbers (takes, minutes on camera, scripts, a Day 1 video), what changes for them, then **Keep Pro** and **Carry on free** as two full buttons. Once.
8. **One rule for what was made while Pro**: everything stays; on Free a save is 720p, and captions, music and b-roll stay on the take but leave the video; a two-camera take keeps its layout; a long take stays whole; anything started on Pro finishes on Pro. Said in the month on the Export sheet, at the end in the summary, after it on the Export rows and in the short panes.
9. **Nothing changes in front of the user.** Losing Pro (the month's end, a refund) waits for the next screen and never touches a take being recorded or a copy being saved. Gaining Pro applies at once.
10. **Calendar days**: day 1 is the date of the first launch, Pro is open to the end of day 30, the summary from day 31. "Last day" on day 30, never "0 days left".
11. **Tight cuts get their Free state** (PRO tag, a tap opens Get Pro). Production has the switch with no plan check today.

**Open questions:** 7 for the founder, 10 for Gilfoyle (section 16). The two that matter most: the outlined PRO tag in the month (founder 1), and what the app does while the Welcome Month cannot be read (Gilfoyle 2).

---

## 1. The user goals

| Who | Goal, in their words | What the screens must do |
|---|---|---|
| Anyone, any day | "What do I have, and until when?" | Settings says it in one card: the plan, the end date, what Free keeps |
| Dimas, a creator, in week 3 | "I want 1080p and captions for good. Let me pay once and get on with it." | Two taps from where he is to Apple's payment sheet; the price he will pay, in his currency, before he taps; back to what he was doing |
| Rina, a learner, on day 31 | "Did I lose my videos? What changes?" | Say first that nothing she made goes away, then exactly what changes for her takes, then let her choose without pressure |
| Priya, on a new iPhone | "I paid for this already." | Restore in Settings, one tap, a plain result; no account to remember |
| A creator's follower with a code | "I have a code from a video." | Redeem a code, in Settings and on Get Pro, through Apple's own sheet |
| Lucas, 19, on a family plan | "I asked to buy it. Now what?" | Say the purchase waits for approval, that he can keep using the app, and that Pro arrives by itself |

The business goal sits under all of these (9.1): people pay because they want more of what they already had, and nobody ever feels tricked. Billing is the category's first complaint, so every screen here says the same three facts the same way: **one payment, not a subscription, tied to your Apple ID.**

---

## 2. The plan: states, dates and two rules

### 2.1 States

```mermaid
stateDiagram-v2
    [*] --> Month: first launch (Keychain has no start)
    [*] --> Unknown: Keychain read fails
    Unknown --> Month: read succeeds, inside 30 days
    Unknown --> Free: read succeeds, month over
    Month --> Pro: purchase, restore or code
    Month --> Free: end of day 30, applied at the next screen
    Free --> Pro: purchase, restore or code
    Pro --> Free: refund after the month (next screen)
    Pro --> Month: refund inside the month (next screen)
    Month --> Pending: Ask to Buy
    Free --> Pending: Ask to Buy
    Pending --> Pro: approved (Transaction.updates)
```

- **Effective access** is Pro or Month (9.9). Pending is not a plan, it is Month or Free with a line that says a purchase waits.
- **Unknown** happens only when the Keychain cannot be read (decided 2026-11-16: "unknown, try again", never "no month yet"). It never starts a new month. What it opens is Gilfoyle's question 2; my recommendation is that nothing is taken away by an error.

### 2.2 The month's dates

- **Day 1 is the calendar date of the first launch**, whatever the hour. Pro is open **until the end of day 30**; day 31 is the first day of Free. A first launch on 16 November gives Pro until the end of 15 December; the summary can appear from 16 December.
- **Days left** = the days from today to day 30, counting today: "30 days left" on day 1, "2 days left" on day 29, **"Last day"** on day 30.
- **Dates are said as dates**, "until 15 December", in the phone's region format without the year when it is this year. "Days left" alone invites an off-by-one doubt; the date answers it.
- Why calendar days and not 30 x 24 hours: the copy can say a date without an hour, and "day 31" means what the spec says. The cost: a first launch at 23:50 loses ten minutes of day 1.
- The phone's clock decides (hole N2 accepted). Once the app has seen the month end, it stays ended even if the clock goes back (Gilfoyle 3).

### 2.3 Rule A: nothing changes in front of the user

| Change | When it applies |
|---|---|
| **Losing Pro** (the month ends, a refund) | At the next screen that opens. A take being recorded finishes with no cap; a copy being saved finishes as it started; an open Edit page, camera or sheet keeps working as it opened |
| **Gaining Pro** (purchase, restore, code, approval) | At once, everywhere: tags go, a disabled switch wakes, the 9-minute cap lifts before the next Record |

A take that started at 23:55 on day 30 and runs 20 minutes is a Pro take: whole, uncut. Its export later on Free is 720p, like any other.

### 2.4 Rule B: what was made while Pro (9.4, hole W8)

**In one sentence, for users:** "Everything you made stays. On Free, saves are 720p, and captions, music and b-roll stay on the take but leave the video until you get Pro."

| Made while Pro | On Free | Said before it matters |
|---|---|---|
| A take recorded in 1080p | Plays in full quality in Sayfie; saves and shares in 720p | Month: the Export sheet's month line. Free: the Quality row ("Saves a 720p copy. The take stays in full quality in Sayfie." "Pro saves in 1080p.") |
| A take longer than 9 minutes | Stays whole; plays, trims and saves whole, in 720p | The summary, when the user has one. Nothing else changes, so nothing else warns |
| A two-camera take | Keeps its layout; plays and saves in it, in 720p; changing the layout needs Pro (decided 2026-11-13) | The summary; the Layout tile's PRO tag and its short pane's kept line ("This take keeps its layout. Changing it needs Pro.") |
| Captions | Kept on the take; not shown, not played, not in a save; come back with Pro | Month: Export sheet's month line. Free: the Captions row ("Kept on this take. Pro puts them in the video."), the short pane's kept line |
| B-roll | The same | Month: month line. Free: **a new B-roll row** on the Export sheet; the short pane's kept line |
| Music (when built) | The same | The same, a Music row |
| A cover in a Pro style, a Day 1 caption in a Pro style | Stays as made; choosing a Pro style again needs Pro | The style tiles' PRO tags |
| A Split take joined with tight cuts | Stays as joined | Nothing to say |
| **A Split take in progress started on Pro** | **Finishes as it started**, tight cuts included, like a take that started on Pro (Rule A) | Nothing to say: nothing is lost |
| Clean cut (later releases) | Stays applied | - |

---

## 3. The flows, step by step

### F1. Seeing the plan

1. **Projects.** The gear sits at the trailing edge of the bar, saffron, 44 x 44. VoiceOver: "Settings, button".
2. **Tap the gear.** Settings pushes: black, large title "Settings", Back reads "Projects".
3. **The Plan card** says the plan in its title, the day count or "Yours for good" at its trailing edge, and one or two sentences under it (section 4.2). Under it: Get Pro, Redeem a code, Restore Purchases, then the Apple ID line.
4. Back returns to Projects where it was.

### F2. Buying Pro from Settings

1. Settings, Welcome Month card, **Get Pro**.
2. **The Get Pro sheet** rises (large, dark). The price row reads "Getting the price from the App Store…" for a moment, then "$19.00 · One payment. Not a subscription." The button wakes: **Get Pro for $19.00**.
3. **Tap it.** The button turns to a spinner with "Waiting for the App Store…"; Close, Restore and Redeem dim. Apple's payment sheet comes up with its own price and Face ID.
4. **Confirm.** The sheet's content becomes **"Pro is yours"** with a check and "Thank you…", a success haptic, VoiceOver hears "Pro is yours."
5. **Done.** The sheet closes; the Plan card now reads **Sayfie Pro, Yours for good**; Get Pro, Redeem and Restore are gone.
6. **Cancel on Apple's sheet** instead: back to step 2's ready state, no message (the user said no; nothing to explain).

### F3. Buying Pro from a Pro moment, then carrying on

1. Free, Full take camera. **Tap Dual** (PRO). The Dual Pro sheet: "Two cameras at once", its sentence, **Get Pro**, **Not now**.
2. **Get Pro.** The Get Pro sheet stacks over it (F2 steps 2 to 4).
3. **Done.** Both sheets close and **Dual turns on** (dual-camera `ux.md` 2.3), because that is what the tap asked for.
4. **Not now** at step 1, or Close on Get Pro: nothing changes; the camera stays single, the tile keeps PRO. Neither sheet ever opens by itself (9.3).

The same for every moment (section 6): the style tapped is applied, the short pane becomes the tool's pane, the Export sheet's rows wake.

### F4. Restoring on a new iPhone

1. A new iPhone: Sayfie starts empty, and a **new Welcome Month** begins (the Keychain item did not come along; accepted, 9.9).
2. If StoreKit already knows the purchase, Pro shows by itself at launch; Settings reads **Sayfie Pro**. Most people never need step 3.
3. Otherwise Settings, **Restore Purchases**. The row shows a spinner and "Looking for your purchase…". iOS may ask for the Apple ID password.
4. **Found:** the Plan card turns Pro, and the line under the rows reads "Pro is back. Found on this Apple ID. You weren't charged again." **Not found:** "No Pro on this Apple ID…" (section 13). **No network:** "Couldn't reach the App Store…".
5. The same tap on the Get Pro sheet runs the same steps with the same words; there, "found" swaps the sheet to "Pro is back" with Done, because the sheet's job is done.

### F5. Redeeming a code

1. Settings or Get Pro, **Redeem a code**. Apple's offer code sheet opens over Sayfie. The user types or pastes the code; Apple says what it gives (free, or a lower price) and takes payment if any.
2. **Pro arrives** as an ordinary purchase. On the Get Pro sheet: "Pro is yours" with "Your code worked." In Settings: the card turns Pro with the line "Your code worked. Pro is on."
3. **A wrong or expired code** is Apple's sheet's to explain. Closing that sheet with nothing redeemed changes nothing in Sayfie.
4. **Through Apple's link** (the campaign page on `sayfie.app`, 9.6): the App Store redeems it outside Sayfie. The next time Sayfie opens, Pro is on, and a one-time card on Projects says "Your code worked. Every Pro tool is open." (section 8.4).

### F6. Ask to Buy, or a purchase that needs the bank

1. Lucas taps Get Pro for $19.00; Apple's sheet sends the request to a parent.
2. The Get Pro sheet shows **"Waiting for approval"**: the request needs an OK first, he can keep using Sayfie, Pro turns on by itself. **OK** closes it.
3. Settings' card keeps his plan (Month or Free) with the line "Waiting for approval. Pro turns on by itself when your purchase comes through."
4. **Approved** hours later: Pro turns on at once. If Sayfie is open, nothing pops up; the next time Projects shows, the one-time card "Pro is on. Your purchase came through." **Declined**: Apple tells Sayfie nothing, so the line simply goes when the app next starts (Gilfoyle 6). Get Pro stays where it was.

### F7. Living through the Welcome Month

1. **First launch.** No month screen (ONB-1). The month starts silently. Every Pro tool works; each wears the **outlined PRO tag**.
2. **First touch of a Pro tool** (Captions on the Edit page, say). The tool opens as on Pro. The page's notice row says once: **"PRO tools are open in your Welcome Month, until 15 December."** (5 s, announced, then gone; never again in this install).
3. **Export, week 2.** The sheet shows Quality 1080p and Captions on, each with the outlined tag, and under the rows: **"Welcome Month until 15 December. After that, this take saves in 720p, without its captions."** Save to Photos as usual.
4. **Settings, any day:** "Welcome Month, 12 days left. Every Pro tool is open until 15 December…".
5. **Day 30:** Settings says "Last day"; the Export sheet's line says "Your Welcome Month ends tonight. After that…". Nothing else reminds.

### F8. Day 31

1. Rina opens Sayfie on 17 December. Projects shows, and **above the Select row** a card: "Your Welcome Month is over. In your Welcome Month you recorded 9 takes and spent 42 minutes on camera." **See your month**, and ✕.
2. **✕** closes it for good. Settings now says Free; the summary is not offered again.
3. **See your month.** The summary sheet: her three numbers, her Day 1 video, "What happens now" in her own terms, **Keep Pro** and **Carry on free**.
4. **Keep Pro** opens Get Pro over it (F2). After Done, both close; the card is gone; Settings says Sayfie Pro.
5. **Carry on free** (or ✕ on the sheet) closes it; the card is gone. The filled PRO tags are back on the Pro tools; nothing she made has moved.

### F9. After the month: saving a take made in the month

1. Free. Rina opens a 1080p take with captions and b-roll from week 2. The picture shows without captions and b-roll; the Captions and B-Roll tiles wear the filled PRO tag.
2. **Export.** Quality 720p: "Saves a 720p copy. The take stays in full quality in Sayfie." "Pro saves in 1080p." Captions, PRO: "Kept on this take. Pro puts them in the video." **B-roll, PRO: "Kept on this take. Pro puts it in the video."** Under Share: **Get Pro**.
3. Save to Photos: a 720p copy, no captions, no b-roll, as the rows said before the tap.

### F10. A free take reaches 9 minutes

1. **Before Record**, on a script that reads in about 11 minutes: the camera's notice slot says "Free takes are 9 minutes long. This script reads in about 11 minutes." and carries **Get Pro** at its trailing edge (a tap opens the Get Pro sheet over the camera).
2. **At 9:00** the take stops; everything said is kept (REC-10). The Edit page opens.
3. **The first time ever**, a fitted Pro sheet over the Edit page: "Takes as long as you need" / "Free takes stop at 9 minutes, and everything you said is kept. With Pro, a take runs until you stop it." **Get Pro**, **Not now**.
4. **Every later time**, only the page's notice: "Free takes are 9 minutes long, so the take stopped. What you said was kept." This needs the stop line carried to the Edit page (dual-camera Gilfoyle 10, still open; Gilfoyle 9 here).

---

## 4. The Settings home

### 4.1 The whole page, in order

| # | Section | Rows | Slice |
|---|---|---|---|
| 1 | **Plan** | The plan card (with Get Pro inside it when not Pro); Redeem a code; Restore Purchases; the Apple ID line as the section's footer | **12a** |
| 2 | **Storage** | Storage, with Sayfie's size as its value ("2.4 GB"), chevron to the Storage screen (STO-1) | 12b |
| 3 | **Privacy** | Privacy, chevron to the Privacy screen (the promise word for word, what stays on the phone, diagnostics with Share and Delete, the privacy policy: SET-4, PRV-1, PRV-7); Speech recognition with On, Off or Not asked yet (ONB-4) | 12b |
| 4 | **Developer** | Debug builds only: speech diagnostics, recognizer logs (SET-6). Until then the Debug button stays in the Projects bar in debug builds | 12b |
| - | Foot of the page | "Sayfie 1.0 (42)", centred, `camText2`, selectable for support | **12a** |

- **Not in Settings:** recording settings (on the camera, SET-1), Listen's voice and speed (chosen on Listen and remembered there; SET-2 needs rewording, Gilfoyle 10), caption defaults (the last look applied, SET-2).
- **12a ships the page with the Plan section and the foot only.** It is not empty: the plan card is the page's content. 12b adds sections 2 to 4 under it with no change to section 1.
- **Plan comes first** because it is the one section whose state changes by itself (the month runs out), and because Apple's own Settings puts the account at the top. Once Pro is bought it is a quiet one-card section.

### 4.2 The Plan card, by state

| State | Title | Trailing | Body | Inside the card | Rows under it |
|---|---|---|---|---|---|
| **Welcome Month** | Welcome Month | "12 days left"; "Last day" on day 30 | "Every Pro tool is open until 15 December. No card, nothing to cancel. After that, Sayfie stays free." | **Get Pro** (primary), and under it "One payment of $19.00. Not a subscription." | Redeem a code; Restore Purchases |
| **Free** | Free | - | "Record in full quality, up to 9 minutes a take. Save and share in 720p." (9.2, word for word) then "As many scripts and takes as you like, with no watermark." then, small: "Your Welcome Month ended on 15 December." | Get Pro, the price line | Redeem a code; Restore Purchases |
| **Free after a refund** | Free | - | The Free body, and in place of the month line: "Your Pro purchase was refunded, so Sayfie is free again. Everything you made stays." | Get Pro, the price line | Redeem a code; Restore Purchases |
| **Pro** | Sayfie Pro | "Yours for good" | "Save and share in 1080p, including every take you've already recorded. Every Pro tool is open." (9.2's Pro words, then one) then "Paid once with your Apple ID. On a new iPhone, Restore Purchases brings it back." | - | None |
| **Pro, Family Sharing** (only if the founder turns it on, founder 3) | Sayfie Pro | "Yours for good" | The Pro body, then "Shared with you through Family Sharing." | - | None |
| **Pending** (over Month or Free) | As the plan | As the plan | As the plan, then "Waiting for approval. Pro turns on by itself when your purchase comes through." | Get Pro stays | As the plan |
| **Checking** (only if the plan is not known within 0.3 s) | - | - | A card of the same height, a spinner, "Checking your plan…" | - | Dimmed |
| **Unknown** (the Keychain read failed) | Plan | - | "Sayfie couldn't check your Welcome Month on this iPhone just now." | **Try again** (secondary) | Redeem a code; Restore Purchases |

- **The price line** follows the App Store: "One payment of $19.00. Not a subscription." with StoreKit's `displayPrice`; while unknown or offline it reads "One payment. Not a subscription." The line never waits on a spinner: the button works without the price, and the Get Pro sheet shows the price before anything is bought.
- **Section footer (the Apple ID line, PRV-3):** Month: "Pro belongs to your Apple ID. There's no Sayfie account. Your Welcome Month is kept on this iPhone." Free and Pro: the first two sentences.
- **Redeem a code** and **Restore Purchases** are action rows in `accent` with no chevron (they do not push a page). Redeem opens Apple's sheet; Restore runs in place (4.3).

### 4.3 Restore, one behaviour on both screens

| Step | Settings | Get Pro sheet |
|---|---|---|
| Tap | The row's words become "Looking for your purchase…" with a spinner; the row is disabled | The same words and spinner on its Restore button; the buy button is disabled |
| iOS asks for the Apple ID | The system's own sheet | The same |
| **Found** | The card turns Pro; the line under the rows: "Pro is back. Found on this Apple ID. You weren't charged again." | The sheet's content becomes "Pro is back", the same sentence, **Done** |
| **Nothing found** | Line: "No Pro on this Apple ID. If you bought it with another Apple ID, sign in with that one in the App Store, then try again." | The same words, as a notice above the buy button |
| **No network** | Line: "Couldn't reach the App Store. Check your connection, then try again." | The same, as a notice |
| **Sign-in cancelled** | Back to the row, no line | Back to the ready state, no notice |

The line is announced to VoiceOver and stays until the page is left. One component draws it in both places.

---

## 5. The Get Pro sheet

### 5.1 Shape

- **A large sheet, dark** (`camBg`, radius 8, no grabber), the same from every entry. It never pushes a page, because half its entries are sheets and panes already.
- **Top:** Close (✕, 44 x 44) at the leading edge, "Sayfie Pro" in the bar.
- **Scrolling body:** the month banner (Month only), the headline and its line, "What Pro adds", the free reassurance, the Apple ID line, **Restore Purchases · Redeem a code**.
- **Pinned at the bottom:** the price line and **Get Pro for $19.00**. The price and the action are always on the screen together, at every text size.
- **What Pro adds** lists only what this build ships and this phone can do: "Two cameras at once" only where two cameras run, music only once REV-14 lands, never iCloud backup or the AI tools before they exist (Gilfoyle 10). Seven lines today:
  1. Save and share in 1080p, including every take you've already recorded
  2. Takes as long as you need
  3. Captions in your videos
  4. Two cameras at once
  5. B-roll from your photos and videos (", and background music" once it ships)
  6. Tight cuts in Split take
  7. Four more cover styles

### 5.2 Every state

| State | Trigger | Body | Pinned area | Close, Restore, Redeem | VoiceOver hears |
|---|---|---|---|---|---|
| **Loading the price** | The sheet opens; `Product.products(for:)` runs | As ready | Price line: "Getting the price from the App Store…" (a spinner). Button **Get Pro**, disabled | Enabled | - |
| **Ready** | The product arrives | As drawn (10.7) | "$19.00 · One payment. Not a subscription." **Get Pro for $19.00** | Enabled | - |
| **Offline, no price** | No product after 10 s, a network error, or no product found | As ready | "Can't reach the App Store right now." "Check your connection, then try again." **Try again** (reloads the product) | Enabled (Apple's code sheet says its own error offline) | "Can't reach the App Store right now." |
| **Purchases turned off** | `AppStore.canMakePayments` is false (Screen Time) | Notice above the pinned area: "Purchases are turned off on this iPhone" / "They're turned off in Screen Time. Whoever manages Screen Time can turn them on." | Price line as ready; button disabled | Restore and Redeem enabled | The notice |
| **Purchasing** | Get Pro tapped | Unchanged | Button: spinner and "Waiting for the App Store…", disabled | **All disabled**; swipe to close disabled | "Waiting for the App Store." |
| **Purchased** | A verified transaction | Replaced: a check in a 56 pt `mint` circle, "Pro is yours", "Thank you. Every Pro tool is open now, and on any iPhone signed in to this Apple ID." | **Done** | Close only | "Pro is yours." Success haptic |
| **Cancelled by the user** | Apple's sheet cancelled | Back to ready | Back to ready | Enabled | Nothing |
| **Failed** | A StoreKit error, the network mid-purchase | Notice: "The purchase didn't go through." / "Try again in a moment. If the App Store says you paid, tap Restore Purchases." | **Try again** | Enabled | The notice |
| **Not verified** | `VerificationResult.unverified` | Notice: "Your purchase couldn't be checked" / "Tap Restore Purchases to check it again with the App Store." | **Get Pro for $19.00** | Enabled | The notice |
| **Pending** | `.pending` (Ask to Buy, the bank) | Replaced: a clock glyph, "Waiting for approval", "Your purchase needs an OK first, from a parent or guardian, or from your bank. You can keep using Sayfie. Pro turns on by itself when it comes through." | **OK** | Close only | "Waiting for approval." |
| **Restoring** | Restore tapped | Unchanged | Button disabled | Restore shows "Looking for your purchase…" and a spinner; Close and Redeem disabled | "Looking for your purchase." |
| **Restored** | Restore found Pro | Replaced: the check, "Pro is back", "Found on this Apple ID. You weren't charged again." | **Done** | Close only | "Pro is back." |
| **Nothing to restore** | Restore found none | Notice: "No Pro on this Apple ID" / "If you bought it with another Apple ID, sign in with that one in the App Store, then try again." | Ready | Enabled | The notice |
| **Restore failed** | Network | Notice: "Couldn't reach the App Store" / "Check your connection, then try again." | Ready | Enabled | The notice |
| **A code arrives** | Pro comes through Apple's code sheet | Replaced: the check, "Pro is yours", "Your code worked. Every Pro tool is open now." | **Done** | Close only | "Pro is yours." |
| **Already Pro** | The sheet is opened while Pro is on (a stale button) | Replaced: the check, "Pro is yours", "Bought with this Apple ID. Every Pro tool is open." | **Done** | Close only | - |

- **Our own words only.** No StoreKit error text is ever shown (hole D2's rule). Every failure keeps the user on the sheet, keeps the price visible, and says the next step.
- **"Nothing was charged" is never said**, because after a network failure the app cannot know it. The safety valve is Restore, named in the message.
- **Close while purchasing** is off, and so is the swipe, so the result is never lost on a sheet that is gone (the transaction listener would still catch it, but the user would not see it).
- **Done after a purchase** closes every Pro sheet under it and carries on the action that led there (section 6).

---

## 6. The ways into Get Pro

Every PRO tag leads to Get Pro in at most two taps.

| Where | What is there today | 12a adds | After a purchase |
|---|---|---|---|
| Settings, the plan card | Nothing (no Settings) | **Get Pro** inside the card | The card turns Pro |
| Camera, the Dual tile (PRO) | `DualProSheet`: title, sentence, Not now | **Get Pro** (primary) above **Not now** (secondary) | Dual turns on |
| Edit page, Captions, B-Roll, Layout, later Music (PRO) | The short pane: headline, sentence, kept line, teaser, Not now (record 0060 round 4: "Slice 12 puts Get Pro above Not now") | **Get Pro** (primary, full width) above **Not now** | The pane becomes the tool's own pane, as on Pro |
| Edit page and Day 1 vs today, a Pro cover style (PRO) | `CoverProSheet`: the four styles on the frame, Keep the free style | **Get Pro** above **Keep the free style** | The tapped style is applied |
| Export sheet, Free | Quality row's "Pro saves in 1080p.", the Captions row with PRO | A B-roll row and a Music row on Free when the take holds them (2.4); **Get Pro** as a text button under Share, shown only when a row differs | The rows wake live: 1080p, the Captions switch on, the extras in |
| Day 1 vs today's export sheet, Free | 720p | **Get Pro** under its buttons when the copy would be 720p | 1080p |
| Split take's camera settings, Tight cuts | A switch with no plan check | On Free: the row reads **Tight cuts PRO**, its switch replaced by **Get Pro** at the trailing edge; the footer adds "Part of Pro." In the month: the switch, the outlined tag | The switch appears, on |
| Full take camera, the 9-minute notice | "Free takes are 9 minutes long. This script reads in about 11 minutes." | **Get Pro** at the notice's trailing edge | The notice goes; no cap |
| Edit page after a 9-minute stop, the first time | Nothing (the stop line is not seen today) | The take-limit Pro sheet (F10) | - |
| Projects, the day-31 summary | - | **Keep Pro** | The card goes |

- **One sheet's exits, one order:** the primary Get Pro first, the way to carry on free under it, both full width, both 44 pt. The free way is never smaller than a full button (Cover's "Keep the free style" and Dual's "Not now" already are).
- **The Pro sheets keep their once-per-context rule** (9.3): they open on a tap, never by themselves; the take-limit sheet opens once in the install's life.
- **Get Pro stacks over the sheet it came from.** Closing it returns to that sheet; Done closes both.
- **If the place is gone** by the time Pro arrives (Ask to Buy approved tomorrow), nothing is carried on; Pro is simply there.

---

## 7. The Welcome Month in the app

### 7.1 The PRO tag in the month

| Plan | Tag | Tap on the tool |
|---|---|---|
| Free | **Filled**: saffron face, ink letters "PRO" (today's `ProTag`) | The Pro sheet or short pane |
| **Welcome Month** | **Outlined**: 1 pt saffron outline, saffron letters "PRO", same size and place | The tool itself, as on Pro |
| Pro | None | The tool |

- **Why keep a tag at all:** 9.3 asks that the user knows a feature is Pro before investing effort in it. In the month the effort happens: captions styled, b-roll placed. Without a tag, day 31 is the first time they learn what was Pro, at the worst moment (W8).
- **Why outlined, not filled:** a filled tag on Free means "not for you yet". The same tag in the month would make people skip the tools the month exists to show them. Outline and fill differ in shape, not only colour.
- **Where:** exactly where Free shows it, nowhere else: the camera's Dual tile, the Edit strip's Captions, Music, B-Roll and Layout tiles, a pane bar's name, the Cover and Day 1 style tiles, the Export sheet's Quality (month only, since 1080p is the change), Captions, B-roll and Music rows, the Tight cuts row.
- **Never near Follow my voice, Listen, Split take, Frame, Trim or mirror** (they are free; 9.2).

### 7.2 The first-touch line

- **Once per install, at the first use of any PRO-tagged tool in the month**, in that place's own notice: the Edit page's notice row (5 s, announced, `HintNotices`), or the camera's notice slot before Record.
- Words: **"PRO tools are open in your Welcome Month, until 15 December."**
- Never during a take, never as a sheet, never twice. This is the only place the outlined tag is explained outside Settings.

### 7.3 Days left: where, and where not

| Place | Shows | Why |
|---|---|---|
| Settings, the plan card | "12 days left", the end date | The place people look for their plan |
| Get Pro, the month banner | "Welcome Month: 12 days left. Buy Pro now and it stays after 15 December." | Answers "do I lose my remaining days if I buy now?" |
| Export sheet | The end date and what this take would lose (7.4) | The moment W8 is about |
| Projects, the camera, the Edit page, the gear | **Nothing** | A countdown on the home screen is pressure, and the brand forbids fake scarcity; a true one still nags |
| A reminder 3 days before the end | **None** | Not one of 9.3's moments; the Export line already says it where it matters (founder 6) |

### 7.4 The Export sheet's month line

- **In the month only**, under the rows group, above Save to Photos, in `captionMedium` `camText2`. It names the end and what **this** take would lose on Free, and nothing it would not.
- **Recorded in 1080p, nothing else Pro:** "Welcome Month until 15 December. After that, this take saves in 720p."
- **1080p with captions:** "…After that, this take saves in 720p, without its captions."
- **1080p with captions and b-roll:** "…saves in 720p, without its captions and b-roll." (order: captions, music, b-roll; "and" before the last)
- **720p recording with captions** (a 720p dual take, say): "…After that, this take saves without its captions."
- **Nothing would change** (720p and no extras): **no line**.
- **Day 30:** "Your Welcome Month ends tonight. After that, this take saves in 720p…"
- **No Get Pro link in the month's sheet**: the user is saving a video, and the line is information. Settings and the tags are one tap away.
- Day 1 vs today's export sheet follows the same rule ("After that, Day 1 vs today saves in 720p.").

---

## 8. Day 31

### 8.1 When and where

- **The first time Projects is on screen** on or after day 31, while the user has no Pro, **and** this install saw some of the month (it started inside the 30 days). A reinstall after the month shows no summary: the numbers would be gone and the card would only say "zero".
- **A card at the top of Projects**, above the Select row, in the list's flow (it scrolls with the cards). Hidden in Select mode. One card slot: 12b's storage card (STO-5) waits behind it.
- **It stays until ✕, See your month, or Pro.** Never shown elsewhere, so never during a take or on the Edit page (PRV-4).
- **Why not a sheet on launch:** 9.3 forbids pop-ups on launch, and day 31's first launch is usually someone opening the app to record. A card lets them record first.

### 8.2 The numbers

| Tile | Counts | Shown as |
|---|---|---|
| **Takes** | Every take saved in the 30 days: Full takes and finished Split takes, **including ones deleted since** | "9" / "takes"; "1" / "take" |
| **Minutes on camera** | Every second the camera recorded in the 30 days: takes, every Split take sentence including redos, deleted ones too | Rounded to whole minutes; under one minute in seconds ("40" / "seconds on camera") |
| **Scripts** | Scripts with at least one take in the 30 days, the sample included if recorded | "3" / "scripts"; "1" / "script" |
| **Day 1** (a row, not a tile) | A Day 1 video kept | "Your Day 1 video is kept, in "My First Video"." with **Open** (closes the sheet, opens that script's Takes page, where "Today is Day 31" already waits). Several: "Your Day 1 videos are kept, in 2 scripts." with no Open. None: no row |

- **"Minutes on camera", not "minutes practised"** (9.2's example): the brand leads with confidence on camera, not practice, and "on camera" is exactly what the number counts (founder 2).
- Counted from counters Sayfie keeps from day 1, not from the takes left at day 31, so deleting takes never shrinks the month (Gilfoyle 4).
- Plain facts, no judgement, no comparison with anyone (the Day 1 rule: "labels and plain facts, never a judgement"). The prototype's "Thirty days ago you had not recorded anything in English" assumes too much and goes.

### 8.3 What happens now (built from the user's takes)

1. Always: **"Everything you made stays. From today, Sayfie is free: takes up to 9 minutes, saved and shared in 720p."**
2. If any take holds captions, music or b-roll: **"The captions and b-roll you added are kept, and come back with Pro."** (only the ones they used; "is kept, and comes back" for b-roll or music alone)
3. If any two-camera take: **"Your two-camera takes keep their layout."**
4. If any take is over 9 minutes: **"Takes longer than 9 minutes stay whole."**
5. Always: **"Tools marked PRO need Pro from today."**

**Zero use** (no takes in the month): the card reads "Your Welcome Month is over" / "Sayfie stays free, with everything you need to record your first video." / **See what changes**. The sheet has no tiles and no Day 1 row; its title is "Your Welcome Month is over" and its body sentences 1 and 5.

### 8.4 The other one-time card: Pro arrived elsewhere

When Pro turns on while the user is not on the Get Pro sheet (Ask to Buy approved, a code through Apple's link, a purchase caught at the next launch), the next Projects shows: **"Pro is on"** / "Your purchase came through. Every Pro tool is open." (a code: "Your code worked. Every Pro tool is open."), with ✕. Once per arrival.

---

## 9. Pro sheets and copy that change (summary)

| Sheet | Title | Sentence | Buttons |
|---|---|---|---|
| Dual (kept) | Two cameras at once | Show your face and what you are talking about, in one take. | **Get Pro** / Not now |
| Cover styles (kept) | Four more styles with Pro | Here is how each one looks on the frame you picked. | **Get Pro** / Keep the free style |
| Short panes (kept) | The tool's name with PRO | `ShortPaneCopy`'s headline, sentence and kept line | **Get Pro** / Not now |
| **Take limit (new)** | Takes as long as you need | Free takes stop at 9 minutes, and everything you said is kept. With Pro, a take runs until you stop it. | **Get Pro** / Not now |

---

## 10. Wireframes (iPhone XR, 414 x 896, default text size)

### 10.1 Projects, the gear

```
+----------------------------------------------+
| 9:41                                  ..ll [] |
|                                       (gear) |  gearshape, accent, 44 x 44, x 358
| Projects                                     |  large title, Bricolage
|  Select                                      |
| +------------------------------------------+ |
| | [tile] My First Video                ... | |
| |        3 takes · today                   | |
| +------------------------------------------+ |
| +------------------------------------------+ |
| | [tile] Coffee grinder review         ... | |
| +------------------------------------------+ |
|                                              |
|                          [ + New script  ]   |  floating, unchanged
+----------------------------------------------+
```

### 10.2 Settings, Welcome Month (12a)

```
+----------------------------------------------+
| < Projects                                   |
| Settings                                     |  large title
|                                              |
|  Plan                                        |  section header, camText2
| +------------------------------------------+ |
| | Welcome Month             12 days left   | |  barCompact / row accent
| | Every Pro tool is open until 15          | |  row, camText2
| | December. No card, nothing to cancel.    | |
| | After that, Sayfie stays free.           | |
| | [############### Get Pro ##############] | |  primary, 44
| |  One payment of $19.00. Not a            | |  captionMedium, camText2
| |  subscription.                           | |
| +------------------------------------------+ |
| | Redeem a code                            | |  accent, 52 row
| +------------------------------------------+ |
| | Restore Purchases                        | |  accent, 52 row
| +------------------------------------------+ |
|  Pro belongs to your Apple ID. There's no    |  footer, captionMedium
|  Sayfie account. Your Welcome Month is kept  |
|  on this iPhone.                             |
|                                              |
|               Sayfie 1.0 (42)                |  foot
+----------------------------------------------+
```

### 10.3 Settings, Free; Pro; a restore result

```
| +------------------------------------------+ |   | +------------------------------------------+ |
| | Free                                     | |   | | Sayfie Pro              Yours for good   | |
| | Record in full quality, up to 9 minutes  | |   | | Save and share in 1080p, including every | |
| | a take. Save and share in 720p.          | |   | | take you've already recorded. Every Pro  | |
| | As many scripts and takes as you like,   | |   | | tool is open.                            | |
| | with no watermark.                       | |   | | Paid once with your Apple ID. On a new   | |
| | Your Welcome Month ended on 15 December. | |   | | iPhone, Restore Purchases brings it back.| |
| | [############### Get Pro ##############] | |   | +------------------------------------------+ |
| |  One payment of $19.00. Not a subscr...  | |   |  Pro belongs to your Apple ID. There's no    |
| +------------------------------------------+ |   |  Sayfie account.                             |
| | Redeem a code                            | |
| +------------------------------------------+ |   Restore result, under the rows (both screens' words):
| | Restore Purchases                        | |   | | (spinner) Looking for your purchase…     | |
| +------------------------------------------+ |    (i) No Pro on this Apple ID. If you bought it
                                                      with another Apple ID, sign in with that one
                                                      in the App Store, then try again.
```

### 10.4 Settings once 12b lands (for the layout only)

```
|  Plan                                        |
| [ the plan card, Redeem, Restore ]           |
|  Storage                                     |
| | Storage                       2.4 GB   > | |
|  Privacy                                     |
| | Privacy                                > | |
| | Speech recognition                 On  > | |
|  Developer (debug builds only)               |
| | Speech diagnostics                     > | |
|               Sayfie 1.0 (42)                |
```

### 10.5 Settings at AX5 (Welcome Month)

```
| < Projects                                   |
| Settings                                     |
| +------------------------------------------+ |
| | Welcome                                  | |  title wraps;
| | Month                                    | |  the trailing count moves
| | 12 days left                             | |  under it, accent
| | Every Pro tool                           | |
| | is open until                            | |
| | 15 December.                             | |
| | ...                                      | |
| | [######### Get Pro #########]            | |  the button grows, label one line
| | One payment of                           | |
| | $19.00. ...                              | |
| +------------------------------------------+ |
| | Redeem a                                 | |  rows grow, never truncate
| | code                                     | |
```

### 10.6 Get Pro, loading the price (Free)

```
+----------------------------------------------+
| (x)              Sayfie Pro                  |
|                                              |
| Pay once. Pro is yours for good.             |  title2, Bricolage
| About what speaking apps charge for a month. |  row, camText2  [VERIFY, 9.6]
|                                              |
|  What Pro adds                               |
|  ...                                         |
|----------------------------------------------|
|  (spinner) Getting the price from the App    |
|  Store…                                      |
| [               Get Pro                ]     |  disabled, 0.45
+----------------------------------------------+
```

### 10.7 Get Pro, ready (Welcome Month)

```
+----------------------------------------------+
| (x)              Sayfie Pro                  |  Close 44 x 44; barCompact
| +------------------------------------------+ |
| | Welcome Month: 12 days left. Buy Pro now | |  camControl band, row
| | and it stays after 15 December.          | |
| +------------------------------------------+ |
| Pay once. Pro is yours for good.             |
| About what speaking apps charge for a month. |
|                                              |
|  What Pro adds                               |  subheadlineBold
|  [hd]  Save and share in 1080p, including    |  glyph accent 18, row camText
|        every take you've already recorded    |
|  [inf] Takes as long as you need             |
|  [cc]  Captions in your videos               |
|  [pip] Two cameras at once                   |
|  [img] B-roll from your photos and videos    |
|  [cut] Tight cuts in Split take              |
|  [Aa]  Four more cover styles                |
|  Free stays free: no watermark, no limit on  |  captionMedium camText2
|  scripts or takes.                           |
|                                              |
|  Pro belongs to your Apple ID. There's no    |
|  Sayfie account. Your Welcome Month is kept  |
|  on this iPhone.                             |
|   Restore Purchases   ·   Redeem a code      |  two text buttons, 44 tall
|----------------------------------------------|  pinned, camBg, hairline camLine
|  $19.00 · One payment. Not a subscription.   |  subheadlineMedium
| [########## Get Pro for $19.00 ##########]   |  primary, 52
+----------------------------------------------+
```

On Free the banner is absent and the Apple ID line drops its last sentence.

### 10.8 Get Pro, offline

```
|----------------------------------------------|
|  (i) Can't reach the App Store right now.    |
|      Check your connection, then try again.  |
| [               Try again              ]     |  primary
+----------------------------------------------+
```

### 10.9 Get Pro, purchasing

```
|   Restore Purchases   ·   Redeem a code      |  dimmed
|----------------------------------------------|
|  $19.00 · One payment. Not a subscription.   |
| [  (spinner) Waiting for the App Store…   ]  |  disabled; Close dimmed; no swipe
+----------------------------------------------+
     (Apple's payment sheet comes over this)
```

### 10.10 Get Pro, purchased (and restored, code, already Pro)

```
+----------------------------------------------+
| (x)              Sayfie Pro                  |
|                                              |
|                    ( v )                     |  56 pt mint circle, ink check
|                Pro is yours                  |  title2
|   Thank you. Every Pro tool is open now,     |  row camText2, centred
|   and on any iPhone signed in to this        |
|   Apple ID.                                  |
|                                              |
|----------------------------------------------|
| [################ Done ################]     |
+----------------------------------------------+
```

Restored: "Pro is back" / "Found on this Apple ID. You weren't charged again." Code: "Pro is yours" / "Your code worked. Every Pro tool is open now."

### 10.11 Get Pro, failed; nothing to restore

```
| +------------------------------------------+ |
| | (!) The purchase didn't go through.      | |  notice: camControl, glyph camText
| |     Try again in a moment. If the App    | |  (no red: red is for recording)
| |     Store says you paid, tap Restore     | |
| |     Purchases.                           | |
| +------------------------------------------+ |
|----------------------------------------------|
|  $19.00 · One payment. Not a subscription.   |
| [               Try again              ]     |
+----------------------------------------------+
```

### 10.12 Get Pro, pending

```
+----------------------------------------------+
| (x)              Sayfie Pro                  |
|                   (clock)                    |  56 pt camControl circle, accent glyph
|             Waiting for approval             |
|  Your purchase needs an OK first, from a     |
|  parent or guardian, or from your bank. You  |
|  can keep using Sayfie. Pro turns on by      |
|  itself when it comes through.               |
|----------------------------------------------|
| [################# OK #################]     |
+----------------------------------------------+
```

### 10.13 The Dual Pro sheet with Get Pro (camera, Free)

```
|                (camera picture)              |
| +------------------------------------------+ |
| | Two cameras at once                      | |  fitted dark sheet, as today
| | Show your face and what you are talking  | |
| | about, in one take.                      | |
| | [############### Get Pro ##############] | |  new, primary
| | [               Not now                ] | |  secondary, as today
| +------------------------------------------+ |
```

### 10.14 The Captions short pane with Get Pro (Edit page, Free)

```
|               (stage, smaller)               |
|  0:12 / 1:24                       (play)    |
|  [==========|=============]  track           |
|----------------------------------------------|
| (x)          Captions [PRO]                  |  pane bar, as today
|  For viewers with the sound off              |  bar 18
|  Sayfie spells every word from your script   |
|  and times it to your voice.                 |
|  Your captions on this take are kept. They   |  only when kept
|  come back with Pro.                         |
|  [Banner] [Spotlight] [Calm]                 |  inert teaser
| [############### Get Pro ##############]     |  new, primary, full width
|                  Not now                     |  text button, as today
```

### 10.15 Export sheet, Welcome Month

```
+----------------------------------------------+
| Cancel            Export                     |
| +------------------------------------------+ |
| | Quality [PRO]                     1080p  | |  outlined tag
| | Saves and shares in 1080p.               | |
| |------------------------------------------| |
| | Captions [PRO]                     (on)  | |  outlined tag, switch live
| | Spotlight, in the video                  | |
| +------------------------------------------+ |
|  Welcome Month until 15 December. After      |  captionMedium camText2
|  that, this take saves in 720p, without its  |
|  captions.                                   |
| [######### (v) Save to Photos #########]     |
| [             (^) Share               ]      |
|            (doc) Share captions file         |
+----------------------------------------------+
```

### 10.16 Export sheet, Free, a take made in the month

```
| +------------------------------------------+ |
| | Quality                            720p  | |
| | Saves a 720p copy. The take stays in     | |
| | full quality in Sayfie.                  | |
| | Pro saves in 1080p.                      | |
| |------------------------------------------| |
| | Captions [PRO]                    (off)  | |  filled tag, switch disabled
| | Kept on this take. Pro puts them in the  | |
| | video.                                   | |
| |------------------------------------------| |
| | B-roll [PRO]                             | |  new row, no switch
| | Kept on this take. Pro puts it in the    | |
| | video.                                   | |
| +------------------------------------------+ |
| [######### (v) Save to Photos #########]     |
| [             (^) Share               ]      |
|                  Get Pro                     |  text button, accent, 44
```

### 10.17 Projects, the day-31 card

```
| Projects                              (gear) |
| +------------------------------------------+ |
| | Your Welcome Month is over          (x)  | |  camBg card; x 44 x 44
| | In your Welcome Month you recorded 9     | |  row camText2
| | takes and spent 42 minutes on camera.    | |
| | [         See your month          ]      | |  secondary, 44
| +------------------------------------------+ |
|  Select                                      |
| +------------------------------------------+ |
| | [tile] My First Video                ... | |
```

### 10.18 The summary sheet

```
+----------------------------------------------+
| (x)                                          |
| Your Welcome Month                           |  title, Bricolage 28
| 16 November to 15 December                   |  row camText2
| +-------------+ +-------------+ +----------+ |
| |      9      | |     42      | |    3     | |  camControl tiles, Bricolage 34
| |    takes    | |  minutes on | | scripts  | |  footnote camText2
| |             | |   camera    | |          | |
| +-------------+ +-------------+ +----------+ |
| [thumb] Your Day 1 video is kept, in         |
|         "My First Video".            Open    |  Open: accent text, 44
|                                              |
|  What happens now                            |  subheadlineBold
|  Everything you made stays. From today,      |  row camText
|  Sayfie is free: takes up to 9 minutes,      |
|  saved and shared in 720p. The captions and  |
|  b-roll you added are kept, and come back    |
|  with Pro. Tools marked PRO need Pro from    |
|  today.                                      |
|----------------------------------------------|  pinned
| [############## Keep Pro ##############]     |  primary
| [            Carry on free             ]     |  secondary, same size
|  One payment of $19.00. Not a subscription.  |
+----------------------------------------------+
```

At accessibility sizes the three tiles become three rows ("9 takes", "42 minutes on camera", "3 scripts") and the two buttons move to the end of the scroll.

### 10.19 Take limit: the camera notice, the sheet

```
Camera, before Record:                         Edit page, the first stop at 9:00:
| +------------------------------------------+ |   | +------------------------------------------+ |
| | Free takes are 9 minutes long. This      | |   | | Takes as long as you need                | |
| | script reads in about 11      [Get Pro]  | |   | | Free takes stop at 9 minutes, and        | |
| | minutes.                                 | |   | | everything you said is kept. With Pro, a | |
| +------------------------------------------+ |   | | take runs until you stop it.             | |
| [Size][Speed][Darkness][Dual PRO][More]     |   | | [############### Get Pro ##############] | |
|                 ( REC )                      |   | | [               Not now                ] | |
                                                   | +------------------------------------------+ |
```

### 10.20 Split take camera settings, Tight cuts

```
Free:                                          Welcome Month:
|  Split take                                  |   |  Split take                                  |
| | Tight cuts [PRO]               Get Pro   | |   | | Tight cuts [PRO]                   (on)  | |
|  Cuts the quiet between your sentences       |   |  Cuts the quiet between your sentences       |
|  short when the video is joined. Part of Pro.|   |  short when the video is joined.             |
```

---

## 11. Edge cases, by severity

| # | Case | What happens | Why |
|---|---|---|---|
| **High** | | | |
| E1 | The month ends during a take, a save, or with the Edit page open | Nothing changes until the next screen (Rule A). The take is uncut, the copy finishes as it began | Taking something away mid-task is the worst moment there is |
| E2 | Apple charged, but the app missed the result (killed, network) | The transaction arrives at the next launch through the listener; Pro is on; Projects shows "Pro is on". Restore is the manual way, named in every failure message | No one who paid is ever left without Pro |
| E3 | Reinstall inside or after the month | The Keychain keeps the start: the month goes on or stays over. Pro comes back by itself or through Restore. A reinstall after the month shows no summary | The month cannot be restarted by a reinstall; no "you recorded 0 takes" |
| E4 | The Keychain cannot be read | Plan card: "Sayfie couldn't check your Welcome Month on this iPhone just now." **Try again**. Never a new month. Access while unknown: Gilfoyle 2 | Decided 2026-11-16 |
| E5 | No network on Get Pro | No price, no typed price; "Can't reach the App Store right now"; Try again. Restore and Redeem stay | The price must be Apple's |
| E6 | Ask to Buy pending, then declined | Pending line until approval or the next app start (declines are never reported) | StoreKit tells nothing on a decline |
| E7 | Refund (Apple revokes) | Pro goes at the next screen; Free card says it was refunded; nothing is deleted; inside the month the month comes back | 9.4: nothing made is lost |
| E8 | An unverified transaction | Not Pro; "Your purchase couldn't be checked"; Restore | Never trust an unsigned purchase, never blame the user |
| **Medium** | | | |
| E9 | The clock is set forward past day 30, then back | Once the app has seen the end, the month stays over (Gilfoyle 3) | No summary followed by Pro coming back |
| E10 | A stale Get Pro button while Pro is already on | The sheet opens on "Pro is yours… Bought with this Apple ID." Done | Two sheets, one purchase |
| E11 | Pro bought from a Pro sheet, the camera closed meanwhile | Pro is on; nothing is carried on | The action belongs to a screen that is gone |
| E12 | Pro bought inside the month | Tags go, the month stops mattering, no summary on day 31 | They already chose |
| E13 | A discount code (not free) | Apple's code sheet takes the payment; Pro arrives as a purchase | One entitlement path (9.9) |
| E14 | A code through Apple's link, outside the app | Pro at the next launch; the "Your code worked" card | The campaign pages of 9.6 |
| E15 | Purchases turned off in Screen Time | Price shown, button disabled, the Screen Time notice | A child's phone; never a dead button with no reason |
| E16 | A Split take session started in the month, finished after | Finishes as it started, tight cuts included | Rule A and 9.4 |
| E17 | Nothing recorded in the month | The short card and sheet with no numbers | No "0 takes" |
| E18 | The Day 1 video or its script deleted | No Day 1 row | Only what exists |
| E19 | Bought with another Apple ID | "No Pro on this Apple ID. If you bought it with another Apple ID…" | The commonest restore failure |
| E20 | A long localized price ("Rp 299.000") | The button label wraps to two lines; never truncated | Every storefront |
| E21 | Two cameras not supported on this iPhone | "Two cameras at once" is left out of What Pro adds | Never sell what the phone cannot do |
| **Low** | | | |
| E22 | Travel across time zones | The day count follows the phone's calendar; a day may come or go | Accepted, like N2 |
| E23 | Family Sharing, if turned on | "Shared with you through Family Sharing." | Founder 3 |
| E24 | The storefront changes (moved country) | The next price load shows the new storefront's price | StoreKit's price |

---

## 12. Empty, loading and error states

| Screen | Empty | Loading | Error |
|---|---|---|---|
| Settings, Plan | - (always a plan) | Checking card after 0.3 s, same height | Unknown: "Sayfie couldn't check your Welcome Month on this iPhone just now." Try again |
| Settings, Restore | - | "Looking for your purchase…" | Nothing found; couldn't reach the App Store |
| Get Pro, price | - | "Getting the price from the App Store…", button disabled | "Can't reach the App Store right now." Try again |
| Get Pro, purchase | - | "Waiting for the App Store…" | Didn't go through; couldn't be checked; turned off in Screen Time |
| Redeem a code | - | Apple's sheet | Apple's sheet |
| Day-31 summary | Zero use: no tiles, "Your Welcome Month is over" | The numbers are local; no spinner | The counters cannot be read: the zero version (never wrong numbers) |
| Export sheet month line | No line when nothing would change | - | - |

---

## 13. UX copy

### 13.1 Settings

| String | Where | Status |
|---|---|---|
| Settings | Gear's VoiceOver label, page title | New (record 0065 removed the page) |
| Plan | Section header | New |
| Welcome Month / 12 days left / Last day | Card title, trailing | New |
| Every Pro tool is open until 15 December. No card, nothing to cancel. After that, Sayfie stays free. | Month body | New |
| Free | Card title | New |
| Record in full quality, up to 9 minutes a take. Save and share in 720p. | Free body | **9.2, word for word** |
| As many scripts and takes as you like, with no watermark. | Free body | New |
| Your Welcome Month ended on 15 December. | Free body | New |
| Your Pro purchase was refunded, so Sayfie is free again. Everything you made stays. | Free after a refund | New |
| Sayfie Pro / Yours for good | Pro card | New (prototype's words kept) |
| Save and share in 1080p, including every take you've already recorded. | Pro body | **9.2, word for word** |
| Every Pro tool is open. | Pro body | New |
| Paid once with your Apple ID. On a new iPhone, Restore Purchases brings it back. | Pro body | New |
| Shared with you through Family Sharing. | Pro, family | New, if founder 3 says yes |
| Get Pro | Card button | SET-3's name |
| One payment of {price}. Not a subscription. / One payment. Not a subscription. | Under Get Pro | New |
| Waiting for approval. Pro turns on by itself when your purchase comes through. | Pending line | New |
| Checking your plan… | Checking card | New |
| Sayfie couldn't check your Welcome Month on this iPhone just now. / Try again | Unknown | New |
| Redeem a code / Restore Purchases | Rows | SET-3's names |
| Pro belongs to your Apple ID. There's no Sayfie account. Your Welcome Month is kept on this iPhone. | Footer (last sentence in the month only) | New, PRV-3 |
| Sayfie {version} ({build}) | Foot | New |

### 13.2 Restore (Settings and Get Pro alike)

| String | When |
|---|---|
| Looking for your purchase… | Restoring |
| Pro is back. Found on this Apple ID. You weren't charged again. | Found (Settings line); Get Pro: "Pro is back" / "Found on this Apple ID. You weren't charged again." |
| No Pro on this Apple ID. If you bought it with another Apple ID, sign in with that one in the App Store, then try again. | Nothing found |
| Couldn't reach the App Store. Check your connection, then try again. | Network |

### 13.3 Get Pro

| String | Where |
|---|---|
| Sayfie Pro | Bar title |
| Close | ✕'s VoiceOver label |
| Welcome Month: {n} days left. Buy Pro now and it stays after {date}. / Welcome Month: last day. Buy Pro now and it stays after today. | Month banner |
| Pay once. Pro is yours for good. | Headline |
| About what speaking apps charge for a month. | Under the headline (9.6's price anchor, **[VERIFY]** the category's prices before launch) |
| What Pro adds | Section |
| Save and share in 1080p, including every take you've already recorded / Takes as long as you need / Captions in your videos / Two cameras at once / B-roll from your photos and videos / Tight cuts in Split take / Four more cover styles | The list (section 5.1's rules) |
| Free stays free: no watermark, no limit on scripts or takes. | Under the list |
| {price} · One payment. Not a subscription. | Pinned price line |
| Get Pro for {price} | Buy button |
| Getting the price from the App Store… | Loading |
| Can't reach the App Store right now. / Check your connection, then try again. / Try again | Offline |
| Waiting for the App Store… | Purchasing |
| Pro is yours / Thank you. Every Pro tool is open now, and on any iPhone signed in to this Apple ID. / Done | Purchased |
| Pro is yours / Your code worked. Every Pro tool is open now. | Code |
| Pro is yours / Bought with this Apple ID. Every Pro tool is open. | Already Pro |
| The purchase didn't go through. / Try again in a moment. If the App Store says you paid, tap Restore Purchases. / Try again | Failed |
| Your purchase couldn't be checked / Tap Restore Purchases to check it again with the App Store. | Not verified |
| Purchases are turned off on this iPhone / They're turned off in Screen Time. Whoever manages Screen Time can turn them on. | Screen Time |
| Waiting for approval / Your purchase needs an OK first, from a parent or guardian, or from your bank. You can keep using Sayfie. Pro turns on by itself when it comes through. / OK | Pending |

### 13.4 The Welcome Month and the Export sheet

| String | Where | Status |
|---|---|---|
| PRO tools are open in your Welcome Month, until {date}. | The first-touch line, once | New |
| Welcome Month until {date}. After that, this take saves in 720p. | Export, month line | New |
| …, without its {captions, music and b-roll}. / After that, this take saves without its captions. | Export, variants | New |
| Your Welcome Month ends tonight. After that, … | Export, day 30 | New |
| After that, Day 1 vs today saves in 720p. | Comparison export | New |
| B-roll / Music | Export rows on Free | New |
| Kept on this take. Pro puts it in the video. | Their detail | New (the Captions row's twin) |
| Get Pro | Export sheet on Free, text button | New |

### 13.5 Day 31 and the Projects cards

| String | Where |
|---|---|
| Your Welcome Month is over | Card title; zero version's sheet title |
| In your Welcome Month you recorded {n} takes and spent {m} minutes on camera. | Card body (singulars "1 take", "1 minute"; under a minute "{s} seconds") |
| See your month / See what changes | Card button (zero: the second) |
| Sayfie stays free, with everything you need to record your first video. | Zero card body |
| Your Welcome Month / {start} to {end} | Sheet title, dates |
| takes / take; minutes on camera / minute on camera / seconds on camera; scripts / script | Tile labels |
| Your Day 1 video is kept, in "{title}". / Open / Your Day 1 videos are kept, in {n} scripts. | Day 1 row |
| What happens now | Heading |
| Everything you made stays. From today, Sayfie is free: takes up to 9 minutes, saved and shared in 720p. | Always |
| The {captions and b-roll} you added are kept, and come back with Pro. / The b-roll you added is kept, and comes back with Pro. | If used |
| Your two-camera takes keep their layout. / Takes longer than 9 minutes stay whole. | If any |
| Tools marked PRO need Pro from today. | Always |
| Keep Pro / Carry on free | Buttons |
| Pro is on / Your purchase came through. Every Pro tool is open. / Your code worked. Every Pro tool is open. | Pro-arrived card |

### 13.6 Pro moments

| String | Where | Status |
|---|---|---|
| Get Pro | Every Pro sheet and short pane, above its exit | New |
| Takes as long as you need / Free takes stop at 9 minutes, and everything you said is kept. With Pro, a take runs until you stop it. | Take-limit sheet | New |
| Free takes are 9 minutes long. This script reads in about {n} minutes. | Camera notice | Kept (`TakeLimit`), gains Get Pro |
| Free takes are 9 minutes long, so the take stopped. / What you said was kept. | Edit page notice after a later stop | Kept (`StopReason`) |
| Cuts the quiet between your sentences short when the video is joined. Part of Pro. | Tight cuts footer on Free | Changed ("Part of Pro." added) |

**Words not used:** "trial", "subscribe", "unlock", "premium", "upgrade now", "limited time", "don't miss", "only today". "Settings" in this file always means Sayfie's page; anything about iOS says "Screen Time" or "the App Store" by name (Gilfoyle 8).

---

## 14. Accessibility

### 14.1 VoiceOver order

- **Projects bar:** "Projects, heading", then "Settings, button" (and "Debug" in debug builds).
- **Settings:** "Settings, heading"; "Plan, heading"; the card as **one element** ("Welcome Month, 12 days left. Every Pro tool is open until 15 December. No card, nothing to cancel. After that, Sayfie stays free."); "Get Pro, button" (hint "Opens Sayfie Pro. One payment of $19.00."); the price line is folded into the hint, not read twice; "Redeem a code, button" (hint "Opens the App Store's code sheet."); "Restore Purchases, button"; a result line when there is one; the footer; the version.
- **Get Pro:** focus lands on "Sayfie Pro, heading"; then Close; the banner; the headline and its line; "What Pro adds, heading"; the seven lines, one element each; the free line; the Apple ID line; Restore; Redeem; the price line; the buy button. The pinned area is read last, which is where it sits.
- **State changes are announced** (section 5.2's last column); focus moves to the new title on a replaced state (Pro is yours, Waiting for approval).
- **The day-31 card:** one container, "Your Welcome Month is over, heading", the sentence, "See your month, button", "Close, button".
- **The summary:** "Your Welcome Month, heading"; the dates; **the three tiles as one element** ("9 takes, 42 minutes on camera, 3 scripts"); the Day 1 row ("Your Day 1 video is kept, in My First Video", then "Open, button", hint "Opens the script's takes."); "What happens now, heading"; the body; Keep Pro; Carry on free; the price line. The escape gesture closes it like ✕.

### 14.2 Labels for the tag

| Plan | A tile's label |
|---|---|
| Free | "Captions, Pro" (today) |
| Welcome Month | "Captions, Pro, open in your Welcome Month" |
| Pro | "Captions" |

### 14.3 Touch targets

- The gear 44 x 44 (system bar item). Every ✕ 44 x 44. Buttons 44 tall at least (the buy button 52). Rows 52. Restore and Redeem on Get Pro: 44 tall each, side by side until the text needs two lines, then stacked. The Export sheet's Get Pro and the camera notice's Get Pro: 44 tall, the notice's whole height tappable.

### 14.4 Dynamic Type

- Every text grows to AX5; nothing truncates. Card titles and their trailing counts stack at accessibility sizes. Buttons wrap their labels.
- **Get Pro's pinned area** holds the price line and the button at every size; at AX3 and up the price line moves into the scroll and only the button stays pinned, so the pinned area never takes more than a third of the screen.
- **The summary's tiles** become rows at accessibility sizes; its buttons leave the pinned area and end the scroll.
- The PRO tag grows with its label as today; the strip's tiles keep the Large Content Viewer.

### 14.5 Contrast (WCAG 2.x AA, computed on the composited colours)

| Pair | Ratio | Needs |
|---|---|---|
| `camText` on `camBg` (#1A1A1A) | 17.4 | 4.5 |
| `camText2` (white 79%) on `camBg` | 11.2 | 4.5 |
| `camText2` on a `camControl` face over `camBg` (#434343) | 6.9 | 4.5 |
| `camText` on `camControl` over `camBg` (summary tiles, notices) | 9.9 | 4.5 |
| `accent` text (rows, Open, Get Pro text) on `camBg` | 9.4 | 4.5 |
| `accent` text on black (the Projects gear, Settings page) | 11.3 | 3 (glyph) / 4.5 |
| `accentInk` on `accent` (primary buttons, filled PRO tag) | 8.5 | 4.5 |
| **Outlined PRO tag**: `accent` letters and outline on `camBg` | 9.4 | 4.5 (9 pt text) |
| Outlined PRO tag on a `camControl` tile (#434343) | 5.3 | 4.5 |
| `mint` check circle on `camBg` (purchased) | 5.3 | 3 (non-text) |
| `camText3` (white 45%) on `camBg` | **4.47, fails** | Not used for any text on these screens |

- Disabled buttons (0.45) are exempt as inactive controls, but every disabled button has a visible reason beside it (loading, purchasing, Screen Time).
- No state is told by colour alone: purchased has a check and words, failure a glyph and words, the month's tag an outline against a fill.
- **Increase Contrast:** notices and the month banner go to 100% `camBg` with a `camLine` edge; the outlined tag's outline goes to 1.5 pt.

### 14.6 Motion

| Moment | Default | Reduce Motion |
|---|---|---|
| A state replacing Get Pro's body | Cross-fade 0.25 s | Cut |
| The purchased check | Draws in 0.3 s, success haptic | Appears, haptic |
| The day-31 card arriving | Fades and slides 8 pt | Fades |
| A card dismissed | Collapses 0.2 s | Fades |
| Tags vanishing when Pro arrives | Fade 0.2 s | Cut |

---

## 15. What this changes in the spec and the records

For Gilfoyle's Step 1; nothing is written anywhere yet.

- **SET-3:** the Plan section's states and order (4.2); Get Pro is a sheet; one Restore behaviour; Redeem and Restore hidden on Pro.
- **8.13:** the Settings home's order (4.1); SET-2's Listen defaults live on Listen (Gilfoyle 10).
- **9.2:** day 31 is a card on Projects that opens the summary, never a launch sheet; the numbers and their definitions (8.2); "minutes on camera" if the founder agrees; the Welcome Month in calendar days.
- **9.3:** PRO tags in the month, outlined; the first-touch line; every Pro sheet and short pane with Get Pro; the 9-minute notice with Get Pro; the take-limit sheet once per install; the Export sheet's month line; no countdown and no reminder before the end.
- **9.4:** Rule A (nothing changes in front of the user) and the table of 2.4, with the Split take session that spans the end; B-roll and Music rows on Free's Export sheet.
- **9.6:** the price only from StoreKit; no struck-through launch price (the 9.6 line "A launch-week sale may show $19 struck through" goes, founder 5).
- **9.9:** the unknown state; the end stays once seen; the month's counters.
- **PRV-3:** the words of 13.1 and 13.2. **PRV-4:** the day-31 and Pro-arrived cards follow it (once, dismissible, never during a take).
- **SS-16:** tight cuts on Free (not built today). **STO-5:** shares the Projects card slot, after the day-31 card.
- **Record 0065, decision 3** ("every Settings in the app's words means iOS Settings"): no longer true once Sayfie has a Settings page (Gilfoyle 8).
- **Records:** a new one for the entitlement (one access check, Rule A, Rule B, the unknown state; holes N1, N3, W8) and one for the purchase flow (StoreKit 2 states, Restore, codes, pending).

---

## 16. Open questions, with my recommendation

### For the founder

1. **PRO tags in the Welcome Month.** Outlined tags where Free has filled ones, and one line explaining them once. The alternative is no tags in the month, cleaner but day 31 then reveals what was Pro all at once. **Recommend outlined.**
2. **"Minutes on camera" instead of 9.2's "minutes practised"** on the day-31 summary. It is what the number counts and fits "confident speaking English on camera". **Recommend "on camera".**
3. **Family Sharing for Pro.** Once turned on for a non-consumable, Apple does not let it be turned off again. It is generous, and it costs sales in households of learners. **Recommend off at launch**; it can be turned on later, never undone.
4. **The price anchor line** "About what speaking apps charge for a month." It is a comparison claim: if the category's prices have moved by launch, it must change or go. **Recommend keep it, checked against ELSA and BIGVU the week before submission; drop it if any doubt.**
5. **No struck-through launch price.** StoreKit gives only today's price, so a "$19" struck through would have to be typed, which breaks "never hard-coded". A launch sale is still possible; the app just shows the sale price. **Recommend drop the strike-through from 9.6.**
6. **No reminder before the month ends** (no "3 days left" card). The Export line names the end date where it matters, and Settings shows the days. **Recommend none.** If people complain the end surprised them, a single card on day 28 is the first thing to add.
7. **Day 31 as a card on Projects, not a sheet on opening.** A sheet would be seen by more people, and it is a pop-up on launch, which 9.3 rules out. **Recommend the card.**

### For Gilfoyle

1. **Rule A in code:** each screen and each take reads the access once when it opens or starts; a loss of access is applied to the next screen; a gain is pushed live. One entitlement type answers both (debt D7).
2. **The unknown state's access.** Recommend: while the Keychain cannot be read, **act as the local database's copy of the start date; if that is missing too, act as the Welcome Month for that session**, never start or end a month, retry on every return to the foreground. Nothing is taken away by an error, and the cost is a little free Pro on a rare failure.
3. **The end is sticky:** once the app has seen day 31, keep "ended" in the Keychain beside the start, so a clock moved back does not bring the month back after its summary.
4. **The month's counters:** takes saved, seconds recorded (Split take sentences and redos included, deletions not subtracted) and the scripts recorded, counted only inside the 30 days, plus "summary shown" and "first-touch line shown". The app is not launched yet, so counters added in 12a cover every real user's whole month.
5. **Offer codes for a non-consumable** through `offerCodeRedemption`: check which iOS version first supports codes for one-time purchases. If it is later than the app's minimum (iOS 18), Redeem a code on older versions opens Apple's redemption page instead, with the same words.
6. **Pending is not stored:** Ask to Buy declines are never reported, so the pending line lives in memory until Pro arrives or the app restarts.
7. **Telling a code apart** (`Transaction.offer` or `offerType`) for "Your code worked." When it cannot be told, the generic "Your purchase came through." is right too.
8. **"Settings" now means two things.** Record 0065's decision 3 made every "Settings" in the app mean iOS Settings. With Sayfie's own page back, the primers' sentences should say "iPhone Settings" ("Two taps in iPhone Settings turn them back on."), and their buttons "Open iPhone Settings". Recommend that change in 12a's copy round; this file already avoids the word for iOS.
9. **The stop line on the Edit page** (dual-camera question 10, still open): F10 needs "Free takes are 9 minutes long, so the take stopped." seen on the Edit page, and the take-limit sheet shown over it the first time.
10. **"What Pro adds" from the build:** the list in code from what is shipped and what this phone supports (two cameras, music); and SET-2's Listen defaults reworded in the spec, since Listen remembers its own voice and speed.

---

## 17. For the UI designer

A new `design/pro/pro.pen` (read `design/edit-page/`, `design/camera-tools/` and `design/dual-camera/` designs as reference; never open, copy or edit an existing `.pen`), exported to `design/pro/exports/`:

1. Projects with the gear (10.1) and with the day-31 card (10.17).
2. Settings: Welcome Month, Free, Pro, a restore result, the unknown state (10.2, 10.3), and the 12b layout as a ghost (10.4); Welcome Month at AX5 (10.5).
3. Get Pro: loading, ready in the month and on Free, offline, purchasing, purchased, failed, pending (10.6 to 10.12).
4. The Dual Pro sheet and the Captions short pane with Get Pro (10.13, 10.14).
5. Export sheet in the month and on Free with a month-made take (10.15, 10.16).
6. The summary, full and zero, default and AX5 tiles (10.18).
7. The camera's 9-minute notice with Get Pro, the take-limit sheet, Tight cuts on Free and in the month (10.19, 10.20).

On the board: the filled and outlined PRO tags side by side on `camBg`, on a `camControl` tile, on the strip and in a pane bar, at 100% and at Increase Contrast; the Plan card's states; Get Pro's pinned area at default, AX3 and AX5; the success, pending and notice glyphs; the contrast pairs of 14.5.

Related: [[ux]] and [[spec]] in `design/dual-camera/`, `design/edit-page/`, `design/camera-tools/`; [[SAYFIE]]; [[decisions]].
