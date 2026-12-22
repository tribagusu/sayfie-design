"""Independent check of the delivered MP4 (reads the encoded file, not the render inputs).
Measures, per video frame: audio loudness (from the MP4's audio track) and how much dark open-mouth
area is visible (pixels in a box around the mouth that are dark red/brown like the painted mouth interior).
Writes checks/sync-plot.png data (checks/sync.csv) and prints summary numbers.
v2/v3: usage  verify.py [mp4] [tag]  - also counts visible upper-teeth pixels per frame, so v1 and v2 can be compared
with the same measure (python -I src/verify.py ../v2/talking-sample-v2.mp4 v2 / talking-sample-v3.mp4 v3)."""
import subprocess, json, sys
import numpy as np
from scipy import ndimage as ndi

MP4 = sys.argv[1] if len(sys.argv) > 1 else 'talking-sample-v3.mp4'
TAG = sys.argv[2] if len(sys.argv) > 2 else 'v3'
FPS, W, H = 30, 1080, 1920
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', MP4, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
V = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3)
au = subprocess.run(['ffmpeg', '-v', 'error', '-i', MP4, '-ac', '1', '-ar', '48000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
A = np.frombuffer(au, np.int16).astype(np.float32) / 32768
n = V.shape[0]
spf = 48000 // FPS
rms = np.array([np.sqrt(np.mean(A[i * spf:(i + 1) * spf] ** 2) + 1e-12) for i in range(n)])
db = 20 * np.log10(rms + 1e-9)
# mouth search boxes per shot (generous; covers head motion). shot 1 = frames 0..161, shot 2 = 162..299
boxes = [(0, 162, (380, 900, 820, 1300)), (162, n, (330, 800, 880, 1300))]
dark = np.zeros(n); teeth = np.zeros(n)
tboxes = [(440, 1000, 800, 1260), (400, 940, 800, 1200)]
for a, b, (x0, y0, x1, y1) in boxes:
    for f in range(a, min(b, n)):
        c = V[f, y0:y1, x0:x1].astype(np.int16)
        r, g, bl = c[..., 0], c[..., 1], c[..., 2]
        # painted mouth interior only: deep red-brown (r > 2g+10, g < 40). Skin, the closed lip line and the
        # dark-brown hair all fail this test; teeth/tongue are not counted, so this under-counts big openings.
        m = (r < 125) & (g < 40) & (r > 2 * g + 10) & (r >= bl)
        dark[f] = m.sum()
        # v2: upper teeth = bright, nearly neutral pixels (skin is orange, so r - b is large there)
        # counted only in a tighter box under the nose (the big box also holds the eye whites)
        tx0, ty0, tx1, ty1 = tboxes[0 if f < 162 else 1]
        t = c[ty0 - y0:ty1 - y0, tx0 - x0:tx1 - x0]
        teeth[f] = ((t[..., 0] > 175) & (t[..., 1] > 165) & (t[..., 2] > 140) & (t[..., 0] - t[..., 2] < 60)).sum()
# subtract each shot's closed-mouth baseline (static dark pixels such as the lip line, hair shadow, strap)
for a, b, _ in boxes:
    seg = dark[a:min(b, n)]; dark[a:min(b, n)] = np.clip(seg - np.percentile(seg, 5), 0, None)
lead = 1   # mouth is animated one frame ahead of the sound on purpose
speech = db > (np.percentile(db, 99) - 30)
corr = np.corrcoef(dark[:-lead], rms[lead:])[0, 1]
corr0 = np.corrcoef(dark, rms)[0, 1]
lags = {L: round(float(np.corrcoef(dark[max(0, -L):n - max(0, L)], rms[max(0, L):n - max(0, -L)])[0, 1]), 3) for L in range(-6, 7)}
sil = ~ndi.binary_dilation(speech, iterations=3)
res = {
    'frames': int(n), 'video_seconds': n / FPS, 'audio_seconds': round(len(A) / 48000, 3),
    'audio_peak_dbfs': round(float(20 * np.log10(np.abs(A).max())), 1),
    'speech_frames': int(speech.sum()),
    'mouth_open_frames(above_baseline>500px)': int((dark > 500).sum()),
    'mouth_open_frames_during_speech': int(((dark > 500) & speech).sum()),
    'mouth_open_frames_in_clear_silence': int(((dark > 500) & sil).sum()), 'clear_silence_frames': int(sil.sum()),
    'corr_mouth_vs_loudness_lag0': round(float(corr0), 3), 'corr_with_1frame_lead': round(float(corr), 3),
    'corr_by_lag(+ = mouth earlier)': lags,
    'max_dark_px': int(dark.max()),
    'open_area_px_mean_over_open_frames': round(float(dark[dark > 500].mean()), 1),
    'open_area_px_p90': round(float(np.percentile(dark[dark > 500], 90)), 1),
    'teeth_visible_frames(>150px)': int((teeth > 150).sum()),
    'teeth_px_mean_over_open_frames': round(float(teeth[dark > 500].mean()), 1),
    'teeth_px_max': int(teeth.max()),
    'teeth_visible_frames_in_clear_silence': int(((teeth > 150) & sil).sum()),
    'open_frames_in_clear_silence_list': [int(i) for i in np.nonzero((dark > 500) & sil)[0]], 'distinct_mouth_area_levels(bins of 300px)': int(len(np.unique((dark // 300).astype(int)))),
}
np.savetxt(f'checks/sync-{TAG}.csv', np.c_[np.arange(n), np.arange(n) / FPS, db, dark, teeth], delimiter=',', header='frame,t,audio_db,mouth_dark_px,teeth_px', fmt=['%d', '%.3f', '%.2f', '%d', '%d'], comments='')
print(json.dumps(res, indent=1))
json.dump(res, open(f'checks/sync-summary-{TAG}.json', 'w'), indent=1)
