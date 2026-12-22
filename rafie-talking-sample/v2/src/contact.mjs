// Labelled contact sheet of rendered frames (for verification). Local headless Chrome screenshot.
// usage: node src/contact.mjs <framesDir> <first> <last> <step> <cropX,cropY,cropW,cropH> <cellW> <cols> <out.png> [title]
// Each cell shows frame number, time, the spoken word at that moment and the lip-sync "open" value.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
const [dir, a, b, st, crop, cw, cols, out, title = ''] = process.argv.slice(2);
const [cx, cy, w, h] = crop.split(',').map(Number), cellW = +cw, sc = cellW / w, cellH = Math.round(h * sc);
const LS = JSON.parse(readFileSync('src/lipsync.js', 'utf8').replace(/^[\s\S]*?window\.LIPSYNC = /, '').replace(/;\s*$/, ''));
const wordAt = t => (LS.words.find(x => t >= x.s && t <= x.e) || {}).w || '';
let cells = '';
for (let f = +a; f <= +b; f += +st) {
  const p = resolve(dir, `f${String(f).padStart(4, '0')}.png`); if (!existsSync(p)) continue;
  const t = f / 30, o = LS.frames[f][0];
  cells += `<div class=c><div class=im style="width:${cellW}px;height:${cellH}px;background:url('file://${p}') -${cx * sc}px -${cy * sc}px/${1080 * sc}px ${1920 * sc}px"></div>
  <div class=l>f${f} ${t.toFixed(2)}s <b>${wordAt(t)}</b><span style="width:${Math.round(o * 60)}px"></span>${o.toFixed(2)}</div></div>`;
}
const html = `<html><body style="margin:0;background:#111;font:600 13px Helvetica;color:#eee"><div style="padding:6px 8px;font-size:15px">${title}</div>
<div style="display:grid;grid-template-columns:repeat(${cols},${cellW}px);gap:4px;padding:4px">${cells}</div>
<style>.l{padding:2px 4px;white-space:nowrap;overflow:hidden}.l b{color:#F0B449}.l span{display:inline-block;height:8px;background:#5ad;margin:0 4px}</style></body></html>`;
const hp = resolve(out.replace(/\.png$/, '.html')); writeFileSync(hp, html);
const n = Math.ceil((Math.floor((+b - +a) / +st) + 1) / +cols), H = 40 + n * (cellH + 26);
execFileSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files',
  `--user-data-dir=${resolve('work/chrome-contact')}`, `--window-size=${cols * (cellW + 4) + 8},${H}`, `--screenshot=${resolve(out)}`, 'file://' + hp], { stdio: 'ignore' });
console.log('wrote', out);
