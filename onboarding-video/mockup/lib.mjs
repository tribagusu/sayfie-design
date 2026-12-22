// lib.mjs - onboarding videos: tokens, the app's type scale (Theme+Type.swift) with Dynamic Type sizes, real SF Symbols (symbols.swift),
// device chrome. 1 CSS px = 1 pt; build.mjs renders at 2x. Adapted from design/onboarding/mockup/lib.mjs (slice 12c).
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', accD: '#D0913A', ink: '#2E2008', rec: '#E1573A',
  recPill: '#FF453A', green: '#30D158', ann: '#5AC8FA',
};
export const RAD = 8;

const TSTY = {
  largeTitle: ['br', 700, 34, 'largeTitle'], title: ['br', 700, 28, 'title1'], headline: ['br', 600, 20, 'title3'],
  body: ['jk', 400, 17, 'body'], bodyStrong: ['jk', 600, 17, 'body'], button: ['jk', 700, 17, 'body'],
  subheadlineMedium: ['jk', 500, 15, 'subhead'], subheadline: ['jk', 600, 15, 'subhead'], captionStrong: ['jk', 600, 12, 'caption1'],
  caption: ['jk', 700, 12, 'caption1'], captionMedium: ['jk', 500, 12, 'caption1'], footnote: ['jk', 500, 13, 'footnote'],
  reading: ['jk', 400, 22, 'title2'],
};
const UIS = {
  L: { largeTitle: 34, title1: 28, title2: 22, title3: 20, body: 17, subhead: 15, footnote: 13, caption1: 12 },
  AX5: { largeTitle: 60, title1: 58, title2: 56, title3: 55, body: 53, subhead: 49, footnote: 44, caption1: 43 },
};
let SZ = 'L';
export const setZ = z => { SZ = z; };
export const ax = () => SZ !== 'L';
export function px(name) { const t = TSTY[name]; return Math.round(t[2] * UIS[SZ][t[3]] / UIS.L[t[3]] * 2) / 2; }
export function lh(name) { return TSTY[name][0] === 'br' ? 1.2 : (SZ === 'L' ? 1.3 : 1.22); }
// fixed: the style at its Large size whatever SZ is (for UI drawn inside a video, which never scales with Dynamic Type)
export function ty(name, color, extra, fixed) {
  const t = TSTY[name];
  const fam = t[0] === 'br' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'";
  const size = fixed ? t[2] : px(name); const l = fixed ? (t[0] === 'br' ? 1.2 : 1.3) : lh(name);
  return `font-family:${fam};font-weight:${t[1]};font-size:${size}px;line-height:${l};font-variation-settings:'opsz' ${t[2]};color:${color || C.t1};${extra || ''}`;
}
export const sys = (w, s, color, extra) => `font-family:-apple-system,'SF Pro Text',system-ui;font-weight:${w};font-size:${s}px;line-height:1.25;color:${color};${extra || ''}`;
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const MAN = JSON.parse(fs.readFileSync(path.join(HERE, 'assets/symbols/symbols.json'), 'utf8'));
export function sym(name, pt, color, weight, extra) {
  const m = MAN.find(x => x.name === name && (!weight || x.weight === weight));
  if (!m) throw new Error('symbol not rendered: ' + name + ' ' + weight);
  const w = (m.w / 128 * pt).toFixed(1), h = (m.h / 128 * pt).toFixed(1);
  return `<span class="sym" title="${name}" style="width:${w}px;height:${h}px;background:${color};-webkit-mask-image:url(assets/symbols/${name}-${m.weight}.png);${extra || ''}"></span>`;
}

export const DEV = {
  xr: { w: 414, h: 896, top: 44, bottom: 34, notch: 'notch' },
  i393: { w: 393, h: 852, top: 59, bottom: 34, notch: 'island' },
  se: { w: 375, h: 667, top: 20, bottom: 0, notch: 'none' },
};
export function statusBar(d, color) {
  color = color || '#fff';
  const icons = (x, y) => `<div class="abs row" style="right:${x}px;top:${y}px;gap:6px;align-items:center">${sym('cellularbars', 13, color)}${sym('wifi', 13, color)}${sym('battery.100', 13, color)}</div>`;
  if (d.notch === 'notch') return `<div class="abs" style="left:37px;top:14px;${sys(600, 17, color)}">9:41</div>
    <div class="abs" style="left:103px;top:-1px;width:208px;height:31px;background:#000;border-radius:0 0 20px 20px"></div>${icons(30, 19)}`;
  if (d.notch === 'island') return `<div class="abs" style="left:48px;top:18px;${sys(600, 17, color)}">9:41</div>
    <div class="abs" style="left:${(d.w - 124) / 2}px;top:11px;width:124px;height:36px;background:#000;border-radius:18px"></div>${icons(28, 22)}`;
  return `<div class="abs" style="left:0;top:0;width:${d.w}px;height:20px;${sys(600, 12, color, 'text-align:center;line-height:20px')}">9:41</div>${icons(8, 4)}`;
}
export const home = d => d.bottom ? `<div class="abs" style="left:${(d.w - 134) / 2}px;top:${d.h - 13}px;width:134px;height:5px;border-radius:3px;background:#fff"></div>` : '';
export const ann = (x, y, t, w) => `<div class="ann abs" style="left:${x}px;top:${y}px;${w ? 'width:' + w + 'px;' : ''}">${t}</div>`;
export const P = (x, y, w, h, css, inner) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${css || ''}">${inner || ''}</div>`;

// the sample (SampleScript.swift), sentence by sentence; the videos never show sentence 1 ("Hi, my name is Tim.")
export const SAMPLE = ['Hi, my name is Tim.', 'This is my first video in English.', 'I feel a little nervous, and that is okay.',
  'I practise one sentence at a time.', 'First I listen, then I say it, then I record it.', 'Here is one small tip for you.',
  'Speak a little slower than you think.', 'Thank you for watching, and see you next time.'];
