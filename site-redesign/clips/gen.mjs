// Writes scenes/<step>-<layout>.tsx from scene.template.tsx. Run: node gen.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { feature } from 'topojson-client';

const here = dirname(fileURLToPath(import.meta.url));
const template = readFileSync(join(here, 'scene.template.tsx'), 'utf8');
mkdirSync(join(here, 'scenes'), { recursive: true });

// Screen aspect of the app's own screen captures (1206 x 2622).
const ASPECT = 1206 / 2622;
const layouts = {
  // Body 506 px wide, top edge at y 193.
  wide: { W: 1920, H: 1080, screenW: 472, bezel: 17, top: 193 },
  // Body 664 px wide (663 asked; 664 keeps the screen on whole pixels), top edge at y 500.
  tall: { W: 1080, H: 1920, screenW: 620, bezel: 22, top: 500 },
};
const PAD = 216;
const screenFor = l => ({
  x: (l.W - l.screenW) / 2,
  y: l.top + l.bezel,
  w: l.screenW,
  h: Math.round(l.screenW / ASPECT),
  r: Math.round(l.screenW * 0.14),
});

// Template parts only Post it carries: whole lines between `//post{` and `//}post`, and inline `/*post{*/ ... /*}post*/`.
// Post it keeps what is inside and drops the markers; every other step drops both, so its scene stays as it was.
const onlyFor = (src, keep) =>
  src
    .replace(/^[ \t]*\/\/post\{\n([\s\S]*?)^[ \t]*\/\/\}post\n/gm, keep ? '$1' : '')
    .replace(/\/\*post\{\*\/([\s\S]*?)\/\*\}post\*\//g, keep ? '$1' : '');

// Post it's land: Natural Earth 1:110m (public domain) from world-atlas, drawn here into an equirectangular mask the scene carries, so a render
// fetches nothing. Rows run south to north (a DataTexture's first row is the bottom); each is run-length coded as a coverage letter, A (sea) to
// P (land), and a count. Rings are unwrapped across the antimeridian and drawn a turn left and right too; a ring around a pole is closed over it.
const LAND_W = 2048;
const LAND_H = 1024;
const landMask = () => {
  const topo = createRequire(import.meta.url)('world-atlas/land-110m.json');
  const polys = [];
  for (const f of feature(topo, topo.objects.land).features) {
    for (const poly of f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates) {
      polys.push(
        poly.map(ring => {
          let shift = 0;
          let prev = null;
          const pts = ring.map(([lon0, lat]) => {
            if (prev !== null && Math.abs(lon0 + shift - prev) > 180) shift += prev > lon0 + shift ? 360 : -360;
            prev = lon0 + shift;
            return [prev, lat];
          });
          if (Math.abs(pts[pts.length - 1][0] - pts[0][0]) > 300) {
            const pole = pts.reduce((a, q) => a + q[1], 0) < 0 ? -90 : 90;
            pts.push([pts[pts.length - 1][0], pole], [pts[0][0], pole]);
          }
          return pts;
        }),
      );
    }
  }
  const SS = 4;
  const rows = [];
  for (let r = 0; r < LAND_H; r += 1) {
    const cov = new Float64Array(LAND_W);
    for (let s = 0; s < SS; s += 1) {
      const lat = -90 + ((r + (s + 0.5) / SS) * 180) / LAND_H;
      const spans = [];
      for (const poly of polys) {
        for (const turn of [-360, 0, 360]) {
          const xs = [];
          for (const ring of poly) {
            for (let i = 0; i < ring.length; i += 1) {
              const [x0, y0] = ring[i];
              const [x1, y1] = ring[(i + 1) % ring.length];
              if (y0 > lat !== y1 > lat) xs.push(x0 + ((lat - y0) / (y1 - y0)) * (x1 - x0) + turn);
            }
          }
          xs.sort((a, b) => a - b);
          for (let i = 0; i + 1 < xs.length; i += 2) spans.push([xs[i], xs[i + 1]]);
        }
      }
      spans.sort((a, b) => a[0] - b[0]);
      const merged = [];
      for (const sp of spans) {
        const last = merged[merged.length - 1];
        if (last && sp[0] <= last[1]) last[1] = Math.max(last[1], sp[1]);
        else merged.push([...sp]);
      }
      for (const [a, b] of merged) {
        const u0 = Math.max(0, ((a + 180) / 360) * LAND_W);
        const u1 = Math.min(LAND_W, ((b + 180) / 360) * LAND_W);
        for (let x = Math.floor(u0); x < u1; x += 1) cov[x] += (Math.min(x + 1, u1) - Math.max(x, u0)) / SS;
      }
    }
    let row = '';
    let run = 0;
    let level = -1;
    for (let x = 0; x <= LAND_W; x += 1) {
      const v = x < LAND_W ? Math.round(Math.min(1, cov[x]) * 15) : -2;
      if (v === level) run += 1;
      else {
        if (run) row += String.fromCharCode(65 + level) + run;
        level = v;
        run = 1;
      }
    }
    rows.push(row);
  }
  return rows;
};
const land = landMask();

const shadow = { shadowColor: '#6b3f06', shadowOpacity: 0.34 };

// Object positions are frame pixels (x, y) at depth z (world units, the phone is 1 unit wide).
const steps = {
  listen: {
    duration: 4,
    wide: [
      { kind: 'waves', x: 700, y: 330, z: 0.12, theta: 165, arc: 44, r0: 0.18, r1: 0.6, tube: 0.026, ry: -0.35, ph: 0 },
      { kind: 'waves', x: 1220, y: 330, z: 0.12, theta: 15, arc: 44, r0: 0.18, r1: 0.6, tube: 0.026, ry: 0.35, ph: 0.5 },
    ],
    tall: [
      { kind: 'waves', x: 214, y: 690, z: 0.12, theta: 180, arc: 64, r0: 0.16, r1: 0.6, tube: 0.024, ry: -0.35, ph: 0 },
      { kind: 'waves', x: 866, y: 690, z: 0.12, theta: 0, arc: 64, r0: 0.16, r1: 0.6, tube: 0.024, ry: 0.35, ph: 0.5 },
    ],
  },
  record: {
    duration: 5,
    // The record button alone; in tall it fits the 208 px beside the phone, which the page's drawn phone does not cover.
    wide: [{ kind: 'recbtn', x: 330, y: 794, z: 0.25, s: 1.0, rx: -0.15, ry: 0.35, ph: 0.1 }],
    tall: [{ kind: 'recbtn', x: 104, y: 960, z: 0.25, s: 0.56, rx: -0.15, ry: 0.35, ph: 0.1 }],
  },
  captions: {
    duration: 4,
    wide: [
      { kind: 'plate', x: 450, y: 290, z: 0.3, w: 0.8, h: 0.17, chips: [3, 5, 2, 4], ph: 0.0, ry: 0.32 },
      { kind: 'plate', x: 1470, y: 800, z: 0.2, w: 0.72, h: 0.16, chips: [2, 6, 3], dark: true, ph: 0.45, ry: -0.34 },
    ],
    tall: [
      { kind: 'plate', x: 104, y: 720, z: 0.3, w: 0.25, h: 0.11, chips: [3, 4], ph: 0.0, ry: 0.32 },
      { kind: 'plate', x: 976, y: 1560, z: 0.2, w: 0.25, h: 0.11, chips: [4, 3], dark: true, ph: 0.45, ry: -0.32 },
    ],
  },
  post: {
    duration: 4,
    wide: {
      globe: { x: 960, y: 540, d: 760 },
      cards: [
        { x: 430, y: 255, z: 0.35, w: 0.26, t0: 0.5, bend: 0.1, ph: 0.1 },
        { x: 1500, y: 265, z: 0.2, w: 0.24, t0: 1.1, bend: -0.1, ph: 0.4 },
        { x: 1480, y: 830, z: 0.45, w: 0.26, t0: 1.7, bend: 0.1, ph: 0.7 },
        { x: 420, y: 835, z: 0.15, w: 0.24, t0: 2.3, bend: -0.1, ph: 0.2 },
      ],
    },
    tall: {
      globe: { x: 540, y: 1030, d: 900 },
      cards: [
        { x: 100, y: 600, z: 0.35, w: 0.24, t0: 0.5, bend: 0.1, ph: 0.1 },
        { x: 990, y: 640, z: 0.2, w: 0.22, t0: 1.1, bend: -0.1, ph: 0.4 },
        { x: 960, y: 1600, z: 0.45, w: 0.26, t0: 1.7, bend: 0.1, ph: 0.7 },
        { x: 120, y: 1560, z: 0.15, w: 0.24, t0: 2.3, bend: -0.1, ph: 0.2 },
        { x: 540, y: 1800, z: 0.5, w: 0.22, t0: 2.9, bend: 0.12, ph: 0.55 },
      ],
    },
  },
};

for (const [step, def] of Object.entries(steps)) {
  for (const [name, l] of Object.entries(layouts)) {
    const isPost = step === 'post';
    const screen = isPost ? null : screenFor(l);
    const cfg = {
      step,
      layout: name,
      duration: def.duration,
      ppm: l.screenW + 2 * l.bezel,
      bezel: l.bezel,
      phone: !isPost,
      ...shadow,
      objs: isPost ? [] : def[name],
      globe: isPost ? { ...def[name].globe, land, landW: LAND_W, landH: LAND_H } : null,
      cards: isPost ? def[name].cards : [],
    };
    const src = onlyFor(template, isPost)
      .replace('__CFG__', JSON.stringify(cfg))
      .replace('__SCREEN__', JSON.stringify(screen));
    writeFileSync(join(here, 'scenes', `${step}-${name}.tsx`), src);
    console.log(step, name, 'screen', JSON.stringify(screen));
    if (name !== 'tall') continue;
    // The site's tall files: the same scene in a frame PAD wider on each side (1512 x 1920), so no object is cut by the frame where a stage is wider than 1080 scene pixels.
    const over = o => (o ? { ...o, x: o.x + PAD } : o);
    const wider = { ...cfg, objs: cfg.objs.map(over), globe: over(cfg.globe), cards: cfg.cards.map(over) };
    const padded = onlyFor(template, isPost)
      .replace('__CFG__', JSON.stringify(wider))
      .replace('__SCREEN__', JSON.stringify(over(screen)));
    writeFileSync(join(here, 'scenes', `${step}-tallx.tsx`), padded);
  }
}
