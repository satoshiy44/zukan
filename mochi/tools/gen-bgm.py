# 曲(10曲)を1本ずつのBGMファイルにする。
# ゲームの中で1音ずつ効果音として鳴らすと、端末が重いときにテンポがゆれるので、前もって1本にまぜておく。
# src/main.ts の SECTIONS / SONGS / FIRST_SEC と同じ並びで、効果音 audio/se_*.ogg をまぜる。
# 使い方: python3 tools/gen-bgm.py  → audio/bgm0〜bgm9 (.ogg/.aac)
# ※ src/main.ts の曲・テンポ・時間を変えたら、これも同じに直して作り直すこと。
import os, re, subprocess, json
import numpy as np

ROOT = os.path.join(os.path.dirname(__file__), "..")
SR = 44100
src = open(os.path.join(ROOT, "src", "main.ts"), encoding="utf-8").read()


def const(name):
    return float(re.search(r"const " + name + r" = ([0-9.]+)", src).group(1))


INTRO, END, FIRST, MUSIC_VOL = const("INTRO_SEC"), const("END_SEC"), const("FIRST_SEC"), const("MUSIC_VOL")
TIME = 70
PLAY = max(30, TIME - INTRO - END)
secs = [(float(t), float(b), r == "true") for t, b, r in
        re.findall(r"\{\s*t: (\d+), bpm: (\d+), pats: \[[^\]]*\],\s*name: \"[^\"]*\", rush: (true|false)", src)]
songs = []
for m in re.finditer(r"name: \"([^\"]+)\", inst: \"(\w+)\", drum: \"([^\"]+)\", mel: \[([^\]]+)\]", src):
    songs.append((m.group(1), m.group(2), m.group(3), [int(v) for v in m.group(4).replace("\n", " ").split(",") if v.strip()]))
assert len(secs) == 5 and len(songs) == 10, (len(secs), len(songs))


def section_at(t):
    s = secs[0]
    for q in secs:
        if t >= q[0] * PLAY / 62:
            s = q
    return s


# 8分音符の時刻(ゲームと同じ足し算)
slots = []
t = FIRST
while t < PLAY - 0.8:
    for k in range(8):
        if not t < PLAY - 0.8:
            break
        sec = section_at(t)
        slots.append((t, sec[2]))
        t += 60 / sec[1] / 2

cache = {}


def wav(name):
    if name not in cache:
        raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", os.path.join(ROOT, "audio", "se_" + name + ".ogg"),
                              "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
        cache[name] = np.frombuffer(raw, dtype=np.float32)
    return cache[name]


def add(buf, name, at, vol):
    w = wav(name) * min(1.0, vol * MUSIC_VOL)
    i = int(round(at * SR))
    buf[i:i + len(w)] += w[:max(0, len(buf) - i)]


for si, (name, inst, drum, mel) in enumerate(songs):
    buf = np.zeros(int((PLAY + 1.5) * SR), dtype=np.float32)
    for idx, (st, rush) in enumerate(slots):
        dr = drum[idx % 8]
        if dr in "Dd":
            add(buf, "don", st, 0.55 if dr == "D" else 0.38)
        elif dr == "k":
            add(buf, "ka", st, 0.3)
        m = mel[idx % len(mel)]
        ins = inst[(idx // 8) % len(inst)]
        if m >= 0:
            add(buf, ins + str(m), st, (0.42 if rush else 0.32) * (1.1 if ins == "f" else 1))
    # ラスト10秒の太鼓のロール(2フレームに1回 = 1/15秒ごと、0.7秒)
    r0 = PLAY - 10
    for k in range(11):
        add(buf, "don", r0 + k / 15, 0.45)
    peak = float(np.max(np.abs(buf)))
    buf = np.tanh(buf * 1.1) / np.tanh(1.1) if peak > 0.9 else buf  # 割れないように、やわらかくおさえる
    pcm = (np.clip(buf, -1, 1) * 0.9 * 32767).astype("<i2").tobytes()
    base = os.path.join(ROOT, "audio", "bgm" + str(si))
    for ext, codec in ((".ogg", ["-c:a", "libvorbis", "-q:a", "0", "-ar", "22050"]), (".aac", ["-c:a", "aac", "-b:a", "32k", "-ar", "22050"])):
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-"] + codec +
                       [base + ext], input=pcm, check=True)
    print("bgm" + str(si), name, "peak %.2f" % peak, os.path.getsize(base + ".ogg"), os.path.getsize(base + ".aac"))
print("slots", len(slots), "last", round(slots[-1][0], 2))
