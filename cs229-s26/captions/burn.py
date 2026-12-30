"""Burn local CS229 subtitles into a new silent 1080p60 clip."""

import argparse
import json
import os
import re
import subprocess as sp
import tempfile
from fractions import Fraction
from pathlib import Path

from layout import cards, pair


def frame(s):
    if len(s) > 40:
        raise ValueError("invalid start time")
    if re.fullmatch(r"@[0-9]+", s):
        return int(s[1:])
    if not re.fullmatch(r"[0-9]+(?:\.[0-9]+)?", s):
        raise ValueError("expected seconds or @frame")
    return int(Fraction(s) * 60 + Fraction(1, 2))


def milliseconds(s):
    if not re.fullmatch(r"[0-9]{2}:[0-5][0-9]:[0-5][0-9],[0-9]{3}", s):
        raise ValueError("expected HH:MM:SS,mmm")
    h, m, sec, ms = map(int, re.split("[:,]", s))
    return ((h * 60 + m) * 60 + sec) * 1000 + ms


def srt(text):
    previous = 0
    for i, chunk in enumerate(re.split(r"\n[ \t]*\n+", text.strip()), 1):
        try:
            number, timing, zh, en = chunk.splitlines()
            a, b = map(milliseconds, timing.split(" --> "))
        except ValueError as exc:
            raise ValueError(f"check SRT format at cue {i}") from exc
        if number != str(i) or not previous <= a < b:
            raise ValueError(f"check SRT index or time at cue {i}")
        previous = b
        yield [(a * 60 + 500) // 1000, (b * 60 + 500) // 1000, en, zh]


def read_cues(path):
    if not path.is_file() or path.stat().st_size > 8 * 1024**2:
        raise ValueError("expected a local subtitle file up to 8 MiB")
    text = path.read_text(encoding="utf-8-sig")
    if path.suffix.lower() == ".srt":
        rows = srt(text)
    elif path.suffix.lower() == ".json":
        rows = json.loads(text)
        if not isinstance(rows, list):
            raise ValueError("expected an array of cues")
    else:
        raise ValueError("expected .json or .srt")
    previous = 0
    for i, row in enumerate(rows, 1):
        if not isinstance(row, list) or len(row) != 4:
            raise ValueError(f"expected four fields at cue {i}")
        a, b, en, zh = row
        if type(a) is not int or type(b) is not int or not previous <= a < b:
            raise ValueError(f"invalid frame range at cue {i}")
        previous = b
        try:
            pair(en, zh)
        except ValueError as exc:
            raise ValueError(f"cue {i}: {exc}") from exc
        yield a, b, en, zh


def select(path, start, stop):
    chosen = []
    for a, b, en, zh in read_cues(path):
        if a < stop and b > start:
            chosen.append((max(a, start) - start, min(b, stop) - start, en, zh))
    if not chosen:
        raise ValueError("no subtitles in this clip. Check --start and the subtitle clock.")
    return chosen


def playlist(cues, count, work):
    # The concat demuxer stores durations as integer microseconds. Difference
    # absolute endpoints to prevent cumulative rounding across a long lecture.
    lines = ["ffconcat version 1.0"]

    def add(name, a, b):
        if a < b:
            us = (b * 1000000 + 30) // 60 - (a * 1000000 + 30) // 60
            lines.extend([f"file {name}.png", "option framerate 60", f"duration {us}us"])

    cursor = 0
    for i, (a, b, _, _) in enumerate(cues):
        add("blank", cursor, a)
        add(f"card{i}", a, b)
        cursor = b
    add("blank", cursor, count)
    # This sentinel supplies the end PTS even when the last cue spans the cut.
    lines.extend(["file blank.png", "option framerate 60"])
    (work / "strips.ffconcat").write_text("\n".join(lines) + "\n", encoding="ascii")


def picture(path):
    if not path.is_file():
        raise ValueError("expected a local video file")
    data = sp.check_output([
        "ffprobe", "-v", "error", "-protocol_whitelist", "file", "-f", "mov",
        "-show_streams", "-of", "json", path.resolve(),
    ])
    streams = json.loads(data)["streams"]
    if len(streams) != 1:
        raise ValueError("the clean picture must contain one video stream only")
    v = streams[0]
    count = int(v.get("nb_frames", 0))
    required = {
        "codec_name": "h264", "width": 1920, "height": 1080, "pix_fmt": "yuv420p",
        "r_frame_rate": "60/1", "avg_frame_rate": "60/1", "start_pts": 0,
        "time_base": "1/60000", "duration_ts": count * 1000, "color_space": "bt709", "color_range": "tv",
    }
    if count <= 0 or any(v.get(key) != value for key, value in required.items()):
        raise ValueError("expected a clean 1920x1080 H.264 60 fps render, 60000 ticks/s")
    return count


# Use only generated basenames inside the private concat list. The second
# branch records the original strip before cropping so a bad input fails closed.
FILTER = (
    "[0:v]split=2[board][check];"
    "[check]crop=1920:190:0:890,signalstats,"
    "metadata=mode=print:key=lavfi.signalstats.YMAX:file=strip.log,nullsink;"
    "[board]crop=1920:900:0:0[upper];"
    "[1:v]fps=60:round=near,scale=1920:180:out_color_matrix=bt709:out_range=tv,format=yuv420p[lower];"
    "[upper][lower]vstack=shortest=1,"
    "setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709[out]"
)


def burn(clean, source, output, start):
    if output.suffix.lower() != ".mp4" or os.path.lexists(output):
        raise ValueError("choose a new .mp4 path")
    count = picture(clean)
    cues = select(source, start, start + count)
    with tempfile.TemporaryDirectory(dir=output.absolute().parent) as name:
        work = Path(name)
        cards(cues, work)
        playlist(cues, count, work)
        staged = work / "burn.mp4"
        sp.run([
            "ffmpeg", "-v", "error", "-xerror", "-nostdin", "-n", "-filter_complex_threads", "1",
            "-threads", "1", "-protocol_whitelist", "file", "-f", "mov", "-i", clean.resolve(),
            "-threads", "1", "-protocol_whitelist", "file", "-f", "concat", "-safe", "0", "-i", "strips.ffconcat",
            "-filter_complex", FILTER, "-map", "[out]", "-map_chapters", "-1", "-map_metadata", "-1",
            "-c:v", "libx264", "-threads", "2", "-preset", "veryfast", "-crf", "15", "-pix_fmt", "yuv420p",
            "-colorspace", "bt709", "-color_range", "tv", "-color_primaries", "bt709", "-color_trc", "bt709",
            "-video_track_timescale", "60000", "-movie_timescale", "60000", "-fps_mode", "passthrough", staged.name,
        ], cwd=work, check=True)
        with (work / "strip.log").open(encoding="ascii") as log:
            for i in range(count):
                stamp = log.readline().split()
                if stamp[:2] != [f"frame:{i}", f"pts:{i * 1000}"]:
                    raise ValueError(f"nonuniform input clock at clip frame {i}")
                if int(log.readline().split("=")[-1]) > 50:
                    raise ValueError(f"occupied subtitle area at clip frame {i}")
            if log.read() or picture(staged) != count:
                raise ValueError("unexpected output duration")
        os.link(staged, output)  # Atomic publication. Never replace a concurrent output.
    print(f"{output}: {count} frames, {len(cues)} pairs, lecture frames [{start}, {start + count})")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("clean", type=Path, help="silent MP4 from render.py")
    parser.add_argument("subtitles", type=Path, help="local pages.json or bilingual SRT")
    parser.add_argument("output", type=Path, help="new silent MP4")
    parser.add_argument("--start", default=0, type=frame, help="clip origin in seconds or @frame")
    args = parser.parse_args()
    os.umask(0o077)
    try:
        burn(args.clean, args.subtitles, args.output, args.start)
    except (OSError, ValueError, RecursionError, sp.SubprocessError) as exc:
        parser.error(str(exc))
