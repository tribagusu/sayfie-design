UX plan for the warm theme round: every screen outside the cameras inventoried with what the warm skin changes, the system-versus-custom call per component, the token map, the type plan with Dynamic Type, the contrast table, the states to draw, the dark-mode paragraph, risks, the build order and answers to the brief's four questions.

# Warm theme - UX

Written by the ux-designer on 2026-10-16 from [[brief]] (`design/theme/brief.md`). Related: [[brand]] (`marketing/brand/brand.md`, "Website and Warm interface"), [[color-tokens]] (`marketing/brand/color-tokens.md`), [[context]] (`notes/context.md`), [[product]] (`notes/product.md`), [[SAYFIE]] (`repo/sayfie-dev-progress/docs/SAYFIE.md` Appendix B), [[design-prd]] (`repo/sayfie-dev-progress/docs/design-prd.md`, "Visual direction"), [[split-take-walk-fixes spec]] (`design/split-take-walk-fixes/spec.md`, saffron Record again). The ui-designer's [[spec]] and `exports/` in this folder turn this into screens.

Read for this plan, nothing changed: the prototype's `App/Theme.swift`, `App/SayfieApp.swift` and `UI/Components.swift`; the website's `src/styles/tokens.css`; in `sayfie-app` (branch `split-take-final-3`, the Parts tab already removed by record 0057) every file in `Features/Projects`, `Features/Review`, `Listen`, `Features/Settings`, `Permissions`, `App/SayfieApp.swift`, `App/RootView.swift`, `App/StoreFailedView.swift`, `App/PrivacyCover.swift`, `App/Brand.swift`, `Features/Recording/PermissionPrimerView.swift`, the asset catalog, and the copy enums in `SayfieCore`; the cameras (`Features/Recording`, `Features/SplitTake`) only for their accent and for every place they read the app's tint.

Contrast ratios below are computed with the WCAG 2.x formula from the token hex values (script in my scratchpad, not in the repo). Font facts (axes, sizes, tabular figures) were read from the prototype's TTF files with CoreText.

---

## 1. The user goal

Nothing new to do. Dimas opens Sayfie and it looks like the Sayfie he saw on the website and in the App Store: warm paper, dark warm ink, saffron on the things he can press, green when something is done, red only once the camera is up. Every screen, word and tap stays where it is today (decision 2 of 2026-10-15: final in structure, behaviour and copy).

What the skin must give him, in order:

1. **Reading comfort.** He reads English as a second language. Body text gets darker than today, not lighter: today's `.secondary` grey on white is **3.44 : 1** and fails AA for every footnote in the app. The warm `text2` is 6.97 : 1 and `text3` 4.90 : 1 on paper.
2. **"What can I press?" at a glance.** One saffron primary per screen, outlined secondaries, brown text links. Nothing that is not pressable is saffron.
3. **Red keeps its meaning.** Red means "the camera is writing a file" (and, by iOS convention, "this deletes"). It never decorates.
4. **Nothing moves.** Same layouts, same targets (44 pt or larger), same VoiceOver labels.

### Rules of the skin (every component below follows them)

| Rule | What it means on screen |
|---|---|
| Tint follows the surface | On paper, anything drawn in "the tint" (toolbar items, text buttons, checkmarks, links, the caret, progress bars) is `accentText` #8A5D12. Over the camera it is saffron `accent` #F0B449. Never saffron as text or thin marks on paper (1.69 : 1). |
| Ink on saffron | A saffron fill always carries `accentInk` #2E2008 text and glyphs (8.54 : 1), never white (1.85 : 1). |
| One primary per screen | Exactly one saffron button per screen or sheet state. Everything else is secondary (outlined), text, or destructive (outlined, red text). |
| Red is narrow | Recording (camera only), destructive actions, and a failure that can lose work ("Draft not saved"). Warnings that are advice ("Long script") stay ink with an icon. |
| Green means done | A downloaded voice, a recorded sentence, an "Enhanced" badge. Nothing else. |
| No materials on paper | `.bar`, `.thinMaterial`, `secondarySystemBackground` and `secondarySystemFill` become solid tokens, so Reduce Transparency changes nothing and the paper stays warm. |
| Text levels | `text` for content and titles, `text2` for supporting lines, `text3` only for the quietest metadata (dates) and only on `bg`, `bgRaised` or `white`, never on `bgSunken`. |

---

## 2. Inventory: every screen and component outside the cameras

"System" names the SwiftUI or UIKit component as built today. "Warm skin" says what changes; nothing in the "Structure" of a screen changes.

### 2.1 App shell

| File | System components today | Warm skin |
|---|---|---|
| `App/SayfieApp.swift` | `WindowGroup`, `.preferredColorScheme(.light)` on both branches | Stays light. Registers the two fonts at launch (or `UIAppFonts` in Info.plist). Sets the root font to body Jakarta, the root tint to `accentText`, and the navigation bar appearance (paper, Bricolage titles, Jakarta bar buttons) once. |
| `App/RootView.swift` | `NavigationStack` with every route | Page background `bg` behind the stack. The two camera routes (`RecordingView`, `SplitTakeView`) get an explicit tint so the new global tint does not reach them (see risk R1). |
| `Assets.xcassets/AccentColor` | Empty, so system blue everywhere | **Becomes `accentText` #8A5D12.** It is what alerts, confirmation dialogs, swipe-free system controls and any component nobody re-skinned will draw in. Every one of those still passes AA in brown (5.15 : 1 on the dialog grey #F2F2F7, white on it 5.75 : 1). Saffron here would make every forgotten `.borderedProminent` white-on-saffron (1.85 : 1). |
| `Assets.xcassets/RecordAgain` | Saffron #F0B449, High Contrast #FFC766 | Unchanged. Becomes the source of `Theme.accent`, so saffron is defined once. |
| `App/Brand.swift` | `Brand.nearBlack` as an RGB literal | Moves into the token file as `brandNight` #1D1910 (the logo's dark icon background), so no colour lives outside it. |

### 2.2 Projects (`Features/Projects`)

| File / component | System today | Warm skin |
|---|---|---|
| `ProjectListView` navigation bar | Large title "Projects"; toolbar `plus` and `gearshape` icon buttons | Bricolage large title in `text` on `bg`; icons in the tint (`accentText`). |
| Empty state | `ContentUnavailableView` (label, description, `.borderedProminent` "Try the sample script", plain "New script") | **Custom `EmptyState`** (icon disc, Bricolage title, Jakarta body in `text2`, primary button, text button). The first screen a new user sees. |
| Script list | `List` (automatic style, inset grouped on iOS), `NavigationLink` rows, `.swipeActions` Delete | System `List` kept. `scrollContentBackground(.hidden)` on `bg`, rows `bgRaised`, separators `line`. Row title Jakarta semibold body in `text`; the read time, "N Split takes in progress", "N unfinished takes" and "Draft" lines footnote in `text2`. Chevron stays system. Swipe Delete stays the system red. |
| Delete dialog | `.confirmationDialog` "Delete \"My First Video\"?" | System, unchanged (see section 3). Its non-destructive buttons turn brown through `AccentColor`. |
| "Couldn't save" | `.alert` | System, unchanged. |
| `NewScriptView` / `ScriptView` bar | Inline title, `Save` as `.confirmationAction` | Bricolage inline title; Save in the tint, semibold. Disabled Save stays the system disabled grey (exempt from contrast). |
| `ScriptForm` title field | `TextField` "Give it a name", `.title2` | Bricolage semibold at title2. **Placeholder through `prompt:` in `text3`** (4.90 : 1); the system placeholder is 1.71 : 1 today. Caret in the tint. |
| `ScriptForm` divider | `Divider` | `line`. |
| `ScriptForm` editor | `TextEditor`, placeholder overlay in `.tertiary` | `scrollContentBackground(.hidden)` on `bg`, Jakarta body in `text`, placeholder overlay in `text3`. |
| `ScriptForm` restored note | footnote `.secondary` | Footnote `text2`. |
| `ScriptForm` footer | word count and read time, "Draft not saved" `Label`, `ShareLink` icon, "Long script" `Label`, footnote `.secondary` | Count in `text2`. **"Draft not saved" in `recOnLight` with its triangle** (it can lose work). "Long script..." stays `text2` with its triangle (advice). Share icon in the tint, 44 x 44 as today. |
| Deleted state ("This script was deleted") | `ContentUnavailableView` | Custom `EmptyState`, title only, `trash` disc in `text2` on `bgSunken`. |
| `TakesView` bar | Large title (the script's title), toolbar text button "Script" | Bricolage large title; "Script" in the tint. Long titles wrap to two lines as today. |
| Header line | "N words · 1 min 10 sec to read aloud" `.secondary`, Listen icon button `.bordered` `.circle` | Line in `text2`. **Listen becomes a secondary round icon button** (44 pt, `bgRaised`, `lineStrong` border, `headphones` in `text`). |
| "No takes yet" | body `.secondary` | `text2`. |
| Takes list | `List(.plain)` | System list kept, on `bg`, separators `line`, no row backgrounds (plain rows on paper, as today's plain list). |
| `SplitSessionRow` | Custom: whole row a `Button`, title `.primary`, detail footnote `.secondary`, `SentenceDots(light:)`, "Carry on" capsule in the tint on `secondarySystemFill` | Title Jakarta semibold `text`; detail `text2`; dots re-tokened (below); **"Carry on" becomes a small saffron capsule with ink text** (it is the row's call to action; the whole row stays the 44 pt+ target). |
| `SentenceDots` (light form, on the row) | `.green` saved, `.yellow` old words, `systemGray4` not recorded | Saved `mint`, old words `accent` (the camera's yellow is unreadable on paper), not recorded `lineStrong`. The dots are supplemental: the count is in the detail line and the VoiceOver label. |
| `UnfinishedTakeRow` | title, summary footnote, date footnote, `.bordered` "Keep" and destructive "Delete", `ProgressView` while keeping | Title semibold `text`, summary `text2`, date `text3`. **Keep: small primary** (the safe, wanted action). **Delete: small destructive** (outlined, `recOnLight` text and trash). Spinner system. |
| `TakeRow` | "Take 3" body, summary footnote, date footnote | "Take 3" Jakarta semibold `text`, summary `text2`, date `text3`. |
| Empty hint row (sessions only) | "No takes yet" + `SplitSessionCopy.emptyHint` subheadline `.secondary` | `text2`. |
| Dock | `.borderedProminent` "Record" (`record.circle`), `.bordered` "Split take" (`rectangle.split.3x1`), `.controlSize(.large)` | **Record: large primary, saffron, ink label and ink glyph. Split take: large secondary.** At accessibility sizes the two stack (Record on top) instead of squeezing. No red here (question 2). |
| Delete dialogs (take, unfinished take, Split take) | `.confirmationDialog` | System, unchanged. |

### 2.3 Permission primers (sheets)

| File / component | System today | Warm skin |
|---|---|---|
| `Features/Recording/PermissionPrimerView` (camera and microphone) | Sheet, `VStack`: title2 bold, body, privacy line `.secondary`, `.borderedProminent` "Allow camera and microphone", plain "Not yet"; switched-off state with "Open Settings", "Still works:" headline, two `checkmark` labels, "Not now" | Sheet on `bg`. Title Bricolage bold title2 `text`; body `text`; privacy promise `text2`. Allow / Open Settings: large primary. "Not yet" / "Not now": text button (tint, 44 pt). "Still works:" Jakarta semibold; the two checkmarks in `mintText` (a glyph in `mint` is 2.98 : 1 on paper and fails 3 : 1). |
| `Features/Review/PhotosPrimerView` | Same shape: "Keep a copy in Photos", "Allow adding to Photos", "Not yet"; "Adding to Photos is switched off", "Open Settings", "Not now" | Same treatment as above. |

### 2.4 The take page and its sheets (`Features/Review`)

| File / component | System today | Warm skin |
|---|---|---|
| `TakeView` bar | Inline "Take 3" or "Trim"; `Menu` with `ellipsis.circle` holding "Delete take"; in Trim, Cancel and Save, back button hidden | Bricolage inline title; the ellipsis and Cancel / Save in the tint (Save semibold). The menu itself stays system. |
| Page | `ScrollView` on the system background | `bg`. |
| `PlayerCard` | Custom over `AVPlayerLayer`: black until ready, white disc 56 pt with black play glyph, clock capsule white on black 55%, full screen button white on black 55% | Over media, so it keeps its dark overlays: they become tokens (`scrim` black 55%, `mediaControl` white 92%), the play glyph `accentInk`. Card corner `radiusMD` 16 as today. White on the 55% scrim stays at least 4.74 : 1 even over a white frame. |
| `FullScreenPlayer` | `AVPlayerViewController` | System, untouched. |
| Summary | "Take 3" headline, figures footnote `.secondary`, star button in the tint 44 pt | "Take 3" **Bricolage semibold** at headline (it names the page's subject); figures `text2`. Star: empty `star` in `accentText`; favourite `star.fill` in saffron with the `star` outline in `accentText` over it, so its edge stays 5.23 : 1 (saffron alone is 1.69 : 1). VoiceOver "Favorite" and its selected trait unchanged. |
| Stored line | "Stored only on this iPhone..." / "Saved to Photos..." footnote `.secondary` | `text2`. |
| Actions | `.borderedProminent` "Save to Photos", `.bordered` "Share", `.bordered` "Trim", note footnote | **Save to Photos: large primary. Share and Trim: large secondary.** Note `text2`. At accessibility sizes Save and Share stack. |
| Delete / Discard dialogs | `.confirmationDialog` | System, unchanged. |
| `SaveToPhotosView` (medium sheet) | States: primer, preparing (headline, linear `ProgressView`, plain Cancel), saving (headline, spinner), question (headline, `.borderedProminent` "Keep in Sayfie", footnote, destructive `.bordered` "Remove from Sayfie", footnote), failed (title2 bold, message, `.borderedProminent` OK) | Sheet on `bg`. Waiting titles Bricolage headline `text`; linear progress in the tint (`accentText` fill on the system track, 5.23 : 1 against paper); Cancel a text button. Question: the saved line Bricolage headline; **Keep in Sayfie large primary; Remove from Sayfie large destructive**; footnotes `text2`. Failed: Bricolage title2, message `text`, OK large primary. |
| `SharePrepareView` (medium sheet) | Same preparing and failed shapes | Same as above. |
| `ActivitySheet` | `UIActivityViewController` | System, untouched. |
| `TrimPanel` | Play button glyph in the tint 44 pt; stats caption `.secondary` and body medium monospaced; note footnote; `.bordered` "Reset" | Play glyph `accentText`. Stat labels caption `text2` (caption at 12 pt needs the stronger level); values Jakarta medium with tabular figures in `text`. Note `text2`. **Reset: small secondary.** |
| `TrimStrip` | Custom: frames on black, black 65% dimming, `accentColor` 3 pt selection border, white playhead, `accentColor` handles with a white grip, bubble white on `accentColor` | Strip and handles sit on a **`camBg` rounded well** (the media surface), so saffron handles and border read at 9.39 : 1 instead of 1.69 : 1 on paper. Handles and border `accent`; grip `accentInk`; bubble **`accentInk` on `accent`** (white on saffron would be 1.85 : 1). Playhead stays white. |

### 2.5 Listen (`Listen`)

| File / component | System today | Warm skin |
|---|---|---|
| `ListenView` bar | Inline "Listen"; toolbar "Voice" (`person.wave.2`) | Bricolage inline title; Voice in the tint. |
| Sentences | `ScrollView` of plain `Button`s, title2, read sentences `.secondary`, the spoken word on `accentColor` at 30% | Jakarta regular at title2 in `text`; read sentences `text2`; **the spoken word in `accentInk` on a full saffron highlight** (8.54 : 1; the brand's "the spoken word is saffron"). |
| Paused note | footnote `.secondary` | `text2`. |
| Finished | "Now say it in your own voice." headline + `.borderedProminent` Record | Line in **Bricolage** (encouragement); **Record large primary** (the screen's one primary while finished). |
| Dock | `VStack` on `.bar`: previous, play / pause (largeTitle), next as icon buttons in the tint; "Replay sentence" footnote; segmented `Picker` "Speed" | Solid `bgRaised` with a `line` top edge. **Play / pause: a 64 pt saffron disc with an ink glyph** (the primary). Previous and next: `text` glyphs, 44 pt. Replay: text button in the tint, 44 pt tall. **Speed: custom `SpeedControl`.** |
| Voice notice | `HStack` on `.thinMaterial` with a `Divider`: notice `.secondary`, semibold link | `bgTint` with a `line` top edge; notice `text2` (6.68 : 1); link `accentText` semibold (5.01 : 1). |
| `VoicePickerSheet` | `NavigationStack`, `Form`, rows as `Button`s (label, `QualityBadge`, subtitle, `checkmark` in the tint), section footer, `NavigationLink` "How to get Ava and Tom" with `arrow.down.circle`, Done | Form on `bg`, rows `bgRaised`; label `text`, subtitle `text2`; checkmark `accentText`; footer `text2`; link row label and icon in the tint; Done semibold tint. |
| `QualityBadge` | Capsule: natural on green 18% with primary text; basic on `.fill.tertiary` with secondary text | Natural: `mintSoft` with `mintText` (4.83 : 1). Basic: `bgSunken` with `text2` (6.21 : 1). |
| `VoiceGuideSheet` | `ScrollView`; header icon 44 pt in `Color.green` or `Color.accentColor`; title2 bold; message; bottom inset on `.bar` with `.borderedProminent` "Start listening" or "Got it" and plain "Keep the basic voice" | Sheet on `bg`. Header: icon disc (`speaker.wave.2.fill` in `accentText` on `accentSoft`; `checkmark.circle.fill` in `mintText` on `mintSoft` when ready). Title Bricolage bold title2. Bottom inset solid `bg` with a `line` edge; Start listening / Got it large primary; Keep the basic voice text button. |
| `VoiceGuideContent` status card | `secondarySystemBackground` card, `Divider`s, `checkmark.circle.fill` green or `arrow.down.circle` secondary, headline names, footnote lines | Card `bgRaised` with a `line` border, radius 12; icons `mintText` (ready) or `text2`; names Jakarta semibold `text`; lines and "Downloaded" / "Not yet" `text2`. |
| Wi-Fi note | footnote `.secondary` with `wifi` | `text2`. |
| Steps | number in white on a 24 pt tint circle | **Number `accentInk` on a saffron disc** (white on saffron fails; white on brown would pass but breaks the ink-on-saffron rule). |

### 2.6 Settings, failure screen, cover

| File / component | System today | Warm skin |
|---|---|---|
| `Features/Settings/SettingsView` | Large title "Settings", `Form`, one `Section` with header, footer and a `Picker` (default style in a Form, a pop-up menu) | Form on `bg`, row `bgRaised`; header and footer `text2` (the system header grey fails on paper); Picker label `text`, its value and chevrons in the tint; the pop-up menu itself stays system. |
| `App/StoreFailedView` | title2 bold, body, footnote `.secondary` error | `bg`; Bricolage bold title2 `text`; body `text` (reassurance, so no red); error `text2`. |
| `App/PrivacyCover` | `brandNight` fill, flat icon, white wordmark | Unchanged in look (record 0035); the colour comes from the token file. |

### 2.7 Outside the scope, but the global changes reach them

The cameras keep their chrome (records 0023, 0050, 0054, 0055). But these camera files read the app's tint today and would turn brown when `AccentColor` changes: `ThumbTutorial` (icons, stroke), `SplitTakeGuidance` ("Listening" label), `SplitTakeControls` (the Listen pill: **white text on the tint**), `JoiningOverlay` (progress), `TeleprompterTextView` (the word highlight through `UIColor.tintColor`), and the camera's light sheets (`RecordingSettingsSheet`, `SplitTakeSheets` with its `.borderedProminent` buttons and white step numbers on the tint, `SentenceEditorSheet`). Section 9, R1 and open question A say what to do.

---

## 3. System or custom, per component

The brief's rule: a system component stays where tint, background and font make it look right; custom only where it cannot be themed and the screen needs it. Result: **four new custom components**, the rest system or a token swap on a custom view that already exists.

| Component | Call | Why |
|---|---|---|
| `NavigationStack` and its bar | **System**, styled once with `UINavigationBarAppearance` (paper background, no shadow line, Bricolage titles, Jakarta bar buttons) | Back swipe, large-title collapse, VoiceOver headings and the iOS 26+ glass bar all come free. On iOS 26 and later the bar background is glass and partly ignores the appearance; titles and tint still apply. |
| Toolbar buttons, `Menu` label | **System**, tint `accentText` | They take the tint. |
| `Menu` pop-up (More, Settings picker) | **System, live with it** | Its list is a system surface (font, row colour, destructive red) that SwiftUI cannot style, like the keyboard. It appears for a second, and a custom pop-up would lose the system's VoiceOver, pointer and dismissal behaviour. |
| `.confirmationDialog` | **System, live with it** | Cannot be themed on iOS 18 beyond the window tint; destructive is system red (3.55 : 1 on white, an Apple surface we cannot change, the same as today). It is what users trust for "this deletes". A custom sheet would also undo the dialog fixes already earned (record 0056's alert-over-sheet lesson). |
| `.alert` | **System, live with it** | Same reasons. Its buttons follow `AccentColor`, which is why that asset becomes `accentText`. |
| `.swipeActions` Delete | **System** | Red with white is the iOS delete gesture; it appears only mid-gesture. |
| List edit mode | **Not used any more** | Its only user, the Parts tab's Move mode, went with record 0057. Nothing to decide. |
| `List`, `Form` | **System**, `scrollContentBackground(.hidden)`, `listRowBackground`, `listRowSeparatorTint` | They theme cleanly and carry swipe actions, Dynamic Type row heights and VoiceOver rotor. |
| Sheets | **System**, `presentationBackground(bg)` | Detents and dismissal are behaviour already tuned (Save to Photos' `interactiveDismissDisabled`). |
| `TextField`, `TextEditor` | **System**, font, colours, `prompt:` in `text3` | Fully themeable. |
| `ProgressView` | **System**, tint | The linear bar takes the tint; the spinner stays grey. |
| `ShareLink`, `UIActivityViewController`, `AVPlayerViewController`, permission alerts | **System, untouched** | System surfaces with their own look. |
| `.borderedProminent`, `.bordered` | **Replace: custom `SayfieButtonStyle`** (primary, secondary, destructive; large 52 pt and small 44 pt; icon-only round variant) | On iOS 18 the prominent label is white, which fails on saffron (1.85 : 1), and `.bordered` draws its label in the tint, which fails as saffron text. On iOS 26+ both turn into Liquid Glass shapes, so the same button would look different on the XR and the iPhone 13. A custom style looks the same on both and is the prototype's `LipButtonStyle` already. |
| Plain `Button` used as a link ("Not yet", "New script" in the empty state, "Keep the basic voice", Cancel in sheets, "Replay sentence") | **Replace: custom `TextButtonStyle`** (tint colour, Jakarta semibold, minimum 44 pt tall) | A plain button in a `VStack` is only as tall as its text (about 22 pt). The style guarantees the 44 pt target. |
| Segmented `Picker` (Listen speed) | **Replace: custom `SpeedControl`** (three options, a raised pill inside a sunken track, 44 pt tall) | On iOS 18 its selected segment ignores SwiftUI tint and font; only `UISegmentedControl.appearance()` reaches it, which is global and would also restyle the Split take camera's own speed picker. The prototype has the component. |
| `ContentUnavailableView` | **Replace: custom `EmptyState`** (icon disc, title, message, actions), used in four places | Its title and description styling is the system's own; the Projects empty state is the first screen of the product and must carry Bricolage and saffron. The three "This ... was deleted" states use the same view for consistency. |
| Existing custom views: `SplitSessionRow`, `SentenceDots` (light), `QualityBadge`, step numbers, status card, `PlayerCard`, `TrimStrip`, favourite star | **Token swap only** | Already custom; they change colours and fonts, not shape. |

What I would not build: a custom navigation bar, custom dialogs, a custom menu, custom list rows with their own swipe, or a toast. None is needed for the skin, and each would cost behaviour the system gives today.

---

## 4. Token map

All values are the prototype's `Theme.swift`, which matches `tokens.css` and [[brand]]. No new colours. Names are the prototype's.

**Where tokens live (recommendation):** colour sets in the asset catalog (one per token, "Any" appearance only in release 1, plus a High Contrast appearance where listed), read through `Theme` in one Swift file. That keeps "no hex outside the token file" (the catalog is the token file), and makes dark mode a data change (section 8). `Color(hex:)` literals in Swift would need a code change per token later.

### Ground and text

| Token | Hex | Role | Where |
|---|---|---|---|
| `bg` | #F7F4ED | Page, sheets, editors, the Takes list | Every screen and sheet background |
| `bgRaised` | #FFFCF5 | Raised surfaces | Projects rows, Form rows, status card, Listen dock, secondary button face, `SpeedControl` selected pill |
| `bgSunken` | #ECE7DC | Recessed surfaces | `SpeedControl` track, Basic badge, `EmptyState` disc for neutral states |
| `bgTint` | #FAEEDA | Warm notice band | Listen voice notice |
| `line` | #E4DECE | Hairlines and card borders | List separators, dividers, dock and notice top edges, status card border |
| `lineStrong` | #CEC6B3 | Outlines of pressable things | Secondary and destructive button borders, the round Listen button, unrecorded sentence dots |
| `text` | #33302A | Content, titles, button labels on paper | Everywhere text is the point |
| `text2` | #57534A | Supporting lines | Every former `.secondary` footnote, captions, form headers and footers |
| `text3` | #6F6A5F | Quietest metadata, placeholders | Dates on rows, text field and editor placeholders. Never on `bgSunken` (4.36 : 1) |

High Contrast appearance: `text3` takes `text2`'s value, `line` takes `lineStrong`'s value. No new hex.

### Accent (saffron)

| Token | Hex | Role | Where |
|---|---|---|---|
| `accent` | #F0B449 | Fills of what can be pressed, and the good bits | Primary button face, "Carry on" capsule, step discs, Listen play disc, spoken-word highlight, favourite star fill, trim handles and border, old-words dot on the row. Same value as `RecordAgain`; High Contrast #FFC766 as that asset already has |
| `accentDark` | #D0913A | The lip and pressed edge of a saffron fill | Primary button's 2 pt lip (prototype) |
| `accentText` | #8A5D12 | Saffron as text or thin marks on paper; **the app's tint** | `AccentColor` asset, toolbar items, text buttons, links, checkmarks, caret, progress fill, empty star, Trim play glyph |
| `accentSoft` | #FBEACD | Soft saffron surface | Icon discs on the voice guide and the empty state |
| `accentInk` | #2E2008 | Text and glyphs on saffron | Primary button labels, "Carry on", step numbers, the spoken word, play glyphs |

`SpeedControl` uses no saffron: its selected option is a raised `bgRaised` pill with `text`, the prototype's form, because the speed is a setting, not a press-to-act. The prototype's `sunny*` aliases (`sunnySoft` #FDF0D9 duplicates `accentSoft`) are not carried over.

### Status colours

| Token | Hex | Role | Where |
|---|---|---|---|
| `mint` | #43A213 | Done, as a fill or a dot | Recorded sentence dots |
| `mintText` | #2E7A0C | Done, as text or a glyph on paper | Natural badge text, ready-voice icons, "Still works" checkmarks |
| `mintSoft` | #EAF7E0 | Done, as a surface | Natural badge, ready icon disc |
| `rec` | #E1573A | Recording (camera only) | Not used on paper screens in this round |
| `recOnLight` | #B53F27 | Destructive or lost-work text on paper | Destructive button label and icon, "Draft not saved" |
| `recSoft` | #FBE8E2 | Reserved | Not needed in this round; keep it out of the file until a screen uses it |
| `sky*` | | | **Not used.** One accent is enough; Listen stays saffron-and-ink like the rest |

### Media, brand and depth

| Token | Value | Where |
|---|---|---|
| `camBg` | #1A1A1A | The trim strip's well (and the cameras, later) |
| `scrim` | black 55% | Player card clock pill and full screen button |
| `mediaControl` | white 92% | Player card play disc |
| `trimDim` | black 65% | Trimmed-away frames |
| `brandNight` | #1D1910 | Privacy cover |
| `shadow`, `shadowSoft` | black 10%, 6% | The lip's soft shadow (prototype) |
| Radii | 8, 12, 16, 20, 26 | 16 for cards and large buttons, 12 for small buttons and the status card, 26 for sheet corners |

---

## 5. Typography plan

Two bundled OFL families, the prototype's files: **Bricolage Grotesque** (variable: weight 200 to 800, optical size 12 to 96, width 75 to 100; 408 KB) and **Plus Jakarta Sans** (variable: weight 200 to 800; 177 KB). Both have tabular figures (CoreText reports "Monospaced Numbers"), so `.monospacedDigit()` keeps the clocks steady.

**Dynamic Type:** every font is `Font.custom(_:size:relativeTo:)`, so it scales with the text style exactly as today's system styles do, up to the AX sizes. No fixed sizes (the prototype's `.ui(17)` did not scale; that is a hole not to copy). The navigation bar fonts go through `UIFontMetrics(forTextStyle:).scaledFont(for:)`.

**Bricolage is for titles and encouragement only**: anything that names a screen, a sheet or the page's subject, and the one encouraging line. Labels inside rows and controls are Jakarta, even when bold.

| Today's style | Where it is used | Family, weight | Size (default) | `relativeTo` |
|---|---|---|---|---|
| Large title (nav) | Projects, the script's title on Takes, Settings | Bricolage Bold | 34 | `.largeTitle` |
| Inline title (nav) | New script, Script, Take 3, Trim, Listen, Voice | Bricolage SemiBold | 17 | `.headline` |
| `.title2.bold()` | Primer titles, Couldn't save to Photos, voice guide title, store failure | Bricolage Bold | 22 | `.title2` |
| `.title2` (field) | Script title field | Bricolage SemiBold | 22 | `.title2` |
| `.title2` (reading) | Listen sentences | Jakarta Regular, line spacing 6 | 22 | `.title2` |
| `.headline` as a title | "Take 3" on the take page, "Now say it in your own voice.", "Preparing the 1080p copy...", "Saving to Photos...", the saved line, "Couldn't prepare the video" | Bricolage SemiBold | 17 | `.headline` |
| `.headline` as a label | "Still works:", voice names in the status card | Jakarta SemiBold | 17 | `.headline` |
| `.body` | Body copy, row titles (row titles SemiBold), editor text | Jakarta Regular / SemiBold | 17 | `.body` |
| Button, large | Primary, secondary, destructive | Jakarta Bold | 17 | `.body` |
| Button, small and text | Keep / Delete on the unfinished row, Reset, text buttons | Jakarta SemiBold | 15 (text buttons 17) | `.subheadline` (`.body`) |
| `.subheadline` | Empty hint, voice subtitles, "Carry on" (SemiBold) | Jakarta Regular / SemiBold | 15 | `.subheadline` |
| `.footnote` | Every supporting line | Jakarta Regular (step numbers Bold) | 13 | `.footnote` |
| `.caption` | Trim stat labels, quality badge (SemiBold), player clock (SemiBold, tabular) | Jakarta | 12 | `.caption` |
| `.body.weight(.medium).monospacedDigit()` | Trim values | Jakarta Medium, tabular | 17 | `.body` |

Rules for the engineer:

- **One API, no raw sizes in views:** for example `.font(.ui(.footnote))` and `.font(.display(.title2))`, each mapping to the row above. The root view sets `.font(.ui(.body))`, so unstyled `Text` is already Jakarta.
- **Bold Text** (Settings > Accessibility): system fonts get heavier on their own, custom fonts do not. Read `legibilityWeight` and step each weight up once (Regular to SemiBold, SemiBold to Bold).
- **Variable weights:** select weights through the font descriptor (as the prototype's `AppFonts` does) or the named instances, and check on the XR that SemiBold and Bold really render as such before the screens are reskinned.
- **Larger text breaks lines sooner.** Jakarta is wider than SF at the same size. The pairs that sit side by side (Takes dock, Save to Photos and Share, Trim's three stats) need an accessibility-size layout (stack, as `SplitSessionRow` already does with `isAccessibilitySize`).
- The teleprompter's typefaces (TEL-4) are not in this round.

---

## 6. Contrast table

WCAG AA: 4.5 : 1 for text, 3 : 1 for large text (18 pt, or 14 pt bold) and for graphics a user needs to see. "Pass" is for normal-size text unless said.

### Text on surfaces used in the skin

| Text | On | Ratio | Result | Used for |
|---|---|---|---|---|
| `text` #33302A | `bg` #F7F4ED | 11.97 | Pass | Content, titles |
| `text` | `bgRaised` #FFFCF5 | 12.83 | Pass | Rows, cards, secondary button labels |
| `text` | `bgSunken` #ECE7DC | 10.66 | Pass | `SpeedControl` option labels |
| `text` | `bgTint` #FAEEDA | 11.46 | Pass | |
| `text` | `accentSoft` #FBEACD | 11.12 | Pass | |
| `text` | `mintSoft` #EAF7E0 | 11.82 | Pass | |
| `text2` #57534A | `bg` | 6.97 | Pass | Supporting lines |
| `text2` | `bgRaised` | 7.48 | Pass | Row subtitles, form footer |
| `text2` | `bgSunken` | 6.21 | Pass | Basic badge |
| `text2` | `bgTint` | 6.68 | Pass | Voice notice |
| `text2` | `accentSoft` | 6.48 | Pass | |
| `text2` | `mintSoft` | 6.89 | Pass | |
| `text3` #6F6A5F | `bg` | 4.90 | Pass | Dates, placeholders |
| `text3` | `bgRaised` | 5.25 | Pass | Dates on raised rows |
| `text3` | white | 5.38 | Pass | |
| `text3` | `bgTint` | 4.69 | Pass, narrow | Avoid |
| `text3` | `accentSoft` | 4.55 | Pass, narrow | Avoid |
| `text3` | `bgSunken` | **4.36** | **Fail** | **Never** |
| `accentText` #8A5D12 | `bg` | 5.23 | Pass | Tint: toolbar, links, text buttons |
| `accentText` | `bgRaised` | 5.61 | Pass | Checkmarks in rows |
| `accentText` | `bgTint` | 5.01 | Pass | Voice notice link |
| `accentText` | `accentSoft` | 4.86 | Pass | Icon disc glyph |
| `accentText` | `bgSunken` | 4.66 | Pass | |
| `accentText` | white | 5.75 | Pass | |
| `accentText` | #F2F2F7 (system dialog grey) | 5.15 | Pass | Alert and dialog buttons through `AccentColor` |
| `accentInk` #2E2008 | `accent` #F0B449 | 8.54 | Pass | Primary labels, "Carry on", step numbers, spoken word |
| `accentInk` | `accentSoft` | 13.39 | Pass | |
| `accentInk` | white 92% disc | 15.83 | Pass | Player play glyph |
| `mintText` #2E7A0C | `bg` | 4.90 | Pass | Checkmarks |
| `mintText` | `bgRaised` | 5.25 | Pass | Ready icons in the status card |
| `mintText` | `mintSoft` | 4.83 | Pass | Natural badge |
| `recOnLight` #B53F27 | `bg` | 5.16 | Pass | "Draft not saved", destructive labels |
| `recOnLight` | `bgRaised` | 5.53 | Pass | Destructive button face |
| white | `scrim` over a white frame (worst case) | 4.74 | Pass | Player clock, full screen icon |
| white | `brandNight` | 17.52 | Pass | Privacy cover |

### Pairs that fail and are therefore forbidden

| Pair | Ratio | Why it matters |
|---|---|---|
| white on `accent` | 1.85 | Today's `.borderedProminent`, trim bubble and step numbers would do this the moment the accent turns saffron. Ink only. |
| `accent` as text on `bg` | 1.69 | Saffron is never text or a thin line on paper. |
| `accentDark` on `bg` | 2.45 | Not a text colour either; only the lip. |
| system placeholder on `bg` | 1.71 | Use `prompt:` in `text3`. |
| system `.secondary` on `bg` | 3.30 (3.44 on white today) | Every `.secondary` becomes `text2` or `text3`. |
| `text3` on `bgSunken` | 4.36 | See above. |

### Graphics (3 : 1 when a user needs them)

| Graphic | On | Ratio | Call |
|---|---|---|---|
| `accent` handles and border | `camBg` | 9.39 | Pass: the trim strip sits on the dark well |
| `accent` handles | `bg` | 1.69 | Why the well exists |
| `mint` glyph | `bg` | 2.98 | Fail: glyphs use `mintText` |
| `mint` dot | `lineStrong` | 1.93 | The dots are supplemental (count in text and VoiceOver) |
| `accentText` star outline | `bg` | 5.23 | Pass: carries the favourite's edge |
| `accentText` progress fill | `bg` | 5.23 | Pass |
| `lineStrong` button border | `bg` | 1.55 | Buttons are identified by their label, which WCAG accepts; the border is decoration |
| `accent` primary face | `bg` | 1.69 | Same: the ink label (8.54) identifies it; the lip in `accentDark` adds edge |

---

## 7. States to draw in the skin (empty, loading, error, disabled)

The ui-designer's five screens show the happy path; these states exist in the code and the spec should cover each in one line.

| Screen | Empty | Loading | Error | Disabled |
|---|---|---|---|---|
| Projects | `EmptyState`: "No projects yet" + two actions | (none: SwiftData is local) | "Couldn't save" alert (system) | |
| New script / Script | Placeholders in `text3` | | "Draft not saved" in `recOnLight`; "Couldn't save" alert; "This script was deleted" `EmptyState` | Save greyed by the system |
| Takes | "No takes yet"; with Split takes only, the empty hint row | Unfinished row's spinner while keeping, both its buttons at 40% | "Couldn't save" alert; "This script was deleted" | |
| Take page | | Card black until the first frame; full screen button disabled until loaded; filmstrip frames arriving one by one on the dark well | "This take was deleted"; "Couldn't save" alert | Trim's Save until a change; Reset while whole; Trim play until loaded |
| Save to Photos | | "Preparing the 1080p copy..." with progress and Cancel; "Saving to Photos..." spinner (swipe-down locked) | "Couldn't save to Photos" + message + OK | |
| Share | | "Preparing the 1080p copy..." | "Couldn't prepare the video" + message + OK | |
| Listen | (a script always has a sentence) | Voice downloads: the notice line, the guide follows them live | Paused notes ("Paused: a call came in.", "Paused: the headphones went away.") in `text2`, not red: nothing is lost | |
| Primers | | | Switched-off state with Open Settings | |
| Settings | | | | |
| App | | | `StoreFailedView` | |

Disabled custom buttons: 40% opacity of the whole button (prototype), exempt from contrast, and never the only cue (the reason sits next to it, as today).

---

## 8. Wireframes (token placement, not layout changes)

Takes page, default text size:

```
+------------------------------------------+  bg
| < Projects                       Script  |  tint accentText
| My First Video                           |  Bricolage Bold 34, text
|                                          |
| 112 words · 50 sec to read aloud   (( )) |  text2 · round secondary: bgRaised, lineStrong, headphones text
|------------------------------------------|  line
| Split take in progress      [Carry on]   |  text semibold · accent capsule, accentInk
| 3 of 7 sentences · today                 |  text2
| === === === --- --- --- ---              |  mint / lineStrong (old words: accent)
|------------------------------------------|
| Unfinished take            12 Oct 09:41  |  text · text3
| 1 min 5 sec · 48 MB · 1080p              |  text2
| [ Keep ] [ Delete ]                      |  small primary · small destructive (recOnLight on bgRaised)
|------------------------------------------|
| Take 2                     14 Oct 18:02 >|  text · text3
| 2 min 14 sec · 128 MB · 1080p            |  text2
|------------------------------------------|
|                                          |
| [ (o) Record       ] [ Split take       ]|  large primary accent/accentInk · large secondary
+------------------------------------------+
```

Take page, default text size:

```
+------------------------------------------+  bg
| < My First Video     Take 2      (...)   |  Bricolage SemiBold 17 · tint
| +--------------------------------------+ |
| |                                  [<>]| |  scrim + white
| |               ( > )                  | |  mediaControl disc, accentInk glyph
| | [0:00]                               | |  scrim + white, tabular
| +--------------------------------------+ |  radius 16
| Take 2                              (*)  |  Bricolage SemiBold · star accentText / accent fill
| 2 min 14 sec · 128 MB · 1080p            |  text2
| Stored only on this iPhone. Saving to    |  text2
| Photos keeps a copy.                     |
| [ Save to Photos ] [ Share ]             |  large primary · large secondary
| [ Trim ]                                 |  large secondary
| Saves a 1080p copy. The take stays in    |  text2
| full quality in Sayfie.                  |
+------------------------------------------+
```

Listen dock:

```
|------------------------------------------|  line
| (|<)        (( >|| ))         (>|)        |  text glyphs 44 pt · 64 pt accent disc, accentInk glyph
| Replay sentence        [0.75x|(0.9x)|1x] |  text button tint · SpeedControl: bgSunken track, bgRaised pill, text
+------------------------------------------+  bgRaised
```

---

## 9. Copy

**No copy changes in this round** (decision 2). The ui-designer draws the strings exactly as the app has them; the ones on the five drawn screens, for reference:

- **Projects:** "Projects"; toolbar "New script", "Settings" (icons). Empty: "No projects yet", "Bring your own words, or try the sample script and record your first video in a minute.", "Try the sample script", "New script". Row: the title, "1 min 10 sec to read aloud", "1 Split take in progress", "1 unfinished take", "Draft". Delete: "Delete \"My First Video\"?", "This deletes the script and its 3 takes (182 MB).", "Delete project".
- **Takes:** the script's title; "Script"; "112 words · 50 sec to read aloud"; Listen (icon, label "Listen"); "Split take in progress", "3 of 7 sentences · today", "Carry on"; "Unfinished take", "Keep", "Delete"; "Take 2", "2 min 14 sec · 128 MB · 1080p"; "No takes yet", "Carry on, then tap Finish to make your first take."; "Record", "Split take".
- **Take page:** "Take 2"; "Stored only on this iPhone. Saving to Photos keeps a copy." or "Saved to Photos. The take stays in Sayfie too."; "Save to Photos", "Share", "Trim"; "Saves a 1080p copy. The take stays in full quality in Sayfie." or "Saves and shares in 1080p."; More menu "Delete take". Trim: "Trim", "Cancel", "Save", "Starts at", "Length", "Ends at", "Your original take stays whole. Save keeps the trim; Reset gives the whole take back.", "Reset". Save sheet: "Preparing the 1080p copy...", "Cancel", "Saving to Photos...", "Saved to Photos in 1080p. Pro saves in higher quality.", "Keep in Sayfie", "Recommended: the full-quality take stays here for trims and new saves.", "Remove from Sayfie", "Removes the take from Sayfie and frees 128 MB. Only the 1080p video in Photos stays.", "Couldn't save to Photos", "OK".
- **Settings:** "Settings"; "After saving to Photos"; "Keep the take in Sayfie" with "Always", "Ask each time", "Never"; "Keeping the take means trims and new saves still start from the full-quality video."
- **Listen:** "Listen"; "Voice"; the script's sentences; "Replay sentence"; "0.75x", "0.9x", "1x"; finished "Now say it in your own voice." and "Record"; notice "Samantha reads until you download Ava." with "How to get Ava".

The app writes the ellipsis as one character ("…"); keep it. New accessibility text for the one new interactive component: `SpeedControl` reads as a group labelled "Speed", each option a button "0.75x" / "0.9x" / "1x" with the Selected trait on the current one (what the segmented control says today).

---

## 10. Dark mode (later round, decided now in the token choice)

Every colour above is a semantic token in the asset catalog, so dark mode is a second appearance on the same names, not a refactor. What it would need: a warm dark ground (the website's night band #1F1C18 is the natural `bg`, with `bgRaised` lighter and `bgSunken` darker, the reverse of light), the text ramp inverted with `text3` checked against `bgSunken` again; `accent` stays saffron as a fill with `accentInk` on it (the one pair that works in both); `accentText` becomes saffron itself (9.39 : 1 on #1A1A1A), which is why the tint is a token and not a literal; `mintText` and `recOnLight` swap to the lighter `mint` and `rec`; the lip's shadows give way to borders; `scrim`, `camBg` and the cover do not change. Then `.preferredColorScheme(.light)` goes, so system sheets, dialogs and menus follow the phone. Two traps to plan for: the cameras' light sheets must then decide whether they follow the phone or the camera (the prototype's `SheetPalette` answered that), and every screenshot test doubles.

---

## 11. Risks

| # | Risk | Severity | Mitigation |
|---|---|---|---|
| R1 | **The new global tint reaches the cameras.** Several camera places read the tint today (section 2.7), including the Listen pill's white text on the tint and the teleprompter highlight through `UIColor.tintColor`. With `AccentColor` brown, they turn brown on dark (3.03 : 1). | High | Step 1 of the build pins the camera's tint explicitly (open question A), and a simulator screenshot of both cameras before and after proves nothing moved. |
| R2 | **Two system looks.** The XR runs iOS 18; the iPhone 13 runs iOS 27 with Liquid Glass: bars, toolbar buttons, menus, dialogs and segmented controls differ. | High | Design and spec against iOS 18 (the convention), walk every screen on both phones. Custom buttons and `SpeedControl` look the same on both, which is part of why they are custom. |
| R3 | **Larger text wraps sooner in Jakarta.** Side-by-side buttons and Trim's three stats can squeeze at XXXL and AX sizes. | Medium | Accessibility-size stacking for the three pairs named in section 5; check AX3 and AX5 in the simulator on Projects, Takes, the take page and Listen. |
| R4 | **Custom fonts ignore Bold Text** and can pick the wrong variable weight. | Medium | `legibilityWeight` step-up; a weight check on the XR before the screens. |
| R5 | **Contrast regressions hide in leftovers**: any `.secondary`, `.tertiary`, `.bar`, `Color.green` or `.borderedProminent` left behind. | Medium | `AccentColor` brown keeps leftovers AA; a lint rule or a grep in review for those names in the in-scope folders. |
| R6 | **Brand red versus iOS destructive red.** System dialogs and swipe actions keep system red; on-page destructive uses `recOnLight`. Two reds outside the camera. | Low | Accepted: both say "deletes", which users read from iOS, and neither appears next to a record control. |
| R7 | **Scope creep.** Four custom components are the whole list; the cameras' own light sheets are tempting to add. | Medium | The engineer builds what section 3 names. Anything else is its own round (open question B). |
| R8 | **Test churn.** UI tests find elements by label and identifier, not colour or font, so they should hold; a custom `SpeedControl` changes the element type from a segmented control to buttons. | Low | `SayfieUITests/ListenFlowTests.swift` queries `app.segmentedControls.buttons["0.9x"]` (four lines); it moves to `app.buttons` with the Selected trait in round C. |

---

## 12. Build order

Three rounds, one concept each, after the foundation proves the cameras did not move.

1. **Foundation (round A, first half):** the colour sets and `Theme`, the fonts and the `.ui` / `.display` API with `relativeTo`, `AccentColor` to `accentText`, the navigation bar appearance, the camera tint pin, and the four custom components with their previews. Check: camera screenshots unchanged; a preview board of the components at default and AX sizes.
2. **The first-run path (round A, second half): Projects (empty and list), New script, Script, the camera primer.** This is what a new user sees in the first minute (empty state, sample script, its Takes page next), so it carries the brand first.
3. **Takes and the take page (round B): Takes with its rows and dock, the take page, Save to Photos, Share, the Photos primer, Trim.** The screens used most after a recording.
4. **Listen, Settings and the rest (round C): Listen, the voice picker and guide, Settings, the store failure, the cover token.** Lower traffic and the one custom control (`SpeedControl`).
5. A whole-app walk on the XR (iOS 18) and the iPhone 13 (iOS 27), at the default size and AX5, with Bold Text and Increase Contrast on once.

---

## 13. Answers to the brief's open questions

**1. Primary buttons: saffron with ink (prototype), or dark ink with paper text (website)?** Saffron with ink, and I agree with the brief. The app and the website are different surfaces: the website is read, so its one dark button is a strong stop in a page of text and images, with saffron kept for highlights. The app is pressed, so the colour of "press here" should be the brand colour, the same one that already means "Record again" in the camera (record 0055), and Appendix B decided "saffron as the accent, dark ink on it" for the app. A dark-ink primary would also be the same colour as the app's text and titles, so the one action would look like a heading block. Contrast is not the difference: ink on saffron is 8.54 : 1, paper on ink 12.83 : 1, both pass easily. Confidence: high.

**2. The Takes page's Record next to recording red, and the Split take choice.** There is no red on the Takes page. The Record button there opens the camera; it does not record, so it is a saffron primary with an ink `record.circle` glyph, and Split take beside it is a large secondary (raised paper, strong outline, ink). Red starts when the camera is up, where it marks the record control and the recording state, and the camera never shows red and saffron side by side either: its one main button is red Record or saffron Record again (record 0055). Keeping red off the paper screens is what keeps "red means a file is being written" true. If the founder later wants Record and Split take as equals (as SAYFIE.md's Record choice once described), both become secondary and the page has no primary; I would not do that, since one clear first action helps a nervous first-time user. Confidence: high on no red, medium on Record staying the primary.

**3. Which system components cannot be themed on iOS 18, and live with them or replace?**

| Component | Themeable on iOS 18? | Call |
|---|---|---|
| Segmented control | Not from SwiftUI (selected segment and font ignore tint; only a global UIKit appearance) | Replace on Listen with `SpeedControl`; the camera's stays as built |
| `Menu` pop-up | Label yes, pop-up no | Live with it |
| Confirmation dialogs | Button colour only, through the window tint | Live with it |
| Alerts | Button colour only, through the window tint | Live with it |
| List edit mode | Not used since record 0057 | Nothing to decide |
| `.borderedProminent` / `.bordered` | Colour yes, but white label on saffron fails and the look changes on iOS 26 | Replace with `SayfieButtonStyle` |
| `ContentUnavailableView` | Partly | Replace with `EmptyState` |
| Swipe actions | Colour yes | Live with system red |

Confidence: high on the calls; medium on the exact iOS 18 limits of the segmented control and `ContentUnavailableView` styling, which the engineer confirms in the foundation round with a preview before writing the custom ones.

**4. Fonts: bundle, or SF with warm colours?** Bundle both, as decided on 2026-09-30. The cost is smaller than the brief thought: the prototype's two variable files are **585 KB together** (Bricolage 408 KB, Jakarta 177 KB), not about 1 MB, and both scale with Dynamic Type through `relativeTo` and have tabular figures. The gain is that the app reads as the same product as the website and the App Store pictures; colour alone gets an iOS app half way, and Bricolage in the titles is most of the personality. The real work is not the binary but three checks (variable weights, Bold Text, wrapping at AX sizes), all in the foundation round. The honest alternative is Bricolage for titles and SF for body: SF is tuned for small sizes on iPhone and comes with Bold Text for free, which matters for a reader of English as a second language. I would still pick Jakarta for body, because its open, round letters are friendly at 13 to 17 pt and it is what the website and the screenshots use; if the XR walk shows footnotes reading worse than SF, falling back to SF body is a one-line change in the font API. Confidence: medium-high.

---

## 14. Open questions for Gilfoyle

- **A. The cameras' tint in this round.** The global tint change reaches several camera places (section 2.7). Option 1 (my recommendation for this round): pin both cameras to today's system blue at their roots, so nothing in the camera moves and no camera walk is needed; then a small follow-up round turns the camera's accent to saffron with ink where text sits on it (the Listen pill, the explainer's step numbers), which Appendix B implies. Option 2: do saffron in the cameras now, which touches camera files and needs the camera walks this round.
- **B. The cameras' light sheets** (the gear sheet, the saved and Finish sheets, the explainer, the sentence editor) are paper surfaces. With `AccentColor` brown they stay AA but look half warm (system font, brown `.borderedProminent`). Include them in round C, or a later round?
- **C. Destructive on the page:** outlined with `recOnLight` text (my call), or the prototype's filled `recOnLight` with white (5.67 : 1)? Filled red buttons read as record controls to me; outlined keeps red quiet.
- **D. Old-words dot on paper:** saffron (the prototype's choice, my call) or another token. The camera's yellow is unreadable on paper, and no warning colour exists in the tokens by design.
