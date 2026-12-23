// usage: node fill-tools.mjs place      -> writes fill-tools.tsx with every item of every tool as a `pending` placeholder (no ids: the apply adds them)
//        node fill-tools.mjs <count>    -> writes fill-tools.tsx with the first <count> items filled and the rest still pending (ids read from the project)
// Then: cardboard source apply "Sayfie tool clips" fill-tools.tsx. One item filled per save, as the Cardboard skill asks.
// The project mirrors the clips render.mjs makes, tool after tool on one timeline: each tool's <code> scene on "Tools", its recording cut into
// <clip>s on the screen tracks above it (a later cut on a higher track, fading in over the one below), the loop head fading in at the end,
// and its touch circles as a second <code> on "Taps", on top. Times come from scenes/tools.json, which gen-tools.mjs writes:
// timeline time t of a tool shows the joined cuts at t + loop, as the renders do.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const CB = '/Applications/Cardboard.app/Contents/Resources/cli/bin/cardboard';
const project = 'Sayfie tool clips';
const mode = process.argv[2];
const tools = JSON.parse(readFileSync(join(here, 'scenes/tools.json'), 'utf8'));

// The phone screen of gen-tools.mjs (524 x 1139 at 278, 97 in 1080 x 1350) as a transform from the frame centre; scale 1 is the recording fitted inside the frame.
const SCREEN = JSON.parse(/const SCREEN = (\{[^}]+\})/.exec(readFileSync(join(here, 'scenes/tool-listen.tsx'), 'utf8'))[1]);
const screen = {
  transform: { x: SCREEN.x + SCREEN.w / 2 - 540, y: SCREEN.y + SCREEN.h / 2 - 675, scale: SCREEN.w / (1206 * Math.min(1080 / 1206, 1350 / 2622)), rotation: 0 },
  borderRadius: SCREEN.r,
};
const fadeIn = d => [{ property: 'opacity', keyframes: [{ time: 0, value: 0 }, { time: d, value: 1 }] }];
const r4 = v => Math.round(v * 1e4) / 1e4;
const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'];
const title = slug => slug.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');

// render.mjs holds a recording's last frame when a cut runs past its end; Cardboard rejects a clip that reads past its media, so the clip stops at
// the end and a still of the last frame (stills/<recording>-last.png in the scratchpad, made with ffmpeg -sseof) holds the rest.
const STILLS = '/private/tmp/claude-501/s/511114750353/scratchpad/cb/stills';
const durations = {};
const mediaDuration = src => (durations[src] ??= Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], { encoding: 'utf8' })));

const items = [];
const holds = [];
let T = 0;
for (const [slug, m] of Object.entries(tools)) {
  const D = m.duration;
  const name = title(slug);
  items.push({ kind: 'code', track: 'Tools', name: `${name}: objects`, start: T, end: T + D, scene: `tool-${slug}` });
  m.spans.forEach((s, i) => {
    // The span's place on the tool's own clock, cut to the tool's length (the first starts `loop` seconds before its frame 0).
    const from = Math.max(0, s.off - m.loop);
    const to = Math.min(D, s.off + s.length - m.loop);
    const inPoint = s.a + (from - (s.off - m.loop)) * s.speed;
    const end = mediaDuration(m.recording);
    const playsTo = Math.min(to, from + (end - inPoint) / s.speed);
    const track = `Screen: ${ORD[i]} cut`;
    const label = `${name} screen: ${s.a}-${s.b} s${s.speed !== 1 ? ` at ${s.speed}x` : ''}`;
    items.push({ kind: 'clip', track, name: label, src: m.recording, start: T + from, end: T + playsTo, in: inPoint, speed: s.speed, fade: i > 0 ? m.cut : 0 });
    if (to - playsTo > 0.001) {
      const still = join(STILLS, `${m.recording.split('/').pop().replace(/\.mov$/, '')}-last.png`);
      holds.push({ kind: 'image', track, name: `${label}, last frame held`, src: still, start: T + playsTo, end: T + to });
    }
  });
  const s0 = m.spans[0];
  items.push({
    kind: 'clip',
    track: 'Screen: loop head',
    name: `${name} screen: loop head`,
    src: m.recording,
    start: T + D - m.loop,
    end: T + D,
    in: s0.a,
    speed: s0.speed,
    fade: m.loop,
  });
  if (m.touches.length) items.push({ kind: 'code', track: 'Taps', name: `${name}: touch circles`, start: T, end: T + D, scene: `tool-${slug}-taps` });
  T += D;
}
// The held stills come last, so a fill count that covers every other item leaves them to be placed and filled one by one.
items.push(...holds);

let trackIds = {};
let itemIds = {};
if (mode !== 'place') {
  const printed = execFileSync(CB, ['source', 'print', project], { encoding: 'utf8', maxBuffer: 1 << 28 });
  trackIds = Object.fromEntries([...printed.matchAll(/<track id="([^"]+)" kind="video" name="([^"]+)"/g)].map(m => [m[2], m[1]]));
  itemIds = Object.fromEntries([...printed.matchAll(/<(?:code|clip|image)\s+id="([^"]+)"\s+name="([^"]+)"/g)].map(m => [m[2], m[1]]));
} else {
  // The tracks that are already there keep their ids, so the apply moves nothing it need not.
  const printed = execFileSync(CB, ['source', 'print', project], { encoding: 'utf8', maxBuffer: 1 << 28 });
  trackIds = Object.fromEntries([...printed.matchAll(/<track id="([^"]+)" kind="video" name="([^"]+)"/g)].map(m => [m[2], m[1]]));
}
const count = mode === 'place' ? 0 : Number(mode);

const element = (item, i) => {
  const id = itemIds[item.name];
  // An item the project does not have yet is placed as a placeholder first, and filled by a later save.
  if (mode !== 'place' && !id && item.kind !== 'image') throw new Error(`No item named ${item.name}`);
  const head = `      <${item.kind}\n${id ? `        id="${id}"\n` : ''}        name="${item.name}"\n        start={${r4(item.start)}}\n        end={${r4(item.end)}}\n`;
  if (i >= count || !id) return `${head}        pending\n      />`;
  if (item.kind === 'image') {
    return `${head}        src="${item.src}"\n        transform={${JSON.stringify(screen.transform)}}\n        borderRadius={${screen.borderRadius}}\n      />`;
  }
  if (item.kind === 'code') {
    const source = readFileSync(join(here, 'scenes', `${item.scene}.tsx`), 'utf8');
    return `${head}        in={0}\n        out={${r4(item.end - item.start)}}\n        codeComposition={{ width: 1080, height: 1350, source: ${JSON.stringify(source)} }}\n      />`;
  }
  const extra = [
    `        src="${item.src}"`,
    `        in={${r4(item.in)}}`,
    `        out={${r4(item.in + (item.end - item.start) * item.speed)}}`,
    item.speed !== 1 ? `        playbackSpeed={${item.speed}}` : null,
    `        muted`,
    `        autoReframe={false}`,
    `        transform={${JSON.stringify(screen.transform)}}`,
    `        borderRadius={${screen.borderRadius}}`,
    item.fade ? `        keyframeTracks={${JSON.stringify(fadeIn(item.fade))}}` : null,
  ].filter(Boolean);
  return `${head}${extra.join('\n')}\n      />`;
};

const cuts = Math.max(...Object.values(tools).map(m => m.spans.length));
const order = ['Taps', 'Screen: loop head', ...ORD.slice(0, cuts).reverse().map(o => `Screen: ${o} cut`), 'Tools'];
const tracks = order.map(name => {
  const body = items.map((item, i) => (item.track === name ? element(item, i) : null)).filter(Boolean).join('\n');
  return `    <track${trackIds[name] ? ` id="${trackIds[name]}"` : ''} kind="video" name="${name}">\n${body}\n    </track>`;
});
writeFileSync(join(here, 'fill-tools.tsx'), `export default (\n  <timeline aspect="4:5">\n${tracks.join('\n')}\n  </timeline>\n);\n`);
console.log(project, mode === 'place' ? 'placed' : 'filled', Math.min(count, items.length), 'of', items.length, 'items,', r4(T), 's');
