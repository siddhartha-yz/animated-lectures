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
const { J, base, first, second, specialization } = require('./j.cjs')
const F = {
  ...J,
  pAB: ['P(x,y)', Y],
  qAB: ['Q(x,y)', C],
  pAgB: ['P(x\\mid y)', Y],
  qAgB: ['Q(x\\mid y)', C],
  pB: ['P(y)', Y],
  qB: ['Q(y)', C],
  pA: ['P(x)', Y],
  qA: ['Q(x)', C],
  py: ['\\mathbb E_{P(y)}', Y, 0.213],
  ppath: ['P(x_1,\\dots,x_T)', Y],
  qpath: ['Q(x_1,\\dots,x_T)', C],
  p12: ['P(x_1\\mid x_2)', Y],
  q12: ['Q(x_1\\mid x_2)', C],
  p23: ['P(x_2\\mid x_3)', Y],
  q23: ['Q(x_2\\mid x_3)', C],
  pT: ['P(x_T)', Y],
  qT: ['Q(x_T)', C],
  pe2: ['\\mathbb E_{P(x_2)}', Y, 0.206],
  pe3: ['\\mathbb E_{P(x_3)}', Y, 0.206],
  tmpcond: ['p(x_{1:T}\\mid x_0)', Y],
  kq: ['q(x_{t-1}\\mid x_t,x_0)', C],
  ksum: ['\\sum_{t=2}^{T}', W, 0.025],
  kT: ['q(x_T\\mid x_0)', C],
  kPT: ['p_\\theta(x_T)', Y],
  kqx: ['q(x_{t-1}\\mid x_t)', C],
  kp: ['p', Y],
  ko: ['(x_{1:T}\\mid x_0)', C],
  kote: ['(x_{1:T}\\mid x_0)', Y]
}
const orig = 'jKL left pAB jsep qAB right'
const cond = 'eq py lsq jKL left pAgB jsep qAgB right rsq plus jKL left pB jsep qB right'
const long = 'jKL left ppath jsep qpath right'
const st1 = 'eq pe2 lsq jKL left p12 jsep q12 right rsq'
const st2 = 'plus pe3 lsq jKL left p23 jsep q23 right rsq'
const end = 'plus dots plus jKL left pT jsep qT right'
const current = 'jKL left jqp jsep jpp right'
const next = 'eq ksum jeq lsq jKL left kq jsep pstep right rsq'
const tail = 'plus jKL left kT jsep kPT right'
async function init() {
  await load(F)
}
function group(t, p, times) {
  if (p.length !== times.length) throw Error([p.map(v => v.k), times.length])
  p.forEach((a, i) => {
    if (times[i]) item(a, t, ...times[i])
  })
}
function opening(t) {
  const { u, hl, draw, add, span } = view(t)
  const r = E(t, 4020.5, 4026.61),
    s = E(t, 4040.36, 4045.17),
    v = E(t, 4088.51, 4096.14)
  const p = row(base, 960, 144, 66, 1722)
  const f = row(first, 960, 398, 73, 1699),
    g = row(second, 1079, 635, 73, 1499)
  scope(1 - E(r, 0, 0.36), () => {
    render(p)
    render(f)
    item(g[0])
    under(bounds(f), t, 3993.96, 3998.71, G)
    under(bounds(p), t, 4004.63, 4010.79, C)
    under(bounds(f), t, 4012.21, 4017.72, Y)
  })
  const k = E(r, 0.36, 1),
    h = E(t, 4052.83, 4057.87)
  const z = row(current, 960, 406 - 197 * h, 84 - 14 * h)
  if (v < 1)
    scope(1 - E(v, 0, 0.59), () => {
      z.forEach((a, i) => move(g[i + 1], a, k))
      hl(z[2], 1303.67, 1305.28, C)
      hl(z[4], 1303.79, 1305.37, Y)
      hl(bounds(z), 1305.1, 1306.47, W)
    })
  if (r > 0 && s < 1)
    scope(E(r, 0.76, 1) * (1 - s), () => {
      const m = add('x1 comma jdot comma xT', 960, 666, 72, 1304.18, 1304.92)
      brace(960, 566, 637, -35, P, u(1304.27, 1304.79))
    })
  // Write only the object being decomposed, keep it visible as the
  // lecturer pauses at the new formula and works out the notation.
}
function basic(t) {
  const { u, hl, draw, add, span } = view(t)
  const a = E(t, 4087.77, 4095.57),
    r = E(t, 4136.72, 4140.31),
    b = E(t, 4156.87, 4160.94),
    z = E(t, 4210.89, 4215.88)
  if (b >= 1 && z === 0) return
  const j = r
  scope((1 - E(b, 0, 0.52) + E(z, 0.84, 1)) * (1 - E(t, 4227.98, 4229.49)), () => {
    const top = row(orig, 960, 516 - 252 * a - 134 * j, 92 - 24 * j)
    group(t, top, [
      [4060.09, 4061.03],
      [4061.08, 4061.63],
      [4088.86, 4092.54],
      [4092.55, 4092.98],
      [4093.02, 4095.31],
      [4095.32, 4095.79]
    ])
    hl(top[2], 1315.39, 1316.83, Y)
    hl(top[4], 1316.09, 1317.72, C)
    const w = row(cond, 960, 555 - 234 * j, 66 - 9 * j, 1738)
    group(t, w, [
      [4109.85, 4110.48],
      [4109.95, 4112.13],
      [4111.71, 4112.22],
      [4110.45, 4111.42],
      [4111.43, 4111.78],
      [4111.89, 4114.93],
      [4115.03, 4115.77],
      null,
      [4117.83, 4118.8],
      [4118.8, 4119.22],
      [4119.22, 4119.79],
      [4119.83, 4120.61],
      [4120.68, 4120.91],
      null,
      [4122.68, 4123.27],
      null,
      [4136.33, 4136.9]
    ])
    // The board is wiped once near the conditional Q before the two
    // marginal arguments are corrected. Do not silently skip either step.
    item(w[7], t, 4115.81, 4117.99, 1 - E(t, 4126.96, 4127.83))
    item(w[7], t, 4129.79, 4131.12)
    const oldP = { ...w[13], k: 'pA' },
      oldQ = { ...w[15], k: 'qA' }
    item(oldP, t, 4121.03, 4122.63, 1 - E(t, 4133.13, 4134.13))
    item(oldQ, t, 4123.31, 4125.1, 1 - E(t, 4132.46, 4133.22))
    item(w[13], t, 4134.18, 4135.19)
    item(w[15], t, 4135.22, 4136.33)
    if (t > 4211) {
      under(bounds(w), t, 4215.91, 4223.13, W)
      under(bounds(w, 1, 9), t, 4224.21, 4227.3, Y)
    }
  })
}
function sequences(t) {
  const { u, hl, add, draw, span } = view(t)
  const r = E(t, 4156.92, 4161.87),
    h = E(t, 4210.89, 4215.88),
    l = E(t, 4223.22, 4225.47),
    z = E(t, 4228.29, 4233.55)
  const y = 494 - 365 * E(r, 0.42, 1) + 424 * h - 418 * E(z, 0.29, 1)
  const top = row(long, 960, y, 71 + 3 * r - 8 * h)
  group(t, top, [
    [4139.37, 4140.31],
    [4140.32, 4140.55],
    [4140.61, 4144.29],
    [4144.31, 4144.91],
    [4144.94, 4148.37],
    [4148.41, 4148.87]
  ])
  const w = E(t, 4151.25, 4156.68)
  if (r < 1)
    scope(1 - r, () => {
      eq('x1 comma jdot comma xT', 743, 718, 62, t, 4150.26, 4153.39)
      note('Markov chain', 1247, 718, 51, W, t, 4153.51, 4156.84)
      hl(top[2], 1323, 1324, Y)
      hl(top[4], 1323, 1324, C)
    })
  if (r > 0 && h < 1)
    scope(E(r, 0.64, 1) * (1 - E(h, 0, 0.4)), () => {
      const p = row(st1, 838, 328, 70),
        q = row(st2, 983, 533, 70),
        d = row(end, 1160, 740, 70)
      group(t, p, [
        [4160.06, 4160.33],
        [4159.92, 4161.49],
        [4160.97, 4161.42],
        [4160.34, 4161.04],
        [4161.04, 4161.33],
        [4161.44, 4164.04],
        [4164.21, 4165.19],
        null,
        [4172.94, 4173.21],
        [4173.04, 4173.51]
      ])
      item({ ...p[7], k: 'p12' }, t, 4165.28, 4168.3, 1 - E(t, 4168.16, 4168.91))
      item(p[7], t, 4168.54, 4172.94)
      group(t, q, [
        [4173.31, 4173.78],
        [4173.62, 4175.1],
        [4175.09, 4175.53],
        [4176.28, 4177.29],
        [4177.33, 4177.82],
        [4177.88, 4181.76],
        [4181.81, 4183.27],
        [4183.3, 4187.63],
        [4187.71, 4187.98],
        [4187.93, 4188.37]
      ])
      group(t, d, [
        [4188.17, 4188.76],
        [4188.77, 4189.43],
        [4195.63, 4196.2],
        [4196.22, 4196.84],
        [4196.86, 4197.02],
        [4197.03, 4198.68],
        [4198.7, 4199.08],
        [4199.09, 4200.81],
        [4200.82, 4201.07]
      ])
      hl({ ...bounds(p), y: bounds(p).y + 13 }, 1327, 1328.29, Y)
      hl({ ...bounds(q), y: bounds(q).y + 13 }, 1328.15, 1329.26, C)
      under(bounds(d, 3), t, 4200.86, 4206.35, C)
      under(bounds(top), t, 4208.16, 4210.97, W)
    })
  under(bounds(top), t, 4223.21, 4228.48, C)
  if (z > 0) {
    const p = eq(current, 960, 596, 74, t, -1, 0, E(z, 0.71, 1))
    under(bounds(top), t, 4245.91, 4248.96, W)
    under(bounds(p), t, 4249.12, 4253.78, C)
    const v = E(t, 4233.58, 4240.01)
    const A = E(t, 4232.04, 4235.54) * (1 - E(t, 4248.96, 4253.68))
    bezier(top[2].x, 233, p[2].x, 504, v, C, -63, A)
    bezier(top[4].x, 233, p[4].x, 504, E(t, 4237.68, 4243.14), Y, 63, A)
  }
}
function applied(t) {
  const { u, hl, add, draw, span } = view(t)
  const r = E(t, 4277.91, 4282.41),
    s = E(t, 4323.81, 4326.17) - E(t, 4336.17, 4339.97)
  const a = E(t, 4253.67, 4256.05)
  const p = eq(long, 960, 135, 66, t, -1, 0, 1 - E(r, 0, 0.51) + E(s, 0.63, 1))
  if (a < 1) eq(current, 960, 596, 74, t, -1, 0, 1 - a)
  const y = 391 - 247 * E(r, 0.27, 1) + 148 * s
  const f = row(current, 960, y, 74 - 11 * s)
  const g = row(next, 960, 425 + 100 * s, 66 - 9 * s, 1753)
  const h = row(tail, 1058, 704 + 28 * s, 69 - 8 * s)
  group(t, f, [
    [4255.61, 4257.17],
    [4257.2, 4257.86],
    null,
    [4273.04, 4273.68],
    [4273.69, 4277.42],
    [4277.51, 4277.98]
  ])
  if (t > 4257) {
    const pos = f[2],
      l = pos.x - pos.w * 0.43,
      x = pos.x + pos.w * 0.073
    const fix = E(t, 4270.66, 4271.48)
    put('kp', l, y + 5, 76, t, 4258.16, 4259.09, 1 - fix)
    put('kote', x, y, 73, t, 4261.49, 4265.09, 1 - E(t, 4271.27, 4271.67))

    item(pos, t, 4271.53, 4272.97)
    under(f[2], t, 4266.29, 4271.15, Y)
  }
  group(t, g, [
    [4282.8, 4283.81],
    [4288.13, 4291.02],
    [4290.77, 4292.67],
    [4292.61, 4293.05],
    [4291.21, 4292.39],
    [4292.49, 4292.86],
    [4293.32, 4300.84],
    [4300.92, 4301.72],
    [4301.89, 4306.77],
    [4306.84, 4307.1],
    [4306.95, 4307.75]
  ])
  group(t, h, [
    [4308.26, 4308.93],
    [4309.76, 4310.73],
    [4310.81, 4311.17],
    [4311.21, 4317.43],
    [4317.44, 4318.84],
    [4318.96, 4322.63],
    [4322.77, 4323.78]
  ])
  under(f[2], t, 4324.82, 4332.53, C)
  under(p[2], t, 4326.12, 4332.53, Y)
  under(f[4], t, 4332.91, 4338.01, Y)
  under(p[4], t, 4334.12, 4337.29, C)
  if (s > 0) {
    bezier(f[2].x - 104, y - 49, p[2].x - 93, 199, E(t, 4325.26, 4326.78), C, 19, win(t, 4325.1, 4332.59))
    bezier(f[4].x + 98, y - 51, p[4].x + 141, 199, E(t, 4333.34, 4335.63), Y, -21, win(t, 4333.23, 4337.22))
  }
  under(g[1], t, 4338.09, 4342.07, W)
  under(bounds(g, 4, 9), t, 4340.91, 4343.18, W)
  under(bounds(f), t, 4343.3, 4346.07, W)
  under(g[1], t, 4345.91, 4348.95, W)
  under(bounds(g, 4, 9), t, 4348.72, 4356.32, W)
  return { f, g, h }
}
function comparison(t) {
  const { u, hl, add, draw, span } = view(t)
  const a = E(t, 4378.87, 4383.53)
  const b = E(t, 4407.14, 4410.19) - E(t, 4411.73, 4414.37)
  const v = E(t, 4432.41, 4443.21)
  const f = row(current, 960, 144, 74)
  const g = row(next, 960, 425 - 255 * a, 66, 1753)
  const h = row(tail, 1058, 704, 69)
  if (a < 1)
    scope(1 - E(a, 0, 0.39), () => {
      render(f)
      render(h)
    })
  if (a < 1) render(g.slice(0, 4), 1, -1, 0, 1 - E(a, 0, 0.43))
  item(g[10], 1, -1, 0, 1 - E(a, 0, 0.43))
  const m = E(a, 0.34, 1)
  const pair = row('jKL left kq jsep pstep right', 960, 170 + 163 * E(v, 0.64, 1), 78, 1720)
  for (let i = 4; i <= 9; i++) {
    const k = pair[i - 4],
      j = g[i]
    for (let v of ['x', 'y', 's', 'w', 'h']) j[v] = mix(j[v], k[v], m)
    item(j)
  }
  under(g[8], t, 4359.43, 4431.65, Y)
  under(g[6], t, 4362.41, 4431.65, C)
  if (a <= 0) {
    under({ ...g[6], x: g[6].x + 0.355 * g[6].w, w: 0.18 * g[6].w }, t, 4374.29, 4378.86, G)
    return
  }
  // Same path as the opening and the ELBO. These states illustrate
  // conditioning on an observation, not a deterministic reconstruction.
  const A = E(a, 0.66, 1) * (1 - E(v, 0, 0.68))
  const z = E(t, 4392.02, 4393.68) - E(t, 4394.21, 4396.1)
  if (A > 0)
    scope(A * (1 - E(b, 0, 0.46)), () => {
      const y = 538,
        xd = 365,
        xp = 969,
        xt = 1558
      const h = 1 + 0.13 * (u(1373, 1373.54) - u(1374, 1374.52))
      tile(xd, y, 245, 1, 0, 1 - z)
      tile(xp, y, 234 * h, 0.91, 0, 1, 2)
      tile(xt, y, 234, 0.45, 0, 1, 3)
      put('x0', xd, y + 192, 73, t, -1, 0, 1 - z)
      put('xp', xp, y + 192, 73)
      put('xt', xt, y + 192, 73)
      bezier(xd + 136, y - 34, xp - 159, y - 34, E(t, 4382.83, 4385.69), G, 95, 1 - z)
      bezier(xt - 129, y - 32, xp + 150, y - 32, E(t, 4385.56, 4388.66), C, -99)
      bezier(xt - 129, y + 38, xp + 150, y + 38, E(t, 4398.18, 4400.76), Y, 101)
      if (z > 0) put('question', xd, y, 117, t, -1, 0, z)
      under({ ...g[6], x: g[6].x + 0.355 * g[6].w, w: 0.18 * g[6].w }, t, 4423.12, 4428.81, G)
    })
  if (b > 0)
    scope(E(b, 0.54, 1), () => {
      const p = eq(first + ' sub dots', 960, 582, 74)
      under(bounds(p, 3, 12), t, 4407.92, 4412.01, C)
    })
}
function draw(t) {
  if (t < 4096.15) opening(t)
  if (t >= 4059.92 && t < 4230.94) basic(t)
  if (t >= 4139.25 && t < 4253.67) sequences(t)
  if (t >= 4253.67 && t < 4356.48) applied(t)
  if (t >= 4356.48) comparison(t)
}
module.exports = { F, current, next, tail, init, draw }
