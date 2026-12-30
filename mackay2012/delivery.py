"""Verify a reading-edition MP4 or mux a new one by stream copy.

With --picture and --pair, the movie is a new output. Otherwise it is read only.
Use --subtitles with a clean picture for the switchable edition. Omit it for
a picture that already carries the two lines of typeset subtitles.
"""

import argparse
import json
import os
import re
import subprocess as sp
import tempfile
from pathlib import Path

from reader.build import captions

HERE = Path(__file__).resolve().parent
FF = ["ffmpeg", "-v", "error", "-nostdin", "-xerror", "-n"]
SCORE = ("课堂原声 + Vincent Rubinetti", "课堂原声 · 无配乐")
TEXT = (("zho", "中文 · English"), ("zho", "中文"), ("eng", "English"))
CREDIT = """Music by Vincent Rubinetti
Download the music on Bandcamp:
https://vincerubinetti.bandcamp.com
Stream the music on Spotify:
https://open.spotify.com/artist/2SRhEEt2tlDQWxzwfUo9Dl"""


def original(info):
    return {
        "title": f"MacKay · Lecture {int(info['id'][1:])} · {info['titleEn']}",
        "artist": "David J. C. MacKay",
        "album": "Information Theory, Pattern Recognition and Neural Networks · Cambridge 2012",
        "composer": "Vincent Rubinetti",
        "comment": "Private study · " + info["source"] + "\n\n" + CREDIT,
    }


def require(values, **wanted):
    for key, expected in wanted.items():
        if values.get(key) != expected:
            raise ValueError(f"{key}: expected {expected}, got {values.get(key)}")


def probe(movie):
    return json.loads(
        sp.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-protocol_whitelist",
                "file",
                "-show_streams",
                "-show_format",
                "-show_chapters",
                "-of",
                "json",
                movie.resolve(),
            ]
        )
    )


def streams(meta, kind):
    return [s for s in meta["streams"] if s["codec_type"] == kind]


def picture(meta, frames):
    (v,) = streams(meta, "video")
    require(
        v,
        codec_name="h264",
        width=1920,
        height=1080,
        avg_frame_rate="60/1",
        r_frame_rate="60/1",
        pix_fmt="yuv420p",
        nb_frames=str(frames),
        start_pts=0,
        time_base="1/60000",
        duration_ts=frames * 1000,
        color_space="bt709",
        color_range="tv",
        color_transfer="bt709",
        color_primaries="bt709",
    )


def audio(meta, frames):
    for i, (s, title) in enumerate(zip(streams(meta, "audio"), SCORE, strict=True)):
        require(
            s,
            codec_name="aac",
            sample_rate="48000",
            channels=2,
            channel_layout="stereo",
            time_base="1/48000",
            duration_ts=frames * 800,
            start_pts=0,
        )
        require(s["tags"], handler_name=title, language="eng")
        require(s["disposition"], default=int(i == 0))


def chapters(info):
    rows = info["chapters"]
    for i, (start, zh, en) in enumerate(rows):
        end = rows[i + 1][0] if i + 1 < len(rows) else info["frames"]
        yield start, end, zh + " · " + en


def stamp(value):
    secs, ms = divmod(value, 1000)
    mins, s = divmod(secs, 60)
    h, m = divmod(mins, 60)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def text_tracks(info, srt):
    if srt is None:
        return []
    pairs = captions(srt, round(info["frames"] * 1000 / 60))
    if len(pairs) != info["subtitlePairs"]:
        raise ValueError("Wrong number of bilingual cues")
    text = [[], [], []]
    for i, (a, b, zh, en) in enumerate(pairs, 1):
        timing = f"{i}\n{stamp(a)} --> {stamp(b)}\n"
        for track, content in zip(text, (zh + "\n" + en, zh, en), strict=True):
            track.append(timing + content + "\n\n")
    return ["".join(track) for track in text]


def read_arg(item):
    return ["-protocol_whitelist", "file", "-i", item.resolve()]


def check(movie, info, texts):
    meta = probe(movie)
    require(meta["format"]["tags"], **original(info))
    picture(meta, info["frames"])
    audio(meta, info["frames"])
    for c, (a, b, title) in zip(meta["chapters"], chapters(info), strict=True):
        require(c, time_base="1/60000", start=a * 1000, end=b * 1000)
        require(c["tags"], title=title)
    for i, (s, ref) in enumerate(zip(streams(meta, "subtitle"), texts, strict=True)):
        require(s, codec_name="mov_text")
        lang, label = TEXT[i]
        require(s["tags"], language=lang, handler_name=label)
        require(s["disposition"], default=int(i == 0))
        actual = sp.check_output(
            [*FF, *read_arg(movie), "-map", f"0:s:{i}", "-f", "srt", "-"],
            encoding="utf8",
        )
        if actual.strip() != ref.strip():
            raise ValueError(f"{label} subtitle text or time mismatch")


def hashes(movie, kind):
    out = sp.check_output(
        [
            *FF,
            *read_arg(movie),
            "-map",
            "0:" + kind,
            "-c",
            "copy",
            "-f",
            "streamhash",
            "-hash",
            "sha256",
            "-",
        ],
        encoding="ascii",
    )
    return [line.split(",", 2)[-1] for line in out.splitlines()]


def pack(dst, info, video, pair, texts):
    if dst.exists() or dst.suffix.lower() != ".mp4":
        raise ValueError("Choose a new .mp4 file")
    picture(probe(video), info["frames"])
    audio(probe(pair), info["frames"])
    with tempfile.TemporaryDirectory(dir=dst.parent) as work:
        tmp = Path(work)
        out = tmp / "movie.mp4"
        ffmeta = tmp / "chapters.ffmeta"
        lines = [";FFMETADATA1"]
        for a, b, title in chapters(info):
            escaped = re.sub(r"([\\=;#])", r"\\\1", title)
            lines.extend(
                [
                    "[CHAPTER]",
                    "TIMEBASE=1/60",
                    f"START={a}",
                    f"END={b}",
                    "title=" + escaped,
                ]
            )
        ffmeta.write_text("\n".join(lines) + "\n", encoding="utf8")
        args = [
            *FF,
            *read_arg(video),
            *read_arg(pair),
            "-f",
            "ffmetadata",
            *read_arg(ffmeta),
        ]
        opt = [
            "-map",
            "0:v:0",
            "-map",
            "1:a:0",
            "-map",
            "1:a:1",
            # Keep chapter titles and the exact 60 kHz QuickTime chapter track.
            # Inherit global metadata only from our own generated chapter file.
            "-map_metadata",
            "2",
            "-map_chapters",
            "2",
            "-c:v",
            "copy",
            "-c:a",
            "copy",
            "-disposition:a:0",
            "default",
            "-disposition:a:1",
            "0",
        ]
        for i, title in enumerate(SCORE):
            opt.extend(
                [
                    f"-metadata:s:a:{i}",
                    "handler_name=" + title,
                    f"-metadata:s:a:{i}",
                    "language=eng",
                ]
            )
        for i, text in enumerate(texts):
            path = tmp / f"track-{i}.srt"
            path.write_text(text, encoding="utf8")
            args.extend(["-f", "srt", *read_arg(path)])
            lang, label = TEXT[i]
            opt.extend(
                [
                    "-map",
                    f"{3 + i}:s:0",
                    f"-metadata:s:s:{i}",
                    "language=" + lang,
                    f"-metadata:s:s:{i}",
                    "handler_name=" + label,
                    f"-disposition:s:{i}",
                    "default" if i == 0 else "0",
                ]
            )
        if texts:
            opt.extend(["-c:s", "mov_text"])
        for k, v in original(info).items():
            opt.extend(["-metadata", f"{k}={v}"])
        sp.run(
            [
                *args,
                *opt,
                "-video_track_timescale",
                "60000",
                "-movie_timescale",
                "60000",
                "-movflags",
                "+faststart+write_colr",
                out,
            ],
            check=True,
        )
        check(out, info, texts)
        for source, kind in [(video, "v:0"), (pair, "a")]:
            if hashes(out, kind) != hashes(source, kind):
                raise ValueError(f"Bitstream changed for {kind}")
        os.link(out, dst)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("lecture")
    cli.add_argument("movie", type=Path)
    cli.add_argument(
        "--picture", type=Path, help="complete edition picture, 60000 ticks/s"
    )
    cli.add_argument(
        "--pair", type=Path, help="matching dual AAC tracks from audio/mix.py"
    )
    cli.add_argument(
        "--subtitles", type=Path, help="local bilingual zh-en.srt on the player clock"
    )
    opt = cli.parse_args()
    if not re.fullmatch("L(0[1-9]|1[0-6])", opt.lecture):
        cli.error("Expected L01 … L16")
    if bool(opt.picture) != bool(opt.pair):
        cli.error("Supply --picture and --pair together")
    info = json.loads((HERE / opt.lecture / "lecture.json").read_text(encoding="utf8"))
    texts = text_tracks(info, opt.subtitles)
    if opt.picture:
        pack(opt.movie, info, opt.picture, opt.pair, texts)
    else:
        check(opt.movie, info, texts)
    print(
        opt.lecture,
        info["frames"],
        "frames,",
        len(info["chapters"]),
        "chapters, 2 audio,",
        len(texts),
        "text tracks",
    )


if __name__ == "__main__":
    os.umask(0o077)
    main()
