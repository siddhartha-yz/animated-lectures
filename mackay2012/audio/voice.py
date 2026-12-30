"""Rebuild the recorded voice and chalk master for one matching local original.

Run voice.py L16 lecture.mp4 voice.flac. No network calls, music or synthesis.
Use the uncut original, including its head and tail. Only the output is trimmed.
"""

import argparse
import json
import os
import re
import subprocess as sp
import tempfile
from pathlib import Path

import numpy as np

SR = 48000


def lecture_dir(key):
    if not re.fullmatch("L(0[1-9]|1[0-6])", key):
        raise ValueError("Expected L01 … L16")
    return Path(__file__).resolve().parents[1] / key


def denoise(x, dry, key, conf):
    """Preserve low-level room sound, with one profile per recording setup."""
    N = len(x)
    sr = SR
    low, high = (-78, -60) if key == "L01" else (-79, -39)
    n, h = 2048, 512
    K = 384

    def grab(index, length):
        a = index
        b = index + length
        o = x[max(0, a) : min(N, b)]
        if a < 0 or b > N:
            o = np.pad(o, (max(0, -a), max(0, b - N)), mode="reflect")
        return o

    window = np.sqrt(np.hanning(n + 1)[:-1]).astype("f")
    profiles = []
    for anchors in conf["noiseProfiles"]:
        ref = []
        for t in anchors:
            snip = x[round(t * sr) : round((t + 0.245) * sr)]
            energy = 10 * np.log10(np.mean(snip**2) + 1e-15)
            if low < energy < high:
                ref.append(np.lib.stride_tricks.sliding_window_view(snip, n)[::h])
        if len(ref) < 5:
            raise ValueError(
                "Not enough matching room samples. Check the input recording."
            )
        profiles.append(
            np.median(np.abs(np.fft.rfft(np.concatenate(ref) * window)) ** 2, axis=0)
            / 0.693
        )
    freq = np.fft.rfftfreq(n, 1 / sr)
    hp = 1 / np.sqrt(1 + (44 / np.maximum(1, freq)) ** 4)
    floor = 10 ** (-conf["reductionLimitDb"] / 20)
    with dry.open("wb") as f:
        for j in range(0, N, K * h):
            v = grab(j - n, K * h + 2 * n)
            frames = np.lib.stride_tricks.sliding_window_view(v, n)[::h]
            spec = np.fft.rfft(frames * window)
            nf = profiles[0]
            if len(profiles) > 1:
                # Smooth the room change over the original splice, never modify the clock.
                u = np.clip(
                    (
                        (np.arange(len(spec)) * h + j - n / 2) / sr
                        - conf["profileAt"][1]
                        + 0.2
                    )
                    / 0.4,
                    0,
                    1,
                )[:, None]
                nf = (1 - u) * profiles[0] + u * profiles[1]
            ratio = np.abs(spec) ** 2 / (nf + 1e-18)
            blend = 1 / (1 + ratio / 4)
            blend = (blend + np.roll(blend, 1, axis=1) + np.roll(blend, -1, axis=1)) / 3
            s = (1 - (1 - floor) * blend) * hp
            z = np.fft.irfft(spec * s, n=n) * window * 0.5
            out = np.zeros_like(v)
            for off in range(4):
                zt = z[off::4].reshape(-1)
                start = off * h
                out[start : start + len(zt)] += zt
            f.write(out[n : n + min(N - j, K * h)].tobytes())
    if dry.stat().st_size != N * 4:
        raise RuntimeError("Denoising changed sample count")


def replacement_commentary(inp, out, conf):
    """L16 only. Treat the change of microphone without moving a single sample."""
    sr = SR
    n = 2048
    h = n // 4
    start = int(conf["profileAt"][1] * sr)
    end = len(inp)
    w = np.sqrt(np.hanning(n + 1)[:-1]).astype("f")
    F = np.fft.rfftfreq(n, 1 / sr)
    # The supplementary microphone also picks up wind near the sign-off.
    hp = 1 / np.sqrt(1 + (87 / np.maximum(1, F)) ** 6)

    def windows(x):
        return np.lib.stride_tricks.sliding_window_view(x, n)[::h]

    def spectrum(x):
        return np.fft.rfft(windows(x) * w)

    refs = np.vstack(
        [
            spectrum(inp[round(t * sr) : round((t + 0.245) * sr)])
            for t in conf["noiseProfiles"][1]
        ]
    )
    power = np.median(abs(refs) ** 2, axis=0) / 0.693

    def smooth(p, k, axis):
        q = np.pad(p, [(k, k) if a == axis else (0, 0) for a in range(2)], mode="edge")
        pre = np.cumsum(q, axis=axis, dtype="d")
        pre = np.pad(pre, [(1, 0) if a == axis else (0, 0) for a in range(2)])
        return (
            np.take(pre, np.arange(p.shape[axis]) + 2 * k + 1, axis=axis)
            - np.take(pre, np.arange(p.shape[axis]), axis=axis)
        ) / (2 * k + 1)

    def process(first, last):
        margin = 16 * h
        left = first - margin
        right = last + margin
        x = inp[left : min(end, right)]
        if right > end:
            x = np.pad(x, (0, right - end))
        z = spectrum(x)
        p = (abs(z) ** 2 + 1e-18) / (power + 1e-18)
        # Average over 53 ms and adjacent bands, before making decisions.
        # This keeps partials steady and preserves short consonants as units.
        q = smooth(smooth(np.minimum(p, 1500.0), 2, 0), 2, 1)
        excess = np.maximum(q - 0.97, 0)
        g = 0.235 + 0.765 * excess / (excess + 3.6)
        g = smooth(smooth(g, 2, 0), 1, 1)
        v = np.fft.irfft(z * hp * g) * w * 0.5
        dst = np.zeros_like(x)
        for j in range(4):
            y = v[j::4].ravel()
            dst[j * h : j * h + len(y)] += y
        return dst[margin : margin + last - first]

    for i in range(start, end, 256 * h):
        j = min(end, i + 256 * h)
        a = process(i, j)
        assert np.all(np.isfinite(a))
        out[i:j] = a


def soften(events, raw, gains, sr):
    """Apply short, frequency-selective corrections only at the reviewed chalk squeaks."""
    pulses = []
    n = 2048
    hop = 512
    w = np.sqrt(np.hanning(n + 1)[:-1])
    freq = np.fft.rfftfreq(n, 1 / sr)
    for a, b, lo, hi, ceiling in events:
        assert a < b and 900 < lo < hi < 10500 and 0 < ceiling < 18
        left = round(sr * (a - 0.12))
        right = round(sr * (b + 0.12))
        right += (-(right - left - n)) % hop
        x = raw[left:right].astype("d")
        spectra = np.fft.rfft(np.lib.stride_tricks.sliding_window_view(x, n)[::hop] * w)
        tm = (left + n * 0.5 + np.arange(len(spectra)) * hop) / sr
        band = np.clip(
            np.minimum((freq - lo + 145) / 145, (hi + 145 - freq) / 145), 0, 1
        )
        onset = np.clip(
            np.minimum((tm - a + 0.08) / 0.09, (b + 0.08 - tm) / 0.09), 0, 1
        )
        # Follow a squeak as its pitch moves. Reduce its local spectral peak and
        # immediate neighbours. Everything else, including voiced formants, passes through.
        val = (
            20 * np.log10(3.18 * abs(spectra) / n + 1e-10)
            + np.interp(tm, *zip(*gains))[:, None]
        )
        power = 10 ** (val / 10)
        peak = np.maximum.reduce([np.roll(val, i, 1) for i in range(-3, 4)])
        frac = power * band
        fraction = np.clip((frac.sum(1) / (power.sum(1) + 1e-16) - 0.075) / 0.29, 0, 1)
        weight = np.clip(0.82 * (peak + 28), 0, ceiling) * fraction[:, None]
        q = np.maximum.reduce([np.roll(weight, i, 0) for i in (-1, 0, 1)])
        q = (np.roll(q, 1, 0) + 2 * q + np.roll(q, -1, 0)) / 4
        k = q * band * onset[:, None]
        extra = np.fft.irfft(spectra * (10 ** (-k / 20) - 1)) * w * 0.5
        diff = np.zeros_like(x)
        for r in range(4):
            correction = extra[r::4].reshape(-1)
            diff[r * hop : r * hop + len(correction)] += correction
        print("chalk", f"{a:.3f} - {b:.3f}", "peak trim", round(k.max(), 2))
        pulses.append((left, left + len(diff), diff.astype("f")))
    return pulses


def student_layer(raw, start, stop, db, writing, key, conf, sr):
    """Only use the middle of the overlap-add output. Reference spectra from this room.
    Limit added gain on the stationary floor. No gating of voice, air or chalk."""
    n = 2048
    hop = 512
    w = np.sqrt(np.hanning(n + 1)[:-1])
    left = start - n
    right = stop + n
    right += (-(right - left - n)) % hop
    seg = raw[left:right]

    def frames(x):
        return np.fft.rfft(w * np.lib.stride_tricks.sliding_window_view(x, n)[::hop])

    traces = [
        frames(raw[int(sr * t) : int(sr * (t + 0.246))])
        for t in conf["noiseProfiles"][
            int(np.searchsorted(conf["profileAt"], start / sr, side="right") - 1)
        ]
    ]
    noise = np.median(np.abs(np.concatenate(traces)) ** 2, axis=0) / 0.693
    spec = frames(seg)
    ratio = np.abs(spec) ** 2 / (noise[None] + 1e-16)

    def smooth(x, k, axis):
        z = np.swapaxes(x, axis, 0)
        y = np.cumsum(np.pad(z, ((k + 1, k), (0, 0)), mode="edge"), axis=0)
        return np.swapaxes((y[2 * k + 1 :] - y[: -2 * k - 1]) / (2 * k + 1), 0, axis)

    r = smooth(smooth(np.minimum(ratio, 75), 2, 0), 1, 1)
    region = np.clip((r - 1.38) / (r + 3.60), 0, 1) ** 0.78
    region = 0.72 * region + 0.28 * np.clip((ratio - 1.6) / (ratio + 8.0), 0, 1)
    target = min(10.8, db * 0.65)
    keep = 10 ** (-target / 20)
    amp = keep + (1 - keep) * region
    # The lift protects sibilants, clicks and the original timbre of close voices.
    if writing and db > 0:
        # Extra gain for distant speech only. Leave the original close chalk in place.
        # The room recording has powerful squeaks near 1.14, 1.52 and 2.3 kHz.
        # Apply a soft knee to the *additional* gain, ignoring weak upper consonants.
        freq = np.arange(n // 2 + 1) * sr / n
        mag = abs(spec) * 4 / n
        peak = np.maximum(mag, smooth(mag, 2, 1))
        peak = np.maximum(peak, smooth(peak, 1, 0))
        weight = np.interp(
            freq,
            [0, 130, 300, 850, 1100, 1700, 3900, 7500],
            [0.9, 0.54, 0.31, 0.42, 0.94, 1, 1, 1],
        )
        excess = 20 * np.log10(peak + 1e-9) + np.interp(
            freq, [0, 150, 300, 780, 1000, 1900, 3600], [46, 39, 35, 38, 45, 48, 48]
        )
        exemption = np.minimum(
            db, weight * 1.03 * np.logaddexp(0, excess * 0.52) / 0.52
        )
        amp = np.minimum(amp, 10 ** (-exemption / 20))
        # Keep the transient of each tap. Remove extra lift around it instead of
        # expanding a knock at the same time as a distant answer.
        level = 10 * np.log10(
            2 * np.sum(np.square(abs(spec) * amp), axis=1) / np.square(n) + 1e-13
        )
        wide = np.maximum(level, smooth(level[:, None], 2, 0)[:, 0])
        lift = np.minimum(db, np.logaddexp(0, (wide + 39.3) * 0.9))
        amp = np.maximum(10 ** (-db / 20), amp * 10 ** (-lift[:, None] / 20))
    # For isolated responses the gain changes on a very short clock.
    # Restrict *additional* lift of LF air and baseline noise in the alphabet game.
    if 618 < start / sr < 873 and key == "L05":
        freq = np.arange(n // 2 + 1) * sr / n
        baseline = 10 ** (-db / 20)
        air = np.interp(
            freq,
            [0, 75, 155, 245, 400, 620, 900, 4500, 6800, 9500],
            [0.06, 0.11, 0.40, 0.66, 0.85, 0.92, 0.97, 0.96, 0.82, 0.45],
        )
        weight = 0.48 + 0.52 * np.sqrt(region)
        amp = baseline + np.maximum(amp - baseline, 0) * air * weight
    diff = np.fft.irfft(spec * (amp - 1), n=n) * w * 0.5
    out = np.zeros_like(seg)
    for off in range(4):
        v = diff[off::4].reshape(-1)
        out[off * hop : off * hop + len(v)] += v
    return out[n : n + stop - start]


def master(dryp, key, conf, begin, end, out):
    sr = SR
    gains = conf["gainDb"]
    tones = soften(conf["chalk"], dryp, gains, sr)
    focus = [(r[:4], r[4], r[5]) for r in conf["focus"]]
    extra = [
        student_layer(
            dryp,
            round(ts[0] * sr),
            round(ts[-1] * sr),
            v,
            writing and key != "L01",
            key,
            conf,
            sr,
        )
        for ts, v, writing in focus
    ]
    fade = 0.28 if key == "L01" else 0.41
    filt = f"alimiter=limit=0.755:attack=5:release=55:level=0:latency=1,afade=t=out:st={(end - begin) / sr - fade:.6f}:d={fade}"
    with sp.Popen(
        [
            "ffmpeg",
            "-v",
            "error",
            "-nostdin",
            "-y",
            "-threads",
            "1",
            "-filter_threads",
            "1",
            "-f",
            "f32le",
            "-ar",
            "48000",
            "-ac",
            "1",
            "-i",
            "-",
            "-af",
            filt,
            "-ar",
            "48000",
            "-ac",
            "2",
            "-c:a",
            "flac",
            "-threads",
            "1",
            "-sample_fmt",
            "s32",
            "-bits_per_raw_sample",
            "24",
            str(out),
        ],
        stdin=sp.PIPE,
    ) as proc:
        for i in range(begin, end, sr * 4):
            y = dryp[i : min(end, i + sr * 4)].copy()
            tt = np.arange(i, i + len(y)) / sr
            gain = np.interp(tt, *zip(*gains))
            for start, stop, delta in tones:
                x = max(i, start)
                u = min(i + len(y), stop)
                if u > x:
                    y[x - i : u - i] += delta[x - start : u - start]
            for (ts, v, writing), correction in zip(focus, extra):
                if ts[0] >= tt[-1] or ts[-1] <= tt[0]:
                    continue
                z = np.interp(tt, ts, [0, 1, 1, 0])
                env = z * z * (3 - 2 * z)
                gain += v * env
                start = round(ts[0] * sr)
                x = max(i, start)
                u = min(i + len(y), start + len(correction))
                if u > x:
                    y[x - i : u - i] += (
                        env[x - i : u - i] * correction[x - start : u - start]
                    )
            proc.stdin.write((y * 10 ** (gain / 20)).astype("<f4").tobytes())

        proc.stdin.close()
        if proc.wait():
            raise RuntimeError("Audio encoding failed")
    count = int(
        sp.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-select_streams",
                "a:0",
                "-show_entries",
                "stream=duration_ts",
                "-of",
                "csv=p=0",
                str(out),
            ]
        )
    )
    if count != end - begin:
        raise ValueError(f"Expected {end - begin} samples. Got {count}.")


def rebuild(key, source, dst):
    folder = lecture_dir(key)
    conf = json.loads((folder / "voice.json").read_text(encoding="utf8"))
    timeline = json.loads((folder / "timeline.json").read_text(encoding="utf8"))
    first, last = [f * 800 for f in timeline["sourceFrames"]]
    if dst.suffix.lower() != ".flac" or dst.exists():
        raise ValueError("Choose a new .flac path")
    if not source.is_file():
        raise FileNotFoundError(source)
    with tempfile.TemporaryDirectory(dir=dst.parent) as tmp:
        raw = Path(tmp) / "mono.f32"
        dry = Path(tmp) / "dry.f32"
        out = Path(tmp) / "voice.flac"
        sp.run(
            [
                "ffmpeg",
                "-v",
                "error",
                "-nostdin",
                "-threads",
                "1",
                "-protocol_whitelist",
                "file",
                "-i",
                source.resolve(),
                "-map",
                "0:a:0",
                "-ar",
                str(SR),
                "-ac",
                "1",
                "-f",
                "f32le",
                raw,
            ],
            check=True,
        )
        if raw.stat().st_size != 4 * conf["inputSamples"]:
            raise ValueError(
                "Original length mismatch. Check lecture.json for the source edition."
            )
        original = np.memmap(raw, dtype="<f4", mode="r")
        denoise(original, dry, key, conf)
        cleaned = np.memmap(dry, dtype="<f4", mode="r+")
        if key == "L16":
            replacement_commentary(original, cleaned, conf)
        master(cleaned, key, conf, first, last, out)
        del cleaned, original
        os.link(out, dst)
    print(key, last - first, "samples per channel", dst)


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("lecture")
    cli.add_argument("recording", type=Path)
    cli.add_argument("output", type=Path)
    args = cli.parse_args()
    rebuild(args.lecture, args.recording, args.output)
