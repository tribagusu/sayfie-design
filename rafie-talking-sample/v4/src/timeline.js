// v4: adds a 'mouthSmile' track per shot (how far the mouth corners lift). In v1-v3 the corners followed 'smile',
// which stays high nearly all the time, so with the painted smile line the mouth looked like a fixed grin. Now
// 'smile' only drives the eyes, cheeks and the speech interior (unchanged), and the lips rest almost straight,
// with three deliberate smiles: a friendly one on "Hi, I'm Rafie", a proud closed one after "I.T.", and v2's
// sheepish final smile with upper teeth. Nothing else changed.
// v3: this file is unchanged from v2 (the v3 change is only the speech mouth: src/rig.js and src/lipsync.py).
// Rafie talking sample v2 - the performance. v2 changes only the smile keys (bigger, softer, more varied) and
// adds a 'grin' track (lips part to show the upper teeth in the final smile). Head, eyes, brows, camera unchanged.
// Rafie talking sample - the performance. Edit key lists to re-time the acting.
// Keys are [time_in_seconds, value], eased between keys. The MOUTH is not keyed here: it comes from
// src/lipsync.js (generated from the voice audio). Word times below come from the same file.
// Units: yaw/pitch = turn amount (rig range), roll = radians, gaze = fraction of iris radius
// (x: + = screen right, y: + = down), smile/brow = 0..1+ of rig range.
(() => {
  const Wd = window.LIPSYNC.words;
  const at = i => Wd[i].s;          // spoken start of word i (0-based), handy for hand keys
  // script spelling for captions (same 22 words Whisper heard, in order)
  const SCRIPT = "Okay. I made it. | Sydney! | Hi, I'm Rafie, from Bali. | I study I.T. | And I have no idea where the bus is.";
  const phrases = SCRIPT.split('|').map(s => s.trim().split(/\s+/));
  let k = 0; const captions = phrases.map(ws => ({ words: ws.map(w => ({ w, s: Wd[k].s, e: Wd[k++].e })) }));
  captions.forEach((c, i) => { c.show = c.words[0].s - 0.05; c.hide = i + 1 < captions.length ? captions[i + 1].words[0].s - 0.06 : 99; });
  if (k !== Wd.length) throw new Error('caption words != spoken words');

  const CUT = 5.4;   // in the pause after "Bali."
  window.TIMELINE = {
    fps: 30, duration: 10.0, captionY: 1600, captions,
    shots: [
      {
        // SHOT 1 - medium close-up in the arrivals hall. Looking around, then to us: "Okay. I made it. Sydney! Hi, I'm Rafie, from Bali."
        name: 'medium', start: 0, end: CUT,
        place: { x: -24, y: 236, s: 4.2 },
        bg: { tex: 'mid', scale: 1.4, x: -190, y: -450, drift: -5 },
        camera: { zoom: [[0, 1.0], [CUT, 1.075]], cx: [[0, 520]], cy: [[0, 980]] },
        yaw:   [[0, 0.55], [0.75, 0.5], [1.05, -0.05], [1.35, 0], [2.0, 0.08], [2.35, -0.06], [3.0, 0], [CUT, 0]],
        pitch: [[0, -0.4], [0.75, -0.35], [1.1, 0.05], [1.4, 0], [at(4) - 0.1, 0.05], [at(4) + 0.12, -0.32], [2.75, -0.05],
                [3.6, 0], [at(7), 0.0], [at(7) + 0.18, 0.28], [at(7) + 0.45, 0], [at(9) - 0.05, 0], [at(9) + 0.12, 0.2], [at(9) + 0.4, 0.02], [CUT, 0]],
        roll:  [[0, -0.02], [1.0, -0.02], [1.6, 0.01], [at(5) - 0.15, 0.0], [at(5) + 0.25, 0.045], [4.4, 0.03], [CUT, 0.025]],
        gazeX: [[0, 0.55], [0.82, 0.55], [0.98, 0.0], [CUT, 0]],
        gazeY: [[0, -0.3], [0.82, -0.3], [0.98, 0.0], [CUT, 0]],
        blinks: [0.9, 2.78, 4.98],
        // v1: [[0, 0.35], [0.8, 0.3], [1.5, 0.7], [at(4), 0.8], [at(4) + 0.35, 1.15], [3.1, 0.95], [CUT, 0.9]]
        // v2: relief grows on "I made it", a big smile on "Sydney!", warm on "Hi, I'm Rafie", settles a bit on "from Bali"
        smile: [[0, 0.3], [0.75, 0.3], [1.65, 0.85], [at(4) - 0.1, 0.95], [at(4) + 0.45, 1.4], [3.05, 1.15],
                [at(5) + 0.25, 1.3], [at(7) + 0.2, 1.2], [at(9) - 0.1, 1.0], [at(9) + 0.45, 1.2], [CUT, 1.1]],
        // v4: resting lips almost straight (the founder marked the "Sydney!" pause); a friendly smile on "Hi, I'm Rafie"
        mouthSmile: [[0, 0.15], [1.65, 0.25], [at(4), 0.25], [3.05, 0.25], [at(5) + 0.05, 0.6], [at(7) + 0.2, 0.75],
                     [at(9) - 0.1, 0.35], [CUT, 0.3]],
        brow:  [[0, 0.5], [0.8, 0.45], [1.3, 0.25], [at(4) - 0.15, 0.3], [at(4) + 0.08, 1.0], [2.75, 0.45], [at(5), 0.5], [at(5) + 0.3, 0.65], [4.2, 0.3], [CUT, 0.3]],
        breathExtra: [[0, 0], [0.15, 0], [0.45, 0.6], [0.9, 0], [CUT, 0]]
      },
      {
        // SHOT 2 - close-up: "I study I.T. And I have no idea where the bus is." Sheepish, glances off, back to us.
        name: 'closeup', start: CUT, end: 10.0,
        place: { x: -150, y: -24, s: 5.1 },
        bg: { tex: 'soft', scale: 1.5, x: -330, y: -230, drift: 6 },
        camera: { zoom: [[CUT, 1.0], [10.0, 1.035]], cx: [[CUT, 540]], cy: [[CUT, 860]] },
        yaw:   [[CUT, -0.05], [at(10), -0.05], [at(12), 0.05], [6.7, 0], [at(18) - 0.05, 0], [at(18) + 0.35, 0.55], [at(21), 0.55], [9.25, -0.05], [9.6, 0], [10, 0]],
        pitch: [[CUT, 0], [at(12) - 0.05, 0], [at(12) + 0.15, 0.25], [at(12) + 0.45, 0], [at(16) - 0.1, 0], [at(16) + 0.15, -0.15], [at(18), 0], [9.3, 0], [9.5, 0.22], [9.8, 0.05], [10, 0.05]],
        roll:  [[CUT, 0.02], [6.5, 0.02], [at(13), -0.01], [at(13) + 0.4, -0.045], [at(18), -0.04], [9.2, -0.02], [9.6, 0.035], [10, 0.04]],
        gazeX: [[CUT, 0], [at(18) - 0.12, 0], [at(18) + 0.02, 0.6], [at(21) + 0.05, 0.6], [9.12, 0.0], [10, 0]],
        gazeY: [[CUT, 0], [at(18) - 0.12, 0], [at(18) + 0.02, -0.2], [at(21) + 0.05, -0.2], [9.12, 0.0], [10, 0]],
        blinks: [6.72, 9.2],
        // v1: [[CUT, 0.85], [at(12), 1.0], [6.9, 0.9], [at(13), 0.55], [at(16), 0.3], [8.8, 0.35], [9.25, 0.6], [9.55, 1.15], [10, 1.2]]
        // v2: proud smile on "I.T.", fades into the worry on "no idea", then a bigger sheepish smile with upper teeth
        smile: [[CUT, 1.1], [at(12) + 0.1, 1.35], [6.95, 1.1], [at(13) + 0.1, 0.7], [at(16), 0.35], [8.8, 0.35], [9.2, 0.6], [9.62, 1.35], [10, 1.45]],
        // v4: a proud closed smile in the pause after "I.T.", near-flat through the worry, then v2's sheepish final smile
        mouthSmile: [[CUT, 0.3], [at(12), 0.45], [6.85, 0.95], [7.12, 0.9], [at(13) + 0.15, 0.35], [at(16), 0.1], [9.2, 0.15],
                     [9.62, 1.35], [10, 1.45]],
        // v2: lips part a little (source px) in the final sheepish smile so the upper teeth show; closed everywhere else
        grin: [[CUT, 0], [9.28, 0], [9.78, 5.0], [10, 5.2]],
        brow:  [[CUT, 0.3], [at(12) - 0.1, 0.3], [at(12) + 0.1, 0.75], [6.9, 0.35], [at(13), 0.5], [at(16), 1.05], [8.6, 0.85], [9.2, 0.6], [9.55, 0.9], [10, 0.5]],
        // small shrug with the sheepish smile at the end
        breathExtra: [[CUT, 0], [6.6, 0], [6.95, 0.45], [7.3, 0], [9.2, 0], [9.5, 1.0], [9.85, 0.3], [10, 0.2]]
      }
    ]
  };
})();
