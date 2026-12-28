"""Find glitched frames in a rendered image sequence: a frame in which some region differs strongly from BOTH
neighbours while the neighbours agree with each other in that region (black/unpainted tiles, mosaic frames).
Works on a block grid, so a small black tile is caught even when the whole-frame average barely moves.
usage: python fix_frames.py <dir> [block_thr]   -> prints bad frame indices (0-based, sequence order)"""
import sys, glob, cv2, numpy as np
d = sys.argv[1]; thr = float(sys.argv[2]) if len(sys.argv) > 2 else 18.0
fs = sorted(glob.glob(d + "/*.jpeg"))
G = (24, 32)  # block grid rows x cols
def blocks(f):
    im = cv2.resize(cv2.imread(f), (G[1] * 20, G[0] * 20), interpolation=cv2.INTER_AREA).astype(np.float32)
    return im.reshape(G[0], 20, G[1], 20, 3).mean(axis=(1, 3))
B = [blocks(f) for f in fs]; n = len(B); bad = []
for i in range(n):
    a, b, c = B[(i - 1) % n], B[i], B[(i + 1) % n]          # the loop wraps around
    dp = np.abs(b - a).max(2); dn = np.abs(b - c).max(2); ab = np.abs(a - c).max(2)
    hit = (dp > thr) & (dn > thr) & (ab < thr / 2)
    if hit.any(): bad.append(i)
print(" ".join(map(str, bad)))
