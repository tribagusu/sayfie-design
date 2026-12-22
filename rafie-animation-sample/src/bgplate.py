"""Remove the older (glasses) Rafie from the v2 airport still and make two background plates.
The removal is a hand-drawn generous polygon + harmonic (Laplace) fill + matched grain.
The new character is composited on top and covers most of the filled area."""
import sys, json, numpy as np
from scipy import ndimage as ndi
from scipy.sparse import lil_matrix, csr_matrix
from scipy.sparse.linalg import spsolve
sys.path.insert(0, 'src'); import imgio
im = imgio.read('assets/source-v2-01-arrivals.png').astype(np.float32)
H, W, _ = im.shape
poly = json.load(open('src/old-rafie-polygon.json'))['points']

def poly_mask(pts, H, W):
    yy, xx = np.mgrid[0:H, 0:W]; inside = np.zeros((H, W), bool)
    n = len(pts); j = n - 1
    for i in range(n):
        xi, yi = pts[i]; xj, yj = pts[j]
        cond = ((yi > yy) != (yj > yy)) & (xx < (xj - xi) * (yy - yi) / (yj - yi + 1e-9) + xi)
        inside ^= cond; j = i
    return inside

mask = poly_mask(poly, H, W)
if '--overlay' in sys.argv:
    o = im.copy(); o[mask] = o[mask] * 0.4 + np.array([255, 0, 120]) * 0.6
    imgio.write('work/bg_polygon_overlay.png', o); sys.exit()

def harmonic_fill(img, mask):
    idx = -np.ones(mask.shape, int); ys, xs = np.nonzero(mask); idx[ys, xs] = np.arange(len(ys))
    n = len(ys); A = lil_matrix((n, n)); out = img.copy()
    B = np.zeros((n, img.shape[2]))
    for k, (y, x) in enumerate(zip(ys, xs)):
        A[k, k] = 4
        for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
            yy, xx = min(max(y+dy,0),H-1), min(max(x+dx,0),W-1)
            if mask[yy, xx]: A[k, idx[yy, xx]] -= 1
            else: B[k] += img[yy, xx]
    A = csr_matrix(A)
    for c in range(img.shape[2]): out[ys, xs, c] = spsolve(A, B[:, c])
    return out

def mirror_fill(img, mask):
    # per row: reflect the pixels just outside the hole into it from both sides, cross-faded in the middle
    out = img.copy()
    for y in range(H):
        xs = np.nonzero(mask[y])[0]
        if not len(xs): continue
        runs = np.split(xs, np.nonzero(np.diff(xs) > 1)[0] + 1)
        for r in runs:
            Lx, Rx = r[0], r[-1]
            for x in r:
                dl, dr = x - Lx + 1, Rx - x + 1
                xl, xr = max(Lx - dl, 0), min(Rx + dr, W - 1)
                w = dl / (dl + dr); w = np.clip((w - 0.3) / 0.4, 0, 1); w = w * w * (3 - 2 * w)
                out[y, x] = (1 - w) * img[y, xl] + w * img[y, xr]
    return out

harm = harmonic_fill(im, mask)
mir = mirror_fill(im, mask)
mir = ndi.gaussian_filter(mir, (2.0, 1.0, 0))
# keep mirrored detail but take low frequencies from the harmonic solution (no seams/brightness jumps)
filled = np.where(mask[..., None], harm + (mir - ndi.gaussian_filter(mir, (6, 6, 0))) * 0.9 + (ndi.gaussian_filter(mir, (6, 6, 0)) - harm) * 0.55, im)
# matched grain: high-pass of nearby floor/background, tiled with an offset copy from the right side
# fine speckle only (granite floor); no structure is copied, so no ghosting
hp = im - ndi.gaussian_filter(im, (1.5, 1.5, 0))
floor_std = hp[1100:1600, 600:900].std()
rng = np.random.default_rng(7)
noise = ndi.gaussian_filter(rng.standard_normal((H, W)), 0.7); noise *= floor_std / noise.std()
yy = np.mgrid[0:H, 0:W][0]
floorw = np.clip((yy - 860) / 120, 0, 1)
soft = ndi.gaussian_filter(mask.astype(float), 3)
filled = filled + (noise * soft * floorw)[..., None] * 0.6
imgio.write('assets/bg-arrivals-clean.png', filled)
# close-up plate: right-hand windows/sign, well away from where old Rafie stood
crop = im[60:60+700, 556:556+394] if 556+394 <= W else im[60:760, W-394:W]
imgio.write('assets/bg-closeup-source-crop.png', crop)
print('mask px', int(mask.sum()))
