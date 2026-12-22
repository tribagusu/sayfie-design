// Rafie A - 2.5D mesh puppet renderer (WebGL2).
// The character pixels are the option-A artwork itself (cut out from face-body-options-v3.png).
// Motion = mesh deformation (head roll/turn parallax, breathing, weight shift, hair lag)
// + texture-space face warps (gaze, smile, brows, squint) + painted eyelids for blinks.
'use strict';
const W = 1080, H = 1920;
const canvas = document.getElementById('c');
const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: true });
const T = window.TIMELINE, L = window.RIG;

// ---------- per-rig ranges and placement ----------
const BGK = W / 941; // wide background plate is 941 px wide
const RIGS = {
  body: {
    tex: '../assets/tex-body-3x.png', refl: '../assets/tex-body-reflection.png', lm: L.body,
    place: { x: 112.5 * BGK, y: 282 * BGK, s: 1.33 * BGK },
    yawPx: 4.6, pitchPx: 3.4, smilePx: 1.8, browPx: 1.5, breathPx: 1.2, squintPx: 0.55,
    grid: 3, floorY: 866
  },
  bust: {
    tex: '../assets/tex-bust-4x.png', lm: L.bust,
    place: { x: -80.5, y: 117, s: 4.737 },
    yawPx: 8.5, pitchPx: 6.5, smilePx: 3.8, browPx: 3.2, breathPx: 2.6, squintPx: 1.2,
    grid: 2
  }
};

// ---------- helpers ----------
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const s01 = v => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
const easeIO = v => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
function track(keys, t) {
  if (!keys || !keys.length) return 0;
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const [t0, v0] = keys[i - 1], [t1, v1] = keys[i];
      return v0 + (v1 - v0) * easeIO((t - t0) / (t1 - t0));
    }
  }
  return keys[keys.length - 1][1];
}
function blinkAt(times, t) {
  let b = 0;
  for (const tb of times) {
    const d = t - tb;
    if (d < 0 || d > 0.27) continue;
    if (d < 0.075) b = Math.max(b, s01(d / 0.075));
    else if (d < 0.115) b = 1;
    else b = Math.max(b, 1 - s01((d - 0.115) / 0.155));
  }
  return b;
}
function rot(x, y, c, a) {
  if (a === 0) return [x, y];
  const cs = Math.cos(a), sn = Math.sin(a), dx = x - c[0], dy = y - c[1];
  return [c[0] + dx * cs - dy * sn, c[1] + dx * sn + dy * cs];
}

// ---------- GL setup ----------
function sh(type, src) {
  const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) + '\n' + src);
  return s;
}
function prog(vs, fs) {
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); const nm = info.name.replace(/\[0\]$/, ''); u[nm] = gl.getUniformLocation(p, info.name); }
  return { p, u };
}
const VS = `#version 300 es
in vec2 aPos; in vec2 aUV; uniform vec2 uRes; out vec2 vUV; out vec2 vScreen;
void main(){ vec2 c = aPos / uRes * 2.0 - 1.0; gl_Position = vec4(c.x, -c.y, 0.0, 1.0); vUV = aUV; vScreen = aPos; }`;

const FS_CHAR = `#version 300 es
precision highp float;
in vec2 vUV; in vec2 vScreen; out vec4 o;
uniform sampler2D uTex; uniform vec2 uSrc;
uniform vec2 uEyeC[2]; uniform vec2 uEyeT; uniform vec3 uEyeDim[2]; uniform vec3 uLidCol[2];
uniform float uBlink; uniform vec2 uIris[2]; uniform float uIrisR[2]; uniform vec2 uGaze;
uniform vec4 uBrow[2]; uniform float uBrowUp; uniform float uBrowSig;
uniform vec2 uMouthL; uniform vec2 uMouthR; uniform vec2 uMouthC; uniform float uSmile; uniform float uMouthSig;
uniform float uSquint; uniform vec3 uGrade; uniform vec3 uRimCol; uniform float uRim; uniform vec2 uLightDir;
uniform float uFace; // 0 disables face effects (reflection pass)
uniform float uAlpha; uniform float uFloorY; uniform float uReflLen; // reflection fade (screen px)

float eyeMask(vec2 p, int i, vec2 T, vec2 UP){
  vec2 r = p - uEyeC[i]; float ex = dot(r, T); float ey = dot(r, -UP);
  float u = ex / uEyeDim[i].x; if (abs(u) >= 1.0) return 0.0;
  float w = pow(1.0 - u*u, 0.6);
  float top = -uEyeDim[i].y * w, bot = uEyeDim[i].z * w;
  return smoothstep(top, top + 1.2, ey) * smoothstep(bot, bot - 1.2, ey) * smoothstep(1.0, 0.8, abs(u));
}
void main(){
  vec2 p = vUV * uSrc; vec2 T = uEyeT; vec2 UP = vec2(T.y, -T.x);
  vec2 d = vec2(0.0);
  if (uFace > 0.5) {
    for (int i = 0; i < 2; i++) {
      vec2 a = uBrow[i].xy, b = uBrow[i].zw; float h = clamp(dot(p - a, b - a) / dot(b - a, b - a), 0.0, 1.0);
      float dist = length(p - (a + h * (b - a))); d += UP * uBrowUp * exp(-dist*dist / (2.0*uBrowSig*uBrowSig));
    }
    for (int k = 0; k < 2; k++) {
      vec2 c = k == 0 ? uMouthL : uMouthR; vec2 outv = normalize(c - uMouthC);
      vec2 r = p - c; float g = exp(-dot(r, r) / (2.0*uMouthSig*uMouthSig));
      d += (UP + outv * 0.35) * uSmile * g;
    }
    for (int i = 0; i < 2; i++) {
      // lower lid / cheek push (squint that comes with a real smile)
      vec2 lc = uEyeC[i] - UP * uEyeDim[i].z * 1.05; vec2 r = p - lc;
      float s = uEyeDim[i].x * 0.55; d += UP * uSquint * exp(-dot(r, r) / (2.0*s*s));
      // gaze: move the iris inside the eye opening only
      vec2 ri = p - uIris[i]; float si = uIrisR[i] * 1.15;
      d += (T * uGaze.x - UP * uGaze.y) * uIrisR[i] * exp(-dot(ri, ri) / (2.0*si*si)) * eyeMask(p, i, T, UP);
    }
  }
  vec4 c = texture(uTex, (p - d) / uSrc);   // premultiplied
  if (uFace > 0.5 && uBlink > 0.002) {
    for (int i = 0; i < 2; i++) {
      vec2 r = p - uEyeC[i]; float ex = dot(r, T); float ey = dot(r, -UP);
      float hw = uEyeDim[i].x * 1.12; float u = ex / hw;
      if (abs(u) < 1.0) {
        float w = pow(1.0 - u*u, 0.6);
        float pad = uEyeDim[i].x * 0.2;
        float top = -(uEyeDim[i].y + pad) * w, bot = uEyeDim[i].z * w;
        float lid = mix(top, top + (bot - top) * 0.97, uBlink);
        float aa = 0.7;
        float cov = clamp((lid - ey) / aa + 0.5, 0.0, 1.0) * smoothstep(top - 1.6, top + 1.0, ey) * smoothstep(1.0, 0.78, abs(u));
        float edge = clamp((ey - top) / max(lid - top, 0.001), 0.0, 1.0);
        // lid skin = the skin row just above the eye, stretched down (keeps the local shading, no seam)
        vec3 sk = vec3(0.0);
        for (int k = -3; k <= 3; k++) {
          float ox = ex * 0.6 + float(k) * uEyeDim[i].x * 0.12;
          vec2 sp = uEyeC[i] + T * ox + UP * ((uEyeDim[i].y + pad) * pow(max(1.0 - pow(ox / hw, 2.0), 0.0), 0.6) + 1.5 + uEyeDim[i].x * 0.1);
          vec4 t4 = texture(uTex, sp / uSrc); sk += t4.rgb / max(t4.a, 0.001);
        }
        sk /= 7.0;
        vec3 lc = mix(uLidCol[i], sk, 0.6) * (1.03 - 0.17 * edge * edge);
        c.rgb = mix(c.rgb, lc * c.a, cov);
        float lw = uEyeDim[i].x * 0.085 * (0.6 + 0.6 * smoothstep(-0.2, 0.9, u));
        float lash = (1.0 - smoothstep(lw * 0.5, lw * 0.5 + 0.7, abs(ey - lid))) * smoothstep(0.15, 0.5, uBlink) * smoothstep(1.0, 0.75, abs(u));
        c.rgb = mix(c.rgb, vec3(0.13, 0.08, 0.06) * c.a, lash);
      }
    }
  }
  // gentle scene match: tint + warm rim on the edge facing the window light
  float aN = texture(uTex, (p + uLightDir * 2.2) / uSrc).a;
  float rim = c.a * (1.0 - aN) * uRim;
  c.rgb = c.rgb * uGrade + uRimCol * rim;
  if (uReflLen > 0.0) { float f = exp(-max(vScreen.y - uFloorY, 0.0) / uReflLen); c *= f; }
  o = c * uAlpha;
}`;

const FS_BG = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D uTex; uniform float uVig; uniform vec2 uRes; in vec2 vScreen;
void main(){ vec4 c = texture(uTex, vUV); vec2 q = vScreen / uRes - 0.5; c.rgb *= 1.0 - uVig * dot(q, q) * 1.6; o = c; }`;

const FS_BLOB = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform float uOp; uniform float uSoft;
void main(){ vec2 q = vUV * 2.0 - 1.0; float r = length(q); float a = uOp * (1.0 - smoothstep(1.0 - uSoft, 1.0, r)); o = vec4(0.02, 0.03, 0.06, 1.0) * a; }`;

const FS_DUST = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform float uOp;
void main(){ vec2 q = vUV * 2.0 - 1.0; float a = uOp * exp(-dot(q, q) * 4.0); o = vec4(1.0, 0.86, 0.62, 1.0) * a; }`;

const P_CHAR = prog(VS, FS_CHAR), P_BG = prog(VS, FS_BG), P_BLOB = prog(VS, FS_BLOB), P_DUST = prog(VS, FS_DUST);
const vbo = gl.createBuffer(), uvb = gl.createBuffer(), ibo = gl.createBuffer();
const vao = gl.createVertexArray();

function loadTex(url) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      res({ t, w: im.width, h: im.height });
    };
    im.onerror = () => rej(new Error('load ' + url)); im.src = url;
  });
}

// ---------- mesh ----------
function buildGrid(rig) {
  const [sw, sh] = rig.lm.size, g = rig.grid;
  const nx = Math.ceil(sw / g) + 1, ny = Math.ceil(sh / g) + 1;
  const src = new Float32Array(nx * ny * 2), uv = new Float32Array(nx * ny * 2);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const k = (j * nx + i) * 2, x = Math.min(i * g, sw), y = Math.min(j * g, sh);
    src[k] = x; src[k + 1] = y; uv[k] = x / sw; uv[k + 1] = y / sh;
  }
  const idx = new Uint32Array((nx - 1) * (ny - 1) * 6); let n = 0;
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
    idx.set([a, b, c, b, d, c], n); n += 6;
  }
  rig.mesh = { src, uv, idx, pos: new Float32Array(src.length) };
}

// deformation in cutout pixel space
function deform(rig, st, x, y) {
  const m = rig.lm, nk = m.neck, fc = m.faceC, fs = m.faceSigma;
  const wH = s01((nk[1] + 8 - y) / 26);
  const dx0 = (x - fc[0]) / fs[0], dy0 = (y - fc[1]) / fs[1];
  const dome = Math.exp(-0.5 * (dx0 * dx0 + dy0 * dy0));
  let X = x, Y = y;
  X += wH * st.yaw * rig.yawPx * (dome + 0.22);
  Y += wH * st.pitch * rig.pitchPx * (dome + 0.12) - wH * st.pitch * rig.pitchPx * 0.25 * s01((m.hairline - y) / m.hairline);
  const wHair = wH * s01((m.hairline - y) / (m.hairline - m.headTop + 1)) * (0.4 + 0.6 * Math.min(1, Math.abs(x - fc[0]) / fs[0] + 0.3));
  [X, Y] = rot(X, Y, fc, st.hair * wHair);
  [X, Y] = rot(X, Y, nk, st.roll * wH);
  const span = Math.max(1, m.chestBottom - m.shoulderY);
  const chest = s01((m.chestBottom - y) / span);
  Y -= st.breath * rig.breathPx * chest;
  X += (x - m.cx) * st.breath * 0.0035 * chest * (1 - wH);
  if (m.hipY < 900) {
    const wUp = s01((m.hipY + 10 - y) / 70);
    [X, Y] = rot(X, Y, [m.cx, m.hipY], st.lean * wUp);
    const wL = s01((m.feetY - y) / (m.feetY - m.hipY));
    X += st.sway * wL; Y += st.dip * wL * wL;
  }
  return [X, Y];
}

// ---------- state ----------
function shotAt(t) { for (const s of T.shots) if (t < s.end) return s; return T.shots[T.shots.length - 1]; }
const springCache = {};
function hairSpring(shot, t) {
  // damped spring following head roll + yaw; the lag is the hair's extra rotation
  if (!springCache[shot.name]) {
    const dt = 1 / 240, K = Math.pow(2 * Math.PI * 2.1, 2), C = 2 * 0.32 * Math.sqrt(K);
    const tgt = tt => track(shot.roll, tt) + 0.05 * track(shot.yaw, tt) - 0.02 * track(shot.pitch, tt);
    let x = tgt(shot.start), v = 0; const out = [];
    for (let tt = shot.start; tt <= shot.end + 0.05; tt += dt) {
      const a = -K * (x - tgt(tt)) - C * v; v += a * dt; x += v * dt; out.push(x - tgt(tt));
    }
    springCache[shot.name] = { dt, out };
  }
  const c = springCache[shot.name]; return c.out[Math.min(c.out.length - 1, Math.round((t - shot.start) / c.dt))] * 1.6;
}
function stateAt(t) {
  const s = shotAt(t), lt = t - s.start;
  const breath = 0.5 - 0.5 * Math.cos(2 * Math.PI * (lt + 0.4) / 3.3) + 1.4 * track(s.breathExtra, t);
  return {
    shot: s, t,
    yaw: track(s.yaw, t), pitch: track(s.pitch, t), roll: track(s.roll, t),
    gaze: [track(s.gazeX, t), track(s.gazeY, t)], blink: blinkAt(s.blinks, t),
    smile: track(s.smile, t), brow: track(s.brow, t), breath,
    sway: track(s.sway, t), lean: track(s.lean, t), dip: track(s.dip, t),
    hair: hairSpring(s, t),
    cam: { z: track(s.camera.zoom, t), cx: track(s.camera.cx, t), cy: track(s.camera.cy, t) }
  };
}

// ---------- drawing ----------
let TEX = {};
function camXY(cam, x, y) { return [(x - cam.cx) * cam.z + W / 2, (y - cam.cy) * cam.z + cam.cy]; }
function drawQuad(P, tex, corners, uvs) {
  gl.useProgram(P.p);
  const pos = new Float32Array(corners.flat()), uv = new Float32Array(uvs || [0, 0, 1, 0, 0, 1, 1, 1]);
  bindGeom(pos, uv, new Uint32Array([0, 1, 2, 1, 3, 2]));
  gl.uniform2f(P.u.uRes, W, H);
  if (tex) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex.t); gl.uniform1i(P.u.uTex, 0); }
}
function bindGeom(pos, uv, idx) {
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo); gl.bufferData(gl.ARRAY_BUFFER, pos, gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, uvb); gl.bufferData(gl.ARRAY_BUFFER, uv, gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.DYNAMIC_DRAW);
}
for (const P of [P_CHAR, P_BG, P_BLOB, P_DUST]) { gl.bindAttribLocation(P.p, 0, 'aPos'); gl.bindAttribLocation(P.p, 1, 'aUV'); gl.linkProgram(P.p);
  const n = gl.getProgramParameter(P.p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(P.p, i); P.u[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(P.p, info.name); } }

function drawBackground(st) {
  const cam = st.cam, bg = st.shot.rig === 'body' ? TEX.bgWide : TEX.bgClose;
  let x0 = 0, y0 = 0, x1 = W, y1 = H;
  if (st.shot.rig === 'bust') { // background drifts slower than the subject (parallax)
    const k = 1.08, px = (st.t - st.shot.start) * -6; x0 = -W * (k - 1) / 2 + px; x1 = x0 + W * k; y0 = -H * (k - 1) / 2; y1 = y0 + H * k;
  }
  const c = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([x, y]) => camXY(st.shot.rig === 'bust' ? { ...cam, z: 1 + (cam.z - 1) * 0.5 } : cam, x, y));
  drawQuad(P_BG, bg, c); gl.uniform1f(P_BG.u.uVig, 0.35);
  gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_INT, 0);
}

function setFaceUniforms(rig, st, face) {
  const m = rig.lm, u = P_CHAR.u;
  const e = m.eyes, tv = e.map(q => { const dx = q.corners[1][0] - q.corners[0][0], dy = q.corners[1][1] - q.corners[0][1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; });
  const T2 = [(tv[0][0] + tv[1][0]) / 2, (tv[0][1] + tv[1][1]) / 2], tl = Math.hypot(...T2);
  gl.uniform2f(u.uEyeT, T2[0] / tl, T2[1] / tl);
  gl.uniform2fv(u.uEyeC, e.flatMap(q => [(q.corners[0][0] + q.corners[1][0]) / 2, (q.corners[0][1] + q.corners[1][1]) / 2]));
  gl.uniform3fv(u.uEyeDim, e.flatMap(q => [q.halfw, q.top, q.bot]));
  gl.uniform3fv(u.uLidCol, e.flatMap(q => q.lidColor));
  gl.uniform2fv(u.uIris, e.flatMap(q => q.iris)); gl.uniform1fv(u.uIrisR, e.map(q => q.irisR));
  gl.uniform1f(u.uBlink, face ? st.blink : 0); gl.uniform2f(u.uGaze, st.gaze[0], st.gaze[1]);
  gl.uniform4fv(u.uBrow, m.brows.flatMap(b => [b[0][0], b[0][1], b[1][0], b[1][1]]));
  gl.uniform1f(u.uBrowUp, st.brow * rig.browPx); gl.uniform1f(u.uBrowSig, rig.lm.eyes[0].halfw * 0.42);
  gl.uniform2fv(u.uMouthL, m.mouth.left); gl.uniform2fv(u.uMouthR, m.mouth.right); gl.uniform2fv(u.uMouthC, m.mouth.center);
  gl.uniform1f(u.uSmile, st.smile * rig.smilePx);
  gl.uniform1f(u.uMouthSig, Math.hypot(m.mouth.right[0] - m.mouth.left[0], m.mouth.right[1] - m.mouth.left[1]) * 0.2);
  gl.uniform1f(u.uSquint, Math.max(0, st.smile - 0.4) * rig.squintPx);
  gl.uniform1f(u.uFace, face ? 1 : 0);
}

function drawCharacter(rig, st, tex, opts) {
  const ms = rig.mesh, pl = rig.place, cam = st.cam;
  for (let k = 0; k < ms.src.length; k += 2) {
    let [X, Y] = deform(rig, st, ms.src[k], ms.src[k + 1]);
    if (opts.reflect) Y = 2 * rig.floorY - Y;
    const sx = pl.x + pl.s * X, sy = pl.y + pl.s * Y;
    const c = camXY(cam, sx, sy); ms.pos[k] = c[0]; ms.pos[k + 1] = c[1];
  }
  gl.useProgram(P_CHAR.p); bindGeom(ms.pos, ms.uv, ms.idx);
  const u = P_CHAR.u;
  gl.uniform2f(u.uRes, W, H); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex.t); gl.uniform1i(u.uTex, 0);
  gl.uniform2f(u.uSrc, rig.lm.size[0], rig.lm.size[1]);
  setFaceUniforms(rig, st, !opts.reflect);
  if (rig === RIGS.body) { gl.uniform3f(u.uGrade, 1.0, 0.985, 0.975); gl.uniform3f(u.uRimCol, 0.55, 0.42, 0.26); gl.uniform1f(u.uRim, 0.55); }
  else { gl.uniform3f(u.uGrade, 1.0, 0.99, 0.98); gl.uniform3f(u.uRimCol, 0.5, 0.4, 0.26); gl.uniform1f(u.uRim, 0.45); }
  gl.uniform2f(u.uLightDir, 1.0, -0.15);
  gl.uniform1f(u.uAlpha, opts.alpha ?? 1);
  if (opts.reflect) { const fy = camXY(cam, 0, pl.y + pl.s * rig.floorY)[1]; gl.uniform1f(u.uFloorY, fy); gl.uniform1f(u.uReflLen, 260 * cam.z); gl.uniform1f(u.uRim, 0); }
  else gl.uniform1f(u.uReflLen, 0);
  gl.drawElements(gl.TRIANGLES, ms.idx.length, gl.UNSIGNED_INT, 0);
}

function drawBlob(cam, cx, cy, rx, ry, op, soft) {
  const c = [[cx - rx, cy - ry], [cx + rx, cy - ry], [cx - rx, cy + ry], [cx + rx, cy + ry]].map(([x, y]) => camXY(cam, x, y));
  drawQuad(P_BLOB, null, c); gl.uniform1f(P_BLOB.u.uOp, op); gl.uniform1f(P_BLOB.u.uSoft, soft);
  gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_INT, 0);
}

function drawDust(st) {
  // a few warm motes drifting in the window light (deterministic)
  const t = st.t; let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 26; i++) {
    const bx = 560 + rnd() * 520, by = 250 + rnd() * 900, sp = 6 + rnd() * 10, ph = rnd() * 6.28, r = 2 + rnd() * 4;
    const x = bx + Math.sin(t * 0.6 + ph) * 18 - t * sp * 0.6, y = by - t * sp + Math.cos(t * 0.8 + ph) * 10;
    const c = [[x - r, y - r], [x + r, y - r], [x - r, y + r], [x + r, y + r]].map(([a, b]) => camXY(st.cam, a, b));
    drawQuad(P_DUST, null, c); gl.uniform1f(P_DUST.u.uOp, 0.18 + 0.2 * (0.5 + 0.5 * Math.sin(t * 1.3 + ph)));
    gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_INT, 0);
  }
}

function renderAt(t) {
  const st = stateAt(t);
  gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  drawBackground(st);
  if (st.shot.rig === 'body') {
    const rig = RIGS.body, pl = rig.place, sw = st.sway * pl.s;
    drawCharacter(rig, st, TEX.bodyRefl, { reflect: true, alpha: 0.2 });
    // contact shadows under each sandal + a soft shared pool
    drawBlob(st.cam, pl.x + pl.s * 175 + sw * 0.1, pl.y + pl.s * 866, pl.s * 120, pl.s * 16, 0.32, 0.9);
    drawBlob(st.cam, pl.x + pl.s * 100, pl.y + pl.s * 852, pl.s * 48, pl.s * 7, 0.45, 0.8);
    drawBlob(st.cam, pl.x + pl.s * 250, pl.y + pl.s * 869, pl.s * 46, pl.s * 7, 0.45, 0.8);
    drawCharacter(rig, st, TEX.body, {});
    gl.blendFunc(gl.ONE, gl.ONE); drawDust(st); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  } else {
    drawCharacter(RIGS.bust, st, TEX.bust, {});
  }
  gl.finish();
  return st;
}

window.renderFrame = i => { const st = renderAt(i / T.fps); return { t: st.t, shot: st.shot.name }; };
window.frameCount = Math.round(T.duration * T.fps);
window.ready = (async () => {
  TEX.bgWide = await loadTex('../assets/tex-bg-wide.png');
  TEX.bgClose = await loadTex('../assets/tex-bg-closeup.png');
  TEX.body = await loadTex(RIGS.body.tex); TEX.bodyRefl = await loadTex(RIGS.body.refl);
  TEX.bust = await loadTex(RIGS.bust.tex);
  buildGrid(RIGS.body); buildGrid(RIGS.bust);
  const q = new URLSearchParams(location.search);
  let last = 0;
  if (q.has('t')) renderAt(parseFloat(q.get('t')));
  else if (!q.has('static')) { const t0 = performance.now(); const loop = () => { renderAt(((performance.now() - t0) / 1000) % T.duration); requestAnimationFrame(loop); }; loop(); }
  return true;
})();
