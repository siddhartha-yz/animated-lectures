'use strict'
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
  prep,
  book,
  write,
  label,
  scope,
  disk,
  line,
  stroke,
  arrow,
  mix,
  E,
  win,
  pulse,
  curve,
  tip,
  R,
  O,
  M,
  tau,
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
  kms,
  plane,
  axes,
  center,
  cross,
  loop
} = require('./kmeans.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot } = Math
const init = () =>
  load({
    q: ['?', W],
    d1: ['1', Y, -0.085],
    d2: ['2', Y, -0.085],
    d3: ['3', Y, -0.085],
    d4: ['4', Y, -0.085],
    d5: ['5', Y, -0.085],
    d10: ['10', Y, -0.085],
    d20: ['20', Y, -0.085],
    jn: ['\\frac{J(C,\\mu)}{n}', P],
    J1: ['J', P],
    bar: ['/', W],
    n: ['n', W],
    decr: ['\\searrow', W],
    L1: ['\\lambda_1', C],
    L2: ['\\lambda_2', C],
    Ld: ['\\lambda_d', C],
    gte: ['\\geq', W],
    a1: ['A', C],
    ac: ['A^c', R]
  })
// All measurements from the 1491 s frame, scaled to a width of 1152 px.
// The starts below reproduce the two fixed points at k=2 and the two k=3
// choices discussed in class. Only the sketched data are used in the chart.
const pts = [
  [654, 436],
  [683, 435],
  [656, 468],
  [690, 466],
  [656, 514],
  [687, 511],
  [661, 537],
  [688, 534],
  [777, 424],
  [798, 421],
  [777, 456],
  [801, 451],
  [784, 501],
  [802, 503],
  [789, 530],
  [806, 529]
]
const onsets = [
  1465.53, 1465.96, 1466.29, 1466.73, 1468.81, 1469.04, 1469.41, 1469.71, 1470.39, 1470.75, 1471.18, 1471.6,
  1472.27, 1472.6, 1473.06, 1473.45
]
const color = [C, R, G, Y]
const dist = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2
function solve(...idx) {
  let centers = idx.map(i => pts[i]),
    history = [centers]
  for (let it = 0; it < 20; it++) {
    let z = pts.map(p => centers.reduce((q, v, j) => (dist(v, p) < dist(centers[q], p) ? j : q), 0))
    const groups = centers.map((_, j) => pts.filter((p, i) => z[i] === j))
    const next = groups.map(g => [0, 1].map(j => g.reduce((a, b) => a + b[j], 0) / g.length))
    if (next.every((v, i) => dist(v, centers[i]) === 0))
      return {
        centers,
        z,
        groups,
        history,
        cost: pts.reduce((a, p, i) => a + dist(p, centers[z[i]]), 0) / pts.length
      }
    centers = next
    history.push(centers)
  }
  throw Error('L09 sketch did not converge')
}
const one = solve(0),
  two = solve(0, 8),
  other = solve(0, 4),
  three = solve(0, 8, 12),
  four = solve(0, 8, 4, 12)
const cases = [one, two, three, four]
function drawSet(t, x, y, s, opt = {}) {
  const { z, centers } = opt.run || {}
  const as = p => [x + s * (p[0] - 730), y + s * (p[1] - 479)]
  const dim = opt.center || 0
  const m = opt.mapped ?? 1
  const stops = opt.path
  if (centers && opt.lines > 0) {
    pts.forEach((p, i) => {
      const [u, v] = as(p),
        [a, b] = as(centers[z[i]])
      line(u, v, mix(u, a, opt.lines), mix(v, b, opt.lines), color[z[i]], 2.5, 0.83 * opt.lines)
    })
  }
  pts.forEach((p, i) => {
    let a = onsets[i]
    const [u, v] = as(p)
    if (m < 1 || !z) cross(t, u, v, 3.38 * s, W, a, a + 0.32, 0.77, 1 - (z ? m : 0))
    if (m && z) cross(t, u, v, 3.38 * s, color[z[i]], a, a + 0.32, 0.77, m)
  })
  if (centers && dim)
    centers.forEach((v, j) => {
      let loc = stops ? stops[j] : v
      center(t, ...as(loc), color[j], 0, 1, 2.56 * s, dim)
    })
  return as
}
function ringSet(t, x, y, s, mode, a, b, dt = 0.42) {
  const opts = {
    one: [[0, 0, 119, 89, Y]],
    two: [
      [-58, 6, 50, 82, C],
      [61, -2, 47, 86, R]
    ],
    four: [
      [-58, -27, 36, 30, C],
      [-58, 45, 33, 26, G],
      [64, 36, 34, 29, Y],
      [59, -40, 34, 32, R]
    ],
    three: [
      [-58, 6, 44, 82, C],
      [59, -40, 34, 32, R],
      [64, 36, 34, 29, Y]
    ],
    alt: [
      [-58, -27, 36, 30, C],
      [-58, 45, 33, 26, G],
      [61, -2, 40, 86, R]
    ],
    other: [
      [0, -33, 108, 34, C],
      [1, 41, 104, 31, R]
    ]
  }
  opts[mode].forEach(([u, v, w, h, col], i) =>
    loop(
      t,
      x + u * s,
      y + v * s,
      w * s,
      h * s,
      a + i * dt,
      a + i * dt + 0.59,
      col,
      1 - E(t, b - 0.43, b),
      -0.035
    )
  )
}
function val(t, k, x, y, s, a = 0, b = 1e6) {
  return eq('k eq ' + (k ? 'd' + k : 'q'), x, y, s, t, a, a + 1.09, 1 - E(t, b - 0.4, b))
}
function intro(t) {
  const p = E(t, 1459.98, 1465.06)
  scope(1 - p, () => {
    eq(kms.loss, 960, 278, 79)
    val(t, 0, 960, 573, 94, 1437.89, 1442.55)
    const q = row('k eq d2 comma d5 comma d10 comma d20', 960, 571, 87)
    const starts = [1442.33, 1442.64, 1443.11, 1445.73, 1446.03, 1446.54, 1446.8, 1447.19, 1447.52]
    q.forEach((o, i) => item(o, t, starts[i], starts[i] + 0.71))
    under(bounds(q, 2), t, 1449.57, 1454.73, Y)
    label('modeling assumption', q[5].x, 730, 51, W, win(t, 1451.89, 1460.1))
  })
  if (t < 1460) return
  val(t, 0, 1441, 460, 98, 1461.71, 1476.01)
}
function hand(t) {
  const p = E(t, 1496.57, 1500)
  const x = mix(704, 511, p),
    s = mix(4.39, 3.42, p),
    y = mix(444, 403, p)
  drawSet(t, x, y, s)
  ringSet(t, x, y, s, 'two', 1476.92, 1486.42, 0.39)
  ringSet(t, x, y, s, 'four', 1480.64, 1486.47, 0.53)
  val(t, 2, 1451, mix(447, 330, E(t, 1479.06, 1480.61)), 88, 1476.08, 1486.27)
  val(t, 4, 1451, 555, 88, 1479.83, 1486.27)
  val(t, 3, 1451, 449, 92, 1486.38, 1497.11)
  ringSet(t, x, y, s, 'alt', 1491.13, 1493.78, 0.29)
  ringSet(t, x, y, s, 'three', 1493.72, 1496.97, 0.32)
  if (t < 1496.08) return
  const u = 1409
  const q = E(t, 1496.92, 1499.95)
  scope(q, () => drawSet(t, mix(x, u, q), y, s))
  ringSet(t, x, y, s, 'two', 1499.13, 1534.97)
  ringSet(t, u, y, s, 'four', 1499.83, 1535.19, 0.34)
  val(t, 2, x, 786, 63, 1500.34, 1534.79)
  val(t, 4, u, 786, 63, 1501.25, 1534.79)
  scope(win(t, 1510.22, 1528.43), () => {
    under(bounds(row('k eq d2', x, 786, 63)), t, 1511.7, 1515.71, Y)
    under(bounds(row('k eq d4', u, 786, 63)), t, 1512.55, 1516.4, Y)
    mark(bounds(row('k eq d2', x, 786, 63)), t, 1522.6, 1526.75, Y, 25)
    mark(bounds(row('k eq d4', u, 786, 63)), t, 1522.76, 1526.75, Y, 25)
  })
}
function starts(t, run, a) {
  const h = run.history,
    j = (h.length - 1) * E(t, a, a + 2.7),
    m = Math.floor(j)
  return h[m].map((v, i) => v.map((q, l) => mix(q, h[min(h.length - 1, m + 1)][i][l], j - m)))
}
function comparisons(t) {
  const q = E(t, 1557.55, 1561.44),
    p = E(t, 1569.95, 1573.54)
  const y = 403 - 67 * q * (1 - p),
    s = 3.42 - 0.49 * q * (1 - p)
  const x = 511,
    u = 1409
  const switchR = E(t, 1547.68, 1548.52) - E(t, 1553.98, 1555.13)
  const d = win(t, 1542.35, 1572.24)
  const f = win(t, 1558, 1572.54, 1.36)
  drawSet(t, x, y, s, { run: one, mapped: d, center: d, path: starts(t, one, 1543.04), lines: f })
  for (let j of [0, 1]) {
    const run = j ? other : two,
      a = j ? switchR : 1 - switchR
    scope(a, () =>
      drawSet(t, u, y, s, {
        run,
        mapped: d,
        center: d,
        path: starts(t, run, j ? 1548.39 : 1544.16),
        lines: f
      })
    )
  }
  val(t, 1, x, y + 316, 65, 1543.8, 1572.23)
  val(t, 2, u, y + 316, 65, 1545, 1572.12)
  put('jn', 960, 764, 68, t, 1559, 1561.31, f)
  under(bounds(row('k eq d1', x, y + 316, 65)), t, 1564.57, 1569.34, Y)
  under(bounds(row('k eq d2', u, y + 316, 65)), t, 1565.13, 1569.34, Y)
  ringSet(t, x, y, s, 'two', 1571.52, 1601.32)
  ringSet(t, u, y, s, 'four', 1573.79, 1601.32, 0.53)
  val(t, 2, x, 786, 63, 1572.28, 1601.21)
  val(t, 4, u, 786, 63, 1575.11, 1601.21)
  for (let j = 0; j < 2; j++) {
    let g = bounds(row('k eq d' + (j ? 4 : 2), j ? u : x, 786, 63))
    under(g, t, 1582.02 + j, 1587.29 + j, Y)
    under(g, t, 1591.62 + j * 0.59, 1595.96, Y)
  }
}
function model(t) {
  const p = E(t, 1600.39, 1604.16)
  const x = mix(511, 595, p),
    y = mix(403, 445, p),
    s = mix(3.42, 4.06, p)
  if (t < 1604.16)
    scope(1 - p, () => {
      drawSet(t, 1409, 403, 3.42)
      ringSet(t, 1409, 403, 3.42, 'four', 0, 1602.47)
      val(t, 4, 1409, 786, 63, 0, 1602.01)
    })
  drawSet(t, x, y, s)
  ringSet(t, x, y, s, 'two', 0, 1631.8)
  val(
    t,
    2,
    mix(511, 1424, E(t, 1602.12, 1604.15)),
    mix(786, 838, E(t, 1600.48, 1602.08)) - 400 * E(t, 1603.82, 1605.7),
    mix(63, 90, E(t, 1603.91, 1605.39)),
    0,
    1631.46
  )
  if (t < 1605.61) return
  under(bounds(row('k eq d2', 1424, 438, 90)), t, 1621.6, 1626.47, Y)
  scope(win(t, 1626.25, 1631.37), () => {
    label('event', 1291, 604, 50, C)
    label('no event', 1554, 604, 50, R)
  })
  scope(win(t, 1631.23, 1639.17), () => {
    if (t < 1638.49) val(t, 5, 1424, 438, 90, 1632.41)
    label('five sources', 1424, 568, 53, W, E(t, 1632.67, 1634.11))
  })
  if (t >= 1638.49 && t < 1639.58) {
    const a = row('k eq d5', 1424, 438, 90),
      b = row('k eq q', 1424, 438, 90),
      p = E(t, 1638.49, 1639.58)
    for (const j of [0, 1]) move(a[j], b[j], p)
    item(a[2], t, 0, 1, 1 - E(t, 1638.49, 1638.98))
    item(b[2], t, 1638.99, 1639.58)
  } else val(t, 0, 1424, 438, 90, 1638.49, 1665.42)
  for (let i = 0; i < 3; i++)
    ringSet(t, x, y, s, ['two', 'three', 'four'][i], 1640.41 + i * 1.96, 1642.67 + i * 1.96, 0.32)
}
function goat(t, x, y, s) {
  // "Slaughter a goat..." (1686 s). The goat reacts to the remark.
  let p = win(t, 1685.31, 1691.98, 0.74)
  if (!p) return
  scope(p, () => {
    c.translate(x, y + 66 * (1 - p))
    c.scale(s, s)
    c.rotate(-0.12 * pulse(t, 1687.42, 1.38) + 0.107 * E(t, 1689.33, 1690.26))
    function shape(col, path, w = 0) {
      c.beginPath()
      path()
      if (w) stroke(col, w)
      else {
        c.closePath()
        c.fillStyle = col
        c.fill()
      }
    }
    function ellipse(x, y, rx, ry, col, r = 0) {
      shape(col, () => c.ellipse(x, y, rx, ry, r, 0, tau))
    }
    for (let a of [-1, 1]) {
      scope(1, () => {
        c.scale(a, 1)
        shape('#E6B480', () => {
          c.moveTo(43, -47)
          c.bezierCurveTo(36, -134, 82, -166, 141, -154)
          c.bezierCurveTo(90, -134, 91, -103, 87, -46)
        })
        for (let i = 0; i < 3; i++) line(51 + i * 4, -78 - i * 18, 87 + i * 3, -72 - i * 17, '#B67956', 5)
        shape('#FFF0CB', () => {
          c.moveTo(66, -50)
          c.bezierCurveTo(98, -79, 151, -71, 186, -52)
          c.bezierCurveTo(171, -24, 123, 15, 69, -3)
        })
        ellipse(127, -39, 39, 13, '#EB9E87', -0.33)
      })
    }
    shape(W, () => {
      c.moveTo(-29, 73)
      c.lineTo(32, 77)
      c.quadraticCurveTo(32, 151, -7, 165)
      c.lineTo(-5, 142)
      c.lineTo(-27, 151)
      c.quadraticCurveTo(-16, 120, -29, 73)
    })
    shape('#F7EAD2', () => {
      c.moveTo(0, -90)
      for (let i of [1, -1])
        if (i === 1) {
          c.bezierCurveTo(132, -95, 102, -6, 43, 85)
          c.quadraticCurveTo(0, 125, -43, 85)
        } else c.bezierCurveTo(-102, -6, -132, -95, 0, -90)
    })
    for (let a of [-1, 1]) {
      ellipse(a * 51, -11, 33, 48, '#BC714E', a * 0.31)
      const b = 1 - 0.89 * pulse(t, 1688.74, 0.23)
      ellipse(a * 58, -21, 23, 24 * b, W)
      ellipse(a * 58 + 8, -23, 13, 16 * b, K)
      ellipse(a * 58 + 3, -30, 4, 4 * b, W)
    }
    ellipse(0, 69, 55, 35, '#FFBAA2')
    for (let a of [-1, 1]) ellipse(24 * a, 61, 8, 4.9, '#623A33', a * -0.37)
    ellipse(0, 83, 11, 3 + 9 * pulse(t, 1687.13, 1.72), K)
  })
}
function cost(t) {
  const p = E(t, 1665.41, 1668.47)
  const x = mix(595, 493, p),
    h = mix(445, 436, p),
    s = mix(4.06, 3.51, p)
  const q = E(t, 1685.07, 1686.89) - E(t, 1690.83, 1692.36)
  const idx = t < 1668.69 ? 0 : t < 1670.56 ? 1 : t < 1672.32 ? 2 : 3
  const r = cases[idx],
    on = win(t, 1666.45, 1723.41)
  scope(1 - q, () =>
    drawSet(t, x, h, s, { run: r, mapped: on, center: on, lines: on * win(t, 1669.83, 1685.23) })
  )
  goat(t, x, h, 1.67)
  val(t, idx + 1, x, 782, 61, 1666.52, 1685.45)
  const X = 1082,
    U = 1722,
    Y0 = 671,
    D = 480
  per(t, 1675.25, 1724.19, () => {
    axes(t, X, Y0, 703, 514, 1675.27, 1676.56)
    put('jn', X - 52, 84, 50, t, 1676, 1677.37)
    put('k', 1826, Y0, 61, t, 1677.46, 1678.36)
    label('board sketch', 1432, 816, 41, M, E(t, 1676.4, 1677.68))
    let prev
    cases.forEach(({ cost }, i) => {
      const x = X + 155 * (i + 1),
        y = Y0 - (D * cost) / cases[0].cost
      let a = 1677.54 + i * 0.51,
        u = E(t, a, a + 0.54)
      put('d' + (i + 1), x, Y0 + 54, 50, t, a, a + 0.68)
      if (i) line(...prev, mix(prev[0], x, u), mix(prev[1], y, u), P, 4, u)
      disk(x, y, u * 12, P)
      prev = [x, y]
    })
    mark({ x: X + 310, y: Y0 - (D * cases[1].cost) / cases[0].cost, w: 42, h: 42 }, t, 1679.71, 1684.22, P)
    under(bounds(row('jn', X - 52, 84, 50)), t, 1709.32, 1717.09, P)
  })
}
function secondary(t) {
  drawSet(t, 493, 436, 3.51)
  const x = 1427
  scope(win(t, 1726.35, 1735.2), () => {
    for (let j = 0; j < 2; j++) {
      const s = E(t, 1726.37 + j * 1.06, 1727.85 + j * 1.06)
      if (!s) continue
      c.beginPath()
      for (let side of [1, -1])
        for (let i = 0; i <= 85; i++) {
          const a = ((side === 1 ? i : 85 - i) / 85) * PI * s
          c.lineTo(
            x + (j ? 127 : -127) + 205 * cos(a),
            442 + (j ? 1 : -1) * (180 + 44 * side) * sin(a) + (j ? -37 : 37)
          )
        }
      c.closePath()
      c.fillStyle = j ? R : C
      c.fill()
    }
  })
  per(t, 1735.22, 1753.32, () => {
    label('PCA', x, 310, 72, W, E(t, 1735.33, 1737.76))
    const a = eq('L1 gte L2 gte dots gte Ld', x, 507, 67, t, 1742.73, 1746.28, 1, 761)
    under(bounds(a, 4, 6), t, 1745.88, 1752.34, C)
    label('explained variance', x, 650, 48, W, E(t, 1748.34, 1750.14))
  })
  val(t, 0, x, 446, 89, 1752.64, 1769.04)
}
function replay(t) {
  const p = E(t, 1769.54, 1773.33)
  for (let i = 0; i < 2; i++) {
    const x = i ? 1409 : mix(493, 511, p),
      y = mix(436, 396, p)
    const r = i ? other : two
    scope(i ? p : 1, () => {
      const active = E(t, 1773.73, 1775.44),
        q = win(t, 1777.59, 1782.28)
      drawSet(t, x, y, mix(3.51, 3.42, p), {
        run: r,
        mapped: active,
        center: active,
        path: starts(t, r, 1775.27),
        lines: q
      })
      val(t, 2, x, 765, 61, 1773.59)
    })
  }
  label('random restarts', 960, 771, 50, W, E(t, 1780.91, 1782.72))
}
function draw(t) {
  if (t < 1476.1) intro(t)
  // Keep both copies of the data still until the last ring has faded.
  if (t >= 1465 && t < 1535.19) hand(t)
  if (t >= 1535.19 && t < 1600.4) comparisons(t)
  if (t >= 1600.4 && t < 1665.43) model(t)
  if (t >= 1665.43 && t < 1724.21) cost(t)
  if (t >= 1724.21 && t < 1769.51) secondary(t)
  if (t >= 1769.51) replay(t)
}
module.exports = { init, draw }
