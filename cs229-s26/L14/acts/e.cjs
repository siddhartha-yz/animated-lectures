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
  per
} = require('./seq.cjs')
const S = require('./nll.cjs')
const { PI, sin, cos, min, max, abs, exp, log } = Math
const tones = [C, Y, G]
async function init() {
  const e = {
    slash: ['/', W],
    tzero: ['\\tau=0', Y],
    tlow: ['0<\\tau<1', Y],
    thigh: ['\\tau>1', Y],
    tone: ['\\tau=1', Y],
    maximum: ['\\arg\\max', Y],
    greater: ['>', W],
    approx: ['\\approx', W],
    order: ['2>1>-1', W],
    tok: ['\\text{token}', C],
    ttok: ['\\text{top-}k', Y],
    vsize: ['|V|', Y],
    tenth: ['0.01', Y],
    exps: ['\\exp', W],
    rowa: ['(0.7054,\\,0.2595,\\,0.0351)', P],
    rowb: ['(1,\\,0,\\,0)', P],
    narrow: ['\\tau\\to 0^{+}', Y],
    amplify: ['\\tau\\!\\downarrow', Y],
    logitsV: ['\\mathbb R^{|V|}', L, -0.15]
  }
  for (let j = 0; j < 3; j++)
    for (let n of [1, 100]) {
      const v = [2, 1, -1][j] * n
      e['num' + v] = [String(v), tones[j]]
      e['exp' + v] = ['\\exp(' + v + ')', tones[j]]
    }
  await S.init(e)
}
function intro(t) {
  S.prompt(t)
}
function temperature(t) {
  const k = E(t, 1776.24, 1780.69),
    f = E(t, 1788.87, 1791.56),
    r = E(t, 1794.9, 1798.37)
  const values = [0.35, 0.72, -0.63, 0.14, 0.92, 0.49, -0.32, -0.17, 0.58, 0.27, -0.54, 0.31]
  const colors = [C, B, L, P, G, C, L, L, Y, B, O, C]
  const x = 960
  const z = E(t, 1781.53, 1784.49)
  const frame = eq('f left xzeroK right in logitsV', 960, 359, 55, t, 1781.47, 1785.83)
  const base = 626
  trace([264, base], [1657, base], k, M, 3.4)
  for (let [i, v] of values.entries()) {
    const X = 351 + i * 112
    trace([X, base], [X, base - (103 + 99 * r) * v], E(k, i * 0.05, 0.45 + i * 0.05), colors[i], 19)
  }
}
function vector(t, x, y, mag = 1, n = 1, starts, ell = 1) {
  const offs = (108 + 49 * ell) * mag
  S.I.square(t, x, y, 184 * mag, 2 * offs, starts[0] - 0.83, starts[0] + 0.5, 1, W)
  const pts = []
  for (let [i, z] of [2, 1, -1].entries()) {
    const yy = y + (i - 1 - 0.57 * ell) * 72 * mag
    pts.push(put('num' + z * n, x, yy, 55 * mag, t, starts[i], starts[i] + 1.04))
  }
  put('vdots', x, y + 100 * mag, 42 * mag, t, starts[2] + 1.04, starts[2] + 2.25, E(ell, 0.41, 1))
  return pts
}
function example(t) {
  const h = E(t, 1817.49, 1822.23),
    fx = E(t, 1849.61, 1856.49)
  const X = 1231 - 315 * h,
    Y0 = 550
  const base = eq('f left xzeroK right eq', X - 433, Y0, 65, t, 1804.59, 1810.62)
  const a = vector(t, X, Y0, 1.13, 1, [1811.26, 1812.99, 1814.07], 1 - fx)
  const b = vector(t, 1491, Y0, 1.13, 100, [1829.19, 1830.84, 1832.12], 1 - fx)
  ray([1084, Y0], [1313, Y0], E(t, 1824.93, 1827.61), M, 5, 17)
  eq('slash temps', 1206, Y0 - 73, 61, t, 1826.39, 1827.86)
  put('narrow', 1213, Y0 + 110, 47, t, 1821.94, 1824.54, 1 - E(t, 1827.67, 1829.61))
  for (let j = 0; j < 2; j++) {
    under(a[j], t, 1828.39 + j * 1.63, 1830.89 + j * 1.63, tones[j])
    under(b[j], t, 1829.39 + j * 1.63, 1831.57 + j * 1.63, tones[j])
  }
  put('soft', 916, 289, 57, t, 1837.47, 1839.27)
  put('soft', 1491, 289, 57, t, 1839.74, 1841.87)
}
function fraction(t, x, y, s, n, j, start, barT, end) {
  const d = row('exp' + 2 * n + ' plus exp' + n + ' plus exp' + -n, x, y + s * 0.91, s)
  const num = put('exp' + [2, 1, -1][j] * n, x, y - s * 0.9, s, t, start, barT)
  const w = bounds(d).w + 18
  const p = E(t, barT - 0.23, barT + 0.64)
  trace([x - w / 2, y], [x + w / 2, y], p, W, 3.4)
  render(d, t, barT, end)
  return { d, num, x, y, w, h: s * 2.46, s }
}
function comparisons(t) {
  const v = E(t, 1902.64, 1907.86)
  const y1 = mix(402, 233, v),
    y2 = 628
  const lift = E(t, 1930.94, 1935.34)
  const stage = E(t, 1960.68, 1966.58)
  const end = E(t, 1998.32, 2004.49)
  const yy = 661
  const p0 = E(t, 1868.33, 1870.65)
  const a = vector(t, mix(1071, 354, p0), y1, 0.84, 1, [1864.13, 1866.54, 1867.32], 0)
  put('soft', mix(813, 175, p0), y1, 49, t, 1860.84, 1864.07)
  put('eq', 501, y1, 54, t, 1870.62, 1871.58)
  const left1 = fraction(t, 812, y1, 42, 1, 0, 1871.93, 1874.53, 1881.47)
  put('comma', 1092, y1 + 41, 53, t, 1885.09, 1885.47)
  const left2 = fraction(t, 1372, y1, 42, 1, 1, 1886.63, 1889.48, 1895.74)
  put('comma', 1651, y1 + 41, 53, t, 1896.26, 1896.68)
  put('dots', 1754, y1, 62, t, 1896.93, 1898.89)
  put('soft', 175, y2, 49, t, 1909.07, 1911.56)
  const b = vector(t, 354, y2, 0.84, 100, [1912.35, 1913.67, 1914.85], 0)
  put('eq', 501, y2, 54, t, 1916.49, 1917.8)
  const right1 = fraction(t, 858, y2, 39, 100, 0, 1917.27, 1920.49, 1928.39)
  put('comma', 1165, y2 + 41, 52, t, 1929.01, 1929.39)
  const right2 = fraction(t, 1475, y2, 39, 100, 1, 1979.31, 1982.28, 1989.89)
  put('dots', 1308, y2, 55, t, 1929.28, 1930.17, 1 - E(t, 1976.83, 1978.36))
  const h = E(t, 1966.53, 1969.1)
  for (let j = 0; j < 3; j++) {
    const p = a[j]
    const s = E(t, 1934.64 + j * 1.22, 1935.7 + j * 1.22) - E(t, 1942.86, 1944.43)
    const v = E(t, 1935.42 + j * 1.22, 1936.64 + j * 1.22) - E(t, 1943.41, 1944.46)
    trace([p.x - 34, p.y + 25], [p.x + 34, p.y + 25], s, tones[j], 3.4)
    trace([b[j].x - 51, b[j].y + 25], [b[j].x + 51, b[j].y + 25], v, tones[j], 3.4)
  }
  put('order', 950, 420, 60, t, 1938.56, 1941.97, 1 - E(t, 1943.36, 1946.77))
  eq('exp200 greater exp100', 950, 424, 56, t, 1948.18, 1954.41, 1 - E(t, 1962.11, 1965.6))
  under(right1.d[0], t, 1949.31, 1962.49, C)
  for (let i of [2, 4]) {
    const q = right1.d[i]
    under(q, t, 1958.34 + i * 0.28, 1966.68, tones[i / 2])
    const p = right2.d[i]
    under(p, t, 1994.21 + (i - 2) * 0.61, 1998.55, tones[i / 2])
  }
  under(right2.num, t, 1991.23, 1994.84, Y)
  under(left1.d[0], t, 2020.51, 2024.82, C)
  under(left1.d[2], t, 2022.27, 2025.46, Y)
  const xEq = eq('approx one', 848, 779, 54, t, 1968.7, 1971.5, 1 - E(t, 2000.75, 2003.06))
  eq('approx zero', 1475, 779, 54, t, 1997.34, 1999.86, 1 - E(t, 2000.75, 2003.06))
  eq('approx rowb', 1101, 781, 62, t, 2004.41, 2009.12)
}
function sharpening(t) {
  const { u, hl, txt } = view(t)
  const baseline = 714,
    ideal = E(t, 2078.42, 2080.57) - E(t, 2089.02, 2091.64)
  const t0 =
    1 -
    0.99 * E(t, 2042.28, 2048.16) +
    0.99 * E(t, 2090.75, 2091.91) +
    1.35 * E(t, 2091.8, 2095.65) -
    1.35 * E(t, 2125.26, 2129.33)
  const zs = [2, 1, -1],
    ex = zs.map(z => exp((z - 2) / t0)),
    zsum = ex.reduce((a, b) => a + b)
  const ps = ex.map(z => z / zsum)
  const y = 163
  const eq0 = eq(
    'soft left f left xzeroK right slash temps right',
    960,
    y,
    73,
    1,
    -2,
    -1,
    1 - E(ideal, 0, 0.46)
  )
  const rise = E(t, 2041.03, 2043.47),
    d = E(t, 2043.5, 2048.66)
  const q = E(t, 2093.55, 2095.07)
  scope(1 - ideal, () => {
    under(eq0[7], t, 2043.13, 2048.67, Y)
  })
  const positions = [757, 1135, 1513]
  // At the board he points back to the limiting distribution, then to tau.
  // Keep the approximation sign. Positive temperature never gives exact zeros.
  if (t > 2052.51 && t < 2064.12) {
    eq('narrow', 302, 615, 53, t, 2052.51, 2054.75, 1 - E(t, 2062.28, 2064.12))
    eq('approx rowb', 960, 275, 57, t, 2053.23, 2055.77, 1 - E(t, 2062.28, 2064.12))
    under({ x: positions[0], y: 797, w: 102, h: 47 }, t, 2057.41, 2062.62, C)
  }
  under(eq0[7], t, 2068.18, 2074.51, Y)
  trace([556, baseline], [1714, baseline], rise, W, 3.8)
  for (let [j, x] of positions.entries()) {
    const h = 354 * ps[j]
    const k = E(rise, 0.17 * j, 0.66 + 0.17 * j)
    box(x - 98, baseline - h * k, 196, h * k, tones[j], k, 0)
    put('num' + zs[j], x, 797, 56, t, 2040.52 + j * 0.36, 2042.91 + j * 0.36)
  }
  put('tlow', 302, 505, 57, t, 2042.27, 2045.13, 1 - E(t, 2078.42, 2079.71))
  put('tzero', 302, 505, 65, t, 2079.18, 2081.85, E(ideal, 0.39, 1))
  put('maximum', 302, 613, 56, t, 2081.61, 2085.78, E(ideal, 0.39, 1))
  put('thigh', 302, 505, 59, t, 2091.94, 2094.05, 1 - E(t, 2124.97, 2128.67))
  if (ideal > 0) {
    put('order', 960, y, 71, t, 2079.26, 2081.83, E(ideal, 0.49, 1))
  }
  for (let j of [1, 2])
    trace(
      [positions[j] - 89, 742],
      [positions[j] + 89, 742],
      E(t, 2097.54 + j * 0.73, 2098.86 + j * 0.73),
      tones[j],
      4.2,
      1 - E(t, 2109.86, 2112.33)
    )
}
function topK(t) {
  const k = E(t, 2135.42, 2139.65),
    r = E(t, 2141.86, 2145.19)
  const vals = Array.from({ length: 43 }, (_, j) => exp(-0.141 * j))
  const kept = 7,
    sum = a => a.reduce((x, y) => x + y),
    s0 = sum(vals),
    s1 = sum(vals.slice(0, kept))
  const d = mix(s0, s1, r)
  const x0 = 318,
    step = 31
  const n = E(t, 2131.04, 2133.79)
  const center = E(t, 2139.24, 2143.67)
  const left = mix(x0, 577, center),
    spacing = mix(step, 128, center)
  for (let j = 0; j < vals.length; j++) {
    const x = j < kept ? left + j * spacing : x0 + j * step,
      y = 680
    const m = E(n, j * 0.012, 0.48 + j * 0.012)
    const h = (vals[j] / d) * 1764 * m
    const v = j < kept ? 1 : 1 - E(k, (42 - j) / 67, (42 - j) / 67 + 0.44)
    box(
      x - spacing * 0.275,
      y - h * v,
      spacing * 0.55,
      h * v,
      j < kept ? C : L,
      v * (1 - E(t, 2183.28, 2185.96))
    )
  }
  trace([mix(266, 481, center), 687], [mix(1672, 1443, center), 687], n, M, 3.3, 1 - E(t, 2184.73, 2187.79))
  const label = put('vsize', 936, 230, 76, t, 2132.23, 2134.18, 1 - k)
  put('ttok', mix(417, 957, center), 202, 67, t, 2136.31, 2138.65, 1 - E(t, 2185.61, 2188.62))
  trace(
    [left - spacing * 0.5, 748],
    [left + spacing * (kept - 0.5), 748],
    k,
    Y,
    4.3,
    1 - E(t, 2184.73, 2187.79)
  )
  const tail = E(t, 2146.15, 2149.48) - E(t, 2155.14, 2159.23)
  if (tail > 0) {
    let base = 641
    const left = 358,
      right = 1641
    const w = 1157
    const x = 374
    const q = s1 / s0
    trace([x, 818], [x + w * q, 818], 1, C, 16, tail)
    trace([x + w * q + 7, 818], [x + w, 818], 1, L, 16, tail)
  }
}
function draw(t) {
  if (t < 1761.3) intro(t)
  if (t >= 1761.3 && t < 1864.52)
    scope(1 - E(t, 1859.82, 1864.51), () => {
      const v = E(t, 1767.13, 1771.76)
      if (v < 1)
        scope(1 - v, () => {
          const p = row('given prompt prefix', 960, 224, 73)
          p[0].x -= 55
          p[2].x += 61
          render(p)
          const other = row('xk2 sim dots', 960, 624, 73),
            first = row('xk1 sim soft left f left xzeroK right right', 960, 442, 73)
          other[0].x = first[0].x
          other[1].x = first[1].x
          other[2].x = first[1].x + 139
          render(other)
          put('vdots', other[0].x, 767, 57)
        })
      const old = row('xk1 sim soft left f left xzeroK right right', 960, 442, 73)
      const y = 442 - 254 * E(t, 1769.64, 1774.99)
      const dest = row('xk1 sim soft left f left xzeroK right slash temps right', 960, y, 73)
      const p = E(t, 1761.17, 1764.43)
      for (let j = 0; j < 8; j++) move(old[j], dest[j], p)
      item(dest[8], t, 1764.73, 1765.93)
      item(dest[9], t, 1765.97, 1767.33)
      item(dest[10], t, 1767.36, 1768.18)
      under(dest[9], t, 1768.45, 1771.73, Y)
      under(bounds(dest, 4, 7), t, 1780.26, 1786.87, L)
      if (t >= 1776.13 && t < 1805.91) scope(1 - E(t, 1802.32, 1805.89), () => temperature(t))
      if (t >= 1804.49) example(t)
    })
  if (t >= 1860.73 && t < 2042.12) scope(1 - E(t, 2040.99, 2042.12), () => comparisons(t))
  // Keep the original probabilities visible until the bars begin to rise.
  if (t >= 2028.48 && t < 2042.93)
    eq('approx rowa', 1086, 389, 62, t, 2028.48, 2033.68, 1 - E(t, 2041.83, 2042.93))
  if (t >= 2042.08 && t < 2132.39)
    scope(E(t, 2042.08, 2042.98) * (1 - E(t, 2130.58, 2132.38)), () => sharpening(t))
  if (t >= 2131.03 && t < 2188.65) topK(t)
  if (t >= 2185.51) S.loss(t)
}
module.exports = { init, draw }
