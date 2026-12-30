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
const { fwd, rev } = require('./f.cjs')
const { path, plus, spline } = require('./g.cjs')
const H = {
  hd: ['\\mathrm dX(t)', C],
  hf: ['f(X(t),t)', G],
  dt: ['\\mathrm dt', G],
  hg: ['g(t)', P],
  dw: ['\\mathrm dW(t)', L],
  dbar: ['\\mathrm d\\bar W_\\tau', L],
  hx: ['X_t', W, 0.085],
  hxn: ['X_{t+1}', W, 0.085],
  hxdt: ['X_{t+\\mathrm dt}', W, 0.085],
  X0: ['X_0', G, 0.08],
  XT: ['X_T', C, 0.08],
  Y0: ['Y_0', C, 0.08],
  YT: ['Y_T', G, 0.08],
  Yt: ['Y_\\tau', Y, 0.08],
  XTt: ['X_{T-\\tau}', W, 0.1],
  dy: ['\\mathrm dY_\\tau', Y],
  nnf: ['-f(Y_\\tau,T-\\tau)', G],
  hgs: ['g(T-\\tau)^2', P, -0.075],
  hgr: ['g(T-\\tau)', P],
  der: ['\\partial_x', C, 0.09],
  hlog: ['\\log', C],
  htau: ['p_{T-\\tau}(Y_\\tau)', C],
  dtau: ['\\mathrm d\\tau', G],
  ht: ['\\tau', Y],
  lh: ['\\bigl(', W],
  rh: ['\\bigr)', W],
  score: ['\\partial_x\\log p_{T-\\tau}(Y_\\tau)', C]
}
const sde = 'hd eq hf dt plus hg dw'
const rev1 = 'dy eq lh nnf plus hgs der hlog htau rh dtau',
  rev2 = 'plus hgr dbar'
async function init() {
  await load(H)
}
function stable(t) {
  const { u, hl, span, txt, add, draw, box, circle } = view(t)
  const v = u(872, 874.76),
    h = u(884.1, 885.01),
    j = E(t, 2690.46, 2693.05)
  const y = mix(165, 115, v)
  const a = eq(plus, 960, y, 76 - 6 * v, t, -1, 0, 1 - E(j, 0, 0.42))
  path(t, 1 - v, { s: 0.18, offset: 45 })
  hl(bounds(a), 873, 874.66, C)
  const w = row(sde, 960, 405 - 219 * j, 77)
  const times = [
    [2636.12, 2639.45],
    [2639.73, 2640.28],
    [2640.42, 2646.66],
    [2646.88, 2647.72],
    [2648.29, 2648.8],
    [2648.83, 2650.49],
    [2650.56, 2654.27]
  ]
  w.forEach((p, i) => item(p, t, ...times[i]))
  const z = w[6]
  note('Brownian motion', z.x, w[0].y + 190, 49, L, t, 2655.66, 2662.03, 1 - h)
  bezier(z.x, z.y + 129, z.x, z.y + 75, u(877, 877.39), L, 0, 1 - h)
  hl(w[5], 879, 882.89, P)
  hl(a[5], 880.17, 882.81, P)
  hl(w[6], 883, 884.71, L)
  hl(bounds(w, 2, 3), 884, 889.04, G)
  hl(a[3], 885.05, 887.11, G)
  hl(bounds(a, 2, 3), 887.18, 889, G)
  hl(bounds(w, 5, 6), 889, 890.13, L)
  hl(bounds(w, 2, 3), 890, 891.18, G)
  hl(w[0], 891, 894.99, C)
  const b = row('hxn sub hx', 960, 574, 89),
    d = row('hxdt sub hx', 960, 574, 89)
  const r = u(895.47, 896.69)
  if (r === 0) render(b, t, 2692.07, 2696.17)
  else
    transit(b, d, r, [
      [1, 1],
      [2, 2]
    ])
  if (t < 2703.6) loop(t, 960, 574, bounds(b).w * 0.66, 98, 2696, 2697.44, C, 1 - E(t, 2701.4, 2703.36))
  if (t >= 2694) {
    bezier(894, 464, w[0].x + 53, 278, E(t, 2695.52, 2698.34), C, -65)
    hl(bounds(w, 2, 3), 900, 902.31, G)
    hl(bounds(w, 5, 6), 901, 902.31, L)
  }
}
function strip(t, A = 1) {
  const { u, hl, add, txt, draw, span } = view(t)
  scope(A, () => {
    const x = 387,
      y = 441,
      z = 1527
    put('X0', x, y, 82, t, 2757.44, 2759.73)
    put('XT', z, y, 82, t, 2761.58, 2763.16)
    put('Y0', z, 617, 82, t, 2767.14, 2769.08)
    put('YT', x, 617, 82, t, 2769.47, 2771.68)
    bezier(x + 112, y, z - 112, y, E(t, 2759.52, 2761.79), C)
    bezier(z - 112, 617, x + 112, 617, E(t, 2772.81, 2775.01), Y)
    const r = u(923, 924.52),
      f = u(922, 924.49)
    const u0 = mix(x + 111, z - 111, r),
      u1 = mix(z - 111, x + 111, r)
    if (f > 0 && r < 1) {
      disk(u0, y, 9.2, C, f)
      disk(u1, 617, 9.2, Y, f)
    }
  })
}
const firstStroke = [2793.21, 2794.54]
function reversal(t) {
  const { u, hl, add, txt, draw, span } = view(t)
  const p = u(903, 905.16),
    z = u(913, 914.6),
    v = u(926, 927.19)
  const a = eq(sde, 960, 186 - 61 * p, 77 - 8 * p, t, -1, 0, 1 - E(v, 0, 0.72))
  if (p < 1)
    scope(1 - p, () => {
      bezier(894, 464, a[0].x + 53, 278, 1, C, -65)
      eq('hxdt sub hx', 960, 574, 89)
    })
  const y = 514 + 147 * z
  note('Anderson (1982)', 960, y, 53, M, t, 2726.81, 2735.37, 1 - z)
  if (z > 0) strip(t, z * (1 - E(v, 0, 0.23)))
  eq('Yt eq XTt', 960, 789 - 644 * E(v, 0.22, 1), 71, t, 2775.31, 2779.34)
  scope(1 - E(v, 0.42, 0.72), () => hl(bounds(a), 926, 927.02, G))
  if (t > firstStroke[0]) item(row(rev1, 960, 434, 66, 1747)[0], t, ...firstStroke)
}
function formula(t, A = 1, lift = false) {
  const { u, hl, add, txt, draw, span } = view(t)
  const r = u(939, 941.52)
  const d = eq('Yt eq XTt', 960 + 425 * r, 145 + 122 * r, 71 - 11 * r)
  const m = eq(sde, 960 - 258 * r, 109, 59, t, -1, 0, E(r, 0.5, 1))
  const w = row(rev1, 960, 434 + 32 * r, 66, 1747)
  const n = row(rev2, 1185, 629 + 45 * r, 66)
  const clocks = [
    firstStroke,
    [2794.59, 2795.33],
    [2800.68, 2801.35],
    [2801.36, 2809.21],
    [2815.54, 2816.18],
    [2816.39, 2821.99],
    [2822.18, 2824.49],
    [2824.49, 2825.61],
    [2825.75, 2832.12],
    [2832.19, 2833.37],
    [2833.46, 2835.31]
  ]
  w.forEach((p, i) => {
    if (!lift || i < 6 || i > 8) item(p, t, ...clocks[i], A)
  })
  const low = [
    [2836.62, 2837.38],
    [2837.47, 2840.51],
    [2841.09, 2844.92]
  ]
  n.forEach((p, i) => item(p, t, ...low[i], A))
  hl(d[0], 936, 937.37, Y)
  under(bounds(w, 2), t, 2858.92, 2869.5, G)
  under(bounds(n, 1, 2), t, 2861.5, 2869.49, L)
  hl(n[2], 939, 940.89, L)
  hl(w[3], 940, 942.93, G)
  hl(bounds(w, 6, 8), 943, 945, C)
  return { w, n, d, m }
}
function adjacent(t) {
  const { u, hl, add, txt, draw, span } = view(t)
  const a = u(945, 946),
    v = u(958.64, 960.11)
  if (a < 1 || v > 0)
    scope(1 - E(a, 0, 0.38) + E(v, 0.71, 1), () => {
      const { w, n, d, m } = formula(t, 1, true)
      hl(n[2], 960, 965, L)
      hl(m[6], 961.67, 963.63, L)
      hl(w[3], 968, 972, G)
      hl(m[2], 968.54, 972, G)
      hl(bounds(w, 6, 8), 972, 974.25, C)
      hl(bounds(w, 2), 974.03, 975.99, G)
    })
  const b = a - v
  if (b <= 0) {
    if (a <= 0 || v >= 1) render(row(rev1, 960, 466, 66, 1747).slice(6, 9))
    return
  }
  const full = E(b, 0.66, 1)
  const src = row(rev1, 960, 466, 66, 1747).slice(6, 9)
  const dst = row('der hlog htau', 960, 86, 64)
  const jump = E(b, 0.31, 0.78)
  src.forEach((p, i) => move(p, dst[i], jump))
  scope(full, () => {
    path(t, 1, { s: 0.38, offset: 74 })
    const ox = 372 - 232 * 0.38,
      oy = 659,
      dx = 1.79 - 0.89 * 0.38,
      dy = 0.959 - 0.25 * 0.38
    const X = ox + 620 * dx,
      Y = oy - 126 * dy
    const hi = Y - 217
    const stop = E(t, 2892.06, 2893.14),
      low = E(t, 2898.41, 2900.21)
    const topx = X + 34
    disk(X, Y, 11, '#FFD94A', 1 - stop)
    disk(topx, hi, 10.8, C, stop)
    line(topx, hi, topx - 43 * low, hi + 58 * low, C, 5.5, low)
    disk(topx - 43, hi + 58, 9, C, low)
    const pts = [
      [ox + 110, oy - 99],
      [ox + 248, hi - 8],
      [ox + 385, hi - 80],
      [ox + 561, hi - 109],
      [ox + 705, hi - 77],
      [topx - 65, hi - 29],
      [topx, hi]
    ]
    spline(pts, E(t, 2903.08, 2905.78), P, 5.8)
    const v = u(953, 955.64),
      z = u(956.81, 957.6)
    bezier(topx + 62, hi - 34, topx + 62, hi + 83, v, G, 12, 1 - z)
    if (z > 0) {
      disk(X, Y, 10.6, W, z)
      bezier(X + 130, Y, X + 130, Y - 62, z, C, 0)
      bezier(X + 130, Y, X + 130, Y + 62, z, G, 0)
    }
  })
}
function restore(t) {
  const { u, hl, add, txt, draw, span } = view(t)
  const v = E(t, 2990.38, 2993.15),
    d = u(990, 992.58),
    h = u(995, 996.92)
  if (v < 1) {
    c.save()
    c.beginPath()
    c.rect(0, 0, 1920, 337)
    c.clip()
    scope(1 - E(v, 0, 0.43), () => formula(t))
    c.restore()
    c.save()
    c.beginPath()
    c.rect(0, 337, 1920, 552)
    c.clip()
    scope(1 - E(v, 0.67, 1), () => formula(t))
    c.restore()
  }
  if (v > 0)
    scope(E(v, 0.43, 0.84), () => {
      const p = eq(rev, 960, 158 + 218 * h, 77)
      hl(p[4], 976, 978, Y)
      hl(p[2], 984, 987, L)
      hl(bounds(p), 987, 989.7, Y)
      if (t > 3002)
        scope((1 - E(h, 0, 0.59)) * u(982, 983.67), () => {
          const r = row(rev1, 960, 460, 66, 1747)
          const n = row(rev2, 1185, 635, 66)
          render(r)
          render(n)
          hl(n[2], 985, 988, L)
          hl(bounds(r, 6, 8), 991, 995.65, C)
        })
    })
}
function draw(t) {
  if (t < at(903)) stable(t)
  else if (t < at(927.19)) reversal(t)
  else if (t < at(945)) formula(t)
  else if (t < 2990.38) adjacent(t)
  else restore(t)
}
module.exports = { init, draw, sde, rev1, rev2 }
