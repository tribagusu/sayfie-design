// Writes html/<id>.html for every screen, then renders each to ../exports/<id>.png with headless Chrome (3x for a phone, 2x for the board).
// Copied from design/edit-layout/mockup/build.mjs for design/music-pane (plain pages such as Storage and Settings are exported, not measured).
// Run: node design/music-pane/mockup/build.mjs [id-prefix ...]   (first, once: swift design/music-pane/mockup/symbols.swift)
// Measures every phone in the page (not the geometry it was asked for): the preview's height, the track (196), the strip or tool bar
// (64 above the home area), a sub-tool pane (196, over the track only) or the line editor (track plus bar, 260), and how much of the
// pane its content needs. A mismatch or a pane that does not fit prints FAIL. A screen marked measureOnly is measured, not exported.
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
import { SCREENS, contrast } from './screens.mjs';
import { geo, PHONES, ITEM_W, BAR_LEFT, CLOSE_W, DIV_W } from './lib.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../exports'); const HTML = path.join(HERE, 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(HTML, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
// In the page: centre Lines on the row under the playhead, then report each phone (its scale undone for the board).
const PAGE = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><base href="../"><title>${title}</title><link rel="stylesheet" href="style.css"></head>
<body>${body}<script>
document.fonts.ready.then(()=>{
 document.querySelectorAll('#scroll[data-center]').forEach(s=>{const n=s.querySelector('#now'),b=s.parentElement;if(!n)return;
  const k=b.getBoundingClientRect().height/b.offsetHeight||1;const off=n.offsetTop+n.offsetHeight/2-b.offsetHeight/2;
  s.style.transform='translateY('+(-Math.max(0,Math.min(off,s.scrollHeight-b.offsetHeight)))+'px)'});
 const rep=[];
 document.querySelectorAll('.phone:not([data-plain])').forEach(p=>{const q=id=>p.querySelector(id);const r=['phone='+p.dataset.phone];
  const st=q('#stage');if(st)r.push('stage='+st.offsetHeight);
  const b=q('#body');if(b){const tb=q('#tabbody'),sc=q('#scroll');r.push('body='+b.offsetHeight);if(tb&&sc)r.push('room='+tb.offsetHeight,'need='+sc.scrollHeight,'scrolls='+(sc.dataset.center?1:0))}
  const pn=q('#pane');if(pn)r.push('pane='+pn.offsetHeight,'paneTop='+pn.offsetTop);
  const tr0=q('#track');if(tr0)r.push('trackTop='+tr0.offsetTop);
  const sb=q('#strip')||q('#toolbar');if(sb)r.push((sb.id==='strip'?'strip=':'bar=')+(sb.offsetHeight-(+p.dataset.bottom||0)),'barTop='+sb.offsetTop);
  const items=[...p.querySelectorAll('[data-item]')];if(items.length){r.push('itemW='+[...new Set(items.map(i=>i.offsetWidth))].join('/'),'itemH='+Math.min(...items.map(i=>i.offsetHeight)));
   const lo=items.filter(i=>{const l=i.querySelector('.lbl');return l.scrollWidth>i.offsetWidth});if(lo.length)r.push('labelOver='+lo.map(i=>i.dataset.item.replace(/ /g,'_')).join('/'))}
  if(sb)r.push('barNeed='+sb.dataset.need,'scrollsBar='+sb.dataset.scrolls);
  const tt=q('#timeTag');if(tt)r.push('tag='+tt.offsetWidth);
  const n=q('#notice');if(n)r.push('notice='+n.offsetHeight);
  const t=q('#track');if(t)r.push('track='+t.offsetHeight);
  rep.push(r.join(','))});
 document.title='H:'+Math.ceil(document.body.scrollHeight)+' C:'+rep.join(';')});</script></body></html>`;
const base = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/9da32de1-5d4c-4b46-ba05-47e7d9d88678/scratchpad/chrome-music-pane'];
let fails = 0;
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const flags = [...base, `--force-device-scale-factor=${sc.scale}`];
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, sc.html));
  const url = 'file://' + file; const w = sc.w; let h = sc.h;
  const dom = execFileSync(CHROME, [...flags, `--window-size=${w},${h === 'auto' ? 3000 : h}`, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const m = dom.match(/<title>H:(\d+) C:([^<]*)<\/title>/);
  if (h === 'auto') h = m ? +m[1] : 3000;
  if (!sc.measureOnly) execFileSync(CHROME, [...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  else fs.unlinkSync(file);
  const lines = []; if (sc.plain) { console.log(sc.id, w + 'x' + h, '@' + sc.scale + 'x', '(plain page, not measured)'); continue; }
  for (const rec of (m ? m[2] : '').split(';').filter(Boolean)) {
    const o = Object.fromEntries(rec.split(',').map(kv => kv.split('=')));
    const d = PHONES.find(p => p.id === o.phone), g = geo(d); const bad = [];
    if (+o.stage !== g.stageH) bad.push(`stage ${o.stage} != ${g.stageH}`);
    if (+o.track !== 196) bad.push(`track ${o.track} != 196`);
    if (o.strip !== undefined && +o.strip !== 64) bad.push(`strip ${o.strip} != 64`);
    if (o.bar !== undefined && +o.bar !== 64) bad.push(`bar ${o.bar} != 64`);
    if (+o.barTop !== g.stripTop) bad.push(`bar top ${o.barTop} != ${g.stripTop}`);
    if (o.itemW !== undefined && o.itemW !== String(ITEM_W)) bad.push(`item widths ${o.itemW} != ${ITEM_W}`);
    if (o.itemH !== undefined && +o.itemH < 52) bad.push(`an item is ${o.itemH} tall`);
    if (o.labelOver) bad.push(`label wider than its item: ${o.labelOver}`);
    const editor = o.pane !== undefined && +o.pane > 196;
    if (o.pane !== undefined && +o.paneTop !== +o.trackTop) bad.push(`pane top ${o.paneTop} != track top ${o.trackTop}`);
    if (o.pane !== undefined && !editor && +o.pane !== 196) bad.push(`pane ${o.pane} != 196`);
    if (editor && +o.pane !== 196 + 64 + d.bottom) bad.push(`editor ${o.pane} != ${196 + 64 + d.bottom}`);
    if (o.need !== undefined && o.scrolls === '0' && +o.need > +o.room) bad.push(`content ${o.need} > room ${o.room}`);
    fails += bad.length;
    lines.push(`   ${d.label.padEnd(15)} preview ${o.stage}` + (o.strip ? `, strip ${o.strip}` : `, bar ${o.bar}`) + `, items ${o.itemW}, row ${o.barNeed}${o.scrollsBar === '1' ? ' SCROLLS' : ''}, time tag ${o.tag}` +
      (o.pane ? `, ${editor ? 'editor' : 'pane'} ${o.pane}, content ${o.need}/${o.room}${o.scrolls === '1' ? ' (list scrolls)' : ''}` : '') + (o.notice ? `, notice ${o.notice}` : '') + (bad.length ? '  FAIL ' + bad.join('; ') : '  ok'));
  }
  console.log(sc.id, w + 'x' + h, '@' + sc.scale + 'x'); lines.forEach(l => console.log(l));
}
console.log('\npreview per phone (geometry): ' + PHONES.map(d => `${d.label} ${geo(d).stageH}`).join(', '));
const rows = [['strip, 6 tools (Music)', BAR_LEFT + 6 * ITEM_W], ['strip, 7 tools (dual)', BAR_LEFT + 7 * ITEM_W],
  ['Music bar', BAR_LEFT + CLOSE_W + DIV_W + 6 * ITEM_W],
  ['Captions bar', BAR_LEFT + CLOSE_W + DIV_W + 5 * ITEM_W + DIV_W + ITEM_W], ['Cover bar', BAR_LEFT + CLOSE_W + DIV_W + 3 * ITEM_W + DIV_W + ITEM_W],
  ['Frame bar', BAR_LEFT + CLOSE_W + DIV_W + 3 * ITEM_W], ['Overlay bar', BAR_LEFT + CLOSE_W + DIV_W + 2 * ITEM_W], ['Layout bar', BAR_LEFT + CLOSE_W + DIV_W + ITEM_W]];
console.log(`\nrows (item ${ITEM_W}): needs, then per phone fits or scrolls (the part past the edge)`);
for (const [n, need] of rows) console.log('  ' + n.padEnd(22) + String(need).padStart(4) + '   ' + PHONES.map(d => `${d.w}: ${need > d.w ? 'SCROLLS ' + (need - d.w) : 'fits'}`).join(', '));
console.log('\ncontrast');
for (const [n, v, need] of contrast()) console.log(' ', v.toFixed(2), need > 0 ? (v >= need ? 'ok  ' : 'LOW ') : 'info', n);
console.log(fails ? `\n${fails} FAIL` : '\nall checks ok');
