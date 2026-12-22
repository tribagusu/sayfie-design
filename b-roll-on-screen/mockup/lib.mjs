// lib.mjs - B-roll on screen (2026-12-05): tokens, type, SF Symbols, and the Edit page with the B-Roll pane open: the stage with a b-roll
// placed on it (its selection box, the crop dots, the cut-away ghost, the dashed snap targets), the track with the b-roll lane, and the slim pane.
// 1 CSS px = 1 pt. Base helpers copied from design/captions-tabs/mockup/lib.mjs (tokens, type, symbols, the phones, the geometry).
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- tokens (sayfie-app/Sayfie/Assets.xcassets, as in captions-tabs)
export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', ink: '#2E2008', rec: '#E1573A', ann: '#5AC8FA',
};
export const RAD = 8, RADMARK = 4;

const TSTY = {
  bar: ['br', 600, 18, 'headline'], subheadline: ['jk', 600, 15, 'subhead'],
  row: ['jk', 500, 14, 'callout'], rowBold: ['jk', 700, 14, 'callout'],
  footnote: ['jk', 500, 13, 'footnote'], footnoteStrong: ['jk', 600, 13, 'footnote'], footnoteBold: ['jk', 700, 13, 'footnote'],
  caption: ['jk', 700, 12, 'caption1'], captionMedium: ['jk', 500, 12, 'caption1'], captionStrong: ['jk', 600, 12, 'caption1'],
  mark: ['jk', 700, 12, 'caption1'],
};
const UIS = {
  L: { headline: 17, callout: 16, subhead: 15, footnote: 13, caption1: 12 },
  AX5: { headline: 53, callout: 51, subhead: 49, footnote: 44, caption1: 43 },
};
export function px(name, z) { const t = TSTY[name]; z = z || 'L'; return Math.round(t[2] * UIS[z][t[3]] / UIS.L[t[3]] * 2) / 2; }
export function ty(name, color, extra, z) {
  const t = TSTY[name]; z = z || 'L';
  const fam = t[0] === 'br' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'";
  return `font-family:${fam};font-weight:${t[1]};font-size:${px(name, z)}px;line-height:${t[0] === 'br' ? 1.2 : 1.26};color:${color || C.t1};${extra || ''}`;
}
export const sys = (w, s, color, extra) => `font-family:-apple-system,'SF Pro Text',system-ui;font-weight:${w};font-size:${s}px;line-height:1.25;color:${color};${extra || ''}`;

const MAN = JSON.parse(fs.readFileSync(path.join(HERE, 'assets/symbols/symbols.json'), 'utf8'));
export function sym(name, pt, color, weight, extra) {
  weight = weight || 'semibold';
  const m = MAN.find(x => x.name === name && x.weight === weight);
  if (!m) throw new Error('symbol not rendered: ' + name + ' ' + weight);
  const w = (m.w / 128 * pt).toFixed(1), h = (m.h / 128 * pt).toFixed(1);
  return `<span class="sym" title="${name}" style="width:${w}px;height:${h}px;background:${color};-webkit-mask-image:url(assets/symbols/${name}-${weight}.png);${extra || ''}"></span>`;
}

export const BIG = { w: 402, h: 874, top: 62, nav: 54, bottom: 34, island: true };
export const SMALL = { w: 375, h: 667, top: 20, nav: 54, bottom: 0, island: false };

function statusBar(d) {
  if (!d.island) return `<div class="abs row" style="left:6px;top:4px;gap:4px;align-items:center">${sym('cellularbars', 9, '#fff')}${sym('wifi', 9, '#fff')}</div>
    <div class="abs" style="left:0;right:0;top:3px;text-align:center;${sys(600, 12, '#fff')}">9:41</div><div class="abs" style="right:6px;top:4px">${sym('battery.100', 11, '#fff', 'regular')}</div>`;
  return `<div class="abs" style="left:50px;top:20px;${sys(600, 17, '#fff')}">9:41</div>
    <div class="abs" style="left:${(d.w - 125) / 2}px;top:11px;width:125px;height:37px;background:#000;border-radius:19px"></div>
    <div class="abs row" style="right:28px;top:25px;gap:6px;align-items:center">${sym('cellularbars', 13, '#fff')}${sym('wifi', 13, '#fff')}${sym('battery.100', 13, '#fff', 'regular')}</div>`;
}
const home = d => d.bottom ? `<div class="abs" style="left:${(d.w - 134) / 2}px;top:${d.h - 13}px;width:134px;height:5px;border-radius:3px;background:#fff;z-index:30"></div>` : '';
export const ann = (x, y, t, extra) => `<div class="ann abs" style="left:${x}px;top:${y}px;${extra || ''}">${t}</div>`;
export const badge = (x, y, n) => `<div class="badge abs" style="left:${x}px;top:${y}px">${n}</div>`;
export const box = (x, y, w, h, extra) => `<div class="box abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra || ''}"></div>`;
// A finger on the glass: an annotation, not UI.
export const finger = (x, y, r = 17) => `<div class="abs" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:rgba(90,200,250,0.28);border:2px solid ${C.ann};z-index:55"></div>`;
// An arrow for a finger's travel (annotation).
export function arrow(x1, y1, x2, y2) {
  const len = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return `<div class="abs" style="left:${x1}px;top:${y1 - 1}px;width:${len}px;height:2px;background:${C.ann};transform-origin:0 50%;transform:rotate(${a}deg);z-index:56">
    <div class="abs" style="right:-1px;top:-4px;width:0;height:0;border-left:8px solid ${C.ann};border-top:5px solid transparent;border-bottom:5px solid transparent"></div></div>`;
}

// ================================================================ geometry (PaneLayout; TrackLanes with the B-Roll pane open: thin captions 4-10, b-roll lane 14-38, strip 42, 102)
export const PANE = { bar: 48, play: 36, bodyMin: 240, strip: 80, summary: 77, track: 102 };
export function geo(d) {
  const stageTop = d.top + d.nav, room0 = d.h - stageTop - d.bottom;
  const room = room0 - PANE.play - PANE.track - PANE.bar;
  const stageH = Math.floor(Math.max(0, Math.min(0.335 * d.h, room - PANE.bodyMin)));
  const playTop = stageTop + stageH, trackTop = playTop + PANE.play, bodyTop = trackTop + PANE.track, barTop = d.h - d.bottom - PANE.bar;
  return { stageTop, stageH, playTop, trackTop, bodyTop, barTop, bodyH: barTop - bodyTop };
}
// The output frame on the stage: 'original' (the 9:16 take), or 'square' (1:1, the take at the right edge: a split frame).
export function frameRect(d, g, kind) {
  const h = g.stageH, w = kind === 'square' ? h : h * 9 / 16;
  return { x: (d.w - w) / 2, y: g.stageTop, w, h };
}
export function videoRect(F, kind) {
  if (kind !== 'square') return { ...F };
  const w = F.h * 9 / 16; return { x: F.x + F.w - w, y: F.y, w, h: F.h };
}

// ---- pictures: their pixel size (sips) and where the interesting part sits, for aspect-fill
export const PICS = { latte: { src: 'latte.jpg', w: 1080, h: 721 }, beans: { src: 'coffee-beans.jpg', w: 1080, h: 720 }, shop: { src: 'shop.jpg', w: 1080, h: 720 } };

// ---- the caption on the stage
const stroke = s => `-webkit-text-stroke:${(s * 0.2).toFixed(2)}px #000;paint-order:stroke fill;text-shadow:0 ${s * 0.05}px ${s * 0.12}px rgba(0,0,0,0.45)`;
export function caption(words, lit, size) {
  const spans = words.split(' ').map((w, i) => `<span style="color:${i === lit ? C.acc : '#fff'}">${w}</span>`).join(' ');
  return `<span style="font-family:'Plus Jakarta Sans';font-weight:800;font-size:${size}px;line-height:1.26;white-space:nowrap;display:inline-block;padding:${size * 0.06}px ${size * 0.2}px;${stroke(size)}">${spans}</span>`;
}

// ================================================================ the stage
// b: { pic, P: the whole picture's rect on screen (Placed), B: the box (the cropped part shown), state: 'placed'|'full'|'area',
//      area: the empty area rect (state 'area'), selected, dots (default: placed and selected), ghost (the cut-away parts, while a dot is held),
//      dashArea: rect to outline dashed (camText3), dashFrame: true to outline the frame dashed (camText, the Full target) }
function pictureIn(pic, rect, P) {
  // P given: the picture at P, clipped by rect (a crop). Not given: aspect-fill into rect, centred.
  let q = P;
  if (!q) { const s = Math.max(rect.w / pic.w, rect.h / pic.h); const w = pic.w * s, h = pic.h * s; q = { x: rect.x + (rect.w - w) / 2, y: rect.y + (rect.h - h) / 2, w, h }; }
  return `<div class="abs" style="left:${rect.x}px;top:${rect.y}px;width:${rect.w}px;height:${rect.h}px;overflow:hidden">
    <img class="abs" src="assets/images/${pic.src}" style="left:${q.x - rect.x}px;top:${q.y - rect.y}px;width:${q.w}px;height:${q.h}px"></div>`;
}
export function selBox(R, dots) {
  const k = dots ? [[R.x, R.y], [R.x + R.w, R.y], [R.x, R.y + R.h], [R.x + R.w, R.y + R.h]].map(([x, y]) => {
    const cx = x + (x === R.x ? 0.75 : -0.75), cy = y + (y === R.y ? 0.75 : -0.75);
    return `<div class="abs" style="left:${cx - 7}px;top:${cy - 7}px;width:14px;height:14px;border-radius:7px;background:#000"></div><div class="abs" style="left:${cx - 6}px;top:${cy - 6}px;width:12px;height:12px;border-radius:6px;background:#fff"></div>`;
  }).join('') : '';
  return `<div class="abs" style="left:${R.x - 1}px;top:${R.y - 1}px;width:${R.w + 2}px;height:${R.h + 2}px;border:1px solid #000"></div>
    <div class="abs" style="left:${R.x}px;top:${R.y}px;width:${R.w}px;height:${R.h}px;border:1.5px solid #fff"></div>${k}`;
}
const dashed = (R, color) => `<svg class="abs" style="left:${R.x}px;top:${R.y}px;overflow:visible" width="${R.w}" height="${R.h}"><rect x="0.5" y="0.5" width="${R.w - 1}" height="${R.h - 1}" fill="none" stroke="${color}" stroke-width="1" stroke-dasharray="4 3"/></svg>`;
export function stage(d, g, o) {
  const F = frameRect(d, g, o.frame), V = videoRect(F, o.frame);
  let s = `<div class="abs" style="left:${V.x}px;top:${V.y}px;width:${V.w}px;height:${V.h}px;background:url(assets/images/speaker.png) center 40%/cover"></div>`;
  const b = o.broll;
  let over = '';
  if (b) {
    const pic = PICS[b.pic];
    const R = b.state === 'full' ? F : b.state === 'area' ? b.area : b.B;
    if (b.ghost && b.P) s += `<div class="abs" style="left:${F.x}px;top:${F.y}px;width:${F.w}px;height:${F.h}px;overflow:hidden"><div class="abs" style="left:${-F.x}px;top:${-F.y}px;width:${d.w}px;height:${d.h}px">
      ${pictureIn(pic, b.P, b.P).replace('overflow:hidden', 'overflow:hidden;opacity:0.35')}</div></div>`;
    s += `<div class="abs" style="left:${F.x}px;top:${F.y}px;width:${F.w}px;height:${F.h}px;overflow:hidden"><div class="abs" style="left:${-F.x}px;top:${-F.y}px;width:${d.w}px;height:${d.h}px">${pictureIn(pic, R, b.state === 'placed' ? b.P : null)}</div></div>`;
    if (b.dashArea) s += dashed(b.dashArea, C.t3);
    if (b.selected) over += selBox(R, b.dots !== undefined ? b.dots : b.state === 'placed');
    if (b.dashFrame) over += dashed(F, '#fff');
  }
  const size = Math.max(10.5, F.w * 0.062 * 1.05);
  const capY = F.y + F.h * 0.80;
  s += `<div class="abs" style="left:${F.x}px;width:${F.w}px;top:${capY}px;display:flex;justify-content:center">${caption(o.capText || 'I check the beans', 1, size)}</div>`;
  if (o.frame === 'square') s += `<div class="abs" style="left:${F.x}px;top:${F.y}px;width:${F.w}px;height:${F.h}px;box-shadow:inset 0 0 0 1px ${C.t3}"></div>`;
  return s + over;
}

// ================================================================ page parts
const NOW = 9.0, LEN = 24;
const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
function navBar(d) {
  return `<div class="abs" style="left:0;top:${d.top}px;width:${d.w}px;height:44px">
    <div class="abs center" style="left:8px;top:0;width:44px;height:44px">${sym('xmark', 20, C.t1, 'medium')}</div>
    <div class="abs center" style="inset:0"><span style="${ty('bar', C.t1)}">Take 1</span></div></div>`;
}
function playback(d, g) {
  return `<div class="abs" style="left:0;top:${g.playTop}px;width:${d.w}px;height:${PANE.play}px;z-index:2">
    <div class="abs" style="left:12px;top:0;height:36px;display:flex;align-items:center;white-space:pre"><span style="${ty('captionStrong', C.t1, 'font-variant-numeric:tabular-nums')}">${clock(NOW)}</span><span style="${ty('captionStrong', C.t2, 'font-variant-numeric:tabular-nums')}"> / ${clock(LEN)}</span></div>
    <div class="abs center" style="left:${(d.w - 44) / 2}px;top:-4px;width:44px;height:44px">${sym('play.fill', 20, C.t1)}</div>
    <div class="abs center" style="right:12px;top:-4px;width:44px;height:44px">${sym('arrow.up.left.and.arrow.down.right', 18, C.t1)}</div></div>`;
}
// The take's caption lines (as captions-tabs), folded thin here.
const LINES = [[0.4, 2.3], [2.3, 4.2], [4.2, 6.1], [6.9, 8.3], [8.3, 10.0], [10.0, 11.4], [12.1, 14.1], [14.1, 15.8], [15.8, 17.4], [17.4, 18.6], [19.3, 21.0], [21.0, 22.6]];
// items: [{ n, a, b, pic, state, selected, adding }]
export function track(d, g, items) {
  const X = s => d.w / 2 + (s - NOW) * 32; let s = '';
  LINES.forEach(([a, b]) => { const x = X(a) + 1, w = X(b) - 1 - x; if (x > d.w || x + w < 0) return; s += `<div class="abs" style="left:${x}px;top:4px;width:${w}px;height:6px;border-radius:2px;background:${C.ctl}"></div>`; });
  let ring = '';
  (items || []).forEach(it => {
    const x = X(it.a) + 1, w = X(it.b) - 1 - x; const seen = Math.max(x, 0);
    if (it.adding) {
      s += `<div class="abs" style="left:${x}px;top:15px;width:${w}px;height:22px;border-radius:3px;background:repeating-linear-gradient(-45deg, #2E2E2E 0 2.5px, #000 2.5px 6px);box-shadow:inset 0 0 0 1px ${C.t3}"></div>`;
      return;
    }
    const glyph = it.state === 'full' ? '' : sym(it.state === 'area' ? 'pip.fill' : 'pip.fill', 12, C.t1);
    s += `<div class="abs" style="left:${x}px;top:15px;width:${w}px;height:22px;border-radius:3px;background:#2E2E2E;overflow:hidden">
      <div class="abs row" style="left:${seen - x + 2}px;top:2px;gap:4px;align-items:center"><div style="width:20px;height:18px;background:url(assets/images/${PICS[it.pic].src}) center/cover"></div><span style="${ty('mark', C.t1)}">${it.n}</span>${glyph}</div></div>`;
    if (it.selected) ring = `<div class="abs" style="left:${x - 3}px;top:13px;width:${w + 6}px;height:26px;border:2px solid #fff;border-radius:4px"></div>
      <div class="abs center" style="left:${x - 17}px;top:13px;width:14px;height:26px;border-radius:3px;background:${C.acc}"><div style="width:2px;height:12px;border-radius:1px;background:${C.ink}"></div></div>
      <div class="abs center" style="left:${x + w + 3}px;top:13px;width:14px;height:26px;border-radius:3px;background:${C.acc}"><div style="width:2px;height:12px;border-radius:1px;background:${C.ink}"></div></div>`;
  });
  s += ring;
  for (let i = 0, x = X(0); x < Math.min(d.w, X(LEN)); x += 31.5, i++) if (x > -32)
    s += `<div class="abs" style="left:${x}px;top:42px;width:31.5px;height:56px;background:url(assets/images/speaker.png) ${40 + (i % 5) * 4}% ${30 + (i % 3) * 3}%/auto 64px;filter:brightness(${0.92 + (i % 4) * 0.03})"></div>`;
  return `<div class="abs" style="left:0;top:${g.trackTop}px;width:${d.w}px;height:${PANE.track}px;overflow:hidden">${s}
    <div class="abs" style="left:${d.w / 2 - 2}px;top:0;width:4px;height:98px;background:#000"></div><div class="abs" style="left:${d.w / 2 - 1}px;top:0;width:2px;height:98px;background:#fff"></div></div>`;
}
function paneBar(d, g, o = {}) {
  return `<div class="abs" style="left:0;top:${g.barTop}px;width:${d.w}px;height:${PANE.bar + d.bottom}px;background:${C.camBg}">
    <div style="height:1px;background:${C.line}"></div>
    <div class="row" style="height:47px;align-items:center;justify-content:space-between;padding:0 3px">
      <div class="center" style="width:44px;height:44px">${sym('xmark', 20, C.t2)}</div>
      <span style="${ty('subheadline', C.t1)}">B-Roll</span>
      <div class="center" style="width:44px;height:44px">${sym('checkmark', 22, o.applyOff ? C.t3 : C.acc)}</div></div></div>`;
}

// ================================================================ the pane's parts
// Add from Photos: EditButtonStyle .medium, 36, full width; .primary on the empty pane, .secondary otherwise, disabled while adding.
export function addButton(kind, z) {
  const prim = kind === 'primary', off = kind === 'disabled';
  const fg = prim ? C.ink : off ? C.t3 : C.t1;
  return `<div id="add" class="row center" style="flex:none;min-height:36px;padding:0 12px;gap:6px;border-radius:${RAD}px;background:${prim ? C.acc : C.ctl}">${sym('photo.badge.plus', 16, fg)}<span style="${ty('rowBold', fg, '', z)}">Add from Photos</span></div>`;
}
// The gesture line: the one line of the pane, by the selected item's state.
export const HINTS = {
  placed: [['hand.draw', 'Drag to move'], ['hand.pinch', 'Pinch to size'], ['crop', 'Crop at corners']],
  full: [['rectangle.fill', 'Fills the frame. Pinch in to make it smaller.']],
  area: [['rectangle.dashed', 'Fills the empty area. Drag it out to place it.']],
  none: [['hand.tap', 'Tap a b-roll to place it.']],
};
export function hint(kind, z) {
  const items = HINTS[kind];
  return `<div id="hint" class="row" style="flex-wrap:wrap;column-gap:12px;row-gap:6px;align-items:center">${items.map(([s, t]) => `<div class="row" style="gap:5px;align-items:center;flex:none">${sym(s, 15, C.t2, ['rectangle.fill'].includes(s) || s === 'rectangle.dashed' ? 'semibold' : 'regular')}<span style="${ty('captionMedium', C.t2, 'white-space:nowrap', z)}">${t}</span></div>`).join('')}</div>`;
}
// Delete: as Captions' (EditButtonStyle .destructive, .small, 30 drawn, centred, a 36 band above the bar, 44 to the touch).
export function del(z) {
  if (z === 'AX5') return `<div id="del" style="flex:none;padding:3px 16px"><div class="row center" style="height:50px;gap:10px;border:1px solid ${C.rec};border-radius:${RAD}px">${sym('trash', 29, C.rec)}<span style="font-family:'Plus Jakarta Sans';font-weight:600;font-size:27px;color:${C.rec}">Delete</span></div></div>`;
  return `<div id="del" class="row" style="flex:none;height:36px;justify-content:center;align-items:flex-start"><div class="row center" style="height:30px;padding:0 10px;gap:5px;border:1px solid ${C.rec};border-radius:${RAD}px">${sym('trash', 14, C.rec)}<span style="${ty('footnoteStrong', C.rec, 'white-space:nowrap')}">Delete</span></div></div>`;
}
// The adding row and the empty sentence, as built (design/b-roll spec 9 and 12f).
export function addingRow(n, pct) {
  return `<div class="row" style="position:relative;height:48px;padding-left:8px;gap:10px;align-items:center">
    <div class="center" style="width:32px;height:32px;background:#434343">${sym('photo.on.rectangle', 16, C.t1, 'regular')}</div>
    <div class="col" style="flex:1;gap:2px"><span style="${ty('rowBold', C.t1)}">B-roll ${n}</span><span style="${ty('captionMedium', C.t2, 'font-variant-numeric:tabular-nums')}">Adding… ${pct}%</span></div>
    <div class="center" style="width:44px;height:44px">${sym('xmark', 16, C.t2)}</div>
    <div class="abs" style="left:8px;right:8px;bottom:2px;height:2px;border-radius:1px;background:#3F3F3F"><div style="width:${pct}%;height:2px;border-radius:1px;background:${C.acc}"></div></div></div>`;
}
const emptyLine = z => `<span style="${ty('row', C.t1, '', z)}">Show a photo or video over your take for a few seconds. Your voice keeps playing.</span>`;

// The body. kind: 'placed' | 'full' | 'area' | 'none' | 'empty' | 'adding'
export function body(kind, z) {
  if (kind === 'empty') return `<div class="col" style="padding:12px 16px;gap:12px">${emptyLine(z)}${addButton('primary', z)}</div>`;
  const sel = ['placed', 'full', 'area'].includes(kind);
  const rows = kind === 'adding' ? `<div style="margin-top:-4px">${addingRow(2, 40)}</div>` : '';
  return `<div class="col" style="flex:1;min-height:0">
    <div class="col" id="scroll" style="flex:1;min-height:0;padding:12px 16px 0;gap:12px;overflow:hidden">${addButton(kind === 'adding' ? 'disabled' : 'secondary', z)}${rows}${hint(kind === 'adding' ? 'placed' : kind, z)}</div>
    ${sel || kind === 'adding' ? del(z) : ''}</div>`;
}

// ================================================================ the page
// o: { d, frame, broll, items, pane, overlay, applyOff, z }
export function page(o) {
  const d = o.d || BIG, g = geo(d);
  return `<div class="phone" style="width:${d.w}px;height:${d.h}px">${statusBar(d)}${navBar(d)}
  <div class="abs" style="left:0;top:${g.stageTop}px;width:${d.w}px;height:${g.stageH}px;overflow:hidden"><div class="abs" style="left:0;top:${-g.stageTop}px;width:${d.w}px;height:${d.h}px">${stage(d, g, o)}</div></div>
  ${playback(d, g)}${track(d, g, o.items)}
  <div class="col" id="body" style="position:absolute;left:0;top:${g.bodyTop}px;width:${d.w}px;height:${g.bodyH}px;background:${C.camBg};overflow:hidden">${body(o.pane, o.z)}</div>
  ${paneBar(d, g, o)}${home(d)}${o.overlay || ''}</div>`;
}

// ---- contrast (WCAG 2.x), alpha composited in sRGB
const lin = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const Lm = rgb => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
export const over = (top, a, bottom) => top.map((v, i) => v * a + bottom[i] * (1 - a));
export const ratio = (a, b) => { const x = Lm(a), y = Lm(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
export const rgb = hex => { const n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
