// dock.mjs - the one-row Listen dock (founder, 2026-12-17): [replay] [previous] [PLAY disc] [next] [speed menu], then the script scrubber.
// Every size here is in spec.md section 3. cap: the dock's own Dynamic Type stops at xxLarge (spec 6), so its numbers come from M.cap.
import { W, H, C, ty, sym, spinner, btn } from './lib.mjs';

const JK = "'Plus Jakarta Sans'";
export const M = {
  L: { pad: 12, row: 48, icon: 20, disc: 48, glyph: 20, gap: 20, tgt: 44, speedPx: 15, chev: 11, timePx: 13, spPad: 12, scrub: 44, track: 4, trackDrag: 6, thumb: 12 },
  // xxLarge: body 17 -> 21 (x1.235), subheadline 15 -> 19, footnote 13 -> 17; the gap closes to 12 so 375 pt phones still fit
  cap: { pad: 12, row: 56, icon: 24, disc: 56, glyph: 24, gap: 12, tgt: 48, speedPx: 19, chev: 13, timePx: 17, spPad: 8, scrub: 48, track: 4, trackDrag: 6, thumb: 14 },
};
export const HOME = 34;

const outline = o => (o && o.targets ? `outline:1px dashed ${C.ann};outline-offset:-1px;` : '');

function target(glyph, m, o, label) {
  return `<div class="center dk" title="${label}" style="width:${m.tgt}px;height:${m.tgt}px;flex:none;${outline(o)}">${sym(glyph, m.icon, C.t1, 'semibold')}</div>`;
}
function playDisc(m, o) {
  const face = o.finished ? C.ctlOnCamBg : C.acc;
  const ink = o.finished ? C.t1 : C.ink;
  const inner = o.holding ? spinner(m.glyph, ink) : sym(o.playing ? 'pause.fill' : 'play.fill', m.glyph, ink, 'semibold');
  return `<div class="center dk" style="width:${m.disc}px;height:${m.disc}px;border-radius:50%;background:${face};flex:none">${inner}</div>`;
}
function speedButton(m, o) {
  const label = `<span style="font-family:${JK};font-weight:600;font-size:${m.speedPx}px;line-height:1.2;color:${C.t1};white-space:nowrap">${o.speed || '0.9x'}</span>`;
  return `<div class="row dk" id="speedbtn" style="height:${m.tgt}px;padding:0 ${m.spPad}px;gap:4px;align-items:center;flex:none;${outline(o)}${o.menu ? 'opacity:0.7;' : ''}">${label}${sym('chevron.up.chevron.down', m.chev, C.t2, 'semibold')}</div>`;
}
export function buttonRow(m, o) {
  return `<div class="row dkrow" style="height:${m.row}px;align-items:center;padding:0 8px">
    <div class="row" style="flex:1 1 0;min-width:0;justify-content:flex-start">${target('arrow.counterclockwise', m, o, 'Replay sentence')}</div>
    <div class="row" style="gap:${m.gap}px;align-items:center;flex:none">${target('backward.end.fill', m, o, 'Previous sentence')}${playDisc(m, o)}${target('forward.end.fill', m, o, 'Next sentence')}</div>
    <div class="row" style="flex:1 1 0;min-width:0;justify-content:flex-end">${speedButton(m, o)}</div></div>`;
}
// pos: [elapsed, total, fraction 0..1]
export function scrubber(m, o) {
  const [el, tot, f] = o.pos || ['0:17', '0:54', 0.31];
  const drag = !!o.drag;
  const th = drag ? m.trackDrag : m.track;
  const pct = (f * 100).toFixed(1) + '%';
  const thumb = drag ? `<div class="abs" style="left:calc(${pct} - ${m.thumb / 2}px);top:${(12 - m.thumb) / 2}px;width:${m.thumb}px;height:${m.thumb}px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,0.5)"></div>` : '';
  const time = (t, id) => `<span ${id ? `id="${id}"` : ''} style="font-family:${JK};font-weight:500;font-size:${m.timePx}px;line-height:1.25;color:${drag && id === 'elapsed' ? C.t1 : C.t2};font-variant-numeric:tabular-nums">${t}</span>`;
  return `<div class="col" id="scrub" style="height:${m.scrub}px;padding:6px 20px 0 20px;${outline(o)}">
    <div style="position:relative;height:12px;flex:none">
      <div class="abs" style="left:0;right:0;top:${(12 - th) / 2}px;height:${th}px;border-radius:${th / 2}px;background:${C.ctl};overflow:hidden"><div style="width:${pct};height:100%;background:#fff"></div></div>${thumb}</div>
    <div class="row" style="justify-content:space-between;margin-top:2px">${time(el, 'elapsed')}${time(tot)}</div></div>`;
}
// what comes and goes above the row (as built, ListenDock.slot); its text stops at AX1 as before
function slot(o) {
  if (o.note) return { h: Math.round(13 * (o.ax ? 23 / 13 : 1) * 1.3) + 8, html: `<div style="padding:0 20px 8px 20px;${ty('footnote', C.t2, '', 'AX1')}">${o.note}</div>` };
  if (o.finished) {
    const lh = o.ax ? 25 * 1.22 : 15 * 1.3;
    return { h: Math.round(lh + 8 + 44 + 14), html: `<div class="col" style="padding:0 20px 14px 20px;gap:8px;align-items:flex-start"><span style="${ty('subheadline', C.t1, '', 'AX1')}">Now say it in your own voice.</span>${btn('Record', 'primary', { glyph: 'record.circle', cap: 'AX1' })}</div>` };
  }
  return { h: 0, html: '' };
}
// the dock on a screen: { html, top, h }. o: { playing, finished, holding, speed, note, drag, pos, menu, cap, ax, targets }
export function dock(o) {
  o = o || {};
  const m = o.cap ? M.cap : M.L;
  const s = slot(o);
  const h = m.pad + s.h + m.row + m.scrub + HOME;
  const top = H - h;
  const html = `<div class="abs col" id="dock" style="left:0;top:${top}px;width:${W}px;height:${h}px;background:${C.camBg};box-shadow:inset 0 1px 0 ${C.line};padding-top:${m.pad}px;z-index:20">${s.html}${buttonRow(m, o)}${scrubber(m, o)}</div>`;
  return { html, top, h };
}
// the dock alone at any width, for the board
export function dockAlone(o, width) {
  o = o || {};
  const m = o.cap ? M.cap : M.L;
  const s = slot(o);
  return `<div class="col" style="position:relative;width:${width || W}px;background:${C.camBg};box-shadow:inset 0 1px 0 ${C.line};padding-top:${m.pad}px;padding-bottom:${o.noHome ? 0 : HOME}px;flex:none">${s.html}${buttonRow(m, o)}${scrubber(m, o)}${o.noHome ? '' : `<div class="abs" style="left:calc(50% - 67px);bottom:8px;width:134px;height:5px;border-radius:3px;background:#fff"></div>`}</div>`;
}
// SwiftUI Menu with an inline Picker in a Section("Speed"), menuOrder(.fixed): it opens upward from the button, right edges aligned
export function speedMenu(chosen, o) {
  o = o || {};
  const w = 200;
  const head = `<div style="height:34px;padding:12px 16px 0 16px;font-family:-apple-system,'SF Pro Text',system-ui;font-weight:400;font-size:13px;color:rgba(235,235,245,0.6)">Speed</div>`;
  const rows = ['0.75x', '0.9x', '1x'].map(l => `<div class="row" style="height:44px;padding:0 16px 0 12px;gap:8px;align-items:center;border-top:0.5px solid rgba(255,255,255,0.14)">
     <div class="center" style="width:18px;flex:none">${l === chosen ? sym('checkmark', 15, '#fff', 'semibold') : ''}</div>
     <span style="font-family:-apple-system,'SF Pro Text',system-ui;font-weight:400;font-size:17px;color:#fff;font-variant-numeric:tabular-nums">${l}</span></div>`).join('');
  return `<div class="abs col" id="menu" style="right:${o.right || 20}px;bottom:${o.bottom}px;width:${w}px;border-radius:14px;overflow:hidden;background:#2B2B2B;box-shadow:0 10px 40px rgba(0,0,0,0.65);z-index:60;isolation:isolate">${head}${rows}</div>`;
}
