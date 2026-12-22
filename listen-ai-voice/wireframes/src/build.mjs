// Low-fidelity wireframes for Listen's AI voice, revised 2026-12-16 after the founder's grill. Writes html/<id>.html and renders ../<id>.png with headless Chrome at 2x.
// Run: node design/listen-ai-voice/wireframes/src/build.mjs [id-prefix ...]
// iPhone XR, 414 x 896 pt, 1 CSS px = 1 pt. Colours are the app's tokens (Assets.xcassets). Blue numbered dots point to the notes column; they are not UI.
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '..'); const HTML = path.join(HERE, 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(HTML, { recursive: true });

const C = { bg: '#1A1A1A', t1: '#FFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)', face: 'rgba(255,255,255,0.18)', card: '#434343',
  line: 'rgba(255,255,255,0.16)', acc: '#F0B449', ink: '#2E2008', scrim: 'rgba(0,0,0,0.55)', ann: '#5AC8FA', alert: '#2C2C2E' };
const JK = "'Plus Jakarta Sans'", BR = "'Bricolage Grotesque'";
const f = (w, s, c, x = '') => `font-family:${JK};font-weight:${w};font-size:${s}px;line-height:1.3;color:${c};${x}`;
const FLAG = { US: '🇺🇸', UK: '🇬🇧', AU: '🇦🇺', IN: '🇮🇳', SG: '🇸🇬', PH: '🇵🇭', NG: '🇳🇬', IE: '🇮🇪', SC: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' };
const flag = (k, s = 17) => `<span style="font-family:'Apple Color Emoji';font-size:${s}px;line-height:1">${FLAG[k]}</span>`;

// ---- icons
const svg = (d, s, c, vb = 24) => `<svg width="${s}" height="${s}" viewBox="0 0 ${vb} ${vb}" style="flex:none">${d.replaceAll('CUR', c)}</svg>`;
const I = {
  play: (s, c) => svg('<path d="M7 4.5v15l13-7.5z" fill="CUR"/>', s, c),
  pause: (s, c) => svg('<rect x="6" y="4" width="4.2" height="16" rx="1" fill="CUR"/><rect x="13.8" y="4" width="4.2" height="16" rx="1" fill="CUR"/>', s, c),
  stop: (s, c) => svg('<rect x="6" y="6" width="12" height="12" rx="2" fill="CUR"/>', s, c),
  prev: (s, c) => svg('<path d="M18 5v14L8 12z" fill="none" stroke="CUR" stroke-width="2" stroke-linejoin="round"/><path d="M6 5v14" stroke="CUR" stroke-width="2" stroke-linecap="round"/>', s, c),
  next: (s, c) => svg('<path d="M6 5v14l10-7z" fill="none" stroke="CUR" stroke-width="2" stroke-linejoin="round"/><path d="M18 5v14" stroke="CUR" stroke-width="2" stroke-linecap="round"/>', s, c),
  replay: (s, c) => svg('<path d="M5 12a7 7 0 1 0 2.2-5.1" fill="none" stroke="CUR" stroke-width="2" stroke-linecap="round"/><path d="M4 4v4.5h4.5" fill="none" stroke="CUR" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>', s, c),
  back: (s, c) => svg('<path d="M15 4l-8 8 8 8" fill="none" stroke="CUR" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>', s, c),
  chev: (s, c) => svg('<path d="M9 5l7 7-7 7" fill="none" stroke="CUR" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>', s, c),
  down: (s, c) => svg('<path d="M7 10l5 5 5-5" fill="none" stroke="CUR" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>', s, c),
  check: (s, c) => svg('<path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="CUR" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>', s, c),
  x: (s, c) => svg('<path d="M6 6l12 12M18 6L6 18" stroke="CUR" stroke-width="2.4" stroke-linecap="round"/>', s, c),
  star: (s, c, on) => svg(`<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" fill="${on ? 'CUR' : 'none'}" stroke="CUR" stroke-width="1.8" stroke-linejoin="round"/>`, s, c),
  spin: (s, c) => svg('<circle cx="12" cy="12" r="9" fill="none" stroke="CUR" stroke-opacity="0.25" stroke-width="2.6"/><path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke="CUR" stroke-width="2.6" stroke-linecap="round"/>', s, c),
};
// progress ring: left = credits left now; used = the part a confirmation would use (drawn in white beside the saffron that stays)
function ring(size, left, total, used = 0, stroke = null) {
  const sw = stroke || Math.max(3, size / 7), r = (size - sw) / 2, cx = size / 2, L = 2 * Math.PI * r;
  const after = Math.max(0, left - used) / total, u = Math.min(used, left) / total;
  const arc = (frac, off, col) => frac <= 0 ? '' : `<circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-dasharray="${frac * L} ${L}" stroke-dashoffset="${-off * L}" transform="rotate(-90 ${cx} ${cx})"/>`;
  return `<svg width="${size}" height="${size}" style="flex:none"><circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${C.line}" stroke-width="${sw}"/>${arc(after, 0, C.acc)}${arc(u, after, C.t1)}</svg>`;
}

// ---- building blocks
const abs = (x, y, w, h, inner, st = '') => `<div style="position:absolute;left:${x}px;top:${y}px;${w != null ? `width:${w}px;` : ''}${h != null ? `height:${h}px;` : ''}${st}">${inner}</div>`;
let NOTES = [];
const ann = (x, y, text) => { NOTES.push(text); return abs(x, y, 24, 24, String(NOTES.length), `border-radius:50%;background:${C.ann};display:flex;align-items:center;justify-content:center;${f(800, 13, '#06222C')}z-index:70;box-shadow:0 0 0 2px #000;`); };
const statusBar = () => abs(0, 0, 414, 44, `<div style="position:absolute;left:44px;top:13px;${f(700, 16, C.t1)}">9:41</div><div style="position:absolute;right:28px;top:16px;width:26px;height:12px;border:1.5px solid ${C.t1};border-radius:3px"></div>`);
const home = () => abs(140, 882, 134, 5, '', `background:${C.t1};border-radius:3px;z-index:40`);
const ringChip = (left, total) => `<div style="height:44px;min-width:44px;display:flex;align-items:center;gap:6px;padding:0 4px">${ring(22, left, total)}<span style="${f(700, 16, C.t1)}">${left}</span></div>`;
function navBar({ voice = 'Zadie', credits = [232, 300] } = {}) {
  return abs(0, 44, 414, 44, `
    <div style="position:absolute;left:8px;top:9px;display:flex;align-items:center;gap:2px;${f(500, 17, C.acc)}">${I.back(22, C.acc)}Back</div>
    <div style="position:absolute;left:0;right:0;top:11px;text-align:center;${f(600, 17, C.t1)}">Listen</div>
    <div style="position:absolute;right:8px;top:0;height:44px;display:flex;align-items:center;gap:4px">
      ${credits ? ringChip(credits[0], credits[1]) : ''}
      <div style="height:44px;min-width:44px;display:flex;align-items:center;padding:0 6px;${f(600, 17, C.acc)}">${voice}</div></div>`,
    `border-bottom:1px solid ${C.line};`);
}
const SENT = [
  'Hello everyone, and welcome to our small coffee shop.',
  'My name is Sari, and today I want to tell you our story.',
  'Our shop is in Bandung, a city in the mountains of West Java.',
  'The air here is cool, and coffee grows very well on the hills around the city.',
  'My father was a coffee farmer for thirty years.',
  'When I was a child, I helped him in the garden every weekend.',
  'I did not like it very much.',
  'The work was hard, and the mornings were cold.',
];
const face = t => `<span style="background:${C.acc};color:${C.ink};border-radius:5px;padding:0 3px;margin:0 -3px;-webkit-box-decoration-break:clone;box-decoration-break:clone">${t}</span>`;
// rows: [{t, cur, word, whole, mark:'edited'|'new'|'notmade'}]
function reading(rows, { top = 89, size = 22, firstItem = '' } = {}) {
  const html = rows.map(r => {
    let t = r.t;
    if (r.word) t = t.replace(r.word, face(r.word));
    if (r.whole) t = face(t);
    const mk = r.mark ? {
      edited: [`3px solid ${C.acc}`, 'Edited', C.acc],
      new: [`3px dashed ${C.t3}`, 'New', C.t2],
      notmade: [`3px dashed ${C.t3}`, 'Not made', C.t2] }[r.mark] : null;
    const body = `<div style="${f(400, size, r.cur ? C.t1 : C.t2, 'line-height:1.45;')}">${t}</div>`;
    return mk ? `<div style="border-left:${mk[0]};margin:0 0 12px -12px;padding-left:9px"><div style="${f(700, 12, mk[2], 'letter-spacing:0.03em;margin-bottom:1px;')}">${mk[1].toUpperCase()}</div>${body}</div>`
      : `<div style="margin-bottom:12px">${body}</div>`;
  }).join('');
  return abs(0, top, 414, 896 - top, `<div style="padding:14px 20px">${firstItem}${html}</div>`, 'overflow:hidden;');
}
const rowsOf = (opts = {}) => SENT.map((t, i) => ({ t, ...(opts[i] || {}) }));
const disc = (icon, size, bg) => `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;flex:none">${icon}</div>`;
const transport = (play = 'play') => {
  const p = play === 'play' ? I.play(30, C.ink) : play === 'pause' ? I.pause(30, C.ink) : I.spin(30, C.ink);
  return `<div style="display:flex;justify-content:center;align-items:center;gap:28px;height:72px">${disc(I.prev(24, C.t1), 56, C.face)}${disc(p, 72, C.acc)}${disc(I.next(24, C.t1), 56, C.face)}</div>`;
};
function dock({ slot = '', play = 'play', speed = '1×' } = {}) {
  const seg = ['0.75×', '0.9×', '1×'].map(s => `<div style="flex:1;height:40px;border-radius:7px;display:flex;align-items:center;justify-content:center;${s === speed ? `background:#fff;${f(700, 15, '#1A1A1A')}` : f(500, 15, C.t2)}">${s}</div>`).join('');
  const controls = `<div style="display:flex;justify-content:space-between;margin-top:8px">
      <div style="height:44px;border-radius:8px;background:${C.face};display:flex;align-items:center;gap:8px;padding:0 14px;${f(600, 15, C.t1)}">${I.replay(18, C.t1)}Replay sentence</div>
      <div style="display:flex;gap:2px;padding:2px;border-radius:9px;background:${C.face};width:170px">${seg}</div></div>`;
  return `<div style="position:absolute;left:0;right:0;bottom:0;background:${C.bg};border-top:1px solid ${C.line};padding:12px 20px 40px;z-index:20">${slot}${transport(play)}${controls}</div>`;
}
const btn = (label, prim, x = '') => `<div style="min-height:44px;border-radius:8px;display:flex;align-items:center;justify-content:center;padding:6px 14px;text-align:center;white-space:nowrap;${prim ? `background:${C.acc};${f(700, 15, C.ink)}` : `background:${C.face};${f(700, 15, C.t1)}`}${x}">${label}</div>`;
// the voice bar: title, detail, one button, optional close
function vbar({ title, detail, button, prim = true, close = false, progress = null, cancel = false }) {
  const prog = progress != null ? `<div style="height:4px;border-radius:2px;background:${C.line};margin-top:8px"><div style="width:${progress * 100}%;height:4px;border-radius:2px;background:${C.acc}"></div></div>` : '';
  const right = button ? btn(button, prim) : cancel ? btn('Cancel', false) : '';
  return `<div style="background:${C.card};border-radius:8px;padding:10px 12px 10px 14px;margin-bottom:12px;display:flex;align-items:center;gap:12px;position:relative">
    <div style="flex:1;min-width:0"><div style="${f(700, 15, C.t1)}">${title}</div>${detail ? `<div style="${f(500, 14, C.t2, 'margin-top:2px;')}">${detail}</div>` : ''}${prog}</div>
    ${right}${close ? `<div style="width:32px;height:44px;display:flex;align-items:center;justify-content:center;margin-right:-6px">${I.x(18, C.t2)}</div>` : ''}</div>`;
}
const scrim = (z = 30) => abs(0, 0, 414, 896, '', `background:${C.scrim};z-index:${z}`);
const sheetBox = (inner, h, z = 35) => abs(0, 896 - h, 414, h, inner, `background:${C.bg};border-radius:12px 12px 0 0;z-index:${z};padding:20px 16px 0;box-sizing:border-box`);
const bigBtn = (label, prim) => `<div style="height:50px;border-radius:8px;margin-top:10px;display:flex;align-items:center;justify-content:center;${prim ? `background:${C.acc};${f(700, 17, C.ink)}` : `background:${C.face};${f(700, 17, C.t1)}`}">${label}</div>`;
const CONSENT = 'Your script is sent to our server and our voice provider to make the voice. The provider may keep it.';
function confirmBody({ title, voice = ['Zadie', 'US', 'Female'], change = true, left, total, used, line1, line2, extra = '', primary }) {
  const v = voice ? `<div style="display:flex;align-items:center;gap:12px;background:${C.card};border-radius:8px;padding:8px 10px;margin-top:14px">
      ${disc(I.play(18, C.t1), 44, C.face)}<div style="flex:1;display:flex;align-items:center;gap:8px;${f(600, 17, C.t1)}">${voice[0]} ${flag(voice[1])}<span style="${f(500, 15, C.t2)}">${voice[2]}</span></div>
      ${change ? `<div style="min-height:44px;display:flex;align-items:center;padding:0 4px;${f(600, 16, C.acc)}">Change</div>` : ''}</div>` : '';
  return `<div style="text-align:center;${f(700, 19, C.t1)}">${title}</div>${v}
    <div style="display:flex;align-items:center;gap:14px;margin:16px 4px 0">${ring(56, left, total, used, 8)}
      <div><div style="${f(700, 17, C.t1)}">${line1}</div><div style="${f(500, 15, C.t2)}">${line2}</div></div></div>
    ${extra ? `<div style="${f(500, 15, C.t2, 'margin:12px 4px 0;')}">${extra}</div>` : ''}
    <div style="${f(500, 14, C.t2, `margin:14px 4px 4px;padding-top:12px;border-top:1px solid ${C.line};`)}">${CONSENT}</div>
    ${bigBtn(primary, true)}${bigBtn('Cancel', false)}`;
}
// voice sheet
const segCtl = (labels, sel, h = 40) => `<div style="display:flex;gap:2px;padding:2px;border-radius:9px;background:${C.face}">${labels.map(l => `<div style="flex:1;height:${h}px;border-radius:7px;display:flex;align-items:center;justify-content:center;${l === sel ? `background:#fff;${f(700, 15, '#1A1A1A')}` : f(500, 15, C.t2)}">${l}</div>`).join('')}</div>`;
const accentBtn = a => `<div style="height:44px;border-radius:8px;background:${C.face};display:flex;align-items:center;gap:6px;padding:0 10px 0 12px;white-space:nowrap;${f(600, 15, C.t1)}">${a ? `${flag(a[0], 18)} ${a[1]}` : 'All accents'}${I.down(16, C.t2)}</div>`;
function voiceSheet({ tab = 'ai', head = '', filters = true, accent = null, gender = 'All', body = '', top = 54 } = {}) {
  const filt = filters ? `<div style="display:flex;gap:8px;padding:12px 16px 4px">${accentBtn(accent)}<div style="flex:1">${segCtl(['All', 'Female', 'Male'], gender)}</div></div>` : '';
  return abs(0, top, 414, 896 - top, `
    <div style="height:52px;position:relative"><div style="position:absolute;left:0;right:0;top:15px;text-align:center;${f(600, 17, C.t1)}">Voice</div>
    <div style="position:absolute;right:16px;top:15px;${f(600, 17, C.acc)}">Done</div></div>
    <div style="padding:0 16px">${segCtl(['AI voices', 'iPhone voices'], tab === 'ai' ? 'AI voices' : 'iPhone voices')}</div>${head}${filt}<div style="padding:6px 16px 0">${body}</div>`,
    `background:${C.bg};border-radius:12px 12px 0 0;z-index:35;overflow:hidden`);
}
const creditsLine = (left, total, text) => `<div style="display:flex;align-items:center;gap:10px;padding:12px 20px 0">${ring(22, left, total)}<div style="${f(500, 14, C.t2)}">${text}</div></div>`;
const secHead = t => `<div style="${f(700, 13, C.t2, 'letter-spacing:0.02em;margin:14px 4px 6px;display:flex;align-items:center;gap:6px;')}">${t}</div>`;
const gap = () => `<div style="height:12px"></div>`;
function vrow(name, fl, g, { chosen = false, playing = false, fav = false, free = false, last = false } = {}) {
  return `<div style="min-height:58px;display:flex;align-items:center;gap:10px;padding:5px 0 5px 8px;${last ? '' : `border-bottom:1px solid ${C.line};`}">
    ${disc(playing ? I.stop(18, C.ink) : I.play(18, C.t1), 44, playing ? C.acc : C.face)}
    <div style="flex:1;display:flex;align-items:center;gap:8px;${f(600, 16, C.t1)}">${name} ${flag(fl)}<span style="${f(500, 14, C.t2)}">${g}</span>${playing ? `<span style="${f(600, 12, C.acc)}">Playing</span>` : ''}</div>
    ${chosen && !free ? I.check(20, C.acc) : ''}
    <div style="width:44px;height:44px;display:flex;align-items:center;justify-content:center">${I.star(20, fav ? C.acc : C.t2, fav)}</div></div>`;
}
const group = rows => `<div style="background:${C.card};border-radius:8px;overflow:hidden">${rows}</div>`;
const REC = [['Avery', 'US', 'Male'], ['Curtis', 'US', 'Male'], ['Josh', 'US', 'Male'], ['Simon', 'US', 'Male'], ['Timothy', 'US', 'Male'], ['Zadie', 'US', 'Female'], ['Zoe', 'US', 'Female']];

// ---- screens
const S = [];
const add = (id, name, html, h = 896) => { const notes = NOTES; NOTES = []; S.push({ id, name, html, h, notes }); };
const listen = ({ nav = {}, rows = rowsOf(), dk = {}, firstItem = '' } = {}) => statusBar() + navBar(nav) + reading(rows, { firstItem }) + dock(dk) + home();

add('01-listen-made', 'Pro, the script fully made', listen({ rows: rowsOf({ 1: { cur: true, word: 'today' } }), dk: { play: 'pause', speed: '1×' } }) +
  ann(250, 50, 'Credits ring and number, always on Listen for Pro and the trial. Tap: popover with "232 of 300 credits left this month. Refills 12 January."') +
  ann(386, 92, 'The script\'s voice by name. Tap: the voice sheet on that voice\'s tab') +
  ann(20, 166, 'Plays Zadie\'s made audio from the phone, word by word. No network needed') +
  ann(386, 704, 'Slot empty: nothing to make. AI voice starts at 1x (iPhone voice 0.9x) until the reader changes it'));

add('02-listen-not-made', 'No AI audio yet', listen({ nav: { credits: [50, 50] }, dk: { speed: '0.9×', slot: vbar({ title: 'Hear this script in Zadie\'s voice', detail: '14 credits. The iPhone voice reads for now.', button: 'Make AI voice' }) } }) +
  ann(250, 50, 'Trial: ring full at 50') +
  ann(4, 600, 'B-none. The voice bar sits in the dock\'s slot, above Play. Play still works: the iPhone voice reads') +
  ann(386, 618, 'Opens the confirmation; nothing is sent from here') +
  ann(386, 812, '0.9x because the iPhone voice is reading'));

add('03-confirm-make', 'The confirmation (Make AI voice)', listen({ nav: { credits: [50, 50] }, dk: { speed: '0.9×' } }) + scrim() +
  sheetBox(confirmBody({ title: 'Make the AI voice', left: 50, total: 50, used: 14, line1: 'Uses 14 credits.', line2: '36 left after this.', primary: 'Make AI voice' }), 470) +
  ann(386, 488, 'Preview disc plays Zadie\'s bundled line; Change opens the AI tab and comes back here') +
  ann(4, 540, 'Ring: saffron = left after this, white = this job. Exact: 1 credit = 100 characters, counted before sending') +
  ann(4, 640, 'The consent sentence (LIS-16), on every confirmation. The button below is the reader\'s yes') +
  ann(386, 744, 'No "don\'t ask again". Cancel or a swipe down: nothing is sent'));

add('04-making-progress', 'Making, while playing', listen({ nav: { credits: [45, 50] }, rows: rowsOf({ 1: { cur: true, word: 'story' } }), dk: { play: 'pause', speed: '1×', slot: vbar({ title: 'Making Zadie\'s voice… 9 of 24', progress: 9 / 24, cancel: true }) } }) +
  ann(250, 50, 'Ring counts down as sentences are made') +
  ann(4, 622, 'B-making. Order: from the sentence Listen is on. Offline: "Waiting for the internet… 9 of 24"') +
  ann(386, 640, 'Cancel keeps and pays for what is made; the rest become Not made, with Make the rest') +
  ann(386, 166, 'Made sentences play at once. If playback catches up, it holds at the sentence end with a spinner on Play'));

const newSent = { t: 'Every morning he walked up the hills before the sun came up.', mark: 'new' };
const edRows = rowsOf({ 3: { cur: true, whole: true, mark: 'edited', t: 'The air here is cool, and good coffee grows on the green hills around the city.' } });
edRows.splice(5, 0, newSent);
add('05-listen-edited', 'After an edit', listen({ rows: edRows, dk: { play: 'pause', speed: '1×', slot: vbar({ title: 'Your script changed', detail: '2 sentences need Zadie\'s voice again. 2 credits.', button: 'Regenerate' }) } }) +
  ann(386, 296, 'Edited: plays its old AI audio (already paid), highlighted as a whole sentence, because the word timings belong to the old words') +
  ann(386, 470, 'New: read by the iPhone voice with its own word highlight. Dashed rule plus the word, never colour alone') +
  ann(4, 622, 'B-edited. Credits for the changed sentences only. Regenerate opens the confirmation without Change') +
  ann(250, 50, 'Same rules in Split take for its one sentence'));

const proHead = creditsLine(232, 300, '232 of 300 credits left this month. Refills 12 January.');
add('06-voice-sheet-ai-pro', 'Voice sheet, AI tab, Pro', statusBar() + navBar() + scrim() +
  voiceSheet({ head: proHead,
    body: secHead('FAVORITES') + group(vrow('Alistair', 'UK', 'Male', { fav: true, last: true })) + gap() +
      group(REC.map((r, i) => vrow(r[0], r[1], r[2], { chosen: r[0] === 'Zadie', playing: r[0] === 'Simon', fav: false, last: i === REC.length - 1 })).join('')) }) +
  ann(4, 150, 'Credits line with a small ring, always for Pro and trial') +
  ann(386, 210, 'Accent: flag and country (menu in 07). Gender: All / Female / Male') +
  ann(386, 312, 'Favorites on top when the reader has starred a voice that matches the filters. Star: 44 pt, outline or filled') +
  ann(4, 420, 'Recommended voices, no label. Then every voice by accent under flag headers') +
  ann(4, 640, 'Name, flag and gender on one line. Disc: preview only, free, offline. Row: chooses (confirmation if audio is missing)') +
  home());

const menuItem = (fl, label, n, sel = false) => `<div style="height:44px;display:flex;align-items:center;gap:10px;padding:0 14px;border-bottom:1px solid ${C.line};${f(500, 16, C.t1)}">
  <div style="width:18px">${sel ? I.check(16, C.t1) : ''}</div>${fl ? flag(fl, 19) : '<span style="width:19px"></span>'}<span style="flex:1">${label}</span>${n != null ? `<span style="${f(500, 15, C.t2)}">${n}</span>` : ''}</div>`;
add('07-accent-menu', 'The accent menu', statusBar() + navBar() + scrim() + voiceSheet({ head: proHead, body: '' }) +
  abs(16, 270, 290, null, menuItem(null, 'All accents', 176, true) + menuItem('US', 'United States', 101) + menuItem('UK', 'United Kingdom', 31) + menuItem('AU', 'Australia', 13) +
    menuItem('IN', 'India', 10) + menuItem('SG', 'Singapore', 7) + menuItem('PH', 'Philippines', 6) + menuItem('NG', 'Nigeria', 5) + menuItem('IE', 'Ireland', 2) + menuItem('SC', 'Scotland', 1),
    `background:${C.alert};border-radius:12px;overflow:hidden;z-index:50;box-shadow:0 10px 40px rgba(0,0,0,0.6)`) +
  ann(314, 280, 'System menu: flag, country name, count from the bundled list (176 on 2026-12-16)') +
  ann(314, 690, '"United Kingdom" next to "Scotland" is open question Q12. VoiceOver says the accent: "British accent"') + home());

add('08-confirm-new-voice', 'Choosing a new voice: the confirmation', statusBar() + navBar() + scrim() +
  voiceSheet({ head: proHead, accent: ['UK', 'United Kingdom'], gender: 'Male',
    body: group(vrow('Alistair', 'UK', 'Male', { fav: true }) + vrow('Ambrose', 'UK', 'Male') + vrow('Clive', 'UK', 'Male') + vrow('Craig', 'UK', 'Male', { last: true })) }) +
  abs(0, 0, 414, 896, '', `background:rgba(0,0,0,0.45);z-index:40`) +
  sheetBox(confirmBody({ title: 'Make the AI voice with Alistair', voice: ['Alistair', 'UK', 'Male'], left: 232, total: 300, used: 14, line1: 'Uses 14 credits.', line2: '218 left after this.',
    extra: 'Zadie\'s audio stays on your phone, so going back to Zadie is free.', primary: 'Make with Alistair' }), 540, 45) +
  ann(386, 372, 'Opens over the voice sheet only when the script has sentences with no Alistair audio. Cost = those sentences') +
  ann(386, 556, 'Going back to a voice already made: no confirmation, free') +
  ann(386, 660, 'Make with Alistair: both sheets close, Listen shows Alistair and the progress. Cancel: Zadie stays'));

add('09-voice-sheet-ai-free', 'Voice sheet, AI tab, Free', statusBar() + navBar({ voice: 'Samantha', credits: null }) + scrim() +
  voiceSheet({ head: `<div style="padding:12px 16px 0"><div style="background:${C.card};border-radius:8px;padding:12px 14px">
      <div style="${f(700, 15, C.t1)}">AI voices are part of Pro</div><div style="${f(500, 14, C.t2, 'margin-top:3px;')}">Play any voice to hear it. Pro makes AI audio for your own scripts, 300 credits a month.</div>
      <div style="margin-top:12px">${btn('Try 1 month free', true)}</div></div></div>`,
    body: group(REC.map((r, i) => vrow(r[0], r[1], r[2], { free: true, playing: r[0] === 'Zadie', fav: r[0] === 'Zoe', last: i === REC.length - 1 })).join('')) }) +
  ann(386, 150, 'Free\'s door in the voice sheet; replaces the approved Listen toggle (Q2). Get Pro when not eligible for the trial') +
  ann(386, 560, 'Free: the whole row plays the preview; no checkmark. Stars work for everyone') + home());

const badge = t => `<span style="${f(600, 12, C.t2, 'background:#1A1A1A;border-radius:4px;padding:1px 6px;margin-left:6px;')}">${t}</span>`;
add('10-voice-sheet-iphone', 'Voice sheet, iPhone tab', statusBar() + navBar({ voice: 'Samantha', credits: null }) + scrim() +
  voiceSheet({ tab: 'iphone', filters: false, body: gap() + group(`
      <div style="min-height:64px;display:flex;align-items:center;padding:10px 14px;border-bottom:1px solid ${C.line}"><div style="flex:1"><div style="${f(600, 16, C.t1)}">Female${badge('Basic')}</div><div style="${f(500, 13, C.t2)}">Samantha reads until you download Ava.</div></div>${I.check(20, C.acc)}</div>
      <div style="min-height:64px;display:flex;align-items:center;padding:10px 14px"><div style="flex:1"><div style="${f(600, 16, C.t1)}">Male${badge('Basic')}</div><div style="${f(500, 13, C.t2)}">Aaron reads until you download Tom.</div></div></div>`) +
      `<div style="${f(500, 13, C.t2, 'margin:8px 14px 16px;')}">Choosing a voice plays a short sample.</div>` +
      group(`<div style="min-height:48px;display:flex;align-items:center;gap:10px;padding:0 14px;${f(500, 15, C.t1)}"><span style="flex:1">How to get Ava and Tom</span>${I.chev(16, C.t2)}</div>`) }) +
  ann(386, 160, 'The built picker, unchanged, as the second tab. Free and offline. Choosing it keeps any AI audio; going back is free') + home());

add('11-voice-sheet-filter-empty', 'A filter with no voices', statusBar() + navBar() + scrim() +
  voiceSheet({ head: proHead, accent: ['SC', 'Scotland'], gender: 'Male',
    body: `<div style="text-align:center;padding:60px 20px"><div style="${f(600, 16, C.t1)}">No male voices from Scotland yet.</div>
      <div style="display:inline-flex;margin-top:14px;min-height:44px;align-items:center;padding:0 16px;border-radius:8px;background:${C.face};${f(700, 15, C.t1)}">Show all from Scotland</div></div>` }) +
  ann(80, 470, 'V-empty: one tap clears the gender filter and keeps the accent') + home());

add('12-listen-free-own-script', 'Free, own script', listen({ nav: { voice: 'Samantha', credits: null }, dk: { speed: '0.9×', slot: vbar({ title: 'Your scripts read with the iPhone voice', detail: 'AI voices come with Pro.', button: 'Make AI voice', prim: false, close: true }) } }) +
  ann(386, 92, 'Free: no ring. The voice is the iPhone voice') +
  ann(4, 620, 'B-free. Make AI voice opens the built Get Pro sheet with the 1-month trial; after the trial starts, the confirmation opens') +
  ann(386, 600, 'Closed once, never comes back (Q11). Secondary style: a door, not an ad'));

const board = (title, items) => `<div style="padding:24px 0 10px;background:#0E0E0E"><div style="${f(700, 20, C.t1, `font-family:${BR};margin:0 16px 18px;`)}">${title}</div>${items.join('')}</div>`;
const crop = (label, inner) => `<div style="margin:0 0 22px"><div style="${f(700, 13, C.ann, 'margin:0 0 6px 16px;')}">${label}</div><div style="background:${C.bg};border-top:1px solid ${C.line};border-bottom:1px solid ${C.line};padding:12px 20px 0">${inner}</div></div>`;
add('13-voice-bar-states', 'Voice bar: resting states and notices', board('Voice bar: states and notices', [
  crop('B-partial (after Cancel, or credits refilled)', vbar({ title: 'Zadie read 18 of 24 sentences', detail: 'The rest use the iPhone voice. 3 credits to make them.', button: 'Make the rest' })),
  crop('B-waiting (making, offline)', vbar({ title: 'Waiting for the internet… 9 of 24', progress: 9 / 24, cancel: true })),
  crop('B-ready (3 s, then the slot clears)', vbar({ title: 'Zadie\'s voice is ready.' })),
  crop('B-offline (needs making)', vbar({ title: 'You\'re offline', detail: 'Making the AI voice needs the internet. Everything else works.' })),
  crop('B-zero (needs making, no credits)', vbar({ title: 'No credits left', detail: 'They refill on 12 January. The iPhone voice reads for now.' })),
  crop('N-failed (after one retry each)', vbar({ title: '2 sentences couldn\'t be made', detail: 'They used no credits. The iPhone voice reads them.', button: 'Try again', prim: false, close: true })),
  crop('N-credits-out (429 quota during making, Pro)', vbar({ title: 'Your credits ran out', detail: 'Zadie read 18 of 24 sentences. The rest use the iPhone voice until 12 January.', close: true })),
  crop('N-credits-out-trial (trial that renews)', vbar({ title: 'Your trial\'s credits ran out', detail: 'Zadie read 18 of 24 sentences. From 12 January, Pro gives you 300 credits a month.', close: true })),
  crop('N-ceiling (503 ceiling, time from Retry-After)', vbar({ title: 'The AI voice is off for now', detail: 'It can make the rest at 7:00 tomorrow. Made sentences are kept, and the rest used no credits.', close: true })),
  crop('N-retired (400 unknown_voice)', vbar({ title: 'Alistair isn\'t available anymore', detail: 'Audio already made still plays. Choose another voice to make the rest.', button: 'Change voice', prim: false, close: true })),
  crop('B-pro-ended (some sentences without audio)', vbar({ title: 'Pro has ended', detail: 'Zadie\'s audio still plays. Making new audio needs Pro.', button: 'Get Pro', prim: false })),
  crop('B-on-hold', vbar({ title: 'Your Pro is on hold', detail: 'Apple couldn\'t take your last payment. Update it, and Pro comes back by itself.', button: 'Update payment', prim: false })),
]), 'auto');

const chip = (l, t, note) => `<div style="display:flex;align-items:center;gap:12px;margin-bottom:8px"><div style="background:#000;border-radius:8px;padding:0 6px">${ringChip(l, t)}</div><div style="${f(500, 13, C.t2)}">${note}</div></div>`;
const card = inner => `<div style="background:${C.bg};border-radius:12px;padding:18px 16px 16px;margin:0 12px">${inner}</div>`;
add('14-credits-and-confirm-variants', 'Credits ring and confirmation variants', board('Credits ring and confirmations', [
  crop('T-ring: the toolbar chip at several levels', chip(300, 300, 'Pro, start of the month') + chip(120, 300, 'Pro, mid-month') + chip(12, 300, 'Pro, nearly used. No warning colour; the number says it') + chip(0, 300, 'None left: empty ring') + '<div style="height:6px"></div>'),
  crop('P-popover (tap the ring)', `<div style="background:${C.alert};border-radius:12px;padding:14px 16px;margin-bottom:14px"><div style="${f(700, 16, C.t1)}">232 of 300 credits left this month.</div><div style="${f(500, 14, C.t2, 'margin-top:2px;')}">Refills 12 January.</div><div style="${f(500, 14, C.t2, 'margin-top:8px;')}">1 credit = 100 letters of your script. Replays and previews are free.</div></div>`),
  `<div style="margin:0 0 22px">${`<div style="${f(700, 13, C.ann, 'margin:0 0 6px 16px;')}">C-regenerate (no Change: the voice stays)</div>`}${card(confirmBody({ title: 'Regenerate 2 sentences', voice: ['Zadie', 'US', 'Female'], change: false, left: 232, total: 300, used: 2, line1: 'Uses 2 credits.', line2: '230 left after this.', extra: 'Only the changed sentences are made again.', primary: 'Regenerate' }))}</div>`,
  `<div style="margin:0 0 22px">${`<div style="${f(700, 13, C.ann, 'margin:0 0 6px 16px;')}">C-short (costs more than what is left; Q10)</div>`}${card(confirmBody({ title: 'Make the AI voice', left: 8, total: 300, used: 8, line1: 'This script needs 14 credits. You have 8.', line2: '', extra: 'Sayfie makes as many sentences as 8 credits allow. The rest read with the iPhone voice until 12 January.', primary: 'Make AI voice' }))}</div>`,
  `<div style="margin:0 0 22px">${`<div style="${f(700, 13, C.ann, 'margin:0 0 6px 16px;')}">C-zero (a voice row tapped with 0 credits; nothing is sent, so no consent line)</div>`}
    <div style="width:270px;margin:0 auto;background:${C.alert};border-radius:14px;overflow:hidden"><div style="padding:18px 16px 14px;text-align:center"><div style="${f(700, 17, C.t1)}">No credits left</div><div style="${f(500, 13.5, C.t1, 'margin-top:4px;')}">They refill on 12 January.</div></div>
    <div style="height:46px;border-top:1px solid ${C.line};display:flex;align-items:center;justify-content:center;${f(700, 17, C.acc)}">OK</div></div></div>`,
]), 'auto');

// AX5: body 53, callout 51, headline 44; only the dock is drawn at AX sizes.
const ax = (w, s, c, x = '') => f(w, s, c, 'line-height:1.22;' + x);
add('15-listen-ax5', 'The voice bar at AX5', statusBar() + navBar({ credits: [50, 50] }) +
  abs(0, 89, 414, 200, `<div style="padding:14px 20px;${ax(400, 53, C.t1)}">Hello everyone, and</div>`, 'overflow:hidden') +
  `<div style="position:absolute;left:0;right:0;top:236px;bottom:0;background:${C.bg};border-top:1px solid ${C.line};padding:12px 16px;z-index:20;overflow:hidden">
    <div style="background:${C.card};border-radius:8px;padding:12px 14px">
      <div style="${ax(700, 37, C.t1)}">Hear this script in Zadie's voice</div>
      <div style="${ax(500, 33, C.t2, 'margin-top:4px;')}">14 credits. The iPhone voice reads for now.</div>
      <div style="min-height:44px;border-radius:8px;background:${C.acc};margin-top:12px;padding:8px;text-align:center;${ax(700, 33, C.ink)}">Make AI voice</div></div>
    <div style="display:flex;justify-content:center;gap:28px;margin-top:14px">${disc(I.prev(30, C.t1), 64, C.face)}${disc(I.play(36, C.ink), 84, C.acc)}${disc(I.next(30, C.t1), 64, C.face)}</div></div>` +
  ann(386, 92, 'The toolbar keeps its size (iOS does not scale bar items past AX1); the ring\'s value is spoken') +
  ann(4, 246, 'At AX sizes the button goes full width under the text, and the voice bar scrolls inside the dock so the transport is never covered (ui-designer to measure)') + home());

// ---- render
const PAGE = (title, body, h, notes = []) => `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title><style>
@font-face{font-family:'Plus Jakarta Sans';src:url('../assets/fonts/PlusJakartaSans.ttf') format('truetype');font-weight:200 800}
@font-face{font-family:'Bricolage Grotesque';src:url('../assets/fonts/BricolageGrotesque.ttf') format('truetype');font-weight:200 800}
html,body{margin:0;background:#0E0E0E;-webkit-font-smoothing:antialiased}*{box-sizing:border-box}
#screen{position:relative;width:414px;${h === 'auto' ? '' : `height:${h}px;`}overflow:hidden;background:#000}</style></head>
<body><div id="wrap" style="display:flex;align-items:flex-start;background:#0E0E0E"><div id="screen">${body}</div>${notes.length ? `<div style="width:260px;padding:20px 16px;font-family:'Plus Jakarta Sans'"><div style="font:700 15px/1.3 'Bricolage Grotesque';color:#fff;margin-bottom:12px">${title}</div>${notes.map((n, i) => `<div style="display:flex;gap:8px;margin-bottom:12px"><div style="flex:none;width:22px;height:22px;border-radius:50%;background:#5AC8FA;color:#06222C;font:800 12px/22px 'Plus Jakarta Sans';text-align:center">${i + 1}</div><div style="font:500 13px/1.4 'Plus Jakarta Sans';color:rgba(255,255,255,0.85)">${n}</div></div>`).join('')}</div>` : ''}</div>
<script>document.fonts.ready.then(()=>{document.title='H:'+Math.ceil(document.getElementById('wrap').getBoundingClientRect().height)})</script></body></html>`;
const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', '--virtual-time-budget=4000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=' + path.join(process.env.TMPDIR || '/tmp', 'listen-ai-voice-chrome')];
const run = args => { for (let i = 0; ; i++) { try { return execFileSync(CHROME, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { if (i >= 2) throw e; } } };
const only = process.argv.slice(2);
for (const s of S) {
  if (only.length && !only.some(p => s.id.startsWith(p))) continue;
  const file = path.join(HTML, s.id + '.html'); fs.writeFileSync(file, PAGE(s.name, s.html, s.h, s.notes));
  const w = s.notes.length ? 674 : 414;
  let h = s.h;
  if (h === 'auto') { const dom = run([...flags, `--window-size=${w},4000`, '--dump-dom', 'file://' + file]); const m = dom.match(/<title>H:(\d+)<\/title>/); h = m ? +m[1] : 2000; }
  run([...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, s.id + '.png')}`, 'file://' + file]);
  console.log(s.id.padEnd(40), `${w}x${h}`);
}
