// tipcard.mjs - a copy of design/recording-tips/mockup/lib.mjs (2026-11-30), kept as is: it draws the Distance card and the thumb tutorial card as built, for the VoiceOver path and the flow from step 1. The Distance copy is patched here to the approved words of 2026-11-30.
// the Full take record screen behind (production geometry, design/camera-tools/spec.md section 4), the darker scrim with the knob's hole,
// the tips card (step 1 Distance, step 2 Thumb scroll) and the marks round the knob (ThumbTutorial.swift as built). 1 CSS px = 1 pt; build.mjs renders at 3x.
// Base helpers copied from design/confirm-panel/mockup/lib.mjs. Copy updated to the approved words (2026-11-30).
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- tokens (sayfie-app/Sayfie/Assets.xcassets)
export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', accD: '#D0913A', ink: '#2E2008', rec: '#E1573A',
  mint: '#43A213', ann: '#5AC8FA',
};
export const RAD = 8;
export const SCRIM_NOW = 0.77, SCRIM_NEW = 0.90;

// ---- type (Theme+Type.swift): family, weight, size at Large, the iOS text style it scales with
const TSTY = {
  headline: ['br', 600, 20, 'title3'],
  subheadline: ['jk', 600, 15, 'subhead'], subheadlineMedium: ['jk', 500, 15, 'subhead'], subheadlineBold: ['jk', 700, 15, 'subhead'],
  footnote: ['jk', 500, 13, 'footnote'], footnoteStrong: ['jk', 600, 13, 'footnote'], footnoteBold: ['jk', 700, 13, 'footnote'],
  caption: ['jk', 700, 12, 'caption1'], captionMedium: ['jk', 500, 12, 'caption1'], captionStrong: ['jk', 600, 12, 'caption1'],
  rowBold: ['jk', 700, 14, 'callout'],
};
const UIS = {
  L: { title3: 20, body: 17, callout: 16, subhead: 15, footnote: 13, caption1: 12 },
  XXXL: { title3: 26, body: 23, callout: 22, subhead: 21, footnote: 19, caption1: 18 },
  AX5: { title3: 55, body: 53, callout: 51, subhead: 49, footnote: 44, caption1: 43 },
};
let SZ = 'L';
export const setZ = z => { SZ = z; };
export const getZ = () => SZ;
export const ax = () => SZ === 'AX5';
export function px(name, z) { const t = TSTY[name]; z = z || SZ; return Math.round(t[2] * UIS[z][t[3]] / UIS.L[t[3]] * 2) / 2; }
function lh(name, z) { z = z || SZ; return TSTY[name][0] === 'br' ? 1.2 : (z === 'L' ? 1.32 : 1.22); }
export function ty(name, color, extra, z) {
  const t = TSTY[name]; z = z || SZ;
  const fam = t[0] === 'br' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'";
  return `font-family:${fam};font-weight:${t[1]};font-size:${px(name, z)}px;line-height:${lh(name, z)};font-variation-settings:'opsz' ${t[2]};color:${color || C.t1};${extra || ''}`;
}
export const sys = (w, s, color, extra) => `font-family:-apple-system,'SF Pro Text',system-ui;font-weight:${w};font-size:${s}px;line-height:1.25;color:${color};${extra || ''}`;

// ---- SF Symbols: real glyphs rendered at 128 pt by symbols.swift, used as a mask so any token can colour them
const MAN = JSON.parse(fs.readFileSync(path.join(HERE, 'assets/symbols/symbols.json'), 'utf8'));
export function sym(name, pt, color, weight, extra) {
  weight = weight || 'semibold';
  const m = MAN.find(x => x.name === name && x.weight === weight);
  if (!m) throw new Error('symbol not rendered: ' + name + ' ' + weight);
  const w = (m.w / 128 * pt).toFixed(1), h = (m.h / 128 * pt).toFixed(1);
  return `<span class="sym" title="${name}" style="width:${w}px;height:${h}px;background:${color};-webkit-mask-image:url(assets/symbols/${name}-${weight}.png);${extra || ''}"></span>`;
}

// ---- devices: a current iPhone (393 x 852, Dynamic Island), the small one (iPhone SE, 375 x 667), the current iPhone turned
export const DEV = {
  i16: { w: 393, h: 852, top: 59, bottom: 34, left: 0, right: 0, kind: 'island', img: 'camera-portrait.png' },
  se: { w: 375, h: 667, top: 20, bottom: 0, left: 0, right: 0, kind: 'se', img: 'camera-se.png' },
  land: { w: 852, h: 393, top: 0, bottom: 21, left: 59, right: 59, kind: 'land', img: 'camera-landscape.png' },
};
function statusBar(d) {
  if (d.kind === 'land') return `<div class="abs" style="left:8px;top:${(d.h - 124) / 2}px;width:36px;height:124px;background:#000;border-radius:18px;z-index:45"></div>`;
  const icons = (x, y) => `<div class="abs row" style="right:${x}px;top:${y}px;gap:6px;align-items:center;z-index:45">${sym('cellularbars', 13, '#fff')}${sym('wifi', 13, '#fff')}${sym('battery.100', 13, '#fff', 'regular')}</div>`;
  if (d.kind === 'se') return `<div class="abs" style="left:0;top:3px;width:${d.w}px;text-align:center;z-index:45;${sys(600, 12, '#fff')}">9:41 AM</div>${icons(8, 4)}`;
  return `<div class="abs" style="left:50px;top:18px;z-index:45;${sys(600, 17, '#fff')}">9:41</div>
    <div class="abs" style="left:${(d.w - 124) / 2}px;top:11px;width:124px;height:36px;background:#000;border-radius:18px;z-index:45"></div>${icons(28, 23)}`;
}
const home = d => d.bottom ? `<div class="abs" style="left:${(d.w - (d.kind === 'land' ? 220 : 134)) / 2}px;top:${d.h - (d.kind === 'land' ? 9 : 13)}px;width:${d.kind === 'land' ? 220 : 134}px;height:5px;border-radius:3px;background:#fff;z-index:45"></div>` : '';
export const ann = (x, y, t, w) => `<div class="ann abs" style="left:${x}px;top:${y}px;${w ? 'width:' + w + 'px;' : ''}">${t}</div>`;
export const badge = (x, y, n) => `<div class="badge abs" style="left:${x}px;top:${y}px">${n}</div>`;

// ---- geometry of the Full take record screen (camera-tools spec 4: the stack under the knob is 296 pt, ending at the safe area, or 8 above the edge on the SE)
export function geo(d) {
  if (d.kind === 'land') return { land: true };
  const B = d.h - d.bottom - Math.max(0, 8 - d.bottom);
  const knob = { x: (d.w - 88) / 2, y: B - 296, w: 88, h: 120 };            // ThumbKnob.touchSize, the frame the tutorial gets
  const drawn = { x: (d.w - 72) / 2, y: B - 288, w: 72, h: 104 };            // ThumbKnob.size
  const boxW = Math.round(d.w * 0.61);
  return { B, knob, drawn, band: B - 172, row: B - 164, rec: B - 100, box: { x: d.w - 16 - boxW, y: d.top + 84, w: boxW, h: 154 }, chromeY: d.top + 16 };
}
const disc = (x, y, inner, face) => `<div class="abs center" style="left:${x}px;top:${y}px;width:44px;height:44px;border-radius:22px;background:${face || 'rgba(0,0,0,0.35)'}">${inner}</div>`;
const SCRIPT = 'Hi, my name is Tim. This is my first video in English. I feel a little nervous, and that is okay.';
function scriptBox(b) {
  return `<div class="abs" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;border:1px solid rgba(255,255,255,0.45);border-radius:12px;overflow:hidden">
    <div style="padding:30px 12px 0 14px;${sys(400, 32, '#fff', 'line-height:1.02;letter-spacing:-0.2px')}">${SCRIPT}</div></div>
    <div class="abs center" style="left:${b.x - 14}px;top:${b.y + b.h - 14}px;width:28px;height:28px;border-radius:14px;background:#fff">
      <svg width="14" height="14" viewBox="0 0 14 14"><path d="M8.5 2.5h3v3M11.5 2.5 7.8 6.2M5.5 11.5h-3v-3M2.5 11.5l3.7-3.7" stroke="#111" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
}
export function knobFace(r) {
  return `<div class="abs col" style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px;border-radius:${r.w / 2}px;background:rgba(0,0,0,0.45);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,0.7);align-items:center;justify-content:space-between;padding:14px 0">
    ${sym('chevron.up', 16, '#fff')}${sym('arrowtriangle.right.fill', 12, '#fff', 'regular')}${sym('chevron.down', 16, '#fff')}</div>`;
}
const moreDots = () => `<svg width="24" height="16" viewBox="0 0 24 16">${[0, 1, 2].map(i => [0, 1].map(j => `<circle cx="${3.5 + i * 8.5}" cy="${3.5 + j * 9}" r="3" fill="#fff"/>`).join('')).join('')}</svg>`;
function tile(icon, label, w) {
  return `<div class="col center" style="width:${w}px;height:56px;gap:5px"><div class="center" style="height:24px">${icon}</div><span style="font-family:'Plus Jakarta Sans';font-weight:500;font-size:13px;color:#fff">${label}</span></div>`;
}
function recordButton(cx, y) {
  return `<div class="abs center" style="left:${cx - 36}px;top:${y}px;width:72px;height:72px;border-radius:36px;background:${C.camBg};box-shadow:0 1px 4px rgba(0,0,0,0.3)">
    <div class="center" style="width:72px;height:72px;border-radius:36px;box-shadow:inset 0 0 0 2px #434343"><div style="width:62px;height:62px;border-radius:31px;background:${C.rec}"></div></div></div>`;
}
// The Full take record screen in `ready`, Darkness at its default 60%, Thumb scroll on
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
  return `${pic}${scriptBox(g.box)}
    ${disc(16, g.chromeY, sym('xmark', 18, '#fff'))}${disc(d.w - 60, g.chromeY, sym('mic.fill', 20, C.mint, 'regular'))}
    ${knobFace(g.drawn)}
    <div class="abs" style="left:0;top:${g.band}px;width:${d.w}px;height:${d.h - g.band}px;background:rgba(26,26,26,0.85)"></div>
    <div class="abs row" style="left:16px;top:${g.row}px;width:${d.w - 32}px">${tiles}</div>
    ${recordButton(d.w / 2, g.rec)}${disc(d.w / 2 - 36 - 32 - 44, g.rec + 14, sym('arrow.triangle.2.circlepath', 20, '#fff', 'medium'), C.camBg)}
    ${o.thumbThumbOnly ? '' : ''}${statusBar(d)}${home(d)}`;
}

// ---- the scrim: black at `a` over the whole screen, an even-odd hole at the knob's frame on step 2 (corner = half the width, as Scrim does)
function rr(r) {
  const k = Math.min(r.w, r.h) / 2;
  return `M${r.x + k},${r.y}H${r.x + r.w - k}A${k},${k} 0 0 1 ${r.x + r.w},${r.y + k}V${r.y + r.h - k}A${k},${k} 0 0 1 ${r.x + r.w - k},${r.y + r.h}H${r.x + k}A${k},${k} 0 0 1 ${r.x},${r.y + r.h - k}V${r.y + k}A${k},${k} 0 0 1 ${r.x + k},${r.y}Z`;
}
export function scrim(d, a, hole) {
  return `<svg class="abs" style="left:0;top:0;z-index:20" width="${d.w}" height="${d.h}"><path fill-rule="evenodd" fill="rgba(0,0,0,${a})" d="M0,0H${d.w}V${d.h}H0Z${hole ? rr(hole) : ''}"/></svg>`;
}

// ---- the drawings: a head in profile looking at the phone; the wedge is the angle between the lens and the line on the marker,
// which is how far the eyes move to read. Close: a wide grey wedge. Arm's length: a narrow saffron one.
export function distanceDrawing(far, h) {
  const px0 = far ? 100 : 40;                      // the phone's left edge
  const eye = [23, 35], lens = [px0 + 9, 15], text = [px0 + 5, 29];
  const wedge = far ? `fill="rgba(240,180,73,0.32)" stroke="${C.acc}"` : `fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.55)"`;
  const arm = far ? `<path d="M20 70 C 40 66, 70 60, ${px0 + 2} 52" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="5" stroke-linecap="round"/>`
    : `<path d="M20 70 C 26 70, 32 66, ${px0 + 2} 52" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="5" stroke-linecap="round"/>`;
  const lines = [0, 1, 2].map(i => i === 0
    ? `<path d="M${px0 + 3} ${text[1] - 2.2}l3 2.2l-3 2.2z" fill="${C.acc}"/><rect x="${px0 + 7}" y="${text[1] - 0.9}" width="9" height="1.8" rx="0.9" fill="#fff"/>`
    : `<rect x="${px0 + 4}" y="${text[1] + 5 * i - 0.9}" width="12" height="1.8" rx="0.9" fill="rgba(255,255,255,0.45)"/>`).join('');
  return `<svg viewBox="0 0 124 76" width="100%" height="${h}" preserveAspectRatio="xMidYMid meet" style="display:block">
    <path d="M6 76 C 6 62, 14 56, 24 56 C 34 56, 40 62, 40 76 Z" fill="rgba(255,255,255,0.22)"/>
    <path d="M23 18 C 13 18, 8 26, 8 34 C 8 42, 12 48, 20 50 L 26 50 C 29 50, 30 47, 30 45 L 32 45 C 33 45, 34 44, 33.5 42.5 L 33 40 L 35 38.5 C 35.6 38, 35.4 37.2, 34.8 36.8 L 32.5 33 C 32.5 24, 30 18, 23 18 Z" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.8)" stroke-width="1.4"/>
    ${arm}
    <path d="M${eye[0]} ${eye[1]} L${lens[0]} ${lens[1]} L${text[0]} ${text[1]} Z" ${wedge} stroke-width="1.2" stroke-linejoin="round"/>
    <circle cx="${eye[0]}" cy="${eye[1]}" r="2.3" fill="#fff"/>
    <rect x="${px0}" y="9" width="20" height="44" rx="4" fill="#111" stroke="#fff" stroke-width="1.8"/>
    <circle cx="${lens[0] + 1}" cy="${lens[1]}" r="1.9" fill="${far ? C.acc : '#fff'}"/>
    ${lines}
  </svg>`;
}

// ---- the tips card
const COPY = {
  distance: {
    topic: 'GOOD DISTANCE', title: 'Hold your phone with your arm straight',
    bad: ['Too close', 'Your eyes move down to read'], good: ['Arm straight', 'Your eyes don’t move much'],
    body: 'When the phone is farther away, your eyes move less. Viewers see you talking, not reading.',
  },
  thumb: {
    topic: 'THUMB SCROLL', title: 'Move the script with your thumb',
    steps: [['hand.raised', 'Touch and hold the knob to stop the scroll.'], ['arrow.up', 'Slide up to read ahead.'],
      ['arrow.down', 'Slide down to go back a few lines.'], ['play.fill', 'Let go, and the scroll carries on from there.']],
    note: 'It works while you record too, and nothing vibrates.', hint: 'Or try it on the knob now',
  },
};
export { COPY };
function eyebrow(topic, index, total) {
  const step = total > 1 ? `<span style="${ty('captionMedium', C.t2)}">${index} of ${total}</span>` : '';
  return `<div class="row" style="justify-content:space-between;align-items:baseline;flex-wrap:wrap;column-gap:12px">
    <span style="${ty('caption', C.acc, 'letter-spacing:0.8px')}">${topic}</span>${step}</div>`;
}
function panel(good, words, h, stacked) {
  const face = good ? `background:rgba(240,180,73,0.12);box-shadow:inset 0 0 0 1.5px rgba(240,180,73,0.7)` : `box-shadow:inset 0 0 0 1px ${C.line}`;
  const icon = good ? sym('checkmark.circle', px('footnote') + 1, C.acc) : sym('xmark.circle', px('footnote') + 1, C.t2);
  return `<div class="col" style="flex:1 1 0;min-width:0;padding:10px;gap:8px;border-radius:${RAD}px;${face}">
    <div style="height:${h}px">${distanceDrawing(good, h)}</div>
    <div class="col" style="gap:2px"><div class="row" style="gap:5px;align-items:center">${icon}<span style="${ty('footnoteBold', C.t1)}">${words[0]}</span></div>
    <span style="${ty('captionMedium', C.t2)}">${words[1]}</span></div></div>`;
}
function distanceBody(o) {
  const c = COPY.distance, h = o.compact ? 56 : 72, gap = o.compact ? 10 : 14;
  const panels = ax() ? `<div class="col" style="gap:8px">${panel(false, c.bad, h)}${panel(true, c.good, h)}</div>`
    : `<div class="row" style="gap:8px">${panel(false, c.bad, h)}${panel(true, c.good, h)}</div>`;
  if (o.land) {
    return `<div class="row" style="gap:20px;align-items:flex-start"><div class="col" style="flex:1 1 0;gap:10px">${eyebrow(c.topic, o.index, o.total)}
      <div style="${ty('headline', C.t1)}">${c.title}</div><div style="${ty('subheadlineMedium', C.t2)}">${c.body}</div></div>
      <div class="row" style="flex:1.25 1 0;gap:8px">${panel(false, c.bad, 64)}${panel(true, c.good, 64)}</div></div>`;
  }
  return `<div class="col" style="gap:${gap}px">${eyebrow(c.topic, o.index, o.total)}
    <div style="${ty('headline', C.t1)};margin-top:-2px">${c.title}</div>${panels}
    <div style="${ty('subheadlineMedium', C.t2)}">${c.body}</div></div>`;
}
function thumbBody(o) {
  const c = COPY.thumb, roomy = !o.compact;
  const step = ([s, t]) => `<div class="row" style="gap:12px;align-items:center"><div class="center" style="flex:none;width:30px;height:30px;border-radius:15px;background:${C.ctl}">${sym(s, 14, C.acc)}</div>
    <span style="${ty('subheadlineMedium', C.t2)}">${t}</span></div>`;
  return `<div class="col" style="gap:${roomy ? 14 : 10}px">${eyebrow(c.topic, o.index, o.total)}
    <div style="${ty('headline', C.t1)};margin-top:-2px">${c.title}</div>
    <div class="col" style="gap:${roomy ? 12 : 6}px">${(o.short ? c.steps.slice(3) : c.steps).map(step).join('')}</div>
    ${o.noNote || o.short ? '' : `<div style="${ty('captionMedium', C.t2)}">${c.note}</div>`}
    <div class="row" style="gap:6px;align-items:center">${sym('arrow.down', px('footnote'), C.acc)}<span style="${ty('footnoteStrong', C.t2)}">${c.hint}</span></div></div>`;
}
function button(label) {
  const pad = ax() ? 'padding:8px 16px' : 'padding:0 16px';
  return `<div class="center" style="min-height:44px;${pad};border-radius:${RAD}px;background:${C.acc};text-align:center;${ty('subheadlineBold', C.ink)}">${label}</div>`;
}
// o: { step: 'distance'|'thumb', index, total, x, top, w, maxH, scroll (pt), compact, noNote, land }
export function card(o) {
  const body = o.step === 'distance' ? distanceBody(o) : thumbBody(o);
  const label = o.index < o.total ? 'Next' : 'Got it';
  return `<div id="card" class="abs col" style="left:${o.x}px;top:${o.top}px;width:${o.w}px;max-height:${o.maxH}px;z-index:30;background:${C.camBg};border-radius:${RAD}px;box-shadow:inset 0 0 0 1px ${C.line}">
    <div class="cscroll" style="position:relative;flex:1 1 auto;min-height:0;overflow:hidden;border-radius:${RAD}px ${RAD}px 0 0">
      <div class="cinner" style="padding:20px 20px 2px;transform:translateY(-${o.scroll || 0}px)">${body}</div>
      <div class="cind abs" style="display:none;right:3px;width:3px;border-radius:2px;background:rgba(255,255,255,0.45)"></div></div>
    <div class="cfoot" style="flex:none;padding:16px 20px 20px">${button(label)}</div></div>`;
}
// The card's frame on the screen: 12 under the top inset (Close and the microphone are under the scrim, so the card need not clear them), 24 at the sides up to 360 wide;
// step 1 ends 24 above the bottom inset, step 2 ends 52 above the knob (room for "Hold to stop the scroll").
export function cardFrame(d, step) {
  const w = Math.min(360, d.w - 48), x = (d.w - w) / 2, top = Math.max(d.top, 20) + 12;
  const g = geo(d);
  const bottom = step === 'thumb' ? g.knob.y - 52 : d.h - d.bottom - 24;
  return { x, top, w, maxH: bottom - top };
}

// ---- the marks round the knob (ThumbTutorial.marks as built, in accent; capped at xxxLarge so they keep their places)
export function marks(d, thumbY, reduceMotion) {
  const k = geo(d).knob, was = getZ(); if (was === 'AX5') setZ('XXXL');
  const midX = k.x + k.w / 2, midY = k.y + k.h / 2;
  const side = (title, detail, s, right, cx) => `<div class="abs col" style="left:${cx - 70}px;top:${midY - 4 - 22}px;width:140px;height:44px;justify-content:center;align-items:${right ? 'flex-end' : 'flex-start'};gap:2px;z-index:31">
    <div class="row" style="gap:5px;align-items:center">${sym(s, px('subheadline') - 2, C.acc)}<span style="${ty('subheadlineBold', C.t1, 'white-space:nowrap')}">${title}</span></div>
    <span style="${ty('captionMedium', C.t2, 'white-space:nowrap')}">${detail}</span></div>`;
  const pill = `<div class="abs" style="left:${midX}px;top:${k.y - 24}px;transform:translate(-50%,-50%);z-index:31">
    <div class="row" style="gap:5px;align-items:center;padding:0 10px;height:${Math.max(25, px('captionStrong') + 13)}px;border-radius:20px;background:rgba(255,255,255,0.1);white-space:nowrap">${sym('hand.raised', px('captionStrong'), C.acc)}<span style="${ty('captionStrong', C.t1)}">Hold to stop the scroll</span></div></div>`;
  const ring = `<div class="abs" style="left:${k.x}px;top:${k.y}px;width:${k.w}px;height:${k.h}px;border-radius:${k.w / 2}px;box-shadow:inset 0 0 0 2px ${C.acc};z-index:31"></div>`;
  const thumb = reduceMotion ? '' : `<div class="abs" style="left:${midX - 24}px;top:${midY + 10 + thumbY - 24}px;width:48px;height:48px;border-radius:24px;background:rgba(255,255,255,0.3);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,0.8);z-index:32"></div>`;
  const out = `${ring}${pill}${side('Slide up', 'to read ahead', 'arrow.up', true, k.x - 78)}${side('Slide down', 'to go back', 'arrow.down', false, k.x + k.w + 78)}${thumb}`;
  setZ(was); return out;
}

// ---- a whole phone: the record screen, the scrim, the card and (step 2) the marks
// o: { step, index, total, alpha, scroll, compact, noNote, thumbY, reduceMotion, z }
export function phone(d, o) {
  setZ(o.z || 'L');
  const land = d.kind === 'land';
  let f;
  if (land) {
    const w = Math.min(560, d.w - d.left - d.right - 48);
    f = { x: d.left + (d.w - d.left - d.right - w) / 2, w, top: 16, maxH: d.h - d.bottom - 32, center: true };
  } else f = cardFrame(d, o.step);
  const hole = o.step === 'thumb' ? geo(d).knob : null;
  const c = card(Object.assign({}, o, f, { land }));
  const wrap = land ? `<div class="abs center" style="left:0;top:16px;width:${d.w}px;height:${d.h - d.bottom - 32}px;z-index:30">${c.replace('class="abs col"', 'class="col"').replace(/left:[0-9.]+px;top:[0-9.]+px;/, '')}</div>` : c;
  const out = `<div class="phone" style="width:${d.w}px;height:${d.h}px">${recordScreen(d)}${scrim(d, o.alpha == null ? SCRIM_NEW : o.alpha, hole)}
    ${wrap}${hole ? marks(d, o.thumbY == null ? -30 : o.thumbY, o.reduceMotion) : ''}${o.extra || ''}</div>`;
  setZ('L'); return out;
}
