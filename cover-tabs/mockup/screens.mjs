// screens.mjs - every export: the Layout and Text tabs, the colour row's states, the system picker, Save to Photos (saving, saved,
// the Photos primer, switched off, failed), the Free short pane, AX5, the anatomy overlays and the before/after board.
import { C, PANE, BASICS, geo, page, stripPage, pickerSheet, primerSheet, failAlert, ann, badge, box, colorRow, ty, over, ratio, rgb } from './lib.mjs';

const one = (id, name, html) => ({ id, name, w: 402, h: 874, scale: 3, html });
const PINK = '#FF6F91', TEAL = '#22C7B8', SAFFRON = '#F0B449';

const S = {
  C1: { tab: 'layout', aspect: 'tall', color: SAFFRON },
  C2: { tab: 'layout', aspect: 'wide', color: SAFFRON },
  C3: { tab: 'text', color: SAFFRON, saved: null },
  C4: { tab: 'text', color: TEAL, saved: TEAL, style: 'outline' },
  C5: { tab: 'text', color: PINK, saved: null, notice: ['Save this color for next time?', { label: 'Save color' }] },
  C6: { tab: 'text', color: PINK, saved: TEAL, notice: ['Replace your saved color with this one?', { label: 'Replace' }] },
  C7: { tab: 'text', color: PINK, saved: PINK, notice: ['Color saved.'] },
  C8: { tab: 'text', color: PINK, saved: null, sheet: pickerSheet() },
  S1: { tab: 'layout', color: SAFFRON, pill: 'saving' },
  S2: { tab: 'layout', color: SAFFRON, pill: 'saved', notice: ['Saved to Photos.'] },
  S3: { tab: 'layout', color: SAFFRON, sheet: primerSheet(false) },
  S4: { tab: 'layout', color: SAFFRON, sheet: primerSheet(true) },
  S5: { tab: 'layout', color: SAFFRON, sheet: failAlert() },
  F1: { short: true },
  F2: { short: true, kept: true },
  A1: { tab: 'text', color: SAFFRON, saved: TEAL, z: 'AX5' },
};

// ---- anatomy overlays (numbers from lib.mjs: geo() and PANE)
function textAnatomy() {
  const g = geo('L'); const top = g.bodyTop + PANE.tabsH;
  const fieldY = top + 10, stylesY = fieldY + 40 + 12, colorsY = stylesY + 44 + 12, sizeY = colorsY + 44 + 8;
  return [
    box(0, g.bodyTop, 402, PANE.tabsH, 'border-color:#E1573A'),
    ann(200, g.bodyTop + 8, `Tabs 36, packed left`, 'font-size:10px'),
    box(16, fieldY, 370, 40), box(16, stylesY, 352, 44), box(16, colorsY, 370, 44), box(16, sizeY, 370, 65),
    ann(8, 128, `<b>Text tab on 402 x 874, Large</b><br>body ${g.bodyH} = tabs 36 + content ${g.bodyH - 36}<br>10 top<br>field 40 (CoverTextButton)<br>12<br>styles 44: five 64 x 40 tiles, 8 apart, no names<br>12<br>colors 44: 8 cells of 44, divider 1 x 24 with 8 each side<br>8<br>Size slider 65 (PaneSlider)<br>10 bottom: ${10 + 40 + 12 + 44 + 12 + 44 + 8 + 65 + 10} in all, ${g.bodyH - 36 - (10 + 40 + 12 + 44 + 12 + 44 + 8 + 65 + 10)} to spare<br><br>Badges: VoiceOver order in the pane,<br>after the bar's name "Cover"`),
    badge(170, g.bodyTop + 8, 1), badge(383, fieldY + 10, 2), badge(383, stylesY + 12, 3), badge(-2, colorsY + 12, 4), badge(383, sizeY + 22, 5),
  ].join('');
}
function layoutAnatomy() {
  const g = geo('L'); const top = g.bodyTop + PANE.tabsH + 12;
  return [
    box(16, top, 370, 44), box(16, top + 52, 370, 44), box(16, top + 108, 370, 48),
    ann(8, 128, `<b>Layout tab, Large</b><br>12 top<br>Shape: PaneSegmented, full width 370, 30 drawn, 44 touch,<br>&nbsp;&nbsp;rectangle.portrait / rectangle glyphs 14<br>8<br>Crop row 44: label, compact stepper 148, Reset small<br>12<br>two hint lines, caption camText2 with a 14 pt glyph, 8 apart<br>12 bottom: 172 of ${g.bodyH - 36}, nothing scrolls`),
    box(282, 62 + 7, 112, 30, 'border-color:#E1573A'),
    ann(186, 112, 'Save to Photos: camControl face, 30 drawn, 44 touch,<br>footnoteBold, square.and.arrow.down 14 bold', 'font-size:10px'),
  ].join('');
}

// ---- the colour row drawn large, for engineers
function colorZoom() {
  const s = 2.4; const row = st => `<div style="width:370px;height:44px;transform:scale(${s});transform-origin:0 0">${colorRow(st)}</div>`;
  const line = (title, st, note) => `<div class="col" style="gap:10px"><div class="board-h">${title}</div>
    <div style="width:${370 * s}px;height:${44 * s}px;background:${C.camBg};border-radius:8px;padding:0">${row(st)}</div><div class="board-p">${note}</div></div>`;
  return `<div class="col" style="padding:40px;gap:30px;width:${370 * s + 80}px;background:#0E0E0E">
    <div class="board-title">The color row, 2.4x</div>
    <div class="board-p" style="max-width:820px">Eight 44 pt cells in one row: More colors (the hue ring, opens the iOS picker), the saved color, a 1 pt divider, then six basics: ${BASICS.map(b => b[0] + ' ' + b[1]).join(', ')}. Discs 28 with a 1 pt camLine rim; the chosen one inside a 2 pt white ring of 36.</div>
    ${line('1. A basic color chosen, nothing saved yet', { color: SAFFRON, saved: null }, 'The saved slot is a dashed 28 circle (1.5 pt camText2) with a plus 12. A tap on it opens the picker, as More colors does.')}
    ${line('2. A color from the picker, not saved', { color: PINK, saved: null }, 'The hue ring shows the color in its middle (18 pt disc) and wears the white ring. The notice "Save this color for next time?" stands above the bar.')}
    ${line('3. The saved color in use', { color: TEAL, saved: TEAL }, 'The saved slot is a plain disc of that color and wears the ring; the hue ring\'s middle goes back to camBg.')}
    ${line('4. A basic chosen, a color saved', { color: '#FFFFFF', saved: TEAL }, 'White chosen. The saved disc waits next to the hue ring, one tap away.')}
  </div>`;
}

// ---- board
const img = (src, w, h) => `<img src="assets/images/${src}" style="width:${w}px;height:${h}px;display:block;border-radius:6px">`;
const scaled = (html, s) => `<div style="width:${402 * s}px;height:${874 * s}px;overflow:hidden;border-radius:6px"><div style="transform:scale(${s});transform-origin:0 0;width:402px;height:874px">${html}</div></div>`;
const cap = (tag, title, text, w) => `<div class="col" style="gap:6px;width:${w}px"><div><span class="tag ${tag === 'Now' ? 'old' : ''}">${tag}</span></div><div class="board-h">${title}</div>${text ? `<div class="board-p">${text}</div>` : ''}</div>`;
function board() {
  const s = 0.62, W = 402 * s, H = 874 * s;
  const cell = (tag, title, text, inner) => `<div class="col" style="gap:8px;width:${W}px">${cap(tag, title, text, W)}<div style="flex:1"></div>${inner}</div>`;
  return `<div class="col" style="padding:40px;gap:26px;width:${80 + W * 5 + 20 * 4}px;background:#0E0E0E">
  <div class="board-title">Edit page, the Cover pane with tabs</div>
  <div class="board-p" style="max-width:${W * 5}px">Now one long pane: the style tiles are cut at the bottom before a scroll, and the crop hint is cut at the top after it. Proposed: Cover is Pro, so Free gets the short pane. On Pro, two tabs, Layout and Text, each fitting the pane on this phone at Large with nothing cut. The color row gets six basics, More colors (the iOS picker) and one saved color. Save to Photos sits in the top bar where Export is, and says Saved.</div>
  <div class="row" style="gap:20px;align-items:stretch">
    ${cell('Now', 'Cover, at the top', 'Simulator, 402 x 874. The style tiles are cut.', img('cover-tall-top-upright-take-sim.png', W, H))}
    ${cell('Now', 'Cover, scrolled', 'The crop hint is cut at the top.', img('cover-tall-scrolled-upright-take-sim.png', W, H))}
    ${cell('Proposed', 'Layout tab', 'Shape, Crop and the two how-to lines. Save to Photos at the top right.', scaled(page(S.C1), s))}
    ${cell('Proposed', 'Text tab', 'Text, five styles, the color row, Size. All of it shows.', scaled(page(S.C3), s))}
    ${cell('Proposed', 'Free: the short pane', 'Cover is Pro now, like Captions and B-Roll.', scaled(page(S.F1), s))}
  </div>
  <div class="row" style="gap:20px;align-items:stretch">
    ${cell('Proposed', 'Picker open', 'More colors opens the iOS picker; the title changes color live.', scaled(page(S.C8), s))}
    ${cell('Proposed', 'A new color: save it?', 'After the picker closes, one question with a Save color button.', scaled(page(S.C5), s))}
    ${cell('Proposed', 'Saved color in use', 'The saved color sits next to More colors.', scaled(page(S.C4), s))}
    ${cell('Proposed', 'Saving', 'The pill shows the work.', scaled(page(S.S1), s))}
    ${cell('Proposed', 'Saved', 'The pill says Saved; the notice says where.', scaled(page(S.S2), s))}
  </div></div>`;
}

export const SCREENS = [
  one('C1-layout-tall', 'Cover, Layout tab, 9:16 Tall', page(S.C1)),
  one('C2-layout-wide', 'Cover, Layout tab, 16:9 Wide', page(S.C2)),
  one('C3-text-basic-nothing-saved', 'Cover, Text tab, a basic color, nothing saved yet', page(S.C3)),
  one('C4-text-saved-color-in-use', 'Cover, Text tab, the saved color in use', page(S.C4)),
  one('C5-text-new-color-save-ask', 'Cover, Text tab, a color from the picker: Save color', page(S.C5)),
  one('C6-text-new-color-replace-ask', 'Cover, Text tab, a new color when one is saved: Replace', page(S.C6)),
  one('C7-text-color-saved', 'Cover, Text tab, after Save color', page(S.C7)),
  one('C8-picker-open', 'Cover, the iOS color picker open (sketch)', page(S.C8)),
  one('S1-save-saving', 'Save to Photos: saving', page(S.S1)),
  one('S2-save-saved', 'Save to Photos: saved', page(S.S2)),
  one('S3-photos-primer', 'Save to Photos: Photos not asked yet, the primer', page(S.S3)),
  one('S4-photos-switched-off', 'Save to Photos: Photos switched off', page(S.S4)),
  one('S5-save-failed', 'Save to Photos: failed', page(S.S5)),
  one('F0-free-strip-cover-pro', 'Free: the tool strip, Cover wears PRO', stripPage()),
  one('F1-free-short-pane', 'Free: the Cover short pane', page(S.F1)),
  one('F2-free-short-pane-kept', 'Free: the Cover short pane on a take with a cover', page(S.F2)),
  one('A1-text-ax5', 'Cover, Text tab at AX5', page(S.A1)),
  one('A2-text-ax5-scrolled', 'Cover, Text tab at AX5, scrolled to the end', page({ ...S.A1, scroll: 9999 })),
  one('N1-text-anatomy', 'Text tab anatomy', page({ ...S.C3, overlay: textAnatomy() })),
  one('N2-layout-anatomy', 'Layout tab anatomy', page({ ...S.C1, overlay: layoutAnatomy() })),
  { id: 'N3-color-row', name: 'The color row, large', w: Math.ceil(370 * 2.4 + 80), h: 'auto', scale: 2, html: colorZoom() },
  { id: '00-board-cover', name: 'Cover before and after', w: Math.ceil(80 + 402 * 0.62 * 5 + 80), h: 'auto', scale: 2, html: board() },
];

export function contrast() {
  const bg = rgb(C.camBg), W = [255, 255, 255];
  const rows = [
    ['hint caption camText2 on camBg', ratio(over(W, 0.79, bg), bg), 4.5],
    ['tab, inactive camText2 on camBg', ratio(over(W, 0.79, bg), bg), 4.5],
    ['Save to Photos words on camControl', ratio(W, over(W, 0.18, bg)), 4.5],
    ['empty saved slot ring camText2 on camBg (non-text)', ratio(over(W, 0.79, bg), bg), 3],
    ['chosen ring white on camBg (non-text)', ratio(W, bg), 3],
    ['notice action accent on camControl', ratio(rgb('#F0B449'), over(W, 0.18, bg)), 4.5],
  ];
  for (const [n, h] of BASICS) rows.push([`disc ${n} vs camBg (non-text; the rim covers what is low)`, ratio(rgb(h), bg), 0]);
  for (const [n, h] of [...BASICS, ['Pink (custom)', PINK], ['Teal (custom)', TEAL]]) {
    const light = (0.299 * rgb(h)[0] + 0.587 * rgb(h)[1] + 0.114 * rgb(h)[2]) / 255 > 0.5;
    const band = light ? over([0, 0, 0], 0.8, W) : over(W, 0.92, [0, 0, 0]);
    rows.push([`Band: ${n} letters on its band over a white picture`, ratio(rgb(h), band), 3]);
  }
  return rows;
}
