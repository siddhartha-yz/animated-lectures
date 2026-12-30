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

from media import lecture, picture, probe, require, streams
from reader.build import captions

HERE = Path(__file__).resolve().parent
FF = ["ffmpeg", "-v", "error", "-nostdin", "-xerror", "-n", "-threads", "1"]
SCORE = ("降噪原声 + 动态配乐", "降噪原声（无配乐）")
TEXT = (("zho", "中英双语"), ("zho", "中文"), ("eng", "English"))


def original(info):
    # Same labels as the 17 local review copies. Full public-facing
    # music attribution belongs with the video description (studio/MUSIC.md).
    return {
        "title": info["movieTitle"],
        "comment": "Local review. " + info["source"] + ". Music by Vincent Rubinetti.",
    }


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
    for i, (start, zh) in enumerate(rows):
        end = rows[i + 1][0] if i + 1 < len(rows) else info["frames"]
        yield start, end, zh


def stamp(frame):
    secs, ms = divmod((frame * 1000 + 30) // 60, 1000)
    mins, s = divmod(secs, 60)
    h, m = divmod(mins, 60)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def text_tracks(info, srt):
    if srt is None:
        return []
    pairs = captions(srt, info["frames"], info["subtitlePairs"])
    text = [[], [], []]
    for i, (a, b, zh, en) in enumerate(pairs, 1):
        timing = f"{i}\n{stamp(a)} --> {stamp(b)}\n"
        for track, content in zip(text, (zh + "\n" + en, zh, en), strict=True):
            track.append(timing + content + "\n\n")
    return ["".join(track) for track in text]


def read_arg(item, kind="mov"):
    return ["-protocol_whitelist", "file", "-f", kind, "-i", item.resolve()]


def check(movie, info, texts, exact_audio=False):
    meta = probe(movie)
    require(meta["format"]["tags"], **original(info))
    picture(meta, info["frames"], legacy=True)
    audio(meta, info["frames"])
    if exact_audio:
        plan = json.loads((HERE / info["id"] / "mix.json").read_text(encoding="utf8"))
        if hashes(movie, "a") != plan["aacSha256"]:
            raise ValueError("Audio bitstreams differ from the reference mix")
    for c, (a, b, title) in zip(meta["chapters"], chapters(info), strict=True):
        require(c, time_base="1/240000", start=a * 4000, end=b * 4000)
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
    digests = [line.rsplit("=", 1)[-1] for line in out.splitlines()]
    if not digests or any(not re.fullmatch(r"[0-9a-f]{64}", d) for d in digests):
        raise ValueError("Missing or invalid FFmpeg stream hash")
    return digests


def pack(dst, info, video, pair, texts, exact_audio=False):
    if os.path.lexists(dst) or dst.suffix.lower() != ".mp4":
        raise ValueError("Choose a new .mp4 file")
    picture(probe(video), info["frames"], legacy=True)
    audio(probe(pair), info["frames"])
    dst.parent.mkdir(parents=True, exist_ok=True)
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
            *read_arg(ffmeta, "ffmetadata"),
        ]
        opt = [
            "-map",
            "0:v:0",
            "-map",
            "1:a:0",
            "-map",
            "1:a:1",
            # 240 kHz is an integer multiple of both the video and audio clocks.
            # Inherit global metadata only from our own generated chapter file.
            "-map_metadata",
            "2",
            # Don't carry input-specific track names or capture tags into the copy.
            "-map_metadata:s",
            "-1",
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
            args.extend(read_arg(path, "srt"))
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
                "240000",
                "-movflags",
                "+faststart+write_colr",
                out,
            ],
            check=True,
        )
        check(out, info, texts, exact_audio)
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
    cli.add_argument(
        "--exact-audio", action="store_true", help="compare both AAC bitstreams with the local edit"
    )
    opt = cli.parse_args()
    if bool(opt.picture) != bool(opt.pair):
        cli.error("Supply --picture and --pair together")
    try:
        info = lecture(opt.lecture)
        texts = text_tracks(info, opt.subtitles)
        if opt.picture:
            pack(opt.movie, info, opt.picture, opt.pair, texts, opt.exact_audio)
        else:
            check(opt.movie, info, texts, opt.exact_audio)
    except (OSError, ValueError, sp.CalledProcessError) as error:
        cli.error(str(error))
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
