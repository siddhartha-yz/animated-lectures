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
  box: rect,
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
  cross,
  loop,
  plot,
  curve,
  tip,
  at,
  view,
  bezier,
  frac,
  transit,
  seeded,
  gauss
} = require('./mdp.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const { bot, tape } = require('./tape.cjs')
const { hand } = require('./ink.cjs')
const { V, recursion, valueRow } = require('./g.cjs')
const HB = {
  ...V,
  vpi: ['V^\\pi', C, -0.12],
  vs1: ['V^\\pi(s_1)', C],
  sums1: ['\\sum_{s_1\\in S}', W, 0.14],
  pAct: ['P_{sa_0}(s_1)', L, 0.04],
  pMap: ['P_{s\\pi(s)}(s_1)', L, 0.038],
  s0eqs: ['s_0=s', C, 0.045],
  scr: ['\\pi', Y],
  initR: ['R(s_0)', G]
}

async function init() {
  await load(HB)
}
const head = 'vt eq ex lsq r0 plus gam r1 plus dots plus gt rt plus dots bar s0 eq s rsq'
const second = 'eq rs plus gam mul ex lsq r1 plus dots plus gm rt plus dots bar s0 eq s rsq'
const third = 'eq rs plus gam mul sums1 pMap mul ex lsq r1 plus dots bar s1 rsq'
const fourth = 'eq rs plus gam sums1 pMap mul vs1'
const bellman = 'vt ' + fourth
function braced(p, t, a, b, col = C) {
  const k = E(t, a, b)
  if (k > 0)
    scope(1, () => {
      const y = p.y + p.h / 2 + 21
      c.beginPath()
      c.rect(p.x - p.w / 2 - 5, y - 4, (p.w + 10) * k, 69)
      c.clip()
      brace(p.x, y, p.w, 32, col)
    })
}
function aligned(seq, y, s = 70, w = 1520) {
  const p = row(seq, 960, y, s, w)
  const idx = p.findIndex(z => z.k === 'eq'),
    x = p[idx].x
  for (const u of p) u.x += 410 - x
  return p
}
function opening(t) {
  const a = E(t, 2774.09, 2778.99)
  if (t < 2779.04) scope(1 - a, () => recursion(t))
  const p = row('vpi', 960, 445, 156)
  if (t < 2778.33) render(p, t, 2774.89, 2777)
  else {
    const h = E(t, 2778.33, 2782.04)
    const q = row('vt eq ex lsq r0 plus gam r1 plus dots bar s0 eq s rsq', 960, 345, 87, 1640)
    // Carry the V and its superscript to the left. Only then add the argument.
    const a = q[0],
      prefix = (p[0].w * a.s) / p[0].s
    const x = a.x - (a.w - prefix) / 2,
      edge = x + prefix / 2
    const y = a.y - (a.h - (p[0].h * a.s) / p[0].s) / 2
    const s = E(h, 0, 0.63)
    if (s < 1) move(p[0], { x, y, s: a.s }, s)
    else {
      scope(1, () => {
        c.beginPath()
        c.rect(0, 0, Math.floor(edge), 888)
        c.clip()
        item(a)
      })
      scope(1, () => {
        c.beginPath()
        c.rect(Math.floor(edge), 0, 1920, 888)
        c.clip()
        item(a, t, 2780.07, 2781.48)
      })
    }
    render(q.slice(1), 1, -1, 0, E(h, 0.63, 1))
    under(bounds(q, 2, 14), t, 2782.4, 2785.64, G)
  }
}
function copy(t) {
  const v = E(t, 2809.33, 2812.87),
    m = E(t, 2822.5, 2826.87),
    k = E(t, 2828.4, 2830.36),
    g = E(t, 2825.98, 2827.44)
  const y = 508 - 260 * v - 55 * m - 51 * E(t, 2905.52, 2910.13)
  const p = aligned(head, y, 70, 1642)
  const x = E(t, 2819.85, 2820.62)
  const terms = 'vpi eq ex lsq r0 plus r1 plus dots bar s0 eq s rsq'
  const q = aligned(terms, y, 79, 1526)
  const map = [0, 1, 2, 3, 4, 5, 7, 8, 9, 15, 16, 17, 18, 19]
  const clock = [
    2784.38, 2786.93, 2787.84, 2791.44, 2792.14, 2794.74, 2795.12, 2796.84, 2797.25, 2797.82, 2798.26,
    2798.89, 2799.31, 2799.79, 2800.17
  ]
  if (t < 2801.04) q.forEach((u, i) => item(u, t, clock[i], clock[i + 1]))
  else {
    q.forEach((j, i) => {
      const u = map[i],
        b = p[u]
      if (i === 0) {
        item(j, t, 0, 1, 1 - x)
        item(b, t, 2820.67, 2822.56)
      } else move(j, b, i < 9 ? g : k)
    })
    item(p[6], t, 2826.78, 2828.21)
    for (let j = 10; j <= 14; j++) {
      const d = [2830.31, 2831.07, 2832.23, 2834.62, 2835.62, 2837.29]
      item(p[j], t, d[j - 10], d[j - 9])
    }
    under(q[4], t, 2811.19, 2815.34, G)
    under(bounds(q, 10, 12), t, 2815.52, 2818.95, C)
    under(p[6], t, 2828.16, 2831.06, L)
    under(bounds(p, 6, 14), t, 2842.73, 2846.12, L)
    under(p[6], t, 2845.68, 2848.04, L)
    under(bounds(p, 16, 18), t, 2862.71, 2866.34, C)
    under(p[0], t, 2899.26, 2901.58, C)
    under(bounds(p, 4, 14), t, 2999.69, 3002.07, G)
    under(bounds(p, 16, 18), t, 3001.9, 3004.83, C)
    under(p[0], t, 3023.86, 3027.03, C)
    under(p[4], t, 3045.22, 3048.02, G)
    under(bounds(p, 16, 18), t, 3060.72, 3063.8, C)
    under(p[16], t, 3070.58, 3076.3, C)
    under(p[18], t, 3076.37, 3079.11, C)
  }
  if (t > 2800.64 && t < 2809.59)
    scope(win(t, 2800.64, 2809.59, 1.17), () => {
      const a = eq('at sim atpi', 960, 708, 79, t, 2803.17, 2807.28)
      under(a[2], t, 2806.85, 2809.57, Y)
    })
}
function tail(t) {
  const a = E(t, 2844.25, 2848.14),
    b = E(t, 2904.33, 2907.87),
    u = E(t, 2817.82, 2818.78)
  const p = aligned(second, 528 - 86 * a - 118 * b, 72 - 6 * b, 1390)
  const cl = [
    2810.62, 2811.87, 2813.68, 2824.87, 2848.08, 2848.4, 2849.78, 2850.34, 2851.81, 2852.52, 2853.64, 2855.37,
    2858.31, 2860.02, 2860.59, 2861.12, 2863.27, 2865.72, 2870.33, 2871.59, 2872.47
  ]
  p.forEach((n, i) => {
    if (i !== 1) item(n, t, i === 2 ? 2822.52 : i === 3 ? 2846.97 : cl[i], cl[i + 1])
  })
  const r = p[1]
  put('r0', r.x, r.y, r.s, t, 2811.64, 2815.72, 1 - u)
  item(r, t, 2818.7, 2820.86)
  if (t > 2879.11)
    scope(1 - E(t, 2904.83, 2908.11), () => {
      braced(bounds(p, 7, 14), t, 2879.81, 2884.35, G)
      const d = eq('vs1', 1132, 708, 94, t, 2898.72, 2901.73)
      under(p[7], t, 2886.34, 2891.17, C)
      under(p[7], t, 2893.31, 2895.74, G)
      under(bounds(d), t, 2902.01, 2905.33, C)
    })
  under(p[3], t, 2911.77, 2914.38, L)
  under(bounds(p, 5, 19), t, 2914.42, 2919.78, W)
  under(p[1], t, 3047.4, 3053.01, G)
  under(p[1], t, 3054.45, 3061.49, G)
  under(p[1], t, 3066.54, 3070.35, G)
}
function distribution(t) {
  const y = 602 - 111 * E(t, 2998.5, 3006.21)
  const p = aligned(third, y, 68, 1410)
  const z = [
    2908.55, 2909.36, 2910.73, 2911.68, 2913.14, 2914, 2926.76, 2937.11, 2967.57, 2969.83, 2972.4, 2974.41,
    2975.29, 2976.52, 2977.5, 2978.17, 2978.62
  ]
  const r = E(t, 2954.25, 2955.25)
  p.forEach((m, i) => {
    if (i !== 6) item(m, t, i === 5 ? 2922.03 : i === 7 ? 2965.62 : z[i], z[i + 1])
    else {
      put('pAct', m.x, m.y, m.s, t, 2929.41, 2936.76, 1 - r)
      item(m, t, 2955.22, 2957.7)
    }
  })
  const u = p[6]
  under(u, t, 2937.49, 2941.54, L)
  scope(win(t, 2947.86, 2966.03, 1.78), () => {
    const q = eq('a0 eq pis', u.x, 800, 74, t, 2948.71, 2957.67)
    bezier(u.x, 738, u.x, 667, E(t, 2956.91, 2958.82), Y)
  })
  under(p[6], t, 2962.57, 2965.36, L)
  under(p[14], t, 2979.24, 2985.46, C)
  if (t > 2985.3)
    scope(1 - E(t, 3004.45, 3006.16), () => {
      const r = bounds(p, 8, 15)
      braced(r, t, 2986.45, 2988.75, C)
      note('expected payoff from', r.x - 55, y + 170, 54, G, t, 2988.85, 2993.96)
      put('s1', r.x + 250, y + 170, 59, t, 2994.22, 2995.61)
      under(p[14], t, 3002.22, 3005.23, C)
    })
}
function compact(t) {
  const y = 733,
    p = aligned(fourth, y, 81, 1389)
  const z = [3005.81, 3006.71, 3007.45, 3007.97, 3008.68, 3011.45, 3015.03, 3015.93, 3018.55]
  p.forEach((u, i) => item(u, t, z[i], z[i + 1]))
  under(p[7], t, 3018.8, 3021.31, C)
  under(bounds(p), t, 3027.71, 3030.58, W)
  under(p[7], t, 3030.55, 3034.82, C)
  under(p[4], t, 3035.51, 3040.49, W)
  under(p[5], t, 3040.11, 3043.04, L)
  return p
}
function complete(t) {
  copy(t)
  tail(t)
  distribution(t)
  compact(t)
}
function draw(t) {
  if (t < 2795.34)
    scope(1 - E(t, 2786.48, 2792.34), () => {
      c.translate(0, -185 * E(t, 2783.26, 2786.45))
      opening(t)
    })
  if (t > 2784.17) copy(t)
  if (t > 2810.42) tail(t)
  if (t > 2908.31) distribution(t)
  if (t > 3005.63) compact(t)
}
module.exports = {
  HB,
  init,
  draw,
  complete,
  compact,
  copy,
  tail,
  distribution,
  bellman,
  head,
  second,
  third,
  fourth,
  aligned
}
