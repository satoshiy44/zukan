"""ピンチ0.2秒の効果音・BGM: 波形を合成して WAV を作り、ffmpeg で .ogg / .aac に変換する。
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



# ======== 楽器(アメリカのホームコメディ風) ========
def pluck(freq, dur, vol=0.4):
    """ピチカートのベース: はじいてすぐ減る"""
    out = []
    for i in range(int(dur * SR)):
        t = i / SR
        v = osc("tri", freq * t) + 0.3 * math.sin(2 * math.pi * freq * 2 * t)
        out.append(v * math.exp(-t * 9) * vol * min(1, t / 0.003))
    return lowpass(out, 0.35)


def marimba(freq, dur, vol=0.3):
    out = []
    for i in range(int(dur * SR)):
        t = i / SR
        v = math.sin(2 * math.pi * freq * t) + 0.25 * math.sin(2 * math.pi * freq * 3.98 * t) * math.exp(-t * 30)
        out.append(v * math.exp(-t * 8) * vol * min(1, t / 0.002))
    return out


def brass(freq, dur, vol=0.3):
    """金管: ふたつのノコギリ波を少しずらして、なめらかにする"""
    out = []
    for i in range(int(dur * SR)):
        t = i / SR
        f = freq * (1 + 0.006 * math.sin(2 * math.pi * 5 * t) * min(1, t / 0.2))
        v = osc("saw", f * t) + osc("saw", f * 1.004 * t + 0.3)
        e = min(1, t / 0.025) * (0.75 + 0.25 * math.exp(-t * 6)) * max(0.0, min(1, (dur - t) / 0.06))
        out.append(v * e * vol * 0.5)
    return lowpass(lowpass(out, 0.3), 0.4)


def cymbal(dur=1.2, vol=0.25):
    x = noise(dur, vol, 2.0)
    lp = lowpass(x, 0.5)
    return [a - b for a, b in zip(x, lp)]


def wrap(track, buf, at):
    """ループの曲に置く(はみ出たぶんは頭にまわす)"""
    s = int(at * SR)
    for i, v in enumerate(track):
        buf[(s + i) % len(buf)] += v


# ======== BGM: 忍び足のピチカート＋時計のようなハイハット＋木琴(テンポ120、8小節でループ) ========
BPM = 120
BEAT = 60 / BPM
BARS = 8
LOOP = BARS * 4 * BEAT
bgm = [0.0] * int(LOOP * SR)
# コード: Dm Dm Gm A7 / Dm Dm Bb A7(ベースは 1拍ずつ歩く)
BASS = [[50, 53, 57, 53], [50, 53, 57, 58], [55, 58, 62, 58], [57, 61, 64, 61],
        [50, 53, 57, 53], [50, 53, 57, 60], [58, 57, 55, 53], [57, 55, 53, 49]]
for bar, notes in enumerate(BASS):
    for k, m in enumerate(notes):
        wrap(pluck(note(m - 12), 0.45, 0.55), bgm, (bar * 4 + k) * BEAT)
    for k in range(8):
        # 時計のようなハイハット(裏を少し強く)
        wrap(hat(0.09 if k % 2 else 0.05), bgm, (bar * 4 + k * 0.5) * BEAT)
    wrap(kick(0.45), bgm, bar * 4 * BEAT)
    wrap(kick(0.35), bgm, (bar * 4 + 2) * BEAT)
    wrap(snare(0.16), bgm, (bar * 4 + 1) * BEAT)
    wrap(snare(0.16), bgm, (bar * 4 + 3) * BEAT)
# 木琴のメロディ(拍, MIDI, 長さ)。とぼけた感じで、ときどき半音でハラハラ
MEL = [(0.5, 74, 0.4), (1, 77, 0.4), (1.5, 76, 0.4), (2, 74, 0.8), (3.5, 69, 0.4),
       (4.5, 74, 0.4), (5, 77, 0.4), (5.5, 81, 0.4), (6, 80, 0.4), (6.5, 81, 0.8),
       (8.5, 79, 0.4), (9, 82, 0.4), (9.5, 81, 0.4), (10, 79, 0.8), (12, 76, 0.4), (12.5, 77, 0.4), (13, 79, 0.4), (13.5, 73, 0.9),
       (16.5, 74, 0.4), (17, 77, 0.4), (17.5, 76, 0.4), (18, 74, 0.8), (19.5, 69, 0.4),
       (20.5, 74, 0.4), (21, 77, 0.4), (21.5, 81, 0.4), (22, 84, 0.8),
       (24.5, 82, 0.4), (25, 81, 0.4), (25.5, 79, 0.4), (26, 77, 0.4), (26.5, 76, 0.4), (27, 74, 0.4),
       (28, 73, 0.4), (28.5, 76, 0.4), (29, 79, 0.4), (29.5, 82, 0.4), (30, 81, 1.2)]
for at, m, d in MEL:
    wrap(marimba(note(m), d + 0.3, 0.33), bgm, at * BEAT)
# 4小節ごとに、金管の短い合いの手
for bar in (3, 7):
    for k, m in enumerate((69, 68, 69)):
        wrap(brass(note(m - 12), 0.18, 0.22), bgm, (bar * 4 + 2 + k * 0.5) * BEAT)
save("bgm", bgm, 0.6)

# ======== 効果音(アメリカのテレビ番組風) ========
# 開始: ドラムロール → 金管の「パパーン！」
roll = [0.0] * int(1.0 * SR)
for k in range(18):
    place(snare(0.10 + 0.012 * k), roll, k * 0.05)
fan = mix(*[brass(note(m), 0.7, 0.3) for m in (60, 64, 67, 72)])
save("se_start", mix(roll, fan, cymbal(1.4, 0.3), offsets=[0, 0.92, 0.92]))
# 1本ごとの始まり: 金管の「パッ・パー」
save("se_round", mix(brass(note(67), 0.12, 0.32), brass(note(72), 0.12, 0.25), brass(note(67), 0.45, 0.32), brass(note(72), 0.45, 0.25),
                     kick(0.5), cymbal(0.6, 0.18), offsets=[0, 0, 0.16, 0.16, 0.16, 0.16]))
# GOOD: 「ポン！」とキャッチ＋金管の明るい和音
save("se_slash", mix(sweep(0.08, 300, 900, "sin", 0.5), marimba(note(84), 0.5, 0.35), offsets=[0, 0.03]))
save("se_good", mix(*[brass(note(m), 0.6, 0.25) for m in (72, 76, 79)], offsets=[0, 0.05, 0.1]))
# OH NO / フライング: クイズ番組のブザー
save("se_foul", mix(tone(110, 0.55, "saw", 0.3, 0.005, 0.55), tone(116, 0.55, "saw", 0.3, 0.005, 0.55), tone(220, 0.55, "sq", 0.1, 0.005, 0.55)))
# 結果: ドラムロール → ファンファーレ
fan2 = mix(brass(note(67), 0.16, 0.3), brass(note(67), 0.16, 0.3), brass(note(72), 0.9, 0.3), brass(note(76), 0.9, 0.25), brass(note(79), 0.9, 0.22),
           offsets=[0, 0.18, 0.36, 0.36, 0.36])
save("se_result", mix(roll, fan2, cymbal(1.6, 0.3), offsets=[0, 0.92, 1.28]))
# ゴング(ボクシングの「カーン！」): 金属的な、倍音のずれた音が長く響く
def gong_bell(freq, dur, vol=0.4):
    out = []
    parts = [(1.0, 1.0, 2.2), (2.76, 0.6, 3.5), (5.40, 0.35, 5.0), (8.93, 0.2, 7.0), (1.5, 0.25, 4.0)]
    for i in range(int(dur * SR)):
        t = i / SR
        v = sum(a * math.sin(2 * math.pi * freq * r * t) * math.exp(-t * d) for r, a, d in parts)
        out.append(v * vol * min(1, t / 0.001))
    return out
hitn = [v * 0.5 for v in noise(0.03, 0.8, 3.0)]
save("se_gong", mix(gong_bell(740, 1.6, 0.45), hitn, gong_bell(740, 1.2, 0.3), offsets=[0, 0, 0.32]))
# バシッ！: 平手打ちのような、するどい破裂音＋低いドン
crack = noise(0.09, 1.0, 4.0)
crack_hp = [a - b for a, b in zip(crack, lowpass(crack, 0.35))]
save("se_bash", mix(crack_hp, [v * 0.8 for v in lowpass(noise(0.05, 0.9, 2.5), 0.5)], sweep(0.18, 160, 45, "sin", 0.9), offsets=[0, 0, 0]))
