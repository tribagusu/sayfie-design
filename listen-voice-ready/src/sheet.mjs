// sheet.mjs - the revised voice sheet (founder, 2026-12-17): a fixed strip naming the selected voice under the tabs, "Favorites" then
// "All voices" (both A to Z, no recommended group, no country groups), and a Select button at the end of every row instead of a row tap.
// Flag and gender share one small line under the name. Builds on lib.mjs (tokens, type, symbols) copied from listen-voice-name.
import fs from 'fs'; import path from 'path';
import { W, H, C, RAD, ty, px, ax, sym, flag, ring, btn, segmented, previewDisc, creditsLine, filters, footerLine, sheetBar } from './lib.mjs';
import { madeBadge, filters3, emptyCopy } from './ready.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname);
export const VOICES = JSON.parse(fs.readFileSync(path.join(HERE, 'voices.json'), 'utf8')); // AIVoiceCatalog.voices, sorted A to Z
export const DEFAULT_FAVS = ['Avery', 'Curtis', 'Zadie', 'Zoe'];
export const byName = n => VOICES.find(v => v.name === n);
const JK = "'Plus Jakarta Sans'";

// ---- the Select button: EditButtonStyle .small (30 tall, 44 touch, side padding 10, footnoteStrong). Its width is the widest label's
// ("Selected") so the column never moves; in SwiftUI a ZStack of the hidden widest label and the shown one.
// state: 'normal' | 'selected' | 'pressed' | 'selectedPressed' | 'disabled'
export function selectButton(state, o) {
  o = o || {};
  const A = ax();
  const sel = state === 'selected' || state === 'selectedPressed';
  const face = state === 'selectedPressed' ? C.accDark : sel ? C.acc : C.ctl;
  const ink = sel ? C.ink : C.t1;
  const op = state === 'pressed' ? 0.7 : state === 'disabled' ? 0.45 : 1;
  const st = ty('footnoteStrong', ink, 'white-space:nowrap;grid-area:1/1;text-align:center', 'AX1');
  const label = sel ? 'Selected' : 'Select';
  const fh = A ? Math.round(px('footnoteStrong', 'AX1') * 1.22 + 16) : 30;
  const faceEl = `<div style="display:grid;align-items:center;min-height:${fh}px;padding:${A ? 8 : 0}px ${A ? 16 : 10}px;border-radius:${RAD}px;background:${face};opacity:${op};${o.full ? 'width:100%' : ''}">
    <span style="${st};visibility:hidden">Selected</span><span style="${st}">${label}</span></div>`;
  return `<div class="seltgt row" title="Select (${state})" style="min-height:44px;align-items:center;flex:none;${o.full ? 'align-self:stretch;' : ''}${o.targets ? `outline:1px dashed ${C.ann};outline-offset:-1px;` : ''}">${faceEl}</div>`;
}

export function star(fav, o) {
  o = o || {};
  return `<div class="startgt center" style="width:44px;height:44px;flex:none;${o.targets ? `outline:1px dashed ${C.ann};outline-offset:-1px;` : ''}">${sym(fav ? 'star.fill' : 'star', ax() ? 22 : 17, fav ? C.acc : C.t2, 'regular')}</div>`;
}

// the small line under the name: flag, then the gender
export function meta(v) {
  const s = px('captionMedium');
  return `<div class="row" style="gap:6px;align-items:center;min-width:0">${flag(v.a, Math.round(s * 1.1))}<span style="${ty('captionMedium', C.t2, 'white-space:nowrap')}">${v.g === 'F' ? 'Female' : 'Male'}</span></div>`;
}

// ---- the new AI row. v: {name, g, a, fav, playing, state}
// Large: disc 44 | 8 | name over flag+gender (flex) | 4 | star 44 | 2 | Select | 8 ; min height 56, padding left 6.
// Accessibility sizes: the Select button moves under the flag+gender line, aligned with the name; the star stays top right.
export function aiRow(v, o) {
  o = o || {};
  const A = ax();
  const nm = `<span class="vname" style="${ty('subheadline', C.t1, A ? '' : 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;min-width:0')}">${v.name}</span>`;
  // listen-voice-ready: the "Made" badge 6 pt after the name; the name truncates before the badge does
  const name = v.made ? `<div class="row" style="gap:6px;align-items:center;min-width:0;${A ? 'flex-wrap:wrap' : ''}">${nm}${madeBadge()}</div>` : nm;
  const sb = selectButton(v.state || 'normal', o);
  if (A) {
    return `<div class="vrow row" data-name="${v.name}" style="padding:10px 6px 12px 6px;gap:8px;align-items:flex-start">${previewDisc(v.playing)}
      <div class="vtext col" style="flex:1;min-width:0;gap:4px;padding-top:4px">${name}${meta(v)}<div style="height:6px"></div>${sb.replace('flex:none;', 'flex:none;align-self:flex-start;')}</div>${star(v.fav, o)}</div>`;
  }
  return `<div class="vrow row" data-name="${v.name}" style="min-height:56px;padding:6px 8px 6px 6px;align-items:center">${previewDisc(v.playing)}
    <div class="vtext col" style="flex:1;min-width:0;gap:2px;margin-left:8px">${name}${meta(v)}</div>
    <div style="width:4px;flex:none"></div>${star(v.fav, o)}<div style="width:2px;flex:none"></div>${sb}</div>`;
}
export const hairline = inset => `<div style="height:1px;margin-left:${inset}px;background:${C.line};flex:none"></div>`;
export function group(rows, o) {
  return `<div class="col" style="background:${C.ctlOnCamBg};border-radius:${RAD}px;overflow:hidden">${rows.map((r, i) => (i ? hairline(58) : '') + (r.html || aiRow(r, o))).join('')}</div>`;
}
export const head = (t, id) => `<div ${id ? `id="${id}"` : ''} style="padding:20px 14px 8px 14px;${ty('footnoteStrong', C.t2)}">${t}</div>`;

// the retired row, as built (AIVoiceRetiredRow): name + check, "No longer available"
export function retiredRow(name) {
  return `<div class="row" style="min-height:56px;padding:8px 14px 8px 58px;align-items:center;background:${C.ctlOnCamBg};border-radius:${RAD}px;margin-top:20px">
    <div class="col" style="gap:2px"><div class="row" style="gap:6px;align-items:center"><span style="${ty('subheadline', C.t1)}">${name}</span>${sym('checkmark', 15, C.acc, 'semibold')}</div><span style="${ty('captionMedium', C.t2)}">No longer available</span></div></div>`;
}

// ---- the fixed strip under the tabs: "<name> · <kind>", the dock's voice line style (name footnoteStrong camText, kind footnote camText2),
// leading at the section headers' inset (30 from the screen edge), a camLine hairline under it as the pinned area's edge.
export function strip(v, o) {
  o = o || {};
  const kind = v.ai ? 'AI voice' : 'iPhone voice';
  const fz = px('footnote', 'AX1'), lh = Math.round(fz * (ax() ? 1.25 : 1.3));
  return `<div id="strip" class="row" title="Selected voice: ${v.name}, ${kind}" style="flex:none;padding:10px 30px 10px 30px;margin:8px -16px 0 -16px;box-shadow:inset 0 -1px 0 ${C.line};${o.targets ? `outline:1px dashed ${C.ann};outline-offset:-1px;` : ''}">
    <span id="striptext" style="font-family:${JK};font-size:${fz}px;line-height:${lh}px"><span style="font-weight:600;color:${C.t1}">${v.name}</span><span style="font-weight:500;color:${C.t2}">&nbsp;·&nbsp;${kind}</span></span></div>`;
}

// ---- the large sheet: pinned bar, tabs and strip; the body scrolls (credits line, filters, sections, footer)
export const SHEET_TOP = se => se ? 30 : 64;
export function sheet(o) {
  const top = o.top;
  const tabs = segmented(['AI voices', 'iPhone voices'], o.tab === 'iphone' ? 'iPhone voices' : 'AI voices', { h: 34 });
  return `<div class="abs col" id="sheet" style="left:0;top:${top}px;width:${W}px;height:${H - top}px;background:${C.camBg};border-radius:${RAD}px ${RAD}px 0 0;overflow:hidden;z-index:${o.z || 36}">
    <div class="col" style="flex:none;padding:6px 16px 0 16px;position:relative;z-index:2;background:${C.camBg}">${sheetBar('Voice')}<div style="height:4px"></div>${tabs}${strip(o.strip, o)}</div>
    <div id="scroll" data-to="${o.scrollTo || ''}" data-off="${o.off || 0}" style="flex:1;min-height:0;overflow:hidden;position:relative"><div class="col" style="padding:0 16px 60px 16px">${o.body}</div></div>${o.overSheet || ''}</div>`;
}

// the AI tab's body. o: { free, trial, favs:[names], sel, playing, accent, gender, allFrom, allCount, retired }
export function aiBody(o) {
  const favs = (o.favs || DEFAULT_FAVS).map(byName).filter(Boolean);
  const pass = v => (!o.accent || v.a === o.accent) && (!o.gender || v.g === o.gender) && (!o.age || v.age === o.age);
  const row = (v, where) => Object.assign({}, v, {
    fav: (o.favs || DEFAULT_FAVS).includes(v.name),
    playing: o.playing === v.name && (o.playingIn || 'all') === where,
    state: (o.states && o.states[v.name]) || (!o.free && v.name === o.sel ? 'selected' : 'normal'),
    made: !!(o.made && o.made[v.name]),
  });
  let b = '';
  if (o.free) {
    b += `<div class="col" style="margin-top:12px;background:${C.ctlOnCamBg};border-radius:8px;padding:14px">
     <span style="${ty('subheadlineBold', C.t1)}">AI voices are part of Pro</span><div style="height:6px"></div>
     <span style="${ty('footnote', C.t2)}">Play any voice to hear it. Pro makes AI audio for your own scripts, 300 credits a month.</span>
     <div style="height:14px"></div>${btn(o.trialOffer ? 'Try 1 month free' : 'Get Pro', 'primary', { full: true })}</div>`;
  } else {
    b += `<div style="margin-top:-2px"></div>` + creditsLine(o.left || 232, o.total || 300, o.trial ? 'trial' : null);
  }
  b += filters3({ accent: o.accent, gender: o.gender, age: o.age, open: o.open, targets: o.filterTargets });
  if (o.retired) b += retiredRow(o.retired);
  const f = favs.filter(pass);
  if (f.length) b += head('Favorites', 'hFav') + group(f.map(v => row(v, 'fav')), o);
  const all = VOICES.filter(pass);
  if (!all.length) {
    const e = emptyCopy(o);
    return b + `<div class="col center" id="empty" style="padding:32px 0;gap:12px">${o.accent ? flag(o.accent, 34) : ''}
      <span style="${ty('subheadline', C.t2, 'text-align:center')}">${e.line}</span>${btn(e.button, 'secondary', { size: 'small' })}</div>` + footerLine('Previews play from your phone and use no credits.');
  }
  const from = o.allFrom ? all.findIndex(v => v.name === o.allFrom) : 0;
  const slice = all.slice(Math.max(0, from), Math.max(0, from) + (o.allCount || 12));
  b += head('All voices', 'hAll') + (from > 0 ? '' : '') + group(slice.map(v => row(v, 'all')), o);
  return b;
}

// the iPhone tab's body: two rows with the same play | text | Select pattern; no star. o: { sel:'Female'|'Male', female, male, missing, pro, playing }
export function iphoneRow(r, o) {
  o = o || {};
  const A = ax();
  const badge = r.badge ? `<span style="height:18px;padding:0 6px;border-radius:4px;flex:none;${r.badge === 'Basic' ? `background:${C.camBg};${ty('captionStrong', C.t2, 'line-height:18px', 'AX1')}` : `background:${C.mint};${ty('captionStrong', C.camBg, 'line-height:18px', 'AX1')}`}">${r.badge}</span>` : '';
  const sb = selectButton(r.state, o);
  const text = `<div class="vtext col" style="flex:1;min-width:0;gap:2px;margin-left:8px"><div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><span class="vname" style="${ty('subheadline', C.t1)}">${r.label}</span>${badge}</div><span style="${ty('captionMedium', C.t2)}">${r.sub}</span>${A ? `<div style="height:8px"></div>${sb}` : ''}</div>`;
  return `<div class="vrow row" data-name="${r.label}" style="min-height:62px;padding:8px 8px 8px 6px;align-items:${A ? 'flex-start' : 'center'}">${previewDisc(r.playing)}${text}${A ? '' : `<div style="width:8px;flex:none"></div>${sb}`}</div>`;
}
export function iphoneBody(o) {
  const rows = [
    { label: 'Female', badge: o.fBadge || 'Enhanced', sub: o.fSub || 'Ava, American English', state: o.sel === 'Female' ? 'selected' : 'normal', playing: o.playing === 'Female' },
    { label: 'Male', badge: o.mBadge || 'Basic', sub: o.mSub || 'Aaron reads until you download Tom.', state: o.sel === 'Male' ? 'selected' : 'normal', playing: o.playing === 'Male' },
  ];
  let b = `<div style="height:16px"></div>` + group(rows.map(r => ({ html: iphoneRow(r, o) })));
  if (o.footer) b += footerLine(o.footer);
  if (o.link) b += `<div class="row" style="margin-top:16px;min-height:44px;padding:0 14px;gap:10px;align-items:center;background:${C.ctlOnCamBg};border-radius:8px">${sym('arrow.down.circle', 16, C.acc)}<span style="flex:1;${ty('row', C.t1)}">${o.link}</span>${sym('chevron.right', 13, C.t2, 'semibold')}</div>`;
  return b;
}

// ---- the old row (record 0163, as built) for the board's before/after
export function oldRow(v) {
  const name = `<span style="${ty('subheadline', C.t1, 'white-space:nowrap')}">${v.name}</span>`;
  const check = v.sel ? sym('checkmark', 15, C.acc, 'semibold', 'margin-left:6px') : '';
  return `<div style="display:grid;grid-template-columns:44px 1fr 60px 28px 44px;column-gap:8px;align-items:center;min-height:56px;padding:6px 0 6px 6px">
    ${previewDisc(v.playing)}<div class="row" style="align-items:center">${name}${check}</div><span style="${ty('footnote', C.t2)}">${v.g === 'F' ? 'Female' : 'Male'}</span><div class="center">${flag(v.a, 19)}</div>${star(v.fav)}</div>`;
}
