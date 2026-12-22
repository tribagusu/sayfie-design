Cover tabs UI spec (2026-11-30): Cover becomes a Pro tool with a short pane on Free; on Pro its pane gets two tabs, Layout and Text, that each fit the 402 x 874 pane at Large with nothing cut; the text color row gets six basics, More colors (the iOS picker) and one saved color; Save to Photos sits in the top bar where Export is and says Saved.

**Status: proposed, waiting for the founder's approval.** Drawn as HTML/CSS mockups rendered to PNG with headless Chrome (pen.dev retired 2026-11-23). Nothing in `repo/` changed.

# Cover tabs - spec for engineers

Related: [[brand]], `design/edit-page/` [[spec]] (section 05, the cover crop; the pane geometry; the tabs and segmented control), `design/pro/` [[ux]] (short panes, Get Pro, the PRO tag), `design/landscape-player-trim/` (the same mockup method), records 0060 (pane, short pane, tabs), 0068 (Cover), 0097, 0099.

---

## 1. Files

| What | Where |
|---|---|
| Exports (single phones at 3x, boards at 2x) | `design/cover-tabs/exports/*.png` |
| Today's screens (simulator 402 x 874), the evidence | `design/cover-tabs/current/*.png` |
| Tokens, type scale (Large, XXXL, AX5), the page, the pane, every number below | `mockup/lib.mjs` (`geo()`, `PANE`, `BASICS`) |
| Screens, anatomy overlays, the board, the contrast pairs | `mockup/screens.mjs` |
| Rebuild: `node design/cover-tabs/mockup/build.mjs [id-prefix]` (prints each body's visible height and overflow, then the contrast table) | `mockup/build.mjs`, `style.css`, `html/` |
| SF Symbols, each checked to exist and rendered: `swift design/cover-tabs/mockup/symbols.swift` | `mockup/assets/symbols/` |

Read from the app (tf-main): `CoverPaneBody.swift`, `CoverProSheet.swift`, `CoverStage.swift`, `TakeView+Cover.swift`, `TakeView+Pane.swift`, `TakeView+Bar.swift`, `CoverApply.swift`, `CoverTextRenderer.swift`, `CoverTextRider.swift`, `ShortPaneBody.swift`, `PaneTabs.swift`, `PaneSegmented.swift`, `PaneSlider.swift`, `PaneStepper.swift`, `PaneBar.swift`, `NoticeRow.swift`, `HintNotices.swift`, `ExportPill.swift`, `ExportSheetView.swift`, `ToolStrip.swift`, `CustomizeBody.swift`, `CustomizeColorTab.swift`, `PhotosPrimerView.swift`, `SaveToPhotosView.swift`, `EditButtonStyle.swift`, `Theme.swift`, `Theme+Type.swift`; SayfieCore `TakeCover.swift`, `ShortPaneCopy.swift`, `PaneLayout.swift`, `EditTool.swift`, `PhotosFailure.swift`, `ExportSheet.swift`, `Captions.swift`.

## 2. Exports

| # | File | Shows |
|---|---|---|
| 00 | `00-board-cover.png` | Now (top and scrolled) against proposed: Layout, Text, Free short pane, picker, save question, saved color, saving, saved |
| C1, C2 | `C1-layout-tall.png`, `C2-layout-wide.png` | Layout tab, 9:16 and 16:9 |
| C3 | `C3-text-basic-nothing-saved.png` | Text tab, a basic color (Saffron) chosen, the saved slot empty |
| C4 | `C4-text-saved-color-in-use.png` | Text tab, the saved color (teal) in use, Outline style |
| C5 | `C5-text-new-color-save-ask.png` | After the picker closed on a new color: "Save this color for next time?" with Save color |
| C6 | `C6-text-new-color-replace-ask.png` | The same when a color is already saved: "Replace your saved color with this one?" with Replace |
| C7 | `C7-text-color-saved.png` | After Save color: the slot holds it, "Color saved." |
| C8 | `C8-picker-open.png` | More colors tapped: the iOS picker at its medium detent (a sketch; iOS draws it), the title changing color live |
| S1, S2 | `S1-save-saving.png`, `S2-save-saved.png` | Save to Photos: saving, saved |
| S3, S4 | `S3-photos-primer.png`, `S4-photos-switched-off.png` | Photos not asked yet (the primer); Photos switched off |
| S5 | `S5-save-failed.png` | The save failed (here: no space) |
| F0 | `F0-free-strip-cover-pro.png` | Free: the tool strip, Cover wears PRO |
| F1, F2 | `F1-free-short-pane.png`, `F2-free-short-pane-kept.png` | Free: the Cover short pane, without and with a kept cover |
| A1, A2 | `A1-text-ax5.png`, `A2-text-ax5-scrolled.png` | Text tab at AX5, top and scrolled to the end |
| N1, N2 | `N1-text-anatomy.png`, `N2-layout-anatomy.png` | Sizes and the VoiceOver order |
| N3 | `N3-color-row.png` | The color row at 2.4x in its four states |

---

## 3. What is wrong today, and why

On the 402 x 874 simulator the pane body is **284 pt** (stage 292, playback 36, track 64, bar 48; `PaneLayout.stageHeight`). Today's single column needs about 390: shape, hint, Crop row, hint, TEXT with the dots, the field, the style tiles with names and PRO tags, Size. So at the top the style tiles are cut at the bottom edge, and once scrolled the crop hint is cut at the top (`current/cover-tall-top-*`, `cover-tall-scrolled-*`). Splitting the pane into two tabs is the fix: each tab is measured to fit at Large (section 5), and the cut never happens on this phone.

## 4. Pro and the short pane (founder's decision 1 and 2)

- `EditTool.isProTool` gains `.cover`. The Cover tile wears the PRO tag on Free (filled) and in the Welcome Month (outlined), as Captions and B-Roll do (F0). The pane bar shows "Cover" with the tag (`PaneBar.mark`).
- **Free:** a tap on Cover opens `ShortPaneBody(tool: .cover)` (F1). The stage shows the live picture, as the other short panes do; no still, no shape, no top bar pill.
- **Inside the full pane every style is free.** The PRO tags on the four style tiles go, and so does the Pro styles sheet: `CoverProSheet`, `proStyle`, `onProStyle` and `onProStyleChosen` are removed with their copy (`CoverCopy.proTitle`, `proSentence`, `proKeep`, `sample`).

### Short pane (F1, F2)

Same component, same order as Captions and B-Roll: headline, sentence, kept line (only when the take has a cover), teaser, Get Pro, Not now.

| Part | Value |
|---|---|
| Headline | "The picture people see first", `.bar` (Bricolage 600 18) `camText` |
| Sentence | "Pick a moment, add a title and save it to Photos." `.row` `camText2`, one line at Large |
| Kept line | "Your cover is kept. Changing it needs Pro." `.row` `camText2` |
| Teaser | Two `CoverThumbnail`s side by side, 8 apart, both 72 tall: 9:16 (40.5 x 72) and 16:9 (128 x 72), the frame under the playhead (the kept cover's frame and crop when there is one), "Your title" in Band; radius 4. One VoiceOver element: "Cover examples, tall and wide", trait image |
| Get Pro / Not now | As every short pane (record 0097) |

Height at Large: 262 without the kept line, 281 with it, inside the 284 body, so Not now is never cut on this phone (F2). The body is a `ScrollView`, as every pane body (it is a plain `VStack` today; make it scroll, so AX sizes and the SE never push the bar off).

## 5. The full pane on Pro

### Page geometry (unchanged)

| Part | 402 x 874, Large | AX sizes |
|---|---|---|
| Top bar | 62 to 106 | same |
| Stage | 116 to 408 (292) | 116 to 343 (26%, 227) |
| Playback row, track | 36, 64 | 36, 64 |
| Pane body | 508 to 792 (**284**) | 443 to 792 (349) |
| Pane bar | 48 | 48 |

### Tabs (founder's decision 3)

- **Component: the existing `PaneTabs`** (Customize already uses it): names packed left from x 16, 20 apart, `.rowBold` 14, the active one `camText` with a 2 pt white line under it, the others `camText2`, a `camLine` hairline across, 36 tall, 44 to the touch, the Tab bar trait. It sits at the top of the body; only the tab's content scrolls under it, as in `CustomizeBody`.
- **Why tabs, not a segmented control:** `PaneSegmented` is for a value the user picks (9:16 or 16:9 is one, inside Layout); tabs are places he goes. Using both kinds of control for the two meanings keeps them apart, and the Shape choice in Layout is already a segmented control, so a segmented row above it would read as two choices of the same kind.
- **A third tab later:** the row is a horizontal `ScrollView` already. At Large "Layout" and "Text" take 150 of 402; a third and a fourth short name fit with no scroll; past that the row scrolls and the last name shows half cut, which says there is more. Names stay one word.
- **Which tab opens:** Layout the first time in a page visit, then the tab last used (the page keeps it, as Customize's tab), since a user who is styling text and closes the pane comes back to text.
- Switching tabs never changes the draft.

### Layout tab (C1, C2, N2)

Top 12, then:

1. **Shape:** `PaneSegmented` **full width (370)**, labels "9:16 Tall" and "16:9 Wide" with `rectangle.portrait` and `rectangle` (14, regular) before them (the `symbols` parameter that exists). Was 220 wide with no glyphs; a picture of the shape helps a reader who does not know "9:16". 30 drawn, 44 to the touch.
2. 8, **Crop row**, unchanged: "Crop" `.footnoteStrong`, the compact stepper (148), Reset (small secondary, disabled at 100%). Stacks at AX sizes as today.
3. 12, **two how-to lines**, 8 apart, `.caption` `camText2`, each with a 14 pt `camText2` glyph in a 16 slot, 8 before the words: `hand.pinch` "Drag and pinch the picture to crop it."; `arrow.left.and.right` "Scroll the track to pick the moment." The glyphs are hidden from VoiceOver.

Height 172 of 248 at Large: nothing scrolls, and the tab is calmer than today's column.

### Text tab (C3 to C7, N1)

Top 10, then:

1. **Text field:** `CoverTextButton` as today, 40 tall, full width; tap opens the rider on the keyboard (unchanged).
2. 12, **Styles:** the five tiles, 64 x 40, 8 apart, packed left, 44 to the touch, the chosen one with the 2 pt `accent` ring inside. **No names under the tiles and no PRO tags.** Each tile draws "Aa" in its style **in the chosen text color** (`CoverTextRenderer.swatch` gains a color), so the row is also a preview. Reason for dropping the names: they cost 23 pt, which is what lets the tab fit, and "Serif" or "Soft" says less to a learner than the drawn letters. VoiceOver keeps "Band style" and so on.
3. 12, **Color row** (section 6), 44.
4. 8, **Size:** `PaneSlider` as today (65).
5. 10 bottom.

Height **245 of 248** at Large: everything shows, nothing is cut. On the XR (body 298) there are 17 pt more. On an SE (body 240) it scrolls, as every pane there does.

## 6. The text color row (founder's decision 4)

### Layout (N3)

One row of eight 44 x 44 cells, left to right:

| Cell | Look | Tap |
|---|---|---|
| **More colors** | A 28 hue ring (the conic spectrum, 5 pt thick) with a 18 disc in the middle: `camBg` when the text color is a basic or the saved one; the text color when it came from the picker, and then the white selection ring | Opens the iOS color picker |
| **Saved color**, empty | A 28 dashed circle, 1.5 pt `camText2`, `plus` 12 semibold `camText2` | Opens the picker too (the only way to fill it starts there) |
| **Saved color**, filled | A 28 disc of that color with the 1 pt `camLine` rim | Uses it |
| Divider | 1 x 24 `camLine`, 8 each side | |
| **Six basics** | 28 discs with the 1 pt `camLine` rim (so Black shows on `camBg`) | Uses it |

The chosen cell wears a **2 pt white ring of 36** around its disc (Customize's color discs use the white ring too: white means "where you are"). Width: 8 x 44 + 17 = 369 of 370.

**The six basics, in order:** White `#FFFFFF`, Black `#111111`, Saffron `#F0B449`, Yellow `#FFE14D`, Red `#EF4444`, Blue `#4FC3F7` (neutrals first, then the brand color, then warm to cool; the hexes after Saffron are the captions' highlight palette, so the app has one set of named colors). `TakeCover.colors` becomes this list and `CoverCopy.colorNames` becomes those six names. Black keeps today's Ink hex, so old covers in Ink match it. An old cover in today's pale Sky (`#CFE7FF`) is simply a picker color: it shows in the hue ring's middle.

**Why More colors and the saved slot come first:** they never move when the list of basics changes, and on a narrow phone (an SE's 343) the basics scroll sideways in the space left while these two stay pinned, so the two special cells are always in reach.

### The picker (C8)

- `UIColorPickerViewController` presented as a sheet (wrapped for SwiftUI), **medium detent** (large allowed), `supportsAlpha = false`, `selectedColor` = the text color now, `title = "Text color"`. In medium the sheet starts near y 437, so the stage and its title stay visible above it.
- **Live:** `colorPickerViewController(_:didSelect:continuously:)` writes `draft.text.color` (sRGB, as a `UInt32`), so the cover changes while the finger moves. Closing the sheet keeps the color (the system picker has no Cancel; the pane's ✕ still drops the whole draft).
- The eyedropper works on the stage: picking a color from the take's own frame is a nice match.

### Saving one color (the ask after the picker)

**Decision: an explicit question with a word button, shown at the moment it matters, in the pane's notice slot.** When the picker closes and the text color is not a basic and not the saved color:

| Saved slot | Notice (in-pane `NoticeRow`, above the bar) | Button |
|---|---|---|
| Empty | "Save this color for next time?" | **Save color** |
| Holds another color | "Replace your saved color with this one?" | **Replace** |

- Tap the button: the color goes into the slot (it replaces the old one: one saved color, the founder's rule), the slot now wears the selection ring, the hue ring's middle goes back to `camBg`, and the notice becomes "Color saved." for 2 s (C7).
- The question **stays** until it is answered, another color is chosen, the tab changes or the pane closes. It is not timed: a slow reader must not lose it.
- While it shows, the tab's `ScrollView` gets a bottom inset of the notice's height (`safeAreaInset`), so Size can still be scrolled into view above it.
- Secondary paths: a long press on the hue ring (when it holds an unsaved color) shows a context menu with "Save color"; VoiceOver gets the same as a custom action.

**Why this and not the alternatives:**

- **Tap the saved slot to save** (fewer pieces): the same tap would mean "use my saved color" when the slot is full and "save over it" when a picker color is on, so a user going back to his brand color could wipe it. Rejected as a destructive ambiguity.
- **Long press only:** invisible; most users never find it. Kept only as the second path.
- **Save automatically the last picker color:** nothing to learn, but trying a color for one video would silently replace a color kept on purpose. Rejected.
- **A "Save color" button always in the row:** no room; the row is full at 8 cells, and a header line would push Size out of the tab.
- **Inside the picker:** the system sheet takes no buttons of ours.

**Where the saved color lives:** one `UInt32` in `UserDefaults` (`cover.savedTextColor`), app-wide, the same on every take. It stays on the phone (no iCloud key-value store), in line with the privacy rule. Removing it is not offered (open question 5).

### What the color paints (CoverTextRenderer, a behavior change)

The founder's rule: the color paints the **letters**; styles with a box or an outline keep their own look. Today Band and Block fill their box with the color and pick ink or white letters; that changes to:

| Style | Letters | Its own part |
|---|---|---|
| Band | The color | Rounded band, black 80% under light letters, white 92% under dark ones (the existing `isLight` test) |
| Block | The color | Square box, `#111111` under light letters, white under dark ones |
| Outline | The color | Stroke black; white under dark letters, so they keep an edge |
| Soft, Serif | The color | Their shadows, as today |

Contrast, worst case (letters on Band over a white picture): White 12.6, Black 15.8, Saffron 6.8, Yellow 9.7, Red 3.2, Blue 6.3; the cover's text is large text, so 3 : 1 is the bar, and every basic passes (`build.mjs` prints it). A picker color can be anything; that is the user's choice. Old cover images already written do not change; a cover reopened and saved again is drawn the new way (open question 2).

## 7. Save to Photos (founder's decision 5)

### Where: the top bar, in Export's place

While the Cover pane is open (Pro only), the top bar's trailing slot, which is empty today because Export hides while a pane is open, holds a **Save to Photos** pill: `camControl` face, radius 8, 30 drawn, 44 to the touch, `square.and.arrow.down` 14 bold + "Save to Photos" `.footnoteBold` `camText`, 10 padding, 5 gap (Export's own measures, a quiet face instead of Export's white so it never reads as the page's main action; ✓ stays the pane's).

Why there: it shows on **both tabs** and at every scroll, it sits right above the picture it saves, it takes nothing from the 284 pt body, and adding tabs later never moves it. In the pane body it would scroll away or cost a row; in the pane bar there is no room between ✕, the name and ✓.

### What it saves, and the draft

- It saves **the cover exactly as on screen**: the still under the playhead, the shape, the crop and the text, rendered as `CoverApply` renders on ✓ (video pixels).
- Order: render, add to Photos (add-only access), and **only when that worked**, keep it on the take: write it as the take's cover as ✓ does, and make it the pane's new starting point. The pane stays open.
- So after a save, ✕ drops only changes made after the save, and the Export sheet's Cover image switch adds this same picture. "Saved" then means saved everywhere, which is the founder's point: today a user learns only at Export whether and where the cover went.
- If the save fails, nothing on the take changes.

### States

| State | Pill | Elsewhere |
|---|---|---|
| Ready | `square.and.arrow.down` "Save to Photos" | |
| Saving (S1) | A 13 pt spinner + "Saving…", min width 92, not tappable; shown at once and for at least 0.4 s so it never flickers | ✕ and ✓ wait until it ends |
| Saved (S2) | `checkmark` 13 + "Saved", not tappable | The in-pane notice "Saved to Photos." for 3 s, announced to VoiceOver |
| Changed after a save | Back to "Save to Photos" as soon as the shape, crop, frame or text changes | |
| Photos not asked yet (S3) | The dark Photos primer as a sheet, worded for a picture: "Sayfie adds the cover picture to your Photos library. It can only add; it never sees your photos." Allow adding to Photos asks iOS, then saves at once | |
| Photos switched off (S4) | The primer's switched-off state, as today: "Adding to Photos is switched off", Open Settings, Not now | |
| Failed (S5) | Back to ready | Alert "Couldn't save to Photos" with `PhotosFailure`'s message, worded for a picture (`.other`: "Photos couldn't save the picture. Try again."); OK |

While the text is being typed (the rider is up) the pill stays and saves the words so far.

### Accessibility

Label "Save cover to Photos"; while saving, value "Saving"; when saved, label "Saved to Photos" and the trait not enabled. At accessibility sizes the pill shows its glyph alone (`checkmark` when saved) in a 44 x 30 face, with `accessibilityShowsLargeContentViewer()`, as the strip's tiles do (A1).

### The Export sheet

The Cover image switch stays, unchanged (founder's decision).

## 8. Responsive and Dynamic Type

- **XR (414 x 896):** body 298; both tabs fit with room to spare.
- **SE (375 x 667):** body 240; the Text tab scrolls (as Captions, Cover and B-Roll do there today). The color row's basics scroll sideways after the two pinned cells; the style tiles flex down to 62 wide.
- **AX sizes (A1, A2):** the stage takes 26%, the body 349. The tab names grow, so `PaneTabs`' fixed `.frame(height: 36)` must become a minimum height (64 at AX5 in the mockup); today it would clip the names (worth a check on the XR, Customize has the same row). The field, the Size label and value grow; the tiles, the color cells and the slider's knob stay their size. `PaneSlider`'s end words ("Smaller", "Larger") hide at accessibility sizes, because at AX5 they leave the rail no room; VoiceOver still reads the value. The Text tab then runs 11 pt past the body and scrolls, with the indicator. The Crop row stacks as today.
- Bar title and pane name stop at XXXL, as today.

## 9. Accessibility

- **VoiceOver order in the pane** (N1): the bar's name "Cover" (with "Pro" in the month), then the tabs (Tab bar; each tab a button with Selected), then the tab's content top to bottom, then ✕ and ✓ last, as every pane.
- Text tab: the field (unchanged), the five styles ("Band style" ... with Selected), the color cells, the Size slider (one adjustable element, unchanged).
- Color cells: "More colors", hint "Opens the color picker."; with a picker color on it, value "Selected, your color" and the custom action "Save color" (or "Replace saved color"). Saved slot empty: "Saved color, empty", hint "Pick a color, then save it here."; filled: "Saved color" (+ Selected). Basics: their names (+ Selected).
- Notices are announced (`HintNotices` does it). The save question's button is reachable by swiping after the content, before ✕ and ✓; it does not time out.
- Targets: every cell, tile, tab and the pill 44 x 44 or more.
- Contrast (`build.mjs`): hints and inactive tabs `camText2` on `camBg` 11.2; pill words on `camControl` 9.9; the notice's accent button on `camControl` 5.3; the empty slot's dashed ring and the white selection ring pass 3 : 1 for non-text. Black's disc sits at 1.08 against `camBg` and is found by its `camLine` rim, as in today's row.
- Reduce Motion: the tab line and the slot fill cross-fade instead of sliding.

## 10. Copy

| Where | Words |
|---|---|
| Tabs | "Layout", "Text" |
| Shape | "9:16 Tall", "16:9 Wide" (unchanged) |
| How-to lines | "Drag and pinch the picture to crop it.", "Scroll the track to pick the moment." (unchanged) |
| Picker title | "Text color" |
| Save question | "Save this color for next time?" / **Save color**; "Replace your saved color with this one?" / **Replace** |
| After saving a color | "Color saved." |
| Pill | "Save to Photos", "Saving…", "Saved" |
| Notice | "Saved to Photos." |
| Primer (picture) | "Keep a copy in Photos" / "Sayfie adds the cover picture to your Photos library. It can only add; it never sees your photos." |
| Failure | "Couldn't save to Photos" / `PhotosFailure` (picture wording for `.other`) |
| Short pane | "The picture people see first" / "Pick a moment, add a title and save it to Photos." / "Your cover is kept. Changing it needs Pro." |
| VoiceOver | "More colors", "Saved color", "Saved color, empty", "Save cover to Photos", "Cover examples, tall and wide", color names White, Black, Saffron, Yellow, Red, Blue |

Spelling: "color", as the Customize tab already shows on screen (open question 6).

## 11. What goes in the code

- SayfieCore: `EditTool.isProTool` adds `.cover`; `ShortPaneCopy.words(for: .cover)`; `TakeCover.colors` and `CoverCopy.colorNames` to the six basics; new copy for the tabs, the question, the pill and the primer's picture wording; a `SavedTextColor` rule (is this color basic, saved, or new; what the question says) tested in the package.
- `CoverPaneBody`: `PaneTabs` + a `ScrollView` per tab (Layout, Text), as `CustomizeBody`; the color row; the swatches in the chosen color; no PRO tags, no Pro sheet.
- `CoverTextRenderer`: the letters take the color in every style; Band, Block and Outline keep their own part (section 6).
- `TakeView+Bar`: with the Cover pane open on Pro, the Save to Photos pill in Export's slot (`sharedBackgroundVisibility(.hidden)` on iOS 26, as Export).
- `NoticeRow` / `HintNotices`: an action with its own label and symbol (today only Undo), and a notice that stays until dismissed.
- `ShortPaneBody`: the Cover teaser (two `CoverThumbnail`s); the body becomes a `ScrollView`.
- `PaneTabs`: min height instead of a fixed 36. `PaneSlider`: end words hidden at accessibility sizes.
- `PhotosPrimerView`: the thing added as a parameter (video or picture).

## 12. Open questions

1. **Save to Photos also keeps the cover on the take** (recommended, section 7). The alternative: it saves the picture only and the take changes only on ✓. I think that is a trap: the user sees "Saved", taps ✕, and Export later adds the old cover. Confidence: medium-high.
2. **The color now paints the letters on Band and Block too** (my reading of "style dengan kotak atau outline tetap pakai tampilannya sendiri"). The other reading: Band and Block keep today's behavior (the color fills the box). This changes how a cover looks when reopened and saved again. Founder to confirm.
3. **A kept cover on Free:** the Export sheet's Cover image switch keeps working for a cover made while Pro (the "everything made while Pro stays" rule), and the short pane says it is kept. Recommended; confirm.
4. **Style names dropped** under the tiles to make the Text tab fit. If the founder wants them back, the tab scrolls by about 20 pt at Large on this phone.
5. **Removing the saved color** is not offered (the founder's rule is only "a new one replaces the old"). A long-press "Remove" is easy to add if wanted.
6. **"color" or "colour":** the app shows "Color" on the Customize tab today, but `CoverCopy` has a "Colour" fallback and the founder writes "colour". One spelling for the whole app should be picked; this spec uses "color".
7. **The system picker's own favorites:** in its large detent, iOS shows its own row of saved swatches with a plus. We cannot hide it. It is harmless but is a second "saved" place; worth a look on the XR.
8. **Duplicates in Photos:** Save to Photos and then Export with the Cover image switch on adds the same picture twice. The Export row could say "Already saved to Photos" and default to off in that case; not drawn.
