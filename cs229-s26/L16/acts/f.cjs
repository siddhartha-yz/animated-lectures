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
const { H, tuple, returnRow, discounted } = require('./e.cjs')
const F = {
  ...H,
  sj: ['s_{t+j}', C, 0.124],
  ma: ['\\max', W, 0.05],
  astar: ['a_t^{*}', Y],
  pist: ['\\pi(s_t)', Y],
  pit: ['\\pi(a\\mid s)', Y],
  pit1: ['\\pi(1\\mid s)', Y],
  pit2: ['\\pi(2\\mid s)', Y],
  two: ['2', W],
  val2: ['2.0', G],
  q1: ['0.9', Y],
  q2: ['0.1', L],
  A1: ['1', Y],
  A2: ['2', L],
  twoCol: ['a', L, 0.09],
  x2: ['a_2', L, 0.12]
}
async function init() {
  await load(F)
}
function maximize(t) {
  const k = E(t, 1931.82, 1935.46),
    b = E(t, 1945.64, 1950.59)
  scope(1 - k, () => render(tuple(960, 234, 87)))
  note('maximize', 960 - 287 * E(t, 1925.48, 1928.16), 518 - 157 * k - 215 * b, 75, W, t, 1924.62, 1928.27)
  note('expected payoff', 1117, 518 - 157 * k - 215 * b, 75, G, t, 1928.24, 1932.68)
  if (k > 0)
    scope(k, () => {
      const p = returnRow(t, 960, 665 - 68 * k - 298 * b, 81)
      under(bounds(p), t, 1935.32, 1937.65, G)
    })
}
function chain(t) {
  const a = E(t, 1961.82, 1965.18),
    b = E(t, 1974.11, 1977.52)
  const q = E(t, 1999.54, 2000.79),
    v = E(t, 2018.49, 2022.84)
  const y = 420 - v * 143
  const x = 895
  const p = E(t, 1970.84, 1973.06),
    k = win(t, 1979.92, 1986.06)
  const active = 1 - E(t, 1984.38, 1986.35)
  function next(m, u, fr, to, act, pa) {
    const d = fr === x ? 102 : 99
    bezier(fr + d, y, to - d, y, m, Y)
    if (act) put(act, (fr + to) / 2, y - 105, 80, t, u, u + 1.12)
    if (pa) put(pa, (fr + to) / 2, y + 107, 69, t, u + 1.07, u + 2.51)
  }
  put('s1', x, y, 103, t, 1961.59, 1962.95, 1 - q)
  put('st', x, y, 103, t, 2000.73, 2002.35)
  scope(active, () => {
    put('s0', x - 551, y, 94, t, 1964.12, 1965.54)
    next(E(t, 1964.62, 1966.89), 1965.12, x - 551, x, 'a0', null)
    if (p > 0) {
      const X = x - 282
      line(X - 51, y - 89, X - 51 + 101 * p, y - 89 + 178 * p, R, 6, win(t, 1971.45, 1975.17))
    }
  })
  if (t < 2003.26)
    scope(1 - q, () => {
      next(E(t, 1965.36, 1967.64), 1964.4, x, x + 557, 'a1', 'P1')
      put('s2', x + 557, y, 95, t, 1968.23, 1969.71)
      under({ x, y, w: 106, h: 82 }, t, 1969.9, 1976.75, C)
      under({ x: x + 278, y: y - 105, w: 95, h: 78 }, t, 1976.83, 1982.58, Y)
      under({ x: x + 557, y, w: 106, h: 82 }, t, 1978.69, 1981.68, C)
      under({ x, y, w: 106, h: 82 }, t, 1979.74, 1982.58, C)
    })
  if (t > 1998.15) {
    const h = E(t, 2010.38, 2012.92),
      u = E(t, 2005.28, 2007.51)
    const X = x - 201 * h
    if (h > 0) {
      put('dots', 1512, y, 61, t, 2010.43, 2011.49)
      put('sj', 1671, y, 89, t, 2011.34, 2012.66)
    }
    next(u, 2003.94, x, x + 421, 'at', 'PST')
    put('sn', x + 421, y, 85, t, 2005.57, 2007.39)
    if (t < 2018.9) {
      put('dots', 437, y, 77, t, 2002.92, 2004.55, 1 - E(t, 2014.21, 2017.17))
      bezier(576, y, 777, y, E(t, 2003.8, 2005.41), M, 0, 1 - E(t, 2014.21, 2017.17))
      under({ x: 1318, y, w: 872, h: 262 }, t, 2012.37, 2016.42, C)
    }
  }
}
function memory(t) {
  const { span } = view(t)
  const b = E(t, 1957.13, 1961.46),
    v = E(t, 2018.49, 2022.84)
  scope(1 - v, () => hand('Markov property', 960, 645 + 79 * b, 82, C, t, 1950.9, 1957.94))
  if (t > 1961.4) scope(1 - E(t, 2033.35, 2037.01), () => chain(t))
  const y = 645 - 190 * E(t, 2033.28, 2037.48) - 270 * E(t, 2049.32, 2052.84)
  const p = E(t, 2022.12, 2025.21)
  note('optimal action', 960 - 227 * p, y, 77, Y, t, 2020.44, 2025.18)
  note('at', 1071, y, 71, W, t, 2025.13, 2025.97)
  put('t', 1150, y, 77, t, 2025.79, 2027.03)
  if (t >= 2027) {
    const u = E(t, 2027.03, 2031.76)
    // Draw a dependency arrow toward the optimal action.
    const x = 1366
    bezier(1549, y, 1241, y, u, C)
    put('st', 1658, y, 103, t, 2030.81, 2032.48)
    under({ x: 1658, y, w: 102, h: 95 }, t, 2033.12, 2036.73, C)
    if (t >= 2037.85) {
      const m = win(t, 2037.95, 2048.4, 1.67)
      scope(m, () => {
        const L = [
          [1749, y - 194],
          [1849, y - 143],
          [1827, y - 48],
          [1745, y - 28]
        ]
        const S = [
          [1759, y + 202],
          [1820, y + 158],
          [1838, y + 69],
          [1744, y + 38]
        ]
        for (let p of [L, S]) {
          curve(p, M, 3.9, 1, m)
          tip(p, M, 14, 1, m)
        }
      })
    }
  }
}
const deterministic = 'at eq pi left st right'
const stochastic = 'pi left a bar s right'
function mapping(t) {
  const v = E(t, 2059.46, 2063.46),
    b = E(t, 2079.58, 2083.01)
  scope(1 - b, () => {
    hand('policy', 960 - 377 * v, 481 - 136 * v, 92, Y, t, 2053.37, 2056.27)
    const p = eq('st to at', 1173, 345, 107, t, 2064.73, 2069.63)
    const q = eq('S to A', 1173, 584, 103, t, 2073.77, 2079.11)
  })
  if (t >= 2080.04) {
    const x = E(t, 2096.06, 2100.19),
      m = E(t, 2108.25, 2112.33)
    const p = eq(deterministic, 960, 449 + 143 * x - 340 * m, 129 - 16 * x, t, 2080.56, 2086.32)
    under(p[2], t, 2086.64, 2089.48, Y)
    under(p[0], t, 2093.37, 2095.57, Y)
    under(p[4], t, 2105.42, 2108.24, C)
    scope(x * (1 - m), () => {
      const l = eq('ma ' + discounted, 960, 237, 72, t, 2097.75, 2101.33)
      under(bounds(l), t, 2098.81, 2101.49, G)
    })
  }
}
function walk(t) {
  const m = E(t, 2111.84, 2114.46),
    q = E(t, 2137.61, 2141.97),
    b = E(t, 2151.27, 2154.47)
  if (m > 0)
    scope(m, () => {
      const y = 531 + 76 * q
      const pos = tape(960, y, 1660, 20, 1, 1)
      const p = pos(7)
      const z = win(t, 2111.94, 2116.17, 0.95)
      if (z > 0) {
        const arc = [
          [pos(2), y + 158],
          [pos(2), y + 324],
          [pos(9), y + 324],
          [pos(9), y + 158]
        ]
        curve(arc, L, 5, z, 1)
        tip(arc, L, 16, z, 1)
      }
      const f = E(t, 2145.52, 2148.33) - E(t, 2154.14, 2156.68)
      for (let i = 1; i <= 20; i++) {
        if (i === 9) continue
        const s = i < 9 ? 1 : -1
        const x = pos(i)
        const k =
          s > 0
            ? E(t, 2119.86 + i * 0.09, 2120.54 + i * 0.09)
            : E(t, 2121.78 + (i - 10) * 0.1, 2122.68 + (i - 10) * 0.1)
        const l = y - (i === 7 ? 112 : 0) * f
        if (k > 0) arrow(x - 25 * s, l, x + s * (k * 49 - 25), l, Y, 5.4, k, 13)
      }
      bot(p, y + 60, 0.34, { lift: 0.11, look: 1, blink: pulse(t, 2148.13, 0.21), alpha: f })
    })
}
function policy(t) {
  const a = E(t, 2188.23, 2192.68)
  const x = 960 - 458 * a,
    y = 252 + 98 * a
  eq(deterministic, x, y, 113 - 17 * a)
  note('deterministic policy', x, 392 + 118 * a, 62, Y, t, 2138.48, 2144.92)
  if (t < 2192.55) scope(1 - E(t, 2186.44, 2189.87), () => walk(t))
  if (t > 2187) {
    note('randomized policy', x + 916, 510, 62, L, t, 2193.12, 2198.55)
    // At 36:44 the lecturer first writes s | a, then erases only the
    // arguments. Leave the π and open parenthesis in place as on the board.
    const p = row(stochastic, 1418, 350, 96)
    item(p[0], t, 2202.27, 2202.92)
    item(p[1], t, 2202.89, 2203.15)
    if (t < 2206.2) {
      const q = row('pi left s bar a right', 1418, 350, 96)
      const u = E(t, 2205.37, 2206.19)
      c.save()
      c.beginPath()
      c.rect(q[2].x - 72, 237, (q[4].x - q[2].x + 144) * (1 - u), 226)
      c.clip()
      item(q[2], t, 2203.17, 2203.67)
      item(q[3], t, 2203.68, 2204.05)
      item(q[4], t, 2204.07, 2204.63)
      c.restore()
    }
    item(p[2], t, 2206.66, 2207.14)
    item(p[3], t, 2207.14, 2207.42)
    item(p[4], t, 2207.43, 2208.04)
    item(p[5], t, 2208.02, 2208.38)
    under(p[4], t, 2208.69, 2211.26, C)
    under(p[2], t, 2211.24, 2214.64, Y)
    under(bounds(p), t, 2224.94, 2231.78, L)
  }
}
function choice(t) {
  const v = E(t, 2243.59, 2247.18),
    y = 350 - 125 * v,
    x = 1418 - 458 * v
  const h = E(t, 2290.56, 2294.54),
    k = E(t, 2315.79, 2319.46)
  eq(stochastic, x, y, 96 - 5 * v)
  if (v < 1)
    scope(1 - v, () => {
      eq(deterministic, 502, 350, 96)
      note('deterministic policy', 502, 510, 62, Y, t, 2138.48, 2144.92)
      note('randomized policy', 1418, 510, 62, L, t, 2193.12, 2198.55)
    })
  if (!v) return
  const Q = E(t, 2247.59, 2249.81),
    W0 = E(t, 2249.81, 2252.57)
  const P =
    0.9 +
    0.1 * win(t, 2272.41, 2275.15, 0.94) -
    0.9 * win(t, 2275.29, 2278.54, 1.15) -
    0.9 * win(t, 2307.41, 2313.83, 1.73)
  const L0 = 630 - 155 * h * (1 - k)
  const A = W0 * Q
  const palette = [Y, L]
  for (let j = 0; j < 2; j++) {
    const a = j === 0 ? Q : W0
    const X = L0 + j * 637
    if (!a) continue
    const z = j === 0 ? 'a eq A1' : 'twoCol eq A2'
    const c = palette[j]
    const p = eq(z, X, 431, 83, t, j ? 2249.81 : 2247.46, j ? 2251.37 : 2248.67)
    const f = E(t, 2261.89, 2264.54)
    if (f < 1)
      scope(1 - f, () =>
        put(j ? 'q2' : 'q1', X, 624 - 76 * f, 77, t, j ? 2251.42 : 2248.67, j ? 2252.56 : 2249.59)
      )
    const val = E(t, 2293.75 + 4.1 * j, 2296.15 + 4.22 * j)
    if (val > 0)
      scope(val * (1 - k), () => {
        const target = X + 228
        put(j ? 'val2' : 'val', target, 431, 83, t, 2293.71 + 4 * j, 2296.17 + 4 * j)
        under({ x: target, y: 431, w: 131, h: 65 }, t, 2302.33, 2307.58, G)
      })
  }
  if (t >= 2259.93)
    scope(E(t, 2259.95, 2262.75) * (1 - k), () => {
      const a = 399,
        b = 1521,
        m = mix(a, b, 1 - P),
        y = 687
      line(a, y, b, y, M, 3)
      disk(a, y, 12, Y)
      disk(b, y, 12, L)
      disk(m, y, 17, K)
      disk(m, y, 11, W)
      for (let i of [a, b]) line(i, y - 20, i, y + 20, i === a ? Y : L, 5)
      scope(E(t, 2294.32, 2296.61), () => put('val', a, y + 75, 66))
      scope(E(t, 2298.68, 2300.99), () => put('val2', b, y + 75, 66))
      scope(win(t, 2265.46, 2271.05), () => {
        disk(a, y, 15, Y)
        disk(b, y, 15, L)
      })
      under({ x: m, y, w: 38, h: 29 }, t, 2285.66, 2289.17, W)
    })
}
function updates(t) {
  const u = E(t, 2346.49, 2350.86)
  const a = E(t, 2315.79, 2319.46)
  if (a <= 0) return
  const b = E(t, 2349.01, 2353.97)
  const p = 0.5 - 0.1 * E(t, 2356.57, 2358.76) - 0.1 * E(t, 2359.14, 2360.47)
  scope(a, () => {
    const x = 633,
      y = 680,
      w = 640
    if (u < 1)
      scope(1 - u, () => {
        const g = E(t, 2332.22, 2336.86)
        const i = E(t, 2337.85, 2340.45)
        const flip = E(t, 2341.36, 2342.52)
        if (g > 0) {
          line(x - 214, y, x + 204, y, Y, 6, g)
          line(x + w - 215, y, x + w + 205, y, L, 6, g)
          const h = x + (flip > 0.5 ? w : 0)
          disk(h, y, 20, W, i * (1 - E(t, 2346.08, 2347.42)))
        }
        bezier(x + 227, y - 16, x + w - 239, y - 16, E(t, 2340.96, 2342.67), C, 121, 1 - E(t, 2346, 2347.42))
      })
    if (u > 0)
      scope(u, () => {
        const x = 404,
          w = 1109
        const X = x + p * w
        line(x, y, X, y, Y, 23)
        line(X, y, x + w, y, L, 23)
        disk(X, y, 19, K)
        disk(X, y, 13, W)
        label(Math.round(p * 100) + '%', x + (p * w) / 2, y + 88, 62, Y, b)
        label(Math.round((1 - p) * 100) + '%', X + ((1 - p) * w) / 2, y + 88, 62, L, b)
      })
  })
}
function draw(t) {
  if (t < 1957.06) scope(1 - E(t, 1952.59, 1957.06), () => maximize(t))
  if (t > 1945.9 && t < 2057.27) scope(1 - E(t, 2054.11, 2057.27), () => memory(t))
  if (t >= 2053 && t < 2112.34) mapping(t)
  if (t >= 2111.74 && t < 2112.34) walk(t)
  if (t >= 2112.34 && t < 2239.51) policy(t)
  if (t >= 2239.51) choice(t)
  if (t >= 2315.72) updates(t)
}
module.exports = { F, init, draw, deterministic, stochastic, choice, updates }
