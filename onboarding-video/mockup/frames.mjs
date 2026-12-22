// frames.mjs - every beat of the four videos as a still keyframe (ux.md section 2), each a function (fw, fh) -> HTML at that size.
// Pages are 3:4 (300 x 400 design units), Distance is 4:3 (400 x 300). Nothing is burned into a video except the app's own UI and,
// in Distance only, a cross or a check. Revised 2026-12-08 (the founder): the character is a man; Practise and Share show the app only
// inside the phone in his hand; Share ends on a world map where his video pops up on five continents.
import { C, sym } from './lib.mjs';
import * as A from './app.mjs';
import * as Ch from './character.mjs';

const svgFrame = (fw, fh, vw, vh, inner) => `<svg style="display:block" width="${fw}" height="${fh}" viewBox="0 0 ${vw} ${vh}" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
// the record screen's 3:4 window: from the top of the phone, so the camera notch and the script right under it lead the frame
const recWin = (o, fw, fh) => A.window(A.record(o), 0, fw, fh);

// the Distance marks: a white cross or a saffron check in a circle, top-leading, on a soft dark backing so they read on any frame
function mark(kind, fw) {
  const s = Math.round(fw * 0.1), pad = Math.round(fw * 0.04);
  const ring = kind === 'check' ? `background:${C.acc}` : `background:rgba(0,0,0,0.5);box-shadow:inset 0 0 0 ${Math.max(2, s * 0.07)}px #fff`;
  const g = kind === 'check' ? sym('checkmark', s * 0.48, C.ink, 'bold') : sym('xmark', s * 0.42, '#fff', 'bold');
  return `<div class="abs center" style="left:${pad}px;top:${pad}px;width:${s}px;height:${s}px;border-radius:50%;${ring}">${g}</div>`;
}
const wrap = (fw, fh, inner) => `<div style="position:relative;width:${fw}px;height:${fh}px;overflow:hidden;background:#000">${inner}</div>`;

// ---- the phone in his hand, seen over his left shoulder: the app's screen drawn small inside a phone frame, never at the screen's real size,
// so nothing in a video looks like a control the viewer could tap (the coordinator's review, 2026-12-08). opts: thumb {x,y,a} on the holding
// hand, finger {x,y} a fingertip of the other hand coming from the top right (a tap), shift (the phone's y offset)
const PH = { x: 120, y: 30, w: 156, sw: 146 };
PH.s = PH.sw / 414; PH.sh = Math.round(896 * PH.s); PH.h = PH.sh + 12;
export function inHand(screenHtml, o) {
  o = o || {};
  const K = Ch.K, px = PH.x, py = PH.y + (o.shift || 0);
  const t = o.thumb || { x: 268, y: 322, a: -14 };
  const finger = o.finger ? `<g transform="translate(${o.finger.x},${o.finger.y}) rotate(${o.finger.a ?? 132})"><rect x="-9" y="-6" width="18" height="150" rx="9" fill="${K.skin}"/><rect x="-6.5" y="-3" width="13" height="16" rx="6" fill="#E0AE90"/><path d="M-9,46 Q0,50 9,46" stroke="${K.skinSh}" stroke-width="1.6" fill="none"/></g>` : '';
  return Ch.room(300, 400, { noShelf: true, plantX: 288, plantY: 96, lampX: 0.9, lampY: 0.05 })
    // the phone: a near-black frame, the screen inside it at 0.35 of its size
    + `<foreignObject x="${px}" y="${py}" width="${PH.w}" height="${PH.h}"><div xmlns="http://www.w3.org/1999/xhtml" style="width:${PH.w}px;height:${PH.h}px;border-radius:20px;background:#0B0B0B;box-shadow:inset 0 0 0 1.5px #3A3A3A;padding:6px 5px;box-sizing:border-box">
       <div style="position:relative;width:${PH.sw}px;height:${PH.sh}px;border-radius:15px;overflow:hidden"><div style="position:absolute;left:0;top:0;width:414px;height:896px;transform:scale(${PH.s});transform-origin:0 0">${screenHtml}</div></div></div></foreignObject>`
    // the holding hand at the phone's lower right, the thumb along its edge (or on the screen when it taps)
    + `<path d="M236,400 C230,366 238,${py + 300} 262,${py + 292} C284,${py + 286} 300,${py + 304} 304,${py + 320} L304,400 Z" fill="${K.skin}"/>`
    + `<path d="M304,${py + 306} C292,${py + 310} 282,${py + 322} 280,${py + 336}" stroke="${K.skinSh}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
    + `<g transform="translate(${t.x},${t.y + (o.shift || 0)}) rotate(${t.a})"><ellipse cx="0" cy="14" rx="9" ry="22" fill="${K.skin}"/><ellipse cx="0" cy="0" rx="6" ry="7" fill="#E0AE90"/></g>`
    + finger
    // him from behind his left shoulder: short hair, the ear, the edge of his cheek turned to the phone
    + `<path d="M10,210 L12,282 L56,282 L54,210 Z" fill="${K.skinSh}"/>`
    + `<path d="M-40,400 C-40,318 -8,276 36,268 C76,272 100,306 108,400 Z" fill="${K.top}"/>`
    + `<ellipse cx="30" cy="168" rx="54" ry="64" fill="${K.skin}"/>`
    + `<path d="M-26,190 C-38,112 -2,92 44,94 C74,96 92,110 90,132 C82,124 70,122 60,128 C50,136 46,152 42,170 C34,186 22,196 8,200 C-6,204 -18,200 -26,190 Z" fill="${K.hair}"/>`
    + `<ellipse cx="46" cy="174" rx="9" ry="14" fill="${K.skinSh}"/><path d="M44,166 Q50,174 45,182" stroke="#8E5C40" stroke-width="1.6" fill="none" stroke-linecap="round"/>`
    + `<path d="M80,142 L86,145" stroke="${K.eye}" stroke-width="2.6" stroke-linecap="round"/><path d="M72,124 Q80,121 86,125" stroke="${K.hair}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
}
const inHandFrame = (html, o) => (w, h) => svgFrame(w, h, 300, 400, inHand(html, o));

// ---- the world map for Share: dots on a flat equirectangular grid, land from coarse outlines (no names, no borders, no logos)
const LAND = [
  [[-168, 66], [-140, 70], [-95, 72], [-80, 64], [-62, 56], [-55, 48], [-66, 44], [-76, 36], [-81, 26], [-90, 30], [-97, 26], [-97, 18], [-88, 15], [-83, 9], [-78, 8], [-86, 13], [-105, 20], [-112, 30], [-118, 34], [-124, 40], [-125, 48], [-135, 58], [-150, 60], [-165, 60]],
  [[-55, 82], [-25, 82], [-20, 70], [-42, 60], [-52, 65], [-58, 75]],
  [[-80, 10], [-72, 12], [-62, 10], [-50, 0], [-35, -6], [-38, -15], [-48, -26], [-58, -36], [-65, -42], [-68, -54], [-74, -50], [-72, -40], [-71, -30], [-70, -18], [-76, -14], [-81, -5], [-79, 2]],
  [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [0, 50], [5, 53], [8, 57], [5, 62], [12, 66], [22, 70], [30, 70], [40, 67], [45, 60], [40, 45], [30, 40], [26, 38], [20, 40], [15, 38], [12, 44], [8, 44], [3, 42], [-2, 37]],
  [[-6, 50], [1, 51], [-2, 56], [-5, 58], [-6, 55]],
  [[-17, 21], [-16, 12], [-8, 5], [5, 5], [9, 4], [10, -2], [13, -12], [12, -18], [15, -28], [20, -35], [26, -34], [33, -27], [36, -18], [40, -12], [40, -3], [43, 2], [51, 11], [43, 12], [38, 18], [33, 28], [30, 31], [20, 32], [10, 37], [0, 36], [-6, 35], [-10, 30]],
  [[44, -12], [50, -16], [47, -25], [44, -22]],
  [[26, 40], [36, 36], [35, 30], [40, 22], [44, 13], [52, 15], [58, 22], [62, 25], [67, 25], [72, 20], [77, 8], [80, 15], [88, 22], [92, 21], [98, 16], [100, 7], [104, 2], [106, 10], [109, 12], [108, 20], [117, 23], [122, 30], [121, 38], [126, 37], [129, 35], [130, 42], [140, 48], [143, 52], [140, 58], [156, 58], [163, 62], [180, 66], [180, 70], [140, 73], [110, 77], [80, 73], [68, 70], [60, 68], [45, 67], [40, 62], [46, 58], [48, 50], [50, 45], [40, 43], [36, 41]],
  [[130, 31], [135, 34], [141, 38], [142, 44], [140, 42], [136, 36], [130, 33]],
  [[95, 5], [98, 4], [106, -6], [103, -5], [96, 2]], [[109, 1], [116, 6], [119, 1], [116, -4], [110, -3]], [[105, -6], [114, -7], [114, -8.5], [106, -7.5]],
  [[120, 1], [125, 1], [122, -2], [121, -5]], [[131, -1], [141, -3], [150, -10], [142, -9], [135, -4]], [[120, 18], [123, 18], [126, 8], [122, 10]],
  [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -19], [153, -26], [151, -34], [145, -38], [138, -35], [132, -32], [124, -34], [115, -34], [113, -26]],
  [[172, -35], [178, -38], [174, -41], [170, -46], [167, -46], [172, -41]],
];
const inPoly = (x, y, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
export const MAP = { x0: -168, k: 300 / 348, top: 132, ky: 1.2 };
export const geo = (lon, lat) => [(lon - MAP.x0) * MAP.k, MAP.top + (78 - lat) * MAP.k * MAP.ky];
let DOTS = null;
function mapDots() {
  if (DOTS) return DOTS;
  const out = [], st = 3.3;
  for (let y = MAP.top; y < MAP.top + 132 * MAP.k * MAP.ky; y += st) for (let x = 1.5; x < 300; x += st) {
    const lon = x / MAP.k + MAP.x0, lat = 78 - (y - MAP.top) / (MAP.k * MAP.ky);
    if (LAND.some(p => inPoly(lon, lat, p))) out.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.05"/>`);
  }
  return (DOTS = `<g fill="rgba(255,255,255,0.24)">${out.join('')}</g>`);
}
// his spot and the five places his video lands, one per continent (other than his own)
export const HOME = geo(107, -6.5);
export const PLACES = [geo(-98, 39), geo(8, 49), geo(-56, -14), geo(24, -7), geo(135, -25)];
function card(x, y, s, i) {
  // a portrait video card (9:16) standing on its pin; s = pop scale (1 at rest)
  const w = 24, h = 42, K = Ch.K, cid = `cc${i}`;
  return `<g transform="translate(${x},${y - 6}) scale(${s})">
    <path d="M0,0 L-4,-6 L4,-6 Z" fill="${C.acc}"/>
    <g transform="translate(${-w / 2},${-6 - h})"><clipPath id="${cid}"><rect width="${w}" height="${h}" rx="3"/></clipPath>
      <g clip-path="url(#${cid})"><rect width="${w}" height="${h}" fill="${K.wallTop}"/><rect width="${w}" height="${h}" fill="rgba(240,180,73,0.10)"/>${Ch.front({ x: w / 2, y: 17, s: 0.15, mouth: i % 2 ? 'talk' : 'smile' })}
      <rect x="4" y="${h - 9}" width="${w - 8}" height="3" rx="1.5" fill="#fff"/><rect x="${w / 2 - 2}" y="${h - 9}" width="6" height="3" rx="1.5" fill="${C.acc}"/></g>
      <rect width="${w}" height="${h}" rx="3" fill="none" stroke="${C.acc}" stroke-width="1.6"/></g></g>`;
}
const arc = ([x1, y1], [x2, y2]) => { const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 30 - Math.abs(x2 - x1) * 0.18; return `<path d="M${x1},${y1} Q${mx},${my} ${x2},${y2}" stroke="${C.acc}" stroke-opacity="0.5" stroke-width="1" stroke-dasharray="2.5 2.5" fill="none"/>`; };
function homePin(r) {
  const [x, y] = HOME;
  return `<circle cx="${x}" cy="${y}" r="${r || 9}" fill="${C.acc}" fill-opacity="0.18"/><circle cx="${x}" cy="${y}" r="4.2" fill="${C.acc}"/><circle cx="${x}" cy="${y}" r="1.6" fill="${C.ink}"/>`;
}
export function world(o) {
  o = o || {};
  const n = o.cards ?? 5, sc = o.scales || [];
  const bg = `<rect width="300" height="400" fill="#000"/><radialGradient id="wg" cx="0.5" cy="0.5" r="0.6"><stop offset="0" stop-color="${C.camBg}"/><stop offset="1" stop-color="#000"/></radialGradient><rect width="300" height="400" fill="url(#wg)"/>`;
  let s = bg + `<g opacity="${o.mapOpacity ?? 1}">${mapDots()}</g>`;
  if (o.zoom) {
    // the shot of him and his phone shrinking into his spot on the map
    const z = o.zoom, [hx, hy] = HOME, w = 300 * z, h = 400 * z;
    s += `<clipPath id="zc"><rect x="${hx - w / 2}" y="${hy - h / 2}" width="${w}" height="${h}" rx="${10}"/></clipPath>
      <g clip-path="url(#zc)"><g transform="translate(${hx - w / 2},${hy - h / 2}) scale(${z})">${inHand(o.zoomHtml)}</g></g>
      <rect x="${hx - w / 2}" y="${hy - h / 2}" width="${w}" height="${h}" rx="10" fill="none" stroke="${C.acc}" stroke-width="2"/>`;
    return s;
  }
  s += PLACES.slice(0, n).map(p => arc(HOME, p)).join('') + homePin(o.pulse);
  s += PLACES.slice(0, n).map((p, i) => card(p[0], p[1], sc[i] ?? 1, i)).join('');
  return s;
}

export const VIDEOS = [
  {
    key: 'making', title: 'Making', where: 'Onboarding page 1', len: '7 s', shape: '3:4', line: 'Your script, right under the camera.',
    beats: [
      { t: '0.0-2.5 s', kind: 'screen', words: 'Recording, 0:03. His face in the preview, the script right under the camera, scrolling up as he talks.',
        moves: 'Script text scrolls up at a steady speed; timer counts; mouth opens and closes.', draw: (w, h) => recWin({ time: '0:03', scroll: 0, mouth: 'talk' }, w, h) },
      { t: '2.5-4.0 s', kind: 'screen', words: 'He stops, glances away, smiles. The script holds still: Pause on silence, no marker (the built screen shows none).',
        moves: 'Script stops; eyes slide to the side; mouth to a smile; timer keeps counting.', draw: (w, h) => recWin({ time: '0:05', scroll: 0, gaze: 'away', mouth: 'smile' }, w, h) },
      { t: '4.0-5.5 s', kind: 'screen', words: 'He goes on: "I feel a little nervous, and that is okay." The script moves again.',
        moves: 'Eyes back to the lens; script scrolls one sentence on; mouth talks.', draw: (w, h) => recWin({ time: '0:07', scroll: 68, mouth: 'talk' }, w, h) },
      { t: '5.5-7.0 s', kind: 'person', words: 'From the side, a little in front: arm straight, phone up. He taps Stop and grins at the phone. Hard cut to beat 1.',
        moves: 'Thumb dips onto the phone once; mouth opens to a grin; a small head nod.', draw: (w, h) => svgFrame(w, h, 300, 400, Ch.room(300, 400, { shelfY: 120, plantX: 262, plantY: 300 }) + Ch.side({ x: 70, y: 190, s: 0.92, arm: 'straight', mouth: 'grin' })) },
    ],
  },
  {
    key: 'practise', title: 'Practise', where: 'Onboarding page 2', len: '7.5 s', shape: '3:4', line: 'Hear it first. Then say it.', line2: 'No account. No tracking.',
    beats: [
      { t: '0.0-2.5 s', kind: 'in hand', words: 'Over his shoulder: he listens to the sample on the phone in his hand. Listen is playing "I feel a little nervous, and that is okay."; the spoken word sits on saffron.',
        moves: 'The saffron word face cuts from word to word inside the phone (as built, no slide); his head tips a little toward the phone.', draw: inHandFrame(A.listen({ current: 2, word: 4, full: true })) },
      { t: '2.5-4.0 s', kind: 'person', words: 'From the side: he lowers the phone a little and says the sentence back to himself. Alone in his room, nobody else.',
        moves: 'Mouth talks; a small head bob; the phone edge glows steadily.', draw: (w, h) => svgFrame(w, h, 300, 400, Ch.room(300, 400, { shelfX: 170, shelfY: 118, shelfW: 100, plantX: 262, plantY: 300 }) + Ch.side({ x: 86, y: 176, s: 0.92, arm: 'mid', mouth: 'talk' })) },
      { t: '4.0-6.0 s', kind: 'in hand', words: 'Over his shoulder again: he records sentence 3 in Split take on the same phone, the red timer running, the line in the box under the camera.',
        moves: 'Timer counts 0:01 to 0:03; his mouth talks in the phone\'s preview; at the end the frame cuts to beat 4.', draw: inHandFrame(A.splitTake({ state: 'recording', current: 2, time: '0:02', mouth: 'talk' })) },
      { t: '6.0-7.5 s', kind: 'in hand', words: 'Saved: sentence 3 turns green in the row, three done, and sentence 4 comes up. Hard cut to beat 1.',
        moves: 'Dot 3 turns green and dot 4 widens (0.2 s); the new sentence fades in; the saved panel rises.', draw: inHandFrame(A.splitTake({ state: 'saved', current: 3, saved: 3, mouth: 'smile' })) },
    ],
  },
  {
    key: 'share', title: 'Share', where: 'Onboarding page 3', len: '10 s', shape: '3:4', line: 'Say what you wanna say. To the world.', line2: 'Add captions and music, then share.',
    beats: [
      { t: '0.0-2.0 s', kind: 'in hand', words: 'Over his shoulder, the Edit page on his phone: Captions is on, "I feel a little nervous" sits on his video with the spoken word lit in saffron; the Music lane is still empty.',
        moves: 'The caption fades in on the preview and the caption blocks fill their lane (0.4 s); the lit word steps through the caption.', draw: inHandFrame(A.edit({ lanes: true, tool: 'captions', captionsWord: 4, topLabel: 'Share' })) },
      { t: '2.0-3.5 s', kind: 'in hand', words: 'He taps Music: a track drops into the Music lane under the captions.',
        moves: 'His thumb dips on the Music tile; the Music block grows from the lane\'s left edge to the clip\'s end (0.6 s); its waveform bars rise.', draw: inHandFrame(A.edit({ lanes: true, tool: 'music', music: true, captionsWord: 1, topLabel: 'Share' }), { thumb: { x: 252, y: 330, a: -30 } }) },
      { t: '3.5-4.5 s', kind: 'in hand', words: 'He taps Share, top right (drawn as "Share" in this video only; the built button says Export). No sheet: the story moves straight on.',
        moves: 'A fingertip comes in from the top right and dips on Share; the button greys while pressed (0.15 s).', draw: inHandFrame(A.edit({ lanes: true, music: true, captionsWord: 2, topLabel: 'Share', exportPressed: true }), { finger: { x: 254, y: 62, a: 140 } }) },
      { t: '4.5-6.0 s', kind: 'map', words: 'The camera pulls back: the shot of him and his phone shrinks into one saffron spot, and a dark world map comes up around it.',
        moves: 'The whole shot scales from 1 to 0.05 around his phone (1.2 s, ease in-out) inside a saffron frame that becomes his pin; the map dots fade in from 0 to 100%.', draw: (w, h) => svgFrame(w, h, 300, 400, world({ zoom: 0.3, mapOpacity: 0.7, zoomHtml: A.edit({ lanes: true, music: true, captionsWord: 2, topLabel: 'Share' }) })) },
      { t: '6.0-8.0 s', kind: 'map', words: 'From his spot, his video pops up as a small portrait card in one place after another, each on a different continent.',
        moves: 'Every 0.5 s a dashed saffron arc draws out from his pin (0.3 s) and a card pops on its end (scale 0 to 1.1 to 1, 0.25 s); five cards in all.', draw: (w, h) => svgFrame(w, h, 300, 400, world({ cards: 3, scales: [1, 1, 0.7], pulse: 12 })) },
      { t: '8.0-10.0 s', kind: 'map', words: 'All five cards stand: his one video, seen across the world. Hold, then hard cut to beat 1.',
        moves: 'Nothing new pops; the lit word on each card keeps stepping (a 2 px saffron bar); his pin pulses once (scale 1 to 1.4 and back, 0.6 s).', draw: (w, h) => svgFrame(w, h, 300, 400, world({ cards: 5 })) },
    ],
  },
  {
    key: 'distance', title: 'Distance', where: 'Recording tips card, step 1', len: '6 s', shape: '4:3', line: 'Hold your phone with your arm straight',
    beats: [
      { t: '0.0-1.5 s', kind: 'person', words: 'Side view: the phone close to his face, elbow bent. A white cross in a circle, top-leading.',
        moves: 'Nothing but a small breathing sway; the cross is still.', draw: (w, h) => wrap(w, h, svgFrame(w, h, 400, 300, Ch.room(400, 300, { shelfX: 230, shelfY: 96, plantX: 352, plantY: 214 }) + Ch.side({ x: 120, y: 118, s: 1.02, arm: 'bent', mouth: 'read', gaze: 'down' })) + mark('cross', w)) },
      { t: '1.5-2.5 s', kind: 'person', words: 'Front, what the camera sees: his face fills the frame, his eyes drop down to read. He looks like he is reading.',
        moves: 'Eyes drop and lids lower (0.2 s), twice; mouth moves a little.', draw: (w, h) => wrap(w, h, svgFrame(w, h, 400, 300, Ch.room(400, 300, { noShelf: true, plantX: 372, plantY: 250 }) + Ch.front({ x: 200, y: 160, s: 2.25, gaze: 'down', mouth: 'read' })) + mark('cross', w)) },
      { t: '2.5-4.0 s', kind: 'person', words: 'Side view: his arm goes out straight and the phone moves away. The cross becomes a saffron check when the arm is straight.',
        moves: 'Arm rotates out from bent to straight (elbow and wrist joints, 1 s ease-out); the mark swaps at the end (0.15 s scale pop under 1.1).', draw: (w, h) => wrap(w, h, svgFrame(w, h, 400, 300, Ch.room(400, 300, { shelfX: 230, shelfY: 96, plantX: 352, plantY: 214 }) + Ch.side({ x: 92, y: 118, s: 1.02, arm: 'straight', mouth: 'smile' })) + mark('check', w)) },
      { t: '4.0-6.0 s', kind: 'person', words: 'Front: farther away now, eyes near the lens, talking naturally. The check stays. Dip to black, cut to beat 1.',
        moves: 'Mouth talks; eyes stay on the lens; 0.2 s dip to black at the end (the arm never comes back on screen).', draw: (w, h) => wrap(w, h, svgFrame(w, h, 400, 300, Ch.room(400, 300, { shelfX: 34, shelfY: 112, plantX: 340, plantY: 196 }) + Ch.front({ x: 200, y: 150, s: 1.02, gaze: 'lens', mouth: 'talk' })) + mark('check', w)) },
    ],
  },
];

// the authored Distance poster: close (cross) beside arm straight (check), because no single frame shows both
export function distancePoster(w, h) {
  const half = (inner, x) => `<div class="abs" style="left:${x}px;top:0;width:${w / 2}px;height:${h}px;overflow:hidden">${inner}</div>`;
  const left = svgFrame(w / 2, h, 200, 300, Ch.room(200, 300, { shelfX: 120, shelfY: 96, shelfW: 70, noPlant: true }) + Ch.side({ x: 64, y: 122, s: 0.86, arm: 'bent', mouth: 'read', gaze: 'down' }));
  const right = svgFrame(w / 2, h, 200, 300, Ch.room(200, 300, { noShelf: true, plantX: 182, plantY: 240 }) + Ch.side({ x: 30, y: 124, s: 0.72, arm: 'straight', mouth: 'smile' }));
  const m = (k, x) => `<div class="abs" style="left:${x}px;top:0">${mark(k, w)}</div>`;
  return wrap(w, h, half(left, 0) + half(right, w / 2) + `<div class="abs" style="left:${w / 2 - 1}px;top:0;width:2px;height:${h}px;background:#000"></div>` + m('cross', 0) + m('check', w / 2));
}

export function poster(key, w, h) {
  if (key === 'distance') return distancePoster(w, h);
  return VIDEOS.find(v => v.key === key).beats[0].draw(w, h);
}
