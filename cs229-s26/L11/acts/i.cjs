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
} = require('./process.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const { tile, chain, signals, pos, names } = require('./samples.cjs')
const { rev } = require('./f.cjs')
const { sde } = require('./h.cjs')
const IA = {
  Xhi: ['X_t', C, 0.06],
  hi: ['x_t', C, 0.06],
  iden: ['\\mathcal N(x;\\mu,\\sigma^2)', W],
  iz: ['\\dfrac{1}{\\sqrt{2\\pi\\sigma^2}}', L, 0.09],
  iexp: ['\\exp\\!\\Bigg(', W],
  iend: ['\\Bigg)', W],
  iw: ['-\\dfrac{(x-\\mu)^2}{2\\sigma^2}', Y, -0.147],
  law: ['\\mathrm{Law}_{p_\\theta}', Y, 0.13],
  sem: [';', W, 0.112],
  ioff: ['{}_{-1}', W, 0.155],
  hd: ['\\mathrm dX(t)', C],
  hf: ['f(X(t),t)', G],
  dt: ['\\mathrm dt', G],
  hg: ['g(t)', P],
  dw: ['\\mathrm dW(t)', L]
}
async function init() {
  await load(IA)
}
const density = 'pstep eq nrm left xt ioff sem mu comma sg I right'
const law = 'law left xp bar xt right eq nrm left mu comma sg I right'
function meaning(t, p, q, h) {
  const { u, hl, add, txt, draw, span } = view(t)
  const w = 1 - E(h, 0, 0.56)
  const l = bounds(p, 2)
  under(l, t, 3085.94, 3090.36, L)
  under(p[0], t, 3090.28, 3102.05, Y)
  const left = p[0].x,
    right = l.x
  note('distribution', right, 533, 51, L, t, 3086.12, 3087.86, w)
  note('conditional density', left, 533, 51, Y, t, 3096.04, 3098.48, w)
  note('scalar', left, 657, 49, W, t, 3099.88, 3101.31, w)
  bezier(left, 418, left, 472, u(1016.52, 1017.12), Y, 0, w)
  bezier(right, 418, right, 472, E(t, 3085.38, 3086.63), L, 0, w)
}
function variable(t) {
  const { u, hl, add, txt, draw, span } = view(t)
  const d = E(t, 3133.65, 3136.51)
  const x = mix(960, 490, d),
    y = mix(409, 454, d)
  const pp = put('xt', x, y, 110, t, 3112.19, 3113.94, 1 - d)
  const g = 1 - E(d, 0, 0.46)
  note('random variable', 534, 679, 52, C, t, 3115.89, 3118.1, g)
  note('numerical value', 1386, 679, 52, G, t, 3119.29, 3123.61, g)
  bezier(x - 49, y + 64, 534, 617, E(t, 3115.68, 3116.94), C, 44, g)
  bezier(x + 49, y + 64, 1386, 617, E(t, 3118.33, 3119.74), G, -44, g)
  const stop = E(t, 3142.8, 3145.87),
    show = 1 - stop
  if (d > 0 && stop < 1) {
    put('nrm', 960, 422, 109, t, 3134.47, 3136.26, show)
    bezier(907, 475, 594, 612, E(t, 3137.53, 3139), Y, 31, show)
    bezier(1013, 475, 1326, 612, E(t, 3138.66, 3140.2), L, -31, show)
    note('scalar', 594, 677, 51, Y, t, 3138.3, 3139.7, show)
    note('distribution', 1326, 677, 51, L, t, 3139.29, 3140.56, show)
  }
}
function expanded(t, y, size, opacity) {
  const p = row(density, 960, y, size)
  // Leave room for the subscript added at the board during the correction.
  p[5].x -= size * 0.023
  p[5].y += size * 0.02
  const clocks = [
    [3148.07, 3152.11],
    [3152.21, 3152.62],
    [3152.76, 3153.52],
    [3153.54, 3154.09],
    [3154.23, 3155.81],
    [3197.16, 3198.03],
    [3155.94, 3156.28],
    [3156.47, 3160.46],
    [3160.49, 3160.77],
    [3160.87, 3161.83],
    [3161.91, 3162.31],
    [3162.31, 3162.6]
  ]
  p.forEach((a, i) => item(a, t, ...clocks[i], opacity))
  under(bounds(p, 2), t, 3162.66, 3167.39, C)
  under(bounds(p, 2), t, 3191.48, 3196.07, C)
  under(p[0], t, 3193.12, 3196.07, Y)
  under(bounds(p, 4, 5), t, 3197.92, 3202.66, G)
  under(p[0], t, 3198.58, 3202.54, Y)
  under(p[0], t, 3202.41, 3204.45, Y)
  under(bounds(p, 2), t, 3203.03, 3204.51, C)
  under(bounds(p), t, 3206.41, 3208.17, W)
}
function scalar(t, A) {
  if (A <= 0) return
  const p = row('iden eq iz iexp iw iend', 960, 672, 66)
  const times = [
    [3175.53, 3179.21],
    [3179.28, 3180.18],
    [3180.23, 3184.81],
    [3184.81, 3186.02],
    [3186.03, 3190.49],
    [3190.53, 3190.86]
  ]
  p.forEach((z, i) => item(z, t, ...times[i], A))
}
function letters(t) {
  const { u, hl, add, txt, draw, span } = view(t)
  const z = u(1071, 1073.64),
    q = E(t, 3271.87, 3274.42),
    r = E(t, 3283.89, 3286.36)
  const y = 418 - 50 * q
  note('particular value', 498, 512, 50, G, t, 3242.67, 3244.27, 1 - q)
  note('random variable', 1422, 512, 50, C, t, 3245.03, 3247.27, 1 - q)
  put('xt', 498, y - 62, 97, t, 3241.66, 3243.13, 1 - q)
  put('Xhi', 1422, y - 62, 97, t, 3244.74, 3246.21, 1 - E(z, 0, 0.39))
  put('xt', 1422, y - 62, 97, z, 0.41, 0.92, 1 - q)
  if (q > 0)
    scope(E(q, 0.59, 1) * (1 - r), () => {
      const part = eq(sde, 960, 449, 73)
      under(part[0], t, 3275.59, 3284.3, C)
      under(part[2], t, 3277.1, 3284.3, G)
      put('Xhi', 960, 679, 89, t, 3275.21, 3277.56)
    })
}
function draw(t) {
  const { u, hl, add, txt, draw, span } = view(t)
  const first = E(t, 3075.09, 3077.77)
  const up = E(t, 3104.79, 3109.87),
    down = E(t, 3286.06, 3289.79)
  const a = up - down
  const p = eq(rev, 960, 376 - 61 * first - 173 * a + 61 * down, 77 - 10 * a)
  hl(p[0], 1001.44, 1003, Y)
  under(bounds(p), t, 3075.16, 3082.31, C)
  if (t >= 3082.19 && up < 1) meaning(t, p, 0, up)
  if (t >= 3111.99 && t < 3145.89) variable(t)
  hl(p[2], 1026.13, 1029.44, C)
  const shift = E(t, 3208.69, 3211.47)
  const d = E(t, 3239.7, 3241.61)
  if (t >= 3147 && d < 1) {
    expanded(t, 405 - 19 * shift, 71 - 5 * shift, 1 - d)
    scalar(t, 1 - E(shift, 0, 0.64))
    if (shift > 0) {
      const b = row(law, 960, 654, 67)
      const times = [
        [3211.93, 3214.25],
        [3214.27, 3214.46],
        [3214.48, 3215.47],
        [3215.56, 3215.87],
        [3215.91, 3216.58],
        [3216.6, 3216.85],
        [3216.87, 3217.31],
        [3217.42, 3217.92],
        [3217.94, 3218.08],
        [3218.14, 3220.83],
        [3220.84, 3221.01],
        [3221.12, 3222.78],
        [3222.79, 3223.08],
        [3223.08, 3223.47]
      ]
      b.forEach((z, i) => item(z, t, ...times[i], 1 - d))
      hl(bounds(b, 0, 5), 1055, 1058.99, Y)
      hl(bounds(b, 7), 1056.2, 1058.99, L)
    }
  }
  under(bounds(p), t, 3236.11, 3241.08, C)
  if (t >= 3241.55 && down < 1) letters(t)
  hl(p[0], 1081.18, 1083.99, Y)
  hl(bounds(p, 2), 1082.16, 1084.46, L)
}
module.exports = { init, draw }
