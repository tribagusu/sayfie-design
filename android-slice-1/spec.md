Android differences for slice 1 (Projects, New script, Script, the Takes shell): the look of every place where Android cannot copy iOS one to one, in dp, sp and Android 0011 token names, with mockups in `exports/`.

# Slice 1 on Android: the visual differences

Related: [[ux]] (ux-designer, same folder: behaviour, TalkBack, focus), [[brand]], `sayfie-android/docs/decisions/0011-navigation-back-and-the-dark-theme.md`, `0018-slice-1-scripts.md`, `docs/reviews/android-builder-dry-run-2026-12-10.md` (findings D9, D10, D12, B10, B13, B14), `design/confirm-panel/spec.md`, `design/projects-dark/spec.md`, `design/select-delete/spec.md`, `design/takes-dark/spec.md`.

**How to read this.**

- **The reference is the iOS code** (`sayfie-app/Sayfie/`, `Components/` and `Features/`). Where an iOS spec and the code differ, the code was followed. The biggest case: `design/projects-dark/spec.md` gives radius 4 and a "+" in the bar; the code has radius 8 and the floating "New script".
- **What iOS does is the default.** A size, colour or word not named here is the iOS code's value, with pt read as dp and a text style read as the 0011 style of the same name in sp.
- **0011 and 0018 are not decided again.** The tokens and the type scale are 0011's, unchanged.
- **One new token: `black` = #000000.** It is the page, every bar and the dock. iOS uses `Color.black` directly; 0011's table has no name for it. It is the only new hex in this document.
- **Units.** dp for sizes, sp for text. "Target" is the touch area, "glyph" the drawn icon.
- **No Kotlin.** Compose and Material 3 names are used only to say which slot or component is meant.

## The mockups

All 412 x 915 dp at 2x (1.0 font scale) unless named. Status bar 32 dp, gesture navigation 24 dp, a Gboard dark stand-in for the keyboard. The three real fonts are loaded from `sayfie-app/Sayfie/Resources/Fonts/`. Built by `mockup/build.mjs` from `mockup/style.css` and the Material Symbols paths in `mockup/icons/`; run `node /Users/agent/biz/sayfie/design/android-slice-1/mockup/build.mjs` to render again.

| File | Shows |
|---|---|
| `exports/01-projects-empty.png` | Projects, no projects: the empty state and the floating New script |
| `exports/02-projects-cards.png` | Projects with five cards, the large bar expanded, the Select row |
| `exports/03-projects-select-two-picked.png` | Select mode, two picked, the Delete dock |
| `exports/04-projects-more-menu.png` | The More menu open on the second card, its button's ripple |
| `exports/05-projects-confirm-delete.png` | The delete confirmation (bottom sheet) |
| `exports/06-new-script-keyboard.png` | New script typing in the body: compact footer above the keyboard |
| `exports/06b-new-script-opened.png` | New script just opened: placeholder, caret in the title, Save disabled |
| `exports/07-script-full-footer.png` | Script, no keyboard, the full footer with Share |
| `exports/08-script-draft-band.png` | Script with the draft band (stale line) and "Draft not saved" |
| `exports/08b-script-discard-dialog.png` | The "Discard your changes?" alert dialog |
| `exports/09-takes-shell.png` | The Takes shell |
| `exports/10-projects-font-scale-2.png` | Projects at font scale 2.0: the stacked card, the docked New script |
| `exports/10b-script-font-scale-2.png` | Script at font scale 2.0: the band stacked, the footer capped |
| `exports/11-projects-840dp.png` | Projects at 840 x 900 dp: the 600 dp column |
| `exports/11b-confirm-840dp.png` | The confirmation at 840 dp: the sheet as wide as the column |
| `exports/12-icons.png` | Every icon of the slice, SF Symbol beside its Material Symbol |

---

## 1. Top bars

Four screens, two bar shapes. All bars are edge to edge: the bar's `black` container is drawn under the status bar, and the status bar itself is transparent with light icons (B14). The navigation bar is transparent too; content scrolls under it and the bottom controls add its inset.

### Projects: a large bar that collapses (0018 decision 18)

| Part | Value |
|---|---|
| Component | M3 large top app bar, scroll behaviour "exit until collapsed" |
| Height | Collapsed 64 dp. Expanded 112 dp (a 64 dp row plus the title block) at font scale 1.0; the title block grows with its measured lines, so nothing clips at any font scale |
| Container | `black` in both states (M3's scrolled colour is forced to `black` too, no tonal tint) |
| Expanded title | "Projects", `largeTitle` (Bricolage bold 34 sp), `camText`, start at 20 dp, 12 dp under its last line |
| Collapsed title | `bar` (Bricolage semibold 18 sp), `camText`, start-aligned at 20 dp, one line |
| Bottom edge | Nothing at rest. A 1 dp `camLine` hairline once content scrolls under the bar (iOS's shadow line) |
| Actions | None in slice 1 (the gear comes with Settings) |
| Navigation icon | None (the root) |

The Select row is not part of the bar. It is the list's sticky header (0018 decision 18): 48 dp tall (iOS 44, raised to Android's minimum), `black`, side padding 20 dp, the count at the start and "Select"/"Cancel" at the end. It sticks under the collapsed bar.

### Takes: the same large bar, with Back and "Script"

| Part | Value |
|---|---|
| Navigation icon | `arrow_back`, 24 dp, `camText`, in a 48 dp target at 4 dp from the start edge (the glyph sits at x 16) |
| Expanded title | The script's title, `largeTitle`, `camText`, at 20 dp. It wraps; the block grows (ux.md section 8: only the collapsed title may be cut) |
| Collapsed title | `bar` 18 sp, one line, ellipsis at the end, start at 56 dp (after the arrow) |
| Action | "Script", a text action: `bodyStrong` (Jakarta semibold 17 sp), `accent`, 48 dp tall, 12 dp side padding, its text ending 20 dp from the edge (the button ends 8 dp from it) |
| Deleted script | A small bar (64 dp) with the arrow only: no title, no "Script" |

### New script and Script: a small pinned bar

| Part | Value |
|---|---|
| Component | M3 top app bar (small), pinned, 64 dp |
| Navigation icon | `arrow_back` as on Takes |
| Title | "New script" or "Script", `bar` 18 sp, `camText`, start-aligned at 56 dp, one line |
| Save | A text action in `button` (Jakarta bold 17 sp): `accent` when it can save, `camText3` when disabled. 48 dp tall, 12 dp side padding, text ending 20 dp from the edge. Hidden when the script is deleted (as iOS) and while loading (ux.md section 3) |
| Bottom edge | Never a hairline: the title field's own `camLine` rule separates |

**Why `camText` for the arrow, not `accent`.** iOS tints its back chevron with the accent because every iOS bar button is tinted. On Android the navigation icon is the content colour, and 0011 already lets Back look like Android. The accent stays for the actions (Save, Script, Select), so on Android the accent marks only "do something".

Title and action at large font scales: the title gives way (ellipsis), never the action (ux.md section 8). The 64 dp row stays 64 dp; at 2.0 the bar's 18 sp becomes about 30 sp, which still fits one line in it (mockup 10b).

---

## 2. The card's More dropdown menu (0018 decision 15)

### The More button on the card

| Part | Value |
|---|---|
| Glyph | `more_vert`, 24 dp, weight 600, `camText2` |
| Target | 48 x 48 dp, its end edge on the card's end edge (inset 0, centred on the card's first row). iOS: 44 wide at a 2 pt inset |
| Words column | Ends 52 dp before the card's end (iOS `cardMoreInset` 50 plus the 2 dp the bigger target adds) |
| Pressed | The M3 ripple in `camText` (section 4), bounded to a 48 dp circle |

`more_vert` instead of iOS's horizontal ellipsis: it is what every Android list uses for an item's menu. See the open questions.

### The menu

| Part | Value |
|---|---|
| Component | M3 dropdown menu |
| Container | `camBg`, 1 dp `camLine` border, radius 8 dp (passed explicitly: M3's default is 4), shadow (elevation 3 look, no tonal tint), 8 dp top and bottom padding, minimum width 112 dp |
| Row | 48 dp tall, 14 dp start padding, 16 dp end padding, 12 dp from glyph to words |
| Row text | `subheadlineMedium` (Jakarta medium 15 sp) |
| Destructive row ("Delete project") | Glyph `delete` 20 dp weight 500 and the words, both `rec` (4.66 to 1 on `camBg`, AA) |
| Non-destructive row (later slices) | Words `camText`, glyph `camText2` |
| Divider | A 1 dp `camLine` line with 8 dp above and below, before the destructive group, only when something comes before it |
| Position | Its end edge on the card's end edge, 4 dp below the More target; above it when there is no room below (M3's own flip) |
| Pressed row | Ripple in the row's content colour (section 4) |
| Motion | M3's default (scale and fade from the anchor, about 120 ms in, 75 ms out) |

Mockup: `exports/04-projects-more-menu.png`.

---

## 3. The delete confirmation

### The panel (0018 decision 15, built to `design/confirm-panel/spec.md`)

An M3 modal bottom sheet that looks like the iOS `ConfirmPanel`:

| Part | Value |
|---|---|
| Surface | `camBg`, top corners 8 dp, bottom corners 0, no tonal elevation |
| Top edge | A 1 dp `camLine` line along the top and down the sides (the iOS edge) |
| Drag handle | None (the iOS panel has no grabber) |
| Scrim | The `scrim` token (black 55%), set explicitly; M3's default is 32% |
| Padding | 20 dp top, 16 dp at the sides; bottom 8 dp plus the navigation bar's inset, or 16 dp when the inset is 0 |
| Title | `headline` (Bricolage semibold 20 sp), `camText`, wraps |
| Message | 6 dp under the title, `subheadlineMedium`, `camText2`, wraps |
| Destructive button | 20 dp under the message. Full width, 48 dp minimum height, radius 8, 1 dp `rec` outline inside the edge, transparent face, `delete` 20 dp weight 600 and the words in `subheadlineBold` (Jakarta bold 15 sp), both `rec`, 8 dp apart |
| Cancel | 8 dp under it. Full width, 48 dp minimum height, radius 8, `camControl` face, "Cancel" in `subheadlineBold`, `camText` |
| Height cap | The window height minus the status bar inset minus 24 dp. Past it, title and message scroll; both buttons stay pinned with a 1 dp `camLine` line above them |
| Width | At most the 600 dp column, centred (`exports/11b-confirm-840dp.png`) |
| Short window | Height under 480 dp and font scale under 1.5: the buttons side by side, Cancel at the start, the destructive one at the end, 8 dp apart, each half the width |
| Font scale 1.5 or more | Buttons stacked in every orientation and the trash glyph dropped (as iOS at accessibility sizes) |

Buttons are 48 dp, not iOS's 44: 48 is Android's minimum target, and a drawn 44 inside a 48 target would show a gap between the buttons that looks like a bug. The same applies to the Delete dock's button and to every `EditButtonStyle` button on Android.

Copy for one card: `Delete "My First Video"?` / "This deletes the script." / "Delete project". Mockup: `exports/05-projects-confirm-delete.png`.

### The alert dialogs ("Discard your changes?", "Couldn't save", "Couldn't delete")

| Part | Value |
|---|---|
| Component | M3 alert dialog |
| Container | `camBg`, radius 8 dp, 24 dp padding, no tonal tint, width 328 dp on a phone (M3's width rules otherwise) |
| Window dim | 0.55, the `scrim` token's alpha |
| Title | `headline` 20 sp, `camText` |
| Text | 16 dp under the title, `subheadlineMedium`, `camText2` |
| Buttons | Text buttons at the end, 8 dp apart, 48 dp tall, 12 dp side padding, `subheadline` (Jakarta semibold 15 sp). Destructive words in `rec`, the others in `accent`. The destructive one at the end, as Android orders a dialog: "Keep editing" then "Discard changes" |
| Single button | "OK" in `accent` |

Mockup: `exports/08b-script-discard-dialog.png`.

---

## 4. Press states

The rule: **a component with its own face keeps the iOS press face and has no ripple; a faceless control gets the M3 ripple.** A ripple spreading over the card's flat `camBg` face would be a second, different press language on the same screen.

| Component | Pressed | Disabled | Duration |
|---|---|---|---|
| Card (`DarkCardButtonStyle`) | The face goes from `camBg` to `camControl` composited over `black` (reads #2E2E2E), no ripple | n/a | 160 ms ease out, both ways |
| Primary button (`accent` face): floating New script, docked New script | Face `accentDark` | Opacity 0.45 | 160 ms ease out |
| Secondary button (`camControl` face): Cancel in the panel | Opacity 0.7 | Opacity 0.45 | 160 ms |
| Destructive button (`rec` outline): Delete dock, panel | Opacity 0.7 | Opacity 0.45 (the dock with nothing picked) | 160 ms |
| Disc (later slices) | Opacity 0.7 | Opacity 0.45 | 160 ms |
| Icon buttons: back arrow, More, Share, Hide keyboard | M3 ripple, bounded to a 48 dp circle, colour = the icon's colour at 10% | Icon `camText3` | M3's |
| Text actions: Save, Script, Select, Cancel (row), Discard changes (band) | M3 ripple, bounded to the 48 dp target with radius 8, colour = the text colour at 10% | Text `camText3` | M3's |
| Menu rows, dialog buttons | M3 ripple in the content colour at 10% | n/a | M3's |
| The title and body fields | None | n/a | n/a |

Ripple alpha: pressed 10%, focused 10%, hovered 8%, dragged 16%. On a hardware keyboard or a D-pad, a component with its own face shows a 2 dp `accent` focus ring outside its edge (radius 8 plus 2), since there is no ripple to show focus.

---

## 5. Transitions and the card delete

| Moment | Look | Duration and easing |
|---|---|---|
| Push (Projects to New script, to Takes, Takes to Script) | M3 shared axis X: the new page slides in 30 dp from the end and fades in, the old one slides 30 dp to the start and fades out | 300 ms, emphasized easing (cubic 0.2, 0, 0, 1) |
| Pop (arrow or Back released) | The same, reversed | 300 ms |
| Predictive back gesture | Navigation 3's pop preview: the top page shrinks toward 90% and follows the finger, the page under it shows; released past the threshold, the pop finishes; cancelled, it springs back. Must be checked on API 37 (B14) | System |
| Back in Select mode | No preview (ux.md section 4, 0011 decision 8): the mode ends with Cancel's motion | See below |
| New script to Takes after Save | An ordinary push of Takes over Projects (0018); New script is gone from the stack | 300 ms |
| A card deleted | The card fades out; the cards under it move up into its place | Fade 150 ms linear; move a spring, no bounce (damping 1.0), medium-low stiffness, about 300 ms |
| A card inserted (a new script, when the list shows) | Fades in at its place, the others move | Fade 220 ms; the same spring |
| Delete dock in | Slides up from below the window edge | 250 ms ease out (decelerate) |
| Delete dock out | Slides down | 200 ms ease in |
| Floating New script hidden in Select mode | Fades out and moves 8 dp down; reverse on return | 160 ms ease out |
| Selection circle replacing More | Crossfade | 160 ms |
| Picked ring on a card | The 2 dp `accent` ring fades in | 160 ms |
| Confirm panel | Slides up from the bottom, scrim fades to 55% | In 300 ms emphasized decelerate; out 200 ms ease in (iOS: smooth 0.3 in, easeIn 0.2 out) |
| Menu | M3 default | About 120 ms in, 75 ms out |
| Draft band appearing or going | Height expands or shrinks, content fades | 200 ms ease out |
| Footer full to compact | No animation of its own: it follows the keyboard (ux.md section 1); the row's content swaps in one frame | Instant |

**"Remove animations" on** (Android's Reduce Motion): every slide above becomes a 150 ms fade or nothing. The dock and the panel fade; the floating button fades without its 8 dp move; the cards' spring becomes an instant move; the screen transitions become a crossfade. The system scales animator durations to 0 on its own; Compose animations must read the setting so the fades still happen (ux.md section 7, "carried, unproved").

---

## 6. Wide screens (0011 decision 18)

| Part | Value |
|---|---|
| Column | **600 dp maximum**, centred, on every screen of the slice. Narrower windows use the full width |
| Background | `black` runs the full window; bars and the dock's band too |
| Bar content | The bar spans the window; its title, arrow and actions line up with the column's edges (the arrow 4 dp outside the column's start, the title at the column's start plus 20 dp, the action's text 20 dp inside the column's end) |
| List | Gutters 20 dp inside the column; the list scrolls from anywhere in the window (ux.md section 8) |
| Floating New script | At the column's bottom end corner, 20 dp inside it |
| Docked New script, Delete dock | As wide as the column, on a `black` band the full width of the window |
| Confirm panel | As wide as the column, centred, its side edges drawn in `camLine` |
| Script form | Fields, rule and footer inside the column; the footer's top rule spans the column only |
| Alert dialogs | M3's own width (280 to 560 dp) |

Why 600: a card row at 600 dp still reads as one line of title plus read time, and the body text at 17 sp gives about 70 characters a line, the upper end of comfortable reading. Wider columns make the More button travel too far from the title it belongs to (`exports/11-projects-840dp.png`).

---

## 7. Material 3 mapping (B10)

The app's own tokens stay the source of truth; the M3 slots are filled so that any M3 component that reads a slot gets a Sayfie value, never a baseline purple.

### Tokens to `ColorScheme` (one dark scheme, no dynamic colour)

| Slot | Token |
|---|---|
| primary | `accent` |
| onPrimary | `accentInk` |
| primaryContainer | `accentDark` |
| onPrimaryContainer | `accentInk` |
| inversePrimary | `accentDark` |
| secondary, tertiary | `accent`, `mint` |
| onSecondary, onTertiary | `accentInk`, `black` |
| secondaryContainer, tertiaryContainer | `camControl` |
| onSecondaryContainer, onTertiaryContainer | `camText` |
| error | `rec` |
| onError | `black` |
| errorContainer, onErrorContainer | `rec`, `black` |
| background, surface | `black` |
| onBackground, onSurface | `camText` |
| surfaceVariant | `camBg` |
| onSurfaceVariant | `camText2` |
| surfaceContainerLowest, Low, (plain), High, Highest, surfaceBright, surfaceDim | `camBg` (all the same: Sayfie has one raised surface) |
| surfaceTint | `black` (no tonal tint anywhere) |
| inverseSurface, inverseOnSurface | `camText`, `black` |
| outline, outlineVariant | `camLine` |
| scrim | `scrim` |

**High contrast.** 0011 gives `accent` a high-contrast value (#FFC766) and iOS brightens the body text from `camText2` to `camText` under Increase Contrast. Android's nearest is the system contrast level (Android 14, API 34). I recommend using the high-contrast values when the contrast level is 0.5 or more ("medium" and "high" in Settings) and the plain ones below. That threshold is an open question.

**Text selection.** Handles and the caret `accent`; the selection background `accent` at 40% (iOS draws the tint at about that strength).

### Styles to `Typography`

Every style carries its family, weight, size, the font's natural line height and `letterSpacing` 0 (so M3's defaults, such as bodyLarge's 0.5 sp, never leak in).

| M3 slot | 0011 style | Used by |
|---|---|---|
| displayLarge | `largeTitle` | (none in slice 1) |
| displayMedium | `title` | (none) |
| displaySmall | `title2` | (none) |
| headlineLarge | `title` | (none) |
| headlineMedium | `largeTitle` | The large bar's expanded title |
| headlineSmall | `headline` | Alert dialog titles |
| titleLarge | `bar` | Small bar title, collapsed large bar |
| titleMedium | `barCompact` | (none set by M3 in slice 1) |
| titleSmall | `rowBold` | (none) |
| bodyLarge | `body` | Text fields by default |
| bodyMedium | `subheadlineMedium` | Dialog text, menu items |
| bodySmall | `footnote` | (none) |
| labelLarge | `subheadline` | Buttons in dialogs, text buttons |
| labelMedium | `captionStrong` | (none) |
| labelSmall | `captionMedium` | (none) |

The emphasized set (M3 1.4) copies the plain set. Sayfie's own components never read M3 slots; they read the 0011 styles by name.

**Fonts (B10).**

- Bundled from the iOS repository's `Resources/Fonts/` (the same three variable TTFs, OFL).
- **Weights by the axis:** regular 400, medium 500, semibold 600, bold 700, heavy 800. Every style sets its weight explicitly: Nunito's default instance is 200 and Bricolage's is 800.
- **Bricolage's optical size:** `opsz` = the style's size in sp, clamped 12 to 96 (34 for `largeTitle`, 18 for `bar`, 20 for `headline`). That means one font family per Bricolage style, because the axis is set per family. Its width axis stays at 100.
- **Line height** is the font's natural height (Bricolage 1.2 x size, Jakarta 1.26 x size), not M3's. The editor's body is the exception: 1.61 x size (iOS's 17 sp plus 6 line spacing, kept proportional so it scales with the font).

### Radii to `Shapes`

| Slot | Value | Used by |
|---|---|---|
| extraSmall | 4 dp | Marks (iOS: 4 for marks) |
| small, medium, large, extraLarge (and the "increased" variants) | 8 dp | Cards, buttons, menu, dialog, sheet top corners, draft band, icon tile |
| (Sayfie's own) picture | 6 dp | Card thumbnail and script tile |

---

## 8. Icons (D10)

**Set:** Material Symbols **Rounded**, fill 0 unless named, grade 0, optical size 24 for 24 dp glyphs and 20 for 18 and 20 dp glyphs, bundled as vector drawables (no font, no dependency). Each drawable comes with `android:tint="?attr/colorControlNormal"`; strip that line when bundling and colour every icon from a token where it is used.

**Size rule:** SF Symbol at 20 or 22 pt becomes 24 dp; at 18 pt it becomes 20 dp; at 14 pt it becomes 18 dp. SF Symbols are drawn smaller inside their box than Material Symbols at the same number, so one step up keeps their weight on screen.

**Verified** means both files returned HTTP 200 from GitHub `google/material-design-icons` at commit `10ecc14790612ca8fd164e3f4ffe9c16fc50d5b7` (2026-12-10): `symbols/android/<name>/materialsymbolsrounded/<file>` and the web SVG the mockups draw.

| SF Symbol (iOS) | Material Symbol | Weight | Size | Colour | Where | File (verified) |
|---|---|---|---|---|---|---|
| `text.document` | `description` | 500 | 24 dp | `camText2` (tile), `accent` (empty state) | Script tile, empty Projects icon tile | `description_wght500_24px.xml` |
| `trash` | `delete` | 600 | 20 dp | `rec` | Delete dock, confirm button | `delete_wght600_24px.xml` |
| `trash` | `delete` | 500 | 20 dp | `rec` | Menu row "Delete project" | `delete_wght500_24px.xml` |
| `plus` | `add` | 600 | 24 dp | `accentInk` | Floating and docked New script | `add_wght600_24px.xml` |
| `clock.arrow.circlepath` | `history` | 500 | 18 dp | `camText2` | Draft band | `history_wght500_24px.xml` |
| `exclamationmark.triangle` | `warning` | 500 | 18 dp | `rec` ("Draft not saved"), `camText2` (long advice, length limit) | Full and compact footer | `warning_wght500_24px.xml` |
| `keyboard.chevron.compact.down` | `keyboard_hide` | 600 | 24 dp | `accent` | Compact footer, "Hide keyboard" | `keyboard_hide_wght600_24px.xml` |
| `square.and.arrow.up` | `share` | 600 | 24 dp | `accent` | Full footer, Share | `share_wght600_24px.xml` |
| `ellipsis` | `more_vert` | 600 | 24 dp | `camText2` | Card More | `more_vert_wght600_24px.xml` |
| system back chevron | `arrow_back` | 500 | 24 dp | `camText` | Top bar navigation icon | `arrow_back_wght500_24px.xml` |
| `checkmark.circle.fill` | `check` on a drawn `accent` disc | 600 | 16 dp on a 22 dp disc | `accentInk` on `accent` | Picked mark | `check_wght600_24px.xml` |
| `circle` | drawn: a 2 dp `camText2` ring, 22 dp across | n/a | 22 dp | `camText2` | Empty mark | none needed |

**Not verified one by one:** the `_20px` optical-size files (`history_wght500_20px.xml`, `warning_wght500_20px.xml`, `delete_wght500_20px.xml`, `delete_wght600_20px.xml`). The directory pattern shows the 20 px set exists for every icon; the builder checks these four names when bundling and falls back to the `_24px` file drawn at 18 or 20 dp if one is missing.

**Also verified, not used in slice 1:** `more_horiz` 600 (the alternative to `more_vert`), `ios_share` 600 (rejected: an iOS glyph on Android), `check_circle` 600 fill 1 (rejected for the picked mark, see below), `circle` 400, `settings` 500 (the gear, Settings slice), `headphones` 600 (Listen), `radio_button_checked` 600 (Record), `close` 500, `star` 600 fill 1.

**Why the marks are drawn, not glyphs.** `check_circle` filled has a transparent check, which would show the card's face through it instead of iOS's `accentInk` check on `accent`. A drawn disc plus `check` gives the exact iOS palette. The marks scale with the font as on iOS: 22 dp times the body's scale, at most 30 dp.

**Glyphs beside text scale with the font** (the band's `history`, the footer's `warning`, the floating button's `add`): size times the scale of the text beside them, at most 1.6 times. Glyphs in a 48 dp target (arrow, More, Share, Hide keyboard) stay 24 dp.

Board: `exports/12-icons.png`.

---

## 9. The script form

Built from plain text fields with no container, no underline and no label: M3's `TextField` and `OutlinedTextField` are not used, because their filled box, label and indicator line are not Sayfie's look.

### Layout, top to bottom

| Part | Value |
|---|---|
| Draft band (when shown) | 12 dp top, 20 dp sides; see below |
| Title field | 20 dp sides, 12 dp top and bottom. `fieldTitle` (Jakarta semibold 22 sp), `camText`. Wraps, 1 to 3 visible lines, then scrolls inside itself |
| Title placeholder | "Give it a name", `fieldTitle`, `camText2` |
| Rule | 1 dp `camLine`, inset 20 dp at both sides |
| Body field | Text at x 20 dp (iOS 16 plus the text view's 5 inset is 21; 20 keeps one edge with the title), 8 dp top. `body` (Jakarta regular 17 sp), line height 1.61 x size (27.4 sp at 1.0), `camText2`; `camText` under high contrast. Fills the rest of the height and scrolls |
| Body placeholder | "Paste your script here, or type it. Short sentences are easier to say on camera." `body`, `camText2` (the same colour as typed text, as iOS) |
| Cursor | 2 dp wide, `accent`, the text's line height minus its leading |
| Selection | Background `accent` at 40%, handles `accent` |
| Footer | Below, see below; never scrolls with the body |

### Full footer (no keyboard on screen)

| Part | Value |
|---|---|
| Top | 1 dp `camLine` rule, full width of the column |
| Padding | 16 dp top and bottom, 20 dp start, 8 dp end |
| Count row | 48 dp minimum height. The count ("62 words · 30 sec to read aloud") in `footnote` (Jakarta medium 13 sp), `camText2`, wraps. Share at the end on the Script page only: `share` 24 dp `accent` in a 48 dp target |
| "Draft not saved" | 6 dp under the row. `warning` 18 dp and the words in `footnoteStrong`, both `rec`, 6 dp apart, the glyph centred on the first line |
| Long advice | 6 dp under. `warning` 18 dp and "Long script. A take is at most 30 minutes; split it into a few scripts." in `footnote`, both `camText2` |
| Length limit (ux.md section 10) | Same shape as the long advice, `camText2`, above it |
| Bottom | Plus the navigation bar's inset |

### Compact footer (focused and the keyboard on screen)

| Part | Value |
|---|---|
| Top | 1 dp `camLine` rule |
| Row | 48 dp, 20 dp start, 8 dp end. The count at the start, `footnote`, `camText2`. At the end `keyboard_hide` 24 dp `accent` in a 48 dp target, labelled "Hide keyboard" |
| Advice | When the long advice or "Draft not saved" shows, it sits above the row, 10 dp top, same shape as in the full footer |
| Font scale 1.5 or more | One thing beside "Hide keyboard": the count, or "Draft not saved" in its place (ux.md section 8) |
| Position | Directly on top of the keyboard (it follows the IME inset) |

**The footer's text is capped at font scale 1.5** (13 sp draws at about 20 sp at most; ux.md section 8): it rides on the keyboard and every line it grows hides a line of the user's script. Nothing else is capped.

### Draft band (`NoticeBand`)

| Part | Value |
|---|---|
| Face | `camControl`, radius 8 dp, padding 10 dp top and bottom, 12 dp sides |
| Glyph | `history` 18 dp (scales with the text), `camText2`, 8 dp to the words, centred on the first line |
| First line | "Restored your unsaved changes." in `footnote`: `camText2` when the stale line follows, `camText` when it does not |
| Action | "Discard changes", `footnoteStrong`, `accent`, at the end of the first line, 12 dp after the words; its 48 dp target overflows the band above and below |
| Stale line | "The script changed since this draft.", `footnoteStrong`, `camText`, 2 dp under the first line |
| Font scale 1.5 or more | The action moves under the lines, 6 dp below them, at the start, so the message keeps the width (`exports/10b-script-font-scale-2.png`) |

Mockups: `exports/06-new-script-keyboard.png`, `exports/06b-new-script-opened.png`, `exports/07-script-full-footer.png`, `exports/08-script-draft-band.png`.

---

## 10. The Takes shell and the empty Projects page

### Takes shell (D12: carry the header, accept the hint)

| Part | Value |
|---|---|
| Bar | Section 1: large bar, the script's title, arrow, "Script" |
| Header row | 48 dp minimum, 20 dp sides, 6 dp bottom padding. The count ("62 words · 30 sec to read aloud", `ScriptCopy.count`) in `subheadlineMedium`, `camText2`. **No Listen disc** (Listen's slice) |
| Empty row | 10 dp top. "No takes yet" in `subheadlineMedium`, `camText`; 2 dp; "Tap Record to make your first take." in `footnote`, `camText2` |
| Not shown | Record, the Select row, cards |
| Deleted script | The empty state below with `delete` in `camText2` and "This script was deleted"; no "Script" action |

Mockup: `exports/09-takes-shell.png`.

### Empty Projects (`EmptyState`)

| Part | Value |
|---|---|
| Block | Left-aligned, 20 dp at the sides, 20 dp under the bar |
| Icon tile | 44 x 44 dp, `camControl`, radius 8, `description` 24 dp in `accent`. Hidden at font scale 1.5 or more |
| Title | 16 dp under the tile. "No projects yet", `headline` (Bricolage semibold 20 sp), `camText` |
| Message | 6 dp under. "Tap New script to write or paste what you want to say.", `subheadlineMedium`, `camText2` |
| New script | The floating button, as on the full list. No Select row |

Mockup: `exports/01-projects-empty.png`.

### Loading and a failed read (ux.md section 3)

- **Loading:** the bar and the `black` page only, plus the floating New script on Projects. No spinner, no placeholder shapes.
- **Failed read:** the empty state's layout with no icon tile: the heading "Sayfie can't open your scripts." in `headline` `camText`, 6 dp, "They are still on this phone. Nothing was deleted." in `subheadlineMedium` `camText2`, 12 dp, the `FailureReport` line in `footnote` `camText2`.

---

## The parts that carry over unchanged (for reference)

These are the iOS code's values, in dp and sp, so the builder does not have to read Swift for them.

- **Card:** `camBg` face, radius 8, padding 8 dp, minimum height 80 dp. Script tile 64 x 64 dp, `camControl` over `camBg`, radius 6, `description` 24 dp `camText2`. 12 dp to the words. Title `barCompact` (Bricolage semibold 16 sp) `camText`, wraps; read time `captionMedium` (Jakarta medium 12 sp) `camText2`; marks line: a 6 dp `accent` dot in a 16 dp slot (both scale, the dot to 10 dp at most), 6 dp, the marks in `captionStrong` `camText`. Cards 10 dp apart, gutters 20 dp.
- **Card at font scale 1.5 or more:** the tile and More on the first row, the words underneath with 14 dp at the start (`exports/10-projects-font-scale-2.png`).
- **Picked card:** a 2 dp `accent` ring inside the card's edge, radius 8.
- **Select row text:** "Select"/"Cancel" in `subheadline` `accent`; the count ("Tap to select", "2 selected") in `subheadline` `camText2`.
- **Delete dock:** `black`, padding 12 dp top, 8 dp bottom plus the navigation inset, 20 dp sides; the destructive button (section 3) with "Delete"; a 1 dp `camLine` line on its top edge when cards pass under it.
- **Floating New script:** 52 dp tall, 20 dp side padding, radius 8, `accent` face, `add` 24 dp and "New script" in `button` (Jakarta bold 17 sp), both `accentInk`, 8 dp apart. Shadow black 50%, 4 dp down, 16 dp blur (no M3 elevation tint). 20 dp from the end edge; 8 dp above the navigation bar when it has an inset, 16 dp when not. The list's bottom padding is 52 + that gap + 12 dp. Not an M3 FAB (no 16 dp radius, no container colour from the scheme).
- **Docked New script (font scale 1.5 or more):** full column width on a `black` band, 12 dp top, 8 dp bottom plus the inset, the primary button in `subheadlineBold`.

---

## Assumptions about UX

ux.md was read before this was finished; these are the places where the look depends on it.

1. **Long press enters Select mode** (ux.md section 4). The look adds nothing: the same picked ring and count as a tap on Select. The haptic is the system's.
2. **The footer switches on "focused and keyboard on screen"** (ux.md section 1). After Back closes the keyboard with the caret still in the field, the full footer (with Share) shows; the caret stays `accent`.
3. **No contextual action bar in Select mode** (ux.md section 4): the large bar stays "Projects", unchanged in colour.
4. **The footer cap is font scale 1.5** (ux.md section 8), not iOS's `accessibility1` (which would be about 23 sp). I drew 20 sp.
5. **The confirm panel's short-window rule is a height under 480 dp at font scale under 1.5** (ux.md section 5).
6. **The length-limit lines** (ux.md section 10) look like the long advice: `warning` and `footnote` in `camText2`, not `rec`, because nothing has failed.
7. **The failed-read state** has no icon and no button (ux.md section 3); its look in section 10 is mine.
8. **Back with the menu open** closes only the menu, so the menu needs no close affordance of its own.

## Disagreements

None with Android 0011 or 0018.

One note for whoever writes the record that completes slice 1: 0018 decision 4 points the builder at `design/projects-dark/spec.md` and the other iOS design specs. Several of their values are out of date against the iOS code (radius 4 instead of 8, a "+" in the bar instead of the floating New script, a swipe to delete). This document follows the code; the record should point at this file and at the iOS code, not at those specs.

---

## Launcher icon and splash icon

A mechanical adaptation of the iOS icon (`sayfie-app/Sayfie/sayfie.icon/`): the same four path layers, unchanged, under one transform. Nothing is redrawn. Board: `exports/13-launcher-icon.png`, built by `mockup/launcher-icon.mjs`, which reads the paths from the iOS SVGs at run time (`node /Users/agent/biz/sayfie/design/android-slice-1/mockup/launcher-icon.mjs`).

### The resources

| Resource | What it holds |
|---|---|
| `mipmap-anydpi/ic_launcher.xml` | `<adaptive-icon>` with `<background android:drawable="@color/ic_launcher_background"/>`, `<foreground android:drawable="@drawable/ic_launcher_foreground"/>`, `<monochrome android:drawable="@drawable/ic_launcher_monochrome"/>` |
| `values/colors.xml` | `ic_launcher_background` = `#F0B449` |
| `drawable/ic_launcher_foreground.xml` | Vector, 108 x 108 dp, four paths (below) |
| `drawable/ic_launcher_monochrome.xml` | Vector, 108 x 108 dp, two paths with holes (below) |

No round icon (`ic_launcher_round`) and no PNG mipmaps: the minimum is API 33, where every launcher reads the adaptive icon.

### The one transform (both vectors)

| Value | Number |
|---|---|
| Canvas and viewport | 108 x 108 dp, `android:viewportWidth` and `viewportHeight` = 108 |
| Scale, all four layers | **0.0703125** dp per iOS unit (= 72 / 1024) |
| Translation, all four layers | **18 dp, 18 dp** (no pivot) |
| As a vector group | `<group android:scaleX="0.0703125" android:scaleY="0.0703125" android:translateX="18" android:translateY="18">` around the paths, copied verbatim from the iOS SVGs |
| Same result without a group | viewport 1536 x 1536 and every path translated by 256, 256 (1536 = 1024 x 108 / 72) |
| What it means | The iOS 1024 canvas lands exactly on the 72 dp visible square, so the face keeps the iOS proportion; iOS (512, 512) lands on (54, 54) |
| Face bounds | x 37.6 to 71.4 dp, y 27.4 to 76.9 dp (33.8 x 49.5 dp) |
| Farthest point from the centre | 27.4 dp (390.2 iOS units, measured on the filled shapes) |
| Safe circle | radius 33 dp, so **5.6 dp of margin** on every side; nothing is cut by the circle, squircle or rounded-square mask |

### The foreground, bottom to top

The order is Icon Composer's: the mouth group is under the eyes-and-tongue group, and within that group the catchlights are on top.

| Order | Path source (`Assets/`) | Fill |
|---|---|---|
| 1 | `sayfie-icon-layer-mouth.svg` | `#1A1300` |
| 2 | `sayfie-icon-layer-tongue.svg` | `#F0B449` |
| 3 | `sayfie-icon-layer-eyes.svg` (one path, both eyes) | `#1A1300` |
| 4 | `sayfie-icon-layer-catchlights.svg`, two circles as path data: `M310.52 355.56a30.6 30.6 0 1 0 61.2 0a30.6 30.6 0 1 0 -61.2 0Z` and `M534.92 307.86a30.6 30.6 0 1 0 61.2 0a30.6 30.6 0 1 0 -61.2 0Z` | `#FFFFFF` |

**Not carried over:** the iOS shadow and specular highlight (Liquid Glass effects; Android launchers draw their own shadow) and the "automatic gradient" on the fill.

### Background: one colour

`#F0B449`, flat. The iOS art is one colour too (the gradient is a system effect, not part of the icon), and a flat layer has no edge for the launcher's parallax and scale effects to reveal.

### Monochrome (themed icon, Android 13 and later)

| Path | pathData | Fill |
|---|---|---|
| Mouth with the tongue cut out | mouth path + tongue path, one string | `#FFFFFF`, alpha 1, `android:fillType="evenOdd"` |
| Eyes with the catchlights cut out | eyes path + both catchlight circles above, one string | `#FFFFFF`, alpha 1, `android:fillType="evenOdd"` |

Same group transform as the foreground. The system uses only the alpha and tints it from the wallpaper.

**Why holes, not dropped.** Without the tongue the mouth is a solid D and the face stops talking; without the catchlights the eyes read as blobs. Holes keep the face the same as the iOS tinted icon, which draws both in the background colour. Measured: the tongue lies wholly inside the mouth and both catchlights wholly inside the eyes, and the eye and mouth paths fill the same with even-odd as with non-zero, so even-odd makes clean holes and nothing else.

### Splash icon

The face on black does not work: `#1A1300` on `#000000` is about 1.1 : 1, so only the tongue and the catchlights show (board, splash 1).

**Recommended: the same foreground on a saffron disc.** Keep `windowSplashScreenAnimatedIcon` = `@drawable/ic_launcher_foreground` as Android 0023 has it, and add one theme item:

| Item | Value |
|---|---|
| `android:windowSplashScreenBackground` | `#000000` (as 0023) |
| `android:windowSplashScreenAnimatedIcon` | `@drawable/ic_launcher_foreground` (as 0023) |
| `android:windowSplashScreenIconBackgroundColor` | **`#F0B449`** (new) |

With an icon background the platform draws the icon in a 240 dp box and the disc at 160 dp. The 108 dp drawable fills the box (x 2.22), so the disc is exactly its 72 dp circle and the splash looks like the circle launcher icon, one size up: face about 75 x 110 dp, 19 dp inside the disc's edge. No new drawable. The builder confirms the size with the first emulator picture.

**Measured on the API 37 emulator, 2026-12-11 (Gilfoyle, the fourth pass of `sayfie-android/spikes/app-toolchain`):** the saffron is 158 dp wide as predicted, but it is a **rounded square**, not a disc, on the `aosp` image: the system gives the splash's icon background the shape of its own icons, so a phone whose icons are circles should show a disc and others a squircle. The face sits well inside either. Picture: `exports/14-splash-on-api37.png`. Nothing in the resources changes; question 6 reads "on the launcher icon's saffron shape".

**Note for Gilfoyle, not decided here:** 0023's theme uses `Theme.SplashScreen`, unprefixed items, `postSplashScreenTheme` and `installSplashScreen()`, which are the `core-splashscreen` library's names, while 0016 and 0022 leave that library out. On the platform the items are the `android:` ones above; the record should pick one.

---

## Open questions for the founder

1. **The card's menu icon: `more_vert` (three dots stacked) or `more_horiz` (three dots in a row, like iOS)?** I recommend **`more_vert`**: it is what Gmail, Photos and Files use for an item's menu, so an Android user finds it at once, and the card looks native rather than ported. `more_horiz` would match the iOS screenshots on the store page.
2. **The back arrow in `camText` (white) or `accent` (saffron, like iOS)?** I recommend **`camText`**: Android draws the navigation icon in the content colour, and keeping the accent only for actions makes Save and Script stand out more.
3. **The high-contrast threshold: Android's contrast level 0.5 or more?** I recommend **0.5** ("medium" and "high"), so a user who asked for more contrast at all gets the brighter accent and body text. The alternative, 1.0 only, would leave "medium" users with the plain values.
4. **Buttons 48 dp tall on Android, against 44 on iOS?** I recommend **48**: it is Android's minimum target, and a 44 dp face inside a 48 dp target leaves gaps that look like layout bugs. The panel grows 8 dp in total.
5. **The column at 600 dp on wide screens?** I recommend **600**: the cards read as one line each, the editor stays at about 70 characters a line, and the floating button stays close to the list. 720 is the alternative if tablets matter more later.
6. **The splash icon: the face on a saffron disc, or a saffron face straight on black?** I recommend **the disc**: it is the launcher icon the user just tapped, one size up, so the open feels continuous, and it needs no second drawable. The saffron face on black (like the iOS dark icon) looks calmer on the always-dark app, but it is a second piece of art to keep in step (`exports/13-launcher-icon.png`, section 4).
