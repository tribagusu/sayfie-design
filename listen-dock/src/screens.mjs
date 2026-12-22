// screens.mjs - the one-row Listen dock with the script scrubber (2026-12-17). Sample: "Our Coffee Story" from design/listen-ai-voice,
// Zadie on Pro (232 of 300 credits). Times come from the letters at about 15 a second at 1x, the way the scrubber estimates iPhone voice sentences.
import { W, H, C, setZ, ty, sym, listenBar, readingList, voiceBar, BAR, screen, ann, home, dock as oldDock } from './lib.mjs';
import { M, HOME, dock, dockAlone, buttonRow, scrubber, speedMenu } from './dock.mjs';

export const SCREENS = [];
const add = (id, name, fn, o) => { setZ((o && o.z) || 'L'); SCREENS.push(Object.assign({ id, name, html: fn() }, o || {})); setZ('L'); };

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
const PRO = { left: 232, total: 300, voice: 'Zadie' };
const TRIAL = { left: 50, total: 50, voice: 'Zadie' };

// script time: each sentence's letters / 15 per second; pos(i, part) -> [elapsed, total, fraction]
const DUR = S.map(t => t.length / 15);
const TOTAL = DUR.reduce((a, b) => a + b, 0);
const mss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const pos = (i, part) => { const at = DUR.slice(0, i).reduce((a, b) => a + b, 0) + DUR[i] * (part || 0); return [mss(at), mss(TOTAL), at / TOTAL]; };

function listen(o) {
  const d = dock(o.dock);
  const bar = o.bar ? voiceBar(o.bar, d.top) : '';
  return screen(listenBar({ chip: o.chip, hair: o.hair !== false }) + readingList(o.rows, { bottom: d.top, follow: o.follow }) + d.html + bar + (o.extra ? o.extra(d) : ''), { over: o.over });
}

// the edited sample from listen-ai-voice 06, so screen 1 matches the founder's screenshot
const EDIT3 = 'The air here is cool, and good coffee grows on the green hills around the city.';
const NEW = 'Every morning he walked up the hills before the sun came up.';
function editedRows(cur, extra) {
  const r = [{ t: S[1] }, { t: S[2] }, { t: EDIT3, mark: 'edited' }, { t: S[4] }, { t: NEW, mark: 'new' }, { t: S[5] }, { t: S[6] }, { t: S[7] }];
  r.forEach((x, i) => { if (i === cur) { x.cur = true; x.id = 'cur'; Object.assign(x, extra || {}); } });
  return r;
}

add('01-paused-voice-bar', 'Paused, one row, the voice bar floating above the dock', () => listen({
  chip: PRO, rows: editedRows(2), bar: BAR('edited', { n: 2, c: 2 }),
  dock: { playing: false, speed: '1x', pos: pos(3, 0) },
}));
add('02-playing', 'Playing, no voice bar: pause.fill in the disc, the scrubber moves', () => listen({
  chip: PRO, rows: rows(3, { 3: { word: 'coffee' } }),
  dock: { playing: true, speed: '1x', pos: pos(3, 0.4) },
}));
add('03-speed-menu', 'The speed menu open: SwiftUI Menu, three choices, the check on the current one', () => listen({
  chip: PRO, rows: rows(3, { 3: { word: 'grows' } }),
  dock: { playing: true, speed: '0.9x', pos: pos(3, 0.5), menu: true },
  extra: d => speedMenu('0.9x', { bottom: H - (d.top + M.L.pad) + 6, right: 12 }),
}));
add('04-finished', 'Finished: the slot asks for your own voice, Record is the one saffron, the disc goes neutral', () => listen({
  chip: PRO, rows: rows(10),
  dock: { finished: true, speed: '1x', pos: [mss(TOTAL), mss(TOTAL), 1] },
}));
add('05-dragging', 'Dragging the scrubber: the thumb shows, the list follows, the sentence under the thumb gets the drag face', () => listen({
  chip: PRO, rows: rows(7, { 7: { drag: true } }),
  dock: { playing: true, speed: '1x', drag: true, pos: pos(7, 0.55) },
}));
add('06-ax5', 'AX5: the script grows, the dock stops at xxLarge and keeps one row; long press shows the Large Content Viewer', () => {
  const d = dock({ playing: false, speed: '0.75x', pos: pos(0, 0), cap: true, ax: true });
  return screen(listenBar({ chip: TRIAL }) + readingList(rows(0), { bottom: d.top }) + d.html + voiceBar(BAR('none', { c: 14 }), d.top));
}, { z: 'AX5' });

// ---------- the board
const lab = (k, p) => `<div class="col" style="gap:3px;margin:0 0 10px 0"><span class="board-k">${k}</span>${p ? `<span class="board-p">${p}</span>` : ''}</div>`;
// the bottom of a phone: any dock html built in screen coordinates, clipped to its last `show` points
const phoneBottom = (inner, show) => `<div style="position:relative;width:${W}px;height:${show}px;overflow:hidden;background:#000;border-radius:0 0 28px 28px;flex:none"><div class="abs" style="left:0;top:${show - H}px;width:${W}px;height:${H}px">${inner}${home()}</div></div>`;
const tile = (k, p, body) => `<div class="col" style="gap:0">${lab(k, p)}${body}</div>`;

add('07-board', 'Board: before and after, anatomy, states, the replay glyph, widths', () => {
  const od = oldDock({ speed: '0.9x' }); od.h = H - od.top;
  const nd = dock({ speed: '0.9x', pos: pos(3, 0) });
  const before = tile('BEFORE (as built)', `${od.h} pt with the home area: transport row, then Replay sentence and the segmented speed`, phoneBottom(od.html, 220));
  const after = tile('AFTER', `${nd.h} pt with the home area (${nd.h - HOME} above it, was ${od.h - HOME}): one row, then the scrubber`, phoneBottom(nd.html, 220));

  // anatomy: targets outlined, numbers as annotations
  const an = dock({ speed: '0.9x', pos: pos(3, 0), targets: true });
  const t0 = H - an.top; // dock height on the phone
  const y = v => 220 - t0 + v; // a y inside the dock -> a y inside the 220 pt clip
  const anat = `<div style="position:relative">${phoneBottom(an.html, 220)}
    ${ann(4, y(-62), 'targets 44 x 44, glyph 20')}${ann(178, y(-62), 'disc 48, glyph 20')}
    ${ann(4, y(-32), 'pad top 12, row 48')}${ann(196, y(-32), 'speed: 15 SemiBold + chevron 11')}
    ${ann(80, y(106), 'scrubber strip 44: track 4, times 13')}</div>`;
  const anatomy = tile('ANATOMY', 'Dashed: the 44 pt touch targets. The scrubber is one 44 pt touch strip from the row to the times.', anat);

  const state = (k, p, o) => tile(k, p, dockAlone(Object.assign({ speed: '1x', pos: pos(3, 0.4), noHome: true }, o)));
  const states = `<div class="row" style="gap:28px;flex-wrap:wrap;width:1240px">
    ${state('S-paused', 'play.fill on saffron', { playing: false })}
    ${state('S-playing', 'pause.fill on saffron', { playing: true })}
    ${state('S-holding', 'the built spinner while the audio loads', { holding: true, playing: true })}
    ${state('S-note', 'a pause note in the slot (as built)', { playing: false, note: 'Paused: the headphones went away.' })}
    ${state('S-finished', 'slot with Record; the disc goes camControl', { finished: true, pos: [mss(TOTAL), mss(TOTAL), 1] })}
    ${state('S-dragging', 'track 6, white thumb 12, elapsed turns white', { playing: true, drag: true, pos: pos(7, 0.55) })}
  </div>`;

  const cand = (g, note, pick) => `<div class="col" style="gap:8px;width:180px;padding:14px;border-radius:10px;background:${C.camBg};${pick ? `box-shadow:inset 0 0 0 2px ${C.ann}` : ''}">
     <div class="row" style="gap:16px;align-items:center;height:44px"><div class="center" style="width:44px;height:44px">${sym(g, 20, C.t1, 'semibold')}</div><div class="center" style="width:44px;height:44px">${sym('backward.end.fill', 20, C.t1, 'semibold')}</div></div>
     <span class="board-h" style="font-size:13px">${g}</span><span class="board-p" style="font-size:12px">${note}</span></div>`;
  const glyphs = `<div class="row" style="gap:16px;flex-wrap:wrap">
    ${cand('arrow.counterclockwise', 'Picked. The glyph Replay already has, so nothing new to learn; iOS 13+.', true)}
    ${cand('gobackward', 'Reads as "skip back N seconds" (the podcast glyph without its number).')}
    ${cand('arrow.trianglehead.counterclockwise', 'iOS 18+ only, nearly the same shape as the pick.')}
    ${cand('repeat.1', 'Reads as a loop mode you switch on, not a one-shot action.')}
    ${cand('arrow.uturn.backward', 'Reads as Undo.')}</div>`;

  const width = (k, p, wd, cap) => tile(k, p, dockAlone({ speed: '0.75x', pos: pos(3, 0), cap, noHome: true, targets: true }, wd));
  const widths = `<div class="row" style="gap:28px;align-items:flex-start;flex-wrap:wrap;width:1240px">
    ${width('W-375 Large', 'iPhone SE / mini width, the widest label 0.75x', 375, false)}
    ${width('W-375 xxLarge', 'the cap at the narrowest phone: gap 12, still one row', 375, true)}
    ${width('W-393 xxLarge', 'what AX1 to AX5 show (screen 06)', 393, true)}</div>`;

  return `<div class="col" style="width:1300px;padding:30px;gap:34px;background:#0E0E0E">
    <div class="col" style="gap:6px"><span class="board-title">Listen dock, one row</span><span class="board-p">Founder 2026-12-17: replay and speed join the transport row, only Play keeps a disc, previous and next are filled, a script scrubber sits under the row.</span></div>
    <div class="row" style="gap:40px;align-items:flex-start">${before}${after}${anatomy}</div>
    <div class="col" style="gap:12px"><span class="board-h">States</span>${states}</div>
    <div class="col" style="gap:12px"><span class="board-h">Replay glyph (next to previous)</span>${glyphs}</div>
    <div class="col" style="gap:12px"><span class="board-h">Widths: does the row stay one line?</span>${widths}</div></div>`;
}, { w: 1360, h: 'auto' });
