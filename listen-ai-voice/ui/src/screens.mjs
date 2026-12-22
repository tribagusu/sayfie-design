// screens.mjs - every final screen of Listen's AI voice and the three boards. Sample: "Our Coffee Story", Zadie (US, female),
// Pro with 232 of 300 credits (refills 12 January), the trial with 50; voice names from sayfie-api/src/voice/voices.ts.
import {
  W, H, C, statusBar, setZ, ax, px, ty, sys, sym, ring, flag, FLAG, COUNTRY, COUNT, btn, voiceChip, listenBar, readingList, sentence, markLabel, dock,
  voiceBar, BAR, screen, scrim, segmented, voiceRow, rowGroup, sectionHead, accentHead, largeSheet, creditsLine, filters, footerLine,
  confirmBody, fittedSheet, iosAlert, iosMenu, ann, previewDisc, CONSENT,
} from './lib.mjs';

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

// Listen with optional voice bar. o: { chip, rows, off, bar, playing, speed, over, hair }
function listen(o) {
  const d = dock({ playing: o.playing, speed: o.speed, finished: o.finished });
  const bar = o.bar ? voiceBar(o.bar, d.top) : '';
  return screen(listenBar({ chip: o.chip, hair: o.hair !== false }) + readingList(o.rows, { bottom: d.top, off: o.off, above: o.above }) + d.html + bar, { over: o.over });
}

// ---------- Listen
add('01-listen-made-playing', 'Pro, fully made: Zadie plays from the phone', () => listen({
  chip: PRO, rows: rows(3, { 3: { word: 'coffee' } }), off: 160, playing: true, speed: '1x',
}));
add('02-listen-not-made-trial', 'Trial, no AI audio yet: the floating voice bar offers Make AI voice', () => listen({
  chip: TRIAL, rows: rows(0), playing: false, speed: '0.9x', bar: BAR('none', { c: 14 }), hair: false,
}));
add('03-listen-free-own-script', "Free's own script: the iPhone voice reads, the door to the trial can be closed for good", () => listen({
  chip: { voice: 'Ava', free: true }, rows: rows(1, { 1: { word: 'today' } }), off: 0, playing: true, speed: '0.9x', bar: BAR('free'),
}));
add('04-confirm-make', 'The confirmation: voice, credits with the ring, consent with Privacy Policy, Make AI voice', () => {
  const d = dock({ speed: '0.9x' });
  const behind = listenBar({ chip: TRIAL }) + readingList(rows(0), { bottom: d.top }) + d.html + voiceBar(BAR('none', { c: 14 }), d.top);
  const sheet = fittedSheet(confirmBody({ title: 'Make the AI voice', voice: { name: 'Zadie', a: 'US', g: 'F' }, change: true, left: 50, total: 50, uses: 14, primary: 'Make AI voice' }));
  return screen(behind + scrim(35) + sheet);
});
add('05-making-progress', 'Making while playing: progress in the voice bar, the ring counts down', () => listen({
  chip: { left: 41, total: 50, voice: 'Zadie' }, rows: rows(2, { 2: { word: 'Bandung,' } }), off: 80, playing: true, speed: '1x', bar: BAR('making', { done: 9, all: 24 }),
}));
const EDIT3 = 'The air here is cool, and good coffee grows on the green hills around the city.';
const NEW = 'Every morning he walked up the hills before the sun came up.';
function editedRows(cur, extra) {
  const r = [
    { t: S[1] }, { t: S[2] }, { t: EDIT3, mark: 'edited' }, { t: S[4] }, { t: NEW, mark: 'new' }, { t: S[5] }, { t: S[6] }, { t: S[7] },
  ];
  r.forEach((x, i) => { if (i === cur) { x.cur = true; x.id = 'cur'; Object.assign(x, extra || {}); } });
  return r;
}
add('06-listen-edited', 'After an edit: Edited plays its old audio as a whole sentence, New is read by the iPhone voice, Regenerate', () => listen({
  chip: PRO, rows: editedRows(2, { whole: true }), off: 0, playing: true, speed: '1x', bar: BAR('edited', { n: 2, c: 2 }),
}));
add('06b-listen-edited-new-playing', 'After an edit: the New sentence reads with the iPhone voice and its word highlight', () => listen({
  chip: PRO, rows: editedRows(4, { word: 'walked' }), off: 120, playing: true, speed: '1x', bar: BAR('edited', { n: 2, c: 2 }),
}));
add('07-listen-credits-out', 'Credits ran out during making: Not made sentences, the notice', () => listen({
  chip: { left: 0, total: 300, voice: 'Zadie' }, rows: rows(5, { 5: { word: 'garden' }, 7: { mark: 'notmade' }, 8: { mark: 'notmade' }, 9: { mark: 'notmade' }, 10: { mark: 'notmade' } }), off: 300, playing: true, speed: '1x', bar: BAR('creditsOut'),
}));

// ---------- the voice sheet
const REC = [
  { name: 'Avery', g: 'M', a: 'US' }, { name: 'Curtis', g: 'M', a: 'US' }, { name: 'Josh', g: 'M', a: 'US' }, { name: 'Simon', g: 'M', a: 'US' },
  { name: 'Timothy', g: 'M', a: 'US' }, { name: 'Zadie', g: 'F', a: 'US' }, { name: 'Zoe', g: 'F', a: 'US' },
];
const US_FIRST = [{ name: 'Alex', g: 'M', a: 'US' }, { name: 'Amber', g: 'F', a: 'US' }, { name: 'Amina', g: 'F', a: 'US' }];
const UK_M = ['Ambrose', 'Clive', 'Craig', 'Duncan', 'Felix', 'Freddie', 'Gavin', 'Graham', 'Harry', 'Lachlan', 'Nigel', 'Rupert', 'Winston'].map(n => ({ name: n, g: 'M', a: 'UK' }));
const voiceTabs = t => segmented(['AI voices', 'iPhone voices'], t, { h: 34 });

function aiSheetPro(o) {
  o = o || {};
  const pinned = voiceTabs('AI voices');
  let body = creditsLine(o.left || 232, o.total || 300, o.kind) + filters({ accent: o.accent, gender: o.gender, menuOpen: o.menuOpen });
  if (o.empty) {
    body += `<div class="col" style="align-items:center;text-align:center;padding:64px 24px 0 24px;gap:14px">${flag('SC', 34)}<span style="${ty('subheadline', C.t1)}">No male voices from Scotland yet.</span>${btn('Show all from Scotland', 'secondary', { style: `background:${C.ctlOnCamBg}` })}</div>`;
  } else {
    if (o.favs) body += sectionHead('Favorites') + rowGroup(o.favs);
    if (o.rec) body += `<div style="height:${o.favs ? 20 : 16}px"></div>` + rowGroup(o.rec);
    (o.groups || []).forEach(g => { body += accentHead(g.k, g.id) + rowGroup(g.rows); });
    if (o.footer) body += footerLine('Previews play from your phone and use no credits.');
  }
  return largeSheet({ pinned, body, scrollTo: o.scrollTo, off: o.off, overSheet: o.overSheet });
}
const blackTop = `<div class="abs" style="left:0;top:0;width:${W}px;height:${H}px;background:#000"></div>`;
add('08-voice-sheet-ai-pro', 'Voice sheet, AI tab, Pro: credits, filters, Favorites, the recommended voices without a label, a preview playing', () => screen(blackTop + aiSheetPro({
  favs: [{ name: 'Alistair', g: 'M', a: 'UK', fav: true }, { name: 'Zoe', g: 'F', a: 'US', fav: true }],
  rec: REC.map(v => Object.assign({}, v, v.name === 'Zadie' ? { sel: true } : {}, v.name === 'Simon' ? { playing: true } : {}, v.name === 'Zoe' ? { fav: true } : {})),
  groups: [{ k: 'US', rows: US_FIRST }], footer: false,
})));
add('09-voice-sheet-ai-uk-male', 'Voice sheet filtered to United Kingdom and Male: Alistair previewing', () => screen(blackTop + aiSheetPro({
  accent: 'UK', gender: 'Male',
  favs: [{ name: 'Alistair', g: 'M', a: 'UK', fav: true, playing: true }],
  groups: [{ k: 'UK', rows: [{ name: 'Alistair', g: 'M', a: 'UK', fav: true, playing: true }].concat(UK_M) }],
})));
add('10-accent-menu', 'The accent menu: flag, country name and count; United Kingdom and Scotland apart', () => {
  const sheet = aiSheetPro({ menuOpen: true, favs: [{ name: 'Alistair', g: 'M', a: 'UK', fav: true }], rec: REC.map(v => Object.assign({}, v, v.name === 'Zadie' ? { sel: true } : {})) });
  const items = [{ t: 'All accents', check: true }].concat(Object.keys(FLAG).map(k => ({ t: COUNTRY[k], flag: k, n: COUNT[k], check: false })));
  return screen(blackTop + sheet + iosMenu(items, { x: 16, y: 252, w: 268 }));
});
add('11-confirm-new-voice', 'Choosing Alistair: the confirmation over the voice sheet', () => {
  const sheet = aiSheetPro({ accent: 'UK', gender: 'Male', favs: [{ name: 'Alistair', g: 'M', a: 'UK', fav: true }], groups: [{ k: 'UK', rows: [{ name: 'Alistair', g: 'M', a: 'UK', fav: true }].concat(UK_M) }] });
  const conf = fittedSheet(confirmBody({
    title: 'Make the AI voice with Alistair', voice: { name: 'Alistair', a: 'UK', g: 'M' }, change: false, left: 232, total: 300, uses: 14,
    extra: "Zadie's audio stays on your phone, so going back to Zadie is free.", primary: 'Make with Alistair',
  }), 41);
  return screen(blackTop + sheet + scrim(40, 0.5) + conf);
});
add('12-voice-sheet-ai-free', 'Voice sheet, AI tab, Free: the Pro band, previews only, stars work, no check', () => {
  const pinned = voiceTabs('AI voices');
  const band = `<div class="col" style="margin-top:14px;background:${C.ctlOnCamBg};border-radius:8px;padding:14px">
     <span style="${ty('subheadline', C.t1)}">AI voices are part of Pro</span><div style="height:4px"></div>
     <span style="${ty('footnote', C.t2)}">Play any voice to hear it. Pro makes AI audio for your own scripts, 300 credits a month.</span>
     <div style="height:12px"></div>${btn('Try 1 month free', 'primary', { full: true })}</div>`;
  const body = band + filters({}) + sectionHead('Favorites') + rowGroup([{ name: 'Zoe', g: 'F', a: 'US', fav: true }]) + `<div style="height:20px"></div>` + rowGroup(REC.map(v => Object.assign({}, v, v.name === 'Zadie' ? { playing: true } : {}, v.name === 'Zoe' ? { fav: true } : {}))) + accentHead('US') + rowGroup(US_FIRST);
  return screen(blackTop + largeSheet({ pinned, body }));
});
add('13-voice-sheet-iphone', 'Voice sheet, iPhone tab: the built picker, unchanged', () => {
  const pinned = voiceTabs('iPhone voices');
  const vr = (n, d, chk, last) => `<div class="row" style="min-height:62px;padding:12px 14px;align-items:center;${last ? '' : `box-shadow:inset 0 -1px 0 ${C.line}`}"><div class="col" style="flex:1;gap:2px"><div class="row" style="gap:8px;align-items:center"><span style="${ty('subheadline', C.t1)}">${n}</span><span style="height:18px;padding:0 6px;border-radius:4px;background:${C.camBg};${ty('captionStrong', C.t2, 'line-height:18px')}">Basic</span></div><span style="${ty('captionMedium', C.t2)}">${d}</span></div><div class="center" style="width:24px">${chk ? sym('checkmark', 18, C.acc, 'semibold') : ''}</div></div>`;
  const body = `<div style="height:16px"></div><div class="col" style="background:${C.ctlOnCamBg};border-radius:8px;overflow:hidden">${vr('Female', 'Samantha reads until you download Ava.', true)}${vr('Male', 'Aaron reads until you download Tom.', false, true)}</div>
    <div style="padding:8px 14px 0 14px;${ty('footnote', C.t2)}">Choosing a voice plays a short sample.</div>
    <div class="row" style="margin-top:16px;height:44px;padding:0 14px;gap:10px;align-items:center;background:${C.ctlOnCamBg};border-radius:8px">${sym('arrow.down.circle', 16, C.acc)}<span style="flex:1;${ty('row', C.t1)}">How to get Ava and Tom</span>${sym('chevron.right', 13, C.t2, 'semibold')}</div>`;
  return screen(blackTop + largeSheet({ pinned, body }));
});
add('14-voice-sheet-filter-empty', 'A filter with no voices: Scotland and Male', () => screen(blackTop + aiSheetPro({ accent: 'SC', gender: 'Male', empty: true })));
add('15-credits-popover', 'The ring tapped: the credits popover', () => {
  const base = listenBar({ chip: PRO }) + readingList(rows(3, { 3: { word: 'coffee' } }), { bottom: 696, off: 160 }) + dock({ speed: '1x' }).html;
  const pop = `<div class="abs" style="left:107px;top:100px;width:274px;z-index:50">
    <div class="abs" style="left:144px;top:-8px;width:18px;height:18px;background:#2C2C2E;transform:rotate(45deg);border-radius:3px"></div>
    <div class="col" style="position:relative;background:#2C2C2E;border-radius:13px;padding:14px 16px;gap:10px;box-shadow:0 10px 40px rgba(0,0,0,0.6)">
      <div class="row" style="gap:12px;align-items:center">${ring(36, 232, 300, { stroke: 5 })}<div class="col" style="gap:2px"><span style="${ty('subheadlineBold', C.t1)}">232 of 300 credits left this month.</span><span style="${ty('footnote', C.t2)}">Refills 12 January.</span></div></div>
      <div style="height:1px;background:${C.line}"></div>
      <span style="${ty('footnote', C.t2)}">1 credit = 100 letters of your script. Replays and previews are free.</span></div></div>`;
  return screen(base, { over: pop });
});
add('16-listen-ax5', 'AX5: the chip keeps its size (Large Content Viewer), the spoken word stays above the bar, the bar caps at AX1 and its button goes full width', () => {
  const d = dock({ speed: '0.9x' });
  const d2 = dock({ speed: '0.9x', playing: true });
  return screen(listenBar({ chip: TRIAL }) + readingList(rows(0, { 0: { word: 'welcome' } }), { bottom: d2.top }) + d2.html + voiceBar(BAR('none', { c: 14 }), d2.top));
}, { z: 'AX5' });
add('17-voice-sheet-ax5', 'Voice sheet at AX5: rows stack the gender and flag under the name, star and disc stay', () => screen(blackTop + aiSheetPro({
  favs: [{ name: 'Alistair', g: 'M', a: 'UK', fav: true }],
  rec: REC.slice(4).map(v => Object.assign({}, v, v.name === 'Zadie' ? { sel: true } : {})),
})), { z: 'AX5' });

// ---------- boards
const lab = (k, p) => `<div class="col" style="gap:3px;margin:22px 0 10px 0"><span class="board-k">${k}</span>${p ? `<span class="board-p">${p}</span>` : ''}</div>`;
add('20-board-voice-bar-states', 'The voice bar: every resting state, making and notice', () => {
  const col = list => `<div class="col" style="width:${W - 24}px">${list.map(([k, p, b]) => lab(k, p) + voiceBar(b)).join('')}</div>`;
  const A = [
    ['B-none', 'AI voice chosen, no audio yet', BAR('none')],
    ['B-edited', 'Edited or new sentences', BAR('edited', { n: 2, c: 2 })],
    ['B-partial', 'Some sentences not made', BAR('partial', { c: 3 })],
    ['B-making', 'Making; Cancel stops sending', BAR('making', { done: 9, all: 24 })],
    ['B-waiting', 'Making, offline: goes on by itself', BAR('waiting', { done: 9, all: 24 })],
    ['B-ready', '3 s, then the bar leaves', BAR('ready')],
    ['B-zero', 'Needs making, 0 credits', BAR('zero')],
    ['B-offline', 'Needs making, offline', BAR('offline')],
    ['B-free', 'Free, own script; closed once, never again', BAR('free')],
  ];
  const B = [
    ['B-pro-ended', 'Was Pro, some sentences without audio', BAR('proEnded')],
    ['B-on-hold', 'Billing problem, needs making', BAR('onHold')],
    ['N-failed', 'After one retry each', BAR('failed')],
    ['N-credits-out', '429 quota, Pro', BAR('creditsOut')],
    ['N-credits-out-trial', '429 quota, trial that renews', BAR('creditsOutTrial')],
    ['N-credits-out-trial-ending', '429 quota, trial cancelled', BAR('creditsOutTrialEnding')],
    ['N-ceiling', '503 ceiling, time from Retry-After', BAR('ceiling')],
    ['N-unavailable', '503 unavailable', BAR('unavailable')],
    ['N-retired', '400 unknown_voice', BAR('retired')],
    ['N-unverified', '401, or 403 while the phone sees Pro', BAR('unverified')],
  ];
  return `<div style="padding:28px 32px 40px 32px;background:#000;width:860px"><div class="board-title">Voice bar: states and notices</div>
    <div class="board-p" style="margin-top:6px;max-width:780px">Floats 10 pt above the dock, 12 pt from the sides. One title, one detail, at most one button (secondary: the play disc keeps the screen's one saffron). Notices carry a close button. Copy keys from copy.md section 2.</div>
    <div class="row" style="gap:48px;align-items:flex-start">${col(A)}${col(B)}</div></div>`;
}, { w: 860, h: 'auto' });

add('21-board-confirm-variants', 'The confirmation: Regenerate, Make the rest, short of credits, none left', () => {
  const card = (k, p, o) => `<div class="col" style="width:${W}px">${lab(k, p)}<div style="background:${C.camBg};border-radius:8px;overflow:hidden">${confirmBody(o).replace('height:50px', 'height:16px')}</div></div>`;
  const reg = card('C-regenerate', 'No Change: the voice stays', { title: 'Regenerate 2 sentences', voice: { name: 'Zadie', a: 'US', g: 'F' }, left: 232, total: 300, uses: 2, extra: 'Only the changed sentences are made again.', primary: 'Regenerate' });
  const rest = card('C-rest', 'After Cancel, credits out, or failures', { title: 'Make the rest', voice: { name: 'Zadie', a: 'US', g: 'F' }, change: true, left: 120, total: 300, uses: 3, extra: "6 sentences aren't made yet.", primary: 'Make the rest' });
  const short = card('C-short', 'Costs more than what is left: makes what fits (Q10)', { title: 'Make the AI voice', voice: { name: 'Zadie', a: 'US', g: 'F' }, change: true, left: 8, total: 300, uses: 14, short: true, extra: 'Sayfie makes as many sentences as 8 credits allow. The rest read with the iPhone voice until 12 January.', primary: 'Make AI voice' });
  const zero = `<div class="col" style="width:${W}px">${lab('C-zero', 'A voice row tapped with 0 credits: the system alert; nothing is sent, so no consent line')}<div style="position:relative;height:300px;background:#111;border-radius:8px;overflow:hidden">${iosAlert('No credits left', 'They refill on 12 January.', 'OK').replace(/top:360px/, 'top:90px').replace(/width:393px;height:852px/, 'width:393px;height:300px')}</div>
     ${lab('Consent line', "Final wording (the founder, 16 December 2026). One sentence plus the link: consent.body and consent.link")}<div style="background:${C.camBg};border-radius:8px;padding:16px"><div style="${ty('footnote', C.t2)}">${CONSENT.server} <span style="${ty('footnoteStrong', C.acc, 'text-decoration:underline;text-underline-offset:2px')}">${CONSENT.link}</span></div></div></div>`;
  return `<div style="padding:28px 32px 40px 32px;background:#000;width:900px"><div class="board-title">Confirmation variants</div>
    <div class="row" style="gap:50px;align-items:flex-start">${reg}${rest}</div><div class="row" style="gap:50px;align-items:flex-start">${short}${zero}</div></div>`;
}, { w: 900, h: 'auto' });

add('22-board-chip-marks-rows', 'The VoiceChip, the sentence marks and the voice row columns', () => {
  const chipRow = (c, p) => `<div class="row" style="gap:16px;align-items:center;margin:8px 0">${voiceChip(c)}<span class="board-p">${p}</span></div>`;
  const chips = [
    [{ left: 300, total: 300, voice: 'Zadie' }, 'Pro, start of the month'],
    [{ left: 120, total: 300, voice: 'Zadie' }, 'Pro, mid-month'],
    [{ left: 12, total: 300, voice: 'Alistair' }, 'Nearly used: no warning colour, the number says it'],
    [{ left: 0, total: 300, voice: 'Zadie' }, 'None left: the empty track'],
    [{ left: 36, total: 50, voice: 'Curtis' }, 'Trial: the ring is out of 50'],
    [{ left: 232, total: 300, voice: 'Ava' }, 'Pro reading with an iPhone voice: the ring stays'],
    [{ voice: 'Ava', free: true }, 'Free, or Pro ended: the name alone'],
  ].map(([c, p]) => chipRow(c, p)).join('');
  const markBox = (r, p) => `<div class="col" style="width:393px;padding:0 20px;background:#000">${lab(p[0], p[1])}${sentence(r)}</div>`;
  const marks = [
    markBox({ t: EDIT3, mark: 'edited', cur: false }, ['Edited, at rest', 'Solid saffron rule, pencil and the word. Plays the old AI audio']),
    markBox({ t: EDIT3, mark: 'edited', cur: true, whole: true }, ['Edited, playing', 'The whole sentence on a 20% saffron tint with a saffron underline: no word face, since the timings are old']),
    markBox({ t: NEW, mark: 'new', cur: false }, ['New, at rest', 'Dashed white rule, plus and the word. The iPhone voice reads it']),
    markBox({ t: NEW, mark: 'new', cur: true, word: 'walked' }, ['New, playing', 'The normal word face: the iPhone voice gives word timings']),
    markBox({ t: S[8], mark: 'notmade', cur: false }, ['Not made', 'Same as New with its own word; after Cancel, credits out or a failure']),
    markBox({ t: S[3], cur: true, word: 'coffee' }, ['Made, playing (reference)', 'The built spoken-word face']),
  ];
  const grid = `<div style="position:relative;width:361px">${rowGroup([{ name: 'Alistair', g: 'M', a: 'UK', fav: true }, { name: 'Zadie', g: 'F', a: 'US', sel: true }, { name: 'Rebecca', g: 'F', a: 'SC', playing: true }, { name: 'Sebastian', g: 'M', a: 'IE', retired: true }])}
    ${[6, 58, 213, 281, 317, 361].map(x => `<div class="abs" style="left:${x}px;top:-10px;bottom:-10px;width:1px;background:${C.ann};opacity:0.7"></div>`).join('')}</div>
    <div class="row board-p" style="width:361px;margin-top:14px;gap:0;font-size:11px"><span style="width:58px">disc 44</span><span style="width:155px">name (flex) + check</span><span style="width:68px">gender 60</span><span style="width:36px">flag</span><span>star</span></div>`;
  return `<div style="padding:28px 32px 40px 32px;background:#000;width:900px"><div class="board-title">Chip, marks, rows</div>
   <div class="row" style="gap:40px;align-items:flex-start"><div class="col" style="width:420px">${lab('VoiceChip (toolbar, trailing)', 'Ring 20 pt with the number, a hairline, the voice name in saffron. Two targets: the ring half opens the popover, the name half the voice sheet')}${chips}
     ${lab('Voice row', 'Columns line up across every row: disc 44, name (takes what is left), gender 60, flag 28, star 44, gaps 8. The check sits right after the name, inside its column')}${grid}</div>
     <div class="col">${marks.join('')}</div></div></div>`;
}, { w: 900, h: 'auto' });

add('23-board-ring-placement', 'Where the ring goes: the chosen toolbar chip against the alternatives', () => {
  const crop = (inner, h) => `<div style="position:relative;width:${W}px;height:${h}px;overflow:hidden;background:#000;border-radius:8px">${inner}</div>`;
  const top = c => crop(statusBar() + listenBar({ chip: c }) + `<div class="abs" style="left:20px;top:110px;width:353px;${ty('reading', C.t2)}">My name is Sari, and today I want to tell you our story.</div>`, 190);
  const wf = crop(statusBar() + `<div class="abs" style="left:0;top:54px;width:393px;height:44px">
      <div class="abs row" style="left:8px;top:0;height:44px;gap:4px;align-items:center">${sym('chevron.backward', 20, C.acc, 'semibold')}<span style="${ty('bodyStrong', C.acc, 'font-size:17px')}">Back</span></div>
      <div class="abs center" style="left:118px;top:0;height:44px"><span style="${ty('bar', C.t1)}">Listen</span></div>
      <div class="abs row" style="right:12px;top:0;height:44px;gap:8px;align-items:center">${ring(22, 232, 300)}<span style="${ty('subheadlineBold', C.t1)}">232</span><span style="${ty('bodyStrong', C.acc)}">Zadie</span></div></div>`, 120);
  const d = dock({ speed: '1x' });
  const pillAlt = crop(`<div style="position:absolute;left:0;top:${-(d.top - 180)}px;width:393px;height:852px">${d.html}
      <div class="abs row" style="right:12px;top:${d.top - 54}px;height:40px;padding:0 14px 0 8px;gap:8px;align-items:center;border-radius:20px;background:${C.ctlOnBlack};box-shadow:inset 0 0 0 1px ${C.line},0 6px 20px rgba(0,0,0,0.6)">${ring(22, 232, 300)}<span style="${ty('subheadlineBold', C.t1)}">232</span><div style="width:1px;height:16px;background:${C.line}"></div><span style="${ty('subheadline', C.acc)}">Zadie</span></div>
      <div class="abs" style="left:20px;top:${d.top - 160}px;width:353px;${ty('reading', C.t2)}">The work was hard, and the mornings were cold. But I loved the smell when my mother roasted the beans.</div></div>`, 290);
  return `<div style="padding:28px 32px 40px 32px;background:#000;width:900px"><div class="board-title">Where the credits ring lives</div>
    <div class="row" style="gap:40px;align-items:flex-start">
     <div class="col">${lab('Chosen: one VoiceChip in the toolbar', 'Ring, number and voice name grouped in one capsule. Always on screen, costs no reading height, matches iOS 26 toolbar capsules')}${top(PRO)}${lab('Trial', '')}${top(TRIAL)}${lab('Free: the name alone', '')}${top({ voice: 'Ava', free: true })}</div>
     <div class="col">${lab('Wireframe (not chosen)', 'Three loose items push "Listen" off centre and read as clutter')}${wf}${lab('Alternative: a pill floating above the dock (not chosen)', 'Close to the thumb and the voice bar, but it covers reading text on every scroll, and the floating bar would have to share its spot')}${pillAlt}</div></div></div>`;
}, { w: 900, h: 'auto' });
