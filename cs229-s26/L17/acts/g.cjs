'use strict'
const {
  T,
  c,
  W,
  Y,
  C,
  G,
  P,
  B,
  L,
  R,
  M,
  O,
  K,
  mix,
  E,
  win,
  scope,
  curve,
  tip,
  arrow,
  line,
  disk,
  brace,
  label,
  init: load,
  put,
  eq,
  item,
  row,
  move,
  bounds,
  render,
  under,
  mark,
  note,
  frame,
  at,
  use,
  pass,
  spline
} = require('./policy.cjs')
const { max, min, sin, cos, PI, abs, hypot } = Math
const { hand } = require('../../L16/acts/ink.cjs')
const { terms, numerator, quadrant } = require('./ratios.cjs')
const F = require('./isend.cjs')
async function init() {
  await F.init()
}
function opening(t) {
  const a = E(t, 2181.19, 2185.23),
    h = E(t, 2201.85, 2205.32)
  const q = F.policyLine(239 + 194 * a)
  F.endIS(t, 1 - a, 78 * a)
  q.forEach((p, i) => {
    if (i !== 4 && i !== 6) item(p, 1, -1, 0, 1 - E(t, 2200.54, 2202.07))
  })
  scope(1 - E(t, 2200.54, 2202.07), () => F.ratio(q[4], 'numR', 'denR'))
  under(q[6], t, 2184.05, 2189.52, G)
  under(q[6], t, 2196.81, 2200.32, G)
  move(q[6], row('reward', 528, 305, 97)[0], h, 37)
}
function replace(t) {
  const a = E(t, 2211.09, 2216.06),
    b = E(t, 2238.41, 2242.89),
    d = E(t, 2269.24, 2273.01)
  const y = 305 - 99 * a - 151 * b
  if (b < 1)
    scope(1 - b, () => {
      if (t >= 2205.32) eq('reward', 528, y, 97)
      line(805, y, 805 + 172 * E(t, 2206.77, 2208.76), y, W, 4, E(t, 2206.77, 2208.89))
      tip(
        [
          [805, y],
          [847, y],
          [937, y],
          [977, y]
        ],
        W,
        17,
        E(t, 2208.24, 2208.78)
      )
      hand('advantage function', 1334, y + 24, 62, Y, t, 2208.41, 2215.61)
    })
  const q = row('ahat eq returnR sub baseR', 960, 508 - 335 * b, 107 - 13 * b)
  item(q[2], t, 2216.53, 2218.21)
  item(q[3], t, 2220.24, 2220.72)
  item(q[4], t, 2220.85, 2227.6)
  scope(1 - b, () => {
    note('baseline', q[4].x, 696, 56, C, t, 2227.39, 2231.44)
    note('reward to go', q[2].x - 66, 696, 56, G, t, 2231.67, 2234.14)
    under(q[4], t, 2230.27, 2232.61, C)
    under(q[2], t, 2232.62, 2234.86, G)
  })
  item(q[1], t, 2234.36, 2235.44)
  item(q[0], t, 2235.91, 2238.46)
}
function signs(t) {
  let p
  for (let j = 0; j < 2; j++) {
    const x = 616,
      y = 467 + j * 164
    p = eq(j ? 'advat ltR zero' : 'advat gtR zero', x, y, 81, t, j ? 2282.86 : 2272.66, j ? 2287.21 : 2277.93)
    put('at', 1102, y + 7, 81, t, j ? 2288.2 : 2278.66, j ? 2289.37 : 2279.84)
    hand(
      j ? 'is a bad action' : 'is a good action',
      1379,
      y + 22,
      51,
      j ? R : G,
      t,
      j ? 2289.43 : 2279.85,
      j ? 2296.79 : 2282.8
    )
  }
}
function equation(t) {
  const a = E(t, 2268.72, 2272.46),
    d = E(t, 2296.33, 2301.78),
    b = E(t, 2314.66, 2316.23),
    f = E(t, 2342.43, 2346.77)
  const y = 551 - 355 * a + 199 * d - 248 * f,
    x = 960 + 81 * E(t, 2524.22, 2528.33)
  const s = 75 - 5 * a
  const q = row('Sold lsq Aold ratR mul adv rsq', x, y, s, 1571)
  const z = q[0]
  item({ ...z, k: 'Snew' }, t, 2243.32, 2246.71, 1 - b)
  item(z, t, 2316.15, 2319.64)
  item(q[1], t, 2247.16, 2247.91)
  item(q[2], t, 2248.53, 2254.96)
  const n = numerator(t, q[3].x, y, 0.72 * s, 2255.59, 2261.75, 2262.29, 2266.58)
  render(q.slice(4), t, 2266.59, 2268.64)
  under(q[5], t, 2269.08, 2271.87, Y)
  const bx = z.x - z.w / 2 - 65
  put('apprR', bx, y, s, t, 2308.33, 2310.39)
  put('jr', bx - 154, y, s, t, 2526.86, 2529.84)
  under(z, t, 2309.31, 2315.81, L)
  under(z, t, 2319.56, 2321.46, L)
  under(n, t, 2328.61, 2333.59, C)
  under(n, t, 2336.75, 2341.92, C)
  if (f > 0)
    scope(f, () => {
      const x0 = n.x - 0.51 * n.w,
        x1 = n.x + 0.51 * n.w,
        v = y + 100
      const h = E(t, 2342.56, 2344.77)
      curve(
        [
          [x0, v - 17],
          [x0, v + 3],
          [n.x - 17, v - 3],
          [n.x, v + 20]
        ],
        C,
        2.9,
        1,
        h
      )
      curve(
        [
          [x1, v - 17],
          [x1, v + 3],
          [n.x + 17, v - 3],
          [n.x, v + 20]
        ],
        C,
        2.9,
        1,
        h
      )
      put('rat', n.x, y + 162, 65, t, 2343.79, 2346.15)
    })
  under(n.n, t, 2352.73, 2357.33, Y)
  under(q[5], t, 2358.46, 2362.07, Y)
  under(n.n, t, 2381.07, 2383.42, Y)
  under(n.m, t, 2383.52, 2385.82, L)
  under(n, t, 2395.18, 2399.06, C)
  under(q[5], t, 2406.19, 2411.73, Y)
  under(n, t, 2427.34, 2430.72, C)
  under(n.n, t, 2500.88, 2503.07, Y)
  under(n.m, t, 2502.99, 2505.52, L)
  under(n.n, t, 2509.37, 2513.51, Y)
  under(bounds(q), t, 2517.42, 2523.34, P)
  under(n, t, 2541.54, 2546.89, C)
}
function draw(t) {
  if (t < 2205.32) opening(t)
  if (t > 2200 && t < 2271.34) scope(1 - E(t, 2267.45, 2270.07), () => replace(t))
  if (t > 2242 && t < 2577.81) scope(1 - E(t, 2571.85, 2573.65), () => equation(t))
  if (t > 2272 && t < 2302.2) scope(1 - E(t, 2297.65, 2300.19), () => signs(t))
  if (t > 2361.21) quadrant(t)
}
module.exports = { init, draw }
