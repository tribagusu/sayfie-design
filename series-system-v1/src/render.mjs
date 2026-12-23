// Export and audit artboards of ../index.html with local headless Chrome over the DevTools protocol (localhost only, no network).
// usage: node src/render.mjs <view> <out.png> [--overlay] [--stress] [--guides] [--audit <out.json>]
//   view: opening | thought | choice | board.  Frames are exactly 1080x1920; the board is 1080 wide and as tall as its content.
import { spawn } from 'node:child_process';
import { writeFileSync, rmSync, mkdtempSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const [view, out, ...flags] = process.argv.slice(2);
if (!view || !out) { console.error('usage: node src/render.mjs <view> <out.png> [--overlay] [--stress] [--guides] [--audit out.json]'); process.exit(2); }
const has = f => flags.includes(f);
const auditOut = has('--audit') ? flags[flags.indexOf('--audit') + 1] : null;

const params = new URLSearchParams({ view });
if (has('--overlay')) params.set('layer', 'overlay');
if (has('--stress')) params.set('stress', '1');
if (has('--guides')) params.set('guides', '1');
if (auditOut) params.set('audit', '1');
const url = 'file://' + join(ROOT, 'index.html') + '?' + params;

const profile = mkdtempSync(join(tmpdir(), 'series-system-chrome-'));
const port = 9500 + Math.floor(Math.random() * 400);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--hide-scrollbars',
  '--force-device-scale-factor=1', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
  '--allow-file-access-from-files', '--window-size=1080,1920', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const done = async code => {
  const exited = new Promise(r => chrome.once('exit', r)); try { chrome.kill('SIGKILL'); } catch {}
  await Promise.race([exited, sleep(3000)]);
  for (let i = 0; i < 10; i++) { try { rmSync(profile, { recursive: true, force: true }); break; } catch { await sleep(200); } }
  process.exit(code); };

try {
  let targets;
  for (let i = 0; i < 100 && !targets; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch { await sleep(150); } }
  const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r, { once: true }));
  let id = 0; const pending = new Map();
  ws.addEventListener('message', ev => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
  const send = (method, p = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params: p })); });
  const evalJS = async expr => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; };

  await send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
  if (has('--overlay')) await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  await send('Page.enable');
  await send('Page.navigate', { url });
  for (let i = 0; i < 100; i++) { await sleep(120); try { if (await evalJS('window.ready ? window.ready.then(() => true) : false')) break; } catch (e) { if (i > 95) throw e; } }
  await sleep(200);
  let height = 1920;
  if (view === 'board') {
    height = Math.ceil(await evalJS('document.getElementById("board").getBoundingClientRect().height'));
    await send('Emulation.setDeviceMetricsOverride', { width: 1080, height, deviceScaleFactor: 1, mobile: false });
    await sleep(300);
  }
  const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1080, height, scale: 1 }, captureBeyondViewport: false });
  writeFileSync(resolve(out), Buffer.from(shot.result.data, 'base64'));
  if (auditOut) writeFileSync(resolve(auditOut), JSON.stringify(await evalJS('window.AUDIT'), null, 1));
  console.log(`${out}: 1080x${height}${has('--overlay') ? ' (transparent overlay)' : ''}`);
  ws.close(); await done(0);
} catch (e) { console.error(e); await done(1); }
