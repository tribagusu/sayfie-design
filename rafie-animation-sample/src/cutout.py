"""Cut option A (full body + face inset) out of face-body-options-v3.png.
Background is a smooth dark-teal gradient, so we fit a polynomial background model
and pull a soft matte from colour distance, then un-mix the teal from edge pixels."""
import sys, numpy as np
from scipy import ndimage as ndi
sys.path.insert(0, 'src'); import imgio
src = imgio.read('assets/source-face-body-options-v3.png').astype(np.float32)
H, W, _ = src.shape

def fit_bg(img, known):
    ys, xs = np.nonzero(known)
    x = xs / W; y = ys / H
    A = np.stack([np.ones_like(x), x, y, x*x, y*y, x*y, x**3, y**3, x*x*y, x*y*y], 1)
    yy, xx = np.mgrid[0:H, 0:W]; X = xx / W; Y = yy / H
    Af = np.stack([np.ones_like(X), X, Y, X*X, Y*Y, X*Y, X**3, Y**3, X*X*Y, X*Y*Y], -1)
    out = np.zeros_like(img)
    for c in range(3):
        coef, *_ = np.linalg.lstsq(A, img[ys, xs, c], rcond=None)
        out[..., c] = Af @ coef
    return out

def matte(box, extra_known=None, t0=16, t1=46, name='x'):
    x0, y0, x1, y1 = box
    r, g, b = src[..., 0], src[..., 1], src[..., 2]
    crude = (b > r + 25) & (g > r + 10) & (r < 60)       # teal-ish and dark
    region = np.zeros((H, W), bool); region[max(0,y0-60):min(H,y1+60), max(0,x0-60):min(W,x1+60)] = True
    known = crude & region
    if extra_known is not None: known &= extra_known
    bg = fit_bg(src, known)
    for _ in range(2):
        d = np.linalg.norm(src - bg, axis=-1)
        known = region & (d < 10) & crude
        if extra_known is not None: known &= extra_known
        bg = fit_bg(src, known)
    d = np.linalg.norm(src - bg, axis=-1)
    a = np.clip((d - t0) / (t1 - t0), 0, 1)
    sub = np.zeros((H, W), bool); sub[y0:y1, x0:x1] = True
    a *= sub
    core = ndi.binary_fill_holes(a > 0.5)
    lab, n = ndi.label(core); sizes = ndi.sum(core, lab, range(1, n+1))
    keep = lab == (1 + int(np.argmax(sizes)))
    keep = ndi.binary_fill_holes(keep)
    near = ndi.binary_dilation(keep, iterations=3)
    a = np.where(keep, 1.0, np.where(near, a, 0.0))
    # un-mix background from soft edge pixels
    aa = np.maximum(a, 1e-3)[..., None]
    fg = (src - (1 - aa) * bg) / aa
    fg = np.where(a[..., None] > 0.995, src, fg)
    # for very transparent pixels pull colour from nearest solid pixel to avoid noise
    idx = ndi.distance_transform_edt(a < 0.6, return_distances=False, return_indices=True)
    solid = src[idx[0], idx[1]]
    w = np.clip((a - 0.15) / 0.5, 0, 1)[..., None]
    fg = np.where(a[..., None] < 0.65, w * np.clip(fg, 0, 255) + (1 - w) * solid, fg)
    if name == 'rafie-A-body':
        # floor shadow near the feet is dark teal; sandals and skin are not
        feet = np.zeros((H, W), bool); feet[y0+800:y1, x0:x1] = True
        r_, g_, b_ = src[..., 0], src[..., 1], src[..., 2]
        teal = np.clip(((b_ - r_) - 8) / 14, 0, 1)
        a = np.where(feet, a * (1 - teal), a)
    if name == 'rafie-A-bust':
        # stay inside the rounded inset frame (white outline) by a few px
        yy, xx = np.mgrid[0:H, 0:W]
        fx0, fy0, fx1, fy1, rad = 428, 163, 697, 574, 22
        cx = np.clip(xx, fx0 + rad, fx1 - rad); cy = np.clip(yy, fy0 + rad, fy1 - rad)
        dist = rad - np.hypot(xx - cx, yy - cy)   # >0 inside
        a = a * np.clip((dist - 4) / 1.5, 0, 1)
    out = np.dstack([np.clip(fg, 0, 255), a * 255])[y0:y1, x0:x1]
    imgio.write(f'assets/{name}.png', out)
    return out, d[y0:y1, x0:x1]

# Full body A. The face inset frame starts at x~425, so exclude it from the bg fit.
known_ok = np.ones((H, W), bool); known_ok[:, 418:] = False; known_ok[:95, :] = False
body, d = matte((120, 96, 420, 1000), known_ok, name='rafie-A-body')
print('body', body.shape)
# Face inset A: inside the rounded frame (x 428..697, y 163..574).
known_ok2 = np.zeros((H, W), bool); known_ok2[166:571, 431:694] = True
bust, d2 = matte((431, 166, 694, 572), known_ok2, name='rafie-A-bust')
print('bust', bust.shape)
