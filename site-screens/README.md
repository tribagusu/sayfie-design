Real iPhone 18 Pro simulator screenshots of the all-dark Sayfie app, one file per marketing-site image slot, taken on 2026-12-02 from the `fake-camera` branch.

# Site screens from the real app

Every screen in `app/` is a full-resolution simulator screenshot (1206 x 2622, portrait, status bar fixed at 9:41, full battery). Nothing was drawn or retouched; a few slots were filled from a seed or a swapped photo, and the table says so. The site's old images came from the light Pencil design (`ui-mockup/pencil-new.pen`), listed in `sayfie-marketing/src/assets/SOURCES.md`.

## How they were taken

- **App:** the `fake-camera` worktree (main plus `-fakeCamera`, record 0126), Debug build, iPhone 18 Pro simulator, iOS 27.
- **Camera:** `-fakeCamera <png>` feeds a still photo through the real capture path, so every take is really recorded. Tim (`ui-mockup-prototype/images/generated-1.png`) for Full take, Split take and every Edit tool; `generated-5.png` with `generated-7.png` as the scene for Dual; the site's `people/day-1.png` and `people/today.png` for Day 1 vs today.
- **Script:** the built-in sample "My First Video" (Tim). Darkness at its default.
- **Common arguments:** `-fakePermissions granted -fakePhotos saved -fakePlan pro`, the tip flags (`-teleprompter.distanceTipSeen YES -teleprompter.thumbTutorialSeen YES -listen.voiceGuideShown YES -listen.voiceNoticeDismissed YES`) and `-teleprompter.pauseOnSilence <false/>`, so the script scrolls by itself on the simulator's silent microphone.
- **Captions:** `-fakeSpeech adlib` on Tim's real take. The fake listener hears the script plus "and honestly it works great" after sentence 2, which gives the "You said something different here" card.
- **Edit tools:** Tim's Full take, then each tool opened with `-editNewestTake` on the same store (no `-resetStore`), so Trim, Captions, Cover, Frame and B-Roll all show the recorded take.
- **Driving:** throwaway XCUITest probes (deleted afterwards); a shell watcher took the mid-gesture screens (knob held, trim handle dragged) with `simctl io screenshot`.

## Slots

`card`, `hero` and `explore` of a tool are compositions of the same phone screen, so each tool has one `-hero` file for all three. Files without a slot (`-ready`, `-pane`, `-page`) are spares for the designer.

| Site slot | File in `app/` | Moment shown | Launch arguments or steps |
|---|---|---|---|
| home/hero-showcase (left phone) | `home-hero-listen.png` | Listen reading the script, "Tim." highlighted | Takes page, Listen, Play |
| home/hero-showcase (middle phone) | `home-hero-full-take.png` | Full take recording at 0:07, the script scrolling | Tim face, Full take, Record |
| home/hero-showcase (right phone) | `home-hero-split-take.png` | Split take recording sentence 3 | Tim face, Split take, Record and Pause per sentence |
| home/step-listen | `home-step-listen.png` | Listen with "feel" highlighted | Takes page, Listen, Play |
| home/step-record | `home-step-record.png` | Split take recording a sentence | as above |
| home/step-fix-subtitles | `home-step-fix-subtitles.png` | Editing one caption line (words, start, end) | Captions, Lines, pencil on a line |
| home/step-post-it | `home-step-post-it.png` | Edit page after Save to Photos: "Saved to Photos. The take stays in Sayfie too." | Export, Save to Photos |
| home/feature-listen | `home-feature-listen.png` | Listen reading | Takes page, Listen, Play |
| home/feature-split-take, tools/split-take hero, card, explore and menu tile | `home-feature-split-take.png` | The saved panel after three sentences | Split take, three sentences |
| home/feature-full-take | `home-feature-full-take.png` | Full take recording at 0:11, the script scrolling | Full take, Record |
| home/feature-subtitles | `home-feature-subtitles.png` | Captions playing on the take ("This is my first") | Captions on, Play |
| home/feature-subtitles (spare) | `home-feature-subtitles-pane.png` | The Captions pane: switch on, Spotlight style | Captions tile |
| press/listen | `press-listen.png` | Listen reading | Listen, Play |
| press/captions | `press-captions.png` | The Captions pane | Captions tile |
| press/full-take | `press-full-take.png` | Full take recording | Full take, Record |
| press/split-take | `press-split-take.png` | Split take recording | Split take, Record |
| tools/listen card, hero, explore | `tools-listen-hero.png` | Listen reading, a word highlighted | Listen, Play |
| tools/listen (spare) | `tools-listen-ready.png` | Listen before Play | Listen |
| tools/split-take (spare since 2026-12-03; the page, card, explore and menu tile use `home-feature-split-take.png`) | `tools-split-take-hero.png` | Split take recording | Split take, Record |
| tools/split-take (spare) | `tools-split-take-ready.png` | Split take ready, "Sentence 1 of 8" | Split take |
| tools/split-take (spare) | `tools-split-take-saved.png` | The saved panel | Split take, three sentences |
| tools/full-take card, hero, explore | `tools-full-take-hero.png` | Full take recording | Full take, Record |
| tools/full-take (spare) | `tools-full-take-ready.png` | Full take ready, tools row visible | Full take |
| tools/full-take/auto-scroll | `tools-full-take-auto-scroll.png` | The script scrolling by itself | Full take, Record, pause on silence off |
| tools/full-take/thumb-scroll | `tools-full-take-thumb-scroll.png` | The knob held (white), script moved by the thumb | Record, press and slide the knob, shot by the watcher |
| tools/thumb-scroll card, hero, explore | `tools-thumb-scroll-hero.png` | The knob held | as above |
| tools/thumb-scroll/hold-and-slide | `tools-thumb-scroll-hold-and-slide.png` | The knob held and slid | as above |
| tools/thumb-scroll/auto-scroll-too | `tools-thumb-scroll-auto-scroll-too.png` | Knob let go, the script going on at 0:17 | Record, after the hold |
| tools/thumb-scroll/left-hand | `tools-thumb-scroll-left-hand.png` | The knob idle in the middle while recording | Record |
| tools/dual-camera card, hero, explore | `tools-dual-camera-hero.png` | Dual recording: the street full, the face in a window | generated-5 face, generated-7 scene, Dual on, Record |
| tools/dual-camera (spare) | `tools-dual-camera-ready.png` | Dual ready (shows the "about twice the space" notice) | Dual on |
| tools/dual-camera/picture-in-picture | `tools-dual-camera-picture-in-picture.png` | Edit page of the dual take, face in a window | Stop |
| tools/dual-camera (spare) | `tools-dual-camera-layout-pane.png` | The Layout pane | Layout tile |
| tools/dual-camera/split-layout | `tools-dual-camera-split-layout.png` | Layout pane, "Split, face below" chosen | Layout, Split face below |
| tools/dual-camera (spare) | `tools-dual-camera-split-page.png` | Edit page after the split layout is applied | Apply |
| tools/trim card, hero, explore | `tools-trim-hero.png` | The start handle dragged, "0:02.3" tag | Trim, drag the start handle, shot by the watcher |
| tools/trim/watch-your-take | `tools-trim-watch-your-take.png` | The Edit page playing the take | Edit page, Play |
| tools/trim (spare) | `tools-trim-open.png` | Trim open | Trim tile |
| tools/trim/trim-it | `tools-trim-trim-it.png` | The start handle being dragged | as hero |
| tools/trim (spare) | `tools-trim-trimmed.png` | After the drag, "Trimmed. Undo" | Trim |
| tools/trim/share-it | `tools-trim-share-it.png` | The Export sheet: Quality, Save to Photos, Share | Export |
| tools/cover card, hero, explore | `tools-cover-hero.png` | Cover pane, Text tab, "MY FIRST VIDEO" in Band style, Extra large | Cover, Text, type "My first video", Size slider up |
| tools/cover/tall | `tools-cover-tall.png` | Cover 9:16 Tall at 120% | Cover, Zoom in twice |
| tools/cover/wide | `tools-cover-wide.png` | Cover 16:9 Wide | Cover, 16:9 Wide |
| tools/cover (spare) | `tools-cover-page.png` | Edit page after the cover is applied | Apply |
| tools/cover/style-band | `tools-cover-style-band.png` | Band style, text at a larger size | Cover, Text, Size slider, Band style |
| tools/cover/style-block | `tools-cover-style-block.png` | Block style | Block style |
| tools/cover/style-outline | `tools-cover-style-outline.png` | Outline style | Outline style |
| tools/cover/style-serif | `tools-cover-style-serif.png` | Serif style | Serif style |
| tools/cover/style-soft | `tools-cover-style-soft.png` | Soft style | Soft style |
| tools/captions card, hero, explore | `tools-captions-hero.png` | Captions playing on the take | Captions on, Play |
| tools/captions (spare) | `tools-captions-pane.png` | The Captions pane | Captions tile |
| tools/captions (spare) | `tools-captions-lines.png` | Lines: "You said something different in 1 place" | Captions, Lines |
| tools/captions/check-a-word | `tools-captions-check-a-word.png` | The difference card: "and honestly it works great", Use what I said, Hear it | Lines, Next |
| tools/captions/edit-a-line | `tools-captions-edit-a-line.png` | One line open: words, start, end, Play this line, Delete line | Lines, pencil |
| tools/captions/style-size-and-position | `tools-captions-style-size-and-position.png` | Customize, Layout tab: words on screen, size, position | Customize, Layout |
| tools/captions (spare) | `tools-captions-style-text.png` | Customize, Text tab: font, all caps, thickness | Customize |
| tools/day-1-vs-today card, hero, explore | `tools-day-1-vs-today-hero.png` | Day 1 vs Day 30, split screen | -seedDayOne 29 -compareNewestTake, Split screen |
| tools/day-1-vs-today/keep-your-day-1 | `tools-day-1-vs-today-keep-your-day-1.png` | "Keep a Day 1 video?" on the Takes page | First take with day-1.png, close the Edit page |
| tools/day-1-vs-today (spare) | `tools-day-1-vs-today-day-1-card.png` | Takes page with the Day 1 video card | After the comparison seed |
| tools/day-1-vs-today (spare) | `tools-day-1-vs-today-today-ready.png` | Camera with today.png, ready | Second take |
| tools/day-1-vs-today (spare) | `tools-day-1-vs-today-compare.png` | Comparison playing, one after the other | Play |
| tools/day-1-vs-today/compare-and-share | `tools-day-1-vs-today-compare-and-share.png` | The comparison's Export sheet | Export |
| tools/storage card, hero, explore | `tools-storage-hero.png` | Storage: Sayfie uses, breakdown, takes largest first | Projects gear, Storage |
| tools/storage/see-what-uses-space | `tools-storage-see-what-uses-space.png` | as hero | as hero |
| tools/storage/pick-and-delete | `tools-storage-pick-and-delete.png` | One take selected, Delete bar | Select, tap a row |
| new: tools/frame card, hero, explore | `tools-frame-hero.png` | Frame pane, 1:1 Feed | Frame tile, 1:1 |
| new: tools/frame | `tools-frame-wide.png` | Frame pane, 16:9 YouTube | 16:9 |
| new: tools/frame | `tools-frame-square.png` | Frame pane, 1:1 Feed | 1:1 |
| new: tools/frame (spare) | `tools-frame-page.png` | Edit page after 1:1 is applied, with a b-roll photo over the take | Apply |
| tools/frame/ready-to-export | `tools-frame-ready-to-export.png` | Edit page after 1:1 is applied, Captions on, no b-roll (taken again 2026-12-03 on a fresh store: Full take, Captions on, Frame 1:1, Apply) | Apply |
| new: tools/b-roll card, hero, explore | `tools-b-roll-hero.png` | Edit page at 0:00: the street photo over the take, its block on the track | -pickBRollPhoto, Add from Photos, then the photo swapped |
| new: tools/b-roll | `tools-b-roll-pane.png` | B-Roll pane: Add from Photos, "B-roll 1" row | B-Roll tile |
| new: tools/b-roll | `tools-b-roll-block.png` | B-roll 1 selected: Layout Full/Placed, Starts, Length | tap B-roll 1 |
| tools/cover (spare) | `tools-cover-text.png` | Cover pane, Text tab, the text at Medium size | Cover, Text, type "My first video" |
| tools/cover/style-band (crop) | `tools-cover-style-band-picture.png` | Only the cover picture (500 x 880), cut from the style shot | ffmpeg crop of `tools-cover-style-band.png` |
| tools/cover/style-block (crop) | `tools-cover-style-block-picture.png` | Only the cover picture (500 x 880), cut from the style shot | ffmpeg crop of `tools-cover-style-block.png` |
| tools/cover/style-outline (crop) | `tools-cover-style-outline-picture.png` | Only the cover picture (500 x 880), cut from the style shot | ffmpeg crop of `tools-cover-style-outline.png` |
| tools/cover/style-serif (crop) | `tools-cover-style-serif-picture.png` | Only the cover picture (500 x 880), cut from the style shot | ffmpeg crop of `tools-cover-style-serif.png` |
| tools/cover/style-soft (crop) | `tools-cover-style-soft-picture.png` | Only the cover picture (500 x 880), cut from the style shot | ffmpeg crop of `tools-cover-style-soft.png` |

## Not filled, or filled differently

- **tools/thumb-scroll/left-hand:** the app has no left-hand mode. The knob sits in the middle for either thumb (the page already says so), so the slot shows the idle knob mid-recording. The More sheet's Auto/Left/Right picker is "Camera side" for the script box, not a hand setting, so it was not used.
- **B-Roll photo:** `-pickBRollPhoto` adds a generated teal/orange test picture. After adding it, the HEIC in the app container (`Library/Application Support/Sayfie/Takes/BRoll/Media/`) was replaced with a 2400 x 1800 crop of `ui-mockup-prototype/images/generated-4.png` (the street), same name and size, so the B-Roll screens show a real-looking photo on Tim's real take.
- **Captions:** the words come from the fake listener (`-fakeSpeech adlib`), not from speech recognition, because the simulator's microphone is silent. The lines and timings are real app output for that transcript.
- **Day 1 vs today:** two real takes (day-1.png, then today.png); `-seedDayOne 29` only re-dates Take 1 to 29 days ago so the comparison reads "Day 1 vs Day 30".
- **Cover styles:** the site's old style images were close crops of the cover. `tools-cover-style-*.png` are the full Cover pane at Extra large text; `-picture.png` are the crops.
- **Frame and B-Roll:** new pages, no slots yet, so each has a `-hero` plus the pane states.
- **Hero showcase and press:** one phone screen per file; the site's compositions (tilted phones, cream panels, press frames) still have to be built around them.
- **Seeds used:** none for the takes themselves. Only `-seedDayOne` (dates) and the swapped b-roll photo above.

## App oddities seen (noted, not fixed)

- **Fake camera preview framing (checked 2026-12-02, not a bug):** the record screen fills the tall 402 x 874 screen with the photo, so it crops the sides and looks tighter than the Edit page, which shows the whole 9:16 take smaller. A pixel overlay matched a plain aspect fill of the photo exactly, the same framing a real iPhone gives a camera feed.
- **Remembered Dual on Free:** after a Pro run turned Dual on, a later Free-plan launch opened the camera with two cameras while the tile showed PRO, and the tile could not be turned off (taps are Pro only). Seen with the Keychain's real Welcome Month running, so it may be intended; worth a check.
- **Export with captions under load:** a 31 s take with captions and b-roll took about 100 s to save on the simulator while another project's tests ran; a 120 s wait timed out once.
- **Storage numbers:** "free on this iPhone" is the Mac's disk (178 GB of 1 TB), as the simulator reports it.
- **Dual ready screen:** shows "Two cameras use about twice the space: about 32 hr left." until Record, so the recording shot is the better hero.
- **Captions switch after a new take:** the Captions pane opened with the switch off although 22 lines were already made, so the probe turned it on before the captions shots.
- **Free-plan export copy:** on a Free launch the Export sheet named the Keychain's real Welcome Month ("until 16 December"), so every Edit shot uses `-fakePlan pro`.
