"""Prepare textures for the WebGL rig: lanczos pre-upscale of cutouts, blurred reflection,
blurred background plates, and per-eye lid skin colours sampled from the source."""
import sys, json, subprocess, numpy as np
from scipy import ndimage as ndi
sys.path.insert(0, 'src'); import imgio
def ff(args): subprocess.run(['ffmpeg', '-v', 'error', '-y'] + args, check=True)
# Cutouts: 3x (body) and 4x (bust) lanczos, premultiplied-safe because edge colours were un-mixed
ff(['-i', 'assets/rafie-A-body.png', '-vf', 'scale=iw*3:ih*3:flags=lanczos', 'assets/tex-body-3x.png'])
ff(['-i', 'assets/rafie-A-bust.png', '-vf', 'scale=iw*4:ih*4:flags=lanczos,unsharp=5:5:0.35', 'assets/tex-bust-4x.png'])
# soften stair-stepped matte edges that show at close-up magnification (alpha only)
for pth, sg in (('assets/tex-bust-4x.png', 1.6), ('assets/tex-body-3x.png', 0.9)):
    t = imgio.read(pth, alpha=True).astype(np.float32)
    a = ndi.gaussian_filter(t[..., 3], sg); a = np.clip((a - 128) * 1.25 + 128, 0, 255)
    t[..., 3] = a
    imgio.write(pth, t)
# soft version of the body for the floor reflection
b = imgio.read('assets/rafie-A-body.png', alpha=True).astype(np.float32)
pm = b[..., :3] * b[..., 3:] / 255
pm = ndi.gaussian_filter(pm, (2.2, 1.2, 0)); al = ndi.gaussian_filter(b[..., 3], (2.2, 1.2))
rgb = pm / np.maximum(al[..., None] / 255, 1e-3)
imgio.write('assets/tex-body-reflection.png', np.dstack([rgb, al]))
# Backgrounds: light depth-of-field on the wide plate, strong bokeh on the close-up plate
bg = imgio.read('assets/bg-arrivals-clean.png').astype(np.float32)
imgio.write('assets/tex-bg-wide.png', ndi.gaussian_filter(bg, (1.4, 1.4, 0)))
cu = imgio.read('assets/bg-closeup-source-crop.png').astype(np.float32)
imgio.write('assets/tex-bg-closeup.png', ndi.gaussian_filter(cu, (7, 7, 0)))
# lid skin colours: average skin just above each eye (perpendicular to the eye line)
rig = json.load(open('src/rig-landmarks.json'))
for name, path in (('body', 'assets/rafie-A-body.png'), ('bust', 'assets/rafie-A-bust.png')):
    im = imgio.read(path).astype(np.float32)
    for eye in rig[name]['eyes']:
        (x0, y0), (x1, y1) = eye['corners']; c = np.array([(x0 + x1) / 2, (y0 + y1) / 2])
        t = np.array([x1 - x0, y1 - y0]); t /= np.linalg.norm(t); up = np.array([t[1], -t[0]])
        cols = []
        for k in np.linspace(-0.4, 0.4, 5):
            for h in (eye['top'] + 2.5, eye['top'] + 3.5):
                q = c + t * k * eye['halfw'] + up * h
                cols.append(im[int(round(q[1])), int(round(q[0]))])
        eye['lidColor'] = [round(float(v) / 255, 4) for v in np.median(np.array(cols), 0)]
json.dump(rig, open('src/rig-landmarks.json', 'w'), indent=1)
print(json.dumps({k: [e['lidColor'] for e in rig[k]['eyes']] for k in ('body', 'bust')}))
