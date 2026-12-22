// screens.mjs - every export: id, size, html. Copy is the app's (ScriptCopy, ScriptLimit, TakeLimit, TakesCopy, SampleScript) unless marked NEW in spec.md.
import { PH, C, setZ, scriptPage, takesPage, headerRow, recordFloat, recordDock, newScriptFloat, noticeLine, typingRow, ann, hl, ty, capped } from './lib.mjs';

const SAMPLE = `Hi, my name is Tim.
This is my first video in English.
I feel a little nervous, and that is okay.
I practise one sentence at a time.
First I listen, then I say it, then I record it.
Here is one small tip for you.
Speak a little slower than you think.
Thank you for watching, and see you next time.`;
const TYPED = SAMPLE.replace('Hi, my name is Tim.', 'Hi, my name is Tim, and I make coffee.<span class="caret" style="height:22px"></span>');
const COFFEE = `Hello everyone, and welcome to our small coffee shop. My name is Sari, and today I want to tell you our story.

Our shop is in Bandung, a city in the mountains of West Java. The air here is cool, and coffee grows very well on the hills around the city.

My father was a coffee farmer for thirty years. When I was a child, I helped him in the garden every weekend. I did not like it very much. The work was hard, and the mornings were cold.

But I loved the smell when my mother roasted the beans in the kitchen. The whole house smelled sweet, like chocolate and fruit. That smell is my first memory of coffee.

Five years ago, my father became sick, and he could not work in the garden any more. So my brother and I took over the farm.`;
const PASTED = COFFEE + `

Every morning, we start at six o'clock. First, we choose the beans by hand. We take out the broken beans and the small stones. It is slow work, but it is very important.<span class="caret" style="height:22px"></span>`;

const p16 = PH.p16, xr = PH.xr;
const S1 = { back: 'My First Video', title: 'My First Video', body: SAMPLE, count: '62 words · 30 sec to read aloud', record: 'rest' };
const S4 = { back: 'Back', title: 'Our Coffee Story', body: COFFEE, count: '1,560 words · 12 min to read aloud', notices: ['free'], minutes: 12, record: 'rest' };

export const SCREENS = [
  { id: '01-sample-from-onboarding', name: 'Sample from onboarding', w: 393, h: 852, html: scriptPage({ ph: p16, ...S1 }) },
  { id: '01b-sample-from-onboarding-xr', name: 'Sample on the XR', w: 414, h: 896, html: scriptPage({ ph: xr, ...S1 }) },
  { id: '02-typing-keyboard-up', name: 'Typing', w: 393, h: 852, html: scriptPage({ ph: p16, ...S1, body: TYPED, save: true, count: '66 words · 30 sec to read aloud', keyboard: true, kbWords: ['I', 'The', 'My'] }) },
  { id: '03-new-script-empty', name: 'New script, empty', w: 393, h: 852, html: scriptPage({ ph: p16, pageTitle: 'New script', back: 'Projects', title: '', body: '', count: '0 words', listenOff: true, record: 'disabled' }) },
  { id: '04-long-free-script-notice', name: 'Long Free script', w: 393, h: 852, html: scriptPage({ ph: p16, ...S4 }) },
  { id: '04b-notices-stacked', name: 'Notices stacked', w: 393, h: 852, html: scriptPage({ ph: p16, ...S4, save: true, count: '4,212 words · 32 min 25 sec to read aloud', notices: ['draft', 'free'], minutes: 33 }) },
  { id: '04c-typing-paste-refused', name: 'Typing, paste refused', w: 393, h: 852, html: scriptPage({ ph: p16, ...S4, body: PASTED, scroll: 652, save: true, count: '1,602 words · 12 min 20 sec to read aloud', notices: ['pasteRefused'], keyboard: true, kbWords: ['It', 'We', 'The'] }) },
  { id: '05-long-free-script-ax5', name: 'Long Free script at AX5', w: 393, h: 852, html: scriptPage({ ph: p16, z: 'AX5', ...S4 }) },
  { id: '06a-takes-page', name: 'Takes page', w: 393, h: 852, html: takesPage({ ph: p16, title: 'My First Video', count: '62 words · 30 sec to read aloud', cards: [
    { img: 'take3.jpg', name: 'Take 2', detail: '34 sec · 27.9 MB · 1080p · today', star: true },
    { img: 'take2.jpg', name: 'Take 1', detail: '31 sec · 25.4 MB · 1080p · today' }] }) },
];

// ---- 06b: both pages side by side, the shared row outlined
function sideBySide() {
  const pad = 48, gapX = 80, top = 120, W = pad * 2 + 393 * 2 + gapX;
  const left = scriptPage({ ph: p16, ...S1, extra: hl(10, 152, 373, 58) });
  const right = takesPage({ ph: p16, title: 'My First Video', count: '62 words · 30 sec to read aloud', cards: [
    { img: 'take3.jpg', name: 'Take 2', detail: '34 sec · 27.9 MB · 1080p · today', star: true },
    { img: 'take2.jpg', name: 'Take 1', detail: '31 sec · 25.4 MB · 1080p · today' }],
    extra: hl(10, 159, 373, 58) });
  return { W, H: top + 852 + 150, html: `<div style="position:relative;width:${W}px;height:${top + 852 + 150}px;background:#0E0E0E">
    <div class="abs board-title" style="left:${pad}px;top:36px">Script page and Takes page: one header row, one red Record</div>
    <div class="abs board-k" style="left:${pad}px;top:${top - 26}px">Script page (the sample, from onboarding). Dashed: ScriptHeaderRow, counting the typed text</div>
    <div class="abs board-k" style="left:${pad + 393 + gapX}px;top:${top - 26}px">Takes page (same script, two takes). Dashed: ScriptHeaderRow, counting the saved script</div>
    <div class="abs" style="left:${pad}px;top:${top}px;border-radius:44px;overflow:hidden;box-shadow:0 0 0 1px #333">${left}</div>
    <div class="abs" style="left:${pad + 393 + gapX}px;top:${top}px;border-radius:44px;overflow:hidden;box-shadow:0 0 0 1px #333">${right}</div>
    <div class="abs board-p" style="left:${pad}px;top:${top + 852 + 28}px;width:${W - pad * 2}px">Same component, same place under the title, same Listen disc and route. The Script page counts what is typed (live); the Takes page counts the saved script. Below the row: the editor on one page, the cards on the other. Record is the same FloatingPrimary with the new .record look on both pages, through the same Record door; "+ New script" on Projects stays saffron.</div>
  </div>` };
}
const sb = sideBySide();
SCREENS.push({ id: '06b-side-by-side', name: 'Side by side', w: sb.W, h: sb.H, html: sb.html });

// ---- 00: the parts board
function board() {
  const W = 1340; let y = 40; let h = '';
  const sec = (t, sub) => { h += `<div class="abs board-h" style="left:40px;top:${y}px">${t}</div>`; if (sub) h += `<div class="abs board-p" style="left:40px;top:${y + 24}px;width:1220px">${sub}</div>`; y += sub ? 62 : 34; };
  const cell = (x, w, label, inner, ch) => { h += `<div class="abs board-k" style="left:${x}px;top:${y}px;width:${w}px">${label}</div><div class="abs" style="left:${x}px;top:${y + 22}px;width:${w}px;background:#000;padding:12px 0;border-radius:6px">${inner}</div>`; };
  h += `<div class="abs board-title" style="left:40px;top:${y}px">Script page with Record: the parts</div>`; y += 60;

  sec('A. ScriptHeaderRow (shared by the Script page and the Takes page)', 'HStack(spacing 12): the count in subheadlineMedium 15 camText2, filling; the Listen disc 44 (DiscButtonStyle, grows to 56). 6 under. Top-aligned at the accessibility sizes. Listen off = the whole disc at 45% and .disabled.');
  setZ('L');
  cell(40, 393, 'Script page, Listen on', `<div style="padding:0 20px">${headerRow({ count: '62 words · 30 sec to read aloud' })}</div>`);
  cell(463, 393, 'Empty script: "0 words", Listen off', `<div style="padding:0 20px">${headerRow({ count: '0 words', listenOff: true })}</div>`);
  cell(886, 393, 'Takes page in Select mode (as built): Listen off', `<div style="padding:0 20px">${headerRow({ count: '62 words · 30 sec to read aloud', listenOff: true })}</div>`);
  y += 100;
  setZ('AX5');
  const capRow = capped('AX1', () => `<div style="padding:0 20px">${headerRow({ count: '1,560 words · 12 min to read aloud' })}</div>`);
  const fullRow = `<div style="padding:0 20px">${headerRow({ count: '1,560 words · 12 min to read aloud' })}</div>`;
  cell(40, 393, 'Script page at AX5: capped at accessibility1', capRow);
  cell(463, 393, 'Takes page at AX5: not capped (it scrolls away, as built)', fullRow);
  setZ('L');
  y += 270;

  sec('B. Record: FloatingPrimary with the new .record look', 'Face recFace #C94A2F (NEW token), label and glyph camText white, Jakarta Bold 17, glyph record.circle 22, 52 tall, padding 20, radius 8, shadow black 50% y 4 blur 16. Pressed 70%, disabled 45%. Docked full width at the accessibility sizes.');
  const cellF = (x, label, inner) => { h += `<div class="abs board-k" style="left:${x}px;top:${y}px;width:240px">${label}</div><div class="abs row" style="left:${x}px;top:${y + 22}px;width:240px;height:92px;background:#000;border-radius:6px;justify-content:center;align-items:center">${inner}</div>`; };
  cellF(40, 'At rest', recordFloat({}));
  cellF(300, 'Pressed (70%)', recordFloat({ state: 'pressed' }));
  cellF(560, 'Disabled (45%): empty script', recordFloat({ state: 'disabled' }));
  cellF(820, 'Saffron stays "create"', newScriptFloat());
  cellF(1080, 'Not chosen: rec #E1573A face', recordFloat({ face: C.rec }));
  y += 130;
  setZ('AX5');
  h += `<div class="abs board-k" style="left:40px;top:${y}px">Docked at AX5 (EditButtonStyle .large look, red)</div><div class="abs" style="left:40px;top:${y + 22}px;width:393px;background:#000;padding:12px 20px 8px;border-radius:6px">${recordDock({})}</div>`;
  setZ('L');
  h += `<div class="abs board-p" style="left:480px;top:${y + 22}px;width:780px">White on recFace #C94A2F: <b>4.66</b> (passes 4.5 for 17 pt text). White on rec #E1573A: <b>3.73</b>, which only passes Apple's 3:1 for bold, so rec stays the camera's colour and the button gets its own, slightly deeper face. recFace on black 4.50 (the shape). Increase Contrast: recFace #B03E26, white 5.89. Disabled: white 45% on recFace 45% over black, exempt (inactive).</div>`;
  y += 170;

  sec('C. The notice slot (NEW home of the old footer lines): under the header row, above the rule', 'Fixed order, top to bottom: Draft not saved, This script is full / Too long to paste, Long script, Free takes are 9 minutes. footnote 13, glyph 14 on the first line, 8 to the words, 6 between lines, 20 at the sides, 12 under the slot. Capped at accessibility1 on the Script page.');
  const all = ['draft', 'full', 'long', 'free'].map(k => noticeLine(k, { minutes: 12 })).join('<div style="height:6px"></div>');
  cell(40, 393, 'Keyboard down, in order (on Free, the 9-minute line replaces Long script)', `<div style="padding:2px 20px 0">${all}</div>`);
  const typing = ['draft', 'pasteRefused'].map(k => noticeLine(k)).join('<div style="height:6px"></div>');
  cell(463, 393, 'Keyboard up: only the lines typing causes', `<div style="padding:2px 20px 0">${typing}</div>`);
  h += `<div class="abs board-p" style="left:886px;top:${y + 22}px;width:380px">Why here: these lines are about the script's length and its saving, and the length is the header row's own number, so they read as its footnote. They push the editor down instead of lying over it, so they never cover the text being typed. Above Record they would cover the last lines and fight Record for the thumb, and Record hides while typing anyway.<br><br>"Get Pro" is saffron footnoteStrong with a 44 touch (NoticeBand's actionLink trick); it opens the Get Pro sheet. At the accessibility sizes it moves under the words.</div>`;
  y += 250;

  sec('D. The typing row (today\'s compact footer, without the count)');
  cell(40, 393, 'Keyboard up only: hairline, Hide keyboard 44', typingRow());
  y += 110;
  return { W, H: y + 20, html: `<div style="position:relative;width:${W}px;height:${y + 20}px;background:#0E0E0E">${h}</div>` };
}
const bd = board();
SCREENS.unshift({ id: '00-parts-board', name: 'Parts board', w: bd.W, h: bd.H, html: bd.html });
