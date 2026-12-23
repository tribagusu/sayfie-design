// Writes scenes/tool-<tool>.tsx (the 3D scene) and scenes/tool-<tool>-taps.tsx (the touch circles above the recording) from tool.template.tsx,
// one 4:5 loop per tool page, plus scenes/tools.json for fill-tools.mjs, and prints each one's render command. Run: node gen-tools.mjs [tool ...]
// A new tool is one more entry in `tools`: its objects, the cuts of its app recording, and its touches.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const template = readFileSync(join(here, 'tool.template.tsx'), 'utf8');
mkdirSync(join(here, 'scenes'), { recursive: true });

const RECORDINGS = '/Users/agent/biz/sayfie/design/site-screens/app-2026-12-18/recordings';
const FPS = 30;
// Screen aspect of the app's own screen captures (1206 x 2622).
const ASPECT = 1206 / 2622;
// 4:5 card: body 562 px wide (524 + 2 x 19), 1177 tall, top edge at y 78 so the shadow has room below.
const card = { W: 1080, H: 1350, screenW: 524, bezel: 19, top: 78 };
const screen = {
  x: (card.W - card.screenW) / 2,
  y: card.top + card.bezel,
  w: card.screenW,
  h: Math.round(card.screenW / ASPECT),
  r: Math.round(card.screenW * 0.14),
};
const shadow = { shadowColor: '#6b3f06', shadowOpacity: 0.34 };

// Object positions are frame pixels (x, y) at depth z (world units, the phone is 1 unit wide); the phone spans x 259 to 821 and its screen x 278 to 802,
// so an object in front of the phone (z > 0) keeps clear of x 278 to 802.
// cuts: source seconds "from-to" or "from-to@speed", joined by `cut` seconds of dissolve; `loop` seconds of the head dissolve over the tail.
// The cuts run `duration + loop` seconds in all (the duration follows from them): the clip's first frame is `loop` seconds into them.
// A cut may run past the file's end (render.mjs holds the last frame): the recorder writes no frames while the screen is still.
// touches: in SOURCE seconds and screen points (402 x 874), as in the recordings' INDEX.md; one [t, x, y] is a tap, a list of them is a hold or a drag
// (finger down at the first, up at the last, moving in straight lines between). The times are the recorder's own: a tap is put one frame before
// the first frame that changes (INDEX.md's times are the probe's, up to 0.5 s off), a drag where the dragged thing moves in the frames.
const tools = {
  listen: {
    recording: 'tool-listen-voice.mov',
    // Listen still (held slow: it opens on a calm second), Voice, the sheet rises and the list scrolls (2x), Select Alistair, Done (1.5x),
    // Make AI voice on the bar and the sheet rising (1.6x), the make sheet held still a second, Make (1.4x), ready, then Play reads
    // sentence 1 and 2 word by word at 1.25x, to "English"; the loop dissolve runs over the last half second before Pause.
    cuts: '0.2-1.45@0.75,1.45-5.3@2.4,5.95-6.65,7.4-8.35@1.5,9.2-10.25@1.6,10.25-11.5,11.7-13.5@1.4,14.2-18.4@1.25',
    cut: 0.2,
    loop: 0.4,
    touches: [
      [[1.3, 353, 84]], // Voice
      // The list moves with the finger from 3.47 to 4.67 (150 pt), measured in the frames; the finger is down from 2.9 and lifted about 5.0.
      [
        [2.9, 201, 640],
        [3.45, 201, 640],
        [4.67, 201, 490],
        [5.0, 201, 490],
      ],
      [[6.22, 339, 622]], // Select on Alistair
      [[7.73, 366, 90]], // Done
      [[9.53, 111, 673]], // Make AI voice on the bar
      [[12.0, 201, 746]], // Make AI voice in the sheet
      [[14.47, 201, 772]], // Play
    ],
    objs: [
      { kind: 'speaker', x: 148, y: 340, z: 0.3, s: 1.0, ry: 0.42, rx: 0.06, beats: 15, ph: 0.1 },
      { kind: 'waves', x: 812, y: 930, z: 0.12, theta: 0, arc: 64, r0: 0.15, r1: 0.44, tube: 0.024, ry: 0.35, cyc: 2, ph: 0.5 },
    ],
  },
  captions: {
    recording: 'tool-captions.mov',
    // The Style tab is still from 2.18 to 3.25, so its first 0.7 s are held at 0.4 speed: the clip opens on a still second.
    cuts: '2.2-2.9@0.4,2.9-6.4@1.5,15.6-21.2',
    cut: 0.2,
    loop: 0.4,
    touches: [
      [[3.22, 132, 627]], // Banner
      [[5.22, 212, 627]], // Calm
      [[16.08, 127, 678]], // Sky
      [[17.38, 201, 562]], // Play
    ],
    objs: [
      { kind: 'quote', x: 940, y: 320, z: 0.25, s: 0.95, ry: -0.35, ph: 0.3 },
      { kind: 'plate', x: 132, y: 960, z: 0.3, w: 0.38, h: 0.13, chips: [3, 5, 4], steps: 6, ph: 0.0, ry: 0.32 },
    ],
  },
  'split-take': {
    recording: 'tool-split-take.mov',
    // Ready, Record, sentence 1 (0:03 to Stop), sentence 2 with its notice, Record, sentence 2 (0:08 to Stop), sentence 3 with two dots, held.
    cuts: '0-2.4,5.5-7.6,8.3-9.3,13.4-15.5',
    cut: 0.2,
    loop: 0.4,
    touches: [
      [[1.57, 201, 782]], // Record
      [[6.04, 201, 782]], // Stop
      [[8.68, 201, 782]], // Record
      [[13.75, 201, 782]], // Stop
    ],
    objs: [
      { kind: 'token', text: '1', x: 130, y: 330, z: 0.3, r: 0.15, ry: 0.4, rx: 0.08, ph: 0.05 },
      { kind: 'token', text: '2', x: 945, y: 980, z: 0.24, r: 0.15, ry: -0.42, rx: 0.06, ph: 0.4 },
    ],
  },
  'full-take': {
    recording: 'tool-full-take.mov',
    // Ready, Record, 3, 2, 1, the take starts and the script scrolls.
    cuts: '0-8.4',
    cut: 0.2,
    loop: 0.4,
    touches: [[[1.54, 201, 782]]], // Record
    objs: [
      { kind: 'record', x: 132, y: 340, z: 0.3, r: 0.17, ry: 0.4, rx: 0.06, ph: 0.1 },
      { kind: 'timer', x: 952, y: 980, z: 0.24, s: 1.45, ry: -0.4, ph: 0.35 },
    ],
  },
  'thumb-scroll': {
    recording: 'tool-thumb-scroll.mov',
    // The take already running; the knob held, the thumb slides down, the script goes back two lines, let go, the script goes on.
    cuts: '0-8',
    cut: 0.2,
    loop: 0.5,
    touches: [
      [
        [2.05, 201, 590],
        [2.5, 201, 590],
        [4.0, 201, 650],
        [5.03, 201, 650],
      ],
    ],
    objs: [
      { kind: 'knob', x: 140, y: 400, z: 0.3, s: 1.3, ry: 0.4, rx: 0.05, ph: 0.1 },
      { kind: 'lines', x: 950, y: 960, z: 0.2, w: 0.33, mark: 1, ry: -0.38, ph: 0.3 },
    ],
  },
  'dual-camera': {
    recording: 'tool-dual-camera.mov',
    // Layout opens, the face window moves top right, then bottom right, then Split, face below.
    cuts: '0-3.0,3.6-7.0,7.9-9.9',
    cut: 0.2,
    loop: 0.4,
    touches: [
      [[1.93, 200, 808]], // Layout tile
      [[4.11, 281, 199]], // top right slot
      [[6.26, 281, 400]], // bottom right slot
      [[8.56, 248, 629]], // Split, face below
    ],
    objs: [
      { kind: 'lens', x: 940, y: 330, z: 0.3, r: 0.15, ry: -0.45, rx: 0.08, ph: 0.1 },
      { kind: 'split', x: 128, y: 960, z: 0.16, s: 1.4, ry: 0.4, rz: 0.06, ph: 0.25 },
    ],
  },
  trim: {
    recording: 'tool-trim.mov',
    // Trim open, the start handle pressed and dragged right with its time tag, let go, "Trimmed.", held.
    cuts: '0-7.4',
    cut: 0.2,
    loop: 0.4,
    touches: [
      [
        [1.8, 194, 632],
        [2.4, 194, 632],
        [4.8, 290, 632],
        [5.73, 290, 632],
      ],
    ],
    objs: [
      { kind: 'scissors', x: 168, y: 400, z: 0.3, s: 1.05, ry: 0.3, rz: 2.15, ph: 0.1 },
      { kind: 'film', x: 945, y: 960, z: 0.2, frames: 2, s: 1.5, ry: -0.42, rz: 0.12, ph: 0.4 },
    ],
  },
  cover: {
    recording: 'tool-cover.mov',
    // The Cover tool on 0:09, the film strip dragged to 0:13; then (the keyboard skipped) the title in Band, Block, Outline, held.
    cuts: '5.5-9.8,17.3-22.6@1.2',
    cut: 0.2,
    loop: 0.4,
    touches: [
      [
        [7.1, 300, 640],
        [7.2, 300, 640],
        [9.2, 160, 640],
        [9.3, 160, 640],
      ],
      [[18.76, 336, 664]], // Block
      [[20.86, 120, 664]], // Outline
    ],
    objs: [
      { kind: 'picture', x: 140, y: 350, z: 0.28, s: 1.35, ry: 0.42, rz: -0.06, ph: 0.15 },
      { kind: 'text', text: 'A', x: 952, y: 970, z: 0.22, h: 0.28, weight: 0.14, color: '#2e2008', ry: -0.4, ph: 0.45 },
    ],
  },
  frame: {
    recording: 'tool-frame.mov',
    // Frame tile, Shape, then 9:16, 1:1, 16:9; the still stretches between taps are cut (the joins dissolve between identical frames).
    cuts: '0-2.4,3.1-4.3,4.9-6.4,7.2-8.8,9.45-11.4',
    cut: 0.2,
    loop: 0.4,
    touches: [
      [[1.73, 200, 808]], // Frame tile
      [[3.5, 85, 808]], // Shape
      [[5.3, 59, 620]], // 9:16
      [[7.51, 153, 620]], // 1:1
      [[9.74, 248, 620]], // 16:9
    ],
    objs: [
      // Each shape darkens when the app picks it (9:16 at 3.3 s, 16:9 at 5.9 s of 7.43).
      { kind: 'ratio', peak: 0.45, w: 0.19, h: 0.34, x: 135, y: 360, z: 0.26, ry: 0.4, ph: 0.0 },
      { kind: 'ratio', peak: 0.8, w: 0.34, h: 0.19, x: 938, y: 960, z: 0.16, ry: -0.4, rz: 0.06, ph: 0.6 },
    ],
  },
  overlay: {
    recording: 'tool-overlay.mov',
    // The take plays and the street covers it; the street's block ends and Tim is back; then in the Overlay tool the block's end is dragged longer.
    cuts: '0-4.0,6.3-7.8,15.0-18.8@1.2',
    cut: 0.2,
    loop: 0.4,
    touches: [
      [[1.69, 201, 562]], // Play
      [
        [15.5, 210, 682],
        [16.0, 210, 682],
        [17.8, 274, 682],
        [18.0, 274, 682],
      ],
    ],
    objs: [
      { kind: 'photos', x: 150, y: 350, z: 0.26, s: 1.05, ry: 0.4, ph: 0.1 },
      { kind: 'photos', x: 945, y: 960, z: 0.16, s: 1.0, ry: -0.4, rz: 0.1, ph: 0.55 },
    ],
  },
  'day-1-vs-today': {
    recording: 'tool-day-1.mov',
    // One after the other, then Split screen, then Play (the faces are still photos, so only the time and the playhead move).
    cuts: '0-7.9',
    cut: 0.2,
    loop: 0.4,
    touches: [
      [[1.93, 292, 540]], // Split screen
      [[4.47, 201, 474]], // Play
    ],
    objs: [
      { kind: 'calendar', text: '1', x: 135, y: 350, z: 0.28, ry: 0.42, rz: -0.05, ph: 0.1 },
      { kind: 'calendar', text: '30', x: 950, y: 960, z: 0.22, band: '#d0913a', ry: -0.42, rz: 0.06, ph: 0.45 },
    ],
  },
  storage: {
    recording: 'tool-storage.mov',
    // The totals, a slow scroll to "Takes, largest first", Select, Take 1's row picked, Delete lights up (nothing is deleted).
    cuts: '0-5.3,5.6-7.0,8.3-10.0',
    cut: 0.2,
    loop: 0.4,
    touches: [
      // The finger is where the page is: the page moves with it until it lets go at 3.93, measured frame by frame.
      [
        [1.95, 201, 640],
        [2.5, 201, 569],
        [3.0, 201, 487],
        [3.5, 201, 408],
        [3.93, 201, 348],
      ],
      [[6.03, 356, 344]], // Select
      [[8.77, 201, 468]], // Take 1's row
    ],
    objs: [
      { kind: 'disks', x: 140, y: 350, z: 0.26, r: 0.12, rx: 0.55, ph: 0.1 },
      { kind: 'blocks', x: 950, y: 1000, z: 0.18, sizes: [0.32, 0.25, 0.18], ry: -0.45, rx: 0.15, ph: 0.4 },
    ],
  },
};

// The joined cuts' timeline: span i starts at `off` seconds of it; clip time t shows it at t + loop.
const spansOf = def =>
  def.cuts.split(',').map(span => {
    const [range, speed = '1'] = span.split('@');
    const [a, b] = range.split('-').map(Number);
    return { a, b, speed: Number(speed), length: (b - a) / Number(speed) };
  });
const layout = def => {
  const spans = spansOf(def);
  let off = 0;
  for (const [i, s] of spans.entries()) {
    s.off = off;
    off += s.length - (i < spans.length - 1 ? def.cut : 0);
  }
  return { spans, duration: Math.floor((off - def.loop) * FPS + 1e-6) / FPS };
};
// A source time in the clip: the span that holds it, whether it falls in one of the span's dissolves, or null.
const clipTime = (spans, def, s) => {
  for (const [i, span] of spans.entries()) {
    if (s < span.a || s > span.b) continue;
    const u = span.off + (s - span.a) / span.speed;
    const inFade = (i > 0 && u < span.off + def.cut) || (i < spans.length - 1 && u > span.off + span.length - def.cut);
    return { t: u - def.loop, span: i, inFade };
  }
  return null;
};

const out = '/private/tmp/claude-501/s/511114750353/scratchpad/cb/full';
const only = process.argv.slice(2);
const manifest = {};
for (const [tool, def] of Object.entries(tools)) {
  const { spans, duration } = layout(def);
  const touches = [];
  for (const touch of def.touches) {
    const mapped = touch.map(([s, x, y]) => ({ c: clipTime(spans, def, s), x, y }));
    if (mapped.every(m => !m.c)) {
      console.warn(`${tool}: touch at ${touch[0][0]} s is outside the cuts, not drawn`);
      continue;
    }
    if (mapped.some(m => !m.c) || new Set(mapped.map(m => m.c.span)).size > 1) throw new Error(`${tool}: touch at ${touch[0][0]} s crosses a cut`);
    if (mapped.some(m => m.c.inFade)) console.warn(`${tool}: touch at ${touch[0][0]} s falls in a dissolve`);
    if (mapped[0].c.t - 0.12 < 1) console.warn(`${tool}: touch at ${touch[0][0]} s shows before the clip's first second is over`);
    touches.push(mapped.map(m => [Number(m.c.t.toFixed(4)), m.x, m.y]));
  }
  const recording = def.recording.startsWith('/') ? def.recording : `${RECORDINGS}/${def.recording}`;
  manifest[tool] = { duration, loop: def.loop, cut: def.cut, recording, spans, touches };
  if (only.length && !only.includes(tool)) continue;
  const cfg = { tool, duration, loop: def.loop, ppm: card.screenW + 2 * card.bezel, bezel: card.bezel, ...shadow, objs: def.objs };
  writeFileSync(join(here, 'scenes', `tool-${tool}.tsx`), template.replace('__CFG__', JSON.stringify(cfg)).replace('__SCREEN__', JSON.stringify(screen)));
  const taps = { tool, layer: 'taps', duration, loop: def.loop, touches };
  writeFileSync(join(here, 'scenes', `tool-${tool}-taps.tsx`), template.replace('__CFG__', JSON.stringify(taps)).replace('__SCREEN__', JSON.stringify(screen)));
  console.log(
    `# ${tool}: ${duration.toFixed(3)} s, touches at ${touches.map(t => t[0][0].toFixed(2)).join(', ') || 'none'} s (clip time)\n` +
      `node render.mjs scenes/tool-${tool}.tsx --over scenes/tool-${tool}-taps.tsx --out ${out}/tool-${tool} --width ${card.W} --height ${card.H} --duration ${duration} --fps ${FPS}` +
      ` --recording ${recording} --cuts ${def.cuts} --cut ${def.cut} --dissolve ${def.loop}`,
  );
}
writeFileSync(join(here, 'scenes', 'tools.json'), JSON.stringify(manifest, null, 1));
