"""Export three searchable SRTs from local CS229 pages.json, without running TeX."""

import argparse
import os
import re
import tempfile
from collections import deque
from pathlib import Path

from burn import read_cues
from layout import ACCENT, GLYPH, SCRIPT, SUB, SUP, TOKEN

SYMBOLS = {tex: char for char, tex in GLYPH.items()}
SYMBOLS.update({
    r"\delta": "δ", r"\nu": "ν", r"\xi": "ξ", r"\varphi": "ϕ", r"\Delta": "Δ",
    r"\Phi": "Φ", r"\Gamma": "Γ", r"\ell": "ℓ", r"\partial": "∂", r"\times": "×",
    r"\cdot": "·", r"\ldots": "…", r"\infty": "∞", r"\ge": "≥", r"\geq": "≥",
    r"\le": "≤", r"\leq": "≤", r"\ne": "≠", r"\neq": "≠", r"\approx": "≈",
    r"\pm": "±", r"\sum": "∑", r"\prod": "∏", r"\int": "∫", r"\lVert": "‖",
    r"\rVert": "‖", r"\mid": "|", r"\cap": "∩", r"\cup": "∪", r"\to": "→",
    r"\rightarrow": "→", r"\leftarrow": "←", r"\top": "ᵀ", r"\prime": "′", r"\star": "*",
    r"\%": "%", r"\,": "\u202f",
})
MARK = {tex: char for char, tex in ACCENT.items()}
SUBSCRIPT = dict(zip(SUB.translate(SCRIPT), SUB, strict=True))
SUPERSCRIPT = dict(zip(SUP.translate(SCRIPT), SUP, strict=True))
FONTS = {r"\mathbb": {"R": "ℝ", "E": "𝔼"}, r"\mathcal": dict(zip("ANSXY", "𝒜𝒩𝒮𝒳𝒴"))}


def script(sign, text):
    if not text:
        raise ValueError("empty math script")
    if sign == "^" and (text in ("ᵀ", "*", "′") or re.fullmatch(r"\[[^]]+\]", text)):
        return text
    table = SUPERSCRIPT if sign == "^" else SUBSCRIPT
    # Uppercase S has no dedicated Unicode subscript. Compound labels
    # keep their letters between brackets if a faithful script is unavailable.
    if text == "S":
        text = "s"
    compact = sign == "^" or len(text) == 1 or not set(text).intersection("ah")
    if compact and all(c in table for c in text):
        return "".join(table[c] for c in text)
    text = re.sub(r"^([θπ])\[([a-z]+)\]$", r"\1 \2", text)
    return "[" + text.replace("'", "′") + "]"


def expression(raw):
    # Retain the edition's spacing around products, derivatives and ratios.
    raw = raw.replace("^T ", "^T").replace("^{-1} ", "^{-1}").replace(r"\arg\min", "arg min")
    raw = re.sub(r"-(?=\\[dt]?frac)", " - ", raw)
    tokens = deque(m[0] for m in TOKEN.finditer(raw))
    if "".join(tokens) != raw:
        raise ValueError("unsupported math character")

    def argument():
        while tokens and tokens[0] == " ":
            tokens.popleft()
        if not tokens or tokens[0] in ("}", "^", "_"):
            raise ValueError("missing math argument")
        value = atom()
        if not value.strip():
            raise ValueError("empty math argument")
        return value

    def atom():
        token = tokens.popleft()
        if token == "{":
            text = sequence()
            if not tokens or tokens.popleft() != "}":
                raise ValueError("missing closing brace")
            return text
        if token in ("_", "^"):
            return script(token, argument())
        if token in MARK:
            base = argument()
            if len(base) != 1:
                raise ValueError("expected a single accented symbol")
            return (base + MARK[token]).replace("A\u0302", "Â")
        if token in FONTS:
            base = argument()
            if base not in FONTS[token]:
                raise ValueError("unavailable Unicode math alphabet")
            return FONTS[token][base]
        if token in (r"\rm", r"\mathrm"):
            return argument()
        if token in (r"\frac", r"\tfrac", r"\dfrac"):
            num, den = argument(), argument()
            if (num, den) == ("1", "2"):
                return "½"
            return "/".join(f"({v})" if re.search(r"[-+/]", v) else v for v in (num, den))
        if token == r"\sqrt":
            if tokens and tokens[0] == "[":
                raise ValueError("indexed roots require a reviewed plain-text form")
            value = argument()
            # A plain-text radical has no overbar. Delimit products, sums
            # and any root followed immediately by another factor.
            simple = re.fullmatch(rf"[^\W\d_][\u0302-\u0304]?[{SUB}]*|[0-9]+", value)
            adjacent = tokens and tokens[0] not in ("}", " ", "+", "-", "/", r"\,", r"\sqrt")
            return "√" + (value if simple and not adjacent else f"({value})")
        if token in (r"\partial", r"\ge", r"\le", r"\ne") and tokens and tokens[0] == " ":
            tokens.popleft()
        if token in (r"\log", r"\exp", r"\min", r"\max", r"\arg"):
            return token[1:]
        if token.startswith("\\") and token not in SYMBOLS:
            raise ValueError("unsupported SRT math symbol")
        return SYMBOLS.get(token, token)

    def sequence():
        result = ""
        while tokens and tokens[0] != "}":
            token = tokens[0]
            piece = atom()
            if token in (r"\frac", r"\tfrac", r"\dfrac") and result.endswith("log"):
                piece = f"({piece})"
            result += piece
        return result

    result = sequence().replace("-", "−").replace("∇[θ]log", "∇[θ] log")
    if tokens or not result.strip() or re.search(r"[\\{}_$^]", result):
        raise ValueError("incomplete plain-text math")
    return result


def stamp(frame):
    seconds, ms = divmod((frame * 1000 + 30) // 60, 1000)
    minutes, sec = divmod(seconds, 60)
    hours, minute = divmod(minutes, 60)
    if hours > 99:
        raise ValueError("SRT exceeds two-digit hours")
    return f"{hours:02}:{minute:02}:{sec:02},{ms:03}"


def export(source, prefix):
    if source.suffix.lower() != ".json" or not prefix.name:
        raise ValueError("expected pages.json and an output prefix")
    tracks = ("zh-en", "zh", "en")
    files = [prefix.with_name(f"{prefix.name}.{lang}.srt") for lang in tracks]
    if any(os.path.lexists(path) for path in files):
        raise ValueError("output already exists. Choose a new prefix.")
    lines = [[] for _ in tracks]
    for i, (a, b, en, zh) in enumerate(read_cues(source), 1):
        try:
            zh = "".join(expression(part) if k % 2 else part for k, part in enumerate(zh.split("$")))
        except ValueError as exc:
            raise ValueError(f"cue {i}: {exc}") from exc
        for track, text in zip(lines, [zh + "\n" + en, zh, en], strict=True):
            track.append(f"{i}\n{stamp(a)} --> {stamp(b)}\n{text}\n\n")
    if not lines[0]:
        raise ValueError("empty subtitle array")
    with tempfile.TemporaryDirectory(dir=prefix.parent) as name:
        staged = [Path(name) / lang for lang in tracks]
        for temp, track in zip(staged, lines, strict=True):
            temp.write_bytes("".join(track).encode("utf-8"))
        linked = []
        try:
            for temp, path in zip(staged, files, strict=True):
                os.link(temp, path)
                linked.append((temp, path))
        except OSError:
            for temp, path in linked:
                if path.exists() and path.samefile(temp):
                    path.unlink()
            raise
    print(f"{len(lines[0])} pairs", *files)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pages", type=Path)
    parser.add_argument("prefix", type=Path, help="e.g. ../private/L08")
    args = parser.parse_args()
    os.umask(0o077)
    try:
        export(args.pages, args.prefix)
    except (OSError, ValueError, RecursionError) as exc:
        parser.error(str(exc))
