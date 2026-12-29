# Studio

Studio draws mathematical animations at 1920×1080 and 60 fps. The [MIT 6.041 reading edition](../mit6041/README.en.md) uses the shared drawing code directly. The [project CLI](bin/studio) also supports projects with their own manifests. Check which timeline a project uses before running a command.

## Draw from a real lecture

Run these commands from the repository root with Node.js 22 and npm. They use checked-in source and fonts. No classroom recording, music, model or cloud account is required.

```sh
npm ci --prefix studio --no-audit --no-fund
mkdir -p local/stills
node mit6041/frame.cjs L09 1799 local/stills/throws.png
node mit6041/frame.cjs L09 1881 local/stills/simulation.png
node mit6041/frame.cjs L10 350 local/stills/posteriors.png
```

The first two frames show eight real throws and the later simulation. Follow [the throw record](../mit6041/L09/throws.csv) and [drawing code](../mit6041/L09/part34.ts) to see how the hit count changes. For the third frame, compare the [board map](../mit6041/L10/map.json), [chalk animation](../mit6041/L10/chalk.cjs) and [frame renderer](../mit6041/frame.cjs). The time argument is in seconds from the start of the viewing copy.

For a new course, start with [the source](EDITORIAL.md) and [the recording](READING.md). The [first-clip guide](../docs/new-course-quickstart.md) walks through a real derivation. The CLI's `web-import` route adds gaps and would break the alignment of a continuous lecture.

## Where to work

| Task | Files |
| --- | --- |
| Typeset a formula or change a glyph | [Drawing](core/draw.ts) · [TeX](core/tex.ts) · [fonts](assets/fonts/) |
| Move an object across a derivation | [Visual guide](VISUAL_CONSTITUTION.md) · [3D surface](patterns/01_3d_surface.ts) · [formula transitions](patterns/04_phase_swap_derivation.ts) |
| Map speech and writing to frames | [L11 timeline](../mit6041/L11/timeline.json) · [L11 scene](../mit6041/L11/part12.ts) |
| Check music and credits | [Playback and review](READING.md) · [music use](MUSIC.md) · [L11 mix notes](../mit6041/L11/mix.json) |
| Maintain Studio | [Local instructions](AGENTS.md) · [checks](checks/) · [regression tests](tests/) · [benchmarks](benchmarks/) |

## Regression checks

From the repository root, after installing the Node dependencies above, use Python 3 with NumPy and have FFmpeg, ffprobe and fontconfig on the path.

```sh
python3 -m unittest discover -s studio/tests -v
(cd studio && npx tsc --noEmit)
node mit6041/check.cjs
```

The MIT check validates lecture metadata and renders sample frames across all 25 lectures. Watch transitions in the encoded film and listen to both tracks before accepting an edit.

## Existing CLI projects

Run these commands in `studio/` only for a project under `projects/<slug>/` with its own intake, acts and audio. Set `slug` to the actual project ID. Keep recordings and intermediate media local.

```sh
./bin/studio check "$slug"
./bin/studio preview "$slug"
```

Inspect all previews. Complete the [independent review](AGENTS.md) and record a real approval using `signoff --record` with the reviewer's session ID and notes. Then verify it against the current files.

```sh
./bin/studio signoff "$slug"
./bin/studio render "$slug" --workers 1
./bin/studio qa "$slug"
```

See the [review checks](checks/check_review_signoff.py) and [CI workflow](../.github/workflows/studio-strict-gates.yml). The [synthetic benchmark](benchmarks/eigenvalues-geometry/) and [earlier production guides](../docs/README.md) are for testing and reproducing existing work.
