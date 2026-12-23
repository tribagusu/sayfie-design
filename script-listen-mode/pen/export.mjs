// Exports every screen on page "12 Script and Listen mode" (names starting with a digit) to ../exports/<name>.png at 2x, through pen's Export.
// Usage: node pen/export.mjs [outDir] [scale] [name-prefix ...]
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const out = path.resolve(process.argv[2] || path.join(HERE, '../exports')); const scale = Number(process.argv[3] || 2); const only = process.argv.slice(4);
const tmp = path.join(out, '.tmp'); fs.mkdirSync(tmp, { recursive: true });
const snip = path.join(HERE, '.export.js');
fs.writeFileSync(snip, `const ids=[];Get("Z56u0",(n,c)=>{if(c.depth===1){c.skipChildren();if(/^[0-9]/.test(n.name)&&(${JSON.stringify(only)}.length===0||${JSON.stringify(only)}.some(p=>n.name.startsWith(p)))){ids.push(n.id);Print("MAP",n.id,n.name)}}});Export(ids,"png",${JSON.stringify(tmp)},{scale:${scale}});`);
const res = execFileSync('node', [path.join(HERE, 'run.mjs'), '--nosave', snip], { encoding: 'utf8', maxBuffer: 64e6 });
for (const m of res.matchAll(/MAP (\S+) (\S+)/g)) { const src = path.join(tmp, m[1] + '.png'); if (fs.existsSync(src)) { fs.renameSync(src, path.join(out, m[2] + '.png')); console.log('exported', m[2]); } else console.log('MISSING', m[2]); }
fs.rmSync(tmp, { recursive: true, force: true }); fs.rmSync(snip);
const errs = res.split('\n').filter(l => /ERROR|sharp|protobuf/i.test(l)); if (errs.length) console.log(errs.join('\n'));
