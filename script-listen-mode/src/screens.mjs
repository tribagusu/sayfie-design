// screens.mjs - every export of design/script-listen-mode: the screens first, then the boards that place them (boards read ../exports and html/lines.json).
import fs from 'fs'; import path from 'path';
import { P16, SE3, F, setFrame, scriptPage, takesPage, C, BARS, ann, ty, sym, btn, SPACING, creditsChip, modeButton, saveItem, voiceChip, voiceChipToday, navBar, statusBar, setZ } from './lib.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname);

// ---- the script: pasted with empty lines between its paragraphs (the typed text, exactly)
export const PARAS = [
  ['Hi everyone, my name is Rina.', 'Today I want to tell you the story of our little coffee shop.'],
  [],
  ['Our shop is in Bandung, a city in the mountains of West Java.', 'The air here is cool, and coffee grows very well on the hills around the city.', 'My father was a coffee farmer for thirty years.'],
  [],
  ['When I was a child, I helped him in the garden every weekend.', 'I learned to pick only the red cherries, because the green ones taste sour.', 'Now we roast the beans ourselves, in a small room behind the shop.'],
  [],
  ['Every morning, the whole street smells like fresh coffee.', 'Our neighbours say it is the best alarm clock in Bandung.'],
  [],
  ['Thank you for watching.', 'Come and visit us soon!'],
];
const words = PARAS.flat().join(' ').split(/\s+/).length;
const secs = Math.max(5, Math.round(words / 130 * 60 / 5) * 5);
export const COUNT = `${words} words · ${Math.floor(secs / 60) ? Math.floor(secs / 60) + ' min ' : ''}${secs % 60 ? (secs % 60) + ' sec ' : ''}to read aloud`.replace('  ', ' ');
const TITLE = 'Our coffee shop story';
const LONG = "How my father's coffee farm in Bandung became our little shop on Jalan Braga";
const CARDS = [
  { img: 'take3.jpg', name: 'Take 3', detail: '58 sec · 48.1 MB · 1080p · today' },
  { img: 'take2.jpg', name: 'Take 2', star: true, detail: '1 min 2 sec · 51.6 MB · 1080p · today' },
  { img: 'take1-landscape.jpg', name: 'Take 1', detail: '1 min 9 sec · 57.0 MB · 1080p · yesterday' },
];
const base = { title: TITLE, count: COUNT, paras: PARAS, sp: 'A' };
const S = (o, f) => () => { setFrame(f || P16); try { return scriptPage(Object.assign({}, base, o)); } finally { setFrame(P16); } };
const T = (o, f) => () => { setFrame(f || P16); try { return takesPage(o); } finally { setFrame(P16); } };
const PRO = { credits: [232, 300], voice: 'Zoe' };
const PLAY = Object.assign({ mode: 'listen', playing: true, cur: 3, word: 'grows', pos: ['0:11', '0:58', 0.19] }, PRO);

// ---- board helpers
const img = (id, w, extra) => `<img class="shot" src="../exports/${id}.png" style="width:${w}px;${extra || ''}">`;
const cap = (h, p) => `<div class="col" style="gap:4px;max-width:100%"><div class="board-h">${h}</div>${p ? `<div class="board-p">${p}</div>` : ''}</div>`;
const fig = (id, w, h, p) => `<div class="col" style="gap:10px;width:${w}px">${img(id, w)}${cap(h, p)}</div>`;
const board = (title, sub, inner, w) => `<div style="width:${w}px;padding:40px;background:#0E0E0E" class="col"><div class="board-title">${title}</div><div class="board-p" style="margin-top:6px;max-width:${w - 80}px">${sub}</div><div style="height:28px"></div>${inner}</div>`;
const readLines = () => { try { return JSON.parse(fs.readFileSync(path.join(HERE, 'html/lines.json'), 'utf8')); } catch { return {}; } };
const PREV = '../../';

export const SCREENS = [
  // 1. Takes, the new header
  { id: '01-takes', name: 'Takes, new header', html: T({ title: TITLE, cards: CARDS }) },
  { id: '01b-takes-long-title', name: 'Takes, long title', html: T({ title: LONG, cards: CARDS }) },
  { id: '01c-takes-long-title-se', name: 'Takes, long title, SE', w: 375, h: 667, html: T({ title: LONG, cards: CARDS }, SE3) },
  // 2. Script mode at rest
  { id: '02-script', name: 'Script mode', html: S({ mode: 'script' }) },
  { id: '02b-script-se', name: 'Script mode, SE', w: 375, h: 667, html: S({ mode: 'script' }, SE3) },
  // 3. Script mode typing, then the same moment switched to Listen
  { id: '03-script-keyboard', name: 'Script mode, keyboard up', html: S({ mode: 'script', keyboard: true, save: true, scroll: 132, caret: [3, 'The air here is cool, and coffee grows very well on the hills'.length] }) },
  { id: '03b-listen-from-keyboard', name: 'Listen, switched while typing', same: '03-script-keyboard', html: S(Object.assign({}, PRO, { mode: 'listen', scroll: 132, cur: 3, pos: ['0:09', '0:58', 0.15] })) },
  // 4. Listen mode playing
  { id: '04-listen-playing', name: 'Listen mode, playing', same: '02-script', html: S(PLAY) },
  { id: '04b-listen-playing-se', name: 'Listen mode, playing, SE', w: 375, h: 667, same: '02b-script-se', html: S(Object.assign({}, PLAY, { cur: 2, word: 'mountains' }), SE3) },
  { id: '04c-listen-follow-long', name: 'Listen mode, following a long script', html: S(Object.assign({}, PLAY, { cur: 7, word: 'roast', follow: true, pos: ['0:24', '0:58', 0.41] })) },
  // 5. Listen mode paused
  { id: '05-listen-paused', name: 'Listen mode, paused', same: '02-script', html: S(Object.assign({}, PLAY, { playing: false, word: null })) },
  { id: '05b-listen-paused-call', name: 'Listen mode, paused by a call', same: '02-script', html: S(Object.assign({}, PLAY, { playing: false, word: null, pill: 'Paused: a call came in.' })) },
  // 6. Free, and Edited sentences in the two options
  { id: '06a-listen-free', name: 'Listen mode, Free', same: '02-script', html: S({ mode: 'listen', playing: true, cur: 2, word: 'mountains', voice: 'Ava', bar: BARS.free, pos: ['0:05', '0:58', 0.08] }) },
  { id: '06b-edited-underline', name: 'Edited, option 1 underline', html: S(Object.assign({}, PLAY, { cur: 6, word: 'red', follow: true, marks: { 5: 'edited', 6: 'edited', 9: 'new' }, markStyle: 'underline', bar: BARS.edited, pos: ['0:19', '0:58', 0.33] })) },
  { id: '06c-edited-tint', name: 'Edited, option 2 tint and gutter', same: '06b-edited-underline', html: S(Object.assign({}, PLAY, { cur: 6, word: 'red', follow: true, marks: { 5: 'edited', 6: 'edited', 9: 'new' }, markStyle: 'tint', bar: BARS.edited, pos: ['0:19', '0:58', 0.33] })) },
  { id: '06d-edited-underline-resting', name: 'Edited, option 1, another sentence read', html: S(Object.assign({}, PLAY, { cur: 4, word: 'farmer', follow: true, marks: { 5: 'edited', 6: 'edited', 9: 'new' }, markStyle: 'underline', bar: BARS.edited, pos: ['0:16', '0:58', 0.27] })) },
  // 7. spacing variants (each screen is the same moment; the board puts them side by side)
  { id: '07a-spacing-today', name: 'Spacing, Listen today', html: S(Object.assign({}, PLAY, { sp: 'now' })) },
  { id: '07b-spacing-A', name: 'Spacing A', html: S(Object.assign({}, PLAY, { sp: 'A' })) },
  { id: '07c-spacing-B', name: 'Spacing B', html: S(Object.assign({}, PLAY, { sp: 'B' })) },
  { id: '07d-spacing-B-script', name: 'Spacing B, Script mode', html: S({ mode: 'script', sp: 'B' }) },
  // 8. AX5
  { id: '08-listen-ax5', name: 'Listen mode, AX5', html: S(Object.assign({}, PLAY, { z: 'AX5', cur: 3, word: 'cool,', follow: true })) },
  { id: '08b-script-ax5', name: 'Script mode, AX5', html: S({ mode: 'script', z: 'AX5' }) },
  // 12. the first Listen: the voice guide over Listen mode
  { id: '12-first-listen-guide', name: 'First Listen, voice guide', html: () => S(Object.assign({}, PRO, { mode: 'listen', cur: 0, extra: guideSheet() }))() },
];

// ---- the voice guide (VoiceGuideSheet as built, unchanged), drawn for context over Listen mode
function guideSheet() {
  const top = 72;
  const row = (l, v) => `<div class="row" style="min-height:52px;padding:8px 14px;gap:10px;align-items:center"><div class="col" style="flex:1;gap:2px"><span style="${ty('rowBold', C.t1)}">${l}</span><span style="${ty('footnote', C.t2)}">${v}</span></div></div>`;
  const step = (n, t) => `<div class="row" style="gap:10px;align-items:flex-start"><div class="center" style="width:24px;height:24px;border-radius:12px;background:${C.acc};flex:none;${ty('footnoteBold', C.ink)}">${n}</div><span style="${ty('row', C.t1)}">${t}</span></div>`;
  return `<div class="abs" style="left:0;top:0;width:${F.w}px;height:${F.h}px;background:rgba(0,0,0,0.5);z-index:44"></div>
  <div class="abs col" style="left:0;top:${top}px;width:${F.w}px;height:${F.h - top}px;background:${C.camBg};border-radius:8px 8px 0 0;z-index:45;overflow:hidden">
    <div class="col" style="padding:24px 20px 0;gap:8px">
      <div class="center" style="width:44px;height:44px;border-radius:8px;background:${C.ctlOnCamBg};margin-bottom:8px">${sym('speaker.wave.2', 20, C.acc)}</div>
      <span style="${ty('headline', C.t1)}">Get natural voices</span>
      <span style="${ty('row', C.t1)}">The voices on this iPhone sound robotic. Apple has free natural voices, marked Enhanced or Premium, and you download them once. We recommend Ava and Tom.</span>
      <div style="height:12px"></div>
      <div class="col" style="background:${C.ctlOnCamBg};border-radius:8px">${row('Female', 'Samantha reads until you download a natural voice.')}<div style="height:1px;background:${C.line};margin-left:14px"></div>${row('Male', 'Fred reads until you download a natural voice.')}</div>
      <div style="height:8px"></div>
      <div class="col" style="gap:12px">${step(1, 'Open the <b>Settings</b> app.')}${step(2, 'Tap <b>Accessibility</b>.')}${step(3, 'Tap <b>Read &amp; Speak</b>.')}${step(4, 'Tap <b>Voices</b>, then <b>English</b>.')}</div>
    </div>
    <div class="abs col" style="left:0;bottom:0;width:${F.w}px;padding:12px 20px ${F.home + 8}px;background:${C.camBg};box-shadow:inset 0 1px 0 ${C.line}">${btn('Got it', 'primary', { full: true })}</div>
  </div>
  ${ann(16, 46, 'VoiceGuideSheet, unchanged: opens on the first switch to Listen while a natural voice is missing', 'white-space:normal;width:370px')}`;
}

// ---- boards
const W2 = 280;
SCREENS.push(
  { id: '07-spacing-board', name: 'Spacing variants', w: 1340, h: 'auto', html: () => board('Line and paragraph spacing: pick one',
    'The same moment in Listen mode at Large. Plus Jakarta Sans Regular 22 pt (.reading); its natural line is 27.72 pt. Both values are @ScaledMetric(relativeTo: .title2). A typed empty line is one empty line, so a paragraph gap is one empty line plus two paragraph spacings. Both modes use the chosen pair, so the text never moves.',
    `<div class="row" style="gap:36px;align-items:flex-start">
      ${fig('07a-spacing-today', W2, 'Listen today', 'lineSpacing 8, line pitch 35.7 pt. One block per sentence, 16 pt between sentences, the paste\'s paragraphs dropped.')}
      ${fig('07b-spacing-A', W2, 'A, slightly tighter (recommended)', 'lineSpacing 6, line pitch 33.7 pt (1.53 x). paragraphSpacing 8 pt. Paragraph gap (empty line) 83.4 pt baseline to baseline.')}
      ${fig('07c-spacing-B', W2, 'B, tighter', 'lineSpacing 4, line pitch 31.7 pt (1.44 x). paragraphSpacing 6 pt. Paragraph gap 75.4 pt baseline to baseline.')}
      ${fig('07d-spacing-B-script', W2, 'B in Script mode', 'The same pair in Script mode, so the founder sees B while writing too.')}
    </div>
    <div style="height:24px"></div><div class="board-p" style="max-width:1200px">Why A: the reader follows a moving word with their eyes and reads aloud after it. At 1.44 x (B) the saffron word's run nearly touches the lines above and below (4 pt apart), and descenders meet the next line's highlight at AX sizes. A keeps 6 pt between highlight runs and still fits 2 more lines on an iPhone 16 Pro than today (15 against 13 in the visible area).</div>`, 1340) },
  { id: '10-proof-board', name: 'Proof: the text does not move', w: 1360, h: 'auto', html: () => {
    const L = readLines(); const a = (L['02-script'] || '').split(';').filter(Boolean); const b = (L['04-listen-playing'] || '').split(';').filter(Boolean);
    const k = (L['03-script-keyboard'] || '').split(';').filter(Boolean), kb = (L['03b-listen-from-keyboard'] || '').split(';').filter(Boolean);
        const maxd = (x, y) => { let m = 0; x.forEach((v, i) => { const p = v.split(','), q = (y[i] || '').split(','); for (let j = 1; j < 4; j++) m = Math.max(m, Math.abs(+p[j] - +q[j])); }); return m.toFixed(2); };
    const same = (x, y) => x.length && x.length === y.length && +maxd(x, y) < 0.05;
    const tops = [...new Set(a.map(v => +v.split(',')[2]))].filter(t => t < 874);
    const SC = 0.8, w = Math.round(402 * SC);
    const guides = tops.map(t => `<div class="guide" style="left:0;width:${w * 2 + 40}px;top:${Math.round(t * SC)}px"></div>`).join('');
    return board('Proof: the text stays where it is',
      `Script mode (left) and Listen mode playing (right) are the same page drawn twice. The build measures every word of the text as the browser laid it out (left, top and width to 0.01 pt): ${a.length} words on the Script screen, ${b.length} on the Listen screen, ${same(a, b) ? 'none moved' : 'SOME MOVED'} (largest difference ${maxd(a, b)} pt, the browser's rounding of sub-pixel text runs). Switched while typing (screens 03 and 03b): ${k.length} words, ${same(k, kb) ? 'none moved' : 'SOME MOVED'} (largest difference ${maxd(k, kb)} pt). The dashed lines run across both screens at each line's top.`,
      `<div class="row" style="gap:48px;align-items:flex-start">
        <div style="position:relative;width:${w * 2 + 40}px;height:${Math.round(874 * SC)}px">${img('02-script', w, 'position:absolute;left:0;top:0')}${img('04-listen-playing', w, `position:absolute;left:${w + 40}px;top:0`)}${guides}</div>
        <div class="col" style="gap:10px;width:${w}px"><div style="position:relative;width:${w}px;height:${Math.round(874 * SC)}px">${img('02-script', w, 'position:absolute;left:0;top:0')}${img('04-listen-playing', w, 'position:absolute;left:0;top:0;opacity:0.5')}</div>${cap('Overlay, 50% each', 'Listen over Script at half opacity. A moved glyph would show twice; only the colours change (the read sentence white, the word saffron), and the header and the footer.')}</div>
      </div>`, 1360);
  } },
  { id: '11-transitions-board', name: 'Mode transitions', w: 1500, h: 'auto', html: () => board('Switching modes: what moves and what does not',
    'Top: from Script mode at rest. Bottom: from Script mode while typing; the keyboard goes down and the dock comes up in its place, the text holds still (03 and 03b are measured identical). Timings at the right; with Reduce Motion every move becomes a 0.2 s crossfade.',
    `<div class="row" style="gap:28px;align-items:flex-start">
      <div class="col" style="gap:28px">
        <div class="row" style="gap:20px;align-items:center">${fig('02-script', 250, 'Script mode', 'Tap the headphones.')}<div class="board-k">&#8594;</div>${fig('05-listen-paused', 250, 'Listen mode, paused', 'Nothing plays until Play or a sentence is tapped. The read sentence is the one Listen last stopped at, else the first.')}</div>
        <div class="row" style="gap:20px;align-items:center">${fig('03-script-keyboard', 250, 'Typing', 'The caret is in "The air here is cool..."')}<div class="board-k">&#8594;</div>${fig('03b-listen-from-keyboard', 250, 'Listen mode', 'Saved first. The caret\'s sentence becomes the read one, paused. Same scroll offset.')}</div>
      </div>
      <div class="col" style="gap:14px;width:560px">${timeline()}</div>
    </div>`, 1500) },
  { id: '09-board', name: 'Before and after', w: 1640, h: 'auto', html: () => board('Before and after',
    'Before: the Takes page, the Script page and the Listen page as built (from the mockups that match the code: design/script-page-record and design/listen-voice-ready, iPhone 16 at 393 pt). After: this design on an iPhone 16 Pro (402 pt). Listen is no longer a page; it is a mode of the Script page.',
    `<div class="col" style="gap:30px">
      <div class="row" style="gap:28px;align-items:flex-start">
        <div class="col" style="gap:10px;width:250px"><img class="shot" src="${PREV}script-page-record/exports/06a-takes-page.png" style="width:250px">${cap('Before: Takes', 'The project\'s name as the large title, Script in the bar, the words line and the Listen disc.')}</div>
        <div class="col" style="gap:10px;width:250px"><img class="shot" src="${PREV}script-page-record/exports/01-sample-from-onboarding.png" style="width:250px">${cap('Before: Script', 'Body 17 pt, the Listen disc in the header row, a separate Listen page.')}</div>
        <div class="col" style="gap:10px;width:250px"><img class="shot" src="${PREV}listen-voice-ready/exports/04-chip-pill-bar.png" style="width:250px">${cap('Before: Listen', 'Its own page: one block per sentence, no paragraphs, Credits | Voice in the bar.')}</div>
      </div>
      <div class="row" style="gap:28px;align-items:flex-start">
        ${fig('01-takes', 250, 'After: Takes', '"Takes" like "Projects"; the project\'s name with Script on its row; no words line, no Listen disc.')}
        ${fig('02-script', 250, 'After: Script mode', '.reading 22 pt as typed, paragraphs kept; Save and the headphones in the bar.')}
        ${fig('04-listen-playing', 250, 'After: Listen mode', 'The same text, not editable; credits and the Script button in the bar, Voice: Zoe and the dock below, Record hidden.')}
        ${fig('06b-edited-underline', 250, 'After: Edited marks', 'Option 1, underline (recommended).')}
        ${fig('06c-edited-tint', 250, 'Option 2', 'Tint and a gutter tick.')}
      </div>
    </div>`, 1640) },
  { id: '13-header-board', name: 'Header and chip details', w: 1300, h: 'auto', html: () => headerBoard() },
);

function timeline() {
  const rows = [
    ['Text glyphs', 'never move', null],
    ['Read sentence colour (camText2 to camText)', '0.2 s easeOut', [0, 0.2]],
    ['Edited marks (underline)', 'fade in 0.2 s', [0, 0.2]],
    ['Save to credits chip', 'crossfade 0.2 s', [0, 0.2]],
    ['Headphones to doc.text', 'symbol replace 0.2 s', [0, 0.2]],
    ['Record', 'fade out 0.15 s', [0, 0.15]],
    ['Keyboard (if up)', 'system, about 0.25 s', [0, 0.25]],
    ['Dock', 'slides up from the bottom 0.3 s, easeOut', [0.05, 0.35]],
    ['Voice: Zoe chip, voice bar', 'fade and rise 6 pt, 0.2 s after the dock', [0.25, 0.45]],
    ['Voice guide (first time only)', 'sheet, after the dock lands', [0.4, 0.5]],
  ];
  const scaleX = 520 / 0.5;
  return `<div class="board-h">Script to Listen</div>` + rows.map(([n, d, t]) => `<div class="col" style="gap:4px"><div class="row" style="justify-content:space-between"><span class="board-p" style="color:#fff">${n}</span><span class="board-p">${d}</span></div>
    <div style="position:relative;height:8px;background:rgba(255,255,255,0.06);border-radius:4px">${t ? `<div class="abs" style="left:${t[0] * scaleX}px;width:${(t[1] - t[0]) * scaleX}px;top:0;height:8px;border-radius:4px;background:${C.acc}"></div>` : `<div class="abs" style="left:0;right:0;top:3px;height:2px;background:${C.mint}"></div>`}</div></div>`).join('')
    + `<div class="row" style="justify-content:space-between" class="board-p"><span class="board-p">0 s</span><span class="board-p">0.25 s</span><span class="board-p">0.5 s</span></div>
    <div class="board-h" style="margin-top:8px">Listen to Script</div>
    <div class="board-p">Playback stops (not paused, so the lock screen's player goes). The word and the read sentence fade back to camText2, the marks fade out, the dock slides down 0.3 s, Record fades in 0.15 s after it, the chip crossfades back to Save, doc.text back to headphones. The keyboard does not open; a tap on the text puts the caret there, as today.</div>`;
}

function headerBoard() {
  const strip = (f, inner, label) => { setFrame(f); try { return `<div class="col" style="gap:8px"><div style="position:relative;width:${f.w}px;height:${f.sb + 44}px;background:#000;overflow:hidden;border-radius:6px;box-shadow:0 0 0 1px rgba(255,255,255,0.12)">${statusBar()}${inner}</div><div class="board-p">${label}</div></div>`; } finally { setFrame(P16); } };
  const nb = (f, o) => { setFrame(f); try { return navBar(o); } finally { setFrame(P16); } };
  const sm = (f, mode, o) => { setFrame(f); try { return modeButton(mode, o); } finally { setFrame(P16); } };
  const s16 = nb(P16, { back: 'Takes', trail: saveItem(false) + sm(P16, 'script', { targets: true }), gap: 16 });
  const l16 = nb(P16, { back: 'Takes', trail: creditsChip(232, 300) + sm(P16, 'listen', { targets: true }), gap: 8 });
  const lse = nb(SE3, { back: 'Takes', trail: creditsChip(232, 300) + sm(SE3, 'listen', { targets: true }), gap: 8 });
  const t16 = nb(P16, { back: 'Takes', title: 'Listen', trail: creditsChip(232, 300) + sm(P16, 'listen'), gap: 8 });
  const free = nb(P16, { back: 'Takes', trail: sm(P16, 'listen'), gap: 8 });
  const glyphs = ['doc.text', 'text.page', 'square.and.pencil', 'pencil.line'].map(g => `<div class="col" style="gap:6px;align-items:center"><div class="center" style="width:32px;height:32px;border-radius:16px;background:${C.ctlOnBlack}">${sym(g, 15, C.acc, 'semibold')}</div><span class="board-k" style="color:${g === 'doc.text' ? '#5AC8FA' : 'rgba(255,255,255,0.6)'}">${g}</span></div>`).join('');
  return board('The bar and the chips', 'The bar keeps Large type at every text size (as iOS bars do); a long press on the chip or the mode button shows the Large Content Viewer. Dashed blue: the 44 x 44 touch area.',
    `<div class="row" style="gap:40px;align-items:flex-start;flex-wrap:wrap">
      <div class="col" style="gap:22px">
        ${strip(P16, s16, 'Script mode: Save (barOff until the words change), then the headphones disc. No title (decision 2).')}
        ${strip(P16, l16, 'Listen mode, Pro: the credits chip (ring, 232, Credits), 8 pt, the doc.text disc in the same place as the headphones.')}
        ${strip(SE3, lse, 'Listen mode on an iPhone SE, the narrowest: "Takes" and the chip keep 100+ pt between them.')}
        ${strip(P16, free, 'Listen mode, Free (no credits): the doc.text disc alone.')}
        ${strip(P16, t16, 'Not chosen: a "Listen" title. iOS cannot centre it beside the chip and pushes it left; on the SE it would truncate.')}
      </div>
      <div class="col" style="gap:22px;width:420px">
        <div class="board-h">The voice chip, one size up</div>
        <div class="row" style="gap:24px;align-items:center;padding:16px;background:#000;border-radius:6px">${voiceChipToday('Zoe')}<span class="board-k">&#8594;</span>${voiceChip('Zoe')}</div>
        <div class="board-p">Today: 32 pt face, the name in footnoteStrong 13. Now: 36 pt face (44 to the touch), "Voice:" subheadlineMedium 15 camText2, the name subheadline 15 camText, chevron 12. Same menu (AI voices, iPhone voices, More voices...). At xxLarge and up it stops at a 44 pt face.</div>
        <div class="board-h" style="margin-top:6px">The credits chip</div>
        <div class="row" style="gap:24px;align-items:center;padding:16px;background:#000;border-radius:6px">${creditsChip(232, 300)}${creditsChip(18, 300)}${creditsChip(0, 300)}</div>
        <div class="board-p">One button (the whole capsule) opens the credits popover as built. Ring 20 pt, stroke 3.5; the number subheadlineBold camText, tabular; "Credits" subheadline camText2. No "Voice" half: the voice sheet opens from the chip's menu, More voices...</div>
        <div class="board-h" style="margin-top:6px">The Script glyph, checked on this Mac</div>
        <div class="row" style="gap:22px;padding:16px;background:#000;border-radius:6px">${glyphs}</div>
        <div class="board-p">doc.text (iOS 13+) is the pick: a page of lines reads as "the script". text.page needs iOS 18 and looks the same; the pencils read as "edit" rather than "the script".</div>
      </div>
    </div>`, 1300);
}
