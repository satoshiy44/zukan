"""一閃の効果音・BGM: 波形を合成して WAV を作り、ffmpeg で .ogg / .aac に変換する。
使い方: python3 tools/gen-audio.py
"""
import math
import os
import random
import struct
import subprocess
import tempfile
import wave

SR = 22050
OUT = os.path.join(os.path.dirname(__file__), "..", "audio")
random.seed(2027)


def env(t, dur, a=0.005, r=None):
    r = dur if r is None else r
    if t < a:
        return t / a
    return max(0.0, 1.0 - (t - a) / max(1e-6, r - a))


def osc(kind, phase):
    p = phase % 1.0
    if kind == "sin":
        return math.sin(2 * math.pi * p)
    if kind == "sq":
        return 1.0 if p < 0.5 else -1.0
    if kind == "saw":
        return 2 * p - 1
    if kind == "tri":
        return 4 * p - 1 if p < 0.5 else 3 - 4 * p
    return 0.0


def render(dur, fn):
    n = int(dur * SR)
    return [fn(i / SR) for i in range(n)]


def sweep(dur, f0, f1, kind="sin", vol=0.6, curve=1.0):
    ph = 0.0
    out = []
    for i in range(int(dur * SR)):
        t = i / SR
        f = f0 + (f1 - f0) * (t / dur) ** curve
        ph += f / SR
        out.append(osc(kind, ph) * env(t, dur) * vol)
    return out


def noise(dur, vol=0.6, decay=1.0):
    return [random.uniform(-1, 1) * vol * (1 - i / (dur * SR)) ** decay for i in range(int(dur * SR))]


def tone(freq, dur, kind="sq", vol=0.3, a=0.005, r=None):
    ph = 0.0
    out = []
    for i in range(int(dur * SR)):
        ph += freq / SR
        out.append(osc(kind, ph) * env(i / SR, dur, a, r) * vol)
    return out


def mix(*tracks, offsets=None):
    offsets = offsets or [0] * len(tracks)
    length = max(int(o * SR) + len(t) for t, o in zip(tracks, offsets))
    out = [0.0] * length
    for t, o in zip(tracks, offsets):
        s = int(o * SR)
        for i, v in enumerate(t):
            out[s + i] += v
    return out


def lowpass(x, k=0.2):
    y, prev = [], 0.0
    for v in x:
        prev += k * (v - prev)
        y.append(prev)
    return y


def save(name, samples, gain=1.0):
    peak = max(1e-6, max(abs(v) for v in samples))
    scale = min(1.0, 0.95 / peak) * gain
    with tempfile.TemporaryDirectory() as d:
        wav = os.path.join(d, name + ".wav")
        with wave.open(wav, "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes(b"".join(struct.pack("<h", int(max(-1, min(1, v * scale)) * 32767)) for v in samples))
        base = os.path.join(OUT, name)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-c:a", "libvorbis", "-q:a", "3", base + ".ogg"], check=True)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-c:a", "aac", "-b:a", "64k", "-f", "adts", base + ".aac"], check=True)
    print(name, round(len(samples) / SR, 2), "s")


def note(n):
    """MIDIノート番号 -> 周波数"""
    return 440.0 * 2 ** ((n - 69) / 12)


os.makedirs(OUT, exist_ok=True)


def bell(freq, dur, vol=0.3):
    out = []
    for i in range(int(dur * SR)):
        t = i / SR
        v = (math.sin(2 * math.pi * freq * t) + 0.4 * math.sin(2 * math.pi * freq * 2.01 * t)) * math.exp(-t * 6)
        out.append(v * vol)
    return out


def chip(freq, dur, vol=0.25):
    return tone(freq, dur, "sq", vol, 0.003, dur)


def kick(vol=0.8):
    return sweep(0.15, 150, 40, "sin", vol)


def chip(freq, dur, vol=0.25):
    return tone(freq, dur, "sq", vol, 0.003, dur)



def snare(vol=0.3):
    return [v * 0.6 for v in lowpass(noise(0.12, vol, 2.5), 0.5)]


def hat(vol=0.1):
    x = noise(0.04, vol, 3.0)
    lp = lowpass(x, 0.6)
    return [a - b for a, b in zip(x, lp)]


def koto(freq, dur, vol=0.3):
    """琴っぽい音: はじいてすぐ減る、少しうなりのある音"""
    out = []
    for i in range(int(dur * SR)):
        t = i / SR
        v = math.sin(2 * math.pi * freq * t) + 0.5 * math.sin(2 * math.pi * freq * 2.003 * t) + 0.25 * math.sin(2 * math.pi * freq * 3.01 * t)
        out.append(v * math.exp(-t * 7) * vol * min(1, t / 0.002))
    return out


def taiko(vol=0.9):
    return mix(sweep(0.35, 120, 50, "sin", vol), [v * 0.4 for v in lowpass(noise(0.08, 0.6, 2.0), 0.15)])

# ---- 曲を5つにするための楽器: 三味線(s)・笛(f) ----
def shamisen(freq, dur, vol=0.3):
    out = []
    ph = 0.0
    for i in range(int(dur * SR)):
        t = i / SR
        ph += freq / SR
        p = ph % 1.0
        v = (2 * p - 1) * 0.6 + math.sin(2 * math.pi * ph * 2) * 0.3
        out.append(v * math.exp(-t * 11) * vol * min(1, t / 0.001))
    return lowpass(out, 0.5)


def fue(freq, dur, vol=0.25):
    out = []
    ph = 0.0
    for i in range(int(dur * SR)):
        t = i / SR
        f = freq * (1 + 0.012 * math.sin(2 * math.pi * 5.5 * t) * min(1, t / 0.15))
        ph += f / SR
        v = math.sin(2 * math.pi * ph) + 0.15 * math.sin(4 * math.pi * ph)
        e = min(1, t / 0.04) * max(0.0, 1 - max(0.0, t - dur * 0.6) / (dur * 0.4))
        out.append((v + random.uniform(-0.08, 0.08)) * e * vol)
    return out




def kane(vol=0.25):
    """チキチン(すりがね)"""
    return mix(tone(2600, 0.08, "sq", vol * 0.25, 0.001, 0.08), [v * 0.5 for v in noise(0.06, vol, 3.0)], bell(3900, 0.12, vol * 0.3))


def place(track, buf, at):
    s = int(at * SR)
    for i, v in enumerate(track):
        if s + i < len(buf):
            buf[s + i] += v



# ======== BGM: 静かな緊張感(低いうなりと風の音、8秒でループ) ========
LOOP = 8.0
n = int(LOOP * SR)
X = int(0.6 * SR)
# 風: すこし長めに作り、はみ出たぶんを頭に重ねてつなぎ目をなくす
wind = lowpass(lowpass([random.uniform(-1, 1) for _ in range(n + X)], 0.05), 0.08)
for i in range(X):
    k = i / X
    wind[i] = wind[i] * k + wind[n + i] * (1 - k)
wind = wind[:n]
bgm = []
for i in range(n):
    t = i / SR
    # 周期が LOOP でわり切れる周波数・ゆれにして、つなぎ目が切れないようにする
    lfo = 0.5 + 0.5 * math.sin(2 * math.pi * t / LOOP)
    drone = 0.5 * math.sin(2 * math.pi * 55 * t) + 0.35 * math.sin(2 * math.pi * 82.5 * t) + 0.12 * math.sin(2 * math.pi * 110.25 * t)
    bgm.append(drone * (0.55 + 0.25 * lfo) + wind[i] * 6 * (0.3 + 0.7 * lfo))
save("bgm", bgm, 0.55)

# ======== 効果音 ========
def wood(freq, vol=0.6):
    """拍子木: かたい木のカン"""
    return mix(tone(freq, 0.09, "tri", vol, 0.0005, 0.09), tone(freq * 2.7, 0.05, "sin", vol * 0.4, 0.0005, 0.05),
               [v * 0.5 for v in noise(0.02, vol, 3.0)])


save("se_kan", mix(wood(1650, 0.7), wood(1600, 0.6), offsets=[0, 0.11]))
slash_n = noise(0.35, 1.0, 1.6)
slash_hp = [a - b for a, b in zip(slash_n, lowpass(slash_n, 0.35))]
save("se_slash", mix(slash_hp, sweep(0.18, 2600, 900, "sin", 0.25), bell(2350, 0.8, 0.22), bell(3520, 0.6, 0.1), offsets=[0, 0, 0.03, 0.03]))
save("se_foul", mix(sweep(0.45, 180, 70, "sq", 0.25), sweep(0.45, 186, 72, "sq", 0.2), offsets=[0, 0.015]))
save("se_good", mix(*[koto(note(m), 0.9, 0.3) for m in (69, 76, 81)], offsets=[0, 0.07, 0.14]))
save("se_best", mix(*[bell(note(m), 1.2, 0.22) for m in (81, 86, 88, 93)], offsets=[0, 0.08, 0.16, 0.24]))
save("se_drum", taiko(1.0))
save("se_result", mix(taiko(1.0), taiko(0.8), bell(note(69), 2.0, 0.3), bell(note(76), 2.0, 0.22), offsets=[0, 0.18, 0.18, 0.2]))
save("se_tick", tone(note(93), 0.04, "sin", 0.15, 0.001, 0.04))
