// screens.mjs - Listen with the toolbar's "Voice" button and the voice line in the dock (founder, 2026-12-17).
// Sample: "Our Coffee Story" from design/listen-ai-voice. Pro: 232 of 300 credits; trial: 50 of 50. Times as in listen-dock (15 letters a second).
import { C, setZ, setFrame, sym, listenBar, readingList, voiceBar, BAR, screen, ring, ty } from './lib.mjs';
import * as L from './lib.mjs';
import { M, dock, dockAlone, voiceLabel, pill } from './dock.mjs';

export const SCREENS = [];
const F390 = { w: 390, h: 844 }, FSE = { w: 375, h: 667, se: true }, F393 = { w: 393, h: 852 };
const add = (id, name, fn, o) => {
  o = o || {}; setFrame(o.frame || F390); setZ(o.z || 'L');
  SCREENS.push(Object.assign({ id, name, html: fn(), w: (o.frame || F390).w, h: (o.frame || F390).h }, o));
  setFrame(F390); setZ('L');
};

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
const rows = (cur, o) => S.map((t, i) => Object.assign({ t, cur: i === cur, id: i === cur ? 'cur' : '' }, (o && o[i]) || {}));
const PRO = { left: 232, total: 300, label: 'Voice' };
const TRIAL = { left: 50, total: 50, label: 'Voice' };
const FREE = { free: true, label: 'Voice' };
const AVA = { name: 'Ava', ai: false }, CURTIS = { name: 'Curtis', ai: true }, SEB = { name: 'Sebastian', ai: true };
const NOTE_CALL = 'Paused: a call came in.', NOTE_PHONES = 'Paused: the headphones went away.';

const DUR = S.map(t => t.length / 15);
const TOTAL = DUR.reduce((a, b) => a + b, 0);
const mss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const pos = (i, part) => { const at = DUR.slice(0, i).reduce((a, b) => a + b, 0) + DUR[i] * (part || 0); return [mss(at), mss(TOTAL), at / TOTAL]; };

function listen(o) {
  const d = dock(o.dock);
  // the list and the bar are placed for a ~160 pt dock; the page script moves both to the dock's measured top
  const top = L.H - 160;
  const bar = o.bar ? voiceBar(o.bar, top) : '';
  // revised 2026-12-17: a system pause shows as a pill floating above the dock (listen-voice-picker spec), never inside the dock
  const fade = o.note && !o.bar ? `<div id="fade" class="abs" style="left:0;width:${L.W}px;top:0;bottom:0;z-index:24;pointer-events:none"></div>` : '';
  return screen(listenBar({ chip: o.chip, hair: true }) + readingList(o.rows, { bottom: top }) + d.html + fade + bar + (o.note ? pill(o.note) : ''));
}

add('01-pro-iphone-voice', 'Pro, Curtis chosen but not made yet: the iPhone voice reads, so the dock says "Ava · iPhone voice"', () => listen({
  chip: PRO, rows: rows(3, { 3: { word: 'coffee' } }), bar: BAR('none', { voice: 'Curtis', c: 14 }),
  dock: { playing: true, speed: '1x', pos: pos(3, 0.4), voice: AVA },
}));
add('02-pro-ai-voice', 'Pro, Curtis made: the AI voice reads, the dock says "Curtis · AI voice"', () => listen({
  chip: PRO, rows: rows(3, { 3: { word: 'grows' } }),
  dock: { playing: true, speed: '1x', pos: pos(3, 0.5), voice: CURTIS },
}));
add('03-free', 'Free: the toolbar shows "Voice" alone, the dock says "Ava · iPhone voice"; paused by the reader, so no note', () => listen({
  chip: FREE, rows: rows(2),
  dock: { playing: false, speed: '0.9x', pos: pos(2, 0), voice: AVA },
}));
add('03b-free-paused-note', 'Free, paused by a call (revised): the note floats as a pill above the dock; the voice line stays one line', () => listen({
  chip: FREE, rows: rows(2), note: NOTE_CALL,
  dock: { playing: false, speed: '0.9x', pos: pos(2, 0.3), voice: AVA },
}));
add('04-se-long-stacked', 'iPhone SE 375 (revised): the longest note in the pill on one line, the longest AI name alone in the dock; nothing stacks now', () => listen({
  chip: TRIAL, rows: rows(4), note: NOTE_PHONES,
  dock: { playing: false, speed: '0.75x', pos: pos(4, 0.2), voice: SEB },
}), { frame: FSE });
add('04b-se-short-one-line', 'iPhone SE 375 (revised): the call note in the pill, the dock unchanged', () => listen({
  chip: TRIAL, rows: rows(4), note: NOTE_CALL,
  dock: { playing: false, speed: '0.75x', pos: pos(4, 0.2), voice: SEB },
}), { frame: FSE });
add('05-ax5', 'AX5 (revised): the script grows, the dock, its voice line and the paused pill stop at xxLarge', () => {
  const d = dock({ playing: false, speed: '1x', pos: pos(0, 0), voice: CURTIS, cap: true });
  const top = L.H - 220;
  const fade = `<div id="fade" class="abs" style="left:0;width:${L.W}px;top:0;bottom:0;z-index:24;pointer-events:none"></div>`;
  return screen(listenBar({ chip: PRO, hair: true }) + readingList(rows(0).map((r, i) => i === 0 ? Object.assign(r, { word: 'welcome' }) : r), { bottom: top }) + d.html + fade + pill(NOTE_CALL, { cap: true }));
}, { z: 'AX5' });

// ---------- the board
const lab = (k, p) => `<div class="col" style="gap:3px;margin:0 0 10px 0"><span class="board-k">${k}</span>${p ? `<span class="board-p">${p}</span>` : ''}</div>`;
const tile = (k, p, body, w) => `<div class="col" style="gap:0;${w ? `width:${w}px` : ''}">${lab(k, p)}${body}</div>`;
// a toolbar strip: the right part of Listen's nav bar
const bar = (chip, w) => `<div style="position:relative;width:${w || 390}px;height:52px;background:#000;overflow:hidden;flex:none;border-radius:10px">
  <div class="abs row" style="left:8px;top:4px;height:44px;gap:4px;align-items:center">${sym('chevron.backward', 20, C.acc, 'semibold')}<span style="${ty('bodyStrong', C.acc, 'font-size:17px;line-height:1.2')}">Back</span></div>
  <div class="abs center" style="left:0;right:0;top:4px;height:44px"><span style="${ty('bar', C.t1, 'font-size:18px')}">Listen</span></div>
  <div class="abs row" style="right:16px;top:4px;height:44px;align-items:center">${L.voiceChip(chip)}</div></div>`;

add('06-board', 'Board: toolbar before and after, the voice line anatomy, the fit rule at two widths and two sizes, tone and icon options', () => {
  const tb = `<div class="row" style="gap:28px;flex-wrap:wrap">
    ${tile('BEFORE (record 0167)', 'Credits, then the reading voice\'s name in saffron.', bar({ left: 232, total: 300, voice: 'Curtis' }))}
    ${tile('AFTER, Pro and trial', 'Credits, then "Voice": a setting, not a status.', bar(PRO))}
    ${tile('AFTER, Free', '"Voice" alone in the capsule.', bar(FREE))}</div>`;

  const an = `<div style="position:relative">${dockAlone({ playing: false, speed: '0.9x', pos: pos(2, 0.3), voice: AVA, targets: true }, 390)}
    ${L.ann(410, 10, 'voice line: name 13 SemiBold camText + kind 13 Medium camText2, trailing (the pause note no longer lives here)')}
    ${L.ann(410, 40, 'line height 17, then 2 pt to the 48 pt button row; 12 pt dock padding above')}
    ${L.ann(410, 70, 'trailing edge 20 pt from the screen = the speed label\'s trailing edge')}
    ${L.ann(410, 100, 'not a control: no touch target, no pressed state')}</div>`;

  // revised 2026-12-17: the note left the dock for a floating pill, so the line only ever holds the voice; the fit is the voice alone
  const fitCase = (k, w, o) => tile(k, '', `<div class="col" style="width:${w}px;background:#000;padding-top:14px">${o.note ? `<div class="row" style="justify-content:center;padding-bottom:10px">${pill(o.note, { inline: true, width: w, cap: o.cap })}</div>` : ''}${dockAlone(Object.assign({ playing: false, speed: '0.75x', pos: pos(3, 0) }, o, { note: null }), w)}</div>`, w);
  const cases = (w, cap) => `<div class="col" style="gap:18px">
    ${fitCase(`${w} pt, ${cap ? 'xxLarge' : 'Large'}: playing`, w, { voice: SEB, cap })}
    ${fitCase(`${w} pt, ${cap ? 'xxLarge' : 'Large'}: headphones pause`, w, { voice: SEB, note: NOTE_PHONES, cap })}</div>`;
  const fits = `<div class="row" style="gap:28px;align-items:flex-start;flex-wrap:wrap;width:1300px">${cases(375, false)}${cases(390, false)}${cases(375, true)}</div>`;

  const m = M.L;
  const opt = (k, p, o, pick) => `<div class="col" style="gap:10px;width:260px;padding:14px;border-radius:10px;background:${C.camBg};${pick ? `box-shadow:inset 0 0 0 2px ${C.ann}` : ''}">
     <div class="row" style="justify-content:flex-end">${voiceLabel(CURTIS, m, o)}</div><div class="row" style="justify-content:flex-end">${voiceLabel(AVA, m, o)}</div>
     <span class="board-h" style="font-size:13px">${k}</span><span class="board-p" style="font-size:12px">${p}</span></div>`;
  const tones = `<div class="row" style="gap:16px;flex-wrap:wrap">
    ${opt('Name white, kind dim', 'Picked. The name is the news; the kind is a quieter fact. Same two tones as the scrubber times and the speed label.', { tone: 'dim' }, true)}
    ${opt('All dim', 'Quiet, but the name gets lost next to the white glyphs of the row.', { tone: 'flat' })}
    ${opt('AI voice in saffron', 'Saffron means "tap me" in Sayfie (Back, Voice, the disc). Text that is not a button should not borrow it.', { tone: 'saffron' })}</div>`;
  const icons = `<div class="row" style="gap:16px;flex-wrap:wrap">
    ${opt('No icon', 'Picked. Words already say the kind; an icon makes a status look like a control and costs ~18 pt on a 375 pt line.', { icon: 'none' }, true)}
    ${opt('person.wave.2 (the old Voice glyph)', 'Reads as the Voice button that used to be there: people will tap it.', { icon: 'person.wave.2' })}
    ${opt('waveform', 'Hints "audio", but the same glyph is the voice bar\'s "Make AI voice", so it blurs the two.', { icon: 'waveform' })}</div>`;

  return `<div class="col" style="width:1500px;padding:30px;gap:34px;background:#0E0E0E">
    <div class="col" style="gap:6px"><span class="board-title">Listen: "Voice" in the toolbar, the reading voice in the dock</span><span class="board-p">Founder 2026-12-17: the toolbar button becomes a setting ("Voice"), and the voice reading the sentence at the playhead is shown as plain text in the dock, right above the speed menu.</span></div>
    <div class="col" style="gap:12px"><span class="board-h">Toolbar</span>${tb}</div>
    <div class="col" style="gap:12px;padding-top:12px"><span class="board-h">The voice line (390 pt, Large; dashed: touch targets)</span>${an}</div>
    <div class="col" style="gap:12px"><span class="board-h">The voice line alone (revised 2026-12-17: a system pause floats as a pill above the dock, so the line never stacks)</span>${fits}</div>
    <div class="col" style="gap:12px"><span class="board-h">Tone</span>${tones}</div>
    <div class="col" style="gap:12px"><span class="board-h">Icon</span>${icons}</div></div>`;
}, { frame: F393, w: 1560, h: 'auto' });
