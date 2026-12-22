// screens.mjs - the confirm panel: every export, in order. The board (00) and the anatomy (09) are built from the same parts and contrast.py's numbers.
import { execFileSync } from 'child_process'; import path from 'path';
import * as L from './lib.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname);
export const SCREENS = [];
const add = (id, name, w, h, html) => SCREENS.push({ id, name, w, h, html });
const { DEV } = L;

// the copy, word for word from SayfieCore (ProjectListView, TakeLabel, SelectionDeleteCopy, DayOneCopy); the numbers are examples
export const COPY = {
  project: { title: 'Delete "My First Video"?', message: 'This deletes the script and its 3 takes (182 MB).', button: 'Delete project', glyph: 'trash' },
  take: { title: 'Delete Take 1?', message: "This deletes the take's video (48 MB). It's only on this iPhone.", button: 'Delete take', glyph: 'trash' },
  selection: { title: 'Delete 3 takes?', message: 'This deletes their videos (165.8 MB). 1 of the takes is a favorite. 2 are only on this iPhone.', button: 'Delete 3 takes', glyph: 'trash' },
  // the longest message the app can show: a mixed pick on the Storage page (SelectionDeleteCopy.storage)
  mixed: { title: 'Delete 4 items?', message: 'This deletes 2 takes (106.9 MB), 1 Split take in progress (5 sentences, 21.3 MB) and 1 Day 1 video (11.8 MB). 1 of the takes is a favorite. 1 of the takes is only on this iPhone.', button: 'Delete 4 items', glyph: 'trash' },
  replace: { title: 'Replace your Day 1 video?', message: 'Your Day 1 video from 28 Sep will be deleted, and Take 7 (28 Oct) becomes Day 1.', button: 'Replace Day 1 video' },
};
const LATER = [
  { title: 'Take 7', detail: '1 min 3 sec · 51.4 MB · 1080p · today', img: 'take2.jpg' },
  { title: 'Take 6', detail: '1 min 10 sec · 57.9 MB · 1080p · yesterday', img: 'project-weekly.jpg' },
  { title: 'Take 5', detail: '1 min 6 sec · 54.8 MB · 1080p · 15 Oct', img: 'take3.jpg' },
  { title: 'Take 4', detail: '1 min 9 sec · 57.2 MB · 1080p · 14 Oct', img: 'frame-portrait.jpg' },
];
const LONG = [{ title: 'Take 8', detail: '1 min 1 sec · 50.2 MB · 1080p · today', img: 'take3.jpg' }, { title: 'Take 7', detail: '1 min 3 sec · 51.4 MB · 1080p · today', img: 'take2.jpg' },
  { title: 'Take 6', detail: '1 min 10 sec · 57.9 MB · 1080p · today', img: 'project-weekly.jpg' }].concat(L.TAKES);

const xr = DEV.xr, modern = DEV.modern, land = DEV.xrLand;
L.setZ('L');
const s01 = () => L.screen(xr, L.projectsPage(xr), L.confirmPanel(xr, COPY.project));
const s02 = () => L.screen(xr, L.takesPage(xr), L.confirmPanel(xr, COPY.take));
const s05 = () => L.screen(xr, L.takesPage(xr, { takes: LONG, session: true, scrollTop: 300 }), L.recordPanel(xr, { carry: true }));
add('01-delete-project-projects-xr', 'Delete project over Projects, iPhone XR', 414, 896, s01());
add('02-delete-take-takes-xr', 'Delete take over the Takes page, iPhone XR', 414, 896, s02());
add('03-delete-selection-takes-select-xr', 'Delete 3 takes over Select mode, the Delete dock behind', 414, 896,
  L.screen(xr, L.takesPage(xr, { select: 3, session: true, picked: [0, 2, 4] }), L.confirmPanel(xr, COPY.selection), L.ann(196, 760, 'Under the panel: the Delete dock. Its Delete (y 810 to 854) is exactly where Cancel is now', 206)));
add('04-day-one-replace-xr', 'Replace your Day 1 video, over the Takes page with Day 1', 414, 896,
  L.screen(xr, L.takesPage(xr, { dayOne: true, takes: LATER }), L.confirmPanel(xr, COPY.replace)));
add('05-record-panel-long-list-xr', 'The Record panel over a long takes list, flush with the bottom edge', 414, 896, s05());
add('06-delete-take-402x874', 'Delete take on a current iPhone, 402 x 874, Dynamic Island', 402, 874,
  L.screen(modern, L.takesPage(modern), L.confirmPanel(modern, COPY.take)));
L.setZ('AX5');
add('07a-delete-project-ax5-xr', 'Delete project at AX5: the words scroll, the buttons stay pinned', 414, 896,
  L.screen(xr, L.projectsPage(xr), L.confirmPanel(xr, COPY.project)));
add('07b-longest-message-ax5-xr', 'The longest message (a mixed pick on Storage) at AX5: the words scroll under the pinned buttons', 414, 896,
  L.screen(xr, L.storageTop(xr), L.confirmPanel(xr, COPY.mixed)));
add('07c-longest-message-ax5-scrolled-xr', 'The longest message at AX5, scrolled to the end', 414, 896,
  L.screen(xr, L.storageTop(xr), L.confirmPanel(xr, Object.assign({ scrolled: 9999 }, COPY.mixed))));
L.setZ('L');
add('08-delete-take-landscape-xr', 'Delete take in landscape, iPhone XR', 896, 414,
  L.screen(land, L.takesPage(land), L.confirmPanel(land, COPY.take)));

// ---- 09: the anatomy, the delete take panel with its measurements (leaders drawn by a script from the parts' real positions)
function anatomy() {
  const labels = [
    ['panel', 'Panel', 'camBg, full width, flush with the bottom edge and both sides; top corners 8 (Theme.radius), bottom corners none (the screen clips them); 1 pt camLine on the top edge; padding 20 top, 16 sides; over the scrim (black 55%)'],
    ['title', 'Title', 'headline (Bricolage 20 semibold, scales with title3), camText, leading; header trait; VoiceOver focus lands here on appear'],
    ['message', 'Message', 'subheadlineMedium (Jakarta 15 medium, subheadline), camText2, leading; 6 under the title'],
    ['delete', 'Destructive', '.edit(.destructive): 44 tall, full width, no face, 1 pt rec outline, rec words in subheadlineBold, trash 18 semibold; 20 under the message'],
    ['cancel', 'Cancel', '.edit(.secondary): 44 tall, camControl face, camText words; 8 under the destructive one; keyboardShortcut(.cancelAction)'],
    ['safe', 'Bottom', '8 under Cancel, then the 34 pt bottom safe area, all camBg; the home indicator draws over it. Cancel is at y 810 to 854, where the Delete dock\'s Delete was'],
  ];
  const items = labels.map(([k, h, t]) => `<div class="rl" data-for="${k}" style="position:absolute;left:520px;width:500px;${L.ty('subheadlineMedium', L.C.t2, '', 'L')}"><span style="${L.ty('subheadline', L.C.t1, '', 'L')}">${h}</span><br>${t}</div>`).join('');
  const phone = `<div id="phone" style="position:absolute;left:24px;top:24px;width:414px;height:896px;border-radius:44px;overflow:hidden;box-shadow:0 0 0 6px #2A2A2A">${s02()}</div>`;
  const script = `<script>document.fonts.ready.then(()=>{const ph=document.getElementById('phone').getBoundingClientRect();const p=document.getElementById('panel').getBoundingClientRect();
   const q=s=>document.querySelector('#phone [data-rl="'+s+'"]').getBoundingClientRect();
   const at={panel:p.top+1,title:q('title').top+12,message:q('message').top+10,delete:q('delete').top+22,cancel:q('cancel').top+22,safe:q('cancel').bottom+8};
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('width',1060);svg.setAttribute('height',1100);svg.style.cssText='position:absolute;left:0;top:0';document.body.firstElementChild.appendChild(svg);
   let y=330;document.querySelectorAll('.rl').forEach(e=>{e.style.top=y+'px';const my=y+11;const ty=at[e.dataset.for];
    const pl=document.createElementNS('http://www.w3.org/2000/svg','polyline');pl.setAttribute('points',(ph.right-30)+','+ty+' 470,'+ty+' 505,'+my+' 514,'+my);
    pl.setAttribute('fill','none');pl.setAttribute('stroke','#5AC8FA');pl.setAttribute('stroke-width','1.2');svg.appendChild(pl);
    const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',ph.right-30);c.setAttribute('cy',ty);c.setAttribute('r',3);c.setAttribute('fill','#5AC8FA');svg.appendChild(c);
    y+=e.offsetHeight+18});});</script>`;
  return `<div style="position:relative;width:1060px;height:944px;background:#0E0E0E">${phone}${items}
    <div style="position:absolute;left:520px;top:40px;width:500px;${L.ty('largeTitle', L.C.t1, '', 'L')}">ConfirmPanel</div>
    <div style="position:absolute;left:520px;top:96px;width:500px;${L.ty('subheadlineMedium', L.C.t2, '', 'L')}">The delete take panel on the XR at the default text size, part by part. Every number is a built token or style; nothing new except the panel itself.</div></div>${script}`;
}
add('09-anatomy-delete-take-xr', 'The panel, part by part', 1060, 944, anatomy());

// ---- 00: the board, exports 1, 2 and 5 side by side at 1x, then every contrast pair
function board() {
  const rows = JSON.parse(execFileSync('python3', ['-I', path.join(HERE, 'contrast.py'), '--json'], { encoding: 'utf8' }));
  L.setZ('L');
  const T = (n, c, e) => L.ty(n, c, e, 'L');
  const mini = (label, html) => `<div class="col" style="gap:12px;align-items:flex-start"><span style="${T('subheadline', L.C.t2)}">${label}</span>
    <div style="width:414px;height:896px;border-radius:44px;overflow:hidden;box-shadow:0 0 0 6px #2A2A2A">${html}</div></div>`;
  const table = rows.map(r => `<div class="row" style="padding:9px 0;border-bottom:1px solid ${L.C.line};gap:16px;align-items:baseline">
    <span style="width:64px;${T('subheadline', r.passes ? L.C.t1 : L.C.rec, 'font-variant-numeric:tabular-nums')}">${r.ratio.toFixed(2)}</span>
    <span style="width:96px;white-space:nowrap;${T('subheadlineMedium', L.C.t2)}">${r.needs ? 'needs ' + r.needs : 'information'}</span>
    <span style="width:72px;${T('subheadline', r.passes ? L.C.acc : L.C.rec)}">${r.needs ? (r.passes ? 'pass' : 'FAIL') : '-'}</span>
    <span style="flex:1;${T('subheadlineMedium', L.C.t1)}">${r.pair} <span style="color:${L.C.t2}">(${r.where})</span></span></div>`).join('');
  return `<div style="width:1600px;padding:48px 56px 56px;background:#0E0E0E">
    <div style="${T('largeTitle', L.C.t1)}">One bottom panel</div>
    <div style="margin-top:6px;${T('subheadlineMedium', L.C.t2)}">Drawn by the app, so it is the same on iOS 18 and iOS 27: flush with the bottom edge, top corners 8, over the scrim. It replaces the 12 confirmation dialogs; the Record sheet becomes the same panel. iPhone XR, 414 x 896, default text size.</div>
    <div class="row" style="margin-top:36px;gap:72px;justify-content:center">${mini('1. Delete project, over Projects', s01())}${mini('2. Delete take, over Takes', s02())}${mini('5. Record, over a long takes list', s05())}</div>
    <div style="margin-top:56px;${T('headline', L.C.t1)}">Contrast, measured (WCAG 2.x, on the composited colours; contrast.py)</div>
    <div style="margin-top:4px;${T('subheadlineMedium', L.C.t2)}">"Rejected" rows are the filled red button that was considered and not drawn. "Information" rows have no WCAG requirement; they are listed so nobody has to guess.</div>
    <div class="col" style="margin-top:12px;width:1488px">${table}</div></div>`;
}
SCREENS.unshift({ id: '00-board-panels-and-contrast', name: 'Board', w: 1600, h: 'auto', get html() { return board(); } });
