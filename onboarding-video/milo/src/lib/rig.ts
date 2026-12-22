/**
 * Tomo's rig as pure math (no three.js), so poses can be solved and TESTED without rendering.
 *
 * It mirrors the group hierarchy in src/scene/Castaway.tsx exactly (same pivots, same Euler XYZ order as three.js):
 *   body group (pos, rotation [rotX, rotY, 0])
 *     upper body: pivot UPPER_PIVOT, rotation [bend, 0, 0]  (tee, neck, head, arms)
 *       arm (side s): shoulder SHOULDER(s), rotation armRot
 *         wrist: WRIST, rotation wrist  → hand points GRIP / PINCH / PALM
 *     leg (side s): pivot LEG_PIVOT(s), rotation [legRot, 0, 0] → sock toe TOE(s)
 *
 * Coordinates are camp-relative metres (x east, y up, z south; ground at y = 0 inside the flat home pad).
 */
export type V3 = [number, number, number];
export type M3 = [number, number, number, number, number, number, number, number, number];
export type Side = -1 | 1;

export const UPPER_PIVOT: V3 = [0, 0.64, 0];
export const SHOULDER = (s: Side): V3 => [s * 0.18, 1.05, 0];
export const WRIST: V3 = [0, -0.42, 0];
export const LEG_PIVOT = (s: Side): V3 => [s * 0.08, 0.6, 0];
/** Front of the sock (toe end of the foot), in body space with the leg straight. */
export const TOE = (s: Side): V3 => [s * 0.08, 0.075, 0.15];
/** Hip drop when sitting on the ground with straight legs (pivot 0.6 → 0.07 above the ground). */
export const SIT_DROP = 0.53;

/**
 * Points in the hand frame (origin at the wrist; fingers along -y, palm facing -s·x, thumb side +z).
 * GRIP: the axis through a closed grip, where a handle sits. PINCH: where thumb and index tips meet.
 */
export const HAND_POINTS = {
  grip: (s: Side): V3 => [-s * 0.034, -0.062, 0],
  pinch: (s: Side): V3 => [-s * 0.038, -0.096, 0.024],
  palm: (s: Side): V3 => [-s * 0.02, -0.045, 0],
  /** the wrist joint itself (revision 02: arms are solved to the wrist, then the hand is oriented onto a surface) */
  wrist: (_s: Side): V3 => [0, 0, 0],
};
/** Radius of a stick held in the grip (fingers wrap it at HAND_SHAPES.grip). */
export const GRIP_RADIUS = 0.016;

export interface RigPose {
  /** feet position, camp-relative */
  pos: V3;
  rotX: number;
  rotY: number;
  /**
   * (Day 3, Part 3) pitch about the body's OWN left-right axis, applied after the heading (rotX is about the world x
   * axis, so it only tips him forward/back when he faces ±z). - = back. Lying back under the lean-to roof. Default 0.
   */
  pitch?: number;
  /** upper-body forward bend at the hips (radians, + = forward) */
  bend: number;
  legs: { l: number; r: number };
  armPose: { l: V3; r: V3 };
  wrist: { l: V3; r: V3 };
}

// ---- small matrix kit -------------------------------------------------------------------------------------------
const rx = (a: number): M3 => [1, 0, 0, 0, Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a)];
const ry = (a: number): M3 => [Math.cos(a), 0, Math.sin(a), 0, 1, 0, -Math.sin(a), 0, Math.cos(a)];
const rz = (a: number): M3 => [Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a), 0, 0, 0, 1];
export function mul(a: M3, b: M3): M3 {
  const o = new Array(9).fill(0) as M3;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) o[i * 3 + j] += a[i * 3 + k] * b[k * 3 + j];
  return o;
}
export const apply = (m: M3, v: V3): V3 => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
export const transpose = (m: M3): M3 => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]];
/** three.js Euler "XYZ": R = Rx · Ry · Rz */
export const euler = (e: V3): M3 => mul(mul(rx(e[0]), ry(e[1])), rz(e[2]));
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const scale = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const key = (s: Side) => (s < 0 ? "l" : "r") as "l" | "r";

const bodyM = (p: RigPose) => (p.pitch ? mul(euler([p.rotX, p.rotY, 0]), rx(p.pitch)) : euler([p.rotX, p.rotY, 0]));
/** World rotation of the whole body: Rx(rotX) · Ry(rotY) · Rx(pitch) (src/Episode.tsx nests the pitch group inside). */
export const bodyMatrix = bodyM;
/** A point in Tomo's upper-body space (bent at the hips) in camp-relative world space. */
export function upperToWorld(p: RigPose, local: V3): V3 {
  return add(p.pos, apply(bodyM(p), add(UPPER_PIVOT, apply(rx(p.bend), sub(local, UPPER_PIVOT)))));
}
/** A point in Tomo's body space (relative to his feet) in camp-relative world space. */
export function bodyToWorldPoint(p: RigPose, local: V3): V3 {
  return add(p.pos, apply(bodyM(p), local));
}

/** World rotation of the upper body (body × bend). */
function upperM(p: RigPose) {
  return mul(bodyM(p), rx(p.bend));
}

/** World position of the shoulder joint. */
export function shoulderWorld(p: RigPose, s: Side): V3 {
  const local = add(UPPER_PIVOT, apply(rx(p.bend), sub(SHOULDER(s), UPPER_PIVOT)));
  return add(p.pos, apply(bodyM(p), local));
}

/** World rotation of the hand frame. */
export function handBasis(p: RigPose, s: Side): M3 {
  return mul(mul(upperM(p), euler(p.armPose[key(s)])), euler(p.wrist[key(s)]));
}

/** World position of a hand point (grip / pinch / palm). */
export function handPoint(p: RigPose, s: Side, which: keyof typeof HAND_POINTS): V3 {
  const arm = euler(p.armPose[key(s)]);
  const inArm = add(WRIST, apply(euler(p.wrist[key(s)]), HAND_POINTS[which](s)));
  const inUpper = add(sub(SHOULDER(s), UPPER_PIVOT), apply(arm, inArm));
  const inBody = add(UPPER_PIVOT, apply(rx(p.bend), inUpper));
  return add(p.pos, apply(bodyM(p), inBody));
}

/** World position of the front of the sock on foot `s` (follows the leg rotation, e.g. when sitting). */
export function footPoint(p: RigPose, s: Side): V3 {
  const piv = LEG_PIVOT(s);
  const inBody = add(piv, apply(rx(p.legs[key(s)]), sub(TOE(s), piv)));
  return add(p.pos, apply(bodyM(p), inBody));
}

/** three.js Euler "XYZ" from a rotation matrix (same algorithm as Euler.setFromRotationMatrix). */
export function eulerFromMatrix(m: M3): V3 {
  const y = Math.asin(Math.max(-1, Math.min(1, m[2])));
  if (Math.abs(m[2]) < 0.9999999) return [Math.atan2(-m[5], m[8]), y, Math.atan2(-m[1], m[0])];
  return [Math.atan2(m[7], m[4]), y, 0];
}
const norm = (a: V3): V3 => scale(a, 1 / Math.max(len(a), 1e-9));
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/**
 * Wrist rotation that points the fingers along world direction `fingers` with the palm facing world direction `palm`
 * (palm is made perpendicular to the fingers), given the arm already posed in `p`.
 */
export function orientHand(p: RigPose, s: Side, fingers: V3, palm: V3): V3 {
  const f = norm(fingers);
  const pa = norm(sub(palm, scale(f, dot(palm, f))));
  // hand frame: fingers = -y, palm normal = -s·x, thumb side = +z
  const x = scale(pa, -s);
  const y = scale(f, -1);
  const z = cross(x, y);
  const H: M3 = [x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]];
  const UA = mul(upperM(p), euler(p.armPose[key(s)]));
  return eulerFromMatrix(mul(transpose(UA), H));
}

/** World direction of the body's forward (+z) and right (+x) axes. */
export function bodyAxes(p: RigPose) {
  const m = bodyM(p);
  return { forward: apply(m, [0, 0, 1]), right: apply(m, [1, 0, 0]), up: apply(m, [0, 1, 0]) };
}

/** Arm reach from the shoulder to a hand point, with the wrist straight (metres). */
export const REACH = { grip: 0.483, pinch: 0.517, palm: 0.466, wrist: 0.42 };

/**
 * Wrist position that puts the PALM point on `palmTarget` when the hand is oriented with orientHand(fingers, palm).
 * (palm point in the hand frame is [-s·0.02, -0.045, 0]: 0.02 toward the palm side, 0.045 along the fingers)
 */
export function wristFor(palmTarget: V3, s: Side, fingers: V3, palm: V3): V3 {
  const f = norm(fingers);
  const pa = norm(sub(palm, scale(f, dot(palm, f))));
  return sub(sub(palmTarget, scale(pa, 0.02)), scale(f, 0.045));
}

/**
 * Solve the arm (Euler x/z at the shoulder, y = 0) and, if the target is out of reach, the upper-body bend, so that
 * hand point `which` of side `s` lands on `target`. Deterministic damped Gauss-Newton; returns the pose with the
 * solved arm and bend plus the residual distance (0 when reached).
 */
export function reach(p: RigPose, s: Side, target: V3, which: keyof typeof HAND_POINTS, maxBend = 1.45): { pose: RigPose; residual: number } {
  const k = key(s);
  const solveArm = (pose: RigPose) => {
    let a: V3 = [...pose.armPose[k]] as V3;
    // initial guess: point the arm straight at the target
    const sh = shoulderWorld(pose, s);
    const local = apply(transpose(upperM(pose)), sub(target, sh));
    const d = scale(local, 1 / Math.max(len(local), 1e-6));
    a = [Math.atan2(-d[2], -d[1]), 0, Math.asin(Math.max(-1, Math.min(1, d[0])))];
    const err = (aa: V3) => sub(handPoint({ ...pose, armPose: { ...pose.armPose, [k]: aa } }, s, which), target);
    for (let it = 0; it < 30; it++) {
      const e = err(a);
      if (len(e) < 1e-5) break;
      const h = 1e-5;
      const ex = scale(sub(err([a[0] + h, 0, a[2]]), e), 1 / h);
      const ez = scale(sub(err([a[0], 0, a[2] + h]), e), 1 / h);
      // normal equations for 2 unknowns, damped
      const A = ex[0] * ex[0] + ex[1] * ex[1] + ex[2] * ex[2] + 1e-4;
      const B = ex[0] * ez[0] + ex[1] * ez[1] + ex[2] * ez[2];
      const C = ez[0] * ez[0] + ez[1] * ez[1] + ez[2] * ez[2] + 1e-4;
      const gx = ex[0] * e[0] + ex[1] * e[1] + ex[2] * e[2];
      const gz = ez[0] * e[0] + ez[1] * e[1] + ez[2] * e[2];
      const det = A * C - B * B;
      a = [a[0] - (C * gx - B * gz) / det, 0, a[2] - (A * gz - B * gx) / det];
    }
    const out = { ...pose, armPose: { ...pose.armPose, [k]: a } };
    return { pose: out, residual: len(err(a)) };
  };
  // Tomo's arms are straight (no elbow, the established design), so a hand point is always exactly REACH from the
  // shoulder: the bend must put the target at that distance. Scan from the current bend toward maxBend (forward, or
  // backward when maxBend < bend) for the first bend where it is; bisect; else take the closest. Wrist straightened.
  const straight: RigPose = { ...p, wrist: { ...p.wrist, [k]: [0, 0, 0] } };
  const f = (b: number) => len(sub(target, shoulderWorld({ ...straight, bend: b }, s))) - REACH[which];
  let bend = p.bend;
  let prevB = p.bend;
  let prevF = f(p.bend);
  let best = Math.abs(prevF);
  if (best > 1e-4 && maxBend !== p.bend) {
    const N = 64;
    for (let i = 1; i <= N; i++) {
      const b = p.bend + ((maxBend - p.bend) * i) / N;
      const fb = f(b);
      if (Math.abs(fb) < best) [best, bend] = [Math.abs(fb), b];
      if (Math.sign(fb) !== Math.sign(prevF)) {
        let [a, c, fa] = [prevB, b, prevF];
        for (let it = 0; it < 40; it++) {
          const m = (a + c) / 2;
          const fm = f(m);
          if (Math.sign(fm) === Math.sign(fa)) [a, fa] = [m, fm];
          else c = m;
        }
        bend = (a + c) / 2;
        break;
      }
      [prevB, prevF] = [b, fb];
    }
  }
  return solveArm({ ...straight, bend });
}
