'use strict'
const {
  c,
  K,
  C,
  G,
  O,
  Y,
  W,
  L,
  P,
  M,
  R,
  B,
  scope,
  at,
  view,
  put,
  eq,
  row,
  item,
  move,
  render,
  trace,
  line,
  dot,
  ray,
  dash,
  lerp,
  E,
  mix,
  circ,
  stroke,
  loop,
  bezier,
  book,
  network,
  frame,
  bounds,
  note,
  textFont,
  box,
  under,
  per,
  tip,
  curve
} = require('./seq.cjs')
const S = require('./sampling.cjs')
const { PI, sin, cos, min, max, abs, exp } = Math
async function init() {
  await S.init({
    genword: ['\\text{generation}', G],
    decode: ['\\text{decoding}', L],
    divide: ['/', M],
    prod: ['\\prod_{t=1}^{T}', W],
    maximize: ['\\max_{\\theta}', Y, 0.12],
    log: ['\\log', W],
    likelihood: ['\\text{likelihood}', Y],
    score: ['p_\\theta(x_1,\\ldots,x_T)', P],
    data: ['(x_1,\\ldots,x_T)', C]
  })
}
function likelihood(t) {
  const { u, hl } = view(t)
  const shift = E(t, 1561.79, 1565.42)
  const z = E(t, 1575.37, 1578.67)
  const center = mix(960, 943, shift)
  const main = S.general(t, 132 + 130 * (E(t, 1557, 1559.72) - E(t, 1561.43, 1564.58)), 60)
  const sequence = put('data', center, 360, 74, t, 1564.38, 1567.32, 1 - z)
  const p = row('maximize score eq prod gen left xt part pre right', 960, 585, 70)
  const extra = E(t, 1579.12, 1581.63)
  const maxed = row('maximize score', 960, 585, 85)
  const x = mix(960, p[1].x, E(t, 1570.09, 1573.86)),
    y = p[1].y
  if (t < 1579.12) put('score', x, y, p[1].s, t, 1567.2, 1570.12)
  else {
    move(p[1], maxed[1], E(extra, 0.23, 0.69))
    item(maxed[0], t, 1580.3, 1582.54)
  }
  render(p.slice(2), t, 1573.84, 1578.72, 1 - E(extra, 0, 0.31))
  if (t > 1574 && t < 1579.6) {
    const p2 = bounds(p, 4, 9)
    const a = bounds(main, 0, 5)
    under(a, t, 1574.52, 1579.53, C)
    under(p2, t, 1577.09, 1579.53, C)
  }
}
function generate(t) {
  const { u, hl } = view(t)
  const k = E(t, 1599.4, 1602.59)
  const v = E(t, 1606.58, 1608.89)
  const r = E(t, 1629.83, 1633.07)
  eq('genword divide decode', 960, 446 - 214 * k, 75, t, 1588.44, 1593.61, 1 - v)
  const xs = [549, 838, 1127, 1416]
  for (let [j, name] of ['xs', 'x2', 'x3', 'dots'].entries()) {
    const p = E(t, 1602.01 + j * 0.72, 1602.83 + j * 0.72)
    const A = 1 - E(t, 1605.4, 1607.56)
    if (j > 0) ray([xs[j - 1] + 72, 513], [xs[j] - 72, 513], p, M, 4.6, 15, A)
    if (j !== 0) put(name, xs[j], 513, 70, t, 1602.09 + j * 0.69, 1603.06 + j * 0.69, A)
  }
  const size = 77 - 14 * r,
    y = 451 - 323 * r
  const parts = row('xt sim soft left f left xzeroPre right right', 960, y, size)
  const x = parts[0].x
  const f = E(t, 1611.46, 1613.22)
  const first = mix(713, x, f)
  const pos = mix(845, parts[1].x, f)
  const h = 1 - E(t, 1621.37, 1622.65)
  const leap = E(t, 1605.72, 1607.62)
  put('xs', mix(xs[0], first, leap), mix(513, y, leap), mix(70, size, leap), t, 1602.09, 1603.06, h)
  put('xt', x, y, size, t, 1622.58, 1624.33)
  put('sim', pos, y, size, t, 1607.68, 1608.49)
  put('p', 1006, y, size, t, 1608.83, 1610.42, 1 - f)
  S.schedule(parts, t, [
    [2, 4, 1613.16, 1616.57],
    [4, 6, 1616.67, 1618.12],
    [6, 9, 1618.13, 1627.39]
  ])
  under(parts[6], t, 1626.25, 1631.39, C)
  under(parts[2], t, 1649.61, 1652.91, P)
  under(parts[2], t, 1678.02, 1681.78, P)
}
function bez(path, t) {
  const s = 1 - t
  return [0, 1].map(
    k =>
      s * s * s * path[0][k] +
      3 * s * s * t * path[1][k] +
      3 * s * t * t * path[2][k] +
      t * t * t * path[3][k]
  )
}
function feedback(t, seq, a, b, x0, y0, x1, y1) {
  const path = [
    [x0 + 61, y0],
    [x0 + 205, y0 - 13],
    [x1 - 205, y1 + 13],
    [x1 - 60, y1]
  ]
  const k = E(t, a, b)
  if (k <= 0) return
  curve(path, G, 4, 1, k)
  const z = bez(path, k)
  if (k < 1) {
    return () => {
      c.beginPath()
      c.arc(z[0], z[1], 41, 0, 2 * PI)
      c.fillStyle = K
      c.fill()
      put(seq, z[0], z[1], 55)
    }
  } else tip(path, G, 16, 1, k)
}
function diagram(t, t0 = true) {
  const { u } = view(t)
  const yt = 302,
    yb = 762
  const xs = [413, 944, 1475],
    tokens = []
  const times = t0
    ? [
        [1633.72, 1635.71, 1638.28, 1640.33, 1640.33, 1643.56],
        [1643.22, 1644.22, 1647.19, 1648.93, 1651.44, 1653.64],
        [1653.31, 1654.02, 4e3, 4e3 + 1, 4e3 + 2, 4e3 + 3]
      ]
    : [
        [1670.67, 1673.23, 1674.21, 1675.73, 1675.96, 1678.91],
        [1678.64, 1679.7, 1680.68, 1682.52, 1684.3, 1685.53],
        [1685.12, 1686.32, 1686.47, 1687.73, 4e3, 4e3 + 1]
      ]
  const colnames = ['begin', 'xs', 'x2', 'x3']
  for (let [j, x] of xs.entries()) {
    const [a, b, i, k, m, n] = times[j]
    const q = E(t, b - 0.69, b + 0.81)
    put(colnames[j], x, yb, 71, t, a, b)
    if (!j) put('bos', x, 842, 41, t, a + 0.71, b + 0.77)
    ray([x, yb - 50], [x, 620], q, M, 4.8, 16)
    ray([x, 442], [x, yt + 61], E(t, i - 0.58, i + 0.58), L, 4.8, 16)
    put(colnames[j + 1], x, yt, 72, t, i, k)
    if (j < 2) tokens.push(feedback(t, colnames[j + 1], m, n, x, yt, xs[j + 1], yb))
  }
  const r = t0 ? E(t, 1644.31, 1647.71) : 1
  const x = mix(413, 944, r),
    w = mix(469, 1498, r)
  const a = t0 ? 1635.6 : 1667.46,
    b = t0 ? 1638.5 : 1670.16
  // The return paths pass behind the architecture, not across its label.
  scope(E(t, a, b), () => box(x - w / 2 + 2, 442, w - 4, 177, K))
  const k = E(t, a, mix(a, b, 0.52))
  if (k > 0)
    scope(1, () => {
      c.beginPath()
      c.roundRect(x - w / 2, 442, w, 178, 14)
      c.setLineDash([2 * (w + 178) * k, 2 * (w + 178) + 6])
      stroke(B, 4.4)
    })
  put('transformer', x, 531, 58, t, mix(a, b, 0.46), b)
  for (const draw of tokens) if (draw) draw()
}
function observed(t) {
  const a = E(t, 1659.13, 1661.35)
  const parts = row('log gen left seq right', 960, 549, 89)
  render(parts.slice(3, 4), t, 1659.82, 1661.19)
  render(parts.slice(0, 3), t, 1661.54, 1663.23)
  render(parts.slice(4), t, 1663.23, 1663.59)
  under(parts[3], t, 1663.65, 1666.71, C)
}
function draw(t) {
  if (t < 1591.7) scope(1 - E(t, 1588.57, 1591.63), () => likelihood(t))
  if (t >= 1588.44 && t < 1707.44) scope(1 - E(t, 1705.9, 1707.39), () => generate(t))
  if (t >= 1633.72 && t < 1660.79) scope(1 - E(t, 1658.24, 1659.91), () => diagram(t, true))
  if (t >= 1659.76 && t < 1668.14) scope(1 - E(t, 1666.14, 1668.13), () => observed(t))
  if (t >= 1667.43 && t < 1704.79) scope(1 - E(t, 1702.37, 1704.78), () => diagram(t, false))
  if (t >= 1703.88) S.prompt(t, 960, 442 + 158 * (1 - E(t, 1708.49, 1712.81)))
}
module.exports = { init, draw }
