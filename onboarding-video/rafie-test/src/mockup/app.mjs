// app.mjs - the app's screens as clean, simplified illustrations of the built UI (dark, saffron, the sample's real words), drawn at
// their real size (414 pt wide, XR) so a video frame can show a 3:4 window of them. The face in every preview is the illustrated character.
import { C, RAD, ty, sys, sym, esc, P, home, DEV, SAMPLE } from './lib.mjs';
// inside a video the status bar's words are left out (a status bar inside the page's own would confuse); the camera notch stays, it is what the script sits under
const statusBar = () => `<div class="abs" style="left:103px;top:-1px;width:208px;height:31px;background:#000;border-radius:0 0 20px 20px"></div>`;
import * as Ch from './character.mjs';

const W = 414, H = 896;
const svgAbs = (x, y, w, h, inner, extra) => `<svg class="abs" style="left:${x}px;top:${y}px;${extra || ''}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;
const disc = (x, y, s, inner, bg) => P(x, y, s, s, `border-radius:50%;background:${bg || 'rgba(28,28,28,0.62)'};display:flex;align-items:center;justify-content:center`, inner);

// the front camera's picture: her room and her, head and shoulders (the record screen's preview)
export function preview(w, h, o) {
  o = o || {};
  const tall = h / w > 1.9;
  return svgAbs(0, 0, w, h, Ch.room(w, h, tall ? { unit: w / 300, shelfX: w * 0.04, shelfW: w * 0.24, shelfY: h * 0.30, plantX: w * 0.88, plantY: h * 0.52 } : { unit: w / 300, shelfY: h * 0.36, plantY: h * 0.62 })
    + Ch.front({ x: w / 2, y: o.faceY ?? (tall ? h * 0.47 : h * 0.53), s: o.s ?? (tall ? 1.45 : 1.3), gaze: o.gaze, mouth: o.mouth }));
}

// teleprompter text as built: SF Regular, white, each sentence on its own line, left aligned, clipped by the box
function prompter(sentences, o) {
  return `<div class="abs" style="left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px;overflow:hidden">
    <div style="transform:translateY(${-(o.scroll || 0)}px);padding:14px 12px 0 14px">${sentences.map(t => `<div style="${sys(400, o.size || 31, '#fff', 'line-height:1.08;letter-spacing:-0.2px')}">${esc(t)}</div>`).join('')}</div></div>`;
}
const BOX = { x: 140, y: 132, w: 258, h: 168 };

// ---- Record screen, Full take. state: recording | ready. Recording: the red timer pill, the script box without its edge, Stop;
// no word is ever lit (Pause on silence uses the sound level only, nothing in the app follows words while recording).
export function record(o) {
  o = o || {};
  const rec = o.state !== 'ready';
  const box = rec ? '' : P(BOX.x, BOX.y, BOX.w, BOX.h, `border-radius:12px;background:rgba(0,0,0,0.18);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.45)`);
  const pill = rec ? P(171, 71, 72, 30, `border-radius:15px;background:${C.recPill};display:flex;align-items:center;justify-content:center;gap:6px`,
    `<span style="width:8px;height:8px;border-radius:50%;background:#fff"></span><span style="${sys(600, 16, '#fff', 'font-variant-numeric:tabular-nums')}">${o.time || '0:03'}</span>`) : '';
  const mic = rec ? '' : disc(354, 64, 44, sym('mic.fill', 19, '#fff'));
  const knob = P(171, 575, 72, 104, `border-radius:36px;background:rgba(20,16,12,0.55);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,0.7);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:14px 0`,
    `${sym('chevron.up', 12, 'rgba(255,255,255,0.8)')}${sym('play.fill', 15, 'rgba(255,255,255,0.8)')}${sym('chevron.down', 12, 'rgba(255,255,255,0.8)')}`);
  const tools = rec ? '' : P(0, 690, W, 76, `background:${C.camBg}`, `<div class="row" style="justify-content:space-around;padding:10px 16px 0">${[['textformat.size', 'Size'], ['gauge.with.dots.needle.33percent', 'Speed'], ['circle.lefthalf.filled', 'Darkness'], ['circle.grid.2x2.fill', 'More']]
    .map(([g, l]) => `<div class="col center" style="gap:6px;width:76px">${sym(g, 21, '#fff')}<span style="${ty('subheadlineMedium', '#fff', '', true)}">${l}</span></div>`).join('')}</div>`);
  const bottomBg = rec ? '' : P(0, 766, W, 130, `background:${C.camBg}`);
  const recBtn = P(171, 766, 72, 72, `border-radius:50%;box-shadow:inset 0 0 0 3px rgba(255,255,255,0.28);display:flex;align-items:center;justify-content:center`,
    rec ? `<span style="width:28px;height:28px;border-radius:6px;background:${C.rec}"></span>` : `<span style="width:60px;height:60px;border-radius:50%;background:${C.rec}"></span>`);
  const flip = disc(95, 780, 44, sym('arrow.triangle.2.circlepath', 20, '#fff'), rec ? 'rgba(28,28,28,0.5)' : 'rgba(255,255,255,0.08)');
  const text = o.sentences || SAMPLE.slice(1, 4);
  return `<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#000">${o.previewHtml ?? preview(W, H, o)}
    ${bottomBg}${box}${prompter(text, { ...BOX, scroll: o.scroll })}${rec ? '' : P(BOX.x - 14, BOX.y + BOX.h - 14, 28, 28, 'border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center', sym('arrow.up.left.and.arrow.down.right', 12, '#000'))}
    ${disc(16, 64, 44, sym('xmark', 18, '#fff', 'semibold'))}${pill}${mic}${knob}${tools}${recBtn}${flip}${o.bare ? '' : statusBar(DEV.xr) + home(DEV.xr)}${o.over || ''}</div>`;
}

// ---- Split take, on the sample. state: recording (one sentence, timer, Pause) | saved (the next sentence, the pager, the dots, the saved panel)
export function splitTake(o) {
  const rec = o.state === 'recording';
  const n = SAMPLE.length, cur = o.current;
  const dotsW = 231, wide = 24, gap = 3, thin = (dotsW - wide - gap * (n - 1)) / (n - 1);
  const dots = rec ? '' : `<div class="abs row" style="left:155px;top:349px;width:${dotsW}px;height:12px;align-items:center;gap:${gap}px">${SAMPLE.map((_, i) =>
    `<span style="flex:none;width:${i === cur ? wide : thin}px;height:${i === cur ? 6 : 4}px;border-radius:3px;background:${i < o.saved ? C.green : i === cur ? '#fff' : 'rgba(255,255,255,0.3)'}"></span>`).join('')}</div>`;
  const pager = rec ? '' : `${disc(150, 301, 30, sym('chevron.left', 12, '#fff'), 'rgba(28,28,28,0.62)')}<div class="abs" style="left:180px;top:307px;width:181px;text-align:center;${ty('subheadline', C.t2, '', true)}">Sentence ${cur + 1} of ${n}</div>${disc(361, 301, 30, sym('chevron.right', 12, '#fff'), 'rgba(28,28,28,0.62)')}`;
  const box = rec ? '' : P(BOX.x, BOX.y, BOX.w, BOX.h, `border-radius:12px;background:rgba(0,0,0,0.18);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.45)`) + disc(91, 132, 44, sym('pencil', 19, '#fff'));
  const pill = rec ? P(171, 71, 72, 30, `border-radius:15px;background:${C.recPill};display:flex;align-items:center;justify-content:center;gap:6px`,
    `<span style="width:8px;height:8px;border-radius:50%;background:#fff"></span><span style="${sys(600, 16, '#fff')}">${o.time || '0:02'}</span>`) : disc(16, 64, 44, sym('xmark', 18, '#fff', 'semibold'));
  const btn = (g, l) => `<div class="row center" style="height:36px;padding:0 14px;gap:8px;border-radius:${RAD}px;background:rgba(255,255,255,0.16)">${sym(g, 14, '#fff')}<span style="${ty('bodyStrong', '#fff', 'font-size:16px', true)}">${l}</span></div>`;
  const panel = rec ? '' : P(16, 546, 382, 132, `border-radius:12px;background:rgba(26,26,26,0.92)`, `<div class="col" style="align-items:center;gap:8px;padding:12px 0 0">
    <span style="${ty('subheadlineMedium', '#fff', 'font-size:15px', true)}">Sentence ${o.saved} is saved. Breathe, then carry on.</span>
    <div class="row" style="gap:8px">${btn('play.fill', 'Play ' + o.saved)}${btn('arrow.counterclockwise', 'Redo ' + o.saved)}</div>${btn('film', `Finish with ${o.saved} sentences`)}</div>`);
  const tools = rec ? '' : P(0, 690, W, 76, `background:${C.camBg}`, `<div class="row" style="justify-content:space-around;padding:10px 16px 0">${[['textformat.size', 'Size'], ['gauge.with.dots.needle.33percent', 'Speed'], ['circle.lefthalf.filled', 'Darkness'], ['circle.grid.2x2.fill', 'More']]
    .map(([g, l]) => `<div class="col center" style="gap:6px;width:76px">${sym(g, 21, '#fff')}<span style="${ty('subheadlineMedium', '#fff', '', true)}">${l}</span></div>`).join('')}</div>`) + P(0, 766, W, 130, `background:${C.camBg}`);
  const recBtn = P(171, 766, 72, 72, `border-radius:50%;box-shadow:inset 0 0 0 3px rgba(255,255,255,0.28);display:flex;align-items:center;justify-content:center`,
    rec ? sym('pause.fill', 28, '#fff') : `<span style="width:60px;height:60px;border-radius:50%;background:${C.rec}"></span>`)
    + `<div class="abs" style="left:157px;top:842px;width:100px;text-align:center;${ty('bodyStrong', '#fff', 'font-size:16px', true)}">${rec ? 'Pause' : 'Resume'}</div>`;
  return `<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#000">${preview(W, H, o)}
    ${box}${prompter([SAMPLE[cur]], { ...BOX })}${pill}${pager}${dots}${panel}${tools}${recBtn}
    ${disc(95, 780, 44, sym('arrow.triangle.2.circlepath', 20, '#fff'), 'rgba(28,28,28,0.5)')}${disc(275, 780, 44, sym('speaker.wave.2', 20, '#fff'), 'rgba(28,28,28,0.5)')}
    ${statusBar(DEV.xr)}${home(DEV.xr)}${o.over || ''}</div>`;
}

// ---- Listen on the sample, laid out for a 414 x 552 frame: bar, the reading text (current sentence white, the spoken word on saffron), the dock
export function listen(o) {
  const full = !!o.full, h = full ? H : 552, cur = o.current, word = o.word;
  const ny = full ? 14 : 0, dy = full ? 896 - 552 - 40 : 0;
  const sent = (t, i) => {
    if (i !== cur) return `<div style="${ty('reading', C.t2, 'line-height:1.62', true)}">${esc(t)}</div>`;
    const ws = t.split(' ');
    return `<div style="${ty('reading', '#fff', 'line-height:1.62', true)}">${ws.map((w, k) => { if (k !== word) return esc(w); const m = w.match(/^(.*?)([,.]?)$/);
      return `<span style="background:${C.acc};color:${C.ink};border-radius:4px;box-shadow:0 0 0 2px ${C.acc}">${esc(m[1])}</span>${m[2]}`; }).join(' ')}</div>`;
  };
  const tbtn = (g, s, bg, c) => `<div class="center" style="width:${s}px;height:${s}px;border-radius:50%;background:${bg}">${sym(g, s * 0.36, c)}</div>`;
  return `<div style="position:relative;width:${W}px;height:${h}px;overflow:hidden;background:#000">
    <div class="abs row" style="left:12px;top:${40 + ny}px;align-items:center;gap:6px">${sym('chevron.left', 19, C.acc)}<span style="${ty('bodyStrong', C.acc, '', true)}">My First Video</span></div>
    <div class="abs" style="left:184px;top:${40 + ny}px;${ty('button', '#fff', '', true)}">Listen</div>
    <div class="abs" style="right:18px;top:${38 + ny}px">${sym('person.wave.2', 22, C.acc)}</div>
    ${P(0, 80 + ny, W, 0.5, `background:${C.line}`)}
    <div class="abs col" style="left:20px;top:${(o.top ?? 92) + ny}px;width:374px;gap:16px">${SAMPLE.slice(1, full ? 8 : 6).map((t, i) => sent(t, i + 1)).join('')}</div>
    ${P(0, 352 + dy, W, 200 + (full ? 40 : 0), `background:${C.camBg};box-shadow:inset 0 0.5px 0 ${C.line}`)}
    <div class="abs row" style="left:0;top:${362 + dy}px;width:${W}px;justify-content:center;align-items:center;gap:34px">${tbtn('backward.end', 44, C.ctl, '#fff')}${tbtn(o.playing === false ? 'play.fill' : 'pause.fill', 58, C.acc, C.ink)}${tbtn('forward.end', 44, C.ctl, '#fff')}</div>
    <div class="abs row" style="left:20px;top:${430 + dy}px;height:32px;padding:0 12px;gap:7px;align-items:center;border-radius:${RAD}px;background:${C.ctl}">${sym('arrow.counterclockwise', 14, '#fff')}<span style="${ty('subheadline', '#fff', 'font-size:14px', true)}">Replay sentence</span></div>
    <div class="abs row" style="right:20px;top:${430 + dy}px;height:32px;width:160px;padding:2px;border-radius:${RAD}px;background:${C.ctl}">${['0.75×', '0.9×', '1×'].map(s => `<div class="center" style="flex:1;border-radius:6px;${s === '0.9×' ? 'background:#fff;' : ''}${ty('subheadline', s === '0.9×' ? '#000' : C.t2, 'font-size:14px', true)}">${s}</div>`).join('')}</div>
    ${statusBar(DEV.xr)}${full ? home(DEV.xr) : ''}</div>`;
}

// ---- Edit page (record 0134 layout): bar, preview with captions, transport, time, filmstrip, caption track, tool bar.
// tool: none | trim | captions | music ; music: the Music lane holds a track ; topLabel: 'Export' as built, 'Share' in the onboarding video only ; captionsWord: the lit word's index in "I feel a little nervous"; trimEnd: how far the end handle moved in (pt)
const CAP = ['I', 'feel', 'a', 'little', 'nervous'];
export function edit(o) {
  o = o || {};
  const trim = o.tool === 'trim', pv = { x: 83, y: 120, w: 248, h: 440 };
  // o.pic (Rafie test 02, this copy only): an image of the take for the preview and the filmstrip instead of the flat character
  const picImg = (w, h, pos) => `<img class="abs" src="${o.pic}" style="left:0;top:0;width:${w}px;height:${h}px;object-fit:cover;object-position:${pos || '50% 50%'}">`;
  const picture = `<div class="abs" style="left:${pv.x}px;top:${pv.y}px;width:${pv.w}px;height:${pv.h}px;overflow:hidden">${o.pic ? picImg(pv.w, pv.h, '50% 40%') : preview(pv.w, pv.h, { s: 0.95, faceY: pv.h * 0.43, mouth: 'talk' })}
    ${o.captions === false ? '' : `<div class="abs" style="left:0;top:${pv.h - 82}px;width:${pv.w}px;text-align:center;${ty('bodyStrong', '#fff', 'font-weight:800;font-size:19px;-webkit-text-stroke:3px #000;paint-order:stroke fill;letter-spacing:-0.2px', true)}">${CAP.map((w, i) => i === o.captionsWord ? `<span style="color:${C.acc}">${w}</span>` : w).join(' ')}</div>`}</div>`;
  const bar = `${P(18, 66, 44, 44, 'display:flex;align-items:center;justify-content:center', sym('xmark', 22, '#fff', 'semibold'))}
    <div class="abs" style="left:0;top:72px;width:${W}px;text-align:center;${ty('headline', '#fff', 'font-size:21px', true)}">Take 1</div>
    ${P(o.topLabel === 'Share' ? 337 : 329, 71, o.topLabel === 'Share' ? 60 : 68, 31, `border-radius:${RAD}px;background:${o.exportPressed ? '#C9C9C9' : '#fff'};display:flex;align-items:center;justify-content:center`, `<span style="${ty('headline', '#000', 'font-size:16px', true)}">${o.topLabel || 'Export'}</span>`)}`;
  const transport = `${P(20, 566, 30, 30, 'display:flex;align-items:center;justify-content:center', sym('arrow.up.left.and.arrow.down.right', 18, '#fff'))}
    ${P(192, 564, 30, 34, 'display:flex;align-items:center;justify-content:center', sym('play.fill', 22, '#fff'))}
    ${P(326, 566, 30, 30, 'display:flex;align-items:center;justify-content:center', sym('arrow.uturn.backward', 18, trim ? '#fff' : 'rgba(255,255,255,0.45)'))}${P(371, 566, 30, 30, 'display:flex;align-items:center;justify-content:center', sym('arrow.uturn.forward', 18, 'rgba(255,255,255,0.45)'))}`;
  const time = `<div class="abs" style="left:16px;top:598px;${ty('subheadline', '#fff', 'font-size:15px;font-variant-numeric:tabular-nums', true)}">${o.time || '0:04 / 0:12'}</div>
    ${['0:02', '0:04', '0:06', '0:08'].map((t, i) => `<div class="abs" style="left:${120 + i * 70}px;top:600px;${ty('captionMedium', C.t2, '', true)}">${t}</div>`).join('')}`;
  // filmstrip: little copies of her face
  const cell = 44, stripY = 622, stripH = 58, inL = trim ? 18 : 0, inR = trim ? 18 + (o.trimEnd || 0) : 0;
  const cells = Array.from({ length: 11 }, (_, i) => `<div class="abs" style="left:${i * cell - 20}px;top:0;width:${cell}px;height:${stripH}px;overflow:hidden">${o.pic ? picImg(cell, stripH, '50% 38%') : preview(cell, stripH, { s: 0.32, faceY: stripH * 0.48 })}</div>`).join('');
  const strip = `<div class="abs" style="left:0;top:${stripY}px;width:${W}px;height:${stripH}px;overflow:hidden">${cells}
    ${trim ? `<div class="abs" style="left:${W - inR}px;top:0;width:${inR}px;height:${stripH}px;background:rgba(0,0,0,0.6)"></div>` : ''}</div>`;
  const handles = trim ? `<div class="abs" style="left:${inL}px;top:${stripY - 2}px;width:${W - inL - inR}px;height:${stripH + 4}px;box-shadow:inset 0 2px 0 #fff, inset 0 -2px 0 #fff"></div>
    ${P(2, stripY - 2, 16, stripH + 4, `background:${C.acc};border-radius:4px 0 0 4px;display:flex;align-items:center;justify-content:center`, `<span style="width:2.5px;height:18px;border-radius:2px;background:${C.ink}"></span>`)}
    ${P(W - inR, stripY - 2, 16, stripH + 4, `background:${C.acc};border-radius:0 4px 4px 0;display:flex;align-items:center;justify-content:center`, `<span style="width:2.5px;height:18px;border-radius:2px;background:${C.ink}"></span>`)}` : '';
  const words = ['This is', 'my first', 'video in', 'English.', 'I feel', 'a little', 'nervous,', 'and that', 'is okay.'];
  const capY = o.lanes ? 688 : 735;
  const capTrack = `<div class="abs row" style="left:${-4}px;top:${capY}px;gap:3px">${words.map((w, i) => `<div style="height:30px;padding:0 8px;display:flex;align-items:center;border-radius:3px;background:${(i === 6 && !trim) ? C.acc : 'rgba(255,255,255,0.18)'};${ty('subheadline', (i === 6 && !trim) ? C.ink : '#fff', 'font-size:14px;white-space:nowrap', true)}">${w}</div>`).join('')}</div>`;
  const wave = Array.from({ length: 58 }, (_, i) => { const a = 4 + Math.round(9 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37))); return `<span style="flex:none;width:2px;height:${a * 2}px;border-radius:1px;background:rgba(255,255,255,0.55)"></span>`; }).join('');
  const musicLane = !o.lanes ? '' : o.music ? `<div class="abs row" style="left:0;top:724px;width:${o.musicW ?? W}px;height:30px;overflow:hidden;align-items:center;gap:3px;padding-left:8px;border-radius:0 3px 3px 0;background:rgba(255,255,255,0.18)">${sym('music.note', 13, '#fff', 'medium')}<span style="width:6px"></span>${wave}</div>`
    : `<div class="abs row" style="left:8px;top:727px;width:${W - 16}px;height:24px;align-items:center;padding-left:8px;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.45);${ty('subheadline', C.t2, 'font-size:12px;font-weight:600', true)}">+ Music</div>`;
  const playhead = P(205, 598, 3, o.lanes ? 160 : 172, 'background:#fff;border-radius:2px');
  const toolsList = [['scissors', 'Trim'], ['captions.bubble', 'Captions'], ['photo', 'Cover'], ['crop', 'Frame'], ['photo.on.rectangle.angled', 'Overlay']].concat(o.lanes ? [['music.note', 'Music']] : []);
  const tools = P(0, 800, W, 96, `background:${C.camBg}`, `<div class="row" style="padding:12px 8px 0;gap:0">${toolsList.map(([g, l]) => {
    const on = (trim && l === 'Trim') || (o.tool === 'captions' && l === 'Captions') || (o.tool === 'music' && l === 'Music'); const c = on ? C.acc : '#fff';
    return `<div class="col center" style="width:${o.lanes ? 56 : 58}px;margin:0 ${o.lanes ? 4 : 6}px;gap:6px">${sym(g, 25, c, g === 'music.note' ? 'medium' : undefined)}<span style="${ty('subheadlineMedium', c, 'font-size:14px', true)}">${l}</span></div>`;
  }).join('')}</div>`);
  const hint = trim && o.hint !== false ? P(16, 128, 382, 41, `border-radius:${RAD}px;background:rgba(72,72,72,0.96);display:flex;align-items:center;padding:0 15px`, `<span style="${ty('subheadlineMedium', '#fff', 'font-size:15px', true)}">Drag the ends of the clip to trim.</span>`) : '';
  return `<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#000">${picture}${bar}${hint}${transport}${time}${strip}${handles}${capTrack}${musicLane}${playhead}${tools}
    ${statusBar(DEV.xr)}${home(DEV.xr)}${o.over || ''}</div>`;
}

// ---- the Export sheet over the dimmed Edit page; saved: the line after Save to Photos (ExportWords.savedToPhotos)
export function exportSheet(o) {
  o = o || {};
  const row = (t, d, right, last) => `<div class="row" style="padding:12px 16px;align-items:center;${last ? '' : `box-shadow:inset 0 -0.5px 0 ${C.line}`}"><div class="col" style="flex:1;gap:1px"><span style="${ty('body', '#fff', '', true)}">${t}</span><span style="${ty('subheadlineMedium', C.t2, 'font-size:14px', true)}">${d}</span></div>${right}</div>`;
  const tog = `<div style="width:51px;height:31px;border-radius:16px;background:${C.acc};position:relative"><div class="abs" style="right:2px;top:2px;width:27px;height:27px;border-radius:50%;background:#fff"></div></div>`;
  const sheet = `<div class="abs col" style="left:0;top:410px;width:${W}px;height:486px;background:${C.camBg};border-radius:12px 12px 0 0;padding:20px 16px 0">
    <div class="row" style="align-items:center;height:24px"><span style="${ty('body', C.acc, '', true)}">Cancel</span><span style="flex:1;text-align:center;margin-right:50px;${ty('headline', '#fff', 'font-size:17px', true)}">Export</span></div>
    <div style="margin-top:22px;min-height:22px;${ty('subheadlineMedium', o.saved ? '#fff' : C.t2, 'font-size:15px', true)}">${o.saved ? 'Saved to Photos. The take stays in Sayfie too.' : 'Stored only on this iPhone. Saving to Photos keeps a copy.'}</div>
    <div style="margin-top:12px;border-radius:${RAD}px;background:rgba(255,255,255,0.14)">${row('Quality', 'Saves and shares in 1080p.', `<span style="${ty('body', C.t2, '', true)}">1080p</span>`)}${row('Captions', 'Spotlight, in the video', tog)}${row('Cover image', 'Also saved to Photos as a picture.', tog, true)}</div>
    <div class="row center" style="margin-top:16px;height:44px;border-radius:${RAD}px;background:${o.pressed ? C.accD : C.acc};gap:8px">${sym('arrow.down.to.line', 17, C.ink)}<span style="${ty('button', C.ink, '', true)}">Save to Photos</span></div>
    <div class="row center" style="margin-top:8px;height:44px;border-radius:${RAD}px;background:rgba(255,255,255,0.16);gap:8px">${sym('square.and.arrow.up', 17, '#fff')}<span style="${ty('button', '#fff', '', true)}">Share</span></div>
    <div class="row center" style="margin-top:16px;gap:7px">${sym('doc.text', 16, C.acc)}<span style="${ty('bodyStrong', C.acc, '', true)}">Share captions file</span></div></div>`;
  return `<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#000">${edit({ captionsWord: 4 })}
    ${P(0, 0, W, H, 'background:rgba(0,0,0,0.5)')}${sheet}${home(DEV.xr)}${o.over || ''}</div>`;
}

// ---- the finished video playing in a photo viewer (generic iOS look, no app logos, no hearts or counts): black, the video with captions
export function viewer(w, h) {
  const vw = w, vh = Math.round(w * 16 / 9);
  const vy = Math.round((h - vh) / 2) - 6;
  return `<div style="position:relative;width:${w}px;height:${h}px;overflow:hidden;background:#000">
    <div class="abs" style="left:0;top:${vy}px;width:${vw}px;height:${vh}px;overflow:hidden">${preview(vw, vh, { s: vw / 210, faceY: vh * 0.42, mouth: 'smile' })}
      <div class="abs" style="left:0;top:${vh * 0.80}px;width:${vw}px;text-align:center;${ty('bodyStrong', '#fff', `font-weight:800;font-size:${vw / 13}px;-webkit-text-stroke:${vw / 80}px #000;paint-order:stroke fill`, true)}">I feel a little <span style="color:${C.acc}">nervous</span></div></div>
    <div class="abs" style="left:${w * 0.06}px;top:${h - 26}px;width:${w * 0.88}px;height:3px;border-radius:2px;background:rgba(255,255,255,0.3)"><div style="width:42%;height:3px;border-radius:2px;background:#fff"></div></div>
    <div class="abs" style="left:${w * 0.06}px;top:${10}px">${sym('chevron.left', 11, '#fff')}</div></div>`;
}

// a 3:4 (or any) window onto a 414-wide screen, scaled to the frame width
export function window(screenHtml, y0, fw, fh, winH) {
  const s = fw / W; winH = winH || fh / s;
  return `<div style="position:relative;width:${fw}px;height:${fh}px;overflow:hidden;background:#000"><div class="abs" style="left:0;top:0;width:${W}px;height:${winH}px;overflow:hidden;transform:scale(${s});transform-origin:0 0">
    <div class="abs" style="left:0;top:${-y0}px">${screenHtml}</div></div></div>`;
}
export const thumb = Ch.thumbSvg;
