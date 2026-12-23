// Lays the sample script out in headless Chrome with the app's font and writes every word's box to pen/layout.json, so the pen screens place each word where the text view would.
// One config per spacing, width and blank-line treatment. Positions are relative to the text block's top-left (x 0 = 20 pt from the screen edge).
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const FONT = path.resolve(HERE, '../src/assets/fonts/PlusJakartaSans.ttf');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
export const PARAS = [
  ['Hi everyone, my name is Rina.', 'Today I want to tell you the story of our little coffee shop.'],
  ['Our shop is in Bandung, a city in the mountains of West Java.', 'The air here is cool, and coffee grows very well on the hills around the city.', 'My father was a coffee farmer for thirty years.'],
  ['When I was a child, I helped him in the garden every weekend.', 'I learned to pick only the red cherries, because the green ones taste sour.', 'Now we roast the beans ourselves, in a small room behind the shop.'],
  ['Every morning, the whole street smells like fresh coffee.', 'Our neighbours say it is the best alarm clock in Bandung.'],
  ['Thank you for watching.', 'Come and visit us soon!'],
];
const NATURAL = 27.72 / 22;
const CONFIGS = {
  A402: { W: 402, size: 22, ls: 6, ps: 16 },
  A375: { W: 375, size: 22, ls: 6, ps: 16 },
  B402: { W: 402, size: 22, ls: 4, ps: 12 },
  now402: { W: 402, size: 22, ls: 8, now: true },
  A402blankFull: { W: 402, size: 22, ls: 6, ps: 16, blank: 'full' },
  A402blankShort: { W: 402, size: 22, ls: 6, ps: 16, blank: 'short' },
  AX5: { W: 402, size: 56, ls: 6 * 56 / 22, ps: 16 * 56 / 22 },
};
let html = `<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:J;src:url('file://${FONT}')} body{margin:0;background:#000} .t{font-family:J;font-weight:400;color:#fff;white-space:pre-wrap;position:relative} p{margin:0}</style></head><body>`;
let si;
for (const [k, c] of Object.entries(CONFIGS)) {
  const pitch = c.size * NATURAL + c.ls; si = 0;
  let inner = '';
  if (c.now) { for (const p of PARAS) for (const s of p) inner += `<p style="padding:8px 0" data-s="${si++}">${s}</p>`; }
  else PARAS.forEach((p, i) => {
    inner += `<p style="margin-bottom:${c.ps}px">${p.map(s => `<span data-s="${si++}">${s}</span>`).join(' ')}</p>`;
    if (c.blank && i < PARAS.length - 1) inner += c.blank === 'full' ? `<p class="empty" style="height:${pitch}px;margin-bottom:${c.ps}px"></p>` : `<p class="empty" style="height:8px"></p>`;
  });
  html += `<div class="t" id="${k}" style="width:${c.W - 40}px;font-size:${c.size}px;line-height:${pitch.toFixed(3)}px">${inner}</div>`;
}
html += `<script>document.fonts.ready.then(()=>{const out={};document.querySelectorAll('.t').forEach(t=>{const o=t.getBoundingClientRect();const words=[];t.querySelectorAll('[data-s]').forEach(sp=>{const s=+sp.dataset.s;const w=document.createTreeWalker(sp,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const re=/\\S+/g;let m;while((m=re.exec(n.data))){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const b=r.getBoundingClientRect();words.push([m[0],s,+(b.left-o.left).toFixed(2),+(b.top-o.top).toFixed(2),+b.width.toFixed(2),+b.height.toFixed(2)])}}});const empties=[...t.querySelectorAll('.empty')].map(e=>{const b=e.getBoundingClientRect();return [+(b.top-o.top).toFixed(2),+b.height.toFixed(2)]});out[t.id]={height:+o.height.toFixed(2),words,empties}});document.title='J:'+btoa(unescape(encodeURIComponent(JSON.stringify(out))))})</script></body></html>`;
const f = path.join(HERE, 'measure.html'); fs.writeFileSync(f, html);
const dom = execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--virtual-time-budget=5000', '--window-size=500,8000', '--user-data-dir=' + path.join(process.env.TMPDIR || '/tmp', 'slm-measure'), '--dump-dom', 'file://' + f], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64e6 });
const out = JSON.parse(Buffer.from(dom.match(/<title>J:([^<]*)<\/title>/)[1], 'base64').toString('utf8'));
for (const [k, c] of Object.entries(CONFIGS)) Object.assign(out[k], c, { pitch: c.size * NATURAL + c.ls });
fs.writeFileSync(path.join(HERE, 'layout.json'), JSON.stringify(out));
for (const [k, v] of Object.entries(out)) console.log(k, 'words', v.words.length, 'height', v.height, 'lines', new Set(v.words.map(w => w[3])).size, 'first', JSON.stringify(v.words[0]));
