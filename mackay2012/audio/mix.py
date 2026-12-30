"""Pair a locked, cleaned classroom FLAC with a dynamic mix.

Usage: mix.py L16 voice.flac music-directory paired.m4a
Provide your own separately licensed source tracks as <title>.flac.
No fetching, searching for substitutes, stretching or looping.
"""

import argparse
import json
import os
import subprocess as sp
import tempfile
from contextlib import contextmanager
from pathlib import Path

import numpy as np
from ride import HZ, STEP, Plan, db, envelope, margin
from voice import SR, lecture_dir

FF = [
    "ffmpeg",
    "-nostdin",
    "-v",
    "error",
    "-xerror",
    "-threads",
    "1",
    "-filter_threads",
    "1",
]
RAW = ["-f", "f32le", "-ar", str(SR), "-ac", "2"]
EQ = "highpass=f=45,equalizer=f=1550:t=q:w=0.72:g=-2.6"
BLOCK = SR * 4


def locate(folder, title):
    if not title or Path(title).name != title:
        raise ValueError("Invalid local title")
    f = folder / (title + ".flac")
    if not f.is_file():
        raise FileNotFoundError(f)
    return f.resolve()


@contextmanager
def pcm(path, *, music=False, offset=0, seconds=None):
    command = FF.copy()
    if music:
        command.extend(["-ss", str(offset)])
    command.extend(
        ["-protocol_whitelist", "file", "-i", path.resolve(), "-map", "0:a:0", "-vn"]
    )
    if seconds is not None:
        command.extend(["-t", str(seconds)])
    if music:
        command.extend(["-af", EQ])
    with sp.Popen([*command, "-threads", "1", *RAW, "-"], stdout=sp.PIPE) as proc:
        try:
            yield proc.stdout
            if len(proc.stdout.read(25)) > 24:
                raise ValueError("Unconsumed audio")
            if proc.wait():
                raise RuntimeError(f"FFmpeg failed on {path.name}")
        finally:
            if proc.poll() is None:
                proc.kill()


def energy(samples):
    x = samples.reshape(len(samples) // STEP, -1)
    return np.einsum("ij,ij->i", x, x, dtype="d") / x.shape[1]


def scan(path, *, music=False):
    powers = []
    size = 0
    with pcm(path, music=music) as f:
        while b := f.read(BLOCK * 8):
            y = np.frombuffer(b, "<f4").reshape(-1, 2)
            size += len(y)
            if not music and not np.array_equal(y[:, 0], y[:, 1]):
                raise ValueError("Expected the same classroom channel on both sides")
            if len(y) % STEP:
                y = np.pad(y, ((0, -len(y) % STEP), (0, 0)))
            powers.append(energy(y if music else y[:, 0]))
    if not size:
        raise ValueError("Empty audio")
    return np.concatenate(powers), size


def render(plan, dry, tracks, out):
    voice, size = scan(dry)
    if size != plan.samples:
        raise ValueError(f"Expected {plan.samples} samples, got {size}")

    def song(title):
        return scan(locate(tracks, title), music=True)[0]

    gain, gaps = envelope(plan, voice, song)
    if [list(g) for g in gaps] != plan.mix["gaps"]:
        raise ValueError("Recording gaps differ. Recheck the source and voice master.")
    head = 0
    bed_power = np.zeros_like(voice)
    with pcm(dry) as room, out.open("xb") as f:

        def write_to(stop, score=None):
            nonlocal head
            while head < stop:
                count = min(stop - head, BLOCK)
                y = np.frombuffer(room.read(count * 8), "<f4").reshape(-1, 2)
                if len(y) != count:
                    raise ValueError("Truncated voice master")
                if score is not None:
                    z = np.frombuffer(score.read(count * 8), "<f4").reshape(-1, 2)
                    if 0 < count - len(z) <= 3 and head + count == stop:
                        z = np.pad(z, ((0, count - len(z)), (0, 0)))
                    if len(z) != count or head % STEP or count % STEP:
                        raise ValueError("Truncated or off-grid music cue")
                    # Interpolate across neighbouring 20 ms window centres, even at block edges.
                    i = head // STEP
                    j = i + count // STEP
                    lo = max(i - 1, 0)
                    hi = min(j + 1, len(gain))
                    g = np.interp(
                        np.arange(count) / STEP - 0.5 + (i - lo),
                        np.arange(hi - lo),
                        gain[lo:hi],
                    ).astype("f")
                    bed = z * g[:, None]
                    bed_power[i:j] = energy(bed)
                    y = y + bed
                if not np.isfinite(y).all() or np.max(np.abs(y)) >= 0.99:
                    raise ValueError("Check input levels before mastering")
                f.write(memoryview(y))
                head += count

        for cue in plan.mix["cues"]:
            a, b = cue["start"], cue["end"]
            title = cue["song"]
            write_to(round(a * SR))
            with pcm(
                locate(tracks, title),
                music=True,
                offset=cue["offset"],
                seconds=round(b - a, 3),
            ) as recording:
                write_to(round(b * SR), recording)
            i, j = round(a * HZ), round(b * HZ)
            actual = margin(voice[i:j], bed_power[i:j], db(voice[i:j]) > -30)
            print(f"{title} {actual:.2f} dB", flush=True)
            if abs(actual - cue["measured"]) > 0.16:
                raise ValueError(
                    f"Check the track edition, level and offset for {title}"
                )
        write_to(plan.samples)


def pair(plan, dry, raw, output):
    if raw.stat().st_size != plan.samples * 8:
        raise ValueError("Incorrect stereo PCM duration")
    args = [
        *FF,
        *RAW,
        "-i",
        raw,
        "-threads",
        "1",
        "-i",
        dry.resolve(),
        "-map",
        "0:a:0",
        "-map",
        "1:a:0",
        "-map_chapters",
        "-1",
        "-map_metadata",
        "-1",
    ]
    for i, label in enumerate(("课堂原声 + Vincent Rubinetti", "课堂原声 · 无配乐")):
        args += [
            f"-filter:a:{i}",
            f"volume={plan.mix['sharedGainDb']}dB",
            f"-metadata:s:a:{i}",
            "language=eng",
            f"-metadata:s:a:{i}",
            "handler_name=" + label,
            f"-disposition:a:{i}",
            "default" if i == 0 else "0",
        ]
    sp.run(
        [
            *args,
            "-c:a",
            "aac",
            "-b:a:0",
            "256k",
            "-b:a:1",
            "224k",
            "-threads:a",
            "1",
            "-movie_timescale",
            "60000",
            "-movflags",
            "+faststart",
            output,
        ],
        check=True,
    )
    streams = json.loads(
        sp.check_output(
            ["ffprobe", "-v", "error", "-show_streams", "-of", "json", output]
        )
    )["streams"]
    if len(streams) != 2 or any(
        r["codec_name"] != "aac"
        or r["channels"] != 2
        or r["start_pts"] != 0
        or r["duration_ts"] != plan.samples
        or r["time_base"] != "1/48000"
        for r in streams
    ):
        raise ValueError("Paired audio duration mismatch")


def build(key, dry, tracks, dst):
    plan = Plan(lecture_dir(key))
    if dst.exists() or dst.suffix.lower() != ".m4a":
        raise ValueError("Choose a new .m4a file")
    if not dry.is_file():
        raise FileNotFoundError(dry)
    for cue in plan.mix["cues"]:
        locate(tracks, cue["song"])
    with tempfile.TemporaryDirectory(dir=dst.parent) as temp:
        raw = Path(temp) / "mix.f32"
        output = Path(temp) / "paired.m4a"
        render(plan, dry, tracks, raw)
        pair(plan, dry, raw, output)
        os.link(output, dst)
    print(key, plan.samples, "samples per channel on both tracks", dst)


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("lecture")
    cli.add_argument("voice", type=Path)
    cli.add_argument("tracks", type=Path)
    cli.add_argument("output", type=Path)
    args = cli.parse_args()
    build(args.lecture, args.voice, args.tracks, args.output)
