"""Audio-driven lip-sync track for the Rafie talking sample (local, no network).

Inputs:  work/voice.wav (final mono voice), work/asr/voice.json (mlx_whisper word timestamps)
Output:  src/lipsync.js  (window.LIPSYNC = per-frame mouth parameters + word timings for captions)
         work/lipsync-debug.json

Method (a small, transparent version of what tools like Rhubarb do):
 1. Word timings come from Whisper. Each word's edges are tightened to where the voice energy is really on.
 2. Each word is split into phonemes from the hand-written lexicon below (ARPAbet), with vowels getting
    more time than consonants, and every phoneme is mapped to a mouth shape (viseme).
 3. The mouth opening is then scaled by the real loudness envelope of the audio, and lips are forced
    shut on M/B/P and in silences. The result is smoothed (co-articulation) and led by one frame,
    because a mouth that moves slightly before the sound reads as in sync.
"""
import json, sys, wave
import numpy as np
from scipy import ndimage as ndi

FPS = 30
LEAD = 1.0 / FPS            # mouth leads the sound by one frame
WAV, ASR = 'work/voice.wav', 'work/asr/voice.json'

# word -> phonemes (ARPAbet, stress dropped). "IT" is spoken as the letters I.T.
# v3: vowels carry ARPAbet stress (1 = stressed, 2 = secondary, 0 = unstressed; none = one-syllable word), see STRESS
LEX = {
    'okay': 'OW2 K EY1', 'i': 'AY', 'made': 'M EY D', 'it': 'IH T', 'sydney': 'S IH1 D N IY0',
    'hi': 'HH AY', "i'm": 'AY M', 'rafie': 'R AA1 F IY0', 'rafi': 'R AA1 F IY0', 'from': 'F R AH0 M',
    'bali': 'B AA1 L IY0', 'study': 'S T AH1 D IY0', 'it_letters': 'AY2 T IY1', 'and': 'AE N D',
    'have': 'HH AE V', 'no': 'N OW', 'idea': 'AY0 D IY1 AH0', 'where': 'W EH R', 'the': 'DH AH0',
    'bus': 'B AH S', 'is': 'IH Z',
}
# v3: stressed syllables open further, unstressed ones less, so the jaw has a beat instead of a plateau
STRESS = {'1': 1.12, '2': 0.92, '0': 0.72, '': 1.0}
# viseme parameters: open (jaw+lips, 0..1), wide (-1 round .. +1 spread), teeth (upper teeth shown 0..1),
# tongue (0..1), press (lips pressed shut 0..1)
VIS = {
    'rest': (0.00, 0.0, 0.0, 0.0, 0.0),
    'MBP':  (0.00, 0.1, 0.0, 0.0, 1.0),
    # v3: vowels open further (EE 0.50 -> 0.62, OH 0.76 -> 0.86) and consonants close down more
    # (TDN 0.34 -> 0.20, KG 0.45 -> 0.30, FV 0.18 -> 0.10, CH 0.32 -> 0.22), so every syllable has a visible
    # open-close beat on top of the bigger jaw in rig.js. v2 values in brackets. Closures unchanged.
    'AA':   (1.00, 0.20, 0.85, 0.75, 0.0), # AA AH AE AY AW          [1.00, .., tongue 0.6]
    'EE':   (0.62, 1.00, 1.0, 0.45, 0.0),  # IY IH EY EH             [0.50, .., tongue 0.3]
    'OO':   (0.36, -1.0, 0.1, 0.2, 0.0),   # UW UH W                 [0.34, .., tongue 0.0]
    'OH':   (0.86, -0.8, 0.4, 0.5, 0.0),   # OW AO OY                [0.76, .., tongue 0.3]
    'FV':   (0.10, 0.35, 1.0, 0.0, 0.3),   #                         [0.18]
    'TDN':  (0.20, 0.55, 0.95, 0.8, 0.0),  # T D N L S Z DH TH       [0.34]
    'KG':   (0.30, 0.25, 0.75, 0.4, 0.0),  # K G HH NG Y R           [0.45]
    'CH':   (0.22, -0.45, 1.0, 0.3, 0.0),  # CH JH SH ZH             [0.32]
}
PH2VIS = {}
for p in 'AA AH AE AY AW'.split(): PH2VIS[p] = 'AA'
for p in 'IY IH EY EH ER'.split(): PH2VIS[p] = 'EE'
for p in 'UW UH W'.split(): PH2VIS[p] = 'OO'
for p in 'OW AO OY'.split(): PH2VIS[p] = 'OH'
for p in 'M B P'.split(): PH2VIS[p] = 'MBP'
for p in 'F V'.split(): PH2VIS[p] = 'FV'
for p in 'T D N L S Z DH TH'.split(): PH2VIS[p] = 'TDN'
for p in 'K G HH NG Y R'.split(): PH2VIS[p] = 'KG'
for p in 'CH JH SH ZH'.split(): PH2VIS[p] = 'CH'
VOWELS = set('AA AH AE AY AW IY IH EY EH ER UW UH OW AO OY'.split())
DIPH = {'AY': ('AA', 'EE'), 'EY': ('EE', 'EE'), 'OW': ('OH', 'OO'), 'AW': ('AA', 'OO'), 'OY': ('OH', 'EE')}


def load_audio(path):
    w = wave.open(path); sr = w.getframerate(); n = w.getnframes(); ch = w.getnchannels()
    x = np.frombuffer(w.readframes(n), np.int16).astype(np.float32) / 32768
    if ch > 1: x = x.reshape(-1, ch).mean(1)
    return x, sr


def main():
    x, sr = load_audio(WAV)
    dur = len(x) / sr
    hop = 0.005; win = int(0.025 * sr); hs = int(hop * sr)
    nH = int(dur / hop) + 1
    rms = np.array([np.sqrt(np.mean(x[i * hs:i * hs + win] ** 2) + 1e-12) for i in range(nH)])
    db = 20 * np.log10(rms + 1e-9); peak = np.percentile(db, 99)
    voiced = db > peak - 32
    asr = json.load(open(ASR))
    words = []
    for s in asr['segments']:
        for w in s['words']:
            words.append({'text': w['word'].strip(), 'start': w['start'], 'end': w['end']})
    # tighten each word to the voiced frames inside it (Whisper word edges are +-100 ms)
    for i, w in enumerate(words):
        a, b = int(w['start'] / hop), min(nH - 1, int(w['end'] / hop))
        idx = np.nonzero(voiced[a:b + 1])[0]
        if len(idx):
            w['s'] = (a + idx[0]) * hop; w['e'] = (a + idx[-1]) * hop + 0.025
        else:
            w['s'], w['e'] = w['start'], w['end']
    # phonemes laid out inside each word, weighted by type
    phones = []
    for i, w in enumerate(words):
        key = w['text'].lower().strip('.,!?')
        if key == 'it' and i > 0 and words[i - 1]['text'].lower().startswith('study'): key = 'it_letters'
        if key not in LEX: sys.exit(f'lexicon is missing "{key}"')
        raw = LEX[key].split()
        ph = [p.rstrip('012') for p in raw]
        st = [STRESS[p[len(q):]] for p, q in zip(raw, ph)]
        wt = np.array([2.4 if p in DIPH else 2.0 if p in VOWELS else 0.8 if p in ('T', 'D', 'K', 'G', 'B', 'P') else 1.0 for p in ph])
        edges = w['s'] + np.concatenate([[0], np.cumsum(wt)]) / wt.sum() * (w['e'] - w['s'])
        w['phones'] = []
        for p, k, t0, t1 in zip(ph, st, edges[:-1], edges[1:]):
            if p in DIPH:   # two mouth shapes across a diphthong
                m = t0 + (t1 - t0) * 0.55
                phones += [(t0, m, DIPH[p][0], p, k), (m, t1, DIPH[p][1], p, k)]
            else:
                phones.append((t0, t1, PH2VIS[p], p, k))
            w['phones'].append([p, round(t0, 3), round(t1, 3)])
    # per-hop target parameters
    tgt = np.zeros((nH, 5), np.float32)
    for t0, t1, v, p, k in phones:
        a, b = int(t0 / hop), int(np.ceil(t1 / hop))
        tgt[a:b] = VIS[v]
        tgt[a:b, 0] *= k
    # loudness drives how far the jaw actually opens
    env = ndi.gaussian_filter1d(np.clip((db - (peak - 32)) / 26, 0, 1), 2)
    gain = 0.45 + 0.7 * env
    tgt[:, 0] *= gain
    # v3: soft knee above 1.0 so the loudest stressed vowels stay a big "ah" and never become a gape
    tgt[:, 0] = np.where(tgt[:, 0] > 1.0, 1.0 + (tgt[:, 0] - 1.0) * 0.45, tgt[:, 0])
    # co-articulation: smooth (~35 ms), but keep M/B/P closures and silences shut
    sm = ndi.gaussian_filter1d(tgt, 7, axis=0)   # sigma 7 hops = 35 ms
    # v3: the opening itself is smoothed less (sigma 4.5 hops = 22 ms) so the syllable beats survive
    sm[:, 0] = ndi.gaussian_filter1d(tgt[:, 0], 4.5)
    press = sm[:, 4]
    sm[:, 0] *= np.clip(1 - 1.6 * press, 0, 1)
    sil = ndi.gaussian_filter1d((~ndi.binary_dilation(voiced, iterations=8)).astype(np.float32), 6)
    sm[:, 0] *= 1 - sil; sm[:, 2] *= 1 - sil; sm[:, 3] *= 1 - sil
    # sample at video frame times (with lead)
    nF = int(round(dur * FPS)) + FPS
    frames = []
    closure = np.zeros(nH, np.float32)          # raw M/B/P closures, before smoothing
    for t0, t1, v, p, k in phones:
        if v == 'MBP': closure[int(t0 / hop):int(np.ceil(t1 / hop))] = 1
    for f in range(nF):
        t = f / FPS + LEAD; k = min(nH - 1, max(0, int(round(t / hop))))
        row = sm[k].copy()
        # a closure shorter than a frame must still be seen: if one touches this frame's time slot, shut the lips
        a, b = max(0, int((t - 0.5 / FPS) / hop)), min(nH, int((t + 0.5 / FPS) / hop) + 1)
        if closure[a:b].any(): row[0] = min(row[0], 0.03); row[4] = 1.0
        frames.append([round(float(v), 4) for v in row])
    # per-frame loudness (no lead) for verification
    loud = [round(float(env[min(nH - 1, int(round(f / FPS / hop)))]), 4) for f in range(nF)]
    cap = [{'w': w['text'], 's': round(w['s'], 3), 'e': round(w['e'], 3)} for w in words]
    out = {'fps': FPS, 'audioDuration': round(dur, 3), 'leadSec': LEAD, 'params': ['open', 'wide', 'teeth', 'tongue', 'press'],
           'frames': frames, 'words': cap}
    open('src/lipsync.js', 'w').write('// generated by src/lipsync.py - do not edit by hand\nwindow.LIPSYNC = ' + json.dumps(out) + ';\n')
    json.dump({'words': words, 'loud': loud, 'peak_db': float(peak)}, open('work/lipsync-debug.json', 'w'), indent=1)
    print(f'audio {dur:.2f}s, {len(words)} words, {len(phones)} mouth segments, {nF} frames')
    for w in words: print(f"  {w['text']:<8} {w['s']:.2f}-{w['e']:.2f}  {' '.join(p[0] for p in w['phones'])}")


if __name__ == '__main__':
    main()
