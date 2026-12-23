Storage and Privacy UI spec (slice 12b, 2026-11-23): Settings' "Storage and privacy" group, the Privacy page (the promise, seven facts, permissions, diagnostics, the policy), the Storage page (the numbers and the breakdown, the backup line, Split takes in progress, takes largest first, Day 1 videos, Select and Delete), and the two storage cards on Projects; drawn as HTML mockups at 414 x 896 because pen.dev was blocked.

**Status: for the founder's approval.** Drawn from the approved [[ux]] (founder answers 1 to 6 and Gilfoyle's review of 2026-11-23): the Photos sentence in the confirmation, the card order almost full, Pro is on, day 31, Sayfie uses {size}; no almost-full card under 500 MB; Crash reports as fact 7; Speech recognition on the Privacy page; the voice feature named "Pause on silence"; the refused sweep's videos in Other files with a notice and **Delete them** (Save to Photos for them waits).

# Storage and Privacy - spec for engineers

Related: [[ux]] (this folder's `ux.md`: flows, rules, edge cases E1 to E22, every state, copy in section 10, accessibility in 11), the Pro [[spec]] (`design/pro/spec.md`: Settings, the Plan card, the Projects card slot), `design/select-delete/` (Select mode, the Delete dock), [[brand]], records 0018, 0061, 0067, 0082, 0103, 0105.

`ux.md` stays the source for behaviour, copy and VoiceOver. This file adds the look, the numbers, the components, and the places where the drawing departs from `ux.md` (section 2).

---

## 1. Files

**pen.dev did not run.** Its first call returned that the account's plan usage limit was reached and every design tool was blocked (upgrading is a spend, so it is the founder's call). So, as the brief says for that case, the screens are **static HTML/CSS mockups rendered to PNG by headless Chrome**, and there is **no `storage-privacy.pen`**. No `.pen` file was opened, copied or written; the SHA-256 of the 20 `.pen` files under `design/` was the same before and after.

| What | Where |
|---|---|
| Exports, 2x (828 x 1792 for a screen; the "whole page" and AX5 frames are taller, with a cyan line where the XR screen ends) | `design/storage-privacy/exports/*.png` |
| Parts: tokens, the type scale with its AX5 sizes, every row, card, notice, button and system sheet | `design/storage-privacy/mockup/lib.mjs` |
| Screens and boards, one data set across all of them | `design/storage-privacy/mockup/screens.mjs` |
| Rebuild every PNG (`node design/storage-privacy/mockup/build.mjs`, about 30 s; pass id prefixes to rebuild some) | `design/storage-privacy/mockup/build.mjs`, `style.css`, `html/` (the generated pages) |
| Every contrast ratio in section 9 (`python3 -I design/storage-privacy/mockup/contrast.py`) | `design/storage-privacy/mockup/contrast.py` |
| Fonts (copied from `sayfie-app/Sayfie/Resources/Fonts`), stand-in pictures (from `design/pro/images`), Lucide icons standing in for SF Symbols | `design/storage-privacy/mockup/assets/` |

The mockups use the app's own Bricolage Grotesque and Plus Jakarta Sans, at the app's sizes and weights, with the optical size axis pinned to each style's Large size as `Theme+Type.swift` does. System sheets and alerts use the Mac's SF Pro. Icons are Lucide, so their drawing differs from SF Symbols; section 3.3 names the symbol to build with.

| # | Export | Shows |
|---|---|---|
| 00a | `00a-board-rows.png` | 1 the take row: favorite, not saved; saved to Photos; two cameras; unfinished; a Split take take; a Day 1 video; the missing file; a long title; pressed; Select mode not picked and picked. 2 the session row under and over 30 days, in Select mode. 3 the numbers and the breakdown with and without Other files, empty, counting, after a delete, at AX5 |
| 00b | `00b-board-states-and-contrast.png` | 4 Settings' Storage row in its five states. 5 the backup line: excluded, failed, retrying, Increase Contrast, and the refused sweep (E2). 6 Diagnostics in its four states. 7 the free and room lines. 8 the two Projects cards. 9 the glyph map. 10 every contrast pair, measured |
| 01a | `01a-settings-welcome-month.png` | Settings: Plan (Welcome Month), then Storage and privacy with its footer, the version |
| 01b | `01b-settings-backup-failed.png` | The backup exclusion failed: the triangle before "4.8 GB" |
| 01c | `01c-settings-welcome-month-ax5-whole-page.png` | Settings at AX5, the whole page |
| 02a | `02a-privacy-top.png` | Privacy: the promise card, facts 1 to 5 |
| 02b | `02b-privacy-facts-4-to-7-crash-reports.png` | Scrolled: facts 4 to 7 with Crash reports, What Sayfie can use |
| 02c | `02c-privacy-end.png` | The end: permissions, Diagnostics with a file, the policy row |
| 02d | `02d-privacy-diagnostics-empty.png` | Diagnostics "Empty", both actions at 45% |
| 02e | `02e-privacy-backup-failed-fact-3.png` | Fact 3 failed: `exclamationmark.icloud` in `accent`, "iCloud Backup" |
| 02f | `02f-privacy-delete-diagnostics-alert.png` | Delete the file: the system alert |
| 02g | `02g-privacy-whole-page.png` | Privacy at Large, the whole page |
| 02h | `02h-privacy-ax5-whole-page.png` | Privacy at AX5, the whole page |
| 03a | `03a-storage-top.png` | Storage: the numbers with the breakdown, the backup line, Select, the first session |
| 03b | `03b-storage-lists.png` | Scrolled: Select pinned under the inline title, the two sessions, takes largest first |
| 03c | `03c-storage-lists-end-day-1-videos.png` | The end: "16 more takes" scrolled past, Day 1 videos |
| 03d | `03d-storage-select-three.png` | Select mode, three takes picked: "3 selected · 1.2 GB", the marks, the Delete dock |
| 03e | `03e-storage-confirmation.png` | The confirmation: "Delete 3 takes?" with the favorite and "2 are only on this iPhone." |
| 03f | `03f-storage-after-delete.png` | After the delete: 3.6 GB, "3 takes deleted. 1.2 GB freed.", 22.5 GB free, 21 takes |
| 03g | `03g-storage-backup-failed.png` | The failed backup notice above the numbers, with Retry |
| 03h | `03h-storage-empty.png` | Empty: 2 MB, Takes 0 "0 KB", no Select row, "No takes yet" |
| 03i | `03i-storage-counting.png` | Counting after 0.3 s: the spinner and "Counting…" at the total's height, the lists already there |
| 03j | `03j-storage-ax5-rows.png` | AX5: the numbers, the breakdown stacked, a session row and a take row |
| 03k | `03k-storage-unmatched-videos.png` | E2, the sweep refused: "Sayfie found 14 videos it can't match to a take", Delete them, 2.34 GB in Other files |
| 04a | `04a-projects-sayfie-uses-5gb.png` | Projects with "Sayfie uses 5.1 GB" |
| 04b | `04b-projects-iphone-almost-full.png` | Projects with "Your iPhone is almost full" |
| 04c | `04c-projects-almost-full-day-31-waiting.png` | Almost full showing, day 31 waiting behind it (annotated) |
| 04d | `04d-projects-next-open-day-31.png` | The next open after Close: 12a's day 31 card |
| 04e | `04e-storage-from-projects.png` | Storage pushed from the card: Back reads "Projects" |

**The data set** (today is 23 November 2026): a 64 GB phone with 21.3 GB free; Sayfie uses 4.8 GB = Takes 24, 4.45 GB + Split takes in progress 2, 180 MB + Day 1 videos 3, 36 MB + Thumbnails and cache 42 MB + Scripts and app data 6 MB + Other files 84 MB. Settings' Storage row says "4.8 GB" (not `ux.md`'s "2.4 GB") so every screen agrees.

---

## 2. Where I depart from `ux.md`, and why

| # | `ux.md` | Drawn | Why |
|---|---|---|---|
| 1 | Take and Day 1 rows: a 40 x 56 (9:16) picture | The built `TakeThumbnail`, 64 x 64, radius 6, with its built badges (Dual, Split, Day 1) | The same picture the user knows from the Takes page; the badges already say "two cameras" and "Day 1" at a glance; a second thumbnail size would be a new component for no gain |
| 2 | The lists drawn as one group | Every take, session and Day 1 video is its **own dark card** (`camBg`, radius 8), 10 apart | As the Takes and Projects pages (record 0067): the picked card's 2 pt accent ring and the pressed face are per card, so Select mode needs nothing new |
| 3 | Session Continue and Delete: secondary, small, 44 tall, 120 wide | Continue secondary small with `video`; Delete destructive small (`rec` outline) with `trash`; both 30 drawn, 44 touch, hugging their words | The built unfinished take card's Keep and Delete (record 0061) are exactly this pair; two looks for the same pair on two pages would read as two meanings. At accessibility sizes both go full width, stacked |
| 4 | Failed backup: Retry as a secondary button, 44 | NoticeBand's built action: Retry as text, `footnoteStrong` `accent`, under the lines, 44 touch | A `camControl` button on a `camControl` notice has no edge. The camera's PRV-5 notice already uses this action, so Retry looks the same in both places |
| 5 | Breakdown sizes in `camText2` | Name `row` `camText`, count `row` `camText2` in a 40 wide right-aligned column, size `row` `camText` in a 72 wide right-aligned column, tabular digits | The size is what the row is for; the count is the secondary number. Columns line the units up |
| 6 | Empty: centred `barCompact` title and `row` sentence | The built `EmptyState`: `IconTile` (44, `camControl`, `film` 22), `headline` title, `subheadlineMedium` sentence, left aligned | The app's one empty state (Takes, Projects); a second, centred one would be new |
| 7 | Select row "Cancel" leading, count trailing (7.7) | The built order: the count at the leading edge (`subheadline` `camText2`), Cancel at the trailing edge | As built on Takes and Projects |
| 8 | Not stated | The Developer group (debug builds only) is not drawn | `ux.md` 2.1 leaves it to Gilfoyle; it sits last, in the same row style |
| 9 | The E2 notice offers Save to Photos and Delete them | **Delete them** only | Gilfoyle 3: Save to Photos for these waits |
| 10 | Room line "about 17 hours" and "51.0 GB" (7.11) | "about 18 hours", "51 GB" | What `SpaceLeft` and `ByteCountFormatter` give for 51 GB at 47 MB a minute |

---

## 3. Tokens and type

### 3.1 Colours (all built, `Assets.xcassets`; nothing new)

| Token | Value | Used for here |
|---|---|---|
| black | #000000 | Every page, the Select row, the Delete dock |
| `camBg` | #1A1A1A | Groups, the promise card, every list card |
| `camText` | #FFFFFF | Titles, sizes, the total, breakdown names and sizes, fact titles, the failed notice's title |
| `camText2` | white 79% | Line 2 and 3, values, counts, headers, footers, the backup line, fact sentences, the Select count |
| `camControl` | white 18% | NoticeBand, the secondary button, the IconTile, a pressed card |
| `camLine` | white 16% | Hairlines in groups, the inline bar's edge, the dock's edge while cards pass under, the notices' edge under Increase Contrast |
| `accent` | #F0B449 (Increase Contrast #FFC766) | Back, Select, Cancel, action rows, Retry, Delete them, the triangle, the star, the failed glyphs, the picked mark |
| `accentInk` | #2E2008 | The picked mark's check |
| `rec` | #E1573A | The dock's Delete, a session card's Delete (both built) |

`camText3` is not used for any text (it fails 4.5:1, section 9).

### 3.2 Type (the built `Theme` styles; sizes at Large, they scale with the text style in brackets)

| Style | Face | Used for |
|---|---|---|
| `largeTitle` 34 | Bricolage Bold (largeTitle) | "Settings", "Privacy", "Storage" |
| `title` 28 | Bricolage Bold (title1) | The total, "4.8 GB" |
| `headline` 20 | Bricolage SemiBold (title3) | The promise card, "No takes yet", "Welcome Month" |
| `bar` 18 | Bricolage SemiBold (headline) | The inline title once scrolled |
| `barCompact` 16 | Bricolage SemiBold (callout) | The Projects card title |
| `subheadline` 15 | Jakarta SemiBold (subhead) | Select / Cancel, the count, action rows |
| `subheadlineBold` 15 | Jakarta Bold (subhead) | A row's size, large buttons |
| `subheadlineMedium` 15 | Jakarta Medium (subhead) | The empty sentence |
| `row` 14 | Jakarta Medium (callout) | Row labels and values, free and room lines, breakdown, fact sentences, the freed line, the card body |
| `rowBold` 14 | Jakarta Bold (callout) | Fact titles, a take or session row's title, "12 days left" |
| `footnote` 13 | Jakarta Medium (footnote) | NoticeBand message |
| `footnoteStrong` 13 | Jakarta SemiBold (footnote) | Section headers, "Sayfie uses", the notice title, the notice action, small buttons |
| `captionMedium` 12 | Jakarta Medium (caption1) | Line 2 and 3, footers, the Other files sentence, "16 more takes", the version |

### 3.3 Glyphs (SF Symbols to build with; board 00b section 9)

| SF Symbol | Size, colour | Where |
|---|---|---|
| `iphone` | 18 `camText2` (fact), 12 `camText2` (line 3) | Fact 1; "Only on this iPhone" |
| `waveform` | 18 `camText2` | Fact 2 |
| `icloud.slash` | 18 (fact), 14 (notice), `camText2` | Fact 3; the backup line |
| `exclamationmark.icloud` | 18 (fact), 14 (notice), `accent` | Fact 3 failed; the failed notice |
| `square.and.arrow.up` | 18 `camText2` | Fact 4 |
| `person.crop.circle.badge.xmark` | 18 `camText2` | Fact 5 |
| `bag` | 18 `camText2` | Fact 6 |
| `ladybug` | 18 `camText2` | Fact 7 |
| `photo` | 12 `camText2` | "Saved to Photos" |
| `clock` | 12 `camText2` | "Untouched for N days" |
| `exclamationmark.triangle` | 16 `accent` (Settings), 12 `camText2` (line 3), 14 `accent` (E2 notice) | Settings' Storage row when the exclusion failed; "The video is missing"; the E2 notice |
| `arrow.up.right` | 16 `accent` | Privacy policy |
| `video` | 14, the button's colour | Continue |
| `trash` | 14 or 18, `rec` | A session's Delete, the dock |
| `film` | 22 `camText2` in the IconTile | The empty state |
| `chevron.right` | 16 `camText2` | Rows that push or open iPhone Settings |
| `checkmark.circle.fill` / `circle` | 22 | The selection mark (built) |

Check each name with `NSImage(systemSymbolName:)` before building (a spec name has been wrong before).

---

## 4. Components

### 4.1 Built, used as they are

`SettingsView`'s section header, group, chevron row, action row, hairline and footer; `NoticeBand` (with 12a's title line and its action); `ProjectsCard`; `TakeThumbnail` and its badges; `DarkCardButtonStyle`; `SelectRow`; `SelectionMark`; `DeleteDock`; `EmptyState` with `IconTile`; `EditButtonStyle` (secondary and destructive small, secondary and primary large, text); the system confirmation dialog and alert.

### 4.2 Changed

| Component | Change |
|---|---|
| Settings chevron row | An optional leading glyph before the value (the triangle, 16 `accent`, 6 before the value); a value that is a spinner. At accessibility sizes the value (and the glyph) moves under the label, 4 apart |
| `SelectionDeleteCopy` / `TakeLabel.takeDeleteMessage` | Gain the Photos sentence ("It's only on this iPhone." / "{n} are only on this iPhone." / "All {n} are only on this iPhone.") and Day 1 videos; the Takes page says it too (founder 1) |
| `SelectRow`'s count | Gains the size: "3 selected · 1.2 GB" |

### 4.3 New

| Component | Spec |
|---|---|
| **StorageTakeRow** | A `DarkCardButtonStyle` card. Padding 8 top, 8 bottom, 8 leading, 14 trailing (2 in Select mode, where the 44 mark slot follows). `TakeThumbnail` 64, then 12, then the words column (2 between lines): line 1 the script title `rowBold` `camText`, one line with a tail ellipsis at default sizes, the star (`star.fill` 12 `accent`) 4 after it; line 2 `captionMedium` `camText2` ("Take 3 · 8 min 46 sec · 12 Oct", "· 2 cameras" for a two-camera take; "Unfinished take" for an unfinished one; "Day 1 · 30 sec · 3 Oct" for a Day 1 video); line 3 the glyph (12, 5 before the words) and "Only on this iPhone", "Saved to Photos" or "The video is missing", `captionMedium` `camText2`. The size trailing, `subheadlineBold` `camText`, tabular digits, its top 9 below the card's padding (on line 1's baseline), 12 from the words. Cards 10 apart |
| **StorageSessionRow** | A card, not a button. Padding 10 top, 14 sides, 12 bottom. Line 1 the title `rowBold` `camText` (one line, tail ellipsis) and the size `subheadlineBold` `camText` trailing, 12 apart, on one baseline; line 2 "Split take · 4 of 9 sentences · 12 Oct"; line 3 from 30 days `clock` "Untouched for 42 days"; 10 under, Continue and Delete side by side, 8 apart. In Select mode the buttons hide, padding bottom 10, the size moves beside the mark and the card is picked by a tap |
| **StorageNumbers** | A `camBg` group. Padding 16 sides, 16 top, 14 above the hairline. "Sayfie uses" `footnoteStrong` `camText2`; 2; the total `title` `camText`; the freed line `row` `camText` (5 s only); 4; the free line and the room line `row` `camText2`. A `camLine` hairline inset 16 at the leading edge, running to the trailing edge; then the breakdown, 6 top, 8 bottom |
| **BreakdownRow** | Not a button. Padding 7 top and bottom, 16 sides. Name `row` `camText` (flexible), count `row` `camText2` right-aligned in 40, size `row` `camText` right-aligned in 72, 8 apart, one baseline. Other files carries a second line, `captionMedium` `camText2`, 2 under, 44 clear of the trailing edge. At accessibility sizes: the name, then "24 · 4.45 GB" in `camText2` under it |
| **PrivacyFactRow** | Not a button, one VoiceOver element. Padding 14 top and bottom, 16 sides. Glyph 18 `camText2` (1 down, in an 18 wide column), 12, then the title `rowBold` `camText`, 2, the sentences `row` `camText2`. Hairlines between facts inset 46 (to the words). At accessibility sizes the glyph hides and the hairlines inset 16 |
| **The promise card** | `camBg`, radius 8, padding 16, `PrivacyPromise.text` in `headline` `camText`, no glyph, no quotes |

---

## 5. Settings (01a to 01c; board section 4)

- **Unchanged above:** the Plan section as built in 12a (`design/pro/spec.md` 5.1, 5.2).
- **Storage and privacy:** 28 under the Plan footer. Header "Storage and privacy" (`footnoteStrong` `camText2`, 16 in, 8 above the group). One group: **Storage** (52, label `row` `camText`, value "4.8 GB" `row` `camText2`, `chevron.right` 16 `camText2`, 12 from the trailing edge), a hairline inset 16, **Privacy** (52, chevron). Footer, 8 under: `PrivacyPromise.text` in `captionMedium` `camText2`, 16 in.
- **Foot:** "Sayfie 1.0 (42)", 32 under the footer, as built.
- **The Storage row by state:** counting under 0.3 s: no value; longer: a small spinner (16) where the value goes; counted: the size; the exclusion failed: the triangle (16 `accent`) 6 before the size; the count failed: no value. The value comes from the cached total (no waiting on the disk).
- **AX5 (01c):** rows grow (padding 14 / 12 / 14 / 16), the value moves under the label; the chevron stays at the trailing edge, centred on the row; the footer wraps; nothing truncates.

## 6. Privacy (02a to 02h)

- **Pushed** from Settings: Back "Settings"; large title "Privacy". The page scrolls; once the large title scrolls under, the bar shows "Privacy" inline (`bar`, centred) over black with a `camLine` hairline. Column x 20, 374 wide.
- **The promise card** right under the title (18 below it).
- **On this iPhone:** 28 under the card; header; one group of seven `PrivacyFactRow`s (1 scripts and videos, 2 voice with "Pause on silence", 3 iCloud Backup, 4 what leaves, 5 no account, 6 purchases, 7 crash reports). Copy: `ux.md` 10.2 word for word.
- **Fact 3 failed (02e):** `exclamationmark.icloud` in `accent`, "iCloud Backup", PRV-5's sentences. Never red.
- **What Sayfie can use:** 28 under; four chevron rows: Camera, Microphone, Photos ("Adds only"), Speech recognition. A chevron only on a row that opens iPhone Settings (On or Off); "Not asked yet" has no chevron and is not a button, so its value sits 12 from the trailing edge. Footer: "Sayfie asks for each one the first time a tool needs it. To change one, tap it to open iPhone Settings."
- **Diagnostics:** 28 under; "Diagnostics file" with its value and no chevron (not a button), then the action rows Share the file and Delete the file (`subheadline` `accent`, 52). States (board section 6): a file; Empty (both actions at 45%); Preparing… (a 16 spinner and "Preparing…" in `camText2` in Share's place, Delete at 45%); Can't be read (Share at 45%, Delete enabled). Footer: PRV-7's sentence.
- **Delete the file (02f):** the system alert "Delete the diagnostics file?" / "It holds only counts and error codes. Sayfie starts a new one as it goes." / Cancel, **Delete file** (destructive). After: the value reads "Empty" and VoiceOver announces "Diagnostics file deleted."
- **Privacy policy:** 28 under; a one-row group, "Privacy policy" (`subheadline` `accent`) with `arrow.up.right` 16 `accent` at the trailing edge; footer "Opens sayfie.app." It opens `https://sayfie.app/privacy` in Safari's in-app view. **Founder 6:** the page must be live before App Review.

## 7. Storage (03a to 03k, 04e; board sections 1 to 3, 5, 7)

### 7.1 The page, top to bottom (03a, 03b)

- **Pushed** from Settings (Back "Settings") or from a Projects card (Back "Projects", 04e). Large title "Storage"; inline "Storage" once scrolled, as Privacy. Column x 20, 374 wide. One list (lazy), so hundreds of takes scroll smoothly.
- **The numbers** (`StorageNumbers`) right under the title. **12** under it, the backup line (NoticeBand, `icloud.slash`, message in `camText2`).
- **8** under, the **Select row** (44, black, pins under the bar once the list scrolls under it, as built). Hidden when there is nothing to select (03h).
- **4** under, **Split takes in progress** (only when there is one): header, then the session cards oldest first, 10 apart.
- **24** under, **Takes, largest first** with "24 takes" at the header's trailing edge (`footnoteStrong` `camText2`; under the title at accessibility sizes); the take cards, 10 apart, largest first, equal sizes newest first.
- **Day 1 videos** (only when there is one): 24 under the last take; header; cards 10 apart, largest first.
- The list's end clears the home indicator by 34; in Select mode it clears the dock.

### 7.2 Select and Delete (03d, 03e)

- **Select** turns the whole page into Select mode (record 0067): the count at the Select row's leading edge, "3 selected · 1.2 GB" (`subheadline` `camText2`), **Cancel** at the trailing edge; every card shows its mark in a 44 slot at the trailing edge; the session cards hide their buttons; the dock rises (black, `camLine` edge while cards pass under, Delete destructive large with `trash`, padding 12 top, 20 sides, 8 above the home area). A picked card gets the 2 pt `accent` ring and the filled mark. No Select all.
- **The confirmation** is the system dialog: title "Delete 3 takes?", message "This deletes their videos (1.2 GB). 1 of the takes is a favorite. 2 are only on this iPhone.", destructive "Delete 3 takes", Cancel. The other cases (one take, sessions only, Day 1 videos only, a mix) take `ux.md` 5.7's words.
- **After (03f):** the rows collapse (0.2 s; a fade under Reduce Motion), the mode ends, focus returns to Select. The total cross-fades to "3.6 GB" and "3 takes deleted. 1.2 GB freed." shows under it for 5 s (`row` `camText`, announced). The free line is read again (iOS may release the space a little later, E9). The takes header reads "21 takes".
- **A failure:** the built alert "Couldn't delete" / "Nothing was deleted. Try again."

### 7.3 States

| State | Drawn | What changes |
|---|---|---|
| Counting, after 0.3 s | 03i | The total's place shows an 18 spinner and "Counting…" (`row` `camText2`) at the total's height; no breakdown yet; the free and room lines come separately; the lists show as soon as the rows are read |
| Empty | 03h | Total "2 MB"; Takes 0, "0 KB" (always shown) and Scripts and app data; the backup line; 36 under it the empty state; no Select row, no sessions, no Day 1 |
| The exclusion failed | 03g | The failed notice moves to the top, above the numbers (12 between): `exclamationmark.icloud` 14 `accent`, title `footnoteStrong` `camText`, message `footnote` `camText2`, Retry under the lines. Retrying: a 14 spinner and "Checking…" in `camText2`, disabled. It worked: back to the normal line under the numbers, announced. Failed again: stays, announced |
| The sweep refused (E2) | 03k | A notice at the top: `exclamationmark.triangle` 14 `accent`, "Sayfie found 14 videos it can't match to a take" / "They're kept until you decide." / **Delete them** (opens a confirmation). Their real size is in Other files, which then carries its own line (open question 3) |
| Free space unknown | board 7 | The free line reads "Sayfie can't tell how much space is free on this iPhone."; no room line; no almost-full card |
| Room line | board 7 | Under an hour "Room for about 40 min of 1080p video."; under 500 MB "Room for about 5 min. Keep the next take short."; under 150 MB "No room for a new take. Delete a take here, or free space in iPhone Settings." Always `camText2`: words, not colour, carry it |
| The missing file (E5) | board 1 | The picture's place is a `camControl` square; size "0 KB"; line 3 `exclamationmark.triangle` "The video is missing"; still selectable |

### 7.4 Taps

- A take card: its Edit page over Storage (an unfinished take: its script's Takes page). A Day 1 card: its script's Takes page. A session card: not a button; Continue opens the Split take camera, Delete the built confirmation with its size.
- Pressed: the card's face turns `camControl` (built).

## 8. Projects (04a to 04d; board section 8)

- **`ProjectsCard` as built**, in the one card slot (6 under the large title, 4 above the Select row; scrolls with the cards; hidden in Select mode). No glyph. Title `barCompact` `camText`; Close (`xmark` 16 `camText2`, 44 x 44); body `row` `camText2`, 4 under; **Open Storage** secondary large, 12 under.
- **Sayfie uses 5.1 GB** / "Your takes are kept on this iPhone. Storage lists them largest first, so it's easy to choose what to keep." (04a)
- **Your iPhone is almost full** / "1.6 GB is free on this iPhone, and Sayfie uses 3.1 GB. Storage lists what Sayfie keeps, largest first." (04b)
- **One card at a time** (04c, 04d): almost full, Pro is on, day 31, Sayfie uses {size}. A waiting card shows only after the first is done **and** Projects opens again, never straight after Close. The day 31 card is 12a's, unchanged.
- **Open Storage** pushes Storage with Back "Projects" (04e); the card is done and has gone when Back returns.

---

## 9. Accessibility

### 9.1 VoiceOver

As `ux.md` 11.1, with these from the drawing:

- **A take card** is one element (title, take, favorite, length, date, "only on this iPhone", size in words), trait button; in Select mode the built hints and the selected trait. The badge is not read separately ("2 cameras" is in line 2).
- **A session card** is a container: its words as one element, then Continue and Delete.
- **A breakdown row** is one element ("Takes, 24, 4.45 gigabytes"); **the numbers** one element; **a fact** one element; **the backup line** and **the E2 notice** one element each, the action a separate button.
- **The triangle** on Settings' Storage row reads "needs attention".
- **Sizes in words** through an accessibility label ("412 megabytes"), never "MB".

### 9.2 Dynamic Type at AX5 (01c, 02h, 03j; board 3)

| Part | At AX5 |
|---|---|
| Settings rows, permission rows, the diagnostics row | The value moves under the label (4 apart); the row grows (padding 14); the chevron stays at the trailing edge |
| Facts | The glyph hides; the title and the sentences wrap; hairlines inset 16 |
| A take card | The picture above the words; the title wraps with the star after its last word; line 2 wraps; line 3 without its glyph; the size last, on its own line; in Select mode the mark stays at the trailing edge, top |
| A session card | The title, line 2, line 3 and the size each on their own lines; Continue and Delete full width, stacked, 8 apart |
| The numbers | The total grows with `title`; the free and room lines wrap; breakdown rows stack (name, then "count · size") |
| Section headers with a count | The count moves under the title |
| The Select row and the dock | As built |
| Notices | Grow; the action stays under the lines |

### 9.3 Contrast (WCAG 2.x, composited; `mockup/contrast.py`; board 00b section 10)

| Pair | Ratio | Needs |
|---|---|---|
| `camText` on `camBg` (titles, sizes, the promise, fact titles) | 17.40 | 4.5 |
| `camText2` on `camBg` (bodies, values, lines 2 and 3, counts) | 11.16 | 4.5 |
| `camText2` on black (headers, footers, the Select count) | 12.74 | 4.5 |
| `camText2` on `camControl` over black (the backup line) | 9.09 | 4.5 |
| **`camText` on `camControl` over black (the failed notice's title)** | **13.60** (`ux.md` estimated about 13.6) | 4.5 |
| `accent` on `camBg` (action rows, the triangle, the star) | 9.39 | 4.5 |
| **`accent` on `camControl` over black (the failed glyph, Retry, Delete them)** | **7.34** (`ux.md` estimated about 7.4) | 4.5 |
| `accent` on black (Back, Select, Cancel, the gear) | 11.33 | 4.5 |
| `camText` on `camControl` over `camBg` (Continue) | 9.86 | 4.5 |
| `rec` on `camBg` (a session card's Delete) | **4.66**, a narrow pass | 4.5 |
| `rec` on black (the dock's Delete) | 5.63 | 4.5 |
| `camText2` ring on `camBg` (empty mark, non-text) | 11.16 | 3 |
| `accent` ring on `camBg` (picked card, non-text) | 9.39 | 3 |
| `accentInk` check on `accent` (non-text) | 8.54 | 3 |
| `accent` on the system dialog grey #2C2C2E (Cancel) | 7.52 | 4.5 |
| Increase Contrast `accent` on `camBg` | 11.28 | 4.5 |
| Increase Contrast `accent` on `camControl` over black | 8.82 | 4.5 |
| `accent` on `camControl` over `camBg` (the star on a pressed card) | 5.32 | 4.5 |
| `camText3` on `camBg` / on black | 4.47 / 4.41, **fail** | Not used for any text |

- Nothing is told by colour alone: "Only on this iPhone" and "Saved to Photos" differ in words and glyph; the failed backup has words and its own glyph; Untouched has words; permission values are words.
- **Increase Contrast:** notices gain a `camLine` edge; `accent` takes #FFC766 (built).

### 9.4 Touch targets

- Rows 52, whole row. Action rows 52. Take and Day 1 cards: the whole card (80 tall at default). The selection mark is inside the full-card target.
- Continue, Delete (session), Retry, Delete them: 30 drawn, **44 touch** (`contentShape`), as built for small buttons and notice actions; side by side they are about 96 and 80 wide.
- Select / Cancel 44 tall; Close on the card 44 x 44; the dock's Delete 44 tall, full width.

---

## 10. Open questions

### For the founder

1. **pen.dev's plan limit.** The tool refused to run, so this round is HTML mockups and there is no `.pen`. Upgrading the plan is a spend; say if the next design rounds should go back to pen.dev, or stay on HTML mockups (they are rebuilt by one command and use the app's real fonts).

### For Gilfoyle

1. **"Zero KB".** `ByteCountFormatter` with `.file` prints 0 bytes as "Zero KB"; `ux.md` and the drawing say "0 KB". Set `allowsNonnumericFormatting = false` on the formatter Storage uses (and check whether `TakeLabel.size` should do the same).
2. **Two decimals.** The formatter prints "4.45 GB", "2.34 GB", "3.25 GB" (drawn that way) next to the total's "4.8 GB". Fine by me; say if the breakdown should round to one decimal.
3. **The capacity.** `volumeTotalCapacity` reads about 63.9 GB on a 64 GB phone (formatted, possibly "63.87 GB"). The drawing says "of 64 GB" as iPhone Settings does; decide whether to round to the marketed size or show what the volume reports.
4. **Other files in E2.** Its sentence says "Sayfie clears them 7 days after finding them", which is untrue for the refused sweep's videos ("kept until you decide"). Drawn with a new line, "14 videos Sayfie can't match to a take. They're kept until you decide."; this needs `ux.md` copy and a confirmation for **Delete them** ("Delete 14 videos?" and its message are not in `ux.md` 10.3).
5. **Session buttons** (departure 3): built small pair (as the unfinished take card) versus `ux.md`'s 44 tall, 120 wide secondary pair. I recommend the built pair; the red Delete at 4.66:1 is a narrow pass.
6. **The thumbnail** (departure 1): 64 square `TakeThumbnail` versus `ux.md`'s 40 x 56. I recommend the built one.

---

## Gilfoyle's review (2026-11-23)

Read against `ux.md` and the screens in `exports/`; the copy, the numbers and the measured contrast hold.

- **Gilfoyle 1, accepted:** one size formatter for Storage, cards and confirmations, with `allowsNonnumericFormatting = false`, so 0 bytes reads "0 KB".
- **Gilfoyle 2 and 3:** the formatter's own output everywhere ("4.45 GB" beside "4.8 GB" is the same rule the take cards use); the capacity rounded up to the marketed size (64, 128, 256 GB) the way iPhone Settings shows it. Settled in Step 1.
- **Gilfoyle 4, copy written:** the E2 notice and row as drawn ("Sayfie found 14 videos it can't match to a take" / "They're kept until you decide."; "14 videos Sayfie can't match to a take. They're kept until you decide."). Delete them asks: "Delete 14 videos?" / "They aren't part of any take. This frees 2.34 GB." **Delete 14 videos** (destructive) and Cancel.
- **Gilfoyle 5 and 6, accepted:** the built small button pair and the built 64 pt `TakeThumbnail`; built parts win over new ones.
- **Note:** `03k`'s blue annotation sits over the empty state's text; it is a designer's note, not part of the screen.

## Approved

The founder approved the design on 2026-11-23 ("approve"); HTML mockups stay the design tool from here on ("html saja").
