'use strict'
const {
  c,
  K,
  C,
  G,
  O,
  Y,
  W,
  L,
  P,
  M,
  R,
  B,
  scope,
  at,
  view,
  put,
  eq,
  row,
  item,
  move,
  render,
  trace,
  line,
  dot,
  ray,
  dash,
  lerp,
  E,
  mix,
  circ,
  stroke,
  loop,
  bezier,
  book,
  network,
  frame,
  bounds,
  note,
  textFont,
  box,
  under,
  per
} = require('./seq.cjs')
const { init, A, I, fan, scores, dotProduct, queryGroup } = require('./attention.cjs')
const { PI, sin, cos, min, max, abs, exp } = Math
function signature(t) {
  const E0 = E(t, 2643.51, 2648.12)
  const y = 437
  const x = mix(958, 414, E0)
  const width = mix(1511, 614, E0)
  const sharp = E(t, 2607.71, 2610.37)
  const named = E(t, 2609.34, 2615.17)
  const phase = 1 - E(t, 2646.19, 2649.47)
  const trigger = E(t, 2590.29, 2594.13)
  const old = 1 - E(t, 2589.48, 2590.64)
  const a = 1 - E(t, 2607.27, 2609.65)
  A.block(x, y, width, 85, 1, B, 1 - 0.37 * E0)
  put('att', x, y, 48, t, -1, 0, old)
  put('att', x, y, 56, t, 2590.29, 2594.13, a)
  put('singleHead', x, y, 62 - 14 * E0, t, 2609.38, 2615.13)
  const col1 = [-1, 0, 1]
  const xs = col1.map(j => x + j * width * 0.351)
  const rt = 1 - E(t, 2617.98, 2620.46)
  for (let [i, X] of xs.entries()) {
    const u = E(t, 2598.24 + i * 0.47, 2599.36 + i * 0.61)
    const v = E(t, 2603.26 + i * 0.36, 2604.48 + i * 0.51)
    const q = 1 - E(t, 2630.45, 2633.2)
    A.vrow(X, 713, 161, u * rt, L)
    A.vrow(X, 167, 161, v * q, B)
    ray([X, 645], [X, 529], u, L, 4.7, 15)
    ray([X, 347], [X, 234], v, B, 4.7, 15)
  }
  const m = 1 - E(t, 2626.18, 2626.64)
  put('symbol', xs[0], 714, 80, t, 2620.79, 2622.98, m)
  if (t < 2780.93) put('hi1', xs[0], 714, 79 - 12 * E0, t, 2626.43, 2628.19)
  put('dots', x, 714, 70, t, 2628.23, 2629.09)
  put('hiT', xs[2], 714, 79 - 12 * E0, t, 2629.1, 2631.26)
  put('symbolOut', xs[0], 156, 80, t, 2632.26, 2634.36, 1 - E(t, 2636.69, 2637.54))
  put('ho1', xs[0], 156, 79 - 12 * E0, t, 2637.47, 2639.46)
  put('dots', x, 156, 70, t, 2639.53, 2640.93)
  put('hoT', xs[2], 156, 79 - 12 * E0, t, 2641.01, 2643.37)
}
function projection(t) {
  const { u, draw, hl, box } = view(t)
  const in1 = E(t, 2655.84, 2658.82),
    in2 = E(t, 2670.58, 2674.29)
  const r = E(t, 2723.72, 2726.11)
  const sx = 1266
  const y = 182 - 61 * in2
  const start = 1 - E(t, 2655.23, 2657.24)
  put('query', 971, 407, 61, t, 2650.34, 2651.97, start)
  put('key', 1276, 407, 61, t, 2651.93, 2653.24, start)
  put('value', 1581, 407, 61, t, 2653.27, 2655.16, start)
  const X = 1328 - 30 * in2
  const h1x = 1285,
    wx = 1578
  put('hi1', h1x, y, 79, t, 2659.03, 2663.65, 1 - E(r, 0, 0.25))
  put('hit', h1x, y, 79, t, 2724.56, 2726.47)
  put('product', 1419, y, 61, t, 2663.61, 2664.09)
  const weight = put('wQ', wx, y, 78, t, 2664.08, 2666.45)
  const f = 1 - E(t, 2670.34, 2672.19)
  put('parameter', 1557, 388, 52, t, 2667.53, 2669.87, f)
  ray([1557, 345], [wx, 254], E(t, 2666.39, 2667.74), Y, 4, 13, f)
  const a = 1 - E(t, 2680.62, 2683.76)
  if (a > 0) {
    scope(a, () => {
      const left = 1036
      I.square(t, left, 522, 242, 92, 2670.81, 2672.62)
      A.vrow(left, 522, 212, E(t, 2671.39, 2673.4), L)
      I.square(t, 1367, 522, 237, 253, 2673.58, 2675.56)
      for (let j = 0; j < 6; j++)
        A.vrow(1367, 421 + 40 * j, 188, E(t, 2673.72 + j * 0.33, 2674.69 + j * 0.36), C, 5)
      const k = E(t, 2678.28, 2680.93)
      put('eq', 1558, 522, 53, t, 2678.26, 2679.48)
      I.square(t, 1728, 522, 200, 89, 2679.58, 2681.03)
      A.vrow(1728, 522, 175, k, C, 5)
    })
  }
  put('rd1', h1x, 264, 54, t, 2691.03, 2694.86)
  put('rddh', wx, 264, 54, t, 2696.13, 2701.64)
  put('eq', 1121, y, 65, t, 2709.27, 2710.26)
  put('q1', 972, y, 78, t, 2708.26, 2709.54, 1 - E(r, 0, 0.18))
  put('qt', 972, y, 78, t, 2724.33, 2725.94)
  put('rdh', 972, 264, 54, t, 2712.48, 2715.86)
  const q = eq('q1 comma dots comma qT in rdh', 1333, 407, 62, t, 2728.18, 2736.1)
  put('queries', 1333, 518, 51, t, 2736.46, 2739.63, 1 - E(t, 2743.44, 2745.2))
  const keys = eq('kt eq hit product wK', 1321, 584, 72, t, 2746.62, 2753.91)
  const val = eq('vt eq hit product wV', 1321, 764, 72, t, 2764.14, 2771.66)
  under(weight, t, 2758.16, 2761.57, C)
  under(keys[4], t, 2758.39, 2761.43, Y)
  under(keys[0], t, 2760.84, 2762.65, Y)
  for (let [x, col] of [
    [972, C],
    [h1x, L],
    [wx, C]
  ])
    trace([x - 65, y + 62], [x + 65, y + 62], E(t, 2719.16, 2721.58), col, 4, 1 - E(t, 2726.34, 2727.68))
}
function interactions(t) {
  const { u, hl, txt } = view(t)
  const a = E(t, 2795.43, 2800.42)
  const e = E(t, 2786.34, 2790.67) - E(t, 2791.46, 2793.84) + a
  const k = E(t, 2810.23, 2813.37)
  const r = E(t, 2837.47, 2842.6)
  const v = E(t, 2843.63, 2848.88)
  const g = E(t, 2849.72, 2856.94)
  const current = E(t, 2863.01, 2869.82)
  const xs = [253, 595, 937, 1279, 1621]
  const active = 4
  const y = 718
  for (let [i, x] of xs.entries()) {
    const X = x + mix(0, (3 - i) * 38, current)
    const key = ['hi1', 'hi2', 'dots', 'hit', 'hiT'][i]
    if (i !== 0 || t >= 2784.88)
      put(key, X, y, 72, t, 2782.92 + i * 0.52, 2784.88 + i * 0.52, i === 3 ? 1 : 1 - E(t, 2867.45, 2871.87))
    if (i !== 2) {
      const focus = i === active
      const p = E(t, 2783.06 + i * 0.53, 2785.21 + i * 0.57)
      ray([X, y - 65], [X, 563], p, L, 4.2, 15, 1 - E(t, 2868.03, 2871.6))
      const vpos = [0, 1, 3, 4]
      for (let j of vpos)
        if (j !== i) {
          const z = xs[j] + mix(0, (3 - j) * 38, current)
          const C0 = focus && j === 1 && k ? Y : B
          const r0 = E(e, (i + j) * 0.031, 0.7 + (i + j) * 0.031)
          const opacity = focus && j === 1 ? 0.95 : 0.71 - 0.55 * k
          bezier(
            X,
            524,
            z,
            524,
            r0,
            C0,
            (j > i ? 1 : -1) * (147 + 29 * abs(i - j)),
            opacity * (1 - E(t, 2848.34, 2851.12))
          )
        }
    }
  }
  loop(t, xs[active], y, 95, 73, 2810.14, 2812.79, Y, 1 - g)
  if (t > 2821.36) {
    const A = 1 - g
    put('qT', xs[active], 303, 71, t, 2822.87, 2824.51, A)
    put('k2', xs[1], 303, 71, t, 2823.43, 2825.51, A)
    if (v > 0) put('hoT', xs[active], 124, 67, t, 2844.73, 2849.42, A)
    ray([xs[active], 251], [xs[active], 183], v, B, 4, 15, A)
    trace([xs[1] - 66, 767], [xs[1] + 66, 767], r, Y, 4.7, A)
  }
  if (g > 0) {
    const rows = queryGroup(t, 960, 138, 65, g * (1 - E(t, 2867.45, 2869.59)))
    under(rows[0][0], t, 2861.67, 2865.76, C)
    under(rows[1][0], t, 2862.28, 2865.85, Y)
  }
}
function scoring(t) {
  const p = E(t, 2889.61, 2894.42)
  const y = mix(406, 176, p)
  put('position', 960, 197, 63, t, 2868.74, 2873.14, 1 - E(t, 2889.47, 2892.44))
  if (t < 2897.48) put('qt', 960, y, 91, t, 2880.29, 2882.91)
  if (t > 2893) fan(t)
  if (t > 2912) scores(t)
  per(t, 2926.66, 2938.64, () => {
    under(
      row('qt k1tr slashc comma qt k2tr slashc comma dots comma qt kTtr', 960, 174, 69, 1383)[2],
      t,
      2928.53,
      2937.67,
      M
    )
  })
  dotProduct(t)
}
function draw(t) {
  if (t < 2589.4) A.stack(t, true)
  if (t >= 2589.4 && t < 2782.92) scope(1 - E(t, 2780.93, 2782.92), () => signature(t))
  // The first input survives the change of diagram. Draw it once throughout.
  if (t >= 2780.93 && t < 2784.88) {
    const slide = E(t, 2781.16, 2783.37)
    put('hi1', mix(414 - 614 * 0.351, 253, slide), 714 + 4 * slide, 67 + 5 * slide)
  }
  if (t >= 2649.98 && t < 2784.61) scope(1 - E(t, 2780.93, 2784.6), () => projection(t))
  if (t >= 2782.61 && t < 2874.61) scope(1 - E(t, 2870.03, 2874.48), () => interactions(t))
  if (t >= 2868.61) scoring(t)
}
module.exports = { init, draw }
