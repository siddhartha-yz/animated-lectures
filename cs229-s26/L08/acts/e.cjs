'use strict'
const {
  T,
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
  pulse,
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
  token,
  glyph,
  Eq,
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
  pen,
  timed,
  step,
  block,
  bracket,
  edge,
  local
} = require('./modules.cjs')
// §7.4.1–7.4.2, board 1641–2014. Keep the same two tracks when the cut moves.
const letters = {
  mk: ['M_k', G],
  mp: ['M_{k-1}', G],
  lt: ['[', P],
  rt: [']', P],
  dott: ['\\cdot', W],
  jt: ['Dg(z)^\\top', G],
  gm: ['\\sigma(\\cdot)', G]
}
for (let i = 1; i <= 3; i++) {
  letters['M' + i] = ['M_' + i, G]
  letters['v' + i] = ['u^{[' + i + ']}', W]
  letters['dv' + i] = ['\\frac{\\partial J}{\\partial u^{[' + i + ']}}', P]
}
const init = () =>
  load(letters, {
    Bg: [
      ['b', 'B[', P],
      ['g', 'g', G],
      ['k', ',', P],
      ['z', 'z', C],
      ['r', ']', P]
    ],
    B2: [
      ['b', 'B[', P],
      ['g', 'M_2', G],
      ['k', ',', P],
      ['z', 'u^{[1]}', W],
      ['r', ']', P]
    ],
    B1: [
      ['b', 'B[', P],
      ['g', 'M_1', G],
      ['k', ',', P],
      ['z', 'x', C],
      ['r', ']', P]
    ],
    BM: [
      ['b', 'B[', P],
      ['g', '\\mathrm{MM}', Y],
      ['k', ',', P],
      ['z', 'x', C],
      ['r', ']', P]
    ],
    BS: [
      ['b', 'B[', P],
      ['g', '\\sigma', G],
      ['k', ',', P],
      ['z', 'u^{[1]}', W],
      ['r', ']', P]
    ],
    BM3: [
      ['b', 'B[', P],
      ['g', '\\mathrm{MM}', Y],
      ['k', ',', P],
      ['z', 'u^{[2]}', W],
      ['r', ']', P]
    ]
  })
function composition(t) {
  const p = E(t, 1645, 1649.84)
  if (t <= 1645) {
    local(t)
    return
  }
  scope(1 - E(t, 1671.81, 1673.35), () => {
    const y = mix(464, 358, p)
    const X = mix(620, 567, p)
    block(t, X, y, 167, 110, 'g', G, 0, 72)
    const point = (a, b, x, y) => [mix(a, x, p), mix(b, y, p)]
    glyph('z', ...point(620, 704, 227, 358), 85, t, 0)
    glyph('u', ...point(620, 225, 819, 358), 84, t, 0)
    step(
      t,
      ...point(620, 657, 281, 358),
      ...point(620, 532 + 124 * p * (1 - p), 477 - 123 * p * (1 - p), 358)
    )
    step(
      t,
      ...point(620, 401 - 124 * p * (1 - p), 657 + 123 * p * (1 - p), 358),
      ...point(620, 276, 752, 358)
    )
    const b = E(t, 1646.17, 1650.64)
    const x = mix(1284, 523, b),
      v = mix(464.5, 586, b),
      s = mix(83, 77, b)
    const aa = -PI * b * 0.5,
      len = mix(239.5, 296, b)
    const pt = d => [x - d * sin(aa), v - d * cos(aa)]
    glyph('du', ...pt(len), s, t, 0)
    glyph('dz', ...pt(-len), s, t, 0)
    const arrowL = len - mix(125, 97, b)
    step(t, ...pt(arrowL), ...pt(-arrowL), 0, 1, P, 5.5)
    label('backward', 1517, 464, 59, P, 1 - E(t, 1645, 1646.41))
    label('forward', 396, 464, 59, G, 1 - E(t, 1645, 1646.41))
    scope(E(t, 1649.2, 1650.2), () => {
      step(t, 884, y, 1019, y, 1650.34)
      block(t, 1119, y, 164, 110, 'dots', G, 1651, 67)
      step(t, 1213, y, 1345, y, 1651.9)
      block(t, 1441, y, 164, 110, 'dots', G, 1652.72, 67)
      step(t, 1534, y, 1647, y, 1653.51)

      step(t, 1696, 586, 1376, 586, 1655.89, 1.69, P, 5)
      glyph('dots', 1303, 586, 71, t, 1657.44)
      step(t, 1229, 586, 909, 586, 1658.56, 1.72, P, 5)
      for (let j = 0; j < 3; j++) {
        const cx = [1461, 1119, 567][j]
        outline(
          { x: cx, y: 459, w: [210, 210, 239][j], h: 383 },
          t,
          1660.2 + j * 1.69,
          1663.72 + j * 1.74,
          0.91,
          light,
          13,
          8
        )
      }
    })
  })
}
function formula(t) {
  const p = E(t, 1684.86, 1687.94),
    y = mix(449, 250, p),
    s = mix(101, 79, p)
  const toks = 'J eq mk o mp o dots M1 o x c c c'
  const q = timed(
    t,
    960,
    y,
    s,
    toks,
    [
      2000, 1674.59, 1675.34, 1676.38, 1677.03, 1678, 1678.54, 1679.65, 1680.47, 1680.97, 1681.86, 1682.53,
      1683.08
    ],
    [0.96, 0.65, 1.35, 0.79, 1.19, 0.71, 0.88, 1, 0.63, 0.76, 0.67, 0.64, 0.75],
    1 - E(t, 1720.29, 1723.75),
    0.084
  )
  ink(
    move(get('J', 1710, 358, 79), q[0], E(t, 1673.03, 1674.59), 29),
    t,
    1654.15,
    1,
    1 - E(t, 1720.29, 1723.75)
  )
  under(span(q[7], q[10]), t, 1687.73, 1701.84, G)
  under(span(q[2], q[12]), t, 1712.6, 1720.29, G)
}
const abscissa = [175, 438, 701, 964, 1227, 1490, 1753]
function abstract(t) {
  const p = E(t, 1720.38, 1724.68),
    y = mix(581, 248, p)
  const keys = ['x', 'M1', 'v1', 'M2', 'v2', 'M3', 'J']
  const a = [1687.82, 1695.39, 1698.32, 1702.99, 1709.5, 1713.01, 1717.87]
  for (let i = 0; i < 7; i++) {
    const x = abscissa[i]
    if (i % 2) block(t, x, y, 153, 106, keys[i], G, a[i], 66)
    else glyph(keys[i], x, y, i === 0 || i === 6 ? 80 : 72, t, a[i], [0.88, 0, 2.31, 0, 1.95, 0, 1.38][i])
    if (i)
      step(
        t,
        abscissa[i - 1] + (i === 1 ? 48 : 88),
        y,
        x - (i === 6 ? 47 : 90),
        y,
        [0, 1689.05, 1697.15, 1701.46, 1706.82, 1711.54, 1715.87][i],
        0.96
      )
    if (i % 2) under({ x, y, w: 157, h: 109 }, t, 1724.42 + i * 0.31, 1726.71 + i * 0.26, G, 0.49)
  }
  if (t < 1726) return
  const gradY = 538
  const v2 = get('dv2', 1227, gradY, 67),
    v1 = get('dv1', 701, gradY, 67),
    x = get('dx', 175, gradY, 67)
  ink(v2, t, 1733.76, 3.74)
  ink(v1, t, 1750.28, 4.99)
  ink(x, t, 1826.56, 3.98)
  const m2 = get('M2', 964, y, 66),
    m1 = get('M1', 438, y, 66)
  const u1 = get('v1', 701, y, 72),
    xx = get('x', 175, y, 80)
  edge(
    t,
    [
      [1753, y + 52],
      [1753, 533],
      [1576, gradY],
      [1331, gradY]
    ],
    1738.47,
    1.49,
    P,
    4.1,
    win(t, 1738.42, 1754.57)
  )
  scribble(get('M3', 1490, y, 66), t, 1740.85, 1747.53, 0.68, V, 46, 53)
  under(v2, t, 1747.34, 1756.18)
  step(t, 1124, gradY, 800, gradY, 1758.26, 1.95, P, 5)
  label('chain rule', 965, 484, 45, W, win(t, 1760.2, 1804.97, 1.1))
  under({ x: 964, y, w: 147, h: 113 }, t, 1757.5, 1764.39, G)
  const p1 = E(t, 1837.32, 1840.42)
  // Keep the two sliding frame edges behind the modules and intermediate values.
  const sliding = t > 1834.02 && t < 1840.42
  if (sliding) {
    c.save()
    c.beginPath()
    c.rect(0, 0, 1920, 890)
    for (const x of [438, 964]) c.rect(x - 80, y - 57, 160, 114)
    for (const x of [701, 1227]) c.rect(x - 53, y - 43, 106, 86)
    c.clip('evenodd')
  }
  // The tail that plays the role of f grows when we pass the next module.
  scope(1 - E(t, 1865.16, 1866.85), () => {
    outline({ x: mix(1610, 1343, p1), y, w: mix(418, 954, p1), h: 155 }, t, 1769.08, 1867.06, 1.78, light)
    glyph('f', mix(1610, 1343, p1), 89, 66, t, 1771.06, 0.84)
  })
  scope(1 - E(t, 1869.86, 1872.2), () => {
    const j = E(t, 1834.02, 1837)
    const center = mix(964, 438, j)
    outline({ x: center, y, w: 170, h: 153 }, t, 1775.82, 1872.36, 0.85, amber)
    glyph('g', center, 89, 66, t, 1776.51, 0.83)
  })
  if (sliding) c.restore()
  under({ x: 964, y, w: 142, h: 113 }, t, 1778.41, 1783, G)
  const pulled = layout(960, 755, 64, 'dz eq Bg du', 0.33)
  scope(1 - E(t, 1804.06, 1806.21), () => {
    pulled.forEach((o, i) => ink(o, t, [1790.43, 1793.62, 1795.64, 1800.11][i], [2.85, 0.84, 4.11, 2.96][i]))
  })
  const b2 = get('B2', 964, 639, 53)
  ink(b2, t, 1805.14, 9.53)
  under({ x: m2.x, y, w: 153, h: 106 }, t, 1808.85, 1818.7, G)
  under(u1, t, 1811.25, 1818.65, W)
  under(b2, t, 1815.49, 1822.01, P)
  glyph('jt', 964, 784, 59, t, 1817.63, 2.28, win(t, 1817.53, 1824.68))
  step(t, 1124, gradY, 800, gradY, 1820.31, 1.45, W, 5.35, win(t, 1820.3, 1822.79))
  under(v1, t, 1822.88, 1826.35)
  if (t < 1844) return
  step(t, 602, gradY, 261, gradY, 1846.21, 2.02, P, 5)
  under(v1, t, 1852.47, 1864.22, amber)
  under(x, t, 1858.98, 1864.18, amber)
  under({ x: 438, y, w: 155, h: 106 }, t, 1868.18, 1878.85, G)
  const b1 = get('B1', 438, 639, 53)
  ink(b1, t, 1871.28, 6.94)
  under(xx, t, 1876.16, 1879.73, C)
  under(b1, t, 1880.17, 1884.79, P)
  under(v1, t, 1881.67, 1884.68)
  under(x, t, 1884.72, 1893.6)
  if (t > 1895) {
    for (let i = 0; i < 3; i++)
      under({ x: 438 + 526 * i, y, w: 155, h: 106 }, t, 1896.83 + i * 0.62, 1899.95 + i * 0.53, G, 0.51)
    for (let i = 0; i < 2; i++)
      step(
        t,
        1124 - 526 * i,
        gradY,
        800 - 526 * i,
        gradY,
        1902.3 + i * 1.1,
        0.9,
        W,
        5.45,
        win(t, 1902.27 + i * 1.1, 1904.14 + i * 1.1)
      )
    for (let i = 0; i < 3; i++)
      outline(
        { x: 438 + 526 * i, y, w: 147, h: 106 },
        t,
        1910 + i * 0.78,
        1914.96 + i * 0.53,
        0.55,
        [Y, G, C][i]
      )
    under({ x: 438, y, w: 155, h: 106 }, t, 1916.33, 1922.21, Y)
    under({ x: 964, y, w: 155, h: 106 }, t, 1919.5, 1925.62, G)
  }
}
function concrete(t) {
  const p = E(t, 1956.63, 1959.65),
    y = mix(458, 278, p) + 135 * (1 - E(t, 1934.16, 1938.91))
  const X = [144, 347, 550, 753, 956, 1159, 1362, 1561, 1736]
  const seq = ['x', 'mm', 'v1', 'gm', 'v2', 'mm', 'v3', 'dots', 'J']
  const starts = [1930.49, 1933.37, 1936.75, 1939.58, 1942.62, 1945.96, 1948.69, 1953.47, 1955.21]
  for (let i = 0; i < 9; i++) {
    let x = X[i]
    if (i === 1 || i === 5) block(t, x, y, 134, 92, 'mm', Y, starts[i], 56)
    else
      glyph(
        seq[i],
        x,
        y,
        [72, 0, 59, 59, 59, 0, 59, 58, 72][i],
        t,
        starts[i],
        [0.97, 0, 1.92, 1.36, 1.41, 0, 1.65, 0.8, 0.99][i]
      )
    if (i)
      step(
        t,
        X[i - 1] + (i === 1 ? 42 : 76),
        y,
        x - (i === 8 ? 43 : i === 7 ? 57 : 72),
        y,
        starts[i] - (i === 1 ? 1.26 : 0.92),
        0.69
      )
  }
  scope(win(t, 1950.99, 1957.42), () => {
    edge(
      t,
      [
        [1405, y - 58],
        [1434, y - 118],
        [1466, y - 146],
        [1508, y - 155]
      ],
      1951,
      0.68,
      G,
      3.7
    )
    glyph('ln', 1624, y - 168, 49, t, 1951.6, 1.34)
  })
  if (t < 1957.29) return
  const h = 555
  edge(
    t,
    [
      [1736, y + 58],
      [1736, h],
      [1613, h],
      [1458, h]
    ],
    1958,
    0.94,
    P,
    4
  )
  glyph('dots', 1586, h - 43, 50, t, 1958.17, 0.65)
  const seq2 = ['dx', 'dv1', 'dv2', 'dv3']
  const back = ['BM', 'BS', 'BM3']
  for (let i = 3; i >= 0; i--) {
    let a = 1958.77 + (3 - i) * 0.81
    const x = X[2 * i]
    glyph(seq2[i], x, h, 54, t, a, 1.29)
    if (!i) continue
    step(t, x - 87, h, x - 318, h, a + 0.59, 0.75, P, 4.9)
    const j = i - 1,
      u = X[i * 2 - 1]
    under({ x: u, y, w: 131, h: 94 }, t, 1961.62 + 1.69 * j, 1965.02 + 1.69 * j, j === 1 ? G : Y)
    ink(get(back[j], u, 691, 43), t, 1972.58 + 2.41 * j, 2.45)
    const ref = j === 1 ? 1987.38 : 1982.75
    outline({ x: u, y, w: 133, h: 93 }, t, ref, ref + 4.43, 0.74, j === 1 ? G : Y, 15, 18)
    const o = get(back[j], u, 691, 43)
    under(o, t, ref + 1.09, ref + 4.43, j === 1 ? G : Y)
    under(o, t, 1990.63 + 1.2 * j, 1994.64 + 1.12 * j, P)
    step(
      t,
      x - 87,
      h,
      x - 318,
      h,
      1999.14 + (2 - j) * 0.69,
      0.63,
      W,
      5.8,
      win(t, 1999.12 + (2 - j) * 0.69, 2000.53 + (2 - j) * 0.69)
    )
  }
}
function draw(t) {
  if (t < 1676) composition(t)
  if (t > 1654 && t < 1724) formula(t)
  if (t >= 1687 && t < 1937) {
    const p = E(t, 1926.39, 1929.59)
    scope(1 - E(t, 1933.82, 1936.92), () => at(960 * 0.47 * p, -27 * p, 1 - 0.47 * p, () => abstract(t)))
  }
  if (t > 1930) concrete(t)
}
module.exports = { init, draw, concrete }
