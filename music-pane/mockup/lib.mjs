// lib.mjs - Music on the Edit page (2026-12-20; green Music blocks with the song's waveform and teal Overlay blocks, the founder's revision), copied from design/edit-layout/mockup/lib.mjs (the approved page) and extended:
// the take is set per screen (setTake), the Music lane draws blocks with their fade ramps, the "+ Music" bar or a missing song,
// the playhead runs to the Music lane's bottom (192), the strip has the Music tile, the Music bar, and the song picker (260, over
// the track and the bar). Everything else is the approved page unchanged. 1 CSS px = 1 pt.
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- tokens (sayfie-app/Sayfie/Assets.xcassets)
export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', ink: '#2E2008', rec: '#E1573A', ann: '#5AC8FA',
  block: '#2E2E2E', face: '#434343',
  // the founder's revision of 2026-12-20: Music blocks green with the song's waveform, Overlay blocks teal; Captions stay laneBlock
  music: '#3B8540', musicWave: '#295D2D', overlay: '#17717A',
};
export const RAD = 8, RADMARK = 4, MARK = 3;

const TSTY = {
  bar: ['br', 600, 18, 'headline'], subheadline: ['jk', 600, 15, 'subhead'], subheadlineBold: ['jk', 700, 15, 'subhead'],
  row: ['jk', 500, 14, 'callout'], rowBold: ['jk', 700, 14, 'callout'], rowSemi: ['jk', 600, 14, 'callout'],
  footnote: ['jk', 500, 13, 'footnote'], footnoteStrong: ['jk', 600, 13, 'footnote'], footnoteBold: ['jk', 700, 13, 'footnote'],
  caption: ['jk', 700, 12, 'caption1'], captionMedium: ['jk', 500, 12, 'caption1'], captionStrong: ['jk', 600, 12, 'caption1'],
  mark: ['jk', 700, 12, 'caption1'], ruler: ['jk', 600, 11, 'caption2'], cap11: ['jk', 700, 11, 'caption2'],
};
const UIS = { L: { headline: 17, callout: 16, subhead: 15, footnote: 13, caption1: 12, caption2: 11 } };
export function px(name) { return TSTY[name][2]; }
export function ty(name, color, extra) {
  const t = TSTY[name];
  const fam = t[0] === 'br' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'";
  return `font-family:${fam};font-weight:${t[1]};font-size:${t[2]}px;line-height:${t[0] === 'br' ? 1.2 : 1.26};color:${color || C.t1};${extra || ''}`;
}
export const sys = (w, s, color, extra) => `font-family:-apple-system,'SF Pro Text',system-ui;font-weight:${w};font-size:${s}px;line-height:1.25;color:${color};${extra || ''}`;
const TAB = 'font-variant-numeric:tabular-nums';

const MAN = JSON.parse(fs.readFileSync(path.join(HERE, 'assets/symbols/symbols.json'), 'utf8'));
export function sym(name, pt, color, weight, extra) {
  weight = weight || 'semibold';
  const m = MAN.find(x => x.name === name && x.weight === weight);
  if (!m) throw new Error('symbol not rendered: ' + name + ' ' + weight);
  const w = (m.w / 128 * pt).toFixed(1), h = (m.h / 128 * pt).toFixed(1);
  return `<span class="sym" title="${name}" style="width:${w}px;height:${h}px;background:${color};-webkit-mask-image:url(assets/symbols/${name}-${weight}.png);${extra || ''}"></span>`;
}

// ---- the phones: top and bottom are the safe areas; nav is iOS 26's bar (54: the stage starts at 116 on 402 x 874, measured)
export const SE = { id: 'se', label: '375 x 667 (SE)', w: 375, h: 667, top: 20, nav: 54, bottom: 0 };
export const P390 = { id: '390', label: '390 x 844', w: 390, h: 844, top: 47, nav: 54, bottom: 34, notch: true };
export const P402 = { id: '402', label: '402 x 874', w: 402, h: 874, top: 62, nav: 54, bottom: 34, island: true };
export const P440 = { id: '440', label: '440 x 956', w: 440, h: 956, top: 62, nav: 54, bottom: 34, island: true };
export const PHONES = [SE, P390, P402, P440];

export function statusBar(d) {
  if (d.notch) return `<div class="abs" style="left:34px;top:15px;${sys(600, 16, '#fff')}">9:41</div>
    <div class="abs" style="left:${(d.w - 160) / 2}px;top:0;width:160px;height:32px;background:#000;border-radius:0 0 20px 20px"></div>
    <div class="abs row" style="right:22px;top:18px;gap:5px;align-items:center">${sym('cellularbars', 12, '#fff')}${sym('wifi', 12, '#fff')}${sym('battery.100', 13, '#fff', 'regular')}</div>`;
  if (!d.island) return `<div class="abs row" style="left:6px;top:4px;gap:4px;align-items:center">${sym('cellularbars', 9, '#fff')}${sym('wifi', 9, '#fff')}</div>
    <div class="abs" style="left:0;right:0;top:3px;text-align:center;${sys(600, 12, '#fff')}">9:41</div><div class="abs" style="right:6px;top:4px">${sym('battery.100', 11, '#fff', 'regular')}</div>`;
  return `<div class="abs" style="left:${d.w > 420 ? 56 : 50}px;top:20px;${sys(600, 17, '#fff')}">9:41</div>
    <div class="abs" style="left:${(d.w - 125) / 2}px;top:11px;width:125px;height:37px;background:#000;border-radius:19px"></div>
    <div class="abs row" style="right:${d.w > 420 ? 32 : 28}px;top:25px;gap:6px;align-items:center">${sym('cellularbars', 13, '#fff')}${sym('wifi', 13, '#fff')}${sym('battery.100', 13, '#fff', 'regular')}</div>`;
}
export const home = d => d.bottom ? `<div class="abs" style="left:${(d.w - 134) / 2}px;top:${d.h - 13}px;width:134px;height:5px;border-radius:3px;background:#fff;z-index:30"></div>` : '';
export const ann = (x, y, t, extra) => `<div class="ann abs" style="left:${x}px;top:${y}px;${extra || ''}">${t}</div>`;
export const finger = (x, y, r = 17) => `<div class="abs" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:rgba(90,200,250,0.28);border:2px solid ${C.ann};z-index:55"></div>`;

// ================================================================ geometry
// Fixed parts (ux.md 2.1). The preview takes what is left and never changes height on a page visit.
export const FIX = { play: 36, track: 196, strip: 64, bar: 64, back: 44 };
// Inside the track, from its top: ruler 0-20, gap 4, filmstrip 24-80, gap 4, three 36 lanes 84-192, 4 at the bottom.
// Lane order before Music is built (ux.md 5.1 point 4): Overlay, Captions, then Music's room. When Music lands: Overlay, Music, Captions.
export const TR = { ruler: 20, film: 24, filmH: 56, laneH: 36, block: 30, emptyBar: 24 };
export const LANE = { overlay: 84, captions: 120, music: 156 };
export const PLAYHEAD_END = LANE.music + TR.laneH;   // with Music the playhead runs from the ruler's top to the Music lane's bottom (192)
export function geo(d) {
  const stageTop = d.top + d.nav;
  const stageH = d.h - stageTop - FIX.play - FIX.track - FIX.strip - d.bottom;
  const playTop = stageTop + stageH, trackTop = playTop + FIX.play, stripTop = trackTop + FIX.track;
  return { stageTop, stageH, playTop, trackTop, stripTop, bodyH: FIX.track, editorH: FIX.track + FIX.strip - FIX.back };
}

// ---- the take: set per screen with setTake (default: edit-layout's 24 s take, its caption lines, two overlays)
export let LEN = 24;
export let LINES = [
  [0.4, 2.3, 'I run a small shop', 1], [2.3, 4.2, 'and I roast coffee', 1], [4.2, 6.1, 'five days a week.', 1],
  [6.9, 8.3, 'Every morning', 2], [8.3, 10.0, 'I check the beans', 2], [10.0, 11.4, 'one by one.', 2],
  [12.1, 14.1, 'Good coffee starts', 3], [14.1, 15.8, 'with good beans,', 3], [15.8, 17.4, 'not with a big', 3], [17.4, 18.6, 'machine.', 3],
  [19.3, 21.0, 'Come and try it', 4], [21.0, 22.6, 'this weekend.', 4],
];
export let ITEMS = [{ n: 1, a: 3.0, b: 7.0, pic: 'latte' }, { n: 2, a: 12.5, b: 16.5, pic: 'beans' }];
export function setTake(t) { LEN = t.len; LINES = t.lines; ITEMS = t.items; }
export const PICS = { latte: { src: 'latte.jpg', w: 1080, h: 721 }, beans: { src: 'coffee-beans.jpg', w: 1080, h: 720 }, shop: { src: 'shop.jpg', w: 1080, h: 720 } };
export const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export const clockT = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}.${Math.floor((s * 10 + 0.0001) % 10)}`;
export const lineAt = t => LINES.find(l => l[0] <= t && t < l[1]);

// ================================================================ the stage (the fixed preview)
const stroke = s => `-webkit-text-stroke:${(s * 0.2).toFixed(2)}px #000;paint-order:stroke fill;text-shadow:0 ${s * 0.05}px ${s * 0.12}px rgba(0,0,0,0.45)`;
export function caption(words, lit, size, litColor) {
  const spans = words.split(' ').map((w, i) => `<span style="color:${i === lit ? (litColor || C.acc) : '#fff'}">${w}</span>`).join(' ');
  return `<span style="font-family:'Plus Jakarta Sans';font-weight:800;font-size:${size}px;line-height:1.26;white-space:nowrap;display:inline-block;padding:${size * 0.06}px ${size * 0.2}px;${stroke(size)}">${spans}</span>`;
}
export function videoRect(d, g) { const h = g.stageH, w = h * 9 / 16; return { x: (d.w - w) / 2, y: g.stageTop, w, h }; }
export function placed(F, pic, share, cx, cy) {
  const p = PICS[pic]; let w = share * F.w, h = w * p.h / p.w;
  const P = { x: cx - w / 2, y: cy - h / 2, w, h };
  return { P, B: { ...P } };
}
export function selBox(R, dots) {
  const k = dots ? [[R.x, R.y], [R.x + R.w, R.y], [R.x, R.y + R.h], [R.x + R.w, R.y + R.h]].map(([x, y]) => {
    const cx = x + (x === R.x ? 0.75 : -0.75), cy = y + (y === R.y ? 0.75 : -0.75);
    return `<div class="abs" style="left:${cx - 7}px;top:${cy - 7}px;width:14px;height:14px;border-radius:7px;background:#000"></div><div class="abs" style="left:${cx - 6}px;top:${cy - 6}px;width:12px;height:12px;border-radius:6px;background:#fff"></div>`;
  }).join('') : '';
  return `<div class="abs" style="left:${R.x - 1}px;top:${R.y - 1}px;width:${R.w + 2}px;height:${R.h + 2}px;border:1px solid #000"></div>
    <div class="abs" style="left:${R.x}px;top:${R.y}px;width:${R.w}px;height:${R.h}px;border:1.5px solid #fff"></div>${k}`;
}
const dashedRR = (R, r) => `<svg class="abs" style="left:${R.x - 2}px;top:${R.y - 2}px;overflow:visible" width="${R.w + 4}" height="${R.h + 4}">
  <rect x="2" y="2" width="${R.w}" height="${R.h}" rx="${r}" fill="none" stroke="rgba(0,0,0,0.6)" stroke-width="3" stroke-dasharray="4 3"/>
  <rect x="2" y="2" width="${R.w}" height="${R.h}" rx="${r}" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="4 3"/></svg>`;
function capOn(F, t, litColor) {
  const l = lineAt(t); if (!l) return '';
  const size = F.w * 0.062 * 1.2, top = F.y + 0.06 * F.h + 0.93 * (0.88 * F.h - size * 1.38);
  return `<div class="abs" style="left:${F.x}px;width:${F.w}px;top:${top}px;display:flex;justify-content:center;z-index:2">${caption(l[2], 1, size, litColor)}</div>`;
}
// The cover's line (cover-tabs styled(), Band only here) with its selection box and knobs.
function coverText(F) {
  const size = F.w * 0.076;
  const knobs = [['t', 'l'], ['t', 'r'], ['b', 'l'], ['b', 'r']].map(([a, b]) => `<div class="abs" style="${a === 't' ? 'top' : 'bottom'}:-4.75px;${b === 'l' ? 'left' : 'right'}:-4.75px;width:8px;height:8px;border-radius:4px;background:#fff"></div>`).join('');
  return `<div class="abs" style="left:${F.x}px;width:${F.w}px;top:${F.y + F.h * 0.78}px;transform:translateY(-50%);display:flex;justify-content:center">
    <div style="position:relative"><span style="font-family:'Plus Jakarta Sans';font-weight:800;font-size:${size}px;line-height:1.08;white-space:nowrap;text-transform:uppercase;color:#7FD1AE;display:inline-block;padding:${size * 0.1}px ${size * 0.3}px;border-radius:${size * 0.12}px;background:rgba(0,0,0,0.8)">Our coffee story</span>
    <div class="abs" style="inset:-4px;border:1.5px solid #fff">${knobs}</div></div></div>`;
}
// o.stage: { kind: 'video'|'frame'|'dual'|'cover', t, captions, litColor, broll: {pic, share, sel}, rotate }
export function stage(d, g, s = {}) {
  const F = videoRect(d, g); let html = '';
  const t = s.t ?? 9;
  if (s.kind === 'frame') {
    html += `<div class="abs" style="left:${F.x}px;top:${F.y}px;width:${F.w}px;height:${F.h}px;overflow:hidden;background:#000">
      <div class="abs" style="inset:0;background:url(assets/images/speaker.png) center 40%/cover;transform:rotate(${s.rotate}deg)"></div></div>
      <div class="abs" style="left:${F.x - 1}px;top:${F.y - 1}px;width:${F.w + 2}px;height:${F.h + 2}px;border:1px solid ${C.t3}"></div>`;
  } else if (s.kind === 'dual') {
    const S = Math.min(F.w, F.h), ww = S / 3, wh = ww * 4 / 3, mx = 0.04 * S, r = 0.03 * S;
    const br = { x: F.x + F.w - mx - ww, y: F.y + 0.76 * F.h - wh, w: ww, h: wh };
    const others = [{ x: F.x + mx, y: F.y + 0.18 * F.h }, { x: br.x, y: F.y + 0.18 * F.h }, { x: F.x + mx, y: br.y }].map(p => ({ ...p, w: ww, h: wh }));
    html += `<div class="abs" style="left:${F.x}px;top:${F.y}px;width:${F.w}px;height:${F.h}px;overflow:hidden"><div class="abs" style="inset:0;background:url(assets/images/shop.jpg) 42% center/cover;transform:scale(1.06)"></div></div>
      ${others.map(R => dashedRR(R, r)).join('')}
      <div class="abs" style="left:${br.x}px;top:${br.y}px;width:${br.w}px;height:${br.h}px;border-radius:${r}px;overflow:hidden;background:url(assets/images/speaker.png) center 38%/cover;box-shadow:0 0 0 1px rgba(255,255,255,0.5)"></div>
      <div class="abs" style="left:${br.x - 4.5}px;top:${br.y - 4.5}px;width:${br.w + 9}px;height:${br.h + 9}px;border-radius:${r + 4.5}px;border:4px solid #000"></div>
      <div class="abs" style="left:${br.x - 3.5}px;top:${br.y - 3.5}px;width:${br.w + 7}px;height:${br.h + 7}px;border-radius:${r + 3.5}px;border:2px solid #fff"></div>`;
  } else if (s.kind === 'cover') {
    html += `<div class="abs" style="left:${F.x}px;top:${F.y}px;width:${F.w}px;height:${F.h}px;overflow:hidden;background:url(assets/images/speaker.png) center 40%/cover">
      <div class="abs" style="inset:0;border:1px solid #fff"></div></div>${coverText(F)}`;
  } else {
    html += `<div class="abs" style="left:${F.x}px;top:${F.y}px;width:${F.w}px;height:${F.h}px;background:url(assets/images/speaker.png) center 40%/cover"></div>`;
  }
  if (s.broll) {
    const b = placed(F, s.broll.pic, s.broll.share || 0.5, F.x + F.w / 2, F.y + F.h * 0.42);
    html += `<div class="abs" style="left:${b.B.x}px;top:${b.B.y}px;width:${b.B.w}px;height:${b.B.h}px;background:url(assets/images/${PICS[s.broll.pic].src}) center/cover"></div>`;
    if (s.broll.sel) html += selBox(b.B, true);
  }
  if (s.captions) html += capOn(F, t, s.litColor);
  return `<div id="stage" class="abs" style="left:0;top:${g.stageTop}px;width:${d.w}px;height:${g.stageH}px;overflow:hidden">
    <div class="abs" style="left:0;top:${-g.stageTop}px;width:${d.w}px;height:${d.h}px">${html}</div></div>`;
}

// ================================================================ top bar and playback row
export function exportPill() {
  return `<div class="row center" id="export" style="height:30px;padding:0 12px;border-radius:${RAD}px;background:#fff"><span style="${ty('footnoteBold', C.camBg)}">Export</span></div>`;
}
function topBar(d, right) {
  const r = right === 'export' ? exportPill() : '';
  return `<div class="abs" style="left:0;top:${d.top}px;width:${d.w}px;height:44px">
    <div class="abs center" style="left:8px;top:0;width:44px;height:44px">${sym('xmark', 20, C.t1, 'medium')}</div>
    <div class="abs center" style="inset:0"><span style="${ty('bar', C.t1)}">Take 1</span></div>
    <div class="abs center" style="right:16px;top:0;height:44px">${r}</div></div>`;
}
// The playback row: full screen at the left, Play in the middle, Undo and Redo at the right (camText3 when there is no step).
function playback(d, g, p) {
  return `<div class="abs" id="playrow" style="left:0;top:${g.playTop}px;width:${d.w}px;height:${FIX.play}px;z-index:3">
    <div class="abs center" style="left:6px;top:-4px;width:44px;height:44px">${sym('arrow.up.left.and.arrow.down.right', 18, C.t1)}</div>
    <div class="abs center" style="left:${(d.w - 44) / 2}px;top:-4px;width:44px;height:44px">${sym(p.playing ? 'pause.fill' : 'play.fill', 20, p.playOff ? C.t3 : C.t1)}</div>
    <div class="abs center" id="undo" style="right:50px;top:-4px;width:44px;height:44px">${sym('arrow.uturn.backward', 20, p.undo ? C.t1 : C.t3, 'regular')}</div>
    <div class="abs center" id="redo" style="right:6px;top:-4px;width:44px;height:44px">${sym('arrow.uturn.forward', 20, p.redo ? C.t1 : C.t3, 'regular')}</div></div>`;
}
// The time at the ruler's left end, on black; the ruler's numbers pass under it.
function timeTag(p) {
  const cur = p.tenths ? clockT(p.t) : clock(p.t);
  return `<div class="abs row" id="timeTag" style="left:0;top:0;height:20px;padding:0 8px 0 16px;align-items:center;white-space:pre;background:#000;z-index:5"><span style="${ty('captionStrong', C.t1, TAB)}">${cur}</span><span style="${ty('captionStrong', C.t2, TAB)}"> / ${clock(LEN)}</span>
    <div class="abs" style="left:100%;top:0;width:16px;height:20px;background:linear-gradient(90deg,#000,rgba(0,0,0,0))"></div></div>`;
}

// ================================================================ the track
export function rulerSteps(scale) {
  if (scale >= 48) return [1, 0.5]; if (scale >= 24) return [2, 1]; if (scale >= 10) return [5, 1]; if (scale >= 4) return [10, 5]; return [60, 10];
}
const ringSvgInline = (size, stroke, progress) => {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, f = c * progress / 100;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="display:block;flex:none"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${C.ctl}" stroke-width="${stroke}"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${C.acc}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${f.toFixed(2)} ${c.toFixed(2)}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`;
};
export { ringSvgInline as ringSvg };
// An empty lane: a 24 tall dashed bar over the clip's length; its words kept in view at the left edge; the whole 36 lane is the target.
function emptyBar(d, X, top, inner, id) {
  const x0 = X(0), x1 = X(LEN), seen = Math.max(x0, 0);
  return `<div class="abs" style="left:${x0}px;top:${top + 6}px;width:${x1 - x0}px;height:${TR.emptyBar}px;border:1px dashed ${C.t3}"></div>
    <div class="abs row" ${id ? `id="${id}"` : ''} style="left:${seen + 8}px;top:${top + 6}px;height:${TR.emptyBar}px;gap:4px;align-items:center;white-space:nowrap">${inner}</div>`;
}
// ---- the Music lane (156 to 192). o.music: { empty, sel (index), blocks: [{ a, b, name, fin, fout, missing }] }
// A block is Overlay's (30 tall, 3 inside the lane, square, laneBlock, 1 pt off each end); inside it music.note 12 camText2 at
// left 6 and the song's name SemiBold 13 camText, both kept in view at the block's visible start. A fade is the silenced part of
// the block: a triangle from the block's bottom corner up to full height across the fade's length, black 35%, with its slope
// drawn 1 pt camText3 so it reads on the dark block. Two blocks that touch show a V at the join.
export const RAMP = { shade: 'rgba(0,0,0,0.35)', edge: 'rgba(255,255,255,0.45)' };
// the song's waveform (wave.py: 20 peaks per second from the real file, 0 to 1), drawn symmetric about the block's middle, up to 12 each way
const WAVES = { Chillhop: JSON.parse(fs.readFileSync(path.join(HERE, 'assets/waves/chillhop.json'), 'utf8')) };
export const WAVE = { half: 12, min: 0.5 };
function wavePath(bl, w, H, scale) {
  const wv = WAVES[bl.name]; if (!wv) return '';
  const pps = wv.pointsPerSecond, n = Math.floor((w / scale) * pps), mid = H / 2, top = [], bot = [];
  for (let i = 0; i <= n; i++) {
    const p = wv.peaks[Math.min(wv.peaks.length - 1, Math.round((bl.from || 0) * pps) + i)] || 0;
    const x = Math.min(w, (i / pps) * scale).toFixed(1), h = Math.max(WAVE.min, p * WAVE.half);
    top.push(`${x},${(mid - h).toFixed(1)}`); bot.unshift(`${x},${(mid + h).toFixed(1)}`);
  }
  return `<svg class="abs" style="left:0;top:0" width="${w}" height="${H}"><polygon points="${top.concat(bot).join(' ')}" fill="${C.musicWave}"/></svg>`;
}
function musicBlock(d, X, scale, bl, selected) {
  const x = X(bl.a) + 1, w = X(bl.b) - 1 - x;
  if (x > d.w + 20 || x + w < -20) return '';
  const seen = Math.max(x, 0), H = TR.block;
  const fi = (bl.fin || 0) * scale, fo = (bl.fout || 0) * scale;
  let ramps = '';
  if (!bl.missing && (fi || fo)) {
    ramps = `<svg class="abs" style="left:0;top:0" width="${w}" height="${H}">`;
    if (fi) ramps += `<polygon points="0,0 ${fi},0 0,${H}" fill="${RAMP.shade}"/><line x1="0" y1="${H}" x2="${fi}" y2="0" stroke="${RAMP.edge}" stroke-width="1"/>`;
    if (fo) ramps += `<polygon points="${w - fo},0 ${w},0 ${w},${H}" fill="${RAMP.shade}"/><line x1="${w - fo}" y1="0" x2="${w}" y2="${H}" stroke="${RAMP.edge}" stroke-width="1"/>`;
    ramps += `</svg>`;
  }
  const hatch = bl.missing ? `<div class="abs" style="inset:0;background:repeating-linear-gradient(135deg,${C.ctl} 0 2.5px,transparent 2.5px 8.5px)"></div>` : '';
  const inner = bl.missing
    ? `${sym('exclamationmark.triangle', 13, C.acc)}<span style="${ty('subheadline', C.t2)}">Song missing</span>`
    : `${sym('music.note', 13, C.t1)}<span style="${ty('subheadline', C.t1)}">${bl.name}</span>`;
  let s = `<div class="abs" data-music-block="${bl.name}" style="left:${x}px;top:${LANE.music + 3}px;width:${w}px;height:${H}px;background:${bl.missing ? C.block : C.music};overflow:hidden">${hatch}${bl.missing ? '' : wavePath(bl, w, H, scale)}${ramps}
    <div class="abs row" style="left:${Math.max(seen - x, bl.missing ? 0 : fi) + 6}px;top:0;height:${H}px;gap:5px;align-items:center;white-space:nowrap">${inner}</div></div>`;
  if (selected) {
    const t = LANE.music + 3;
    s += `<div class="abs" style="left:${x - 3}px;top:${t - 2}px;width:${w + 6}px;height:${H + 4}px;border:2px solid #fff"></div>
      <div class="abs center" id="musicHandleL" style="left:${x - 17}px;top:${t - 2}px;width:14px;height:${H + 4}px;background:${C.acc}"><div style="width:2px;height:12px;border-radius:1px;background:${C.ink}"></div></div>
      <div class="abs center" id="musicHandleR" style="left:${x + w + 3}px;top:${t - 2}px;width:14px;height:${H + 4}px;background:${C.acc}"><div style="width:2px;height:12px;border-radius:1px;background:${C.ink}"></div></div>`;
  }
  return s;
}
function musicLane(d, X, o) {
  const m = o.music; if (!m) return '';
  if (m.empty) return emptyBar(d, X, LANE.music, `${sym('plus', 10, C.t2)}<span style="${ty('captionStrong', C.t2)}">Music</span>`, 'plusMusic');
  return m.blocks.map((bl, i) => musicBlock(d, X, o.scale, bl, m.sel === i)).join('');
}

// o: { now, scale, trim: {a, b}, items, sel (overlay n), ovEmpty: 'plus'|'none', cap: 'blocks'|'empty'|'listening', music, dim, progress }
export function track(d, g, o, play) {
  const X = s => d.w / 2 + (s - o.now) * o.scale; let s = '';
  // ruler: numbers 11 SemiBold camText2 tabular at the top, ticks on the bottom edge
  const [lab, tick] = rulerSteps(o.scale);
  for (let t = 0; t <= LEN + 0.001; t += tick) {
    const x = X(t); if (x < -30 || x > d.w + 30) continue;
    const major = Math.abs(t / lab - Math.round(t / lab)) < 0.001;
    if (major) s += `<div class="abs" style="left:${x - 20}px;top:1px;width:40px;text-align:center;${ty('ruler', C.t2, TAB)}">${clock(t)}</div>`;
    s += `<div class="abs" style="left:${x - 0.5}px;top:${major ? 16 : 17}px;width:1px;height:${major ? 4 : 3}px;background:${major ? C.t2 : C.t3}"></div>`;
  }
  // filmstrip
  const x0 = X(0), cw = LEN * o.scale; let tiles = '';
  for (let i = 0; i * 32 < cw; i++) { const ax = x0 + i * 32; if (ax < -32 || ax > d.w) continue;
    tiles += `<div class="abs" style="left:${i * 32}px;top:0;width:32px;height:56px;background:url(assets/images/speaker.png) ${40 + (i % 5) * 4}% ${30 + (i % 3) * 3}%/auto 64px;filter:brightness(${0.92 + (i % 4) * 0.03})"></div>`; }
  s += `<div class="abs" id="film" style="left:${x0}px;top:${TR.film}px;width:${cw}px;height:${TR.filmH}px;overflow:hidden">${tiles}</div>`;
  // lanes
  let lanes = '';
  const items = o.items || [];
  if (items.length) items.forEach(it => {
    const x = X(it.a) + 1, w = X(it.b) - 1 - x, seen = Math.max(x, 0), top = LANE.overlay + 3;
    lanes += `<div class="abs" style="left:${x}px;top:${top}px;width:${w}px;height:${TR.block}px;background:${C.overlay};overflow:hidden">
      <div class="abs row" style="left:${seen - x + 3}px;top:3px;gap:6px;align-items:center">${w >= 40 ? `<div style="width:28px;height:24px;background:url(assets/images/${PICS[it.pic].src}) center/cover"></div>` : ''}<span style="${ty('mark', C.t1)}">${it.n}</span></div></div>`;
    if (o.sel === it.n) lanes += `<div class="abs" style="left:${x - 3}px;top:${top - 2}px;width:${w + 6}px;height:${TR.block + 4}px;border:2px solid #fff"></div>
      <div class="abs center" style="left:${x - 17}px;top:${top - 2}px;width:14px;height:${TR.block + 4}px;background:${C.acc}"><div style="width:2px;height:14px;border-radius:1px;background:${C.ink}"></div></div>
      <div class="abs center" style="left:${x + w + 3}px;top:${top - 2}px;width:14px;height:${TR.block + 4}px;background:${C.acc}"><div style="width:2px;height:14px;border-radius:1px;background:${C.ink}"></div></div>`;
  });
  // the founder's change of 2026-12-07 (edit-layout spec 4.2): the empty Overlay lane shows the plus and the photo glyph, no word
  else if (o.ovEmpty === 'plus') lanes += emptyBar(d, X, LANE.overlay, `${sym('plus', 10, C.t2)}${sym('photo', 12, C.t2, 'regular')}`, 'plusOverlay');
  let capLane = '';
  if (o.cap === 'blocks') LINES.forEach(([a, b, t]) => {
    const x = X(a) + 1, w = X(b) - 1 - x; if (x > d.w || x + w < 0) return;
    const on = a <= o.now && o.now < b, seen = Math.max(x, 0), vis = Math.min(x + w, d.w) - seen;
    capLane += `<div class="abs" style="left:${x}px;top:${LANE.captions + 3}px;width:${w}px;height:${TR.block}px;background:${on ? C.acc : C.block};overflow:hidden">
      ${vis >= 24 ? `<span class="abs" style="left:${seen - x + 6}px;top:7px;right:6px;white-space:nowrap;overflow:hidden;text-overflow:clip;${ty('captionStrong', on ? C.ink : C.t1)}">${t}</span>` : ''}</div>`;
  });
  else if (o.cap === 'empty') capLane += emptyBar(d, X, LANE.captions, `${sym('plus', 10, C.t2)}<span style="${ty('captionStrong', C.t2)}">Captions</span>`, 'plusCaptions');
  else if (o.cap === 'listening') capLane += emptyBar(d, X, LANE.captions, `${ringSvgInline(14, 2.5, o.progress || 40)}<span style="${ty('captionStrong', C.t2, TAB)}">Generating captions… ${o.progress || 40}%</span>`, 'listening');
  const musLane = musicLane(d, X, o);
  // o.dim: the lanes the open tool does not edit drop to 40% (Music open: ['overlay', 'captions'])
  const dims = new Set([].concat(o.dim || []));
  const dimWrap = (k, h) => dims.has(k) ? `<div class="abs" data-dimmed="${k}" style="inset:0;opacity:0.4">${h}</div>` : h;
  s += dimWrap('overlay', lanes) + dimWrap('captions', capLane) + dimWrap('music', musLane);
  // trim: cut ends dim, the white outline, the saffron handles
  if (o.trim) {
    const a = X(o.trim.a), b = X(o.trim.b), xe = X(LEN);
    s += `<div class="abs" style="left:${x0}px;top:${TR.film}px;width:${a - x0}px;height:56px;background:rgba(0,0,0,0.65)"></div>
      <div class="abs" style="left:${b}px;top:${TR.film}px;width:${xe - b}px;height:56px;background:rgba(0,0,0,0.65)"></div>
      <div class="abs" style="left:${a}px;top:${TR.film - 2}px;width:${b - a}px;height:2px;background:#fff"></div>
      <div class="abs" style="left:${a}px;top:${TR.film + 56}px;width:${b - a}px;height:2px;background:#fff"></div>
      <div class="abs center" id="handleL" style="left:${a - 14}px;top:${TR.film - 2}px;width:14px;height:60px;background:${C.acc}"><div style="width:2px;height:18px;border-radius:1px;background:${C.ink}"></div></div>
      <div class="abs center" id="handleR" style="left:${b}px;top:${TR.film - 2}px;width:14px;height:60px;background:${C.acc}"><div style="width:2px;height:18px;border-radius:1px;background:${C.ink}"></div></div>`;
  }
  // playhead: 2 white on a 4 black, the ruler's top to the Captions lane's bottom
  s += `<div class="abs" style="left:${d.w / 2 - 2}px;top:0;width:4px;height:${PLAYHEAD_END}px;background:#000;z-index:4"></div><div class="abs" style="left:${d.w / 2 - 1}px;top:0;width:2px;height:${PLAYHEAD_END}px;background:#fff;z-index:4"></div>`;
  return `<div class="abs" id="track" style="left:0;top:${g.trackTop}px;width:${d.w}px;height:${FIX.track}px;overflow:hidden">${s}${timeTag(play || { t: o.now })}</div>`;
}

// ================================================================ the tool strip and the tool bars (both 64, then the home area)
export const TOOLS = [['Trim', 'scissors'], ['Captions', 'captions.bubble'], ['Cover', 'photo'], ['Frame', 'crop'], ['Overlay', 'photo.on.rectangle.angled'], ['Music', 'music.note']];
export const TOOLS_DUAL = [['Trim', 'scissors'], ['Captions', 'captions.bubble'], ['Cover', 'photo'], ['Layout', 'rectangle.inset.bottomtrailing.filled'], ['Frame', 'crop'], ['Overlay', 'photo.on.rectangle.angled']];
// One item of a strip or a bar: ITEM_W wide (fits "Captions", 48.7 at Bold 11, with 3.6 each side), 52 tall in the 64,
// glyph 22 over an 11 label. Selected: glyph and label in accent and the label Bold, no face. Off: camText3. Else camText2, SemiBold.
export const ITEM_W = 56, BAR_LEFT = 4, CLOSE_W = 44, DIV_W = 9;
function item(label, icon, kind, a11y) {
  const fg = kind === 'on' ? C.acc : kind === 'off' ? C.t3 : C.t2;
  return `<div class="col center" data-item="${label}"${a11y ? ` aria-label="${a11y}"` : ''} style="width:${ITEM_W}px;flex:none;height:52px;gap:4px">
    <div class="center" style="height:24px">${sym(icon, 22, fg, 'regular')}</div><div class="lbl" style="font-family:'Plus Jakarta Sans';font-weight:${kind === 'on' ? 700 : 600};font-size:11px;line-height:14px;white-space:nowrap;color:${fg}">${label}</div></div>`;
}
const DIV = `<div style="width:1px;height:28px;background:${C.line};flex:none;margin:0 4px"></div>`;
// A row that runs past the screen's right edge scrolls sideways; a 28 fade to camBg at the edge says so.
const fade = `<div class="abs" style="right:0;top:0;width:28px;height:64px;background:linear-gradient(90deg,rgba(26,26,26,0),${C.camBg});z-index:2"></div>`;
// The tool strip: o: { tools, active }. Left-aligned at 4, fixed widths; a new tool goes at the right. No face, no dots.
function strip(d, g, o = {}) {
  const tools = o.tools || TOOLS, need = BAR_LEFT + tools.length * ITEM_W, scrolls = need > d.w;
  return `<div class="abs" id="strip" data-need="${need}" data-scrolls="${scrolls ? 1 : 0}" style="left:0;top:${g.stripTop}px;width:${d.w}px;height:${FIX.strip + d.bottom}px;background:${C.camBg};overflow:hidden">
    <div class="row" style="position:absolute;left:${BAR_LEFT}px;top:6px">${tools.map(([l, s]) => item(l, s, o.active === l ? 'on' : '')).join('')}</div>${scrolls ? fade : ''}</div>`;
}
// A tool's bar in the strip's place: "<<" (fixed) and a hairline, then the sub-tools left-aligned at the same width, then the
// end action (Delete, Save) as the last item after a hairline. The part after "<<" scrolls sideways when it runs past the edge.
// b: { subs: [[label, icon, kind]], end: [label, icon, kind] }
export function toolBar(d, g, b) {
  const start = BAR_LEFT + CLOSE_W + DIV_W, need = start + b.subs.length * ITEM_W + (b.end ? DIV_W + ITEM_W : 0), scrolls = need > d.w;
  return `<div class="abs" id="toolbar" data-need="${need}" data-scrolls="${scrolls ? 1 : 0}" style="left:0;top:${g.stripTop}px;width:${d.w}px;height:${FIX.strip + d.bottom}px;background:${C.camBg};overflow:hidden">
    <div class="row" style="position:absolute;left:${BAR_LEFT}px;top:6px;align-items:center">
      <div class="center" id="close" style="width:${CLOSE_W}px;height:52px;flex:none">${sym('chevron.left.2', 18, C.t1)}</div>${DIV}
      ${b.subs.map(([l, i, k, a]) => item(l, i, k, a)).join('')}${b.end ? DIV + item(b.end[0], b.end[1], b.end[2]) : ''}</div>${scrolls ? fade : ''}</div>`;
}
export const BARS = {
  captions: (on, end = '') => ({ subs: [['Lines', 'text.alignleft'], ['Style', 'textformat'], ['Text', 'textformat.size'], ['Layout', 'rectangle.bottomhalf.inset.filled'], ['Color', 'paintpalette']].map(([l, i]) => [l, i, l === on ? 'on' : '']), end: ['Delete', 'trash', end] }),
  cover: on => ({ subs: [['Layout', 'aspectratio'], ['Text', 'textformat'], ['Color', 'paintpalette']].map(([l, i]) => [l, i, l === on ? 'on' : '']), end: ['Save', 'square.and.arrow.down', ''] }),
  overlay: sel => ({ subs: [['Add', 'photo.badge.plus', '', 'Add overlay'], ['Delete', 'trash', sel ? '' : 'off']] }),
  frame: on => ({ subs: [['Shape', 'aspectratio', on === 'Shape' ? 'on' : ''], ['Rotate', 'rotate.right', on === 'Rotate' ? 'on' : ''], ['Reset', 'arrow.counterclockwise', '']] }),
  layout: () => ({ subs: [['Layout', 'rectangle.inset.bottomtrailing.filled', 'on']] }),
  // Music (ux.md 3.5): Add lit always (dim only with no free stretch); the rest dim with nothing selected; Delete in line, no hairline
  music: (sel, on, addOff) => ({ subs: [['Add', 'music.note.list', addOff ? 'off' : on === 'Add' ? 'on' : '', 'Add music'], ['Volume', 'speaker.wave.2'], ['Fade', 'righttriangle'],
    ['Duplicate', 'plus.square.on.square', '', 'Duplicate block'], ['Replace', 'arrow.triangle.2.circlepath', '', 'Replace song'], ['Delete', 'trash', '', 'Delete block']]
    .map(([l, i, k, a], j) => [l, i, j === 0 ? k : !sel ? 'off' : l === on ? 'on' : '', a]) }),
};

// ================================================================ panes
// A sub-tool's pane: over the track only (196), no header; the bar stays below it. p: { content, center }
function subPane(d, g, p) {
  return `<div class="abs col" id="pane" style="left:0;top:${g.trackTop}px;width:${d.w}px;height:${FIX.track}px;background:${C.camBg};z-index:6">
    <div id="body" style="position:relative;height:${FIX.track}px;overflow:hidden"><div id="tabbody" style="position:absolute;inset:0;overflow:hidden"><div id="scroll" ${p.center ? 'data-center="1"' : ''}>${p.content}</div></div></div>
    <div class="abs" style="left:0;right:0;top:0;height:1px;background:${C.line}"></div></div>`;
}
// The line editor: over the track and the bar, "‹ Lines" at its top, then 216 of body.
function editorPane(d, g, p) {
  return `<div class="abs col" id="pane" style="left:0;top:${g.trackTop}px;width:${d.w}px;height:${d.h - g.trackTop}px;background:${C.camBg};z-index:6">
    <div class="row" style="height:${FIX.back}px;flex:none;align-items:center;padding-left:4px;border-top:1px solid ${C.line}"><div class="row center" style="height:44px;padding:0 8px;gap:4px">${sym('chevron.left', 18, C.t1)}<span style="${ty('rowSemi', C.t1)}">Lines</span></div></div>
    <div id="body" style="position:relative;height:${g.editorH}px;overflow:hidden;flex:none"><div id="tabbody" style="position:absolute;inset:0;overflow:hidden"><div id="scroll">${p.content}</div></div></div></div>`;
}

// The song picker (ux.md 6.6): over the track and the bar, to the screen's bottom (260 plus the home area). Header 44 (the back
// chevron in 44 x 44 at x 4, a hairline 1 x 28, the tabs 44 tall), 1 pt camLine, the list, and on Moods and Lo-fi the credit line
// pinned at the bottom (24). p: { tab, rows (html), credit, scrollY }
export const PICK_TABS = ['My music', 'Moods', 'Lo-fi'];
export function pickerPane(d, g, p) {
  const tabs = PICK_TABS.map(t => `<div class="center" data-tab="${t}" style="height:44px;padding:0 12px;flex:none"><span style="font-family:'Plus Jakarta Sans';font-weight:${t === p.tab ? 700 : 600};font-size:15px;line-height:19px;white-space:nowrap;color:${t === p.tab ? C.acc : C.t2}">${t}</span></div>`).join('');
  const bodyH = FIX.track + FIX.strip - FIX.back;
  const credit = p.credit ? 24 : 0;
  return `<div class="abs col" id="pane" style="left:0;top:${g.trackTop}px;width:${d.w}px;height:${d.h - g.trackTop}px;background:${C.camBg};z-index:6">
    <div class="row" id="pickHead" style="height:${FIX.back}px;flex:none;align-items:center;padding-left:${BAR_LEFT}px;border-top:1px solid ${C.line}">
      <div class="center" style="width:${CLOSE_W}px;height:44px;flex:none">${sym('chevron.left', 18, C.t1)}</div>${DIV}<div class="row" style="margin-left:0">${tabs}</div></div>
    <div id="body" style="position:relative;height:${bodyH}px;overflow:hidden;flex:none;border-top:1px solid ${C.line};box-sizing:border-box">
      <div id="tabbody" style="position:absolute;left:0;right:0;top:0;height:${bodyH - 1 - credit}px;overflow:hidden"><div id="scroll" data-center="1" style="transform:translateY(${-(p.scrollY || 0)}px)">${p.rows}</div></div>
      ${p.credit ? `<div class="abs center" id="credit" style="left:0;right:0;bottom:0;height:24px;background:${C.camBg}"><span style="font-family:'Plus Jakarta Sans';font-weight:500;font-size:11px;line-height:14px;color:${C.t2}">Powered by Stability AI</span></div>` : ''}</div></div>`;
}

// ================================================================ the notice: one place for the whole page, at the preview's top
export function notice(d, g, n) {
  return `<div class="abs" id="notice" style="left:16px;right:16px;top:${g.stageTop + 8}px;z-index:8">
    <div class="row" style="min-height:40px;padding:10px 14px;align-items:center;border-radius:${RADMARK}px;background:${C.face};box-shadow:0 2px 10px rgba(0,0,0,0.45)">
      <span style="flex:1;${ty('footnoteStrong', C.t1)}">${n.text}</span></div></div>`;
}

// ================================================================ the page
// o: { d, top: 'export'|null, stage, play: {t, tenths, playOff, undo, redo}, track, strip, bar, pane, editor, notice, sheet, overlay }
export function page(o) {
  const d = o.d || P402, g = geo(d), play = o.play || { t: 9, undo: true };
  return `<div class="phone" data-phone="${d.id}" data-bottom="${d.bottom}" style="width:${d.w}px;height:${d.h}px">${statusBar(d)}${topBar(d, o.top === undefined ? 'export' : o.top)}
  ${stage(d, g, o.stage)}${playback(d, g, play)}${track(d, g, o.track, play)}
  ${o.bar ? toolBar(d, g, o.bar) : strip(d, g, o.strip)}
  ${o.pane ? subPane(d, g, o.pane) : ''}${o.editor ? editorPane(d, g, o.editor) : ''}${o.picker ? pickerPane(d, g, o.picker) : ''}
  ${o.notice ? notice(d, g, o.notice) : ''}${home(d)}${o.sheet || ''}${o.overlay || ''}</div>`;
}

// ================================================================ pane parts
const lineRow = ([a, , t], on) => `<div class="row" ${on ? 'id="now"' : ''} style="position:relative;min-height:44px;align-items:center;border-radius:${RAD}px;${on ? 'background:' + C.ctl : ''}">
  ${on ? `<div class="abs" style="left:4px;top:8px;bottom:8px;width:2px;border-radius:1px;background:${C.acc}"></div>` : ''}
  <div class="row" style="flex:1;padding:8px 0 8px 12px;gap:8px;align-items:baseline"><span style="min-width:40px;flex:none;${ty('captionStrong', on ? C.acc : C.t2, TAB)}">${clock(a)}</span><span style="${ty('row', C.t1)}">${t}</span></div>
  <div class="center" style="width:44px;height:44px;flex:none">${sym('pencil', 16, C.t2)}</div></div>`;
export function linesContent(now) {
  let s = '', last = 0;
  for (const l of LINES) { if (l[3] !== last) { last = l[3]; s += `<div style="padding:12px 0 4px"><span style="${ty('captionStrong', C.t2)}">SENTENCE ${last}</span></div>`; } s += lineRow(l, l[0] <= now && now < l[1]); }
  return `<div class="col" style="padding:4px 16px 12px"><div class="row" style="padding:4px 0;min-height:24px;align-items:center"><span style="${ty('captionMedium', C.t2)}">12 lines</span></div>${s}</div>`;
}

// ---- the colour picker: swatches (the saved slot first, then presets) over a saturation and brightness area with an upright hue slider
const HUE_V = 'linear-gradient(to bottom,#ff0000 0%,#ffff00 16.7%,#00ff00 33.3%,#00ffff 50%,#0000ff 66.7%,#ff00ff 83.3%,#ff0000 100%)';
export const PICK = { swatch: 28, cell: 44, ring: 36, hueW: 24, hueGap: 16, knob: 22 };
function disc(hex, on) {
  return `<div class="center" style="position:relative;width:44px;height:44px;flex:none"><div style="width:28px;height:28px;border-radius:14px;background:${hex};box-shadow:inset 0 0 0 1px ${C.line}"></div>
    ${on ? `<div class="abs" style="left:4px;top:4px;width:36px;height:36px;border-radius:18px;border:2px solid #fff"></div>` : ''}</div>`;
}
// o: { saved: hex|null, presets: [[name, hex]], chosen: hex|'custom'|'saved' }
export function swatchRow(o) {
  const slot = o.saved ? disc(o.saved, o.chosen === 'saved')
    : `<div class="center" id="savedSlot" style="width:44px;height:44px;flex:none"><div class="center" style="width:28px;height:28px;border-radius:14px;border:1.5px dashed ${C.t2}">${sym('plus', 12, C.t2)}</div></div>`;
  return `<div style="position:relative;height:44px;flex:none;overflow:hidden">
    <div class="row" id="swatches" style="height:44px;align-items:center;padding-left:12px">${slot}<div style="width:1px;height:24px;background:${C.line};margin:0 8px;flex:none"></div>${o.presets.map(([, h]) => disc(h, o.chosen === h)).join('')}</div>
    ${o.fade ? `<div class="abs" style="right:0;top:0;bottom:0;width:28px;background:linear-gradient(to left,${C.camBg},rgba(26,26,26,0))"></div>` : ''}</div>`;
}
// The picker: area at the left (saturation across, brightness down), the hue at the right, 24 drawn (44 to the touch), 16 apart.
export function picker(h, hue, sat, bri) {
  const hueCss = `hsl(${hue},100%,50%)`;
  const kx = `calc(${sat * 100}% - ${PICK.knob / 2}px)`, kyv = (1 - bri) * h - PICK.knob / 2;
  const col = hsv(hue, sat, bri);
  const hy = hue / 360 * h;
  return `<div class="row" id="picker" style="height:${h}px;gap:${PICK.hueGap}px;padding:0 16px;flex:none">
    <div style="position:relative;flex:1;height:${h}px;border-radius:${RADMARK}px;background:linear-gradient(to bottom,rgba(0,0,0,0),#000),linear-gradient(to right,#fff,${hueCss})">
      <div class="abs" style="left:${kx};top:${kyv}px;width:${PICK.knob}px;height:${PICK.knob}px;border-radius:50%;background:${col};border:2.5px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,0.5),0 1px 3px rgba(0,0,0,0.4)"></div></div>
    <div style="position:relative;width:${PICK.hueW}px;height:${h}px;flex:none;border-radius:${RADMARK}px;background:${HUE_V}">
      <div class="abs" style="left:-3px;top:${hy - 5}px;width:${PICK.hueW + 6}px;height:10px;border-radius:5px;border:2.5px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,0.5),0 1px 3px rgba(0,0,0,0.4);background:${hueCss}"></div></div></div>`;
}
export function hsv(h, s, v) {
  const f = n => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); };
  const to = x => Math.round(x * 255).toString(16).padStart(2, '0');
  return '#' + to(f(5)) + to(f(3)) + to(f(1));
}

// ---- small controls
export function stepper(value, minusOff) {
  return `<div class="row" style="width:124px;height:28px;border-radius:${RAD}px;background:${C.ctl};align-items:center;flex:none">
    <div class="center" style="width:32px">${sym('minus', 14, minusOff ? C.t3 : C.t1, 'bold')}</div><div style="flex:1;text-align:center;${ty('rowSemi', C.t1, TAB)}">${value}</div><div class="center" style="width:32px">${sym('plus', 14, C.t1, 'bold')}</div></div>`;
}
export function smallBtn(label, icon, off) {
  return `<div class="row center" style="height:30px;padding:0 10px;gap:5px;border-radius:${RAD}px;background:${C.ctl};flex:none;${off ? 'opacity:0.45' : ''}">${icon ? sym(icon, 14, C.t1) : ''}<span style="${ty('footnoteStrong', C.t1, 'white-space:nowrap')}">${label}</span></div>`;
}
export function rail(f, opt = {}) {
  return `<div style="position:relative;flex:1;height:44px"><div class="abs" style="left:0;right:0;top:21px;height:2px;border-radius:1px;background:rgba(255,255,255,0.2)"></div>
    <div class="abs" style="left:0;width:calc(${f * 100}%);top:21px;height:2px;border-radius:1px;background:${C.acc}"></div>
    ${opt.mark !== undefined ? `<div class="abs" style="left:calc(${opt.mark * 100}% - 1px);top:17px;width:2px;height:10px;border-radius:1px;background:${C.t2}"></div>` : ''}
    <div class="abs" style="left:calc(${f * 100}% - 9px);top:13px;width:18px;height:18px;border-radius:9px;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,0.3)"></div></div>`;
}
export function segFace(labels, on, glyphs) {
  return `<div class="row" style="flex:1;height:30px;padding:2px;border-radius:${RAD}px;background:${C.ctl}">${labels.map((l, i) => `
    <div class="row center" style="flex:1;height:26px;gap:5px;border-radius:${RADMARK}px;${i === on ? 'background:#fff;box-shadow:0 1px 3px rgba(0,0,0,0.24)' : ''}">${glyphs ? glyphs[i](i === on ? C.camBg : C.t2) : ''}<span style="${ty(i === on ? 'footnoteBold' : 'footnoteStrong', i === on ? C.camBg : C.t2, 'white-space:nowrap')}">${l}</span></div>`).join('')}</div>`;
}
export const toggle = on => `<div class="center" style="width:44px;height:44px"><div style="position:relative;width:40px;height:24px;border-radius:12px;background:${on ? C.acc : 'rgba(255,255,255,0.2)'}"><div class="abs" style="${on ? 'right' : 'left'}:2px;top:2px;width:20px;height:20px;border-radius:10px;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,0.3)"></div></div></div>`;

// ---- contrast (WCAG 2.x), alpha composited in sRGB
const lin = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const Lm = rgb => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
export const over = (top, a, bottom) => top.map((v, i) => v * a + bottom[i] * (1 - a));
export const ratio = (a, b) => { const x = Lm(a), y = Lm(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
export const rgb = hex => { const n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
