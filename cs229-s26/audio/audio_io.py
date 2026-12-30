"""Clock, local PCM and output checks shared by the two audio stages."""

import hashlib
import json
import os
import re
import wave
from contextlib import contextmanager
from pathlib import Path

import numpy as np

SR = 48_000
HZ = 50
STEP = SR // HZ
COURSE = Path(__file__).resolve().parents[1]
FF = [
    "ffmpeg",
    "-nostdin",
    "-n",
    "-v",
    "error",
    "-xerror",
    "-threads",
    "1",
    "-filter_threads",
    "1",
]


def settings(key, name):
    if not re.fullmatch(r"L(?:0[1-9]|1[0-7])", key):
        raise ValueError("Expected L01 … L17")

    def read(file):
        return json.loads((COURSE / key / file).read_text(encoding="utf-8"))

    meta = read("lecture.json")
    plan = read(name)
    if (
        meta["id"] != key
        or meta["fps"] != 60
        or meta["offset"] != 0
        or plan["sampleRate"] != SR
        or plan["samples"] != 800 * meta["frames"]
    ):
        raise ValueError("The source, audio plan and animation clock must agree")
    return plan


def local(path):
    if not path.is_file():
        raise FileNotFoundError(path)
    return path.resolve(strict=True)


def new_file(path, suffix):
    # Resolve only the parent. A dangling destination link must also fail.
    parent = path.parent.resolve(strict=True)
    out = parent / path.name
    if path.suffix.lower() != suffix or os.path.lexists(out):
        raise ValueError(f"Choose a new {suffix} file: {out}")
    if (COURSE.parent / ".git").exists() and parent.is_relative_to(COURSE.parent):
        raise ValueError("Keep audio and working files outside the checkout")
    return out


def publish(files):
    # Hard links create new names without replacing any existing directory entry.
    created = []
    try:
        for src, dst in files:
            os.link(src, dst)
            created.append((src, dst))
    except BaseException:
        for src, dst in created:
            try:
                if os.path.samestat(src.stat(), dst.lstat()):
                    dst.unlink()
            except FileNotFoundError:
                pass
        raise


def digest(path):
    with path.open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()


def compare(label, actual, expected, exact):
    match = actual == expected
    print(f"{label} SHA-256 {actual} ({'match' if match else 'different'})", flush=True)
    if exact and not match:
        raise ValueError(f"{label} differs from the reference edition")


@contextmanager
def mono(path, samples):
    with wave.open(str(path), "rb") as f:
        if f.getparams()[:4] != (1, 2, SR, samples):
            raise ValueError(
                f"Expected mono 48 kHz 16-bit PCM, {samples} samples: {path}"
            )
        yield f


def pcm(f, count):
    # Only the end of an already verified layer can fall short of the frame grid.
    n = min(count, f.getnframes() - f.tell())
    x = np.frombuffer(f.readframes(n), "<i2").astype("f") / 32768
    if len(x) != n:
        raise ValueError("Truncated PCM")
    return x if n == count else np.pad(x, (0, count - n))


def write16(f, x):
    peak = np.max(np.abs(x))
    if not np.isfinite(peak):
        raise ValueError("Nonfinite samples")
    if peak > 0.977:
        hot = np.abs(x) > 0.968
        y = x[hot]
        x[hot] = np.sign(y) * (0.968 + np.tanh((np.abs(y) - 0.968) / 0.025) * 0.025)
    f.writeframesraw(np.rint(x * 32767).astype("<i2").tobytes())


def power(x):
    rows = x.reshape(len(x) // STEP, -1)
    return np.einsum("ij,ij->i", rows, rows) / rows.shape[1]


def region(t, a, b, pre, post):
    return np.clip(np.minimum((t - a + pre) / pre, (b + post - t) / post), 0, 1)


def span(t, a, b, pre, post):
    return slice(*np.searchsorted(t, [a - pre, b + post], side="left"))
