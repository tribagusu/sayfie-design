"""Extract clean Rafie reference crops from the approved sheet.
Run: ./run.sh  (needs ffmpeg, swiftc, numpy+scipy python; see README)
Outputs (in ../references):
  native/<n>-sheet.png      exact source pixels, untouched (original sheet background kept)
  native/<n>-cutout.png     same pixels, alpha from Apple Vision subject mask; only semi-transparent edge pixels are
                            recoloured from the nearest solid character pixel (blue fringe removed); fully opaque pixels are bit-identical to source
  masks/<n>-mask.png        the alpha mask used
  upscaled-2x/<n>-cutout-UPSCALED-2x-lanczos.png   interpolation only, no new detail
"""
import sys, os, json, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(__file__))
import imgio
from scipy import ndimage as nd
HERE = os.path.dirname(os.path.abspath(__file__)); REF = os.path.join(HERE, "..", "references")
SRC = os.path.join(HERE, "rafie-approved-base.png"); MASKER = sys.argv[1] if len(sys.argv) > 1 else "/tmp/vision_mask"
crops = {k: v for k, v in json.load(open(os.path.join(HERE, "crops.json"))).items() if not k.startswith("_")}
sheet = imgio.read(SRC)
tmp = "/tmp/rafie-extract"; os.makedirs(tmp, exist_ok=True)
report = {}
for name, c in crops.items():
    x, y, w, h = c["box"]; crop = sheet[y:y+h, x:x+w].copy()
    imgio.write(f"{REF}/native/{name}-sheet.png", crop)
    p_in, p_m = f"{tmp}/{name}.png", f"{tmp}/{name}-m.png"
    imgio.write(p_in, crop)
    r = subprocess.run([MASKER, p_in, p_m], capture_output=True, text=True); assert r.returncode == 0, r.stdout + r.stderr
    m = imgio.read(p_m)[..., 0].astype(np.float64) / 255.0
    # keep only the largest connected subject blob (drops stray specks), keep soft edges
    lab, n = nd.label(m > 0.05)
    if n > 1:
        sizes = nd.sum(np.ones_like(m), lab, range(1, n + 1)); keep = 1 + int(np.argmax(sizes))
        m = np.where(lab == keep, m, 0.0)
    # edge band only (<=14 px inside the mask boundary): pixels that are plainly the blue sheet background
    # (blue clearly above red and green) lose alpha. Interior pixels are never touched.
    f0 = crop.astype(np.float64)
    blueness = f0[..., 2] - np.maximum(f0[..., 0], f0[..., 1])
    depth = nd.distance_transform_edt(m > 0.5)
    band = depth <= 14
    kill = np.clip((blueness - 22) / 30.0, 0, 1) * band
    # anywhere in the crop: strongly sheet-blue pixels (blue > max(red,green)+55) are never character pixels here
    # (hair, skin, gray hoodie, black shorts/backpack all stay well below); Vision sometimes swallows such patches
    kill = np.maximum(kill, (blueness > 55).astype(float))
    m = m * (1 - kill)
    m = nd.median_filter(m, 3) * (m > 0)
    lab, n = nd.label(m > 0.05)
    if n > 1:
        sizes = nd.sum(np.ones_like(m), lab, range(1, n + 1)); keep = 1 + int(np.argmax(sizes))
        m = np.where(lab == keep, m, 0.0)
    # soft-edge pixels (0 < alpha < 0.98): colour taken from the nearest solid (alpha >= 0.9) character pixel
    # ("edge extension"). This removes blue background spill without amplifying noise; alpha keeps the soft shape.
    f = crop.astype(np.float64); out = f.copy(); edge = (m > 0.02) & (m < 0.98)
    _, (iy, ix) = nd.distance_transform_edt(m < 0.9, return_indices=True)
    out[edge] = f[iy[edge], ix[edge]]
    # final guard: any edge-band pixel whose decontaminated colour is still plainly sheet-blue becomes transparent
    still_blue = band & ((out[..., 2] - np.maximum(out[..., 0], out[..., 1])) > 35)
    m = np.where(still_blue, 0.0, m)
    rgba = np.dstack([out, m * 255]).round().astype(np.uint8)
    rgba[m <= 0.02] = 0
    imgio.write(f"{REF}/native/{name}-cutout.png", rgba)
    imgio.write(f"{REF}/masks/{name}-mask.png", np.dstack([(m * 255).round()] * 3))
    up = f"{REF}/upscaled-2x/{name}-cutout-UPSCALED-2x-lanczos.png"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{REF}/native/{name}-cutout.png", "-vf",
                    f"scale={2*w}:{2*h}:flags=lanczos", up], check=True)
    opaque = m >= 0.98
    report_band = int(((kill > 0) & (m > 0)).sum())
    ident = bool((rgba[opaque][:, :3] == crop[opaque]).all())
    ys, xs = np.where(m > 0.5)
    report[name] = {"box_xywh": c["box"], "native_wh": [w, h], "edge_spill_pixels_adjusted": report_band, "opaque_pixels_identical_to_source": ident,
                    "subject_bbox_in_crop": [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())],
                    "touches_crop_edge": {"left": bool(xs.min() == 0), "top": bool(ys.min() == 0),
                                          "right": bool(xs.max() == w - 1), "bottom": bool(ys.max() == h - 1)}}
    print(name, report[name])
json.dump(report, open(os.path.join(HERE, "..", "checks", "extract-report.json"), "w"), indent=1)
