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
const { J, comparison, objective } = require('./j.cjs')
const D = {
  ...J,
  Xx: ['x', C, 0.1],
  Pth: ['P_\\theta', Y, 0.107],
  fx: ['f(x)', G],
  dx: ['\\mathrm{d}x', C, -0.033],
  Pt: ['P_\\theta(x)', Y],
  integ: ['\\int', W],
  fmap: ['f(s_0,\\ldots)', G],
  arrow: ['\\longrightarrow', W],
  fbare: ['f', G],
  sumr: ['\\sum_t', W, 0.145],
  tinyL: ['\\bigl(', W],
  tinyR: ['\\bigr)', W]
}
async function init() {
  await load(D)
}
const expectation = 'nab ex lsq fx rsq'
const sample = 'Xx sim Pth'
const expanded = 'eq nab integ Pt fx dx'
const product = 'eq integ nab tinyL Pt fx tinyR dx'
const independent = 'eq integ tinyL nab Pt tinyR fx dx'
const identity = 'eq integ tinyL nab log Pt tinyR mul Pt fx dx'
const result = 'eq ex lsq nab log Pt mul fx rsq'
function anchor(keys, x, y, s, w = 1680) {
  const p = row(keys, x, y, s, w),
    d = x - p[0].x
  return p.map(z => ({ ...z, x: z.x + d }))
}
function sampleX(t, p, s, a, b) {
  return eq(sample, p.x, p.y + s * 1.17, s * 0.63, t, a, b)
}
function abstraction(t) {
  const a = E(t, 3796.67, 3802.61)
  if (a < 1) scope(1 - a, () => comparison(t))
  if (t < 3813.8)
    scope(a * (1 - E(t, 3807.64, 3813.77)), () => {
      objective(t)
    })
  const u = E(t, 3829.77, 3834.71),
    v = E(t, 3863.57, 3867.29),
    z = E(t, 3910.86, 3914.1)
  const p = row(
    expectation,
    960 - 414 * u * (1 - v),
    443 + 86 * (1 - E(t, 3812.5, 3817.44)) - 228 * v - 53 * z,
    99 - u * 8 - v * 7
  )
  render(p.slice(0, 2), t, 3810.25, 3814.39)
  render(p.slice(2), t, 3818.46, 3822.4)
  const q = sampleX(t, p[1], p[1].s, 3814.74, 3817.7)
  under(p[3], t, 3826.36, 3828.69, G)
  under(q[2], t, 3828.65, 3830.61, Y)
  under(q[0], t, 3832.01, 3834.84, C)
  under(p[3], t, 3841.37, 3846.64, G)
  under(p[0], t, 3867.54, 3870.36, P)
  under(q[2], t, 3882.19, 3885.52, Y)
  under(p[1], t, 3889.22, 3891.3, W)
  if (t > 3833 && v < 1)
    scope(1 - v, () => {
      const j = eq('Xx arrow s0 sep a0 sep s1 sep a1 sep dots', 1331, 338, 69, t, 3833.64, 3840.84, 1, 852)
      const k = row('fmap eq sumr rt gt', 1331, 553, 70, 829)
      item(k[0], t, 3844.19, 3855.51)
      render(k.slice(1), t, 3855.64, 3860.79)
      under(bounds(j, 2, 10), t, 3853.92, 3856.67, C)
      under(bounds(k, 2, 4), t, 3859.69, 3862.61, G)
    })
  if (t > 3799.78 && t < 3810.73)
    scope(win(t, 3799.78, 3810.73, 1.52), () => {
      hand('Abstraction', 960, 684, 75, W, t, 3802, 3806.44)
    })
  return p
}
function starts(t) {
  const h = E(t, 3910.86, 3914.1)
  const p = anchor(expanded, 446, 577 - h * 116, 88)
  const r = [3868.44, 3870.29, 3881.75, 3891.92, 3895.26, 3896.76, 3898.65]
  p.forEach((q, i) => item(q, t, i === 1 ? 3878.66 : i === 2 ? 3889.67 : r[i], r[i + 1]))
  under(p[1], t, 3903.65, 3905.42, P)
  under(p[2], t, 3904.93, 3908.46, W)
  under(p[5], t, 3908.67, 3912.26, C)
  if (t > 3914.03 && t < 3923.31) {
    const m = anchor(product, 446, 708, 85)
    const d = [3914.22, 3914.75, 3916.88, 3918.35, 3918.8, 3920.72, 3921.42, 3921.68, 3922.79]
    m.forEach((p, i) => item(p, t, d[i], d[i + 1]))
  }
}
function derive(t) {
  const k = E(t, 3977.42, 3981.69),
    a = E(t, 4000.33, 4004.15),
    h = E(t, 4024.34, 4028.33),
    b = E(t, 4033.67, 4037.25)
  const x = 446 - 169 * k - 63 * a + 241 * h,
    y = 518 - 248 * k - 69 * a - 41 * b
  const s = 93 - 7 * k - 12 * a
  const p = anchor(independent, x, y, s)
  const times = [3931.62, 3935.68, 3937.69, 3938.26, 3938.99, 3940.72, 3941.02, 3942.29, 3943.66]
  p.forEach((u, i) => item(u, t, i === 1 ? 3936.39 : times[i], times[i + 1]))
  under(p[6], t, 3941.77, 3944.89, G)
  under(p[1], t, 3954.89, 3960.25, W)
  under(bounds(p, 3, 4), t, 3963.52, 3966.1, P)
  under(p[6], t, 3966.11, 3967.92, G)
  under(p[7], t, 3967.88, 3970.32, C)
  under(p[4], t, 3972.71, 3976.14, Y)
  under(bounds(p, 3, 4), t, 3982.53, 3985.07, P)
  under(bounds(p, 3, 4), t, 4021.13, 4023.52, P)
  if (t < 3980) return
  const v = E(t, 4103.77, 4105.02)
  const m = anchor(identity, x, y + 303 - 75 * a + 18 * b, 84 - 13 * a, 1404)
  const q = anchor('eq integ tinyL nab log Pt tinyR mul Pt dx', x, m[0].y, m[0].s)
  const d = [3981.46, 3982.69, 3985.83, 3986.65, 3988.52, 3989.63, 3992.11, 3992.55, 3994.26, 3996.37]
  m.slice(0, 9).forEach((u, i) => item(u, t, d[i], d[i + 1]))
  item(m[9], t, 4104.69, 4106.85)
  item({ ...m[10], x: mix(q[9].x, m[10].x, v) }, t, 3996.5, 3997.78)
  under(bounds(m, 3, 5), t, 3998.61, 4001.45, P)
  under(m[8], t, 4018.02, 4021.39, Y)
  const mx = m[8].x,
    my = m[8].y,
    g = E(t, 4019.74, 4021.18)
  line(mx - 81, my + 36, mx - 81 + 162 * g, my + 36 - 72 * g, P, 4, g * (1 - h))
  under(m[8], t, 4029.35, 4034.59, Y)
  under(m[8], t, 4035.4, 4037.48, Y)
  under(m[8], t, 4055.43, 4058.29, Y)
  under(m[5], t, 4066.21, 4071.71, Y)
  under(m[5], t, 4081.07, 4083.87, Y)
  under(m[5], t, 4090.07, 4094.67, Y)
  under(p[6], t, 4097.4, 4103, G)
  if (t >= 4003 && h < 1) scope(1 - h, () => chain(t))
  if (t >= 4036) answer(t)
}
function chain(t) {
  const a = eq('nab log Pt', 1508, 189, 70, t, 4003.63, 4008.43)
  const p = eq('eq', 1311, 429, 68, t, 4008.4, 4009.29)
  const b = eq('nab Pt', 1563, 369, 61, t, 4009.11, 4011.79)
  const d = eq('Pt', 1563, 488, 61, t, 4012.05, 4014.06)
  const width = 290
  const r = E(t, 4011.14, 4012.25)
  line(1563 - width / 2, 429, 1563 + width * (r - 0.5), 429, W, 3.5, r)
  under(d[0], t, 4018.03, 4020.76, Y)
  const f = E(t, 4019.74, 4021.18)
  line(1482, 519, 1482 + 162 * f, 519 - 65 * f, P, 4, f)
  under(bounds(b), t, 4021.23, 4024.21, P)
}
function answer(t) {
  const x = 455,
    y = 676,
    s = 80
  const q = anchor(result, x, y, s)
  const a = anchor('eq ex lsq nab log Pt rsq', x, y, s)
  const h = E(t, 4109.34, 4110.92)
  const d = [4036.2, 4036.97, 4038.52, 4039.42, 4041.97, 4042.96, 4044.7]
  q.slice(0, 6).forEach((v, i) => item(v, t, d[i], d[i + 1]))
  render(q.slice(6, 8), t, 4110.48, 4113.88)
  item({ ...q[8], x: mix(a[6].x, q[8].x, h) }, t, 4044.86, 4045.89)
  const sub = sampleX(t, q[1], s, 4047.37, 4051.84)
  under(q[1], t, 4056.91, 4059.34, W)
  under(bounds(q, 3, 5), t, 4060.27, 4063.99, P)
  under(q[5], t, 4117.18, 4120.51, Y)
  under(bounds(q), t, 4139.45, 4141.97, W)
  under(bounds(q, 3, 5), t, 4143.15, 4144.74, P)
  under(q[7], t, 4144.65, 4145.98, G)
  under(bounds(sub), t, 4145.71, 4147.64, Y)
  under(q[3], t, 4149.97, 4152.93, P)
  return q
}
function draw(t) {
  const h = E(t, 3923.31, 3930.52)
  // The board still travels upward. Release each concluded line while its
  // top edge is in frame and keep the product rule at full contrast.
  if (h < 0.64)
    scope(1, () => {
      c.translate(0, -510 * h)
      scope(1 - E(h, 0.008, 0.17), () => abstraction(t))
      if (t > 3868.31) scope(1 - E(h, 0.24, 0.64), () => starts(t))
    })
  if (t >= 3923.31 && t < 3981.69)
    scope(1 - E(t, 3976.5, 3979.22), () => {
      const q = anchor(product, 446, 708 - 510 * h, 85)
      render(q)
      under(q[5], t, 3934.1, 3936.32, G)
    })
  if (t >= 3930.5) derive(t)
}
module.exports = { init, draw, D, answer, derive, expectation, result, identity, independent, sampleX }
