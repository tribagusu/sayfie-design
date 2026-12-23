"""Writes ../manifest.json from crops.json, shots.json and the check reports."""
import os, json
HERE = os.path.dirname(os.path.abspath(__file__)); V1 = os.path.abspath(os.path.join(HERE, ".."))
J = lambda p: json.load(open(os.path.join(V1, p)))
crops = {k: v for k, v in J("src/crops.json").items() if not k.startswith("_")}
ver = J("checks/verify-report.json"); gl = J("checks/glasses-edit-report.json"); comp = J("checks/composite-report.json")
ps = J("checks/purple-split.json"); shots = J("src/shots.json")["shots"]
refs = []
for n, c in crops.items():
    x, y, w, h = c["box"]
    base = {"name": n, "kind": c["kind"], "source": "src/rafie-approved-base.png (byte-identical copy of design/rafie-animation-assessment/rafie-approved-base.png, 1672x941)",
            "source_crop_xywh": c["box"], "native_wh": [w, h], "note": c.get("note", "")}
    refs.append({**base, "file": f"references/native/{n}-sheet.png", "upscaled": False, "background": "original sheet blue, untouched",
                 "method": "plain crop; every pixel identical to source (checked)"})
    refs.append({**base, "file": f"references/native/{n}-cutout.png", "upscaled": False, "background": "transparent",
                 "method": "Apple Vision VNGenerateForegroundInstanceMaskRequest mask; strongly blue sheet pixels removed; soft-edge pixels recoloured from nearest solid pixel; fully opaque pixels identical to source (checked)",
                 "mask": f"references/masks/{n}-mask.png"})
    refs.append({**base, "file": f"references/upscaled-2x/{n}-cutout-UPSCALED-2x-lanczos.png", "upscaled": True, "upscale": "2x lanczos interpolation (ffmpeg); no new detail",
                 "native_wh": [2 * w, 2 * h]})
    if n in gl:
        for kind in ("cutout", "sheet"):
            refs.append({**base, "file": f"references/native/{n}-{kind}-CHARCOAL-GLASSES-EDIT.png", "upscaled": False, "edited": True,
                         "method": "local recolour of glasses-frame pixels only (brown to charcoal, own shading kept)", **gl[n]})
stills = []
for n, s in shots.items():
    stills.append({"file": f"test-stills/{n}.png", "wh": [1080, 1920], "guides_overlay": f"checks/{n}-guides.png",
                   "readiness": "COMPOSITION STUDY ONLY - not an animation-ready keyframe, not approved",
                   "environment": "existing original airport plate (design/rafie-series/v1/assets/plate-a-bg.png"
                                  + (", plate-a-fg.png carousel" if s.get("use_fg") else "") + "), window " + str(s["plate_window"]) + ", graded warm/cool here",
                   "fie_layer": comp[n], "caption_band_y": s.get("caption_band"), "purple_px": ps[n],
                   "why_not_keyframe": {"shot1-establishing-arrivals": "native-resolution figure but sheet studio pose and lighting, not lit by the hall; small (about 520 px tall)",
                                        "shot2-medium-notices-signage": "hero pose reused (not a new noticing pose), upscaled 1.8x, studio lighting",
                                        "shot3-closeup-thoughtful": "upscaled 5x from a 199x219 bust (soft, light hair halo), no backpack straps in the source bust"}[n]})
m = {"pack": "rafie-animation-test v1: clean references + 3 airport composition-study stills",
     "date": "2026-11-13", "status": "for internal review by the parent agent and founder; nothing published, sent or scheduled; no animation made",
     "assumptions": ["charcoal glasses (founder-approved)", "backpack worn in airport scenes (founder-approved)"],
     "references": refs, "reference_board": "references/clean-reference-board.png",
     "test_stills": stills, "review_board": "review-board.png",
     "editable_sources": ["src/crops.json", "src/shots.json", "src/extract.py", "src/glasses.py", "src/composite.py", "src/boards.py",
                          "src/boards/*.html", "src/vision_mask.swift", "src/verify.py", "src/manifest.py", "src/run.sh"],
     "repeat_command": "sh /Users/agent/biz/sayfie/design/rafie-animation-test/v1/src/run.sh",
     "checks": {"verify_summary": ver["summary"], "reports": ["checks/verify-report.json", "checks/extract-report.json",
                "checks/glasses-edit-report.json", "checks/composite-report.json", "checks/purple-split.json"]}}
json.dump(m, open(os.path.join(V1, "manifest.json"), "w"), indent=1)
print("manifest entries:", len(refs), "refs,", len(stills), "stills")
