Draft of decision record 0058 for the warm theme round: proposed, decided in the developer's absence on 2026-10-16 from the design in this folder; it moves into `sayfie-app/docs/decisions/0058-the-warm-theme.md` unchanged when the founder approves the design, and is not code.

# 0058: The warm theme outside the cameras

- Status: proposed (draft, in `design/theme/` until the design is approved)
- Date: 2026-10-16, decided in the developer's absence from [[brief]], [[ux]], [[spec]] and [[cto-review]]

## Context

SAYFIE.md Appendix B decided the visual direction on 2026-09-30 (light and warm outside the camera, dark over it, saffron with dark ink, Bricolage Grotesque for titles, Plus Jakarta Sans for body, every colour a semantic token), and the prototype and the website implemented it. `sayfie-app` never had a theme round: it forces light, uses the system font, `.bordered` and `.borderedProminent`, and an empty `AccentColor`, so the tint is system blue. The decision of 2026-10-15 (`eng/decisions.md`) made the screens built so far final in structure, behaviour and copy and gave the skin one round after slice 8. Today's `.secondary` grey on white is 3.44 : 1 and fails WCAG AA on every footnote.

## Decision

1. **Tokens.** Every colour outside the cameras is a semantic token with the prototype's names (`bg`, `bgRaised`, `bgSunken`, `bgTint`, `line`, `lineStrong`, `text`, `text2`, `text3`, `accent`, `accentDark`, `accentText`, `accentSoft`, `accentInk`, `mint`, `mintText`, `mintSoft`, `recOnLight`, `camBg`, `scrim`, `mediaControl`, `trimDim`, `brandNight`), each a colour set in the asset catalog with a High Contrast appearance where the spec lists one, read through one `Theme` type. No hex outside the catalog. `Brand.nearBlack` becomes `brandNight`. `sky*`, `sunny*` and `recSoft` are not carried.
2. **The tint is brown, not saffron.** `AccentColor` becomes `accentText` #8A5D12, so every system surface we cannot style (alerts, confirmation dialogs, menus, a leftover control) passes AA on its own. Saffron `accent` #F0B449 is only ever a fill with `accentInk` #2E2008 on it; never text or a thin mark on paper. The cameras keep their tint as it is today, pinned at their roots (`RecordingView`, `SplitTakeView`), and their remaining accents turn saffron in a later round of their own.
3. **Typography.** Bricolage Grotesque for navigation titles, sheet titles, the take page's title and the one encouraging line; Plus Jakarta Sans for everything else. Both bundled (OFL, 585 KB together, licences in the bundle and in `docs/`), every style through `Font.custom(_:size:relativeTo:)` so Dynamic Type holds to the AX sizes, `legibilityWeight` stepping each weight up under Bold Text, tabular figures for clocks. The teleprompter's typefaces are TEL-4's and not in this round.
4. **System first, four custom components**: `SayfieButtonStyle` (primary saffron with ink, flat, 50 pt, `accentDark` when pressed; secondary raised paper with a `lineStrong` border; destructive the same outline with `recOnLight` text, never a red fill; small 36 pt with a 44 pt hit area), `TextButtonStyle` (the tint, 44 pt tall), `SpeedControl` (Listen's speed, a raised pill in a sunken track, no saffron), `EmptyState` (the four `ContentUnavailableView`s). `NavigationStack`, `List`, `Form`, sheets, text fields, `ProgressView`, `Menu`, confirmation dialogs, alerts and swipe actions stay system, styled by tint, background and font only.
5. **One saffron primary per screen.** Record on Takes (no red on paper: red starts in the camera), Save to Photos on the take page, the play disc on Listen, Allow on the primers. List rows are cards on paper in both lists; the player card's play disc stays white with an ink glyph; the trim strip sits on a `camBg` well.
6. **Light only in release 1**, `.preferredColorScheme(.light)` stays; dark mode is a second appearance on the same tokens later.
7. **Built in three rounds** after slice 8: the foundation and the first-run path (Projects, New script, Script, the camera primer); Takes and the take page with its sheets and Trim; Listen, Settings and the rest. The foundation proves the camera pin with before-and-after screenshots and the fonts on the XR before any screen is reskinned.

## Consequences

- The camera tokens the prototype already names (`camBg`, `camText`, `camText2`, `camControl`,
  `camLine`) go into the token file in the foundation round, unused by any screen of this
  round: the Subtitles page's Customize sheet (slice 9, designed 2026-10-16) is dark and draws
  on them, and the camera reskin round reuses them.


- Accessibility improves on every supporting line (`text2` 6.97 : 1 on paper against 3.44 : 1 today); placeholders move to `prompt:` in `text3`; `text3` is never used on `bgSunken`.
- UI tests find elements by label and identifier, so they hold; `ListenFlowTests`'s segmented-control queries move to buttons in the third round. Screens are checked with simulator screenshots.
- The cameras' light sheets stay AA under the brown tint and look half warm until the camera round.
- Supersedes nothing: no record decided the tint or the fonts before this one. Appendix B of SAYFIE.md stays the direction; the design in `design/theme/` is the reference.

- The Edit page (decided 2026-10-16, REV-16, `design/edit-page/`) replaces the take page and
  Trim this design drew (`03a`, `03d`): the second round's take page becomes the **Edit page
  shell** on the camera tokens (the dark page with its pinned scheme and tint, the preview
  region, the summary, the export row and its dark sheets, the strip with Trim live), then
  the time ribbon, then the pane mechanics with Trim (the pane bar at the bottom, CapCut's
  way). Everything the Edit page opens is dark too, with small radii and a sharp preview
  picture (the owner, 2026-10-16, after the first screens); the camera's own sheets stay as
  drawn. The tokens, components and the other screens of this record stand.

## Alternatives considered

- **Saffron as the global tint.** Rejected: every system control and every leftover would draw white or saffron text at under 2 : 1.
- **SF with the warm colours only.** Rejected: colour alone leaves the app half way to the website's look; Bricolage in the titles is most of the personality, and the cost is 585 KB plus three checks. Kept as the fallback for body text if the XR shows 13 pt Jakarta reading worse than SF.
- **The website's dark-ink primary button.** Rejected: on a pressed surface the brand colour should be the colour of "press here", and ink primaries would look like the app's own headings.
- **Custom navigation bar, dialogs or menus.** Rejected: each costs behaviour the system gives for free and none is needed for the skin.

## Verified on device

Pending: the foundation round's camera screenshots before and after the tint change, and the font check on the XR (Bold Text on, AX5).
