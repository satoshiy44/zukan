# アイコン(320x320・透過なし)を作る。キャラと臼を大きく、文字は「ペッタン!」だけ。
# 使い方: python3 tools/gen-icon.py  → icon.png
import math, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
ROOT = os.path.join(os.path.dirname(__file__), "..")
S = 640  # 2倍で描いて縮める
img = lambda n: Image.open(os.path.join(ROOT, "image", n + ".png")).convert("RGBA")

c = Image.new("RGBA", (S, S))
d = ImageDraw.Draw(c)
# 背景: 赤からオレンジの放射グラデーション
for r in range(int(S * 0.75), 0, -2):
    t = r / (S * 0.75)
    col = (int(255 - 25 * t), int(214 - 140 * t), int(150 - 110 * t), 255)
    d.ellipse((S / 2 - r, S * 0.55 - r, S / 2 + r, S * 0.55 + r), fill=col)
# 集中線
rays = Image.new("RGBA", (S, S)); rd = ImageDraw.Draw(rays)
cx, cy = S / 2, S * 0.62
for i in range(24):
    a0 = i * math.pi * 2 / 24; a1 = a0 + math.pi / 24
    rd.polygon([(cx, cy), (cx + 900 * math.cos(a0), cy + 900 * math.sin(a0)), (cx + 900 * math.cos(a1), cy + 900 * math.sin(a1))],
               fill=(255, 250, 230, 60))
c.alpha_composite(rays)

def put(im, x, y, w, shadow=True):
    h = int(im.height * w / im.width); im = im.resize((w, h), Image.LANCZOS)
    if shadow:
        sh = Image.new("RGBA", im.size, (80, 20, 10, 0)); sh.putalpha(im.getchannel("A").point(lambda v: v * 0.35))
        sh = sh.filter(ImageFilter.GaussianBlur(6)); c.alpha_composite(sh, (int(x + 6), int(y + 10)))
    c.alpha_composite(im, (int(x), int(y)))

# 臼ともち(下の真ん中)
put(img("usu"), 110, 452, 420)
put(img("mochi"), 186, 408, 268, False)
# うさぎ(左・杵をふりあげる)とたぬき(右・手を入れる)
put(img("usagi_up"), -40, 110, 420)
put(img("tanuki_hand"), 300, 168, 380)

# 文字「ペッタン!」
f = ImageFont.truetype("/usr/share/fonts/truetype/fonts-japanese-gothic.ttf", 140)
txt = "ペッタン!"
tw = d.textlength(txt, font=f)
tl = Image.new("RGBA", (S, 220)); td = ImageDraw.Draw(tl)
td.text(((S - tw) / 2, 30), txt, font=f, fill=(255, 255, 255, 255), stroke_width=20, stroke_fill=(70, 20, 30, 255))
td.text(((S - tw) / 2, 30), txt, font=f, fill=(255, 250, 235, 255), stroke_width=12, stroke_fill=(230, 50, 40, 255))
td.text(((S - tw) / 2, 30), txt, font=f, fill=(255, 250, 235, 255), stroke_width=4, stroke_fill=(255, 250, 235, 255))  # 太字にする
tl = tl.rotate(5, resample=Image.BICUBIC, center=(S / 2, 110))
c.alpha_composite(tl, (0, -10))
# 紅白の枠
for i in range(16):
    col = (232, 64, 42, 255) if i % 2 else (255, 255, 255, 255)
    L = S / 16
    for (x0, y0, x1, y1) in [(i * L, 0, (i + 1) * L, 16), (i * L, S - 16, (i + 1) * L, S), (0, i * L, 16, (i + 1) * L), (S - 16, i * L, S, (i + 1) * L)]:
        d2 = ImageDraw.Draw(c); d2.rectangle((x0, y0, x1, y1), fill=col)

out = c.resize((320, 320), Image.LANCZOS).convert("RGB")
out.save(os.path.join(ROOT, "icon.png"), optimize=True)
print("wrote icon.png", os.path.getsize(os.path.join(ROOT, "icon.png")))
