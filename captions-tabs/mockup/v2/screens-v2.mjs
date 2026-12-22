// screens.mjs, v2 (2026-12-05, afternoon): the Captions pane in five tabs (Lines, Style, Text, Layout, Color), the listening band in
// Delete's slot, the cards at the top of Lines, the notice as a row of its own, the tab row at AX3, and the small phone.
// The superseded three-tab screens are v1/screens-v1.mjs (node build.mjs --v1).
import { C, BIG, SMALL, geo, page2, tabs5, slot, noticeRow2, over, ratio, rgb, HIGH } from '../lib.mjs';

const one = (id, name, html, d = BIG) => ({ id, name, w: d.w, h: d.h, scale: 3, html });
const board2 = (id, name, w, html) => ({ id, name, w, h: 'auto', scale: 2, html });
const S = {
  linesFirst: { tab: 0, first: true, listening: 42 }, lines: { tab: 0 }, linesCard: { tab: 0, card: 'notAsked' },
  style: { tab: 1 }, styleFirst: { tab: 1, first: true, listening: 42 }, text: { tab: 2 }, layout: { tab: 3 }, color: { tab: 4 },
  linesUndo: { tab: 0, notice: 'Line deleted.' }, styleUndo: { tab: 1, notice: 'Line deleted.' },
};
const sm = o => ({ ...o, d: SMALL });

// ---- board helpers (as v1)
const scaled = (html, s, d = BIG, cropTop = 0) => `<div style="width:${d.w * s}px;height:${(d.h - cropTop) * s}px;overflow:hidden;border-radius:6px;flex:none"><div style="transform:scale(${s}) translateY(${-cropTop}px);transform-origin:0 0;width:${d.w}px;height:${d.h}px">${html}</div></div>`;
const cell = (tag, title, text, inner, w) => `<div class="col" style="gap:8px;width:${w}px;flex:none"><div class="col" style="gap:6px"><div><span class="tag ${tag === 'Built' ? 'old' : tag === 'Other' ? 'alt' : ''}">${tag}</span></div><div class="board-h">${title}</div><div class="board-p">${text}</div></div><div style="flex:1"></div>${inner}</div>`;
const row = cells => `<div class="row" style="gap:24px;align-items:stretch">${cells.join('')}</div>`;
const title = (t, p) => `<div class="col" style="gap:8px;max-width:1100px"><div class="board-title">${t}</div><div class="board-p">${p}</div></div>`;
const paneCrop = (o, s = 1) => { const d = o.d || BIG; return scaled(page2(o), s, d, geo(d).bodyTop - 8); };

function board() {
  const s = 0.62, w = BIG.w * s; const c = (t, p, o) => cell('Proposed', t, p, scaled(page2(o), s), w);
  return `<div class="col" style="padding:32px;gap:32px;width:1420px">
  ${title('Captions in five tabs', 'The founder\'s calls of 2026-12-05: Lines, Style, Text, Layout, Color. The pane opens on Lines. While Sayfie listens, the band takes Delete\'s place. The cards stand at the top of Lines. 402 x 874.')}
  ${row([
    c('Lines, first visit', 'Sayfie is listening. The band sits in Delete\'s place.', S.linesFirst),
    c('Lines', 'The list opens on the line being spoken.', S.lines),
    c('Lines, a card', 'Speech recognition not allowed yet. The card is the list\'s first row.', S.linesCard),
    c('Style', 'The three tiles, nothing else.', S.style),
    c('Style, first visit', 'The same band at the bottom in every tab.', S.styleFirst),
  ])}
  ${row([
    c('Text', 'Customize\'s Text, now a tab.', S.text),
    c('Layout', 'Customize\'s Layout, now a tab.', S.layout),
    c('Color', 'Customize\'s Color, now a tab.', S.color),
    c('Line deleted', 'The notice is a row of its own. The list gets shorter, Delete moves up.', S.linesUndo),
  ])}</div>`;
}

function undoBoard() {
  const c = (tag, t, p, o) => cell(tag, t, p, paneCrop(o), BIG.w);
  return `<div class="col" style="padding:32px;gap:28px;width:1340px">
  ${title('The Undo line pushes the body up, in every pane', 'Only the pane is shown, at its real size. The bar, the stage and the track do not move: the body keeps its height and gives the notice 48 pt at its bottom.')}
  ${row([
    c('Built', 'Covers the bottom', 'The notice lies over the body. It hides Delete and the style names, and a tap meant for a tile can land on Undo.', { ...S.styleUndo, noticeMode: 'cover' }),
    c('Proposed', 'Pushes, Style', 'The notice has its own row over the bar. Delete rides up with the body. The tiles do not move.', S.styleUndo),
    c('Proposed', 'Pushes, Lines', 'The list is 48 shorter and keeps where it was scrolled. When the notice ends it gets the room back.', S.linesUndo),
  ])}</div>`;
}

// ---- AX3: the tab row scrolls; the chosen tab scrolls into view; a fade at an edge with tabs past it
// 600 pt of tabs at AX3 (measured: 436 of words, 5 x 20 inside, 4 x 8 between, 2 x 16 sides) minus 402
const AX3_OFF_END = 198;
function ax3Board() {
  const c = (t, p, o) => cell('Proposed', t, p, scaled(page2(o), 0.8), BIG.w * 0.8);
  return `<div class="col" style="padding:32px;gap:28px;width:1120px">
  ${title('The tab row at AX3', 'The row scrolls sideways, as PaneTabs does today. The chosen tab scrolls fully into view, and a 24 pt fade marks the side with more tabs. Delete and the band stop growing at AX2. 402 x 874.')}
  ${row([
    c('Opened, Lines', 'Lines, Style and Text show. Layout runs into the fade, so the row reads as one that scrolls.', { tab: 0, z: 'AX3', fadeR: true }),
    c('Style', 'Style is already in view, so nothing scrolls.', { tab: 1, z: 'AX3', fadeR: true }),
    c('Color, while listening', 'Color scrolled in at the right edge. The band wraps to two lines; the slot was already that tall.', { tab: 4, z: 'AX3', tabOffset: AX3_OFF_END, fadeL: true, listening: 42 }),
  ])}</div>`;
}

// ---- the tab row's width and the slot, at full size
function sizesBoard() {
  const strip = (d, gap, active = 0) => `<div style="width:${d.w}px;flex:none;background:${C.camBg};border-radius:6px;overflow:hidden">${tabs5(active, undefined, { gap })}</div>`;
  const lab = (t, p) => `<div class="col" style="gap:4px;width:300px"><div class="board-h">${t}</div><div class="board-p">${p}</div></div>`;
  const pr = (a, b) => `<div class="row" style="gap:24px;align-items:center"><div style="width:402px;flex:none">${a}</div>${b}</div>`;
  const slotStrip = (o, d = BIG) => `<div style="width:${d.w}px;flex:none;background:${C.camBg};border-radius:6px;overflow:hidden;padding-top:10px">${slot(o)}</div>`;
  return `<div class="col" style="padding:32px;gap:22px;width:820px">
  ${title('The tab row, the slot and the notice', 'Real size, points at the Large text size.')}
  ${pr(strip(BIG, 8), lab('402, 8 between tabs', 'Words 184, 10 inside each tab, 8 between, 16 at the sides: 348. 54 spare.'))}
  ${pr(strip(SMALL, 8), lab('375, 8 between tabs', '27 spare. Fits up to xLarge; from xxLarge the row scrolls.'))}
  ${pr(strip(SMALL, 20), lab('375, today\'s 20', '396 wide, 21 more than the phone: Color loses its margin on the edge and the row scrolls at the default size. Hence 8.'))}
  ${pr(slotStrip({}), lab('The slot, Delete', '36: the 30 face and 6 under it. Hugs "Delete", 12 inside.'))}
  ${pr(slotStrip({ listening: 42 }), lab('The slot, listening', 'The same 36. The face spans the width between the 16 sides; the 2 pt rail is its bottom edge.'))}
  ${pr(slotStrip({ hair: true }), lab('The slot in Lines', 'A hairline and 6 over it, because the list runs under it. 42.'))}
  ${pr(`<div style="width:402px;flex:none;background:${C.camBg};border-radius:6px;overflow:hidden">${noticeRow2('Line deleted.')}</div>`, lab('The notice row', '48: 4, the 40 face, 4. Between the body and the bar, in every pane.'))}
  </div>`;
}

export const SCREENS = [
  board2('00-board-five-tabs', 'Board', 1420, board()),
  one('01-lines-listening-first-visit', 'Lines, first visit, listening', page2(S.linesFirst)),
  one('02-lines', 'Lines', page2(S.lines)),
  one('03-lines-permission-card', 'Lines, the permission card', page2(S.linesCard)),
  one('04-style', 'Style', page2(S.style)),
  one('04b-style-listening', 'Style, first visit, listening', page2(S.styleFirst)),
  one('05-text', 'Text', page2(S.text)),
  one('06-layout', 'Layout', page2(S.layout)),
  one('07-color', 'Color', page2(S.color)),
  one('08-lines-undo-pushes', 'Lines, Line deleted', page2(S.linesUndo)),
  board2('08b-undo-pushes-board', 'Undo pushes', 1340, undoBoard()),
  board2('09-tabs-ax3', 'Tabs at AX3', 1120, ax3Board()),
  one('10a-small-lines-listening', 'Small phone, Lines listening', page2(sm(S.linesFirst)), SMALL),
  one('10b-small-lines-permission-card', 'Small phone, Lines card', page2(sm(S.linesCard)), SMALL),
  one('10c-small-layout', 'Small phone, Layout', page2(sm(S.layout)), SMALL),
  one('10d-small-layout-undo', 'Small phone, Layout with a notice', page2(sm({ ...S.layout, notice: 'Line deleted.' })), SMALL),
  board2('11-sizes', 'Sizes', 820, sizesBoard()),
  // measured only: every tab with the time ruler, and with a notice
  ...Object.entries(S).map(([k, o]) => ({ ...one('m-ruler-' + k, k, page2({ ...o, ruler: true })), measure: true })),
  ...['style', 'text', 'layout', 'color', 'linesCard'].map(k => ({ ...one('m-notice-' + k, k, page2({ ...S[k], notice: 'Line deleted.', ruler: true })), measure: true })),
];

export function contrast() {
  const bg = rgb(C.camBg), w = [255, 255, 255], t2 = over(w, 0.79, bg), ctl = over(w, 0.18, bg), rec = rgb(C.rec), acc = rgb(C.acc);
  return [
    ['Delete, words, trash and outline: rec on camBg', ratio(rec, bg), 4.5],
    ['tab name idle: camText2 on camBg', ratio(t2, bg), 4.5],
    ['slot band title: camText on camControl', ratio(w, ctl), 4.5], ['slot band percent: camText2 on camControl', ratio(over(w, 0.79, ctl), ctl), 4.5],
    ['slot band waveform and rail: accent on camControl', ratio(acc, ctl), 3],
    ['notice row words: camText on camControl', ratio(w, ctl), 4.5], ['notice row Undo: accent on camControl', ratio(acc, ctl), 4.5],
    ['card action: accent on camControl', ratio(acc, ctl), 4.5],
    ['highlight disc Red on camBg (the lowest)', ratio(rgb(HIGH[3][1]), bg), 3],
  ];
}
