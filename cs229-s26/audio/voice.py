"""Blend the original recording and a delay-compensated DeepFilterNet3 pass."""

import argparse
import hashlib
import os
import subprocess as sp
import tempfile
import wave
from pathlib import Path

import numpy as np
from audio_io import (
    FF,
    HZ,
    SR,
    STEP,
    compare,
    digest,
    local,
    mono,
    new_file,
    pcm,
    power,
    publish,
    region,
    settings,
    span,
    write16,
)

DELAY = 1440


def curves(t, plan):
    raw = np.full(len(t), 0.4)
    gain = np.zeros_like(t)
    for key, pre, post in (
        ("raw", 0.24, 0.27),
        ("rawCeiling", 0.18, 0.24),
        ("quietSpeakers", 0.18, 0.17),
        ("transientTrim", 0.09, 0.09),
    ):
        for a, b, value in plan[key]:
            idx = span(t, a, b, pre, post)
            fade = np.sin(np.pi / 2 * region(t[idx], a, b, pre, post)) ** 2
            if key == "raw":
                raw[idx] = np.maximum(raw[idx], 0.4 + (value - 0.4) * fade)
            elif key == "rawCeiling":
                raw[idx] = np.minimum(raw[idx], 1 - (1 - value) * fade)
            elif key == "quietSpeakers":
                gain[idx] = np.maximum(gain[idx], value * fade)
            else:
                gain[idx] += value * fade
    return raw, gain


def microphone(a, b, plan, weights):
    """L17 only. EQ the handling noise, blending the difference over 100 ms."""
    patches = []
    pad = SR // 8
    for start, end, low, high, boost in plan["micEq"]:
        left, right = round(start * SR), round(end * SR)
        lo, hi = max(0, left - pad), min(plan["samples"], right + pad)
        a.setpos(lo)
        b.setpos(lo)
        w = np.interp(np.arange(lo, hi) / STEP, np.arange(len(weights)), weights)
        x = pcm(a, hi - lo) * w + pcm(b, hi - lo) * (1 - w)
        size = 1 << (len(x) + pad - 1).bit_length()
        f = np.fft.rfftfreq(size, 1 / SR)
        hz = np.maximum(f, 1e-10)
        mask = (1 + (low / hz) ** 4) ** -0.5 * (1 + (f / high) ** 4) ** -0.5
        mask *= 10 ** ((boost / 20) * np.exp(-0.5 * (np.log2(hz / 1950) / 0.68) ** 2))
        y = np.fft.irfft(np.fft.rfft(x, size) * mask, size)
        t = np.arange(right - left)
        ramp = np.clip(np.minimum(t, len(t) - 1 - t) / (0.1 * SR), 0, 1)
        cut = slice(left - lo, right - lo)
        patches.append((left, right, np.sin(np.pi / 2 * ramp) ** 2 * (y[cut] - x[cut])))
    a.rewind()
    b.rewind()
    return patches


def soften(x, base, bands):
    """Track high, narrow eraser tones only inside the seven marked passages."""
    size, hop = 1920, 480
    for lo, hi, lower, upper, depth in bands:
        start, end = round(lo * SR) - base, round(hi * SR) - base
        if end + 4800 < 0 or start - 4800 > len(x):
            continue
        left, right = max(0, start - 6000), min(len(x), end + 6000)
        frag = x[left:right]
        window = np.sqrt(np.hanning(size))
        padded = np.pad(frag, (size, 2 * size))
        out = np.zeros_like(padded)
        f = np.fft.rfftfreq(size, 1 / SR)
        valid = (f >= lower) & (f <= upper)
        for offset in range(0, len(padded) - size + 1, hop):
            cut = slice(offset, offset + size)
            center = offset - size // 2 + left
            fade = np.clip(min(center - start + 3840, end + 3840 - center) / 3840, 0, 1)
            spectrum = np.fft.rfft(padded[cut] * window)
            energy = np.abs(spectrum) ** 2
            dist = np.abs(f - f[valid][energy[valid].argmax()])
            ratio = energy[dist < 80].sum() / (energy[f >= 100].sum() + 1e-20)
            intensity = np.clip((ratio - 0.18) / 0.57, 0, 1)
            mask = np.clip((185 - dist) / 100, 0, 1)
            spectrum *= 10 ** (-depth * mask * intensity * fade / 20)
            out[cut] += np.fft.irfft(spectrum) * window
        norm = sum(np.roll(window**2, i) for i in range(0, size, hop))
        frag[:] = out[size : size + len(frag)] / np.resize(norm, len(frag))


def render(plan, raw, clean, output):
    n = plan["samples"]
    grid = np.arange((n + STEP - 1) // STEP)
    weights, gain = curves(grid / HZ, plan)
    levels = []
    count = plan["inputSamples"]
    with (
        mono(raw, count) as a,
        mono(clean, count - DELAY) as b,
        output.open("xb") as stream,
        wave.open(stream, "wb") as f,
    ):
        f.setparams((1, 2, SR, 0, "NONE", "not compressed"))
        patches = microphone(a, b, plan, weights)
        for i in range(0, n, SR * 8):
            length = min(SR * 8, n - i)
            t = i + np.arange(length)
            w = np.interp(t / STEP, grid, weights)
            x = pcm(a, length) * w + pcm(b, length) * (1 - w)
            for left, right, delta in patches:
                lo, hi = max(left, i), min(right, i + length)
                if lo < hi:
                    x[lo - i : hi - i] += delta[lo - left : hi - left]
            soften(x, i, plan["squeaks"])
            x *= 10 ** (np.interp(t / STEP, grid, gain) / 20)
            x *= (
                np.sin(
                    np.pi * 0.5 * np.clip(np.minimum(t / 960, (n - t) / 12500), 0, 1)
                )
                ** 2
            )
            # The mixing desk follows the float signal before the 16-bit master.
            levels.append(power(np.pad(x, (0, -length % STEP))))
            write16(f, x)
    return np.concatenate(levels)


def extract(source, raw, plan, exact):
    sp.run(
        [
            *FF,
            "-protocol_whitelist",
            "file",
            "-f",
            "mov",
            "-i",
            local(source),
            "-map",
            "0:a:0",
            "-map_metadata",
            "-1",
            "-ar",
            str(SR),
            "-ac",
            "1",
            "-c:a",
            "pcm_s16le",
            raw,
        ],
        check=True,
    )
    with mono(raw, plan["inputSamples"]) as f:
        h = hashlib.sha256()
        while data := f.readframes(SR * 8):
            h.update(data)
    compare("source PCM", h.hexdigest(), plan["inputPcmSha256"], exact)


def prepare(raw, supplied, executable):
    out = raw.parent / "clean"
    out.mkdir()
    clean = out / raw.name
    if supplied is None:
        sp.run(
            [executable, "-D", "-v", "-o", out, raw],
            check=True,
            env={**os.environ, "RAYON_NUM_THREADS": "1", "CUDA_VISIBLE_DEVICES": ""},
        )
    elif supplied.suffix.lower() == ".flac":
        sp.run(
            [
                *FF,
                "-protocol_whitelist",
                "file",
                "-f",
                "flac",
                "-i",
                local(supplied),
                "-map",
                "0:a:0",
                "-map_metadata",
                "-1",
                "-c:a",
                "pcm_s16le",
                clean,
            ],
            check=True,
        )
    else:
        return local(supplied)
    return clean


def build(key, source, dst, clean=None, executable="deep-filter", exact=False):
    plan = settings(key, "voice.json")
    dst = new_file(dst, ".wav")
    sidecar = new_file(dst.with_suffix(".power.npy"), ".npy")
    if clean is not None:
        local(clean)
    with tempfile.TemporaryDirectory(dir=dst.parent) as folder:
        temp = Path(folder)
        raw, voice = temp / "raw.wav", temp / "voice.wav"
        extract(source, raw, plan, exact)
        layer = prepare(raw, clean, executable)
        levels = render(plan, raw, layer, voice)
        compare("voice WAV", digest(voice), plan["voiceWavSha256"], exact)
        np.save(temp / "power.npy", levels, allow_pickle=False)
        publish([(temp / "power.npy", sidecar), (voice, dst)])
    print(key, plan["samples"], "samples,", len(levels), "windows", dst, sidecar)


if __name__ == "__main__":
    os.umask(0o077)
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("lecture")
    cli.add_argument("source", type=Path, help="matching uncut classroom MP4")
    cli.add_argument("output", type=Path, help="new mono WAV, plus its .power.npy")
    opts = cli.add_mutually_exclusive_group()
    opts.add_argument("--deep-filter", default="deep-filter", help="CPU executable")
    opts.add_argument("--clean", type=Path, help="matching deep-filter -D WAV or FLAC")
    cli.add_argument("--exact", action="store_true", help="require reference digests")
    args = cli.parse_args()
    build(
        args.lecture, args.source, args.output, args.clean, args.deep_filter, args.exact
    )
