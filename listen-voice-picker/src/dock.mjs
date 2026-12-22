// dock.mjs - the Listen dock of record 0165 (copied from design/listen-dock/src/dock.mjs) plus the voice line (founder, 2026-12-17):
// one line above the button row, the pause note at the leading edge and "<name> · <kind>" at the trailing edge, right above the speed menu.
// The line fits on one row or stacks (ViewThatFits): the build page decides it by measuring, the way SwiftUI would (spec.md section 4).
import { W, H, HOME, C, ty, sym, spinner, btn } from './lib.mjs';

const JK = "'Plus Jakarta Sans'";
export const M = {
  L: { pad: 12, row: 48, icon: 20, disc: 48, glyph: 20, gap: 20, tgt: 44, speedPx: 15, chev: 11, timePx: 13, spPad: 12, scrub: 44, track: 4, trackDrag: 6, thumb: 12, infoPx: 13, infoLh: 17, infoGap: 2 },
  // xxLarge: footnote 13 -> 17 (the dock's cap, listen-dock spec 6)
  cap: { pad: 12, row: 56, icon: 24, disc: 56, glyph: 24, gap: 12, tgt: 48, speedPx: 19, chev: 13, timePx: 17, spPad: 8, scrub: 48, track: 4, trackDrag: 6, thumb: 14, infoPx: 17, infoLh: 21, infoGap: 2 },
};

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
  const label = `<span style="font-family:${JK};font-weight:600;font-size:${m.speedPx}px;line-height:1.2;color:${C.t1};white-space:nowrap">${o.speed || '1x'}</span>`;
  return `<div class="row dk" id="speedbtn" style="height:${m.tgt}px;padding:0 ${m.spPad}px;gap:4px;align-items:center;flex:none;${outline(o)}">${label}${sym('chevron.up.chevron.down', m.chev, C.t2, 'semibold')}</div>`;
}
export function buttonRow(m, o) {
  return `<div class="row dkrow" style="height:${m.row}px;align-items:center;padding:0 8px;flex:none">
    <div class="row" style="flex:1 1 0;min-width:0;justify-content:flex-start">${target('arrow.counterclockwise', m, o, 'Replay sentence')}</div>
    <div class="row" style="gap:${m.gap}px;align-items:center;flex:none">${target('backward.end.fill', m, o, 'Previous sentence')}${playDisc(m, o)}${target('forward.end.fill', m, o, 'Next sentence')}</div>
    <div class="row" style="flex:1 1 0;min-width:0;justify-content:flex-end">${speedButton(m, o)}</div></div>`;
}
export function scrubber(m, o) {
  const [el, tot, f] = o.pos || ['0:17', '0:54', 0.31];
  const th = m.track;
  const pct = (f * 100).toFixed(1) + '%';
  const time = t => `<span style="font-family:${JK};font-weight:500;font-size:${m.timePx}px;line-height:1.25;color:${C.t2};font-variant-numeric:tabular-nums">${t}</span>`;
  return `<div class="col" id="scrub" style="height:${m.scrub}px;padding:6px 20px 0 20px;flex:none">
    <div style="position:relative;height:12px;flex:none">
      <div class="abs" style="left:0;right:0;top:${(12 - th) / 2}px;height:${th}px;border-radius:${th / 2}px;background:${C.ctl};overflow:hidden"><div style="width:${pct};height:100%;background:#fff"></div></div></div>
    <div class="row" style="justify-content:space-between;margin-top:2px">${time(el)}${time(tot)}</div></div>`;
}

// ---- the voice line. voice: { name, ai }. icon: 'none' (the pick) | a symbol name, for the board's comparison only.
// tone: 'dim' (the pick: name camText 600, " · kind" camText2 500) | 'flat' (all camText2) | 'saffron' (kind in accent), board only.
export function voiceLabel(v, m, o) {
  o = o || {};
  const kind = v.ai ? 'AI voice' : 'iPhone voice';
  const nameCol = o.tone === 'flat' ? C.t2 : C.t1;
  const kindCol = o.tone === 'saffron' && v.ai ? C.acc : C.t2;
  const ic = o.icon && o.icon !== 'none' ? sym(o.icon, Math.round(m.infoPx * 0.95), C.t2, o.icon === 'person.wave.2' ? 'regular' : 'medium', 'margin-right:5px;align-self:center') : '';
  return `<span class="vvoice" title="Voice: ${v.name}, ${kind}" style="display:inline-flex;align-items:baseline;white-space:nowrap;flex:none;font-family:${JK};font-size:${m.infoPx}px;line-height:${m.infoLh}px">${ic}<span style="font-weight:600;color:${nameCol}">${v.name}</span><span class="vkind" style="font-weight:500;color:${kindCol}">&nbsp;·&nbsp;${kind}</span></span>`;
}
export function voiceLine(m, o) {
  if (!o.voice && !o.note) return '';
  const note = o.note ? `<span class="vnote" style="font-family:${JK};font-weight:500;font-size:${m.infoPx}px;line-height:${m.infoLh}px;color:${C.t2};white-space:nowrap;min-width:0">${o.note}</span>` : '<span class="vnote"></span>';
  const voice = o.voice ? voiceLabel(o.voice, m, o) : '';
  // one row: note | spacer(min 12) | voice. The page script adds .stack when it does not fit, and .nokind when even the voice alone does not.
  return `<div class="vinfo row${o.forceStack ? ' stack' : ''}" style="padding:0 20px ${m.infoGap}px 20px;gap:12px;align-items:baseline;justify-content:space-between;flex:none;${outline(o)}">${note}${voice}</div>`;
}

// what comes and goes above the line (as built): the finished prompt with Record. The pause note moved into the voice line.
function slot(o) {
  if (o.finished) return `<div class="col" style="padding:0 20px 14px 20px;gap:8px;align-items:flex-start"><span style="${ty('subheadline', C.t1, '', 'AX1')}">Now say it in your own voice.</span>${btn('Record', 'primary', { glyph: 'record.circle', cap: 'AX1' })}</div>`;
  return '';
}
// the dock on a screen, pinned to the bottom with its own height; the page script moves the list and the voice bar to its measured top.
// o: { playing, finished, holding, speed, note, voice, pos, cap, targets, tone, icon, forceStack }
export function dock(o) {
  o = o || {};
  const m = o.cap ? M.cap : M.L;
  const html = `<div class="abs col" id="dock" style="left:0;bottom:0;width:${W}px;background:${C.camBg};box-shadow:inset 0 1px 0 ${C.line};padding-top:${m.pad}px;padding-bottom:${HOME}px;z-index:20">${slot(o)}${voiceLine(m, o)}${buttonRow(m, o)}${scrubber(m, o)}</div>`;
  return { html };
}
// the dock alone at any width, for the board (no home area)
export function dockAlone(o, width) {
  o = o || {};
  const m = o.cap ? M.cap : M.L;
  return `<div class="col" style="position:relative;width:${width || W}px;background:${C.camBg};box-shadow:inset 0 1px 0 ${C.line};padding-top:${m.pad}px;flex:none">${slot(o)}${voiceLine(m, o)}${buttonRow(m, o)}${scrubber(m, o)}</div>`;
}

// ---- the paused pill (founder, 2026-12-17): the system's pause note floats above the dock's top edge instead of living in the dock.
// A capsule on camControl over black with a camLine edge and the voice bar's shadow, centred, 10 pt above the dock (8 pt above the voice bar when
// one shows). It is part of the list's bottom inset (as the voice bar is), so the list ends above it and the sentence being read is never under it.
// The page script places it on the measured dock or voice bar and logs PILL (width/available) and COVER if the current sentence touches it.
export function pill(note, o) {
  o = o || {};
  const px = o.cap ? 17 : 13, lh = o.cap ? 21 : 17;
  const style = `display:inline-flex;align-items:center;min-height:${o.cap ? 40 : 32}px;padding:${o.cap ? 8 : 6}px 14px;border-radius:${o.cap ? 20 : 16}px;background:${C.ctlOnBlack};box-shadow:inset 0 0 0 1px ${C.line},0 6px 20px rgba(0,0,0,0.6);font-family:${JK};font-weight:600;font-size:${px}px;line-height:${lh}px;color:${C.t1};text-align:center;max-width:${(o.width || W) - 32}px`;
  if (o.inline) return `<div style="${style}">${note}</div>`;
  return `<div id="pillrow" class="abs row" style="left:0;width:${W}px;justify-content:center;z-index:26;pointer-events:none"><div id="pill" style="${style}">${note}</div></div>`;
}
