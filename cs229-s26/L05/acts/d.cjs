'use strict'
// CS229 Spring 26, lecture 5. The point cloud is transcribed from the
// actual slide. Plot coordinates refer to the 990 x 951 crop of t=463.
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
  mix,
  E,
  win,
  pulse,
  arc,
  prep,
  book,
  scope,
  stroke,
  disk,
  line,
  curve,
  tip,
  write,
  label,
  box,
  arrow
} = require('../../core/stage.cjs')
const { cat, elephant } = require('./animals.cjs')
const points = require('./a-points.json')
const { PI, min, max, cos, sin, exp, sqrt } = Math,
  tau = 2 * PI
const colors = [Y, C],
  red = '#FF7657',
  green = '#78F9A0',
  muted = '#ABC2D0'
const terms = {
  data: ['\\{(x^{(i)},y^{(i)})\\}_{i=1}^{n}', W],
  domain: ['x^{(i)}\\in\\mathbb R^d', W],
  range: ['y^{(i)}\\in\\{0,1\\}', W],
  ber: ['y\\sim\\mathrm{Bernoulli}(\\phi)', green],
  prior: ['P(y)=\\phi^y(1-\\phi)^{1-y}', green],
  sig: ['\\Sigma', L],
  square: ['d^2', W],
  d: ['d', W],
  sigD: ['\\Sigma\\in\\mathbb R^{d\\times d}', L],
  theta: ['\\theta\\in\\mathbb R^{d+1}', W],
  ident: ['\\Sigma=I', L],
  phi: ['\\phi', green],
  eq: ['=', W],
  norm: ['\\frac{1}{(2\\pi)^{d/2}|\\Sigma|^{1/2}}', W],
  exp: ['\\exp\\!\\Big\\{\\!-\\tfrac12', W],
  inv: ['\\Sigma^{-1}', L],
  right: ['\\Big\\}', W],
  one: ['1', C],
  total: ['1', white()],
  million: ['1{,}000{,}000', Y],
  five: ['5', W],
  zero: ['0', W],
  bayes: ['P(y\\mid x)\\propto P(x\\mid y)\\,P(y)', W],
  prob: ['P(y\\mid x)', W],
  dist: ['\\lVert x-\\mu\\rVert', W],
  std: ['\\mathcal N(0,I)', green],
  r: ['r', W],
  gauss: ['\\frac{1}{\\sqrt{2\\pi}}\\exp\\!\\left(-\\frac{x^2}{2}\\right)', green]
}
function white() {
  return W
}
for (let j = 0; j < 2; j++) {
  const col = colors[j],
    mu = '\\mu_' + j
  for (const [key, value] of Object.entries({
    mu,
    dim: mu + '\\in\\mathbb R^d',
    class: 'y=' + j,
    cond: 'x\\mid y=' + j + '\\sim\\mathcal N(' + mu + ',\\Sigma)',
    lhs: 'P(x\\mid y=' + j + ')',
    left: '(x-' + mu + ')^T',
    last: '(x-' + mu + ')',
    w: j ? '\\phi' : '1-\\phi',
    pw: 'P(y=' + j + ')',
    single: j ? '1' : '1',
    scov: '\\Sigma_' + j
  }))
    terms[key + j] = [value, col]
}
const id = k => 'd05_' + k
async function init() {
  for (const [k, [s, col]] of Object.entries(terms)) await prep(id(k), s, col)
}
function put(k, x, y, size, t = 1, start = -1, end = 0, a = 1) {
  const m = book.get(id(k))
  write(id(k), x, y, size, t, start, end, a)
  return [x, y, m.w * size, m.h * size]
}
function inkLoop(x, y, rx, ry, a, b, n = 3.4, skew = 0) {
  // Let a rounded stroke clear superscripts without changing its pen clock.
  for (let i = 0; i <= 96; i++) {
    const r = a + ((b - a) * i) / 96,
      u = Math.cos(r),
      v = Math.sin(r)
    const k = (Math.abs(u) ** n + Math.abs(v) ** n) ** (-1 / n)
    c.lineTo(x + rx * u * k, y + ry * v * k + skew * u)
  }
}
function mark(x, y, w, h, t, a, b, col = red, rot = -0.046, n = 0) {
  scope(win(t, a, b, 0.58), () => {
    c.beginPath()
    if (n) inkLoop(x, y, w, h, -PI / 2, -PI / 2 + tau * E(t, a, a + 0.95), n, -2)
    else c.ellipse(x, y, w, h, rot, -PI / 2, -PI / 2 + tau * E(t, a, a + 0.95))
    stroke(col, 4.4)
  })
}
function under([x, y, w, h], t, a, b, col = red) {
  const z = y + h / 2 + 15
  line(x - w / 2, z, x + w * (E(t, a, a + 1.06) - 0.5), z, col, 4, win(t, a, b))
}
function pet(j, x, y, s, t, alpha = 1, look = null) {
  const at = [
    1437.25, 1448.22, 1454.11, 1477.34, 1485.52, 1492.29, 1518.21, 1532.88, 1559.24, 1569.51, 1584.91,
    1596.33, 1609.53, 1624.33, 1628.23, 1637.16, 1652.35, 1717.23, 1729.24, 1739.96, 1745.47, 1764.42,
    1789.26, 1805, 1815.23, 1831.14, 1878, 1897, 1923, 1934, 1943, 1951, 1963, 1987, 2004, 2013, 2023, 2035,
    2041, 2055
  ]
  const blink = max(...at.map(start => pulse(t, start + 0.48 * j, 0.25)))
  scope(alpha, () => (j ? elephant : cat)(x, y, s, blink, look ?? (j ? -0.56 : 0.56)))
}
function star(x, y, r, col) {
  c.beginPath()
  for (let i = 0; i < 10; i++) {
    const a = (PI * i) / 5 - PI / 2,
      d = i % 2 ? r * 0.44 : r
    c.lineTo(x + d * cos(a), y + d * sin(a))
  }
  c.closePath()
  stroke(K, 11)
  c.fillStyle = col
  c.fill()
  stroke(W, 2)
}
function diamond(x, y, s = 1) {
  c.save()
  c.translate(x, y)
  c.rotate(PI * 0.25)
  c.scale(s, s)
  box(-16, -16, 32, 32, K)
  box(-12, -12, 24, 24, green)
  c.restore()
}
const centers = [
    [317, 609],
    [616, 365]
  ],
  angle = -0.535
function project(x, y, s) {
  return ([a, b]) => [x + (a - 466.5) * s, y + (b - 487) * s]
}
function contour(x, y, s, col, degree = angle, shape = 1, p = 1, a = 1, thick = 3.4) {
  // Shared ellipse radii determined by the projected footprint on the
  // original slide. The same parameters are reused for both classes.
  for (const [j, k] of [0.302, 0.464, 0.626, 0.785, 1].entries()) {
    const q = min(1, max(0, p * 1.6 - 0.15 * j))
    if (!q) continue
    c.beginPath()
    c.ellipse(x, y, 213 * s * k, 118 * s * k * shape, degree, -PI / 2, -PI / 2 + tau * q)
    stroke(col, thick, a)
  }
}
function cloud(j, M, s, opacity = 1) {
  scope(opacity, () => {
    for (const pos of points[j]) {
      const [x, y] = M(pos)
      if (j) box(x - 5 * s, y - 5 * s, 10 * s, 10 * s, C, 0.89, 1)
      else disk(x, y, 5.4 * s, Y, 0.89)
    }
  })
}
function principal(x, y, s, t) {
  const show = win(t, 1603.48, 1614.41, 0.87),
    r = 213 * s * E(t, 1603.73, 1606.69)
  scope(show, () => {
    for (const j of [0, 1]) {
      const a = angle + (PI / 2) * j,
        b = j ? 118 * s * E(t, 1607.71, 1611.91) : r
      for (const sign of [-1, 1]) {
        const dx = sign * b * cos(a),
          dy = sign * b * sin(a)
        line(x, y, x + dx, y + dy, W, 3)
        line(x + dx - 8 * sin(a), y + dy + 8 * cos(a), x + dx + 8 * sin(a), y + dy - 8 * cos(a), W, 3)
      }
    }
  })
}
function chart(t, mode) {
  const first = mode === 'opening',
    second = mode === 'question',
    copy = mode === 'copy',
    closing = mode === 'end'
  const s = 1.03,
    x = 960,
    y = 429,
    M = project(x, y, s)
  const layer = second
    ? E(t, 1592.35, 1593.03)
    : copy
      ? E(t, 1916.85, 1917.61)
      : closing
        ? E(t, 2018.82, 2019.57)
        : 1
  const opposite = win(t, 1646.13, 1658.32, 2.16)
  const trans = E(t, 1937.43, 1942.22)
  const distance = E(t, 2046.34, 2048.66)
  const rounded = E(t, 2048.64, 2052.47)
  const [u, v] = M([480, 491])
  for (let j = 0; j < 2; j++) {
    const [cx, cy] = M(centers[j]),
      col = colors[j]
    const hot = win(t, 1597.89 + 1.63 * j, 1600.7 + j * 1.52)
    const movement = first ? E(t, 1433.21, 1436.78) : 1
    const ox = mix(x, cx, 0.47 + 0.53 * movement),
      oy = mix(y, cy, 0.47 + 0.53 * movement)
    const full = first ? E(t, 1432.35, 1434.59) : 1
    const expand = opposite * j
    const shade = first ? 0 : copy ? 0.67 : closing ? 0.42 * (1 - distance) : 0.71
    scope(layer, () => {
      cloud(j, M, s, shade)
      if (!closing || t > 2048.65) {
        const base = closing ? rounded : 1
        contour(
          ox,
          oy,
          s * (1 + 0.13 * expand) * (1 - 0.34 * rounded),
          col,
          angle + 0.67 * expand,
          (1 - 0.23 * expand) * (1 + 0.805 * rounded),
          full * base,
          1,
          3.3 + hot * 2
        )
      }
      principal(cx, cy, s, t)
      if (closing) line(cx, cy, mix(cx, u, distance), mix(cy, v, distance), W, 3, distance * (1 - rounded))
      const pop = pulse(t, 1614.35 + 1.9 * j, 1.94) + pulse(t, 1924.79 + 3.2 * j, 2.83)
      const sourceColors = win(t, 1613.71, 1622.32, 1)
      const starCol = sourceColors > 0.45 ? (j ? '#CED8E7' : '#FFA736') : col
      star(ox, oy, 25 + 14 * pop, starCol)
    })
    const mx = j ? 1535 : 385,
      my = j ? 483 : 152
    const start = first
      ? j
        ? 1446.48
        : 1448.26
      : copy
        ? 1924.8 + 3.04 * j
        : closing
          ? 2018.21 + j
          : 1593 + j * 0.66
    pet(j, mx, my, 0.77, t)
    const row = put('mu' + j, mx, my + 151, 82, t, start, start + 1.53)
    if (first) under(row, t, start + 0.38, 1453.7)
    if (copy) {
      mark(mx, my + 151, 83, 54, t, start, 1935.54)
      mark(cx, cy, 58, 44, t, start + 1.23, 1935.54)
      const left = !j
      const q = [
        [mx + (left ? 95 : -95), my + 151],
        [cx + (left ? -137 : 137), my + 151],
        [cx + (left ? -144 : 144), cy],
        [cx + (left ? -67 : 67), cy]
      ]
      const p = E(t, start + 0.64, start + 1.8),
        a = win(t, start + 0.64, 1935.54)
      curve(q, red, 4, a, p)
      tip(q, red, 17, a, p)
    }
    if (second) {
      put('scov' + j, mx, my + 257, 60, t, 1646.14, 1647.91, E(opposite, 0.44, 1))
      put('sig', mx, my + 257, 60, t, 1600.27 + j * 0.61, 1602.52 + j * 0.6, 1 - E(opposite, 0, 0.51))
    }
  }
  if (second) scope(layer, () => diamond(u, v))
  if (closing) {
    scope(E(t, 2039.18, 2040.49), () => diamond(u, v))
    put('dist', 963, 780, 62, t, 2046.28, 2048.66, 1 - E(t, 2048.76, 2049.65))
    put('ident', 963, 780, 68, t, 2049.66, 2051.52)
  }
  if (copy) {
    const [a, b] = arc(M(centers[0]), M(centers[1]), trans)
    contour(a, b, s, trans > 0.7 ? C : Y, angle, 1, 1, win(t, 1937.13, 1944.54, 1.28), 5)
    for (let j = 0; j < 2; j++) mark(...M(centers[j]), 232, 136, t, 1940.24 + j * 1.27, 1945.55, red, angle)
  }
  if (first) put('sig', 960, 787, 73, t, 1436.12, 1437.93)
}
function assumptions(t) {
  const move = E(t, 1468.35, 1471.53)
  const settle = E(t, 1485.1, 1489.64)
  const data = put('data', 960, 344 - 219 * move - 16 * settle, 81 - 18 * move, t, 1456.7, 1462.44)
  const domain = put('domain', 640, 595 - 330 * move - 14 * settle, 71 - 15 * move, t, 1463.46, 1466.16)
  const range = put('range', 1259, 595 - 330 * move - 14 * settle, 71 - 15 * move, t, 1465.75, 1468.56)
  under(data, t, 1463.16, 1468.39)
  mark(domain[0], domain[1], domain[2] / 2 + 34, 67, t, 1464.67, 1470.62)
  mark(range[0], range[1], range[2] / 2 + 26, 68, t, 1467.14, 1471.32, red, 0, 3.6)
  const z = put('ber', 960, 420 - 40 * settle, 70, t, 1470.69, 1473.33)
  under(z, t, 1472.88, 1486.88)
  const parts = win(t, 1476.91, 1486.69, 1)
  const p = E(t, 1477.71, 1479.67) - 2 * E(t, 1480.8, 1482.17) + E(t, 1485.14, 1486.58)
  for (let j = 0; j < 2; j++) {
    const x = j ? 1370 : 550
    const a = E(t, 1475.58 + 0.82 * j, 1476.8 + 0.82 * j)
    pet(j, x, 659 - 124 * settle, 0.92 - 0.38 * settle, t, a)
    const w = 331 + (j ? 1 : -1) * p * 260
    box(x - w / 2, 794, w, 20, colors[j], parts, 7)
    const rise = E(t, 1488.19 + j * 23.35, 1492.27 + j * 23.35)
    const row = put('cond' + j, x, 691, 59, t, 1487.91 + j * 23.4, 1494.85 + j * 23.4)
    if (!j) {
      mark(x - 114, 691, 81, 49, t, 1491.07, 1504.53, red, 0, 3.45)
      mark(x + 146, 691, 35, 45, t, 1495.09, 1505.21, red, 0, 3.15)
    }
    if (j) mark(x, 691, row[2] * 0.54, 65, t, 1516.11, 1526.16, red, 0, 4.2)
    mark(x + 146, 691, 35, 45, t, 1518.44, 1522.65, red, 0, 3.15)
    under(row, t, 1531.06 + j * 0.52, 1538.73)
    put('mu' + j, x - 50, 814, 58, t, 1533.58 + 0.46 * j, 1535.44 + 0.46 * j)
    put('sig', x + 62, 814, 56, t, 1531.26 + 0.41 * j, 1533.19 + 0.41 * j)
  }
}
function density(t, j, y, start, s = 53) {
  const keys = ['lhs' + j, 'eq', 'norm', 'exp', 'left' + j, 'inv', 'last' + j, 'right']
  const widths = keys.map(k => book.get(id(k)).w * s),
    space = [0, 19, 22, 15, 5, 7, 7, 4]
  const total = widths.reduce((n, w, i) => n + w + space[i], 0),
    p = []
  let xx = 1020 - total / 2
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i],
      x = xx + space[i] + widths[i] / 2
    const clock = [0, 0.68, 0.98, 1.46, 2.12, 2.88, 3.4, 4.15][i]
    p.push(put(k, x, y, s, t, start + clock, start + clock + 1.84))
    xx = x + widths[i] / 2
  }
  pet(j, xx - total - 112, y, 0.58, t, E(t, start, start + 1.2))
  if (!j) mark(p[0][0] + 54, y, 68, 49, t, 1559.38, 1568.41, red, 0, 3.28)
  for (const i of [4, 6]) {
    const x = p[i][0] + p[i][2] * (i === 4 ? 0.16 : 0.255)
    if (!j) mark(x - (i === 4 ? 8 : 4), y, 33, 42, t, 1563.34 + 0.41 * (i - 4), 1568.58, red, 0, 2.89)
    mark(x - (i === 4 ? 8 : 4), y, 33, 42, t, 1704.61 + 1.33 * j + 0.66 * (i - 4), 1712.26, red, 0, 2.89)
    mark(x - (i === 4 ? 8 : 4), y, 33, 42, t, 1753.25 + 0.68 * j, 1759.14, red, 0, 2.89)
  }
}
function equations(t, both = true) {
  const shift = E(t, 1553.66, 1556.47)
  const up = E(t, 1691.1, 1696.27)
  const y = 393 - 172 * shift - 48 * up
  const prior = put('prior', 960, y, 85 - 12 * shift, t, 1539.43, 1544.67, t < 1874.09 ? 1 : 0)
  mark(914, y, 47, 61, t, 1544.74, 1547.88, red, 0, 3.62)
  mark(1092, y, 133, 66, t, 1547.75, 1552.73, red, 0, 3.4)
  mark(960, y, prior[2] * 0.55, 74, t, 1712.91, 1720.93, red, 0, 4.18)
  mark(960, y, prior[2] * 0.55, 74, t, 1755.63, 1782.03, red, 0, 4.18)
  under([prior[0], y + 34 * E(t, 1874.09, 1874.95), ...prior.slice(2)], t, 1870.44, 1875.42)
  scope(win(t, 1838.15, 1856.94, 1.42), () => {
    label('Train', 590, 818, 51, W)
    arrow(709, 818, 880, 818, green, 4)
    label('Test', 995, 818, 51, W)
    put('sigD', 1355, 818, 48, t, 1847.61, 1850.1)
  })
  scope(1 - win(t, 1807.6, 1809.45, 0.68), () => {
    scope((1 - win(t, 1590.78, 1593.05, 0.75)) * (1 - win(t, 1817.32, 1839.08, 0.75)), () =>
      density(t, 0, 562 - 138 * up, 1553.91)
    )
    if (both) density(t, 1, 681, 1693.25)
  })
  scope(win(t, 1807.9, 1828.91, 1.14), () => {
    const p = E(t, 1808.12, 1810.91)
    line(1767, 337, 1820, 337, red, 4)
    line(1820, 337, 1820, 337 + 429 * p, red, 4)
    line(1820, 766, 1767, 766, red, 4, E(t, 1810.5, 1811.25))
  })
}
function covariance(t) {
  const x = 645,
    y = 446,
    R = 321,
    step = (2 * R) / 9
  const fold = E(t, 1672.8, 1675.75)
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 9; j++) {
      const delay = 1659.57 + (i + j) * 0.139
      const u = E(t, delay, delay + 1.34)
      const q = i > j ? fold : 0
      const a = x - R + mix(j, i, q) * step,
        b = y - R + mix(i, j, q) * step
      box(a + 5, b + 5, step - 10, step - 10, i === j ? Y : j > i ? C : L, u * (1 - q), 7)
    }
  put('d', 645, 69, 58, t, 1663.27, 1665.93)
  put('d', 249, 445, 58, t, 1665.81, 1667.34)
  put('sigD', 1393, 337, 75, t, 1661.94, 1666.83)
  put('square', 1393, 563, 104, t, 1667.12, 1669.47, 1 - fold)
}
function population(t, testing = false) {
  const train = testing ? E(t, 1782.38, 1785.81) : 1
  const test = testing ? E(t, 1787.01, 1790.89) : 0
  const biased = E(t, 1734.09, 1737.91)
  const z = testing ? win(t, 1794.89, 1807.73, 0.78) : biased
  const k = testing ? E(t, 1802.49, 1805.87) : 0
  const q = testing ? 0 : E(t, 1742.28, 1746.55)
  const y = testing ? 264 : 294
  const row = y - 74 * test
  const a = testing ? 1784.39 : 1723.58
  const h = testing ? E(t, 1782.52, 1784.01) : E(t, 1717.44, 1719.57)
  if (testing) label('Train', 336, row, 57, W, train)
  for (let j = 0; j < 2; j++) {
    const x = (j ? 1364 : 556) + test * (j ? -38 : 169)
    pet(j, x, row, 0.96 - 0.27 * test, t, h * (1 - E(t, 1807.41, 1808.12)))
    put(
      j ? 'one' : 'million',
      x,
      row + 171 - 28 * test,
      74 - 10 * test,
      t,
      a + 1.3 * j,
      a + 2.31 + 1.3 * j,
      testing ? 1 : 1 - E(t, 1751.59, 1752.12)
    )
    if (testing) {
      pet(j, x, 568, 0.7, t, test)
      box(x - 122, 699, 244, 22, colors[j], test, 5)
    }
  }
  if (testing) {
    label('Test', 336, 568, 57, W, test)
    scope(z, () => {
      const ix = 1589
      pet(0, ix, 546, 0.74, t, 1 - k)
      pet(1, ix, 546, 0.49, t, k)
      arrow(1454, 549, 1493, 549, green, 4)
    })
  } else {
    const g = E(t, 1730.67, 1733.23)
    line(589, 598, 1331, 598, muted, 3, g)
    for (let j = 0; j < 2; j++) disk(j ? 1331 : 589, 598, 12, colors[j], g)
    scope(g, () => {
      diamond(960, 598)
      const p = E(t, 1735.02, 1738.41)
      if (p > 0.01) arrow(904, 598, 904 - 250 * p, 598, Y, 6, z)
    })
    put('bayes', 960, 761, 68, t, 1742.7, 1746.81, 1 - E(t, 1751.59, 1752.12))
  }
}
function weight(t) {
  const show = E(t, 1883.47, 1886.08)
  const a = E(t, 1891.3, 1894.35)
  if (t >= 1874.95) put('prior', 960, 207 - 40 * show, 75)
  for (let j = 0; j < 2; j++) {
    const x = j ? 1320 : 600
    const q = E(t, 1874.15 + j * 0.83, 1875.79 + j * 0.83)
    pet(j, x, 405 - 42 * show, 0.74, t, q)
    const b = E(t, 1876.91, 1880.45)
    const width = 363 + (j ? -1 : 1) * 247 * b
    box(x - width / 2, 543 - 41 * show, width, 26, colors[j], q, 7)
    put('w' + j, x, 656 - 55 * show, 67, t, 1879.83 + 0.69 * j, 1882.97 + 0.69 * j)
  }
  under(put('bayes', 960, 768, 72, t, 1891.87, 1896.03), t, 1898.46, 1906.11)
}
function parameters(t) {
  const slide = E(t, 1968.21, 1972.37)
  const x = 960 - 375 * slide
  const p = put('phi', x, 145, 89, t, 1947.06, 1949.5)
  const y = [331, 505]
  for (let j = 0; j < 2; j++) {
    const a = 1949.66 + 1.93 * (1 - j)
    const u = E(t, a, a + 1.22)
    const h = E(t, 1954.04 + 3.13 * j, 1956.97 + 3.13 * j)
    const xx = mix(j ? 1318 : 585, x - 301, h)
    const yy = mix(164, y[j], h) + 4 * h * (1 - h) * 155 * j
    pet(j, xx, yy, 0.65, t, u)
    put('w' + j, j ? 1503 : 391, 161, 64, t, a + 0.27, a + 1.61, 1 - h)
    const st = j ? 1959.31 : 1955.69
    under(put('dim' + j, x, y[j], 70, t, st + 0.41 * j, st + 2.31), t, 1985.41 + 1.08 * j, 1998.07)
  }
  const cov = put('sigD', x, 716, 71, t, 1962.45, 1965.54)
  mark(x, 716, cov[2] * 0.58, 71, t, 1997.71, 2011.53)
  scope(slide * (1 - E(t, 2017.43, 2018.17)), () => {
    label('Logistic regression', 1431, 314, 53, W)
    const z = put('theta', 1431, 464, 73, t, 1972.84, 1978.19)
    mark(1431, 464, z[2] * 0.58, 71, t, 1976.22, 1984.58)
    under(z, t, 1989.41, 1996.75)
    label('GDA', x - 338, 145, 55, green, E(t, 1978.66, 1981.43))
  })
  // The accidental screenshot in the lecture is acknowledged just once.
  scope(win(t, 2002.23, 2007.49, 0.66), () => {
    const p = E(t, 2002.38, 2003.7)
    for (const i of [-1, 1])
      for (const j of [-1, 1]) {
        const x = 960 + (782 + 36 * p) * i,
          y = 445 + (332 + 38 * p) * j
        line(x, y, x - 84 * i, y, W, 4)
        line(x, y, x, y - 59 * j, W, 4)
      }
  })
}
function normalTail(t) {
  const x = 646,
    y = 723,
    s = 111
  const f = z => [x + s * z, y - 456 * exp(-z * z * 0.5)]
  arrow(98, y, 1302, y, W, 3)
  arrow(x, y + 76, x, 139, W, 3)
  const reveal = E(t, 2054.01, 2057.46)
  const shade = win(t, 2058.49, 2063.74, 1.2)
  const tail = E(t, 2059.53, 2062.73)
  const col = green
  const len = 2.25 + 2.44 * tail
  c.beginPath()
  for (let j = 0; j <= 160; j++) {
    const p = f((-1 + j / 80) * len * reveal)
    if (j) c.lineTo(...p)
    else c.moveTo(...p)
  }
  stroke(col, 5.2)
  c.lineTo(x + len * s, y)
  c.lineTo(x - len * s, y)
  c.closePath()
  scope(0.26 * shade, () => {
    c.fillStyle = green
    c.fill()
  })
  put('gauss', 1529, 417, 61, t, 2054.12, 2058.14)
  put('zero', x - 19, y + 52, 49, t, 2066.35, 2067.67)
  scope(win(t, 2067.71, 2072.52, 0.9), () => {
    const a = E(t, 2068.03, 2069.43)
    line(x, y + 5, x + 5 * s * a, y + 5, Y, 7)
    line(x + 5 * s, y - 18, x + 5 * s, y + 22, Y, 4, a)
    put('five', x + 5 * s, y + 57, 53, t, 2068.44, 2069.77)
  })
}
// A deterministic reveal of points already on the classroom plot. The
// star stays at the instructor's reference mean, not an invented sample
// estimate for the hypothetical billion additional observations.
function concentration(t) {
  const a = E(t, 1820, 1828.27)
  const M = project(614, 417, 1.03)
  for (let j = 0; j < 2; j++) {
    const [x, y] = M(centers[j])
    const col = colors[j]
    scope(win(t, 1818.93, 1837.53, 0.78), () => {
      contour(x, y, 1.03, col, angle, 1, 1, 0.93)
      for (let i = 0; i < points[j].length; i++) {
        const [u, v] = M(points[j][i])
        const phase = ((i * 173 + 3) % 233) / 233
        const opacity = j === 0 ? 0.57 : 0.79 * E(a, phase - 0.24, phase + 0.06)
        if (j) box(u - 6, v - 6, 12, 12, C, opacity, 1.5)
        else disk(u, v, 5.3, col, opacity)
      }
      star(x, y, 24, col)
    })
    const r = j ? 1446 : 1212
    pet(j, r, 317, 0.79, t)
    put('mu' + j, r, 491, 70)
  }
  mark(...M(centers[1]), 51, 49, t, 1824.2, 1829.84)
  const x = 1338,
    y = 686
  scope(E(t, 1829.61, 1832.46) * (1 - E(t, 1837.26, 1837.79)), () => {
    label('Train', x - 168, y, 56, W)
    arrow(x - 56, y, x + 69, y, green, 4)
    label('Test', x + 158, y, 56, W)
  })
}
function draw(t) {
  const scene = (a, b, fn, span = 0.82) => {
    if (t > a && t < b) scope(win(t, a, b, span), fn)
  }
  scene(1431.4, 1457.49, () => chart(t, 'opening'))
  scene(1456.4, 1540.19, () => assumptions(t))
  scene(1539.48, 1592.35, () => equations(t, false))
  scene(1591.53, 1659.74, () => chart(t, 'question'))
  scene(1659.15, 1689.38, () => covariance(t))
  scene(1688.74, 1719.35, () => equations(t))
  scene(1718.39, 1752.46, () => population(t))
  scene(1751.87, 1783.37, () => equations(t))
  scene(1782.49, 1808.76, () => population(t, true))
  scene(1808.12, 1818.93, () => equations(t))
  scene(1818.09, 1838.32, () => concentration(t))
  scene(1837.53, 1874.91, () => equations(t))
  if (t >= 1874.09 && t < 1874.95) {
    const z = E(t, 1874.09, 1874.95)
    put('prior', 960, 173 + 34 * z, 73 + 2 * z)
  }
  scene(1874.13, 1916.85, () => weight(t))
  scene(1916.19, 1948.35, () => chart(t, 'copy'))
  scene(1946.72, 2018.82, () => parameters(t))
  scene(2018.17, 2054.19, () => chart(t, 'end'))
  scene(2053.62, 2082, () => normalTail(t))
}
module.exports = { init, draw }
