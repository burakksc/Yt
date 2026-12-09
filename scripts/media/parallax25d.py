#!/usr/bin/env python3
"""2.5D parallax animation from one image + its depth map (Depth Anything V2, Apache-2.0).
usage: parallax25d.py img.png depth.png out.mp4 seconds [--bob x0,y0,x1,y1] [--water y]
Camera slowly dollies in and drifts; near pixels move more than far ones. Optional: bob a region (ship) and
shimmer water below a y line (fractions of height)."""
import sys, argparse, subprocess, numpy as np, cv2
ap = argparse.ArgumentParser(); ap.add_argument('img'); ap.add_argument('depth'); ap.add_argument('out'); ap.add_argument('sec', type=float)
ap.add_argument('--bob', default=''); ap.add_argument('--water', type=float, default=0); ap.add_argument('--fps', type=int, default=30)
a = ap.parse_args()
W, H = 1080, 1920
src = cv2.imread(a.img); dep = cv2.imread(a.depth, 0).astype(np.float32) / 255
def cover(im):
    h, w = im.shape[:2]; s = max(W / w, H / h) * 1.12
    im = cv2.resize(im, (int(w * s), int(h * s)), interpolation=cv2.INTER_LANCZOS4)
    y0 = (im.shape[0] - H) // 2; x0 = (im.shape[1] - W) // 2
    return im[y0:y0 + H, x0:x0 + W]
src = cover(src); dep = cover(dep); dep = cv2.GaussianBlur(dep, (0, 0), 6)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
cx, cy = W / 2, H * 0.45
bobm = np.zeros((H, W), np.float32)
if a.bob:
    x0, y0, x1, y1 = [float(v) for v in a.bob.split(',')]
    bobm[int(y0 * H):int(y1 * H), int(x0 * W):int(x1 * W)] = 1
    bobm *= (dep > np.percentile(dep[int(y0 * H):int(y1 * H), int(x0 * W):int(x1 * W)], 35)).astype(np.float32)
    bobm = cv2.GaussianBlur(bobm, (0, 0), 5)
n = int(a.sec * a.fps)
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(a.fps), '-i', '-',
                       '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', a.out], stdin=subprocess.PIPE)
for i in range(n):
    t = i / a.fps; k = i / max(1, n - 1); e = k * k * (3 - 2 * k)
    zoom = 0.20 * e                      # dolly-in strength
    dx = 70 * np.sin(t * 0.45)            # lateral drift
    dy = -15 * e
    s = 1 + zoom * (0.25 + 1.6 * dep)    # near (dep~1) scales more
    mx = cx + (xx - cx) / s - dx * dep
    my = cy + (yy - cy) / s - dy * dep
    if a.bob:
        my = my - bobm * 7 * np.sin(t * 1.6)
        mx = mx - bobm * 2 * np.sin(t * 0.8)
    if a.water:
        wm = np.clip((yy / H - a.water) * 8, 0, 1)
        mx = mx + wm * 3.0 * np.sin(yy * 0.06 + t * 3.0)
    fr = cv2.remap(src, mx.astype(np.float32), my.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    ff.stdin.write(fr.tobytes())
ff.stdin.close(); ff.wait(); print('done', a.out)
