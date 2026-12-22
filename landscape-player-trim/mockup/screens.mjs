// screens.mjs - every export: the sentence player both ways (playing, paused, ended, AX2, play all, the tap feedback, anatomy),
// the Edit page's trim row (normal, End here disabled, AX5, the Trimmed notice, anatomy) and the two before/after boards.
import { C, DEV, P, T, player, playerGeo, editPage, ann, badge, box, ty, over, ratio } from './lib.mjs';

const xrP = DEV.xrP, xrL = DEV.xrL;
const LONG = 'When I started this job, I thought I already knew everything about good coffee.';
const one = (id, name, d, html) => ({ id, name, w: d.w, h: d.h, scale: 3, html });

// ---- anatomy overlays
function playerAnatomy(d) {
  const g = playerGeo(d, 'L'); const land = d.kind === 'land';
  const a = [];
  a.push(box(g.closeX, g.closeY, 44, 44));
  a.push(ann(land ? g.closeX - 228 : g.closeX - 196, g.closeY + (land ? 52 : 50), `Close: 44 target, 32 disc scrim, xmark 15<br>right edge ${P.closeEdge} in from the safe area`));
  a.push(box((d.w - g.titleW) / 2, g.closeY, g.titleW, 44));
  a.push(ann((d.w - g.titleW) / 2, g.closeY + (land ? 52 : 100), `Title: centred, ${g.titleW} wide, top = Close top, min 44`));
  a.push(box(g.railX - 12, g.rowY, 44, 44));
  a.push(box(g.railX, g.barY, g.railW, P.barRowH));
  a.push(ann(land ? g.railX + 200 : g.railX + 110, land ? g.rowY + 4 : g.rowY + 2, `Play/pause: 20 pt glyph, 44 target, its left edge on the bar's start<br>Bar row ${P.barRowH} tall, rail ${P.rail}, its bottom on the safe area (y ${g.barY + P.barRowH})`, 'z-index:51;' + (land ? '' : 'font-size:10px')));
  a.push(ann(land ? d.left + 2 : 4, g.wordsBottom - (land ? 116 : 140), `Sentence: headline, max ${g.wordsW} wide, ${land ? 3 : 4} lines,<br>bottom ${P.wordsGap} above the control row`));
  a.push(box(land ? 0 : 0, 0, d.left || 1, d.h, 'border-color:#E1573A'));
  if (land) a.push(ann(4, 60, 'safe area 48', 'color:#E1573A;border-color:#E1573A'), box(d.w - d.right, 0, d.right, d.h, 'border-color:#E1573A'));
  // VoiceOver order
  a.push(badge((d.w - g.titleW) / 2 - 24, g.closeY + 12, 1));
  a.push(badge(d.w / 2 - 10, g.wordsBottom - 26 - 24, 2));
  a.push(badge(g.railX - 2, g.rowY - 20, 3));
  a.push(badge(g.railX + g.railW - 24, g.barY - 20, 4));
  a.push(badge(g.closeX - 24, g.closeY + 12, 5));
  return a.join('');
}
function trimAnatomy() {
  // y positions from the flex layout at Large: 62 + 44 nav, stage, 36 playback, 64 track, 92 row, 114 strip
  const rowTop = 874 - 114 - 92, trackTop = rowTop - 64;
  return [
    box(16, rowTop, 370, T.lineSlot), box(16, rowTop + T.lineSlot, 370, T.btnSlot),
    box(0, rowTop + T.lineSlot + T.btnSlot, 402, T.bottomPad, 'border-color:#E1573A'), box(0, trackTop, 402, 64, 'border-style:dotted'),
    ann(8, 330, `<b>Under the track (64, strip 56), top to bottom:</b><br>1 hint line slot ${T.lineSlot}: captionMedium camText2, one line<br>2, 3 buttons slot ${T.btnSlot} (the 44 touch), face ${T.btnFace},<br>&nbsp;&nbsp;&nbsp;two equal halves ${T.btnGap} apart, 16 from the edges<br>then ${T.bottomPad} to the tool strip: row ${T.lineSlot + T.btnSlot + T.bottomPad} in all<br><br>The stage is the only flexible part again:<br>it keeps the room the row used to take`),
    badge(366, rowTop + 8, 1), badge(20, rowTop + T.lineSlot + 12, 2), badge(206, rowTop + T.lineSlot + 12, 3),
  ].join('');
}

// ---- before/after boards (2x)
const img = (src, w, h, extra) => `<img src="assets/images/${src}" style="width:${w}px;height:${h}px;display:block;border-radius:6px;${extra || ''}">`;
const scaled = (html, w, h, s) => `<div style="width:${w * s}px;height:${h * s}px;overflow:hidden;border-radius:6px"><div style="transform:scale(${s});transform-origin:0 0;width:${w}px;height:${h}px">${html}</div></div>`;
const cap = (tag, title, text, w) => `<div class="col" style="gap:6px;width:${w}px"><div><span class="tag ${tag === 'Now' ? 'old' : ''}">${tag}</span></div><div class="board-h">${title}</div>${text ? `<div class="board-p">${text}</div>` : ''}</div>`;

function playerBoard() {
  const s = 0.62; const LW = 896 * s, LH = 414 * s, PW = 414 * s, PH = 896 * s;
  return `<div class="col" style="padding:40px;gap:28px;width:${40 * 2 + LW * 2 + 32}px;background:#0E0E0E">
  <div class="board-title">Split take sentence player, landscape and portrait</div>
  <div class="board-p" style="max-width:900px">One layout both ways: Close at the top right, the title at the top centre, the sentence above the controls, a small play/pause with the time right above a progress bar on the bottom edge. A tap anywhere on the video plays and pauses, a swipe down closes, as today.</div>
  <div class="row" style="gap:32px">${cap('Now', 'Landscape on the XR, playing', 'The bar sits mid screen, the 64 pt Pause and Close sit on the bottom third, over the video.', LW)}${cap('Proposed', 'Landscape, playing', '', LW)}</div>
  <div class="row" style="gap:32px">${img('now-landscape.png', LW, LH)}${scaled(player(xrL, 'playing'), 896, 414, s)}</div>
  <div class="row" style="gap:32px">${cap('Proposed', 'Landscape, paused', 'Only the glyph changes.', LW)}${cap('Proposed', 'Landscape, ended', 'The last frame dims 30%, the slot becomes Replay with its word.', LW)}</div>
  <div class="row" style="gap:32px">${scaled(player(xrL, 'paused'), 896, 414, s)}${scaled(player(xrL, 'ended'), 896, 414, s)}</div>
  <div class="row" style="gap:20px;align-items:flex-start">
    <div class="col" style="gap:8px">${cap('Now', 'Portrait, playing', '', PW)}${img('player-portrait-playing-xr.png', PW, PH)}</div>
    <div class="col" style="gap:8px">${cap('Proposed', 'Portrait, playing', '', PW)}${scaled(player(xrP, 'playing'), 414, 896, s)}</div>
    <div class="col" style="gap:8px">${cap('Proposed', 'Portrait, paused', '', PW)}${scaled(player(xrP, 'paused'), 414, 896, s)}</div>
    <div class="col" style="gap:8px">${cap('Proposed', 'Portrait, ended', '', PW)}${scaled(player(xrP, 'ended'), 414, 896, s)}</div>
  </div></div>`;
}
function trimBoard() {
  const s = 0.62; const W = 402 * s, H = 874 * s;
  return `<div class="col" style="padding:40px;gap:24px;width:${40 * 2 + W * 4 + 20 * 3}px;background:#0E0E0E">
  <div class="board-title">Edit page, the trim row</div>
  <div class="board-p" style="max-width:${W * 4}px">Now the row is as tall as it can be: it shares the free height with the stage, so it floats in the middle of a black gap and the picture shrinks when the clip is selected. Proposed: the row is only as tall as its contents, right under the track, the hint on one line and the two buttons as equal halves below it, Start here under the clip's start side and End here under its end side.</div>
  <div class="row" style="gap:20px;align-items:flex-start">
    <div class="col" style="gap:8px">${cap('Now', 'Clip selected', 'Simulator, 402 x 874.', W)}${img('trim-portrait-upright-take-sim.png', W, H)}</div>
    <div class="col" style="gap:8px">${cap('Proposed', 'Clip selected', 'Playhead mid clip, both enabled.', W)}${scaled(editPage({ state: 'normal' }), 402, 874, s)}</div>
    <div class="col" style="gap:8px">${cap('Proposed', 'End here disabled', 'Playhead on the start: less than half a second would be left.', W)}${scaled(editPage({ state: 'endDisabled', clip: [201, 525], clock: ['0:00.0', '0:12'] }), 402, 874, s)}</div>
    <div class="col" style="gap:8px">${cap('Proposed', 'AX5', 'The buttons stack full width.', W)}${scaled(editPage({ state: 'normal', z: 'AX5' }), 402, 874, s)}</div>
  </div></div>`;
}

export const SCREENS = [
  one('P1-portrait-playing', 'Sentence player, portrait, playing', xrP, player(xrP, 'playing')),
  one('P2-portrait-paused', 'Sentence player, portrait, paused', xrP, player(xrP, 'paused')),
  one('P3-portrait-ended', 'Sentence player, portrait, ended', xrP, player(xrP, 'ended')),
  one('P4-landscape-playing', 'Sentence player, landscape, playing', xrL, player(xrL, 'playing')),
  one('P5-landscape-paused', 'Sentence player, landscape, paused', xrL, player(xrL, 'paused')),
  one('P6-landscape-ended', 'Sentence player, landscape, ended', xrL, player(xrL, 'ended')),
  one('P7-landscape-ax2-old-words', 'Sentence player, landscape, AX2, old words, a long sentence', xrL, player(xrL, 'playing', { z: 'AX2', old: true, words: LONG, index: 3, pos: '0:02', total: '0:06', frac: 0.4 })),
  one('P8-portrait-ax2-old-words', 'Sentence player, portrait, AX2, old words, a long sentence', xrP, player(xrP, 'playing', { z: 'AX2', old: true, words: LONG, index: 3, pos: '0:02', total: '0:06', frac: 0.4 })),
  one('P9-landscape-play-all', 'Play all, landscape, playing', xrL, player(xrL, 'playing', { all: true, pos: '0:14', total: '0:41', frac: 0.34 })),
  one('P10-landscape-tap-feedback', 'Landscape, the moment after a tap on the video paused it', xrL, player(xrL, 'paused', { flash: 'pause.fill' })),
  one('P11-landscape-anatomy', 'Landscape anatomy and VoiceOver order', xrL, player(xrL, 'paused', { overlay: playerAnatomy(xrL) })),
  one('P12-portrait-anatomy', 'Portrait anatomy and VoiceOver order', xrP, player(xrP, 'paused', { overlay: playerAnatomy(xrP) })),
  one('T1-trim-normal', 'Trim row, playhead mid clip', DEV.sim, editPage({ state: 'normal' })),
  one('T2-trim-end-disabled', 'Trim row, End here disabled at the start', DEV.sim, editPage({ state: 'endDisabled', clip: [201, 525], clock: ['0:00.0', '0:12'] })),
  one('T3-trim-ax5', 'Trim row at AX5', DEV.sim, editPage({ state: 'normal', z: 'AX5' })),
  one('T4-trim-notice-undo', 'Trim row after a trim: Trimmed. Undo', DEV.sim, editPage({ state: 'notice', clip: [70, 340], clock: ['0:05.1', '0:12'] })),
  one('T5-trim-anatomy', 'Trim row anatomy and VoiceOver order', DEV.sim, editPage({ state: 'normal', overlay: trimAnatomy() })),
  { id: '00-board-player', name: 'Player before and after', w: Math.ceil(40 * 2 + 896 * 0.62 * 2 + 32), h: 'auto', scale: 2, html: playerBoard() },
  { id: '00-board-trim', name: 'Trim before and after', w: Math.ceil(40 * 2 + 402 * 0.62 * 4 + 60), h: 'auto', scale: 2, html: trimBoard() },
];

// ---- contrast, worst case: a white picture (the brightest wall) under each scrim at the element's height
const W = [255, 255, 255], K = [0, 0, 0];
// The bottom scrim starts 48 above the sentence (or the control row), 55% at the sentence's top, 75% at the screen's edge.
function bottomAlpha(d, y, wordsTop) {
  const start = wordsTop - P.bottomLead; if (y <= start) return 0;
  if (y <= wordsTop) return P.bottomAtWords * (y - start) / P.bottomLead;
  return P.bottomAtWords + (P.bottomAtEdge - P.bottomAtWords) * (y - wordsTop) / (d.h - wordsTop);
}
function topAlpha(d, y) { const g = playerGeo(d, 'L'); return y <= g.headerBottom ? P.topHold : Math.max(0, P.topHold * (1 - (y - g.headerBottom) / P.topFade)); }
export function contrast() {
  const rows = [];
  for (const d of [xrP, xrL]) {
    const g = playerGeo(d, 'L'); const n = d.kind === 'land' ? 'landscape' : 'portrait';
    const tY = g.closeY + 22 - 9, sY = g.closeY + 22 + 10;
    rows.push([`${n}: title on white under the top scrim (y ${tY})`, ratio(W, over(K, topAlpha(d, tY), W)), 3]);
    rows.push([`${n}: subtitle on white (y ${sY})`, ratio(W, over(K, topAlpha(d, sY), W)), 3]);
    rows.push([`${n}: Close glyph on its disc over white`, ratio(W, over(K, 0.55, W)), 3]);
    const top1 = g.wordsBottom - 24, top3 = g.wordsBottom - 72;
    rows.push([`${n}: sentence, one line, its top line on white (y ${top1 + 6}), large text`, ratio(W, over(K, bottomAlpha(d, top1 + 6, top1), W)), 3]);
    rows.push([`${n}: sentence, three lines, its top line (y ${top3 + 6})`, ratio(W, over(K, bottomAlpha(d, top3 + 6, top3), W)), 3]);
    const cY = g.rowY + 22;
    rows.push([`${n}: play glyph and time on white (y ${cY}), one-line sentence`, ratio(W, over(K, bottomAlpha(d, cY, top1), W)), 4.5]);
    rows.push([`${n}: play glyph and time, Play all (no sentence)`, ratio(W, over(K, bottomAlpha(d, cY, g.rowY), W)), 4.5]);
    const bY = g.barY + 10; const bg = over(K, bottomAlpha(d, bY, top1), W);
    rows.push([`${n}: played bar vs unplayed rail over white (y ${bY})`, ratio(W, over(W, 0.3, bg)), 1.0]);
    rows.push([`${n}: unplayed rail vs the scrimmed picture`, ratio(over(W, 0.3, bg), bg), 1.0]);
  }
  const ctl = over(W, 0.18, K);
  rows.push(['trim: hint camText2 on black', ratio(over(W, 0.79, K), K), 4.5]);
  rows.push(['trim: button words camText on camControl', ratio(W, ctl), 4.5]);
  rows.push(['trim: disabled button words (45%) on black', ratio(over(W, 0.45, K), over(ctl, 0.45, K)), 0]);
  rows.push(['trim: Undo accent on black', ratio([0xF0, 0xB4, 0x49], K), 4.5]);
  return rows;
}
