// Writes html/13-launcher-icon.html and renders ../exports/13-launcher-icon.png with headless Chrome at 2x.
// The face paths are read at run time from the iOS icon's layer SVGs, never retyped.
// Run: node /Users/agent/biz/sayfie/design/android-slice-1/mockup/launcher-icon.mjs
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../exports'); const HTML = path.join(HERE, 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const IOS = '/Users/agent/biz/sayfie/repo/sayfie-dev-progress/sayfie-app/Sayfie/sayfie.icon/Assets';

const pathOf = (f) => fs.readFileSync(path.join(IOS, f), 'utf8').match(/ d="([^"]+)"/)[1];
const EYES = pathOf('sayfie-icon-layer-eyes.svg');
const MOUTH = pathOf('sayfie-icon-layer-mouth.svg');
const TONGUE = pathOf('sayfie-icon-layer-tongue.svg');
const CATCH = [...fs.readFileSync(path.join(IOS, 'sayfie-icon-layer-catchlights.svg'), 'utf8').matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)]
  .map(([, cx, cy, r]) => [+cx, +cy, +r]);
const circlePath = ([cx, cy, r]) => `M${+(cx - r).toFixed(2)} ${cy}a${r} ${r} 0 1 0 ${+(2 * r).toFixed(2)} 0a${r} ${r} 0 1 0 ${-(2 * r).toFixed(2)} 0Z`;
const CATCH_D = CATCH.map(circlePath).join('');

// The one transform for all four layers: the iOS 1024 canvas onto the 72 dp visible square, centred.
const S = 72 / 1024, TX = 18;
const G = (inner) => `<g transform="translate(${TX} ${TX}) scale(${S})">${inner}</g>`;

const SAFFRON = '#F0B449', INK = '#1a1300', IOS_DARK = '#1D1910';
const fullFace = (o = {}) => G(`<path fill="${o.mouth ?? INK}" d="${MOUTH}"/><path fill="${o.tongue ?? SAFFRON}" d="${TONGUE}"/><path fill="${o.eyes ?? INK}" d="${EYES}"/>${CATCH.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.catch ?? '#fff'}"/>`).join('')}`);
const monoFace = (fill) => G(`<path fill="${fill}" fill-rule="evenodd" d="${MOUTH}${TONGUE}"/><path fill="${fill}" fill-rule="evenodd" d="${EYES}${CATCH_D}"/>`);

// Launcher masks on the 108 dp canvas: each fills the 72 dp visible square.
function superellipse(n, a = 36, c = 54) {
  const pts = [];
  for (let i = 0; i < 240; i++) {
    const t = (i / 240) * Math.PI * 2, ct = Math.cos(t), st = Math.sin(t);
    pts.push([c + a * Math.sign(ct) * Math.abs(ct) ** (2 / n), c + a * Math.sign(st) * Math.abs(st) ** (2 / n)]);
  }
  return 'M' + pts.map(p => p.map(v => v.toFixed(3)).join(' ')).join('L') + 'Z';
}
const MASKS = {
  circle: '<circle cx="54" cy="54" r="36"/>',
  squircle: `<path d="${superellipse(4.5)}"/>`,
  rounded: '<rect x="18" y="18" width="72" height="72" rx="12"/>',
};
let uid = 0;
// A masked icon as a launcher shows it: only the 72 dp visible square, clipped to the mask.
function masked(mask, bg, face, px) {
  const id = 'm' + (uid++);
  return `<svg width="${px}" height="${px}" viewBox="18 18 72 72"><defs><clipPath id="${id}">${MASKS[mask]}</clipPath></defs><g clip-path="url(#${id})"><rect x="0" y="0" width="108" height="108" fill="${bg}"/>${face}</g></svg>`;
}
const CHECK = `<pattern id="chk" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#2a2a2a"/><rect width="3" height="3" fill="#3a3a3a"/><rect x="3" y="3" width="3" height="3" fill="#3a3a3a"/></pattern>`;
const CHECK_L = `<pattern id="chkl" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#e8e8e8"/><rect width="3" height="3" fill="#ffffff"/><rect x="3" y="3" width="3" height="3" fill="#ffffff"/></pattern>`;
const guides = (strong) => `<rect x="18" y="18" width="72" height="72" fill="none" stroke="${strong}" stroke-width="0.5" stroke-dasharray="2 1.5"/>
  <circle cx="54" cy="54" r="33" fill="none" stroke="#43A213" stroke-width="0.6" stroke-dasharray="2 1.5"/>
  <circle cx="54" cy="54" r="27.44" fill="none" stroke="#E1573A" stroke-width="0.4"/>
  <rect x="0.25" y="0.25" width="107.5" height="107.5" fill="none" stroke="${strong}" stroke-width="0.5"/>`;
// A whole 108 dp layer, unmasked, with the safe-zone guides.
function canvas(px, under, face, guideColor = 'rgba(255,255,255,.55)', light = false) {
  return `<svg width="${px}" height="${px}" viewBox="0 0 108 108"><defs>${CHECK}${CHECK_L}</defs>${under ?? `<rect width="108" height="108" fill="url(#${light ? 'chkl' : 'chk'})"/>`}${face}${guides(guideColor)}</svg>`;
}

// Splash: a 412 x 915 dp phone at scale k. Platform geometry: with an icon background the icon box is 240 dp and the disc 160 dp; without, 288 dp and 192 dp.
function splash(k, kind) {
  const W = 412 * k, H = 915 * k;
  let icon;
  if (kind === 'disc' || kind === 'bare') {
    const box = 240 * k;
    const disc = kind === 'disc' ? `<circle cx="54" cy="54" r="36" fill="${SAFFRON}"/>` : '';
    // 108 dp drawable scaled into the 240 dp box: the 160 dp disc is the drawable's 72 dp circle.
    icon = `<svg width="${box}" height="${box}" viewBox="0 0 108 108">${disc}${fullFace()}</svg>`;
  } else {
    const box = 288 * k;
    icon = `<svg width="${box}" height="${box}" viewBox="0 0 108 108">${fullFace({ eyes: SAFFRON, mouth: SAFFRON, tongue: '#000000' })}</svg>`;
  }
  return `<div class="lt-phone" style="width:${W}px;height:${H}px"><div class="lt-pstatus"><span>9:41</span></div>${icon}</div>`;
}

const ty = (fam, w, size, color = 'var(--camText)') => `font-family:${fam === 'd' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'"};font-weight:${w};font-size:${size}px;line-height:1.3;color:${color};`;
const H2 = (s) => `<div style="${ty('d', 700, 20)};margin:28px 0 4px">${s}</div>`;
const NOTE = (s) => `<div style="${ty('u', 500, 13, 'var(--camText2)')};max-width:1080px;margin-bottom:14px">${s}</div>`;
const tile = (inner, label, sub = '') => `<div class="lt-tile"><div class="lt-art">${inner}</div><div style="${ty('u', 700, 13)};margin-top:8px">${label}</div>${sub ? `<div style="${ty('u', 500, 12, 'var(--camText2)')};margin-top:2px">${sub}</div>` : ''}</div>`;

const BG = `<rect width="108" height="108" fill="${SAFFRON}"/>`;
const LIGHT = { bg: '#D6E3FF', fg: '#1B3A6B', home: 'linear-gradient(160deg,#F3F5FB,#DCE4F5)', text: '#1B1B1F' };
const DARK = { bg: '#2E3138', fg: '#ABC7FF', home: 'linear-gradient(160deg,#1B1D24,#0E0F13)', text: '#E3E2E6' };
const home = (p, themed) => `<div class="lt-home" style="background:${p.home}">${['circle', 'circle', 'circle', 'circle'].map((m, i) => `<div class="lt-app">${i === 1
  ? (themed ? masked('circle', p.bg, monoFace(p.fg), 56) : masked('circle', SAFFRON, fullFace(), 56))
  : `<svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="28" fill="${themed ? p.bg : ['#4F7BE8', '', '#36A15A', '#E8734F'][i]}"/><circle cx="28" cy="28" r="10" fill="${themed ? p.fg : 'rgba(255,255,255,.9)'}"/></svg>`}<span style="${ty('u', 600, 12, p.text)}">${i === 1 ? 'Sayfie' : ['Camera', '', 'Files', 'Photos'][i]}</span></div>`).join('')}</div>`;

const body = `<div class="lt-board">
  <div style="${ty('d', 700, 28)}">Launcher icon and splash icon</div>
  <div style="${ty('u', 500, 14, 'var(--camText2)')};margin-top:4px">Adaptive icon from the iOS layers, unchanged paths. One transform for all layers: scale 72/1024 = 0.0703125 dp per unit, then translate 18 dp, 18 dp.</div>

  ${H2('1. The layers on the 108 dp canvas')}
  ${NOTE('Dashed white: the 72 dp visible square. Dashed green: the 66 dp safe circle. Solid red: the face\'s farthest point, 27.4 dp from the centre (390.2 iOS units), so 5.6 dp inside the safe circle on every side.')}
  <div class="lt-row">
    ${tile(canvas(216, BG, ''), 'Background', 'one colour, #F0B449')}
    ${tile(canvas(216, null, fullFace()), 'Foreground', 'mouth, tongue, eyes, catchlights')}
    ${tile(canvas(216, BG, fullFace(), 'rgba(0,0,0,.55)'), 'Background + foreground', 'face 33.8 x 49.5 dp')}
    ${tile(canvas(216, null, monoFace('#1a1300'), 'rgba(0,0,0,.55)', true), 'Monochrome', 'tongue and catchlights are holes; alpha only')}
  </div>

  ${H2('2. Launcher masks')}
  ${NOTE('Each launcher clips the 72 dp visible square to its own shape. The face sits at the iOS proportion in all three, and nothing is cut in any of them.')}
  <div class="lt-row">
    ${tile(masked('circle', SAFFRON, fullFace(), 160), 'Circle', 'Pixel')}
    ${tile(masked('squircle', SAFFRON, fullFace(), 160), 'Squircle')}
    ${tile(masked('rounded', SAFFRON, fullFace(), 160), 'Rounded square', 'Samsung One UI')}
    ${tile(`<svg width="160" height="160" viewBox="0 0 1024 1024"><defs><clipPath id="ios"><rect width="1024" height="1024" rx="230"/></clipPath></defs><g clip-path="url(#ios)"><rect width="1024" height="1024" fill="${SAFFRON}"/><path fill="${INK}" d="${MOUTH}"/><path fill="${SAFFRON}" d="${TONGUE}"/><path fill="${INK}" d="${EYES}"/>${CATCH.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/>`).join('')}</g></svg>`, 'iOS, for reference', 'same proportion, no glass')}
  </div>
  <div class="lt-row" style="margin-top:14px">${home(LIGHT, false)}${home(DARK, false)}</div>

  ${H2('3. Themed icon, Android 13 and later')}
  ${NOTE('The system tints the monochrome layer from the wallpaper and draws it on its own background; the colours here are an example blue wallpaper, the app does not choose them.')}
  <div class="lt-row">
    ${tile(masked('circle', LIGHT.bg, monoFace(LIGHT.fg), 160), 'Themed, light')}
    ${tile(masked('circle', DARK.bg, monoFace(DARK.fg), 160), 'Themed, dark')}
    ${tile(masked('rounded', LIGHT.bg, monoFace(LIGHT.fg), 160), 'Themed, light, rounded square')}
    ${tile(masked('rounded', DARK.bg, monoFace(DARK.fg), 160), 'Themed, dark, rounded square')}
  </div>
  <div class="lt-row" style="margin-top:14px">${home(LIGHT, true)}${home(DARK, true)}</div>

  ${H2('4. System splash on black')}
  ${NOTE('Phones at 0.6 scale, splash background #000000. The 108 dp foreground is drawn into the splash icon box: 240 dp with an icon background (disc 160 dp), 288 dp without (circle 192 dp).')}
  <div class="lt-row" style="align-items:flex-start">
    ${tile(splash(0.6, 'bare'), 'Not this: foreground alone', 'the #1a1300 face nearly vanishes on black')}
    ${tile(splash(0.6, 'disc'), 'Recommended: saffron disc', 'same foreground + icon background #F0B449')}
    ${tile(splash(0.6, 'saffronFace'), 'Alternative: saffron face', 'a second drawable, like the iOS dark icon')}
  </div>
</div>`;

const PAGE = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${HERE}/style.css"><style>
.lt-board{width:1200px;padding:32px 40px 40px;background:#000;}
.lt-row{display:flex;gap:28px;flex-wrap:nowrap;align-items:flex-end;}
.lt-tile{width:250px;display:flex;flex-direction:column;align-items:flex-start;}
.lt-tile .lt-art{display:flex;align-items:flex-end;}
.lt-tile svg{display:block;}
.lt-home{width:546px;height:130px;border-radius:12px;display:flex;justify-content:space-around;align-items:center;padding:0 24px;}
.lt-app{display:flex;flex-direction:column;align-items:center;gap:6px;width:72px;}
.lt-phone{position:relative;border-radius:26px;background:#000;box-shadow:0 0 0 2px #2b2b2b, 0 0 0 7px #121212;display:flex;align-items:center;justify-content:center;margin:8px;}
.lt-pstatus{position:absolute;top:8px;left:16px;font:500 9px Roboto,Arial,sans-serif;color:#fff;}
</style></head><body>${body}
<script>document.fonts.ready.then(()=>{const b=document.querySelector('.lt-board');document.title='W:'+b.offsetWidth+' H:'+b.offsetHeight;});</script></body></html>`;

fs.mkdirSync(HTML, { recursive: true });
const file = path.join(HTML, '13-launcher-icon.html'); fs.writeFileSync(file, PAGE);
const H = +(process.env.H || 2092);
execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', '--virtual-time-budget=4000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=/private/tmp/claude-501/s/079321234902/scratchpad/chrome-a1', '--window-size=1200,' + H, '--screenshot=' + path.join(OUT, '13-launcher-icon.png'), 'file://' + file], { stdio: 'ignore' });
console.log('13-launcher-icon', '1200x' + H);
