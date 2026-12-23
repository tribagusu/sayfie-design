// Builds the moving layers of Home's steps from real screenshots of the app (design/site-screens/app).
// Usage: node build-layers.cjs <sayfie-marketing dir> <out dir>   (sharp is taken from the site's node_modules)
const { createRequire } = require("node:module");
const path = require("node:path");
const [, , SITE, OUT] = process.argv;
const sharp = createRequire(path.resolve(SITE) + "/")("sharp");
const APP = path.resolve(__dirname, "../../site-screens/app") + "/";
const W = 1206, H = 2622;

const load = async (name) => (await sharp(APP + name + ".png").removeAlpha().raw().toBuffer({ resolveWithObject: true })).data;
const save = (data, width, height, channels, file, quality = 90) =>
  sharp(Buffer.from(data.buffer, data.byteOffset, data.length), { raw: { width, height, channels } }).webp({ quality, alphaQuality: 90 }).toFile(path.join(OUT, file));
const lum = (d, i) => (d[i] + d[i + 1] + d[i + 2]) / 3;

// ---- Listen: the highlight leaves the screenshot, and the sentence's two lines get a copy in the highlight's colours.
async function listen() {
  const src = await load("home-step-listen");
  const SAFFRON = [240, 180, 73], INK = [46, 32, 8];
  const box = { x0: 88, x1: 207, y0: 673, y1: 754 };
  // How much of the highlight's ink a pixel inside the box holds; its outermost pixels blend with the screen and count as none.
  const RING = 3;
  const near = (x, y, by) => x >= box.x0 - by && x <= box.x1 + by && y >= box.y0 - by && y <= box.y1 + by;
  const inked = (x, y, i) => (near(x, y, -1) ? Math.min(1, Math.max(0, (SAFFRON[0] - src[i]) / (SAFFRON[0] - INK[0]))) : 0);
  const base = Uint8Array.from(src);
  for (let y = box.y0 - RING; y <= box.y1 + RING; y += 1) for (let x = box.x0 - RING; x <= box.x1 + RING; x += 1) {
    const i = (y * W + x) * 3;
    base[i] = base[i + 1] = base[i + 2] = Math.round(255 * inked(x, y, i));
  }
  await save(base, W, H, 3, "listen.webp");
  const y0 = 673, y1 = 862, h = y1 - y0 + 1;
  const said = new Uint8Array(W * h * 3);
  for (let y = y0; y <= y1; y += 1) for (let x = 0; x < W; x += 1) {
    const i = (y * W + x) * 3, o = ((y - y0) * W + x) * 3;
    const t = near(x, y, RING) ? inked(x, y, i) : lum(src, i) / 255;
    for (let c = 0; c < 3; c += 1) said[o + c] = Math.round(SAFFRON[c] + t * (INK[c] - SAFFRON[c]));
  }
  await save(said, W, h, 3, "listen-said.webp");
  console.log("listen: said strip", W, "x", h, "at y", y0);
}

// ---- Record: the Full take screen at 0:07 without its script, and the script as one long strip, from 0:07 on to 0:11.
async function record() {
  const a = await load("home-hero-full-take"), b = await load("home-feature-full-take");
  // The script's window, how far it scrolls between the two shots, and the row (between two lines) where the strip passes from the first shot to the second.
  const win = { x: 430, y: 425, w: 700, h: 820 }, SHIFT = 457, CUT = 1128;
  // The app's own fades, measured on the two shots: none above y 446, whole from 572 to 1199, none below 1243.
  const fade = (y) => Math.min(1, Math.max(0, (y - 446) / 126)) * Math.min(1, Math.max(0, (1243 - y) / 44));
  // The picture behind the script: the darker of the two shots, then an opening where both still hold script.
  const dark = Uint8Array.from(a);
  for (let y = win.y; y < win.y + win.h; y += 1) for (let x = win.x; x < win.x + win.w; x += 1) {
    const i = (y * W + x) * 3;
    if (lum(b, i) < lum(a, i)) for (let c = 0; c < 3; c += 1) dark[i + c] = b[i + c];
  }
  const R = 7;
  const morph = (srcBuf, pick) => {
    const tmp = Uint8Array.from(srcBuf), out = Uint8Array.from(srcBuf);
    for (let y = win.y; y < win.y + win.h; y += 1) for (let x = win.x; x < win.x + win.w; x += 1) for (let c = 0; c < 3; c += 1) {
      let v = srcBuf[(y * W + x) * 3 + c];
      for (let k = -R; k <= R; k += 1) v = pick(v, srcBuf[(y * W + Math.min(W - 1, Math.max(0, x + k))) * 3 + c]);
      tmp[(y * W + x) * 3 + c] = v;
    }
    for (let y = win.y; y < win.y + win.h; y += 1) for (let x = win.x; x < win.x + win.w; x += 1) for (let c = 0; c < 3; c += 1) {
      let v = tmp[(y * W + x) * 3 + c];
      for (let k = -R; k <= R; k += 1) v = pick(v, tmp[(Math.min(H - 1, Math.max(0, y + k)) * W + x) * 3 + c]);
      out[(y * W + x) * 3 + c] = v;
    }
    return out;
  };
  const opened = morph(morph(dark, Math.min), Math.max);
  const bg = Uint8Array.from(dark);
  let residue = 0;
  for (let y = win.y; y < win.y + win.h; y += 1) for (let x = win.x; x < win.x + win.w; x += 1) {
    const i = (y * W + x) * 3;
    if (lum(dark, i) - lum(opened, i) > 14) { residue += 1; for (let c = 0; c < 3; c += 1) bg[i + c] = opened[i + c]; }
  }
  await save(bg, W, H, 3, "record.webp");
  // The script: white, with the share of white each shot adds over the picture as its alpha, the app's fades taken back out.
  const sh = CUT - win.y + (win.y + win.h - (CUT - SHIFT));
  const strip = new Uint8Array(win.w * sh * 4);
  for (let sy = 0; sy < sh; sy += 1) {
    const fromA = sy < CUT - win.y;
    const src = fromA ? a : b, y = fromA ? win.y + sy : CUT - SHIFT + (sy - (CUT - win.y));
    for (let x = 0; x < win.w; x += 1) {
      const i = (y * W + win.x + x) * 3, o = (sy * win.w + x) * 4;
      const under = lum(bg, i);
      const alpha = Math.max(0, (lum(src, i) - under) / (255 - under)) / Math.max(0.2, fade(y));
      strip[o] = strip[o + 1] = strip[o + 2] = 255;
      strip[o + 3] = alpha < 0.06 ? 0 : Math.round(255 * Math.min(1, alpha));
    }
  }
  await save(strip, win.w, sh, 4, "record-script.webp");
  console.log("record: window", win, "strip", win.w, "x", sh, "shift", SHIFT, "residue px", residue);
}

// ---- Add captions: the Edit page at 0:03 is the screen; the track from 0:00 to there, the three captions and the clock are layers.
async function captions() {
  const hero = await load("tools-captions-hero"), first = await load("tools-captions-lines"), trimmed = await load("tools-trim-trimmed");
  const SAFFRON = [240, 180, 73], INK = [46, 32, 8], CHIP = 46;
  // The same place of the track in the shot at 0:00 lies 342 px to the right and 440 px higher (100 px a second; the film strips match pixel for pixel).
  const DX = 342, DY = 440, LEAD = 603;
  const band = { y: 1780, chips: 80, film: 180 }, width = W + DX;
  const px = (buf, x, y) => (x < 0 || x >= W ? [0, 0, 0] : [buf[(y * W + x) * 3], buf[(y * W + x) * 3 + 1], buf[(y * W + x) * 3 + 2]]);
  // A place of the track in the hero's coordinates, with no playhead over it and every chip in its resting look.
  const track = (x, y) => (x >= 476 && x <= 647) || (x >= 597 && x <= 608) ? px(first, x + DX, y - DY) : px(hero, x, y);
  const film = new Uint8Array(width * band.film * 3);
  for (let y = 0; y < band.film; y += 1) for (let x = 0; x < width; x += 1) film.set(track(x - DX, band.y + band.chips + y), (y * width + x) * 3);
  await save(film, width, band.film, 3, "captions-film.webp", 86);
  // The chip of the line being said is saffron with dark words: the resting chip's grey taken to saffron and its white to ink.
  const said = ([v]) => (v <= CHIP ? SAFFRON.map((c) => Math.round((c * v) / CHIP)) : SAFFRON.map((c, i) => Math.round(c + ((v - CHIP) / (255 - CHIP)) * (INK[i] - c))));
  const lines = [[262, 302], [305, 474], [477, 646]];
  const chips = new Uint8Array(width * band.chips * 3 * 3);
  lines.forEach(([from, to], row) => {
    for (let y = 0; y < band.chips; y += 1) for (let x = 0; x < width; x += 1) {
      const at = track(x - DX, band.y + y);
      chips.set(x - DX >= from && x - DX <= to ? said(at) : at, ((row * band.chips + y) * width + x) * 3);
    }
  });
  await save(chips, width, band.chips * 3, 3, "captions-chips.webp", 90);
  // How far the made chip is from the app's own saffron chip, where the playhead does not hide it.
  let diff = 0, count = 0;
  for (let y = 1787; y <= 1852; y += 1) for (let x = 479; x <= 644; x += 1) if (x < 594 || x > 611) { const a = px(hero, x, y), b = said(px(first, x + DX, y - DY)); diff += Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]); count += 3; }
  console.log("captions: made chip against the app's, mean difference", (diff / count).toFixed(2), "of 255");

  // The caption: the band of the picture that holds it, from the small picture of the shots at 0:00 and 0:00.4 (1.504 times smaller) and from the hero.
  // Sprites keep whole rows at the sizes the site serves (a quarter and a half), so no row runs into the next.
  const cap = { x: 360, y: 1418, w: 480, h: 120 }, small = { left: 441, top: 1060, width: 319, height: 80 }, FEATHER = 14;
  const words = new Uint8Array(cap.w * cap.h * 3 * 3);
  const rows = ["tools-captions-lines", "home-step-fix-subtitles", null];
  for (const [row, name] of rows.entries()) {
    const up = name ? await sharp(APP + name + ".png").removeAlpha().extract(small).resize(cap.w, cap.h, { fit: "fill", kernel: "lanczos3" }).raw().toBuffer() : null;
    for (let y = 0; y < cap.h; y += 1) for (let x = 0; x < cap.w; x += 1) {
      const under = px(hero, cap.x + x, cap.y + y);
      const edge = Math.min(x, y, cap.w - 1 - x, cap.h - 1 - y), a = up ? Math.min(1, edge / FEATHER) : 0;
      for (let c = 0; c < 3; c += 1) words[((row * cap.h + y) * cap.w + x) * 3 + c] = Math.round(under[c] + a * ((up ? up[(y * cap.w + x) * 3 + c] : 0) - under[c]));
    }
  }
  await save(words, cap.w, cap.h * 3, 3, "captions-words.webp", 90);

  // The clock's first group, 0:00 to 0:03. 0:00 and 0:03 are the app's; the 1 comes from its own "0:31" (grey there, so brightened) and the 2 from "0:02.3" of the Trim shot.
  const clock = { x: 30, y: 1698, w: 88, h: 44 }, cell = [90, 113];
  const top = (buf, y0) => { for (let y = y0; y < y0 + 60; y += 1) for (let x = 37; x < 56; x += 1) if (buf[(y * W + x) * 3] > 200) return y; return -1; };
  const topHero = top(hero, 1690), topFirst = top(first, 1250), topTrim = top(trimmed, 1700);
  let grey = 0; for (let y = 1250; y < 1310; y += 1) for (let x = 197; x < 220; x += 1) grey = Math.max(grey, first[(y * W + x) * 3]);
  const digit = (n, x, y) => {
    const fy = y - topHero + topFirst;
    if (n === 3) return px(hero, x, y);
    if (n === 0 || x < cell[0] || x >= cell[1]) return px(first, x, fy);
    if (n === 1) return px(first, x + 107, fy).map((v) => Math.min(255, Math.round((v * 255) / grey)));
    return px(trimmed, x, y - topHero + topTrim);
  };
  const digits = new Uint8Array(clock.w * clock.h * 4 * 3);
  for (let n = 0; n < 4; n += 1) for (let y = 0; y < clock.h; y += 1) for (let x = 0; x < clock.w; x += 1) digits.set(digit(n, clock.x + x, clock.y + y), ((n * clock.h + y) * clock.w + x) * 3);
  await save(digits, clock.w, clock.h * 4, 3, "captions-clock.webp", 92);
  console.log("captions: strip", width, "x", band.film, "and", band.chips * 3, "| words", cap.w, "x", cap.h * 3, "| clock", clock.w, "x", clock.h * 4, "| digit tops", topHero, topFirst, topTrim, "| grey", grey);
}

(async () => { await listen(); await record(); await captions(); })();
