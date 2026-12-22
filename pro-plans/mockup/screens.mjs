// screens.mjs - every export of ux.md section 14, the tile component board and the founder's board. Sample data: $49.99 and $3.99 as
// StoreKit's displayPrice, renewal 1 January, grace until 18 December, the Welcome Month ending 15 December, an ended monthly on 3 March.
import {
  C, DIM, setZ, ax, pinsLittle, ty, sym, spinner, btn, notice, tile, tiles, selLine, BUY, LINE, sheet, result, offer, settings,
  PLAN_COPY, TWO_PRICES, projectsPage, summary, ann, fold, px,
} from './lib.mjs';

export const SCREENS = [];
const add = (id, name, fn, o) => { setZ((o && o.z) || 'L'); SCREENS.push(Object.assign({ id, name, html: fn() }, o || {})); setZ('L'); };

// ---------- the Get Pro sheet
// the pinned area for a selection at Large to AX2 (tiles pinned up to xxxLarge; at AX1 and AX2 the tiles go to the scroll's top)
function pinnedFor(sel, o) {
  o = o || {};
  let s = o.notice || '';
  if (!ax()) s += tiles({ sel, loading: o.loading, dim: o.dim, hold: o.hold });
  if (o.loading) s += `<div class="row" style="gap:8px;align-items:center;justify-content:center">${spinner(16)}<span style="${ty('subheadlineMedium', C.t2)}">Getting prices from the App Store…</span></div>`;
  else if (!pinsLittle()) s += selLine(sel);
  if (o.loading) s += btn('Get Pro', 'primary', { size: 'tall', op: DIM });
  else if (o.purchasing) s += btn('Waiting for the App Store…', 'primary', { size: 'tall', op: DIM, spin: true });
  else s += btn(BUY[sel], 'primary', { size: 'tall', op: o.disabled ? DIM : null });
  return s;
}
const FREE = { anchor: true, about: true };

add('01a-get-pro-free-lifetime-selected', 'Get Pro, Free, lifetime selected', () => sheet({ body: offer(FREE), pinned: pinnedFor('lifetime') }));
add('01b-get-pro-free-monthly-selected', 'Get Pro, Free, monthly selected', () => sheet({ body: offer(FREE), pinned: pinnedFor('monthly') }));
add('01c-get-pro-month-monthly-selected', 'Get Pro, Welcome Month, monthly selected', () => sheet({ body: offer(Object.assign({ month: true }, FREE)), pinned: pinnedFor('monthly') }));
add('01d-get-pro-loading-prices', 'Get Pro, loading the prices', () => sheet({ body: offer({ about: true }), pinned: pinnedFor('lifetime', { loading: true }) }));
add('01e-get-pro-one-product', 'Get Pro, only lifetime came back', () => sheet({
  body: offer({ headline: 'Pay once. Pro is yours for good.' }),
  pinned: tile({ plan: 'lifetime', sel: true, form: 'full' }) + selLine('lifetime') + btn(BUY.lifetime, 'primary', { size: 'tall' }),
}));
add('01f-get-pro-offline', 'Get Pro, offline', () => sheet({
  body: offer({}),
  pinned: notice({ glyph: 'wifi.slash', title: "Can't reach the App Store right now.", message: 'Check your connection, then try again.' }) + btn('Try again', 'primary', { size: 'tall' }),
}));
add('01g-get-pro-purchases-off', 'Get Pro, purchases turned off', () => sheet({
  body: offer(FREE),
  pinned: pinnedFor('lifetime', { disabled: true, notice: notice({ glyph: 'hourglass', title: 'Purchases are turned off on this iPhone', message: "They're turned off in Screen Time. Whoever manages Screen Time can turn them on." }) }),
}));
add('01h-get-pro-purchasing-monthly', 'Get Pro, purchasing monthly', () => sheet({
  closeOp: DIM, body: offer(Object.assign({ linksOp: DIM }, FREE)), pinned: pinnedFor('monthly', { dim: true, purchasing: true }),
}));
add('01i-get-pro-purchased-monthly', 'Get Pro, monthly purchased', () => sheet({
  result: result('Pro is on', 'Thank you. Every Pro tool is open now. Pro monthly renews on 1 January. You can cancel anytime in Settings.'),
  pinned: btn('Done', 'primary', { size: 'tall' }),
}));
add('01j-get-pro-restore-ended-monthly', 'Get Pro, restore found an ended monthly', () => sheet({
  body: offer(FREE),
  pinned: pinnedFor('lifetime', { notice: notice({ glyph: 'info.circle', title: 'Your Pro monthly ended on 3 March', message: 'Choose a way to pay below to turn Pro on again.' }) }),
}));
add('01k-get-pro-bottom-of-scroll', 'Get Pro, the end of the scroll', () => sheet({ body: offer(FREE), pinned: pinnedFor('lifetime'), scrollTo: '__end' }));
// AX5: the tiles and the selection's line move to the scroll's top under the headline, the anchor after them; the button alone is pinned
const axBody = sel => offer(Object.assign({ afterHeadline: tiles({ sel }) + (pinsLittle() ? selLine(sel, 'text-align:left') : '') }, FREE));
add('01l-get-pro-ax5-screen', 'Get Pro at AX5, the first screen', () => sheet({ body: axBody('monthly'), pinned: pinnedFor('monthly') }), { z: 'AX5' });
add('01m-get-pro-ax5-whole-scroll', 'Get Pro at AX5, the whole scroll', () => sheet({ body: axBody('monthly'), pinned: pinnedFor('monthly'), whole: true }), { z: 'AX5', h: 'auto' });
add('01n-get-pro-monthly-on-hold', 'Get Pro, monthly on hold', () => sheet({
  body: offer(FREE),
  pinned: pinnedFor('lifetime', { hold: true, notice: notice({ glyph: 'exclamationmark.circle', glyphCol: C.acc, title: 'Your Pro monthly is on hold', message: 'Update your payment in Settings and it comes back by itself, or choose Pro lifetime.' }) }),
}));

// ---------- switch mode and after
const yourPlan = `<div style="text-align:center;${ty('captionMedium', C.t2)}">Your plan: Pro monthly, renews 1 January</div>`;
const switchNotice = notice({ glyph: 'info.circle', title: "Apple won't stop Pro monthly for you", message: "After you buy, Sayfie takes you to Apple's subscription settings to cancel it. The days you've already paid for aren't refunded." });
add('02a-switch-to-lifetime', 'Get Pro in switch mode', () => sheet({
  body: offer({ switchMode: true, anchor: true }),
  pinned: tile({ plan: 'lifetime', sel: true, form: 'full' }) + yourPlan + switchNotice + btn(BUY.lifetime, 'primary', { size: 'tall' }),
}));
const ONE_MORE = 'One more step: Pro monthly still renews on 1 January. Stop it so you aren\'t charged again.';
const twoButtons = `<div class="col" style="gap:8px">${btn('Stop Pro monthly', 'primary', { size: 'tall' })}${btn('Later', 'secondary', { size: 'tall' })}</div>`;
add('02b-switch-one-more-step', 'After the switch: one more step', () => sheet({ result: result('Pro lifetime is yours', ONE_MORE), pinned: twoButtons }));
add('02c-switch-checking', 'After Apple\'s sheet closes: checking', () => sheet({
  result: result('Pro lifetime is yours', ONE_MORE),
  pinned: `<div class="row center" style="height:112px;gap:8px">${spinner(16)}<span style="${ty('subheadlineMedium', C.t2)}">Checking with the App Store…</span></div>`,
}));
add('02d-switch-all-set', 'All set', () => sheet({
  result: result('All set', 'Pro monthly won\'t renew. It ends on 1 January, and Pro lifetime keeps every tool open after that.'),
  pinned: btn('Done', 'primary', { size: 'tall' }),
}));

// ---------- the Plan card in Settings
const { PRO_BODY, FREE_BODY } = PLAN_COPY;
const RENEW_BODY = [PRO_BODY, 'Renews on 1 January for $3.99. Cancel anytime, at least a day before.'];
const LIFE_BODY = [PRO_BODY, 'Paid once with your Apple ID. On a new iPhone, Restore Purchases brings it back.'];
const getPro = { action: ['Get Pro', 'primary'], priceLine: TWO_PRICES };
const RR = ['Redeem a code', 'Restore Purchases'];
add('03a-plan-month-two-prices', 'Plan, Welcome Month', () => settings(Object.assign({ title: 'Welcome Month', trailing: '12 days left', month: true, body: ['Every Pro tool is open until 15 December. No card, nothing to cancel. After that, Sayfie stays free.'], rows: RR }, getPro)));
add('03b-plan-free-monthly-lapsed', 'Plan, Free after Pro monthly ended', () => settings(Object.assign({ title: 'Free', body: FREE_BODY, small: 'Your Pro monthly ended on 1 January.', rows: RR }, getPro)));
add('03c-plan-monthly-renewing', 'Plan, Pro monthly renewing', () => settings({ title: 'Pro monthly', trailing: 'Renews 1 January', body: RENEW_BODY, rows: ['Manage subscription', 'Switch to Pro lifetime', ...RR] }));
add('03d-plan-monthly-cancelled', 'Plan, Pro monthly cancelled', () => settings({ title: 'Pro monthly', trailing: 'Ends 1 January', body: ['Pro monthly is cancelled, so you won\'t be charged again. Every Pro tool stays open until 1 January, then Sayfie is free. Everything you made stays.'], rows: ['Manage subscription', 'Get Pro lifetime', ...RR] }));
add('03e-plan-monthly-grace', 'Plan, Pro monthly payment problem', () => settings({
  title: 'Pro monthly', trailing: 'Payment problem', body: [PRO_BODY],
  notice: { glyph: 'exclamationmark.circle', glyphCol: C.acc, message: 'Apple couldn\'t take your payment. Pro stays on until 18 December while Apple tries again.' },
  action: ['Update payment', 'secondary'], rows: ['Manage subscription', ...RR],
}));
add('03f-plan-on-hold', 'Plan, on hold', () => settings({
  title: 'Free', trailing: 'On hold', body: FREE_BODY,
  notice: { glyph: 'exclamationmark.circle', glyphCol: C.acc, message: 'Pro monthly is on hold: Apple couldn\'t take the payment. Update it and Pro comes back by itself.' },
  action: ['Update payment', 'primary'], rows: ['Manage subscription', ...RR],
}));
add('03g-plan-monthly-refunded', 'Plan, Free after a monthly refund', () => settings(Object.assign({ title: 'Free', body: FREE_BODY, small: 'Your Pro monthly was refunded, so Sayfie is free again. Everything you made stays.', rows: RR }, getPro)));
add('03h-plan-lifetime', 'Plan, Pro lifetime', () => settings({ title: 'Pro lifetime', trailing: 'Yours for good', body: LIFE_BODY }));
add('03i-plan-paying-twice', 'Plan, paying twice', () => settings({
  title: 'Pro lifetime', trailing: 'Yours for good', body: LIFE_BODY,
  notice: { glyph: 'exclamationmark.circle', glyphCol: C.acc, message: 'Pro monthly still renews on 1 January for $3.99. You have Pro lifetime, so you don\'t need it.' },
  action: ['Stop Pro monthly', 'primary'],
}));
add('03j-plan-lifetime-monthly-ending', 'Plan, lifetime with a monthly that won\'t renew', () => settings({ title: 'Pro lifetime', trailing: 'Yours for good', body: LIFE_BODY, small: 'Pro monthly won\'t renew. It ends on 1 January.' }));
add('03k-plan-monthly-renewing-ax5', 'Plan, Pro monthly renewing at AX5, the whole page', () => settings({ title: 'Pro monthly', trailing: 'Renews 1 January', body: RENEW_BODY, rows: ['Manage subscription', 'Switch to Pro lifetime', ...RR] }, { h: 'auto', over: fold(895) }), { z: 'AX5', h: 'auto' });

// ---------- Projects and day 31
add('04a-projects-still-renewing-card', 'Projects, You still have Pro monthly', () => projectsPage({ title: 'You still have Pro monthly', body: 'It renews on 1 January for $3.99. You have Pro lifetime, so you don\'t need it.', button: 'Stop Pro monthly' }));
add('04b-projects-renewed-anyway-card', 'Projects, Pro monthly renewed anyway', () => projectsPage({ title: 'Pro monthly renewed on 1 January', body: 'You were charged $3.99, but you have Pro lifetime. Stop Pro monthly, and you can ask Apple for a refund.', button: 'Stop Pro monthly', second: 'Ask Apple for a refund' }));
add('05a-day-31-summary-two-prices', 'Day 31 summary with both prices', () => summary());

// ---------- 00: the tile component
function strip(content, o) {
  o = o || {};
  return `<div class="col" style="width:${o.w || 414}px;background:${C.camBg};border-radius:8px;padding:12px 16px;gap:10px;flex:none">${content}</div>`;
}
const cap = (t, d) => `<div class="col" style="gap:2px;padding:0 0 8px 0"><span class="board-h">${t}</span>${d ? `<span class="board-p">${d}</span>` : ''}</div>`;
add('00-tile-component', 'The choice tile', () => {
  const cell = (t, d, html, w) => `<div class="col" style="gap:0">${cap(t, d)}${strip(html, { w })}</div>`;
  setZ('L');
  const r1 = `<div class="row" style="gap:28px;flex-wrap:wrap">
    ${cell('1  Lifetime selected (the default)', 'Selected: checkmark.circle.fill + 2 pt accent outline. Not selected: circle + 1 pt camLine.', tiles({ sel: 'lifetime' }) + selLine('lifetime'))}
    ${cell('2  Monthly selected', 'Same size, same style; only the outline and the glyph move.', tiles({ sel: 'monthly' }) + selLine('monthly'))}</div>`;
  const r2 = `<div class="row" style="gap:28px;flex-wrap:wrap">
    ${cell('3  Loading the prices', 'Names only, a small spinner where the price goes. No price, no dash, no placeholder number. Selectable.', tiles({ sel: 'lifetime', loading: true }))}
    ${cell('4  Purchasing (disabled)', 'Both tiles at 45%, not tappable, while Apple\'s sheet is up.', tiles({ sel: 'monthly', dim: true }))}</div>`;
  const r3 = `<div class="row" style="gap:28px;flex-wrap:wrap">
    ${cell('5  Monthly on hold', 'Disabled at 45%, pause.circle, line 3 "on hold". The notice above the tiles says why.', tiles({ sel: 'lifetime', hold: true }))}
    ${cell('6  Increase Contrast', 'Selected: #FFC766 outline and glyph. Not selected: 1.5 pt outline at white 36%.', tiles({ sel: 'lifetime', hc: true }))}</div>`;
  const r4 = `<div class="row" style="gap:28px;flex-wrap:wrap">
    ${cell('7  Full width (one product, switch mode)', 'Glyph, name over line 3, the price trailing. Min height 76.', tile({ plan: 'lifetime', sel: true, form: 'full' }))}
    ${cell('8  Pressed', 'The tile\'s face goes camControl while touched (as a pressed card). Selection changes on release, no animation.', `<div class="row" style="gap:10px">${tile({ plan: 'lifetime', sel: true })}<div style="flex:1;display:flex;background:${C.ctl};border-radius:8px">${tile({ plan: 'monthly' })}</div></div>`)}</div>`;
  setZ('AX1');
  const ax1 = cell('9  Stacked, AX1 and AX2', 'Full width, 8 apart, at the top of the scroll. The selection\'s line and the button stay pinned.', tiles({ sel: 'lifetime' }));
  setZ('AX5');
  const ax5 = cell('10  Stacked, AX5', 'Names and prices wrap, never truncate. The selection\'s line follows the tiles in the scroll (AX3 and up).', tiles({ sel: 'monthly' }) + selLine('monthly', 'text-align:left'));
  setZ('L');
  const meas = `<div class="col" style="gap:6px;max-width:414px">${cap('Measurements (Large)', '')}
    <span class="board-p">Tile: min 76 tall, radius 8, padding 12, glyph 22 (scales with subheadline, capped at 34) in a slot as tall as the name's line, 8 to the words.</span>
    <span class="board-p">Name subheadlineBold camText · price title2 camText (tabular) · line 3 captionMedium camText2. 1 between lines (2 stacked).</span>
    <span class="board-p">Two tiles: equal widths, 10 apart, one height (the taller). On the XR each is 186 wide and 86 tall.</span>
    <span class="board-p">Whole tile is the button; VoiceOver: one element, the Button trait, Selected when selected; the pair is a group "How to pay".</span>
    <span class="board-p">Up to xxxLarge side by side; ViewThatFits stacks them if a localized name or price would not fit. AX1+ stacked.</span></div>`;
  return `<div id="screen" style="width:900px;padding:28px;background:#0E0E0E" class="col"><div class="board-title" style="padding-bottom:6px">Pro plans: the choice tile</div>
    <div class="board-p" style="padding-bottom:22px">The one new component. Drawn on the pinned area's camBg at 1:1 (XR). Everything around it is built.</div>
    <div class="col" style="gap:26px">${r1}${r2}${r3}${r4}<div class="row" style="gap:28px;align-items:flex-start">${ax1}${meas}</div>${ax5}</div></div>`;
}, { w: 900, h: 'auto' });

// ---------- 00: the board for the founder (built from the exports, so it runs last)
add('00-board', 'Pro plans, the board', () => {
  const shots = [
    ['01a-get-pro-free-lifetime-selected', '1  Get Pro opens on lifetime', 'Both prices on screen; the button says what it buys.'],
    ['01b-get-pro-free-monthly-selected', '2  One tap to monthly', '"Charged today, then each month until you cancel."'],
    ['01h-get-pro-purchasing-monthly', '3  Purchasing', 'Tiles locked while Apple\'s sheet is up.'],
    ['01i-get-pro-purchased-monthly', '4  Monthly bought', 'The result names the renewal date.'],
    ['03c-plan-monthly-renewing', '5  Plan card, monthly', 'Renewal date first; Manage subscription is one tap.'],
    ['02a-switch-to-lifetime', '6  Switch to lifetime', 'Warned before paying: Apple won\'t stop monthly for you.'],
    ['02b-switch-one-more-step', '7  One more step', 'Straight to Apple\'s settings to stop the monthly.'],
    ['03i-plan-paying-twice', '8  Still paying twice', 'The card keeps Stop Pro monthly until it is off.'],
    ['03f-plan-on-hold', '9  Payment on hold', 'Fix the payment; no upsell to someone in trouble.'],
    ['05a-day-31-summary-two-prices', '10  Day 31', 'One line changes: both prices.'],
  ];
  const cellW = 380;
  const cells = shots.map(([f, t, d]) => `<div class="col" style="width:${cellW}px;gap:6px"><span class="board-h">${t}</span><span class="board-p" style="min-height:38px">${d}</span><img src="../exports/${f}.png" style="width:${cellW}px;border-radius:14px;border:1px solid rgba(255,255,255,0.12)"><span class="board-k">${f}.png</span></div>`).join('');
  return `<div id="screen" style="width:840px;padding:28px 26px;background:#0E0E0E" class="col"><div class="board-title">Pro plans: lifetime and monthly</div>
   <div class="board-p" style="padding:6px 0 22px 0;max-width:760px">Sample prices $49.99 and $3.99 stand in for StoreKit's prices. Lifetime is first and selected every time the sheet opens; monthly is the same size, one tap away. Only the tile is new; everything else is built.</div>
   <div class="row" style="flex-wrap:wrap;gap:28px 28px">${cells}</div></div>`;
}, { w: 840, h: 'auto' });
