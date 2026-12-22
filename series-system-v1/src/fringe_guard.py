"""No-purple fringe guard for exported UI pixels (same idea as rafie-series/v1 hueguard, documented in design-system.md).
Anti-aliasing a red-family edge (coral, its shadow) into navy or cobalt creates 1-2 px mauve pixels. Those pixels are
re-hued in place: hue 248-291 -> 232 (navy/cobalt side), hue 292-335 -> 350 (coral side). Saturation and value are kept.
usage: python -I src/fringe_guard.py <png> [--mask <overlay.png>]
  --mask: only touch pixels where the overlay PNG has alpha > 0 (the UI and its shadows), dilated by 2 px.
          Without --mask the whole image is guarded (used for the board and the transparent overlays).
Purple = HSV hue 248-335 deg with saturation >= .20 and value >= .20."""
import sys, struct, subprocess
import numpy as np

def read(p):
    b = open(p, 'rb').read(33); w, h = struct.unpack('>II', b[16:24])
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(h, w, 4).copy()

def write(p, im, alpha):
    h, w = im.shape[:2]
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{w}x{h}', '-i', '-',
                    '-pix_fmt', 'rgba' if alpha else 'rgb24', '-frames:v', '1', p], input=im.tobytes(), check=True)

def guard(im, mask=None):
    rgb = im[..., :3].astype(np.float32) / 255
    mx = rgb.max(-1); mn = rgb.min(-1); d = mx - mn
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    hue = np.zeros_like(mx); nz = d > 1e-6
    hr = nz & (mx == r); hg = nz & (mx == g) & ~hr; hb = nz & ~hr & ~hg
    hue[hr] = (60 * ((g - b)[hr] / d[hr])) % 360; hue[hg] = 60 * ((b - r)[hg] / d[hg]) + 120; hue[hb] = 60 * ((r - g)[hb] / d[hb]) + 240
    sat = np.where(mx > 0, d / np.maximum(mx, 1e-6), 0)
    bad = (hue >= 248) & (hue <= 335) & (sat >= .20) & (mx >= .20)
    if mask is not None: bad &= mask
    if not bad.any(): return 0
    nh = np.where(hue < 292, 232.0, 350.0)[bad]
    v, s = mx[bad], sat[bad]
    c = v * s; hp = nh / 60; x = c * (1 - np.abs(hp % 2 - 1)); m = v - c
    out = np.zeros((len(nh), 3), np.float32); i = hp.astype(int) % 6
    for k, (a, bb, cc) in enumerate([(c, x, 0), (x, c, 0), (0, c, x), (0, x, c), (x, 0, c), (c, 0, x)]):
        sel = i == k
        out[sel] = np.stack([np.broadcast_to(a, c.shape)[sel], np.broadcast_to(bb, c.shape)[sel], np.broadcast_to(cc, c.shape)[sel]], -1)
    im[..., :3][bad] = np.clip((out + m[:, None]) * 255 + .5, 0, 255).astype(np.uint8)
    return int(bad.sum())

if __name__ == '__main__':
    p = sys.argv[1]; im = read(p); mask = None
    if '--mask' in sys.argv:
        a = read(sys.argv[sys.argv.index('--mask') + 1])[..., 3] > 0
        from scipy import ndimage as ndi
        mask = ndi.binary_dilation(a, iterations=2)
    n = guard(im, mask)
    has_alpha = struct.unpack('>B', open(p, 'rb').read(26)[25:26])[0] == 6
    if n: write(p, im, has_alpha)
    print(f'{p}: {n} fringe pixels re-hued' + (' (UI mask only)' if mask is not None else ''))
