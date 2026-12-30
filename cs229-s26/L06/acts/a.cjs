'use strict'
// Lecture 6, Spring 2026. Units are seconds of llnEgyyuYkQ.
// Reuse the projected draws in b and h; never sample an invented data set.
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
  prep,
  tex,
  scope,
  stroke,
  disk,
  line,
  grad,
  ring,
  write,
  label,
  box,
  arrow,
  slot,
  book,
  curve,
  tip,
  brace
} = require('../../core/stage.cjs')
const { PI, sin, cos, sqrt, min, max, exp, abs } = Math
const { linear, quad, high, truth, uShape, fit } = require('./curves.cjs')
const { peak, testError, cloud, f0, f1, reg } = require('./a-data.cjs')
const data = require('./a-points.json')
const R = '#FF6652',
  M = '#C5D3DF',
  U = '#FFAB49',
  N = '#8AEEBE'
const vals = {
  x: ['x', W],
  y: ['y', W],
  bias: [T`\mathrm{Bias}`, Y],
  var: [T`\mathrm{Variance}`, C],
  bs: [T`\mathrm{Bias}^2`, Y],
  plus: ['+', W],
  err: [T`\mathbb E\!\left[(y-\theta^\top x)^2\right]`, W],
  eq: ['=', W],
  h: [T`h_\theta(x)`, Y],
  t2: [T`\theta_2`, Y],
  t1: [T`\theta_1`, Y],
  t0: [T`\theta_0`, Y],
  xs: ['x^2', W],
  yobs: [T`y^{(i)}`, C],
  xe: [T`x^{(i)}`, C],
  truth: [T`h_\theta\!\left(x^{(i)}\right)`, Y],
  eps: [T`\varepsilon^{(i)}`, L],
  normal: [T`\sim\mathcal N(0,\sigma^2)`, L],
  epsilon: [T`\varepsilon`, L],
  S: ['S', C],
  S0: ['S^{(1)}', C],
  S1: ['S^{(2)}', C],
  S2: ['S^{(3)}', C],
  train: [T`h^S`, R],
  h0: ['h^{S^{(1)}}', R],
  h1: ['h^{S^{(2)}}', R],
  h2: ['h^{S^{(3)}}', R],
  k: ['k', G],
  q: ['?', W],
  z: ['0', W],
  left: [T`\theta_0+\theta_1x`, R],
  par: [T`\theta_0+\theta_1x+\theta_2 x^2`, Y],
  other: [T`+\cdots +\theta_d x^d`, R],
  xstar: ['x', P],
  line: [T`\theta_1x+\theta_0`, R],
  more: [T`\theta_2 x^2+`, Y],
  d: ['d', R],
  r: [T`\rho`, L],
  interp: [T`\text{Training error}=0`, G],
  sig: [T`\sigma^2`, L],
  one: ['1', C],
  two: ['2', C],
  four: ['4', C],
  eight: ['8', C]
}
const key = k => 'a6' + k
const width = (k, s) => book.get(key(k)).w * s
async function init() {
  for (let [k, [s, col]] of Object.entries(vals)) await prep(key(k), s, col)
}
const put = (k, x, y, s, t = 0, a = -2, b = -1, alpha = 1) => write(key(k), x, y, s, t, a, b, alpha)
const set = (k, x, y, s, alpha = 1) => tex(key(k), x, y, s, alpha)
function row(names, x, y, s, gap = 15) {
  let xx = x - (names.reduce((v, k) => v + width(k, s), 0) + (names.length - 1) * gap) / 2
  return names.map(k => {
    let w = width(k, s)
    xx += w + gap
    return [k, xx - gap - w / 2, y, s]
  })
}
function type(keys, x, y, s, t, a, d, gap = 15, alpha = 1) {
  let parts = row(keys, x, y, s, gap),
    len = parts.reduce((u, [k]) => u + width(k, s), 0)
  for (let r of parts) {
    let dt = (d * width(r[0], s)) / len
    put(...r, t, a, a + dt, alpha)
    a += dt
  }
  return parts
}
function ink(t, x, y, rx, ry, a, b, end, col = R, r = -0.05) {
  const k = E(t, a, b),
    op = 1 - E(t, end - 0.53, end)
  if (!k || !op) return
  c.beginPath()
  for (let n = 0; n <= 96; n++) {
    let u = -1.13 + (6.54 * k * n) / 96
    let z = rx * cos(u) * (1 + 0.022 * sin(5 * u + 1)),
      v = ry * sin(u) * (1 + 0.032 * sin(4 * u))
    c.lineTo(x + z * cos(r) - v * sin(r), y + v * cos(r) + z * sin(r))
  }
  stroke(col, 4.5, op)
}
function trace(f, p, col, w = 5, A = 1, show = 1, start = 0, end = 237, n = 352) {
  if (!show || A < 0.001) return
  let m = max(1, Math.ceil(show * n))
  c.beginPath()
  for (let j = 0; j <= m; j++) {
    let u = mix(start, end, (j * show) / m)
    c.lineTo(p.X(u), p.Y(f(u)))
  }
  stroke(col, w, A)
}
function panel(x, y, w, h = (w * 176) / 237, Xmax = 237, Ymax = 176) {
  let left = x - w / 2,
    top = y - h / 2
  return { x, y, w, h, left, top, X: u => left + (u * w) / Xmax, Y: v => top + (v * h) / Ymax, Xmax, Ymax }
}
function axis(p, t = 1, a = -2, b = -1, txt = true) {
  let k = E(t, a, b),
    s = min(48, 0.09 * p.w)
  line(p.left, p.top + p.h, p.left + p.w * k, p.top + p.h, M, 3.3, k)
  line(p.left, p.top + p.h, p.left, p.top + p.h * (1 - k), M, 3.3, k)
  if (txt) {
    put('x', p.x, p.top + p.h + 0.87 * s, s, t, a + 0.17, b + 0.2)
    put('y', p.left - 0.71 * s, p.y, s, t, a + 0.38, b + 0.47)
  }
}
// The fitted copy travels across a neighbouring plot. Its y label
// stays in front, with clearance only on the travelling stroke.
function carry(p, targets, fn) {
  c.save()
  for (const q of targets) {
    const r = min(48, 0.09 * q.w),
      x = q.left - 0.71 * r
    if (p.left > x + 21 || p.left + p.w < x - 21) continue
    c.beginPath()
    c.rect(-4, -4, 1928, 1088)
    c.moveTo(x + 21, q.y)
    c.ellipse(x, q.y, 21, 26, 0, 0, -2 * PI, true)
    c.clip()
  }
  clip(p, fn)
  c.restore()
}
function clip(p, fn) {
  c.save()
  c.beginPath()
  c.rect(p.left, p.top, p.w, p.h)
  c.clip()
  fn()
  c.restore()
}
function dot(x, y, r, color = C, alpha = 1) {
  if (alpha < 0.001 || r < 0.3) return
  disk(x, y, r + 1.7, K, alpha)
  disk(x, y, r, color, alpha)
}
function scatter(p, d, t = 1, a = -4, step = 0.113, col = C, r = 9, shift = 0) {
  for (let [j, [u, v]] of d.entries()) {
    let q = E(t, a + step * j, a + step * j + 0.39)
    dot(p.X(u), p.Y(v) + shift, r * q, col, q)
  }
}
const highAt = (i, u) => min(740, max(-531, high(i, u)))
const fit11 = fit(data[0], 11)
const xs = [378, 982, 1586]
const ridge = require('./bias.cjs').fit
function open(t) {
  // The two terms exchange prominence as the degree changes. Both plots
  // are refits on the teacher's 12-point draws, not stylised stock curves.
  const start = E(t, 4.14, 7.1)
  const show = E(t, 10, 13.61),
    split = E(t, 28.5, 33.36),
    away = E(t, 50.45, 54)
  let y = 148 + 595 * +(t > 30.76)
  let x = 960 - 260 * E(t, 7.4, 9.92) - 140 * split
  if (t > 15.3 && t < 16.62) {
    // Keep the four letters while adding the second power.
    const { drawWrite } = require('../../core/write.cjs')
    const a = book.get(key('bias')),
      b = book.get(key('bs')),
      p = (t - 15.3) / 1.32,
      r = E(p, 0, 0.57)
    const shapes = b.shapes.map((g, i) => {
      const h = a.shapes[i]
      if (!h) return { ...g, start: 0.3, span: 0.7 }
      return {
        ...g,
        X: mix((h.X * a.scale - a.ox + b.ox) / b.scale, g.X, r),
        Y: mix((h.Y * a.scale - a.oy + b.oy) / b.scale, g.Y, r),
        start: -1,
        span: 1
      }
    })
    drawWrite(c, { ...b, shapes }, x, y, 81, p, 1)
  } else {
    put('bias', x, y, 81 - 19 * split, t, 7.44, 8.83, (1 - away) * (1 - win(t, 15.3, 33.53, 0.65)))
    put('bs', x, y, 81, t, 15.37, 16.62, win(t, 15.31, 29.48, 0.68))
  }
  put('var', 1920 - x, y, 81 - 19 * split, t, 8.71, 10.32, (1 - away) * (1 - win(t, 28.72, 33.74, 0.82)))
  const dash = win(t, 11.4, 28.26, 1.45)
  line(899, 148, 1021, 148, W, 4, dash)

  let k = E(t, 12.6, 18.6),
    sh = E(t, 18.6, 23.99),
    merge = E(t, 47.3, 51.48)
  const w = 718 - 30 * split + 208 * (1 - start)
  for (let i = 0; i < 2; i++) {
    const u = i ? E(t, 31.98, 33.36) : 1
    if (!u) continue
    const x = 960 + (i ? 1 : -1) * 400 * split,
      p = panel(x, 495 - 149 * split - 68 * (1 - start), w, 498 - 61 * split + 120 * (1 - start))
    scope(u * (1 - merge), () => {
      axis(p, t, 0.05, 1.53, false)
      const regular = ridge(0, 5, sh * 0.09)
      const f = z => (i ? highAt(0, z) : mix(linear(0, z), regular(z), k * (1 - split)))
      clip(p, () => {
        trace(truth, p, Y, 5.8, 1, E(t, 10.34, 12.26), 7)
        trace(f, p, R, 5.2, 1, E(t, 12.35, 14.08), 0, 237, 986)
      })
      scatter(p, data[0], t, 0.82, 0.265)
    })
    label(
      i ? 'Overfit' : 'Underfit',
      960 + (i ? 1 : -1) * 400,
      631,
      53,
      i ? C : Y,
      win(t, i ? 33.09 : 34.4, 46.95, 1.91)
    )
  }
  label('Regularization', 960, 818, 51, L, win(t, 18.62, 29.75, 1.88))
  if (t > 48) scope(E(t, 48.59, 51.63), () => riskPlot(t))
}
function riskPlot(t) {
  // Same measured U and double descent as parts b and h.
  const modern = E(t, 78.8, 85.81),
    shrink = E(t, 94.3, 98.58)
  const p = panel(960 - 433 * shrink, 397, 1178 - 496 * shrink, 503 - 108 * shrink, 1, 1)
  let f = E(t, 49, 53.42)
  axis(p, t, 48.8, 50.82, false)
  function path(fn, col, w = 5, op = 1, d = 1) {
    if (op < 0.001) return
    c.beginPath()
    for (let j = 0; j <= 326; j++) {
      let u = (d * j) / 326
      c.lineTo(p.X(u), p.Y(1 - fn(u)))
    }
    stroke(col, w, op)
  }
  let v = E(t, 52.7, 55.2),
    b = E(t, 54.91, 57.8),
    rg = win(t, 60.09, 70.01, 2.71)
  path(u => uShape(u).bias2, Y, 5.6, (1 - modern) * v)
  path(u => uShape(u).variance, C, 5.6, (1 - modern) * b)
  const center = peak + 0.002
  c.beginPath()
  for (let j = 0; j <= 450; j++) {
    let u = (j / 450) * f,
      x = mix(u, u * center, modern),
      y = mix(uShape(u).test, testError(u * center), modern)
    c.lineTo(p.X(x), p.Y(1 - y))
  }
  stroke(modern > 0.5 ? R : W, 5.6)

  if (modern > 0.99) {
    let k = E(t, 85.45, 91.76)
    c.beginPath()
    for (let j = 0; j <= 310; j++) {
      let x = mix(center, 1, (k * j) / 310)
      c.lineTo(p.X(x), p.Y(1 - testError(x)))
    }
    stroke(R, 5.6)
  }
  let u = 0.93 - 0.36 * E(t, 62.1, 66.2)
  line(p.X(u), p.Y(1), p.X(u), p.Y(1 - uShape(u).test), G, 4, rg)
  dot(p.X(u), p.Y(1 - uShape(u).test), 11, G, rg)
  label('Regularization', 960, 122, 48, G, rg)
  put('bs', p.x - 315, 761, 62, t, 53.19, 55.4, 1 - E(modern, 0, 0.44))
  put('var', p.x + 315, 761, 62, t, 55.23, 57.53, 1 - E(modern, 0, 0.44))
  label('Double descent', p.x, 758 - 54 * shrink, 56, R, E(modern, 0.42, 1))
  if (t > 95) {
    const x = 1419,
      y = 394,
      w = 462,
      X = z => x + ((z - 67.5) * w) / 35,
      V = z => y + ((67.5 - z) * w) / 35
    const a = E(t, 96.46, 99.38)
    line(X(50), V(50), X(85), V(50), M, 3, a)
    line(X(50), V(50), X(50), V(85), M, 3, a)
    label('ImageNet', x, V(50) + 64, 46, W, a)
    scope(a, () => {
      c.translate(X(50) - 47, y)
      c.rotate(-PI / 2)
      label('ImageNetV2', 0, 0, 45, C)
    })
    let k = E(t, 100, 102.93)
    line(X(50), V(50), X(50 + 35 * k), V(50 + 35 * k), M, 3, k)
    for (let [i, [u, v]] of cloud.entries())
      dot(X(u), V(v), 7.5 * E(t, 102.06 + 0.148 * i, 102.53 + 0.148 * i), C)
    let lineQ = E(t, 106.6, 110.05),
      ve = mix(f0, 85, lineQ)
    line(X(f0), V(50), X(ve), V(reg(ve)), Y, 4, lineQ)
    label('schematic', x, V(85) - 52, 40, M, E(t, 102.3, 105.2))
  }
}
function splitBars(t) {
  const colors = [C, G, L],
    words = ['Train', 'Dev', 'Test']
  let k = E(t, 122.63, 124.47),
    appearing = E(t, 118.67, 121.74)
  let yy = 426 - 227 * k
  for (let j = 0; j < 3; j++) {
    let v = E(t, 118.08 + 1.19 * j, 119.26 + 1.19 * j) * (1 - k),
      x = 497 + 463 * j + (j ? 0 : 463 * (1 - E(t, 118.96, 120.62)))
    label(words[j], x, yy, 62, colors[j], v)
    line(x - 188, yy + 82, x + 188, yy + 82, colors[j], 8, v)
  }
  const step = E(t, 125.68, 130.89)
  const n = E(t, 132.38, 134.55)
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 5; j++) {
      let w = k * E(t, 123.96 + 0.79 * i, 124.65 + 0.79 * i) * (1 - n)
      box(399 + j * 228, 171 + i * 98, 211, 73, i === j ? G : C, w, 4)
    }
  label('5-fold cross-validation', 960, 718, 55, W, k * (1 - n))
  // The four runs from the original A-H slide. No invented scores.
  const alive = [[0, 1, 2, 3, 4, 5, 6, 7], [0, 2, 4, 6], [0, 2], [0]]
  const width = 63
  let out = E(t, 159.78, 162.36)
  for (let j = 0; j < 4; j++) {
    let l = 2 ** j,
      d = E(t, 134.01 + 3.67 * j, 136.36 + 3.67 * j)
    for (let i of alive[j]) {
      let p = E(t, 149.13, 154.2) * (i === 0)
      box(425 + width * (l - 1), 118 + 79 * i, (l * width - 3) * d, 51, [C, B, G, Y][j], n, 2)
      if (!j) label('ABCDEFGH'[i], 359, 143 + 79 * i, 40, i ? W : mixColor(p), n * E(t, 133.64, 134.5))
    }
  }
  function mixColor(p) {
    return p > 0.5 ? Y : W
  }
  label('Hyperband', 960, 808, 62, Y, E(t, 133.62, 134.63))
  let p = E(t, 149.64, 155.14)
  if (p > 0) {
    line(425, 104, 425 + 15 * width * p, 104, Y, 3.5, n)
    label('A', 1447, 143, 47, Y, p)
  }
}
function generalize(t) {
  let q = E(t, 172.57, 177.65),
    fade = 1 - E(t, 202.15, 203.17)
  let w = 874 - 218 * q
  const P0 = panel(960 - 407 * q, 396, w, 500 - 60 * q),
    P1 = panel(1367, 396, w, 500 - 60 * q)
  let done = E(t, 176.98, 180.84)
  scope(fade, () => {
    axis(P0, t, 161.15, 163.19)
    scatter(P0, data[0], t, 165, 0.27)
    put('q', 960, 775, 75, t, 168.75, 170.23, 1 - q)
    let g = E(t, 175.43, 178.44)
    clip(P0, () => trace(x => quad(0, x), P0, R, 5.7, 1, g))
    label('Train', P0.x, 748, 53, C, q)
    scope(q, () => {
      axis(P1, t, 175.18, 177.38)
      scatter(P1, data[1], t, 178.76, 0.188, G)
      label('Test', P1.x, 748, 53, G, E(t, 179.2, 180.85))
    })
    if (done) {
      let a = E(t, 180.14, 185.49),
        b = E(t, 187.49, 190.78)
      let p = panel(mix(P0.x, P1.x, a), 396 - 64 * sin(a * PI), w, P0.h)
      carry(p, [P1], () => trace(x => quad(0, x), p, R, 5.6, done))
      if (b) {
        for (let [u, v] of data[1]) line(P1.X(u), P1.Y(v), P1.X(u), P1.Y(mix(v, quad(0, u), b)), L, 3.8, b)
        scatter(P1, data[1], t, 178.76, 0.188, G)
      }
    }
  })
}
// Pixel centres in the earlier, single-plot example at 04:12.
// The two marks next to x=194 are superposed; keep their visible footprint.
const initial = [
  [145, 183],
  [178, 163],
  [193.5, 194.5],
  [300, 107],
  [401, 82],
  [498, 111],
  [511, 167],
  [527, 161],
  [560, 160],
  [575, 184]
]
const lf = fit(
  initial.map(([u, y]) => [(u * 237) / 642, y]),
  2
)
const base = x => 0.002020646 * x * x - 1.552118 * x + 382.34737
const eqNames = ['h', 'eq', 't2', 'xs', 'plus', 't1', 'x', 'plus', 't0']
function quadratic(t, alpha = 1) {
  const fly = E(t, 228.65, 234.52)
  let s = 83 - 27 * fly,
    gap = 14 - 4 * fly,
    x = 960 - 468 * fly,
    y = 183 + 73 * E(t, 231.91, 235.43)
  const q = row(eqNames, x, y, s, gap)
  const room = win(t, 217.87, 228.03, 0.75)
  for (let j of [2, 5, 8]) q.forEach((p, i) => (p[1] += room * (i < j ? -19 : i > j ? 19 : 0)))
  for (let [i, v] of q.entries()) {
    let a = [206.2, 211, 212.11, 213.02, 213.93, 214.12, 214.71, 215.04, 215.35][i]
    let b = [208.16, 211.65, 213.19, 214.01, 214.27, 214.78, 215.11, 215.42, 216.12][i]
    let dx = [2, 5, 8].includes(i) ? 5 : 0
    if (i === 3) v[2] -= s * 0.08
    if (i === 6) v[2] += s * 0.032
    put(...v, t, a, b, alpha)
  }
  const from = q[0][1] - width('h', s) / 2 - 29,
    to = q.at(-1)[1] + width('t0', s) / 2 + 27 + 11 * room
  if (t > 212 && t < 228) {
    let p = E(t, 212.97, 216.13),
      a = 1 - E(t, 225.65, 227.22)
    let ww = to - from,
      hh = 138 + 14 * room
    const seq = [
      [from, y + hh / 2],
      [to, y + hh / 2],
      [to, y - hh / 2],
      [from, y - hh / 2],
      [from, y + hh / 2]
    ]
    for (let i = 0; i < 4; i++) {
      let f = E(p, [0, 0.39, 0.49, 0.89][i], [0.39, 0.49, 0.89, 1][i])
      if (f > 0) line(...seq[i], mix(seq[i][0], seq[i + 1][0], f), mix(seq[i][1], seq[i + 1][1], f), R, 4, a)
    }
    for (let [j, i] of [2, 5, 8].entries())
      ink(t, q[i][1], y, 58, 60, 218.62 + 1.31 * j, 219.61 + 1.31 * j, 227.28)
  }
  const obs = row(['yobs', 'eq', 'truth', 'plus', 'eps'], 497, 452, 62, 18)
  const space = win(t, 237.9, 248.51, 0.66)
  obs.forEach((p, i) => (p[1] += space * [-38, -24, -9, 7, 7][i]))
  const timing = [
    [237.65, 238.87],
    [240.49, 241.06],
    [241.21, 243.7],
    [243.76, 244.15],
    [244.11, 245.06]
  ]
  for (let [i, v] of obs.entries()) {
    put(...v, t, ...timing[i], alpha)
  }
  ink(t, obs[0][1], 451, 58, 66, 238.92, 240.41, 247.64)
  ink(t, obs[2][1], 451, width('truth', 62) / 2 + 20, 96, 241.4, 243.36, 247.81, R, 0.017)
  let e = type(['eps', 'normal'], 495, 622, 60, t, 245.54, 2.11, 14, alpha)
}
function example(t) {
  let right = E(t, 228.65, 234.52),
    zoom = E(t, 269.34, 273.99),
    ret = E(t, 333.11, 333.85)
  let x = 960 + 434 * right * (1 - zoom),
    y = 511 - 77 * right
  let p = panel(x, y, 943 - 91 * right + 280 * zoom, 402 + 89 * right + 69 * zoom, 642, 356)
  let a = E(t, 202.37, 202.82) * (1 - ret)
  scope(a, () => {
    axis(p, t, 202.44, 203.28)
    let dark = win(t, 227.1, 233.5, 1.33) * 0.7
    let v = win(t, 297.39, 308.75, 2.16),
      repeated = 2
    let no = E(t, 244.11, 246.84)
    clip(p, () => {
      trace(base, p, Y, 5.9, 1 - dark, E(t, 206.36, 209.84), 19, 642)
      trace(base, p, R, 4.2, 1 - E(t, 261.18, 262.54), E(t, 255.12, 258.2), 19, 642)
      for (let [i, [u, z]] of initial.entries()) {
        let w = E(t, 231.16 + 0.29 * i, 231.82 + 0.29 * i),
          k = E(t, 259.89 + 0.11 * i, 260.27 + 0.11 * i)
        let h = i === repeated ? 1 : 1 - v
        let drift = 1 - (1 - no) * win(t, 236.56, 248.83, 2.33)
        let ix = p.X(u),
          iy = p.Y(z)
        let y0 = p.Y(base(u))
        let rr = win(t, 243.54, 249.42, 1.41) + win(t, 263.22, 267.67, 1)
        if (i >= 6 || t < 254) line(ix, y0, ix, mix(y0, iy, rr), L, 4.6, rr * h)
        dot(ix, mix(y0, iy, drift), 9.4 * w + 2.3 * k, C, h * w)
      }
    })
    for (let [j, i] of [5, 4, 3].entries()) {
      let [u, v] = initial[i]
      ink(t, p.X(u), p.Y(v), 26, 19, 261.78 + j * 0.59, 262.31 + j * 0.59, 265.83)
    }
    ink(t, p.X(322), p.Y(139), p.w * 0.418, p.h * 0.24, 285.46, 288.41, 291.56, R, 0.04)
    ink(t, p.X(175), p.Y(184), 66, 59, 297.58, 299.31, 302.05)
    for (let i = 0; i < 4; i++) {
      let z = E(t, 299 + i * 1.55, 299.69 + i * 1.55) - E(t, 299.87 + i * 1.55, 300.44 + i * 1.55)
      dot(p.X(193.5), p.Y(194.5), 11 + 4 * z, C, z)
    }
    put('S', p.x, p.top - 63, 64, t, 272.26, 273.55, 1 - ret)
    // Look at the fitted function and the true function in the same axes.
    let show = win(t, 311.62, 324.95, 2.58)
    if (show > 0) {
      clip(p, () => {
        trace(u => lf((u * 237) / 642), p, R, 5, show, E(t, 311.75, 315.54), 19, 642)
      })
      scatter(p, initial, t, 210, 0.04, C, 11.7)
      put('train', p.X(510), p.top + 24, 54, t, 312.62, 314.76, show)
    }
  })
  if (t < 271.8) scope(1 - E(t, 267.68, 269.31), () => quadratic(t))
}

// The three plots stay in place until the next act. Common scale, no
// per-plot normalization. The origin and direction agree with the slide.
function triple(t) {
  const zoom = E(t, 541.62, 545.36) - E(t, 562.78, 566.77)

  const isHigh = E(t, 516.88, 521.07)
  const lowVar = win(t, 605.52, 615.78, 3.07)
  const align = win(t, 570.27, 588.25, 1.1)
  const sx = 40 + 12 * win(t, 580.8, 585.13, 2.04)
  const choose = E(t, 482.08, 483.83) + E(t, 484.45, 485.86) - 2 * E(t, 486.1, 488.04)
  const lagrange = win(t, 545.32, 565.4, 3.67)
  const back = win(t, 555.72, 560.83, 1)
  for (let i = 0; i < 3; i++) {
    const p = panel(xs[i] + (i ? 0 : 582) * zoom, 443 - 39 * zoom, 508 + 243 * zoom)
    const op = i ? 1 - E(t, 541.07, 542.57) + E(t, 565.85, 567.48) : 1
    if (op < 0.001) continue
    const quadStroke = 360.16 + i * 1.08,
      noise = win(t, 365.35 + 0.74 * i, 375.07, 0.86)
    const guide = win(t, 348.43, 354.21, 2) + win(t, 403.46, 411.71, 2.56)
    const ideal = win(t, 402.49, 409.5, 1.93)
    const place = [431.55, 439.7, 443.55][i]
    const lineWrite = E(t, place, place + [3.49, 2.65, 2.27][i])
    const residual =
      (i ? 0 : win(t, 436.45, 440.93, 0.91)) + win(t, 461.33, 467.62, 1.54) + win(t, 488.99, 496.64, 1.49)
    const f = u => {
      if (choose > 0) {
        let j = (i + 1) % 3,
          k = (i + 2) % 3
        return choose > 1
          ? mix(linear(j, u), linear(k, u), choose - 1)
          : mix(linear(i, u), linear(j, u), choose)
      }
      if (!isHigh) return linear(i, u)
      let value = highAt(i, u)
      if (lagrange && i === 0) value = mix(value, min(740, max(-531, fit11(u))), lagrange)
      if (lowVar > 0) value = mix(value, quad(i, u), lowVar)
      return mix(linear(i, u), value, isHigh)
    }
    scope(op, () => {
      axis(p, t, 333.19 + 0.41 * i, 334.09 + 0.54 * i)
      let x = p.x,
        y = p.top - 64
      put('S' + i, x, y, 53, t, 336.44 + i * 0.87, 337.37 + i * 0.87)
      let reveal = E(t, 334.33 + i * 0.78, 336.27 + i * 0.84)
      let emphasize = win(t, 534.11 + i * 1.76, 536.53 + i * 1.76, 0.76)
      clip(p, () => {
        trace(truth, p, Y, 4.7 + 2.96 * guide, 1, reveal, 6, 237, 192)
        trace(truth, p, R, 4.2, 1 - E(t, 368.02, 370.64), E(t, quadStroke, quadStroke + 1.12), 6)
        trace(truth, p, R, 5.7, ideal, E(t, 403.42, 405.79), 6)
        // The distance to the best line is swept over the same domain.
        const sweep = E(t, 474.57, 479.18),
          check = win(t, 468.05, 482.48, 1.71)
        if (check > 0) {
          let u0 = mix(32, 224, sweep)
          for (let j = 14; j <= 232; j += 4.2) {
            let a = check * (0.17 + 0.7 * exp(-((j - u0) ** 2) / 85))
            line(p.X(j), p.Y(truth(j)), p.X(j), p.Y(linear(i, j)), L, 3.1, a)
          }
          line(p.X(u0), p.Y(truth(u0)), p.X(u0), p.Y(linear(i, u0)), L, 5, check)
        }
        const penAt = [534.15, 536.35, 537.83][i]
        if (lineWrite > 0) {
          trace(f, p, R, 5.1 + 2.4 * emphasize, 1 - 0.62 * back, lineWrite, 0, 237, isHigh ? 1350 : 192)
          const j = E(t, penAt, penAt + 1.49)
          if (t > 534 && t < 541) trace(f, p, R, 7, 1 - E(t, penAt + 1.42, penAt + 2.29), j, 0, 237, 1045)
        }
        if (back) trace(u => linear(i, u), p, W, 4.9, back, E(t, 555.8, 556.69))
        for (let [u, v] of data[i]) {
          const ix = p.X(u),
            iy = p.Y(v)
          if (noise) line(ix, iy, ix, p.Y(mix(v, truth(u), noise)), L, 4.7, noise)
          let k = max(residual, back)
          if (k) line(ix, iy, ix, p.Y(mix(v, linear(i, u), k)), L, 4.3, k)
        }
      })
      scatter(p, data[i], t, 336.55 + i * 1.17, 0.133, C, 8.64 + 2 * zoom)
      // Ticks and curves follow the teacher's stylus.
      if (i === 0) {
        for (let [j, u] of [37.6, 56.3, 92.9].entries()) {
          let d = E(t, 366.46 + j * 0.58, 366.86 + j * 0.58) * (1 - E(t, 371.9, 373.46))
          line(p.X(u), p.Y(176) + 9, p.X(u), p.Y(176) + 9 - 26 * d, R, 4.85, d)
        }
        if (zoom > 0.99 && t > 545) {
          for (let [j, [u, v]] of data[0].entries()) {
            let z = E(t, 548.4 + 0.24 * j, 548.85 + 0.24 * j) * (1 - E(t, 562.14, 562.67)) * (1 - back)
            dot(p.X(u), p.Y(v), 10.6, G, z)
          }
        }
      }
      if (t > 388 && t < 414) {
        let a = [389.2, 390.54, 392.18][i]
        put('h' + i, p.x, 779, 56, t, a, a + 1.36, 1 - E(t, 407.84, 412.28))
      }
      if (t > 570 && t < 589) {
        // Same x in all three panels. Middle prediction is finite but
        // off scale. Keep the arrow clipped to the common plotting frame.
        let start = [574.59, 570.44, 573.11][i]
        let u = p.X(sx),
          z = highAt(i, sx),
          v = p.Y(max(0, z))
        let k = E(t, start, start + 0.85)
        let h = mix(p.Y(176), v, k)
        line(u, p.Y(176), u, h, P, 4.5, k * align)
        if (z < 0) arrow(u, h + 77, u, h - 23, P, 5, k * align, 19)
        else dot(u, h, 11.5, P, k * align)
        put('xstar', u, p.Y(176) + 36, 46, t, start, start + 0.47, align)
        if (z >= 0) ink(t, u, v, 26, 25, start + 0.52, start + 1.17, 579.56)
      }
      ink(t, x, y, width('S' + i, 53) / 2 + 26, 48, 589.06 + 0.63 * i, 589.61 + 0.63 * i, 595.09)
    })
  }
  // Pass a copy across the other draws without changing the original.
  if (t > 449.53 && t < 460.84) {
    const k = E(t, 449.59, 453.3) + E(t, 454.87, 458.11)
    const p = panel(xs[0] + 604 * k, 443 - 25 * sin(k * PI), 508)
    const z = win(t, 449.61, 460.37, 1.23)
    carry(
      p,
      [1, 2].map(i => panel(xs[i], 443, 508)),
      () => trace(u => linear(0, u), p, U, 4.5, z)
    )
  }
  const compare = win(t, 419.23, 431.76, 1.18) + win(t, 505.51, 510.12, 1.13)
  if (compare) {
    put('par', 596, 781, 59, t, 422.77, 424.72, compare)
    put('line', 1324, 781, 59, t, 420.72, 422.63, compare)
  }
  let r = win(t, 469.85, 487.92, 2.11)
  put('err', 960, 785, 59, t, 470.92, 474.07, r)
  label('High bias', 697, 775, 64, Y, win(t, 495.72, 505.27, 1.18))
  label('Underfit', 1223, 775, 64, R, win(t, 500.01, 505.27, 1.33))
  if (t >= 510 && t < 542) {
    let s = E(t, 511.07, 515.44),
      r = row(['left', 'other'], 960, 783, 56, 13)
    put('left', mix(960, r[0][1], s), 783, 56, t, 510.21, 511.29, 1 - E(t, 540.01, 541.88))
    put(...r[1], t, 514.68, 520, 1 - E(t, 540.01, 541.88))
  }
  label('Lagrange', 960, 806, 59, W, win(t, 544.82, 551.7, 1.34))
  put('interp', 960, 806, 60, t, 552, 554.87, (1 - back) * (1 - E(t, 562.47, 563.81)))
  put('par', 960, 778, 56, t, 597.09, 599.2, 1 - E(t, 601.78, 603.94))
  label('Lower variance', 960, 779, 58, G, win(t, 606.9, 615.4, 1.99))
  if (t >= 618.07 && t < 633.4) {
    let a = win(t, 618.43, 632.78, 2.16)
    type(['left', 'other'], 960, 778, 56, t, 618.85, 3.1, 13, a)
  }
  label('High variance', 677, 778, 62, C, win(t, 637.5, 653.71, 1.42))
  label('Overfit', 1257, 778, 62, R, win(t, 639.03, 653.71, 1.48))
}
function draw(t) {
  if (t < 120.3) scope(1 - E(t, 118.07, 118.96), () => open(t))
  if (t > 118.01 && t < 162.52) scope(1 - E(t, 160.85, 162.5), () => splitBars(t))
  if (t >= 161.12 && t < 204.87) generalize(t)
  if (t > 201.89 && t < 335.5) example(t)
  if (t >= 332.95) triple(t)
}
module.exports = { init, draw }
