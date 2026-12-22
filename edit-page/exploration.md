CTO exploration of the founder's idea (2026-10-16): one Edit page in the CapCut shape, preview on top and the tools under it, instead of a take page with pushed pages per tool; what CapCut's editor actually is, which parts transfer to Sayfie, my recommendation, and what it changes in the designs and slices already in flight.

# The Edit page: what CapCut does, and what Sayfie should take from it

Written by Gilfoyle on 2026-10-16, the same hour the idea arrived. Design exploration only; nothing in `repo/` changes. The founder decides the shape (the grill questions at the end), then the design team draws it.

## Where the pictures come from

- `reference/capcut-appstore-01..09.png`: CapCut's own App Store screenshots (version 19.7.0, listing updated 2026-10-08), downloaded through Apple's lookup API. These are the editor as ByteDance wants it seen: the preview on top, a timeline strip, a tool pane with a title and a checkmark at the bottom.
- `reference/third-party/unifab-1..5.jpg`: a third-party guide's screenshots of the main toolbar and the clip toolbar, used only to read the tool names. Treat them as illustration, not as the current app version.
- I could not run CapCut on the Mac mini, so nothing here is a measurement of the live app. Source list at the end.

## What CapCut's editor is

Three bands, always in this order:

```
+--------------------------------------+
| x                           Export   |   top bar: leave, export
|                                      |
|            PREVIEW (video)           |   about 45% of the height
|                                      |
+--------------------------------------+
|  Cover | [clip filmstrip] +          |   timeline: playhead, clips,
|        | + Add audio                 |   audio track, text track...
+--------------------------------------+
| Edit  Audio  Text  Stickers  Overlay |   main toolbar (nothing selected)
| Effects  Filters  Format  Canvas  .. |
+--------------------------------------+
```

- **The main toolbar** (nothing selected): Edit, Audio, Text, Stickers, Overlay, Effects, Filters, Format, Canvas, Adjust, and more off to the right.
- **The clip toolbar** (a clip tapped on the timeline): Split, Speed, Volume, Animation, Delete, Style, Extract audio, Edit, Filters, Rotate, Mirror, Crop, and more.
- **A tool opens a pane in place of the toolbar**, the preview stays in sight and updates live. The pane has a title ("Text", "Transition", "Animation", "Cutout"), a checkmark to apply, sometimes "<" to go one level up and "Apply to all". Captions live under Text as "Auto captions"; the caption list is a track on the timeline plus a tall pane.
- **There is no Save.** The project is saved continuously; the only commit is Export, top right.
- **The timeline is the product.** Everything is a clip on a track: video, overlays, text, audio, effects. Tapping a clip is how you tell CapCut what you are editing.

## What Sayfie is, for comparison

A take is one clip, final once it exists (record 0057), never cut into pieces, never layered. The things a user does to it before it leaves the phone: trim the ends (REV-7), turn subtitles on and shape them (8.12), add one of three music tracks (REV-14), pick a cover (REV-8), then Save to Photos or Share (8.11). Favorite and Delete. That is the whole tool set for release 1, and REV-8 says it in so many words: "deliberately not an editor".

Today (theme `03a`): the take page is a 16:9 card, the summary with the star, Save to Photos, Share, Trim, and a More menu. Trim is a pushed page with its own Done (`03d`). The Subtitles design of this morning is a pushed page with Save and a "Keep your changes?" on leaving (`design/subtitles/`). Music and Cover would have followed the same pattern in slice 10.

## What transfers, and what does not

| CapCut | Take it? | Why |
|---|---|---|
| Preview on top, tools under it, one page | **Yes** | One mental model: the take page is where a take is finished. The Subtitles design already fought for this (the card capped at 38% so Customize keeps the video in sight); a page built for it does not need the fight. |
| A tool opens a pane in place of the strip, preview live, checkmark applies | **Yes** | Panes keep the video in sight for Trim, Music, Cover and the subtitle look. The checkmark is a better save model than ours (next row). |
| No Save button; ✓ applies, ✕ cancels, leaving keeps what was applied | **Yes** | Removes the Subtitles page's Save, its first-visit rule and the back interception (R3), and Trim's Done. Every pane is small enough that cancel is enough and Undo is not needed. |
| The timeline | **No** | It exists to select among clips and tracks. Sayfie has one clip and no tracks. An empty timeline is the single most intimidating thing on CapCut's screen and promises splitting and layering we refuse (0057, REV-8). Trim's strip appears inside the Trim pane only, as `03d` has it. |
| The tool breadth (Effects, Filters, Stickers, Overlay, Animation, Speed...) | **No** | The strip holds four tools: Trim, Subtitles, Music, Cover. Nothing else in release 1. The guard against creep is this list in SAYFIE.md. |
| Export top right as the one commit | **Partly** | Save to Photos and Share stay as two named actions (SHR-1, SHR-2, and the Pro quality line lives in them). Where they sit on the new page is the designers' question: a top-right Share-style button with both, or two buttons between the preview and the strip. |
| Captions as a track and a tall list | **Adapt** | The Subtitles pane holds the switch, the style strip and Customize; the lines list and the line editor need the full height, so they open as a sheet from the pane ("Lines"). The listening band shows in the pane. |
| The dark editor chrome | **No** | Paper page, camera tokens only inside the panes that sit over video (the Subtitles design's Customize rule). |

## My recommendation

Build the Edit page as **the take page itself, reshaped**: the preview card on top (the 38% cap when a pane is open, taller when none is), the take's name and summary under it, Save to Photos and Share, and a **tool strip at the bottom with Trim, Subtitles, Music, Cover**. A tool opens a pane under the preview with its name, ✕ and ✓; ✓ applies to the take at once (non-destructive, as every one of these already is); ✕ puts the pane's draft back. No page-level Save, no "Keep your changes?", no custom back button. Favorite stays by the summary, Delete in More.

No timeline. The four tools are the release 1 list, written into SAYFIE.md so slice 10 and 11 add to it only by a spec change.

Confidence: medium-high on the shape, high on refusing the timeline. The weakest assumption: that four icons with labels read as clearly as today's three full-width buttons to a first-time user. The cheapest test: the design's board next to `03a`, and the founder's own takes on the XR in the first build round.

## What it changes

1. **The theme's take page round** (`design/theme/`, `03a`, `03d`): the take page and Trim become the Edit page with a Trim pane. The tokens, components and the other screens stand. The theme's foundation round is untouched.
2. **The Subtitles design** (`design/subtitles/`, this morning): the page becomes a pane plus a Lines sheet. What survives unchanged: the switch's words, the style strip, Customize's content and darkness, the status bands, the line editor, the export first step, the copy tables, the per-take look. What goes: Save, the first-visit rule, the back interception, the entry row (the strip's Subtitles tool is the entry). The listen still starts when the pane first opens; leaving the page does not stop it.
3. **Record 0059** points 2 and 9 (the page, the first-visit rule) are rewritten before Step 1; rounds 1 to 3 (package, transcriber, file) do not change; rounds 4 to 6 build the pane instead of the page.
4. **SAYFIE.md**: REV-1 ("on the take's page"), REV-7's Trim page, AS-3's "on the take's page", 8.11's flows, and a new row naming the four tools and the ✓/✕ rule.
5. **Slice 10** (Music, Cover) gets its shape for free: two more panes.
6. **The order of work**: decide the shape (the questions below), one design phase for the Edit page that absorbs the Subtitles page (`design/edit-page/`), then the theme's rounds build the Edit page shell, then slice 9 round 4 builds the Subtitles pane into it.

## Risks

1. **Creep towards an editor.** Every pane invites one more. The guard is the fixed tool list in the spec and REV-8's sentence.
2. **The pane height on the XR.** 896 pt minus the 340 pt card, the bar and the strip leaves about 400 pt for a pane. Enough for a strip of tiles, a slider and a switch; not for the subtitle lines, hence the sheet.
3. **✓ while a listen runs.** The Subtitles pane can be applied before the lines exist: ✓ keeps "on", the lines arrive, the export waits for them or asks. The rule goes into record 0059.
4. **A screen that looks like CapCut invites CapCut expectations** (split, speed, effects). Labels on the four tools and nothing that looks like a timeline keep the promise honest.
5. **Two designs redrawn in one week.** The Subtitles design is a day old; most of it survives as content. The theme's take page is one screen of fourteen.

## Alternatives considered

- **Keep the pushed pages, restyle the buttons as a tool strip.** Looks like the idea, misses its two gains: the video in sight while editing, and the one save model. Not recommended.
- **A separate Edit page behind an Edit button on the take page.** Two hubs for one take; the take page would hold Save to Photos and Share and the Edit page the tools, and the user would bounce between them. Not recommended.
- **CapCut's model whole, timeline included.** Rejected above.

## For the founder (the grill, one at a time)

1. The Edit page **replaces** the take page (one page per take: preview, summary, export, tools), rather than sitting behind an Edit button. Recommended: replace.
2. **No timeline**, ever in release 1. Recommended: confirm, written into SAYFIE.md.
3. **The save model**: ✓ applies, ✕ cancels, no page-level Save, no "Keep your changes?". Recommended: yes.
4. **The four tools** for release 1: Trim, Subtitles, Music, Cover; Save to Photos and Share as the export actions. Recommended: yes.
5. **The subtitle lines** open as a full-height sheet from the pane. Recommended: yes.
6. **Where the page opens from**: the Takes list under a script, as today. If "the Project page" meant something flatter (a take straight from the Projects list), that is a navigation change of its own.
7. **Sequencing**: the Edit page design now, absorbing the Subtitles design, before slice 9 round 4 and before the theme's take page round; slice 9 rounds 1 to 3 go ahead. Recommended: yes.

## Sources

- CapCut on the App Store: https://apps.apple.com/us/app/capcut-video-editor/id1500855883 (screenshots via https://itunes.apple.com/lookup?id=1500855883)
- CapCut's own pages: https://www.capcut.com/resource/capcut-for-iphone, https://www.capcut.com/resource/capcut-tutorial-for-beginners
- Third-party guide for the toolbar names: https://unifab.ai/resource/how-to-use-capcut.htm

Related: [[cto-review]] in `design/subtitles/`, [[cto-review]] in `design/theme/`, record 0057 and 0059 in `sayfie-app/docs/decisions/`.
