"""Independent check of js/masks.js (0.1.85, D96): own generator, geometry and 0.1 mm raster (numpy only).
Usage: python3 tools/mask_balance_ref.py . Prints the largest left-right differences in black share."""
import re, pathlib, numpy as np
M32 = 0xffffffff
def mulberry(seed):
    a = seed & M32
    while True:
        a = (a + 0x6D2B79F5) & M32; t = a
        t = ((t ^ (t >> 15)) * (t | 1)) & M32
        t ^= (t + ((t ^ (t >> 7)) * (t | 61) & M32)) & M32
        yield ((t ^ (t >> 14)) & M32) / 2**32
W, H, Y0, PAD, h = 36., 37.5, -18.5, 6., .1
X, Y = np.meshgrid(np.arange(-W/2+h/2, W/2, h), np.arange(Y0+h/2, Y0+H, h)); keep = np.hypot(X, Y) > 3.8
def raster(seed):
    r = mulberry(seed); m = np.zeros(X.shape, bool)
    for _ in range(round(.8*(W+2*PAD)*(H+2*PAD)/(3*9.5))):
        x, y, l, t = -W/2-PAD+next(r)*(W+2*PAD), Y0-PAD+next(r)*(H+2*PAD), 5+next(r)*9, np.pi*next(r)
        m |= (abs((X-x)*np.cos(t)+(Y-y)*np.sin(t)) <= 1.5) & (abs((Y-y)*np.cos(t)-(X-x)*np.sin(t)) <= l/2)
    return m
def leg(s, lo, hi, half):
    t = np.radians(12); px, py = s*X-8, Y+15          # right leg, left one by mirroring; foot outwards
    return (abs(px*np.cos(t)-py*np.sin(t)) <= half) & (px*np.sin(t)+py*np.cos(t) >= lo) & (px*np.sin(t)+py*np.cos(t) <= hi)
Z = {'leg end': lambda s: leg(s, 25, 30, 1.5), 'leg end +-1 mm': lambda s: leg(s, 24, 31, 2.5), 'whole leg': lambda s: leg(s, 0, 30, 1.5),
     'lower part': lambda s: (s*X > 0) & (Y > 5) & keep, 'half': lambda s: (s*X > 0) & keep}
Z = {k: (z(-1), z(1)) for k, z in Z.items()}
if __name__ == '__main__':
    seeds = [int(v) for v in re.findall(r'\d{6}', pathlib.Path(__file__).parent.parent.joinpath('js/masks.js').read_text().split('freeze([')[1])]
    old = [0x11ae+k for k in range(1, 81)]
    for nm, S in (('balanced list', seeds), ('0.1.65-0.1.84 masks 1-80', old)):
        R = [raster(s) for s in S]; print(f'{nm}: {len(S)} masks, black {np.mean([r[keep].mean() for r in R]):.3f}')
        for k, (l, r) in Z.items():
            d = np.array([m[r].mean()-m[l].mean() for m in R]); print(f'  {k}: right-left mean {d.mean():+.3f}, SD {d.std(ddof=1):.3f}, largest {abs(d).max():.3f}; black {np.mean([m[l|r].mean() for m in R]):.3f}')
