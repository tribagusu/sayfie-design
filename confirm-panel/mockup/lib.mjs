// lib.mjs - the confirm panel: tokens, the app's type scale with its Dynamic Type sizes, the real SF Symbols (rendered by symbols.swift),
// the pages behind (Projects, Takes, Takes in Select mode, Takes with Day 1), and the panel family (ConfirmPanel, the Record panel). 1 CSS px = 1 pt; build.mjs renders at 3x.
// Base helpers copied from design/onboarding/mockup/lib.mjs.
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- tokens (sayfie-app/Sayfie/Assets.xcassets)
export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', accD: '#D0913A', ink: '#2E2008', rec: '#E1573A',
  scrim: 'rgba(0,0,0,0.55)', ann: '#5AC8FA',
};
export const RAD = 8, RMARK = 4, RPIC = 6;

// ---- type (Theme+Type.swift): family, weight, size at Large, the iOS text style it scales with
const TSTY = {
  largeTitle: ['br', 700, 34, 'largeTitle'], title: ['br', 700, 28, 'title1'], headline: ['br', 600, 20, 'title3'],
  bar: ['br', 600, 18, 'headline'], barCompact: ['br', 600, 16, 'callout'],
  body: ['jk', 400, 17, 'body'], bodyStrong: ['jk', 600, 17, 'body'], button: ['jk', 700, 17, 'body'],
  subheadline: ['jk', 600, 15, 'subhead'], subheadlineMedium: ['jk', 500, 15, 'subhead'], subheadlineBold: ['jk', 700, 15, 'subhead'],
  row: ['jk', 500, 14, 'callout'], rowBold: ['jk', 700, 14, 'callout'],
  captionMedium: ['jk', 500, 12, 'caption1'], captionStrong: ['jk', 600, 12, 'caption1'],
};
const UIS = {
  L: { largeTitle: 34, title1: 28, title3: 20, headline: 17, body: 17, callout: 16, subhead: 15, caption1: 12 },
  AX5: { largeTitle: 60, title1: 58, title3: 55, headline: 53, body: 53, callout: 51, subhead: 49, caption1: 43 },
};
let SZ = 'L';
export const setZ = z => { SZ = z; };
export const ax = () => SZ !== 'L';
export function px(name, z) { const t = TSTY[name]; z = z || SZ; return Math.round(t[2] * UIS[z][t[3]] / UIS.L[t[3]] * 2) / 2; }
export function lh(name) { return TSTY[name][0] === 'br' ? 1.2 : (SZ === 'L' ? 1.3 : 1.22); }
// the page behind always renders at Large unless told otherwise (o.z), so an AX5 export only changes what the brief asks about
export function ty(name, color, extra, z) {
  const t = TSTY[name]; const was = SZ; if (z) SZ = z;
  const fam = t[0] === 'br' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'";
  const s = `font-family:${fam};font-weight:${t[1]};font-size:${px(name)}px;line-height:${lh(name)};font-variation-settings:'opsz' ${t[2]};color:${color || C.t1};${extra || ''}`;
  SZ = was; return s;
}
export const sys = (w, s, color, extra) => `font-family:-apple-system,'SF Pro Text',system-ui;font-weight:${w};font-size:${s}px;line-height:1.25;color:${color};${extra || ''}`;
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// ---- SF Symbols: real glyphs rendered at 128 pt by symbols.swift, used as a mask so any token can colour them; sized by point size
const MAN = JSON.parse(fs.readFileSync(path.join(HERE, 'assets/symbols/symbols.json'), 'utf8'));
export function sym(name, pt, color, weight, extra) {
  weight = weight || 'semibold';
  const m = MAN.find(x => x.name === name && x.weight === weight);
  if (!m) throw new Error('symbol not rendered: ' + name + ' ' + weight);
  const w = (m.w / 128 * pt).toFixed(1), h = (m.h / 128 * pt).toFixed(1);
  return `<span class="sym" title="${name}" style="width:${w}px;height:${h}px;background:${color};-webkit-mask-image:url(assets/symbols/${name}-${weight}.png);${extra || ''}"></span>`;
}
const IMG = n => `assets/images/${n}`;

// ---- device frames
export const DEV = {
  xr: { w: 414, h: 896, top: 44, bottom: 34, left: 0, right: 0, notch: 'notch' },
  modern: { w: 402, h: 874, top: 62, bottom: 34, left: 0, right: 0, notch: 'island' },
  xrLand: { w: 896, h: 414, top: 0, bottom: 21, left: 48, right: 48, notch: 'land' },
};
export function statusBar(d) {
  if (d.notch === 'land') return '';
  const icons = (x, y) => `<div class="abs row" style="right:${x}px;top:${y}px;gap:6px;align-items:center">${sym('cellularbars', 13, '#fff')}${sym('wifi', 13, '#fff')}${sym('battery.100', 13, '#fff', 'regular')}</div>`;
  if (d.notch === 'notch') return `<div class="abs" style="left:37px;top:14px;${sys(600, 17, '#fff')}">9:41</div>
    <div class="abs" style="left:103px;top:-1px;width:208px;height:31px;background:#000;border-radius:0 0 20px 20px"></div>${icons(30, 19)}`;
  return `<div class="abs" style="left:52px;top:19px;${sys(600, 17, '#fff')}">9:41</div>
    <div class="abs" style="left:${(d.w - 124) / 2}px;top:11px;width:124px;height:36px;background:#000;border-radius:18px"></div>${icons(30, 23)}`;
}
export const home = d => `<div class="abs" style="left:${(d.w - (d.notch === 'land' ? 220 : 134)) / 2}px;top:${d.h - (d.notch === 'land' ? 9 : 13)}px;width:${d.notch === 'land' ? 220 : 134}px;height:5px;border-radius:3px;background:#fff;z-index:40"></div>`;
export const ann = (x, y, t, w) => `<div class="ann abs" style="left:${x}px;top:${y}px;${w ? 'width:' + w + 'px;' : ''}">${t}</div>`;

// ---- built parts of the pages behind (always at Large: the page is dimmed and the brief's AX5 question is the panel's)
const L = (name, color, extra) => ty(name, color, extra, 'L');
function thumb(img, badge) {
  const b = badge ? `<div class="abs center" style="left:4px;bottom:4px;width:18px;height:18px;border-radius:${RMARK}px;background:rgba(0,0,0,0.6)">${sym(badge, 11, C.t1)}</div>` : '';
  const bg = img === 'tile' ? C.ctl : `url(${IMG(img)}) center/cover`;
  const tile = img === 'tile' ? `<div class="abs center" style="left:0;top:0;width:64px;height:64px">${sym('text.document', 22, C.t2, 'medium')}</div>` : '';
  return `<div style="position:relative;flex:none;width:64px;height:64px;border-radius:${RPIC}px;overflow:hidden;background:${bg}">${tile}${b}</div>`;
}
export function mark(picked) {
  const s = 22;
  const svg = picked
    ? `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${C.acc}"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    : `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="none" stroke="${C.t2}" stroke-width="1.6"/></svg>`;
  return `<div class="center" style="width:44px;height:44px;flex:none">${svg}</div>`;
}
const more = () => `<div class="center" style="width:44px;height:44px;flex:none">${sym('ellipsis', 17, C.t2)}</div>`;
// a take card as built (TakeRows): camBg, radius 8, padding 8, the 64 picture, words 14 in, More or the mark in the trailing 44
export function takeCard(o) {
  const title = `<div class="row" style="gap:5px;align-items:center"><span style="${L('row', C.t1, 'font-size:15px')}">${o.title}</span>${o.fav ? sym('star.fill', 12, C.acc) : ''}</div>`;
  return `<div class="row" style="position:relative;flex:none;height:80px;padding:8px 2px 8px 8px;gap:14px;align-items:center;background:${C.camBg};border-radius:${RAD}px;${o.picked ? 'box-shadow:inset 0 0 0 2px ' + C.acc : ''}">
    ${thumb(o.img, o.badge)}<div class="col" style="flex:1;gap:3px;min-width:0">${title}<span style="${L('captionMedium', C.t2, 'font-size:13px;white-space:nowrap')}">${o.detail}</span></div>${o.sel != null ? mark(o.sel) : more()}</div>`;
}
export function sessionCard(o) {
  const segs = [1, 1, 2, 1, 1, 0, 0, 0].map(s => `<span style="flex:1;height:4px;border-radius:2px;background:${s === 1 ? '#43A213' : s === 2 ? C.acc : C.ctl}"></span>`).join('');
  return `<div class="row" style="flex:none;padding:12px 2px 12px 14px;gap:8px;align-items:center;background:${C.camBg};border-radius:${RAD}px;${o.picked ? 'box-shadow:inset 0 0 0 2px ' + C.acc : ''}">
    <div class="col" style="flex:1;gap:3px"><span style="${L('row', C.t1, 'font-size:15px')}">Split take in progress</span><span style="${L('captionMedium', C.t2, 'font-size:13px')}">5 of 8 sentences · today</span>
    <div class="row" style="gap:4px;margin-top:8px;padding-right:10px">${segs}</div></div>${o.sel != null ? mark(o.sel) : more()}</div>`;
}
export const TAKES = [
  { title: 'Take 5', detail: '1 min 6 sec · 54.8 MB · 1080p · today', img: 'take2.jpg' },
  { title: 'Take 4', detail: '1 min 9 sec · 57.2 MB · 1080p · today', img: 'project-weekly.jpg' },
  { title: 'Take 3', detail: '1 min 4 sec · 52.1 MB · 1080p · yesterday', img: 'take3.jpg', fav: true },
  { title: 'Take 2', detail: '58 sec · 47.3 MB · 1080p · yesterday', img: 'frame-portrait.jpg', badge: 'rectangle.split.3x1.fill' },
  { title: 'Take 1', detail: '1 min 2 sec · 48 MB · 1080p · 12 Oct', img: 'project-first.jpg' },
];
// the nav bar of a pushed dark page: Back in accent at the leading edge, an optional trailing word
function navBar(d, back, trailing, trailingOp) {
  const y = d.top;
  return `<div class="abs row" style="left:${d.left + 8}px;top:${y + 8}px;gap:2px;align-items:center">${sym('chevron.left', 20, C.acc)}<span style="${L('bodyStrong', C.acc)}">${back}</span></div>
   ${trailing ? `<div class="abs" style="right:${d.right + 20}px;top:${y + 10}px;${L('bodyStrong', C.acc, trailingOp ? 'opacity:' + trailingOp : '')}">${trailing}</div>` : ''}`;
}
// Takes page (records 0061, 0067, 0072): large title, the header line with Listen, the Day 1 section, the Select row, the cards, Record floating
export function takesPage(d, o) {
  o = o || {};
  const land = d.notch === 'land';
  const x = d.left + 20, w = d.w - d.left - d.right - 40;
  const titleTop = land ? 44 : d.top + 49;
  const select = o.select
    ? `<div class="row" style="height:44px;justify-content:space-between;align-items:center"><span style="${L('subheadline', C.t2)}">${o.select} selected</span><span style="${L('subheadline', C.acc)}">Cancel</span></div>`
    : `<div class="row" style="height:44px;justify-content:flex-end;align-items:center"><span style="${L('subheadline', C.acc)}">Select</span></div>`;
  const dayOne = o.dayOne ? `${takeCard({ title: 'Day 1 video', detail: '28 Sep · 30 sec · 11.8 MB', img: 'take1-landscape.jpg', badge: 'calendar' })}<div style="height:6px"></div>` : '';
  const takes = (o.takes || TAKES).map((t, i) => takeCard(Object.assign({}, t, o.select ? { sel: !!(o.picked || []).includes(i), picked: (o.picked || []).includes(i) } : {}))).join('');
  const cards = `${o.session ? sessionCard({ sel: o.select ? false : null }) : ''}${takes}`;
  const scrollTop = o.scrollTop || 0;
  const body = `<div class="col" style="position:absolute;left:${x}px;top:${titleTop - scrollTop}px;width:${w}px">
     ${land ? '' : `<div style="${L('largeTitle', C.t1)}">${o.title || 'Our Coffee Story'}</div>`}
     <div class="row" style="margin-top:${land ? 4 : 14}px;height:44px;align-items:center;justify-content:space-between"><span style="${L('subheadlineMedium', C.t2, 'font-size:16px')}">142 words · 1 min 5 sec to read aloud</span>
       <div class="center" style="width:44px;height:44px;border-radius:22px;background:${C.camBg}">${sym('headphones', 19, C.t2, 'medium')}</div></div>
     <div style="height:${o.dayOne ? 16 : 4}px"></div>${dayOne}${select}<div class="col" style="gap:10px;margin-top:2px">${cards}</div></div>`;
  const recordBtn = o.select ? '' : `<div class="abs row" style="right:${d.right + 20}px;top:${d.h - d.bottom - 8 - 52}px;height:52px;padding:0 20px;gap:8px;align-items:center;background:${C.acc};border-radius:${RAD}px;box-shadow:0 4px 16px rgba(0,0,0,0.5)">${sym('record.circle', 22, C.ink)}<span style="${L('button', C.ink)}">Record</span></div>`;
  const dock = o.select ? `<div class="abs" style="left:0;top:${d.h - d.bottom - 8 - 44 - 12}px;width:${d.w}px;height:${d.bottom + 64}px;background:#000;border-top:1px solid ${C.line};padding:12px ${d.right + 20}px 0 ${d.left + 20}px">${editBtn('Delete', 'destructive', { glyph: 'trash', z: 'L' })}</div>` : '';
  const nav = land ? `<div class="abs center" style="left:0;top:0;width:${d.w}px;height:44px;${L('bar', C.t1)}">${o.title || 'Our Coffee Story'}</div>` : scrollTop > 60 ? `<div class="abs" style="left:0;top:0;width:${d.w}px;height:${d.top + 44}px;background:#000;border-bottom:1px solid ${C.line}"></div>
     <div class="abs center" style="left:0;top:${d.top}px;width:${d.w}px;height:44px;${L('bar', C.t1)}">${o.title || 'Our Coffee Story'}</div>` : '';
  return `${body}${nav}${navBar(d, 'Projects', 'Script', o.select ? 0.45 : 0)}${recordBtn}${dock}`;
}
// Projects (record 0067 as built): the gear, the large title, Select, the project cards, New script floating
export const PCARDS = [
  { title: 'Our Coffee Story', read: '1 min 5 sec to read aloud', marks: 'Split take in progress', img: 'take3.jpg' },
  { title: 'Weekly Update for the Team', read: '2 min to read aloud', marks: '1 unfinished take', img: 'project-weekly.jpg' },
  { title: 'Practice: Ordering Coffee', read: '20 sec to read aloud', marks: 'Split take in progress', img: 'tile' },
  { title: 'My First Video', read: '30 sec to read aloud', img: 'project-first.jpg' },
  { title: 'About Me for the Interview', read: '45 sec to read aloud', marks: 'Draft', img: 'tile' },
  { title: 'Product Demo for the Shop', read: '1 min 30 sec to read aloud', img: 'take2.jpg' },
  { title: 'Thank You to Our Customers', read: '40 sec to read aloud', img: 'frame-portrait.jpg' },
];
function projectCard(o) {
  return `<div class="row" style="flex:none;height:80px;padding:8px 2px 8px 8px;gap:14px;align-items:center;background:${C.camBg};border-radius:${RAD}px">${thumb(o.img)}
    <div class="col" style="flex:1;gap:2px;min-width:0"><span style="${L('barCompact', C.t1, 'font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis')}">${o.title}</span><span style="${L('captionMedium', C.t2, 'font-size:13px')}">${o.read}</span>
    ${o.marks ? `<div class="row" style="gap:6px;align-items:center"><span style="width:6px;height:6px;border-radius:3px;background:${C.acc}"></span><span style="${L('captionStrong', C.t1, 'font-size:13px')}">${o.marks}</span></div>` : ''}</div>${more()}</div>`;
}
export function projectsPage(d) {
  return `<div class="abs center" style="right:18px;top:${d.top}px;width:44px;height:44px">${sym('gearshape', 22, C.acc, 'regular')}</div>
   <div class="abs col" style="left:20px;top:${d.top + 49}px;width:${d.w - 40}px"><div style="${L('largeTitle', C.t1)}">Projects</div>
   <div class="row" style="height:44px;margin-top:22px;justify-content:flex-end;align-items:center"><span style="${L('subheadline', C.acc)}">Select</span></div>
   <div class="col" style="gap:10px;margin-top:2px">${PCARDS.map(projectCard).join('')}</div></div>
   <div class="abs row" style="right:20px;top:${d.h - d.bottom - 8 - 52}px;height:52px;padding:0 20px;gap:8px;align-items:center;background:${C.acc};border-radius:${RAD}px;box-shadow:0 4px 16px rgba(0,0,0,0.5)">${sym('plus', 20, C.ink)}<span style="${L('button', C.ink)}">New script</span></div>`;
}

export function storageTop(d) {
  return `${navBar(d, 'Settings')}<div class="abs" style="left:20px;top:${d.top + 49}px;${L('largeTitle', C.t1)}">Storage</div>`;
}

// ---- EditButtonStyle as built: .large is 44 tall, full width, radius 8, subheadlineBold, an 18 pt semibold glyph 8 before the words
// roles used here: destructive (no face, 1 pt rec outline, rec words), secondary (camControl face, camText words)
export function editBtn(label, role, o) {
  o = o || {};
  const z = o.z || SZ; const was = SZ; SZ = z; const A = ax();
  const col = role === 'destructive' ? C.rec : role === 'text' ? C.acc : C.t1;
  const face = role === 'secondary' ? `background:${C.ctl};` : '';
  const border = role === 'destructive' ? `box-shadow:inset 0 0 0 1px ${C.rec};` : '';
  // at accessibility sizes the glyph goes, so the words keep the width (as RecordChoiceRow drops its chevron)
  const g = o.glyph && !A ? sym(o.glyph, 18, col) : '';
  const s = `<div class="row center" style="flex:${o.flex || 'none'};width:${o.flex ? 'auto' : '100%'};min-height:44px;padding:${A ? 8 : 0}px 16px;gap:8px;border-radius:${RAD}px;${face}${border}${o.pressed ? 'opacity:0.7;' : ''}${ty('subheadlineBold', col, 'text-align:center')}">${g}<span>${esc(label)}</span></div>`;
  SZ = was; return s;
}

// ---- the panel family
// ConfirmPanel: the dimmed page (scrim), then a camBg panel flush with the bottom edge, top corners 8, a 1 pt camLine on its top edge;
// padding 20 top, 16 sides; title (headline, camText) 6 above the message (subheadlineMedium, camText2); 20; Delete (destructive), 8, Cancel (secondary);
// 8 above the bottom safe area, which the panel's camBg fills. Landscape: the buttons side by side, Cancel leading, in a column at most 480 wide.
// At accessibility sizes the words scroll and the buttons stay pinned; the panel stops 24 under the top safe area.
export function confirmPanel(d, o) {
  const A = ax(); const land = d.notch === 'land';
  const colW = Math.min(d.w - d.left - d.right - 32, land ? 480 : 9999);
  const padX = (d.w - colW) / 2;
  const bottomPad = 8 + (d.bottom || 8);
  const words = `<div style="${ty('headline', C.t1)}" data-rl="title">${esc(o.title)}</div><div style="margin-top:6px;${ty('subheadlineMedium', C.t2)}" data-rl="message">${esc(o.message)}</div>`;
  const del = editBtn(o.button, 'destructive', { glyph: o.glyph, flex: land && !A ? 1 : 0, pressed: o.pressed });
  const cancel = editBtn('Cancel', 'secondary', { flex: land && !A ? 1 : 0 });
  const buttons = land && !A ? `<div class="row" style="gap:8px" data-rl="buttons">${cancel}${del}</div>`
    : `<div class="col" style="gap:8px"><div data-rl="delete">${del}</div><div data-rl="cancel">${cancel}</div></div>`;
  const maxH = d.h - d.top - 24;
  const panelCss = `position:absolute;left:0;bottom:0;width:${d.w}px;background:${C.camBg};border-radius:${RAD}px ${RAD}px 0 0;box-shadow:inset 0 1px 0 ${C.line};z-index:20`;
  if (A) {
    // pinned buttons, the words in a scroll area above them; build.mjs shows the hairline and the indicator when the words are longer than the area
    return `<div class="col" id="panel" style="${panelCss};max-height:${maxH}px" title="ConfirmPanel, isModal">
      <div class="pscroll" style="position:relative;flex:0 1 auto;min-height:0;overflow:hidden"><div class="pinner" style="padding:20px ${padX}px 20px ${padX}px;transform:translateY(${-(o.scrolled || 0)}px)">${words}</div>
        <div class="pind abs" style="right:3px;width:3px;border-radius:2px;background:rgba(255,255,255,0.45);display:none"></div></div>
      <div class="pbar" style="flex:none;padding:12px ${padX}px ${bottomPad}px ${padX}px;box-shadow:none">${buttons}</div></div>`;
  }
  return `<div class="col" id="panel" style="${panelCss};padding:20px ${padX}px ${bottomPad}px ${padX}px" title="ConfirmPanel, isModal">${words}<div style="height:20px"></div>${buttons}</div>`;
}
// the Record panel: the same surface, SheetBar (Cancel leading in accent subheadlineMedium, the title centred in barCompact, 44 tall), the rows as built
export function recordPanel(d, o) {
  o = o || {};
  const rows = [
    { t: 'Full take', dt: 'The whole script in one go.', g: 'video.fill', primary: true },
    { t: 'Split take', dt: o.carry ? 'Carry on from sentence 6 of 8.' : 'One sentence at a time. Redo any sentence.', g: 'rectangle.split.3x1.fill' },
  ].map(r => `<div class="row" style="min-height:60px;padding:10px 14px;gap:12px;align-items:center;background:${C.ctl};border-radius:${RAD}px">
      <div class="center" style="width:32px;height:32px;border-radius:16px;flex:none;background:${r.primary ? C.acc : C.camBg}">${sym(r.g, 16, r.primary ? C.ink : C.t1)}</div>
      <div class="col" style="flex:1;gap:2px"><span style="${ty('subheadlineBold', C.t1)}">${r.t}</span><span style="${ty('captionMedium', C.t2)}">${r.dt}</span></div>${sym('chevron.right', 14, C.t2)}</div>`).join('');
  const bar = `<div style="position:relative;height:44px;padding:0 16px" data-rl="sheetbar"><div class="abs center" style="left:0;top:0;width:100%;height:44px;${ty('barCompact', C.t1)}">Record</div>
    <div class="abs" style="left:16px;top:0;height:44px;display:flex;align-items:center;${ty('subheadlineMedium', C.acc)}">Cancel</div></div>`;
  return `<div class="col" id="panel" style="position:absolute;left:0;bottom:0;width:${d.w}px;background:${C.camBg};border-radius:${RAD}px ${RAD}px 0 0;box-shadow:inset 0 1px 0 ${C.line};padding:0 0 ${d.bottom + 16}px 0;z-index:20" title="Record panel, isModal">
    ${bar}<div class="col" style="gap:8px;padding:8px 16px 0 16px" data-rl="rows">${rows}</div></div>`;
}

// ---- a whole screen: the page, the scrim, the panel, the status bar and the home indicator over everything
export function screen(d, page, panel, extra) {
  return `<div id="screen" style="position:relative;width:${d.w}px;height:${d.h}px;background:#000;overflow:hidden">
    ${page}<div class="abs" style="left:0;top:0;width:${d.w}px;height:${d.h}px;background:${C.scrim};z-index:10" title="backdrop, scrim, accessibilityHidden"></div>
    ${panel}${statusBar(d)}${home(d)}${extra || ''}</div>`;
}
