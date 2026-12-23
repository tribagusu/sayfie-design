// Every site image slot: output path (exports/<out>.png), the old file's pixel size, and what goes in it.
// Phones hold unedited screenshots from ../app; zooms are crops of them at no more than their own pixels.
export const SHOT_W = 1206, SHOT_H = 2622;

const CREAM = 'linear-gradient(180deg,#fcf0d9 0%,#fbefd8 100%)';
const DARK = '#2c2823';
const SHOWCASE = 'linear-gradient(180deg,#f9e1b3 0%,#fdeed8 100%)';
export const TAG = {
  listen: '#cbe6f7', split: '#f7ddb0', full: '#f5d0c3', thumb: '#dcd2f5', dual: '#c3e7e1', review: '#d2ecbf',
  thumbnail: '#f4cfe0', subtitles: '#cfd7f5', day1: '#f7d9b9', storage: '#d8dfca',
  frame: '#ebd2ef', // proposed: the retired Music tag colour
  broll: '#d3dde6', // proposed: a new slate tag colour
};

const P = (src, x, y, w, o = {}) => ({ t: 'phone', src, x, y, w, ...o });
const Z = (src, crop, x, y, w, o = {}) => ({ t: 'zoom', src, crop, x, y, w, r: o.r ?? 24, ...o });
const C = (text, icon, x, y, fs, o = {}) => ({ t: 'chip', text, icon, x, y, fs, ...o });
const PH = (w) => w * 2.1145; // outer height of a phone of outer width w

// Layouts, measured from the old exports (phone position and size, panel radius).
const hero = (out, src, extra = [], bg = CREAM, shadow, pw = 826, py = 148) => ({ out, w: 1280, h: 1600, panel: { bg, r: 96 }, items: [P(src, (1280 - pw) / 2, py, pw, { shadow }), ...extra] });
const heroPhone = (out, src, extra = [], bg = CREAM, shadow, pw = 464, py = 76) => ({ out, w: 700, h: 920, panel: { bg, r: 60 }, items: [P(src, (700 - pw) / 2, py, pw, { shadow }), ...extra] });
const card = (out, src, tag, w = 822, h = 684) => ({ out, w, h, panel: { bg: tag }, items: [P(src, (w - 472) / 2, 84, 472)] });
const cardWide = (out, src, tag, h) => ({ out, w: 800, h, panel: { bg: tag }, items: [P(src, 124, 84, 552)] });
const cardPhone = (out, src, tag) => ({ out, w: 716, h: 460, panel: { bg: tag }, items: [P(src, 172, 60, 372)] });
const explore = (out, src, h = 860) => ({ out, w: 400, h, items: [P(src, 0, (h - PH(400)) / 2, 400, { shadow: 'none' })] });
const screen811 = (out, src, bg = CREAM, shadow) => ({ out, w: 811, h: 1120, panel: { bg, r: 60 }, items: [P(src, 159.5, 68, 492, { shadow })] });
const screen592 = (out, src, bg = CREAM) => ({ out, w: 592, h: 1120, panel: { bg, r: 60 }, items: [P(src, 60, 68, 472)] });
const screen1248 = (out, src, bg = CREAM) => ({ out, w: 1248, h: 1200, panel: { bg, r: 60 }, items: [P(src, 378, 68, 492)] });
const screen520 = (out, src, bg = CREAM, shadow) => ({ out, w: 520, h: 800, panel: { bg, r: 52 }, items: [P(src, 74, 52, 372, { shadow })] });
const screen560 = (out, src) => ({ out, w: 560, h: 800, panel: { bg: CREAM, r: 52 }, items: [P(src, 104, 52, 352)] });
// A full-width crop of one screenshot, filling a rounded card (the How it works steps).
const step = (out, src, w, h, y) => ({ out, w, h, panel: { r: 52, bg: '#000' }, items: [Z(src, [0, y, SHOT_W, SHOT_W * h / w], 0, 0, w, { r: 0, shadow: 'none', ring: false })] });

const comps = [];
const add = (...c) => comps.push(...c);

// ---------- Home ----------
add({
  out: 'home/hero-showcase', w: 2560, h: 1440, panel: { bg: SHOWCASE, radii: '96px 96px 0 0' }, items: [
    P('home-hero-listen', 0, 300, 800, { cx: 690, rot: -6, z: 1 }),
    P('home-hero-split-take', 0, 330, 800, { cx: 1870, rot: 6, z: 1 }),
    P('home-hero-full-take', 0, 120, 840, { cx: 1280, z: 2 }),
    C('Listen', 'headphones', 190, 215, 44, { rot: -4 }),
    C('Split take', 'rows-3', 2075, 190, 44, { rot: 4 }),
    C('Full take', 'video', 560, 1130, 44, { v: 'dark', rot: -3, z: 12 }),
  ],
});
add({
  out: 'home/hero-showcase-phone', w: 700, h: 880, panel: { bg: SHOWCASE, radii: '64px 64px 0 0' }, items: [
    P('home-hero-listen', 0, 170, 290, { cx: 140, rot: -6, z: 1 }),
    P('home-hero-split-take', 0, 180, 290, { cx: 560, rot: 6, z: 1 }),
    P('home-hero-full-take', 0, 70, 330, { cx: 350, z: 2 }),
    C('Listen', 'headphones', 22, 88, 24, { rot: -4 }),
    C('Split take', 'rows-3', 512, 70, 24, { rot: 4 }),
    C('Full take', 'video', 150, 760, 24, { v: 'dark', rot: -3, z: 12 }),
  ],
});
// How it works: four steps, each a crop of one real screen.
add(
  step('home/step-listen', 'home-step-listen', 552, 842, 510),
  step('home/step-listen-phone', 'home-step-listen', 702, 682, 380),
  step('home/step-record', 'home-step-record', 552, 842, 190),
  step('home/step-record-phone', 'home-step-record', 702, 802, 200),
  step('home/step-fix-subtitles', 'home-step-fix-subtitles', 552, 842, 400),
  step('home/step-fix-subtitles-phone', 'home-step-fix-subtitles', 702, 742, 1225),
  step('home/step-post-it', 'home-step-post-it', 552, 842, 455),
  step('home/step-post-it-phone', 'home-step-post-it', 702, 802, 180),
);
// Features: the panel beside each feature's text.
const SPEED = [630, 2372, 540, 116]; // Listen's 0.75x / 0.9x / 1x control
const SPLIT_PROGRESS = [330, 1060, 880, 200]; // "Sentence 4 of 8" and the sentence bars
const DIFF_CARD = [70, 1848, 1100, 372]; // "You said something different here"
add(
  hero('home/feature-listen', 'home-feature-listen', [Z('home-feature-listen', SPEED, 36, 1330, 480, { rot: -3 })], CREAM, undefined, 770),
  heroPhone('home/feature-listen-phone', 'home-feature-listen', [Z('home-feature-listen', SPEED, 18, 770, 290, { r: 16, rot: -3 })]),
  hero('home/feature-split-take', 'home-feature-split-take'),
  heroPhone('home/feature-split-take-phone', 'home-feature-split-take'),
  hero('home/feature-full-take', 'home-feature-full-take', [C('The script waits for you.', 'video', 650, 1260, 30, { v: 'sunny', rot: -3 })], DARK, 'dark'),
  heroPhone('home/feature-full-take-phone', 'home-feature-full-take', [C('The script waits for you.', 'video', 300, 720, 20, { v: 'sunny', rot: -3 })], DARK, 'dark'),
  hero('home/feature-subtitles', 'home-feature-subtitles', [Z('tools-captions-check-a-word', DIFF_CARD, 24, 1190, 700, { rot: -3 })]),
  heroPhone('home/feature-subtitles-phone', 'home-feature-subtitles', [Z('tools-captions-check-a-word', DIFF_CARD, 12, 690, 400, { r: 16, rot: -3 })]),
);

// ---------- Tools ----------
// Listen
add(
  hero('tools/listen/hero', 'tools-listen-hero', [Z('tools-listen-hero', SPEED, 36, 1330, 480, { rot: -3 })], CREAM, undefined, 770),
  heroPhone('tools/listen/hero-phone', 'tools-listen-hero'),
  card('tools/listen/card', 'tools-listen-hero', TAG.listen, 836),
  cardPhone('tools/listen/card-phone', 'tools-listen-hero', TAG.listen),
  explore('tools/listen/explore', 'tools-listen-hero'),
);
// Split take
// The same screen as the home feature: the saved panel with Play, Redo and Finish says what Split take is (the founder, 2026-12-03).
add(
  hero('tools/split-take/hero', 'home-feature-split-take'),
  heroPhone('tools/split-take/hero-phone', 'home-feature-split-take'),
  cardWide('tools/split-take/card', 'home-feature-split-take', TAG.split, 1200),
  cardPhone('tools/split-take/card-phone', 'home-feature-split-take', TAG.split),
  explore('tools/split-take/explore', 'home-feature-split-take'),
);
// Full take (its screens sit on the dark panel, as before)
add(
  hero('tools/full-take/hero', 'tools-full-take-hero'),
  heroPhone('tools/full-take/hero-phone', 'tools-full-take-hero'),
  cardWide('tools/full-take/card', 'tools-full-take-hero', TAG.full, 1200),
  cardPhone('tools/full-take/card-phone', 'tools-full-take-hero', TAG.full),
  explore('tools/full-take/explore', 'tools-full-take-hero'),
  screen811('tools/full-take/auto-scroll', 'tools-full-take-auto-scroll', DARK, 'dark'),
  screen520('tools/full-take/auto-scroll-phone', 'tools-full-take-auto-scroll', DARK, 'dark'),
  screen811('tools/full-take/thumb-scroll', 'tools-full-take-thumb-scroll', DARK, 'dark'),
  screen520('tools/full-take/thumb-scroll-phone', 'tools-full-take-thumb-scroll', DARK, 'dark'),
);
// Thumb scroll: two phones in the hero, as before (the script going on behind, the knob held in front).
add(
  {
    out: 'tools/thumb-scroll/hero', w: 1280, h: 1720, panel: { bg: CREAM, r: 96 }, items: [
      P('tools-thumb-scroll-auto-scroll-too', 0, 236, 740, { cx: 400, rot: -7, z: 1 }),
      P('tools-thumb-scroll-hero', 360, 128, 826, { z: 2 }),
      C('Let go', 'hand', 40, 196, 30, { rot: -6 }),
      C('Hold and slide', 'move-vertical', 420, 1150, 30, { v: 'sunny', rot: -3 }),
    ],
  },
  heroPhone('tools/thumb-scroll/hero-phone', 'tools-thumb-scroll-hero', [C('Hold and slide', 'move-vertical', 70, 700, 22, { v: 'sunny', rot: -3 })]),
  card('tools/thumb-scroll/card', 'tools-thumb-scroll-hero', TAG.thumb, 836),
  cardPhone('tools/thumb-scroll/card-phone', 'tools-thumb-scroll-hero', TAG.thumb),
  explore('tools/thumb-scroll/explore', 'tools-thumb-scroll-hero'),
  screen592('tools/thumb-scroll/hold-and-slide', 'tools-thumb-scroll-hold-and-slide'),
  screen520('tools/thumb-scroll/hold-and-slide-phone', 'tools-thumb-scroll-hold-and-slide'),
  screen592('tools/thumb-scroll/auto-scroll-too', 'tools-thumb-scroll-auto-scroll-too'),
  screen520('tools/thumb-scroll/auto-scroll-too-phone', 'tools-thumb-scroll-auto-scroll-too'),
  screen592('tools/thumb-scroll/left-hand', 'tools-thumb-scroll-left-hand'),
  screen520('tools/thumb-scroll/left-hand-phone', 'tools-thumb-scroll-left-hand'),
);
// Dual camera: real screens now, so no "Illustration, not a real screen" badge.
add(
  hero('tools/dual-camera/hero', 'tools-dual-camera-hero'),
  heroPhone('tools/dual-camera/hero-phone', 'tools-dual-camera-hero'),
  card('tools/dual-camera/card', 'tools-dual-camera-hero', TAG.dual),
  cardPhone('tools/dual-camera/card-phone', 'tools-dual-camera-hero', TAG.dual),
  explore('tools/dual-camera/explore', 'tools-dual-camera-hero', 868),
  screen1248('tools/dual-camera/picture-in-picture', 'tools-dual-camera-picture-in-picture'),
  screen560('tools/dual-camera/picture-in-picture-phone', 'tools-dual-camera-picture-in-picture'),
  screen1248('tools/dual-camera/split-layout', 'tools-dual-camera-split-layout'),
  screen560('tools/dual-camera/split-layout-phone', 'tools-dual-camera-split-layout'),
);
// Trim
add(
  hero('tools/trim/hero', 'tools-trim-hero', [C('No watermark', 'badge-check', 905, 470, 30, { v: 'sunny', rot: 4 })]),
  heroPhone('tools/trim/hero-phone', 'tools-trim-hero', [C('No watermark', 'badge-check', 476, 262, 22, { v: 'sunny', rot: 4 })]),
  card('tools/trim/card', 'tools-trim-hero', TAG.review),
  cardPhone('tools/trim/card-phone', 'tools-trim-hero', TAG.review),
  explore('tools/trim/explore', 'tools-trim-hero'),
  screen811('tools/trim/watch-your-take', 'tools-trim-watch-your-take'),
  screen520('tools/trim/watch-your-take-phone', 'tools-trim-watch-your-take'),
  screen811('tools/trim/trim-it', 'tools-trim-trim-it'),
  screen520('tools/trim/trim-it-phone', 'tools-trim-trim-it'),
  screen811('tools/trim/share-it', 'tools-trim-share-it'),
  screen520('tools/trim/share-it-phone', 'tools-trim-share-it'),
);
// Cover: the five style cards are crops of the cover picture (500 x 880), around the text.
const STYLE_ROW = [36, 1812, 1134, 150]; // the five text style buttons
add(
  hero('tools/cover/hero', 'tools-cover-hero', [Z('tools-cover-hero', STYLE_ROW, 30, 1210, 660, { rot: -3, shadow: 'dark' })]),
  heroPhone('tools/cover/hero-phone', 'tools-cover-hero'),
  card('tools/cover/card', 'tools-cover-hero', TAG.thumbnail),
  cardPhone('tools/cover/card-phone', 'tools-cover-hero', TAG.thumbnail),
  explore('tools/cover/explore', 'tools-cover-hero'),
  screen1248('tools/cover/tall', 'tools-cover-tall'),
  screen520('tools/cover/tall-phone', 'tools-cover-tall'),
  screen1248('tools/cover/wide', 'tools-cover-wide'),
  screen520('tools/cover/wide-phone', 'tools-cover-wide'),
);
for (const s of ['band', 'block', 'outline', 'serif', 'soft']) {
  add({ out: `tools/cover/style-${s}`, w: 480, h: 300, panel: { r: 40, bg: '#000' }, items: [Z(`tools-cover-style-${s}-picture`, [8, 381, 484, 302.5], 0, 0, 480, { srcW: 500, srcH: 880, r: 0, shadow: 'none', ring: false })] });
}
// Captions
const CAPTION = [360, 1400, 486, 150]; // the caption on the playing take
add(
  hero('tools/captions/hero', 'tools-captions-hero', [Z('tools-captions-hero', CAPTION, 60, 1210, 486, { rot: -3, shadow: 'dark' })]),
  heroPhone('tools/captions/hero-phone', 'tools-captions-hero'),
  card('tools/captions/card', 'tools-captions-hero', TAG.subtitles),
  cardPhone('tools/captions/card-phone', 'tools-captions-hero', TAG.subtitles),
  explore('tools/captions/explore', 'tools-captions-hero'),
  screen811('tools/captions/check-a-word', 'tools-captions-check-a-word'),
  screen520('tools/captions/check-a-word-phone', 'tools-captions-check-a-word'),
  screen811('tools/captions/edit-a-line', 'tools-captions-edit-a-line'),
  screen520('tools/captions/edit-a-line-phone', 'tools-captions-edit-a-line'),
  screen811('tools/captions/style-size-and-position', 'tools-captions-style-size-and-position'),
  screen520('tools/captions/style-size-and-position-phone', 'tools-captions-style-size-and-position'),
);
// Day 1 vs today: real screens replace the illustrations.
const PARTS = [0, 1978, 1206, 440]; // Day 1 and Day 30 parts on the comparison
add(
  hero('tools/day-1-vs-today/hero', 'tools-day-1-vs-today-hero', [Z('tools-day-1-vs-today-hero', PARTS, 24, 1180, 700, { rot: -3, shadow: 'dark' })]),
  heroPhone('tools/day-1-vs-today/hero-phone', 'tools-day-1-vs-today-hero'),
  cardWide('tools/day-1-vs-today/card', 'tools-day-1-vs-today-hero', TAG.day1, 1200),
  cardPhone('tools/day-1-vs-today/card-phone', 'tools-day-1-vs-today-hero', TAG.day1),
  { out: 'tools/day-1-vs-today/explore', w: 608, h: 528, items: [P('tools-day-1-vs-today-hero', 40, 7, 400, { shadow: 'none' })] },
  { out: 'tools/day-1-vs-today/explore-phone', w: 240, h: 400, items: [P('tools-day-1-vs-today-hero', 4, 4, 232, { shadow: 'none' })] },
  { out: 'tools/day-1-vs-today/keep-your-day-1', w: 1248, h: 1040, panel: { bg: CREAM, r: 60 }, items: [P('tools-day-1-vs-today-keep-your-day-1', 394, 34, 460)] },
  { out: 'tools/day-1-vs-today/keep-your-day-1-phone', w: 580, h: 760, panel: { bg: CREAM, r: 52 }, items: [P('tools-day-1-vs-today-keep-your-day-1', 104, 52, 372)] },
  { out: 'tools/day-1-vs-today/compare-and-share', w: 1248, h: 1040, panel: { bg: CREAM, r: 60 }, items: [P('tools-day-1-vs-today-compare-and-share', 394, 34, 460)] },
  { out: 'tools/day-1-vs-today/compare-and-share-phone', w: 580, h: 760, panel: { bg: CREAM, r: 52 }, items: [P('tools-day-1-vs-today-compare-and-share', 104, 52, 372)] },
);
// Storage
add(
  hero('tools/storage/hero', 'tools-storage-hero', [C('On your phone', 'smartphone', 60, 1220, 30, { v: 'sunny', rot: -3 })]),
  heroPhone('tools/storage/hero-phone', 'tools-storage-hero', [C('On your phone', 'smartphone', 40, 700, 22, { v: 'sunny', rot: -3 })]),
  cardWide('tools/storage/card', 'tools-storage-hero', TAG.storage, 666),
  cardPhone('tools/storage/card-phone', 'tools-storage-hero', TAG.storage),
  explore('tools/storage/explore', 'tools-storage-hero'),
  screen1248('tools/storage/see-what-uses-space', 'tools-storage-see-what-uses-space'),
  screen520('tools/storage/see-what-uses-space-phone', 'tools-storage-see-what-uses-space'),
  screen1248('tools/storage/pick-and-delete', 'tools-storage-pick-and-delete'),
  screen520('tools/storage/pick-and-delete-phone', 'tools-storage-pick-and-delete'),
);
// New: Frame
add(
  hero('tools/frame/hero', 'tools-frame-hero'),
  heroPhone('tools/frame/hero-phone', 'tools-frame-hero'),
  card('tools/frame/card', 'tools-frame-hero', TAG.frame),
  cardPhone('tools/frame/card-phone', 'tools-frame-hero', TAG.frame),
  explore('tools/frame/explore', 'tools-frame-hero'),
  screen1248('tools/frame/wide', 'tools-frame-wide'),
  screen520('tools/frame/wide-phone', 'tools-frame-wide'),
  screen1248('tools/frame/square', 'tools-frame-square'),
  screen520('tools/frame/square-phone', 'tools-frame-square'),
  screen1248('tools/frame/ready-to-export', 'tools-frame-ready-to-export'),
  screen520('tools/frame/ready-to-export-phone', 'tools-frame-ready-to-export'),
);
// New: B-Roll
add(
  hero('tools/b-roll/hero', 'tools-b-roll-hero'),
  heroPhone('tools/b-roll/hero-phone', 'tools-b-roll-hero'),
  card('tools/b-roll/card', 'tools-b-roll-hero', TAG.broll),
  cardPhone('tools/b-roll/card-phone', 'tools-b-roll-hero', TAG.broll),
  explore('tools/b-roll/explore', 'tools-b-roll-hero'),
  screen1248('tools/b-roll/add-a-photo', 'tools-b-roll-pane'),
  screen520('tools/b-roll/add-a-photo-phone', 'tools-b-roll-pane'),
  screen1248('tools/b-roll/place-it', 'tools-b-roll-block'),
  screen520('tools/b-roll/place-it-phone', 'tools-b-roll-block'),
);

// ---------- Press ----------
for (const s of ['listen', 'captions', 'full-take', 'split-take']) {
  add(
    { out: `press/${s}`, w: 604, h: 1000, panel: { bg: CREAM, r: 48 }, items: [P(`press-${s}`, 86, 42, 432)] },
    { out: `press/${s}-phone`, w: 300, h: 600, panel: { bg: CREAM, r: 48 }, items: [P(`press-${s}`, 34, 52, 232)] },
  );
}

// ---------- Share image ----------
add({
  out: 'public/sayfie-share', w: 1200, h: 630, panel: { bg: '#f0b449' }, items: [
    { html: `<div class="abs" style="left:72px;top:72px;width:204px;height:64px;border-radius:14px;background:#fffcf5;display:flex;align-items:center;justify-content:center"><img src="assets/brand/sayfie-lockup-d1.svg" style="height:40px"></div>` },
    { html: `<div class="abs" style="left:72px;top:182px;width:620px;font-family:Bricolage;font-weight:800;font-size:76px;line-height:0.98;letter-spacing:-0.045em;color:#2e2008;font-variation-settings:'opsz' 96">Say what you wanna say. To the world.</div>` },
    { html: `<div class="abs" style="left:72px;top:424px;width:640px;font-family:Jakarta;font-weight:500;font-size:21px;line-height:1.55;color:#2e2008">Listen to your script, record it one sentence at a time, then add captions in your own words.</div>` },
    { html: `<div class="abs" style="left:72px;top:534px;font-family:Jakarta;font-weight:700;font-size:20px;color:#2e2008">sayfie.app</div>` },
    P('tools-split-take-saved', 0, 78, 330, { cx: 922, rot: 8, z: 2 }),
  ],
});

export const COMPS = comps;
