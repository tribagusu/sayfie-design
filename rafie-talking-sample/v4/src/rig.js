// VERSION 4 (founder feedback: the closed / resting mouth was too curved, a permanent painted smile with hooked
// corners). v4 changes are marked "v4:": (1) a new face texture with the painted crescent removed and a flatter
// resting line painted in its place (src/mouthline.py, which also moves the mouth curve in rig-landmarks), and
// (2) the mouth-corner lift is now its own track ('mouthSmile' in src/timeline.js), so the eyes and cheeks keep
// v3's warm 'smile' track while the mouth only smiles at chosen moments. The v3 speech opening is untouched.
// Rafie A - talking puppet renderer (WebGL2 + a 2D caption layer). VERSION 3 (founder feedback, again: open the
// mouth BIGGER, vertically, when speaking). v3 changes only the speech mouth; they are marked "v3:". The v2 changes
// (bigger mouth, upper teeth when smiling, more smile with cheek lift and smiling eyes) are still marked "v2:". Still a 2.5D image puppet: one painting bent by a mesh and a shader, not 3D, not generated video.
// Character pixels = the option-A face inset from face-body-options-v3.png (cut out, never redrawn).
// Built on the earlier motion-sample rig (head turn/roll/nod, breathing, hair lag, gaze, brows, smile,
// painted blinks). New here: a speech mouth - jaw drop, painted mouth opening with upper teeth and
// tongue, lip rounding/spreading and lip closures - driven per frame by src/lipsync.js, which is
// computed from the actual voice audio. Plus word-timed captions.
'use strict';
const W = 1080, H = 1920;
const glc = document.createElement('canvas'); glc.width = W; glc.height = H;
const gl = glc.getContext('webgl2', { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: true });
const out = document.getElementById('c'), ctx = out.getContext('2d');
const T = window.TIMELINE, L = window.RIG, LS = window.LIPSYNC;

const RIG = {
  tex: '../assets/tex-bust-4x-v4.png', lm: L.bust,   // v4: crescent removed, flatter resting line (v1-v3: tex-bust-4x.png)
  yawPx: 8.5, pitchPx: 6.5, smilePx: 5.4, browPx: 3.2, breathPx: 2.6, squintPx: 1.9, grid: 2,
  jawPx: 22.5,     // v4: +2% so the on-screen opening stays as tall as v3 (v3's constant corner curl stretched it ~2%). v3: 22.0 = lower-lip drop at a full "AA", source px of the 263 px face inset (v2: 13.6, v1: 10.5)
  upLiftMax: 7.0,  // v3: most the upper lip may rise (source px). Nose base is only ~20 px above the mouth line.
  openPull: 0.07,  // v3: mouth corners come in a little as the jaw drops (a vertical "ah", not a sideways stretch)
  cheekPx: 2.4,    // v2: cheek apples lift with the smile
  cheeks: [[105, 187], [177, 175]], cheekSig: 12.5,
  smileLid: 0.10   // v2: upper lids come down a touch in a big smile (soft "smiling eyes")
};

// ---------- helpers ----------
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const s01 = v => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
const easeIO = v => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
function track(keys, t) {
  if (!keys || !keys.length) return 0;
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) { const [t0, v0] = keys[i - 1], [t1, v1] = keys[i]; return v0 + (v1 - v0) * easeIO((t - t0) / (t1 - t0)); }
  }
  return keys[keys.length - 1][1];
}
function blinkAt(times, t) {
  let b = 0;
  for (const tb of times) {
    const d = t - tb; if (d < 0 || d > 0.27) continue;
    if (d < 0.075) b = Math.max(b, s01(d / 0.075)); else if (d < 0.115) b = 1; else b = Math.max(b, 1 - s01((d - 0.115) / 0.155));
  }
  return b;
}
function rot(x, y, c, a) {
  if (a === 0) return [x, y];
  const cs = Math.cos(a), sn = Math.sin(a), dx = x - c[0], dy = y - c[1];
  return [c[0] + dx * cs - dy * sn, c[1] + dx * sn + dy * cs];
}
// lip-sync parameters for time t (linear between the 30 fps samples)
function mouthAt(t) {
  const f = t * LS.fps, i = Math.floor(f), a = f - i, n = LS.frames.length;
  const A = LS.frames[clamp(i, 0, n - 1)], B = LS.frames[clamp(i + 1, 0, n - 1)];
  const m = A.map((v, k) => v + (B[k] - v) * a);
  return { open: m[0], wide: m[1], teeth: m[2], tongue: m[3], press: m[4] };
}

// ---------- GL ----------
function sh(type, src) {
  const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}
function prog(vs, fs) {
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
  gl.bindAttribLocation(p, 0, 'aPos'); gl.bindAttribLocation(p, 1, 'aUV'); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); u[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(p, info.name); }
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
// speech mouth
uniform vec4 uMC; uniform vec3 uMX;          // mouth-line cubic (u = x - uMX.z) and corner x (L, R)
uniform float uOpen; uniform float uPress; uniform float uWide; uniform float uTeeth; uniform float uTongue; uniform float uJawPx;
uniform float uAA;                           // source px per screen px (for anti-aliasing widths)
// v2
uniform float uSmileN; uniform float uGrin; uniform vec2 uCheekC[2]; uniform float uCheek; uniform float uCheekSig;
// v3
uniform float uUpMax; uniform float uOpenPull;
// v4
uniform float uSmileBroad;

float curveY(float x){ float u = x - uMX.z; return uMC.x + u * (uMC.y + u * (uMC.z + u * uMC.w)); }
float eyeMask(vec2 p, int i, vec2 T, vec2 UP){
  vec2 r = p - uEyeC[i]; float ex = dot(r, T); float ey = dot(r, -UP);
  float u = ex / uEyeDim[i].x; if (abs(u) >= 1.0) return 0.0;
  float w = pow(1.0 - u*u, 0.6); float top = -uEyeDim[i].y * w, bot = uEyeDim[i].z * w;
  return smoothstep(top, top + 1.2, ey) * smoothstep(bot, bot - 1.2, ey) * smoothstep(1.0, 0.8, abs(u));
}
void main(){
  vec2 p = vUV * uSrc; vec2 T = uEyeT; vec2 UP = vec2(T.y, -T.x);
  vec2 d = vec2(0.0);
  for (int i = 0; i < 2; i++) {
    vec2 a = uBrow[i].xy, b = uBrow[i].zw; float h = clamp(dot(p - a, b - a) / dot(b - a, b - a), 0.0, 1.0);
    float dist = length(p - (a + h * (b - a))); d += UP * uBrowUp * exp(-dist*dist / (2.0*uBrowSig*uBrowSig));
  }
  for (int k = 0; k < 2; k++) {
    vec2 c = k == 0 ? uMouthL : uMouthR; vec2 outv = normalize(c - uMouthC);
    vec2 r = p - c; float g = exp(-dot(r, r) / (2.0*uMouthSig*uMouthSig));
    d += (UP + outv * 0.35) * uSmile * g;
    // v2: a broader, weaker pull so the smile moves the cheeks around the corners, not just the corner tips
    // v4: this broad pull is almost flat across the mouth (it lifts the middle ~90% as much as the corners), so it
    //     stays on the warm eye/cheek 'smile' track (uSmileBroad) as in v3: the mouth sits where it sat in v3.
    //     Only the narrow corner curl above (uSmile) makes the upturned hook, and it now follows 'mouthSmile'.
    float g2 = exp(-dot(r, r) / (2.0*4.0*uMouthSig*uMouthSig));
    d += (UP * 0.6 + outv * 0.2) * uSmileBroad * 0.7 * g2;
  }
  float cheekG = 0.0;
  for (int k = 0; k < 2; k++) {        // v2: cheek apples rise with the smile
    vec2 r = p - uCheekC[k]; float g = exp(-dot(r, r) / (2.0*uCheekSig*uCheekSig));
    d += UP * uCheek * g; cheekG += g;
  }
  for (int i = 0; i < 2; i++) {
    vec2 lc = uEyeC[i] - UP * uEyeDim[i].z * 1.05; vec2 r = p - lc;
    float s = uEyeDim[i].x * 0.55; d += UP * uSquint * exp(-dot(r, r) / (2.0*s*s));
    vec2 ri = p - uIris[i]; float si = uIrisR[i] * 1.15;
    d += (T * uGaze.x - UP * uGaze.y) * uIrisR[i] * exp(-dot(ri, ri) / (2.0*si*si)) * eyeMask(p, i, T, UP);
  }
  vec2 q = p - d;   // point in the un-warped source face

  // ---- speech mouth (all in source px) ----
  float xc = 0.5 * (uMX.x + uMX.y) - 1.5, hw0 = 0.5 * (uMX.y - uMX.x);
  float wsc = uWide >= 0.0 ? 1.0 + 0.06 * uWide : 1.0 + 0.42 * uWide;  // lip rounding narrows the mouth
  wsc *= 1.0 - uOpenPull * clamp(uOpen, 0.0, 1.2);                     // v3: a big opening pulls the corners in a touch
  float hw = hw0 * wsc;
  float yLine = curveY(clamp(q.x, uMX.x, uMX.y));
  float near = exp(-pow((q.y - yLine) / 9.0, 2.0)) * (1.0 - smoothstep(hw0 + 4.0, hw0 + 16.0, abs(q.x - xc)));
  // rounding: pull the lip corners in (sample outward so the closed line shrinks too)
  float sx = q.x + (q.x - xc) * (1.0 / wsc - 1.0) * near;
  float rnd = clamp(-uWide, 0.0, 1.0), spr = clamp(uWide, 0.0, 1.0);
  float smN = clamp(uSmileN, 0.0, 1.6);
  float smT = smoothstep(0.25, 1.25, smN);                     // v2: how much the smile shows the upper teeth
  // rounded shapes use the flatter middle part of the smile line instead of squeezing the whole crescent
  float yU = mix(curveY(clamp(sx, uMX.x, uMX.y)), curveY(clamp(q.x, uMX.x, uMX.y)), rnd);
  float u = (q.x - xc) / hw;
  float base = max(1.0 - u*u, 0.0);
  // v2: separate upper and lower lip profiles. Lower lip is a rounder U on "ah"/"oh", flatter and wider on "ee".
  float profT = pow(base, mix(0.95, 0.62, rnd));                // v3: was 0.45 for rounded shapes (boxy side walls)
  float H = uOpen * uJawPx;
  // v3: in a tall opening the lower lip tapers into the corners (a rounded D / U, not a box with vertical side walls)
  float profB = pow(base, max(0.3, mix(0.78, 0.42, rnd) - 0.28 * spr) + 0.4 * smoothstep(8.0, 22.0, H));
  // v2: the upper lip lifts more when smiling and on teeth-forward sounds, so the upper teeth come into view
  float lift = 0.17 + 0.15 * smT + 0.10 * uTeeth + 0.26 * rnd;
  // v3: the upper lip rise is soft-capped in px (the jaw does most of the work), so the nose never gets crowded
  // (a rounded "oh" may rise a bit more, so its top arches instead of staying flat)
  float upM = uUpMax * (1.0 + 0.35 * rnd);
  float upC = upM * (1.0 - exp(-H * lift / upM));
  float profG = pow(base, 1.5);                                // v2: a smile parting opens mostly in the middle
  float yTop = yU - profT * upC - profG * uGrin * 0.62;
  float yBot = yU + profB * H + profG * uGrin * 0.38;          // lower lip rides on the jaw
  float Hj = H + uGrin * 0.4;
  // jaw: everything under the mouth line moves down; becomes a whole-chin move further down, fades into the neck.
  // v2: the chin travels a little less than the lower lip (0.85) so a bigger opening does not stretch the neck.
  // v3: the lower lip itself rides exactly on the opening's bottom edge (the painted lower-lip shading stays on the lip),
  //     then the move eases into the whole-chin move over 14 px. The neck fade is longer (246..282) so the bigger chin
  //     move tucks over the throat shadow instead of squashing it into a few pixels.
  // v3: under the chin (y > 240) the chin move narrows (34 -> 24 px) so the bigger jaw does not drag the hoodie collar
  float chin = exp(-pow((q.x - 150.0) / mix(34.0, 24.0, smoothstep(240.0, 258.0, q.y)), 2.0)) * 0.85;
  float below = smoothstep(yU - 0.6, yU + 0.6, q.y);
  float dBot = profB * H + profG * uGrin * 0.38;               // lower-lip travel at this column
  // the ease is spread over the whole lip-to-chin span (up to 44 px) so the skin under the mouth corners, which stay
  // up while the chin goes down, stretches gently instead of folding
  float Dj = mix(dBot, chin * Hj, smoothstep(0.0, clamp(244.0 - yBot, 14.0, 44.0), q.y - yBot));
  // (the long fade is only for the throat centre; at the sides of the neck it ends at 266 so the hoodie collar stays put)
  float fadeEnd = mix(282.0, 266.0, smoothstep(16.0, 30.0, abs(q.x - 152.0)));
  float Dy = Dj * (1.0 - smoothstep(246.0, fadeEnd, q.y)) * below;
  // v3: the skin above the mouth is pushed up with the upper lip (sampled, not painted over), easing out under the nose
  float dTop = yU - yTop;
  float upR = clamp(yTop - 193.0, 3.0, 14.0);
  float Uy = dTop * (1.0 - smoothstep(0.0, upR, yTop - q.y)) * (1.0 - below);
  vec2 s = vec2(sx, q.y - Dy + Uy);
  vec4 c = texture(uTex, s / uSrc);

  // keep the closed mouth line crisp and the same darkness whether talking or resting
  float lineW = 0.55 + 0.25 * uPress;
  float closedLine = (1.0 - smoothstep(lineW, lineW + 0.6, abs(q.y - yU))) * pow(max(1.0 - u*u, 0.0), 0.35) * step(abs(u), 1.0);
  c.rgb = mix(c.rgb, vec3(0.36, 0.15, 0.09) * c.a, closedLine * 0.5);
  float Ht = yBot - yTop;
  if (Ht > 0.05) {
    float aa = max(uAA, 0.25);
    float inside = smoothstep(yTop - aa, yTop + aa, q.y) * (1.0 - smoothstep(yBot - aa, yBot + aa, q.y)) * step(abs(u), 1.0);
    if (inside > 0.0) {
      float hgt = max(Ht, 0.01);
      float edge = min(min(q.y - yTop, yBot - q.y) / max(hgt * 0.5, 0.01), 1.0 - abs(u));
      vec3 col = mix(vec3(0.40, 0.12, 0.10), vec3(0.17, 0.04, 0.05), smoothstep(0.0, 0.6, edge * 2.0));
      col *= 1.0 - 0.35 * smoothstep(0.55, 0.95, abs(u));                    // v2: darker mouth corners (depth)
      // v2 upper teeth: an arch tucked under the upper lip, tallest in the middle, with a softly scalloped edge
      // (one bump per tooth, narrower towards the corners), shaded by the lip above and darker towards the corners.
      float tAmt = clamp(uTeeth + 0.6 * smT * (1.0 - rnd), 0.0, 1.0);
      // in a parted-lips smile (grin) the teeth fill most of the gap; while talking about half of it
      float gF = clamp(uGrin / max(Hj, 0.01), 0.0, 1.0);
      float th = tAmt * min(4.8, hgt * mix(0.5, 0.72, gF)) * pow(base, 0.3);
      float ti = 3.6 * asin(clamp(u, -0.98, 0.98)) / asin(0.98);          // tooth index across the arch
      float dT = abs(fract(ti) - 0.5) * 2.0;                                // 0 mid-tooth .. 1 gap between teeth
      float the = th * (1.0 - 0.13 * dT * dT);
      float ty = q.y - yTop;
      // little light gets into a thin opening: there the teeth are shaded and only show in the middle,
      // so a narrow gap never turns into a bright white stripe
      float lightT = smoothstep(1.5, 6.5, hgt);
      float tooth = (1.0 - smoothstep(the - aa, the + aa, ty)) * (1.0 - smoothstep(mix(0.3, 0.6, lightT), mix(0.68, 0.88, lightT), abs(u))) * step(0.05, th);
      vec3 tcol = vec3(0.93, 0.90, 0.84) * mix(0.6, 1.0, lightT);
      tcol *= 1.0 - 0.42 * smoothstep(0.2, 0.85, abs(u));                  // turning away into the mouth
      tcol *= 0.80 + 0.20 * smoothstep(0.0, 1.3, ty);                       // shadow of the upper lip
      tcol *= 1.0 - 0.09 * smoothstep(0.75, 1.0, dT) * smoothstep(0.3, 1.0, ty / max(the, 0.01));  // faint tooth gaps
      col = mix(col, tcol, tooth);
      // tongue: soft ellipse resting on the bottom
      vec2 tq = vec2((q.x - xc - 1.5) / (hw * 0.62), (q.y - (yBot - hgt * 0.12)) / (hgt * 0.42));
      float tg = uTongue * smoothstep(0.35, 0.8, uOpen) * (1.0 - smoothstep(0.75, 1.0, length(tq)));
      col = mix(col, vec3(0.78, 0.37, 0.36) * (0.8 + 0.2 * smoothstep(1.0, 0.0, length(tq))), tg * (1.0 - tooth));
      // thin lip-edge shadow on the rim of the opening
      // v2: on the upper edge it is a thinner, lighter line so it does not eat the teeth
      float rimB = 1.0 - smoothstep(0.0, 0.9 + aa, yBot - q.y);
      float rimT = 1.0 - smoothstep(0.0, 0.35 + aa, q.y - yTop);
      col = mix(col, vec3(0.30, 0.10, 0.07), max(rimB * 0.6, rimT * mix(0.6, 0.45, tooth)));
      c.rgb = mix(c.rgb, col * c.a, inside);
    }
    float op = smoothstep(0.5, 6.0, Ht);
    // lower lip: slight warm tint and a soft highlight just under the opening
    float lip = smoothstep(yBot - 0.3, yBot + 0.5, q.y) * (1.0 - smoothstep(yBot + 1.8, yBot + 3.6, q.y)) * step(abs(u), 1.0) * (1.0 - abs(u));
    c.rgb *= mix(vec3(1.0), vec3(1.03, 0.93, 0.90), lip * op);
    // v2: soft shadow in the fold under the lower lip, so the dropped lip reads as a lip, not stretched skin
    float fy = q.y - (yBot + 5.5);
    float fold = exp(-fy * fy / 5.0) * pow(base, 0.8) * step(abs(u), 1.0);
    c.rgb *= 1.0 - 0.07 * fold * op;
  }
  // v2: a little warmth and light on the lifted cheek apples
  c.rgb *= 1.0 + vec3(0.035, 0.02, 0.01) * min(cheekG, 1.0) * uCheek / 2.5;

  // blinks (painted lids, unchanged from the motion sample)
  if (uBlink > 0.002) {
    for (int i = 0; i < 2; i++) {
      vec2 r = p - uEyeC[i]; float ex = dot(r, T); float ey = dot(r, -UP);
      float hw2 = uEyeDim[i].x * 1.12; float uu = ex / hw2;
      if (abs(uu) < 1.0) {
        float w = pow(1.0 - uu*uu, 0.6); float pad = uEyeDim[i].x * 0.2;
        float top = -(uEyeDim[i].y + pad) * w, bot = uEyeDim[i].z * w;
        float lid = mix(top, top + (bot - top) * 0.97, uBlink);
        float cov = clamp((lid - ey) / 0.7 + 0.5, 0.0, 1.0) * smoothstep(top - 1.6, top + 1.0, ey) * smoothstep(1.0, 0.78, abs(uu));
        float edge = clamp((ey - top) / max(lid - top, 0.001), 0.0, 1.0);
        vec3 sk = vec3(0.0);
        for (int k = -3; k <= 3; k++) {
          float ox = ex * 0.6 + float(k) * uEyeDim[i].x * 0.12;
          vec2 sp = uEyeC[i] + T * ox + UP * ((uEyeDim[i].y + pad) * pow(max(1.0 - pow(ox / hw2, 2.0), 0.0), 0.6) + 1.5 + uEyeDim[i].x * 0.1);
          vec4 t4 = texture(uTex, sp / uSrc); sk += t4.rgb / max(t4.a, 0.001);
        }
        sk /= 7.0;
        vec3 lc = mix(uLidCol[i], sk, 0.6) * (1.03 - 0.17 * edge * edge);
        c.rgb = mix(c.rgb, lc * c.a, cov);
        float lw = uEyeDim[i].x * 0.085 * (0.6 + 0.6 * smoothstep(-0.2, 0.9, uu));
        float lash = (1.0 - smoothstep(lw * 0.5, lw * 0.5 + 0.7, abs(ey - lid))) * smoothstep(0.15, 0.5, uBlink) * smoothstep(1.0, 0.75, abs(uu));
        c.rgb = mix(c.rgb, vec3(0.13, 0.08, 0.06) * c.a, lash);
      }
    }
  }
  // choke the soft matte edge a little: removes the faint light fringe of the reused cut-out at close-up scale
  float ach = smoothstep(0.3, 0.92, c.a); c *= ach / max(c.a, 1e-4);
  float aN = texture(uTex, (p + uLightDir * 2.2) / uSrc).a;
  c.rgb = c.rgb * uGrade + uRimCol * c.a * (1.0 - aN) * uRim;
  o = c;
}`;

const FS_BG = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D uTex; uniform float uVig; uniform vec2 uRes; in vec2 vScreen;
void main(){ vec4 c = texture(uTex, vUV); vec2 q = vScreen / uRes - 0.5; c.rgb *= 1.0 - uVig * dot(q, q) * 1.6; o = c; }`;
const FS_GLOW = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform float uOp; uniform vec3 uCol;
void main(){ vec2 q = vUV * 2.0 - 1.0; float a = uOp * exp(-dot(q, q) * 3.0); o = vec4(uCol, 1.0) * a; }`;

const P_CHAR = prog(VS, FS_CHAR), P_BG = prog(VS, FS_BG), P_GLOW = prog(VS, FS_GLOW);
const vbo = gl.createBuffer(), uvb = gl.createBuffer(), ibo = gl.createBuffer(), vao = gl.createVertexArray();
function bindGeom(pos, uv, idx) {
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo); gl.bufferData(gl.ARRAY_BUFFER, pos, gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, uvb); gl.bufferData(gl.ARRAY_BUFFER, uv, gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.DYNAMIC_DRAW);
}
function loadTex(url) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      res({ t, w: im.width, h: im.height });
    };
    im.onerror = () => rej(new Error('load ' + url)); im.src = url;
  });
}

// ---------- mesh (head/body deformation, as in the motion sample) ----------
function buildGrid(rig) {
  const [sw, sh] = rig.lm.size, g = rig.grid, nx = Math.ceil(sw / g) + 1, ny = Math.ceil(sh / g) + 1;
  const src = new Float32Array(nx * ny * 2), uv = new Float32Array(nx * ny * 2);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const k = (j * nx + i) * 2, x = Math.min(i * g, sw), y = Math.min(j * g, sh);
    src[k] = x; src[k + 1] = y; uv[k] = x / sw; uv[k + 1] = y / sh;
  }
  const idx = new Uint32Array((nx - 1) * (ny - 1) * 6); let n = 0;
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; idx.set([a, b, c, b, d, c], n); n += 6; }
  rig.mesh = { src, uv, idx, pos: new Float32Array(src.length) };
}
function deform(rig, st, x, y) {
  const m = rig.lm, nk = m.neck, fc = m.faceC, fs = m.faceSigma;
  const wH = s01((nk[1] + 8 - y) / 26);
  const dx0 = (x - fc[0]) / fs[0], dy0 = (y - fc[1]) / fs[1], dome = Math.exp(-0.5 * (dx0 * dx0 + dy0 * dy0));
  let X = x, Y = y;
  X += wH * st.yaw * rig.yawPx * (dome + 0.22);
  Y += wH * st.pitch * rig.pitchPx * (dome + 0.12) - wH * st.pitch * rig.pitchPx * 0.25 * s01((m.hairline - y) / m.hairline);
  const wHair = wH * s01((m.hairline - y) / (m.hairline - m.headTop + 1)) * (0.4 + 0.6 * Math.min(1, Math.abs(x - fc[0]) / fs[0] + 0.3));
  [X, Y] = rot(X, Y, fc, st.hair * wHair);
  [X, Y] = rot(X, Y, nk, st.roll * wH);
  const chest = s01((m.chestBottom - y) / Math.max(1, m.chestBottom - m.shoulderY));
  Y -= st.breath * rig.breathPx * chest;
  X += (x - m.cx) * st.breath * 0.0035 * chest * (1 - wH);
  return [X, Y];
}

// ---------- state ----------
function shotAt(t) { for (const s of T.shots) if (t < s.end) return s; return T.shots[T.shots.length - 1]; }
const springCache = {};
function hairSpring(shot, t) {
  if (!springCache[shot.name]) {
    const dt = 1 / 240, K = Math.pow(2 * Math.PI * 2.1, 2), C = 2 * 0.32 * Math.sqrt(K);
    const tgt = tt => track(shot.roll, tt) + 0.05 * track(shot.yaw, tt) - 0.02 * track(shot.pitch, tt);
    let x = tgt(shot.start), v = 0; const o = [];
    for (let tt = shot.start; tt <= shot.end + 0.05; tt += dt) { const a = -K * (x - tgt(tt)) - C * v; v += a * dt; x += v * dt; o.push(x - tgt(tt)); }
    springCache[shot.name] = { dt, o };
  }
  const c = springCache[shot.name]; return c.o[Math.min(c.o.length - 1, Math.round((t - shot.start) / c.dt))] * 1.6;
}
function stateAt(t) {
  const s = shotAt(t), lt = t - s.start, m = mouthAt(t);
  let rnd = 0;
  for (const dt of [-0.06, -0.03, 0, 0.03, 0.06]) { const k = mouthAt(Math.max(0, t + dt)); rnd += clamp(-k.wide, 0, 1) * Math.min(1, k.open * 2.5) / 5; }
  const breath = 0.5 - 0.5 * Math.cos(2 * Math.PI * (lt + 0.4) / 3.3) + 1.4 * track(s.breathExtra, t);
  // a little jaw-coupled head motion: the head lifts very slightly on open vowels (reads as speech effort)
  return {
    shot: s, t, mouth: m,
    yaw: track(s.yaw, t), pitch: track(s.pitch, t) - 0.10 * m.open, roll: track(s.roll, t),
    gaze: [track(s.gazeX, t), track(s.gazeY, t)], blink: Math.max(blinkAt(s.blinks, t), RIG.smileLid * s01((track(s.smile, t) - 0.6) / 0.8)),
    // v2: lip rounding relaxes the smile only partly and through a 120 ms average, so the smile never twitches
    smile: track(s.smile, t) * (1 - 0.45 * rnd),
    // v4: mouth-corner lift (the visible smile of the lips) is keyed separately from the eye/cheek warmth
    mouthSmile: track(s.mouthSmile, t) * (1 - 0.45 * rnd),
    grin: track(s.grin, t),
    brow: track(s.brow, t), breath, hair: hairSpring(s, t),
    cam: { z: track(s.camera.zoom, t), cx: track(s.camera.cx, t), cy: track(s.camera.cy, t) }
  };
}

// ---------- drawing ----------
const TEX = {};
const camXY = (cam, x, y) => [(x - cam.cx) * cam.z + W / 2, (y - cam.cy) * cam.z + cam.cy];
function quad(P, tex, corners) {
  gl.useProgram(P.p);
  bindGeom(new Float32Array(corners.flat()), new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), new Uint32Array([0, 1, 2, 1, 3, 2]));
  gl.uniform2f(P.u.uRes, W, H);
  if (tex) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex.t); gl.uniform1i(P.u.uTex, 0); }
}
function drawBackground(st) {
  const b = st.shot.bg, tex = TEX[b.tex], lt = st.t - st.shot.start;
  const w = tex.w * b.scale, h = tex.h * b.scale, x0 = b.x + lt * (b.drift || 0), y0 = b.y;
  const cam = { ...st.cam, z: 1 + (st.cam.z - 1) * 0.55 };   // background moves less than the subject (parallax)
  quad(P_BG, tex, [[x0, y0], [x0 + w, y0], [x0, y0 + h], [x0 + w, y0 + h]].map(([x, y]) => camXY(cam, x, y)));
  gl.uniform1f(P_BG.u.uVig, 0.42); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_INT, 0);
}
function drawGlow(st, x, y, r, op, col) {
  quad(P_GLOW, null, [[x - r, y - r], [x + r, y - r], [x - r, y + r], [x + r, y + r]].map(([a, b]) => camXY(st.cam, a, b)));
  gl.uniform1f(P_GLOW.u.uOp, op); gl.uniform3f(P_GLOW.u.uCol, ...col); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_INT, 0);
}
function setFace(rig, st, pl) {
  const m = rig.lm, u = P_CHAR.u, e = m.eyes;
  const tv = e.map(q => { const dx = q.corners[1][0] - q.corners[0][0], dy = q.corners[1][1] - q.corners[0][1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; });
  const T2 = [(tv[0][0] + tv[1][0]) / 2, (tv[0][1] + tv[1][1]) / 2], tl = Math.hypot(...T2);
  gl.uniform2f(u.uEyeT, T2[0] / tl, T2[1] / tl);
  gl.uniform2fv(u.uEyeC, e.flatMap(q => [(q.corners[0][0] + q.corners[1][0]) / 2, (q.corners[0][1] + q.corners[1][1]) / 2]));
  gl.uniform3fv(u.uEyeDim, e.flatMap(q => [q.halfw, q.top, q.bot])); gl.uniform3fv(u.uLidCol, e.flatMap(q => q.lidColor));
  gl.uniform2fv(u.uIris, e.flatMap(q => q.iris)); gl.uniform1fv(u.uIrisR, e.map(q => q.irisR));
  gl.uniform1f(u.uBlink, st.blink); gl.uniform2f(u.uGaze, st.gaze[0], st.gaze[1]);
  gl.uniform4fv(u.uBrow, m.brows.flatMap(b => [b[0][0], b[0][1], b[1][0], b[1][1]]));
  gl.uniform1f(u.uBrowUp, st.brow * rig.browPx); gl.uniform1f(u.uBrowSig, e[0].halfw * 0.42);
  gl.uniform2fv(u.uMouthL, m.mouth.left); gl.uniform2fv(u.uMouthR, m.mouth.right); gl.uniform2fv(u.uMouthC, m.mouth.center);
  gl.uniform1f(u.uSmile, st.mouthSmile * rig.smilePx);   // v4: corner curl follows mouthSmile (v3: st.smile)
  gl.uniform1f(u.uSmileBroad, st.smile * rig.smilePx);   // v4: the broad, flat lift keeps v3's smile track
  gl.uniform1f(u.uMouthSig, Math.hypot(m.mouth.right[0] - m.mouth.left[0], m.mouth.right[1] - m.mouth.left[1]) * 0.2);
  // v2: smiling eyes start earlier and build gently (v1: max(0, smile - 0.4) * 1.2)
  gl.uniform1f(u.uSquint, s01((st.smile - 0.2) / 1.1) * rig.squintPx);
  gl.uniform1f(u.uSmileN, st.smile); gl.uniform1f(u.uGrin, st.grin);
  gl.uniform2fv(u.uCheekC, rig.cheeks.flat()); gl.uniform1f(u.uCheekSig, rig.cheekSig);
  gl.uniform1f(u.uCheek, s01((st.smile - 0.15) / 1.2) * rig.cheekPx);
  const mc = m.mouthCurve, mo = st.mouth;
  gl.uniform4f(u.uMC, ...mc.coef); gl.uniform3f(u.uMX, mc.xL, mc.xR, mc.x0);
  gl.uniform1f(u.uOpen, mo.open); gl.uniform1f(u.uPress, mo.press); gl.uniform1f(u.uWide, mo.wide); gl.uniform1f(u.uTeeth, mo.teeth); gl.uniform1f(u.uTongue, mo.tongue);
  gl.uniform1f(u.uJawPx, rig.jawPx); gl.uniform1f(u.uUpMax, rig.upLiftMax); gl.uniform1f(u.uOpenPull, rig.openPull); gl.uniform1f(u.uAA, 0.5 / (pl.s * st.cam.z) * 1.6);
}
function drawCharacter(st) {
  const rig = RIG, ms = rig.mesh, pl = st.shot.place;
  for (let k = 0; k < ms.src.length; k += 2) {
    const [X, Y] = deform(rig, st, ms.src[k], ms.src[k + 1]);
    const c = camXY(st.cam, pl.x + pl.s * X, pl.y + pl.s * Y); ms.pos[k] = c[0]; ms.pos[k + 1] = c[1];
  }
  gl.useProgram(P_CHAR.p); bindGeom(ms.pos, ms.uv, ms.idx);
  const u = P_CHAR.u;
  gl.uniform2f(u.uRes, W, H); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, TEX.bust.t); gl.uniform1i(u.uTex, 0);
  gl.uniform2f(u.uSrc, rig.lm.size[0], rig.lm.size[1]);
  setFace(rig, st, pl);
  gl.uniform3f(u.uGrade, 1.0, 0.99, 0.975); gl.uniform3f(u.uRimCol, 0.62, 0.50, 0.30); gl.uniform1f(u.uRim, 0.35); gl.uniform2f(u.uLightDir, 1.0, -0.2);
  gl.drawElements(gl.TRIANGLES, ms.idx.length, gl.UNSIGNED_INT, 0);
}

// ---------- captions + badge (2D) ----------
const SAFFRON = '#F0B449', INK = '#1A1300';
function phraseAt(t) {
  const C = T.captions; let cur = null;
  for (const ph of C) if (t >= ph.show) cur = ph;
  if (cur && t > cur.hide) return null;
  return cur;
}
function drawCaption(t) {
  const ph = phraseAt(t); if (!ph) return;
  const size = 70, lh = 92, maxW = 900;
  ctx.font = `800 ${size}px Jakarta`; ctx.textBaseline = 'alphabetic';
  // lay out all words of the phrase (so lines don't jump), draw only words already spoken
  const words = ph.words, sp = ctx.measureText(' ').width, lines = [[]]; let lw = 0;
  for (const w of words) {
    const ww = ctx.measureText(w.w).width;
    if (lines[lines.length - 1].length && lw + sp + ww > maxW) { lines.push([]); lw = 0; }
    lines[lines.length - 1].push({ ...w, ww }); lw += (lw ? sp : 0) + ww;
  }
  let cur = null; for (const w of words) if (t >= w.s - 0.03) cur = w;   // only the word being spoken is highlighted
  const y0 = T.captionY - (lines.length - 1) * lh / 2;
  lines.forEach((ln, li) => {
    const tw = ln.reduce((a, w) => a + w.ww, 0) + sp * (ln.length - 1); let x = W / 2 - tw / 2;
    for (const w of ln) {
      if (t >= w.s - 0.03) {
        const k = clamp((t - (w.s - 0.03)) / 0.12, 0, 1), pop = 1 + 0.14 * Math.sin(Math.PI * k), active = w === cur && t < w.e + 0.12;
        ctx.save(); ctx.translate(x + w.ww / 2, y0 + li * lh); ctx.scale(pop, pop); ctx.globalAlpha = 0.35 + 0.65 * s01(k * 2);
        ctx.lineJoin = 'round'; ctx.lineWidth = 13; ctx.strokeStyle = INK; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
        ctx.strokeText(w.w, -w.ww / 2, 0); ctx.shadowColor = 'transparent';
        ctx.fillStyle = active ? SAFFRON : '#FFFFFF'; ctx.fillText(w.w, -w.ww / 2, 0); ctx.restore();
      }
      x += w.ww + sp;
    }
  });
}
function drawBadge(t) {
  const a = s01((t - 0.15) / 0.35); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(54, 96);
  ctx.font = '800 40px Bricolage'; const tw = ctx.measureText('DAY 1').width;
  ctx.fillStyle = SAFFRON; ctx.beginPath(); ctx.roundRect(0, 0, tw + 44, 62, 31); ctx.fill();
  ctx.fillStyle = INK; ctx.textBaseline = 'middle'; ctx.fillText('DAY 1', 22, 33);
  ctx.font = '700 30px Jakarta'; ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 2;
  ctx.fillText('Sydney arrivals', 4, 98);
  ctx.restore();
}

function renderAt(t) {
  const st = stateAt(t);
  gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  drawBackground(st);
  for (const g of st.shot.glows || []) { gl.blendFunc(gl.ONE, gl.ONE); drawGlow(st, ...g); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); }
  drawCharacter(st);
  gl.finish();
  ctx.clearRect(0, 0, W, H); ctx.drawImage(glc, 0, 0);
  if (!window.NO_TEXT) { drawCaption(t); drawBadge(t); }
  return st;
}

window.renderFrame = i => { const st = renderAt(i / T.fps); return { t: st.t, shot: st.shot.name, mouth: st.mouth }; };
window.frameCount = Math.round(T.duration * T.fps);
window.ready = (async () => {
  const fonts = [new FontFace('Jakarta', 'url(fonts/PlusJakartaSans.ttf)', { weight: '200 800' }),
                 new FontFace('Bricolage', 'url(fonts/BricolageGrotesque.ttf)', { weight: '200 800' })];
  for (const f of fonts) { await f.load(); document.fonts.add(f); }
  TEX.bust = await loadTex(RIG.tex);
  TEX.mid = await loadTex('../assets/tex-bg-mid.png'); TEX.soft = await loadTex('../assets/tex-bg-soft.png');
  buildGrid(RIG);
  const q = new URLSearchParams(location.search);
  if (q.has('t')) renderAt(parseFloat(q.get('t')));
  else if (!q.has('static')) {
    // live preview: plays the voice too (click once if the browser blocks autoplay)
    const au = new Audio('../work/voice.wav'); let t0 = null;
    const go = () => { au.currentTime = 0; au.play().catch(() => {}); t0 = performance.now(); };
    document.addEventListener('click', go); go();
    const loop = () => { const t = ((performance.now() - t0) / 1000) % T.duration; renderAt(t); requestAnimationFrame(loop); }; loop();
  }
  return true;
})();
