// lib.mjs - Pro plans (2026-12-01): tokens, the app's type scale with its Dynamic Type sizes, the real SF Symbols (symbols.swift), and the
// built parts the two plans reuse: the Get Pro sheet (SheetBar, the scroll, the pinned area, NoticeBand, ProResultBody), the Settings page and
// its Plan section, ProjectsCard, the day-31 summary. The one new part is the choice tile (tile()).
// Geometry and styles follow sayfie-app as built at 3e81cf0 (GetProSheet, PlanCard, PlanSection, PriceLine, ProResultBody, SheetBar,
// NoticeBand, EditButtonStyle, ProjectsCard, MonthSummarySheet) and design/pro/spec.md. iPhone XR 414 x 896 pt; 1 CSS px = 1 pt; exported at 2x.
// Base helpers adapted from design/storage-privacy/mockup/lib.mjs and design/cover-tabs/mockup/lib.mjs.
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- tokens (Assets.xcassets, read from the app)
export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', accHC: '#FFC766', accD: '#D0913A',
  ink: '#2E2008', mint: '#43A213', rec: '#E1573A', ann: '#5AC8FA',
};
export const RAD = 8;
export const DIM = 0.45;

// ---- type (Theme+Type.swift): family, weight, size at Large, the iOS text style it scales with
const TSTY = {
  largeTitle: ['br', 700, 34, 'largeTitle'], title: ['br', 700, 28, 'title1'], title2: ['br', 700, 22, 'title2'], headline: ['br', 600, 20, 'title3'],
  bar: ['br', 600, 18, 'headline'], barCompact: ['br', 600, 16, 'callout'], body: ['jk', 400, 17, 'body'], bodyStrong: ['jk', 600, 17, 'body'],
  button: ['jk', 700, 17, 'body'], subheadline: ['jk', 600, 15, 'subhead'], subheadlineMedium: ['jk', 500, 15, 'subhead'], subheadlineBold: ['jk', 700, 15, 'subhead'],
  row: ['jk', 500, 14, 'callout'], rowBold: ['jk', 700, 14, 'callout'], footnote: ['jk', 500, 13, 'footnote'], footnoteStrong: ['jk', 600, 13, 'footnote'],
  caption: ['jk', 700, 12, 'caption1'], captionMedium: ['jk', 500, 12, 'caption1'], captionStrong: ['jk', 600, 12, 'caption1'],
};
// Apple's point sizes per text style (UIFontMetrics scales each Theme style by its text style's ratio)
const UIS = {
  L: { largeTitle: 34, title1: 28, title2: 22, title3: 20, headline: 17, body: 17, callout: 16, subhead: 15, footnote: 13, caption1: 12 },
  XXXL: { largeTitle: 40, title1: 34, title2: 28, title3: 26, headline: 23, body: 23, callout: 22, subhead: 21, footnote: 19, caption1: 18 },
  AX1: { largeTitle: 44, title1: 38, title2: 34, title3: 31, headline: 28, body: 28, callout: 26, subhead: 25, footnote: 23, caption1: 22 },
  AX3: { largeTitle: 52, title1: 48, title2: 44, title3: 43, headline: 40, body: 40, callout: 38, subhead: 36, footnote: 33, caption1: 32 },
  AX5: { largeTitle: 60, title1: 58, title2: 56, title3: 55, headline: 53, body: 53, callout: 51, subhead: 49, footnote: 44, caption1: 43 },
};
let SZ = 'L';
export const setZ = z => { SZ = z; };
export const getZ = () => SZ;
export const ax = () => SZ.startsWith('AX');
export const pinsLittle = () => SZ === 'AX3' || SZ === 'AX5';
export function px(name, z) { const t = TSTY[name]; z = z || SZ; return Math.round(t[2] * UIS[z][t[3]] / UIS.L[t[3]] * 2) / 2; }
export function lh(name, z) { z = z || SZ; return TSTY[name][0] === 'br' ? 1.2 : (z === 'L' ? 1.3 : 1.22); }
export function ty(name, color, extra) {
  const t = TSTY[name];
  const fam = t[0] === 'br' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'";
  return `font-family:${fam};font-weight:${t[1]};font-size:${px(name)}px;line-height:${lh(name)};font-variation-settings:'opsz' ${t[2]};color:${color || C.t1};${extra || ''}`;
}
export const sys = (w, s, color, extra) => `font-family:-apple-system,'SF Pro Text',system-ui;font-weight:${w};font-size:${s}px;line-height:1.25;color:${color};${extra || ''}`;
// a scaled metric (ScaledMetric relative to a text style); the loading tile keeps the ready tile's height, so nothing jumps when the prices land
export const scaled = (base, style) => Math.round(base * px(style) / px(style, 'L'));

// ---- SF Symbols: real glyphs rendered at 128 pt by symbols.swift, used as a mask so any token can colour them
const MAN = JSON.parse(fs.readFileSync(path.join(HERE, 'assets/symbols/symbols.json'), 'utf8'));
export function sym(name, pt, color, weight, extra) {
  weight = weight || 'medium';
  const m = MAN.find(x => x.name === name && x.weight === weight);
  if (!m) throw new Error('symbol not rendered: ' + name + ' ' + weight);
  const w = (m.w / 128 * pt).toFixed(1), h = (m.h / 128 * pt).toFixed(1);
  return `<span class="sym" title="${name}" style="width:${w}px;height:${h}px;background:${color};-webkit-mask-image:url(assets/symbols/${name}-${weight}.png);${extra || ''}"></span>`;
}
// ProgressView (small): eight bars
export function spinner(size, color) {
  size = size || 16; color = color || C.t2;
  let bars = '';
  for (let i = 0; i < 8; i++) bars += `<rect x="11" y="2" width="2" height="6" rx="1" fill="${color}" opacity="${(0.25 + 0.75 * ((8 - i) % 8) / 8).toFixed(2)}" transform="rotate(${i * 45} 12 12)"/>`;
  return `<svg class="spin" width="${size}" height="${size}" viewBox="0 0 24 24" style="flex:none">${bars}</svg>`;
}

// ---- the frame
export function statusBar() {
  return `<div class="abs" style="left:37px;top:14px;z-index:40;${sys(600, 17, '#fff')}">9:41</div>
  <div class="abs" style="left:103px;top:-1px;width:208px;height:31px;background:#000;border-radius:0 0 20px 20px;z-index:40"></div>
  <div class="abs row" style="left:318px;top:19px;gap:5px;align-items:center;z-index:40">${sym('cellularbars', 13, '#fff', 'semibold')}${sym('wifi', 13, '#fff', 'semibold')}${sym('battery.100', 14, '#fff', 'regular', 'margin-left:2px')}</div>`;
}
export const home = h => `<div class="abs" style="left:140px;top:${(h || 896) - 14}px;width:134px;height:5px;border-radius:3px;background:#fff;z-index:40"></div>`;
export const gap = h => `<div style="height:${h}px;flex:none"></div>`;
export const ann = (x, y, t, extra) => `<div class="ann abs" style="left:${x}px;top:${y}px;${extra || ''}">${t}</div>`;
export const fold = y => `<div class="abs" style="left:0;top:${y}px;width:414px;height:2px;background:${C.ann};z-index:60"></div>${ann(150, y + 6, '896: the XR screen ends here')}`;

// ---- buttons (EditButtonStyle): primary accent/accentInk, secondary camControl/camText, text accent; .large 44, .tall 52 (button style)
export function btn(label, role, o) {
  o = o || {}; const A = ax(); const tall = o.size === 'tall';
  const face = role === 'primary' ? C.acc : role === 'secondary' ? C.ctl : 'transparent';
  const col = role === 'primary' ? C.ink : role === 'secondary' ? C.t1 : C.acc;
  const st = role === 'text' ? ty('subheadline', col) : ty(tall ? 'button' : 'subheadlineBold', col);
  return `<div class="row center" style="min-height:${tall ? 52 : 44}px;padding:${A ? 8 : 0}px 16px;gap:8px;border-radius:${RAD}px;background:${face};width:100%;text-align:center;${o.op != null ? 'opacity:' + o.op + ';' : ''}">${o.spin ? spinner(16, col) : ''}<span style="${st}">${label}</span></div>`;
}

// ---- NoticeBand as built: camControl, radius 8, padding 10 / 12, glyph 14 on the first line; an optional title (footnoteStrong camText) over the message (footnote camText2)
export function notice(o) {
  const A = ax(); const gz = A ? Math.round(px('footnote') * 0.95) : 14;
  const first = Math.round(px(o.title ? 'footnoteStrong' : 'footnote') * lh('footnote'));
  return `<div class="row" style="background:${C.ctl};border-radius:${RAD}px;padding:10px 12px;gap:8px;align-items:flex-start;width:100%${o.style ? ';' + o.style : ''}">
   <div class="row" style="height:${first}px;align-items:center;flex:none">${sym(o.glyph, gz, o.glyphCol || C.t2)}</div>
   <div class="col" style="flex:1;gap:2px;min-width:0">${o.title ? `<span style="${ty('footnoteStrong', C.t1)}">${o.title}</span>` : ''}<span style="${ty('footnote', o.title ? C.t2 : C.t1)}">${o.message}</span></div></div>`;
}

// ---- the choice tile (NEW). o: plan 'lifetime'|'monthly', sel, price (null while loading), dim (purchasing), hold (monthly on hold),
//      hc (Increase Contrast), form: 'half' (side by side) | 'full' (one product, the trailing price) | 'stack' (accessibility sizes, full width)
export const PLAN = { lifetime: { name: 'Pro lifetime', per: 'one payment', price: '$49.99' }, monthly: { name: 'Pro monthly', per: 'a month', price: '$3.99' } };
export function tile(o) {
  const p = PLAN[o.plan]; const form = o.form || 'half';
  const acc = o.hc ? C.accHC : C.acc;
  const gz = Math.min(34, scaled(22, 'subheadlineBold'));
  const glyph = o.sel ? sym('checkmark.circle.fill', gz, acc) : o.hold ? sym('pause.circle', gz, C.t2) : sym('circle', gz, C.t2);
  const nameLine = Math.round(px('subheadlineBold') * lh('subheadlineBold'));
  const price = o.price === null
    ? `<div class="row" style="height:${Math.round(px('title2') * 1.2 + px('captionMedium') * lh('captionMedium') + 1)}px;align-items:center">${spinner(16, C.t2)}</div>`
    : `<span style="${ty('title2', C.t1, 'font-variant-numeric:tabular-nums')}">${o.price || p.price}</span>`;
  const per = o.price === null ? '' : `<span style="${ty('captionMedium', C.t2)}">${o.hold ? 'on hold' : p.per}</span>`;
  const outline = o.sel ? `inset 0 0 0 2px ${acc}` : `inset 0 0 0 ${o.hc ? 1.5 : 1}px ${o.hc ? 'rgba(255,255,255,0.36)' : C.line}`;
  const glyphCol = `<div class="row" style="height:${nameLine}px;align-items:center;flex:none">${glyph}</div>`;
  let inner;
  if (form === 'full') {
    inner = `${glyphCol}<div class="col" style="flex:1;gap:2px;min-width:0"><span style="${ty('subheadlineBold', C.t1)}">${p.name}</span>${per}</div><div style="align-self:center">${price}</div>`;
    return `<div class="row" data-tile="${o.plan}" style="min-height:76px;padding:12px 14px 12px 12px;gap:8px;align-items:${o.price === null ? 'center' : 'flex-start'};border-radius:${RAD}px;box-shadow:${outline};width:100%${o.dim || o.hold ? ';opacity:' + DIM : ''}">${inner}</div>`;
  }
  inner = `${glyphCol}<div class="col" style="flex:1;gap:${form === 'stack' ? 2 : 1}px;min-width:0"><span style="${ty('subheadlineBold', C.t1)}">${p.name}</span>${price}${per}</div>`;
  return `<div class="row" data-tile="${o.plan}" style="min-height:76px;padding:12px;gap:8px;align-items:flex-start;border-radius:${RAD}px;box-shadow:${outline};${form === 'half' ? 'flex:1;min-width:0' : 'width:100%'}${o.dim || o.hold ? ';opacity:' + DIM : ''}">${inner}</div>`;
}
// the two tiles: side by side up to xxxLarge (equal widths, 10 apart, one height), stacked full width (8 apart) at accessibility sizes
export function tiles(o) {
  const st = ax();
  const a = tile({ plan: 'lifetime', sel: o.sel === 'lifetime', price: o.loading ? null : undefined, dim: o.dim, hc: o.hc, form: st ? 'stack' : 'half' });
  const b = tile({ plan: 'monthly', sel: o.sel === 'monthly', price: o.loading ? null : undefined, dim: o.dim, hold: o.hold, hc: o.hc, form: st ? 'stack' : 'half' });
  return `<div class="${st ? 'col' : 'row'}" style="gap:${st ? 8 : 10}px;align-items:stretch;width:100%">${a}${b}</div>`;
}
export const LINE = { lifetime: 'One payment. Not a subscription.', monthly: 'Charged today, then each month until you cancel. Cancel anytime in Settings.' };
export const selLine = (which, extra) => `<div style="width:100%;text-align:center;${ty('subheadlineMedium', C.t2)}${extra ? ';' + extra : ''}">${LINE[which]}</div>`;
export const BUY = { lifetime: 'Get Pro lifetime for $49.99', monthly: 'Get Pro monthly for $3.99 a month' };

// ---- the Get Pro sheet: large, top 54, camBg, radius 8, no grabber; SheetBar (Close glyph, "Sayfie Pro"); the scroll; the pinned area
function sheetBar(title, o) {
  o = o || {};
  const close = o.noClose ? '' : `<div class="abs center" style="left:4px;top:0;width:44px;height:44px${o.closeOp != null ? ';opacity:' + o.closeOp : ''}">${sym('xmark', 20, C.t2)}</div>`;
  return `<div style="position:relative;min-height:44px;flex:none;display:flex;align-items:${ax() ? 'flex-start' : 'center'};justify-content:center;padding:0 16px">${close}${title ? `<span style="${ty('barCompact', C.t1, 'text-align:center')}">${title}</span>` : ''}</div>`;
}
// o: title, closeOp, body (scroll content html or a result), pinned (html), scrollTo ('__end' or an element id), off, whole (render the whole scroll)
export function sheet(o) {
  const whole = !!o.whole;
  const scroll = o.result ? `<div id="room" style="flex:1;position:relative;min-height:0">${o.result}</div>`
    : `<div id="scroll" data-to="${o.scrollTo || ''}" data-off="${o.off || 0}" style="${whole ? '' : 'flex:1;min-height:0;'}overflow:hidden;position:relative"><div class="col" style="padding:0 16px 24px 16px">${o.body}</div></div>`;
  const pinned = `<div id="pinned" class="col" style="flex:none;gap:10px;padding:12px 16px 42px 16px;border-top:1px solid ${C.line};background:${C.camBg}">${o.pinned}</div>`;
  const sh = `<div class="${whole ? '' : 'abs '}col" style="${whole ? 'position:relative;margin-top:54px;' : 'left:0;top:54px;height:842px;'}width:414px;background:${C.camBg};border-radius:${RAD}px ${RAD}px 0 0;overflow:hidden">
    ${sheetBar(o.title === undefined ? 'Sayfie Pro' : o.title, o)}${scroll}${pinned}</div>`;
  return `<div class="screen" id="screen" data-auto="${whole ? 1 : 0}" style="width:414px;${whole ? 'min-height:896px' : 'height:896px'};background:#000;position:relative;overflow:hidden">${statusBar()}${sh}${whole ? '' : home()}${o.over || ''}</div>`;
}
// ProResultBody as built: a 56 disc (mint + accentInk check, or camControl + accent clock), 16, title2, 8, row camText2, centred at 42% of the room
export function result(title, message, o) {
  o = o || {};
  const disc = o.pending ? `<div class="center" style="width:56px;height:56px;border-radius:28px;background:${C.ctl}">${sym('clock', 26, C.acc, 'bold')}</div>`
    : `<div class="center" style="width:56px;height:56px;border-radius:28px;background:${C.mint}">${sym('checkmark', 26, C.ink, 'bold')}</div>`;
  return `<div id="resultBlock" class="col" style="position:absolute;left:24px;right:24px;align-items:center;text-align:center" data-at="0.42">${disc}<div style="height:16px"></div><span style="${ty('title2', C.t1)}">${title}</span><div style="height:8px"></div><span style="${ty('row', C.t2)}">${message}</span></div>`;
}

// ---- What Pro adds (GetProCopy.adds as built)
export const ADDS = [
  ['arrow.down.to.line', "Save and share in 1080p, including every take you've already recorded"], ['infinity', 'Takes as long as you need'],
  ['captions.bubble', 'Captions in your videos'], ['rectangle.inset.bottomtrailing.filled', 'Two cameras at once'],
  ['photo.on.rectangle.angled', 'B-roll from your photos and videos'], ['arrow.right.and.line.vertical.and.arrow.left', 'Tight cuts in Split take'],
  ['textformat', 'Covers for your videos, with your title'],
];
function addsLine([g, w]) {
  const gz = scaled(18, 'row'); const slot = Math.max(24, gz + 6);
  const first = Math.round(px('row') * lh('row'));
  return `<div class="row" style="gap:10px;align-items:flex-start"><div class="row center" style="width:${slot}px;height:${first}px;flex:none">${sym(g, gz, C.acc)}</div><span style="flex:1;${ty('row', C.t1)}">${w}</span></div>`;
}
export const ANCHOR = 'Lifetime costs about what 12 months of monthly do, then nothing more.';
export const ABOUT = "Pro monthly renews automatically each month at the price shown until you cancel. Apple charges your Apple ID when you confirm, and again at each renewal. To avoid the next charge, cancel at least 24 hours before the renewal date, in Settings in Sayfie (Manage subscription) or in your Apple ID's subscriptions. There is no free trial: your Welcome Month is Sayfie's free month, and it needs no card.";
const APPLE_ID = "Pro belongs to your Apple ID. There's no Sayfie account.";
// two text buttons either side of a middle dot, 44 tall, centred; stacked at accessibility sizes
function pairLinks(a, b, style, op) {
  const A = ax();
  const l = t => `<div class="center" style="min-height:44px;${ty(style, C.acc, 'text-align:center')}">${t}</div>`;
  if (A) return `<div class="col" style="gap:8px;align-items:center;width:100%${op != null ? ';opacity:' + op : ''}">${l(a)}${l(b)}</div>`;
  return `<div class="row" style="gap:10px;align-items:center;justify-content:center;width:100%${op != null ? ';opacity:' + op : ''}">${l(a)}<span style="${ty(style, C.t2)}">·</span>${l(b)}</div>`;
}
// the scroll's content. o: month, headline, anchor, switchMode, about, linksOp, restoring, top (html at the very top, under the banner, e.g. an AX notice),
//      afterHeadline (html: the tiles and the line at accessibility sizes)
export function offer(o) {
  o = o || {};
  let s = '';
  if (o.topNotice) s += `<div style="padding-top:8px">${o.topNotice}</div>`;
  if (o.month) s += `<div style="padding-top:8px">${notice({ glyph: 'calendar', message: 'Welcome Month: 12 days left. Buy Pro now and it stays after 15 December.' })}</div>`;
  s += `<div id="headline" style="padding-top:${o.month ? 20 : 16}px;${ty('title2', C.t1)}">${o.headline || (o.switchMode ? 'Switch to Pro lifetime' : 'One Pro. Pay once or monthly.')}</div>`;
  if (o.afterHeadline) s += `<div id="choice" class="col" style="padding-top:16px;gap:10px">${o.afterHeadline}</div>`;
  if (o.anchor) s += `<div id="anchor" style="padding-top:${o.afterHeadline ? 12 : 8}px;${ty('row', C.t2)}">${ANCHOR}</div>`;
  if (o.switchMode) {
    s += `<div style="padding-top:12px;${ty('row', C.t1)}">You keep every Pro tool. You stop paying each month.</div>`;
  } else {
    s += `<div style="padding-top:26px;${ty('subheadlineBold', C.t1)}">What Pro adds</div>`;
    s += `<div class="col" style="padding-top:12px;gap:12px">${ADDS.map(addsLine).join('')}</div>`;
    s += `<div style="padding-top:20px;${ty('captionMedium', C.t2)}">Free stays free: no watermark, no limit on scripts or takes.</div>`;
  }
  s += `<div style="padding-top:${o.switchMode ? 20 : 12}px;${ty('captionMedium', C.t2)}">${APPLE_ID}${o.month ? ' Your Welcome Month is kept on this iPhone.' : ''}</div>`;
  const restore = o.restoring ? `<span class="row" style="gap:8px;align-items:center">${spinner(14)}<span style="${ty('subheadline', C.t2)}">Looking for your purchase…</span></span>` : 'Restore Purchases';
  s += `<div id="ways" style="padding-top:8px">${pairLinks(restore, 'Redeem a code', 'subheadline', o.linksOp)}</div>`;
  s += `<div id="legal">${pairLinks('Terms of Use', 'Privacy Policy', 'footnoteStrong', o.linksOp)}</div>`;
  if (o.about) s += `<div id="about" style="padding-top:12px;${ty('captionMedium', C.t2)}"><span style="${ty('captionStrong', C.t1)}">About Pro monthly.</span> ${ABOUT}</div>`;
  return s;
}

// ---- Settings (as built, design/pro 02a and design/storage-privacy 01a)
export function navBar(o) {
  o = o || {};
  let s = '';
  if (o.back) s += `<div class="abs row" style="left:12px;top:52px;gap:4px;align-items:center;z-index:30">${sym('chevron.backward', 21, C.acc, 'semibold')}<span style="${ty('bodyStrong', C.acc, 'font-size:17px;line-height:1.2')}">${o.back}</span></div>`;
  if (o.gear) s += `<div class="abs center" style="left:352px;top:44px;width:44px;height:44px;z-index:30">${sym('gearshape', 22, C.acc, 'regular')}</div>`;
  return s;
}
export function page(o, body, over) {
  const auto = o.h === 'auto';
  const big = ax() ? `font-size:${px('largeTitle')}px` : '';
  const title = `<div style="padding:5px 0 18px 0;${ty('largeTitle', C.t1, big)}">${o.title}</div>`;
  const scroll = `<div id="scroll" data-to="${o.scrollTo || ''}" data-off="${o.off || 0}" style="${auto ? 'position:relative;margin-top:88px;' : 'position:absolute;left:0;top:88px;height:808px;overflow:hidden;'}width:414px">
    <div class="col" style="padding:0 20px ${o.padBottom != null ? o.padBottom : 120}px 20px">${title}${body}</div></div>`;
  return `<div class="screen" id="screen" data-auto="${auto ? 1 : 0}" style="width:414px;${auto ? 'min-height:896px;' : 'height:896px;'}background:#000;position:relative;overflow:hidden">
   ${scroll}${navBar(o.nav)}${statusBar()}${over || ''}${auto ? '' : home()}</div>`;
}
export const hair = inset => `<div style="height:1px;margin-left:${inset == null ? 16 : inset}px;background:${C.line};flex:none"></div>`;
export const group = rows => `<div class="col" style="background:${C.camBg};border-radius:${RAD}px;overflow:hidden">${rows.join('')}</div>`;
export function actionRow(label, o) {
  o = o || {};
  return `<div class="row" style="min-height:52px;padding:14px 16px;align-items:center${o.op != null ? ';opacity:' + o.op : ''}"><span style="flex:1;${ty('subheadline', C.acc)}">${label}</span></div>`;
}
export function linkRow(label, value) {
  const A = ax();
  const chev = sym('chevron.right', A ? 20 : 14, C.t2, 'semibold');
  if (A) return `<div class="row" style="padding:14px 12px 14px 16px;gap:8px;align-items:center"><div class="col" style="flex:1;gap:4px"><span style="${ty('row', C.t1)}">${label}</span>${value ? `<span style="${ty('row', C.t2)}">${value}</span>` : ''}</div>${chev}</div>`;
  return `<div class="row" style="height:52px;padding:0 14px 0 16px;gap:10px;align-items:center"><span style="flex:1;${ty('row', C.t1)}">${label}</span>${value ? `<span style="${ty('row', C.t2)}">${value}</span>` : ''}${chev}</div>`;
}
const PRO_BODY = "Save and share in 1080p, including every take you've already recorded. Every Pro tool is open.";
const FREE_BODY = ['Record in full quality, up to 9 minutes a take. Save and share in 720p.', 'As many scripts and takes as you like, with no watermark.'];
export const TWO_PRICES = 'Pro lifetime $49.99, or Pro monthly $3.99 a month.';
// PlanCard: title (headline camText) and trailing (rowBold accent); 6; body sentences (row camText2, 8 apart); small (captionMedium, 8 above);
// a notice (12 above); the card's action (14 above); the price line (6 above)
export function planCard(o) {
  const A = ax();
  const head = `<div class="${A ? 'col' : 'row'}" style="justify-content:space-between;align-items:${A ? 'flex-start' : 'baseline'};gap:${A ? 4 : 12}px"><span style="${ty('headline', C.t1)}">${o.title}</span>${o.trailing ? `<span style="${ty('rowBold', C.acc, A ? '' : 'white-space:nowrap')}">${o.trailing}</span>` : ''}</div>`;
  let s = head + `<div class="col" style="padding-top:6px;gap:8px">${o.body.map(b => `<span style="${ty('row', C.t2)}">${b}</span>`).join('')}</div>`;
  if (o.small) s += `<div style="padding-top:8px;${ty('captionMedium', C.t2)}">${o.small}</div>`;
  if (o.notice) s += `<div style="padding-top:12px">${notice(o.notice)}</div>`;
  if (o.action) s += `<div style="padding-top:14px">${btn(o.action[0], o.action[1])}</div>`;
  if (o.priceLine) s += `<div style="padding-top:6px;text-align:center;${ty('captionMedium', C.t2)}">${o.priceLine}</div>`;
  return `<div class="col" style="padding:16px">${s}</div>`;
}
export function planSection(o) {
  const rows = [planCard(o)];
  (o.rows || []).forEach((r, i) => { rows.push(i === 0 ? hair(0) : hair(16)); rows.push(actionRow(r)); });
  const head = `<div style="padding:0 16px 8px 16px;${ty('footnoteStrong', C.t2)}">Plan</div>`;
  const foot = `<div style="padding:8px 16px 0 16px;${ty('captionMedium', C.t2)}">${APPLE_ID}${o.month ? ' Your Welcome Month is kept on this iPhone.' : ''}</div>`;
  return `<div id="plan" class="col">${head}${group(rows)}${foot}</div>`;
}
export function storagePrivacy() {
  const head = `<div style="padding:28px 16px 8px 16px;${ty('footnoteStrong', C.t2)}">Storage and privacy</div>`;
  const foot = `<div style="padding:8px 16px 0 16px;${ty('captionMedium', C.t2)}">Your voice, your videos and your scripts stay on your phone. No account. No tracking.</div>`;
  return head + group([linkRow('Storage', '4.8 GB'), hair(16), linkRow('Privacy')]) + foot + `<div style="padding-top:32px;text-align:center;${ty('captionMedium', C.t2)}">Sayfie 1.0 (42)</div>`;
}
export const settings = (o, extra) => page({ title: 'Settings', nav: { back: 'Projects' }, h: extra && extra.h, padBottom: 40 }, planSection(o) + storagePrivacy(), extra && extra.over);
export const PLAN_COPY = { PRO_BODY, FREE_BODY };

// ---- Projects (as built, design/pro 07a): the card slot above Select, the cards, New script
const IMG = n => `assets/images/${n}`;
export function projectCard(o) {
  const pic = o.img === 'tile' ? `<div class="center" style="width:64px;height:64px;flex:none;border-radius:6px;background:${C.ctl}">${sym('doc.text', 22, C.t2, 'regular')}</div>`
    : `<div style="width:64px;height:64px;flex:none;border-radius:6px;background:url(${IMG(o.img)}) center/cover"></div>`;
  return `<div style="background:${C.camBg};border-radius:${RAD}px;padding:8px 2px 8px 8px"><div class="row" style="height:64px;gap:4px;align-items:center"><div class="row" style="flex:1;gap:12px;align-items:center">${pic}<div class="col" style="flex:1;gap:2px"><span style="${ty('barCompact', C.t1)}">${o.title}</span><span style="${ty('captionMedium', C.t2)}">${o.read}</span></div></div><div class="center" style="width:44px;height:44px">${sym('ellipsis', 18, C.t2)}</div></div></div>`;
}
const PCARDS = [{ title: 'Our Coffee Story', read: '1 min 5 sec to read aloud', img: 'take3.jpg' }, { title: 'Weekly Update for the Team', read: '2 min to read aloud', img: 'project-weekly.jpg' }, { title: 'Coffee grinder review', read: '9 min to read aloud', img: 'frame-portrait.jpg' }, { title: 'My First Video', read: '30 sec to read aloud', img: 'project-first.jpg' }, { title: 'Practice: Ordering Coffee', read: '20 sec to read aloud', img: 'tile' }, { title: 'Product Demo for the Shop', read: '1 min 30 sec to read aloud', img: 'take2.jpg' }];
// ProjectsCard as built: camBg, radius 8, padding 14 / 6 / 16 / 16; title barCompact + Close (xmark 16, 44 x 44); body row camText2 (4 under, 10 clear of the trailing edge);
// the action secondary large (12 under). New here: an optional second action, a text button 44 tall, 4 under the first.
export function topCard(o) {
  return `<div class="col" style="background:${C.camBg};border-radius:${RAD}px;padding:14px 6px 16px 16px">
   <div class="row" style="align-items:flex-start;gap:0"><span style="flex:1;padding-top:2px;${ty('barCompact', C.t1)}">${o.title}</span><div class="center" style="width:44px;height:44px;margin-top:-12px">${sym('xmark', 16, C.t2)}</div></div>
   <div style="padding:4px 10px 0 0;${ty('row', C.t2)}">${o.body}</div>${o.button ? `<div style="padding:12px 10px 0 0">${btn(o.button, 'secondary')}</div>` : ''}${o.second ? `<div style="padding:4px 10px 0 0">${btn(o.second, 'text')}</div>` : ''}</div>`;
}
export function projectsPage(card) {
  const select = `<div class="row" style="min-height:44px;justify-content:flex-end;align-items:center"><span style="${ty('subheadline', C.acc)}">Select</span></div>`;
  const body = `${card ? `<div style="padding:6px 0 4px 0">${topCard(card)}</div>` : ''}${select}<div class="col" style="gap:10px">${PCARDS.map(projectCard).join('')}</div>`;
  const ns = `<div class="abs row" style="right:20px;top:802px;height:52px;padding:0 20px;gap:8px;align-items:center;background:${C.acc};border-radius:${RAD}px;box-shadow:0 4px 16px rgba(0,0,0,0.5);z-index:20">${sym('plus', 18, C.ink, 'semibold')}<span style="${ty('button', C.ink)}">New script</span></div>`;
  return page({ title: 'Projects', nav: { gear: true } }, body, ns);
}

// ---- the day-31 summary (MonthSummarySheet as built, design/pro 07b), with the new line under the buttons
export function summary() {
  const tileN = (n, l) => `<div class="col" style="flex:1;align-items:center;background:${C.ctl};border-radius:${RAD}px;padding:14px 6px;text-align:center"><span style="font:700 34px/1.2 'Bricolage Grotesque';color:#fff">${n}</span><span style="${ty('footnote', C.t2)}">${l}</span></div>`;
  const body = `<div style="padding-top:10px;${ty('title', C.t1)}">Your Welcome Month</div><div style="padding-top:4px;${ty('row', C.t2)}">16 November to 15 December</div>
   <div class="row" style="padding-top:20px;gap:8px;align-items:stretch">${tileN(9, 'takes')}${tileN(42, 'minutes on camera')}${tileN(3, 'scripts')}</div>
   <div class="row" style="margin-top:10px;background:${C.ctl};border-radius:${RAD}px;padding:8px 4px 8px 8px;gap:12px;align-items:center"><div style="width:48px;height:48px;border-radius:6px;background:url(${IMG('face.png')}) center/cover;flex:none"></div><span style="flex:1;${ty('row', C.t1)}">Your Day 1 video is kept, in “My First Video”.</span><span style="padding:0 12px;${ty('subheadline', C.acc)}">Open</span></div>
   <div style="padding-top:24px;${ty('subheadlineBold', C.t1)}">What happens now</div>
   <div class="col" style="padding-top:8px;gap:8px">${['Everything you made stays. From today, Sayfie is free: takes up to 9 minutes, saved and shared in 720p.', 'The captions and b-roll you added are kept, and come back with Pro.', 'Your two-camera takes keep their layout.', 'Tools marked PRO need Pro from today.'].map(t => `<span style="${ty('row', C.t1)}">${t}</span>`).join('')}</div>`;
  const pinned = `<div class="col" style="gap:8px">${btn('Keep Pro', 'primary')}${btn('Carry on free', 'secondary')}<div id="newline" style="text-align:center;${ty('captionMedium', C.t2)}">${TWO_PRICES}</div></div>`;
  return sheet({ title: '', body, pinned });
}
