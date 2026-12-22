// lib.mjs - landscape player and trim: tokens, the app's type scale with its Dynamic Type sizes, the real SF Symbols (symbols.swift),
// the Split take sentence player (proposed: Close top right, play/pause small above a bottom progress bar) on the iPhone XR both ways,
// and the Edit page with the clip selected (proposed trim row under the track) on the 402 x 874 simulator. 1 CSS px = 1 pt.
// Base helpers copied from design/recording-tips/mockup/lib.mjs.
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- tokens (sayfie-app/Sayfie/Assets.xcassets)
export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', ink: '#2E2008', rec: '#E1573A',
  scrim: 'rgba(0,0,0,0.55)', ann: '#5AC8FA',
};
export const RAD = 8;

// ---- type (Theme+Type.swift): family, weight, size at Large, the iOS text style it scales with
const TSTY = {
  headline: ['br', 600, 20, 'title3'], bar: ['br', 600, 18, 'headline'],
  subheadline: ['jk', 600, 15, 'subhead'], subheadlineBold: ['jk', 700, 15, 'subhead'],
  footnote: ['jk', 500, 13, 'footnote'], footnoteStrong: ['jk', 600, 13, 'footnote'],
  captionMedium: ['jk', 500, 12, 'caption1'], captionStrong: ['jk', 600, 12, 'caption1'],
  rowBold: ['jk', 700, 14, 'callout'], mark: ['jk', 800, 9, 'caption2'],
};
const UIS = {
  L: { title3: 20, headline: 17, body: 17, callout: 16, subhead: 15, footnote: 13, caption1: 12, caption2: 11 },
  XXXL: { title3: 26, headline: 23, body: 23, callout: 22, subhead: 21, footnote: 19, caption1: 18, caption2: 17 },
  AX1: { title3: 31, headline: 28, body: 28, callout: 26, subhead: 25, footnote: 23, caption1: 22, caption2: 20 },
  AX2: { title3: 37, headline: 33, body: 33, callout: 32, subhead: 30, footnote: 27, caption1: 26, caption2: 24 },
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

// ---- devices: the iPhone XR both ways (where the founder found the problem), the 402 x 874 simulator (the trim screenshots)
export const DEV = {
  xrP: { w: 414, h: 896, top: 48, bottom: 34, left: 0, right: 0, kind: 'notch' },
  xrL: { w: 896, h: 414, top: 0, bottom: 21, left: 48, right: 48, kind: 'land' },
  sim: { w: 402, h: 874, top: 62, bottom: 34, left: 0, right: 0, kind: 'island' },
};
function statusBar(d) {
  if (d.kind === 'land') return `<div class="abs" style="left:0;top:${(d.h - 209) / 2}px;width:30px;height:209px;background:#000;border-radius:0 22px 22px 0;z-index:45"></div>`;
  const icons = (x, y) => `<div class="abs row" style="right:${x}px;top:${y}px;gap:6px;align-items:center;z-index:45">${sym('cellularbars', 13, '#fff')}${sym('wifi', 13, '#fff')}${sym('battery.100', 13, '#fff', 'regular')}</div>`;
  if (d.kind === 'notch') return `<div class="abs" style="left:34px;top:15px;z-index:45;${sys(600, 16, '#fff')}">9:41</div>
    <div class="abs" style="left:${(d.w - 210) / 2}px;top:-2px;width:210px;height:32px;background:#000;border-radius:0 0 20px 20px;z-index:45"></div>${icons(22, 18)}`;
  return `<div class="abs" style="left:50px;top:20px;z-index:45;${sys(600, 17, '#fff')}">9:41</div>
    <div class="abs" style="left:${(d.w - 125) / 2}px;top:11px;width:125px;height:37px;background:#000;border-radius:19px;z-index:45"></div>${icons(28, 25)}`;
}
const home = d => { const w = d.kind === 'land' ? 220 : 134; return `<div class="abs" style="left:${(d.w - w) / 2}px;top:${d.h - (d.kind === 'land' ? 9 : 13)}px;width:${w}px;height:5px;border-radius:3px;background:#fff;z-index:45"></div>`; };
export const ann = (x, y, t, extra) => `<div class="ann abs" style="left:${x}px;top:${y}px;${extra || ''}">${t}</div>`;
export const badge = (x, y, n) => `<div class="badge abs" style="left:${x}px;top:${y}px">${n}</div>`;
export const box = (x, y, w, h, extra) => `<div class="box abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra || ''}"></div>`;

// ================================================================ the sentence player
// Proposed geometry (spec section 3). Every number the spec gives comes from here.
export const P = { inset: 20, closeTarget: 44, closeDisc: 32, closeGlyph: 15, closeEdge: 14, rowH: 44, barRowH: 20, rail: 4, glyph: 20, wordsGap: 8,
  topHold: 0.6, topFade: 56, bottomLead: 48, bottomAtWords: 0.55, bottomAtEdge: 0.75, endedDim: 0.3, flash: 72 };
export function playerGeo(d, z) {
  const land = d.kind === 'land';
  const closeX = d.w - d.right - P.closeEdge - P.closeTarget, closeY = land ? 8 : d.top + 4;
  const barY = d.h - Math.max(d.bottom, 8) - P.barRowH;                 // the progress row, its bottom on the safe area
  const rowY = barY - P.rowH;                                           // play/pause and the time, right above the bar
  const railX = d.left + P.inset, railW = d.w - d.left - d.right - 2 * P.inset;
  const axz = z && z.startsWith('AX');
  const wordsW = land ? (axz ? railW : Math.min(640, railW)) : d.w - 64;
  const titleSide = d.right + P.closeEdge + P.closeTarget + 8;
  return { land, closeX, closeY, barY, rowY, railX, railW, wordsW, wordsBottom: rowY - P.wordsGap, titleW: d.w - 2 * titleSide,
    headerBottom: closeY + 44 };
}
// The stand-in picture: the speaker (design/full-screen/images/camera-front.png) aspect-filled; sideways a wide shot is made from it,
// the photo in the middle over a soft copy of itself, since a landscape take of the same room does not exist.
function picture(d) {
  if (d.kind !== 'land') return `<div class="abs" style="inset:0;background:url(assets/images/speaker.png) center 40%/cover"></div>`;
  return `<div class="abs" style="inset:-40px;background:url(assets/images/speaker.png) center 30%/cover;filter:blur(26px) brightness(0.97)"></div>
    <div class="abs" style="left:${(d.w - 560) / 2}px;top:0;width:560px;height:${d.h}px;background:url(assets/images/speaker.png) center 32%/cover;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 22%,#000 78%,transparent 100%)"></div>`;
}
export function clock(pos, total, z, color) {
  const zz = z && z.startsWith('AX') ? 'AX1' : z;              // the time grows to AX1, then stays (as full screen's)
  return `<span style="${ty('footnoteStrong', color || C.t1, 'font-variant-numeric:tabular-nums;white-space:nowrap', zz)}">${pos}</span><span style="${ty('footnote', color || C.t1, 'font-variant-numeric:tabular-nums;white-space:nowrap', zz)}"> / ${total}</span>`;
}
// state: playing | paused | ended. o: { z, all, old, words, pos, total, frac, flash, count, index }
export function player(d, state, o) {
  o = o || {}; const z = o.z || 'L'; const g = playerGeo(d, z);
  const zz = z.startsWith('AX') ? (z === 'AX5' ? 'AX2' : z) : z;     // everything in the player is capped at AX2, as today
  const words = o.all ? '' : (o.words || 'Hi, my name is Tim.');
  const title = o.all ? `All ${o.count || 8} sentences` : `Sentence ${(o.index || 0) + 1} of ${o.count || 8}`;
  const frac = state === 'ended' ? 1 : (o.frac ?? 0.32);
  const pos = state === 'ended' ? (o.total || '0:05') : (o.pos || '0:01');
  const total = o.total || '0:05';
  const glyph = state === 'playing' ? 'pause.fill' : state === 'paused' ? 'play.fill' : 'arrow.counterclockwise';
  const control = state === 'ended'
    ? `<div class="row" style="align-items:center;gap:6px;height:44px;padding:0 10px 0 12px;margin-left:-12px">${sym(glyph, P.glyph, C.t1)}<span style="${ty('footnoteStrong', C.t1, '', z.startsWith('AX') ? 'AX1' : z)}">Replay</span></div>`
    : `<div class="center" style="width:44px;height:44px;margin-left:-12px;justify-content:flex-start;padding-left:12px">${sym(glyph, P.glyph, C.t1)}</div>`;
  return `<div class="phone" style="width:${d.w}px;height:${d.h}px">
  ${picture(d)}
  ${state === 'ended' ? `<div class="abs" style="inset:0;background:rgba(0,0,0,${P.endedDim})"></div>` : ''}
  <div class="abs" id="topscrim" style="left:0;top:0;width:${d.w}px;height:${g.headerBottom + P.topFade}px;background:linear-gradient(rgba(0,0,0,${P.topHold}) ${g.headerBottom}px,rgba(0,0,0,0))"></div>
  ${o.flash ? `<div class="abs center" style="left:${(d.w - P.flash) / 2}px;top:${(d.h - P.flash) / 2}px;width:${P.flash}px;height:${P.flash}px;border-radius:50%;background:${C.scrim}">${sym(o.flash, 30, C.t1)}</div>` : ''}
  <div class="abs center" id="close" style="left:${g.closeX}px;top:${g.closeY}px;width:44px;height:44px">
    <div class="center" style="width:${P.closeDisc}px;height:${P.closeDisc}px;border-radius:50%;background:${C.scrim}">${sym('xmark', P.closeGlyph, C.t1)}</div></div>
  <div class="abs col" id="title" style="left:${(d.w - g.titleW) / 2}px;top:${g.closeY}px;width:${g.titleW}px;min-height:44px;justify-content:center;align-items:center;text-align:center;gap:1px">
    <div style="${ty('subheadline', C.t1, 'text-shadow:0 1px 2px rgba(0,0,0,0.33)', zz)}">${title}</div>
    <div style="${ty('footnote', C.t1, 'text-shadow:0 1px 2px rgba(0,0,0,0.33)', zz)}">As it will be in your video</div></div>
  <div class="abs col" id="bottom" style="left:0;bottom:0;width:${d.w}px;padding:${P.bottomLead}px 0 ${Math.max(d.bottom, 8)}px;align-items:center;
      background:linear-gradient(rgba(0,0,0,0) 0,rgba(0,0,0,${P.bottomAtWords}) ${P.bottomLead}px,rgba(0,0,0,${P.bottomAtEdge}) 100%)">
    ${words ? `<div class="col" id="words" style="width:${g.wordsW}px;align-items:center;gap:6px;text-align:center;margin-bottom:${P.wordsGap}px">
      ${o.old ? `<div class="row" style="gap:5px;align-items:center">${sym('exclamationmark.triangle.fill', px('footnoteStrong', zz), C.acc)}<span style="${ty('footnoteStrong', C.acc, '', zz)}">Old words</span></div>` : ''}
      <div style="${ty('headline', C.t1, `text-shadow:0 1px 2px rgba(0,0,0,0.33);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:${g.land ? 3 : 4};overflow:hidden`, zz)}">${words}</div></div>` : ''}
    <div class="row" id="ctl" style="width:${g.railW}px;height:44px;align-items:center;gap:${state === 'ended' ? 6 : 4}px">
      ${control}<div style="white-space:nowrap">${clock(pos, total, z)}</div></div>
    <div id="bar" style="position:relative;width:${g.railW}px;height:${P.barRowH}px">
      <div class="abs" style="left:0;top:${(P.barRowH - P.rail) / 2}px;width:100%;height:${P.rail}px;border-radius:2px;background:rgba(255,255,255,0.3)"></div>
      <div class="abs" style="left:0;top:${(P.barRowH - P.rail) / 2}px;width:${(frac * 100).toFixed(1)}%;height:${P.rail}px;border-radius:2px;background:#fff"></div></div>
  </div>
  ${statusBar(d)}${home(d)}
  ${o.overlay || ''}
</div>`;
}

// ================================================================ the Edit page, the clip selected
export const T = { pad: 16, lineSlot: 36, btnSlot: 44, btnFace: 36, btnGap: 8, bottomPad: 12, axPad: 8, track: 64, strip: 56, handle: 14, playback: 36, toolStrip: 80 };
function tiles(x0, x1, top) {
  let s = ''; let i = 0;
  for (let x = x0; x < x1; x += 32, i++) {
    const w = Math.min(32, x1 - x);
    s += `<div class="abs" style="left:${x}px;top:${top}px;width:${w}px;height:56px;background:url(assets/images/speaker.png) ${40 + (i % 5) * 4}% ${30 + (i % 3) * 3}%/auto 120px;filter:brightness(${0.92 + (i % 4) * 0.03})"></div>`;
  }
  return s;
}
function track(clipX0, clipX1, selected) {
  const top = 4, H = T.strip;
  const hd = (x, side) => `<div class="abs center" style="left:${x}px;top:${top}px;width:${T.handle}px;height:${H}px;background:${C.acc};border-radius:${side === 'l' ? '4px 0 0 4px' : '0 4px 4px 0'}"><div style="width:2px;height:16px;border-radius:1px;background:${C.ink}"></div></div>`;
  return `<div class="abs" style="left:0;top:0;width:402px;height:${T.track}px;overflow:hidden">
    ${tiles(clipX0, clipX1, top)}
    ${selected ? `<div class="abs" style="left:${clipX0}px;top:${top}px;width:${clipX1 - clipX0}px;height:${H}px;border-top:2px solid #fff;border-bottom:2px solid #fff"></div>
      ${hd(clipX0 - T.handle, 'l')}${hd(clipX1, 'r')}` : ''}
    <div class="abs" style="left:200px;top:0;width:2px;height:${top + H}px;background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,0.5)"></div>
  </div>`;
}
function editButton(label, icon, disabled, z) {
  const ax = z.startsWith('AX');
  return `<div class="center" style="flex:1;min-height:44px">
    <div class="row center" style="width:100%;min-height:${T.btnFace}px;padding:${ax ? T.axPad : 0}px 12px;gap:6px;border-radius:${RAD}px;background:${C.ctl};opacity:${disabled ? 0.45 : 1}">
      ${sym(icon, ax ? px('rowBold', z) * 0.9 : 16, C.t1)}<span style="${ty('rowBold', C.t1, 'white-space:nowrap', z)}">${label}</span></div></div>`;
}
// The proposed trim row (spec section 5). state: normal | endDisabled | notice. z: L or AX5.
export function trimRow(state, z) {
  z = z || 'L'; const ax = z.startsWith('AX');
  const line = state === 'notice'
    ? `<div class="row" style="align-items:center;gap:0;min-height:${T.lineSlot}px"><span style="${ty('footnoteStrong', C.t1, '', z)}">Trimmed.</span>
        <div class="row center" style="height:30px;padding:0 10px;gap:5px">${sym('arrow.uturn.backward', ax ? px('subheadline', z) * 0.9 : 14, C.acc)}<span style="${ty('subheadline', C.acc, '', z)}">Undo</span></div></div>`
    : `<div class="row" style="align-items:center;min-height:${T.lineSlot}px"><span style="${ty('captionMedium', C.t2, '', z)}">Drag the ends of the clip to trim.</span></div>`;
  return `<div class="col" id="trimrow" style="padding:${ax ? 8 : 0}px ${T.pad}px ${T.bottomPad}px;flex:none">
    ${line}
    <div class="${ax ? 'col' : 'row'}" style="gap:${T.btnGap}px;${ax ? 'margin-top:8px' : ''}">
      ${editButton('Start here', 'arrow.right.to.line', false, z)}${editButton('End here', 'arrow.left.to.line', state === 'endDisabled', z)}</div></div>`;
}
function toolStrip(z) {
  const zz = z.startsWith('AX') ? 'XXXL' : z;
  const tools = [['Trim', 'scissors', true], ['Captions', 'captions.bubble', false, 1], ['Cover', 'photo'], ['Frame', 'crop'], ['B-Roll', 'photo.on.rectangle.angled', false, 1]];
  return `<div class="row" style="flex:none;background:${C.camBg};padding:12px 15px 46px;gap:0">${tools.map(([l, s, act, pro]) => `
    <div class="col center" style="position:relative;width:64px;height:56px;gap:5px;border-radius:${RAD}px;background:${act ? C.ctl : 'transparent'}">
      <div class="center" style="height:24px">${sym(s, 22, act ? C.t1 : C.t2, 'regular')}</div>
      <div style="${ty('footnote', act ? C.t1 : C.t2, 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:62px', zz)}">${l}</div>
      ${pro ? `<div class="abs" style="right:2px;top:2px;background:${C.acc};border-radius:4px;padding:2px 4px;${ty('mark', C.ink, 'line-height:1')}">PRO</div>` : ''}
    </div>`).join('')}</div>`;
}
// o: { state, z, clip: [x0, x1], clock: ['0:05.6', '0:12'], overlay }
export function editPage(o) {
  const d = DEV.sim; const z = o.z || 'L';
  const [x0, x1] = o.clip || [48, 372];
  return `<div class="phone" style="width:${d.w}px;height:${d.h}px">
  <div class="col" style="position:absolute;inset:0">
    <div style="height:${d.top}px;flex:none"></div>
    <div class="row" style="height:44px;flex:none;align-items:center;justify-content:space-between;padding:0 16px">
      <div class="center" style="width:44px;height:44px;margin-left:-8px">${sym('xmark', 22, C.t1, 'regular')}</div>
      <div style="${ty('bar', C.t1)}">Take 1</div>
      <div class="row center" style="height:30px;padding:0 10px;gap:6px;border-radius:${RAD}px;background:#fff">${sym('arrow.down.to.line', 15, '#000')}<span style="${ty('subheadlineBold', '#000')}">Export</span></div>
    </div>
    <div id="stage" style="flex:1;min-height:0;display:flex;align-items:center;justify-content:center;overflow:hidden">
      <div style="height:100%;aspect-ratio:9/16;max-width:100%;background:url(assets/images/speaker.png) center 40%/cover"></div></div>
    <div class="row" style="height:${T.playback}px;flex:none;align-items:center;padding:0 12px;position:relative">
      <div style="white-space:nowrap"><span style="${ty('captionStrong', C.t1, 'font-variant-numeric:tabular-nums')}">${o.clock ? o.clock[0] : '0:05.6'}</span><span style="${ty('captionStrong', C.t2, 'font-variant-numeric:tabular-nums')}"> / ${o.clock ? o.clock[1] : '0:12'}</span></div>
      <div class="abs center" style="left:${(d.w - 44) / 2}px;top:-4px;width:44px;height:44px">${sym('play.fill', 20, C.t1)}</div>
      <div style="margin-left:auto" class="center">${sym('arrow.up.left.and.arrow.down.right', 18, C.t1)}</div></div>
    <div id="track" style="position:relative;height:${T.track}px;flex:none">${track(x0, x1, true)}</div>
    ${trimRow(o.state || 'normal', z)}
    ${toolStrip(z)}
  </div>
  ${statusBar(d)}${home(d)}
  ${o.overlay || ''}
</div>`;
}

// ---- contrast (WCAG 2.x), alpha composited in sRGB as the GPU does
const lin = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const L = rgb => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
export const over = (top, a, bottom) => top.map((v, i) => v * a + bottom[i] * (1 - a));
export const ratio = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
