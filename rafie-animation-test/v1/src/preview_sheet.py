"""Inspection helper: lay cutouts over a flat colour. Usage: inspect.py out.png scale hexcolor file1 file2 ..."""
import sys, os, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import imgio
out, sc, col = sys.argv[1], int(sys.argv[2]), sys.argv[3]; files = sys.argv[4:]
ims = [imgio.read(f, alpha=True) for f in files]; H = max(i.shape[0] for i in ims); W = sum(i.shape[1] + 6 for i in ims)
c = np.array([int(col[i:i+2], 16) for i in (0, 2, 4)], float)
canvas = np.ones((H, W, 3)) * c; x = 0
for im in ims:
    h, w = im.shape[:2]; a = im[..., 3:4] / 255.0
    canvas[:h, x:x+w] = im[..., :3] * a + canvas[:h, x:x+w] * (1 - a); x += w + 6
canvas = np.repeat(np.repeat(canvas, sc, 0), sc, 1)
imgio.write(out, canvas)
