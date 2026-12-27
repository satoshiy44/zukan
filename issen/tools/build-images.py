# 生成した写真(2048x1152 など)から、ゲーム用の画像を作る
# 使い方: python3 tools/build-images.py <元画像フォルダ> [確認用シートの出力先]
# 出力: image/sNN_bg.jpg(背景) と image/sNN_<key>.jpg(背景から変わった部分だけの切り抜き)、src/scenes.ts(切り抜きの位置)
import sys, os, json
from PIL import Image, ImageDraw
import numpy as np
from scipy import ndimage
SRC = sys.argv[1]
SHEET = sys.argv[2] if len(sys.argv) > 2 else None
W, H = 1280, 720
SM = (640, 360)  # 変化を探すときの大きさ
PAD = 18  # 切り抜きのまわりに足す余白(1280x720 で)
KEYS = [f"e{i:02d}" for i in range(1, 11)] + ["t1", "t2", "t3", "good", "bad"]
os.makedirs("image", exist_ok=True)
scenes = sorted({f[:2] for f in os.listdir(SRC) if f.endswith("_bg.png")})
data = {}
for s in scenes:
    bg = Image.open(f"{SRC}/{s}_bg.png").convert("RGB").resize((W, H), Image.LANCZOS)
    bg.save(f"image/s{s}_bg.jpg", quality=80, optimize=True, progressive=False)
    b = np.asarray(bg.resize(SM, Image.BILINEAR), dtype=float)
    data[s] = {}
    tiles = []
    for k in KEYS:
        im = Image.open(f"{SRC}/{s}_{k}.png").convert("RGB").resize((W, H), Image.LANCZOS)
        a = np.asarray(im.resize(SM, Image.BILINEAR), dtype=float)
        d = ndimage.gaussian_filter(np.abs(a - b).max(axis=2), 2)
        m = ndimage.binary_opening(d > 28, iterations=1)
        m = ndimage.binary_dilation(m, iterations=3)
        lab, n = ndimage.label(m)
        if n == 0:
            raise SystemExit(f"{s}_{k}: 変化が見つからない")
        sizes = ndimage.sum(m, lab, range(1, n + 1))
        keep = [i for i in range(n) if sizes[i] >= min(max(250, sizes.max() * 0.04), sizes.max())]
        sl = ndimage.find_objects(lab)
        x0 = min(sl[i][1].start for i in keep); x1 = max(sl[i][1].stop for i in keep)
        y0 = min(sl[i][0].start for i in keep); y1 = max(sl[i][0].stop for i in keep)
        f = W / SM[0]
        bx = [max(0, int(x0 * f) - PAD), max(0, int(y0 * f) - PAD), min(W, int(x1 * f) + PAD), min(H, int(y1 * f) + PAD)]
        im.crop(bx).save(f"image/s{s}_{k}.jpg", quality=82, optimize=True)
        data[s][k] = bx
        if SHEET:
            t = im.resize((480, 270)); dr = ImageDraw.Draw(t)
            dr.rectangle([v * 480 / W for v in bx], outline=(255, 0, 0), width=3); dr.text((6, 4), k, fill=(255, 255, 0))
            tiles.append(t)
    if SHEET:
        sh = Image.new("RGB", (480 * 4, 270 * 4)); sh.paste(bg.resize((480, 270)), (0, 0))
        for i, t in enumerate(tiles, 1):
            sh.paste(t, ((i % 4) * 480, (i // 4) * 270))
        sh.save(f"{SHEET}/u_{s}.jpg", quality=75)
lines = ["// tools/build-images.py が作るファイル。手で書きかえない", "// 場面ごとの、切り抜き画像の位置 [左, 上, 右, 下](1280x720)",
         "export const SCENE_BOXES: { [scene: string]: { [key: string]: number[] } } = {"]
for s in scenes:
    lines.append(f'\t"{s}": {{')
    lines += [f'\t\t"{k}": [{", ".join(map(str, v))}],' for k, v in data[s].items()]
    lines.append("\t},")
lines.append("};")
open("src/scenes.ts", "w").write("\n".join(lines) + "\n")
tot = sum(os.path.getsize("image/" + f) for f in os.listdir("image"))
print("scenes", scenes, "files", len(os.listdir("image")), "total KB", tot // 1024)
