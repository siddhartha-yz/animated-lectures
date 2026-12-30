"""Offline acceptance checks. No classroom recordings, models or music required."""

import os
import shutil
import subprocess as sp
import sys
import tempfile
import unittest
from pathlib import Path

import mix
import voice
from audio_io import COURSE, new_file, publish, settings


class OutputSafety(unittest.TestCase):
    def setUp(self):
        self.scratch = tempfile.TemporaryDirectory()
        self.addCleanup(self.scratch.cleanup)
        self.folder = Path(self.scratch.name)

    def test_missing_sources_leave_no_files(self):
        d = self.folder
        with self.assertRaises(FileNotFoundError):
            voice.build("L01", d / "missing.mp4", d / "voice.wav")
        with self.assertRaises(FileNotFoundError):
            mix.build("L01", d / "voice.wav", d, d / "pair.m4a")
        self.assertEqual(list(d.iterdir()), [])

    def test_existing_and_dangling_names(self):
        dst = self.folder / "keep.wav"
        dst.write_bytes(b"keep")
        link = self.folder / "link.wav"
        link.symlink_to("no-file")
        for name in (dst, link):
            with self.assertRaises(ValueError):
                new_file(name, ".wav")
        self.assertEqual(dst.read_bytes(), b"keep")
        self.assertTrue(link.is_symlink())
        if (COURSE.parent / ".git").exists():
            with self.assertRaises(ValueError):
                new_file(COURSE / "in-repository.wav", ".wav")

    def test_output_collision_rolls_back_only_our_links(self):
        d = self.folder
        src, dst, other = d / "temp", d / "final", d / "occupied"
        src.write_bytes(b"private")
        other.write_bytes(b"keep")
        with self.assertRaises(FileExistsError):
            publish([(src, dst), (src, other)])
        self.assertFalse(os.path.lexists(dst))
        self.assertEqual(src.read_bytes(), b"private")
        self.assertEqual(other.read_bytes(), b"keep")

    @unittest.skipUnless(shutil.which("ffmpeg"), "requires FFmpeg")
    def test_failed_decoder_preserves_input_and_cleans_up(self):
        d = self.folder
        src = d / "invalid.mp4"
        src.write_bytes(b"not media")
        result = sp.run(
            [sys.executable, "-B", Path(voice.__file__), "L01", src, d / "out.wav"],
            capture_output=True,
            check=False,
        )
        self.assertNotEqual(result.returncode, 0)
        self.assertIn(b"ffmpeg", result.stderr)
        self.assertEqual(list(d.iterdir()), [src])
        self.assertEqual(src.read_bytes(), b"not media")


class Edition(unittest.TestCase):
    def test_clocks_and_silences(self):
        windows = 0
        for i in range(1, 18):
            key = f"L{i:02d}"
            dry = settings(key, "voice.json")
            plan = settings(key, "mix.json")
            self.assertLessEqual(abs(dry["inputSamples"] - plan["samples"]), 400)
            windows += (plan["samples"] + 959) // 960
            for a, b in plan["gaps"]:
                self.assertEqual(
                    sum(c["start"] <= a < b <= c["end"] for c in plan["cues"]),
                    1,
                    key,
                )
        self.assertEqual(windows, 3_708_551)
