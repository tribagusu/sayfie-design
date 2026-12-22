// screens.mjs - every export: id (file name), the page size in pt, the scale, and its HTML.
import { DEV, C, phone, ann, badge, geo, cardFrame, SCRIM_NOW, SCRIM_NEW, ty, sym, setZ } from './lib.mjs';

// ---- WCAG contrast on composited colours (the method of design/confirm-panel/mockup/contrast.py)
const hx = h => { h = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255); };
const over = (fg, a, bg) => fg.map((f, i) => f * a + bg[i] * (1 - a));
const lum = c => { const l = c.map(x => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; };
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const W = hx('FFFFFF'), K = hx('000000'), camBg = hx('1A1A1A'), acc = hx('F0B449'), ink = hx('2E2008');
const wall = over(K, 0.6, hx('EEE6D6'));                 // the brightest part of the picture (the wall) under Darkness 60%
const under = (c, a) => over(K, a, c);                   // anything under the scrim
export const CONTRAST = [
  ['script text under the scrim vs the scrim', a => cr(under(W, a), under(over(K, 0.6, hx('8A8070')), a))],
  ['brightest picture under the scrim vs black', a => cr(under(wall, a), K)],
  ['knob outline (white 70%) in the hole vs the scrim beside it', a => cr(over(W, 0.7, wall), under(wall, a))],
  ['card hairline (camLine on camBg) vs the scrim', a => cr(over(W, 0.16, camBg), under(wall, a))],
];
export const CARD_CONTRAST = [
  ['camText on camBg (title, panel titles)', cr(W, camBg), 4.5],
  ['camText2 on camBg (body, steps, "1 of 2")', cr(over(W, 0.79, camBg), camBg), 4.5],
  ['accent on camBg (eyebrow)', cr(acc, camBg), 4.5],
  ['accentInk on accent (Next, Got it)', cr(ink, acc), 4.5],
  ['camText2 on the Do-this face (accent 12% on camBg)', cr(over(W, 0.79, over(acc, 0.12, camBg)), over(acc, 0.12, camBg)), 4.5],
  ['accent glyph on camControl over camBg (step icons)', cr(acc, over(W, 0.18, camBg)), 3],
  ['Do-this outline (accent 70%) vs camBg', cr(over(acc, 0.7, camBg), camBg), 3],
  ['Not-this outline (camLine) vs camBg (information only)', cr(over(W, 0.16, camBg), camBg), 0],
];

const S = [];
const one = (id, name, d, o, scale) => S.push({ id, name, w: d.w, h: d.h, scale: scale || 3, html: phone(d, o) });
const i16 = DEV.i16, se = DEV.se, land = DEV.land;
const D1 = { step: 'distance', index: 1, total: 2 }, T2 = { step: 'thumb', index: 2, total: 2 };

one('01-step1-distance-393', 'Step 1, Distance', i16, D1);
one('02-step2-thumb-393', 'Step 2, Thumb scroll', i16, Object.assign({ compact: true }, T2));
one('02b-step2-thumb-reduce-motion-393', 'Step 2, Reduce Motion', i16, Object.assign({ reduceMotion: true, compact: true }, T2));
one('04-step1-distance-se-375', 'Step 1 on the SE', se, D1);
one('05-step2-thumb-se-375', 'Step 2 on the SE, the short fit', se, Object.assign({ compact: true, short: true }, T2));
one('06-distance-only-landscape-852', 'Landscape: Distance alone', land, { step: 'distance', index: 1, total: 1 });
one('07a-step1-distance-ax5-393', 'Step 1 at AX5', i16, Object.assign({ z: 'AX5' }, D1));
one('07b-step1-distance-ax5-393-scrolled', 'Step 1 at AX5, scrolled', i16, Object.assign({ z: 'AX5', scroll: 999 }, D1));
one('08-step2-thumb-ax5-393', 'Step 2 at AX5', i16, Object.assign({ z: 'AX5', compact: true }, T2));
one('09-distance-only-393', 'Distance alone (thumb tutorial already seen)', i16, { step: 'distance', index: 1, total: 1 });

// ---- 03: today's 0.77 against the proposed 0.90, both steps
{
  const T2c = Object.assign({ compact: true }, T2);
  const cols = [[D1, SCRIM_NOW], [D1, SCRIM_NEW], [T2c, SCRIM_NOW], [T2c, SCRIM_NEW]];
  const head = (o, a) => `<div style="${ty('headline', '#fff')}">${o.step === 'distance' ? 'Step 1' : 'Step 2'} · black ${Math.round(a * 100)}%</div>
    <div style="${ty('footnote', a === SCRIM_NEW ? C.acc : 'rgba(255,255,255,0.6)')}">${a === SCRIM_NEW ? 'Proposed' : 'Today (ThumbTutorial)'}</div>`;
  const nums = a => CONTRAST.map(([n, f]) => `<div class="row" style="justify-content:space-between;gap:8px"><span>${n}</span><b>${f(a).toFixed(2)} : 1</b></div>`).join('');
  const html = `<div class="col" style="padding:32px;gap:24px">
    <div style="${ty('headline', '#fff', 'font-size:28px')}">Scrim: black 77% today, black 90% proposed</div>
    <div class="row" style="gap:32px">${cols.map(([o, a]) => `<div class="col" style="gap:12px;width:393px">${head(o, a)}${phone(i16, Object.assign({ alpha: a }, o))}
      <div class="col" style="gap:4px;${ty('captionMedium', 'rgba(255,255,255,0.75)')}">${nums(a)}</div></div>`).join('')}</div></div>`;
  S.push({ id: '03-scrim-077-vs-090', name: 'Scrim comparison', w: 4 * 393 + 3 * 32 + 64, h: 'auto', scale: 2, html });
}

// ---- 10: anatomy (sizes, tokens) and the VoiceOver order
{
  const f1 = cardFrame(i16, 'distance'), f2 = cardFrame(i16, 'thumb'), k = geo(i16).knob;
  const a1 = [
    ann(f1.x + f1.w + 10, f1.top, `card x ${f1.x}, top ${f1.top} = top inset + 12 (was max(top, 48) + 26); w ${f1.w} (24 at the sides, max 360); camBg, radius 8, 1 pt camLine`, 260),
    ann(f1.x + f1.w + 10, f1.top + 74, 'eyebrow: .caption (Jakarta 700 12) accent, tracking 0.8 · "1 of 2" .captionMedium camText2', 260),
    ann(f1.x + f1.w + 10, f1.top + 124, 'title: .headline (Bricolage 600 20) camText', 260),
    ann(f1.x + f1.w + 10, f1.top + 168, 'panels: 2 across, gap 8, padding 10, radius 8; drawing 72 tall (56 compact); Not-this: 1 pt camLine; Do-this: accent 12% face, 1.5 pt accent 70%', 260),
    ann(f1.x + f1.w + 10, f1.top + 268, 'panel title .footnoteBold camText + xmark.circle camText2 / checkmark.circle accent; detail .captionMedium camText2', 260),
    ann(f1.x + f1.w + 10, f1.top + 338, 'body: .subheadlineMedium camText2', 260),
    ann(f1.x + f1.w + 10, f1.top + 392, 'footer pinned: 16 above, 20 below; .edit(.primary), 44 tall, full width; Next (or Got it on the last step)', 260),
    ann(f1.x + f1.w + 10, f1.top + 470, `step 1 bottom limit: 24 above the bottom inset (y ${i16.h - i16.bottom - 24}); past it the words scroll`, 260),
  ].join('');
  const vo1 = [[f1.x - 22, f1.top + 22, 1], [f1.x - 22, f1.top + 48, 2], [f1.x - 22, f1.top + 110, 3], [f1.x + f1.w / 2 - 10, f1.top + 84, 4], [f1.x - 22, f1.top + 285, 5], [f1.x - 22, f1.top + 345, 6]]
    .map(([x, y, n]) => badge(x, y, n)).join('');
  const vo2 = [[f2.x - 22, f2.top + 22, 1], [f2.x - 22, f2.top + 48, 2], [f2.x - 22, f2.top + 104, 3], [f2.x - 22, f2.top + 236, 4], [f2.x - 22, f2.top + 264, 5], [f2.x - 22, f2.top + f2.maxH - 52, 6], [k.x + k.w / 2 - 10, k.y + k.h + 6, 7]]
    .map(([x, y, n]) => badge(x, y, n)).join('');
  const a2 = [
    ann(f2.x + f2.w + 10, f2.top, `card ends 52 above the knob's frame (y ${k.y} - 52 = ${f2.top + f2.maxH}); steps: 30 pt camControl discs, accent glyph 14`, 260),
    ann(f2.x + f2.w + 10, k.y - 40, 'ring: 2 pt accent at the knob’s frame (88 x 120); pill and side labels as built, glyphs in accent, capped at xxxLarge', 260),
    ann(f2.x + f2.w + 10, k.y + 70, 'the hole: even-odd, the knob’s frame, corner = half its width; the knob stays live in it', 260),
  ].join('');
  const legend = (t, rows) => `<div class="col" style="gap:6px;width:330px;${ty('footnote', 'rgba(255,255,255,0.85)')}"><div style="${ty('headline', '#fff')}">${t}</div>${rows.map(r => `<div>${r}</div>`).join('')}</div>`;
  const vo = legend('VoiceOver order', [
    'Step 1: (1) "Distance, tip 1 of 2" (2) "Hold your phone at arm’s length", heading, focused on appear (3) "Not like this: Too close. Your eyes dart down to read." (4) "Do this: Arm’s length. Your eyes stay near the lens." (5) the body (6) "Next, button".',
    'Step 2: (1) "Thumb scroll, tip 2 of 2" (2) the title, heading, focused when the step changes (3) the four steps (4) the note (5) the hint (6) "Got it, button" (7) the knob, "Thumb scroll", live as today.',
    'The overlay is modal (.isModal); the camera and its chrome are hidden from VoiceOver while it shows. The pill and side labels are hidden (the card says the same).',
  ]);
  const cardRows = legend('Card contrast (WCAG)', CARD_CONTRAST.map(([n, v, need]) => `${v.toFixed(2)} : 1 ${need ? (v >= need ? '(needs ' + need + ', ok)' : '(needs ' + need + ', FAIL)') : '(information)'} · ${n}`));
  const html = `<div class="row" style="padding:32px;gap:32px;align-items:flex-start">
    <div style="position:relative;width:${393 + 290}px;height:852px">${phone(i16, Object.assign({ extra: vo1 }, D1))}${a1}</div>
    <div style="position:relative;width:${393 + 290}px;height:852px">${phone(i16, Object.assign({ extra: vo2, compact: true }, T2))}${a2}</div>
    <div class="col" style="gap:28px">${vo}${cardRows}</div></div>`;
  S.push({ id: '10-anatomy-and-voiceover', name: 'Anatomy and VoiceOver', w: 2 * (393 + 290) + 330 + 4 * 32, h: 916, scale: 2, html });
}

// ---- 00: the board
{
  const cap = t => `<div style="${ty('footnoteStrong', 'rgba(255,255,255,0.8)')};margin-bottom:10px">${t}</div>`;
  const cell = (t, d, o) => `<div class="col">${cap(t)}${phone(d, o)}</div>`;
  const html = `<div class="col" style="padding:32px;gap:32px">
    <div style="${ty('headline', '#fff', 'font-size:28px')}">Recording tips: Distance (1 of 2), then Thumb scroll (2 of 2), scrim black 90%</div>
    <div class="row" style="gap:32px;align-items:flex-start">${cell('Step 1 · 393 x 852', i16, D1)}${cell('Step 2 · 393 x 852', i16, Object.assign({ compact: true }, T2))}${cell('Step 1 · SE 375 x 667', se, D1)}${cell('Step 2 · SE, the short fit', se, Object.assign({ compact: true, short: true }, T2))}</div>
    <div class="row" style="gap:32px;align-items:flex-start">${cell('Landscape: no knob, so Distance alone, Got it', land, { step: 'distance', index: 1, total: 1 })}${cell('Step 1 · AX5', i16, Object.assign({ z: 'AX5' }, D1))}${cell('Step 2 · AX5, words scroll, Got it pinned', i16, Object.assign({ z: 'AX5', compact: true }, T2))}</div></div>`;
  S.push({ id: '00-board', name: 'Board', w: 852 + 393 * 2 + 2 * 32 + 64, h: 'auto', scale: 2, html });
}
setZ('L');
export const SCREENS = S;
