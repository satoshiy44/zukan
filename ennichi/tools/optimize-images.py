"""画像を軽くする: 背景(*_bg)は JPEG に、ほかは 256 色に減らした PNG にする。
ニコ生では読み込み中も時間が進むので、1回に読みこむ量を小さくしておく。"""
import glob
import os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(HERE, "..", "image")
KEEP = ("glow",)
# カメラで少しずらす背景は、ふちが見えないように少し大きくしておく(毎フレーム拡大して描くと重いので)
PARALLAX_BG = ("saisen_bg", "hane_bg", "kuji_bg", "keidai_bg")  # なめらかなグラデーションは色をへらすと縞になる
before = after = 0
for f in sorted(glob.glob(os.path.join(IMG, "*.png"))):
    name = os.path.basename(f)[:-4]
    before += os.path.getsize(f)
    im = Image.open(f).convert("RGBA")
    if name in KEEP:
        after += os.path.getsize(f)
        continue
    if name.endswith("_bg"):
        jp = f[:-4] + ".jpg"
        if name in PARALLAX_BG and im.width == 1280:
            im = im.resize((1312, 738), Image.LANCZOS)
        im.convert("RGB").save(jp, quality=84, optimize=True, progressive=False)
        os.remove(f)
        after += os.path.getsize(jp)
        continue
    q = im.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.FLOYDSTEINBERG)
    tmp = f + ".tmp.png"
    q.save(tmp, optimize=True)
    if os.path.getsize(tmp) < os.path.getsize(f):
        os.replace(tmp, f)
    else:
        os.remove(tmp)
    after += os.path.getsize(f)
print("before %.0fKB -> after %.0fKB" % (before / 1024, after / 1024))
