// lib.mjs - Split take's bar (issues #200 and #201): tokens, type scale with Dynamic Type sizes, real SF Symbols (symbols.swift),
// the Split take record screen as built (CameraChrome, CameraBottomStack, SplitTakeScript, RecordButtonStyle), and the new bar:
// the tools page, the sentence page and the < > switch. 1 CSS px = 1 pt; build.mjs renders phones at 3x and boards at 2x.
// Base helpers copied from design/recording-tips/mockup/lib.mjs.
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- tokens (sayfie-app/Sayfie/Assets.xcassets/Colors)
export const C = {
  camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', ink: '#2E2008', rec: '#E1573A',
  green: '#30D158', mint: '#43A213', ann: '#5AC8FA', ring: '#434343',
};

// ---- type (Theme+Type.swift): family, weight, size at Large, the iOS text style it scales with
const TSTY = {
  headline: ['br', 600, 20, 'title3'],
  subheadline: ['jk', 600, 15, 'subhead'], subheadlineMedium: ['jk', 500, 15, 'subhead'],
  footnote: ['jk', 500, 13, 'footnote'], footnoteStrong: ['jk', 600, 13, 'footnote'],
  rowBold: ['jk', 700, 14, 'callout'], captionMedium: ['jk', 500, 12, 'caption1'],
};
const UIS = {
  L: { title3: 20, body: 17, callout: 16, subhead: 15, footnote: 13, caption1: 12 },
  XL: { title3: 22, body: 19, callout: 18, subhead: 17, footnote: 15, caption1: 14 },
  XXXL: { title3: 26, body: 23, callout: 22, subhead: 21, footnote: 19, caption1: 18 },
  AX2: { title3: 34, body: 33, callout: 32, subhead: 30, footnote: 27, caption1: 25 },
  AX5: { title3: 55, body: 53, callout: 51, subhead: 49, footnote: 44, caption1: 43 },
};
export function px(name, z) { const t = TSTY[name]; return Math.round(t[2] * UIS[z || 'L'][t[3]] / UIS.L[t[3]] * 2) / 2; }
export function ty(name, color, extra, z) {
  const t = TSTY[name];
  const fam = t[0] === 'br' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'";
  const lh = t[0] === 'br' ? 1.2 : ((z || 'L') === 'L' ? 1.32 : 1.22);
  return `font-family:${fam};font-weight:${t[1]};font-size:${px(name, z)}px;line-height:${lh};color:${color || C.t1};${extra || ''}`;
}
export const sys = (w, s, color, extra) => `font-family:-apple-system,'SF Pro Text',system-ui;font-weight:${w};font-size:${s}px;line-height:1.25;color:${color};${extra || ''}`;

// ---- SF Symbols as masks, so any token colours them
const MAN = JSON.parse(fs.readFileSync(path.join(HERE, 'assets/symbols/symbols.json'), 'utf8'));
export function sym(name, pt, color, weight, extra) {
  weight = weight || 'regular';
  const m = MAN.find(x => x.name === name && x.weight === weight);
  if (!m) throw new Error('symbol not rendered: ' + name + ' ' + weight);
  const w = (m.w / 128 * pt).toFixed(1), h = (m.h / 128 * pt).toFixed(1);
  return `<span class="sym" title="${name}" style="width:${w}px;height:${h}px;background:${color};-webkit-mask-image:url(assets/symbols/${name}-${weight}.png);${extra || ''}"></span>`;
}

// ---- devices
export const DEV = {
  i16: { w: 393, h: 852, top: 59, bottom: 34, kind: 'island', img: 'camera-portrait.png' },
  se: { w: 375, h: 667, top: 20, bottom: 0, kind: 'se', img: 'camera-se.png' },
  land: { w: 852, h: 393, top: 0, bottom: 21, left: 59, right: 59, kind: 'land', img: 'camera-landscape.png' },
};
function statusBar(d) {
  if (d.kind === 'land') return `<div class="abs" style="left:8px;top:${(d.h - 124) / 2}px;width:36px;height:124px;background:#000;border-radius:18px;z-index:45"></div>`;
  const icons = (x, y) => `<div class="abs row" style="right:${x}px;top:${y}px;gap:6px;align-items:center;z-index:45">${sym('cellularbars', 13, '#fff', 'semibold')}${sym('wifi', 13, '#fff', 'semibold')}${sym('battery.100', 13, '#fff')}</div>`;
  if (d.kind === 'se') return `<div class="abs" style="left:0;top:3px;width:${d.w}px;text-align:center;z-index:45;${sys(600, 12, '#fff')}">9:41 AM</div>${icons(8, 4)}`;
  return `<div class="abs" style="left:50px;top:18px;z-index:45;${sys(600, 17, '#fff')}">9:41</div>
    <div class="abs" style="left:${(d.w - 124) / 2}px;top:11px;width:124px;height:36px;background:#000;border-radius:18px;z-index:45"></div>${icons(28, 23)}`;
}
const home = d => d.bottom ? `<div class="abs" style="left:${(d.w - (d.kind === 'land' ? 220 : 134)) / 2}px;top:${d.h - (d.kind === 'land' ? 9 : 13)}px;width:${d.kind === 'land' ? 220 : 134}px;height:5px;border-radius:3px;background:#fff;z-index:45"></div>` : '';
export const ann = (x, y, t, w, extra) => `<div class="ann abs" style="left:${x}px;top:${y}px;${w ? 'width:' + w + 'px;' : ''}${extra || ''}">${t}</div>`;
export const badge = (x, y, n) => `<div class="badge abs" style="left:${x}px;top:${y}px">${n}</div>`;

// ---- the script
export const SENTENCES = ['Hi, my name is Tim.', 'This is my first video in English.', 'I feel a little nervous, and that is okay.',
  'Today I want to show you my city.', 'It is small, but I love it.', 'Every morning I walk to the market.',
  'The bread there is the best.', 'Come with me and see.', 'Thank you for watching.'];

// ---- the bar (proposed): the < > switch, the tool tiles, the sentence tiles
const moreDots = c => `<svg width="22" height="15" viewBox="0 0 22 15">${[0, 1, 2].map(i => [0, 1].map(j => `<circle cx="${3 + i * 7.75}" cy="${3 + j * 7.75}" r="2.25" fill="${c}"/>`).join('')).join('')}</svg>`;
export const TOOLS = [['textformat.size', 'Size'], ['gauge.with.dots.needle.33percent', 'Speed'], ['circle.lefthalf.filled', 'Darkness'], [null, 'More']];
// One tile: icon 22 pt in a 24 frame, 3 pt, the label in footnote; 8 pt from the tile's top (CameraToolTile as built).
export function tile(icon, label, o) {
  o = o || {};
  const col = o.dim ? C.t3 : (o.accent ? C.acc : C.t1);
  const iconHtml = icon ? sym(icon, 22, col) : moreDots(col);
  const z = o.z || 'L';
  return `<div class="col" style="flex:1 1 0;min-width:0;height:${o.h || 56}px;align-items:center;padding-top:8px;gap:3px;border-radius:8px;${o.pressed ? 'background:' + C.ctl + ';' : ''}">
    <div class="center" style="height:24px">${iconHtml}</div>
    <span class="lbl" style="${ty(o.accent ? 'footnoteStrong' : 'footnote', col, 'white-space:nowrap', z)}">${label}</span></div>`;
}
export const sentenceTiles = (n, o) => {
  o = o || {};
  return [tile('play.fill', `Play ${n}`, { dim: o.playDim, z: o.z, pressed: o.pressed === 'play' }),
    tile('arrow.counterclockwise', `Redo ${n}`, { z: o.z, pressed: o.pressed === 'redo' }),
    tile('film', 'Finish', { accent: o.finishAccent, z: o.z, pressed: o.pressed === 'finish' })].join('');
};
export const toolTiles = o => TOOLS.map(([s, l]) => tile(s, l, { z: (o || {}).z })).join('');
// The edge chevrons (founder's revision): "<" at the bar's far left, ">" at its far right, each a 44 x 56 pt touch column flush
// with the screen's edge, the glyph 15 pt bold, dimmed so the eye goes to the tiles. Either one goes to the other page.
// state: 'dim' | 'pulse' (the first-time pulse's peak: saffron with a soft glow) | 'pressed'
export const CHEV = { w: 44, dim: 'rgba(255,255,255,0.35)' };
export function chevron(dir, state, o) {
  o = o || {};
  const col = state === 'pulse' ? C.acc : (state === 'pressed' ? C.t1 : CHEV.dim);
  const glow = state === 'pulse' ? 'filter:drop-shadow(0 0 6px rgba(240,180,73,0.8));transform:scale(1.15);' : '';
  const name = 'chevron.' + dir, wt = (dir === 'up' || dir === 'down') ? 'semibold' : 'bold';
  const v = dir === 'up' || dir === 'down';
  return `<div class="center" style="flex:none;${v ? `width:100%;height:${CHEV.w}px` : `width:${CHEV.w}px;height:56px`};${state === 'pressed' ? 'background:' + C.ctl + ';border-radius:8px;' : ''}${o.touch ? 'box-shadow:inset 0 0 0 1px ' + C.ann + ';' : ''}">
    <span style="display:inline-flex;${glow}">${sym(name, 15, col, wt)}</span></div>`;
}
// The row. tools-only: 16 pt in from the sides, as today. Two pages: the chevrons flush with the screen's edges, the pages between.
// `page`: 'tools-only' | 'tools' | 'sentences' | {mid: t} (0..1 from tools to sentences). `w` is the screen's width.
export function barRow(w, o) {
  const z = o.z;
  const tools = `<div class="row" style="flex:none;width:100%">${toolTiles({ z })}</div>`;
  const sents = `<div class="row" style="flex:none;width:100%">${sentenceTiles(o.n, { playDim: o.playDim, finishAccent: o.finishAccent, z, pressed: o.pressed })}</div>`;
  if (o.page === 'tools-only') return `<div class="row" style="width:${w}px;height:56px;padding:0 16px">${tools}</div>`;
  let inner;
  if (typeof o.page === 'object') {
    const t = o.page.mid;
    inner = `<div class="row" style="width:200%;transform:translateX(${-t * 50}%)"><div style="width:50%;opacity:${1 - t * 0.7}">${tools}</div><div style="width:50%;opacity:${0.3 + t * 0.7}">${sents}</div></div>`;
  } else inner = o.page === 'tools' ? tools : sents;
  const st = o.chev || 'dim';
  return `<div class="row" style="width:${w}px;height:56px">${chevron('left', o.pressedChev === 'left' ? 'pressed' : st, { touch: o.touch })}
    <div style="flex:1 1 0;min-width:0;overflow:hidden;height:56px">${inner}</div>${chevron('right', o.pressedChev === 'right' ? 'pressed' : st, { touch: o.touch })}</div>`;
}

// ---- record button faces (RecordButtonStyle): plate, 2 pt ring, 3 pt gap, then the disc or the mark
export function recordFace(face, size) {
  size = size || 72;
  const see = face === 'stop' || face === 'stopReplacing';
  const mark = face === 'record' ? `<div style="width:62px;height:62px;border-radius:31px;background:${C.rec}"></div>`
    : face === 'recordAgain' ? `<div style="width:62px;height:62px;border-radius:31px;background:${C.acc}"></div>`
      : `<div style="width:28px;height:28px;border-radius:6px;background:${face === 'stop' ? C.rec : C.acc}"></div>`;
  return `<div class="center" style="width:72px;height:72px;border-radius:36px;background:${see ? 'rgba(26,26,26,0.6)' : C.camBg};box-shadow:inset 0 0 0 2px ${C.ring}${see ? '' : ',0 1px 2px rgba(0,0,0,0.3)'};transform:scale(${size / 72})">${mark}</div>`;
}
const disc = (x, y, inner, o) => `<div class="abs center" style="left:${x}px;top:${y}px;width:44px;height:44px;border-radius:22px;background:rgba(0,0,0,0.35);${o && o.dim ? 'opacity:0.35;' : ''}${o && o.hide ? 'opacity:0;' : ''}">${inner}</div>`;
const caption = (cx, y, t, z) => {
  const s = z === 'AX5' ? 27 : 13;
  return `<div class="abs" style="left:${cx - 150}px;top:${y}px;width:300px;text-align:center;${sys(600, s, '#fff', 'text-shadow:0 0 2px rgba(0,0,0,0.6)')}">${t}</div>`;
};

// ---- the script region: the box (sentence), pencil, pager and dots (SplitTakeScript as built)
function scriptRegion(b, o) {
  const text = SENTENCES[o.idx];
  const dots = SENTENCES.map((_, i) => {
    const cur = i === o.idx;
    const col = i < o.saved ? C.green : (cur ? '#fff' : 'rgba(255,255,255,0.3)');
    return `<div style="${cur ? 'width:24px;flex:none' : 'flex:1 1 0'};height:${cur ? 6 : 4}px;border-radius:3px;background:${col}"></div>`;
  }).join('');
  const pencilX = o.pencilRight ? b.x + b.w + 8 : b.x - 8 - 44;
  const spoken = o.recording ? `<span style="color:#fff">${text.split(' ').slice(0, 3).join(' ')}</span> <span style="color:rgba(255,255,255,0.6)">${text.split(' ').slice(3).join(' ')}</span>` : text;
  const fs = o.textSize || 32;
  return `<div class="abs" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;border:1px solid rgba(255,255,255,0.45);border-radius:12px;overflow:hidden">
      <div style="padding:${o.recording ? 12 : 30}px 12px 0 14px;${sys(400, fs, '#fff', 'line-height:1.04;letter-spacing:-0.2px')}">${spoken}</div></div>
    ${o.recording ? '' : `<div class="abs center" style="left:${o.pencilRight ? b.x + b.w - 14 : b.x - 14}px;top:${b.y + b.h - 14}px;width:28px;height:28px;border-radius:14px;background:#fff">
      <svg width="14" height="14" viewBox="0 0 14 14"><path d="M8.5 2.5h3v3M11.5 2.5 7.8 6.2M5.5 11.5h-3v-3M2.5 11.5l3.7-3.7" stroke="#111" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    ${disc(pencilX, b.y, sym('pencil', 19, '#fff', 'semibold'))}
    <div class="abs row" style="left:${b.x}px;top:${b.y + b.h + 4}px;width:${b.w}px;height:44px;align-items:center;justify-content:space-between">
      <div class="center" style="width:44px;height:44px"><div class="center" style="width:30px;height:30px;border-radius:15px;background:rgba(0,0,0,0.35);${o.idx === 0 ? 'opacity:0.35' : ''}">${sym('chevron.left', o.z === 'AX5' ? 17 : 13, '#fff', 'bold')}</div></div>
      <span style="${sys(600, o.z === 'AX5' ? 19 : 13, 'rgba(255,255,255,0.9)', 'font-variant-numeric:tabular-nums')}">Sentence ${o.idx + 1} of ${SENTENCES.length}</span>
      <div class="center" style="width:44px;height:44px"><div class="center" style="width:30px;height:30px;border-radius:15px;background:rgba(0,0,0,0.35)">${sym('chevron.right', o.z === 'AX5' ? 17 : 13, '#fff', 'bold')}</div></div></div>
    <div class="abs row" style="left:${b.x + 12}px;top:${b.y + b.h + 52}px;width:${b.w - 24}px;height:12px;align-items:center;gap:3px">${dots}</div>`}`;
}

// ---- the guidance slot's two faces on these screens: the "How Split take works" pill, and the saved line (proposed: the message alone)
export function pill(text, icon, z) {
  return `<div class="row" style="align-items:center;gap:6px;padding:0 12px;height:36px;border-radius:8px;background:rgba(26,26,26,0.9)">${icon ? sym(icon, 16, '#fff', 'semibold') : ''}<span style="${ty('rowBold', '#fff', 'white-space:nowrap')}">${text}</span></div>`;
}
export function savedLine(text, z, maxW) {
  return `<div style="max-width:${maxW}px;padding:10px 14px;border-radius:8px;background:rgba(26,26,26,0.9);text-align:center;${ty('subheadlineMedium', '#fff', '', z)}">${text}</div>`;
}

// ---- the whole record screen. s: { stage: 'ready'|'recording', idx, saved, bar: barRow options or null, guidance: html|null, face, captionText, z, hud }
export function splitScreen(d, s) {
  const pic = `<div class="abs" style="left:0;top:0;width:${d.w}px;height:${d.h}px;background:url(assets/images/${d.img}) center/cover"></div>
    <div class="abs" style="left:0;top:0;width:${d.w}px;height:${d.h}px;background:rgba(0,0,0,0.6)"></div>`;
  const rec = s.stage === 'recording';
  const clock = `<div class="row" style="align-items:center;gap:6px;padding:6px 12px;border-radius:20px;background:#FF3B30;${sys(600, 15, '#fff', 'font-variant-numeric:tabular-nums')}"><span style="width:8px;height:8px;border-radius:4px;background:#fff"></span>0:03</div>`;
  if (d.kind === 'land') return landScreen(d, s, pic, clock);
  // At AX5 the caption (capped at AX2, 27 pt) is 18 pt taller, and the stack grows upward by that much.
  const B = d.h - d.bottom - Math.max(0, 8 - d.bottom) - (s.z === 'AX5' ? 18 : 0);
  const chromeY = d.top + 16;
  const boxW = Math.round(d.w * 0.61);
  const box = { x: d.w - 16 - boxW, y: d.top + 84, w: boxW, h: d.kind === 'se' ? 132 : 154 };
  const band = B - 172, row = B - 164, recY = B - 96;
  const cx = d.w / 2;
  const sideX = cx - 36 - 32 - 44, sideR = cx + 36 + 32;
  let out = pic;
  out += scriptRegion(box, { idx: s.idx, saved: s.saved, recording: rec, z: s.z, textSize: d.kind === 'se' ? 28 : 32 });
  out += disc(16, chromeY, sym('xmark', 18, '#fff', 'semibold'), { hide: rec });
  if (!rec) out += disc(d.w - 60, chromeY, sym('mic.fill', 20, C.mint), {});
  if (rec) out += `<div class="abs center" style="left:0;top:${chromeY + 7}px;width:${d.w}px">${clock}</div>`;
  if (rec) out += `<div class="abs col" style="left:${(d.w - 72) / 2}px;top:${B - 288}px;width:72px;height:104px;border-radius:36px;background:rgba(0,0,0,0.45);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,0.7);align-items:center;justify-content:space-between;padding:14px 0">
      ${sym('chevron.up', 16, '#fff', 'semibold')}${sym('arrowtriangle.right.fill', 12, '#fff')}${sym('chevron.down', 16, '#fff', 'semibold')}</div>`;
  if (s.guidance) out += `<div class="abs row" style="left:16px;width:${d.w - 32}px;bottom:${d.h - (B - 184)}px;justify-content:center;align-items:flex-end">${s.guidance}</div>`;
  if (!rec) {
    out += `<div class="abs" style="left:0;top:${band}px;width:${d.w}px;height:${d.h - band}px;background:rgba(26,26,26,0.85)"></div>`;
    if (s.bar) out += `<div class="abs" style="left:0;top:${row}px">${barRow(d.w, s.bar)}</div>`;
  }
  out += `<div class="abs" style="left:${cx - 36}px;top:${recY}px">${recordFace(s.face)}</div>`;
  out += disc(sideX, recY + 14, sym('arrow.triangle.2.circlepath', 20, '#fff', 'semibold'), { dim: rec });
  out += disc(sideR, recY + 14, sym('speaker.wave.2.fill', 19, '#fff', 'semibold'), { dim: rec });
  out += caption(cx, recY + 78, s.captionText, s.z);
  if (s.hud) out += hud(d, s.hud);
  if (s.extra) out += s.extra({ B, band, row, recY, box, d });
  return out + statusBar(d) + home(d);
}

// Landscape (CameraLandscapeLayout as built, lens on the left; once a sentence is saved the tool column gains a 44 pt chevron at each end in place of the 8 pt insets: proposed).
function landScreen(d, s, pic, clock) {
  const top = 8, bottom = d.h - d.bottom - 8, mid = (top + bottom) / 2;
  const far = d.w - d.right - 8, colX = far - 88, colMid = colX + 44;
  const paged = s.bar && s.bar.page !== 'tools-only';
  const bandH = 4 * 56 + 3 * 4 + (paged ? 2 * 44 : 16);
  const bandX = colX - 8 - 76, bandY = mid - bandH / 2;
  const slotX = bandX - 8 - 280;
  const boxX = d.left + 8, boxW = slotX - 16 - boxX;
  let out = pic;
  out += scriptRegion({ x: boxX, y: top, w: boxW, h: 176 }, { idx: s.idx, saved: s.saved, pencilRight: true, textSize: 30 });
  out += disc(slotX + 280 - 44, top, sym('mic.fill', 20, C.mint), {});
  out += disc(colMid - 22, top, sym('xmark', 18, '#fff', 'semibold'), {});
  if (s.guidance) out += `<div class="abs row" style="left:${slotX}px;width:280px;bottom:${d.h - bottom}px;justify-content:center">${s.guidance}</div>`;
  // the tool column: tiles stacked, 4 pt apart, on the 8 pt band; once paged, an up chevron above them and a down chevron below
  const tilesV = (list) => list.map(([ic, l, o]) => tile(ic, l, Object.assign({ h: 56 }, o || {}))).join('<div style="height:4px;flex:none"></div>');
  let pages = '';
  if (s.bar.page === 'sentences') pages = `<div class="col" style="flex:1 1 0;justify-content:center">${tilesV([['play.fill', 'Play ' + s.bar.n], ['arrow.counterclockwise', 'Redo ' + s.bar.n], ['film', 'Finish']])}</div>`;
  else pages = `<div class="col" style="flex:1 1 0">${tilesV(TOOLS)}</div>`;
  out += `<div class="abs col" style="left:${bandX}px;top:${bandY}px;width:76px;height:${bandH}px;padding:${paged ? 0 : 8}px 0;border-radius:8px;background:rgba(26,26,26,0.85)">
    ${paged ? chevron('up', s.bar.chev || 'dim') : ''}${pages}${paged ? chevron('down', s.bar.chev || 'dim') : ''}</div>`;
  out += `<div class="abs" style="left:${colMid - 36}px;top:${mid - 36}px">${recordFace(s.face)}</div>`;
  out += disc(colMid - 22, mid - 36 - 32 - 44, sym('speaker.wave.2.fill', 19, '#fff', 'semibold'), {});
  out += disc(colMid - 22, mid + 36 + 32, sym('arrow.triangle.2.circlepath', 20, '#fff', 'semibold'), {});
  out += `<div class="abs" style="left:${colMid - 60}px;top:${mid + 36 + 6}px;width:120px;text-align:center;${sys(600, 13, '#fff', 'text-shadow:0 0 2px rgba(0,0,0,0.6)')}">${s.captionText}</div>`;
  if (s.extra) out += s.extra({ bandX, bandY, bandH, slotX, colX, mid, d });
  return out + statusBar(d) + home(d);
}

// The Large Content Viewer iOS shows while a capped tile is held at the accessibility sizes.
function hud(d, h) {
  return `<div class="abs center" style="left:0;top:0;width:${d.w}px;height:${d.h}px;z-index:30">
    <div class="col center" style="width:196px;height:196px;border-radius:22px;background:rgba(48,48,48,0.94);gap:14px;box-shadow:0 10px 40px rgba(0,0,0,0.5)">
      ${sym(h.icon, 64, '#fff')}<span style="${sys(500, 26, '#fff')}">${h.label}</span></div></div>`;
}

export function phone(d, inner, o) {
  o = o || {};
  return `<div class="phone" style="width:${d.w}px;height:${d.h}px;${o.radius ? 'border-radius:' + o.radius + 'px;' : ''}">${inner}</div>`;
}
