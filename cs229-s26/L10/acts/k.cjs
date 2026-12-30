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
  scope,
  line,
  arrow,
  disk,
  stroke,
  label,
  brace,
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
  data,
  dot,
  dash,
  vec,
  point,
  pc,
  project,
  maxSeq,
  cross,
  box
} = require('./pca.cjs')
const { PI, sin, cos, sqrt, hypot, abs, min, max } = Math
const extras = {
  ut: [T`u^\top`, G, -0.14],
  xit: [T`(x^{(i)})^\top`, C, -0.08],
  Cov: ['C', W, -0.054],
  open: [T`\Biggl(`, W],
  close: [T`\Biggr)`, W],
  l1: [T`\lambda_1`, R],
  l2: [T`\lambda_2`, B],
  l3: [T`\lambda_3`, G],
  l4: [T`\lambda_4`, L],
  near: [T`\approx`, W],
  far: [T`\gg`, W],
  gt: ['>', W],
  lj: [T`\lambda_j`, L, 0.04],
  ljn: [T`\lambda_{j+1}`, L, 0.04],
  li: [T`\lambda_i`, L, 0.02],
  ad: [T`\alpha_d`, Y, 0.05],
  ud: ['u_d', G, 0.05],
  ak: [T`\alpha_k`, Y, 0.05],
  a3: [T`\alpha_3`, Y, 0.05],
  u3: ['u_3', G, 0.07],
  ell: [T`\ldots`, W, 0.17],
  opt: [T`\underset{U\in\mathbb R^{k\times d}:UU^\top=I_k}{\max}`, G, 0.24],
  sqU: [T`\lVert U x^{(i)}\rVert^2`, Y],
  // C averages n outer products of d-vectors. Its trace sums d eigenvalues.
  numerator: [T`\sum_{j=1}^k\lambda_j`, Y],
  eigenSumD: [T`\sum_{i=1}^d\lambda_i`, L],
  diagSumD: [T`\sum_{i=1}^d C_{ii}`, C],
  trace: [T`\operatorname{tr}(C)`, W],
  ninety: ['0.9', W, -0.08],
  three: ['3', G, -0.07],
  c1: ['C_{11}', C],
  c2: ['C_{22}', C],
  cd: ['C_{dd}', C],
  off: ['C_{12}', M],
  off2: ['C_{21}', M],
  d1: ['C_{d1}', M],
  d2: ['C_{d2}', M],
  od1: ['C_{1d}', M],
  od2: ['C_{2d}', M],
  vd: [T`\vdots`, M],
  dd: [T`\ddots`, C],
  pspace: [T`\mathbb R^d`, W],
  ra: [T`\longrightarrow`, W],
  span: [T`\operatorname{span}`, W],
  k1: ['k=1', Y],
  k5: ['k=5', Y],
  lk: [T`\lambda_k`, Y]
}
async function init() {
  await load(extras)
}
function covariance(t) {
  const first = E(t, 4432.11, 4434.74),
    shift = E(t, 4435.44, 4438.23),
    late = E(t, 4461.83, 4464.67)
  const main = eq(
    maxSeq,
    960 - 485 * late,
    419 - 250 * first + 66 * late,
    97 - 23 * first - 11 * late,
    t,
    4420.21,
    4429.48
  )
  under(main[3], t, 4428.2, 4432.28, Y)
  const a = row('pavg psum ut pxi xit pu', 960, 538, 90),
    b = row('ut open pavg psum pxi xit close pu', 960 - 482 * late, 481 + 88 * late, 92 - 32 * late)
  const space = 24 * win(t, 4439.39, 4461.37, 0.7)
  b.forEach((v, i) => (v.x += i < 2 ? -space : i > 5 ? space : 0))
  if (t < 4435.44) {
    const r = E(t, 4432.75, 4434.92)
    for (let i = 0; i < 2; i++) {
      const p = main[i + 1],
        goal = a[i]
      put(
        p.k,
        mix(p.x, goal.x, E(r, 0, 0.63)),
        mix(p.y, goal.y, r),
        mix(p.s, goal.s, r),
        1,
        -1,
        0,
        E(r, 0.38, 0.74)
      )
    }
    render(a.slice(2), t, 4433.02, 4435.51)
    return
  }
  // Carry u^T below the sum; leave the mean on the left of the data.
  ;[2, 3, 0, 4, 5, 7].forEach((j, i) => {
    if (i !== 2) return move(a[i], b[j], shift, i < 2 ? -32 : 0)
    const lift = 208 * E(shift, 0, 0.18) * (1 - E(shift, 0.82, 1))
    put(
      'ut',
      mix(a[i].x, b[j].x, E(shift, 0.13, 0.87)),
      mix(a[i].y, b[j].y, shift) + lift,
      mix(a[i].s, b[j].s, shift)
    )
  })
  item(b[1], t, 4437.69, 4438.56)
  item(b[6], t, 4437.13, 4438.44)
  const m = bounds(b, 2, 5),
    base = b[3].y + b[3].h / 2 + 13
  brace(m.x, base, m.w, 37, W, E(t, 4438.41, 4440.11))
  const cov = put('Cov', m.x, base + 91, 69 - 10 * late, t, 4439.12, 4441.24)
  const top = b[3].y - b[3].h / 2,
    bot = cov.y + cov.h / 2
  frame({ x: m.x, y: (bot + top) / 2, w: m.w, h: bot - top }, t, 4440.13, 4460.59, R, 14)
  const d = eq('left pxi sub pcent right', 1594, 168, 66, t, 4452.58, 4456.23, win(t, 4452.58, 4460.67, 0.43))
  const ar = win(t, 4454, 4460.59)
  const end = point([d[1].x, 231], [b[4].x + 11, b[4].y - 71], E(t, 4454, 4455.29))
  if (ar) arrow(d[1].x, 231, ...end, R, 5, ar, 18)
  eq('pcent eq zero', 1572, 654, 76, t, 4458.62, 4459.91, 1 - E(t, 4460.2, 4460.89))
  const cp = eq('ut Cov pu', 1431, 228, 97, t, 4463.51, 4465.74)
  under(cp[1], t, 4465.88, 4468.48, C)
  eq('Cov pu1 eq l1 pu1', 1431, 483, 82, t, 4468.12, 4471.47)
  const v = eq('pu1 eq ppc1', 1431, 712, 78, t, 4470.76, 4473.32)
  under(bounds(v), t, 4472.84, 4474.61, R)
}
// Re-centre the actual chart and change only the horizontal/vertical units.
// The direction comes from its second moment on each frame.
function scaling(t) {
  const origin = [922, 437],
    d0 = pc(data.res)
  const uncentred = win(t, 4479.52, 4484.89, 1.46)
  const units = win(t, 4483.64, 4487.93, 1.57)
  const pts = data.res.map(([x, y]) => [
    origin[0] + 1.62 * (x - d0.mu[0]) * (1 - 0.57 * units) - 213 * uncentred,
    origin[1] + 1.47 * (y - d0.mu[1]) * (1 + 0.24 * units) - 121 * uncentred
  ])
  const m = pc(pts, origin)
  const len = min(755, 323 / max(0.02, abs(m.u[1])))
  const l = vec(origin, m.u, -len),
    r = vec(origin, m.u, len)
  arrow(...l, ...r, G, 5, 1, 18)
  put('pu', r[0] + 37, r[1] - 18, 61)
  for (const a of pts) {
    const b = project(a, origin, m.u)
    line(...a, ...b, L, 3)
  }
  for (const a of pts) dot(...a, C, 9.5)
  for (const a of pts) dot(...project(a, origin, m.u), Y, 6.2)
  dot(...origin, W, 8.3)
  if (uncentred > 0.001) {
    arrow(...origin, ...m.mu, Y, 4.5, uncentred, 16)
    disk(m.mu[0] - 40, m.mu[1] - 25, 32, K, uncentred)
    put('pcent', m.mu[0] - 40, m.mu[1] - 25, 61, t, 4480.25, 4481.69, uncentred)
  }
}
const decomp = 'px eq pa1 pu1 plus pa2 pu2 plus dots plus ad ud'
const reduce = 'left pa1 comma ell comma ak right'
const top3 = 'left pa1 comma pa2 comma a3 right'
function basis(t) {
  const intro = 1 - E(t, 4498.78, 4500.77),
    s = E(t, 4510.57, 4513.66),
    exit = E(t, 4538.81, 4541.98)
  const angle =
    -0.19 -
    0.87 * win(t, 4490.34, 4501.17, 2.66) -
    0.94 * E(t, 4515.44, 4518.61) +
    0.96 * E(t, 4521.27, 4524.13) -
    0.86 * E(t, 4526.25, 4529.92)
  const x = 480 + 390 * intro,
    y = 453,
    origin = [x, y],
    X = [x + 187, y - 145]
  const d = [cos(angle), sin(angle)],
    q = [d[1], -d[0]]
  const coeff = [d, q].map(([a, b]) => a * 187 - b * 145)
  scope(max(1 - E(t, 4498.54, 4499.51), s) * (1 - E(t, 4538.81, 4540.67)), () => {
    for (const [i, v] of [d, q].entries()) {
      const col = [R, B][i]
      line(...vec(origin, v, -275), ...vec(origin, v, 303), col, 3)
      arrow(...origin, ...vec(origin, v, 303), col, 6, 1, 19)
      put(i ? 'pu2' : 'pu1', ...vec(origin, v, 365), 56, 1, -1, 0, E(t, 4487.32, 4487.83))
      dash(...X, ...project(X, origin, v), col, 3.3)
      dot(...project(X, origin, v), Y, 8.1)
    }
    arrow(...origin, ...X, C, 7, 1, 22)
    dot(...origin, W, 8)
    put('px', X[0] + 37, X[1] - 23, 57, 1, -1, 0, E(abs(angle + 0.655), 0.07, 0.21) * E(t, 4487.32, 4487.83))
  })
  eq('l1 near l2', 1450, 435, 79, t, 4487.35, 4490.56, 1 - E(t, 4499.93, 4501.34))
  const desc = eq(
    decomp,
    960 + 318 * s - 318 * exit,
    233 - 68 * s + 56 * exit,
    85 - 25 * s + 6 * exit,
    t,
    4499.52,
    4504.61,
    1,
    1640 - 598 * s
  )
  const vals = row(reduce, 960 + 318 * s - 318 * exit, 537 - 169 * s, 94 - 18 * s)
  const z = E(t, 4503.68, 4506.74)
  const start = desc[2],
    end = vals[1]
  put(
    'pa1',
    mix(start.x, end.x, E(z, 0, 0.76)),
    mix(start.y, end.y, z),
    mix(start.s, end.s, z),
    1,
    -1,
    0,
    E(z, 0.32, 0.69) * (1 - exit)
  )
  render(vals.slice(2), t, 4504.42, 4508.24, 1 - exit)
  item(vals[0], t, 4504.47, 4505.45, 1 - exit)
  frame(bounds(vals), t, 4508.79, 4512.84, R, 13)
  scope(1 - exit, () => {
    const e = eq('lj eq ljn', 1278, 560 + 100 * (1 - s), 69, t, 4511.58, 4514.79)
    frame(bounds(e), t, 4514.27, 4518.47, R, 13)
    const pos = win(t, 4517.87, 4540, 1.73)
    for (const [i, h] of coeff.entries()) {
      const u = 1287,
        v = 694 + 107 * i
      line(u - 296, v, u + 297, v, M, 2.3, pos)
      line(u, v - 11, u, v + 11, W, 3, pos)
      line(u, v, u + 1.14 * h, v, [R, B][i], 13, pos)
      put('pa' + (i + 1), u - 380, v, 57, t, 4517.82 + 0.63 * i, 4519.46 + 0.63 * i)
    }
  })
  if (exit > 0) {
    const a = eq('opt pavg psum sqU', 960, 537, 85, t, 4541.14, 4545.6)
    under(a[3], t, 4544.27, 4547.81, Y)
  }
}
function draw(t) {
  per(t, 4419.97, 4474.76, covariance)
  per(t, 4474.19, 4487.32, scaling)
  per(t, 4486.68, 4547.07, basis)
  per(t, 4546.57, 4611.17, trace)
  per(t, 4610.59, 4634.81, mileage)
  per(t, 4634.21, 4722.05, dimensions)
  per(t, 4721.52, 4753.73, variance)
  per(t, 4753.19, 4787.23, recap)
  per(t, 4786.78, 4806.14, goodbye)
}
module.exports = { init, draw }
function diagonal(t, x, y) {
  const terms = [
    ['c1', 'off', 'dots', 'od1'],
    ['off2', 'c2', 'dots', 'od2'],
    ['vd', 'vd', 'dd', 'vd'],
    ['d1', 'd2', 'dots', 'cd']
  ]
  const p = E(t, 4565.12, 4567.56)
  for (const sign of [-1, 1]) {
    const u = x + sign * 287,
      q = E(t, 4556.5, 4557.83)
    line(u, y - 230, u, y - 230 + 460 * q, W, 4, q)
    for (const b of [-1, 1]) line(u, y + 230 * b, u - sign * 26 * q, y + 230 * b, W, 4, q)
  }
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      const a = 4556.62 + 0.24 * i + 0.18 * j,
        u = x + 138 * (i - 1.5),
        v = y + 113 * (j - 1.5)
      const d = i === j
      put(terms[j][i], u, v, 52, t, a, a + 0.84, 1 - (d ? 0 : 0.41 * p))
      if (d) mark({ x: u, y: v, w: 91, h: 57 }, t, 4565.17 + 0.41 * i, 4571, C, 14)
    }
}
function trace(t) {
  const g = E(t, 4554.15, 4556.6),
    h = E(t, 4568.79, 4571.29),
    r = E(t, 4576.2, 4578.66),
    v = E(t, 4590.48, 4593.69)
  const x = 828 - 381 * g + 367 * h - 323 * r + 322 * v,
    y = 438 - 161 * h + 142 * r - 142 * v
  const n = put('numerator', x, y - 139, 77, t, 4546.8, 4549.15)
  const d = put('eigenSumD', x, y + 126, 77, t, 4549.38, 4551.24)
  line(x - 194, y, x - 194 + 388 * E(t, 4549.1, 4550.01), y, W, 4, E(t, 4549.1, 4550.01))
  eq('ge ninety', x + 395, y, 81, t, 4550.74, 4552.69)
  mark({ x, y, w: 390, h: 464 }, t, 4552.27, 4554.73, R, 16)
  frame({ ...d, w: Math.max(d.w + 13, 238), h: d.h + 9 }, t, 4554.4, 4561.93, R, 6)
  frame({ ...d, w: Math.max(d.w + 13, 238), h: d.h + 9 }, t, 4566.01, 4568.91, R, 6)
  frame({ ...n, w: Math.max(n.w + 13, 238), h: n.h + 9 }, t, 4571.05, 4576.04, R, 6)
  frame({ ...n, w: Math.max(n.w + 13, 238), h: n.h + 9 }, t, 4591.84, 4594.11, Y, 6)
  frame({ ...d, w: Math.max(d.w + 13, 238), h: d.h + 9 }, t, 4594.13, 4597.36, L, 6)
  per(t, 4556.4, 4568.97, () => diagonal(t, 1351, 422))
  const shown = 1 - E(r, 0, 0.44) + E(v, 0.68, 1)
  if (shown > 0) {
    const tr = eq('trace eq diagSumD eq eigenSumD', 960, 674, 78, t, 4569.61, 4572.04, shown, 1107)
    under(tr[0], t, 4593.65, 4598.46, L)
  }
  const q = eq('pkdim eq three', 1357, 166, 73, t, 4579.15, 4581.14, 1 - E(t, 4590.41, 4592.17))
  scope(1 - E(v, 0, 0.59), () => {
    for (let i = 1; i <= 3; i++) {
      const key = i === 3 ? 'u3' : 'pu' + i
      const a = row('Cov ' + key + ' eq l' + i + ' ' + key, 1357, 226 + 149 * i, 75)
      item(a[1], t, 4581.04 + 0.6 * i, 4581.96 + 0.6 * i)
      item(a[0], t, 4586.71 + 0.25 * i, 4587.74 + 0.25 * i)
      render(a.slice(2), t, 4588.03 + 0.36 * i, 4589.84 + 0.34 * i)
    }
  })
  eq('lj ge zero', 1418, 803, 55, t, 4596.51, 4598.31)
}
function mileage(t) {
  const begin = E(t, 4610.57, 4612.44),
    guide = E(t, 4624.17, 4626.44),
    reduce = E(t, 4626.31, 4630.72)
  const points = data.cars.map(([a, b]) => [(a - 260) * 1.52, (b - 270) * 1.52])
  const { mu, u, theta } = pc(points),
    d = vec([0, 0], u, 504)
  const ang = -theta * reduce,
    ox = 927,
    oy = 424
  const tr = ([x, y]) => [ox + x * cos(ang) - y * sin(ang), oy + y * cos(ang) + x * sin(ang)]
  scope(1 - E(reduce, 0, 0.29), () => {
    arrow(...tr([-339, 339]), ...tr([389, 339]), M, 4.1, begin, 17)
    arrow(...tr([-339, 339]), ...tr([-339, -333]), M, 4.1, begin, 17)
    note('Highway MPG', 396, 252, 46, W, t, 4613.17, 4614.55)
    note('City MPG', 1340, 824, 46, W, t, 4614.28, 4615.82, 1 - E(reduce, 0, 0.11))
    note('SUVs', 877, 727, 43, O, t, 4616.08, 4617.39)
    note('Hybrids', 1376, 140, 43, G, t, 4617.32, 4618.76)
  })
  const a = tr(vec(mu, u, -493)),
    b = tr(vec(mu, u, 514))
  if (guide > 0) arrow(...a, ...point(a, b, guide), Y, 5, guide, 17)
  for (let [i, p] of points.entries()) {
    const q = project(p, mu, u)
    const r = E(t, 4611.67 + 0.18 * i, 4612.63 + 0.18 * i)
    const x = tr(point(p, q, reduce))
    line(...x, ...tr(q), L, 3.5, guide)
    dot(...x, i < 7 ? O : i < 11 ? W : G, 11, r)
  }
  note('MPG', 960, 576, 59, Y, t, 4629.32, 4631.11)
}
const cloud = [
  [187, 109],
  [185, 141],
  [217, 137],
  [205, 186],
  [229, 179],
  [187, 195],
  [202, 237],
  [229, 224],
  [216, 285],
  [208, 341],
  [232, 359],
  [274, 351],
  [347, 352],
  [400, 349],
  [410, 373],
  [463, 346],
  [352, 380],
  [314, 385]
]
function mixture(x, y, s, t, a) {
  const pos = (u, v) => [x + (u - 326) * s, y + (v - 252) * s]
  for (const [u, v, w, h, theta, col] of [
    [206, 216, 49, 149, -0.064, C],
    [336, 360, 154, 43, 0.012, R]
  ]) {
    scope(1, () => {
      c.translate(...pos(u, v))
      c.rotate(theta)
      for (let f of [0.63, 1, 1.33]) {
        const m = E(t, a + 1 + 0.49 * f, a + 2.48 + 0.49 * f)
        c.beginPath()
        c.ellipse(0, 0, w * s * f, h * s * f, 0, -PI / 2, -PI / 2 + 2 * PI * m)
        stroke(col, f === 1 ? 4.4 : 2.8, m)
      }
    })
  }
  cloud.forEach(([u, v], i) =>
    cross(t, ...pos(u, v), 6.45 * s, i < 9 ? C : i === 9 ? P : R, a + i * 0.046, a + 0.49 + i * 0.046)
  )
}
function dimensions(t) {
  const r = E(t, 4643.83, 4647.23),
    a = E(t, 4648.57, 4651.11),
    b = E(t, 4672.95, 4673.55)
  const right = E(t, 4687.89, 4690.87),
    end = E(t, 4700.61, 4703.81)
  const center = 960 - 461 * right + 461 * end
  const m = 1 - 0.33 * right + 0.33 * end
  const desc = eq(decomp, center, 349 - r * 119 + 58 * right, 77 * m, t, 4634.43, 4638.4, 1, 1500 * m)
  const tuple = row(top3, center, 566 - 94 * a, 92 * m)
  const q = E(t, 4638.38, 4641.56)
  for (let [i, j] of [
    [2, 1],
    [5, 3]
  ]) {
    const p = desc[i],
      goal = tuple[j]
    put(
      p.k,
      mix(p.x, goal.x, E(q, 0, 0.68)),
      mix(p.y, goal.y, q),
      mix(p.s, goal.s, q),
      1,
      -1,
      0,
      E(q, 0.45, 0.77)
    )
  }
  for (let i of [0, 2, 4, 5, 6]) item(tuple[i], t, 4638.69 + i * 0.32, 4639.66 + i * 0.32)
  frame(bounds(tuple), t, 4640.94, 4643.48, Y)
  eq('pspace', center, 108, 57, t, 4644.12, 4647.06, 1 - E(t, 4648.43, 4650.83))
  const v = eq('span left pu1 comma pu2 comma u3 right', center, 693, 81 * m, t, 4649.26, 4652.87, 1 - b)
  under(bounds(v, 2, 6), t, 4659.58, 4665.41, C)
  const g = eq('l1 ge l2 ge l3 far l4', center, 691, 82 * m, t, 4673.55, 4679.73, 1 - end)
  frame(bounds(g, 4, 6), t, 4678.43, 4684.37, G, 10)
  under(bounds(tuple), t, 4684.21, 4687.96, Y)
  frame(bounds(tuple), t, 4709.38, 4717.42, Y)
  scope(1 - E(t, 4700.61, 4702.07), () => {
    mixture(1433, 421, 1.42, t, 4689.57)
    eq('phi comma mean comma cov', 1433, 790, 73, t, 4694.39, 4698.12)
  })
}
// Heights read from the scree plot at 4739 s. The curve is their normalized sum.
const bars = [5, 3.2, 1.8, 1, 0.6, 0.35, 0.2, 0.12, 0.08, 0.05]
const varianceTotal = bars.reduce((a, b) => a + b, 0)
const cumulative = bars.map((v, i) => bars.slice(0, i + 1).reduce((a, b) => a + b, 0) / varianceTotal)
function variance(t) {
  const left = 172,
    right = 1088,
    dy = 710,
    h = 530,
    w = 713,
    step = w / 10
  const ratio = E(t, 4734.23, 4737.45),
    choose = E(t, 4738.06, 4741.32)
  for (const [i, x] of [left, right].entries()) {
    const a = E(t, 4721.35 + 0.48 * i, 4722.23 + 0.48 * i)
    line(x, dy + 7, x, dy - h * a - 40, M, 3, a)
    line(x, dy, x + a * (w + 8), dy, M, 3, a)
    for (let j = 1; j <= 5; j++) {
      const y = dy - (h * j) / 5
      line(x - 9, y, x + w, y, M, 1.35, 0.3 * a)
      label(i ? 20 * j + '%' : String(j), x - 17, y, 31, M, a, { align: 'right' })
    }
    for (let j = 0; j < 10; j++) label(String(j + 1), x + (j + 0.5) * step, dy + 35, 34, W, a)
  }
  put('lk', left - 14, 110, 61, t, 4721.6, 4723.12)
  put('pkdim', left + w + 38, dy + 35, 51, t, 4722.58, 4723.34)
  put('pkdim', right + w + 31, dy + 35, 51, t, 4722.58, 4723.34)
  note('Scree plot', left + w / 2, 831, 47, W, t, 4721.51, 4723.1)
  note('Cumulative variance explained', right + w / 2, 831, 45, W, t, 4721.92, 4724.31)
  let prev
  for (let j = 0; j < 10; j++) {
    const x = left + step * (j + 0.5),
      y = dy - (h * bars[j]) / 5
    const z = E(t, 4722.58 + 0.36 * j, 4723.93 + 0.36 * j)
    if (z > 0) {
      box(x - 25, dy - z * (dy - y), 50, z * (dy - y), C, 1)
      if (j < 5) box(x - 25, dy - z * (dy - y), 50, z * (dy - y), Y, choose)
    }
    const pt = [right + step * (j + 0.5), dy - h * cumulative[j]]
    const f = E(t, 4726.53 + 0.52 * j, 4727.39 + 0.52 * j)
    if (prev && f) line(...prev, ...point(prev, pt, f), G, 4, f)
    if (prev) dot(...prev, G, 8, E(t, 4726.61 + 0.52 * (j - 1), 4727.45 + 0.52 * (j - 1)))
    dot(...pt, G, 8, f)
    prev = pt
  }
  const a = win(t, 4725.35, 4733.49, 0.68)
  if (a > 0) {
    const q = E(t, 4725.35, 4727.91)
    arrow(321, 154, 321 + 441 * q, 154 + 411 * q, R, 5, a, 23)
  }
  const y = dy - 0.9 * h,
    x = right + 4.5 * step
  dash(right, y, right + w * ratio, y, R, 3.2, ratio)
  note('90%', right + 95, y - 37, 37, R, t, 4734.89, 4736.23)
  dash(x, dy - h * cumulative[4], x, dy - h * cumulative[4] * (1 - choose), Y, 3.3, choose)
  dot(x, dy - h * cumulative[4], Y, 10, choose)
  put('k5', x + 112, 460, 55, t, 4739.6, 4741.67)
}
// Original first chart of the short denoising slide, 4754 s.
// Coordinates are visible marker centres in a 1440 x 1080 slide crop.
const noisy = [
  [193, 580],
  [213, 569],
  [235, 562],
  [255, 533],
  [262, 531],
  [264, 550],
  [276, 541],
  [280, 547],
  [284, 497],
  [288, 542],
  [291, 539],
  [289, 517],
  [291, 511],
  [294, 501],
  [293, 494],
  [296, 503],
  [302, 508],
  [305, 519],
  [305, 534],
  [305, 495],
  [308, 485],
  [310, 491],
  [313, 500],
  [314, 511],
  [318, 519],
  [318, 508],
  [319, 497],
  [320, 489],
  [323, 505],
  [328, 497],
  [330, 486],
  [331, 469],
  [332, 446],
  [335, 472],
  [339, 463],
  [341, 454],
  [340, 485],
  [345, 472],
  [349, 492],
  [350, 460],
  [351, 454],
  [352, 485],
  [353, 444],
  [355, 466],
  [361, 474],
  [363, 460],
  [363, 469],
  [367, 452],
  [368, 460],
  [370, 475],
  [372, 464],
  [372, 434],
  [373, 425],
  [377, 440],
  [377, 450],
  [384, 406],
  [398, 442],
  [399, 424],
  [398, 415],
  [460, 375]
]
const model = pc(noisy)
const feet = noisy.map(p => project(p, model.mu, model.u))
function denoise(x, y, scale, r, mode) {
  const xy = ([a, b]) => [x + (a - 326) * scale, y + (b - 481) * scale]
  for (let j = 0; j < noisy.length; j++) {
    const a = xy(noisy[j]),
      b = xy(feet[j])
    if (mode === 2) line(...a, ...point(a, b, r), L, 1.7, r)
  }
  if (mode !== 1) for (const p of noisy) disk(...xy(p), 3.17 * scale, C)
  if (mode)
    for (let j = 0; j < feet.length; j++) {
      const a = xy(noisy[j]),
        b = xy(feet[j])
      disk(...point(a, b, r), 3.17 * scale, G, mode === 2 ? r : 1)
    }
}
function recap(t) {
  const change = E(t, 4762.71, 4764.89)
  const a = E(t, 4753.19, 4754.42),
    r = E(t, 4755.42, 4758.31),
    g = E(t, 4758.49, 4760.39)
  scope(1 - change, () => {
    scope(a, () => denoise(361, 434, 1.95, 0, 0))
    note('Noisy data', 361, 753, 46, C, t, 4753.56, 4754.76)
    const x = 361 + 599 * E(t, 4753.94, 4755.77)
    scope(E(t, 4754.01, 4754.77), () => denoise(x, 434, 1.95, r, 1))
    note('Reconstructed', 960, 717, 44, G, t, 4755.42, 4756.82)
    put('k1', 960, 791, 47, t, 4756.64, 4757.48)
    note('Overlay', 1559, 753, 46, W, t, 4758.3, 4759.42)
  })
  scope(E(t, 4757.25, 4758.8), () =>
    denoise(1559 - 149 * change, 434 - 27 * change, 1.95 + 0.41 * change, g, 2)
  )
  mixture(487, 417, 1.58, t, 4763.41)
  note('EM', 487, 797, 65, W, t, 4763.53, 4765.36)
  note('PCA', 1410, 797, 65, W, t, 4766.81, 4768.33)
  const z = win(t, 4775.09, 4781.71, 1.7)
  const p = [1410 + (model.mu[0] - 326) * 2.36, 407 + (model.mu[1] - 481) * 2.36]
  if (z) line(...vec(p, model.u, -414 * z), ...vec(p, model.u, 414 * z), G, 4, z)
  scope(win(t, 4781.71, 4786.41, 1.24), () => {
    const pos = (u, v) => [487 + (u - 326) * 1.58, 417 + (v - 252) * 1.58]
    for (const q of [pos(206, 216), pos(336, 360)]) dot(...q, Y, 10.7)
  })
}
function candy(x, y, s, a, col) {
  scope(1, () => {
    c.translate(x, y)
    c.scale(s, s)
    c.rotate(a)
    c.fillStyle = col
    for (const z of [-1, 1])
      scope(1, () => {
        c.scale(z, 1)
        c.beginPath()
        c.moveTo(33, 0)
        c.lineTo(80, 28)
        c.lineTo(75, 14)
        c.lineTo(82, 7)
        c.lineTo(76, -6)
        c.lineTo(82, -17)
        c.lineTo(79, -28)
        c.closePath()
        c.fill()
        line(43, 0, 67, 7, K, 2.3)
        line(43, 0, 69, -10, K, 2.1)
      })
    disk(0, 0, 42, K)
    disk(0, 0, 38, col)
    c.beginPath()
    c.arc(0, 0, 38, 0, 2 * PI)
    c.clip()
    c.rotate(0.56)
    for (let i of [-25, 4, 33]) {
      c.beginPath()
      c.moveTo(i, -44)
      c.bezierCurveTo(i - 21, -15, i + 20, 16, i, 44)
      stroke(W, 9)
    }
  })
}
const { Path2D } = require('@napi-rs/canvas')
const strokes = {
  T: [64, 'M4 9Q37 4 69 7 M36 8Q30 51 25 76'],
  y: [54, 'M10 32C-3 88 28 90 44 32C39 87 24 119 1 106C-10 98 21 87 54 72'],
  u: [53, 'M10 34C-5 90 21 87 43 34Q29 91 52 67'],
  ' ': [28, ''],
  a: [50, 'M41 40C21 15 -7 67 11 73 Q30 79 42 34 Q28 87 50 67'],
  h: [50, 'M19 1Q10 32 4 75 C20 31 44 21 38 53 Q32 81 48 68'],
  n: [50, 'M10 34 L4 75 C16 33 46 15 39 50 Q32 87 48 67'],
  k: [51, 'M18 1Q10 32 4 75 M40 33C33 46 18 49 9 56 C28 54 28 81 48 71'],
  o: [46, 'M30 35C17 16 -10 75 16 75C41 75 46 21 25 37Q25 50 46 45']
}
for (const l of Object.values(strokes)) if (l[1]) l[2] = new Path2D(l[1])
function hand(text, x, y, s, t, a, b, col) {
  if (t <= a) return
  const total = [...text].reduce((acc, l) => acc + strokes[l][0] + 4, 0)
  c.save()
  c.translate(x - (total * s) / 2, y - 38 * s)
  c.scale(s, s)
  c.transform(1, 0, -0.08, 1, 0, 0)
  c.strokeStyle = col
  c.lineWidth = 6
  let clock = ((t - a) / (b - a)) * total
  for (const l of text) {
    if (clock <= 0) break
    const [step, d, p] = strokes[l]
    if (p) c.stroke(clock > step ? p : new Path2D(d).trim(0, clock / step, false))
    c.translate(step + 4, 0)
    clock -= step + 4
  }
  c.restore()
}

function goodbye(t) {
  const drop = E(t, 4795.41, 4797.56)
  const end = E(t, 4790.68, 4791.78)
  note('You folks have been phenomenal.', 960, 420 - 96 * drop, 75, W, t, 4786.81, 4789.07, 1 - end)
  hand('Thank you', 976, 390 - 108 * drop, 2.35, t, 4791.5, 4795.32, W)
  for (let i = 0; i < 5; i++) {
    const u = E(t, 4795.8 + i * 0.32, 4796.69 + i * 0.32)
    if (u)
      candy(
        472 + 244 * i,
        591 + sin(i * 1.9) * 43 + 112 * (1 - u),
        u * (i === 2 ? 1.3 : 1.13),
        [0.32, -0.42, -0.14, 0.38, -0.31][i] + 0.21 * (1 - u),
        [C, R, Y, G, L][i]
      )
  }
}
