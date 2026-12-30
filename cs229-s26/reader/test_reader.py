"""Offline data and error-path tests. No recordings or subtitle files required."""

import base64
import hashlib
import json
import re
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

if __package__:
    from . import build, l14
else:
    import build
    import l14


def unpack(html):
    payload, = re.findall(r'<script type="application/json" id="catalog">(.*?)</script>', html, re.DOTALL)
    return json.loads(payload)


class ReaderTests(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)

    def test_all_metadata(self):
        lessons = [build.metadata(f"L{i:02}") for i in range(1, 18)]
        self.assertEqual(sum(e["frames"] for e in lessons), 4_450_255)
        self.assertEqual(sum(len(e["chapters"]) for e in lessons), 1000)
        self.assertEqual(sum(e["subtitlePairs"] for e in lessons), 26_338)
        self.assertEqual([e["sourceLecture"] for e in lessons[-3:]], [16, 18, 20])

    def test_round_trip(self):
        for frame in range(60):
            stamp = f"01:02:03,{round(frame * 1000 / 60):03}"
            self.assertEqual(build.frame_at(stamp), 3723 * 60 + frame)
        p = self.root / "pairs.srt"
        cue = "1\n00:00:00,017 --> 00:00:00,983\n甲\nA"
        p.write_bytes(cue.replace("\n", "\r\n").encode("utf-8-sig"))
        self.assertEqual(build.captions(p, 60, 1), [[1, 59, "甲", "A"]])
        with self.assertRaises(ValueError):
            build.captions(p, 60, 2)
        for bad in (
            "", cue[:-1], cue.replace("甲", " "), cue.replace("017", "983"),
            cue.replace("00:00:00", "00:00:60"), cue.replace("00,983", "01,017"),
            cue.replace("017", "982"), cue.replace("017", "018"), cue + "\n\n2" + cue[1:],
        ):
            with self.subTest(length=len(bad)), self.assertRaises(ValueError):
                p.write_text(bad, encoding="utf-8")
                build.captions(p, 60, bad.count("-->"))

    def test_inert_text_and_script_policy(self):
        text = '</script><script>bad()</script> & {{PROGRAM}} 甲\u2028乙'
        html = build.render({"text": text})
        self.assertEqual(unpack(html)["text"], text)
        self.assertNotIn("<script>bad", html)
        program, = re.findall(r"<script>(.*?)</script>", html, re.DOTALL)
        digest = base64.b64encode(hashlib.sha256(program.encode()).digest()).decode()
        self.assertIn(f"script-src 'sha256-{digest}'", html)
        self.assertIn("connect-src 'none'", html)

    def test_private_relative_paths(self):
        folder = self.root / "L17"
        folder.mkdir()
        movie = folder / "movie.mp4"
        movie.touch()
        with patch.object(build, "check_media", return_value=False):
            build.build(self.root)
        page = self.root / "reader.html"
        self.assertEqual(page.stat().st_mode & 0o077, 0)
        html = page.read_text(encoding="utf-8")
        self.assertNotIn(str(self.root), html)
        self.assertNotIn("https://", html)
        row, = unpack(html)["lectures"]
        self.assertEqual(row["film"], "L17/movie.mp4")
        self.assertFalse(any(row[k] for k in ("source", "dry", "soft", "cues", "cover", "score")))
        with self.assertRaises(FileExistsError):
            build.build(self.root)
        self.assertEqual(page.read_text(encoding="utf-8"), html)

    def test_bad_or_existing_input(self):
        result = self.root / "reader.html"
        with self.assertRaises(ValueError):
            build.build(self.root)
        bad = self.root / "bad.mp4"
        bad.write_bytes(b"bad")
        with self.assertRaises(ValueError):
            l14.repair(bad, result)
        self.assertFalse(result.exists())
        result.symlink_to("missing")
        for fn, args in ((build.build, [self.root]), (l14.repair, [bad, result])):
            with self.assertRaises(FileExistsError):
                fn(*args)
        self.assertFalse((self.root / "missing").exists())
        self.assertEqual(bad.read_bytes(), b"bad")

    def test_wrong_clocks(self):
        info = build.metadata("L14")
        stream = {"codec_type": "video", "avg_frame_rate": "60/1", "nb_frames": info["frames"],
                  "start_pts": 0, "time_base": "1/60", "duration_ts": info["frames"]}
        audio = {**stream, "codec_type": "audio", "sample_rate": "48000", "channels": 1}
        path = self.root / "movie.mp4"
        with patch.object(build, "probe", return_value={"streams": [stream, audio]}):
            self.assertFalse(build.check_media(path, info, "movie"))
            for field in ("start_pts", "duration_ts", "nb_frames", "avg_frame_rate"):
                with patch.dict(stream, {field: 1}), self.assertRaises(ValueError):
                    build.check_media(path, info, "movie")
            with patch.dict(audio, {"duration_ts": 1}), self.assertRaises(ValueError):
                build.check_media(path, info, "dry")


if __name__ == "__main__":
    unittest.main()
