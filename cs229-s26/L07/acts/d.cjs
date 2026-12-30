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
  frame,
  allLoss,
  sumLoss,
  update,
  curve,
  tip
} = require('./opt.cjs')
const { pow, cos, sin, PI, min, max, hypot, sqrt, exp, abs, round, floor } = Math
const extra = {
  Jj: [T`J^{(j)}`, P, -0.19],
  E: [T`\mathbb E`, W, -0.07],
  sample: [T`j\sim\{1,\dots,n\}`, C],
  batch: ['B', C],
  assign: [':=', W],
  oneD: [T`\theta\in\mathbb R`, Y],
  high: [T`\theta\in\mathbb R^d`, Y],
  dim: [T`d`, Y],
  d: [T`\in\mathbb R^d`, Y],
  H: [T`\nabla^2 J(\theta)`, L],
  semi: [T`\succeq 0`, G],
  vt: [T`v^\top`, C],
  v: [T`v`, C],
  geq: [T`\ge 0`, G],
  lt: [T`<0`, O],
  zero1: [T`\partial_1 J(\theta)=0`, W],
  zero2: [T`\partial_2 J(\theta)=0`, W],
  zerod: [T`\partial_d J(\theta)=0`, W],
  vd: [T`\vdots`, M],
  station: [T`\nabla J(\theta)=0`, O],
  d1: [T`\frac{\mathrm d J}{\mathrm d\theta}`, O],
  local: [T`\#\{\text{local minima}\}`, B],
  global: [T`\#\{\text{global minima}\}`, Y],
  b1: [T`B=1`, C],
  b2: [T`B>1`, C],
  bn: [T`B=n`, C],
  bsmall: [T`1<B<n`, C],
  bavg: [T`\frac1B`, W],
  bsum: [T`\sum_{j=1}^{B}`, W],
  idx: [T`\{1,\ldots,n\}`, C],
  one: ['1', Y]
}
async function init() {
  await load(extra)
}
const gd = update.replace('upd', 'assign'),
  sgd = gd.replace(' J ', ' Jj ')
const unbiased = 'E lsq grad Jj theta rsq eq grad J theta'
const mini = 't assign t sub eta bavg bsum grad Jj theta'
function begin(t) {
  const s = E(t, 1718.84, 1722.67)
  const a = eq(gd, 960, 223, 72)
  const b = eq(sgd, 960, 431, 72)
  const q = eq(unbiased, 960, 669, 65)
  put('sample', q[0].x + 5, 747, 40)
  under(bounds(b, 5), t, 1701.84, 1704.76, B)
  under(bounds(a, 5), t, 1704.51, 1707.91, O)
  enclose({ ...b[6], x: b[6].x - 1.35 }, t, 1709.32, 1714.44, B, 2.82, 16, 19, 0.021)
}
// Board crop 1769 s: (410,59), (453,132), (505,77),
// (576,204), (615,164). Bézier control points retain the lopsided wells.
const wells = [
  [
    [410, 59],
    [414, 102],
    [429, 132],
    [453, 132]
  ],
  [
    [453, 132],
    [484, 132],
    [482, 77],
    [505, 77]
  ],
  [
    [505, 77],
    [534, 77],
    [524, 204],
    [576, 204]
  ],
  [
    [576, 204],
    [595, 204],
    [607, 176],
    [615, 164]
  ]
]
function point(u) {
  const j = min(3, floor(u)),
    s = u - j,
    r = 1 - s
  const [p, q, h, k] = wells[j]
  return p.map((_, i) => p[i] * r * r * r + 3 * q[i] * s * r * r + 3 * h[i] * s * s * r + k[i] * s * s * s)
}
function contour(t) {
  const z = E(t, 1722.33, 1727.61),
    f = E(t, 1732.44, 1735.74)
  const xy = u => {
    const [x, y] = point(u)
    return [960 + (x - 512.5) * 6.12, 417 + (y - 132) * 4.45]
  }
  c.beginPath()
  for (let i = 0; i <= 160; i++) {
    const p = xy((4 * z * i) / 160)
    if (i) c.lineTo(...p)
    else c.moveTo(...p)
  }
  stroke(W, 6, E(t, 1722.07, 1722.9))
  const left = xy(1),
    right = xy(3),
    top = xy(1.63)
  for (const [i, k] of [1.63, 1.53, 1.41, 1.31, 1.21, 1.12, 1].entries()) {
    const a = [1728.13, 1729.26, 1730.12, 1730.68, 1731.32, 1731.78, 1744.12][i]
    const h = E(t, a, a + 0.43)
    disk(...xy(k), i === 6 ? 12 : 8, O, h)
  }
  const dp = xy(1.455),
    tangent = [
      [dp[0] - 95, dp[1] + 96],
      [dp[0] + 95, dp[1] - 96]
    ]
  scope(win(t, 1732.73, 1742.41), () => {
    const [p, q] = tangent
    arrow(...q, ...p, O, 5, 1, 20)
    eq('grad J theta', 1360, 284, 71, t, 1733.07, 1736.87)
  })
  scope(win(t, 1745.34, 1761.29), () => {
    const a = E(t, 1745.34, 1747.94)
    line(left[0] - 151 * a, left[1], left[0] + 151 * a, left[1], O, 5)
    eq('d1 eq zero', left[0], 577, 69, t, 1748.09, 1749.88)
  })
  const v = E(t, 1761.01, 1764.33)
  const [a, b] = top,
    [u, h] = xy(2.294)
  arrow(a, b, mix(a, u, v), mix(b, h, v), B, 6, v, 19)
  const p = E(t, 1764.15, 1767.1)
  disk(...xy(mix(2.294, 3, p)), 12, B, pulse(t, 1764.14, 4.29) + 0.8 * p)
  label('Local minimum', left[0], 516, 48, O, E(t, 1763.44, 1766.91))
  label('Local minimum', right[0], 832, 48, B, E(t, 1765.54, 1767.61))
  mark({ x: u, y: h, w: 64, h: 65 }, t, 1782.14, 1785.89, B)
  put('oneD', 355, 754, 64, t, 1790.85, 1793.74)
}
// Lift the original cross-section into a surface. The second axis opens a
// downhill direction at the shallow basin; this is a schematic, not data.
function sheet(t) {
  const lift = E(t, 1793.87, 1798.89)
  const ski = E(t, 1824.36, 1831.36)
  const spin = E(t, 1801.27, 1814.22) - 0.81 * E(t, 1840.78, 1855.46)
  const turn = 0.21 * spin + 0.21 * ski
  const xy = (u, v) => {
    const [xx, yy] = point(u)
    const x = (xx - 512.5) * mix(6.12, 5.25, lift),
      z = lift * v * 367
    const bend = (yy - 132) * mix(4.45, 2.6, lift) + v * v * (102 - 238 * E(u, 1.3, 2.86)) * lift
    return [
      960 + x * cos(turn) - z * (0.52 + sin(turn)),
      417 + 8 * lift + bend + z * 0.397 - x * sin(turn) * 0.35
    ]
  }
  const a = lift
  for (let i = -12; i <= 12; i++) {
    if (i === 0) continue
    c.beginPath()
    for (let j = 0; j <= 76; j++) {
      const p = xy(j / 19, i / 12)
      if (j) c.lineTo(...p)
      else c.moveTo(...p)
    }
    stroke(i % 3 ? B : C, i % 3 ? 1.45 : 2.4, a * (i % 3 ? 0.54 : 0.91))
  }
  for (let i = 0; i <= 44; i++) {
    c.beginPath()
    for (let j = 0; j <= 28; j++) {
      const p = xy(i / 11, j / 14 - 1)
      if (j) c.lineTo(...p)
      else c.moveTo(...p)
    }
    stroke(C, 1.76, a * 0.73)
  }
  c.beginPath()
  for (let i = 0; i <= 156; i++) {
    const p = xy(i / 39, 0)
    if (i) c.lineTo(...p)
    else c.moveTo(...p)
  }
  stroke(W, 5.1)
  for (const [i, p] of [xy(1, 0), xy(3, 0)].entries()) {
    disk(...p, 13, K)
    disk(...p, 10, i ? Y : O)
  }
  put('high', 930, 79, 63, t, 1794.91, 1798.1, 1 - ski)
  const sec = win(t, 1806.25, 1820.83, 1.26) + win(t, 1854.41, 1861.63, 1.36)
  function trace(fn, k, col, alpha) {
    if (k < 0.002) return
    c.beginPath()
    for (let i = 0; i <= 65; i++) {
      const p = fn((k * i) / 65)
      if (i) c.lineTo(...p)
      else c.moveTo(...p)
    }
    stroke(col, 6, alpha)
    arrow(...fn(max(0, k - 0.039)), ...fn(k), col, 6, alpha, 17)
  }
  for (const sign of [-1, 1])
    trace(s => xy(1, sign * 0.99 * s), max(E(t, 1807.02, 1813.78), E(t, 1855.81, 1859.67)), O, sec)
  const path = s => xy(2.018 + 0.982 * s, -0.9 * (1 - s) + 0.068 * sin(s * PI * 6))
  const x = E(t, 1830.4, 1836.11)
  trace(path, x, Y, 1)
  if (x > 0) {
    const [u, v] = path(x)
    disk(u, v, 10, Y)
    label('Parking lot', xy(3, 0)[0] + 11, xy(3, 0)[1] + 69, 46, Y, E(t, 1835.08, 1836.7))
  }
  trace(s => xy(1.58 - 0.58 * s, 0), E(t, 1840.37, 1844.21), O, 1)
  trace(s => xy(1, 0.98 * s), E(t, 1845.9, 1850.78), G, 1)
  const b = E(t, 1855.38, 1860.69)
  put('high', 936, 77, 63, t, 1855.38, 1858.89, b)
}
// At a stationary point, compare directional sections while keeping the
// same axes and camera. Removing negative curvature is necessary for a min.
function test(t) {
  const h = E(t, 1878.18, 1885.89)
  const k = E(t, 1894.68, 1900.81) - E(t, 1909.95, 1914.6) + E(t, 1934.02, 1938.61)
  const turn = 0.23 * E(t, 1864.35, 1877.05) + 0.26 * E(t, 1889.16, 1899.5) - 0.47 * E(t, 1906.12, 1918.46)
  const xy = (x, y) => {
    const u = x * cos(turn) - y * sin(turn),
      v = x * sin(turn) + y * cos(turn)
    return [960 - 409 * h + u * 285 - v * 165, 498 + u * 80 + v * 108 - 123 * (x * x + y * y * (2 * k - 1))]
  }
  function section(fn, n, col, width) {
    c.beginPath()
    for (let i = 0; i <= 76; i++) {
      const p = fn((i / 38 - 1) * n)
      if (i) c.lineTo(...p)
      else c.moveTo(...p)
    }
    stroke(col, width)
  }
  for (let i = -10; i <= 10; i++) {
    if (i === 0) continue
    section(u => xy(i / 10, u), 1, C, 1.86)
    section(u => xy(u, i / 10), 1, B, 1.86)
  }
  section(u => xy(u, 0), 1, W, 5)
  section(u => xy(0, u), 1, k > 0.52 ? G : O, 5)
  disk(...xy(0, 0), 14, K)
  disk(...xy(0, 0), 11, Y)
  put('high', 1423, 219, 80, t, 1888.64, 1892.19)
  const p = eq('H semi', 1423, 466, 84, t, 1895.83, 1901.59, 1 - E(t, 1904.07, 1905.55))
  const q = eq('vt H v geq', 1423, 679, 66, t, 1898.13, 1902.56, 1 - E(t, 1904.07, 1907.51))
  under(p[1], t, 1901.41, 1904.08, G)
  const s = eq('grad J theta eq zero', 1423, 422, 77, t, 1905.37, 1909.66)
  eq('vt H v lt', 1423, 655, 66, t, 1910.91, 1915.83, 1 - E(t, 1919.88, 1923.23))
  under(bounds(s), t, 1920.29, 1924.39, O)
}
function count(t) {
  const a = eq('grad J theta eq zero', 960, 157, 77)
  const d = eq('high', 960, 400, 82, t, 1925.15, 1926.92, 1 - E(t, 1927.11, 1927.71))
  const b = E(t, 1934.07, 1937.18)
  for (const [i, id] of ['zero1', 'zero2', 'vd', 'zerod'].entries())
    put(id, 960 - 382 * b, 324 + i * 119, 65, t, 1927.36 + i * 0.86, 1928.98 + i * 0.86)
  line(1232 - 382 * b, 295, 1232 - 382 * b, 295 + 433 * E(t, 1930.68, 1932.33), M, 3, E(t, 1930.68, 1932.33))
  put('dim', 1294 - 382 * b, 518, 74, t, 1931.36, 1933.11)
  const h = eq('H semi', 1352, 514, 79, t, 1935.42, 1938.34)
  under(bounds(h), t, 1938.82, 1941.53, G)
}
function formula(t) {
  const a = eq('station', 570, 199, 78),
    b = eq('H semi', 1357, 199, 78)
  note('Kac–Rice formula', 960, 413, 63, W, t, 1948.77, 1951.69)
  label('In some cases', 960, 804, 45, M, E(t, 1954.32, 1956.13))
  const q = row('local eq global', 960, 649, 65)
  item(q[0], t, 1943.74, 1947.42)
  item(q[1], t, 1959.29, 1960.47)
  item(q[2], t, 1960.08, 1962.33)
  under(bounds(q), t, 1962.39, 1965.9, Y)
}
function trade(t) {
  const v = E(t, 1981.48, 1984.24)
  const a = eq(gd, 960 - 455 * v, 231, 67)
  const b = eq(sgd, 960 + 455 * v, 519 - 288 * v, 67)
  under(bounds(a, 5), t, 1984.64, 1989.45, O)
  under(bounds(b, 5), t, 1989.23, 1992.94, B)
  const arrows = [
    [-112, -303],
    [245, -227],
    [229, -398],
    [-185, 21],
    [63, 107]
  ]
  const mid = E(t, 1994.71, 1998.73)
  scope(v, () => {
    const oy = 702
    arrow(505, oy, 596, oy - 288, O, 8, 1, 21)
    for (const [j, [dx, dy]] of arrows.entries()) {
      arrow(
        1415,
        oy,
        1415 + dx * 0.76,
        oy + dy * 0.76,
        B,
        6,
        E(t, 1989.17 + j * 0.54, 1990.23 + j * 0.54),
        18
      )
    }
    disk(505, oy, 9, W)
    disk(1415, oy, 9, W, E(t, 1989.11, 1990.23))
    put('bn', 505, 808, 56, t, 1985.31, 1988.66)
    put('b1', 1415, 808, 56, t, 1989.14, 1992.54)
    put('bsmall', 960, 808, 56, t, 1994.73, 1998.57)
    for (let j = 0; j < arrows.length; j++) {
      const [dx, dy] = arrows[j]
      const x = mix(1415, 960, mid)
      arrow(
        x,
        oy,
        x + mix(dx * 0.76, 72 + dx * 0.28, mid),
        oy + mix(dy * 0.76, -211 + dy * 0.28, mid),
        G,
        5,
        mid,
        15
      )
    }
    disk(mix(1415, 960, mid), oy, 8, W, mid)
  })
}
function gpu(t) {
  // 100 rows x 100 columns, not a timing or occupancy measurement.
  const f = E(t, 2017.83, 2020.23)
  const g = E(t, 2020.13, 2021.94)
  const p = eq(sgd, 960 - 433 * f, 357 + 7 * f, 65)
  under(bounds(p, 5), t, 2008.62, 2015.64, B)
  label('GPU utilization', 960 - 433 * f, 568 - 96 * f, 52, C, 1 - E(t, 2018.15, 2019.57))
  note('10,000 GPUs', 527, 587, 55, C, t, 2017.8, 2019.83)
  scope(f, () => {
    c.fillStyle = '#58C4DD'
    for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) c.fillRect(1047 + 7 * i, 97 + 7 * j, 4.4, 4.4)
    scope(g, () => {
      c.fillStyle = Y
      c.fillRect(1047, 97, 5, 5)
      line(1049, 96, 945, 96, Y, 3)
      line(945, 96, 834, 188, Y, 3)
      note('1 example', 792, 227, 46, Y, t, 2020.42, 2022.58)
    })
  })
}
function naming(t) {
  const a = eq(sgd, 960, 284, 76)
  const p = win(t, 2024.71, 2029.45)
  note('Batch gradient descent', 960, 580, 57, W, t, 2025.37, 2027.57, p)
  note('Stochastic gradient descent', 960, 568, 53, W, t, 2029.21, 2031.45, 1 - E(t, 2031.88, 2032.8))
  note('SGD', 960, 568, 66, B, t, 2032.93, 2035.21)
  put('b1', 585, 710, 69, t, 2036.39, 2038.91)
  put('b2', 1359, 710, 69, t, 2039.52, 2041.68)
  under({ x: 1359, y: 710, w: 196, h: 61 }, t, 2041.43, 2045.91, G)
}
function batch(t) {
  const m = E(t, 2052.08, 2054.63)
  eq(sgd, 960, 284 - 136 * m, 76)
  label('SGD', 960 - 643 * m, 568 - 27 * m, 66, B)
  note('with batches', 1289, 568, 51, G, t, 2047.62, 2049.92, 1 - E(t, 2050.08, 2051.89))
  note('Sample', 630, 365, 50, W, t, 2054.18, 2055.83)
  put('batch', 789, 365, 69, t, 2055.97, 2057.11)
  note('examples', 964, 365, 50, W, t, 2057.61, 2060.36)
  note('from', 1152, 365, 47, W, t, 2060.63, 2061.65)
  const idx = put('idx', 1373, 365, 65, t, 2061.31, 2064.59)
  const q = row(mini, 1128, 609, 71)
  render(q.slice(0, 4), t, 2065.31, 2070.88)
  item(q[4], t, 2071.06, 2072.42)
  item(q[7], t, 2072.58, 2073.47, 1 - E(t, 2073.5, 2074.92))
  item(q[5], t, 2074.86, 2076.58)
  item(q[6], t, 2076.46, 2080.26)
  render(q.slice(7), t, 2080.22, 2085.13)
}
function end(t) {
  const upp = E(t, 2094.56, 2097.67)
  eq(mini, 960, 483 + 225 * upp, 71)
  label('SGD', 960 - 493 * upp, 248 + 239 * upp, 66, B, 1 - upp)
  const z = E(t, 2102.38, 2105.5)
  const q = row('left xi comma yi right', 960, 151, 84)
  const b = eq(sumLoss, 960, 382, 74, t, 2097.63, 2100.37)
  for (const j of [0, 2, 3, 4]) item(q[j], t, 2094.79, 2097.72, 1 - E(z, 0, 0.36))
  move(q[1], { ...q[1], x: 960 }, z, 0, upp)
  under(bounds(b, 5), t, 2107.61, 2110.44, P)
  under(bounds(b, 3), t, 2110.48, 2112.66, Y)
  under(bounds(row(mini, 960, 708, 71)), t, 2112.46, 2117.23, B)
}
function draw(t) {
  per(t, 1693.12, 1723.33, begin)
  per(t, 1722.65, 1794.32, contour)
  per(t, 1793.64, 1862.27, sheet)
  per(t, 1861.59, 1925.79, test)
  per(t, 1925.11, 1942.39, count)
  per(t, 1941.71, 1973.04, formula)
  per(t, 1972.36, 2002.19, trade)
  per(t, 2001.51, 2025.22, gpu)
  per(t, 2024.54, 2046.77, naming)
  per(t, 2046.09, 2090.37, batch)
  per(t, 2089.69, 2118.51, end)
}
module.exports = { init, draw }
