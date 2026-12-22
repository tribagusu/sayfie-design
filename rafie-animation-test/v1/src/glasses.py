"""Local glasses-frame recolour (brown -> charcoal) for the two full-body views whose frames read brown.
Writes NEW files *-cutout-CHARCOAL-GLASSES-EDIT.png; the unedited cutouts stay untouched.
Method: inside a tight hand-set box around the glasses only, select warm mid-dark pixels that are clearly darker
than the local skin (frame pixels). Eye pupils/irises (very dark, < lum 48) and skin are excluded. Selected pixels
keep their own luminance (shading) but lose their warm hue and are darkened toward the hero sheet's charcoal.
No pixels are painted from scratch."""
import sys, os, json, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import imgio
from scipy import ndimage as nd
HERE = os.path.dirname(os.path.abspath(__file__)); N = os.path.join(HERE, "..", "references", "native")
# boxes are in CROP coordinates of the cutout (x, y, w, h)
BOXES = {"front": (66, 46, 49, 16), "three-quarter": (43, 46, 44, 15)}  # frame rows only; eyebrows sit above y=44
log = {}
for name, (x, y, w, h) in BOXES.items():
    im = imgio.read(f"{N}/{name}-cutout.png", alpha=True).astype(float)
    reg = im[y:y+h, x:x+w, :3]; R, G, B = reg[..., 0], reg[..., 1], reg[..., 2]
    lum = 0.299*R + 0.587*G + 0.114*B
    skin = np.median(lum[(R > 150) & (R - B > 50)])
    warm = (R - B) > 18
    # lower rim is lit lighter than the upper rim, so the bottom 6 rows use a looser darkness margin
    margin = np.where(np.arange(h)[:, None] >= h - 6, 14, 26)
    sel = warm & (lum > 48) & (lum < skin - margin) & (im[y:y+h, x:x+w, 3] > 200)
    sel = nd.binary_opening(sel, structure=np.ones((1, 2))) | nd.binary_opening(sel, structure=np.ones((2, 1)))
    # soft weight so frame edges blend with skin
    wgt = np.clip((skin - margin - lum) / 18.0, 0, 1) * sel
    wgt = np.maximum(wgt, nd.gaussian_filter(wgt, 0.6) * (warm & (lum < skin - 20)))
    target = np.stack([lum * 0.62 + 4, lum * 0.63 + 4, lum * 0.66 + 6], -1)   # neutral, slightly cool charcoal
    reg2 = reg * (1 - wgt[..., None]) + target * wgt[..., None]
    out = im.copy(); out[y:y+h, x:x+w, :3] = reg2
    imgio.write(f"{N}/{name}-cutout-CHARCOAL-GLASSES-EDIT.png", out.round().clip(0, 255).astype(np.uint8))
    sh = imgio.read(f"{N}/{name}-sheet.png").astype(float); sh[y:y+h, x:x+w] = sh[y:y+h, x:x+w]*(1-wgt[...,None]) + target*wgt[...,None]
    imgio.write(f"{N}/{name}-sheet-CHARCOAL-GLASSES-EDIT.png", sh.round().clip(0,255).astype(np.uint8))
    changed = int((wgt > 0.01).sum())
    log[name] = {"edit_box_xywh_in_crop": [x, y, w, h], "pixels_changed": changed, "local_skin_luma": round(float(skin), 1)}
    print(name, log[name])
json.dump(log, open(os.path.join(HERE, "..", "checks", "glasses-edit-report.json"), "w"), indent=1)
