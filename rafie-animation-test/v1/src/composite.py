"""Build the three COMPOSITION STUDY stills (1080x1920) from shots.json. Character pixels are only resampled
(lanczos via ffmpeg), never repainted or regenerated. Writes ../test-stills/*.png and guide overlays to ../checks/."""
import sys, os, json, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import imgio
from scipy import ndimage as nd
HERE = os.path.dirname(os.path.abspath(__file__)); V1 = os.path.join(HERE, ".."); W, H = 1080, 1920
cfg = json.load(open(os.path.join(HERE, "shots.json"))); tmp = "/tmp/rafie-comp"; os.makedirs(tmp, exist_ok=True)

def window(path, win, alpha=False, tag="p"):
    x, y, w, h = win; out = f"{tmp}/{tag}.png"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", path, "-vf", f"crop={w}:{h}:{x}:{y},scale={W}:{H}:flags=lanczos", out], check=True)
    return imgio.read(out, alpha=alpha).astype(float)

def scaled(path, s, tag):
    w, h = imgio.size(path); nw, nh = round(w * s), round(h * s); out = f"{tmp}/{tag}.png"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", path, "-vf", f"scale={nw}:{nh}:flags=lanczos", out], check=True)
    im = imgio.read(out, alpha=True).astype(float)
    if s > 1.5:  # soften stair-stepped mask edges from upscaling (alpha only; colour pixels untouched)
        im[..., 3] = nd.gaussian_filter(im[..., 3], 0.22 * s)
    return im

def over(dst, src, x, y):
    h, w = src.shape[:2]; x0, y0 = max(x, 0), max(y, 0); x1, y1 = min(x + w, W), min(y + h, H)
    s = src[y0 - y:y1 - y, x0 - x:x1 - x]; a = s[..., 3:4] / 255.0
    dst[y0:y1, x0:x1] = s[..., :3] * a + dst[y0:y1, x0:x1] * (1 - a)

yy, xx = np.mgrid[0:H, 0:W]
SAFFRON = np.array([255, 196, 92.]); COBALT = np.array([14, 40, 120.])
report = {}
for name, s in cfg["shots"].items():
    bg = window(cfg["plate_bg"], s["plate_window"], tag=name + "-bg")
    if s["extra_blur"]: bg = np.stack([nd.gaussian_filter(bg[..., c], s["extra_blur"]) for c in range(3)], -1)
    g = s["warm_glow"]; d = np.sqrt((xx - g["cx"]) ** 2 + (yy - g["cy"]) ** 2) / g["r"]
    glow = (np.clip(1 - d, 0, 1) ** 2 * g["strength"])[..., None]
    bg = 255 - (255 - bg) * (1 - glow * SAFFRON / 255)                      # screen-blend warm key light
    v = (np.sqrt(((xx - W / 2) / (W * 0.75)) ** 2 + ((yy - H * 0.55) / (H * 0.7)) ** 2)).clip(0, 1)[..., None] ** 2.2
    bg = bg * (1 - v * s["cool_vignette"]) + COBALT * v * s["cool_vignette"]  # cool falloff toward the frame edges
    # hue guard on the ENVIRONMENT only (never on Fie): warm glow over cobalt can blend into mauve.
    # Pixels in hue 240-340 are pulled to cobalt hue 225 with the same value/saturation.
    a = bg.clip(0, 255) / 255; mx = a.max(-1); mn = a.min(-1); dd = mx - mn + 1e-9; r_, g_, b_ = a[..., 0], a[..., 1], a[..., 2]
    hue = np.where(mx == r_, (g_ - b_) / dd % 6, np.where(mx == g_, (b_ - r_) / dd + 2, (r_ - g_) / dd + 4)) * 60
    bad = (hue >= 240) & (hue <= 340) & (dd > 0.02)
    if bad.any():
        # rebuild bad pixels with hue 225: max channel = blue, min = red, green between (225 deg => g = mn + (mx-mn)*0.25)
        nb = mx[bad]; nr = mn[bad]; ng = nr + (nb - nr) * 0.25
        bg[bad] = np.stack([nr, ng, nb], -1) * 255
    f = s["fie"]; src = os.path.join(V1, "references", "native", f["file"]); fie = scaled(src, f["scale"], name + "-fie")
    fh, fw = fie.shape[:2]
    if "feet_x" in f:
        x, y = f["feet_x"] - fw // 2, f["feet_y"] - fh
        cs = s["contact_shadow"]; e = ((xx - f["feet_x"]) / (cs["w"] / 2)) ** 2 + ((yy - (f["feet_y"] - 6)) / (cs["h"] / 2)) ** 2
        sh = nd.gaussian_filter(np.clip(1 - e, 0, 1), 6)[..., None] * cs["opacity"]
        bg = bg * (1 - sh) + np.array([6, 30, 40.]) * sh
    else:
        x, y = f["left"], f["bottom"] - fh
    over(bg, fie, x, y)
    if s.get("use_fg"):
        fg = window(cfg["plate_fg"], s["fg_window"], alpha=True, tag=name + "-fg"); over(bg, fg, 0, 0)
    out = bg.clip(0, 255).round().astype(np.uint8); imgio.write(os.path.join(V1, "test-stills", f"{name}.png"), out)
    # guide overlay (review only): amber safe-area lines, 250 px top UI band, caption band, 6% side margins
    gd = out.astype(float).copy(); amber = np.array([255, 176, 0.])
    for yl in (250, s.get("caption_band", [0, 0])[0], s.get("caption_band", [0, 0])[1]):
        if yl: gd[yl:yl + 4] = amber
    gd[:, 65:69] = amber; gd[:, W - 69:W - 65] = amber
    imgio.write(os.path.join(V1, "checks", f"{name}-guides.png"), gd.astype(np.uint8))
    report[name] = {"fie_source": f["file"], "fie_scale": f["scale"], "fie_box_in_frame_xywh": [int(x), int(y), int(fw), int(fh)],
                    "fie_fully_inside_frame": bool(x >= 0 and y >= 0 and x + fw <= W and y + fh <= H)}
    print(name, report[name])
json.dump(report, open(os.path.join(V1, "checks", "composite-report.json"), "w"), indent=1)
