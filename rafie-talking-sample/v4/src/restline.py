"""v4 check: how curved is the CLOSED / resting lip line? Measured from the encoded MP4s, same code for v3 and v4.
For each closed-mouth frame, the dark lip line is traced per video column (sub-pixel centre of the darkest run in a
mouth box). Reported, in 1080x1920 video px:
  - sag: how far the middle of the line sits below the straight chord between its two ends (0 = straight line)
  - sag_pct: sag / line length (a curvature measure that does not depend on the shot zoom)
  - hook_L / hook_R: how much the outer 15% of the line at each end bends UP away from the chord direction (degrees;
    a hooked, upturned corner gives a large value)
  - centre_y: height of the line's middle (to check the mouth did not drift)
usage: python -I src/restline.py <a.mp4> <b.mp4> <tagA> <tagB> [frames, default: the closed frames listed below]"""
import subprocess, json, sys
import numpy as np
from scipy import ndimage as ndi
W, H = 1080, 1920
# closed / resting moments (mouth open = 0 in src/lipsync.js): start, "Sydney!" pause (founder's frame), before "Hi",
# after the cut, the proud pause after "I.T.", before the final smile, the end
FR = [6, 25, 84, 90, 160, 205, 210, 280, 117, 299]
boxes = [(0, 162, (400, 1045, 820, 1180)), (162, 300, (330, 975, 880, 1200))]   # below the nostrils
def frame(p, f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-vf', f'select=eq(n\\,{f})', '-frames:v', '1', '-f', 'rawvideo',
                          '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(H, W, 3).astype(np.float64)
def trace(img, f):
    x0, y0, x1, y1 = next(b for a, e, b in boxes if a <= f < e)
    c = img[y0:y1, x0:x1]; r, g = c[..., 0], c[..., 1]
    # lip line: dark and red-brown (skin is orange and bright): darkness score
    score = ndi.gaussian_filter(np.clip(150 - g, 0, None) * (r > 1.3 * g), 1.0)
    xs, ys = [], []
    for i in range(score.shape[1]):
        col = score[:, i]; j = int(col.argmax())
        if col[j] < 30: continue
        a, b = max(0, j - 4), min(len(col), j + 5); w = col[a:b]
        xs.append(x0 + i); ys.append(y0 + a + (w * np.arange(b - a)).sum() / w.sum())
    xs, ys = np.array(xs, float), np.array(ys)
    # keep the longest run of neighbouring columns (the line), drop specks
    br = np.nonzero((np.diff(xs) > 4) | (np.abs(np.diff(ys)) > 8))[0]
    segs = np.split(np.arange(len(xs)), br + 1); s = max(segs, key=len)
    return xs[s], ndi.gaussian_filter1d(ys[s], 2.0)
def metrics(xs, ys):
    p0, p1 = np.array([xs[0], ys[0]]), np.array([xs[-1], ys[-1]]); L = np.linalg.norm(p1 - p0); t = (p1 - p0) / L
    nrm = np.array([-t[1], t[0]])                      # points "down" in the image for a left-to-right chord
    dev = (np.c_[xs, ys] - p0) @ nrm                   # + = below the chord
    n = len(xs); k = max(4, int(0.15 * n))
    def end_angle(sl, sign):
        q = np.polyfit(xs[sl], ys[sl], 1)[0]; ang = np.degrees(np.arctan(q)) - np.degrees(np.arctan2(t[1], t[0]))
        return round(float(sign * -ang), 1)            # + = the end bends up (towards a smile)
    mid = n // 2
    return {'length': round(float(L), 1), 'sag': round(float(dev.max()), 1), 'sag_pct': round(float(100 * dev.max() / L), 2),
            'hook_L': end_angle(slice(0, k), -1), 'hook_R': end_angle(slice(n - k, n), 1),
            'centre_y': round(float(ys[mid]), 1), 'mean_y': round(float(ys.mean()), 1), 'ends': [[int(xs[0]), round(float(ys[0]), 1)], [int(xs[-1]), round(float(ys[-1]), 1)]]}
if __name__ == '__main__':
    A, B, TA, TB = sys.argv[1:5]
    fr = [int(v) for v in sys.argv[5].split(',')] if len(sys.argv) > 5 else FR
    res = {}
    for f in fr:
        res[f] = {TA: metrics(*trace(frame(A, f), f)), TB: metrics(*trace(frame(B, f), f))}
        a, b = res[f][TA], res[f][TB]
        print(f'f{f:03d}  sag {a["sag"]:5.1f} -> {b["sag"]:4.1f} px ({a["sag_pct"]:4.1f}% -> {b["sag_pct"]:3.1f}%)   '
              f'hook L/R {a["hook_L"]:5.1f}/{a["hook_R"]:5.1f} -> {b["hook_L"]:4.1f}/{b["hook_R"]:4.1f} deg   '
              f'mean y {a["mean_y"]} -> {b["mean_y"]}   centre y {a["centre_y"]} -> {b["centre_y"]}   length {a["length"]} -> {b["length"]}')
    json.dump(res, open(f'checks/restline-{TA}-{TB}.json', 'w'), indent=1)
