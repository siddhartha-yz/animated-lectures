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
  note,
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
  frame,
  at,
  use,
  pass,
  spline,
  per,
  trace,
  path
} = require('./reasoning.cjs')
const { max, min, sin, cos, PI } = Math
const { last: previous } = require('./k.cjs')
const terms = {
  kcomma: [',', W, 0.27],
  k1: ['y_1', Y, 0.08],
  kn: ['y_n', Y, 0.08],
  kd: [T`\ldots`, Y, 0.26],
  lold: [T`\pi_{\theta_{\rm old}}`, Y, 0.09],
  lmid: [T`\mid`, W],
  lh: [T`x,y_{<t}`, C, 0.09],
  ly: [T`y_t`, Y, 0.09],
  lstate: [T`(x,y_{<t})`, C],
  lA: [T`\hat A`, Y],
  lB: [T`B(s_t)`, B],
  lR: [T`R_{\geq t}`, G, 0.06],
  lkl: [T`D_{\rm KL}`, L, 0.06],
  lref: [T`\pi_{\rm ref}`, C, 0.08],
  lsep: [T`\Vert`, W],
  lbeta: [T`\beta`, L],
  lbar: [T`\bar r`, G],
  lavg: [T`\frac18\sum_{i=1}^{8}r^{(i)}`, G, 0.08],
  lone: [T`1`, G],
  lzero: [T`0`, W],
  l18: [T`\frac18`, B],
  l78: [T`\frac78`, G],
  ln8: [T`-\frac18`, P],
  lhalf: [T`0.5`, B],
  lpos: [T`0.5`, G],
  lneg: [T`-0.5`, P],
  lpos8: [T`7/8`, G],
  lneg8: [T`-1/8`, P],
  lAi: [T`\hat A_i`, Y, 0.03],
  lsrc: [T`(18.7)`, M],
  lvar: [T`\frac{R_i-\overline R}{s_R+\epsilon}`, W]
}
for (let i = 1; i <= 8; i++) {
  terms['lo' + i] = ['y^{(' + i + ')}', Y, -0.08]
  terms['lr' + i] = ['r^{(' + i + ')}', G, -0.08]
}
async function init() {
  await load(terms)
}
function ratio(t) {
  const intro = E(t, 4156.94, 4162.92)
  if (t < 4156.94) {
    previous(4142)
    return
  }
  const rise = E(t, 4175.37, 4178.31),
    up = E(t, 4212.6, 4216.24)
  const alg = row('alg alg2', 960, 589 + 81 * intro, 88)
  alg[0].x -= 131
  alg[1].x += 131
  const seq = row('left jx kcomma k1 kcomma kd kcomma kn right', 960, 194, 91)
  scope(1 - intro, () => {
    render(seq)
    put('ret', 960, 388, 79, 1, -1, 0, 1 - E(intro, 0.31, 0.63))
    for (let [i, it] of alg.entries()) {
      spline(
        [
          [960, 451],
          [960, 493],
          [it.x, 480],
          [it.x, 515]
        ],
        1,
        i ? C : Y,
        4
      )
    }
  })
  scope(1 - rise, () => render(alg))
  const y = mix(193, 389, rise) - 121 * up
  const p = row('rr eq', mix(960, 504, rise), y, 89)
  item(p[0], t, 4168.84, 4175.68, E(t, 4173.58, 4176.03))
  item(p[1], t, 4177.83, 4179.45)
  // Stay with the two algorithms during the lecturer's search through his notes.
  if (t < 4176.03)
    eq('nar rets', 960, mix(383, 318, rise), 85, t, 4160.17, 4163.12, 1 - E(t, 4172.53, 4176.03))
  const newX = E(t, 4193.73, 4196.02)
  const x = 1117,
    w = 793,
    sz = 81
  const rule = E(t, 4181.39, 4182.25)
  line(x - w / 2, y, x + w * (rule - 0.5), y, W, 4.3, rule)
  for (let i = 0; i < 2; i++) {
    const yy = y + 98 * (i ? 1 : -1),
      pol = i ? 'lold' : 'pol'
    const orig = row(pol + ' left at lmid st right', x, yy, sz)
    const dest = row(pol + ' left ly lmid lh right', x, yy, sz)
    if (t < 4193.73) render(orig, t, i ? 4182.52 : 4179.39, i ? 4184.26 : 4181.36)
    else {
      for (let j = 0; j < 6; j++) {
        const u = i ? E(t, 4203.25, 4205.15) : newX
        if (j === 2 || j === 4) {
          const wt = i ? 4206.21 : 4197.18
          const mid = j === 2 ? wt : wt + 1.75
          move(orig[j], dest[j], u, 0, 1 - E(t, mid - 0.86, mid))
          item(dest[j], t, mid - 0.08, j === 2 ? wt + 1.31 : wt + 3.62)
        } else move(orig[j], dest[j], u)
      }
    }
    under(orig[2], t, 4188.47, 4191.51, Y)
    under(orig[4], t, 4191.71, 4193.66, C)
  }
  const s = 1 - E(t, 4209.67, 4212.64)
  eq('at eq ly', 590, 700, 75, t, 4188.09, 4191.33, s)
  eq('st eq lstate', 1305, 700, 75, t, 4191.32, 4193.98, s)
}
function advantage(t) {
  const d = E(t, 4231.95, 4235.76),
    r = E(t, 4244.68, 4248.55),
    z = E(t, 4254.71, 4258.39)
  const y = 621 - 275 * r
  const v = row('lA eq lR sub lB', 960, y, 82)
  render(v, t, 4213.12, 4216.64)
  mark({ ...v[4], w: v[4].w - 22 }, t, 4249.47, 4254.73, B)
  if (t < 4244.68) {
    const p = row('alg alg2', 960, 788, 63)
    p[0].x -= 126
    p[1].x += 126
    render(p, t, 4216.18, 4219.14, 1 - E(t, 4229.93, 4232.83))
    eq(
      'sub lbeta lkl left pol lsep lref right',
      960,
      791,
      66,
      t,
      4234.19,
      4238.17,
      1 - E(t, 4241.98, 4244.61)
    )
  }
  const q = v[4]
  const f = 1 - E(t, 4265.79, 4268.51)
  brace(q.x, y + 104, q.w + 12, 27, B, z * f)
  note('value function', q.x, y + 208, 59, B, t, 4259.83, 4262.87, f)
}
function samples(t) {
  const u = E(t, 4271.82, 4274.32)
  const v = E(t, 4277.45, 4280.52)
  const edge = E(t, 4324.37, 4326.49)
  const hide = E(t, 4323.3, 4324.42)

  const a = 215 + 136 * (1 - v),
    b = 683 + 211 * (1 - v)
  const x = row('jx', a, 439, 91)[0]
  item(x, t, 4271.21, 4273.28, 1 - hide)
  note('question', a, 553, 52, C, t, 4277.54, 4279.89, 1 - hide)
  const p = 1436

  for (let i = 0; i < 8; i++) {
    const y = 121 + 91 * i
    const start = i === 0 ? 4280.72 : i === 1 ? 4282.23 : 4283.25 + 0.38 * (i - 2)
    const f = E(t, start, start + 0.83)
    spline(
      [
        [a + 77, 439],
        [a + 148, 439],
        [b - 166, y],
        [b - 101, y]
      ],
      f,
      Y,
      3.55,
      1 - hide
    )
    put('lo' + (i + 1), b, y, 64, t, start + 0.34, start + 1.29, 1 - hide)
    const o = E(t, 4289.91 + 0.54 * i, 4290.76 + 0.54 * i)
    if (o > 0.001) arrow(b + 97, y + 3, b + 97 + 105 * o, y + 3, G, 3, o * (1 - hide), 14)
    const val = row('lr' + (i + 1), 1017, y, 65)[0]
    move(val, { ...val, x: 370, y }, edge, 0, E(t, 4292.86 + 0.4 * i, 4293.94 + 0.4 * i))
    if (i === 0 || i === 1) mark({ x: b + 23, y: y - 17, w: 52, h: 52 }, t, 4286.84 + 0.64 * i, 4289.77, Y, 8)
  }
  if (t < 4326.49) {
    scope(1 - hide, () => {
      const q = E(t, 4296.73, 4298.93)
      if (q > 0.05) arrow(1150, 439, 1150 + 198 * q, 439, G, 4.8, q, 20)
      note('average', 1253, 367, 49, G, t, 4301.2, 4304.4)
    })
    const start = row('lbar', p + 64, 439, 88)[0]
    const to = row('lbar', 1266, 182, 78)[0]
    if (t < 4323.38) item(start, t, 4298.74, 4301.12)
    else move(start, to, edge)
    under(x, t, 4310.37, 4314.24, C)
    mark(start, t, 4315.37, 4319.6, G)
    note('baseline', p + 64, 568, 58, B, t, 4320.38, 4322.32, 1 - hide)
  }
}
function bracket(x, y, w, h, A) {
  for (let i = -1; i <= 1; i += 2) {
    const l = x + (i * w) / 2
    line(l - i * 26, y - h / 2, l, y - h / 2, M, 4, A)
    line(l, y - h / 2, l, y + h / 2, M, 4, A)
    line(l, y + h / 2, l - i * 26, y + h / 2, M, 4, A)
  }
}
function vectors(t) {
  const p = E(t, 4323.38, 4326.49)
  const collapse = E(t, 4330.07, 4333.19)
  const u = E(t, 4345.77, 4348.42)
  const v = E(t, 4364.57, 4367.1)
  const w = E(t, 4388.44, 4391.42)
  const a = 370 + 68 * collapse - 146 * v,
    step = 91 - 4 * v
  const b = 851 - 171 * v
  const y0 = 116 + 13 * v

  for (let i = 0; i < 8; i++) {
    const y = y0 + i * step
    const time = i === 0 ? 4327.37 : 4328.54 + 0.14 * i
    if (t >= 4326.49) put('lr' + (i + 1), 370, y + 5, 65, 1, -1, 0, 1 - E(t, time - 0.52, time + 0.13))
    put(i ? 'lzero' : 'lone', a, y + 4, 64, t, time, time + 0.74)

    const f = E(t, 4348.31 + 0.36 * i, 4349.21 + 0.36 * i)
    const start = 4348.19 + 0.37 * i
    const q = i ? 'lneg8' : 'lpos8'
    if (t >= start) {
      const target = row(q, b, y + 3, 58)[0]

      const y1 = win(t, 4356.83 + 0.3 * i, 4358.01 + 0.3 * i, 0.5)
      if (f > 0.05)
        line(
          a + 95,
          y + 4,
          a + 95 + (b - a - 222) * f,
          y + 4,
          i ? P : G,
          3.2,
          (1 - v) * f * (0.53 + 0.47 * y1)
        )
      item(target, t, start, start + 1.18)
    }
  }
  bracket(a, 439, 149, 745 - 26 * v, E(t, 4328.67, 4330.51))
  bracket(b, 439, 197, 745 - 26 * v, E(t, 4351.99, 4354.03))
  const lx = mix(1266, 1257 + 116 * collapse, collapse)
  if (t >= 4326.49 && t < 4367.1)
    scope(1 - v, () => {
      const parts = row('lbar eq l18', lx, 182, 84)
      const l = row('lbar', 1266, 182, 78)[0]
      move(l, parts[0], E(t, 4330.04, 4330.92))
      item(parts[1], t, 4330.88, 4331.49)
      item(parts[2], t, 4331.37, 4332.34)
      const fa = row('lone sub l18 eq l78', 1375, 418, 81)
      render(fa, t, 4332.71, 4337.56)
      const fb = row('lzero sub l18 eq ln8', 1375, 663, 81)
      render(fb, t, 4338.38, 4341.94)
      under(fa[4], t, 4349.42, 4351.08, G)
      under(fb[4], t, 4351.38, 4353.41, P)
    })
  if (t >= 4365.1) {
    const af = E(t, 4366.13, 4369.31)
    const x = 1239,
      xx = 1618
    bracket(x, 439, 149, 720, af)
    bracket(xx, 439, 240, 720, E(t, 4374.07, 4379.91))
    for (let i = 0; i < 8; i++) {
      const time = i < 4 ? 4366.74 + 0.66 * i : 4369.56 + 0.42 * (i - 4)
      const y = y0 + i * step
      put(i < 4 ? 'lone' : 'lzero', x, y + 3, 64, t, time, time + 0.8)
      const t2 = i < 4 ? 4373.62 + 0.95 * i : 4377.55 + 1.05 * (i - 4)
      put(i < 4 ? 'lpos' : 'lneg', xx, y + 3, 62, t, t2, t2 + 0.88)
    }
    for (let [x1, x2, t0] of [
      [a + 102, b - 124, 4366.47],
      [x + 100, xx - 137, 4372.43]
    ]) {
      const f = E(t, t0, t0 + 1.15)
      if (f > 0.05) arrow(x1, 439, mix(x1, x2, f), 439, W, 4.6, f, 20)
    }
  }
}
function end(t) {
  // Normalize only when he gets to standard deviation, not in the worked examples.
  const d = E(t, 4387.72, 4390.88)
  scope(1, () => {
    c.translate(960, 439 - 104 * d)
    c.scale(1 - 0.27 * d, 1 - 0.27 * d)
    c.translate(-960, -439)
    vectors(t)
  })
  if (d > 0) {
    eq('lAi eq lvar', 960, 739, 78, t, 4389.37, 4394.33)
    put('lsrc', 1453, 739, 52, t, 4394.1, 4396.52)
  }
}
function draw(t) {
  if (t < 4248.55) scope(1 - E(t, 4243.99, 4247.73), () => ratio(t))
  if (t > 4212.4 && t < 4274.37) scope(1 - E(t, 4271.53, 4274.32), () => advantage(t))
  if (t > 4271.82 && t < 4326.49) samples(t)
  if (t >= 4326.49) end(t)
}
module.exports = { draw, init, vectors, end, terms, bracket }
