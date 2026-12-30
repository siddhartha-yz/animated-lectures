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
const { book } = require('./mdp.cjs')
const { drawWrite } = require('../../core/write.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const { bot, tape } = require('./tape.cjs')
const { hand } = require('./ink.cjs')
const { F, choice, updates } = require('./f.cjs')
const { returnRow } = require('./e.cjs')
const V = {
  ...F,
  vt: ['V^\\pi(s)', C, -0.06],
  best: ['V^*(s)', C, -0.06],
  vst: ['V', C, -0.05],
  mp: ['\\max_\\pi', W, 0.16],
  ap: ['\\underset{\\pi}{\\arg\\max}', W, 0.21],
  pstar: ['\\pi^*', Y, -0.04],
  atpi: ['\\pi(s_t)', Y],
  gm: ['\\gamma^{t-1}', L],
  gc: ['\\gamma^3', L],
  sfrac: ['\\frac{1}{1-\\gamma}', W, 0.09],
  imp: ['\\Longrightarrow', W],
  mt: ['\\leftarrow', W],
  pip: ['\\pi(\\cdot\\mid s_t)', Y]
}
async function init() {
  await load(V)
}
const value = 'vt eq ex lsq r0 plus gam r1 plus dots bar s0 eq s rsq'
const valueMax = 'best eq mp vt'
const policyMax = 'pstar eq ap vt'
const inf = 'one plus gam plus g2 plus dots plus gt plus dots'
const series = 'vst eq ' + inf
const expanded = 'vst eq one plus gam left one plus gam plus g2 plus dots plus gm plus dots right'
const recur = 'vst eq one plus gam mul vst'
const solved = 'vst left one sub gam right eq one'
function valueRow(t, y = 406, s = 86, write = true) {
  const p = row(value, 960, y, s, 1640)
  const d = [
    2425.25, 2430.79, 2431.59, 2465.86, 2468.59, 2470.91, 2471.3, 2471.88, 2473.52, 2473.89, 2474.79, 2475.96,
    2476.72, 2477.16, 2477.62, 2478.76
  ]
  if (write)
    p.forEach((m, i) => {
      // The equals sign is already on the board. The expectation starts on the
      // next line. He pauses after writing R(s and resumes with the subscript.
      if (i === 2) return item(m, t, 2465.4, 2466.32)
      if (i === 3) return item(m, t, 2466.39, 2467.03)
      if (i === 4 && t < 2470.55) {
        if (t < 2467.13) return
        const ink = book.get('bound10_r0')
        const a = [2467.13, 2467.54, 2467.86, 2469.88, 2470.19]
        const b = [2467.64, 2467.91, 2468.33, 2470.25, 2470.53]
        const shapes = ink.shapes.map((g, j) => ({ ...g, start: a[j], span: b[j] - a[j] }))
        return drawWrite(c, { ...ink, shapes }, m.x, m.y, m.s, t, 1)
      }
      if (i === 4 || i === 5 || i === 6) {
        const times = [2467.13, 2470.55, 2471.04, 2471.88]
        return item(m, t, times[i - 4], times[i - 3])
      }
      item(m, t, d[i], d[i + 1])
    })
  else render(p)
  return p
}
function valueOpening(t) {
  const a = E(t, 2407.51, 2411.81),
    u = E(t, 2424.17, 2428.26),
    b = E(t, 2457.96, 2464.82)
  scope(1 - a, () => {
    choice(t)
    updates(t)
  })
  note(
    'value function',
    960 - 479 * u,
    556 - 112 * E(t, 2410.91, 2413.22) - 177 * u,
    87 - 12 * u,
    C,
    t,
    2408.3,
    2413.22,
    1 - b
  )
  if (t >= 2418.45 && t < 2426.5) scope(win(t, 2418.5, 2426.5, 1.8), () => returnRow(t, 960, 687, 70))
  if (t < 2425.12) return
  const p = row('vt eq', 447, 524, 119)
  if (t < 2458.04) {
    item(p[0], t, 2425.63, 2430.41)
    item(p[1], t, 2430.53, 2431.45)
  } else {
    const q = row(value, 960, 356, 86, 1640)
    move(p[0], q[0], b)
    move(p[1], q[1], b)
  }
  scope(1 - b, () => {
    note('the expected total payoff', 1194, 491, 72, G, t, 2431.75, 2440.36)
    note('starting from state', 1082, 608, 71, W, t, 2443.45, 2448.14)
    put('s', 1404, 608, 83, t, 2448.2, 2449.36)
    under({ x: 1404, y: 608, w: 74, h: 68 }, t, 2453.69, 2456.97, C)
    under({ x: p[0].x - 21, y: p[0].y - 51, w: 45, h: 54 }, t, 2456.22, 2458.48, Y)
  })
}
function definition(t) {
  const u = E(t, 2481.99, 2485.84),
    v = E(t, 2508.65, 2513.88)
  const p = valueRow(t, 356 - u * 122 - v * 82, 86 - 12 * v)
  under(p[2], t, 2478.41, 2482.82, W)
  if (t > 2482)
    scope(1 - v, () => {
      const q = eq('sn sim PST', 960, 496, 84, t, 2482.86, 2488.37)
      const r = eq('at sim atpi', 960, 700, 84, t, 2489.81, 2497.39)
      under(q[2], t, 2486.15, 2488.65, L)
      under(r[2], t, 2495.34, 2500.17, Y)
    })
  const z = p[0]
  under({ x: z.x - z.w * 0.091, y: z.y - z.h * 0.35, w: 28, h: 12 }, t, 2497.73, 2500.35, Y)
  under(bounds(p, 4, 9), t, 2500.56, 2503.95, G)
  under(bounds(p, 11, 13), t, 2504.14, 2507.15, C)
}
function optimize(t) {
  const m = E(t, 2562.51, 2566.84)
  const p = row(valueMax, 960, 499 - 75 * m, 108 - 12 * m)
  const times = [2515.65, 2518.41, 2520.96, 2526.46, 2529.13]
  p.forEach((m, j) => item(m, t, times[j], times[j + 1]))
  under(p[2], t, 2530.18, 2535.49, Y)
  under(p[0], t, 2536.24, 2539.02, C)
  under(p[3], t, 2540.02, 2542.86, C)
  under({ x: p[0].x + p[0].w * 0.263, y: p[0].y + 9, w: 64, h: 72 }, t, 2544.01, 2551.95, C)
  under(p[0], t, 2553.04, 2557.29, Y)
  under(bounds(p, 2, 3), t, 2557.3, 2562.33, Y)
  const q = row(policyMax, 960, 687, 96)
  if (t > 2563) {
    item(q[0], t, 2563.84, 2566.22)
    item(q[1], t, 2566.36, 2567.41)
    item(q[2], t, 2567.88, 2572.82)
    item(q[3], t, 2572.83, 2575.88)
    under(p[2], t, 2576.79, 2580.44, C)
    under(q[2], t, 2577.91, 2583.38, Y)
    under(q[0], t, 2585.41, 2589.37, Y)
    under(q[3], t, 2588.44, 2591.93, C)
  }
}
function bellmanName(t) {
  const a = E(t, 2596.14, 2602.38),
    b = E(t, 2627.96, 2631.67)
  scope(1 - a, () => definition(t))
  scope(1 - b, () => {
    c.translate(0, -207 * a)
    optimize(t)
  })
  hand('Bellman equation', 960, 756 - 232 * b, 89, Y, t, 2604.57, 2610.41)
}
function reappear(t) {
  const b = E(t, 2634.67, 2638.74),
    a = E(t, 2653.54, 2658.35)
  if (!a) hand('Bellman equation', 960, 524 - 206 * b, 89, Y, t, 2604.57, 2610.41)
  else scope(1 - a, () => hand('Bellman equation', 960, 318, 89, Y, t, 2604.57, 2610.41))
  if (t > 2633.25) {
    const p = row(value, 960, 604 - 276 * a, 73, 1644)
    render(p, t, 2635.82, 2640.73)
    under(bounds(p, 4, 9), t, 2642.33, 2647.13, G)
    under(p[0], t, 2648.77, 2652.44, C)
    under(p[6], t, 2655.34, 2661.83, L)
  }
}
function geometric(t) {
  const a = E(t, 2662.53, 2665.77),
    v = E(t, 2687.17, 2689.67),
    b = E(t, 2694.96, 2698.82)
  if (t < 2666.12) scope(1 - a, () => reappear(t))
  if (t < 2661.42) return
  const x = 960,
    y = 609 - 156 * a - 253 * b
  const p = row(series, x, y, 93 - 10 * b, 1619)
  const z = [
    2688.04, 2689.68, 2690.32, 2663.31, 2664.28, 2665.06, 2665.81, 2666.46, 2667.13, 2668.05, 2668.59,
    2669.64, 2670.28, 2671.77
  ]
  p.forEach((m, i) => item(m, t, i === 2 ? 2662.48 : z[i], z[i + 1]))
  under(bounds(p, 2, 12), t, 2671.67, 2674.14, W)
  under(bounds(p, 2, 12), t, 2685.33, 2688.08, L)
  under(p[0], t, 2690.48, 2694.04, C)
  under(p[2], t, 2699.39, 2703.14, Y)
  under(bounds(p, 4, 12), t, 2703.18, 2706.47, L)
  if (t < 2696.48) return
  // Keep V and every term in the first row in place. Repeat the
  // initial segment on the second line; divide the rest by gamma.
  const q = row(expanded, 960, 457, 76, 1684)
  const times = [
    2696.84, 2697.94, 2698.86, 2702.68, 2703.09, 2709.33, 2710.46, 2713.2, 2713.6, 2714.2, 2714.58, 2715.53,
    2715.89, 2716.41, 2716.86, 2717.68, 2717.98, 2718.62, 2719.05
  ]
  q.forEach((u, i) => item(u, t, times[i], times[i + 1]))
  under(p[4], t, 2710.52, 2713.46, L)
  under(q[6], t, 2712.66, 2714.41, Y)
  const h = bounds(q, 6, 16)
  const m = E(t, 2722.01, 2725.63)
  if (m > 0) {
    scope(1, () => {
      c.beginPath()
      c.rect(h.x - h.w * 0.5 - 4, 494, (h.w + 8) * m, 88)
      c.clip()
      brace(h.x, 517, h.w, 38, C)
    })
    put('vst', h.x, 609, 76, t, 2725.64, 2727.64)
    under(bounds(p, 2, 12), t, 2724.71, 2729.41, C)
  }
}
function recursion(t) {
  const d = E(t, 2751.25, 2753.21)
  const r = row(recur, 946, 758 - 488 * d, 90 + 11 * d)
  const z = [2730.5, 2731.77, 2732.14, 2732.78, 2733.31, 2734.49, 2735.37, 2736.28]
  r.forEach((m, j) => item(m, t, z[j], z[j + 1]))
  frame(bounds(r), t, 2738.44, 2753.56, Y, 24)
  under(r[0], t, 2744.48, 2746.88, C)
  under(r[6], t, 2746.69, 2750.55, C)
  if (t <= 2752.39) return
  const m = E(t, 2755.91, 2757.41)
  const p = row(solved, 960 - 321 * m, 584, 92)
  const times = [2752.42, 2752.95, 2753.38, 2753.95, 2754.46, 2755.06, 2755.31, 2755.61, 2756.58]
  p.forEach((u, i) => item(u, t, times[i], times[i + 1]))
  eq('imp vst eq', 1168, 584, 91, t, 2757.45, 2758.96)
  frac(t, 1530, 584, 81, 'one', 'one sub gam', 875.4, 875.92)
}
function draw(t) {
  if (t < 2464.82) valueOpening(t)
  else if (t < 2596.14) {
    definition(t)
    if (t >= 2514.84) optimize(t)
  } else if (t < 2632.05) bellmanName(t)
  else if (t < 2662.4) reappear(t)
  else {
    if (t < 2751.44) scope(1 - E(t, 2748.46, 2751.44), () => geometric(t))
    if (t >= 2730.31) recursion(t)
  }
}
module.exports = {
  V,
  init,
  draw,
  recursion,
  series,
  expanded,
  recur,
  solved,
  value,
  valueRow,
  valueMax,
  policyMax
}
