import { Canvas } from '@react-three/fiber';
import { EquirectangularReflectionMapping, FloatType, LinearFilter, LinearMipmapLinearFilter, SRGBColorSpace, Shape } from 'three';

export default function Graphic({ time, width, height/*post{*/, assets/*}post*/ }) {
  // Generated from scene.template.tsx by gen.mjs: edit the template, not this file.
  const CFG = __CFG__;
  // Phone screen in frame pixels (left, top, width, height, corner radius): the app recording goes exactly here.
  const SCREEN = __SCREEN__;

  const D = CFG.duration;
  const TAU = Math.PI * 2;
  const tt = ((time % D) + D) % D;
  const p = tt / D;
  const clamp01 = v => Math.min(1, Math.max(0, v));
  const ease = v => {
    const t = clamp01(v);
    return t * t * (3 - 2 * t);
  };
  const easeOutBack = v => {
    const t = clamp01(v) - 1;
    return 1 + 2.4 * t * t * t + 1.4 * t * t;
  };
  const hash = n => {
    const h = Math.sin(n * 91.7 + 13.1) * 43758.5453;
    return h - Math.floor(h);
  };
  const C = {
    saffron: '#f0b449',
    dark: '#d0913a',
    soft: '#fdf0d9',
    ink: '#2e2008',
    paper: '#fffcf5',
    night: '#1e1e1e',
    light: '#f4f0e8',
    red: '#ff3b30',
  };

  // Camera straight on the wall; ppm is pixels per world unit on the plane z = 0, where the phone's face sits.
  const DIST = 6;
  const ppm = CFG.ppm;
  const fov = (2 * Math.atan(height / (2 * DIST * ppm)) * 180) / Math.PI;
  const wx = (x, z) => (((x - width / 2) / ppm) * (DIST - z)) / DIST;
  const wy = (y, z) => (((height / 2 - y) / ppm) * (DIST - z)) / DIST;
  const WALL = -0.55;

  // Bright studio for reflections only; the visible ground is the CSS saffron behind a transparent canvas.
  const ENV_W = 128;
  const ENV_H = 64;
  const studio = (u, v, c) => {
    const room = 0.1 + 0.16 * v;
    const key = 5 * Math.exp(-((u - 0.2) * (u - 0.2)) / 0.008 - ((v - 0.72) * (v - 0.72)) / 0.02);
    const rim = 1.6 * Math.exp(-((u - 0.7) * (u - 0.7)) / 0.004 - ((v - 0.58) * (v - 0.58)) / 0.05);
    return room * [1, 0.9, 0.72][c] + (key + rim) * [1, 0.97, 0.92][c];
  };
  const env = Float32Array.from({ length: ENV_W * ENV_H * 4 }, (_, i) => {
    const q = i >> 2;
    const c = i & 3;
    return c === 3 ? 1 : studio((q % ENV_W) / ENV_W, Math.floor(q / ENV_W) / ENV_H, c);
  });

  const roundRect = (w, h, r) => {
    const s = new Shape();
    const x = -w / 2;
    const y = -h / 2;
    const rr = Math.min(r, w / 2, h / 2);
    s.moveTo(x + rr, y);
    s.lineTo(x + w - rr, y);
    s.absarc(x + w - rr, y + rr, rr, -Math.PI / 2, 0, false);
    s.lineTo(x + w, y + h - rr);
    s.absarc(x + w - rr, y + h - rr, rr, 0, Math.PI / 2, false);
    s.lineTo(x + rr, y + h);
    s.absarc(x + rr, y + h - rr, rr, Math.PI / 2, Math.PI, false);
    s.lineTo(x, y + rr);
    s.absarc(x + rr, y + rr, rr, Math.PI, Math.PI * 1.5, false);
    return s;
  };
  const gloss = (color, extra) => (
    <meshPhysicalMaterial color={color} roughness={0.22} clearcoat={1} clearcoatRoughness={0.12} {...(extra || {})} />
  );
  const bob = (o, amp) => amp * Math.sin(TAU * (p * (o.cyc || 1) + (o.ph || 0)));

  // ---------- The phone: still, face on z = 0, built around SCREEN ----------
  const phone = () => {
    const bez = CFG.bezel / ppm;
    const bw = SCREEN.w / ppm + 2 * bez;
    const bh = SCREEN.h / ppm + 2 * bez;
    const br = SCREEN.r / ppm + bez;
    const bs = 0.016;
    const bt = 0.02;
    const dep = 0.07;
    const cy = wy(SCREEN.y + SCREEN.h / 2, 0);
    return (
      <mesh key="phone" castShadow position={[0, cy, -(dep + bt)]}>
        <extrudeGeometry
          args={[
            roundRect(bw - 2 * bs, bh - 2 * bs, br - bs),
            { depth: dep, bevelEnabled: true, bevelThickness: bt, bevelSize: bs, bevelSegments: 8, curveSegments: 32 },
          ]}
        />
        <meshPhysicalMaterial attach="material-0" color="#0c0c0d" roughness={0.12} clearcoat={1} />
        <meshPhysicalMaterial attach="material-1" color="#4a4642" roughness={0.28} metalness={0.85} clearcoat={0.6} />
      </mesh>
    );
  };

  // ---------- Listen: arcs that flow outward like sound, soft round balls ----------
  const waves = (o, key) => {
    const arc = (o.arc * Math.PI) / 180;
    const a0 = (o.theta * Math.PI) / 180 - arc / 2;
    return (
      <group key={key} position={[wx(o.x, o.z), wy(o.y, o.z) + bob(o, 0.012), o.z]} rotation={[o.rx || 0, o.ry || 0, 0]}>
        {[0, 1, 2].map(k => {
          const f = (p * (o.cyc || 1) + k / 3) % 1;
          const r = o.r0 + (o.r1 - o.r0) * f;
          const tube = Math.max(0.0015, o.tube * Math.pow(Math.sin(Math.PI * f), 0.7));
          return (
            <group key={k}>
              <mesh castShadow rotation={[0, 0, a0]}>
                <torusGeometry args={[r, tube, 20, 80, arc]} />
                {gloss(o.color || C.paper)}
              </mesh>
              {[a0, a0 + arc].map((a, j) => (
                <mesh key={j} castShadow position={[r * Math.cos(a), r * Math.sin(a), 0]}>
                  <sphereGeometry args={[tube, 20, 14]} />
                  {gloss(o.color || C.paper)}
                </mesh>
              ))}
            </group>
          );
        })}
      </group>
    );
  };
  const ball = (o, key) => (
    <mesh key={key} castShadow position={[wx(o.x, o.z), wy(o.y, o.z) + bob(o, o.amp || 0.03), o.z]} scale={o.squash || 1}>
      <sphereGeometry args={[o.r, 64, 48]} />
      {o.matte ? <meshPhysicalMaterial color={o.color} roughness={0.55} sheen={1} sheenColor={C.paper} /> : gloss(o.color)}
    </mesh>
  );

  // ---------- Record: the record button, a red ball, a capsule, a ring ----------
  const recbtn = (o, key) => {
    const pulse = 1 + 0.06 * Math.sin(TAU * p * 2);
    return (
      <group
        key={key}
        position={[wx(o.x, o.z), wy(o.y, o.z) + bob(o, 0.025), o.z]}
        rotation={[(o.rx || 0) + 0.08 * Math.sin(TAU * p), (o.ry || 0) + 0.18 * Math.sin(TAU * (p + 0.25)), 0]}
        scale={o.s}
      >
        <mesh castShadow>
          <torusGeometry args={[0.2, 0.034, 32, 96]} />
          {gloss(C.paper)}
        </mesh>
        <mesh castShadow scale={[pulse, pulse, pulse * 0.62]}>
          <sphereGeometry args={[0.135, 64, 48]} />
          {gloss(C.red, { roughness: 0.16 })}
        </mesh>
      </group>
    );
  };
  const capsule = (o, key) => (
    <mesh
      key={key}
      castShadow
      position={[wx(o.x, o.z), wy(o.y, o.z) + bob(o, 0.03), o.z]}
      rotation={[0.5 + 0.15 * Math.sin(TAU * (p + (o.ph || 0))), 0.3, (o.rz || 0) + 0.22 * Math.sin(TAU * (p + 0.3 + (o.ph || 0)))]}
    >
      <capsuleGeometry args={[o.r, o.len, 16, 48]} />
      {gloss(o.color)}
    </mesh>
  );
  const ring = (o, key) => (
    <mesh
      key={key}
      castShadow
      position={[wx(o.x, o.z), wy(o.y, o.z) + bob(o, 0.025), o.z]}
      rotation={[(o.rx || 0.9) + 0.2 * Math.sin(TAU * (p + (o.ph || 0))), (o.ry || 0.4) + 0.25 * Math.sin(TAU * (p + 0.2)), 0]}
    >
      <torusGeometry args={[o.R, o.tube, 32, 96]} />
      {gloss(o.color)}
    </mesh>
  );

  // ---------- Captions: rounded caption plates whose highlighted word moves along ----------
  const plate = (o, key) => {
    const h = o.h || 0.13;
    const pad = h * 0.3;
    const gap = h * 0.14;
    const ch = h * 0.34;
    const total = o.chips.reduce((a, b) => a + b, 0);
    const avail = o.w - 2 * pad - gap * (o.chips.length - 1);
    const n = o.chips.length;
    const u = (p * (o.cyc || 1) + (o.ph || 0)) % 1;
    const active = Math.floor(u * n) % n;
    const base = o.dark ? C.night : C.paper;
    const word = o.dark ? C.light : C.ink;
    const hi = o.dark ? C.saffron : C.dark;
    const xs = o.chips.map((c, i) => {
      const before = o.chips.slice(0, i).reduce((a, b) => a + b, 0);
      return -o.w / 2 + pad + (before / total) * avail + gap * i + ((c / total) * avail) / 2;
    });
    return (
      <group
        key={key}
        position={[wx(o.x, o.z), wy(o.y, o.z) + bob(o, 0.022), o.z]}
        rotation={[0.1 * Math.sin(TAU * (p + (o.ph || 0))), (o.ry || 0) + 0.16 * Math.sin(TAU * (p + 0.25 + (o.ph || 0))), o.rz || 0]}
        scale={o.s || 1}
      >
        <mesh castShadow position={[0, 0, -0.03]}>
          <extrudeGeometry
            args={[roundRect(o.w - 0.02, h - 0.02, (h - 0.02) * 0.32), { depth: 0.02, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 5, curveSegments: 16 }]}
          />
          {gloss(base, { roughness: 0.35 })}
        </mesh>
        {o.chips.map((c, i) => {
          const cw = (c / total) * avail;
          const on = i === active;
          return (
            <mesh key={i} position={[xs[i], 0, on ? 0.012 : 0.004]}>
              <extrudeGeometry
                args={[roundRect(cw - 0.008, ch - 0.008, (ch - 0.008) / 2), { depth: 0.004, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 3, curveSegments: 10 }]}
              />
              {gloss(on ? hi : word, { roughness: 0.4 })}
            </mesh>
          );
        })}
      </group>
    );
  };

  // ---------- Post it: a dark globe, cards that appear one by one along dotted arcs ----------
  const globe = o => {
    const a = o.d / 2 / ppm;
    const R = (a * DIST) / Math.sqrt(DIST * DIST + a * a);
    const G = [wx(o.x, 0), wy(o.y, 0), 0];
    const lats = [-60, -30, 0, 30, 60];
    const lons = [0, 30, 60, 90, 120, 150];
    const line = (
      <meshBasicMaterial color={C.light} transparent opacity={0.08} />
    );
    const hubs = [
      [0.35, 0.1],
      [0.62, 0.55],
      [-0.2, 0.9],
      [0.15, 2.0],
      [-0.55, 2.6],
      [0.5, 3.4],
      [-0.1, 4.3],
      [0.7, 5.2],
    ];
    const dots = Array.from({ length: 64 }, (_, i) => {
      const hub = hubs[i % hubs.length];
      const lat = hub[0] + (hash(i * 3.1) - 0.5) * 0.5;
      const lon = hub[1] + (hash(i * 7.7) - 0.5) * 0.7;
      const tw = 0.75 + 0.35 * Math.sin(TAU * (p * 2 + hash(i * 1.9)));
      const rr = R * 1.004;
      return {
        pos: [rr * Math.cos(lat) * Math.sin(lon), rr * Math.sin(lat), rr * Math.cos(lat) * Math.cos(lon)],
        s: (0.009 + 0.008 * hash(i * 5.3)) * tw * (R / 0.75),
      };
    });
    const spin = -0.6 + 0.22 * Math.sin(TAU * p);
    // The land, from gen.mjs: an equirectangular mask, south row first, run-length coded as a letter (coverage A to P) and a count.
    const cover = o.land.flatMap(row => row.match(/[A-P]\d+/g).flatMap(t => Array(Number(t.slice(1))).fill(t.charCodeAt(0) - 65)));
    const SEA = [2, 2, 2];
    const GROUND = [54, 52, 49];
    const map = Uint8Array.from({ length: o.landW * o.landH * 4 }, (_, i) => {
      const c = i & 3;
      return c === 3 ? 255 : Math.round(SEA[c] + ((GROUND[c] - SEA[c]) * cover[i >> 2]) / 15);
    });
    return (
      <group key="globe" position={G}>
        <group rotation={[0.32, 0, -0.3]}>
          <group rotation={[0, spin, 0]}>
            {/* The map turns with the lines and the dots; a quarter turn puts longitude 0 where the dots' own lon 0 is. */}
            <mesh castShadow rotation={[0, -Math.PI / 2, 0]}>
              <sphereGeometry args={[R, 128, 96]} />
              <meshPhysicalMaterial roughness={0.72} specularIntensity={0.45} clearcoat={0.25} clearcoatRoughness={0.28} envMapIntensity={0.12}>
                <dataTexture
                  attach="map"
                  args={[map, o.landW, o.landH]}
                  colorSpace={SRGBColorSpace}
                  magFilter={LinearFilter}
                  minFilter={LinearMipmapLinearFilter}
                  generateMipmaps
                  anisotropy={8}
                  needsUpdate
                />
              </meshPhysicalMaterial>
            </mesh>
            {lats.map(l => {
              const lr = (l * Math.PI) / 180;
              return (
                <mesh key={`lat${l}`} position={[0, R * Math.sin(lr), 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[R * Math.cos(lr) * 1.002, R * 0.0032, 6, 160]} />
                  {line}
                </mesh>
              );
            })}
            {lons.map(l => (
              <mesh key={`lon${l}`} rotation={[0, (l * Math.PI) / 180, 0]}>
                <torusGeometry args={[R * 1.002, R * 0.0032, 6, 160]} />
                {line}
              </mesh>
            ))}
            {dots.map((d, i) => (
              <mesh key={`dot${i}`} position={d.pos}>
                <sphereGeometry args={[d.s, 12, 8]} />
                <meshBasicMaterial color={C.saffron} toneMapped={false} />
              </mesh>
            ))}
          </group>
        </group>
      </group>
    );
  };
  const card = (o, key, g) => {
    const t0 = o.t0;
    const fade = 1 - ease((tt - (D - 0.5)) / 0.5);
    const grow = clamp01((tt - t0) / 0.4);
    const sc = tt < t0 ? 0 : easeOutBack(grow) * (0.7 + 0.3 * fade);
    const draw = clamp01((tt - (t0 - 0.4)) / 0.4);
    const cz = o.z;
    const E = [wx(o.x, cz), wy(o.y, cz) + bob(o, 0.012), cz];
    const a = g.d / 2 / ppm;
    const R = (a * DIST) / Math.sqrt(DIST * DIST + a * a);
    const G = [wx(g.x, 0), wy(g.y, 0), 0];
    const dx = E[0] - G[0];
    const dy = E[1] - G[1];
    const dl = Math.hypot(dx, dy);
    const dir = [dx / dl, dy / dl];
    const sv = [dir[0] * 0.85, dir[1] * 0.85, 0.42];
    const sl = Math.hypot(sv[0], sv[1], sv[2]);
    const S = [G[0] + (R * 1.01 * sv[0]) / sl, G[1] + (R * 1.01 * sv[1]) / sl, G[2] + (R * 1.01 * sv[2]) / sl];
    const half = [(o.w / 2) * Math.max(sc, 0.6), ((o.w * 16) / 9 / 2) * 0.82 * Math.max(sc, 0.6)];
    const te = Math.min(half[0] / Math.max(Math.abs(dir[0]), 1e-4), half[1] / Math.max(Math.abs(dir[1]), 1e-4));
    const Ee = [E[0] - dir[0] * te, E[1] - dir[1] * te, E[2] - 0.01];
    const M = [(S[0] + Ee[0]) / 2 - dir[1] * (o.bend || 0.12), (S[1] + Ee[1]) / 2 + dir[0] * (o.bend || 0.12), (S[2] + Ee[2]) / 2 + 0.06];
    const N = 20;
    const cw = o.w;
    const chh = o.w * (16 / 9) * 0.82;
    const pad = o.w * 0.06;
    const op = fade;
    return (
      <group key={key}>
        {Array.from({ length: N - 2 }, (_, i) => {
          const t = (i + 1) / N;
          if (t > draw || op <= 0.01) return null;
          const q = [0, 1, 2].map(k => (1 - t) * (1 - t) * S[k] + 2 * (1 - t) * t * M[k] + t * t * Ee[k]);
          return (
            <mesh key={i} position={q}>
              <sphereGeometry args={[0.0075, 12, 8]} />
              <meshBasicMaterial color={C.paper} transparent opacity={op} toneMapped={false} />
            </mesh>
          );
        })}
        {sc > 0.001 && op > 0.01 ? (
          <group position={E} scale={sc}>
            <mesh castShadow={op > 0.4} position={[0, 0, -0.02]}>
              <extrudeGeometry args={[roundRect(cw - 0.012, chh - 0.012, cw * 0.11), { depth: 0.008, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 4, curveSegments: 14 }]} />
              {gloss(C.paper, { roughness: 0.35, transparent: true, opacity: op })}
            </mesh>
            <mesh position={[0, 0, 0.0005]}>
              <shapeGeometry args={[roundRect(cw - 2 * pad, chh - 2 * pad, cw * 0.07), 14]} />
              <meshBasicMaterial color="#000000" transparent opacity={op} />
            </mesh>
          </group>
        ) : null}
      </group>
    );
  };
  //post{
  // A take on each card's face. Cardboard hands a graphic its project media as { url, width, height, kind } for a DOM
  // <img>, not as a texture, so the picture lies over the canvas exactly where the card's face lands: the card never
  // turns, so its face is an upright rounded rectangle on screen. Names match codeComposition.assets in fill.mjs.
  const TAKES = ['first', 'hi', 'name', 'street'];
  const cardTake = (o, i) => {
    const fade = 1 - ease((tt - (D - 0.5)) / 0.5);
    const grow = clamp01((tt - o.t0) / 0.4);
    const sc = tt < o.t0 ? 0 : easeOutBack(grow) * (0.7 + 0.3 * fade);
    const take = (assets || {})[TAKES[i % TAKES.length]];
    if (!take || !(sc > 0.001 && fade > 0.01)) return null;
    const cz = o.z;
    const E = [wx(o.x, cz), wy(o.y, cz) + bob(o, 0.012), cz];
    // Pixels per world unit at the face's depth (the face sits 0.0005 in front of the card's centre, scaled with it).
    const k = (ppm * DIST) / (DIST - (cz + 0.0005 * sc));
    const pad = o.w * 0.06;
    const fw = (o.w - 2 * pad) * sc * k;
    const fh = (o.w * (16 / 9) * 0.82 - 2 * pad) * sc * k;
    const r = Math.min(o.w * 0.07 * sc * k, fw / 2, fh / 2);
    return (
      <img
        key={`take${i}`}
        src={take.url}
        style={{
          position: 'absolute',
          left: width / 2 + E[0] * k - fw / 2,
          top: height / 2 - E[1] * k - fh / 2,
          width: fw,
          height: fh,
          objectFit: 'cover',
          borderRadius: r,
          opacity: fade,
          display: 'block',
        }}
      />
    );
  };
  //}post

  const builders = { waves, ball, recbtn, capsule, ring, plate };
  const objs = CFG.objs || [];
  const g = CFG.globe;

  return (
    <div style={{ width, height, position: 'relative', overflow: 'hidden', background: C.saffron }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width, height }}>
        <Canvas
          shadows="variance"
          flat
          gl={{ alpha: true, antialias: true }}
          camera={{ position: [0, 0, DIST], fov, near: 0.5, far: 30 }}
        >
          <dataTexture attach="environment" args={[env, ENV_W, ENV_H]} type={FloatType} mapping={EquirectangularReflectionMapping} needsUpdate />
          <ambientLight intensity={0.22} />
          <hemisphereLight args={[C.paper, C.saffron, 0.35]} />
          <directionalLight
            castShadow
            position={[-2.6, 3.4, 5]}
            intensity={1.5}
            shadow-mapSize={[2048, 2048]}
            shadow-radius={14}
            shadow-blurSamples={20}
            shadow-bias={-0.0004}
            shadow-camera-left={-4}
            shadow-camera-right={4}
            shadow-camera-top={4}
            shadow-camera-bottom={-4}
            shadow-camera-near={0.5}
            shadow-camera-far={20}
          />
          <mesh receiveShadow position={[0, 0, WALL]}>
            <planeGeometry args={[30, 30]} />
            <shadowMaterial color={CFG.shadowColor} opacity={CFG.shadowOpacity} transparent />
          </mesh>
          {CFG.phone ? phone() : null}
          {g ? globe(g) : null}
          {g ? (CFG.cards || []).map((o, i) => card(o, `card${i}`, g)) : null}
          {objs.map((o, i) => builders[o.kind](o, `o${i}`))}
        </Canvas>
      </div>
      {CFG.phone ? (
        <div style={{ position: 'absolute', left: SCREEN.x, top: SCREEN.y, width: SCREEN.w, height: SCREEN.h, borderRadius: SCREEN.r, background: '#000' }} />
      ) : null}
      //post{
      {g ? (CFG.cards || []).map((o, i) => cardTake(o, i)) : null}
      //}post
    </div>
  );
}
