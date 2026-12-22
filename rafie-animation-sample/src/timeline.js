// Rafie A - 10 s motion sample: the performance. Edit the key lists to re-time the acting.
// Keys are [time_in_seconds, value]. Values between keys are eased (smooth in/out).
// Units: yaw/pitch = "turn" amount (1 = full range set per rig), roll = radians,
// gaze = fraction of iris radius (x: + = screen right, y: + = down), smile/brow = 0..1+ of rig range.
window.TIMELINE = {
  fps: 30,
  duration: 10.0,
  shots: [
    {
      // SHOT 1 - wide. Fie has just arrived, reading the baggage sign, then turns to us.
      name: 'wide-arrivals', start: 0.0, end: 5.2, rig: 'body',
      camera: { zoom: [[0, 1.0], [5.2, 1.075]], cx: [[0, 540]], cy: [[0, 900], [5.2, 820]] },
      yaw:   [[0, 0.85], [1.25, 0.85], [1.95, -0.12], [2.35, 0], [5.2, 0]],
      pitch: [[0, -0.55], [1.25, -0.55], [2.0, 0.12], [2.4, 0], [3.7, 0], [4.0, 0.35], [4.45, 0.05], [5.2, 0]],
      roll:  [[0, -0.018], [1.3, -0.018], [2.1, 0.02], [2.6, 0.006], [4.2, 0.006], [4.9, 0.05], [5.2, 0.052]],
      gazeX: [[0, 0.5], [1.12, 0.5], [1.32, -0.05], [1.7, 0], [5.2, 0]],
      gazeY: [[0, -0.28], [1.12, -0.28], [1.34, 0.02], [1.7, 0], [5.2, 0]],
      blinks: [1.22, 3.62],
      smile: [[0, 0.1], [2.25, 0.1], [3.0, 0.95], [4.6, 1.0], [5.2, 1.15]],
      brow:  [[0, 0.55], [1.25, 0.55], [1.9, 0.0], [2.45, 0.7], [3.05, 0.2], [5.2, 0.25]],
      // relieved breath: extra inhale 2.5 -> 3.3, exhale after
      breathExtra: [[0, 0], [2.5, 0], [3.25, 1.0], [4.1, 0], [5.2, 0]],
      sway:  [[0, -1.0], [2.7, -1.0], [3.7, 4.5], [5.2, 5.0]],
      lean:  [[0, 0.004], [2.7, 0.004], [3.7, -0.012], [5.2, -0.013]],
      dip:   [[0, 0], [3.3, 0], [3.7, 1.2], [4.0, 0.6], [5.2, 0.6]]
    },
    {
      // SHOT 2 - close-up. Shy glance down-right, eyes come to camera, head follows, smile grows, small nod.
      name: 'closeup', start: 5.2, end: 10.0, rig: 'bust',
      camera: { zoom: [[5.2, 1.0], [10.0, 1.03]], cx: [[5.2, 540]], cy: [[5.2, 760], [10.0, 740]] },
      yaw:   [[5.2, 0.6], [6.05, 0.6], [6.75, -0.08], [7.1, 0], [10, 0]],
      pitch: [[5.2, 0.6], [6.05, 0.6], [6.7, -0.08], [7.0, 0], [8.05, 0], [8.35, 0.45], [8.75, -0.05], [9.0, 0], [10, 0]],
      roll:  [[5.2, 0.018], [6.1, 0.018], [6.9, -0.012], [7.6, -0.03], [10, -0.034]],
      gazeX: [[5.2, 0.42], [5.95, 0.42], [6.15, 0.0], [10, 0]],
      gazeY: [[5.2, 0.42], [5.95, 0.42], [6.15, 0.0], [10, 0]],
      blinks: [6.28, 9.05],
      smile: [[5.2, 0.25], [6.6, 0.3], [7.5, 1.05], [8.4, 1.2], [10, 1.25]],
      brow:  [[5.2, 0.0], [6.0, 0.0], [6.45, 0.65], [7.1, 0.2], [7.6, 0.45], [8.4, 0.2], [10, 0.2]],
      breathExtra: [[5.2, 0], [7.2, 0], [7.9, 0.8], [8.8, 0], [10, 0]],
      sway: [[5.2, 0]], lean: [[5.2, 0]], dip: [[5.2, 0]]
    }
  ]
};
