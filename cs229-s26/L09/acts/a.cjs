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
  data,
  kms,
  plane,
  axes,
  center,
  cross,
  loop
} = require('./kmeans.cjs')
const { PI, cos, sin, max, min, exp, abs } = Math
const extra = {
  pos: ['+', R],
  neg: ['-', C],
  elbo: [T`\mathrm{ELBO}`, Y],
  gmmName: [T`\text{Gaussian mixture model}`, G],
  epoch: [T`\text{Expectation maximization}`, W],
  f: ['f', G],
  jensen: [T`\text{Jensen's inequality}`, L]
}
async function init() {
  await load(extra)
}
// The opening uses the lecturer's six points and his later one-dimensional
// mixture, not a sample from a pseudo-random distribution.
function split(t, x, y, k, a, b, r, paint = 1) {
  const p = plane(x, y, k)
  p.points.forEach(([u, v], i) => {
    const z = E(t, a + ((b - a) * i) / 7, a + ((b - a) * (i + 2)) / 7)
    const tone = i < 3 ? C : R
    const h = mix(1, 1.21, r) + (1 - E(t, 2.17, 17.16)) * 0.78
    disk(u, v, 12 * h, W, z)
    disk(u, v, 12 * h, tone, z * paint * E(r, i / 8, (i + 3) / 8))
  })
  for (const [j, [u, v]] of [
    [0, [388, 204]],
    [1, [522, 117]]
  ]) {
    const [X, Y] = p.pt([u, v])
    loop(
      t,
      X,
      Y,
      49 * k,
      45 * k,
      a === 0.05 ? 26.98 + j * 1.5 : a,
      a === 0.05 ? 29.45 + j * 1.5 : b,
      j === 0 ? C : R,
      paint * r
    )
  }
}
function mixture(t, x, y, k, show = 1) {
  // Traces from the projection at 2272 s in a 690-px wide reference.
  const xx = z => x + (z - 251) * k,
    yy = v => y + (v - 123) * k
  line(xx(128), yy(149), xx(371), yy(149), M, 3, show)
  for (const u of [146, 164, 186, 206, 234, 250, 266, 293, 316, 330, 351]) {
    disk(xx(u), yy(149), 5.4, W, show)
  }
  for (const [m, s, h, col] of [
    [190, 19, 51, C],
    [290, 30, 31, R]
  ]) {
    c.beginPath()
    for (let j = 0; j < 170; j++) {
      let z = 128 + (j / 169) * 244 * show
      let d = (z - m) / s
      c.lineTo(xx(z), yy(148 - h * exp(-0.5 * d * d)))
    }
    stroke(col, 5.5, show)
  }
}
function duo(t, left = 0, rise = 0) {
  const x = 960 - 438 * left,
    y = 386 - 63 * rise
  split(
    t,
    x,
    y,
    2.45 + 1.94 * (1 - E(t, 2.17, 17.16)),
    0.05,
    2.74,
    E(t, 27, 32.36),
    1 - win(t, 58, 67, 0.96) * 0.68
  )
  put('km', x, y + 295, 76, t, 37.52, 39.61)
  const a = E(t, 38.17, 40.93)
  if (left > 0)
    scope(left, () => {
      mixture(t, 1400, y + 30, 2.8, a)
      put('gmmName', 1400, y + 295, 58, t, 39.1, 41.58)
    })
}
function opening(t) {
  const progress = E(t, 32.69, 38.64),
    e = E(t, 46, 49.31)
  duo(t, progress, e)
  per(t, 16.54, 31.09, () => note('Unsupervised', 960, 686, 68, W, t, 16.89, 19.54))
  const fade = 1 - E(t, 72.4, 75.64)
  scope(fade, () => {
    put('epoch', 863, 757, 66, t, 48.41, 51.55)
    put('em', 1445, 756, 67, t, 51.42, 52.83)
    under({ x: 856, y: 757, w: 822, h: 62 }, t, 51.84, 56.65, R)
    under({ x: 1445, y: 757, w: 112, h: 61 }, t, 52.85, 56.65, R)
  })
  put('elbo', 960, 759, 75, t, 75.74, 77.51, 1 - E(t, 81.26, 82.86))
  under({ x: 1400, y: 618, w: 690, h: 67 }, t, 85.29, 95.61, R)
  under({ x: 522, y: 618, w: 245, h: 67 }, t, 87.33, 92.83, Y)
}
const supervised = [
  [222, 165],
  [233, 189],
  [261, 197],
  [275, 138],
  [311, 149],
  [309, 166]
]
const unlabeled = [
  [524, 164],
  [524, 202],
  [569, 192],
  [604, 129],
  [640, 128],
  [639, 155]
]
function soft(t) {
  const join = E(t, 108.52, 115.87)
  const x = 522 + 438 * join,
    y = 323 + 94 * join
  scope(1 - E(t, 106, 109), () => mixture(t, 1400, 353, 2.8))
  put('gmmName', 1400, 618, 58, 1, -1, 0, 1 - E(t, 106, 108.61))
  put('km', 522, 618, 76, 1, -1, 0, 1 - E(t, 106, 108.61))
  const p = plane(x, y, 2.45 + 2.21 * join)
  p.points.forEach(([u, v], i) => {
    const settle = E(t, 101.13, 106.08)
    disk(u, v, mix(12 * 1.21, 14.5, settle), W)
    disk(
      u,
      v,
      mix(12 * 1.21, 14.6, settle),
      i < 3 ? C : R,
      (1 - win(t, 109, 122.76, 2)) * (1 - E(t, 127.34, 133.63))
    )
  })
  for (const [j, [u, v]] of [
    [0, [388, 204]],
    [1, [522, 117]]
  ]) {
    const [X, Y] = p.pt([u, v]),
      r = 2.45 + 2.21 * join
    loop(t, X, Y, r * 49, r * 45, 90, 92, j ? R : C, 1 - E(t, 101.13, 106.08))
    loop(t, X, Y, r * 49, r * 45, 120.32 + j * 0.6, 122.17 + j * 0.6, j ? R : C, 1 - E(t, 127.37, 133.61))
  }
}
function signed(t, shift, k, gone = 0, joke = 0) {
  const x = 960 - 460 * shift,
    y = 434 - 100 * E(t, 166, 169.71)
  const X = u => x + k * (u - 257),
    Y = v => y + k * (v - 164)
  const s = k / 4.31
  axes(t, X(208), Y(212), 140 * k, 117 * k, 147.42, 150.07)
  const appear = [153.61, 155.41, 157.04, 159.28, 160.39, 161.12]
  for (const [i, [u, v]] of supervised.entries()) {
    const jitter = sin(i * 4.48) * 6 * joke
    const xx = X(u + jitter),
      yy = Y(v + jitter * 0.66)
    put(i < 3 ? 'pos' : 'neg', xx, yy, 76 * s, t, appear[i], appear[i] + 0.65, 1 - gone)
    if (gone) disk(xx, yy, 12.1 * s, W, gone)
  }
  const a = E(t, 165.58, 167.39)
  const q = x => Y(107 + (x - 197) * 0.958 + 9 * joke * sin(x * 0.123))
  if (a > 0) {
    c.beginPath()
    for (let j = 0; j <= 73; j++) {
      const u = 197 + (150 * j * a) / 73
      c.lineTo(X(u), q(u))
    }
    stroke(L, 5.5, a * (1 - gone))
  }
  const v = E(t, 254.83, 257.05)
  line(X(197), Y(96), X(197 + 160 * v), Y(96 + 145 * v), R, 5, win(t, 254.73, 261.88))
  note('Supervised', x, Y(248), 57, L, t, 168.96, 173.42, 1 - gone)
  label('GDA', x, 104, 57, M, win(t, 230.5, 237.22))
  put('pos', x - 148, Y(272), 56, t, 175.25, 175.89, 1 - gone)
  put('neg', x - 71, Y(272), 56, t, 175.98, 176.75, 1 - gone)
  note('labels', x + 73, Y(272), 52, W, t, 176.54, 179.05, 1 - gone)
  for (const [j, [u, v]] of [
    [0, [240, 181]],
    [1, [292, 147]]
  ]) {
    const b = j ? 216.46 : 215.47
    loop(t, X(u), Y(v), k * (j ? 39 : 36), k * 29, b, b + 1.27, R, win(t, b, 221.71, 0.6), 0.28)
  }
}
function bare(t, x, y, k, show = 1, tag = 1) {
  const X = u => x + (u - 582) * k,
    Y = v => y + (v - 164) * k
  axes(t, X(496), Y(219), 181 * k, 132 * k, 182.67, 186.38)
  for (let [i, [u, v]] of unlabeled.entries()) {
    const a = E(t, 187.69 + 0.54 * i, 188.12 + 0.54 * i)
    disk(X(u), Y(v), 12.2 * show, W, a)
  }
  note('Unsupervised', x, Y(248), 57, W, t, 199.51, 203.61, tag)
  note('No labels', x, Y(272), 52, W, t, 204.06, 207.62, tag)
  for (const [j, [u, v]] of [
    [0, [541, 184]],
    [1, [638, 132]]
  ]) {
    loop(
      t,
      X(u),
      Y(v),
      k * (j ? 44 : 46),
      k * (j ? 33 : 37),
      227.09 + j,
      228.57 + j,
      R,
      win(t, 226.9, 233.82)
    )
    const r = win(t, 239.17, 247.51, 0.99) + win(t, 264.13, 271.58, 1.21)
    loop(
      t,
      X(u),
      Y(v),
      k * (j ? 44 : 46),
      k * (j ? 33 : 37),
      239.17 + j * 0.94,
      240.58 + j * 0.94,
      j ? R : C,
      r
    )
  }
}
function compare(t) {
  const shift = E(t, 175.51, 181.99),
    k = 4.31 - 0.65 * shift
  signed(t, shift, k)
  if (t > 182.22) bare(t, 1405, 334, 3.66)
}
function assumptions(t) {
  const side = E(t, 276.19, 280.08)
  const x = 960 - 419 * side,
    y = 362 - 9 * side
  bare(t, x, y, 4.12 - 0.24 * side, 1, 1)
  const both = 1 - E(t, 295.03, 296.69)
  note('Stronger assumptions', 1387, 311, 62, Y, t, 279.04, 281.25, both)
  note('Weaker guarantees', 1387, 484, 62, G, t, 280.94, 283.4, both)
  under({ x: 1387, y: 311, w: 583, h: 71 }, t, 286.72, 293.73, Y)
  put('km', 1387, 279, 84, t, 296.69, 299.81)
  note('Optimum', 1387, 446, 57, M, t, 299.37, 300.56)
  note('NP-hard', 1387, 585, 69, Y, t, 300.56, 302.42)
}
function labels(t) {
  const fade = E(t, 317.23, 322.1) - E(t, 333.36, 336.99),
    joke = win(t, 338.65, 342.19, 1.32)
  signed(t, 1, 3.66, fade, joke)
  bare(t, 1405, 334, 3.66)
}
function plan(t) {
  const r = E(t, 352.83, 357.12),
    s = E(t, 360.88, 364.37)
  const x = 960 - 458 * r,
    y = 396 - 92 * s
  const carry = E(t, 387.05, 389.81)
  put(
    'km',
    mix(x, 960, carry),
    mix(y + 297, 313, carry),
    76 + 18 * carry,
    t,
    344.41,
    346.83,
    1 - E(t, 393.01, 396.21)
  )
  scope(1 - E(t, 387.1, 388.64), () => {
    split(t, x, y, 2.52, 342, 344.97, E(t, 344.27, 348.09))
    scope(r, () => {
      mixture(t, 1393, y, 2.8, E(t, 354.9, 358.49))
      put('gmm', 1393, y + 297, 70, t, 355.68, 359.72)
    })
    const xx = 960 - 217 * E(t, 374.43, 377.88)
    put('jensen', xx, 740, 70, t, 363.44, 365.93)
    put('em', 1367, 740, 78, t, 376.8, 379.62)
    const a = E(t, 375.68, 378.62)
    arrow(1117, 740, 1117 + 110 * a, 740, M, 4, a, 16)
    loop(t, 1367, 740, 125, 72, 378.21, 381.07, R, 1 - E(t, 383.35, 386.11))
  })
}
function draw(t) {
  // Both stages show the same six points, two rings and density curves.
  if (t < 100) opening(t)
  else if (t < 147.65) scope(1 - E(t, 147.04, 147.65), () => soft(t))
  per(t, 147.07, 275.83, compare, 0.65)
  per(t, 275.47, 312.52, assumptions, 0.67)
  per(t, 312.24, 342.66, labels, 0.58)
  per(t, 342, 388, plan, 0.57)
}
module.exports = { init, draw, plan }
