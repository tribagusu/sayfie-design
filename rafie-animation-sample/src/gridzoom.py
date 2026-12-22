import sys; sys.path.insert(0,'src'); import imgio, numpy as np
path, x0,y0,x1,y1,k,out = sys.argv[1], *map(int,sys.argv[2:7]), sys.argv[7]
im = imgio.read(path, alpha=True).astype(float)
c = im[y0:y1, x0:x1]; a = c[...,3:]/255; bg = np.array([42,157,143.])
rgb = c[...,:3]*a + bg*(1-a)
z = np.repeat(np.repeat(rgb, k, 0), k, 1)
for gx in range(x0 - x0%10 + 10, x1, 10):
    X=(gx-x0)*k; z[:, X] = [255,255,0] if gx%50==0 else [255,255,255]
for gy in range(y0 - y0%10 + 10, y1, 10):
    Y=(gy-y0)*k; z[Y, :] = [255,255,0] if gy%50==0 else [255,255,255]
imgio.write(out, z)
