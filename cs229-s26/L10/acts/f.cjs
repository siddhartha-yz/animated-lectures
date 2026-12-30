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
  cross,
  loop,
  plot,
  curve,
  tip,
  scheduled,
  arc,
  pair,
  steps,
  ratio,
  bell,
  scatter,
  pts
} = require('./posterior.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log } = Math
const km = require('../../L09/acts/kmeans.json')
// Match the notation of the slide (including f_i) with notes §11.4.
// The derivative of the quadratic in mu has a minus sign. We show both
// minus signs cancelling before we set the whole expression to zero.
async function init() {
  await load({
    fTop: [T`P(x^{(i)},z;\theta)`, W, -0.14],
    fBottom: [T`Q^{(i)}(z)`, C, 0.09],
    fmax: ['\\underset{\\theta}{\\max}', Y, 0.17],
    fi: ['f_i(\\theta)', C, 0.01],
    fp: ['P(x^{(i)},z;\\theta)', W],
    fcond: ['P(x^{(i)}\\mid z^{(i)})', G],
    fprior: ['P(z^{(i)})', P],
    fjoint: ['P(x^{(i)},z^{(i)};\\theta)', W],
    fN: ['\\mathcal N', W],
    sim: ['\\sim', W],
    fmargin: ['P(x^{(i)};\\theta)', G],
    fz: ['z^{(1)},\\ldots,z^{(n)}', P],
    fGD: ['\\nabla_\\theta', O, 0.03],
    fJ: ['J(C,\\mu)', P],
    fnorm: ['\\lVert x^{(i)}-\\mu^{(C^{(i)})}\\rVert^2', W, -0.05],
    fQ: ['Q^{(i)}(z^{(i)}\\!=\\!j)', C],
    fsj: ['\\sum_j', W, 0.22],
    fg: ['\\nabla_{\\mu_j}', Y, 0.11],
    fn: ['\\frac{1}{(2\\pi)^{d/2}|\\Sigma_j|^{1/2}}', L, 0.08],
    fexp: ['\\exp', W, 0.09],
    fl: ['\\bigl\\{', W],
    fr: ['\\bigr\\}', W],
    fhalf: ['\\tfrac12', W],
    fmn: ['-\\tfrac12', W],
    f2: ['(-2)', O],
    fT: ['(x^{(i)}-\\mu_j)^T', W, -0.04],
    fS: ['\\Sigma_j^{-1}', L],
    fu: ['(x^{(i)}-\\mu_j)', W],
    fm: ['\\mu_j', Y, 0.09],
    fLP: ['\\Big(', W],
    fRP: ['\\Big)', W],
    fLB: ['\\Big[', W],
    fRB: ['\\Big]', W],
    ff: ['\\textstyle\\sum_{i=1}^n', W, 0.1],
    ffix: ['\\operatorname{rank}', W],
    fd: ['d', W],
    fimp: ['\\Longrightarrow', W],
    iff: ['\\iff', W],
    fzero: ['0', W],
    flam: ['\\lambda', Y, -0.07],
    fgp: ['\\nabla_{\\phi_j}', P, 0.1],
    fzcond: ['P(z^{(i)}=j\\mid x^{(i)};\\theta^{(t)})', G, -0.04],
    fem: ['\\mathrm{EM}', Y],
    fkl: ['\\mathcal N(\\mu_j,\\Sigma_j)', L]
  })
}
function objective(t, y, s, a, d, A = 1) {
  const left = row('fmax sumi sumz qiz log', 736, y, s, 947)
  const f = ratio(t, 1460, y, s - 0.5, 'fTop', 'fBottom', a + 0.52 * d, a + d, A, 611)
  const dx = 1460 - f.w / 2 - 20 - (left[4].x + left[4].w / 2)
  left.forEach(p => (p.x += dx))
  render(left, t, a, a + 0.73 * d, A)
  const u = left[2].x - left[2].w / 2,
    v = f.x + f.w / 2
  const b = E(t, a + d - 0.46, a + d + 0.56)
  brace((u + v) / 2, y + 108, (v - u) * b, 39, C, b * A)
  const fi = put('fi', (u + v) / 2, y + 203, 65, t, a + d + 0.04, a + d + 1.31, A)
  return { left, fi, f }
}
function model(t, a, d, A = 1) {
  const joint = eq('fjoint eq fcond fprior', 960, 515, 69, t, a, a + d * 0.58, A)
  const x = row('xi bar zj sim fN left mean comma cov right', 637, 706, 66, 940)
  x[0].x -= 21 * win(t, 2551.43, 2561.39, 1.12)
  render(x, t, a + 0.42 * d, a + 0.81 * d, A)
  const f = eq('fj eq pzj', 1465, 706, 66, t, a + 0.75 * d, a + d, A, 615)
  under(bounds(x, 0, 2), t, 2551.81, 2560.21, R)
  mark({ ...x[0], h: x[0].h + 22 }, t, 2552.68, 2560.13, R, 15)
  under(bounds(x, 4), t, 2555.34, 2560.16, R)
  under(bounds(f), t, 2558.41, 2562.24, R)
  return { joint, x, f }
}
function surrogate(t) {
  const x = 172,
    y = 620,
    w = 958,
    h = 418,
    a = E(t, 2477.18, 2479.49),
    b = E(t, 2480.23, 2482.76)
  const p = plot(x, y, w, h)
  p.axes(a)
  p.likelihood(a)
  p.lower(0, b, 0.33)
  scatter(...p.contact(0), b * 12, Y)
  const [X, V] = p.peak(0)
  line(X, V, X, mix(V, y, b), C, 3, b * 0.65)
  scatter(X, V, b * 8.3, C)
  put('ll', 686, 151, 69, t, 2478.85, 2480.28)
  put('low', 631, 541, 64, t, 2481.27, 2483.17)
  put('tt', p.contact(0)[0], y + 63, 57, t, 2479.84, 2481.06)
  put('tn', X + 61, y + 69, 57, t, 2482.1, 2483.76)
  const g = eq('fGD ll', 1495, 309, 78, t, 2483.51, 2486.47)
  const q = eq('arg low', 1495, 545, 78, t, 2479.94, 2483.04)
  under(bounds(q), t, 2484.34, 2488.96, C)
  under(g[0], t, 2486.16, 2490.28, O)
}
function hidden(t) {
  const u = E(t, 2495.51, 2497.69),
    v = E(t, 2502.12, 2505.18)
  const top = eq('ll eq sumi log fmargin', 960, 343 - 166 * u, 82, t, 2490.34, 2494.59)
  put('fz', 960, 490 - 132 * v, 75, t, 2496.09, 2499.61)
  under(top[4], t, 2494.76, 2499.03, G)
  const q = eq('qi left zj right', 960, 677 - 148 * v, 67, t, 2500.27, 2503.99, 1 - E(t, 2507.69, 2509.11))
  const b = eq('fmargin eq sumz fp', 960, 679, 72, t, 2507.19, 2511.15, 1 - E(t, 2515.66, 2517.21))
  under(top[0], t, 2504.98, 2508.64, O)
  frame(bounds(b, 2, 3), t, 2509.36, 2515.81, R, 12)
  under(b[2], t, 2511.91, 2515.84, P)
  const k = eq('fjoint eq fcond fprior', 960, 657, 69, t, 2516.47, 2520.51)
  under(k[2], t, 2518.08, 2522.83, G)
  under(k[3], t, 2519.56, 2522.83, P)
}
function least(t) {
  const q = eq('fJ eq sumi fnorm', 960, 118, 70, t, 2523.01, 2527.73, 1 - E(t, 2544.24, 2544.89))
  const x = 583,
    y = 786
  const pt = ([u, v]) => [x + (u - km.origin[0]) * 3.62, y + (v - km.origin[1]) * 3.3]
  axes(t, x, y, 808, 488, 2524.73, 2526.94)
  const m = E(t, 2533.52, 2535.72)
  const p = km.initial.map((v, i) => pt(v).map((z, j) => mix(z, pt(km.second[i])[j], m)))
  km.points.forEach((r, j) => {
    const k = km.groups[j],
      u = E(t, 2530.73 + j * 0.23, 2531.45 + j * 0.23)
    const [a, b] = pt(r),
      [l, h] = p[k]
    line(a, b, mix(a, l, u), mix(b, h, u), k ? R : C, 3.62, u * 0.77)
    scatter(a, b, E(t, 2526.34 + j * 0.14, 2527.27 + j * 0.14) * 13, W)
    scatter(a, b, u * 13, k ? R : C)
  })
  p.forEach(([a, b], j) => cross(t, a, b, 19, j ? R : C, 2527.57 + 0.42 * j, 2528.45 + 0.42 * j))
  under(q[0], t, 2527.36, 2531.29, R)
  under(q[3], t, 2532.19, 2536.71, G)
}
function intro(t) {
  if (t < 2478.43) {
    const A = 1 - E(t, 2476.76, 2478.43)
    objective(t, 164, 69, 2456.44, 4.53, A)
    model(t, 2462.41, 7.73, A)
  }
  per(t, 2476.99, 2491.35, surrogate, 1)
  per(t, 2490.43, 2523.48, hidden, 0.69)
  per(t, 2522.97, 2545.82, least, 0.89)
  if (t > 2544.76) {
    const A = 1 - E(t, 2564.53, 2565.51)
    objective(t, 164, 69, 2544.9, 3.49, 1 - E(t, 2563.64, 2564.72))
    model(t, 2549.14, 4.77, A)
  }
}
// A large horizontal fraction is laid out in short parts. The same row of
// quadratic-form terms is reused after eliminating the constant terms.
function full(t) {
  const lift = E(t, 2588.33, 2596.25)
  const y = 404 - 225 * lift
  const a = eq('fi eq fsj wx log', 421, y, 65, t, 2565.21, 2567.21, 1, 665)
  const p = 'fn fexp fl fmn fT fS fu fr fj'
  const x = 1271,
    w = 1023
  const z = row(p, x, y - 72, 60, w)
  const split = win(t, 2582.24, 2590.15, 1.22)
  z.forEach((v, i) => {
    v.x += split * (i === 8 ? 21 : -5)
  })
  render(z, t, 2567.09, 2571.67)
  const v = E(t, 2568.34, 2570.39)
  line(x - w / 2 - 13, y, x - w / 2 - 13 + (w + 26) * v, y, W, 3.4, v)
  const q = put('wx', x, y + 68, 69, t, 2570.42, 2571.84)
  const h = { x, y, w: w + 33, h: 253 }
  if (t < 2597.5) {
    const b = eq('wx eq fQ', 960, 126 - 35 * lift, 71, t, 2564.18, 2566.61, 1 - E(t, 2587.83, 2590.97))
    under(bounds(z, 0, 7), t, 2577.19, 2583.52, L)
    frame(bounds(z, 0, 7), t, 2583.51, 2588.91, R, 11)
  }
  frame(q, t, 2614.49, 2628.33, R, 5)
  frame(h, t, 2615.52, 2628.32, R, 19)
  // The pen strokes occur at different instants, including the second pass
  // across the normalizing constant and the instructor's correction.
  function cut(p, a, d, up = true) {
    const u = E(t, a, a + d),
      l = p.x - p.w * 0.5 - 5,
      r = p.x + p.w * 0.5 + 9
    const y = p.y + (0.41 * p.h + 8) * (up ? 1 : -1)
    line(l, y, mix(l, r, u), mix(y, 2 * p.y - y, u), R, 5, u * (1 - E(t, 2670.98, 2672.09)))
  }
  cut(a[4], 2664.08, 0.59)
  cut(z[1], 2664.69, 0.54)
  cut(z[0], 2666.64, 0.76)
  cut(z[0], 2667.49, 0.64, false)
  cut(z[0], 2668.65, 0.73, true)
  frame(q, t, 2675.39, 2681.14, R, 5)
  under(a[3], t, 2672.54, 2679.89, G)
  under(z[8], t, 2683.94, 2686.85, R)
  return { a, z, q }
}
function average(t, x, y, s, a, d) {
  const left = eq('mean eq', x - (216 * s) / 68, y, s, t, a, a + 0.23 * d)
  const X = x + (79 * s) / 68,
    W0 = (386 * s) / 68
  const u = eq('ff wx xi', X, y - (62 * s) / 68, s, t, a + 0.11 * d, a + 0.55 * d, 1, W0 - 11)
  const k = E(t, a + 0.38 * d, a + 0.57 * d)
  line(X - W0 / 2, y, X + W0 * (k - 0.5), y, W, 3.5, k)
  const v = eq('ff wx', X, y + (65 * s) / 68, s, t, a + 0.5 * d, a + d)
  return { left, u, v, br: { x, y, w: (591 * s) / 68, h: (236 * s) / 68 } }
}
function setup(t) {
  const h = E(t, 2564.16, 2564.87)
  scope(h, () => full(t))
  if (t < 2597.5) return
  const a = eq('fg sumi fi eq fzero', 960, 435, 73, t, 2598.27, 2606.97)
  under(a[0], t, 2603.08, 2608.46, Y)
  mark(a[0], t, 2611.68, 2616.33, R, 16)
  under(a[2], t, 2614.67, 2619.14, R)
  const r = average(t, 960, 711, 73, 2619.93, 2624.31 - 2619.93)
  frame(r.br, t, 2622.48, 2628.02, R)
  frame(r.br, t, 2636.1, 2641.72, R)
  under(a[0], t, 2639.18, 2644.17, Y)
  under(bounds(a), t, 2653.04, 2659.31, R)
}
function firstDeriv(t) {
  const out = E(t, 2694.53, 2698.61)
  scope(1 - E(t, 2694.53, 2696.25), () => full(t))
  const y = 489 - 341 * out
  const seq = row('fg sumi fi eq sub sumi wx fhalf fg fLP fT fS fu fRP', 960, y, 65, 1684)
  seq.forEach((p, j) => (p.x += j <= 6 ? -16 : 16))
  const a = row('fg sumi fi eq fzero', 960, 435, 73)
  const q = E(t, 2659.81, 2662.95)
  if (q < 1) {
    scope(1 - E(t, 2659.81, 2661.72), () => average(t, 960, 711, 73, -3, 1))
    for (let i = 0; i < 4; i++) move(a[i], seq[i], q)
    item(a[4], 1, -1, 0, 1 - q)
  } else render(seq.slice(0, 4))
  const times = [2664.54, 2662.36, 2663.09, 2665.21, 2663.32, 2667.93, 2670.59, 2670.84, 2670.98, 2671.49]
  seq.slice(4).forEach((p, i) => {
    if (i < 6 || i === 9) item(p, t, times[i], times[i] + 1.59)
  })
  if (t > 2668.54) {
    const u = E(t, 2668.75, 2671.49)
    const from = row('fn fexp fl fmn fT fS fu fr fj', 1271, 107, 60, 1023)
    for (let j = 0; j < 3; j++)
      move({ ...from[j + 4], y: 360 + from[j + 4].y - 107 }, seq[j + 10], u, 0, E(t, 2668.84, 2669.78))
  }
  under(seq[1], t, 2661.2, 2664.22, R)
  under(seq[6], t, 2672.54, 2676.17, G)
  frame(bounds(seq, 7, 13), t, 2687.56, 2694.99, R, 17)
  if (t > 2673 && t < 2694.7) {
    const q = eq(
      'fg log left fj right eq fzero',
      540,
      731,
      54,
      t,
      2673.02,
      2675.32,
      1 - E(t, 2686.42, 2688.21)
    )
    const v = eq(
      'fg log left wx right eq fzero',
      1351,
      731,
      54,
      t,
      2676.34,
      2679.74,
      1 - E(t, 2686.42, 2688.21)
    )
    under(q[3], t, 2684.09, 2686.68, R)
    under(v[3], t, 2678.14, 2682.01, R)
  }
  return seq
}
function derive(t) {
  const a = firstDeriv(t)
  if (t < 2698.64) return
  const cancel = 1 - E(t, 2702.1, 2702.98),
    u = E(t, 2702.92, 2704.64),
    v = E(t, 2737.01, 2740.46)
  const y = 428
  const b = row('eq sub sumi wx fhalf f2 fS fu', 960, y, 75, 1453)
  const z = row('eq sumi wx fS fu', 960, y, 75)
  z.forEach((p, i) => (p.x += [-56, -56, -22, 14, 42][i]))
  const dest = row('eq fS sumi wx fu', 960, y, 75)
  if (t < 2704.64) {
    for (const [i, j] of [
      [3, 0],
      [4, 1],
      [5, 2],
      [6, 3],
      [7, 4],
      [11, 6],
      [12, 7]
    ]) {
      const q = E(t, 2698.81, 2700.96)
      const h = [0, -1, 1, 2, -1, -1, 3, 4][j]
      const target = h < 0 ? b[j] : z[h]
      const p = { ...b[j], x: mix(b[j].x, target.x, u) }
      if (q < 1) move(a[i], p, q, 0, E(q, 0.67, 0.95))
      else item(p, 1, -1, 0, h < 0 ? cancel : 1)
    }
    item(b[5], t, 2700.17, 2701.66, cancel)
    under(b[1], t, 2701.42, 2702.88, O)
    under(bounds(b, 4, 5), t, 2701.44, 2702.88, O)
  } else {
    // Pass the inverse below the sum: there is only a narrow gap above.
    z.forEach((p, i) => {
      const goal = dest[[0, 2, 3, 1, 4][i]]
      if (i !== 3) return move(p, goal, v)
      const dip = 213 * E(v, 0, 0.18) * (1 - E(v, 0.85, 1))
      put(p.k, mix(p.x, goal.x, E(v, 0.13, 0.82)), p.y + dip, p.s)
    })
    mark({ ...z[3], h: z[3].h + 27 }, t, 2705.28, 2712.82, R, 17)
    under(z[3], t, 2708.01, 2712.76, R)
    under(bounds(z, 2), t, 2720.04, 2729.13, R)
    mark({ ...z[2], h: z[2].h + 24 }, t, 2720.94, 2729.52, R, 17)
    under(bounds(dest, 1), t, 2741.43, 2745.03, R)
  }
  const r = win(t, 2713.14, 2719.83)
  if (r > 0)
    scope(r, () => {
      const q = eq('xi bar zj sim fN left mean comma cov right', 960, 710, 73, t, 2713.14, 2716.34)
      under(q[8], t, 2716.11, 2719.61, L)
      under(q[2], t, 2716.94, 2719.61, P)
    })
  const w = win(t, 2728.14, 2736.41)
  if (w > 0)
    scope(w, () => {
      const q = eq('wx eq fzcond', 960, 706, 72, t, 2728.16, 2731.92)
      under(q[0], t, 2731.31, 2734.92, G)
    })
}
function finish(t) {
  // The inverse is independent of i and moves to the left of the sum.
  // At the student's "zero", rotate the same terms into the stationarity
  // equation. The lower row still shows the target before the reply.
  const u = E(t, 2745.22, 2748.19),
    v = E(t, 2768.87, 2771.27)
  const top = row('fg sumi fi eq sub sumi wx fhalf fg fLP fT fS fu fRP', 960, 148, 65, 1684)
  top.forEach((p, j) => (p.x += j <= 6 ? -16 : 16))
  const left = row('fg sumi fi eq fzero', 960, 104, 59)
  const old = row('eq fS sumi wx fu', 960, 428, 75)
  const r = row('fS sumi wx fu eq fzero', 960, 381 - 72 * v, 63)
  r[0].x -= 35
  if (t > 2814.52) {
    const g = E(t, 2814.62, 2815.73)
    scope(1 - g, () => {
      render(left)
      render(r)
      eq('sumi wx fu eq fzero', 960, 508, 49)
    })
    scope(1 - E(t, 2816.11, 2817.01), () => average(t, 960, 727, 68, 2748.35, 2.2))
    return
  }
  if (u < 1) {
    const slide = E(t, 2745.85, 2748.19)
    top.forEach((p, j) => (j < 4 ? move(p, left[j], slide) : item(p, 1, -1, 0, 1 - E(t, 2745.18, 2745.85))))
    old.forEach((p, j) => (j ? move(p, r[j - 1], u) : item(p, 1, -1, 0, 1 - E(t, 2745.17, 2745.94))))
  } else {
    render(left.slice(0, 4))
    render(r.slice(0, 4))
  }
  const ease = E(t, 2745.85, 2748.19)
  const delta = (1 - u) * (old[4].x + old[4].w / 2 - r[3].x - r[3].w / 2)
  // Keep one zero throughout both multiplications. The new covariance
  // enters the gap left behind; no cover-up or second zero is needed.
  const push = E(t, 2763.92, 2764.76) * (1 - E(t, 2768.3, 2769.44))
  const z0 = { ...r[5], x: r[5].x + 110 * push + delta, y: r[5].y + 47 * (1 - u) }
  render([{ ...r[4], x: r[4].x + delta, y: z0.y }, z0], t, 2746.39, 2748.62)
  item(
    { ...left[4], x: left[4].x + (top[3].x - left[3].x) * (1 - ease), y: left[4].y + 44 * (1 - ease) },
    t,
    2745.85,
    2746.68
  )
  const lower = average(t, 960, 727, 68, 2748.35, 2.2)
  const a = bounds(r)
  arc(
    t,
    a.x + a.w / 2 + 33,
    a.y,
    lower.br.x + lower.br.w / 2 + 47,
    lower.br.y,
    2755.62,
    1.69,
    R,
    164,
    1 - E(t, 2761.45, 2762.23)
  )
  mark(r[0], t, 2766.82, 2786.3, R, 12)
  frame(bounds(r, 1, 3), t, 2770.22, 2786.22, R, 13)
  under(bounds(r, 1, 3), t, 2777.05, 2785.49, R)
  if (t >= 2762.91) {
    const z = r[0].x - r[0].w / 2
    const h = E(t, 2767.19, 2770.41)
    put('cov', z - 65, r[0].y, 64, t, 2763.07, 2765.26, 1 - h)

    // Draw the factor on the right as a copy, then simplify Sigma_j 0.
    put('cov', r[5].x + 21, r[5].y, 62, t, 2764.54, 2765.97, 1 - E(t, 2767.19, 2768.33))
    const q = eq('sumi wx fu eq fzero', 960, 508, 49, t, 2770.65, 2773.64)
    frame(bounds(q), t, 2781.11, 2785.51, R, 13)
    frame(bounds(lower.v), t, 2783.11, 2786.24, R, 7)
    under(q[1], t, 2797.49, 2801.95, G)
    under(r[2], t, 2798.02, 2801.64, G)
    under(lower.u[1], t, 2798.42, 2802.33, G)
    under(lower.v[1], t, 2798.62, 2802.33, G)
  }
  const z = win(t, 2768.38, 2780.22)
  if (z > 0)
    scope(z, () => {
      const q = eq('ffix left cov right eq fd', 1466, 104, 52, t, 2768.5, 2770.38)
      under(bounds(q), t, 2775.49, 2779.62, L)
    })
  frame(lower.br, t, 2802.43, 2812.28, R, 16)
}
function lagrange(t) {
  const w = E(t, 2826.34, 2827.23),
    v = E(t, 2833.73, 2836.11),
    u = E(t, 2878.88, 2880.77)
  const q = row('mean comma var comma fj', 960, 289 - 153 * v, 96 - 16 * v)
  q[4].x += 19 * win(t, 2849.63, 2858.18, 1.18)
  render(q, t, 2815.64, 2819.73, 1 - u)
  const m = eq('fsj fj eq one', 960, 581 - 254 * v, 71, t, 2827.32, 2829.46, 1 - u)
  if (t < 2828.61) scope(1 - w, () => eq('fg sumi fi eq fzero', 960, 573, 79, t, 2818.35, 2821.54))
  under(q[0], t, 2819.17, 2823.48, Y)
  under(q[2], t, 2820.29, 2823.48, L)
  under(q[4], t, 2821.17, 2823.48, P)
  const a = win(t, 2835.57, 2847.64) + win(t, 2871.28, 2878.53)
  if (a > 0)
    scope(a, () => {
      note('Lagrange multipliers', 960, 505, 59, Y, t, 2835.71, 2838.25)
      under({ x: 960, y: 505, w: 538, h: 52 }, t, 2841.49, 2846.48, R)
      under({ x: 960, y: 505, w: 538, h: 52 }, t, 2871.42, 2878.72, R)
    })
  const s = row('fgp fLB sumi fi plus flam fLP fsj fj sub one fRP fRB', 960, 685 - 89 * u, 73)
  s.forEach((p, i) => (p.x += i > 5 ? 19 : i === 5 ? 0 : -19))
  render(s, t, 2841.54, 2845.92, 1 - E(t, 2887.44, 2888.42))
  mark(s[5], t, 2843.17, 2847.69, R, 10)
  mark(q[4], t, 2850.86, 2856.81, R, 14)
  under(bounds(m), t, 2851.93, 2857.61, R)
  under({ ...bounds(s, 5, 11), y: s[7].y + 8 }, t, 2858.59, 2863.71, Y)
  if (t > 2863.45 && t < 2871.31) {
    const A = win(t, 2863.45, 2871.31)
    scope(A, () => {
      note('TA notes', 960, 505, 52, W, t, 2863.55, 2864.81)
      under({ x: 960, y: 505, w: 202, h: 55 }, t, 2865.14, 2870.79, R)
    })
  }
  frame(bounds(s), t, 2872.13, 2878.33, R, 28)
  if (t > 2878.37) {
    const a = win(t, 2878.37, 2889.19, 0.46)
    scope(a, () => {
      const b = eq('tn eq arg low', 960 + 492 * E(t, 2886.23, 2888.57), 256, 84, t, 2880.11, 2882.86)
      frame({ ...bounds(b), h: bounds(b).h + 18 }, t, 2881.02, 2884.16, R)
      under(s[0], t, 2883.35, 2886.43, P)
    })
  }
}
function recap(t) {
  const x = 126,
    y = 710,
    w = 968,
    h = 486
  const p = plot(x, y, w, h)
  p.axes(E(t, 2887.71, 2889.47))
  p.likelihood(E(t, 2888.14, 2891.19))
  p.lower(0, E(t, 2891.42, 2894.17), 0.29)
  const c = p.contact(0),
    u = p.peak(0),
    v = p.contact(1)
  const z = E(t, 2922.2, 2924.4)
  const l = put('ll', 640, 165, 66, t, 2889.55, 2891.65)
  put('low', 571, 608, 61, t, 2891.87, 2894.32)
  const a = eq('ll ge low', 1468, 225, 70, t, 2895.36, 2898.8, 1, 671)
  under(a[1], t, 2897.84, 2900.3, Y)
  scatter(...c, E(t, 2898.84, 2900.18) * 12, Y)
  put('tt', c[0], 791, 61, t, 2899.08, 2901.43)
  line(c[0], c[1] + 16, c[0], y, Y, 3.75, E(t, 2899.08, 2900.82) * 0.7)
  const q = pair(t, 1454, 470, 56, 2900.88, 3.78, 1, 720)
  under(bounds(q, 2), t, 2904.38, 2909.76, G)
  frame(bounds(q), t, 2910.12, 2915.61, R)
  under(q[8], t, 2917.84, 2921.91, Y)
  eq('tn eq arg low', 1454, 671, 60, t, 2921.42, 2924.17, 1, 711)
  scatter(...u, z * 11, C)
  line(u[0], u[1], u[0], y, C, 3.55, z * 0.68)
  put('tn', u[0] + 57, 791, 61, t, 2923.64, 2925.41)
  p.lower(1, E(t, 2924.31, 2926.71))
  scatter(...v, E(t, 2924.26, 2926.05) * 11, R)
  put('lnt', 773, 595, 55, t, 2925.19, 2927.24)
}
function draw(t) {
  if (t < 2565.52) intro(t)
  if (t >= 2563.63 && t < 2659.81) setup(t)
  if (t >= 2659.81 && t < 2745.06) derive(t)
  if (t >= 2745.06 && t < 2817.09) finish(t)
  if (t >= 2815.39 && t < 2889.22) lagrange(t)
  if (t >= 2887.63) recap(t)
}
module.exports = { init, draw }
