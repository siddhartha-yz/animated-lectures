"""Run with python3 -B cs229-s26/test_tools.py. No course media or npm install needed."""

import argparse
import json
import shutil
import subprocess as sp
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

HERE = Path(__file__).resolve().parent
# Support both direct execution and unittest discovery from the repository root.
with patch.object(sys, "path", [str(HERE), *sys.path]):
    import delivery
    import media
    import render
    from reader.build import frame_at as srt_frame

CLOCK = {"@0": 0, "1.024999999999999999": 61, "1.025": 62, "3222": 193320, "@223969": 223969}
SRT = "1\n00:00:00,000 --> 00:00:00,083\nα\na\n\n2\n00:00:00,117 --> 00:00:00,200\nβ\nb\n\n"


class Tools(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.work = Path(tmp.name).resolve()
        self.movie = self.work / "clip #1.mp4"

    def cli(self, *args, ok=True):
        proc = sp.run(args, cwd=self.work, capture_output=True, check=False, timeout=15)
        self.assertEqual(proc.returncode == 0, ok, proc.stderr.decode(errors="replace"))
        self.assertNotIn(b"Traceback", proc.stderr)
        return proc.stdout

    def test_clocks(self):
        for token, frame in CLOCK.items():
            self.assertEqual(media.frame_at(token), frame)
        for bad in ("", "-1", "1e3", "@-1", "@3.1", "NaN", "1" * 41):
            with self.assertRaises(ValueError):
                media.frame_at(bad)
        for frame in [*range(60), 3599, 3600, 215999, 216000, 297011]:
            self.assertEqual(srt_frame(delivery.stamp(frame)), frame)
        for key in ("../L08", "L00", "L8", "L18"):
            with self.assertRaises(ValueError):
                media.lecture(key)

    def test_bad_arguments_do_not_render(self):
        cmd = [sys.executable, "-B", HERE / "render.py", "L08", self.movie]
        for count in ("0", "-1", "+1", "1_0", "１"):
            with self.assertRaises(argparse.ArgumentTypeError):
                render.positive_frames(count)
        self.cli(*cmd, "--frames", "0", ok=False)
        self.cli(*cmd, "--start", "@223969", "--frames", "2", ok=False)
        for opt in ("--picture", "--pair"):
            self.cli(sys.executable, "-B", HERE / "delivery.py", "L08", self.movie, opt, "unused", ok=False)
        self.assertEqual(list(self.work.iterdir()), [])

    def test_preserve_output_and_dangling_link(self):
        self.movie.write_bytes(b"existing")
        link = self.work / "reserved.mp4"
        link.symlink_to(self.work / "missing")
        with patch.object(sp, "Popen", side_effect=AssertionError("started a subprocess")):
            for dst in (self.movie, link, self.work / "wrong.png"):
                with self.assertRaises(ValueError):
                    render.render("L08", dst, 0, 1)
                with self.assertRaises(ValueError):
                    delivery.pack(dst, {}, dst, dst, [])
        self.assertEqual(self.movie.read_bytes(), b"existing")
        self.assertTrue(link.is_symlink())

    def test_failed_render_discards_staging(self):
        def fail(args, **kwargs):
            Path(args[-1]).write_bytes(b"partial")
            raise sp.CalledProcessError(1, args)

        with patch.object(sp, "Popen") as node, patch.object(sp, "run", side_effect=fail):
            with self.assertRaises(sp.CalledProcessError):
                render.render("L08", self.movie, 223969, None)
            self.assertEqual(node.call_args.args[0][-3:], ["@223969", "-", "1"])
            node.return_value.__enter__.return_value.stdout.close.assert_called_once()
        self.assertEqual(list(self.work.iterdir()), [])

    def test_text_tracks(self):
        info = {"frames": 12, "subtitlePairs": 2}
        path = self.work / "input.srt"
        path.write_text(SRT, encoding="utf-8-sig")
        pair, zh, en = delivery.text_tracks(info, path)
        self.assertEqual(pair, SRT)
        self.assertEqual(zh, SRT.replace("\na\n", "\n").replace("\nb\n", "\n"))
        self.assertEqual(en, SRT.replace("\nα\n", "\n").replace("\nβ\n", "\n"))
        for bad in (SRT.replace(",117", ",050"), SRT.replace(",083", ",084"),
                    SRT.replace(",200", ",217"), SRT.split("\n\n")[0]):
            path.write_text(bad, encoding="utf8")
            with self.assertRaises(ValueError):
                delivery.text_tracks(info, path)

    @unittest.skipUnless(shutil.which("node"), "Node.js is optional for the Python tests")
    def test_frame_cli(self):
        for token, frame in CLOCK.items():
            result = self.cli("node", HERE / "frame.cjs", "L08", token, "--where")
            self.assertEqual(json.loads(result)["frame"], frame)
        for args in [("@223970", "--where"), ("@0", "--where", "2"), ("@0", "-", "+1")]:
            self.cli("node", HERE / "frame.cjs", "L08", *args, ok=False)

    @unittest.skipUnless(shutil.which("node"), "Node.js is optional for the Python tests")
    def test_cross_act_dispatch(self):
        # Keep the real CLI, child processes and L08 clock. Emit frame addresses
        # in place of RGBA so this regression test never needs Skia or MathJax.
        for name in ("frame.cjs", "core/clock.cjs", "L08/lecture.json", "L08/mix.json",
                     "L08/board.tsv", "L08/timeline.json"):
            dst = self.work / name
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(HERE / name, dst)
        (self.work / "core/draw.cjs").write_text(
            "exports.renderer = async (q,a) => f => ({data: () => Buffer.from(a+'@'+f+' '), "
            "toBuffer: () => Buffer.from(a)})\n",
            encoding="utf8",
        )
        cmd = ["node", "frame.cjs", "L08", "@189273"]
        self.assertEqual(self.cli(*cmd, "-", "3"), b"g@189273 h@189274 h@189275 ")
        protected = self.work / "existing.png"
        protected.write_bytes(b"keep")
        self.cli(*cmd, protected, ok=False)
        self.assertEqual(protected.read_bytes(), b"keep")
        # Use --where for malformed timelines so even a regression cannot
        # recursively delegate the same overlapping frame to another process.
        path = self.work / "L08/timeline.json"
        timeline = json.loads(path.read_text(encoding="utf8"))
        for start in (189273, 189275, 189274.5):
            timeline["sections"]["h"][0] = start
            path.write_text(json.dumps(timeline), encoding="utf8")
            self.cli(*cmd, "--where", ok=False)

    @unittest.skipUnless(shutil.which("ffmpeg") and shutil.which("ffprobe"), "FFmpeg is optional")
    def test_mux_roundtrip(self):
        ff = ["ffmpeg", "-v", "error", "-n", "-nostdin", "-threads", "1", "-filter_threads", "1"]
        if b"libx264 " not in self.cli(*ff, "-encoders"):
            self.skipTest("libx264 unavailable")
        video, audio = self.work / "board.mp4", self.work / "pair.m4a"
        self.cli(*ff, "-f", "lavfi", "-i", "color=black:s=1920x1080:r=60", "-frames:v", "12",
                 "-c:v", "libx264", "-preset", "ultrafast", "-threads", "1",
                 "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709",
                 "-color_trc", "bt709", "-video_track_timescale", "60000", "-movie_timescale", "60000",
                 "-metadata", "title=private-global", "-metadata:s:v:0", "handler_name=private-stream", video)
        self.cli(*ff, "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", "0.2",
                 "-map", "0:a", "-map", "0:a", "-metadata:s:a:0", "handler_name=" + delivery.SCORE[0],
                 "-metadata:s:a:1", "handler_name=" + delivery.SCORE[1], "-metadata:s:a", "language=eng",
                 "-disposition:a:0", "default", "-disposition:a:1", "0", "-c:a", "aac",
                 "-threads", "1", "-movie_timescale", "240000", audio)
        info = {"frames": 12, "movieTitle": "Test", "source": "test", "subtitlePairs": 2,
                "chapters": [[0, "A = #;"], [5, "B"]]}
        path = self.work / "input.srt"
        path.write_text(SRT, encoding="utf8")
        tracks = delivery.text_tracks(info, path)
        delivery.pack(self.movie, info, video, audio, tracks)
        meta = media.probe(self.movie)
        self.assertNotIn("private-", json.dumps(meta))
        self.assertEqual(len(media.streams(meta, "subtitle")), 3)
        self.assertEqual(meta["chapters"][1]["start"], 20000)
        self.assertEqual([s["duration_ts"] for s in media.streams(meta, "audio")], [9600, 9600])
        with self.assertRaises(ValueError):
            delivery.check(self.movie, info, [])
        before = set(self.work.iterdir())
        with (
            patch.object(delivery, "hashes", side_effect=[["changed"], ["original"]]),
            self.assertRaises(ValueError),
        ):
            delivery.pack(self.work / "bad.mp4", info, video, audio, [])
        self.assertEqual(set(self.work.iterdir()), before)
        # A destination may appear after the initial no-clobber check.
        reserved = self.work / "concurrent.mp4"

        def racing_hash(*_):
            reserved.write_bytes(b"occupied")
            return ["same"]

        with patch.object(delivery, "hashes", racing_hash), self.assertRaises(FileExistsError):
            delivery.pack(reserved, info, video, audio, [])
        self.assertEqual(reserved.read_bytes(), b"occupied")
        self.assertEqual(set(self.work.iterdir()), before | {reserved})
        media.streams(meta, "audio")[1]["duration_ts"] -= 1
        with self.assertRaises(ValueError):
            delivery.audio(meta, 12)
        media.streams(meta, "video")[0]["duration_ts"] -= 1
        with self.assertRaises(ValueError):
            media.picture(meta, 12)


if __name__ == "__main__":
    unittest.main()
