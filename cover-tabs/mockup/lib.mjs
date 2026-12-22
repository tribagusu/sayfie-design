// lib.mjs - cover tabs: tokens, the app's type scale with its Dynamic Type sizes, the real SF Symbols (symbols.swift), and the Edit page
// with the Cover pane open on the 402 x 874 simulator (the founder's screenshots): the Layout and Text tabs, the colour row with the
// picker and the saved colour, the Save to Photos pill and its states, the Free short pane. 1 CSS px = 1 pt.
// Base helpers copied from design/landscape-player-trim/mockup/lib.mjs.
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- tokens (sayfie-app/Sayfie/Assets.xcassets)
export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', ink: '#2E2008', rec: '#E1573A',
  scrim: 'rgba(0,0,0,0.55)', ann: '#5AC8FA',
};
export const RAD = 8, RADMARK = 4;

// ---- type (Theme+Type.swift): family, weight, size at Large, the iOS text style it scales with
const TSTY = {
  headline: ['br', 600, 20, 'title3'], bar: ['br', 600, 18, 'headline'], barCompact: ['br', 600, 16, 'callout'],
  subheadline: ['jk', 600, 15, 'subhead'], subheadlineBold: ['jk', 700, 15, 'subhead'], subheadlineMedium: ['jk', 500, 15, 'subhead'],
  row: ['jk', 500, 14, 'callout'], rowBold: ['jk', 700, 14, 'callout'],
  footnote: ['jk', 500, 13, 'footnote'], footnoteStrong: ['jk', 600, 13, 'footnote'], footnoteBold: ['jk', 700, 13, 'footnote'],
  caption: ['jk', 700, 12, 'caption1'], captionMedium: ['jk', 500, 12, 'caption1'], captionStrong: ['jk', 600, 12, 'caption1'],
  mark: ['jk', 800, 9, 'caption2'],
};
const UIS = {
  L: { title3: 20, headline: 17, body: 17, callout: 16, subhead: 15, footnote: 13, caption1: 12, caption2: 11 },
  XXXL: { title3: 26, headline: 23, body: 23, callout: 22, subhead: 21, footnote: 19, caption1: 18, caption2: 17 },
  AX5: { title3: 55, headline: 53, body: 53, callout: 51, subhead: 49, footnote: 44, caption1: 43, caption2: 40 },
};
export function px(name, z) { const t = TSTY[name]; z = z || 'L'; return Math.round(t[2] * UIS[z][t[3]] / UIS.L[t[3]] * 2) / 2; }
function lh(name, z) { z = z || 'L'; return TSTY[name][0] === 'br' ? 1.2 : (z === 'L' ? 1.32 : 1.22); }
export function ty(name, color, extra, z) {
  const t = TSTY[name]; z = z || 'L';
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

// ---- the device: the 402 x 874 simulator of the founder's screenshots
export const DEV = { w: 402, h: 874, top: 62, bottom: 34 };
function statusBar() {
  const icons = `<div class="abs row" style="right:28px;top:25px;gap:6px;align-items:center;z-index:45">${sym('cellularbars', 13, '#fff')}${sym('wifi', 13, '#fff')}${sym('battery.100', 13, '#fff', 'regular')}</div>`;
  return `<div class="abs" style="left:50px;top:20px;z-index:45;${sys(600, 17, '#fff')}">9:41</div>
    <div class="abs" style="left:${(402 - 125) / 2}px;top:11px;width:125px;height:37px;background:#000;border-radius:19px;z-index:45"></div>${icons}`;
}
const home = () => `<div class="abs" style="left:${(402 - 134) / 2}px;top:${874 - 13}px;width:134px;height:5px;border-radius:3px;background:#fff;z-index:45"></div>`;
export const ann = (x, y, t, extra) => `<div class="ann abs" style="left:${x}px;top:${y}px;${extra || ''}">${t}</div>`;
export const badge = (x, y, n) => `<div class="badge abs" style="left:${x}px;top:${y}px">${n}</div>`;
export const box = (x, y, w, h, extra) => `<div class="box abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra || ''}"></div>`;

// ================================================================ the page with a pane open (TakeView+Pane stageHeight)
// Large: nav 62..106, stage 116..408 (33.5% of 874 = 292), playback 36, track 64 (the filmstrip; Cover folds the other lanes), body, bar 48, home 34.
// AX sizes: the stage takes 26% (227), the body gets the rest (edit-page spec, responsive).
export function geo(z) {
  const ax = z && z.startsWith('AX');
  const stageTop = 116, stageH = ax ? 227 : 292;
  const playTop = stageTop + stageH, trackTop = playTop + 36, bodyTop = trackTop + 64, barTop = 874 - 34 - 48;
  return { stageTop, stageH, playTop, trackTop, bodyTop, barTop, bodyH: barTop - bodyTop };
}
export const PANE = { tabsH: 36, pad: 16, field: 40, tileW: 64, tileH: 40, tileGap: 8, cell: 44, dot: 28, ring: 36, divider: 24, sliderH: 65 };

// ---- colours: the six basics (proposed), names as VoiceOver reads them
export const BASICS = [['White', '#FFFFFF'], ['Black', '#111111'], ['Saffron', '#F0B449'], ['Yellow', '#FFE14D'], ['Red', '#EF4444'], ['Blue', '#4FC3F7']];
export const isLight = hex => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255 > 0.5; };
const HUE = 'conic-gradient(from 90deg,#ff3b30,#ff9500,#ffcc00,#34c759,#00c7be,#007aff,#5856d6,#af52de,#ff2d55,#ff3b30)';

// ---- the cover's line in its style (CoverTextRenderer, proposed: the colour always paints the letters; Band and Block keep their own
// box, dark under light letters and light under dark ones; Outline keeps its stroke, white under dark letters)
export function styled(words, style, color, size) {
  const light = isLight(color);
  const base = `font-size:${size}px;line-height:1.08;white-space:nowrap;text-transform:uppercase;color:${color};`;
  const jk = `font-family:'Plus Jakarta Sans';font-weight:800;`;
  switch (style) {
    case 'band': return `<span style="${jk}${base}display:inline-block;padding:${size * 0.1}px ${size * 0.3}px;border-radius:${size * 0.12}px;background:${light ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.92)'}">${words}</span>`;
    case 'block': return `<span style="${jk}${base}display:inline-block;padding:${size * 0.12}px ${size * 0.3}px;background:${light ? '#111111' : '#FFFFFF'}">${words}</span>`;
    case 'outline': return `<span style="${jk}${base}display:inline-block;padding:${size * 0.08}px;-webkit-text-stroke:${Math.max(1, size * 0.09)}px ${light ? '#000' : '#fff'};paint-order:stroke fill">${words}</span>`;
    case 'soft': return `<span style="font-family:ui-rounded,'SF Pro Rounded','Plus Jakarta Sans';font-weight:600;${base}display:inline-block;padding:${size * 0.3}px;text-shadow:0 ${size * 0.05}px ${size * 0.25}px rgba(0,0,0,0.55)">${words}</span>`;
    case 'serif': return `<span style="font-family:'New York',ui-serif,Georgia,serif;font-weight:700;${base}font-size:${size * 1.1}px;display:inline-block;padding:${size * 0.15}px;text-shadow:0 ${size * 0.04}px ${size * 0.1}px rgba(0,0,0,0.6)">${words}</span>`;
  }
}
export const STYLES = [['band', 'Band'], ['outline', 'Outline'], ['soft', 'Soft'], ['serif', 'Serif'], ['block', 'Block']];

// ---- the top bar: X, the title, and the Save to Photos pill in Export's place while Cover is open (Pro only)
export function savePill(state, z) {
  if (!state) return '';
  const ax = z && z.startsWith('AX');
  const face = `height:30px;border-radius:${RAD}px;background:${C.ctl};padding:0 10px;gap:5px;align-items:center`;
  if (ax) return `<div class="row center" style="${face};width:44px;padding:0;justify-content:center">${sym(state === 'saved' ? 'checkmark' : 'square.and.arrow.down', 16, C.t1, state === 'saved' ? 'semibold' : 'bold')}</div>`;
  const inner = state === 'saving'
    ? `<span class="spin"></span><span style="${ty('footnoteBold', C.t1)}">Saving…</span>`
    : state === 'saved'
      ? `${sym('checkmark', 13, C.t1)}<span style="${ty('footnoteBold', C.t1)}">Saved</span>`
      : `${sym('square.and.arrow.down', 14, C.t1, 'bold', 'margin-top:-2px')}<span style="${ty('footnoteBold', C.t1, 'white-space:nowrap')}">Save to Photos</span>`;
  return `<div class="row" id="savepill" style="${face};min-width:${state === 'idle' ? 0 : 92}px;justify-content:center">${inner}</div>`;
}
function navBar(o) {
  return `<div class="row" style="position:absolute;left:0;top:62px;width:402px;height:44px;align-items:center;justify-content:space-between;padding:0 16px">
    <div class="center" style="width:44px;height:44px;margin-left:-8px">${sym('xmark', 20, C.t1, 'regular')}</div>
    <div class="abs" style="left:0;right:0;top:0;height:44px;display:flex;align-items:center;justify-content:center;pointer-events:none"><span style="${ty('bar', C.t1, '', o.z && o.z.startsWith('AX') ? 'XXXL' : 'L')}">Take 1</span></div>
    ${o.pill === undefined ? '' : savePill(o.pill, o.z)}</div>`;
}

// ---- the stage: the cover's still cropped into its shape, the 1 pt edge, the text with its selection box (edit-page spec 05)
function stage(o, g) {
  if (o.live) {   // the short pane: the live picture, no shape
    const h = g.stageH, w = h * 9 / 16;
    return `<div class="abs" style="left:${(402 - w) / 2}px;top:${g.stageTop}px;width:${w}px;height:${h}px;background:url(assets/images/speaker.png) center 40%/cover"></div>`;
  }
  const tall = (o.aspect || 'tall') === 'tall';
  const h = tall ? g.stageH : Math.min(g.stageH, 374 * 9 / 16), w = tall ? h * 9 / 16 : 374;
  const x = (402 - w) / 2, y = g.stageTop + (g.stageH - h) / 2;
  const size = tall ? w * 0.076 : 17;
  const t = o.text === undefined ? 'Our coffee story' : o.text;
  const textHtml = t ? `<div class="abs" style="left:0;width:${w}px;top:${h * 0.78}px;transform:translateY(-50%);display:flex;justify-content:center">
      <div style="position:relative">${styled(t, o.style || 'band', o.color || '#FFFFFF', size)}
        <div class="abs" style="inset:-4px;border:1.5px solid #fff">${[[-4, -4], [-4, 'r'], ['b', -4], ['b', 'r']].map(([a, b]) => `<div class="abs" style="${a === 'b' ? 'bottom:-4.75px' : 'top:-4.75px'};${b === 'r' ? 'right:-4.75px' : 'left:-4.75px'};width:8px;height:8px;border-radius:4px;background:#fff"></div>`).join('')}</div></div></div>` : '';
  return `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden;background:url(assets/images/speaker.png) center ${tall ? '40%' : '30%'}/cover">
    <div class="abs" style="inset:0;border:1px solid #fff"></div>${textHtml}</div>`;
}
function playback(g, z) {
  return `<div class="row" style="position:absolute;left:0;top:${g.playTop}px;width:402px;height:36px;align-items:center;padding:0 12px">
    <div style="white-space:nowrap"><span style="${ty('captionStrong', C.t1, 'font-variant-numeric:tabular-nums')}">0:05</span><span style="${ty('captionStrong', C.t2, 'font-variant-numeric:tabular-nums')}"> / 0:12</span></div>
    <div class="abs center" style="left:${(402 - 44) / 2}px;top:-4px;width:44px;height:44px">${sym('play.fill', 20, C.t3)}</div>
    <div style="margin-left:auto" class="center">${sym('arrow.up.left.and.arrow.down.right', 18, C.t1)}</div></div>`;
}
function track(g, mark) {
  let s = ''; const x0 = 41, x1 = 425, top = 4;
  for (let x = x0, i = 0; x < x1; x += 32, i++) {
    const w = Math.min(32, x1 - x);
    s += `<div class="abs" style="left:${x}px;top:${top}px;width:${w}px;height:56px;background:url(assets/images/speaker.png) ${40 + (i % 5) * 4}% ${30 + (i % 3) * 3}%/auto 120px;filter:brightness(${0.92 + (i % 4) * 0.03})"></div>`;
  }
  const diamond = mark ? `<div class="abs" style="left:${201 - 6}px;top:${top - 6}px;width:12px;height:12px;transform:rotate(45deg) scale(0.85);background:#000;border:2px solid #fff;z-index:3"></div>` : '';
  return `<div class="abs" style="left:0;top:${g.trackTop}px;width:402px;height:64px;overflow:hidden">${s}
    <div class="abs" style="left:${x0}px;top:${top}px;width:${x1 - x0}px;height:56px;border-radius:4px 0 0 4px;box-shadow:inset 0 0 0 0.5px rgba(255,255,255,0.2)"></div>
    <div class="abs" style="left:199px;top:0;width:4px;height:${top + 56}px;background:#000"></div><div class="abs" style="left:200px;top:0;width:2px;height:${top + 56}px;background:#fff"></div>${diamond}</div>`;
}
export function proTag(mark) {
  return mark === 'outlined'
    ? `<span style="display:inline-flex;align-items:center;height:14px;padding:0 4px;border-radius:4px;border:1px solid ${C.acc};${ty('mark', C.acc, 'line-height:1')}">PRO</span>`
    : `<span style="display:inline-flex;align-items:center;height:14px;padding:0 4px;border-radius:4px;background:${C.acc};${ty('mark', C.ink, 'line-height:1')}">PRO</span>`;
}
function paneBar(g, o) {
  return `<div class="abs" style="left:0;top:${g.barTop}px;width:402px;height:82px;background:${C.camBg}">
    <div style="height:1px;background:${C.line}"></div>
    <div class="row" style="height:47px;align-items:center;justify-content:space-between;padding:0 3px">
      <div class="center" style="width:44px;height:44px">${sym('xmark', 20, C.t2)}</div>
      <div class="row" style="gap:6px;align-items:center"><span style="${ty('subheadline', C.t1, '', o.z && o.z.startsWith('AX') ? 'XXXL' : 'L')}">Cover</span>${o.mark ? proTag(o.mark) : ''}</div>
      ${o.short ? '<div style="width:44px"></div>' : `<div class="center" style="width:44px;height:44px">${sym('checkmark', 22, C.acc)}</div>`}
    </div></div>`;
}
// The in-pane notice (NoticeRow, inPane): the camControl face just above the bar, 16 in from the sides, 40 min, padding 8 above and below.
export function notice(text, action, z) {
  const ax = z && z.startsWith('AX');
  const btn = action ? `<div class="row center" style="height:30px;padding:0 10px;gap:5px;flex:none">${action.icon ? sym(action.icon, 14, C.acc, 'bold') : ''}<span style="${ty('footnoteStrong', C.acc, 'white-space:nowrap', z)}">${action.label}</span></div>` : '';
  return `<div class="abs" id="notice" style="left:0;right:0;bottom:0;padding:8px 0;background:${C.camBg};z-index:5">
    <div class="${ax ? 'col' : 'row'}" style="margin:0 16px;min-height:40px;padding:${ax ? 8 : 0}px 14px;align-items:${ax ? 'flex-start' : 'center'};border-radius:${RADMARK}px;background:${C.ctl}">
      <span style="flex:1;${ty(action ? 'footnoteStrong' : 'captionMedium', action ? C.t1 : C.t2, '', z)}">${text}</span>${btn}</div></div>`;
}

// ---- the tabs (PaneTabs): names packed left over a hairline, the active one white with a 2 pt line
export function tabs(labels, active, z) {
  const ax = z && z.startsWith('AX');
  const h = ax ? 64 : PANE.tabsH;
  return `<div style="position:relative;height:${h}px;flex:none;overflow:hidden">
    <div class="row" style="padding:0 16px;gap:20px;height:100%;align-items:flex-end">${labels.map((l, i) => `
      <div class="col" style="align-items:stretch"><div class="center" style="min-width:44px;height:${h - 2}px;padding:0 10px"><span style="${ty('rowBold', i === active ? C.t1 : C.t2, 'white-space:nowrap', z)}">${l}</span></div>
      <div style="height:2px;border-radius:1px;background:${i === active ? C.t1 : 'transparent'}"></div></div>`).join('')}</div>
    <div class="abs" style="left:0;right:0;bottom:0;height:1px;background:${C.line}"></div></div>`;
}

// ---- Layout tab
function segmented(aspect, z) {
  const opt = (label, glyph, on) => `<div class="row center" style="flex:1;height:26px;gap:5px;border-radius:${RADMARK}px;${on ? 'background:#fff;box-shadow:0 1px 3px rgba(0,0,0,0.24)' : ''}">
    ${sym(glyph, 14, on ? C.camBg : C.t2, 'regular')}<span style="${ty(on ? 'footnoteBold' : 'footnoteStrong', on ? C.camBg : C.t2, 'white-space:nowrap', z)}">${label}</span></div>`;
  return `<div class="row" style="height:44px;align-items:center"><div class="row" style="width:100%;min-height:30px;padding:2px;border-radius:${RAD}px;background:${C.ctl};align-items:center">
    ${opt('9:16 Tall', 'rectangle.portrait', aspect === 'tall')}${opt('16:9 Wide', 'rectangle', aspect === 'wide')}</div></div>`;
}
function cropRow(z) {
  const ax = z && z.startsWith('AX');
  const stepper = `<div class="row" style="height:44px;align-items:center"><div class="row" style="height:28px;border-radius:${RAD}px;background:${C.ctl};align-items:center">
    <div class="center" style="width:44px">${sym('minus', 14, C.t3, 'bold')}</div><div style="min-width:60px;text-align:center;${ty('rowBold', C.t1, 'font-variant-numeric:tabular-nums', z)}">100%</div><div class="center" style="width:44px">${sym('plus', 14, C.t1, 'bold')}</div></div></div>`;
  const reset = `<div class="center" style="height:44px"><div class="center" style="height:30px;padding:0 10px;border-radius:${RAD}px;background:${C.ctl};opacity:0.45"><span style="${ty('footnoteStrong', C.t1, '', z)}">Reset</span></div></div>`;
  return `<div class="row" style="min-height:44px;align-items:center;gap:12px">
    <span style="${ty('footnoteStrong', C.t1, '', z)}">Crop</span><div style="flex:1"></div>${stepper}${reset}</div>`;
}
const hintLine = (glyph, words, z) => `<div class="row" style="gap:8px;align-items:flex-start;min-height:20px">
  <div class="center" style="width:16px;height:${px('caption', z) * 1.32}px;flex:none">${sym(glyph, 14, C.t2, 'regular')}</div><span style="${ty('caption', C.t2, '', z)}">${words}</span></div>`;
export function layoutTab(o) {
  const z = o.z || 'L';
  return `<div class="col" style="padding:12px 16px 12px">
    ${segmented(o.aspect || 'tall', z)}
    <div style="height:8px"></div>${cropRow(z)}
    <div style="height:12px"></div>
    <div class="col" style="gap:8px">${hintLine('hand.pinch', 'Drag and pinch the picture to crop it.', z)}${hintLine('arrow.left.and.right', 'Scroll the track to pick the moment.', z)}</div></div>`;
}

// ---- Text tab
export function styleTile(style, chosen, color) {
  return `<div class="center" style="width:${PANE.tileW}px;height:44px"><div class="center" style="width:${PANE.tileW}px;height:${PANE.tileH}px;border-radius:${RAD}px;background:${C.ctl};position:relative;overflow:hidden">
    ${styled('Aa', style, color, 15)}${chosen ? `<div class="abs" style="inset:0;border-radius:${RAD}px;border:2px solid ${C.acc}"></div>` : ''}</div></div>`;
}
// The colour row: [More colors (the hue ring)] [Saved] | six basics. o.color = the text colour now; o.saved = the saved colour or null.
export function colorRow(o) {
  const cur = (o.color || '#FFFFFF').toUpperCase(), saved = o.saved ? o.saved.toUpperCase() : null;
  const isBasic = BASICS.some(b => b[1] === cur), isSaved = saved === cur, isCustom = !isBasic && !isSaved;
  const ring = on => on ? `<div class="abs" style="left:${(44 - PANE.ring) / 2}px;top:${(44 - PANE.ring) / 2}px;width:${PANE.ring}px;height:${PANE.ring}px;border-radius:50%;border:2px solid #fff"></div>` : '';
  const dot = (hex, on, id) => `<div class="center" ${id ? `id="${id}"` : ''} style="position:relative;width:44px;height:44px;flex:none">
    <div style="width:${PANE.dot}px;height:${PANE.dot}px;border-radius:50%;background:${hex};box-shadow:inset 0 0 0 1px ${C.line}"></div>${ring(on)}</div>`;
  const wheel = `<div class="center" id="wheel" style="position:relative;width:44px;height:44px;flex:none">
    <div style="width:${PANE.dot}px;height:${PANE.dot}px;border-radius:50%;background:${HUE};display:flex;align-items:center;justify-content:center">
      <div style="width:${PANE.dot - 10}px;height:${PANE.dot - 10}px;border-radius:50%;background:${isCustom ? cur : C.camBg}"></div></div>${ring(isCustom)}</div>`;
  const slot = saved
    ? dot(saved, isSaved, 'saved')
    : `<div class="center" id="saved" style="position:relative;width:44px;height:44px;flex:none">
        <div class="center" style="width:${PANE.dot}px;height:${PANE.dot}px;border-radius:50%;border:1.5px dashed ${C.t2}">${sym('plus', 12, C.t2)}</div></div>`;
  return `<div class="row" id="colors" style="height:44px;align-items:center">${wheel}${slot}
    <div style="width:1px;height:${PANE.divider}px;background:${C.line};margin:0 8px;flex:none"></div>
    ${BASICS.map(b => dot(b[1], b[1] === cur)).join('')}</div>`;
}
function slider(z, value) {
  const f = value ?? 0.47;
  return `<div class="col" style="gap:4px">
    <div class="row" style="justify-content:space-between"><span style="${ty('footnoteStrong', C.t1, '', z)}">Size</span><span style="${ty('footnoteStrong', C.t2, '', z)}">Medium</span></div>
    <div class="row" style="gap:8px;align-items:center;height:44px">
      ${z.startsWith('AX') ? '' : `<span style="${ty('captionMedium', C.t2, '', z)}">Smaller</span>`}
      <div style="flex:1;position:relative;height:44px">
        <div class="abs" style="left:0;right:0;top:21px;height:2px;border-radius:1px;background:rgba(255,255,255,0.2)"></div>
        <div class="abs" style="left:0;width:${f * 100}%;top:21px;height:2px;border-radius:1px;background:${C.acc}"></div>
        <div class="abs" style="left:calc(${f * 100}% - 9px);top:13px;width:18px;height:18px;border-radius:9px;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,0.3)"></div></div>
      ${z.startsWith('AX') ? '' : `<span style="${ty('captionMedium', C.t2, '', z)}">Larger</span>`}</div></div>`;
}
export function textTab(o) {
  const z = o.z || 'L';
  const t = o.text === undefined ? 'Our coffee story' : o.text;
  return `<div class="col" style="padding:10px 16px 10px">
    <div class="row" id="field" style="min-height:${PANE.field}px;padding:0 12px;border-radius:${RAD}px;background:${C.ctl};align-items:center">
      <span style="${ty('row', t ? C.t1 : C.t2, 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis', z)}">${t || 'Your title'}</span></div>
    <div style="height:12px"></div>
    <div class="row" id="styles" style="gap:${PANE.tileGap}px">${STYLES.map(([s]) => styleTile(s, s === (o.style || 'band'), o.color || '#FFFFFF')).join('')}</div>
    <div style="height:12px"></div>
    ${colorRow(o)}
    <div style="height:8px"></div>
    <div id="size">${slider(z)}</div></div>`;
}

// ---- the short pane on Free (ShortPaneBody): headline, sentence, kept line, the teaser, Get Pro, Not now
function shortPane(o) {
  const thumb = (w, h, pos) => `<div style="position:relative;width:${w}px;height:${h}px;border-radius:${RADMARK}px;overflow:hidden;background:url(assets/images/speaker.png) ${pos}/cover;flex:none">
    <div class="abs" style="left:0;right:0;top:${h * 0.78}px;transform:translateY(-50%);display:flex;justify-content:center">${styled('Your title', 'band', '#FFFFFF', h === 72 && w < 60 ? 5.5 : 8)}</div></div>`;
  return `<div class="col" style="padding:14px 16px 8px">
    <div style="${ty('bar', C.t1)}">The picture people see first</div>
    <div style="margin-top:6px;${ty('row', C.t2)}">Pick a moment, add a title and save it to Photos.</div>
    ${o.kept ? `<div style="margin-top:6px;${ty('row', C.t2)}">Your cover is kept. Changing it needs Pro.</div>` : ''}
    <div class="row" id="teaser" style="margin-top:12px;gap:8px;align-items:flex-end">${thumb(40.5, 72, 'center 40%')}${thumb(128, 72, 'center 30%')}</div>
    <div class="center" style="margin-top:12px;height:44px;border-radius:${RAD}px;background:${C.acc}"><span style="${ty('subheadlineBold', C.ink)}">Get Pro</span></div>
    <div class="center" style="margin-top:4px;height:44px"><span style="${ty('rowBold', C.acc)}">Not now</span></div></div>`;
}

// ================================================================ the page
// o: { tab: 'layout'|'text', aspect, style, color, saved, text, pill, notice: [text, action], z, short, kept, overlay, sheet }
export function page(o) {
  const z = o.z || 'L'; const g = geo(z);
  let body;
  if (o.short) body = shortPane(o);
  else body = `${tabs(['Layout', 'Text'], o.tab === 'text' ? 1 : 0, z)}<div id="tabbody" style="position:relative;flex:1;min-height:0;overflow:hidden">
      <div id="scroll" style="transform:translateY(${-(o.scroll || 0)}px)">${o.tab === 'text' ? textTab(o) : layoutTab(o)}</div></div>`;
  return `<div class="phone" style="width:402px;height:874px">
  ${statusBar()}${navBar({ pill: o.short ? undefined : (o.pill || 'idle'), z })}
  ${stage(o.short ? { live: true } : o, g)}
  ${playback(g, z)}
  ${track(g, !o.short || o.kept)}
  <div class="col" id="body" style="position:absolute;left:0;top:${g.bodyTop}px;width:402px;height:${g.bodyH}px;background:${C.camBg};overflow:hidden">${body}
    ${o.notice ? notice(o.notice[0], o.notice[1], z) : ''}</div>
  ${paneBar(g, { mark: o.short ? 'filled' : o.mark, short: o.short, z })}
  ${home()}
  ${o.sheet || ''}
  ${o.overlay || ''}
</div>`;
}

// ---- the Edit page with no pane: the tool strip, Cover wearing PRO on Free (for the board)
export function stripPage() {
  const tools = [['Trim', 'scissors'], ['Captions', 'captions.bubble', 1], ['Cover', 'photo', 1], ['Frame', 'crop'], ['B-Roll', 'photo.on.rectangle.angled', 1]];
  return `<div class="phone" style="width:402px;height:874px">${statusBar()}
    <div class="row" style="position:absolute;left:0;top:62px;width:402px;height:44px;align-items:center;justify-content:space-between;padding:0 16px">
      <div class="center" style="width:44px;height:44px;margin-left:-8px">${sym('xmark', 20, C.t1, 'regular')}</div>
      <div class="abs" style="left:0;right:0;top:0;height:44px;display:flex;align-items:center;justify-content:center"><span style="${ty('bar', C.t1)}">Take 1</span></div>
      <div class="row center" style="height:30px;padding:0 10px;gap:5px;border-radius:${RAD}px;background:#fff;min-width:80px">${sym('arrow.down.to.line', 14, C.camBg, 'bold')}<span style="${ty('footnoteBold', C.camBg)}">Export</span></div></div>
    <div class="abs" style="left:${(402 - 520 * 9 / 16) / 2}px;top:116px;width:${520 * 9 / 16}px;height:520px;background:url(assets/images/speaker.png) center 40%/cover"></div>
    ${playback({ playTop: 636 })}
    ${track({ trackTop: 672 }, false)}
    <div class="row" style="position:absolute;left:0;top:${874 - 34 - 80}px;width:402px;height:114px;background:${C.camBg};padding:12px 15px 46px">${tools.map(([l, s, pro]) => `
      <div class="col center" style="position:relative;width:64px;height:56px;gap:5px">
        <div class="center" style="height:24px">${sym(s, 22, C.t2, 'regular')}</div>
        <div style="${ty('footnote', C.t2, 'white-space:nowrap')}">${l}</div>
        ${pro ? `<div class="abs" style="right:2px;top:2px">${proTag('filled')}</div>` : ''}
      </div>`).join('')}</div>${home()}</div>`;
}

// ---- sheets over the page: the system colour picker (sketch), the Photos primer, the failure alert
export function pickerSheet() {
  const top = 437; const cols = 12, rows = 6, cw = (402 - 32) / cols;
  const hue = (c, r) => r === 0 ? `hsl(0,0%,${100 - c * (100 / 11)}%)` : `hsl(${c * 30},${90 - (r > 3 ? (r - 3) * 10 : 0)}%,${[0, 28, 40, 52, 64, 76][r]}%)`;
  let grid = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) grid += `<div style="width:${cw}px;height:${cw * 0.92}px;background:${hue(c, r)}"></div>`;
  return `<div class="abs" style="inset:0;background:rgba(0,0,0,0.0);z-index:40"></div>
  <div class="abs" style="left:0;top:${top}px;width:402px;height:${874 - top}px;background:#1C1C1E;border-radius:12px 12px 0 0;z-index:41;overflow:hidden">
    <div class="row" style="height:56px;align-items:center;justify-content:space-between;padding:0 16px">
      ${sym('eyedropper', 20, '#0A84FF', 'regular')}<span style="${sys(600, 17, '#fff')}">Text color</span>${sym('xmark.circle.fill', 28, 'rgba(235,235,245,0.3)', 'regular')}</div>
    <div class="row" style="margin:0 16px;height:30px;border-radius:8px;background:rgba(118,118,128,0.24);padding:2px">
      ${['Grid', 'Spectrum', 'Sliders'].map((l, i) => `<div class="center" style="flex:1;border-radius:6px;${i === 0 ? 'background:#636366' : ''}"><span style="${sys(600, 13, '#fff')}">${l}</span></div>`).join('')}</div>
    <div style="margin:16px 16px 0;display:grid;grid-template-columns:repeat(${cols},${cw}px);border-radius:8px;overflow:hidden;position:relative">${grid}
      <div class="abs" style="left:${cw * 10 + 1}px;top:${cw * 0.92 * 3}px;width:${cw - 2}px;height:${cw * 0.92}px;border:3px solid #fff;border-radius:3px"></div></div>
    <div class="abs" style="left:16px;right:16px;bottom:22px;${sys(400, 12, 'rgba(235,235,245,0.6)', 'text-align:center')}">iOS draws this sheet (UIColorPickerViewController, medium detent). Sketch only.</div>
  </div>`;
}
export function primerSheet(denied) {
  const h = denied ? 252 : 318;
  const inner = denied
    ? `<div style="${ty('headline', C.t1)}">Adding to Photos is switched off</div>
       <div style="${ty('row', C.t1)}">Saving needs it. Two taps in Settings turn it back on. Then come back to Sayfie.</div>
       <div class="center" style="height:44px;border-radius:${RAD}px;background:${C.acc}"><span style="${ty('subheadlineBold', C.ink)}">Open Settings</span></div>
       <div class="center" style="height:44px"><span style="${ty('subheadline', C.acc)}">Not now</span></div>`
    : `<div style="${ty('headline', C.t1)}">Keep a copy in Photos</div>
       <div style="${ty('row', C.t1)}">Sayfie adds the cover picture to your Photos library. It can only add; it never sees your photos.</div>
       <div style="${ty('footnote', C.t2)}">Your voice, your videos and your scripts stay on your phone. No account. No tracking.</div>
       <div class="center" style="height:44px;border-radius:${RAD}px;background:${C.acc}"><span style="${ty('subheadlineBold', C.ink)}">Allow adding to Photos</span></div>
       <div class="center" style="height:44px"><span style="${ty('subheadline', C.acc)}">Not yet</span></div>`;
  return `<div class="abs" style="inset:0;background:rgba(0,0,0,0.45);z-index:40"></div>
  <div class="abs col" style="left:0;top:${874 - h}px;width:402px;height:${h}px;background:${C.camBg};border-radius:${RAD}px ${RAD}px 0 0;z-index:41;padding:16px 16px 34px;gap:12px">${inner}</div>`;
}
export function failAlert() {
  return `<div class="abs" style="inset:0;background:rgba(0,0,0,0.45);z-index:40"></div>
  <div class="abs col" style="left:${(402 - 270) / 2}px;top:330px;width:270px;background:rgba(37,37,37,0.97);border-radius:14px;z-index:41;overflow:hidden">
    <div class="col" style="padding:19px 16px 15px;gap:4px;text-align:center"><span style="${sys(600, 17, '#fff')}">Couldn't save to Photos</span>
      <span style="${sys(400, 13, '#fff')}">There isn't enough space in Photos. Free some space in iCloud Photos or on this iPhone, then try again.</span></div>
    <div class="center" style="height:44px;border-top:0.5px solid rgba(84,84,88,0.65)"><span style="${sys(600, 17, C.acc)}">OK</span></div></div>`;
}

// ---- contrast (WCAG 2.x), alpha composited in sRGB
const lin = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const Lm = rgb => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
export const over = (top, a, bottom) => top.map((v, i) => v * a + bottom[i] * (1 - a));
export const ratio = (a, b) => { const x = Lm(a), y = Lm(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
export const rgb = hex => { const n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
