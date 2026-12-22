import React, { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Castaway, castawayFace, Hand, CASTAWAY, type CastawayExpression } from "./scene/Castaway";
import { Effects, ComposerWarmup } from "./scene/Effects";
import { HAND_SHAPES, type HandShape } from "./lib/hands";
import { SHOULDER, WRIST } from "./lib/rig";
import { Room } from "./scene/Room";

/**
 * Still assets of Milo for the Cardboard onboarding videos (#196, #197). The same room, lights, effects and Milo as the
 * `making` composition (src/Making.tsx), with poses it does not have: a bent arm, eyes reading down, a phone turned
 * flat to the camera with a green screen for compositing. Nothing here changes `making`.
 */
export type Shot =
  | "selfie-talk"
  | "selfie-smile"
  | "pov-plate"
  | "side-arm-bent"
  | "side-arm-straight"
  | "front-close-reading"
  | "front-far-lens"
  | "side-phone-lowered";

export const STILLS: Record<Shot, { width: number; height: number }> = {
  "selfie-talk": { width: 1179, height: 2556 },
  "selfie-smile": { width: 1179, height: 2556 },
  "pov-plate": { width: 1080, height: 1440 },
  "side-arm-bent": { width: 1440, height: 1080 },
  "side-arm-straight": { width: 1440, height: 1080 },
  "front-close-reading": { width: 1440, height: 1080 },
  "front-far-lens": { width: 1440, height: 1080 },
  "side-phone-lowered": { width: 1080, height: 1440 },
};

// ---- the phone, as in Making.tsx -----------------------------------------------------------------------------------
const PHONE = { w: 0.135, h: 0.278, d: 0.015 };
const SCREEN = { w: 0.125, h: 0.267 };
/** the plate's screen keeps the phone's height and takes an iPhone's 1179 x 2556 shape, so a screen recording fits it */
const PLATE_SCREEN = { w: (0.267 * 1179) / 2556, h: 0.267 };
const FACE_AT = new THREE.Vector3(0, 1.42, 0.25);
const PHONE_AT = new THREE.Vector3(0.04, 1.45, 0.74);
const SHOULDER_W = new THREE.Vector3(...SHOULDER(1));
const HOLD: HandShape = { fingers: [[0.12, 0.1], [0.12, 0.1], [0.14, 0.12], [0.16, 0.14]], thumb: [0.55, 0.35, 0.3] };

const lookQuat = (from: THREE.Vector3, at: THREE.Vector3) =>
  new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(from, at, new THREE.Vector3(0, 1, 0)));

/** The phone at `at`, its screen's normal along the quaternion's +z; the wrist and hand that hold it, as Making.tsx does. */
function phoneHold(at: THREE.Vector3, q: THREE.Quaternion, behind = 0.03, out = 0.56) {
  const N = new THREE.Vector3(0, 0, 1).applyQuaternion(q);
  const X = new THREE.Vector3(1, 0, 0).applyQuaternion(q);
  const Y = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
  const wrist = at.clone().addScaledVector(X, -PHONE.w * out).addScaledVector(Y, -PHONE.h * 0.42).addScaledVector(N, -behind);
  const fingers = Y.clone().addScaledVector(X, 1.1).normalize();
  fingers.addScaledVector(N, -fingers.dot(N)).normalize();
  const x = N.clone().multiplyScalar(-1);
  const y = fingers.clone().multiplyScalar(-1);
  const z = new THREE.Vector3().crossVectors(x, y);
  const handQ = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  return { at, q, wrist, handQ };
}

/** A straight arm from the shoulder to the wrist (Making.tsx's pose): the arm Euler, the extra reach and the wrist Euler. */
function straightArm(hold: ReturnType<typeof phoneHold>) {
  const dir = hold.wrist.clone().sub(SHOULDER_W).normalize();
  const armQ = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
  const armE = new THREE.Euler().setFromQuaternion(armQ, "XYZ");
  const wristE = new THREE.Euler().setFromQuaternion(armQ.clone().invert().multiply(hold.handQ), "XYZ");
  return {
    armPose: [armE.x, armE.y, armE.z] as [number, number, number],
    reach: hold.wrist.distanceTo(SHOULDER_W) + WRIST[1],
    wrist: [wristE.x, wristE.y, wristE.z] as [number, number, number],
  };
}

const skinMat = <meshStandardMaterial color={CASTAWAY.skin} roughness={0.7} />;

/** The right arm bent at the elbow (the toy's own arm has no elbow): sleeve, upper arm, elbow, forearm and hand. */
const BentArm: React.FC<{ elbow: THREE.Vector3; hold: ReturnType<typeof phoneHold>; hand: HandShape }> = ({ elbow, hold, hand }) => {
  const down = new THREE.Vector3(0, -1, 0);
  const upperQ = new THREE.Quaternion().setFromUnitVectors(down, elbow.clone().sub(SHOULDER_W).normalize());
  const l1 = elbow.distanceTo(SHOULDER_W);
  const foreQ = new THREE.Quaternion().setFromUnitVectors(down, hold.wrist.clone().sub(elbow).normalize());
  const l2 = hold.wrist.distanceTo(elbow);
  const handLocal = foreQ.clone().invert().multiply(hold.handQ);
  return (
    <>
      <group position={SHOULDER_W} quaternion={upperQ}>
        <mesh position={[0, -0.07, 0]} castShadow>
          <cylinderGeometry args={[0.062, 0.06, 0.17, 20]} />
          <meshStandardMaterial color={CASTAWAY.shirt} roughness={0.9} />
        </mesh>
        <mesh position={[0, -l1 / 2, 0]} castShadow>
          <capsuleGeometry args={[0.036, l1, 4, 10]} />
          {skinMat}
        </mesh>
      </group>
      <group position={elbow} quaternion={foreQ}>
        <mesh position={[0, -l2 / 2, 0]} castShadow>
          <capsuleGeometry args={[0.034, l2, 4, 10]} />
          {skinMat}
        </mesh>
        <group position={[0, -l2, 0]} quaternion={handLocal}>
          <Hand side={1} shape={hand} />
        </group>
      </group>
    </>
  );
};

/** Eyes glancing down at a script, the lids lowered a little, drawn over a copy of the face texture. */
function readingFace(expr: CastawayExpression, talking: boolean): THREE.CanvasTexture {
  const src = castawayFace(expr, false, talking).image as HTMLCanvasElement;
  const c = document.createElement("canvas");
  c.width = src.width;
  c.height = src.height;
  const g = c.getContext("2d")!;
  g.drawImage(src, 0, 0);
  // eye centres from Castaway.tsx: toCanvas(±EYE_AZ, EYE_EL) on the 640 x 528 face
  const eyes: [number, number][] = [
    [192, 271.5],
    [448, 271.5],
  ];
  for (const [x, y] of eyes) {
    g.save();
    g.globalCompositeOperation = "destination-out";
    g.beginPath();
    g.ellipse(x, y, 40, 52, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
    // the eye, lower in its socket, with its top cut off by the lowered lid
    const ey = y + 10;
    g.save();
    g.beginPath();
    g.rect(x - 60, y - 12, 120, 120);
    g.clip();
    g.fillStyle = CASTAWAY.ink;
    g.beginPath();
    g.ellipse(x, ey, 36, 44, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.arc(x + 11, ey + 14, 9, 0, Math.PI * 2);
    g.fill();
    g.restore();
    // the lid's edge
    g.strokeStyle = CASTAWAY.ink;
    g.lineWidth = 11;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(x - 40, y - 8);
    g.quadraticCurveTo(x, y - 18, x + 40, y - 8);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Milo, with two things Castaway.tsx cannot do itself: his own right arm hidden (for BentArm), his face texture swapped. */
const Milo: React.FC<React.ComponentProps<typeof Castaway> & { hideRightArm?: boolean; face?: THREE.Texture }> = ({ hideRightArm, face, ...props }) => {
  const ref = useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const own = castawayFace(props.expression ?? "grin", props.blink ?? false, props.talking ?? false);
    root.traverse((o) => {
      if (hideRightArm && o instanceof THREE.Group && o.position.x === SHOULDER(1)[0] && o.position.y === SHOULDER(1)[1]) o.visible = false;
      if (face && o instanceof THREE.Mesh && (o.material as THREE.MeshStandardMaterial).map === own) {
        (o.material as THREE.MeshStandardMaterial).map = face;
        (o.material as THREE.MeshStandardMaterial).needsUpdate = true;
      }
    });
  });
  return (
    <group ref={ref}>
      <Castaway {...props} />
    </group>
  );
};

/** The phone: body, camera bump, screen. `screen` is "dark" (off) or "green" (the plate's keyed glass, drawn after the effects). */
const Phone: React.FC<{ hold: ReturnType<typeof phoneHold>; screen: { w: number; h: number }; green?: boolean; glow?: boolean }> = ({ hold, screen, green, glow = true }) => {
  const greenRef = useRef<THREE.Mesh>(null);
  useLayoutEffect(() => {
    greenRef.current?.layers.set(1);
  });
  return (
    <group position={hold.at} quaternion={hold.q}>
      <mesh castShadow>
        <boxGeometry args={[PHONE.w, PHONE.h, PHONE.d]} />
        <meshStandardMaterial color="#1c1b20" roughness={0.35} metalness={0.4} />
      </mesh>
      <mesh position={[PHONE.w * 0.28, PHONE.h * 0.36, -PHONE.d / 2 - 0.002]}>
        <boxGeometry args={[0.024, 0.024, 0.004]} />
        <meshStandardMaterial color="#2a2930" roughness={0.3} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0, PHONE.d / 2 + 0.0004]}>
        <planeGeometry args={[screen.w, screen.h]} />
        <meshBasicMaterial color="#0d0c10" toneMapped={false} />
      </mesh>
      {green ? (
        <mesh ref={greenRef} position={[0, 0, PHONE.d / 2 + 0.0008]}>
          <planeGeometry args={[screen.w, screen.h]} />
          <meshBasicMaterial color="#00ff00" toneMapped={false} />
        </mesh>
      ) : null}
      {glow ? <pointLight position={[0, 0, 0.05]} color="#ffe6c8" intensity={0.06} distance={0.5} /> : null}
    </group>
  );
};

/**
 * Draws layer 1 (the plate's green glass) after the effects, so no tone mapping, bloom, vignette or depth of field
 * touches it: the scene again with a depth-only material first, so his thumb still covers the glass where it should.
 */
const GreenPass: React.FC = () => {
  const { gl, scene, camera } = useThree();
  const depthOnly = useMemo(() => new THREE.MeshBasicMaterial({ colorWrite: false }), []);
  useFrame(() => {
    const autoClear = gl.autoClear;
    gl.autoClear = false;
    gl.setRenderTarget(null);
    gl.clearDepth();
    scene.overrideMaterial = depthOnly;
    gl.render(scene, camera);
    scene.overrideMaterial = null;
    camera.layers.set(1);
    gl.render(scene, camera);
    camera.layers.set(0);
    gl.autoClear = autoClear;
  }, 2);
  return null;
};

// ---- the shots ------------------------------------------------------------------------------------------------------
/** Making.tsx's selfie camera: far back, as a real selfie's framing looks with the toy's big head */
const SELFIE = { pos: new THREE.Vector3(0.06, 1.55, 1.6), look: new THREE.Vector3(0, 1.62, 0), fov: 50 };
const SELFIE_ARM = (() => {
  const d = new THREE.Vector3(0.35, 0.35, 1).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), d);
  const e = new THREE.Euler().setFromQuaternion(q, "XYZ");
  return [e.x, e.y, e.z] as [number, number, number];
})();
/** a side camera for the 4:3 keyframes, from Making.tsx's SIDE_CAM, wider to fit the arm both bent and straight */
const SIDE43 = { pos: new THREE.Vector3(2.5, 1.5, 2.15), look: new THREE.Vector3(0.12, 1.3, 0.42), fov: 24 };
const SIDE34 = { pos: new THREE.Vector3(2.12, 1.52, 1.94), look: new THREE.Vector3(0.06, 1.32, 0.4), fov: 32 };
/** the POV camera of Making.tsx's close shot */
const POV = new THREE.Vector3(-0.1, 1.52, 0.4);

type Plan = {
  cam: { pos: THREE.Vector3; look: THREE.Vector3; fov: number };
  focus: THREE.Vector3;
  dof: number;
  mirror?: boolean;
  scene: React.ReactNode;
};

const restLeft: [number, number, number] = [0.04, 0, -0.16];

/** the 4:3 front shot's wider frame would show the selfie arm's fist: this arm runs out past the frame's lower corner */
const FAR_ARM = (() => {
  const d = new THREE.Vector3(0.45, -0.1, 1).normalize();
  const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), d), "XYZ");
  return { pose: [e.x, e.y, e.z] as [number, number, number], reach: 0.6 };
})();

function selfieMilo(expression: CastawayExpression, talking: boolean, face?: THREE.Texture, arm = { pose: SELFIE_ARM, reach: 0.25 }) {
  return (
    <Milo
      expression={expression}
      talking={talking}
      face={face}
      armPose={{ r: arm.pose, l: restLeft }}
      reach={{ r: arm.reach }}
      fingers
      hands={{ r: HAND_SHAPES.grip, l: HAND_SHAPES.relaxed }}
    />
  );
}

function plan(shot: Shot, aspect: number): Plan {
  switch (shot) {
    case "selfie-talk":
    case "selfie-smile":
      return {
        cam: SELFIE,
        focus: new THREE.Vector3(0, 1.45, 0.3),
        dof: 2.2,
        mirror: true,
        scene: shot === "selfie-talk" ? selfieMilo("grin", true) : selfieMilo("neutral", false),
      };
    case "front-far-lens":
      return {
        cam: { pos: new THREE.Vector3(0.06, 1.5, 1.5), look: new THREE.Vector3(0, 1.4, 0), fov: 44 },
        focus: new THREE.Vector3(0, 1.45, 0.3),
        dof: 2.2,
        mirror: true,
        scene: selfieMilo("grin", true, undefined, FAR_ARM),
      };
    case "front-close-reading":
      return {
        cam: { pos: new THREE.Vector3(0.03, 1.37, 0.86), look: new THREE.Vector3(0, 1.385, 0), fov: 32 },
        focus: new THREE.Vector3(0, 1.4, 0.32),
        dof: 2.2,
        mirror: true,
        scene: selfieMilo("grin", true, readingFace("grin", true)),
      };
    case "pov-plate": {
      // the phone square to the camera, its screen 52% of the frame's width
      const look = PHONE_AT.clone().add(new THREE.Vector3(0.004, -0.016, 0));
      const fov = 56;
      const dir = look.clone().sub(POV).normalize();
      const d = PLATE_SCREEN.w / (2 * Math.tan(THREE.MathUtils.degToRad(fov / 2)) * aspect * 0.52);
      const at = POV.clone().addScaledVector(dir, d);
      const camQ = lookQuat(POV, at);
      // the wrist deeper behind the phone and further out than in Making.tsx: his arm clears the glass, his thumb shows at the edge
      const hold = phoneHold(at, camQ, 0.06, 0.66);
      const arm = straightArm(hold);
      return {
        cam: { pos: POV, look: at, fov },
        focus: at,
        dof: 4.5,
        scene: (
          <>
            <Milo expression="grin" armPose={{ r: arm.armPose, l: restLeft }} reach={{ r: arm.reach }} fingers hands={{ r: HOLD, l: HAND_SHAPES.relaxed }} wrist={{ r: arm.wrist }} />
            <Phone hold={hold} screen={PLATE_SCREEN} green />
            <GreenPass />
          </>
        ),
      };
    }
    case "side-arm-straight": {
      const hold = phoneHold(PHONE_AT, lookQuat(FACE_AT, PHONE_AT));
      const arm = straightArm(hold);
      return {
        cam: SIDE43,
        focus: new THREE.Vector3(0.02, 1.4, 0.4),
        dof: 2.2,
        scene: (
          <>
            <Milo expression="grin" armPose={{ r: arm.armPose, l: restLeft }} reach={{ r: arm.reach }} fingers hands={{ r: HOLD, l: HAND_SHAPES.relaxed }} wrist={{ r: arm.wrist }} />
            <Phone hold={hold} screen={SCREEN} />
          </>
        ),
      };
    }
    case "side-arm-bent": {
      const at = new THREE.Vector3(0.05, 1.4, 0.5);
      const hold = phoneHold(at, lookQuat(FACE_AT, at));
      return {
        cam: SIDE43,
        focus: new THREE.Vector3(0.02, 1.4, 0.4),
        dof: 2.2,
        scene: (
          <>
            <Milo expression="grin" hideRightArm armPose={{ l: restLeft }} fingers hands={{ l: HAND_SHAPES.relaxed }} />
            <BentArm elbow={new THREE.Vector3(0.24, 0.9, 0.24)} hold={hold} hand={HOLD} />
            <Phone hold={hold} screen={SCREEN} />
          </>
        ),
      };
    }
    case "side-phone-lowered": {
      const at = new THREE.Vector3(0.04, 1.08, 0.7);
      const hold = phoneHold(at, lookQuat(FACE_AT, at));
      const arm = straightArm(hold);
      return {
        cam: SIDE34,
        focus: new THREE.Vector3(0.02, 1.4, 0.3),
        dof: 2.2,
        scene: (
          <>
            <Milo expression="grin" talking armPose={{ r: arm.armPose, l: restLeft }} reach={{ r: arm.reach }} fingers hands={{ r: HOLD, l: HAND_SHAPES.relaxed }} wrist={{ r: arm.wrist }} />
            <Phone hold={hold} screen={SCREEN} />
          </>
        ),
      };
    }
  }
}

const StillScene: React.FC<{ p: Plan }> = ({ p }) => {
  const { camera } = useThree();
  useLayoutEffect(() => {
    const c = camera as THREE.PerspectiveCamera;
    c.position.copy(p.cam.pos);
    c.fov = p.cam.fov;
    c.near = 0.01;
    c.updateProjectionMatrix();
    c.lookAt(p.cam.look);
  });
  return (
    <>
      <Room />
      {p.scene}
      <Effects focus={p.focus} dof={p.dof} bloom={0.25} quality="final" />
      <ComposerWarmup />
    </>
  );
};

export const Still: React.FC<{ shot: Shot }> = ({ shot }) => {
  const { width, height } = STILLS[shot];
  const p = useMemo(() => plan(shot, width / height), [shot, width, height]);
  return (
    <AbsoluteFill style={{ background: "#120e0a", transform: p.mirror ? "scaleX(-1)" : undefined }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 34, position: [1.7, 1.4, 1.2], near: 0.01, far: 50 }} gl={{ antialias: true, preserveDrawingBuffer: true }} shadows>
        <StillScene p={p} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
