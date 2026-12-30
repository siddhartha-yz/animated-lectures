'use strict'
const {
  c,
  W,
  Y,
  C,
  G,
  L,
  R,
  K,
  M,
  scope,
  line,
  stroke,
  mix,
  E,
  win,
  pulse,
  arrow,
  box,
  label,
  brace,
  init: load,
  put,
  row,
  render,
  item,
  eq,
  move,
  bounds,
  mark,
  enclose,
  under,
  samples,
  trueY,
  fit,
  fixedX: x,
  frame,
  axes,
  clip,
  graph,
  dots,
  guide,
  dot,
  measure,
  bell,
  risk,
  expanded,
  delta,
  cross,
  clean,
  per
} = require('./bias.cjs')
const { min, max, PI, sin, cos } = Math
const observed = samples[1][5][1]
const terms = {
  varH: ['\\mathrm{Var}_S(h^S(x))', R],
  noiseI: ['\\epsilon\\perp h^S(x)', L],
  quarter: ['2\\,\\mathbb E[\\epsilon]', L],
  est: ['\\mathbb E_S[h_\\star(x)-h^S(x)]', W],
  sig0: ['\\sigma=0', L]
}
async function init() {
  await load(terms)
}
function substitute(t) {
  const q = E(t, 1638.93, 1642.77)
  const r = E(t, 1643.01, 1646.83)
  const first = row(risk, 960, 474 - 254 * q, 87)
  const target = row(expanded, 960, 467, 78)
  render(first)
  const [a, b, h, plus, eps] = eq('y eq true plus eps', 960, 733, 69, t, 1636.53, 1638.77)
  enclose({ ...first[2], x: first[2].x + 3 }, t, 1639.37, 1644.17, R, 8, 17, 22)
  mark(a, t, 1641.28, 1645.81, R, 10)
  if (q > 0.01) {
    const moves = [
      [0, 0],
      [1, 1],
      [3, 5],
      [4, 6],
      [5, 7],
      [6, 8]
    ]
    for (let [i, j] of moves) move(first[i], target[j], q, 0, E(q, 0.48, 0.86))
    for (let [p, j] of [
      [h, 2],
      [plus, 3],
      [eps, 4]
    ])
      move(p, target[j], r, 0, E(r, 0.24, 0.83))
  }
  enclose(target[7], t, 1647.05, 1650.09, R, 3.9, 15, 19)
  enclose(target[6], t, 1652.12, 1669.26, R, 4, 21, 26)
}
function complexity(t) {
  const slide = E(t, 1671.17, 1675.05)
  const x0 = 960 - 531 * slide,
    y = 403
  const p = frame(x0, y, 587, 0.58)
  scope(E(t, 1654.33, 1654.78), () => axes(p))
  dots(p, 0)
  graph(p, fit(0, 1), R)
  put('pred', x0, 744, 70, t, 0, 1, E(t, 1654.41, 1654.8))
  scope(slide, () => {
    const q = put('S', x0, 141, 70, t, 0, 1, 1 - E(t, 1707.05, 1707.38))
    under(q, t, 1682.38, 1686.77)
    const u = E(t, 1686.21, 1688.67)
    arrow(797, 391, 1031, 391, C, 4, E(t, 1678.16, 1681.43))
    label('SGD', 914, 311, 46, W, win(t, 1687.16, 1693.51, 1.14))
    label('L-BFGS', 914, 478, 46, W, win(t, 1688.43, 1693.51))
    const a = put('pred', 1426, 390, 97, t, 1678.31, 1681.47)
    mark(a, t, 1692.63, 1699.25)
    eq('Es pred end', 1426, 603, 60, t, 1701.83, 1704.13)
    put('varH', 1426, 750, 54, t, 1703.41, 1705.77)
  })
}
function noise(t) {
  const point = E(t, 1720.59, 1723.31)
  const err =
    1 -
    win(t, 1742.9, 1749.52, 1.75) -
    win(t, 1759.52, 1763.28, 1.34) -
    E(t, 1792.67, 1795.86) +
    E(t, 1801.1, 1805.64)
  const cond =
    win(t, 1743.19, 1748.73, 0.99) + win(t, 1760.08, 1763.17, 0.91) + win(t, 1794.71, 1801.21, 1.04)
  const q = eq('y eq true plus eps', 591, 135, 71, t, 0, 1, t <= 1812.15 ? 1 : 0)
  if (!cond) put('noise', 1393, 135, 69, t, 1706.45, 1708.84, t <= 1812.15 ? 1 : 0)
  else if (cond === 1 && t >= 1744.71) put('zeroN', 1393, 135, 72)
  else {
    // Epsilon remains in place relative to its row as the noise law changes.
    const { book } = require('../../core/stage.cjs'),
      { drawWrite } = require('../../core/write.cjs')
    const a = book.get('bv6_noise'),
      b = book.get('bv6_zeroN')
    const anchor = (m, s) => [
      1393 + s * (m.shapes[0].X * m.scale - m.ox),
      135 + s * (m.shapes[0].Y * m.scale - m.oy)
    ]
    const [x0, y0] = anchor(a, 69),
      [x1, y1] = anchor(b, 72),
      p = E(cond, 0.3, 0.9)
    const eps = { ...a, ox: 0, oy: 0, shapes: [{ ...a.shapes[0], X: 0, Y: 0 }] }
    drawWrite(c, eps, mix(x0, x1, p), mix(y0, y1, p), mix(69, 72, p), 1, 1)
    drawWrite(c, { ...a, shapes: a.shapes.slice(1) }, 1393, 135, 69, 1, 1 - E(cond, 0.03, 0.34))
    drawWrite(
      c,
      { ...b, shapes: b.shapes.slice(1) },
      1393,
      135,
      72,
      min(1, (t - 1743.1) / 1.61),
      E(cond, 0.6, 0.95)
    )
  }
  mark(q[4], t, 1720.31, 1735.61, R, 8)
  mark(bounds(q), t, 1725.46, 1735.47)
  scope(1 - E(point, 0, 0.58), () => {
    put('h', 532, 438, 94)
    eq('Es pred end', 532, 657, 61)
    bell(1393, 701, 556, 291)
  })
  scope(E(point, 0.42, 1), () => {
    for (let j = 0; j < 2; j++) {
      const X = j ? 1384 : 544
      const u = j ? 0 : E(t, 1812.15, 1812.94)
      const p = frame(X - 10 * u, 490 - 25 * u, 648 + 54 * u, 0.587 + 0.036 * u)
      label(j ? 'Test' : 'Train', X, 253, 50, j ? L : C, E(t, 1726.79 + 0.96 * j, 1728.91 + 0.96 * j))
      if (j || t <= 1812.15) axes(p)
      graph(p, trueY, Y)
      if (j) {
        guide(p, x)
        const yy = mix(trueY(x), observed, err)
        measure(p, x, trueY(x), yy, L, err)
        dot(p, x, yy, W, 13)
        const sensor = win(t, 1763.21, 1774.61, 1.32)
        scope(sensor, () => {
          const a = E(t, 1765.01, 1768.94)
          const u = E(t, 1768.21, 1772.37)
          const m = 103.6 - 28 * u
          line(p.X(m), p.V(38), p.X(m), p.V(94), M, 2.6, a)
          measure(p, m, trueY(m), trueY(m) + (observed - trueY(x)) * a, L)
          dot(p, m, trueY(m) + (observed - trueY(x)) * a, L, 8, win(t, 1765.03, 1774.32, 1))
        })
        label('Measurement error', X, 816, 46, L, win(t, 1750.14, 1756.61))
        label('Sensor', X, 816, 48, L, win(t, 1762.78, 1768.33))
        label('Lag', X, 816, 48, L, win(t, 1768.63, 1775.99))
        put('sigma0', X, 816, 61, t, 1793.77, 1795.72, cond)
      } else {
        for (let [xx, yy] of samples[0])
          line(p.X(xx), p.V(trueY(xx)), p.X(xx), p.V(mix(trueY(xx), yy, err)), L, 3.5, err)
        dots(p, 0, 1, -3, 2, 1, 0.9, err)
      }
    }
  })
}
function question(t) {
  const h = win(t, 1829.22, 1857.21, 1)
  const q = eq('y eq true plus eps', 590, 139, 67, t, 0, 1, t >= 1812.94 ? 1 : 0)
  if (t >= 1812.94) put('noise', 1390, 139, 68)
  mark(bounds(q), t, 1874.34, 1882.62)
  mark(q[4], t, 1878.61, 1889.91, R, 8)
  const slide = E(t, 1812.15, 1812.94)
  const p = frame(544 - 10 * slide, 490 - 25 * slide, 648 + 54 * slide, 0.587 + 0.036 * slide)
  if (t >= 1812.94) axes(p)
  const curves = E(t, 1825.1, 1829.64)
  const truth = E(t, 1830.54, 1834.14)
  const b = E(t, 1855.94, 1859.23)
  const z = E(t, 1861.42, 1864.31)
  const u = E(t, 1889.47, 1892.92)
  const step = (j, alpha) => {
    if (alpha < 0.001) return
    graph(p, fit(j, 1), R, curves, alpha)
    dots(p, j, t, 1815.68, 5.19, alpha)
  }
  step(0, 1 - b)
  step(1, b - z)
  step(2, z - u)
  step(0, u)
  graph(p, trueY, Y, truth)
  guide(p, x, h)
  measure(p, x, trueY(x), observed, L, h)
  dot(p, x, observed, W, 11, h)
  put('S', 534, 792, 69, t, 1813.12, 1815.63)
  const w = eq(risk, 1390, 411, 65, t, 1811.34, 1815.33, 1, 790)
  enclose(w[4], t, 1826.57, 1829.81, R, 3.4, 18, 25)
  enclose({ ...w[2], x: w[2].x + 3 }, t, 1831.06, 1835.81, R, 7, 15, 17)
  enclose(w[0], t, 1889.62, 1896.84, R, 3.1, 18, 16)
  scope(win(t, 1835.24, 1856.15, 1.11), () => {
    put('S', 1255, 641, 81, t, 1836.25, 1838.54)
    put('eps', 1514, 641, 85, t, 1838.47, 1840.81)
    mark({ x: 1514, y: 641, w: 78, h: 66 }, t, 1844.91, 1853.16)
  })
  put('data', 1390, 665, 63, t, 1859.12, 1863.44)
}
function singular(t) {
  const a = E(t, 1901.67, 1904.31)
  const d = E(t, 1905.13, 1907.21)
  const out = E(t, 1912.68, 1917.43)
  const p = frame(680, 435, 773, 0.7)
  axes(p)
  const exact = trueY(x)
  const pts = [1904.09, 1904.72, 1905.56, 1906.25]
  for (const [i, q] of pts.entries()) {
    const r = pulse(t, q, 0.7)
    if (r > 0.002) dot(p, x, exact, C, 13 + r * 7)
  }
  for (const [u, v] of samples[0]) {
    dot(p, mix(u, x, a - out), mix(v, exact, a - out), C, 8, 1 - a + out)
  }
  dot(p, x, exact, C, 11, a - out)
  for (let k = 0; k < 4; k++) {
    const m = [-0.41, 0.11, 0.4, -0.158][k]
    const b = E(t, 1907.05 + k * 0.6, 1908.17 + k * 0.6)
    graph(p, u => exact + m * (u - x), R, b, (1 - out) * 0.8, 4)
  }
  graph(p, fit(0, 1), R, out)
  put('zeroN', 1454, 364, 83, t, 1902.12, 1904.08, 1 - E(t, 1912.73, 1914.25))
  put('S', 1454, 534, 80)
  put('pred', 1454, 364, 79, t, 1915.24, 1917.29, 1 - E(t, 1930.28, 1930.68))
}
function derive(t) {
  const shift = E(t, 1933.42, 1937.87)
  const noise = E(t, 1943.31, 1946.37)
  const solve = E(t, 1998.47, 2002.36)
  const compact = E(t, 2005.47, 2009.96)
  const a = row(expanded, 960, 415 - 268 * shift, 80 - 11 * shift)
  render(a)
  enclose(bounds(a, 2, 4), t, 1934.86, 1939.21, R, 3.8, 23, 31)
  enclose(a[7], t, 1938.11, 1941.32, R, 3.3, 17, 19)
  const core = row('eq prior plus ' + delta, 960, 382, 68)
  const final = row('eq ' + clean, 960, 492, 75)
  const born = E(t, 1937.39, 1941.14)
  const v = E(t, 1939.07, 1943.23)
  if (compact > 0.001) {
    for (let j = 0; j < core.length; j++) {
      if (j === 1) continue
      move(core[j], final[j], compact)
    }
  } else {
    render(core.slice(0, 2), t, 1938.14, 1942.49)
    const moved = [
      [2, 5],
      [5, 6],
      [6, 7],
      [7, 8],
      [8, 9]
    ]
    for (let [i, j] of moved) move(a[i], core[j], v, 0, E(v, 0.36, 0.94))
    item(core[2], t, 1940.54, 1942.14)
    item(core[3], t, 1942.05, 1942.86)
    item(core[4], t, 1942.36, 1943.37)
  }
  const power = core[1]
  const x0 = power.x
  if (compact > 0) item(power, 1, -1, 0, 1 - E(t, 2005.47, 2007.25))
  enclose(power, t, 1942.07, 1949.47, R, 8, 13, 18)
  enclose(power, t, 1969.21, 1974.22, R, 8, 13, 18)
  const z = row('eq sigma', x0, 548, 65)
  const small = 1 - E(t, 2005.47, 2007.41)
  brace(x0, 449, power.w + 12, 29, L, noise * small)
  item(z[0], t, 1943.21, 1944.45, small)
  if (!compact) item(z[1], t, 1944.03, 1946.38)
  else move(z[1], final[1], E(t, 2007.48, 2009.96), 57)
  enclose(z[1], t, 1953.78, 1958.64, R, 7, 13, 20)
  label('Unavoidable error', x0, 673, 46, L, win(t, 1954.27, 1972.91))
  put('sigma0', x0, 791, 56, t, 1960.56, 1962.85, win(t, 1959.34, 1964.73))
  const m = row('plus ' + cross, 1192, 607, 65)
  const hit = E(t, 1978.99, 1981.94)
  scope(1 - solve, () => {
    const z = E(t, 1943.54, 1946.24)
    // Epsilon switches sides. Reposition the copies horizontally before
    // they enter the cross-term row, so they pass neither h-star nor E_S.
    for (const [i, j] of [
      [4, 2],
      [2, 4],
      [5, 5],
      [6, 6]
    ]) {
      move({ ...a[i], x: m[j].x }, m[j], z, 0, E(z, 0.68, 0.96))
    }
    for (const j of [0, 1, 3, 7, 8]) item(m[j], t, 1943.58 + 0.19 * j, 1945.14 + 0.19 * j)
    enclose(bounds(m), t, 1973.73, 1978.31, R, 22, 26, 36)
    enclose(bounds(m, 1), t, 1979.17, 1997.1, R, 8, 24, 29)
    const w = bounds(m, 1)
    line(
      w.x - w.w / 2,
      w.y + 1,
      w.x + w.w * (E(t, 1996.13, 1998.72) - 0.5),
      w.y - 6,
      R,
      5,
      win(t, 1996.09, 2002.36)
    )
    put('zeroE', 760, 801, 56, t, 1983.67, 1986.28)
    put('noiseI', 1410, 801, 59, t, 1986.24, 1989.26)
    enclose(m[2], t, 1984.03, 1991.21, R, 3.3, 12, 16)
  })
  under(bounds(core, 3), t, 2000.24, 2005.39)
  enclose(bounds(core, 3), t, 2001.38, 2005.37, R, 8, 27, 28)
  enclose(final[1], t, 2009.48, 2012.59, R, 8, 15, 24)
  under(bounds(final, 3), t, 2012.51, 2015.53)
  scope(E(t, 2015.05, 2017.09), () => {
    put('sig0', 590, 744, 64)
    arrow(744, 744, 845, 744, M, 4)
    put('sigma0', 1016, 744, 61)
  })
  enclose(final[1], t, 2017.23, 2020.83, R, 8, 15, 24)
  under(bounds(final, 3), t, 2020.57, 2024.73)
}
function draw(t) {
  per(t, 1635.37, 1654.47, substitute)
  per(t, 1653.73, 1708.1, complexity)
  per(t, 1707.33, 1812.94, noise)
  per(t, 1812.15, 1899.41, question)
  if (t > 1812.15 && t < 1812.94) {
    const s = E(t, 1812.15, 1812.94)
    eq('y eq true plus eps', 591 - s, 135 + 4 * s, 71 - 4 * s)
    put('noise', 1393 - 3 * s, 135 + 4 * s, 69 - s)
    axes(frame(544 - 10 * s, 490 - 25 * s, 648 + 54 * s, 0.587 + 0.036 * s))
  }
  per(t, 1898.63, 1931.34, singular)
  per(t, 1930.63, 2024.71, derive)
}
module.exports = { init, draw }
