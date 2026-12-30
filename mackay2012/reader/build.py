"""Build a private searchable player next to locally supplied, time-aligned movies.

Both Lnn/movie.mp4 and the original reading edition's filenames are accepted.
Only companion files that actually exist are offered in the player.
"""

import argparse
import base64
import json
import os
import re
import subprocess
from fractions import Fraction
from pathlib import Path
from urllib.parse import quote

HERE = Path(__file__).resolve().parent
# Player seconds where the initial drawing is legible.
COVER = {
    1: 10.7,
    2: 12.35,
    3: 14.5,
    4: 5.1,
    7: 5.1,
    8: 9.3,
    9: 14.5,
    13: 7.8,
    15: 9.3,
    16: 11.73,
}


def milliseconds(time):
    if not re.fullmatch(r"\d{2}:[0-5]\d:[0-5]\d,\d{3}", time):
        raise ValueError(f"Bad SRT time: {time}")
    h, m, s, ms = map(int, re.split("[:,]", time))
    return ((h * 60 + m) * 60 + s) * 1000 + ms


def captions(path, limit):
    result = []
    previous = 0
    for i, chunk in enumerate(
        re.split(r"\n\s*\n", path.read_text(encoding="utf-8-sig").strip()), 1
    ):
        number, times, zh, en = chunk.splitlines()
        start, end = map(milliseconds, times.split(" --> "))
        if (
            int(number) != i
            or not previous <= start < end <= limit
            or not zh.strip()
            or not en.strip()
        ):
            raise ValueError(f"Check {path.name} cue {i}")
        result.append([start, end, zh, en])
        previous = end
    return result


def check_video(p, frames):
    raw = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-protocol_whitelist",
            "file",
            "-select_streams",
            "v:0",
            "-show_entries",
            "stream=duration_ts,time_base,start_pts,avg_frame_rate,nb_frames",
            "-of",
            "json",
            p,
        ]
    )
    (stream,) = json.loads(raw)["streams"]
    if (
        stream.get("start_pts") != 0
        or int(stream.get("nb_frames", 0)) != frames
        or Fraction(stream["avg_frame_rate"]) != 60
        or Fraction(stream["time_base"]) * stream["duration_ts"] != Fraction(frames, 60)
    ):
        raise ValueError(f"{p.name} does not use this edition's 60 fps timeline")


def poster(movie, t):
    jpeg = subprocess.check_output(
        [
            "ffmpeg",
            "-nostdin",
            "-v",
            "error",
            "-threads",
            "1",
            "-ss",
            str(t),
            "-protocol_whitelist",
            "file",
            "-i",
            movie,
            "-map",
            "0:v:0",
            "-frames:v",
            "1",
            "-an",
            "-sn",
            "-filter_threads",
            "1",
            "-vf",
            "scale=1280:720:flags=lanczos,setsar=1",
            "-threads",
            "1",
            "-q:v",
            "2",
            "-f",
            "image2pipe",
            "-c:v",
            "mjpeg",
            "-",
        ]
    )
    if not jpeg.startswith(b"\xff\xd8"):
        raise ValueError(f"Could not read cover from {movie.name}")
    return "data:image/jpeg;base64," + base64.b64encode(jpeg).decode("ascii")


def entry(root, n):
    key = f"L{n:02}"
    d = root / key
    info = json.loads((HERE.parent / key / "lecture.json").read_text(encoding="utf8"))

    def link(p):
        return (
            quote(os.path.relpath(p, root).replace(os.sep, "/"), safe="/")
            if p.is_file()
            else None
        )

    movie = d / "movie.mp4"
    room = d / "room.mp4"
    switchable = d / "switchable.mp4"
    pdf = d / "lecture.pdf"
    lines = d / "zh-en.srt"
    if not movie.is_file():
        # The in-house layout keeps personal transcripts and board scans outside the movie folder.
        stem = f"MacKay-{key}-{info['title']}"
        movie = d / (stem + "-配乐-中英内嵌.mp4")
        if not movie.is_file():
            return None
        room = root / "无配乐" / (stem + "-中英内嵌.mp4")
        switchable = d / (stem + "-配乐-可切换字幕.mp4")
        pdf = root.parent / key / "source" / "lecture.pdf"
        lines = root.parent / key / "subs" / "zh-en.srt"
    for video in (movie, room, switchable):
        if video.is_file():
            check_video(video, info["frames"])
    duration = round(info["frames"] * 1000 / 60)
    return {
        "id": key,
        "n": n,
        "t": info["title"],
        "e": info["titleEn"],
        "day": info["date"],
        "length": duration,
        "movie": link(movie),
        "room": link(room),
        "switchable": link(switchable),
        "pdf": link(pdf),
        "image": poster(
            switchable if switchable.is_file() else movie, COVER.get(n, 6.85)
        ),
        "paragraphs": captions(lines, duration) if lines.is_file() else [],
        "sections": [[round(f * 1000 / 60), z, e] for f, z, e in info["chapters"]],
    }


def build(root):
    out = root / "reader.html"
    if out.exists():
        raise FileExistsError(f"Move the existing {out} before rebuilding")
    lessons = [rec for n in range(1, 17) if (rec := entry(root, n))]
    if not lessons:
        raise ValueError("Expected at least one Lnn/movie.mp4")
    # JSON is embedded in a script element. Subtitle text is only used in text nodes.
    data = (
        json.dumps(lessons, ensure_ascii=False, separators=(",", ":"))
        .replace("<", r"\u003c")
        .replace(">", r"\u003e")
        .replace("&", r"\u0026")
    )
    template = (HERE / "template.html").read_text(encoding="utf8")
    if template.count("@@DATA@@") != 1:
        raise ValueError("Missing data slot")
    with out.open("x", encoding="utf8") as f:
        f.write(template.replace("@@DATA@@", data))
    print(
        out,
        len(lessons),
        "lectures",
        sum(len(item["paragraphs"]) for item in lessons),
        "subtitle pairs",
    )


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("media", type=Path)
    args = cli.parse_args()
    os.umask(0o077)
    build(args.media.resolve())
