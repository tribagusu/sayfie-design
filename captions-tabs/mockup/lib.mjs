// lib.mjs - captions tabs: tokens, the app's type scale, the real SF Symbols (symbols.swift), and the Edit page with the Captions pane
// open: today's pane redrawn from the code, and the proposed one (tabs Style, Customize, Lines, with Delete captions pinned under them).
// 1 CSS px = 1 pt. Base helpers copied from design/cover-tabs/mockup/lib.mjs; every size below is the Swift file's named beside it.
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- tokens (sayfie-app/Sayfie/Assets.xcassets)
export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', ink: '#2E2008', rec: '#E1573A', ann: '#5AC8FA',
};
export const RAD = 8, RADMARK = 4;

// ---- type (Theme+Type.swift): family, weight, size at Large, the iOS text style it scales with
const TSTY = {
  bar: ['br', 600, 18, 'headline'], subheadline: ['jk', 600, 15, 'subhead'],
  row: ['jk', 500, 14, 'callout'], rowBold: ['jk', 700, 14, 'callout'],
  footnote: ['jk', 500, 13, 'footnote'], footnoteStrong: ['jk', 600, 13, 'footnote'], footnoteBold: ['jk', 700, 13, 'footnote'],
  caption: ['jk', 700, 12, 'caption1'], captionMedium: ['jk', 500, 12, 'caption1'], captionStrong: ['jk', 600, 12, 'caption1'],
};
const UIS = {
  L: { headline: 17, callout: 16, subhead: 15, footnote: 13, caption1: 12 },
  xL: { headline: 19, callout: 18, subhead: 17, footnote: 15, caption1: 14 },
  xxL: { headline: 21, callout: 20, subhead: 19, footnote: 17, caption1: 16 },
  xxxL: { headline: 23, callout: 22, subhead: 21, footnote: 19, caption1: 18 },
  AX1: { headline: 28, callout: 26, subhead: 25, footnote: 23, caption1: 22 },
  AX2: { headline: 33, callout: 32, subhead: 30, footnote: 27, caption1: 26 },
  AX3: { headline: 40, callout: 38, subhead: 35, footnote: 33, caption1: 32 },
  AX5: { headline: 53, callout: 51, subhead: 49, footnote: 44, caption1: 43 },
};
export function px(name, z) { const t = TSTY[name]; z = z || 'L'; return Math.round(t[2] * UIS[z][t[3]] / UIS.L[t[3]] * 2) / 2; }
// The fonts' own line heights, read with CoreText: Plus Jakarta Sans 1.26, Bricolage Grotesque 1.2.
export function ty(name, color, extra, z) {
  const t = TSTY[name]; z = z || 'L';
  const fam = t[0] === 'br' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'";
  return `font-family:${fam};font-weight:${t[1]};font-size:${px(name, z)}px;line-height:${t[0] === 'br' ? 1.2 : 1.26};font-variation-settings:'opsz' ${t[2]};color:${color || C.t1};${extra || ''}`;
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

// ---- the two phones. top and bottom are the safe areas, nav is iOS 26's inline bar (54; 44 on iOS 18, which only makes the stage taller)
export const BIG = { w: 402, h: 874, top: 62, nav: 54, bottom: 34, island: true };
export const SMALL = { w: 375, h: 667, top: 20, nav: 54, bottom: 0, island: false };

function statusBar(d) {
  if (d.notch) return `<div class="abs" style="left:34px;top:14px;${sys(600, 15, '#fff')}">9:41</div>
    <div class="abs row" style="right:20px;top:17px;gap:5px;align-items:center">${sym('cellularbars', 12, '#fff')}${sym('wifi', 12, '#fff')}${sym('battery.100', 12, '#fff', 'regular')}</div>`;
  if (!d.island) return `<div class="abs row" style="left:6px;top:4px;gap:4px;align-items:center">${sym('cellularbars', 9, '#fff')}${sym('wifi', 9, '#fff')}</div>
    <div class="abs" style="left:0;right:0;top:3px;text-align:center;${sys(600, 12, '#fff')}">9:41</div><div class="abs" style="right:6px;top:4px">${sym('battery.100', 11, '#fff', 'regular')}</div>`;
  return `<div class="abs" style="left:50px;top:20px;${sys(600, 17, '#fff')}">9:41</div>
    <div class="abs" style="left:${(d.w - 125) / 2}px;top:11px;width:125px;height:37px;background:#000;border-radius:19px"></div>
    <div class="abs row" style="right:28px;top:25px;gap:6px;align-items:center">${sym('cellularbars', 13, '#fff')}${sym('wifi', 13, '#fff')}${sym('battery.100', 13, '#fff', 'regular')}</div>`;
}
const home = d => d.bottom ? `<div class="abs" style="left:${(d.w - 134) / 2}px;top:${d.h - 13}px;width:134px;height:5px;border-radius:3px;background:#fff"></div>` : '';
export const ann = (x, y, t, extra) => `<div class="ann abs" style="left:${x}px;top:${y}px;${extra || ''}">${t}</div>`;
export const badge = (x, y, n) => `<div class="badge abs" style="left:${x}px;top:${y}px">${n}</div>`;
export const box = (x, y, w, h, extra) => `<div class="box abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra || ''}"></div>`;

// ================================================================ geometry (PaneLayout, TrackLanes, PlaybackRow)
export const PANE = { bar: 48, play: 36, tabs: 36, seg: 36, row: 44, delSlim: 36, delFull: 44, bodyMin: 240, strip: 80, summary: 77 };
// lane: the caption lane is 24 + 4; ruler: the time ruler decided 2026-12-05 and not built yet, about 16.
export function geo(d, o = {}) {
  const track = (o.lane === false ? 64 : 92) + (o.ruler ? 16 : 0);
  const stageTop = d.top + d.nav, room0 = d.h - stageTop - d.bottom;
  if (o.closed) {
    const stageH = room0 - PANE.play - track - PANE.summary - PANE.strip;
    const playTop = stageTop + stageH, trackTop = playTop + PANE.play, bodyTop = trackTop + track;
    return { stageTop, stageH, playTop, trackTop, track, bodyTop, stripTop: bodyTop + PANE.summary };
  }
  const room = room0 - PANE.play - track - PANE.bar;
  const stageH = Math.floor(Math.max(0, Math.min(0.335 * d.h, room - PANE.bodyMin)));
  const playTop = stageTop + stageH, trackTop = playTop + PANE.play, bodyTop = trackTop + track, barTop = d.h - d.bottom - PANE.bar;
  return { stageTop, stageH, playTop, trackTop, track, bodyTop, barTop, bodyH: barTop - bodyTop };
}

// ---- the take's words: 24 s, five words on screen at most, 18 characters a row (CaptionLook.standard on a 1080 x 1920 take)
export const LINES = [
  [0.4, 2.3, 'I run a small shop', 1], [2.3, 4.2, 'and I roast coffee', 1], [4.2, 6.1, 'five days a week.', 1],
  [6.9, 8.3, 'Every morning', 2], [8.3, 10.0, 'I check the beans', 2], [10.0, 11.4, 'one by one.', 2],
  [12.1, 14.1, 'Good coffee starts', 3], [14.1, 15.8, 'with good beans,', 3], [15.8, 17.4, 'not with a big', 3], [17.4, 18.6, 'machine.', 3],
  [19.3, 21.0, 'Come and try it', 4], [21.0, 22.6, 'this weekend.', 4],
];
const LEN = 24, NOW = 9.0;
const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// ---- the caption in its style (CaptionMetrics, CaptionRenderer): size in pt, the spoken word lit
const stroke = s => `-webkit-text-stroke:${(s * 0.2).toFixed(2)}px #000;paint-order:stroke fill;text-shadow:0 ${s * 0.05}px ${s * 0.12}px rgba(0,0,0,0.45)`;
export function caption(words, lit, style, size) {
  const spans = words.split(' ').map((w, i) => `<span style="color:${i === lit && style !== 'calm' ? C.acc : '#fff'}">${w}</span>`).join(' ');
  const base = `font-family:'Plus Jakarta Sans';font-weight:800;font-size:${size}px;line-height:1.26;white-space:nowrap;`;
  return style === 'banner'
    ? `<span style="${base}display:inline-block;padding:${size * 0.12}px ${size * 0.36}px;border-radius:${size * 0.22}px;background:rgba(0,0,0,0.62)">${spans}</span>`
    : `<span style="${base}display:inline-block;padding:${size * 0.06}px ${size * 0.2}px;${stroke(size)}">${spans}</span>`;
}

// ================================================================ the page's parts
function navBar(d, o) {
  return `<div class="abs" style="left:0;top:${d.top}px;width:${d.w}px;height:44px">
    <div class="abs center" style="left:8px;top:0;width:44px;height:44px">${sym('xmark', 20, C.t1, 'medium')}</div>
    <div class="abs center" style="inset:0"><span style="${ty('bar', C.t1)}">Take 1</span></div>
    ${o.export ? `<div class="abs row center" style="right:16px;top:7px;height:30px;min-width:80px;padding:0 10px;gap:5px;border-radius:${RAD}px;background:#fff">${sym('arrow.down.to.line', 14, C.camBg, 'bold')}<span style="${ty('footnoteBold', C.camBg)}">Export</span></div>` : ''}</div>`;
}
function stage(d, g, o) {
  const w = g.stageH * 9 / 16, size = w * 0.062 * 1.2, pos = 0.06 * g.stageH + 0.93 * (0.88 * g.stageH - size * 1.38);
  return `<div class="abs" style="left:${(d.w - w) / 2}px;top:${g.stageTop}px;width:${w}px;height:${g.stageH}px;background:url(assets/images/speaker.png) center 40%/cover">
    ${o.captions ? `<div class="abs" style="left:0;right:0;top:${pos}px;display:flex;justify-content:center">${caption('I check the beans', 1, 'spotlight', size)}</div>` : ''}</div>`;
}
function playback(d, g, z) {
  return `<div class="abs" style="left:0;top:${g.playTop}px;width:${d.w}px;height:${PANE.play}px;z-index:2">
    <div class="abs" style="left:12px;top:0;height:36px;display:flex;align-items:center;white-space:pre"><span style="${ty('captionStrong', C.t1, 'font-variant-numeric:tabular-nums', z)}">${clock(NOW)}</span><span style="${ty('captionStrong', C.t2, 'font-variant-numeric:tabular-nums', z)}"> / ${clock(LEN)}</span></div>
    <div class="abs center" style="left:${(d.w - 44) / 2}px;top:-4px;width:44px;height:44px">${sym('play.fill', 20, C.t1)}</div>
    <div class="abs center" style="right:12px;top:-4px;width:44px;height:44px">${sym('arrow.up.left.and.arrow.down.right', 18, C.t1)}</div></div>`;
}
function track(d, g, o) {
  const X = s => d.w / 2 + (s - NOW) * 32; let s = ''; const lane = o.lane !== false; const top = lane ? 32 : 4;
  if (lane && o.captions) LINES.forEach(([a, b, t]) => {
    const x = X(a) + 1, w = X(b) - 1 - x; if (x > d.w || x + w < 0) return; const on = a <= NOW && NOW < b; const seen = Math.max(x, 0);
    s += `<div class="abs" style="left:${x}px;top:5px;width:${w}px;height:22px;border-radius:3px;background:${on ? C.acc : C.ctl};overflow:hidden">
      <span class="abs" style="left:${seen - x + 6}px;top:3px;right:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;${ty('captionStrong', on ? C.ink : C.t1)}">${t}</span></div>`;
  });
  for (let i = 0, x = X(0); x < Math.min(d.w, X(LEN)); x += 31.5, i++) if (x > -32)
    s += `<div class="abs" style="left:${x}px;top:${top}px;width:31.5px;height:56px;background:url(assets/images/speaker.png) ${40 + (i % 5) * 4}% ${30 + (i % 3) * 3}%/auto 64px;filter:brightness(${0.92 + (i % 4) * 0.03})"></div>`;
  return `<div class="abs" style="left:0;top:${g.trackTop}px;width:${d.w}px;height:${g.track}px;overflow:hidden">${s}
    <div class="abs" style="left:${d.w / 2 - 2}px;top:0;width:4px;height:${top + 56}px;background:#000"></div><div class="abs" style="left:${d.w / 2 - 1}px;top:0;width:2px;height:${top + 56}px;background:#fff"></div></div>`;
}
function paneBar(d, g, o) {
  return `<div class="abs" style="left:0;top:${g.barTop}px;width:${d.w}px;height:${PANE.bar + d.bottom}px;background:${C.camBg}">
    <div style="height:1px;background:${C.line}"></div>
    <div class="row" style="height:47px;align-items:center;justify-content:space-between;padding:0 3px">
      <div class="center" style="width:44px;height:44px">${o.back ? sym('chevron.left', 22, C.t2) : sym('xmark', 20, C.t2)}</div>
      <span style="${ty('subheadline', C.t1, '', o.z)}">${o.barName || 'Captions'}</span>
      <div class="center" style="width:44px;height:44px">${sym('checkmark', 22, C.acc)}</div></div></div>`;
}

// ---- PaneTabs: names packed left over a hairline, the active one white with a 2 pt line; 36, or the name's height at the accessibility sizes
export function tabs(labels, active, z) {
  const ax = z && z.startsWith('AX'); const h = ax ? Math.round(px('rowBold', z) * 1.26) + 10 : PANE.tabs;
  return `<div style="position:relative;height:${h}px;flex:none;overflow:hidden">
    <div class="row" style="padding:0 16px;gap:20px;height:${h + (ax ? 0 : 4)}px;align-items:flex-end;padding-bottom:4px">${labels.map((l, i) => `
      <div class="col" style="flex:none"><div class="center" style="min-width:44px;height:${ax ? h - 10 : 34}px;padding:0 10px"><span style="${ty('rowBold', i === active ? C.t1 : C.t2, 'white-space:nowrap', z)}">${l}</span></div>
      <div style="height:2px;border-radius:1px;background:${i === active ? C.t1 : 'transparent'}"></div></div>`).join('')}</div>
    <div class="abs" style="left:0;right:0;bottom:0;height:1px;background:${C.line}"></div></div>`;
}
// ---- PaneSegmented: the 30 pt face only; its caller gives it the height it is laid out at
export function segFace(labels, on) {
  return `<div class="row" style="flex:1;height:30px;padding:2px;border-radius:${RAD}px;background:${C.ctl}">${labels.map((l, i) => `
    <div class="center" style="flex:1;height:26px;border-radius:${RADMARK}px;${i === on ? 'background:#fff;box-shadow:0 1px 3px rgba(0,0,0,0.24)' : ''}"><span style="${ty(i === on ? 'footnoteBold' : 'footnoteStrong', i === on ? C.camBg : C.t2)}">${l}</span></div>`).join('')}</div>`;
}
const toggle = `<div class="center" style="width:44px;height:44px"><div style="position:relative;width:40px;height:24px;border-radius:12px;background:${C.acc}"><div class="abs" style="right:2px;top:2px;width:20px;height:20px;border-radius:10px;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,0.3)"></div></div></div>`;
const toggleOff = toggle.replace(C.acc, 'rgba(255,255,255,0.2)').replace('right:2px', 'left:2px');

// ---- buttons: EditButtonStyle .small (30 drawn) and the line editor's Delete line (36 drawn)
const textBtn = (label, icon) => `<div class="row center" style="min-height:44px;padding:0 10px;gap:5px;flex:none">${sym(icon, 14, C.acc)}<span style="${ty('footnoteStrong', C.acc, 'white-space:nowrap')}">${label}</span></div>`;
// slim: .edit(.destructive, size: .small), 30 drawn, hugging its words, centred, 6 above the bar (a 36 band), 44 to the touch.
// full: LineEditorBody's deleteButton across the pane, 36 drawn in a 44 band.
export function del(kind, z) {
  if (z === 'AX5') return `<div id="del" style="flex:none;padding:3px 16px"><div class="row center" style="height:50px;gap:10px;border:1px solid ${C.rec};border-radius:${RAD}px">${sym('trash', 29, C.rec)}<span style="${ty('footnoteStrong', C.rec, 'white-space:nowrap', 'AX2')}">Delete captions</span></div></div>`;
  if (kind === 'full') return `<div id="del" style="flex:none;height:44px;padding:4px 16px"><div class="row center" style="height:36px;gap:6px;border:1px solid ${C.rec};border-radius:${RAD}px">${sym('trash', 15, C.rec)}<span style="${ty('rowBold', C.rec)}">Delete captions</span></div></div>`;
  return `<div id="del" class="row" style="flex:none;height:36px;justify-content:center;align-items:flex-start"><div class="row center" style="height:30px;padding:0 10px;gap:5px;border:1px solid ${C.rec};border-radius:${RAD}px">${sym('trash', 14, C.rec)}<span style="${ty('footnoteStrong', C.rec, 'white-space:nowrap')}">Delete captions</span></div></div>`;
}

// ---- ListeningBand: the control face, waveform, title and percent, the 2 pt rail, the privacy line
export function band(progress) {
  return `<div class="col" id="band" style="padding:12px;gap:6px;border-radius:${RAD}px;background:${C.ctl}">
    <div class="row" style="gap:8px;align-items:center">${sym('waveform', 16, C.acc)}<span style="${ty('footnoteStrong', C.t1)}">Listening to your take</span><span style="margin-left:auto;${ty('captionMedium', C.t2, 'font-variant-numeric:tabular-nums')}">${progress}%</span></div>
    <div style="height:2px;border-radius:1px;background:${C.line}"><div style="height:2px;width:${progress}%;border-radius:1px;background:${C.acc}"></div></div>
    <span style="${ty('captionMedium', C.t2)}">On this iPhone. Your voice never leaves it.</span></div>`;
}

// ---- StyleStrip: the three tiles, 72 x 48, the name under each (the swatch fits its tile by the long-word rule, about 12.5 pt)
const STYLES = [['spotlight', 'Spotlight'], ['banner', 'Banner'], ['calm', 'Calm']];
const tile = (s, on) => `<div class="center" style="position:relative;width:72px;height:48px;border-radius:4px;background:${C.ctl};overflow:hidden;flex:none">${caption('say hello', 1, s, s === 'banner' ? 11.5 : 12.5)}${on ? `<div class="abs" style="inset:0;border:2px solid ${C.acc};border-radius:4px"></div>` : ''}</div>`;
export function styleTiles(z) {
  if (z && z.startsWith('AX')) return `<div class="col" style="gap:8px">${STYLES.map(([s, n], i) => `<div class="row" style="gap:16px;align-items:center;min-height:56px">${tile(s, i === 0)}<span style="${ty(i ? 'footnote' : 'footnoteStrong', i ? C.t2 : C.t1, '', z)}">${n}</span></div>`).join('')}</div>`;
  return `<div class="row" style="gap:8px">${STYLES.map(([s, n], i) => `<div class="col" style="gap:6px;align-items:center">${tile(s, i === 0)}<span style="${ty(i ? 'footnote' : 'footnoteStrong', i ? C.t2 : C.t1)}">${n}</span></div>`).join('')}</div>`;
}
const styleTab = o => `<div class="col" style="padding:${o.listening ? 8 : 12}px 16px ${o.listening ? 4 : 12}px;gap:8px">${o.listening ? band(o.listening) : ''}${styleTiles(o.z)}</div>`;

// ---- sliders: PaneSlider as built (65 high: the name row, 4, the 44 rail with its end words), and the proposed row form (44)
function rail(f, stops, mark, w) {
  const at = v => `calc(9px + (100% - 18px) * ${v})`;
  return `<div style="position:relative;flex:1;height:44px"><div class="abs" style="left:0;right:0;top:21px;height:2px;border-radius:1px;background:rgba(255,255,255,0.2)"></div>
    <div class="abs" style="left:0;width:${at(f)};top:21px;height:2px;border-radius:1px;background:${C.acc}"></div>
    ${stops ? Array.from({ length: stops }, (_, i) => `<div class="abs" style="left:calc(${at(i / (stops - 1))} - 1.5px);top:20.5px;width:3px;height:3px;border-radius:2px;background:${C.t2}"></div>`).join('') : ''}
    ${mark === undefined ? '' : `<div class="abs" style="left:calc(${at(mark)} - 1px);top:17px;width:2px;height:10px;border-radius:1px;background:${C.t2}"></div>`}
    <div class="abs" style="left:calc(${at(f)} - 9px);top:13px;width:18px;height:18px;border-radius:9px;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,0.3)"></div></div>`;
}
const SL = [['Words on screen', '5 words', 4 / 7, 8, undefined, '1 word', '2 lines'], ['Size', 'Medium', 0.35 / 0.75, 0, 0.35 / 0.75, 'Smaller', 'Larger'], ['Position', '93%', 0.93, 0, undefined, 'Higher', 'Lower']];
const builtSliders = () => `<div class="col" style="gap:12px;padding:12px 16px 0">${SL.map(([n, v, f, st, mk, lo, hi]) => `<div class="col" style="gap:4px">
  <div class="row" style="justify-content:space-between"><span style="${ty('footnoteStrong', C.t1)}">${n}</span><span style="${ty('footnoteStrong', C.t2)}">${v}</span></div>
  <div class="row" style="gap:8px;align-items:center"><span style="${ty('captionMedium', C.t2)}">${lo}</span>${rail(f, st, mk)}<span style="${ty('captionMedium', C.t2)}">${hi}</span></div></div>`).join('')}</div>`;
const rowSliders = () => `<div class="col" style="padding:0 16px">${SL.map(([n, v, f, st, mk]) => `<div class="row" style="height:44px;align-items:center;gap:12px">
  <span style="width:106px;flex:none;${ty('footnoteStrong', C.t1, 'white-space:nowrap')}">${n}</span>${rail(f, st, mk)}<span style="width:68px;flex:none;text-align:right;${ty('footnoteStrong', C.t2, 'font-variant-numeric:tabular-nums')}">${v}</span></div>`).join('')}</div>`;

// ---- Customize's Text and Color
const FONTS = [['Studio', "'Plus Jakarta Sans'"], ['Soft', "'Nunito'"], ['Poster', "'Bricolage Grotesque'"]];
const fontTiles = h => `<div class="row" style="flex:1;gap:8px">${FONTS.map(([n, f], i) => `<div class="center" style="position:relative;flex:1;height:${h}px;border-radius:${RAD}px;background:${C.ctl}"><span style="font-family:${f};font-weight:800;font-size:16px;color:${i ? C.t2 : C.t1}">${n}</span>${i ? '' : `<div class="abs" style="inset:0;border:2px solid ${C.acc};border-radius:${RAD}px"></div>`}</div>`).join('')}</div>`;
const nameCol = n => `<span style="width:66px;flex:none;${ty('footnoteStrong', C.t1, 'white-space:nowrap')}">${n}</span>`;
const textRows = () => `<div class="col" style="padding:0 16px">
  <div class="row" style="height:44px;align-items:center;gap:12px">${nameCol('Font')}${fontTiles(36)}</div>
  <div class="row" style="height:44px;align-items:center;gap:12px">${nameCol('Thickness')}${segFace(['Thin', 'Thick', 'Bold'], 2)}</div>
  <div class="row" style="height:44px;align-items:center;justify-content:space-between">${nameCol('All caps')}${toggleOff}</div></div>`;
export const HIGH = [['Saffron', '#F0B449'], ['Yellow', '#FFE14D'], ['Orange', '#FF8A3D'], ['Red', '#EF4444'], ['Pink', '#FF5FA2'], ['Purple', '#A78BFA'], ['Sky', '#4FC3F7'], ['Green', '#5BD75B'], ['Lime', '#C6F432'], ['White', '#FFFFFF']];
const colorRows = () => `<div class="col" style="padding:8px 16px 0;gap:4px"><div class="row" style="justify-content:space-between"><span style="${ty('footnoteStrong', C.t1)}">Highlight the spoken word</span><span style="${ty('footnoteStrong', C.t2)}">Saffron</span></div>
  <div style="display:grid;grid-template-columns:repeat(5,1fr)">${HIGH.map(([n, h], i) => `<div class="center" style="height:44px;position:relative"><div style="width:28px;height:28px;border-radius:14px;background:${h};box-shadow:inset 0 0 0 1px ${C.line}"></div>${i ? '' : '<div class="abs" style="width:36px;height:36px;border-radius:18px;border:2px solid #fff"></div>'}</div>`).join('')}</div></div>`;

// ---- Lines: the count (in the list, so it scrolls away), the sentence headers, the rows with their pencils
const lineRow = ([a, b, t], on) => `<div class="row" ${on ? 'id="now"' : ''} style="position:relative;min-height:44px;align-items:center;border-radius:${RAD}px;${on ? 'background:' + C.ctl : ''}">
  ${on ? `<div class="abs" style="left:4px;top:8px;bottom:8px;width:2px;border-radius:1px;background:${C.acc}"></div>` : ''}
  <div class="row" style="flex:1;padding:8px 0 8px 12px;gap:8px;align-items:baseline"><span style="width:40px;flex:none;${ty('captionStrong', on ? C.acc : C.t2, 'font-variant-numeric:tabular-nums')}">${clock(a)}</span><span style="${ty('row', C.t1)}">${t}</span></div>
  <div class="center" style="width:44px;height:44px;flex:none">${sym('pencil', 16, C.t2)}</div></div>`;
export function lineList() {
  let s = '', last = 0;
  for (const l of LINES) { if (l[3] !== last) { last = l[3]; s += `<div style="padding:12px 0 4px"><span style="${ty('captionStrong', C.t2)}">SENTENCE ${last}</span></div>`; } s += lineRow(l, l[0] <= NOW && NOW < l[1]); }
  return s;
}
const count = n => `<span style="${ty('captionMedium', C.t2)}">${n}</span>`;
const linesTab = o => o.listening
  ? `<div class="col" style="padding:8px 16px 4px;gap:8px">${band(o.listening)}<span style="${ty('footnote', C.t2)}">Your lines show here when it's done.</span></div>`
  : `<div class="col" style="padding:12px 16px 12px"><div>${count('12 lines')}</div>${lineList()}</div>`;


// ================================================================ the page with the proposed pane
// o: { d, tab: 0 Style | 1 Customize | 2 Lines, part: 0 Text | 1 Layout | 2 Color, listening, del: 'slim'|'full', sliders: 'rows'|'built', z, ruler, overlay }
const scroller = (inner, o) => `<div id="tabbody" data-name="${o.name || ''}" style="position:relative;flex:1;min-height:0;overflow:hidden"><div id="scroll" ${o.center ? 'data-center="1"' : ''}>${inner}</div></div>`;
export function page(o) {
  const d = o.d || BIG, kind = o.del || 'slim', g = geo(d, { ruler: o.ruler });
  const seg = o.tab === 1 ? `<div class="row" id="seg" style="flex:none;height:${PANE.seg}px;padding:5px 16px 1px">${segFace(['Text', 'Layout', 'Color'], o.part)}</div>` : '';
  const inner = o.tab === 0 ? styleTab(o) : o.tab === 2 ? linesTab(o) : o.part === 0 ? textRows() : o.part === 2 ? colorRows() : o.sliders === 'built' ? builtSliders() : rowSliders();
  const ruled = o.tab === 2 && !o.listening;
  return `<div class="phone" style="width:${d.w}px;height:${d.h}px">${statusBar(d)}${navBar(d, {})}${stage(d, g, { captions: !o.listening })}${playback(d, g, o.z)}${track(d, g, { captions: !o.listening })}
  <div class="col" id="body" style="position:absolute;left:0;top:${g.bodyTop}px;width:${d.w}px;height:${g.bodyH}px;background:${C.camBg};overflow:hidden">
    ${tabs(['Style', 'Customize', 'Lines'], o.tab, o.z)}${seg}${scroller(inner, { center: ruled })}
    <div style="position:relative;flex:none;${ruled ? `padding-top:${kind === 'full' ? 0 : 6}px` : ''}">${ruled ? `<div class="abs" style="left:0;right:0;top:0;height:1px;background:${C.line}"></div>` : ''}${del(kind, o.z)}</div></div>
  ${paneBar(d, g, o)}${home(d)}${o.overlay || ''}</div>`;
}

// ================================================================ today's pane, redrawn from the code
const rowButton = (s, label, value) => `<div class="row" style="height:44px;flex:none;padding:0 12px;gap:10px;align-items:center;border-radius:${RAD}px;background:${C.ctl}"><div class="center" style="width:20px">${sym(s, 16, C.t1)}</div><span style="flex:1;${ty('rowBold', C.t1)}">${label}</span>${value ? `<span style="${ty('captionMedium', C.t2)}">${value}</span>` : ''}${sym('chevron.right', 14, C.t2)}</div>`;
export function today(o) {
  const d = o.d || BIG, g = geo(d, {}); let body;
  if (o.state === 'customize') body = tabs(['Text', 'Layout', 'Color'], 1) + scroller(builtSliders(), {});
  else if (o.state === 'lines') body = `<div style="flex:none;padding:12px 16px 8px">${count('12 lines')}</div>` + scroller(`<div class="col" style="padding:0 16px 12px">${lineList()}</div>`, { center: true });
  else body = scroller(`<div class="row" style="min-height:60px;padding:8px 16px 0;gap:12px;align-items:center"><div class="col" style="flex:1;gap:4px"><span style="${ty('rowBold', C.t1)}">Captions on this take</span><span style="${ty('caption', C.t2)}">They show on the take and go into what you export.</span></div>${toggle}</div>
    <div style="height:1px;background:${C.line}"></div>
    <div class="col" style="padding:12px 16px 0;gap:6px;margin-bottom:12px"><span style="${ty('caption', C.t2, 'letter-spacing:0.6px')}">STYLE</span>${styleTiles()}</div>
    <div class="col" style="padding:0 16px 12px;gap:8px">${rowButton('slider.horizontal.3', 'Customize')}${rowButton('list.bullet', 'Lines', '12 lines')}</div>`, {});
  return `<div class="phone" style="width:${d.w}px;height:${d.h}px">${statusBar(d)}${navBar(d, {})}${stage(d, g, { captions: true })}${playback(d, g)}${track(d, g, { captions: true })}
  <div class="col" style="position:absolute;left:0;top:${g.bodyTop}px;width:${d.w}px;height:${g.bodyH}px;background:${C.camBg};overflow:hidden">${body}</div>
  ${paneBar(d, g, { back: !!o.state, barName: o.state === 'customize' ? 'Customize' : o.state === 'lines' ? 'Lines' : 'Captions' })}${home(d)}</div>`;
}

// ================================================================ the Edit page after Delete captions: the pane closed, the lane gone, the notice in the summary's place
export function deleted(o = {}) {
  const d = o.d || BIG, g = geo(d, { closed: true, lane: false });
  const tools = [['Trim', 'scissors'], ['Captions', 'captions.bubble'], ['Cover', 'photo'], ['Frame', 'crop'], ['B-Roll', 'photo.on.rectangle.angled']];
  return `<div class="phone" style="width:${d.w}px;height:${d.h}px">${statusBar(d)}${navBar(d, { export: true })}${stage(d, g, {})}${playback(d, g)}${track(d, g, { lane: false })}
  <div class="row" style="position:absolute;left:0;top:${g.bodyTop}px;width:${d.w}px;height:${PANE.summary}px;padding:0 16px;align-items:center"><span style="${ty('footnoteStrong', C.t1)}">Captions deleted.</span>${textBtn('Undo', 'arrow.uturn.backward')}</div>
  <div class="row" style="position:absolute;left:0;top:${g.stripTop}px;width:${d.w}px;height:${PANE.strip + d.bottom}px;background:${C.camBg};padding:12px 15px 0">${tools.map(([l, s]) => `
    <div class="col center" style="width:64px;height:56px;gap:5px"><div class="center" style="height:24px">${sym(s, 22, C.t2, 'regular')}</div><div style="${ty('footnote', C.t2, 'white-space:nowrap')}">${l}</div></div>`).join('')}</div>${home(d)}${o.overlay || ''}</div>`;
}

// ---- contrast (WCAG 2.x), alpha composited in sRGB
const lin = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const Lm = rgb => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
export const over = (top, a, bottom) => top.map((v, i) => v * a + bottom[i] * (1 - a));
export const ratio = (a, b) => { const x = Lm(a), y = Lm(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
export const rgb = hex => { const n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };

// ================================================================ v2, 2026-12-05 (afternoon): five tabs, the bottom slot, the notice row
// Lines, Style, Text, Layout, Color; Customize and its segmented control go. The slot under the tabs holds Delete or, while a listen
// runs, the one-line listening band; both faces are 30 drawn in a 36 band. A notice is a row of its own between the body and the bar.
export const TABS5 = ['Lines', 'Style', 'Text', 'Layout', 'Color'];
export const V2 = { gap: 8, slot: 36, notice: 48 };

// PaneTabs with a spacing parameter (Captions passes 8) and a scroll offset; a 24 pt fade at an edge with tabs past it.
export function tabs5(active, z, o = {}) {
  const ax = z && z.startsWith('AX'); const h = ax ? Math.round(px('rowBold', z) * 1.26) + 10 : PANE.tabs; const gap = o.gap ?? V2.gap;
  const fade = side => `<div class="abs" style="${side}:0;top:0;bottom:1px;width:24px;z-index:3;background:linear-gradient(to ${side === 'right' ? 'left' : 'right'},${C.camBg},rgba(26,26,26,0))"></div>`;
  return `<div id="tabs" style="position:relative;height:${h}px;flex:none;overflow:hidden">
    <div class="row" id="tabrow" style="position:absolute;left:${-(o.offset || 0)}px;top:0;padding:0 16px;gap:${gap}px;height:${h + (ax ? 0 : 4)}px;align-items:flex-end;padding-bottom:4px">${TABS5.map((l, i) => `
      <div class="col" style="flex:none"><div class="center" style="min-width:44px;height:${ax ? h - 10 : 34}px;padding:0 10px"><span style="${ty('rowBold', i === active ? C.t1 : C.t2, 'white-space:nowrap', z)}">${l}</span></div>
      <div style="height:2px;border-radius:1px;background:${i === active ? C.t1 : 'transparent'}"></div></div>`).join('')}</div>
    ${o.fadeL ? fade('left') : ''}${o.fadeR ? fade('right') : ''}
    <div class="abs" style="left:0;right:0;bottom:0;height:1px;background:${C.line}"></div></div>`;
}

// Delete, the small destructive button; words "Delete", trash; at the accessibility sizes the words stop at AX2 and it spans the width.
export function del2(z) {
  if (z && z.startsWith('AX')) return `<div class="row center" style="height:50px;margin:0 16px;gap:10px;border:1px solid ${C.rec};border-radius:${RAD}px">${sym('trash', 29, C.rec)}<span style="${ty('footnoteStrong', C.rec, 'white-space:nowrap', 'AX2')}">Delete</span></div>`;
  return `<div class="row" style="justify-content:center"><div class="row center" style="height:30px;padding:0 12px;gap:5px;border:1px solid ${C.rec};border-radius:${RAD}px">${sym('trash', 14, C.rec)}<span style="${ty('footnoteStrong', C.rec, 'white-space:nowrap')}">Delete</span></div></div>`;
}
// The listening band in one line: the control face, waveform, title, percent at the right, the 2 pt progress rail along its bottom edge.
// At the accessibility sizes its words stop at AX2 like Delete's, and the title may take two lines.
export function slotBand(progress, z, w) {
  const ax = z && z.startsWith('AX'); const tz = ax ? 'AX2' : undefined;
  return `<div class="row" style="position:relative;min-height:${ax ? 50 : 30}px;margin:0 16px;padding:${ax ? '6px 12px 8px' : '0 10px'};gap:8px;align-items:center;border-radius:${RAD}px;background:${C.ctl};overflow:hidden">
    ${sym('waveform', ax ? 29 : 14, C.acc)}<span style="flex:1;min-width:0;${ty('footnoteStrong', C.t1, '', tz)}">Listening to your take</span><span style="flex:none;${ty('captionMedium', C.t2, 'font-variant-numeric:tabular-nums', tz)}">${progress}%</span>
    <div class="abs" style="left:0;right:0;bottom:0;height:2px;background:${C.line}"><div style="height:2px;width:${progress}%;background:${C.acc}"></div></div></div>`;
}
// The slot: a 36 band at Large (the 30 face, 6 under it); in Lines over a list, a hairline and 6 more above. Both faces are laid out and the
// hidden one keeps its height, so the slot is the taller of the two at every size and never jumps when they swap.
export function slot(o, z) {
  const ax = z && z.startsWith('AX');
  const face = o.listening ? slotBand(o.listening, z) : del2(z);
  const ghost = o.listening ? del2(z) : slotBand(42, z);
  return `<div id="slot" style="position:relative;flex:none;${o.hair ? 'padding-top:6px' : ''}">${o.hair ? `<div class="abs" style="left:0;right:0;top:0;height:1px;background:${C.line}"></div>` : ''}
    <div style="display:grid;padding-bottom:${ax ? 3 : 6}px"><div style="grid-area:1/1;visibility:hidden">${ghost}</div><div style="grid-area:1/1;align-self:end">${face}</div></div></div>`;
}
// The notice as a row of its own: 4 above, NoticeRow's 40 face (camControl, radiusMark, 14 inside, 16 from the sides), 4 under.
export function noticeRow2(text, z) {
  const ax = z && z.startsWith('AX');
  return `<div id="notice" style="flex:none;padding:4px 16px;background:${C.camBg}"><div class="${ax ? 'col' : 'row'}" style="min-height:40px;padding:${ax ? '8px 14px' : '0 14px'};align-items:${ax ? 'flex-start' : 'center'};border-radius:${RADMARK}px;background:${C.ctl}">
    <span style="${ty('footnoteStrong', C.t1, '', z)}">${text}</span><div class="row center" style="min-height:40px;padding:0 10px;gap:5px">${sym('arrow.uturn.backward', 14, C.acc)}<span style="${ty('footnoteStrong', C.acc, 'white-space:nowrap', z)}">Undo</span></div></div></div>`;
}

// The permission card and the other cards: ListeningBand as built, at the top of Lines.
export function card(kind) {
  const K = {
    notAsked: ['Captions can be timed by your voice', 'Sayfie listens on this iPhone. Your voice never leaves it.', 'Allow speech recognition'],
    estimated: ['Timed by estimate', 'Speech recognition is off for Sayfie. Your lines are timed by estimate.', 'Open Settings'],
  }[kind];
  return `<div class="col" id="card" style="padding:12px;gap:6px;border-radius:${RAD}px;background:${C.ctl}">
    <div class="row" style="gap:8px;align-items:center">${sym('waveform', 16, C.acc)}<span style="${ty('footnoteStrong', C.t1)}">${K[0]}</span></div>
    <span style="${ty('captionMedium', C.t2)}">${K[1]}</span>
    <div class="row" style="height:30px;align-items:center;padding:0 10px;margin-left:-10px"><span style="${ty('footnoteStrong', C.acc)}">${K[2]}</span></div></div>`;
}

// Lines rows at any size: the time column grows with the type at the accessibility sizes.
const lineRow2 = ([a, b, t], on, z) => `<div class="row" ${on ? 'id="now"' : ''} style="position:relative;min-height:44px;align-items:center;border-radius:${RAD}px;${on ? 'background:' + C.ctl : ''}">
  ${on ? `<div class="abs" style="left:4px;top:8px;bottom:8px;width:2px;border-radius:1px;background:${C.acc}"></div>` : ''}
  <div class="row" style="flex:1;padding:8px 0 8px 12px;gap:8px;align-items:baseline"><span style="min-width:40px;flex:none;${ty('captionStrong', on ? C.acc : C.t2, 'font-variant-numeric:tabular-nums', z)}">${clock(a)}</span><span style="${ty('row', C.t1, '', z)}">${t}</span></div>
  <div class="center" style="width:44px;height:44px;flex:none">${sym('pencil', 16, C.t2)}</div></div>`;
function lineList2(z) {
  let s = '', last = 0;
  for (const l of LINES) { if (l[3] !== last) { last = l[3]; s += `<div style="padding:12px 0 4px"><span style="${ty('captionStrong', C.t2, '', z)}">SENTENCE ${last}</span></div>`; } s += lineRow2(l, l[0] <= NOW && NOW < l[1], z); }
  return s;
}
const countRow = z => `<div class="row" style="padding:4px 0;min-height:${z ? 0 : 24}px;align-items:center"><span style="${ty('captionMedium', C.t2, '', z)}">12 lines</span></div>`;
function linesTab2(o) {
  if (o.first) return `<div class="col center" style="height:${o.room}px;padding:0 32px"><span style="text-align:center;${ty('footnote', C.t2, '', o.z)}">Your lines show here when it's done.</span></div>`;
  return `<div class="col" style="padding:${o.card ? 8 : 4}px 16px 12px">${o.card ? `<div style="padding-bottom:8px">${card(o.card)}</div>` : ''}${countRow(o.z)}${lineList2(o.z)}</div>`;
}
const styleTab2 = z => `<div class="col" style="padding:12px 16px">${styleTiles(z)}</div>`;
const colorRows2 = z => z ? `<div class="col" style="padding:8px 16px 0;gap:8px"><span style="${ty('footnoteStrong', C.t1, '', z)}">Highlight the spoken word</span><span style="${ty('footnoteStrong', C.t2, '', z)}">Saffron</span>
  <div style="display:grid;grid-template-columns:repeat(5,1fr)">${HIGH.map(([n, h], i) => `<div class="center" style="height:44px;position:relative"><div style="width:28px;height:28px;border-radius:14px;background:${h};box-shadow:inset 0 0 0 1px ${C.line}"></div>${i ? '' : '<div class="abs" style="width:36px;height:36px;border-radius:18px;border:2px solid #fff"></div>'}</div>`).join('')}</div></div>` : colorRows();

// o: { d, tab: 0 Lines | 1 Style | 2 Text | 3 Layout | 4 Color, listening: percent, first: no lines yet, card: 'notAsked'|'estimated',
//      notice: text, noticeMode: 'push' (new) | 'cover' (built), z, tabOffset, fadeL, fadeR, ruler, overlay, crop }
export function page2(o) {
  const d = o.d || BIG, g = geo(d, { ruler: o.ruler }), z = o.z;
  const linesWithRows = o.tab === 0 && !o.first;
  const push = o.notice && o.noticeMode !== 'cover';
  const tabsH = z && z.startsWith('AX') ? Math.round(px('rowBold', z) * 1.26) + 10 : PANE.tabs;
  const room = g.bodyH - tabsH - V2.slot - (push ? V2.notice : 0);
  const inner = o.tab === 0 ? linesTab2({ ...o, room }) : o.tab === 1 ? styleTab2(z) : o.tab === 2 ? `<div style="padding-top:4px">${textRows()}</div>` : o.tab === 3 ? `<div style="padding-top:4px">${rowSliders()}</div>` : colorRows2(z);
  const center = linesWithRows && !o.card;
  const covered = o.notice && o.noticeMode === 'cover' ? `<div class="abs" style="left:0;right:0;bottom:0;padding:8px 0;background:${C.camBg};z-index:4">${noticeRow2(o.notice).replace('padding:4px 16px', 'padding:0 16px')}</div>` : '';
  return `<div class="phone" style="width:${d.w}px;height:${d.h}px">${statusBar(d)}${navBar(d, {})}${stage(d, g, { captions: !o.first })}${playback(d, g, z)}${track(d, g, { captions: !o.first })}
  <div class="col" id="body" style="position:absolute;left:0;top:${g.bodyTop}px;width:${d.w}px;height:${g.bodyH}px;background:${C.camBg};overflow:hidden">
    ${tabs5(o.tab, z, { offset: o.tabOffset, fadeL: o.fadeL, fadeR: o.fadeR })}
    <div id="tabbody" style="position:relative;flex:1;min-height:0;overflow:hidden"><div id="scroll" ${center ? 'data-center="1"' : ''}>${inner}</div></div>
    ${slot({ listening: o.listening, hair: linesWithRows }, z)}${push ? noticeRow2(o.notice, z) : ''}${covered}</div>
  ${paneBar(d, g, { z })}${home(d)}${o.overlay || ''}</div>`;
}

// ================================================================ v3, 2026-12-05 (evening): the ring in Lines, the trash by the tabs
// The slot under the tabs goes. Delete is a trash icon at the right end of the tab row, in a fixed 44 column the tabs never scroll under.
// While a listen runs: Lines shows a 64 ring with the percent and "Generating captions…" in the middle of its content; the other four
// tabs show a 20 ring in the trash's place; on Lines that corner is empty. The notice row (v2) stays.
export const XR = { w: 414, h: 896, top: 48, nav: 44, bottom: 34, notch: true };
// gap: spacing between tabs (v2 passed 8; v3 proposes 4, measured in screens.mjs). col: the trash column, 44 target + 3 to the edge,
// as the bar's ✓. trail: the tab row's inset before the column. ring: the big ring; mini: the small ring.
export const V3 = { gap: 4, gapV2: 8, col: 47, edge: 3, trail: 4, glyph: 18, ring: 64, ringStroke: 4, ringGap: 12, mini: 20, miniStroke: 2.5 };
const ax = z => !!z && z.startsWith('AX');
export const tabsHeight = z => ax(z) ? Math.round(px('rowBold', z) * 1.26) + 10 : PANE.tabs;

// A ring as SVG: the track in camControl, the fill in accent from 12 o'clock, round caps.
export function ringSvg(size, stroke, progress) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, f = c * Math.max(0, Math.min(1, progress / 100));
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="display:block">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${C.ctl}" stroke-width="${stroke}"/>
    ${progress > 0 ? `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${C.acc}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${f.toFixed(2)} ${c.toFixed(2)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>` : ''}</svg>`;
}
// The big ring with the percent inside (subheadline, tabular, capped at xxLarge so "100%" stays inside) and the words under it.
export function ringBig(progress, z) {
  const pz = ax(z) || z === 'xxxL' ? 'xxL' : z;
  return `<div class="col" id="ring" style="align-items:center;gap:${V3.ringGap}px">
    <div style="position:relative;width:${V3.ring}px;height:${V3.ring}px">${ringSvg(V3.ring, V3.ringStroke, progress)}
      <div class="abs center" style="inset:0"><span style="${ty('subheadline', C.t1, 'font-variant-numeric:tabular-nums', pz)}">${progress}%</span></div></div>
    <span style="text-align:center;${ty('footnote', C.t2, '', z)}">Generating captions…</span></div>`;
}
// The trash: 18 semibold camText2, centered in its 44 x 44 target. o.target draws the target for the sizes board.
const trashIcon = (color = C.t2) => sym('trash', V3.glyph, color);

// The tab row: the tabs in a clip that ends at the trash column (they scroll inside it), the column at the right, the hairline under both.
// corner: 'trash' | 'ring' (the small ring, while listening, not on Lines) | 'empty' (Lines while listening). scrollTo: the tab to bring in.
export function tabs3(active, z, o = {}) {
  const h = tabsHeight(z), gap = o.gap ?? V3.gap, nameH = ax(z) ? h - 10 : 34;
  const fade = side => `<div class="abs fade${side === 'left' ? 'L' : 'R'}" style="${side}:0;top:0;bottom:1px;width:24px;z-index:3;display:none;background:linear-gradient(to ${side === 'right' ? 'left' : 'right'},${C.camBg},rgba(26,26,26,0))"></div>`;
  const corner = o.corner === 'ring' ? `<div id="minirng">${ringSvg(V3.mini, V3.miniStroke, o.progress || 0)}</div>` : o.corner === 'empty' ? '' : trashIcon();
  const cy = ax(z) ? 4 + nameH / 2 : 18;
  return `<div id="tabs" style="position:relative;height:${h}px;flex:none">
    <div class="tabclip abs" ${o.scrollTo !== undefined ? `data-scrollto="${o.scrollTo}"` : ''} style="left:0;top:0;bottom:0;right:${V3.col}px;overflow:hidden">
      <div class="row tabrow" style="position:absolute;left:0;top:0;padding:0 ${V3.trail}px 0 16px;gap:${gap}px;height:${h + (ax(z) ? 0 : 4)}px;align-items:flex-end;padding-bottom:4px">${TABS5.map((l, i) => `
        <div class="col" style="flex:none"><div class="center" style="min-width:44px;height:${nameH}px;padding:0 10px"><span style="${ty('rowBold', i === active ? C.t1 : C.t2, 'white-space:nowrap', z)}">${l}</span></div>
        <div style="height:2px;border-radius:1px;background:${i === active ? C.t1 : 'transparent'}"></div></div>`).join('')}</div>
      ${fade('left')}${fade('right')}</div>
    <div class="abs center" id="corner" style="right:${V3.edge}px;top:${cy - 22}px;width:44px;height:44px;z-index:4">${corner}
      ${o.target ? `<div class="abs" style="inset:0;border:1px dashed ${C.ann}"></div>` : ''}</div>
    <div class="abs" style="left:0;right:0;bottom:0;height:1px;background:${C.line}"></div></div>`;
}

const colorRows3 = z => ax(z) ? colorRows2(z) : `<div class="col" style="padding:8px 16px 0;gap:4px"><div class="row" style="justify-content:space-between;gap:8px"><span style="${ty('footnoteStrong', C.t1, '', z)}">Highlight the spoken word</span><span style="${ty('footnoteStrong', C.t2, '', z)}">Saffron</span></div>
  <div style="display:grid;grid-template-columns:repeat(5,1fr)">${HIGH.map(([n, h], i) => `<div class="center" style="height:44px;position:relative"><div style="width:28px;height:28px;border-radius:14px;background:${h};box-shadow:inset 0 0 0 1px ${C.line}"></div>${i ? '' : '<div class="abs" style="width:36px;height:36px;border-radius:18px;border:2px solid #fff"></div>'}</div>`).join('')}</div></div>`;

// o: { d, tab: 0 Lines | 1 Style | 2 Text | 3 Layout | 4 Color, listening: percent (the ring shows), card: 'notAsked'|'estimated',
//      notice: text, z, gap, scrollTo, overlay }
export function page3(o) {
  const d = o.d || XR, g = geo(d, { ruler: o.ruler }), z = o.z;
  const room = g.bodyH - tabsHeight(z) - (o.notice ? V2.notice : 0);
  const lines = o.listening !== undefined
    ? `<div class="col center" style="height:${room}px;padding:0 32px">${ringBig(o.listening, z)}</div>`
    : `<div class="col" style="padding:${o.card ? 8 : 4}px 16px 12px">${o.card ? `<div style="padding-bottom:8px">${card(o.card)}</div>` : ''}${countRow(z)}${lineList2(z)}</div>`;
  const inner = o.tab === 0 ? lines : o.tab === 1 ? styleTab2(z) : o.tab === 2 ? `<div style="padding-top:4px">${textRows()}</div>` : o.tab === 3 ? `<div style="padding-top:4px">${rowSliders()}</div>` : colorRows3(z);
  const corner = o.listening === undefined ? 'trash' : o.tab === 0 ? 'empty' : 'ring';
  const center = o.tab === 0 && o.listening === undefined && !o.card;
  const capt = o.listening === undefined;
  return `<div class="phone" style="width:${d.w}px;height:${d.h}px">${statusBar(d)}${navBar(d, {})}${stage(d, g, { captions: capt })}${playback(d, g, z)}${track(d, g, { captions: capt })}
  <div class="col" id="body" style="position:absolute;left:0;top:${g.bodyTop}px;width:${d.w}px;height:${g.bodyH}px;background:${C.camBg};overflow:hidden">
    ${tabs3(o.tab, z, { gap: o.gap, corner, progress: o.listening, scrollTo: o.scrollTo ?? o.tab })}
    <div id="tabbody" style="position:relative;flex:1;min-height:0;overflow:hidden"><div id="scroll" ${center ? 'data-center="1"' : ''}>${inner}</div></div>
    ${o.notice ? noticeRow2(o.notice, z) : ''}</div>
  ${paneBar(d, g, { z })}${home(d)}${o.overlay || ''}</div>`;
}
