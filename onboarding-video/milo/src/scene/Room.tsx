import React from "react";

/**
 * Milo's room for the Making page: warm and dim, like an evening at home (the board's shelf and plant), low-poly and
 * flat-shaded as Oziland is. Milo stands at the origin facing +z; the shelf and the plant sit behind him, so the
 * phone's camera sees them; a lamp and a window are in front of him, so the shot over his arm has light behind the phone.
 */
const flat = (color: string, roughness = 0.85) => <meshStandardMaterial color={color} roughness={roughness} flatShading />;

const BOOKS = ["#b5813f", "#5f7a5a", "#a2493c", "#d1a85a", "#4b5d7a", "#8a6a4a"];

const Shelf: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh>
      <boxGeometry args={[0.9, 0.035, 0.22]} />
      {flat("#5a3f2a")}
    </mesh>
    {BOOKS.map((c, i) => {
      const h = 0.2 + ((i * 37) % 9) * 0.012;
      return (
        <mesh key={i} position={[-0.32 + i * 0.07, h / 2 + 0.018, 0]} rotation={[0, 0, i === 4 ? 0.18 : 0]}>
          <boxGeometry args={[0.055, h, 0.16]} />
          {flat(c)}
        </mesh>
      );
    })}
    <mesh position={[0.3, 0.07, 0]}>
      <dodecahedronGeometry args={[0.06, 0]} />
      {flat("#c9a777")}
    </mesh>
  </group>
);

const Plant: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh position={[0, 0.17, 0]}>
      <cylinderGeometry args={[0.15, 0.11, 0.34, 7]} />
      {flat("#7a4e34")}
    </mesh>
    {Array.from({ length: 9 }).map((_, i) => {
      const a = (i / 9) * Math.PI * 2;
      const tilt = 0.35 + (i % 3) * 0.18;
      return (
        <mesh key={i} position={[Math.cos(a) * 0.08, 0.62 + (i % 3) * 0.08, Math.sin(a) * 0.08]} rotation={[Math.sin(a) * tilt, 0, -Math.cos(a) * tilt]}>
          <coneGeometry args={[0.07, 0.62, 4]} />
          {flat(i % 2 ? "#4f7a46" : "#3f6a3c")}
        </mesh>
      );
    })}
  </group>
);

const Lamp: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh position={[0, 0.75, 0]}>
      <cylinderGeometry args={[0.015, 0.015, 1.5, 6]} />
      {flat("#2b2420")}
    </mesh>
    <mesh position={[0, 1.55, 0]}>
      <cylinderGeometry args={[0.14, 0.22, 0.26, 8, 1, true]} />
      <meshStandardMaterial color="#ffd9a0" emissive="#ffb866" emissiveIntensity={1.6} side={2} flatShading />
    </mesh>
    <pointLight position={[0, 1.5, 0]} color="#ffb870" intensity={2.2} distance={4} decay={1.4} />
  </group>
);

export const Room: React.FC<{ lights?: boolean }> = ({ lights = true }) => (
  <group>
    {/* floor */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[8, 8]} />
      {flat("#3a2a1e")}
    </mesh>
    {/* back wall, behind him */}
    <mesh position={[0, 1.5, -1.1]} receiveShadow>
      <planeGeometry args={[8, 3]} />
      {flat("#4a3a2a")}
    </mesh>
    {/* front wall, beyond the phone */}
    <mesh position={[0, 1.5, 2.6]} rotation={[0, Math.PI, 0]}>
      <planeGeometry args={[8, 3]} />
      {flat("#433426")}
    </mesh>
    {/* side walls */}
    <mesh position={[-2.2, 1.5, 0.7]} rotation={[0, Math.PI / 2, 0]}>
      <planeGeometry args={[6, 3]} />
      {flat("#3f3124")}
    </mesh>
    <mesh position={[3.2, 1.5, 0.7]} rotation={[0, -Math.PI / 2, 0]}>
      <planeGeometry args={[6, 3]} />
      {flat("#3f3124")}
    </mesh>
    <Shelf position={[-0.55, 1.78, -0.98]} />
    <Plant position={[0.85, 0, -0.75]} />
    {/* a window in front of him, warm evening light */}
    <mesh position={[-0.5, 1.6, 2.58]} rotation={[0, Math.PI, 0]}>
      <planeGeometry args={[0.9, 1.0]} />
      <meshStandardMaterial color="#f3b26a" emissive="#e8954a" emissiveIntensity={0.9} />
    </mesh>
    <Lamp position={[1.3, 0, 2.3]} />
    <Lamp position={[-1.4, 0, -0.6]} />

    {/* light: warm key from the front left, a cooler fill, a warm rim from behind; directional and hemisphere light
        reach the preview's copy of the room too, so the copy leaves them out */}
    {lights ? (
      <>
        <hemisphereLight args={["#ffdcb8", "#2a1a12", 0.55]} />
        <ambientLight intensity={0.12} />
        <directionalLight position={[-2, 3, 3]} color="#ffc48c" intensity={2.0} castShadow />
        <directionalLight position={[2.5, 2, -2.5]} color="#ff9a6a" intensity={1.3} />
        <directionalLight position={[2, 1, 2]} color="#9fb0ff" intensity={0.25} />
      </>
    ) : null}
  </group>
);
