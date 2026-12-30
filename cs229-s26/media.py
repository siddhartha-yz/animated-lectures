"""Shared timebase and stream checks for the CS229 reading copies."""

import json
import re
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent


def lecture(name):
    if not re.fullmatch(r"L(0[1-9]|1[0-7])", name):
        raise ValueError("Expected L01 … L17")
    info = json.loads((HERE / name / "lecture.json").read_text(encoding="utf8"))
    require(info, id=name, fps=60, offset=0)
    return info


def frame_at(token):
    """Round decimal seconds to the nearest 60 Hz frame, half up, as in clock.cjs."""
    if len(token) > 40 or not re.fullmatch(r"@[0-9]+|[0-9]+(?:\.[0-9]+)?", token):
        raise ValueError("Use decimal seconds or @frame, counted from zero")
    if token.startswith("@"):
        return int(token[1:])
    seconds, _, fraction = token.partition(".")
    scale = 10 ** len(fraction)
    return (120 * int(seconds + fraction) + scale) // (2 * scale)


def require(values, **wanted):
    for key, expected in wanted.items():
        if values.get(key) != expected:
            raise ValueError(f"{key}: expected {expected}, got {values.get(key)}")


def probe(movie):
    if not movie.is_file():
        raise ValueError(f"Missing media file: {movie}")
    return json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-protocol_whitelist", "file", "-f", "mov",
        "-show_streams", "-show_format", "-show_chapters", "-of", "json", movie.resolve(),
    ]))


def streams(meta, kind):
    return [s for s in meta["streams"] if s["codec_type"] == kind]


def picture(meta, frames, *, legacy=False):
    (v,) = streams(meta, "video")
    require(
        v, codec_name="h264", width=1920, height=1080, avg_frame_rate="60/1",
        r_frame_rate="60/1", pix_fmt="yuv420p", nb_frames=str(frames),
        start_pts=0, time_base="1/60000", duration_ts=frames * 1000,
        color_space="bt709", color_range="tv",
    )
    # The 34 original review MP4s specify the matrix and range, but neither
    # optional transfer nor primaries tag. New renders explicitly set all four.
    if not legacy or "color_transfer" in v or "color_primaries" in v:
        require(v, color_transfer="bt709", color_primaries="bt709")
