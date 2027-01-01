# icon.png を投稿用の icon.jpg(320x320・100KB未満)にする。最後に大きさを確かめる
import os
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)) + "/.."
im = Image.open(D + "/icon.png").convert("RGB")
assert im.size == (320, 320), im.size
for q in (92, 90, 88, 85, 80, 75):
    im.save(D + "/icon.jpg", "JPEG", quality=q, optimize=True)
    n = os.path.getsize(D + "/icon.jpg")
    if n < 95 * 1024:
        break
assert n < 100 * 1024, n
print("icon.jpg", im.size, n, "bytes (quality", q, ")")
