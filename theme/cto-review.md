CTO review of the warm theme design phase: what the UX plan and the screens get right, my answers to the designers' open questions, what changes before the build, and what the founder decides.

# Warm theme: CTO review

Written by Gilfoyle on 2026-10-16, in the founder's absence, over [[ux]] (`design/theme/ux.md`) and [[spec]] (`design/theme/spec.md`, `exports/`). The brief is [[brief]]. Nothing in `repo/` changed; the build waits for the founder's approval of this folder. The draft decision record for the round is [[record-0058-draft]] in this folder and moves into `sayfie-app/docs/decisions/` when approved.

## The UX plan: what is right

- **The tint rule is the plan's core and it is correct.** `AccentColor` becomes the brown `accentText` #8A5D12, not saffron, so every system surface we cannot style (alerts, dialogs, the Settings picker's menu, a leftover `.borderedProminent`) stays AA on its own. Saffron is a fill with ink on it, never text on paper. This is the one rule that makes the whole round safe to build screen by screen; a saffron tint would have made every unreskinned control fail contrast the day it landed.
- **Four custom components and no more** (`SayfieButtonStyle`, `TextButtonStyle`, `SpeedControl`, `EmptyState`). Each has a reason the system cannot answer on iOS 18 (white label on saffron, the 22 pt plain button, the segmented control's selected segment, the first screen's typography). Navigation, lists, forms, sheets, text fields, menus, dialogs, alerts and swipe actions stay system. I agree with every call in section 3, including the ones to live with.
- **Accessibility gets better, with numbers.** Today's `.secondary` on white is 3.44 : 1 and fails AA on every footnote; the warm `text2` is 6.97 : 1. The forbidden pairs (white on saffron 1.85, saffron on paper 1.69, `text3` on `bgSunken` 4.36, the system placeholder 1.71) go into the spec as rules, not advice.
- **Tokens as asset-catalog colour sets**, read through one `Theme` type, with a High Contrast appearance where listed. The catalog is the token file, dark mode later is a second appearance on the same names, and "no hex outside the token file" holds. Agreed.
- **Fonts: bundle both.** The plan corrected the brief's figure (585 KB for the two variable files, not about 1 MB), confirmed tabular figures with CoreText, and keeps Dynamic Type through `Font.custom(_:size:relativeTo:)`. The three checks it names (variable weights on the XR, Bold Text through `legibilityWeight`, wrapping at AX sizes) are the real work and belong in the foundation round.
- **The build order** (foundation, then the first-run path, then Takes and the take page, then Listen and Settings) puts the brand where a new user meets it first and keeps each round one concept. Agreed.

## Answers to the UX plan's open questions

- **A. The cameras' tint this round: pin them to today's system blue** (the plan's option 1). The round is "every screen outside the cameras"; a camera change needs its own walk on the XR and belongs with the camera's saffron follow-up (the Listen pill, the explainer's step numbers, the teleprompter highlight through `UIColor.tintColor`). The foundation round proves the pin with before-and-after simulator screenshots of both cameras, as the plan says. Confidence: high.
- **B. The cameras' light sheets: a later round**, the same camera follow-up as A. They stay AA with the brown tint, and "half warm" for a few weeks is cheaper than touching camera files in a round whose promise is that the cameras do not move. Confidence: high.
- **C. Destructive on a page: outlined with `recOnLight` text.** A filled red button reads as a record control in this product, and record 0055 already spent saffron and red on the camera's two meanings. Confidence: high.
- **D. The old-words dot on paper: saffron.** It is a fill (the dot is 8 pt, supplemental, the count is in text and VoiceOver), which is what saffron is for; the tokens have no warning colour by design and I would not add one for a dot. Confidence: medium; if the founder reads the saffron dot as "pressable", `lineStrong` with a diagonal is the fallback.

## What I would change or add before the build

1. **Licences travel with the fonts.** The two families are OFL; their licence texts go into the app bundle (a `Fonts/` folder with the `.ttf` files and both `OFL.txt`) and into the repo's `docs/`, and Settings does not need to show them. Add one line to the spec.
2. **The brown tint also reaches the camera's gear sheet toggles and the Split take sheets' `.borderedProminent`** (section 2.7). Pinning the camera roots' tint (A) covers them, since the sheets are presented from the camera views; the foundation screenshots should include the gear sheet open, not only the camera.
3. **Section 5's "Larger text" pairs**: the Takes dock, Save to Photos and Share, Trim's three stats. The spec gives each its AX layout in one line each; `SplitSessionRow` already has the pattern (`isAccessibilitySize`).
4. **`ListenFlowTests`'s four segmented-control lines** move to buttons in round C, as the plan says; nothing else in the UI tests depends on colour or font. A screen in this round is checked with simulator screenshots, not new UI tests.
5. **No record ever decided the tint**: the empty `AccentColor` is slice 1 as built, not a decision. The round's record (0058) is the first to say what the tint is; it supersedes nothing.
6. **The prototype's `sunny*` aliases and `sky*` stay out**, as the plan says. One accent. If Listen ever wants its own colour, that is a product decision for the founder, not a token.

## The screens: what is right

Reviewed: `exports/01-projects.png`, `02-takes.png`, `03a-take.png`, `05-listen.png` in full, the rest through [[spec]]. The skin reads as the website's product: paper, warm ink, Bricolage titles, one saffron primary per screen, brown bar buttons that pass AA, green only on recorded sentences, red only on Delete. The copy matches the app word for word, including the free plan's "Saves a 720p copy" line (from `ExportWords`). Nothing moved: the same rows, the same buttons, the same order.

## Where the two designers differ: my calls

| Topic | Call | Why |
|---|---|---|
| The 2 pt lip on saffron buttons | **Flat** (the ui-designer) | `docs/design-prd.md`'s Direction B says "do not use Duolingo's button style", and the bottom lip is that style's signature. The prototype's lip predates that line. Flat saffron with ink says "press" on its own. Confidence: medium-high; the founder sees both in `00-tokens.png` and the prototype. |
| Button heights | 50 large, 36 small with a 44 pt hit area (the ui-designer) | 50 is the system large height the screens were laid out for; the hit area keeps the target. |
| Keep on the unfinished take row | Small secondary (the ui-designer) | One saffron primary per screen, and Record is it; the plan's own rule. |
| The Takes list | Cards (the ui-designer) | One row language across Projects and Takes; the Carry on pill sits better on a card. It is still a system `List`, so swipe Delete and Dynamic Type row heights stay. |
| The player card's play disc | **White 92% with an ink glyph** (the ux-designer) | Over video, a white disc is the player control every phone user knows; saffron over a face loses the "pressable on paper" meaning, and the page already has its one primary, Save to Photos. Confidence: medium; the founder can flip it from `03a-take.png`. |
| The take page's title | Bricolage Bold 22 (the ui-designer) | 17 got lost under the card beside 17 pt buttons. |
| Inline bar titles | 18 (the ui-designer), still `relativeTo: .headline` | Bricolage at 17 reads smaller than the Jakarta back label. |
| The old-words dot | `accentDark` (the ui-designer) | Tells from the empty `lineStrong` dots and stays quiet beside the Carry on pill; still the saffron family, so no new token. |

The rest the two agree on and I confirm: the brown tint, the four custom components, the cameras pinned this round, the trim well, the voice notice band, no sky, bundle both fonts, the fonts proved on the XR (Bold Text, AX5) in the foundation round before any screen is reskinned, with SF for body as the one-line fallback.

## For the founder to decide

1. **Approve the skin as drawn** (the screens in `exports/`, with my calls above), or say which screen to redraw. The build does not start before this.
2. **The lip**: flat (my call) or the prototype's lip. One look at `00-tokens.png` decides it.
3. **The play disc on the take page**: white (my call) or saffron (`03a-take.png` shows saffron).
4. **Three rounds** (foundation and the first-run path; Takes and the take page; Listen, Settings and the rest), each its own branch, pull request and XR walk, after slice 8's merge and tag. The camera's saffron follow-up (the Listen pill, the explainer's step numbers, the gear sheet) is a fourth, separate round with its own design check.

## Risks, in order

1. **The tint reaching the cameras** (the plan's R1). Mitigated by the pin and the before-and-after screenshots; it is the first thing the foundation round proves.
2. **Two system looks** (iOS 18 on the XR, iOS 27 on the iPhone 13). Everything we draw ourselves looks the same on both; the bars, menus and dialogs differ and that is accepted. Both phones walk every round.
3. **Custom fonts at small sizes and with Bold Text**. Proved on the XR first; SF body is the fallback.
4. **Leftovers** (`.secondary`, `.bar`, `Color.green`, `.borderedProminent` in the in-scope folders). A grep in each round's review; the brown tint keeps any leftover AA until it is found.
