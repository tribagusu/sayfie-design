// screens.mjs - listen-voice-ready (founder's walk on the XR, 2026-12-18, with Gilfoyle's defaults).
// The script: Curtis made for all 30 sentences, then Zadie made for 12 of 30; Zadie is selected. iPhone voices: Female (Ava, Enhanced), Male (Aaron, Basic).
import { C, setZ, setFrame, listenBar, readingList, voiceBar, BAR, screen, scrim, fittedSheet, confirmBody, ty, sym } from './lib.mjs';
import * as L from './lib.mjs';
import { dock, dockAlone, pill } from './dock.mjs';
import { sheet, aiBody, SHEET_TOP, group } from './sheet.mjs';
import { chip, chipRow, iosMenu, voiceMenuItems, madeBadge, filters3, noticeBand, AGE_COUNT, GENDER_COUNT } from './ready.mjs';

export const SCREENS = [];
const F390 = { w: 390, h: 844 }, FSE = { w: 375, h: 667, se: true }, F393 = { w: 393, h: 852 };
const add = (id, name, fn, o) => {
  o = o || {}; setFrame(o.frame || F390); setZ(o.z || 'L');
  SCREENS.push(Object.assign({ id, name, html: fn(), w: (o.frame || F390).w, h: (o.frame || F390).h }, o));
  setFrame(F390); setZ('L');
};
const ZADIE = { name: 'Zadie', ai: true }, CURTIS = { name: 'Curtis', ai: true }, AVA = { name: 'Ava', ai: false }, SAM = { name: 'Samantha', ai: false };
const PRO = { left: 232, total: 300, label: 'Voice' }, FREE = { free: true, label: 'Voice' };
const NOTE_CALL = 'Paused: a call came in.', NOTE_PHONES = 'Paused: the headphones went away.';
const MENU_PRO = { ai: [{ name: 'Curtis', made: 30, total: 30 }, { name: 'Zadie', made: 12, total: 30 }], aiSel: 'Zadie', iphone: [{ name: 'Ava', label: 'Female', quality: 'Enhanced' }, { name: 'Aaron', label: 'Male', quality: 'Basic' }], iphoneSel: 'Ava' };

// ---------- Listen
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
const rows = (cur, o) => S.map((t, i) => ({ t, cur: i === cur, id: i === cur ? 'cur' : '', mark: o && o.notMadeFrom != null && i >= o.notMadeFrom ? 'notmade' : undefined }));
const DUR = S.map(t => t.length / 15), TOTAL = DUR.reduce((a, b) => a + b, 0);
const mss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const pos = (i, part) => { const at = DUR.slice(0, i).reduce((a, b) => a + b, 0) + DUR[i] * (part || 0); return [mss(at), mss(TOTAL), at / TOTAL]; };
const fadeEl = () => `<div id="fade" class="abs" style="left:0;width:${L.W}px;top:0;bottom:0;z-index:24;pointer-events:none"></div>`;

// o: { chip:toolbar, voice, rows, note, bar, dock, cap, menu, above, noChip }
function listen(o) {
  const d = dock(Object.assign({}, o.dock, { cap: o.cap }));
  const top = L.H - 160;
  const bar = o.bar ? voiceBar(o.bar, top).replace(/<div id="fade"[^>]*><\/div>/, '') : '';
  const cr = o.noChip ? '' : chipRow(o.voice, { cap: o.cap, pressed: o.pressed, targets: o.targets });
  const menu = o.menu ? iosMenu(voiceMenuItems(o.menu), { anchor: 'chip1', right: 12, bottom: 200, w: o.menuW || 250 }) : '';
  return screen(listenBar({ chip: o.chip || PRO, hair: true }) + readingList(o.rows, { bottom: top, above: o.above }) + d.html + (o.noChip && !o.bar && !o.note ? '' : fadeEl()) + bar + cr + (o.note ? pill(o.note, { cap: o.cap }) : '') + menu);
}

for (const [sfx, fr] of [['', F390], ['-se', FSE]]) {
  add(`01-chip${sfx}`, `The chip alone (${fr.w} x ${fr.h}): "Zadie · AI voice" floats 8 pt above the dock, trailing; the dock loses its voice line`, () => listen({
    voice: ZADIE, rows: rows(2), dock: { playing: true, speed: '1x', pos: pos(2, 0.3) },
  }), { frame: fr });
  add(`02-chip-pill${sfx}`, `Chip + pause pill (${fr.w} x ${fr.h}): the pill 8 pt above the chip, centred`, () => listen({
    voice: ZADIE, rows: rows(3), note: fr.se ? NOTE_PHONES : NOTE_CALL, dock: { playing: false, speed: '1x', pos: pos(3, 0.4) },
  }), { frame: fr });
  add(`03-chip-bar${sfx}`, `Chip + voice bar (${fr.w} x ${fr.h}): Zadie made 12 of 30; the bar 8 pt above the chip; the chip never moves`, () => listen({
    voice: ZADIE, rows: rows(3, { notMadeFrom: 5 }), bar: BAR('partial', { voice: 'Zadie', done: 12, all: 30, c: 18 }), dock: { playing: false, speed: '0.9x', pos: pos(3, 0.4) },
  }), { frame: fr });
  add(`04-chip-pill-bar${sfx}`, `Chip + pill + bar (${fr.w} x ${fr.h}): the tightest case, the longest note`, () => listen({
    voice: ZADIE, rows: rows(3, { notMadeFrom: 5 }), note: NOTE_PHONES, bar: BAR('partial', { voice: 'Zadie', done: 12, all: 30, c: 18 }), dock: { playing: false, speed: '0.9x', pos: pos(3, 0.4) },
  }), { frame: fr });
}
add('05-ax5-chip-pill', 'AX5 (390): chip and pill stop at xxLarge with the dock; the script grows', () => listen({
  voice: ZADIE, cap: true, rows: rows(0).map((r, i) => i === 0 ? Object.assign(r, { word: 'welcome' }) : r), note: NOTE_PHONES, dock: { playing: false, speed: '1x', pos: pos(0, 0) },
}), { z: 'AX5' });
add('05b-ax5-chip-pill-bar', 'AX5 (390) with the voice bar too (the bar stops at AX1): the worst case for the list', () => listen({
  voice: ZADIE, cap: true, rows: rows(0).map((r, i) => i === 0 ? Object.assign(r, { word: 'welcome' }) : r), note: NOTE_PHONES, bar: BAR('partial', { voice: 'Zadie', done: 12, all: 30, c: 18 }), dock: { playing: false, speed: '1x', pos: pos(0, 0) },
}), { z: 'AX5' });

add('06-menu', 'Tap the chip (390): the system menu opens above it. AI voices made for this script, then the iPhone voices on the phone, then More voices…', () => listen({
  voice: ZADIE, rows: rows(2), dock: { playing: false, speed: '1x', pos: pos(2, 0.3) }, menu: MENU_PRO, pressed: true,
}));
add('06-menu-se', 'The menu on the iPhone SE (375 x 667)', () => listen({
  voice: ZADIE, rows: rows(2), dock: { playing: false, speed: '1x', pos: pos(2, 0.3) }, menu: MENU_PRO, pressed: true,
}), { frame: FSE });
add('07-menu-iphone-chosen', 'An iPhone voice chosen from the menu: Ava reads every sentence, the AI audio is kept; the check is on Ava', () => listen({
  voice: AVA, rows: rows(2), dock: { playing: false, speed: '1x', pos: pos(2, 0.3) }, menu: Object.assign({}, MENU_PRO, { aiSel: null }), pressed: true,
}));
add('08-menu-free', 'Free, no AI audio on this script: the menu has the iPhone voices and More voices… only', () => listen({
  chip: FREE, voice: SAM, rows: rows(2), dock: { playing: false, speed: '1x', pos: pos(2, 0.3) }, pressed: true,
  menu: { ai: [], iphone: [{ name: 'Samantha', label: 'Female', quality: 'Basic' }, { name: 'Aaron', label: 'Male', quality: 'Basic' }], iphoneSel: 'Samantha' },
}));

// ---------- the banner, before and after
add('09-banner-before', 'BEFORE: the notice band on top of the list (VoiceGuideCopy.notice) and the voice line in the dock', () => {
  const d = dock({ playing: false, speed: '1x', pos: pos(0, 0), voice: SAM });
  return screen(listenBar({ chip: FREE, hair: true }) + readingList(rows(0), { bottom: L.H - 160, above: noticeBand('Samantha reads until you download a natural voice.', 'How to get a natural voice'), follow: 'none' }) + d.html);
});
add('09-banner-after', 'AFTER: no band; the script starts at the top; the chip names Samantha (Basic in its menu)', () => listen({
  chip: FREE, voice: SAM, rows: rows(0), dock: { playing: false, speed: '1x', pos: pos(0, 0) },
}));

// ---------- the voice sheet
const MADE = { Curtis: 'all', Zadie: 'part' };
const aiSheet = (o, se) => screen(`<div class="abs" style="left:0;top:0;width:${L.W}px;height:${L.H}px;background:#000"></div>` + sheet(Object.assign({ top: SHEET_TOP(se), strip: o.stripVoice || ZADIE, body: aiBody(Object.assign({ made: MADE, sel: 'Zadie' }, o)) }, o)) + (o.over || ''));
for (const [sfx, fr, se] of [['', F390, false], ['-se', FSE, true]]) {
  add(`10-sheet-made${sfx}`, `AI tab (${fr.w} x ${fr.h}): three dropdowns (accent, gender, age); Curtis and Zadie carry "Made"; Zadie Selected`, () =>
    aiSheet({ allCount: 8 }, se), { frame: fr });
}
add('11-sheet-age-menu', 'The Age dropdown open: All ages (checked), Young, Middle-aged, Elderly, with counts like the accent menu', () =>
  aiSheet({ allCount: 8, open: 'age', over: iosMenu([{ t: 'All ages', check: true }, { t: `Young (${AGE_COUNT.Y})` }, { t: `Middle-aged (${AGE_COUNT.M})` }, { t: `Elderly (${AGE_COUNT.E})` }], { anchor: 'ddAge', below: true, x: 0, y: 0, w: 220 }) }));
add('12-sheet-filtered', 'Filtered (390): Female + Young. The labels read the chosen values; the row still fits on one line', () =>
  aiSheet({ gender: 'F', age: 'Y', allCount: 10 }));
add('12-sheet-filtered-se', 'Filtered on the SE: United Kingdom + Male + Middle-aged does not fit one row, so the accent takes its own line', () =>
  aiSheet({ accent: 'UK', gender: 'M', age: 'M', allCount: 8 }, true), { frame: FSE });
add('13-sheet-empty', 'No result: Australia + Elderly. The built empty state, its line naming every filter, one button', () =>
  aiSheet({ accent: 'AU', age: 'E', allCount: 8 }));
add('14-sheet-new-voice', 'Select on a voice not made yet (Alistair): the confirmation no longer says old audio is deleted', () => {
  const s = sheet({ top: SHEET_TOP(false), strip: ZADIE, body: aiBody({ made: MADE, sel: 'Zadie', allCount: 8, states: { Alistair: 'pressed' } }), scrollTo: 'hAll', off: -40 });
  const conf = fittedSheet(confirmBody({
    title: 'Make the AI voice with Alistair', voice: { name: 'Alistair', a: 'UK', g: 'M' }, change: false, left: 232, total: 300, uses: 30,
    extra: 'Audio you made before stays, so switching back is free.', primary: 'Make with Alistair',
  }), 41);
  return screen(`<div class="abs" style="left:0;top:0;width:${L.W}px;height:${L.H}px;background:#000"></div>` + s + scrim(40, 0.5) + conf);
});
add('15-sheet-ax5', 'AX5 (390): the three dropdowns stack, capped at AX1; "Made" wraps under the name when it must', () =>
  aiSheet({ allCount: 3, scrollTo: 'filters', off: 0 }), { z: 'AX5' });

// ---------- the board
const lab = (k, p) => `<div class="col" style="gap:3px;margin:0 0 10px 0"><span class="board-k">${k}</span>${p ? `<span class="board-p">${p}</span>` : ''}</div>`;
const tile = (k, p, body, w) => `<div class="col" style="${w ? `width:${w}px` : ''}">${lab(k, p)}${body}</div>`;
const onBlack = (inner, w, pad) => `<div class="col" style="width:${w}px;background:#000;border-radius:10px;overflow:hidden;padding-top:${pad == null ? 16 : pad}px;position:relative">${inner}</div>`;
const onSheet = (inner, w) => `<div style="width:${w}px;background:${C.camBg};padding:12px 16px;border-radius:10px">${inner}</div>`;
const right = (inner, pb) => `<div class="row" style="justify-content:flex-end;padding:0 12px ${pb == null ? 8 : pb}px 0">${inner}</div>`;

add('20-board', 'Board: the voice line vs the chip, the chip anatomy and states, the menu, system menu vs custom popover, the filters before/after, the Made badge, the banner before/after', () => {
  const pos3 = pos(3, 0.4);
  const before = tile('BEFORE (record 0170): the voice line inside the dock', 'Plain text, not a control. The dock 157 pt at 390.', dockAlone({ playing: false, speed: '1x', pos: pos3, voice: ZADIE }, 390), 390);
  const after = tile('AFTER: the chip floats above the dock', 'A control: tap opens the menu. The dock is back to 138 pt (record 0165).', onBlack(right(chip(ZADIE)) + dockAlone({ playing: false, speed: '1x', pos: pos3 }, 390), 390), 390);
  const anat = `<div class="row" style="gap:40px;align-items:flex-start;flex-wrap:wrap">
    ${tile('Anatomy (dashed: 44 pt touch target)', '', `<div style="padding:30px 40px;background:#000;border-radius:10px">${chip(ZADIE, { targets: true, id: 'mChip' })}</div>`, 330)}
    <div class="col" style="gap:6px;width:640px;padding-top:24px">${[
      'Face: capsule 32 tall (40 at the xxLarge cap), padding 0 12, gap 6; camControl over black (#2E2E2E), 1 pt camLine edge, shadow 0 6 20 black 60% (the pill\'s)',
      'Text: VoiceNameText as built: name footnoteStrong 13 camText, " · AI voice" footnote 13 camText2; lineLimit 1; ViewThatFits drops the kind before the name truncates',
      'Chevron: chevron.up.chevron.down 11 semibold camText2 (the speed menu\'s glyph); 13 at the cap',
      'Touch: the face grown 6 pt above and below to 44; never wider than the screen minus 24',
      'Place: trailing, 12 pt from the screen edge (the voice bar\'s edge); face 8 pt above the dock. Measured: <b data-measure="mChip"></b>'].map(t => `<span class="board-p">${t}</span>`).join('')}</div></div>`;
  const st = (k, inner) => `<div class="col" style="gap:8px;align-items:flex-start"><div style="padding:14px;background:#000;border-radius:8px">${inner}</div><span class="board-p" style="font-size:12px;max-width:220px">${k}</span></div>`;
  const states = `<div class="row" style="gap:18px;flex-wrap:wrap;align-items:flex-start">
    ${st('AI voice selected (made, or partly made)', chip(ZADIE, { id: 's1' }))}${st('iPhone voice selected', chip(AVA, { id: 's2' }))}${st('Free: the basic voice', chip(SAM, { id: 's3' }))}
    ${st('Pressed / menu open: opacity 0.7', chip(ZADIE, { pressed: true, id: 's4' }))}${st('xxLarge cap (AX sizes stop here)', chip(ZADIE, { cap: true, id: 's5' }))}</div>`;
  const menuTile = (k, p, m) => tile(k, p, `<div style="position:relative;width:290px;height:${m.h}px;background:#000;border-radius:10px;overflow:hidden">${iosMenu(voiceMenuItems(m.s), { right: 20, y: 16, w: 250, id: 'bm' + m.h })}</div>`, 290);
  const menus = `<div class="row" style="gap:28px;flex-wrap:wrap;align-items:flex-start">
    ${menuTile('Pro, two AI voices made', 'Zadie checked. Curtis complete (no caption), Zadie partial.', { h: 390, s: MENU_PRO })}
    ${menuTile('Pro, an iPhone voice chosen', 'The check moves to Ava; Curtis and Zadie stay ready.', { h: 390, s: Object.assign({}, MENU_PRO, { aiSel: null }) })}
    ${menuTile('Free, or no AI audio yet', 'No AI section at all.', { h: 250, s: { ai: [], iphone: MENU_PRO.iphone, iphoneSel: 'Ava' } })}</div>`;
  // the custom popover alternative, for comparison only
  const pop = `<div class="col" style="width:250px;border-radius:12px;background:${C.camBg};box-shadow:0 10px 40px rgba(0,0,0,0.6),inset 0 0 0 1px ${C.line};overflow:hidden">
    ${[['AI voices for this script'], ['Curtis', '🇺🇸 Male · Made', false], ['Zadie', '🇺🇸 Female · 12 of 30 made', true], ['iPhone voices'], ['Ava', 'Female · Enhanced', false], ['Aaron', 'Male · Basic', false]].map(r => r.length === 1 ? `<div style="padding:12px 14px 4px 14px;${ty('footnoteStrong', C.t2)}">${r[0]}</div>` :
      `<div class="row" style="min-height:52px;padding:6px 10px 6px 14px;align-items:center;gap:8px"><div class="col" style="flex:1"><span style="${ty('subheadline', C.t1)}">${r[0]}</span><span style="${ty('captionMedium', C.t2)}">${r[1]}</span></div>${r[2] ? sym('checkmark', 15, C.acc, 'semibold') : ''}</div>`).join('')}
    <div style="height:1px;background:${C.line};margin-top:6px"></div><div class="row" style="height:44px;padding:0 14px;align-items:center;${ty('subheadline', C.acc)}">More voices…</div></div>`;
  const vs = `<div class="row" style="gap:40px;flex-wrap:wrap;align-items:flex-start">
    ${tile('PICK: SwiftUI Menu (the system menu)', 'Free: VoiceOver, Voice Control, Dynamic Type, Reduce Transparency, haptics, outside-tap dismiss, the same look as the speed menu one row down. Cost: no flags, no saffron, the subtitle is plain grey.', `<div style="position:relative;width:290px;height:390px;background:#000;border-radius:10px;overflow:hidden">${iosMenu(voiceMenuItems(MENU_PRO), { right: 20, y: 16, w: 250, id: 'bmPick' })}</div>`, 290)}
    ${tile('NOT PICKED: a custom popover', 'Could show flags and a saffron check, but it needs its own focus handling, dismiss, sizing at AX sizes and a popover adaptation on iPhone. It looks like a second design language next to the speed menu.', `<div style="padding:16px 20px;background:#000;border-radius:10px">${pop}</div>`, 300)}</div>`;
  setZ('L');
  const sw = inner => onSheet(inner, 390);
  const filtersBefore = tile('BEFORE: accent menu + a gender segmented control', '', sw(L.filters({})), 390);
  const filtersAfter = tile('AFTER: three dropdowns, leading, 8 pt apart', 'Each a SwiftUI Menu with the accent menu\'s look. Unfiltered: "All accents", "All genders", "All ages".', sw(filters3({ targets: true })), 390);
  const filtersWrap = tile('Fallback (ViewThatFits): the accent on its own line', 'When the three do not fit one row, e.g. "United Kingdom" on the SE.', `<div style="width:375px;background:${C.camBg};padding:0 16px 12px 16px;border-radius:10px">${filters3({ accent: 'UK', gender: 'M', age: 'M' })}</div>`, 375);
  const made = tile('"Made" badge', 'The quality badge\'s shape (18 tall, radius 4, padding 0 6, captionStrong 12), mint face, camBg ink. After the name, 6 pt; the name truncates first.',
    sw(group([{ name: 'Curtis', g: 'M', a: 'US', age: 'M', fav: true, made: true, state: 'normal' }, { name: 'Zadie', g: 'F', a: 'US', age: 'Y', fav: true, made: true, state: 'selected' }, { name: 'Seraphine', g: 'F', a: 'AU', age: 'M', fav: false, made: true, state: 'normal' }])), 390);
  const bannerB = tile('BEFORE', 'The band: "Samantha reads until you download a natural voice." + "How to get a natural voice".', `<img src="../exports/09-banner-before.png" style="width:300px;border-radius:10px">`, 300);
  const bannerA = tile('AFTER', 'Gone. The chip and its menu say who reads; the sheet\'s iPhone tab keeps the "How to get Ava" link.', `<img src="../exports/09-banner-after.png" style="width:300px;border-radius:10px">`, 300);
  return `<div class="col" style="width:1300px;padding:30px;gap:34px;background:#0E0E0E;position:relative">
    <div class="col" style="gap:6px"><span class="board-title">Listen: ready voices in a chip above the dock</span><span class="board-p">Founder's walk 2026-12-18. Every AI voice made for a script stays; the voice name becomes a chip that opens a menu of ready voices; the sheet gets Gender and Age dropdowns and a "Made" badge; the notice band goes.</span></div>
    <div class="col" style="gap:12px"><span class="board-h">The voice name, before and after</span><div class="row" style="gap:40px;flex-wrap:wrap;align-items:flex-start">${before}${after}</div></div>
    <div class="col" style="gap:12px"><span class="board-h">The chip</span>${anat}</div>
    <div class="col" style="gap:12px"><span class="board-h">Chip states</span>${states}</div>
    <div class="col" style="gap:12px"><span class="board-h">The menu: what it holds</span>${menus}</div>
    <div class="col" style="gap:12px"><span class="board-h">System menu vs custom popover</span>${vs}</div>
    <div class="col" style="gap:12px"><span class="board-h">Voice sheet filters</span><div class="row" style="gap:40px;flex-wrap:wrap;align-items:flex-start">${filtersBefore}${filtersAfter}${filtersWrap}</div></div>
    <div class="col" style="gap:12px"><span class="board-h">Made for this script</span>${made}</div>
    <div class="col" style="gap:12px"><span class="board-h">The notice band, before and after</span><div class="row" style="gap:40px;flex-wrap:wrap;align-items:flex-start">${bannerB}${bannerA}</div></div></div>`;
}, { frame: F393, w: 1360, h: 'auto' });
