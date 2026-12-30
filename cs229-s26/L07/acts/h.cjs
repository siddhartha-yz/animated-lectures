'use strict'
// Spring 2026, L07: follow both corrections on the whiteboard, then
// carry the same inner activations through the two independent insertions.
const {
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
  glyph,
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
  pen
} = require('./neurons.cjs')
async function init() {
  await load({
    z: ['z', C],
    mm: ['\\mathrm{MM}', Y],
    ma: ['W', Y],
    m1: ['W^{[1]}', Y],
    m2: ['W^{[2]}', Y],
    hcount: ['2,\\,3,\\,L', W],
    hrt: ['\\mathrm{R}', G],
    hes: ['\\mathrm{es}', G],
    hr: ['\\mathrm{Res}', G],
    hs: ['\\mathrm{Residual}', G],
    hn: ['\\mathrm{network}', G],
    hb: ['\\mathrm{block}', G],
    hp: ['\\mathrm{Suppose}', W],
    hrn: ['\\mathrm{ResNet}', G],
    hrough: ['\\mathrm{roughly}', W],
    he: ['\\approx', W],
    hmlp: ['\\mathrm{MLP}', W],
    hf: ['\\sigma(\\cdot)', B],
    h3: ['3', W],
    hl: ['L', W]
  })
}
function marks(t, z, times, d = 0.7, a = 1) {
  z.forEach((o, i) => ink(o, t, times[i], Array.isArray(d) ? d[i] : d, a))
  return z
}
function chain(t) {
  const s = E(t, 3928.2, 3931.3),
    drop = E(t, 3945, 3949.65),
    stretch = E(t, 3953.1, 3965)
  const y = mix(mix(287, 434, s), 548, drop),
    x0 = mix(331, 247, stretch),
    inc = mix(309, 283, stretch)
  const seq = ['z', 'mm', 'sig', 'mm', 'sig', 'plus']
  const points = seq.map((n, j) => get(n, x0 + j * inc, y, n === 'mm' ? 78 : 90))
  points.forEach((o, j) => {
    let start = [0, 0, 0, 0, 0, 3966][j]
    if (j) {
      const b = points[j - 1]
      pen(b.x + b.w / 2 + 29, y, o.x - o.w / 2 - 29, y, t, j === 5 ? 3965.2 : 0, 0.85, light, 4, 17)
    }
    if (j === 5) ring(o.x, y, 53, W, 3.7, 1, E(t, 3965.82, 3966.72))
    ink(o, t, start, 0.69)
    if (j === 1 || j === 3) {
      const n = span(o, points[j + 1])
      under(o, t, 3901.8 + 0.78 * j, 3907 + 0.19 * j, Y)
      under(n, t, 3941.8 + 0.51 * j, 3947.1 + 0.38 * j, B)
      under(n, t, j === 1 ? 3959.06 : 3955.55, j === 1 ? 3964.8 : 3959.56, Y)
      const p = E(t, 3983.62 + (j === 1 ? 2.2 : 0), 3984.63 + (j === 1 ? 2.2 : 0))
      glyph(j === 1 ? 'm1' : 'm2', o.x, y - 122, 61, t, 3983.62 + (j === 1 ? 2.2 : 0), 1.14, p)
    }
  })
  const a = points[0].x,
    b = points[5].x
  const u = [
    [a, y + 47],
    [a, y + 215],
    [b, y + 215],
    [b, y + 60]
  ]
  track(u, t, 3966.55, 4050, 1.83, C, 5.6)
  if (t > 3967.55) {
    const p = E(t, 3967.56, 3969.21)
    glyph('z', mix(a + 79, b - 84, p), y + 184 + 166 * p * (1 - p), 73, t, 3967.56, 0.55)
  }
  for (let j of [0, 5])
    scribble(points[j], t, j ? 3979.89 : 3977.9, 3983.5, 0.66, C, j ? 36 : 25, j ? 33 : 22)
  scope(1 - E(t, 3896.67, 3899.22), () => {
    const h = span(points[1], points[4])
    brace(h.x, y + 110, h.w, 33, light, 1)
    glyph('hmlp', h.x, y + 207, 55, t, 0)
  })
  scope(1 - E(t, 3928.25, 3931.31), () => {
    const a = row(t, 960, 666, 87, 'mm o z c eq ma z plus b', 0, 0.1, 0.9, 1, 0.12)
    for (let j of [0, 5, 6, 8]) under(a[j], t, 3901.36 + 0.07 * j, 3904.99, Y)
    for (let j of [2, 4]) scribble(points[j], t, 3904.8 + 0.28 * j, 3909.1, 0.89, B)
    const n = span(points[1], points[2])
    outline(n, t, 3910.1, 3916.32, 0.83, C, 29, 39)
    outline(span(points[3], points[4]), t, 3911.4, 3916.32, 0.89, C, 29, 39)
  })
  const name = row(
    t,
    960,
    mix(722, 781, drop),
    61,
    'hs hn',
    3931.08,
    2.15,
    2.16,
    1 - E(t, 3944.88, 3948.09),
    0.26
  )
  under(span(...name), t, 3935.43, 3941.16, G)
}
const nested = 'sig o mm o sig o mm o z c c c c'
function definition(t) {
  const slide = E(t, 3993.71, 3996.03),
    small = E(t, 4064.97, 4068.5)
  const z = layout(
    960,
    mix(mix(233, 173, slide), 125, small),
    mix(82, 69, small),
    'hr o z c eq ' + nested + ' plus z',
    0.088
  )
  const times = [
    3949.68, 3950.59, 3950.96, 3951.45, 3953.08, 3955.58, 3956.19, 3956.65, 3957.75, 3958.79, 3959.42,
    3959.75, 3960.72, 3961.16, 3961.97, 3962.35, 3962.76, 3963.15, 3965.95, 3967.17
  ]
  marks(
    t,
    z,
    times,
    [
      1.05, 0.47, 0.48, 0.48, 0.59, 0.7, 0.54, 1.16, 0.48, 0.62, 0.47, 1.01, 0.51, 0.53, 0.47, 0.48, 0.47,
      0.51, 0.72, 0.6
    ]
  )
  for (let j of [2, 13, 19]) {
    under(z[j], t, 3967.11, 3971.23, C)
    under(z[j], t, 3975.2, 3983.27, C)
    under(z[j], t, 4015.7, 4020.28, C)
  }
  for (let j of [7, 11]) under(z[j], t, 3983.38 + (j === 7 ? 0 : 2.45), 3992.5, Y)
  under(span(...z.slice(0, 4)), t, 3992.95, 3996.09, G)
  under(span(...z.slice(5, 18)), t, 4065.43, 4069.1, B)
  outline(z[2], t, 4080.54, 4087.37, 0.82, C, 3.5, 15)
  under(span(...z.slice(5)), t, 4131, 4134.57, G)
  under(span(...z.slice(5, 9)), t, 4134.25, 4142.6, B)
  under(span(...z.slice(9, 16)), t, 4138.24, 4142.7, B)
  return z
}
function stack(t, head) {
  const n = span(...head.slice(0, 4)),
    y = 321
  const d = layout(n.x + 62, y, 57, 'hs hb', 0.22)
  marks(t, d, [3996.21, 3998.74], [2.57, 1.98])
  pen(n.x, y - 44, n.x, 242, t, 4026.77, 1.23, G, 4, 15)
  under(span(...d), t, 4001.8, 4008.6, G)
  const a = layout(960, 643, 83, 'hr o hr o dots o hr o mm o x c c c c c', 0.094)
  const q = layout(960, 501, 62, 'hrough hrn', 0.22)
  marks(t, q, [4029.5, 4032.67], [3.25, 3.15])
  marks(
    t,
    a,
    [
      4036.91, 4038.07, 4038.55, 4039.63, 4040.05, 4041.28, 4041.73, 4043.11, 4044.15, 4045.71, 4046.38,
      4047.45, 4047.86, 4048.17, 4048.49, 4048.81
    ],
    [1.3, 0.65, 1.2, 0.63, 0.91, 0.55, 1.44, 0.71, 1.59, 0.69, 0.95, 0.47, 0.43, 0.41, 0.4, 0.4]
  )
  under(a[10], t, 4048.84, 4051.42, C)
  under(span(...a.slice(8, 12)), t, 4050.59, 4054.74, Y)
  for (const [i, j] of [6, 2, 0].entries()) under(a[j], t, 4053.9 + i * 0.55, 4057.25, G)
  for (const [i, j] of [6, 2, 0].entries()) under(a[j], t, 4060.25 + i * 0.65, 4064.7, G)
  under(span(...a), t, 4056.97, 4060.48, light, 1.14)
}
function algebra(t) {
  const top = layout(960, 303, 76, 'hp z he y', 0.28)
  under(top[3], t, 4079.99, 4082.57, G)
  under(top[1], t, 4081.11, 4088.16, C)
  under(span(...top.slice(1)), t, 4089.67, 4098.92, C)
  under(span(...top.slice(1)), t, 4274.32, 4279.1, C)
  const first = 'y minus z eq sig o mm o z c c',
    second = 'y eq sig o mm o z c c plus z'
  const A = layout(960, 499, 84, first, 0.098),
    B0 = layout(960, 737, 84, second, 0.098)
  const U = layout(960, 499, 81, 'y minus z eq ' + nested, 0.098),
    D = layout(960, 737, 81, 'y eq ' + nested + ' plus z', 0.098)
  const ins = [E(t, 4139.21, 4140.43), E(t, 4143.38, 4144.57)]
  const us = A.map((o, j) => move(o, U[j < 4 ? j : j + 4], ins[0])),
    ds = B0.map((o, j) => move(o, D[j < 2 ? j : j < 9 ? j + 4 : j + 6], ins[1]))
  const m = E(t, 4113.61, 4115.56)
  const diff = us.slice(0, 4).map((o, j) => ({ ...o, x: o.x + 183 * (1 - m) }))
  const bad = diff.slice(0, 3).map((o, j) => ({ ...o, key: ['z', 'minus', 'y'][j] }))
  marks(t, bad, [4099.62, 4100.05, 4100.38], 0.46, 1 - E(t, 4103.04, 4103.93))
  marks(t, diff, [4104.56, 4105.04, 4105.41, 4100.85], 0.5)
  const tmp = layout(960, 499, 84, 'hrt hes o z c', 0.05)
  const xx = diff[3].x + 72 + tmp[0].w / 2 - tmp[0].x
  marks(
    t,
    tmp.map(o => ({ ...o, x: o.x + xx })),
    [4101.39, 4106.28, 4107.01, 4107.41, 4107.89],
    [0.79, 0.79, 0.41, 0.44, 0.51],
    1 - E(t, 4113.48, 4114.51)
  )
  marks(
    t,
    us.slice(4),
    [4115.17, 4115.76, 4116.15, 4117.31, 4117.77, 4118.15, 4118.48],
    [0.66, 0.54, 1.15, 0.45, 0.51, 0.48, 0.43]
  )
  pen(us[10].x + 50, 499, us[10].x + 94, 499, t, 4119.59, 0.39, W, 5, 0, 1 - E(t, 4120.16, 4120.58))
  under(span(...diff.slice(1, 3)), t, 4122.54, 4126.65, C)
  marks(
    t,
    ds.slice(0, 9),
    [4125.13, 4125.89, 4126.38, 4126.87, 4127.22, 4128.1, 4128.5, 4128.98, 4129.25],
    [0.67, 0.59, 0.64, 0.41, 0.97, 0.46, 0.51, 0.38, 0.38]
  )
  // Move only the subtracted term into the margin, avoiding both equations.
  const f = E(t, 4126.34, 4129.68)
  if (t > 4126.34 && t < 4129.68) {
    const p = {
      ...move(diff[2], ds[10], f),
      y: mix(623, 737, E(f, 0.86, 1)) - 124 * (1 - E(t, 4126.34, 4126.8))
    }
    ink(p, t, 0, 1, win(t, 4126.5, 4129.68, 0.37))
  }
  marks(t, ds.slice(-2), [4129.5, 4129.88], [0.44, 0.51])
  for (const [j, z] of [U, D].entries()) {
    const a = j ? 4144.22 : 4140.29,
      k = j ? 2 : 4
    marks(t, z.slice(k, k + 4), [a, a + 0.55, a + 0.94, a + 2.07], [0.64, 0.48, 1.16, 0.5])
    marks(t, z.slice(k + 11, k + 13), [a + 2.53, a + 2.92], [0.5, 0.46])
  }
  const rhs = span(...U.slice(4))
  under(span(...ds.slice(2)), t, 4130.57, 4134.27, G)
  under(span(...us.slice(4)), t, 4135.37, 4139.66, B)
  under(span(...ds.slice(2, 9)), t, 4142.34, 4144.4, B)
  if (t < 4148) return
  under(span(...U.slice(4, 8)), t, 4158.23, 4163.57, B)
  under(span(...U.slice(8, 15)), t, 4159.57, 4163.57, B)
  const a = win(t, 4163.18, 4171.41, 0.58)
  if (a) {
    const nums = row(t, 960, 308, 73, 'hcount', 4163.4, 0.4, 2.05, a, 0.18)
    under({ ...nums[0], x: nums[0].x - 49, w: nums[0].w - 98 }, t, 4165.73, 4171.27, G)
  }
  under(rhs, t, 4179.68, 4184.84, B)
  under({ ...span(...U), y: 511 }, t, 4188.61, 4310, W, 0.87)
  const x = span(...U).x
  pen(x - 7, 595, x - 7, 646, t, 4192.28, 0.46, W, 4)
  pen(x + 7, 595, x + 7, 646, t, 4192.69, 0.42, W, 4)
  pen(x - 23, 632, x, 660, t, 4192.96, 0.26, W, 4)
  pen(x, 660, x + 23, 632, t, 4193.19, 0.25, W, 4)
  const lhs = span(...U.slice(0, 3))
  for (const [a, b] of [
    [4190, 4193.5],
    [4201, 4206.6],
    [4264.14, 4269.76],
    [4276.68, 4280.76],
    [4287.23, 4290.15]
  ])
    outline(lhs, t, a, b, 0.71, G, 5, 13)
  const tail = span(...D.slice(-2))
  for (const [a, b] of [
    [4206.64, 4209.42],
    [4213.57, 4218.11],
    [4230.2, 4239.94]
  ])
    under(tail, t, a, b, C)
  under(span(...D.slice(2, -2)), t, 4227.75, 4230.35, B)
  under(top[3], t, 4281.38, 4287.3, G)
  for (let j of [4, 8])
    outline(span(...U.slice(j, j + 4)), t, 4290.21 + (j - 4) * 0.2, 4294.65, 0.68, B, 3.9, 20)
}
function draw(t) {
  if (t < 3996.22) scope(1 - E(t, 3993.29, 3996.22), () => chain(t))
  if (t < 3949) return
  const z = definition(t)
  if (t < 4069) scope(1 - E(t, 4065.11, 4068.79), () => stack(t, z))
  if (t >= 4074)
    scope(1 - win(t, 4162.83, 4171.96, 0.54), () => {
      marks(
        t,
        layout(960, 303, 76, 'hp z he y', 0.28),
        [4074.24, 4077.58, 4078.33, 4079.05],
        [3.16, 0.72, 0.72, 0.72]
      )
    })
  if (t >= 4074) algebra(t)
}
module.exports = { init, draw }
