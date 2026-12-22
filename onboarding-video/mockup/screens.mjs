// screens.mjs - every export, in order: the four storyboards, the pages (XR, SE, AX5, Reduce Motion), the Distance card,
// the character sheet, and the index (built last, from the PNGs).
import * as L from './lib.mjs';
import * as A from './app.mjs';
import * as Ch from './character.mjs';
import { VIDEOS, poster, distancePoster, inHand } from './frames.mjs';
const { C, ty, sym, esc, P } = L;
export const SCREENS = [];
const add = (id, name, w, h, html) => SCREENS.push({ id, name, w, h, html });

// ---- storyboards
function board(v, n) {
  L.setZ('L');
  const land = v.shape === '4:3';
  const fw = land ? 400 : 300, fh = land ? 300 : 400, gap = 28;
  const cards = v.beats.map((b, i) => {
    const num = b.label || String(i + 1);
    const isPoster = i === 0;
    return `<div class="col" style="width:${fw}px;gap:12px">
      <div style="position:relative;width:${fw}px;height:${fh}px;border-radius:8px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,0.14)${isPoster && !land ? `,0 0 0 4px ${C.acc}` : ''}">${b.draw(fw, fh)}</div>
      <div class="row" style="gap:8px;align-items:center"><span style="${ty('headline', '#fff', '', true)}">Beat ${num}</span><span style="${ty('subheadline', C.t2, 'font-variant-numeric:tabular-nums', true)}">${b.t}</span>
        <span style="margin-left:auto;padding:2px 8px;border-radius:4px;background:${b.kind === 'screen' ? 'rgba(255,255,255,0.14)' : b.kind === 'map' ? 'rgba(240,180,73,0.16)' : 'rgba(90,200,250,0.16)'};${ty('caption', b.kind === 'screen' ? C.t2 : b.kind === 'map' ? C.acc : C.ann, 'letter-spacing:0.6px;white-space:nowrap', true)}">${b.kind.toUpperCase()}</span>
        ${isPoster && !land ? `<span style="padding:2px 8px;border-radius:4px;background:${C.acc};${ty('caption', C.ink, 'letter-spacing:0.6px', true)}">POSTER</span>` : ''}</div>
      <div style="${ty('subheadlineMedium', '#fff', '', true)}">${esc(b.words)}</div>
      <div style="${ty('subheadlineMedium', C.t2, 'font-size:14px', true)}"><span style="color:${C.acc};font-weight:700">Moves:</span> ${esc(b.moves)}</div></div>`;
  }).join(`<div style="width:${gap}px;flex:none"></div>`);
  const posterBlock = land ? `<div class="col" style="width:${fw}px;gap:12px;margin-left:56px">
      <div style="width:${fw}px;height:${fh}px;border-radius:8px;overflow:hidden;box-shadow:0 0 0 4px ${C.acc}">${distancePoster(fw, fh)}</div>
      <div class="row" style="gap:8px;align-items:center"><span style="${ty('headline', '#fff', '', true)}">Poster still</span><span style="padding:2px 8px;border-radius:4px;background:${C.acc};${ty('caption', C.ink, 'letter-spacing:0.6px', true)}">POSTER</span></div>
      <div style="${ty('subheadlineMedium', '#fff', '', true)}">Drawn specially, not a frame: close with the cross on the left, arm straight with the check on the right, because no single frame shows both. Shown before play and under Reduce Motion.</div></div>` : '';
  const width = v.beats.length * fw + (v.beats.length - 1) * gap + 112 + (land ? fw + 56 : 0);
  return { width, html: `<div style="width:${width}px;padding:44px 56px 52px;background:#0E0E0E">
    <div class="row" style="align-items:baseline;gap:16px"><span style="${ty('largeTitle', '#fff', '', true)}">${n}. ${v.title}</span><span style="${ty('body', C.t2, '', true)}">${v.where} · ${v.len}, silent, looping · ${v.shape}${land ? ' landscape' : ' portrait'}</span></div>
    <div style="margin-top:8px;${ty('subheadlineMedium', C.t2, '', true)}">The line under the video: <span style="${ty('bodyStrong', '#fff', '', true)}">“${esc(v.line)}”</span>${v.line2 ? ` and, smaller, <span style="color:#fff">“${esc(v.line2)}”</span>` : ''} · Everything is a flat illustration and the person is the one Sayfie character, a young man (the founder's calls, 2026-12-08). SCREEN: the built UI simplified, filling the frame. IN HAND: the app only small, inside the phone he holds. A hard cut back to beat 1 closes the loop.</div>
    <div class="row" style="margin-top:28px;align-items:flex-start">${cards}${posterBlock}</div></div>` };
}
VIDEOS.forEach((v, i) => { const b = board(v, i + 1); add(`0${i + 1}-board-${v.key}`, `Storyboard: ${v.title}`, b.width, 'auto', b.html); });

// ---- the onboarding page with its video
const COPY = [VIDEOS[0].line, VIDEOS[1].line, VIDEOS[2].line];
const KEYS = ['making', 'practise', 'share'];
function pauseCtl(x, y, playing) {
  return `<div class="abs center" title="Pause / Play, 44 x 44 target" style="left:${x}px;top:${y}px;width:44px;height:44px">
    <div class="center" style="width:36px;height:36px;border-radius:50%;background:rgba(0,0,0,0.55);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.22)">${sym(playing ? 'pause.fill' : 'play.fill', 14, '#fff', 'bold', playing ? '' : 'margin-left:2px')}</div></div>`;
}
export function videoGeometry(d, z) {
  const A5 = z === 'AX5';
  const padB = d.bottom ? 8 : 16;
  const btnH = A5 ? Math.ceil(53 * 1.22) + 8 : 52;
  const barH = 24 + 4 + btnH + padB, barTop = d.h - d.bottom - barH;
  const top = d.top + 20, colW = d.w - 40;
  // reserve page 2's words (the longest page) on every page, so the video has one size and place per phone
  const lineH = 28 * 1.2 * 2 + 8 + Math.round(17 * 1.3);
  let vh = Math.min(Math.round(colW * 4 / 3), barTop - top - 24 - lineH - 16);
  if (A5) vh = 200;
  const vw = Math.round(vh * 3 / 4);
  return { barTop, barH, btnH, top, colW, vw, vh, vx: 20 + (colW - vw) / 2, vy: top };
}
function page(o) {
  const d = L.DEV[o.dev]; L.setZ(o.z || 'L');
  const g = videoGeometry(d, o.z);
  const vid = `<div class="abs" style="left:${g.vx}px;top:${g.vy}px;width:${g.vw}px;height:${g.vh}px;border-radius:8px;overflow:hidden;background:${C.camBg}">${poster(KEYS[o.n], g.vw, g.vh)}<div class="abs" style="left:0;top:0;width:${g.vw}px;height:${g.vh}px;border-radius:8px;box-shadow:inset 0 0 0 1px ${C.line}"></div>${g.vw >= 240 ? pauseCtl(g.vw - 8 - 44, g.vh - 8 - 44, !o.still) : ''}</div>${g.vw < 240 ? `<div class="abs" style="left:${g.vx + g.vw + 8}px;top:${g.vy + g.vh - 44}px">${pauseCtl(0, 0, !o.still)}</div>` : ''}`;
  const words = `<div class="abs" id="inner" style="left:20px;top:${g.vy + g.vh + 24}px;width:${g.colW}px">
    <div style="${ty('title', C.t1)}">${(d.w >= 390 ? esc(COPY[o.n]).replace('say. To the', 'say.<br>To the') : esc(COPY[o.n]))}</div>${VIDEOS[o.n].line2 ? `<div style="margin-top:8px;${ty('body', C.t2)}">${esc(VIDEOS[o.n].line2)}</div>` : ''}</div>`;
  const dots = `<div class="row center" style="height:24px;gap:6px">${[0, 1, 2].map(i => `<span style="height:7px;width:${i === o.n ? 20 : 7}px;border-radius:4px;background:${i === o.n ? C.acc : C.t3}"></span>`).join('')}</div>`;
  const btn = `<div class="center" style="width:100%;min-height:${g.btnH}px;padding:${o.z === 'AX5' ? 4 : 0}px 16px;border-radius:8px;background:${C.acc};${ty('button', C.ink, 'text-align:center')}">${o.n === 2 ? 'Try the sample script' : 'Next'}</div>`;
  const bar = `<div class="abs col" style="left:0;top:${g.barTop}px;width:${d.w}px;height:${g.barH + d.bottom}px;background:#000;padding:0 20px">${dots}<div style="height:4px"></div>${btn}</div>`;
  const measure = `<div class="abs" id="hair" style="left:0;top:${g.barTop}px;width:${d.w}px;height:0.5px;background:${C.line};display:none"></div><div class="abs" id="ind" style="right:3px;top:${d.top + 4}px;width:3px;border-radius:2px;background:rgba(255,255,255,0.45);display:none"></div>
    <script>document.fonts.ready.then(()=>{const i=document.getElementById('inner');const bottom=i.offsetTop+i.offsetHeight+24;const vis=${g.barTop}-${d.top};const full=bottom-${d.top};
    if(full>vis+1){document.getElementById('hair').style.display='block';const ind=document.getElementById('ind');ind.style.display='block';ind.style.height=Math.max(36,vis*vis/full)+'px'}
    document.getElementById('screen').dataset.overflow=Math.round(full-vis)})</script>`;
  return `<div id="screen" style="position:relative;width:${d.w}px;height:${d.h}px;background:#000;overflow:hidden">${vid}${words}${bar}${measure}${L.statusBar(d)}${L.home(d)}${o.notes || ''}</div>`;
}
add('05a-page-1-making-xr', 'Page 1 with its video, XR', 414, 896, page({ dev: 'xr', n: 0 }));
add('05b-page-2-practise-xr', 'Page 2 with its video and second line, XR', 414, 896, page({ dev: 'xr', n: 1 }));
add('05c-page-3-share-xr', 'Page 3 with its video, the tagline and its second line, XR', 414, 896, page({ dev: 'xr', n: 2 }));
add('06-page-2-practise-se', 'Page 2 on the SE, 375 x 667', 375, 667, page({ dev: 'se', n: 1 }));
add('06b-page-3-share-se', 'Page 3 on the SE, 375 x 667', 375, 667, page({ dev: 'se', n: 2 }));
add('07-page-2-practise-ax5-xr', 'Page 2 at AX5, XR', 414, 896, page({ dev: 'xr', n: 1, z: 'AX5' }));
add('09-page-1-reduce-motion-xr', 'Page 1 under Reduce Motion: the poster with Play', 414, 896, page({ dev: 'xr', n: 0, still: true }));

// ---- the Distance card (record 0118 shell) with its 4:3 video, over the record screen and the 0.90 scrim, 393 x 852
function distanceCard(still) {
  L.setZ('L');
  const d = L.DEV.i393, cw = 345, cx = 24, cy = d.top + 12, vw = cw - 40, vh = Math.round(vw * 3 / 4);
  const bg = `<div class="abs" style="left:0;top:0;width:414px;height:896px;transform:scale(${393 / 414});transform-origin:0 0">${A.record({ state: 'ready', bare: true, mouth: 'smile' })}</div>`;
  const card = `<div class="abs col" style="left:${cx}px;top:${cy}px;width:${cw}px;padding:20px 20px 20px;border-radius:8px;background:${C.camBg};box-shadow:inset 0 0 0 1px ${C.line}">
    <div class="row" style="align-items:baseline"><span style="${ty('caption', C.acc, 'letter-spacing:0.8px')}">GOOD DISTANCE</span><span style="margin-left:auto;${ty('captionMedium', C.t2)}">1 of 2</span></div>
    <div style="margin-top:8px;${ty('headline', C.t1)}">Hold your phone with your arm straight</div>
    <div style="position:relative;margin-top:14px;width:${vw}px;height:${vh}px;border-radius:8px;overflow:hidden;background:${C.camBg}">${still ? distancePoster(vw, vh) : VIDEOS[3].beats[2].draw(vw, vh)}${pauseCtl(vw - 52, vh - 52, !still)}</div>
    <div class="center" style="margin-top:16px;height:44px;border-radius:8px;background:${C.acc};${ty('button', C.ink)}">Next</div></div>`;
  return `<div id="screen" style="position:relative;width:393px;height:852px;background:#000;overflow:hidden">${bg}<div class="abs" style="left:0;top:0;width:393px;height:852px;background:rgba(0,0,0,0.9)"></div>${card}${L.statusBar(d)}${L.home(d)}</div>`;
}
add('08a-distance-card-393', 'The Distance card with its 4:3 video playing (beat 3), 393 x 852', 393, 852, distanceCard(false));
add('08b-distance-card-reduce-motion-393', 'The Distance card under Reduce Motion: the authored poster with Play', 393, 852, distanceCard(true));

// ---- the character sheet: one character, his parts and the poses the videos use
function sheet() {
  L.setZ('L');
  const K = Ch.K;
  const cell = (label, inner, w, h, vw, vh) => `<div class="col" style="gap:8px"><svg width="${w}" height="${h}" viewBox="0 0 ${vw || w} ${vh || h}" style="border-radius:8px;background:#000">${inner}</svg><span style="${ty('subheadline', C.t2, '', true)}">${label}</span></div>`;
  const fr = (o, l) => cell(l, Ch.room(220, 260, { noShelf: true, noPlant: true }) + Ch.front({ x: 110, y: 120, s: 1, ...o }), 220, 260);
  const sd = (o, l) => cell(l, Ch.room(300, 260, { noShelf: true, noPlant: true }) + Ch.side({ x: 80, y: 112, s: 0.85, ...o }), 300, 260);
  const sw = Object.entries({ skin: K.skin, 'skin shade': K.skinSh, hair: K.hair, top: K.top, 'top shade': K.topSh, mouth: K.mouth, cheek: K.cheek, 'wall top': K.wallTop, 'wall bottom': K.wallBot, plant: K.leaf, 'lamp glow (accent 22%)': K.glow })
    .map(([n, c]) => `<div class="row" style="gap:8px;align-items:center;width:250px"><span style="width:28px;height:28px;border-radius:6px;background:${c};box-shadow:0 0 0 1px rgba(255,255,255,0.15)"></span><span style="${ty('subheadlineMedium', '#fff', '', true)}">${n} <span style="color:${C.t2}">${c}</span></span></div>`).join('');
  return `<div style="width:1500px;padding:44px 56px 52px;background:#0E0E0E">
    <div style="${ty('largeTitle', '#fff', '', true)}">10. The Sayfie character</div>
    <div style="margin-top:8px;width:1300px;${ty('subheadlineMedium', C.t2, '', true)}">One generic young man (no real or famous likeness; not Rafie) in all four videos and on every page, drawn flat in vector shapes so each pose can be rebuilt in code or a small vector animation. Short dark hair, a teal top. His room is the same warm dark room in every shot, with the app's saffron only as lamp light. What animates: the mouth swaps between five shapes, the eyes between three, the arm rotates at two joints, the phone rides the hand; in the in-hand shots only the phone's screen, his thumb and a fingertip move.</div>
    <div style="margin-top:28px;${ty('headline', '#fff', '', true)}">Front (the camera's view: Record, Split take, Edit, the finished video, Distance front)</div>
    <div class="row" style="margin-top:12px;gap:20px">${fr({ gaze: 'lens', mouth: 'smile' }, 'eyes: lens, mouth: smile')}${fr({ gaze: 'lens', mouth: 'talk' }, 'mouth: talk')}${fr({ gaze: 'away', mouth: 'smile' }, 'eyes: away (glance)')}${fr({ gaze: 'down', mouth: 'read' }, 'eyes: down (reading)')}${fr({ gaze: 'lens', mouth: 'grin' }, 'mouth: grin')}</div>
    <div style="margin-top:28px;${ty('headline', '#fff', '', true)}">Side, facing right (Distance, Making beat 4, Practise beat 2): the arm's three keyframes. In hand, over his left shoulder (Practise 1, 3, 4; Share 1 to 3)</div>
    <div class="row" style="margin-top:12px;gap:20px">${sd({ arm: 'bent', mouth: 'read', gaze: 'down' }, 'arm: bent (too close)')}${sd({ arm: 'mid', mouth: 'smile' }, 'arm: in between')}${sd({ arm: 'straight', mouth: 'smile' }, 'arm: straight')}${cell('in hand: the app small in his phone', inHand(A.listen({ current: 2, word: 4, full: true })), 195, 260, 300, 400)}</div>
    <div style="margin-top:28px;${ty('headline', '#fff', '', true)}">Colours (inside the videos only; the app's tokens are untouched)</div>
    <div class="row" style="margin-top:12px;flex-wrap:wrap;gap:14px 16px;width:1388px">${sw}</div></div>`;
}
add('10-character-sheet', 'The Sayfie character', 1500, 'auto', sheet());

// ---- the index board: every export, small (reads the PNGs, so it is built last)
const INDEX = [
  ['01-board-making', 'Storyboard: Making'], ['02-board-practise', 'Storyboard: Practise'], ['03-board-share', 'Storyboard: Share'], ['04-board-distance', 'Storyboard: Distance'],
  ['05a-page-1-making-xr', 'Page 1, XR'], ['05b-page-2-practise-xr', 'Page 2, XR'], ['05c-page-3-share-xr', 'Page 3, XR'], ['06-page-2-practise-se', 'Page 2, SE'], ['06b-page-3-share-se', 'Page 3, SE'],
  ['07-page-2-practise-ax5-xr', 'Page 2, AX5'], ['08a-distance-card-393', 'Distance card, playing'], ['08b-distance-card-reduce-motion-393', 'Distance card, Reduce Motion'], ['09-page-1-reduce-motion-xr', 'Page 1, Reduce Motion'], ['10-character-sheet', 'Character sheet'],
];
function index() {
  const big = INDEX.slice(0, 4).map(([f, l]) => `<div class="col" style="gap:8px"><img src="../exports/${f}.png" style="width:1340px;border-radius:6px;box-shadow:0 0 0 1px rgba(255,255,255,0.12)"><span style="${ty('subheadline', C.t2, '', true)}">${f}.png · ${l}</span></div>`).join('');
  const small = INDEX.slice(4).map(([f, l]) => `<div class="col" style="gap:8px;width:${f.startsWith('10') ? 420 : 180}px"><img src="../exports/${f}.png" style="width:100%;border-radius:6px;box-shadow:0 0 0 1px rgba(255,255,255,0.12)"><span style="${ty('subheadline', C.t2, 'font-size:13px', true)}">${f}.png<br>${l}</span></div>`).join('');
  return `<div style="width:1460px;padding:44px 60px 52px;background:#0E0E0E">
    <div style="${ty('largeTitle', '#fff', '', true)}">Onboarding videos: every export</div>
    <div style="margin-top:6px;${ty('subheadlineMedium', C.t2, '', true)}">design/onboarding-video/exports, 2026-12-08, revised the same day: the character is a man, the app shows only inside his phone in Practise and Share, Share ends on the world map (the founder's calls). Spec: design/onboarding-video/spec.md.</div>
    <div class="row" style="margin-top:28px;gap:20px;align-items:flex-start;flex-wrap:wrap">${small}</div>
    <div class="col" style="margin-top:36px;gap:28px">${big}</div></div>`;
}
add('00-index', 'Index', 1460, 'auto', index());
