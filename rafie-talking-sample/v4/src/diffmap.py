"""Where does v4 differ from v3? (was v2 vs v3) Reads both encoded MP4s, writes checks/v3-v4-diffmap.png (max per-pixel
difference over each shot, shot 1 left, shot 2 right) and prints the bounding box of clearly changed pixels.
Used to check that the edit stays inside the face (no new halo or edge changes at the silhouette)."""
import subprocess, json, numpy as np, sys
sys.path.insert(0, 'src'); import imgio
W, H = 1080, 1920
def frames(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3)
A, B = frames('../v3/talking-sample-v3.mp4'), frames('talking-sample-v4.mp4')   # v4: v3 vs v4
out, res = [], {}
for name, a, b in [('shot1', 0, 162), ('shot2', 162, 300)]:
    m = np.zeros((H, W), np.float32)
    for f in range(a, b):
        m = np.maximum(m, np.abs(A[f].astype(np.int16) - B[f].astype(np.int16)).max(-1))
    ys, xs = np.nonzero(m > 24)
    res[name] = {'changed_px_gt24': int(len(xs)), 'bbox_x': [int(xs.min()), int(xs.max())], 'bbox_y': [int(ys.min()), int(ys.max())]}
    out.append(np.repeat(np.clip(m * 3, 0, 255)[..., None], 3, -1))
imgio.write('checks/v3-v4-diffmap.png', np.concatenate(out, 1)[::2, ::2])
print(json.dumps(res))
