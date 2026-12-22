// Rafie test 02: the phone held up from the frame's bottom edge, over the puppet in its rest pose (arms down, so no raised
// sleeve is ever drawn). The kept frame is the page's top 1440 px; the phone's foot runs a little past that edge, so his
// hand, wrist and sleeve are all below the frame and only his thumb shows, curled over the phone's right edge.
// Layers, back to front (the puppet's own WebGL canvas is under all of them):
//   1. #shade   the phone's soft shadow on his hoodie (light from the upper right, as poser.js: it falls down-left)
//   2. #phone   the iPhone XR body (phone.css + phone2.css), a screen from build/screens2.js inside it, glass sheen, grain
//   3. #thumb   his thumb: a shaded shape in the hand sprites' own skin colours (sampled from poses/v1 hand-point-R.png),
//               with a low-contrast nail and a crease, its contact shadow on the glass. The poses/v1 sprites have no thumb
//               that survives this size (test 01's cut-out read long and flat), so this part is drawn, not cut from art.
(() => {
  const SHOT = window.SHOT;
  // ?round=3 (test 03, the founder's call on 2026-12-09): the thumb alone holds the phone (no fingertips on the left edge, the
  // other fingers are behind it), a soft contact shade at the phone's lower left instead, and the phone moved left so the
  // phone and thumb keep a clear gap from the page's Pause control (checked by build3.sh from the frame's metadata)
  const ROUND = +(new URLSearchParams(location.search).get('round') || 2);
  window.setOpt = o => { if (o.phone) Object.assign(PH, o.phone); if (o.thumb) Object.assign(TH, o.thumb); if (o.fingers) Object.assign(FG, o.fingers); if (o.debug) DEBUG = true; };
  let DEBUG = false;
  // phone, in px of the 1080 x 1920 page. XR body 75.7 x 150.9 mm (1 : 1.993). bottom: its lowest point before the turn.
  // cx keeps its right edge about 190 px (66 pt on the XR page) left of the frame's edge, so the page's Pause control
  // (spec section 5, bottom-trailing corner) sits on the background and never on the phone's screen.
  const PH = window.PHONE = Object.assign({ w: 290, cx: 742, bottom: 1452, rot: -4, bezel: 0.052, radius: 0.16, sideW: 4,
    shade: { dx: -34, dy: 26, blur: 26, op: 0.32 }, foot: { op: 0.42, blur: 14, w: 120, h: 70 } }, ROUND >= 3 ? { cx: 662 } : {});
  // thumb, in px. Placed by its tip, measured in the phone's own frame from its right edge and its bottom; ang is the turn of
  // its axis from straight up (+ leans the tip left, onto the glass). W is its width (about 0.26 of the phone's, as a real
  // thumb on a 75.7 mm phone); len runs from the tip down past the frame's edge.
  const TH = window.THUMB = Object.assign({ fromRight: 30, fromBottom: 150, ang: 16, W: 66, len: 260,
    skin: '#DC8D59', shadeSide: 'rgba(150,78,38,0.55)', lit: 'rgba(255,206,165,0.30)', nail: 'rgba(232,166,128,0.42)', nailRim: 'rgba(170,98,58,0.22)',
    crease: 'rgba(150,78,40,0.30)', blur: 0.9, glass: { dx: -6, dy: 9, blur: 7, op: 0.5 } }, ROUND >= 3 ? { ang: 14 } : {});
  // fingertips (listed ring, middle, index: drawn from the bottom up, so each casts its soft shadow on the one below): they curl round the phone's left edge from behind it. Each is placed by its centre
  // on that edge (from the phone's bottom), out: how far it bulges past the edge, in: how far its tip lies on the glass.
  const FG = window.FINGERS = Object.assign({ at: [146, 191, 237], W: [45, 50, 52], out: [34, 40, 43], in: [20, 22, 22], tilt: [-2, -6, -10], ao: 0.35 }, ROUND >= 3 ? { at: [] } : {});
  const over = document.getElementById('over');
  over.innerHTML = '<canvas id="shade" width="1080" height="1920"></canvas><div id="phone"><div class="side"></div><div class="body"><div class="screen"><div class="ui"></div><div class="glass"></div><div class="grain"></div></div></div></div><canvas id="thumb" width="1080" height="1920"></canvas>';
  const phone = document.getElementById('phone'), shadeC = document.getElementById('shade'), thumbC = document.getElementById('thumb');
  if (SHOT !== 'preview') phone.querySelector('.ui').innerHTML = (window.SCREENS || {})[SHOT] || '';

  function layout() {
    const w = PH.w, h = Math.round(w * 1.993), cx = PH.cx, cy = PH.bottom - h / 2;
    const bz = w * PH.bezel, sw = w - 2 * bz, s = sw / 414, sh = 896 * s;
    Object.assign(phone.style, { left: (cx - w / 2) + 'px', top: (cy - h / 2) + 'px', width: w + 'px', height: h + 'px', transform: `rotate(${PH.rot}deg)` });
    phone.style.setProperty('--r', (w * PH.radius) + 'px'); phone.style.setProperty('--sr', (w * PH.radius - bz * 0.8) + 'px');
    phone.style.setProperty('--side', PH.sideW + 'px');
    const scr = phone.querySelector('.screen'); Object.assign(scr.style, { left: bz + 'px', top: ((h - sh) / 2) + 'px', width: sw + 'px', height: sh + 'px' });
    phone.querySelector('.ui').style.transform = `scale(${s})`;
    return { cx, cy, w, h, screenScale: s };
  }
  const onPhone = (L, x, y) => { const a = PH.rot * Math.PI / 180; return [L.cx + x * Math.cos(a) - y * Math.sin(a), L.cy + x * Math.sin(a) + y * Math.cos(a)]; };
  function phonePath(ctx, L) {
    ctx.save(); ctx.translate(L.cx, L.cy); ctx.rotate(PH.rot * Math.PI / 180);
    ctx.beginPath(); ctx.roundRect(-L.w / 2 - PH.sideW, -L.h / 2, L.w + PH.sideW, L.h, L.w * PH.radius); ctx.restore();
  }
  // the thumb's outline in its own frame: tip at the origin, the axis running down (+y) to the root. The tip is broad and
  // a little flattened, the sides widen slowly toward the root.
  function thumbPath(c, W, len) {
    const r = W / 2, ry = W * 0.46;
    c.beginPath(); c.moveTo(-r, ry);
    c.bezierCurveTo(-r, ry * 0.18, -r * 0.55, 0, 0, 0); c.bezierCurveTo(r * 0.55, 0, r, ry * 0.18, r, ry);
    c.bezierCurveTo(r * 1.02, len * 0.4, r * 1.1, len * 0.7, r * 1.16, len); c.lineTo(-r * 1.1, len);
    c.bezierCurveTo(-r * 1.06, len * 0.7, -r * 1.02, len * 0.4, -r, ry); c.closePath();
  }
  function drawThumb(c, W, len) {
    const r = W / 2;
    thumbPath(c, W, len); c.save(); c.clip();
    c.fillStyle = TH.skin; c.fillRect(-W, -10, 2 * W, len + 20);
    // across: the side away from the key light in shade, the lit side warm and light (the sprites' own shading)
    let g = c.createLinearGradient(-r * 1.1, 0, r * 1.1, 0);
    g.addColorStop(0, TH.shadeSide); g.addColorStop(0.42, 'rgba(150,78,38,0)'); g.addColorStop(0.72, 'rgba(255,206,165,0)'); g.addColorStop(1, TH.lit);
    c.fillStyle = g; c.fillRect(-W, -10, 2 * W, len + 20);
    // the rounded top of the tip catches the light
    g = c.createRadialGradient(r * 0.2, W * 0.28, 0, r * 0.2, W * 0.28, W * 0.62); g.addColorStop(0, 'rgba(255,214,180,0.28)'); g.addColorStop(1, 'rgba(255,214,180,0)');
    c.fillStyle = g; c.fillRect(-W, -10, 2 * W, W * 1.2);
    // the nail: low contrast, as the painted hands' fingertips
    c.save(); c.translate(r * 0.16, W * 0.42); c.rotate(0.12); c.beginPath(); c.ellipse(0, 0, W * 0.23, W * 0.30, 0, 0, Math.PI * 2);
    c.fillStyle = TH.nail; c.fill(); c.lineWidth = 1.6; c.strokeStyle = TH.nailRim; c.stroke();
    g = c.createLinearGradient(-W * 0.2, -W * 0.3, W * 0.2, W * 0.3); g.addColorStop(0, 'rgba(255,240,228,0.35)'); g.addColorStop(1, 'rgba(255,240,228,0)'); c.fillStyle = g; c.fill(); c.restore();
    // the joint's crease, faint
    c.beginPath(); c.moveTo(-r * 0.55, W * 1.18); c.quadraticCurveTo(0, W * 1.08, r * 0.6, W * 1.16); c.lineWidth = 2.2; c.strokeStyle = TH.crease; c.stroke();
    c.restore();
  }
  // one fingertip in its own frame: x runs onto the glass (the phone's edge at 0), y across the finger. Both ends round: the
  // tip on the glass, and the finger's curve where it turns back behind the phone.
  function drawFinger(c, W, out, inn) {
    const r = W / 2; c.beginPath(); c.roundRect(-out, -r, out + inn, W, [r * 0.9, r, r, r * 0.9]); c.save(); c.clip();
    c.fillStyle = TH.skin; c.fillRect(-out - 2, -r - 2, out + inn + 4, W + 4);
    let g = c.createLinearGradient(0, -r, 0, r); g.addColorStop(0, TH.lit); g.addColorStop(0.45, 'rgba(255,206,165,0)'); g.addColorStop(0.62, 'rgba(150,78,38,0)'); g.addColorStop(1, TH.shadeSide);
    c.fillStyle = g; c.fillRect(-out - 2, -r - 2, out + inn + 4, W + 4);
    g = c.createLinearGradient(-out, 0, inn, 0); g.addColorStop(0, 'rgba(120,60,30,0.35)'); g.addColorStop(0.5, 'rgba(120,60,30,0)'); c.fillStyle = g; c.fillRect(-out - 2, -r - 2, out + inn + 4, W + 4);
    // the tip's rounded top catches the light; the finger's lower side, against the next finger, sits in a little shade
    g = c.createRadialGradient(inn - W * 0.3, -r * 0.35, 0, inn - W * 0.3, -r * 0.35, W * 0.45); g.addColorStop(0, 'rgba(255,214,180,0.22)'); g.addColorStop(1, 'rgba(255,214,180,0)'); c.fillStyle = g; c.fillRect(-out - 2, -r - 2, out + inn + 4, W + 4);
    c.restore();
  }
  function draw(L) {
    // 1. the phone's shadow on his hoodie: wide and soft (the phone is a hand's length in front of him)
    let x = shadeC.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 1080, 1920);
    x.filter = `blur(${PH.shade.blur}px)`; x.fillStyle = `rgba(20,12,6,${PH.shade.op})`; x.translate(PH.shade.dx, PH.shade.dy); phonePath(x, L); x.fill(); x.setTransform(1, 0, 0, 1, 0, 0); x.filter = 'none';
    // round 3: the hand behind the phone's lower left, felt only as a soft shade along that edge (no fingers drawn)
    if (ROUND >= 3) { const f = PH.foot, c = onPhone(L, -L.w / 2 - PH.sideW, L.h / 2 - f.h * 0.6); x.save(); x.filter = `blur(${f.blur}px)`; x.translate(c[0], c[1]); x.rotate(PH.rot * Math.PI / 180);
      const g = x.createRadialGradient(0, 0, 0, 0, 0, f.w); g.addColorStop(0, `rgba(25,14,6,${f.op})`); g.addColorStop(1, 'rgba(25,14,6,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(0, 0, f.w * 0.55, f.w, 0, 0, Math.PI * 2); x.fill(); x.restore(); x.filter = 'none'; }
    // 3. the thumb, drawn on its own canvas, then softened to the art's sharpness; its contact shadow on the glass only
    const tip = onPhone(L, L.w / 2 - TH.fromRight, L.h / 2 - TH.fromBottom);
    const tc = document.createElement('canvas'); tc.width = 1080; tc.height = 1920; const t0 = tc.getContext('2d');
    t0.save(); t0.translate(tip[0], tip[1]); t0.rotate((PH.rot - TH.ang) * Math.PI / 180); drawThumb(t0, TH.W, TH.len); t0.restore();
    FG.at.forEach((y, i) => {
      const p = onPhone(L, -L.w / 2 - PH.sideW, L.h / 2 - y), W = FG.W[i], out = FG.out[i], inn = FG.in[i] + PH.sideW;
      t0.save(); t0.translate(p[0], p[1]); t0.rotate((PH.rot + FG.tilt[i]) * Math.PI / 180);
      if (i) { t0.save(); t0.filter = 'blur(4px)'; t0.fillStyle = `rgba(70,30,10,${FG.ao})`; t0.beginPath(); t0.roundRect(-out, -W / 2 + 6, out + inn, W, W / 2); t0.fill(); t0.restore(); }
      drawFinger(t0, W, out, inn); t0.restore(); });
    const t = thumbC.getContext('2d'); t.setTransform(1, 0, 0, 1, 0, 0); t.clearRect(0, 0, 1080, 1920);
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const sx = s.getContext('2d');
    sx.filter = `blur(${TH.glass.blur}px)`; sx.drawImage(tc, TH.glass.dx, TH.glass.dy); sx.filter = 'none';
    sx.globalCompositeOperation = 'source-in'; sx.fillStyle = `rgba(0,0,0,${TH.glass.op})`; sx.fillRect(0, 0, 1080, 1920);
    sx.globalCompositeOperation = 'destination-in'; phonePath(sx, L); sx.fill();
    t.drawImage(s, 0, 0);
    t.filter = `blur(${TH.blur}px)`; t.drawImage(tc, 0, 0); t.filter = 'none';
    if (DEBUG) { t.strokeStyle = 'red'; t.lineWidth = 2; t.beginPath(); t.moveTo(0, 1440); t.lineTo(1080, 1440); t.stroke(); t.fillStyle = 'red'; t.fillRect(tip[0] - 3, tip[1] - 3, 6, 6); }
    return { tip };
  }
  const rf = window.renderFrame;
  window.renderFrame = async i => {
    const m = rf(i);
    if (SHOT === 'preview') { over.style.display = 'none'; return m; }
    const L = layout(); const d = draw(L);
    await document.fonts.ready;
    // the right-most painted x of the phone and thumb layers in the frame's lower 200 px (where the Pause control sits)
    const right = cv => { const g = cv.getContext('2d').getImageData(600, 1240, 480, 200).data; let mx = 0; for (let k = 3; k < g.length; k += 4) if (g[k] > 24) mx = Math.max(mx, 600 + ((k - 3) / 4) % 480); return mx; };
    const pr = onPhone(L, L.w / 2, L.h / 2), pt = onPhone(L, L.w / 2, -L.h / 2);
    m.phone = { ...L, rot: PH.rot, tip: d.tip, round: ROUND, thumbRight: right(thumbC), phoneRight: Math.max(pr[0], pt[0]) };
    return m;
  };
})();
