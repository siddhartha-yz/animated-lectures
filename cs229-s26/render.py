"""Render a silent CS229 canvas. Use --start @FRAME or decimal seconds on the lecture clock."""

import argparse
import os
import subprocess as sp
import tempfile
from pathlib import Path

from media import HERE, frame_at, lecture, picture, probe


def render(key, output, start, count):
    info = lecture(key)
    if count is None:
        count = info["frames"] - start
    if count <= 0 or start < 0 or start + count > info["frames"]:
        raise ValueError(f"Choose a nonempty range inside {key} ({info['frames']} frames)")
    if output.suffix.lower() != ".mp4" or os.path.lexists(output):
        raise ValueError("Choose a new .mp4 file")
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as directory:
        tmp = Path(directory) / "canvas.mp4"
        # frame.cjs walks the acts in order. Closing a process releases native
        # formula and image buffers before the next chapter of code loads.
        draw = ["node", HERE / "frame.cjs", key, f"@{start}", "-", str(count)]
        encode = [
            "ffmpeg", "-v", "error", "-nostdin", "-xerror", "-n", "-threads", "1",
            "-filter_threads", "1", "-f", "rawvideo", "-pix_fmt", "rgba",
            "-s", "1920x1080", "-framerate", "60", "-i", "pipe:0", "-an",
            "-vf", ("scale=in_range=full:out_range=limited:out_color_matrix=bt709,format=yuv420p,"
            "setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709"),
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", "-threads", "2",
            "-x264-params", "rc-lookahead=12:lookahead_threads=1:colorprim=bt709:transfer=bt709:colormatrix=bt709",
            "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709",
            "-color_trc", "bt709", "-video_track_timescale", "60000",
            "-movie_timescale", "60000", "-movflags", "+faststart", tmp,
        ]
        with sp.Popen(draw, stdout=sp.PIPE) as node:
            try:
                sp.run(encode, stdin=node.stdout, check=True)
            finally:
                node.stdout.close()
            if node.wait():
                raise ValueError("Frame renderer failed")
        picture(probe(tmp), count)
        # Never publish a truncated file or replace a previous render.
        os.link(tmp, output)
    print(f"{key} [{start}, {start + count}) — {count} frames at 60 fps, {output}")


def positive_frames(value):
    if not value.isascii() or not value.isdecimal() or int(value) < 1:
        raise argparse.ArgumentTypeError("Expected a positive frame count")
    return int(value)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("lecture")
    cli.add_argument("output", type=Path)
    cli.add_argument("--start", default="0", help="seconds or @frame, from zero")
    cli.add_argument("--frames", type=positive_frames, help="default: to the end of the lecture")
    args = cli.parse_args()
    try:
        render(args.lecture, args.output, frame_at(args.start), args.frames)
    except (OSError, ValueError, sp.CalledProcessError) as error:
        cli.error(str(error))


if __name__ == "__main__":
    os.umask(0o077)
    main()
