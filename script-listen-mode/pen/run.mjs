// Runs execute() snippets against script-listen-mode.pen through `pen interactive` (headless), saves, and prints the output.
// Usage: node pen/run.mjs [--nosave] snippet.js [snippet2.js ...]   (each file is one execute call)
import fs from 'fs'; import path from 'path'; import { spawnSync } from 'child_process';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const PEN = path.resolve(HERE, '../script-listen-mode.pen');
const args = process.argv.slice(2); const nosave = args.includes('--nosave');
const lines = args.filter(a => !a.startsWith('--')).map(f => `execute({ input: ${JSON.stringify(fs.readFileSync(f, 'utf8'))} })`);
if (!nosave) lines.push('save()'); lines.push('exit()');
const r = spawnSync('pen', ['interactive', '--in', PEN, '--out', PEN], { input: lines.join('\n') + '\n', encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, cwd: path.dirname(PEN) });
const out = (r.stdout + r.stderr).replace(/\x1b\[[0-9;]*[A-Za-z]/g, '');
let k = 0; const SHOT = '/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/9da32de1-5d4c-4b46-ba05-47e7d9d88678/scratchpad/shots';
fs.mkdirSync(SHOT, { recursive: true });
const out2 = out.replace(/"nodeId": "([^"]+)",\s*"image": "([A-Za-z0-9+\/=]+)"/g, (m, id, b) => { const f = path.join(SHOT, id + '-' + (k++) + '.png'); fs.writeFileSync(f, Buffer.from(b, 'base64')); return '"nodeId": "' + id + '", "image": "' + f + '"'; });
process.stdout.write(out2.split('\n').filter(l => !/Update available|npm i -g|^\s*[╭╰│]/.test(l)).join('\n'));
