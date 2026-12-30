'use strict'
// L09, 4176.417–4589.800. Source bSmIGBCoffA, captions 1874–2039.
// Inherits the last three pieces of i. The plotted curve is diagrammatic.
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
  R,
  O,
  M,
  mix,
  E,
  win,
  scope,
  disk,
  line,
  stroke,
  arrow,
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
  en,
  arc,
  loop
} = require('./em.cjs')
const { PI, cos, sin, min, max, abs } = Math
const labels = {
  iEg: [T`\mathbb E[g(x)]`, G],
  le: [T`\le`, Y],
  igE: [T`g(\mathbb E[x])`, G],
  ell: [T`\ell(\theta)`, G],
  log: [T`\log`, W, 0.075],
  p0: [T`P(`, W],
  semi: [';', M, 0.09],
  the: [T`\theta`, G],
  sumz: [T`\sum_z`, P, 0.083],
  sumx: [T`\sum_{i=1}^n`, Y],
  logp: [T`\log P(`, W],
  ppar: [T`P(x;\theta)`, W],
  pxx: [T`P(x,\!`, W],
  xx: ['x', C],
  xxi: [T`x^{(i)}`, C, -0.094],
  ij: [T`\text{i.i.d.}`, Y],
  jmu: [T`\mu_1,\ldots,\mu_k`, Y, 0.082],
  jsig: [T`\sigma_1,\ldots,\sigma_k`, L, 0.083],
  jphi: [T`\phi_1,\ldots,\phi_k`, P],
  tup: [T`\big(`, W],
  tdn: [T`\big)`, W],
  t0: [T`\theta^{(0)}`, W],
  t1: [T`\theta^{(1)}`, Y],
  t2: [T`\theta^{(2)}`, C],
  t: [T`\theta`, W],
  l0: [T`\ell(\theta^{(0)})`, G],
  l1: [T`\ell(\theta^{(1)})`, G],
  L0: [T`L_0(\theta)`, R],
  L1: [T`L_1(\theta)`, B],
  Lt: [T`L_t(\theta)`, R],
  tick: [T`\theta^{(t)}`, G, -0.09],
  next: [T`\theta^{(t+1)}`, Y, -0.09],
  leftT: [T`L_t(\theta^{(t)})`, R],
  rightT: [T`\ell(\theta^{(t)})`, G],
  arg: [T`\underset{\theta}{\arg\max}`, W, 0.24],
  Lsub: [T`L_t`, R],
  vals: [T`\{0,1\}`, W],
  swap: [T`\longmapsto`, M]
}
async function init() {
  await load(labels)
}
function intro(t) {
  const old = 'iEg le igE',
    a = E(t, 4177.19, 4181.44)
  const ex = E(t, 4204.74, 4207.31)
  eq(old, 960, mix(440, 673, a), mix(112, 82, a), t, 4172, 4173, 1 - E(t, 4183.13, 4186.88))
  const list = 'ell eq sumx logp xxi semi the right'
  const xy = row(list, 960, 327 - 98 * ex, 108 - 18 * ex, 1590)
  xy.forEach((p, k) => {
    if (k < 2) p.x -= 27
    else if (k > 2) p.x += 29
  })
  // Bring back just the green likelihood when he asks to draw it.
  const shrink = E(t, 4264.83, 4268.84)
  xy.forEach((p, i) => {
    const born = [4178.4, 4180.4, 4181.32, 4183.33, 4184.95, 4185.12, 4185.48, 4186.56][i]
    if (!i && t >= 4262.93) move(p, row('ell', 1721, 317, 72)[0], shrink, -91)
    else
      item(p, t, born, born + [2.48, 0.9, 2.82, 1.85, 1.32, 0.46, 1.24, 0.68][i], 1 - E(t, 4262.93, 4265.6))
  })
  under(xy[0], t, 4184.37, 4188.42, R)
  under(xy[6], t, 4186.19, 4189.33, R)
  under(xy[4], t, 4187.69, 4191.57, R)
  enclose(xy[2], t, 4191.17, 4204.68, R, 19, 15, 37)
  under(bounds(xy, 3, 7), t, 4203.27, 4212.46, R)
  const v = win(t, 4194.34, 4204.42, 0.85)
  if (v) {
    const rep =
      win(t, 4195.49, 4196.19, 0.33) + win(t, 4196.11, 4197.01, 0.34) + win(t, 4197.91, 4198.96, 0.31)
    put('ij', xy[2].x, 625, 84 + 6 * rep, t, 4194.45, 4195.6, v)
    const p = E(t, 4195.11, 4196.58)
    line(xy[2].x, 493, xy[2].x, 493 + 66 * p, Y, 3, v * p)
  }
  if (t < 4205.48) return
  scope(1 - E(t, 4261.84, 4264.76), () => {
    const spec = 'p0 xx semi the right eq sumz p0 xx comma z semi the right'
    const u = E(t, 4226.86, 4229.29),
      s = 88 - u * 7
    const f = en(
      spec,
      960,
      558 - 77 * u,
      s,
      t,
      [
        4206.1, 4206.84, 4207.22, 4207.48, 4207.94, 4208.24, 4208.61, 4209.34, 4209.97, 4210.25, 4210.67,
        4211.08, 4211.21, 4211.7
      ],
      [0.96, 0.59, 0.42, 0.8, 0.58, 0.56, 1.25, 0.91, 0.6, 0.33, 0.8, 0.37, 0.61, 0.36]
    )
    under(bounds(f, 0, 4), t, 4208.1, 4215.08, R)
    enclose(f[10], t, 4211.82, 4215.23, P, 1.9, 13, 21, 0)
    under(f[6], t, 4222.47, 4226.74, P)
    under(f[11], t, 4230.1, 4233.4, Y)
    const g = en(
      'the eq tup jmu comma jsig comma jphi tdn',
      960,
      709,
      74,
      t,
      [4227.5, 4229.1, 4229.56, 4232.24, 4232.89, 4233.2, 4234.9, 4235.21, 4237.43],
      [1, 0.58, 0.54, 1.29, 0.33, 1.28, 0.36, 1.77, 0.58]
    )
    under(g[0], t, 4237.35, 4242.1, G)
    under(bounds(f, 7, 13), t, 4243.94, 4250.87, P)
    under(g[7], t, 4250.84, 4253.25, P)
    under(bounds(g, 3, 5), t, 4252.57, 4258.24, Y)
    under(xy[0], t, 4258.87, 4261.56, G)
  })
}
// Read from the green stroke and two lower arches at 4290, 4359, 4428 s.
// On the left the surrogate is the parabola less a nonnegative quadratic.
// The cosine descent is bounded below by 1−v²/2, so the same inequality
// holds after the summit. Each new point is the exact surrogate maximizer.
const peak = 0.337,
  k = 6.2,
  h = 11.7
const ask = j => peak - (peak - 0.084) * (h / (k + h)) ** j
const f = u =>
  u < peak
    ? 0.92 - k * (u - peak) ** 2
    : u < 0.69
      ? 0.635 + 0.285 * cos(((u - peak) / (0.69 - peak)) * PI)
      : 0.35 + 8.37 * (u - 0.69) ** 2
const lower = (j, u) => 0.92 - k * (u - peak) ** 2 - h * (u - ask(j)) ** 2
function plot(t) {
  const shrink = E(t, 4372.67, 4376.43)
  const x = mix(154, 117, shrink),
    w = mix(1557, 1020, shrink),
    y = mix(637, 505, shrink),
    scale = mix(458, 354, shrink)
  const pt = (u, v) => [x + w * u, y - scale * v]
  function trace(fn, a, b, col, p, width = 6, alpha = 1) {
    if (!p || alpha <= 0) return
    scope(alpha, () => {
      c.beginPath()
      for (let j = 0; j <= 130; j++) {
        const u = mix(a, b, (j * p) / 130)
        c.lineTo(...pt(u, fn(u)))
      }
      stroke(col, width)
    })
  }
  function dashed(u, a, b, v, col, opacity = 1) {
    const n = E(t, a, b)
    scope(n * opacity, () => {
      c.setLineDash([10, 11])
      line(...pt(u, 0), ...pt(u, v * n), col, 3.4)
    })
  }
  function dot(u, v, col, r, alpha) {
    if (!alpha) return
    scope(alpha, () => {
      disk(...pt(u, v), r + 3.7, K)
      disk(...pt(u, v), r, col)
    })
  }
  const xAxis = E(t, 4276.22, 4278.82),
    yAxis = E(t, 4278.39, 4280.19)
  arrow(x - 33, y, x - 33 + (w + 78) * xAxis, y, M, 3.6, xAxis, 14)
  line(...pt(0.251, -0.025), ...pt(0.251, 1.134 * yAxis), M, 3.3, yAxis)
  put('t', x + w + 39, y + 40, 53, t, 4278.33, 4279.5)
  trace(f, 0, 1, G, E(t, 4266.44, 4271.86), 6.8)
  if (t >= 4268.84) put('ell', mix(1721, 1070, shrink), mix(317, 307, shrink), 72 - 13 * shrink)
  const u = ask(0),
    v = ask(1),
    z = ask(2),
    m = lower(0, v)
  const tracking = E(t, 4416.89, 4419.59)
  const first = win(t, 4282.91, 4589.8, 0.34),
    second = E(t, 4401.99, 4404.88)
  const prop = win(t, 4316.97, 4322.64) + win(t, 4332.64, 4339.07)
  const peakOn = win(t, 4363.63, 4371, 0.82) + win(t, 4399.55, 4413.37, 0.85)
  const tight = win(t, 4339.17, 4344.44) + win(t, 4386.01, 4396.43)

  dashed(u, 4284.65, 4287.42, f(u), W)
  line(...pt(u, -0.023), ...pt(u, 0.023), W, 5.8, first)
  put('t0', pt(u, 0)[0] - 4, y + 57, 64 - 9 * shrink, t, 4283.06, 4285.64)
  put('l0', pt(u, 0)[0] - 22, pt(u, f(u))[1] - 130, 64 - 11 * shrink, t, 4287.84, 4290.68, 1 - shrink)
  const span0 = (j, r, col, alpha = 1, size = 5.8) => {
    const at = ask(j + 1),
      rad = 0.126 - (j > 0 ? 0.017 : 0)
    trace(a => lower(j, a), at - rad, at + rad, col, r, size, alpha)
  }

  span0(0, E(t, 4298.2, 4303.03), R)
  // Jensen is named while the lecturer points to the arch, before naming L_t.
  eq('iEg le igE', 1195, 565, 68, t, 4303.53, 4305.76, win(t, 4303.52, 4308.94, 0.68))
  const at = pt(0.314, 0.527),
    rx = at[0] + 98,
    ry = at[1] + 55
  if (t <= 4310.91) put('Lt', rx, ry, 67, t, 4307.02, 4310.52)
  else if (t < 4313.53) {
    const { book } = require('../../core/stage.cjs'),
      { drawWrite } = require('../../core/write.cjs')
    const a = book.get('kmeans9_Lt'),
      b = book.get('kmeans9_L0'),
      p = E(t, 4310.91, 4312.54)
    const shapes = b.shapes.map((g, i) => {
      const h = a.shapes[i]
      if (i === 1) return { ...g, start: 0.34, span: 0.66 }
      if (g.code !== h.code) throw Error('anchor' + i)
      return {
        ...g,
        X: mix((a.scale * h.X + b.ox - a.ox) / b.scale, g.X, p),
        Y: mix((a.scale * h.Y + b.oy - a.oy) / b.scale, g.Y, p),
        start: -1,
        span: 1
      }
    })
    if (t < 4311.74) drawWrite(c, { ...a, shapes: [a.shapes[1]] }, rx, ry, 67, 1, 1 - E(t, 4310.91, 4311.74))
    drawWrite(c, { ...b, shapes }, rx, ry, 67, (t - 4310.91) / 2.62, 1)
  } else put('L0', rx, ry, 67 - 12 * shrink, t, 4310.99, 4313.53, (1 - E(t, 4321.06, 4322.48)) * (1 - shrink))
  put('L0', rx, ry, 67 - 12 * shrink, t, 4322.69, 4326.46, 1 - E(t, 4417.93, 4422.17))
  if (prop) {
    const pos = [rx - 66, ry + 45]
    line(...pos, pos[0] + 139 * prop, pos[1], R, 3.6, prop)
  }
  trace(f, 0, 0.477, R, E(t, 4335.02, 4338.47), 3.4, win(t, 4334.79, 4341.71, 0.85))
  span0(0, E(t, 4328.78, 4331.36), W, win(t, 4328.75, 4333.96, 0.78), 2.5)
  dot(u, f(u), W, 8 + 5 * tight, E(t, 4286.12, 4287.96))
  dot(v, m, Y, 9.5 + 5 * peakOn, E(t, 4364.41, 4366.12))
  if (t < 4376.43) {
    const d = E(t, 4366.53, 4368.64)
    line(...pt(v, m), ...pt(v, m * (1 - d)), Y, 3.3, d * (1 - shrink))
    put('t1', pt(v, 0)[0], y + 57, 62, t, 4368.14, 4369.62, 1 - shrink)
  }
  dashed(v, 4401.16, 4403.38, m, Y)
  line(...pt(v, -0.021), ...pt(v, 0.021), Y, 5, second)
  put('t1', pt(v, 0)[0], y + 57, 55, t, 4403.11, 4405.36)
  line(...pt(v, m), ...pt(v, mix(m, f(v), tracking)), Y, 4.4, tracking)
  dot(v, f(v), Y, 9.2, tracking)
  span0(1, E(t, 4419.18, 4421.89), R, win(t, 4419, 4426.42))
  span0(1, E(t, 4424.99, 4427.66), B)
  const nb = E(t, 4429.23, 4431.36)
  dot(z, lower(1, z), B, 8.6, nb)
  put('L1', x + w * 0.426, y - 0.568 * scale, 56, t, 4426.74, 4428.69, 1 - E(t, 4511.71, 4513.46))
  if (t > 4431.21) {
    const a = E(t, 4431.21, 4433.99)
    line(...pt(z, lower(1, z)), ...pt(z, mix(lower(1, z), f(z), a)), B, 4, a)
    dot(z, f(z), B, 7.5, a)
  }
  for (let j = 2; j < 6; j++) {
    const a = 4512.84 + (j - 2) * 0.61,
      n = E(t, a, a + 0.65),
      xj = ask(j + 1)
    trace(q => lower(j, q), ask(j), xj + 0.041, j % 2 ? B : R, n, 4.1)
    dot(xj, lower(j, xj), j % 2 ? B : R, 5.7, n)
  }
  const local = win(t, 4515.21, 4539.44, 1.23)
  if (local) loop(t, ...pt(peak, 0.92), 53, 37, 4515.23, 4517.48, Y, local)
  const tail = win(t, 4531.51, 4537.25, 1)
  trace(f, 0.69, 1, R, E(t, 4531.81, 4534.08), 6.5, tail)
  return { x, y, w }
}
function steps(t) {
  const dx = 1510
  const low = eq('Lt le ell', dx, 183, 71, t, 4375.62, 4381.43, 1, 591)
  const exact = eq('leftT eq rightT', dx, 363, 65, t, 4388.61, 4394.74, 1, 612)
  note('Lower bound', dx, 95, 52, W, t, 4381.1, 4385.05)
  note('Tight', dx, 275, 50, W, t, 4385.78, 4388.25)
  under(low[1], t, 4381.19, 4383.68, Y)
  under(exact[1], t, 4393.97, 4398.57, Y)
  const hope = 1 - E(t, 4472.73, 4475.34)
  if (hope) {
    note('Easier to maximize', dx, 518, 53, W, t, 4441.02, 4449.74, hope)
    under({ x: dx, y: 518, h: 46, w: 403 }, t, 4448.58, 4451.98, B)
  }
  const p = E(t, 4505.6, 4509.03)
  const arg = en(
    'next eq arg Lt',
    mix(1448, 1383, p),
    mix(661, 794, p),
    70,
    t,
    [4459.08, 4458.35, 4451.03, 4458.28],
    [2.67, 0.66, 6.23, 1.6],
    1,
    769
  )
  under(arg[0], t, 4461.52, 4464.32, Y)

  put('estep', 252, 679, 67, t, 4474.47, 4477.74)
  const es = [
    null,
    ...en('tick emarr Lt', 642, 679, 68, t, [4478.6, 4485.36, 4487.94], [3.4, 1.84, 2.6], 1, 530)
  ]
  put('mstep', 252, 793, 67, t, 4498.68, 4501.43)
  const ms = [null, put('Lsub', es[1].x, 793, 68, t, 4502.38, 4504.55)]
  const vv = E(t, 4505.42, 4507.37)
  arrow(es[1].x + 64, 793, mix(es[1].x + 64, 987, vv), 793, M, 4.3, vv, 14)
  under(es[1], t, 4482.46, 4487.49, G)
  under(es[3], t, 4492.18, 4498.73, R)
  under(ms[1], t, 4503.06, 4506.91, R)
  under(arg[2], t, 4507.39, 4511.73, Y)
  const tick = win(t, 4537.6, 4545.85, 0.72)
  eq('vals to km', 1513, 515, 62, t, 4537.62, 4541.31, tick)
  // The two small arrows in the original were added near the very end.
  for (const [k, q] of [es, ms].entries()) {
    const a = k ? 4574.56 : 4572.74,
      z = E(t, a, a + 1.95),
      r = q[1]
    const y = r.y + 44
    let end = k ? 974 : q[3].x + q[3].w / 2 + 9
    arrow(r.x - r.w / 2, y, mix(r.x - r.w / 2, end, z), y, R, 4.3, z, 14)
  }
}
function draw(t) {
  if (t < 4268.84) intro(t)
  if (t > 4266.38) {
    scope(E(t, 4266.39, 4267.42), () => {
      plot(t)
      if (t > 4375.25) steps(t)
    })
  }
}
module.exports = { init, draw }
