"""Render two short L16 examples with the production subtitle layout.

Only typeset locally reviewed markup. XeLaTeX runs without shell escape.
The line metadata uses original recording frames, not player frames.
"""

import argparse
import json
import math
import os
import re
import subprocess as sp
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent


def mathify(s):
    if s.count("$") % 2:
        raise ValueError(s)
    pieces = []
    for k, t in enumerate(s.strip().strip("。，").split("$")):
        if k % 2:
            pieces.append(
                "$" + t.replace(r"\dfrac", r"\tfrac").replace(r"\frac", r"\tfrac") + "$"
            )
        else:
            p = (
                t.replace("&", r"\&")
                .replace("#", r"\#")
                .replace("%", r"\%")
                .replace("，", "　")
                .replace("。", "　")
                .replace("：", "　")
                .replace("Δ", r"$\Delta$")
                .replace("−", "-")
            )
            p = re.sub(r"(?<![a-zA-Z])([a-zA-Z])(?![a-zA-Z])", r"$\1$", p)
            p = re.sub(r"(?<![A-Za-z0-9])(-?\d+(?:\.\d+)?)(?![A-Za-z0-9])", r"$\1$", p)
            pieces.append(p)
    return "".join(pieces).replace("$$", r"\,")


def typeset(pages):
    preamble = [
        r"""\RequirePackage{fix-cm}
 \documentclass{article}
 \usepackage[paperwidth=1920bp,paperheight=160bp,margin=0pt,noheadfoot]{geometry}
 \usepackage{xeCJK,amsmath,amssymb}
 \setmainfont{Arial}
 \setCJKmainfont{Noto Sans CJK SC}[BoldFont={Noto Sans CJK SC Bold}]
 \pagestyle{empty}
 \newcommand{\linebox}[2]{\setbox0=\hbox{#2}\typeout{SUBTITLE #1: \the\wd0}\null\nointerlineskip\vbox to 0pt{\kern 82bp\hbox to \textwidth{\hss\smash{\box0}\hss}\vss}\newpage}
 \begin{document}"""
    ]
    sizes = {(k, j): 54 if k == "Z" else 39 for j in range(len(pages)) for k in "ZE"}
    for step in range(3):
        tex = list(preamble)
        for j, (a, b, e, z, *_) in enumerate(pages):
            assert not re.search(r"[$\\{}%&#_~^=≤≥]", e), (j, e)
            for k, h, phrase in [("Z", 65, mathify(z)), ("E", 46, e)]:
                n = sizes[k, j]
                style = r"\bfseries\boldmath" if k == "Z" else r"\selectfont"
                tex.append(
                    rf"\linebox{{{k}{j}}}{{\fontsize{{{n}bp}}{{{h}bp}}{style} {phrase}}}"
                )
        tex.append(r"\end{document}")
        Path("type.tex").write_text("\n".join(tex))
        r = sp.run(
            [
                "xelatex",
                "-no-shell-escape",
                "-interaction=nonstopmode",
                "-halt-on-error",
                "type.tex",
            ],
            check=False,
            capture_output=True,
            text=True,
        )
        if r.returncode:
            print(r.stdout[-1400:])
            raise SystemExit(1)
        missing = [
            l
            for l in Path("type.log").read_text().splitlines()
            if "Missing character" in l
        ]
        assert not missing, missing[:10]
        widths = [
            (float(w) / 1.00375, k, int(j))
            for k, j, w in re.findall(r"SUBTITLE ([ZE])(\d+): ([\d.]+)pt", r.stdout)
        ]
        assert len(widths) == len(pages) * 2
        if max(widths)[0] < 1744:
            break
        for w, k, j in widths:
            if w >= 1744:
                size = math.floor(1735 * sizes[k, j] / w)
                print("width", round(w), k, j, "size", size, pages[j])
                if size < (35 if k == "E" else 48):
                    raise ValueError("split this cue")
                sizes[k, j] = size
    else:
        raise ValueError("lines still too wide")
    print(
        "pages",
        len(pages),
        "widest",
        max(widths),
        "max fonts",
        max(sizes.values()),
        "resized",
        sum(sizes[k, j] != (54 if k == "Z" else 39) for k, j in sizes),
    )


def render(pages, directory):
    directory = Path(directory).absolute()
    directory.mkdir(mode=0o700, parents=True, exist_ok=False)
    with tempfile.TemporaryDirectory(dir=directory) as scratch:
        cwd = Path.cwd()
        try:
            os.chdir(scratch)
            Path("pages.json").write_text(
                json.dumps(pages, ensure_ascii=False), encoding="utf-8"
            )
            typeset(pages)
            for start in range(0, len(pages), 36):
                stop = min(len(pages), start + 36)
                sp.run(
                    [
                        "pdftocairo",
                        "-png",
                        "-r",
                        "144",
                        "-transp",
                        "-f",
                        str(start * 2 + 1),
                        "-l",
                        str(stop * 2),
                        "type.pdf",
                        "line",
                    ],
                    check=True,
                )
                for item in Path().glob("line-*.png"):
                    item.rename(
                        "line-"
                        + str(int(item.stem[5:])).zfill(len(str(len(pages) * 2)))
                        + ".png"
                    )
                sp.run(
                    [
                        "node",
                        "--max-old-space-size=384",
                        HERE / "place.cjs",
                        str(start),
                    ],
                    check=True,
                )
                for item in Path().glob("line-*.png"):
                    item.unlink()
            for name in [
                "blank.png",
                "pages.json",
                *[f"card{i}.png" for i in range(len(pages))],
            ]:
                Path(name).rename(directory / name)
        finally:
            os.chdir(cwd)


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument(
        "directory",
        type=Path,
        help="new directory for PNG strips and source frame ranges",
    )
    args = cli.parse_args()
    os.umask(0o077)
    info = json.loads(
        (HERE.parent / "L16" / "lecture.json").read_text(encoding="utf-8")
    )
    lines = [
        (5007.57, 5009.31, "Each term is b n times x n,", "每一项都是 $b_n$ 乘 $x_n$"),
        (5020.35, 5021.48, "You have two fives.", "您写了两个五"),
    ]
    pages = [
        (round(a * info["fps"]), round(b * info["fps"]), en, zh)
        for a, b, en, zh in lines
    ]
    render(pages, args.directory)
    for i, (a, b, _, _) in enumerate(pages):
        offset = round(info["offset"] * info["fps"])
        print(f"card{i}.png    L16 playback frames [{a - offset}, {b - offset})")
