Warm theme spec for engineers: the tokens with names and hex, the type scale mapped to iOS text styles, every component's measurements and states, what changes on each screen, and the answers to the brief's four questions, drawn in pen.dev at 414 x 896.

# Warm theme - spec for engineers

Related: [[brief]] (`design/theme/brief.md`, the CTO's provisional decisions), [[ux]] (`design/theme/ux.md`, the inventory of every screen, the system-or-custom calls, the contrast table, risks and build order), [[brand]] (`marketing/brand/brand.md`, "Website and Warm interface"), [[SAYFIE]] (`docs/SAYFIE.md` Appendix B), [[design-prd]] (`docs/design-prd.md`, "Visual direction: decided 2026-09-30"), [[parts-tab spec]] and [[split-take spec]] (the conventions this round follows).

Code read for this design, nothing changed: `sayfie-app/Sayfie/Features/Projects/` (`ProjectListView`, `TakesView`, `SplitSessionRow`, `ScriptForm`), `Features/Review/` (`TakeView`, `TakeView+Sheets`, `PlayerCard`, `TrimPanel`, `TrimStrip`, `SaveToPhotosView`, `SharePrepareView`, `PhotosPrimerView`), `Features/Settings/SettingsView`, `Listen/ListenView`, `Features/SplitTake/SentenceDots`, `App/SayfieApp`, `App/PrivacyCover`, `App/StoreFailedView`, the copy enums in `SayfieCore` (`SplitSessionCopy`, `TakeLabel`, `ReadTime`, `ExportWords`, `KeepAfterSaving`, `ListenSpeed`, `VoiceGuideCopy`); the prototype's `App/Theme.swift` and `UI/Components.swift`; the website's `src/styles/tokens.css`.

**How this file and `ux.md` split the work.** `ux.md` is the authority for the inventory (every screen and component, including those not drawn here), the contrast table, the states list, the risks and the build order. This file is the authority for what things look like and measure. Where the two disagree, the section "Where I differ from ux.md" says so and why; the CTO decides.

## Files

| What | Path |
|---|---|
| Design file (pen.dev CLI, new, drawn from scratch; no other `.pen` was opened, copied or saved, checked by hash before and after) | `design/theme/theme.pen` |
| Video stand-in (byte copy of `design/split-take/images/camera-front.png`) | `design/theme/images/camera-front.png` |
| 00. Token board: colours, type scale, components and their states | `exports/00-tokens.png` |
| 01. Projects list | `exports/01-projects.png` |
| 01b. Projects, empty (the first screen a new user sees) | `exports/01b-projects-empty.png` |
| 02. Takes page: Listen, a Split take in progress row, an unfinished take row, three finished rows, Record and Split take | `exports/02-takes.png` |
| 03a. Take page: player card, summary, Save to Photos, Share, Trim | `exports/03a-take.png` |
| 03b. Save to Photos sheet, the "Ask each time" question | `exports/03b-save-to-photos.png` |
| 03c. Share, preparing the copy | `exports/03c-share-preparing.png` |
| 03d. Trim, start handle held | `exports/03d-trim.png` |
| 03e. Delete take confirmation (system dialog, our tint) | `exports/03e-delete-dialog.png` |
| 04. Settings | `exports/04-settings.png` |
| 04b. Settings, picker menu open (system menu) | `exports/04b-settings-menu.png` |
| 05. Listen, playing, with the basic-voice notice | `exports/05-listen.png` |
| 05b. Listen, finished: "Now say it in your own voice." and Record | `exports/05b-listen-finished.png` |

### How to read the mockups

- 414 x 896 pt (iPhone XR), 2x PNGs, iOS 18 chrome. **Bricolage Grotesque and Plus Jakarta Sans are drawn as they will ship.** Inter stands in for SF Pro only on system surfaces (status bar, dialogs, menus), and lucide icons stand in for SF Symbols (names below).
- The story: the script "Our Coffee Story" (142 words, 8 sentences) has a Split take in progress (5 of 8 sentences, one with old words), one unfinished take and Takes 1 to 3. Take 3 is a portrait 1080p take, a favourite, on the free plan (720p copies).
- The copy is the app's today, word for word, read from the views and the `SayfieCore` copy enums. Dates use the en_US format the simulator shows.
- Dialogs (03e), the menu (04b) and the swipe Delete (board) are drawings of system components: the build gets the real ones, with only our tint.
- **Built on iOS 26 and later** the bars, menus, dialogs and sheets take Liquid Glass; everything we draw ourselves (buttons, rows, chips, SpeedControl, dock) looks the same on iOS 18 and 27. That is a reason the buttons are custom (question 3).

---

## Tokens

### Colours

All values are the prototype's `Theme.swift`, identical to `tokens.css`. **No new colours.** Contrast ratios are WCAG 2.x, computed from the hex.

| Token | Hex | Role | Key pairs |
|---|---|---|---|
| `bg` | #F7F4ED | Page, sheets, navigation bar, editors | text 11.97, text2 6.97, text3 4.90 |
| `bgRaised` | #FFFCF5 | Cards and rows, secondary buttons, the Listen dock, Form rows, SpeedControl pill | text 12.83, text2 7.48, text3 5.25 |
| `bgSunken` | #ECE7DC | SpeedControl track, quiet chips, pressed rows and secondaries, disabled primary, progress track | text 10.66, text2 6.21, **text3 4.36: never text3 here** |
| `bgTint` | #FAEEDA | Split take mark chip, Listen voice notice band | accentText 5.01, text2 6.65 |
| `line` | #E4DECE | Card borders (1 pt), hairlines, bar line on scroll, dock and notice top edge | decoration |
| `lineStrong` | #CEC6B3 | Secondary and destructive borders (1.5 pt), empty sentence dots | decoration (button identified by its label) |
| `text` | #33302A | Titles, body, row titles, secondary button labels | |
| `text2` | #57534A | Every former `.secondary` line: details, notes, footers, header line | |
| `text3` | #6F6A5F | Dates on rows, chevrons, read sentences in Listen, placeholders | |
| `accent` | #F0B449 | Fills of what can be pressed: primary buttons, Carry on, play discs, trim handles and border, toggle on, progress fill, spoken word, favourite star fill | accentInk on it 8.54 |
| `accentDark` | #D0913A | Primary pressed face; old-words dot on paper | accentInk on it 5.88 |
| `accentText` | #8A5D12 | **The app's tint** (`AccentColor`): bar buttons, back, text buttons, links, small icons, secondary button icons, empty star, Cancel in dialogs | on bg 5.23, on bgRaised 5.61, on dialog grey 5.13, on bgSunken 4.66 |
| `accentSoft` | #FBEACD | Icon discs (empty state, primers) | accentText on it 4.86 |
| `accentInk` | #2E2008 | Every label and glyph on saffron | |
| `mint` | #43A213 | Saved sentence dots (fill only) | |
| `mintText` | #2E7A0C | Done glyphs and text on paper | on bg 4.90 |
| `mintSoft` | #EAF7E0 | Done disc (Save to Photos), done chip | mintText on it 4.83 |
| `rec` | #E1573A | The camera's Record and recording state only. Not used on paper | |
| `recOnLight` | #B53F27 | Destructive labels and icons on paper | on bgRaised 5.53 |
| `recSoft` | #FBE8E2 | Reserved; not used in this round | |
| `camBg` | #1A1A1A | Cameras (unchanged); the trim strip's well | accent on it 9.39 |

Media colours stay literal-free tokens too (`ux.md` section 4 names them): `scrim` black 55% (player clock pill, full screen button), `trimDim` black 65%, `brandNight` #1D1910 (privacy cover, today's `Brand.nearBlack`).

**The tint rule, which decides the most pixels:** the `AccentColor` asset becomes `accentText` (#8A5D12), never `accent`. Everything iOS draws "in the tint" (back buttons, toolbar items, Cancel and OK in dialogs and alerts, the caret, checkmarks, links, `.bordered` labels left behind) is then AA on paper. Saffron as the global tint would put 1.7:1 text all over the app. Saffron appears only where we fill a shape ourselves, with `accentInk` on it.

**Where tokens live:** one colour set per token in the asset catalog, read through `enum Theme` in one Swift file (`Theme.bg`, `Theme.text2`, ...). No hex anywhere else. Dark mode is then a second appearance on the same names.

### Type scale

Every style is `Font.custom(family, size:, relativeTo:)`, so it scales with Dynamic Type to the AX sizes exactly as today's system styles do. Use a small API (`.font(.display(.title2))`, `.font(.ui(.footnote))`) so no view holds a size. The root sets `.font(.ui(.body))`.

| Token | Family, weight | Size / line | `relativeTo` | Where |
|---|---|---|---|---|
| `display.largeTitle` | Bricolage Grotesque Bold, tracking -0.4 | 34 / 41 | `.largeTitle` | Large nav titles: Projects, the script title on Takes, Settings |
| `display.title` | Bricolage Bold | 28 / 34 | `.title` | Store-failed headline |
| `display.title2` | Bricolage Bold | 22 / 28 | `.title2` | Take summary title ("Take 3"), primer titles, "Couldn't save to Photos" |
| `display.headline` | Bricolage SemiBold | 20 / 25 | `.title3` | Project titles in rows, sheet headlines ("Saved to Photos in 720p...", "Preparing the 720p copy…"), "Now say it in your own voice.", empty state title (24 there) |
| `display.bar` | Bricolage SemiBold | 18 / 22 | `.headline` | Inline nav titles (Take 3, Trim, Listen) and sheet bar titles |
| `ui.reading` | Plus Jakarta Sans Medium, line spacing 6 | 22 | `.title2` | Listen sentences |
| `ui.body` | Jakarta Regular | 17 / 22 | `.body` | Body, Settings rows, editor text (line height 1.5) |
| `ui.bodyStrong` | Jakarta SemiBold | 17 / 22 | `.body` | Row titles ("Take 3", "Split take in progress", "Unfinished take") |
| `ui.button` | Jakarta Bold (bar text buttons SemiBold, confirming bar button Bold) | 17 | `.body` | Large buttons, text buttons |
| `ui.subheadline` | Jakarta SemiBold (header line Medium) | 15 | `.subheadline` | Carry on, small buttons, the Takes header line |
| `ui.footnote` | Jakarta Medium | 13 / 18 | `.footnote` | Details, notes, footers, dates, Replay sentence (Bold) |
| `ui.caption` | Jakarta Bold (stat labels SemiBold) | 12 / 16 | `.caption` | Chips, clock pill, trim bubble, Trim stat labels, section headers (uppercase, tracking 0.6) |

- Trim values, clocks and the bubble: `.monospacedDigit()`; Jakarta has tabular figures.
- Bricolage is for titles and encouragement only; labels inside rows and controls are Jakarta even when bold.
- Bold Text: custom fonts do not get heavier on their own. Read `legibilityWeight` and step each weight up once (`ux.md` section 5).
- Variable fonts: pick weights through the font descriptor as the prototype's `AppFonts` does, and check SemiBold and Bold on the XR before reskinning (both families are variable files: Bricolage 408 KB, Jakarta 177 KB).
- Navigation bar fonts go through `UIFontMetrics(forTextStyle:).scaledFont(for:)` in the appearance.

### Spacing, radii, elevation

| Token | Value | Where |
|---|---|---|
| Page gutter | 20 pt | Every paper screen's content, aligned with the large title on the XR (the app's `.padding()` 16 becomes 20) |
| Card gap | 10 pt | Between rows on Projects and Takes |
| Section gap | 12 to 16 pt | Inside the take summary, sheets |
| `radiusXS` | 8 | (reserved) |
| `radiusSM` | 12 | Form rows, the trim well, script form |
| 14 | | Large buttons (between SM and MD on purpose: 50 pt tall reads softer at 14 than 16) |
| `radiusMD` | 16 | Cards, player card |
| Small button radius | 10 | |
| Pills and chips | height / 2 | Carry on, chips, clock pill, bubble |
| Elevation | none on paper surfaces except the SpeedControl pill (y 2, blur 6, #33302A at 12%) and the card play disc (y 2, blur 8, black 20%) | Raised surfaces are told apart by `bgRaised` plus a `line` border, not shadows |

---

## Components

Icons: SF Symbol names to build with; lucide was the stand-in. Every target is at least 44 x 44 pt.

### SayfieButtonStyle (custom, replaces `.borderedProminent` and `.bordered`)

| Variant | Size | Face | Border | Label and icon | Pressed | Disabled |
|---|---|---|---|---|---|---|
| Primary, large | 50 pt high, full width or content width + 20 pt padding each side, radius 14 | `accent` | none | `accentInk`, Jakarta Bold 17; icon 20 pt, 8 pt gap | face `accentDark` (ink stays, 5.88:1) | face `bgSunken`, label `text3` |
| Secondary, large | same | `bgRaised` | 1.5 pt `lineStrong`, inner | label `text`, icon `accentText` | face `bgSunken` | whole button 45% opacity |
| Destructive, large | same | `bgRaised` | 1.5 pt `lineStrong` | label and icon `recOnLight` | face `bgSunken` | 45% opacity |
| Small (primary, secondary, destructive) | 36 pt drawn, 44 pt hit area (4 pt invisible padding top and bottom via `contentShape`), radius 10, 14 pt side padding | as the large variant | as the large variant | Jakarta SemiBold 15, icon 17 pt, 6 pt gap | as large | as large |
| Round icon | 44 pt circle | secondary | 1.5 pt `lineStrong` | icon 20 pt `accentText` | `bgSunken` | 45% |

- **No lip.** The prototype's 2 pt darker bottom edge is dropped: the design PRD forbids the language-learning apps' button style, and the lip is exactly that signature. Flat saffron with ink already reads as the brand. (`ux.md` keeps the lip; see "Where I differ".)
- **No filled red button anywhere on paper.** Destructive is the outlined shape with red text. A filled red shape stays unique to the camera's Record.
- Press animation: `.easeOut(duration: 0.16)` on the face colour; no scale, no offset. Reduce Motion: no change needed (colour only).
- At AX sizes the label wraps to two lines and the button grows; pairs side by side stack (see screens).

### TextButtonStyle (custom)

Label `accentText`, Jakarta Bold 17 (SemiBold for a bar's plain item), minimum 44 pt tall, 12 pt side padding; pressed 55% opacity. Destructive text variant `recOnLight`. Used for Cancel in sheets, "Not yet", "Replay sentence" (13 Bold with a 15 pt `arrow.counterclockwise`), "How to get Ava" (13 Bold).

### Bar buttons and navigation bar (system, styled once)

`UINavigationBarAppearance` for standard, compact and scroll edge: background `bg`, no shadow at rest, `line` hairline when content scrolls under; large title Bricolage Bold 34 `text`; inline title Bricolage SemiBold 18 `text`; bar button and back button text Jakarta (Medium 17 for back, SemiBold for items, Bold for a confirming item like Trim's Save). Tint `accentText`. Icons: `plus`, `gearshape`, `ellipsis.circle` at 22 to 24 pt. Disabled Save: system disabled (grey), acceptable.

### Rows as cards (system `List`, our row background)

`List` stays (swipe actions, Dynamic Type heights, VoiceOver). Per row: `.listRowBackground(card)`, `.listRowSeparator(.hidden)`, `.listRowInsets` of 0 with the card's own padding, `.listRowSpacing(10)`, `.scrollContentBackground(.hidden)` on a `bg` page.

| Part | Value |
|---|---|
| Card | `bgRaised`, 1 pt `line` border inside, radius 16 |
| Padding | 13 to 14 pt top, 14 to 15 bottom, 16 leading, 14 trailing |
| Title | Projects: Bricolage SemiBold 20 `text`, wraps. Takes: Jakarta SemiBold 17 `text` |
| Detail | Jakarta Medium 13 `text2`, 2 to 3 pt under the title |
| Date | Jakarta Medium 13 `text3`, trailing, first baseline with the title |
| Chevron | our own `chevron.right` 13 pt semibold `text3`, 12 pt from the content. The rows become `Button { router.path.append(...) }` so the system's grey disclosure chevron does not show; behaviour unchanged |
| Pressed | card face `bgSunken` |
| Swiped | system swipe action, system red Delete, unchanged |

### Mark chips (Projects rows)

24 pt high, capsule, 10 pt side padding, Jakarta Bold 12. Split take mark ("1 Split take in progress"): `bgTint` with `accentText` (5.01:1). Unfinished ("1 unfinished take") and Draft: `bgSunken` with `text2` (6.21:1). A done chip (`mintSoft` with `mintText` and a check) is on the board for later use. Chips sit in a row 6 pt apart, 6 pt under the detail line; at AX sizes they stack vertically, left aligned.

### Split take in progress row (`SplitSessionRow`, token swap)

Card as above. Left: "Split take in progress" (Jakarta SemiBold 17), "5 of 8 sentences · today" (13 `text2`), dots 8 pt below. Right: the **Carry on pill**: 32 pt high, capsule, `accent`, label Jakarta Bold 15 `accentInk`, 14 pt side padding; it stays a visual part of the one row button (VoiceOver label and hint unchanged). AX layout: as built, the pill goes under the text (`VStackLayout`, 14 pt).

### Sentence dots, light (`SentenceDots(light: true)`)

4 pt high (6 at AX), capsules, 3 pt apart, filling the width. Saved `mint`, old words `accentDark`, not yet `lineStrong`. The camera's dark dots are unchanged. Colour is supplementary: the count is in the detail line and VoiceOver.

### SpeedControl (custom, replaces the segmented `Picker` on Listen)

Track `bgSunken`, radius 9, 2 pt inset, 32 pt drawn and 44 pt hit; selected pill `bgRaised`, radius 7, 0.5 pt `line`, shadow y 2 blur 6 #33302A 12%; labels Jakarta 13, Bold `text` selected, SemiBold `text2` otherwise. Width 200 pt as today. Accessibility as `ux.md` section 9 (a group "Speed", each option a button with the Selected trait). I agree with `ux.md` that it is custom rather than a `UISegmentedControl.appearance()` change, because the appearance proxy is global and would restyle the camera's own pickers.

### EmptyState (custom, replaces `ContentUnavailableView`)

Centered column, 32 pt side margins: a 72 pt `accentSoft` disc with a 28 pt `accentText` glyph (`text.document` on Projects); 16 pt; title Bricolage Bold 24 `text`; 12 pt; message Jakarta 17 `text2`, centered, line height 1.45; 28 pt; actions full width (primary then secondary), 10 pt apart. The three "This ... was deleted" states use it with the `trash` glyph and no actions.

### Player card (token swap)

As built: black, radius 16, aspect from `PlayerCardShape`. **Play disc: 56 pt `accent` with a filled `play.fill` in `accentInk`**, shadow y 2 blur 8 black 20% (today white 92% with black). Clock pill and full screen button: `scrim` with white, unchanged. In Trim the play disc is hidden, as built.

### Favourite star (token swap)

44 pt target, 26 pt glyph. Off: `star` in `accentText` (5.23:1). On: `star.fill` in `accent` with a 1.6 pt `accentText` outline (two layered symbols, or `.symbolRenderingMode(.palette)` on a star with a stroke). The outline carries 3:1 for the graphic; the fill is the brand's "good bit". Selection haptic unchanged.

### Trim strip (token swap, one new surface)

The strip sits in a **dark well**: `camBg`, radius 12, 6 pt padding, so saffron handles sit on dark (9.39:1) instead of paper (1.69:1). Handles 14 pt `accent` with a 2 x 18 pt `accentInk` grip (today white); kept-range border 3 pt `accent`; trimmed frames `trimDim`; playhead white 3 pt with a soft shadow. Held-handle bubble: `accent` capsule, Jakarta Bold 12 `accentInk`. The Trim play button: `play.fill` / `pause.fill` 24 pt in `accentText`. Stats: labels Jakarta SemiBold 12 `text2`, values Jakarta SemiBold 17 tabular `text`. Reset: small secondary.

### Listen dock (token swap)

`bgRaised` with a 1 pt `line` top edge (today `.bar` material). Transport centered, 28 pt apart: previous and next `backward.end` / `forward.end` 26 pt `accentText` in 44 pt targets; **play/pause a 64 pt `accent` disc with an `accentInk` glyph** (today a large tinted symbol). Second line: "Replay sentence" text button, SpeedControl trailing. The voice notice under it: `bgTint` band with a `line` top edge (today `.thinMaterial`), notice `text2` 13, link "How to get Ava" `accentText` Bold 13; the band runs into the home indicator area.

### Spoken word highlight (Listen)

The word being spoken: `accent` background, radius 5, 3 pt horizontal inset, `accentInk` text (today the tint at 30%). Words already read in the current sentence and the sentences before it: `text3`. The rest: `text`. With an `AttributedString` the radius is not available; a plain `accent` background run is acceptable, the radius is a nice-to-have.

### Sheets (system, our background)

`.presentationBackground(Theme.bg)`, system detents, grabber and corners. Content 20 pt from the sides, 28 pt from the top. Done disc on the Save to Photos question: 40 pt `mintSoft` with a 22 pt `checkmark` in `mintText`, 12 pt before the headline (a new visual, no new words). Linear progress: `.tint(Theme.accent)` on the system track. Spinners stay system grey.

### Text field and editor (system, themed)

Title field Jakarta SemiBold 22 `text`, `prompt:` in `text3`; a 1 pt `line` divider; editor Jakarta 17 `text`, line height 1.5, its placeholder overlay `text3`; `.scrollContentBackground(.hidden)` on `bg`; caret `accentText` (the tint).

### Toggle

`.tint(Theme.accent)`: saffron track, white knob. Not on the drawn screens; the camera's sheets and later rounds use it.

### System surfaces we do not restyle

Confirmation dialogs, alerts, `Menu` pop-ups, the share sheet, swipe actions, permission alerts, the keyboard. They keep SF, system red for destructive and the system materials; only the tint (`accentText`) reaches their Cancel, OK and checkmarks. `.preferredColorScheme(.light)` stays, so they are light.

---

## Screens

Structure, behaviour and copy are unchanged everywhere; only what is listed changes.

### 01 Projects list, 01b empty

- Page `bg`; large title "Projects" in Bricolage; toolbar `plus` and `gearshape` in `accentText`.
- Rows become cards (above). Title Bricolage SemiBold 20; read time 13 `text2`; the three marks ("N Split takes in progress", "N unfinished takes", "Draft") become chips in one row instead of three grey lines.
- Swipe Delete and its confirmation dialog ("Delete \"Our Coffee Story\"?", "Delete project") are system.
- Empty: `EmptyState` with "No projects yet", the message, "Try the sample script" as the primary and "New script" as the secondary, both full width (today a prominent button and a plain link).

### 02 Takes page

- Large title is the script's title in Bricolage; back "Projects", "Script" bar button `accentText`.
- Header line "142 words · 1 min 5 sec to read aloud" Jakarta Medium 15 `text2`; Listen is a 44 pt round secondary with `headphones`.
- List as cards, 10 pt apart: the Split take in progress row, the unfinished take row (title, summary, date; Keep as small secondary with `checkmark.circle`, Delete as small destructive with `trash`; while keeping both at 45% with a system spinner beside them), finished take rows with our chevron.
- Dock pinned at the bottom, 20 pt gutters, 12 pt apart: **Record** primary with `record.circle` in ink, **Split take** large secondary with `rectangle.split.3x1`. No red on this page (question 2). At AX sizes the two stack, Record on top.
- "No takes yet" and the empty hint: `text2`, unchanged layout.

### 03a to 03e Take page

- Inline title "Take 3" Bricolage 18; back `accentText`; More is `ellipsis.circle` 24 pt `accentText`, its menu system.
- Player card: saffron play disc (above).
- Summary: "Take 3" Bricolage Bold 22 (today `.headline`), summary 13 `text2`, the star. "Stored only on this iPhone..." / "Saved to Photos. The take stays in Sayfie too." 13 `text2`.
- Save to Photos (primary, `square.and.arrow.down`) and Share (large secondary, `square.and.arrow.up`) share the row equally (today each sized to its label); Trim a large secondary at content width (`scissors`); the export note 13 `text2`. At AX sizes Save to Photos and Share stack.
- 03b Save to Photos sheet, question step: done disc + "Saved to Photos in 720p. Pro saves in higher quality." (Bricolage SemiBold 20); "Keep in Sayfie" primary, full width; the recommendation line; "Remove from Sayfie" large destructive, full width; its detail. The preparing step and the failure step use the same sheet: "Preparing the 720p copy…" Bricolage SemiBold 20 centered, saffron progress, Cancel text button; "Couldn't save to Photos" Bricolage Bold 22, message `text`, OK primary.
- 03c Share, preparing: as the preparing step above. The system share sheet that follows is untouched.
- 03d Trim: inline title "Trim", Cancel and Save (Bold) as bar text buttons, the card without the play disc, the trim well, stats, note and Reset. The "Discard changes?" dialog is system.
- 03e "Delete Take 3?" dialog: system; "Delete take" system red; Cancel in `accentText`.

### 04 Settings

- `Form` with `.scrollContentBackground(.hidden)` on `bg`; the row `listRowBackground(bgRaised)`, the system section corner (drawn 12); header "After saving to Photos" Jakarta Bold 12 uppercase, tracking 0.6, `text2`; label "Keep the take in Sayfie" Jakarta 17 `text`; the value "Ask each time" and the up-down chevrons `accentText` (the tint does this); footer 13 `text2`.
- 04b the picker's menu is system; its checkmark is black on iOS 18 menus.

### 05 Listen

- Inline title "Listen" Bricolage 18; Voice is `person.wave.2` 24 pt `accentText`.
- Sentences `ui.reading` with the spoken-word highlight; read text `text3`.
- Dock and notice as above. Paused notes ("Paused: a call came in.") 13 `text2` above the dock, not red.
- 05b finished: "Now say it in your own voice." Bricolage SemiBold 20 and Record (primary, content width, `record.circle`) centered on paper above the dock, as built; the dock's disc shows `play.fill`.

### Not drawn, same rules (see `ux.md` section 2 for the full list)

New script and Script (text field and editor above, toolbar text buttons), the permission primers and the Photos primer (EmptyState-like column: Bricolage Bold 22 title, body `text`, privacy line `text2`, primary "Allow ...", text button "Not yet"), the voice picker and guide sheets, `StoreFailedView` (`display.title` headline, body `text`, error 13 `text2` on `bg`), the privacy cover (`brandNight`, unchanged look).

---

## Accessibility and Dynamic Type

- Text AA everywhere (table above and `ux.md` section 6). `text3` never on `bgSunken`. Saffron never as text or a thin mark on paper.
- 44 pt targets: small buttons and SpeedControl get them through invisible padding; the star, bar items and transport already have them.
- Dynamic Type through `relativeTo` on every style. AX layouts: Takes dock, Save to Photos with Share, Projects chips and Trim's stats stack vertically (Trim stats become three label-value rows); `SplitSessionRow` already stacks. Check AX3 and AX5 in the simulator on 01, 02, 03a and 05.
- VoiceOver labels, hints and traits unchanged; the new SpeedControl repeats today's spoken result.
- Increase Contrast: the High Contrast appearance of `text3` takes `text2`'s value and `line` takes `lineStrong`'s (`ux.md` section 4).

## Dark mode (a later round; what the tokens already allow)

Every colour is a named token in the asset catalog, so dark mode is a second appearance, not a refactor. It would need: a warm dark ground (the website's night #1F1C18 for `bg`, `bgRaised` a step lighter, `bgSunken` a step darker), the text ramp inverted and `text3` re-checked on the sunken surface, `accent` kept as the fill with `accentInk` on it (the one pair that works on both), `accentText` becoming saffron itself (the tint is a token for exactly this reason), `mintText` and `recOnLight` swapping to `mint` and `rec`, the trim well and scrims unchanged, and then removing `.preferredColorScheme(.light)` so system sheets, dialogs and menus follow the phone. The cameras' light sheets must then choose between following the phone and following the camera (the prototype's `SheetPalette` answer).

---

## Answers to the brief's open questions

**1. Primary buttons: saffron with ink (prototype) or ink with paper text (website)?** Saffron with ink in the app. In the app the primary is "press here", and saffron already means that in the camera (Record again, record 0055); Appendix B decided saffron with dark ink for the app. An ink-filled primary would be the colour of every title and of the camera's dark chrome, so the one action would read as a heading or as camera UI. The website can keep its ink button: it is a reading surface where saffron decorates. Contrast does not decide it (8.54:1 and 12.83:1 both pass). Confidence: high.

**2. Record next to recording red on the Takes page.** No red on the Takes page. Record there opens the camera, it does not record, so it is the saffron primary with an ink `record.circle`; Split take beside it is a large secondary. Red starts in the camera, where it means "a file is being written". That keeps the camera's red meaningful and avoids the low-contrast pair (red on saffron is 2.01:1 if anyone is tempted to put a red dot in the button). Confidence: high on no red; medium on Record staying the single primary rather than two equal secondaries (one clear first action helps a nervous first-time user).

**3. What cannot be themed on iOS 18, and the call.**

| Component | Themeable | Call |
|---|---|---|
| `.borderedProminent` / `.bordered` | Fill yes; label white on prominent (1.85:1 on saffron), radius and pressed state limited; turns into Liquid Glass on iOS 26 | **Replace** with `SayfieButtonStyle` (same look on the XR and on iOS 27) |
| Segmented `Picker` | Only through the global `UISegmentedControl.appearance()` | **Replace** on Listen with `SpeedControl` |
| `ContentUnavailableView` | Partly (its own title styles) | **Replace** with `EmptyState` |
| NavigationLink disclosure chevron | Colour no | **Replace** by Button rows with our chevron |
| Navigation bar | Yes, via `UINavigationBarAppearance` | System, styled once |
| `List`, `Form`, sheets, text fields, progress, toggles | Yes | System |
| `Menu` pop-up, confirmation dialog, alert | Tint only | **Live with them**: brief, trusted, and a custom version would lose system behaviour |
| Swipe actions | Yes, but red is the iOS convention | Live with system red |
| List edit mode | Not used since record 0057 removed the Parts tab | Nothing to decide |

Confidence: high on the calls.

**4. Bundle the fonts or SF with warm colours?** Bundle both. The two variable files are 585 KB, not about 1 MB. Bricolage in the titles carries most of the brand's personality (the mockups show how much), and Jakarta keeps the app reading like the website and the store pictures. The work is not the binary but three checks in the foundation round: variable weights on the XR, Bold Text through `legibilityWeight`, and wrapping at AX sizes (Jakarta is wider than SF). If the XR walk shows 13 pt footnotes reading worse than SF, falling back to SF for body is one line in the font API, and Bricolage stays for titles. Confidence: medium-high.

---

## Where I differ from ux.md

| Topic | ux.md | This spec | Why |
|---|---|---|---|
| The lip on saffron buttons | Keep the prototype's 2 pt `accentDark` lip | Flat, pressed = `accentDark` face | The design PRD forbids the language-learning apps' button style; the bottom lip is its signature. Flat saffron with ink is enough to say "press" |
| Button heights | Large 52, small 44 | Large 50, small 36 drawn with a 44 hit area | 50 is the system large control height the screens were laid out for; 44 pt tall small buttons in the unfinished row outweigh the Record dock |
| Keep on the unfinished row | Small primary | Small secondary | One saffron primary per screen: Record already is it (ux.md's own rule) |
| Takes rows | Plain list rows with separators | Cards, 10 pt apart, like Projects | One row language across the two lists, and the Split take row with its saffron pill sits better on a card than between hairlines |
| Card play disc | White 92% with an ink glyph | Saffron disc with an ink glyph | Saffron is "what can be pressed", and it is the brand's one moment on the take page; ink on saffron is 8.54:1 |
| Take summary title | Bricolage SemiBold 17 (`.headline`) | Bricolage Bold 22 (`.title2`) | It names the page's subject under a large card; 17 got lost next to the 17 pt buttons |
| Inline titles | Bricolage SemiBold 17 | 18 | Bricolage at 17 looks smaller than the Jakarta back label beside it |
| Old-words dot | `accent` | `accentDark` | Easier to tell from the `lineStrong` empty dots, and quieter next to the saffron Carry on pill. Both are saffron family; see open question 3 |

Agreed and followed: `AccentColor` = `accentText`; SpeedControl and EmptyState custom; system dialogs, alerts and menus as they are; no sky; `recSoft` unused; the trim well on `camBg`; the voice notice on `bgTint`; the build order and the camera tint pin (ux.md risk R1, open question A).

## Open questions

1. **The lip.** Flat (mine) or the prototype's 2 pt lip (ux.md)? It is the one visible disagreement between the two designers and touches every primary button.
2. **Cards for the Takes list**, or plain rows with hairlines as ux.md draws them? The cards cost nothing in behaviour (still a `List` with swipe actions).
3. **The old-words dot on paper:** `accentDark` (mine) or `accent` (ux.md)? The camera's yellow is unreadable on paper and there is no warning token by design.
4. **The cameras' tint in this round** (ux.md open question A): pin the cameras to today's look so the global `accentText` tint cannot reach them, and turn their remaining accents saffron in a follow-up. I agree with ux.md's option 1.
5. **Font check on the XR first**: the fonts and weights should be proved on the phone (Bold Text on, AX5) in the foundation round before any screen is reskinned; if footnotes read worse than SF, body falls back to SF.
