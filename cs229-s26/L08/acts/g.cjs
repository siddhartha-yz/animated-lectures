'use strict'
const {
  T,
  c,
  W,
  Y,
  C,
  B,
  G,
  L,
  P,
  K,
  mix,
  E,
  win,
  pulse,
  prep,
  slot,
  book,
  tex,
  scope,
  stroke,
  disk,
  line,
  curve,
  tip,
  ring,
  brace,
  write,
  label,
  box,
  arrow,
  PI,
  cos,
  sin,
  exp,
  min,
  max,
  abs,
  V,
  light,
  amber,
  token,
  glyph,
  Eq,
  span,
  scribble,
  under,
  track,
  dashed,
  trace,
  at,
  poly,
  outline,
  init: load,
  get,
  ink,
  layout,
  row,
  move,
  pen,
  timed,
  step,
  block,
  bracket,
  edge,
  local
} = require('./modules.cjs')
const D = x => '\\frac{\\partial J}{\\partial ' + x + '}'
const op = x => '\\frac{\\partial}{\\partial ' + x + '}'
const m = (j, i) => '\\frac{\\partial (Wz+b)_' + j + '}{\\partial ' + i + '}'
async function init() {
  await load(
    {
      gTij: ['(W^\\top)_{ij}', Y],
      gki: ['k=i,\\ s=j', C],
      gb: ['B[g,z]', P],
      gt: ['\\left(\\frac{\\partial g}{\\partial z}\\right)^{\\!\\top}', P],
      gT: ['W^\\top', Y],
      gn: ['\\mathbb R^n', L],
      gnm: ['\\mathbb R^{n\\times m}', Y],
      gdW: [D('W'), Y],
      gij: [D('W_{ij}'), Y],
      gzus: ['\\frac{\\partial z_k}{\\partial z_i}', C],
      g0: ['0', W],
      giff: ['\\mathrm{if}', W],
      gne: ['k\\ne i', C],
      geq: ['k=i', C],
      gsj: ['s=j', C],
      gz1: [m(1, 'z_1'), W],
      gzm: [m(1, 'z_m'), W],
      gji: [m('j', 'z_i'), W],
      gkij: [m('k', 'W_{ij}'), W],
      gsjM: ['\\sum_{k=1}^m', W],
      gksM: ['\\sum_{s=1}^m', W],
      gksN: ['\\sum_{k=1}^n', W],
      gks: ['\\sum', W],
      gK: ['k=1', W],
      gN: ['n', W],
      gm: ['m', C],
      go: ['\\Big(', W],
      gc: ['\\Big)', W],
      gwjk: ['W_{jk}', Y],
      gwji: ['W_{ji}', Y],
      gwij: ['W_{ij}', Y],
      gwks: ['W_{ks}', Y],
      gzk: ['z_k', C],
      gzi: ['z_i', C],
      gzj: ['z_j', C],
      gzs: ['z_s', C],
      gbj: ['b_j', L],
      gbk: ['b_k', L],
      gdzi: [op('z_i'), C],
      gdwij: [op('W_{ij}'), Y],
      gdui: [D('u_i'), P],
      gdot: ['\\cdot', W],
      glarr: ['\\Longleftarrow', W],
      gar: ['\\longrightarrow', W],
      gq: ['?', W],
      gind: ['\\mathbf 1(k=i)', C],
      gi: ['i', C],
      gj: ['j', P],
      gijidx: ['(i,j)', W],
      gjiidx: ['(j,i)', W],
      guk: ['u_k', W]
    },
    {
      gfinal: [
        ['a', D('W_{ij}'), Y],
        ['e', '=', W],
        ['b', D('u_i'), P],
        ['z', '\\,z_j', C]
      ]
    }
  )
}
function seq(t, q, times, d = 1, a = 1) {
  q.forEach((o, j) => ink(o, t, times[j], Array.isArray(d) ? d[j] : d, a))
  return q
}
function intro(t) {
  // Same two directions and Jacobian as the preceding board.
  const p = E(t, 2592.93, 2597.71),
    y = 202 + 243 * p
  const v = layout(960, y, 87, 'z gar g gar u gar f gar J', 0.32)
  seq(t, v, Array(9).fill(0))
  const b = layout(960, 545, 93, 'dz eq gb du', 0.21)
  b.forEach(o => ink(o, t, 0, 0.5, 1 - E(t, 2592.93, 2594.48)))
  under(v[2], t, 2573.22, 2582.64, G)
  under(b[2], t, 2580.88, 2586.69, P)
  const j = layout(960, 765, 71, 'gb eq gt', 0.24)
  seq(t, j, [2582.79, 2583.97, 2584.32], [1.24, 0.51, 1.95], 1 - p)
  under(j[2], t, 2585.4, 2592.76, P)
  glyph('mm', v[2].x, y + 124, 69, t, 2589.86, 1.16)
}
function setup(t) {
  const q = E(t, 2616.33, 2620.52),
    k = E(t, 2668.87, 2673.18)
  const a = mix(960, 545, q),
    y = 225 - 56 * q
  const p = layout(a, y, 81, 'g eq mm o c', 0.135)
  seq(t, p, [2601.12, 2601.94, 2602.54, 2655.2, 2655.79], [0.87, 0.66, 1.44, 0.59, 0.53])
  const expr = layout(a, 471 - 117 * q, 88, 'u eq ma z plus b', 0.175)
  ink({ ...expr[0], key: 'g' }, t, 2608.03, 1.12, 1 - E(t, 2651.17, 2652.35))
  seq(t, expr, [2652.37, 2610.67, 2611.58, 2612.85, 2613.4, 2614.15], [0.88, 0.72, 1.02, 0.6, 0.6, 0.74])
  const x = 1352
  timed(t, x, 175, 74, 'z in rm', [2620.25, 2621.33, 2624.1], [0.77, 0.89, 1.11])
  timed(t, x, 353, 74, 'ma in gnm', [2625.17, 2625.93, 2626.46], [0.83, 0.7, 2.63])
  timed(t, x, 529, 74, 'b in gn', [2629.87, 2630.67, 2631.27], [0.65, 0.53, 1.51])
  const v = timed(
    t,
    a,
    537,
    84,
    'J eq f o u c',
    [2641.44, 2642.56, 2644.28, 2645.35, 2657.5, 2658.44],
    [0.92, 0.76, 1.14, 0.71, 0.89, 0.66],
    1,
    0.14
  )
  under(p[2], t, 2653.55, 2656.61, Y)
  under(expr[0], t, 2656.44, 2662.29, W)
  under(v[4], t, 2658.72, 2661.92, W)
  under(expr[3], t, 2666.92, 2668.83, C)
  under(expr[2], t, 2668.87, 2670.41, Y)
  under(expr[3], t, 2670.68, 2674.69, C)
  const y2 = 742
  const d = timed(t, 960, y2, 89, 'du gar dz', [2674.43, 2677.66, 2678.82], [2.86, 1.03, 2.34], 1, 0.42)
  under(span(...d), t, 2681.44, 2686.34, P)
}
function jac(t) {
  const rise = E(t, 2756.8, 2760.29),
    shrink = E(t, 2860.93, 2863.11)
  const s = 1 - 0.255 * rise
  const y = 428 - 206 * rise
  const width = 949 * s,
    height = 508 * s
  const x = 1009
  const l = x - width / 2,
    r = x + width / 2
  const left = layout(l - 233 * s + 180 * shrink, y, 109 * s, 'dz eq', 0.23)
  const right = get('du', r + 176 * s - 218 * shrink, y, 109 * s)
  seq(t, left, [2700.65, 2703.1], [2.37, 0.61])
  ink(right, t, 2706.56, 2.41)
  const closed = E(t, 2856.41, 2860.69)
  scope(1 - E(t, 2858.31, 2860.87), () => {
    for (let i of [-1, 1]) {
      const X = i < 0 ? l : r,
        a = i < 0 ? 2703.8 : 2705.26,
        top = y - height / 2
      pen(X - i * 28, top, X, top, t, a, 0.19, W)
      pen(X, top, X, top + height, t, a + 0.16, 0.68, W)
      pen(X, top + height, X - i * 28, top + height, t, a + 0.78, 0.26, W)
    }
    const stamp = timed(t, x, y, 93, 'gt', [2714.15], [3.14], 1 - E(t, 2723.1, 2727.33), 0.36)
    under(stamp[0], t, 2718.57, 2722.21, P)
    const term = timed(
      t,
      x,
      771,
      75,
      'u eq ma z plus b',
      [2723.34, 2724.14, 2724.73, 2725.28, 2725.82, 2726.36],
      0.82,
      1 - E(t, 2755.14, 2758.46)
    )
    const i0 = get('gz1', x - 236 * s, y - 142 * s, 73 * s)
    const i1 = get('gzm', x - 236 * s, y + 142 * s, 73 * s)
    ink(i0, t, 2730.42, 9.87)
    under(i0, t, 2740.2, 2744.07, C)
    glyph('vd', i0.x, y, 70 * s, t, 2743.93, 0.91)
    ink(i1, t, 2745.07, 8.63)
    glyph('dots', x + 142 * s, y, 80 * s, t, 2754.8, 0.91)
    under(i1, t, 2752.72, 2756.53, C)
    glyph('dots', x + 142 * s, y + 142 * s, 70 * s, t, 2755.38, 0.82)
    glyph('dots', x + 142 * s, y - 142 * s, 70 * s, t, 2755.92, 0.82)
  })
  return { left, right, y, s, x, shrink }
}
function inputs(t) {
  const { left, right, y, s, x, shrink } = jac(t)
  const h = E(t, 2860.21, 2862.54)
  if (t >= 2758.71)
    scope(1 - h, () => {
      const q = layout(960, 528, 72, 'gji eq gdzi go gbj plus gsjM gwjk gzk gc', 0.132)
      seq(
        t,
        q,
        [2760.58, 2774.29, 2776.42, 2781.22, 2785.62, 2787.46, 2792.51, 2796.57, 2798.89, 2800.43],
        [9.97, 0.74, 2.77, 0.75, 1.31, 0.67, 3.58, 2.29, 1.61, 0.61]
      )
      under(q[0], t, 2771.52, 2775.43, W)
      under(span(...q.slice(6, 9)), t, 2800.82, 2812.11, Y)
      under(q[2], t, 2806.67, 2811.62, C)
      under(q[8], t, 2814.42, 2820.28, C)
      const z = timed(
        t,
        459,
        759,
        57,
        'gzus eq g0 giff gne',
        [2820.71, 2823.55, 2824.04, 2824.72, 2825.54],
        [2.69, 0.53, 0.61, 0.81, 1.98],
        1,
        0.22
      )
      outline(span(...z), t, 2827.83, 2856.69, 0.97, C, 24, 20)
      under(q[4], t, 2834.85, 2838.84, L)
      const w = timed(
        t,
        1287,
        759,
        67,
        'eq gdzi go gwji gzi gc eq gwji',
        [2831.45, 2832.61, 2840.48, 2842.52, 2844.13, 2845.13, 2851.78, 2852.83],
        [0.62, 1.89, 0.72, 1.25, 0.96, 0.65, 0.69, 1.87],
        1,
        0.13
      )
      under(w[4], t, 2846.24, 2849.68, C)
      under(w[3], t, 2849.67, 2853.08, Y)
      under(w[7], t, 2855.68, 2860.74, Y)
    })
  if (t > 2857.61) {
    const a = E(t, 2864.02, 2866.71)
    const ww = layout(960, 522, 91, 'gwji eq gTij', 0.24)
    seq(t, ww, [2862.19, 2863.61, 2864.37], [1.32, 0.73, 2.34], 1 - E(t, 2870.21, 2873.72))
    const p = E(t, 2868.66, 2870.82)
    const ix = get('gT', x, y, 110)
    ink(ix, t, 2860.61, 2.31)
    under(ww[0], t, 2866.81, 2869.82, Y)
    under(ww[2], t, 2868.52, 2870.33, Y)
  }
}
function backward(t) {
  const slide = E(t, 2907.11, 2912.74)
  const y = mix(571, 169, slide)
  const v = timed(
    t,
    960,
    y,
    116 - 24 * slide,
    'dz eq gT du',
    [2880.16, 2883.67, 2884.54, 2886.8],
    [3.44, 0.61, 1.91, 4.12],
    1,
    0.29
  )
  const f = layout(960, 222, 88, 'u eq ma z plus b', 0.23)
  f.forEach((o, j) => ink(o, t, 0, 0.01, 1 - E(t, 2901.14, 2904.11)))
  under(v[2], t, 2894.52, 2901.11, Y)
  under(f[2], t, 2897.31, 2901.34, Y)
  const a = timed(
    t,
    960,
    434,
    89,
    'gdW glarr du gq',
    [2917.25, 2921.34, 2922.58, 2928.44],
    [3.61, 1.08, 2.51, 0.89],
    1,
    0.4
  )
  under(a[0], t, 2928.52, 2935.52, Y)
  under(a[2], t, 2939.11, 2940.83, P)
  under(a[0], t, 2941.32, 2945.54, Y)
  pen(372, 300, 1548, 300, t, 2945.17, 1.37, light, 3.3)
}
function weights(t) {
  const lift = E(t, 3033.21, 3036.46),
    r = E(t, 3081.89, 3085.3),
    x = 960
  const y = 699 - 429 * lift - 105 * r
  scope(1 - E(t, 3113.66, 3115.58), () => {
    const a = layout(x, y, 85 - 12 * lift, 'gij eq gksN duk gkij', 0.33)
    ink(a[0], t, 2959.39, 5.17)
    ink(a[1], t, 2967.54, 0.8)
    const sum = a[2]
    glyph('gks', sum.x, y, 84 - 11 * lift, t, 2971.14, 1.99)
    glyph('gK', sum.x, y + 84 - 8 * lift, 42 - 5 * lift, t, 2975.64, 2.27)
    glyph('gN', sum.x, y - 83 + 9 * lift, 48 - 5 * lift, t, 2984.95, 1.24)
    ink(a[3], t, 2987.62, 4.93)
    ink(a[4], t, 2995.31, 10.51)
    under(a[0], t, 2963.97, 2967.37, Y)
    under(a[4], t, 3008.36, 3012.84, W)
    under(a[0], t, 3014.67, 3024.62, Y)
    under(a[4], t, 3032.53, 3036.77, W)
    const z = timed(
      t,
      960,
      588 - 131 * r,
      65,
      'eq gksN duk gdwij go gksM gwks gzs plus gbk gc',
      [3035.37, 3035.92, 3038.41, 3043.55, 3049.14, 3050.44, 3056.8, 3058.59, 3060.71, 3062.33, 3063.76],
      [0.56, 2.53, 2.37, 4.51, 0.79, 4.53, 1.86, 1.55, 0.75, 1.49, 0.74],
      1,
      0.148
    )
    under(span(...z.slice(5, 8)), t, 3059.22, 3062.42, Y)
    under(z[3], t, 3064.88, 3069.23, Y)
    const z2 = timed(t, 960, 792, 69, 'gki', [3072.11], [2.33], 1 - E(t, 3081.26, 3083.43), 0.29)
    under(z[6], t, 3069.77, 3078.63, Y)
  })
  const closer = E(t, 3106.82, 3108.62)
  const hi = layout(960, 740, 66, 'eq gksN duk gdwij go gwij gzj gind gc', 0.153)
  hi[8].x -= (hi[7].w + 9) * (1 - closer)
  seq(
    t,
    hi,
    [3083.44, 3083.93, 3086.24, 3088.37, 3091.47, 3097.29, 3100.36, 3108.64, 3102.28],
    [0.52, 2.32, 2.04, 2.59, 0.86, 2.15, 1.42, 2.61, 0.61]
  )
  under(hi[7], t, 3111.15, 3114.23, C)
  under(hi[1], t, 3113.39, 3116.82, P)
}
function result(t) {
  const p = E(t, 3115.58, 3119.43)
  const seq0 = layout(960, 740, 66, 'eq gksN duk gdwij go gwij gzj gind gc', 0.153)
  const seq1 = layout(960, 242, 81, 'eq gksN duk gdwij go gwij gzj gind gc', 0.153)
  seq0.forEach((o, j) => ink(move(o, seq1[j], p), t, 0, 1, 1 - E(t, 3143.56, 3145.03)))
  const q = layout(960, 535 + 112 * E(t, 3143.39, 3145.42), 99, 'eq gdui gzj', 0.27)
  ink(q[0], t, 3119.49, 0.88)
  ink(q[1], t, 3120.71, 3.84)
  // The multiplication sign stays on the board during the whole explanation.
  const dot = 1 - E(t, 3143.56, 3145.03)
  q[2].x += 32 * dot
  const between = (q[1].x + q[1].w * 0.5 + q[2].x - q[2].w * 0.5) * 0.5
  glyph('gdot', between, q[1].y, 99, t, 3124.85, 0.26, dot)
  under(seq1[5], t, 3131.14, 3138.63, Y)
  under(seq1[6], t, 3138.48, 3144.31, C)
  ink(q[2], t, 3142.01, 1.58)
}
function draw(t) {
  // The top circuit stays on the board while he erases the lower left.
  if (t < 2602.35) scope(1 - E(t, 2600.05, 2602.35), () => intro(t))
  if (t >= 2600.3 && t < 2701.72) scope(1 - E(t, 2699.78, 2701.72), () => setup(t))
  if (t >= 2699.6 && t < 2879.92) scope(1 - E(t, 2877.42, 2878.92), () => inputs(t))
  if (t >= 2873.45 && t < 2880.16) {
    const p = E(t, 2878.63, 2880.16)
    timed(
      t,
      960,
      561 - 339 * p,
      88,
      'u eq ma z plus b',
      [2873.69, 2874.36, 2875.31, 2876.11, 2876.82, 2877.54],
      0.81,
      1,
      0.19 + 0.04 * p
    )
  }
  if (t >= 2880.16 && t < 3036.39) scope(1 - E(t, 3031.39, 3033.19), () => backward(t))
  if (t >= 2959.27 && t < 3115.59) weights(t)
  if (t >= 3115.59 && t < 3154.55) scope(1 - E(t, 3151.25, 3153.54), () => result(t))
  if (t >= 3144.4) Eq('gfinal', t, 960, 337, 163, 1, 3145.28, 1.94, 2.88)
}
module.exports = { init, draw }
