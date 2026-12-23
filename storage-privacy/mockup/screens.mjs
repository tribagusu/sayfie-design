// screens.mjs - every screen and board of slice 12b (ux.md section 15), built from lib.mjs. One data set across all screens, so the numbers add up.
import { execFileSync } from 'child_process';
import path from 'path';
import * as L from './lib.mjs';
const { C } = L;
const HERE = path.dirname(new URL(import.meta.url).pathname);
export const SCREENS = [];
const add = (id, name, html, o) => SCREENS.push(Object.assign({ id, name, html }, o || {}));

// ---- the data (sizes as ByteCountFormatter .file prints them; about 47 MB a minute of 1080p, both files for a two-camera take)
const TAKES = [
  { title: 'Coffee grinder review', fav: true, l2: 'Take 3 · 8 min 46 sec · 12 Oct', l3: 'here', size: '412 MB', img: 'frame-portrait.jpg' },
  { title: 'Weekly Update for the Team', l2: 'Take 2 · 8 min 30 sec · 3 Oct', l3: 'photos', size: '398 MB', img: 'project-weekly.jpg' },
  { title: 'Product Demo for the Shop', l2: 'Take 5 · 4 min 9 sec · yesterday · 2 cameras', l3: 'here', size: '390 MB', dual: true, badge: 'picture-in-picture-2' },
  { title: 'Our Coffee Story', l2: 'Take 4 · 6 min 2 sec · 20 Nov', l3: 'photos', size: '286 MB', img: 'take3.jpg' },
  { title: 'About Me for the Interview', l2: 'Unfinished take · 5 min 12 sec · today', l3: 'here', size: '244 MB', img: 'take2.jpg' },
  { title: 'Thank You to Our Customers', l2: 'Take 1 · 4 min 40 sec · 14 Nov', l3: 'here', size: '219 MB', img: 'face.png' },
  { title: 'Our Coffee Story', l2: 'Take 2 · 4 min 1 sec · 2 Nov', l3: 'photos', size: '189 MB', img: 'take3.jpg', badge: 'columns-3' },
  { title: 'Weekly Update for the Team', l2: 'Take 1 · 3 min 33 sec · 27 Oct', l3: 'here', size: '167 MB', img: 'project-weekly.jpg' },
];
const SESSIONS = [
  { title: 'Coffee grinder review', detail: '4 of 9 sentences · 12 Oct', days: 42, size: '126 MB' },
  { title: 'Our Coffee Story', detail: '5 of 8 sentences · today', days: 0, size: '54 MB' },
];
const DAY1 = [
  { title: 'My First Video', l2: 'Day 1 · 30 sec · 3 Oct', l3: 'here', size: '12 MB', img: 'project-first.jpg', badge: 'calendar' },
  { title: 'Weekly Update for the Team', l2: 'Day 1 · 31 sec · 3 Oct', l3: 'photos', size: '12 MB', img: 'project-weekly.jpg', badge: 'calendar' },
  { title: 'Our Coffee Story', l2: 'Day 1 · 29 sec · 20 Oct', l3: 'here', size: '12 MB', img: 'take3.jpg', badge: 'calendar' },
];
const ROWS = [['Takes', '24', '4.45 GB'], ['Split takes in progress', '2', '180 MB'], ['Day 1 videos', '3', '36 MB'], ['Thumbnails and cache', '', '42 MB'], ['Scripts and app data', '', '6 MB'], ['Other files', '', '84 MB', L.OTHER]];
const ROWS_AFTER = [['Takes', '21', '3.25 GB'], ...ROWS.slice(1)];
const FREE = '21.3 GB free on this iPhone, of 64 GB', ROOM = 'Room for about 7 hours of 1080p video.';
const NUM = { total: '4.8 GB', free: FREE, room: ROOM, rows: ROWS };
const NUM_AFTER = { total: '3.6 GB', freed: '3 takes deleted. 1.2 GB freed.', free: '22.5 GB free on this iPhone, of 64 GB', room: 'Room for about 8 hours of 1080p video.', rows: ROWS_AFTER };
const NUM_EMPTY = { total: '2 MB', free: '51 GB free on this iPhone, of 64 GB', room: 'Room for about 18 hours of 1080p video.', rows: [['Takes', '0', '0 KB'], ['Scripts and app data', '', '2 MB']] };

// ---- Settings (ux.md 2, 7.1, 7.2)
function settings(o) {
  o = o || {}; const A = L.ax();
  const pre = o.failed ? L.icon('triangle-alert', A ? 30 : 16, C.acc, { sym: 'exclamationmark.triangle' }) : '';
  const storageRow = L.chevronRow('Storage', { value: '4.8 GB', pre });
  return `${L.sectionHead('Plan')}${L.planMonth()}${L.sectionFoot("Pro belongs to your Apple ID. There's no Sayfie account. Your Welcome Month is kept on this iPhone.")}
  ${L.gap(28)}${L.sectionHead('Storage and privacy')}${L.groupH([storageRow, L.chevronRow('Privacy')])}${L.sectionFoot(L.PROMISE)}
  ${L.gap(32)}<div style="text-align:center;${L.ty('captionMedium', C.t2)}">Sayfie 1.0 (42)</div>`;
}
const SETNAV = { back: 'Projects' };
add('01a-settings-welcome-month', 'Settings, Welcome Month: Plan, then Storage and privacy', L.screen({ title: 'Settings', nav: SETNAV }, settings()));
add('01b-settings-backup-failed', 'Settings, the backup exclusion failed: the triangle on Storage', L.screen({ title: 'Settings', nav: SETNAV }, settings({ failed: true })));
L.setZ('AX5');
add('01c-settings-welcome-month-ax5-whole-page', 'Settings at AX5, the whole page', L.screen({ title: 'Settings', nav: SETNAV, h: 'auto', padBottom: 24 }, settings()), { auto: true });
L.setZ('L');

// ---- Privacy (ux.md 4, 7.3, 7.4)
function privacy(o) {
  o = o || {}; const A = L.ax();
  const facts = L.FACTS.map((f, i) => `<div id="fact-${i + 1}">${L.fact(i === 2 && o.failed ? L.FACT3_FAILED : f)}</div>`);
  const perm = (label, value, chevron) => L.chevronRow(label, { value, chevron });
  const dg = o.diag || 'file';
  const fileVal = { file: '212 KB', empty: 'Empty' }[dg];
  const diag = [L.chevronRow('Diagnostics file', { value: fileVal, chevron: false }), L.actionRow('Share the file', { op: dg === 'file' ? null : 0.45 }), L.actionRow('Delete the file', { op: dg === 'file' ? null : 0.45 })];
  return `<div style="background:${C.camBg};border-radius:${L.RAD}px;padding:16px;${L.ty('headline', C.t1)}">${L.PROMISE}</div>
  ${L.gap(28)}${L.sectionHead('On this iPhone')}${L.groupH(facts, A ? 16 : 46)}
  ${L.gap(28)}<div id="sec-perm">${L.sectionHead('What Sayfie can use')}</div>${L.groupH([perm('Camera', 'On'), perm('Microphone', 'On'), perm('Photos', 'Adds only'), perm('Speech recognition', 'Not asked yet', false)])}
  ${L.sectionFoot('Sayfie asks for each one the first time a tool needs it. To change one, tap it to open iPhone Settings.')}
  ${L.gap(28)}<div id="sec-diag">${L.sectionHead('Diagnostics')}</div>${L.groupH(diag)}
  ${L.sectionFoot('Counts, timings and error codes from this iPhone, never your words: no script, nothing you said and no message text. Up to 4 MB, the oldest lines go first. Nothing is sent unless you share it, for example with a bug report.')}
  ${L.gap(28)}${L.group([L.actionRow('Privacy policy', { trail: L.icon('arrow-up-right', A ? 26 : 16, C.acc, { sym: 'arrow.up.right' }) })])}${L.sectionFoot('Opens sayfie.app.')}`;
}
const PNAV = { back: 'Settings' }, PNAVS = { back: 'Settings', inline: 'Privacy' };
add('02a-privacy-top', 'Privacy, top: the promise and the first facts', L.screen({ title: 'Privacy', nav: PNAV }, privacy()));
add('02b-privacy-facts-4-to-7-crash-reports', 'Privacy, scrolled: facts 4 to 7, with Crash reports', L.screen({ title: 'Privacy', nav: PNAVS, scrollTo: 'fact-4', off: 30 }, privacy()));
add('02c-privacy-end', 'Privacy, the end: permissions, diagnostics, the policy', L.screen({ title: 'Privacy', nav: PNAVS, scrollTo: '__end', padBottom: 34 }, privacy()));
add('02d-privacy-diagnostics-empty', 'Privacy, the end, the diagnostics file empty', L.screen({ title: 'Privacy', nav: PNAVS, scrollTo: '__end', padBottom: 34 }, privacy({ diag: 'empty' })));
add('02e-privacy-backup-failed-fact-3', 'Privacy, the backup exclusion failed: fact 3', L.screen({ title: 'Privacy', nav: PNAV }, privacy({ failed: true })));
add('02f-privacy-delete-diagnostics-alert', 'Privacy, Delete the file: the alert', L.screen({ title: 'Privacy', nav: PNAVS, scrollTo: '__end', padBottom: 34 }, privacy(), L.alertBox('Delete the diagnostics file?', 'It holds only counts and error codes. Sayfie starts a new one as it goes.', 'Cancel', 'Delete file')));
add('02g-privacy-whole-page', 'Privacy at Large, the whole page', L.screen({ title: 'Privacy', nav: PNAV, h: 'auto', padBottom: 24 }, privacy()), { auto: true });
L.setZ('AX5');
add('02h-privacy-ax5-whole-page', 'Privacy at AX5, the whole page', L.screen({ title: 'Privacy', nav: PNAV, h: 'auto', padBottom: 24 }, privacy()), { auto: true });
L.setZ('L');

// ---- Storage (ux.md 5, 7.5 to 7.14)
const EMPTY = () => `${L.gap(36)}<div class="vcol" style="align-items:flex-start"><div class="center" style="width:44px;height:44px;border-radius:8px;background:${C.ctl}">${L.icon('film', 22, C.t2, { sym: 'film' })}</div>${L.gap(16)}<span style="${L.ty('headline', C.t1)}">No takes yet</span>${L.gap(6)}<span style="${L.ty('subheadlineMedium', C.t2)}">Your takes show up here, largest first, with the space each one uses. A minute of 1080p video uses about 47 MB.</span></div>`;
function storage(o) {
  o = o || {}; const sel = o.sel; const inSel = !!sel;
  const takes = o.takes || TAKES;
  const nums = L.numbers(o.counting ? { counting: true, free: FREE, room: ROOM } : o.empty ? NUM_EMPTY : o.after ? NUM_AFTER : NUM);
  let s = o.failed ? `${L.backupFailed()}${L.gap(12)}${nums}` : `${nums}${L.gap(12)}${L.backupOk()}`;
  if (o.empty) return s + EMPTY();
  s += `${L.gap(8)}<div id="sel" style="position:sticky;top:0;z-index:5">${L.selectRow({ count: inSel ? o.count : null })}</div>`;
  const sessions = (o.sessions || SESSIONS).map((x, i) => L.sessionRow(Object.assign({}, x, inSel ? { sel: !!(sel.s || [])[i] } : {})));
  s += `${L.gap(4)}<div id="sec-sessions">${L.sectionHead('Split takes in progress')}</div><div class="vcol" style="gap:10px">${sessions.join('')}</div>`;
  s += `${L.gap(24)}<div id="sec-takes">${L.sectionHead('Takes, largest first', o.after ? '21 takes' : '24 takes')}</div><div class="vcol" style="gap:10px">${takes.map((t, i) => L.takeRow(Object.assign({}, t, inSel ? { sel: !!(sel.t || [])[i] } : {}))).join('')}</div>`;
  if (!o.noDay1) s += `${L.gap(10)}<div style="text-align:center;padding:6px 0;${L.ty('captionMedium', C.t2)}">${o.after ? 13 : 16} more takes</div>${L.gap(14)}<div id="sec-day1">${L.sectionHead('Day 1 videos')}</div><div class="vcol" style="gap:10px">${DAY1.map(t => L.takeRow(Object.assign({}, t, inSel ? { sel: false } : {}))).join('')}</div>`;
  return s;
}
const SNAV = { back: 'Settings' }, SNAVS = { back: 'Settings', inline: 'Storage' };
const SEL3 = { t: [true, true, true], s: [false, false] }, COUNT3 = '3 selected · 1.2 GB';
const LISTS = { title: 'Storage', nav: SNAVS, scrollTo: 'sec-sessions', off: 52 };
add('03a-storage-top', 'Storage, top: the numbers, the breakdown, the backup line', L.screen({ title: 'Storage', nav: SNAV }, storage()));
add('03b-storage-lists', 'Storage, scrolled: Select pinned, Split takes in progress, takes largest first', L.screen(LISTS, storage()));
add('03c-storage-lists-end-day-1-videos', 'Storage, the end of the lists: Day 1 videos', L.screen({ title: 'Storage', nav: SNAVS, scrollTo: '__end', padBottom: 34 }, storage()));
add('03d-storage-select-three', 'Storage, Select mode, three takes picked', L.screen(Object.assign({ padBottom: 140 }, LISTS, { off: 52 }), storage({ sel: SEL3, count: COUNT3 }), L.deleteDock()));
add('03e-storage-confirmation', 'Storage, the confirmation: size first, the favorite, only on this iPhone', L.screen(Object.assign({ padBottom: 140 }, LISTS), storage({ sel: SEL3, count: COUNT3 }), L.deleteDock() + L.actionSheet('Delete 3 takes?', 'This deletes their videos (1.2 GB). 1 of the takes is a favorite. 2 are only on this iPhone.', 'Delete 3 takes')));
add('03f-storage-after-delete', 'Storage after the delete: the new total, the freed line for 5 s', L.screen({ title: 'Storage', nav: SNAV }, storage({ after: true, takes: TAKES.slice(3) })));
add('03g-storage-backup-failed', 'Storage, the backup exclusion failed: the notice above the numbers, Retry', L.screen({ title: 'Storage', nav: SNAV }, storage({ failed: true })));
add('03h-storage-empty', 'Storage, empty: no takes yet', L.screen({ title: 'Storage', nav: SNAV }, storage({ empty: true })));
const E2 = L.notice({ glyph: 'triangle-alert', sym: 'exclamationmark.triangle', glyphCol: C.acc, title: "Sayfie found 14 videos it can't match to a take", message: "They're kept until you decide.", action: 'Delete them' });
add('03k-storage-unmatched-videos', 'Storage, the sweep refused (E2): the notice, the videos in Other files, Delete them', L.screen({ title: 'Storage', nav: SNAV }, `${E2}${L.gap(12)}${L.numbers({ total: '2.39 GB', free: FREE, room: ROOM, rows: [['Takes', '0', '0 KB'], ['Thumbnails and cache', '', '42 MB'], ['Scripts and app data', '', '6 MB'], ['Other files', '', '2.34 GB', "14 videos Sayfie can't match to a take. They're kept until you decide."]] })}${L.gap(12)}${L.backupOk()}${EMPTY()}`, L.ann(20, 800, 'Save to Photos for these waits (Gilfoyle 3). The line under Other files is new copy for this case: open question.', 300)));
add('03i-storage-counting', 'Storage, counting (after 0.3 s): the total waits, the lists show', L.screen({ title: 'Storage', nav: SNAV }, storage({ counting: true })));
L.setZ('AX5');
add('03j-storage-ax5-rows', 'Storage at AX5: the numbers, the breakdown stacked, a session row and a take row', L.screen({ title: 'Storage', nav: SNAV, h: 'auto', padBottom: 24 }, storage({ sessions: [SESSIONS[0]], takes: [TAKES[0]], noDay1: true })), { auto: true });
L.setZ('L');

// ---- Projects (ux.md 6, 7.13)
const CARD_SIZE = { title: 'Sayfie uses 5.1 GB', body: "Your takes are kept on this iPhone. Storage lists them largest first, so it's easy to choose what to keep.", button: 'Open Storage' };
const CARD_FULL = { title: 'Your iPhone is almost full', body: '1.6 GB is free on this iPhone, and Sayfie uses 3.1 GB. Storage lists what Sayfie keeps, largest first.', button: 'Open Storage' };
const CARD_D31 = { title: 'Your Welcome Month is over', body: 'In your Welcome Month you recorded 9 takes and spent 42 minutes on camera.', button: 'See your month' };
add('04a-projects-sayfie-uses-5gb', 'Projects, the size card: Sayfie uses 5.1 GB', L.projectsPage({ card: CARD_SIZE }));
add('04b-projects-iphone-almost-full', 'Projects, the phone almost full', L.projectsPage({ card: CARD_FULL }));
add('04c-projects-almost-full-day-31-waiting', 'Projects, almost full first, day 31 waiting behind it', L.projectsPage({ card: CARD_FULL, over: L.ann(20, 700, 'Day 31 waits behind this card. One card at a time, in this order: 1 almost full, 2 Pro is on, 3 day 31, 4 Sayfie uses {size}.', 260) }));
add('04d-projects-next-open-day-31', 'Projects, the next open after Close: day 31', L.projectsPage({ card: CARD_D31, over: L.ann(20, 700, 'The next time Projects opens after the almost-full card was closed (never straight after Close). The card is 12a\'s, as built (design/pro 8.1).', 260) }));
add('04e-storage-from-projects', 'Storage pushed from the card: Back reads Projects', L.screen({ title: 'Storage', nav: { back: 'Projects' } }, storage()));

// the fold on the AX5 frames
for (const sc of SCREENS) if (sc.auto && sc.id.includes('ax5')) sc.html = sc.html.replace('<div id="home-auto"></div>', L.fold() + '<div id="home-auto"></div>');

// ---- the boards
function board(id, name, sections) { add(id, name, `<div style="width:1800px;padding:40px;background:#0E0E0E">${sections.join('')}</div>`, { w: 1800, auto: true }); }
const H1 = t => `<div style="${L.ty('title', '#fff')};margin-bottom:8px">${t}</div>`;
const H2 = t => `<div style="${L.ty('subheadlineBold', '#fff', 'font-size:17px')};margin:36px 0 14px">${t}</div>`;
const CAP = (t, w) => `<div style="${L.ty('captionMedium', C.t2)};max-width:${w || 1200}px;margin-bottom:10px">${t}</div>`;
const cell = (label, html, w) => `<div class="vcol" style="width:${w || 398}px;gap:8px;flex:none"><div style="${L.ty('footnoteStrong', '#fff')}">${label}</div><div style="background:#000;padding:12px;border-radius:6px">${html}</div></div>`;
const cells = arr => `<div class="row" style="flex-wrap:wrap;gap:28px 24px;align-items:flex-start">${arr.join('')}</div>`;
board('00a-board-rows', 'Board: the rows of the Storage page', [
  H1('Storage and Privacy (slice 12b): the rows'),
  CAP("Drawn in HTML and rendered by headless Chrome, because pen.dev refused to run (its plan limit was reached). Lucide icons stand in for the SF Symbols named in spec.md 3.3. Every part is drawn by the same functions as the screens. Cyan is annotation, not UI."),
  H2('1. The take row: picture 64 (TakeThumbnail as built), the title (rowBold) and the star, line 2, line 3 with its glyph, the size (subheadlineBold) trailing'),
  cells([
    cell('A favorite, only on this iPhone', L.takeRow(TAKES[0])),
    cell('No star, saved to Photos', L.takeRow(TAKES[1])),
    cell('Two cameras: the Dual badge, "2 cameras", both files\' size', L.takeRow(TAKES[2])),
    cell('An unfinished take (tap opens its Takes page)', L.takeRow(TAKES[4])),
    cell('A take made in Split take (the Split badge)', L.takeRow(TAKES[6])),
    cell('A Day 1 video (the calendar badge)', L.takeRow(DAY1[0])),
    cell('The file is missing: 0 KB, still deletable', L.takeRow({ title: 'Sales pitch v2', l2: 'Take 1 · 2 min 14 sec · 9 Nov', l3: 'missing', size: '0 KB' })),
    cell('A long title: one line, tail ellipsis (default sizes)', L.takeRow({ title: 'Introducing our new subscription box for the holiday season', fav: true, l2: 'Take 7 · 3 min 2 sec · today', l3: 'here', size: '142 MB', img: 'face.png' })),
    cell('Pressed (DarkCardButtonStyle: the camControl face)', L.takeRow(Object.assign({ pressed: true }, TAKES[3]))),
    cell('Select mode, not picked (the ring in More\'s slot)', L.takeRow(Object.assign({ sel: false }, TAKES[3]))),
    cell('Select mode, picked (the disc, the 2 pt accent ring)', L.takeRow(Object.assign({ sel: true }, TAKES[0]))),
  ]),
  H2('2. The Split take in progress row: oldest first, "Untouched for N days" from 30 days, Continue and Delete (small, as the unfinished take card)'),
  cells([
    cell('Under 30 days', L.sessionRow(SESSIONS[1])),
    cell('30 days or more', L.sessionRow(SESSIONS[0])),
    cell('Select mode, not picked (the buttons hide)', L.sessionRow(Object.assign({ sel: false }, SESSIONS[0]))),
    cell('Select mode, picked', L.sessionRow(Object.assign({ sel: true }, SESSIONS[1]))),
  ]),
  H2('3. The numbers and the breakdown: every byte in exactly one row, so the rows add up to "Sayfie uses"'),
  cells([
    cell('With Other files (4.45 GB + 180 + 36 + 42 + 6 + 84 MB = 4.8 GB)', L.numbers(NUM)),
    cell('Without Other files (the row shows only when it holds something)', L.numbers({ total: '4.71 GB', free: FREE, room: ROOM, rows: ROWS.slice(0, 5) })),
    cell('Empty: Takes stays, as "0 KB"; other empty rows go', L.numbers(NUM_EMPTY)),
    cell('Counting, after 0.3 s (the free space comes separately)', L.numbers({ counting: true, free: FREE, room: ROOM })),
    cell('After a delete: the freed line for 5 s', L.numbers(NUM_AFTER)),
    (() => { L.setZ('AX5'); const n = L.numbers(NUM); L.setZ('L'); return cell('At AX5: names, then "count · size" under them', n); })(),
  ]),
]);

const contrast = JSON.parse(execFileSync('python3', ['-I', path.join(HERE, 'contrast.py'), '--json'], { encoding: 'utf8' }));
const roomVariants = [['From an hour', ROOM], ['Under an hour', 'Room for about 40 min of 1080p video.'], ['Under 500 MB', 'Room for about 5 min. Keep the next take short.'], ['Under 150 MB', 'No room for a new take. Delete a take here, or free space in iPhone Settings.']];
const diagGroup = (val, share, del) => L.groupH([L.chevronRow('Diagnostics file', { value: val, chevron: false }), share, del]);
const GLYPHS = [['iphone', 'smartphone', 'Fact 1; "Only on this iPhone"'], ['waveform', 'audio-waveform', 'Fact 2'], ['icloud.slash', 'cloud-off', 'Fact 3; the backup line'], ['exclamationmark.icloud', 'cloud-alert', 'The failed fact 3 and notice (accent)'], ['square.and.arrow.up', 'share', 'Fact 4'], ['person.crop.circle.badge.xmark', 'user-x', 'Fact 5'], ['bag', 'shopping-bag', 'Fact 6'], ['ladybug', 'bug', 'Fact 7, Crash reports'], ['photo', 'image', '"Saved to Photos"'], ['clock', 'clock', '"Untouched for N days"'], ['exclamationmark.triangle', 'triangle-alert', "Settings' Storage row; the missing video"], ['arrow.up.right', 'arrow-up-right', 'Privacy policy'], ['video', 'video', 'Continue'], ['trash', 'trash-2', 'Delete, the dock'], ['film', 'film', "The empty state's tile"], ['calendar', 'calendar', 'The Day 1 badge (as built)']];
board('00b-board-states-and-contrast', 'Board: states, notices, cards, glyphs and the measured contrast', [
  H1('Storage and Privacy (slice 12b): states and contrast'),
  H2("4. Settings' Storage row (ux.md 2.3)"),
  cells([
    cell('Counting, under 0.3 s: nothing', L.groupH([L.chevronRow('Storage'), L.chevronRow('Privacy')])),
    cell('Counting, longer: a small spinner', L.groupH([L.chevronRow('Storage', { spin: true }), L.chevronRow('Privacy')])),
    cell('Counted', L.groupH([L.chevronRow('Storage', { value: '4.8 GB' }), L.chevronRow('Privacy')])),
    cell('The backup exclusion failed: the triangle (accent), then the size', L.groupH([L.chevronRow('Storage', { value: '4.8 GB', pre: L.icon('triangle-alert', 16, C.acc) }), L.chevronRow('Privacy')])),
    cell('The count failed: no value (the page says why)', L.groupH([L.chevronRow('Storage'), L.chevronRow('Privacy')])),
  ]),
  H2("5. The backup line (ux.md 5.6): NoticeBand as built; the failed one gains 12a's title line and the built action, Retry"),
  cells([
    cell('Excluded (normal), under the numbers', L.backupOk()),
    cell('Failed, at the top of the page', L.backupFailed()),
    cell('Retrying: the spinner and "Checking…"', L.backupFailed({ action: 'Checking…', actionSpin: true })),
    cell('Increase Contrast: a camLine edge, accent at its high-contrast value', L.backupFailed({ edge: true, glyphCol: C.accHC })),
    cell('The sweep refused (E2): Delete them; Save to Photos waits (Gilfoyle 3)', E2),
  ]),
  H2('6. Diagnostics (ux.md 4.4)'),
  cells([
    cell('A file', diagGroup('212 KB', L.actionRow('Share the file'), L.actionRow('Delete the file'))),
    cell('Empty: both actions at 45%', diagGroup('Empty', L.actionRow('Share the file', { op: 0.45 }), L.actionRow('Delete the file', { op: 0.45 }))),
    cell('Preparing to share (over 0.3 s)', diagGroup('212 KB', L.actionRow('', { spin: true, spinLabel: 'Preparing…' }), L.actionRow('Delete the file', { op: 0.45 }))),
    cell("Can't be read: Delete stays enabled", diagGroup("Can't be read", L.actionRow('Share the file', { op: 0.45 }), L.actionRow('Delete the file'))),
  ]),
  H2('7. The free and room lines (ux.md 5.8)'),
  cells([...roomVariants.map(r => cell(r[0], L.numbers({ total: '4.8 GB', free: FREE, room: r[1] }))), cell('Free space unknown: no room line, no almost-full card', L.numbers({ total: '4.8 GB', free: "Sayfie can't tell how much space is free on this iPhone." }))]),
  H2('8. The Projects cards (ProjectsCard as built, no glyph)'),
  cells([cell('Sayfie uses {size}', L.topCard(CARD_SIZE)), cell('Your iPhone is almost full', L.topCard(CARD_FULL))]),
  H2('9. Glyphs: the SF Symbol to build with, and the Lucide stand-in drawn here'),
  `<div class="row" style="flex-wrap:wrap;gap:10px 24px">${GLYPHS.map(g => `<div class="row" style="width:540px;gap:12px;align-items:center">${L.icon(g[1], 20, C.t1)}<span style="width:240px;${L.ty('rowBold', '#fff')}">${g[0]}</span><span style="${L.ty('captionMedium', C.t2)}">${g[2]}</span></div>`).join('')}</div>`,
  H2('10. Contrast, WCAG 2.x, on the composited colours (python3 -I design/storage-privacy/mockup/contrast.py)'),
  `<div class="vcol" style="gap:6px;width:1400px">${contrast.map(r => `<div class="row" style="gap:16px;align-items:baseline"><span style="width:64px;text-align:right;${L.ty('rowBold', r.passes ? '#fff' : C.rec, 'font-variant-numeric:tabular-nums')}">${r.ratio.toFixed(2)}</span><span style="width:110px;${L.ty('captionMedium', C.t2)}">needs ${r.needs}${r.passes ? '' : ', fails'}</span><span style="width:440px;${L.ty('row', '#fff')}">${r.pair}</span><span style="${L.ty('captionMedium', C.t2)}">${r.where}</span></div>`).join('')}</div>`,
]);
