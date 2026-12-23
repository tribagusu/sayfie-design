Storage and Privacy UX (slice 12b, 2026-11-23): Settings becomes Plan, then one "Storage and privacy" group (Storage with Sayfie's size, Privacy) with the promise word for word as its footer; a Privacy page holds the promise, what stays on this iPhone, what Sayfie can use, the diagnostics file with Share and Delete, and the policy link; a Storage page shows Sayfie's size, the phone's free space, a breakdown that adds up, the backup line, Split takes in progress (30 days untouched marked, Continue and Delete), takes largest first and Day 1 videos, one Select and one Delete; a calm card on Projects at 2 GB, 5 GB, every 5 GB or under 2 GB free, one card at a time; with flows, XR wireframes, edge cases by severity, states, copy, accessibility and open questions.

# Storage and Privacy - UX

Written by the ux-designer on 2026-11-23 for slice 12b. Related: [[context]], [[product]], [[brand]], [[decisions]]; `design/pro/` [[ux]] and [[spec]] (the Settings page, the Projects cards, rows and sheets); `design/select-delete/` (Select and the Delete dock); [[SAYFIE]] 8.13, 8.14, 10, 10.1.

**Sources read** (nothing in `repo/` changed, no `.pen` opened): `SAYFIE.md` on `main`: 8.13 (SET-1 to SET-6), 8.14 (STO-1 to STO-11), section 10 and its table, 10.1 (PRV-1 to PRV-7), 10.2 (BAK-6 for what changes in release 2), REC-6, STO-6, REV-9 (Day 1 videos), ONB-3 and ONB-4 (the Speech recognition row); `eng/decisions.md` "2026-11-23: slice 12b, Storage and Privacy, grilled" (Q1 one design phase, Q2 the policy at `https://sayfie.app/privacy`, Q3 file protection); `docs/reviews/prototype-holes.md`: Storage and cleanup (G1 to G4 and their decisions), Settings and entitlement (N5), Diagnostics (D1 to D3); `design/pro/ux.md` and `spec.md` (sections 4, 5, 8.1, 10); production `sayfie-app` at `c097684` (main after PR #170): `SettingsView`, `PlanSection`, `PlanCard`, `ProjectsCard`, `MonthEndSlot`, `ProArrivalSlot`, `ProjectListView`, `TakeRows` (`TakeCardWords`), `SplitSessionRow`, `TakesView` (the take's Delete), `SelectionDeleteCopy`, `SelectCopy`, `DeleteDock`, `ScriptStore.size(of:)` and `delete(takes:sessions:)`, `ScriptStore+DayOne`, `StoreOpener` (the folder, `Backups/before-open.store`), `FilmstripCache`, `ExportFolder`, `Router`, `PermissionSystem`, `RecordingView` (the PRV-5 gate), `SayfieCore`: `PrivacyPromise`, `SpaceLeft`, `TakeLabel`, `SplitSessionCopy`, `ExportWords`, `Diagnostics`; the app's `Storage/` (`BackupExclusion`, `StorageGauge`, `OrphanSweep`) and `Diagnostics/Diagnostics.swift`; records 0018 (storage limits, the backup exclusion, the Trash) and 0057 (a joined Split take is final: no parts, no unjoined changes); the prototype's `Features/Storage/StorageView.swift` (with its `StorageCard`) and `Features/Settings/SettingsView.swift` (with `PrivacyView`); the policy draft `sayfie-marketing/src/pages/privacy.astro` by its headings; `notes/context.md`, `notes/product.md`, `marketing/brand/brand.md` (tone of voice).

**Taken as given** (the founder and the spec): no account, no server of ours, no analytics; Sayfie's whole folder is out of iCloud device backup; the promise in exactly `PrivacyPromise.text`; nothing is deleted automatically except Finish consuming a Split take's clips (STO-7); one Delete on the take's page and in Storage, its confirmation shows the size first (STO-9); STO-5's thresholds as confirmed on 2026-10-07; diagnostics counts, timings and codes only, 4 MB, Share and Delete under Settings > Privacy (PRV-7); the policy link goes to `https://sayfie.app/privacy` (Q2). "Parts" and "drafts of changes" do not exist since record 0057 and appear nowhere here. Already built and only referred to: the size on a take's card and in its Delete confirmation, "About N min of space left." before Record, the PRV-5 gate on Record, the promise on the primers, the Apple ID line under the Plan card.

---

## 0. In short

**My calls (each argued below):**

1. **Settings stays short: Plan, then one "Storage and privacy" group with two rows, Storage (its value is Sayfie's size, "2.4 GB") and Privacy, and the promise word for word as that group's footer.** Each row pushes a page. The 12a ghost had two separate sections and a Speech recognition row on Settings; a header over one row is heavy, and the permission rows belong with privacy. Developer (debug builds only) and the version stay at the foot.
2. **Privacy is a page, not a section printed on Settings.** It holds, in order: the promise, "On this iPhone" (six plain facts), "What Sayfie can use" (camera, microphone, Photos, speech recognition, each On, Off or Not asked yet, ONB-4), "Diagnostics" (the file's size, Share, Delete, what it holds), and the privacy policy link. PRV-7's path "Settings > Privacy" holds literally.
3. **The Storage page answers three questions in order:** how much Sayfie uses and how much the phone has left; where it goes (a breakdown that adds up to the total, STO-8 and STO-11); what can go (Split takes in progress, takes largest first, Day 1 videos). The breakdown adds two rows the spec does not name, **Scripts and app data** and **Other files**, because without them the rows would not add up and STO-11 says everything Sayfie keeps is counted.
4. **The backup line sits right under the numbers**, because it is the one fact that changes what "delete" means: nothing of Sayfie's is in iCloud Backup, so a take not saved to Photos is only here. When the exclusion fails it becomes the PRV-5 notice with Retry, in the same words as the camera.
5. **One Select, one Delete, the same as the Takes page.** Select covers Split takes in progress, takes and Day 1 videos. The Select row shows the count **and the size picked** ("3 selected · 1.2 GB"); the confirmation names the size before anything goes, says how many are favorites (built) and **how many are only on this iPhone** (new, and the same sentence on the Takes page so the Delete stays one).
6. **"Saved to Photos", never "In Photos".** Sayfie's Photos access is add-only, so it knows a copy was saved, never that it is still there. Rows say "Saved to Photos" or "Only on this iPhone".
7. **Split takes in progress are listed oldest first, each with Continue and Delete**; one untouched for 30 days or more says "Untouched for 34 days". No other nudge for them (STO-3 says Storage surfaces them, not a card).
8. **The Projects storage card is one of four cards sharing one slot, and only one shows at a time,** in this priority: the phone almost full, "Pro is on", day 31, "Sayfie uses 5 GB". A card that waits shows the next time Projects opens, never straight after another is closed. The phone-almost-full card shows only when Sayfie itself uses 500 MB or more, since Storage cannot help a phone filled by other apps.
9. **A card is decided before Projects draws and never slides in under a finger;** opening Storage from it counts as closing it for that threshold.

**Open questions:** 6 for the founder, 11 for Gilfoyle (section 14). The two that matter most: the "only on this iPhone" sentence joining the one Delete confirmation everywhere (founder 1), and what Storage shows when the orphan sweep refused, the store empty and the folder full (Gilfoyle 3).

---

## 1. The user goals

| Who | Goal, in their words | What the screens must do |
|---|---|---|
| Rina, a learner, 3 months in | "My iPhone says it's full. Is it Sayfie?" | One number for Sayfie, one for the phone; the biggest takes first; delete several at once, knowing the size before she taps |
| Dimas, a creator | "Which takes can I delete safely?" | For each take: which script, when, how long, how big, starred or not, saved to Photos or only here |
| Priya, careful about privacy | "What does this app do with my voice and my videos?" | The promise, then the facts in plain words; what leaves the phone and only when she chooses; a link to the full policy |
| Lucas, who found a bug | "Support asked for a log." | A file with no words in it, Share it, Delete it; say what is inside before he sends it |
| Anyone, before a new iPhone | "Will my takes come with me?" | Say plainly: no, a new iPhone starts empty; save what you want to keep to Photos |
| Rina, months later | "I forgot I started that Split take." | Old sessions listed with their age, Continue or Delete |

The business goal under all of these: storage is the price of "everything stays on your phone". The app has to make that price visible and easy to manage without nagging (8.14's intro), because the promise is the product's reason to be trusted. A full phone that Sayfie quietly filled is the fastest way to lose that trust.

---

## 2. The Settings page, whole

### 2.1 The page, in order

| # | Section | Rows | Slice |
|---|---|---|---|
| 1 | **Plan** | Unchanged from 12a: the Plan card, Redeem a code, Restore Purchases, the result line, the Apple ID footer | 12a, built |
| 2 | **Storage and privacy** | **Storage**, value Sayfie's size ("2.4 GB"), chevron; **Privacy**, chevron. Footer: the promise, word for word | **12b** |
| 3 | **Developer** | Debug builds only (SET-6): speech diagnostics, recognizer logs and the keep-words switch. Not designed here; it sits last, under the same row style. Until then the Debug button stays in the Projects bar in debug builds | 12b or later, Gilfoyle |
| - | Foot | "Sayfie 1.0 (42)", as built | 12a, built |

### 2.2 Why this shape

- **Plan stays first** (12a's reason: its state changes by itself).
- **Storage and Privacy share one group** because they answer one question, "what does Sayfie keep, and where?", and because a section header over a single row reads as unfinished. Two rows, one header, one footer.
- **The promise as the group's footer** puts PRV-1's words on Settings without a card: the user sees it every time they come for their plan or their storage, at the size of a footer, not a banner.
- **Speech recognition moves from Settings (the 12a ghost) to the Privacy page**, with the three other permissions. ONB-4 asks for "a Speech recognition row" in Settings; the Privacy page is under Settings, one tap away. If the founder wants it on the first page, it is one more row in this group (founder 5).
- **Nothing else joins Settings** (SET-1, SET-2: recording settings live on the camera, Listen's on Listen).

### 2.3 The Storage row, by state

| State | Value | VoiceOver |
|---|---|---|
| Counting (first open, under 0.3 s) | Nothing | "Storage, button" |
| Counting, longer | A small spinner | "Storage, counting, button" |
| Counted | "2.4 GB" in `camText2` | "Storage, 2.4 gigabytes, button" |
| **The backup exclusion failed** (PRV-5) | `exclamationmark.triangle` in `accent`, then "2.4 GB" | "Storage, needs attention, 2.4 gigabytes, button" |
| The count failed | Nothing (the page says why) | "Storage, button" |

The value comes from the same cached total as the Projects card (section 6), so Settings never waits on the disk.

---

## 3. The flows, step by step

### F1. Reading what Sayfie does with my data

1. **Projects, gear.** Settings pushes (12a).
2. Under Plan: **Storage and privacy**, with Storage and Privacy, and the promise under them.
3. **Tap Privacy.** The Privacy page pushes; Back reads "Settings".
4. The promise first, in large type. Then **On this iPhone**: six facts, each a title and one or two sentences (section 4.2). Then **What Sayfie can use**, **Diagnostics**, and **Privacy policy**.
5. **Tap Privacy policy.** `https://sayfie.app/privacy` opens in an in-app browser view, with its own Done. Done returns to the Privacy page where it was.

### F2. Sending the diagnostics file to support

1. Settings, **Privacy**, scroll to **Diagnostics**. The row "Diagnostics file" shows its size, "212 KB". The footer says what is in it: counts, timings and error codes, never words.
2. **Tap Share the file.** The system share sheet opens with the file ("Sayfie diagnostics 23 Nov 2026"), so Mail or Messages can carry it.
3. **Send it.** The share sheet closes; nothing changes in Sayfie (the file stays until deleted or trimmed).
4. **Cancel** instead: back to the page, nothing changed.

### F3. Deleting the diagnostics file

1. Privacy, Diagnostics, **Delete the file**.
2. An alert: "Delete the diagnostics file?" / "It holds only counts and error codes. Sayfie starts a new one as it goes." **Delete file** (destructive) and **Cancel**.
3. **Delete file.** The row reads "Empty"; Share and Delete are dimmed; VoiceOver hears "Diagnostics file deleted."

### F4. Turning a permission back on

1. Privacy, **What Sayfie can use**. Speech recognition reads **Off**.
2. **Tap it.** iPhone Settings opens on Sayfie's page.
3. The user turns it on and comes back. The row reads **On** at once (read again when Sayfie returns to the foreground).
4. A row that reads **Not asked yet** is not a button: Sayfie asks the first time a tool needs it (ONB-3). The footer says so.

### F5. Freeing space from Settings

1. Settings, **Storage** ("4.8 GB").
2. The Storage page pushes: "Sayfie uses 4.8 GB", "21.3 GB free on this iPhone, of 64 GB", "Room for about 7 hours of 1080p video." The breakdown under it. The backup line.
3. Scroll: **Split takes in progress** (if any), **Takes, largest first**, **Day 1 videos** (if any).
4. **Tap Select** (the pinned row). Each row gets a selection mark; Continue and Delete on the session rows hide; the Delete dock rises.
5. **Tap three takes.** The Select row reads "3 selected · 1.2 GB".
6. **Tap Delete** in the dock. The confirmation: **"Delete 3 takes?"** / "This deletes their videos (1.2 GB). 1 of the takes is a favorite. 2 are only on this iPhone." **Delete 3 takes** (destructive) and **Cancel**.
7. **Delete 3 takes.** The rows go, Select mode ends, focus returns to Select. The summary reads "Sayfie uses 3.6 GB" and a line under it, for 5 s: **"3 takes deleted. 1.2 GB freed."** VoiceOver hears the same. The phone's free space is read again (it may take a few seconds to show the gain, section 8 E9).

### F6. Looking at a take before deleting it

1. Storage, outside Select mode, **tap a take's row**.
2. The take's Edit page opens over Storage (as from the Takes page), so the user can watch it.
3. **Delete from there** (More on the Edit page, or close and select it): the same Delete, the same words (STO-9).
4. Close the Edit page: back on Storage, its numbers updated.

### F7. An old Split take in progress

1. Storage, **Split takes in progress**, oldest first. The top one: "Coffee grinder review", "Split take · 4 of 9 sentences · 12 Oct", "Untouched for 42 days", "186 MB", and two buttons, **Continue** and **Delete**.
2. **Continue.** The Split take camera opens on that session, as from its Takes page. Closing the camera returns to Storage.
3. **Delete** instead. The built confirmation: "Delete this Split take?" / "This deletes the 4 sentences you recorded (186 MB)." **Delete Split take** / Cancel. The row goes; "Split take deleted." is announced.

### F8. The card on Projects

1. Rina records a take that takes Sayfie past 5 GB. She leaves the Edit page; Projects is not on screen, so nothing appears.
2. **The next time Projects opens**, the card is already in the slot above the Select row: **"Sayfie uses 5.1 GB"** / "Your takes are kept on this iPhone. Storage lists them largest first, so it's easy to choose what to keep." **Open Storage**, and Close.
3. **Open Storage.** The Storage page pushes from Projects (Back reads "Projects"). The card is done for the 5 GB threshold.
4. **Close** instead: the card collapses and is done for 5 GB. The next card about Sayfie's size comes at 10 GB.
5. **Her iPhone falls under 2 GB free** while Sayfie uses 3.1 GB: the next time Projects opens, **"Your iPhone is almost full"** / "1.6 GB is free on this iPhone, and Sayfie uses 3.1 GB. Storage lists what Sayfie keeps, largest first." **Open Storage**, Close. Once closed it returns only after the phone has had 3 GB free again and then fallen under 2 GB.

---

## 4. The Privacy page

### 4.1 Shape

- **Pushed from Settings**, black, large title "Privacy", Back reads "Settings". The page scrolls; nothing is pinned.
- **Groups** are the Settings page's: `camBg`, radius 8, 52 rows, hairlines inset 16, headers in `footnoteStrong` `camText2`, footers in `captionMedium` `camText2`, 28 between groups.

| # | Block | Content |
|---|---|---|
| 1 | **The promise** | `PrivacyPromise.text` exactly, in `headline` (Bricolage SemiBold) `camText`, in a `camBg` card with 16 padding, no glyph, no quotation marks. One VoiceOver element |
| 2 | **On this iPhone** | Six facts (4.2), each a glyph, a title (`rowBold` `camText`) and one or two sentences (`row` `camText2`). Not buttons |
| 3 | **What Sayfie can use** | Four rows (4.3); footer |
| 4 | **Diagnostics** | The file row, Share the file, Delete the file (4.4); footer |
| 5 | **Privacy policy** | One row with `arrow.up.right`; footer "Opens sayfie.app." |

### 4.2 On this iPhone: the six facts

| # | Glyph | Title | Sentences | Source |
|---|---|---|---|---|
| 1 | `iphone` | Your scripts and videos | Your scripts, takes and Day 1 videos are saved inside Sayfie on this iPhone. Sayfie has no server and never sends them anywhere. | Section 10 table |
| 2 | `waveform` | Your voice | Pause on silence listens only to how loud you are, not to your words. Captions are timed by speech recognition that runs on this iPhone, and if it can't run on the phone, Sayfie doesn't use it. | Section 10, L1, VF-10 |
| 3 | `icloud.slash` | Not in iCloud Backup | Sayfie keeps its files out of your iPhone's iCloud Backup. A new iPhone starts with an empty Sayfie, so save the takes you want to keep to Photos. Pro comes back with Restore Purchases. | PRV-2, section 10 table |
| 4 | `square.and.arrow.up` | Only what you choose leaves | A copy leaves Sayfie when you save a take to Photos or share it, or share a captions file. From there, it follows the rules of Photos or of the app you shared it with. | Section 10 table |
| 5 | `person.crop.circle.badge.xmark` | No account, no tracking | There's nothing to sign up for. Sayfie has no analytics, no ads and no tracking. | Section 10 |
| 6 | `bag` | Purchases | Pro is bought from the App Store with your Apple ID. Apple handles the payment, and Sayfie only learns that Pro is yours. Your Welcome Month is kept on this iPhone. | PRV-3, 9.9 |

- **A seventh, crash reports**, only if the founder agrees (founder 4): `ladybug`, "Crash reports", "If you share analytics with app developers in iPhone Settings, Apple may pass Sayfie's crash reports to us. They hold no scripts and no videos."
- **When the backup exclusion fails** (PRV-5), fact 3 becomes: `exclamationmark.icloud`, "iCloud Backup", "Sayfie can't keep your videos out of iCloud Backup right now. New takes wait until it can. Storage has Retry." Glyph in `accent`; never red.
- **Release 2** (BAK-6) changes fact 3 for bought Pro with backup on; not designed here.
- **Words not used:** "never leave your phone" (the old promise), "Nobody else can reach them" (the prototype's claim, untrue once shared), "secure", "encrypted" (not claimed in release 1), "100%".

### 4.3 What Sayfie can use

| Row | Values | Tap |
|---|---|---|
| Camera | On / Off / Not asked yet | On or Off: opens iPhone Settings on Sayfie's page. Not asked yet: not a button |
| Microphone | The same | The same |
| Photos | **Adds only** / Off / Not asked yet | The same. "Adds only" because Sayfie asks only to add, never to read the library |
| Speech recognition | On / Off / Not asked yet | The same (ONB-4's row) |

- **Value** in `camText2`; a chevron only on rows that open iPhone Settings. The value is never colour alone.
- **Footer:** "Sayfie asks for each one the first time a tool needs it. To change one, tap it to open iPhone Settings."
- Read again whenever Sayfie returns to the foreground, so a change in iPhone Settings shows at once.
- "iPhone Settings", never "Settings" alone (12a's Gilfoyle 8).

### 4.4 Diagnostics

| State | File row value | Share the file | Delete the file |
|---|---|---|---|
| **A file** | Its size, "212 KB" | Enabled, `accent` | Enabled, `accent` |
| **Empty** (no file, or 0 bytes) | "Empty" | Dimmed 0.45 | Dimmed 0.45 |
| **Preparing to share** (over 0.3 s) | Its size | A small spinner, "Preparing…", disabled | Disabled |
| **The file cannot be read** | "Can't be read" | Dimmed | **Enabled** (deleting it is the way out) |

- **Footer** (always): "Counts, timings and error codes from this iPhone, never your words: no script, nothing you said and no message text. Up to 4 MB, the oldest lines go first. Nothing is sent unless you share it, for example with a bug report."
- **Share** hands the system share sheet one file, named with the date (Gilfoyle 5). Sayfie never attaches it to anything by itself, and there is no "Send to Sayfie" button: there is no address to send to that is not the user's own choice.
- **Delete** asks once (F3). Low stakes, but a slip right before sending it to support would lose the very lines support asked for.
- **The file row is not a button** and has no chevron: there is no viewer. The share sheet's own preview shows the file to anyone who wants to look.

### 4.5 Privacy policy

- One row, "Privacy policy", `accent`, `arrow.up.right` at the trailing edge (it leaves Sayfie's pages).
- Opens `https://sayfie.app/privacy` in an in-app browser view (Safari's), with its own Done; the user stays in Sayfie.
- Offline or blocked: the browser view's own message; Sayfie adds nothing.

---

## 5. The Storage page

### 5.1 Shape, top to bottom

| # | Block | Content |
|---|---|---|
| 1 | **The numbers** (a `camBg` group) | "Sayfie uses" (`footnoteStrong` `camText2`), the total (`title`, Bricolage Bold 28, `camText`); the free line (`row` `camText2`): "21.3 GB free on this iPhone, of 64 GB"; the room line: "Room for about 7 hours of 1080p video." Then a hairline and the breakdown rows (5.2) |
| 2 | **The backup line** | A notice (`camControl`, radius 8, glyph `icloud.slash` `camText2`): 5.6 |
| 3 | **Select row** | Pinned under the bar once the list scrolls under it, as on the Takes page. "Select"; in Select mode "Cancel" and "3 selected · 1.2 GB" |
| 4 | **Split takes in progress** | Only when there is one. Oldest first (5.4) |
| 5 | **Takes, largest first** | Every take of every script, finished and unfinished (5.3). Header with the count, "24 takes" |
| 6 | **Day 1 videos** | Only when there is one. Largest first |
| - | **Delete dock** | In Select mode, as built |

- **Pushed** from Settings (Back "Settings") or from the Projects card (Back "Projects"). Black page, large title "Storage".
- **The page is a list**, so hundreds of takes scroll smoothly; the numbers and the backup line are its first rows and scroll away.

### 5.2 The breakdown

Every byte in Sayfie's folder, its caches and its leftovers is in exactly one row, so the rows add up to "Sayfie uses" (STO-8, STO-11). A row with nothing in it is left out, except Takes.

| Row | What it counts | Shown as |
|---|---|---|
| **Takes** | Every take's video (both files for a two-camera take) and everything kept beside it: captions, b-roll copies, its cover. Unfinished takes (recovered after a crash, REC-7) too | "Takes", "24", "2.1 GB" |
| **Split takes in progress** | The clips of every unfinished session | "Split takes in progress", "2", "180 MB" |
| **Day 1 videos** | Each script's Day 1 copy (REV-9) | "Day 1 videos", "3", "36 MB" |
| **Thumbnails and cache** | Filmstrips and pictures Sayfie can make again | "42 MB" |
| **Scripts and app data** | The scripts database, its before-open copy, the diagnostics file | "6 MB" |
| **Other files** | Files no take or session names, moved aside by the sweep (record 0018), and any leftover export copy | "84 MB"; under the row, `captionMedium` `camText2`: "Pieces of recordings that never became a take. Sayfie clears them 7 days after finding them." |

- **Rows are not buttons.** The lists below are where things are deleted. The count in a row ("24") is in `camText2` beside its name.
- **No coloured bar.** A stacked bar would tell kinds apart by colour alone, and the numbers already say it. (The UI designer may draw a single used-of-capacity meter if it reads better; it must not need a legend.)
- **"Other files" is the honest row for record 0018's Trash**, the one place where files go without the user: they never had a take (STO-7's exception for strays, decided 2026-10-07). It shows only when there is something in it.

### 5.3 The take rows

```
[thumb] Coffee grinder review        ★   412 MB
        Take 3 · 8 min 46 sec · 12 Oct
        (iphone) Only on this iPhone
```

| Part | Content | Style |
|---|---|---|
| Thumbnail | The take's picture as on its card (`TakeThumbnail`), 40 x 56 (9:16), radius 6; a two-camera take shows its layout | - |
| Line 1 | The script's title (`ScriptTitle.shown`), wraps, never truncates at accessibility sizes; at default size one line with a tail ellipsis; the star after it when a favorite | `rowBold` `camText`; star `accent` |
| Line 2 | "Take 3" (or "Unfinished take"), the length after its cut, the date (`SplitSessionCopy.day`: "today", "yesterday", "12 Oct", the year only when not this one); "2 cameras" for a two-camera take | `captionMedium` `camText2` |
| Line 3 | `iphone` "Only on this iPhone" or `photo` "Saved to Photos" | `captionMedium` `camText2`, glyph 12 |
| Trailing | The size, `ScriptStore.size(of:)` (what deleting it frees), the same figure as on its card | `subheadlineBold` `camText` |

- **Order:** largest first; equal sizes newest first.
- **Tap** (outside Select): opens the take's Edit page over Storage, as on its Takes page (F6). An unfinished take opens its script's Takes page, where Keep and Delete already live.
- **"Saved to Photos"** means Sayfie saved a copy at least once (`savedToPhotosAt`). It never says "In Photos": with add-only access Sayfie cannot see whether the copy is still there.
- **Line 3 is in the Storage rows, not in the compact take cards** (PRV-2 keeps it out of compact rows; the Storage row is where the question "can I delete it?" is asked).

### 5.4 Split takes in progress

```
Coffee grinder review                     186 MB
Split take · 4 of 9 sentences · 12 Oct
(clock) Untouched for 42 days
[   Continue   ] [    Delete    ]
```

- **Oldest first** (the opposite of takes: an old session is the one most likely forgotten), by the session's last change (`updatedAt`).
- **Line 1:** the script's title, the size trailing. **Line 2:** "Split take · 4 of 9 sentences · 12 Oct", from `SplitSessionCopy.detail`.
- **Line 3, only at 30 days or more:** `clock` "Untouched for 42 days" in `camText2`. Never a colour, never a badge on Settings.
- **Continue** (secondary, small, 44 tall) opens the Split take camera on that session (`Route.splitTake`); **Delete** (secondary, small, 44 tall) opens the built confirmation with its size. The row itself is not a button, as the unfinished take card is not (record 0061): two clear actions, no third hidden one.
- **In Select mode** the two buttons hide and the row is picked by a tap, like the others.

### 5.5 Day 1 videos

```
[thumb] My First Video                     12 MB
        Day 1 · 30 sec · 3 Oct
        (iphone) Only on this iPhone
```

- Largest first (they are all about 12 MB; in practice, newest first).
- **Tap** opens that script's Takes page, where the Day 1 card is pinned at the top.
- Selectable; the confirmation says what is lost (5.7).

### 5.6 The backup line

| State | Notice | Glyph | Action |
|---|---|---|---|
| **Excluded** (normal) | "Nothing of Sayfie's is in iCloud Backup. Your scripts and takes are only on this iPhone, and a new iPhone starts with an empty Sayfie. To keep a take, save it to Photos." | `icloud.slash`, `camText2` | None |
| **The exclusion failed** (PRV-5) | Title: "Sayfie can't keep your videos out of iCloud Backup right now" (the camera's words). Message: "New takes wait until it can. Your scripts and takes are still here." | `exclamationmark.icloud`, `accent` | **Retry** (secondary, 44) |
| **Retrying** | The same, Retry shows a spinner and "Checking…", disabled | | |
| **Retry worked** | Back to the normal line; announced: "Sayfie's files are out of iCloud Backup again." | | |
| **Retry failed again** | The failed notice stays; announced: "Still can't keep videos out of iCloud Backup. Try again later." | | |

- The failed notice moves to the top of the page, above the numbers, because it blocks recording; Settings' Storage row carries its glyph (2.3).
- Retry calls the same `BackupExclusion.apply` as the camera's Retry, so both screens agree on the next tap.

### 5.7 Select and Delete

- **One mode for the whole page,** as on the Takes and Projects pages (record 0067): the Select row, the selection marks, the ring, the Delete dock.
- **The Select row** shows "Cancel" and the count with the size: "3 selected · 1.2 GB". VoiceOver: "3 selected, 1.2 gigabytes".
- **The confirmation** (a confirmation dialog, as built) is built from what is picked, with the built words where they exist:

| Picked | Title | Message | Button |
|---|---|---|---|
| 1 take | Delete Take 3? | This deletes the take's video (412 MB). (built) + the Photos sentence | Delete take |
| Several takes | Delete 3 takes? | This deletes their videos (1.2 GB). 1 of the takes is a favorite. (built) + "2 are only on this iPhone." | Delete 3 takes |
| Split takes only | Delete 2 Split takes? | This deletes the 13 sentences you recorded (372 MB). (built) | Delete 2 Split takes |
| Day 1 videos only | Delete 2 Day 1 videos? | This deletes them (24 MB). A script without a Day 1 video has no Day 1 vs today. | Delete 2 Day 1 videos |
| A mix | Delete 6 items? | This deletes 3 takes (1.2 GB), 2 Split takes in progress (13 sentences, 372 MB) and 1 Day 1 video (12 MB). + the favorite and Photos sentences when they apply | Delete 6 items |

- **The Photos sentence** (new): one take "It's only on this iPhone." when it was never saved; several "2 are only on this iPhone." or "All 3 are only on this iPhone."; nothing when every one was saved. It goes into `SelectionDeleteCopy` and `TakeLabel.takeDeleteMessage`, so the Takes page says it too and the Delete stays one (STO-9; founder 1).
- **After a delete:** the rows go, the mode ends, focus returns to Select (built behaviour); the numbers update; a line under the total for 5 s, "3 takes deleted. 1.2 GB freed." (announced). A failure is the built alert, "Couldn't delete" / "Nothing was deleted. Try again."
- **No Select all.** Deleting everything is rare and dangerous, and Projects' Select already deletes whole scripts.

### 5.8 Loading and the numbers

- **The total and the breakdown** come from the rows (each take's stored size) plus a walk of the side files, caches and leftovers off the main actor. Under 0.3 s nothing shows a spinner; after that, the numbers group shows "Counting…" with a small spinner at the total's height, and the lists show as soon as the rows are read (their sizes are stored).
- **The free space** is read with the capacity iOS itself shows (`StorageGauge`, purgeable space counted), when the page opens, after every delete, and when the app returns to the foreground.
- **The room line** uses the camera's quality setting (SET-1) and `SpaceLeft`: "Room for about 40 min of 1080p video." under an hour, "about 7 hours" from an hour, "Room for about 5 min. Keep the next take short." under 500 MB (REC-6's warning), "No room for a new take. Delete a take here, or free space in iPhone Settings." under 150 MB.

---

## 6. The storage card on Projects

### 6.1 When it shows (STO-5, PRV-4)

| Card | Shows when | Done when | Comes back |
|---|---|---|---|
| **Sayfie uses {size}** | Sayfie's total first reaches a threshold above the last one done: 2 GB, 5 GB, then 10, 15, 20 GB and on | Closed, or Storage opened from it | At the next higher threshold only. Deleting below 5 GB and growing past it again shows nothing (the user already knows) |
| **Your iPhone is almost full** | The phone has under 2 GB free **and** Sayfie uses 500 MB or more | Closed, or Storage opened from it | Only after the phone has had 3 GB free again and then falls under 2 GB (PRV-4: "returns only when the situation changes") |

- **Both true at once:** only "almost full" (it is the more urgent, and it names Sayfie's size too). Its showing also marks the size threshold done, so the size card does not follow it.
- **Sayfie under 500 MB on a full phone:** no card. The camera's "About N min of space left." already warns before Record, and Storage could free little.
- **Thresholds are decimal** (2,000,000,000 bytes), the same units the size labels use, so the card never says "Sayfie uses 1.9 GB".

### 6.2 Where, and never where

- **Only on Projects**, in the one card slot above the Select row, in the list's flow (scrolls with the cards), hidden in Select mode, like 12a's cards. Projects is never on screen while recording or on the Edit page, so the card is never there either (STO-5, PRV-4).
- **Decided before Projects draws**, from a cached total updated whenever a take, session or Day 1 video is saved or deleted, so it never slides in under a finger. A total that changes while Projects is open waits for the next time it opens.

### 6.3 One card at a time, in this order

| Priority | Card | Why here |
|---|---|---|
| 1 | **Your iPhone is almost full** | Recording stops at 150 MB; this is the only card that protects the next take |
| 2 | **Pro is on** (12a, record 0105) | Good news the user may be waiting for (Ask to Buy); short |
| 3 | **Your Welcome Month is over** (12a, record 0103) | Stays until answered; not urgent |
| 4 | **Sayfie uses {size}** | Information only |

- **Only the first card that applies shows.** The next one waits until that card is done **and** Projects opens again, never straight after a Close, so closing one card never feels like it bred another.
- Today Pro is on and day 31 never apply together (one needs Pro, the other its absence); the order still settles it if that changes.

### 6.4 The card

- **`ProjectsCard` as built:** title (`barCompact` `camText`), body (`row` `camText2`), a secondary button, Close (44 x 44). No glyph: the built glyph is `mint`, which means success.
- **Sayfie uses 5.1 GB** / "Your takes are kept on this iPhone. Storage lists them largest first, so it's easy to choose what to keep." / **Open Storage**.
- **Your iPhone is almost full** / "1.6 GB is free on this iPhone, and Sayfie uses 3.1 GB. Storage lists what Sayfie keeps, largest first." / **Open Storage**.
- **Open Storage** pushes the Storage page from Projects; the card is done (it goes as the page pushes, so Back finds Projects without it).

```mermaid
flowchart TB
    A[Projects about to draw] --> B{free under 2 GB and Sayfie at 500 MB or more, and almost-full not done?}
    B -->|yes| C[Card: Your iPhone is almost full]
    B -->|no| D{Pro arrived unannounced?}
    D -->|yes| E[Card: Pro is on]
    D -->|no| F{Day 31 card waiting?}
    F -->|yes| G[Card: Your Welcome Month is over]
    F -->|no| H{Sayfie's total past a threshold above the last done?}
    H -->|yes| I[Card: Sayfie uses size]
    H -->|no| J[No card]
    C --> K[Close or Open Storage: done; almost-full re-arms at 3 GB free]
    I --> L[Close or Open Storage: done for that threshold]
```

---

## 7. Wireframes (iPhone XR, 414 x 896, default text size)

### 7.1 Settings, whole (Welcome Month)

```
+----------------------------------------------+
| < Projects                                   |
| Settings                                     |  largeTitle
|                                              |
|  Plan                                        |  12a, unchanged
| +------------------------------------------+ |
| | Welcome Month             12 days left   | |
| | Every Pro tool is open until 15          | |
| | December. ...                            | |
| | [############### Get Pro ##############] | |
| +------------------------------------------+ |
| | Redeem a code                            | |
| | Restore Purchases                        | |
| +------------------------------------------+ |
|  Pro belongs to your Apple ID. ...           |
|                                              |  28
|  Storage and privacy                         |  footnoteStrong camText2
| +------------------------------------------+ |
| | Storage                        2.4 GB  > | |  row camText; value camText2; 52
| |------------------------------------------| |  hairline inset 16
| | Privacy                                > | |  52
| +------------------------------------------+ |
|  Your voice, your videos and your scripts    |  footer captionMedium camText2
|  stay on your phone. No account. No          |  PrivacyPromise.text
|  tracking.                                   |
|                                              |
|               Sayfie 1.0 (42)                |
+----------------------------------------------+
```

### 7.2 Settings, the backup exclusion failed

```
|  Storage and privacy                         |
| +------------------------------------------+ |
| | Storage                   (!) 2.4 GB   > | |  triangle accent; "needs attention"
| | Privacy                                > | |
| +------------------------------------------+ |
```

### 7.3 Privacy, top

```
+----------------------------------------------+
| < Settings                                   |
| Privacy                                      |  largeTitle
| +------------------------------------------+ |
| | Your voice, your videos and your         | |  headline camText, camBg card
| | scripts stay on your phone. No account.  | |
| | No tracking.                             | |
| +------------------------------------------+ |
|                                              |
|  On this iPhone                              |  header
| +------------------------------------------+ |
| | (iphone) Your scripts and videos         | |  glyph 18 camText2; rowBold
| |   Your scripts, takes and Day 1 videos   | |  row camText2
| |   are saved inside Sayfie on this        | |
| |   iPhone. Sayfie has no server and never | |
| |   sends them anywhere.                   | |
| |------------------------------------------| |
| | (wave) Your voice                        | |
| |   Pause on silence listens only to how   | |
| |   loud you are, not to your words.       | |
| |   Captions are timed by speech           | |
| |   recognition that runs on this iPhone,  | |
| |   and if it can't run on the phone,      | |
| |   Sayfie doesn't use it.                 | |
| |------------------------------------------| |
| | (cloud/) Not in iCloud Backup            | |
| |   Sayfie keeps its files out of your     | |
| |   iPhone's iCloud Backup. A new iPhone   | |
| |   starts with an empty Sayfie, so save   | |
| |   the takes you want to keep to Photos.  | |
| |   Pro comes back with Restore Purchases. | |
| |------------------------------------------| |
| | (share) Only what you choose leaves      | |
|                    ...                       |
```

### 7.4 Privacy, scrolled to the end

```
| | (bag) Purchases                          | |
| |   Pro is bought from the App Store with  | |
| |   your Apple ID. ...                     | |
| +------------------------------------------+ |
|                                              |
|  What Sayfie can use                         |
| +------------------------------------------+ |
| | Camera                            On   > | |  52 rows
| | Microphone                        On   > | |
| | Photos                     Adds only   > | |
| | Speech recognition       Not asked yet   | |  not a button, no chevron
| +------------------------------------------+ |
|  Sayfie asks for each one the first time a   |  footer
|  tool needs it. To change one, tap it to     |
|  open iPhone Settings.                       |
|                                              |
|  Diagnostics                                 |
| +------------------------------------------+ |
| | Diagnostics file                 212 KB  | |  not a button
| |------------------------------------------| |
| | Share the file                           | |  accent action row
| |------------------------------------------| |
| | Delete the file                          | |  accent action row
| +------------------------------------------+ |
|  Counts, timings and error codes from this   |
|  iPhone, never your words: no script,        |
|  nothing you said and no message text. Up to |
|  4 MB, the oldest lines go first. Nothing is |
|  sent unless you share it, for example with  |
|  a bug report.                               |
|                                              |
| +------------------------------------------+ |
| | Privacy policy                       (^>)| |  accent, arrow.up.right
| +------------------------------------------+ |
|  Opens sayfie.app.                           |
+----------------------------------------------+
```

Diagnostics empty: the file row reads "Empty", both action rows at 0.45.

### 7.5 Storage, top

```
+----------------------------------------------+
| < Settings                                   |
| Storage                                      |  largeTitle
| +------------------------------------------+ |
| | Sayfie uses                              | |  footnoteStrong camText2
| | 4.8 GB                                   | |  title, Bricolage Bold 28
| | 21.3 GB free on this iPhone, of 64 GB    | |  row camText2
| | Room for about 7 hours of 1080p video.   | |  row camText2
| |------------------------------------------| |
| | Takes                   24       4.5 GB  | |  row camText; count, size camText2
| | Split takes in progress  2       180 MB  | |
| | Day 1 videos             3        36 MB  | |
| | Thumbnails and cache              42 MB  | |
| | Scripts and app data               6 MB  | |
| | Other files                       84 MB  | |
| |   Pieces of recordings that never became | |  captionMedium camText2
| |   a take. Sayfie clears them 7 days      | |
| |   after finding them.                    | |
| +------------------------------------------+ |
| +------------------------------------------+ |
| | (cloud/) Nothing of Sayfie's is in       | |  notice camControl
| | iCloud Backup. Your scripts and takes    | |
| | are only on this iPhone, and a new       | |
| | iPhone starts with an empty Sayfie. To   | |
| | keep a take, save it to Photos.          | |
| +------------------------------------------+ |
|  Select                                      |  pins under the bar on scroll
+----------------------------------------------+
```

### 7.6 Storage, the lists

```
|  Select                                      |
|  Split takes in progress                     |  header
| +------------------------------------------+ |
| | Coffee grinder review           186 MB   | |  rowBold; size subheadlineBold
| | Split take · 4 of 9 sentences · 12 Oct   | |  captionMedium camText2
| | (clock) Untouched for 42 days            | |
| | [   Continue   ]  [    Delete    ]       | |  secondary small, 44 tall
| +------------------------------------------+ |
|  Takes, largest first             24 takes   |  header; count camText2
| +------------------------------------------+ |
| | [th] Coffee grinder review  ★    412 MB  | |  thumb 40 x 56, radius 6
| | [  ] Take 3 · 8 min 46 sec · 12 Oct      | |
| | [  ] (iphone) Only on this iPhone        | |
| +------------------------------------------+ |
| +------------------------------------------+ |
| | [th] My First Video              318 MB  | |
| | [  ] Take 1 · 6 min 2 sec · 3 Oct        | |
| | [  ] (photo) Saved to Photos             | |
| +------------------------------------------+ |
|                    ...                       |
|  Day 1 videos                                |
| +------------------------------------------+ |
| | [th] My First Video               12 MB  | |
| | [  ] Day 1 · 30 sec · 3 Oct              | |
| +------------------------------------------+ |
```

### 7.7 Storage, Select mode, three picked

```
| Cancel               3 selected · 1.2 GB     |  the Select row
| +------------------------------------------+ |
| |(o) [th] Coffee grinder review ★  412 MB  | |  selection mark, ring
| |(o) [th] My First Video           318 MB  | |
| |( ) [th] Sales pitch v2           301 MB  | |
| |(o) [th] Sales pitch v2           290 MB  | |
| +------------------------------------------+ |
|----------------------------------------------|
|               [ (trash) Delete ]             |  DeleteDock, as built
+----------------------------------------------+
```

### 7.8 The confirmation

```
+----------------------------------------------+
|                Delete 3 takes?               |  system confirmation dialog
|   This deletes their videos (1.2 GB). 1 of   |
|   the takes is a favorite. 2 are only on     |
|   this iPhone.                               |
|----------------------------------------------|
|                Delete 3 takes                |  destructive
|----------------------------------------------|
|                    Cancel                    |
+----------------------------------------------+
```

### 7.9 Storage after a delete

```
| +------------------------------------------+ |
| | Sayfie uses                              | |
| | 3.6 GB                                   | |
| | 3 takes deleted. 1.2 GB freed.           | |  5 s, row camText, announced
| | 22.5 GB free on this iPhone, of 64 GB    | |
```

### 7.10 Storage, the backup exclusion failed

```
| Storage                                      |
| +------------------------------------------+ |
| | (!cloud) Sayfie can't keep your videos   | |  title footnoteStrong camText
| | out of iCloud Backup right now           | |  glyph accent
| | New takes wait until it can. Your        | |  footnote camText2
| | scripts and takes are still here.        | |
| | [            Retry             ]         | |  secondary, 44
| +------------------------------------------+ |
| +------------------------------------------+ |
| | Sayfie uses                              | |  the numbers follow
| | 4.8 GB                                   | |
```

### 7.11 Storage, empty

```
| Storage                                      |
| +------------------------------------------+ |
| | Sayfie uses                              | |
| | 2 MB                                     | |
| | 51.0 GB free on this iPhone, of 64 GB    | |
| | Room for about 17 hours of 1080p video.  | |
| |------------------------------------------| |
| | Takes                    0         0 KB  | |
| | Scripts and app data               2 MB  | |
| +------------------------------------------+ |
| [ the backup line ]                          |
|                                              |
|              No takes yet                    |  barCompact camText
|   Your takes show up here, largest first,    |  row camText2, centred
|   with the space each one uses. A minute of  |
|   1080p video uses about 47 MB.              |
```

No Select row while there is nothing to select.

### 7.12 Storage, counting

```
| +------------------------------------------+ |
| | Sayfie uses                              | |
| | (spinner) Counting…                      | |  at the total's height
| | 21.3 GB free on this iPhone, of 64 GB    | |  free space comes separately
| +------------------------------------------+ |
```

### 7.13 Projects, the cards

```
| Projects                              (gear) |
| +------------------------------------------+ |
| | Sayfie uses 5.1 GB                  (x)  | |  ProjectsCard, no glyph
| | Your takes are kept on this iPhone.      | |
| | Storage lists them largest first, so     | |
| | it's easy to choose what to keep.        | |
| | [          Open Storage           ]      | |  secondary, 44
| +------------------------------------------+ |
|  Select                                      |
| [ project cards ]                            |

| +------------------------------------------+ |
| | Your iPhone is almost full          (x)  | |
| | 1.6 GB is free on this iPhone, and       | |
| | Sayfie uses 3.1 GB. Storage lists what   | |
| | Sayfie keeps, largest first.             | |
| | [          Open Storage           ]      | |
| +------------------------------------------+ |
```

### 7.14 A Storage take row at AX5

```
| +------------------------------------------+ |
| | [thumb 40 x 56]                          | |  picture above the words
| | Coffee                                   | |
| | grinder                                  | |
| | review ★                                 | |  wraps, never truncates
| | Take 3 ·                                 | |
| | 8 min 46                                 | |
| | sec ·                                    | |
| | 12 Oct                                   | |
| | Only on                                  | |  the glyph hides at AX sizes
| | this iPhone                              | |
| | 412 MB                                   | |  the size on its own line, last
| +------------------------------------------+ |
```

At accessibility sizes the breakdown rows stack too: the name, then the count and size under it.

---

## 8. Edge cases, by severity

| # | Case | What happens | Why |
|---|---|---|---|
| **High** | | | |
| E1 | The backup exclusion cannot be confirmed | Storage leads with the PRV-5 notice and Retry; Settings' Storage row carries the triangle; the Privacy page's fact 3 says it; the camera's gate is built. Nothing else stops | PRV-5: only new video waits |
| E2 | The orphan sweep refused: the store holds no takes while the folder holds videos (a failed migration, G1) | The videos are in "Other files" with their real size (it may be gigabytes), and a notice above the numbers: "Sayfie found 14 videos it can't match to a take" / "They're kept until you decide." with **Save to Photos** and **Delete them**. Gilfoyle 3 decides whether this ships in 12b | Record 0018: "leaves every video in place, unseen, until slice 12's Storage screen shows them". Unseen gigabytes break STO-8 and STO-11 |
| E3 | Deleting a take that was never saved to Photos | The confirmation says "It's only on this iPhone." before the button | No undo, no cloud, no Trash: the last chance to know |
| E4 | Deleting on a nearly full phone | The delete still works (it frees space, and recording stops at 150 MB, so the store has room to write). If the store cannot save, the built alert: "Couldn't delete" / "Nothing was deleted. Try again." Gilfoyle 6 | A full phone is exactly when people delete |
| E5 | A take's file is missing (a row, no file) | The row shows "0 KB" and line 3 "The video is missing"; Delete removes the row. Tapping it opens the Edit page's own missing-file state | Every row stays deletable; nothing hides |
| E6 | Sayfie's total, the take cards and the confirmation disagree | Never: one size per take (`ScriptStore.size(of:)`), the total is the sum plus the other rows | STO-8 |
| **Medium** | | | |
| E7 | Hundreds of takes | The list is lazy; the numbers come from the rows; the walk of side files runs off the main actor and only the total waits for it | A long list must not freeze Settings |
| E8 | A take deleted while Storage is under the Edit page | Closing the Edit page shows Storage already without it, numbers updated | One store, observed |
| E9 | Free space does not grow at once after a delete | The free line is read again after the delete and on return to the foreground; iOS may take a few seconds to release the space. The "freed" line says what Sayfie released, not what iOS shows | iOS reports purgeable space lazily |
| E10 | The free space cannot be read | Free line: "Sayfie can't tell how much space is free on this iPhone." No room line. No "almost full" card (never guessed) | `SpaceLeft.unknown`, REC-6 |
| E11 | Continue on a session while the backup exclusion fails | The Split take camera opens with its PRV-5 gate | One rule, on the camera |
| E12 | A threshold crossed while recording or on the Edit page | Nothing until Projects next opens | STO-5, PRV-4 |
| E13 | Both card conditions at once | Only "almost full"; the size threshold is marked done | One card at a time |
| E14 | Sayfie small, the phone full of other apps | No card; the camera's space line warns before Record | Storage cannot help; a card would only alarm |
| E15 | A permission changed in iPhone Settings while Sayfie is in the background | The row updates when Sayfie returns | ONB-4: "noticed at once" |
| E16 | The diagnostics file passes 4 MB while the page is open | The size updates on the next open; the file is trimmed by its writer (oldest lines go) | PRV-7 |
| E17 | The policy page is offline or blocked by Screen Time | The browser view's own message | Nothing to add; the facts on the page stand alone |
| **Low** | | | |
| E18 | A two-camera take | "2 cameras" on line 2; its size is both files; the confirmation says "from both cameras" for one take (built) | Record 0082 |
| E19 | A Day 1 video whose take was deleted | Listed as usual; it was always a separate copy | REV-9 |
| E20 | A leftover export copy after a crash mid-export | Counted in "Other files" until Sayfie clears it (Gilfoyle 4) | STO-11 |
| E21 | Sizes under 1 MB, or 0 | "Takes 0, 0 KB" stays (the row that is always there); other empty rows go | Takes is the anchor row |
| E22 | Release 2's iCloud backup on | Facts 3 and the backup line change (BAK-6); not designed here | Release 2 |

---

## 9. Empty, loading and error states

| Screen | Empty | Loading | Error |
|---|---|---|---|
| Settings, Storage row | - | Nothing under 0.3 s, then a spinner | No value; the triangle when the exclusion failed |
| Privacy, facts | - | - | Fact 3's failed version |
| Privacy, permissions | - | Read at once | - |
| Privacy, diagnostics | "Empty", actions dimmed | "Preparing…" on Share | "Can't be read", Delete enabled |
| Storage, numbers | "Takes 0", the rest as counted | "Counting…" after 0.3 s | "Sayfie can't tell how much space is free on this iPhone." |
| Storage, lists | "No takes yet" with its sentence; sessions and Day 1 sections absent | Rows as soon as read | Delete failed: the built alert |
| Storage, backup line | - | "Checking…" on Retry | The PRV-5 notice |
| Projects card | No card | Decided before Projects draws; no spinner | Free space unknown: no "almost full" card |

---

## 10. UX copy

### 10.1 Settings

| String | Where | Status |
|---|---|---|
| Storage and privacy | Section header | New |
| Storage / {size} | Row, value | New |
| Privacy | Row | New |
| Your voice, your videos and your scripts stay on your phone. No account. No tracking. | Section footer | **`PrivacyPromise.text`, word for word** |
| needs attention | VoiceOver, the triangle | New |

### 10.2 Privacy

| String | Where | Status |
|---|---|---|
| Privacy | Page title | New |
| Your voice, your videos and your scripts stay on your phone. No account. No tracking. | The promise card | **`PrivacyPromise.text`** |
| On this iPhone | Header | New |
| Your scripts and videos / Your scripts, takes and Day 1 videos are saved inside Sayfie on this iPhone. Sayfie has no server and never sends them anywhere. | Fact 1 | New |
| Your voice / Pause on silence listens only to how loud you are, not to your words. Captions are timed by speech recognition that runs on this iPhone, and if it can't run on the phone, Sayfie doesn't use it. | Fact 2 | New |
| Not in iCloud Backup / Sayfie keeps its files out of your iPhone's iCloud Backup. A new iPhone starts with an empty Sayfie, so save the takes you want to keep to Photos. Pro comes back with Restore Purchases. | Fact 3 | New, PRV-2 |
| iCloud Backup / Sayfie can't keep your videos out of iCloud Backup right now. New takes wait until it can. Storage has Retry. | Fact 3, failed | New, PRV-5's words |
| Only what you choose leaves / A copy leaves Sayfie when you save a take to Photos or share it, or share a captions file. From there, it follows the rules of Photos or of the app you shared it with. | Fact 4 | New |
| No account, no tracking / There's nothing to sign up for. Sayfie has no analytics, no ads and no tracking. | Fact 5 | New |
| Purchases / Pro is bought from the App Store with your Apple ID. Apple handles the payment, and Sayfie only learns that Pro is yours. Your Welcome Month is kept on this iPhone. | Fact 6 | New, PRV-3 |
| Crash reports / If you share analytics with app developers in iPhone Settings, Apple may pass Sayfie's crash reports to us. They hold no scripts and no videos. | Fact 7, if founder 4 says yes | New |
| What Sayfie can use | Header | New |
| Camera / Microphone / Photos / Speech recognition | Rows | New (ONB-4's row) |
| On / Off / Not asked yet / Adds only | Values | ONB-4's three, plus "Adds only" |
| Sayfie asks for each one the first time a tool needs it. To change one, tap it to open iPhone Settings. | Footer | New |
| Diagnostics | Header | New |
| Diagnostics file / {size} / Empty / Can't be read | Row, values | New |
| Share the file / Preparing… | Action row | New |
| Delete the file | Action row | New |
| Counts, timings and error codes from this iPhone, never your words: no script, nothing you said and no message text. Up to 4 MB, the oldest lines go first. Nothing is sent unless you share it, for example with a bug report. | Footer | New, PRV-7 |
| Delete the diagnostics file? / It holds only counts and error codes. Sayfie starts a new one as it goes. / Delete file / Cancel | Alert | New |
| Diagnostics file deleted. | Announcement | New |
| Sayfie diagnostics {date} | The shared file's name | New (Gilfoyle 5) |
| Privacy policy / Opens sayfie.app. | Row, footer | New, SET-4 |

### 10.3 Storage

| String | Where | Status |
|---|---|---|
| Storage | Page title | New |
| Sayfie uses / {size} | The numbers | New |
| {free} free on this iPhone, of {capacity} | Free line | New |
| Sayfie can't tell how much space is free on this iPhone. | Free line, unknown | New (`SpaceLeft.unknown`'s twin) |
| Room for about {n} min of {quality} video. / Room for about {n} hours of {quality} video. | Room line | New |
| Room for about {n} min. Keep the next take short. | Under 500 MB | New, REC-6's sense |
| No room for a new take. Delete a take here, or free space in iPhone Settings. | Under 150 MB | New |
| Counting… | Loading | New |
| Takes / Split takes in progress / Day 1 videos / Thumbnails and cache / Scripts and app data / Other files | Breakdown | New ("Split take in progress" is `SplitSessionCopy.title`) |
| Pieces of recordings that never became a take. Sayfie clears them 7 days after finding them. | Under Other files | New |
| Nothing of Sayfie's is in iCloud Backup. Your scripts and takes are only on this iPhone, and a new iPhone starts with an empty Sayfie. To keep a take, save it to Photos. | Backup line | New, PRV-2 |
| Sayfie can't keep your videos out of iCloud Backup right now / New takes wait until it can. Your scripts and takes are still here. / Retry / Checking… | Backup line, failed | **PRV-5's words** (title), new message |
| Sayfie's files are out of iCloud Backup again. / Still can't keep videos out of iCloud Backup. Try again later. | Retry announcements | New |
| Takes, largest first / {n} takes | Header, count | New |
| Take {n} / Unfinished take · {length} · {day} · 2 cameras | Row line 2 | Built pieces |
| Only on this iPhone / Saved to Photos | Row line 3 | New (from `TakeLabel.storedOnlyHere`'s sense) |
| The video is missing | Row line 3, E5 | New |
| Split take · {recorded} of {count} sentences · {day} | Session line 2 | Built (`SplitSessionCopy.detail`) |
| Untouched for {n} days | Session line 3, 30 days or more | New |
| Continue / Delete | Session buttons | New / built |
| Day 1 · {length} · {day} | Day 1 line 2 | New |
| No takes yet / Your takes show up here, largest first, with the space each one uses. A minute of 1080p video uses about 47 MB. | Empty | New |
| {n} selected · {size} | Select row | Built + size |
| It's only on this iPhone. / {n} are only on this iPhone. / All {n} are only on this iPhone. | Confirmations, here and on the Takes page | **New, shared** (founder 1) |
| Delete {n} Day 1 videos? / This deletes them ({size}). A script without a Day 1 video has no Day 1 vs today. / Delete {n} Day 1 videos | Day 1 confirmation | New |
| This deletes {n} takes ({size}), {n} Split takes in progress ({n} sentences, {size}) and {n} Day 1 video ({size}). | Mixed confirmation | Built pattern + Day 1 |
| {n} takes deleted. {size} freed. | After a delete, 5 s, announced | New |
| Sayfie found {n} videos it can't match to a take / They're kept until you decide. / Save to Photos / Delete them | E2, if Gilfoyle 3 | New |

### 10.4 Projects cards

| String | Where |
|---|---|
| Sayfie uses {size} | Card title |
| Your takes are kept on this iPhone. Storage lists them largest first, so it's easy to choose what to keep. | Body |
| Your iPhone is almost full | Card title |
| {free} is free on this iPhone, and Sayfie uses {size}. Storage lists what Sayfie keeps, largest first. | Body |
| Open Storage | Button |

**Words not used:** "clean up", "free up space now", "running out", "warning", "never leave your phone", "secure", "In Photos", "parts", "drafts", "cache" alone (always "Thumbnails and cache"), "Settings" for iOS (always "iPhone Settings").

---

## 11. Accessibility

### 11.1 VoiceOver order and labels

- **Settings:** after the Plan section, "Storage and privacy, heading"; "Storage, 2.4 gigabytes, button" (hint "Shows what Sayfie keeps on this iPhone."); "Privacy, button" (hint "What stays on this iPhone, permissions and diagnostics."); the footer (the promise).
- **Sizes are spoken in words** ("2.4 gigabytes", "212 kilobytes"), through an accessibility label, not left to how VoiceOver reads "GB".
- **Privacy:** "Privacy, heading"; the promise (one element); "On this iPhone, heading"; each fact as one element, title then sentences; "What Sayfie can use, heading"; "Camera, On, button" (hint "Opens iPhone Settings."); "Speech recognition, Not asked yet" (no button trait); the footer; "Diagnostics, heading"; "Diagnostics file, 212 kilobytes"; "Share the file, button"; "Delete the file, button" (hint "Asks before deleting."); the footer; "Privacy policy, link" (hint "Opens sayfie.app.").
- **Storage:** "Storage, heading"; the numbers as **one element** ("Sayfie uses 4.8 gigabytes. 21.3 gigabytes free on this iPhone, of 64. Room for about 7 hours of 1080p video."); each breakdown row one element ("Takes, 24, 4.5 gigabytes"); the backup line one element; "Select, button" (hint "Choose items to delete."); headers; each take row **one element**: "Coffee grinder review, Take 3, favorite, 8 minutes 46 seconds, 12 October, only on this iPhone, 412 megabytes", trait button, hint "Opens the take." (in Select mode: the built hints "Adds it to the selection." / "Removes it from the selection.", trait selected when picked).
- **A session row** is a container: its words as one element ("Coffee grinder review, Split take in progress, 4 of 9 sentences, 12 October, untouched for 42 days, 186 megabytes"), then "Continue, button" (hint "Opens the camera to carry on.", built), "Delete, button" (hint "Asks before deleting.", built).
- **The Select row** in Select mode: "3 selected, 1.2 gigabytes", announced on each change.
- **Announcements:** a delete ("3 takes deleted. 1.2 gigabytes freed."), the diagnostics deleted, Retry's result.
- **The Projects card:** one container, as built: title (heading), body, "Open Storage, button", "Close, button".

### 11.2 Touch targets

- Rows 52 tall, the whole row tappable. Action rows (Share the file, Delete the file, Privacy policy) 52. Continue, Delete and Retry 44 tall, at least 120 wide side by side, stacked full width at accessibility sizes. The card's Close 44 x 44 (built). Selection marks inside a full-row target.

### 11.3 Dynamic Type

- Everything grows to AX5; nothing truncates at accessibility sizes (the script title's one-line ellipsis is for default sizes only).
- **Take rows** at accessibility sizes: the picture above the words, the size last on its own line, the line 3 glyph hidden (7.14). **Breakdown rows:** the name, then the count and size under it. **Rows with a value** (Storage, permissions, the diagnostics file): the value moves under the name.
- **The numbers group:** the total grows with `title`; the free and room lines wrap.
- The Delete dock and the Select row as built.

### 11.4 Contrast (WCAG 2.x AA; pairs from `design/pro/spec.md` 10.3, which this design reuses)

| Pair | Ratio | Needs |
|---|---|---|
| `camText` on `camBg` (titles, sizes, the promise) | 17.40 | 4.5 |
| `camText2` on `camBg` (bodies, values, line 2 and 3) | 11.16 | 4.5 |
| `camText2` on black (headers and footers on the page) | 12.74 | 4.5 |
| `camText2` on `camControl` over black (the backup line) | 9.09 | 4.5 |
| `camText` on `camControl` over black (the failed notice's title) | about 13.6 | 4.5 |
| `accent` on `camBg` (action rows, the triangle, Untouched glyph if accent) | 9.39 | 4.5 / 3 (glyph) |
| `accent` on `camControl` over black (the failed notice's glyph) | about 7.4 | 3 |
| The favorite star, `accent` on `camBg` | 9.39 | 3 |
| `camText3` | **4.47, fails** | Not used for any text here |

The two "about" values follow from the composited `camControl` (white 18% over black, about #2E2E2E); the UI designer measures them with `design/pro/scripts/contrast.py`.

- **Nothing told by colour alone:** "Only on this iPhone" and "Saved to Photos" have words and different glyphs; the failed backup has words and a different glyph; Untouched has words; permission values are words.
- **Increase Contrast:** notices get a `camLine` edge; `accent` takes its brighter value (#FFC766, built).
- **Destructive buttons** are the system's in the confirmation dialogs (built), never our red: red is for recording.

### 11.5 Motion

| Moment | Default | Reduce Motion |
|---|---|---|
| Rows leaving after a delete | Collapse 0.2 s | Fade |
| The total changing | Numbers cross-fade 0.2 s | Cut |
| The "deleted, freed" line | Fades in, out after 5 s | The same, no movement |
| The Projects card | Fades and slides 8 pt (built) | Fades |

---

## 12. The prototype, as reference

**Kept:** largest first; "Only on this iPhone" on a row; the backup sentence and "A new phone starts empty"; Continue and Delete on sessions; Day 1 videos listed apart; a confirmation that names the size and says copies in Photos stay; a dismissible card in the list's flow.

**Its weaknesses, not carried over:**

- **The promise in old words** ("never leave your phone", changed 2026-10-02) on the privacy page, and a second, paraphrased intro sentence above it.
- **"Nobody else can reach them"** and **"In Photos"**: claims the app cannot know.
- **"Split take parts" and "Unfinished Split takes and changes"** in the breakdown, and "frees X" labels: withdrawn by record 0057.
- **No diagnostics** with Share and Delete, **no policy link**, no permissions, a developer section in every build (SET-6).
- **The card had no free-space trigger** and stepped at 1 GB then 0.5 GB (rejected 2026-10-07); its title said "Your takes use" while counting more than takes; its "Open Storage" link was 32 tall.
- **Settings' privacy row had the value "Everything"**, which says nothing; Settings mixed Listen and Follow my voice rows (SET-1, SET-2 moved them out).
- **No PRV-5 state on Storage** beyond a sentence; no Retry.
- **The breakdown's colours** told kinds apart by colour and tiny 12 pt labels.

---

## 13. What this changes in the spec and the records

For Gilfoyle's Step 1; nothing is written anywhere yet.

- **SET-4, SET-5, 8.13:** the Settings page's order (2.1): Plan, "Storage and privacy" (Storage, Privacy, the promise as footer), Developer in debug builds, the version. The Privacy page's blocks (4.1).
- **ONB-4:** the Speech recognition row lives on the Privacy page, with Camera, Microphone and Photos (founder 5).
- **STO-1:** the breakdown names (takes, Split takes in progress, Day 1 videos, thumbnails and cache, **scripts and app data, other files**), replacing "parts" and "drafts of changes" (record 0057 left them in the row); "whether a copy is in Photos" reads "whether a copy was saved to Photos".
- **STO-3:** oldest first, "Untouched for N days" from 30 days.
- **STO-5:** the card's priority among Projects cards (6.3); "almost full" only when Sayfie uses 500 MB or more, re-armed at 3 GB free; a threshold done by Close or by opening Storage.
- **STO-9:** the "only on this iPhone" sentence in the one confirmation; the Select row's size; Day 1 videos in the selection.
- **PRV-2:** the Privacy page's fact 3 and the Storage backup line carry it.
- **PRV-5:** Storage's notice moves above the numbers, with Retry; Settings' Storage row carries a glyph.
- **PRV-7:** the diagnostics block's states and words.
- **Records:** one for the Storage page (the breakdown's definitions, the cached total, the card rules) and one for the Privacy page (facts, permissions, diagnostics). G2's file protection is its own record (decided, spike pending).

---

## 14. Open questions, with my recommendation

### For the founder

1. **"2 are only on this iPhone." in every Delete confirmation**, on the Takes page as well as Storage. It makes the one Delete a little longer, and it is the last moment someone learns a take has no copy. **Recommend yes.**
2. **The card order on Projects:** "almost full" first, then "Pro is on", then day 31, then "Sayfie uses 5 GB", one at a time. **Recommend this order.**
3. **No "almost full" card when Sayfie itself uses under 500 MB.** A full phone is then not Sayfie's doing, and the camera already says how many minutes are left before Record. **Recommend no card.**
4. **A crash reports fact on the Privacy page.** It is true (Apple passes crash reports from people who opted in) and the policy will say it; on the page it may make some people wonder. **Recommend include it**: the page's value is that nothing on it surprises anyone later.
5. **Speech recognition on the Privacy page, not on Settings' first page.** ONB-4 says "Settings has a Speech recognition row"; it is one tap deeper, with the other permissions. **Recommend the Privacy page.**
6. **`sayfie.app/privacy` live before App Review** (open since the grill): the row ships in the build that goes to review, and a dead link fails review. Not a design question, but the row depends on it.

### For Gilfoyle

1. **One counted total, cached.** The breakdown and the total from the rows plus one walk of side files, caches, Trash and leftovers, off the main actor, cached and updated on every save and delete, so Settings' row and the Projects card read it without the disk. The capacity line needs `volumeTotalCapacity` beside the important-usage reading.
2. **"Saved to Photos" from `savedToPhotosAt`**, past tense, never a claim that the copy is there. Any Photos read would need more than add-only access: not wanted.
3. **The refused sweep (E2).** When the store holds no takes and the folder holds videos, record 0018 leaves them "unseen until Storage shows them". Recommend 12b counts them in Other files and shows the notice with **Save to Photos** and **Delete them**; if that is too much for 12b, at least the count and size with "Delete them", and the save path in a later round. Without it the gigabytes are invisible.
4. **Leftover export copies** (a crash mid-export) in `tmp/Exports`: clear them at launch beside the sweep, and count what is there in Other files until then (STO-11).
5. **The shared diagnostics file:** name it with the date and `.txt` (Mail and Messages preview it; `.jsonl` often does not), and consider one first line with the app version, the iOS version and the model, which support needs and which holds no words.
6. **A delete on a nearly full phone** (E4): confirm the SwiftData save of a delete succeeds with 150 MB free (the record stop line), so the way to free space never fails for lack of space.
7. **Open Storage from the camera's "The phone is out of space for a new take."** It is a built notice, so I have not redesigned it; a link there would be the most useful door into Storage. Recommend proposing it in 12b's Step 1.
8. **The card's memory:** the highest size threshold done and the "almost full" armed flag, in the settings store (N4's typed keys), never reset by a delete.
9. **Permissions:** Photos' add-only status (`PHAuthorizationStatus` for `.addOnly`), and the rows opening `UIApplication.openSettingsURLString`; refreshed on `scenePhase` active.
10. **Navigation:** `Route.storage` and `Route.privacy`, pushed from Settings and (Storage) from Projects; a take's Edit page as a cover over Storage, and Continue pushing the Split take camera, both returning to Storage.
11. **Copy in `SayfieCore`:** `SelectionDeleteCopy` gains Day 1 videos and the Photos sentence, `TakeLabel.takeDeleteMessage` the single-take version, so both pages use the same strings and the tests cover them in the package.

---

## 15. For the UI designer

A new `design/storage-privacy/storage-privacy.pen` (read `design/pro/` and `design/select-delete/` exports as reference; never open, copy or edit an existing `.pen`), exported to `design/storage-privacy/exports/`:

1. Settings whole with Storage and privacy (7.1), the failed-backup row (7.2), and at AX5.
2. Privacy: top, end, diagnostics empty, the failed fact 3 (7.3, 7.4).
3. Storage: top, lists, Select mode, the confirmation, after a delete, the failed backup, empty, counting (7.5 to 7.12), and a take row and a session row at AX5 (7.14).
4. Projects with each storage card, and with day 31 waiting behind one (7.13).

On the board: the take row's three lines with and without a star, saved and not saved, a two-camera take, an unfinished take; the session row under and over 30 days; the breakdown with and without Other files; the contrast pairs of 11.4 measured with `design/pro/scripts/contrast.py`.

Related: [[ux]] and [[spec]] in `design/pro/`; `design/select-delete/`; [[SAYFIE]]; [[decisions]]; [[brand]].

---

## Gilfoyle's review (2026-11-23)

- **Corrected:** fact 2 named "Follow my voice"; the app calls it "Pause on silence" (VF-10, `RecordingSettingsSheet`), so the fact, its wireframe and its copy row now say that.
- **Checked against the code:** `savedToPhotosAt` exists (SchemaV14); the backup exclusion is set on Sayfie's whole folder (record 0018); the sweep's Trash keeps files 7 days (record 0018); captions files are shared from the Export sheet (`CaptionsFileWriter`).
- **Gilfoyle 1 to 11, accepted** as the build's starting point, settled in 12b's Step 1 with the founder. Gilfoyle 3: 12b counts the refused sweep's files in Other files with the notice and **Delete them**; Save to Photos for them waits.

## The founder's answers (2026-11-23)

"ok semua, ya sebelum review": founder 1 to 5 as recommended (the Photos sentence in every Delete confirmation; the card order; no almost-full card under 500 MB; the crash reports fact included; Speech recognition on the Privacy page). Founder 6: `sayfie.app` goes live before the build is submitted to App Review.

## Approved

The founder approved the design on 2026-11-23 ("approve"); HTML mockups stay the design tool from here on ("html saja").
