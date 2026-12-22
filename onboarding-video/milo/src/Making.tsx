import React, { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Castaway } from "./scene/Castaway";
import { Effects, ComposerWarmup } from "./scene/Effects";
import { HAND_SHAPES, blendHand, type HandShape } from "./lib/hands";
import { SHOULDER, WRIST } from "./lib/rig";
import { ensureFonts, FONT_FAMILY } from "./lib/fonts";
import { Room } from "./scene/Room";

ensureFonts();

/**
 * Onboarding page 1, Making (design/onboarding-video/spec.md): 7 s, silent, looping, 3:4.
 * Milo from the side holds his phone out; the camera slides over his arm until the phone fills the frame; his thumb
 * taps Record; the script scrolls under the camera and his face in the preview talks along with it.
 */
export const MAKING = { width: 1080, height: 1440, fps: 30, frames: 210 };

const T = {
  moveStart: 40,
  moveEnd: 84,
  tap: 96,
  recStart: 100,
  pauseStart: 150,
  pauseEnd: 168,
  end: 210,
};

// ---- the phone, the hand and the arm ------------------------------------------------------------------------------
/** a toy-sized phone, about twice real, so it reads next to his big head from the side (the founder, 2026-12-09) */
const PHONE = { w: 0.135, h: 0.278, d: 0.015, r: 0.015 };
const SCREEN = { w: 0.125, h: 0.267 };
/** where the phone sits, and the point on his face it looks at */
const PHONE_AT = new THREE.Vector3(0.04, 1.45, 0.74);
const FACE_AT = new THREE.Vector3(0, 1.42, 0.25);
const PHONE_UP = new THREE.Vector3(0, 1, 0);

const phoneQuat = (() => {
  const m = new THREE.Matrix4().lookAt(FACE_AT, PHONE_AT, PHONE_UP);
  return new THREE.Quaternion().setFromRotationMatrix(m);
})();
/** the screen's normal, pointing at his face */
const SCREEN_N = new THREE.Vector3(0, 0, 1).applyQuaternion(phoneQuat);
const PHONE_X = new THREE.Vector3(1, 0, 0).applyQuaternion(phoneQuat);
const PHONE_Y = new THREE.Vector3(0, 1, 0).applyQuaternion(phoneQuat);
/** screen point in world space, (u, v) in -0.5..0.5 of the screen, on its surface */
const onScreen = (u: number, v: number) =>
  PHONE_AT.clone()
    .addScaledVector(PHONE_X, u * SCREEN.w)
    .addScaledVector(PHONE_Y, v * SCREEN.h)
    .addScaledVector(SCREEN_N, PHONE.d / 2 + 0.001);

const SIDE = 1 as const;
const SHOULDER_W = new THREE.Vector3(...SHOULDER(SIDE));
/** the wrist sits behind the phone, at its outer lower edge (outer = his left, the phone's -x seen from him) */
const WRIST_W = PHONE_AT.clone()
  .addScaledVector(PHONE_X, -PHONE.w * 0.56)
  .addScaledVector(PHONE_Y, -PHONE.h * 0.42)
  .addScaledVector(SCREEN_N, -0.03);
const ARM_DIR = WRIST_W.clone().sub(SHOULDER_W).normalize();
/** the extra arm length past the toy's own 0.42 to the wrist */
const REACH = WRIST_W.distanceTo(SHOULDER_W) + WRIST[1];
const ARM_Q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), ARM_DIR);
const ARM_E = new THREE.Euler().setFromQuaternion(ARM_Q, "XYZ");
/** hand frame (side +1): fingers along -y, palm facing -x, thumb side +z. Palm against the phone's back, fingers across it. */
const WRIST_E = (() => {
  const palm = SCREEN_N.clone();
  const fingers = PHONE_Y.clone().addScaledVector(PHONE_X, 1.1).normalize();
  fingers.addScaledVector(palm, -fingers.dot(palm)).normalize();
  const x = palm.clone().multiplyScalar(-1);
  const y = fingers.clone().multiplyScalar(-1);
  const z = new THREE.Vector3().crossVectors(x, y);
  const handQ = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  const local = ARM_Q.clone().invert().multiply(handQ);
  return new THREE.Euler().setFromQuaternion(local, "XYZ");
})();

/** fingers flat along the phone's back, the thumb along its outer edge */
const HOLD: HandShape = { fingers: [[0.12, 0.1], [0.12, 0.1], [0.14, 0.12], [0.16, 0.14]], thumb: [0.55, 0.35, 0.3] };
const PRESS: HandShape = { ...HOLD, thumb: [1.0, 0.6, 0.45] };

// ---- the script --------------------------------------------------------------------------------------------------
const SCRIPT = [
  "This is my first",
  "video in English.",
  "I feel a little",
  "nervous, and that",
  "is okay. I practise",
  "one sentence",
  "at a time.",
];
/** script scroll, in lines, at a frame: it moves while he speaks and holds through his pause */
const scrollAt = (f: number) => {
  const speakA = interpolate(f, [T.recStart + 6, T.pauseStart], [0, 1.7], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const speakB = interpolate(f, [T.pauseEnd, T.end], [0, 1.3], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return speakA + speakB;
};
const speaking = (f: number) => (f >= T.recStart + 6 && f < T.pauseStart) || (f >= T.pauseEnd && f < T.end - 4);
/** mouth flaps about 7 times a second while a word is spoken, with a short closed gap between words */
const mouthOpen = (f: number) => speaking(f) && f % 4 < 2 && f % 22 < 19;

// ---- the screen, drawn like the built Record screen ----------------------------------------------------------------
const CW = 620;
const CH = Math.round((CW * SCREEN.h) / SCREEN.w);

function drawScreen(g: CanvasRenderingContext2D, f: number) {
  g.clearRect(0, 0, CW, CH);
  const recording = f >= T.recStart;
  // the script's shade under the camera
  const shade = g.createLinearGradient(0, 0, 0, 700);
  shade.addColorStop(0, "rgba(10,8,6,0.78)");
  shade.addColorStop(0.75, "rgba(10,8,6,0.55)");
  shade.addColorStop(1, "rgba(10,8,6,0)");
  g.fillStyle = shade;
  g.fillRect(0, 0, CW, 700);
  // close
  g.fillStyle = "rgba(0,0,0,0.45)";
  g.beginPath();
  g.arc(62, 150, 32, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "white";
  g.lineWidth = 5;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(50, 138);
  g.lineTo(74, 162);
  g.moveTo(74, 138);
  g.lineTo(50, 162);
  g.stroke();
  // timer
  if (recording) {
    const secs = Math.floor((f - T.recStart) / 30) + 3;
    const label = `0:0${secs}`;
    g.font = `700 34px ${FONT_FAMILY}`;
    const tw = g.measureText(label).width;
    const pw = tw + 70;
    g.fillStyle = "#ff3b30";
    g.beginPath();
    g.roundRect(CW / 2 - pw / 2, 125, pw, 50, 25);
    g.fill();
    g.fillStyle = "white";
    g.beginPath();
    g.arc(CW / 2 - pw / 2 + 28, 150, 7, 0, Math.PI * 2);
    g.fill();
    g.textBaseline = "middle";
    g.fillText(label, CW / 2 - pw / 2 + 46, 151);
  }
  // script, right under the camera
  const lineH = 66;
  const top = 225;
  const scroll = scrollAt(f);
  g.save();
  g.beginPath();
  g.rect(0, top - 10, CW, 4 * lineH + 20);
  g.clip();
  g.font = `700 52px ${FONT_FAMILY}`;
  g.textBaseline = "top";
  SCRIPT.forEach((line, i) => {
    const y = top + (i - scroll) * lineH;
    const fade = interpolate(y, [top - lineH, top, top + 3 * lineH, top + 4 * lineH], [0, 1, 1, 0.25], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    g.fillStyle = `rgba(255,255,255,${fade})`;
    g.fillText(line, 56, y);
  });
  g.restore();
  // record button
  const cx = CW / 2;
  const cy = CH - 150;
  g.strokeStyle = "white";
  g.lineWidth = 9;
  g.beginPath();
  g.arc(cx, cy, 66, 0, Math.PI * 2);
  g.stroke();
  const morph = interpolate(f, [T.tap, T.recStart + 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const size = interpolate(morph, [0, 1], [104, 54]);
  const radius = interpolate(morph, [0, 1], [52, 12]);
  g.fillStyle = "#ff3b30";
  g.beginPath();
  g.roundRect(cx - size / 2, cy - size / 2, size, size, radius);
  g.fill();
  // touch ring for the tap
  const k = (f - (T.tap - 4)) / 16;
  if (k >= 0 && k <= 1) {
    g.strokeStyle = `rgba(255,255,255,${0.9 * (1 - k)})`;
    g.lineWidth = 8;
    g.beginPath();
    g.arc(cx, cy, 70 + 60 * Easing.out(Easing.quad)(k), 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = `rgba(255,255,255,${0.35 * (1 - k)})`;
    g.beginPath();
    g.arc(cx, cy, 70, 0, Math.PI * 2);
    g.fill();
  }
}

// ---- the camera path ---------------------------------------------------------------------------------------------
const SIDE_CAM = { pos: new THREE.Vector3(2.2, 1.52, 2.0), look: new THREE.Vector3(0.06, 1.32, 0.4), fov: 32 };
const CLOSE_CAM = {
  pos: new THREE.Vector3(-0.1, 1.52, 0.4),
  look: PHONE_AT.clone().add(new THREE.Vector3(0.004, -0.016, 0)),
  fov: 56,
};

function cameraAt(f: number) {
  const k = interpolate(f, [T.moveStart, T.moveEnd], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const drift = interpolate(f, [0, T.moveStart], [0, 1], { extrapolateRight: "clamp" });
  const sidePos = SIDE_CAM.pos.clone().add(new THREE.Vector3(-0.08 * drift, 0, -0.06 * drift));
  // a curve up over his head and down past his ear to the front of his face, clear of his arm and of the phone
  const c1 = new THREE.Vector3(1.2, 2.25, 1.0);
  const c2 = new THREE.Vector3(-0.45, 1.85, 0.25);
  const u = 1 - k;
  const pos = sidePos
    .clone()
    .multiplyScalar(u * u * u)
    .addScaledVector(c1, 3 * u * u * k)
    .addScaledVector(c2, 3 * u * k * k)
    .addScaledVector(CLOSE_CAM.pos, k * k * k);
  const look = SIDE_CAM.look.clone().lerp(CLOSE_CAM.look, Math.min(1, k * 2.2));
  const settle = interpolate(f, [T.moveEnd, T.end], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  pos.lerp(CLOSE_CAM.look, 0.05 * settle);
  const fov = interpolate(k, [0, 1], [SIDE_CAM.fov, CLOSE_CAM.fov]);
  const focus = interpolate(k, [0, 0.6, 1], [0, 0, 1]);
  return { pos, look, fov, focus };
}

// ---- the preview -------------------------------------------------------------------------------------------------
/**
 * The toy's head is far bigger than his phone, so a camera where the phone is would see only his cheek. The preview
 * is a second copy of the room and of Milo, far off to the side, seen by a camera as far back as a real selfie's.
 */
const PREVIEW_AT = new THREE.Vector3(20, 0, 0);
const SELFIE = { pos: new THREE.Vector3(0.06, 1.55, 1.6), look: new THREE.Vector3(0, 1.62, 0), fov: 50 };
const SELFIE_ARM = (() => {
  const d = new THREE.Vector3(0.35, 0.35, 1).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), d);
  const e = new THREE.Euler().setFromQuaternion(q, "XYZ");
  return [e.x, e.y, e.z] as [number, number, number];
})();

// ---- the scene ---------------------------------------------------------------------------------------------------
const Scene: React.FC<{ frame: number }> = ({ frame }) => {
  const { gl, scene, camera } = useThree();
  const frameRef = useRef(frame);
  frameRef.current = frame;

  const rt = useMemo(() => {
    const t = new THREE.WebGLRenderTarget(512, Math.round((512 * SCREEN.h) / SCREEN.w), { samples: 4 });
    t.texture.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  const previewTex = useMemo(() => {
    const t = rt.texture;
    t.wrapS = THREE.RepeatWrapping;
    t.repeat.x = -1;
    t.offset.x = 1;
    return t;
  }, [rt]);
  const selfie = useMemo(() => {
    const c = new THREE.PerspectiveCamera(SELFIE.fov, SCREEN.w / SCREEN.h, 0.05, 30);
    c.position.copy(SELFIE.pos).add(PREVIEW_AT);
    c.lookAt(SELFIE.look.clone().add(PREVIEW_AT));
    return c;
  }, []);
  const { canvas, overlayTex } = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = CW;
    c.height = CH;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return { canvas: c, overlayTex: t };
  }, []);

  const cam = cameraAt(frame);
  useLayoutEffect(() => {
    const c = camera as THREE.PerspectiveCamera;
    c.position.copy(cam.pos);
    c.fov = cam.fov;
    c.near = 0.01;
    c.updateProjectionMatrix();
    c.lookAt(cam.look);
  });

  useFrame(() => {
    const f = frameRef.current;
    const g = canvas.getContext("2d");
    if (g) drawScreen(g, f);
    overlayTex.needsUpdate = true;
    gl.setRenderTarget(rt);
    gl.render(scene, selfie);
    gl.setRenderTarget(null);
  }, -1);

  const press = interpolate(frame, [T.tap - 10, T.tap, T.tap + 7], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const hand = blendHand(HOLD, PRESS, press);
  const paused = frame >= T.pauseStart && frame < T.pauseEnd;
  const blink = frame % 96 >= 90 && frame % 96 < 94;

  const focusPoint = useMemo(() => new THREE.Vector3(), []);
  focusPoint.copy(cam.focus > 0.5 ? PHONE_AT : new THREE.Vector3(0.02, 1.4, 0.3));

  return (
    <>
      <Room />
      <Castaway
        expression={paused ? "happy" : "grin"}
        blink={blink}
        talking={mouthOpen(frame)}
        armPose={{ r: [ARM_E.x, ARM_E.y, ARM_E.z], l: [0.04, 0, -0.16] }}
        reach={{ r: REACH }}
        fingers
        hands={{ r: hand, l: HAND_SHAPES.relaxed }}
        wrist={{ r: [WRIST_E.x, WRIST_E.y, WRIST_E.z] }}
      />
      <group position={PREVIEW_AT}>
        <Room lights={false} />
        <Castaway
          expression={paused ? "happy" : "grin"}
          blink={blink}
          talking={mouthOpen(frame)}
          armPose={{ r: SELFIE_ARM, l: [0.04, 0, -0.16] }}
          reach={{ r: 0.25 }}
          fingers
          hands={{ r: HAND_SHAPES.grip, l: HAND_SHAPES.relaxed }}
        />
      </group>
      <group position={PHONE_AT} quaternion={phoneQuat}>
        <mesh castShadow>
          <boxGeometry args={[PHONE.w, PHONE.h, PHONE.d]} />
          <meshStandardMaterial color="#1c1b20" roughness={0.35} metalness={0.4} />
        </mesh>
        {/* camera bump on the back */}
        <mesh position={[PHONE.w * 0.28, PHONE.h * 0.36, -PHONE.d / 2 - 0.002]}>
          <boxGeometry args={[0.024, 0.024, 0.004]} />
          <meshStandardMaterial color="#2a2930" roughness={0.3} metalness={0.5} />
        </mesh>
        <mesh position={[0, 0, PHONE.d / 2 + 0.0004]}>
          <planeGeometry args={[SCREEN.w, SCREEN.h]} />
          <meshBasicMaterial map={previewTex} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, PHONE.d / 2 + 0.0008]}>
          <planeGeometry args={[SCREEN.w, SCREEN.h]} />
          <meshBasicMaterial map={overlayTex} transparent toneMapped={false} />
        </mesh>
        {/* the island at the top */}
        <mesh position={[0, SCREEN.h * 0.45, PHONE.d / 2 + 0.0011]}>
          <planeGeometry args={[0.018, 0.005]} />
          <meshBasicMaterial color="#000" />
        </mesh>
        {/* the screen's glow on his face */}
        <pointLight position={[0, 0, 0.05]} color="#ffe6c8" intensity={0.06} distance={0.5} />
      </group>
      <Effects focus={focusPoint} dof={interpolate(cam.focus, [0, 1], [2.2, 4.5])} bloom={0.25} quality="final" />
      <ComposerWarmup />
    </>
  );
};

export const Making: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#120e0a" }}>
      <ThreeCanvas
        width={MAKING.width}
        height={MAKING.height}
        camera={{ fov: 34, position: [1.7, 1.4, 1.2], near: 0.01, far: 50 }}
        gl={{ antialias: true, preserveDrawingBuffer: true }}
        shadows
      >
        <Scene frame={frame} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
