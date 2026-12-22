// lib.mjs - copied from design/listen-dock/src/lib.mjs for the listen-voice-name mockups (2026-12-17): the frame is now settable (setFrame: 390 x 844 with the
// Dynamic Island, or 375 x 667 iPhone SE with a home button), and voiceChip() gained the founder's 'Voice' label. Earlier header:
// lib.mjs - Listen AI voice, final UI (2026-12-16): tokens, the app's type scale with Dynamic Type sizes, the real SF Symbols (symbols.swift),
// Listen as built (bar, reading list, dock) and the new parts: the toolbar VoiceChip, the floating VoiceBar, the sentence marks, the voice sheet
// with its two tabs, the confirmation sheet, the credits ring, the popover, the accent menu and iOS's alert.
// Adapted from design/pro-subscription/mockup/lib.mjs. iPhone 16 / 15 size: 393 x 852 pt, 1 CSS px = 1 pt, rendered at 2x.
import fs from 'fs';
import path from 'path';
const HERE = path.dirname(new URL(import.meta.url).pathname);

export let W = 393, H = 852;
// SB: status bar height (top of the nav bar); HOME: the bottom safe area; SE: the classic status bar and no home indicator
export let SB = 54, HOME = 34, SE = false;
export function setFrame(f) { W = f.w; H = f.h; SE = !!f.se; SB = SE ? 20 : (f.sb || 54); HOME = SE ? 0 : 34; }
export const NAVB = () => SB + 44;
// ---- tokens (Assets.xcassets). No new colour: the voice bar's face is camControl over black, the row group camControl over camBg.
export const C = {
  black: '#000000', camBg: '#1A1A1A', t1: '#FFFFFF', t2: 'rgba(255,255,255,0.79)', t3: 'rgba(255,255,255,0.45)',
  ctl: 'rgba(255,255,255,0.18)', line: 'rgba(255,255,255,0.16)', acc: '#F0B449', accHC: '#FFC766', accDark: '#D0913A',
  ink: '#2E2008', mint: '#43A213', scrim: 'rgba(0,0,0,0.55)', ann: '#5AC8FA',
  // composited values, for reference in spec.md
  ctlOnBlack: '#2E2E2E', ctlOnCamBg: '#434343',
  editTint: 'rgba(240,180,73,0.20)',
};
export const RAD = 8;
export const DIM = 0.45;

// ---- type (Theme+Type.swift)
const TSTY = {
  title2: ['br', 700, 22, 'title2'], headline: ['br', 600, 20, 'title3'], bar: ['br', 600, 18, 'headline'], barCompact: ['br', 600, 16, 'callout'],
  reading: ['jk', 400, 22, 'title2'], body: ['jk', 400, 17, 'body'], bodyStrong: ['jk', 600, 17, 'body'],
  subheadline: ['jk', 600, 15, 'subhead'], subheadlineMedium: ['jk', 500, 15, 'subhead'], subheadlineBold: ['jk', 700, 15, 'subhead'],
  row: ['jk', 500, 14, 'callout'], footnote: ['jk', 500, 13, 'footnote'], footnoteStrong: ['jk', 600, 13, 'footnote'], footnoteBold: ['jk', 700, 13, 'footnote'],
  caption: ['jk', 700, 12, 'caption1'], captionMedium: ['jk', 500, 12, 'caption1'], captionStrong: ['jk', 600, 12, 'caption1'],
};
const UIS = {
  L: { title2: 22, title3: 20, headline: 17, body: 17, callout: 16, subhead: 15, footnote: 13, caption1: 12 },
  AX1: { title2: 34, title3: 31, headline: 28, body: 28, callout: 26, subhead: 25, footnote: 23, caption1: 22 },
  AX5: { title2: 56, title3: 55, headline: 53, body: 53, callout: 51, subhead: 49, footnote: 44, caption1: 43 },
};
let SZ = 'L';
export const setZ = z => { SZ = z; };
export const ax = () => SZ.startsWith('AX');
// cap: the largest size a style may reach (the voice bar and the dock's slot stop at AX1, as listen-dark 11.1 does for the dock)
export function px(name, cap) {
  const t = TSTY[name]; let z = SZ;
  if (cap && SZ === 'AX5' && cap === 'AX1') z = 'AX1';
  return Math.round(t[2] * UIS[z][t[3]] / UIS.L[t[3]] * 2) / 2;
}
export function ty(name, color, extra, cap) {
  const t = TSTY[name];
  const fam = t[0] === 'br' ? "'Bricolage Grotesque'" : "'Plus Jakarta Sans'";
  const lh = t[0] === 'br' ? 1.2 : (SZ === 'L' ? 1.3 : 1.22);
  return `font-family:${fam};font-weight:${t[1]};font-size:${px(name, cap)}px;line-height:${lh};color:${color || C.t1};${extra || ''}`;
}
export const sys = (w, s, color, extra) => `font-family:-apple-system,'SF Pro Text',system-ui;font-weight:${w};font-size:${s}px;line-height:1.25;color:${color};${extra || ''}`;

// ---- SF Symbols as masks
const MAN = JSON.parse(fs.readFileSync(path.join(HERE, 'assets/symbols/symbols.json'), 'utf8'));
export function sym(name, pt, color, weight, extra) {
  weight = weight || 'medium';
  const m = MAN.find(x => x.name === name && x.weight === weight);
  if (!m) throw new Error('symbol not rendered: ' + name + ' ' + weight);
  const w = (m.w / 128 * pt).toFixed(1), h = (m.h / 128 * pt).toFixed(1);
  return `<span class="sym" title="${name}" style="width:${w}px;height:${h}px;background:${color};-webkit-mask-image:url(assets/symbols/${name}-${weight}.png);${extra || ''}"></span>`;
}
export function spinner(size, color) {
  size = size || 16; color = color || C.t2;
  let bars = '';
  for (let i = 0; i < 8; i++) bars += `<rect x="11" y="2" width="2" height="6" rx="1" fill="${color}" opacity="${(0.25 + 0.75 * ((8 - i) % 8) / 8).toFixed(2)}" transform="rotate(${i * 45} 12 12)"/>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" style="flex:none">${bars}</svg>`;
}

// ---- flags: the system's emoji (Apple Color Emoji). The Scottish flag is the tag sequence.
export const FLAG = { US: '🇺🇸', UK: '🇬🇧', AU: '🇦🇺', IN: '🇮🇳', SG: '🇸🇬', PH: '🇵🇭', NG: '🇳🇬', IE: '🇮🇪', SC: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' };
export const COUNTRY = { US: 'United States', UK: 'United Kingdom', AU: 'Australia', IN: 'India', SG: 'Singapore', PH: 'Philippines', NG: 'Nigeria', IE: 'Ireland', SC: 'Scotland' };
export const COUNT = { US: 101, UK: 31, AU: 13, IN: 10, SG: 7, PH: 6, NG: 5, IE: 2, SC: 1 };
export const flag = (k, s) => `<span style="font-family:'Apple Color Emoji';font-size:${s || 18}px;line-height:1;display:inline-block">${FLAG[k]}</span>`;

// ---- the credits ring. left: credits left now; uses: the part a confirmation takes (white, at the end of the saffron arc)
export function ring(size, left, total, o) {
  o = o || {};
  const sw = o.stroke || Math.max(2.5, Math.round(size / 7 * 2) / 2), r = (size - sw) / 2, cx = size / 2, L = 2 * Math.PI * r;
  const uses = Math.min(o.uses || 0, left);
  const after = Math.max(0, left - uses) / total, u = uses / total;
  const arc = (frac, off, col) => frac <= 0 ? '' : `<circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="butt" stroke-dasharray="${(frac * L).toFixed(2)} ${L.toFixed(2)}" stroke-dashoffset="${(-off * L).toFixed(2)}" transform="rotate(-90 ${cx} ${cx})"/>`;
  const track = o.track || C.line;
  return `<svg width="${size}" height="${size}" style="flex:none;display:block"><circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${track}" stroke-width="${sw}"/>${arc(after, 0, o.color || C.acc)}${arc(u, after, C.t1)}</svg>`;
}

// ---- frame
export function statusBar(color) {
  color = color || '#fff';
  const icons = `${sym('cellularbars', 13, color, 'semibold')}${sym('wifi', 13, color, 'semibold')}${sym('battery.100', 14, color, 'regular', 'margin-left:2px')}`;
  if (SE) return `<div class="abs center" style="left:0;top:0;width:${W}px;height:20px;z-index:40;${sys(600, 12, color)}">9:41</div>
  <div class="abs row" style="right:8px;top:4px;gap:5px;align-items:center;z-index:40;transform:scale(0.85);transform-origin:right top">${icons}</div>`;
  return `<div class="abs" style="left:${Math.round(W * 0.132)}px;top:17px;z-index:40;${sys(600, 17, color)}">9:41</div>
  <div class="abs" style="left:${(W - 125) / 2}px;top:11px;width:125px;height:37px;background:#000;border-radius:19px;z-index:40"></div>
  <div class="abs row" style="right:30px;top:21px;gap:6px;align-items:center;z-index:40">${icons}</div>`;
}
export const home = h => SE ? '' : `<div class="abs" style="left:${(W - 134) / 2}px;top:${(h || H) - 13}px;width:134px;height:5px;border-radius:3px;background:#fff;z-index:60"></div>`;
export const ann = (x, y, t, extra) => `<div class="ann abs" style="left:${x}px;top:${y}px;${extra || ''}">${t}</div>`;

// ---- buttons (EditButtonStyle): primary accent/ink, secondary camControl/camText, text accent. large 44, small 30 (44 to the touch)
export function btn(label, role, o) {
  o = o || {};
  const small = o.size === 'small';
  const face = role === 'primary' ? C.acc : role === 'secondary' ? C.ctl : 'transparent';
  const col = role === 'primary' ? C.ink : role === 'secondary' ? C.t1 : C.acc;
  const st = small ? ty('footnoteStrong', col, '', o.cap) : ty('subheadlineBold', col, '', o.cap);
  const h = small ? (ax() ? 46 : 30) : 44;
  const g = o.glyph ? sym(o.glyph, small ? 14 : 18, col) : '';
  return `<div class="row center" style="min-height:${h}px;padding:${ax() ? 8 : 0}px ${small ? 12 : 16}px;gap:${small ? 5 : 8}px;border-radius:${RAD}px;background:${face};${o.full ? 'width:100%;' : 'flex:none;'}text-align:center;${o.op != null ? 'opacity:' + o.op + ';' : ''}${o.style || ''}">${g}<span style="${st}">${label}</span></div>`;
}

// ---- the toolbar (Listen as built: back, "Listen"); the VoiceChip replaces the icon-only Voice button.
// chip: { left, total, voice, free:true (no ring), low }
// The chip is a toolbar item: like iOS bar buttons it keeps its Large size at every text size, and a long press shows the Large Content Viewer.
export function voiceChip(o) {
  const z0 = SZ; SZ = 'L'; try { return voiceChipL(o); } finally { SZ = z0; }
}
function voiceChipL(o) {
  const name = `<span id="chipVoice" style="${ty('subheadline', C.acc, 'white-space:nowrap')}">${o.label || o.voice}</span>`;
  if (o.free || o.left == null) {
    return `<div class="row" style="height:32px;padding:0 12px;align-items:center;border-radius:16px;background:${C.ctlOnBlack}">${name}</div>`;
  }
  const num = `<span style="${ty('subheadlineBold', C.t1, 'font-variant-numeric:tabular-nums;white-space:nowrap')}">${o.left}</span>`;
  return `<div class="row" style="height:32px;padding:0 12px 0 7px;align-items:center;border-radius:16px;background:${C.ctlOnBlack}${o.dim ? ';opacity:0.45' : ''}">
    <div class="row" style="gap:6px;align-items:center">${ring(20, o.left, o.total, { stroke: 3.5 })}${num}</div>
    <div style="width:1px;height:16px;background:${C.line};margin:0 10px"></div>${name}</div>`;
}
export function listenBar(o) {
  o = o || {};
  const chip = o.chip ? voiceChip(o.chip) : `<div class="center" style="width:44px;height:44px">${sym('person.wave.2', 22, C.acc, 'regular')}</div>`;
  return `<div class="abs" style="left:0;top:0;width:${W}px;height:${NAVB()}px;background:#000;z-index:30;${o.hair ? `box-shadow:inset 0 -1px 0 ${C.line}` : ''}"></div>
   <div class="abs row" style="left:8px;top:${SB}px;height:44px;gap:4px;align-items:center;z-index:31">${sym('chevron.backward', 20, C.acc, 'semibold')}<span style="${ty('bodyStrong', C.acc, 'font-size:17px;line-height:1.2')}">${o.back || 'Back'}</span></div>
   <div class="abs center" style="left:0;top:${SB}px;width:${W}px;height:44px;z-index:31;pointer-events:none"><span style="${ty('bar', C.t1, 'font-size:18px')}">Listen</span></div>
   <div class="abs row" id="chip" style="right:16px;top:${SB}px;height:44px;align-items:center;z-index:31">${chip}</div>`;
}

// ---- the reading list. rows: [{t, cur, word, whole, mark: 'edited'|'new'|'notmade'}]
const faceWord = (t, z) => `<span id="word" style="background:${C.acc};color:${C.ink};border-radius:4px;padding:2px 2px;margin:0 -2px;-webkit-box-decoration-break:clone;box-decoration-break:clone">${t}</span>`;
const faceWhole = t => `<span style="background:${C.editTint};border-radius:4px;padding:3px 3px;margin:0 -3px;-webkit-box-decoration-break:clone;box-decoration-break:clone;box-shadow:inset 0 -2px 0 rgba(240,180,73,0.55)">${t}</span>`;
export const MARKS = {
  edited: { rule: `3px solid ${C.acc}`, word: 'Edited', glyph: 'pencil', col: C.acc },
  new: { rule: `3px dashed ${C.t3}`, word: 'New', glyph: 'plus', col: C.t2 },
  notmade: { rule: `3px dashed ${C.t3}`, word: 'Not made', glyph: 'minus.circle', col: C.t2 },
};
export function markLabel(kind) {
  const m = MARKS[kind]; const z = ax() ? px('captionStrong') : 12;
  return `<div class="row" style="gap:4px;align-items:center;height:${Math.round(z * 1.35)}px">${sym(m.glyph, Math.round(z * 0.95), m.col, 'semibold')}<span style="${ty('captionStrong', m.col)}">${m.word}</span></div>`;
}
export function sentence(r) {
  const size = px('reading');
  const lhp = ax() ? size * 1.62 : 35.7;
  const pad = ax() ? Math.round(size * 0.364) : 8;
  let t = r.t;
  if (r.word) t = t.replace(r.word, faceWord(r.word));
  if (r.whole) t = faceWhole(t);
  // the scrubber's drag face: one camControl-over-black block behind the whole sentence, radius 8, so it reads as the current one without saffron
  const dragFace = r.drag ? `background:${C.ctlOnBlack};border-radius:8px;margin:0 -8px;padding:4px 8px;` : '';
  const body = `<div style="${dragFace}font-family:'Plus Jakarta Sans';font-weight:400;font-size:${size}px;line-height:${lhp}px;color:${r.cur ? C.t1 : C.t2}">${t}</div>`;
  if (!r.mark) return `<div id="${r.id || ''}" style="padding:${pad}px 0">${body}</div>`;
  const m = MARKS[r.mark];
  return `<div id="${r.id || ''}" style="position:relative;padding:${pad}px 0"><div class="abs" style="left:-12px;top:${pad + 2}px;bottom:${pad}px;border-left:${m.rule}"></div>${markLabel(r.mark)}<div style="height:2px"></div>${body}</div>`;
}
// the list from y 98 to the dock's top; off scrolls it; above: items before the sentences (the built voice notice)
export function readingList(rows, o) {
  o = o || {};
  return `<div class="abs" id="reading" data-follow="${o.follow || (ax() ? 'top' : '0.3')}" style="left:0;top:${NAVB()}px;width:${W}px;height:${o.bottom - NAVB()}px;overflow:hidden;z-index:1">
    <div class="col" style="padding:12px 20px 0 20px">${o.above || ''}${rows.map(sentence).join('')}</div></div>`;
}

// ---- the dock (ListenDock as built); returns { html, top }
export function dock(o) {
  o = o || {};
  const A = ax();
  const disc = (g, size, face, col, gz) => `<div class="center" style="width:${size}px;height:${size}px;border-radius:50%;background:${face};flex:none">${sym(g, gz, col, g.includes('end') ? 'semibold' : 'medium')}</div>`;
  const side = A ? 56 : 44, play = A ? 64 : 56;
  const transport = `<div class="row center" style="gap:28px;height:${play}px">${disc('backward.end', side, C.ctlOnCamBg, C.t1, A ? 30 : 18)}${disc(o.playing ? 'pause.fill' : 'play.fill', play, o.finished ? C.ctlOnCamBg : C.acc, o.finished ? C.t1 : C.ink, A ? 28 : 24)}${disc('forward.end', side, C.ctlOnCamBg, C.t1, A ? 30 : 18)}</div>`;
  const sp = o.speed || '0.9x';
  const seg = l => l === sp ? `<div class="center" style="flex:1;height:100%;border-radius:6px;background:#fff;${ty('footnoteBold', '#1A1A1A', '', 'AX1')}">${l}</div>` : `<div class="center" style="flex:1;height:100%;${ty('footnoteStrong', C.t2, '', 'AX1')}">${l}</div>`;
  const speed = `<div class="row" style="${A ? 'width:100%;height:46px' : 'width:160px;height:30px'};padding:2px;border-radius:8px;background:${C.ctlOnCamBg}">${['0.75x', '0.9x', '1x'].map(seg).join('')}</div>`;
  const replay = btn('Replay sentence', 'secondary', { size: 'small', glyph: 'arrow.counterclockwise', cap: 'AX1', style: `background:${C.ctlOnCamBg}` });
  const row2 = A ? `<div class="col" style="gap:8px;align-items:flex-start">${replay}${speed}</div>` : `<div class="row" style="height:44px;align-items:center;justify-content:space-between">${replay}${speed}</div>`;
  const h = A ? 228 : 156;
  const top = H - h;
  const html = `<div class="abs col" id="dock" style="left:0;top:${top}px;width:${W}px;height:${h}px;background:${C.camBg};box-shadow:inset 0 1px 0 ${C.line};padding:12px 20px 0 20px;z-index:20">${transport}<div style="height:${A ? 10 : 6}px"></div>${row2}</div>`;
  return { html, top };
}

// ---- the floating VoiceBar. o: { glyph, glyphCol, title, detail, button, buttonRole, close, progress:[done, all], cancel, ready, spin }
// It floats 10 pt above the dock, 12 pt from the screen's sides, on camControl over black with a 1 pt camLine edge and a shadow.
export function voiceBar(o, dockTop) {
  const A = ax(); const cap = 'AX1';
  const gz = A ? px('subheadline', cap) : 18;
  const firstLine = Math.round(px('subheadline', cap) * (A ? 1.22 : 1.3));
  const glyph = o.glyph ? `<div class="row center" style="width:${A ? gz + 6 : 24}px;height:${firstLine}px;flex:none">${o.glyph === 'spin' ? spinner(gz, C.t2) : sym(o.glyph, gz, o.glyphCol || C.acc)}</div>` : '';
  const close = o.close ? `<div class="center" style="width:44px;height:44px;margin:-12px -12px -12px 0;flex:none">${sym('xmark', A ? 20 : 15, C.t2)}</div>` : '';
  let inner;
  if (o.progress) {
    const [d, a] = o.progress;
    const bar = `<div style="height:4px;border-radius:2px;background:${C.line};overflow:hidden"><div style="width:${Math.round(d / a * 100)}%;height:100%;background:${C.acc};border-radius:2px"></div></div>`;
    const title = `<span style="${ty('subheadline', C.t1, '', cap)}">${o.title}</span>`;
    const count = `<span style="${ty('footnote', C.t2, 'font-variant-numeric:tabular-nums;white-space:nowrap', cap)}">${d} of ${a}</span>`;
    const cancel = btn('Cancel', 'secondary', { size: 'small', cap, full: A });
    if (A) {
      inner = `<div class="row" style="gap:10px;align-items:flex-start">${glyph}<div class="col" style="flex:1;gap:4px;min-width:0">${title}${count}</div></div><div style="height:10px"></div>${bar}<div style="height:12px"></div>${cancel}`;
    } else {
      inner = `<div class="row" style="gap:10px;align-items:center">${glyph}<div class="col" style="flex:1;gap:6px;min-width:0"><div class="row" style="justify-content:space-between;align-items:baseline;gap:8px">${title}${count}</div>${bar}</div><div style="margin-left:4px">${cancel}</div></div>`;
    }
  } else {
    const title = `<span style="${ty('subheadline', C.t1, '', cap)}">${o.title}</span>`;
    const detail = o.detail ? `<span style="${ty('footnote', C.t2, '', cap)}">${o.detail}</span>` : '';
    const b = o.button ? btn(o.button, o.buttonRole || 'secondary', { size: 'small', cap, full: A }) : '';
    if (A) {
      inner = `<div class="row" style="gap:10px;align-items:flex-start">${glyph}<div class="col" style="flex:1;gap:4px;min-width:0">${title}${detail}</div>${close}</div>${b ? `<div style="height:12px"></div>${b}` : ''}`;
    } else {
      inner = `<div class="row" style="gap:10px;align-items:flex-start">${glyph}<div class="col" style="flex:1;gap:2px;min-width:0">${title}${detail}${b ? `<div class="row" style="justify-content:flex-start;padding-top:10px">${b}</div>` : ''}</div>${close}</div>`;
    }
  }
  const style = `background:${C.ctlOnBlack};border-radius:${RAD}px;padding:12px 14px;box-shadow:inset 0 0 0 1px ${C.line},0 6px 20px rgba(0,0,0,0.6)`;
  if (dockTop == null) return `<div id="voicebar" class="col" style="width:${W - 24}px;${style}">${inner}</div>`;
  // the scroll edge under the floating bar: the list fades out 28 pt above the bar and is black behind it, so passing text never shows around its edges
  const fade = `<div id="fade" class="abs" style="left:0;width:${W}px;top:0;bottom:${H - dockTop}px;z-index:24;pointer-events:none"></div>`;
  return `${fade}<div id="voicebar" class="abs col" style="left:12px;width:${W - 24}px;bottom:${H - dockTop + 10}px;z-index:25;${style}">${inner}</div>`;
}

// the bar's states (copy.md section 2). v: voice, n/c/left/date filled per screen
export function BAR(key, v) {
  v = Object.assign({ voice: 'Zadie', c: 14, n: 2, done: 18, all: 24, date: '12 January', time: '7:00' }, v || {});
  const S = {
    none: { glyph: 'waveform', title: `Hear this script in ${v.voice}'s voice`, detail: `${v.c} credits. The iPhone voice reads for now.`, button: 'Make AI voice' },
    edited: { glyph: 'pencil', title: 'Your script changed', detail: `${v.n} sentences need ${v.voice}'s voice again. ${v.c} credits.`, button: 'Regenerate' },
    partial: { glyph: 'waveform', title: `${v.voice} read ${v.done} of ${v.all} sentences`, detail: `The rest use the iPhone voice. ${v.c} credits to make them.`, button: 'Make the rest' },
    zero: { glyph: 'clock', glyphCol: C.t2, title: 'No credits left', detail: `They refill on ${v.date}. The iPhone voice reads for now.` },
    offline: { glyph: 'wifi.slash', glyphCol: C.t2, title: "You're offline", detail: 'Making the AI voice needs the internet. Everything else works.' },
    proEnded: { glyph: 'waveform', glyphCol: C.t2, title: 'Pro has ended', detail: `${v.voice}'s audio still plays. Making new audio needs Pro.`, button: 'Get Pro' },
    onHold: { glyph: 'creditcard', title: 'Your Pro is on hold', detail: "Apple couldn't take your last payment. Update it, and Pro comes back by itself.", button: 'Update payment' },
    free: { glyph: 'waveform', title: 'Your scripts read with the iPhone voice', detail: 'AI voices come with Pro.', button: 'Make AI voice', close: true },
    making: { glyph: 'waveform', title: `Making ${v.voice}'s voice…`, progress: [v.done, v.all] },
    waiting: { glyph: 'wifi.slash', glyphCol: C.t2, title: 'Waiting for the internet…', progress: [v.done, v.all] },
    ready: { glyph: 'checkmark.circle.fill', glyphCol: C.mint, title: `${v.voice}'s voice is ready.` },
    failed: { glyph: 'exclamationmark.circle', title: `${v.n} sentences couldn't be made`, detail: 'They used no credits. The iPhone voice reads them.', button: 'Try again', close: true },
    creditsOut: { glyph: 'clock', glyphCol: C.t2, title: 'Your credits ran out', detail: `${v.voice} read ${v.done} of ${v.all} sentences. The rest use the iPhone voice until ${v.date}.`, close: true },
    creditsOutTrial: { glyph: 'clock', glyphCol: C.t2, title: "Your trial's credits ran out", detail: `${v.voice} read ${v.done} of ${v.all} sentences. From ${v.date}, Pro gives you 300 credits a month.`, close: true },
    creditsOutTrialEnding: { glyph: 'clock', glyphCol: C.t2, title: "Your trial's credits ran out", detail: `${v.voice} read ${v.done} of ${v.all} sentences. The rest use the iPhone voice.`, close: true },
    ceiling: { glyph: 'clock', glyphCol: C.t2, title: 'The AI voice is off for now', detail: `It can make the rest at ${v.time} tomorrow. Made sentences are kept, and the rest used no credits.`, close: true },
    unavailable: { glyph: 'exclamationmark.circle', glyphCol: C.t2, title: "The AI voice isn't available right now", detail: 'Made sentences are kept. Please try again later.', close: true },
    retired: { glyph: 'person.crop.circle.badge.questionmark', glyphCol: C.t2, title: "Alistair isn't available anymore", detail: 'Audio already made still plays. Choose another voice to make the rest.', button: 'Change voice', close: true },
    unverified: { glyph: 'exclamationmark.circle', title: "Couldn't check your Pro", detail: "Sayfie couldn't check your subscription with the App Store. Try again in a moment.", button: 'Try again', close: true },
  };
  return S[key];
}

// ---- screen shell
export function screen(inner, o) {
  o = o || {};
  return `<div class="screen" id="screen" style="width:${W}px;height:${H}px;background:#000;position:relative;overflow:hidden">${inner}${statusBar()}${home()}${o.over || ''}</div>`;
}
export const scrim = (z, a) => `<div class="abs" style="left:0;top:0;width:${W}px;height:${H}px;background:rgba(0,0,0,${a || 0.55});z-index:${z || 35}"></div>`;

// ---- segmented (the built SegmentedChoice), on a camBg sheet
export function segmented(labels, chosen, o) {
  o = o || {};
  const h = o.h || 32;
  // controls in the sheet's pinned top grow only to AX1, so the tabs and filters never push the list off the screen
  const hs = ax() ? `min-height:${h + 12}px` : `height:${h}px`;
  const seg = l => l === chosen ? `<div class="center" style="flex:1;align-self:stretch;padding:0 10px;border-radius:6px;background:#fff;${ty('footnoteBold', '#1A1A1A', 'white-space:nowrap', 'AX1')}">${l}</div>` : `<div class="center" style="flex:1;align-self:stretch;padding:0 10px;${ty('footnoteStrong', C.t2, 'white-space:nowrap', 'AX1')}">${l}</div>`;
  return `<div class="row" style="${hs};padding:2px;border-radius:8px;background:${C.ctlOnCamBg};${o.width ? 'width:' + o.width + 'px;' : 'width:100%;'}flex:none">${labels.map(seg).join('')}</div>`;
}

// ---- the voice sheet's AI row. columns: disc 44 | name (flex) | gender 60 | flag 32 | star 44. v: {name, g:'F'|'M', a, fav, sel, playing, retired, freeRow}
export function previewDisc(playing, size) {
  size = size || 36;
  if (playing) {
    return `<div class="center" style="width:44px;height:44px;flex:none;position:relative">${ring(size + 6, 6, 10, { stroke: 2, track: C.line, color: C.acc })}<div class="abs center" style="left:${(44 - size) / 2}px;top:${(44 - size) / 2}px;width:${size}px;height:${size}px;border-radius:50%;background:${C.acc}">${sym('stop.fill', 12, C.ink)}</div></div>`;
  }
  return `<div class="center" style="width:44px;height:44px;flex:none"><div class="center" style="width:${size}px;height:${size}px;border-radius:50%;background:${C.ctl}">${sym('play.fill', 13, C.t1, 'medium', 'margin-left:2px')}</div></div>`;
}
export function voiceRow(v) {
  const A = ax();
  const name = `<span style="${ty('subheadline', C.t1, 'white-space:nowrap')}">${v.name}</span>`;
  const check = v.sel ? sym('checkmark', A ? 24 : 15, C.acc, 'semibold', 'margin-left:6px') : '';
  const gender = `<span style="${ty('footnote', C.t2)}">${v.g === 'F' ? 'Female' : 'Male'}</span>`;
  const star = `<div class="center" style="width:44px;height:44px;flex:none">${sym(v.fav ? 'star.fill' : 'star', A ? 22 : 17, v.fav ? C.acc : C.t2, 'regular')}</div>`;
  const retired = v.retired ? `<span style="${ty('captionMedium', C.t2)}">No longer available</span>` : '';
  if (A) {
    return `<div class="row" style="padding:10px 0 10px 6px;gap:8px;align-items:flex-start">${previewDisc(v.playing)}<div class="col" style="flex:1;gap:4px;min-width:0;padding-top:6px"><div class="row" style="align-items:center;flex-wrap:wrap">${name}${check}</div><div class="row" style="gap:8px;align-items:center">${flag(v.a, 30)}${gender}</div>${retired}</div>${star}</div>`;
  }
  return `<div class="vrow" style="display:grid;grid-template-columns:44px 1fr 60px 28px 44px;column-gap:8px;align-items:center;min-height:56px;padding:6px 0 6px 6px">
    ${previewDisc(v.playing)}<div class="col" style="min-width:0;gap:1px"><div class="row" style="align-items:center">${name}${check}</div>${retired}</div>${gender}<div class="center">${flag(v.a, 19)}</div>${star}</div>`;
}
export const hairline = inset => `<div style="height:1px;margin-left:${inset}px;background:${C.line};flex:none"></div>`;
export function rowGroup(rows) {
  const inset = ax() ? 58 : 58;
  return `<div class="col" style="background:${C.ctlOnCamBg};border-radius:${RAD}px;overflow:hidden">${rows.map((r, i) => (i ? hairline(inset) : '') + voiceRow(r)).join('')}</div>`;
}
export const sectionHead = (t, id) => `<div ${id ? `id="${id}"` : ''} style="padding:20px 14px 8px 14px;${ty('footnoteStrong', C.t2)}">${t}</div>`;
export const accentHead = (k, id) => `<div ${id ? `id="${id}"` : ''} class="row" style="padding:20px 14px 8px 14px;gap:8px;align-items:center">${flag(k, 15)}<span style="${ty('footnoteStrong', C.t2)}">${COUNTRY[k]}</span></div>`;

// the sheet bar (SheetBar as built, grown): title centred, Done trailing
export function sheetBar(title, o) {
  o = o || {};
  return `<div class="row" style="position:relative;height:44px;flex:none;align-items:center;justify-content:center">
    <span style="${ty('barCompact', C.t1, 'font-size:16px')}">${title}</span>
    ${o.done !== false ? `<div class="abs center" style="right:4px;top:0;height:44px;padding:0 12px;${ty('subheadlineBold', C.acc, 'font-size:15px')}">Done</div>` : ''}</div>`;
}
// the large voice sheet. body scrolls under a pinned top (bar, tabs).
export function largeSheet(o) {
  const top = o.top || 64;
  return `<div class="abs col" id="sheet" style="left:0;top:${top}px;width:${W}px;height:${H - top}px;background:${C.camBg};border-radius:${RAD}px ${RAD}px 0 0;overflow:hidden;z-index:${o.z || 36}">
    <div class="col" style="flex:none;padding:6px 16px 0 16px">${sheetBar('Voice')}<div style="height:8px"></div>${o.pinned || ''}</div>
    <div id="scroll" data-to="${o.scrollTo || ''}" data-off="${o.off || 0}" style="flex:1;min-height:0;overflow:hidden;position:relative"><div class="col" style="padding:0 16px 60px 16px">${o.body}</div></div>${o.overSheet || ''}</div>`;
}
// the credits line on the AI tab
export function creditsLine(left, total, kind) {
  const strong = kind === 'trial' ? `${left} of ${total} credits left in your trial.` : `${left} of ${total} credits left this month.`;
  const rest = kind === 'trial' ? '' : ' Refills 12 January.';
  return `<div class="row" style="gap:10px;align-items:center;padding:14px 2px 0 2px">${ring(24, left, total, { stroke: 4 })}<span style="${ty('footnote', C.t2, '', 'AX1')}"><span style="${ty('footnoteStrong', C.t1, '', 'AX1')}">${strong}</span>${rest}</span></div>`;
}
export function filters(o) {
  o = o || {};
  const A = ax();
  const label = o.accent ? `${flag(o.accent, 15)}<span style="${ty('footnoteStrong', C.t1, 'white-space:nowrap', 'AX1')}">${COUNTRY[o.accent]}</span>` : `<span style="${ty('footnoteStrong', C.t1, 'white-space:nowrap', 'AX1')}">All accents</span>`;
  const acc = `<div class="row" style="${A ? 'min-height:44px;align-self:stretch' : 'height:32px'};padding:0 10px 0 12px;gap:6px;align-items:center;border-radius:8px;background:${C.ctlOnCamBg};flex:none${o.menuOpen ? ';box-shadow:inset 0 0 0 1.5px ' + C.acc : ''}">${label}${sym('chevron.up.chevron.down', 11, C.t2, 'semibold')}</div>`;
  const gen = segmented(['All', 'Female', 'Male'], o.gender || 'All', { width: A ? null : 186 });
  return `<div class="${A ? 'col' : 'row'}" id="filters" style="padding-top:14px;gap:10px;justify-content:space-between;align-items:${A ? 'flex-start' : 'center'}">${acc}${gen}</div>`;
}
export const footerLine = t => `<div style="padding:16px 14px 0 14px;${ty('footnote', C.t2)}">${t}</div>`;

// ---- the confirmation sheet (fitted). o: {title, voice:{name,a,g}, change, left, total, uses, short, extra, primary, z}
// the founder's final wording (2026-12-16): consent.body + consent.link
export const CONSENT = { server: 'Your script is sent to our server.', link: 'Privacy Policy' };
export function consentLine() {
  return `<div id="consent" style="${ty('footnote', C.t2)}">${CONSENT.server} <span style="${ty('footnoteStrong', C.acc, 'text-decoration:underline;text-underline-offset:2px;text-decoration-thickness:1px')}">${CONSENT.link}</span></div>`;
}
export function confirmBody(o) {
  const A = ax();
  const v = o.voice;
  const vrow = `<div class="row" style="background:${C.ctlOnCamBg};border-radius:${RAD}px;padding:6px 4px 6px 6px;gap:8px;align-items:center;min-height:56px">
    ${previewDisc(false)}<div class="row" style="flex:1;gap:8px;align-items:center;min-width:0;flex-wrap:wrap"><span style="${ty('subheadline', C.t1)}">${v.name}</span><span style="${ty('footnote', C.t2)}">${v.g === 'F' ? 'Female' : 'Male'}</span>${flag(v.a, 18)}</div>
    ${o.change ? `<div class="center" style="height:44px;padding:0 10px;${ty('subheadline', C.acc)}">Change</div>` : ''}</div>`;
  const after = o.left - Math.min(o.uses, o.left);
  const l1 = o.short ? `This script needs ${o.uses} credits. You have ${o.left}.` : `Uses ${o.uses} credit${o.uses === 1 ? '' : 's'}.`;
  const l2 = o.short ? '' : `${after} left after this.`;
  const credits = `<div class="row" id="credits" style="gap:14px;align-items:center">${ring(A ? 64 : 52, o.left, o.total, { uses: o.short ? 0 : o.uses, stroke: A ? 8 : 7 })}
    <div class="col" style="flex:1;gap:2px;min-width:0"><span style="${ty('subheadlineBold', C.t1)}">${l1}</span>${l2 ? `<span style="${ty('footnote', C.t2)}">${l2}</span>` : ''}</div></div>`;
  const extra = o.extra ? `<div style="${ty('footnote', C.t2)}">${o.extra}</div>` : '';
  const legend = o.short ? '' : `<div class="row" style="gap:14px;align-items:center;${ty('captionMedium', C.t2)}"><span class="row" style="gap:6px;align-items:center"><span style="width:10px;height:10px;border-radius:5px;background:${C.t1};display:inline-block"></span>This uses</span><span class="row" style="gap:6px;align-items:center"><span style="width:10px;height:10px;border-radius:5px;background:${C.acc};display:inline-block"></span>Left after</span></div>`;
  return `<div class="col" style="padding:20px 16px 0 16px">
    <div style="${ty('headline', C.t1)}">${o.title}</div>
    <div style="height:16px"></div>${vrow}
    <div style="height:18px"></div>${credits}
    ${legend ? `<div style="height:10px"></div>${legend}` : ''}
    ${extra ? `<div style="height:12px"></div>${extra}` : ''}
    <div style="height:16px"></div><div style="height:1px;background:${C.line}"></div><div style="height:14px"></div>
    ${consentLine()}
    <div style="height:18px"></div>${btn(o.primary, 'primary', { full: true })}
    <div style="height:8px"></div>${btn('Cancel', 'secondary', { full: true })}
    <div style="height:${16 + 34}px"></div></div>`;
}
export function fittedSheet(body, z) {
  return `<div id="fitted" class="abs" style="left:0;bottom:0;width:${W}px;background:${C.camBg};border-radius:${RAD}px ${RAD}px 0 0;z-index:${z || 36};box-shadow:0 -1px 0 ${C.line}">${body}</div>`;
}

// ---- iOS system pieces (drawn for context only)
export function iosAlert(title, msg, button) {
  return `${scrim(45, 0.48)}<div class="abs col" style="left:61.5px;top:360px;width:270px;border-radius:14px;overflow:hidden;background:rgba(37,37,37,0.96);z-index:46">
   <div class="col" style="padding:19px 16px 18px 16px;gap:4px;text-align:center"><span style="${sys(600, 17, '#fff', 'line-height:22px')}">${title}</span>
   <span style="${sys(400, 13, '#fff', 'line-height:17px')}">${msg}</span></div>
   <div class="center" style="height:44px;border-top:0.5px solid rgba(255,255,255,0.22);${sys(600, 17, C.acc)}">${button}</div></div>`;
}
export function iosMenu(items, o) {
  const rows = items.map((it, i) => `<div class="row" style="height:44px;padding:0 16px 0 ${it.check != null ? 10 : 16}px;gap:6px;align-items:center;${i ? 'border-top:0.5px solid rgba(255,255,255,0.14)' : ''}${it.sep ? ';border-top:8px solid rgba(0,0,0,0.25)' : ''}">
     <div class="center" style="width:20px;flex:none">${it.check ? sym('checkmark', 14, '#fff', 'semibold') : ''}</div>
     <span style="${sys(400, 17, '#fff', 'flex:1;white-space:nowrap')}">${it.flag ? `<span style="font-family:'Apple Color Emoji';font-size:17px;margin-right:8px">${FLAG[it.flag]}</span>` : ''}${it.t}${it.n != null ? ` (${it.n})` : ''}</span></div>`).join('');
  return `<div class="abs col" style="left:${o.x}px;top:${o.y}px;width:${o.w || 260}px;border-radius:13px;overflow:hidden;background:#2B2B2B;box-shadow:0 10px 40px rgba(0,0,0,0.6);z-index:60;isolation:isolate">${rows}</div>`;
}
