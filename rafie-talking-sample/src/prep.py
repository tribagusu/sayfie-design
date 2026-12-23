"""Prepare background plates and the mouth-line curve for the talking rig.
Character texture (assets/tex-bust-4x.png) and the cleaned airport plate are reused unchanged from
../rafie-animation-sample (made there by its build.sh from face-body-options-v3.png, option A)."""
import sys, json, numpy as np
from scipy import ndimage as ndi
sys.path.insert(0, 'src'); import imgio

bg = imgio.read('assets/bg-arrivals-clean.png').astype(np.float32)
# a touch more colour so the scene reads "solid colourful" next to the warm character (no hue shift to purple)
mean = bg.mean(-1, keepdims=True); bg = np.clip(mean + (bg - mean) * 1.12, 0, 255)
imgio.write('assets/tex-bg-mid.png', ndi.gaussian_filter(bg, (2.2, 2.2, 0)))    # shot 1: hall still readable
imgio.write('assets/tex-bg-soft.png', ndi.gaussian_filter(bg, (6.5, 6.5, 0)))   # shot 2: close-up bokeh

# mouth line of the option A face inset: darkest pixel per column between the two corners
im = imgio.read('assets/rafie-A-bust.png').astype(np.float32); lum = im.mean(-1)
xs, ys = [], []
for x in range(119, 175):
    col = lum[192:222, x]; y = int(col.argmin())
    if col.min() < col.mean() - 25:
        # sub-pixel centre of the dark line
        w = np.clip(col.mean() - col[max(0, y - 2):y + 3], 0, None); yy = np.arange(max(0, y - 2), y + 3)[:len(w)]
        xs.append(x); ys.append(192 + float((w * yy).sum() / w.sum()))
xs, ys = np.array(xs, float), np.array(ys)
X0 = 147.0
c = np.polyfit(xs - X0, ys, 3)[::-1]   # y = c0 + c1 u + c2 u^2 + c3 u^3, u = x - X0
rig = json.load(open('src/rig-landmarks.json'))
rig['bust']['mouthCurve'] = {'x0': X0, 'coef': [round(float(v), 7) for v in c], 'xL': float(xs.min()), 'xR': float(xs.max()),
                             'maxResidualPx': round(float(np.abs(np.polyval(c[::-1], xs - X0) - ys).max()), 3)}
json.dump(rig, open('src/rig-landmarks.json', 'w'), indent=1)
open('src/rig-landmarks.js', 'w').write('window.RIG = ' + json.dumps(rig) + ';\n')
print('mouth curve', rig['bust']['mouthCurve'])
