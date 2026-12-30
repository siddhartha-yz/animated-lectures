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
  bezier,
  transit,
  sequence,
  follow,
  box,
  loop,
  curve,
  tip,
  model,
  fan,
  data,
  pre,
  task,
  cols,
  keys,
  links,
  grid,
  strip,
  mat,
  delims,
  duo,
  quad
} = require('./attention.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math

const { init: prior, word } = require('./d.cjs')
async function init(extra = {}) {
  await prior({
    size: ['w', G, 0.08],
    layers: ['L', L],
    qm: [T`q_{T-1}`, C, 0.11],
    qn: [T`q_{T-2}`, C, 0.11],
    kw: [T`k_{T-w}`, Y, 0.11],
    big: [T`10^6`, W, -0.11],
    sqbig: [T`10^{12}`, P, -0.11],
    thousand: [T`1000`, G],
    ql: [T`q_j`, C, 0.11],
    kt: [T`k_t`, Y, 0.11],
    tkt: [T`k_t^{\top}`, Y, 0.036],
    tn: [T`(\,k_t\,)^{\top}`, Y, 0.033],
    rmsq: [T`\operatorname{RMSNorm}`, C],
    rmsk: [T`\operatorname{RMSNorm}`, Y],
    slash: ['/', W],
    lt: [T`\ll`, W],
    ...extra
  })
}
const seq = (j, n) => sin(13.37 * (j + 1) + n * 54.815)
function plane(t, x, y, d, n, w = 5, scale = 1, fold = 0, alpha = 1, old = 1) {
  const ww = d / n
  const l = x - d / 2 + 0.5 * ww
  for (let i = 0; i < n; i++)
    for (let j = 0; j <= i; j++) {
      const within = i - j < w
      const a = alpha * (within ? 1 : old)
      if (!a) continue
      const u = l + ww * mix(j, (n - w) * 0.5 + j - i + w - 1, fold),
        v = y + ww * (i - (n - 1) / 2)
      const g = ww * scale * 0.787
      box(u - g / 2, v - g / 2, g, g, P, a)
    }
}
function cost(t) {
  const down = E(t, 1620.65, 1627.09)
  const slide = E(t, 1626.83, 1632.79),
    p = E(t, 1569.46, 1573.21)
  const x = 960 - 394 * E(t, 1581.46, 1588.3) + 397 * slide
  const y = 433 - 20 * slide,
    w = 643 - 31 * slide,
    n = 17
  if (p)
    scope(p, () => {
      for (let i = 0; i < n; i++) {
        const u = x + (w * (i - (n - 1) / 2)) / n
        const v = y + (w * (i - (n - 1) / 2)) / n
        box(u - 15, y - w / 2 - 65, 30, 30, Y, p)
        box(x - w / 2 - 64, v - 15, 30, 30, C, p)
      }
      plane(t, x, y, w, n, 4, 1, 0, 1, 1 - down)
      const z = win(t, 1574.71, 1582.01, 1.64) + win(t, 1629.96, 1637.54, 2.06)
      if (z) {
        const r = E(t, 1574.42, 1581.79) + E(t, 1629.68, 1637.52)
        const i = mix(5, 16, r > 1 ? r - 1 : r)
        quad(x + (w * (i - 9.5)) / n, y + (w * (i - 8)) / n, w * 0.236, w * 0.059, z, G)
      }
    })
  const shift = E(t, 1582.73, 1588.35)
  if (shift)
    scope(shift * (1 - slide), () => {
      const cx = 1394
      const col = win(t, 1582.88, 1591.91, 2)
      if (col) {
        put('KY', cx - 126, y - 160, 77, t, 1583.03, 1584.42, col)
        put('V', cx + 126, y - 160, 77, t, 1584.32, 1585.96, col)
        for (let j = 0; j < 2; j++)
          for (let i = 0; i < 17; i++) box(cx - 126 + 252 * j - 77, y - 86 + 19 * i, 154, 13, j ? G : Y, col)
      }
      const cost = win(t, 1591.18, 1623.74, 2.42)
      if (cost)
        scope(cost, () => {
          eq('Q KT', cx, 207, 89, t, 1591.69, 1595.34)
          const m = sequence('TT times TT eq T2', cx, 443, 73, t, [
            1595.33,
            1596.54,
            1597.22,
            1599.23,
            [1599.69, 1600.61]
          ])
          under(m[4], t, 1602, 1604.93, P)
          const x1 = eq('TT eq big', cx, 616, 64, t, 1605.56, 1607.58)
          const x2 = eq('T2 eq sqbig', cx, 764, 69, t, 1607.58, 1609.55)
          under(m[4], t, 1612.03, 1614.92, P)
          mark({ ...x2[2], x: x2[2].x + 6, w: x2[2].w - 6, h: x2[2].h + 17 }, t, 1610.51, 1614.03, P)
        })
    })
}
// Draw the same overlapping fans as on the board. Its casual k_(T−w)
// labels the boundary. Keep w visible terms including k_T, per (17.35).
function fanRow(t) {
  const n = 16,
    z = E(t, 1699.76, 1704.53)
  const x = i => 151 + i * 107,
    y = 260 - 138 * z,
    YK = 562 - 231 * z
  const p = E(t, 1637.36, 1641.67)
  const v = E(t, 1641.75, 1644.33)
  const u = E(t, 1656.1, 1658.53),
    r = E(t, 1662.64, 1665.75)
  const active = 15 - u - r + 2 * E(t, 1667.52, 1671.43)
  const shift = E(t, 1672.09, 1674.66)
  const ww = 4
  for (let j = 0; j < n; j++) {
    const X = x(j),
      iKey = j < 12
    const q =
      E(p, (0.59 * j) / n, 0.4 + (0.59 * j) / n) *
      (j === 13 ? 1 - E(t, 1662.64, 1663.52) : j === 14 ? 1 - E(t, 1655.59, 1656.15) : 1)
    const k = E(v, (0.58 * j) / n, 0.42 + (0.58 * j) / n)
    if (j === 0 || j === 15) {
      put(j ? 'qT' : 'q1', X, y, 78, t, j ? 1639.62 : 1637.89, j ? 1641.1 : 1639.32)
      put(j ? 'kT' : 'k1', X, YK, 78, t, j ? 1643.02 : 1641.61, j ? 1644.52 : 1642.72)
    } else {
      const xj = j === 13 ? -40 : j === 14 ? -21 : -42 * (j / 13)
      disk(X + xj, y, 9 * q, C, q)
      disk(X, YK, 9 * k, Y, k)
    }
  }
  const p1 = E(t, 1644.92, 1650.28)
  const p2 = E(t, 1658.11, 1663.16)
  const p3 = E(t, 1664.42, 1667.86)
  for (let j = 0; j < 3; j++) {
    const X = x(15 - j) - [0, 21, 40][j]
    if (j) put(j === 1 ? 'qm' : 'qn', X, y, 52, t, j === 1 ? 1655.98 : 1663.62, j === 1 ? 1658.13 : 1665.44)
    for (let i = 0; i < ww; i++) {
      const r = E([p1, p2, p3][j], 0.16 * i, 0.5 + 0.16 * i)
      const a = (0.43 + 0.57 * (1 - min(1, abs(15 - j - active)))) * r
      if (r) arrow(X, y + 49, mix(X, x(15 - j - i), r), mix(y + 49, YK - 51, r), P, 3.74, a, 12)
    }
  }
  const sz = E(t, 1650.99, 1655.6)
  const yy = YK + 78 - 17 * z,
    xx = x(active - 1.5)
  const h = E(t, 1683.48, 1689.5)
  const last = 1 - E(t, 1717.88, 1722.38)
  if (sz)
    scope(sz * last, () => {
      line(xx - 208, yy, xx + 208, yy, G, 3.5)
      for (let i of [-1, 1]) line(xx + i * 208, yy, xx + i * 208, yy - 17, G, 4)
      put('size', xx, yy + 47, 65, t, 1651.24, 1653.28)
    })
  loop(t, x(13.5), YK, 232, 62, 1689.06, 1692.63, Y, win(t, 1689, 1703.37, 3))
  put('kw', x(11) - 27, YK + 85, 61, t, 1685.89, 1688.84, 1 - E(t, 1702.48, 1705.01))
  const a = win(t, 1702.61, 1711.58, 2.41)
  if (a)
    scope(a, () => {
      for (let k = 0; k < 2; k++)
        for (let i = 0; i < 4; i++) {
          const r = E(t, 1702.91 + 3.56 * k + i * 0.37, 1704.72 + 3.56 * k + i * 0.35)
          const b = 12 - 3 * k
          const yy = YK + 78 + k * 171
          arrow(x(b), yy, mix(x(b), x(b - i), r), yy + 114 * r, L, 3.35, r, 12)
          disk(x(b - i), yy + 133, 9 * r, L, r)
        }
    })
  const second = E(t, 1719.05, 1722.86)
  if (second) {
    const XX = x(12),
      up = YK + 68,
      low = up + 88
    arrow(XX, low, XX, low - second * 88, L, 4.5, second, 14)
    disk(XX, low + 11, 12, L, second)
    put('ht', XX + 73, low + 2, 58, t, 1721.56, 1723.89)
    let top = low + 31
    for (let j = 0; j < 2; j++) {
      const base = 12 - j * 3
      for (let k = 0; k < 4; k++) {
        const u = E(t, 1726.44 + j * 7.24 + k * 0.85, 1728.51 + j * 6.54 + k * 0.98)
        const X = x(base),
          to = x(base - k)
        if (u) {
          arrow(X, top, mix(X, to, u), top + 117 * u, L, 3.91, u, 12)
          disk(to, top + 134, 11 * u, L, u)
        }
      }
      top += 155
    }
    const w = win(t, 1730.26, 1737.46, 1.65)
    put('size', XX + 104, low + 158, 62, t, 1730.31, 1731.93, w)
    const f = eq('layers times size', 474, 607, 85, t, 1746.12, 1749.43)
    under(f[0], t, 1746.84, 1749.88, L)
    under(bounds(f), t, 1756.7, 1759.76, G)
    const k = win(t, 1750.15, 1769.72, 1.64) + win(t, 1795.47, 1815.47, 2.06)
    if (k) {
      line(x(6) - 42, 714, x(6) - 42, 862, R, 4.35, k)
      for (let i = 0; i < 6; i++)
        disk(
          x(i),
          809,
          10,
          M,
          k *
            (1 -
              E(t, 1762.46 + i * 0.28, 1764.83 + i * 0.32) +
              win(t, 1796.28 + i * 0.16, 1802.61 + i * 0.12, 2))
        )
    }
  }
}
function reduce(t) {
  const n = 17,
    w = 4,
    u = E(t, 1775.41, 1778.87),
    v = E(t, 1778.37, 1782.49)
  const x = 573 - 153 * v,
    y = 403
  plane(t, x, y, 620, n, w, 1, v, 1, 1 - u)
  eq('TT times TT', 1234, 253, 90, t, 1774.83, 1777.63)
  const f = eq('TT times size', 1234, 482, 90, t, 1777.84, 1779.56)

  under(f[0], t, 1782.52, 1785.22, C)
  under(f[2], t, 1779.83, 1782.54, G)
  const l = E(t, 1781.24, 1783.5)
  if (l) {
    line(x - 137, y - 308, x - 137, y - 308 + 616 * l, C, 3.7)
    put('TT', x - 206, y, 63, t, 1782.23, 1783.79)
    line(x - 73, y + 332, x - 73 + 146 * l, y + 332, G, 3.7)
    put('size', x, y + 386, 65, t, 1781.44, 1783.72)
  }
}
// Revisit the two random rows from act c, then show RMS normalization
// before the inner product. The two components are never rescaled jointly.
const sign = (i, k) => (abs(sin((i * 19 + k + 6) * 12.9898) * 43758.5453) % 1 > 0.5 ? 1 : -1)
function magnitudes(t) {
  const go = E(t, 1862.72, 1867.35)
  const norm = E(t, 1857.72, 1861.38)
  const X = 968 - 521 * go
  const sc = eq('scale eq rootdh', X, 688, 84)
  const mul = eq('lab va comma vb rab order rootdh', X, 503, 79)
  const s = eq('vai ap pm', X, 352, 68, t, -1, 0, 1 - 0.44 * win(t, 1849.31, 1860.66, 1.73))
  under(sc[0], t, 1836.69, 1839.91, W)
  mark({ ...s[0], x: s[0].x - 4, w: s[0].w - 8, h: s[0].h + 14 }, t, 1844.3, 1847.95, C, 11)
  under(mul[1], t, 1850.83, 1853.09, C)
  under(mul[3], t, 1852.84, 1855.18, Y)
  for (let j = 0; j < 2; j++) {
    const x = 960 + (j - 0.5) * 740,
      y = 171
    const grow = E(t, 1848.82, 1854.82)
    const h = mix(46, mix(46, j ? 21 : 113, grow), 1 - norm)
    const tag = put(j ? 'vb' : 'va', x - 317, y, 67)
    line(x - 248, y, x + 248, y, M, 3)
    for (let i = 0; i < 11; i++) {
      const u = x + (i - 5) * 46
      line(u, y - 4 * sign(j, i), u, y - h * sign(j, i), j ? Y : C, 19)
    }
  }
  const raw = row('ql tkt slash scale', 1324, 375, 84)
  render(raw, t, 1867.65, 1873.59)
  under(raw[0], t, 1874.31, 1876.95, C)
  under(raw[1], t, 1874.68, 1877.44, Y)
  const params = sequence(
    'rmsq left ql right rmsk tn slash scale',
    1311,
    631,
    56,
    t,
    [
      [1877.43, 1881.85],
      1882.25,
      [1882.64, 1884.67],
      [1884.58, 1885.33],
      [1885.92, 1888.81],
      [1888.31, 1891.53],
      1891.65,
      1892.29
    ],
    1,
    1020
  )
  under(bounds(params, 0, 3), t, 1893.14, 1895.46, C)
  under(bounds(params, 4, 5), t, 1893.85, 1896.65, Y)
}
function question(t) {
  const prev = E(t, 1931.16, 1934.88)
  const x = 668 - 63 * prev,
    y = 424,
    w = 609
  const z = E(t, 1923.12, 1932.44)
  plane(t, x, y, w, 17, 4, 1, z, 1, 1 - E(t, 1918.24, 1924.4))
  const h = E(t, 1926.47, 1930.35)
  if (h) {
    put('TT', x - 224, y, 78, t, 1927.03, 1928.89)
    put('size', x, y + 383, 72, t, 1928.09, 1930.06)
  }
  const row0 = eq('size lt TT', 1393, 231, 85, t, 1927.83, 1930.04)
  const rr = sequence('TT size', 1159, 463, 94, t, [
    [1933.37, 1934.49],
    [1934.55, 1935.86]
  ])
  note('vs.', 1403, 463, 51, W, t, 1936.46, 1937.55)
  put('T2', 1618, 462, 93, t, 1937.71, 1939.33)
  under(rr[1], t, 1940.08, 1942.22, G)
  eq('size eq thousand', 1393, 652, 73, t, 1950.41, 1952.88)
  eq('TT times thousand', 1393, 801, 69, t, 1953.57, 1956.29)
  const a = win(t, 1944.53, 1952.45, 1.31)
  if (a) {
    line(x - 72, 766, x + 72, 766, G, 3.43, a)
    line(x - 72, 750, x - 72, 766, G, 3.43, a)
    line(x + 72, 750, x + 72, 766, G, 3.43, a)
  }
}
function draw(t) {
  const a = E(t, 1563.76, 1569.46),
    b = E(t, 1573.8, 1579)
  const split =
    E(t, 1768.51, 1772.12) - E(t, 1775.02, 1777.5) + E(t, 1789.23, 1792.25) - E(t, 1796.33, 1800.58)
  const left = E(t, 1826.44, 1830.52) - E(t, 1834.32, 1837.94)
  const last = E(t, 1910.59, 1916.6) - E(t, 1920.69, 1925.76)
  const align = (r, j, fn) => {
    c.save()
    c.translate(960 + j * 429 * r, 439)
    c.scale(1 - 0.49 * r, 1 - 0.49 * r)
    c.translate(-960, -439)
    fn()
    c.restore()
  }
  if (t < 1576.4) scope(1 - E(t, 1572.31, 1574.41), () => align(a, 1, () => word(t)))
  if (t >= 1569.46 && t < 1640.73) scope(1 - E(t, 1638.51, 1639.86), () => align(1 - b, -1, () => cost(t)))
  if (t >= 1637.36 && t < 1775.21)
    scope(1 - E(t, 1773.97, 1775.21), () => align(split + left, 1, () => fanRow(t)))
  if (t >= 1771.83 && t < 1796.53)
    scope(E(t, 1771.83, 1773.75) * (1 - E(t, 1794.57, 1796.34)), () => align(split, -1, () => reduce(t)))
  if (t >= 1791.97 && t < 1834.33)
    scope(E(t, 1791.97, 1794.29) * (1 - E(t, 1832.33, 1834.32)), () =>
      align(split + left, 1, () => fanRow(t))
    )
  if (t >= 1829.71 && t < 1919.45)
    scope(E(t, 1829.71, 1832.07) * (1 - E(t, 1918.32, 1919.45)), () =>
      align(left + last, -1, () => magnitudes(t))
    )
  if (t >= 1916.95) scope(E(t, 1916.95, 1918.53), () => align(last, 1, () => question(t)))
}
module.exports = { init, draw, question }
