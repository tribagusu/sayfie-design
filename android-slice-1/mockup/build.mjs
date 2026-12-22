// Writes html/<id>.html for every Android slice 1 screen and renders each to ../exports/<id>.png with headless Chrome at 2x.
// Run: node /Users/agent/biz/sayfie/design/android-slice-1/mockup/build.mjs [id-prefix ...]
// Sizes are dp and sp at 1 CSS px each; font scale 2.0 uses Android 14's non-linear table (approximate).
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../exports'); const HTML = path.join(HERE, 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(HTML, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });

// ---------- tokens, type, icons ----------
const STY = {
  largeTitle: ['d', 700, 34], title: ['d', 700, 28], title2: ['d', 700, 22], headline: ['d', 600, 20], bar: ['d', 600, 18], barCompact: ['d', 600, 16],
  reading: ['u', 400, 22], fieldTitle: ['u', 600, 22], body: ['u', 400, 17], bodyStrong: ['u', 600, 17], button: ['u', 700, 17],
  subheadline: ['u', 600, 15], subheadlineMedium: ['u', 500, 15], subheadlineBold: ['u', 700, 15], row: ['u', 500, 14], rowBold: ['u', 700, 14],
  footnote: ['u', 500, 13], footnoteStrong: ['u', 600, 13], footnoteBold: ['u', 700, 13], caption: ['u', 700, 12], captionMedium: ['u', 500, 12],
  captionStrong: ['u', 600, 12], mark: ['u', 800, 9],
};
// Android 14 non-linear font scaling at 2.0 (FontScaleConverterTable); linear below 1.3.
const T2 = [[8, 16], [10, 20], [12, 24], [14, 26], [18, 30], [20, 34], [24, 36], [30, 38], [100, 100]];
function sp(v, S) {
  if (S === 1) return v;
  for (let i = 0; i < T2.length - 1; i++) {
    const [a, b] = T2[i], [c, d] = T2[i + 1];
    if (v >= a && v <= c) return b + (d - b) * (v - a) / (c - a);
  }
  return v * S;
}
const LH = { d: 1.2, u: 1.26 };
function t(style, S = 1, opts = {}) {
  const [fam, w, size] = STY[style];
  const px = opts.cap ? Math.min(sp(size, S), opts.cap) : sp(size, S);
  const family = fam === 'd' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'";
  const opsz = fam === 'd' ? `font-variation-settings:'opsz' ${Math.max(12, Math.min(96, size))};` : '';
  const lh = opts.lh ?? LH[fam];
  return `font-family:${family};font-weight:${w};font-size:${px.toFixed(2)}px;line-height:${lh};${opsz}`;
}
const lineOf = (style, S = 1) => sp(STY[style][2], S) * LH[STY[style][0]];
const ICONS = {};
for (const f of fs.readdirSync(path.join(HERE, 'icons'))) ICONS[f.replace('.d', '')] = fs.readFileSync(path.join(HERE, 'icons', f), 'utf8').split('\n');
function ic(name, size, color) {
  const d = ICONS[name]; if (!d) throw new Error('icon ' + name);
  return `<span class="icon" style="width:${size}px;height:${size}px;color:${color}"><svg viewBox="0 -960 960 960">${d.map(p => `<path fill="currentColor" d="${p}"/>`).join('')}</svg></span>`;
}

// ---------- system stand-ins ----------
const status = () => `<div class="status"><span>9:41</span><span class="cam"></span><span class="r"><svg width="16" height="12" viewBox="0 0 16 12"><path fill="#fff" d="M8 12 0 3a11.5 11.5 0 0 1 16 0z"/></svg><svg width="10" height="16" viewBox="0 0 10 16"><rect x="1" y="1" width="8" height="14" rx="1.5" fill="none" stroke="#fff" stroke-width="1.4"/><rect x="2.6" y="5" width="4.8" height="8.4" fill="#fff"/></svg></span></div>`;
const navbar = () => `<div class="navbar"></div>`;
function keyboard(enter) {
  const row = (keys, pad = 0) => `<div class="r" style="padding:0 ${pad}px">${keys.map(k => `<div class="k">${k}</div>`).join('')}</div>`;
  return `<div class="kbd">
  <div class="sugg"><span style="flex:1;text-align:center">the</span><span style="flex:1;text-align:center">in</span><span style="flex:1;text-align:center">and</span></div>
  ${row('qwertyuiop'.split(''))}${row('asdfghjkl'.split(''), 18)}
  <div class="r"><div class="k w">&#8679;</div>${'zxcvbnm'.split('').map(k => `<div class="k">${k}</div>`).join('')}<div class="k w">&#9003;</div></div>
  <div class="r"><div class="k w">?123</div><div class="k">,</div><div class="k">&#9786;</div><div class="k sp"></div><div class="k">.</div><div class="k ent">${enter}</div></div>
  <div class="bot"><span>&#8964;</span><span style="width:108px;height:4px;border-radius:2px;background:rgba(255,255,255,.85);display:block"></span><span>&#9000;</span></div></div>`;
}
const KBD_H = 48 + 56 * 4 + 40;

// ---------- Sayfie parts ----------
const COL = 600;
function colStyle(W) { return `max-width:${COL}px;`; }

function largeBar({ title, back = false, action = null, S = 1, collapsed = false, hair = false, W = 412 }) {
  const nav = back ? `<div class="nav">${ic('arrow_back-500', 24, 'var(--camText)')}</div>` : `<div style="width:20px"></div>`;
  const act = action ? `<div class="act" style="${t('bodyStrong', S)}">${action}</div>` : '';
  const inline = collapsed ? `<div class="ttl" style="${t('bar', S)};${back ? 'margin-left:4px' : ''}">${title}</div>` : `<div class="ttl"></div>`;
  const big = collapsed ? '' : `<div class="big" style="${t('largeTitle', S)}">${title}</div>`;
  return `<div class="bar ${hair ? 'hair' : ''}"><div class="col" style="${colStyle(W)}"><div class="row">${nav}${inline}${act}</div>${big}</div></div>`;
}
function smallBar({ title, save = null, S = 1, W = 412, hair = false }) {
  const act = save === null ? '' : `<div class="act ${save ? '' : 'off'}" style="${t('button', S)}">Save</div>`;
  return `<div class="bar ${hair ? 'hair' : ''}"><div class="col" style="${colStyle(W)}"><div class="row"><div class="nav">${ic('arrow_back-500', 24, 'var(--camText)')}</div><div class="ttl" style="${t('bar', S)};margin-left:4px">${title}</div>${act}</div></div></div>`;
}
function marksLine(marks, S) {
  if (!marks || !marks.length) return '';
  const k = sp(12, S) / 12; const dot = Math.min(6 * k, 10); const slot = 16 * k;
  return `<div class="marks"><span class="dot" style="height:${slot}px;width:${dot}px"><i style="width:${dot}px;height:${dot}px"></i></span><span style="${t('captionStrong', S)};color:var(--camText)">${marks.join(' · ')}</span></div>`;
}
function selMark(picked, S) {
  const k = sp(17, S) / 17; const s = Math.min(22 * k, 30);
  return picked
    ? `<span class="mark-picked" style="width:${s}px;height:${s}px">${ic('check-600', s * 0.72, 'var(--accentInk)')}</span>`
    : `<span class="mark-empty" style="width:${s - 2}px;height:${s - 2}px"></span>`;
}
function card(c, S = 1, mode = null) {
  const ax = S >= 1.5;
  const tile = `<div class="tile">${ic('description-500', 24, 'var(--camText2)')}</div>`;
  const words = `<div class="words"><div style="${t('barCompact', S)};color:var(--camText)">${c.title}</div><div style="${t('captionMedium', S)};color:var(--camText2)">${c.read}</div>${marksLine(c.marks, S)}</div>`;
  const slot = mode ? selMark(!!c.picked, S) : ic('more_vert-600', 24, 'var(--camText2)');
  const more = `<div class="more ${c.ripple ? 'ripple' : ''}">${slot}</div>`;
  const cls = `card ${ax ? 'ax' : ''} ${c.picked ? 'picked' : ''} ${c.pressed ? 'pressed' : ''}`;
  if (ax) return `<div class="${cls}"><div style="padding-left:8px">${tile}</div><div style="padding:10px 14px 0">${words}</div>${more}</div>`;
  return `<div class="${cls}">${tile}${words}${more}</div>`;
}
function selectRow(active, picked, S) {
  const left = active ? `<span style="${t('subheadline', S)};color:var(--camText2)">${picked ? picked + ' selected' : 'Tap to select'}</span>` : '<span></span>';
  return `<div class="selrow" style="min-height:48px;height:auto">${left}<span class="textbtn" style="${t('subheadline', S)}">${active ? 'Cancel' : 'Select'}</span></div>`;
}
function fab(label, icon, S, W, bottom) {
  const right = W > COL ? (W - COL) / 2 + 20 : 20;
  return `<div class="fab" style="right:${right}px;bottom:${bottom}px;${t('button', S)}">${ic(icon, 24, 'var(--accentInk)')}<span>${label}</span></div>`;
}

// ---------- the sample data ----------
const SAMPLE_BODY = `Hi, my name is Tim.
This is my first video in English.
I feel a little nervous, and that is okay.
I practise one sentence at a time.
First I listen, then I say it, then I record it.
Here is one small tip for you.
Speak a little slower than you think.
Thank you for watching, and see you next time.`;
const CARDS = [
  { title: 'Our Coffee Story', read: '5 min 20 sec to read aloud', marks: ['Draft'] },
  { title: 'Job Interview: About Me', read: '1 min 25 sec to read aloud' },
  { title: 'Weekly Team Update for the Jakarta Office', read: '1 min 50 sec to read aloud' },
  { title: 'Practice: Ordering Coffee', read: '55 sec to read aloud' },
  { title: 'My First Video', read: '30 sec to read aloud' },
];

// ---------- screens ----------
function projects({ S = 1, W = 412, H = 915, cards = CARDS, select = null, menu = false, sheet = null, collapsed = false, hair = false, empty = false }) {
  const ax = S >= 1.5;
  const bar = largeBar({ title: 'Projects', S, W, collapsed, hair });
  let body;
  if (empty) {
    body = `<div class="col" style="${colStyle(W)};padding:20px 20px 0">
      <div style="width:44px;height:44px;border-radius:8px;background:#2E2E2E;display:${ax ? 'none' : 'flex'};align-items:center;justify-content:center;margin-bottom:16px">${ic('description-500', 24, 'var(--accent)')}</div>
      <div style="${t('headline', S)};color:var(--camText)">No projects yet</div>
      <div style="${t('subheadlineMedium', S)};color:var(--camText2);margin-top:6px">Tap New script to write or paste what you want to say.</div></div>`;
  } else {
    const showRow = cards.length >= 2;
    body = `<div class="col" style="${colStyle(W)};padding:0 20px">${showRow ? selectRow(!!select, select ? cards.filter(c => c.picked).length : 0, S) : '<div style="height:8px"></div>'}
      <div style="display:flex;flex-direction:column;gap:10px">${cards.map(c => card(c, S, select)).join('')}</div></div>`;
  }
  let overlay = '';
  const navH = 24;
  let bottomDock = '';
  if (select) {
    const picked = cards.filter(c => c.picked).length;
    bottomDock = `<div style="background:var(--black);position:relative;${hair ? 'box-shadow:inset 0 1px 0 var(--camLine);' : ''}"><div class="col" style="${colStyle(W)};padding:12px 20px 8px"><div class="btn destructive" style="${t('subheadlineBold', S)};opacity:${picked ? 1 : 0.45}">${ic('delete-600', 20, 'var(--rec)')}<span>Delete</span></div></div></div>`;
  } else if (ax) {
    bottomDock = `<div style="background:var(--black)"><div class="col" style="${colStyle(W)};padding:12px 20px 8px"><div class="btn primary" style="${t('subheadlineBold', S)};padding:8px 16px">${ic('add-600', 24 * Math.min(sp(15, S) / 15, 1.6), 'var(--accentInk)')}<span>New script</span></div></div></div>`;
  } else {
    overlay += fab('New script', 'add-600', S, W, navH + 8);
  }
  if (menu) {
    overlay += `<div class="menu" style="right:${W > COL ? (W - COL) / 2 + 20 : 20}px;top:${menu.top}px"><div class="item" style="${t('subheadlineMedium', S)};color:var(--rec)">${ic('delete-500', 20, 'var(--rec)')}<span>Delete project</span></div></div>`;
  }
  if (sheet) overlay += confirmSheet(sheet, S, W);
  return `<div class="screen" style="width:${W}px;height:${H}px">${status()}${bar}<div class="content">${body}</div>${bottomDock}${navbar()}${overlay}</div>`;
}

function confirmSheet({ title, message, button }, S, W) {
  const sw = W > COL ? COL : W;
  return `<div class="scrim"></div><div class="sheet" style="${W > COL ? `left:${(W - sw) / 2}px;right:auto;width:${sw}px;` : ''}">
    <div style="padding:20px 16px 8px">
      <div style="${t('headline', S)};color:var(--camText)">${title}</div>
      <div style="${t('subheadlineMedium', S)};color:var(--camText2);margin-top:6px">${message}</div>
      <div class="btn destructive" style="${t('subheadlineBold', S)};margin-top:20px">${S >= 1.5 ? '' : ic('delete-600', 20, 'var(--rec)')}<span>${button}</span></div>
      <div class="btn secondary" style="${t('subheadlineBold', S)};margin-top:8px">Cancel</div>
    </div>${navbar()}</div>`;
}

function form({ title = 'Script', fieldTitle = '', body = '', focus = null, kb = false, save = false, band = null, footer = 'full', S = 1, W = 412, H = 915, count = '', share = true, dialog = null, draftFailed = false, longAdvice = false }) {
  const caretH = (st) => lineOf(st, S) * 0.82;
  const titleText = fieldTitle
    ? `<span style="color:var(--camText)">${fieldTitle}</span>${focus === 'title' ? `<span class="caret" style="height:${caretH('fieldTitle')}px"></span>` : ''}`
    : `${focus === 'title' ? `<span class="caret" style="height:${caretH('fieldTitle')}px;margin:0 1px 0 0"></span>` : ''}<span style="color:var(--camText2)">Give it a name</span>`;
  const bandHtml = band ? `<div style="padding:12px 20px 0"><div class="band">
      <span style="padding-top:${(lineOf('footnote', S) - 18 * Math.min(sp(13, S) / 13, 1.6)) / 2}px">${ic('history-500', 18 * Math.min(sp(13, S) / 13, 1.6), 'var(--camText2)')}</span>
      <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px">
        <div style="display:flex;gap:${S >= 1.5 ? 2 : 12}px;align-items:baseline;flex-direction:${S >= 1.5 ? 'column' : 'row'}"><span style="flex:1;${t('footnote', S)};color:${band.stale ? 'var(--camText2)' : 'var(--camText)'}">Restored your unsaved changes.</span>${S >= 1.5 ? '' : `<span style="${t('footnoteStrong', S)};color:var(--accent);white-space:nowrap">Discard changes</span>`}</div>
        ${band.stale ? `<div style="${t('footnoteStrong', S)};color:var(--camText)">The script changed since this draft.</div>` : ''}
        ${S >= 1.5 ? `<div style="${t('footnoteStrong', S)};color:var(--accent);padding-top:6px">Discard changes</div>` : ''}
      </div></div></div>` : '';
  const bodyHtml = body
    ? `<div style="white-space:pre-wrap;color:var(--camText2)">${body}${focus === 'body' ? `<span class="caret" style="height:${caretH('body')}px"></span>` : ''}</div>`
    : `<div style="color:var(--camText2)">${focus === 'body' ? `<span class="caret" style="height:${caretH('body')}px;margin:0 1px 0 0"></span>` : ''}Paste your script here, or type it. Short sentences are easier to say on camera.</div>`;
  const cap = 20;
  let foot = '';
  const warn = (text, color, strong) => `<div style="display:flex;gap:6px;align-items:flex-start"><span style="padding-top:${(lineOf('footnote', S) - 18) / 2}px">${ic('warning-500', 18, color)}</span><span style="${t(strong ? 'footnoteStrong' : 'footnote', S, { cap })};color:${color}">${text}</span></div>`;
  if (footer === 'full') {
    foot = `<div class="rule"></div><div style="padding:16px 8px 16px 20px;display:flex;flex-direction:column;gap:6px">
      <div style="display:flex;align-items:center;min-height:48px;gap:8px"><span style="flex:1;${t('footnote', S, { cap })};color:var(--camText2)">${count}</span>${share ? `<span style="width:48px;height:48px;display:flex;align-items:center;justify-content:center">${ic('share-600', 24, 'var(--accent)')}</span>` : ''}</div>
      ${draftFailed ? warn('Draft not saved', 'var(--rec)', true) : ''}${longAdvice ? warn('Long script. A take is at most 30 minutes; split it into a few scripts.', 'var(--camText2)', false) : ''}</div>`;
  } else if (footer === 'compact') {
    foot = `<div class="rule"></div><div style="padding:0 8px 0 20px;display:flex;align-items:center;min-height:48px;gap:8px"><span style="flex:1;${t('footnote', S, { cap })};color:var(--camText2)">${count}</span><span style="width:48px;height:48px;display:flex;align-items:center;justify-content:center">${ic('keyboard_hide-600', 24, 'var(--accent)')}</span></div>`;
  }
  const dlg = dialog ? `<div class="scrim"></div><div class="dialog" style="left:${(W - 328) / 2}px;width:328px;top:${H / 2 - 110}px">
      <div style="${t('headline', S)};color:var(--camText)">${dialog.title}</div>
      <div style="${t('subheadlineMedium', S)};color:var(--camText2);margin-top:16px">${dialog.message}</div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin:24px -12px -8px 0">${dialog.buttons.map(b => `<span style="${t('subheadline', S)};color:${b.color};height:48px;display:flex;align-items:center;padding:0 12px">${b.label}</span>`).join('')}</div></div>` : '';
  return `<div class="screen" style="width:${W}px;height:${H}px">${status()}${smallBar({ title, save, S, W })}
    <div class="content" style="display:flex;flex-direction:column"><div class="col" style="${colStyle(W)};display:flex;flex-direction:column;flex:1;min-height:0">
      ${bandHtml}
      <div style="padding:12px 20px;${t('fieldTitle', S)}">${titleText}</div>
      <div class="rule" style="margin:0 20px"></div>
      <div style="flex:1;min-height:0;overflow:hidden;padding:8px 20px 0;${t('body', S, { lh: 1.612 })}">${bodyHtml}</div>
      ${foot}</div></div>
    ${kb ? keyboard(kb) : navbar()}${dlg}</div>`;
}

function takes({ S = 1, W = 412, H = 915 }) {
  return `<div class="screen" style="width:${W}px;height:${H}px">${status()}${largeBar({ title: 'My First Video', back: true, action: 'Script', S, W })}
    <div class="content"><div class="col" style="${colStyle(W)};padding:0 20px">
      <div style="min-height:48px;display:flex;align-items:center;padding-bottom:6px;${t('subheadlineMedium', S)};color:var(--camText2)">62 words · 30 sec to read aloud</div>
      <div style="padding-top:10px;display:flex;flex-direction:column;gap:2px"><div style="${t('subheadlineMedium', S)};color:var(--camText)">No takes yet</div><div style="${t('footnote', S)};color:var(--camText2)">Tap Record to make your first take.</div></div>
    </div></div>${navbar()}</div>`;
}

// The icon board: every SF Symbol of the slice beside its Material Symbol, at the built size and colour.
function iconBoard() {
  const rows = [
    ['text.document', 'description', 'description-500', 24, 'var(--camText2)', 'Script tile, empty Projects (accent)'],
    ['trash', 'delete', 'delete-600', 20, 'var(--rec)', 'Delete dock, confirm button; menu row at wght 500'],
    ['plus', 'add', 'add-600', 24, 'var(--accentInk)', 'Floating New script'],
    ['clock.arrow.circlepath', 'history', 'history-500', 18, 'var(--camText2)', 'Draft band'],
    ['exclamationmark.triangle', 'warning', 'warning-500', 18, 'var(--rec)', 'Draft not saved; long advice (camText2)'],
    ['keyboard.chevron.compact.down', 'keyboard_hide', 'keyboard_hide-600', 24, 'var(--accent)', 'Compact footer'],
    ['square.and.arrow.up', 'share', 'share-600', 24, 'var(--accent)', 'Full footer Share'],
    ['ellipsis', 'more_vert', 'more_vert-600', 24, 'var(--camText2)', 'Card More'],
    ['chevron.backward (system)', 'arrow_back', 'arrow_back-500', 24, 'var(--camText)', 'Top bar navigation icon'],
    ['checkmark.circle.fill', 'check (on an accent disc)', 'check-600', 16, 'var(--accentInk)', 'Picked mark'],
    ['circle', '(drawn: 2 dp ring)', null, 0, '', 'Empty mark'],
  ];
  return `<div class="screen" style="width:640px;height:${80 + rows.length * 56}px;padding:24px">
    <div style="${t('headline')};margin-bottom:16px">Slice 1 icons: SF Symbol to Material Symbols Rounded</div>
    ${rows.map(([sf, m, f, s, c, use]) => `<div style="display:flex;align-items:center;height:56px;border-top:1px solid var(--camLine);gap:16px">
      <span style="width:210px;${t('footnoteStrong')};color:var(--camText2)">${sf}</span>
      <span style="width:48px;height:48px;border-radius:8px;background:${c.includes('accentInk') ? 'var(--accent)' : 'var(--camBg)'};display:flex;align-items:center;justify-content:center">${f ? ic(f, s, c) : `<span class="mark-empty" style="width:20px;height:20px"></span>`}</span>
      <span style="width:150px;${t('footnoteStrong')}">${m}</span><span style="flex:1;${t('captionMedium')};color:var(--camText2)">${use}</span></div>`).join('')}</div>`;
}

// ---------- the list of exports ----------
const LONG_BODY = `Good morning, everyone.
Welcome to our little coffee shop in Bandung.
My mother opened it twenty years ago.`;
const SCREENS = [
  { id: '01-projects-empty', html: projects({ empty: true, cards: [] }) },
  { id: '02-projects-cards', html: projects({}) },
  { id: '03-projects-select-two-picked', html: projects({ select: true, cards: CARDS.map((c, i) => ({ ...c, picked: i === 1 || i === 3 })) }) },
  { id: '04-projects-more-menu', html: projects({ cards: CARDS.map((c, i) => ({ ...c, ripple: i === 1 })), menu: { top: 0 } }) },
  { id: '05-projects-confirm-delete', html: projects({ sheet: { title: 'Delete "Job Interview: About Me"?', message: 'This deletes the script.', button: 'Delete project' } }) },
  { id: '06-new-script-keyboard', html: form({ title: 'New script', fieldTitle: 'Coffee Shop Intro', body: LONG_BODY, focus: 'body', kb: '&#8629;', save: true, footer: 'compact', count: '18 words · 10 sec to read aloud' }) },
  { id: '06b-new-script-opened', html: form({ title: 'New script', focus: 'title', kb: '&#8594;', save: false, footer: 'none' }) },
  { id: '07-script-full-footer', html: form({ fieldTitle: 'My First Video', body: SAMPLE_BODY, save: false, footer: 'full', count: '62 words · 30 sec to read aloud' }) },
  { id: '08-script-draft-band', html: form({ fieldTitle: 'My First Video', body: SAMPLE_BODY.replace('Tim', 'Tim Santoso'), save: true, band: { stale: true }, footer: 'full', count: '63 words · 30 sec to read aloud', draftFailed: true }) },
  { id: '08b-script-discard-dialog', html: form({ fieldTitle: 'My First Video', body: SAMPLE_BODY.replace('Tim', 'Tim Santoso'), save: true, band: { stale: true }, footer: 'full', count: '63 words · 30 sec to read aloud', dialog: { title: 'Discard your changes?', message: 'The script goes back to the last saved version.', buttons: [{ label: 'Keep editing', color: 'var(--accent)' }, { label: 'Discard changes', color: 'var(--rec)' }] } }) },
  { id: '09-takes-shell', html: takes({}) },
  { id: '10-projects-font-scale-2', html: projects({ S: 2, cards: CARDS.slice(0, 3) }) },
  { id: '10b-script-font-scale-2', html: form({ fieldTitle: 'My First Video', body: SAMPLE_BODY.split('\n').slice(0, 5).join('\n'), save: false, band: { stale: false }, footer: 'full', count: '62 words · 30 sec to read aloud', S: 2 }) },
  { id: '11-projects-840dp', html: projects({ W: 840, H: 900, cards: CARDS.slice(0, 4) }) },
  { id: '11b-confirm-840dp', html: projects({ W: 840, H: 900, cards: CARDS.slice(0, 4), sheet: { title: 'Delete "Our Coffee Story"?', message: 'This deletes the script.', button: 'Delete project' } }) },
  { id: '12-icons', html: iconBoard(), w: 640 },
];

const PAGE = (body) => `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${HERE}/style.css"></head><body>${body}
<script>document.fonts.ready.then(()=>{const s=document.querySelector('.screen');const mn=document.querySelector('.menu'),an=document.querySelector('.more.ripple');if(mn&&an){mn.style.top=(an.getBoundingClientRect().bottom+4)+'px';}document.title='W:'+s.offsetWidth+' H:'+s.offsetHeight;});</script></body></html>`;
const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', '--virtual-time-budget=4000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=/private/tmp/claude-501/s/079321234902/scratchpad/chrome-a1'];
const only = process.argv.slice(2);
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.html));
  const m = sc.html.match(/width:(\d+)px;height:(\d+)px/);
  const w = +m[1], h = +m[2];
  execFileSync(CHROME, [...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, 'file://' + file], { stdio: 'ignore' });
  console.log(sc.id, w + 'x' + h);
}
