"""Independent check of the delivered MP4 (reads the encoded file, not the render inputs).
Measures, per video frame: audio loudness (from the MP4's audio track) and how much dark open-mouth
area is visible (pixels in a box around the mouth that are dark red/brown like the painted mouth interior).
Writes checks/sync-plot.png data (checks/sync.csv) and prints summary numbers."""
import subprocess, json, sys
import numpy as np
from scipy import ndimage as ndi

MP4 = 'talking-sample.mp4'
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
dark = np.zeros(n)
for a, b, (x0, y0, x1, y1) in boxes:
    for f in range(a, min(b, n)):
        c = V[f, y0:y1, x0:x1].astype(np.int16)
        r, g, bl = c[..., 0], c[..., 1], c[..., 2]
        # painted mouth interior only: deep red-brown (r > 2g+10, g < 40). Skin, the closed lip line and the
        # dark-brown hair all fail this test; teeth/tongue are not counted, so this under-counts big openings.
        m = (r < 125) & (g < 40) & (r > 2 * g + 10) & (r >= bl)
        dark[f] = m.sum()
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
    'max_dark_px': int(dark.max()), 'distinct_mouth_area_levels(bins of 300px)': int(len(np.unique((dark // 300).astype(int)))),
}
np.savetxt('checks/sync.csv', np.c_[np.arange(n), np.arange(n) / FPS, db, dark], delimiter=',', header='frame,t,audio_db,mouth_dark_px', fmt=['%d', '%.3f', '%.2f', '%d'], comments='')
print(json.dumps(res, indent=1))
json.dump(res, open('checks/sync-summary.json', 'w'), indent=1)
