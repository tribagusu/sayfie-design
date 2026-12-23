// screens.mjs - every export: id, size, scale and html. Phones at 3x, boards at 2x.
import { C, DEV, ty, sys, sym, ann, phone, splitScreen, pill, savedLine, barRow, chevron, recordFace, SENTENCES } from './lib.mjs';

const SAVED3 = 'Sentence 3 is saved. Breathe, then carry on.';
const s1 = { stage: 'ready', idx: 0, saved: 0, bar: { page: 'tools-only' }, guidance: pill('How Split take works', 'questionmark.circle'), face: 'record', captionText: 'Record' };
const s2 = { stage: 'recording', idx: 0, saved: 0, bar: null, guidance: null, face: 'stop', captionText: 'Stop' };
const s3 = d => ({ stage: 'ready', idx: 3, saved: 3, bar: { page: 'sentences', n: 3 }, guidance: savedLine(SAVED3, 'L', d.w - 32), face: 'record', captionText: 'Record' });
const s4 = d => Object.assign(s3(d), { bar: { page: 'tools', n: 3 } });
const s6 = d => Object.assign(s3(d), { z: 'AX5', bar: { page: 'sentences', n: 3, z: 'XL' }, guidance: savedLine('Sentence 3 is saved.', 'AX2', d.w - 32) });

const P = (id, name, d, s) => ({ id, name, w: d.w, h: d.h, scale: 3, html: phone(d, splitScreen(d, s)) });

// ---- board helpers
const H = (t, sub) => `<div style="${ty('headline', '#fff')}">${t}</div>${sub ? `<div style="${ty('subheadlineMedium', C.t2, 'margin-top:6px;max-width:1100px')}">${sub}</div>` : ''}`;
const note = (t, w) => `<div style="${ty('footnote', C.t2, 'margin-top:10px;' + (w ? 'width:' + w + 'px' : ''))}">${t}</div>`;
const label = t => `<div style="${ty('footnoteStrong', C.ann, 'margin-bottom:8px;letter-spacing:0.3px')}">${t}</div>`;
// The phone's bottom from `from` pt above the screen's bottom edge, as a crop.
function crop(d, s, from, w) {
  return `<div style="position:relative;width:${d.w}px;height:${from}px;overflow:hidden;border-radius:14px;flex:none">
    <div style="position:absolute;left:0;top:${-(d.h - from)}px">${phone(d, splitScreen(d, s))}</div></div>`;
}
// A band strip: the row on the band, 8 pt above and below.
function strip(w, bar, extra) {
  return `<div style="position:relative;width:${w}px;height:72px;background:url(assets/images/camera-portrait.png) center 85%/cover;border-radius:10px;overflow:hidden;flex:none">
    <div class="abs" style="inset:0;background:rgba(0,0,0,0.6)"></div><div class="abs" style="inset:0;background:rgba(26,26,26,0.85)"></div>
    <div class="abs" style="left:0;top:8px">${barRow(w, bar)}</div>${extra || ''}</div>`;
}
const board = (body, w) => `<div style="width:${w}px;padding:40px;background:#0E0E0E">${body}</div>`;

// ---- 05: how a first-time user learns the chevrons
function hintBoard() {
  const d = DEV.i16;
  const base = s3(d);
  const f = (sOver, t, txt) => `<div class="col" style="width:393px;flex:none">${label(t)}${crop(d, Object.assign({}, base, { idx: 1, saved: 1, guidance: savedLine('Sentence 1 is saved. Breathe, then carry on.', 'L', 361) }, sOver), 300)}${note(txt, 393)}</div>`;
  const frames = [
    f({ bar: { page: 'tools', n: 1 } }, '1. STOP, 0.0 S', 'The first sentence saves. The band fades back in with the tools where they were; the tiles move in to make room for the dim < and > at the edges.'),
    f({ bar: { page: { mid: 0.5 }, n: 1 } }, '2. 0.3 S TO 0.65 S', 'The tools slide out to the left and Play 1, Redo 1 and Finish slide in from the right, between the chevrons. The chevrons do not move.'),
    f({ bar: { page: 'sentences', n: 1, chev: 'pulse' } }, '3. 0.65 S TO 1.45 S, THE PULSE', 'Both chevrons pulse once together: up to saffron at 115% with a soft glow, then back down (0.8 s, ease in out).'),
    f({ bar: { page: 'sentences', n: 1 } }, '4. FROM 1.45 S, FOR GOOD', 'Dim again (white 35%). Nothing stays lit and nothing is remembered as "unseen": the pulse plays once per install, then never again.'),
  ].join('');
  const body = `${H('How a first-time user learns the chevrons (issue #201, revised)', 'No text card: the first switch is shown as motion. The tools visibly slide away between the two chevrons, then both chevrons pulse once and go back to dim. Only on the first saved sentence, once per install; every later save swaps the numbers in place.')}
    <div class="row" style="gap:28px;margin-top:28px">${frames}</div>
    <div class="row" style="gap:28px;margin-top:28px">
      <div style="width:540px">${label('REDUCE MOTION')}${note('No slide and no scale: the tools cross-fade to the sentence buttons (0.2 s), and the chevrons brighten to saffron and back once by opacity alone (0.8 s).', 540)}</div>
      <div style="width:540px">${label('VOICEOVER')}${note('The first save announces once: "Sentence 1 saved. Sentence 2 of 9. The camera tools are behind Show tools." Later announcements are as today.', 540)}</div>
      <div style="width:540px">${label('WHY THIS')}${note('One visible slide shows where the tools went, and the pulse points at the two things that bring them back. A lasting saffron mark was dropped by the founder: dim chevrons keep the eye on the tiles.', 540)}</div>
    </div>`;
  return { id: '05-transition-hint-board', name: 'transition hint', w: 1720, h: 'auto', scale: 2, html: board(body, 1720) };
}

// ---- 00: the parts
function partsBoard() {
  const W = 393;
  const sec = (t, inner) => `<div style="margin-top:36px">${label(t)}${inner}</div>`;
  const pages = `<div class="row" style="gap:28px;flex-wrap:wrap">
    <div>${strip(W, { page: 'tools-only' })}${note('A. Before the first saved sentence: the tools as today, 16 pt side margins, 4 tiles of 90.25 pt. No chevrons.', W)}</div>
    <div>${strip(W, { page: 'sentences', n: 3 })}${note('B. A sentence saved: Play N, Redo N, Finish (101.7 pt each) between a dim < and > (44 x 56 pt each, flush with the screen\'s edges). N is the last recorded sentence.', W)}</div>
    <div>${strip(W, { page: 'tools', n: 3 })}${note('C. The other page: the same 4 tools at 76.25 pt each. Tap either chevron or swipe either way on the bar for B.', W)}</div>
    <div>${strip(375, { page: 'tools', n: 3, z: 'XL' })}${note('C on the iPhone SE (375) at xLarge, the labels\' cap: tiles 71.75 pt, "Darkness" 66.5 pt, so it fits with 5 pt to spare.', 375)}</div></div>`;
  const hand = (x, dir) => `<div class="abs" style="left:${x}px;top:30px;opacity:0.95">${sym('hand.point.up.left.fill', 34, '#fff')}</div><div class="abs" style="left:${dir > 0 ? x + 36 : x - 74}px;top:40px;width:70px;height:2px;background:${C.ann}"></div>` +
    (dir > 0 ? `<div class="abs" style="left:${x + 100}px;top:35px;border-left:10px solid ${C.ann};border-top:6px solid transparent;border-bottom:6px solid transparent"></div>` : `<div class="abs" style="left:${x - 82}px;top:35px;border-right:10px solid ${C.ann};border-top:6px solid transparent;border-bottom:6px solid transparent"></div>`);
  const states = `<div class="row" style="gap:28px;flex-wrap:wrap">
    <div>${strip(W, { page: 'sentences', n: 3, playDim: true })}${note('Play N waits (camText3) while its clip is still being written (pendingClip), as Play does today.', W)}</div>
    <div>${strip(W, { page: 'sentences', n: 9, finishAccent: true })}${note('Every sentence saved: Finish in saffron (accent icon, footnoteStrong label). The panel above keeps "All 9 sentences are saved." and Play all.', W)}</div>
    <div>${strip(W, { page: { mid: 0.32 }, n: 3 }, hand(180, -1))}${note('Swipe either way on the bar: the pages follow the finger and the other page comes in from the side the finger leaves. Past 60 pt, or a flick, it switches; less springs back. Horizontal only (2 : 1), as the box\'s sentence swipe.', W)}</div>
    <div>${strip(W, { page: 'sentences', n: 3, pressedChev: 'right', touch: true })}${note('Touch areas (outlined): each chevron 44 x 56 pt, the whole column. Pressed: the camControl face and the glyph at full white.', W)}</div></div>`;
  const chevBox = (dir, st, t) => `<div class="col" style="align-items:center;gap:8px"><div style="width:96px;height:112px;border-radius:10px;background:#262626;display:flex;align-items:center;justify-content:center"><div style="transform:scale(2);transform-origin:center">${chevron(dir, st)}</div></div><span style="${ty('captionMedium', C.t2, 'text-align:center;width:120px')}">${t}</span></div>`;
  const chev = `<div class="row" style="gap:20px;align-items:flex-start">
    ${chevBox('left', 'dim', 'Rest: white 35%')}${chevBox('right', 'pressed', 'Pressed')}${chevBox('right', 'pulse', 'Pulse peak, first time only (05)')}${chevBox('up', 'dim', 'Landscape: up at the column\'s top')}${chevBox('down', 'dim', 'Landscape: down at its bottom')}
    <div style="width:560px;margin-left:12px">${note('chevron.left and chevron.right, 15 pt bold (landscape chevron.up and chevron.down, 15 pt semibold), in white at 35%: low emphasis, so the eye goes to the tiles. Each sits in a 44 pt wide column the bar\'s full 56 pt tall, flush with the screen\'s edge (landscape: 44 pt tall, the column\'s 76 pt wide). Both do the same thing: show the other page. No page dots: with two pages and both arrows always on, the tiles themselves say which page this is, and dots would be a third dim mark to read.', 560)}</div></div>`;
  const face = (f, cap, vo) => `<div class="col" style="align-items:center;gap:8px;width:150px"><div style="padding:14px;border-radius:12px;background:url(assets/images/camera-portrait.png) center/cover">${recordFace(f)}</div><span style="${sys(600, 13, '#fff')}">${cap}</span><span style="${ty('captionMedium', C.t2, 'text-align:center')}">${vo}</span></div>`;
  const faces = `<div class="row" style="gap:20px;align-items:flex-start">
    ${face('record', 'Record', 'VO "Record sentence 4"')}${face('stop', 'Stop', 'VO "Stop, sentence 4"')}${face('stopReplacing', 'Stop', 'VO "Stop, sentence 2". Saffron: replaces a recording (was the saffron Pause)')}${face('recordAgain', 'Record again', 'Visible words unchanged. VO "Record sentence 2 again"')}
    <div style="width:520px;margin-left:12px">${note('#200: Pause becomes Stop and Resume becomes Record. The Stop face is Full take\'s (.stop: a 28 pt red square, radius 6, on the see-through plate), so both cameras stop the same way. A replacing clip keeps its saffron, now as a square (a new RecordFace.stopReplacing). The .pause and .pauseReplacing faces have no other user and can go.', 520)}</div></div>`;
  const vo = [
    ['Saved line', '"Sentence 3 is saved. Breathe, then carry on." (static text)'],
    ['Play 3', 'label "Play sentence 3", hint "Plays your recording of sentence 3."'],
    ['Redo 3', 'label "Redo sentence 3", hint "Goes back to sentence 3."'],
    ['Finish', 'label "Finish", value "joins 3 sentences", hint "Joins your sentences into one video."'],
    ['>', 'button, label "Show tools", hint "Shows Size, Speed, Darkness and More." The < is hidden from VoiceOver: same action, one stop.'],
    ['Flip', '"Flip camera" (unchanged)'],
    ['Record', 'label "Record sentence 4", hint "Records this sentence." (unchanged)'],
    ['Listen', '"Listen" (unchanged)'],
  ].map(([a, b], i) => `<div class="row" style="gap:12px;margin-top:6px"><span style="${ty('footnoteStrong', C.ann, 'width:22px')}">${i + 1}</span><span style="${ty('footnoteStrong', '#fff', 'width:110px')}">${a}</span><span style="${ty('footnote', C.t2)}">${b}</span></div>`).join('');
  const body = `${H('Split take\'s bar: the parts (issues #200 and #201, revised)', 'Once a sentence is saved, the tool row becomes two pages between a dim < at the left edge and a dim > at the right edge. Same tile, type, band and spacing as the tools (CameraToolRow, CameraBottomMetrics), so Full take and Split take stay one family.')}
    ${sec('THE TWO PAGES', pages)}${sec('SENTENCE PAGE STATES, THE SWIPE AND THE TOUCH AREAS', states)}${sec('THE CHEVRONS', chev)}${sec('THE RECORD BUTTON (#200)', faces)}
    ${sec('VOICEOVER ORDER, SENTENCE PAGE (TOOLS PAGE: SIZE, SPEED, DARKNESS, MORE, THEN > AS "SHOW SENTENCE CONTROLS")', `<div style="max-width:1100px">${vo}</div>`)}`;
  return { id: '00-parts-board', name: 'parts', w: 1800, h: 'auto', scale: 2, html: board(body, 1800) };
}

const i = DEV.i16, se = DEV.se, l = DEV.land;
export const SCREENS = [
  partsBoard(),
  P('01-before-first-sentence-393', 'before first sentence', i, s1),
  P('01b-before-first-sentence-se-375', 'before first sentence SE', se, s1),
  P('02-recording-sentence-1-393', 'recording sentence 1', i, s2),
  P('02b-recording-sentence-1-se-375', 'recording sentence 1 SE', se, s2),
  P('03-sentence-3-saved-393', 'sentence 3 saved', i, s3(i)),
  P('03b-sentence-3-saved-se-375', 'sentence 3 saved SE', se, s3(se)),
  P('04-tools-view-393', 'tools view', i, s4(i)),
  P('04b-tools-view-se-375', 'tools view SE', se, s4(se)),
  hintBoard(),
  P('06-sentence-3-saved-ax5-393', 'AX5', i, s6(i)),
  P('06b-ax5-large-content-viewer-393', 'AX5 large content viewer', i, Object.assign(s6(i), { hud: { icon: 'arrow.counterclockwise', label: 'Redo 3' } })),
  P('06c-sentence-3-saved-ax5-se-375', 'AX5 SE', se, s6(se)),
  P('07-landscape-sentence-3-saved-852', 'landscape saved', l, { stage: 'ready', idx: 3, saved: 3, bar: { page: 'sentences', n: 3 }, guidance: savedLine(SAVED3, 'L', 280), face: 'record', captionText: 'Record' }),
  P('07b-landscape-tools-view-852', 'landscape tools', l, { stage: 'ready', idx: 3, saved: 3, bar: { page: 'tools', n: 3 }, guidance: savedLine(SAVED3, 'L', 280), face: 'record', captionText: 'Record' }),
];
