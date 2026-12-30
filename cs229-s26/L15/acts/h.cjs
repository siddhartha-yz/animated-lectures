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

const g = require('./g.cjs')
async function init() {
  await g.init()
  await load({
    rt: ['r_t', P, 0.1],
    rv: ['r', P],
    sig: [T`\sigma`, P],
    wr: ['W^R', Y, -0.16],
    rm: [T`\mathbb R^m`, W, -0.11],
    st: ['S_t', O, 0.11],
    sz: ['|S|', O],
    soft: [T`\mathrm{softmax}`, P],
    sigmoid: [T`\mathrm{sigmoid}`, P, 0.06],
    topk: [T`\mathrm{Top}`, W, 0.035],
    moeH: [T`\operatorname{MoE}`, B],
    sumS: [T`\sum_{s\in S}`, W, 0.21],
    al: [T`\alpha_s`, G, 0.1],
    rs: [T`r_s`, P, 0.09],
    rj: [T`r_j`, P, 0.11],
    sigmaH: [T`\sum`, W],
    from1: [T`j=1`, M, 0.06],
    fromS: [T`j\in S`, O, 0.06],
    smallS: ['s', O],
    sel: [T`\vert`, W],
    forS: [T`\mathrm{for}`, M],
    pk: ['k', O, 0.1]
  })
}
// S16 2503–2543: return to v in the original diagram, then introduce h_t.
function router(t) {
  const a = E(t, 2517.41, 2523.24),
    b = E(t, 2523.51, 2527.74),
    d = E(t, 2529.47, 2533.3)
  const y = 458 - 140 * a
  const v = E(t, 2503.7, 2507.81)
  net(960, y, 2.29, v, Y)
  note('Routing', 960, y - 243, 64, Y, t, 2508.76, 2512.89)
  if (v && b) {
    follow(t, [960, 631], [960, y + 168], 2525.53, 2527.62, L, 0, 1 - E(t, 2537.77, 2539.09))
    vector(960, 677, 479, 58, L, b * (1 - E(t, 2537.77, 2539.09)))
    put('input', 960, 782, 79, t, 2524.51, 2526.83, 1 - E(d, 0.18, 0.64))
    put('hid', 960, 782, 79, d, 0.52, 1, 1 - E(t, 2538.2, 2538.42))
  }
}
const hot = [9, 16, 30, 58, 71, 82, 96, 112]
const vals = [0.84, 0.71, 0.98, 0.76, 0.92, 0.81, 0.89, 0.67]
const point = i => 960 + (i - 63.5) * 11.8
function bars(t) {
  // A schematic rank profile. No fabricated model data or probability scale.
  const up = E(t, 2575.33, 2581.42),
    take = E(t, 2611.85, 2616.2),
    u = E(t, 2646.14, 2655.76)
  const base = mix(786, 327, E(t, 2653.41, 2657.66))
  const v = E(t, 2656.38, 2659.52)
  const old = 1 - E(t, 2677.23, 2680.72)
  const shrink = 1 - E(t, 2647.6, 2652.61)
  if (!up || !old) return
  for (let i = 0; i < 128; i++) {
    const j = hot.indexOf(i),
      chosen = j >= 0
    const z = E(up, i * 0.0045, 0.42 + i * 0.0045)
    const val = chosen ? vals[j] : 0.1 + (0.49 * ((i * 13 + 17 * i * i + 5) % 71)) / 71
    const a = z * old * (chosen ? 1 : shrink)
    if (!a) continue
    const p = E(take, 0.056 * max(j, 0), 0.48 + 0.056 * max(j, 0))
    const H = 188 * val * z * (1 - 0.5 * u)
    const x = chosen ? mix(point(i), 960 + (j - 3.5) * 196, u) : point(i)
    const w = 8.1 + (chosen ? 43 : 0) * u
    const h = mix(H, 26, v)
    const y = base - h
    box(x - w / 2, y, w, h, P, a * (1 - (chosen ? p : 0.43 * take)))
    if (chosen && p) {
      box(x - w / 2, y, w, h, O, a * p * (1 - v))
      if (v) vector(x, 314, 136, 30, L, a * v, 6)
      const m = E(t, 2658.19 + 0.51 * j, 2659.86 + 0.66 * j)
      const ht = E(t, 2666.3 + 0.7 * j, 2668.81 + 0.62 * j)
      if (m)
        scope(m * a, () => {
          follow(t, [x, 346], [x, 430], 2659.19 + 0.34 * j, 2660.71 + 0.46 * j, O)
          net(x, 501, 0.75, m, O)
          follow(t, [x, 568], [x, 637], 2669.1 + 0.49 * j, 2671.73 + 0.53 * j, B)
          vector(x, 687, 146, 39, B, E(t, 2672.11 + 0.26 * j, 2673.48 + 0.36 * j), 6)
        })
    }
  }
  const r = win(t, 2633.48, 2642.54, 2.1)
  if (r) line(197, base - 116, 197 + 1526 * r, base - 116, W, 2.8, r)
}
function routing(t) {
  const enter = E(t, 2538.42, 2543.48)
  const upper = E(t, 2558.41, 2562.42)
  const clear = E(t, 2650.18, 2654.63)
  const subtimes = [2606.71, 2604.98]
  const ds = E(t, 2603.68, 2606.24)
  const x = 960 - 394 * upper,
    y = 459 - 267 * upper
  const size = 103 - 19 * upper
  const h = row('rt eq sig left hid wr right in rm', x, y, size)
  const u = row('rv eq sig left hh wr right in rm', x, y, size)
  const tt = [
    2542.58,
    2543.48,
    2544.41,
    2545.19,
    2545.87,
    [2546.86, 2549.62],
    2549.33,
    2550.71,
    [2551.47, 2553.51]
  ]
  scope(1 - clear, () => {
    if (t < 2543.49) move({ x: 960, y: 782, s: 79, k: 'hid' }, h[4], enter, -17)
    if (!ds)
      h.forEach((r, j) => {
        const k = tt[j]
        if (j === 4) {
          if (enter >= 1) item(r)
          return
        }
        item(r, t, ...(Array.isArray(k) ? k : [k, k + 0.88]))
      })
    else
      transit(h, u, ds, [
        [1, 1],
        [2, 2],
        [3, 3],
        [5, 5],
        [6, 6],
        [7, 7],
        [8, 8]
      ])
    under(h[5], t, 2548.91, 2551.14, Y)
    under(bounds(h, 4, 5), t, 2562.28, 2566.92, Y)
    under(h[2], t, 2566.87, 2574.76, P)
    const v = E(t, 2559.67, 2563.68)
    const l = E(t, 2627.18, 2631.42)
    eq('mm eq', 720 + 548 * v, 688 - 496 * v, 77, t, 2554.11, 2555.61)
    note('total experts', 1077 + 516 * v, 688 - 496 * v, 56, C, t, 2555.41, 2559.96, 1 - l)
    put('ntotal', 1456, 192, 76, t, 2630.21, 2632.15)
    per(
      t,
      2567.04,
      2576.31,
      () => {
        eq('sigmoid', 1213, 529, 72, t, 2567.33, 2568.67)
        eq('soft', 693, 529, 72, t, 2568.97, 2570.38)
      },
      1.3
    )
    if (t >= 2584.38) {
      const r = E(t, 2606.22, 2608.85),
        k = E(t, 2640.82, 2642.82)
      const X = 547,
        Y0 = 423
      const start = 116
      put('st', start, Y0, 74, t, 2585.93, 2588.33, 1 - E(r, 0, 0.38))
      put('sset', start, Y0, 74, r, 0.36, 1)
      put('eq', start + 102, Y0, 69, t, 2588.23, 2589.36)
      note('indices of', start + 229, Y0, 41, W, t, 2590.34, 2593.15)
      put('k', start + 349, Y0, 61, t, 2640.72, 2642.61)
      note('largest entries of', start + 532, Y0, 41, W, t, 2593.11, 2597.14)
      put('rt', start + 733, Y0, 74, t, 2597.47, 2599.06, 1 - E(r, 0, 0.38))
      put('rv', start + 733, Y0, 74, r, 0.36, 1)
      line(442, 483, 442 + 318 * k, 483, O, 3, k)
      const m = row('k eq sz eq', 1150, Y0, 70)
      m.forEach((p, j) =>
        item(p, t, [2643.16, 2643.56, 2620.46, 2621.51][j], [2644.55, 2644.85, 2621.98, 2622.55][j])
      )
      note('active experts', 1543, Y0, 49, O, t, 2622.17, 2627.6, 1 - E(t, 2627.18, 2628.81))
      put('neight', 1391, Y0, 75, t, 2628.64, 2630.01)
      under(m[2], t, 2621.5, 2627.6, O)
    }
  })
  bars(t)
}
const outKeys = 'moeH left hh right eq sumS al exps left hh right'
function weighted(t) {
  const x = 960
  const list = sequence(
    'open exps left hh right sel smallS in sset close',
    x,
    115,
    73,
    t,
    [2656.66, 2658.37, 2660.64, 2661.24, 2661.89, 2662.83, 2663.67, 2664.62, 2666.45, 2667.4],
    1 - E(t, 2699.88, 2701.67)
  )
  under(bounds(list, 6, 8), t, 2668.3, 2671.64, O)
  under(bounds(list, 1, 4), t, 2673.13, 2676.15, B)
  const y = 414 - 245 * E(t, 2698.22, 2705.71)
  const out = row(outKeys, x, y, 94, 1672)
  const clock = [
    [2681.03, 2684.37],
    2684.13,
    2684.46,
    2684.93,
    2685.76,
    [2687.19, 2690.67],
    [2690.1, 2691.67],
    2691.49,
    2692.8,
    2693.2,
    2693.62
  ]
  const room = win(t, 2696.11, 2702.19, 0.92)
  out.forEach((p, i) => {
    p.x += room * (i < 6 ? -19 : i > 6 ? 19 : 0)
    const k = clock[i]
    item(p, t, ...(Array.isArray(k) ? k : [k, k + 0.93]))
  })
  mark(out[6], t, 2697.03, 2700.98, G)
  under(bounds(out, 7, 10), t, 2749.77, 2753.74, B)
  const p = E(t, 2726.16, 2732.67)
  const f = E(t, 2731.53, 2737.69)
  const a = E(t, 2739.64, 2743.38)

  const d = 960 - 387 * a,
    u = 490
  const x1 = d - 174,
    x2 = d + 130
  eq('al eq', x1, u, 97, t, 2706.34, 2711.72)
  put('rs', x2, u - 96, 89, t, 2711.96, 2714.81)
  const lineP = E(t, 2710.7, 2712.2)
  line(x2 - 148, u, x2 - 148 + 296 * lineP, u, W, 4, lineP)
  put('sigmaH', x2 - 48, u + 126, 78, t, 2715.4, 2717.32)
  put('rj', x2 + 75, u + 126, 84, t, 2717.49, 2719.44)
  put('mm', x2 - 48, u + 46, 49, t, 2716.19, 2717.48, 1 - p)
  put('from1', x2 - 48, u + 206, 49, t, 2716.74, 2718.26, 1 - p)
  put('fromS', x2 - 48, u + 206, 53, t, 2731.59, 2737.11)
  if (p > 0 && p < 1) {
    const z = win(p, 0.02, 0.98, 0.28)
    if (z) line(x2 - 124, u + 235, x2 + 28, u + 178, O, 4, z)
  }
  if (f) under({ x: x2 - 48, y: u + 206, w: 147, h: 56 }, t, 2736.26, 2740.54, O)
  const z = sequence('sumS al eq one', 1390, 496, 82, t, [
    [2741.35, 2743.82],
    [2743.56, 2744.96],
    2744.85,
    2745.23
  ])
  under(bounds(z), t, 2754.02, 2758.75, G)
}
function shared(t) {
  const sw = E(t, 2776.49, 2778.42),
    k = E(t, 2780.07, 2785.78)
  const swap = E(t, 2789.04, 2791.73) - E(t, 2809.45, 2811.87) + E(t, 2812.25, 2814.08)
  const expanded = E(t, 2803.55, 2806.99)
  const step = E(t, 2818.52, 2823.45)
  const x = 960,
    y = 430
  const shared = 1 - step
  vector(x, 745, 374, 48, L, 1)
  put('input', x, 816, 65)
  vector(x, 108, 374, 48, B, 1)
  put('outm', x, 50, 56)
  const xs = [300, 615, 944, 1269, 1590]
  for (let j = 0; j < 5; j++) {
    const q = xs[j],
      first = j === 0
    if (j === 3) {
      put('dots', q, y, 74)
      continue
    }
    if (j === 4) {
      expert(t, q, y, 'k', 1.07, -2, -1, 1 - E(sw, 0, 0.53))
      expert(t, q, y, 'm', 1.07, -2, -1, E(sw, 0.53, 1))
    } else expert(t, q, y, j, 1.07)
    const a = j === 0 ? k * shared : j === 1 ? 1 - swap : j === 2 ? swap : 0
    const col = first ? C : O
    if (a) {
      bezier(x + (q - x) * 0.25, 697, q, 528, a, col, (j - 2) * 17, a)
      bezier(q, 329, x + (q - x) * 0.25, 154, a, col, (2 - j) * 17, a)
    }
  }
  const l = shared * k
  if (l) {
    quad(300, y, 232, 192, l, C)
    note('Shared', 211, 262, 52, C, t, 2780.9, 2784.69, l * (1 - E(expanded, 0, 0.46)))
    note('English', 211, 262, 52, C, t, 2805.04, 2807.7, l * E(expanded, 0.45, 1))
  }
  note('DeepSeek-V3', 1502, 223, 53, W, t, 2794.01, 2796.94, win(t, 2793.43, 2801.13, 1.44))
}
function draw(t) {
  const a = win(t, 2500.04, 2512.81, 3.41)
  if (t < 2509.14) scope(1 - E(t, 2506.66, 2509.14), () => align(a, -1, () => g.many(t)))
  if (t >= 2503.7 && t < 2543.49) scope(1 - E(t, 2538.22, 2543.42), () => align(a, 1, () => router(t)))
  if (t >= 2538.42 && t < 2680.98) routing(t)
  if (t >= 2656.66 && t < 2774.22) {
    const p = win(t, 2768.9, 2777.62, 2.88)
    scope(1 - E(t, 2771.74, 2774.22), () => align(p, -1, () => weighted(t)))
  }
  if (t >= 2770.35)
    scope(E(t, 2770.35, 2772.01), () => align(win(t, 2768.9, 2776.95, 2.88), 1, () => shared(t)))
}
module.exports = { init, draw, shared }
