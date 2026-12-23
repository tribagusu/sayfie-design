// Makes a stage's still: a lossless WebP master, with the marketing site's own sharp. node still.mjs <frame.png> <out.webp> <wide|tall>
import { createRequire } from "node:module";

const site = new URL("../../../repo/sayfie-dev-progress/sayfie-marketing/package.json", import.meta.url);
const sharp = createRequire(site)("sharp");
const [from, to, layout] = process.argv.slice(2);
const frame = sharp(from);
// The wide stage shows the frame's middle band, as encode.sh crops the clip.
if (layout === "wide") frame.extract({ left: 0, top: 129, width: 1920, height: 822 });
await frame.webp({ lossless: true, effort: 6 }).toFile(to);
