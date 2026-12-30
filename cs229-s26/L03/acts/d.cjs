'use strict'
// L03 (Stanford, Spring 2026), 1449.567–2074.733 on the classroom clock.
// Build equations out of consistently typeset fragments. Moving fragments
// have physical slots in both lines, even while the destination is empty.
const {
  c,
  W,
  Y,
  C,
  B,
  P,
  G,
  L,
  K,
  T,
  mix,
  E,
  win,
  pulse,
  arc,
  prep,
  tex,
  book,
  scope,
  stroke,
  disk,
  line,
  grad,
  curve,
  beam,
  tip,
  write,
  label,
  box,
  arrow
} = require('../../core/stage.cjs')
const red = '#FF6959',
  mint = '#46EAB3',
  ice = '#88DDFF'
const { exp, cos, sin, PI, min, max, sqrt } = Math
const terms = {
  lk: ['L(\\theta)', Y],
  eq: ['=', W],
  joint: ['p(y\\mid X;\\theta)', C],
  prod: ['\\prod_{i=1}^n', mint],
  obs: ['p(y^{(i)}\\mid x^{(i)};\\theta)', C],
  pair: ['(x^{(i)},y^{(i)})', W],
  theta: ['\\theta', Y],
  pt: ['y^{(i)}', Y],
  mu: ['\\theta^T x^{(i)}', C],
  ge: ['p\\ge0', mint],
  every: ['p\\big(y^{(1)},\\ldots,y^{(n)}\\mid x^{(1)},\\ldots,x^{(n)};\\theta\\big)', C],
  first: ['p(y^{(1)}\\mid x^{(1)};\\theta)', ice],
  last: ['p(y^{(n)}\\mid x^{(n)};\\theta)', ice],
  dots: ['\\cdots', mint],
  den: ['\\frac{1}{\\sigma\\sqrt{2\\pi}}', C],
  ex: ['\\exp\\!\\left\\{-\\frac{(\\theta^Tx^{(i)}-y^{(i)})^2}{2\\sigma^2}\\right\\}', W],
  t1: ['L(\\theta_1)=x', Y],
  t2: ['L(\\theta_2)=y', C],
  gt: ['>', W],
  pos: ['>0', mint],
  log: ['\\log', W],
  ell: ['\\ell(\\theta)', Y],
  sum: ['\\sum_{i=1}^n', mint],
  left: ['\\bigg[', W],
  right: ['\\bigg]', W],
  frac: ['\\frac{(\\theta^Tx^{(i)}-y^{(i)})^2}{2\\sigma^2}', W],
  minus: ['-', red],
  nlog: ['n\\log', C],
  ds: ['\\frac1{\\sigma^2}', W],
  half: ['\\frac12', Y],
  sq: ['(\\theta^Tx^{(i)}-y^{(i)})^2', W],
  constant: ['C(\\sigma,n)', C],
  j: ['J(\\theta)', mint],
  norm: ['\\varepsilon^{(i)}\\overset{\\mathrm{iid}}{\\sim}\\mathcal{N}(0,\\sigma^2)', ice],
  query: ['p>0\\;?', Y],
  positive: ['p>0', C],
  zero: ['p=0', red],
  lzero: ['\\log 0', red],
  lg: ['\\log p', ice],
  p: ['p', mint],
  one: ['1', W],
  z: ['0', W],
  logp: ['p>0', mint],
  maxL: ['\\underset{\\theta}{\\operatorname{argmax}}\\,L(\\theta)', Y],
  maxl: ['\\underset{\\theta}{\\operatorname{argmax}}\\,\\ell(\\theta)', Y],
  minJ: ['\\underset{\\theta}{\\operatorname{argmin}}\\,J(\\theta)', mint],
  deriv: ['\\nabla_\\theta C(\\sigma,n)=0', ice],
  star: ['\\ast', Y],
  x: ['x', C],
  y: ['y', Y],
  distr: ['p(y\\mid x;\\theta)', C],
  dist: ['y\\mid x;\\theta\\ \\sim\\ \\mathcal{N}(\\theta^T x,\\sigma^2)', W],
  like: ['L(\\theta,\\sigma^2)', Y],
  sigma: ['\\sigma^2', C],
  tune: ['\\underset{\\theta,\\sigma^2}{\\operatorname{argmax}}\\,L(\\theta,\\sigma^2)', Y],
  lower: ['10^{-2}', W],
  upper: ['10^2', W],
  fixed: ['\\hat\\theta', mint],
  rel: ['\\ell(\\theta)-C(\\sigma,n)', Y],
  neg: ['-\\frac{1}{\\sigma^2}', C]
}
const id = k => 'd03' + k
async function init() {
  for (const [k, [s, col]] of Object.entries(terms)) await prep(id(k), s, col)
}
// Common optical axes for the operator signs, fractions, sums and factors.
const offsets = {
  prod: -0.065,
  sum: -0.075,
  sq: -0.07,
  t1: -0.012,
  t2: -0.012,
  maxL: 0.23,
  maxl: 0.23,
  minJ: 0.23,
  tune: 0.23,
  ds: -0.045,
  ex: -0.01,
  half: 0,
  den: -0.01
}
function row(seq, x, y, size, limit = 1620) {
  const keys = seq.split(' '),
    gap = 0.232
  const width = k => book.get(id(k)).w
  const total = keys.reduce((r, k) => r + width(k) + gap, -gap)
  const s = min(size, limit / total),
    w = total * s
  const a = { keys, w, s, x, y }
  let u = x - w / 2
  for (const k of keys) {
    const m = book.get(id(k)),
      v = y + (offsets[k] || 0) * s
    a[k] = [u + (m.w * s) / 2, v, s, m.w * s, m.h * s]
    u += (m.w + gap) * s
  }
  return a
}
function on(k, p, t = -1, start = -3, d = 1, a = 1) {
  write(id(k), p[0], p[1], p[2], t, start, start + d, a)
}
function ink(a, t = -1, start = -3, d = 1, opacity = 1) {
  let n = 0
  for (const k of a.keys) {
    const step = (d * a[k][3]) / a.w
    on(k, a[k], t, start + n, max(0.36, step * 1.48), opacity)
    n += step + (d * 0.232 * a.s) / a.w
  }
}
function fly(k, p, q, v, dy = 0, a = 1) {
  // Duplicate only below the first line. Starting at a smaller size
  // makes room for large limits, tall fractions and the next baseline.
  const d = q[1] - p[1]
  const copy = d > 190
  const start = copy ? [p[0], p[1] + min(0.65 * d, 150)] : p
  const [x, y] = arc(start, q, v, dy)
  tex(id(k), x, y, mix(p[2] * (copy ? 0.46 : 1), q[2], v), a * (copy ? E(v, 0, 0.24) : 1))
}
function inkLoop(x, y, rx, ry, a, b, n = 3.4, skew = 0, tilt = 0) {
  // Let a rounded stroke clear superscripts without changing its pen clock.
  for (let i = 0; i <= 96; i++) {
    const r = a + ((b - a) * i) / 96,
      u = Math.cos(r),
      v = Math.sin(r)
    const k = (Math.abs(u) ** n + Math.abs(v) ** n) ** (-1 / n)
    c.lineTo(x + rx * u * k - tilt * v, y + ry * v * k + skew * u)
  }
}
// Pen onset → horizontal and vertical clearance, centre offset and curvature.
const loopRoom = {
  1482.83: [10, 26, 0, 0, 4.25],
  1484.16: [-2, 16, -10, 0, 3.15],
  1576.36: [15, 28, 5, 0, 5.4],
  1584.43: [13, 24],
  1626.96: [11, 17, -1, 0, 4.2],
  1649.53: [9, 19, 0, 0, 3.84],
  1652.66: [3, 14, -34, 0, 2.7],
  1654.92: [11, 16, 0, 0, 4.9],
  1657.91: [12, 18],
  1690.1: [11, 17, 0, 0, 4],
  1692.47: [10, 17, 0, 0, 4],
  1699.27: [8, 22, 2],
  1711.61: [7, 18, 0, 0, 3.3],
  1713.85: [8, 21, 3],
  1723.49: [10, 23],
  1759.38: [12, 29, 0, 0, 5.3],
  1835.91: [7, 17, 2],
  1974.54: [-3, 14, -7, 0, 2.45],
  1984.46: [-7, 16, -2, 0, 3.04, -6]
}
function mark(p, t, a, b, col = red, pad = 18, edge = 'box') {
  const [x, y, , w, h] = p,
    alpha = win(t, a, b, 0.46)
  scope(alpha, () => {
    const u = w + 2 * pad,
      v = h + 2 * pad + (edge === 'tight' ? 0.19 * h : 0),
      progress = E(t, a, a + 0.78)
    c.beginPath()
    if (edge === 'oval') {
      if (loopRoom[a]) {
        const [px, py, dx = 0, dy = 0, n = 3.28, skew = -2] = loopRoom[a]
        inkLoop(
          x + dx,
          y + dy,
          w / 2 + px,
          h / 2 + py,
          PI * 1.38,
          PI * (1.38 + 2 * progress),
          n,
          skew,
          a === 1484.16 ? 5 : 0
        )
      } else c.ellipse(x, y, u * 0.57, v * 0.62, -0.018, PI * 1.38, PI * (1.38 + 2 * progress))
    } else {
      c.roundRect(x - u / 2, y - v / 2, u, v, edge === 'tight' ? Math.min(u, v) * 0.31 : 14)
      const L = (u + v) * 2
      c.setLineDash([max(0.01, L * progress), L])
    }
    stroke(col, 4.4)
  })
}
function around(a, b) {
  const x = a[0] - a[3] / 2,
    u = b[0] + b[3] / 2
  return [(u + x) / 2, (a[1] + b[1]) / 2, 0, u - x, max(a[4], b[4])]
}
function underline(p, t, start, end, col = Y, dy = 21) {
  const [x, y, , w, h] = p
  line(
    x - w / 2,
    y + h / 2 + dy,
    x + w * (E(t, start, start + 0.67) - 0.5),
    y + h / 2 + dy,
    col,
    4,
    win(t, start, end)
  )
}
function flow(q, t, a, b, col = W) {
  const p = E(t, a, a + 1.09),
    z = win(t, a, b)
  if (z > 0.001) {
    curve(q, col, 4, z, p)
    tip(q, col, 17, z, p)
  }
}
function padot(x, y, col, a = 1) {
  disk(x, y, 13, K, a)
  disk(x, y, 9, col, a)
}
// A section of the conditional Gaussian from the previous slide. Only its
// mean varies as the parameter changes. The observed ordinate stays fixed.
function bell(x, y, s, h, mu, sd, col, p = 1) {
  const n = 180,
    F = u => y - (h / sd) * exp(-0.5 * ((u - mu) / sd) ** 2)
  const end = x + s * (2 * p - 1)
  c.beginPath()
  c.moveTo(x - s, F(-s))
  for (let i = 1; i <= n; i++) {
    const u = s * ((2 * p * i) / n - 1)
    c.lineTo(x + u, F(u))
  }
  stroke(col, 5.5)
  c.lineTo(end, y)
  c.lineTo(x - s, y)
  c.closePath()
  c.fillStyle = grad(0, y - h / sd, 0, y, '#2E92DDAA', '#13286730')
  c.fill()
  return F
}
function observed(t) {
  const move = E(t, 1451.75, 1456.12)
  const y = 632 + 88 * move,
    x = 960,
    h = 323 - 53 * move
  const off =
    -152 +
    238 * E(t, 1463.42, 1468.91) -
    249 * E(t, 1475.38, 1479.87) +
    214 * E(t, 1479.94, 1484.3) -
    263 * E(t, 1492.4, 1496.54) +
    285 * E(t, 1498.53, 1504.51) -
    245 * E(t, 1505.05, 1507.17)
  const u = 126
  line(x - 656, y, x + 656, y, W, 3)
  const F = bell(x, y, 631, h * 132, off, 132, C)
  const o = E(t, 1469.4, 1472.68)
  line(x + off, y, x + off, F(off), C, 2.6, 0.69)
  on('mu', [x + off, y + 63, 56], t, 1449.58, 1.96, 1 - E(t, 1462, 1464.9))
  line(x + u, y, x + u, F(u), Y, 5)
  padot(x + u, F(u), Y)
  on('pt', [x + u, y + 61, 54], t, 1449.66, 1.38)
  on('pair', [x - 395, y + 61, 54], t, 1470.03, 2.61)
  on('ge', [x + 424, 514, 65], t, 1508.38, 1.34)
}
const likelihood = (x = 960, y = 212, s = 81) => row('lk eq joint equals prod obs', x, y, s)
terms.equals = terms.eq
terms.sd = ['\\sigma', Y]
function introduction(t) {
  const a = likelihood()
  scope(1 - E(t, 1510.32, 1513.27), () => observed(t))
  ink(a, t, 1453.21, 8.98)
  underline(a.lk, t, 1455.36, 1463.13)
  // The actual large red rectangle, smaller oval and briefly overdrawn
  // annotation are the lecturer's own visual joke, erased on the next beat.
  mark(around(a.prod, a.obs), t, 1480.82, 1492.24, red, 14)
  mark(a.obs, t, 1482.83, 1492.24, red, 11, 'oval')
  const [x, y, , w, h] = a.obs
  mark([x + w * 0.412, y, 0, w * 0.122, h * 0.75], t, 1484.16, 1492.24, red, 5, 'oval')
  scope(win(t, 1488.6, 1492.12, 0.42), () => {
    const path = [
      [-0.39, 0.12],
      [0.34, -0.41],
      [-0.28, 0.31],
      [0.44, -0.29],
      [0.14, 0.27],
      [0.41, 0.04]
    ]
    for (let i = 1; i < path.length; i++) {
      const [p, q] = [path[i - 1], arc(path[i - 1], path[i], E(t, 1488.73 + i * 0.24, 1489.02 + i * 0.24))]
      line(x + p[0] * w, y + p[1] * h, x + q[0] * w, y + q[1] * h, red, 5)
    }
  })
  underline(a.obs, t, 1493.18, 1503.62, C)
  mark(a.prod, t, 1511.77, 1516.62, mint, 8.5, 'tight')
  const iid = E(t, 1515.73, 1518.22)
  const contraction = E(t, 1522.11, 1524.04)
  label(
    'i.i.d.',
    960 - 463 * E(t, 1550.55, 1554.45),
    483 - 98 * contraction,
    61,
    mint,
    iid * (1 - E(t, 1566.32, 1571.81))
  )
  const every = row('every', 960, 588, 74)
  scope(win(t, 1523.24, 1555.02, 1.09), () => {
    ink(every, t, 1523.61, 6.52)
    // Keep the spoken data dimensions in the subtitles. A brace under
    // the entire density would give the scalar likelihood a matrix shape.
  })
  mark(a.prod, t, 1537.5, 1551.13, red, 8.5, 'tight')
  mark(a.joint, t, 1540.37, 1551.13, red, 9, 'tight')
  const factors = row('first dots last', 960, 609, 70)
  ink(factors, t, 1554.83, 5.72, 1 - E(t, 1567.33, 1571.1))
  scope(win(t, 1554.69, 1568.84, 1), () => {
    for (const [i, k] of ['first', 'last'].entries()) {
      const u = factors[k][0],
        v = a.obs[0] + (i * 2 - 1) * 97
      flow(
        [
          [v, 288],
          [v, 395],
          [u, 375],
          [u, 526]
        ],
        t,
        1554.71 + i * 2,
        1564.87,
        mint
      )
    }
  })
}
// Keep the whole product while opening a single p on the next row.
const product = (y, s = 75) => row('lk eq prod den ex', 960, y, s)
function score(t) {
  const a = likelihood(),
    v = E(t, 1597.52, 1604.9),
    b = product(520 - 275 * v, 76)
  scope(1 - E(t, 1597.17, 1599.5), () => ink(a))
  const f = E(t, 1572.86, 1575.57)
  for (const k of ['lk', 'eq', 'prod']) fly(k, a[k], b[k], f, 15, E(f, 0, 0.44))
  on('den', b.den, t, 1574.98, 1.01)
  on('ex', b.ex, t, 1575.06, 2.27)
  mark(around(b.prod, b.ex), t, 1576.36, 1588.98, red, 15, 'oval')
  flow(
    [
      [a.obs[0] - 106, 279],
      [a.obs[0] - 123, 344],
      [b.ex[0] - 65, 342],
      [b.ex[0] - 36, 402]
    ],
    t,
    1580.09,
    1588.75,
    red
  )
  mark(a.lk, t, 1584.43, 1588.93, red, 19, 'oval')
  mark(around(b.prod, b.ex), t, 1596.22, 1604.82, red, 16)
  comparison(t)
}
function comparison(t) {
  const compare = row('t1 gt t2', 960, 612, 91)
  on('t1', compare.t1, t, 1605.73, 4.52)
  on('t2', compare.t2, t, 1608.1, 4.33)
  on('gt', compare.gt, t, 1612.43, 1.08)
  underline(compare.t1, t, 1614.15, 1624.31, Y, 37)
}
const logrow = (y, s = 73) => row('ell eq sum left log den minus frac right', 960, y, s)
const short = (y, s = 84) => row('ell eq constant minus ds j', 960, y, s)
const expand = (y, s = 71) => row('ell eq nlog den minus ds half sum sq', 960, y, s)
function logs(t) {
  // The comparison remains through the question, then clears as the product moves.
  scope(1 - E(t, 1624.88, 1626.08), () => comparison(t))
  const r = E(t, 1625.19, 1629.87)
  const a = product(245 - 59 * r, 76 - 8 * r)
  const b = logrow(651)
  const q = row('ell eq log lk', 960, 415, 76)
  ink(a)
  mark(a.den, t, 1626.96, 1632.94, C, 11, 'oval')
  const positive = win(t, 1633.56, 1639.14)
  const whole = around(a.den, a.ex)
  mark(whole, t, 1633.16, 1639.47, mint, 10)
  on('pos', [whole[0], 377, 73], t, 1634.19, 1.58, positive)
  ink(q, t, 1638.37, 3.12, 1 - win(t, 1641.89, 1647.68, 0.98))
  const p = E(t, 1642.7, 1646.76)
  // As log splits the product, factors take their new slots under a sum.
  const from = { sum: 'prod', den: 'den', frac: 'ex' }
  for (const [k, old] of Object.entries(from)) fly(k, a[old], b[k], p)
  for (const k of ['ell', 'eq', 'log']) fly(k, q[k], b[k], E(t, 1641.96, 1643.9))
  for (const k of ['left', 'right']) on(k, b[k], t, 1646.13, 0.93)
  // Carry the sign from the exponent alongside its quadratic.
  fly('minus', [a.ex[0] - 0.193 * a.ex[3], a.ex[1], a.ex[2]], b.minus, p)
  mark(around(b.log, b.den), t, 1649.53, 1667.47, red, 9, 'oval')
  const [ax, ay, s, w] = a.ex
  mark([ax - w * 0.193, ay, 0, 53, 33], t, 1652.66, 1667.27, red, 6, 'oval')
  mark(b.frac, t, 1654.92, 1667.47, red, 8, 'oval')
  mark(b.ell, t, 1657.91, 1667.47, red, 13, 'oval')
  mark([960, 415, 0, q.w, 87], t, 1660.16, 1667.47, red)
  underline(a.lk, t, 1669.32, 1678.76)
  underline(b.minus, t, 1677.51, 1684.04, red)
}
function simplify(t) {
  const rise = E(t, 1684.92, 1687.46)
  const retire = E(t, 1720.24, 1723.16)
  const a = logrow(651 - 474 * rise)
  const b = expand(447 - 220 * retire)
  const q = short(723 - 178 * retire)
  scope(1 - E(t, 1683.71, 1684.96), () => {
    ink(product(186, 68))
    ink(row('ell eq log lk', 960, 415, 76))
  })
  scope(1 - E(t, 1718.98, 1720.62), () => ink(a))
  const p = E(t, 1688.49, 1690.71)
  scope(E(t, 1687.22, 1688.45), () => {
    for (const k of ['ell', 'eq', 'den', 'minus']) fly(k, a[k], b[k], p)
    const drop = E(t, 1687.42, 1688.88),
      slide = E(t, 1688.87, 1689.82)
    on(
      'sum',
      [
        mix(a.sum[0], b.sum[0], slide),
        mix(a.sum[1] + 151, b.sum[1], drop) + 224 * E(t, 1688.02, 1688.93) * (1 - E(t, 1689.85, 1690.85)),
        b.s * (0.6 + 0.4 * drop)
      ],
      -1,
      -3,
      1,
      E(drop, 0, 0.25)
    )
    const u = E(t, 1688.18, 1690.93)
    on('nlog', b.nlog, t, 1689.63, 1.51)
    fly('sq', a.frac, b.sq, u)

    for (const k of ['ds', 'half']) on(k, b[k], t, 1690.05, 1.14)
  })
  mark(around(b.nlog, b.den), t, 1690.1, 1702.64, red, 9, 'oval')
  mark(around(a.log, a.den), t, 1692.47, 1702.64, red, 8, 'oval')
  underline(around(b.sum, b.sq), t, 1694.62, 1702.71)
  // Preserve the 1/2 next to the sum while condensing it to J.
  const v = E(t, 1696.25, 1698.85)
  scope(E(v, 0, 0.25), () => {
    for (const k of ['ell', 'eq', 'minus', 'ds'])
      fly(k, b[k], q[k], k === 'ds' || k === 'minus' ? E(t, 1696.25, 1697.28) : v)
    on('constant', q.constant, t, 1696.41, 2.06)
    on('j', q.j, t, 1698.32, 1.29)
  })
  mark(q.j, t, 1699.27, 1703.65, red, 11, 'oval')
  mark(around(b.sum, b.sq), t, 1707.97, 1717.79, red, 11)
  mark(b.half, t, 1711.61, 1717.79, red, 10, 'oval')
  flow(
    [
      [b.half[0] + 22, 557],
      [b.half[0] + 84, 590],
      [q.j[0] - 152, 567],
      [q.j[0] - 43, 630]
    ],
    t,
    1713.43,
    1717.81,
    red
  )
  mark(q.j, t, 1713.85, 1717.81, red, 13, 'oval')
  const data = E(t, 1731.44, 1734.53)
  scope(1 - data, () => mark(q.constant, t, 1723.49, 1734.69, C, 16, 'oval'))
  scope(data, () => {
    on('norm', [960, 758, 75], t, 1732.5, 4.65)
    underline([1136, 766, 0, 77, 74], t, 1737.3, 1739.27, C, 9)
    underline([888, 758, 0, 91, 74], t, 1739.67, 1743.91, mint, 9)
  })
}
function question(t) {
  const a = product(171, 70)
  const z = E(t, 1767.45, 1768.73)
  const back = E(t, 1789.77, 1791.07)
  const e = E(t, 1751.07, 1752.57)
  scope(1 - e, () => {
    ink(expand(227))
    ink(short(545))
    on('norm', [960, 758, 75])
  })
  scope(1 - E(t, 1765.62, 1767.69) + E(t, 1790.93, 1792.31), () => {
    const y = 762,
      x = 960,
      u = E(t, 1752.13, 1755.31)
    scope(u, () => {
      ink(a)
      mark(around(a.den, a.ex), t, 1759.38, 1766.01, red, 13, 'oval')
      line(x - 623, y, x + 623, y, W, 3)
      const F = bell(x, y, 595, 291 * 154, 0, 154, C)
      const w = -221 + 612 * E(t, 1759.4, 1764.68) - 287 * back
      line(x + w, y, x + w, F(w), Y, 5)
      padot(x + w, F(w), Y)
    })
  })
  on('positive', [1429, 481, 72], t, 1760, 2.64)
  on('query', [960, 391, 83], t, 1747.02, 2.9, 1 - E(t, 1759.12, 1760.57))
  // The domain warning is on log itself. No distribution or fictitious
  // outcomes are supplied. Neither the curve nor the marker evaluates log 0.
  scope(z * (1 - back), () => {
    const x = 527,
      y = 368,
      s = 449,
      v = 162
    arrow(x - 85, y, 1596, y, W, 3)
    arrow(x, 810, x, 77, W, 3)
    on('p', [1647, y, 55])
    on('lg', [404, 100, 55])
    on('z', [489, y + 44, 44])
    on('one', [x + s, y + 49, 44])
    const sample = r => [x + s * Math.exp(r), y - v * r]
    c.beginPath()
    for (let k = 0; k <= 130; k++) {
      const p = sample(0.81 - (k * 3.5) / 130)
      if (k === 0) c.moveTo(...p)
      else c.lineTo(...p)
    }
    stroke(C, 5)
    const r = 0.59 - 3.24 * E(t, 1771.1, 1784.76)
    const p = sample(r)
    line(p[0], y, ...p, Y, 3)
    padot(...p, Y)
    on('zero', [1264, 599, 75], t, 1768.13, 1.71)
    on('lzero', [1264, 747, 72], t, 1782.45, 1.36)
    line(1167, 778, 1361, 716, red, 6, E(t, 1784, 1784.65))
  })
}
function draw(t) {
  if (t < 1572.56) introduction(t)
  else if (t < 1624.88) score(t)
  else if (t < 1683.69) logs(t)
  else if (t < 1746.5) simplify(t)
  else if (t < 1808.8) scope(1 - E(t, 1808.22, 1808.8), () => question(t))
  else if (t < 1876.37) equivalence(t)
  else if (t < 1952) forward(t)
  else if (t < 1984) recall(t)
  else variance(t)
}
module.exports = { init, draw }
function chain(y, s = 71) {
  return row('maxL eq maxl equals minJ', 960, y, s, 1662)
}
function equivalence(t) {
  const y = 450 - 245 * E(t, 1816.91, 1821.27)
  const a = chain(705 - 258 * E(t, 1825.3, 1829.77))
  const eq = short(y)
  const open = E(t, 1808.8, 1809.36)
  const close = E(t, 1868.67, 1873.11)
  scope(open * (1 - close), () => {
    ink(eq)
    mark([960, y, 0, eq.w, 193], t, 1829.38, 1833.67, red, 4, 'oval')
    mark(eq.j, t, 1835.91, 1841.38, red, 10, 'oval')
    mark(eq.minus, t, 1837.42, 1841.38, red, 7, 'oval')
  })
  on('maxL', a.maxL, t, 1811.42, 3.57)
  underline(a.maxL, t, 1813.23, 1816.82)
  for (const k of ['eq', 'maxl']) on(k, a[k], t, 1829.29, 3.38)
  for (const k of ['equals', 'minJ']) on(k, a[k], t, 1841.19, 2.97)
  // Measured data stay fixed as the position of a Gaussian changes.
  scope(win(t, 1818.27, 1826.04, 0.99), () => {
    const x = 1272,
      mu = -118 + 266 * E(t, 1819.25, 1824.6),
      y = 715
    const F = bell(x, y, 532, 29300, mu, 133, C)
    line(x - 538, y, x + 538, y, W, 3)
    line(x + 148, y, x + 148, F(148), Y, 4)
    padot(x + 148, F(148), Y)
    on('pt', [x + 148, y + 57, 56])
  })
  scope(win(t, 1843.11, 1851.42, 0.8), () => {
    underline(a.minJ, t, 1843.18, 1846.26, mint, 17)
    underline(a.maxL, t, 1845.77, 1848.14, Y, 17)
    flow(
      [
        [a.maxL[0] + 101, 605],
        [832, 825],
        [1366, 817],
        [a.minJ[0], 593]
      ],
      t,
      1846.33,
      1851.37,
      mint
    )
  })
  scope(win(t, 1850.45, 1862.39, 1), () => {
    on('deriv', [960, 718, 73], t, 1850.55, 3.81)
    underline(eq.constant, t, 1851.33, 1856.86, C)
    underline(eq.j, t, 1857.05, 1862.16, mint)
  })
  // The *terms*, rather than the lecturer's aside, remain during his pause.
  scope(E(t, 1869.86, 1872.44), () => {
    label('maximum likelihood', a.maxL[0], 645, 50, Y)
    label('least squares', a.minJ[0], 645, 50, mint, E(t, 1873.22, 1875.22))
  })
}
function forward(t) {
  const lift = E(t, 1876.37, 1878.38)
  const a = chain(447 - 283 * lift, 71 - 11 * lift)
  const c0 = E(t, 1878.57, 1880.62)
  const normal = E(t, 1934.87, 1937.71)
  const switchRow = E(t, 1906.09, 1910.03)
  scope(1 - lift, () => {
    label('maximum likelihood', a.maxL[0], 645, 50, Y)
    label('least squares', a.minJ[0], 645, 50, mint)
  })
  for (const k of a.keys) on(k, a[k], -1, -3, 1, 1 - c0)
  const ready = E(t, 1877.77, 1880.67)
  scope(ready * (1 - normal), () => {
    const x = 960,
      y = 568 - 144 * switchRow
    const u = E(t, 1891.19, 1896.66) - E(t, 1905.26, 1910.18)
    const mu = -107 + 215 * u
    const F = bell(x, y, 382, 19483, mu, 84, C)
    line(x - 386, y, x + 386, y, W, 3)
    const sample = mu + 76
    line(x + sample, y, x + sample, F(sample), Y, 4)
    padot(x + sample, F(sample), Y)
    on('x', [282, y - 133, 102], t, 1878.02, 1.21)
    on('y', [1647, y - 133, 102], t, 1881.91, 1.32)
    arrow(373, y - 133, 539, y - 133, C, 5, E(t, 1879.66, 1881.04))
    arrow(1398, y - 133, 1552, y - 133, Y, 5, E(t, 1881.04, 1882.49))
    on('distr', [960, y + 101, 73], t, 1880, 2.68)
    scope(win(t, 1881.17, 1906.51, 1), () => {
      label('forward model', 327, 580, 52, ice)
      on('star', [523, 541, 94], t, 1888.11, 1.33, 1 - E(t, 1901.16, 1904.66))
    })
    const to = E(t, 1909.01, 1912.75)

    arrow(960, 589, 960, 627, Y, 4, to)
    scope(win(t, 1927.22, 1935.06, 1), () => {
      label('discrete errors', 386, 706, 48, C, E(t, 1929.66, 1930.89))
      label('count errors', 1539, 706, 48, mint, E(t, 1930.71, 1931.76))
    })
  })
  const next = chain(588)
  const carry = E(t, 1935.93, 1938.17)
  on(
    'maxL',
    [mix(960, next.maxL[0], carry), mix(727, next.maxL[1], carry), mix(76, next.s, carry)],
    t,
    1909.32,
    3.72
  )
  scope(E(t, 1938.21, 1939.76), () => {
    ink(short(287))
    for (const k of next.keys) if (k !== 'maxL') on(k, next[k])
  })
}
function recall(t) {
  const p = E(t, 1962.71, 1965.44)
  const a = chain(588)
  scope(1 - p, () => {
    ink(short(287))
    underline(a.maxL, t, 1953.48, 1960.83)
    underline(a.minJ, t, 1959.09, 1963.97, mint)
  })
  scope(1 - E(t, 1965.59, 1967.35), () => ink(a))
  const x = 960,
    y = 320
  const obs = row('obs', x, 587, 92)
  on('dist', [x, y, 89], t, 1964.68, 4.12)
  ink(obs, t, 1967.27, 3.76)
  underline(obs.obs, t, 1968.3, 1970.11, C, 14)
  const w = book.get(id('dist')).w * 89
  underline([x + w * 0.25, y, 0, w * 0.5, 99], t, 1970.49, 1973.17, mint)
  mark([946, 587, 0, 51, 99], t, 1972.72, 1974.65, C, 3, 'oval')
  mark([1183, 587, 0, 55, 83], t, 1974.54, 1976.88, Y, 3, 'oval')
}
// J varies on the horizontal axis. At any positive fixed variance, log L
// minus its constant is -J/variance. This is an identity, not sampled data.
function variance(t) {
  const a = E(t, 1988.5, 1991.94)
  const shift = E(t, 2004.52, 2008.16)
  const change = E(t, 2024.56, 2026.35)
  const obs = row('obs', 960, 587, 92)
  scope(1 - E(t, 1988.5, 1990.13), () => ink(obs))
  on('dist', [960, 320 - 127 * a, 89 - 16 * a], -1, -3, 1, 1 - change)
  const w = book.get(id('dist')).w * 89
  mark([960 + w * 0.409, 320, 0, 121, 115], t, 1984.46, 1988.41, C, 6, 'oval')
  scope(E(t, 1990.13, 1991.94) * (1 - change), () => {
    const x = 960 - 408 * shift,
      y = 669
    const F = bell(x, y, 436, 23804, 102, 113, C)
    line(x - 461, y, x + 461, y, W, 3)
    const tip = F(102 + 113)
    line(x + 102, tip, x + 102 + 113, tip, Y, 4)
    on('sd', [x + 155, tip + 39, 49], t, 1990.73, 1.25)
    for (const q of [0, 1]) line(x + 102 + q * 113, tip - 13, x + 102 + q * 113, tip + 13, Y, 3)

    label('fixed', x - 202, 494, 53, ice, win(t, 1996.18, 2006.35, 1))
    on('tune', [1390, 528, 66], t, 2006.76, 4.12)
    underline([1478, 528, 0, 373, 97], t, 2013.06, 2015.83)
    label('prior distribution', 1390, 730, 47, C, win(t, 2018.97, 2024.41, 1))
  })
  const travel = E(t, 2025.26, 2027.16)
  on('sigma', [mix(960 - 408 * shift, 1481, travel), mix(757, 321, travel), 76], t, 1990.88, 1.59)
  scope(E(t, 2026.49, 2027.75), () => {
    const base = short(132, 75)
    ink(base)
    const s = E(t, 2033.3, 2037.68)
    // A sweep in log variance, reaching both endpoints mentioned in class.
    const logVar =
      0.094 * pulse(t, 2027.4, 4.5) +
      0.52 * pulse(t, 2035.41, 5.7) -
      0.32 * pulse(t, 2041.2, 4.6) +
      0.16 * pulse(t, 2050.7, 4.57) -
      2 * E(t, 2055.6, 2058.44) +
      4 * E(t, 2058.42, 2062.81) -
      2 * E(t, 2062.98, 2067.96)
    const left = 388,
      top = 391,
      h = 384,
      width = 625
    arrow(left, top + 432, left, top - 79, W, 3)
    arrow(left - 42, top, left + width + 60, top, W, 3)
    on('j', [1154, top, 57])
    on('rel', [left, top - 126, 51])
    const graph = (d, col, w, a = 1) => {
      const slope = (Math.pow(10, -d) * h) / width
      const dx = min(width, h / slope)
      line(left, top, left + dx, top + dx * slope, col, w, a)
    }
    const family = win(t, 2035.51, 2052.66, 2.2)
    for (const [d, col] of [
      [-0.72, L],
      [-0.41, P],
      [0.25, C],
      [0.52, B]
    ])
      graph(d, col, 3.8, family)
    graph(logVar, Y, 6)
    const gauge = 1481,
      y = 422

    line(gauge - 213, y, gauge + 213, y, C, 4)
    for (const j of [-2, 0, 2]) line(gauge + 103 * j, y - 13, gauge + 103 * j, y + 13, C, 3, s)
    padot(gauge + 103 * logVar, y, Y)
    for (const [j, k] of [
      [-2, 'lower'],
      [0, 'one'],
      [2, 'upper']
    ])
      on(k, [gauge + 103 * j, y + 55, 46], t, 2056.76 + j * 0.19, 1.13)
    on('minJ', [gauge, 683, 67], t, 2051.01, 3.75)
    underline([gauge, 683, 0, 389, 112], t, 2059.12, 2068.72, mint)
  })
}
