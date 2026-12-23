// lib.mjs - slice 12b (Storage and Privacy): tokens, the app's type scale with its Dynamic Type sizes, and the parts, as HTML strings.
// The HTML fallback for pen.dev (its plan limit was reached on 2026-11-23). Geometry, sizes and parts follow design/pro/scripts/lib.js and
// design/select-delete/scripts/lib.js (read only), which follow sayfie-app as built. iPhone XR 414 x 896 pt; 1 CSS px = 1 pt; exported at 2x.
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- tokens (Assets.xcassets)
export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', accHC: '#FFC766', accD: '#D0913A',
  ink: '#2E2008', mint: '#43A213', rec: '#E1573A', ann: '#5AC8FA',
};
export const RAD = 8, RMARK = 4, RPIC = 6;

// ---- the type scale (Theme+Type.swift): family, weight, size at Large, the iOS text style it scales with
const TSTY = {
  largeTitle: ['br', 700, 34, 'largeTitle'], title: ['br', 700, 28, 'title1'], title2: ['br', 700, 22, 'title2'], headline: ['br', 600, 20, 'title3'],
  bar: ['br', 600, 18, 'headline'], barCompact: ['br', 600, 16, 'callout'], body: ['jk', 400, 17, 'body'], bodyStrong: ['jk', 600, 17, 'body'],
  button: ['jk', 700, 17, 'body'], subheadline: ['jk', 600, 15, 'subhead'], subheadlineMedium: ['jk', 500, 15, 'subhead'], subheadlineBold: ['jk', 700, 15, 'subhead'],
  row: ['jk', 500, 14, 'callout'], rowBold: ['jk', 700, 14, 'callout'], footnote: ['jk', 500, 13, 'footnote'], footnoteStrong: ['jk', 600, 13, 'footnote'],
  footnoteBold: ['jk', 700, 13, 'footnote'], caption: ['jk', 700, 12, 'caption1'], captionMedium: ['jk', 500, 12, 'caption1'], captionStrong: ['jk', 600, 12, 'caption1'],
};
// Apple's point sizes per text style at Large and AX5 (UIFontMetrics scales each Theme style by its text style's ratio)
const UIS = {
  L: { largeTitle: 34, title1: 28, title2: 22, title3: 20, headline: 17, body: 17, callout: 16, subhead: 15, footnote: 13, caption1: 12, caption2: 11 },
  AX5: { largeTitle: 60, title1: 58, title2: 56, title3: 55, headline: 53, body: 53, callout: 51, subhead: 49, footnote: 44, caption1: 43, caption2: 40 },
};
let SZ = 'L';
export const setZ = z => { SZ = z; };
export const ax = () => SZ !== 'L';
export function px(name, z) { const t = TSTY[name]; z = z || SZ; return Math.round(t[2] * UIS[z][t[3]] / UIS.L[t[3]] * 2) / 2; }
export function ty(name, color, extra) {
  const t = TSTY[name]; const s = px(name); const lh = t[0] === 'br' ? 1.2 : (SZ === 'L' ? 1.3 : 1.22);
  const fam = t[0] === 'br' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'";
  return `font-family:${fam};font-weight:${t[1]};font-size:${s}px;line-height:${lh};font-variation-settings:'opsz' ${t[2]};color:${color || C.t1};${extra || ''}`;
}
export const sys = (w, s, color, extra) => `font-family:-apple-system,'SF Pro Text',system-ui;font-weight:${w};font-size:${s}px;line-height:1.25;color:${color};${extra || ''}`;

// ---- icons: Lucide stand-ins for the SF Symbols named in spec.md
const iconCache = {};
export function icon(name, size, color, o) {
  o = o || {};
  if (!iconCache[name]) iconCache[name] = fs.readFileSync(path.join(HERE, 'assets/icons', name + '.svg'), 'utf8').replace(/<!--.*?-->/s, '').trim();
  let svg = iconCache[name].replace(/class="[^"]*"/, '').replace(/width="24"/, `width="${size}"`).replace(/height="24"/, `height="${size}"`)
    .replace(/stroke-width="2"/, `stroke-width="${o.sw || 2}"`);
  if (o.fill) svg = svg.replace(/fill="none"/, `fill="${color}"`);
  return `<span class="ic" style="width:${size}px;height:${size}px;color:${color};${o.style || ''}" title="${o.sym || name}">${svg}</span>`;
}
export const spinner = (size, color) => icon('loader', size || 16, color || C.t2, { sym: 'ProgressView' });

// ---- the frame of a screen
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
export function statusBar() {
  return `<div class="abs" style="left:37px;top:14px;${sys(600, 17, '#fff')}">9:41</div>
  <div class="abs" style="left:103px;top:-1px;width:208px;height:31px;background:#000;border-radius:0 0 20px 20px"></div>
  <div class="abs row" style="left:318px;top:15px;gap:5px">${icon('signal', 17, '#fff')}${icon('wifi', 17, '#fff')}${icon('battery-full', 24, '#fff', { style: 'margin-top:-3px' })}</div>`;
}
export const home = h => `<div class="abs" style="left:140px;top:${h - 14}px;width:134px;height:5px;border-radius:3px;background:#fff"></div>`;
// the navigation bar (y 44, 44 tall): Back at the leading edge, the gear at the trailing edge, the inline title once scrolled
export function navBar(o) {
  o = o || {};
  let s = `<div class="abs" style="left:0;top:${o.inline ? 0 : 44}px;width:414px;height:${o.inline ? 88 : 44}px;${o.inline ? 'background:#000;border-bottom:0.5px solid ' + C.line + ';' : ''}"></div>`;
  if (o.back) s += `<div class="abs row" style="left:6px;top:52px;gap:0;align-items:center">${icon('chevron-left', 28, C.acc)}<span style="${ty('bodyStrong', C.acc, 'font-size:17px;line-height:1.2')}">${o.back}</span></div>`;
  if (o.gear) s += `<div class="abs center" style="left:352px;top:44px;width:44px;height:44px${o.gearOp ? ';opacity:' + o.gearOp : ''}">${icon('settings', 24, C.acc, { sym: 'gearshape' })}</div>`;
  if (o.inline) s += `<div class="abs center" style="left:87px;top:44px;width:240px;height:44px;${ty('bar', C.t1, 'font-size:18px')}">${o.inline}</div>`;
  return s;
}
// a screen: status bar, bar, a scroll area from y 88 (scrollTo: an element id put at the scroll area's top, minus off)
export function screen(o, body, over) {
  const h = o.h || 896; const auto = o.h === 'auto';
  const scroll = `<div class="scroll" id="scroll" data-to="${o.scrollTo || ''}" data-off="${o.off || 0}" style="${auto ? 'position:relative;margin-top:88px;' : 'position:absolute;left:0;top:88px;height:' + (h - 88) + 'px;overflow:hidden;'}width:414px">
    <div class="col" style="padding:0 20px ${o.padBottom != null ? o.padBottom : 120}px 20px">${o.noTitle ? '' : largeTitle(o.title)}${body}</div></div>`;
  return `<div class="screen" id="screen" style="width:414px;${auto ? 'min-height:896px;' : 'height:' + h + 'px;'}background:${o.bg || '#000'};position:relative;overflow:hidden" data-auto="${auto ? 1 : 0}">
   ${scroll}${navBar(o.nav)}${statusBar()}${over || ''}${auto ? '<div id="home-auto"></div>' : home(h)}</div>`;
}
export function largeTitle(t) { return `<div style="padding:5px 0 ${SZ === 'L' ? 18 : 22}px 0;${ty('largeTitle', C.t1, SZ === 'L' ? '' : 'font-size:56px')}">${t}</div>`; }
export const gap = h => `<div style="height:${h}px;flex:none"></div>`;
// a cyan label (annotation, never UI)
export const ann = (x, y, t, w) => `<div class="ann abs" style="left:${x}px;top:${y}px;${w ? 'width:' + w + 'px;' : ''}">${t}</div>`;
export const annInline = t => `<div class="ann" style="align-self:flex-start;margin:6px 0">${t}</div>`;
// the XR screen's lower edge on a frame drawn taller than the screen
export const fold = (y) => `<div class="abs" style="left:0;top:${y || 895}px;width:414px;height:2px;background:${C.ann}"></div>${ann(200, (y || 895) + 6, '896: the XR screen ends here, the rest scrolls')}`;

// ---- Settings-style groups (camBg, radius 8, rows 52, hairlines inset 16, headers footnoteStrong camText2, footers captionMedium camText2)
export const sectionHead = (t, trail) => `<div class="${ax() ? 'vcol' : 'row'}" style="padding:0 16px 8px 16px;${ax() ? 'align-items:flex-start;gap:2px;' : ''}justify-content:space-between;${ax() ? '' : 'align-items:flex-end;gap:12px'}"><span style="${ty('footnoteStrong', C.t2)}">${t}</span>${trail ? `<span style="${ty('footnoteStrong', C.t2, 'white-space:nowrap')}">${trail}</span>` : ''}</div>`;
export const sectionFoot = t => `<div style="padding:8px 16px 0 16px;${ty('captionMedium', C.t2)}">${t}</div>`;
export const hair = inset => `<div style="height:1px;margin-left:${inset == null ? 16 : inset}px;background:${C.line};flex:none"></div>`;
export const group = (rows, o) => `<div class="vcol" style="background:${C.camBg};border-radius:${RAD}px;overflow:hidden${o && o.style ? ';' + o.style : ''}">${rows.join('')}</div>`;
export const groupH = (rows, inset) => group(rows.flatMap((r, i) => i ? [hair(inset), r] : [r]));
// a row with an optional value and chevron: label row camText, value row camText2, chevron 16 camText2; at accessibility sizes the value goes under the label
export function chevronRow(label, o) {
  o = o || {}; const A = ax();
  const val = o.spin ? spinner(16) : (o.value != null ? `<span style="${ty('row', o.valueColor || C.t2, 'white-space:nowrap')}">${o.value}</span>` : '');
  const pre = o.pre || '';
  const chev = o.chevron === false ? '' : icon('chevron-right', A ? 22 : 16, C.t2, { sym: 'chevron.right' });
  if (A) return `<div class="row" style="padding:14px 12px 14px 16px;gap:8px;align-items:center${o.op ? ';opacity:' + o.op : ''}"><div class="vcol" style="flex:1;gap:4px"><span style="${ty('row', C.t1)}">${label}</span>${(pre || val) ? `<div class="row" style="gap:6px;align-items:center">${pre}${val}</div>` : ''}</div>${chev}</div>`;
  return `<div class="row" style="height:52px;padding:0 12px 0 16px;gap:8px;align-items:center${o.op ? ';opacity:' + o.op : ''}"><span style="flex:1;${ty('row', C.t1)}">${label}</span>${pre}${val}${chev}</div>`;
}
// an action row: subheadline accent, 52 tall, no chevron (Settings' Redeem a code, Restore Purchases)
export function actionRow(label, o) {
  o = o || {}; const A = ax();
  const inner = o.spin ? `${spinner(16)}<span style="${ty('subheadline', C.t2)}">${o.spinLabel}</span>` : `<span style="flex:1;${ty('subheadline', o.color || C.acc)}">${label}</span>${o.trail || ''}`;
  return `<div class="row" style="${A ? 'padding:14px 16px' : 'height:52px;padding:0 16px'};gap:8px;align-items:center${o.op ? ';opacity:' + o.op : ''}">${inner}</div>`;
}

// ---- buttons (EditButtonStyle): primary accent/accentInk, secondary camControl/camText, destructive rec outline, text accent
export function btn(label, role, o) {
  o = o || {}; const A = ax(); const small = o.size === 'small';
  const face = role === 'primary' ? C.acc : role === 'secondary' ? C.ctl : 'transparent';
  const col = role === 'primary' ? C.ink : role === 'secondary' ? C.t1 : role === 'destructive' ? C.rec : C.acc;
  const st = small ? ty('footnoteStrong', col) : ty('subheadlineBold', col);
  const h = small ? 30 : 44;
  const ic = o.icon ? icon(o.icon, small ? (A ? 28 : 14) : 18, col, { sw: 2.4, sym: o.sym }) : '';
  return `<div class="row center" style="${A ? 'padding:12px 14px;' : `height:${h}px;padding:0 ${small ? 10 : 16}px;`}gap:${small ? 5 : 8}px;border-radius:${RAD}px;background:${face};${role === 'destructive' ? 'box-shadow:inset 0 0 0 1px ' + C.rec + ';' : ''}${o.full || A ? 'width:100%;box-sizing:border-box;' : ''}${o.op ? 'opacity:' + o.op + ';' : ''}">${o.spin ? spinner(14, col) : ic}<span style="${st};${A ? '' : 'white-space:nowrap'}">${label}</span></div>`;
}

// ---- NoticeBand (as built: camControl, radius 8, padding 10 / 12, glyph 14) with 12a's title line; the action as built (footnoteStrong accent, under the lines)
export function notice(o) {
  const A = ax(); const gz = A ? Math.round(px('footnote') * 0.95) : 14;
  return `<div class="row" style="background:${C.ctl};border-radius:${RAD}px;padding:10px 12px;gap:8px;align-items:flex-start${o.edge ? ';box-shadow:inset 0 0 0 1px ' + C.line : ''}">
   <div class="row" style="height:${Math.round(px('footnote') * (A ? 1.22 : 1.3))}px;align-items:center;flex:none">${icon(o.glyph, gz, o.glyphCol || C.t2, { sym: o.sym })}</div>
   <div class="vcol" style="flex:1;gap:2px">${o.title ? `<span style="${ty('footnoteStrong', C.t1)}">${o.title}</span>` : ''}<span style="${ty('footnote', o.title ? C.t2 : (o.msgCol || C.t1))}">${o.message}</span>
   ${o.action ? `<div class="row" style="padding-top:6px;gap:6px;align-items:center${o.actionOp ? ';opacity:' + o.actionOp : ''}">${o.actionSpin ? spinner(14, C.t2) : ''}<span style="${ty('footnoteStrong', o.actionSpin ? C.t2 : C.acc)}">${o.action}</span></div>` : ''}</div></div>`;
}

// ---- the Plan section (12a as built: design/pro 02a)
export function planMonth() {
  const A = ax();
  const card = `<div class="vcol" style="padding:16px">
    <div class="${A ? 'vcol' : 'row'}" style="justify-content:space-between;align-items:${A ? 'flex-start' : 'center'};gap:${A ? 4 : 12}px"><span style="${ty('headline', C.t1)}">Welcome Month</span><span style="${ty('rowBold', C.acc, 'white-space:nowrap')}">12 days left</span></div>
    ${gap(6)}<span style="${ty('row', C.t2)}">Every Pro tool is open until 15 December. No card, nothing to cancel. After that, Sayfie stays free.</span>
    ${gap(14)}${btn('Get Pro', 'primary', { full: true })}${gap(6)}<span style="${ty('captionMedium', C.t2, 'text-align:center')}">One payment of $19.00. Not a subscription.</span></div>`;
  return group([card, hair(0), actionRow('Redeem a code'), hair(), actionRow('Restore Purchases')]);
}
export const PROMISE = 'Your voice, your videos and your scripts stay on your phone. No account. No tracking.';

// ---- the Storage page's parts
const IMG = n => `assets/images/${n}`;
// TakeThumbnail as built: 64 square, radius 6, the badge (12 camText on black 60%, radius 4) at its bottom-leading corner
export function thumb(o) {
  o = o || {}; const s = o.size || 64;
  const badge = o.badge ? `<div class="abs center" style="left:4px;bottom:4px;width:18px;height:18px;border-radius:${RMARK}px;background:rgba(0,0,0,0.6)">${icon(o.badge, 12, C.t1, { sw: 2.4 })}</div>` : '';
  if (o.dual) return `<div style="position:relative;flex:none;width:${s}px;height:${s}px;border-radius:${RPIC}px;overflow:hidden;background:url(${IMG('scene.jpg')}) center/cover"><div class="abs" style="right:5px;bottom:5px;width:${Math.round(s * 0.34)}px;height:${Math.round(s * 0.5)}px;border-radius:3px;background:url(${IMG('face.png')}) center/cover;box-shadow:0 0 0 1px rgba(255,255,255,0.6)"></div>${badge}</div>`;
  const bg = o.img ? `url(${IMG(o.img)}) center/cover` : C.ctl;
  return `<div style="position:relative;flex:none;width:${s}px;height:${s}px;border-radius:${RPIC}px;overflow:hidden;background:${bg}">${badge}</div>`;
}
// the selection mark as built: a camText2 ring, or a saffron disc with an ink check; in More's 44 slot
export function mark(picked) {
  const s = ax() ? 30 : 22;
  const svg = picked
    ? `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${C.acc}"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    : `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="none" stroke="${C.t2}" stroke-width="1.6"/></svg>`;
  return `<div class="center" style="width:44px;height:44px;flex:none" title="${picked ? 'checkmark.circle.fill' : 'circle'}">${svg}</div>`;
}
const cardWrap = (inner, o) => `<div style="position:relative;background:${o.pressed ? C.ctl : C.camBg};border-radius:${RAD}px;${o.picked ? 'box-shadow:inset 0 0 0 2px ' + C.acc + ';' : ''}">${inner}</div>`;
const star = () => icon('star', ax() ? 30 : 12, C.acc, { fill: true, sym: 'star.fill' });
// a Storage take row (ux.md 5.3): picture, the script's title (+ star), line 2, line 3 (glyph + where), the size trailing; o.sel: null | false | true
export function takeRow(o) {
  const A = ax();
  const l3 = o.l3 === 'photos' ? ['image', 'photo', 'Saved to Photos'] : o.l3 === 'missing' ? ['triangle-alert', 'exclamationmark.triangle', 'The video is missing'] : ['smartphone', 'iphone', 'Only on this iPhone'];
  const title = `<div class="row" style="gap:4px;align-items:center;min-width:0"><span style="${ty('rowBold', C.t1, A ? '' : 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0')}">${o.title}${A && o.fav ? '&nbsp;' : ''}${A && o.fav ? star() : ''}</span>${!A && o.fav ? star() : ''}</div>`;
  const line2 = `<span style="${ty('captionMedium', C.t2)}">${o.l2}</span>`;
  const line3 = A ? `<span style="${ty('captionMedium', C.t2)}">${l3[2]}</span>` : `<div class="row" style="gap:5px;align-items:center">${icon(l3[0], 12, C.t2, { sym: l3[1], sw: 2.2 })}<span style="${ty('captionMedium', C.t2)}">${l3[2]}</span></div>`;
  const size = `<span style="${ty('subheadlineBold', C.t1, 'white-space:nowrap;font-variant-numeric:tabular-nums')}">${o.size}</span>`;
  const pic = thumb({ img: o.img, dual: o.dual, badge: o.badge });
  let inner;
  if (A) inner = `<div class="row" style="padding:8px;gap:4px;align-items:flex-start"><div class="vcol" style="flex:1;gap:8px;padding-left:6px">${pic}${title}${line2}${line3}${size}</div>${o.sel != null ? mark(o.sel) : ''}</div>`;
  else inner = `<div class="row" style="padding:8px ${o.sel != null ? 2 : 14}px 8px 8px;gap:12px;align-items:center">${pic}<div class="vcol" style="flex:1;gap:2px;min-width:0">${title}${line2}${line3}</div><div style="align-self:flex-start;padding-top:9px">${size}</div>${o.sel != null ? mark(o.sel) : ''}</div>`;
  return cardWrap(inner, { picked: o.sel === true, pressed: o.pressed });
}
// a Split take in progress (ux.md 5.4): words, size, Untouched line from 30 days, Continue and Delete (small, as the unfinished take card's Keep and Delete)
export function sessionRow(o) {
  const A = ax();
  const l3 = o.days >= 30 ? (A ? `<span style="${ty('captionMedium', C.t2)}">Untouched for ${o.days} days</span>` : `<div class="row" style="gap:5px;align-items:center">${icon('clock', 12, C.t2, { sym: 'clock', sw: 2.2 })}<span style="${ty('captionMedium', C.t2)}">Untouched for ${o.days} days</span></div>`) : '';
  const size = `<span style="${ty('subheadlineBold', C.t1, 'white-space:nowrap;font-variant-numeric:tabular-nums')}">${o.size}</span>`;
  const title = `<span style="${ty('rowBold', C.t1, A ? '' : 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:1')}">${o.title}</span>`;
  const buttons = o.sel != null ? '' : (A ? `<div class="vcol" style="gap:8px;padding-top:6px">${btn('Continue', 'secondary', { size: 'small', icon: 'video', sym: 'video' })}${btn('Delete', 'destructive', { size: 'small', icon: 'trash-2', sym: 'trash' })}</div>`
    : `<div class="row" style="gap:8px;padding-top:10px;align-items:center">${btn('Continue', 'secondary', { size: 'small', icon: 'video', sym: 'video' })}${btn('Delete', 'destructive', { size: 'small', icon: 'trash-2', sym: 'trash' })}</div>`);
  let inner;
  if (A) inner = `<div class="row" style="padding:10px ${o.sel != null ? 2 : 14}px 12px 14px;gap:4px;align-items:flex-start"><div class="vcol" style="flex:1;gap:6px">${title}<span style="${ty('captionMedium', C.t2)}">Split take · ${o.detail}</span>${l3}${size}${buttons}</div>${o.sel != null ? mark(o.sel) : ''}</div>`;
  else inner = `<div class="row" style="padding:10px ${o.sel != null ? 2 : 14}px ${o.sel != null ? 10 : 12}px 14px;gap:12px;align-items:${o.sel != null ? 'center' : 'flex-start'}"><div class="vcol" style="flex:1;gap:2px;min-width:0"><div class="row" style="gap:12px;align-items:baseline">${title}${o.sel != null ? '' : size}</div><span style="${ty('captionMedium', C.t2)}">Split take · ${o.detail}</span>${l3}${buttons}</div>${o.sel != null ? `<div style="align-self:flex-start;padding-top:1px">${size}</div>` + mark(o.sel) : ''}</div>`;
  return cardWrap(inner, { picked: o.sel === true });
}
// the numbers group (ux.md 5.1): Sayfie uses, the total, the free and room lines, a hairline, the breakdown
export function numbers(o) {
  const A = ax();
  const total = o.counting ? `<div class="row" style="gap:8px;align-items:center;height:${Math.round(px('title') * 1.2)}px">${spinner(18)}<span style="${ty('row', C.t2)}">Counting…</span></div>`
    : `<span style="${ty('title', C.t1)}">${o.total}</span>`;
  const head = `<div class="vcol" style="padding:16px 16px ${o.rows ? 14 : 16}px 16px;gap:2px"><span style="${ty('footnoteStrong', C.t2)}">Sayfie uses</span>${total}
    ${o.freed ? `<span style="${ty('row', C.t1, 'padding-top:2px')}">${o.freed}</span>` : ''}
    <span style="${ty('row', C.t2, 'padding-top:' + (o.freed ? 0 : 4) + 'px')}">${o.free}</span>${o.room ? `<span style="${ty('row', C.t2)}">${o.room}</span>` : ''}</div>`;
  if (!o.rows) return group([head]);
  return group([head, hair(16), `<div class="vcol" style="padding:6px 0 8px 0">${o.rows.map(breakRow).join('')}</div>`]);
}
// a breakdown row: name (row camText), count (row camText2, a column), size (row camText, tabular, trailing); not a button
export function breakRow(r) {
  const A = ax();
  const name = `<span style="${ty('row', C.t1)}">${r[0]}</span>`;
  const sub = r[3] ? `<span style="${ty('captionMedium', C.t2, 'padding-top:2px')}">${r[3]}</span>` : '';
  if (A) return `<div class="vcol" style="padding:8px 16px;gap:2px">${name}<span style="${ty('row', C.t2)}">${r[1] !== '' ? r[1] + ' · ' : ''}${r[2]}</span>${sub}</div>`;
  return `<div class="vcol" style="padding:7px 16px"><div class="row" style="align-items:baseline;gap:8px"><div style="flex:1">${name}</div><span style="width:40px;text-align:right;${ty('row', C.t2, 'font-variant-numeric:tabular-nums')}">${r[1]}</span><span style="width:72px;text-align:right;${ty('row', C.t1, 'font-variant-numeric:tabular-nums')}">${r[2]}</span></div>${sub ? `<div style="padding-right:44px">${sub}</div>` : ''}</div>`;
}
export const OTHER = 'Pieces of recordings that never became a take. Sayfie clears them 7 days after finding them.';
export const BACKUP_OK = "Nothing of Sayfie's is in iCloud Backup. Your scripts and takes are only on this iPhone, and a new iPhone starts with an empty Sayfie. To keep a take, save it to Photos.";
export const backupOk = () => notice({ glyph: 'cloud-off', sym: 'icloud.slash', message: BACKUP_OK, msgCol: C.t2 });
export const backupFailed = o => notice(Object.assign({ glyph: 'cloud-alert', sym: 'exclamationmark.icloud', glyphCol: C.acc, title: "Sayfie can't keep your videos out of iCloud Backup right now", message: 'New takes wait until it can. Your scripts and takes are still here.', action: 'Retry' }, o || {}));
// the Select row as built: at rest "Select" at the trailing edge; in Select mode the count (camText2) and Cancel; opaque black, pins under the bar
export function selectRow(o) {
  o = o || {}; const A = ax(); const h = A ? Math.round(px('subheadline') * 1.3 + 16) : 44;
  const inner = o.count ? `<span style="${ty('subheadline', C.t2, A ? '' : 'white-space:nowrap')}">${o.count}</span>` : '<span></span>';
  return `<div class="row" style="${o.sticky ? 'position:sticky;top:0;z-index:5;' : ''}background:#000;margin:0 -20px;padding:0 20px;min-height:${h}px;justify-content:space-between;align-items:center;gap:16px;${o.line ? 'box-shadow:0 -0.5px 0 ' + C.line + ' inset' : ''}">${inner}<span style="${ty('subheadline', C.acc)}">${o.count ? 'Cancel' : 'Select'}</span></div>`;
}
// the Delete dock as built: black, padding 12 / 20 / 8 above the home area, the destructive large button, a hairline while cards pass under it
export function deleteDock(o) {
  o = o || {};
  return `<div class="abs" style="left:0;bottom:0;width:414px;background:#000;padding:12px 20px 42px 20px;box-sizing:border-box;${o.line !== false ? 'border-top:0.5px solid ' + C.line : ''}">${btn('Delete', 'destructive', { full: true, icon: 'trash-2', sym: 'trash', op: o.op })}</div>`;
}
// the system action sheet (confirmationDialog, iOS 18 dark), as drawn in design/select-delete
export function actionSheet(title, msg, button) {
  return `<div class="abs" style="left:0;top:0;width:414px;height:896px;background:rgba(0,0,0,0.4)"></div>
  <div class="abs vcol" style="left:8px;bottom:34px;width:398px;gap:8px">
   <div class="vcol" style="background:rgba(44,44,46,0.95);border-radius:13px;overflow:hidden">
    <div class="vcol" style="padding:16px 16px;gap:6px;align-items:center;text-align:center"><span style="${sys(600, 13, 'rgba(235,235,245,0.6)')}">${title}</span><span style="${sys(400, 13, 'rgba(235,235,245,0.6)')}">${msg}</span></div>
    <div style="height:0.5px;background:rgba(255,255,255,0.15)"></div>
    <div class="center" style="height:56px;${sys(400, 20, '#FF453A')}">${button}</div></div>
   <div class="center" style="height:56px;background:rgba(44,44,46,0.95);border-radius:13px;${sys(600, 20, C.acc)}">Cancel</div></div>`;
}
// the system alert (iOS 18 dark)
export function alertBox(title, msg, left, right) {
  return `<div class="abs" style="left:0;top:0;width:414px;height:896px;background:rgba(0,0,0,0.45)"></div>
  <div class="abs vcol" style="left:72px;top:360px;width:270px;background:rgba(44,44,46,0.97);border-radius:14px;overflow:hidden">
   <div class="vcol" style="padding:19px 16px 18px;gap:3px;text-align:center"><span style="${sys(600, 17, '#fff')}">${title}</span><span style="${sys(400, 13, '#fff')}">${msg}</span></div>
   <div style="height:0.5px;background:rgba(255,255,255,0.15)"></div>
   <div class="row" style="height:44px"><div class="center" style="flex:1;${sys(400, 17, C.acc)}">${left}</div><div style="width:0.5px;background:rgba(255,255,255,0.15)"></div><div class="center" style="flex:1;${sys(600, 17, '#FF453A')}">${right}</div></div></div>`;
}

// ---- Projects (record 0067 as built; design/pro 07a)
export function projectCard(o) {
  const pic = o.img === 'tile' ? `<div class="center" style="width:64px;height:64px;flex:none;border-radius:${RPIC}px;background:${C.ctl}">${icon('file-text', 22, C.t2)}</div>` : thumb({ img: o.img });
  return `<div style="background:${C.camBg};border-radius:${RAD}px;padding:8px 2px 8px 8px"><div class="row" style="height:64px;gap:4px;align-items:center"><div class="row" style="flex:1;gap:12px;align-items:center">${pic}<div class="vcol" style="flex:1;gap:2px"><span style="${ty('barCompact', C.t1)}">${o.title}</span><span style="${ty('captionMedium', C.t2)}">${o.read}</span>${o.marks ? `<div class="row" style="gap:6px;align-items:center"><span style="width:6px;height:6px;border-radius:3px;background:${C.acc}"></span><span style="${ty('captionStrong', C.t1)}">${o.marks}</span></div>` : ''}</div></div><div class="center" style="width:44px;height:44px">${icon('ellipsis', 20, C.t2)}</div></div></div>`;
}
export const PCARDS = [{ title: 'Our Coffee Story', read: '1 min 5 sec to read aloud', marks: 'Split take in progress', img: 'take3.jpg' }, { title: 'Weekly Update for the Team', read: '2 min to read aloud', img: 'project-weekly.jpg' }, { title: 'Coffee grinder review', read: '9 min to read aloud', marks: 'Split take in progress', img: 'frame-portrait.jpg' }, { title: 'My First Video', read: '30 sec to read aloud', img: 'project-first.jpg' }, { title: 'Practice: Ordering Coffee', read: '20 sec to read aloud', img: 'tile' }, { title: 'Product Demo for the Shop', read: '1 min 30 sec to read aloud', img: 'take2.jpg' }];
// ProjectsCard as built: camBg, radius 8, padding 14 / 6 / 16 / 16; title barCompact + Close (xmark 16, 44); body row camText2; secondary large button
export function topCard(o) {
  return `<div class="vcol" style="background:${C.camBg};border-radius:${RAD}px;padding:14px 6px 16px 16px">
   <div class="row" style="align-items:flex-start;gap:8px"><span style="flex:1;padding-top:2px;${ty('barCompact', C.t1)}">${o.title}</span><div class="center" style="width:44px;height:28px">${icon('x', 16, C.t2, { sym: 'xmark', sw: 2.2 })}</div></div>
   <div style="padding:4px 10px 0 0;${ty('row', C.t2)}">${o.body}</div>${o.button ? `<div style="padding:12px 10px 0 0">${btn(o.button, 'secondary', { full: true })}</div>` : ''}</div>`;
}
export function projectsPage(o) {
  const body = `${o.card ? `<div style="padding:6px 0 4px 0">${topCard(o.card)}</div>` : ''}${selectRow()}<div class="vcol" style="gap:10px">${PCARDS.map(projectCard).join('')}</div>`;
  const ns = `<div class="abs row" style="right:20px;top:802px;height:52px;padding:0 20px;gap:8px;align-items:center;background:${C.acc};border-radius:${RAD}px;box-shadow:0 4px 16px rgba(0,0,0,0.5)">${icon('plus', 22, C.ink, { sw: 2.4 })}<span style="${ty('button', C.ink)}">New script</span></div>`;
  return screen({ title: 'Projects', nav: { gear: true } }, body, ns + (o.over || ''));
}

// ---- the Privacy page's parts
export function fact(o) {
  const A = ax();
  const g = A ? '' : `<div style="flex:none;width:18px;padding-top:1px">${icon(o.glyph, 18, o.glyphCol || C.t2, { sym: o.sym })}</div>`;
  return `<div class="row" style="padding:14px 16px;gap:12px;align-items:flex-start">${g}<div class="vcol" style="flex:1;gap:2px"><span style="${ty('rowBold', C.t1)}">${o.title}</span><span style="${ty('row', C.t2)}">${o.text}</span></div></div>`;
}
export const FACTS = [
  { glyph: 'smartphone', sym: 'iphone', title: 'Your scripts and videos', text: 'Your scripts, takes and Day 1 videos are saved inside Sayfie on this iPhone. Sayfie has no server and never sends them anywhere.' },
  { glyph: 'audio-waveform', sym: 'waveform', title: 'Your voice', text: "Pause on silence listens only to how loud you are, not to your words. Captions are timed by speech recognition that runs on this iPhone, and if it can't run on the phone, Sayfie doesn't use it." },
  { glyph: 'cloud-off', sym: 'icloud.slash', title: 'Not in iCloud Backup', text: "Sayfie keeps its files out of your iPhone's iCloud Backup. A new iPhone starts with an empty Sayfie, so save the takes you want to keep to Photos. Pro comes back with Restore Purchases." },
  { glyph: 'share', sym: 'square.and.arrow.up', title: 'Only what you choose leaves', text: 'A copy leaves Sayfie when you save a take to Photos or share it, or share a captions file. From there, it follows the rules of Photos or of the app you shared it with.' },
  { glyph: 'user-x', sym: 'person.crop.circle.badge.xmark', title: 'No account, no tracking', text: "There's nothing to sign up for. Sayfie has no analytics, no ads and no tracking." },
  { glyph: 'shopping-bag', sym: 'bag', title: 'Purchases', text: 'Pro is bought from the App Store with your Apple ID. Apple handles the payment, and Sayfie only learns that Pro is yours. Your Welcome Month is kept on this iPhone.' },
  { glyph: 'bug', sym: 'ladybug', title: 'Crash reports', text: "If you share analytics with app developers in iPhone Settings, Apple may pass Sayfie's crash reports to us. They hold no scripts and no videos." },
];
export const FACT3_FAILED = { glyph: 'cloud-alert', sym: 'exclamationmark.icloud', glyphCol: C.acc, title: 'iCloud Backup', text: "Sayfie can't keep your videos out of iCloud Backup right now. New takes wait until it can. Storage has Retry." };
