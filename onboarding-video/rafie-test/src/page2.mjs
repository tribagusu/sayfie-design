// Writes build/page2-xr-<n>.html: onboarding page n (1, 2 or 3) on the iPhone XR (414 x 896 pt) with a test 02 still in the video slot, laid
// out by spec.md section 4 (video 374 x 499 at x 20, y 64; radius 8; 1 pt white 16% hairline; the Pause control 8 pt in
// from the bottom-trailing corner; the line in title type 24 below; dots and Next in the bar). Geometry and look are
// copied from design/onboarding-video/mockup/screens.mjs page(); build.sh renders it at 2x (828 x 1792, the XR's pixels).
// (A copy of page.mjs, test 01's page 1, with the words, dots and button of pages 2 and 3 from ux.md section 7.)
// usage: node src/page2.mjs <n> <image path relative to src/build/>
import fs from 'fs'; import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const L = await import('./mockup/lib.mjs');
const { C, ty, sym, esc } = L;
const n = +(process.argv[2] || 1), img = process.argv[3] || '../../test-02-show-phone.png';
const PAGES = { 1: { line: 'Your script, right under the camera.', button: 'Next' },
  2: { line: 'Hear it first. Then say it.', second: 'No account. No tracking.', button: 'Next' },
  3: { line: 'Say what you wanna say.<br>To the world.', second: 'Add captions and music, then share.', button: 'Try the sample script' } };
const P = PAGES[n];
const d = L.DEV.xr; L.setZ('L');
// screens.mjs videoGeometry(): page 2's words are reserved on every page, so the video has one size and place
const padB = d.bottom ? 8 : 16, btnH = 52, barH = 24 + 4 + btnH + padB, barTop = d.h - d.bottom - barH;
const top = d.top + 20, colW = d.w - 40, lineH = 28 * 1.2 * 2 + 8 + Math.round(17 * 1.3);
const vh = Math.min(Math.round(colW * 4 / 3), barTop - top - 24 - lineH - 16), vw = Math.round(vh * 3 / 4), vx = 20 + (colW - vw) / 2, vy = top;
const pause = `<div class="abs center" style="left:${vw - 52}px;top:${vh - 52}px;width:44px;height:44px"><div class="center" style="width:36px;height:36px;border-radius:50%;background:rgba(0,0,0,0.55);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.22)">${sym('pause.fill', 14, '#fff', 'bold')}</div></div>`;
const vid = `<div class="abs" style="left:${vx}px;top:${vy}px;width:${vw}px;height:${vh}px;border-radius:8px;overflow:hidden;background:${C.camBg}"><img src="${img}" style="display:block;width:${vw}px;height:${vh}px">
  <div class="abs" style="left:0;top:0;width:${vw}px;height:${vh}px;border-radius:8px;box-shadow:inset 0 0 0 1px ${C.line}"></div>${pause}</div>`;
const words = `<div class="abs" style="left:20px;top:${vy + vh + 24}px;width:${colW}px"><div style="${ty('title', C.t1)}">${P.line.split('<br>').map(esc).join('<br>')}</div>${P.second ? `<div style="margin-top:8px;${ty('body', C.t2)}">${esc(P.second)}</div>` : ''}</div>`;
const dots = `<div class="row center" style="height:24px;gap:6px">${[0, 1, 2].map(i => `<span style="height:7px;width:${i === n - 1 ? 20 : 7}px;border-radius:4px;background:${i === n - 1 ? C.acc : C.t3}"></span>`).join('')}</div>`;
const btn = `<div class="center" style="width:100%;min-height:${btnH}px;border-radius:8px;background:${C.acc};${ty('button', C.ink, 'text-align:center')}">${esc(P.button)}</div>`;
const bar = `<div class="abs col" style="left:0;top:${barTop}px;width:${d.w}px;height:${barH + d.bottom}px;background:#000;padding:0 20px">${dots}<div style="height:4px"></div>${btn}</div>`;
let html = `<div style="position:relative;width:${d.w}px;height:${d.h}px;background:#000;overflow:hidden">${vid}${words}${bar}${L.statusBar(d)}${L.home(d)}</div>`;
html = html.replaceAll('url(assets/symbols/', 'url(../mockup/assets/symbols/');
fs.mkdirSync(path.join(HERE, 'build'), { recursive: true });
fs.writeFileSync(path.join(HERE, `build/page2-xr-${n}.html`), `<!doctype html><html><head><meta charset="utf-8"><title>Onboarding page ${n}, XR, Rafie test 02</title><link rel="stylesheet" href="../mockup/style.css"></head><body style="background:#000">${html}</body></html>`);
console.log(`build/page2-xr-${n}.html: video ${vw} x ${vh} at ${vx}, ${vy}`);
