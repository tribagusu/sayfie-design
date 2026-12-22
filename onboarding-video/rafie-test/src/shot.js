// Rafie test 01 (Sayfie onboarding): one held shot, Rafie from the front, his LEFT hand (rig arm R, screen right) raising an
// iPhone beside his face, screen to the viewer. Everything here is data: camera, background, face, pose, phone.
// The puppet (rig.js, poser.js) and its art are copies of rafienglish design-system/poses/v1. One addition to the copy of
// poser.js (window.handCornersAt, for the thumb in phone.js); nothing else in them is changed.
// Query: ?bg=airport (the blurred arrivals plate, default) | ?bg=dark (a plain warm-dark plate, the onboarding room's wall colours)
//        ?view=main (the test still, default) | ?view=preview (his selfie for the Record screen inside the phone: rest pose,
//        head and shoulders, cropped to the phone screen's 414 x 896 shape by build.sh)
(() => {
  const q = new URLSearchParams(location.search), BG = q.get('bg') || 'airport', VIEW = q.get('view') || 'main';
  // the frame we keep is a 1080 x 1440 window (3:4) of the 1080 x 1920 page, from y = CROP_Y (src/build.sh crops it)
  window.CROP_Y = 0;
  const fps = 30;
  // figure: [screen x of his centre line, screen y of the top of his head, screen px per body px]
  const FIG = VIEW === 'preview' ? [540, 500, 3.7] : [400, 170, 4.0];
  const plates = {
    airport: { tex: 'soft', file: 'tex-bg-soft.png', plate: ['soft', 1.62, 610, -330] },
    dark: { tex: 'dark', file: '../../../assets/bg-dark-room.png', plate: ['dark', 1.2, 1016, -25] },
  };
  const P = plates[BG]; if (!P) throw new Error('unknown bg ' + BG);
  const CAM = HeldCamera.preset('show-phone-' + BG, { figure: FIG, plate: P.plate });
  // face: the approved v4 mouth, closed, in the friendly deliberate smile of "Hi, I'm Rafie" (talking-sample-v4 shot 1:
  // smile 1.2, mouthSmile 0.6-0.75, brow 0.5-0.65). Eyes to the lens. A small yaw and roll toward the phone.
  const FACE = window.FACE_OVERRIDE || { yaw: 0.06, pitch: 0.02, roll: -0.025, gazeX: 0.0, gazeY: 0.0, smile: 1.2, mouthSmile: 0.65, grin: 0, brow: 0.6 };
  const k = v => [[0, v || 0]];
  const shot = { name: 'show-phone', start: 0, end: 1, ...HeldCamera.use(CAM),
    yaw: k(FACE.yaw), pitch: k(FACE.pitch), roll: k(FACE.roll), gazeX: k(FACE.gazeX), gazeY: k(FACE.gazeY), blinks: [],
    smile: k(FACE.smile), mouthSmile: k(FACE.mouthSmile), grin: k(FACE.grin), brow: k(FACE.brow), breathExtra: k(0) };
  HeldCamera.assertHeld([shot]);
  // the pose: rig arm L (his right) hangs at rest; rig arm R (his left) is raised, upper arm foreshortened (us 0.8: it comes
  // toward the camera), forearm nearly upright beside his face. The hand sprite is 'grip' (fingers curled), mirrored across
  // the forearm (flip) and turned at the wrist (wr) so the palm side would face us with the fingers up and out behind the
  // phone and the thumb on the phone's face side, as a left hand showing a screen does. Units as poses/v1 catalog.json.
  if (VIEW === 'preview') window.POSE_OVERRIDE = window.POSE_CATALOG.poses.rest;
  window.POSE_OVERRIDE = window.POSE_OVERRIDE || {
    L: { sh: 0, el: 0.06, wr: 0, fs: 1, hand: 'back' },
    R: { sh: -0.11, el: 3.10, fs: 1.0, us: 0.8, wr: 0.55, hand: 'grip', flip: true },
  };
  window.LIPSYNC = { fps, audioDuration: 1, leadSec: 0, params: ['open', 'wide', 'teeth', 'tongue', 'press'], frames: [...Array(fps)].map(() => [0, 0, 0, 0, 0]) };
  window.VIEW = VIEW; window.BG = BG;
  window.TIMELINE = { fps, duration: 1, shots: [shot], textures: { [P.tex]: window.CHAR_ASSETS + P.file } };
})();
