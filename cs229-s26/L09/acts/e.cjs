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
  enclose,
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
// The astronomy example is explicitly a toy model. Use the plate drawn by
// the lecturer, with crosses at the measured locations, not star-field noise.
const init = () =>
  load({
    ez: ['z^{(i)}', P, -0.11],
    pr: ['P', W],
    epr: ['P(z^{(i)}=j)', P],
    e60: ['60\\%', C],
    e40: ['40\\%', R],
    emu: ['\\mu', Y],
    ecov: ['\\Sigma', L],
    emj: ['\\mu_j', Y],
    evar: ['\\sigma_j^2', L],
    en: ['\\mathcal N', G],
    sd: ['\\sigma^2 I', L],
    ax: ['x_1', W],
    ay: ['x_2', W],
    neg2: ['-2', M],
    neg4: ['-4', M],
    e2: ['2', M],
    e4: ['4', M],
    ezero: ['0', M],
    e1: ['1', C],
    e22: ['2', R],
    eqq: ['?', W],
    zi1: ['1', Y],
    eu: ['u', W],
    ev: ['v', W]
  })
const ink = '#FFA443',
  blue = '#5FBBFF'
function arc(x, y, r, s, b, k, a = 1, w = 4, rot = 0) {
  scope(a, () => {
    c.beginPath()
    c.ellipse(x, y, r, s, rot, 0, b)
    stroke(k, w)
  })
}
function fill(x, y, w, h, k, a = 1, rot = 0) {
  scope(a, () => {
    c.beginPath()
    c.ellipse(x, y, w, h, rot, 0, tau)
    c.fillStyle = k
    c.fill()
  })
}
function contours(x, y, w, h, rot, k, p = 1, a = 1, n = 5) {
  if (a < 0.001 || p < 0.001) return
  for (let j = n; j >= 1; j--) {
    const z = j / n,
      s = min(1, max(0, 1.25 * p - 0.25 * (1 - z)))
    fill(x, y, w * z, h * z, k, (0.09 + 0.05 * (1 - z)) * s * a, rot)
    arc(x, y, w * z, h * z, tau * s, k, a, 0.93 + 1.89 * z, rot)
  }
}
function open(t) {
  const p = E(t, 1805, 1810.22)
  const q = E(t, 1812.41, 1818.62)
  scope(1 - q, () => {
    for (let i of [-1, 1]) {
      const x = 960 + i * 359,
        y = 414,
        k = i < 0 ? C : R
      center(t, x, y, k, 1786.1, 1787.82, 18)
      contours(x, y, 216, 134, i * 0.44, k, p)
      loop(t, x, y, 189, 183, 1787.21, 1789.84, k, 1 - p)
    }
    label('k-means', 960, 686, 64, W, win(t, 1791.43, 1806.47))
    label('Bayes’ rule', 960, 783, 50, Y, win(t, 1795.94, 1806.37))
    label('Mixture of Gaussians', 960, 726, 65, W, E(t, 1807.51, 1810.91))
  })
}
function light(t, x, y, s, i) {
  // Simplified astronomical silhouettes. Explanatory diagram without texture,
  // glow, decorative stars, or invented counts of incident photons.
  scope(1, () => {
    c.translate(x, y)
    c.scale(s, s)
    if (!i) {
      c.rotate(-0.38)
      for (let j = 3; j >= 1; j--) arc(0, 0, 34 + 42 * j, 12 + 15 * j, tau, [0, '#E87545', Y, ink][j], 1, 8)
      disk(0, 0, 69, K)
      arc(0, 0, 65, 65, tau, Y, 1, 5.5)
      c.beginPath()
      c.ellipse(0, 0, 143, 31, 0, 0, PI)
      stroke(W, 8)
      c.beginPath()
      c.ellipse(0, 0, 101, 18, 0, 0, PI)
      stroke(ink, 5.4)
      for (let d of [-1, 1]) {
        let v = E(t, 1834.57, 1836.54)
        line(0, d * 73, 0, d * (74 + 60 * v), C, 5.8, v)
      }
    } else {
      disk(0, 0, 84, '#FFC053')
      disk(-12, -14, 65, '#FFDA6B')
      fill(-27, -39, 33, 16, '#FFF4A7', 1, -0.52)
      for (let j = 0; j < 16; j++) {
        let a = (tau * j) / 16,
          v = j % 2 ? 133 : 150
        line(102 * cos(a), 102 * sin(a), v * cos(a), v * sin(a), Y, j % 2 ? 4.3 : 6.3)
      }
    }
  })
}
function sources(t) {
  const p = E(t, 1825.74, 1832.42),
    fade = 1 - E(t, 1846.47, 1849.91)
  scope(win(t, 1814, 1849.91, 2.84), () => {
    for (let j = 0; j < 2; j++) {
      const x = mix(j ? 1290 : 612, j ? 1658 : 1259, p),
        y = mix(414, 389, p),
        s = mix(1.26, 0.92, p)
      light(t, x, y, s, j)
      label(j ? 'star' : 'quasar', x, y + 205 * s, 53, W, E(t, j ? 1835.51 : 1834.15, j ? 1836.77 : 1835.73))
    }
  })
  scope(win(t, 1839.62, 1849.62, 1.28), () => {
    const a = E(t, 1841.55, 1845.23)
    for (let j = 0; j < 2; j++) {
      const x = j ? 1658 : 1259,
        u = j ? 741 : 676,
        y = 539,
        v = j ? 686 : 514
      const path = [
        [x, y + 97],
        [x - 97, y + 190],
        [u + 340, v + 19],
        [u, v]
      ]
      curve(path, j ? Y : C, 4, fade, a)
      if (a > 0.04) tip(path, j ? Y : C, 16, fade, a)
    }
    label('photons', 1342, 783, 47, W, E(t, 1843.58, 1845.16))
  })
}
const points = [
  [392, 286, 1850.09],
  [392, 309, 1850.73],
  [390, 332, 1851.6],
  [397, 342, 1852.08],
  [411, 351, 1852.38],
  [397, 374, 1852.71],
  [396, 401, 1854.49],
  [401, 416, 1855.12],
  [436, 416, 1855.89],
  [463, 414, 1856.25],
  [490, 412, 1856.51],
  [520, 410, 1857.08],
  [530, 406, 1857.32],
  [562, 209, 1858.62],
  [576, 203, 1858.91],
  [591, 207, 1859.13],
  [605, 212, 1859.35],
  [563, 222, 1859.49],
  [578, 221, 1859.62],
  [591, 224, 1859.84],
  [603, 234, 1860.05],
  [558, 238, 1860.23],
  [575, 237, 1860.41],
  [583, 235, 1860.66],
  [415, 397, 1868.04],
  [443, 396, 1868.57]
]
function sky(t) {
  const widen = E(t, 1845.09, 1850.18) - E(t, 1920.44, 1925.41),
    p = E(t, 2022.66, 2028.19)
  const x = mix(548, 850, widen) - 62 * p,
    y = 755,
    s = 2.31 + 0.12 * widen
  const X = u => x + (u - 360) * s,
    Y = v => y + (v - 455) * s
  let v = E(t, 1829.63, 1831.37),
    u = E(t, 1833.17, 1835.58)
  line(x, Y(200), x, Y(mix(200, 464, v)), M, 4, v)
  line(X(226), y, X(mix(226, 620, u)), y, M, 4, u)
  if (t < 1849) return
  scope(win(t, 1907.72, 1918.64, 0.45), () => {
    const m = E(t, 1907.79, 1909.46),
      n = E(t, 1909.33, 1910.62)
    if (m > 0.05) arrow(X(226), y, X(mix(226, 620, m)), y, R, 5, 1, 17)
    if (n > 0.05) arrow(x, y, x, Y(mix(455, 200, n)), R, 5, 1, 17)
  })
  put('x', X(637), y, 57, t, 1909.29, 1910.06)
  put('y', x, Y(183), 57, t, 1909.93, 1910.81)
  const centers = [
    [398, 347, 20, 86, -0.087, C],
    [461, 407, 83, 23, -0.05, R],
    [582, 221, 44, 40, -0.13, G]
  ]
  const r = E(t, 2000.41, 2003.71) - E(t, 2004.91, 2008.15)
  for (let j = 0; j < 3; j++) {
    let [a, b, w, h, angle, k] = centers[j]
    let X0 = X(a),
      Y0 = Y(b)
    let start = [1952.71, 1954.08, 1950.69][j]
    if (j === 2) loop(t, X0, Y0, w * s, h * s, 1879.79, 1881.69, R, win(t, 1879.7, 1889.98))
    if (!j) loop(t, X0, Y0, w * s, h * s, 1892.03, 1893.81, R, win(t, 1892.01, 1901.63), angle)
    loop(t, X0, Y0, w * s, h * s, start, start + 1.08, k, win(t, start - 0.02, 1968.75), angle)
    const e = E(t, [1995.8, 1999.4, 1998.55][j], [1997.23, 2000.58, 1999.73][j])
    const phi = angle + (j === 0 ? -0.43 : j === 1 ? 0.39 : 0) * r
    contours(X0, Y0, w * s, h * s, phi, k, e, 1, 4)
    if (e > 0.8) center(t, X0, Y0, k, 2006.92 + j * 0.33, 2007.77 + j * 0.33, 9)
  }
  for (let [j, [a, b, start]] of points.entries()) {
    cross(
      t,
      X(a),
      Y(b),
      j > 12 && j < 24 ? 10.4 : 13.7,
      W,
      start,
      start + (j > 12 && j < 24 ? 0.19 : 0.36),
      0.783
    )
  }
  label('given', X(402), Y(184), 48, W, win(t, 1866.54, 1875.61))
  mark({ x: X(392), y: Y(286), w: 38, h: 38 }, t, 1861.47, 1866.2, Y)
  let pos = { x: X(401), y: Y(407), w: 66, h: 62 }
  for (let [a, b] of [
    [1937.36, 1944.26],
    [1956.06, 1961.72],
    [2010.17, 2018.33]
  ])
    mark(pos, t, a, b, Y)
}
function split(t, x, y, w, a) {
  const p = E(t, a, a + 1.72),
    l = x - w / 2
  line(l, y, l + w * 0.6 * p, y, C, 21, p)
  line(l + w * 0.6 + 9, y, l + w * 0.6 + 9 + (w * 0.4 - 9) * p, y, R, 21, p)
  put('e60', x - w * 0.2, y + 78, 56, t, a + 0.28, a + 1.12)
  put('e40', x + w * 0.3, y + 78, 56, t, a + 1.09, a + 1.88)
}
function prob(t) {
  const x = 1470,
    y = 363
  const q = E(t, 1979.71, 1984.32)
  const v = eq(
    'pr left ez eq j right',
    x,
    mix(y, 571, q),
    73,
    t,
    1928.19,
    1931.76,
    1 - E(t, 2017.72, 2023.47)
  )
  under(bounds(v), t, 1930.39, 1933.62, R)
  under(bounds(v, 2, 4), t, 1974.83, 1979.26, P)
  scope(win(t, 1925.17, 1978.65), () => {
    label('source', x - 38, 227, 55, W, E(t, 1925.75, 1927.21))
    put('j', x + 60, 227, 62, t, 1930.06, 1931.77)
    put('xi', x, 118, 62, t, 1925.82, 1927.84)
  })
  scope(win(t, 1933.31, 1939.84), () => {
    label('hard assignment', x, 565, 51, W)
    line(x - 196, 637, x + 196, 637, C, 18)
  })
  scope(win(t, 1940.04, 1948.67), () => split(t, x, 554, 459, 1940.85))
  scope(win(t, 1959.18, 1970.17), () => split(t, x, 554, 459, 1959.57))
  scope(win(t, 1984.16, 1995.94), () => {
    label('hard', x, 190, 48, W)
    line(x - 208, 278, x + 208, 278, C, 17)
    label('soft', x, 422, 48, W, E(t, 1988.27, 1989.53))
    put('ci', x, 93, 67, t, 1984.78, 1986.14)
    split(t, x, 702, 416, 1988.76)
  })
  scope(win(t, 2006.51, 2017.19), () => {
    put('emj', x, 249, 83, t, 2007.33, 2008.88)
    label('mean', x, 364, 53, Y, E(t, 2008.58, 2010.08))
  })
  scope(win(t, 2025.47, 2044.94), () => {
    put('k', x, 395, 101, t, 2028.5, 2029.85)
    label('sources', x, 510, 62, W, E(t, 2028.64, 2030.17))
    under({ x, y: 395, w: 61, h: 81 }, t, 2031.59, 2039.88, Y)
  })
}
function shape(t) {
  const q = E(t, 2047.37, 2050.35)
  const aft = E(t, 2061.1, 2065.53)
  const turn = E(t, 2097.11, 2099.71),
    scale = E(t, 2099.29, 2101.95)
  const inc = E(t, 2110.89, 2113.64)
  const p = E(t, 2101.47, 2103.44)
  const x = mix(508, 775, q) - 267 * aft + 113 * p - 235 * inc
  const x2 = 1403 + 72 * p + 70 * inc
  const a = 1 - E(t, 2047.41, 2049.63) + E(t, 2062.42, 2065.81)
  const angle = -0.742 + turn * 1.01
  const y = 383 + 53 * p
  const w = 229 + 56 * q - 126 * scale - 84 * inc,
    h = 66 + 45 * scale - 30 * inc
  scope(1 - inc, () => {
    const rot = E(t, 2042.77, 2044.33)
    contours(x, y, w, h, angle, C, rot)
    contours(x2, 380, 162 + 87 * scale, 162 - 56 * scale, -0.84 * turn, R, E(t, 2045.16, 2046.55), a)
    center(t, x, y, Y, 2051.68, 2052.53, 13)
    center(t, x2, 380, Y, 2064.66, 2065.38, 13, a)
    scope(win(t, 2050.91, 2061.52), () => {
      put('emu', x + 76, y + 61, 57, t, 2051.89, 2052.95)
      put('ecov', x + 293, y - 146, 64, t, 2054.07, 2055.33)
      const tr = E(t, 2053.33, 2054.63)
      line(x, y, x + 186 * tr, y - 165 * tr, L, 4.8, tr)
      line(x, y, x - 41 * tr, y - 44 * tr, L, 4.8, tr)
    })
    scope(win(t, 2055.75, 2062.03), () =>
      eq('en left emj comma evar right', 1321, 627, 70, t, 2055.8, 2058.61)
    )
    scope(win(t, 2061.11, 2095.2), () => {
      for (let j = 0; j < 2; j++) {
        const cx = j ? x2 : x,
          nu = j ? 2071.06 : 2067.18
        label('photons', cx + 44, 716, 47, W, E(t, 2063.25, 2065.22))
        put('eqq', cx - 101, 712, 58, t, 2064.16, 2065.04)
      }
      // No per-source counts were given. Keep the observed data unassigned.
      under({ x: x - 20, y: 714, w: 218, h: 44 }, t, 2067.46, 2071.53, C)
      under({ x: x2 - 20, y: 714, w: 218, h: 44 }, t, 2071.64, 2075.44, R)
    })
    scope(win(t, 2101.42, 2109.54), () => {
      const list = row('en left emj comma evar right', 960, 717, 72)
      list.forEach((v, i) => (v.x += [-27, -27, -13, 0, 13, 27][i]))
      render(list, t, 2101.5, 2103.56)
      enclose(list[2], t, 2102.5, 2105.69, R, 7, 14, 24)
      enclose(list[4], t, 2103.88, 2106.18, R, 7, 14, 24)
    })
  })
}
function figure(t, frameOnly = false) {
  const p = E(t, 2111.93, 2113.73)
  const q = E(t, 2143.46, 2146.81)
  const gap = 585,
    baseY = mix(451, 353, q)
  scope(p, () => {
    for (let j = 0; j < 3; j++) {
      const x = 960 + (j - 1) * gap,
        y = baseY
      const b = win(t, 2118.42 + j * 1.18, 2120.17 + j * 1.37, 0.55)
      const scale = 1 + 0.04 * b
      const f = E(t, 2113.81 + j * 0.55, 2116.06 + j * 0.65)
      const rotate = E(t, 2120.41, 2122.41)
      const r = 40 * scale
      label(['Spherical', 'Diagonal', 'Full'][j], x, y - 238, 52, j === 0 ? C : j === 1 ? R : G)
      for (let dx of [-1, 1]) {
        line(x - 4 * r, y + dx * 4 * r, x + 4 * r, y + dx * 4 * r, M, 2.7)
        line(x + dx * 4 * r, y - 4 * r, x + dx * 4 * r, y + 4 * r, M, 2.7)
      }
      for (let k = -4; k <= 4; k += 2) {
        const a = ['neg4', 'neg2', 'ezero', 'e2', 'e4'][k / 2 + 2]
        line(x + r * k, y + 4 * r, x + r * k, y + 4 * r + 9, M, 2.25)
        line(x - 4 * r - 9, y + r * k, x - 4 * r, y + r * k, M, 2.25)
        put(a, x + r * k, y + 4 * r + 35, 32)
        put(a, x - 4 * r - 43, y - r * k, 32)
      }
      put('ax', x, y + 4 * r + 83, 42)
      put('ay', x - 4 * r - 96, y, 42)
      if (frameOnly) continue
      const w = [1.94, 2.73, 3.26][j] * r,
        h = [1.94, 1.37, 0.78][j] * r
      contours(x, y, w, h, j === 2 ? -0.589 * rotate : 0, [C, R, G][j], f, 1, 6)
      cross(t, x, y, 9, Y, 2115.27, 2115.71, 0)
    }
    scope(win(t, 2144, 2173.51), () => {
      eq('k eq eqq', 960, 757, 81, t, 2144.71, 2146.94)
    })
  })
}
function draw(t) {
  if (t < 1819) open(t)
  if (t >= 1814 && t < 1850) sources(t)
  if (t > 1829 && t < 2044.71) scope(1 - E(t, 2040.13, 2043.17), () => sky(t))
  if (t > 1924 && t < 2045) prob(t)
  if (t >= 2042.61 && t < 2115) shape(t)
  if (t >= 2111.88) figure(t)
}
module.exports = { init, draw, figure }
