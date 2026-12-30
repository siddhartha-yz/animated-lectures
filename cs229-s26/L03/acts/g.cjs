'use strict'
// L03, uncut Stanford recording. Local coordinates for one geometric
// reconstruction of the professor's diagram (3024–3180), no extra dataset.
const {
  c,
  W,
  Y,
  C,
  B,
  P,
  G,
  L,
  K,
  T,
  mix,
  E,
  win,
  pulse,
  arc,
  prep,
  tex,
  book,
  scope,
  stroke,
  disk,
  line,
  grad,
  curve,
  beam,
  tip,
  brace,
  write,
  label,
  box,
  arrow
} = require('../../core/stage.cjs')
const red = '#FF6752',
  mint = '#4BE6A5',
  ice = '#91D6FF',
  blue = '#3B8DF7'
const { sin, cos, PI, min, max, abs, exp, sqrt } = Math
// §2.4, pp. 28–29. The tangent construction uses a scalar function.
// The d-dimensional score and its Hessian enter separately at 3208 s.
const terms = {
  f: ['f', C],
  domain: ['f:\\mathbb{R}\\to\\mathbb{R}', C],
  root: ['f(x)=0', Y],
  theta: ['\\theta', W],
  zero: ['0', Y],
  stationary: ['f(\\theta)=\\nabla_\\theta\\ell(\\theta)', C],
  eq0: ['=0', Y],
  ft: ['f(\\theta_0)', C],
  x0: ['\\theta_0', C],
  x1: ['\\theta^{(1)}', Y],
  slope: ['f^{\\prime}(\\theta_0)', red],
  t: ['t(\\theta)', red],
  eq: ['=', W],
  plus: ['+', W],
  minus: ['-', W],
  grad: ['\\nabla f(\\theta_0)', red],
  dx: ['(\\theta-\\theta_0)', Y],
  condition: ['t(\\theta)=0', red],
  q: ['\\frac{f(\\theta_0)}{f^{\\prime}(\\theta_0)}', C],
  neg: ['-', W],
  step: ['\\theta^{(1)}-\\theta_0', Y],
  vector: ['\\nabla\\ell:\\mathbb{R}^{d}\\to\\mathbb{R}^{d}', C],
  hess: ['H(\\theta)=\\nabla^2\\ell(\\theta)', Y],
  hinv: ['H^{-1}', mint],
  scalar: ['x^{(t+1)}=x^{(t)}-\\frac{f(x^{(t)})}{f^{\\prime}(x^{(t)})}', C],
  hdef: ['H_{ij}(\\theta)=\\frac{\\partial^2\\ell(\\theta)}{\\partial\\theta_i\\,\\partial\\theta_j}', Y],
  next: ['\\theta^{(t+1)}=\\theta^{(t)}-', W],
  inv: ['\\big[H(\\theta^{(t)})\\big]^{-1}', Y],
  vec: ['\\nabla_\\theta\\ell(\\theta^{(t)})', C],
  dot: ['\\nabla f(\\theta_0)^T(\\theta-\\theta_0)=-f(\\theta_0)', ice],
  dag: ['{}^{\\dagger}', Y],
  ds: ['d', C],
  ns: ['n', mint],
  one: ['1', Y],
  ct1: ['O(d)', C],
  ct2: ['O(|B|\\,d)', mint],
  ct3: ['O(nd)', Y],
  ct4: ['O(nd^2+d^3)', red],
  small: ['d<100', C],
  twenty: ['d=20', Y],
  large: ['10^{10}', C],
  larger: ['10^{11}', C],
  huge: ['10^{12}', C],
  too: ['10^{15}', Y],
  h: ['H', C],
  v: ['v', Y],
  hv: ['Hv', mint],
  a: ['\\theta', C],
  likelihood: ['L(\\theta)=\\prod_{i=1}^{n}p(y^{(i)}\\mid x^{(i)};\\theta)', Y],
  sigmoid: ['g(z)=\\frac1{1+e^{-z}}', C],
  logit: ['h_\\theta(x)=g(\\theta^T x)', C]
}
const id = k => 'g03' + k
async function init() {
  for (const [k, [s, col]] of Object.entries(terms)) await prep(id(k), s, col)
}
function put(k, x, y, size, t = 1, a = -1, b = 0, alpha = 1) {
  const m = book.get(id(k))
  write(id(k), x, y, size, t, a, b, alpha)
  return [x, y, m.w * size, m.h * size, size]
}
function row(seq, x, y, size, lim = 1680) {
  const keys = seq.split(' '),
    gap = 0.2,
    total = keys.reduce((r, k) => r + book.get(id(k)).w + gap, -gap)
  const s = min(size, lim / total),
    w = s * total
  const a = { keys, w, s, x, y }
  let start = x - w / 2
  for (const k of keys) {
    const b = book.get(id(k))
    a[k] = [start + (b.w * s) / 2, y, b.w * s, b.h * s, s]
    start += (b.w + gap) * s
  }
  return a
}
function term(a, k, t = 2, start = 0, end = 1, opacity = 1) {
  const [x, y, , , s] = a[k]
  put(k, x, y, s, t, start, end, opacity)
}
function inkLoop(x, y, rx, ry, a, b, n = 3.4, skew = 0) {
  // Let a rounded stroke clear superscripts without changing its pen clock.
  for (let i = 0; i <= 96; i++) {
    const r = a + ((b - a) * i) / 96,
      u = Math.cos(r),
      v = Math.sin(r)
    const k = (Math.abs(u) ** n + Math.abs(v) ** n) ** (-1 / n)
    c.lineTo(x + rx * u * k, y + ry * v * k + skew * u)
  }
}
function frame(p, t, a, b, col = red, oval = false) {
  const [x, y, w, h] = p,
    z = E(t, a, a + 0.74)
  scope(win(t, a, b, 0.52), () => {
    const r = w / 2 + 16,
      v = h / 2 + 18
    c.beginPath()
    if (oval && [3193.11, 3233.59, 3235.52, 3317.67].includes(a))
      inkLoop(
        x,
        y,
        w / 2 + (a === 3317.67 ? 35 : 9),
        v + 4,
        -PI / 2,
        PI * (2 * z - 0.5),
        a === 3317.67 ? 3.72 : 3.24,
        -2
      )
    else if (oval) c.ellipse(x, y, r * 1.08, v * 1.1, -0.019, -PI / 2, PI * (2 * z - 0.5))
    else {
      const len = 4 * (r + v)
      c.setLineDash([max(1, len * z), len])
      c.roundRect(x - r, y - v, 2 * r, 2 * v, 13)
    }
    stroke(col, 4)
  })
}
function underline(p, t, a, b, col = Y) {
  const [x, y, w, h] = p,
    v = y + h / 2 + 16
  line(x - w / 2, v, x + w * (E(t, a, a + 0.89) - 0.5), v, col, 4, win(t, a, b))
}
function point(x, y, col, r = 10, a = 1) {
  disk(x, y, r + 3, K, a)
  disk(x, y, r, col, a)
}
const vectorRule = (x, y, size = 78, lim = 1600) => row('next inv vec', x, y, size, lim)
function update(t, y, a, s = 78, opacity = 1) {
  const q = vectorRule(960, y, s)
  for (const [i, k] of q.keys.entries()) term(q, k, t, a + i * 1.15, a + i * 1.15 + 1.87, opacity)
  return q
}
// Piecewise quadratic interpolant of the unnumbered board sketch.
// The derivative agrees at the join. Every tangent and intercept is
// recomputed on this curve, including the magnified Newton iterations.
const F = u =>
  u < -0.29
    ? 0.27 - 0.25 * 0.29 - 3 * 0.29 * 0.29 + 1.99 * (u + 0.29)
    : 0.27 + 0.25 * u + (u < 0 ? -3 : 0.52) * u * u
const D = u => (u < -0.29 ? 1.99 : 0.25 + 2 * (u < 0 ? -3 : 0.52) * u)
const next = u => u - F(u) / D(u)
const root = (0.25 - sqrt(0.25 * 0.25 + 4 * 3 * 0.27)) / 6
const start = 1,
  x1 = next(start)
function project(x, y, sx, sy) {
  return { x, y, sx, sy, X: u => x + sx * u, Y: v => y - sy * v }
}
function trace(g, a, b, col, p = 1) {
  if (p < 0.001) return
  c.beginPath()
  for (let i = 0; i <= 166; i++) {
    const u = mix(a, b, (p * i) / 166)
    if (i === 0) c.moveTo(g.X(u), g.Y(F(u)))
    else c.lineTo(g.X(u), g.Y(F(u)))
  }
  stroke(col, 5.6)
}
function axes(g, t) {
  const { X, Y: y, x: v, y: h } = g
  const z = E(t, 3016.02, 3017.05),
    q = E(t, 3017.06, 3018.71)
  if (z > 0.001) arrow(v, 828, v, mix(828, 60, z), W, 3)
  if (q > 0.001) arrow(X(-0.76), h, X(mix(-0.76, 1.54, q)), h, W, 3)
  put('theta', X(1.49), h + 52, 51, t, 3018.68, 3019.73)
}
function setup(t) {
  const move = E(t, 2988.7, 2991.5),
    retire = E(t, 3006.99, 3012.54)
  const a = put('domain', 960 - 310 * move, 424 - 108 * move, 94 - 14 * move, t, 2981.37, 2985.19, 1 - retire)
  const r = put(
    'root',
    960 + 353 * move - 353 * retire,
    424 - 108 * move - 153 * retire,
    83 - 12 * retire,
    t,
    2991.67,
    2994.09,
    1 - E(t, 3023.72, 3027.29)
  )
  underline(r, t, 2992.83, 2996.21)
  const b = row('stationary eq0', 960, 596, 82)
  for (const [i, k] of b.keys.entries()) term(b, k, t, 2994.68 + 6.65 * i, 2999.69 + 4.55 * i, 1 - retire)
  underline([1111, 596, 419, 93], t, 2997.96, 3003.92, C)
}
function sketch(t, g, move) {
  const { X, Y: V, x, y } = g
  axes(g, t)
  trace(g, -0.54, 1.28, C, E(t, 3019.32, 3023.52))
  point(X(root), y, mint, 10, E(t, 3024.08, 3024.88))
  put('f', X(-0.658), V(F(-0.505)) + 12, 56, t, 3023.4, 3024.82)
  const mark = E(t, 3028.46, 3030.39),
    drop = E(t, 3032.59, 3037.22)
  const h = V(F(start))
  line(X(start), y + 13, X(start), y - 21, C, 4, mark)
  scope(drop, () => {
    c.setLineDash([9, 9])
    line(X(start), y, X(start), mix(y, h, drop), ice, 2.3, 0.83)
  })
  put('x0', X(start), y + 67, 62 - 6 * move, t, 3029.76, 3031.86)
  point(X(start), h, C, 11, E(t, 3036.99, 3038.08))
  put(
    'ft',
    X(start) + 130 - 28 * move,
    h + 62,
    56 - 10 * move,
    t,
    3038.08,
    3040.57,
    1 - win(t, 3071.98, 3076.83) - win(t, 3097.82, 3101.17)
  )
  const end = E(t, 3051.18, 3054.67),
    slope = D(start)
  const tangent = u => V(slope * (u - x1))
  if (end > 0.001) {
    const a = mix(start, -0.048, end),
      b = mix(start, 1.24, end)
    line(X(a), tangent(a), X(b), tangent(b), red, 5)
    point(X(start), h, C, 11)
  }
  put('t', X(1.17) - 106, tangent(1.11) - 29, 55, t, 3066.52, 3069.78)
  // Sweep the abscissa and its image together for "back and forth".
  const travel = win(t, 3070.24, 3076.81, 1.18)
  const walk = win(t, 3098.43, 3106.92)
  const v =
    travel > 0.001
      ? 1 - 0.73 * E(t, 3070.26, 3072.35) + 0.88 * E(t, 3072.35, 3074.77)
      : 1 + 0.16 * E(t, 3098.52, 3099.49) - (0.16 + 1 - x1) * E(t, 3099.52, 3103.4)
  scope(max(travel, walk), () => {
    line(X(v), y, X(v), tangent(v), Y, 3)
    point(X(v), tangent(v), Y)
    point(X(v), y, Y)
  })
  const pos = E(t, 3101.45, 3103.99)
  point(X(x1), y, Y, 11, pos)
  put('x1', X(x1) + 23, y + 67, 52, t, 3168.69, 3171.51)
  const small = win(t, 3115.67, 3120.36)
  const full = max(win(t, 3120.33, 3129.51), win(t, 3176.73, 3182.61))
  arrow(X(start), y - 9, X(1 - 0.17 * E(t, 3118.32, 3119.8)), y - 9, mint, 6, small, 16)
  if (full > 0.01) {
    const p = t < 3150 ? E(t, 3120.22, 3122.66) : E(t, 3176.67, 3179.64)
    arrow(X(start), y - 7, X(mix(start, x1, p)), y - 7, Y, 6, full, 16)
  }
  const z = E(t, 3173.49, 3176.74)
  const u = mix(start, x1, z)
  line(X(start), h, X(u), tangent(u), red, 8, win(t, 3173.48, 3183.83))
  scope(win(t, 3179.95, 3186.02, 1), () => {
    const p = E(t, 3180.11, 3181.14)
    const w = mix(x1, next(x1), E(t, 3181.21, 3183.82))
    line(X(x1), y, X(x1), V(F(x1) * p), Y, 3)
    line(X(x1), V(F(x1)), X(w), V((w - next(x1)) * D(x1)), Y, 4)
    point(X(w), V((w - next(x1)) * D(x1)), Y, 8)
  })
}
function formula(t) {
  const rise = E(t, 3090.72, 3094.18),
    shift = E(t, 3131.68, 3135.94)
  const r = row('t eq ft plus grad dx', 529, 348 - 127 * rise - 69 * shift, 65, 880)
  for (const [i, [a, b]] of [
    [3075.71, 3077.69],
    [3076.82, 3077.76],
    [3077.78, 3080.87],
    [3082.26, 3083.32],
    [3083.48, 3086.91],
    [3087.42, 3090.45]
  ].entries()) {
    term(r, r.keys[i], t, a, b)
  }
  const q = put('condition', 529, 485 - 194 * shift, 69, t, 3093.71, 3098.29)
  frame(q, t, 3133.25, 3145.39, mint)
  underline(r.grad, t, 3145.09, 3151.4, red)
  const b = row('neg q eq step', 526, 461, 67, 795)
  // f and f' are placed around the fraction bar in the original order.
  const u = E(t, 3156.77, 3160.47)
  const [x, y, w, h, s] = b.q
  const v = E(t, 3142.37, 3143.26)
  line(x - w / 2, y, x + w * (v - 0.5), y, W, 3.3, v)
  put('ft', x, y - 47, 56, t, 3138.82, 3142.1)
  put('slope', x, y + 47, 54, t, 3145.29, 3148.62)
  term(b, 'neg', t, 3149.51, 3150.38)
  term(b, 'eq', t, 3151.74, 3153.26)
  term(b, 'step', t, 3153.69, 3157.81)
  const low = row('x0 minus q eq x1', 526, 710, 64, 814)
  term(low, 'x0', t, 3159.26, 3163.8)
  term(low, 'minus', t, 3163.56, 3164.58)
  term(low, 'q', t, 3164.23, 3168.65)
  term(low, 'eq', t, 3168.67, 3169.38)
  term(low, 'x1', t, 3169.23, 3171.2)
  frame(low.q, t, 3193.11, 3197.15, C, true)
  return r
}
function board(t) {
  if (t < 3028) setup(t)
  const move = E(t, 3073.83, 3077.96)
  const g = project(706 + 586 * move, 621, 648 - 323 * move, 378 - 52 * move)
  const vec = E(t, 3211.31, 3213.59)
  scope(1 - vec, () => {
    if (t > 3015) sketch(t, g, move)
    if (t > 3075) scope(1 - E(t, 3206.98, 3208.38), () => formula(t))
  })
  scope(E(t, 3208.34, 3208.82), () => {
    put('vector', 515 + 445 * vec, 424 - 218 * vec, 74 + 10 * vec, t, 3208.34, 3213.98)
    put('hess', 960, 453, 86, t, 3214.97, 3218.92)
    put('hinv', 960, 714, 84, t, 3221.76, 3224.32)
  })
}
// Unnumbered plane of the scalar constraint. Its parallel slices have
// the same null direction. The shortest displacement is perpendicular.
function nullPlane(t) {
  const tilt = E(t, 3242.58, 3247.38)
  const pivot = E(t, 3256.69, 3261.48)
  const a = 0.05 + 0.54 * tilt + 0.32 * pivot
  const to = (u, v, h = 0) => [
    958 + 535 * u * cos(a) - 212 * v * sin(a),
    510 + 142 * u * sin(a) + 164 * v * cos(a) - 147 * h
  ]
  const p = E(t, 3243.3, 3245.51)
  scope(p, () => {
    for (let j = 0; j < 15; j++) {
      const v = -1 + (j * 2) / 15,
        V = v + 2 / 15
      for (let i = 0; i < 14; i++) {
        const u = i / 7 - 1,
          U = u + 1 / 7
        const corners = [
          [u, v],
          [U, v],
          [U, V],
          [u, V]
        ].map(([x, y]) => to(x, y, x * tilt))
        c.beginPath()
        for (const [k, z] of corners.entries()) k ? c.lineTo(...z) : c.moveTo(...z)
        c.closePath()
        c.fillStyle = grad(470, 0, 1423, 0, '#3C4EBD', '#117596')
        c.fill()
        stroke(ice, 1.7, 0.69)
      }
    }
    line(...to(0, -1.33), ...to(0, 1.33), mint, 7, E(t, 3246.03, 3249.39))
    for (let i = -3; i <= 3; i++)
      point(...to(0, i * 0.3), W, 7, E(t, 3246.7 + 0.12 * (i + 3), 3248.43 + 0.12 * (i + 3)))
    const u = 0.41 - 0.41 * E(t, 3259.5, 3262.9)
    point(...to(0, u), Y, 13, E(t, 3257.63, 3259.47))
    const v = to(0, 1.29)
    label('null space', v[0] - 176, v[1] + 65, 45, mint, win(t, 3249.54, 3263.04))
  })
}
function implicit(t) {
  const rise = E(t, 3238.91, 3243.46)
  const a = row('t eq ft plus grad dx', 960, 437 - 275 * E(t, 3233.2, 3236.41), 86)
  scope(1 - E(t, 3238.96, 3241.05), () => {
    for (const k of a.keys) term(a, k)
    frame(a.grad, t, 3233.59, 3242.88, red, true)
    frame(a.dx, t, 3235.52, 3242.88, red, true)
    underline(a.ft, t, 3238.38, 3242.93, red)
  })
  const last = E(t, 3261.81, 3266.14)
  put('dot', 960, 575 - 419 * rise, 76, t, 3236.16, 3242.49)
  scope(1 - last, () => nullPlane(t))
  scope(last, () => {
    put('dag', 960, 443, 175, t, 3264.91, 3268.37)
    label('Moore–Penrose pseudoinverse', 960, 657, 59, Y, E(t, 3268.9, 3271.47))
  })
}
function matrix(x, y, m, n, w, h, col, show = 1) {
  const dx = w / n,
    dy = h / m
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++) {
      const u = x - w / 2 + dx * j,
        v = y - h / 2 + dy * i
      box(u + 2, v + 2, dx - 4, dy - 4, col, 0.89 * E(show * (m * n + 3), i * n + j, i * n + j + 3), 2)
    }
}
function determined(t) {
  const left = win(t, 3277.43, 3286.05, 1) + win(t, 3291.83, 3310.55, 1)
  const right = win(t, 3285.16, 3292.34, 0.74)
  const settle = E(t, 3297.16, 3302.85)
  for (const i of [0, 1]) {
    const x = i ? 1376 : 547,
      y = 405
    const chosen = i ? right : left
    const show = E(t, 3277 + i * 0.61, 3279.69 + i * 0.61)
    const rows = i ? 1 : 8,
      cols = i ? 8 : 3
    const w = cols * 51,
      h = rows * 51
    const repeat = E(t, 3286.7, 3289.7)
    scope(show, () => {
      const col = i ? Y : C
      label(i ? 'underdetermined' : 'overdetermined', x, 105, 54, col)
      line(x - 172, 165, x + 172, 165, col, 5, chosen)
      matrix(x - 69, y, rows, cols, w, h, col, show)
      matrix(x - 44 + w / 2, y, cols, 1, 39, cols * 50, W, show)
      put('eq', x + 12 + w / 2, y, 42)
      matrix(x + 64 + w / 2, y, rows, 1, 44, h, mint, show)
      if (i) {
        brace(x - 69, y + 69, w, 45, Y, right)
        put('ds', x - 69, y + 168, 63, t, 3286.91, 3288.62, right)
      } else {
        label('least squares', x, 733, 55, mint, E(t, 3297.47, 3299.02))
      }
    })
  }
}
function iterate(t) {
  const rise = E(t, 3324.39, 3328.11)
  put('scalar', 960, 197, 80, t, 3312.24, 3316.32, 1 - E(t, 3323.66, 3325.45))
  const r = update(t, 452 - 216 * rise, 3315.01)
  frame([960, 452, r.w, 122], t, 3317.67, 3324.26, red, true)
  const def = put('hdef', 960, 718, 71, t, 3319.29, 3322.64, 1 - E(t, 3323.7, 3326.79))
  frame(def, t, 3321.43, 3324.12, red)
  scope(E(t, 3326.35, 3328.57), () => {
    const zoom = E(t, 3333.59, 3338.97)
    const x = 874,
      y = 625
    const sx = 544 + 540 * zoom,
      sy = 205 + 82 * zoom
    const g = project(x + 208 * zoom, y, sx, sy)
    c.save()
    c.beginPath()
    c.rect(320, 365, 1280, 489)
    c.clip()
    line(293, y, 1603, y, W, 3)
    trace(g, -0.66, 1.27, C)
    point(g.X(root), y, mint)
    let u = start
    for (let i = 0; i < 5; i++) {
      const z = 3328.16 + 2.66 * i,
        d = E(t, z, z + 1.37),
        run = E(t, z + 1.24, z + 2.48)
      const q = next(u)
      line(g.X(u), y, g.X(u), g.Y(F(u) * d), ice, 3, d)
      const v = mix(u, q, run)
      line(g.X(u), g.Y(F(u)), g.X(v), g.Y(F(u) * (1 - run)), red, 4, run)
      point(g.X(u), g.Y(F(u)), C, 9, d)
      point(g.X(q), y, Y, 10, run)
      u = q
    }
    c.restore()
  })
}
const options = [
  ['SGD', 'ct1', 'Many', C],
  ['Minibatch SGD', 'ct2', 'Moderate', mint],
  ['GD', 'ct3', 'Few', Y],
  ['Newton', 'ct4', 'Very few', red]
]
function cost(t) {
  const shrink = E(t, 3358.03, 3361.56)
  const stack = E(t, 3436.22, 3440.91)
  const focus = E(t, 3454.72, 3458.99)
  const tab = 1 - E(t, 3459.2, 3460.52)
  scope(tab, () => {
    const y0 = 206 - 100 * shrink + 100 * stack
    const delta = 132 - 38 * (shrink - stack)
    for (const [i, [text, x]] of [
      ['Method', 447],
      ['Compute per step', 960],
      ['Number of steps', 1490]
    ].entries()) {
      label(text, x, y0, 49, W, E(t, 3344.45 + i * 0.19, 3346.32 + i * 0.19))
    }
    line(191, y0 + 48, 1717, y0 + 48, ice, 2, E(t, 3345.17, 3346.93))
    for (const [i, [text, k, steps, col]] of options.entries()) {
      const y = y0 + delta * (i + 1)
      const on = 3346.51 + 0.47 * i
      const f = [
        win(t, 3351.45, 3356.34) + win(t, 3359.66, 3369.97),
        win(t, 3355.16, 3358.95) + win(t, 3369.84, 3375.61) + win(t, 3439.47, 3449.46),
        win(t, 3375.21, 3409.96),
        win(t, 3410.53, 3438.37)
      ][i]
      const hot = min(1, f)
      label(text, 447, y, 53, col, E(t, on, on + 1.02))
      const p = put(k, 960, y, 56, t, on + 0.43, on + 1.86)
      label(steps, 1490, y, 51, W, E(t, on + 0.74, on + 2.19))
      line(270, y + 37, 624, y + 37, col, 4, hot)
      if (i === 0 || i === 1) frame(p, t, 3351.71 + i * 3.5, 3359.45, red, true)
      if (i === 2) frame(p, t, 3381.33, 3395.74, red, true)
      if (i === 3) {
        underline(p, t, 3412.74, 3419.11, red)
        underline([1490, y, 194, 48], t, 3423.69, 3433.68, col)
      }
    }
  })
  // The direction samples are schematic: no optimization results or
  // numerical iteration counts are inferred from the qualitative slide.
  scope(win(t, 3360.13, 3386.55, 1.25), () => {
    const all = E(t, 3375.46, 3382.78),
      batch = E(t, 3369.62, 3371.93)
    const n = 1 + 3 * batch + 8 * all
    let u = 0,
      vv = 0,
      total = 0
    for (let i = 0; i < 12; i++) {
      const x = 311 + 86 * i,
        y = 750,
        v = E(n, i, i + 0.94)
      const col = all > 0.5 ? Y : batch > 0.5 ? mint : C
      const angle = [0.2, 1, 0.4, -0.17, 0.1, 0.83, 0.36, 0.57, 0.12, 0.63, 0.51, 0.08][i]
      u += v * sin(angle)
      vv += v * cos(angle)
      total += v
      point(x, y, v > 0.6 ? col : ice, 8, 0.45 + 0.55 * v)
      arrow(x, y, x + 97 * sin(angle), y - 97 * cos(angle), col, 4, v)
    }
    const z = E(t, 3366.6, 3368.3)
    arrow(1466, 752, 1466 + (131 * u) / total, 752 - (131 * vv) / total, ice, 6, z)
  })
  scope(win(t, 3386.16, 3411.13, 0.79), () => {
    const [x, y] = [824, 702]
    put('ns', x - 286, y, 89, t, 3387.23, 3389.4)
    put('ds', x + 377, y, 89, t, 3390.24, 3392.23)
    for (const [i, k] of ['large', 'larger', 'huge'].entries()) {
      const a = [3396.62, 3398, 3399.56][i]
      put(k, x + 377, 816, 65, t, a, a + 1.1, win(t, a, [3397.94, 3399.54, 3403.21][i], 0.23))
    }
    put('too', 960, y + 2, 72, t, 3404.01, 3405.94)
    label('steps', 959, y + 94, 45, Y, E(t, 3405.46, 3406.23))
  })
  scope(win(t, 3410.73, 3437.46, 1.38), () => {
    put('hdef', 960, 704, 71, t, 3412.01, 3416.05, 1 - E(t, 3416.52, 3417.26))
    put('hinv', 960, 690, 89, t, 3416.94, 3417.92, 1 - E(t, 3419.11, 3420.44))
    update(t, 706, 3420.16, 66)
  })
}
function scale(t) {
  const a = E(t, 3488.21, 3493.62),
    b = E(t, 3518.56, 3522.58)
  const x = 960 - a * 457
  label('classical statistics', x, 173, 56, C, E(t, 3460.08, 3461.07))
  label('SciPy', x, 284, 48, W, win(t, 3464.29, 3469.47))
  put('twenty', x, 306, 62, t, 3472.68, 3474.31, 1 - E(t, 3488.21, 3490.15))
  // The small classical block has the lecturer's 20 features. In the
  // second view, the matrix is schematic, and n and d grow independently.
  const grow = E(t, 3470.99, 3473.29)
  const m = 7,
    n = 20,
    delta = 24
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++) {
      const p = E(t, 3464.24 + i * 0.34 + j * 0.09, 3465.02 + i * 0.34 + j * 0.09)
      box(
        x + (j - n / 2) * delta,
        462 + (i - m / 2) * delta,
        delta - 3,
        delta - 3,
        C,
        p * (0.74 + 0.26 * grow),
        2
      )
    }
  const fixed = E(t, 3478.39, 3480.62)
  label('Newton', x - 148, 674, 57, Y, fixed)
  label('L-BFGS', x + 148, 674, 56, Y, E(t, 3480.52, 3482.42))
  put('small', x, 308, 59, t, 3490.03, 3491.74, a)
  if (a > 0.001)
    scope(a, () => {
      const X = 1408
      const m = 7 + Math.round(10 * E(t, 3508.93, 3511.71))
      const n = 20 + Math.round(15 * E(t, 3511.61, 3514.04))
      label('machine learning', X, 173, 56, mint)
      for (let i = 0; i < m; i++)
        for (let j = 0; j < n; j++) {
          const size = 18
          box(
            X + (j - n / 2) * size,
            454 + (i - m / 2) * size,
            size - 2,
            size - 2,
            i === 2 || i === 7 || i === 13 ? mint : blue,
            0.89,
            1
          )
        }
      put('ds', X, 242, 49, t, 3512.12, 3513.42)
      put('ns', X - 370, 458, 49, t, 3510.07, 3511.58)
      label('SGD', X, 674, 55, mint, E(t, 3506.31, 3508.48))
      underline([X, 674, 128, 57], t, 3522.15, 3525.75, mint)
      underline([x - 148, 674, 180, 57], t, 3525.99, 3532.58)
    })
}
function sparse(t) {
  const e = E(t, 3543.68, 3547.71)
  const m = E(t, 3567.45, 3571.99)
  const q = E(t, 3577.12, 3581.03)
  const x = 960 - 264 * m,
    y = 454
  const n = 10,
    dx = 47
  const sparse = (i, j) => i === j || i + j === 5 || i + j === 13 || abs(i - j) === 7
  // In the schematic sparsity pattern, mirrored cells are always paired.
  // Active rows and corresponding output entries share a color.
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const u = x + dx * (j - n / 2),
        v = y + dx * (i - n / 2)
      const p = sparse(i, j) ? 1 : 1 - e
      const lit = win(t, 3581.61 + i * 0.56, 3583.14 + i * 0.56, 0.25)
      if (p > 0.001) box(u, v, dx - 6, dx - 6, lit > 0.52 ? mint : i === j ? ice : B, p, 3)
      else disk(u + 21, v + 21, 3.2, '#4782B1')
    }
  put('h', x, 786, 75, t, 3539.94, 3541.48)
  label('sparse', x + 405, y, 52, mint, win(t, 3545.27, 3567.71, 1))
  scope(q, () => {
    const X = x + 346,
      z = x + 703
    const k = E(t, 3581.6, 3588.38)
    for (let i = 0; i < n; i++) {
      const yy = y + dx * (i - n / 2)
      box(X - 21, yy, 42, dx - 6, Y, 0.98, 3)
      const p = E(t, 3581.61 + i * 0.56, 3582.33 + i * 0.56)
      box(z - 21, yy, 42, dx - 6, mint, 0.18 + 0.82 * p, 3)
    }
    put('v', X, 786, 76, t, 3579.98, 3581.28)
    put('eq', (X + z) / 2, y, 74)
    put('hv', z, 786, 76, t, 3581.16, 3582.78)
  })
}
function curvature(t) {
  const r = E(t, 3598.46, 3604.87),
    x = 960,
    y = 415
  const shift = E(t, 3604.14, 3607.7)
  const xx = x - 312 * shift
  const sy = 36 + 48 * r
  // Project level sets of a quadratic section as their aspect ratio changes.
  // Larger curvature along the short axis is represented by tighter spacing.
  for (let j = 8; j >= 1; j--) {
    const a = sqrt(j) * sy,
      b = sqrt(j) * (87 - 46 * r)
    const angle = -0.43
    c.beginPath()
    c.ellipse(xx, y, a, b, angle, 0, 2 * PI)
    stroke(j === 1 ? Y : j < 4 ? mint : C, 3.6)
  }
  const glow = E(t, 3605.31, 3607.04)
  const run = E(t, 3611.69, 3615.41)
  arrow(xx, y, xx - 48, y - 105, Y, 6, glow, 16)
  arrow(xx, y, xx + 210, y - 96, mint, 6, run, 16)
  point(xx, y, W, 9)
  label('AdaGrad', 696, 782, 54, Y, win(t, 3596.26, 3605.02, 1))
  label('AdaDelta', 1196, 782, 54, Y, win(t, 3599.11, 3605.02, 1))
  scope(shift, () => {
    const x0 = 1396,
      y0 = 646,
      w = 237
    line(x0 - w - 20, y0, x0 + w + 20, y0, W, 3)
    for (const [i, col] of [Y, mint].entries()) {
      c.beginPath()
      for (let j = -100; j <= 100; j++) {
        const a = j / 100
        const X = x0 + w * a * (i ? 0.95 : 0.54),
          Y1 = y0 - a * a * (i ? 166 : 402)
        if (j === -100) c.moveTo(X, Y1)
        else c.lineTo(X, Y1)
      }
      stroke(col, 5, i ? run : glow)
    }
  })
}
function structure(t) {
  const p = E(t, 3619.11, 3621.45),
    diag = E(t, 3623.81, 3625.33)
  const compress = E(t, 3626.61, 3630.89)
  const m = 9,
    n = 9,
    d = 47
  const x = 960 - 337 * diag + 337 * E(t, 3627.57, 3630.44),
    y = 445
  const disappear = 1 - E(t, 3626.27, 3627.61)
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++) {
      const u = x + (j - 4.5) * d,
        v = y + (i - 4.5) * d
      const z = i === j
      const small = 1 - 0.44 * compress
      box(
        x + (u - x) * small,
        y + (v - y) * small,
        (d - 5) * small,
        (d - 5) * small,
        z ? Y : C,
        z ? 1 : 1 - p,
        2
      )
      if (!z) disk(x + (u + 21 - x) * small, y + (v + 21 - y) * small, 3.4, C, p)
    }
  label('diagonal', x, 743, 49, Y, p * disappear)
  scope(diag * disappear, () => {
    put('plus', 972, y, 65)
    matrix(1181, y, 9, 2, 86, 421, ice)
    matrix(1433, y, 2, 9, 386, 86, mint)
    label('low rank', 1378, 743, 49, mint)
  })
  scope(E(t, 3629.77, 3631.52), () => {
    label('sketching', 960, 744, 52, C)
    for (const j of [-1, 1]) {
      arrow(962 + j * 383, y, 962 + j * 157, y, C, 4)
    }
  })
}
function adam(t) {
  const p = E(t, 3640.39, 3644.81)
  const alt = E(t, 3651.19, 3655.36)
  const x0 = 960 - 338 * p
  label('Adam', x0, 216, 64, Y, E(t, 3637.26, 3639.19))
  const n = 8,
    d = 42
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const x = x0 + (j - 3.5) * d,
        y = 483 + (i - 3.5) * d
      const z = i === j
      if (z) box(x - 18, y - 18, 36, 36, mint, 1, 3)
      else disk(x, y, 3.5, ice)
    }
  scope(p, () => {
    const x = 1256,
      y = 537
    label('momentum', x + 51, 216, 55, C)
    const f = E(t, 3645.03, 3647.95)
    label('Polyak', x + 52, 751, 49, C, f)
    const u = E(t, 3642.17, 3645.5)
    arrow(x - 162, y + 92, x + 90, y - 21, ice, 6, 1, 19)
    arrow(x + 90, y - 21, x + 191, y - 127, Y, 6, u, 19)
    arrow(x - 162, y + 92, x + 191, y - 127, mint, 5, f, 18)
  })
}
function recap(t) {
  const p = E(t, 3700.16, 3702.88)
  const u = E(t, 3702.09, 3706.33)
  const y = 561 - 245 * u
  scope(1 - p, () => {
    label('classification', 536, 235, 56, mint, E(t, 3688.83, 3692.71))
    label('regression', 1399, 235, 56, C, E(t, 3691.57, 3693.83))
  })
  put('likelihood', 960, y, 79, t, 3694.57, 3698.57, 1 - E(t, 3715.69, 3717.3))
  label('generalized linear models', 960, 616, 59, ice, win(t, 3706.46, 3719.02, 1))
  put('sigmoid', 960, 312, 76, t, 3717.32, 3719.85)
  put('logit', 960, 523, 71, t, 3718.63, 3721.17)
  update(t, 734, 3721.56, 61)
}
function draw(t) {
  if (t < 3229.8) scope(1 - E(t, 3227.97, 3229.27), () => board(t))
  if (t > 3229 && t < 3278) scope(win(t, 3229, 3277.91, 1.13), () => implicit(t))
  if (t > 3277 && t < 3313) scope(win(t, 3277.1, 3312.71, 1), () => determined(t))
  if (t > 3312 && t < 3345) scope(win(t, 3312.32, 3344.96, 0.86), () => iterate(t))
  if (t > 3344 && t < 3460.62) cost(t)
  if (t > 3459 && t < 3540) scope(win(t, 3459, 3539.96, 0.87), () => scale(t))
  if (t > 3539.9 && t < 3594) scope(win(t, 3539.97, 3593.32, 0.9), () => sparse(t))
  if (t > 3593 && t < 3619) scope(win(t, 3593.09, 3618.71, 0.87), () => curvature(t))
  if (t > 3618 && t < 3639) scope(win(t, 3618.32, 3638.88, 0.8), () => structure(t))
  if (t > 3638 && t < 3655) scope(win(t, 3638.61, 3654.55, 0.94), () => adam(t))
  if (t > 3654 && t < 3693) {
    const a = E(t, 3654.33, 3655.24) * (1 - E(t, 3690.49, 3692.27))
    const z = win(t, 3656.28, 3689.24, 3.44)
    const rule = update(t, 414 + 141 * E(t, 3685.72, 3689.13) - 199 * z, 3652.96, 76, a)
    underline(rule.inv, t, 3657.86, 3664.94, Y)
    scope(z * (1 - E(t, 3685.84, 3687.34)), () => {
      const x = 960,
        y = 589,
        n = 7,
        d = 47
      const v = E(t, 3660.87, 3665.89)
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          const u = x + (j - n / 2) * d,
            w = y + (i - n / 2) * d
          if (i === j) box(u, w, d - 5, d - 5, Y, 1, 2)
          else {
            box(u, w, d - 5, d - 5, C, 1 - v, 2)
            disk(u + 21, w + 21, 3.1, ice, v)
          }
        }
    })
  }
  if (t > 3685) recap(t)
}
module.exports = { init, draw }
