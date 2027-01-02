# -*- coding: utf-8 -*-
"""纯 Python 生成轻柔铺底配乐（Am–F–C–G），无 FluidSynth 时兜底。"""
import json, os, wave
import numpy as np

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out")
total = json.load(open(os.path.join(OUT, "timings.json"), encoding="utf-8"))["total"]
dur = total + 2.0
sr = 44100
n = int(dur * sr)
t = np.arange(n) / sr
bpm = 84.0
beat = 60.0 / bpm
bar = 4 * beat

def midi_hz(m):
    return 440.0 * 2 ** ((m - 69) / 12.0)

chords = [
    [57, 60, 64, 69],  # Am
    [53, 57, 60, 65],  # F
    [48, 52, 55, 60],  # C
    [43, 47, 50, 55],  # G
]
left = np.zeros(n, dtype=np.float64)
right = np.zeros(n, dtype=np.float64)
n_bars = int(dur / bar) + 1
for b in range(n_bars):
    t0 = b * bar
    t1 = min(dur, t0 + bar + 0.6)
    i0 = int(t0 * sr); i1 = min(n, int(t1 * sr))
    if i1 <= i0:
        continue
    tt = t[i0:i1] - t0
    env = np.clip(tt / 0.8, 0, 1) * np.clip((t1 - t[i0:i1]) / 0.8, 0, 1)
    env = env ** 1.5 * 0.16
    ch = chords[b % 4]
    # pad: detuned sines + soft harmonics
    for k, m in enumerate(ch):
        f = midi_hz(m)
        w = np.sin(2 * np.pi * f * tt) + 0.22 * np.sin(2 * np.pi * 2 * f * tt) + 0.08 * np.sin(2 * np.pi * 3 * f * tt)
        pan = 0.25 + 0.5 * (k / max(1, len(ch) - 1))
        left[i0:i1] += env * w * (1 - pan) * 0.55
        right[i0:i1] += env * w * pan * 0.55
    # soft arpeggio bell
    pat = [0, 1, 2, 3, 2, 1, 2, 3]
    for j in range(8):
        ts = t0 + j * beat * 0.5
        if ts >= dur:
            break
        is0 = int(ts * sr); is1 = min(n, int((ts + 1.6) * sr))
        if is1 <= is0:
            continue
        tl = t[is0:is1] - ts
        m = ch[pat[j]] + 12
        f = midi_hz(m)
        tone = np.sin(2 * np.pi * f * tl) * np.exp(-tl * 2.6) * 0.055
        pan = 0.35 if j % 2 == 0 else 0.65
        left[is0:is1] += tone * (1 - pan)
        right[is0:is1] += tone * pan
    # bass
    root = ch[0] - 12
    fr = midi_hz(root)
    bass = (np.sin(2 * np.pi * fr * tt) + 0.2 * np.sin(2 * np.pi * 2 * fr * tt)) * env * 0.55
    left[i0:i1] += bass * 0.5
    right[i0:i1] += bass * 0.5

# global gentle fade in/out
fade = int(2.0 * sr)
ramp = np.linspace(0, 1, fade)
left[:fade] *= ramp; right[:fade] *= ramp
left[-fade:] *= ramp[::-1]; right[-fade:] *= ramp[::-1]
peak = max(np.max(np.abs(left)), np.max(np.abs(right)), 1e-9)
left = left / peak * 0.55
right = right / peak * 0.55
inter = np.empty(n * 2, dtype=np.int16)
inter[0::2] = (left * 32767).astype(np.int16)
inter[1::2] = (right * 32767).astype(np.int16)
with wave.open(os.path.join(OUT, "music.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes(inter.tobytes())
print("music.wav written", dur, "s")
