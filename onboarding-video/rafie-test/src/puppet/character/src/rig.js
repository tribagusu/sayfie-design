// V3 GESTURES (founder feedback: hands in pockets read as "trying to be cool", not Rafie's quiet, reserved character).
// The body is now a TORSO layer (option A with both arms removed, hidden areas rebuilt, src/prep_arms.py) plus two
// ARM layers (A's own upper sleeves + the turnaround sheet's 3/4 forearm, cuff and relaxed hand). Each arm is a mesh
// skinned to three joints (shoulder, elbow, wrist) with angle-weighted rotations, so bends stay round; it is drawn
// over the torso, with a soft contact shadow (stencilled to the body) when the forearm crosses it. Gestures are keyed
// per shot in src/timeline.js ('arms'). Head, face shader, mouth, lip-sync and all v4 constants are unchanged.
// Changes are marked "V3:".
// V2 HALF-BODY (founder feedback: zoom out, at least half body). Changes are marked "V2:" and are plumbing only:
// the v4 talking head (unchanged texture, shader, mouth, constants) is placed on the option-A full-body artwork
// (same source sheet) by matching the two eye pairs, then drawn in three layers: body UNDER (A body, own face/hair
// removed) -> v4 head + neck (masked: no inset hoodie, no flat card bottom) -> body FRONT (A hoodie, straps and backpack,
// so the v4 neck goes behind the real hood). Shot placement is now in BODY px (src/halfbody.js); the body breathes
// and shifts its weight a little, the head keeps every v4 motion. See src/prep_halfbody.py for the textures.
// EPISODE 1 (Say It Next E01 first cut). Copied from design/rafie-talking-sample/v4/src/rig.js, the founder-approved
// v4 mouth. Episode changes are marked "E01:" and are limited to plumbing: the WebGL canvas is the visible page canvas
// (captions and cards are HTML overlays from the Series Design System v1, src/ui.js), shots can be plate-only or
// HTML inserts, textures are listed by the timeline, and no 2D captions/badge are drawn here. The face shader,
// mouth, mesh deformation, blinks and all rig constants are unchanged from v4.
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
const glc = document.getElementById('gl');   // E01: draw straight into the visible canvas (v4: offscreen + 2D copy)
const gl = glc.getContext('webgl2', { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: true, stencil: true });   // V3: stencil for the arm shadow
const T = window.TIMELINE, L = window.RIG, LS = window.LIPSYNC;
// design-system/poses/v1: the character's textures are found relative to the PAGE, so a page outside this folder (an
// episode's puppet page) sets window.CHAR_ASSETS to this folder's assets/ before loading the scripts
const CA = window.CHAR_ASSETS || '../assets/';

const RIG = {
  tex: CA + 'tex-bust-4x-v4.png', lm: L.bust,   // v4: crescent removed, flatter resting line (v1-v3: tex-bust-4x.png)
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
function track(keys, t, ease = easeIO) {   // EP v3: optional ease (gesture tracks use the gentler s01)
  if (!keys || !keys.length) return 0;
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) { const [t0, v0] = keys[i - 1], [t1, v1] = keys[i]; return v0 + (v1 - v0) * ease((t - t0) / (t1 - t0)); }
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
uniform sampler2D uHeadMask;                 // V2: which v4 pixels are drawn (head + neck, not the inset hoodie)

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
  // EP fix (claude-episode-v1): the v3 form (q.x - xc) * k * near folded back on itself in its 12 px fade band when
  // rounding was strong (k ~ 0.8 gives a ~24 px corner pull: d(sample)/dx < 0), magnifying a speck of cheek or of the
  // background beside the face into a visible spot next to each corner. The same 12 px band is kept (so the face
  // contour is untouched) and the outward pull is soft-capped at 7 px, below the 8 px at which that band folds
  // (1 - 1.5 * 7 / 12 > 0). Small pulls are unchanged (tanh(x) ~ x); strong rounding narrows the mouth a little less.
  float kR = 1.0 / wsc - 1.0, axR = abs(q.x - xc), r0R = hw0 + 4.0;
  float rawR = kR * min(axR, r0R);
  float capR = kR > 0.0 ? 7.0 * tanh(rawR / 7.0) : rawR;
  float dispR = capR * (1.0 - smoothstep(r0R, r0R + 12.0, axR)) * exp(-pow((q.y - yLine) / 9.0, 2.0));
  float sx = q.x + sign(q.x - xc) * dispR;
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
  o = c * texture(uHeadMask, vUV).r;          // V2
}`;

// V2: option-A body. Same grade and rim light as the v4 head; uSel picks the UNDER (R) or FRONT (G) mask.
const FS_BODY = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o;
uniform sampler2D uTex; uniform sampler2D uMask; uniform vec2 uSel; uniform vec2 uSrc;
uniform vec3 uGrade; uniform vec3 uRimCol; uniform float uRim; uniform vec2 uLightDir; uniform float uRimOff;
uniform vec4 uCut;   // EP v2: hide texels below the slanted cuff edge y = y0 + max(0, x0 - x) * slope (amount w)
void main(){
  vec4 c = texture(uTex, vUV);
  float ach = smoothstep(0.3, 0.92, c.a); c *= ach / max(c.a, 1e-4);
  if (uCut.w > 0.0) { vec2 b = vUV * uSrc; float yc = uCut.y + max(0.0, uCut.x - b.x) * uCut.z - 0.3;
    c *= 1.0 - uCut.w * smoothstep(yc - 0.5, yc + 1.0, b.y); }
  float aN = texture(uTex, vUV + uLightDir * uRimOff / uSrc).a;
  c.rgb = c.rgb * uGrade + uRimCol * c.a * (1.0 - aN) * uRim;
  vec4 m = texture(uMask, vUV);
  o = c * dot(m.rg, uSel);
}`;
const FS_BG = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D uTex; uniform float uVig; uniform vec2 uRes; in vec2 vScreen;
void main(){ vec4 c = texture(uTex, vUV); vec2 q = vScreen / uRes - 0.5; c.rgb *= 1.0 - uVig * dot(q, q) * 1.6; o = c; }`;
const FS_GLOW = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform float uOp; uniform vec3 uCol;
void main(){ vec2 q = vUV * 2.0 - 1.0; float a = uOp * exp(-dot(q, q) * 3.0); o = vec4(uCol, 1.0) * a; }`;

// V3: stencil pass (where the torso is opaque) and the arm contact shadow (blurred arm alpha, via a mip bias)
const FS_STENCIL = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D uTex;
void main(){ if (texture(uTex, vUV).a < 0.5) discard; o = vec4(0.0); }`;
const FS_SHADOW = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D uTex; uniform float uOp; uniform vec4 uCut; uniform vec2 uSrc;
void main(){ float a = texture(uTex, vUV, 3.2).a;
  if (uCut.w > 0.0) { vec2 b = vUV * uSrc; float yc = uCut.y + max(0.0, uCut.x - b.x) * uCut.z; a *= 1.0 - uCut.w * smoothstep(yc - 1.0, yc + 3.0, b.y); }
  o = vec4(0.0, 0.0, 0.0, 1.0) * a * uOp; }`;   // EP v2: the hidden baked hand casts no shadow
const P_CHAR = prog(VS, FS_CHAR), P_BG = prog(VS, FS_BG), P_GLOW = prog(VS, FS_GLOW), P_BODY = prog(VS, FS_BODY);
const P_STENCIL = prog(VS, FS_STENCIL), P_SHADOW = prog(VS, FS_SHADOW);   // V3
// V2: the option-A body (landmarks in body px of the 300x904 cut-out; texture is 3x)
const HB = window.HALFBODY;
const BODY = { tex: CA + 'tex-body-3x.png', masks: CA + 'tex-body-masks.png', headMask: CA + 'tex-bust-headmask.png',
  lm: { size: HB.size }, grid: 4,
  breathPx: RIG.breathPx * HB.SC,   // same chest lift as the v4 bust had, in body px
  swayPivot: [150, HB.feetY] };
// V3: the two arm layers (body px; textures are 3x, full body canvas). sgn turns an INWARD angle (toward the body
// midline, positive in src/timeline.js) into a screen rotation: L (his right arm, screen left) inward = counter-clockwise.
const ARMS = {};
for (const side of ['L', 'R']) {
  const a = HB.arms[side];
  ARMS[side] = { side, tex: `${CA}tex-arm${side}-3x.png`, S: a.shoulder, E: a.elbow, Wr: a.wrist, tip: a.tip, bbox: a.bbox, hand: a.hand,
                 sgn: side === 'L' ? -1 : 1, grid: 3, foreLen: Math.hypot(a.wrist[0] - a.elbow[0], a.wrist[1] - a.elbow[1]) };
}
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
// V3: arm mesh over the arm's bounding box (body px), uv into the full-canvas arm texture
function buildArmGrid(arm) {
  const [x0, y0, x1, y1] = arm.bbox, g = arm.grid, nx = Math.ceil((x1 - x0) / g) + 1, ny = Math.ceil((y1 - y0) / g) + 1;
  const src = new Float32Array(nx * ny * 2), uv = new Float32Array(nx * ny * 2);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const k = (j * nx + i) * 2, x = Math.min(x0 + i * g, x1), y = Math.min(y0 + j * g, y1);
    src[k] = x; src[k + 1] = y; uv[k] = x / HB.size[0]; uv[k + 1] = y / HB.size[1];
  }
  const idx = new Uint32Array((nx - 1) * (ny - 1) * 6); let n = 0;
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; idx.set([a, b, c, b, d, c], n); n += 6; }
  arm.mesh = { src, uv, idx, pos: new Float32Array(src.length) };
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

// V2: body deformation (body px): breathing lifts the chest and shoulders (as the v4 bust did), and a slow weight
// shift tilts the whole figure a fraction of a degree about the feet. The head is carried by the same transform.
function deformBody(st, x, y) {
  const chest = s01((HB.chestBottom - y) / (HB.chestBottom - HB.shoulderY));
  let X = x + (x - 150) * st.breath * 0.002 * chest, Y = y - st.breath * BODY.breathPx * chest;
  return rot(X, Y, BODY.swayPivot, st.sway || 0);
}
// v4 bust px -> body px (similarity from the two eye pairs, src/prep_halfbody.py)
const bustToBody = (x, y) => [HB.MB[0] + HB.SC * (x - HB.MU[0]), HB.MB[1] + HB.SC * (y - HB.MU[1])];

// V3: arm skinning (body px). Weights ramp over the joints so the sleeve bends in a soft arc:
//   shoulder: the top of the sleeve stays on the torso's shoulder, full rotation ~40 px down the upper arm;
//   elbow: +-10 px around the elbow; wrist: the hand turns from just above the cuff end.
// fs < 1 compresses the forearm along its own axis (pointing a little toward the camera: foreshortening).
const unit = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
function skinArm(arm, P, x, y) {
  const u = unit(arm.S, arm.E), f = unit(arm.E, arm.Wr);
  const tS = (x - arm.S[0]) * u[0] + (y - arm.S[1]) * u[1];
  const tE = (x - arm.E[0]) * f[0] + (y - arm.E[1]) * f[1];
  const tW = (x - arm.Wr[0]) * f[0] + (y - arm.Wr[1]) * f[1];
  const wS = s01((tS - 8) / 34), wE = s01((tE + 10) / 20), wW = s01((tW + 3) / 10);
  let [X, Y] = rot(x, y, arm.Wr, arm.sgn * P.wr * wW);
  // EP v5: the forearm shortens, the HAND does not (it only moves with the wrist): the hand artwork is never squashed
  if (P.fs !== 1 && tE > 0) { const k = (P.fs - 1) * wE * Math.min(tE, arm.foreLen); X += f[0] * k; Y += f[1] * k; }
  [X, Y] = rot(X, Y, arm.E, arm.sgn * P.el * wE);
  [X, Y] = rot(X, Y, arm.S, arm.sgn * P.sh * wS);
  return [X, Y];
}
// the arm rides on the torso: its shoulder end takes the breathing lift of the shoulder point, and the whole-figure lean.
// EP v5 (held poses): the lift fades out down the upper arm (x0, y0 = the vertex before skinning), so the chest can
// breathe while the forearm and the hand stay exactly where the pose put them.
function armToBody(st, arm, X, Y, x0, y0) {
  const [sx, sy] = deformBody({ ...st, sway: 0 }, arm.S[0], arm.S[1]);
  const u = unit(arm.S, arm.E), w = 1 - s01(((x0 - arm.S[0]) * u[0] + (y0 - arm.S[1]) * u[1] - 6) / 50);
  return rot(X + (sx - arm.S[0]) * w, Y + (sy - arm.S[1]) * w, BODY.swayPivot, st.sway || 0);
}
// arm angles at time t. EP v5 (founder direction, held acting poses): the keyed pose and nothing else. No idle life:
// v1 to v4 added a slow elbow swing with the breath and a shoulder sway to every arm in every frame; both are gone, so
// between pose changes the angles are constant. During a pose change the hand trails the forearm a touch (0.2 of the
// elbow's change over the last 0.12 s); that term is exactly zero while a pose is held.
const ARM_REST = { sh: 0.0, el: 0.06, wr: 0.0, fs: 1.0 };   // relaxed: elbows softly bent, forearms a touch forward
function armKeys(s, side, k) { return s.arms && s.arms[side] && s.arms[side][k]; }
function armAt(s, side, t) {
  const ez = s.gestureEase === 'smooth' ? s01 : easeIO;   // EP v3: 'smooth' = smoothstep, peak speed 1.5x the mean (cubic: 3x)
  const v = k => { const keys = armKeys(s, side, k); return keys ? track(keys, t, ez) : 0; };
  const el = ARM_REST.el + v('el');
  const elPrev = ARM_REST.el + (armKeys(s, side, 'el') ? track(armKeys(s, side, 'el'), Math.max(s.start, t - 0.12), ez) : 0);
  return {
    sh: ARM_REST.sh + v('sh'),
    el,
    wr: ARM_REST.wr + v('wr') - 0.20 * (el - elPrev),
    fs: armKeys(s, side, 'fs') ? track(armKeys(s, side, 'fs'), t, ez) : ARM_REST.fs
  };
}
// ---------- EP v3 (fable-episode-v3): palm-up hand for his right arm (screen left, arm L) ----------
// v2 introduced a procedural 3D hand for this gesture; v3 rebuilds the hand (puppet/src/palm.js) and how it is attached:
//   - the hand sits at the CENTRE of the cuff opening (measured in tex-armL-3x.png: sleeve x 50..87 at the cuff, edge at
//     body y 410 inner / 413.6 outer), not at the arm's skinning pivot, which is 6 body px off-centre;
//   - its orientation is built like an arm: the forearm axis in 3D (screen direction of the skinned forearm + the tilt
//     toward the camera implied by the forearm's foreshortening), then SUPINATION about that axis (the wrist turn), then
//     a small wrist extension. So the hand can only do what a forearm can do: no flips, no scaling, no shear;
//   - fingers and thumb open on their own tracks, a little after the wrist turn (overlap), finger by finger;
//   - when the forearm points toward the camera the cuff is drawn as an opening (an ellipse: dark sleeve interior, the
//     far rim behind the wrist, the near rim over it) and the wrist comes out of it.
// 'on' = 0: painted hand only. on -> 1: the 3D hand, posed like the painted one (sup 0), is laid over it and the painted
// hand is then removed below its cuff edge; from there sup / open / ext animate.
const HAND_CUT = { x0: 72.7, y0: 410.0, slope: 1 / 5.1 };
const CUFF = { c: [68.6, 411.7], a: 18.2, p0: [51.5, 413.8], p1: [85.5, 409.6] };   // body px (arm texture space)
// EP v4 (fable-episode-v4): the MOTION above is unchanged (same tracks, same supination, same forearm maths). Changed for
// the hand's look and its hand-off from the painted hand:
//   - unit 38.6 at every frame (v3: 36.5 plus up to 7% perspective gain): one constant scale, and the size the fit below
//     found for the painted hand; the hold is the same size as v3's;
//   - rest pose, palm normal and wrist offset FITTED to the painted hand's silhouette by src/tools/fit-rest.mjs
//     (overlap of the two silhouettes 0.88; v3's rest pose scored 0.60), so the hand-off has no double edge to speak of;
//   - restGain / openGain: the 3D hand is graded to the painted hand's exposure at rest and kept in its range when open;
//   - open pose: fingers together and gently cupped (v3: splayed and nearly straight);
//   - key light from the upper left front, so the palm has a light side and a shadow side.
const HAND_UNIT = 38.6;          // body px per hand unit (hand breadth)
const HAND = {
  sup: 2.22,                     // rad of forearm rotation from the painted rest pose (palm to the thigh and back) to palm up
  light: [-0.12, 0.52, 0.84],    // key light on the hand (view space): front, above, a little from the left
  amb: [0.72, 0.65, 0.60], alb: [0.99, 0.69, 0.455],   // ambient share per channel; fully lit skin colour
  out: 0.08, outOpen: 0.17,      // hand units from the cuff opening's centre to the wrist crease: at rest, and when the forearm points at the camera
  restGain: [1.03, 1.02, 1.0],   // grade of the 3D hand at rest, so it meets the painted hand's exposure where the two overlap (painted 216,138,85)
  openGain: [1.03, 1.06, 1.06],  // grade once the wrist has turned: the cupped palm shades itself, this keeps it in the painted hand's range
  tiltK: 0.90,                   // how much of the foreshortening-implied forearm tilt the hand takes
  restN: [0.5054, 0.0, -0.8629], // palm normal of the painted hand at rest (view space): away from the viewer, toward the body
  rest: { curl: [0.313, 0.424, 0.480, 0.396], mcp: 0.227, spread: -0.06, thumb: { ab: 0.634, pal: 0.167, flex: 0.357 }, ext: 0.30, dev: 0.052 },
  open: { curl: [0.13, 0.17, 0.23, 0.32], mcp: 0.12, spread: -0.012, thumb: { ab: 0.50, pal: 0.38, flex: 0.32 }, ext: 0.14, dev: 0.05 }
};
const v3 = {
  norm: v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); },
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  // 3x3 matrices as column-major arrays of 9
  mul: (A, B) => { const o = new Array(9); for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) o[c * 3 + r] = A[r] * B[c * 3] + A[3 + r] * B[c * 3 + 1] + A[6 + r] * B[c * 3 + 2]; return o; },
  axisAngle: (k, a) => { const [x, y, z] = k, c = Math.cos(a), s = Math.sin(a), t = 1 - c;
    return [t * x * x + c, t * x * y + s * z, t * x * z - s * y, t * x * y - s * z, t * y * y + c, t * y * z + s * x, t * x * z + s * y, t * y * z - s * x, t * z * z + c]; }
};
function handTracks(st) {
  if (window.HAND_OVERRIDE) return { on: 1, sup: 0, open: 0, ext: 0, ...window.HAND_OVERRIDE };
  const h = st.shot.hand && st.shot.hand.L; if (!h) return null;
  const v = (k, dt = 0) => clamp(track(h[k], st.t - dt, k === 'on' ? easeIO : s01), -1, 1.5);
  // the fingers open one after another (index first), 20 ms apart: a small overlap that keeps the hand from moving as one block
  return { on: clamp(v('on'), 0, 1), sup: v('sup'), open: v('open'), openF: [0, 1, 2, 3].map(i => v('open', 0.02 * i)), ext: v('ext') };
}
const handOn = st => { const h = handTracks(st); return h ? h.on : 0; };
const palmAmount = st => { const h = handTracks(st); return h ? h.sup : 0; };          // reported per frame (meta.json)
const palmCut = st => s01((handOn(st) - 0.35) / 0.65);         // the painted hand goes once the 3D hand fully covers it
function armPointScreen(st, arm, x, y) {
  const [a, b] = skinArm(arm, st.arms[arm.side], x, y), [X, Y] = armToBody(st, arm, a, b, x, y), pl = st.shot.place;
  return camXY(st.cam, pl.x + pl.s * X, pl.y + pl.s * Y);
}
// everything the hand and the cuff opening need for this frame (screen px; view space is x right, y UP, z to the camera)
function handFrame(st, arm) {
  const h = handTracks(st); if (!h || h.on <= 0.001 || !st.shot.place) return null;
  if (window.HAND_CFG) { for (const [k, v] of Object.entries(window.HAND_CFG)) HAND[k] = (v && typeof v === 'object' && !Array.isArray(v)) ? { ...HAND[k], ...v } : v; window.HAND_CFG = null; }   // pose previews only
  const pl = st.shot.place, P = st.arms[arm.side];
  const c = armPointScreen(st, arm, CUFF.c[0], CUFF.c[1]), q0 = armPointScreen(st, arm, CUFF.p0[0], CUFF.p0[1]), q1 = armPointScreen(st, arm, CUFF.p1[0], CUFF.p1[1]);
  const el = armPointScreen(st, arm, arm.E[0], arm.E[1]), wr = armPointScreen(st, arm, arm.Wr[0], arm.Wr[1]);
  // forearm in 3D: its screen direction, tilted toward the camera by the angle its foreshortening implies
  const d = v3.norm([wr[0] - el[0], -(wr[1] - el[1]), 0]), tilt = Math.acos(clamp(P.fs, 0, 1)) * HAND.tiltK;
  const A = [d[0] * Math.cos(tilt), d[1] * Math.cos(tilt), Math.sin(tilt)], A0 = [0, -1, 0];
  const ax = v3.cross(A0, A), sl = Math.hypot(...ax);
  const S = sl < 1e-5 ? [1, 0, 0, 0, 1, 0, 0, 0, 1] : v3.axisAngle(ax.map(x => x / sl), Math.atan2(sl, v3.dot(A0, A)));
  // hand at rest relative to a forearm hanging straight down: fingers along the forearm, palm as the painted hand
  const Z0 = v3.norm(HAND.restN), Y0 = A0, X0 = v3.cross(Y0, Z0).map(x => -x);
  const k = h.open, mixv = (a, b, t = k) => a + (b - a) * t;
  const ext = mixv(HAND.rest.ext, HAND.open.ext, h.ext), dev = mixv(HAND.rest.dev, HAND.open.dev, h.ext);
  // local wrist: extension tilts the fingers toward the back of the hand (-Z), deviation swings them in the palm plane
  const loc = v3.mul(v3.axisAngle([1, 0, 0], -ext), v3.axisAngle([0, 0, 1], dev));
  const R = v3.mul(v3.mul(v3.mul(S, v3.axisAngle(A0, h.sup * HAND.sup)), [...X0, ...Y0, ...Z0]), loc);
  const of = h.openF || [k, k, k, k];
  const pose = {
    curl: HAND.rest.curl.map((x, i) => mixv(x, HAND.open.curl[i], of[i])), mcp: mixv(HAND.rest.mcp, HAND.open.mcp), spread: mixv(HAND.rest.spread, HAND.open.spread),
    thumb: { ab: mixv(HAND.rest.thumb.ab, HAND.open.thumb.ab), pal: mixv(HAND.rest.thumb.pal, HAND.open.thumb.pal), flex: mixv(HAND.rest.thumb.flex, HAND.open.thumb.flex) }
  };
  // cuff opening on screen: major axis along the skinned cuff edge, minor axis from the tilt
  const U = v3.norm([q1[0] - q0[0], q1[1] - q0[1], 0]).slice(0, 2), a = 0.5 * Math.hypot(q1[0] - q0[0], q1[1] - q0[1]);
  let V = [-U[1], U[0]]; if (V[0] * (wr[0] - el[0]) + V[1] * (wr[1] - el[1]) < 0) V = [-V[0], -V[1]];
  // the wrist crease sits just outside the cuff: the hand's origin is a little beyond the opening's centre, along the
  // forearm, and a little further out as the forearm reaches toward the camera (the sleeve rides up)
  const sc = (HAND.unit || HAND_UNIT) * pl.s * st.cam.z, outK = HAND.out + (HAND.outOpen - HAND.out) * s01(tilt / 0.7);
  const o = [c[0] + A[0] * outK * sc, c[1] - A[1] * outK * sc];
  const gk = 1 - s01(Math.max(0, h.sup) / 0.35), grade = HAND.restGain.map((g, i) => g + (HAND.openGain[i] - g) * (1 - gk));
  return { h, c, o, U, V, a, b: a * Math.sin(tilt) * 0.85, R, pose, s: sc, tilt, grade };
}
// pass 0: the whole hand, under the sleeve (the cuff's own edge overlaps the wrist);
// pass 1: only the part seen through the cuff opening, over the sleeve and the opening's dark interior
function drawHand(hf, pass) {
  if (!hf) return;
  if (pass === 1 && hf.b < 0.4) return;
  window.PALM.draw(gl, W, H, {
    x: hf.o[0], y: hf.o[1], s: hf.s, R: hf.R, pose: hf.pose, op: s01(hf.h.on / 0.5), light: HAND.light, amb: HAND.amb, alb: HAND.alb,
    clip: pass === 1 ? { c: hf.c, U: hf.U, V: hf.V, a: hf.a + 1.0, b: hf.b + 1.0 } : null
  }, hf.grade);
}
// the cuff as an opening: sleeve interior (dark toward the near rim, lighter on the far wall) with the fabric's edge as rim
const FS_CUFF = `#version 300 es
precision highp float; in vec2 vUV; out vec4 o; uniform float uOp; uniform vec2 uAB;
void main(){
  vec2 q = vUV * 2.0 - 1.0; float r = length(q);                   // unit ellipse
  float px = 1.0 / max(1.0, min(uAB.x, uAB.y));                   // about one screen px in ellipse units (minor axis)
  float a = 1.0 - smoothstep(1.0 - 1.5 * px, 1.0, r);
  float inner = 1.0 - smoothstep(0.88 - 1.5 * px, 0.88, r);       // inside the fabric's thickness
  vec3 rim = mix(vec3(0.60, 0.555, 0.53), vec3(0.72, 0.665, 0.63), smoothstep(-0.2, 1.0, q.y));
  vec3 inside = mix(vec3(0.17, 0.155, 0.16), vec3(0.44, 0.405, 0.39), smoothstep(-0.9, 0.95, q.y));
  inside *= mix(0.80, 1.0, smoothstep(0.0, 0.9, abs(q.x)));      // the wrist's own shadow in the middle
  o = vec4(mix(rim, inside, inner), 1.0) * a * uOp;
}`;
const P_CUFF = prog(VS, FS_CUFF);
function drawCuffOpening(hf) {
  if (!hf || hf.b < 0.4) return;
  const { c, U, V, a, b } = hf, pt = (u, v) => [c[0] + U[0] * u * a + V[0] * v * b, c[1] + U[1] * u * a + V[1] * v * b];
  quad(P_CUFF, null, [pt(-1, -1), pt(1, -1), pt(-1, 1), pt(1, 1)]);
  gl.uniform1f(P_CUFF.u.uOp, s01(hf.h.on / 0.5) * s01(hf.b / 2.5)); gl.uniform2f(P_CUFF.u.uAB, a, b);
  gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_INT, 0);
}

// ---------- state ----------
// v6: compared on whole frames. Shot times in the plan are rounded to 0.1 ms, so a shot that starts at frame f can have
// start = f / 30 + 0.00003; comparing seconds then gave frame f to the previous shot (one frame of the old pose after a cut)
function shotAt(t) { const f = Math.round(t * T.fps); for (const s of T.shots) if (f < Math.round(s.end * T.fps)) return s; return T.shots[T.shots.length - 1]; }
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
  if (s.kind === 'dom' || s.kind === 'plate') return { shot: s, t, mouth: m, cam: { z: track(s.camera.zoom, t), cx: track(s.camera.cx, t), cy: track(s.camera.cy, t) } };
  let rnd = 0;
  for (const dt of [-0.06, -0.03, 0, 0.03, 0.06]) { const k = mouthAt(Math.max(0, t + dt)); rnd += clamp(-k.wide, 0, 1) * Math.min(1, k.open * 2.5) / 5; }
  // design-system/poses/v1: shots of one held-camera run share one breathing clock (shot.breathFrom = the run's start), so
  // a pose cut with the same camera does not restart the breath (the chest would jump at the cut)
  const lb = t - (s.breathFrom !== undefined ? s.breathFrom : s.start);
  const breath = 0.5 - 0.5 * Math.cos(2 * Math.PI * (lb + 0.4) / 3.3) + 1.4 * track(s.breathExtra, t);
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
    // V2: slow weight shift (radians about the feet) + optional keyed lean per shot
    sway: track(s.lean, t),   // EP v5: the slow weight shift (0.15 degrees about the feet, 6.3 s) is gone: it moved the hands
    arms: window.ARM_OVERRIDE ? { L: { ...ARM_REST, ...window.ARM_OVERRIDE.L }, R: { ...ARM_REST, ...window.ARM_OVERRIDE.R } }   // V3: pose preview (tools/pose_preview.mjs)
                              : { L: armAt(s, 'L', t), R: armAt(s, 'R', t) },     // V3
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
  gl.uniform1f(u.uJawPx, rig.jawPx); gl.uniform1f(u.uUpMax, rig.upLiftMax); gl.uniform1f(u.uOpenPull, rig.openPull); gl.uniform1f(u.uAA, 0.5 / (pl.s * HB.SC * st.cam.z) * 1.6);   // V2: bust px per screen px
}
// V2: one layer of the A body: sel = [1,0] UNDER, [0,1] FRONT
function drawBody(st, sel) {
  const ms = BODY.mesh, pl = st.shot.place;
  if (!BODY.posDone) {
    for (let k = 0; k < ms.src.length; k += 2) {
      const [X, Y] = deformBody(st, ms.src[k], ms.src[k + 1]);
      const c = camXY(st.cam, pl.x + pl.s * X, pl.y + pl.s * Y); ms.pos[k] = c[0]; ms.pos[k + 1] = c[1];
    }
    BODY.posDone = true;
  }
  gl.useProgram(P_BODY.p); bindGeom(ms.pos, ms.uv, ms.idx);
  const u = P_BODY.u;
  gl.uniform2f(u.uRes, W, H);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, TEX.body.t); gl.uniform1i(u.uTex, 0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, TEX.bodyMasks.t); gl.uniform1i(u.uMask, 1);
  gl.uniform2f(u.uSel, sel[0], sel[1]); gl.uniform2f(u.uSrc, HB.size[0], HB.size[1]); gl.uniform4f(u.uCut, 0, 0, 0, 0);
  // same grade and rim as the head; the rim offset is the head's 2.2 bust px expressed in body px
  gl.uniform3f(u.uGrade, 1.0, 0.99, 0.975); gl.uniform3f(u.uRimCol, 0.62, 0.50, 0.30); gl.uniform1f(u.uRim, 0.35);
  gl.uniform2f(u.uLightDir, 1.0, -0.2); gl.uniform1f(u.uRimOff, 2.2 * HB.SC);
  gl.drawElements(gl.TRIANGLES, ms.idx.length, gl.UNSIGNED_INT, 0);
  gl.activeTexture(gl.TEXTURE0);
}
// V3: arm mesh positions on screen for the current state
function armScreen(st, arm) {
  const ms = arm.mesh, pl = st.shot.place, P = st.arms[arm.side];
  for (let k = 0; k < ms.src.length; k += 2) {
    const [x1, y1] = skinArm(arm, P, ms.src[k], ms.src[k + 1]);
    const [X, Y] = armToBody(st, arm, x1, y1, ms.src[k], ms.src[k + 1]);
    const c = camXY(st.cam, pl.x + pl.s * X, pl.y + pl.s * Y); ms.pos[k] = c[0]; ms.pos[k + 1] = c[1];
  }
}
function drawArm(st, arm) {
  const ms = arm.mesh; gl.useProgram(P_BODY.p); bindGeom(ms.pos, ms.uv, ms.idx);
  const u = P_BODY.u;
  gl.uniform4f(u.uCut, HAND_CUT.x0, HAND_CUT.y0, HAND_CUT.slope, arm.side === 'L' ? palmCut(st) : 0);   // EP v2
  gl.uniform2f(u.uRes, W, H);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, TEX['arm' + arm.side].t); gl.uniform1i(u.uTex, 0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, TEX.white.t); gl.uniform1i(u.uMask, 1);
  gl.uniform2f(u.uSel, 1, 0); gl.uniform2f(u.uSrc, HB.size[0], HB.size[1]);
  // same grade as the body; NO added rim: the shader samples the rim in texture space, so on a turned forearm it would
  // light the wrong edge (a white halo). A's own sleeve keeps the rim baked into its pixels.
  gl.uniform3f(u.uGrade, 1.0, 0.99, 0.975); gl.uniform3f(u.uRimCol, 0.62, 0.50, 0.30); gl.uniform1f(u.uRim, 0.0);
  gl.uniform2f(u.uLightDir, 1.0, -0.2); gl.uniform1f(u.uRimOff, 2.2 * HB.SC);
  gl.drawElements(gl.TRIANGLES, ms.idx.length, gl.UNSIGNED_INT, 0);
  gl.activeTexture(gl.TEXTURE0);
}
// soft contact shadow of a raised forearm on the torso (only where the torso is: stencil), offset down-left (key light
// from the upper right, as in the art). Zero at rest: the art already has its own shading there.
function drawArmShadow(st, arm) {
  const P = st.arms[arm.side], op = 0.26 * s01((Math.abs(P.el - ARM_REST.el) - 0.12) / 0.5);
  if (op < 0.005) return;
  const ms = arm.mesh, pl = st.shot.place, dx = -2.5 * pl.s * st.cam.z, dy = 4.5 * pl.s * st.cam.z;
  const pos = new Float32Array(ms.pos.length);
  for (let k = 0; k < pos.length; k += 2) { pos[k] = ms.pos[k] + dx; pos[k + 1] = ms.pos[k + 1] + dy; }
  gl.useProgram(P_SHADOW.p); bindGeom(pos, ms.uv, ms.idx);
  gl.uniform2f(P_SHADOW.u.uRes, W, H); gl.uniform1f(P_SHADOW.u.uOp, op);
  gl.uniform4f(P_SHADOW.u.uCut, HAND_CUT.x0, HAND_CUT.y0, HAND_CUT.slope, arm.side === 'L' ? palmCut(st) : 0); gl.uniform2f(P_SHADOW.u.uSrc, HB.size[0], HB.size[1]);   // EP v2
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, TEX['arm' + arm.side].t); gl.uniform1i(P_SHADOW.u.uTex, 0);
  gl.drawElements(gl.TRIANGLES, ms.idx.length, gl.UNSIGNED_INT, 0);
}
function drawArms(st) {
  for (const a of Object.values(ARMS)) armScreen(st, a);
  // stencil = 1 where the torso is opaque (same mesh positions as the body layers just drawn)
  gl.enable(gl.STENCIL_TEST); gl.clearStencil(0); gl.clear(gl.STENCIL_BUFFER_BIT);
  gl.stencilFunc(gl.ALWAYS, 1, 0xff); gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE); gl.colorMask(false, false, false, false);
  gl.useProgram(P_STENCIL.p); bindGeom(BODY.mesh.pos, BODY.mesh.uv, BODY.mesh.idx); gl.uniform2f(P_STENCIL.u.uRes, W, H);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, TEX.body.t); gl.uniform1i(P_STENCIL.u.uTex, 0);
  gl.drawElements(gl.TRIANGLES, BODY.mesh.idx.length, gl.UNSIGNED_INT, 0);
  gl.colorMask(true, true, true, true); gl.stencilFunc(gl.EQUAL, 1, 0xff); gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP);
  for (const a of Object.values(ARMS)) drawArmShadow(st, a);
  gl.disable(gl.STENCIL_TEST);
  drawArm(st, ARMS.R);
  const hf = handFrame(st, ARMS.L);   // EP v3: the 3D hand under the sleeve, then the cuff opening and the wrist seen through it
  drawHand(hf, 0);
  drawArm(st, ARMS.L);
  drawCuffOpening(hf);
  drawHand(hf, 1);
}
function drawCharacter(st) {
  BODY.posDone = false;
  drawBody(st, [1, 0]);                                   // V2: body UNDER
  const rig = RIG, ms = rig.mesh, pl = st.shot.place;
  const stH = { ...st, breath: 0 };                       // V2: breathing comes from the body below the head
  for (let k = 0; k < ms.src.length; k += 2) {
    const [X0, Y0] = deform(rig, stH, ms.src[k], ms.src[k + 1]);
    const [bx, by] = bustToBody(X0, Y0);
    const [X, Y] = deformBody(st, bx, by);
    const c = camXY(st.cam, pl.x + pl.s * X, pl.y + pl.s * Y); ms.pos[k] = c[0]; ms.pos[k + 1] = c[1];
  }
  gl.useProgram(P_CHAR.p); bindGeom(ms.pos, ms.uv, ms.idx);
  const u = P_CHAR.u;
  gl.uniform2f(u.uRes, W, H); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, TEX.bust.t); gl.uniform1i(u.uTex, 0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, TEX.headMask.t); gl.uniform1i(u.uHeadMask, 1); gl.activeTexture(gl.TEXTURE0);
  gl.uniform2f(u.uSrc, rig.lm.size[0], rig.lm.size[1]);
  setFace(rig, st, pl);
  gl.uniform3f(u.uGrade, 1.0, 0.99, 0.975); gl.uniform3f(u.uRimCol, 0.62, 0.50, 0.30); gl.uniform1f(u.uRim, 0.35); gl.uniform2f(u.uLightDir, 1.0, -0.2);
  gl.drawElements(gl.TRIANGLES, ms.idx.length, gl.UNSIGNED_INT, 0);
  drawBody(st, [0, 1]);                                   // V2: body FRONT (hood, straps, backpack over the v4 neck)
  drawArms(st);                                           // V3: both arms over the torso
}

function renderAt(t) {
  const st = stateAt(t);
  gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  // E01: 'dom' shots are full-frame HTML inserts (the GL canvas is hidden under them); 'plate' shots have no character
  if (st.shot.kind !== 'dom') {
    drawBackground(st);
    for (const g of st.shot.glows || []) { gl.blendFunc(gl.ONE, gl.ONE); drawGlow(st, ...g); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); }
    if (st.shot.shadow) {   // V2: contact shadow under the feet (normal blend, black, soft ellipse), only seen in wide framings
      const [x, y, rx, ry, op] = st.shot.shadow, pl = st.shot.place;
      const X = pl.x + pl.s * x, Y = pl.y + pl.s * y, RX = pl.s * rx, RY = pl.s * ry;
      quad(P_GLOW, null, [[X - RX, Y - RY], [X + RX, Y - RY], [X - RX, Y + RY], [X + RX, Y + RY]].map(([a, b]) => camXY(st.cam, a, b)));
      gl.uniform1f(P_GLOW.u.uOp, op); gl.uniform3f(P_GLOW.u.uCol, 0, 0, 0); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_INT, 0);
    }
    if (st.shot.kind !== 'plate') drawCharacter(st);
  }
  gl.finish();
  if (window.UI) window.UI.update(t, st);
  return st;
}

// design-system/poses/v1: figure data only where a figure is drawn (st.arms), not on plate shots. The camera of every frame, for the camera-invariance checks (preset name, zoom and centre, the
// figure's placement and the background plate with its drift offset at this time)
const camMeta = st => { const b = st.shot.bg, pl = st.shot.place, r = v => +(+v).toFixed(4);
  return { preset: st.shot.cameraPreset || null, z: r(st.cam.z), cx: r(st.cam.cx), cy: r(st.cam.cy),
           place: pl ? { x: r(pl.x), y: r(pl.y), s: r(pl.s) } : null,
           bg: b ? { tex: b.tex, x: r(b.x + (st.t - st.shot.start) * (b.drift || 0)), y: r(b.y), scale: r(b.scale) } : null }; };
window.renderFrame = i => { const st = renderAt(i / T.fps); return { t: +st.t.toFixed(3), shot: st.shot.name, pose: st.shot.pose || null,
  poseId: (st.arms && window.poseIdAt) ? window.poseIdAt(st) : null, camera: camMeta(st), posePts: (st.arms && window.posePointsBody) ? window.posePointsBody(st) : null, head: st.yaw === undefined ? null : { yaw: +st.yaw.toFixed(4), pitch: +st.pitch.toFixed(4), roll: +st.roll.toFixed(4) }, poseArms: (st.arms && window.poseAt) ? window.poseAt(st) : null, ride: (st.arms && window.poseAt) ? Object.fromEntries(['L', 'R'].map(k => [k, !!window.poseAt(st)[k].ride])) : null, breath: st.breath === undefined ? null : +st.breath.toFixed(4), palm: st.arms ? +palmAmount(st).toFixed(3) : 0, open: +st.mouth.open.toFixed(3), press: +st.mouth.press.toFixed(3), mouthSmile: st.mouthSmile === undefined ? null : +st.mouthSmile.toFixed(3), arms: st.arms ? Object.fromEntries(Object.entries(st.arms).map(([k, v]) => [k, { sh: +v.sh.toFixed(3), el: +v.el.toFixed(3), wr: +v.wr.toFixed(3), fs: +v.fs.toFixed(3) }])) : null, hands: st.arms ? window.handBoxesAt(st.t) : null, handsBody: st.arms ? window.handPointsBody(st) : null, hand3d: window.hand3dAt(st), ui: window.UI ? window.UI.state : null }; };
// EP v3: the 3D hand's state for the checks: tracks, orientation matrix (columns = local X, Y fingers, Z palm normal in
// view space; the thumb is at local -X), forearm tilt, wrist position and scale on screen
window.hand3dAt = st => {
  if (!st.arms) return null;
  const hf = handFrame(st, ARMS.L); if (!hf) return null;
  const r = v => +v.toFixed(5);
  return { on: r(hf.h.on), sup: r(hf.h.sup), open: r(hf.h.open), ext: r(hf.h.ext), tiltDeg: r(hf.tilt * 180 / Math.PI), R: hf.R.map(r),
           wrist: hf.o.map(v => +v.toFixed(2)), unitPx: +hf.s.toFixed(3), cuffB: +hf.b.toFixed(2), paintedHandCut: r(palmCut(st)) };
};
// EP v5: where each hand is in BODY px (wrist and fingertip landmarks after the arm pose, the breathing and the lean, before
// shot placement and camera) and the raw arm angles: the checks use these to prove the hands hold still between pose changes
window.handPointsBody = st => Object.fromEntries(Object.values(ARMS).map(arm => {
  const P = st.arms[arm.side], pt = q => { const [a, b] = skinArm(arm, P, q[0], q[1]); return armToBody(st, arm, a, b, q[0], q[1]).map(v => +v.toFixed(4)); };
  return [arm.side, { wrist: pt(arm.Wr), tip: pt(arm.tip), sh: +P.sh.toFixed(6), el: +P.el.toFixed(6), wr: +P.wr.toFixed(6), fs: +P.fs.toFixed(6) }];
}));
// V3: live hand boxes on screen (for the layout audit and the checks): every hand texel corner, skinned and placed
window.handBoxesAt = t => {
  const st = stateAt(t); if (!st.shot.place || !st.arms) return [];   // design-system v1: a plate shot may have a placement (held camera preset) but no figure
  const pl = st.shot.place;
  return Object.values(ARMS).map(arm => {
    const [x0, y0, x1, y1] = arm.hand; let bx = [1e9, -1e9, 1e9, -1e9];
    for (let y = y0; y <= y1; y += 3) for (let x = x0; x <= x1; x += 3) {
      const [a, b] = skinArm(arm, st.arms[arm.side], x, y), [X, Y] = armToBody(st, arm, a, b, x, y);
      const [sx, sy] = camXY(st.cam, pl.x + pl.s * X, pl.y + pl.s * Y);
      bx = [Math.min(bx[0], sx), Math.max(bx[1], sx), Math.min(bx[2], sy), Math.max(bx[3], sy)];
    }
    return { side: arm.side, x0: Math.round(bx[0]), x1: Math.round(bx[1]), y0: Math.round(bx[2]), y1: Math.round(bx[3]) };
  });
};
window.frameCount = Math.round(T.duration * T.fps);
window.ready = (async () => {
  // E01: fonts come from tokens.css (@font-face); wait for them so text metrics are final before frame 0
  await Promise.all(['800 50px "Bricolage Grotesque"', '600 46px "Bricolage Grotesque"', '700 50px "Plus Jakarta Sans"', '800 34px "Plus Jakarta Sans"'].map(f => document.fonts.load(f)));
  await document.fonts.ready;
  TEX.bust = await loadTex(RIG.tex);
  TEX.body = await loadTex(BODY.tex); TEX.bodyMasks = await loadTex(BODY.masks); TEX.headMask = await loadTex(BODY.headMask);   // V2
  for (const a of Object.values(ARMS)) TEX['arm' + a.side] = await loadTex(a.tex);   // V3
  TEX.white = await loadTex(CA + 'white.png');
  for (const [k, url] of Object.entries(T.textures)) TEX[k] = await loadTex(url);
  if (window.UI) await window.UI.init();
  buildGrid(RIG); buildGrid(BODY);   // V2
  for (const a of Object.values(ARMS)) buildArmGrid(a);   // V3
  const q = new URLSearchParams(location.search);
  if (q.has('t')) renderAt(parseFloat(q.get('t')));
  else if (!q.has('static')) {
    // live preview: plays the voice too (click once if the browser blocks autoplay)
    const au = new Audio('../work/mix.wav'); let t0 = null;
    const go = () => { au.currentTime = 0; au.play().catch(() => {}); t0 = performance.now(); };
    document.addEventListener('click', go); go();
    const loop = () => { const t = ((performance.now() - t0) / 1000) % T.duration; renderAt(t); requestAnimationFrame(loop); }; loop();
  }
  return true;
})();
