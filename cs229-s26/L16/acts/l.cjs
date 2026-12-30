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
const { formula, finalRow } = require('./mdp.cjs')
const { D, derive, answer, result } = require('./k.cjs')
const Z = {
  ...D,
  p0s: ['P(s_0)', L],
  action0: ['\\pi_\\theta(a_0\\mid s_0)', Y],
  t0: ['P_{s_0a_0}(s_1)', L, 0.03],
  tx: ['P_{s_ta_t}(s_{t+1})', L, 0.03],
  tau: ['\\tau', C],
  taui: ['x^{(i)}', C, -0.065],
  nf: ['\\frac{1}{n}', W],
  nsum: ['\\sum_{i=1}^n', W, 0.032],
  score: ['\\nabla_\\theta\\log P_\\theta(x^{(i)})', P],
  fval: ['f(x^{(i)})', G],
  ndraw: ['n', W],
  five: ['5', Y],
  ten: ['10', Y],
  pone: ['1', Y],
  approx: ['\\approx', W],
  xseq: ['x=(', C, 0.04]
}
async function init() {
  await load(Z)
}
const lhs = 'nab eta eq nab ex lsq sum gt rt rsq'
const post = 'nab ex lsq fx rsq ' + result
const open = 'eq ex lsq nab log tinyL p0s mul action0 mul t0'
const close = 'dots policy tx tinyR'
const ret = 'mul sum gt rt rsq'
const unsimplified = 'eq ex lsq nab tinyL sum log tx plus sum log policy tinyR mul left sum gt rt right rsq'
function xform(t) {
  const k = E(t, 4161.33, 4166.97),
    a = E(t, 4184.33, 4188.41)
  if (t < 4164.28)
    scope(1 - E(t, 4159.09, 4164.13), () => {
      const x = 455
      const p = row(require('./k.cjs').independent, 960, 160, 74)
      const m = row(require('./k.cjs').identity, 960, 406, 71, 1404)
      for (const z of [p, m]) {
        const d = x - z[0].x
        for (const q of z) q.x += d
        render(z)
      }
    })
  const q = row(result, 960, 676, 80),
    z = row(post, 960, 653 - 409 * k, 82, 1604)
  const dx = 455 - q[0].x
  for (const n of q) n.x += dx
  z.slice(5).forEach((u, i) => move(q[i], u, k))
  eq('Xx sim Pth', mix(q[1].x, z[6].x, k), mix(q[1].y + 93.6, z[6].y + 95.94, k), mix(50.4, 51.66, k))
  render(z.slice(0, 5), t, 4164.36, 4168.59)
  const left = eq('Xx sim Pth', z[1].x, z[1].y + 96, 51.66, t, 4166.25, 4168.88)
  under(z[3], t, 4169.38, 4171.95, G)
  under(bounds(z, 8, 10), t, 4184.93, 4188.65, P)
}
function header(t) {
  const k = E(t, 4185.13, 4191.57)
  const p = row(lhs, 960, 611 - 450 * k, 90 - 17 * k)
  const d = [4172.84, 4173.51, 4174.66, 4175.36, 4176.92, 4180.66, 4181.13, 4182.3, 4183.13, 4184.33, 4184.88]
  p.forEach((u, i) => item(u, t, i === 4 ? 4179.25 : d[i], d[i + 1]))
  under(bounds(p, 6, 8), t, 4209.76, 4213.46, G)
  return p
}
function breakdown(t) {
  const r = E(t, 4318.77, 4323.71)
  const a = E(t, 4199.36, 4208.25),
    x = 960 - 73 * r,
    y = 371 + 43 * (1 - a) - 229 * r
  const p = row(open, x, y, 71 - 11 * r, 1561)
  const q = row(close, x + 242, y + 139 - 7 * r, 70 - 11 * r, 967)
  const z = row(ret, x + 101, y + 276 - 16 * r, 71 - 9 * r)
  // Separate the transition factors from their neighbouring dots and
  // delimiters during the lecturer's three circles. The line break is fixed.
  const space = E(t, 4303.06, 4304.25) - E(t, 4327.11, 4328.33)
  p.forEach((term, i) => (term.x += space * (i < 6 ? -52 : [-12, 18, 19, 21, 53][i - 6])))
  q[2].x += 29 * space
  q[3].x += 64 * space
  const d = [
    4189.11, 4190.56, 4193.26, 4208.98, 4216.39, 4221.9, 4223.42, 4227.21, 4231.12, 4235.32, 4236.39, 4242.68
  ]
  p.forEach((u, i) => item(u, t, i === 2 ? 4206.28 : i === 3 ? 4214.64 : i === 6 ? 4224.13 : d[i], d[i + 1]))
  const seq = eq('s0 sep a0 sep dots', p[1].x, y + 112, 49, t, 4197.04, 4202.81)
  const policy = eq('sim pol', p[1].x, y + 188, 55, t, 4203.25, 4206.76)
  const cl = [4243.09, 4244.24, 4248.63, 4251.87, 4253.67]
  q.forEach((u, i) => item(u, t, cl[i], cl[i + 1]))
  const co = [4255.39, 4256.47, 4258.15, 4259.59, 4260.94, 4262.92]
  z.forEach((u, i) => item(u, t, co[i], co[i + 1]))
  under(bounds(p, 3, 5), t, 4216.77, 4222.68, P)
  under(bounds(q, 1, 2), t, 4269.86, 4273.04, W)
  under(bounds(z, 1, 3), t, 4282.48, 4286.63, G)
  mark({ ...p[6], h: p[6].h + 14 }, t, 4304.25, 4326.37, C, 19)
  mark({ ...p[10], h: p[10].h - 8 }, t, 4309.76, 4326.76, C, 22)
  mark({ ...q[2], x: q[2].x + 5, h: q[2].h - 3, w: q[2].w + 5 }, t, 4311.51, 4327.11, C, 23)
  under(bounds(p, 6, 10), t, 4328.43, 4332.71, W)
  under(bounds(q, 1, 2), t, 4332.48, 4335.38, W)
  return { p, q, z }
}
function logs(t) {
  const u = E(t, 4366.8, 4370.85),
    space = E(t, 4368.57, 4370.27)
  const q = row(unsimplified, 960, 651 - 403 * u, 80, 1708 - 64 * space)
  q.forEach((term, i) => (term.x += space * (i < 5 ? -48 : i > 7 ? 34 : 0)))
  const ts = [
    4321.31, 4322.06, 4323.96, 4325.58, 4337.34, 4338.78, 4339.53, 4340.46, 4349.56, 4351.42, 4352.38,
    4354.77, 4358.45, 4359.49, 4360.22, 4360.97, 4362.91, 4364.18, 4365.02, 4365.59, 4366.1
  ]
  q.forEach((m, i) => item(m, t, i === 3 ? 4335.17 : i === 7 ? 4344.02 : ts[i], ts[i + 1]))
  const term = bounds(q, 5, 7)
  mark({ ...term, x: term.x - 7, w: term.w + 26, h: term.h + 76 }, t, 4370.27, 4416.22, C, 16)
  under(q[7], t, 4377.6, 4381.79, L)
  under(q[3], t, 4383.1, 4386.67, P)
  const d = E(t, 4387.92, 4389.47),
    r = E(t, 4389.34, 4390.37)
  const { x, y, w } = term
  line(x - 0.46 * w, y - 60, x + (0.92 * d - 0.46) * w, y - 60 + 115 * d, C, 4.5, d)
  line(x - 0.46 * w, y + 52, x + (0.92 * r - 0.46) * w, y + 52 - 105 * r, C, 4.2, r)
  under(bounds(q, 9, 11), t, 4391.23, 4394.21, Y)
  return q
}
function finish(t) {
  const h = E(t, 4412.9, 4418.73),
    k = win(t, 4469.01, 4574.12, 3.34)
  const q = row(formula, 960, 445 + 204 * (1 - h) - 202 * k, 75 - 5 * k, 1705)
  const small = row(formula.split(' ').slice(2).join(' '), 960, 649, 75, 1705)
  const d = [
    4394.82, 4395, 4395.91, 4396.55, 4396.94, 4397.37, 4398.14, 4398.59, 4399.28, 4401.72, 4402.07, 4404.71,
    4405.7, 4406.37, 4407.33, 4408.33, 4409.09, 4410.04
  ]
  q.slice(2).forEach((u, i) => {
    const z = small[i]
    item(
      { ...u, x: mix(z.x, u.x, E(t, 4412.9, 4416.32)), y: mix(z.y, u.y, h), s: mix(z.s, u.s, h) },
      t,
      d[i],
      d[i + 1]
    )
  })
  for (const i of [0, 1])
    item({ ...q[i], y: q[i].y + 204 * (1 - h) }, t, 4415.55 + 0.36 * i, 4417.73 + 0.49 * i)
  under(bounds(q, 6, 9), t, 4429.79, 4434.64, P)
  under(bounds(q, 13, 15), t, 4431.29, 4435.56, G)
  under(q[11], t, 4467.02, 4469.16, W)
  under(q[3], t, 4487.53, 4490.67, W)
  under(q[3], t, 4525.9, 4529.33, W)
  if (k > 0) scope(k, () => examples(t))
  return q
}
function examples(t) {
  const h = E(t, 4500.89, 4504.25)
  const p = row('s0 sep a0 sep s1 sep a1 sep dots', 960 + 67 * h, 563 - 71 * h, 91 - 17 * h)
  render(p, t, 4474.25, 4479.07)
  under(bounds(p, 0, 2), t, 4487.4, 4490.76, C)
  under(bounds(p), t, 4492.42, 4498.63, W)
  const k = E(t, 4518.81, 4525.36)
  if (t > 4504.27 && k < 1)
    scope(1 - k, () => {
      const n = row('ndraw eq pone sep five sep ten', 960, 676, 79)
      render(n.slice(0, 3), t, 4504.38, 4505.85)
      render(n.slice(3), t, 4506.05, 4507.57)
    })
  if (t > 4520.26)
    scope(k, () => {
      put('xseq', p[0].x - 133, 495, 74, t, 4521.69, 4524.55)
      put('vclose', p[8].x + 60, 495, 74, t, 4524.05, 4524.8)
      const e = eq('nf nsum score mul fval', 960, 709, 81, t, 4524.82, 4531.68)
      under(bounds(e, 0, 1), t, 4530.58, 4535.07, Y)
      under(e[2], t, 4537.34, 4541.29, P)
    })
}
function draw(t) {
  if (t < 4187.67) scope(1 - E(t, 4184.71, 4187.65), () => xform(t))
  if (t > 4172.83 && t < 4319) scope(1 - E(t, 4314.88, 4318.77), () => header(t))
  if (t > 4188.9 && t < 4367.5) scope(1 - E(t, 4362.68, 4367.36), () => breakdown(t))
  if (t > 4320.95 && t < 4416.22) scope(1 - E(t, 4412.44, 4416.21), () => logs(t))
  if (t > 4394.79) finish(t)
}
module.exports = { init, draw, finish }
