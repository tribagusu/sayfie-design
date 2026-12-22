// Rafie held-pose system v1 (design-system/poses/v1): the POSER component. Loaded after character/src/rig.js (and after
// assets/manifest.js and components/catalog.js); replaces the rig's arm drawing with held poses from the catalog.
// Founder direction: message 1572417363888967791, ../../pose-system.md.
//
// CONTRACT (what a page provides, what this draws):
//   - a shot names a pose by ID: shot.pose = 'rest' | 'excited-fists' | 'introduction-chest' | 'crossed-arms' | ...
//     (components/catalog.js, generated from catalog.json). An unknown ID is an ERROR, never a silent fallback.
//   - camera and placement are NOT pose data: they come from the shot (shot.place, shot.camera, shot.bg; see
//     components/camera.js). A pose change never moves the camera.
//   - window.POSE_ASSETS_BASE: folder of this system's assets/ relative to the page (default '../../assets/')
//
// What an arm is (all pixels are existing painted art, nothing is modelled; this is a 2.5D cut-out puppet, NOT a 3D rig):
//   upper   the painted sleeve from the shoulder to the elbow, turned at the shoulder (soft, as the rig did)
//   fore    the painted sleeve from the elbow to the cuff, turned RIGIDLY at the elbow; the two pieces overlap in a disc at
//           the elbow (radius = half the sleeve's width), so the elbow is round at any angle, like a cut-out puppet joint
//   hand    a SPRITE (assets/hands/hand-<variant>-<arm>.png: wrist at a known anchor, forearm axis straight down), at the
//           centre of the cuff, turned at the wrist, under the cuff's edge. Never scaled unevenly.
// Per arm (catalog): sh upper arm angle, radians toward the body midline (+) or away (-); el elbow, toward the midline (+);
//   fs forearm length factor (below 1: it points a little at the camera); us upper arm length factor; wr wrist turn in
//   the picture plane; hand variant; hs hand scale; flip mirror the sprite across the forearm axis; hy slide along the
//   forearm (body px); ride the hand touches the body and moves with its breathing; clip optional half-plane in body px
//   [x, y, nx, ny] that removes hand pixels on the side the normal points to (a hand tucked behind something).
// Per pose: layers = draw order of the six parts, back to front (default: his left arm, then his right arm; each hand
//   under its own cuff). Every part
//   drops a soft contact shadow (key light from the upper right: down-left) onto everything drawn BEFORE it (figure and
//   earlier arm parts) when it is lifted from the hanging position.
// Arm names follow the rig: L = HIS RIGHT arm (screen left), R = HIS LEFT arm (screen right).
(() => {
  const PA = window.POSE_ASSETS, PXB = PA.pxPerBody, CAT = window.POSE_CATALOG;
  const BASE = window.POSE_ASSETS_BASE || '../../assets/';
  const FS_PART = `#version 300 es
  precision highp float; in vec2 vUV; out vec4 o;
  uniform sampler2D uTex; uniform vec2 uSrc; uniform vec3 uGrade; uniform vec4 uElb; uniform float uElbR; uniform float uPart; uniform float uShadow; uniform vec3 uTurn;
  void main(){
    vec2 b = vUV * uSrc; float tE = dot(b - uElb.xy, uElb.zw), d = length(b - uElb.xy);
    float inDisc = 1.0 - smoothstep(uElbR - 0.6, uElbR + 0.4, d);
    float keep = uPart < 0.5 ? 1.0 : (uPart < 1.5 ? max(1.0 - smoothstep(-0.4, 0.4, tE), inDisc) : max(smoothstep(-0.4, 0.4, tE), inDisc));
    if (uShadow < 0.0) { if (texture(uTex, vUV).a * keep < 0.5) discard; o = vec4(0.0); return; }     // stencil pass
    if (uShadow > 0.0) { float a = texture(uTex, vUV, 3.0).a * keep; o = vec4(0.0, 0.0, 0.0, 1.0) * a * uShadow; return; }
    vec4 c = texture(uTex, vUV);
    float ach = smoothstep(0.3, 0.92, c.a); c *= ach / max(c.a, 1e-4);
    c.rgb *= uGrade;
    // form tone of a forearm turned across the body (uTurn.xy: texture-space direction of the screen's DOWN side across the
    // sleeve, uTurn.z: amount): the underside of the sleeve tube turns away from the key light. Zero for a hanging or raised forearm.
    if (uPart > 1.5 && uTurn.z > 0.0) c.rgb *= 1.0 - uTurn.z * smoothstep(-0.35, 1.0, dot(b - uElb.xy, uTurn.xy) / uElbR);
    o = c * keep;
  }`;
  // hand sprite: optional clip half-plane in SCREEN px (uClip.xy point, uClip.zw normal; zero normal = no clip)
  const FS_SPRITE = `#version 300 es
  precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D uTex; uniform vec3 uGrade; uniform float uShadow; uniform vec4 uClip;
  void main(){
    float k = 1.0;
    if (dot(uClip.zw, uClip.zw) > 0.0) k = 1.0 - smoothstep(-0.7, 0.7, dot(gl_FragCoord.xy - uClip.xy, uClip.zw));
    if (uShadow < 0.0) { if (texture(uTex, vUV).a * k < 0.5) discard; o = vec4(0.0); return; }        // stencil pass
    if (uShadow > 0.0) { o = vec4(0.0, 0.0, 0.0, 1.0) * texture(uTex, vUV, 2.6).a * uShadow * k; return; }
    vec4 c = texture(uTex, vUV); float ach = smoothstep(0.3, 0.92, c.a); c *= ach / max(c.a, 1e-4); c.rgb *= uGrade; o = c * k;
  }`;
  const P_PART = prog(VS, FS_PART), P_SPRITE = prog(VS, FS_SPRITE);
  const GRADE = [1.0, 0.99, 0.975];
  const TURN_TONE = 0.28;                                  // max darkening of a horizontal forearm's underside                       // the body's grade (rig.js drawArm)
  const PT = {};                                          // textures: sleeve-L, sleeve-R, hand sprites
  const DEF = { sh: 0, el: 0.06, wr: 0, fs: 1, us: 1, hand: 'back', hs: 1, flip: false, hy: 0, ride: false, clip: null };
  const DEF_LAYERS = ['R.upper', 'R.hand', 'R.fore', 'L.upper', 'L.hand', 'L.fore'];   // a hand lies under its own cuff
  // ride = the hand touches the body (chest): the torso and the head lift a little with every breath (rig.js deformBody);
  // a hand that touches them lifts with them, or the contact would slide by a few pixels. The forearm and the hand take
  // the body's breathing displacement at the wrist, as one rigid piece.
  const rideDelta = (st, arm, P) => {
    if (!P.ride) return [0, 0];
    const g = geo[arm.side], [wx, wy] = forePt(arm, P, g.cuff[0], g.cuff[1], false), [X, Y] = deformBody({ ...st, sway: 0 }, wx, wy);
    return [X - wx, Y - wy];
  };

  const geo = {};
  for (const arm of Object.values(ARMS)) {
    const m = PA.arms[arm.side], Ec = m.elbowC, f = unit(arm.E, arm.Wr);
    const u = unit(arm.S, arm.E), tEc = (Ec[0] - arm.S[0]) * u[0] + (Ec[1] - arm.S[1]) * u[1];
    geo[arm.side] = { Ec, f, R: m.elbowR, cuff: m.cuff, foreLen: (m.cuff[0] - Ec[0]) * f[0] + (m.cuff[1] - Ec[1]) * f[1], uSh: [u[0] * tEc, u[1] * tEc], posU: null, posF: null };
  }
  // pose by ID. POSE_OVERRIDE (previews and the review sheet's free panels) is a full pose object.
  const poseById = id => {
    const p = CAT.poses[id] || (CAT.aliases && CAT.poses[CAT.aliases[id]]);
    if (!p) throw new Error(`unknown pose id "${id}" (catalog: ${Object.keys(CAT.poses).join(', ')})`);
    return p;
  };
  const poseOf = st => {
    const src = window.POSE_OVERRIDE || (st.shot.pose ? poseById(st.shot.pose) : poseById(CAT.defaultPose));
    return { L: { ...DEF, ...(src.L || {}) }, R: { ...DEF, ...(src.R || {}) }, layers: src.layers || DEF_LAYERS };
  };
  window.poseAt = st => poseOf(st);
  window.poseIdAt = st => window.POSE_OVERRIDE ? 'override' : (st.shot.pose ? (CAT.poses[st.shot.pose] ? st.shot.pose : CAT.aliases[st.shot.pose]) : CAT.defaultPose);
  // body px: the upper sleeve (soft shoulder), then breathing at the shoulder end only
  const upperPt = (st, arm, P, x, y) => {
    const u = unit(arm.S, arm.E), tS = (x - arm.S[0]) * u[0] + (y - arm.S[1]) * u[1], k = (P.us - 1) * Math.max(0, tS);
    const [X, Y] = rot(x + u[0] * k, y + u[1] * k, arm.S, arm.sgn * P.sh * s01((tS - 8) / 34));
    return armToBody(st, arm, X, Y, x, y);
  };
  // body px: a point that belongs to the forearm (rigid). shorten = true: also shorten along the forearm (sleeve texels)
  const forePt = (arm, P, x, y, shorten) => {
    const g = geo[arm.side]; let X = x, Y = y;
    const tE = (x - g.Ec[0]) * g.f[0] + (y - g.Ec[1]) * g.f[1];
    const k = (P.fs - 1) * (shorten ? Math.max(0, Math.min(tE, g.foreLen)) : g.foreLen);
    X += g.f[0] * k; Y += g.f[1] * k;
    [X, Y] = rot(X, Y, g.Ec, arm.sgn * P.el);
    X += g.uSh[0] * (P.us - 1); Y += g.uSh[1] * (P.us - 1);          // the elbow comes toward the shoulder when the upper arm is shortened
    return rot(X, Y, arm.S, arm.sgn * P.sh);
  };
  const toScreen = (st, X, Y) => { const pl = st.shot.place; return camXY(st.cam, pl.x + pl.s * X, pl.y + pl.s * Y); };
  function armPositions(st, arm, P) {
    const ms = arm.mesh, g = geo[arm.side], rd = rideDelta(st, arm, P);
    if (!g.posU) { g.posU = new Float32Array(ms.src.length); g.posF = new Float32Array(ms.src.length); }
    for (let k = 0; k < ms.src.length; k += 2) {
      const x = ms.src[k], y = ms.src[k + 1];
      let c = toScreen(st, ...upperPt(st, arm, P, x, y)); g.posU[k] = c[0]; g.posU[k + 1] = c[1];
      const [fx, fy] = forePt(arm, P, x, y, true);
      c = toScreen(st, fx + rd[0], fy + rd[1]); g.posF[k] = c[0]; g.posF[k + 1] = c[1];
    }
  }
  // the hand sprite's four corners on screen: sprite px -> body px about the cuff centre (y down the forearm), wrist turn, then the forearm
  function handCorners(st, arm, P) {
    const g = geo[arm.side], tex = PT[P.hand + arm.side], an = PA.hands[P.hand].anchor, s = P.hs / PXB, rd = rideDelta(st, arm, P);
    const f = g.f, n = [f[1], -f[0]];          // n: sprite +x in body space when the forearm hangs
    const c = Math.cos(arm.sgn * P.wr), sn = Math.sin(arm.sgn * P.wr), base = [g.cuff[0] + f[0] * P.hy, g.cuff[1] + f[1] * P.hy];
    return [[0, 0], [tex.w, 0], [0, tex.h], [tex.w, tex.h]].map(([px, py]) => {
      let lx = (px - an[0]) * s * (P.flip ? -1 : 1), ly = (py - an[1]) * s;
      [lx, ly] = [c * lx - sn * ly, sn * lx + c * ly];                              // wrist turn about the anchor
      const bx = base[0] + n[0] * lx + f[0] * ly, by = base[1] + n[1] * lx + f[1] * ly;
      const [fx, fy] = forePt(arm, P, bx, by, false);
      return toScreen(st, fx + rd[0], fy + rd[1]);
    });
  }
  // clip half-plane: body px -> GL window coordinates (y up) for gl_FragCoord
  function clipUniform(st, P) {
    if (!P.clip) return [0, 0, 0, 0];
    const [x, y, nx, ny] = P.clip, a = toScreen(st, x, y), b = toScreen(st, x + nx, y + ny);
    const dx = b[0] - a[0], dy = -(b[1] - a[1]), l = Math.hypot(dx, dy) || 1;
    return [a[0], H - a[1], dx / l, dy / l];
  }
  // texture-space direction of the screen's down side, across the forearm (the forearm turns by sgn * (el + sh)); its
  // length is |sin| of the forearm's angle to the vertical, so the tone is zero for a hanging or raised forearm
  function turnOf(arm, P, lift) {
    const th = arm.sgn * (P.el + P.sh), g = geo[arm.side], d = [Math.sin(th), Math.cos(th)], n = [g.f[1], -g.f[0]];
    const a = d[0] * n[0] + d[1] * n[1];
    return [n[0] * Math.sign(a), n[1] * Math.sign(a), TURN_TONE * Math.abs(a) * lift];
  }
  let TURN = [0, 0, 0];
  function drawPart(arm, pos, part, shadow, dx = 0, dy = 0) {
    const ms = arm.mesh, g = geo[arm.side], u = P_PART.u;
    gl.useProgram(P_PART.p); gl.uniform3f(u.uTurn, ...(part === 2 ? TURN : [0, 0, 0]));
    let p = pos; if (dx || dy) { p = new Float32Array(pos.length); for (let k = 0; k < p.length; k += 2) { p[k] = pos[k] + dx; p[k + 1] = pos[k + 1] + dy; } }
    gl.useProgram(P_PART.p); bindGeom(p, ms.uv, ms.idx);
    gl.uniform2f(u.uRes, W, H); gl.uniform2f(u.uSrc, HB.size[0], HB.size[1]); gl.uniform3f(u.uGrade, ...GRADE);
    gl.uniform4f(u.uElb, g.Ec[0], g.Ec[1], g.f[0], g.f[1]); gl.uniform1f(u.uElbR, g.R); gl.uniform1f(u.uPart, part); gl.uniform1f(u.uShadow, shadow);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, PT['sleeve' + arm.side].t); gl.uniform1i(u.uTex, 0);
    gl.drawElements(gl.TRIANGLES, ms.idx.length, gl.UNSIGNED_INT, 0);
  }
  function drawHandSprite(st, arm, P, shadow, dx = 0, dy = 0) {
    const DBG = window.POSER_DBG || {};
    if (DBG.noHands || (DBG.hideHand && DBG.hideHand.includes(arm.side))) return;   // checks only: the figure without (one of) its hands
    if (!P.hand) return;
    const tex = PT[P.hand + arm.side]; if (!tex) throw new Error('no hand sprite ' + P.hand + arm.side);
    const cs = handCorners(st, arm, P).map(([x, y]) => [x + dx, y + dy]);
    quad(P_SPRITE, tex, cs); gl.uniform3f(P_SPRITE.u.uGrade, ...GRADE); gl.uniform1f(P_SPRITE.u.uShadow, shadow);
    const cl = clipUniform(st, P); gl.uniform4f(P_SPRITE.u.uClip, cl[0] + dx, cl[1] - dy, cl[2], cl[3]);
    gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_INT, 0);
  }
  function stencilAdd(pos, uv, idx, tex) {     // mark where a layer is opaque
    gl.useProgram(P_STENCIL.p); bindGeom(pos, uv, idx); gl.uniform2f(P_STENCIL.u.uRes, W, H);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex.t); gl.uniform1i(P_STENCIL.u.uTex, 0);
    gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_INT, 0);
  }
  const stencilWrite = on => { gl.stencilFunc(gl.ALWAYS, 1, 0xff); gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE); gl.colorMask(!on, !on, !on, !on); };
  const stencilTest = () => { gl.colorMask(true, true, true, true); gl.stencilFunc(gl.EQUAL, 1, 0xff); gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP); };
  // rig.js calls drawArms(st) last, over body, head and hood
  drawArms = function (st) {
    const pose = poseOf(st), pl = st.shot.place, k = pl.s * st.cam.z;
    for (const a of Object.values(ARMS)) armPositions(st, a, pose[a.side]);
    // stencil = what has been drawn of the figure so far: torso layers and head, then every arm part as it is drawn.
    // A part's contact shadow falls only there (never on the background).
    gl.enable(gl.STENCIL_TEST); gl.clearStencil(0); gl.clear(gl.STENCIL_BUFFER_BIT);
    stencilWrite(true);
    stencilAdd(BODY.mesh.pos, BODY.mesh.uv, BODY.mesh.idx, TEX.body);
    stencilAdd(RIG.mesh.pos, RIG.mesh.uv, RIG.mesh.idx, TEX.bust);
    const shadowPass = fn => { gl.enable(gl.STENCIL_TEST); stencilTest(); fn(); };              // colour, only where stencil = 1
    const colourPass = fn => { gl.disable(gl.STENCIL_TEST); gl.colorMask(true, true, true, true); fn(); };
    const markPass = fn => { gl.enable(gl.STENCIL_TEST); stencilWrite(true); fn(); };            // stencil only
    const upTo = (window.POSER_DBG && window.POSER_DBG.layersUpTo != null) ? window.POSER_DBG.layersUpTo : pose.layers.length;   // review sheet: layer breakdown
    for (const id of pose.layers.slice(0, upTo)) {
      const [side, part] = id.split('.'), arm = ARMS[side], P = pose[side], g = geo[side];
      const lift = s01((Math.abs(P.el - DEF.el) - 0.12) / 0.5);       // how far the forearm is from hanging: contact shadows fade in
      if (part === 'upper') {
        colourPass(() => drawPart(arm, g.posU, 1, 0));
        markPass(() => drawPart(arm, g.posU, 1, -1));
      } else if (part === 'fore') {
        TURN = turnOf(arm, P, lift);
        if (lift > 0.01) shadowPass(() => drawPart(arm, g.posF, 2, 0.30 * lift, -2.5 * k, 4.5 * k));
        colourPass(() => drawPart(arm, g.posF, 2, 0));
        markPass(() => drawPart(arm, g.posF, 2, -1));
      } else if (part === 'hand') {
        if (lift > 0.01) shadowPass(() => drawHandSprite(st, arm, P, 0.30 * lift, -2.0 * k, 4.0 * k));
        colourPass(() => drawHandSprite(st, arm, P, 0));
        markPass(() => drawHandSprite(st, arm, P, -1));
      } else throw new Error('unknown layer ' + id);
    }
    gl.colorMask(true, true, true, true); gl.disable(gl.STENCIL_TEST);
  };
  // rafie-test addition (the only change to this copy): the hand sprite's screen corners [TL, TR, BL, BR] for one arm, so a
  // page can draw part of the same sprite in front of a prop (the thumb over the phone's edge in sayfie rafie-test).
  window.handCornersAt = (st, side) => { const P = poseOf(st)[side]; return { corners: handCorners(st, ARMS[side], P), hand: P.hand, flip: !!P.flip }; };
  // the parts in body px for the checks: wrist and the hand sprite's corners, per arm (camera independent)
  window.posePointsBody = st => {
    const pose = poseOf(st);
    return Object.fromEntries(Object.values(ARMS).map(arm => {
      const P = pose[arm.side], g = geo[arm.side], w = forePt(arm, P, g.cuff[0], g.cuff[1], false);
      return [arm.side, { wrist: w.map(v => +v.toFixed(3)), elbow: forePt(arm, P, g.Ec[0], g.Ec[1], false).map(v => +v.toFixed(3)), hand: P.hand }];
    }));
  };
  // textures, after the rig's own
  const rigReady = window.ready;
  window.ready = rigReady.then(async () => {
    for (const s of ['L', 'R']) PT['sleeve' + s] = await loadTex(`${BASE}sleeves/sleeve-${s}.png`);
    for (const name of Object.keys(PA.hands)) for (const s of ['L', 'R']) PT[name + s] = await loadTex(`${BASE}hands/hand-${name}-${s}.png`);
    const q = new URLSearchParams(location.search); if (q.has('t')) renderAt(parseFloat(q.get('t')));
    return true;
  });
})();
