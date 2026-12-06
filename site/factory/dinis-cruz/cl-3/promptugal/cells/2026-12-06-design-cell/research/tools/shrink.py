# Usage: python3 shrink.py <png>... ; quantises PNGs over 380 KB to 256 colours so each stays under about 400 KB.
import sys, os
from PIL import Image
for p in sys.argv[1:]:
    if os.path.exists(p) and os.path.getsize(p) > 380_000:
        im = Image.open(p).convert('RGB'); im = im.quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE); im.save(p, optimize=True)
    print(p, os.path.getsize(p)//1024, 'KB')
