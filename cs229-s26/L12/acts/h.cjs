'use strict'
const {
  c,
  T,
  W,
  Y,
  B,
  C,
  G,
  L,
  O,
  M,
  R,
  K,
  P,
  mix,
  E,
  win,
  pulse,
  scope,
  line,
  arrow,
  brace,
  disk,
  stroke,
  label,
  init: load,
  put,
  row,
  item,
  render,
  eq,
  move,
  bounds,
  under,
  mark,
  per,
  note,
  frame,
  axes,
  bezier,
  transit,
  sequence,
  follow,
  box,
  loop,
  curve,
  tip,
  model,
  fan,
  data,
  pre,
  task
} = require('./transfer.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
async function init() {
  await load({
    nt5: [T`5,\ldots,10`, W],
    thnew: [T`\theta^\prime`, Y, -0.08],
    qmark: ['?', W]
  })
}
function summary(t) {
  const d = E(t, 2585.61, 2590.33),
    v = E(t, 2603.61, 2606.52)
  const x = 960 - 513 * d
  scope(1 - E(t, 2585.61, 2587.49), () => {
    label('Pretraining', 441, 175, 65, C)
    eq(data, 434, 451, 54, 1, -2, -1, 1, 514)
    bezier(725, 451, 789, 451, 1, M)
    label('Foundation model', 960, 732, 57, Y)
    fan(1122, 454, 537, 221, 1, 19)
    note('Next-word prediction', 436, 694, 48, C, t, 2579.46, 2582.33)
  })
  model(x, 454, 1.14)
  label('Adaptation', 1517 - 184 * d, 175, 65, G, 1 - v)
  under({ x: 1517, y: 175, w: 293, h: 58 }, t, 2566.41, 2571.63, G)
  under({ x: 441, y: 175, w: 310, h: 58 }, t, 2572.74, 2576.7, C)
  follow(t, [623, 414], [1044, 369], 2590.29, 2592.7, C, 34)
  note('Data', 1345, 369, 67, C, t, 2592.78, 2594.31)
  note('How much?', 1148, 523, 49, W, t, 2594.02, 2596.34)
  note('What type?', 1541, 523, 49, W, t, 2597.28, 2599.16)
  scope(1 - v, () => {
    follow(t, [623, 508], [1044, 691], 2599.46, 2602.68, L, -42)
    note('Method', 1347, 691, 67, L, t, 2600.82, 2603.34)
  })
}
function labeled(t) {
  const p = E(t, 2608.72, 2610.97)
  if (t < 2610.97) scope(1 - p, () => summary(t))
  note(
    '2021–2022',
    960,
    258 - 77 * E(t, 2614.08, 2618.01),
    70,
    W,
    t,
    2608.77,
    2611.31,
    1 - E(t, 2645.22, 2648.63)
  )
  const up = E(t, 2646.81, 2650.28),
    y = 436 - 191 * up
  note('Labeled downstream dataset', 960, y, 69, C, t, 2616.16, 2623.34, 1 - E(t, 2623.53, 2624.86))
  const pairs = sequence(task, 960, y, 75 - 5 * up, t, [
    2624.16,
    2624.79,
    [2625.25, 2628.1],
    2628.03,
    [2628.3, 2630.84],
    2631.03,
    2631.25,
    2632.7,
    2633.43,
    2634.03,
    [2634.28, 2636.93],
    2637.11,
    [2637.28, 2640.03],
    2640.11,
    2640.34
  ])
  under(pairs[4], t, 2644.39, 2645.62, G)
  under(pairs[2], t, 2645.61, 2646.83, C)
  const r = row('nt eq nt5', 960, 574 - 91 * up, 79)
  item(r[0], t, 2649.46, 2650.92)
  render(r.slice(1), t, 2652.32, 2656.57)
  note('Few-shot', 960, 683, 76, G, t, 2657.21, 2660.56)
}
function shots(t) {
  const h = E(t, 2662.1, 2665.88),
    j = E(t, 2674.91, 2679.38),
    k = E(t, 2695.7, 2697.63)
  const x = 960 - 452 * h,
    y = 483 - 314 * j
  const old = 1 - E(t, 2674.91, 2676.87),
    xr = 1412 - 452 * j
  const u = row(task, x, 245, 70 - 31 * h, 1700 - 901 * h)
  render(u, 1, -1, 0, old)
  eq('nt eq nt5', x, 483 - 199 * k, 79 - 13 * h, 1, -2, -1, old)
  label('Few-shot', x, 683, 76 - 10 * h, G, old)
  const dir = E(t, 2666.38, 2669.42)
  line(960, 152, 960, 152 + 558 * dir, M, 3.3, dir * old)
  note('GPT-3', 1412, 245, 75, W, t, 2663.78, 2665.93, old)
  eq('nt eq zero', xr, y, 66 + 13 * j, t, 2669.68, 2671.85, t < 2695.7 ? 1 : 0)
  note('Zero-shot', xr, 683 - 365 * j, 66 + 10 * j, Y, t, 2670.06, 2672.23, 1 - k)
  note('“This is my task. Please solve it.”', 960, 614, 65, W, t, 2688.08, 2690.35, 1 - k)
}
function example(t) {
  const s = E(t, 2702.29, 2704.84),
    end = E(t, 2732.63, 2735.17)
  let x = 960 - 561 * s
  const a = row('nt eq zero', 960, 169, 79),
    b = row('nt eq nt5', x, 293 + 9 * end, 71)
  scope(1 - end, () => {
    const h = E(t, 2695.71, 2699.42)
    move(a[0], b[0], h)
    move(a[1], b[1], h)
    item(a[2], 1, -1, 0, 1 - E(h, 0, 0.37))
    item(b[2], t, 2699.31, 2700.88)
  })
  note('Few-shot', x, 501, 77, G, t, 2698.73, 2702.11, 1 - E(end, 0, 0.55))
  const v = E(t, 2719.04, 2723.12)
  note('Sentiment classification', 1452, 449, 60, W, t, 2706.81, 2709.76)
  model(944, 450, 1.03, E(t, 2704.24, 2707.73), v > 0.48 && end < 0.53 ? P : Y)
  follow(t, [1102, 450], [1138, 450], 2724.61, 2727.36, G)
  const pts = row('left ti sep yi right', 394, 689, 63)
  render(pts, t, 2710.32, 2713.76, 1 - end)
  scope(1 - end, () => {
    follow(t, [588, 687], [790, 521], 2714.83, 2717.32, G, 78)
    follow(t, [588, 687], [790, 521], 2719.23, 2722.56, Y, 78)
    note('Fine-tune', 941, 725, 55, P, t, 2715.12, 2717.48)
  })
  eq('nt eq zero', 399, 298, 73, t, 2734.84, 2736.91)
  note('Zero-shot', 399, 501, 77, Y, t, 2735.17, 2737.76)
}
function update(t) {
  const v = E(t, 2740.19, 2744.74),
    a = E(t, 2759.08, 2763.29),
    m = E(t, 2774.7, 2779.13)
  if (t < 2744.74) scope(1 - v, () => example(t))
  scope(v, () => model(944 + 16 * m, 450, 1.03 - 0.12 * m, 1, Y))
  scope(1 - m, () => {
    put('theta', 944, 721, 82, t, 2745.33, 2747.14)
    const d = E(t, 2749.02, 2753.25)
    put('qmark', 1057, 718, 70, t, 2747.22, 2748.52, 1 - d)
    follow(t, [772, 379], [541, 258], 2750.09, 2752.79, P, -66)
    eq('theta to thnew', 386, 258, 71, t, 2752.22, 2756.28)
    note('Parameter update', 386, 438, 51, P, t, 2755.24, 2757.9)
    follow(t, [1110, 379], [1313, 258], 2759.09, 2762.39, Y, 66)
    eq('theta to theta', 1473, 258, 71, t, 2760.61, 2763.51)
    note('Prompt', 1473, 438, 54, Y, t, 2763.69, 2766.81)
  })
}
function average(t) {
  const v = E(t, 2779.26, 2782.37)
  scope(1 - v, () => update(t))
  eq(data, 960, 199, 74, t, 2779.04, 2784.35)
  const r = sequence(pre, 960, 508, 79, t, [
    2807.72,
    2809.04,
    2809.54,
    2810.06,
    2810.5,
    [2799.05, 2800.51],
    [2797.12, 2799.31],
    [2787.24, 2790.88],
    2791.12,
    [2792.09, 2794.71],
    2794.91,
    [2795.01, 2795.99],
    2796.11
  ])
  under(r[9], t, 2801.02, 2804.75, C)
  mark({ x: r[6].x, y: r[6].y - r[6].h / 2 + 15, w: r[6].w * 0.48, h: 32 }, t, 2805.27, 2807.92, C, 6)
  eq('nt tiny n', 960, 740, 70, t, 2804.84, 2807.79)
  under(r[7], t, 2811.54, 2815.63, Y)
}
function draw(t) {
  if (t < 2604.43) summary(t)
  else if (t < 2662.1) labeled(t)
  else if (t < 2695.7) shots(t)
  else if (t < 2700.95) {
    shots(t)
    example(t)
  } else if (t < 2740.19) example(t)
  else if (t < 2777.23) update(t)
  else average(t)
}
module.exports = { init, draw }
