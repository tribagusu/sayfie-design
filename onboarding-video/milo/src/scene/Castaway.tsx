import React, { useMemo } from "react";
import * as THREE from "three";
import { HAND_SHAPES, thumbRig, type HandName, type HandShape } from "../lib/hands";
import { LEG_PIVOT, SHOULDER, UPPER_PIVOT, WRIST } from "../lib/rig";

/**
 * The castaway — v2 design (12 Nov 2026).
 * Skinny 25-year-old who fell asleep in his clothes: plain white t-shirt, black
 * shorts, sandals, normal short black hair, no glasses, skin #fcb287. Slim face.
 *
 * The head is SMOOTH (mid-poly sphere, smooth shading) with a small nose and a
 * minimal 2D face texture — like a soft vinyl toy. Clothes stay slightly
 * faceted for the low-poly diorama feel.
 *
 * Faces +z. Feet at y = 0. ~1.72 units tall.
 */

export const CASTAWAY = {
  skin: "#fcb287",
  skinShade: "#e8956b",
  hair: "#16120f",
  hairFade: "#3a2b25",
  hairFadeLow: "#b67c5f",
  shirt: "#f4f1ea",
  shorts: "#1d1b22",
  slide: "#151418",
  sock: "#f3f3f0",
  ink: "#1d1412",
  mouth: "#5a2a26",
};

/**
 * Tomo is ALWAYS smiling (his trademark, an original toothy grin). Every
 * expression is a variation of that smile; only "surprised" and "scream"
 * break it, and those moments should be rare so they land.
 */
export type CastawayExpression =
  | "grin" // DEFAULT: big open toothy grin
  | "neutral" // calm closed-mouth smile
  | "happy" // huge grin, eyes squeezed shut ^ ^
  | "wink" // grin + wink
  | "nervous" // strained clenched-teeth grin + sweat drop (things are going wrong)
  | "worried" // alias of nervous (kept for older episode files)
  | "smirk" // lopsided cheeky smile
  | "determined" // confident grin, brows down
  | "sleepy" // drowsy little smile
  | "surprised" // shocked "O" (the smile breaks!)
  | "scream"; // "PLEASE HELP MEEE!!"

export const CASTAWAY_EXPRESSIONS: CastawayExpression[] = [
  "grin", "neutral", "happy", "wink", "nervous", "smirk", "determined", "sleepy", "surprised", "scream",
];

// ---------- face texture ----------------------------------------------------

const HEAD_R = 0.34;
const FACE_W = 1.7; // radians of azimuth the face texture covers
const FACE_H = 1.4; // radians of elevation
const TEX_W = 640;
const TEX_H = 528;
const EYE_AZ = 0.34;
const EYE_EL = -0.02;

const toCanvas = (az: number, el: number): [number, number] => [(az / FACE_W + 0.5) * TEX_W, (0.5 - el / FACE_H) * TEX_H];

const faceCache = new Map<string, THREE.CanvasTexture>();

export function castawayFace(exprIn: CastawayExpression, blink = false, talking = false): THREE.CanvasTexture {
  const expr: CastawayExpression = exprIn === "worried" ? "nervous" : exprIn;
  const key = `${expr}|${blink}|${talking}`;
  const hit = faceCache.get(key);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = TEX_W;
  c.height = TEX_H;
  const g = c.getContext("2d")!;
  g.lineCap = "round";
  g.lineJoin = "round";
  const ink = CASTAWAY.ink;
  const [lx, ly] = toCanvas(-EYE_AZ, EYE_EL);
  const [rx, ry] = toCanvas(EYE_AZ, EYE_EL);
  const [mx, my] = toCanvas(0, -0.3);
  const browY = toCanvas(0, 0.27)[1];

  // ---- brows: big, long, thick. tilt > 0 = inner ends down (determined), < 0 = inner up (worried)
  const B: Record<string, { tilt: number; lift: number }> = {
    grin: { tilt: -2, lift: -8 }, neutral: { tilt: 0, lift: -4 }, happy: { tilt: -3, lift: -12 },
    wink: { tilt: 0, lift: -8 }, nervous: { tilt: -12, lift: -6 }, smirk: { tilt: 0, lift: 0 },
    determined: { tilt: 9, lift: 4 }, sleepy: { tilt: 3, lift: 8 }, surprised: { tilt: 0, lift: -24 },
    scream: { tilt: -10, lift: -26 },
  };
  const b = B[expr];
  g.strokeStyle = ink;
  g.lineWidth = 22;
  const brow = (x: number, side: -1 | 1, tilt: number, lift: number) => {
    g.beginPath();
    g.moveTo(x - 44, browY + lift + tilt * side);
    g.quadraticCurveTo(x, browY + lift - 6, x + 44, browY + lift - tilt * side);
    g.stroke();
  };
  brow(lx, -1, b.tilt, b.lift);
  if (expr === "smirk") brow(rx, 1, -6, -18);
  else if (expr === "wink") brow(rx, 1, 4, 2);
  else brow(rx, 1, b.tilt, b.lift);

  // ---- eyes: big glossy ovals with a highlight; closed = happy arc
  const openEye = (x: number, y: number, s = 1) => {
    g.fillStyle = ink;
    g.beginPath();
    g.ellipse(x, y, 36 * s, 48 * s, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.arc(x + 12 * s, y - 17 * s, 12 * s, 0, Math.PI * 2);
    g.fill();
  };
  const closedHappy = (x: number, y: number) => {
    g.strokeStyle = ink;
    g.lineWidth = 13;
    g.beginPath();
    g.moveTo(x - 32, y + 10);
    g.quadraticCurveTo(x, y - 30, x + 32, y + 10);
    g.stroke();
  };
  const closedSleepy = (x: number, y: number) => {
    g.strokeStyle = ink;
    g.lineWidth = 12;
    g.beginPath();
    g.moveTo(x - 30, y);
    g.quadraticCurveTo(x, y + 16, x + 30, y);
    g.stroke();
  };
  const screamEye = (x: number, y: number, side: -1 | 1) => {
    g.strokeStyle = ink;
    g.lineWidth = 13;
    g.beginPath();
    g.moveTo(x - 26 * side, y - 22);
    g.lineTo(x + 8 * side, y);
    g.lineTo(x - 26 * side, y + 22);
    g.stroke();
  };
  if (expr === "happy") {
    closedHappy(lx, ly);
    closedHappy(rx, ry);
  } else if (expr === "scream") {
    screamEye(lx, ly, -1);
    screamEye(rx, ry, 1);
  } else if (blink || expr === "sleepy") {
    closedSleepy(lx, ly);
    closedSleepy(rx, ry);
  } else if (expr === "wink") {
    openEye(lx, ly);
    closedHappy(rx, ry);
  } else {
    const s = expr === "surprised" ? 1.2 : 1;
    openEye(lx, ly, s);
    openEye(rx, ry, s);
  }

  // ---- mouth (drawn around 0,0 then placed + scaled 1.5x)
  const mouthDark = CASTAWAY.mouth;
  const teeth = "#ffffff";
  const tongue = "#e5747a";
  g.save();
  g.translate(mx, my);
  g.scale(1.5, 1.5);
  g.strokeStyle = mouthDark;
  g.fillStyle = mouthDark;
  g.lineWidth = 6;

  /** Open toothy grin: flat-ish top lip, deep curved bottom, teeth on top, tongue below. */
  const grinShape = (w: number, depth: number, tilt = 0) => {
    // wide half-moon: corners curl up, deep rounded bottom
    const path = () => {
      g.beginPath();
      g.moveTo(-w, -12 - tilt);
      g.quadraticCurveTo(0, 2, w, -12 + tilt);
      g.bezierCurveTo(w * 1.05, depth * 1.4, -w * 1.05, depth * 1.4, -w, -12 - tilt);
      g.closePath();
    };
    path();
    g.fillStyle = mouthDark;
    g.fill();
    g.save();
    g.clip();
    g.fillStyle = teeth;
    g.fillRect(-w - 2, -20, w * 2 + 4, 20 + depth * 0.3);
    g.fillStyle = tongue;
    g.beginPath();
    g.ellipse(0, depth * 0.95, w * 0.5, depth * 0.3, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
    path();
    g.stroke();
  };
  const closedSmile = (w: number, curve: number, tilt = 0) => {
    g.lineWidth = 7;
    g.beginPath();
    g.moveTo(-w, -4 - tilt);
    g.quadraticCurveTo(0, curve, w, -4 + tilt);
    g.stroke();
  };

  if (talking && !["surprised", "scream", "nervous"].includes(expr)) {
    grinShape(56, 30); // mouth flap while speaking: a slightly smaller grin
  } else {
    switch (expr) {
      case "grin":
      case "wink":
        grinShape(64, 44);
        break;
      case "happy":
        grinShape(70, 52);
        break;
      case "determined":
        grinShape(56, 32);
        break;
      case "neutral":
        closedSmile(54, 26);
        break;
      case "smirk":
        closedSmile(46, 14, 16);
        break;
      case "sleepy":
        closedSmile(28, 12);
        break;
      case "nervous": {
        // clenched-teeth strained grin
        const w = 60;
        const h = talking ? 32 : 26;
        g.fillStyle = teeth;
        g.beginPath();
        g.roundRect(-w, -h / 2, w * 2, h, 9);
        g.fill();
        g.stroke();
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(-w + 4, 0);
        g.lineTo(w - 4, 0);
        for (let x = -w + 16; x < w - 8; x += 15) {
          g.moveTo(x, -h / 2 + 2);
          g.lineTo(x, h / 2 - 2);
        }
        g.stroke();
        break;
      }
      case "surprised":
        g.beginPath();
        g.ellipse(0, 4, talking ? 14 : 12, talking ? 20 : 16, 0, 0, Math.PI * 2);
        g.fill();
        break;
      case "scream": {
        g.beginPath();
        g.ellipse(0, 8, 30, 38, 0, 0, Math.PI * 2);
        g.fill();
        g.save();
        g.clip();
        g.fillStyle = teeth;
        g.fillRect(-32, -32, 64, 14);
        g.fillStyle = tongue;
        g.beginPath();
        g.ellipse(0, 36, 18, 12, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
        break;
      }
    }
  }
  g.restore();

  // ---- sweat drop when nervous
  if (expr === "nervous") {
    const [sx, sy] = toCanvas(0.6, 0.22);
    g.fillStyle = "#9fdcff";
    g.strokeStyle = "#3d8fc4";
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(sx, sy - 34);
    g.bezierCurveTo(sx + 22, sy - 2, sx + 18, sy + 22, sx, sy + 22);
    g.bezierCurveTo(sx - 18, sy + 22, sx - 22, sy - 2, sx, sy - 34);
    g.fill();
    g.stroke();
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.ellipse(sx - 6, sy + 4, 4, 8, 0.3, 0, Math.PI * 2);
    g.fill();
  }

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  faceCache.set(key, t);
  return t;
}

// ---------- materials --------------------------------------------------------

const skin = (flat = false) => <meshStandardMaterial color={CASTAWAY.skin} roughness={0.7} flatShading={flat} />;
const cloth = (color: string, flat = false) => <meshStandardMaterial color={color} roughness={0.9} flatShading={flat} />;

// ---------- head --------------------------------------------------------------

/**
 * Slide strap: one WIDE band that arches side-to-side over the top of the foot
 * (the instep), leaving the toes uncovered in front. Half-tube, axis along z.
 */
const SLIDE_STRAP = (() => {
  // thick half-ring (outer 0.054, inner 0.044), hugging the foot in the x/y plane, extruded 0.12 along z
  const s = new THREE.Shape();
  s.absarc(0, 0, 0.054, 0, Math.PI, false);
  s.lineTo(-0.044, 0);
  s.absarc(0, 0, 0.044, Math.PI, 0, true);
  s.lineTo(0.054, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.092, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2, curveSegments: 24 });
  g.translate(0, 0, -0.046);
  g.scale(1, 1.12, 1);
  return g;
})();

/** Slide sole: rounded (stadium-shaped) footbed, a bit thick. */
const SLIDE_SOLE = (() => {
  const w = 0.12;
  const l = 0.27;
  const r = 0.058;
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -l / 2);
  s.lineTo(w / 2 - r, -l / 2);
  s.quadraticCurveTo(w / 2, -l / 2, w / 2, -l / 2 + r);
  s.lineTo(w / 2, l / 2 - r);
  s.quadraticCurveTo(w / 2, l / 2, w / 2 - r, l / 2);
  s.lineTo(-w / 2 + r, l / 2);
  s.quadraticCurveTo(-w / 2, l / 2, -w / 2, l / 2 - r);
  s.lineTo(-w / 2, -l / 2 + r);
  s.quadraticCurveTo(-w / 2, -l / 2, -w / 2 + r, -l / 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.034, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 2, curveSegments: 10 });
  g.rotateX(-Math.PI / 2); // shape plane → ground plane, extrusion goes up
  g.translate(0, 0.006, 0);
  return g;
})();

/** Small shaped nose: bridge → tip → two wings, smooth-shaded. Origin sits on the face. */
const NOSE = (() => {
  const g = new THREE.BufferGeometry();
  const v = [
    [0, 0.05, -0.006], // 0 bridge
    [0, -0.014, 0.046], // 1 tip
    [-0.03, -0.032, 0.004], // 2 left wing
    [0.03, -0.032, 0.004], // 3 right wing
    [0, -0.038, 0.022], // 4 under the tip
    [0, -0.01, -0.022], // 5 back (hidden inside the head)
  ].flat();
  g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
  g.setIndex([0, 2, 1, 0, 1, 3, 2, 4, 1, 1, 4, 3, 0, 5, 2, 0, 3, 5, 2, 5, 4, 4, 5, 3]);
  g.computeVertexNormals();
  return g;
})();

/**
 * Short faded sides: a tight shell over the skull (the textured quiff on top is
 * built from separate lobes in <CastawayHead/>). Vertices below the hairline are
 * tucked inside the head.
 */
function hairShell() {
  const g = new THREE.SphereGeometry(HEAD_R, 110, 72);
  const p = g.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(p.count * 4); // rgba: alpha cuts the hairline smoothly
  const top = new THREE.Color(CASTAWAY.hair);
  const fade = new THREE.Color(CASTAWAY.hairFade);
  const fadeLow = new THREE.Color(CASTAWAY.hairFadeLow);
  const c = new THREE.Color();
  const v = new THREE.Vector3();
  const ss = (a: number, b: number, x: number) => {
    const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
    return t * t * (3 - 2 * t);
  };
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const yn = v.y / HEAD_R;
    const zn = v.z / HEAD_R;
    const az = Math.atan2(v.x, v.z); // 0 = front, ±π = back
    const t = (1 - Math.cos(az)) / 2; // 0 front → 1 back
    // hairline: high on the forehead, receding at the temples, low at the nape
    const temple = 0.1 * Math.exp(-Math.pow((Math.abs(az) - 0.62) / 0.22, 2));
    const hairline = 0.47 - 1.0 * Math.pow(t, 1.25) + temple;
    // alpha falls from 1 to 0 across the hairline; alphaTest cuts a clean edge
    const alpha = Math.min(Math.max((yn - hairline) / 0.16 + 0.5, 0), 1); // linear ramp → straight interpolated edge
    {
      // quiff: volume on top, rising toward the front; tight faded sides
      const topness = ss(0.3, 0.72, yn) * ss(hairline, hairline + 0.12, yn);
      const front = ss(-0.3, 0.7, zn);
      const ridges = 0.014 * Math.sin(az * 14 + yn * 6) * topness; // strand texture swept back
      const r = 1.008 + topness * (0.1 + 0.2 * front) + ridges;
      v.multiplyScalar(r);
      v.z += topness * front * 0.04 * HEAD_R; // quiff pushes forward…
      v.y += topness * (0.05 + front * 0.12) * HEAD_R; // …and up off the forehead
    }
    p.setXYZ(i, v.x, v.y, v.z);
    // fade: near-skin stubble low on the sides/back → dark → black on top
    const side = Math.max(ss(0.35, 0.9, Math.abs(Math.sin(az))), t);
    c.copy(fadeLow)
      .lerp(fade, ss(-0.25, 0.1 + 0.15 * side, yn))
      .lerp(top, ss(0.25 + 0.2 * side, 0.5 + 0.12 * side, yn));
    colors.set([c.r, c.g, c.b, alpha], i * 4);
  }
  g.setAttribute("color", new THREE.BufferAttribute(colors, 4));
  return g;
}

function deformHead(g: THREE.BufferGeometry) {
  const p = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const y = v.y / HEAD_R;
    // squarer jaw: widen the lower face, then flatten the bottom of the chin
    const lower = Math.min(Math.max((-0.05 - y) / 0.7, 0), 1);
    const jaw = 1 - 0.13 * Math.pow(lower, 1.1); // slim cheeks, narrowing toward the jaw
    const chin = 1;
    const yy = y < -0.74 ? -0.74 + (y + 0.74) * 0.4 : y;
    p.setXYZ(i, v.x * 0.84 * jaw * chin, yy * HEAD_R * 1.02, v.z * 0.92 * jaw * chin);
  }
  g.computeVertexNormals();
  return g;
}

export const CastawayHead: React.FC<{ expression: CastawayExpression; blink?: boolean; talking?: boolean }> = ({
  expression,
  blink = false,
  talking = false,
}) => {
  const geo = useMemo(() => {
    const head = deformHead(new THREE.SphereGeometry(HEAD_R, 28, 20));
    // face shell follows the same cheek/chin shape so the features sit on the skin
    const shell = deformHead(new THREE.SphereGeometry(HEAD_R * 1.012, 36, 28, Math.PI / 2 - FACE_W / 2, FACE_W, Math.PI / 2 - FACE_H / 2, FACE_H));
    // buzz cut: a cap shell, tilted back so the hairline sits high on the forehead
    const hair = deformHead(hairShell());
    return { head, shell, hair };
  }, []);
  const face = castawayFace(expression, blink, talking);
  return (
    <group>
      <mesh geometry={geo.head} castShadow>
        {skin()}
      </mesh>
      <mesh geometry={geo.shell}>
        <meshStandardMaterial map={face} transparent alphaTest={0.04} roughness={0.7} depthWrite={false} polygonOffset polygonOffsetFactor={-2} />
      </mesh>
      {/* hair: faded sides + quiff (vertex-coloured) */}
      <mesh geometry={geo.hair} castShadow>
        <meshStandardMaterial vertexColors alphaTest={0.5} roughness={0.8} />
      </mesh>
      {/* nose: small shaped wedge (bridge, tip, wings) */}
      <mesh geometry={NOSE} position={[0, -0.045, HEAD_R * 0.92 * 0.955]}>
        {skin()}
      </mesh>
      {/* ears */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * HEAD_R * 0.83, -0.02, -0.01]} scale={[0.42, 1, 0.75]}>
          <sphereGeometry args={[0.07, 12, 10]} />
          {skin()}
        </mesh>
      ))}
    </group>
  );
};

// ---------- fingered hands (Day 3 on) -------------------------------------------
//
// Stylised toy hands: a soft palm, four chunky two-joint fingers and a thumb, same skin as the arms. The hand frame
// matches src/lib/rig.ts: origin at the wrist, fingers along -y, palm facing -s·x (toward the body at rest), thumb
// on the +z side. Curls rotate each joint toward the palm. Shapes (fist, open, grip, pinch…) are src/lib/hands.ts.

const FINGER_Z = [0.024, 0.008, -0.008, -0.024];
const FINGER_LEN: [number, number][] = [[0.026, 0.022], [0.028, 0.024], [0.027, 0.023], [0.023, 0.02]];
const FINGER_R = 0.0095;

const Finger: React.FC<{ s: -1 | 1; z: number; len: [number, number]; curl: [number, number] }> = ({ s, z, len, curl }) => (
  <group position={[-s * 0.004, -0.066, z]} rotation={[0, 0, -s * curl[0]]}>
    <mesh position={[0, -len[0] / 2, 0]} castShadow>
      <capsuleGeometry args={[FINGER_R, len[0], 4, 8]} />
      {skin()}
    </mesh>
    <group position={[0, -len[0], 0]} rotation={[0, 0, -s * curl[1]]}>
      <mesh position={[0, -len[1] / 2, 0]} castShadow>
        <capsuleGeometry args={[FINGER_R * 0.94, len[1], 4, 8]} />
        {skin()}
      </mesh>
    </group>
  </group>
);

export const Hand: React.FC<{ side: -1 | 1; shape: HandShape }> = ({ side: s, shape }) => {
  const [t0, t1, t2] = shape.thumb;
  // thumb: tilts forward (out of the palm plane) as it opens, swings across the palm as it closes
  const thumb = thumbRig(s,shape);
  return (
    <group>
      {/* palm: soft, slightly flattened */}
      <mesh position={[0, -0.036, 0]} scale={[0.019, 0.04, 0.036]} castShadow>
        <sphereGeometry args={[1, 14, 10]} />
        {skin()}
      </mesh>
      {shape.fingers.map((c, i) => (
        <Finger key={i} s={s} z={FINGER_Z[i]} len={FINGER_LEN[i]} curl={c} />
      ))}
      <group position={thumb.root} rotation={thumb.rotation} scale={thumb.scale}>
        <mesh position={[0, -0.013, 0]} castShadow>
          <capsuleGeometry args={[0.0105, 0.026, 4, 8]} />
          {skin()}
        </mesh>
        <group position={[0, -0.026, 0]} rotation={[0, 0, -s * t1]}>
          <mesh position={[0, -0.01, 0]} castShadow>
            <capsuleGeometry args={[0.0098, 0.02, 4, 8]} />
            {skin()}
          </mesh>
          <group position={[0, -0.02, 0]} rotation={[0, 0, -s * t2]}>
            <mesh position={[0, -0.006, 0]} castShadow>
              <sphereGeometry args={[0.0096, 8, 6]} />
              {skin()}
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
};

type V3 = [number, number, number];
const shapeOf = (h: HandName | HandShape | undefined): HandShape => (h === undefined ? HAND_SHAPES.relaxed : typeof h === "string" ? HAND_SHAPES[h] : h);

// ---------- full body -----------------------------------------------------------

export const Castaway: React.FC<{
  expression?: CastawayExpression;
  blink?: boolean;
  talking?: boolean;
  position?: [number, number, number];
  rotationY?: number;
  /** arm pose: "idle" | "flail" (both up) */
  arms?: "idle" | "flail";
  /** explicit shoulder rotations (Euler XYZ) per arm; overrides `arms`. l = side -1, r = side +1 */
  armPose?: { l?: [number, number, number]; r?: [number, number, number] };
  /** Frame-derived walking swing; zero preserves the established design and pose. */
  walkSwing?: number;
  /**
   * Fingered hands (Day 3 on, episode `hands: "fingers"`). Default false keeps the approved mitten hands, so every
   * earlier episode, cover and brand render is unchanged.
   */
  fingers?: boolean;
  /** Finger shapes per hand (fingers only). */
  hands?: { l?: HandName | HandShape; r?: HandName | HandShape };
  /** Wrist rotations (Euler XYZ) per hand (fingers only). */
  wrist?: { l?: V3; r?: V3 };
  /** Forward bend of the upper body at the hips (radians); 0 = the established upright pose. */
  bend?: number;
  /** Leg rotation about the hip (radians, X); -π/2 = straight out in front (sitting). */
  legs?: { l?: number; r?: number };
  /** Bare foot (its sock taken off): skin instead of the white sock, still in its slide. */
  bareFoot?: { l?: boolean; r?: boolean };
  /** (Sayfie) extra arm length per side, so a straight arm can hold a phone out in front of his face. */
  reach?: { l?: number; r?: number };
}> = ({ expression = "grin", blink, talking, position = [0, 0, 0], rotationY = 0, arms = "idle", armPose, walkSwing = 0, fingers = false, hands, wrist, bend = 0, legs, bareFoot, reach }) => {
  const reachOf = (s: -1 | 1) => (s < 0 ? reach?.l : reach?.r) ?? 0;
  const shirt = useMemo(() => {
    // profile (radius, y) from hem up to the neck opening
    const pts = [
      [0.0, 0.62], [0.182, 0.615], [0.179, 0.66], [0.171, 0.75], [0.165, 0.85], [0.165, 0.97], [0.168, 1.03],
      [0.158, 1.065], [0.136, 1.088], [0.112, 1.096], [0.096, 1.092], [0.092, 1.08],
    ].map(([r, y]) => new THREE.Vector2(r, y));
    return new THREE.LatheGeometry(pts, 40);
  }, []);
  const armRot = (side: -1 | 1): [number, number, number] =>
    (side < 0 ? armPose?.l : armPose?.r) ?? (arms === "flail" ? [0, 0, side * 2.6] : [0.04, 0, side * 0.16]);
  // Pivot wrappers are only inserted when used, so the default scene graph is exactly the established one.
  const pivot = (p: V3, rot: number, key: string, children: React.ReactNode) =>
    rot === 0 ? (
      <React.Fragment key={key}>{children}</React.Fragment>
    ) : (
      <group key={key} position={p} rotation={[rot, 0, 0]}>
        <group position={[-p[0], -p[1], -p[2]]}>{children}</group>
      </group>
    );
  const legOf = (s: -1 | 1) => (s < 0 ? legs?.l : legs?.r) ?? 0;
  const bareOf = (s: -1 | 1) => (s < 0 ? bareFoot?.l : bareFoot?.r) ?? false;
  const feet = ([-1, 1] as const).map((s) =>
    pivot(LEG_PIVOT(s), legOf(s), `foot${s}`,
      <group position={[s * 0.08, Math.max(0,s * walkSwing) * 0.14, 0.03 + s * walkSwing * 0.4]} rotation={[0, s * 0.06, 0]}>
        {/* rounded, thick sole */}
        <mesh geometry={SLIDE_SOLE} castShadow>
          <meshStandardMaterial color={CASTAWAY.slide} roughness={0.7} />
        </mesh>
        {/* sock-covered foot (bare skin once that sock has been taken off) */}
        <mesh position={[0, 0.07, 0.018]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.75]} castShadow>
          <capsuleGeometry args={[0.044, 0.13, 6, 12]} />
          {bareOf(s) ? skin() : cloth(CASTAWAY.sock)}
        </mesh>
        {/* one wide strap over the instep; toes stay visible in front */}
        <mesh geometry={SLIDE_STRAP} position={[0, 0.04, 0.045]} castShadow>
          <meshStandardMaterial color={CASTAWAY.slide} roughness={0.55} />
        </mesh>
        {/* short sock cuff just above the ankle */}
        {bareOf(s) ? null : (
          <mesh position={[0, 0.105, -0.055]} castShadow>
            <cylinderGeometry args={[0.048, 0.062, 0.11, 20]} />
            {cloth(CASTAWAY.sock)}
          </mesh>
        )}
      </group>,
    ),
  );
  const legMeshes = ([-1, 1] as const).map((s) =>
    pivot(LEG_PIVOT(s), legOf(s), `leg${s}`,
      <mesh position={[s * 0.08, 0.3, -0.025 + s * walkSwing * 0.18]} rotation={[s * walkSwing,0,0]} castShadow>
        <capsuleGeometry args={[0.042, 0.42, 4, 10]} />
        {skin()}
      </mesh>,
    ),
  );
  const shortLegs = ([-1, 1] as const).map((s) =>
    pivot(LEG_PIVOT(s), legOf(s), `short${s}`,
      <mesh position={[s * 0.08, 0.54, 0]} rotation={[0, 0, s * 0.05]} scale={[1, 1, 0.9]} castShadow>
        <cylinderGeometry args={[0.082, 0.076, 0.2, 20]} />
        {cloth(CASTAWAY.shorts)}
      </mesh>,
    ),
  );
  const upper = (
    <>
      {/* --- plain white t-shirt: one smooth lathed piece, open at the neck --- */}
      <mesh geometry={shirt} scale={[1, 1, 0.78]} castShadow>
        {cloth(CASTAWAY.shirt)}
      </mesh>
      {/* --- neck (visible, no collar) --- */}
      <mesh position={[0, 1.13, 0]}>
        <cylinderGeometry args={[0.058, 0.068, 0.14, 20]} />
        {skin()}
      </mesh>
      {/* --- shoulders + skinny arms --- */}
      {([-1, 1] as const).map((s) => (
        <group key={s} position={SHOULDER(s)} rotation={armRot(s)}>
          {/* short sleeve */}
          <mesh position={[0, -0.07, 0]} castShadow>
            <cylinderGeometry args={[0.062, 0.06, 0.17, 20]} />
            {cloth(CASTAWAY.shirt)}
          </mesh>
          <mesh position={[0, -0.22 - reachOf(s) / 2, 0]} castShadow>
            <capsuleGeometry args={[0.036, 0.36 + reachOf(s), 4, 10]} />
            {skin()}
          </mesh>
          {fingers ? (
            <group position={[WRIST[0], WRIST[1] - reachOf(s), WRIST[2]]} rotation={(s < 0 ? wrist?.l : wrist?.r) ?? [0, 0, 0]}>
              <Hand side={s} shape={shapeOf(s < 0 ? hands?.l : hands?.r)} />
            </group>
          ) : (
            <mesh position={[0, -0.44, 0.005]} scale={[0.8, 1, 0.6]} castShadow>
              <sphereGeometry args={[0.05, 10, 8]} />
              {skin()}
            </mesh>
          )}
        </group>
      ))}
      {/* --- head --- */}
      <group position={[0, 1.425, 0]}>
        <CastawayHead expression={expression} blink={blink} talking={talking} />
      </group>
    </>
  );
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* --- black slides over short white socks --- */}
      {feet}
      {/* --- skinny legs --- */}
      {legMeshes}
      {/* knees hint */}
      {/* --- black shorts (same depth as the torso; the tee hangs over the waistband) --- */}
      <mesh position={[0, 0.64, 0]} scale={[1, 1, 0.78]} castShadow>
        <cylinderGeometry args={[0.158, 0.165, 0.12, 28]} />
        {cloth(CASTAWAY.shorts)}
      </mesh>
      {shortLegs}
      {pivot(UPPER_PIVOT, bend, "upper", upper)}
    </group>
  );
};
