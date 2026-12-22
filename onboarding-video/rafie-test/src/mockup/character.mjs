// character.mjs - the one illustrated Sayfie character (a generic young adult man, no likeness, not Rafie), his room, and the poses the four videos need.
// Changed on 2026-12-08 (the founder): the character is a man; short hair, squarer jaw, broader shoulders, heavier brows.
// Flat 2D vector shapes only (paths, ellipses, round-capped strokes), so every pose can be rebuilt in code or a small vector animation.
// Every function returns SVG markup in its own local units; scenes place it with translate/scale.

export const K = {
  skin: '#C68A62', skinSh: '#A96F4E', hair: '#221A16', top: '#3F6970', topSh: '#33585E', eye: '#1F1713',
  mouth: '#6B2E25', cheek: '#E39A7E', teeth: '#F4EDE4',
  wallTop: '#3A3024', wallBot: '#1E1912', shelf: '#4A3D2C', desk: '#4C3B2A', deskTop: '#5E4A35',
  books: ['#7A5A3A', '#5C6B5A', '#8A4E3B', '#B8935A', '#4F5A6B'], leaf: '#4F6B48', leafSh: '#3E5739', pot: '#5A4633',
  phone: '#121212', phoneEdge: '#3A3A3A', glow: '#F0B449',
};

let uid = 0;
const id = p => `${p}${++uid}`;

// ---- the room behind him (warm, dark, the same in every shot): wall, a shelf with books, a plant, a lamp's saffron glow
export function room(w, h, o) {
  o = o || {};
  const g = id('wall'), r = id('lamp');
  const sx = o.shelfX ?? w * 0.08, sy = o.shelfY ?? h * 0.30, sw = o.shelfW ?? w * 0.34, u = o.unit ?? Math.min(w, h) / 300;
  const books = K.books.map((c, i) => `<rect x="${sx + 8 * u + i * 11 * u}" y="${sy - (22 + (i % 3) * 5) * u}" width="${9 * u}" height="${(22 + (i % 3) * 5) * u}" rx="${1.5 * u}" fill="${c}"/>`).join('');
  const px = o.plantX ?? w * 0.84, py = o.plantY ?? h * 0.62;
  const leaves = [[-14, -34, -30], [12, -40, 25], [0, -50, 0], [-22, -18, -55], [22, -20, 55]].map(([dx, dy, a], i) =>
    `<ellipse cx="${px + dx * u}" cy="${py + dy * u}" rx="${9 * u}" ry="${22 * u}" transform="rotate(${a} ${px + dx * u} ${py + dy * u})" fill="${i % 2 ? K.leafSh : K.leaf}"/>`).join('');
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K.wallTop}"/><stop offset="1" stop-color="${K.wallBot}"/></linearGradient>
    <radialGradient id="${r}" cx="${o.lampX ?? 0.86}" cy="${o.lampY ?? 0.12}" r="0.55"><stop offset="0" stop-color="${K.glow}" stop-opacity="0.22"/><stop offset="1" stop-color="${K.glow}" stop-opacity="0"/></radialGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#${g})"/><rect width="${w}" height="${h}" fill="url(#${r})"/>
    ${o.noShelf ? '' : `${books}<rect x="${sx}" y="${sy}" width="${sw}" height="${5 * u}" rx="${1.5 * u}" fill="${K.shelf}"/>`}
    ${o.noPlant ? '' : `${leaves}<path d="M${px - 16 * u},${py} L${px + 16 * u},${py} L${px + 12 * u},${py + 26 * u} L${px - 12 * u},${py + 26 * u} Z" fill="${K.pot}"/>`}`;
}

// ---- front view, head centre at (0,0), head about 100 units tall, shoulders to y 190.
// gaze: lens | down | away ; mouth: smile | talk | grin | read | neutral ; turn: features shift for 'away'
export function front(o) {
  o = o || {};
  const gaze = o.gaze || 'lens', m = o.mouth || 'smile', fx = gaze === 'away' ? 6 : 0;
  let s = '';
  s += `<path d="M-17,26 L-17,72 L17,72 L17,26 Z" fill="${K.skinSh}"/>`;
  s += `<path d="M-120,200 C-120,100 -88,78 -30,70 L30,70 C88,78 120,100 120,200 Z" fill="${K.top}"/>`;
  s += `<path d="M-64,200 C-62,150 -54,118 -44,100" stroke="${K.topSh}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M64,200 C62,150 54,118 44,100" stroke="${K.topSh}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M-26,70 Q0,96 26,70 Z" fill="${K.skinSh}"/>`;
  s += `<ellipse cx="-41" cy="4" rx="7" ry="10" fill="${K.skinSh}"/><ellipse cx="41" cy="4" rx="7" ry="10" fill="${K.skinSh}"/>`;
  // face: a squarer jaw than an ellipse
  s += `<path d="M-40,-4 C-40,-34 -24,-48 0,-48 C24,-48 40,-34 40,-4 C40,20 36,34 26,43 C18,50 -18,50 -26,43 C-36,34 -40,20 -40,-4 Z" fill="${K.skin}"/>`;
  // hair: short, a soft quiff, sides cut close above the ears
  s += `<path d="M-42,-4 C-48,-44 -26,-64 2,-63 C30,-62 50,-46 42,-4 C40,-16 38,-24 34,-28 C22,-30 2,-34 -12,-42 C-20,-34 -30,-28 -36,-24 C-39,-16 -41,-10 -42,-4 Z" fill="${K.hair}"/>`;
  s += `<path d="M-14,-42 C-6,-56 18,-60 30,-50 C20,-50 6,-46 -2,-38 Z" fill="${K.hair}"/>`;
  // brows, eyes
  for (const ex of [-15, 15]) {
    const x = ex + fx;
    if (gaze === 'down') {
      s += `<path d="M${x - 8},-15 Q${x},-18 ${x + 8},-15" stroke="${K.hair}" stroke-width="4.4" fill="none" stroke-linecap="round"/>`;
      s += `<ellipse cx="${x}" cy="2.5" rx="4.4" ry="4.6" fill="${K.eye}"/><path d="M${x - 6},-2.6 L${x + 6},-2.6 L${x + 6},1.4 Q${x},-0.6 ${x - 6},1.4 Z" fill="${K.skin}"/>`;
      s += `<path d="M${x - 6},1.2 Q${x},-1 ${x + 6},1.2" stroke="${K.eye}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    } else {
      const dx = gaze === 'away' ? 3 : 0;
      s += `<path d="M${x - 8},-16 Q${x},-20 ${x + 8},-16" stroke="${K.hair}" stroke-width="4.4" fill="none" stroke-linecap="round"/>`;
      s += `<ellipse cx="${x + dx}" cy="-2" rx="4.2" ry="5.2" fill="${K.eye}"/><circle cx="${x + dx + 1.4}" cy="-4" r="1.3" fill="#fff" opacity="0.85"/>`;
    }
  }
  s += `<path d="M${fx - 2},7 Q${fx + 3},14 ${fx + 5},12" stroke="${K.skinSh}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  if (m !== 'neutral' && m !== 'read') s += `<ellipse cx="${fx - 24}" cy="14" rx="7" ry="4" fill="${K.cheek}" opacity="0.22"/><ellipse cx="${fx + 24}" cy="14" rx="7" ry="4" fill="${K.cheek}" opacity="0.22"/>`;
  s += mouthFront(m, fx);
  return `<g transform="translate(${o.x || 0},${o.y || 0}) scale(${o.s || 1})">${s}</g>`;
}
function mouthFront(m, fx) {
  if (m === 'smile') return `<path d="M${fx - 11},22 Q${fx},31 ${fx + 11},22" stroke="${K.mouth}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if (m === 'talk') return `<ellipse cx="${fx}" cy="25" rx="7.5" ry="5.8" fill="${K.mouth}"/><path d="M${fx - 5},21.5 L${fx + 5},21.5 L${fx + 4},23.5 L${fx - 4},23.5 Z" fill="${K.teeth}"/>`;
  if (m === 'read') return `<ellipse cx="${fx}" cy="25" rx="4.5" ry="3.4" fill="${K.mouth}"/>`;
  if (m === 'grin') return `<path d="M${fx - 15},20 Q${fx},40 ${fx + 15},20 Z" fill="${K.mouth}"/><path d="M${fx - 13},21 L${fx + 13},21 Q${fx + 11},26.5 ${fx},26.5 Q${fx - 11},26.5 ${fx - 13},21 Z" fill="${K.teeth}"/>`;
  return `<path d="M${fx - 7},24 Q${fx},26 ${fx + 7},24" stroke="${K.mouth}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
}

// ---- side view, facing right; head centre (0,0); shoulder joint (0,92). arm: bent | mid | straight | desk | none
// mouth: smile | talk | grin | read ; gaze: phone (level) | down
export const ARM = {
  bent: { elbow: [30, 152], hand: [74, 8] },
  mid: { elbow: [86, 118], hand: [132, 30] },
  straight: { elbow: [92, 48], hand: [178, 4] },
  desk: { elbow: [26, 176], hand: [104, 172] },
};
export function side(o) {
  o = o || {};
  const m = o.mouth || 'smile', arm = o.arm || 'straight';
  let s = '';
  s += `<path d="M-46,62 C-54,90 -56,150 -52,240 L40,240 C44,160 42,96 32,64 C14,54 -28,54 -46,62 Z" fill="${K.top}"/>`;
  s += `<path d="M-14,22 L-18,68 L16,68 L14,28 Z" fill="${K.skinSh}"/>`;
  // face in profile: forehead, nose tip (47,6), lips, chin (36,33), jaw back to the neck
  s += `<path d="M-34,-14 C-36,-48 10,-60 30,-44 C40,-36 42,-22 41,-10 L47,6 C48,8 46,10 42,11 C44,16 43,20 39,22 C41,26 40,30 38,33 C39,42 33,48 22,49 C10,50 -2,48 -12,40 C-22,32 -32,18 -34,-14 Z" fill="${K.skin}"/>`;
  s += `<path d="M42,-24 C44,-44 26,-62 0,-62 C-28,-62 -44,-44 -43,-18 C-43,-6 -41,4 -37,10 C-33,2 -28,-6 -20,-14 L-14,-6 C-10,-18 -2,-24 8,-26 C20,-28 32,-27 42,-24 Z" fill="${K.hair}"/>`;
  s += `<path d="M30,-40 C38,-50 46,-44 44,-30 C40,-36 36,-38 30,-40 Z" fill="${K.hair}"/><ellipse cx="-6" cy="4" rx="7" ry="10" fill="${K.skinSh}"/><path d="M-8,0 Q-4,4 -7,9" stroke="#8E5C40" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  const down = o.gaze === 'down';
  s += down ? `<path d="M25,-6 Q29,-3 33,-6" stroke="${K.eye}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
    : `<ellipse cx="31" cy="-6" rx="2.8" ry="3.6" fill="${K.eye}"/>`;
  s += `<path d="M23,${down ? -15 : -17} Q31,${down ? -17 : -20} 39,${down ? -15 : -17}" stroke="${K.hair}" stroke-width="4.2" fill="none" stroke-linecap="round"/>`;
  if (m !== 'read') s += `<ellipse cx="20" cy="14" rx="7" ry="4" fill="${K.cheek}" opacity="0.22"/>`;
  if (m === 'smile') s += `<path d="M40,25 Q36,28 31,25" stroke="${K.mouth}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  else if (m === 'talk') s += `<path d="M42,22 L32,25 L39,30 Z" fill="${K.mouth}"/>`;
  else if (m === 'read') s += `<path d="M41,24 L35,25 L39,28 Z" fill="${K.mouth}"/>`;
  else if (m === 'grin') s += `<path d="M42,21 Q36,33 28,23 Z" fill="${K.mouth}"/><path d="M41,21.5 L31,23 L33,25 L40,24 Z" fill="${K.teeth}"/>`;
  // the arm nearest us, the phone in its hand (screen facing him, so from the side we see its edge, lit on his side)
  if (arm !== 'none') {
    const a = ARM[arm]; const [ex, ey] = a.elbow, [hx, hy] = a.hand;
    const ph = o.phone === false ? '' : phoneEdge(hx + 4, hy, o.phoneTilt ?? 0, arm === 'desk');
    s += `<path d="M-2,86 L${ex},${ey} L${hx},${hy}" stroke="${K.top}" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<ellipse cx="-6" cy="86" rx="22" ry="20" fill="${K.top}"/><path d="M-2,86 L${ex},${ey}" stroke="${K.topSh}" stroke-width="2" opacity="0.6" fill="none"/>`;
    s += ph;
    s += `<ellipse cx="${hx + 2}" cy="${hy + 6}" rx="11" ry="12" fill="${K.skin}"/><ellipse cx="${hx + 8}" cy="${hy - 6}" rx="4.5" ry="8" fill="${K.skin}" transform="rotate(-10 ${hx + 8} ${hy - 6})"/>`;
  }
  return `<g transform="translate(${o.x || 0},${o.y || 0}) scale(${o.s || 1})">${s}</g>`;
}
function phoneEdge(x, y, tilt, none) {
  if (none) return '';
  return `<g transform="rotate(${tilt} ${x} ${y})"><rect x="${x}" y="${y - 40}" width="9" height="72" rx="3" fill="${K.phone}" stroke="${K.phoneEdge}" stroke-width="1.2"/>
    <rect x="${x}" y="${y - 37}" width="2.2" height="66" rx="1" fill="#F6E7C8" opacity="0.75"/></g>`;
}

// the phone on a small stand, seen from the side (not used since 2026-12-08): screen toward him (left)
export function phoneOnStand(x, y, s) {
  return `<g transform="translate(${x},${y}) scale(${s || 1})">
    <ellipse cx="6" cy="78" rx="22" ry="4" fill="#0E0B08" opacity="0.6"/>
    <path d="M-12,78 L24,78 L20,72 L-8,72 Z" fill="#2B2B2B"/><rect x="2" y="20" width="7" height="54" fill="#2B2B2B"/>
    <rect x="-1" y="-38" width="10" height="74" rx="3" fill="${K.phone}" stroke="${K.phoneEdge}" stroke-width="1.2"/>
    <rect x="-1" y="-35" width="2.4" height="68" rx="1" fill="#F6E7C8" opacity="0.75"/></g>`;
}

// ---- a thumb entering from the lower right, its tip at (0,0) (used on screen beats for taps and the trim drag)
export function thumbSvg(x, y, angle, s) {
  return `<svg class="abs" style="left:${x - 200}px;top:${y - 200}px;overflow:visible" width="400" height="400" viewBox="-200 -200 400 400">
    <g transform="rotate(${angle ?? -28}) scale(${s || 1})">
      <path d="M-20,8 C-22,-14 -10,-22 0,-22 C12,-22 22,-12 20,10 L26,190 L-30,190 Z" fill="${K.skin}"/>
      <path d="M-10,-6 C-10,-16 -4,-18 0,-18 C6,-18 11,-15 11,-6 L10,10 C4,13 -4,13 -10,10 Z" fill="#E2B194"/>
      <path d="M-24,70 C-10,78 10,78 24,70" stroke="${K.skinSh}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    </g></svg>`;
}
