// screens.mjs - every export of wireframes.md W7, plus the one-product, restore-ended and AX5 not-eligible sheets, and the board.
// Sample data: Indonesia's storefront (Rp 30.000 a month, Rp 300.000 a year) except 01l (US$3.99 / US$39.99); trial ends 12 January,
// reminder 9 January, renewal 12 February, grace until 28 February, an ended plan 3 March. Today is 15 December.
import {
  C, DIM, setZ, ax, pinsLittle, ty, sys, sym, spinner, btn, notice, NOTICES, tile, tiles, termLine, buyLabel, sheet, result, offer,
  iosAlert, settings, PRO_BODY, FREE_BODY, projectsPage, fittedProSheet, appIcon, page, statusBar, home, fold, P, setPrices,
  END, REMIND, RENEW, GRACE, ENDED, TRIAL,
} from './lib.mjs';

export const SCREENS = [];
const add = (id, name, fn, o) => {
  setZ((o && o.z) || 'L'); setPrices((o && o.prices) || 'id');
  SCREENS.push(Object.assign({ id, name, html: fn() }, o || {}));
  setZ('L'); setPrices('id');
};

// ---------- 01: the Get Pro sheet
// the pinned area from Large to AX2 (tiles pinned up to xxxLarge; from AX1 the tiles go to the scroll's top; from AX3 the line too)
function pinnedFor(o) {
  let s = '';
  if (o.notice && !pinsLittle()) s += notice(o.notice);
  if (o.tiles !== false && !ax()) s += tiles({ sel: o.sel, loading: o.loading, dim: o.dim });
  if (o.loading) s += `<div class="row" style="gap:8px;align-items:center;justify-content:center">${spinner(16)}<span style="${ty('subheadlineMedium', C.t2)}">Getting prices from the App Store…</span></div>`;
  else if (o.tiles !== false && !pinsLittle()) s += termLine(o);
  if (o.button) s += o.button;
  else if (o.loading) s += btn('Get Pro', 'primary', { size: 'tall', op: DIM });
  else if (o.purchasing) s += btn('Waiting for the App Store…', 'primary', { size: 'tall', op: DIM, spin: true });
  else if (o.failed) s += btn('Try again', 'primary', { size: 'tall' });
  else s += btn(buyLabel(o), 'primary', { size: 'tall', op: o.disabled ? DIM : null });
  return s;
}
const T = { trial: true, sel: 'monthly' };
const TRIAL_BODY = { headline: 'trial', about: 'trial' };
const PAID_BODY = { headline: 'paid', about: 'paid' };

add('01a-get-pro-trial-monthly', 'Get Pro, trial available, Monthly selected', () => sheet({ body: offer(TRIAL_BODY), pinned: pinnedFor(T) }));
add('01b-get-pro-trial-yearly', 'Get Pro, trial available, Yearly selected', () => sheet({ body: offer(TRIAL_BODY), pinned: pinnedFor({ trial: true, sel: 'yearly' }) }));
add('01c-get-pro-no-trial', 'Get Pro, not eligible for the trial', () => sheet({ body: offer(PAID_BODY), pinned: pinnedFor({ trial: false, sel: 'monthly' }) }));
add('01d-get-pro-loading', 'Get Pro, loading prices and eligibility', () => sheet({ body: offer({ headline: null }), pinned: pinnedFor({ sel: 'monthly', loading: true }) }));
add('01e-get-pro-offline', 'Get Pro, offline', () => sheet({
  body: offer({ headline: null }), pinned: pinnedFor({ tiles: false, notice: NOTICES.offline, button: btn('Try again', 'primary', { size: 'tall' }) }),
}));
add('01f-get-pro-screen-time', 'Get Pro, purchases turned off', () => sheet({ body: offer(TRIAL_BODY), pinned: pinnedFor(Object.assign({ notice: NOTICES.purchasesOff, disabled: true }, T)) }));
add('01g-get-pro-purchasing', 'Get Pro, starting the trial', () => sheet({
  closeOp: DIM, body: offer(Object.assign({ linksOp: DIM }, TRIAL_BODY)), pinned: pinnedFor(Object.assign({ dim: true, purchasing: true }, T)),
}));
add('01h-get-pro-failed', 'Get Pro, the trial did not start', () => sheet({ body: offer(TRIAL_BODY), pinned: pinnedFor(Object.assign({ notice: NOTICES.trialFailed, failed: true }, T)) }));
add('01i-get-pro-bottom-of-scroll', 'Get Pro, the end of the scroll', () => sheet({ body: offer(TRIAL_BODY), pinned: pinnedFor(T), scrollTo: '__end' }));
// AX3 to AX5: the tiles and the line move under the headline; the pinned button carries the whole term
const axBody = (o, b) => offer(Object.assign({ afterHeadline: tiles({ sel: o.sel }) + termLine(o, 'text-align:left') }, b));
add('01j-get-pro-ax5-first-screen', 'Get Pro at AX5, the first screen', () => sheet({ body: axBody(T, TRIAL_BODY), pinned: pinnedFor(T) }), { z: 'AX5' });
add('01k-get-pro-ax5-whole', 'Get Pro at AX5, the whole scroll', () => sheet({ body: axBody(T, TRIAL_BODY), pinned: pinnedFor(T), whole: true }), { z: 'AX5', h: 'auto' });
add('01l-get-pro-trial-monthly-us', 'Get Pro, trial, Monthly, US prices', () => sheet({ body: offer(TRIAL_BODY), pinned: pinnedFor(T) }), { prices: 'us' });
add('01m-get-pro-one-product', 'Get Pro, only Monthly came back', () => sheet({
  body: offer(Object.assign({ monthlyOnly: true }, TRIAL_BODY)),
  pinned: tile({ plan: 'monthly', sel: true, form: 'full' }) + termLine(T) + btn(buyLabel(T), 'primary', { size: 'tall' }),
}));
add('01n-get-pro-restore-ended', 'Get Pro, restore found an ended plan', () => sheet({ body: offer(PAID_BODY), pinned: pinnedFor({ trial: false, sel: 'monthly', notice: NOTICES.restoreEnded }) }));
add('01o-get-pro-ax5-no-trial-whole', 'Get Pro at AX5, not eligible, the whole scroll', () => {
  const o = { trial: false, sel: 'monthly' };
  return sheet({ body: axBody(o, PAID_BODY), pinned: pinnedFor(o), whole: true });
}, { z: 'AX5', h: 'auto' });

// ---------- 02: results and the reminder permission
const pr = () => P();
const trialMsg = tail => `Pro is on until ${END}, then ${pr().m} a month. ${tail}`;
const ASK = `Sayfie can remind you on ${REMIND}, 3 days before it ends.`;
const done = () => btn('Done', 'primary', { size: 'tall' });
// the trial's results sit high (24% of the room, not the built 42%) so the reminder sentence stays readable while iOS's alert is up
const HIGH = { at: 0.24 };
add('02a-trial-started', 'Trial started, before iOS asks', () => sheet({ result: result('Your trial has started', trialMsg(ASK), HIGH), pinned: done() }));
add('02b-trial-alert', "iOS's notification alert over the result", () => sheet({ result: result('Your trial has started', trialMsg(ASK), HIGH), pinned: done(), over: iosAlert() }));
add('02c-trial-allowed', 'Trial started, reminder allowed', () => sheet({ result: result('Your trial has started', trialMsg(`Sayfie will remind you on ${REMIND}.`), HIGH), pinned: done() }));
add('02d-trial-denied', 'Trial started, reminder denied', () => sheet({ result: result('Your trial has started', trialMsg("Notifications are off, so there's no reminder. Settings in Sayfie shows the date."), HIGH), pinned: done() }));
add('02e-pro-is-on', 'A paid plan bought', () => sheet({ result: result('Pro is on', `Thank you. Pro renews on 15 January for ${pr().m}. You can cancel anytime in Settings.`), pinned: done() }));
add('02f-pending', 'Waiting for approval', () => sheet({
  result: result('Waiting for approval', 'This needs an OK first, from a parent or guardian, or from your bank. You can keep using Sayfie. Pro turns on by itself when it comes through.', { pending: true }),
  pinned: btn('OK', 'primary', { size: 'tall' }),
}));

// ---------- 03: Get Pro on hold (opened from a door in S9): no tiles, no headline
add('03a-get-pro-on-hold', 'Get Pro, on hold', () => sheet({
  body: offer({ headline: 'none', about: 'paid' }),
  pinned: notice(NOTICES.onHold) + btn('Update payment', 'primary', { size: 'tall' }),
}));

// ---------- 04: the Plan card in Settings
const RR = ['Redeem a code', 'Restore Purchases'];
const PRO_ROWS = ['Manage subscription', ...RR];
const trialBody = () => [PRO_BODY, `On ${END}, Pro monthly starts at ${pr().m} a month. Cancel at least 24 hours before if you don't want it.`];
const AI_TRIAL = 'AI voice: 7 of 10 minutes left in your trial.';
const AI_PRO = `AI voice: 18 of 30 minutes left. Refills ${RENEW}.`;
const s0 = () => ({ title: 'Free', body: FREE_BODY, action: [`Try ${TRIAL} free`, 'primary'], priceLine: `Then ${pr().m} a month, or ${pr().y} a year. Cancel anytime.`, rows: RR });
const s1 = small => ({ title: 'Free', body: FREE_BODY, small, action: ['Get Pro', 'primary'], priceLine: `${pr().m} a month, or ${pr().y} a year.`, rows: RR });
const s2 = trailing => ({ title: 'Pro trial', trailing: trailing || `Free until ${END}`, body: trialBody(), small: [`Reminder on ${REMIND}.`, AI_TRIAL], rows: ['Manage subscription', 'Switch to yearly', ...RR] });
const s5 = () => ({ title: 'Pro monthly', trailing: `Renews ${RENEW}`, body: [PRO_BODY, `Renews on ${RENEW} for ${pr().m}. Cancel anytime, at least 24 hours before.`], small: [AI_PRO], rows: ['Manage subscription', 'Switch to yearly', ...RR] });
add('04a-plan-s0-free-trial', 'Plan, S0 Free, trial available', () => settings(s0()));
add('04b-plan-s1-free-no-trial', 'Plan, S1 Free, no trial', () => settings(s1()));
add('04c-plan-s2-trial', 'Plan, S2 trial, renews', () => settings(s2()));
add('04d-plan-s2-reminder-off', 'Plan, S2 trial, reminder off', () => settings(Object.assign(s2(), { small: ['Reminder: off.', AI_TRIAL], rows: ['Manage subscription', 'Switch to yearly', 'Turn on reminders', ...RR] })));
add('04e-plan-s3-trial-last-days', 'Plan, S3 trial, last 3 days', () => settings(s2('Ends in 3 days')));
add('04f-plan-s4-trial-cancelled', 'Plan, S4 trial, cancelled', () => settings({ title: 'Pro trial', trailing: `Ends ${END}`, body: [`You cancelled, so nothing will be charged. Pro stays on until ${END}, then Sayfie is free. Everything you made stays.`], rows: PRO_ROWS }));
add('04g-plan-s5-monthly-renews', 'Plan, S5 Pro monthly, renews', () => settings(s5()));
add('04h-plan-s6-change-scheduled', 'Plan, S6 yearly from the next renewal', () => settings({ title: 'Pro monthly', trailing: `Yearly from ${RENEW}`, body: [PRO_BODY, `On ${RENEW}, Pro yearly starts at ${pr().y} a year.`], small: [AI_PRO], rows: PRO_ROWS }));
add('04i-plan-s7-cancelled', 'Plan, S7 cancelled, active', () => settings({ title: 'Pro monthly', trailing: `Ends ${RENEW}`, body: [`You cancelled, so you won't be charged again. Pro stays on until ${RENEW}, then Sayfie is free. Everything you made stays.`], rows: PRO_ROWS }));
add('04j-plan-s8-grace', 'Plan, S8 payment problem (grace)', () => settings({
  title: 'Pro monthly', trailing: 'Payment problem', body: [PRO_BODY],
  notice: { glyph: 'exclamationmark.circle', glyphCol: C.acc, message: `Apple couldn't take your payment. Pro stays on until ${GRACE} while Apple tries again.` },
  action: ['Update payment', 'secondary'], rows: PRO_ROWS,
}));
add('04k-plan-s9-on-hold', 'Plan, S9 on hold', () => settings({
  title: 'Free', trailing: 'On hold', body: FREE_BODY,
  notice: { glyph: 'exclamationmark.circle', glyphCol: C.acc, message: "Your Pro is on hold because Apple couldn't take the payment. Update it, and Pro comes back by itself." },
  action: ['Update payment', 'primary'], rows: PRO_ROWS,
}));
add('04l-plan-s10-expired', 'Plan, S10 expired', () => settings(s1([`Your Pro ended on ${ENDED}.`])));
add('04m-plan-s11-refunded', 'Plan, S11 refunded', () => settings(s1(['Your Pro was refunded, so Sayfie is free again. Everything you made stays.'])));
add('04n-plan-checking', "Plan, checking after Apple's sheet", () => settings(Object.assign(s5(), { checking: true })));
add('04o-plan-s2-ax5', 'Plan, S2 at AX5, the whole page', () => settings(s2(), { h: 'auto', over: fold(895) }), { z: 'AX5', h: 'auto' });

// ---------- 05: Projects, the notification, the AI voice door
add('05a-projects-trial-ending', 'Projects, Your trial ends in 3 days', () => projectsPage({
  title: 'Your trial ends in 3 days', body: `Pro is free until ${END}. Then it's ${pr().m} a month, unless you cancel.`, button: 'Manage subscription',
}));
add('05b-notification', 'The day-27 notification on the lock screen', () => {
  const wall = `<div class="abs" style="left:0;top:0;width:414px;height:896px;background:radial-gradient(120% 70% at 30% 20%,#4A3A22 0%,#241A10 45%,#0B0906 100%)"></div>`;
  const clock = `<div class="abs col" style="left:0;top:56px;width:414px;align-items:center;z-index:5">${sym('lock.fill', 18, 'rgba(255,255,255,0.9)', 'semibold')}
    <div style="padding-top:10px;${sys(600, 20, 'rgba(255,255,255,0.92)')}">Saturday 9 January</div>
    <div style="${sys(700, 96, 'rgba(255,255,255,0.92)', 'line-height:1.05;letter-spacing:-2px;font-family:ui-rounded,-apple-system,system-ui')}">10:00</div></div>`;
  const card = `<div class="abs row" style="left:10px;top:612px;width:394px;padding:12px 14px 13px 12px;gap:10px;border-radius:22px;background:rgba(58,52,44,0.72);backdrop-filter:blur(20px);z-index:6;align-items:flex-start">
    ${appIcon(38)}<div class="col" style="flex:1;gap:1px;min-width:0"><div class="row" style="justify-content:space-between;align-items:baseline"><span style="${sys(600, 15, '#fff')}">Your trial ends in 3 days</span><span style="${sys(400, 13, 'rgba(255,255,255,0.6)')}">now</span></div>
    <span style="${sys(400, 15, '#fff', 'line-height:1.3')}">Sayfie Pro is free until ${END}. Then it's ${pr().m} a month, unless you cancel in Settings.</span></div></div>`;
  const qb = (g, x) => `<div class="abs center" style="left:${x}px;top:784px;width:50px;height:50px;border-radius:25px;background:rgba(40,40,40,0.6);z-index:6">${sym(g, 20, '#fff', 'regular')}</div>`;
  return `<div class="screen" id="screen" style="width:414px;height:896px;background:#000;position:relative;overflow:hidden">${wall}${statusBar()}${clock}${card}${qb('flashlight.off.fill', 46)}${qb('camera.fill', 318)}${home()}</div>`;
});
add('05c-ai-voice-door', 'The AI voice door on Free', () => {
  // A stand-in for Listen (the Listen redesign owns that page): the script and the voice choice with the outlined PRO tag behind the scrim
  const tag = `<span style="margin-left:8px;padding:1px 6px;border-radius:4px;box-shadow:inset 0 0 0 1px ${C.acc};${ty('caption', C.acc)}">PRO</span>`;
  const choice = (label, sel, extra) => `<div class="row center" style="flex:1;height:40px;border-radius:8px;background:${sel ? C.ctl : 'transparent'};box-shadow:inset 0 0 0 1px ${C.line}"><span style="${ty('subheadline', C.t1)}">${label}</span>${extra || ''}</div>`;
  const lines = ['Hi, I\'m Rina. Today I want to tell you about our coffee.', 'We roast the beans every Monday, in small batches,', 'so every cup tastes fresh.', 'Our favourite is a light roast from Flores.'];
  const behind = page({ title: 'Listen', nav: { back: 'Our Coffee Story' } }, `
    <div class="row" style="gap:8px">${choice('Apple voice', true)}${choice('AI voice', false, tag)}</div>
    <div class="col" style="padding-top:24px;gap:14px">${lines.map(l => `<span style="${ty('body', C.t2)}">${l}</span>`).join('')}</div>
    <div class="row center" style="margin-top:40px;width:64px;height:64px;border-radius:32px;background:${C.acc};align-self:center">${sym('play.fill', 24, C.ink)}</div>`);
  return fittedProSheet({ title: 'A natural AI voice', sentence: 'Hear your own script read by a natural AI voice, then say it after it. Pro includes 30 minutes of new audio a month. The sample script\'s AI voice is free.' }, behind.replace(/^<div class="screen" id="screen"[^>]*>/, '<div>').replace(/<\/div>$/, '</div>'));
});

// ---------- 00: the board, every export, grouped (built from the PNGs, so it runs last)
add('00-board', 'Pro subscription, the board', () => {
  const groups = [
    ['Get Pro sheet', 'Monthly is selected each time the sheet opens. The billed price (title2, bold) is the biggest price element; "Free for 1 month" stays in the quieter line.', [
      ['01a-get-pro-trial-monthly', 'Trial, Monthly (default)'], ['01b-get-pro-trial-yearly', 'Trial, Yearly'], ['01c-get-pro-no-trial', 'Not eligible'],
      ['01d-get-pro-loading', 'Loading: no trial words yet'], ['01e-get-pro-offline', 'Offline'], ['01f-get-pro-screen-time', 'Screen Time'],
      ['01g-get-pro-purchasing', 'Waiting for the App Store'], ['01h-get-pro-failed', 'Trial failed'], ['01i-get-pro-bottom-of-scroll', 'Terms, Privacy, About Pro'],
      ['01l-get-pro-trial-monthly-us', 'US prices, length check'], ['01m-get-pro-one-product', 'Only Monthly came back'], ['01n-get-pro-restore-ended', 'Restore found an ended plan'],
      ['01j-get-pro-ax5-first-screen', 'AX5, first screen'], ['01k-get-pro-ax5-whole', 'AX5, whole scroll'], ['01o-get-pro-ax5-no-trial-whole', 'AX5, not eligible, whole'],
    ]],
    ['Results and the reminder', 'No pre-alert screen: the result says what the reminder is, then iOS asks. Only the second sentence changes with the answer.', [
      ['02a-trial-started', 'Trial started'], ['02b-trial-alert', "iOS's alert (system)"], ['02c-trial-allowed', 'Allowed'], ['02d-trial-denied', 'Denied'],
      ['02e-pro-is-on', 'Paid plan bought'], ['02f-pending', 'Waiting for approval'], ['03a-get-pro-on-hold', 'On hold: no tiles, Update payment'],
    ]],
    ['Plan card in Settings', 'The trailing fact always names the next thing that happens to the money. Manage subscription on every subscriber state.', [
      ['04a-plan-s0-free-trial', 'S0 Free, trial'], ['04b-plan-s1-free-no-trial', 'S1 Free, no trial'], ['04c-plan-s2-trial', 'S2 Trial'], ['04d-plan-s2-reminder-off', 'S2 Reminder off'],
      ['04e-plan-s3-trial-last-days', 'S3 Last 3 days'], ['04f-plan-s4-trial-cancelled', 'S4 Trial cancelled'], ['04g-plan-s5-monthly-renews', 'S5 Monthly renews'], ['04h-plan-s6-change-scheduled', 'S6 Yearly scheduled'],
      ['04i-plan-s7-cancelled', 'S7 Cancelled'], ['04j-plan-s8-grace', 'S8 Grace'], ['04k-plan-s9-on-hold', 'S9 On hold'], ['04l-plan-s10-expired', 'S10 Expired'],
      ['04m-plan-s11-refunded', 'S11 Refunded'], ['04n-plan-checking', 'Checking'], ['04o-plan-s2-ax5', 'S2 at AX5, whole page'],
    ]],
    ['Projects, notification, AI voice door', 'One quiet card 3 days before the charge, the same words as the notification. The AI voice door uses the built fitted ProSheet.', [
      ['05a-projects-trial-ending', 'Trial ends in 3 days'], ['05b-notification', 'Day-27 notification (system)'], ['05c-ai-voice-door', 'AI voice door on Free'],
    ]],
  ];
  const W = 250, MAXH = 1300;
  const cell = ([f, t]) => `<div class="col" style="width:${W}px;gap:6px"><span class="board-h" style="font-size:14px">${t}</span>
    <div style="width:${W}px;max-height:${MAXH}px;overflow:hidden;border-radius:12px;border:1px solid rgba(255,255,255,0.12);position:relative"><img src="../exports/${f}.png" style="width:${W}px;display:block"></div>
    <span class="board-k" style="font-size:11px">${f}.png</span></div>`;
  const sec = ([h, d, list]) => `<div class="col" style="gap:14px;padding-top:30px"><span class="board-h" style="font-size:20px">${h}</span><span class="board-p" style="max-width:1200px">${d}</span>
    <div class="row" style="flex-wrap:wrap;gap:24px 22px;align-items:flex-start">${list.map(cell).join('')}</div></div>`;
  return `<div id="screen" style="width:1660px;padding:32px 30px 40px 30px;background:#0E0E0E" class="col"><div class="board-title">Pro subscription (issue #204): Monthly and Yearly with a 1-month free trial</div>
   <div class="board-p" style="padding-top:8px;max-width:1300px">iPhone XR, always dark. Prices are StoreKit stand-ins for Indonesia (Rp 30.000 a month, Rp 300.000 a year), US once in 01l. Trial ends 12 January, reminder 9 January. Everything is built except the Monthly/Yearly tiles (the PlanTile built for pro-plans), the trial line and the new rows. Tall AX5 exports are cut at ${MAXH} px here; see the files.</div>
   ${groups.map(sec).join('')}</div>`;
}, { w: 1660, h: 'auto' });
