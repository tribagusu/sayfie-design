// Rafie test 01: the phone he holds, drawn over the puppet, and the parts of his hand that come in front of it.
// Layers, back to front (the puppet's own WebGL canvas is under all of them):
//   1. #shadow  the phone's soft shadow, kept only where his hand is (light from the upper right, as poser.js: down-left)
//   2. #phone   a dark iPhone XR shaped body, the Record screen inside it (build/screen.js), a faint glass sheen
//   3. #thumb   the thumb of the SAME hand sprite poser.js drew (pixels only moved, never painted), over the phone's edge
// The phone is placed from the wrist the poser reports, so a pose change carries the phone with it.
(() => {
  window.setOpt = o => { if (o.pose) window.POSE_OVERRIDE = o.pose; if (o.phone) Object.assign(PH, o.phone); if (o.debug) PH.debug = true; if (o.ghost) phone.style.opacity = o.ghost; };
  // phone, in screen px of the 1080 x 1920 page. XR body 75.7 x 150.9 mm (1 : 1.993); screen 414 x 896 pt.
  const PH = window.PHONE = {
    w: 245,                // body width (about 1.3 x his hand's width: a little larger than life, see notes.md)
    dx: 90, dy: -295,      // body centre relative to his wrist: the phone rests on his palm, the cuff and wrist show below it
    rot: -4,               // degrees, + = clockwise
    bezel: 0.052,          // of the width, each side
    radius: 0.16,          // body corner radius, of the width
    sideW: 5,              // the visible aluminium side (the phone turns a little toward his face)
    shadow: { dx: -8, dy: 14, blur: 8, op: 0.6 },
    // thumb: the part of the sprite in front of the phone, a polygon in sprite px of the sprite as stored (R = his left hand)
    thumb: [[0, 150], [86, 150], [84, 205], [80, 260], [78, 400], [0, 400]],
    thumbFeather: 1.2,
    thumbShadow: { dx: -3, dy: 5, blur: 5, op: 0.45 },
    debug: false,
  };
  const over = document.getElementById('over');
  over.innerHTML = '<canvas id="shadow" width="1080" height="1920"></canvas><div id="phone"><div class="side"></div><div class="body"><div class="screen"><div class="ui"></div><div class="glass"></div></div></div></div><canvas id="thumb" width="1080" height="1920"></canvas>';
  const phone = document.getElementById('phone'), shadowC = document.getElementById('shadow'), thumbC = document.getElementById('thumb');
  if (window.VIEW !== 'preview') phone.querySelector('.ui').innerHTML = (window.SCREEN_HTML || '').replace('build/preview.png', `build/preview-${window.BG}.png`);   // the preview pass makes build/preview.png, so it cannot show it
  const imgs = {};
  const img = src => imgs[src] || (imgs[src] = new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('no image ' + src)); i.src = src; }));

  function layout(wrist) {
    const w = PH.w, h = Math.round(w * 1.993), cx = wrist[0] + PH.dx, cy = wrist[1] + PH.dy;
    const bz = w * PH.bezel, sw = w - 2 * bz, s = sw / 414, sh = 896 * s;
    Object.assign(phone.style, { left: (cx - w / 2) + 'px', top: (cy - h / 2) + 'px', width: w + 'px', height: h + 'px', transform: `rotate(${PH.rot}deg)` });
    phone.style.setProperty('--r', (w * PH.radius) + 'px'); phone.style.setProperty('--sr', (w * PH.radius - bz * 0.8) + 'px');
    phone.style.setProperty('--side', PH.sideW + 'px');
    const scr = phone.querySelector('.screen'); Object.assign(scr.style, { left: bz + 'px', top: ((h - sh) / 2) + 'px', width: sw + 'px', height: sh + 'px' });
    phone.querySelector('.ui').style.transform = `scale(${s})`;
    return { cx, cy, w, h };
  }
  // the phone's outline as a canvas path (body + its visible side), in page px
  function phonePath(ctx, L) {
    ctx.save(); ctx.translate(L.cx, L.cy); ctx.rotate(PH.rot * Math.PI / 180);
    ctx.beginPath(); ctx.roundRect(-L.w / 2 - PH.sideW, -L.h / 2, L.w + PH.sideW, L.h, L.w * PH.radius); ctx.restore();
  }
  function spriteTransform(ctx, c, tw, th) {   // sprite px -> page px, from three of the quad's corners
    const [p0, p1, p2] = c; ctx.setTransform((p1[0] - p0[0]) / tw, (p1[1] - p0[1]) / tw, (p2[0] - p0[0]) / th, (p2[1] - p0[1]) / th, p0[0], p0[1]);
  }
  async function drawOver(st, L) {
    const hc = window.handCornersAt(st, 'R'), src = `${window.POSE_ASSETS_BASE}hands/hand-${hc.hand}-R.png`, hand = await img(src);
    // 1. phone shadow, only on his hand (the background is far behind him and the hoodie is not under the phone here)
    let x = shadowC.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 1080, 1920);
    x.filter = `blur(${PH.shadow.blur}px)`; x.fillStyle = `rgba(0,0,0,${PH.shadow.op})`;
    x.save(); x.translate(PH.shadow.dx, PH.shadow.dy); phonePath(x, L); x.fill(); x.restore(); x.filter = 'none';
    x.globalCompositeOperation = 'destination-in'; spriteTransform(x, hc.corners, hand.width, hand.height); x.drawImage(hand, 0, 0);
    x.globalCompositeOperation = 'source-over'; x.setTransform(1, 0, 0, 1, 0, 0);
    // 3. the thumb over the phone's edge: the sprite clipped to the thumb polygon, softened, with its own contact shadow on the glass
    const t = thumbC.getContext('2d'); t.setTransform(1, 0, 0, 1, 0, 0); t.clearRect(0, 0, 1080, 1920);
    const piece = document.createElement('canvas'); piece.width = hand.width; piece.height = hand.height;
    const pc = piece.getContext('2d');
    // poser.js multiplies sprite colour by GRADE [1, 0.99, 0.975]; the same here so the thumb matches the rest of the hand
    pc.drawImage(hand, 0, 0); pc.globalCompositeOperation = 'multiply'; pc.fillStyle = 'rgb(255,252,249)'; pc.fillRect(0, 0, hand.width, hand.height);
    pc.globalCompositeOperation = 'destination-in'; pc.drawImage(hand, 0, 0);
    const mask = document.createElement('canvas'); mask.width = hand.width; mask.height = hand.height; const mc = mask.getContext('2d');
    mc.filter = `blur(${PH.thumbFeather}px)`; mc.beginPath(); PH.thumb.forEach(([a, b], i) => i ? mc.lineTo(a, b) : mc.moveTo(a, b)); mc.closePath(); mc.fillStyle = '#000'; mc.fill();
    pc.globalCompositeOperation = 'destination-in'; pc.drawImage(mask, 0, 0); pc.globalCompositeOperation = 'source-over';
    // thumb shadow: on the phone only
    const sh = document.createElement('canvas'); sh.width = 1080; sh.height = 1920; const sx = sh.getContext('2d');
    spriteTransform(sx, hc.corners, hand.width, hand.height); sx.filter = `blur(${PH.thumbShadow.blur}px)`; sx.drawImage(piece, 0, 0); sx.filter = 'none';
    sx.setTransform(1, 0, 0, 1, 0, 0); sx.globalCompositeOperation = 'source-in'; sx.fillStyle = `rgba(0,0,0,${PH.thumbShadow.op})`; sx.fillRect(0, 0, 1080, 1920);
    sx.globalCompositeOperation = 'destination-in'; phonePath(sx, L); sx.fill();
    t.drawImage(sh, PH.thumbShadow.dx, PH.thumbShadow.dy);
    spriteTransform(t, hc.corners, hand.width, hand.height); t.drawImage(piece, 0, 0);
    if (PH.debug) { t.strokeStyle = 'lime'; t.lineWidth = 2; t.beginPath(); PH.thumb.forEach(([a, b], i) => i ? t.lineTo(a, b) : t.moveTo(a, b)); t.closePath(); t.stroke(); t.strokeStyle = 'red'; t.strokeRect(0, 0, hand.width, hand.height); }
    t.setTransform(1, 0, 0, 1, 0, 0);
  }
  const rf = window.renderFrame;
  window.renderFrame = async i => {
    const m = rf(i);
    if (window.VIEW === 'preview') { over.style.display = 'none'; return m; }
    const pl = TIMELINE.shots[0].place, w = m.posePts.R.wrist, wrist = [pl.x + pl.s * w[0], pl.y + pl.s * w[1]];
    const L = layout(wrist); await drawOver(stateAt(i / TIMELINE.fps), L);
    await document.fonts.ready;
    m.phone = { ...L, wrist, rot: PH.rot };
    return m;
  };
})();
