// Writes build/screens2.js: the three app screens test 02 puts in his phone, from the onboarding mockup's own drawing code
// (mockup/app.mjs, a copy of design/onboarding-video/mockup):
//   show      page 1, Making: the Record screen, ready (script box under the camera, the red record button)
//   practise  page 2, Practise: Listen, full page, playing, "I feel a little nervous, and that is okay." current, "nervous" lit
//   share     page 3, Share: the Edit page with captions on the video ("nervous" lit), a track in the Music lane, and the
//             top-right button drawn as "Share" (the onboarding video's own label; the built app says Export)
// The flat character is replaced by Rafie's own picture (build/t02-preview*.png, rendered by build2.sh from the same puppet).
// usage: node src/screen2.mjs
import fs from 'fs'; import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const A = await import('./mockup/app.mjs');
const fix = h => h.replaceAll('url(assets/symbols/', 'url(mockup/assets/symbols/');
const SCREENS = {
  show: A.record({ state: 'ready', previewHtml: `<img class="abs" src="build/t02-preview.png" style="left:0;top:0;width:414px;height:896px;object-fit:cover">` }),
  practise: A.listen({ full: true, current: 2, word: 4 }),
  share: A.edit({ lanes: true, music: true, captionsWord: 4, topLabel: 'Share', pic: 'build/t02-preview-talk.png' }),
};
fs.mkdirSync(path.join(HERE, 'build'), { recursive: true });
fs.writeFileSync(path.join(HERE, 'build/screens2.js'), 'window.SCREENS = ' + JSON.stringify(Object.fromEntries(Object.entries(SCREENS).map(([k, v]) => [k, fix(v)]))) + ';\n');
console.log('build/screens2.js', Object.keys(SCREENS).join(', '));
