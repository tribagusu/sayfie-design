// screens.mjs - every export: the three tabs of the Captions pane, the listening state, the page after Delete, the small phone, AX5,
// the Delete and slider variants, the anatomy, and the before/after board.
import { C, BIG, SMALL, PANE, geo, page, today, deleted, ann, badge, HIGH, over, ratio, rgb } from '../lib.mjs';

const one = (id, name, html, d = BIG) => ({ id, name, w: d.w, h: d.h, scale: 3, html });
const S = {
  style: { tab: 0 }, styleL: { tab: 0, listening: 42 }, text: { tab: 1, part: 0 }, layout: { tab: 1, part: 1 }, color: { tab: 1, part: 2 },
  lines: { tab: 2 }, linesL: { tab: 2, listening: 42 },
};
const sm = o => ({ ...o, d: SMALL });

// ---- board helpers
const scaled = (html, s, d = BIG, cropTop = 0) => `<div style="width:${d.w * s}px;height:${(d.h - cropTop) * s}px;overflow:hidden;border-radius:6px;flex:none"><div style="transform:scale(${s}) translateY(${-cropTop}px);transform-origin:0 0;width:${d.w}px;height:${d.h}px">${html}</div></div>`;
const cell = (tag, title, text, inner, w) => `<div class="col" style="gap:8px;width:${w}px;flex:none"><div class="col" style="gap:6px"><div><span class="tag ${tag === 'Now' ? 'old' : tag === 'Other' ? 'alt' : ''}">${tag}</span></div><div class="board-h">${title}</div><div class="board-p">${text}</div></div><div style="flex:1"></div>${inner}</div>`;
const row = cells => `<div class="row" style="gap:24px;align-items:stretch">${cells.join('')}</div>`;
const title = (t, p) => `<div class="col" style="gap:8px;max-width:1100px"><div class="board-title">${t}</div><div class="board-p">${p}</div></div>`;

function board() {
  const s = 0.72, w = BIG.w * s;
  const c = (tag, t, p, html, d) => cell(tag, t, p, scaled(html, s, d), w);
  return `<div class="col" style="padding:32px;gap:32px;width:1650px">
  ${title('Captions: three tabs, and Delete always in view', 'Red tags are today, redrawn from the code. Yellow tags are the proposal. All at 402 x 874.')}
  ${row([
    c('Now', 'Captions', 'A switch first. The Lines row is cut at the bottom.', today({})),
    c('Now', 'Customize', 'Its own page, with three tabs.', today({ state: 'customize' })),
    c('Now', 'Lines', 'Its own page.', today({ state: 'lines' })),
    c('Proposed', 'Style', 'The first screen. No switch: opening Captions makes them.', page(S.style)),
    c('Proposed', 'Style, while Sayfie listens', 'Delete is there from the start. A tap stops the listen.', page(S.styleL)),
  ])}
  ${row([
    c('Proposed', 'Customize, Text', 'Text, Layout and Color are one segmented control.', page(S.text)),
    c('Proposed', 'Customize, Layout', 'Name, slider and value share one row, so all three fit.', page(S.layout)),
    c('Proposed', 'Customize, Color', 'Ten colors in two rows.', page(S.color)),
    c('Proposed', 'Lines', 'The list scrolls under Delete. A tap on a line opens its editor.', page(S.lines)),
    c('Proposed', 'After Delete', 'The pane closes and the captions are gone. Undo brings them back.', deleted()),
  ])}</div>`;
}

// ---- the choices: the pane's part of the page only, at full size
function choices() {
  const cut = d => geo(d).bodyTop;
  const c = (tag, t, p, o) => cell(tag, t, p, scaled(page(o), 1, o.d || BIG, cut(o.d || BIG)), (o.d || BIG).w);
  return `<div class="col" style="padding:32px;gap:36px;width:1760px">
  ${title('Two choices: the Delete button and the sliders', 'Only the pane is shown, at its real size. Everything else on the page is the same.')}
  ${row([
    c('Proposed', 'Small Delete, sliders in rows', '402 x 874. Everything shows. Nothing scrolls.', S.layout),
    c('Other', 'Wide Delete, sliders in rows', '402 x 874. Everything just fits today. It will not once the time ruler lands.', { ...S.layout, del: 'full' }),
    c('Other', 'Wide Delete, sliders as built', '402 x 874. The third slider is out of sight, and a drag on a slider does not scroll.', { ...S.layout, del: 'full', sliders: 'built' }),
    c('Other', 'Wide Delete, Style', '402 x 874. It fits, but red stands right above the check mark.', { ...S.style, del: 'full' }),
  ])}
  ${row([
    c('Proposed', 'Small Delete, sliders in rows', '375 x 667. Everything shows. Nothing scrolls.', sm(S.layout)),
    c('Other', 'Wide Delete, sliders in rows', '375 x 667. Position runs 8 pt under Delete.', sm({ ...S.layout, del: 'full' })),
    c('Other', 'Wide Delete, sliders as built', '375 x 667. Size is cut and Position is out of sight.', sm({ ...S.layout, del: 'full', sliders: 'built' })),
    c('Other', 'Wide Delete, while listening', '375 x 667. The style names are tight against Delete.', sm({ ...S.styleL, del: 'full' })),
  ])}</div>`;
}

// ---- sizes and VoiceOver order, beside the pane
function anatomy() {
  const g = geo(BIG), cut = g.bodyTop; const B = (x, y, n) => badge(x, y - 0, n);
  const pane = (o, marks) => scaled(page({ ...o, overlay: marks }), 1.35, BIG, cut);
  const y = g.bodyTop, dy = y + g.bodyH - 36;
  const notes = (t, rows) => `<div class="col" style="gap:8px;width:300px"><div class="board-h">${t}</div><div class="board-p" style="white-space:pre-line">${rows.join('\n')}</div></div>`;
  const tabB = B(65, y + 8, 1) + B(178, y + 8, 2) + B(253, y + 8, 3);
  return `<div class="col" style="padding:32px;gap:28px;width:960px">
  ${title('Sizes and VoiceOver order', 'Points, at the Large text size. The numbers are the order VoiceOver reads the pane in.')}
  ${row([pane(S.style, tabB + B(16, y + 36 + 8, 4) + B(96, y + 44, 5) + B(176, y + 44, 6) + B(290, dy + 5, 7)), notes('Style', [`Pane ${g.bodyH} today, 240 with the time ruler and on a small phone.`, 'Tabs 36 (PaneTabs).', 'Style tiles 72 x 48, 8 apart, 12 above.', 'Name 6 under the tile.', 'Delete button 30 drawn, 44 to the touch, centered, 6 above the bar. So its band is 36.', 'Bar 48.'])])}
  ${row([pane(S.layout, tabB + B(97, y + 46, 4) + B(230, y + 46, 5) + B(346, y + 46, 6) + B(309, y + 84, 7) + B(309, y + 128, 8) + B(309, y + 172, 9) + B(290, dy + 5, 10)), notes('Customize', ['Segmented control: band 36, face 30, 5 above.', 'Three rows of 44.', 'Name 106, 12, slider, 12, value 68 at the right.', 'So the three sliders start and end at the same place.', 'Each slider is one VoiceOver stop, with its name and value.'])])}
  ${row([pane(S.lines, tabB + B(290, dy + 5, 5) + B(253, y + 98, 4)), notes('Lines', ['4 is the list: the count first, then each line and its edit button.', 'Rows 44, sentence headers 31.', 'A 1 pt line 6 above Delete, only here, because the list runs under it. The button does not move.', 'The line being spoken stays in the middle.'])])}</div>`;
}

const board2 = (id, name, w, html) => ({ id, name, w, h: 'auto', scale: 2, html });
export const SCREENS = [
  board2('00-board-captions', 'Board', 1650, board()),
  one('01-style', 'Style', page(S.style)),
  one('02-style-listening', 'Style, listening', page(S.styleL)),
  one('03a-customize-text', 'Customize, Text', page(S.text)),
  one('03b-customize-layout', 'Customize, Layout', page(S.layout)),
  one('03c-customize-color', 'Customize, Color', page(S.color)),
  one('04-lines', 'Lines', page(S.lines)),
  one('04b-lines-listening', 'Lines, listening', page(S.linesL)),
  one('05-after-delete', 'After Delete', deleted()),
  one('06a-small-style', 'Small phone, Style', page(sm(S.style)), SMALL),
  one('06b-small-customize-layout', 'Small phone, Layout', page(sm(S.layout)), SMALL),
  one('06c-small-style-listening', 'Small phone, listening', page(sm(S.styleL)), SMALL),
  one('06d-small-customize-color', 'Small phone, Color', page(sm(S.color)), SMALL),
  one('06e-small-lines', 'Small phone, Lines', page(sm(S.lines)), SMALL),
  one('07-style-ax5', 'Style, AX5', page({ ...S.style, z: 'AX5' })),
  one('07b-small-style-ax5', 'Small phone, AX5', page(sm({ ...S.style, z: 'AX5' })), SMALL),
  board2('08-choices-delete-and-sliders', 'Choices', 1760, choices()),
  board2('09-sizes', 'Sizes', 960, anatomy()),
  // measured only, not exported: Text on the small phone and every tab with the time ruler
  ...['text', 'layout', 'color', 'style', 'styleL'].map(k => ({ ...one('m-ruler-' + k, k, page({ ...S[k], ruler: true })), measure: true })),
  { ...one('m-small-text', 'text', page(sm(S.text)), SMALL), measure: true },
  ...['text', 'layout', 'color', 'lines', 'styleL'].flatMap(k => [BIG, SMALL].map(d => ({ ...one(`m-wide-${k}-${d.w}`, k, page({ ...S[k], d, del: 'full' }), d), measure: true }))),
  ...[BIG, SMALL].map(d => ({ ...one(`m-built-sliders-slim-${d.w}`, 'x', page({ ...S.layout, d, sliders: 'built' }), d), measure: true })),
];

export function contrast() {
  const bg = rgb(C.camBg), w = [255, 255, 255], t2 = over(w, 0.79, bg), ctl = over(w, 0.18, bg), rec = rgb(C.rec), acc = rgb(C.acc);
  return [
    ['Delete captions, words and trash, rec on camBg', ratio(rec, bg), 4.5], ['Delete outline, rec on camBg', ratio(rec, bg), 3],
    ['tab name active, camText on camBg', ratio(w, bg), 4.5], ['tab name idle, value, count, camText2 on camBg', ratio(t2, bg), 4.5],
    ['segmented, chosen: camBg on white', ratio(bg, w), 4.5], ['segmented, others: camText2 on camControl', ratio(over(w, 0.79, ctl), ctl), 4.5],
    ['listening title, camText on camControl', ratio(w, ctl), 4.5], ['listening percent and privacy line, camText2 on camControl', ratio(over(w, 0.79, ctl), ctl), 4.5],
    ['waveform, accent on camControl', ratio(acc, ctl), 3], ['current line time, accent on camControl', ratio(acc, ctl), 4.5],
    ['slider fill, accent on camBg', ratio(acc, bg), 3], ['slider rail, white 20% on camBg', ratio(over(w, 0.2, bg), bg), 0],
    ['check mark, accent on camBg', ratio(acc, bg), 3], ['playing caption block, accentInk on accent', ratio(rgb(C.ink), acc), 4.5],
    ['notice and Undo, accent on black', ratio(acc, [0, 0, 0]), 4.5], ['notice text, white on black', ratio(w, [0, 0, 0]), 4.5],
    ...HIGH.map(([n, h]) => ['highlight disc ' + n + ' on camBg', ratio(rgb(h), bg), 3]),
  ];
}
