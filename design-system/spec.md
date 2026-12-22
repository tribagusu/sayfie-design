The Sayfie iOS app's design system: its colours, type, radii, spacing and 73 components as the code ships them, with the rules for using them and a list of what does not match yet.

- Design file: `sayfie-app.pen`, pages `DS 0` to `DS 8`, placed before the 11 screen pages
- Pictures: `exports/00-foundations.png` to `exports/08-listen.png`, and the changed and new screens in `exports/screens/`
- Proposal, not in the app: page `Proposal - Camera in the theme`, written up in [[camera-theme]]
- Source of truth: `sayfie-app` on `main` at `3d8a1fcb` (2026-12-22). Where the design file and the code disagree, the code wins. One exception: the Privacy screens follow the branch `privacy-page-ai-voice` at `86575709`, which is not merged yet.
- Brand: [[brand]]. Earlier dark specs: `design/projects-dark/spec.md`, `design/takes-dark/spec.md`, `design/edit-layout/spec.md`

Pages `DS 0` to `DS 8` document what exists. They add no colour, size, variant or state. Paths below start at `Sayfie/` in `sayfie-app`.

## 1. How to use it

1. Design a new screen from the components on `DS 1` to `DS 8`. Each one carries the name of its Swift type, so the design and the code use the same word.
2. Pick colours from the variables. They have the same names as `Theme` in Swift.
3. If a screen needs something that is not here, add it to the code and to this file in the same round.

The app is always dark. There is no light theme.

## 2. Colours

Every colour is a colour set in the asset catalog, read through `Theme` (`App/Theme.swift`). `black` is SwiftUI's own `Color.black`; it is a variable in the design file but not a `Theme` token.

Contrast is the WCAG ratio of the colour itself on `camBg` and on `black`. Small text needs 4.5, large text and glyphs need 3.

| Token | Value | Use | On camBg | On black |
|---|---|---|---|---|
| `accent` | `#F0B449`, Increase Contrast `#FFC766` | The one saffron: primary buttons, the tint, what is selected or playing | 9.39 | 11.33 |
| `accentInk` | `#2E2008` | Words and glyphs on `accent` | 1.10 | 1.33 |
| `accentDark` | `#D0913A` | `accent` while pressed, and the thumb tip's Skip label | 6.46 | 7.79 |
| `rec` | `#E1573A` | The record disc, Delete's words and outline | 4.66 | 5.63 |
| `recFace` | `#C94A2F`, Increase Contrast `#B03E26` | The face behind white words on Record | 3.73 | 4.50 |
| `mint` | `#43A213` | Done, made, ready | 5.32 | 6.42 |
| `camTint` | `#007AFF` | System controls on the cameras | 4.33 | 5.23 |
| `black` | `#000000` | The page | 1.21 | 1.00 |
| `camBg` | `#1A1A1A` | Cards, panels, sheets, docks | 1.00 | 1.21 |
| `camControl` | white 18% | Faces of controls and groups | 1.77 | 1.55 |
| `camLine` | white 16% | Hairlines and 1 pt edges | 1.65 | 1.44 |
| `noticeFace` | `#434343` | A floating notice in Edit | 1.76 | 2.12 |
| `camText` | `#FFFFFF` | Titles, body, glyphs | 17.40 | 21.00 |
| `camText2` | white 79% | Second lines, quiet glyphs | 11.12 | 12.68 |
| `camText3` | white 45% | What cannot be used now, empty marks | 4.48 | 4.43 |
| `musicBlock` | `#3B8540` | A song on the track | 3.82 | 4.62 |
| `musicWave` | `#295D2D` | The song's wave | 2.24 | 2.70 |
| `overlayBlock` | `#17717A` | A picture or clip on the track | 3.05 | 3.68 |
| `scrim` | black 55% | Behind a panel, under controls on a video | cover | cover |
| `tipScrim` | black 90% | Behind the recording tips | cover | cover |
| `trimDim` | black 65% | Meant for what a trim leaves out; no Swift file reads it | cover | cover |

Words on a coloured face:

| Pair | Ratio |
|---|---|
| `accentInk` on `accent` | 8.54 (10.26 with Increase Contrast) |
| `accentInk` on `accentDark` | 5.88 |
| white on `accent` | 1.85, never use |
| white on `rec` | 3.73, too low for small words |
| white on `recFace` | 4.66 (5.89 with Increase Contrast) |
| `camBg` on `mint` | 5.32 |
| white on `noticeFace` | 9.89 |
| white on `overlayBlock` | 5.71 |
| white on `musicBlock` | 4.55 |

In the design file, Increase Contrast is the theme axis `contrast` with the values `normal` and `increased`.

## 3. Type

Use `themeFont(.name)` (`App/Theme+Type.swift`). Titles use Bricolage Grotesque, everything else Plus Jakarta Sans. Nunito is only a font inside the user's video.

| Style | Font | Weight | Size | Grows like |
|---|---|---|---|---|
| `largeTitle` | Bricolage | 700 | 34 | largeTitle |
| `title` | Bricolage | 700 | 28 | title1 |
| `title2` | Bricolage | 700 | 22 | title2 |
| `headline` | Bricolage | 600 | 20 | title3 |
| `bar` | Bricolage | 600 | 18 | headline |
| `barCompact` | Bricolage | 600 | 16 | callout |
| `reading` | Jakarta | 400 | 22 | title2 |
| `fieldTitle` | Jakarta | 600 | 22 | title2 |
| `body` | Jakarta | 400 | 17 | body |
| `bodyStrong` | Jakarta | 600 | 17 | body |
| `button` | Jakarta | 700 | 17 | body |
| `subheadline` | Jakarta | 600 | 15 | subheadline |
| `subheadlineMedium` | Jakarta | 500 | 15 | subheadline |
| `subheadlineBold` | Jakarta | 700 | 15 | subheadline |
| `row` | Jakarta | 500 | 14 | callout |
| `rowBold` | Jakarta | 700 | 14 | callout |
| `footnote` | Jakarta | 500 | 13 | footnote |
| `footnoteStrong` | Jakarta | 600 | 13 | footnote |
| `footnoteBold` | Jakarta | 700 | 13 | footnote |
| `caption` | Jakarta | 700 | 12 | caption1 |
| `captionMedium` | Jakarta | 500 | 12 | caption1 |
| `captionStrong` | Jakarta | 600 | 12 | caption1 |
| `tool` | Jakarta | 600 | 11 | caption2 |
| `toolBold` | Jakarta | 700 | 11 | caption2 |
| `mark` | Jakarta | 800 | 9 | caption2 (not used by any screen) |

With Bold Text on, regular and medium become semibold, semibold becomes bold, and the rest become heavy.

In the design file, Inter stands in for the system font (SF Pro), and Bricolage has a small letter spacing so its width matches the app's optical size.

## 4. Radii, spacing, icons, mark

**Radii** (`Theme`, records 0060 and 0063):

| Token | Value | Use |
|---|---|---|
| `radius` | 8 | Everything 24 pt or taller |
| `radiusPicture` | 6 | A picture inside a card |
| `radiusMark` | 4 | Marks under 24 pt |

Pills and discs are fully round. Blocks on the Edit track are square.

**Spacing: observed in code and not a token.** Swift writes these numbers by hand. The count is how often `main` uses the value in a padding or a stack.

| 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 20 | 24 |
|---|---|---|---|---|---|---|---|---|---|
| 42 | 66 | 46 | 161 | 42 | 127 | 42 | 93 | 42 | 18 |

The design file has them as `space-2` to `space-24`, only so layers can be bound to them.

**Icons** are SF Symbols, by name. `DS 0` holds the 86 symbols found both on the screens and in the code. Usual sizes: 11, 14 in small buttons, 16 in medium, 18 in large, 22 in tools.

**The Sayfie mark** is the face on its saffron tile. The face never stands on black or white, and never in one colour.

## 5. Components

73 components: 58 with variants (247 variants in all) and 15 with one form. Sizes are in points.

### Buttons (`DS 1`)

| Component | Variants | Size and look | Accessibility |
|---|---|---|---|
| `EditButtonStyle` | role: primary, secondary, destructive, text, floating, record; size: large, tall, medium, small; state: default, pressed, disabled. The 13 role and size pairs the app uses are drawn | large 44, tall 52, medium 36, small 30; radius 8; pressed 70% (primary changes to `accentDark`); disabled 45% | 44 touch at every size |
| `FloatingPrimary` | create, record; default, pressed, disabled | 52 tall, padding 20, glyph 22, 20 from the edge | Docks full width at accessibility sizes |
| `DiscButtonStyle` | default, pressed | 44 disc in `camControl` | Grows to 56; spoken label |
| `IconButtonStyle` | default, pressed | 44, no face | Grows to 48; spoken label |
| `PlayDiscButtonStyle` | play, pause, each default and pressed | 48 disc in `accent` | Grows to 56; spoken label |
| `CardMoreMenu` | one form | 44 slot, opens a system menu | Spoken label |
| `SelectButton` | select, selected | 30 tall, as wide as "Selected" in both states | 44 touch |
| `SelectionMark` | empty, picked | 22 glyph | Hidden; the card says the state |
| `SegmentedChoice` | first or second chosen; regular 30, tall 40 | `camControl`, white chosen face with radius 6 | 44 touch; no slide with Reduce Motion |

### Navigation and bars (`DS 2`)

| Component | Variants | Size and look | Accessibility |
|---|---|---|---|
| `ExportPill` | one form | White, `camBg` ink, `arrow.down.to.line`, at least 80 by 30 | 44 touch |
| `navigationBarAppearance` | large title; inline, scrolled; edit page | The system bar in black with `largeTitle` and `bar`. Back and bar items sit on the system's glass from iOS 26 | System |
| Bar button, system glass | back; text; text, off; symbol | 44 disc or capsule. It stands in for the system's glass, so there is nothing to build | System |
| `SheetBar` | title and Cancel; title only; title and Done; subtitle and Save; Save disabled; close glyph | At least 44 tall, padding 16 | The title goes under Cancel at accessibility sizes |
| `ScriptHeaderRow` | Listen enabled, disabled | `subheadlineMedium`, gap 12 | - |
| `SelectRow` | at rest, selecting | 44 tall, padding 20 | - |
| `DeleteDock` | enabled, over cards, nothing picked | Padding 12, 20, 8; a hairline while cards pass under it | - |

### Rows and cards (`DS 3`)

| Component | Variants | Size and look | Accessibility |
|---|---|---|---|
| `DarkCardButtonStyle` | default, pressed, picked | `camBg`, `camControl` pressed, 2 pt accent ring when picked; cards 10 apart, 20 from the edges | - |
| `TakeThumbnail` | none, split take, two cameras, day 1, loading | 64, radius 6, badge 18 | Hidden; the card reads it |
| `ScriptTile` | one form | 64, glyph 22 | Hidden |
| `MarksLine` | one form | Accent dot of 6 | Read with the card |
| `SentenceDots` | card, camera | 4 tall, the current one 6, at most 30 | Read with the card |
| `ProjectRow` | with a take, no take yet, with marks, select mode, picked | At least 80 tall, padding 8, gap 12 | The picture goes above the words at accessibility sizes |
| `TakeRow` | take, favorite, split take, two cameras, select mode, picked | Same card; star 12 | Same |
| `UnfinishedTakeRow` | asks, keeping, select mode | Same card with Keep and Delete | Not a button itself |
| `SplitSessionRow` | one form | Words and `SentenceDots` | - |
| `ProjectsCard` | with action, with glyph | Padding 16, one secondary button, a cross in a 44 slot | - |
| `SettingsLinkRow` | plain, with value | At least 52 tall | The whole row is the button |
| `SettingsGroup` | one form | `camBg`, radius 8, hairlines inset 16 | - |
| `PlanCard` | free, trial, paid, payment problem, on hold, checking | Padding 16, one button at most | Read as one sentence |
| `PlanTile` | compact and full; picked, not picked, pressed, loading | At least 76 tall; 2 pt accent outline and a filled check when picked | Never colour alone; a stronger edge with Increase Contrast |
| `ProLineRow` | one form | Accent glyph and one line | - |
| `StorageVideoRow` | only on this iPhone, saved to photos, missing, select mode, picked | Thumbnail 64, size at the right | - |
| `StorageSessionRow` | at rest, select mode | Continue and Delete | Not a button itself |
| `StorageSongRow` | one form | Tile 44 | - |
| `BreakdownRow` | one form | Name, count, size | - |

### Panels and sheets (`DS 4`)

| Component | Variants | Size and look | Accessibility |
|---|---|---|---|
| `BottomPanel` | one form | `camBg`, radius 8 on top, `camLine` top edge, `scrim` behind, at least 24 free above | Escape closes it; fades with Reduce Motion |
| `ConfirmPanel` | portrait, landscape | Title `headline`, destructive button over Cancel, 8 apart; side by side in landscape | VoiceOver starts at the title; long words scroll above pinned buttons |
| `RecordChoiceRow` | full take; split take; split take, carry on | At least 60 tall, disc 32: `recFace` for Full take, `accent` for Split take | The chevron goes at accessibility sizes |
| `RecordChoiceSheet` | one form | `SheetBar` and two rows in a `BottomPanel` | - |

### Notices and empty states (`DS 5`)

| Component | Variants | Size and look | Accessibility |
|---|---|---|---|
| `NoticeBand` | plain; action beside; with detail; titled, action below; busy; payment problem | `camControl`, radius 8, padding 12 by 10 | 44 touch on the action; below the words at accessibility sizes |
| `NoticeRow` | plain, with Undo | `noticeFace`, at least 40 tall, floats 8 under the bar | Announced |
| `ListeningBand` | listening, not asked, nothing heard, heard in part, new timing | `camControl`, padding 12, rail 2 | - |
| `IconTile` | accent, neutral | 44, glyph 22 | Hidden from VoiceOver; `EmptyState` drops it at accessibility sizes |
| `EmptyState` | accent, neutral | Tile, 16, `headline`, 6, message | The title is a heading |

### Camera (`DS 6`)

| Component | Variants | Size and look | Accessibility |
|---|---|---|---|
| `RecordButtonStyle` | record, recordAgain, stop, stopReplacing, cancel; pressed, disabled | 72 across, disc 62, stop square 28 | - |
| `RecordingChromeButton` | default, two cameras, listening | 44 disc | Solid faces with Increase Contrast |
| `CameraToolTile` | default, open, unavailable | Glyph 22, name in `footnote` | Stops at xLarge, then the Large Content Viewer |
| `CameraToolRow` | none open, Size open | 56 tall on `camBg` 85% | Same |
| `CameraToolCard` | one form | `camBg` 90% with a `PaneSlider` | - |
| `ThumbKnob` | at rest, held, recording | 72 by 104, touch 88 by 120 | Adjustable, one line at a time |
| Recording clock | one form | System red pill, white dot of 8 | - |
| `TipCard` | 1 of 2, 2 of 2 | `camBg`, `camLine` edge, padding 20 | Focus moves to the title at each step |
| `ScriptBox` | resizable, recording | White 40% edge, radius 12, handle 28 | 44 touch on the handle |

Not drawn: `CameraToolTile` with Dual on (an accent glyph with a 6 pt dot) and its spinner while the cameras switch.

### Editor (`DS 7`)

| Component | Variants | Size and look | Accessibility |
|---|---|---|---|
| `ToolItemLabel` | default, selected, pressed, disabled | 56 by 52, glyph 22; selected is accent and `toolBold`, no face | Grows up to xxxLarge |
| `ToolStrip` | one form | All tools; Layout only for two cameras | Scrolls under a 28 fade |
| `ToolBar` | one form | Back glyph, hairline, the tool's items | Same |
| `PlaybackRow` | with full screen, with clock, nothing to undo | 36 tall; unavailable is `camText3` | 44 touch |
| `PaneSlider` | pane, pane with stops, row, camera | Rail 2, knob 18, a mark at the default | 44 touch; adjustable |
| `PaneSegmented` | first, second, third chosen | 30 tall, white face 26 with radius 4 | 44 touch |
| `PaneStepper` | default, at the lowest, at the highest | 28 tall, halves 44 wide | 44 touch |
| `PaneToggleStyle` | on, off | 40 by 24, knob 20 | 44 touch |
| Track block | caption; caption, playing; caption, edited; music; music, missing; overlay; overlay, selected | 30 tall in a lane of 36, square | Words keep a fixed size |
| `LaneBarView` | captions, overlay, generating | 24 tall, dashed `camText3` edge | - |
| `StyleTile` | Spotlight, Banner, Calm; chosen yes, no | 72 by 48, radius 4, accent ring | Selected trait; stacks at accessibility sizes |
| `CoverStyleTile` | Band, Outline, Soft, Serif, Block; chosen yes, no | At most 64 by 40, radius 8, accent ring | Selected trait |
| `ExportSheetRow` | quality; quality, free; captions on; captions off; cover image | At least 52 tall, padding 14 by 8 | - |

### Listen (`DS 8`)

| Component | Variants | Size and look | Accessibility |
|---|---|---|---|
| `ListenDock` with `ListenScrubber` | paused, playing, scrubbing | `camBg`; Play is the only disc; track 4, held 6 with a knob of 12 | The scrubber moves one sentence at a time |
| `PreviewDisc` | play; playing; playing, with progress | Disc 36, ring 42 | 44 touch |
| `QualityBadge`, `MadeBadge` | Basic, Enhanced, Premium, Made | 18 tall, radius 4 | - |
| `AIVoiceRow`, `IPhoneVoiceRow` | AI voice; favorite and made; selected; iPhone, basic; iPhone, selected | At least 56 and 62 tall | Select moves under the name at accessibility sizes |
| `AIVoiceChipView` | credits shown, none | 32 capsule in a 44 row | Large Content Viewer |
| `ListenVoiceChip`, `ListenPausePill` | one each | Capsules at least 32, 40 from xxLarge | - |
| `AIVoiceBarView` | none, partial, making, ready, zero, free | `camControl` over black, radius 8, padding 14 by 12 | Bars that close take the focus |

A "-" means I found no special handling worth noting in the code, not that VoiceOver was tested.

## 6. Do and don't

**Do**

- Use one saffron primary per screen, with `accentInk` on it (0058, 0063).
- Use `recFace` for Record's button and `rec` for the record disc and Delete (0142, 0143).
- Keep system things system: navigation, alerts, menus (0058, 0063).
- Put More over a card, not inside its button (0061).
- Let a notice in Edit float, so the page never moves (0133).
- Mark the open tool with accent and bold, without a face behind it (0133).
- Keep the disc for Play in Listen's dock (0165, still "proposed").
- Set `Theme.accent` directly (0063).

**Don't**

- Don't put white on saffron. It is 1.85:1.
- Don't write a hex value in Swift.
- Don't use `Color.accentColor`. iOS 27 ignores the asset.
- Don't give the navigation bar's scroll edge a background. On iOS 27 it hides the large title.
- Don't use `camTint` outside the cameras.
- Don't show the face without its saffron tile.
- Don't show a selection by colour alone. Add a check, a ring or a bolder word.

## 7. Responsive behaviour

- **Text size:** type grows with Dynamic Type. At accessibility sizes, rows stack, decorative tiles go, and `FloatingPrimary` docks. Tool rows stop growing and use the Large Content Viewer.
- **Landscape:** `BottomPanel` keeps its content in a centred column, and `ConfirmPanel` puts its buttons side by side.
- **Small phones:** see page 11 of the design file.
- **Increase Contrast:** `accent` and `recFace` change value, camera faces become solid, and `PlanTile`'s edge gets stronger.
- **Reduce Motion:** panels fade, segments don't slide.

## 8. The screens, and what is bound on them

The file has 180 screens: 166 you can edit and 14 "App screenshot" frames, which nobody edited.

On 2026-12-22 the editable screens were checked against the code:

- **Changed:** 116 of the 152 older screens. Exports are in `exports/screens/`.
- **Identical:** the other 36, and all 14 app screenshots, match the export made before the work, pixel for pixel at 2x.
- **New:** 14 screens, listed below.
- **Bars:** the back button and bar items are drawn as on iOS 26 and later. On iOS 18, which the iPhone XR runs, they have no glass.

| Page | New screens |
|---|---|
| 02 | Projects - Empty |
| 04 | Full take - Size open, Speed open, Darkness open, Microphone menu; Permission - Camera and microphone, Camera and microphone off, Speech from Record |
| 05 | Split take - Edit sentence |
| 07 | Edit - Full screen, playing; Permission - Speech from Captions, Speech off, Photos, Photos off |

Colours use the variables where a colour matches a token exactly and its meaning is clear. These counts cover the 166 editable screens, without the insides of the 199 component instances on them, and without the proposal page.

- **Bound:** 7,751 colours on 7,681 layers.
- **Exact match, left unbound:** 1,971.
- **No matching token, left unbound:** 1,767.

| Left unbound although it matches | Count |
|---|---|
| White in the status bar | 555 |
| White paths in flags and drawings | 513 |
| White faces, knobs and handles (`.white` in code) | 317 |
| Black shapes: Dynamic Island, playhead edges, video | 255 |
| Words drawn inside the user's video, style samples | 119 |
| White edges | 91 |
| `#434343` that is really `camControl` over `camBg` | 65 |
| White system text | 41 |
| Other drawings and colour choices | 15 |

Colours with no token, by what they are:

| Colour | Count | What it is |
|---|---|---|
| Flag colours | 427 | Content |
| Very light blacks (under 10%) | 338 | Soft edges on the video strip |
| `#2E2E2E` | 282 | `camControl` over black, made solid. Should be `camControl` |
| Keyboard greys and `#F5F5F5` | 215 | The system keyboard |
| Black 35%, 45%, 60% | 178 | Faces over a picture |
| Other whites (8% to 92%) | 66 | See finding 5 |
| White 30% | 58 | Slider rails and small tracks |
| `#30D158` | 42 | System green on the cameras |
| `#1A1A1A` at 60%, 85%, 90% | 32 | `camBg` with opacity, used by the cameras and floating buttons |
| `#111111` | 23 | Edges in drawings, the cover palette |
| Black 70% | 22 | The cameras' Darkness layer at its default |
| `#EBEBF5` | 15 | System grey text |
| `#3A3A3A` 70% | 12 | Stands in for `.thinMaterial` behind the microphone line |
| `#7FD1AE` | 9 | The old mint, as the cover's sample colour |
| The rest | 48 | Cover and caption palette, system blue, single values |

## 9. Findings

Most important first. The code was not changed for these. Finding 1 is closed; findings 2, 3 and 4 have a proposal in [[camera-theme]].

1. **Closed: the screens were behind the app in places.** Fixed on 2026-12-22, see section 8.
2. **The recording clock is outside the system.** It uses `.red` and the system font (`RecordingView.swift` 160, `SplitTakeView.swift` 196), next to a record disc in `rec`. Two reds sit on one screen.
3. **Eleven files use the system font instead of `themeFont`.** All but one belong to the cameras: `BackupNotice`, `CameraBottomStack`, `CameraReadout`, `RecordingChromeButton`, `RecordingView`, `JoiningOverlay`, `SplitTakeControls`, `SplitTakeScript`, `SplitTakeSheets`, `SplitTakeView`, and `StoreFailedView`. The records choose the system font on purpose only for the script (0025). Record 0058 left the rest of the cameras for a later round.
4. **Green means "saved" in two colours.** `SentenceDots` is `mint` on a card and system `.green` on the camera. `MicrophoneLevelIcon` is also `.green`.
5. **Opacities are written by hand.** White appears at 10 different opacities and black at 8 outside the tokens. White 20% and 30% do the same job on rails and switches.
6. **`camBg` is used at 60%, 85% and 90% without a token.** The floating button, the tool row and the camera faces all do this.
7. **One hex value is left in Swift:** `#2C2C2E` behind the credits popover (`AIVoiceChipView.swift` 124). Record 0058 says none.
8. **Contrast is tight in two places.** `camText3` is 4.4:1, under 4.5, but it marks what cannot be used, which WCAG exempts. White on `musicBlock` is 4.55:1 before the wave behind the words is counted.
9. **Radii are typed by hand.** 12, 16, 18 and 20 on the cameras; 8 in `MusicPaneBody`, `MusicPickerPanel` and `MyMusicRows`; 4 in `StyleStrip`; 6 in `StorageRows`.
10. **The radius rule is not always followed.** `StyleTile` (48 tall) and `NoticeRow` (40 tall) use 4, where the rule says 8. `CoverStyleTile` does the same job as `StyleTile` with radius 8.
11. **There are two segmented controls.** `SegmentedChoice` has a face radius of 6, `PaneSegmented` has 4.
12. **The selection mark changes side.** It leads the row on Storage and trails on Projects and Takes.
13. **Text buttons don't get smaller.** The text role is 15 pt at size small, next to 13 pt small buttons.
14. **Pressed opacity varies:** 60%, 70% and 80%. Disabled is 45% but written separately in each file.
15. **Small discs use two faces.** `PreviewDisc` uses `camLine`, `DiscButtonStyle` uses `camControl`.
16. **Unused:** the token `trimDim` and the type style `mark`. `noticeFace` is used once.
17. **Odd spacings:** 1 (8 times), 5 (7), 3 (6), 28 (6), 32 (4), 18 (3), 30 (3), 56 (2), and 7, 9, 21, 26, 34, 44, 80 and 190 once each.
18. **Materials:** four camera files use `.thinMaterial` or `.ultraThinMaterial`, while the rest of the app uses solid faces.
19. **Records and code differ.** 0133 says `NoticeRow` uses `camControl`, the code uses `noticeFace`. 0060 and 0165 are still "proposed" although their work is on `main`.
20. **Music is hidden in a release build.** Its tool shows only in Debug with `-showEditTools`. So a release build cannot show page 08, or Music in the tool strip and on the track (`Edit - No tool open`, `Edit, no tool - Small phone`). The frames are kept.
21. **Split take's pager wraps to two lines** when the script box is 180 wide (iPhone SE upright, any phone in landscape) and at large text. Read from the code, not seen on a phone.
22. **At accessibility sizes the thumb tutorial's bubble covers the bottom of the script box** it explains. Read from the code, not seen on a phone.
23. **Layout can hide why a camera stopped.** The pane is 196 tall, so the second row of that line is cut off until the user scrolls. With the first-time hint showing, the line starts below the fold.

## 10. Limits of this file

- The values come from reading the code. No build was run and no phone was used for this work.
- The system's glass, menus and alerts are not drawn as components. The round discs in the bar only stand in for the glass.
- Inter stands in for SF Pro, and Source Serif 4 for New York.
- `arrow.counterclockwise` stands in for `clock.arrow.circlepath`. `person` and `creditcard` have no drawing yet.
- The widest boards are exported below 2x, because the export stops at 8192 pixels: `00-foundations.png`, `03-rows-and-cards.png` and `09-proposal-camera-in-the-theme.png`. The proposal's sections are also exported one by one at 2x (`09a` to `09g`).
- The microphone menu is an approximation of the system's menu. The keyboard's suggestions on `Split take - Edit sentence` are made up.
- iOS 26 and later may draw Save in the bar as a filled saffron button, because the code uses `.confirmationAction`. It is drawn as saffron text on glass. Check it on a phone.
