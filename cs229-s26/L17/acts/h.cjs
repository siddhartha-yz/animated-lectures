'use strict'
const {
  T,
  c,
  W,
  Y,
  C,
  G,
  P,
  B,
  L,
  R,
  M,
  O,
  K,
  mix,
  E,
  win,
  scope,
  curve,
  tip,
  arrow,
  line,
  disk,
  brace,
  label,
  init: load,
  put,
  eq,
  item,
  row,
  move,
  bounds,
  render,
  under,
  mark,
  note,
  frame,
  at,
  use,
  pass,
  spline
} = require('./policy.cjs')
const { max, min, sin, cos, PI, abs, hypot } = Math
const { hand } = require('../../L16/acts/ink.cjs')
const { terms, quadrant, numerator } = require('./ratios.cjs')
const hterms = {
  ...terms,
  hDn: ['d_{\\pi_\\theta}', Y, 0.1],
  hDo: ['d_{\\pi_{\\rm old}}', L, 0.1],
  hgo: ['\\Longrightarrow', W],
  h50: ['0.5', C],
  h2: ['2', C],
  hconst: ['\\mathrm{const.}', W],
  hgrad: ['\\nabla_\\theta C_t', P, 0.07],
  hcl: ['\\operatorname{clip}', L],
  hind: ['{}_{[1-\\epsilon_{\\rm low},\\,1+\\epsilon_{\\rm high}]}', L, 0.337],
  heps: ['1+\\epsilon', L],
  hmin: ['\\min', W],
  hbar: ['\\approx', W],
  hclof: ['\\operatorname{clip}(r_t)', L],
  hip: ['\\hat A\\,\\nabla_\\theta r_t', P]
}
async function init() {
  await load(hterms)
}
function passage(t) {
  const a = E(t, 2657.85, 2663.32)
  scope(1 - E(t, 2695.71, 2700.52), () => {
    c.translate(960, 500 + 57 * a)
    c.scale(1 - 0.17 * a, 1 - 0.17 * a)
    c.translate(-960, -500)
    quadrant(2649.67)
  })
}
function top(t) {
  const v = E(t, 2778.28, 2781.63) - E(t, 2793.64, 2797.77)
  const y = 158 - 31 * v
  const q = row('ct eq hmin lbR rat mul adv csep hcl hind Rlo rat Rhi mul adv rbR', 960, y, 82, 1645)
  const stamps = [
    [2663.95, 2666.8],
    [2666.84, 2667.8],
    [2668.24, 2669.93],
    [2669.99, 2671.63],
    [2671.8, 2672.85],
    [2672.93, 2673.16],
    [2673.21, 2674.19],
    [2674.24, 2674.52],
    [2675.65, 2678.69],
    [2678.71, 2687.03],
    [2688.71, 2689.26],
    [2689.26, 2689.98],
    [2690, 2690.45],
    [2690.51, 2690.84],
    [2690.86, 2691.94],
    [2692.01, 2692.84]
  ]
  q.forEach((p, i) => item(p, t, ...stamps[i]))
  const lb = bounds(q, 4, 6),
    rb = { ...bounds(q, 8, 14), y: y + 25 }
  for (const [a, b] of [
    [2693.27, 2696.66],
    [2789.74, 2792.89],
    [2793.24, 2878.91]
  ]) {
    const p = bounds(q),
      u = E(t, a, a + 1.71)
    line(p.x - p.w / 2, y + 105, p.x + p.w * (u - 0.5), y + 105, W, 3, u * (1 - E(t, b - 1, b)))
  }
  under(lb, t, 2703.81, 2706.15, C)
  under(rb, t, 2704.55, 2706.15, L)
  under(q[4], t, 2707.73, 2710.7, C)
  for (const [k, a, b] of [
    [1, 2719.32, 2722.06],
    [0, 2722.09, 2728.43],
    [1, 2728.43, 2731.45],
    [1, 2733.33, 2737.74],
    [1, 2745.36, 2750.45],
    [0, 2761.58, 2767.67],
    [1, 2804.24, 2811.72],
    [0, 2811.72, 2816.29],
    [1, 2816.29, 2818.49],
    [0, 2822.59, 2826.51],
    [0, 2827.46, 2830.73],
    [1, 2833.61, 2836.36],
    [0, 2838.06, 2844.33],
    [1, 2845.68, 2851.15],
    [1, 2860.55, 2864.09],
    [0, 2864.09, 2865.84],
    [1, 2865.84, 2867.27]
  ])
    under(k ? rb : lb, t, a, b, k ? L : C)
  under(q[2], t, 2818.98, 2821.53, Y)
  under(q[9], t, 2871.37, 2874.87, L)
  under(q[9], t, 2892.39, 2895.83, L)
  return q
}
function rows(t) {
  const v = E(t, 2778.28, 2781.63) - E(t, 2793.64, 2797.77)
  const y = 361 - 56 * v,
    z = 552 - 93 * v,
    sc = 71 - 10 * v
  const A = eq('adv gtR zero', 341, y, sc, t, 2700.85, 2704.49)
  const r = eq('rat gtR epsh', 760, y, sc, t, 2712.29, 2719.24)
  put('hgo', 1069, y, sc, t, 2731.75, 2734.45)
  const q = row('Rlo epsh Rhi adv', 1344, y, sc)
  render(q.slice(0, 3), t, 2734.72, 2739.13)
  item(q[3], t, 2739.53, 2741.31)
  hand('const', 1681, y - 23, 48, W, t, 2742.18, 2745.55)
  hand('no gradient', 1681, y + 46, 40, P, t, 2754.58, 2757.66)
  under(A[0], t, 2710.65, 2712.43, Y)
  under(q[1], t, 2750.35, 2753.99, L)
  const m = eq('rat le epsh', 760, z, sc, t, 2758.09, 2761.69)
  put('hgo', 1069, z, sc, t, 2764.27, 2765.91)
  eq('rat mul adv', 1331, z, sc, t, 2765.98, 2767.87)
  render(row('adv gtR zero', 341, z, sc), t, 2761.65, 2763.75)
  under(bounds(r), t, 2811.87, 2815.73, L)
  under(bounds(m), t, 2822.28, 2826.31, L)
  under(bounds(m), t, 2844.17, 2849.67, L)
  if (v > 0.001) {
    for (let i = 0; i < 2; i++) {
      const w = 610 + i * 157
      render(row('adv ltR zero', 341, w, 62), t, 2778.85 + 1.31 * i, 2780.69 + 1.35 * i, v)
      const n = eq(i ? 'rat ge epsl' : 'rat ltR epsl', 760, w, 62, t, 2781.37 + 1.1 * i, 2783.55 + 1.3 * i, v)
      put('hgo', 1069, w, 62, t, 2783.62 + i * 0.82, 2784.95 + i * 0.82, v)
      eq(i ? 'rat mul adv' : 'Rlo epsl Rhi adv', 1344, w, 62, t, 2785.01 + i * 1.06, 2787.44 + i * 1.1, v)
      if (!i) scope(v, () => hand('no gradient', 1681, w + 17, 40, P, t, 2786.92, 2789.63))
      under(bounds(n), t, 2787.42 + i, 2789.98, L)
    }
  }
  scope(win(t, 2768.22, 2778.66, 0.74), () => {
    const r = row('df ratR mul adv', 960, 752, 68)
    item(r[0], t, 2768.21, 2769.93)
    item(r[1], t, 2769.47, 2771.98)
    render(r.slice(2), t, 2772.72, 2774.55)
    under(r[3], t, 2774.23, 2777.63, Y)
  })
}
// Pointing to alternate operands of the minimum. The examples use the
// lecturer's choices at 2726, 2813 and 2858. He compares the two, then asks
// what happens inside the interval.
function compare(t) {
  const y = 736,
    s = 75
  for (const [a, b] of [
    [2726.06, 2734.47],
    [2813.39, 2821.63],
    [2836.83, 2845.42]
  ]) {
    if (t < a || t > b) continue
    scope(win(t, a, b, 0.65), () => {
      const p = row('n10 adv gtR Rlo epsh Rhi adv', 960, y, s)
      render(p.slice(0, 2), t, a, a + 1.86)
      item(p[2], t, a + 1.8, a + 2.72)
      render(p.slice(3), t, a + 2.05, a + 4.66)
      under(bounds(p, 3, 6), t, a + 4.43, b, Y)
    })
  }
  scope(win(t, 2858.35, 2872.26, 0.8), () => {
    const p = row('h50 adv ltR p80 adv', 960, y, s)
    render(p.slice(0, 2), t, 2858.61, 2860.21)
    render(p.slice(3), t, 2861.39, 2864.17)
    item(p[2], t, 2864.19, 2865.21)
    under(bounds(p, 0, 1), t, 2864.39, 2869.61, Y)
  })
  scope(win(t, 2871.88, 2886.47, 0.95), () => {
    eq('rat in intervalR hgo rat adv eq hclof adv', 960, y, 63, t, 2871.61, 2875.63)
  })
}
function first(t) {
  if (t <= 2700.53) passage(t)
  if (t > 2663.23) top(t)
  if (t > 2699) scope(1 - E(t, 2877.85, 2881.21), () => rows(t))
  if (t > 2725) compare(t)
}
// The strip is the same r axis on both sides of 1. The two marked widths
// start equal, then the upper offset moves from .2 to .28 as discussed.
function strip(t) {
  const a = E(t, 2881.06, 2883.76)
  const b = E(t, 2967.77, 2972.18)
  const lo = 0.8,
    hi = 1.2 + 0.08 * b
  const f = r => 960 + (r - 1) * 824,
    y = 442,
    w = 3.5
  const u = E(t, 2889.41, 2893.23)
  const shift = E(t, 2880.56, 2886.27)
  line(f(0), y, f(0) + (1721 - f(0)) * shift, y, M, w, a)
  tip(
    [
      [f(0), y],
      [f(0) + 528, y],
      [f(0) + 1056, y],
      [1721, y]
    ],
    M,
    17,
    shift,
    shift
  )
  put('rat', 1771, y + 6, 61, t, 2885.72, 2887.83)
  line(f(1), y - 21 * a, f(1), y + 22 * a, W, 4, a)
  put('one', f(1), y + 64, 53, t, 2885.12, 2886.85)
  for (const [i, k] of [
    [0, 'epsl'],
    [1, 'epsh']
  ]) {
    const x = i ? f(hi) : f(lo)
    line(f(1), y, mix(f(1), x, u), y, L, 8, u)
    line(x, y - 26 * u, x, y + 26 * u, L, 5, u)
    put(k, x + (i ? 59 : -59), y + 72, 58, t, 2889.69 + 0.58 * i, 2893.13 + 0.63 * i)
  }
  if (t < 2952) {
    scope(win(t, 2895.48, 2901.71, 0.89), () => {
      const p = eq('adv gtR zero csep rat gtR epsh hgo hgrad eq d0', 960, 727, 72, t, 2895.57, 2899.28)
      const h = E(t, 2896, 2898.39)
      line(f(hi) + 5, y, f(hi) + 5 + h * (1686 - f(hi)), y, P, 6, h)
      under(bounds(p, 8), t, 2898.86, 2901.41, P)
    })
    scope(win(t, 2901.86, 2911.04, 0.87), () => {
      eq('adv gtR zero csep rat ltR epsh hgo hgrad eq adv df rat', 960, 727, 69, t, 2901.94, 2907.68)
      const h = E(t, 2904.09, 2907.41)
      line(f(hi), y, f(hi) - h * (f(hi) - 266), y, P, 6, h)
    })
    scope(win(t, 2911.76, 2921.11, 1.2), () => {
      const p = row('rat eq ratR', 960, 730, 75)
      render(p.slice(0, 2), t, 2911.85, 2913.96)
      const v = numerator(t, p[2].x, 730, 58, 2913.39, 2915.58, 2916.02, 2918.66)
      under(v.m, t, 2918.52, 2920.8, L)
    })
    scope(win(t, 2921.16, 2932.67, 1.25), () => {
      const p = eq('hDn apprR hDo', 960, 722, 91, t, 2921.24, 2928.04)
      under(p[2], t, 2927.99, 2932.45, L)
    })
    scope(win(t, 2933.14, 2952, 1.46), () => {
      const p = eq('adv gtR zero csep rat gtR epsh hgo hgrad eq d0', 960, 722, 73, t, 2933.17, 2938.72)
      under(bounds(p, 8), t, 2942.04, 2947.32, P)
    })
  }
  if (t > 2953.15) {
    scope(win(t, 2953.16, 3017.84, 1.42), () => {
      const p = eq('epRL', 582, 718, 78, t, 2956.42, 2958.41)
      const q = eq('epRH', 1253, 718, 78, t, 2954.82, 2956.56)
      const b = E(t, 2963.35, 2964.74)
      eq('eq p20', 765, 709, 69, t, 2961.88, 2963.69)
      put('eq', 1383, 709, 69, t, 2961.88, 2962.62)
      // The professor adds an 8 to 0.2. Keep the prefix already on the board.
      const p20 = row('p20', 1489, 709, 69)[0],
        p8 = row('p28', 1489, 709, 69)[0]
      if (t < 2964.74) item({ ...p20, x: p20.x - ((p8.w - p20.w) * b) / 2 }, t, 2962.37, 2963.41)
      else {
        const cut = Math.round(p8.x - p8.w / 2 + p20.w)
        scope(1, () => {
          c.beginPath()
          c.rect(0, 0, cut, 886)
          c.clip()
          item(p8)
        })
        scope(1, () => {
          c.beginPath()
          c.rect(cut, 0, 1920, 886)
          c.clip()
          item(p8, t, 2964.27, 2965.31)
        })
      }
      for (const [a, b] of [
        [2969.84, 2974.01],
        [2981.21, 2988.21],
        [3011.76, 3014.78]
      ])
        under(q[0], t, a, b, L)
      under(p[0], t, 3015.12, 3017.73, L)
      const v = win(t, 2980.74, 3014.73, 1.4)
      const h = E(t, 2980.74, 2984.08)
      line(f(hi), y, mix(f(hi), 1682, h), y, P, 6, v)
      scope(win(t, 2988.38, 2997.24, 0.91), () => {
        eq('hgrad eq d0', 1443, 352, 55, t, 2989.82, 2992.31)
      })
      scope(win(t, 2997.32, 3011.11, 1.17), () => {
        const e = E(t, 2997.32, 3004.41)
        spline(
          [
            [f(hi), 386],
            [f(hi) + 87, 321],
            [1557, 326],
            [1667, 385]
          ],
          e,
          L,
          4
        )
      })
    })
  }
  if (t > 3017.07) {
    const q = eq('adv ltR zero csep rat ltR epsl hgo hgrad eq d0', 960, 717, 71, t, 3018.06, 3024.57)
    const left = win(t, 3021.43, 3034.47, 0.82)
    const k = E(t, 3021.44, 3025.08)
    line(f(lo) - 4, y, mix(f(lo) - 4, 225, k), y, P, 6, left)
    under(bounds(q, 4, 6), t, 3026.69, 3031.14, C)
    under(q[0], t, 3031.16, 3033.45, Y)
    under(bounds(q, 8), t, 3073.09, 3079.78, P)
    // A limit, not an assigned probability. At the limit the action vanishes.
    const z = E(t, 3033.11, 3042.4) - E(t, 3057.53, 3063.78)
    scope(win(t, 3032.91, 3069.89, 1.9), () => {
      put('zero', f(0), y + 62, 51, t, 3037.43, 3040.81)
      const r = mix(0.8, 0, z)
      line(f(0), y, f(r), y, C, 8, 1)
      const x = f(r)
      disk(x, y, 10, C)
      eq('rat eq ratR', max(318, x), y - 118, 51, t, 3033.25, 3036.37)
      line(max(318, x), y - 55, x, y - 15, C, 3, E(t, 3034.91, 3037.19))
      hand('diversity', 1333, y - 100, 61, Y, t, 3040.98, 3043.57)
      const s = E(t, 3042.66, 3046.82) - E(t, 3059.81, 3062.93)
      const w = 298 * s
      line(1189, y - 102, 1189 + w, y - 130, R, 4.1, s)
    })
  }
}
function draw(t) {
  first(t)
  if (t >= 2880.56) strip(t)
}
module.exports = { init, draw }
