// Render frames of a local page through headless Chrome (DevTools protocol, local only, no network).
// usage: node src/render.mjs <page.html> <outDir> <frames: all | a-b,c,d-e> [--opt '{"noMouth":true}']
// JOBS=4 parallel workers, each with its own throwaway profile in work/chrome-<tag>-<k> (never the user's profile).
// The page must define window.ready (promise), window.renderFrame(i) (may be async) and window.frameCount.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync, readFileSync, existsSync, appendFileSync } from 'node:fs';
import { resolve, basename } from 'node:path';

const args = process.argv.slice(2);
const [pagePath, pageQuery] = args[0].split('?'), page = resolve(pagePath), outDir = resolve(args[1]), spec = args[2] || 'all';
const oi = args.indexOf('--opt'); const opt = oi >= 0 ? JSON.parse(args[oi + 1]) : null;
const JOBS = +(process.env.JOBS || 4), tag = basename(outDir);
const WARM = +(process.env.WARM ?? 6);   // frames rendered (not saved) before a frame that does not follow the previous one
mkdirSync(outDir, { recursive: true });
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = ms => new Promise(r => setTimeout(r, ms));

// the throwaway profile: Chrome can still be writing into it for a moment after it exits, so removal retries and never
// fails the render (a leftover profile in work/ is harmless; the next run with the same tag removes it first)
const dropProfile = p => { try { rmSync(p, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch (e) { console.error('profile left: ' + p + ' (' + e.code + ')'); } };
async function open(k) {
  const profile = resolve(`work/chrome-${tag}-${k}`); rmSync(profile, { recursive: true, force: true });
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--allow-file-access-from-files', '--hide-scrollbars', '--window-size=1080,1920', '--force-device-scale-factor=1',
    '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-background-networking',
    '--disable-component-update', '--disable-sync', '--enable-webgl', '--ignore-gpu-blocklist', 'about:blank'], { stdio: 'ignore' });
  // v6: Chrome picks a free port itself and writes it to DevToolsActivePort in the profile (no collisions between workers)
  let targets, port = null;
  for (let i = 0; i < 200 && !targets; i++) {
    await sleep(100);
    if (port === null && existsSync(`${profile}/DevToolsActivePort`)) { const l = readFileSync(`${profile}/DevToolsActivePort`, 'utf8').split('\n')[0]; if (l) port = +l; }
    if (port !== null) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch { } }
  }
  if (!targets) throw new Error('chrome did not start (worker ' + k + ')');
  const pg = targets.find(t => t.type === 'page');
  const ws = new WebSocket(pg.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r, { once: true }));
  let id = 0; const pending = new Map();
  // v7: every file the page asks for must load. A missing stylesheet does not stop a page (v7's first render silently lost
  // the THINKING cloud styles), so failed loads are collected here and fail the render once the page is ready.
  const reqs = new Map(), failed = [];
  ws.addEventListener('message', ev => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    else if (m.method === 'Network.requestWillBeSent') reqs.set(m.params.requestId, m.params.request.url);
    else if (m.method === 'Network.loadingFailed' && !m.params.canceled) failed.push(`${reqs.get(m.params.requestId) || m.params.requestId} (${m.params.errorText})`); });
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const evalJS = async expr => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 900)); return r.result.result.value; };
  await send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
  await send('Page.enable');
  await send('Network.enable');
  await send('Page.navigate', { url: 'file://' + page + '?static=1' + (pageQuery ? '&' + pageQuery : '') });
  for (let i = 0; i < 160; i++) { await sleep(150); try { if (await evalJS('window.ready ? (async () => { let r; do { r = window.ready; await r; } while (r !== window.ready); return true; })() : false')) break; } catch (e) { if (i > 150) throw e; } }
  if (failed.length) { chrome.kill(); throw new Error('page files that did not load:\n  ' + failed.join('\n  ')); }
  if (opt) await evalJS(`window.setOpt && setOpt(${JSON.stringify(opt)}); true`);
  return { chrome, ws, send, evalJS, profile, failed };
}
async function worker(k, frames) {
  const w = await open(k);
  try {
    const metas = {}; let last = null;
    for (const f of frames) {
      // v6: a frame's pixels depended on the frames rendered just before it in the same page (Chrome's compositor and
      // partial re-raster keep state: text on moving cards was anti-aliased differently when a frame was rendered first
      // in a worker). So the worker always renders the WARM frames before f, without screenshots, when f does not follow
      // the previous frame: every frame then has the same recent history however the frames are split between workers.
      // The page may say where that history starts (episode.js: the start of the frame's shot, where the inserts and
      // cards it shows are created); otherwise WARM frames.
      const from = (last === null || f !== last + 1) ? await w.evalJS(`window.warmFrom ? window.warmFrom(${f}) : ${f - WARM}`) : f;
      if (from < f && !process.env.META_ONLY) for (let g = Math.max(0, from, last !== null && last < f && last >= from ? last + 1 : 0); g < f; g++) {
        await w.evalJS(`Promise.resolve(renderFrame(${g})).then(() => true)`);
        await w.evalJS('new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))');
      }
      last = f;
      metas[f] = await w.evalJS(`Promise.resolve(renderFrame(${f}))`);
      appendFileSync(`${outDir}/meta-parts.jsonl`, JSON.stringify({ f, m: metas[f] }) + '\n');   // v6: survives an interrupted run
      if (process.env.META_ONLY) continue;                                                        // v6: frame state only, no screenshot
      await w.evalJS('new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))');
      const shot = await w.send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1080, height: 1920, scale: 1 }, captureBeyondViewport: false });
      writeFileSync(`${outDir}/f${String(f).padStart(4, '0')}.png`, Buffer.from(shot.result.data, 'base64'));
    }
    if (w.failed.length) throw new Error('page files that did not load while rendering:\n  ' + w.failed.join('\n  '));
    w.ws.close();
    return metas;
  } finally {   // v6: the throwaway profile goes once Chrome has exited
    const gone = new Promise(r => w.chrome.once('exit', r)); w.chrome.kill(); await Promise.race([gone, sleep(5000)]);
    dropProfile(w.profile);
  }
}
let frames = [];
if (spec === 'all') { const w = await open(99); const n = await w.evalJS('window.frameCount'); w.chrome.kill(); await sleep(500); dropProfile(w.profile); frames = [...Array(n).keys()]; }
else for (const part of spec.split(',')) {
  if (part.includes('-')) { const [a, b] = part.split('-').map(Number); for (let i = a; i <= b; i++) frames.push(i); } else frames.push(+part);
}
const chunks = [...Array(JOBS)].map(() => []);
frames.forEach((f, i) => chunks[Math.floor(i * JOBS / frames.length)].push(f));
const t0 = Date.now();
const res = await Promise.all(chunks.filter(c => c.length).map((c, k) => worker(k, c)));
const meta = Object.assign({}, ...res);
writeFileSync(`${outDir}/meta-${Date.now()}.json`, JSON.stringify(meta));
// v6: merge with the frames already rendered in this folder (a resumed stage renders only the missing frames)
const old = existsSync(`${outDir}/meta.json`) ? JSON.parse(readFileSync(`${outDir}/meta.json`, 'utf8')) : {};
if (existsSync(`${outDir}/meta-parts.jsonl`)) for (const l of readFileSync(`${outDir}/meta-parts.jsonl`, 'utf8').split('\n')) if (l.trim()) { try { const o = JSON.parse(l); old[o.f] = o.m; } catch { } }
writeFileSync(`${outDir}/meta.json`, JSON.stringify(Object.assign(old, meta)));
console.log(`rendered ${frames.length} frames in ${((Date.now() - t0) / 1000).toFixed(1)} s -> ${outDir}`);
