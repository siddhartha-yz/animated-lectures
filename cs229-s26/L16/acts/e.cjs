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
const { D, detour } = require('./d.cjs')
const H = {
  ...D,
  lt: ['<', W],
  rate: ['0.99', L],
  M: ['M', Y],
  limit: ['\\frac{M}{1-\\gamma}', Y],
  pay: ['\\text{total payoff}', G],
  abs: ['\\vert', W],
  fin: ['\\infty', W],
  a2: ['a_2', Y, 0.12],
  air: ['\\mathbb R', C],
  mdp: ['\\mathrm{MDP}', W],
  trig: ['\\longrightarrow', W],
  dollar: ['\\$1', G],
  cost100: ['\\gamma^{100}', L, -0.098],
  s3: ['s_3', C, 0.12]
}
async function init() {
  await load(H)
}
const first = 's0 sep a0 sep s1 sep a1 sep dots sep st sep at'
const income = 'r0 plus r1 plus dots plus rt plus dots'
const base = 'ex lsq ' + income + ' rsq'
const discounted = 'ex lsq r0 plus gam r1 plus dots plus gt rt plus dots rsq'
const mdp = 'mdp left S sep A sep PSA sep rew sep gam right'
function trajectory(t, x = 960, y = 252, s = 92, w = 1578, withName = true) {
  const p = row(first, x, y, s, w)
  const z = [
    1522.68, 1524.76, 1525.19, 1526.58, 1527.22, 1529.37, 1529.69, 1531.42, 1531.89, 1532.91, 1533.3, 1534.44,
    1534.76, 1535.79
  ]
  p.forEach((v, i) => item(v, t, z[i], z[i + 1]))
  if (withName) note('trajectory', x, y + 132, 65, C, t, 1540.72, 1544.08)
  return p
}
function returnRow(t, x, y, s, w = 1660) {
  // Start in the middle of the row, then enclose in an expectation,
  // opening space at the two locations where Ma inserts coefficients.
  const r = E(t, 1604.19, 1607.01)
  const p = row(base, x, y, s, w),
    q = row(discounted, x, y, s, w)
  const clock = [
    [1572.1, 1573.75],
    [1573.16, 1574.93],
    [1561.88, 1563.42],
    [1563.35, 1563.89],
    [1563.92, 1565.32],
    [1565.32, 1565.87],
    [1565.87, 1566.74],
    [1566.74, 1567.15],
    [1567.15, 1568.42],
    [1568.4, 1568.69],
    [1568.73, 1569.51],
    [1575.35, 1576.81]
  ]
  if (r === 0) {
    p.forEach((m, i) => item(m, t, ...clock[i]))
    return p
  }
  const keys = [0, 1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 13]
  keys.forEach((j, i) => move(p[i], q[j], r))
  item(q[4], t, 1606.72, 1608.38)
  item(q[9], t, 1608.9, 1611.64)
  return q
}
function begin(t, moving = false) {
  const u = E(t, 1523.13, 1526.53)
  scope(1 - u, () => {
    c.translate(0, 151 * E(t, 1518.77, 1522.48))
    detour(t)
  })
  const b = E(t, 1550.93, 1557.5),
    d = E(t, 1589.66, 1594.92),
    m = E(t, 1621.9, 1626.18)

  const y = 226 + 165 * E(t, 1526.58, 1531.23) - 191 * b
  const a = trajectory(t, 960, y, 98 - 12 * b)
  per(t, 1544.32, 1550.25, () => note('episode', 1495, 523, 62, Y, t, 1544.48, 1546.51))
  if (t < 1554.44) {
    under(bounds(a), t, 1540.93, 1544.38, C)
    return
  }
  const p = moving ? [] : returnRow(t, 960, 569 - 63 * d, 84)
  if (t < 1590.42) {
    for (const j of [0, 4, 10]) under(a[j], t, 1575.54, 1580.46, C)
    for (const j of [2, 6, 12]) under(a[j], t, 1581.33, 1584.89, Y)
    under(p[0], t, 1587.44, 1590.36, L)
  }
  hand('discount factor', 548, 719, 75, L, t, 1595.31, 1600.59)
  if (t > 1610.36) {
    if (!moving) under(p[9], t, 1611.34, 1613.74, L)
    eq('zero lt gam lt one', 1344, 686, 77, t, 1613.43, 1617.46)
    eq('gam eq rate', 1344, 799, 66, t, 1618.21, 1621.4)
  }
}
function interest(t) {
  const a = E(t, 1621.8, 1626.38)
  if (a < 1)
    scope(1 - E(t, 1621.8, 1624.33), () => {
      begin(t, true)
    })
  // Keep the row in a single position through both camera moves.

  const p = returnRow(t, 960, 506 - 292 * E(t, 1623.55, 1626.38), 84)
  under(p[4], t, 1627.58, 1630.71, L)
  under(p[9], t, 1629.27, 1634.72, L)
  const m = E(t, 1635.32, 1638.18),
    h = E(t, 1642.58, 1645.57)
  const x = 403,
    y = 627,
    f = 1114,
    l = E(t, 1638.39, 1643.92)
  scope(a * (1 - E(t, 1662.15, 1666.01)), () => {
    const r = E(t, 1626.58, 1631.11)
    if (r > 0) {
      arrow(x - 55, y, x + 1210 * r, y, M, 4, r, 16)
      for (let j = 0; j < 51; j++) {
        const u = j / 50
        const e = E(r, u - 0.047, u + 0.01)
        if (e > 0) {
          const px = x + f * u,
            py = y - 189 * 0.99 ** (u * 100)
          line(px, y - 8, px, mix(y - 8, py, e), L, 4.7, e)
        }
      }
      put('t', x + 1269, y, 69, t, 1630.16, 1631.63)
      eq('gam eq rate', 966, 758, 63, t, 1626.11, 1627.88, 1 - m)
    }
    put('dollar', x, 365, 80, t, 1636.58, 1638.35)
    note('today', x, 715, 64, W, t, 1638.86, 1639.72)
    put('dollar', x + f, 488, 80, t, 1642.87, 1643.98)
    note('100 years later', x + f, 715, 64, W, t, 1642.8, 1644.76)
    const u = win(t, 1644.85, 1656.97)
    bezier(x + f - 181, 615, x + 183, 435, u, Y, -47, u)
    scope(win(t, 1657.89, 1662.57), () => {
      under(bounds(p, 2, 2), t, 1657.89, 1660.74, G)
      under(bounds(p, 9, 10), t, 1660.11, 1662.57, G)
    })
  })
}
function lineBounds(t, only = false) {
  const v = E(t, 1713.73, 1718.78)
  const p = returnRow(t, 960, 214 - 79 * v, 84 - 9 * v)
  if (only || t <= 1662) return
  const q = E(t, 1689.71, 1691.59)
  scope(1 - q, () => {
    hand('bounded', 960, 535, 99, Y, t, 1673.75, 1678.06)
    under(bounds(p, 10, 12), t, 1683, 1688.81, L)
  })
  const s = eq(
    'abs rs abs le M',
    960 - 430 * E(t, 1700.9, 1704.64),
    514 - 129 * v,
    91 - 14 * v,
    t,
    1691.58,
    1700.98
  )
  const a = eq('abs pay abs le', 1117, 514 - 129 * v, 80 - 10 * v, t, 1703.17, 1707.83)
  frac(t, 1557, 514 - 129 * v, 71 - 9 * v, 'M', 'one sub gam', 548.45, 549.8)
  if (t > 1713.44) {
    under(bounds(p, 2, 12), t, 1713.54, 1717.82, G)
    const xs = row('M plus gam M plus g2 M plus dots le', 806, 681, 85, 1133)
    const z = [
      1722.07, 1724.17, 1724.82, 1725.64, 1726.72, 1727.33, 1728.25, 1728.88, 1729.62, 1730.16, 1730.92
    ]
    xs.forEach((m, i) => item(m, t, z[i], z[i + 1]))
    frac(t, 1557, 681, 74, 'M', 'one sub gam', 556.33, 556.91)
    under(bounds(xs, 0, 8), t, 1734.61, 1740.47, Y)
    under(p[12], t, 1746.64, 1752.52, L)
    under(p[4], t, 1752.61, 1758.68, L)
    under(p[9], t, 1754.62, 1758.82, L)
  }
}
function cup(t) {
  const z = E(t, 1759.51, 1763.4)
  const y = 631,
    x = 472
  bot(x, y, 0.94, { lift: 0.39 + 0.33 * E(t, 1763.65, 1766.32), look: 1, blink: pulse(t, 1764.47, 0.17) })
  const u = 1478,
    v = 498
  scope(z, () => {
    rect(u - 66, v - 113, 132, 246, '#41597A', 1, 23)
    rect(u - 63, v - 113, 126, 244, '#1F3044', 1, 19)
    rect(u - 70, v - 134, 140, 41, M, 1, 10)
    rect(u - 44, v - 83, 12, 184, '#4A6A8C', 1, 6)
    line(u - 55, v + 105, u + 55, v + 105, C, 7)
    line(u - 62, v - 99, u + 62, v - 99, C, 8)
    rect(u - 50, v - 154, 99, 26, W, 1, 11)
  })
  const v1 = E(t, 1765.98, 1768.86)
  if (v1 > 0) bezier(638, 431, 1377, 431, v1, G)
  const v2 = E(t, 1769.25, 1772.8)
  if (v2 > 0)
    scope(v2, () => {
      c.setLineDash([16, 12])
      bezier(638, 529, 1377, 529, v2, M, -328)
    })
}
const tuple = (x = 960, y = 450, s = 99) => row(mdp, x, y, s, 1640)
function introMDP(t) {
  const u = E(t, 1802.38, 1806.71),
    k = E(t, 1829.26, 1832.32),
    m = win(t, 1830.15, 1846.62, 2.72)
  const p = tuple(960, 613 - 379 * u + 180 * m, 105 - 18 * u + 13 * m)
  const z = [
    1787.31, 1789.46, 1790.24, 1791.22, 1791.61, 1792.3, 1792.75, 1794.62, 1794.85, 1796.01, 1796.31, 1797.91,
    1798.47
  ]
  p.forEach((m, i) => item(m, t, z[i], z[i + 1]))
  if (t < 1804) return
  under(p[6], t, 1804.47, 1811.2, L)
  under(p[2], t, 1811.41, 1813.96, C)
  under(p[4], t, 1813.41, 1819.15, Y)
  scope(1 - k, () => {
    const q = eq('sn sim PST', 960, 576, 113, t, 1807.31, 1811.66)
    under(q[2], t, 1817.19, 1821.18, L)
    note('probability distribution', 960, 741, 67, L, t, 1825.94, 1828.65)
  })
  under(p[2], t, 1832.82, 1843.21, C)
  under(p[2], t, 1889.06, 1896.54, C)
}
function drone(t, x, y, s, r = 1) {
  scope(1, () => {
    c.translate(x, y)
    c.scale(s, s)
    const dark = '#22314D'
    for (const i of [-1, 1])
      for (const j of [-1, 1]) {
        const u = i * (147 + 41 * j),
          v = -61 + 39 * j
        line(i * 45, 9, u, v, Y, 21)
        line(i * 45, 9, u, v, dark, 9)
        line(u, v, u, v - 30, M, 26)
        line(u, v - 29, u, v - 48, C, 14)
        const z = r ? cos((t - 1846.71) * 12 * i + 1.67 * j) : 0.92
        line(u - 78 * z, v - 49, u + 78 * z, v - 49, W, 10)
        disk(u, v - 49, 9, Y)
      }
    rect(-94, -39, 188, 83, W, 1, 37)
    rect(-77, -23, 154, 48, C, 1, 22)
    line(-49, 29, -76, 100, M, 11)
    line(49, 29, 76, 100, M, 11)
    line(-91, 100, -49, 100, C, 10)
    line(91, 100, 49, 100, C, 10)
    disk(0, 4, 43, dark)
    disk(0, 4, 28, B)
    disk(-7, -5, 12, W)
  })
}
function heights(t) {
  const p = E(t, 1871.47, 1874.53),
    v = E(t, 1890.1, 1897.51)
  const x = 960 - 147 * p,
    y =
      665 -
      59 * E(t, 1843.96, 1846.33) -
      113 * E(t, 1846.33, 1851.23) +
      94 * E(t, 1860.43, 1864.69) -
      99 * p -
      23 * E(t, 1883.56, 1887.72) +
      110 * v
  drone(t, x, y, 0.91)
  if (p > 0) {
    const h = 428
    arrow(h, 770, h, 770 - 413 * p, C, 4, p, 17)
    line(h - 26, 770, x + 287, 770, W, 3, p)
    line(h - 17, y, h + 76, y, C, 5, p)
    disk(h, y, 9, C, p)
    note('height', h - 158, 564, 57, C, t, 1872.81, 1874.42)
    bezier(x + 243, y, 1330, y, E(t, 1875.88, 1877.48), Y)
    note('velocity', 1482, y, 61, Y, t, 1876.28, 1877.91)
    note('motor on', 1430, 675, 59, G, t, 1877.97, 1879.35)
    if (t >= 1882.45) {
      const u = E(t, 1890.42, 1894.39)
      scope((1 - u) * E(t, 1882.45, 1885.58), () => {
        for (let i = 1; i <= 7; i++) line(h - 19, 770 - i * 51, h + 19, 770 - i * 51, C, 4)
      })
    }
  }
}
function draw(t) {
  if (t < 1621.8) begin(t)
  else if (t < 1666.1) interest(t)
  else if (t < 1758.83) lineBounds(t)
  else if (t < 1787.32) {
    const u = E(t, 1758.83, 1761.13),
      v = E(t, 1775.33, 1779.92)
    if (t < 1760.03) {
      const fade = E(t, 1758.83, 1760.03)
      scope(1 - fade, () => lineBounds(t))
      scope(fade, () => returnRow(t, 960, 135, 75))
    }
    if (t >= 1760.03) returnRow(t, 960, 135 + 50 * v, 75)
    scope(E(t, 1760.03, 1761.56) * (1 - v), () => {
      cup(t)
    })
    // The teacher lifts the board, leaving the discounted sum visible above the new line.
  } else {
    if (t < 1805) scope(1 - E(t, 1799.75, 1804.13), () => returnRow(t, 960, 185, 75))
    introMDP(t)
    if (t >= 1842.56) scope(win(t, 1842.56, 1915.46, 2.58), () => heights(t))
  }
}
module.exports = { H, tuple, trajectory, returnRow, discounted, mdp, init, draw }
