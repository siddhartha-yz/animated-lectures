"""Score one matching classroom master using independently licensed local FLACs."""

import argparse
import json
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
    settings,
    write16,
)
from ride import adjust, db, voice_curve
from voice import curves

EQ = "highpass=f=45,equalizer=f=1550:t=q:w=0.72:g=-2.6"
TITLES = ("降噪原声 + 动态配乐", "降噪原声（无配乐）")


def cue_sheet(plan, tracks):
    result = []
    end = 0
    used = set()
    for cue in plan["cues"]:
        name = cue["song"]
        a, b = cue["start"], cue["end"]
        left, right = round(a * HZ), round(b * HZ)
        if (
            not name
            or Path(name).name != name
            or name in used
            or not end <= left < right <= plan["samples"] // STEP
            or cue["offset"] < 0
            or min(cue["up"], cue["down"]) <= 0
            or cue["up"] + cue["down"] >= b - a
        ):
            raise ValueError(f"Invalid or overlapping cue: {name}")
        used.add(name)
        result.append((cue, left, right, local(tracks / (name + ".flac"))))
        end = right
    if not result:
        raise ValueError("No music cues")
    return result


def read_cue(path, offset, windows):
    # Match the original seek -> EQ -> resample order. Hold only one cue in RAM.
    cmd = [
        *FF,
        "-ss",
        str(offset),
        "-protocol_whitelist",
        "file",
        "-f",
        "flac",
        "-i",
        path,
        "-t",
        str(windows / HZ),
        "-map",
        "0:a:0",
        "-af",
        EQ,
        "-ar",
        str(SR),
        "-ac",
        "2",
        "-f",
        "f32le",
        "-",
    ]
    score = np.empty((windows * STEP, 2), dtype="<f4")
    with sp.Popen(cmd, stdout=sp.PIPE) as proc:
        try:
            n = proc.stdout.readinto(memoryview(score).cast("B"))
            if n != score.nbytes or proc.stdout.read(1):
                raise ValueError(f"Wrong music duration: {path.name}")
            if proc.wait():
                raise RuntimeError(f"Could not decode {path.name}")
        finally:
            if proc.poll() is None:
                proc.kill()
    return score


def classroom(src, dst, stop):
    """Copy mono to both channels unchanged wherever no music is playing."""
    while src.tell() < stop:
        n = min(stop - src.tell(), 5 * SR)
        samples = np.frombuffer(src.readframes(n), "<i2")
        if len(samples) != n:
            raise ValueError("Truncated classroom signal")
        dst.writeframesraw(samples.repeat(2).tobytes())


def render(key, dry, tracks, output, dynamics=None, exact=False):
    plan = settings(key, "mix.json")
    voice = settings(key, "voice.json")
    sheet = cue_sheet(plan, tracks)
    local(dry)
    levels = np.load(local(dry.with_suffix(".power.npy")), allow_pickle=False)
    count = (plan["samples"] + STEP - 1) // STEP
    if (
        levels.shape != (count,)
        or levels.dtype != np.float64
        or not np.isfinite(levels).all()
        or np.min(levels) < 0
    ):
        raise ValueError("Expected one pre-quantization power per 20 ms window")
    compare("voice WAV", digest(dry), voice["voiceWavSha256"], exact)
    t = np.arange(count) / HZ
    duck, quiet, room = voice_curve(t, levels, plan["room"])
    bed = np.zeros_like(t)

    with (
        mono(dry, plan["samples"]) as src,
        output.open("xb") as stream,
        wave.open(stream, "wb") as dst,
    ):
        dst.setparams((2, 2, SR, 0, "NONE", "not compressed"))
        for cue, left, right, path in sheet:
            classroom(src, dst, left * STEP)
            score = read_cue(path, cue["offset"], right - left)
            i = slice(left, right)
            gain, bed[i], measured = adjust(
                cue, t[i], levels[i], duck[i], quiet[i], room[i], power(score)
            )
            print(f"{cue['song']} {measured:.2f} dB", flush=True)
            grid = np.arange(len(gain))
            for j in range(0, len(score), 4 * SR):
                z = score[j : j + 4 * SR]
                # Gain samples are at window centres, never reset at buffer edges.
                g = np.interp((np.arange(len(z)) + j) / STEP - 0.5, grid, gain)
                write16(dst, pcm(src, len(z))[:, None] + z * g[:, None])
            del score, z
        classroom(src, dst, plan["samples"])
    compare("mix WAV", digest(output), plan["mixWavSha256"], exact)
    if dynamics:
        weights, _ = curves(t, voice)
        rows = np.column_stack([t, db(levels), -duck, -quiet, -room, weights, db(bed)])
        with dynamics.open("x", encoding="ascii", newline="\n") as f:
            np.savetxt(
                f,
                rows,
                fmt="%.3f",
                delimiter=",",
                header="t,voice_dB,duck_dB,quiet_dB,room_dB,raw_weight,music_dB",
            )
        compare("dynamics CSV", digest(dynamics), plan["dynamicsSha256"], exact)
    return plan


def verify(path, plan, exact):
    rows = json.loads(
        sp.check_output(
            ["ffprobe", "-v", "error", "-show_streams", "-of", "json", path]
        )
    )["streams"]
    for i, (row, title) in enumerate(zip(rows, TITLES, strict=True)):
        if (
            row["codec_name"] != "aac"
            or row["channels"] != 2
            or row["sample_rate"] != str(SR)
            or row["time_base"] != "1/48000"
            or row["start_pts"] != 0
            or row["duration_ts"] != plan["samples"]
            or row["disposition"]["default"] != 1 - i
            or row["tags"]["language"] != "eng"
            or row["tags"]["handler_name"] != title
        ):
            raise ValueError(f"Check the paired AAC clock and metadata on track {i}")
    hashes = sp.check_output(
        [
            *FF,
            "-i",
            path,
            "-map",
            "0:a",
            "-c",
            "copy",
            "-f",
            "streamhash",
            "-hash",
            "sha256",
            "-",
        ],
        text=True,
    ).splitlines()
    for i, (row, wanted) in enumerate(zip(hashes, plan["aacSha256"], strict=True)):
        compare(f"AAC {i}", row.removeprefix(f"{i},a,SHA256="), wanted, exact)


def pair(plan, dry, mix, output, exact):
    gain = f"volume={plan['sharedGainDb']}dB"
    graph = f"[0:a]{gain}[m];[1:a]{gain},pan=stereo|c0=c0|c1=c0[d]"
    cmd = [
        *FF,
        "-i",
        mix,
        "-threads",
        "1",
        "-protocol_whitelist",
        "file",
        "-f",
        "wav",
        "-i",
        local(dry),
        "-filter_complex_threads",
        "1",
        "-filter_complex",
        graph,
        "-map",
        "[m]",
        "-map",
        "[d]",
        "-map_metadata",
        "-1",
        "-map_chapters",
        "-1",
    ]
    for i, label in enumerate(TITLES):
        cmd += [
            f"-metadata:s:a:{i}",
            "language=eng",
            f"-metadata:s:a:{i}",
            "handler_name=" + label,
            f"-disposition:a:{i}",
            "default" if i == 0 else "0",
        ]
    sp.run(
        [
            *cmd,
            "-c:a",
            "aac",
            "-b:a",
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
    verify(output, plan, exact)


def build(key, dry, tracks, dst, dynamics=None, exact=False):
    dst = new_file(dst, ".m4a")
    if dynamics:
        dynamics = new_file(dynamics, ".csv")
        if dynamics.parent != dst.parent:
            raise ValueError("Place the optional CSV next to the paired audio")
    with tempfile.TemporaryDirectory(dir=dst.parent) as folder:
        temp = Path(folder)
        mix, output = temp / "mix.wav", temp / "pair.m4a"
        grid = temp / "dynamics.csv" if dynamics else None
        plan = render(key, dry, tracks, mix, grid, exact)
        pair(plan, dry, mix, output, exact)
        files = [(grid, dynamics)] if dynamics else []
        publish([*files, (output, dst)])
    print(key, plan["samples"], "samples per channel on both tracks", dst)


if __name__ == "__main__":
    os.umask(0o077)
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("lecture")
    cli.add_argument("voice", type=Path, help="WAV beside its .power.npy")
    cli.add_argument("tracks", type=Path, help="local folder of <title>.flac files")
    cli.add_argument("output", type=Path, help="new dual-track .m4a")
    cli.add_argument("--dynamics", type=Path, help="optional 20 ms CSV next to output")
    cli.add_argument("--exact", action="store_true", help="require reference digests")
    args = cli.parse_args()
    build(args.lecture, args.voice, args.tracks, args.output, args.dynamics, args.exact)
