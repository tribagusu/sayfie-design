// screens.mjs - Music on the Edit page (2026-12-20): the phone screens (3x) for design/music-pane/spec.md, from ux.md sections 3 to 8.
// The Edit page parts are the approved edit-layout ones (lib.mjs); this file adds the Music lane's states, the Music bar, the Volume
// and Fade panes, the song picker and its rows, the first-import alert, the delete confirmation, the Storage page's My music and
// Settings' Music credits. Every number here is in spec.md. Panes are also laid out on the SE and measured there, not exported.
import {
  C, RAD, SE, P402, geo, page, ty, sym, ringSvg, BARS, ratio, rgb, over, setTake, statusBar, home, ann,
} from './lib.mjs';

const TAB = 'font-variant-numeric:tabular-nums';
const phone = (id, name, html, d = P402, x = {}) => ({ id, name, w: d.w, h: d.h, scale: 3, html, d, ...x });

// ================================================================ the take: 1:40, captions all through, four overlays
const WORDS = ('Hi, I am Dimas and today I want to show you how we roast our coffee every morning. We buy green beans from two farms ' +
  'in Java and we taste every batch before it goes on the shelf. Good coffee starts with good beans, not with a big machine. ' +
  'The roaster is small, so we roast twelve kilos at a time and we listen for the first crack. After that it is about two more ' +
  'minutes, and then the beans go into the cooling tray. We let them rest for a day before we grind them. If you come by this ' +
  'weekend, ask for the Flores beans. They taste of dark chocolate and a little orange. See you at the shop, and thank you for ' +
  'watching this video until the end.').split(' ');
function makeLines(len) {
  const out = []; let t = 0.4, i = 0, sentence = 1;
  while (t < len - 1.5) {
    const n = 3 + (i % 2), words = []; for (let k = 0; k < n; k++) words.push(WORDS[(i * 4 + k) % WORDS.length]);
    const dur = 1.6 + (i % 3) * 0.2, b = Math.min(len - 0.4, t + dur);
    out.push([t, b, words.join(' '), sentence]); if (i % 4 === 3) sentence++;
    t = b + (i % 4 === 3 ? 0.6 : 0); i++;
  }
  return out;
}
const TAKE = { len: 100, lines: makeLines(100), items: [{ n: 1, a: 8, b: 12, pic: 'latte' }, { n: 2, a: 24, b: 28, pic: 'beans' }, { n: 3, a: 53, b: 57.5, pic: 'shop' }, { n: 4, a: 63, b: 67, pic: 'latte' }] };
setTake(TAKE);

// One Add on an empty lane (ux.md 5.1): a 60 s song on a 100 s take is two copies, 0.5 s out and in at the join, 2 s out at the end.
const CHILL = [{ a: 0, b: 60, name: 'Chillhop', fin: 0, fout: 0.5 }, { a: 60, b: 100, name: 'Chillhop', fin: 0.5, fout: 2 }];

const base = (d = P402, x = {}) => ({
  d, top: 'export', stage: { t: 58.5, captions: true }, play: { t: 58.5, undo: true },
  track: { now: 58.5, scale: 32, items: TAKE.items, cap: 'blocks', music: { blocks: CHILL } }, strip: {}, ...x,
});
const musicTrack = (now, music, x = {}) => ({ now, scale: 32, items: TAKE.items, cap: 'blocks', music, dim: ['overlay', 'captions'], ...x });

// ================================================================ panes over the track (196)
const blockLine = t => `<div style="height:18px;display:flex;align-items:center"><span style="${ty('footnoteStrong', C.t2, TAB)}">${t}</span></div>`;
const valueCol = (t, w = 56) => `<span style="width:${w}px;flex:none;text-align:right;${ty('footnoteStrong', C.t1, TAB)}">${t}</span>`;
function slider(f, mark) {
  return `<div style="position:relative;flex:1;height:44px"><div class="abs" style="left:0;right:0;top:21px;height:2px;border-radius:1px;background:rgba(255,255,255,0.2)"></div>
    <div class="abs" style="left:0;width:${f * 100}%;top:21px;height:2px;border-radius:1px;background:${C.acc}"></div>
    ${mark !== undefined ? `<div class="abs" style="left:calc(${mark * 100}% - 1px);top:16px;width:2px;height:12px;border-radius:1px;background:${C.t2}"></div>` : ''}
    <div class="abs" style="left:calc(${f * 100}% - 11px);top:11px;width:22px;height:22px;border-radius:11px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,0.35)"></div></div>`;
}
// Volume (ux.md 6.4): -40 to 0 dB, 1 dB steps, "Default" at -20; quiet at the left, loud at the right
const volumePane = (line, db, applyOff) => {
  const f = (db + 40) / 40;
  return `<div class="col" id="volume" style="padding:12px 16px">${blockLine(line)}<div style="height:12px"></div>
    <div class="row" id="volumeRow" style="height:44px;align-items:center">
      <div class="center" style="width:24px;height:44px;flex:none">${sym('speaker.fill', 15, C.t2, 'regular')}</div><div style="width:8px"></div>
      ${slider(f, 0.5)}<div style="width:8px"></div>
      <div class="center" style="width:24px;height:44px;flex:none">${sym('speaker.wave.3.fill', 15, C.t2, 'regular')}</div>${valueCol(`${db} dB`)}</div>
    <div style="position:relative;height:18px"><span class="abs" style="left:calc(32px + (100% - 32px - 88px) * 0.5);top:4px;transform:translateX(-50%);font-family:'Plus Jakarta Sans';font-weight:500;font-size:11px;line-height:14px;color:${C.t2}">Default</span></div>
    <div style="height:16px"></div>
    <div class="row center" id="applyAll" style="height:44px;border-radius:${RAD}px;background:${C.ctl};${applyOff ? 'opacity:0.45' : ''}"><span style="${ty('subheadlineBold', C.t1)}">Apply to all music</span></div></div>`;
};
// Fade (ux.md 6.5): two rows, 0 to 5 s in 0.1 s steps
const fadeRow = (name, s, id) => `<div class="row" id="${id}" style="height:44px;align-items:center"><span style="width:72px;flex:none;${ty('footnoteStrong', C.t1)}">${name}</span>${slider(s / 5)}${valueCol(`${s.toFixed(1)} s`)}</div>`;
const fadePane = (line, fin, fout) => `<div class="col" id="fade" style="padding:12px 16px">${blockLine(line)}<div style="height:12px"></div>
  ${fadeRow('Fade in', fin, 'fadeIn')}<div style="height:8px"></div>${fadeRow('Fade out', fout, 'fadeOut')}<div style="height:8px"></div>
  <div style="min-height:16px;${ty('footnote', C.t2)}">Fades show as slopes at the ends of the block.</div></div>`;

// ================================================================ the picker's rows (52)
const HAIR = `<div class="abs" style="left:56px;right:0;bottom:0;height:1px;background:${C.line}"></div>`;
const pill = (t, off) => `<div class="center" data-pill="${t}" style="width:64px;height:32px;flex:none;border-radius:${RAD}px;background:${C.ctl};${off ? 'opacity:0.45' : ''}"><span style="${ty('footnoteBold', C.t1)}">${t}</span></div>`;
const disc = (face, glyph) => `<div class="center" style="width:32px;height:32px;border-radius:16px;background:${face}">${glyph}</div>`;
// state: 'idle' (play), 'trying' (pause, accent disc, name in accent), 'loading' (spinner while the try starts)
function songRow(name, detail, o = {}) {
  const st = o.state || 'idle';
  const g = st === 'trying' ? disc(C.acc, sym('pause.fill', 13, C.ink))
    : st === 'loading' ? disc(C.ctl, '<span class="spin"></span>') : disc(C.ctl, sym('play.fill', 13, C.t1, 'semibold', 'margin-left:2px'));
  return `<div class="row" data-song="${name}" style="position:relative;height:52px;align-items:center;padding:0 16px 0 4px">
    <div class="center" style="width:44px;height:44px;flex:none">${g}</div>
    <div class="col" style="flex:1;min-width:0;margin-left:8px;gap:1px"><span style="${ty('subheadline', st === 'trying' ? C.acc : C.t1, 'white-space:nowrap')}">${name}</span><span style="${ty('captionMedium', C.t2, 'white-space:nowrap;' + TAB)}">${detail}</span></div>
    ${o.button === null ? '' : pill(o.button || 'Add', o.off)}${o.last ? '' : HAIR}</div>`;
}
const importRow = () => `<div class="row" id="importRow" style="position:relative;height:52px;align-items:center;padding:0 16px 0 4px">
  <div class="center" style="width:44px;height:44px;flex:none">${disc(C.ctl, sym('folder.badge.plus', 15, C.acc, 'regular'))}</div>
  <div class="col" style="flex:1;margin-left:8px;gap:1px"><span style="${ty('subheadline', C.acc)}">Import from Files</span><span style="${ty('captionMedium', C.t2)}">Audio files up to 10 minutes</span></div>${HAIR}</div>`;
const importingRow = (name, pct) => `<div class="row" id="importing" style="position:relative;height:52px;align-items:center;padding:0 16px 0 4px">
  <div class="center" style="width:44px;height:44px;flex:none">${ringSvg(32, 3, pct)}</div>
  <div class="col" style="flex:1;margin-left:8px;gap:1px"><span style="${ty('subheadline', C.t1)}">${name}</span><span style="${ty('captionMedium', C.t2, TAB)}">Copying… ${pct}%</span></div>${pill('Stop')}${HAIR}</div>`;
// a failed import: its own height, the glyph in the play slot, the file's name, the message, OK (or Try again where it helps)
const errorRow = (name, msg, btn = 'OK') => `<div class="row" id="importError" style="position:relative;min-height:52px;align-items:center;padding:8px 16px 8px 4px">
  <div class="center" style="width:44px;height:44px;flex:none;align-self:flex-start">${sym('exclamationmark.triangle', 18, C.acc, 'regular')}</div>
  <div class="col" style="flex:1;margin-left:8px;gap:2px;padding-right:12px"><span style="${ty('subheadline', C.t1)}">${name}</span><span style="${ty('captionMedium', C.t2)}">${msg}</span></div>${pill(btn)}${HAIR}</div>`;
const emptyMine = `<div style="padding:16px 16px 0;${ty('footnote', C.t2)}">Songs you import are copied into Sayfie and stay on this iPhone.</div>`;

const MOODS = [['Chillhop', 'Cozy, steady · 1:00'], ['Calm Piano', 'Calm, reflective · 1:00'], ['Warm Acoustic', 'Friendly, personal · 1:00'], ['Upbeat Pop', 'Bright, energetic · 1:00'],
  ['Minimal Tech', 'Confident, focused · 1:00'], ['Ambient Focus', 'Airy, thoughtful · 1:00'], ['Cafe Jazz', 'Relaxed, warm · 1:00'], ['Inspiring', 'Hopeful, gentle · 1:00'],
  ['Light Funk', 'Playful, groovy · 1:00'], ['Smooth R&amp;B', 'Smooth, late night · 1:00']];
const LOFI = [['Lo-fi Jazzy', 'Jazz piano, easy · 1:00'], ['Lo-fi Boom Bap', 'Head-nodding · 1:00'], ['Lo-fi Guitar', 'Mellow guitar · 1:00'], ['Lo-fi Piano', 'Soft, peaceful · 1:00'],
  ['Lo-fi Neo-Soul', 'Warm keys, smooth · 1:00'], ['Lo-fi Dreamy', 'Floating, calm · 1:00'], ['Lo-fi Upbeat', 'Bouncy, positive · 1:00'], ['Lo-fi Deep Bass', 'Bass up front · 1:00'],
  ['Lo-fi Sunset', 'Golden, nostalgic · 1:00'], ['Lo-fi Focus', 'Steady, quiet · 1:00']];
const list = (songs, o = {}) => songs.map(([n, dt], i) => songRow(n, dt, { state: o.trying === n ? 'trying' : 'idle', button: o.button, last: i === songs.length - 1 })).join('');

// ================================================================ alert (iOS's own, drawn as iOS 18 dark, as in design/storage-privacy) and the confirm panel (built)
function alertBox(d, title, msg, left, right) {
  const w = 270, x = (d.w - w) / 2;
  return `<div class="abs" style="inset:0;background:rgba(0,0,0,0.45);z-index:40"></div>
  <div class="abs col" id="alert" style="left:${x}px;top:${d.h / 2 - 92}px;width:${w}px;background:rgba(44,44,46,0.97);border-radius:14px;overflow:hidden;z-index:41">
   <div class="col" style="padding:19px 16px 18px;gap:3px;text-align:center"><span style="font-family:-apple-system,system-ui;font-weight:600;font-size:17px;line-height:22px;color:#fff">${title}</span><span style="font-family:-apple-system,system-ui;font-weight:400;font-size:13px;line-height:17px;color:#fff">${msg}</span></div>
   <div style="height:0.5px;background:rgba(255,255,255,0.15)"></div>
   <div class="row" style="height:44px"><div class="center" style="flex:1;font-family:-apple-system,system-ui;font-weight:400;font-size:17px;color:${C.acc}">${left}</div><div style="width:0.5px;background:rgba(255,255,255,0.15)"></div><div class="center" style="flex:1;font-family:-apple-system,system-ui;font-weight:600;font-size:17px;color:${C.acc}">${right}</div></div></div>`;
}
// design/confirm-panel/spec.md section 5, as built (Components/ConfirmPanel.swift)
function confirmPanel(d, title, msg, button) {
  return `<div class="abs" style="inset:0;background:rgba(0,0,0,0.55);z-index:40"></div>
  <div class="abs col" id="confirm" style="left:0;bottom:0;width:${d.w}px;background:${C.camBg};border-radius:${RAD}px ${RAD}px 0 0;box-shadow:inset 0 1px 0 ${C.line};padding:20px 16px ${8 + d.bottom}px;z-index:41">
    <span style="font-family:'Bricolage Grotesque';font-weight:600;font-size:20px;line-height:24px;color:#fff">${title}</span>
    <span style="margin-top:6px;${ty('subheadline', C.t2, 'font-weight:500;line-height:1.3')}">${msg}</span>
    <div class="row center" style="margin-top:20px;height:44px;gap:8px;border-radius:${RAD}px;box-shadow:inset 0 0 0 1px ${C.rec}">${sym('trash', 18, C.rec)}<span style="${ty('subheadlineBold', C.rec)}">${button}</span></div>
    <div class="row center" style="margin-top:8px;height:44px;border-radius:${RAD}px;background:${C.ctl}"><span style="${ty('subheadlineBold', C.t1)}">Cancel</span></div></div>`;
}
// a swiped row (iOS swipe action): the row slid 74 left, Delete on rec behind it
const swiped = row => `<div style="position:relative;height:52px;overflow:hidden"><div class="abs center" style="right:0;top:0;width:74px;height:52px;background:${C.rec}"><span style="font-family:-apple-system,system-ui;font-weight:400;font-size:15px;color:#fff">Delete</span></div>
  <div class="abs" style="left:-74px;top:0;width:100%;background:${C.camBg}">${row}</div></div>`;

// ================================================================ Settings and Storage (as built: black, large title, camBg groups radius 8)
function listPage(d, o) {
  const navTop = d.top;
  const back = `<div class="abs row" style="left:8px;top:${navTop + 8}px;height:28px;gap:2px;align-items:center">${sym('chevron.left', 20, C.acc)}<span style="font-family:'Plus Jakarta Sans';font-weight:600;font-size:17px;color:${C.acc}">${o.back}</span></div>`;
  const auto = o.h === 'auto';
  return `<div class="phone" data-phone="${d.id}" data-plain="1" style="width:${d.w}px;${auto ? '' : `height:${d.h}px;`}background:#000">${statusBar(d)}${back}
    <div class="col" style="padding:${navTop + 44 + 4}px 20px ${auto ? 40 : 0}px">
      <div style="padding:5px 0 18px;font-family:'Bricolage Grotesque';font-weight:700;font-size:34px;line-height:1.2;color:#fff">${o.title}</div>${o.body}</div>
    ${auto ? '' : home(d)}${o.over || ''}</div>`;
}
const card = (inner, extra) => `<div style="background:${C.camBg};border-radius:${RAD}px;${extra || ''}">${inner}</div>`;
const head = (t, trail) => `<div class="row" style="padding:14px 16px 8px;justify-content:space-between;align-items:flex-end"><span style="${ty('footnoteStrong', C.t2)}">${t}</span>${trail ? `<span style="${ty('footnoteStrong', C.t2)}">${trail}</span>` : ''}</div>`;
const bRow = (name, count, size, isNew) => `<div class="row" style="position:relative;padding:7px 16px;gap:8px;align-items:baseline"><span style="flex:1;${ty('row', C.t1)}">${name}</span>
  <span style="width:40px;text-align:right;${ty('row', C.t2, TAB)}">${count}</span><span style="width:72px;text-align:right;${ty('row', C.t1, TAB)}">${size}</span>${isNew ? `<div class="abs" style="left:-6px;top:4px;bottom:4px;width:3px;border-radius:2px;background:${C.ann}"></div>` : ''}</div>`;
const takeRow = (img, title, detail, place, size) => card(`<div class="row" style="padding:8px 14px 8px 8px;gap:12px;align-items:center">
  <div style="width:64px;height:64px;flex:none;border-radius:6px;background:url(assets/images/${img}) center 30%/cover"></div>
  <div class="col" style="flex:1;gap:2px"><div class="row" style="gap:12px;align-items:baseline"><span style="flex:1;${ty('rowBold', C.t1)}">${title}</span><span style="${ty('subheadlineBold', C.t1, TAB)}">${size}</span></div>
  <span style="${ty('captionMedium', C.t2)}">${detail}</span><div class="row" style="gap:5px;align-items:center">${sym('iphone', 12, C.t2, 'regular')}<span style="${ty('captionMedium', C.t2)}">${place}</span></div></div></div>`);
// My music row: a 44 tile (camControl, radius 6, music.note 18 camText2), the song's name and size, its length and use
const songCard = (name, len, use, size) => card(`<div class="row" data-storage-song="${name}" style="padding:8px 14px 8px 8px;gap:12px;align-items:center">
  <div class="center" style="width:44px;height:44px;flex:none;border-radius:6px;background:${C.ctl}">${sym('music.note', 18, C.t2, 'regular')}</div>
  <div class="col" style="flex:1;gap:2px"><div class="row" style="gap:12px;align-items:baseline"><span style="flex:1;${ty('rowBold', C.t1)}">${name}</span><span style="${ty('subheadlineBold', C.t1, TAB)}">${size}</span></div>
  <span style="${ty('captionMedium', C.t2, TAB)}">${len} · ${use}</span></div></div>`);
const gapV = h => `<div style="height:${h}px;flex:none"></div>`;

function storagePage(d) {
  const numbers = card(`<div class="col" style="padding:16px 16px 14px"><span style="${ty('footnoteStrong', C.t2)}">Sayfie uses</span>
      <span style="margin-top:2px;font-family:'Bricolage Grotesque';font-weight:700;font-size:28px;line-height:1.2;color:#fff">4.8 GB</span>
      <span style="margin-top:4px;${ty('row', C.t2)}">21.3 GB free on this iPhone, of 64 GB</span><span style="${ty('row', C.t2)}">Room for about 7 hours of 1080p video.</span></div>
    <div style="height:1px;margin-left:16px;background:${C.line}"></div>
    <div class="col" style="padding:6px 0 8px">${bRow('Takes', '24', '4.45 GB')}${bRow('Split takes in progress', '2', '180 MB')}${bRow('Day 1 videos', '3', '36 MB')}${bRow('My music', '3', '24 MB', true)}
      ${bRow('Thumbnails and cache', '', '42 MB')}${bRow('Scripts and app data', '', '6 MB')}${bRow('Other files', '', '84 MB')}
      <div style="padding:0 60px 0 16px;${ty('captionMedium', C.t2)}">Pieces of recordings that never became a take. Sayfie clears them 7 days after finding them.</div></div>`);
  const backup = `<div class="row" style="padding:10px 12px;gap:8px;border-radius:${RAD}px;background:#2E2E2E;align-items:flex-start">${sym('icloud.slash', 14, C.t2, 'regular', 'margin-top:3px')}<span style="${ty('row', C.t2)}">Nothing of Sayfie's is in iCloud Backup. Your scripts and takes are only on this iPhone, and a new iPhone starts with an empty Sayfie. To keep a take, save it to Photos.</span></div>`;
  const body = numbers + gapV(12) + backup + gapV(16) +
    `<div class="row" style="justify-content:flex-end;height:30px;align-items:center"><span style="font-family:'Plus Jakarta Sans';font-weight:600;font-size:15px;color:${C.acc}">Select</span></div>` +
    head('Takes, largest first', '24 takes') + `<div class="col" style="gap:10px">${takeRow('take3.jpg', 'Thank You to Our Customers', 'Take 1 · 4 min 40 sec · 14 Nov', 'Only on this iPhone', '219 MB')}${takeRow('take2.jpg', 'Our Coffee Story', 'Take 2 · 1 min 40 sec · today', 'Only on this iPhone', '84 MB')}</div>` +
    `<div class="center" style="height:44px;${ty('row', C.t2)}">22 more takes</div>` +
    head('Day 1 videos') + takeRow('project-first.jpg', 'My First Video', 'Day 1 · 30 sec · 3 Oct', 'Only on this iPhone', '12 MB') +
    `<div id="myMusic">${head('My music, largest first')}</div><div class="col" style="gap:10px">${songCard('my-intro-beat', '2:14', 'Used in 2 takes', '9.1 MB')}${songCard('Morning Walk', '3:05', 'Not used', '8.4 MB')}${songCard('Sunday Piano', '2:21', 'Used in 1 take', '6.5 MB')}</div>`;
  return listPage(d, { back: 'Settings', title: 'Storage', h: 'auto', body });
}
function settingsPage(d) {
  const planCard = card(`<div class="col" style="padding:16px 16px 14px"><div class="row" style="justify-content:space-between;align-items:baseline"><span style="font-family:'Bricolage Grotesque';font-weight:600;font-size:20px;color:#fff">Welcome Month</span><span style="${ty('subheadline', C.acc)}">12 days left</span></div>
    <span style="margin-top:6px;${ty('row', C.t2, 'font-size:15px')}">Every Pro tool is open until 15 December. No card, nothing to cancel. After that, Sayfie stays free.</span>
    <div class="row center" style="margin-top:14px;height:44px;border-radius:${RAD}px;background:${C.acc}"><span style="${ty('subheadlineBold', C.ink)}">Get Pro</span></div>
    <span style="margin-top:8px;text-align:center;${ty('captionMedium', C.t2)}">One payment of $19.00. Not a subscription.</span></div>
    <div style="height:1px;background:${C.line}"></div><div class="row" style="height:52px;padding:0 16px;align-items:center"><span style="${ty('subheadline', C.acc)}">Redeem a code</span></div>
    <div style="height:1px;margin-left:16px;background:${C.line}"></div><div class="row" style="height:52px;padding:0 16px;align-items:center"><span style="${ty('subheadline', C.acc)}">Restore Purchases</span></div>`);
  const link = (t, v) => `<div class="row" style="height:52px;padding:0 16px;gap:8px;align-items:center"><span style="flex:1;${ty('row', C.t1)}">${t}</span>${v ? `<span style="${ty('row', C.t2)}">${v}</span>` : ''}${sym('chevron.right', 14, C.t2)}</div>`;
  const foot = t => `<div style="padding:8px 16px 0;${ty('captionMedium', C.t2)}">${t}</div>`;
  const body = `<div style="padding:0 16px 8px;${ty('footnoteStrong', C.t2)}">Plan</div>${planCard}${foot("Pro belongs to your Apple ID. There's no Sayfie account. Your Welcome Month is kept on this iPhone.")}
    ${gapV(28)}<div style="padding:0 16px 8px;${ty('footnoteStrong', C.t2)}">Storage and privacy</div>${card(link('Storage', '4.8 GB') + `<div style="height:1px;margin-left:16px;background:${C.line}"></div>` + link('Privacy'))}
    ${foot('Your voice, your videos and your scripts stay on your phone. No account. No tracking.')}
    ${gapV(28)}<div id="creditsRow">${card(link('Music credits'))}</div>
    <div style="padding-top:32px;text-align:center;${ty('captionMedium', C.t2)}">Sayfie 1.0 (42)</div>`;
  return listPage(d, { back: 'Projects', title: 'Settings', h: 'auto', body });
}
function creditsPage(d) {
  // Gilfoyle's ruling 3: the licence's attribution line, then the licence's own text word for word (design/music/Stability-AI-Community-License-2024-07-05.md), cut by the screen here; the page scrolls
  const para = t => `<p style="margin:0 0 10px;${ty('row', C.t2)}">${t}</p>`;
  const licence = [
    'STABILITY AI COMMUNITY LICENSE AGREEMENT', 'Last Updated: July 5, 2024', '1. INTRODUCTION',
    'This Agreement applies to any individual person or entity (\u201cYou\u201d, \u201cYour\u201d or \u201cLicensee\u201d) that uses or distributes any portion or element of the Stability AI Materials or Derivative Works thereof for any Research &amp; Non-Commercial or Commercial purpose. Capitalized terms not otherwise defined herein are defined in Section V below.',
    'This Agreement is intended to allow research, non-commercial, and limited commercial uses of the Models free of charge. In order to ensure that certain limited commercial uses of the Models continue to be allowed, this Agreement preserves free access to the Models for people or organizations generating annual revenue of less than US $1,000,000 (or local currency equivalent).',
    'By clicking \u201cI Accept\u201d or by using or distributing or using any portion or element of the Stability Materials or Derivative Works, You agree that You have read, understood and are bound by the terms of this Agreement.',
  ];
  const body = card(`<div class="col" style="padding:14px 16px;gap:4px"><span style="${ty('row', C.t1, 'font-size:15px')}">Sayfie's songs were made with Stable Audio 3.</span><span style="${ty('row', C.t1, 'font-size:15px')}">Powered by Stability AI.</span></div>`) +
    `<div style="padding:28px 16px 8px;${ty('footnoteStrong', C.t2)}">Notice</div>` +
    card(`<div id="noticeText" style="padding:14px 16px 4px"><p style="margin:0 0 14px;${ty('row', C.t1)}">This Stability AI Model is licensed under the Stability AI Community License, Copyright \u00a9 Stability AI Ltd. All Rights Reserved</p>${licence.map(para).join('')}</div>`);
  return listPage(d, { back: 'Settings', title: 'Music credits', body: `<div style="height:${d.h - d.top - 48 - 34}px;overflow:hidden;margin-bottom:-${d.h}px">${body}</div>` });
}

// ================================================================ the screens
const S = {
  // 01: no tool, two Chillhop blocks, the V at 1:00, Undo lit
  '01-no-tool-music': d => base(d),
  // 02: SE, a fresh take: three empty lanes, the strip of six
  '02-no-tool-empty-se': d => base(d, { stage: { t: 0, captions: false }, play: { t: 0 }, track: { now: 0, scale: 32, items: [], ovEmpty: 'plus', cap: 'empty', music: { empty: true } } }),
  // 03: Music bar, the second block selected, the one-time gesture notice
  '03-music-selected': d => base(d, {
    stage: { t: 61.5, captions: true }, play: { t: 61.5, undo: true }, track: musicTrack(61.5, { blocks: CHILL, sel: 1 }), bar: BARS.music(true),
    notice: { text: 'Drag to move. Drag an end to trim.' },
  }),
  '04-volume': d => base(d, { stage: { t: 61.5, captions: true }, play: { t: 61.5, undo: true }, track: musicTrack(61.5, { blocks: CHILL, sel: 1 }), bar: BARS.music(true, 'Volume'), pane: { content: volumePane('Chillhop · 1:00 to 1:40', -20) } }),
  '05-fade': d => base(d, { stage: { t: 61.5, captions: true }, play: { t: 61.5, undo: true }, track: musicTrack(61.5, { blocks: CHILL, sel: 1 }), bar: BARS.music(true, 'Fade'), pane: { content: fadePane('Chillhop · 1:00 to 1:40', 0.5, 2.0) } }),
  // 06: picker, Moods, Calm Piano being tried: the take plays (Pause in the playback row) with the song under the voice
  '06-picker-moods-trying': d => base(d, { stage: { t: 14.2, captions: true }, play: { t: 14.2, playing: true }, track: musicTrack(14.2, { empty: true }), bar: BARS.music(false),
    picker: { tab: 'Moods', credit: true, rows: list(MOODS, { trying: 'Calm Piano' }) } }),
  '07-picker-lofi': d => base(d, { stage: { t: 14.2, captions: true }, play: { t: 14.2 }, track: musicTrack(14.2, { empty: true }), bar: BARS.music(false),
    picker: { tab: 'Lo-fi', credit: true, rows: list(LOFI) } }),
  // 08: My music: Import, a protected file that failed (where its import was), an import at 40%, an imported song
  '08-picker-my-music': d => base(d, { stage: { t: 14.2, captions: true }, play: { t: 14.2 }, track: musicTrack(14.2, { empty: true }), bar: BARS.music(false),
    picker: { tab: 'My music', rows: importRow() + errorRow('Golden Hour', "This song is protected, so Sayfie can't use it. Songs from Apple Music or Spotify can't be imported.") +
      importingRow('Morning Walk', 40) + songRow('my-intro-beat', '2:14', { last: true }) } }),
  // 09: the first import ever: the alert before Files opens, over My music still empty
  '09-alert-first-import': d => base(d, { stage: { t: 14.2, captions: true }, play: { t: 14.2 }, track: musicTrack(14.2, { empty: true }), bar: BARS.music(false),
    picker: { tab: 'My music', rows: importRow() + emptyMine },
    overlay: alertBox(d, 'Your own music', "Use only music you have the rights to. Songs from Apple Music or Spotify can't be imported.", 'Cancel', 'Choose a song') }),
  // 10: deleting an imported song this take and another use: the built confirm panel over the swiped row
  '10-delete-used-song': d => base(d, { stage: { t: 14.2, captions: true }, play: { t: 14.2 }, track: musicTrack(14.2, { empty: true }), bar: BARS.music(false),
    picker: { tab: 'My music', rows: importRow() + swiped(songRow('my-intro-beat', '2:14')) + songRow('Sunday Piano', '2:21', { last: true }) },
    overlay: confirmPanel(d, 'Delete "my-intro-beat"?', "Used in 2 takes, this one too. It's removed from them, and Undo can't bring it back.", 'Delete song') }),
  // 11: Replace: rows say Use, the notice names the song, a Lo-fi song tried at the block's volume
  '11-picker-replace': d => base(d, { stage: { t: 61.5, captions: true }, play: { t: 61.5, playing: true, undo: true }, track: musicTrack(61.5, { blocks: CHILL, sel: 1 }), bar: BARS.music(true, 'Replace'),
    picker: { tab: 'Lo-fi', credit: true, rows: list(LOFI, { trying: 'Lo-fi Jazzy', button: 'Use' }) }, notice: { text: 'Choose a song to replace Chillhop.' } }),
  // 14: an imported song whose file can't be read: the block hatched, the notice once on open
  '14-missing-song': d => base(d, { stage: { t: 20, captions: true }, play: { t: 20 },
    track: { now: 20, scale: 32, items: TAKE.items, cap: 'blocks', music: { blocks: [{ a: 0, b: 100, name: 'my-intro-beat', fout: 2, missing: true }] } },
    notice: { text: "A song in this take can't be found. Its music won't play." } }),
  // 15: the picker on the SE: about 3.7 rows over the credit line
  '15-picker-se': d => base(d, { stage: { t: 14.2, captions: true }, play: { t: 14.2 }, track: musicTrack(14.2, { empty: true }), bar: BARS.music(false),
    picker: { tab: 'Moods', credit: true, rows: list(MOODS) } }),
  // 16: Music open with nothing selected: Add lit, the rest dim, the one-time notice
  '16-music-bar-none': d => base(d, { track: musicTrack(58.5, { blocks: CHILL }), bar: BARS.music(false), notice: { text: 'Tap a music block to change it.' } }),
};

const tall = (id, name, html, d = P402) => ({ id, name, w: d.w, h: 'auto', scale: 3, html, d, plain: true });
export const SCREENS = [
  phone('01-no-tool-music', 'No tool, music on the take', page(S['01-no-tool-music'](P402))),
  phone('02-no-tool-empty-se', 'No tool, empty lanes, SE', page(S['02-no-tool-empty-se'](SE)), SE),
  ...['03-music-selected', '04-volume', '05-fade', '06-picker-moods-trying', '07-picker-lofi', '08-picker-my-music', '09-alert-first-import',
    '10-delete-used-song', '11-picker-replace'].map(id => phone(id, id, page(S[id](P402)))),
  tall('12-storage-my-music', 'Storage page, My music', storagePage(P402)),
  tall('13a-settings-music-credits-row', 'Settings, the Music credits row', settingsPage(P402)),
  phone('13b-music-credits', 'Music credits page', creditsPage(P402), P402, { plain: true }),
  phone('14-missing-song', 'A missing imported song', page(S['14-missing-song'](P402))),
  phone('15-picker-se', 'Picker on the SE', page(S['15-picker-se'](SE)), SE),
  phone('16-music-bar-none', 'Music bar, nothing selected', page(S['16-music-bar-none'](P402))),
  // measured on the SE, not exported
  ...['03-music-selected', '04-volume', '05-fade', '08-picker-my-music'].map(id => ({ ...phone('se-' + id, id + ' on SE', page(S[id](SE)), SE), measureOnly: true })),
];

// ---- contrast pairs: [name, ratio, need (0 = information only)]
export function contrast() {
  const K = [0, 0, 0], bg = rgb('#1A1A1A'), w = [255, 255, 255], acc = rgb('#F0B449'), block = rgb('#2E2E2E');
  const green = rgb('#3B8540'), wave = rgb('#295D2D'), teal = rgb('#17717A'), ctlOnBg = over(w, 0.18, bg);
  const shaded = over(K, 0.35, green), waveShaded = over(K, 0.35, wave), dim = c => over(c, 0.4, K);
  return [
    ['Song name (SemiBold 15): camText on music green #3B8540', ratio(w, green), 4.5],
    ['Song name over the waveform: camText on musicWave #295D2D', ratio(w, wave), 4.5],
    ['Song name over a ramp: camText on green + black 35%', ratio(w, shaded), 4.5],
    ['Song name over a ramp and the waveform', ratio(w, waveShaded), 4.5],
    ['Overlay number (Bold 12): camText on overlay teal #17717A', ratio(w, teal), 4.5],
    ['Waveform against the block (graphic)', ratio(wave, green), 0],
    ['Green block against the track black (graphic)', ratio(green, K), 3],
    ['Teal block against the track black (graphic)', ratio(teal, K), 3],
    ['Green vs teal (two lanes side by side, information)', ratio(green, teal), 0],
    ['Green vs saffron accent (information)', ratio(green, acc), 0],
    ['Teal vs saffron accent (information)', ratio(teal, acc), 0],
    ['Dim 40%: Overlay number on teal, both at 40% over black (inert lane, information)', ratio(dim(w), dim(teal)), 0],
    ['Dim 40%: song name on green, both at 40% over black (inert lane, information)', ratio(dim(w), dim(green)), 0],
    ['Dim 40%: teal block against black (information)', ratio(dim(teal), K), 0],
    ['Selected: white frame against green (non-text)', ratio(w, green), 3],
    ['Selected: saffron handle against green (information)', ratio(acc, green), 0],
    ['Selected: saffron handle against black (non-text)', ratio(acc, K), 3],
    ['Ramp slope: camText3 on green + black 35% (decoration, information)', ratio(over(w, 0.45, shaded), shaded), 0],
    ['Ramp shade against the green (decoration, information)', ratio(shaded, green), 0],
    ['Ramp shade against the waveform (decoration, information)', ratio(waveShaded, wave), 0],
    ['Captions block (unchanged): camText on laneBlock', ratio(w, block), 4.5],
    ['"Song missing" (grey hatched block): camText2 on laneBlock', ratio(over(w, 0.79, block), block), 4.5],
    ['"+ Music": camText2 on black', ratio(over(w, 0.79, K), K), 4.5],
    ['Bar labels (11): camText2 on camBg', ratio(over(w, 0.79, bg), bg), 4.5],
    ['Selected bar item / tab: accent on camBg', ratio(acc, bg), 4.5],
    ['Picker song name: camText on camBg', ratio(w, bg), 4.5],
    ['Picker detail (12) and credit (11): camText2 on camBg', ratio(over(w, 0.79, bg), bg), 4.5],
    ['Tried song name: accent on camBg', ratio(acc, bg), 4.5],
    ['Pause glyph: accentInk on accent disc (non-text)', ratio(rgb('#2E2008'), acc), 3],
    ['Play glyph: camText on camControl disc over camBg (non-text)', ratio(w, ctlOnBg), 3],
    ['Add / Use / Stop / OK pill words: camText on camControl over camBg', ratio(w, ctlOnBg), 4.5],
    ['"Import from Files": accent on camBg', ratio(acc, bg), 4.5],
    ['Volume value and pane names: camText on camBg', ratio(w, bg), 4.5],
    ['"Default" tick label (11): camText2 on camBg', ratio(over(w, 0.79, bg), bg), 4.5],
    ['Slider fill: accent on camBg (non-text)', ratio(acc, bg), 3],
    ['Apply to all music: camText on camControl over camBg', ratio(w, ctlOnBg), 4.5],
    ['Confirm panel Delete song: rec on camBg', ratio(rgb('#E1573A'), bg), 4.5],
  ];
}
