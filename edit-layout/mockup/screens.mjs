// screens.mjs - Edit layout, second grill (2026-12-06): the phone screens (3x), the board (2x), and SE copies of every pane that are
// measured but not exported (so a pane that fits on 402 but not on 375 still fails the build). Every number here is in spec.md.
import {
  C, RAD, RADMARK, SE, P402, P440, PHONES, geo, LEN, ITEMS, page, ty, sym,
  swatchRow, picker, hsv, stepper, smallBtn, rail, segFace, toggle, ringSvg, BARS, ratio, rgb, over,
} from './lib.mjs';

const phone = (id, name, html, d = P402) => ({ id, name, w: d.w, h: d.h, scale: 3, html, d });
const widest = d => (d.w - 32) / LEN;

// ---- the base page: no tool, the take with captions and two overlays, the playhead at 0:09, one step to undo
const base = (d = P402, x = {}) => ({
  d, top: 'export', stage: { t: 9, captions: true }, play: { t: 9, undo: true },
  track: { now: 9, scale: 32, items: ITEMS, cap: 'blocks' }, strip: {}, ...x,
});

// ================================================================ pane contents
// Captions, Lines while the first listen runs: the ring 64 with its percent, the words under it, centred in the 196
const linesListening = () => `<div class="col center" style="height:196px;gap:12px">
  <div style="position:relative;width:64px;height:64px">${ringSvg(64, 4, 40)}<div class="abs center" style="inset:0"><span style="${ty('subheadline', C.t1, 'font-variant-numeric:tabular-nums')}">40%</span></div></div>
  <span style="${ty('footnote', C.t2)}">Generating captions…</span></div>`;
// Captions, Style: the three looks of StyleStrip, 72 x 48, their names under them
function styleTile(kind, on) {
  const b = "font-family:'Plus Jakarta Sans';font-weight:800;font-size:12.5px;white-space:nowrap;";
  const st = '-webkit-text-stroke:2.5px #000;paint-order:stroke fill;';
  const inner = kind === 'spotlight' ? `<span style="${b}${st}color:#fff">say <span style="color:${C.acc}">hello</span></span>`
    : kind === 'banner' ? `<span style="${b}font-size:11.5px;color:#fff;background:rgba(0,0,0,0.85);padding:3px 6px">say hello</span>`
      : `<span style="${b}font-weight:600;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,0.7)">say hello</span>`;
  return `<div class="center" style="position:relative;width:72px;height:48px;border-radius:${RADMARK}px;background:${C.ctl};overflow:hidden;flex:none">${inner}${on ? `<div class="abs" style="inset:0;border:2px solid ${C.acc};border-radius:${RADMARK}px"></div>` : ''}</div>`;
}
const capStyle = () => `<div class="row" style="padding:16px 16px 12px;gap:12px">${[['spotlight', 'Spotlight'], ['banner', 'Banner'], ['calm', 'Calm']].map(([k, n], i) =>
  `<div class="col" style="gap:6px;align-items:center">${styleTile(k, i === 0)}<span style="${ty(i ? 'footnote' : 'footnoteStrong', i ? C.t2 : C.t1)}">${n}</span></div>`).join('')}</div>`;
// Captions, Color
export const HIGH = [['Saffron', '#F0B449'], ['Yellow', '#FFE14D'], ['Orange', '#FF8A3D'], ['Red', '#EF4444'], ['Pink', '#FF5FA2'], ['Purple', '#A78BFA'], ['Sky', '#4FC3F7'], ['Green', '#5BD75B'], ['Lime', '#C6F432'], ['White', '#FFFFFF']];
const CUSTOM = { h: 192, s: 0.62, v: 0.98 }, customHex = hsv(CUSTOM.h, CUSTOM.s, CUSTOM.v);
const capColor = () => `<div class="col" style="padding:8px 0">
  <div class="row" style="height:16px;padding:0 16px;justify-content:space-between;align-items:center"><span style="${ty('footnoteStrong', C.t1)}">Highlight the spoken word</span><span style="${ty('footnoteStrong', C.t2)}">Custom</span></div>
  <div style="height:8px"></div>${swatchRow({ saved: null, presets: HIGH, chosen: 'custom', fade: true })}<div style="height:8px"></div>${picker(100, CUSTOM.h, CUSTOM.s, CUSTOM.v)}</div>`;
// The line editor (body under "‹ Lines")
const lab = t => `<span style="${ty('cap11', C.t2, 'letter-spacing:0.5px')}">${t}</span>`;
const lineEditor = () => `<div class="col" style="padding:12px 16px">
  <span style="${ty('captionStrong', C.t2)}">Words</span><div style="height:3px"></div>
  <div class="row" style="height:40px;padding:0 12px;border-radius:${RAD}px;background:${C.ctl};align-items:center"><span style="${ty('row', C.t1)}">I check the beans</span></div>
  <div style="height:16px"></div>
  <div class="row"><div style="flex:1">${lab('START')}</div><div style="flex:1;padding-left:11px">${lab('END')}</div></div><div style="height:4px"></div>
  <div class="row"><div style="flex:1">${stepper('0:08.3')}</div><div style="flex:1;padding-left:11px">${stepper('0:10.0')}</div></div>
  <div style="height:24px"></div>
  <div class="row" style="gap:8px">
    <div class="row center" style="flex:1;height:36px;gap:6px;border-radius:${RAD}px;background:${C.ctl}">${sym('play', 16, C.t1)}<span style="${ty('rowSemi', C.t1)}">Play this line</span></div>
    <div class="row center" style="flex:1;height:36px;gap:6px;border-radius:${RAD}px;border:1px solid ${C.rec}">${sym('trash', 16, C.rec)}<span style="${ty('rowSemi', C.rec)}">Delete line</span></div></div></div>`;

// Cover: Layout (its own frame strip), Text, Color
function frameStrip(d) {
  const W = d.w - 32, n = 14, tw = W / n, mx = W * 12 / LEN;
  let s = '';
  for (let i = 0; i < n; i++) s += `<div class="abs" style="left:${i * tw}px;top:0;width:${tw + 0.5}px;height:48px;background:url(assets/images/speaker.png) ${38 + (i % 5) * 5}% ${28 + (i % 3) * 4}%/auto 56px;filter:brightness(${0.9 + (i % 4) * 0.03})"></div>`;
  return `<div style="position:relative;margin:0 16px;height:48px" id="coverStrip"><div class="abs" style="inset:0;overflow:hidden">${s}</div>
    <div class="abs" style="left:${mx - 15.5 - 1}px;top:-3px;width:33px;height:54px;border:1px solid #000"></div>
    <div class="abs" style="left:${mx - 15.5}px;top:-2px;width:31px;height:52px;border:2px solid #fff;box-shadow:inset 0 0 0 1px #000"></div></div>`;
}
const tallG = c => `<div style="width:8px;height:13px;border:1.5px solid ${c};border-radius:1.5px"></div>`;
const wideG = c => `<div style="width:15px;height:9px;border:1.5px solid ${c};border-radius:1.5px"></div>`;
const sqG = c => `<div style="width:13px;height:13px;border:1.5px solid ${c};border-radius:1.5px"></div>`;
const fitG = c => `<div style="width:8px;height:13px;border:1.5px dashed ${c};border-radius:1.5px"></div>`;
const coverLayout = d => `<div class="col" style="padding:12px 0 8px">${frameStrip(d)}<div style="height:12px"></div>
  <div class="row" style="padding:0 16px">${segFace(['9:16 Tall', '16:9 Wide'], 0, [tallG, wideG])}</div><div style="height:12px"></div>
  <div class="row" style="height:30px;padding:0 16px;gap:12px;align-items:center"><span style="${ty('footnoteStrong', C.t1)}">Crop</span><div style="flex:1"></div>${stepper('100%', true)}${smallBtn('Reset', null, true)}</div><div style="height:12px"></div>
  <div class="row" style="height:16px;padding:0 16px;gap:8px;align-items:center">${sym('hand.pinch', 14, C.t2, 'regular')}<span style="${ty('captionMedium', C.t2)}">Drag and pinch the picture to crop it.</span></div></div>`;
function styled(style, color, size) {
  const b = `font-size:${size}px;line-height:1.08;white-space:nowrap;color:${color};`, jk = `font-family:'Plus Jakarta Sans';font-weight:800;`;
  switch (style) {
    case 'band': return `<span style="${jk}${b}display:inline-block;padding:${size * 0.1}px ${size * 0.3}px;border-radius:${size * 0.12}px;background:rgba(0,0,0,0.8)">Aa</span>`;
    case 'block': return `<span style="${jk}${b}display:inline-block;padding:${size * 0.12}px ${size * 0.3}px;background:#111">Aa</span>`;
    case 'outline': return `<span style="${jk}${b}display:inline-block;padding:${size * 0.08}px;-webkit-text-stroke:${size * 0.09}px #000;paint-order:stroke fill">Aa</span>`;
    case 'soft': return `<span style="font-family:ui-rounded,'SF Pro Rounded';font-weight:600;${b}text-shadow:0 1px 4px rgba(0,0,0,0.55)">Aa</span>`;
    default: return `<span style="font-family:'New York',ui-serif,Georgia,serif;font-weight:700;${b}font-size:${size * 1.1}px">Aa</span>`;
  }
}
const coverStyleTile = (s, on) => `<div class="center" style="position:relative;flex:1;height:40px;border-radius:${RAD}px;background:${C.ctl};overflow:hidden">${styled(s, '#7FD1AE', 15)}${on ? `<div class="abs" style="inset:0;border-radius:${RAD}px;border:2px solid ${C.acc}"></div>` : ''}</div>`;
const coverText = () => `<div class="col" style="padding:12px 16px 4px">
  <div class="row" style="height:40px;padding:0 12px;border-radius:${RAD}px;background:${C.ctl};align-items:center"><span style="${ty('row', C.t1)}">Our coffee story</span></div><div style="height:12px"></div>
  <div class="row" style="gap:8px">${['band', 'outline', 'soft', 'serif', 'block'].map((s, i) => coverStyleTile(s, i === 0)).join('')}</div><div style="height:12px"></div>
  <div class="row" id="sizeRow" style="height:44px;gap:12px;align-items:center"><span style="font-family:'Plus Jakarta Sans';font-weight:700;font-size:12px;color:${C.t2};width:12px;text-align:center">A</span>${rail(0.47, { mark: 0.47 })}<span style="font-family:'Plus Jakarta Sans';font-weight:700;font-size:20px;color:${C.t2};width:16px;text-align:center">A</span></div></div>`;
const BASICS = [['White', '#FFFFFF'], ['Black', '#111111'], ['Saffron', '#F0B449'], ['Yellow', '#FFE14D'], ['Red', '#EF4444'], ['Blue', '#4FC3F7']];
const coverColor = () => `<div class="col" style="padding:8px 0">${swatchRow({ saved: '#7FD1AE', presets: BASICS, chosen: 'saved' })}<div style="height:8px"></div>${picker(124, 154, 0.39, 0.82)}</div>`;

// Frame: Shape (tiles and Zoom) and Rotate (1° steps and 90°)
const shapeTile = (glyph, ratioTxt, sub, on) => `<div class="col center" style="position:relative;flex:1;height:56px;gap:4px;border-radius:${RAD}px;background:${C.ctl}">
  <div class="row" style="gap:6px;align-items:center">${glyph(on ? C.acc : C.t1)}<span style="${ty('footnoteStrong', C.t1)}">${ratioTxt}</span></div>
  <span style="font-family:'Plus Jakarta Sans';font-weight:500;font-size:11px;line-height:14px;color:${C.t2};white-space:nowrap">${sub}</span>
  ${on ? `<div class="abs" style="inset:0;border-radius:${RAD}px;border:2px solid ${C.acc}"></div>` : ''}</div>`;
const nameCol = n => `<span style="width:56px;flex:none;${ty('footnoteStrong', C.t1)}">${n}</span>`;
const hintRow = (s, t) => `<div class="row" style="min-height:16px;gap:8px;align-items:center">${sym(s, 14, C.t2, 'regular')}<span style="${ty('captionMedium', C.t2)}">${t}</span></div>`;
const frameShape = () => `<div class="col" style="padding:12px 16px">
  <div class="row" style="gap:8px">${shapeTile(tallG, '9:16', 'Reels', true)}${shapeTile(sqG, '1:1', 'Feed')}${shapeTile(wideG, '16:9', 'YouTube')}${shapeTile(fitG, 'Fit', 'As recorded')}</div>
  <div style="height:12px"></div>
  <div class="row" id="zoomRow" style="height:44px;gap:12px;align-items:center">${nameCol('Zoom')}${rail(0.05, { mark: 0 })}<span style="width:44px;flex:none;text-align:right;${ty('footnoteStrong', C.t2, 'font-variant-numeric:tabular-nums')}">110%</span></div>
  <div style="height:8px"></div>${hintRow('hand.pinch', 'Pinch or drag the picture.')}</div>`;
const frameRotate = () => `<div class="col" style="padding:12px 16px">
  <div class="row" id="rotateRow" style="height:44px;gap:12px;align-items:center">${nameCol('Rotate')}${stepper('-4°')}<div style="flex:1"></div>${smallBtn('90°', 'rotate.right')}</div>
  <div style="height:8px"></div>${hintRow('hand.pinch', 'Turn the picture with two fingers, or step it 1° at a time.')}</div>`;

// Layout for a dual take: tiles 72, Size on one row, the line
const mini = (kind, c) => {
  const f = `position:relative;width:14px;height:24px;border:1.5px solid ${c};border-radius:2px;overflow:hidden`;
  if (kind === 'wf') return `<div style="${f}"><div class="abs" style="right:1.5px;bottom:2.5px;width:6px;height:8px;border-radius:1px;background:${c}"></div></div>`;
  if (kind === 'ws') return `<div style="${f};background:${c}"><div class="abs" style="right:1.5px;bottom:2.5px;width:6px;height:8px;border-radius:1px;background:#434343;box-shadow:0 0 0 1px #434343"></div></div>`;
  if (kind === 'sb') return `<div style="${f}"><div class="abs" style="left:0;right:0;bottom:0;height:50%;background:${c}"></div></div>`;
  return `<div style="${f}"><div class="abs" style="left:0;right:0;top:0;height:50%;background:${c}"></div></div>`;
};
const layoutTile = (kind, a, b, on) => `<div class="col" style="position:relative;flex:1;height:72px;align-items:center;padding-top:6px;border-radius:${RAD}px;background:${C.ctl}">
  ${mini(kind, on ? C.acc : C.t1)}<span style="margin-top:4px;${ty('footnoteStrong', C.t1)}">${a}</span><span style="${ty('caption', C.t2, 'white-space:nowrap')}">${b}</span>
  ${on ? `<div class="abs" style="inset:0;border-radius:${RAD}px;border:2px solid ${C.acc}"></div>` : ''}</div>`;
const layoutContent = () => `<div class="col" style="padding:12px 16px">
  <div class="row" style="gap:8px">${layoutTile('wf', 'Window', 'your face', true)}${layoutTile('ws', 'Window', 'the scene')}${layoutTile('sb', 'Split', 'face below')}${layoutTile('sa', 'Split', 'face above')}</div>
  <div style="height:12px"></div>
  <div class="row" style="height:30px;gap:12px;align-items:center">${nameCol('Size')}${segFace(['Small', 'Medium', 'Large'], 1)}</div><div style="height:12px"></div>
  <span style="${ty('captionMedium', C.t2)}">Tap a corner of the picture to move the window there, or drag it.</span></div>`;

// ================================================================ the screens, each a function of the phone
const S = {
  '01-no-tool': d => base(d),
  '01b-no-tool-se': d => base(d, { stage: { t: 0, captions: false }, play: { t: 0 }, track: { now: 0, scale: 32, items: [], ovEmpty: 'plus', cap: 'empty' } }),
  '02-trim': d => base(d, {
    stage: { t: 12 }, play: { t: 12, tenths: true },
    track: { now: 12, scale: widest(d), items: ITEMS, cap: 'blocks', trim: { a: 0, b: LEN } }, strip: { active: 'Trim' },
    notice: { text: 'Drag the ends of the clip to trim.' },
  }),
  '02b-undone': d => base(d, {
    stage: { t: 12 }, play: { t: 12, tenths: true, undo: true, redo: true },
    track: { now: 12, scale: widest(d), items: ITEMS, cap: 'blocks', trim: { a: 0, b: LEN } }, strip: { active: 'Trim' },
    notice: { text: 'Undone: Trim' },
  }),
  '03-captions': d => base(d, { track: { now: 9, scale: 32, items: ITEMS, cap: 'blocks', dim: 'overlay' }, bar: BARS.captions(null) }),
  '03a-captions-style': d => base(d, { bar: BARS.captions('Style'), pane: { content: capStyle() } }),
  '03b-captions-color': d => base(d, { stage: { t: 9, captions: true, litColor: customHex }, bar: BARS.captions('Color'), pane: { content: capColor() } }),
  '03c-line-editor': d => base(d, { play: { t: 8.3, tenths: true, undo: true }, stage: { t: 8.5, captions: true }, editor: { content: lineEditor() } }),
  '03d-captions-generating': d => base(d, {
    stage: { t: 9, captions: false }, play: { t: 9 }, track: { now: 9, scale: 32, items: ITEMS, cap: 'listening', progress: 40 },
    bar: BARS.captions('Lines', 'off'), pane: { content: linesListening() },
  }),
  '04-cover-layout': d => base(d, { stage: { kind: 'cover' }, play: { t: 12, playOff: true, undo: true }, bar: BARS.cover('Layout'), pane: { content: coverLayout(d) } }),
  '04b-cover-text': d => base(d, { stage: { kind: 'cover' }, play: { t: 12, playOff: true, undo: true }, bar: BARS.cover('Text'), pane: { content: coverText() } }),
  '04c-cover-color': d => base(d, { stage: { kind: 'cover' }, play: { t: 12, playOff: true, undo: true }, bar: BARS.cover('Color'), pane: { content: coverColor() } }),
  '05-frame-shape': d => base(d, { stage: { kind: 'frame', rotate: 0, t: 9, captions: true }, bar: BARS.frame('Shape'), pane: { content: frameShape() } }),
  '05b-frame-rotate': d => base(d, { stage: { kind: 'frame', rotate: -4, t: 9, captions: true }, bar: BARS.frame('Rotate'), pane: { content: frameRotate() } }),
  '06-overlay-selected': d => base(d, {
    stage: { t: 5, captions: true, broll: { pic: 'latte', sel: true } }, play: { t: 5, undo: true },
    track: { now: 5, scale: 32, items: ITEMS, sel: 1, cap: 'blocks', dim: 'captions' }, bar: BARS.overlay(true),
    notice: { text: 'Drag to move. Pinch to size. Drag a corner to crop.' },
  }),
  '06b-overlay-empty': d => base(d, {
    play: { t: 9 }, track: { now: 9, scale: 32, items: [], ovEmpty: 'plus', cap: 'blocks', dim: 'captions' }, bar: BARS.overlay(false),
    notice: { text: 'Show a photo or video over your take. Your voice keeps playing.' },
  }),
  '07-layout-dual': d => base(d, {
    stage: { kind: 'dual', t: 9, captions: true }, bar: BARS.layout(), pane: { content: layoutContent() },
    notice: { text: 'The back camera stopped at 0:42. After that, only your face shows.' },
  }),
};
const PANES = ['03a-captions-style', '03b-captions-color', '03c-line-editor', '03d-captions-generating', '04-cover-layout', '04b-cover-text', '04c-cover-color', '05-frame-shape', '05b-frame-rotate', '07-layout-dual'];

// 08: the Export sheet over the page; "Stored only on this iPhone..." is its first line
function exportSheet(d) {
  const row = (t, sub, right, last) => `<div class="row" style="position:relative;height:52px;padding:0 14px;align-items:center">
    <div class="col" style="flex:1;gap:1px"><span style="${ty('row', C.t1)}">${t}</span><span style="${ty('captionMedium', C.t2)}">${sub}</span></div>${right}
    ${last ? '' : `<div class="abs" style="left:14px;right:0;bottom:0;height:1px;background:${C.line}"></div>`}</div>`;
  return `<div class="abs" style="inset:0;background:rgba(0,0,0,0.45);z-index:40"></div>
  <div class="abs col" id="sheet" style="left:0;bottom:0;width:${d.w}px;background:${C.camBg};border-radius:${RAD}px ${RAD}px 0 0;z-index:41;padding:6px 16px ${16 + d.bottom}px">
    <div class="row" style="position:relative;height:44px;align-items:center"><span style="${ty('subheadline', C.acc, 'font-weight:500')}">Cancel</span>
      <div class="abs center" style="inset:0;pointer-events:none"><span style="font-family:'Bricolage Grotesque';font-weight:600;font-size:16px;color:#fff">Export</span></div></div>
    <div class="row" id="stored" style="margin-top:8px"><span style="${ty('footnote', C.t2)}">Stored only on this iPhone. Saving to Photos keeps a copy.</span></div>
    <div class="col" style="margin-top:12px;border-radius:${RAD}px;background:${C.ctl}">
      ${row('Quality', 'Saves and shares in 1080p.', `<span style="${ty('row', C.t2)}">1080p</span>`)}
      ${row('Captions', 'Spotlight, in the video', toggle(true))}
      ${row('Cover image', 'Also saved to Photos as a picture.', toggle(true), true)}</div>
    <div class="row center" style="margin-top:16px;height:44px;gap:8px;border-radius:${RAD}px;background:${C.acc}">${sym('arrow.down.to.line', 18, C.ink, 'bold')}<span style="${ty('subheadlineBold', C.ink)}">Save to Photos</span></div>
    <div class="row center" style="margin-top:8px;height:44px;gap:8px;border-radius:${RAD}px;background:${C.ctl}">${sym('square.and.arrow.up', 18, C.t1, 'bold')}<span style="${ty('subheadlineBold', C.t1)}">Share</span></div>
    <div class="row center" style="margin-top:8px;height:30px;gap:5px">${sym('doc.text', 14, C.acc)}<span style="${ty('rowSemi', C.acc)}">Share captions file</span></div>
    <div style="margin:4px 16px 0;text-align:center;${ty('captionMedium', C.t2)}">For YouTube and other sites. Upload it with a video saved without captions.</div></div>`;
}

// ================================================================ the board: the preview's height on four phones, and today against new
const zoom = (html, s, w, h) => `<div style="position:relative;width:${w * s}px;height:${h * s}px;flex:none;overflow:hidden;border-radius:10px;box-shadow:0 0 0 1px #333"><div class="zoomwrap" style="transform:scale(${s})">${html}</div></div>`;
const bracket = (y0, y1, s, color = C.ann) => `<div class="abs" style="left:-16px;top:${y0 * s}px;width:10px;height:${(y1 - y0) * s}px;border:2px solid ${color};border-right:none"></div>`;
const tagStyle = "font:700 13px/1.3 'Plus Jakarta Sans';color:#fff";
function board() {
  const Z = 0.62;
  const phones = PHONES.map(d => {
    const g = geo(d), share = Math.round(g.stageH / d.h * 100);
    return `<div class="col" style="gap:10px;align-items:flex-start"><div style="position:relative;margin-left:18px">${zoom(page(S['01-no-tool'](d)), Z, d.w, d.h)}${bracket(g.stageTop, g.stageTop + g.stageH, Z)}
        <div class="abs" style="left:${d.w * Z + 10}px;top:${(g.stageTop + g.stageH / 2) * Z - 30}px;width:150px">
          <div style="font:800 28px/1 'Plus Jakarta Sans';color:${C.ann}">${g.stageH}</div><div style="${tagStyle};color:${C.ann}">pt preview, ${share}%</div>
          <div class="board-p" style="margin-top:4px">first draft: ${g.stageH - 16}<br>picture ${Math.round(g.stageH * 9 / 16)} x ${g.stageH}<br>iOS 18: ${g.stageH + 6}</div></div></div>
      <div style="margin-left:18px;${tagStyle}">${d.label}</div>
      <div class="board-p" style="margin-left:18px;max-width:${d.w * Z}px">${d.top} safe, 54 bar, preview, 36 play, 196 track, 64 strip, ${d.bottom} home</div></div>`;
  }).join('');
  const d = P402, g = geo(d);
  const shot = (src, y0, y1, label, sub, color) => `<div class="col" style="gap:10px"><div style="position:relative;margin-left:18px">
      <div style="width:${d.w * Z}px;height:${d.h * Z}px;border-radius:10px;overflow:hidden;box-shadow:0 0 0 1px #333;background:url(${src}) 0 0/100% 100%"></div>${bracket(y0, y1, Z, color)}
      <div class="abs" style="left:-2px;top:${(y0 + (y1 - y0) / 2) * Z - 16}px;transform:translateX(-100%);padding-right:22px"><div style="font:800 24px/1 'Plus Jakarta Sans';color:${color}">${y1 - y0}</div></div></div>
      <div style="margin-left:18px;${tagStyle}">${label}</div><div class="board-p" style="margin-left:18px;max-width:${d.w * Z}px">${sub}</div></div>`;
  const live = (o, label, sub) => `<div class="col" style="gap:10px"><div style="position:relative;margin-left:18px">${zoom(page(o), Z, d.w, d.h)}${bracket(g.stageTop, g.stageTop + g.stageH, Z, C.acc)}
      <div class="abs" style="left:-2px;top:${(g.stageTop + g.stageH / 2) * Z - 16}px;transform:translateX(-100%);padding-right:22px"><div style="font:800 24px/1 'Plus Jakarta Sans';color:${C.acc}">${g.stageH}</div></div></div>
      <div style="margin-left:18px;${tagStyle}">${label}</div><div class="board-p" style="margin-left:18px;max-width:${d.w * Z}px">${sub}</div></div>`;
  return `<div class="col" style="padding:48px 56px;gap:44px;background:#0E0E0E;width:1840px">
    <div class="col" style="gap:8px"><div class="board-title">Edit layout: one preview height</div>
      <div class="board-p" style="max-width:1100px;font-size:14px">The preview takes what is left after parts that are the same on every phone: the 54 top bar, the 36 playback row, the 196 track (ruler 20, filmstrip 56, three 36 lanes) and the 64 tool strip. A tool swaps the strip for its own 64 bar, and a sub-tool's pane covers the track only, so the number in blue is the preview on every screen of the page. The slimmer strip gives the preview 16 more than the first draft. Drawn at 62%, no tool, the take with captions and two overlays.</div></div>
    <div class="row" style="gap:120px;align-items:flex-start;padding-left:70px">${phones}</div>
    <div style="height:1px;background:#333"></div>
    <div class="col" style="gap:8px"><div class="board-title" style="font-size:22px">402 x 874: today against the new layout</div>
      <div class="board-p" style="max-width:1100px;font-size:14px">Today (the app as built, simulator screenshots) the picture is 440 with no tool and drops to 292 the moment a tool opens. New: 428 with no tool and 428 with any tool or pane open. No tool gives up 12; every pane gains 136.</div></div>
    <div class="row" style="gap:96px;align-items:flex-start;padding-left:70px">
      ${shot('../current/01-edit-no-tool.png', 116, 556, 'Today, no tool', 'Summary, star and the stored line under the track.', C.t2)}
      ${shot('../current/02-broll-pane-open.png', 116, 408, 'Today, a pane open (B-Roll)', 'The picture shrinks by 148 pt.', C.rec)}
      <div style="width:60px"></div>
      ${live(S['01-no-tool'](d), 'New, no tool', 'Ruler with the time at its left, filmstrip, Overlay and Captions lanes, Music room.')}
      ${live(S['03b-captions-color'](d), 'New, Captions Color open', 'The pane covers the track; the Captions bar stays below. The picture does not move.')}
    </div></div>`;
}

export const SCREENS = [
  phone('01-no-tool', 'No tool', page(S['01-no-tool'](P402))),
  phone('01b-no-tool-se', 'No tool, SE, empty lanes', page(S['01b-no-tool-se'](SE)), SE),
  phone('01c-no-tool-pro-max', 'No tool, 440 x 956', page(S['01-no-tool'](P440)), P440),
  ...['02-trim', '02b-undone', '03-captions', '03a-captions-style', '03b-captions-color', '03c-line-editor', '03d-captions-generating',
    '04-cover-layout', '04b-cover-text', '04c-cover-color', '05-frame-shape', '05b-frame-rotate', '06-overlay-selected', '06b-overlay-empty', '07-layout-dual']
    .map(id => phone(id, id, page(S[id](P402)))),
  phone('03e-captions-se', 'Captions bar on the SE, scrolling', page(S['03-captions'](SE)), SE),
  phone('08-export-sheet', 'Export sheet', page({ ...S['01-no-tool'](P402), sheet: exportSheet(P402) })),
  { id: '09-board-preview-heights', name: 'Preview heights', w: 1840, h: 'auto', scale: 2, html: board() },
  // measured on the SE, not exported
  ...PANES.map(id => ({ ...phone('se-' + id, id + ' on SE', page(S[id](SE)), SE), measureOnly: true })),
];

// ---- contrast pairs: [name, ratio, need (0 = information only)]
export function contrast() {
  const K = [0, 0, 0], bg = rgb('#1A1A1A'), w = [255, 255, 255], face = rgb('#434343'), acc = rgb('#F0B449');
  return [
    ['"+ Overlay" / "+ Captions": camText2 on black', ratio(over(w, 0.79, K), K), 4.5],
    ['Empty lane dashed edge: camText3 on black (non-text)', ratio(over(w, 0.45, K), K), 3],
    ['Time tag length "/ 0:24": camText2 on black', ratio(over(w, 0.79, K), K), 4.5],
    ['Ruler numbers: camText2 on black', ratio(over(w, 0.79, K), K), 4.5],
    ['Undo and Redo: camText on black (non-text)', ratio(w, K), 3],
    ['Undo and Redo with no step: camText3 on black (disabled, exempt)', ratio(over(w, 0.45, K), K), 0],
    ['Notice words: camText on #434343', ratio(w, face), 4.5],
    ['Trim handles: accent on black (non-text)', ratio(acc, K), 3],
    ['Block words: camText on a block #2E2E2E', ratio(w, rgb('#2E2E2E')), 4.5],
    ['Playing block: accentInk on accent', ratio(rgb('#2E2008'), acc), 4.5],
    ['Strip and bar labels (11): camText2 on camBg', ratio(over(w, 0.79, bg), bg), 4.5],
    ['Selected item label (11) and glyph: accent on camBg', ratio(acc, bg), 4.5],
    ['Selected against unselected: accent vs camText2, both on camBg (information)', ratio(acc, over(w, 0.79, bg)), 0],
    ['"<<": camText on camBg (non-text)', ratio(w, bg), 3],
    ['Bar item with nothing to act on: camText3 on camBg (disabled, exempt)', ratio(over(w, 0.45, bg), bg), 0],
    ['Dimmed lane words: camText at 40% over black (inactive, exempt)', ratio(over(w, 0.4, K), K), 0],
    ['Export pill: #1A1A1A on white', ratio(bg, w), 4.5],
    ['Export sheet stored line: camText2 on camBg', ratio(over(w, 0.79, bg), bg), 4.5],
  ];
}
