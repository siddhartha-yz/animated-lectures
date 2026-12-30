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
  at,
  view,
  bezier,
  frac,
  transit,
  seeded,
  gauss
} = require('./process.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const { tile, chain, signals, pos, names } = require('./samples.cjs')
const { U, closed, defn, eterm } = require('./unroll.cjs')
const kap = 'xt eq sbr x0 plus kappa noise'
const dterms = {
  kappa: ['\\kappa', Y],
  kap2: ['\\kappa^2', Y, -0.08],
  rest: ['1-\\bar\\alpha_t', L],
  eqtail: ['(1-\\bar\\alpha_t)', L],
  cond: ['\\mathrm{Law}_q(x_t\\mid x_0)', C],
  marg: ['\\mathrm{Law}_q(x_t)', C],
  uhnext: ['\\hat\\epsilon_{t+1}', L],
  almost: ['1-10^{-2}', Y, -0.08],
  ut: ['\\epsilon_{t+1}', L, 0.06],
  nb: ['\\beta_s', P, 0.09],
  uprod: ['\\prod_{r=s+1}^t\\alpha_r', G],
  teq: ['t\\to\\infty', W],
  longto: ['\\longrightarrow', W],
  fb: ['\\beta_{t+1}', P, 0.09],
  eover: ['\\epsilon_1,\\ldots,\\epsilon_{t-1}', L],
  now: ['\\epsilon_t', Y],
  nxt: ['\\epsilon_{t+1}', Y]
}
async function init() {
  await load({ ...U, ...dterms })
}
function seam(t = 0) {
  const s = ['ufirst', 'usecond', 'dots', 'ue', 'eps'].map((k, i) => put(k, 480 + 240 * i, 544, 75))
  const a = ['uh0', 'uh1', 'dots', 'uhp', 'noise'].map((k, i) => put(k, 480 + 240 * i, 762, 75))
  for (const [i, j] of [
    [0, 0],
    [0, 1],
    [1, 1],
    [3, 3],
    [3, 4],
    [4, 4]
  ])
    bezier(s[i].x, 611, a[j].x, 697, 1, i === j ? C : Y)
}
function limit(t) {
  const { hl, span, u, draw, add, box, circle } = view(t)
  const h = u(446, 449.18),
    k = u(452, 453.62),
    r = u(455, 456.18),
    a = u(465, 466.7),
    j = u(474, 475.12)
  const p = eq(defn, 960, 129, 58, t, -2, -1, 1 - E(h, 0, 0.5))
  const v = eq(closed, 960, 325 - 169 * h, 78, t, -2, -1, 1 - j)
  scope(1 - u(437, 438.31), () => seam(t))
  hl(v[2], 439, 440.18, G)
  hl(bounds(v, 5), 440.01, 441.11, L)
  const A = eq('alph ilim zero', 960, 574 - 207 * h, 71, t, 1391.55, 1396.94, 1 - r)
  hl(bounds(p, 2), 443, 446, G)
  hl(A[0], 449.06, 450.17, G)
  const B = add('alp eq almost', 960, 745, 64, 445.19, 445.96, 1 - h)
  if (t > 1412.5 && r < 1)
    scope(1 - E(r, 0, 0.51), () => {
      const a = row(closed, 960, 612, 76),
        times = [1414.1, 1415.07, 1415.49, 1417.74, 1419.15, 1419.64, 1421.91, 1423.7]
      a.forEach((p, i) => item(p, t, times[i], times[i + 1]))
      hl(a[5], 452.52, 454.16, L)
      hl(a[2], 454.01, 455.92, G)
      add('sremain to one', 1375, 782, 61, 452.73, 453.87)
      add('sbr to zero', 555, 782, 61, 454.11, 454.88)
    })
  const z = eq('marg ilim normal', 960, 765 - 301 * r, 68, t, 1429.72, 1435.31, E(r, 0.52, 1) * (1 - j))
  const w = row('cond ilim normal', 960, 708, 68)
  item(w[0], t, 1449.04, 1453.31, 1 - j)
  item(w[2], t, 1460.33, 1464.91, 1 - j)
  put('longto', w[1].x, 708, 74, t, 1453.35, 1455.1, 1 - j)
  put('teq', w[1].x, 650, 41, t, 1465.11, 1469.15, 1 - j)
  hl(z[0], 461.07, 462.38, C)
  hl(w[0], 462.14, 464.97, C)
  hl(z[1], 465.01, 470.89, Y)
  hl(w[1], 465.01, 470.89, Y)
  if (t > 1484) {
    const q = add('xT sim normal', 960, 305, 103, 474.04, 475.87)
    hl(q[0], 476, 479.69, C)
  }
}
function dependence(t) {
  const { u, hl, txt, add, draw, span } = view(t)
  const k = u(481, 482.21),
    fade = u(493, 495)
  eq('xT sim normal', 960, 305, 103, t, -2, -1, 1 - k)
  const p = eq(closed, 960, 169, 76, t, 1505.22, 1510.8)
  hl(p[6], 482, 485.84, L)
  const a = add('uhp comma noise comma uhnext', 960, 351, 72, 485.16, 487.98, 1 - E(fade, 0, 0.46))
  hl(bounds(a), 488, 489.88, L)
  if (t > 1518)
    scope(1 - E(fade, 0, 0.46), () => {
      // Shared source noise up to t-1, then one new independent increment
      // per column. Highlight the common prefix rather than 3 unrelated bells.
      const x = [440, 648, 856, 1064, 1272]
      for (let i = 0; i < 3; i++) {
        const f = E(t, 1518.76 + i * 0.64, 1520.21 + i * 0.66)
        const y = 513 + 123 * i
        put(['uhp', 'noise', 'uhnext'][i], 267, y, 61, t, -2, -1, f)
        put('sim', 1484, y, 56, t, 1526 + i * 0.32, 1526.41 + i * 0.38)
        put('normal', 1667, y, 53, t, 1526.26 + i * 0.51, 1527.41 + i * 0.51)
        const b = x[i + 2]
        line(x[0], y, b, y, C, 3.7, f)
        for (let j = 0; j <= i + 2; j++) {
          const name = ['ufirst', 'dots', 'ue', 'eps', 'ut'][j]
          disk(x[j], y, 77, K, f)
          put(name, x[j], y, 60, t, 1519.15 + j * 0.51 + i * 0.45, 1519.95 + j * 0.45 + i * 0.58)
        }
      }
      boxPrefix(t)
    })
  if (fade > 0)
    scope(E(fade, 0.54, 1), () => {
      const a = eq(eterm + ' eq sremain noise', 960, 477, 66)
      hl(bounds(a, 0, 2), 497.73, 500.35, L)
      hl(bounds(a, 4), 500.34, 502.21, L)
      const b = eq('unoise nb uprod eq rest', 960, 756, 65, t, 1565.5, 1574.11)
      hl(bounds(b, 1, 2), 507, 509.87, Y)
    })
}
function boxPrefix(t) {
  frame({ x: 648, y: 638, w: 567, h: 325 }, t, 1529.43, 1533.41, Y, 11)
}
function solve(t) {
  const { u, hl, add, span, circle, txt, draw } = view(t)
  const p = E(t, 1584.35, 1586.22),
    s = u(517, 520.02),
    q = E(t, 1625.42, 1626.47)
  const y = 169 + 133 * p
  const A = row(closed, 960, y, 76 + 2 * p)
  const chosen = row(kap, 960, 302, 78)
  const prev = eq('cx0 eq ci impl cx eq ci', 960, 120, 65, t, 1584.67, 1596.27)
  hl(prev[0], 515.01, 516.09, G)
  hl(prev[4], 515.01, 516.09, C)
  if (s === 0) {
    render(A)
    hl(A[5], 516, 517.01, Y)
  } else {
    const query = row('xt eq sbr x0 plus question noise', 960, 302, 78)
    if (q === 0) {
      // Give the old root room to leave before the noise term slides in.
      item(A[5], 1, -2, -1, 1 - E(s, 0, 0.2))
      for (const i of [0, 1, 2, 3, 4, 6]) move(A[i], query[i], E(s, 0.18, 1))
      item(query[5], s, 0.68, 1)
    } else
      transit(query, chosen, q, [
        [0, 0],
        [1, 1],
        [2, 2],
        [3, 3],
        [4, 4],
        [6, 6]
      ])
    hl(query[5], 519.14, 522.68, Y)
    hl(chosen[5], 523, 525.11, Y)
  }
  const b = row('cx eq alph cx0 plus kap2 ci', 960, 478, 65)
  const times = [1631.75, 1634.1, 1634.63, 1636.67, 1638.93, 1639.46, 1641.18, 1642.28]
  b.forEach((p, i) => item(p, t, times[i], times[i + 1]))
  hl(b[0], 528.01, 531.09, C)
  hl(b[3], 529.02, 531.09, C)
  const D = row('ci eq alph ci plus kap2 ci', 960, 644, 65)
  const r = E(t, 1648.78, 1654.11)
  if (r > 0) {
    for (const [i, j] of [
      [0, 0],
      [3, 3]
    ])
      put(
        'ci',
        mix(b[j].x, D[i].x, E(r, i === 0 ? 0 : 0.23, i === 0 ? 0.29 : 0.72)),
        mix(549, 644, E(r, i === 0 ? 0 : 0.23, i === 0 ? 0.29 : 0.72)),
        65,
        r,
        i === 0 ? 0 : 0.23,
        i === 0 ? 0.09 : 0.42
      )
    D.forEach((p, i) => {
      if (i !== 0 && i !== 3) item(p, r, i / 8, (i + 2) / 8)
    })
  }
  const F = eq('kap2 eq rest', 960, 799, 68, t, 1654.57, 1658.58)
  hl(F[2], 534.22, 535.57, Y)
}
function draw(t) {
  const { u } = view(t)
  if (t < 1504.46) limit(t)
  if (t >= 1504.46 && t < 1584.3) scope(1 - E(t, 1581.22, 1584.29), () => dependence(t))
  if (t >= 1581.22) scope(E(t, 1581.22, 1584.29), () => solve(t))
}
module.exports = { init, draw, dterms }
