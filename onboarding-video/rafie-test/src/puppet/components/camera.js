// Rafie held-pose system v1: HELD CAMERA presets. Camera controls are kept apart from pose controls (founder direction
// 1572417363888967791, ../../pose-system.md): a pose never moves the camera, and a run of shots that only changes the pose
// shares ONE preset object, so framing, scale, position and background are identical by construction.
//
//   const CAM = HeldCamera.preset('opening', { figure: [cx, top, scale], plate: ['mid', scale, horizon, x] });
//   shots: { name, start, end, pose: 'rest', ...HeldCamera.use(CAM), face tracks... }
//   HeldCamera.assertHeld(shots)   // throws if any shot with a preset has a moving camera or background
//
// figure: cx = screen x of the body's centre line, top = screen y of the top of the head, scale = screen px per body px
// plate: background texture key, its scale, the screen y of its horizon line, its screen x. No drift: plates are still.
(() => {
  const freeze = o => { Object.values(o).forEach(v => v && typeof v === 'object' && freeze(v)); return Object.freeze(o); };
  const figure = (cx, top, s) => ({ x: cx - 150 * s, y: top + 16 * s, s });
  const plate = (tex, scale, horizon, x) => ({ tex, scale, x, y: Math.round(horizon - 846 * scale), drift: 0 });
  const PRESETS = {};
  window.HeldCamera = {
    figure, plate,
    preset(name, { figure: fg, plate: pt, bg, cy = 960 }) {
      const p = freeze({ name, place: figure(...fg), bg: bg ? { ...bg, drift: 0 } : plate(...pt),
                         camera: { zoom: [[0, 1.0]], cx: [[0, 540]], cy: [[0, cy]] } });
      PRESETS[name] = p; return p;
    },
    // the fields a shot takes from its preset (the same objects, not copies)
    use: p => ({ cameraPreset: p.name, place: p.place, bg: p.bg, camera: p.camera }),
    presets: () => PRESETS,
    assertHeld(shots) {
      for (const s of shots) {
        if (!s.cameraPreset) continue;
        const p = PRESETS[s.cameraPreset];
        if (s.place !== p.place || s.bg !== p.bg || s.camera !== p.camera) throw new Error(`shot ${s.name}: camera fields are not its preset's`);
        for (const k of ['zoom', 'cx', 'cy']) if (new Set(s.camera[k].map(q => q[1])).size !== 1) throw new Error(`shot ${s.name}: camera ${k} moves`);
        if (s.bg.drift) throw new Error(`shot ${s.name}: background drifts`);
      }
      return true;
    },
  };
})();
