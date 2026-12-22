Onboarding UX (slice 12c, 2026-11-29): three dark pages before Projects on a new install, each one drawing, a title and three short lines in the app's real words; forward only with Next on pages 1 and 2 (no Skip, no swipe, no Back, the founder's call of 2026-11-29), one Try the sample script on page 3, the only way out, that opens the sample's Takes page with Projects under it; marked seen only when the user leaves the pages, skipped on a phone that already has scripts; with the flow, XR wireframes, edge cases by severity, copy, accessibility, drawing briefs and open questions.

# Onboarding - UX

Written by the ux-designer on 2026-11-29 for slice 12c. Related: [[context]], [[product]], [[brand]], [[decisions]]; `design/pro/` [[ux]] (the Welcome Month runs from the first launch with no screen of its own), `design/storage-privacy/` [[ux]] (the Privacy page and the promise), `design/select-delete/` (the sample made on the first launch, the empty Projects page); [[SAYFIE]] ONB-1, ONB-7, PRV-1, SCR-1, TEL-2, TEL-7, VF-10, SS-1, SS-4, REV-9, REV-14, REV-16, 9.2.

**Sources read** (nothing in `repo/` changed, no `.pen` opened, nothing committed): `SAYFIE.md` v0.13.49 (ONB-1 to ONB-7, PRV-1, SCR-1 to SCR-3, TEL-1, TEL-2, TEL-7, TEL-12, VF-10, VF-11, SS-1, SS-4, REV-9, REV-14, REV-16, AS-1, SHR-1, SHR-2, 9.2, the changelog rows of 2026-10-06, 2026-10-07, 2026-10-18 and 2026-11-29); `docs/PROGRESS.md` (the Next row); `docs/reviews/prototype-holes.md` "Onboarding and permissions"; production `sayfie-app` at `82ff9cf` (main after PR #173): `App/SayfieApp.swift`, `App/FirstLaunch.swift`, `SayfieCore/FirstLaunchSample.swift`, `SayfieCore/SampleScript.swift`, `App/RootView.swift`, `App/Router.swift`, `App/OrientationLock.swift`, the project's orientation keys, `Settings/Settings.swift` (the one-time marks), `Persistence/ScriptStore.swift` (`createSample`, `sample()`), `Features/Projects/ProjectListView.swift`, `Features/Projects/ScriptView.swift`, `Features/Takes/TakesView.swift`, `SayfieCore/TakesCopy.swift`, `SayfieCore/PrivacyPromise.swift`, `Components/EditButtonStyle.swift`, the colour sets; record 0067 concept 2; the prototype's `Features/Onboarding/OnboardingView.swift`; `notes/context.md`, `notes/product.md`, `marketing/brand/brand.md`.

**Update 2026-11-29 (founder, after the mockups):** **no Skip and no swipe. The user moves forward only with Next; there is no Back.** Page 2 uses the PRV-1 promise; page 1 line 3 is "Trim your video and add captions." (no Music). This file is updated throughout; the earlier Skip design is gone.

**Taken as given** (the founder, 2026-11-29, not reopened): three pages, one drawing and three short lines each, no logo above them, dark like the rest of the app; the three subjects (making, practising, sharing) and what each says; Next on pages 1 and 2 (Skip was in the first brief and dropped after the mockups); Try the sample script on page 3 only, opening the sample's page; shown once per install, a phone with scripts already marked without seeing it; no voice setup, no recognition notice, no Welcome Month screen, no "write my own". The sample is already made before Projects shows (record 0067).

---

## 0. In short

**My calls (each argued below):**

1. **The pages are a full-screen cover over Projects**, up from the very first frame (no flash of Projects, no animation in). Leaving them lowers the cover. Projects is always under them, so Back from wherever the user lands ends on Projects.
2. **"The sample's page" is its Takes page**, the page a tap on the sample's card opens (title "My First Video", Listen, Record). Record 0067 already names it: "a new user is one tap from its Takes page and Record, as Try the sample script was". The path becomes Projects, then that page, so Back goes to Projects.
3. **One saffron button, always in the same place at the bottom**: "Next" on pages 1 and 2, "Try the sample script" on page 3. The thumb never hunts.
4. **Forward only, by Next.** No Skip, no swipe between pages, no Back, no tappable or adjustable dots (the founder, 2026-11-29). Every user sees all three pages once, in order; the only way out is Try the sample script on page 3.
5. **The mark is written when the user leaves the pages** (Try the sample script, the only exit), not when they first appear. An app closed or killed halfway shows the pages again, from page 1, on the next launch.
6. **One pure rule decides whether the pages show**, read before the sample's own step: show only on a launch with no pages mark, no sample mark and no scripts. Any phone that has used Sayfie before (a sample mark or a script) is marked without seeing the pages.
7. **The copy is the app's real behaviour in B1 English**: the speed you set and a wait when you stop talking (Pause on silence), read out loud by the phone's voice, one sentence at a time, captions, Day 1 next to today. No plan words at all: nothing says free, Pro or Welcome Month (9.3: no paywall at first launch), and nothing promises that captions and music are free.
8. **Text left-aligned, the drawing never moves between pages**, the words scroll at large text sizes, and the button bar never leaves the screen.
9. **Landscape is supported** with a two-column layout (the app turns everywhere except the Edit page), rather than holding portrait. WCAG 1.3.4 (Orientation, AA) asks for it, and a phone on a stand is a real case for this app.
10. **Drawings are decorative and hidden from VoiceOver**; every fact they show is also in the words. No likes, hearts or crowds: brand voice is "encouraging without pressure to publish".

**Open questions:** 8 for Gilfoyle (section 10). The two that matter most: the music line while Music is not built (Q1), and page 2's short privacy line next to PRV-1's "same words everywhere" (Q2).

---

## 1. The user goal

| Who | Goal, in their words | What the pages must do |
|---|---|---|
| Rina, a learner, first launch | "What is this app, and is it for someone like me?" | In three short pages, say what she can make, that she can practise alone and privately, and what happens to the video after. Then put her on a real script she can try at once |
| Dimas, a creator, first launch | "Show me it can make my videos easier, then let me start." | Page 1 speaks to him; Next is quick; page 3 lands him on a script with Record one tap away |
| Someone reinstalling | "I know this app. Let me in." | Next, Next, Try: three taps to the sample, Back to Projects. Accepted cost (the founder's call: no Skip) |
| A VoiceOver user | "Tell me what is on each page and how to move on." | A header per page, the three lines in order, "Page 1 of 3", then Next (or Try) as a named button |

The business goal under these: the first minute ends on the sample script with Listen and Record in reach (ONB-7: "try the full loop in the first minute"). The pages are a doorway, not a tutorial: nothing on them must be remembered to use the app.

---

## 2. The flow, step by step

### 2.1 From the first launch

```
  First launch
       |
       v
  Store opens? --no--> StoreFailedView (no pages, no mark; next launch decides again)
       |
      yes
       |
       v
  PagesStep(pagesMarked, sampleMarked, hasScripts)    <- read BEFORE the sample step
       |                     |                    |
     .show               .markOnly            .nothing
       |                     |                    |
       |              write pages mark            |
       |                     |                    |
       v                     v                    v
  Sample step (record 0067): make "My First Video" once, mark it after a write that worked
       |                     |                    |
       v                     +---------+----------+
  Projects, with the pages cover        |
  already up (no animation in)          v
       |                           Projects as today
       v
  +---------+     Next      +---------+     Next      +---------+
  | Page 1  | ------------> | Page 2  | ------------> | Page 3  |
  | Making  |               | Practise|               | Share   |
  +---------+               +---------+               +---------+
   (no Skip, no swipe, no Back: Next is the only way forward)  |
                                                 Try the sample script
                                                              |
                                                     write pages mark
                                                              |
                                               sample there? --no--> make it now (only if
                                                              |          its mark is unset)
                                                             yes             |      |
                                                              |           worked  failed
                                                              v              |      |
                                           path = [Takes(sample)] (no anim)  |      v
                                           then lower the cover  <-----------+  Projects +
                                                              |                 alert (4.2)
                                                              v
                                           "My First Video" Takes page,
                                           Back -> Projects
```

### 2.2 Step by step

1. **Launch.** The store opens. Before the sample step runs, the app reads the pages rule (2.3) with the sample mark as it was when the app started.
2. **The cover is up from the first frame** on a `.show` launch, presented without animation, so the user never sees Projects and then a sheet sliding over it.
3. **Page 1** shows. Next goes to page 2. A horizontal swipe does nothing.
4. **Page 2.** Next goes to page 3. There is no way back to page 1.
5. **Page 3.** The one way out is **Try the sample script**, step 6.
6. **Try the sample script.** Write the pages mark. Find the sample (the oldest script with `isSample`). Set the path to the sample's Takes page with no animation, under the cover, then lower the cover. The user sees "My First Video" with Listen and Record; Back goes to Projects. VoiceOver focus goes to the page title "My First Video".
7. **From there on**, the app is as today. The pages never come back on this install.

### 2.3 The pages rule

A pure rule beside `FirstLaunchSample`, read once per launch, before the sample's step:

| Pages mark | Sample mark (at launch) | Scripts in the store | Step | Why |
|---|---|---|---|---|
| set | any | any | nothing | Seen or marked before |
| unset | set | any | mark only | Used Sayfie before this version: it made or skipped the sample, so this is not a new install (also covers someone who deleted every script) |
| unset | unset | some | mark only | An install from before record 0067 with scripts (the XR) |
| unset | unset | none | show | A new install, or a reinstall (deleting the app clears both marks and the store) |

- **When the mark is written:** at the tap on Try the sample script, before the cover lowers (also when the sample then fails, 4.2). Never on appearance: a launch that crashes or is killed on page 2 would otherwise lose the pages forever, and the user never saw what they are for.
- **Where:** in `UserDefaults` beside `onboarding.sampleMade`, for example `onboarding.pagesSeen` (Gilfoyle's name to choose). `-resetStore` clears it like the other one-time marks; a walk that needs Projects straight away passes `-onboarding.pagesSeen YES`.
- **Rotation, a call, the app going to the background and back:** the page stays where it was. Only a cold launch starts again at page 1.

### 2.4 Gestures and Back (none move between pages)

| Where | Action | Result |
|---|---|---|
| Page 1, 2 | Next | next page |
| Any page | swipe left or right | nothing: the pages are not a pager |
| Any page | tap on the dots | nothing: the dots are display only |
| Any page | the system back gesture from the left edge | nothing: the cover has no navigation stack and no Back |
| Any page | VoiceOver three-finger swipe, two-finger scrub (escape) | nothing |
| Any page | swipe down | none: a full-screen cover does not close by dragging |
| Sample's Takes page | Back or edge swipe | Projects |

---

## 3. The pages: layout and copy

### 3.1 Shape of every page (portrait, top to bottom)

1. **No top row** (there is no Skip): the content starts 20 under the safe area top.
2. **Scrolling content (vertical only):**
   - **The drawing**, one per page, in a band of the same height and position on all three pages (it must not move as the pages change). On the XR at the default text size, about 300 pt tall.
   - **The title**, the page's header, white, large title style, left-aligned, wraps freely.
   - **Three lines**, body style, `camText2` (79% white), left-aligned, about 14 pt between lines. A small glyph in front of each line is the ui-designer's choice; if used it is hidden from VoiceOver and never the only carrier of meaning.
3. **The page indicator**: three dots, the current one saffron and wider, the others at 45% white. Centred, above the button.
4. **The bar, pinned to the bottom safe area:** one full-width primary button (saffron, ink words, 52 tall), "Next" on pages 1 and 2 and "Try the sample script" on page 3.

Why left-aligned: centred text of three or four lines is harder to read, above all for someone reading in a second language; each line starts in the same place.

Why the same button style on all three pages: one place, one colour, one meaning ("go on"). The change of label on page 3 is the signal that this is the end. The alternative (Next as the grey secondary, only Try in saffron) is reasonable; it is Gilfoyle's Q6.

### 3.2 Final copy

Short sentences, words a B1 reader knows, one idea per line, every line true of the app today (checked against the spec rows named).

**Page 1**

- Title: **Making videos has never been easier.**
- Your script sits right under the camera, so you look at your viewers. *(TEL-2: the box at the top, on the side of the front camera)*
- It moves at your speed and waits when you stop talking. *(TEL-7: one speed set in the Speed tool; VF-10: Pause on silence, on by default in Full take)*
- Trim your video, then add captions and music. *(REV-16: Trim, Captions, Music on the Edit page; Music depends on Q1)*

**Page 2**

- Title: **Practise speaking on camera, with nobody listening.**
- Hear your script read out loud, then say it back. *(LIS-1: Apple's voices on the phone, not a neural voice)*
- Record one sentence at a time. Sayfie joins them into one video. *(SS-1, SS-4: Split take, joined on Finish)*
- Your video and your voice stay on this iPhone. *(the founder's line, word for word; see Q2)*

**Page 3**

- Title: **Share it with the world.**
- Save it to Photos, or share it anywhere. *(SHR-1, SHR-2)*
- Captions help people follow, even with the sound off. *(AS-1; never "subtitles")*
- Show your Day 1 video next to today's. *(REV-9: the app shows the two and never judges them, so no "see how far you've come")*

**Buttons**

| Element | Visible label | VoiceOver label | VoiceOver hint |
|---|---|---|---|
| Next, page 1 | Next | Next | Shows page 2 of 3. |
| Next, page 2 | Next | Next | Shows page 3 of 3. |
| Try, page 3 | Try the sample script | Try the sample script | Opens My First Video, a short script to practise with. |
| Page indicator | (dots) | Page 1 of 3 (2 of 3, 3 of 3) | none: static text, **not adjustable** (adjusting would be a swipe by another name), not a button |

**Words never used on these pages:** subtitles, natural voice, any claim that the text follows the voice, free, Pro, trial, Welcome Month, "improve", "fluent", "perfect", "how far you've come". "Practise" keeps the British spelling the app and the sample script use ("I practise one sentence at a time").

**Character budget** for the ui-designer: titles at most 52 characters, lines at most 66. All lines above fit.

### 3.3 Wireframes (iPhone XR, 414 x 896, default text size)

Page 1:

```
+----------------------------------------------+
| 9:41                               ..ll  [=] |
|   +--------------------------------------+   |
|   |                                      |   |
|   |   [drawing 1: phone recording,       |   |
|   |    script box under the camera,      |   |
|   |    Speed / Trim / Captions tiles]    |   |
|   |                                      |   |
|   +--------------------------------------+   |
|                                              |
|   Making videos has never                    |  <- header, white
|   been easier.                               |
|                                              |
|   Your script sits right under the           |  <- 79% white
|   camera, so you look at your viewers.       |
|                                              |
|   It moves at your speed and waits           |
|   when you stop talking.                     |
|                                              |
|   Trim your video, then add captions         |
|   and music.                                 |
|                                              |
|                  ==  o  o                    |  <- page 1 of 3
|   +--------------------------------------+   |
|   |                 Next                 |   |  <- saffron, ink words, 52 tall
|   +--------------------------------------+   |
|                    ____                      |  <- home indicator
+----------------------------------------------+
```

Page 2 (same frame; only the drawing, the words and the dot change):

```
+----------------------------------------------+
|   +--------------------------------------+   |
|   |  [drawing 2: the phone speaks a      |   |
|   |   sentence, the user says it back,   |   |
|   |   sentence dots, a lock]             |   |
|   +--------------------------------------+   |
|   Practise speaking on camera,               |
|   with nobody listening.                     |
|   Hear your script read out loud, then       |
|   say it back.                               |
|   Record one sentence at a time. Sayfie      |
|   joins them into one video.                 |
|   Your video and your voice stay on          |
|   this iPhone.                               |
|                  o  ==  o                    |
|   [                 Next                 ]   |
+----------------------------------------------+
```

Page 3 (the same frame; the button becomes Try the sample script):

```
+----------------------------------------------+
|   +--------------------------------------+   |
|   |  [drawing 3: the finished video with |   |
|   |   a caption line, the phone showing  |   |
|   |   the app icon, Photos + share,      |   |
|   |   Day 1 | Day 30 side by side]       |   |
|   +--------------------------------------+   |
|   Share it with the world.                   |
|   Save it to Photos, or share it             |
|   anywhere.                                  |
|   Captions help people follow, even          |
|   with the sound off.                        |
|   Show your Day 1 video next to today's.     |
|                  o  o  ==                    |
|   [        Try the sample script         ]   |
+----------------------------------------------+
```

Page 1 at AX5 (the content scrolls under a pinned bar; the drawing shrinks):

```
+----------------------------------------------+
|   +--------------------------------------+   |
|   |   [drawing, 140 tall]                |   |
|   +--------------------------------------+   |
|   Making                                     |
|   videos has                                 |
|   never been                                 |
|   easier.                                    |
|   Your script                                |
|   sits right                                 |
|   under the            (scrolls)             |
|   camera, so ...                             |
|..............................................|  <- content ends under the bar
|                  ==  o  o                    |
|   +--------------------------------------+   |
|   |                Next                  |   |  <- grows taller, never off screen
|   +--------------------------------------+   |
+----------------------------------------------+
```

Page 2 in landscape (XR, 896 x 414):

```
+------------------------------------------------------------------------------+
|   +-------------------------------+    Practise speaking on camera,          |
|   |                               |    with nobody listening.                |
|   |   [drawing 2]                 |    Hear your script read out loud, then  |
|   |                               |    say it back.            (scrolls)     |
|   |                               |    Record one sentence at a time. ...    |
|   +-------------------------------+                 o  ==  o                 |
|                                        [              Next              ]    |
+------------------------------------------------------------------------------+
```

Landscape: the drawing takes the leading half, the words and the bar the trailing half; the words scroll, the bar is pinned to the bottom of its column. At accessibility text sizes in landscape the drawing is not shown, so the words get the whole width.

The alert when the sample cannot be opened (over Projects, 4.2):

```
+----------------------------------------------+
| Projects                               [gear]|
|                                              |
|        +----------------------------+        |
|        | Couldn't open the sample   |        |
|        | script                     |        |
|        |                            |        |
|        | You can still write your   |        |
|        | own with New script.       |        |
|        |----------------------------|        |
|        |            OK              |        |
|        +----------------------------+        |
|                                              |
|                       [ + New script ]       |
+----------------------------------------------+
```

### 3.4 Smaller phones

On the smallest supported phone (iPhone SE, 375 x 667) at the default text size, the drawing band shrinks first (to about 180 tall) so the title and all three lines fit without scrolling; the button and the dots never shrink. The ui-designer checks all three pages at 375 x 667 and at 414 x 896.

---

## 4. States and edge cases, by severity

Nothing on these pages loads: the drawings and words are in the app, and the sample is made before the first frame. So there is no loading state and no empty state. What can go wrong is listed by how badly it would hurt, most first.

### 4.1 High: the pages lost or shown to the wrong people

- **Killed or crashed halfway.** No mark is written until the user leaves, so the next cold launch shows page 1 again. Cost: a user who kills the app on page 2 sees page 1 once more, which is harmless.
- **An existing user after the update.** The rule in 2.3 marks without showing on any phone with a sample mark or a script, read before the sample step can set the sample mark on this launch. Getting the order wrong would show the pages to nobody (sample mark read after it is set) or to everyone (only "has scripts" read, and a user who deleted all scripts sees an intro to an app they know). Gilfoyle writes this as a package test of the rule's four rows.
- **The store failed to open** (`StoreFailedView`). No pages, no mark. They show on the first launch where the store opens and the rule says show.

### 4.2 High: Try the sample script finds no sample

Only one real cause: the first launch's sample write failed (record 0067 leaves the sample mark unset and Projects empty, and tries again on the next launch). The user cannot have deleted it, because they have not reached Projects yet on this install.

1. If the sample mark is unset, make the sample now (the same `FirstLaunch` step). This is not the "deleted sample does not come back" case of ONB-7, since it was never made. If that works, open its Takes page as normal.
2. If it fails again, lower the cover onto Projects (empty: "No projects yet", "Tap New script to write or paste what you want to say.") and show one alert:
   - Title: **Couldn't open the sample script**
   - Message: **You can still write your own with New script.**
   - Button: **OK**
3. The pages mark is written either way, so the user is not sent through the pages again.

Why an alert here when record 0067 shows none for the failed first write: there the user did nothing that failed; here they tapped a button that promised a script, and silence would look like a broken button.

If a sample somehow exists twice (a debug seed), open the oldest, as `ScriptStore.sample()` already does.

### 4.3 Medium: Dynamic Type up to AX5

- The drawing, the title and the lines sit in one scroll view; the button bar is outside it, so they can never be pushed off the screen.
- The title and lines never truncate and never shrink their font to fit. The button's label may wrap to two lines ("Try the sample script" at AX5), and the button grows taller.
- At the accessibility sizes (AX1 to AX5) the drawing band drops to about 140 tall in portrait and is not shown in landscape.
- The scroll view shows its indicator when the content is longer than the space, and bounces only when it has to (`basedOnSize`), so a page that fits feels fixed.

### 4.4 Medium: VoiceOver

- **On appear:** focus goes to the page 1 title, which has the header trait. The drawing is hidden.
- **Reading order per page:** title, line 1, line 2, line 3, page indicator ("Page 1 of 3"), the main button.
- **Moving between pages:** Next only. The three-finger swipe does nothing and the page indicator is plain text, not adjustable (so the system page control, which is adjustable, is not used).
- **After Next:** focus moves to the new page's title, so VoiceOver reads "Practise speaking on camera, with nobody listening. Heading."
- **After leaving:** focus goes to "My First Video" (Try), or to the alert, then "Projects", when the sample fails (4.2).
- **Switch Control and Full Keyboard Access:** Next and Try are the only controls and are reachable; there is no way back a page, by design.

### 4.5 Medium: landscape

The app allows every orientation but upside down, except the Edit page, which holds portrait (`OrientationLock`). The pages follow the app: they turn, with the two-column layout in 3.3. The page shown stays the same through a turn. Holding them portrait like the Edit page is the alternative (Q5).

### 4.6 Low: Reduce Motion

- Next changes the page with a short cross-fade instead of a slide (there is no swipe).
- Lowering the cover becomes a fade.
- The drawings are still images, always. The brand's one "pop" motion is for share offers and our own marketing, never loops, and is not needed here.

### 4.7 Low: other

- **Contrast (WCAG AA):** title white on black (21:1); lines at 79% white (about 12:1); the line glyphs in saffron `#F0B449` on black (about 11:1); the button's ink `#2E2008` on saffron (about 9:1). The inactive dots at 45% white are about 4.4:1, fine for a non-text mark (3:1) and therefore **never used for words** on these pages.
- **Touch targets:** the main button 52 tall and full width is the only control; the dots are display only.
- **Bold Text, Increase Contrast:** the system styles handle both; the dots keep their shape difference (the current dot is wider), so the page never depends on colour alone.
- **The Welcome Month** starts at the first launch whatever happens here (9.2); the pages do not mention it and do not wait for it.
- **No permission prompts** appear on these pages. Camera, microphone, speech and Photos are asked just in time, later (ONB-3).
- **iPad:** out of scope (the app is built for iPhone).

---

## 5. Drawing briefs (concept, not style)

For the ui-designer, who draws them as HTML mockups. Rules for all three:

- Dark, in the app's colours (black, saffron, white at its opacities); the same frame and size on every page.
- No logo above the pages. The app icon appears only inside drawing 3's phone (the D1 dark icon, from `marketing/brand/assets/logo-d1-worktree/docs/brand/icon/`).
- No real person, no photo. A simple, friendly figure or face is fine.
- No words inside a drawing except, at most, one short sample sentence; anything a drawing shows is also said in the lines, because the drawings are hidden from VoiceOver.
- No likes, hearts, view counts, crowds or scores: nothing that says the video must be popular, or grades the speaker.
- Still images. No loop.

**Drawing 1: making.** A phone upright, in recording: the front camera at the top, the script box right under it with two or three lines (the current line bright, the next ones dim), and the speaker's face below, looking at the camera. Something small that says "it waits when you stop": for example a pause mark or a short quiet gap beside the current line. Beside the phone, three small tool tiles: Trim (scissors), Captions (a caption bubble, not "CC" text), Music (a note). If Music is dropped (Q1), the tile goes too.

**Drawing 2: practising, alone.** The phone speaks a sentence from the sample ("Hi, my name is Tim.") as a speech bubble with a speaker mark; the user's answer as a sound-wave bubble from a microphone mark. Under them, a row of sentence dots (Split take's own pattern) with the first one done, so "one sentence at a time" reads at a glance. A small lock with the phone, for "stays on this iPhone". No audience in the picture: "with nobody listening" is the point.

**Drawing 3: sharing.** The finished video on a phone, with one caption line at the bottom of the picture, and the Sayfie app icon on the phone (the founder's ask). From it, two plain marks going out: a photo-library mark (generic, not Apple's Photos icon) and the system share mark. To one side, two small frames side by side labelled "Day 1" and "Day 30" (the only words allowed, as in the app's own comparison).

---

## 6. What the prototype got wrong (and this design fixes)

| Prototype | Why it is wrong now | Here |
|---|---|---|
| The old line that the text follows the voice and waits when you pause | The text runs at a set speed and only waits in silence (VF-10); "follows" promises more | "It moves at your speed and waits when you stop talking." |
| "Hear your script in a natural English voice" | Listen uses Apple's voices, Basic until an Enhanced one is downloaded | "Hear your script read out loud, then say it back." |
| "subtitles" twice | The feature is Captions since 2026-10-16 | "captions" |
| "show how far you've come" | An outcome claim; the app never judges the two videos (REV-9, brand) | "Show your Day 1 video next to today's." |
| Try the sample script makes a sample when none exists | A deleted sample must not come back (ONB-7) | Made only if never made (4.2) |
| The done mark only on the last button, and no Skip | (kept: the founder chose forward only, 2026-11-29) | No Skip; the mark on Try, the one exit |
| Light paper look, fixed 30 pt title | The app is dark since 2026-10-16; a fixed size ignores Dynamic Type | Dark, system text styles, scrolling content, pinned bar |
| People with hearts and thumbs-up around the video | Pressure to publish | No audience in any drawing |
| Next grey, the last button saffron with a play glyph | A play glyph promises playback; the button opens a page | One saffron button, no glyph (Q6 for the alternative) |
| Its page indicator a label only | (kept: pages move only by Next) | "Page N of 3", static, not adjustable |

Hole O2 in `docs/reviews/prototype-holes.md` (an on-device English check on onboarding's last page) no longer applies, since ONB-6 was withdrawn on 2026-10-13 and the voice gate needs no recognizer. It can be marked withdrawn when the slice closes.

---

## 7. What the build needs (for Gilfoyle, not a spec)

- One `OnboardingCopy` in `SayfieCore` holding every string above, so the copy is tested in the package and Q1's music line is one edit.
- The pages rule (2.3) as a pure function in `SayfieCore` beside `FirstLaunchSample`, with a test per row.
- A `-onboarding.pagesSeen YES` launch argument for every existing UI flow, or they all stop on page 1. This is the biggest hidden cost of the slice: every flow that launches with `-resetStore` meets the cover.
- One UI flow end to end (fresh launch, Next, Next, Try, the sample's Takes page, Back to Projects) and a check that a swipe on page 1 stays on page 1; the rule's rows and the copy in the package, not through the screen.

---

## 8. Accessibility checklist (for the ui-designer's mockups)

- Text contrast at least 4.5:1, large text 3:1; no words in 45% white.
- Every control 44 x 44 or larger.
- Each page's title marked as a header; drawings hidden; glyphs hidden.
- Mockups at the default size and at AX5, portrait and landscape, at 414 x 896 and 375 x 667.
- The current page shown by shape (a wider dot), not colour alone.

---

## 9. Decisions this design makes

1. Pages as a full-screen cover over Projects, up without animation at launch.
2. The sample's page is its Takes page; path Projects then Takes.
3. One saffron main button in a fixed place; forward only by Next, no Skip, no swipe, no Back.
4. The mark written on leaving (Try), not on appearing.
5. The pages rule reads the sample mark as it was before this launch's sample step.
6. A missing sample is made if it was never made; otherwise Projects with one alert.
7. Landscape supported, two columns.
8. No plan words, no audience, no outcome claims.

---

## 10. Open questions for Gilfoyle

1. **Music on page 1 while Music is not built.** Music waits for the founder's songs and a lawyer's check (PROGRESS, slice 10). **Recommendation:** keep "Trim your video, then add captions and music." only if Music ships in release 1; otherwise ship "Trim your video and add captions." and drop the tile from drawing 1. The founder confirms which before the App Store build.
2. **Page 2's privacy line and PRV-1.** PRV-1 says the promise is "in the same words everywhere" and "shown in the intro"; the founder chose "Your video and your voice stay on this iPhone." for page 2. **Recommendation:** keep the founder's line (it is a short feature line on a page about practising, and the full promise lives on the Privacy page and the primers), and change PRV-1 to drop "in the intro". Putting the full promise on page 2 would be a fourth line and break "three short lines".
3. **The sample's page.** **Recommendation:** the Takes page (record 0067's own words), not the Script screen, which is an editor and says "edit this" when the button says "try".
4. **Skip's place.** Settled by the founder on 2026-11-29: no Skip at all.
5. **Landscape.** **Recommendation:** support it with two columns (WCAG 1.3.4, a phone on a stand). The alternative is `OrientationLock.hold(.portrait)` as the Edit page does, simpler and with one layout to test.
6. **Next's style.** **Recommendation:** saffron primary on every page, the label alone changing. The alternative: Next as the grey secondary and only Try in saffron, which marks the end more strongly but moves the colour under the thumb.
7. **The words on the drawings' tiles and in drawing 3 ("Day 1", "Day 30").** **Recommendation:** allow only these two labels, since they are the app's own words on its comparison, and keep every other drawing wordless.
8. **The founder's approval of the copy.** Two lines differ from ONB-1's summary in wording only: "Show your Day 1 video next to today's." (for "Day 1 next to today") and "Captions help people follow, even with the sound off." (for "captions for the sound off"). **Recommendation:** show the founder the final copy in section 3.2 with the mockups and take one yes for both.
