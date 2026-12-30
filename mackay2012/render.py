"""Render a pair of silent pictures with the reading edition's encoding settings.

The card deck has original recording frame ranges. --start and --frames
refer to the player. See PRODUCTION.md for a two-line L16 example.
"""

import argparse
import json
import os
import re
import struct
import subprocess as sp
import tempfile
from pathlib import Path

from delivery import HERE, picture, probe

# Convert the canvas once. Replace only the empty bottom 180 pixels of the second copy.
# Scale can propagate unknown input tags to x264 even when the output flags are set.
COLOR = "setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709"
STACK = (
    f"[0:v]scale=1920:1080:out_color_matrix=bt709:out_range=tv,format=yuv420p,{COLOR},split=2[c][v];"
    f"[1:v]fps=60:round=near,scale=1920:180:out_color_matrix=bt709:out_range=tv,format=yuv420p,{COLOR}[s];"
    f"[v]crop=1920:900:0:0[m];[m][s]vstack=shortest=1,{COLOR}[b]"
)
ENCODE = [
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-crf",
    "14",
    "-pix_fmt",
    "yuv420p",
    "-threads",
    "2",
    "-x264-params",
    "rc-lookahead=12:lookahead_threads=1:colorprim=bt709:transfer=bt709:colormatrix=bt709",
    "-colorspace",
    "bt709",
    "-color_primaries",
    "bt709",
    "-color_trc",
    "bt709",
    "-color_range",
    "tv",
    "-video_track_timescale",
    "60000",
    "-movie_timescale",
    "60000",
    "-fps_mode",
    "cfr",
]


def cards(timeline, deck, info):
    """Use one pages.json for a sample, or one subdirectory per act for a full lecture."""
    if (deck / "pages.json").is_file():
        folders = [deck]
    else:
        folders = [deck / act for act in timeline["sections"]]
    first, last = timeline["sourceFrames"]
    last_end = first
    items = []
    for d in folders:
        lo, hi = (
            (first, last)
            if d == deck
            else (first + n for n in timeline["sections"][d.name])
        )
        for i, (a, b, en, zh) in enumerate(
            json.loads((d / "pages.json").read_text(encoding="utf8"))
        ):
            if not (
                type(a) is int
                and type(b) is int
                and max(lo, last_end) <= a < b <= hi
                and en
                and zh
            ):
                raise ValueError(f"Out of order or out of range: {d.name} card {i}")
            items.append((a - first, b - first, d / f"card{i}.png"))
            last_end = b
    if not items or len(items) > info["subtitlePairs"]:
        raise ValueError("Invalid number of cards")
    if folders != [deck] and len(items) != info["subtitlePairs"]:
        raise ValueError("Check the per-act cue counts")
    return folders[0] / "blank.png", items


def playlist(temporary, blank, items, start, stop):
    # Keep the concat syntax wholly under our control, even with spaces in the input paths.
    lines = []

    def add(image, count):
        name = f"strip{len(lines)}.png"
        with image.open("rb") as f:
            header = f.read(24)
        if (
            header[:8] != b"\x89PNG\r\n\x1a\n"
            or len(header) != 24
            or struct.unpack(">II", header[16:24]) != (1920, 180)
        ):
            raise ValueError(f"Expected a 1920 x 180 PNG: {image}")
        (temporary / name).symlink_to(image.resolve())
        lines.extend(["file " + name, "option framerate 60"])
        if count:
            lines.append(f"duration {count / 60:.12f}")

    cursor = start
    for a, b, path in items:
        lo, hi = max(a, start), min(b, stop)
        if lo >= hi:
            continue
        if lo > cursor:
            add(blank, lo - cursor)
        add(path, hi - lo)
        cursor = hi
    if stop > cursor:
        add(blank, stop - cursor)
    # The sentinel fixes the end PTS of the last visible card. vstack stops with the canvas.
    add(blank, 0)
    file = temporary / "strips.ffconcat"
    file.write_text("\n".join(lines) + "\n", encoding="ascii")
    return file


def produce(key, deck, dst, start, count):
    if not re.fullmatch("L(0[1-9]|1[0-6])", key):
        raise ValueError("Expected L01 … L16")

    def config(name):
        return json.loads((HERE / key / (name + ".json")).read_text(encoding="utf8"))

    timeline, info = config("timeline"), config("lecture")
    stop = start + count if count is not None else info["frames"]
    if not 0 <= start < stop <= info["frames"]:
        raise ValueError("Choose a nonempty player-frame interval within this lecture")
    blank, items = cards(timeline, deck, info)
    if stop - start == info["frames"] and len(items) != info["subtitlePairs"]:
        raise ValueError("The complete lecture needs the full cue deck")
    dst.mkdir(mode=0o700, parents=True, exist_ok=False)
    with tempfile.TemporaryDirectory(dir=dst) as name:
        temp = Path(name)
        sequence = playlist(temp, blank, items, start, stop)
        files = [temp / "clean.mp4", temp / "burn.mp4"]
        draw = [
            "node",
            HERE / "frame.cjs",
            key,
            "@" + str(start),
            "-",
            str(stop - start),
        ]
        encode = [
            "ffmpeg",
            "-v",
            "error",
            "-xerror",
            "-nostdin",
            "-n",
            "-filter_threads",
            "1",
            "-filter_complex_threads",
            "1",
            "-threads",
            "1",
            "-f",
            "rawvideo",
            "-pixel_format",
            "rgba",
            "-video_size",
            "1920x1080",
            "-framerate",
            "60",
            "-i",
            "pipe:0",
            "-threads",
            "1",
            "-protocol_whitelist",
            "file",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            sequence,
            "-filter_complex",
            STACK,
            "-map",
            "[c]",
            *ENCODE,
            files[0],
            "-map",
            "[b]",
            *ENCODE,
            files[1],
        ]
        with sp.Popen(draw, stdout=sp.PIPE) as frames:
            try:
                sp.run(encode, stdin=frames.stdout, check=True)
            finally:
                frames.stdout.close()
            if frames.wait():
                raise RuntimeError("The drawing process failed")
        for file in files:
            picture(probe(file), stop - start)
        for file in files:
            file.rename(dst / file.name)
        print(key, start, stop, "frames", stop - start, dst)


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("lecture")
    cli.add_argument("cards", type=Path)
    cli.add_argument(
        "directory", type=Path, help="new folder for clean.mp4 and burn.mp4"
    )
    cli.add_argument("--start", type=int, default=0)
    cli.add_argument("--frames", type=int)
    args = cli.parse_args()
    os.umask(0o077)
    produce(args.lecture, args.cards, args.directory, args.start, args.frames)
