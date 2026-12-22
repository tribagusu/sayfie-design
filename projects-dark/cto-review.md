Gilfoyle's review of theme round 4's design (Projects, New script, the Script page and the camera primer, dark): what the two designers agree on, my calls where they differ, the long-script test the founder walks on the XR, and what the build takes from here.

# CTO review: Projects and Script, dark

Reviewed 2026-10-17, the day the design was drawn. Inputs: `brief.md`, `ux.md` (ux-designer), `projects-dark.pen`, `exports/`, `spec.md` (ui-designer). Nothing in `repo/` changed. I checked the claims that decide the build against the code on `main` (`4bda170`): the global bar appearance, the brown window tint, `.borderedProminent` on Listen and the voice guide, `Color.accentColor.opacity(0.3)` for Listen's spoken word, the generated launch screen, the root's `.preferredColorScheme(.light)`. All five hold.

## What both agree on, and I accept

- **Projects mirrors the Takes page.** Black page, `camBg` cards 4 pt radius, 20 pt side margins under the large title, a 64 pt picture at the leading edge, **More** with "Delete project" in place of the chevron, the swipe kept as iOS's second route (tinted red on the button, as the Takes walk found). The picture is the **newest finished take's** thumbnail (the cache Takes already writes); a script with no take shows a `camControl` tile with `text.document`.
- **The marks fold into one line** after a 6 pt saffron dot ("Split take in progress · 1 unfinished take · Draft"), `captionStrong` 12 in `camText`. Chips go: a `camControl` chip on a `camBg` card is 1.76 : 1.
- **The first launch keeps its two buttons** ("Try the sample script" saffron, "New script" grey), no placeholder project card.
- **The editor gets a compact footer while the keyboard is up** (one 44 pt row: the count, "Draft not saved" when it applies, **Hide keyboard**); Share returns with the keyboard down. Today nothing on screen puts the keyboard away.
- **The camera primer becomes a fitted dark sheet** like Export and Record choice: `IconTile` 44 with `video` in `accent`, "Still works:" above Open Settings so the two actions sit together, `mint` checks at 5.32 : 1 on `camBg`.
- **Save is hidden on "This script was deleted"** (today it can stay enabled and does nothing).
- **Variant D is both designers' pick for the long script** (below).

## Where they differ, my calls

- **Card title:** `ux.md` Jakarta SemiBold 15, drawn Bricolage SemiBold 16 (`barCompact`). **Bricolage 16**: a project name is a title, in the family of its own large title and of the Edit page's top bar.
- **Empty state:** `ux.md` centred with the buttons inline, drawn left aligned with the buttons in the dock (01b; 01b-alt for comparison). **Docked (01b)**: thumb reach, and the same place as Record on the next page.
- **AX sizes:** `ux.md` lets everything flow; drawn: the card's words under the picture, `IconTile` hidden, the primer's actions pinned, the footer text capped at AX1. **As drawn**: user titles are sentences and would wrap to six lines beside a 64 pt picture at AX5; the primer's one action must stay on screen.
- **Restored notes:** `ux.md` two plain lines, drawn a notice band. **The band**: loose grey lines above the title read as script on black.
- **The title prompt** "Give it a name" in `camText2` reads close to a typed title. `camText3` would be 4.43 : 1, under AA for 22 pt SemiBold. **Kept `camText2`**; judged on the walk with 02.

## The open questions in `ux.md`, answered

1. **Draw D:** done, 03b-D and 03c-D.
2. **`UIUserInterfaceStyle` Dark in the Info.plist:** yes, through the build setting (`INFOPLIST_KEY_UIUserInterfaceStyle = Dark`). It makes the launch screen, alerts, the share sheet and the keyboard dark without a SwiftUI modifier, and ends the white flash on a phone set to Light. The root's `.preferredColorScheme(.light)` goes; the per-page pins added for the dark pages are removed where a screenshot proves them redundant.
3. **The five patches for Listen and the rest:** all five in this round, because this round is what breaks them. The global bar becomes `navigationBarAppearance(.dark)`, the tint `accent` in `RootView`, `UIWindow.appearance()` and the `AccentColor` asset, the `.borderedProminent` labels `accentInk`, Listen's spoken word `Theme.accent.opacity(0.3)`, the plist key above.
4. **Does iOS end the app when a permission changes in Settings?** I expect it does, at least when one is switched off, so the copy stops promising "you land right back here" (below). The XR walk checks it (deny, Open Settings, switch on, back to Sayfie) and the result goes into the record.
5. **"Discard changes":** yes, in this round, as its own concept after the skin. A stale draft can silently overwrite an edit made from the camera's pencil; it is the one data-loss path on these pages. An alert, not a confirmation dialog (on iOS 27 a dialog over the keyboard becomes a popover without its Cancel).
6. **The primer's headline:** Bricolage SemiBold 20 (`headline`), as the built Photos primer.
7. **The project's picture:** the newest finished take, not the favourite: predictable, and it changes when the user records, which is the loop the page serves.

## Copy, accepted

- "1 Split take in progress" becomes "Split take in progress" when there is one (a script holds at most one since 2026-10-16); "N Split takes in progress" stays for older data.
- The delete message names a Split take in progress ("This deletes the script, its 3 takes (158.3 MB) and its Split take in progress."), because `ScriptStore.delete` removes its recorded sentences too and today's message says nothing.
- The switched-off primer: "Recording needs them. Two taps in Settings turn them back on. Then come back to Sayfie." ("it" when one is off). Two grammar errors go, in an app that teaches English, and the last sentence is true whether or not iOS relaunches the app. The Photos primer gets the same fix.
- New VoiceOver words: "Hide keyboard", "Script" for the editor, "Saved." after Save.
- Not this round: per-action failure titles ("Couldn't delete the project" instead of "Couldn't save").

## The long-script test (the founder walks it before any code)

The decision log named this the weakest assumption of "the whole app dark". Four variants of the same 697-word script, pixel for pixel what the XR shows (828 x 1792):

```
     text      contrast  size  line   width  ground
A    camText   21.00     17    25.4   372    black
B    camText2  12.68     17    25.4   372    black
C    camText   17.40     17    25.4   340    camBg panel
D    camText2  12.68     17    27.4   372    black
```

**My lean is D** (confidence medium): halation follows the text's light, not the ground's, and D cuts it by 42% while staying at 12.68 : 1, with 2 pt more air per line. Its costs: the user's words share a tone with the details under them, and the body's hint shares the typed text's colour. **What would prove it wrong:** after two or three minutes each in a dim room, D reads dull or "switched off", or no different from A; then A with D's line spacing. C is out (a form-like panel, 32 pt narrower, almost no gain), kept only as a fallback if the iPhone 13's OLED smears while scrolling (a build check). Increase Contrast turns the body white in every case.

## What the build takes (round 4, after the founder's approval)

A record (0063) that turns the app dark and supersedes record 0058's decisions 1 to 6 for the app, then five concepts on stacked branches, each with its tests first:

1. **The root dark:** the plist key, the tint, the global bar, the five patches, the root pins removed. Every page the round does not redraw (Listen, Settings, the camera's sheets, the failure screen) checked by screenshot.
2. **Projects:** the card, the marks line, More and Delete project, the delete message, the docked empty state.
3. **New script and Script:** the chosen variant, the title field on the vertical axis (up to three lines), the inset rule, the notice band, both footers and Hide keyboard, Save hidden on a deleted script.
4. **The primer:** the fitted dark sheet and the copy fix (both primers); the paper components retire (`SayfieButtonStyle`, `TextButtonStyle`, `CardButtonStyle` after its `spacing`, `gutter` and `cardRow()` move to the dark card file, the paper `EmptyState`, `MarkChip`, `CardChevron`, `paperPage()`), with the components board.
5. **Discard changes** on the restored note.

The walk carries what theme round 1's skipped walk still had (the primer switched off, Projects and its empty state at AX5) and the relaunch check above.

## What the founder decides

1. Approve the screens as drawn (`exports/01-projects.png`, `01b-projects-empty.png`, `02-new-script.png`, `03a-script-short.png`, `03d-script-notes-and-footer.png`, `04a-primer-asking.png`, `04b-primer-switched-off.png`).
2. The long-script variant, after walking the PNGs on the XR.
3. "Discard changes" in this round, and the copy changes above.

## Risks

- **D loses a quick glance it would win over ten minutes.** The walk is minutes per variant, not a flick between them.
- **The root turning dark reaches pages nobody redrew.** Listen and Settings are plain, not broken, once the five patches land; round 5 redraws them.
- **Keyboard heights differ** (301 pt without QuickType on the title field, 346 pt with it in the editor, iOS 18 against 27): the compact footer is driven by the focus state, and checked by screenshot on both systems.

## The founder's decision (2026-10-17)

Approved with the long-script variant chosen: "oke sepakat D". The script body is **variant D** (`camText2`, Jakarta Regular 17, `lineSpacing` 6, Increase Contrast to white). Taken with the approval, as this review recommended: "Discard changes" in this round and the copy above. The design is what round 4's build follows; Step 1 of the build comes next.
