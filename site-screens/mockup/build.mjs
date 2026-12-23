// Writes html/<out>.html for every composition in comps.mjs and renders it to ../exports/<out>.png with headless Chrome, at the old file's exact pixel size.
// Run: node design/site-screens/mockup/build.mjs [out-prefix ...]
import fs from 'fs'; import os from 'os'; import path from 'path'; import { execFile } from 'child_process';
import { COMPS, SHOT_W, SHOT_H } from './comps.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../exports'); const HTML = path.join(HERE, 'html');
const APP = path.resolve(HERE, '../app');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const only = process.argv.slice(2);
const icon = (name, size, stroke = 2.2) => fs.readFileSync(path.join(HERE, 'assets/icons', name + '.svg'), 'utf8')
  .replace(/<!--[\s\S]*?-->/g, '').replace(/width="24"/, `width="${size}"`).replace(/height="24"/, `height="${size}"`).replace(/stroke-width="2"/, `stroke-width="${stroke}"`);
const shot = (src) => 'file://' + path.join(APP, src + '.png');
const f = (n) => +n.toFixed(2);
const warnings = [];

function phone(it, comp) {
  const w = it.w, b = w * 0.0254, sw = w - 2 * b, sh = sw * SHOT_H / SHOT_W, H = sh + 2 * b, sr = sw * 0.13, R = sr + b;
  const iw = sw * 0.311, ih = sw * 0.092, it_ = sh * 37 / SHOT_H;
  const dark = it.shadow === 'dark';
  const shadow = it.shadow === 'none' ? '' : dark
    ? `0 ${f(w * 0.05)}px ${f(w * 0.12)}px rgba(0,0,0,.5),`
    : `0 ${f(w * 0.045)}px ${f(w * 0.11)}px rgba(46,32,8,.22), 0 ${f(w * 0.01)}px ${f(w * 0.025)}px rgba(46,32,8,.12),`;
  const rim = `inset 0 0 0 ${f(Math.max(1, w * 0.0042))}px var(--rim)`;
  const x = it.cx !== undefined ? it.cx - w / 2 : it.x;
  return `<div class="phone" style="left:${f(x)}px;top:${f(it.y)}px;width:${f(w)}px;height:${f(H)}px;border-radius:${f(R)}px;box-shadow:${shadow}${rim};transform:rotate(${it.rot || 0}deg);z-index:${it.z || 1}">
  <div class="screen" style="left:${f(b)}px;top:${f(b)}px;width:${f(sw)}px;height:${f(sh)}px;border-radius:${f(sr)}px"><img src="${shot(it.src)}"></div>
  <div class="island" style="left:${f(b + (sw - iw) / 2)}px;top:${f(b + it_)}px;width:${f(iw)}px;height:${f(ih)}px"></div></div>`;
}

function zoom(it, comp) {
  const [cx, cy, cw, ch] = it.crop; const s = it.w / cw; const h = ch * s;
  const srcW = it.srcW || SHOT_W, srcH = it.srcH || SHOT_H;
  if (s > 1.001) warnings.push(`${comp.out}: ${it.src} shown at ${s.toFixed(2)}x of its pixels`);
  const shadow = it.shadow === 'none' ? 'none' : it.shadow === 'dark' ? `0 ${f(h * 0.06 + 8)}px ${f(h * 0.15 + 20)}px rgba(0,0,0,.5)` : `0 ${f(12)}px ${f(40)}px rgba(46,32,8,.28), 0 2px 6px rgba(46,32,8,.14)`;
  const ring = it.ring === false ? '' : `outline:${f(Math.max(1.5, it.w * 0.004))}px solid rgba(255,255,255,.14);outline-offset:-${f(Math.max(1.5, it.w * 0.004))}px;`;
  return `<div class="zoom" style="left:${f(it.x)}px;top:${f(it.y)}px;width:${f(it.w)}px;height:${f(h)}px;border-radius:${f(it.r || 0)}px;background-image:url('${shot(it.src)}');background-size:${f(srcW * s)}px ${f(srcH * s)}px;background-position:${f(-cx * s)}px ${f(-cy * s)}px;box-shadow:${shadow};${ring}transform:rotate(${it.rot || 0}deg);z-index:${it.z || 5}"></div>`;
}

function chip(it) {
  const fs_ = it.fs, ic = fs_ * 1.12;
  return `<div class="chip ${it.v || 'light'}" style="left:${f(it.x)}px;top:${f(it.y)}px;font-size:${f(fs_)}px;line-height:${f(fs_ * 1.2)}px;padding:${f(fs_ * 0.62)}px ${f(fs_ * 0.95)}px ${f(fs_ * 0.62)}px ${f(fs_ * (it.icon ? 0.8 : 0.95))}px;gap:${f(fs_ * 0.45)}px;box-shadow:0 ${f(fs_ * 0.45)}px ${f(fs_ * 1.3)}px rgba(46,32,8,${it.v === 'dark' ? .3 : .18});transform:rotate(${it.rot || 0}deg);z-index:${it.z || 10}">${it.icon ? icon(it.icon, f(ic)) : ''}<span>${it.text}</span></div>`;
}

function render(comp) {
  const p = comp.panel || {};
  const radius = p.radii || (p.r ? p.r + 'px' : '0');
  const items = comp.items.map((it) => it.t === 'phone' ? phone(it, comp) : it.t === 'zoom' ? zoom(it, comp) : it.t === 'chip' ? chip(it) : it.html).join('\n');
  return `<!doctype html><html><head><meta charset="utf-8"><base href="file://${HERE}/"><title>${comp.out}</title><link rel="stylesheet" href="style.css"></head>
<body><div class="canvas" style="width:${comp.w}px;height:${comp.h}px;border-radius:${radius};background:${p.bg || 'transparent'}">
${items}
</div></body></html>`;
}

const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--default-background-color=00000000', '--virtual-time-budget=4000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check'];
const jobs = COMPS.filter((c) => !only.length || only.some((o) => c.out.startsWith(o)));
let next = 0; const N = 4;
async function worker(id) {
  while (next < jobs.length) {
    const comp = jobs[next++];
    const html = path.join(HTML, comp.out + '.html'); fs.mkdirSync(path.dirname(html), { recursive: true }); fs.writeFileSync(html, render(comp));
    const png = path.join(OUT, comp.out + '.png'); fs.mkdirSync(path.dirname(png), { recursive: true });
    await new Promise((res, rej) => execFile(CHROME, [...flags, `--user-data-dir=${path.join(os.tmpdir(), 'site-screens-chrome-' + id)}`, `--window-size=${comp.w},${comp.h}`, `--screenshot=${png}`, 'file://' + html], (e) => e ? rej(e) : res()));
    console.log(comp.out, comp.w + 'x' + comp.h);
  }
}
await Promise.all(Array.from({ length: N }, (_, i) => worker(i)));
if (warnings.length) console.log('WARN\n' + warnings.join('\n'));
