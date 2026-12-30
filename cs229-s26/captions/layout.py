"""Typeset checked bilingual cues as private 1920 x 180 strips."""

import math
import os
import re
import subprocess as sp
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
PREAMBLE = r"""\RequirePackage{fix-cm}
\documentclass{article}
\usepackage[paperwidth=1920bp,paperheight=160bp,margin=0pt,noheadfoot]{geometry}
\usepackage{xeCJK,amsmath,amssymb}
\setmainfont{Arial}
\setCJKmainfont{Noto Sans CJK SC}[BoldFont={Noto Sans CJK SC Bold}]
\pagestyle{empty}
\newcommand{\linebox}[2]{\setbox0=\hbox{#2}\typeout{SUBTITLE #1: \the\wd0}\null\nointerlineskip\vbox to 0pt{\kern 82bp\hbox to \textwidth{\hss\smash{\box0}\hss}\vss}\newpage}
\begin{document}"""

# Inline math only. No user-defined control sequences, comments, file names,
# TeX ^^ character escapes, active characters or cross-formula grouping.
COMMANDS = {
    "%", ",", "Delta", "Gamma", "Lambda", "Omega", "Phi", "Sigma", "Vert", "alpha",
    "approx", "arg", "bar", "beta", "cap", "cdot", "cdots", "cup", "delta", "dfrac",
    "ell", "epsilon", "eta", "exp", "frac", "gamma", "ge", "geq", "hat", "in",
    "infty", "int", "kappa", "lVert", "lambda", "ldots", "le", "leftarrow", "leq", "log",
    "mathbb", "mathcal", "mathrm", "max", "mid", "min", "mu", "nabla", "ne", "neq",
    "nu", "omega", "partial", "phi", "pi", "pm", "prime", "prod", "rVert", "rho",
    "rightarrow", "rm", "sigma", "sim", "sqrt", "star", "sum", "tau", "tfrac", "theta",
    "tilde", "times", "to", "top", "varepsilon", "varphi", "xi", "{", "}",
}
TOKEN = re.compile(r"\\([A-Za-z]+|.)|[a-zA-Z0-9 ()*+',./:;<=>\[\]_^{}|-]")
ESCAPE = str.maketrans({c: "\\" + c for c in "%&#_"})


def formula(s):
    if not s.strip() or "^^" in s:
        raise ValueError("empty or invalid inline math")
    pos = depth = 0
    while pos < len(s):
        match = TOKEN.match(s, pos)
        if not match or (match[1] and match[1] not in COMMANDS):
            raise ValueError("unsupported math character or command")
        pos = match.end()
        depth += (match[0] == "{") - (match[0] == "}")
        if not 0 <= depth <= 12:
            raise ValueError("invalid math grouping")
    if depth:
        raise ValueError("unclosed math group")
    return "$" + s.replace(r"\dfrac", r"\tfrac").replace(r"\frac", r"\tfrac") + "$"


def literal(s):
    if re.search(r"[$\\{}^~]", s):
        raise ValueError("use plain text outside Chinese inline math")
    return s.translate(ESCAPE)


# Literal Unicode in searchable SRTs may include glyphs absent from Arial.
# Preserve explicit symbols and scripts. Never guess where a radical or
# quotient ends from the surrounding words.
GLYPH = {
    "Λ": r"\Lambda", "Σ": r"\Sigma", "Ω": r"\Omega", "α": r"\alpha", "β": r"\beta",
    "γ": r"\gamma", "ε": r"\varepsilon", "η": r"\eta", "θ": r"\theta", "κ": r"\kappa",
    "λ": r"\lambda", "μ": r"\mu", "π": r"\pi", "ρ": r"\rho", "σ": r"\sigma",
    "τ": r"\tau", "ω": r"\omega", "φ": r"\phi", "ϵ": r"\epsilon", "ℝ": r"\mathbb{R}",
    "∇": r"\nabla", "∈": r"\in", "∼": r"\sim", "⋯": r"\cdots", "‖": r"\Vert",
    "𝒳": r"\mathcal{X}", "𝒴": r"\mathcal{Y}",
}
ACCENT = {"\u0302": r"\hat", "\u0303": r"\tilde", "\u0304": r"\bar"}
SUB = "₀₁₂₃₄₅₆₇₈₉₍₎₋₊ᵢⱼₙₘₖₛₜₐₕ"
SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹⁽⁾⁻⁺ᵀⁿⁱʲᵗᵈˢ"
SCRIPT = str.maketrans(SUB + SUP, "0123456789()-+ijnmkstah0123456789()-+Tnijtds")
SYMBOL = re.compile(
    rf"([{''.join(GLYPH)}]|(?:[A-Za-z]|[0-9]+)(?=[{''.join(ACCENT)}{SUB}{SUP}]))"
    rf"([{''.join(ACCENT)}]?)|([{SUB}]+)|([{SUP}]+)"
)


def symbol(match):
    base, accent, sub, sup = match.groups()
    if sub or sup:
        tex = ("_" if sub else "^") + "{" + (sub or sup).translate(SCRIPT) + "}"
    else:
        tex = GLYPH.get(base, base)
        if accent:
            tex = ACCENT[accent] + "{" + tex + "}"
    return "$" + tex + "$"


def chinese(s):
    if "$" not in s:
        s = SYMBOL.sub(symbol, s.replace("\u202f", " ")).replace("$$", "")
    if s.count("$") % 2:
        raise ValueError("unpaired $ in Chinese line")
    pieces = []
    for i, part in enumerate(s.strip().strip("。，").split("$")):
        if i % 2:
            pieces.append(formula(part))
            continue
        text = re.sub("[，。：]", "　", literal(part)).replace("Δ", r"$\Delta$").replace("−", "-")
        text = re.sub(r"(?<![a-zA-Z])([a-zA-Z])(?![a-zA-Z])", r"$\1$", text)
        text = re.sub(r"(?<![A-Za-z0-9])(-?\d+(?:\.\d+)?)(?![A-Za-z0-9])", r"$\1$", text)
        pieces.append(text)
    return "".join(pieces).replace("$$", r"\,")


def pair(en, zh):
    for text in (en, zh):
        if not isinstance(text, str) or not text.strip() or len(text) > 512:
            raise ValueError("expected two nonempty lines of at most 512 characters each")
        if not text.replace("　", " ").replace("\u202f", " ").replace("\xa0", " ").isprintable():
            raise ValueError("control or hidden character")
    return chinese(zh), literal(en)


def typeset(rows, directory):
    # Fit each line independently, retaining a minimum size for phone playback.
    sizes = {key: 54 if key[0] == "Z" else 39 for key in rows}
    for _ in range(3):
        tex = [PREAMBLE]
        for key, text in rows.items():
            zh = key[0] == "Z"
            style = r"\bfseries\boldmath" if zh else r"\selectfont"
            tex.append(
                rf"\linebox{{{key}}}{{\fontsize{{{sizes[key]}bp}}{{{65 if zh else 46}bp}}{style} {text}}}"
            )
        tex.append(r"\end{document}")
        (directory / "type.tex").write_text("\n".join(tex), encoding="utf-8")
        job = sp.run(
            ["xelatex", "-no-shell-escape", "-interaction=nonstopmode", "-halt-on-error", "type.tex"],
            check=False, env=dict(os.environ, openin_any="p", openout_any="p"),
            cwd=directory, stdout=sp.PIPE, stderr=sp.STDOUT, timeout=60,
        )
        if job.returncode:
            raise ValueError("XeLaTeX failed. Check font names, packages and inline math.")
        log = (directory / "type.log").read_text(encoding="utf-8", errors="replace")
        if "Missing character" in log:
            raise ValueError("missing glyph. Check fonts or use supported inline math.")
        widths = {key: float(w) / 1.00375 for key, w in re.findall(r"SUBTITLE ([ZE]\d+): ([\d.]+)pt", log)}
        if widths.keys() != rows.keys():
            raise ValueError("incomplete TeX measurements")
        if max(widths.values()) < 1744:
            return
        for key, width in widths.items():
            if width >= 1744:
                sizes[key] = math.floor(1735 * sizes[key] / width)
                if sizes[key] < (48 if key[0] == "Z" else 35):
                    raise ValueError(f"split long line {key} at a spoken boundary")
    raise ValueError("text still too wide after resizing")


def cards(cues, work):
    for offset in range(0, len(cues), 36):
        batch = cues[offset:offset + 36]
        rows = {}
        for j, (_, _, en, zh) in enumerate(batch, offset + 1):
            rows[f"Z{j}"], rows[f"E{j}"] = pair(en, zh)
        with tempfile.TemporaryDirectory(dir=work) as name:
            d = Path(name)
            try:
                typeset(rows, d)
                sp.run(["pdftocairo", "-png", "-r", "144", "-transp", "type.pdf", "line"],
                       cwd=d, check=True, timeout=120)
                sp.run(["node", HERE / "place.cjs", str(len(batch))], cwd=d, check=True, timeout=120)
            except (ValueError, sp.SubprocessError) as exc:
                raise ValueError(f"clip cues {offset + 1}–{offset + len(batch)}: {exc}") from exc
            if offset == 0:
                (d / "blank.png").rename(work / "blank.png")
            for i in range(len(batch)):
                (d / f"card{i}.png").rename(work / f"card{offset + i}.png")
