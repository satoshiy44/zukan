"""えんにち5番勝負の効果音・BGM: 波形を合成して WAV を作り、ffmpeg で .ogg / .aac に変換する。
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


# ======== BGM: にぎやかなお祭りばやし(150BPM、8小節でループ) ========
BPM = 150
E8 = 60 / BPM / 2
STEPS = 64
bgm = [0.0] * int(STEPS * E8 * SR)
drum = "D.dkD.ddD.dkDddd"
mel = [74, -1, 76, 79, 81, -1, 79, 76, 74, -1, 72, 74, 76, -1, -1, -1, 79, -1, 81, 83, 86, -1, 83, 81, 79, 81, 79, 76, 74, -1, -1, -1,
       86, -1, 83, 81, 83, -1, 81, 79, 81, -1, 79, 76, 79, -1, -1, -1, 74, 76, 79, -1, 76, 74, 72, -1, 74, -1, 76, -1, 74, -1, -1, -1]
bass = [50, 50, 57, 50, 55, 55, 50, 55]
for st in range(STEPS):
    t = st * E8
    d = drum[st % 16]
    if d == "D":
        place(taiko(0.75), bgm, t)
    elif d == "d":
        place(taiko(0.45), bgm, t)
    elif d == "k":
        place(mix(tone(1800, 0.05, "sq", 0.04, 0.001, 0.05), [v * 0.3 for v in noise(0.04, 0.3, 3.0)]), bgm, t)
    if st % 2 == 1:
        place(kane(0.22), bgm, t)
    if mel[st] >= 0:
        place(fue(note(mel[st]), E8 * 1.6, 0.2), bgm, t)
    if st % 2 == 0:
        place(shamisen(note(bass[(st // 8) % 8]), 0.3, 0.26), bgm, t)
save("bgm", bgm)

# ======== 効果音 ========
save("se_tap", mix(sweep(0.06, 900, 1400, "sin", 0.3)))
save("se_lock", mix(tone(1200, 0.05, "sq", 0.12, 0.001, 0.05), sweep(0.08, 300, 120, "sin", 0.4)))
save("se_scoop", mix([v * 0.7 for v in lowpass(noise(0.35, 0.8, 1.5), 0.3)], sweep(0.25, 300, 900, "sin", 0.2)))
save("se_catch", mix(*[sweep(0.08, 600 + k * 180, 1200 + k * 200, "sin", 0.18) for k in range(5)], offsets=[k * 0.05 for k in range(5)]))
save("se_gold", mix(*[bell(note(n), 0.5, 0.18) for n in (88, 91, 95, 100)], offsets=[0, 0.06, 0.12, 0.18]))
save("se_gauge", tone(note(84), 0.05, "sq", 0.08, 0.001, 0.05))
save("se_gaugemax", mix(*[bell(note(n), 0.6, 0.2) for n in (84, 88, 91, 96, 100)], offsets=[0, 0.04, 0.08, 0.12, 0.16]))
save("se_shot", mix([v * 1.0 for v in lowpass(noise(0.4, 1.0, 1.2), 0.5)], sweep(0.3, 160, 40, "sin", 0.9), *[sweep(0.05, 900, 400, "sq", 0.06) for _ in range(6)],
                    offsets=[0, 0, 0.02, 0.05, 0.08, 0.1, 0.13, 0.16]))
save("se_hit", mix(sweep(0.07, 700, 300, "sin", 0.4), tone(1500, 0.03, "sq", 0.05, 0.001, 0.03)))
save("se_fall", mix(sweep(0.4, 600, 150, "tri", 0.25), taiko(0.5), offsets=[0, 0.36]))
save("se_get", mix(*[koto(note(n), 0.5, 0.25) for n in (79, 83, 86, 91)], bell(note(98), 0.5, 0.15), offsets=[0, 0.07, 0.14, 0.21, 0.28]))
save("se_place", mix(sweep(0.12, 220, 90, "sin", 0.6), [v * 0.4 for v in lowpass(noise(0.06, 0.6, 2.0), 0.4)]))
save("se_perfect", mix(*[koto(note(n), 0.5, 0.22) for n in (86, 91)], bell(note(98), 0.4, 0.14), offsets=[0, 0.05, 0.08]))
save("se_good", koto(note(86), 0.3, 0.22))
save("se_whiff", sweep(0.18, 900, 300, "sin", 0.15))
save("se_hane", mix(tone(1100, 0.05, "tri", 0.4, 0.001, 0.05), tone(2300, 0.03, "sq", 0.08, 0.001, 0.03), sweep(0.06, 500, 200, "sin", 0.3)))
save("se_ink", mix([v * 0.8 for v in lowpass(noise(0.3, 0.8, 1.5), 0.25)], sweep(0.4, 400, 120, "sq", 0.12), offsets=[0, 0.05]))
save("se_grab", mix([v * 0.5 for v in lowpass(noise(0.12, 0.6, 1.5), 0.7)], sweep(0.1, 500, 1100, "sin", 0.2)))
save("se_bad", mix(sweep(0.5, 300, 90, "sq", 0.18), sweep(0.5, 310, 95, "sq", 0.14), offsets=[0, 0.02]))
roll = [0.0] * int(1.6 * SR)
for k in range(28):
    place(taiko(0.35 + k * 0.015), roll, k * 0.055)
save("se_roll", roll)
save("se_mult", mix(taiko(1.0), bell(note(74), 1.2, 0.3), bell(note(81), 1.2, 0.25), [v * 0.5 for v in lowpass(noise(1.0, 0.6, 1.2), 0.6)], offsets=[0, 0, 0.02, 0]))
save("se_count", tone(note(81), 0.14, "sq", 0.2))
save("se_start", mix(sweep(0.25, 1800, 2600, "sin", 0.25), sweep(0.25, 2600, 1800, "sin", 0.25), taiko(0.9), taiko(0.9), offsets=[0, 0.25, 0.5, 0.65]))
save("se_end", mix(*[taiko(0.8) for _ in range(3)], bell(note(79), 1.0, 0.3), offsets=[0, 0.14, 0.28, 0.4]))
save("se_finish", mix(*[taiko(0.9) for _ in range(4)], *[koto(note(n), 0.9, 0.25) for n in (74, 76, 79, 83, 86)], offsets=[0, 0.14, 0.28, 0.42, 0.5, 0.56, 0.62, 0.68, 0.74]))
cheer = lowpass(noise(1.2, 0.5, 0.5), 0.35)
cheer = [v * min(1, i / (0.12 * SR)) for i, v in enumerate(cheer)]
voices, offs = [], []
for k in range(22):
    f = random.uniform(500, 1100)
    voices.append(sweep(random.uniform(0.3, 0.6), f, f * random.uniform(1.1, 1.4), "tri", 0.05, 0.5))
    offs.append(random.uniform(0, 0.5))
save("se_cheer", mix(cheer, *voices, offsets=[0] + offs))
save("se_coin", mix(bell(note(100), 0.25, 0.22), bell(note(103), 0.3, 0.16), tone(5200, 0.03, "sq", 0.04, 0.001, 0.03), offsets=[0, 0.05, 0]))
suzu = [0.0] * int(0.9 * SR)
for k in range(14):
    place(bell(note(96 + (k % 3) * 2), 0.3, 0.16 * (1 - k / 16)), suzu, k * 0.05)
save("se_suzu", suzu)
save("se_clatter", mix(*[tone(2400 - k * 300, 0.04, "sq", 0.06, 0.001, 0.04) for k in range(4)], [v * 0.3 for v in noise(0.1, 0.4, 2.0)], offsets=[0, 0.09, 0.16, 0.21, 0]))
