# Visual guide

Use [the reading edition](READING.md) for recorded courses. This guide connects it to the renderer. The source determines what appears and when.

## Keep the mathematics visible

- Use pure black and bright, solid colours from the [palette](core/palette.ts). Bind each colour to a mathematical role across a picture and its equations. Keep fills readable as the viewpoint changes. Avoid glow, decorative particles and stacked translucent overlays.
- Put the object first. A probability mass can move, a plane can cut a surface, a sample count can change. Move the camera to reveal a relation, then let it settle. A derivation can occupy the canvas on its own. Omit routine headings, boxes around formulas, stock icons and repeated scene labels.
- Use Latin Modern Roman for English and properly typeset mathematics. Reserve handwriting for occasional emphasis. Draw letters, symbols and geometry progressively with Write or path strokes. When an opening has both text and a figure, let the figure develop with the text.
- Match the pen when the lecturer writes. Reuse the previous line, colour and position. Move the shared terms first, then introduce the changed terms. Use the [phase transition example](patterns/04_phase_swap_derivation.ts) when two different expressions need the same space. Never let both become legible on top of each other.
- Anchor changes to observed words or board frames. Preserve the lecturer's pause for a question or calculation. Do not add a timer, question ring, extra pause or artificial camera drift.

## Check the rendered picture

Keep the clean mathematical canvas in English. Reserve the bottom band (`y = 890..1080` in the Studio layout) for subtitles added separately. Check the Chinese-over-English viewing copy at full resolution and phone width, including tall fractions, subscripts and line breaks.

Inspect the start, middle and end of transitions, at normal speed and frame by frame. Look for clipped labels, colliding strokes, early answers, broken serifs, unintended cuts and shimmer in a settled shot. Check [the actual runtime tests](checks/check_runtime.mjs) for measured limits. Sampling alone can miss a collision between checks.

## Compatibility

[CLI projects](README.md) keep their existing static, word-timing, subtitle, preview and independent review checks. [Benchmark fixtures](benchmarks/) may explicitly test `g.paper`, a masked timer region or synthetic speech timing. Preserve those fixtures when testing the engine. New classroom scenes follow the recording and its board work.
