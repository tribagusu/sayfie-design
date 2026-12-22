// Rafie test 02 (Sayfie onboarding): the opening stills of pages 1 to 3, one held camera each. Rafie from the front in the
// rest pose (arms down, so no raised sleeve is ever drawn); the hand and phone are drawn by hold2.js and come up from the
// frame's bottom edge, as a hand held forward from a bent elbow does in a chest-up framing.
// Query: ?shot=show (page 1, Record) | practise (page 2, Listen, eyes on the phone) | share (page 3, Edit, smiling at us)
//        | preview (his selfie for a screen inside the phone; &mouth=talk opens the mouth a little)
(() => {
  const q = new URLSearchParams(location.search), SHOT = q.get('shot') || 'show';
  const fps = 30;
  const FIG = SHOT === 'preview' ? [540, 500, 3.7] : [400, 170, 4.0];
  const CAM = HeldCamera.preset('t02-' + SHOT, { figure: FIG, plate: ['soft', 1.62, 610, -330] });
  // faces. show and share: the approved friendly smile of test 01 (talking-sample-v4 shot 1). practise: eyes down to the
  // phone at his lower left (screen right), head turned and tipped a little toward it, a small listening smile. The rig's eye
  // warp breaks the lids past gazeY 0.8 (tried 1.0 to 1.8), so the head's pitch carries most of the look down.
  const FACES = {
    show: { yaw: 0.06, pitch: 0.02, roll: -0.025, gazeX: 0, gazeY: 0, smile: 1.2, mouthSmile: 0.65, grin: 0, brow: 0.6 },
    practise: { yaw: 0.16, pitch: 0.22, roll: -0.07, gazeX: -0.7, gazeY: 0.55, smile: 0.8, mouthSmile: 0.4, grin: 0, brow: 0.7 },
    share: { yaw: 0.04, pitch: 0.0, roll: -0.03, gazeX: 0, gazeY: 0, smile: 1.25, mouthSmile: 0.9, grin: 0, brow: 0.65 },
    preview: { yaw: 0.0, pitch: 0.02, roll: 0, gazeX: 0, gazeY: 0, smile: 1.1, mouthSmile: 0.55, grin: 0, brow: 0.6 },
  };
  const FACE = window.FACE_OVERRIDE || FACES[SHOT];
  const k = v => [[0, v || 0]];
  const shot = { name: 't02-' + SHOT, start: 0, end: 1, ...HeldCamera.use(CAM),
    yaw: k(FACE.yaw), pitch: k(FACE.pitch), roll: k(FACE.roll), gazeX: k(FACE.gazeX), gazeY: k(FACE.gazeY), blinks: [],
    smile: k(FACE.smile), mouthSmile: k(FACE.mouthSmile), grin: k(FACE.grin), brow: k(FACE.brow), breathExtra: k(0) };
  HeldCamera.assertHeld([shot]);
  window.POSE_OVERRIDE = window.POSE_CATALOG.poses.rest;
  const mouth = q.get('mouth') === 'talk' ? [0.38, 0.3, 0.35, 0, 0] : [0, 0, 0, 0, 0];
  window.LIPSYNC = { fps, audioDuration: 1, leadSec: 0, params: ['open', 'wide', 'teeth', 'tongue', 'press'], frames: [...Array(fps)].map(() => mouth) };
  window.SHOT = SHOT;
  window.TIMELINE = { fps, duration: 1, shots: [shot], textures: { soft: window.CHAR_ASSETS + 'tex-bg-soft.png' } };
})();
