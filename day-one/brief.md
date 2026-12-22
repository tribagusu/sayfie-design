Brief for Day 1 vs today's design phase (REV-9, slice 10, 2026-10-28, Gilfoyle): the Day 1 video kept from a take, its place on the Takes page, the "Today is Day N" card and the comparison page, for the Edit page era.

## Where we are

The founder decided the shape in grill mode on 2026-10-28 (`~/biz/sayfie/eng/decisions.md`, "Day 1 vs today, decided in grill mode"); the detail is the workspace's `docs/features/day-1-vs-today.md`, corrected the same day, and SAYFIE.md REV-9 (v0.13.39). Read both first. The prototype built the whole feature (`sayfie-prototype/Sayfie/Features/DayOne/`: `DayOneKeeper`, `DayOneCard`, `DayOneView`, `CompareView`; rules in `SayfieCore/Sources/SayfieCore/DayOne.swift`): the starting point for the comparison page, never the truth. It put the offer on a Save step and on a review page that sayfie-app does not have: Stop opens the Edit page.

The five decisions:

1. **What Day 1 keeps:** the raw take's first 30 s after its cut ends, no frame, b-roll, captions or cover; 1080p at most (about 12 MB), never sharper than the take.
2. **The offer:** once in the app's life, a **card** at the top of the script's Takes page (not a sheet), the first time the user comes back from the Edit page with a take of 15 s or more; spent only when answered ("Keep my Day 1 video" or "Not now"). Afterwards each take card's ⋯ menu: "Keep as Day 1 video", or "Replace Day 1 video" behind a confirmation.
3. **Where it lives:** a **Day 1 card pinned at the top** of the Takes page (date, length; a tap plays it full screen; ⋯ has Compare and Delete Day 1 video). The **"Today is Day N" card** above it from day 30 with Record again, gone when tapped, dismissed or once a take from day 30 or later exists. "Compare with Day 1" in a later take's ⋯ menu, hidden on a take from Day 1's own day. **Select mode leaves Day 1 out.**
4. **The comparison:** a **page of its own**, "Day 1 vs Day N", in the Edit page's dark look (preview on top, controls under it, the Export pill): the layout (One after the other, the default, or Split screen), the take picker, two trim rows of up to 30 s each, the caption line in Cover's text styles (the first free, the rest Pro), the "Your script has changed since Day 1." note, Save to Photos or Share at 720p on Free and 1080p on Pro (said before exporting), the suggested caption after a save or share that worked. Built in three steps (One after the other with export, then Split screen, then the caption line), but design all three now.
5. **Waits, not drawn:** captions on both parts (the recognizer needs the XR); Day 1 in the Storage screen (slice 12).

## What this phase decides and draws

1. **The offer card** on the Takes page: its place against the floating Record button and the takes, its words (the feature doc's copy, tuned), the making state (about 5 to 8 s on the XR: a progress in the card, Cancel), the made state (the card becomes the Day 1 card), and the failures (not enough space; interrupted by leaving the app: "nothing kept, try again").
2. **The Day 1 card**: how it reads apart from a take card at a glance (the take cards come from `design/takes-dark/`), its ⋯ menu, its look while Select mode is on (absent, or present and not selectable: pick one), and the Takes page with Day 1 and no takes left (its source deleted).
3. **The "Today is Day N" card**: place, words, Record again (opens the same choice as Record: Split take or Full take), dismiss.
4. **The menus and confirmations**: the take card's ⋯ with Keep as Day 1 video, Replace Day 1 video (and its confirmation), Compare with Day 1; Delete Day 1 video's confirmation; the project and script delete confirmations naming the Day 1 video ("Its Day 1 video will be deleted too.").
5. **The comparison page** in its states: One after the other at the Day 1 label's large moment and later with the small labels; Split screen in portrait (top and bottom) with the waiting half dimmed; a landscape take against a portrait Day 1; the take picker; the two trim rows (how a part of at most 30 s is trimmed on a 414 pt wide screen: the Edit page trims on its track, so decide whether each part gets a small filmstrip with handles or something simpler); the caption line with the style tiles and PRO marks; the script-changed note; the Export sheet with the quality line (Free 720p with the Pro line, Pro 1080p), the export progress (15 to 50 s for 60 s on the XR) with Cancel, Saved to Photos, and the suggested caption sheet with Copy.
6. **VoiceOver and Dynamic Type** for the cards and the page: what each card reads, the trim rows as adjustable elements, the labels on the preview.

## Engineering constraints to design with

- The Edit page's dark tokens (`camBg`, `camText`, `camText2`, `camControl`, `accent`), Jakarta, 44 pt targets, 6 to 8 pt radii (record 0063), the component scale of `design/edit-page/` (decision 26); the XR (414 x 896 pt) is the smallest screen.
- Day 1 plays full screen in Sayfie's own full-screen view (`design/full-screen/`), unchanged.
- The comparison page's preview is drawn by one composition that the export uses too, so what the preview shows is what exports; the labels are drawn into the picture, not over it as controls.
- Only the playing part is heard; no music, no transitions, no app name or logo in the video.
- The copy rule: labels and buttons only; the app never says "You improved" or comments on either part. No praise after a save ("Saved to Photos.").
- Free: everything but the 1080p export and the caption line's styles beyond the first. Say the quality before exporting, never after.

## Deliverables

- `ux.md` here: decisions 1 to 6 with the reasoning, wireframes, edge cases, VoiceOver, copy. Short; reference the Takes page, Select, the Edit page, Cover and full screen designs instead of repeating them.
- Then the ui-designer: screens in a new `day-one.pen` here (never edit any existing `.pen` in `design/`; read them only), exported to `exports/`, and `spec.md` for engineering.
