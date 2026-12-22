"""v3: how TALL is the open mouth? Measured from the encoded MP4s (v2 and v3 with the same code).
Per frame, inside a generous mouth box, a pixel counts as "mouth opening" if it is not skin: the dark cavity, the
tongue, the lip rim (all much less green than the orange skin: g < 100 and r > 1.5 g) or the upper teeth (bright,
nearly neutral). The vertical opening = the tallest column of such pixels in the largest connected blob, minus the
closed-mouth baseline of that shot (the painted lip line). Also reported in phone points (1080 px video shown
390 pt wide, iPhone 14/15 class). usage: python -I src/opening.py ../v2/talking-sample-v2.mp4 talking-sample-v3.mp4"""
import subprocess, json, sys
import numpy as np
from scipy import ndimage as ndi
W, H = 1080, 1920
# boxes: below the nostrils, above the throat shadow (checked on mask overlays of f117, f121, f227, f296)
boxes = [(0, 162, (380, 1000, 820, 1252)), (162, 300, (330, 940, 880, 1255))]
def frames(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3)
def measure(V):
    hgt = np.zeros(len(V)); wid = np.zeros(len(V)); area = np.zeros(len(V))
    for a, b, (x0, y0, x1, y1) in boxes:
        for f in range(a, min(b, len(V))):
            c = V[f, y0:y1, x0:x1].astype(np.int16); r, g, bl = c[..., 0], c[..., 1], c[..., 2]
            cav = (r < 150) & (g < 70) & (r > 1.4 * g)                          # dark red-brown cavity and lip rim
            tongue = (r > 100) & (g < 120) & (r - g > 60) & (np.abs(g - bl) < 28)  # pink: unlike skin, g ~ b
            teeth = (r > 140) & (g > 125) & (bl > 105) & (r - bl < 75)          # light, nearly neutral
            m = cav | tongue | teeth
            lab, n = ndi.label(m)
            if n == 0: continue
            sz = ndi.sum(m, lab, range(1, n + 1)); k = 1 + int(np.argmax(sz)); blob = lab == k
            col = blob.sum(0); hgt[f] = col.max(); xs = np.nonzero(col)[0]; wid[f] = xs.max() - xs.min() + 1; area[f] = blob.sum()
        seg = slice(a, min(b, len(V)))
        for arr in (hgt, area): arr[seg] = np.clip(arr[seg] - np.percentile(arr[seg], 5), 0, None)
    return hgt, wid, area
out = {}; rows = []
# v4: generic A/B (default v3 vs v4): python -I src/opening.py ../v3/talking-sample-v3.mp4 talking-sample-v4.mp4 v3 v4
TA, TB = (sys.argv[3:5] if len(sys.argv) >= 5 else ['v3', 'v4'])
for tag, p in zip([TA, TB], sys.argv[1:3]):
    h, w, ar = measure(frames(p)); out[tag] = (h, w, ar)
h2, w2, a2 = out[TA]; h3, w3, a3 = out[TB]
op = (h2 > 6) | (h3 > 6)
PT = 390 / 1080
res = {
  'open_frames(either>6px)': int(op.sum()),
  'tallest_opening_px_'+TA+'_'+TB: [int(h2.max()), int(h3.max())],
  'p90_opening_px_'+TA+'_'+TB: [round(float(np.percentile(h2[op], 90)), 1), round(float(np.percentile(h3[op], 90)), 1)],
  'mean_opening_px_over_open_frames_'+TA+'_'+TB: [round(float(h2[op].mean()), 1), round(float(h3[op].mean()), 1)],
  'ratio_'+TB+'_over_'+TA+'_mean_height': round(float(h3[op].mean() / h2[op].mean()), 2),
  'ratio_'+TB+'_over_'+TA+'_p90_height': round(float(np.percentile(h3[op], 90) / np.percentile(h2[op], 90)), 2),
  'mean_width_px_over_open_frames_'+TA+'_'+TB: [round(float(w2[op].mean()), 1), round(float(w3[op].mean()), 1)],
  'mean_height_to_width_'+TA+'_'+TB: [round(float((h2[op] / np.maximum(w2[op], 1)).mean()), 3), round(float((h3[op] / np.maximum(w3[op], 1)).mean()), 3)],
  'frames_with_opening_over_40px_'+TA+'_'+TB: [int((h2 > 40).sum()), int((h3 > 40).sum())],
  'frames_with_opening_over_60px_'+TA+'_'+TB: [int((h2 > 60).sum()), int((h3 > 60).sum())],
  'tallest_opening_phone_pt_'+TA+'_'+TB: [round(h2.max() * PT, 1), round(h3.max() * PT, 1)],
}
np.savetxt(f'checks/opening-{TA}-{TB}.csv', np.c_[np.arange(len(h2)), h2, h3, w2, w3], delimiter=',', header=f'frame,height_{TA}_px,height_{TB}_px,width_{TA}_px,width_{TB}_px', fmt='%d', comments='')
json.dump(res, open(f'checks/opening-summary-{TA}-{TB}.json', 'w'), indent=1); print(json.dumps(res, indent=1))
