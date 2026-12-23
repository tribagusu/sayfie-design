// lib.mjs - the thumb tutorial as a coach mark (issue #198): tokens, the type scale with Dynamic Type sizes, the real SF Symbols (symbols.swift),
// the Full take record screen in `ready` (production geometry, design/camera-tools/spec.md section 4), and the coach mark on top of it:
// the light dim with its three openings (script box, knob, Record), the accent rings, the bubble with Skip, the hand and its touch dot, "Nice.".
// 1 CSS px = 1 pt; build.mjs renders single phones at 3x and boards at 2x. Base helpers copied from design/recording-tips/mockup/lib.mjs.
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- tokens (sayfie-app/Sayfie/Assets.xcassets/Colors), the values of the colour sets
export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', accD: '#D0913A', ink: '#2E2008', rec: '#E1573A',
  mint: '#43A213', ann: '#5AC8FA',
};
export const SCRIM = 0.55;      // the `scrim` colour set, black 55%
export const TIP_SCRIM = 0.90;  // `tipScrim`, black 90% (the Distance card)
export const RAD = 8;

// ---- type (Theme+Type.swift): family, weight, size at Large, the iOS text style it scales with
const TSTY = {
  headline: ['br', 600, 20, 'title3'],
  subheadline: ['jk', 600, 15, 'subhead'], subheadlineBold: ['jk', 700, 15, 'subhead'], subheadlineMedium: ['jk', 500, 15, 'subhead'],
  footnote: ['jk', 500, 13, 'footnote'], footnoteStrong: ['jk', 600, 13, 'footnote'],
  caption: ['jk', 700, 12, 'caption1'], captionMedium: ['jk', 500, 12, 'caption1'], captionStrong: ['jk', 600, 12, 'caption1'],
};
// Apple's sizes for the text styles: Large, xxxLarge, AX2 (the bubble's cap), AX5
const UIS = {
  L: { title3: 20, subhead: 15, footnote: 13, caption1: 12 },
  XXXL: { title3: 26, subhead: 21, footnote: 19, caption1: 18 },
  AX2: { title3: 37, subhead: 30, footnote: 27, caption1: 25 },
  AX5: { title3: 55, subhead: 49, footnote: 44, caption1: 43 },
};
export function px(name, z) { const t = TSTY[name]; z = z || 'L'; return Math.round(t[2] * UIS[z][t[3]] / UIS.L[t[3]] * 2) / 2; }
export function ty(name, color, extra, z) {
  const t = TSTY[name]; z = z || 'L';
  const fam = t[0] === 'br' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'";
  const lh = t[0] === 'br' ? 1.2 : (z === 'L' ? 1.32 : 1.22);
  return `font-family:${fam};font-weight:${t[1]};font-size:${px(name, z)}px;line-height:${lh};font-variation-settings:'opsz' ${t[2]};color:${color || C.t1};${extra || ''}`;
}
export const sys = (w, s, color, extra) => `font-family:-apple-system,'SF Pro Text',system-ui;font-weight:${w};font-size:${s}px;line-height:1.25;color:${color};${extra || ''}`;

// ---- SF Symbols: real glyphs rendered at 128 pt by symbols.swift, used as a mask so any token can colour them
const MAN = JSON.parse(fs.readFileSync(path.join(HERE, 'assets/symbols/symbols.json'), 'utf8'));
export function symSize(name, pt, weight) {
  const m = MAN.find(x => x.name === name && x.weight === (weight || 'semibold'));
  if (!m) throw new Error('symbol not rendered: ' + name + ' ' + weight);
  return { w: m.w / 128 * pt, h: m.h / 128 * pt };
}
export function sym(name, pt, color, weight, extra) {
  weight = weight || 'semibold';
  const s = symSize(name, pt, weight);
  return `<span class="sym" title="${name}" style="width:${s.w.toFixed(1)}px;height:${s.h.toFixed(1)}px;background:${color};-webkit-mask-image:url(assets/symbols/${name}-${weight}.png);${extra || ''}"></span>`;
}

// ---- devices
export const DEV = {
  i16: { w: 393, h: 852, top: 59, bottom: 34, left: 0, right: 0, kind: 'island', img: 'camera-portrait.png', name: '393 x 852' },
  xr: { w: 414, h: 896, top: 48, bottom: 34, left: 0, right: 0, kind: 'notch', img: 'camera-portrait.png', name: 'iPhone XR 414 x 896' },
  se: { w: 375, h: 667, top: 20, bottom: 0, left: 0, right: 0, kind: 'se', img: 'camera-se.png', name: 'iPhone SE 375 x 667' },
  land: { w: 852, h: 393, top: 0, bottom: 21, left: 59, right: 59, kind: 'land', img: 'camera-landscape.png', name: '852 x 393' },
};
function statusBar(d) {
  if (d.kind === 'land') return `<div class="abs" style="left:8px;top:${(d.h - 124) / 2}px;width:36px;height:124px;background:#000;border-radius:18px;z-index:45"></div>`;
  const icons = (x, y) => `<div class="abs row" style="right:${x}px;top:${y}px;gap:6px;align-items:center;z-index:45">${sym('cellularbars', 13, '#fff')}${sym('wifi', 13, '#fff')}${sym('battery.100', 13, '#fff', 'regular')}</div>`;
  if (d.kind === 'se') return `<div class="abs" style="left:0;top:3px;width:${d.w}px;text-align:center;z-index:45;${sys(600, 12, '#fff')}">9:41 AM</div>${icons(8, 4)}`;
  if (d.kind === 'notch') return `<div class="abs" style="left:46px;top:14px;z-index:45;${sys(600, 15, '#fff')}">9:41</div>
    <div class="abs" style="left:${(d.w - 209) / 2}px;top:0;width:209px;height:30px;background:#000;border-radius:0 0 20px 20px;z-index:45"></div>${icons(22, 16)}`;
  return `<div class="abs" style="left:50px;top:18px;z-index:45;${sys(600, 17, '#fff')}">9:41</div>
    <div class="abs" style="left:${(d.w - 124) / 2}px;top:11px;width:124px;height:36px;background:#000;border-radius:18px;z-index:45"></div>${icons(28, 23)}`;
}
const home = d => d.bottom ? `<div class="abs" style="left:${(d.w - (d.kind === 'land' ? 220 : 134)) / 2}px;top:${d.h - (d.kind === 'land' ? 9 : 13)}px;width:${d.kind === 'land' ? 220 : 134}px;height:5px;border-radius:3px;background:#fff;z-index:45"></div>` : '';
export const ann = (x, y, t, w, extra) => `<div class="ann abs" style="left:${x}px;top:${y}px;${w ? 'width:' + w + 'px;' : ''}${extra || ''}">${t}</div>`;
export const badge = (x, y, n) => `<div class="badge abs" style="left:${x}px;top:${y}px">${n}</div>`;

// ---- geometry of the Full take record screen in portrait (camera-tools spec 4: the stack under the knob is 296 pt, ending at the safe area, or 8 above the edge on the SE)
export function geo(d) {
  const B = d.h - d.bottom - Math.max(0, 8 - d.bottom);
  const knob = { x: (d.w - 88) / 2, y: B - 296, w: 88, h: 120 };            // ThumbKnob.touchSize: the frame the overlay gets
  const drawn = { x: (d.w - 72) / 2, y: B - 288, w: 72, h: 104 };            // ThumbKnob.size
  const boxW = Math.round(d.w * 0.61);
  const box = { x: d.w - 16 - boxW, y: d.top + 84, w: boxW, h: 154 };
  const rec = { cx: d.w / 2, cy: B - 100 + 36, r: 36 };                      // Record, 72
  return { B, knob, drawn, box, rec, band: B - 172, row: B - 164, recTop: B - 100, chromeY: d.top + 16 };
}
// The coach mark's openings in the dim: the box grown by 4 (corner 16), the knob's frame (a capsule), Record grown by 4 (a circle, r 40)
export function openings(d) {
  const g = geo(d);
  return { box: { x: g.box.x - 4, y: g.box.y - 4, w: g.box.w + 8, h: g.box.h + 8, r: 16 }, knob: Object.assign({ r: 44 }, g.knob), rec: { cx: g.rec.cx, cy: g.rec.cy, r: 40 } };
}

const disc = (x, y, inner, face) => `<div class="abs center" style="left:${x}px;top:${y}px;width:44px;height:44px;border-radius:22px;background:${face || 'rgba(0,0,0,0.35)'}">${inner}</div>`;
export const SCRIPT = 'Hi, my name is Tim. This is my first video in English. I feel a little nervous, and that is okay. Today I want to tell you about my job.';
export const LINE = 32.5;      // the teleprompter's line at the default size in the box (32 pt, 1.02)
// The script box as built (outline, corner handle); `shift` moves the text up by that many points (one line = LINE)
function scriptBox(b, shift, fade) {
  return `<div class="abs" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;border:1px solid rgba(255,255,255,0.45);border-radius:12px;overflow:hidden">
    <div style="padding:30px 12px 0 14px;transform:translateY(${-(shift || 0)}px);opacity:${fade == null ? 1 : fade};${sys(400, 32, '#fff', 'line-height:1.02;letter-spacing:-0.2px')}">${SCRIPT}</div></div>
    <div class="abs center" style="left:${b.x - 14}px;top:${b.y + b.h - 14}px;width:28px;height:28px;border-radius:14px;background:#fff">
      <svg width="14" height="14" viewBox="0 0 14 14"><path d="M8.5 2.5h3v3M11.5 2.5 7.8 6.2M5.5 11.5h-3v-3M2.5 11.5l3.7-3.7" stroke="#111" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
}
// The knob: at rest (black 45%, white glyphs), or held (white face, the way it moves in black, the other way at 40%), as ThumbKnob draws it
export function knobFace(r, held) {
  const face = held ? '#fff' : 'rgba(0,0,0,0.45)';
  const up = held ? '#000' : '#fff', down = held ? 'rgba(0,0,0,0.4)' : '#fff', mid = held ? '#000' : '#fff';
  return `<div class="abs col" style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px;border-radius:${r.w / 2}px;background:${face};box-shadow:inset 0 0 0 1.5px rgba(255,255,255,0.7);align-items:center;justify-content:space-between;padding:14px 0">
    ${sym('chevron.up', 16, up)}${sym('arrowtriangle.right.fill', 12, mid, 'regular')}${sym('chevron.down', 16, down)}</div>`;
}
const moreDots = () => `<svg width="24" height="16" viewBox="0 0 24 16">${[0, 1, 2].map(i => [0, 1].map(j => `<circle cx="${3.5 + i * 8.5}" cy="${3.5 + j * 9}" r="3" fill="#fff"/>`).join('')).join('')}</svg>`;
function tile(icon, label, w) {
  return `<div class="col center" style="width:${w}px;height:56px;gap:5px"><div class="center" style="height:24px">${icon}</div><span style="font-family:'Plus Jakarta Sans';font-weight:500;font-size:13px;color:#fff">${label}</span></div>`;
}
function recordButton(cx, y) {
  return `<div class="abs center" style="left:${cx - 36}px;top:${y}px;width:72px;height:72px;border-radius:36px;background:${C.camBg};box-shadow:0 1px 4px rgba(0,0,0,0.3)">
    <div class="center" style="width:72px;height:72px;border-radius:36px;box-shadow:inset 0 0 0 2px #434343"><div style="width:62px;height:62px;border-radius:31px;background:${C.rec}"></div></div></div>`;
}
// The Full take record screen in `ready`, Darkness at its default 60%, Thumb scroll on. o: { shift, fade, held }
export function recordScreen(d, o) {
  o = o || {};
  const pic = `<div class="abs" style="left:0;top:0;width:${d.w}px;height:${d.h}px;background:url(assets/images/${d.img}) center/cover"></div>
    <div class="abs" style="left:0;top:0;width:${d.w}px;height:${d.h}px;background:rgba(0,0,0,0.6)"></div>`;
  if (d.kind === 'land') {
    const R = d.w - d.right;
    const tiles = [['textformat.size', 'Size'], ['gauge.with.dots.needle.33percent', 'Speed'], ['circle.lefthalf.filled', 'Darkness'], [null, 'More']]
      .map(([s, l]) => tile(s ? sym(s, 21, '#fff', 'medium') : moreDots(), l, 76)).join('<div style="height:10px"></div>');
    return `${pic}${scriptBox({ x: d.left + 8, y: 8, w: 204, h: 146 })}
      ${disc(R - 16 - 44, 8, sym('xmark', 18, '#fff'))}${disc(R - 16 - 44 - 158, 8, sym('mic.fill', 20, C.mint, 'regular'))}
      <div class="abs col" style="left:${R - 16 - 44 - 30 - 76 - 2}px;top:60px;width:76px;padding:8px 0;border-radius:8px;background:rgba(26,26,26,0.85)">${tiles}</div>
      ${recordButton(R - 16 - 22 - 14, (d.h - d.bottom) / 2 - 36)}${disc(R - 16 - 44 - 14 + 14, (d.h - d.bottom) / 2 + 36 + 32, sym('arrow.triangle.2.circlepath', 20, '#fff', 'medium'), 'rgba(26,26,26,0.85)')}
      ${statusBar(d)}${home(d)}`;
  }
  const g = geo(d);
  const tw = (d.w - 32) / 4;
  const tiles = [['textformat.size', 'Size'], ['gauge.with.dots.needle.33percent', 'Speed'], ['circle.lefthalf.filled', 'Darkness'], [null, 'More']]
    .map(([s, l]) => tile(s ? sym(s, 22, '#fff', 'medium') : moreDots(), l, tw)).join('');
  return `${pic}${scriptBox(g.box, o.shift, o.fade)}
    ${disc(16, g.chromeY, sym('xmark', 18, '#fff'))}${disc(d.w - 60, g.chromeY, sym('mic.fill', 20, C.mint, 'regular'))}
    ${knobFace(g.drawn, o.held)}
    <div class="abs" style="left:0;top:${g.band}px;width:${d.w}px;height:${d.h - g.band}px;background:rgba(26,26,26,0.85)"></div>
    <div class="abs row" style="left:16px;top:${g.row}px;width:${d.w - 32}px">${tiles}</div>
    ${recordButton(d.w / 2, g.recTop)}${disc(d.w / 2 - 36 - 32 - 44, g.recTop + 14, sym('arrow.triangle.2.circlepath', 20, '#fff', 'medium'), C.camBg)}
    ${statusBar(d)}${home(d)}`;
}

// ---- the dim: `scrim` (black 55%) over the whole screen, even-odd openings at the box, the knob and Record
function rr(r) {
  const k = Math.min(r.r, r.w / 2, r.h / 2);
  return `M${r.x + k},${r.y}H${r.x + r.w - k}A${k},${k} 0 0 1 ${r.x + r.w},${r.y + k}V${r.y + r.h - k}A${k},${k} 0 0 1 ${r.x + r.w - k},${r.y + r.h}H${r.x + k}A${k},${k} 0 0 1 ${r.x},${r.y + r.h - k}V${r.y + k}A${k},${k} 0 0 1 ${r.x + k},${r.y}Z`;
}
const circ = c => `M${c.cx - c.r},${c.cy}a${c.r},${c.r} 0 1 0 ${2 * c.r},0a${c.r},${c.r} 0 1 0 ${-2 * c.r},0Z`;
export function dim(d, alpha, o) {
  o = o || {};
  const op = openings(d);
  const holes = (o.noBox ? '' : rr(op.box)) + rr(op.knob) + (o.noRec ? '' : circ(op.rec));
  return `<svg class="abs" style="left:0;top:0;z-index:20;opacity:${o.opacity == null ? 1 : o.opacity}" width="${d.w}" height="${d.h}"><path fill-rule="evenodd" fill="rgba(0,0,0,${alpha})" d="M0,0H${d.w}V${d.h}H0Z${holes}"/></svg>`;
}
// The rings: 2 pt accent at the knob's frame (as built) and round the box's opening
function rings(d, o) {
  const op = openings(d), k = op.knob, b = op.box;
  return `<div class="abs" style="left:${k.x}px;top:${k.y}px;width:${k.w}px;height:${k.h}px;border-radius:${k.w / 2}px;box-shadow:inset 0 0 0 2px ${C.acc};z-index:31;opacity:${o.opacity == null ? 1 : o.opacity}"></div>
    ${o.noBox ? '' : `<div class="abs" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;border-radius:${b.r}px;box-shadow:inset 0 0 0 2px ${C.acc};z-index:31;opacity:${o.opacity == null ? 1 : o.opacity}"></div>`}`;
}

// ---- the bubble: accent face, radius 8, a 16 x 8 pointer whose tip is 6 above the knob's frame; Skip (accentDark capsule, 32 tall, in a 44 x 44 target) on the trailing side.
// Large to xxxLarge: one row (title, Skip). Past that, the title and Skip stack. Capped at AX2. It grows upward from the knob and never rises above the box's top + 56.
export const BUBBLE = { side: 16, pointerW: 16, pointerH: 8, tipGap: 6, maxW: 360 };
export function bubbleFrame(d) {
  const g = geo(d);
  const w = Math.min(d.w - 2 * BUBBLE.side, BUBBLE.maxW);
  const bottom = g.knob.y - BUBBLE.tipGap - BUBBLE.pointerH;
  return { x: (d.w - w) / 2, w, bottom, ceiling: g.box.y + 56 };
}
function skip(z) {
  const cap = z === 'AX5' ? 'AX2' : z;
  return `<div class="center" title="Skip, 44 pt target" style="flex:none;min-width:44px;min-height:44px;padding:0 0">
    <div class="center" style="min-height:32px;padding:${cap === 'L' ? 0 : 6}px 14px;border-radius:16px;background:${C.accD};${ty('subheadline', C.ink, '', cap)}">Skip</div></div>`;
}
// state: 'try' (title + Skip) or 'nice'
export function bubble(d, o) {
  o = o || {};
  const z = o.z || 'L', cap = z === 'AX5' ? 'AX2' : z, stacked = cap !== 'L';
  const f = bubbleFrame(d), g = geo(d);
  let inner, w = f.w, x = f.x;
  if (o.state === 'nice') {
    inner = `<div class="row" style="gap:8px;align-items:center;min-height:44px;padding:0 4px">${sym('checkmark.circle', px('headline', cap), C.ink)}<span style="${ty('headline', C.ink, '', cap)}">Nice.</span></div>`;
    w = null;
  } else if (stacked) {
    inner = `<div class="col" style="gap:4px;align-items:flex-start"><div style="padding:6px 4px 0;${ty('headline', C.ink, '', cap)}">Drag to move your text</div>${skip(z)}</div>`;
  } else {
    inner = `<div class="row" style="gap:8px;align-items:center;justify-content:space-between"><div style="padding-left:4px;${ty('headline', C.ink, 'white-space:nowrap', cap)}">Drag to move your text</div>${skip(z)}</div>`;
  }
  const pointer = `<svg class="abs" style="left:50%;bottom:${-BUBBLE.pointerH}px;transform:translateX(-50%)" width="${BUBBLE.pointerW}" height="${BUBBLE.pointerH}"><path d="M0 0H${BUBBLE.pointerW}L${BUBBLE.pointerW / 2} ${BUBBLE.pointerH}Z" fill="${C.acc}"/></svg>`;
  const pos = w ? `left:${x}px;width:${w}px;` : `left:${d.w / 2}px;transform:translateX(-50%);`;
  return `<div id="bubble" class="abs" style="${pos}bottom:${d.h - f.bottom}px;max-height:${f.bottom - f.ceiling}px;z-index:33;opacity:${o.opacity == null ? 1 : o.opacity}">
    <div style="position:relative;padding:8px 8px 8px 12px;border-radius:${RAD}px;background:${C.acc};box-shadow:0 4px 16px rgba(0,0,0,0.35)">${inner}${pointer}</div></div>`;
}

// ---- the hand: hand.point.up.left.fill, 52 tall, white with the outline glyph at black 45% on it; its fingertip (22% across, 13% down the glyph) on the knob's centre line.
// The touch dot: a 40 pt circle, white 25%, 1.5 pt white 80% edge, under the fingertip while it presses.
export const HAND = { h: 52, tipX: 0.22, tipY: 0.13, start: 22, travel: 30 };   // start: points below the knob's centre; travel: one line of thumb travel (ThumbScroll.pointsPerLine)
export function hand(d, o) {
  o = o || {};
  const g = geo(d), k = g.knob;
  const s = symSize('hand.point.up.left.fill', HAND.h * 128 / 143, 'regular');
  const tipX = k.x + k.w / 2, tipY = k.y + k.h / 2 + HAND.start - (o.progress || 0) * HAND.travel;
  const left = tipX - s.w * HAND.tipX, top = tipY - s.h * HAND.tipY;
  const dot = o.press === false ? '' : `<div class="abs" style="left:${tipX - 20}px;top:${tipY - 20}px;width:40px;height:40px;border-radius:20px;background:rgba(255,255,255,0.25);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,0.8);z-index:34"></div>`;
  const glyph = `<div class="abs" style="left:${left}px;top:${top}px;width:${s.w}px;height:${s.h}px;z-index:35;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.5));transform:scale(${o.press === false ? 1 : 0.94});transform-origin:${HAND.tipX * 100}% ${HAND.tipY * 100}%">
    ${sym('hand.point.up.left.fill', HAND.h * 128 / 143, '#fff', 'regular', 'position:absolute;left:0;top:0')}
    ${sym('hand.point.up.left', HAND.h * 128 / 143 * (127 / 132), 'rgba(0,0,0,0.45)', 'regular', 'position:absolute;left:0;top:0')}</div>`;
  return dot + glyph;
}
// Reduce Motion: the hand still at the start, pressing, an accent arrow.up 20 pt between the fingertip and the knob's top chevron
export function stillArrow(d) {
  const k = geo(d).knob;
  return `<div class="abs center" style="left:${k.x + k.w / 2 - 15}px;top:${k.y + k.h / 2 - 22}px;width:30px;height:30px;border-radius:15px;background:${C.camBg};z-index:36">${sym('arrow.up', 18, C.acc)}</div>`;
}

// ---- a whole phone. o: { state: 'try'|'dragging'|'nice'|'leaving'|'none', progress (0..1 the hand's slide), shift (pt), held, reduceMotion, z, extra, noHand }
export function phone(d, o) {
  o = o || {};
  const land = d.kind === 'land';
  let over = '';
  if (!land && o.state !== 'none') {
    const leaving = o.state === 'leaving';
    const op = leaving ? 0.35 : 1;
    over += dim(d, SCRIM, { opacity: op }) + rings(d, { opacity: op });
    over += bubble(d, { state: o.state === 'nice' || leaving ? 'nice' : 'try', z: o.z, opacity: op });
    if (o.state === 'try' && !o.noHand) {
      over += o.reduceMotion ? hand(d, { progress: 0 }) + stillArrow(d) : hand(d, { progress: o.progress || 0 });
    }
  }
  return `<div class="phone" style="width:${d.w}px;height:${d.h}px">${recordScreen(d, { shift: o.shift, held: o.held, fade: o.fade })}${over}${o.extra || ''}</div>`;
}
