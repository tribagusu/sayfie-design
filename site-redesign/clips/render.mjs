// Renders a scene file (the default export is a pure function of { time, width, height, assets }) to PNG frames.
// node render.mjs <scene.tsx> --out <dir> --width 1920 --height 1080 --duration 4 --fps 30 [--from 0 --to 4] [--asset name=path ...]
//   [--recording <video or picture> --start 0 --dissolve 0.3]: laid on the scene's `const SCREEN = {x,y,w,h,r}`, its tail dissolved into its head so the clip loops.
//   [--cuts 1.5-5.3,5.9-10@1.5 --cut 0.2]: in place of --start, the recording is these source spans (each at its own speed, 1 by default) joined by `cut` seconds of dissolve; they must run duration + dissolve seconds.
//     A span may run past the file's end: the recorder writes no frames while the screen is still, so the last frame is held.
//   [--over <scene.tsx>]: a second scene, drawn above the recording (the tool clips' touch circles), with the same time and size.
import { execFileSync } from "node:child_process";
import { realpathSync } from "node:fs";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { chromium } from "playwright-core";

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const scene = resolve(args[0] ?? "");
const option = (name, fallback) => {
  const at = args.indexOf(`--${name}`);
  return at < 0 ? fallback : args[at + 1];
};
const width = Number(option("width", 1920));
const height = Number(option("height", 1080));
const duration = Number(option("duration", 4));
const fps = Number(option("fps", 30));
const from = Number(option("from", 0));
const to = Number(option("to", duration));
const out = resolve(option("out", join(here, "frames", basename(scene, extname(scene)))));
const over = option("over") ? resolve(option("over")) : null;
const shell =
  process.env.CHROMIUM ??
  "/Users/agent/Library/Caches/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-mac-arm64/chrome-headless-shell";

const assets = {};
for (let at = 0; at < args.length; at += 1) {
  if (args[at] !== "--asset") continue;
  const [name, path] = args[at + 1].split("=");
  const type = extname(path) === ".png" ? "image/png" : "image/jpeg";
  assets[name] = `data:${type};base64,${(await readFile(resolve(path))).toString("base64")}`;
}

const entry = `
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import Graphic from ${JSON.stringify(scene)};
${over ? `import Over from ${JSON.stringify(over)};` : "const Over = null;"}
const root = createRoot(document.getElementById("root"));
const above = Over ? createRoot(document.getElementById("above")) : null;
const frames = (count) => new Promise((done) => {
  const step = (left) => (left ? requestAnimationFrame(() => step(left - 1)) : done());
  step(count);
});
// Like Cardboard, a scene gets each asset as { url, width, height, kind }; the decoded image is kept so an <img> of the url draws at once.
window.__assets = {};
window.__decoded = [];
window.__load = async (sources) => {
  for (const [name, source] of Object.entries(sources)) {
    const image = new Image();
    image.src = source;
    await image.decode();
    window.__decoded.push(image);
    window.__assets[name] = { url: source, width: image.naturalWidth, height: image.naturalHeight, kind: "image" };
  }
};
// A scene draws from its props alone, so one commit and the canvas's next frames show that moment.
window.__face = async (under, over, mix) => {
  const set = async (id, source) => {
    const image = document.getElementById(id);
    if (image.dataset.source === source) return;
    image.dataset.source = source;
    image.src = source;
    await image.decode();
  };
  await set("under", under);
  if (over) await set("over", over);
  document.getElementById("over").style.opacity = String(mix);
};
window.__frame = async (time, settle) => {
  flushSync(() => root.render(createElement(Graphic, { time, width: ${width}, height: ${height}, assets: window.__assets })));
  if (above) flushSync(() => above.render(createElement(Over, { time, width: ${width}, height: ${height}, assets: window.__assets })));
  // An asset <img> the scene just placed is decoded before the frame is taken, never caught empty.
  await Promise.all([...document.querySelectorAll("#root img")].map((image) => image.decode().catch(() => {})));
  await frames(settle);
};
`;
const bundle = await build({
  stdin: { contents: entry, resolveDir: here, loader: "js" },
  bundle: true,
  write: false,
  format: "iife",
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  nodePaths: [join(here, "node_modules")],
  plugins: [
    {
      name: "canvas",
      setup(pack) {
        const fiber = realpathSync(join(here, "node_modules/@react-three/fiber/dist/react-three-fiber.esm.js"));
        pack.onResolve({ filter: /^fiber-real$/ }, () => ({ path: fiber }));
        pack.onResolve({ filter: /^@react-three\/fiber$/ }, () => ({ path: join(here, "canvas.jsx") }));
      },
    },
  ],
  logLevel: "warning",
});

await mkdir(out, { recursive: true });

const recording = option("recording");
const dissolve = Math.round(Number(option("dissolve", 0.3)) * fps);
const total = Math.round(duration * fps);
let screen = null;
let still = null;
if (recording) {
  const found = /const SCREEN = (\{[^}]+\})/.exec(await readFile(scene, "utf8"));
  if (!found) throw new Error("The scene names no SCREEN");
  screen = JSON.parse(found[1]);
  const fit = `scale=${screen.w}:${screen.h}:force_original_aspect_ratio=increase:flags=lanczos,crop=${screen.w}:${screen.h}`;
  await mkdir(join(out, "rec"), { recursive: true });
  if (/\.(png|jpe?g)$/i.test(recording)) {
    still = join(out, "rec", "still.png");
    execFileSync("/opt/homebrew/bin/ffmpeg", ["-loglevel", "error", "-y", "-i", resolve(recording), "-vf", fit, still]);
  } else if (option("cuts")) {
    const cut = Number(option("cut", 0.2));
    const spans = option("cuts").split(",").map((span) => {
      const [range, speed = "1"] = span.split("@");
      const [a, b] = range.split("-").map(Number);
      return { a, b, speed: Number(speed), length: (b - a) / Number(speed) };
    });
    // fps first: the recordings are variable frame rate, and a trim alone would drop the frame still showing at a span's start.
    const parts = [`[0:v]fps=${fps},tpad=stop_mode=clone:stop_duration=5,split=${spans.length}${spans.map((_, i) => `[s${i}]`).join("")}`];
    spans.forEach(({ a, b, speed }, i) => parts.push(`[s${i}]trim=start=${a}:end=${b},setpts=(PTS-STARTPTS)/${speed},fps=${fps},${fit}[c${i}]`));
    let last = "c0";
    let offset = spans[0].length;
    for (let i = 1; i < spans.length; i += 1) {
      offset -= cut;
      parts.push(`[${last}][c${i}]xfade=transition=fade:duration=${cut}:offset=${offset.toFixed(4)}[x${i}]`);
      last = `x${i}`;
      offset += spans[i].length;
    }
    execFileSync("/opt/homebrew/bin/ffmpeg", [
      "-loglevel", "error", "-y", "-i", resolve(recording), "-filter_complex", parts.join(";"), "-map", `[${last}]`,
      "-frames:v", String(total + dissolve), join(out, "rec", "r%05d.png"),
    ]);
    const made = (await readdir(join(out, "rec"))).filter((name) => /^r\d{5}\.png$/.test(name)).length;
    if (made < total + dissolve) throw new Error(`The cuts give ${made} frames, ${total + dissolve} needed`);
  } else {
    execFileSync("/opt/homebrew/bin/ffmpeg", [
      "-loglevel", "error", "-y", "-ss", option("start", "0"), "-i", resolve(recording),
      "-vf", `fps=${fps},${fit}`, "-frames:v", String(total + dissolve), join(out, "rec", "r%05d.png"),
    ]);
  }
}
// ffmpeg numbers its frames from 1.
const shot = (index) => `file://${still ?? join(out, "rec", `r${String(index + 1).padStart(5, "0")}.png`)}`;
const face = screen
  ? `<div id="screen" style="position:absolute;left:${screen.x}px;top:${screen.y}px;width:${screen.w}px;height:${screen.h}px;border-radius:${screen.r}px;overflow:hidden"><img id="under" style="position:absolute;inset:0"><img id="over" style="position:absolute;inset:0;opacity:0"></div>`
  : "";
const page = join(out, "page.html");
await writeFile(
  page,
  `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#000}#root{position:relative;width:${width}px;height:${height}px;overflow:hidden}#stage{position:relative;width:${width}px;height:${height}px;overflow:hidden}</style><div id="stage"><div id="root"></div>${face}${over ? `<div id="above" style="position:absolute;left:0;top:0;width:${width}px;height:${height}px"></div>` : ""}</div><script>${bundle.outputFiles[0].text.replaceAll("</script", "<\\/script")}</script>`,
);

const browser = await chromium.launch({
  executablePath: shell,
  args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"],
});
const tab = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
const problems = [];
tab.on("pageerror", (error) => problems.push(String(error)));
tab.on("console", (message) => {
  if (message.type() === "error") problems.push(message.text());
});
await tab.goto(`file://${page}`);
await tab.evaluate((sources) => window.__load(sources), assets);
// The first frames compile shaders and build the shadow maps; they are drawn and thrown away.
await tab.evaluate(() => window.__frame(0, 12));

const first = Math.round(from * fps);
const last = Math.round(to * fps);
const started = Date.now();
for (let frame = first; frame < last; frame += 1) {
  if (screen) {
    // From `dissolve` frames before the end, the frames that open the clip fade in over the tail, so the last frame leads into the first.
    const into = frame - (total - dissolve);
    const fading = !still && into >= 0;
    await tab.evaluate(([under, over, mix]) => window.__face(under, over, mix), [
      shot(still ? 0 : frame + dissolve),
      fading ? shot(into) : null,
      fading ? (into + 1) / (dissolve + 1) : 0,
    ]);
  }
  await tab.evaluate((time) => window.__frame(time, 3), frame / fps);
  await tab.screenshot({ path: join(out, `f${String(frame).padStart(5, "0")}.png`), clip: { x: 0, y: 0, width, height } });
}
await browser.close();
console.log(`${last - first} frames, ${width}x${height}, ${((Date.now() - started) / 1000).toFixed(1)} s -> ${out}`);
if (problems.length) {
  console.error(`page errors:\n${[...new Set(problems)].join("\n")}`);
  process.exit(1);
}
