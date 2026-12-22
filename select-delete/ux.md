UX plan for select-and-delete on Projects and Takes, with the floating primaries and the sample made on the first launch (revised after the founder's review, 2026-10-18): the user goal, the flows step by step, ASCII wireframes, the state inventory (empty, loading, error included), edge cases ranked by severity, every new, changed and removed string with the rules of the summed confirmation, VoiceOver, the AX5 layouts, where I think the decisions cost usability, and where I differ from spec.md.

# Select and delete on Projects and Takes - UX

Written by the ux-designer on 2026-10-18 from [[brief]] (`design/select-delete/brief.md`) and the founder's nine decisions (`eng/decisions.md`, "2026-10-18: Select and delete on Projects and Takes, the primary buttons floating"). The decisions are taken as given and drawn as decided; where I think one costs usability I say so in section 0 and leave it to Gilfoyle. **`spec.md` owns geometry, tokens and pairs; this file owns behaviour, states and words.** Numbers here only show a rule.

Related: [[spec]] (this folder), `design/projects-dark/` and `design/takes-dark/` ([[ux]], [[spec]], [[cto-review]]), `design/listen-dark/spec.md` section 10 (the Projects bar without the gear), `design/edit-page/spec.md` (surfaces and the component scale), record 0063 (radius 8, marks 4, pictures 6), [[context]], [[product]], [[brand]], [[decisions]].

Read for this plan, nothing changed in `repo/` (`sayfie-app` on `main` at `6864512`, after PR #81, the bar with "+" alone):

- `Sayfie/Features/Projects/ProjectListView.swift`, `ProjectRow.swift`
- `Sayfie/Features/Takes/TakesView.swift`, `TakeRows.swift` (`TakeRow`, `UnfinishedTakeRow`, `TakeCardWords`), `SplitSessionRow.swift`
- `Sayfie/Components/CardMoreMenu.swift`, `EditButtonStyle.swift`, `DiscButtonStyle.swift`, `DarkCardButtonStyle.swift`, `EmptyState.swift`
- `Sayfie/Persistence/ScriptStore.swift` (`delete(_ script:)`, `delete(_ take:)`, `keep(_:)`), `ScriptStore+SplitTake.swift` (`deleteSplitSession`), `Script+Card.swift`, `SplitSession+Summary.swift`
- `Sayfie/App/RootView.swift` (the launch recovery task, the privacy cover)
- `SayfieCore`: `TakeLabel`, `SplitSessionCopy`, `TakeCard`, `ProjectCard`, `TakesCopy`, `CardMenuItem`
- Built screens in `design/projects-dark/verify/` and `design/takes-dark/verify/`; the ui-designer's drawing scripts in `design/select-delete/scripts/` (read, not run)

Contrast ratios are WCAG 2.x, computed from the asset catalog's values (white alphas composited on the surface named); the script is in my scratchpad, not in the repo.

**Revised 2026-10-18 after the founder's review** (relayed by the coordinator). Four changes, worked into every section below:

1. **Select and Cancel are plain saffron text**, no face. The founder accepts the risk of "Select" under "Script" on Takes (0.2).
2. **The count is `camText2`**, both "Tap to select" and "N selected".
3. **"+ New script" and Record are the same size**: 52 tall, the same type style, as wide as their labels.
4. **The sample is made automatically on the first launch**: "My First Video" is the first project, and the "Try the sample script" button leaves the app. Assumption, not yet confirmed by the founder: the sample is made once and does not come back after it is deleted. So the empty Projects page only appears after every project is deleted, with new words and the floating "+ New script" (3.0, 4.8, 7.5). The 09a-alt recommendation is withdrawn.

One consequence I add myself, for Gilfoyle to confirm: **the Select row shows from two cards up**, no longer from one, because the first screen a new user sees now holds exactly one card (section 2, open question 3).

---

## 0. Where I think the decisions cost usability (read first)

Drawn as decided. Each point is for Gilfoyle to take to the founder, or to drop.

1. **Record floating on Takes is a step back from today's dock (medium).** Today Record is docked and full width (`TakesView.dock(for:)`): the largest target on the page, reachable with either thumb, and the list ends above it, so it never covers a card. Floating at the bottom right, it sits over the trailing strip of the cards, which is exactly where every card's "..." lives (x 348 to 392 on the XR), and decision 4 makes "..." the only way to delete one take. The bottom inset lets the *last* card scroll clear; it does not help the card that happens to sit under the pill at rest, whose "..." is covered until the user scrolls. The gain is one pattern with Projects, where the move is a clear win ("+" goes from the top right of the bar to the thumb, with a label). Alternative: only "+ New script" floats and Record keeps its full-width dock, or both pages dock their primary full width. Cheapest test: the founder walks 05 on the XR one-handed and opens "..." on the card under Record. Confidence: medium. **Gilfoyle's call (`cto-review.md`): floating, judged on the walk after the build.** Now that both pills are 52 tall, "+ New script" covers a little more of a Projects card than before (52 instead of 44), so the walk should cover Projects too.
2. **"Select" pinned right under "Script" (medium-low): risk accepted by the founder.** When Takes scrolls, the bar's "Script" (saffron, top right) and the pinned "Select" (saffron, 44 pt under it, same edge) are two saffron six-letter words that start with "S"; a slip on Script opens a page, a slip on Select starts a mode. I had suggested a face or a glyph; **the founder chose plain saffron text for Select and Cancel and accepts the risk.** Drawn and built as plain text. What still holds: Select keeps a 44 pt touch height and at least 44 wide, and nothing else saffron sits between it and Script. If the walk shows slips, the face is the cheap fix (spec.md drew it on the board).
3. **The empty Projects page (resolved by the founder's revision).** My concern was that a floating "+ New script" would push "Try the sample script" down to a grey button at the first launch. The founder removed the question: the sample is now made automatically as the first project, the button leaves the app, and the empty page only appears after every project is deleted. There the floating "+ New script" is the only action and the right one. **The 09a-alt recommendation is withdrawn.**
4. **The Projects message drops the scripts (low, words).** The decision's example reads "This deletes 12 takes (1.4 GB) and 1 Split take in progress." The single message names the script first ("This deletes the script, its 3 takes (158.3 MB) and its Split take in progress.", `TakeLabel.scriptDeleteMessage`), because the script is the one thing a learner wrote and cannot record again. I propose "This deletes their scripts, 12 takes (1.4 GB) and 1 Split take in progress." The founder's words work if he prefers them; the rule is the same either way. **Gilfoyle took "their scripts" first (`cto-review.md`).**
5. **Swipe removal and VoiceOver (low, no change proposed).** The swipe also gave VoiceOver users "Delete" in the Actions rotor. "..." is the next element after every card, one swipe away, so nothing becomes unreachable. I do not add a custom action: it would be a second single-delete route, which decision 4 rules out.

Decisions 3, 5, 6, 7, 8 and 9 I agree with. No Select All is right for release 1: picking every card one by one is slow on purpose, and Storage (STO-1) is where size-led cleaning belongs.

**Found while reading (not this round's screens):**

- On iOS 26 and later a `confirmationDialog` is a **popover anchored to its source, without Cancel** (`design/projects-dark/verify/projects-sim-6-delete-dialog.png`); a tap outside cancels. That is fine here as long as the summed dialog is attached to the Delete button, so it opens at the thumb and not at the top of the page (section 11).
- `EditButtonStyle.destructive` while pressed is `rec` at 70% on black, **3.15 : 1**, under 4.5 for its label for as long as the finger is down. Transient and already built (the unfinished card's Delete); worth fixing when the style is next touched, not a blocker.

---

## 1. The user goal

Rina (22, Surabaya) has used Sayfie for three weeks. Projects holds eight scripts, three of them practice scripts she is done with. "Our Coffee Story" has a Split take she gave up at sentence 5 and five takes; she wants to keep Take 3 (her favourite) and Take 5, nothing else. Her phone says storage is almost full, and each take is 50 to 500 MB.

She wants to:

1. **Pick several things and delete them in one go**, seeing what she picked and how much goes.
2. **Keep what she wants to keep**: nothing opens when she means to pick, nothing goes without a clear question, and there is always a way out that deletes nothing.
3. **Reach New script and Record with her thumb** wherever the list is scrolled.

What the pages must not do: open a take or the camera when she meant to pick it; delete without saying how many and how much; leave her unsure whether she is still selecting; hide the one-item route ("...").

---

## 2. What I decided inside the brief

| Question | Answer | Why |
|---|---|---|
| The way out | **Cancel** | Leaving Select mode never deletes or saves anything, and "Cancel" says exactly that. Photos uses Cancel for the same job. "Done" suggests something was finished or saved |
| The floating primary in Select mode | **Hidden** (it fades out, and back in when the mode ends) | The mode has one bottom action, Delete; Record beside Delete invites a wrong tap, and it would start something new in the middle of a selection. Hiding it also frees the strip where the circles are |
| Delete | **A docked, full-width destructive button** at the bottom (`EditButtonStyle(.destructive)`: `rec` words, `trash` and a 1 pt `rec` outline on black, 5.63 : 1), the list ending above it | Wide, reachable with either thumb, never covers a circle; it reads as the mode's bar, as Photos and Files do. Red stays text and outline only |
| Delete with nothing selected | **Shown, disabled** (45%), and the count reads "Tap to select" | Nothing jumps when the first card is picked; the user sees what will come |
| One card selected | **Today's single dialog for that card, word for word** | No "Delete 1 takes?"; the dialog names the item ("Delete Take 4?") as More does |
| After deleting | **Select mode ends**, the page is at rest | The job is done; Select is one tap away for more |
| The unfinished take card | **Selectable.** In Select mode Keep and Delete hide and the circle takes the trailing 44 pt slot the other cards give More | It is the card most likely to be deleted; hiding its buttons means a tap can only pick it |
| An unfinished take being kept | **Not selectable** (spinner in the slot) | It is turning into a finished take; when Keep finishes it arrives as a finished card, unchecked |
| The Split take card | **Selectable** (decision 5); a tap picks it and never opens the camera | |
| Listen and Script (Takes) | **Disabled** (45%; VoiceOver says "dimmed"); **Back works** and ends the mode | Select mode never outlives the page, so there is nothing to restore later. Hiding Listen would make the whole list jump 44 pt |
| The Select row with one card | **Hidden: the row shows from two cards up** (changed after the founder's revision) | With the sample made on the first launch, the very first screen holds exactly one card, "My First Video". A "Select" there offers a mode with nothing to choose between, beside the one saffron action a new user should see ("+ New script"), and one card is deleted faster through "..." anyway. The cost: the row appears when a second card arrives, which happens on returning to the page (from New script or the camera), never under the finger. Open question 3 |
| Favourites in a bulk pick | **The summed dialog says how many are favourites** | The star is the user's own "keep this" mark, and a bulk pick is where a wrong card slips in. New beyond decision 7; Gilfoyle kept it (`cto-review.md`) |

---

## 3. The flows, step by step

### 3.0 F0 The first launch (new: the sample is made for the user)

Until onboarding (ONB-1, slice 12) exists:

| # | Rina does | She sees |
|---|---|---|
| 0 | Opens Sayfie for the first time | Before Projects shows, the app makes the sample once: "My First Video" (`SampleScript`, eight short sentences by "Tim", `isSample`). Projects: the large title, **one card**, "My First Video" (the script tile, "30 sec to read aloud"), **no Select row** (one card), **+ New script** floating. No empty state, no sample button |
| 1 | Taps "My First Video" | Its Takes page: the header line with Listen, "No takes yet" / "Tap Record to make your first take.", **Record** floating |
| 2 | Taps Record | The Record choice sheet, then the camera, as today |

From Projects to the sample's Takes page is one tap, as "Try the sample script" was, so the route to a first video keeps its length. She can also tap **+ New script** for her own words; the sample just waits as a card.

Once onboarding exists, its last page's button opens the sample's Takes page directly, and Back leads to Projects with the card (proposal for ONB-1 in 7.5).

**Rules.**

- **Made once.** A flag is set when the sample's write succeeds; it is never made again, even after the user deletes it (the founder's confirmation pending, open question 1). Deleting "My First Video" is like deleting any project: today's dialog, and it is gone.
- **The write fails at the first launch**: Projects shows its empty state (4.8), with no alert, since nothing the user did failed. The flag is not set, so the next launch tries again.
- **An existing install** (an update, not a first launch) never gets the sample: on its first run of the new version the flag is set without a write whenever the store already holds a script. Only test phones are affected before release.

### 3.1 F1 Projects: delete several projects

| # | Rina does | She sees |
|---|---|---|
| 0 | Opens the app | Projects at rest: the large title, the **Select row** right above the first card's top right ("Select" in plain saffron text at the right, nothing at the left), eight cards, **+ New script** floating at the bottom right |
| 1 | Taps **Select** | The row reads **"Tap to select"** (grey, `camText2`) at the left and **Cancel** (plain saffron text) at the right, in the same place as Select. Every card's "..." becomes an **empty circle** in the same 44 pt slot (a cross-fade, nothing moves). + New script fades out. The **Delete dock** rises at the bottom, Delete disabled |
| 2 | Taps "Practice: Ordering Coffee" | Its circle fills (saffron, ink check) and the card gets its selected outline (spec.md). The row reads **"1 selected"** (grey, like "Tap to select"). Delete is enabled. Nothing opens |
| 3 | Taps "My First Video" | "2 selected" |
| 4 | Taps "My First Video" again (changed her mind), then again | "1 selected", then "2 selected" |
| 5 | Taps **Delete** | **"Delete 2 projects?"** / "This deletes their scripts, 15 takes (331.8 MB) and 1 Split take in progress." / **[Delete 2 projects]** / Cancel. On iOS 18 the system action sheet rises from the bottom; on iOS 26 and later a popover points at Delete, and a tap outside cancels |
| 6a | Taps **Delete 2 projects** | The two cards leave. Select mode ends: the row reads "Select" (or goes, if fewer than two cards are left), the circles turn back into "...", + New script comes back. VoiceOver hears "2 projects deleted." |
| 6b | Taps **Cancel** instead | The dialog closes; both cards stay checked, "2 selected" |
| 7 | At any time in the mode, taps **Cancel** in the row | Every circle clears, the page is at rest, nothing is deleted |

**Scrolled.** Once the list scrolls, the Select row **pins under the bar** (the inline title "Projects" above it) and every step above works the same: Select, Cancel and the count stay in view however far down she picks.

### 3.2 F2 Takes: the Split take and two takes

| # | Rina does | She sees |
|---|---|---|
| 0 | Opens "Our Coffee Story" | The header line ("142 words · 1 min 5 sec to read aloud" and Listen), the **Select row** under it, the Split take in progress card (5 of 8 sentences), Take 5 to Take 1, **Record** floating at the bottom right, the same size as + New script (52 tall) |
| 1 | Taps **Select** | As F1 step 1. Also **Listen** and the bar's **Script** dim and stop responding; **Back** stays |
| 2 | Taps the Split take card | It is checked; the camera does **not** open. "1 selected" |
| 3 | Taps Take 4 and Take 1 | "3 selected" |
| 4 | Taps **Delete** | **"Delete 3 items?"** / "This deletes 2 takes (116.1 MB) and 1 Split take in progress (5 sentences, 21.4 MB)." / **[Delete 3 items]** / Cancel |
| 5 | Confirms | The three cards leave, the mode ends, Record comes back, VoiceOver hears "3 items deleted." Record's choice sheet now offers Split take as "One sentence at a time. Redo any sentence." again, since nothing is in progress |

Had she also picked Take 3, the message would end with **"1 of the takes is a favorite."**

### 3.3 F3 One item (unchanged, except that the swipe is gone)

"..." > Delete project, Delete take or Delete Split take opens today's dialog with today's words. The unfinished card keeps its own Delete button. A swipe on any card now does nothing (decision 4).

### 3.4 F4 Leaving in Select mode

- **Takes, Back** (the button or the edge swipe): the page goes, the picks with it, nothing is deleted.
- **Projects**: there is no way off the page in Select mode (cards pick, the pill is hidden, the bar is empty), only Cancel or Delete.
- **The app goes to the background, the phone locks, a call comes in**: the privacy cover shows (`RootView`, `PrivacyCover`); on return the mode and the picks are as they were, the dialog too if it was open. If the system ended the app meanwhile, the page opens at rest.

### 3.5 F5 Reaching the primary

At rest the pill is always at the bottom right. The list has a bottom inset as tall as the pill plus its margins, so the last card's "..." scrolls clear of it (spec.md gives the number). At the accessibility sizes the primary docks full width instead (section 9).

### 3.6 Flow diagram

```
                       tap Select
        [ At rest ] -----------------> [ Selecting, none ]
          ^   ^   ^                      |     ^      Delete disabled,
          |   |   |          tap a card  |     | tap the last checked card
          |   |   |                      v     |
          |   |   |                    [ Selecting, n >= 1 ] <-----------+
          |   |   |                      |                               |
          |   |   +--- Cancel, Back, ----+  tap Delete                   |
          |   |        escape            v                               |
          |   |                       [ Confirming ]                     |
          |   |                        |        |  Cancel, tap outside   |
          |   |   confirmed, deleted   |        +------------------------+
          |   +------------------------+                                 |
          |     (announce "2 projects deleted.")                         |
          |                                                              |
          +-- all cards gone --> [ Empty ]     confirmed, write failed --+
                                               (alert "Couldn't delete",
                                                the picks kept)
```

---

## 4. Wireframes

Default text size, 414 pt wide, unless named. Geometry and the drawn look are spec.md's; these show what is there and what changes.

### 4.1 Projects at rest (01)

```
+----------------------------------------------+  black
| 9:41                                    [##] |
|                                              |  bar: empty ("+" left it, decision 2)
| Projects                                     |  large title
|                                     Select   |  Select row: nothing at the left
| +------------------------------------------+ |  card camBg, radius 8
| | [pic] Our Coffee Story               ... | |  "..." More, 44 target
| |       1 min 5 sec to read aloud          | |
| |       * Split take in progress           | |
| +------------------------------------------+ |  10 apart
| | [pic] Weekly Update for the Team     ... | |
| |       2 min to read aloud                | |
| |       * 1 unfinished take                | |
| +------------------------------------------+ |
| | [doc] Practice: Ordering Coffee      ... | |
| |  ...                                     | |
| +------------------------------------------+ |
|  ... (five more cards, 90 apart)             |
| +------------------------------------------+ |
| | [doc] Untitled          +---------------+ |  the pill floats over the eighth
| +------------------------ | + New script  |-+  card's trailing end: its "..."
|                           +---------------+  |  is under it until she scrolls (01)
+----------------------------------------------+
```

### 4.2 Projects scrolled, the row pinned (02)

```
+----------------------------------------------+
| 9:41                                    [##] |
|                   Projects                   |  inline title
|----------------------------------------------|  the bar keeps its own line (Gilfoyle)
|                                     Select   |  pinned: opaque black, no line under it
| | [pic] My First Video                 ... | |  cards pass under the row
| |       30 sec to read aloud               | |
| +------------------------------------------+ |
|  ...                                         |
| +------------------------------------------+ |
| | [doc] Untitled                       ... | |  the last card ends above the pill
| +------------------------------------------+ |  (the bottom inset), its "..." clear
|                          +---------------+   |
|                          | + New script  |   |
|                          +---------------+   |
+----------------------------------------------+
```

### 4.3 Projects in Select mode, two selected (03)

```
+----------------------------------------------+
| 9:41                                    [##] |
|                                              |
| Projects                                     |
| 2 selected                           Cancel  |  count camText2; Cancel plain saffron text
| +------------------------------------------+ |
| | [pic] Our Coffee Story               ( ) | |  empty circle in More's slot
| +------------------------------------------+ |
| | [pic] Weekly Update for the Team     ( ) | |
| +------------------------------------------+ |
| #==========================================# |  selected: outline (spec.md)
| # [doc] Practice: Ordering Coffee      (v) # |  checked: saffron disc, ink check
| #       20 sec to read aloud               # |
| #       * Split take in progress           # |
| #==========================================# |
| # [pic] My First Video                 (v) # |
| #       30 sec to read aloud               # |
| #==========================================# |
| | [doc] About Me for the Interview     ( ) | |
|----------------------------------------------|  hairline while cards pass under
| [             (bin)  Delete                ] |  rec words and outline, full width
+----------------------------------------------+
```

With nothing picked yet, the row reads "Tap to select" (also `camText2`) and Delete is at 45%.

### 4.4 The confirmation, iOS 18 (04)

```
|  (the page under the system dim)             |
|  +----------------------------------------+  |
|  |          Delete 2 projects?            |  |  system action sheet, dark
|  |  This deletes their scripts, 15 takes  |  |
|  |  (331.8 MB) and 1 Split take in        |  |
|  |  progress.                             |  |
|  |----------------------------------------|  |
|  |           Delete 2 projects            |  |  destructive role, the system red
|  +----------------------------------------+  |
|  +----------------------------------------+  |
|  |                Cancel                  |  |  the tint
|  +----------------------------------------+  |
```

On iOS 26 and later the same words come as a popover pointing at Delete, without Cancel.

### 4.5 Takes at rest (05)

```
+----------------------------------------------+
| < Projects                          Script   |
| Our Coffee Story                             |
| 142 words · 1 min 5 sec to read     ( hp )   |  one line on the XR
| aloud                                        |
|                                     Select   |  the Select row, under the header line
| +------------------------------------------+ |
| | Split take in progress               ... | |
| | 5 of 8 sentences · today                 | |
| | == == == == == -- -- --                  | |
| +------------------------------------------+ |
| | [pic] Take 5                         ... | |
| |       1 min 6 sec · 54.8 MB · 1080p ·    | |
| |       today                              | |
| +------------------------------------------+ |
| | [pic] Take 4                         ... | |
| | [pic] Take 3 *                       ... | |  * the favourite star
| | [pic] Take 2                         ... | |
| | [pic] Take 1                         ... | |
| +------------------------------------------+ |  on the XR with five takes the list
|                            +-------------+   |  ends 42 above Record; with more,
|                            | (o) Record  |   |  the card under it has its "..."
|                            +-------------+   |  covered until she scrolls (06)
+----------------------------------------------+
```

### 4.6 Takes in Select mode: the Split take and two takes (07)

```
+----------------------------------------------+
| < Projects                          Script   |  Script dimmed, disabled; Back works
| Our Coffee Story                             |
| 142 words · 1 min 5 sec to read     ( hp )   |  Listen dimmed, disabled
| 3 selected                           Cancel  |
| #==========================================# |
| # Split take in progress               (v) # |  a tap picks it; the camera stays shut
| # 5 of 8 sentences · today                 # |
| # == == == == == -- -- --                  # |
| #==========================================# |
| | [pic] Take 5                         ( ) | |
| #==========================================# |
| # [pic] Take 4                         (v) # |
| #==========================================# |
| | [pic] Take 3 *                       ( ) | |
| | [pic] Take 2                         ( ) | |
| #==========================================# |
| # [pic] Take 1                         (v) # |
| #==========================================# |
|----------------------------------------------|
| [             (bin)  Delete                ] |
+----------------------------------------------+
```

**The unfinished card, at rest and in Select mode** (not on 07, which has none):

```
at rest                                      Select mode
| [pic] Unfinished take                  |   | [pic] Unfinished take              ( ) |
|       38 sec · 29.4 MB · 1080p · today |   |       38 sec · 29.4 MB · 1080p ·       |
|       [ (v) Keep ] [ (bin) Delete ]    |   |       today                            |
```

Keep and Delete hide; the circle takes the trailing slot; the card is a picking button like the others, and shrinks from 92 to 80 at the default size.

### 4.7 The confirmation on Takes (08)

```
|  +----------------------------------------+  |
|  |            Delete 3 items?             |  |
|  |  This deletes 2 takes (116.1 MB) and   |  |
|  |  1 Split take in progress (5           |  |
|  |  sentences, 21.4 MB).                  |  |
|  |----------------------------------------|  |
|  |             Delete 3 items             |  |
|  +----------------------------------------+  |
|  +----------------------------------------+  |
|  |                Cancel                  |  |
|  +----------------------------------------+  |
```

### 4.8 The empty pages (09)

Projects (seen only after every project is deleted, or if the sample could not be made at the first launch; no dock, no Select row):

```
| Projects                                     |
|                                              |
| [doc]                                        |  IconTile 44, as built
| No projects yet                              |  headline, a header for VoiceOver
| Tap New script to write or paste what you    |  the new message (7.1)
| want to say.                                 |
|                                              |
|                                              |
|                                              |
|                          +---------------+   |
|                          | + New script  |   |  the floating primary, 52 tall,
|                          +---------------+   |  the page's only action
+----------------------------------------------+
```

Takes (no Select row: nothing to pick; the pill as on 05):

```
| Our Coffee Story                             |
| 142 words · 1 min 5 sec to read     ( hp )   |
|                                              |
| No takes yet                                 |
| Tap Record to make your first take.          |
|                                              |
|                           +------------+     |
|                           | (o) Record |     |
+----------------------------------------------+
```

With only a Split take in progress there is no Select row either (one card: "..." deletes it), then the card, then "No takes yet" with `SplitSessionCopy.emptyHint`, and the pill.

### 4.8b The first launch (not in the brief's export list)

```
+----------------------------------------------+
| 9:41                                    [##] |
|                                              |  bar: empty
| Projects                                     |
| +------------------------------------------+ |  no Select row: one card
| | [doc] My First Video                 ... | |  the sample, made at the first launch;
| |       30 sec to read aloud               | |  the script tile until its first take
| +------------------------------------------+ |
|                                              |
|                                              |
|                          +---------------+   |
|                          | + New script  |   |
|                          +---------------+   |
+----------------------------------------------+
```

### 4.9 AX5, Projects in Select mode, pinned (10)

```
+----------------------------------------------+
| 9:41                                    [##] |
|                   Projects                   |  inline title (the system's)
|                                   Cancel     |  line 1: the way out, where Select was
| Tap to select                                |  line 2: the count (when both do not
|----------------------------------------------|  fit on one line)
| +------------------------------------------+ |
| | [pic]                                ( ) | |  picture on its own row, the circle
| | Our Coffee                               | |  top right where More is (record 0063)
| | Story                                    | |  the words under the picture at the
| | 1 min 5 sec to                           | |  card's inner width
| | read aloud ...                           | |
| +------------------------------------------+ |
|----------------------------------------------|
| [ (bin)  Delete                            ] |  full width, 88 tall (spec.md)
+----------------------------------------------+
```

### 4.10 AX5, Takes in Select mode, pinned (10)

```
+----------------------------------------------+
| < Back       Our Coffee Story      Script    |  Script dimmed
| 3 selected                         Cancel    |  one line while both fit
|----------------------------------------------|
| #==========================================# |
| # [pic] Take 4                         (v) # |  title beside the picture, circle
| #                                          # |  top right, top aligned with it
| # 1 min 9 sec · 57.2 MB ·                  # |  summary under the picture
| # 1080p · today                            # |
| #==========================================# |
|----------------------------------------------|
| [ (bin)  Delete                            ] |
+----------------------------------------------+
```

At rest at AX sizes, the primary is docked full width (the built Takes dock) instead of floating; section 9.

---

## 5. State inventory

### 5.1 The page (both pages)

| State | Select row | Cards' trailing slot | A tap on a card | Bottom | Bar (Takes) | Ways out |
|---|---|---|---|---|---|---|
| **Empty** (no card) | None | | | The floating primary (+ New script, Record); the Projects dock is gone | As today | |
| **One card** | None (the row shows from two cards) | "..." | Opens | The floating primary | All work | |
| **At rest** (two cards or more) | "Select" (plain saffron text) at the right; above the first card, pinned under the bar once scrolled | "..." | Opens: the Takes page, the Edit page, the Split take camera | The floating primary | Back, Script, Listen all work | Select |
| **Selecting, none** | "Tap to select" (`camText2`) and Cancel | Empty circles | Checks it | Delete dock, Delete disabled | Script and Listen disabled; Back works | Cancel, Back, the escape gesture (a tap on a card moves to "Selecting, n") |
| **Selecting, n** | "n selected" (`camText2`) and Cancel | Circles, n checked | Checks or unchecks | Delete enabled | As above | Delete, Cancel, Back, escape |
| **Confirming** | Unchanged under the dialog | | | | | Delete (n), Cancel or a tap outside |
| **Deleted** | Back to "Select", or gone if fewer than two cards are left | "..." | Opens | The primary returns | All work | |
| **Delete failed** | Stays "n selected" | Picks kept | | Delete enabled | | The alert's OK |

### 5.2 Each card in Select mode

| Card | In Select mode | Notes |
|---|---|---|
| Project | The circle in More's slot; the card picks | Marks line, picture, title unchanged |
| Split take in progress | The circle in More's slot; picks, never opens the camera | Its hint "Opens the camera to carry on." is not read in the mode |
| Finished take | The circle in More's slot; picks | Star and Split badge unchanged |
| Unfinished take | Keep and Delete hide; the circle in the trailing 44 slot; picks | The card is one button in the mode (today it is not a button) |
| Unfinished take, keeping | The system spinner in the slot; cannot be picked | Keep can only be running if it started before Select (its button is hidden in the mode). When Keep ends, it arrives as a finished card, unchecked |
| Any, pressed | Today's pressed face (#2E2E2E) | |
| Any, thumbnail loading | Unchanged, can be picked | |

### 5.3 Empty, loading, error

- **Empty**: see 4.8. No Select row with fewer than two cards. On Projects the empty state is no longer the first-launch screen: it appears only after every project is deleted (the sample does not come back), or if the sample's write failed at the first launch.
- **First launch**: see 3.0 and 4.8b. The sample is written before Projects shows, so the page never flashes empty and then fills.
- **Loading**: the pages have none of their own. The lists are local queries, ready when the page is; thumbnails show their `camControl` square while they load (as built); Keep shows its spinner. **Deleting shows no progress**: the rows go as soon as the store has written (one write for the whole pick), and the files are removed after that, so even 5 GB goes without a wait. If removing files is ever slow, it happens after the rows are gone and needs no screen.
- **Error**: one. The store's write fails: alert **"Couldn't delete"** / "Nothing was deleted. Try again." / **[OK]**; the mode and the picks stay, so Delete can be tried again. This needs the delete to be all or nothing (section 11). A file left on disk after a write that worked is not the user's problem: `sweepOrphans` removes it at the next launch (`RootView`).

---

## 6. Edge cases, ranked by severity

| # | Severity | Case | What happens | Why |
|---|---|---|---|---|
| 1 | **High** | A wrong card in a bulk pick (a favourite, the Split take, a project with many takes) | The dialog counts and sizes everything that goes: takes and their size, the Split take with its sentences, favourites; one card gets its own named dialog | There is no undo and no trash. The dialog is the only guard, so it must be exact |
| 2 | **High** | A tap in Select mode opening something | In the mode a card's only action is to pick; More is not in the tree; Listen and Script are disabled; the pill is hidden | The Split take card opens the camera at rest, take cards open the Edit page. Opening either mid-pick loses the picks and surprises |
| 3 | **High** | The delete half works | One write for the whole pick: all rows go or none do; on failure the alert, with the picks kept | Half a delete leaves a count that no longer matches the screen and no way to know what went |
| 4 | Medium | The pill covers a card's "..." | The bottom inset lets the last card clear it; at rest the card under it needs a scroll; in Select mode the pill is hidden, so it never covers a circle | Section 0.1 |
| 5 | Medium | Leaving the page or the app in Select mode | Back ends the mode and deletes nothing; background, lock and calls keep the mode and the picks | Section 3.4 |
| 6 | Medium | An unfinished take being kept | Not selectable; it arrives as a finished card, unchecked | It is changing state under the pick |
| 7 | Medium | "Select" right under "Script" when pinned | Plain saffron text, as the founder chose; risk accepted, watched on the walk | Section 0.2 |
| 8 | Medium | Cards appear while selecting | Picks are kept by id, never by position: a card that appears arrives unchecked, an order change never moves a check, a card that goes drops out of the count | The launch recovery (`RootView`'s task) can add an unfinished card a moment after launch |
| 9 | Medium | iOS 26 and later: the dialog is a popover without Cancel | Attached to Delete, so it opens at the thumb; a tap outside or the escape gesture cancels | `projects-sim-6-delete-dialog.png` |
| 10 | Low | Delete with nothing picked | Disabled, at 45%; "Tap to select" says what to do; VoiceOver "Delete, dimmed" | |
| 11 | Low | One card on the page (the first launch, a Takes page with one take or only a Split take) | No Select row; "..." deletes the card | Nothing to choose between; the first screen stays clean (section 2) |
| 12 | Low | The empty pages | No Select row; the floating primary is the only action | Nothing to pick |
| 13 | Low | Everything deleted | The page's empty state; VoiceOver focus on its title. On Projects that includes "My First Video": the sample does not come back (assumption, open question 1) | |
| 14 | Low | The sample's write fails at the first launch | Projects shows its empty state with no alert; the next launch tries again | The flag is set only after a write that worked (3.0) |
| 15 | Low | The user deletes the sample, then looks for it | It is gone, like any project; nothing on Projects brings it back | If the founder wants a way back, it belongs in Settings (slice 12), not on Projects |
| 16 | Low | A very large pick (all 30 takes) | No limit; the count and the dialog sum it | No Select All, by decision |
| 17 | Low | Dynamic Type at AX sizes | The row stacks when it must; the primary docks | Section 9 |

---

## 7. Words

Every string is English; no em or en dash. The rules for the dialogs belong in `SayfieCore` as a package rule (a `SelectionCopy`, or two functions on `ProjectCard` and `TakeCard`), tested there like `TakeLabel`.

### 7.1 New

| Where | Words | Notes |
|---|---|---|
| Select row at rest | **Select** | iOS's word; plain saffron text (the founder's call) |
| Select row in the mode | **Cancel** | Section 2; plain saffron text |
| The count, none picked | **Tap to select** | `camText2`; says what to do |
| The count | **1 selected**, **2 selected** | `camText2`, like "Tap to select" (the founder's call); no noun: the page says what the cards are |
| Projects empty state, message | **Tap New script to write or paste what you want to say.** | Replaces the message that offered the sample (7.3). It names the one button on the page, as "Tap Record to make your first take." does on Takes, and says what New script is for in plain words a B1 reader knows: "write or paste" (SCR-2's paste support; many learners bring words from their notes) and "what you want to say", which echoes the tagline "Say what you wanna say" in plain English. It joins my first draft ("... your own words.") with the ui-designer's proposal ("Tap New script to write what you want to say. Then record yourself saying it."), in one sentence. The title stays **"No projects yet"**, the same shape as "No takes yet" |
| Delete dock | **Delete** (with `trash`) | Disabled with nothing picked |
| Failure alert | **Couldn't delete** / "Nothing was deleted. Try again." / **OK** | Needs the all-or-nothing write; the single deletes use it too (Gilfoyle, `cto-review.md`) |
| Projects dialog, 2 or more | **Delete 2 projects?** / message 7.2 / **[Delete 2 projects]** | Decision 7 |
| Takes dialog, takes only | **Delete 4 takes?** / "This deletes their videos (820 MB)." / **[Delete 4 takes]** | Decision 7, word for word |
| Takes dialog, takes and a Split take | **Delete 3 items?** / message 7.2 / **[Delete 3 items]** | The Split take is counted (decision 5), so the number matches "3 selected". "Items" is what Photos says for a mixed pick. Gilfoyle chose these words (`cto-review.md`) |
| Takes dialog, only Split takes (older data with several) | **Delete 2 Split takes?** / "This deletes the 9 sentences you recorded (40.2 MB)." / **[Delete 2 Split takes]** | Today one per script; older data may hold more (`SplitSessionCopy.mark`) |
| VoiceOver hints | Select: "Choose projects to delete." / "Choose takes to delete."; Cancel: "Nothing is deleted."; Delete: "Asks before deleting." (the words of `SplitSessionCopy.deleteThisHint`); a card in the mode: "Adds it to the selection." / "Removes it from the selection." | Section 8 |
| VoiceOver value on Delete | "2 selected" | "Delete, 2 selected, button" |
| VoiceOver announcements | Each pick: "2 selected"; the last one off: "None selected"; after deleting: "2 projects deleted.", "4 takes deleted.", "3 items deleted.", "2 Split takes deleted."; one card: "Project deleted.", "Take deleted.", "Split take deleted." (the last one exists, `SplitSessionCopy.deleted`) | |
| VoiceOver label, unfinished card in the mode | "Unfinished take, 38 sec · 29.4 MB · 1080p · today" | Today the card is not one element; in the mode it is one button |

### 7.2 The summed messages (two or more picked)

**Projects.** From the picked projects: T = all their takes (any state, as `deleteMessage(for:)` counts `script.takes`), B = those takes' bytes, S = their Split takes in progress (`Script.splitSessionsInProgress`).

- Parts, in order: "their scripts"; then "1 take (B)" or "T takes (B)" when T > 0; then "1 Split take in progress" or "S Split takes in progress" when S > 0.
- Joined as today's single message joins them: one part "This deletes A.", two "This deletes A and B.", three "This deletes A, B and C."

| Pick | Message |
|---|---|
| No takes, no Split take | This deletes their scripts. |
| Takes | This deletes their scripts and 12 takes (1.4 GB). |
| One take in all | This deletes their scripts and 1 take (52.1 MB). |
| Takes and a Split take | This deletes their scripts, 15 takes (331.8 MB) and 1 Split take in progress. |
| A Split take, no takes | This deletes their scripts and 1 Split take in progress. |

The size sits with the takes, as in the single message, which does not size the Split take either.

**Takes.** From the picked cards: k = takes (finished and unfinished), Bt = their bytes, f = favourites among them, s = Split takes in progress, r = their recorded sentences, Bs = their bytes (`SplitSessionSummary.recorded` and `.bytes`, as the single Split take dialog uses).

| Pick | Title / message / button |
|---|---|
| k >= 2, s = 0 | Delete k takes? / This deletes their videos (Bt). / Delete k takes |
| k >= 1, s >= 1 | Delete (k + s) items? / This deletes 2 takes (116.1 MB) and 1 Split take in progress (5 sentences, 21.4 MB). / Delete (k + s) items |
| k = 0, s >= 2 | Delete s Split takes? / This deletes the r sentences you recorded (Bs). / Delete s Split takes |
| f >= 1 (added to either of the first two) | "1 of the takes is a favorite." or "f of the takes are favorites.", as a second sentence |

Counts: "1 take" and "k takes", "1 Split take in progress" and "s Split takes in progress", "1 sentence" and "r sentences". Sizes through `TakeLabel.size(bytes:)`.

**One card picked**: the card's own dialog, unchanged: "Delete "Our Coffee Story"?" with `TakeLabel.scriptDeleteMessage` and [Delete project]; "Delete Take 4?" / "This deletes the take's video (57.2 MB)." / [Delete take]; "Delete the unfinished take?" with the same message; "Delete this Split take?" / `SplitSessionCopy.deleteMessage` / [Delete Split take].

### 7.3 Changed

| What | Before | After | Why |
|---|---|---|---|
| Projects' New script | "+" in the bar, label "New script" | The floating pill **"+ New script"**, same label, 52 tall | Decision 2; the size is the founder's revision |
| Takes' Record | Docked, full width | Floating, the same size and type style as "+ New script" (52 tall, content width), same words "Record", hint "Asks how you want to record." | Decision 2; the founder's revision (no longer "a little larger") |
| Projects empty state, message | "Bring your own words, or try the sample script and record your first video in a minute." | "Tap New script to write or paste what you want to say." | The sample button is gone and the sample is already the first project; the page now shows only after everything is deleted, so it must not promise a sample |
| Projects empty state, actions | A dock: "Try the sample script" (primary) and "New script" (secondary) | None in the column; the floating "+ New script" is the only action | The founder's revision |
| The single deletes' failure alert | "Couldn't save" with the system's error text | "Couldn't delete" / "Nothing was deleted. Try again." | Gilfoyle's call: "save" was the wrong word for a delete |
| The cards' hints | Read always | Not read in Select mode; the mode's hints instead | They would describe what a tap no longer does |
| `SAYFIE.md` SCR-3 | "Delete a project by swiping its row on the Projects screen" | "Delete a project through More on its card, or several at once with Select" (Gilfoyle's words when the design is approved, decision 6) | |

### 7.4 Removed

- The three swipe actions' "Delete" (project card, Split take card, finished take card).
- **"Try the sample script"**, the empty state's primary button (`ProjectListView.emptyState`), with its behaviour: disabled after the first tap (`isMakingSample`) so two samples were never made.
- The empty state's message "Bring your own words, or try the sample script and record your first video in a minute."
- The empty state's docked secondary **"New script"** (the floating "+ New script" replaces it).
- The bar's "+" (label "New script"), moved to the floating pill.

### 7.5 Notes for `SAYFIE.md` and other docs (for Gilfoyle, when the design is approved)

| Row | Today | Proposed |
|---|---|---|
| SCR-1 | "Empty state with "Try the sample script" and "New script"." | "The sample script is the first project from the first launch (ONB-7). The empty state shows only once every project is deleted: "No projects yet", "Tap New script to write or paste what you want to say." and the floating New script." Also: New script floats at the bottom right; Select deletes several projects (decisions 2 and 3) |
| ONB-7 | "A sample script so the user can try the full loop in the first minute. ..." | Add: "Made automatically on the first launch as the first project, "My First Video", once. Deleting it is final; it is not made again (the founder to confirm). No button makes it." |
| ONB-1 | "Only the last page has **Try the sample script**, straight into ONB-7" | **The last page's button opens the sample's Takes page** ("My First Video", made at the first launch before onboarding ends), so a new user is one tap from Record, as today's plan intends; Back leads to Projects with the card. If the sample is missing (its write failed), the button opens Projects. **Label: "Make my first video"** (my proposal: the sample is no longer something to try but the user's first project, its title is "My First Video", and the line ends the page about sharing with the world). "Get started" is the neutral fallback. Open question 2 |
| SCR-3 | "Delete a project by swiping its row on the Projects screen" | "Delete a project through More on its card, or several at once with Select" (decision 6) |
| `marketing/brand/brand.md` (Jared's file) | Quotes "Bring your own words, or try the sample script..." as actual app copy | That line leaves the app; the CMO's file should drop it when the round ships |

---

## 8. VoiceOver and Voice Control

**Reading order** follows what is drawn. At rest on Projects: "Projects" (heading), "Select", the cards (each card, then "More, <name>"), then **"New script"** last. On Takes: Back, the title, Script; the header line and Listen; "Select"; the cards; **"Record"** last. In Select mode: the count, Cancel, the cards, then **"Delete"** last. The primary and Delete being last means a **four-finger tap near the bottom of the screen** reaches them in one gesture, however long the list.

**The cards in Select mode.**

- Label: the card's spoken label as built (`ProjectCard.spokenName`, `TakeCardWords.spokenLabel`, `SplitSessionCopy.accessibilityLabel`), and the new one for the unfinished card (7.1).
- Traits: button, plus **selected** when checked ("Take 4, ..., selected, button").
- Hint: "Adds it to the selection." or "Removes it from the selection."
- The circle is hidden (the card carries its state); "More, <name>" is not in the tree.

**Moments.**

1. **Select**: label "Select", hint "Choose projects to delete." or "Choose takes to delete." After the tap, focus moves to the count ("Tap to select"), the new thing on the page; the next swipe reads Cancel, then the first card.
2. **A pick**: VoiceOver reads the card's new state and then hears the count ("2 selected"; "None selected" when the last one comes off). The count sits far above the card, so it is announced, not left to be found. The announcement must not be cut by the trait change; check on the XR.
3. **Delete**: "Delete, 2 selected, button", hint "Asks before deleting."; with nothing picked "Delete, dimmed".
4. **The dialog**: the system's; on iOS 26 and later the escape gesture closes the popover.
5. **After deleting**: the announcement ("2 projects deleted."), then focus on "Select"; on the first card when one card is left (Select is gone); on the empty state's title when nothing is left.
6. **Cancel**: label "Cancel", hint "Nothing is deleted."; focus returns to "Select".
7. **The escape gesture** (two-finger scrub) in Select mode means Cancel (`accessibilityAction(.escape)`); at rest on Takes it stays the system's Back.
8. Listen and Script in the mode: "Listen, dimmed", "Script, dimmed".
9. **The first launch**: "Projects" (heading), "My First Video, 30 sec to read aloud, button", "More, My First Video", then "New script" last. Nothing is announced about the sample: it is simply the first card.
10. **The empty Projects page**: "No projects yet" (heading), "Tap New script to write or paste what you want to say.", then "New script" last; the message names the button VoiceOver reaches next.

**Voice Control.** Every control's name is its visible word ("Tap Select", "Tap Cancel", "Tap Delete", "Tap New script", "Tap Record"; WCAG 2.5.3), and cards are picked by their names ("Tap Take 4"). The circles need no names.

---

## 9. Dynamic Type to AX5

| Zone | Up to xxxLarge | Accessibility sizes (AX1 to AX5) |
|---|---|---|
| Select row at rest | "Select" alone, trailing | The same, one line; the row grows with the word |
| Select row in the mode | Count left, Cancel right, one line | **One line while both fit; otherwise two lines: Cancel on the first, at the trailing edge where Select was, the count on the second, at the leading edge, wrapping.** Choose by fit (`ViewThatFits`, horizontal first), not by size class: spec.md measures "12 selected" and Cancel on one line at the cap (349 of 374), "Tap to select" and Cancel not (374, no room). Cancel never moves away from where the finger tapped Select. **The row's text stops growing at accessibility3** (spec.md: the count 36, the button 33) and the button shows the Large Content Viewer: the row pins over the list, like a bar, and every point it grows is a point of list lost. 36 on a 15 pt style is 240%, past the 200% WCAG 1.4.4 asks |
| Pinned row | Grows with its lines; opaque black; no hairline of its own (the bar keeps its line, Gilfoyle's call) | The same (75 tall at the cap, or its two-line height) |
| Floating primary | Floats, content width | **Docks full width at the bottom, the list ending above it** (today's Takes dock). At AX5 "+ New script" with its icon is about 350 of 374 pt wide anyway, so a floating pill would cover whole lines of a card. spec.md draws the same. Both primaries dock the same way, now that they share one size |
| Delete dock | Full width, 44 | Full width, uncapped: 88 tall at AX5, the dock 142 (spec.md) |
| Cards | The circle in More's slot, centred on the card | The circle top right, top aligned with the title, where More sits at AX sizes (as built); it scales with the text (spec.md: 22 to 30) |
| Unfinished card | Keep and Delete hidden in the mode | The same; the card loses its two stacked full-width buttons, so it is far shorter than at rest |
| Takes header line | Unchanged; scrolls away | Unchanged |
| Bar | The system's | The system's, as built |
| Dialog | The system's | The system's; on iOS 18 the action sheet scrolls at AX5 |

---

## 10. Targets, contrast and motion

**Targets.** A card is the target (80 pt or taller, 374 wide on the XR); the circle is not a second target. Select and Cancel are plain text, 44 tall to the touch and never under 44 wide (the touch area padded past the word, drawing nothing). Delete is 44 tall and full width. Both pills are 52 tall. Listen stays 44 while disabled. Nothing new is closer than 8 pt to another target, except the pinned row's button and the bar's Script, which are stacked 44 apart at the same edge (section 0.2).

**Pairs** (text needs 4.5, glyphs and edges 3; computed, see the top):

| Pair | Ratio | Where |
|---|---|---|
| `accent` on black | 11.33 | Select and Cancel, plain text, at rest and pinned (the pinned row is opaque black) |
| `camText2` on black | 12.68 | "Tap to select" and "2 selected"; the empty Projects message |
| `camText2` ring on `camBg` / on a pressed card (#2E2E2E) | 11.17 / 9.07 | The empty circle |
| `accent` disc on `camBg` | 9.39 | The checked circle's edge |
| `accentInk` on `accent` | 8.54 | The checked circle's check; the pills' words |
| `accent` outline on `camBg` / on black | 9.39 / 11.33 | The selected card's outline, inside and outside |
| `rec` on black | 5.63 | Delete's words, trash and outline |
| `rec` at 70% on black | 3.15, **fails 4.5** | Delete while pressed (transient, as built; section 0) |
| `rec` at 45% on black | 1.86 | Delete disabled: inactive, exempt; VoiceOver says "dimmed" |
| `accent` at 45% on black | 2.84 | A disabled saffron control, if any: exempt |
| `accent` pill edge on `camBg` / on black | 9.39 / 11.33 | The floating pill over a card or a gap |
| `accent` on a pale picture (a white wall) | 1.85 | Only if the pill ever lay over a thumbnail; at the default size it does not (pictures end at x 92), and at AX sizes it docks. spec.md's shadow covers the rest |

**Motion.** Entering the mode: "..." cross-fades into the circle (0.16 s, `EditButtonStyle.pressDuration`), the pill fades out, the Delete dock rises from the bottom; leaving reverses it. A pick fills the circle with no bounce. Deleting uses the list's own removal. **Reduce Motion**: fades only, and cards leave without sliding. No haptics (the lists have none today).

---

## 11. Notes for the build

1. **One write, all or nothing.** A store call per page (`ScriptStore.delete(_ scripts: [Script])`, and one for takes and Split takes together) deletes every row and commits once, then releases the files, as `delete(_ script:)` does for one. A failed commit deletes nothing (the alert); a file left after a commit is the orphan sweep's.
2. **The picks are ids** (`Script.id`, `Take.id`, `SplitSession.id`) in the page's state, cleared on Cancel, after Delete, and when the page goes; ids no longer on the page drop out of the count.
3. **In the mode a card is one `Button` that toggles**; `CardMoreMenu` leaves the tree, so neither a tap nor VoiceOver can reach More.
4. **Attach the summed confirmation to the Delete button**, so the iOS 26 and later popover points at it. "Couldn't delete" needs its own node: SwiftUI runs one alert per node, and the pages already carry "Couldn't save".
5. **The Select row as the cards' section header** in the plain `List` pins under the bar by default; it needs an opaque black background so cards never show through its words.
6. **The words are a package rule** with tests for every row of 7.2 (and for one card, which returns today's dialog).
7. **Tests worth writing**: the package rules; one UI flow per page (Select, pick, Delete, confirm, the cards gone, the mode ended), the Takes one with the Split take card; a device check for the screenshots.
8. The Storage screen (STO-1, slice 12) says "Select several and delete": it should reuse this pattern as it is (the row, the circles, the dock, the summed dialog), so the app has one way to delete several things.
9. **The sample on the first launch** (3.0): `ScriptStore.createSample()` already writes it (`isSample: true`); what is new is calling it once, before Projects first shows, guarded by a flag that is set only after the write works (and set without a write when the store already holds a script, for an update). `ProjectListView`'s `trySample()`, `isMakingSample` and the empty state's dock go. A package rule decides "make the sample now?" from the flag and the script count, so it is tested without a store.
10. **The Select row from two cards**: the row's presence is a rule on the card count (two or more), in the package, so both pages and the Storage screen later share it.

---

## 12. Where I differ from spec.md

Read three times: the drawing scripts mid-round, `spec.md` once written, and `spec.md` again after the ui-designer revised it for the founder (16:00); also Gilfoyle's `cto-review.md`, written before the founder's revision. The founder's four changes are in both files: plain saffron Select and Cancel, the count in `camText2`, both pills 52 tall with one type style, the sample made at the first launch with 09a redrawn and 09a-alt removed. Earlier, spec.md took this file's words and the unfinished card's spinner, and I took its accessibility3 cap on the row's text and its 88 pt Delete at AX5. What is left:

| Topic | spec.md | ux.md | Who decides |
|---|---|---|---|
| The Select row with one card | Shows with one card or more (its section 7, "Empty pages") | **Shows from two cards up** (section 2): the first screen now holds one card, the sample, and a "Select" there has nothing to choose between | Gilfoyle (question 3); the ui-designer's drawings are unaffected (01 and 05 have more than one card) except the "only a Split take" state, which is not drawn |
| The empty Projects message | Its proposal: "Tap New script to write what you want to say. Then record yourself saying it." | **"Tap New script to write or paste what you want to say."** (7.1), which keeps its echo of the tagline in one sentence | Words are this file's; 09a takes them |
| The first launch (spec.md's question 3: open the sample's Takes page straight away, or Projects?) | Asks | **Projects, with the sample as its one card** (3.0, 4.8b). Before onboarding exists, landing a new user inside a project they never chose reads as "where am I?", and Back would show Projects anyway; on Projects the sample and "+ New script" sit side by side as the two ways in, one tap from the sample's Record either way. Once ONB-1 exists, its last button opens the sample's Takes page (7.5), because there the user has just chosen to start | This file's (behaviour) |
| The single project dialog's quotes | The board shows typographic quotes (“My First Video”) | The built string has straight quotes (`ProjectListView`); keep it as built | Trivial |
| Motion timings | The pill fades and moves 8 down in 0.2 s, the dock rises in 0.25 s | spec.md's numbers win | Aligned |
| Settled by Gilfoyle (`cto-review.md`) | The bar keeps its own line when the row pins, none under the row; the ring and the check together; "Delete 3 items?"; "their scripts" first; the favourites sentence; one write with "Couldn't delete", for single deletes too | Taken into this file (4.2, 7.1, 7.3, 9) | Settled |
| Everything else (the pill hidden in Select mode, the Delete dock and its disabled state, the AX dock, the circle in More's slot, the unfinished card shrinking to 80, Listen and Script at 45% with Back working, VoiceOver order with the primary and Delete last, no haptics) | | | Aligned |

spec.md lists as not drawn: "Couldn't delete", the iOS 26 popover, a Takes page with only a Split take in progress, the floats docked at rest at AX sizes, and the first launch (4.8b here). Their behaviour is in sections 3.0, 4.8, 5.3 and 9 here; none needs a drawing before the build.

---

## 13. Open questions for Gilfoyle

1. **The sample made once** (for the founder): is it right that a deleted "My First Video" never comes back? My flows assume yes (3.0, edge cases 13 and 15). If he wants it back, the place is Settings in slice 12, not the empty Projects page.
2. **ONB-1's last button** (slice 12): it opens the sample's Takes page (7.5). Label "Make my first video" (my proposal) or the neutral "Get started"?
3. **The Select row from two cards** (mine) or from one (spec.md)? Mine keeps the first screen to one card and one saffron action.

**Settled by Gilfoyle in `cto-review.md`** (before the founder's revision, still standing): Record floats (judged on the walk after the build); "their scripts" first in the Projects message; "Delete 3 items?" for a mixed pick; the favourites sentence is in; one all-or-nothing write, with "Couldn't delete" / "Nothing was deleted. Try again." for the single deletes too; the bar keeps its own line when the row pins. **Overtaken by the founder's revision:** Select on a grey face (now plain text), Record larger than New script (now one size), and 09a-alt (the sample button is gone).
