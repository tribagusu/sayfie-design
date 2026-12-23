Split take's bottom bar after issues #200 and #201: Stop and Record on the main button, and once a sentence is saved, a two-page bar (Play N, Redo N, Finish, or the tools) between a dim < and > at its edges (revised 2026-12-13).

# Split take's bar - design spec

Related: [[decisions]] (2026-12-13, "Script page, Split take's bar, onboarding videos and the thumb tutorial"), issues #200 and #201 in `tribagusu/sayfie-app`, `design/camera-tools/spec.md` (the band, the tool row, landscape), `design/split-take-walk-fixes/spec.md` (the saved panel, Record again).

**Tool:** pen.dev is retired for this team (since 2026-11-23), so these are static HTML/CSS mockups rendered to PNG with headless Chrome. The source is `mockup/` (`node mockup/build.mjs` rebuilds every export; `swift mockup/symbols.swift` renders the SF Symbols first). Every SF Symbol named here was checked to exist with `NSImage(systemSymbolName:)`.

## 1. Exports

| File | What it shows |
|---|---|
| `exports/00-parts-board.png` | The two pages, sentence page states, the swipe, the touch areas, the chevrons' states, the record faces, VoiceOver order |
| `exports/01-before-first-sentence-393.png`, `01b-...-se-375.png` | Nothing saved: the tools as today, "How Split take works", Record |
| `exports/02-recording-sentence-1-393.png`, `02b-...-se-375.png` | Recording sentence 1: the band leaves, the knob shows, the main button says **Stop** |
| `exports/03-sentence-3-saved-393.png`, `03b-...-se-375.png` | Sentence 3 saved: < Play 3, Redo 3, Finish >, Record (sentence 4 in the box) |
| `exports/04-tools-view-393.png`, `04b-...-se-375.png` | The other page: < Size, Speed, Darkness, More >, the chevrons still there as the way back |
| `exports/05-transition-hint-board.png` | How a first-time user learns the chevrons: four frames, Reduce Motion, VoiceOver |
| `exports/06-sentence-3-saved-ax5-393.png`, `06c-...-se-375.png` | Screen 3 at AX5 |
| `exports/06b-ax5-large-content-viewer-393.png` | AX5, Redo 3 held: the Large Content Viewer |
| `exports/07-landscape-sentence-3-saved-852.png`, `07b-landscape-tools-view-852.png` | Landscape (Split take turns; `CameraTurnRule`), both pages in the tool column |

## 2. The bar's two views and when each shows

"The bar" is the tool row's slot on the band (`CameraBottomStack.banded`): 56 pt tall (`toolRowHeight`), 8 pt band inset above, 12 pt to the controls, 16 pt side margins. Nothing else in the stack moves.

| Condition | Bar |
|---|---|
| `recordedCount == 0` | **Tools only**, exactly as today: 4 tiles, no chevrons (01) |
| Recording or saving a clip | Row and band leave the tree and keep their room, as today (02) |
| `recordedCount >= 1`, not recording | **Two pages** between the edge chevrons. Default page: **sentence controls** (03) |
| User taps either chevron or swipes either way on the bar | The other page (04) |
| User taps Record while the tools page shows | The clip records (band hidden); when it stops, the bar comes back on **sentence controls** |
| Sentence player, joining, a sheet | Unchanged (the player covers the chrome; the others hide it as today) |
| `recordedCount` falls back to 0 (an edit deletes the only recording) | Back to tools only, no chevrons |

The page choice is view state (`@State barPage: .sentences | .tools`), reset to `.sentences` whenever `isRecording` turns true. It is not persisted.

Opening the tools page does not open a tool. Switching away from the tools page closes an open tool card (`closeTool()`), the same way a sheet does today (`CameraToolClosers`).

### Sentence controls page

Three tiles that share the width between the two chevrons:

| Tile | Symbol (22 pt, regular) | Label | Action |
|---|---|---|---|
| Play N | `play.fill` | `Play N` | `model.play(N - 1)` |
| Redo N | `arrow.counterclockwise` | `Redo N` | `model.redo(N - 1)` |
| Finish | `film` | `Finish` (never a count) | `finish()` as today (joins, or the Finish sheet when something is not ready) |

**N** is the last recorded sentence: the index of the clip saved most recently (today's `Guidance.saved(index)`, kept after the guidance clears). Recording sentence 2 again makes N = 2.

Tile anatomy is `CameraToolTile` as built: `ToolTileStyle(isActive: false)`, top padding 8, the symbol at 22 pt in a 24 pt frame, 3 pt gap, label `.footnote` (Plus Jakarta Sans 500, 13 pt) in `camText`, `lineLimit(1)`, capped at `.xLarge` with `accessibilityShowsLargeContentViewer`. Widths at 393: tiles 101.7 pt; at 375: 95.7 pt.

States (00):

- **Pressed:** `camControl` face, as every tile.
- **Play N waits** while its clip is still being written (`pendingClip?.sentenceIndex == N - 1`): disabled, icon and label `camText3`.
- **All sentences saved:** Finish's icon and label turn `accent`, label `.footnoteStrong`. This replaces today's prominent saffron Finish in the all-saved panel.
- **Listening:** Play N and Redo N stay enabled; tapping Play stops the model voice first, as today.

### Tools page

`CameraToolRow`'s tiles unchanged inside the page area: Size, Speed, Darkness, More. Once paged, the row has no 16 pt side margins (the chevron columns take the screen's edges instead), so the tiles get (width - 88) / 4: 76.25 pt at 393 and **71.75 pt at 375**. "Darkness" measures 57.6 pt at Large and 66.5 pt at xLarge (the cap), so it fits on the SE with 5 pt to spare (checked in the render; the parts board's SE strip is drawn at xLarge). Before any sentence is saved (no chevrons) the tiles keep today's 16 pt margins and 90.25 / 85.75 pt.

### The guidance slot above the bar

The bar now carries the buttons, so the panels lose the ones the bar repeats:

| Guidance | Before | After |
|---|---|---|
| `.saved(i)` | Message, then Play i, Redo i, Finish | **Message only**: "Sentence N is saved. Breathe, then carry on." in a hugging panel (padding 10 x 14, `camBg` 0.9, radius 8, `.subheadlineMedium`, centred, max width 361). At the accessibility sizes it shortens to "Sentence N is saved." and caps at AX2 (30 pt) |
| `.allSaved` | Message, note, Play all, Finish (primary) | Message, note, **Play all** only. Finish is in the bar, saffron |
| `.finishOnly` | Play shown, Play all, Finish | Play shown (when it is not N) and Play all; nothing when both are absent |
| `.oldWords` | Title, note, Play, Keep it, Finish | Title, note, Play, Keep it. Finish is in the bar |
| `.explainer`, `.listening` | unchanged | unchanged |

## 3. The edge chevrons (revised)

The founder replaced the fixed < > switch: a **<** at the bar's far left and a **>** at its far right, the tiles between them. No page dots: with two pages and both chevrons always on, the tiles themselves say which page this is, and dots would be a third dim mark to read.

- **Place:** two columns flush with the screen's edges, each **44 pt wide and 56 pt tall** (the row's height). The whole column is the touch target, so the glyph can stay small. They never move between pages.
- **Glyph:** `chevron.left` / `chevron.right`, 15 pt bold, centred in the column.
- **Colour:** white at 35% at rest (low emphasis, so the eye goes to the tiles). For Increased Contrast, `camText3` (white 45%) is the floor.
- **Pressed:** `camControl` face, radius 8, and the glyph at full white.
- **Action:** either chevron shows **the other page**. With two pages, < and > do the same thing.
- **Hidden** with the band while recording, and absent before the first saved sentence.

### Tap

Toggles the page. The slide direction follows the chevron: > slides the pages leftward (the other page enters from the right), < slides them rightward. Animation: `.spring(duration: 0.35, bounce: 0)` on the page area's offset; the leaving page also fades to 30%. The page area clips (`.clipped()`) between the chevrons, so nothing slides under them.

### Swipe

- Recognised over the whole bar: `DragGesture(minimumDistance: 20)` as a `simultaneousGesture`, so taps on the tiles and chevrons still win.
- Horizontal only, the box's rule: `abs(width) > abs(height) * 2`.
- **Either direction** goes to the other page; the other page comes in from the side the finger moves away from, following the finger while dragging.
- On release it commits past **60 pt** (the box's sentence swipe) or when the predicted end passes 120 pt; otherwise it springs back.
- Risk to check on device: a swipe that starts on the left chevron, at the screen's very edge, must not start the navigation back swipe. The camera hides the navigation bar (`.toolbar(.hidden, for: .navigationBar)`); if the back swipe still fires, start the bar's drag only from 20 pt in, or disable the pop gesture on this screen.

### Haptic

`.sensoryFeedback(.selection, trigger: barPage)` when a **swipe** commits; none on a tap. The bar is never shown during a take, so this never vibrates while recording.

### Reduce Motion

No slide: the pages cross-fade (`.easeInOut(duration: 0.2)`). Dragging still works, without the follow.

## 4. The main button (#200)

| State | Caption (visible) | Face | VoiceOver label | Hint |
|---|---|---|---|---|
| Ready, shown sentence not recorded | **Record** (was "Resume" once any sentence was saved) | `.record` red disc | "Record sentence 4" | "Records this sentence." (unchanged) |
| Ready, shown sentence recorded | Record again (unchanged) | `.recordAgain` saffron disc (unchanged) | **"Record sentence 2 again"** (founder, 2026-12-13; was "Record again") | unchanged |
| Recording a new sentence | **Stop** (was "Pause") | `.stop`: Full take's 28 pt red square, radius 6, see-through plate | "Stop, sentence 4" | "Saves this sentence and shows the next one." (unchanged) |
| Recording over a saved sentence | **Stop** | new `.stopReplacing`: the same square in `accent` (keeps today's saffron "this replaces" signal) | "Stop, sentence 2" | "Saves this sentence in place of your earlier recording, and shows the next one." (unchanged) |

`SplitTakeCopy.caption` returns "Stop", "Record again" or "Record". `RecordFace.splitTake` maps recording to `.stop` / `.stopReplacing`; `.pause` and `.pauseReplacing` have no other user and can go. "Record again" in the sentence player is unchanged (words and colour). UI tests that find "Pause" or "Resume" move to the new labels.

Finish: visible label "Finish"; VoiceOver label "Finish", value "joins 3 sentences" (VoiceOver reads "Finish, joins 3 sentences, button"), hint "Joins your sentences into one video." The count in the value follows `recordedCount`.

## 5. How a first-time user learns the chevrons (05, revised)

No text card, and no saffron state that stays.

1. **0.0 s, Stop:** the first sentence saves. The band fades back in with the **tools page**; the tiles move in from the 16 pt margins to make room for the dim < and > at the edges.
2. **0.3 s to 0.65 s:** the tools slide out to the left and Play 1, Redo 1, Finish slide in from the right (the > tap's animation). The chevrons do not move.
3. **0.65 s to 1.45 s:** both chevrons **pulse once** together: to `accent` at 115% scale with a soft glow (`accent` at 80%, 6 pt), then back (0.8 s, ease in out).
4. **From 1.45 s:** dim again, for good.

Once per install, on the first saved sentence: a `Settings` flag (`splitTakeBarHintShown`) is set when the pulse has played. Later saves change the numbers in place (a 0.15 s cross-fade on the label).

- **Reduce Motion:** steps 1 to 2 become a 0.2 s cross-fade; step 3 is the colour change alone, by opacity, no scale.
- **VoiceOver:** the first save's announcement adds one sentence, once: "Sentence 1 saved. Sentence 2 of 9. The camera tools are behind Show tools." Later announcements are as today.

## 6. VoiceOver

**Decision: one button, not an adjustable element.** The > is a button labelled "Show tools" on the sentence page and "Show sentence controls" on the tools page; the < is hidden from VoiceOver (`accessibilityHidden(true)`). The two chevrons do the same thing, so two buttons would be the same stop twice. Adjustable was rejected: it means "a value on a scale" (swipe up or down to change), which a two-page toggle is not, and its gesture is harder to find than a double-tap. In landscape the down chevron is the button and the up chevron is hidden. UI tests find the button by an identifier (`splitTakeBarSwitch`), since XCUITest still sees hidden views.

Order on the sentence page (portrait): saved line, Play N, Redo N, Finish, the > button, Flip camera, Record, Listen. On the tools page: saved line, Size, Speed, Darkness, More, the > button, Flip, Record, Listen.

| Element | Label | Value | Hint | Traits |
|---|---|---|---|---|
| Play N | "Play sentence N" | | "Plays your recording of sentence N." | button |
| Redo N | "Redo sentence N" | | "Goes back to sentence N." | button |
| Finish | "Finish" | "joins N sentences" | "Joins your sentences into one video." | button |
| > (sentence page) | "Show tools" | | "Shows Size, Speed, Darkness and More." | button |
| > (tools page) | "Show sentence controls" | | "Shows Play, Redo and Finish." | button |

- After a switch, VoiceOver focus stays on the > button (its label has changed), so a second double-tap goes back. Use `@AccessibilityFocusState`.
- The hidden page's tiles are out of the tree (not just offset), so VoiceOver and XCUITest never meet them.
- Large Content Viewer: every tile and both chevrons (a chevron shows its button's label with the glyph).

## 7. Sizes and Dynamic Type

| Part | Large | AX5 |
|---|---|---|
| Tile labels | footnote 13 | capped at `.xLarge`, 15 pt; Large Content Viewer on hold (06b) |
| Tile symbols, edge chevrons | 22 / 15 pt | unchanged (fixed sizes, as the tools) |
| Record caption | footnote semibold 13 | capped at AX2, 27 pt; the stack grows 18 pt upward (06) |
| Pager | footnote semibold 13 | capped at `.xxxLarge`, 19 pt (unchanged) |
| Saved line | subheadlineMedium 15 | short form, capped at AX2 30 pt, inside the panel cap (`PanelCap`) |

Increased Contrast: the band and the saved panel go to opacity 1, as the band and the panels do today; the chevrons go from white 35% to `camText3`.

## 8. Landscape (07, 07b)

`CameraLandscapeLayout` as built, with one change once a sentence is saved: the tool column gains an **up chevron at its top and a down chevron at its bottom**, each 44 pt tall across the column's 76 pt, in place of the band's 8 pt insets. Band height 4 x 56 + 3 x 4 + 2 x 44 = 324 pt (today 252), centred on the record column, inside the 356 pt between the margins. The layout needs the extra 72 pt passed in (for example a `paged` flag). The sentence page's three tiles are vertically centred in the four tiles' room, so the chevrons stay put. The swipe runs **up or down along the column**, same thresholds; either direction goes to the other page. Before the first save the column is as today. The saved line sits at the bottom of the 280 pt slot, wrapping to two lines.

## 9. Tokens used

`camBg` #1A1A1A (band at 0.85, panels at 0.9), `camText` white, `camText3` white 45%, `camControl` white 18% (pressed), `accent` #F0B449 (the one-time pulse, Finish when all saved, the replacing Stop), white 35% (chevrons at rest, a literal like the pager's arrows; `camText3` under Increased Contrast), `rec` #E1573A (Record, Stop), radius 8 (`Theme.radius`). Type: Plus Jakarta Sans via `themeFont` (`.footnote`, `.footnoteStrong`, `.subheadlineMedium`). No new colours.

## 10. Decisions and open questions

Answered by the founder (2026-12-13): keep the saved line; N follows the last recorded sentence; Record again's VoiceOver label is "Record sentence 2 again"; Play all stays only in the all-saved panel; the landscape swipe is vertical.

Open:

1. **The left-edge back swipe:** a swipe on the bar that starts on the < at the screen's edge could start the navigation back swipe. Check on the XR before building; the fallbacks are in section 3.
2. **A white 35% literal or a token:** the chevrons' rest colour is a new value. Add a `camText4` token, or keep it a literal as the pager's arrows do?
