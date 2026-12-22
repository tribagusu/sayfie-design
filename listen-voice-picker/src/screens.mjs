// screens.mjs - the revised voice sheet and the floating "Paused" pill (founder, 2026-12-17; Gilfoyle's calls on the open points).
// Pro: 232 of 300 credits, Curtis selected. Favorites start as Avery, Curtis, Zadie, Zoe. iPhone voice: Female (Ava, Enhanced).
import { C, setZ, setFrame, listenBar, readingList, voiceBar, BAR, screen, scrim, fittedSheet, confirmBody } from './lib.mjs';
import * as L from './lib.mjs';
import { dock, dockAlone, pill } from './dock.mjs';
import { sheet, aiBody, iphoneBody, SHEET_TOP, oldRow, group, selectButton, strip } from './sheet.mjs';

export const SCREENS = [];
const F390 = { w: 390, h: 844 }, FSE = { w: 375, h: 667, se: true }, F393 = { w: 393, h: 852 };
const add = (id, name, fn, o) => {
  o = o || {}; setFrame(o.frame || F390); setZ(o.z || 'L');
  SCREENS.push(Object.assign({ id, name, html: fn(), w: (o.frame || F390).w, h: (o.frame || F390).h }, o));
  setFrame(F390); setZ('L');
};
const blackTop = () => `<div class="abs" style="left:0;top:0;width:${L.W}px;height:${L.H}px;background:#000"></div>`;
const CURTIS = { name: 'Curtis', ai: true }, AVA = { name: 'Ava', ai: false }, SEB = { name: 'Sebastian', ai: true };
const mark = (html, name) => html.replace(`data-name="${name}"`, `id="scrollMark" data-name="${name}"`);

// ---------- the voice sheet
const aiSheet = (o, se) => screen(blackTop() + sheet(Object.assign({ top: SHEET_TOP(se), strip: o.free ? AVA : (o.stripVoice || CURTIS), body: aiBody(o) }, o)));
for (const [sfx, fr, se] of [['', F390, false], ['-se', FSE, true]]) {
  add(`01-ai-top${sfx}`, `AI tab at the top (${fr.w} x ${fr.h}): strip, credits, filters, Favorites, the start of All voices; Curtis Selected`, () =>
    aiSheet({ sel: 'Curtis', allCount: 8 }, se), { frame: fr });
  add(`02-ai-scrolled${sfx}`, `AI tab scrolled into All voices (${fr.w} x ${fr.h}): the bar, the tabs and the strip stay; Curtis is Selected here too; Cordelia plays`, () =>
    mark(aiSheet({ sel: 'Curtis', allFrom: 'Bryce', allCount: 22, scrollTo: 'scrollMark', off: 0, playing: 'Cordelia' }, se), 'Claire'), { frame: fr });
  add(`03-iphone${sfx}`, `iPhone tab (${fr.w} x ${fr.h}): the same strip, play for a sample, Select on the right`, () =>
    screen(blackTop() + sheet({ top: SHEET_TOP(se), tab: 'iphone', strip: AVA, body: iphoneBody({ sel: 'Female', footer: 'The iPhone voice reads any sentence that has no AI audio yet.', link: 'How to get Tom' }) })), { frame: fr });
  add(`04-free${sfx}`, `Free (${fr.w} x ${fr.h}): the Pro band scrolls with the list, every button reads Select, nothing is Selected; Select opens Get Pro`, () =>
    aiSheet({ free: true, trialOffer: true, allCount: 8, playing: 'Zadie', playingIn: 'fav' }, se), { frame: fr });
}
add('05-just-selected', 'Select tapped on Celeste (no audio made yet): her button turns saffron and reads Selected, Curtis goes back to Select, the strip says Celeste at once', () =>
  mark(aiSheet({ sel: 'Celeste', stripVoice: { name: 'Celeste', ai: true }, allFrom: 'Bryce', allCount: 22, scrollTo: 'scrollMark', off: 0 }), 'Carter'));
add('06-change-confirm', 'Select on Alistair while the script has Curtis audio: the cost confirmation opens; Alistair stays "Select" until it is confirmed', () => {
  const s = mark(sheet({ top: SHEET_TOP(false), strip: CURTIS, scrollTo: 'scrollMark', off: 8, body: aiBody({ sel: 'Curtis', allCount: 8, states: { Alistair: 'pressed' } }) }), 'Alistair');
  const conf = fittedSheet(confirmBody({
    title: 'Make the AI voice with Alistair', voice: { name: 'Alistair', a: 'UK', g: 'M' }, change: false, left: 232, total: 300, uses: 14,
    extra: "Curtis's audio stays on your phone, so going back to Curtis is free.", primary: 'Make with Alistair',
  }), 41);
  return screen(blackTop() + s + scrim(40, 0.5) + conf);
});
add('07-ax5', 'AX5 (390): the strip and the pinned controls stop at AX1 and wrap; in a row the Select button moves under the flag and gender line', () =>
  aiSheet({ sel: 'Curtis', allCount: 3, scrollTo: 'hFav', off: 0 }), { z: 'AX5' });

// ---------- Listen with the floating "Paused" pill
const S = [
  'Hello everyone, and welcome to our small coffee shop.',
  'My name is Sari, and today I want to tell you our story.',
  'Our shop is in Bandung, a city in the mountains of West Java.',
  'The air here is cool, and coffee grows very well on the hills around the city.',
  'My father was a coffee farmer for thirty years.',
  'When I was a child, I helped him in the garden every weekend.',
  'I did not like it very much.',
  'The work was hard, and the mornings were cold.',
  'But I loved the smell when my mother roasted the beans in the kitchen.',
  'Today we roast our own beans every morning.',
  'Every cup we serve starts with that same smell.',
];
const rows = cur => S.map((t, i) => ({ t, cur: i === cur, id: i === cur ? 'cur' : '' }));
const PRO = { left: 232, total: 300, label: 'Voice' }, TRIAL = { left: 50, total: 50, label: 'Voice' }, FREE = { free: true, label: 'Voice' };
export const NOTE_CALL = 'Paused: a call came in.', NOTE_PHONES = 'Paused: the headphones went away.';
const DUR = S.map(t => t.length / 15), TOTAL = DUR.reduce((a, b) => a + b, 0);
const mss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const pos = (i, part) => { const at = DUR.slice(0, i).reduce((a, b) => a + b, 0) + DUR[i] * (part || 0); return [mss(at), mss(TOTAL), at / TOTAL]; };
const fadeEl = () => `<div id="fade" class="abs" style="left:0;width:${L.W}px;top:0;bottom:0;z-index:24;pointer-events:none"></div>`;

function listen(o) {
  const d = dock(o.dock);
  const top = L.H - 160;
  const bar = o.bar ? voiceBar(o.bar, top) : '';
  return screen(listenBar({ chip: o.chip, hair: true }) + readingList(o.rows, { bottom: top }) + d.html + (o.note && !o.bar ? fadeEl() : '') + bar + (o.note ? pill(o.note, { cap: o.dock.cap }) : ''));
}
add('10-paused-call', 'Paused by a call (390): the pill floats 10 pt above the dock, the dock keeps its one voice line, the sentence stays clear', () => listen({
  chip: FREE, rows: rows(2), note: NOTE_CALL, dock: { playing: false, speed: '0.9x', pos: pos(2, 0.3), voice: AVA },
}));
add('11-paused-se-long', 'iPhone SE (375 x 667), the longest note: one line in the pill; the dock does not grow', () => listen({
  chip: TRIAL, rows: rows(4), note: NOTE_PHONES, dock: { playing: false, speed: '0.75x', pos: pos(4, 0.2), voice: SEB },
}), { frame: FSE });
add('12-paused-with-bar', 'Pro with the voice bar showing: the pill sits 8 pt above the bar, both in the list\'s bottom inset', () => listen({
  chip: PRO, rows: rows(3), note: NOTE_PHONES, bar: BAR('none', { voice: 'Curtis', c: 14 }), dock: { playing: false, speed: '1x', pos: pos(3, 0.4), voice: AVA },
}));
add('13-paused-se-with-bar', 'iPhone SE with the voice bar and the long note: the tightest case', () => listen({
  chip: TRIAL, rows: rows(3), note: NOTE_PHONES, bar: BAR('none', { voice: 'Sebastian', c: 14 }), dock: { playing: false, speed: '1x', pos: pos(3, 0.4), voice: AVA },
}), { frame: FSE });
add('14-paused-ax5', 'AX5 (390): the pill stops at xxLarge with the dock', () => {
  const d = dock({ playing: false, speed: '1x', pos: pos(0, 0), voice: CURTIS, cap: true });
  return screen(listenBar({ chip: PRO, hair: true }) + readingList(rows(0).map((r, i) => i === 0 ? Object.assign(r, { word: 'welcome' }) : r), { bottom: L.H - 220 }) + d.html + fadeEl() + pill(NOTE_PHONES, { cap: true }));
}, { z: 'AX5' });

// ---------- the board
const lab = (k, p) => `<div class="col" style="gap:3px;margin:0 0 10px 0"><span class="board-k">${k}</span>${p ? `<span class="board-p">${p}</span>` : ''}</div>`;
const tile = (k, p, body, w) => `<div class="col" style="${w ? `width:${w}px` : ''}">${lab(k, p)}${body}</div>`;
const onSheet = (inner, w) => `<div style="width:${w}px;background:${C.camBg};padding:12px 16px;border-radius:10px">${inner}</div>`;

add('20-board', 'Board: the old and the new row, the Select states, the strip, the fit at 320, 375 and 390, the pill', () => {
  const sample = [{ name: 'Curtis', g: 'M', a: 'US', fav: true, sel: true, state: 'selected' }, { name: 'Seraphine', g: 'F', a: 'AU', fav: false }, { name: 'Alistair', g: 'M', a: 'UK', fav: false, playing: true }];
  const oldG = `<div class="col" style="background:${C.ctlOnCamBg};border-radius:8px;overflow:hidden">${sample.map((v, i) => (i ? `<div style="height:1px;margin-left:58px;background:${C.line}"></div>` : '') + oldRow(v)).join('')}</div>`;
  const before = tile('BEFORE (record 0163, as built)', 'Tap the row to choose; a saffron check after the name. Gender and flag in their own columns.', onSheet(oldG, 390), 390);
  const after = tile('AFTER', 'Tap Select to choose; the row body does nothing. Flag and gender under the name. Star, then Select.', onSheet(group(sample), 390), 390);
  const anat = `${onSheet(group([{ name: 'Seraphine', g: 'F', a: 'AU', fav: true, state: 'normal' }], { targets: true }), 390)}
    <div class="col" style="gap:6px;margin-top:12px">
    ${['disc 44 (36 face) | 8 | name 15 SemiBold camText, over flag 13 + 6 + gender 12 Medium camText2 | 4 | star 44 | 2 | Select | 8',
       'Select: EditButtonStyle small: face 30 tall, radius 8, side padding 10, footnoteStrong 13, 44 pt touch height',
       'Select width = the width of "Selected" (a hidden label under the shown one), so the column never moves: <b data-measure="mSel"></b>',
       'Row min height 56, group #434343 (camControl on camBg), hairline inset 58'].map(t => `<span class="board-p">${t}</span>`).join('')}</div>
    <div class="abs" style="left:-9999px;top:0"><span id="mSel" style="display:inline-flex">${selectButton('selected')}</span></div>`;
  const st = (k, s) => `<div class="col" style="gap:8px;align-items:flex-start;width:170px"><div style="background:${C.ctlOnCamBg};padding:4px 10px;border-radius:8px">${selectButton(s)}</div><span class="board-p" style="font-size:12px">${k}</span></div>`;
  const states = `<div class="row" style="gap:14px;flex-wrap:wrap">${st('Normal: camControl face, camText', 'normal')}${st('Pressed: opacity 0.7 (EditButtonStyle)', 'pressed')}${st('Selected: accent face, accentInk', 'selected')}${st('Selected, pressed: accentDark', 'selectedPressed')}${st('Disabled: 0.45. Not used in this sheet', 'disabled')}</div>`;
  const fitCol = (w, n) => { setFrame({ w, h: 844 }); const g = onSheet(group([{ name: n, g: 'F', a: 'AU', fav: true, state: 'selected' }]), w); setFrame(F393); return tile(`${w} pt wide, Large: "${n}", the longest name`, '', g, w); };
  const fits = `<div class="row" style="gap:28px;flex-wrap:wrap;align-items:flex-start">${fitCol(320, 'Seraphine')}${fitCol(375, 'Seraphine')}${fitCol(390, 'Seraphine')}</div>`;
  const sw = inner => `<div style="width:390px;background:${C.camBg};padding:0 16px 8px 16px;border-radius:10px;overflow:hidden">${inner}</div>`;
  const strips = `<div class="row" style="gap:28px;flex-wrap:wrap">
    ${tile('Strip, AI tab', 'Fixed under the tabs. Name 13 SemiBold camText, " · AI voice" 13 Medium camText2, 30 from the edge, hairline under.', sw(strip(CURTIS, { targets: true })), 390)}
    ${tile('Strip, iPhone tab', 'The same strip; it names the tab\'s own choice.', sw(strip(AVA)), 390)}</div>`;
  const pills = `<div class="row" style="gap:28px;flex-wrap:wrap;align-items:flex-start">
    ${tile('BEFORE: the note in the dock', 'It shared the voice line and stacked when long (+19 pt).', dockAlone({ playing: false, speed: '0.9x', pos: pos(2, 0.3), voice: SEB, note: NOTE_PHONES }, 390), 390)}
    ${tile('AFTER: the pill above the dock', 'Capsule 32 tall, radius 16, camControl on black, 1 pt camLine edge, shadow; 13 SemiBold camText; centred, 10 pt above the dock.',
      `<div class="col" style="width:390px;background:#000;border-radius:10px;overflow:hidden;padding-top:16px"><div class="row" style="justify-content:center;padding-bottom:10px">${pill(NOTE_PHONES, { inline: true, width: 390 })}</div>${dockAlone({ playing: false, speed: '0.9x', pos: pos(2, 0.3), voice: SEB }, 390)}</div>`, 390)}</div>`;
  return `<div class="col" style="width:1300px;padding:30px;gap:34px;background:#0E0E0E;position:relative">
    <div class="col" style="gap:6px"><span class="board-title">Voice sheet: Select, the strip, Favorites and All voices</span><span class="board-p">Founder 2026-12-17. Choosing moves from a row tap to a Select button; the selected voice is named in a strip that never scrolls; the note about a system pause floats above the dock.</span></div>
    <div class="col" style="gap:12px"><span class="board-h">The row, before and after</span><div class="row" style="gap:40px;flex-wrap:wrap">${before}${after}</div></div>
    <div class="col" style="gap:12px"><span class="board-h">Anatomy (dashed: touch targets)</span>${anat}</div>
    <div class="col" style="gap:12px"><span class="board-h">Select button states</span>${states}</div>
    <div class="col" style="gap:12px"><span class="board-h">Fit: the longest name with star and Select (ROW in the build log)</span>${fits}</div>
    <div class="col" style="gap:12px"><span class="board-h">The strip</span>${strips}</div>
    <div class="col" style="gap:12px"><span class="board-h">Paused: from the dock to a pill</span>${pills}</div></div>`;
}, { frame: F393, w: 1360, h: 'auto' });
