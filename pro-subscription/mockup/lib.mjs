// lib.mjs - Pro subscription (issue #204, 2026-12-15): tokens, the app's type scale with its Dynamic Type sizes, the real SF Symbols
// (symbols.swift), and the built parts the subscription reuses: the Get Pro sheet (SheetBar, the scroll, the pinned area, NoticeBand,
// ProResultBody), the Settings page and its Plan section, ProjectsCard and the fitted ProSheet. The plan tile is the one that was built for
// pro-plans (PlanTile at 6ade829d, removed by 4cf02f5d), redrawn as built with Monthly and Yearly. New here: the trial line, the lock-screen
// notification and iOS's notification alert (system UI, drawn only for context).
// Geometry and styles follow sayfie-app main at b357c483 (GetProSheet, PriceLine, ProLineRow, ProResultBody, PlanCard, PlanSection, SheetBar,
// NoticeBand, ProjectsCard, ProSheet) and design/pro-plans/mockup/lib.mjs, which this file is adapted from. iPhone XR 414 x 896 pt; 1 CSS px = 1 pt.
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- tokens (Assets.xcassets)
export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', accHC: '#FFC766',
  ink: '#2E2008', mint: '#43A213', scrim: 'rgba(0,0,0,0.55)', ann: '#5AC8FA',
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
const UIS = {
  L: { largeTitle: 34, title1: 28, title2: 22, title3: 20, headline: 17, body: 17, callout: 16, subhead: 15, footnote: 13, caption1: 12 },
  XXXL: { largeTitle: 40, title1: 34, title2: 28, title3: 26, headline: 23, body: 23, callout: 22, subhead: 21, footnote: 19, caption1: 18 },
  AX1: { largeTitle: 44, title1: 38, title2: 34, title3: 31, headline: 28, body: 28, callout: 26, subhead: 25, footnote: 23, caption1: 22 },
  AX3: { largeTitle: 52, title1: 48, title2: 44, title3: 43, headline: 40, body: 40, callout: 38, subhead: 36, footnote: 33, caption1: 32 },
  AX5: { largeTitle: 60, title1: 58, title2: 56, title3: 55, headline: 53, body: 53, callout: 51, subhead: 49, footnote: 44, caption1: 43 },
};
let SZ = 'L';
export const setZ = z => { SZ = z; };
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
export const scaled = (base, style) => Math.round(base * px(style) / px(style, 'L'));

// ---- prices: StoreKit's displayPrice stand-ins. Indonesia everywhere, the US once (01l) to check the length
const PRICES = { id: { m: 'Rp 30.000', y: 'Rp 300.000', n: 2 }, us: { m: '$3.99', y: '$39.99', n: 2 } };
let PR = PRICES.id;
export const setPrices = k => { PR = PRICES[k]; };
export const P = () => PR;
export const TRIAL = '1 month';
export const END = '12 January', REMIND = '9 January', RENEW = '12 February', GRACE = '28 February', ENDED = '3 March';

// ---- SF Symbols, as masks so any token can colour them
const MAN = JSON.parse(fs.readFileSync(path.join(HERE, 'assets/symbols/symbols.json'), 'utf8'));
export function sym(name, pt, color, weight, extra) {
  weight = weight || 'medium';
  const m = MAN.find(x => x.name === name && x.weight === weight);
  if (!m) throw new Error('symbol not rendered: ' + name + ' ' + weight);
  const w = (m.w / 128 * pt).toFixed(1), h = (m.h / 128 * pt).toFixed(1);
  return `<span class="sym" title="${name}" style="width:${w}px;height:${h}px;background:${color};-webkit-mask-image:url(assets/symbols/${name}-${weight}.png);${extra || ''}"></span>`;
}
export function spinner(size, color) {
  size = size || 16; color = color || C.t2;
  let bars = '';
  for (let i = 0; i < 8; i++) bars += `<rect x="11" y="2" width="2" height="6" rx="1" fill="${color}" opacity="${(0.25 + 0.75 * ((8 - i) % 8) / 8).toFixed(2)}" transform="rotate(${i * 45} 12 12)"/>`;
  return `<svg class="spin" width="${size}" height="${size}" viewBox="0 0 24 24" style="flex:none">${bars}</svg>`;
}

// ---- the frame
export function statusBar(color) {
  color = color || '#fff';
  return `<div class="abs" style="left:37px;top:14px;z-index:40;${sys(600, 17, color)}">9:41</div>
  <div class="abs" style="left:103px;top:-1px;width:208px;height:31px;background:#000;border-radius:0 0 20px 20px;z-index:40"></div>
  <div class="abs row" style="left:318px;top:19px;gap:5px;align-items:center;z-index:40">${sym('cellularbars', 13, color, 'semibold')}${sym('wifi', 13, color, 'semibold')}${sym('battery.100', 14, color, 'regular', 'margin-left:2px')}</div>`;
}
export const home = h => `<div class="abs" style="left:140px;top:${(h || 896) - 14}px;width:134px;height:5px;border-radius:3px;background:#fff;z-index:40"></div>`;
export const ann = (x, y, t, extra) => `<div class="ann abs" style="left:${x}px;top:${y}px;${extra || ''}">${t}</div>`;
export const fold = y => `<div class="abs" style="left:0;top:${y}px;width:414px;height:2px;background:${C.ann};z-index:60"></div>${ann(150, y + 6, '896: the XR screen ends here')}`;

// ---- buttons (EditButtonStyle): primary accent/accentInk, secondary camControl/camText, text accent; .large 44, .tall 52
export function btn(label, role, o) {
  o = o || {}; const A = ax(); const tall = o.size === 'tall';
  const face = role === 'primary' ? C.acc : role === 'secondary' ? C.ctl : 'transparent';
  const col = role === 'primary' ? C.ink : role === 'secondary' ? C.t1 : C.acc;
  const st = role === 'text' ? ty('subheadline', col) : ty(tall ? 'button' : 'subheadlineBold', col);
  return `<div class="row center" style="min-height:${tall ? 52 : 44}px;padding:${A ? 8 : 0}px 16px;gap:8px;border-radius:${RAD}px;background:${face};width:100%;text-align:center;${o.op != null ? 'opacity:' + o.op + ';' : ''}">${o.spin ? spinner(16, col) : ''}<span style="${st}">${label}</span></div>`;
}

// ---- NoticeBand as built
export function notice(o) {
  const A = ax(); const gz = A ? Math.round(px('footnote') * 0.95) : 14;
  const first = Math.round(px(o.title ? 'footnoteStrong' : 'footnote') * lh('footnote'));
  return `<div class="row" style="background:${C.ctl};border-radius:${RAD}px;padding:10px 12px;gap:8px;align-items:flex-start;width:100%${o.style ? ';' + o.style : ''}">
   <div class="row" style="height:${first}px;align-items:center;flex:none">${sym(o.glyph, gz, o.glyphCol || C.t2)}</div>
   <div class="col" style="flex:1;gap:2px;min-width:0">${o.title ? `<span style="${ty('footnoteStrong', C.t1)}">${o.title}</span>` : ''}<span style="${ty('footnote', o.title ? C.t2 : C.t1)}">${o.message}</span></div></div>`;
}
export const NOTICES = {
  offline: { glyph: 'wifi.slash', title: "Can't reach the App Store right now.", message: 'Check your connection, then try again.' },
  purchasesOff: { glyph: 'hourglass', title: 'Purchases are turned off on this iPhone', message: "They're turned off in Screen Time. Whoever manages Screen Time can turn them on." },
  trialFailed: { glyph: 'exclamationmark.circle', title: "The trial didn't start.", message: 'Try again in a moment.' },
  restoreEnded: { glyph: 'info.circle', title: `Your Pro ended on ${ENDED}`, message: 'Choose a plan below to turn it on again.' },
  onHold: { glyph: 'exclamationmark.circle', glyphCol: C.acc, title: 'Your Pro is on hold', message: "Apple couldn't take your last payment. Update it, and Pro comes back by itself." },
};

// ---- the plan tile (built PlanTile, record 0125). o: plan 'monthly'|'yearly', sel, loading, dim, hc, form 'half'|'full'|'stack'
export function tile(o) {
  const pr = P(); const form = o.form || 'half';
  const name = o.plan === 'monthly' ? 'Monthly' : 'Yearly';
  const price = o.plan === 'monthly' ? pr.m : pr.y;
  const per = o.plan === 'monthly' ? 'a month' : (o.noSaving ? 'a year' : `a year · ${pr.n} months free`);
  const acc = o.hc ? C.accHC : C.acc;
  const gz = Math.min(34, scaled(22, 'subheadlineBold'));
  const glyph = o.sel ? sym('checkmark.circle.fill', gz, acc) : sym('circle', gz, C.t2);
  const nameLine = Math.round(px('subheadlineBold') * lh('subheadlineBold'));
  const priceEl = o.loading
    ? `<div class="row" style="height:${Math.round(px('title2') * 1.2 + px('captionMedium') * lh('captionMedium') + 1)}px;align-items:center">${spinner(16, C.t2)}</div>`
    : `<span data-price style="${ty('title2', C.t1, 'font-variant-numeric:tabular-nums')}">${price}</span>`;
  const perEl = o.loading ? '' : `<span style="${ty('captionMedium', C.t2)}">${per}</span>`;
  const outline = o.sel ? `inset 0 0 0 2px ${acc}` : `inset 0 0 0 ${o.hc ? 1.5 : 1}px ${o.hc ? 'rgba(255,255,255,0.36)' : C.line}`;
  const glyphCol = `<div class="row" style="height:${nameLine}px;align-items:center;flex:none">${glyph}</div>`;
  const nameEl = `<span style="${ty('subheadlineBold', C.t1)}">${name}</span>`;
  const face = o.pressed ? `background:${C.ctl};` : '';
  if (form === 'full') {
    const inner = `${glyphCol}<div class="col" style="flex:1;gap:1px;min-width:0">${nameEl}${perEl}</div><div style="align-self:center;text-align:right">${o.loading ? spinner(16, C.t2) : priceEl}</div>`;
    return `<div class="row" data-tile="${o.plan}" style="${face}min-height:76px;padding:12px 14px 12px 12px;gap:8px;align-items:flex-start;border-radius:${RAD}px;box-shadow:${outline};width:100%${o.dim ? ';opacity:' + DIM : ''}">${inner}</div>`;
  }
  const inner = `${glyphCol}<div class="col" style="flex:1;gap:${form === 'stack' ? 2 : 1}px;min-width:0">${nameEl}${priceEl}${perEl}</div>`;
  return `<div class="row" data-tile="${o.plan}" style="${face}min-height:76px;padding:12px;gap:8px;align-items:flex-start;border-radius:${RAD}px;box-shadow:${outline};${form === 'half' ? 'flex:1;min-width:0' : 'width:100%'}${o.dim ? ';opacity:' + DIM : ''}">${inner}</div>`;
}
// PlanChoice: Monthly leading, Yearly trailing; side by side up to xxxLarge (equal widths, 10 apart, one height), stacked from AX1 (8 apart)
export function tiles(o) {
  const st = ax();
  const f = st ? 'stack' : 'half';
  const a = tile({ plan: 'monthly', sel: o.sel === 'monthly', loading: o.loading, dim: o.dim, hc: o.hc, form: f, pressed: o.pressed === 'monthly' });
  const b = tile({ plan: 'yearly', sel: o.sel === 'yearly', loading: o.loading, dim: o.dim, hc: o.hc, form: f, pressed: o.pressed === 'yearly' });
  return `<div class="${st ? 'col' : 'row'}" style="gap:${st ? 8 : 10}px;align-items:stretch;width:100%">${a}${b}</div>`;
}
// the line above the button (built PriceLine's shape: subheadlineMedium camText2, the billed price subheadlineBold camText, centred)
export function termLine(o, extra) {
  const pr = P(); const price = o.sel === 'monthly' ? pr.m : pr.y; const per = o.sel === 'monthly' ? 'a month' : 'a year';
  const b = `<span style="${ty('subheadlineBold', C.t1)}">${price}</span>`;
  const words = o.trial ? `Free for ${TRIAL}, then ${b} ${per}. Cancel anytime in Settings.`
    : `Charged today, then every ${o.sel === 'monthly' ? 'month' : 'year'} until you cancel. Cancel anytime in Settings.`;
  return `<div id="termLine" style="width:100%;text-align:center;${ty('subheadlineMedium', C.t2)}${extra ? ';' + extra : ''}">${words}</div>`;
}
// the main button's label: short up to AX2, the whole term from AX3 (pinsLittle)
export function buyLabel(o) {
  const pr = P(); const price = o.sel === 'monthly' ? pr.m : pr.y; const per = o.sel === 'monthly' ? 'a month' : 'a year';
  if (o.trial) return pinsLittle() ? `Try ${TRIAL} free, then ${price} ${per}` : `Try ${TRIAL} free`;
  return `Get Pro for ${price} ${per}`;
}

// ---- the Get Pro sheet: large, top 54, camBg, radius 8; SheetBar (Close glyph, "Sayfie Pro"); the scroll; the pinned area
function sheetBar(title, o) {
  o = o || {};
  const close = o.noClose ? '' : `<div class="abs center" style="left:4px;top:0;width:44px;height:44px${o.closeOp != null ? ';opacity:' + o.closeOp : ''}">${sym('xmark', 20, C.t2)}</div>`;
  return `<div style="position:relative;min-height:44px;flex:none;display:flex;align-items:${ax() ? 'flex-start' : 'center'};justify-content:center;padding:${ax() ? '0 16px 0 52px' : '0 16px'}">${close}${title ? `<span style="${ty('barCompact', C.t1, 'text-align:center')}">${title}</span>` : ''}</div>`;
}
// o: closeOp, body, result, pinned, scrollTo, off, whole, over
export function sheet(o) {
  const whole = !!o.whole;
  const scroll = o.result ? `<div id="room" style="flex:1;position:relative;min-height:0">${o.result}</div>`
    : `<div id="scroll" data-to="${o.scrollTo || ''}" data-off="${o.off || 0}" style="${whole ? '' : 'flex:1;min-height:0;'}overflow:hidden;position:relative"><div class="col" style="padding:0 16px 24px 16px">${o.body}</div></div>`;
  const pinned = `<div id="pinned" class="col" style="flex:none;gap:10px;padding:12px 16px 42px 16px;border-top:1px solid ${C.line};background:${C.camBg}">${o.pinned}</div>`;
  const sh = `<div class="${whole ? '' : 'abs '}col" style="${whole ? 'position:relative;margin-top:54px;' : 'left:0;top:54px;height:842px;'}width:414px;background:${C.camBg};border-radius:${RAD}px ${RAD}px 0 0;overflow:hidden">
    ${sheetBar('Sayfie Pro', o)}${scroll}${pinned}</div>`;
  return `<div class="screen" id="screen" data-auto="${whole ? 1 : 0}" style="width:414px;${whole ? 'min-height:896px' : 'height:896px'};background:#000;position:relative;overflow:hidden">${statusBar()}${sh}${whole ? '' : home()}${o.over || ''}</div>`;
}
// ProResultBody as built
export function result(title, message, o) {
  o = o || {};
  const disc = o.pending ? `<div class="center" style="width:56px;height:56px;border-radius:28px;background:${C.ctl}">${sym('clock', 26, C.acc, 'bold')}</div>`
    : `<div class="center" style="width:56px;height:56px;border-radius:28px;background:${C.mint}">${sym('checkmark', 26, C.ink, 'bold')}</div>`;
  const msg = o.changed ? message.replace(o.changed, `<span style="${ty('row', C.t2)};box-shadow:inset 0 -2px 0 ${C.ann}">${o.changed}</span>`) : message;
  return `<div id="resultBlock" data-at="${o.at || 0.42}" class="col" style="position:absolute;left:24px;right:24px;align-items:center;text-align:center">${disc}<div style="height:16px"></div><span style="${ty('title2', C.t1)}">${title}</span><div style="height:8px"></div><span style="${ty('row', C.t2)}">${msg}</span>${o.extra || ''}</div>`;
}

// ---- What Pro adds (copy.md 1): the AI voice first, then the two built lines
export const ADDS = [
  ['waveform', 'A natural AI voice reads your script in Listen: 30 minutes of new audio a month'],
  ['arrow.down.to.line', "Save and share in 1080p, including every take you've already recorded"],
  ['infinity', 'Record takes longer than 9 minutes'],
];
function addsLine([g, w]) {
  const gz = scaled(18, 'row'); const slot = Math.max(24, gz + 6);
  const first = Math.round(px('row') * lh('row'));
  return `<div class="row" style="gap:10px;align-items:flex-start"><div class="row center" style="width:${slot}px;height:${first}px;flex:none">${sym(g, gz, C.acc)}</div><span style="flex:1;${ty('row', C.t1)}">${w}</span></div>`;
}
const APPLE_ID = "Pro belongs to your Apple ID. There's no Sayfie account.";
export function aboutText(trial, monthlyOnly) {
  const pr = P();
  const plans = monthlyOnly ? `Monthly at ${pr.m} a month` : `Monthly at ${pr.m} a month or Yearly at ${pr.y} a year`;
  return trial
    ? `Sayfie Pro is a subscription that renews automatically: ${plans}. With the free trial you pay nothing for ${TRIAL}, then the plan you chose is charged to your Apple ID and renews at the end of each period, unless you cancel at least 24 hours before. Cancel anytime in Settings in Sayfie (Manage subscription) or in your Apple ID's subscriptions. The trial includes 10 minutes of new AI voice; paid Pro includes 30 minutes a month. AI audio you've made keeps playing after Pro ends.`
    : `Sayfie Pro is a subscription that renews automatically: ${plans}. Your Apple ID is charged when you confirm and again at the end of each period, unless you cancel at least 24 hours before. Cancel anytime in Settings in Sayfie (Manage subscription) or in your Apple ID's subscriptions. Pro includes 30 minutes of new AI voice a month. AI audio you've made keeps playing after Pro ends.`;
}
function pairLinks(a, b, style, op) {
  const A = ax();
  const l = t => `<div class="center" style="min-height:44px;${ty(style, C.acc, 'text-align:center')}">${t}</div>`;
  if (A) return `<div class="col" style="gap:0;align-items:center;width:100%${op != null ? ';opacity:' + op : ''}">${l(a)}${l(b)}</div>`;
  return `<div class="row" style="gap:10px;align-items:center;justify-content:center;width:100%${op != null ? ';opacity:' + op : ''}">${l(a)}<span style="${ty(style, C.t2)}">·</span>${l(b)}</div>`;
}
// the scroll. o: headline 'trial' | 'paid' | null (eligibility unknown: the slot is held empty), top (html above the headline, e.g. a notice at AX3+),
//   afterHeadline (the tiles and the line at accessibility sizes), about 'trial' | 'paid' | null (hidden without prices), linksOp
export function offer(o) {
  o = o || {};
  let s = '';
  if (o.top) s += `<div style="padding-top:8px">${o.top}</div>`;
  const hl = o.headline === 'trial' ? `Try Pro free for ${TRIAL}` : o.headline === 'paid' ? 'Get Sayfie Pro' : '';
  // the headline stops growing at AX1 (31 pt), so at AX5 it never reaches the tile price (56 pt): "free" stays quieter than the billed amount
  const hlSize = ax() ? px('headline', 'AX1') : px('headline');
  if (o.headline !== 'none') s += `<div id="headline" style="padding-top:16px;${ty('headline', C.t1, `font-size:${hlSize}px`)};min-height:${Math.round(hlSize * 1.2) + 16}px">${hl}</div>`;
  if (o.afterHeadline) s += `<div id="choice" class="col" style="padding-top:14px;gap:10px">${o.afterHeadline}</div>`;
  s += `<div id="adds-h" style="padding-top:${o.afterHeadline ? 28 : 22}px;${ty('subheadlineBold', C.t1)}">What Pro adds</div>`;
  s += `<div class="col" style="padding-top:12px;gap:12px">${ADDS.map(addsLine).join('')}</div>`;
  s += `<div style="padding-top:20px;${ty('captionMedium', C.t2)}">Every tool stays free, with no watermark and no limit on scripts or takes.</div>`;
  s += `<div style="padding-top:12px;${ty('captionMedium', C.t2)}">${APPLE_ID}</div>`;
  s += `<div id="ways" style="padding-top:8px">${pairLinks('Restore Purchases', 'Redeem a code', 'subheadline', o.linksOp)}</div>`;
  s += `<div id="legal">${pairLinks('Terms of Use', 'Privacy Policy', 'footnoteStrong', o.linksOp)}</div>`;
  if (o.about) s += `<div id="about" style="padding-top:12px;${ty('captionMedium', C.t2)}"><span style="${ty('captionStrong', C.t1)}">About Pro.</span> ${aboutText(o.about === 'trial', o.monthlyOnly)}</div>`;
  return s;
}

// ---- iOS's notification alert (system UI; iOS 18 dark, as on the XR)
export function iosAlert() {
  const b = (t, w) => `<div class="center" style="flex:1;height:44px;${sys(w, 17, '#0A84FF')}">${t}</div>`;
  return `<div class="abs" style="left:0;top:0;width:414px;height:896px;background:rgba(0,0,0,0.48);z-index:45"></div>
  <div class="abs col" style="left:72px;top:356px;width:270px;border-radius:14px;overflow:hidden;background:rgba(37,37,37,0.94);z-index:46">
   <div class="col" style="padding:19px 16px 18px 16px;gap:4px;text-align:center"><span style="${sys(600, 17, '#fff', 'line-height:22px')}">“Sayfie” Would Like to Send You Notifications</span>
   <span style="${sys(400, 13, '#fff', 'line-height:17px')}">Notifications may include alerts, sounds, and icon badges. These can be configured in Settings.</span></div>
   <div class="row" style="border-top:0.5px solid rgba(255,255,255,0.22)">${b('Don’t Allow', 400)}<div style="width:0.5px;background:rgba(255,255,255,0.22)"></div>${b('Allow', 600)}</div></div>`;
}

// ---- Settings (as built)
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
export function actionRow(label) {
  return `<div class="row" style="min-height:52px;padding:14px 16px;align-items:center"><span style="flex:1;${ty('subheadline', C.acc)}">${label}</span></div>`;
}
export function linkRow(label, value) {
  const A = ax();
  const chev = sym('chevron.right', A ? 20 : 14, C.t2, 'semibold');
  if (A) return `<div class="row" style="padding:14px 12px 14px 16px;gap:8px;align-items:center"><div class="col" style="flex:1;gap:4px"><span style="${ty('row', C.t1)}">${label}</span>${value ? `<span style="${ty('row', C.t2)}">${value}</span>` : ''}</div>${chev}</div>`;
  return `<div class="row" style="height:52px;padding:0 14px 0 16px;gap:10px;align-items:center"><span style="flex:1;${ty('row', C.t1)}">${label}</span>${value ? `<span style="${ty('row', C.t2)}">${value}</span>` : ''}${chev}</div>`;
}
export const PRO_BODY = 'The AI voice in Listen, 1080p saves and takes longer than 9 minutes are on.';
export const FREE_BODY = ['Record in full quality, up to 9 minutes a take. Save and share in 720p.', 'Every tool, as many scripts and takes as you like, with no watermark.'];
// PlanCard: title (headline camText) and trailing (rowBold accent); 6; body (row camText2, 8 apart); small lines (captionMedium, 8 above);
// checking (a 14 spinner and the small line); a notice (12 above); the card's action (14 above, .large 44); the price line (6 above)
export function planCard(o) {
  const A = ax();
  const head = `<div class="${A ? 'col' : 'row'}" style="justify-content:space-between;align-items:${A ? 'flex-start' : 'baseline'};gap:${A ? 4 : 12}px"><span style="${ty('headline', C.t1)}">${o.title}</span>${o.trailing ? `<span style="${ty('rowBold', C.acc, A ? '' : 'white-space:nowrap')}">${o.trailing}</span>` : ''}</div>`;
  let s = head + `<div class="col" style="padding-top:6px;gap:8px">${o.body.map(b => `<span style="${ty('row', C.t2)}">${b}</span>`).join('')}</div>`;
  if (o.checking) s += `<div class="row" style="padding-top:8px;gap:8px;align-items:center">${spinner(14)}<span style="${ty('captionMedium', C.t2)}">Checking with the App Store…</span></div>`;
  else (o.small || []).forEach(t => { s += `<div style="padding-top:8px;${ty('captionMedium', C.t2)}">${t}</div>`; });
  if (o.notice) s += `<div style="padding-top:12px">${notice(o.notice)}</div>`;
  if (o.action) s += `<div style="padding-top:14px">${btn(o.action[0], o.action[1])}</div>`;
  if (o.priceLine) s += `<div style="padding-top:6px;text-align:center;${ty('captionMedium', C.t2)}">${o.priceLine}</div>`;
  return `<div class="col" style="padding:16px">${s}</div>`;
}
export function planSection(o) {
  const rows = [planCard(o)];
  (o.rows || []).forEach((r, i) => { rows.push(i === 0 ? hair(0) : hair(16)); rows.push(actionRow(r)); });
  const head = `<div style="padding:0 16px 8px 16px;${ty('footnoteStrong', C.t2)}">Plan</div>`;
  const foot = `<div style="padding:8px 16px 0 16px;${ty('captionMedium', C.t2)}">${APPLE_ID}</div>`;
  return `<div id="plan" class="col">${head}${group(rows)}${foot}</div>`;
}
export function storagePrivacy() {
  const head = `<div style="padding:28px 16px 8px 16px;${ty('footnoteStrong', C.t2)}">Storage and privacy</div>`;
  const foot = `<div style="padding:8px 16px 0 16px;${ty('captionMedium', C.t2)}">Your voice, your videos and your scripts stay on your phone. No account. No tracking.</div>`;
  return head + group([linkRow('Storage', '4.8 GB'), hair(16), linkRow('Privacy')]) + foot + `<div style="padding-top:32px;text-align:center;${ty('captionMedium', C.t2)}">Sayfie 1.0 (42)</div>`;
}
export const settings = (o, extra) => page({ title: 'Settings', nav: { back: 'Projects' }, h: extra && extra.h, padBottom: 40 }, planSection(o) + storagePrivacy(), extra && extra.over);

// ---- Projects (as built): the card slot above Select, the cards, New script
const IMG = n => `assets/images/${n}`;
function projectCard(o) {
  const pic = o.img === 'tile' ? `<div class="center" style="width:64px;height:64px;flex:none;border-radius:6px;background:${C.ctl}">${sym('doc.text', 22, C.t2, 'regular')}</div>`
    : `<div style="width:64px;height:64px;flex:none;border-radius:6px;background:url(${IMG(o.img)}) center/cover"></div>`;
  return `<div style="background:${C.camBg};border-radius:${RAD}px;padding:8px 2px 8px 8px"><div class="row" style="height:64px;gap:4px;align-items:center"><div class="row" style="flex:1;gap:12px;align-items:center">${pic}<div class="col" style="flex:1;gap:2px"><span style="${ty('barCompact', C.t1)}">${o.title}</span><span style="${ty('captionMedium', C.t2)}">${o.read}</span></div></div><div class="center" style="width:44px;height:44px">${sym('ellipsis', 18, C.t2)}</div></div></div>`;
}
const PCARDS = [{ title: 'Our Coffee Story', read: '1 min 5 sec to read aloud', img: 'take3.jpg' }, { title: 'Weekly Update for the Team', read: '2 min to read aloud', img: 'project-weekly.jpg' }, { title: 'Coffee grinder review', read: '9 min to read aloud', img: 'frame-portrait.jpg' }, { title: 'My First Video', read: '30 sec to read aloud', img: 'project-first.jpg' }, { title: 'Practice: Ordering Coffee', read: '20 sec to read aloud', img: 'tile' }, { title: 'Product Demo for the Shop', read: '1 min 30 sec to read aloud', img: 'take2.jpg' }];
// ProjectsCard as built: camBg, radius 8, padding 14 / 6 / 16 / 16; title barCompact + Close (xmark 16, 44 x 44); body row camText2; the action secondary large
export function topCard(o) {
  return `<div class="col" style="background:${C.camBg};border-radius:${RAD}px;padding:14px 6px 16px 16px">
   <div class="row" style="align-items:flex-start;gap:0"><span style="flex:1;padding-top:2px;${ty('barCompact', C.t1)}">${o.title}</span><div class="center" style="width:44px;height:44px;margin-top:-12px">${sym('xmark', 16, C.t2)}</div></div>
   <div style="padding:4px 10px 0 0;${ty('row', C.t2)}">${o.body}</div>${o.button ? `<div style="padding:12px 10px 0 0">${btn(o.button, 'secondary')}</div>` : ''}</div>`;
}
export function projectsPage(card, over) {
  const select = `<div class="row" style="min-height:44px;justify-content:flex-end;align-items:center"><span style="${ty('subheadline', C.acc)}">Select</span></div>`;
  const body = `${card ? `<div style="padding:6px 0 4px 0">${topCard(card)}</div>` : ''}${select}<div class="col" style="gap:10px">${PCARDS.map(projectCard).join('')}</div>`;
  const ns = `<div class="abs row" style="right:20px;top:802px;height:52px;padding:0 20px;gap:8px;align-items:center;background:${C.acc};border-radius:${RAD}px;box-shadow:0 4px 16px rgba(0,0,0,0.5);z-index:20">${sym('plus', 18, C.ink, 'semibold')}<span style="${ty('button', C.ink)}">New script</span></div>`;
  return page({ title: 'Projects', nav: { gear: true } }, body, ns + (over || ''));
}

// ---- the fitted ProSheet as built: SheetBar title, the sentence (row camText2, 4 under), Get Pro (primary large, 20 under), Not now (secondary large, 8), 16, the home area
export function fittedProSheet(o, behind) {
  const body = `<div class="col" style="padding:0 0 50px 0">
    <div class="center" style="min-height:44px;padding:0 16px"><span style="${ty('barCompact', C.t1, 'text-align:center')}">${o.title}</span></div>
    <div style="padding:4px 16px 0 16px;${ty('row', C.t2)}">${o.sentence}</div>
    <div style="padding:20px 16px 0 16px">${btn('Get Pro', 'primary')}</div>
    <div style="padding:8px 16px 0 16px">${btn(o.notNow || 'Not now', 'secondary')}</div></div>`;
  return `<div class="screen" id="screen" style="width:414px;height:896px;background:#000;position:relative;overflow:hidden">${behind}
   <div class="abs" style="left:0;top:0;width:414px;height:896px;background:${C.scrim};z-index:35"></div>
   <div id="fitted" class="abs" style="left:0;bottom:0;width:414px;background:${C.camBg};border-radius:${RAD}px ${RAD}px 0 0;z-index:36">${body}</div>${statusBar()}${home()}</div>`;
}

// ---- the lock screen with the day-27 notification (system layout; only the words are ours)
export function appIcon(size) {
  const layers = ['mouth', 'tongue', 'eyes', 'catchlights'].map(n => `<img src="assets/icon/sayfie-icon-layer-${n}.svg" style="position:absolute;left:0;top:0;width:100%;height:100%">`).join('');
  return `<div style="position:relative;width:${size}px;height:${size}px;border-radius:${Math.round(size * 0.225)}px;overflow:hidden;background:linear-gradient(180deg,#F5C468,#F0B449 60%,#E5A53A);flex:none">${layers}</div>`;
}
