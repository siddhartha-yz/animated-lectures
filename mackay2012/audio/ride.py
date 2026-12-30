"""Music fader used for the reading edition. No audio or source waveforms.

Signals here are 20 ms mean-square powers, not decibels or samples.
Inputs to the mixer are a matching classroom master and separately
licensed local recordings. Apply these gains only to the music.
"""

import csv
import itertools
import json
from pathlib import Path

import numpy as np

HZ = 50
STEP = 960


def db(power):
    return 10 * np.log10(np.maximum(1e-13, power))


class Plan:
    def __init__(self, folder: Path):
        def read(name):
            return json.loads((folder / name).read_text(encoding="utf8"))

        self.key = folder.name
        info = read("lecture.json")
        self.mix = read("mix.json")
        self.samples = self.mix["samples"]
        if self.samples != info["frames"] * 800 or self.mix["sampleRate"] != STEP * HZ:
            raise ValueError("Timeline mismatch")
        self.focus = [
            (a - info["offset"], b - info["offset"])
            for a, _, _, b, _, _ in read("voice.json")["focus"]
        ]
        with (folder / "board.tsv").open(encoding="utf8", newline="") as f:
            self.chalk = [
                (int(row["startFrame"]) / 60, int(row["endFrame"]) / 60)
                for row in csv.DictReader(f, delimiter="\t")
                if row["chalkDuck"] == "1"
            ]


def smooth(x, n):
    w = np.hanning(2 * n + 1)
    return np.convolve(np.pad(x, n, mode="edge"), w / w.sum(), "valid")


def ramp(x):
    return np.sin(np.pi * 0.5 * np.clip(x, 0, 1)) ** 2


def windows(v, level, minstep):
    idx = np.flatnonzero(v > level)
    return [
        ((int(j) + 1) / HZ, int(k) / HZ)
        for j, k in itertools.pairwise(idx)
        if k - j >= minstep
    ]


def region(t, a, b, pre, post):
    return np.clip(np.minimum(1 + (t - a) / pre, 1 + (b - t) / post), 0, 1)


def shade(arr, a, b, lift, pre=1.4, post=1.8):
    i, j = max(0, int((a - pre) * HZ)), min(len(arr), 1 + int((b + post) * HZ))
    if j <= i:
        return
    y = region(np.arange(i, j) / HZ, a, b, pre, post)
    arr[i:j] = np.maximum(arr[i:j], lift * y)


def voice_curve(e, plan):
    v = db(e)
    # 200 ms lookahead with a fast attack and slower release.
    presence = np.clip((smooth(v, 10) + 36) / 19, 0, 1)
    lead = np.lib.stride_tricks.sliding_window_view(np.pad(presence, (0, 9)), 10).mean(
        1
    )
    state = 0
    hist = []
    for z in lead:
        state += (z - state) * (0.29 if z > state else 0.044)
        hist.append(state)
    duck = 7.5 * smooth(np.array(hist), 9)
    base = 0.7 * duck + 0.3 * smooth(duck, 33)
    quiet = 2.5 * np.clip((smooth((v < -52) * 1.0, 125) - 0.65) / 0.35, 0, 1)
    room = np.zeros_like(v)
    for a, b in windows(v, -36, 76):
        shade(room, a - 0.02, b, 8)
    # Also cover taps that would otherwise split the long chalk sound into many short gaps.
    for a, b in plan.chalk:
        shade(room, a, b, 7)
    custom = plan.mix
    for a, b, g, why in custom["room"]:
        shade(room, a, b, g, 1.7, 2.1)
    # A study insert in this edition may have digital silence on the classroom track.
    # Carry the *same music phrase* through it at a calm level. Never gate, loop or add room tone.
    # L11's room floor is about -86 dBFS. Do not mistake chalk pauses
    # for the single digital insertion at player time 236.96–240.58.
    gaps = windows(v, custom["gapDb"], 21)
    carry = np.zeros_like(v)
    for a, b in gaps:
        shade(carry, a - 0.52, b + 0.52, 1, 1.6, 2.1)
    room = smooth(room, 10)
    relief = smooth(carry, 15)
    bed = base + quiet + room
    bed = bed * (1 - relief) + np.maximum(base, 5.1) * relief
    # Keep a little extra air around each identified distant speaker, including short interjections.
    people = np.zeros_like(v)
    for a, b in plan.focus:
        p85 = np.percentile(v[round(a * HZ) : round(b * HZ)], 85)
        atten = np.clip(-p85 - 25.5, 7.5, 19.5)
        shade(people, a - 0.12, b + 0.22, atten, 1.45, 1.95)
    for a, b, g, why in custom["people"]:
        shade(people, a, b, g, 1.7, 2.2)
    return np.maximum(bed, smooth(people, 15)), gaps


def margin(fg, bg, on):
    if not on.any() or bg[on].mean() <= 0:
        raise ValueError("No active voice or no music in the comparison window")
    return float(db(fg[on].mean()) - db(bg[on].mean()))


def adjust(plan, cue, e, duck, m):
    a, b, up, down, target = (cue[k] for k in ("start", "end", "up", "down", "target"))
    p = round(a * HZ)
    n = len(m)
    if n != round((b - a) * HZ):
        raise ValueError("Music duration mismatch")
    fg = e[p : p + n]
    on = db(fg) > -30
    opening = plan.key == "L01" and a == 0
    x = np.arange(n) / HZ
    env = ramp(np.minimum(x / up, (b - a - x) / down))
    avg = db(smooth(m, 110 if opening else 150))
    g = -duck[p : p + n] - (0.62 if opening else 0.68) * np.maximum(
        0, avg - np.median(avg[:940] if opening else avg)
    )
    # Match the MIT L01 Quantum Blue opening against the professor's first sentence.
    if opening:
        g += 4 * ramp((2.42 - x) / 1.1)
        g += margin(fg, m * 10 ** (g / 10) * env**2, (x < 18.6) & on) - 17
        g += ramp((x - 18.6) / 7) * (
            margin(fg, m * 10 ** (g / 10) * env**2, (x > 25.6) & on) - target
        )
    else:
        g += margin(fg, m * 10 ** (g / 10) * env**2, on) - target
    # If a distant remark still sits too close to the music, slowly back off around it.
    # Estimate from the actual two signals after EQ. Overlapping turns share a single dip.
    bg = m * 10 ** (g / 10) * env**2
    spare = np.zeros_like(g)
    for t0, t1 in plan.focus:
        lo = max(0, round((t0 - a) * HZ))
        hi = min(n, round((t1 - a) * HZ))
        if hi <= lo:
            continue
        d = db(fg[lo:hi].mean()) - db(bg[lo:hi].mean())
        shade(spare, t0 - a - 0.15, t1 - a + 0.2, np.clip(12.5 - d, 0, 10), 1.6, 2.2)
    g -= smooth(spare, 14)
    # Local notes in dB on the music fader. No post-processing on speech.
    for t0, t1, k, pre, post, note in plan.mix["trim"]:
        g += k * ramp(region(x + a, t0, t1, pre, post))
    gain = 10 ** (g / 20) * env
    return gain


def envelope(plan, voice, music):
    """Compute scalar amplitude gains. music(title) supplies a complete track's power."""
    if not (len(voice) - 1) * STEP < plan.samples <= len(voice) * STEP:
        raise ValueError("Voice duration mismatch")
    duck, gaps = voice_curve(voice, plan)
    gain = np.zeros_like(voice)
    end = 0
    for cue in plan.mix["cues"]:
        i, j, k = (round(cue[key] * HZ) for key in ("start", "end", "offset"))
        if not end <= i < j <= len(gain) or k < 0:
            raise ValueError("Cues overlap or exceed the lecture")
        power = music(cue["song"])[k : k + j - i]
        gain[i:j] = adjust(plan, cue, voice, duck, power)
        end = j
    if not np.isfinite(gain).all():
        raise ValueError("Nonfinite music gain")
    for a, b in gaps:
        if not np.all(gain[round(a * HZ) : round(b * HZ)] > 0):
            raise ValueError(f"Check the music through the quiet interval {a}–{b}")
    return gain, gaps
