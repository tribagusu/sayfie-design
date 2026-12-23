// lib.mjs - the Script page with its two modes (Script and Listen) and the Takes page's new header (design 2026-12-23).
// Geometry follows sayfie-app as built: ScriptForm, ScriptView, ScriptHeaderRow, FloatingPrimary, ListenView(+AIVoice), ListenSentenceText,
// ListenDock, ListenScrubber, ListenVoiceChip, AIVoiceChipView, ListenPausePill, AIVoiceBarView, TakesView, Theme, Theme+Type.
// Helpers adapted from design/listen-voice-ready/src/lib.mjs and design/script-page-record/mockup/lib.mjs. 1 CSS px = 1 pt, rendered at 3x.
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- frames: iPhone 16 Pro (402 x 874, Dynamic Island, top inset 62) and iPhone SE (375 x 667, home button, top inset 20)
export const P16 = { w: 402, h: 874, sb: 62, home: 34, kb: 336, se: false, name: 'iPhone 16 Pro, 402 x 874' };
export const SE3 = { w: 375, h: 667, sb: 20, home: 0, kb: 260, se: true, name: 'iPhone SE, 375 x 667' };
export let F = P16;
export const setFrame = f => { F = f; };
export const navB = () => F.sb + 44;

// ---- tokens (Assets.xcassets). No new colour token.
export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', accHC: '#FFC766', accDark: '#D0913A',
  ink: '#2E2008', mint: '#43A213', rec: '#E1573A', recFace: '#C94A2F', ann: '#5AC8FA', barOff: 'rgba(255,255,255,0.30)',
  ctlOnBlack: '#2E2E2E', ctlOnCamBg: '#434343',
};
export const RAD = 8, RADMARK = 4, DIM = 0.45;

// ---- type (Theme+Type.swift): family, weight, size at Large, the UIKit text style it scales with
const TSTY = {
  largeTitle: ['br', 700, 34, 'largeTitle'], bar: ['br', 600, 18, 'headline'], headline: ['br', 600, 20, 'title3'],
  reading: ['jk', 400, 22, 'title2'], fieldTitle: ['jk', 600, 22, 'title2'],
  body: ['jk', 400, 17, 'body'], bodyStrong: ['jk', 600, 17, 'body'], button: ['jk', 700, 17, 'body'], barItem: ['jk', 600, 17, 'body'],
  subheadline: ['jk', 600, 15, 'subhead'], subheadlineMedium: ['jk', 500, 15, 'subhead'], subheadlineBold: ['jk', 700, 15, 'subhead'],
  row: ['jk', 500, 14, 'callout'], rowBold: ['jk', 700, 14, 'callout'],
  footnote: ['jk', 500, 13, 'footnote'], footnoteStrong: ['jk', 600, 13, 'footnote'], footnoteBold: ['jk', 700, 13, 'footnote'],
  captionMedium: ['jk', 500, 12, 'caption1'], captionStrong: ['jk', 600, 12, 'caption1'],
};
const UIS = {
  L: { largeTitle: 34, title2: 22, title3: 20, headline: 17, body: 17, callout: 16, subhead: 15, footnote: 13, caption1: 12 },
  XXL: { largeTitle: 40, title2: 26, title3: 24, headline: 21, body: 21, callout: 20, subhead: 19, footnote: 17, caption1: 16 },
  AX1: { largeTitle: 44, title2: 34, title3: 31, headline: 28, body: 28, callout: 26, subhead: 25, footnote: 23, caption1: 22 },
  AX5: { largeTitle: 60, title2: 56, title3: 55, headline: 53, body: 53, callout: 51, subhead: 49, footnote: 44, caption1: 43 },
};
const ORDER = ['L', 'XXL', 'AX1', 'AX5'];
let SZ = 'L';
export const setZ = z => { SZ = z; };
export const getZ = () => SZ;
export const ax = () => SZ.startsWith('AX');
// run f with the text size capped, like SwiftUI's .dynamicTypeSize(...cap)
export function capped(cap, f) { const keep = SZ; if (ORDER.indexOf(SZ) > ORDER.indexOf(cap)) SZ = cap; try { return f(); } finally { SZ = keep; } }
export function px(name) { const t = TSTY[name]; return Math.round(t[2] * UIS[SZ][t[3]] / UIS.L[t[3]] * 2) / 2; }
export const scale = (base, style) => base * UIS[SZ][style] / UIS.L[style];
export function ty(name, color, extra) {
  const t = TSTY[name];
  const fam = t[0] === 'br' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'";
  const lh = t[0] === 'br' ? 1.2 : (SZ === 'L' ? 1.3 : 1.22);
  return `font-family:${fam};font-weight:${t[1]};font-size:${px(name)}px;line-height:${lh};color:${color || C.t1};${extra || ''}`;
}
export const sys = (w, s, color, extra) => `font-family:-apple-system,'SF Pro Text',system-ui;font-weight:${w};font-size:${s}px;line-height:1.25;color:${color};${extra || ''}`;

// ---- the reading text's spacing (the proposal). Plus Jakarta Sans' natural line at 22 pt is 27.72 pt (ascent 22.84 + descent 4.88, CoreText).
// lineSpacing and paragraphSpacing are @ScaledMetric(relativeTo: .title2), so they grow with the text.
export const SPACING = {
  now: { ls: 8, ps: null, name: 'Listen today', note: 'lineSpacing 8, sentences 16 apart, paragraphs dropped' },
  A: { ls: 6, ps: 8, name: 'A: slightly tighter (recommended)', note: 'lineSpacing 6, paragraphSpacing 8' },
  B: { ls: 4, ps: 6, name: 'B: tighter', note: 'lineSpacing 4, paragraphSpacing 6' },
};
export const NATURAL = 27.72 / 22;

// ---- SF Symbols as masks (assets/symbols, from symbols.swift)
const MAN = JSON.parse(fs.readFileSync(path.join(HERE, 'assets/symbols/symbols.json'), 'utf8'));
export function sym(name, pt, color, weight, extra) {
  weight = weight || 'medium';
  const m = MAN.find(x => x.name === name && x.weight === weight);
  if (!m) throw new Error('symbol not rendered: ' + name + ' ' + weight);
  const w = (m.w / 128 * pt).toFixed(1), h = (m.h / 128 * pt).toFixed(1);
  return `<span class="sym" title="${name}" style="width:${w}px;height:${h}px;background:${color};-webkit-mask-image:url(assets/symbols/${name}-${weight}.png);${extra || ''}"></span>`;
}

// ---- the credits ring (AIVoiceChipRing): saffron for what is left, on the hairline track, round caps
export function ring(size, left, total, o) {
  o = o || {};
  const sw = o.stroke || 3.5, r = (size - sw) / 2, cx = size / 2, L = 2 * Math.PI * r;
  const frac = Math.max(0, Math.min(1, left / total));
  return `<svg width="${size}" height="${size}" style="flex:none;display:block"><circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${C.line}" stroke-width="${sw}"/>
    ${frac > 0 ? `<circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${C.acc}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${(frac * L).toFixed(2)} ${L.toFixed(2)}" transform="rotate(-90 ${cx} ${cx})"/>` : ''}</svg>`;
}

// ---- frame
export function statusBar() {
  const icons = `${sym('cellularbars', 13, '#fff', 'semibold')}${sym('wifi', 13, '#fff', 'semibold')}${sym('battery.100', 14, '#fff', 'regular', 'margin-left:2px')}`;
  if (F.se) return `<div class="abs center" style="left:0;top:0;width:${F.w}px;height:20px;z-index:40;${sys(600, 12, '#fff')}">9:41</div>
    <div class="abs row" style="right:8px;top:4px;gap:5px;align-items:center;z-index:40;transform:scale(0.85);transform-origin:right top">${icons}</div>`;
  return `<div class="abs" style="left:${Math.round(F.w * 0.132)}px;top:21px;z-index:40;${sys(600, 17, '#fff')}">9:41</div>
    <div class="abs" style="left:${(F.w - 125) / 2}px;top:14px;width:125px;height:37px;background:#000;border-radius:19px;z-index:40"></div>
    <div class="abs row" style="right:32px;top:25px;gap:6px;align-items:center;z-index:40">${icons}</div>`;
}
export const home = () => F.se ? '' : `<div class="abs" style="left:${(F.w - 139) / 2}px;top:${F.h - 13}px;width:139px;height:5px;border-radius:3px;background:#fff;z-index:60"></div>`;
export const ann = (x, y, t, extra) => `<div class="ann abs" style="left:${x}px;top:${y}px;${extra || ''}">${t}</div>`;

// ---- buttons (EditButtonStyle): secondary camControl/camText; small 30 (44 to the touch), large 44
export function btn(label, role, o) {
  o = o || {};
  const small = o.size === 'small';
  const face = role === 'primary' ? C.acc : role === 'secondary' ? (o.face || C.ctlOnBlack) : 'transparent';
  const col = role === 'primary' ? C.ink : role === 'secondary' ? C.t1 : C.acc;
  const st = small ? ty('footnoteStrong', col, 'white-space:nowrap') : ty('subheadlineBold', col, 'white-space:nowrap');
  const h = small ? (ax() ? 46 : 30) : 44;
  const g = o.glyph ? sym(o.glyph, small ? 14 : 18, col, o.gw || 'medium') : '';
  return `<div class="row center" ${o.id ? `id="${o.id}"` : ''} style="min-height:${h}px;padding:${ax() ? 8 : 0}px ${small ? 12 : 16}px;gap:${small ? 6 : 8}px;border-radius:${RAD}px;background:${face};${o.full ? 'width:100%;' : 'flex:none;'}${o.style || ''}">${g}<span style="${st}">${label}</span></div>`;
}

// ---- the navigation bar (one bar, record 0063): Back in saffron, an optional inline title, trailing items. The bar keeps Large type.
export function navBar(o) {
  const keep = SZ; SZ = 'L';
  try {
    const y = F.sb;
    const bg = o.scrolled ? `<div class="abs" style="left:0;top:0;width:${F.w}px;height:${navB()}px;background:#000;box-shadow:inset 0 -1px 0 ${C.line};z-index:30"></div>` : '';
    const back = `<div class="abs row" id="back" style="left:8px;top:${y}px;height:44px;align-items:center;gap:5px;z-index:31">${sym('chevron.backward', 18, C.acc, 'semibold')}<span style="${ty('barItem', C.acc, 'white-space:nowrap')}">${o.back}</span></div>`;
    const title = o.title ? `<div class="abs center" style="left:0;top:${y}px;width:${F.w}px;height:44px;z-index:31;pointer-events:none"><span id="navtitle" style="${ty('bar', C.t1)}${o.titleShift ? `;margin-left:${o.titleShift}px` : ''}">${o.title}</span></div>` : '';
    const trail = o.trail ? `<div class="abs row" id="trail" style="right:16px;top:${y}px;height:44px;align-items:center;gap:${o.gap == null ? 12 : o.gap}px;z-index:31">${o.trail}</div>` : '';
    return bg + back + title + trail;
  } finally { SZ = keep; }
}
// Save (ScriptView's confirmationAction): saffron when the words changed, barOff otherwise
export const saveItem = on => { const k = SZ; SZ = 'L'; try { return `<span id="save" style="${ty('barItem', on ? C.acc : C.barOff)}">Save</span>`; } finally { SZ = k; } };
// the mode button: one 32 pt disc on camControl over black, the glyph saffron; 44 x 44 to the touch. Script mode shows headphones, Listen mode doc.text.
export function modeButton(mode, o) {
  o = o || {};
  const g = mode === 'script' ? sym('headphones', 16, C.acc, 'semibold') : sym(o.glyph || 'doc.text', 15, C.acc, 'semibold');
  const tgt = o.targets ? `outline:1px dashed ${C.ann};outline-offset:-1px;` : '';
  return `<div class="center" id="modebtn" style="width:44px;height:44px;margin:0 -6px;flex:none;${tgt}"><div class="center" style="width:32px;height:32px;border-radius:16px;background:${C.ctlOnBlack}">${g}</div></div>`;
}
// the credits chip (AIVoiceChipView without "Voice"): ring 20, the number, the word Credits; one button that opens the credits popover. Always Large type.
export function creditsChip(left, total, o) {
  const k = SZ; SZ = 'L';
  o = o || {};
  try {
    return `<div class="row" id="credits" style="height:32px;padding:0 12px 0 7px;gap:6px;align-items:center;border-radius:16px;background:${C.ctlOnBlack};flex:none">
      ${ring(20, left, total)}<span style="${ty('subheadlineBold', C.t1, 'font-variant-numeric:tabular-nums;white-space:nowrap')}">${left}</span><span style="${ty(o.wordStyle || 'subheadline', o.wordColor || C.t2, 'white-space:nowrap')}">Credits</span></div>`;
  } finally { SZ = k; }
}

// ---- the script's text. paras: [[sentence, ...], [], ...] ([] is a typed empty line). Each sentence is one span; a paragraph joins its sentences with a space.
// o: { mode, sp, cur, word, marks: {index: 'edited'|'new'|'notmade'}, markStyle: 'underline'|'tint', caret: [sentence, charIndex] }
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export function textBlock(paras, o) {
  o = o || {};
  const sp = SPACING[o.sp || 'A'];
  const size = px('reading');
  const ls = scale(sp.ls, 'title2'), ps = scale(sp.ps || 0, 'title2');
  const pitch = size * NATURAL + ls;
  const listen = o.mode === 'listen';
  let i = 0;
  // Listen today (ListenSentenceText): one block per sentence, lineSpacing 8 and 8 above and below, the typed paragraphs dropped
  if (o.sp === 'now') {
    const blocks = paras.flat().map(s => {
      const idx = i++; const isCur = listen && idx === o.cur;
      const t = isCur && o.word ? esc(s).replace(o.word, `<span id="word" class="word">${o.word}</span>`) : esc(s);
      return `<div style="padding:${ls}px 0"><span class="s" data-i="${idx}" ${isCur ? 'id="cur"' : ''} style="color:${isCur ? C.t1 : C.t2}">${t}</span></div>`;
    }).join('');
    return `<div id="text" class="reading" style="padding:12px 20px 0 20px;font-family:'Plus Jakarta Sans';font-weight:400;font-size:${size}px;line-height:${pitch.toFixed(2)}px;--pad:0px">${blocks}</div>`;
  }
  const out = paras.map(p => {
    if (!p.length) return `<div class="para empty" style="height:${pitch.toFixed(2)}px;margin-bottom:${ps.toFixed(2)}px"></div>`;
    const spans = p.map(s => {
      const idx = i++;
      let t = esc(s);
      const isCur = listen && idx === o.cur;
      const mark = listen && o.marks ? o.marks[idx] : null;
      const tinted = isCur && mark === 'edited' && o.word;
      if (isCur && o.word && !tinted) t = t.replace(o.word, `<span id="word" class="word">${o.word}</span>`);
      if (o.caret && o.caret[0] === idx) t = t.slice(0, o.caret[1]) + '<span class="caret" id="caret"></span>' + t.slice(o.caret[1]);
      const cls = ['s'];
      if (mark) cls.push('mk-' + mark, 'ms-' + (o.markStyle || 'underline'));
      if (tinted) cls.push('tinted');
      return `<span class="${cls.join(' ')}" data-i="${idx}" ${isCur ? 'id="cur"' : ''} style="color:${isCur ? C.t1 : C.t2}">${t}</span>`;
    });
    return `<div class="para" style="margin-bottom:${ps.toFixed(2)}px">${spans.join(' ')}</div>`;
  }).join('');
  return `<div id="text" class="reading" style="padding:12px 20px 0 20px;font-family:'Plus Jakarta Sans';font-weight:400;font-size:${size}px;line-height:${pitch.toFixed(2)}px;color:${C.t2};white-space:pre-wrap;--pad:${Math.max(1, Math.round(scale(2, 'title2')))}px">${out}</div>`;
}

// ---- the page above the text: the title, the header line (words and read time, no Listen disc now), the notices, the rule
export const NOTICE = {
  free: m => `Free takes are 9 minutes long. This script reads in about ${m} minutes.`,
  long: 'Long script. A take is at most 30 minutes; split it into a few scripts.',
};
function noticeLines(kinds) {
  if (!kinds || !kinds.length) return '';
  return capped('AX1', () => {
    const gz = ax() ? Math.round(px('footnote') * 0.95) : 14;
    const first = Math.round(px('footnote') * (ax() ? 1.22 : 1.3));
    const line = k => {
      const words = k.free ? NOTICE.free(k.free) : NOTICE[k];
      const g = k.free ? 'clock' : 'exclamationmark.triangle';
      const getPro = k.free ? `<span style="flex:none;margin-left:4px;${ty('footnoteStrong', C.acc, 'white-space:nowrap')}">Get Pro</span>` : '';
      return `<div class="row" style="gap:8px;align-items:flex-start"><div class="row" style="height:${first}px;align-items:center;flex:none">${sym(g, gz, C.t2)}</div><span style="flex:1;min-width:0;${ty('footnote', C.t2)}">${words}</span>${getPro}</div>`;
    };
    return `<div class="col" id="notices" style="gap:6px;padding:2px 20px 12px">${kinds.map(line).join('')}</div>`;
  });
}
export function pageTop(o) {
  const title = `<div id="ptitle" style="padding:12px 20px;${ty('fieldTitle', o.title ? C.t1 : C.t2)}">${o.title || 'Give it a name'}</div>`;
  const header = capped('AX1', () => `<div id="hline" style="padding:0 20px 10px;${ty('subheadlineMedium', C.t2)}">${o.count}</div>`);
  return `${title}${header}${noticeLines(o.notices)}<div style="height:1px;background:${C.line};margin:0 20px;flex:none"></div>`;
}

// ---- Record (FloatingPrimary .record): recFace, 52 tall, 20 from the trailing edge, 8 above the safe area; docked full width at accessibility sizes
export function recordFloat() {
  const k = SZ; SZ = 'L';
  try {
    return `<div class="abs row center" id="record" style="right:20px;bottom:${F.home + 8}px;height:52px;padding:0 20px;gap:8px;border-radius:${RAD}px;background:${C.recFace};box-shadow:0 4px 16px rgba(0,0,0,0.5);z-index:22">${sym('record.circle', 22, C.t1, 'semibold')}<span style="${ty('button', C.t1, 'white-space:nowrap')}">Record</span></div>`;
  } finally { SZ = k; }
}
// the typing row over the keyboard (ScriptForm.typingRow): hairline, Hide keyboard 44 at the trailing edge
export function typingRow() {
  return `<div class="abs row" style="left:0;bottom:${F.kb}px;width:${F.w}px;height:44px;border-top:1px solid ${C.line};background:#000;justify-content:flex-end;align-items:center;padding-right:8px;z-index:29">
    <div class="center" style="width:44px;height:44px">${sym('keyboard.chevron.compact.down', 20, C.acc, 'semibold')}</div></div>`;
}
// ---- the iOS keyboard (dark), colours sampled from design/projects-dark/exports/03c-D-long-keyboard-up.png
export function keyboard(words) {
  const W = F.w, KB = F.kb, top = F.h - KB;
  const side = 3, g = 6, kh = 42; const kw = (W - side * 2 - g * 9) / 10;
  const key = (x, y, w, label, fn) => `<div class="abs center" style="left:${x}px;top:${y}px;width:${w}px;height:${kh}px;border-radius:5px;background:${fn ? '#464648' : '#68686C'};box-shadow:0 1px 0 rgba(0,0,0,0.35);${sys(400, label && label.length > 1 && !label.startsWith('<') ? 16 : 23, '#F5F5F5')}">${label || ''}</div>`;
  let h = `<div class="abs" id="keyboard" style="left:0;top:${top}px;width:${W}px;height:${KB}px;background:#2B2B2D;z-index:30">`;
  const sg = words || ['"hills"', 'hill', 'hills.'];
  const cw = W / 3;
  sg.forEach((s, i) => { h += `<div class="abs center" style="left:${i * cw}px;top:6px;width:${cw}px;height:34px;${sys(400, 17, '#F5F5F5')}">${s}</div>`; if (i) h += `<div class="abs" style="left:${i * cw}px;top:12px;width:1px;height:22px;background:#4A4A4C"></div>`; });
  const y1 = 50, y2 = 104, y3 = 158, y4 = 212;
  [...'qwertyuiop'].forEach((c, i) => { h += key(side + i * (kw + g), y1, kw, c); });
  [...'asdfghjkl'].forEach((c, i) => { h += key(side + (kw + g) / 2 + i * (kw + g), y2, kw, c); });
  const fw = kw * 1.32; const off3 = side + fw + (W - side * 2 - fw * 2 - 7 * kw - 6 * g) / 2;
  h += key(side, y3, fw, sym('shift', 20, '#F5F5F5', 'regular'), true);
  [...'zxcvbnm'].forEach((c, i) => { h += key(off3 + i * (kw + g), y3, kw, c); });
  h += key(W - side - fw, y3, fw, sym('delete.left', 21, '#F5F5F5', 'regular'), true);
  const nw = kw * 1.32;
  h += key(side, y4, nw, '123', true);
  h += key(side + nw + g, y4, nw, sym('face.smiling', 22, '#F5F5F5', 'regular'), true);
  const rw = kw * 2.6; const sx = side + (nw + g) * 2;
  h += key(sx, y4, W - side - rw - g - sx, 'space');
  h += key(W - side - rw, y4, rw, 'return', true);
  h += `<div class="abs" style="left:22px;top:${KB - 64}px">${sym('globe', 25, '#F5F5F5', 'regular')}</div><div class="abs" style="left:${W - 42}px;top:${KB - 66}px">${sym('mic', 24, '#F5F5F5', 'regular')}</div>`;
  return h + '</div>';
}

// ---- Listen's dock as built (ListenDock, ListenDockRow, ListenScrubber): 16 top, the row, 6, the scrubber, 4, the safe area; stops at xxLarge
const DM = {
  L: { row: 48, icon: 20, disc: 48, glyph: 20, gap: 20, tgt: 44, speed: 'subheadline', chev: 11, spPad: 12, time: 'footnote', scrub: 44 },
  XXL: { row: 56, icon: 24, disc: 56, glyph: 24, gap: 12, tgt: 48, speed: 'subheadline', chev: 13, spPad: 8, time: 'footnote', scrub: 48 },
};
export function dock(o) {
  o = o || {};
  return capped('XXL', () => {
    const m = SZ === 'XXL' ? DM.XXL : DM.L;
    const t = (g, lbl) => `<div class="center" title="${lbl}" style="width:${m.tgt}px;height:${m.tgt}px;flex:none">${sym(g, m.icon, C.t1, 'semibold')}</div>`;
    const play = `<div class="center" style="width:${m.disc}px;height:${m.disc}px;border-radius:50%;background:${C.acc};flex:none">${sym(o.playing ? 'pause.fill' : 'play.fill', m.glyph, C.ink, 'semibold', o.playing ? '' : 'margin-left:2px')}</div>`;
    const speed = `<div class="row" style="height:44px;padding:0 ${m.spPad}px;gap:4px;align-items:center;flex:none"><span style="${ty(m.speed, C.t1)}">${o.speed || '1x'}</span>${sym('chevron.up.chevron.down', m.chev, C.t2, 'semibold')}</div>`;
    const row = `<div class="row" style="height:${m.row}px;align-items:center;padding:0 8px;position:relative">
      <div class="row" style="flex:1 1 0;justify-content:flex-start">${t('arrow.counterclockwise', 'Start over')}</div>
      <div class="row" style="gap:${m.gap}px;align-items:center;flex:none">${t('backward.end.fill', 'Previous sentence')}${play}${t('forward.end.fill', 'Next sentence')}</div>
      <div class="row" style="flex:1 1 0;justify-content:flex-end">${speed}</div></div>`;
    const [el, tot, f] = o.pos || ['0:00', '0:58', 0];
    const time = s => `<span style="${ty(m.time, C.t2, 'font-variant-numeric:tabular-nums')}">${s}</span>`;
    const scrub = `<div class="col" style="min-height:${m.scrub}px;padding:6px 20px 0 20px;gap:2px"><div style="position:relative;height:12px"><div class="abs" style="left:0;right:0;top:4px;height:4px;border-radius:2px;background:${C.ctl};overflow:hidden"><div style="width:${(f * 100).toFixed(1)}%;height:100%;background:#fff"></div></div></div><div class="row" style="justify-content:space-between">${time(el)}${time(tot)}</div></div>`;
    return `<div class="abs col" id="dock" style="left:0;bottom:0;width:${F.w}px;background:${C.camBg};box-shadow:inset 0 1px 0 ${C.line};padding:16px 0 ${4 + F.home}px 0;gap:6px;z-index:20">${row}${scrub}</div>`;
  });
}
// ---- the voice chip above the dock, one size up (founder 2026-12-23): "Voice:" quiet, the name strong, the chevron; 36 face, 44 to the touch; stops at xxLarge
export function voiceChip(name, o) {
  o = o || {};
  return capped('XXL', () => {
    const big = SZ === 'XXL';
    const face = big ? 44 : 36;
    return `<div class="row" id="vchip" style="height:${face}px;padding:0 14px;gap:6px;align-items:center;border-radius:${face / 2}px;background:${C.ctlOnBlack};box-shadow:inset 0 0 0 1px ${C.line},0 6px 20px rgba(0,0,0,0.6);flex:none">
      <span style="${ty('subheadlineMedium', C.t2, 'white-space:nowrap')}">Voice:</span><span style="${ty('subheadline', C.t1, 'white-space:nowrap')}">${name}</span>${sym('chevron.up.chevron.down', big ? 14 : 12, C.t2, 'semibold', 'margin-left:2px')}</div>`;
  });
}
// the chip as built today, for the board: the name and the chevron, footnoteStrong, 32 face
export function voiceChipToday(name) {
  return `<div class="row" style="height:32px;padding:0 12px;gap:6px;align-items:center;border-radius:16px;background:${C.ctlOnBlack};box-shadow:inset 0 0 0 1px ${C.line};flex:none"><span style="${ty('footnoteStrong', C.t1, 'white-space:nowrap')}">${name}</span>${sym('chevron.up.chevron.down', 11, C.t2, 'semibold')}</div>`;
}
// ---- the voice bar (AIVoiceBarView): camControl over black, 1 pt camLine edge, shadow, 12 from the sides; capped at accessibility1
export function voiceBar(b) {
  return capped('AX1', () => {
    const gz = 18;
    const glyph = `<div class="row center" style="width:24px;height:${Math.round(px('subheadline') * 1.3)}px;flex:none">${sym(b.glyph, gz, b.glyphCol || C.acc)}</div>`;
    const close = b.close ? `<div class="center" style="width:44px;height:44px;margin:-12px -12px -12px 0;flex:none">${sym('xmark', 15, C.t2)}</div>` : '';
    const button = b.button ? `<div class="row" style="padding-top:10px">${btn(b.button, 'secondary', { size: 'small', face: C.ctl })}</div>` : '';
    return `<div id="voicebar" class="col" style="width:${F.w - 24}px;background:${C.ctlOnBlack};border-radius:${RAD}px;padding:12px 14px;box-shadow:inset 0 0 0 1px ${C.line},0 6px 20px rgba(0,0,0,0.6)">
      <div class="row" style="gap:10px;align-items:flex-start">${glyph}<div class="col" style="flex:1;gap:2px;min-width:0"><span style="${ty('subheadline', C.t1)}">${b.title}</span>${b.detail ? `<span style="${ty('footnote', C.t2)}">${b.detail}</span>` : ''}${button}</div>${close}</div></div>`;
  });
}
export const BARS = {
  edited: { glyph: 'pencil', title: 'Your script changed', detail: "2 sentences need Zoe's voice again. 9 credits.", button: 'Regenerate' },
  free: { glyph: 'waveform', title: 'Your scripts read with the iPhone voice', detail: 'AI voices come with Pro.', button: 'Make AI voice', close: true },
};
// the pause pill (ListenPausePill)
export function pausePill(t) {
  return capped('XXL', () => `<div id="pill" style="display:inline-flex;align-items:center;min-height:32px;padding:6px 14px;border-radius:16px;background:${C.ctlOnBlack};box-shadow:inset 0 0 0 1px ${C.line},0 6px 20px rgba(0,0,0,0.6);${ty('footnoteStrong', C.t1, 'text-align:center')}">${t}</div>`);
}

// ---- the Script page in either mode.
// o: { mode: 'script'|'listen', z, sp, title, count, notices, paras, save, keyboard, scroll, follow, cur, word, playing, pos, marks, markStyle, caret,
//      credits: [left, total] | null, voice, bar, pill, record ('rest'|'hidden'), extra, targets, glyph }
export function scriptPage(o) {
  setZ(o.z || 'L');
  const W = F.w, H = F.h, N = navB();
  const listen = o.mode === 'listen';
  const kb = !listen && !!o.keyboard;
  const page = `<div class="abs" id="page" data-scroll="${o.scroll || 0}" data-follow="${o.follow ? (ax() ? 'top' : '0.3') : ''}" style="left:0;top:${N}px;width:${W}px;bottom:0;overflow:hidden;z-index:1">
    <div class="col" id="pageinner" style="transform:translateY(${-(o.scroll || 0)}px)">${pageTop(o)}${textBlock(o.paras, o)}<div style="height:400px"></div></div></div>`;
  let trail;
  if (listen) trail = `${o.credits ? creditsChip(o.credits[0], o.credits[1]) : ''}${modeButton('listen', o)}`;
  else trail = `${saveItem(!!o.save)}${modeButton('script', o)}`;
  const nav = navBar({ back: o.back || 'Takes', title: o.navTitle, trail, scrolled: (o.scroll || 0) > 0 || o.follow, gap: listen ? 8 : 16 });
  let foot = '';
  if (listen) {
    const stack = [o.pill ? `<div class="row" style="justify-content:center;padding:0 16px 8px">${pausePill(o.pill)}</div>` : '',
      o.bar ? `<div class="row" style="justify-content:center;padding-bottom:8px">${voiceBar(o.bar)}</div>` : '',
      `<div class="row" style="justify-content:flex-end;padding:4px 12px 4px">${voiceChip(o.voice || 'Zoe')}</div>`].join('');
    foot = `<div class="abs col" id="float" style="left:0;width:${W}px;z-index:21">
      <div id="fade" style="height:28px;background:linear-gradient(to bottom, rgba(0,0,0,0), #000)"></div><div style="background:#000">${stack}</div></div>${dock(o)}`;
  } else if (kb) {
    foot = typingRow() + keyboard(o.kbWords);
  } else if (o.record !== 'hidden') {
    foot = recordFloat();
  }
  const html = `<div class="screen" id="screen" style="width:${W}px;height:${H}px;background:#000;position:relative;overflow:hidden">${page}${nav}${foot}${statusBar()}${home()}${o.extra || ''}</div>`;
  setZ('L');
  return html;
}

// ---- a take card (TakeRow as built)
export function takeCard(o) {
  return `<div class="row" style="height:80px;border-radius:${RAD}px;background:${C.camBg};align-items:center;padding:0 2px 0 8px;gap:12px">
    <div style="width:64px;height:64px;border-radius:6px;background:url(assets/images/${o.img}) center/cover;flex:none"></div>
    <div class="col" style="flex:1;min-width:0;gap:2px"><div class="row" style="gap:6px;align-items:center"><span style="${ty('row', C.t1)}">${o.name}</span>${o.star ? sym('star.fill', 14, C.acc) : ''}</div><span style="${ty('captionMedium', C.t2)}">${o.detail}</span></div>
    <div class="center" style="width:44px;height:44px;flex:none">${sym('ellipsis', 18, C.t2, 'semibold')}</div></div>`;
}
// ---- the Takes page, new header: large title "Takes" like Projects; the project's title row (fieldTitle, wraps) with Script trailing; Select; cards
export function takesPage(o) {
  setZ(o.z || 'L');
  const W = F.w, N = navB();
  const margin = W > 400 ? 20 : 16;
  const scriptBtn = btn('Script', 'secondary', { size: 'small', glyph: 'doc.text', gw: 'semibold', id: 'scriptbtn' });
  const titleRow = `<div class="row" id="titlerow" style="padding:6px 20px 4px;gap:12px;align-items:flex-start">
      <span id="ptitle" style="flex:1;min-width:0;${ty('fieldTitle', C.t1)}">${o.title}</span>
      <div class="row" style="height:${Math.round(px('fieldTitle') * (ax() ? 1.22 : 1.3))}px;align-items:center;flex:none">${scriptBtn}</div></div>`;
  const nav = navBar({ back: 'Projects' });
  const large = `<div id="largetitle" style="padding:3px ${margin}px 0;height:52px;${capped('L', () => ty('largeTitle', C.t1))}">Takes</div>`;
  const body = `<div class="abs col" style="left:0;top:${N}px;width:${W}px">${large}${titleRow}
    <div class="row" style="height:44px;padding:0 20px;justify-content:flex-end;align-items:center"><span style="${ty('subheadline', C.acc)}">Select</span></div>
    <div class="col" style="gap:10px;padding:0 20px">${o.cards.map(takeCard).join('')}</div></div>`;
  const html = `<div class="screen" id="screen" style="width:${W}px;height:${F.h}px;background:#000;position:relative;overflow:hidden">${body}${nav}${recordFloat()}${statusBar()}${home()}${o.extra || ''}</div>`;
  setZ('L');
  return html;
}
