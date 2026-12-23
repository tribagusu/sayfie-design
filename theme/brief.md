CTO brief for the warm theme round (decided 2026-10-15, after slice 8 and before TestFlight): every screen outside the cameras re-skinned from the warm tokens, with pen.dev drawing the key screens in the final skin as the reference and the design deciding where a custom component replaces a system one.

# Warm theme: design brief

Written by Gilfoyle (CTO) on 2026-10-16 for the design team (ux-designer, ui-designer), in the founder's absence. The decisions below are provisional: the founder confirms them when the design is reviewed. Design only; nothing in `repo/` changes in this phase.

## Read first

- The visual direction: `repo/sayfie-dev-progress/docs/SAYFIE.md` Appendix B (decided 2026-09-30: light and warm outside the camera, dark over the camera, saffron `#F0B449` as the accent with dark ink on it, Bricolage Grotesque for titles, Plus Jakarta Sans for body, every colour a semantic token).
- The tokens as implemented twice already: `repo/sayfie-dev-progress/sayfie-prototype/Sayfie/App/Theme.swift` (the prototype, one light appearance, `cam*` for the camera) and `repo/sayfie-dev-progress/sayfie-marketing/src/styles/tokens.css` (the website). `marketing/brand/brand.md` "Website and Warm interface" lists them with their roles. These three agree; use them, do not invent new colours.
- The decision that opened this round: `eng/decisions.md`, "2026-10-15: The Parts tab design, and when the warm theme reaches the app", decision 2: the screens built so far are final in structure, behaviour and copy, not in visual style; one theme round re-skins every screen at once from the warm tokens, and decides where a custom component replaces a system one that cannot be themed (segmented control, Menu, List edit mode, alerts).
- What exists in `repo/sayfie-dev-progress/sayfie-app/` (read, do not change): the screens in `Sayfie/Features/Projects` (the Projects list, New script, the Script screen, the Takes page with its Split take in progress rows), `Sayfie/Features/Review` (the take page: the player card, the summary, Save to Photos and Share sheets, Trim), `Sayfie/Listen` (Listen, the voice picker and guide sheets), `Sayfie/Features/Settings`, `Sayfie/Permissions` and `Sayfie/Features/Recording/PermissionPrimerView.swift` (the permission primers), `Sayfie/App/StoreFailedView.swift`, `PrivacyCover.swift`. The cameras (`Sayfie/Features/Recording`, `Sayfie/Features/SplitTake`) are dark already and keep their chrome (records 0023, 0050, 0054, 0055); only their accent may change where saffron is already decided (Record again, the Pause of its clip).
- The earlier design rounds in `design/` (split-take, split-take-review, parts-tab among others) and their `spec.md` conventions: 414 x 896 pt (iPhone XR), 2x PNGs, iOS 18 chrome, lucide for SF Symbols; a board as `exports/00-*.png`; `spec.md` for engineers.
- The app forces light today and uses the system font, `.bordered` and `.borderedProminent` buttons, and an empty `AccentColor` (slice 1). Nothing ever decided to drop the warm theme; it has had no round.

## What the user is doing

Nothing new. The same screens, the same words, the same taps. What changes is that the app outside the camera looks like Sayfie (paper, warm ink, saffron for what can be pressed, green for done, red only for recording), the way the website and the prototype already do, instead of a stock iOS app.

## Decisions (provisional)

1. **Scope.** Every screen outside the cameras: Projects list, New script, Script, Takes (with the Split take in progress rows and the unfinished take row), the take page with its sheets and dialogs, Trim, Listen with its sheets, Settings, the permission primers, the store-failed screen, the privacy cover. The cameras keep their dark chrome; saffron is already their accent where decided.
2. **Tokens, not colours.** Every colour in the app becomes a semantic token (`Theme.bg`, `Theme.text2`, `Theme.accent`, ...), the prototype's names, defined once in `sayfie-app` and used everywhere. No hex outside the token file.
3. **Typography.** Bricolage Grotesque for titles and encouragement, Plus Jakarta Sans for body and controls, bundled OFL fonts as the prototype does (`AppFonts`), with Dynamic Type preserved (the fonts scale with the text style). The teleprompter's typefaces are the camera's business (TEL-4) and are not in this round.
4. **System first.** A system component stays where tint, background and font make it look right (`NavigationStack`, `List`, `.bordered` buttons, sheets, `TextEditor`). A custom component replaces it only where the system one cannot be themed and the screen needs it. The design names each case and says why; the engineer builds what the design names and nothing more.
5. **Saffron is for what can be pressed and the good bits**; ink on saffron, never saffron text on paper (contrast). Primary buttons are saffron with ink text (the prototype), not the website's dark ink fill; say if you disagree and why.
6. **Light only in release 1**, as the app is today and as the prototype was; dark mode is a later round. The design says what dark mode would need, in one paragraph, so the tokens are chosen with it in mind.
7. **Accessibility unchanged or better**: WCAG AA for text, 44 pt targets, Dynamic Type to AX sizes where the screens support it today, VoiceOver labels untouched.

## Deliverables

- ux-designer: `design/theme/ux.md`: the inventory of every screen and every component in `sayfie-app` outside the cameras (file, what system component it uses, what the warm skin changes on it), the system-versus-custom call per component with the reason, the token map (which token where: backgrounds, text levels, lines, accent, mint, rec, sky if used), the typography plan with the text styles mapped to the two families, the contrast table for every text-on-surface pair, the dark-mode paragraph, the risks, and the build order you would recommend (which screens first).
- ui-designer: `design/theme/theme.pen` and `exports/`: 00 the token board (colours with names and hex, the type scale, the components: primary, secondary and destructive buttons, list rows, the Split take in progress row, chips, a sheet, a confirmation dialog, a text field); 01 the Projects list; 02 the Takes page with Record and Listen, a Split take in progress row, an unfinished take row and finished rows; 03 the take page with the card, the summary, Save to Photos, Share and Trim; 04 Settings; 05 Listen. Each at 414 x 896, in the warm skin, with the copy exactly as the app has it today (read the screens). `spec.md` for engineers: tokens, type scale, each component's measurements and states, each screen's changes.
- Both: end with a short summary, the file paths, and open questions. Never change anything in `repo/`.

## Open questions I want your view on

1. Primary buttons: saffron with ink text (prototype) or dark ink with paper text (website)? The two are not the same product surface, so they may differ, but say which the app should have and why.
2. The Takes page's Record button and the Split take / Full take choice: how does saffron sit next to recording red there?
3. Which system components truly cannot be themed on iOS 18 (segmented control, Menu, confirmation dialogs, alerts, the List edit mode), and for each: live with the system look, or replace?
4. Fonts: bundle Bricolage Grotesque and Plus Jakarta Sans (about 1 MB), or use SF with the warm colours only? My lean is to bundle, as decided on 2026-09-30, but say if the gain is not worth the binary and the Dynamic Type work.
