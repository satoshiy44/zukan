# アイコン(320x320)を作る: 親指を立てる主役の写真に「神速反射！」
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os, sys
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
FONT = "/usr/share/fonts/truetype/fonts-japanese-gothic.ttf"
bg = Image.open(D + "/image/s02_bg.jpg").convert("RGB")
good = Image.open(D + "/image/s02_good.jpg").convert("RGB")
bg.paste(good, (508, 164))
cx, cy, r = 597, 300, 300
im = bg.crop((cx - r, cy - r, cx + r, cy + r)).resize((320, 320), Image.LANCZOS)
# 上下を少し暗くして文字を読みやすく
sh = Image.new("L", (320, 320), 0)
ds = ImageDraw.Draw(sh)
for y in range(320):
    a = max(0, 1 - abs(y - 160) / 160) 
    ds.line([(0, y), (320, y)], fill=int(150 * (1 - a) ** 1.5))
im = Image.composite(Image.new("RGB", (320, 320), (0, 0, 0)), im, sh)
im.save(sys.argv[1] if len(sys.argv) > 1 else "icon_base.png")
# 太い文字はブラウザで描く(tools/gen-icon.js)
