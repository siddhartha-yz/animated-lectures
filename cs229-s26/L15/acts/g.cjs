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

async function init(extra = {}) {
  await load({
    qmark: ['?', W],
    n1: ['1', C],
    n2: ['2', Y],
    n3: ['3', G],
    n4: ['4', O],
    ne: ['8', C],
    oneA: ['1', O],
    ...extra
  })
}
const topics = ['Math', 'Physics', 'English', 'Coding']
function subjects(t) {
  const r = E(t, 2264.31, 2268.34),
    sm = win(t, 2277.87, 2289.49, 2.86)
  const ask = E(t, 2284.36, 2287.39)
  const y = 405 - 29 * r + 140 * ask
  const z = win(t, 2298.67, 2304.59, 1.73)
  const network = E(t, 2274.7, 2278.27)
  const pull = win(t, 2316.17, 2321.79, 1.83)
  for (let j = 0; j < 4; j++) {
    const x = 346 + 409 * j,
      col = hues[j]
    const a = 2246.93 + j * 0.92,
      p = E(t, a, a + 1.97)
    const begin = [2254.34, 2256.49, 2258.87, 2262.46][j]
    const v = 1 - 0.21 * sm
    const keep = (1 - z) * (1 - 0.26 * ask)
    expert(t, x, y, j, 1.27, a, a + 1.86)
    if (p)
      scope(p, () => {
        const Q = win(t, 2253.86, 2264.72, 1.63)
        note(topics[j], x, y + 166, 61, col, t, begin, begin + 1.63, keep)
        if (ask) put('qmark', x, y + 263, 59, t, 2285.38 + j * 0.46, 2287.03 + j * 0.45, ask * keep)
        net(x, y - 231, 1.49 * v, network, col)
        const k = win(t, 2253.79 + 2.18 * j, 2257.14 + 2.22 * j, 1.04)
        if (k) under({ x, y, w: 148, h: 86 }, t, 2253.79 + 2.18 * j, 2257.14 + 2.22 * j, col)
        const link = win(t, 2265.53 + 1.37 * j, 2269.11 + 1.82 * j, 1.09)
        if (link) bezier(960, 725, x, y + 234, link, col, 0, link)
        if (pull) line(x - 94, y + 213, x + 94, y + 213, col, 3.4, pull)
      })
  }
  vector(960, 772, 355, 43, L, win(t, 2264.66, 2277.13, 1.35))
}
const positionX = i => 296 + 268 * i
function temporal(t) {
  const y = 463
  const arrowP = E(t, 2345.45, 2349.15)
  const layers = E(t, 2353.88, 2356.52)
  const n = E(t, 2330.13, 2334.49)
  for (let i = 0; i < 6; i++) {
    const x = positionX(i)
    const idx = ['one', 'twoG', 'threeG', 'fourG', 'dots', 'TT'][i]
    const ell = i === 4
    const r = E(t, 2342.49 + i * 0.2, 2344.41 + i * 0.23)
    const s = E(t, 2348.93 + i * 0.44, 2351.57 + i * 0.38)
    const v = E(t, 2334.62 + i * 0.24, 2336.09 + i * 0.32)
    if (!ell) box(x - 85, 718, 170 * v, 42, L, v)
    else put('dots', x, 740, 68, t, 2335.43, 2336.79)
    put(idx, x, 821, 61, t, 2345.77 + i * 0.51, 2346.97 + i * 0.49)
    const ys = [y + 61, y - 229]
    for (let j = 0; j < 2; j++) {
      const u = j ? layers : r
      if (!u) continue
      const yy = j ? ys[j] : ys[j] - 74 * (1 - layers)
      if (ell) {
        put('dots', x, yy, 71, 1, -1, 0, u)
        continue
      }
      scope(u, () => {
        if (!j) {
          quad(x, yy, 173, 141, 1, M)
          put('mlp', x, yy, 48, 1, -1, 0, 1 - E(s, 0, 0.52))
          if (s) scope(E(s, 0.53, 1), () => put('pick', x, yy, 68))
        } else {
          quad(x, yy, 173, 141, 1, M)
          put('pick', x, yy, 68)
        }
        arrow(x, j ? yy + 114 : mix(545, 700, E(t, 2346.73, 2348.12)), x, yy + 84, M, 3.6)
      })
    }
  }
  const whole = win(t, 2330.34, 2336.09, 1.39)
  if (whole)
    scope(whole, () => {
      vector(960, 429, 1330, 52, L, whole, 46)
      line(306, 527, 1614, 527, M, 3)
      put('qmark', 960, 618, 82, t, 2331.37, 2332.89)
    })
  const sm = E(t, 2339.09, 2342.51)
  if (sm) {
    const pos = E(t, 2342.23, 2345.17)
    const Y = 605
    const f = 1 - E(t, 2345.07, 2347.15)
    if (f)
      scope(f, () => {
        quad(960, Y, 1538, 97, sm, P)
        note('Attention', 960, Y, 49, P, t, 2339.87, 2341.53)
      })
  }
  if (layers) {
    quad(960, 385, 1547, 57, E(layers, 0.72, 1), P)
    note('Attention', 960, 385, 41, P, t, 2355.73, 2356.65)
  }
  const col = win(t, 2356.21, 2359.99, 1.14)
  const across = win(t, 2359.18, 2362.83, 1.37)
  for (let i = 0; i < 6; i++)
    if (i !== 4) {
      if (i === 2 && col) for (let j = 0; j < 2; j++) quad(positionX(i), j ? 234 : 524, 198, 164, col, C)
      if (across) quad(positionX(i), 524, 173, 141, across, O)
    }
  note('Math', 960, 87, 57, C, t, 2373.25, 2376.66)
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 6; i++) {
      if (i === 4) continue
      const p =
        win(t, 2377.27 + 0.43 * i + 0.71 * j, 2384.14 + 0.23 * i, 1.38) +
        win(t, 2389.46 + 0.39 * i, 2394.58, 0.85)
      if (p) quad(positionX(i), j ? 234 : 524, 173, 141, p, C)
    }
}
function choice(t) {
  const union = win(t, 2405.84, 2414.63, 2.3)
  for (let j = 0; j < 4; j++) {
    const x = 324 + 423 * j
    const k = E(t, 2396.11 + j * 0.31, 2398.24 + j * 0.33)
    if (!k) continue
    const y = 494 - 124 * union
    expert(t, x, y, j, 1.24, -2, -1, k)
    net(x, y - 232, 1.49, k, hues[j])
    const d = 1 - E(union, 0, 0.47)
    note(topics[j], x, 758, 56, hues[j], t, 2397.52 + j * 0.47, 2399.54 + j * 0.47, d)
    const partial = win(t, 2421.43, 2434.86, 3.17)
    const p = 1 - partial * 0.72 + win(t, 2423.41, 2426.2, 0.63) * partial * 0.72 * (j === 0 ? 1 : 0)
    if (d) vector(x, 657, 240, 41, hues[j], k * d * p, 11)
    const r = win(t, 2398.38, 2410.22, 1.89) + win(t, 2415.87, 2431.24, 1.79)
    if (r) follow(t, [x, 618], [x, y + 107], 2398.46, 2400.73, hues[j], 0, r * d)
    if (union) bezier(960 + (x - 960) * 0.2, 702, x, y + 133, E(union, 0.38, 1), L)
  }
  if (union) {
    vector(960, 751, 468, 43, L, E(union, 0.37, 0.91))
    note('End-to-end', 960, 813, 51, W, t, 2408.61, 2410.28, union)
  }
}
function many(t) {
  const v = E(t, 2461.67, 2465.14)
  const q = E(t, 2469.84, 2475.57)
  const X = 960 + 34 * v
  const n = 8,
    l = E(t, 2440.82, 2443.77)
  for (let i = 0; i < n; i++) {
    const y = 478 + 89 * win(t, 2450.24, 2455.43, 1.33) + 224 * v
    const x = X + 180 * (i - 3.5) * (1 - 0.48 * v)
    const s = 1 - 0.53 * v
    const u = E(l, i * 0.08, 0.4 + i * 0.08)
    if (!u) continue
    scope(u * (1 - E(v, 0.69, 1)), () => {
      expert(t, x, y, i, 0.76 * s)
      net(x, y - 136 * s, 0.74 * s, 1, hues[i])
      const p = win(t, 2452.1, 2455.62, 0.96)
      if (p) bezier(x, y - 202, 960 + (i - 3.5) * 30, 158, p, hues[i])
    })
  }
  const e = win(t, 2442.94, 2450.58, 1.31)
  const z = win(t, 2451.97, 2455.75, 1.45)
  if (e) {
    quad(1050, 411, 157, 287, e, W)
    vector(960, 761, 336, 42, L, e)
    bezier(960, 719, 1047, 566, e, L)
  }
  if (z) vector(960, 102, 284, 45, B, z)
  const p = E(t, 2462.81, 2467.48)
  if (p) {
    pool(t, 935, 419, 256, 8, 1033, 601, p, E(t, 2467.04, 2469.46))
    put('neight', 1657, 351, 91, t, 2467.49, 2469.09)
    note('Active', 1657, 449, 52, O, t, 2468.12, 2469.91)
    put('nlarge', 202, 351, 91, t, 2474.12, 2475.52)
    note('Experts', 202, 449, 52, C, t, 2474.61, 2476.92)
    put('qmark', 960, 802, 71, t, 2486.55, 2488.66)
  }
}
async function setup() {
  await init({ pick: ['E_{?}', C, 0.1], twoG: ['2', W], threeG: ['3', W], fourG: ['4', W] })
}
function draw(t) {
  const a = win(t, 2243.73, 2253.73, 2.91),
    b = win(t, 2322.3, 2335.36, 5.03)
  const d = win(t, 2393.51, 2402.68, 2.8),
    e = win(t, 2433.83, 2446.53, 3.39)
  if (t < 2250.6) scope(1 - E(t, 2248.16, 2250.6), () => align(a, -1, () => amount(t)))
  if (t >= 2246.93 && t < 2330.92) scope(1 - E(t, 2328.09, 2330.92), () => align(a + b, 1, () => subjects(t)))
  if (t >= 2330.13 && t < 2399.51)
    scope(1 - E(t, 2397.32, 2399.51), () => align(b + d, -1, () => temporal(t)))
  if (t >= 2396.11 && t < 2442.84) scope(1 - E(t, 2441.36, 2442.83), () => align(d + e, 1, () => choice(t)))
  if (t >= 2440.82) align(e, -1, () => many(t))
}
module.exports = { init: setup, draw, many }
