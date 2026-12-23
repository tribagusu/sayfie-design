// usage: node fill.mjs <wide|tall> <count>  -> writes fill-<layout>.tsx (next to this script) with the first <count> graphics filled
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const CB = '/Applications/Cardboard.app/Contents/Resources/cli/bin/cardboard';
const [layout, countArg] = process.argv.slice(2);
const count = Number(countArg);
const project = `Sayfie steps ${layout}`;
const printed = execFileSync(CB, ['source', 'print', project], { encoding: 'utf8' });
const trackId = printed.match(/<track id="([^"]+)"/)[1];
const ids = [...printed.matchAll(/<code\s+id="([^"]+)"/g)].map(m => m[1]);
const [W, H] = layout === 'wide' ? [1920, 1080] : [1080, 1920];
const items = [
  ['Listen: sound waves from the phone', 'listen', 0, 4],
  ['Record: record button', 'record', 4, 9],
  ['Add captions: caption plates', 'captions', 9, 13],
  ['Post it: globe with its map and video cards', 'post', 13, 17],
];
// Project media a step's graphic reads from `assets` (the names scene.template.tsx uses; `cb media add` put the files in both projects).
const assetsFor = {
  post: { first: 'take-first.png', hi: 'take-hi.png', name: 'take-name.png', street: 'take-street.png' },
};
const body = items.map(([name, step, s, e], i) => {
  const head = `      <code\n        id="${ids[i]}"\n        name="${name}"\n        start={${s}}\n        end={${e}}\n        in={0}\n        out={${e - s}}\n`;
  if (i >= count) return head + '        pending\n      />';
  const source = readFileSync(join(here, 'scenes', `${step}-${layout}.tsx`), 'utf8');
  const assets = assetsFor[step] ? `assets: ${JSON.stringify(assetsFor[step])}, ` : '';
  return head + `        codeComposition={{ width: ${W}, height: ${H}, ${assets}source: ${JSON.stringify(source)} }}\n      />`;
}).join('\n');
writeFileSync(join(here, `fill-${layout}.tsx`), `export default (\n  <timeline aspect="${layout === 'wide' ? '16:9' : '9:16'}">\n    <track id="${trackId}" kind="video" name="Steps">\n${body}\n    </track>\n  </timeline>\n);\n`);
console.log(project, 'ids', ids.length, 'filled', count);
