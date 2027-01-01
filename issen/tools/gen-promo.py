# 紹介画像(1280x720)を作る。ゲーム画面は tools/promo-shot/ のスクリーンショット
import sys, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D = os.path.dirname(os.path.abspath(__file__))
FONT = sys.argv[1]  # 見出しの書体(アイコンと同じもの)
BODY = "/usr/share/fonts/truetype/fonts-japanese-gothic.ttf"
shots = ["1_before", "2_change", "3_good", "4_ohno"]
caps = ["1 ゴング！ 写真をよく見て", "2 バシッ！ どこかが変わる", "3 すばやくタップで救え！", "4 3秒すぎると OH NO!!"]
im = Image.open(D + "/promo-shot/1_before.png").convert("RGB").filter(ImageFilter.GaussianBlur(14))
im = Image.blend(im, Image.new("RGB", im.size, (10, 6, 20)), 0.55)
d = ImageDraw.Draw(im)
OL = (42, 10, 0)
def ctext(s, font, cx, y, fill, sw=10):
    w = d.textlength(s, font=font)
    d.text((cx - w / 2, y), s, font=font, fill=fill, stroke_width=sw, stroke_fill=OL)
ctext("神速で", ImageFont.truetype(FONT, 118), 235, 70, (255, 224, 64), 12)
ctext("反射せよ", ImageFont.truetype(FONT, 100), 235, 220, (255, 64, 80), 12)
ctext("神速反射で世界を救え！", ImageFont.truetype(FONT, 38), 235, 370, (255, 255, 255), 7)
bf = ImageFont.truetype(FONT, 28)
lines = [("写真のどこかで、ピンチ発生！", (255, 255, 255)), ("変わったところを見つけてタップ", (255, 224, 64)),
         ("見つけるまで点がどんどん減る", (255, 255, 255)), ("0.3秒以内なら MAGNIFICENT!!", (255, 140, 90))]
for i, (s, c) in enumerate(lines):
    ctext(s, bf, 235, 460 + i * 52, c, 4)
# 右側: ゲーム画面 2x2
W, H = 392, 221
for i, k in enumerate(shots):
    x = 478 + (i % 2) * (W + 12)
    y = 60 + (i // 2) * (H + 118)
    s = Image.open(D + "/promo-shot/" + k + ".png").convert("RGB").resize((W, H), Image.LANCZOS)
    d.rounded_rectangle([x - 5, y - 5, x + W + 5, y + H + 5], 10, fill=(255, 255, 255))
    im.paste(s, (x, y))
    cf = ImageFont.truetype(FONT, 28)
    tw = d.textlength(caps[i], font=cf)
    d.rounded_rectangle([x, y + H + 14, x + tw + 28, y + H + 64], 8, fill=(220, 30, 45), outline=(255, 255, 255), width=3)
    d.text((x + 14, y + H + 20), caps[i], font=cf, fill=(255, 255, 255))
im.save(os.path.join(D, "..", "promo.png"))
print("ok")
