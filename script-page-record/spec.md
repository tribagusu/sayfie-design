UI spec for issue #199: the Script page gets the Takes page's header row (one shared `ScriptHeaderRow`), a notice slot under it, and a red floating Record; Share and the footer go.

Written by the ui-designer on 2026-12-13 from the founder's decisions in `eng/decisions.md` ("2026-12-13 - Script page, Split take's bar, onboarding videos and the thumb tutorial") and issue #199. Read with [[decisions]], `design/takes-dark/spec.md`, `design/projects-dark/spec.md` and `design/select-delete/spec.md` section 6 (the floating primaries). **Pen.dev is retired, so these are static HTML/CSS mockups rendered to PNG with headless Chrome** (`mockup/build.mjs`; the SF Symbols are real, from `mockup/symbols.swift`). Nothing in `repo/` changed.

## 1. Exports

| File | What it shows |
|---|---|
| `exports/00-parts-board.png` | The parts: `ScriptHeaderRow` (on, empty, Select mode, AX5 capped and uncapped), Record (rest, pressed, disabled, docked, not chosen), the notice slot (keyboard down and up), the typing row, the contrast numbers |
| `exports/01-sample-from-onboarding.png` | iPhone 16 (393 x 852, 3x). "Try the sample script" landed: the sample's Script page, keyboard down, Record floating |
| `exports/01b-sample-from-onboarding-xr.png` | The same on the iPhone XR (414 x 896, 2x) |
| `exports/02-typing-keyboard-up.png` | Typing: the count live, Save on, Record hidden, the typing row (Hide keyboard) over the keyboard |
| `exports/03-new-script-empty.png` | New script, empty, keyboard hidden: "0 words", Listen and Record disabled |
| `exports/04-long-free-script-notice.png` | A 1,560-word script on Free: the 9-minute line with Get Pro under the header row |
| `exports/04b-notices-stacked.png` | Worst case on Free: Draft not saved over the 9-minute line (33 minutes) |
| `exports/04c-typing-paste-refused.png` | Typing in a long script: only the line typing caused (paste refused) stays; the 9-minute line waits for the keyboard to go down |
| `exports/05-long-free-script-ax5.png` | Screen 04 at AX5: header row and notices capped at accessibility1, Record docked full width |
| `exports/06a-takes-page.png` | The Takes page with the same `ScriptHeaderRow` and the red Record |
| `exports/06b-side-by-side.png` | Script page and Takes page side by side, the shared row outlined |

## 2. What changes, at a glance

| | Today (as built) | New |
|---|---|---|
| Try the sample script | `Router.openSample`: path `[.takes(id)]` | path `[.takes(id), .script(id)]`: lands on the Script page, Back goes to the sample's Takes page, then Projects (open question 2) |
| Under the title | Nothing; the editor | `ScriptHeaderRow` (count + Listen), then the notice slot, then the rule, then the editor |
| Order of title and rule | Title, rule, editor | **Title, header row, notices, rule, editor**: the rule now marks where the script itself starts |
| Footer, keyboard down (`fullFooter`) | Count with read time, Share, Draft not saved, limit line, long advice | **Removed.** Count moves into the header row; the lines move to the notice slot; Share goes |
| Footer, keyboard up (`compactFooter`) | Count, Draft not saved, limit line, long advice, Hide keyboard | **The typing row**: Hide keyboard only (the count is in the header row; the lines are in the notice slot) |
| Share (`ShareLink`, `ScriptCopy.share`, `SharedScript.text`, `shareText:`) | Footer, trailing | **Removed entirely** |
| Record | Takes page only, saffron | Script page and Takes page, **red** (`recFace`), same `FloatingPrimary`, same Record door. "+ New script" stays saffron |
| Takes page header row | `TakesView.headerRow(for:)` | The same pixels, now `ScriptHeaderRow` |

## 3. The shared component: `ScriptHeaderRow`

**Name:** `ScriptHeaderRow` in `Sayfie/Components/ScriptHeaderRow.swift`. Replaces `TakesView.headerRow(for:)`.

```swift
struct ScriptHeaderRow: View {
    let text: String            // what is counted: ScriptCopy.count(of:), or wordsOnly when empty
    let isListenEnabled: Bool
    let listen: () -> Void
}
```

| Page | `text` | `isListenEnabled` | `listen` | Placement |
|---|---|---|---|---|
| Takes page | `script.body` (saved) | `!selection.isActive` | `router.path.append(.listen(script.id))` | The List's first row, `.cardRow()` at the call site, scrolls away (as built) |
| Script page | the typed `text` (live, updates per keystroke) | `hasBody` (trimmed body not empty) | the same route (see the Listen rule, section 7) | Fixed under the title, padding 20 at the sides, wrapped in `.dynamicTypeSize(...DynamicTypeSize.accessibility1)` |
| New script | the typed `text` | `false` until the script exists and has a body (open question 3) | same | as the Script page |

**Inside (unchanged from `headerRow(for:)`):**

| Part | Value |
|---|---|
| Layout | `HStack(alignment: isAccessibilitySize ? .top : .center, spacing: 12)`, `.padding(.bottom, 6)` |
| Count | `subheadlineMedium` (Jakarta Medium 15) `camText2`, `frame(maxWidth: .infinity, alignment: .leading)`, wraps, never truncates |
| Count words | `ScriptCopy.count(of:)`: "62 words · 30 sec to read aloud". **Empty body: `ScriptCopy.wordsOnly`, "0 words"** (NEW rule; `ReadTime` would say "0 sec to read aloud") |
| Listen | `Button(TakesCopy.listen, systemImage: "headphones")`, `.buttonStyle(.disc)`: 44 drawn and touched (grows to 56), `camControl` face, glyph 18 semibold `camText` (to 30), pressed 70% |
| Listen disabled | `.disabled(true)` and `.opacity(EditButtonStyle.disabledOpacity)` (0.45), the Select-mode treatment as built, moved inside the component |
| Hint | `TakesCopy.listenHint` "Reads your script aloud." |

Do not put the `.cardRow()`, the cap or the paddings inside the component: the pages differ there.

## 4. The Script page layout

### Geometry, iPhone 16 (393 x 852), default size, keyboard down (01)

| Zone | y | Detail |
|---|---|---|
| Status bar, bar | 0 to 103 | System bar: Back (previous page's title, saffron; iOS shows "Back" when it does not fit, 04), "Script" (`bar`), Save trailing (disabled until dirty, as built) |
| Restored band | when shown | `NoticeBand` as built, 12 from the bar, 20 at the sides (unchanged, above the title) |
| Title field | 103 to 156 | As built: `fieldTitle` 22, padding 20 / 12, 1 to 3 lines |
| `ScriptHeaderRow` | 156 to 206 | Disc 44 at x 329 to 373; the count at x 20, centred on the disc; 6 under |
| Notice slot | 206 to ... | Only when a line applies (section 5). 2 top, lines 6 apart, 12 under, 20 at the sides |
| Rule | under the slot (206 with none) | `camLine` 1 pt, inset 20 (`ScriptForm.ruleInset`) |
| Editor | rule to the bottom safe area | As built: padding 16, the text at x 21, 8 from the rule, `body` 17 `camText2` (`camText` on Increase Contrast), line spacing 6 |
| Record | 758 to 810 | x 238 to 373 (width follows the label, about 135 rendered; 129 measured on the XR in select-delete). 20 from the trailing edge, 8 above the safe area |
| Home indicator | 818 to 852 | |

On the XR (01b) everything is the same 20-pt geometry, the bar ending at 88 and Record at 802 to 854.

**The editor makes room for Record** exactly as the list does: `FloatingPrimaryPlacement` already applies `.contentMargins(.bottom, 72, for: .scrollContent)` to the content it wraps; a `TextEditor` honours it (check on iOS 18 on the XR and on iOS 27), so the script's last line scrolls to 12 above Record. Mid-scroll, Record covers the trailing end of the lines behind it, the same accepted cost as on the cards (select-delete 6).

### Build

- `ScriptForm` body becomes: `restoredBand?`, `titleField`, `ScriptHeaderRow` + `ScriptNotices` (capped together at accessibility1), the rule, `editor`, and the typing row only while a field has focus. `footer`, `fullFooter`, `compactFooter` and `shareText` go.
- `ScriptView` and `NewScriptView` wrap `ScriptForm` in `.floatingPrimary(TakesCopy.record, systemImage: FloatingPrimary.recordGlyph, hint: ..., look: .record, isShown: focus == nil, isEnabled: hasBody && !dayOne.isCopying) { isChoosing = true }` and `.recordDoor(isChoosing:camera:script:)`.
- `FloatingPrimary` gains a look parameter (`.create` saffron as today, `.record` red). Both pages' Record pass `.record`; Projects' New script passes `.create`.

## 5. The notice slot: where the footer's lines go (the open design problem)

**Decision: under the header row, above the rule, never over the text.** The lines are all about the script's length or its saving, and the length is the header row's own number, so they read as its footnote. They sit in the layout and push the editor down, so they can never cover a line being typed. Above the floating Record they would cover the script's last lines, fight Record for the thumb's spot, and disappear with Record whenever the keyboard is up.

New view `ScriptNotices` (in `ScriptForm.swift`), one `VStack(alignment: .leading, spacing: 6)`, padding 2 top, 12 bottom, 20 at the sides. Each line is the footer's `footnote(_:)` Label as built: glyph 14 on the first text line, 8 to the words, `footnote` 13 `camText2`.

| Order | Line | Words (unchanged unless marked) | Glyph and colour | Keyboard down | Keyboard up |
|---|---|---|---|---|---|
| 1 | Draft not saved | `ScriptCopy.draftNotSaved` | `exclamationmark.triangle`, `footnoteStrong` `rec` (as built) | yes | yes |
| 2 | Limit | `ScriptLimit.full` or `ScriptLimit.pasteRefused` (`.id(refusals)` as built) | `exclamationmark.triangle`, `camText2` | yes | yes |
| 3 | Long script | `ScriptCopy.longAdvice` (over 4,000 words) | `exclamationmark.triangle`, `camText2` | yes, **Pro only** | no |
| 4 | Free take length (NEW on this page) | `TakeLimit.noticeBeforeRecording(readTimeSeconds:plan:)`: "Free takes are 9 minutes long. This script reads in about 12 minutes." plus **Get Pro** | `clock`, `camText2`; Get Pro `footnoteStrong` `accent` | yes, Free and read time over 9 min | no |

Rules:

- **Typing shows only what typing causes** (1 and 2). Lines 3 and 4 are about recording, so they go and come back with Record, on the same focus change. This replaces `ScriptFooter.showsLongAdvice` (compact mode at AX hid the advice; now no size shows it while typing).
- **On Free, line 4 replaces line 3**: the 9-minute limit is the stricter one and says what the long-script line says (04b). On Pro, line 3 shows alone over 4,000 words.
- **Get Pro**: trailing, on the first line's baseline, `fixedSize`, its touch grown to 44 around the line with the layout giving the growth back (`NoticeBand.actionLink`'s trick, so the line keeps its height); opens the existing Get Pro sheet. At the accessibility sizes it moves under the words, 6 below (05).
- The camera keeps its own `TakeLimitNotice` before Record: the Takes page's Record path never passes the Script page.
- Announcements stay as built: `draftNotSaved` and the limit words are posted when they appear.
- New pure rule in SayfieCore replacing `ScriptFooter`: `ScriptNotices.lines(isEditing:draftFailed:limit:words:readTimeSeconds:plan:) -> [Line]`, tested in the package.

## 6. Record

| Part | Value |
|---|---|
| Component | `FloatingPrimary`, new look `.record` (`EditButtonStyle.Look` gains the role, or `FloatingPrimary` takes a `Look` value) |
| Face | **`recFace` #C94A2F (NEW colour set)**; Increase Contrast #B03E26 |
| Label and glyph | `camText` white; "Record" `button` (Jakarta Bold 17), `record.circle` 22 semibold, gap 8, padding 20, 52 tall, radius 8, shadow black 50% y 4 blur 16 (all as built) |
| Pressed | the whole button at 70% (`EditButtonStyle.pressedOpacity`); no second token |
| Disabled | 45% (`EditButtonStyle.disabledOpacity`) |
| Docked (accessibility sizes) | As built in `FloatingPrimaryPlacement`, full width, `.edit` large look in red (05) |
| Action | `isChoosing = true` through `.recordDoor`, the same door as the Takes page (choice sheet, primers, camera) |
| Takes page | The same `.record` look: red on both pages (the decision: red reads "record", saffron "create") |

**Why a new token and not `rec`:** white on `rec` #E1573A is 3.73, which passes Apple's 3:1 for bold text but not 4.5. `recFace` gives 4.66 (white) and stays a red; `rec` remains the camera disc and the red text colour. Drawn as "not chosen" on the board.

| Pair | Ratio |
|---|---|
| White on `recFace` #C94A2F | 4.66 |
| White on `recFace` HC #B03E26 | 5.89 |
| `recFace` on black (the shape) | 4.50 |
| White on `rec` #E1573A (not chosen) | 3.73 |
| `rec` on black (Draft not saved) | 5.63 |
| `camText2` on black (count, lines) | 12.68 |
| `accent` on black (Get Pro, Hide keyboard) | 11.33 |

## 7. States

| State | Header row | Notices | Record | Save |
|---|---|---|---|---|
| Sample from onboarding (01) | "62 words · 30 sec to read aloud", Listen on | none | floating | off |
| Typing (02) | live count | 1, 2 only | **hidden** | on when dirty |
| Empty: New script, or a body cleared (03) | "0 words", Listen off | none | **disabled** | off |
| Long Free script (04) | count | 4 with Get Pro | floating | as built |
| Draft failed and long, Free (04b) | count | 1, 4 | floating | on |
| Paste refused while typing (04c) | count | 2 | hidden | on |
| Restored draft | count of the draft | as applies | floating | on |
| Day 1 copy running | as above | as above | disabled (as on Takes) | as built |
| Script deleted | `EmptyState` as built, no row, no Record | | | |

**Keyboard rule.** Record follows focus, not the keyboard frame: `isShown: focus == nil`. It leaves with the existing transition (opacity plus 8 pt down, opacity alone under Reduce Motion) the moment a field takes focus, and comes back when focus clears (Hide keyboard, a swipe, Save). With a hardware keyboard and focus set, Record stays hidden: focus means "editing".

**Listen rule (Gilfoyle's default, drawn):** Listen reads the saved script. With unsaved changes the hint becomes "Reads your saved script aloud." (NEW). See open question 1.

**The typing row:** 44 tall, black, hairline `camLine` on top, `keyboard.chevron.compact.down` 20 semibold `accent` in a 44 square, 8 from the trailing edge; label "Hide keyboard". Nothing else in it.

## 8. Responsive behaviour

| Size | Behaviour |
|---|---|
| Default to xxxLarge | As drawn; the count wraps beside the disc |
| Accessibility sizes | Header row and notices **capped at accessibility1** (the footer's cap, carried over), top-aligned; Get Pro under the words; Record docked full width (as built). The title and the script scale fully. The Takes page's row stays uncapped (it scrolls away there) |
| 375 to 402 pt phones | Same 20 pt gutters (`DarkCardButtonStyle.gutter`, as the code uses everywhere) |
| Landscape | Unchanged from today: the page is portrait-first; Record floats the same way |

At AX5 (05) the fixed top block (title 2 lines, row 2 lines, the 9-minute line 4 lines) leaves about 3 lines of script above the dock. That is the honest cost; open question 5.

## 9. VoiceOver

Reading order, top to bottom:

1. Back, "Script" heading, Save (as built)
2. The restored band and its Discard changes (as built)
3. Title field: "Title"
4. Count: "62 words, 30 sec to read aloud" (static text)
5. Listen: "Listen", hint "Reads your script aloud." (disabled: "Listen, dimmed"); with unsaved changes "Reads your saved script aloud."
6. Each notice line, in order; Get Pro is its own button: "Get Pro", hint `PlanCardCopy.getProHint(nil)` (as the camera's notice)
7. Script editor: "Script"
8. Record, last: "Record", hint "Asks how you want to record." When disabled, NEW hint "Write or paste your script first."
9. Typing row (only while editing): "Hide keyboard"

Record's appearance and disappearance are not announced (focus change is the user's own action).

## 10. What is removed

- `ShareLink` and the `square.and.arrow.up` button; `ScriptForm.shareText`; `ScriptCopy.share`; `SharedScript` if nothing else uses it.
- The footer's read time: it now lives only in the header row (same words, `ScriptCopy.count`).
- `ScriptForm.footer`, `fullFooter`, `compactFooter`, `ScriptFooter` (replaced by `ScriptNotices`) and its tests.
- `TakesView.headerRow(for:)` (replaced by `ScriptHeaderRow`).

## 11. Open questions (each with my recommendation)

1. **Unsaved changes when Listen or Record is tapped.** Gilfoyle's default: Listen reads the saved script; Record is unspecified, and the camera reads `script.body`, so a user could record words they deleted. Recommendation: **Record and Listen both save first** when the page is dirty and has a body (a tap on either means "done editing"), which keeps "Listen reads the saved script" literally true and removes the mismatch. Fallback if declined: the hint above for Listen, and the same "saved script" wording for Record.
2. **The stack after "Try the sample script".** Recommendation: `[.takes(id), .script(id)]`, so Back reads "My First Video" and the Edit cover's X after the first take lands on the Takes page with the new card (`Router.edit(after:)` already trims to the Takes page).
3. **New script.** It shares `ScriptForm`, so it gets the row and Record. Recommendation: Record on New script saves (creating the script), replaces New script with `[.takes(id), .script(id)]` and opens the door; Listen the same. New script opens with the title focused, so Record first shows after the keyboard goes down.
4. **The 9-minute line on the Takes page too?** The component could take the same notices under the Takes page's row. Not drawn; recommendation: not now, the camera says it before Record.
5. **AX5 space.** Recommendation: keep as drawn. Alternative: at the accessibility sizes drop line 4 from the Script page and leave it to the camera.
6. **The typing row** costs 44 pt for one control. Alternative: `ToolbarItemGroup(placement: .keyboard)`, which looks different on iOS 18 and iOS 26+. Recommendation: keep our row (as built, one look on every iOS).
7. **`recFace` as a new token** versus white on `rec` at 3.73 (Apple's bold 3:1). Recommendation: the new token.
