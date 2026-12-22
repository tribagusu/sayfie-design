// Writes build/screen.js: the Sayfie Record screen (ready state: script box under the camera, the red record button,
// the tool row) from the onboarding mockup's own drawing code (mockup/app.mjs, a copy of design/onboarding-video/mockup).
// The only change from the onboarding mockup: the camera preview is Rafie's own face (build/preview.png, rendered from
// the same puppet by build.sh) instead of the flat illustrated man, so the picture stays in one style.
// usage: node src/screen.mjs
import fs from 'fs'; import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const A = await import('./mockup/app.mjs');
const previewHtml = `<img class="abs" src="build/preview.png" style="left:0;top:0;width:414px;height:896px;object-fit:cover">`;
let html = A.record({ state: 'ready', previewHtml, bare: false });
// symbol masks are written relative to the mockup folder; the stage page lives one level up
html = html.replaceAll('url(assets/symbols/', 'url(mockup/assets/symbols/');
fs.mkdirSync(path.join(HERE, 'build'), { recursive: true });
fs.writeFileSync(path.join(HERE, 'build/screen.js'), 'window.SCREEN_HTML = ' + JSON.stringify(html) + ';\n');
console.log('build/screen.js', html.length, 'chars');
