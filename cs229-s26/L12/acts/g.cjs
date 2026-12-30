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
  task
} = require('./transfer.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const { Path2D } = require('@napi-rs/canvas')
async function init() {
  await load({
    taskEstimate: [T`\approx 100`, Y],
    ell: [T`L_t(\theta)`, P],
    upd: [T`\leftarrow`, W],
    eta: [T`\eta`, G],
    grad: [T`\nabla_\theta`, L],
    norm: [T`\lVert`, W],
    sq: [T`\rVert_2^2`, W],
    e0: [T`\epsilon`, L],
    eno: [T`\epsilon_\theta(x_t,t)`, Y]
  })
}
// A single inline correction. The teacher updates "emergent" to "new".
const glyph =
  'M10 34 L4 75 C16 33 46 15 39 50 Q32 87 55 57 C72 55 95 44 86 34 C72 22 54 42 55 59 C55 81 78 78 100 59 L111 31 C107 62 98 106 139 32 C129 107 166 65 167 31 Q167 57 188 44'
const ink = new Path2D(glyph)
function history(t) {
  const r = E(t, 2211.83, 2213.55),
    v = E(t, 2229.32, 2233.89),
    end = E(t, 2280.54, 2282.42)
  scope(1 - E(t, 2211.83, 2214.39), () => {
    eq('ell eq norm e0 sub eno sq', 960, 236, 81)
    eq('theta upd theta sub eta grad ell', 960, 427, 81)
  })
  note(
    'Foundation models',
    960,
    579 - 186 * E(t, 2213.97, 2215.93) - 172 * v + 39 * end,
    100 - 30 * v + 12 * end,
    Y,
    t,
    2212.62,
    2215.66,
    1 - E(t, 2230.18, 2232.48)
  )
  note('Stanford', 960, 541, 56, W, t, 2220.61, 2224.81, 1 - v)
  note('Bommasani et al. (2021)', 960, 621, 45, C, t, 2225.23, 2229.3, 1 - v)
  const move = E(t, 2248.51, 2256.15)
  const pos = 960 + 542 * move
  note('GPT-3', pos, 385 + 16 * move, 108 - 51 * move, G, t, 2231.46, 2234.84, 1 - end)
  note('Summer 2020', 960, 537, 58, W, t, 2234.23, 2237.44, 1 - move)
  note('SAIL', 960, 654, 48, C, t, 2240.41, 2242.58, 1 - E(t, 2248.51, 2253.18))
  const boxp = E(t, 2256.15, 2257.69)
  scope(1 - end, () => {
    note('OpenAI Playground', 716, 198, 60, W, t, 2249.84, 2252.48)
    if (boxp)
      scope(boxp, () => {
        c.beginPath()
        c.roundRect(188, 288, 1080, 371, 14)
        c.setLineDash([2902 * boxp, 3000])
        stroke(M, 3.5)
      })
    const p = E(t, 2257.62, 2259.43),
      q = E(t, 2259.59, 2261.38)
    note('What you write', 432, 401, 48, C, t, 2257.62, 2259.43)
    note('What the model generates', 936, 401, 46, G, t, 2259.59, 2261.38)
    // Follow the measured reveal boundary of each phrase, including the space between them.
    function caret(text, center, size, r) {
      c.save()
      c.font = require('../../core/stage.cjs').textFont(size)
      const w = c.measureText(text).width + 14
      c.restore()
      return center + (r - 0.5) * w + 7
    }
    const x = mix(
      caret('What you write', 432, 48, p),
      caret('What the model generates', 936, 46, q),
      E(t, 2259.43, 2259.59)
    )
    line(x, 365, x, 438, W, 3, E(t, 2256.68, 2256.99) * (1 - E(t, 2262.4, 2263.41)))
    const d = E(t, 2268.4, 2270.21)
    note('Temperature', 1547, 529, 44, Y, t, 2268.53, 2270.12)
    line(1396, 598, 1396 + 302 * d, 598, W, 4, d)
    disk(1396 + 176 * d + 83 * E(t, 2275.61, 2277.45), 598, 12, Y, d)
    note('Model', 1547, 311, 44, M, t, 2271.65, 2273.27)
    let u = E(t, 2273.4, 2274.81)
    line(1643, 395, 1643 + 14 * u, 395 + 15 * u, G, 4, u)
    line(1657, 410, 1657 + 14 * u, 410 - 15 * u, G, 4, u)
  })
}
function wording(t) {
  const s = E(t, 2292.68, 2296.76),
    o = E(t, 2303.77, 2307.03),
    end = E(t, 2324.66, 2328.93)
  note('Percy Liang', 960, 562 - 300 * s, 79 - 24 * s, C, t, 2280.28, 2283.75, 1 - E(o, 0, 0.59))
  note('Machine learning', 960, 681, 56, W, t, 2287.03, 2290.96, 1 - s)
  note('Deep learning', 960, 766, 52, M, t, 2290.48, 2292.7, 1 - s)
  note('Foundation models', 960, 447 - 175 * o, 88, Y, t, 2295.14, 2297.68)
  note('Bommasani et al. (2021)', 960, 554, 51, W, t, 2297.98, 2302.57, 1 - o)
  const v = E(t, 2319.46, 2322.15),
    xx = 720 - 16 * v
  note('emergent', 736, 551, 83, C, t, 2306.25, 2307.43, 1 - v)
  note('paradigm', 1119 - 6 * v, 551, 83, W, t, 2307.52, 2309.63, 1 - end)
  const k = E(t, 2315.61, 2316.5)
  line(557, 569, 557 + 354 * k, 569 - 37 * k, R, 6, k * (1 - v))
  const p = E(t, 2317.62, 2318.91)
  if (p)
    scope(1 - end, () => {
      c.translate(xx - 132, 361 + 117 * v)
      c.rotate(-0.057)
      c.scale(1.52, 1.52)
      c.strokeStyle = G
      c.lineWidth = 5
      c.stroke(p < 1 ? new Path2D(glyph).trim(0, p, false) : ink)
    })
}
function timeline(t) {
  const d = E(t, 2327.19, 2329.98),
    u = E(t, 2336.36, 2343.48),
    y = 540 + 136 * E(t, 2363.25, 2365.43)
  const h = E(t, 2344.93, 2349.51)
  for (let i = -7; i <= 7; i++) {
    const q = [
      [390, y + 26 * i],
      [833, y + 26 * i],
      [1160, y + 26 * i],
      [1540, y + 26 * i * (1 - 0.79 * u)]
    ]
    let f = E(d, 0.031 * abs(i), 0.69 + 0.031 * abs(i))
    if (abs(i) > 2) f *= 1 - E(t, 2336.66, 2342.37)
    else f *= 1 - h
    if (f > 0) curve(q, [C, P, G, L, M][(i + 10) % 5], 3.7, 1, f)
  }
  const r = E(t, 2345.86, 2351.32)
  line(300, y, 300 + 878 * r, y, C, 7, r)
  disk(300, y, 12, C, r)
  disk(1178, y, 12, Y, r)
  note('2019', 300, y + 78, 56, W, t, 2348.96, 2350.27)
  note('2022', 1178, y + 78, 56, Y, t, 2350.33, 2352.93)
  note('ChatGPT', 1178, y - 82, 55, Y, t, 2353.23, 2355.04)
  follow(t, [1191, y], [1664, y], 2356.69, 2361.97, G)
}
function phases(t) {
  const split = E(t, 2370.49, 2372.79),
    w = E(t, 2390.44, 2395.23),
    a = E(t, 2483.34, 2487.91)
  let x = 960 - 447 * split - 72 * w
  note('Pretraining', x, 437 - 189 * w - 73 * a, 93 - 28 * w, C, t, 2364.08, 2369.89)
  line(x - 179, 498, x - 179 + 360 * E(t, 2369.53, 2370.26), 498, C, 4, 1 - E(t, 2371.03, 2372.37))
  note('Post-training', 1407, 437, 87, L, t, 2372.49, 2375.03, 1 - E(t, 2377.87, 2381.63))
  const f = E(t, 2383.07, 2386.29)
  scope(1 - E(t, 2390.48, 2392.56), () => {
    follow(t, [798, 437], [1078, 437], 2384.75, 2386.52, M)
    note('Adaptation', 1407, 437, 86, G, t, 2386.22, 2390.49)
  })
  note('Adaptation', 1517, 175, 65, G, t, 2487.91, 2491.07)
  const bad = E(t, 2445.62, 2447.29) * (1 - E(t, 2456.94, 2459.94))
  scope(1 - E(t, 2483.74, 2486.08), () => {
    note('General-purpose', 960, 729, 51, Y, t, 2425.02, 2430.61)
    if (bad > 0)
      scope(bad, () => {
        const z = E(t, 2447.09, 2451.38)
        for (let i = 0; i < 100; i++) {
          const p = E(110 * z, i, i + 6)
          if (p)
            label(
              '\\n',
              1273 + 50 * (i % 10),
              195 + 45 * floor(i / 10),
              35,
              [C, W, G, L][floor(i / 10) % 4],
              p
            )
        }
      })
  })
  if (t < 2499) model(960, 454, 1.14, E(t, 2392.72, 2398.36))
  follow(t, [725, 451], [789, 451], 2397.39, 2402.16, M)
  let k = E(t, 2405.66, 2416.74),
    j = E(t, 2426, 2433.19),
    m = E(t, 2457.71, 2461.74)
  let b = E(t, 2473.43, 2476.33)
  scope(1 - a, () => {
    let count = 452 * k
    for (let i = 0; i < 450; i++) {
      if (i > count) break
      const u = i % 25,
        v = floor(i / 25),
        r = E(count, i, i + 2)
      const X = 435 + (u - 12) * 19 + 8 * j * (1 - m) * sin(i * 67)
      const Y = 457 + (v - 8.5) * 15 + 9 * j * (1 - m) * cos(i * 77)
      disk(X, Y, 4.85 * r, [C, G, P, L, W][j > 0.1 ? floor((1 + cos(62 * i)) * 2.49) : 0])
    }
    note('Unlabeled data', 438, 683, 50, W, t, 2406.05, 2413.72, 1 - E(b, 0, 0.35))
    note('HTML', 259, 668, 46, G, t, 2474.61, 2476.09)
    note('Word', 479, 668, 46, L, t, 2478.57, 2479.72)
    put('dots', 651, 668, 54, t, 2480.37, 2481.59)
  })
  eq(data, 434, 451, 54, t, 2487.65, 2490.44, 1, 514)
  note('Foundation model', 960, 732, 57, Y, t, 2500.72, 2503.56)
}
function tasks(t) {
  const v = E(t, 2510.52, 2514.01),
    u = E(t, 2533.31, 2536.46),
    many = 1 - E(t, 2508.59, 2510.73) + E(t, 2536.11, 2537.91)
  const together = E(t, 2521.22, 2526.04)
  if (t >= 2499)
    model(
      960 - 479 * (v - u),
      454 + (mix(195, 444, together) - 454) * (v - u),
      1.14 + (0.606 + 0.37 * together - 1.14) * (v - u)
    )
  scope(many, () => {
    phases(t)
    fan(1122, 454, 537, 221, E(t, 2489.64, 2497.63), 19)
    put('taskEstimate', 1771, 454, 49, t, 2537.81, 2540.36, 1 - E(t, 2541.24, 2543.22))
  })
  scope(v * (1 - E(t, 2531.62, 2533.38)), () => {
    for (let [i, k] of ['Image classification', 'Object detection', 'Bounding box detection'].entries()) {
      const y = 195 + 249 * i,
        a = [2513.54, 2516.71, 2526.47][i]
      note(k, 1308, y, 59, [C, G, L][i], t, a, a + 2.1)
      const m = i === 0 ? 1 : E(t, a + 0.52, a + 2.43)
      if (i === 1)
        model(481, mix(y, 444, together), 0.606 + 0.37 * together, m * (i === 1 ? 1 - together : 1))
      const x = 589 + 39 * together
      follow(
        t,
        [x, mix(y, 444 + (i - 1) * 76, together)],
        [951, y],
        a + 1,
        a + 2.75,
        [C, G, L][i],
        (1 - i) * together * 42
      )
    }
  })
}
function draw(t) {
  if (t < 2282.72) history(t)
  if (t > 2279.6 && t < 2347.9) scope(1 - E(t, 2344.81, 2347.9), () => wording(t))
  if (t > 2324.42 && t < 2367.5) scope(1 - E(t, 2364.91, 2367.5), () => timeline(t))
  if (t > 2362.97) tasks(t)
}
module.exports = { init, draw }
