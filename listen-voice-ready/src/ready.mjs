// ready.mjs - listen-voice-ready (founder's walk, 2026-12-18): the voice chip floating above the dock with its menu of ready voices,
// the voice sheet's three filter dropdowns (accent, gender, age), the "Made" badge, and the notice band that goes away.
// Builds on lib.mjs (tokens, type, symbols) and dock.mjs, copied from design/listen-voice-picker/src.
import { W, H, C, RAD, ty, px, ax, sym, flag, COUNTRY } from './lib.mjs';

const JK = "'Plus Jakarta Sans'";
const SF = "-apple-system,'SF Pro Text',system-ui";
const dash = o => (o && o.targets ? `outline:1px dashed ${C.ann};outline-offset:-1px;` : '');

// ---- the voice chip: "<name> · <kind>" + chevron.up.chevron.down on a capsule, camControl over black, camLine edge, the pill's shadow.
// Large: face 32 tall, padding 0 12, gap 6, name footnoteStrong 13 camText, kind footnote 13 camText2, chevron 11 semibold camText2.
// xxLarge cap: 17 pt text, face 40, chevron 13. The 44 pt touch target is the face grown 6 pt above and below (dashed with targets).
export function chip(v, o) {
  o = o || {};
  const cap = !!o.cap;
  const fz = cap ? 17 : 13, lh = cap ? 21 : 17, fh = cap ? 40 : 32, cz = cap ? 13 : 11;
  const kind = v.ai ? 'AI voice' : 'iPhone voice';
  const text = `<span class="chiptext" style="font-family:${JK};font-size:${fz}px;line-height:${lh}px;white-space:nowrap"><span style="font-weight:600;color:${C.t1}">${v.name}</span><span class="chipkind" style="font-weight:500;color:${C.t2}">&nbsp;·&nbsp;${kind}</span></span>`;
  const face = `<div id="${o.id || 'chip1'}" class="row" title="Voice: ${v.name}, ${kind}" style="height:${fh}px;padding:0 12px;gap:6px;align-items:center;border-radius:${fh / 2}px;background:${C.ctlOnBlack};box-shadow:inset 0 0 0 1px ${C.line},0 6px 20px rgba(0,0,0,0.6);flex:none;${o.pressed ? 'opacity:0.7;' : ''}">${text}${sym('chevron.up.chevron.down', cz, C.t2, 'semibold')}</div>`;
  const tgt = o.targets ? `<div class="abs" style="left:-2px;right:-2px;top:${-(44 - fh) / 2}px;bottom:${-(44 - fh) / 2}px;${dash(o)}"></div>` : '';
  return `<div style="position:relative;display:inline-flex">${face}${tgt}</div>`;
}
// the chip's row on a screen: trailing, 12 pt from the screen edge (the voice bar's edge), its face 8 pt above the dock. The page script places it.
export function chipRow(v, o) {
  o = o || {};
  return `<div id="chiprow" class="abs row" style="left:0;width:${W}px;justify-content:flex-end;padding-right:12px;z-index:26">${chip(v, o)}</div>`;
}

// ---- the iOS menu (SwiftUI Menu, dark, as iOS 18 draws it). items:
//   { head: 'Title' }                         a section title
//   { sep: true }                             the thick gap between sections
//   { t, sub, check, icon, flag }             an item; check draws the leading checkmark; icon a trailing SF Symbol
// o: { x, y | bottom, w, indent (true when the menu has a checkmark anywhere: every title moves right) }
export function iosMenu(items, o) {
  o = o || {};
  const indent = o.indent !== false;
  const lead = indent ? 40 : 16;
  const rows = [];
  let prevItem = false;
  for (const it of items) {
    if (it.sep) { rows.push(`<div style="height:8px;background:rgba(0,0,0,0.28);flex:none"></div>`); prevItem = false; continue; }
    if (it.head) { rows.push(`<div style="padding:10px 16px 6px ${lead}px;${`font-family:${SF};font-weight:400;font-size:13px;line-height:18px;color:rgba(235,235,245,0.6)`}">${it.head}</div>`); prevItem = false; continue; }
    const hair = prevItem ? `border-top:0.5px solid rgba(255,255,255,0.14);` : '';
    const check = indent ? `<div class="abs center" style="left:12px;top:0;bottom:0;width:20px">${it.check ? sym('checkmark', 15, '#fff', 'semibold') : ''}</div>` : '';
    const fl = it.flag ? `<span style="font-family:'Apple Color Emoji';font-size:16px;margin-right:6px">${it.flag}</span>` : '';
    const sub = it.sub ? `<span style="font-family:${SF};font-weight:400;font-size:13px;line-height:17px;color:rgba(235,235,245,0.6)">${it.sub}</span>` : '';
    const icon = it.icon ? `<div class="center" style="width:22px;flex:none">${sym(it.icon, 17, '#fff', it.iconW || 'regular')}</div>` : '';
    rows.push(`<div class="row" style="position:relative;min-height:44px;padding:${it.sub ? 9 : 11}px 16px ${it.sub ? 9 : 11}px ${lead}px;gap:10px;align-items:center;${hair}${it.hi ? 'background:rgba(255,255,255,0.10);' : ''}">${check}
      <div class="col" style="flex:1;min-width:0;gap:1px"><span style="font-family:${SF};font-weight:400;font-size:17px;line-height:22px;color:#fff;white-space:nowrap">${fl}${it.t}</span>${sub}</div>${icon}</div>`);
    prevItem = true;
  }
  const pos = o.bottom != null ? `bottom:${o.bottom}px;` : `top:${o.y}px;`;
  const place = o.right != null ? `right:${o.right}px;` : `left:${o.x}px;`;
  const data = (o.anchor ? ` data-anchor="${o.anchor}"` : '') + (o.below ? ' data-below="1"' : '') + (o.lead ? ' data-lead="1"' : '');
  return `<div id="${o.id || 'menu'}"${data} class="abs col" style="${place}${pos}width:${o.w || 250}px;border-radius:13px;overflow:hidden;background:rgba(37,37,37,0.94);backdrop-filter:blur(30px);box-shadow:0 10px 40px rgba(0,0,0,0.65),inset 0 0 0 0.5px rgba(255,255,255,0.08);z-index:60">${rows.join('')}</div>`;
}

// the chip's menu. s: { ai:[{name, made, total}], aiSel, iphone:[{name, label, quality}], iphoneSel }
export function voiceMenuItems(s) {
  const items = [];
  if (s.ai && s.ai.length) {
    items.push({ head: 'AI voices for this script' });
    for (const v of s.ai) items.push({ t: v.name, sub: v.made < v.total ? `${v.made} of ${v.total} sentences` : '', check: s.aiSel === v.name });
    items.push({ sep: true });
  }
  items.push({ head: 'iPhone voices' });
  for (const v of s.iphone) items.push({ t: v.name, sub: `${v.label} · ${v.quality}`, check: !s.aiSel && s.iphoneSel === v.name });
  items.push({ sep: true });
  items.push({ t: 'More voices…', icon: 'person.wave.2' });
  return items;
}

// ---- the "Made" badge after a name in the voice sheet: the quality badge's shape (height 18, radius 4, padding 0 6, captionStrong),
// mint face and camBg ink, like "Enhanced" on the iPhone tab: audio for this script is on the phone.
export function madeBadge() {
  // at accessibility sizes the face grows with its text (min height 18, padding 2 8), capped at AX1 like Select
  if (ax()) return `<span class="made" style="min-height:18px;padding:2px 8px;border-radius:4px;flex:none;background:${C.mint};${ty('captionStrong', C.camBg, 'white-space:nowrap', 'AX1')}">Made</span>`;
  return `<span class="made" style="height:18px;padding:0 6px;border-radius:4px;flex:none;background:${C.mint};${ty('captionStrong', C.camBg, 'line-height:18px;white-space:nowrap', 'AX1')}">Made</span>`;
}

// ---- the filter row: three dropdowns (SwiftUI Menu), leading. Each: face 32 (44 touch), radius 8, camControl on camBg, padding 0 10 0 12,
// footnoteStrong 13 camText, chevron.up.chevron.down 11 camText2. ViewThatFits: one row; else the accent alone, then gender and age.
export const AGE = { Y: 'Young', M: 'Middle-aged', E: 'Elderly' };
export const AGE_COUNT = { Y: 44, M: 125, E: 7 }, GENDER_COUNT = { F: 81, M: 95 };
function dd(label, o, id) {
  const A = ax();
  return `<div class="row ddb" ${id ? `id="${id}"` : ''} style="${A ? 'min-height:44px' : 'height:32px'};padding:0 10px 0 12px;gap:6px;align-items:center;border-radius:8px;background:${C.ctlOnCamBg};flex:none;${o && o.open ? `box-shadow:inset 0 0 0 1.5px ${C.acc};` : ''}${dash(o)}">${label}${sym('chevron.up.chevron.down', 11, C.t2, 'semibold')}</div>`;
}
export function filters3(o) {
  o = o || {};
  const A = ax();
  const t = s => `<span style="${ty('footnoteStrong', C.t1, 'white-space:nowrap', 'AX1')}">${s}</span>`;
  const acc = dd(o.accent ? `${flag(o.accent, 15)}${t(COUNTRY[o.accent])}` : t('All accents'), { open: o.open === 'accent', targets: o.targets }, 'ddAccent');
  const gen = dd(t(o.gender ? (o.gender === 'F' ? 'Female' : 'Male') : 'All genders'), { open: o.open === 'gender', targets: o.targets }, 'ddGender');
  const age = dd(t(o.age ? AGE[o.age] : 'All ages'), { open: o.open === 'age', targets: o.targets }, 'ddAge');
  if (A) return `<div class="col" id="filters" style="padding-top:14px;gap:8px;align-items:flex-start">${acc}${gen}${age}</div>`;
  // .filt3 is measured by the page script: it adds .wrap (accent on its own line) when the three do not fit one row
  return `<div class="filt3" id="filters" style="padding-top:14px"><div class="frow1 row" style="gap:8px;align-items:center">${acc}<div class="frest row" style="gap:8px;align-items:center">${gen}${age}</div></div></div>`;
}
// the empty result (the built empty state, its copy extended for age): "No <age> <gender> voices from <country> yet." + one button
export function emptyCopy(o) {
  const words = [o.age ? AGE[o.age].toLowerCase() : '', o.gender ? (o.gender === 'F' ? 'female' : 'male') : ''].filter(Boolean).join(' ');
  const line = o.accent ? `No ${words} voices from ${COUNTRY[o.accent]} yet.` : `No ${words} voices yet.`;
  return { line: line.replace(/\s+/g, ' '), button: o.accent ? `Show all from ${COUNTRY[o.accent]}` : 'Show all voices' };
}

// ---- the notice band as built (NoticeBand: glyph 14, footnote message camText, the action under it in footnoteStrong accent, camControl face)
export function noticeBand(msg, action) {
  return `<div class="row" style="gap:8px;align-items:flex-start;padding:10px 12px;border-radius:${RAD}px;background:${C.ctlOnBlack};margin-bottom:4px">
    <div style="padding-top:2px">${sym('speaker.wave.2', 14, C.t2, 'medium')}</div>
    <div class="col" style="flex:1;gap:6px"><span style="${ty('footnote', C.t1)}">${msg}</span><span style="${ty('footnoteStrong', C.acc)}">${action}</span></div></div>`;
}
