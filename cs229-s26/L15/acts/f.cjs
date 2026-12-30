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
  quad,
  hues,
  expert,
  vector,
  net,
  pool,
  align,
  amount
} = require('./moe.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math

const { question, init: prior } = require('./e.cjs')
async function init() {
  await prior()
  await load({ twod: [T`2d`, Y], fourx: [T`4\times`, O], e2: [T`2\times`, L], wei: ['W', Y] })
}
function sketch(t) {
  const fade = E(t, 2004.88, 2009.25)
  const x = 960,
    u = E(t, 1970.97, 1976.84)
  const y = 702
  for (let i = 0; i < 2; i++) {
    const a = 1979.86 + i * 19.8
    const b = y - 551 * i
    const v = E(t, a, a + 2.96)
    quad(x, b, 1160, 111, v, P)
    note('Attention', x, b, 62, P, t, a + 0.63, a + 2.82)
  }
  for (let j = 0; j < 3; j++) {
    const X = 496 + j * 464
    const k = 1983.46 + j * 1.97
    const v = E(t, k, k + 1.86)
    follow(t, [X, 631], [X, 520], k, k + 0.81, L)
    quad(X, 435, 266, 140, v, M)
    put('mlp', X, 435, 71, t, k + 0.48, k + 1.89)
    follow(t, [X, 351], [X, 221], 1998.88 + 0.57 * j, 2000.38 + 0.68 * j, B)
    if (j === 2) put('dots', X - 227, 435, 58, t, 1988.25, 1989.16)
    const p = win(t, 1996.1 + j * 0.44, 1999.87, 0.81)
    if (p) scope(p, () => quad(X, 435, 266, 140, p, C))
  }
  const eqA = win(t, 1988.86, 1996.95, 1.03)
  eq('mlp eq ffn', 960, 193, 75, t, 1989.47, 1991.41, eqA)
  follow(t, [960, 83], [960, 45], 2002.29, 2003.54, W)
}
function wide(t) {
  const z = E(t, 2014.3, 2018.39)
  const lift = win(t, 2012.01, 2019.87, 2.34)
  if (t <= 2018.4)
    scope(1 - z, () =>
      align(lift, -1, () => {
        net(960, 434, 3.35, 1, Y)
        put('mlp', 960, 755, 81)
      })
    )
  const x = 960 - 425 * E(t, 2021.43, 2026.65),
    y = 413
  if (z <= 0) return
  align(lift, 1, () =>
    scope(z, () => {
      const d = E(t, 2019.22, 2024.45) * (1 - E(t, 2030.48, 2033.17)) + E(t, 2034.82, 2036.91)
      const n = 9,
        w = 34.1
      const n2 = 1 + d
      for (let i = 0; i < 2 * n; i++)
        for (let j = 0; j < 2 * n; j++) {
          const f = max(i, j) < n ? 1 : E(d, (max(i, j) - n) / n, (max(i, j) - n + 1) / n)
          if (!f) continue
          const a = x + w * (j + 0.5 - (n * n2) / 2),
            b = y + w * (i + 0.5 - (n * n2) / 2)
          box(a - 13 * f, b - 13 * f, 26 * f, 26 * f, Y, 0.81 + 0.19 * sin(1.44 * i + j))
        }
      const A = 1 - E(d, 0.32, 0.58),
        B = E(d, 0.58, 0.86)
      put('dd', x, y + 172 * n2 + 46, 62, t, 2032.42, 2033.66, A)
      put('dd', x - 172 * n2 - 36, y, 62, t, 2032.84, 2034.18, A)
      put('twod', x, y + 172 * n2 + 46, 62, t, 2034.31, 2035.79, B)
      put('twod', x - 172 * n2 - 36, y, 62, t, 2034.43, 2035.89, B)
      const q = win(t, 2035.53, 2042.15, 1.18)
      if (q)
        for (let i of [-1, 1])
          for (let j of [-1, 1]) {
            quad(x + 153.45 * i, y + 153.45 * j, 302, 302, q, O)
          }
    })
  )
  note('Compute', 1336, 277, 62, O, t, 2027.13, 2030.91)
  const p = E(t, 2030.72, 2032.35)
  note('Memory', 1336, 564, 56, L, t, 2030.97, 2032.38, 1 - E(t, 2036, 2038))
  const rise = E(t, 2037.39, 2039.31)
  vector(1336 - 112 * rise, 561, 218, 42, L, E(t, 2036.77, 2038.25), 9)
  vector(1449, 561, 218, 42, L, E(rise, 0.69, 1), 9)
  put('fourx', 1336, 394, 79, t, 2036.48, 2037.65)
  put('e2', 1336, 683, 79, t, 2038.32, 2039.76)
}
// Keep the lecturer's 2x in the spoken column of the subtitles. A doubled
// vector takes twice the space; scaling both matrix dimensions quadruples cells.
function dense(t) {
  const x = 960 - 420 * E(t, 2070.01, 2075.93),
    y = 425
  const p = E(t, 2051.63, 2057.44)
  const w = 411,
    s = E(t, 2061.92, 2064.2)
  vector(x, 723, 393, 48, L, p)
  put('input', x, 802, 78, t, 2056.73, 2058.97)
  follow(t, [x, 680], [x, 609], 2058.87, 2059.64, L)
  const U = E(t, 2059.63, 2061.84)
  for (let j = 0; j < 11; j++) vector(x, y + (j - 5) * 28, 374, 23, Y, E(U, j * 0.046, j * 0.046 + 0.53))
  put('dd', x + 242, y, 68, t, 2061.26, 2062.23)
  put('dd', x - 63, 201, 68, t, 2061.51, 2062.64)
  follow(t, [x, 257], [x, 135], 2062.61, 2063.59, B)
  vector(x, 95, 393, 48, B, s)
  put('outm', x + 253, 95, 74, t, 2065.75, 2066.58)
}
function routing(t) {
  const x = 1396 - 436 * E(t, 2097.71, 2104.42)
  const s = 0.76 + 0.24 * E(t, 2097.71, 2104.42)
  const spread = E(t, 2098.53, 2105.81)
  const erase = E(t, 2116.49, 2119.18)
  const q = E(t, 2126.09, 2132.37)
  const center = 422 - 27 * erase,
    In = 696 + 87 * erase
  const X = i => x + [-575, -218, 195, 575][i] * s * (0.77 + 0.23 * spread)
  const both = 1 - E(t, 2115.66, 2118.41)
  const selected = [0, 2]
  for (let i = 0; i < 4; i++) {
    const key = [0, 1, 'i', 'k'][i]
    const u = E(t, 2126.88, 2131.83)
    const f = i === 2 ? u : 1
    const node = [2081.25, 2083.1, 2128.73, 2086.27][i]
    const rgba = i === 2 ? G : hues[i]
    const selected = i === 0 || i === 2
    const weight = selected ? 1 : 1 - 0.49 * E(t, 2133.37, 2136.47)
    if (i === 2) put('dots', X(2), center, 62 * s, t, 2084.94, 2085.94, 1 - E(t, 2125.46, 2128.31))
    if (i === 2) expert(t, X(i), center, 'i', s, node, node + 1.84, 1, G)
    else expert(t, X(i), center, key, s, node, node + 1.94, weight)
    const upperA = (1 - erase) * E(t, 2096.49 + i * 0.5, 2098 + i * 0.53)
    const lowerA = (1 - erase) * E(t, 2088.08 + i * 0.47, 2089.16 + i * 0.63)
    const active = selected ? E(t, 2127.86 + i * 0.71, 2129.58 + i * 1.18) : 0
    if (i !== 2) {
      bezier(x + (X(i) - x) * 0.16, In - 58, X(i), center + 90 * s, lowerA, M, 0, lowerA)
      bezier(X(i), center - 90 * s, x + (X(i) - x) * 0.18, 149, upperA, B, 0, upperA)
    }
    if (active) {
      bezier(x + (X(i) - x) * 0.071, 597, X(i), center + 90, active, O, 0, active)
      bezier(X(i), center - 90, x + (X(i) - x) * 0.18, 149, active, B, 0, active)
    }
  }
  const hi = win(t, 2091.07, 2097.62, 0.87)
  put('mlp', X(0), center + 168, 61 * s, t, 2092.18, 2094.66, hi)
  const e = E(t, 2075.77, 2078.87) * (1 - 0.41 * win(t, 2116.7, 2121.24, 1.79))
  vector(x, In, 352 * s, 41, L, e)
  put('input', x + 224 * s, In, 74 * s, t, 2076.34, 2078.88, e)
  vector(x, 106, 326 * s, 42, B, E(t, 2098.87, 2102.54))
  put('outm', x + 212 * s, 106, 78 * s, t, 2101.82, 2103.52)
  note('Routing', x, 651, 61, O, t, 2120.77, 2124.65)
  follow(t, [x, 751], [x, 699], 2121.73, 2124.86, L)
}
function count(t) {
  const X = 960 - 303 * E(t, 2155.18, 2159.66)
  const y = 397
  const focus = E(t, 2161.92, 2163.91)
  const p = E(t, 2140.26, 2145.44)
  const change = E(t, 2174.66, 2178.34) * (1 - E(t, 2198.36, 2201.25))
  pool(t, X, y, 128, 8, 943, 441, p, focus, change)
  note('Active', 1487, 271, 61, O, t, 2159.12, 2161.42)
  put('neight', 1487, 376, 85, t, 2162.26, 2163.92)
  note('Total experts', 1487, 544, 58, C, t, 2164.02, 2168.53)
  put('ntotal', 1487, 656, 85, t, 2168.75, 2170.6)
  put('ntril', X - 148, 93, 63, t, 2192.37, 2194.76)
  note('parameters', X + 87, 93, 49, W, t, 2192.81, 2194.82)
}
function draw(t) {
  const split = win(t, 1966.88, 1982.39, 4.27)
  const w = win(t, 2003.21, 2012.83, 2.97)
  const v = win(t, 2047.67, 2062.22, 3.24)
  const u = win(t, 2137.06, 2150.45, 4.17)
  const a = win(t, 2205.53, 2215.35, 3.19)
  if (t <= 1979.53) scope(1 - E(t, 1975.87, 1979.53), () => align(split, -1, () => question(t)))
  if (t >= 1970.87 && t < 1982.93)
    scope(E(t, 1970.87, 1974.77) * (1 - E(t, 1979.05, 1980.82)), () =>
      align(split, 1, () => {
        net(960, 438, 2.61, E(t, 1970.87, 1974.66))
        put('mlp', 960, 731, 83, t, 1973.44, 1975.42)
      })
    )
  if (t >= 1978.82 && t < 2010.82) scope(1 - E(t, 2007.59, 2010.82), () => align(w, -1, () => sketch(t)))
  if (t >= 2006.15 && t < 2059.78)
    scope(E(t, 2006.15, 2009.67) * (1 - E(t, 2057.17, 2058.91)), () =>
      align(w, 1, () => align(v, -1, () => wide(t)))
    )
  if (t >= 2051.36 && t < 2105.07) scope(1 - E(t, 2097.39, 2100.48), () => align(v, 1, () => dense(t)))
  if (t >= 2075.34 && t < 2147.48) scope(1 - E(t, 2143.89, 2147.48), () => align(u, 1, () => routing(t)))
  if (t > 2140.26 && t < 2213.57) scope(1 - E(t, 2212.19, 2213.57), () => align(u + a, -1, () => count(t)))
  if (t > 2208.97) align(a, 1, () => amount(t))
}
module.exports = { init, draw }
