"""アイコン(320x320・透過なし・100KB以下)と紹介画像(1280x720)を作る。
使い方: python3 tools/gen-brand.py  → icon.png / promo.png
紹介画像の各屋台の絵は tools/promo-shot/ のゲーム画面(1280x720)を使う。"""
import math
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FONT = "/usr/share/fonts/truetype/fonts-japanese-gothic.ttf"
OL = (58, 30, 42, 255)


def img(n):
    for ext in (".png", ".jpg"):
        p = os.path.join(ROOT, "image", n + ext)
        if os.path.exists(p):
            return Image.open(p).convert("RGBA")
    raise FileNotFoundError(n)


def put(c, im, x, y, w, shadow=True):
    h = int(im.height * w / im.width)
    im = im.resize((w, h), Image.LANCZOS)
    if shadow:
        sh = Image.new("RGBA", im.size, (60, 20, 10, 0))
        sh.putalpha(im.getchannel("A").point(lambda v: v * 0.35))
        sh = sh.filter(ImageFilter.GaussianBlur(6))
        c.alpha_composite(sh, (int(x + 6), int(y + 10)))
    c.alpha_composite(im, (int(x), int(y)))


def title(c, txt, cx, y, size, fill, edge, rot=0, w=None):
    S = c.width
    ft = ImageFont.truetype(FONT, size)
    d = ImageDraw.Draw(c)
    tw = d.textlength(txt, font=ft)
    tl = Image.new("RGBA", (S, int(size * 1.8)))
    td = ImageDraw.Draw(tl)
    x = cx - tw / 2
    k = size / 132
    td.text((x, size * 0.3), txt, font=ft, fill=OL, stroke_width=int(30 * k), stroke_fill=OL)
    td.text((x, size * 0.3), txt, font=ft, fill=edge, stroke_width=int(20 * k), stroke_fill=edge)
    td.text((x, size * 0.3), txt, font=ft, fill=fill, stroke_width=max(1, int(5 * k)), stroke_fill=fill)
    if rot:
        tl = tl.rotate(rot, resample=Image.BICUBIC, center=(cx, size * 0.9))
    c.alpha_composite(tl, (0, int(y)))


def rays(c, cx, cy, n, col):
    r = Image.new("RGBA", c.size)
    rd = ImageDraw.Draw(r)
    for i in range(n):
        a0 = i * math.pi * 2 / n
        a1 = a0 + math.pi / n
        rd.polygon([(cx, cy), (cx + 2000 * math.cos(a0), cy + 2000 * math.sin(a0)), (cx + 2000 * math.cos(a1), cy + 2000 * math.sin(a1))], fill=col)
    c.alpha_composite(r)


# ======== アイコン ========
S = 640  # 2倍で描いて縮める
c = Image.new("RGBA", (S, S))
d = ImageDraw.Draw(c)
for r in range(int(S * 0.8), 0, -2):
    t = r / (S * 0.8)
    d.ellipse((S / 2 - r, S * 0.52 - r, S / 2 + r, S * 0.52 + r), fill=(255, int(236 - 120 * t), int(170 - 120 * t), 255))
rays(c, S / 2, S * 0.5, 24, (255, 250, 230, 70))
# ちょうちん(上のすみ)
put(c, img("chochin_on"), 18, 150, 90)
put(c, img("chochin_on"), S - 108, 150, 90)
# キャラ: パンダ(左)とゾウ(右)、まん中に金魚とおみくじ
put(c, img("ele_joy"), 300, 170, 330)
put(c, img("panda_joy"), 20, 150, 300)
put(c, img("kuji8"), 258, 300, 110)
put(c, img("fish_gold"), 250, 430, 130, False)
title(c, "えんにち", S / 2, -40, 150, (255, 236, 60, 255), (232, 52, 40, 255), 3)
title(c, "5番勝負", S / 2, 412, 140, (255, 255, 255, 255), (40, 110, 230, 255), -3)
for i in range(16):
    col = (232, 64, 42, 255) if i % 2 else (255, 255, 255, 255)
    L = S / 16
    for (x0, y0, x1, y1) in [(i * L, 0, (i + 1) * L, 16), (i * L, S - 16, (i + 1) * L, S), (0, i * L, 16, (i + 1) * L), (S - 16, i * L, S, (i + 1) * L)]:
        d.rectangle((x0, y0, x1, y1), fill=col)
out = c.resize((320, 320), Image.LANCZOS).convert("RGB")
q = out.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG).convert("RGB")
q.save(os.path.join(ROOT, "icon.png"), optimize=True)
print("icon.png", os.path.getsize(os.path.join(ROOT, "icon.png")))

# ======== 紹介画像 ========
W, H = 1280, 720
p = img("keidai_bg").resize((W, H))
p = ImageEnhance.Brightness(p.filter(ImageFilter.GaussianBlur(4))).enhance(0.75).convert("RGBA")
rays(p, 250, 300, 30, (255, 240, 180, 40))
STAGES = [("kingyo", "金魚すくい"), ("shateki", "射的"), ("saisen", "さいせんなげ"), ("hane", "羽根つき"), ("kuji", "おみくじ")]
TW, TH = 372, 210
dp = ImageDraw.Draw(p)
ft = ImageFont.truetype(FONT, 30)
for i, (k, name) in enumerate(STAGES):
    col, row = i % 2, i // 2
    x, y = 500 + col * (TW + 24), 18 + row * (TH + 22)
    shot = Image.open(os.path.join(ROOT, "tools", "promo-shot", k + ".png")).convert("RGBA").resize((TW, TH), Image.LANCZOS)
    dp.rounded_rectangle((x - 6, y - 6, x + TW + 6, y + TH + 6), 14, fill=(255, 255, 255, 255), outline=OL, width=4)
    p.alpha_composite(shot, (x, y))
    tag = "%d %s" % (i + 1, name)
    tw = dp.textlength(tag, font=ft)
    dp.rounded_rectangle((x - 10, y + TH - 34, x + tw + 26, y + TH + 14), 10, fill=(232, 52, 40, 255), outline=OL, width=4)
    dp.text((x + 8, y + TH - 30), tag, font=ft, fill=(255, 255, 255, 255))
# 6マス目: おみくじの倍率
x, y = 500 + (TW + 24), 18 + 2 * (TH + 22)
dp.rounded_rectangle((x - 6, y - 6, x + TW + 6, y + TH + 6), 14, fill=(58, 30, 42, 230), outline=(255, 220, 80, 255), width=5)
for j, k in enumerate((7, 8, 7)):
    put(p, img("kuji%d" % k), x + 22 + j * 66, y + 20, 70, False)
dp.text((x + 228, y + 46), "×4", font=ImageFont.truetype(FONT, 72), fill=(255, 232, 64, 255), stroke_width=5, stroke_fill=OL)
dp.text((x + 18, y + 136), "最後のおみくじで", font=ImageFont.truetype(FONT, 28), fill=(255, 255, 255, 255))
dp.text((x + 18, y + 170), "合計点に倍率！大逆転", font=ImageFont.truetype(FONT, 28), fill=(255, 140, 210, 255))
# 左: ロゴとキャラ
put(p, img("logo"), 20, 10, 450)
put(p, img("panda_joy"), 10, 420, 240)
put(p, img("ele_joy"), 240, 430, 250)
p.convert("RGB").save(os.path.join(ROOT, "promo.png"), optimize=True)
print("promo.png", os.path.getsize(os.path.join(ROOT, "promo.png")))
