"""Build a local CS229 reading page alongside the user's own complete lectures."""

import argparse
import base64
import hashlib
import itertools
import json
import math
import os
import re
import subprocess
import sys
from fractions import Fraction
from pathlib import Path
from tempfile import NamedTemporaryFile
from urllib.parse import quote

if __package__:
    from . import l14
else:
    import l14

HERE = Path(__file__).resolve().parent
COURSE = HERE.parent
FPS = 60


def frame_at(stamp):
    if not re.fullmatch(r"[0-9]{2}:[0-5][0-9]:[0-5][0-9],[0-9]{3}", stamp):
        raise ValueError("invalid SRT timestamp")
    h, m, s, ms = map(int, re.split("[:,]", stamp))
    frame = (ms * FPS + 500) // 1000
    if (frame * 1000 + FPS // 2) // FPS != ms:
        raise ValueError("timestamp is not on the 60 fps clock")
    return ((h * 60 + m) * 60 + s) * FPS + frame


def captions(path, frames, pairs):
    # SRT milliseconds are rounded from absolute frame boundaries, never accumulated.
    result = []
    previous = 0
    raw = path.read_text(encoding="utf-8-sig").strip()
    for i, chunk in enumerate(re.split(r"\n[ \t]*\n+", raw), 1):
        try:
            number, times, zh, en = chunk.split("\n")
            a, b = map(frame_at, times.split(" --> "))
            if number != str(i) or not previous <= a < b <= frames or not (zh.strip() and en.strip()):
                raise ValueError
        except ValueError:
            raise ValueError(f"{path.name} — check subtitle pair {i}") from None
        result.append([a, b, zh, en])
        previous = b
    if len(result) != pairs:
        raise ValueError(f"{path.name} — expected {pairs} pairs, got {len(result)}")
    return result


def probe(path):
    # Force local demuxers. A playlist disguised as an MP4 must not trigger requests.
    kind = {".wav": "wav", ".flac": "flac", ".mp4": "mov"}[path.suffix]
    return json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-protocol_whitelist", "file", "-f", kind,
        "-show_entries", ("stream=codec_type,start_pts,duration_ts,time_base,nb_frames,"
        "avg_frame_rate,sample_rate,channels:stream_tags=handler_name:chapter=start,end,time_base"),
        "-of", "json", path,
    ]))


def duration(stream):
    if stream.get("start_pts") != 0:
        raise ValueError("media must start at 0")
    return Fraction(stream["time_base"]) * stream["duration_ts"]


def check_media(path, info, role):
    meta = probe(path)
    videos = [s for s in meta["streams"] if s["codec_type"] == "video"]
    audio = [s for s in meta["streams"] if s["codec_type"] == "audio"]
    frames = info["frames"]
    expected = Fraction(frames, FPS)
    if role == "class":
        # Source camera rates differ. Allow at most one 30 fps frame of tail padding.
        if len(videos) != 1 or abs(duration(videos[0]) - expected) > Fraction(1, 30):
            raise ValueError(f"{path.name} — classroom timeline mismatch")
        return
    if role == "dry":
        if path.suffix == ".wav" and audio:
            # PCM WAV has no presentation timestamp. Its first sample is time zero.
            audio[0].setdefault("start_pts", 0)
        if (len(audio) != 1 or audio[0]["sample_rate"] != "48000"
                or audio[0]["channels"] != 1 or duration(audio[0]) != expected):
            raise ValueError(f"{path.name} — expected the matching mono 48 kHz voice master")
        return
    if (
        len(videos) != 1
        or duration(videos[0]) != expected
        or Fraction(videos[0]["avg_frame_rate"]) != FPS
        or int(videos[0]["nb_frames"]) != frames
        or len(audio) not in (1, 2)
        or any(abs(duration(a) - expected) > Fraction(1, 1000) for a in audio)
    ):
        raise ValueError(f"{path.name} — expected this edition's complete 60 fps movie and audio")
    chapters = meta.get("chapters", [])
    if chapters:
        bounds = [f for f, _ in info["chapters"]] + [frames]
        if len(chapters) != len(bounds) - 1 or any(
            Fraction(row["time_base"]) * row[k] * FPS != f
            for row, start, end in zip(chapters, bounds, bounds[1:])
            for k, f in (("start", start), ("end", end))
        ):
            raise ValueError(f"{path.name} — embedded chapters differ from lecture.json")
    # A second language track or a commentary must not be advertised as our mix.
    return [s.get("tags", {}).get("handler_name") for s in audio] == [
        "降噪原声 + 动态配乐", "降噪原声（无配乐）",
    ]


def metadata(key):
    info = json.loads((COURSE / key / "lecture.json").read_text(encoding="utf-8"))
    chapters = info["chapters"]
    starts = [frame for frame, _ in chapters]
    if (
        info["id"] != key or info["fps"] != FPS or info["offset"] != 0
        or not starts or starts[0] != 0
        or any(type(f) is not int or f < 0 or f >= info["frames"] for f in starts)
        or any(a >= b for a, b in itertools.pairwise(starts))
        or any(not title.strip() for _, title in chapters)
    ):
        raise ValueError("invalid lecture.json timeline")
    return info


def classroom(src, corrected):
    if corrected.is_file():
        if corrected.stat().st_size != l14.SIZE or l14.digest(corrected) != l14.CORRECTED:
            raise ValueError("unverified seek table copy")
        return corrected
    if src.is_file() and src.stat().st_size == l14.SIZE and l14.digest(src) == l14.ORIGINAL:
        print("L14 — B disabled for the original seek table. Run l14.py first.", file=sys.stderr)
        return None
    return src


def entry(root, key):
    d = root / key
    final = root / "成片" / key
    movie = d / "movie.mp4"
    other = final / f"{key}-原声-中英内嵌.mp4"
    if movie.is_file() and other.is_file():
        raise ValueError("two movies found, choose one layout for this lecture")
    if movie.is_file():
        soft = d / "switchable.mp4"
        src = d / "class.mp4"
        fixed = d / "reader-class.mp4"
        srt = d / "zh-en.srt"
        cover = d / "cover.jpg"
    elif other.is_file():
        movie = other
        soft = final / f"{key}-原声-可切换字幕.mp4"
        src = d / "source" / "class.mp4"
        fixed = root / "阅读器" / "原课定位" / f"{key}.mp4"
        srt = final / "外挂字幕" / f"{key}-原声.zh-en.srt"
        cover = root / "阅读器" / "选帧" / f"{key}.jpg"
    else:
        return None

    def link(path):
        # Keep the library-relative name, including for symlinks into private storage.
        if path is not None and path.is_file():
            return quote(path.relative_to(root).as_posix())
        return None

    info = metadata(key)
    frames = info["frames"]
    dual = check_media(movie, info, "movie")
    if key == "L14":
        src = classroom(src, fixed)
    if link(src):
        check_media(src, info, "class")
    if link(soft):
        check_media(soft, info, "movie")
    voice = None
    if dual:
        voice = d / "voice.flac" if (d / "voice.flac").is_file() else d / "voice.wav"
    if link(voice):
        check_media(voice, info, "dry")
    gain, score = 0, []
    if dual:
        mix = json.loads((COURSE / key / "mix.json").read_text(encoding="utf-8"))
        gain = mix["sharedGainDb"]
        if not math.isfinite(gain) or gain > 0:
            raise ValueError("invalid voice gain")
        for cue in mix["cues"]:
            start, end = cue["start"], cue["end"]
            if not 0 <= start < end <= frames / FPS or not cue["song"].strip():
                raise ValueError("invalid mix cue")
            score.append([start, end, cue["song"]])

    seconds = round(frames / FPS)
    h, seconds = divmod(seconds, 3600)
    m, s = divmod(seconds, 60)
    return {
        "id": key, "number": info["sourceLecture"], "teacher": info["instructor"],
        "title": info["title"], "frames": frames,
        "clock": (f"{h}:" if h else "") + f"{m:02}:{s:02}",
        "chapters": info["chapters"], "notes": info["notes"],
        "film": link(movie), "soft": link(soft), "source": link(src), "cover": link(cover),
        "dry": link(voice), "gain": gain, "score": score,
        "cues": captions(srt, frames, info["subtitlePairs"]) if link(srt) else [],
    }


def render(data):
    # No subtitle or metadata string can close the JSON script or select a template slot.
    encoded = json.dumps(data, ensure_ascii=False, allow_nan=False, separators=(",", ":"))
    values = {
        "DATA": encoded.replace("<", r"\u003c").replace(">", r"\u003e").replace("&", r"\u0026"),
        "STYLE": (HERE / "reader.css").read_text(encoding="utf-8"),
        "PROGRAM": (HERE / "reader.js").read_text(encoding="utf-8"),
    }
    script = values["PROGRAM"].encode("utf-8")
    values["HASH"] = base64.b64encode(hashlib.sha256(script).digest()).decode("ascii")
    template = (HERE / "layout.html").read_text(encoding="utf-8")
    slot = re.compile(r"\{\{([A-Z]+)\}\}")
    if sorted(slot.findall(template)) != sorted(values):
        raise ValueError("invalid template slots")
    return slot.sub(lambda match: values[match[1]], template)


def build(root):
    out = root / "reader.html"
    if os.path.lexists(out):
        raise FileExistsError(f"Move the existing {out} before rebuilding")
    lectures = []
    for i in range(1, 18):
        key = f"L{i:02}"
        try:
            item = entry(root, key)
        except (KeyError, TypeError, OSError, ValueError, ZeroDivisionError, subprocess.CalledProcessError) as exc:
            raise ValueError(f"{key} — {exc}") from exc
        if item:
            lectures.append(item)
    if not lectures:
        raise ValueError("Expected at least one L01–L17 directory containing movie.mp4")
    book = "notes.pdf" if (root / "notes.pdf").is_file() else None
    credit = ""
    if any(item["score"] for item in lectures):
        policy = (COURSE.parent / "studio" / "MUSIC.md").read_text(encoding="utf-8")
        credit, = re.findall(r"```text\n(Music by Vincent Rubinetti\n[^`]+)\n```", policy)
    html = render({"lectures": lectures, "book": book, "credit": credit})
    with NamedTemporaryFile(mode="w", encoding="utf-8", dir=root) as tmp:
        tmp.write(html)
        tmp.flush()
        os.link(tmp.name, out)
    print(out, len(lectures), "lectures", sum(len(item["chapters"]) for item in lectures),
          "chapters", sum(len(item["cues"]) for item in lectures), "subtitle pairs")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("library", type=Path)
    args = cli.parse_args()
    try:
        build(args.library.resolve())
    except (OSError, ValueError) as error:
        cli.error(str(error))
