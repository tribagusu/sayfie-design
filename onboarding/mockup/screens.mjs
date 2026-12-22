// screens.mjs - slice 12c: every export, in order. The board (00) is built last from the pages and contrast.py's numbers.
import { execFileSync } from 'child_process'; import path from 'path';
import * as L from './lib.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname);
export const SCREENS = [];
const add = (id, name, w, h, html) => SCREENS.push({ id, name, w, h, html });

L.setZ('L');
add('01a-page-1-making-xr', 'Page 1, making, iPhone XR', 414, 896, L.page({ dev: 'xr', n: 0 }));
add('01b-page-1-making-402x874', 'Page 1, making, iPhone 402 x 874', 402, 874, L.page({ dev: 'modern', n: 0 }));
L.setZ('AX5');
add('01c-page-1-making-ax5', 'Page 1 at AX5, XR', 414, 896, L.page({ dev: 'xr', n: 0 }));
L.setZ('L');
add('02a-page-2-practise-xr', 'Page 2, practising, the PRV-1 promise', 414, 896, L.page({ dev: 'xr', n: 1 }));
add('02c-page-2-practise-se-375x667', 'Page 2 on the smallest phone, 375 x 667', 375, 667, L.page({ dev: 'se', n: 1 }));
add('03a-page-3-share-xr', 'Page 3, sharing', 414, 896, L.page({ dev: 'xr', n: 2 }));
add('03b-page-3-share-landscape-xr', 'Page 3 in landscape, XR', 896, 414, L.page({ dev: 'xrLand', n: 2 }));
add('04-sample-failed-alert-projects', 'Try the sample script found no sample: the alert over Projects', 414, 896,
  L.projectsEmpty(L.alertOne("Couldn't open the sample script", 'You can still write your own with New script.', 'OK')));

// ---- the board: the three pages side by side at 0.5, the contrast table
function board() {
  const rows = JSON.parse(execFileSync('python3', ['-I', path.join(HERE, 'contrast.py'), '--json'], { encoding: 'utf8' }));
  L.setZ('L');
  const mini = n => `<div class="col" style="gap:12px;align-items:flex-start"><span style="${L.ty('subheadline', L.C.t2)}">Page ${n + 1}${n === 1 ? ' (the PRV-1 promise)' : ''}</span>
    <div style="width:414px;height:896px;border-radius:44px;overflow:hidden;box-shadow:0 0 0 6px #2A2A2A">${L.page({ dev: 'xr', n })}</div></div>`;
  const table = rows.map(r => `<div class="row" style="padding:9px 0;border-bottom:1px solid ${L.C.line};gap:16px;align-items:baseline">
    <span style="width:64px;${L.ty('subheadline', r.passes ? L.C.t1 : L.C.rec, 'font-variant-numeric:tabular-nums')}">${r.ratio.toFixed(2)}</span>
    <span style="width:96px;white-space:nowrap;${L.ty('subheadlineMedium', L.C.t2)}">needs ${r.needs}</span>
    <span style="width:40px;${L.ty('subheadline', r.passes ? L.C.acc : L.C.rec)}">${r.passes ? 'pass' : 'FAIL'}</span>
    <span style="flex:1;${L.ty('subheadlineMedium', L.C.t1)}">${r.pair} <span style="color:${L.C.t2}">(${r.where})</span></span></div>`).join('');
  return `<div style="width:1600px;padding:48px 56px 56px;background:#0E0E0E">
    <div style="${L.ty('largeTitle', L.C.t1)}">Onboarding, slice 12c</div>
    <div style="margin-top:6px;${L.ty('subheadlineMedium', L.C.t2)}">Three pages before Projects on a new install. iPhone XR, 414 x 896, default text size. Next on pages 1 and 2, Try the sample script on page 3. No Skip, no swipe: Next is the only way forward.</div>
    <div class="row" style="margin-top:36px;gap:72px;justify-content:center">${[0, 1, 2].map(mini).join('')}</div>
    <div style="margin-top:56px;${L.ty('headline', L.C.t1)}">Contrast, measured (WCAG 2.x, on the composited colours; contrast.py)</div>
    <div class="col" style="margin-top:12px;width:1488px">${table}</div></div>`;
}
SCREENS.unshift({ id: '00-board-pages-and-contrast', name: 'Board', w: 1600, h: 'auto', get html() { return board(); } });
