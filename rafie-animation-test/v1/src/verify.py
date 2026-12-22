"""Automated checks: file list, dimensions, alpha, source-identity of opaque pixels, purple scan
(purple = HSV hue 248-335 deg, sat >= 0.20, val >= 0.20, same definition as design/rafie-series/v1), sha256."""
import sys, os, json, hashlib, glob, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import imgio
HERE = os.path.dirname(os.path.abspath(__file__)); V1 = os.path.abspath(os.path.join(HERE, ".."))
crops = {k: v for k, v in json.load(open(os.path.join(HERE, "crops.json"))).items() if not k.startswith("_")}
sheet = imgio.read(os.path.join(HERE, "rafie-approved-base.png"))
def purple(rgb):
    a = rgb[..., :3].astype(float) / 255; mx = a.max(-1); mn = a.min(-1); d = mx - mn + 1e-9
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    h = np.where(mx == r, (g - b) / d % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    s = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-9), 0)
    m = (h >= 248) & (h <= 335) & (s >= 0.2) & (mx >= 0.2)
    if rgb.shape[-1] == 4: m &= rgb[..., 3] > 0
    return int(m.sum())
rep = {"files": {}, "checks": {}}
for p in sorted(glob.glob(V1 + "/**/*.png", recursive=True)):
    rel = os.path.relpath(p, V1)
    if rel.startswith("src/"): continue
    w, h = imgio.size(p); im = imgio.read(p, alpha=True)
    rep["files"][rel] = {"w": w, "h": h, "sha256": hashlib.sha256(open(p, "rb").read()).hexdigest()[:16],
                         "has_transparency": bool((im[..., 3] < 255).any()), "purple_px": purple(im)}
ok = True
for n, c in crops.items():
    x, y, w, h = c["box"]; src = sheet[y:y+h, x:x+w]
    sh = imgio.read(f"{V1}/references/native/{n}-sheet.png"); co = imgio.read(f"{V1}/references/native/{n}-cutout.png", alpha=True)
    same_sheet = bool((sh == src).all()); op = co[..., 3] == 255; same_cut = bool((co[op][:, :3] == src[op]).all())
    up = imgio.size(f"{V1}/references/upscaled-2x/{n}-cutout-UPSCALED-2x-lanczos.png")
    rep["checks"][n] = {"sheet_crop_identical": same_sheet, "cutout_opaque_identical": same_cut,
                        "opaque_fraction_of_subject": round(float(op.sum() / max((co[..., 3] > 0).sum(), 1)), 3),
                        "upscaled_wh": list(up), "upscaled_is_2x": up == (2 * w, 2 * h)}
    ok &= same_sheet and same_cut and up == (2 * w, 2 * h)
for n in ["shot1-establishing-arrivals", "shot2-medium-notices-signage", "shot3-closeup-thoughtful"]:
    f = rep["files"][f"test-stills/{n}.png"]; ok &= (f["w"], f["h"]) == (1080, 1920)
tot_purple = sum(v["purple_px"] for v in rep["files"].values())
rep["summary"] = {"all_identity_and_size_checks_pass": bool(ok), "png_count": len(rep["files"]), "total_purple_px": tot_purple}
json.dump(rep, open(os.path.join(V1, "checks", "verify-report.json"), "w"), indent=1)
print(json.dumps(rep["summary"])); print({k: v["purple_px"] for k, v in rep["files"].items() if v["purple_px"]})

# purple pixels in each still: on Fie (inside scaled cutout alpha, from the approved source art) vs environment
comp = json.load(open(os.path.join(V1, "checks", "composite-report.json"))); split = {}
for n, v in comp.items():
    im = imgio.read(f"{V1}/test-stills/{n}.png", alpha=True); fa = imgio.read(f"/tmp/rafie-comp/{n}-fie.png", alpha=True)[..., 3]
    a = im.astype(float)[..., :3] / 255; mx = a.max(-1); mn = a.min(-1); d = mx - mn + 1e-9; r, g, b = a[..., 0], a[..., 1], a[..., 2]
    hh = np.where(mx == r, (g - b) / d % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    pm = (hh >= 248) & (hh <= 335) & ((mx - mn) / np.maximum(mx, 1e-9) >= 0.2) & (mx >= 0.2)
    x, y, w, h = v["fie_box_in_frame_xywh"]; ins = np.zeros(pm.shape, bool)
    x0, y0, x1, y1 = max(x, 0), max(y, 0), min(x + w, 1080), min(y + h, 1920); ins[y0:y1, x0:x1] = fa[y0-y:y1-y, x0-x:x1-x] > 0
    split[n] = {"purple_total": int(pm.sum()), "on_fie": int((pm & ins).sum()), "environment": int((pm & ~ins).sum())}
json.dump(split, open(os.path.join(V1, "checks", "purple-split.json"), "w"), indent=1); print("purple split:", split)
