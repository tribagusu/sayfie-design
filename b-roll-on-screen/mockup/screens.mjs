// screens.mjs - B-roll on screen: the phone screens (3x) and the boards (2x). Geometry from lib.mjs; every number here is in spec.md.
import { C, RAD, BIG, SMALL, geo, frameRect, videoRect, PICS, page, stage, selBox, body, hint, del, addButton, ann, badge, box, finger, arrow, ty, sym, ratio, rgb, over } from './lib.mjs';

// ---- a Placed b-roll: the whole picture P (its own shape, `share` of the frame's width, fitted to the frame's height if taller),
// centred at (cx, cy), and the box B, the part the crop keeps (fractions of the picture cut from each side).
export function placed(F, pic, share, cx, cy, crop = {}) {
  const p = PICS[pic]; let w = share * F.w, h = w * p.h / p.w;
  if (h > F.h) { h = F.h; w = h * p.w / p.h; }
  const P = { x: cx - w / 2, y: cy - h / 2, w, h };
  const l = crop.l || 0, t = crop.t || 0, r = crop.r || 0, b = crop.b || 0;
  const B = { x: P.x + l * w, y: P.y + t * h, w: w * (1 - l - r), h: h * (1 - t - b) };
  return { P, B };
}
const items = (sel, state1 = 'placed') => [
  { n: 1, a: 7, b: 12, pic: 'latte', state: state1, selected: sel },
  { n: 2, a: 15.5, b: 19.5, pic: 'beans', state: 'full' },
];
const phone = (id, name, html, d = BIG) => ({ id, name, w: d.w, h: d.h, scale: 3, html });

const D = BIG, G = geo(D);
const FO = frameRect(D, G, 'original'), FS = frameRect(D, G, 'square'), VS = videoRect(FS, 'square');
const AREA = { x: FS.x, y: FS.y, w: VS.x - FS.x, h: FS.h };
const mid = F => [F.x + F.w / 2, F.y + F.h / 2];

// 01: a new b-roll, Placed, 50% of the frame's width, its own shape, centred, selected
const n01 = placed(FO, 'latte', 0.5, ...mid(FO));
const s01 = page({ frame: 'original', broll: { pic: 'latte', state: 'placed', ...n01, selected: true }, items: items(true), pane: 'placed' });
const GS = geo(SMALL), FOs = frameRect(SMALL, GS, 'original');
const s01b = page({ d: SMALL, frame: 'original', broll: { pic: 'latte', state: 'placed', ...placed(FOs, 'latte', 0.5, ...mid(FOs)), selected: true }, items: items(true), pane: 'placed' });

// 02: cropping, the top-left dot held and dragged in; the parts cut away show at 35% until the finger lifts
const n02 = placed(FO, 'latte', 0.92, ...mid(FO), { l: 0.28, t: 0.08 });
const s02 = page({
  frame: 'original', broll: { pic: 'latte', state: 'placed', ...n02, selected: true, ghost: true }, items: items(true), pane: 'placed',
  overlay: finger(n02.B.x, n02.B.y) + arrow(n02.P.x + 2, n02.P.y + 2, n02.B.x - 12, n02.B.y - 6),
});

// 03: pinched out past its largest, it snapped to Full; no dots while Full
const s03 = page({
  frame: 'original', broll: { pic: 'latte', state: 'full', selected: true }, items: items(true, 'full'), pane: 'full',
  overlay: finger(FO.x + 30, FO.y + 70) + finger(FO.x + FO.w - 30, FO.y + FO.h - 80) + ann(FO.x + FO.w + 10, FO.y + 128, 'Full · haptic'),
});

// 04: dragged over the split frame's empty area, it snapped to fill it; the finger still down
const s04 = page({
  frame: 'square', broll: { pic: 'latte', state: 'area', area: AREA, selected: true }, items: items(true, 'area'), pane: 'area',
  overlay: finger(AREA.x + AREA.w / 2 + 8, AREA.y + 120) + ann(AREA.x + 6, AREA.y + 8, 'Fills the empty area · haptic'),
});

// 06: the empty pane; 07: b-roll on the take, none selected (the one under the playhead shows, with no box)
const s06 = page({ frame: 'original', items: [], pane: 'empty' });
const s07 = page({ frame: 'original', broll: { pic: 'latte', state: 'placed', ...n01, selected: false }, items: items(false), pane: 'none' });

// ================================================================ boards
const H = (t, extra) => `<div class="board-h" style="${extra || ''}">${t}</div>`;
const Pp = (t, w) => `<div class="board-p" style="max-width:${w || 360}px">${t}</div>`;
// A stage on its own: the frame centred in W x Ht, page coordinates local.
function mini(W, Ht, frame, broll, overlay, opts = {}) {
  const d = { w: W }, g = { stageTop: 0, stageH: Ht };
  const F = frameRect(d, g, frame);
  const b = typeof broll === 'function' ? broll(F, videoRect(F, frame)) : broll;
  return `<div style="position:relative;width:${W}px;height:${Ht}px;overflow:hidden;background:#000;flex:none;border-radius:4px">${stage(d, g, { frame, broll: b, capText: opts.cap })}${typeof overlay === 'function' ? overlay(F, b) : (overlay || '')}</div>`;
}
const zoom = (html, s, w, h) => `<div style="width:${w * s}px;height:${h * s}px;flex:none"><div class="zoomwrap" style="transform:scale(${s})">${html}</div></div>`;
const col = (inner, gap = 10) => `<div class="col" style="gap:${gap}px">${inner}</div>`;
const rowx = (inner, gap = 28) => `<div class="row" style="gap:${gap}px;align-items:flex-start">${inner}</div>`;

// ---- hit areas of the dots: 44 x 44 on each corner; under 88 pt a side, each is trimmed inside the box to a third of that side
function hitAreas(B) {
  const ix = Math.min(22, B.w / 3), iy = Math.min(22, B.h / 3);
  return [[0, 0], [1, 0], [0, 1], [1, 1]].map(([sx, sy]) => {
    const cx = B.x + sx * B.w, cy = B.y + sy * B.h;
    const x = sx ? cx - ix : cx - 22, w = 22 + ix, y = sy ? cy - iy : cy - 22, h = 22 + iy;
    return `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:rgba(90,200,250,0.18);border:1px dashed ${C.ann};z-index:50"></div>`;
  }).join('') + `<div class="abs" style="left:${B.x + ix}px;top:${B.y + iy}px;width:${B.w - 2 * ix}px;height:${B.h - 2 * iy}px;background:rgba(240,180,73,0.22);border:1px dashed ${C.acc};z-index:50"></div>`;
}
function boardGestures() {
  const W = 220, Ht = 292;
  // A: the 50% box and the smallest box, with the touch areas
  const A1 = mini(W, Ht, 'original', F => ({ pic: 'latte', state: 'placed', ...placed(F, 'latte', 0.5, F.x + F.w / 2, F.y + F.h / 2), selected: true }),
    (F, b) => hitAreas(b.B));
  const A2 = mini(W, Ht, 'original', F => { const s = 0.25 * F.w / (F.w * 721 / 1080); return { pic: 'latte', state: 'placed', ...placed(F, 'latte', 0.25 * 1080 / 721, F.x + F.w / 2, F.y + F.h / 2), selected: true }; },
    (F, b) => hitAreas(b.B));
  const dot = `<div style="position:relative;width:120px;height:120px;overflow:hidden;border-radius:4px;background:#000;flex:none"><div class="abs" style="left:40px;top:40px;width:200px;height:200px;background:url(assets/images/latte.jpg) 30% 30%/360px"></div>${selBox({ x: 40, y: 40, w: 200, h: 200 }, true)}
    <div class="abs" style="left:18px;top:18px;width:44px;height:44px;border:1px dashed ${C.ann}"></div></div>`;
  // C: crop, three moments
  const cropAt = (cr, ghost, fing) => mini(W, Ht, 'original', F => ({ pic: 'latte', state: 'placed', ...placed(F, 'latte', 0.92, F.x + F.w / 2, F.y + F.h / 2, cr), selected: true, ghost }),
    (F, b) => fing ? finger(b.B.x, b.B.y) : '');
  // D: Full, the overpinch rule (a landscape photo) and the near rule (a picture near the frame's shape)
  const fullA = mini(W, Ht, 'original', F => ({ pic: 'latte', state: 'placed', ...placed(F, 'latte', 1, F.x + F.w / 2, F.y + F.h / 2), selected: true }),
    (F, b) => finger(F.x + 16, b.B.y + 10) + finger(F.x + F.w - 16, b.B.y + b.B.h - 10));
  const fullB = mini(W, Ht, 'original', F => ({ pic: 'latte', state: 'placed', ...placed(F, 'latte', 1, F.x + F.w / 2, F.y + F.h / 2), selected: true, dashFrame: true }),
    (F, b) => finger(F.x + 4, b.B.y - 18) + finger(F.x + F.w - 4, b.B.y + b.B.h + 18) + arrow(F.x + 30, b.B.y + 14, F.x + 8, b.B.y - 12) + arrow(F.x + F.w - 30, b.B.y + b.B.h - 14, F.x + F.w - 8, b.B.y + b.B.h + 12));
  const fullC = mini(W, Ht, 'original', { pic: 'latte', state: 'full', selected: true }, (F) => finger(F.x + 4, F.y + 70) + finger(F.x + F.w - 4, F.y + F.h - 70));
  const nearA = mini(W, Ht, 'original', F => ({ pic: 'latte', state: 'placed', ...placed(F, 'latte', 2.397, F.x + F.w / 2, F.y + F.h / 2, { l: 0.3123, r: 0.3123 }), selected: true, dashFrame: true }),
    (F, b) => finger(b.B.x + 14, b.B.y + 20) + finger(b.B.x + b.B.w - 14, b.B.y + b.B.h - 20));
  // E: the empty area's catch band
  const WE = 330;
  const catchBand = (F, V) => { const A = { x: F.x, y: F.y, w: V.x - F.x, h: F.h }, m = A.x + A.w / 2;
    return `<div class="abs" style="left:${m - 24}px;top:${F.y}px;width:48px;height:${F.h}px;background:rgba(240,180,73,0.22);border-left:1px dashed ${C.acc};border-right:1px dashed ${C.acc};z-index:50"></div>
      <div class="abs" style="left:${m - 40}px;top:${F.y}px;width:80px;height:${F.h}px;border-left:1px dashed ${C.ann};border-right:1px dashed ${C.ann};z-index:50"></div>
      <div class="abs" style="left:${m - 0.5}px;top:${F.y}px;width:1px;height:${F.h}px;background:${C.acc};z-index:50"></div>`; };
  const areaA = mini(WE, Ht, 'square', (F, V) => { const A = { x: F.x, y: F.y, w: V.x - F.x, h: F.h }; return { pic: 'latte', state: 'placed', ...placed(F, 'latte', 0.5, A.x + A.w / 2 + 62, F.y + 130), selected: true, dashArea: A }; },
    (F, b) => catchBand(F, videoRect(F, 'square')) + finger(b.B.x + b.B.w / 2, b.B.y + b.B.h / 2) + arrow(b.B.x + b.B.w / 2 - 20, b.B.y + b.B.h / 2, b.B.x + b.B.w / 2 - 50, b.B.y + b.B.h / 2));
  const areaB = mini(WE, Ht, 'square', (F, V) => ({ pic: 'latte', state: 'area', area: { x: F.x, y: F.y, w: V.x - F.x, h: F.h }, selected: true }),
    (F) => catchBand(F, videoRect(F, 'square')) + finger(F.x + (videoRect(F, 'square').x - F.x) / 2 - 14, F.y + 130));

  const cap = (t, n) => `<div class="row" style="gap:6px;align-items:center;margin-top:2px">${n ? `<div class="badge" style="position:static">${n}</div>` : ''}<span class="board-p" style="color:#fff">${t}</span></div>`;
  return `<div class="col" style="padding:40px;gap:40px;background:#0E0E0E;width:1500px">
    <div class="col" style="gap:6px"><div class="board-title">B-roll on screen: the gestures</div>${Pp('The selected b-roll on the preview while the B-Roll pane is open. Blue is the touch and a finger (not UI); saffron dashed is a catch or drag zone. Stage drawn at its real size on the 402 x 874 phone with the pane open (frame 164 x 292).', 900)}</div>
    ${col(H('1. The selection box, the dots and where a touch goes') + rowx(
      col(A1 + cap('A new b-roll, 50% wide (82 x 55)', 1)) + col(A2 + cap('At the smallest: its shorter side a quarter of the frame\'s (41)', 2)) +
      col(zoom(dot, 2, 120, 120) + Pp('<b style="color:#fff">The dot</b>: 12 white, a 1 pt black ring (14 in all), centred on the corner of the white line. Touch 44 x 44 (blue dashed).', 220)) +
      col(Pp(`<b style="color:#fff">Where a touch goes</b><br>1. Within a dot\'s 44 x 44: crop from that corner.<br>2. Anywhere else on the stage, one finger: move (a drag) or put its centre there (a tap).<br>3. Two fingers anywhere on the stage: resize about the fingers.<br><br>Under 88 pt a side, each dot\'s area is cut inside the box to a third of that side, so the middle third (saffron) always moves it. Outside the box the 22 pt outer half is always there.<br><br>The founder accepted that dots crowd a small b-roll.`, 360))))}
    ${col(H('2. Crop: drag a corner dot') + rowx(
      col(cropAt({}, false, false) + cap('Before: the whole picture, pinched to 92%', 1)) +
      col(cropAt({ l: 0.28, t: 0.08 }, true, true) + cap('Holding the top-left dot: the cut parts show at 35%', 2)) +
      col(cropAt({ l: 0.28, t: 0.08 }, false, false) + cap('Released: the ghost goes, the crop stays', 3)) +
      Pp(`<b style="color:#fff">Rules</b><br>The picture stays still; the dot moves its two sides. The opposite corner never moves.<br>Free shape, no ratio lock.<br>Outward, a side stops at the picture\'s own edge and at the frame\'s edge.<br>Inward, a side stops where the box\'s width or height reaches the smallest (a quarter of the frame\'s shorter side): light haptic.<br>The ghost is the whole picture at 35% opacity, clipped to the frame, only while a dot is held.<br>The crop is kept through moves, pinches and snaps.`, 360)))}
    ${col(H('3. The Full snap: pinch out to the frame\'s edges') + rowx(
      col(fullA + cap('Pinching: at its largest it spans the frame\'s width. Light haptic', 1)) +
      col(fullB + cap('Fingers keep spreading: the frame\'s edge shows dashed', 2)) +
      col(fullC + cap('At 115% it snaps to Full. Medium haptic', 3)) +
      col(nearA + cap('A picture cropped near the frame\'s shape catches at 94%, before the edges', 4)) +
      Pp(`<b style="color:#fff">Catch</b>: the size the fingers ask for, as a share of the largest (1 = touching two opposite edges).<br>The largest covers 85% of the frame or more: catch at <b style="color:#fff">0.94</b> (near the edges).<br>Less: catch at <b style="color:#fff">1.15</b> (15% past the largest), so a full-width band in a tall frame stays possible.<br><b style="color:#fff">Release</b>: pinch in until the fingers ask for 0.10 less than the catch. It comes out at the largest, with its last crop, then follows the fingers. Light haptic.<br>Drag does nothing on Full.`, 300), 20))}
    ${col(H('4. The empty-area snap: drag it over a split frame\'s empty area') + rowx(
      col(areaA + cap('Dragging: the area\'s dashed outline shows; its centre is 62 pt from the middle line', 1)) +
      col(areaB + cap('Within 24 pt of the middle line (saffron): it fills the area. Medium haptic', 2)) +
      Pp(`<b style="color:#fff">Catch</b>: a drag, a tap or a VoiceOver move puts the item\'s centre within <b style="color:#fff">24 pt</b> of the area\'s middle line across the band (a 48 pt band, saffron).<br><b style="color:#fff">Release</b>: the centre more than <b style="color:#fff">40 pt</b> from that line (blue dashed). It leaves in the shape, crop and size of its last free box, under the finger. Light haptic.<br>A pinch never catches the area; a pinch in on a filled item frees it as a box with the area\'s shape, keeping what showed.<br>A pinch out on a filled item can catch Full (rule 3).<br>Only usable areas: a band at least a quarter of the frame\'s shorter side, as built.`, 380)))}
  </div>`;
}

function paneBoard() {
  const d = BIG, g = geo(d);
  const panel = (kind, title, z) => `<div class="col" style="gap:8px"><div class="board-h">${title}</div><div style="position:relative;width:${d.w}px;height:${g.bodyH + 48}px;overflow:hidden;border-radius:4px">
    <div class="col" id="body" style="position:absolute;left:0;top:0;width:${d.w}px;height:${g.bodyH}px;background:${C.camBg};overflow:hidden">${body(kind, z)}</div>
    <div class="abs" style="left:0;top:${g.bodyH}px;width:${d.w}px;height:48px;background:${C.camBg}"><div style="height:1px;background:${C.line}"></div>
      <div class="row" style="height:47px;align-items:center;justify-content:space-between;padding:0 3px"><div class="center" style="width:44px;height:44px">${sym('xmark', 20, C.t2)}</div><span style="${ty('subheadline', C.t1)}">B-Roll</span><div class="center" style="width:44px;height:44px">${sym('checkmark', 22, kind === 'adding' ? C.t3 : C.acc)}</div></div></div></div></div>`;
  return `<div class="col" style="padding:40px;gap:32px;background:#0E0E0E;width:1380px">
    <div class="col" style="gap:6px"><div class="board-title">B-roll on screen: the pane</div>${Pp('Every state of the B-Roll pane body (246 on the 402 x 874 phone, 240 on the smallest). Add from Photos at the top, the one gesture line under it, Delete pinned above the bar. Layout, Size, Starts, Length, Fill and the item rows are gone.', 900)}</div>
    <div class="row" style="gap:24px;flex-wrap:wrap">
      ${panel('placed', '1. Placed, selected')}${panel('full', '2. Full, selected')}${panel('area', '3. Fills the empty area, selected')}
      ${panel('none', '4. B-roll on the take, none selected')}${panel('adding', '5. Adding a second one, the first selected')}${panel('empty', '6. Empty')}
    </div></div>`;
}

export const SCREENS = [
  phone('01-new-placed', 'New b-roll, Placed 50% centred', s01),
  phone('01b-new-placed-small', 'New b-roll, small phone', s01b, SMALL),
  phone('02-crop', 'Cropping', s02),
  phone('03-snap-full', 'Snapped to Full', s03),
  phone('04-snap-empty-area', 'Snapped into the empty area', s04),
  { id: '05-pane-states', name: 'The pane, every state', w: 1380, h: 'auto', scale: 2, html: paneBoard() },
  phone('06-empty', 'Empty', s06),
  phone('07-no-selection', 'None selected', s07),
  { id: '00-board-gestures', name: 'Gestures and snaps', w: 1500, h: 'auto', scale: 2, html: boardGestures() },
];

// ---- contrast pairs: [name, ratio, need (0 = information only)]
export function contrast() {
  const bg = rgb('#1A1A1A'), w = [255, 255, 255];
  const t2 = over(w, 0.79, bg), t3 = over(w, 0.45, bg), ctl = over(w, 0.18, bg), t1onCtl = ratio(w, ctl);
  return [
    ['gesture line words and glyphs: camText2 on camBg', ratio(t2, bg), 4.5],
    ['Delete: rec on camBg', ratio(rgb('#E1573A'), bg), 4.5],
    ['Add from Photos: camText on camControl', t1onCtl, 4.5],
    ['Add from Photos, primary: accentInk on accent', ratio(rgb('#2E2008'), rgb('#F0B449')), 4.5],
    ['Dot: white against its black ring', ratio(w, [0, 0, 0]), 3],
    ['Dashed frame target: white on black', ratio(w, [0, 0, 0]), 3],
    ['Dashed empty area: camText3 on black', ratio(over(w, 0.45, [0, 0, 0]), [0, 0, 0]), 3],
    ['Disabled ✓ while adding: camText3 on camBg (exempt)', ratio(t3, bg), 0],
  ];
}
