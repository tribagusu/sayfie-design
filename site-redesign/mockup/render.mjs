// Renders the mockups to ../exports with headless Chrome, one Chrome process at a time, a fresh temp profile each run.
// Run: node render.mjs [job-prefix ...]
import fs from 'fs'; import os from 'os'; import path from 'path'; import { execFile } from 'child_process';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../exports');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const only = process.argv.slice(2);
const base = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--virtual-time-budget=15000'];

function chrome(args) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'site-redesign-chrome-'));
  return new Promise((res, rej) => execFile(CHROME, [...base, `--user-data-dir=${profile}`, ...args], { maxBuffer: 64 << 20 }, (e, out) => {
    fs.rmSync(profile, { recursive: true, force: true });
    // Chrome sometimes exits non-zero in teardown after the work is done; the callers check what it wrote.
    res(out || '');
  }));
}
const url = (page, q = {}) => 'file://' + path.join(HERE, page) + '?' + new URLSearchParams(q);

async function height(page, w, h, q) {
  const dom = await chrome([`--window-size=${w},${h}`, '--force-device-scale-factor=1', '--dump-dom', url(page, q)]);
  const m = dom.match(/data-h="(\d+)"/); if (!m) throw new Error('no data-h on ' + page);
  return +m[1];
}
async function shot(job) {
  let { page, w, q = {}, out, scale = 1 } = job;
  let h = job.h;
  if (w < 500) { q = { src: page, h: h === 'full' ? 'full' : h, ...(w !== 390 ? { fw: w } : {}), ...q }; page = 'frame.html'; }
  if (h === 'full') h = await height(page, w < 500 ? 600 : w, w >= 1024 ? 900 : 844, q);
  await chrome([`--window-size=${w < 500 ? 600 : w},${h}`, `--force-device-scale-factor=${scale}`, `--screenshot=${path.join(OUT, out)}`, url(page, q)]);
  if (!fs.existsSync(path.join(OUT, out))) throw new Error('no screenshot ' + out);
  if (w < 500) await crop(path.join(OUT, out), w * scale, h * scale);
  console.log(out, `${w}x${h}@${scale}`);
}

// The 390 shots are taken 600 wide (Chrome's floor) and cropped to 390 from the left with ffmpeg.
function crop(file, w, h) {
  const tmp = file.replace(/\.png$/, '.tmp.png');
  return new Promise((res, rej) => execFile('/opt/homebrew/bin/ffmpeg', ['-v', 'error', '-y', '-i', file, '-vf', `crop=${w}:${h}:0:0`, tmp], (e) => { if (e) return rej(e); fs.renameSync(tmp, file); res(); }));
}

const JOBS = [];
for (const d of ['a', 'b']) {
  JOBS.push({ name: `${d}-full-1440`, page: `${d}.html`, w: 1440, h: 'full', out: `home-${d}-1440.png` });
  JOBS.push({ name: `${d}-full-390`, page: `${d}.html`, w: 390, h: 'full', scale: 2, out: `home-${d}-390.png` });
  JOBS.push({ name: `${d}-first`, page: `${d}.html`, w: 1440, h: 900, out: `home-${d}-first-screen-1440.png` });
  for (const s of [1, 2, 3, 4]) {
    JOBS.push({ name: `${d}-how-${s}`, page: `${d}.html`, w: 1440, h: 900, q: { state: s, only: 'how' }, out: `parts/${d}-how-1440-${s}.png` });
    JOBS.push({ name: `${d}-how-m${s}`, page: `${d}.html`, w: 390, h: 844, scale: 2, q: { state: s, only: 'how' }, out: `parts/${d}-how-390-${s}.png` });
  }
}
JOBS.push({ name: 'r2-full-1440', page: 'r2.html', w: 1440, h: 'full', out: 'r2-home-1440.png' });
JOBS.push({ name: 'r2-full-390', page: 'r2.html', w: 390, h: 'full', scale: 2, out: 'r2-home-390.png' });
JOBS.push({ name: 'r2-first', page: 'r2.html', w: 1440, h: 900, out: 'r2-home-first-screen-1440.png' });
JOBS.push({ name: 'r2-menu', page: 'r2.html', w: 390, h: 844, scale: 2, q: { menu: 1 }, out: 'r2-menu-390.png' });
for (const v of ['v1', 'v2']) for (const s of [1, 2, 3, 4]) {
  JOBS.push({ name: `r2-how-${v}-${s}`, page: 'r2.html', w: 1440, h: 900, q: { how: v, state: s, only: 'how' }, out: `parts/r2-${v}-1440-${s}.png` });
  JOBS.push({ name: `r2-how-${v}-m${s}`, page: 'r2.html', w: 390, h: 844, scale: 2, q: { how: v, state: s, only: 'how' }, out: `parts/r2-${v}-390-${s}.png` });
}
JOBS.push({ name: 'r2-sheet-v1', page: 'r2sheet.html', w: 1600, h: 'full', q: { v: 'v1' }, out: 'r2-how-v1.png' });
JOBS.push({ name: 'r2-sheet-v2', page: 'r2sheet.html', w: 1600, h: 'full', q: { v: 'v2' }, out: 'r2-how-v2.png' });
JOBS.push({ name: 'r2-sheet-overview', page: 'r2overview.html', w: 1200, h: 'full', out: 'r2-overview.png' });
JOBS.push({ name: 'a-menu', page: 'a.html', w: 1440, h: 900, q: { menu: 1 }, out: 'home-a-menu-open-1440.png' });
JOBS.push({ name: 'sheet-how-a', page: 'sheet.html', w: 1600, h: 'full', q: { d: 'a' }, out: 'home-a-how-it-works.png' });
JOBS.push({ name: 'sheet-how-b', page: 'sheet.html', w: 1600, h: 'full', q: { d: 'b' }, out: 'home-b-how-it-works.png' });
JOBS.push({ name: 'sheet-overview', page: 'overview.html', w: 1200, h: 'full', out: 'overview.png' });

fs.mkdirSync(path.join(OUT, 'parts'), { recursive: true });
for (const j of JOBS.filter((j) => !only.length || only.some((o) => j.name.startsWith(o)))) await shot(j);

// Round 3: Pricing, Tools, Thumb scroll, and the overview sheet.
const R3 = [['pricing', 'pricing.html'], ['tools', 'tools.html', { hover: 1 }], ['tool-thumb-scroll', 'tool-thumb-scroll.html']];
const R3JOBS = [];
for (const [n, page, q = {}] of R3) {
  R3JOBS.push({ name: `r3-${n}-1440`, page, w: 1440, h: 'full', q, out: `r3-${n}-1440.png` });
  R3JOBS.push({ name: `r3-${n}-390`, page, w: 390, h: 'full', scale: 2, out: `r3-${n}-390.png` });
}
R3JOBS.push({ name: 'r3-sheet-overview', page: 'r3overview.html', w: 1200, h: 'full', out: 'r3-overview.png' });
for (const j of R3JOBS.filter((j) => only.some((o) => j.name.startsWith(o)))) await shot(j);

// Round 4: Home on site.css with V1 final, the two step 4 proposals, the fixed pages, and the sheets.
const R4 = [];
R4.push({ name: 'r4-home-1440', page: 'home.html', w: 1440, h: 'full', out: 'r4-home-1440.png' });
R4.push({ name: 'r4-home-390', page: 'home.html', w: 390, h: 'full', scale: 2, out: 'r4-home-390.png' });
R4.push({ name: 'r4-home-first', page: 'home.html', w: 1440, h: 900, out: 'r4-home-first-screen-1440.png' });
for (const s of [1, 2, 3, 4]) {
  R4.push({ name: `r4-how-${s}`, page: 'home.html', w: 1440, h: 900, q: { state: s, only: 'how' }, out: `parts/r4-how-1440-${s}.png` });
  R4.push({ name: `r4-how-m${s}`, page: 'home.html', w: 390, h: 844, scale: 2, q: { state: s, only: 'how' }, out: `parts/r4-how-390-${s}.png` });
}
for (const v of ['a', 'b']) {
  for (const f of [1, 2, 3]) R4.push({ name: `r4-post-${v}-${f}`, page: 'home.html', w: 1440, h: 900, q: { state: 4, only: 'how', post: v, frame: f }, out: `parts/r4-post-${v}-1440-${f}.png` });
  R4.push({ name: `r4-post-${v}-m`, page: 'home.html', w: 390, h: 844, scale: 2, q: { state: 4, only: 'how', post: v, frame: 3 }, out: `parts/r4-post-${v}-390.png` });
}
R4.push({ name: 'r4-pricing-1440', page: 'pricing.html', w: 1440, h: 'full', out: 'r4-pricing-1440.png' });
R4.push({ name: 'r4-tools-1440', page: 'tools.html', w: 1440, h: 'full', q: { hover: 1 }, out: 'r4-tools-1440.png' });
R4.push({ name: 'r4-pricing-390', page: 'pricing.html', w: 390, h: 'full', scale: 2, out: 'parts/r4-pricing-390.png' });
R4.push({ name: 'r4-tools-390', page: 'tools.html', w: 390, h: 'full', scale: 2, out: 'parts/r4-tools-390.png' });
R4.push({ name: 'r4-tool-1440', page: 'tool-thumb-scroll.html', w: 1440, h: 'full', out: 'r4-tool-thumb-scroll-1440.png' });
R4.push({ name: 'r4-tool-390', page: 'tool-thumb-scroll.html', w: 390, h: 'full', scale: 2, out: 'r4-tool-thumb-scroll-390.png' });
R4.push({ name: 'r4-sheet-how', page: 'r4sheet.html', w: 1600, h: 'full', q: { k: 'how' }, out: 'r4-how-v1.png' });
R4.push({ name: 'r4-sheet-post-a', page: 'r4sheet.html', w: 1600, h: 'full', q: { k: 'a' }, out: 'r4-post-a.png' });
R4.push({ name: 'r4-sheet-post-b', page: 'r4sheet.html', w: 1600, h: 'full', q: { k: 'b' }, out: 'r4-post-b.png' });
R4.push({ name: 'r4-sheet-overview', page: 'r4overview.html', w: 1200, h: 'full', out: 'r4-overview.png' });
for (const j of R4.filter((j) => only.some((o) => j.name.startsWith(o)))) await shot(j);

// Round 5: Home 5-A (home-a kept) and 5-B (round 4 kept), both corrected; the dark globe; closing band options.
const R5 = [];
for (const v of ['a', 'b']) {
  R5.push({ name: `r5-home-${v}-1440`, page: `home-5${v}.html`, w: 1440, h: 'full', out: `r5-home-${v}-1440.png` });
  R5.push({ name: `r5-home-${v}-390`, page: `home-5${v}.html`, w: 390, h: 'full', scale: 2, out: `r5-home-${v}-390.png` });
  R5.push({ name: `r5-first-${v}`, page: `home-5${v}.html`, w: 1440, h: 900, out: `parts/r5-first-${v}.png` });
  R5.push({ name: `r5-first-m${v}`, page: `home-5${v}.html`, w: 390, h: 844, scale: 2, out: `parts/r5-first-390-${v}.png` });
  for (const f of [1, 2, 3]) R5.push({ name: `r5-post-${v}-${f}`, page: `home-5${v}.html`, w: 1440, h: 900, q: { state: 4, only: 'how', frame: f }, out: `parts/r5-post-${v}-${f}.png` });
  R5.push({ name: `r5-post-${v}-m`, page: `home-5${v}.html`, w: 390, h: 844, scale: 2, q: { state: 4, only: 'how', frame: 3 }, out: `parts/r5-post-${v}-390.png` });
  for (const s of [2, 3]) R5.push({ name: `r5-how-${v}-${s}`, page: `home-5${v}.html`, w: 1440, h: 900, q: { state: s, only: 'how' }, out: `parts/r5-how-${v}-${s}.png` });
}
for (const c of ['light', 'ink-master', 'light-none']) R5.push({ name: `r5-close-${c}`, page: 'home-5b.html', w: 1440, h: 'full', q: { only: 'closing', close: c }, out: `parts/r5-close-${c}.png` });
R5.push({ name: 'r5-close-a', page: 'home-5a.html', w: 1440, h: 'full', q: { only: 'closing' }, out: 'parts/r5-close-a.png' });
R5.push({ name: 'r5-close-m', page: 'home-5b.html', w: 390, h: 'full', scale: 2, q: { only: 'closing' }, out: 'parts/r5-close-390.png' });
for (const [n, p] of [['pricing', 'pricing.html'], ['tools', 'tools.html'], ['tool-thumb-scroll', 'tool-thumb-scroll.html']]) R5.push({ name: `r5-page-${n}`, page: p, w: 1440, h: 'full', out: `parts/r5-${n}-1440.png` });
R5.push({ name: 'r5-sheet-first', page: 'r5sheet.html', w: 1600, h: 'full', q: { k: 'first' }, out: 'r5-first-screens-1440.png' });
R5.push({ name: 'r5-sheet-post', page: 'r5sheet.html', w: 1600, h: 'full', q: { k: 'post' }, out: 'r5-post-globe.png' });
R5.push({ name: 'r5-sheet-close', page: 'r5sheet.html', w: 1600, h: 'full', q: { k: 'close' }, out: 'r5-closing-band.png' });
R5.push({ name: 'r5-sheet-overview', page: 'r5overview.html', w: 1200, h: 'full', out: 'r5-overview.png' });
for (const j of R5.filter((j) => only.some((o) => j.name.startsWith(o)))) await shot(j);

// Round 6: Home in the dark (stability.ai's mood), hero H-1 and H-2, header N-1 and N-2, the banner frames, and the sheets.
const R6 = [];
R6.push({ name: 'r6-home-1440', page: 'home-6.html', w: 1440, h: 'full', out: 'r6-home-1440.png' });
R6.push({ name: 'r6-home-390', page: 'home-6.html', w: 390, h: 'full', scale: 2, out: 'r6-home-390.png' });
for (const v of ['h1', 'h2']) {
  R6.push({ name: `r6-first-${v}`, page: 'home-6.html', w: 1440, h: 900, q: { hero: v }, out: `parts/r6-first-${v}.png` });
  R6.push({ name: `r6-first-m${v}`, page: 'home-6.html', w: 390, h: 844, scale: 2, q: { hero: v }, out: `parts/r6-first-390-${v}.png` });
}
R6.push({ name: 'r6-wide', page: 'home-6.html', w: 1920, h: 2160, out: 'r6-first-screen-1920.png' });
R6.push({ name: 'r6-nav-n1', page: 'home-6.html', w: 1440, h: 900, q: { only: 'head' }, out: 'parts/r6-nav-n1.png' });
R6.push({ name: 'r6-nav-n2', page: 'home-6.html', w: 1440, h: 900, q: { only: 'head', nav: 'n2' }, out: 'parts/r6-nav-n2.png' });
R6.push({ name: 'r6-nav-hover', page: 'home-6.html', w: 1440, h: 900, q: { only: 'head', dl: 'hover' }, out: 'parts/r6-nav-hover.png' });
R6.push({ name: 'r6-dl-hero', page: 'home-6.html', w: 1440, h: 900, q: { dl: 'hover' }, out: 'parts/r6-dl-hero.png' });
R6.push({ name: 'r6-menu', page: 'home-6.html', w: 390, h: 844, scale: 2, q: { menu: 1 }, out: 'parts/r6-menu-390.png' });
for (const s of [1, 2, 3, 4]) R6.push({ name: `r6-how-${s}`, page: 'home-6.html', w: 1440, h: 900, q: { state: s, only: 'how' }, out: `parts/r6-how-${s}.png` });
for (const s of [1, 4]) R6.push({ name: `r6-how-m${s}`, page: 'home-6.html', w: 390, h: 844, scale: 2, q: { state: s, only: 'how' }, out: `parts/r6-how-390-${s}.png` });
for (const b of ['1', '2', '3', 'still']) R6.push({ name: `r6-band-${b}`, page: 'home-6.html', w: 1440, h: 'full', q: { only: 'band', band: b }, out: `parts/r6-band-${b}.png` });
R6.push({ name: 'r6-band-saffron', page: 'home-6.html', w: 1440, h: 'full', q: { only: 'band', bandbg: 'saffron' }, out: 'parts/r6-band-saffron.png' });
for (const b of ['1', 'still']) R6.push({ name: `r6-band-m${b}`, page: 'home-6.html', w: 390, h: 'full', scale: 2, q: { only: 'band', band: b }, out: `parts/r6-band-390-${b}.png` });
R6.push({ name: 'r6-sheet-first', page: 'r6sheet.html', w: 1600, h: 'full', q: { k: 'first' }, out: 'r6-first-screen-1440.png' });
R6.push({ name: 'r6-sheet-header', page: 'r6sheet.html', w: 1600, h: 'full', q: { k: 'header' }, out: 'r6-header.png' });
R6.push({ name: 'r6-sheet-how', page: 'r6sheet.html', w: 1600, h: 'full', q: { k: 'how' }, out: 'r6-how-v1.png' });
R6.push({ name: 'r6-sheet-band', page: 'r6sheet.html', w: 1600, h: 'full', q: { k: 'band' }, out: 'r6-banner.png' });
R6.push({ name: 'r6-sheet-overview', page: 'r6overview.html', w: 1200, h: 'full', out: 'r6-overview.png' });
R6.push({ name: 'r6b-first-h3', page: 'home-6.html', w: 1440, h: 900, q: { hero: 'h3' }, out: 'parts/r6b-first-h3.png' });
R6.push({ name: 'r6b-first-h3x', page: 'home-6.html', w: 1440, h: 900, q: { hero: 'h3', listen: 'off' }, out: 'parts/r6b-first-h3-nolisten.png' });
R6.push({ name: 'r6b-first-m3', page: 'home-6.html', w: 390, h: 844, scale: 2, q: { hero: 'h3' }, out: 'parts/r6b-first-390-h3.png' });
R6.push({ name: 'r6b-wide-h3', page: 'home-6.html', w: 1920, h: 1080, q: { hero: 'h3' }, out: 'parts/r6b-first-1920-h3.png' });
R6.push({ name: 'r6b-sheet', page: 'r6sheet.html', w: 1600, h: 'full', q: { k: 'r6b' }, out: 'r6b-first-screen-1440.png' });
for (const j of R6.filter((j) => only.some((o) => j.name.startsWith(o)))) await shot(j);
const R7 = [];
R7.push({ name: 'r7-first', page: 'home-7.html', w: 1440, h: 900, out: 'parts/r7-first-1440.png' });
R7.push({ name: 'r7-first-m', page: 'home-7.html', w: 390, h: 844, scale: 2, out: 'parts/r7-first-390.png' });
R7.push({ name: 'r7-wide', page: 'home-7.html', w: 1920, h: 1080, out: 'r7-first-screen-1920.png' });
R7.push({ name: 'r7-home-1440', page: 'home-7.html', w: 1440, h: 'full', out: 'r7-home-1440.png' });
R7.push({ name: 'r7-home-390', page: 'home-7.html', w: 390, h: 'full', scale: 2, out: 'r7-home-390.png' });
R7.push({ name: 'r7-menu', page: 'home-7.html', w: 390, h: 844, scale: 2, q: { menu: 1 }, out: 'parts/r7-menu-390.png' });
for (const b of ['1', '2', '3', 'still']) R7.push({ name: `r7-band-${b}`, page: 'home-7.html', w: 1440, h: 'full', q: { only: 'band', band: b }, out: `parts/r7-band-${b}.png` });
for (const b of ['1', 'still']) R7.push({ name: `r7-band-m${b}`, page: 'home-7.html', w: 390, h: 'full', scale: 2, q: { only: 'band', band: b }, out: `parts/r7-band-390-${b}.png` });
for (const [n, p] of [['pricing', 'pricing-7.html'], ['tools', 'tools-7.html'], ['tool-thumb-scroll', 'tool-thumb-scroll-7.html']]) {
  R7.push({ name: `r7-page-${n}`, page: p, w: 1440, h: 'full', q: n === 'tools' ? { hover: 1 } : {}, out: `r7-${n}-1440.png` });
  R7.push({ name: `r7-page-m-${n}`, page: p, w: 390, h: 'full', scale: 2, out: `r7-${n}-390.png` });
}
R7.push({ name: 'r7-sheet-first', page: 'r7sheet.html', w: 1600, h: 'full', q: { k: 'first' }, out: 'r7-first-screen-1440.png' });
R7.push({ name: 'r7-sheet-band', page: 'r7sheet.html', w: 1600, h: 'full', q: { k: 'band' }, out: 'r7-banner.png' });
R7.push({ name: 'r7-sheet-overview', page: 'r7overview.html', w: 1600, h: 'full', out: 'r7-overview.png' });
for (const j of R7.filter((j) => only.some((o) => j.name.startsWith(o)))) await shot(j);
const R8 = [];
R8.push({ name: 'r8-first', page: 'home-8.html', w: 1440, h: 900, out: 'parts/r8-first-1440.png' });
R8.push({ name: 'r8-first-m', page: 'home-8.html', w: 390, h: 844, scale: 2, out: 'parts/r8-first-390.png' });
R8.push({ name: 'r8-home-1440', page: 'home-8.html', w: 1440, h: 'full', out: 'r8-home-1440.png' });
R8.push({ name: 'r8-home-390', page: 'home-8.html', w: 390, h: 'full', scale: 2, out: 'r8-home-390.png' });
for (const f of ['light', 'dark']) {
  for (const b of ['1', '2', 'still']) R8.push({ name: `r8-band-${f}-${b}`, page: 'home-8.html', w: 1440, h: 'full', q: { only: 'band', band: b, foot: f }, out: `parts/r8-band-${f}-${b}.png` });
  R8.push({ name: `r8-band-${f}-m`, page: 'home-8.html', w: 390, h: 'full', scale: 2, q: { only: 'band', band: '1', foot: f }, out: `parts/r8-band-${f}-390.png` });
}
R8.push({ name: 'r8-home-dark-1440', page: 'home-8.html', w: 1440, h: 'full', q: { foot: 'dark' }, out: 'parts/r8-home-dark-1440.png' });
for (const [n, p] of [['pricing', 'pricing-8.html'], ['tools', 'tools-8.html'], ['tool-thumb-scroll', 'tool-thumb-scroll-8.html']]) {
  R8.push({ name: `r8-page-${n}`, page: p, w: 1440, h: 'full', q: n === 'tools' ? { hover: 1 } : {}, out: `r8-${n}-1440.png` });
  R8.push({ name: `r8-page-m-${n}`, page: p, w: 390, h: 'full', scale: 2, out: `parts/r8-${n}-390.png` });
}
R8.push({ name: 'r8-sheet-first', page: 'r8sheet.html', w: 1600, h: 'full', q: { k: 'first' }, out: 'r8-first-screen-1440.png' });
R8.push({ name: 'r8-sheet-band', page: 'r8sheet.html', w: 1600, h: 'full', q: { k: 'band' }, out: 'r8-banner-footer.png' });
R8.push({ name: 'r8-sheet-overview', page: 'r8overview.html', w: 1600, h: 'full', out: 'r8-overview.png' });
for (const j of R8.filter((j) => only.some((o) => j.name.startsWith(o)))) await shot(j);



const R9 = [];
R9.push({ name: 'r9-first', page: 'home-9.html', w: 1440, h: 900, out: 'parts/r9-first-1440.png' });
R9.push({ name: 'r9-first-m', page: 'home-9.html', w: 390, h: 844, scale: 2, out: 'parts/r9-first-390.png' });
R9.push({ name: 'r9b-first-1024', page: 'home-9.html', w: 1024, h: 768, out: 'parts/r9b-first-1024.png' });
R9.push({ name: 'r9b-first-1920', page: 'home-9.html', w: 1920, h: 1080, out: 'parts/r9b-first-1920.png' });
R9.push({ name: 'r9-first-tip', page: 'home-9.html', w: 1440, h: 900, q: { dl: 'hover' }, out: 'parts/r9-first-tip-1440.png' });
R9.push({ name: 'r9-menu-m', page: 'home-9.html', w: 390, h: 844, scale: 2, q: { menu: 1 }, out: 'parts/r9-menu-390.png' });
R9.push({ name: 'r9-home-1440', page: 'home-9.html', w: 1440, h: 'full', out: 'r9-home-1440.png' });
R9.push({ name: 'r9-home-390', page: 'home-9.html', w: 390, h: 'full', scale: 2, out: 'r9-home-390.png' });
R9.push({ name: 'r9-home-straight-1440', page: 'home-9.html', w: 1440, h: 'full', q: { edge: 'straight' }, out: 'parts/r9-home-straight-1440.png' });
for (const e of ['round', 'straight']) {
  for (const b of ['1', '2', 'still']) R9.push({ name: `r9-band-${e}-${b}`, page: 'home-9.html', w: 1440, h: 'full', q: { only: 'band', band: b, edge: e }, out: `parts/r9-band-${e}-${b}.png` });
  R9.push({ name: `r9-band-${e}-m`, page: 'home-9.html', w: 390, h: 'full', scale: 2, q: { only: 'band', band: '1', edge: e }, out: `parts/r9-band-${e}-390.png` });
}
for (const s of [2, 4]) R9.push({ name: `r9-how-${s}`, page: 'home-9.html', w: 1440, h: 900, q: { state: s, only: 'how' }, out: `parts/r9-how-${s}.png` });
for (const [n, p] of [['pricing', 'pricing-9.html'], ['tools', 'tools-9.html'], ['tool-thumb-scroll', 'tool-thumb-scroll-9.html']]) {
  R9.push({ name: `r9-page-${n}`, page: p, w: 1440, h: 'full', q: n === 'tools' ? { hover: 1 } : {}, out: `r9-${n}-1440.png` });
  R9.push({ name: `r9-page-m-${n}`, page: p, w: 390, h: 'full', scale: 2, out: `parts/r9-${n}-390.png` });
}
R9.push({ name: 'r9-sheet-first', page: 'r9sheet.html', w: 1600, h: 'full', q: { k: 'first' }, out: 'r9-first-screen-1440.png' });
R9.push({ name: 'r9-sheet-band', page: 'r9sheet.html', w: 1600, h: 'full', q: { k: 'band' }, out: 'r9-banner-footer.png' });
R9.push({ name: 'r9-sheet-overview', page: 'r9overview.html', w: 1600, h: 'full', out: 'r9-overview.png' });
for (const j of R9.filter((j) => only.some((o) => j.name.startsWith(o)))) await shot(j);

// Round 10: the straight-edged dark ending, the banner in three lines.
const R10 = [];
R10.push({ name: 'r10-home-1440', page: 'home-10.html', w: 1440, h: 'full', out: 'r10-home-1440.png' });
R10.push({ name: 'r10-home-390', page: 'home-10.html', w: 390, h: 'full', scale: 2, out: 'r10-home-390.png' });
for (const b of ['1', '2', '3', '4', 'still']) {
  R10.push({ name: `r10-band-${b}`, page: 'home-10.html', w: 1440, h: 'full', q: { only: 'band', band: b }, out: `parts/r10-band-${b}.png` });
  R10.push({ name: `r10-band-m-${b}`, page: 'home-10.html', w: 390, h: 'full', scale: 2, q: { only: 'band', band: b }, out: `parts/r10-band-390-${b}.png` });
}
for (const [n, p] of [['pricing', 'pricing-10.html'], ['tools', 'tools-10.html'], ['tool-thumb-scroll', 'tool-thumb-scroll-10.html']]) {
  R10.push({ name: `r10-page-${n}`, page: p, w: 1440, h: 'full', out: `parts/r10-${n}-1440.png` });
}
R10.push({ name: 'r10-band-n-1', page: 'home-10.html', w: 360, h: 'full', scale: 2, q: { only: 'band', band: '1' }, out: 'parts/r10-band-360-1.png' });
R10.push({ name: 'r10-first', page: 'home-10.html', w: 1440, h: 900, out: 'parts/r10-first-1440.png' });
R10.push({ name: 'r10-first-m', page: 'home-10.html', w: 390, h: 844, scale: 2, out: 'parts/r10-first-390.png' });
R10.push({ name: 'r10-first-n', page: 'home-10.html', w: 360, h: 800, scale: 2, out: 'parts/r10-first-360.png' });
R10.push({ name: 'r10-sheet-first', page: 'r10sheet.html', w: 1600, h: 'full', q: { k: 'first' }, out: 'r10-first-screen-1440.png' });
R10.push({ name: 'r10-sheet-band', page: 'r10sheet.html', w: 1600, h: 'full', q: { k: 'band' }, out: 'r10-banner-footer.png' });
R10.push({ name: 'r10-sheet-states', page: 'r10sheet.html', w: 1600, h: 'full', q: { k: 'states' }, out: 'parts/r10-banner-states.png' });
for (const j of R10.filter((j) => only.some((o) => j.name.startsWith(o)))) await shot(j);
