UX plan for theme round 4 (Projects, New script, the Script page and the camera primer on black and saffron): the flows, wireframes, every element's token and text style, the measured contrast pairs, the states, the AX5 layouts, the long-script analysis with a recommended variant D, what the root turning dark does to Listen and Settings, risks, three proposed changes and answers to the brief's five questions.

# Projects and Script, dark - UX

Written by the ux-designer on 2026-10-17 from [[brief]] (`design/projects-dark/brief.md`). The founder's decisions in the brief are taken as given (`eng/decisions.md`, "2026-10-16: Black and saffron, the whole app"). Related: [[spec]] and [[ux]] in `design/edit-page/` (tokens, the component scale, radii, the dark sheets), [[spec]], [[ux]] and [[cto-review]] in `design/takes-dark/` (the dark list page this round copies), [[spec]] and [[ux]] in `design/theme/` (the paper drawings this round replaces), [[context]], [[product]], [[brand]]. The ui-designer's `projects-dark.pen`, `spec.md` and `exports/` turn this into screens; **`spec.md` owns geometry**, this file owns behaviour, states and words. The numbers here show the rules.

Read for this plan, nothing changed in `repo/`: in `sayfie-app` (main, after PR #70) `Features/Projects/` (`ProjectListView`, `NewScriptView`, `ScriptView`, `ScriptForm`), `Features/Recording/PermissionPrimerView.swift`, `Features/Review/PhotosPrimerView.swift`, `Features/Takes/` (`TakesView`, `RecordChoiceSheet`, `TakeMoreMenu`, `TakeThumbnail`), `Components/` (all twelve), `App/Theme.swift`, `Theme+Type.swift`, `RootView.swift`, `SayfieApp.swift`, `Listen/` (`ListenView`, `VoiceGuideSheet`, `VoicePickerSheet`), `Features/Settings/SettingsView.swift`, `Persistence/ScriptStore.swift` and the schema's delete rules, the colour sets in the asset catalog; in `SayfieCore` `PermissionCopy`, `PrivacyPromise`, `ScriptLength`, `ScriptTitle`, `SampleScript`, `SplitSessionCopy`, `TakeLabel`, `ReadTime`; records 0058 and 0061; the paper screenshots in `design/theme/verify/` and the built dark Takes page in `design/takes-dark/verify/`.

**How I measured.** Contrast ratios are WCAG 2.x, computed from the asset catalog's values (not copied from the spec tables), every white alpha composited on the surface named. Type metrics and line lengths were measured with CoreText on the bundled `PlusJakartaSans.ttf` (weight axis 400) with a 662-word, 13-paragraph script in a non-native speaker's voice. Scripts in my scratchpad, not in the repo.

---

## 0. Where I disagree with the brief (read first)

1. **Pure white paragraphs (variant A) should not be the default.** The evidence below points to softer text for paragraphs on black, and the one softer token that passes is `camText2`. I recommend a **variant D: `camText2` at 17 on a 27.4 pt line**, and ask that it be drawn beside A, B and C (section 2). Confidence medium; the founder's walk on the XR decides.
2. **The title field is not Bricolage.** `fieldTitle` is in the `.ui` family in `Theme+Type.swift`: Plus Jakarta Sans SemiBold 22 (the theme spec says so too). It stays that way (question 3).
3. **"17 on 26" is today's editor, not a change.** Jakarta's natural line at 17 is 21.4 pt (ascender 17.6 + descender 3.8, no line gap) and `ScriptForm` adds `.lineSpacing(4)`, so the editor already runs at 25.4 pt (1.49 x the size). A D that means something is 27.4 (section 2).
4. **The XR's LCD barely moves the contrast numbers.** At Apple's 1400 : 1 typical panel contrast, white on black goes from 21.00 to 20.70 in WCAG's formula (which already assumes 5% ambient flare); `camText2` from 12.68 to 12.51. What the XR really changes is elsewhere: in a dark room its black glows a little (less halation than a true-black OLED, not more), and it **cannot show OLED black smear** when white text scrolls over switched-off pixels. Most iPhones that run iOS 18 are OLED. So the XR walk is a slightly optimistic test; the PNGs should also be walked on the iPhone 13 (OLED), and the smear needs the build.
5. **"Listen and Settings show the system's dark rendering" is not safe as it stands.** Four things break, not just look plain, the moment the root turns dark: the global bar appearance is paper, the tint is brown, three buttons go white on saffron, and Listen's spoken-word highlight nearly vanishes. Each is a one-line patch in round 4 (section 12). Also the generated launch screen will flash white on a phone set to Light.
6. **The paper components list is incomplete.** `SpeedControl` (paper tokens, used only by the debug components board) and `CardChevron` retire too, and the built `TakesView` still takes `CardButtonStyle.spacing`, `.gutter` and `cardRow()` from the paper file, so those helpers must move to the dark card file rather than be deleted. An engineering note for Gilfoyle.
7. **The primers' headline differs between the Edit spec and the code.** The Edit spec draws the speech primer's headline in Bricolage Bold 18, which is not a style in `Theme+Type.swift`; the built `PhotosPrimerView` uses `headline` (Bricolage SemiBold 20). The camera primer must match the Photos primer in code, so I use `headline` and flag it (section 16).

Everything else in the brief I agree with.

---

## 1. The user goal

Dimas (24, Jakarta) opens Sayfie on a weekday evening. They have five scripts. They want, at a glance:

1. **Which script they were working on**, and whether something waits in it: a Split take they stopped halfway, a take the app rescued after a crash, a script edit they never saved.
2. **To get back into one** (one tap to its Takes page), or **start a new one**.
3. On the Script page, to **paste or type 500 to 1,500 words and read them back** comfortably for minutes, with the keyboard up most of the time, and to know their words are safe (autosaved) without thinking about it.
4. Before their first recording, to understand in one look **why Sayfie needs the camera and microphone**, that nothing leaves their phone, and to get to the camera in one tap. If they once said no, how to fix it, and what still works meanwhile.

What the pages must not do: blind them with bright paragraphs at night, hide that a project has unfinished work, make deleting a project a hidden trick or delete recorded sentences without saying so, leave them with no way to put the keyboard away and read, or flash a bright surface between black pages.

---

## 2. The long-script test: analysis and recommendation

This is the reason the round goes to the XR first. The decision log names it as the weakest assumption: an editor that reads well for a minute may not read well for ten.

### 2.1 What I measured

| Measure | Today (paper) | A | B | C | **D (proposed)** |
|---|---|---|---|---|---|
| Body text | Jakarta Regular 17, `text` on `bg` | `camText` on black | `camText2` on black | `camText` on a `camBg` panel, page black | **`camText2` on black** |
| Contrast | 11.97 (`text` on `bg`) | 21.00 | 12.68 | 17.40 | **12.68** |
| Text luminance (relative) | | 1.000 | 0.584 | 1.000 | **0.584** |
| Surround luminance | | 0 | 0 | 0.010 | 0 |
| Line pitch | 25.4 (lineSpacing 4) | 25.4 | 25.4 | 25.4 | **27.4 (lineSpacing 6)** |
| Measure (text width on the XR) | 372 | 372 | 372 | about 350 (panel inset) | 372 |
| Characters per full line (mean, range) | 45 (31 to 52) | 45 | 45 | 43 (36 to 50) | 45 |
| Lines visible, keyboard down | 24 | 24 | 24 | 23 | 22 to 23 |
| Lines visible, keyboard up | 12 (today's 77 pt footer above the keyboard) | 12 | 12 | 11 to 12 | **12 to 13** (with the 45 pt compact footer of section 14.1) |

Geometry behind the line counts, on the XR (414 x 896): status bar and inline bar 88; title field 58 (from the theme round's XR screenshot); hairline; the editor's 8 pt insets; the footer 77 pt (hairline, 16, the 44 pt Share row, 16); the dark keyboard about 346 pt with the QuickType bar (301 pt without it, measured from `design/theme/verify/first-run-xr-new-script.png`). For comparison, 18 pt on 372 gives 43 characters a line, 19 pt gives 40, 16 pt gives 48.

### 2.2 The reasoning

**Halation.** Bright strokes on a dark field spread: light scatters inside the eye, so white letters look thicker and softer than they are, the counters of e, a and o fill in, and a paragraph starts to shimmer after a minute or two. It is worse for people with astigmatism (common: estimates are around a third of adults) and in dim rooms, where the pupil opens wide over a mostly black screen. The effect follows the **luminance of the text against its surround**, so the lever that works is the text, not the background. (Fact for the optics; the proportion of astigmatism is an approximate figure from the literature, not a Sayfie measurement.)

**Polarity.** Reading and proofreading studies find dark text on a light ground beats light on dark, and the gap grows as characters get smaller (Buchner and Baumgartner, Ergonomics 2007; Piepenbrock, Mayr, Mund and Buchner, Ergonomics 2013; Piepenbrock, Mayr and Buchner, Human Factors 2014, which explains it by pupil size). The founder has fixed polarity for the whole app, so the question is only how to make light-on-dark as kind as it can be: **lower the text's luminance, do not shrink the type, give the lines more air, keep the weight light.**

**What each variant does about it.**

- **A** is the most halation we can produce: full white on full black, 21 : 1. It is crisp at a glance, which is why it will look best in a quick comparison, and it is what Apple's Notes does in dark mode (Apple's dark `label` is white on black). Notes is mostly short notes; the Script page is ten minutes of paragraphs.
- **B and D** cut the light in every glyph by 42% (relative luminance 0.584) and still sit at 12.68 : 1, far above AAA's 7. Material Design's dark theme guidance makes the same move for body text (87% white for high emphasis); our tokens offer 100% or 79%, and 79% is the one on that side. (Fact for Material's guidance; that the 79% step is not too far is my judgement, which the walk tests.)
- **C** leaves the glyphs full white and raises the surround from 0 to 1% luminance. That barely touches halation, costs 22 pt of measure, adds a panel edge at 1.21 : 1 that nearly vanishes in a lit room, and puts a scrolling field inside a page that reads like a form. Its one real benefit is on OLED phones: text never scrolls over switched-off pixels, so no black smear. That benefit is invisible on the XR and does not outweigh the rest for paragraphs; I keep C as the fallback if the iPhone 13 shows smear (risk R9).

**Line length.** 45 characters a line at 17 on 372 pt is at the comfortable lower end of the 45 to 75 usually given for continuous reading, and normal for a phone. Nothing argues for narrowing it (C) or for a larger base size, which would drop it to 40.

**Size.** 17 is iOS's body size and Dynamic Type's default; anyone who wants larger sets it once for every app. Moving the base to 18 (+6%) would take the editor off the app's type scale for a gain the user already controls. Keep 17.

**Line spacing.** 25.4 (1.49) is already generous on paper. On black, halation fattens strokes and lines visually close up, and a non-native reader going word by word needs to land on the next line reliably. **+2 pt (27.4, 1.61)** helps that; with the compact footer (section 14.1) it costs no line with the keyboard up. In code: `.lineSpacing(6)`, through `@ScaledMetric(relativeTo: .body)` so the air grows with the text size.

**Weight.** Keep Regular. Medium would add stroke and halation. Bold Text users already get SemiBold (`Theme.weight(_:under:)`), and for them the softer colour matters most.

**Increase Contrast.** When the user turns it on (`colorSchemeContrast == .increased`), the body switches to `camText`. A rule in the view, not a new colour.

### 2.3 Recommendation: D

**The script body in `camText2`, Jakarta Regular 17, line pitch 27.4 (`lineSpacing` 6, scaled), measure 372 unchanged, on the black page; the title field in `camText`; Increase Contrast turns the body white.** Please have the ui-designer draw it as **03b-D and 03c-D** beside the three the brief asked for.

The honest costs of D:

- `camText2` is the scale's "details" tone, so the user's own words share a tone with the word count under them. Size (17 against 13) keeps them apart, but it is a departure from the Edit page, where content is white.
- The body's placeholder must also be `camText2`: `camText3` would be the natural lighter step but measures 4.43 : 1 and fails as text. So in an empty script the hint and typed text share one colour. The hint reads as an instruction ("Paste your script here, or type it.") and disappears on the first keystroke or paste, so I accept it.

**What would prove me wrong:** the founder reads 03b-A and 03b-D for two or three minutes each in a dim room and either sees no difference (then A with the 27.4 line wins, because D's costs are not free) or finds D dull or "switched off". Runner-up: **A with D's spacing**. Not recommended: B as drawn (same colour as D without the air) and C.

### 2.4 How to walk the PNGs (so the test means something)

1. On the XR, open each PNG in Photos and tap once so it fills the screen (828 x 1792 is the XR's own pixel grid, so it is pixel for pixel).
2. Use the brightness you actually use in the evening; leave True Tone and Night Shift as you normally have them (they shift all variants alike).
3. Read the whole visible text of 03b-A, then 03b-D, then C and B, **two to three minutes each**, once in a dim room and once in a lit one; next time swap the order.
4. Do the same with 03c (keyboard up), which is the working state.
5. Repeat A and D on the **iPhone 13**: OLED blacks are deeper and halation is a little stronger there. Scrolling smear cannot be judged from a still; it is a build check (R9).

---

## 3. The flows, step by step

### F1. First launch

| # | Where | What Dimas does | What they see |
|---|---|---|---|
| 0 | App opens | | Black from the first frame (no white launch flash, section 12). **Projects**, large title, `+` and the gear in saffron; the empty state centred: a 44 pt tile with the document glyph, "No projects yet", the message, **Try the sample script** (saffron, full width) and **New script** (grey face, full width) |
| 1a | Empty state | Taps **Try the sample script** | The sample "My First Video" is created and its **Takes page** pushes (black to black, no flash): "No takes yet", "Tap Record to make your first take.", Record |
| 1b | Empty state | Taps **New script** (or `+`) | **New script** pushes: the title field focused, the dark keyboard up, "Give it a name" and the body's hint visible |
| 2 | New script | Types a name, Return ("next"), pastes or types the script | The title capitalises as they type (`ScriptTitle.cased`); the body autosaves one second after they stop; once there are words, the compact footer sits above the keyboard: "142 words · 1 min 5 sec to read aloud" and the Hide keyboard button |
| 3 | New script | Taps **Save** | The keyboard goes down, New script is replaced by the new script's **Takes page** (Back goes to Projects). With no name typed, the title is derived from the first words |
| 4 | Takes | Taps **Record**, then **Full take** or **Split take** | The Record choice sheet (built), then on a first recording **the camera primer** (F5), then the chosen camera |
| 5 | Takes | Taps Back | Projects with one card |

Leaving New script without Save keeps the script anyway (the autosave created it); it appears in Projects, as "Untitled" if they typed no name. That is today's rule and stays (nothing typed is ever lost).

### F2. Projects to a script's Takes and back

| # | Where | What happens |
|---|---|---|
| 1 | Projects | The cards are ordered by last activity (`ScriptOrder.activity`). A card with something waiting shows its marks line with the saffron dot (section 5.2) |
| 2 | Projects | A tap anywhere on a card except More pushes its **Takes page** |
| 3 | Takes | Whatever they do there (record, keep, delete, open Script) |
| 4 | Takes | Back: Projects, the card possibly moved to the top (a new take updates its activity). VoiceOver focus returns to that card wherever it now sits |

### F3. The Script page

Reached from the Takes page's **Script** bar button. Back returns to the Takes page.

| # | Situation | What they see and do |
|---|---|---|
| 1 | Arrives | Keyboard down, the title field, the hairline, the script body (variant D), the full footer: "142 words · 1 min 5 sec to read aloud" and Share. Save is greyed (nothing changed) |
| 2 | Taps into the text | The keyboard rises; the caret lands where they tapped; the footer compacts to one 44 pt row above the keyboard (count, Hide keyboard). Share waits until the keyboard is down |
| 3 | Edits | Save turns saffron. A draft is written a second after they stop typing, when they leave, and when the app goes to the background. Nothing on screen says "saved" for a draft: the draft is invisible safety |
| 4 | Taps **Hide keyboard** (new) | The keyboard goes, the full footer returns, they read back. The edit stays unsaved (Save still saffron) and the draft still protects it |
| 5 | Taps **Save** | Keyboard down, Save greyed, the restored notes (if any) go. VoiceOver hears "Saved." (new) |
| 6 | Leaves with unsaved edits, comes back later | The notes at the top: "Restored your unsaved changes." and, when the script was saved after the draft (from the Split take camera's pencil, record 0056), "The script changed since this draft." Under them, **Discard changes** (new, section 14.2) |
| 7 | Discards | Alert "Discard your changes?" / "The script goes back to the last saved version." / **Discard changes** (destructive) / **Keep editing**. Confirmed: the saved script shows, the notes go, the draft is cleared |
| 8 | A draft write fails (disk full) | "Draft not saved" with a triangle in `rec` in the footer (compact or full), and VoiceOver hears it once (new). It clears at the next successful write. Save still works |
| 9 | The script passes 4,000 words | "Long script. A take is at most 30 minutes; split it into a few scripts." with a triangle, under the count; with the keyboard up it sits on its own line above the compact row |
| 10 | Taps **Share** | The system share sheet (dark) with the title, a blank line and the body (`SharedScript`) |
| 11 | The script was deleted while the page was open | "This script was deleted" (the dark empty state with the trash tile); **Save is hidden** (today it can stay enabled and do nothing, section 9); Back is the way out |

New script follows the same rules from step 2 on, without the notes, Share or the deleted state.

### F4. Deleting a project

| # | Where | What happens |
|---|---|---|
| 1 | Projects | Taps **More** (the ellipsis at the card's right end) |
| 2 | Menu | The system menu (dark) with **Delete project** (red, trash) |
| 2b | Projects | Or swipes the card left: the system's red **Delete** (tinted red explicitly, as the Takes walk found the saffron tint otherwise takes over) |
| 3 | Dialog | 'Delete "Our Coffee Story"?' / the message naming what goes (section 11: changed when a Split take in progress exists) / **Delete project** (destructive) / Cancel |
| 4 | Projects | Confirmed: the card goes; if it was the last one, the empty state appears and VoiceOver focus moves to "No projects yet". Failure: the alert "Couldn't save" with the error's message; the card stays |

### F5. The camera primer, and how it hands back to the camera

Presented by the Takes page after a choice in the Record choice sheet (or a tap on a Split take in progress card) when the camera or microphone is not allowed; the chosen camera's route is kept (`cameraAfterPermission`).

| # | State | What happens |
|---|---|---|
| P1 | Not asked yet | **The fitted dark sheet rises** over the Takes page (question 4): the video tile, "See yourself, hear yourself", the body, the privacy promise, **Allow camera and microphone**, **Not yet** |
| P2 | Taps Allow | The system's two dialogs (dark) appear over the sheet, camera then microphone |
| P3 | Both allowed | The sheet closes and **the chosen camera pushes** (`onChange(of: canRecord)`, as built) |
| P4 | Says no to either in the system dialog | The sheet changes in place to the switched-off state for what was refused (P6). Nothing else happens |
| P5 | Taps Not yet, swipes down, or taps the dim | Back on the Takes page; nothing remembered; the next Record asks again |
| P6 | Switched off (denied before) | The video tile, the title for what is off ("The camera and microphone are switched off for Sayfie"), the corrected body, "Still works:" with two checks, **Open Settings**, **Not now** |
| P7 | Open Settings | iOS Settings opens on Sayfie's page. **If Sayfie survives the switch**, coming back runs `permissions.refresh()`, and when both are allowed the sheet closes and the chosen camera pushes. **If iOS ends the app on the permission change** (it does when a privacy permission is switched off; I am not sure it does when one is switched on), they come back to a cold launch on Projects. Check on the XR before the copy promises "you land right back here" (section 9, risk R4) |

### Flow diagram

```mermaid
flowchart TD
    L[Launch] --> P{Any projects?}
    P -->|no| E[Projects: empty state]
    P -->|yes| PR[Projects: cards]
    E -->|Try the sample script| TK[Takes page]
    E -->|New script or +| NS[New script]
    PR -->|+| NS
    NS -->|Save| TK
    NS -->|Back, autosaved| PR
    PR -->|card| TK
    PR -->|More or swipe: Delete project| DD[Delete dialog] -->|Delete project| PR
    TK -->|Back| PR
    TK -->|Script| SC[Script page]
    SC -->|Back| TK
    TK -->|Record, a choice| G{Camera and mic allowed?}
    G -->|yes| CAM[Chosen camera]
    G -->|no| PM[Camera primer]
    PM -->|Allow, both granted| CAM
    PM -->|Not yet| TK
    PM -->|Open Settings| ST[iOS Settings] -->|back, granted| CAM
```

---

## 4. Wireframes

Token placement and order, not exact geometry (the spec owns it). XR, default text size, D for the body.

### 4.1 Projects with five scripts (01)

```
+--------------------------------------------+  black
| 9:41                                  [##] |
|                               (+)   (gear) |  bar items accent; system 44 targets
| Projects                                   |  largeTitle Bricolage Bold 34 camText
|                                            |
| +----------------------------------------+ |  card camBg, radius 4, x 20, 374 wide
| | +------+ Our Coffee Story          ... | |  subheadline Jakarta SemiBold 15 camText
| | | pic  | 1 min 5 sec to read aloud     | |  captionMedium 12 camText2
| | |  64  | * Split take in progress      | |  * accent dot 6; captionStrong 12 camText
| | +------+                               | |  More: ellipsis 20 camText2, 44 target
| +----------------------------------------+ |  10 apart
| +----------------------------------------+ |
| | +------+ Job Interview Intro       ... | |
| | | pic  | 45 sec to read aloud          | |
| | |      | * 1 unfinished take           | |
| | +------+                               | |
| +----------------------------------------+ |
| +----------------------------------------+ |
| | +------+ Why I Moved to Melbourne  ... | |  no finished take yet:
| | | [==] | 2 min 10 sec to read aloud    | |  [==] tile camControl (#434343),
| | |      | * Draft                       | |  text.document 24 camText2
| | +------+                               | |
| +----------------------------------------+ |
| +----------------------------------------+ |
| | +------+ Product Demo for Work     ... | |  no marks: two lines, centred
| | | pic  | 3 min 5 sec to read aloud     | |  on the picture
| | +------+                               | |
| +----------------------------------------+ |
| +----------------------------------------+ |
| | +------+ My First Video            ... | |
| | | pic  | 30 sec to read aloud          | |
| | +------+                               | |
| +----------------------------------------+ |
+--------------------------------------------+
```

A card with two or three marks wraps the marks line ("* Split take in progress · 1 unfinished take · Draft") and grows taller; nothing truncates.

### 4.2 Projects, empty, the first launch (01b)

```
+--------------------------------------------+  black
| 9:41                                  [##] |
|                               (+)   (gear) |
| Projects                                   |
|                                            |
|                                            |
|                  +----+                    |  tile 44, radius 4, camControl over
|                  | [] |                    |  black (#2E2E2E), text.document 22 accent
|                  +----+                    |
|              No projects yet               |  headline Bricolage SemiBold 20 camText
|                                            |
|   Bring your own words, or try the sample  |  subheadlineMedium 15 camText2, centred
|   script and record your first video in a  |
|                  minute.                   |
|                                            |
| [########  Try the sample script  ########] |  EditButtonStyle.primary, 374 x 44
| [            New script                  ] |  EditButtonStyle.secondary, 374 x 44
|                                            |  8 apart
|                                            |
+--------------------------------------------+
```

### 4.3 New script, empty, keyboard up (02)

```
+--------------------------------------------+
| < Projects        New script         Save  |  Back accent; bar 18 camText; Save greyed
| Give it a name|                            |  fieldTitle Jakarta SemiBold 22; prompt
|                                            |  camText2; caret accent
|--------------------------------------------|  camLine 1 pt
| Paste your script here, or type it. Short  |  body 17 camText2 (the hint), 27.4 line
| sentences are easier to say on camera.     |
|                                            |
|                                            |
|############################################|
|##  dark keyboard, "next" on the return  ###|  system, about 301 pt (no QuickType
|############################################|  bar on the title field)
+--------------------------------------------+
```

No footer yet: it appears with the first word.

### 4.4 Script, short, keyboard down (03a)

```
+--------------------------------------------+
| < Our Coffee Story    Script         Save  |  Save greyed until something changes
| Our Coffee Story                           |  fieldTitle 22 camText
|--------------------------------------------|  camLine
| Hi everyone, welcome back to my channel.   |  body 17 camText2, line 27.4
| Today I want to tell you a story that is   |
| very close to my heart.                    |
|                                            |
| ... (the rest of 142 words)                |
|                                            |
|--------------------------------------------|  camLine
| 142 words · 1 min 5 sec to read aloud  [^] |  footnote 13 camText2; Share
|                                            |  square.and.arrow.up 20 accent, 44 x 44
+--------------------------------------------+
```

### 4.5 Script, long, keyboard down (03b) and keyboard up (03c)

03b is 03a with about 700 words scrolled to the same paragraph in every variant (the brief). 03c, the working state:

```
+--------------------------------------------+
| < Our Coffee Story    Script         Save  |  Save saffron (an edit is in progress)
| Our Coffee Story                           |
|--------------------------------------------|
| So I started to practise. On weekends I    |  body 17 camText2, line 27.4
| bought green beans from farmers near her   |
| village. I roasted them in her pan on a    |
| small gas stove in my apart|ment. The      |  caret accent, mid-paragraph
| first batches were terrible.               |
| ... (12 to 13 lines in all)                |
|--------------------------------------------|  camLine
| 662 words · 5 min 5 sec to read aloud  [v] |  compact footer, 44: footnote 13
|############################################|  camText2; Hide keyboard
|##  dark keyboard with the QuickType bar  ##|  (keyboard.chevron.compact.down 20
|############################################|  accent, 44 x 44)
+--------------------------------------------+
```

The variants differ only in the body: A `camText` at 25.4; B `camText2` at 25.4; C `camText` at 25.4 inside a `camBg` panel (radius 4, inset from the sides, the hairline replaced by the panel's top edge, the text inset inside it); D as drawn here.

### 4.6 Script with the notes, "Draft not saved" and the long advice (03d)

```
+--------------------------------------------+
| < Our Coffee Story    Script         Save  |
| Restored your unsaved changes.             |  footnote 13 camText2
| The script changed since this draft.       |  footnote 13 camText (it has a consequence)
| Discard changes                            |  footnoteStrong 13 accent, 44 tall (new)
| Our Coffee Story                           |
|--------------------------------------------|
| ... body ...                               |
|--------------------------------------------|
| 4210 words · 32 min 25 sec to read     [^] |  footnote 13 camText2, wraps
| aloud                                      |
| /!\ Draft not saved                        |  rec, exclamationmark.triangle 13
| /!\ Long script. A take is at most 30      |  camText2, the triangle camText2
|     minutes; split it into a few scripts.  |
+--------------------------------------------+
```

The footer's text is a column on the left; Share stays at the top right, beside the first line. Today the count and "Draft not saved" share one `HStack` and squeeze each other into narrow wraps; one line each reads better.

### 4.7 This script was deleted (03e)

```
+--------------------------------------------+
| < Our Coffee Story    Script               |  no Save (hidden, not greyed)
|                                            |
|                                            |
|                  +----+                    |  tile 44, #2E2E2E, trash 22 camText2
|                  | [] |                    |  (a neutral glyph: nothing to press)
|                  +----+                    |
|          This script was deleted           |  headline 20 camText
|                                            |
+--------------------------------------------+
```

### 4.8 The camera primer, asking (04a)

```
|   (the Takes page under the system dim)    |
|▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒|  sheet camBg, top corners 4, no grabber,
|▒ +----+                                   ▒|  fitted to its content
|▒ | [] |                                   ▒|  tile 44, camControl over camBg (#434343),
|▒ +----+                                   ▒|  video 22 accent
|▒ See yourself, hear yourself              ▒|  headline Bricolage SemiBold 20 camText
|▒ Sayfie records you on this phone so you  ▒|  row 14 camText
|▒ can watch it back, and only when you tap ▒|
|▒ Record.                                  ▒|
|▒ Your voice, your videos and your scripts ▒|  footnote 13 camText2
|▒ stay on your phone. No account. No       ▒|
|▒ tracking.                                ▒|
|▒ [###  Allow camera and microphone  ####] ▒|  EditButtonStyle.primary, 382 x 44
|▒                Not yet                   ▒|  subheadline 15 SemiBold accent, 44 tall
+--------------------------------------------+
```

### 4.9 The camera primer, switched off (04b)

```
|▒ +----+                                   ▒|
|▒ | [] |                                   ▒|  the same tile
|▒ +----+                                   ▒|
|▒ The camera and microphone are switched   ▒|  headline 20 camText
|▒ off for Sayfie                           ▒|
|▒ Recording needs them. Two taps in        ▒|  row 14 camText (copy fixed, section 11)
|▒ Settings turn them back on, and you land ▒|
|▒ right back here.                         ▒|
|▒ Still works:                             ▒|  footnoteStrong 13 camText
|▒ v  Writing and editing your scripts      ▒|  checkmark 14 mint; row 14 camText
|▒ v  Listening to your script              ▒|
|▒ [###########  Open Settings  ##########] ▒|  EditButtonStyle.primary
|▒                Not now                   ▒|  text button accent
+--------------------------------------------+
```

The order changes against today: "Still works:" moves **above** Open Settings, so the two actions sit together at the bottom of the sheet, as in the asking state (question 4).

---

## 5. Inventory: every element, its token and its text style

Text styles are the ones in `Theme+Type.swift`; no new style and no new colour. Side margin on Projects: the system layout margin (20 on the XR), as the CTO decided for the Takes page. On the Script page: 20 for the title field and footer, the editor's text at 21 (16 plus UITextView's 5 pt line fragment padding), as today.

### 5.1 Bars (all four screens)

| Element | Token | Text style | Notes |
|---|---|---|---|
| Bar | black standard appearance, `camLine` shadow once content scrolls under; transparent at rest | | The **global** appearance becomes this one in round 4 (section 12); `DarkNavigationBar` stays where it is until the global one is proven on both systems |
| Large title "Projects" | `camText` | `largeTitle` Bricolage Bold 34 | Collapses to `bar` 18 when scrolled |
| Inline titles "New script", "Script" | `camText` | `bar` Bricolage SemiBold 18 | |
| Back ("Projects", the script's title) | `accent` | global bar item font (`bodyStrong` 17) | Saffron, as the Takes page after its walk |
| `+` (New script), gear (Settings) | `accent` | system icon buttons | On iOS 26 and 27 they share the system's glass capsule (dark); 44 targets |
| Save | `accent`; disabled: the system's disabled grey | `button` Jakarta Bold 17 (done style) | A disabled control is exempt from contrast |

### 5.2 Projects card

| Part | Token | Text style | Notes |
|---|---|---|---|
| Card | `camBg` on black, radius 4, no border | | The Takes card family (`DarkCardButtonStyle`); padding 8 top, bottom and leading, 2 trailing; 80 tall with two or three short lines; grows when the title or marks wrap |
| Pressed | face `camControl` over black (#2E2E2E) | | Every pair on it passes (section 6.3) |
| Picture | the newest finished take's thumbnail, 64 x 64, radius 0 | | `TakeThumbnail` with that take's file and trim start (the cover once Cover sets one). Hidden from VoiceOver. Loading or failed: the empty `camControl` square, as on Takes. No Split take badge here |
| No finished take yet | tile `camControl` over `camBg` (#434343), `text.document` 24 `camText2` | | Says "a script, no video yet" without words; hidden from VoiceOver (the card's words carry it) |
| Title | `camText` | `subheadline` Jakarta SemiBold 15 | Wraps, never truncates (question 1) |
| Detail | `camText2` | `captionMedium` 12 | The read time, as today ("1 min 5 sec to read aloud") |
| Marks line | dot `accent` 6 pt round; words `camText` | `captionStrong` 12 SemiBold | Only when something waits; the marks joined by " · " in today's order (Split take, unfinished, Draft); wraps (question 2) |
| More | `ellipsis` 20 semibold `camText2` | | `TakeMoreMenu`'s shape, its own 44 x 44 target beside the card's button (siblings with `.buttonStyle(.plain)`); the menu holds **Delete project** |
| Swipe | system destructive, `.tint(.red)` | system | iOS's second route, unchanged |

### 5.3 Empty state (Projects 01b, and "This script was deleted")

A dark replacement of the paper `EmptyState` (the decision: replaced, not restyled). Name for the spec: `EmptyState` rewritten dark, plus a shared **`IconTile`** (44, radius 4, `camControl` face, glyph 22), which the camera primer and the Photos primer also use.

| Element | Token | Text style | Notes |
|---|---|---|---|
| Tile | `camControl` over black (#2E2E2E); glyph `accent` (Projects) or `camText2` (deleted) | | Replaces the 72 pt `accentSoft` disc. Grows with the text to 56 at most |
| Title | `camText` | `headline` Bricolage SemiBold 20 | The same headline as the primers |
| Message (Projects only) | `camText2` | `subheadlineMedium` 15, centred, line spacing 3 | |
| Try the sample script | `EditButtonStyle.primary` (large) | `subheadlineBold` 15 | Full width, 44 |
| New script | `EditButtonStyle.secondary` (large): `camControl` over black, `camText` | `subheadlineBold` 15 | Full width, 44, 8 under the primary |
| Placement | the group centred in the space under the title; it scrolls when it does not fit (`ViewThatFits`, as today) | | |

### 5.4 Title field and editor

| Element | Token | Text style | Notes |
|---|---|---|---|
| Restored notes | `camText2`; the stale line `camText` | `footnote` 13 | Top of the page, 20 in, 12 from the bar, as today |
| Discard changes (new) | `accent` | `footnoteStrong` 13 | A text button under the notes, 44 tall to the touch |
| Title field | `camText`, caret `accent` | `fieldTitle` Jakarta SemiBold 22 | `prompt` "Give it a name" in `camText2` (`camText3` fails as text). From this round a vertical-axis field, up to three lines, so a long name wraps instead of scrolling sideways (section 8) |
| Hairline | `camLine` 1 pt | | Kept: it separates two fields that are tapped differently. In variant C the panel's edge replaces it |
| Editor | body `camText2` (D), black page, caret `accent`, selection the system's (from the tint) | `body` Jakarta Regular 17, `lineSpacing` 6 scaled | `scrollContentBackground(.hidden)`. Increase Contrast: `camText`. Accessibility label "Script" (new; today the editor has none) |
| Editor hint | `camText2` | `body` 17 | "Paste your script here, or type it. Short sentences are easier to say on camera." |

### 5.5 Footer

| Element | Token | Text style | Notes |
|---|---|---|---|
| Hairline above | `camLine` | | |
| **Full** (keyboard down) | | | 16 above and below; shown when there are words or a failed draft, as today |
| Count | `camText2` | `footnote` 13 | "142 words · 1 min 5 sec to read aloud" |
| Draft not saved | `rec`, `exclamationmark.triangle` | `footnote` 13 | Its own line under the count (5.63 on black) |
| Long script | `camText2`, triangle `camText2` | `footnote` 13 | Under the rest |
| Share | `square.and.arrow.up` 20 semibold `accent` | | 44 x 44, top right |
| **Compact** (keyboard up, new) | | | One 44 pt row right above the keyboard: the count (or, when a draft failed, the word count and "Draft not saved"), then Hide keyboard at the right. The long advice, when it applies, sits on its own line above the row. Share is not shown |
| Hide keyboard | `keyboard.chevron.compact.down` 20 `accent` | | 44 x 44; sets focus to nil |

### 5.6 The camera primer

| Element | Token | Text style | Notes |
|---|---|---|---|
| Sheet | `camBg`, `presentationCornerRadius(4)`, no grabber, the system dim, `.preferredColorScheme(.dark)` and `.tint(accent)` pinned | | One fitted detent measured from the content (the `RecordChoiceSheet` way); it scrolls when the content is taller than the screen |
| Padding | 20 at the sides, 24 at the top, 12 between parts, 16 before the primary | | The Edit spec's primer column |
| Tile | `IconTile`: `camControl` over `camBg` (#434343), `video` 22 `accent` | | 5.34 for the glyph |
| Title | `camText` | `headline` 20 | A header for VoiceOver; focus lands here |
| Body | `camText` | `row` 14 | |
| Privacy promise | `camText2` | `footnote` 13 | `PrivacyPromise.text` |
| Allow / Open Settings | `EditButtonStyle.primary` (large) | `subheadlineBold` 15 | Full width, 44 |
| Not yet / Not now | `accent`, no face | `subheadline` 15 SemiBold | Centred under the primary, 44 tall |
| "Still works:" | `camText` | `footnoteStrong` 13 | |
| Check rows | `checkmark` 14 semibold `mint`, words `camText` | `row` 14 | 8 apart; the glyph hidden from VoiceOver, as today |

---

## 6. Contrast table

Text needs 4.5 : 1 (nothing here is large text in WCAG's sense: 22 pt SemiBold is not bold, and every bold label is under 18.67); glyphs and component edges need 3.

### 6.1 Text and glyphs

| Pair | on `black` | on `camBg` | on `camControl` over black (#2E2E2E) | on `camControl` over `camBg` (#434343) | Used for |
|---|---|---|---|---|---|
| `camText` (white) | 21.00 | 17.40 | 13.58 | 9.89 | Titles, card titles, marks words, title field, primer title and body, New script's label, check rows |
| `camText2` (white 79%) | 12.68 | 11.17 | 9.07 | 6.94 | The script body (D), hints and prompts, card details, count, notes, empty message, privacy line, More glyph, document glyph, trash glyph |
| `camText3` (white 45%) | 4.43 | 4.47 | 4.04 | 3.43 | **Not used.** It would have been the placeholder; it fails as text |
| `accent` #F0B449 | 11.33 | 9.39 | 7.33 | 5.34 | Bar items, caret, Share, Hide keyboard, Discard changes, Not yet, the marks dot, the tiles' glyphs |
| `accent` High Contrast #FFC766 | 13.61 | 11.28 | 8.80 | 6.41 | The asset's own Increase Contrast variant |
| `accentInk` on `accent` / `accentDark` / #FFC766 | 8.54 / 5.88 / 10.26 | | | | The two primaries, default, pressed and Increase Contrast |
| `rec` #E1573A | 5.63 | 4.66 | 3.64 fail | 2.65 fail | "Draft not saved" on black only |
| `mint` #43A213 | 6.42 | 5.32 | 4.15 | 3.02 | The primer's checkmarks on `camBg` (the brief's 5.32 confirmed) |
| White on the system's dark swipe red (#FF453A) | | | | | 3.41: the system's surface, as on Takes (their R7) |

### 6.2 Surfaces and edges

| Pair | Ratio | Verdict |
|---|---|---|
| `camBg` card on black | 1.21 | Decoration: every card is identified by its words (1.4.11 does not require the edge) |
| `camControl` face on black (#2E2E2E: secondary button, tile on the page, pressed card) | 1.55 | The same; their labels and glyphs carry them |
| `camControl` face on `camBg` (#434343: the primer's tile, the document tile) | 1.76 | Decoration |
| `camLine` hairline on black / on `camBg` | 1.44 / 1.65 | Separation only; neither field depends on it to be found |
| `accent` primary on black / on `camBg` | 11.33 / 9.39 | The primary's edge passes on its own |
| Variant C's panel on black | 1.21 | Nearly invisible in a lit room: one of C's costs (section 2.2) |

### 6.3 Inside a pressed card, a selection, a disabled state

| Pair | Ratio | Note |
|---|---|---|
| `camText` / `camText2` / `accent` on a pressed card (#2E2E2E) | 13.58 / 9.07 / 7.33 | Pass: titles, details, the marks dot |
| `camText2` glyph on the document tile inside a pressed card (#545454) | 5.47 | Pass |
| `camText2` on a saffron selection (about 25% over black, #3C2D12) | 8.92 | The system draws the selection from the tint; the alpha is iOS's, so this is approximate |
| Save disabled | exempt | |

### 6.4 Pairs that show what the root turning dark breaks (section 12)

| Pair | Ratio | Where it would appear |
|---|---|---|
| White title on the paper `bg` bar | 1.10 | Listen and Settings once content scrolls under the bar, with today's global appearance |
| Brown `accentText` on black / on a dark alert (#2C2C2E) | 3.66 / 2.43 | Today's window and root tint: Listen's "Voice", its notice link, alert buttons |
| White on `accent` | 1.85 | `.borderedProminent` with a saffron tint: Listen's Record, the voice guide's two buttons and its step numbers |
| Spoken-word highlight against the page: brown 30% / saffron 30% | 1.26 / 1.81 | Listen's karaoke cue (the word on it stays 16.63 / 11.57) |

---

## 7. States

| Screen | State | What shows |
|---|---|---|
| Projects | **Empty** (first launch, or every project deleted) | 4.2 |
| Projects | **Normal** | 4.1 |
| Projects | **Loading** | None for the list (SwiftData is local and draws at once). Thumbnails fill in: the empty `camControl` square, then the picture, no spinner |
| Projects | **Menu open / swipe open / dialog** | System surfaces, dark |
| Projects | **Error** | "Couldn't save" alert (the sample could not be created, the delete failed), the list as it was |
| New script | **Empty** | 4.3: title focused, keyboard up, prompts, no footer |
| New script | **Typing** | The compact footer with the count and Hide keyboard; Save enabled once the body has words |
| Script | **Clean** (keyboard down) | 4.4, Save greyed |
| Script | **Editing** (keyboard up) | 4.5 (03c), Save saffron when dirty |
| Script | **Restored / restored and stale** | 4.6's notes and Discard changes |
| Script | **Draft not saved** | 4.6, compact or full |
| Script | **Long** | 4.6 |
| Script | **Deleted** | 4.7 |
| Script | **Save failed** | "Couldn't save" alert; the edit and the draft stay |
| Primer | **Asking** / **system dialog over it** / **switched off** (camera, microphone or both) | 4.8, the system's dialogs, 4.9 |
| Primer | **Allowed** | The sheet closes, the chosen camera pushes |

---

## 8. Dynamic Type to AX5, zone by zone

The default layouts hold up to the largest non-AX size. From AX1 these rules apply; AX5 is drawn (05).

| Zone | At AX sizes |
|---|---|
| **Bars** | The system's. "Projects" grows (iOS 18 truncates large titles at AX5; "Projects" is short); `+`, the gear and Save use the Large Content Viewer as system items do |
| **Projects card** | As the Takes cards at AX sizes: the picture stays 64 at the leading edge, the title beside it, top aligned, wrapping; the detail and the marks line go under the picture at the card's inner width; More top aligned with the title, its glyph up to 28. The marks dot grows with the line (`@ScaledMetric`, 10 at most) |
| **Empty state** | It scrolls. The tile grows to 56 at most; title, message and buttons wrap, centred; the two buttons stay full width and grow in height with their labels |
| **Title field** | Wraps to three lines, then scrolls inside itself. About 58 pt per line at AX5 |
| **Editor** | The body grows (17 to about 53 at AX5) with the scaled line spacing. With the keyboard up about four lines show at AX5 on the XR, which is what iOS's own editors give |
| **Compact footer** | The word count alone ("142 words"), or "Draft not saved" in its place when it applies; Hide keyboard stays 44 or more. The long advice waits for the keyboard to go down |
| **Full footer** | The text column wraps (count, Draft not saved, long advice, one line each); Share stays 44 at the top right beside the first line |
| **Primer** | The sheet grows to the large detent and scrolls; tile to 56; the primary's label wraps and the button grows; Not yet under it. Nothing pinned: the order stays title, body, promise, actions, as VoiceOver reads it |

---

## 9. Edge cases

Picked by severity, not exhaustively.

| Case | What happens | Why |
|---|---|---|
| **A stale draft hides a newer saved script** (the pencil saved a sentence after the draft) | Today the draft wins, says so, and offers no way back: Save overwrites the pencil's edit, leaving keeps the draft forever. **Discard changes** (14.2) brings the saved script back | The only data-loss path on this page |
| **Deleting a project with a Split take in progress** | `ScriptStore.delete` removes the sessions' recorded sentences with the script (verified in code), but the dialog's message counts only takes: "This deletes the script." for a project with sentences recorded and no take. **The message names it** (section 11) | Nothing is deleted without being said |
| **iOS ends the app when a permission is switched in Settings** | If so, "you land right back here" is untrue and the hand-back of F5 P7 never runs. Check on the XR (deny, Open Settings, switch Camera on, tap "‹ Sayfie"). If the app is relaunched: drop the promise from the copy, and consider remembering the chosen camera across the relaunch (an engineering choice) | The copy must match the phone |
| **No way to put the keyboard away** | Today only Save (when enabled) or Back hide it; a drag on the text may dismiss it interactively, which nobody finds. **Hide keyboard** in the compact footer (14.1) | Reading back is half the job on this page |
| **Save on a deleted script** | Today Save can stay enabled after the script disappears and does nothing. Hide it in the deleted state | A button that does nothing is a broken promise |
| **A long project name** (60+ characters) | The card's title wraps; the title field wraps to three lines | The name is the only thing that tells projects apart |
| **The swipe's Delete turns saffron** | Tint it red on the button, as the Takes walk found | Red is the destructive cue the dialog follows |
| **A 5,000-word paste** | The long advice appears at once, above the compact row; typing stays smooth (check the XR with 5,000 words) | |
| **Double tap on Try the sample script** | The button disables after the first tap so two samples are never made | |
| **Camera restricted** (Screen Time) | iOS reports it as denied, so the switched-off state shows, and Settings cannot change it there. Rare; no change now, noted | |
| **Many projects** (50+) | The list scrolls lazily; thumbnails load as cards appear | |
| **A finished take whose file is gone** | Its thumbnail stays the empty square | As on Takes |

---

## 10. Accessibility

### 10.1 VoiceOver

| Element | Label | Hint | Traits |
|---|---|---|---|
| Projects card | "Our Coffee Story, 1 minute 5 seconds to read aloud, Split take in progress, Draft" (commas, not the middle dots; the picture and the dot hidden) | none (as today) | Button; action Delete (the swipe) |
| More | "More, Our Coffee Story" | "Delete this project." (new) | Button, opens a menu |
| Empty state | "No projects yet" (header), the message, the two buttons | | |
| Title field | "Give it a name" (as today) | | Text field |
| Editor | "Script" (new; today it has no label) | | Text view |
| Discard changes | "Discard changes" | "Brings back the saved script." (new) | Button |
| Count | read as text | | |
| Draft not saved | read as text; announced once when it appears (new) | | |
| Share | "Share" (as today) | | Button |
| Hide keyboard | "Hide keyboard" (new) | | Button |
| After Save | announcement "Saved." (new) | | |
| Primer | focus lands on the title (header); then body, promise, the primary, Not yet; switched off: title, body, "Still works:", the two items, Open Settings, Not now | | The escape gesture equals Not yet / Not now |

### 10.2 Targets

Every control is at least 44 x 44 to the touch: the cards (80 or more), More (44), the bar items (system), Save (system), Share and Hide keyboard (44 x 44), Discard changes and Not yet (44 tall, wider than 44), the primaries (44).

### 10.3 Motion

Sheets and pushes are the system's; Reduce Motion gives the system's fades. The compact footer swaps in with the keyboard's own animation, a cut under Reduce Motion.

---

## 11. Copy

Everything stays word for word unless it is listed as Changed or New.

| Where | String | Status | Reason |
|---|---|---|---|
| Projects | "Projects", "New script", "Settings" (labels) | Kept | |
| Projects | The title, "1 min 5 sec to read aloud" | Kept | |
| Projects | "1 Split take in progress" | **Changed** to "Split take in progress" when there is one; "N Split takes in progress" kept for older data with several | A script holds at most one now (the founder's call, 2026-10-16), so "1" is noise |
| Projects | "1 unfinished take" / "N unfinished takes", "Draft" | Kept | Now on one marks line |
| Projects | "Delete project" (menu item) | **New place**, existing words | The dialog's own button |
| Projects | 'Delete "Our Coffee Story"?', "Delete project", Cancel | Kept | |
| Projects | Delete message with a Split take in progress | **Changed**: "This deletes the script and its Split take in progress." / "This deletes the script, its take (52.1 MB) and its Split take in progress." / "This deletes the script, its 3 takes (158.3 MB) and its Split take in progress." | Its recorded sentences go too (section 9). The size counts the takes, as today |
| Projects | "No projects yet", "Bring your own words, or try the sample script and record your first video in a minute.", "Try the sample script", "New script" | Kept | |
| Projects | "Couldn't save" | Kept (optional change below) | After a failed delete it reads oddly; per-action titles ("Couldn't delete the project") are a small later fix, not this round |
| Script | "New script", "Script", "Save", "Give it a name", the editor hint | Kept | |
| Script | "Restored your unsaved changes.", "The script changed since this draft." | Kept | |
| Script | "Discard changes"; alert "Discard your changes?" / "The script goes back to the last saved version." / "Discard changes" / "Keep editing" | **New** | 14.2. An alert, not a confirmation dialog (on iOS 27 a dialog over the keyboard becomes a popover without its Cancel) |
| Script | "142 words · 1 min 5 sec to read aloud", "Draft not saved", "Share", "Long script. A take is at most 30 minutes; split it into a few scripts." | Kept | |
| Script | "Hide keyboard", "Script" (editor label), "Saved." | **New** (VoiceOver) | 10.1 |
| Script | "This script was deleted" | Kept | |
| Primer | "See yourself, hear yourself", "Sayfie records you on this phone so you can watch it back, and only when you tap Record.", the privacy promise, "Allow camera and microphone", "Not yet" | Kept | |
| Primer | The three switched-off titles, "Open Settings", "Still works:", "Writing and editing your scripts", "Listening to your script", "Not now" | Kept | |
| Primer | "Recording needs it. Two taps in Settings turns it back on, and you land right back here." | **Changed**: "Recording needs them. Two taps in Settings turn them back on, and you land right back here." when both are off; "Recording needs it. Two taps in Settings turn it back on, and you land right back here." when one is | Two grammar errors ("taps ... turns"; "it" for two things) in an app that helps people speak English. One rule beside the title in `PermissionCopy`. The last clause depends on the relaunch check (section 9). The Photos primer has the same "turns" and gets the same fix |

New strings go in `SayfieCore` beside their neighbours (`PermissionCopy`, `TakeLabel`, a `ScriptCopy` for the editor's words), so the package tests them.

---

## 12. Listen and Settings (and the rest) between round 4 and round 5

Turning the root dark changes every page that round 4 does not redraw. What is **broken** without a patch, and must be fixed in round 4 (each a line or two, not a redraw):

1. **The global bar is paper.** `Theme.configureNavigationBar()` builds the light appearance: `bg` behind the bar once content scrolls under it, titles that follow the trait (white in dark). On Listen, as soon as the sentences scroll, the bar becomes a paper strip with a white "Listen" on it (1.10 : 1); Settings the same once its form scrolls. Fix: the global appearance becomes `navigationBarAppearance(.dark)` (black, `camLine`, white titles, transparent scroll edge).
2. **The tint is brown.** The window's tint and `RootView`'s `.tint` are `accentText`: 3.66 on black and 2.43 on a dark alert, so Listen's "Voice", the voice notice's link and every alert's buttons fail. Fix: both become `accent`, and the `AccentColor` asset becomes #F0B449 (decision 1 says it anyway).
3. **White on saffron.** With a saffron tint, `.borderedProminent` draws white labels on it (1.85): Listen's finished **Record**, the voice guide's **Start listening** and **Got it**, and the guide's step numbers (white on the tint). Fix: those labels in `accentInk` (8.54), or `EditButtonStyle.primary` for the three buttons.
4. **The spoken word disappears.** Listen highlights the current word with `Color.accentColor.opacity(0.3)`: 1.26 against black while the asset is brown, and iOS 27 ignores the asset anyway (team memory). Fix: `Theme.accent.opacity(0.3)` (1.81, faint but there) until round 5 draws the theme spec's highlight (saffron behind, ink on it).
5. **A white flash at launch.** The launch screen is generated and follows the phone's appearance, so on a phone set to Light Sayfie opens white, then turns black. Fix: `UIUserInterfaceStyle` = Dark in the Info.plist, which also makes "always dark" true for UIKit (alerts, the share sheet, the keyboard) without leaning on SwiftUI's `preferredColorScheme`. Check on the XR set to Light.

What is only **plain** until round 5, and acceptable:

- **Settings**: the system's dark grouped form with one grey line.
- **Listen**: the system's dark text (white, and grey at 6.36 for read sentences), the dock's bar material, the segmented speed control, the voice picker and guide sheets in the system's dark colours, SF type in places.
- **The camera's sheets** (the gear sheet, Split take's sheets, the sentence editor) turn the system's dark. Record 0056 kept them light; "the whole app dark" supersedes that, and they use system colours, so they render correctly. (Their step numbers are white on the camera's blue tint, 4.02, as they are today: not new, noted.)
- **System dialogs, alerts, menus, the share sheet, the keyboard**: dark, the system's red for destructive actions.

---

## 13. Risks

| # | Risk | What to do |
|---|---|---|
| R1 | **D looks dull or "disabled"** at first sight, and loses the quick comparison it would win over ten minutes | Walk as in 2.4 (minutes, not a glance, in a dim room). If the founder still prefers A, ship A with D's line spacing |
| R2 | **Hint and typed text share a colour in D** | Accepted (2.3). If the walk shows someone trying to delete the hint, the hint moves out of the editor (a line above it) |
| R3 | **The compact footer and keyboard avoidance** on iOS 18 and 27 differ in detail (TextEditor, safe area, the QuickType bar) | Simulator screenshots on both systems with the keyboard up, then the XR; it is driven by the focus state, not a keyboard toolbar, to avoid that API's history |
| R4 | **The app relaunched after a permission change** breaks the hand-back and the copy | The XR check in section 9, before the copy is final |
| R5 | **Thumbnails of the same face** on every project add little recognition | The title stays the identifier; the picture's job is "this one has a video", which the brand's loop wants ("finish a video, feel it") |
| R6 | **The root-dark switch reaches pages nobody redrew** | The five patches of section 12 and a screenshot sweep of Listen, Settings and the camera's sheets in the round |
| R7 | **The large title on iOS 26 and 27** with a transparent scroll edge | As on Takes: check Projects on the iPhone 13 with enough cards to scroll |
| R8 | **Marks wrap to two lines** on 375 pt phones | Allowed: the card grows; nothing truncates |
| R9 | **OLED black smear** when a long script scrolls on the iPhone 13 | A build check. If it is visible and bothers, variant C's `camBg` panel is the fallback for the editor only |

---

## 14. Three changes I would make (beyond the brief)

### 14.1 A compact footer with Hide keyboard while typing

Today the full footer (77 pt) rides above the keyboard, and nothing on screen puts the keyboard away. With the keyboard up, the footer becomes one 44 pt row: the live count (useful while pasting, and for the 150-word Follow my voice limit to come), "Draft not saved" when it applies, and a **Hide keyboard** button. Share returns with the keyboard down. The 32 pt it saves pays for D's extra line spacing, and the button turns the page into a reader whenever the user wants one.

### 14.2 Discard changes on the restored note

A restored draft cannot be discarded today, and a stale one can silently undo an edit made from the camera's pencil. One text button under the notes, one alert, and the saved script comes back. It is the only way to recover from a draft you did not mean to keep.

### 14.3 Four small copy fixes

The switched-off primer's grammar and pronoun, the delete message naming the Split take in progress, "Split take in progress" without the "1", and VoiceOver labels for the editor, Hide keyboard and Save's result (section 11). Grammar matters more in Sayfie than in most apps: its users are learning from its sentences.

---

## 15. Answers to the brief's open questions

### Question 1: the Projects card

**Mirror the Takes card, with a slightly stronger title, a thumbnail, and More.**

- **Anatomy**: the Takes card family (camBg, radius 4, 64 pt picture, text column, More at the end, the whole card the button), so the two lists one tap apart read as one app, as CapCut's lists do.
- **Title**: `subheadline` Jakarta SemiBold 15, not the Takes card's `row` 14 Medium. Take names are generated labels ("Take 3"); project names are the user's own words and the only thing that tells projects apart, on the home page. One step up inside the scale (15 is the sheet rows' and buttons' size) says "a named thing" without a new style. Not Bricolage 20: keep display type for the page title, where it lands, and keep the cards on the Edit scale.
- **Thumbnail: yes.** The newest finished take's picture (the same cached JPEG and rule as its Takes card, cover included), because it tells a returning user "this one has a video" and it is the payoff of the brand's loop: your own face on your project. A script with no finished take shows the `camControl` tile with `text.document` in `camText2`: a script, no video yet. Not the empty square, which means "loading".
- **More, not a chevron**: More with **Delete project** only, the swipe as iOS's second route. It makes delete visible, matches the Takes cards, and the whole card being the button already says "opens". A one-item menu is thin, but the Split take card's More has the same; an "Edit script" shortcut can join later if the walk shows the need.

### Question 2: the marks

**Folded into one line of their own under the detail, with a 6 pt saffron dot in front, the words white SemiBold 12. Not chips.**

- On paper the chips worked because a tinted capsule stood out. On black a `camControl` chip is 1.76 : 1 against the card, so its shape barely shows; to make a chip pop on black it would have to be a saffron fill, and a saffron fill means "the main button" everywhere else.
- A dot of colour at the start of a line is the fastest cue there is for "something new here" (iOS Mail's unread dot), and it sits at the same place on every card, so a returning user scanning down the column sees which cards have one before reading anything. Colour is not the only cue: the line exists only when something waits, in white SemiBold against the grey detail.
- One line wraps naturally at large sizes; three chips stacked one per row at AX sizes (as today) made the card very tall.
- Saffron for a status mark has precedent on Takes (the old-words dots, the favourite star).

### Question 3: the editor

- **The long-script variants**: section 2. Recommendation **D** (`camText2`, 17 on 27.4), drawn as 03b-D and 03c-D.
- **The title field**: it is Jakarta, not Bricolage (`fieldTitle`, SemiBold 22), and stays that size in `camText`: the document's name, one clear step above the body. Prompt in `camText2`. It becomes a vertical-axis field that wraps to three lines.
- **The hairline stays** (`camLine`) in A, B and D: it separates two fields tapped for different things. In C the panel's edge replaces it.
- **The footer with the keyboard up**: a compact 44 pt row right above the keyboard (count or "Draft not saved", Hide keyboard), the long advice on a line above it when it applies, Share only with the keyboard down (14.1).

### Question 4: the primer

- **A fitted dark sheet**, like Export and Record choice, not full height. The full-height paper sheet is two thirds empty; a fitted sheet keeps the Takes page in view (context: "I am about to record this script"), puts the actions in thumb reach, and matches the speech and Photos primers. It goes to the large detent and scrolls only when the text is too big to fit.
- **The 72 pt `accentSoft` disc becomes the Edit primer's 44 pt tile**: radius 4, a `camControl` face (#434343 on `camBg`), `video` 22 in `accent` (5.34). One `IconTile` for the three primers and the empty states.
- **"Still works:" with mint checkmarks**: `mint` on `camBg` measures **5.32**, passing 3 : 1 for a glyph; the words are `camText` (17.40). The list moves **above Open Settings**, so the two actions sit together at the bottom as in the asking state; reassurance first, then the choice.
- The title in `headline` (Bricolage SemiBold 20), to match the built Photos primer (section 0.7).

### Question 5: the first launch

**Keep it: the sample as the saffron primary, New script as the secondary, both full width, centred under a tile and the message. Do not show a fake project.**

- The sample button already is the preview: one tap makes a real project and opens its real Takes page, which teaches more than a drawing of a card.
- A ghost card on the first screen can be taken for content ("why can't I open it?"), and it is clutter at AX5, where the empty state already scrolls.
- The sample as primary is right for a first launch: most people do not have a script ready at that moment, and the message still leads with "Bring your own words".
- On black the two buttons read clearly: the saffron one first, the grey one as an equal alternative, not an escape.

---

## 16. Open questions for Gilfoyle

1. **Variant D**: will you ask the ui-designer to draw 03b-D and 03c-D (camText2, 17 on 27.4) beside A, B and C? My recommendation rests on it being walked.
2. **The root-dark mechanism**: `UIUserInterfaceStyle` = Dark in the Info.plist (no launch flash, UIKit-wide) in addition to or instead of SwiftUI's `preferredColorScheme`? I lean both.
3. **The five patches of section 12** (global dark bar, saffron tint and asset, three buttons in ink, the highlight, the launch style) in round 4: agreed? Without them, Listen is broken for the days until round 5.
4. **The relaunch check** (section 9): can it run on the XR before the copy is final? The primer's last sentence and the hand-back depend on it.
5. **Discard changes** (14.2): in this round, since the notes are being redrawn anyway, or its own small round?
6. **The primer headline**: Bricolage SemiBold 20 (`headline`, as the built Photos primer) for all three primers, and the Edit spec's Bold 18 corrected? Or a new Bold 18 style for all three?
7. **The project thumbnail**: the newest finished take (my lean, the simplest rule), or a favourite take when one exists?
