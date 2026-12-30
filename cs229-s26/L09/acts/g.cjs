'use strict'
const {
  c,
  W,
  Y,
  C,
  G,
  L,
  B,
  P,
  K,
  T,
  prep,
  book,
  write,
  label,
  scope,
  disk,
  line,
  stroke,
  arrow,
  mix,
  E,
  win,
  pulse,
  curve,
  tip,
  R,
  O,
  M,
  tau,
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
  enclose,
  per,
  note,
  frame,
  en,
  arc,
  cycle,
  model1d,
  bell,
  scatter,
  pts
} = require('./em.cjs')
async function init() {
  await load({
    ggmult: ['100', W],
    ggm: ['\\phi_1+\\cdots+\\phi_m', P],
    ggm1: ['m-1', W],
    ggunit: ['1', W],
    ggsum: ['\\sum_{z^{(i)}}', P, 0.13],
    ggint: ['\\int', Y],
    ggdx: ['\\,dx^{(i)}', W],
    ggem: ['\\mathrm{EM}', G],
    ggsoft: ['P(z^{(i)}=j\\mid x^{(i)})', G],
    ggpost1: ['P(z^{(i)}=1\\mid x^{(i)})', C],
    ggpost2: ['P(z^{(i)}=2\\mid x^{(i)})', R],
    gglt: ['<', W],
    ggx: ['\\times', W],
    ggsumint: ['\\sum_{z^{(i)}}\\int', Y, 0.14]
  })
}
function latent(t) {
  const p = E(t, 2763.79, 2766.32)
  const a = eq('zi emarr xi', 960, 232 - 68 * p, 113 - 17 * p, 1, -2, -1, 1 - E(t, 2810.79, 2811.13))
  const b = en('zi in emcnt', 960, 460 - 61 * p, 89, t, [2747.49, 2750.41, 2751.14], [1.36, 0.82, 2.77])
  const c = eq(
    'zi emd emlaw left phi right',
    960,
    686 - 72 * p,
    73,
    t,
    2755.4,
    2759.95,
    1 - E(t, 2763.37, 2765.32)
  )
  note('latent', a[0].x, 85, 48, P, t, 2744.87, 2746.47, 1 - p)
  note('observed', a[2].x, 85, 48, W, t, 2745.59, 2747.16, 1 - p)
  under(a[0], t, 2745.34, 2750.27, R)
  under(b[2], t, 2752.75, 2758.44, R)
  under(a[2], t, 2759.35, 2763.67, W)
  const back = E(t, 2776.84, 2778.11)
  layoutbridge(t, back)
  if (t > 2777.34) {
    const y = 677
    eq('zi emd emlaw left phi right', 960, y, 79, t, 2778.12, 2780.88, back)
    enclose(row('zi emd emlaw left phi right', 960, y, 79)[4], t, 2783.47, 2797.26, P, 1.85, 13, 21, 0)
  }
}
function layoutbridge(t, p) {
  const m = row('km ggem mle', 960, 687, 81)
  const q = [m[0].x - 253, 960, m[2].x + 247]
  for (let j = 0; j < 3; j++) {
    const start = [2766.03, 2769.37, 2773.63][j]
    put(m[j].k, q[j], 687, 83, t, start, start + 1.37, 1 - p)
  }
  for (const j of [0, 2])
    arc(
      t,
      960 + (j - 1) * 94,
      687,
      q[j] + (j === 0 ? 205 : -113),
      687,
      j === 0 ? 2769.33 : 2773.21,
      0.84,
      M,
      0,
      1 - p
    )
}
function two(t) {
  const h = E(t, 2824.45, 2827.37),
    lift = E(t, 2845.38, 2847.17)
  scope(1 - E(t, 2861.15, 2861.84), () => model1d(t))
  // The blackboard sketch is not to scale. Move only the indicated point
  // to the intersection when he explicitly asks to put it there.
  let lo = 381,
    hi = 761
  for (let j = 0; j < 38; j++) {
    const x = (lo + hi) / 2
    if (271 * Math.exp(-0.5 * ((x - 381) / 67) ** 2) > 170 * Math.exp(-0.5 * ((x - 761) / 107) ** 2)) lo = x
    else hi = x
  }
  const X = mix(551, lo, h)
  if (h > 0) {
    disk(551, 410, 15, K, Math.min(h * 4, 1))
    line(535, 410, 568, 410, M, 4, Math.min(h * 4, 1))
    scatter(X, 410, 11.3, W)
  }
  mark({ x: 551, y: 410, w: 27, h: 24 }, t, 2812.32, 2816.43, R, 7)
  mark({ x: 551, y: 410, w: 42, h: 36 }, t, 2812.72, 2815.95, R, 9)
  mark({ x: 551, y: 410, w: 55, h: 51 }, t, 2813.13, 2815.49, R, 10)
  const phi = put('phi', 1513, 588, 76, t, 2814.1, 2815.24, 1 - E(t, 2832.67, 2835.03))
  under(phi, t, 2817.38, 2821.7, P)
  for (const [x, a, y] of [
    [381, 2821.74, 139],
    [761, 2822.7, 240]
  ])
    enclose({ x: x + 45, y: y - 50, w: 87, h: 71 }, t, a, 2824.73, R, 9, 9, 25)
  mark({ x: X, y: 410, w: 26, h: 27 }, t, 2823.46, 2835.99, R, 14)
  for (const [x, a] of [
    [761, 2830.13],
    [381, 2832.23]
  ])
    arc(t, X, 392, x, 294, a, 1.28, R, -16, win(t, a, 2840.6, 0.45))
  const ratio = en(
    'phi2 eq ggmult phi1',
    1516,
    639,
    76,
    t,
    [2835.79, 2837.64, 2838.5, 2840.03],
    [1.22, 0.7, 1.16, 1.07]
  )
  under(ratio[0], t, 2844.97, 2851.41, R)
  arc(t, X, 390, 761, 269, 2845.39, 1.31, R, -22, win(t, 2845.39, 2859.93, 0.37))
  note('Bayes’ rule', 1514, 789, 56, W, t, 2851.46, 2853.4)
}
function scalar(t) {
  const p = E(t, 2869.51, 2873.08)
  const law = eq('zi emd emlaw left phi right', 960, 208, 85, 1, -2, -1, E(t, 2861.72, 2862.24))
  const b = eq('phi1 plus phi2 eq em1', 960, 473, 93, t, 2863.81, 2866.72, 1 - E(p, 0, 0.29))
  const v = eq('phi2 eq em1 sub phi1', 960, 704, 75, t, 2866.86, 2869.54, 1 - E(p, 0.05, 0.37))
  enclose(law[4], t, 2861.67, 2865.18, P, 1.85, 13, 21, 0)
  eq('ggm eq ggunit', 960, 481, 86, t, 2870.96, 2873.01, E(p, 0.27, 0.51))
  put('ggm1', 960, 713, 87, t, 2872.41, 2874.74, p)
  under(law[4], t, 2874.72, 2879.66, P)
}
function joint(t) {
  const q = E(t, 2897.42, 2902.41)
  const h = E(t, 2932.67, 2935.41)
  const out = E(t, 2953.38, 2956.38)
  const a = eq(
    'ejoint eq econd eprior',
    960,
    389 - 121 * q,
    76,
    t,
    2887.28,
    2893.57,
    1 - E(t, 2982.45, 2983.19)
  )
  const x1 = a[0].x - 40,
    z1 = a[0].x + 99
  const b = eq('zi emd emlaw left phi right', 960, 513, 68, t, 2891.73, 2895.34, 1 - h)
  const g = eq('emgn emd emgau', 960, 728, 67, t, 2894.82, 2897.87, 1 - h)
  under(a[0], t, 2893.7, 2896.15, W)
  for (let [x, i, w, dx] of [
    [x1, 2896.41, 100, 4.3],
    [z1, 2899.17, 91, 7]
  ])
    enclose({ x, y: 380 - 121 * q, w, h: 72 }, t, i, 2906.77, R, dx, 10, 16)
  enclose({ x: x1, y: 259, w: 100, h: 72 }, t, 2919.09, 2926.55, R, 4.3, 10, 16)
  under(bounds(a, 2, 3), t, 2922.25, 2934.68, R)
  enclose(a[3], t, 2927.58, 2934.3, R, 3.3, 14, 22, 0)
  enclose(a[2], t, 2930.13, 2935.11, R, 3.3, 14, 22, 0)
  const i = eq('ggint econd ggdx eq ggunit', 960, 620, 76, t, 2933.7, 2937.66, 1 - E(t, 2939.54, 2942.38))
  under(a[3], t, 2938.29, 2943.49, P)
  scope(1 - out, () => {
    eq('eprj eq phij', 960, 518, 75, t, 2940.27, 2942.64)
    eq('emgn emd emgau', 960, 728, 67, t, 2945.46, 2948.01)
  })
  under(bounds(a), t, 2957.48, 2960.41, R)
  const p = E(t, 2959.68, 2962.12)
  const all = en(
    'ggsum ggint ejoint ggdx eq ggunit',
    960,
    604,
    88,
    t,
    [2960.19, 2963.53, 2964.54, 2966.67, 2973.41, 2974.18],
    [2.61, 1.13, 2.18, 1.82, 0.72, 0.79]
  )
  enclose(a[3], t, 2970.27, 2975.69, R, 3.3, 14, 22, 0)
  enclose({ x: 1019, y: 259, w: 99, h: 73 }, t, 2972.32, 2976.74, R, 4.3, 10, 17)
  under(all[0], t, 2976.41, 2979.55, P)
  under(bounds(all, 1, 3), t, 2978.67, 2982.67, Y)
}
function draw(t) {
  if (t < 2812.38) scope(1 - E(t, 2810.82, 2812.31), () => latent(t))
  if (t >= 2810.99 && t < 2862.94) scope(E(t, 2810.99, 2812.32) * (1 - E(t, 2860.27, 2862.74)), () => two(t))
  if (t >= 2861.17 && t < 2889.9)
    scope(E(t, 2861.17, 2862.41) * (1 - E(t, 2886.94, 2889.77)), () => scalar(t))
  if (t >= 2887.14 && t < 2985.12) scope(1 - E(t, 2982.31, 2985.12), () => joint(t))
  if (t >= 2982.96 && t < 3008.78)
    scope(1 - E(t, 3005.74, 3008.63), () => {
      eq('ew eq ewide', 960, 329, 85, t, 2983.19, 2986.78)
    })
  if (t >= 2994.61) {
    put(
      'ggem',
      960,
      148 + 418 * (1 - E(t, 3007.87, 3010.65)),
      98,
      t,
      2994.67,
      2996.93,
      1 - E(t, 3015.42, 3018.17)
    )
    cycle(t)
  }
}
module.exports = { init, draw }
