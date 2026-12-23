// Render frames of src/index.html (Rafie talking sample) through headless Chrome (DevTools protocol, local only).
// usage: node src/render.mjs <outDir> [frameList e.g. 0,60,150 | all]
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const outDir = resolve(process.argv[2] || 'work/frames');
const which = process.argv[3] || 'all';
mkdirSync(outDir, { recursive: true });
const profile = resolve('work/chrome-profile'); rmSync(profile, { recursive: true, force: true });
const port = 9400 + Math.floor(Math.random() * 400);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--allow-file-access-from-files', '--hide-scrollbars', '--window-size=1080,1920',
  '--force-device-scale-factor=1', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
  '--enable-webgl', '--ignore-gpu-blocklist', 'about:blank'], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
let targets;
for (let i = 0; i < 80; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); break; } catch { await sleep(150); } }
const page = targets.find(t => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map();
ws.addEventListener('message', ev => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJS = async expr => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; };

await send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
await send('Page.enable');
await send('Page.navigate', { url: 'file://' + resolve('src/index.html') + '?static=1' });
for (let i = 0; i < 100; i++) { await sleep(150); try { if (await evalJS('window.ready ? window.ready.then(()=>true) : false')) break; } catch (e) { if (i > 90) throw e; } }
if (process.env.CAMLOCK) await evalJS(`TIMELINE.shots.forEach(s=>{s.camera.zoom=[[0,1]]; s.bg.drift=0}); true`);
if (process.env.NO_TEXT) await evalJS(`window.NO_TEXT=true`);
const info = await evalJS('JSON.stringify({n: window.frameCount, webgl2: !!document.createElement("canvas").getContext("webgl2")})');
console.log('page ready', info);
const n = JSON.parse(info).n;
const frames = which === 'all' ? [...Array(n).keys()] : which.split(',').map(Number);
for (const f of frames) {
  const meta = await evalJS(`JSON.stringify(renderFrame(${f}))`);
  const url = await evalJS(`document.getElementById('c').toDataURL('image/png')`);
  writeFileSync(`${outDir}/f${String(f).padStart(4, '0')}.png`, Buffer.from(url.split(',')[1], 'base64'));
  if (f % 30 === 0 || which !== 'all') console.log('frame', f, meta);
}
ws.close(); chrome.kill();
