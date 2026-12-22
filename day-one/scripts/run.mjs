// usage: node run.mjs <pen file> <libfile[,libfile...]|-> <snippet files... | @wait:N>
// pen.dev CLI, headless: each snippet runs as one execute() with the libraries prepended; long lines, the created-node lists and the x/y-in-flexbox notes are dropped from the log.
import fs from 'fs'; import {spawn} from 'child_process';
const [pen, lib, ...files] = process.argv.slice(2);
const libsrc = lib === '-' ? '' : lib.split(',').map(f=>fs.readFileSync(f,'utf8')).join('\n');
const args = ['interactive','--out',pen]; if (fs.existsSync(pen)) args.splice(1,0,'--in',pen);
const p = spawn('pen', args, {cwd: process.cwd()});
let out=''; p.stdout.on('data',d=>out+=d); p.stderr.on('data',d=>out+=d);
const sleep = ms => new Promise(r=>setTimeout(r,ms));
for (const f of files) {
  if (f.startsWith('@wait:')) { await sleep(+f.slice(6)*1000); continue; }
  p.stdin.write('execute({ input: ' + JSON.stringify(libsrc + '\n' + fs.readFileSync(f,'utf8')) + ' })\n');
}
p.stdin.write('save()\n');
p.stdin.write('exit()\n');
await new Promise(r=>p.on('close',r));
console.log(out.replace(/\x1b\[[0-9;]*m/g,'').split('\n').filter(l=>!/^\s*[│╭╰]/.test(l)&&l.length<600&&!/^"[^"]*": "[A-Za-z0-9]+"/.test(l)&&!/are ignored on node/.test(l)).join('\n'));
