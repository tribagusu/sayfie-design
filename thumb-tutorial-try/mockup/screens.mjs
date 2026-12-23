// screens.mjs - every export: id (file name), the page size in pt, the scale, and its HTML.
import { DEV, C, SCRIM, LINE, HAND, phone, ann, badge, geo, openings, bubbleFrame, ty, sym } from './lib.mjs';
import { phone as tipPhone } from './tipcard.mjs';

// ---- WCAG contrast on composited colours (the method of design/recording-tips/mockup/screens.mjs)
const hx = h => { h = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255); };
const over = (fg, a, bg) => fg.map((f, i) => f * a + bg[i] * (1 - a));
const lum = c => { const l = c.map(x => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; };
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const W = hx('FFFFFF'), K = hx('000000'), camBg = hx('1A1A1A'), acc = hx('F0B449'), accD = hx('D0913A'), ink = hx('2E2008');
const wall = over(K, 0.6, hx('EEE6D6'));          // the brightest part of the picture (the wall) under Darkness 60%
const shade = over(K, 0.6, hx('3A332B'));         // a dark part of the picture (the shirt) under Darkness 60%
const dimd = c => over(K, SCRIM, c);              // anything under the coach mark's dim
const band = over(camBg, 0.85, wall);             // the band over the picture
const knobFace = over(K, 0.45, wall);             // the knob at rest over the wall
export const CONTRAST = [
  ['accentInk on accent: "Drag to move your text", "Nice.", the check', cr(ink, acc), 4.5],
  ['accentInk on accentDark: "Skip"', cr(ink, accD), 4.5],
  ['accentDark Skip face vs the accent bubble (information; its word names it)', cr(accD, acc), 0],
  ['accent bubble edge vs the brightest picture under the dim', cr(acc, dimd(wall)), 3],
  ['accent bubble edge vs a dark picture under the dim', cr(acc, dimd(shade)), 3],
  ['accent ring vs the brightest picture under the dim', cr(acc, dimd(wall)), 3],
  ['accent ring vs the knob face inside it', cr(acc, knobFace), 3],
  ['white hand vs the knob face at rest', cr(W, knobFace), 3],
  ['white hand vs the brightest picture under the dim', cr(W, dimd(wall)), 3],
  ['script text in the box opening vs the picture (unchanged by the dim)', cr(W, wall), 4.5],
  ['dimmed tool label (white under the dim, over the band): inert while the coach mark shows', cr(dimd(W), dimd(band)), 0],
];

const S = [];
const one = (id, name, d, o, scale) => S.push({ id, name, w: d.w, h: d.h, scale: scale || 3, html: phone(d, o) });
const i16 = DEV.i16, se = DEV.se, xr = DEV.xr, land = DEV.land;
const DRAG = { state: 'try', noHand: true, held: true, shift: LINE };
const NICE = { state: 'nice', shift: LINE };
const LEAVE = { state: 'leaving', shift: LINE * 0.45 };

one('01-coach-start-393', 'Coach mark appears: the hand presses on the knob', i16, { state: 'try', progress: 0 });
one('02-coach-hand-mid-393', 'The hand halfway up its slide; the real text half a line up', i16, { state: 'try', progress: 0.5, shift: LINE * 0.5 });
one('03-user-dragging-393', 'The user drags: the hand has gone, the knob is held, the text is one line up', i16, DRAG);
one('04-nice-393', 'Let go after a line: "Nice."', i16, NICE);
one('05-back-to-start-393', 'Leaving: the coach mark fades and the text glides back to the start', i16, LEAVE);
one('05b-ready-after-393', 'After: the record screen in ready, the text at its first line', i16, { state: 'none' });
one('06-reduce-motion-393', 'Reduce Motion: the hand still, an arrow on the knob, nothing moves by itself', i16, { state: 'try', reduceMotion: true });
S.push({ id: '07-voiceover-card-393', name: 'VoiceOver: the text card as built, Got it', w: i16.w, h: i16.h, scale: 3, html: tipPhone(i16, { step: 'thumb', index: 2, total: 2, compact: true }) });
one('08-se-375', 'iPhone SE', se, { state: 'try', progress: 0 });
one('08b-se-375-nice', 'iPhone SE, "Nice."', se, NICE);
one('09-xr-414', 'iPhone XR', xr, { state: 'try', progress: 0 });
one('10-ax5-393', 'AX5: the bubble capped at AX2, title and Skip stacked', i16, { state: 'try', progress: 0, z: 'AX5' });
one('10b-ax5-se-375', 'AX5 on the SE: the bubble rises over the box, two script lines stay clear', se, { state: 'try', progress: 0, z: 'AX5' });
one('10c-ax5-393-nice', 'AX5, "Nice."', i16, Object.assign({ z: 'AX5' }, NICE));
{
  const html = `<div style="position:relative;width:${land.w}px;height:${land.h}px">${phone(land, { state: 'none' })}
    ${ann(240, 150, 'Sideways the knob is not on screen (RecordingThumbKnob: verticalSizeClass compact), so the coach mark does not show. It waits for portrait, unwritten. Turning sideways while it shows: it goes at once, the text jumps back to the start, nothing is written; upright again, it starts over.', 330)}</div>`;
  S.push({ id: '11-landscape-852', name: 'Landscape: no coach mark', w: land.w, h: land.h, scale: 3, html });
}

// ---- 12: anatomy (sizes, tokens), the touch map and the timing of the hand's loop
{
  const d = i16, g = geo(d), op = openings(d), f = bubbleFrame(d), k = g.knob;
  const R = d.w + 14;
  const a = [
    ann(R, f.bottom - 190, `bubble: x ${f.x}, w ${f.w} (16 at the sides, max 360); bottom ${f.bottom} = knob top ${k.y} - 6 - 8 (pointer 16 x 8, tip 6 above the knob's frame); accent face, radius 8, shadow black 35% r 16 y 4; padding 8 (12 leading)`, 300),
    ann(R, f.bottom - 90, 'title: .headline (Bricolage 600 20) accentInk, one line at Large; Skip: .subheadline (Jakarta 600 15) accentInk on an accentDark capsule 32 tall, in a 44 x 44 target', 300),
    ann(R, k.y + 4, `knob: ring 2 pt accent at its frame (88 x 120, y ${k.y}); the knob is the only live thing in the openings besides Record. Hand: hand.point.up.left.fill 52 tall, white, outline glyph black 45%, shadow black 50% r 4; fingertip on the centre line, ${HAND.start} below the knob's centre, slides ${HAND.travel} up (one line of thumb travel)`, 300),
    ann(R, op.rec.cy - 16, `Record: an opening r 40 round it (centre y ${op.rec.cy}); live, undimmed, nothing of the coach mark over it`, 300),
    ann(R, op.box.y + 80, `box: an opening 4 outside the script box (corner 16), ring 2 pt accent; visible, not touchable while the coach mark shows`, 300),
    ann(R, g.chromeY + 2, `dim: the scrim colour set (black ${Math.round(SCRIM * 100)}%), even-odd with three openings; takes every touch outside them and does nothing with it`, 300),
  ].join('');
  const touch = `<div class="col" style="gap:6px;width:360px;${ty('footnote', 'rgba(255,255,255,0.85)')}">
    <div style="${ty('headline', '#fff')}">What a touch does</div>
    <div><b>Knob</b>: moves the real text, as always. One line (the knob's tick) and the finger up = done.</div>
    <div><b>Skip</b>: the coach mark goes (0.2 s), the text glides back to the start, seen.</div>
    <div><b>Record</b>: the coach mark goes at once, the text is put back to the start before the countdown begins, seen.</div>
    <div><b>The script box</b>: nothing (its scroll and its corner handle wait), so the only way to move the text is the knob.</div>
    <div><b>Anywhere else</b> (Close, microphone, tools, Flip, the picture): nothing. Skip is always on screen.</div></div>`;
  // the loop, 3.2 s, drawn as bars
  const steps = [[0, 0.3, 'hand fades in, rises 12 into place'], [0.3, 0.5, 'press: dot grows 0.6 to 1, hand to 94%'], [0.5, 1.3, 'slide up 30 (ease in out); the text follows, one line'],
    [1.3, 1.7, 'hold'], [1.7, 2.0, 'lift: dot and hand fade'], [2.0, 2.4, 'the text glides back one line'], [2.4, 3.2, 'rest, then again']];
  const sc = 300 / 3.2;
  const bars = steps.map(([s, e, t], i) => `<div class="row" style="align-items:center;gap:10px;height:22px"><div style="position:relative;width:300px;height:10px;background:rgba(255,255,255,0.08);border-radius:5px">
    <div class="abs" style="left:${s * sc}px;width:${(e - s) * sc}px;top:0;height:10px;border-radius:5px;background:${i === 2 || i === 5 ? C.acc : 'rgba(255,255,255,0.55)'}"></div></div>
    <span style="${ty('captionMedium', 'rgba(255,255,255,0.85)')};white-space:nowrap">${s.toFixed(1)} to ${e.toFixed(1)} s · ${t}</span></div>`).join('');
  const loop = `<div class="col" style="gap:6px"><div style="${ty('headline', '#fff')}">The hand's loop (3.2 s, repeats until done or Skip)</div>${bars}
    <div style="${ty('footnote', 'rgba(255,255,255,0.75)')};width:620px">Starts 0.4 s after the coach mark has faded in. A touch on the knob stops it at once (hand and dot fade 0.1 s); it starts over 2 s after the finger lifts without a line. Under Reduce Motion there is no loop: the hand stays pressed at the start with the arrow.</div></div>`;
  const html = `<div class="row" style="padding:32px;gap:32px;align-items:flex-start">
    <div style="position:relative;width:${d.w + 330}px;height:${d.h}px">${phone(d, { state: 'try', progress: 0 })}${a}</div>
    <div class="col" style="gap:28px">${touch}${loop}</div></div>`;
  S.push({ id: '12-anatomy-and-timing', name: 'Anatomy, touches and timing', w: 32 + d.w + 330 + 32 + 660 + 32, h: 'auto', scale: 2, html });
}

// ---- 00: the board
{
  const cap = t => `<div style="${ty('footnoteStrong', 'rgba(255,255,255,0.85)')};margin-bottom:10px;width:393px">${t}</div>`;
  const cell = (t, html) => `<div class="col">${cap(t)}${html}</div>`;
  const P = (d, o) => phone(d, o);
  const row1 = [
    cell('1 · Distance, 1 of 2, Next (as approved, black 90%)', tipPhone(i16, { step: 'distance', index: 1, total: 2 })),
    cell('2 · Next: the card fades, the dim lightens to 55%, the coach mark comes in', P(i16, { state: 'try', progress: 0 })),
    cell('3 · The hand slides up; the real text follows one line, then goes back', P(i16, { state: 'try', progress: 0.5, shift: LINE * 0.5 })),
    cell('4 · The user drags: the hand goes, the knob turns white, the text moves', P(i16, DRAG)),
  ].join('');
  const row2 = [
    cell('5 · A line and the finger up: "Nice." for 1.2 s', P(i16, NICE)),
    cell('6 · The coach mark fades (0.3 s), the text glides back to the start (0.45 s)', P(i16, LEAVE)),
    cell('7 · Ready, the text at its first line; Record as always', P(i16, { state: 'none' })),
    cell('Reduce Motion: the hand still, an arrow; fades only', P(i16, { state: 'try', reduceMotion: true })),
  ].join('');
  const row3 = [
    cell('VoiceOver: the text card as built, "Got it"', tipPhone(i16, { step: 'thumb', index: 2, total: 2, compact: true })),
    cell('AX5: capped at AX2, title and Skip stacked', P(i16, { state: 'try', z: 'AX5' })),
    cell('iPhone XR 414 x 896', P(xr, { state: 'try' })),
    `<div class="col" style="gap:32px">${cell('iPhone SE 375 x 667', P(se, { state: 'try' }))}</div>`,
    cell('SE at AX5: over the box, two lines clear', P(se, { state: 'try', z: 'AX5' })),
  ].join('');
  const html = `<div class="col" style="padding:32px;gap:36px">
    <div style="${ty('headline', '#fff', 'font-size:28px')}">Thumb tutorial: try it on the real text (issue #198)</div>
    <div style="${ty('subheadlineMedium', 'rgba(255,255,255,0.8)')};max-width:1500px">A coach mark over the live record screen replaces the Thumb scroll card. Done after one drag that moves the text a line. Skip always shows. Record stays uncovered and live. The text goes back to the start before Record.</div>
    <div class="row" style="gap:32px;align-items:flex-start">${row1}</div>
    <div class="row" style="gap:32px;align-items:flex-start">${row2}</div>
    <div class="row" style="gap:32px;align-items:flex-start">${row3}</div>
    <div class="row" style="gap:32px;align-items:flex-start">${cell('Landscape: no knob, no coach mark; it waits for portrait', `<div style="position:relative">${P(land, { state: 'none' })}</div>`)}</div></div>`;
  S.push({ id: '00-board', name: 'Board', w: 64 + 4 * 393 + 414 + 4 * 32 + 40, h: 'auto', scale: 2, html });
}
export const SCREENS = S;
