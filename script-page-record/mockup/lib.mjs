// lib.mjs - the Script page with Record (issue #199, decided 2026-12-13): tokens, the type scale with its Dynamic Type sizes, the real SF Symbols
// (symbols.swift), the phone frames (iPhone 16 393 x 852 with the Dynamic Island, iPhone XR 414 x 896 with the notch), the iOS keyboard, and the
// parts: the shared header row, the notice slot, the red Record (floating and docked), the typing row, the Script page and the Takes page.
// Geometry follows sayfie-app as built (ScriptForm, ScriptView, TakesView, FloatingPrimary, FloatingPrimaryLayout, DiscButtonStyle, EditButtonStyle,
// NoticeBand, DarkCardButtonStyle, Theme, Theme+Type). 1 CSS px = 1 pt. Base helpers adapted from design/pro-plans/mockup/lib.mjs.
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- tokens (Assets.xcassets, read from the app) plus the one new token, recFace
export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', ctlOnBlack: '#2E2E2E', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', accD: '#D0913A',
  ink: '#2E2008', mint: '#43A213', rec: '#E1573A', recFace: '#C94A2F', recFaceHC: '#B03E26', ann: '#5AC8FA',
  barOff: 'rgba(255,255,255,0.30)',
};
export const RAD = 8;
export const DIM = 0.45;
export const PRESSED = 0.7;

// ---- type (Theme+Type.swift): family, weight, size at Large, the iOS text style it scales with
const TSTY = {
  largeTitle: ['br', 700, 34, 'largeTitle'], bar: ['br', 600, 18, 'headline'], fieldTitle: ['jk', 600, 22, 'title2'],
  body: ['jk', 400, 17, 'body'], button: ['jk', 700, 17, 'body'], subheadline: ['jk', 600, 15, 'subhead'],
  subheadlineMedium: ['jk', 500, 15, 'subhead'], subheadlineBold: ['jk', 700, 15, 'subhead'], row: ['jk', 500, 14, 'callout'],
  footnote: ['jk', 500, 13, 'footnote'], footnoteStrong: ['jk', 600, 13, 'footnote'], captionMedium: ['jk', 500, 12, 'caption1'],
  barItem: ['jk', 600, 17, 'body'],
};
const UIS = {
  L: { largeTitle: 34, title2: 22, headline: 17, body: 17, callout: 16, subhead: 15, footnote: 13, caption1: 12 },
  AX1: { largeTitle: 44, title2: 34, headline: 28, body: 28, callout: 26, subhead: 25, footnote: 23, caption1: 22 },
  AX5: { largeTitle: 60, title2: 56, headline: 53, body: 53, callout: 51, subhead: 49, footnote: 44, caption1: 43 },
};
let SZ = 'L';
export const setZ = z => { SZ = z; };
export const getZ = () => SZ;
export const ax = () => SZ.startsWith('AX');
// run f with the text size capped (SwiftUI .dynamicTypeSize(...accessibility1))
export function capped(cap, f) { const keep = SZ; if (SZ === 'AX5' && cap === 'AX1') SZ = 'AX1'; try { return f(); } finally { SZ = keep; } }
export function px(name, z) { const t = TSTY[name]; z = z || SZ; return Math.round(t[2] * UIS[z][t[3]] / UIS.L[t[3]] * 2) / 2; }
export function lh(name, z) { z = z || SZ; return TSTY[name][0] === 'br' ? 1.2 : (z === 'L' ? 1.3 : 1.22); }
export function ty(name, color, extra) {
  const t = TSTY[name];
  const fam = t[0] === 'br' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'";
  return `font-family:${fam};font-weight:${t[1]};font-size:${px(name)}px;line-height:${lh(name)};font-variation-settings:'opsz' ${t[2]};color:${color || C.t1};${extra || ''}`;
}
export const sys = (w, s, color, extra) => `font-family:-apple-system,'SF Pro Text',system-ui;font-weight:${w};font-size:${s}px;line-height:1.25;color:${color};${extra || ''}`;
export const scaled = (base, style) => Math.round(base * px(style) / px(style, 'L'));

// ---- SF Symbols as masks
const MAN = JSON.parse(fs.readFileSync(path.join(HERE, 'assets/symbols/symbols.json'), 'utf8'));
export function sym(name, pt, color, weight, extra) {
  weight = weight || 'medium';
  const m = MAN.find(x => x.name === name && x.weight === weight);
  if (!m) throw new Error('symbol not rendered: ' + name + ' ' + weight);
  const w = (m.w / 128 * pt).toFixed(1), h = (m.h / 128 * pt).toFixed(1);
  return `<span class="sym" title="${name}" style="width:${w}px;height:${h}px;background:${color};-webkit-mask-image:url(assets/symbols/${name}-${weight}.png);${extra || ''}"></span>`;
}

// ---- phones
export const PH = {
  p16: { w: 393, h: 852, top: 59, bot: 34, kb: 336, island: true, name: 'iPhone 16, 393 x 852' },
  xr: { w: 414, h: 896, top: 44, bot: 34, kb: 346, island: false, name: 'iPhone XR, 414 x 896' },
};
export function statusBar(ph) {
  if (ph.island) {
    return `<div class="abs center" style="left:28px;top:16px;width:72px;z-index:40;${sys(600, 17, '#fff')}">9:41</div>
    <div class="abs" style="left:${(ph.w - 126) / 2}px;top:11px;width:126px;height:37px;background:#000;border-radius:19px;z-index:40"></div>
    <div class="abs row" style="left:${ph.w - 104}px;top:22px;gap:6px;align-items:center;z-index:40">${sym('cellularbars', 13, '#fff', 'semibold')}${sym('wifi', 13, '#fff', 'semibold')}${sym('battery.100', 14, '#fff', 'regular', 'margin-left:2px')}</div>`;
  }
  return `<div class="abs" style="left:37px;top:14px;z-index:40;${sys(600, 17, '#fff')}">9:41</div>
  <div class="abs" style="left:103px;top:-1px;width:208px;height:31px;background:#000;border-radius:0 0 20px 20px;z-index:40"></div>
  <div class="abs row" style="left:318px;top:19px;gap:5px;align-items:center;z-index:40">${sym('cellularbars', 13, '#fff', 'semibold')}${sym('wifi', 13, '#fff', 'semibold')}${sym('battery.100', 14, '#fff', 'regular', 'margin-left:2px')}</div>`;
}
export const home = ph => `<div class="abs" style="left:${(ph.w - 134) / 2}px;top:${ph.h - 13}px;width:134px;height:5px;border-radius:3px;background:#fff;z-index:40"></div>`;
export const ann = (x, y, t, extra) => `<div class="ann abs" style="left:${x}px;top:${y}px;${extra || ''}">${t}</div>`;
export const hl = (x, y, w, h, extra) => `<div class="hl abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra || ''}"></div>`;

// the navigation bar: Back (system chevron and the previous page's title in saffron), the inline title, a trailing item
export function navBar(ph, o) {
  const keep = SZ; SZ = 'L'; try { return navBarL(ph, o); } finally { SZ = keep; }
}
function navBarL(ph, o) {
  const y = ph.top;
  const back = `<div class="abs row" style="left:8px;top:${y}px;height:44px;align-items:center;gap:6px">${sym('chevron.backward', 17, C.acc, 'semibold')}<span style="${ty('barItem', C.acc, 'white-space:nowrap')}">${o.back}</span></div>`;
  const title = o.title ? `<div class="abs center" style="left:0;top:${y}px;width:${ph.w}px;height:44px;pointer-events:none"><span style="${ty('bar', C.t1)}${o.titleShift ? `;margin-left:${o.titleShift}px` : ''}">${o.title}</span></div>` : '';
  const trail = o.trail ? `<div class="abs row" style="right:16px;top:${y}px;height:44px;align-items:center"><span style="${ty('barItem', o.trailOn === false ? C.barOff : C.acc)}">${o.trail}</span></div>` : '';
  return back + title + trail;
}

// ---- the iOS keyboard (dark), colours sampled from design/projects-dark/exports/03c-D-long-keyboard-up.png
export function keyboard(ph, words) {
  const top = ph.h - ph.kb; const W = ph.w;
  const side = 3, g = 6, kh = 42; const kw = (W - side * 2 - g * 9) / 10;
  const key = (x, y, w, label, fn, extra) => `<div class="abs center" style="left:${x}px;top:${y}px;width:${w}px;height:${kh}px;border-radius:5px;background:${fn ? '#464648' : '#68686C'};box-shadow:0 1px 0 rgba(0,0,0,0.35);${sys(400, label && label.length > 1 ? 16 : 23, '#F5F5F5')}${extra || ''}">${label || ''}</div>`;
  let h = `<div class="abs" style="left:0;top:${top}px;width:${W}px;height:${ph.kb}px;background:#2B2B2D;z-index:30">`;
  const sg = words || ['"coffee"', 'coffees', 'coffee.'];
  const cw = W / 3;
  sg.forEach((s, i) => { h += `<div class="abs center" style="left:${i * cw}px;top:6px;width:${cw}px;height:34px;${sys(400, 17, '#F5F5F5')}">${s}</div>`; if (i) h += `<div class="abs" style="left:${i * cw}px;top:12px;width:1px;height:22px;background:#4A4A4C"></div>`; });
  const r1 = 'qwertyuiop', r2 = 'asdfghjkl', r3 = 'zxcvbnm';
  const y1 = 50, y2 = 104, y3 = 158, y4 = 212;
  [...r1].forEach((c, i) => { h += key(side + i * (kw + g), y1, kw, c); });
  const off2 = side + (kw + g) / 2;
  [...r2].forEach((c, i) => { h += key(off2 + i * (kw + g), y2, kw, c); });
  const fw = kw * 1.32; const off3 = side + fw + (W - side * 2 - fw * 2 - 7 * kw - 6 * g) / 2;
  h += key(side, y3, fw, sym('shift', 20, '#F5F5F5', 'regular'), true);
  [...r3].forEach((c, i) => { h += key(off3 + i * (kw + g), y3, kw, c); });
  h += key(W - side - fw, y3, fw, sym('delete.left', 21, '#F5F5F5', 'regular'), true);
  const nw = kw * 1.32;
  h += key(side, y4, nw, '123', true);
  h += key(side + nw + g, y4, nw, sym('face.smiling', 22, '#F5F5F5', 'regular'), true);
  const rw = kw * 2.6; const sx = side + (nw + g) * 2;
  h += key(sx, y4, W - side - rw - g - sx, 'space');
  h += key(W - side - rw, y4, rw, 'return', true);
  h += `<div class="abs" style="left:22px;top:${ph.kb - 64}px">${sym('globe', 25, '#F5F5F5', 'regular')}</div><div class="abs" style="left:${W - 42}px;top:${ph.kb - 66}px">${sym('mic', 24, '#F5F5F5', 'regular')}</div>`;
  return h + '</div>';
}

// ---- the shared header row (NEW name ScriptHeaderRow, today TakesView.headerRow(for:)): the count, 12, the Listen disc
export function discSide() { return Math.min(scaled(44, 'subheadline'), 56); }
export function listenDisc(o) {
  o = o || {};
  const side = discSide(); const gz = Math.min(scaled(18, 'subheadline'), 30);
  return `<div class="center" style="flex:none;width:${side}px;height:${side}px;border-radius:50%;background:${C.ctlOnBlack};${o.op != null ? 'opacity:' + o.op : ''}">${sym('headphones', gz, C.t1, 'semibold')}</div>`;
}
export function headerRow(o) {
  const A = ax();
  return `<div class="row" data-part="header" style="gap:12px;align-items:${A ? 'flex-start' : 'center'};padding-bottom:6px;min-height:${discSide() + 6}px">
    <span style="flex:1;min-width:0;${ty('subheadlineMedium', C.t2)}${A ? ';padding-top:4px' : ''}">${o.count}</span>${listenDisc({ op: o.listenOff ? DIM : null })}</div>`;
}

// ---- the notice slot (NEW): lines under the header row, in a fixed order; footnote 13, glyph 14, 6 apart
export const COPY = {
  draft: 'Draft not saved',
  full: 'This script is full. Start a new script for the rest.',
  pasteRefused: 'Too long to paste into one script. Paste it in parts, into a few scripts.',
  long: 'Long script. A take is at most 30 minutes; split it into a few scripts.',
  free: m => `Free takes are 9 minutes long. This script reads in about ${m} minutes.`,
};
export function noticeLine(kind, o) {
  o = o || {};
  const A = ax(); const gz = A ? Math.round(px('footnote') * 0.95) : 14;
  const first = Math.round(px('footnote') * lh('footnote'));
  const glyph = (name, col) => `<div class="row" style="height:${first}px;align-items:center;flex:none">${sym(name, gz, col)}</div>`;
  if (kind === 'draft') {
    return `<div class="row" data-notice="draft" style="gap:8px;align-items:flex-start">${glyph('exclamationmark.triangle', C.rec)}<span style="${ty('footnoteStrong', C.rec)}">${COPY.draft}</span></div>`;
  }
  if (kind === 'free') {
    const getPro = `<span style="flex:none;${ty('footnoteStrong', C.acc, 'white-space:nowrap')}">Get Pro</span>`;
    if (A) return `<div class="row" data-notice="free" style="gap:8px;align-items:flex-start">${glyph('clock', C.t2)}<div class="col" style="flex:1;min-width:0;gap:6px"><span style="${ty('footnote', C.t2)}">${COPY.free(o.minutes)}</span>${getPro}</div></div>`;
    return `<div class="row" data-notice="free" style="gap:8px;align-items:flex-start">${glyph('clock', C.t2)}<span style="flex:1;min-width:0;${ty('footnote', C.t2)}">${COPY.free(o.minutes)}</span><span style="margin-left:4px">${getPro}</span></div>`;
  }
  return `<div class="row" data-notice="${kind}" style="gap:8px;align-items:flex-start">${glyph('exclamationmark.triangle', C.t2)}<span style="flex:1;min-width:0;${ty('footnote', C.t2)}">${COPY[kind]}</span></div>`;
}
export function noticeSlot(kinds, o) {
  if (!kinds || !kinds.length) return '';
  return `<div class="col" data-part="notices" style="gap:6px;padding:2px 20px 12px">${kinds.map(k => noticeLine(k, o)).join('')}</div>`;
}

// ---- Record (FloatingPrimary with the NEW .record look): recFace, white label, 52 tall, as wide as its words; pressed 70%; disabled 45%
export function recordFloat(o) {
  o = o || {};
  const face = o.face || C.recFace;
  const op = o.state === 'disabled' ? DIM : o.state === 'pressed' ? PRESSED : 1;
  return `<div class="row center" data-part="record" style="height:52px;padding:0 20px;gap:8px;border-radius:${RAD}px;background:${face};box-shadow:0 4px 16px rgba(0,0,0,0.5);opacity:${op}">${sym('record.circle', 22, C.t1, 'semibold')}<span style="${ty('button', C.t1, 'white-space:nowrap')}">${o.label || 'Record'}</span></div>`;
}
export function newScriptFloat() {
  return `<div class="row center" style="height:52px;padding:0 20px;gap:8px;border-radius:${RAD}px;background:${C.acc};box-shadow:0 4px 16px rgba(0,0,0,0.5)">${sym('plus', 22, C.ink, 'semibold')}<span style="${ty('button', C.ink, 'white-space:nowrap')}">New script</span></div>`;
}
// docked at the accessibility sizes (FloatingPrimaryPlacement): EditButtonStyle .large, full width, in a black dock, 12 above and 8 below
export function recordDock(o) {
  o = o || {};
  const gz = scaled(18, 'subheadline');
  return `<div class="row center" data-part="record" style="min-height:44px;padding:8px 16px;gap:8px;border-radius:${RAD}px;background:${C.recFace};width:100%;${o.state === 'disabled' ? 'opacity:' + DIM : ''}">${sym('record.circle', gz, C.t1, 'semibold')}<span style="${ty('subheadlineBold', C.t1)}">Record</span></div>`;
}

// ---- the typing row (today's compact footer without the count): hairline, Hide keyboard 44 at the trailing edge, 8 in
export function typingRow() {
  return `<div class="row" data-part="typing" style="height:44px;border-top:1px solid ${C.line};background:#000;justify-content:flex-end;align-items:center;padding-right:8px">
    <div class="center" style="width:44px;height:44px">${sym('keyboard.chevron.compact.down', 20, C.acc, 'semibold')}</div></div>`;
}

// the restored band (NoticeBand as built), above the title
export function restoredBand(stale) {
  return `<div style="padding:12px 20px 0"><div class="row" style="background:${C.ctl};border-radius:${RAD}px;padding:10px 12px;gap:8px;align-items:flex-start">
   <div class="row" style="height:17px;align-items:center;flex:none">${sym('clock.arrow.circlepath', 14, C.t2)}</div>
   <div class="col" style="flex:1;min-width:0;gap:2px"><div class="row" style="gap:12px;align-items:baseline"><span style="flex:1;${ty('footnote', stale ? C.t2 : C.t1)}">Restored your unsaved changes.</span><span style="${ty('footnoteStrong', C.acc, 'white-space:nowrap')}">Discard changes</span></div>
   ${stale ? `<span style="${ty('footnoteStrong', C.t1)}">The script changed since this draft.</span>` : ''}</div></div></div>`;
}

// ---- the Script page. o: ph, z, back, save (bool), pageTitle, title, body, count, listenOff, record ('rest'|'disabled'|'hidden'|'pressed'),
//      notices [], keyboard (bool), scroll (pt the editor is scrolled), restored, kbWords
export function scriptPage(o) {
  const ph = o.ph; setZ(o.z || 'L');
  const A = ax(); const W = ph.w; const navB = ph.top + 44;
  const kb = !!o.keyboard;
  const docks = A && !kb && o.record !== 'hidden';
  const dockH = docks ? 12 + Math.max(44, Math.round(px('subheadlineBold') * lh('subheadlineBold')) + 16) + 8 : 0;
  const bottom = kb ? ph.h - ph.kb - 44 : ph.h - ph.bot - dockH;
  const titleBlock = o.title
    ? `<div style="padding:12px 20px;${ty('fieldTitle', C.t1)}">${o.title}</div>`
    : `<div style="padding:12px 20px;${ty('fieldTitle', C.t2)}">Give it a name</div>`;
  const header = capped('AX1', () => `<div style="padding:0 20px">${headerRow({ count: o.count, listenOff: o.listenOff })}</div>`);
  const notices = capped('AX1', () => noticeSlot(o.notices, { minutes: o.minutes }));
  const bodyLine = Math.round(px('body') * (A ? 1.22 : 1.3) + 6);
  const bodyText = o.body
    ? `<div style="padding:8px 21px 0;white-space:pre-wrap;${ty('body', C.t2)};line-height:${bodyLine}px;transform:translateY(${-(o.scroll || 0)}px)">${o.body}</div>`
    : `<div style="padding:8px 21px 0;${ty('body', C.t2)};line-height:${bodyLine}px">Paste your script here, or type it. Short sentences are easier to say on camera.</div>`;
  let h = `<div class="screen" style="position:relative;width:${W}px;height:${ph.h}px;overflow:hidden;background:#000">`;
  h += statusBar(ph);
  h += navBar(ph, { back: o.back, title: o.pageTitle || 'Script', trail: 'Save', trailOn: !!o.save });
  h += `<div class="abs col" data-part="page" style="left:0;top:${navB}px;width:${W}px;height:${bottom - navB}px">
    ${o.restored ? restoredBand(o.restored === 'stale') : ''}${titleBlock}${header}${notices}
    <div style="height:1px;background:${C.line};margin:0 20px;flex:none" data-part="rule"></div>
    <div data-part="editor" style="flex:1;min-height:0;overflow:hidden;position:relative">${bodyText}</div></div>`;
  if (kb) h += `<div class="abs" style="left:0;top:${ph.h - ph.kb - 44}px;width:${W}px">${typingRow()}</div>` + keyboard(ph, o.kbWords);
  if (!kb && o.record !== 'hidden') {
    if (docks) h += `<div class="abs" style="left:0;top:${ph.h - ph.bot - dockH}px;width:${W}px;padding:12px 20px 8px;background:#000">${recordDock({ state: o.record })}</div>`;
    else h += `<div class="abs" style="right:20px;top:${ph.h - ph.bot - 8 - 52}px">${recordFloat({ state: o.record })}</div>`;
  }
  h += home(ph);
  setZ('L');
  return h + (o.extra || '') + '</div>';
}

// ---- a take card (TakeRow as built): camBg, radius 8, 80 tall, the 64 picture 8 in, the text column at 84 in, More at the trailing edge
export function takeCard(o) {
  return `<div class="row" style="height:80px;border-radius:${RAD}px;background:${C.camBg};align-items:center;padding:0 2px 0 8px;gap:12px">
    <div style="width:64px;height:64px;border-radius:6px;background:url(assets/images/${o.img}) center/cover;flex:none"></div>
    <div class="col" style="flex:1;min-width:0;gap:2px"><div class="row" style="gap:6px;align-items:center"><span style="${ty('row', C.t1)}">${o.name}</span>${o.star ? sym('star.fill', 14, C.acc) : ''}</div><span style="${ty('captionMedium', C.t2)}">${o.detail}</span></div>
    <div class="center" style="width:44px;height:44px;flex:none">${sym('ellipsis', 18, C.t2, 'semibold')}</div></div>`;
}
// ---- the Takes page (as built, select-delete revision): large title, the header row as the list's first row, the Select row, cards, Record floating
export function takesPage(o) {
  const ph = o.ph; setZ('L'); const W = ph.w; const navB = ph.top + 44;
  let h = `<div class="screen" style="position:relative;width:${W}px;height:${ph.h}px;overflow:hidden;background:#000">`;
  h += statusBar(ph);
  h += navBar(ph, { back: 'Projects', trail: 'Script' });
  h += `<div class="abs col" style="left:0;top:${navB}px;width:${W}px">
    <div style="padding:3px ${ph.w > 400 ? 20 : 16}px 0;height:52px;${ty('largeTitle', C.t1)}">${o.title}</div>
    <div style="padding:8px 20px 0">${headerRow({ count: o.count })}</div>
    <div class="row" style="height:44px;padding:0 20px;justify-content:flex-end;align-items:center"><span style="${ty('subheadline', C.acc)}">Select</span></div>
    <div class="col" style="gap:10px;padding:0 20px">${o.cards.map(takeCard).join('')}</div></div>`;
  h += `<div class="abs" style="right:20px;top:${ph.h - ph.bot - 8 - 52}px">${recordFloat({})}</div>`;
  h += home(ph);
  return h + (o.extra || '') + '</div>';
}
