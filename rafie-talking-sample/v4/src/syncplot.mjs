// Plot checks/sync.csv (measured from the MP4): audio loudness vs visible open-mouth area, with word spans.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
const rows = readFileSync('checks/sync-v3.csv', 'utf8').trim().split('\n').slice(1).map(l => l.split(',').map(Number));
const LS = JSON.parse(readFileSync('src/lipsync.js', 'utf8').replace(/^[\s\S]*?window\.LIPSYNC = /, '').replace(/;\s*$/, ''));
const Wd = 1800, Hh = 420, x = t => 50 + t / 10 * (Wd - 70);
const ya = d => 40 + (1 - Math.max(0, Math.min(1, (d + 60) / 60))) * 150;    // audio dB -60..0
const mx = Math.max(...rows.map(r => r[3])), ym = v => 230 + (1 - v / mx) * 150;
const pa = rows.map(r => `${x(r[1]).toFixed(1)},${ya(r[2]).toFixed(1)}`).join(' ');
const pm = rows.map(r => `${x(r[1]).toFixed(1)},${ym(r[3]).toFixed(1)}`).join(' ');
const words = LS.words.map(w => `<rect x="${x(w.s)}" y="30" width="${x(w.e) - x(w.s)}" height="355" fill="#F0B449" opacity="0.13"/><text x="${x(w.s) + 2}" y="${400 + (LS.words.indexOf(w) % 2) * 14}" font-size="12" fill="#333">${w.w}</text>`).join('');
const ticks = [...Array(11).keys()].map(s => `<line x1="${x(s)}" x2="${x(s)}" y1="30" y2="385" stroke="#ccc"/><text x="${x(s) - 4}" y="24" font-size="12">${s}s</text>`).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Wd}" height="${Hh + 20}" font-family="Helvetica"><rect width="100%" height="100%" fill="#fff"/>${ticks}${words}
<polyline points="${pa}" fill="none" stroke="#0A6F9E" stroke-width="2"/><polyline points="${pm}" fill="none" stroke="#B03C24" stroke-width="2"/>
<text x="55" y="55" font-size="14" fill="#0A6F9E">Audio loudness (dB, from the MP4 audio track)</text>
<text x="55" y="245" font-size="14" fill="#B03C24">Visible open-mouth area (dark mouth-interior pixels, from the MP4 frames)</text>
<line x1="${x(5.4)}" x2="${x(5.4)}" y1="30" y2="385" stroke="#000" stroke-dasharray="4 4"/><text x="${x(5.4) + 4}" y="225" font-size="12">cut</text></svg>`;
writeFileSync('work/sync-plot.html', `<html><body style="margin:0">${svg}</body></html>`);
execFileSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--hide-scrollbars', `--user-data-dir=${resolve('work/chrome-contact')}`,
  `--window-size=${Wd},${Hh + 20}`, `--screenshot=${resolve('checks/sync-plot.png')}`, 'file://' + resolve('work/sync-plot.html')], { stdio: 'ignore' });
console.log('wrote checks/sync-plot.png');
