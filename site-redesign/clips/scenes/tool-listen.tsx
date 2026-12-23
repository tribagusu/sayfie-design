import { Canvas } from '@react-three/fiber';
import { Color, EquirectangularReflectionMapping, FloatType, Path, Shape } from 'three';

export default function Graphic({ time, width, height }) {
  // Generated from tool.template.tsx by gen-tools.mjs: edit the template, not this file.
  const CFG = {"tool":"listen","duration":9.333333333333334,"loop":0.4,"ppm":562,"bezel":19,"shadowColor":"#6b3f06","shadowOpacity":0.34,"objs":[{"kind":"speaker","x":148,"y":340,"z":0.3,"s":1,"ry":0.42,"rx":0.06,"beats":15,"ph":0.1},{"kind":"waves","x":812,"y":930,"z":0.12,"theta":0,"arc":64,"r0":0.15,"r1":0.44,"tube":0.024,"ry":0.35,"cyc":2,"ph":0.5}]};
  // Phone screen in frame pixels (left, top, width, height, corner radius): the app recording goes exactly here.
  const SCREEN = {"x":278,"y":97,"w":524,"h":1139,"r":73};

  const D = CFG.duration;
  const TAU = Math.PI * 2;
  const tt = ((time % D) + D) % D;
  const p = tt / D;
  const C = {
    saffron: '#f0b449',
    dark: '#d0913a',
    ink: '#2e2008',
    paper: '#fffcf5',
    night: '#1e1e1e',
    grey: '#3a3836',
    light: '#f4f0e8',
    green: '#4cb86b',
    red: '#e0553b',
  };

  // ---------- Touch layer: drawn above the recording, one soft circle wherever the screen is touched ----------
  // CFG.touches: each touch is a list of [clip seconds, x, y] in screen points (402 x 874); one point is a tap, more are a hold or a drag.
  if (CFG.layer === 'taps') {
    const k = SCREEN.w / 402;
    const dia = 44 * k;
    const clamp = u => Math.max(0, Math.min(1, u));
    const ease = u => u * u * (3 - 2 * u);
    // The tail dissolves into the head over the last `loop` seconds; the head has no touches, so the layer fades with the tail.
    const tail = tt > D - CFG.loop ? 1 - (tt - (D - CFG.loop)) / CFG.loop : 1;
    const circles = CFG.touches.map((pts, i) => {
      const down = pts[0][0];
      const up = pts[pts.length - 1][0];
      if (tt < down - 0.12 || tt > up + 0.35) return null;
      const seg = pts.findIndex((q, j) => j > 0 && tt <= q[0]);
      const at2 = seg < 0 ? pts[pts.length - 1] : pts[seg];
      const from = seg <= 0 ? at2 : pts[seg - 1];
      const u = at2[0] > from[0] ? clamp((tt - from[0]) / (at2[0] - from[0])) : 1;
      const x = tt < down ? pts[0][1] : from[1] + (at2[1] - from[1]) * u;
      const y = tt < down ? pts[0][2] : from[2] + (at2[2] - from[2]) * u;
      const appear = ease(clamp((tt - (down - 0.12)) / 0.12));
      const press = ease(clamp((tt - down) / 0.08));
      // Full until a beat after the finger lifts, so the circle is still plain where the screen answers; gone 0.35 s after.
      const leave = ease(clamp((tt - up - 0.1) / 0.25));
      const scale = (1.14 - 0.14 * appear) * (1 - 0.13 * press) * (1 + 0.12 * leave);
      return (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: x * k - dia / 2,
            top: y * k - dia / 2,
            width: dia,
            height: dia,
            boxSizing: 'border-box',
            borderRadius: dia / 2,
            background: 'rgba(255, 255, 255, 0.3)',
            border: `${(1.6 * k).toFixed(2)}px solid rgba(255, 255, 255, 0.9)`,
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.35), 0 0 0 0.5px rgba(0, 0, 0, 0.2)',
            opacity: Math.min(appear, 1 - leave) * tail,
            transform: `scale(${scale.toFixed(4)})`,
          }}
        />
      );
    });
    return (
      <div style={{ width, height, position: 'relative' }}>
        <div style={{ position: 'absolute', left: SCREEN.x, top: SCREEN.y, width: SCREEN.w, height: SCREEN.h, borderRadius: SCREEN.r, overflow: 'hidden' }}>
          {circles}
        </div>
      </div>
    );
  }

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
  // Every motion is a whole number of cycles over D, so the last frame leads into the first.
  const wave = (o, k) => Math.sin(TAU * (p * (o.cyc || 1) + (o.ph || 0) + (k || 0)));
  const bob = (o, amp) => amp * wave(o);
  const sway = o => [(o.rx || 0) + 0.08 * wave(o, 0.1), (o.ry || 0) + 0.16 * wave(o, 0.35), (o.rz || 0) + 0.05 * wave(o, 0.6)];
  const at = (o, amp) => [wx(o.x, o.z), wy(o.y, o.z) + bob(o, amp), o.z];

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

  // ---------- Shared: sound arcs, round balls, caption plates (as in the step scenes) ----------
  const waves = (o, key) => {
    const arc = (o.arc * Math.PI) / 180;
    const a0 = (o.theta * Math.PI) / 180 - arc / 2;
    return (
      <group key={key} position={at(o, 0.012)} rotation={[o.rx || 0, o.ry || 0, 0]}>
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
    <mesh key={key} castShadow position={at(o, o.amp || 0.03)}>
      <sphereGeometry args={[o.r, 64, 48]} />
      {o.matte ? <meshPhysicalMaterial color={o.color} roughness={0.55} sheen={1} sheenColor={C.paper} /> : gloss(o.color)}
    </mesh>
  );
  const plate = (o, key) => {
    const h = o.h || 0.13;
    const pad = h * 0.3;
    const gap = h * 0.14;
    const ch = h * 0.34;
    const total = o.chips.reduce((a, b) => a + b, 0);
    const avail = o.w - 2 * pad - gap * (o.chips.length - 1);
    const n = o.chips.length;
    const u = (((p * (o.steps || n) + (o.ph || 0) * n) % n) + n) % n;
    const active = Math.floor(u) % n;
    const base = o.dark ? C.night : C.paper;
    const word = o.dark ? C.light : C.ink;
    const hi = o.dark ? C.saffron : C.dark;
    const xs = o.chips.map((c, i) => {
      const before = o.chips.slice(0, i).reduce((a, b) => a + b, 0);
      return -o.w / 2 + pad + (before / total) * avail + gap * i + ((c / total) * avail) / 2;
    });
    return (
      <group key={key} position={at(o, 0.022)} rotation={sway(o)} scale={o.s || 1}>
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

  // ---------- Listen: a bookshelf speaker whose woofer pumps, a play button ----------
  const speaker = (o, key) => {
    const s = o.s || 1;
    const w = 0.34;
    const h = 0.5;
    const pump = 0.012 * Math.max(0, Math.sin(TAU * p * (o.beats || 8)));
    return (
      <group key={key} position={at(o, 0.02)} rotation={sway(o)} scale={s}>
        <mesh castShadow position={[0, 0, -0.2]}>
          <extrudeGeometry args={[roundRect(w - 0.04, h - 0.04, 0.05), { depth: 0.18, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 6, curveSegments: 16 }]} />
          {gloss(o.color || C.night, { roughness: 0.3 })}
        </mesh>
        {[
          [-0.075, 0.105, 0.03],
          [0.14, 0.055, 0.016],
        ].map(([y, R, tube], i) => (
          <group key={i} position={[0, y, 0]}>
            <mesh castShadow>
              <torusGeometry args={[R, tube, 24, 72]} />
              {gloss(C.paper, { roughness: 0.3 })}
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.02 + (i === 0 ? pump : 0)]}>
              <cylinderGeometry args={[R * 0.98, R * 0.35, 0.04, 48, 1, true]} />
              <meshPhysicalMaterial color={C.grey} roughness={0.6} side={2} />
            </mesh>
            <mesh position={[0, 0, (i === 0 ? pump : 0) - 0.005]} scale={[1, 1, 0.6]}>
              <sphereGeometry args={[R * 0.4, 32, 24]} />
              {gloss(i === 0 ? C.saffron : C.paper)}
            </mesh>
          </group>
        ))}
      </group>
    );
  };
  const play = (o, key) => {
    const R = o.r || 0.13;
    const tri = new Shape();
    const a = R * 0.5;
    tri.moveTo(-a * 0.55, -a * 0.95);
    tri.lineTo(a, 0);
    tri.lineTo(-a * 0.55, a * 0.95);
    tri.closePath();
    return (
      <group key={key} position={at(o, 0.025)} rotation={sway(o)}>
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.03]}>
          <cylinderGeometry args={[R, R, 0.05, 64]} />
          {gloss(o.color || C.paper, { roughness: 0.3 })}
        </mesh>
        <mesh position={[0, 0, -0.012]}>
          <extrudeGeometry args={[tri, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.01, bevelSegments: 4 }]} />
          {gloss(o.mark || C.saffron)}
        </mesh>
      </group>
    );
  };

  // A favourite star, slowly turning about its upright.
  const star = (o, key) => {
    const R = o.r || 0.12;
    const st = new Shape();
    for (let i = 0; i < 10; i++) {
      const a = Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? R * 0.45 : R;
      if (i === 0) st.moveTo(rr * Math.cos(a), rr * Math.sin(a));
      else st.lineTo(rr * Math.cos(a), rr * Math.sin(a));
    }
    st.closePath();
    return (
      <group key={key} position={at(o, 0.025)} rotation={[o.rx || 0, (o.ry || 0) + 0.35 * wave(o, 0.25), (o.rz || 0) + 0.05 * wave(o)]}>
        <mesh castShadow position={[0, 0, -0.025]}>
          <extrudeGeometry args={[st, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.012, bevelSegments: 5 }]} />
          {gloss(o.color || C.paper, { roughness: 0.28 })}
        </mesh>
      </group>
    );
  };

  // ---------- Captions: an opening quotation mark (bowl low, tail rising to the right, as in “) ----------
  const quote = (o, key) => {
    const r = 0.07;
    const mark = () => {
      const m = new Shape();
      m.moveTo(-r, 0);
      m.absarc(0, 0, r, Math.PI, Math.PI * 2, false);
      m.quadraticCurveTo(r * 1.1, r * 1.5, r * 0.15, r * 2.9);
      m.quadraticCurveTo(-r * 0.05, r * 2.95, -r * 0.1, r * 2.7);
      m.quadraticCurveTo(r * 0.45, r * 1.9, -r * 0.15, r * 0.98);
      m.quadraticCurveTo(-r * 0.95, r * 0.75, -r, 0);
      return m;
    };
    return (
      <group key={key} position={at(o, 0.03)} rotation={sway(o)} scale={o.s || 1}>
        {[-1, 1].map(side => (
          <mesh key={side} castShadow position={[side * r * 1.35, -r * 0.95, -0.03]}>
            <extrudeGeometry args={[mark(), { depth: 0.04, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.012, bevelSegments: 6, curveSegments: 24 }]} />
            {gloss(o.color || C.ink, { roughness: 0.25 })}
          </mesh>
        ))}
      </group>
    );
  };


  // ---------- Shared: a rounded slab, raised strokes for digits and one letter ----------
  const slab = (w, h, r, d, b) => {
    const bev = b === undefined ? 0.01 : b;
    return (
      <extrudeGeometry
        args={[roundRect(w - 2 * bev, h - 2 * bev, Math.max(0.001, r - bev)), { depth: d, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelSegments: 5, curveSegments: 16 }]}
      />
    );
  };
  // A rounded slab with a rounded hole: a frame.
  const ring = (w, h, r, t, d) => {
    const s = roundRect(w, h, r);
    const hole = new Path();
    const x = -(w - 2 * t) / 2;
    const y = -(h - 2 * t) / 2;
    const iw = w - 2 * t;
    const ih = h - 2 * t;
    const rr = Math.max(0.004, r - t);
    hole.moveTo(x + rr, y);
    hole.absarc(x + rr, y + rr, rr, Math.PI * 1.5, Math.PI, true);
    hole.lineTo(x, y + ih - rr);
    hole.absarc(x + rr, y + ih - rr, rr, Math.PI, Math.PI / 2, true);
    hole.lineTo(x + iw - rr, y + ih);
    hole.absarc(x + iw - rr, y + ih - rr, rr, Math.PI / 2, 0, true);
    hole.lineTo(x + iw, y + rr);
    hole.absarc(x + iw - rr, y + rr, rr, 0, -Math.PI / 2, true);
    hole.lineTo(x + rr, y);
    s.holes.push(hole);
    return <extrudeGeometry args={[s, { depth: d, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 4, curveSegments: 20 }]} />;
  };
  // Strokes in a box 0.6 wide and 1 tall: ['l', x1, y1, x2, y2] a line, ['a', cx, cy, r, from degrees, arc degrees] an arc, ['d', x, y] a dot.
  const STROKES = {
    0: [['a', 0, 0, 0.5, 0, 360, 0.6]],
    1: [['l', -0.16, 0.3, 0.05, 0.5], ['l', 0.05, 0.5, 0.05, -0.5]],
    2: [['a', 0, 0.22, 0.27, -38, 205], ['l', 0.213, 0.054, -0.27, -0.5], ['l', -0.27, -0.5, 0.29, -0.5]],
    3: [['a', 0, 0.25, 0.24, -90, 245], ['a', 0, -0.24, 0.26, -155, 245]],
    7: [['l', -0.27, 0.5, 0.28, 0.5], ['l', 0.28, 0.5, -0.06, -0.5]],
    A: [['l', -0.32, -0.5, 0, 0.5], ['l', 0, 0.5, 0.32, -0.5], ['l', -0.18, -0.08, 0.18, -0.08]],
    ':': [['d', 0, 0.22], ['d', 0, -0.3]],
  };
  const glyph = (text, h, color, pos, weight) => {
    const tube = weight || 0.085;
    const adv = ch => (ch === ':' ? 0.34 : ch === '1' ? 0.56 : 0.78);
    const chars = String(text).split('');
    const total = chars.reduce((a, ch) => a + adv(ch), 0);
    const mat = gloss(color, { roughness: 0.28 });
    const cap = (x, y, key) => (
      <mesh key={key} castShadow position={[x, y, 0]}>
        <sphereGeometry args={[tube, 16, 12]} />
        {mat}
      </mesh>
    );
    return (
      <group position={pos || [0, 0, 0]} scale={h}>
        {chars.map((ch, ci) => {
          const left = -total / 2 + chars.slice(0, ci).reduce((a, c) => a + adv(c), 0) + adv(ch) / 2;
          return (
            <group key={ci} position={[left, 0, 0]}>
              {(STROKES[ch] || []).map((s, si) => {
                if (s[0] === 'd') return cap(s[1], s[2], si);
                if (s[0] === 'l') {
                  const dx = s[3] - s[1];
                  const dy = s[4] - s[2];
                  return (
                    <group key={si}>
                      <mesh castShadow position={[(s[1] + s[3]) / 2, (s[2] + s[4]) / 2, 0]} rotation={[0, 0, Math.atan2(dy, dx) - Math.PI / 2]}>
                        <cylinderGeometry args={[tube, tube, Math.hypot(dx, dy), 16]} />
                        {mat}
                      </mesh>
                      {cap(s[1], s[2], 'a')}
                      {cap(s[3], s[4], 'b')}
                    </group>
                  );
                }
                const a0 = (s[4] * Math.PI) / 180;
                const arc = (s[5] * Math.PI) / 180;
                const full = s[5] >= 360;
                return (
                  <group key={si} position={[s[1], s[2], 0]} scale={[s[6] || 1, 1, 1]}>
                    <mesh castShadow rotation={[0, 0, a0]}>
                      <torusGeometry args={[s[3], tube, 16, 72, arc]} />
                      {mat}
                    </mesh>
                    {full ? null : cap(s[3] * Math.cos(a0), s[3] * Math.sin(a0), 'a')}
                    {full ? null : cap(s[3] * Math.cos(a0 + arc), s[3] * Math.sin(a0 + arc), 'b')}
                  </group>
                );
              })}
            </group>
          );
        })}
      </group>
    );
  };
  // A free-standing digit or letter.
  const text = (o, key) => (
    <group key={key} position={at(o, 0.025)} rotation={sway(o)}>
      {glyph(o.text, o.h || 0.2, o.color || C.paper, [0, 0, 0], o.weight)}
    </group>
  );

  // ---------- Split take: numbered tokens, the progress dots ----------
  const token = (o, key) => {
    const R = o.r || 0.11;
    return (
      <group key={key} position={at(o, 0.025)} rotation={sway(o)}>
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.025]}>
          <cylinderGeometry args={[R, R, 0.05, 64]} />
          {gloss(o.color || C.paper, { roughness: 0.3 })}
        </mesh>
        {glyph(o.text, R * 1.05, o.ink || C.ink, [0, 0, 0.004], 0.09)}
      </group>
    );
  };
  // A dark pill of dots; one more turns green each step and the row starts again, `steps` steps a loop.
  const dots = (o, key) => {
    const n = o.n || 5;
    const gap = 0.052;
    const w = gap * (n - 1) + 0.08;
    const h = 0.08;
    const lit = Math.floor((((p * (o.cyc || 1) + (o.ph || 0)) % 1) + 1) % 1 * (n + 1));
    return (
      <group key={key} position={at(o, 0.02)} rotation={sway(o)} scale={o.s || 1}>
        <mesh castShadow position={[0, 0, -0.035]}>
          {slab(w, h, h / 2, 0.02)}
          {gloss(C.night, { roughness: 0.35 })}
        </mesh>
        {Array.from({ length: n }, (_, i) => (
          <mesh key={i} position={[-((n - 1) * gap) / 2 + i * gap, 0, -0.004]}>
            <sphereGeometry args={[0.017, 24, 16]} />
            {gloss(i < lit ? C.green : C.grey, { roughness: 0.3 })}
          </mesh>
        ))}
      </group>
    );
  };

  // ---------- Full take: the record button, the timer pill ----------
  const record = (o, key) => {
    const R = o.r || 0.11;
    const pulse = 0.5 + 0.5 * wave(o, 0.25);
    return (
      <group key={key} position={at(o, 0.025)} rotation={sway(o)}>
        <mesh castShadow>
          <torusGeometry args={[R, R * 0.14, 24, 96]} />
          {gloss(C.paper, { roughness: 0.28 })}
        </mesh>
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.01]} scale={[1 - 0.08 * pulse, 1, 1 - 0.08 * pulse]}>
          <cylinderGeometry args={[R * 0.72, R * 0.72, 0.035, 64]} />
          {gloss(C.red)}
        </mesh>
      </group>
    );
  };
  const timer = (o, key) => {
    const h = 0.085;
    const w = o.w || 0.27;
    const blink = 0.55 + 0.45 * Math.max(0, wave(o, 0.1));
    return (
      <group key={key} position={at(o, 0.02)} rotation={sway(o)} scale={o.s || 1}>
        <mesh castShadow position={[0, 0, -0.03]}>
          {slab(w, h, h / 2, 0.025)}
          {gloss(C.red, { roughness: 0.3 })}
        </mesh>
        <mesh position={[-w / 2 + h * 0.55, 0, 0.004]} scale={blink}>
          <sphereGeometry args={[0.016, 24, 16]} />
          {gloss(C.paper)}
        </mesh>
        {glyph(o.text || '0:07', h * 0.5, C.paper, [h * 0.32, 0, 0.004], 0.1)}
      </group>
    );
  };

  // ---------- Thumb scroll: the knob, arrows up and down, lines of a script ----------
  const knob = (o, key) => {
    const r = 0.062;
    const hold = 0.5 + 0.5 * wave(o);
    return (
      <group key={key} position={at(o, 0.02)} rotation={sway(o)} scale={o.s || 1}>
        <mesh castShadow scale={[1, 1 - 0.04 * hold, 0.75]}>
          <capsuleGeometry args={[r, 0.17, 12, 32]} />
          {gloss(C.paper, { roughness: 0.25 })}
        </mesh>
        {[1, -1].map(d => (
          <group key={d} position={[0, d * 0.085, r * 0.78]}>
            {chevron(d, 0.03, C.ink, 0.006)}
          </group>
        ))}
        <mesh position={[0.004, 0, r * 0.78]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.018, 0.03, 3]} />
          {gloss(C.ink)}
        </mesh>
      </group>
    );
  };
  const chevron = (d, s, color, tube) => (
    <group>
      {[-1, 1].map(side => (
        <mesh key={side} castShadow position={[(side * s) / 2, (d * s) / 4, 0]} rotation={[0, 0, Math.atan2(d * s * 0.5, -side * s) - Math.PI / 2]}>
          <capsuleGeometry args={[tube, Math.hypot(s, s * 0.5), 6, 12]} />
          {gloss(color, { roughness: 0.28 })}
        </mesh>
      ))}
    </group>
  );
  const arrow = (o, key) => (
    <group key={key} position={[wx(o.x, o.z), wy(o.y, o.z) + o.dir * 0.035 * (0.5 + 0.5 * wave(o)), o.z]} rotation={sway(o)}>
      {chevron(o.dir, o.s || 0.12, o.color || C.paper, o.tube || 0.018)}
    </group>
  );
  const lines = (o, key) => {
    const w = o.w || 0.3;
    const widths = o.widths || [0.9, 0.7, 0.82, 0.5];
    const h = widths.length * 0.045 + 0.05;
    return (
      <group key={key} position={at(o, 0.02)} rotation={sway(o)} scale={o.s || 1}>
        <mesh castShadow position={[0, 0, -0.03]}>
          {slab(w, h, 0.03, 0.02)}
          {gloss(o.dark ? C.night : C.paper, { roughness: 0.35 })}
        </mesh>
        {widths.map((f, i) => {
          const lw = (w - 0.07) * f;
          return (
            <mesh key={i} position={[-(w - 0.07) / 2 + lw / 2, h / 2 - 0.047 - i * 0.045, 0.002]}>
              {slab(lw, 0.018, 0.009, 0.004, 0.003)}
              {gloss(i === (o.mark || 0) ? C.dark : o.dark ? C.light : C.ink, { roughness: 0.4 })}
            </mesh>
          );
        })}
      </group>
    );
  };

  // ---------- Dual camera: two lenses, a split picture ----------
  const lens = (o, key) => {
    const R = o.r || 0.1;
    return (
      <group key={key} position={at(o, 0.02)} rotation={sway(o)}>
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.05]}>
          <cylinderGeometry args={[R * 1.18, R * 1.18, 0.08, 64]} />
          {gloss(o.body || C.night, { roughness: 0.3 })}
        </mesh>
        <mesh castShadow position={[0, 0, -0.008]}>
          <torusGeometry args={[R * 1.02, R * 0.14, 24, 96]} />
          <meshPhysicalMaterial color="#8a8580" roughness={0.25} metalness={0.9} clearcoat={0.6} />
        </mesh>
        <mesh position={[0, 0, -0.02]} scale={[1, 1, 0.45]}>
          <sphereGeometry args={[R * 0.88, 48, 32]} />
          <meshPhysicalMaterial color="#141a22" roughness={0.05} clearcoat={1} clearcoatRoughness={0.02} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0, R * 0.4 - 0.02]}>
          <torusGeometry args={[R * 0.42, R * 0.04, 12, 64]} />
          {gloss(C.dark)}
        </mesh>
      </group>
    );
  };
  const split = (o, key) => {
    const w = o.w || 0.2;
    const h = o.h || 0.34;
    const t = 0.018;
    const tones = [C.dark, C.ink];
    return (
      <group key={key} position={at(o, 0.02)} rotation={sway(o)} scale={o.s || 1}>
        <mesh castShadow position={[0, 0, -0.03]}>
          {slab(w, h, 0.035, 0.025)}
          {gloss(C.paper, { roughness: 0.3 })}
        </mesh>
        {[1, -1].map((d, i) => (
          <mesh key={d} position={[0, (d * (h - 2 * t)) / 4 + (d * t) / 4, 0.0]}>
            {slab(w - 2 * t, (h - 3 * t) / 2, 0.02, 0.006, 0.004)}
            {gloss(tones[i], { roughness: 0.35 })}
          </mesh>
        ))}
      </group>
    );
  };

  // ---------- Trim: scissors that open and close, pieces of film, the trim handle ----------
  const scissors = (o, key) => {
    const open = 0.08 + 0.2 * (0.5 + 0.5 * wave(o));
    const blade = new Shape();
    blade.moveTo(0, -0.022);
    blade.lineTo(0.3, -0.006);
    blade.quadraticCurveTo(0.335, 0.002, 0.3, 0.01);
    blade.lineTo(0, 0.022);
    blade.lineTo(0, -0.022);
    const half = (side, color) => (
      // The lower half is the upper one turned over about x, which also turns its angle round: both take +open.
      <group key={side} rotation={[side < 0 ? Math.PI : 0, 0, open]}>
        <mesh castShadow position={[0, 0, -0.006]}>
          <extrudeGeometry args={[blade, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 3 }]} />
          <meshPhysicalMaterial color="#d8d4ce" roughness={0.18} metalness={0.85} clearcoat={0.8} />
        </mesh>
        <mesh castShadow position={[-0.055, -0.02, 0]} rotation={[0, 0, 0.35]}>
          <capsuleGeometry args={[0.014, 0.06, 6, 16]} />
          {gloss(color)}
        </mesh>
        <mesh castShadow position={[-0.12, -0.05, 0]}>
          <torusGeometry args={[0.045, 0.015, 20, 64]} />
          {gloss(color)}
        </mesh>
      </group>
    );
    return (
      <group key={key} position={at(o, 0.02)} rotation={sway(o)} scale={o.s || 1}>
        {half(1, C.ink)}
        {half(-1, C.dark)}
        <mesh position={[0, 0, 0.012]}>
          <sphereGeometry args={[0.014, 16, 12]} />
          {gloss(C.paper)}
        </mesh>
      </group>
    );
  };
  const film = (o, key) => {
    const n = o.frames || 3;
    const fw = 0.1;
    const w = n * fw + 0.03;
    const h = 0.15;
    const holes = Math.round(w / 0.034);
    return (
      <group key={key} position={at(o, 0.02)} rotation={sway(o)} scale={o.s || 1}>
        <mesh castShadow position={[0, 0, -0.025]}>
          {slab(w, h, 0.012, 0.02, 0.006)}
          {gloss(C.night, { roughness: 0.4 })}
        </mesh>
        {[1, -1].map(d =>
          Array.from({ length: holes }, (_, i) => (
            <mesh key={`${d}${i}`} position={[-w / 2 + (w / holes) * (i + 0.5), (d * h) / 2 - d * 0.018, 0.0]}>
              <boxGeometry args={[0.014, 0.012, 0.006]} />
              {gloss(C.paper, { roughness: 0.4 })}
            </mesh>
          )),
        )}
        {Array.from({ length: n }, (_, i) => (
          <mesh key={`f${i}`} position={[-w / 2 + 0.015 + fw * (i + 0.5), 0, -0.002]}>
            {slab(fw - 0.012, h - 0.065, 0.01, 0.004, 0.003)}
            {gloss(i % 2 ? C.saffron : C.dark, { roughness: 0.35 })}
          </mesh>
        ))}
      </group>
    );
  };
  const handle = (o, key) => (
    <group key={key} position={at(o, 0.02)} rotation={sway(o)} scale={o.s || 1}>
      <mesh castShadow position={[0, 0, -0.03]}>
        {slab(0.06, 0.24, 0.025, 0.03)}
        {gloss(o.color || C.paper, { roughness: 0.3 })}
      </mesh>
      {[-0.012, 0.012].map(x => (
        <mesh key={x} position={[x, 0, 0.016]}>
          <capsuleGeometry args={[0.005, 0.07, 4, 10]} />
          {gloss(o.color === C.ink ? C.saffron : C.ink)}
        </mesh>
      ))}
    </group>
  );

  // ---------- Cover: a framed picture, a title band ----------
  const picture = (o, key) => {
    const w = o.w || 0.26;
    const h = o.h || 0.34;
    const t = 0.024;
    const hill = new Shape();
    hill.moveTo(-(w - 2 * t) / 2, -(h - 2 * t) / 2);
    hill.lineTo((w - 2 * t) / 2, -(h - 2 * t) / 2);
    hill.lineTo((w - 2 * t) / 2, -(h - 2 * t) * 0.12);
    hill.quadraticCurveTo(0.02, 0.06 - (h - 2 * t) * 0.12, -(w - 2 * t) / 2, -(h - 2 * t) * 0.05);
    hill.lineTo(-(w - 2 * t) / 2, -(h - 2 * t) / 2);
    return (
      <group key={key} position={at(o, 0.02)} rotation={sway(o)} scale={o.s || 1}>
        <mesh castShadow position={[0, 0, -0.035]}>
          {slab(w, h, 0.02, 0.03)}
          {gloss(C.paper, { roughness: 0.3 })}
        </mesh>
        <mesh position={[0, 0, 0.004]}>
          {slab(w - 2 * t, h - 2 * t, 0.012, 0.004, 0.002)}
          {gloss(C.night, { roughness: 0.4 })}
        </mesh>
        <mesh position={[0, 0, 0.012]}>
          <extrudeGeometry args={[hill, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 2 }]} />
          {gloss(C.dark, { roughness: 0.4 })}
        </mesh>
        <mesh position={[(w - 2 * t) * 0.22, (h - 2 * t) * 0.24, 0.02]}>
          <sphereGeometry args={[0.03, 32, 24]} />
          {gloss(C.saffron)}
        </mesh>
      </group>
    );
  };

  // ---------- Frame: outlines in the three shapes; the chosen one turns dark in turn ----------
  const ratio = (o, key) => {
    // Each shape has its turn once a loop: it darkens and leans out, smoothly, at `peak` (a share of the loop: when the app picks it).
    const u = (((p - (o.peak === undefined ? (o.index || 0) / 3 : o.peak)) % 1) + 1) % 1;
    const k = Math.pow(0.5 + 0.5 * Math.cos(TAU * u), 6);
    const tone = '#' + new Color(C.paper).lerp(new Color(C.ink), k).getHexString();
    const w = o.w;
    const h = o.h;
    return (
      <group key={key} position={at(o, 0.02)} rotation={sway(o)} scale={o.s || 1}>
        <group position={[0, 0, 0.04 * k]}>
          <mesh castShadow position={[0, 0, -0.02]}>
            {ring(w, h, Math.min(w, h) * 0.12, 0.022, 0.022)}
            {gloss(tone, { roughness: 0.3 })}
          </mesh>
          <mesh position={[0, 0, -0.03]}>
            {slab(w - 0.03, h - 0.03, Math.min(w, h) * 0.08, 0.004, 0.002)}
            <meshPhysicalMaterial color={C.paper} transparent opacity={0.12 + 0.25 * k} roughness={0.5} />
          </mesh>
        </group>
      </group>
    );
  };

  // ---------- Overlay: photo cards that fan open and close ----------
  const photos = (o, key) => {
    const w = 0.2;
    const h = 0.25;
    const fan = 0.5 + 0.5 * wave(o);
    const tones = [
      [C.dark, C.ink],
      [C.saffron, C.dark],
      [C.ink, C.dark],
    ];
    return (
      <group key={key} position={at(o, 0.02)} rotation={sway(o)} scale={o.s || 1}>
        {tones.map((tone, i) => {
          const d = i - 1;
          const hill = new Shape();
          hill.moveTo(-(w - 0.04) / 2, -(h - 0.07) / 2);
          hill.lineTo((w - 0.04) / 2, -(h - 0.07) / 2);
          hill.lineTo((w - 0.04) / 2, -0.02 + 0.03 * d);
          hill.quadraticCurveTo(0, 0.05, -(w - 0.04) / 2, -0.03);
          hill.lineTo(-(w - 0.04) / 2, -(h - 0.07) / 2);
          return (
            <group key={i} position={[d * 0.05 * (0.4 + fan), -Math.abs(d) * 0.01, -0.03 + i * 0.03]} rotation={[0, 0, -d * (0.1 + 0.16 * fan)]}>
              <mesh castShadow position={[0, 0, -0.012]}>
                {slab(w, h, 0.016, 0.012, 0.005)}
                {gloss(C.paper, { roughness: 0.35 })}
              </mesh>
              <mesh position={[0, 0.012, 0.004]}>
                {slab(w - 0.04, h - 0.07, 0.008, 0.003, 0.002)}
                {gloss(tone[0], { roughness: 0.4 })}
              </mesh>
              <mesh position={[0, 0.012, 0.008]}>
                <extrudeGeometry args={[hill, { depth: 0.003, bevelEnabled: false }]} />
                {gloss(tone[1], { roughness: 0.4 })}
              </mesh>
            </group>
          );
        })}
      </group>
    );
  };

  // ---------- Day 1 vs today: calendar pages ----------
  const calendar = (o, key) => {
    const w = o.w || 0.24;
    const h = o.h || 0.26;
    return (
      <group key={key} position={at(o, 0.025)} rotation={sway(o)} scale={o.s || 1}>
        <mesh castShadow position={[0, 0, -0.03]}>
          {slab(w, h, 0.03, 0.025)}
          {gloss(C.paper, { roughness: 0.3 })}
        </mesh>
        <mesh position={[0, h / 2 - 0.035, 0.006]}>
          {slab(w - 0.02, 0.05, 0.02, 0.006, 0.003)}
          {gloss(o.band || C.ink, { roughness: 0.35 })}
        </mesh>
        {[-1, 1].map(d => (
          <mesh key={d} castShadow position={[d * w * 0.26, h / 2, -0.01]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.024, 0.008, 12, 40]} />
            <meshPhysicalMaterial color="#8a8580" roughness={0.25} metalness={0.9} />
          </mesh>
        ))}
        {glyph(o.text, h * 0.42, C.ink, [0, -0.03, 0.012], 0.11)}
      </group>
    );
  };

  // ---------- Storage: a stack of disks, a stack of blocks ----------
  const disks = (o, key) => {
    const R = o.r || 0.1;
    const colors = o.colors || [C.paper, C.dark, C.ink, C.paper];
    const lift = 0.5 + 0.5 * wave(o);
    return (
      <group key={key} position={at(o, 0.015)} rotation={[(o.rx || 0.5) + 0.05 * wave(o, 0.2), (o.ry || 0) + 0.1 * wave(o, 0.4), o.rz || 0]}>
        {colors.map((c, i) => (
          <mesh key={i} castShadow position={[0, i * 0.04 + (i === colors.length - 1 ? 0.03 * lift : 0), 0]}>
            <cylinderGeometry args={[R, R, 0.032, 64]} />
            {gloss(c, { roughness: 0.3 })}
          </mesh>
        ))}
      </group>
    );
  };
  const blocks = (o, key) => {
    const sizes = o.sizes || [0.26, 0.2, 0.14];
    const colors = o.colors || [C.ink, C.paper, C.dark];
    let y = 0;
    return (
      <group key={key} position={at(o, 0.015)} rotation={sway(o)}>
        {sizes.map((w, i) => {
          const h = 0.06;
          const cy = y + h / 2;
          y += h + 0.006;
          return (
            <mesh key={i} castShadow position={[(i % 2 ? 1 : -1) * 0.01 * (0.5 + 0.5 * wave(o, i * 0.2)), cy, -0.04]}>
              {slab(w, h, 0.016, 0.06, 0.008)}
              {gloss(colors[i % colors.length], { roughness: 0.3 })}
            </mesh>
          );
        })}
      </group>
    );
  };

  const builders = { waves, ball, plate, speaker, play, quote, star, text, token, dots, record, timer, knob, arrow, lines, lens, split, scissors, film, handle, picture, ratio, photos, calendar, disks, blocks };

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
          {phone()}
          {CFG.objs.map((o, i) => builders[o.kind](o, `o${i}`))}
        </Canvas>
      </div>
      <div style={{ position: 'absolute', left: SCREEN.x, top: SCREEN.y, width: SCREEN.w, height: SCREEN.h, borderRadius: SCREEN.r, background: '#000' }} />
    </div>
  );
}
