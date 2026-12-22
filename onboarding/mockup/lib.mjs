// lib.mjs - slice 12c (onboarding): tokens, the app's type scale with its Dynamic Type sizes, the real SF Symbols (rendered by symbols.swift),
// the three drawings and the page frame, as HTML strings. 1 CSS px = 1 pt; build.mjs renders at 3x.
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- tokens (sayfie-app/Sayfie/Assets.xcassets)
export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', accD: '#D0913A', ink: '#2E2008', rec: '#E1573A', ann: '#5AC8FA',
};
export const RAD = 8, RMARK = 4, RPIC = 6;

// ---- type (Theme+Type.swift): family, weight, size at Large, the iOS text style it scales with
const TSTY = {
  largeTitle: ['br', 700, 34, 'largeTitle'], title: ['br', 700, 28, 'title1'], headline: ['br', 600, 20, 'title3'],
  body: ['jk', 400, 17, 'body'], bodyStrong: ['jk', 600, 17, 'body'], button: ['jk', 700, 17, 'body'],
  subheadlineMedium: ['jk', 500, 15, 'subhead'], subheadline: ['jk', 600, 15, 'subhead'], captionStrong: ['jk', 600, 12, 'caption1'],
};
const UIS = {
  L: { largeTitle: 34, title1: 28, title3: 20, body: 17, subhead: 15, caption1: 12 },
  AX5: { largeTitle: 60, title1: 58, title3: 55, body: 53, subhead: 49, caption1: 43 },
};
let SZ = 'L';
export const setZ = z => { SZ = z; };
export const ax = () => SZ !== 'L';
export function px(name) { const t = TSTY[name]; return Math.round(t[2] * UIS[SZ][t[3]] / UIS.L[t[3]] * 2) / 2; }
export function lh(name) { return TSTY[name][0] === 'br' ? 1.2 : (SZ === 'L' ? 1.3 : 1.22); }
export function ty(name, color, extra) {
  const t = TSTY[name];
  const fam = t[0] === 'br' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'";
  return `font-family:${fam};font-weight:${t[1]};font-size:${px(name)}px;line-height:${lh(name)};font-variation-settings:'opsz' ${t[2]};color:${color || C.t1};${extra || ''}`;
}
export const sys = (w, s, color, extra) => `font-family:-apple-system,'SF Pro Text',system-ui;font-weight:${w};font-size:${s}px;line-height:1.25;color:${color};${extra || ''}`;
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// ---- SF Symbols: real glyphs rendered at 128 pt by symbols.swift, used as a mask so any token can colour them; sized by point size
const MAN = JSON.parse(fs.readFileSync(path.join(HERE, 'assets/symbols/symbols.json'), 'utf8'));
export function sym(name, pt, color, weight, extra) {
  weight = weight || 'semibold';
  const m = MAN.find(x => x.name === name && x.weight === weight);
  if (!m) throw new Error('symbol not rendered: ' + name + ' ' + weight);
  const w = (m.w / 128 * pt).toFixed(1), h = (m.h / 128 * pt).toFixed(1);
  const url = `assets/symbols/${name}-${weight}.png`;
  return `<span class="sym" title="${name}" style="width:${w}px;height:${h}px;background:${color};-webkit-mask-image:url(${url});${extra || ''}"></span>`;
}

// ---- device frames
export const DEV = {
  xr: { w: 414, h: 896, top: 44, bottom: 34, left: 0, right: 0, notch: 'notch' },
  modern: { w: 402, h: 874, top: 62, bottom: 34, left: 0, right: 0, notch: 'island' },
  se: { w: 375, h: 667, top: 20, bottom: 0, left: 0, right: 0, notch: 'none' },
  xrLand: { w: 896, h: 414, top: 0, bottom: 21, left: 48, right: 48, notch: 'land' },
};
export function statusBar(d) {
  if (d.notch === 'land') return '';
  const icons = (x, y) => `<div class="abs row" style="right:${x}px;top:${y}px;gap:6px;align-items:center">${sym('cellularbars', 13, '#fff')}${sym('wifi', 13, '#fff')}${sym('battery.100', 13, '#fff', 'regular')}</div>`;
  if (d.notch === 'notch') return `<div class="abs" style="left:37px;top:14px;${sys(600, 17, '#fff')}">9:41</div>
    <div class="abs" style="left:103px;top:-1px;width:208px;height:31px;background:#000;border-radius:0 0 20px 20px"></div>${icons(30, 19)}`;
  if (d.notch === 'island') return `<div class="abs" style="left:52px;top:19px;${sys(600, 17, '#fff')}">9:41</div>
    <div class="abs" style="left:${(d.w - 124) / 2}px;top:11px;width:124px;height:36px;background:#000;border-radius:18px"></div>${icons(30, 23)}`;
  return `<div class="abs" style="left:0;top:0;width:${d.w}px;height:20px;${sys(600, 12, '#fff', 'text-align:center;line-height:20px')}">9:41</div>${icons(8, 4)}`;
}
export const home = d => d.bottom ? `<div class="abs" style="left:${(d.w - (d.notch === 'land' ? 220 : 134)) / 2}px;top:${d.h - 13}px;width:${d.notch === 'land' ? 220 : 134}px;height:5px;border-radius:3px;background:#fff"></div>` : '';
export const ann = (x, y, t, w) => `<div class="ann abs" style="left:${x}px;top:${y}px;${w ? 'width:' + w + 'px;' : ''}">${t}</div>`;

// ---- the copy (ux.md 3.2 with Gilfoyle's calls: page 1 line 3 without music, page 2 line 3 is PRV-1's promise)
export const PROMISE = 'Your voice, your videos and your scripts stay on your phone. No account. No tracking.';
export const PAGES = [
  { title: 'Making videos has never been easier.', lines: [
    ['text.viewfinder', 'Your script sits right under the camera, so you look at your viewers.'],
    ['gauge.with.dots.needle.33percent', 'It moves at your speed and waits when you stop talking.'],
    ['scissors', 'Trim your video and add captions.']] },
  { title: 'Practise speaking on camera, with nobody listening.', lines: [
    ['headphones', 'Hear your script read out loud, then say it back.'],
    ['film', 'Record one sentence at a time. Sayfie joins them into one video.'],
    ['lock', PROMISE]] },
  { title: 'Share it with the world.', lines: [
    ['square.and.arrow.up', 'Save it to Photos, or share it anywhere.'],
    ['captions.bubble', 'Captions help people follow, even with the sound off.'],
    ['calendar', "Show your Day 1 video next to today's."]] },
];

// ---- the drawings: one 374 x 300 composition each, scaled as one piece into the band (never re-laid out)
const P = (x, y, w, h, css) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${css || ''}"></div>`;
const at = (x, y, inner, css) => `<div class="abs" style="left:${x}px;top:${y}px;${css || ''}">${inner}</div>`;
const ROOM = 'linear-gradient(180deg,#30281B 0%,#1C170F 62%,#120F0A 100%)';
// the friendly figure: a saffron round face (ink eyes and smile) over white-16% shoulders
function figure(cx, cy, r) {
  const sh = `<div class="abs" style="left:${cx - r * 1.75}px;top:${cy + r * 0.82}px;width:${r * 3.5}px;height:${r * 2.4}px;border-radius:${r * 1.75}px ${r * 1.75}px 0 0;background:rgba(255,255,255,0.16)"></div>`;
  const face = `<div class="abs" style="left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:${C.acc}"></div>`;
  const e = r * 0.13;
  const eyes = [-1, 1].map(s => `<div class="abs" style="left:${cx + s * r * 0.36 - e}px;top:${cy - r * 0.22 - e}px;width:${2 * e}px;height:${2 * e}px;border-radius:50%;background:${C.ink}"></div>`).join('');
  const smile = `<svg class="abs" style="left:${cx - r * 0.42}px;top:${cy + r * 0.12}px" width="${r * 0.84}" height="${r * 0.42}" viewBox="0 0 84 42"><path d="M8 8 Q42 44 76 8" fill="none" stroke="${C.ink}" stroke-width="${Math.max(7, 9)}" stroke-linecap="round"/></svg>`;
  return sh + face + eyes + smile;
}
// a phone body: black, a white-22% edge, its camera at the top
function phone(x, y, w, h, inner, o) {
  o = o || {};
  const cam = o.cam === false ? '' : P(x + w / 2 - 18, y + 9, 36, 10, `border-radius:5px;background:#000;box-shadow:0 0 0 1px rgba(255,255,255,0.10)`) + P(x + w / 2 + 8, y + 11.5, 5, 5, 'border-radius:50%;background:#2A3340');
  return `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${o.r || 24}px;background:#000;box-shadow:0 0 0 2px rgba(255,255,255,0.22), 0 10px 28px rgba(0,0,0,0.55);overflow:hidden">
    <div class="abs" style="left:5px;top:5px;right:5px;bottom:5px;border-radius:${(o.r || 24) - 5}px;overflow:hidden;background:${ROOM}">${inner}</div></div>${cam}`;
}
const tile = (x, y, s, name, color) => at(x, y, `<div class="center" style="width:${s}px;height:${s}px;border-radius:${RAD}px;background:${C.ctl}">${sym(name, s * 0.42, color || C.t1, 'medium')}</div>`);
const disc = (x, y, s, inner, bg) => at(x, y, `<div class="center" style="width:${s}px;height:${s}px;border-radius:50%;background:${bg || C.ctl}">${inner}</div>`);
const bar = (x, y, w, h, c) => P(x, y, w, h, `border-radius:${h / 2}px;background:${c}`);

// Drawing 1, making: a phone in recording, the script box under the camera (the current line bright, a pause mark: it waits), the speaker below;
// Speed beside it, Trim and Captions on the other side. No Music (not built).
export function drawMake() {
  const W = 140, H = 262, X = 117, Y = 19;
  const inner = `${figure(W / 2 - 5, 152, 30)}
    ${P(9, 24, W - 44, 62, `border-radius:${RAD}px;background:rgba(0,0,0,0.55);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.38)`)}
    ${bar(19, 38, 62, 6, '#fff')}${bar(19, 52, 72, 6, 'rgba(255,255,255,0.38)')}${bar(19, 66, 50, 6, 'rgba(255,255,255,0.38)')}
    ${disc(W - 47, 29, 24, sym('pause.fill', 10, C.ink, 'bold'), C.acc)}
    ${P(W / 2 - 5 - 19, H - 10 - 52, 38, 38, 'border-radius:50%;box-shadow:inset 0 0 0 3px rgba(255,255,255,0.85)')}${P(W / 2 - 5 - 13, H - 10 - 46, 26, 26, `border-radius:50%;background:${C.rec}`)}`;
  return phone(X, Y, W, H, inner) + tile(40, 96, 52, 'gauge.with.dots.needle.33percent')
    + tile(282, 70, 52, 'scissors') + tile(282, 138, 52, 'captions.bubble');
}
// Drawing 2, practising alone: the phone's voice says a sentence (a bubble of text bars), the user says it back (a saffron waveform bubble),
// Split take's sentence marks with the first one done, the lock on the phone. No audience.
export function drawPractise() {
  const wave = [10, 18, 28, 14, 24, 32, 18, 26, 12, 22, 30, 16, 20, 10].map(h => `<span style="width:4px;height:${h}px;border-radius:2px;background:${C.ink}"></span>`).join('');
  const marks = [0, 1, 2, 3, 4].map(i => i === 0 ? `<div class="center" style="width:22px;height:22px;border-radius:50%;background:${C.acc}">${sym('checkmark', 10, C.ink, 'bold')}</div>`
    : i === 1 ? `<div style="width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 2px ${C.acc}"></div>`
      : `<div style="width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1.5px ${C.t3}"></div>`).join('<div style="width:14px;height:2px;background:rgba(255,255,255,0.16);align-self:center"></div>');
  return disc(36, 58, 48, sym('speaker.wave.2.fill', 19, C.acc))
    + at(96, 40, `<div style="width:186px;height:66px;border-radius:18px 18px 18px 4px;background:${C.ctl};position:relative">${bar(18, 20, 136, 8, '#fff')}${bar(18, 38, 92, 8, 'rgba(255,255,255,0.55)')}</div>`)
    + at(92, 128, `<div class="row center" style="width:186px;height:66px;border-radius:18px 18px 4px 18px;background:${C.acc};gap:4px">${wave}</div>`)
    + disc(290, 146, 48, sym('mic.fill', 19, C.t1))
    + at(96, 233, `<div class="row" style="align-items:center">${marks}</div>`)
    + disc(294, 224, 40, sym('lock.iphone', 17, C.acc));
}
// Drawing 3, sharing: the finished video with one caption line, the app icon on the phone, Photos and Share going out, Day 1 and Day 30 side by side.
export function drawShare() {
  const W = 128, H = 236, X = 54, Y = 34;
  const inner = `${figure(W / 2 - 5, 104, 28)}${P(W / 2 - 5 - 44, H - 10 - 44, 88, 22, `border-radius:${RMARK}px;background:rgba(0,0,0,0.62)`)}${bar(W / 2 - 5 - 32, H - 10 - 36, 64, 6, '#fff')}`;
  const icon = at(X - 16, Y - 16, `<div style="width:44px;height:44px;border-radius:10px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,0.14),0 6px 16px rgba(0,0,0,0.6);background:url(assets/images/sayfie-icon-dark.svg) center/cover"></div>`);
  const dash = (x1, y1, x2, y2) => `<svg class="abs" style="left:0;top:0" width="374" height="300"><path d="M${x1} ${y1} L${x2} ${y2}" stroke="rgba(255,255,255,0.32)" stroke-width="2" stroke-dasharray="4 5" stroke-linecap="round" fill="none"/></svg>`;
  const frame = (x, label) => at(x, 172, `<div class="col" style="align-items:center;gap:6px"><div style="position:relative;width:52px;height:80px;border-radius:${RPIC}px;overflow:hidden;background:${ROOM};box-shadow:0 0 0 1px rgba(255,255,255,0.16)">${figure(26, 34, 12)}</div><span style="${ty('captionStrong', C.t2, 'font-size:12px;line-height:1.2;white-space:nowrap')}">${label}</span></div>`);
  return dash(X + W + 8, 96, 236, 74) + dash(X + W + 8, 120, 236, 136)
    + phone(X, Y, W, H, inner, { cam: true }) + icon
    + disc(240, 50, 48, sym('photo.on.rectangle', 19, C.t1, 'medium'))
    + disc(240, 112, 48, sym('square.and.arrow.up', 19, C.t1, 'medium'))
    + frame(232, 'Day 1') + frame(296, 'Day 30');
}
export const DRAW = [drawMake, drawPractise, drawShare];

// the band: camBg, radius 8, as wide as the column; the composition centred, scaled to the band's height (never above 1)
export function band(n, w, h) {
  const s = Math.min(1, h / 300, w / 374);
  return `<div style="position:relative;flex:none;width:${w}px;height:${h}px;border-radius:${RAD}px;background:${C.camBg};overflow:hidden" title="drawing ${n + 1}, hidden from VoiceOver">
   <div class="abs" style="left:${(w - 374 * s) / 2}px;top:${(h - 300 * s) / 2}px;width:374px;height:300px;transform:scale(${s});transform-origin:0 0">${DRAW[n]()}</div></div>`;
}

// ---- the page's parts
export function lines(list) {
  const A = ax();
  return `<div class="col" style="gap:14px">${list.map(([g, t]) => `<div class="row" style="gap:14px;align-items:flex-start">${A ? '' : `<div class="center" style="width:24px;height:${Math.round(px('body') * lh('body'))}px;flex:none">${sym(g, 17, C.acc)}</div>`}<span style="flex:1;${ty('body', C.t2)}">${esc(t)}</span></div>`).join('')}</div>`;
}
export function dots(cur) {
  return `<div class="row center" style="height:24px;gap:6px" title="Page ${cur + 1} of 3">${[0, 1, 2].map(i => `<span style="height:7px;width:${i === cur ? 20 : 7}px;border-radius:4px;background:${i === cur ? C.acc : C.t3}"></span>`).join('')}</div>`;
}
export function primary(label) {
  const A = ax();
  return `<div class="center" style="width:100%;min-height:52px;padding:${A ? '4px' : '0'} 16px;border-radius:${RAD}px;background:${C.acc};${ty('button', C.ink, 'text-align:center')}">${label}</div>`;
}

// one onboarding page. o: { dev, n, lineOverride, band, scrolled, notes }
export function page(o) {
  const d = DEV[o.dev]; const pg = Object.assign({}, PAGES[o.n]);
  if (o.lineOverride) pg.lines = pg.lines.map((l, i) => i === 2 ? [l[0], o.lineOverride] : l);
  const A = ax();
  if (o.dev === 'xrLand') return landscape(o, d, pg);
  const padB = d.bottom ? 8 : 16;
  const btnH = Math.max(52, Math.ceil(px('button') * lh('button')) + (A ? 8 : 0));
  const barH = 24 + 4 + btnH + padB;
  const barTop = d.h - d.bottom - barH;
  const scrollTop = d.top;
  const avail = barTop - scrollTop;
  const bandH = o.band || (A ? 140 : avail < 560 ? 180 : Math.min(300, Math.round(avail * 0.44)));
  const content = `<div class="col" style="padding:20px 20px 24px 20px">${band(o.n, d.w - 40, bandH)}
    <div style="margin-top:28px;${ty('title', C.t1)}">${esc(pg.title)}</div><div style="margin-top:20px">${lines(pg.lines)}</div></div>`;
  const scroll = `<div class="abs" id="scroll" style="left:0;top:${scrollTop}px;width:${d.w}px;height:${avail}px;overflow:hidden"><div id="inner" style="transform:translateY(${-(o.scrolled || 0)}px)">${content}</div></div>`;
  const bar = `<div class="abs col" id="bar" style="left:0;top:${barTop}px;width:${d.w}px;height:${barH + d.bottom}px;background:#000;padding:0 20px">
    ${dots(o.n)}<div style="height:4px"></div>${primary(o.n === 2 ? 'Try the sample script' : 'Next')}</div>`;
  return `<div id="screen" data-bar="${barTop}" data-scroll="${scrollTop}" style="position:relative;width:${d.w}px;height:${d.h}px;background:#000;overflow:hidden">
    ${scroll}${bar}<div class="abs" id="hair" style="left:0;top:${barTop}px;width:${d.w}px;height:0.5px;background:${C.line};display:none"></div>
    <div class="abs" id="ind" style="right:3px;width:3px;border-radius:2px;background:rgba(255,255,255,0.45);display:none"></div>
    ${statusBar(d)}${home(d)}${o.notes || ''}</div>`;
}
function landscape(o, d, pg) {
  const gapC = 28, colW = (d.w - d.left - d.right - gapC) / 2;
  const rx = d.left + colW + gapC; const topRow = 20; const padB = 8;
  const barH = 24 + 4 + 52 + padB; const barTop = d.h - d.bottom - barH;
  const bandTop = topRow + 8, bandH = d.h - d.bottom - padB - bandTop;
  const content = `<div class="col" style="padding:8px 0 24px 0"><div style="${ty('title', C.t1)}">${esc(pg.title)}</div><div style="margin-top:20px">${lines(pg.lines)}</div></div>`;
  return `<div id="screen" data-bar="${barTop}" data-scroll="${topRow}" style="position:relative;width:${d.w}px;height:${d.h}px;background:#000;overflow:hidden">
    <div class="abs" style="left:${d.left}px;top:${bandTop}px">${band(o.n, colW, bandH)}</div>
    <div class="abs" id="scroll" style="left:${rx}px;top:${topRow}px;width:${colW}px;height:${barTop - topRow}px;overflow:hidden"><div id="inner">${content}</div></div>
    <div class="abs col" id="bar" style="left:${rx}px;top:${barTop}px;width:${colW}px;height:${barH}px;background:#000">${dots(o.n)}<div style="height:4px"></div>${primary(o.n === 2 ? 'Try the sample script' : 'Next')}</div>
    <div class="abs" id="hair" style="left:${rx}px;top:${barTop}px;width:${colW}px;height:0.5px;background:${C.line};display:none"></div>
    <div class="abs" id="ind" style="left:${rx + colW + 4}px;width:3px;border-radius:2px;background:rgba(255,255,255,0.45);display:none"></div>
    ${home(d)}${o.notes || ''}</div>`;
}

// ---- Projects, empty (record 0067 as built: design/select-delete 09a, the gear from 12a), and the system alert (iOS 18 dark)
export function projectsEmpty(over) {
  const d = DEV.xr;
  const tileEl = `<div class="center" style="width:44px;height:44px;border-radius:${RAD}px;background:${C.ctl}">${sym('text.document', 22, C.acc, 'medium')}</div>`;
  return `<div id="screen" style="position:relative;width:414px;height:896px;background:#000;overflow:hidden">
   <div class="abs center" style="left:352px;top:44px;width:44px;height:44px">${sym('gearshape', 22, C.acc, 'regular')}</div>
   <div class="abs" style="left:20px;top:93px;${ty('largeTitle', C.t1)}">Projects</div>
   <div class="abs col" style="left:20px;top:154px;width:374px">${tileEl}<div style="margin-top:16px;${ty('headline', C.t1)}">No projects yet</div><div style="margin-top:6px;${ty('subheadlineMedium', C.t2)}">Tap New script to write or paste what you want to say.</div></div>
   <div class="abs row" style="right:20px;top:802px;height:52px;padding:0 20px;gap:8px;align-items:center;background:${C.acc};border-radius:${RAD}px;box-shadow:0 4px 16px rgba(0,0,0,0.5)">${sym('plus', 20, C.ink)}<span style="${ty('button', C.ink)}">New script</span></div>
   ${statusBar(d)}${home(d)}${over || ''}</div>`;
}
export function alertOne(title, msg, button) {
  return `<div class="abs" style="left:0;top:0;width:414px;height:896px;background:rgba(0,0,0,0.45)"></div>
  <div class="abs col" style="left:72px;top:372px;width:270px;background:rgba(44,44,46,0.97);border-radius:14px;overflow:hidden">
   <div class="col" style="padding:19px 16px 18px;gap:3px;text-align:center"><span style="${sys(600, 17, '#fff')}">${title}</span><span style="${sys(400, 13, '#fff')}">${msg}</span></div>
   <div style="height:0.5px;background:rgba(255,255,255,0.15)"></div>
   <div class="center" style="height:44px;${sys(400, 17, C.acc)}">${button}</div></div>`;
}
