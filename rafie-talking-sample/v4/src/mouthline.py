"""v4: replace the painted smile crescent of the option-A face with a flatter resting lip line.

Founder feedback on v3: the closed / resting mouth is too curved (hooked, upturned corners, a permanent
painted smile). This script does a LOCAL texture repair, not an overlay:
  1. finds the painted mouth line in assets/tex-bust-4x.png (the 4x face texture, unchanged since v1),
  2. removes it, with its upper-lip shading and lower-lip highlight, by a harmonic (smooth membrane) fill
     from the surrounding skin,
  3. measures how the original line darkened / lit the skin (its cross-section, per colour channel),
  4. paints a new line with exactly that cross-section along a flatter curve (MOUTH below), with soft
     tapered ends instead of hooks,
  5. writes assets/tex-bust-4x-v4.png and puts the new curve into src/rig-landmarks.json/.js, so the
     shader's speech opening, jaw and lip-closure code all follow the new line.
Coordinates are "source px" of the 263x406 face inset, same as the shader (4x texture pixel i has its
centre at (i + 0.5) / 4).  Run from the v4 folder:  "$PY" -I src/mouthline.py
"""
import sys, json, numpy as np
from scipy import ndimage as ndi
from scipy.sparse import lil_matrix
from scipy.sparse.linalg import spsolve
sys.path.insert(0, 'src'); import imgio

# ---- the new resting line (edit here) ----
MOUTH = {
    'xL': 119.5, 'xR': 173.5,   # corners (v3 line ran ~118..175.5; the opening width is kept)
    'yL': 213.0, 'yR': 205.8,   # corner heights. v3: left ~211.4, right hook tip ~200.4 (raised ~5.4 px)
    'sag': 1.0,                 # px the middle sits below the straight chord: a slight, soft curve (v3: ~5.6)
}
S = 4.0                          # texture scale
SRC = 'assets/tex-bust-4x.png'
OUT = 'assets/tex-bust-4x-v4.png'

def new_curve():
    x0 = 0.5 * (MOUTH['xL'] + MOUTH['xR']); hw = 0.5 * (MOUTH['xR'] - MOUTH['xL'])
    c1 = (MOUTH['yR'] - MOUTH['yL']) / (2 * hw); c2 = -MOUTH['sag'] / hw ** 2
    c0 = 0.5 * (MOUTH['yL'] + MOUTH['yR']) + MOUTH['sag']
    return x0, hw, [c0, c1, c2, 0.0]

def yc(coef, x0, x):
    u = x - x0; return coef[0] + u * (coef[1] + u * (coef[2] + u * coef[3]))

tex = imgio.read(SRC, alpha=True).astype(np.float64)
Ht, Wt = tex.shape[:2]
rgb = tex[..., :3]; L = rgb.mean(-1)
X = (np.arange(Wt) + 0.5) / S; Y = (np.arange(Ht) + 0.5) / S
XX, YY = np.meshgrid(X, Y)

# ---- 1. find the old painted line: sub-pixel darkness centroid per texture column ----
old_x, old_y, old_k = [], [], []
v3fit = [211.1819563, -0.1969772, -0.0075163, -1.64e-05]   # v3 fit, only used as a search window
for i in range(int(116 * S), int(178 * S)):
    x = X[i]; yg = yc(v3fit, 147.0, min(max(x, 119), 174)) + 0.5
    j0, j1 = int((yg - 5) * S), int((yg + 5) * S)
    col = L[j0:j1, i]; ref = np.median(L[j0 - 12:j1 + 12, i])
    k = int(col.argmin())
    if ref - col[k] < 22: continue               # no line here
    a, b = max(0, k - 4), min(len(col), k + 5)
    w = np.clip(ref - col[a:b] - 8, 0, None)
    old_x.append(x); old_y.append((j0 + a + (w * np.arange(b - a)).sum() / w.sum() + 0.5) / S); old_k.append(ref - col[k])
old_x, old_y = np.array(old_x), ndi.gaussian_filter1d(np.array(old_y), 2.0)
oxL, oxR = old_x.min(), old_x.max()
print(f'old line: x {oxL:.2f}..{oxR:.2f}, y at ends {old_y[0]:.2f} / {old_y[-1]:.2f}, lowest {old_y.max():.2f}')

def old_line_y(x): return np.interp(x, old_x, old_y)

# ---- 2. clean-up mask around the old line (upper-lip shade above, highlight below), round caps ----
UP_, DN_ = 4.2, 3.6          # src px above / below the old line centre
d_old = YY - old_line_y(np.clip(XX, oxL, oxR))
inside_x = (XX >= oxL) & (XX <= oxR)
mask = inside_x & (d_old > -UP_) & (d_old < DN_)
for (ex, ey) in ((oxL, old_y[0]), (oxR, old_y[-1])):
    dx = XX - ex; dy = YY - ey - (DN_ - UP_) / 2
    mask |= (dx / 3.4) ** 2 + (dy / (0.5 * (UP_ + DN_))) ** 2 < 1.0
# the painted smile also has soft crease / dimple shading just beyond both hooked ends (above-outside the
# corners); a neutral mouth should not keep it, so those spots are refilled too (ellipses: cx, cy, rx, ry)
CREASES = [(117.0, 207.5, 4.6, 6.4), (177.6, 198.6, 5.8, 6.0)]
for (cx, cy, rx, ry) in CREASES:
    mask |= ((XX - cx) / rx) ** 2 + ((YY - cy) / ry) ** 2 < 1.0
mask = ndi.binary_dilation(mask, iterations=1)

# ---- 3. harmonic fill (Laplace equation, boundary = surrounding painting) ----
def harmonic_fill(img, m):
    out = img.copy(); idx = -np.ones(m.shape, int); pts = np.argwhere(m); idx[m] = np.arange(len(pts))
    A = lil_matrix((len(pts), len(pts))); B = np.zeros((len(pts), img.shape[2]))
    for n, (j, i) in enumerate(pts):
        A[n, n] = 4
        for dj, di in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            jj, ii = j + dj, i + di
            if m[jj, ii]: A[n, idx[jj, ii]] = -1
            else: B[n] += img[jj, ii]
    A = A.tocsr()
    for c in range(img.shape[2]): out[..., c][m] = spsolve(A, B[:, c])
    return out
clean = harmonic_fill(rgb, mask)
# the membrane fill is smoother than the painting (which has a fine upscaling grain); add matched grain so
# the patch does not read as a smooth smudge when inspected closely (fixed seed: rebuilds are identical)
hp = rgb - ndi.gaussian_filter(rgb, (1.2, 1.2, 0))
ring = ndi.binary_dilation(mask, iterations=16) & ~ndi.binary_dilation(mask, iterations=2)
nz = ndi.gaussian_filter(np.random.default_rng(4).standard_normal(mask.shape), 0.6)
nz = nz - ndi.gaussian_filter(nz, 1.2)
nz *= hp[ring].mean(-1).std() / nz[mask].std()
chw = hp[ring].std(0) / hp[ring].std(0).mean()
clean[mask] += nz[mask][:, None] * chw[None, :]
print('cleaned px:', int(mask.sum()), ' grain std', round(float(hp[ring].mean(-1).std()), 2))

# ---- 4. the original line's cross-section, as a per-channel gain old/clean vs. offset from its centre ----
dbins = np.arange(-UP_ + 0.25, DN_ - 0.25 + 1e-6, 0.25)
u_old = (XX - 0.5 * (oxL + oxR)) / (0.5 * (oxR - oxL))
gain = rgb / np.maximum(clean, 1)
def profile(sel):
    P = np.ones((len(dbins), 3))
    for n, d in enumerate(dbins):
        s = sel & mask & (np.abs(d_old - d) < 0.125)
        if s.sum() > 3: P[n] = np.median(gain[s], axis=0)
    return P
P_mid = profile(inside_x & (np.abs(u_old) < 0.40) & ~((XX > 136) & (XX < 142)))   # (skip columns under the nostril)
P_side = profile(inside_x & (np.abs(u_old) > 0.45) & (np.abs(u_old) < 0.80))
print('core gain mid/side:', P_mid.min(0).round(2), P_side.min(0).round(2))

# ---- 5. paint the new line with that cross-section ----
x0, hw, coef = new_curve()
ynew = yc(coef, x0, np.clip(XX, MOUTH['xL'] - 2, MOUTH['xR'] + 2))
slope = coef[1] + 2 * coef[2] * (np.clip(XX, MOUTH['xL'], MOUTH['xR']) - x0)
d_new = (YY - ynew) / np.sqrt(1 + slope ** 2)           # perpendicular offset
u = (XX - x0) / hw; au = np.abs(u)
sm = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
str_ = 1 - sm(0.80, 1.05, au)                          # ends fade out softly (no hook, no comma tip)
wid = 0.55 + 0.45 * str_                               # and get thinner
dd = d_new / wid
wmid = 1 - sm(0.35, 0.75, au)
G = np.ones_like(rgb)
for c in range(3):
    pm = np.interp(dd, dbins, P_mid[:, c], left=1, right=1); ps = np.interp(dd, dbins, P_side[:, c], left=1, right=1)
    G[..., c] = 1 + (wmid * pm + (1 - wmid) * ps - 1) * str_
# a very small, soft shadow pocket at each corner (where real lips tuck in), no upturn
for xe in (MOUTH['xL'] + 0.6, MOUTH['xR'] - 0.6):
    ye = yc(coef, x0, xe); r2 = (XX - xe) ** 2 + (YY - ye - 0.3) ** 2
    G *= (1 - 0.07 * np.exp(-r2 / (2 * 1.1 ** 2)))[..., None]
band = (au < 1.2) & (d_new > -UP_ - 0.5) & (d_new < DN_ + 0.5)
newrgb = clean.copy(); newrgb[band] = clean[band] * G[band]
out = tex.copy(); out[..., :3] = newrgb
imgio.write(OUT, np.round(out))
print('wrote', OUT)

# ---- 6. landmarks: the shader's mouth curve and the smile-warp corner points follow the new line ----
rig = json.load(open('src/rig-landmarks.json'))
rig['bust']['mouthCurve'] = {'x0': x0, 'coef': [round(float(v), 7) for v in coef], 'xL': MOUTH['xL'], 'xR': MOUTH['xR'],
                             'note': 'v4: flatter resting line, painted by src/mouthline.py into ' + OUT}
rig['bust']['mouth'] = {'left': [MOUTH['xL'] + 0.5, MOUTH['yL']], 'right': [MOUTH['xR'] - 0.5, MOUTH['yR']],
                        'center': [round(x0, 2), round(coef[0], 2)]}
json.dump(rig, open('src/rig-landmarks.json', 'w'), indent=1)
open('src/rig-landmarks.js', 'w').write('window.RIG = ' + json.dumps(rig) + ';\n')
json.dump({'mouth': MOUTH, 'old_line': {'x': [float(oxL), float(oxR)], 'y_ends': [float(old_y[0]), float(old_y[-1])],
           'y_lowest': float(old_y.max())}, 'cleaned_px': int(mask.sum())}, open('work/mouthline-debug.json', 'w'), indent=1)

# debug crops (4x texture, mouth area, 3x nearest): before | cleaned | v4
def crop(a): return np.repeat(np.repeat(a[int(185 * S):int(235 * S), int(100 * S):int(195 * S)], 3, 0), 3, 1)
m3 = crop(np.repeat(mask[..., None], 3, -1).astype(float))
c2 = crop(clean); c2 = c2 * (1 - 0.0 * m3)
# contrast check: detail = image minus a wide blur, x5, around mid grey. Patch edges or leftover creases show up here.
def detail(a):
    lo = ndi.gaussian_filter(a, (6 * S, 6 * S, 0)); return np.clip(128 + 5 * (a - lo).mean(-1, keepdims=True).repeat(3, -1), 0, 255)
imgio.write('checks/texture-cleanup-detail-x5.png', np.concatenate([crop(detail(rgb)), np.full((24, crop(rgb).shape[1], 3), 255.0),
                                                           crop(detail(newrgb))], 0))
imgio.write('checks/texture-cleanup-steps.png', np.concatenate([crop(rgb), np.full((24, crop(rgb).shape[1], 3), 255.0), c2,
                                                          np.full((24, crop(rgb).shape[1], 3), 255.0), crop(newrgb)], 0))
