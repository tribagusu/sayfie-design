// screens.mjs, v3 (2026-12-05, evening): the listen as a ring in the middle of Lines, a small ring in the trash's place on the other tabs,
// Delete as a trash icon at the right end of the tab row, the slot gone. The superseded screens: v2/screens-v2.mjs (--v2), v1/screens-v1.mjs (--v1).
import { C, XR, SMALL, BIG, V3, page3, tabs3, ringBig, ringSvg, sym, ty, over, ratio, rgb, HIGH } from './lib.mjs';

const one = (id, name, html, d = XR) => ({ id, name, w: d.w, h: d.h, scale: 3, html });
const board2 = (id, name, w, html) => ({ id, name, w, h: 'auto', scale: 2, html });
const S = {
  linesGen: { tab: 0, listening: 40 }, lines: { tab: 0 }, linesCard: { tab: 0, card: 'notAsked' },
  styleGen: { tab: 1, listening: 40 }, text: { tab: 2 }, color: { tab: 4 },
};
const sm = o => ({ ...o, d: SMALL });

// ---- board helpers (as v2)
const scaled = (html, s, d = XR) => `<div style="width:${d.w * s}px;height:${d.h * s}px;overflow:hidden;border-radius:6px;flex:none"><div style="transform:scale(${s});transform-origin:0 0;width:${d.w}px;height:${d.h}px">${html}</div></div>`;
const cell = (tag, t, p, inner, w) => `<div class="col" style="gap:8px;width:${w}px;flex:none"><div class="col" style="gap:6px"><div><span class="tag ${tag === 'Built' ? 'old' : tag === 'Other' ? 'alt' : ''}">${tag}</span></div><div class="board-h">${t}</div><div class="board-p">${p}</div></div><div style="flex:1"></div>${inner}</div>`;
const row = cells => `<div class="row" style="gap:24px;align-items:stretch">${cells.join('')}</div>`;
const title = (t, p) => `<div class="col" style="gap:8px;max-width:1100px"><div class="board-title">${t}</div><div class="board-p">${p}</div></div>`;
const lab = (t, p, w = 300) => `<div class="col" style="gap:4px;width:${w}px;flex:none"><div class="board-h">${t}</div><div class="board-p">${p}</div></div>`;
const strip = (w, inner) => `<div style="width:${w}px;flex:none;background:${C.camBg};border-radius:6px;overflow:hidden">${inner}</div>`;

function board() {
  const s = 0.6; const c = (t, p, o, d = XR) => cell('Proposed', t, p, scaled(page3(o), s * (d === XR ? 1 : XR.w / d.w), d), XR.w * s);
  return `<div class="col" style="padding:32px;gap:32px;width:1336px">
  ${title('Captions v3: the ring in Lines, the trash by the tabs', 'The founder\'s calls of 2026-12-05 (evening). The slot under the tabs is gone. While Sayfie listens, Lines shows a ring in its middle and the other tabs a small ring where the trash stands. iPhone XR, 414 x 896, and 375 x 667.')}
  ${row([
    c('Lines, first visit', 'The ring fills to 100%. The trash\'s corner stays empty: the ring already shows the listen.', S.linesGen),
    c('Lines', 'The lines arrive. The trash takes its corner, the tabs never moved.', S.lines),
    c('Lines, a card', 'Speech recognition not allowed yet. The card is the list\'s first row, as v2.', S.linesCard),
    c('Style, while listening', 'A 20 pt ring without a number in the trash\'s place.', S.styleGen),
  ])}
  ${row([
    c('Text', 'The trash shows on every tab once no listen runs.', S.text),
    c('375, Lines, first visit', 'The same ring on the smallest body (240).', sm(S.linesGen), SMALL),
    c('375, Color, xLarge', 'The tabs scroll, the trash stays. Fades at the cut edges.', sm({ ...S.color, z: 'xL' }), SMALL),
  ])}</div>`;
}

// ---- AX3: strips at real size on both phones, and Lines with the ring
function ax3Board() {
  const st = (d, o) => strip(d.w, tabs3(o.tab, 'AX3', o));
  const pr = (a, b) => `<div class="row" style="gap:24px;align-items:center">${a}${b}</div>`;
  return `<div class="col" style="padding:32px;gap:22px;width:1000px">
  ${title('The tab row at AX3', 'Only the tabs scroll; the trash column (47 pt) stays at the right at every size. The trash and the small ring do not grow with the text; the trash has the Large Content Viewer. Real size, points.')}
  ${pr(st(XR, { tab: 0, corner: 'empty', scrollTo: 0 }), lab('414, Lines, while listening', 'Opened on Lines. The corner is empty; Layout runs into the right fade.'))}
  ${pr(st(XR, { tab: 1, corner: 'trash', scrollTo: 1 }), lab('414, Style', 'Style is in view, nothing scrolls. The trash stands where the ring stood.'))}
  ${pr(st(XR, { tab: 4, corner: 'ring', progress: 40, scrollTo: 4 }), lab('414, Color, while listening', 'Color scrolled in. A fade at the left; the small ring in the corner.'))}
  ${pr(st(SMALL, { tab: 0, corner: 'trash', scrollTo: 0 }), lab('375, Lines', 'Lines, Style and Text show. Layout starts just past the edge, so no name is cut and the fade lies on empty space: the row still scrolls.'))}
  ${pr(st(SMALL, { tab: 4, corner: 'trash', scrollTo: 4 }), lab('375, Color', 'Scrolled to the end: fade at the left only.'))}
  <div class="row" style="gap:24px;align-items:flex-start">${scaled(page3({ tab: 0, listening: 40, z: 'AX3' }), 0.8)}${lab('414, Lines while listening, AX3', 'The words keep one line on 414 and wrap on 375. The percent stops growing at xxLarge, so 100% stays inside the ring. 236 pt of room, about 120 used.')}</div>
  </div>`;
}

// ---- sizes: the tab row on both phones with v2's 8 and v3's 4, the trash and its target, the rings
function sizesBoard() {
  const pr = (a, b) => `<div class="row" style="gap:24px;align-items:center"><div style="width:414px;flex:none">${a}</div>${b}</div>`;
  const big = p => `<div class="col center" style="width:180px;height:120px;background:${C.camBg};border-radius:6px">${ringBig(p)}</div>`;
  const zoom = (inner, s, w, h) => `<div style="width:${w * s}px;height:${h * s}px;overflow:hidden;border-radius:6px;flex:none;background:${C.camBg}"><div style="transform:scale(${s});transform-origin:0 0;width:${w}px;height:${h}px;position:relative">${inner}</div></div>`;
  return `<div class="col" style="padding:32px;gap:22px;width:900px">
  ${title('Sizes', 'Real size, points at the Large text size, unless the label says otherwise. Dashed: the 44 x 44 target.')}
  ${pr(strip(XR.w, tabs3(1, undefined, { target: true })), lab('414, 4 between tabs (proposed)', 'Tabs 320 (words 184, 5 x 20 inside, 4 x 4 between, 16 and 4 at the ends) in a 367 room (414 - 47). 47 spare.'))}
  ${pr(strip(XR.w, tabs3(1, undefined, { gap: V3.gapV2, target: true })), lab('414, 8 between tabs (v2)', '336 in 367. Fits, 31 spare.'))}
  ${pr(strip(SMALL.w, tabs3(1, undefined, { gap: V3.gapV2, target: true, scrollTo: 1 })), lab('375, 8 between tabs (v2), not proposed', '336 in a 328 room: 8 over. Color runs into the fade at the default size.'))}
  ${pr(strip(SMALL.w, tabs3(1, undefined, { target: true })), lab('375, 4 between tabs (proposed)', '320 in 328. Fits, 8 spare. The words stand 24 apart (10 + 4 + 10), v2 had 28.'))}
  ${pr(strip(SMALL.w, tabs3(4, 'xL', { target: true, scrollTo: 4 })), lab('375, xLarge, Color chosen', '346 in 328: scrolled 18 to the end. Lines is cut at the left fade. The trash never moves.'))}
  <div class="row" style="gap:24px;align-items:center">${zoom(`<div style="position:absolute;right:0;top:8px;width:160px">${tabs3(1, undefined, { target: true })}</div>`, 3, 160, 56)}${lab('The trash, 3x', '18 pt trash, semibold, camText2. Its 44 x 44 target runs from 4 above the 36 row to 4 under the hairline (the track\'s empty bottom 4 and the content\'s top padding), 3 from the phone\'s edge, as the bar\'s ✓. The glyph sits in its middle, 18 from the row\'s top.', 300)}</div>
  <div class="row" style="gap:16px;align-items:center">${big(0)}${big(40)}${big(100)}${lab('The big ring', '64 across, 4 stroke: camControl track, accent fill from 12 o\'clock, round caps. The percent subheadline 15, tabular, white. 12, then "Generating captions…", footnote, camText2.', 300)}</div>
  <div class="row" style="gap:16px;align-items:center">${[0, 40, 100].map(p => zoom(`<div class="abs center" style="inset:0">${ringSvg(V3.mini, V3.miniStroke, p)}</div>`, 3, 44, 44)).join('')}${lab('The small ring, 3x', '20 across, 2.5 stroke, the same colours, no number, centred in the trash\'s 44 place. Not a button.', 300)}</div>
  </div>`;
}

// ---- measured only: the tab row's width at each size on 414, 402 and 375, with 8 and 4 between tabs
const MZ = ['L', 'xL', 'xxL', 'xxxL', 'AX1', 'AX3'];
const measures = [];
for (const w of [414, 402, 375]) for (const gap of [8, 4]) for (const z of MZ)
  measures.push({ id: `m-tabs-${w}-g${gap}-${z}`, name: 'm', w, h: 120, scale: 1, measure: true, html: strip(w, tabs3(0, z === 'L' ? undefined : z, { gap })) });

export const SCREENS = [
  board2('v3-00-board', 'Board', 1336, board()),
  one('v3-01-lines-generating', 'Lines, first visit, generating', page3(S.linesGen)),
  one('v3-02-lines', 'Lines', page3(S.lines)),
  one('v3-03-lines-permission-card', 'Lines, the permission card', page3(S.linesCard)),
  one('v3-04-style-generating', 'Style, generating', page3(S.styleGen)),
  one('v3-05-text', 'Text', page3(S.text)),
  one('v3-06-small-375-lines-generating', '375, Lines generating', page3(sm(S.linesGen)), SMALL),
  one('v3-07-small-375-color', '375, Color, xLarge', page3(sm({ ...S.color, z: 'xL' })), SMALL),
  board2('v3-08-ax3-tabs', 'Tabs at AX3', 1000, ax3Board()),
  board2('v3-09-sizes', 'Sizes', 900, sizesBoard()),
  ...measures,
];

export function contrast() {
  const bg = rgb(C.camBg), w = [255, 255, 255], t2 = over(w, 0.79, bg), ctl = over(w, 0.18, bg), acc = rgb(C.acc), rec = rgb(C.rec);
  return [
    ['trash icon: camText2 on camBg (chosen)', ratio(t2, bg), 3],
    ['trash icon, the other choice: rec on camBg', ratio(rec, bg), 3],
    ['big ring percent: camText on camBg', ratio(w, bg), 4.5],
    ['Generating captions…: camText2 on camBg', ratio(t2, bg), 4.5],
    ['ring fill: accent on camBg (both rings)', ratio(acc, bg), 3],
    ['ring fill against its track: accent on camControl', ratio(acc, ctl), 3],
    ['ring track: camControl on camBg (decorative)', ratio(ctl, bg), 0],
    ['tab name idle: camText2 on camBg', ratio(t2, bg), 4.5],
    ['notice row words / Undo on camControl (v2)', ratio(acc, ctl), 4.5],
    ['card action: accent on camControl', ratio(acc, ctl), 4.5],
  ];
}
