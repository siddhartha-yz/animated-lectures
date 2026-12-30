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
const { HB, complete, bellman, head, fourth, aligned } = require('./h.cjs')
const I = {
  ...HB,
  v0q: ['V^\\pi(0)', C, -0.051],
  v1q: ['V^\\pi(1)', C, -0.051],
  vopen: ['V^\\pi(', C, -0.051],
  vclose: [')', C],
  vl: ['|S|', C],
  vn: ['n{-}1', C],
  rq0: ['R(0)', G],
  rq1: ['R(1)', G],
  vskip: ['\\vdots', C],
  nlast: ['n{-}1', C],
  ol: ['\\{', W],
  cl: ['\\}', W]
}
async function init() {
  await load(I)
}
function gather(t) {
  const h = aligned(head, 142, 70, 1642),
    tail = aligned(fourth, 733, 81, 1389)
  const f = E(t, 3102.48, 3106.33)
  if (f === 0) {
    complete(t)
    under(h[0], t, 3095.72, 3099.88, C)
    under(tail[7], t, 3099.92, 3102.41, C)
    return
  }
  scope(1 - E(t, 3102.48, 3103.79), () => {
    render(h.slice(1))
    render(aligned(require('./h.cjs').second, 324, 66, 1390))
    render(aligned(require('./h.cjs').third, 491, 68, 1410))
  })
  const d = E(t, 3129.65, 3134.82)
  const q = row(bellman, 960, 448 + 271 * d, 93 - 17 * d, 1660)
  move(h[0], q[0], f)
  tail.forEach((p, i) => move(p, q[i + 1], f))
  under(q[0], t, 3107.07, 3111.01, C)
  under(bounds(q, 4, 8), t, 3111.08, 3116.23, C)
  under(q[0], t, 3118.83, 3121.48, C)
  under(q[8], t, 3124.26, 3127.36, C)
  under(q[6], t, 3171.4, 3175.73, L)
  under(bounds(q), t, 3203.64, 3211.14, W)
  under(q[5], t, 3211.63, 3216.32, W)
  under(q[8], t, 3229.06, 3236.43, C)
  under(q[8], t, 3244.24, 3249.02, C)
  return q
}
function index(t, x, y, size, before, a, b) {
  const v = row('vopen vn vclose', x, y, size)
  const [l, n, r] = v
  const k = E(t, a, a + 0.43)
  const old = row('vl', n.x, y, size)[0]
  const shift = (n.w - old.w) * (1 - k) * 0.5
  item({ ...l, x: l.x + shift }, t, before, before + 0.72)
  item(old, t, before + 0.62, before + 1.9, 1 - k)
  item(n, t, a + 0.43, b)
  item({ ...r, x: r.x - shift }, t, before + 1.68, before + 2.19)
  return n
}
function system(t) {
  const f = E(t, 3180.71, 3184.11)
  const y = 211 - f * 58
  const a = row('v0q eq rq0 plus', 489, y, 64)
  const b = row('v1q eq rq1 plus', 489, y + 138, 64)
  const z = [3135.18, 3138.23, 3139.35, 3142.11, 3142.92],
    w = [3158.33, 3160, 3160.51, 3161.94, 3162.4]
  a.forEach((p, i) => item(p, t, z[i], z[i + 1]))
  b.forEach((p, i) => item(p, t, w[i], w[i + 1]))
  hand('linear combination of', 1005, y + 19, 46, W, t, 3143.01, 3149.76)
  hand('linear comb of', 948, y + 155, 48, W, t, 3162.67, 3167.12)
  const v = eq('v0q sep dots', 1410, y, 59, t, 3149.87, 3153.06)
  const u = index(t, 1676, y, 59, 3154.32, 3299.98, 3302.41)
  put('dots', 1198, y + 139, 66, t, 3167.03, 3168.11)
  const x = a[0].x
  put('vskip', x, y + 239, 57, t, 3180.97, 3182.09)
  const m = index(t, x, y + 353, 64, 3182.16, 3297.47, 3299.72)
  under({ x: 1005, y, w: 523, h: 47 }, t, 3169.02, 3171.49, W)
  under({ x: 948, y: y + 138, w: 353, h: 49 }, t, 3169.32, 3171.73, W)
  under({ x: 1505, y, w: 570, h: 61 }, t, 3179.07, 3181.93, C)
  for (const [j, p] of [a[0], b[0], { x, y: y + 353, h: 69, w: 267 }].entries()) {
    under(p, t, 3189.76 + 0.56 * j, 3193.71, C)
  }
  under(u, t, 3198.78, 3201.21, C)
  under(m, t, 3251.17, 3257.62, C)
  under(m, t, 3260.32, 3267.74, C)
  const set = row('S eq ol zero sep one sep ell sep nlast cl', 1201, y + 350, 76)
  const k = [
    3274.7, 3275.82, 3276.11, 3287.06, 3289.34, 3289.8, 3290.41, 3290.81, 3291.53, 3291.85, 3293.41, 3294.01
  ]
  set.forEach((p, i) => item(p, t, i === 2 ? 3286.03 : i === 3 ? 3288.36 : k[i], k[i + 1]))
  under(a[0], t, 3277.14, 3281.12, C)
  under(bounds(set, 3, 9), t, 3304.36, 3307.71, C)
  under(m, t, 3309.01, 3312.65, C)
  under(set[9], t, 3314.03, 3318.32, C)
}
function draw(t) {
  gather(t)
  if (t > 3134) system(t)
}
module.exports = { init, draw, I, system, gather }
