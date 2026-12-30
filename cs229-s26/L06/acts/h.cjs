// CS229 S26 L06 3715.933–4248.417. All geometry local to this lecture.
'use strict'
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
  book,
  slot,
  scope,
  stroke,
  disk,
  line,
  grad,
  curve,
  tip,
  brace,
  write,
  label,
  arrow,
  box,
  ring,
  path,
  bez,
  textFont
} = require('../../core/stage.cjs')
const { uShape, fit } = require('./curves.cjs')
const sample = require('./a-points.json')[0]
const { min, max, cos, sin, exp, PI, abs, floor } = Math
const R = '#FF6652',
  M = '#BDCFE0',
  sky = '#69DEFF'
const token = k => 'h6' + k
const atoms = {
  test: [T`\mathrm{Test\ error}`, W],
  bias: [T`\mathrm{Bias}^2`, Y],
  variance: [T`\mathrm{Variance}`, C],
  noise: [T`\mathrm{Noise}`, L],
  plus: ['+', W],
  eq: ['=', W],
  Qm: ['?', Y],
  x: ['x', W],
  y: ['y', W],
  like: [T`y\mid x,\theta\sim \mathcal N(\theta^\top x,\sigma^2)`, C],
  prior: [T`\theta\sim\mathcal N(0,\tau^2I)`, Y],
  post: [T`\log P(\theta\mid S)`, W],
  neg: [T`-\frac{1}{2\sigma^2}`, C],
  samples: [T`\sum_{i=1}^n(y^{(i)}-\theta^\top x^{(i)})^2`, W],
  penalty: [T`-\frac{1}{2\tau^2}`, Y],
  norm: [T`\Vert\theta\Vert_2^2`, Y],
  cnst: [T`+\mathrm{const.}`, M],
  hat: [T`\hat\theta_{\rm MAP}`, W],
  min: [T`\underset{\theta}{\arg\min}`, W],
  half: [T`\frac12`, C],
  halfRho: [T`\frac{\rho}{2}`, P],
  rho: [T`\rho`, P],
  ratio: [T`\frac{\sigma^2}{\tau^2}`, P],
  N: ['n=15', C],
  zero: ['0', G],
  gt: [T`\gg`, W],
  a: ['A', G],
  b: ['B', Y],
  better: ['>', W],
  xx: ['y=x', W],
  pinv: [T`X^\dagger y`, Y],
  delta: [T`\approx 11`, Y],
  e: ['p', Y]
}
for (let n = 50; n <= 85; n += 5) atoms['n' + n] = [String(n), M]
async function init() {
  for (let [k, [latex, col]] of Object.entries(atoms)) await prep(token(k), latex, col)
}
function ink(k, x, y, s, t = 1, start = -2, d = 1, opacity = 1) {
  write(token(k), x, y, s, t, start, start + d, opacity)
}
function row(text, x, y, s, space = 0.19, maxW = 1730) {
  const words = text.split(' '),
    metrics = words.map(k => book.get(token(k)))
  const total = metrics.reduce((w, m) => w + m.w + space, -space)
  s = min(s, maxW / total)
  let a = x - (s * total) / 2
  return words.map((k, i) => {
    const m = metrics[i],
      w = m.w * s,
      h = m.h * s
    const v = {
      x: a + w / 2,
      y:
        y +
        s *
          ({ samples: 0.035, min: 0.091, cnst: 0.04, hat: -0.02, bias: -0.08, norm: -0.045, post: -0.017 }[
            k
          ] || 0),
      w,
      h,
      s,
      k
    }
    a += w + s * space
    return v
  })
}
function item(m, t, start = 0, d = 1, a = 1) {
  ink(m.k, m.x, m.y, m.s, t, start, d, a)
}
function paint(q, t, start = 0, dt = 0.22, d = 1, a = 1) {
  q.forEach((m, i) => item(m, t, start + i * dt, d, a))
  return q
}
function moving(a, b, p, dy = 0) {
  const [x, y] = arc([a.x, a.y], [b.x, b.y], p, dy)
  return { ...b, x, y, s: mix(a.s, b.s, p) }
}
function under(t, x, y, w, u, v, col = R, d = 0.72) {
  curve(
    [
      [x - w / 2, y],
      [x - w * 0.22, y + 3],
      [x + w * 0.29, y - 6],
      [x + w / 2, y]
    ],
    col,
    4.5,
    1 - E(t, v - 0.51, v),
    E(t, u, u + d)
  )
}
function loop(t, x, y, rx, ry, a, b, d = 0.85, col = R, angle = -0.071) {
  if (t < a || t > b) return
  let p = E(t, a, a + d)
  c.beginPath()
  c.ellipse(x, y, rx, ry, angle, -1.48, -1.48 + p * 6.58)
  stroke(col, 4.65, 1 - E(t, b - 0.47, b))
}
function mark(t, q, a, b, d = 1, col = R) {
  const p = E(t, a, a + d),
    alpha = 1 - E(t, b - 0.47, b)
  curve(q, col, 4.6, alpha, p)
  if (p > 0.055 && alpha > 0.001) tip(q, col, 17, alpha, p)
}
function plot(fn, a, b, col, width = 5.7, p = 1, alpha = 1, n = 330) {
  if (p <= 0.001 || alpha <= 0.001) return
  c.beginPath()
  for (let j = 0; j <= n; j++) c.lineTo(...fn(mix(a, b, (p * j) / n)))
  stroke(col, width, alpha)
}
function dash(x, y, u, v, col, w = 3, a = 1) {
  scope(a, () => {
    c.setLineDash([10, 11])
    line(x, y, u, v, col, w)
  })
}
function decomposition(t) {
  const p = E(t, 3718.2, 3721.17)
  const y = 431 - 245 * p
  const q = paint(row('test eq bias plus variance plus noise', 960, y, 86 - 18 * p, 0.26), t)
  const band = E(t, 3719.84, 3723.61)
  scope(E(t, 3719.84, 3721.45), () => {
    const x = 391,
      v = 734,
      h = 450,
      w = 1138
    arrow(x, v, x, v - h, M, 3.3)
    arrow(x, v, x + w + 38, v, M, 3.3)
    label('Error', x - 84, v - h + 44, 43, W)
    label('Model complexity', 960, 797, 45, W)
    plot(u => [x + u * w, v - h * uShape(u).test], 0, 1, W, 5.4, band)
    for (let [m, col] of [
      [q[2], Y],
      [q[4], C],
      [q[6], L]
    ]) {
      const a = m.k === 'bias' ? z => z.bias2 : m.k === 'variance' ? z => z.variance : z => z.noise
      plot(u => [x + u * w, v - h * a(uShape(u))], 0, 1, col, 3.5, band, 1)
    }
    ink('Qm', 1661, 431, 94, t, 3727.1, 1.19)
  })
  under(t, q[0].x, y + 54, q[0].w, 3725.41, 3727.92, W)
}
function mapRidge(t) {
  const y = 153
  label('Likelihood', 542, 65, 45, C, E(t, 3736.34, 3736.97))
  label('Prior', 1376, 65, 45, Y, E(t, 3736.8, 3737.5))
  ink('like', 542, y, 62, t, 3736.52, 2.45)
  ink('prior', 1376, y, 62, t, 3737.22, 2.04)
  const m = paint(row('post eq neg samples penalty norm cnst', 960, 372, 57, 0.135), t, 3739.18, 0.31, 1.49)
  const q = row('hat eq min half samples plus halfRho norm', 960, 638, 59, 0.157)
  for (let [j, b] of q.entries()) {
    const a = j === 4 ? m[3] : j === 7 ? m[5] : null,
      start = 3741.81 + j * 0.154
    if (a) {
      const u = E(t, start, start + 1.64)
      const m = moving(a, b, u, j === 4 ? 9 : -15)
      // Leave room for the fraction bar as the sum descends beside it.
      if (j === 4) m.x += 4 * u * (1 - u) * 31
      item(m, t, 0, 1, E(u, 0.62, 0.93))
    } else item(b, t, start, 0.96)
  }
  under(t, 1376, 217, 460, 3740.74, 3744.78, Y)
  const ratio = paint(row('rho eq ratio', 960, 799, 56, 0.23), t, 3744.14, 0.34, 1.24)
  loop(t, q[6].x, q[6].y, q[6].w / 2 + 4.8, q[6].h / 2 + 25, 3745.25, 3748.7, 0.8, P, -0.009)
  under(t, ratio[2].x, 873, 95, 3745.91, 3748.52, P)
}
function classic(t) {
  const enter = E(t, 3749.16, 3755.72),
    focus = E(t, 3766.07, 3769.15),
    unknown = E(t, 3791.63, 3795.3)
  const x = 223 + 84 * (1 - focus),
    y = 683,
    w = 1301 - 530 * focus,
    h = 599 - 105 * focus
  const pt = u => [x + w * u, y - h * uShape(u).test]
  arrow(x, y, x, 104, M, 3.5)
  arrow(x, y, x + w + 64, y, M, 3.5)
  scope(1, () => {
    c.translate(x - 70, 384)
    c.rotate(-PI / 2)
    label('Test error', 0, 0, 47, W)
  })
  label('Model complexity', x + w * 0.5, y + 67, 48, W)
  plot(pt, 0, 1, W, 6.7, enter)
  const q = 0.543
  const [sx, sy] = pt(q)
  // Retain the same error curve and its axes through the change of regimes.
  scope(1 - E(t, 3830.41, 3831.43), () => {
    dash(sx, y, sx, sy, G, 3, E(t, 3759.5, 3761.04))
    disk(sx, sy, 8, G, E(t, 3759.66, 3761.38))
    plot(pt, q, 1, R, 6.9, E(t, 3761.45, 3764.79))

    const testPos = pt(1)
    mark(
      t,
      [
        [testPos[0] - 170, testPos[1] + 121],
        [testPos[0] - 103, testPos[1] + 87],
        [testPos[0] - 41, testPos[1] + 38],
        [testPos[0] + 13, testPos[1] - 26]
      ],
      3763.19,
      3767,
      1.47
    )
    let X = 1432
    const a = win(t, 3767.48, 3779.52, 0.98)
    scope(a, () => {
      ink('N', X, 283, 78, t, 3767.68, 1.08)
      label('interpolation', X, 421, 58, C, E(t, 3768.81, 3769.76))
      label('high-degree polynomial', X, 539, 53, W, E(t, 3769.36, 3770.22))
      under(t, X, 580, 520, 3771.09, 3776.41, R)
    })
    const model = E(t, 3779.03, 3781.72),
      gpt = E(t, 3824.12, 3824.91)
    scope(model, () => {
      label('deep networks', X, 158, 54, G, 1 - E(gpt, 0, 0.5))
      label('GPT', X, 158, 61, G, E(gpt, 0.5, 1))
      label('parameters', X - 188, 302, 47, W, E(t, 3783.14, 3784.11))
      ink('gt', X - 15, 304, 54, t, 3784.33, 0.81)
      label('training points', X + 195, 302, 47, C, E(t, 3785.35, 3786.45))
      label('training loss', X - 70, 436, 51, W, E(t, 3787.53, 3788.36))
      ink('eq', X + 107, 436, 58, t, 3788.11, 0.78)
      ink('zero', X + 179, 436, 58, t, 3788.44, 0.81)
      label('generalization', X, 568, 52, Y, unknown)
      label('regularization', X, 716, 48, L, E(t, 3827.26, 3829.44))
    })
    scope(unknown, () => {
      ink('Qm', testPos[0] + 48, testPos[1] - 48, 89, t, 3792.68, 0.82)
      loop(t, testPos[0] + 44, testPos[1] - 42, 57, 77, 3797.18, 3801.67)
    })
    const z = win(t, 3801.29, 3822.74, 0.74)
    scope(z, () => {
      callWhy(t, x + w * 0.52, 261)
    })
  })
}
function callWhy(t, x, y) {
  const p = E(t, 3805.2, 3806.05)
  label('How do we avoid', x, y - 74, 48, W, 1 - E(p, 0, 0.48))
  label('Why aren’t we', x, y - 74, 48, Y, E(p, 0.5, 1))
  label('overfitting?', x, y, 54, R)
  under(t, x, y + 43, 254, 3802.16, 3805.88)
  under(t, x - 75, y - 33, 91, 3806.13, 3809.98, Y)
}
// Double descent, 3838s. y at ten-pixel intervals, measured on plot
// x=625..1320, y=324..691. Interpolate the visible line, not the paper.
const dd = [
  228, 252.5, 267.5, 276.5, 282.5, 286.5, 290.5, 290.5, 290, 288.5, 282.5, 276, 265.5, 251.5, 231, 201.5,
  166.5, 125.5, 90, 77.5, 98, 137, 182, 221.5, 252.5, 276.5, 294.5, 309.5, 320.5, 329, 336.5, 344, 348.5,
  352.5, 356.5, 360.5, 363, 366, 368.5, 369.5, 372.5, 373.5, 374.5, 376.5, 377.5, 379.5, 380.5, 381.5, 382.5,
  383, 384.5, 384.5, 385.5, 386.5, 386.5, 387.5, 388.5, 388.5, 388.5, 389.5, 389.5, 390.5, 390.5, 390.5,
  391.5, 392.5, 392.5, 392.5, 392.5, 392.5, 392.5
]
const peak = 190 / 694
function cubic(a, b, da, db, p) {
  let q = 1 - p
  return a * q * q * (1 + 2 * p) + b * p * p * (1 + 2 * q) + da * p * q * q - db * q * p * p
}
function testError(u) {
  const v = 69.4 * u,
    i = floor(v),
    a = dd[i],
    b = dd[i + 1]
  const m = j => (j === 0 ? dd[1] - dd[0] : j === 19 ? 0 : (dd[j + 1] - dd[j - 1]) / 2)
  const y = cubic(a, b, m(i), i === 69 ? 0 : m(i + 1), v - i)
  return (402 - y) / 367
}
const many = fit(sample, 11)
function smoothCurve(x) {
  // Same twelve anchors as the polynomial. Shape-preserving cubic segments
  // form another interpolant. A comparison of solutions, not trained weights.
  let j = 0
  while (j < 10 && x > sample[j + 1][0]) j++
  const slope = i => (sample[i + 1][1] - sample[i][1]) / (sample[i + 1][0] - sample[i][0])
  const tangent = i => {
    if (i === 0 || i === 11) return 0
    const l = slope(i - 1),
      r = slope(i)
    return l * r > 0 ? (2 * l * r) / (l + r) : 0
  }
  const [x0, y0] = sample[j],
    [x1, y1] = sample[j + 1],
    d = x1 - x0
  return cubic(y0, y1, tangent(j) * d, tangent(j + 1) * d, (x - x0) / d)
}
function wiggles(t, x0, y0, w, h) {
  const X = x => x0 + ((x - 14) * w) / 182,
    V = y => y0 + (y * h) / 176
  const wild = win(t, 3915.45, 3929.48, 2.87)
  const scale = exp(-3.22 * wild)
  const pt = y => V(88 - 22 * wild + (y - 88) * scale)

  line(x0, y0, x0, y0 + h, M, 2.7)
  line(x0, y0 + h, x0 + w, y0 + h, M, 2.7)
  const mixSol = (a, col, p, width, alpha) => {
    if (alpha < 0.001) return
    plot(x => [X(x), pt(mix(many(x), smoothCurve(x), a))], 20.5, 189.6, col, width, p, alpha, 721)
  }
  const pick = E(t, 3925.75, 3929.71)
  const progress = E(t, 3915.22, 3917.53)
  mixSol(pick, R, progress, 4.9, 1)
  for (let [k, col] of [
    [0.48, L],
    [0.76, Y]
  ]) {
    mixSol(
      mix(k, 1, pick),
      col,
      E(t, 3919.43 + 1.55 * k, 3923.28 + 1.55 * k),
      3.4,
      1 - E(t, 3927.81, 3929.31)
    )
  }
  mixSol(1, G, E(t, 3923.59, 3926.64), 5.25, 1)
  for (let [x, y] of sample) {
    disk(X(x), pt(y), 8, K)
    disk(X(x), pt(y), 6.1, C)
  }
}
function ddGraph(t, x0, base, w, h, small = false) {
  const X = u => x0 + w * u,
    V = v => base - h * v
  const pt = u => [X(u), V(testError(u))]
  const sx = X(peak),
    sy = pt(peak)[1]
  const s = small ? 0.71 : 1
  const subs = win(t, 3914.72, 3941.98, 1.57)
  const col = Y
  const widen = E(t, 3831.43, 3834.46)
  const axisEnd = mix(1058, X(1) + 29, widen)
  const mid = mix(608.5, X(0.5), widen)
  arrow(x0, base, x0, mix(104, base - h - 28, widen), M, mix(3.5, 3.3, widen), 1, mix(14, 13 * s, widen))
  arrow(x0, base, axisEnd, base, M, mix(3.5, 3.3, widen), 1, mix(14, 13 * s, widen))
  scope(1, () => {
    c.translate(mix(153, x0 - 68 * s, widen), mix(384, base - h / 2, widen))
    c.rotate(-PI / 2)
    label('Test error', 0, 0, mix(47, 46 * s, widen), W)
  })
  label('Model complexity', mid, 750, 48, W, 1 - E(t, 3831.5, 3832.49))
  label('Model capacity', mid, base + 59 * s, 46 * s, W, E(t, 3832.49, 3833.35))
  const soft = E(t, 3831.39, 3835.06)
  if (soft === 1) plot(pt, 0, peak, W, 6.5 * s)
  else
    plot(
      u => {
        let [x, y] = pt(u * peak)
        return [mix(223 + u * 771, x, soft), mix(683 - 494 * uShape(u).test, y, soft)]
      },
      0,
      1,
      W,
      mix(6.7, 6.5 * s, soft)
    )
  plot(pt, peak, 1, W, 6.5 * s, E(t, 3836.55, 3842.65))
  const threshold = E(t, 3835.61, 3836.94)
  dash(sx, base, sx, base - h - 13, col, 3 * s, threshold)
  if (small) return
  const textbook = X(0.125),
    cy = V(0.77)
  label('classical', textbook, cy - 16, 43, Y, E(t, 3837.02, 3838.67))
  label('regime', textbook, cy + 37, 43, Y, E(t, 3837.43, 3839.04))
  const right = X(0.75)
  scope(1 - E(subs, 0, 0.5), () => {
    label('modern regime', right, cy - 24, 45, G, E(t, 3839.13, 3841.17))
    label('overparameterized', right, cy + 36, 47, G, E(t, 3840.27, 3842.93))
    const xp = X(0.655),
      yp = cy + 166
    label('interpolation threshold', xp, yp, 42, Y, threshold)
    arrow(xp - 231, yp + 17, sx + 10, V(0.48), Y, 3.2, threshold)
    label('variance explosion', X(0.65), cy + 281, 47, R, win(t, 3894.56, 3901.35, 0.79))
    label('zero training loss', X(0.72), cy + 271, 44, C, win(t, 3904.72, 3915.22, 1.04))
    under(t, X(0.72), cy + 314, 307, 3905.63, 3914.68)
  })
  const cite = E(t, 3831.93, 3833.22) * (1 - E(t, 3901.1, 3901.68))
  label('Belkin, Hsu, Ma, Mandal  (2019)', 960, 828, 40, M, cite)
  loop(t, 729, 828, 75, 47, 3833.54, 3840.42, 0.85, R, 0.032)
  under(t, 739, 863, 108, 3883.04, 3890.76, Y)
  const title = win(t, 3901.68, 3966.96, 1.12)
  label('double descent', 960, 823, 52, C, title)
  plot(pt, 0, peak, R, 4.3, E(t, 3844.45, 3849.71), 1 - E(t, 3868.75, 3870.3))
  mark(
    t,
    [
      [X(0.18), base + 97],
      [X(0.39), base + 88],
      [X(0.57), base + 95],
      [X(0.78), base + 89]
    ],
    3849.61,
    3869.98,
    1.12
  )
  mark(
    t,
    [
      [x0 - 114, base - 36],
      [x0 - 119, base - 213],
      [x0 - 110, base - 373],
      [x0 - 112, base - 516]
    ],
    3850.91,
    3869.98,
    1.07
  )
  loop(t, textbook, cy + 115, w * 0.132, 228, 3852.63, 3870.16, 1.27)
  loop(t, textbook + 6, cy + 123, w * 0.125, 216, 3854.18, 3870.16, 0.92)
  mark(
    t,
    [
      [X(0.12), cy + 138],
      [X(0.23), cy + 38],
      [X(0.375), cy + 22],
      [X(0.48), cy + 48]
    ],
    3858.37,
    3870.16,
    1.54
  )
  under(t, right, cy + 78, 375, 3860.66, 3870.22)
  loop(t, sx, sy + 19, 75, 56, 3862.52, 3870.06, 0.82)
  plot(
    u => [X(u), pt(u)[1] + sin(10 * u) * 8],
    0.333,
    1,
    R,
    5,
    E(t, 3864.94, 3867.86),
    1 - E(t, 3869.25, 3870.26)
  )
  plot(pt, 0, peak, Y, 6.6, E(t, 3890.43, 3893.51), 1 - E(t, 3894.03, 3895.43))
  plot(pt, 0.17, peak, R, 6.6, E(t, 3894.37, 3897.56), 1 - E(t, 3900.74, 3902.84))
  plot(pt, peak, 1, G, 6.6, E(t, 3898.14, 3901.57), 1 - E(t, 3904.45, 3906.92))
  loop(t, X(0.743), V(0.262), 255, 96, 3911.46, 3915.36, 1.38)
  scope(E(subs, 0.5, 1), () => {
    const x = X(0.45),
      y = base - h + 5,
      width = w * 0.49,
      height = h * 0.677
    c.beginPath()
    c.rect(x - 5, y, width + 6, height + 5)
    c.clip()
    wiggles(t, x, y, width, height)
  })
  loop(t, textbook, cy + 142, 197, 241, 3952.05, 3961.73, 1.5)
  mark(
    t,
    [
      [X(0.197), base - 84],
      [X(0.24), base - 217],
      [X(0.417), base - 264],
      [X(0.529), base - 183]
    ],
    3955.27,
    3961.8,
    1.66
  )
}
// Trial registration and the later question about reuse of a benchmark
// share the same timeline. The returning arrows trace information flow.
function loopback(t) {
  const clinical = win(t, 3976.61, 4007.73, 1.59),
    fresh = E(t, 4048.69, 4052.34)
  const at = E(t, 4019.01, 4029.27),
    trials = E(t, 3979.44, 3984.43),
    early = 1 - E(t, 3980.78, 3983.48)
  const late = E(t, 4007.47, 4009.06)
  const x1 = 378,
    x2 = 958,
    x3 = 1543,
    y = 428,
    rail = y + 82
  const u = E(t, 3967.16, 3969.89)
  const clear = 1 - E(t, 4078.19, 4079.18)
  line(185, rail, mix(185, 1709, u), rail, M, 3.5)
  scope(clear, () => {
    arrow(1708, rail, 1764, rail, M, 3.5, E(t, 3972.09, 3973.17))
    for (let [i, x] of [x1, x2, x3].entries()) {
      const k = E(t, 3967.24 + 0.81 * i, 3968.39 + 0.81 * i)
      disk(x, rail, 12, K, k)
      ring(x, rail, 12, [C, Y, G][i], 4.5, k)
    }
  })
  scope(early, () => {
    label('fixed test set', x1, y, 53, C)
    label('benchmark', x2, y, 53, Y, E(t, 3969.22, 3971.19))
    label('new test set', x3, y, 53, G, E(t, 3971.48, 3973.86))
  })
  scope(clinical, () => {
    const move = E(t, 3983.41, 3986.43)
    label('John Ioannidis', mix(960, 549, trials), 243, 58, W, E(t, 3977.21, 3979.76))
    mark(
      t,
      [
        [797, 249],
        [876, 247],
        [930, 242],
        [1032, 247]
      ],
      3982.96,
      4005.61,
      0.89,
      C
    )
    label('FDA', 1170, 243, 59, C, E(t, 3982.84, 3983.71))
    label('registration', x1, y, 53, C, move)
    label('drug trial', x2, y, 53, Y, E(t, 3984.76, 3986.44))
    label('results', x3, y, 53, G, E(t, 3988.11, 3990.34))
    under(t, x1, 477, 276, 3986.03, 3991.63, C)
    const worry = win(t, 3991.71, 4000.05, 0.74)
    scope(worry, () => {
      ink('e', 875, 757, 61, t, 3992, 0.82)
      label('-hacking', 991, 754, 56, R)
      mark(
        t,
        [
          [x3, 541],
          [x3 - 50, 760],
          [x1 + 86, 752],
          [x1, 544]
        ],
        3993.24,
        3999.71,
        3.29,
        R
      )
    })
    loop(t, x1, y, 181, 61, 4000.26, 4005.62, 0.91, C)
  })
  scope(late, () => {
    const model = E(t, 4041.68, 4043.24),
      im = E(t, 4036.84, 4039.96),
      newSet = E(t, 4059.63, 4063.91)
    label('models', x1, y, 56, C, 1 - E(model, 0, 0.31))
    label('benchmark', x2, y, 54, Y, 1 - E(im, 0.16, 0.49))
    label('ImageNet', x2, y, 59, Y, E(im, 0.51, 0.95))
    label('test set', x3, y, 54, G, 1 - E(at, 0.28, 0.48))
    label('new test set', x3, y, 54, G, E(at, 0.55, 0.96) * (1 - E(newSet, 0, 0.43)))
    label('ImageNetV2', x3, y, 55, G, E(newSet, 0.5, 1))
    under(t, x3, y + 47, 210, 4009.65, 4013.93, G)
    const q = [
      [x3, 546],
      [x3 - 43, 827],
      [x1 + 17, 827],
      [x1, 546]
    ]
    mark(t, q, 4013.88, 4048.22, 3.93, R)
    scope(win(t, 4014.22, 4021.04, 0.76), () => {
      const p = E(t, 4014.23, 4018.62)
      for (let j = 0; j < 5; j++) {
        const u = p - j * 0.041
        if (u < 0 || u > 1) continue
        const [x, y] = bez(q, u)
        line(x - 1, y - 10, x + 1, y + 10, Y, 4)
      }
    })
    label('overfitting?', 960, 616, 52, R, win(t, 4023.94, 4032.21, 0.89))
    label('Fei-Fei Li', 960, 277, 49, M, win(t, 4038.13, 4042.39, 0.73))
    scope(model * clear, () => {
      const spacing = 1 - E(t, 4044.59, 4046.23)
      ink('a', x1 - 112, y, 75, t, 4042.19, 0.55)
      ink('b', x1 + 112, y, 75, t, 4043.21, 0.55)
      ink('better', x1, y, 65, t, 4042.63, 0.58, spacing)
      ink('Qm', x1, y, 70, t, 4046.23, 0.61)
    })
    ink('Qm', x3, 278, 76, t, 4029.08, 0.89, 1 - fresh)
    scope(fresh * clear, () => {
      const a = 1 - E(t, 4064.67, 4067.27)
      label('Recht,  Roelofs,  Schmidt,  Shankar  (2019)', 960, 182, 48, M, a)
      loop(t, 578, 186, 86, 50, 4051.01, 4065.84)
      loop(t, 953, 187, 111, 50, 4054.71, 4065.84)
      const q = [
        [x2, 540],
        [x2, 729],
        [x3, 726],
        [x3, 540]
      ]
      mark(t, q, 4061.53, 4079.16, 2.61, G)
      label('10 years', 1250, 771, 48, M, E(t, 4064.59, 4066.03))
      label('same collection procedure', 1244, 198, 46, W, E(t, 4068.02, 4070.01))
      label('different images', 1244, 273, 46, G, E(t, 4070.25, 4072.41))
      under(t, 1244, 316, 289, 4074.84, 4078.15, G)
    })
  })
}
// Projection (4080 s), relative to crop left=574,top=151. The slide
// identifies the figure as schematic. Do not attach model names or scores.
const raw = [
  [423, 621],
  [445, 631],
  [450, 621],
  [455, 591],
  [465, 596],
  [482, 571],
  [486, 567],
  [486, 551],
  [489, 557],
  [494, 567],
  [501, 595],
  [507, 563],
  [512, 568],
  [527, 502],
  [534, 532],
  [543, 497],
  [565, 497],
  [565, 487],
  [566, 455],
  [577, 471],
  [583, 473],
  [585, 455],
  [608, 455],
  [629, 435],
  [645, 371],
  [651, 371],
  [646, 387],
  [647, 406]
]
const pix = 35 / 602
const cloud = raw.map(([x, y]) => [50 + (x - 124) * pix, 50 + (676 - y) * pix])
const f0 = 50 + (394 - 124) * pix,
  f1 = 50 + (676 - 304) * pix
const reg = u => 50 + ((u - f0) * (f1 - 50)) / (85 - f0)
function accuracy(t, cx, cy, w, mini = 0) {
  const x0 = cx - w / 2,
    b = cy + w / 2
  const k = win(t, 4106.24, 4131.59, 3.29),
    s = w / (35 - 15 * k),
    ox = 50 + 15 * k
  const X = u => x0 + (u - ox) * s,
    V = v => b - (v - 50) * s
  const z = 1 - 0.24 * mini
  // The former timeline is now the base of the comparison. Carry both data set names
  // to their corresponding labels before writing the accuracy scales.
  const axis = E(t, 4080.22, 4081.29)
  const x1 = x0 + w
  const relocate = E(t, 4079.18, 4080.36)
  if (axis > 0) line(x0, b, x0, b - w * axis, M, 3.2)
  if (relocate < 1) {
    const rail = mix(510, b, relocate)
    const gap = 128 * (1 - E(abs(rail - mix(428, b + 86, relocate)), 34, 74))
    const mx = mix(958, cx, relocate)
    const l = mix(185, x0, relocate),
      r = mix(1709, x1, relocate),
      thick = mix(3.5, 3.2, relocate)
    if (!gap) line(l, rail, r, rail, M, thick)
    else {
      line(l, rail, mx - gap, rail, M, thick)
      line(mx + gap, rail, r, rail, M, thick)
    }
  } else line(x0, b, x1, b, M, 3.2)
  if (t < 4080.63) {
    const visibility = 1 - E(t, 4080.23, 4080.63)
    // Move above and below the axis at different heights.
    if (relocate < 1)
      label('ImageNet', mix(958, cx, relocate), mix(428, b + 86, relocate), mix(59, 42, relocate), Y)
    scope(visibility, () => {
      c.translate(mix(1543, x0 - 110, relocate), mix(428, cy, relocate) - 121 * 4 * relocate * (1 - relocate))
      c.rotate(-PI * 0.5 * relocate)
      label('ImageNetV2', 0, 0, mix(55, 43, relocate), G)
    })
  }
  const show = E(t, 4080.6, 4081.54)

  for (let j = 0; j <= 6; j++) {
    let n = 50 + 5 * j,
      op = E(t, 4080.31 + j * 0.076, 4081.06 + j * 0.076)
    if (n >= 60) {
      let a = op * E(X(n), x0 + 1, x0 + 36)
      if (a > 0.001) {
        line(X(n), b, X(n), b + 10, M, 3, a)
        ink('n' + n, X(n), b + 34 * z, 32 * z, t, 4080.47 + j * 0.082, 0.72, a)
      }
    }
    let f = op * E(V(n), b - w + 2, b - w + 32)
    if (f > 0.001 || n === 50) {
      line(x0 - 10, V(n), x0, V(n), M, 3, f)
      ink('n' + n, x0 - 42 * z, V(n), 32 * z, t, 4080.47 + j * 0.082, 0.72, f)
    }
  }
  if (relocate === 1 && show < 1) {
    c.save()
    c.font = textFont(42)
    const length = s => c.measureText(s).width
    const pre = 'Original ',
      name = 'ImageNet',
      tail = ' accuracy (%)'
    const ww = length(name),
      lp = length(pre),
      rt = length(tail),
      off = show * (lp - rt) * 0.5
    label(name, cx + off, b + 86, 42, Y)
    label(pre, cx + off - (ww + lp) / 2, b + 86, 42, Y, show)
    label(tail, cx + off + (ww + rt) / 2, b + 86, 42, Y, show)
    c.restore()
  } else if (relocate === 1) label('Original ImageNet accuracy (%)', cx, b + 86 * z, 42 * z, Y)
  scope(show, () => {
    c.translate(x0 - 110 * z, cy)
    c.rotate(-PI / 2)
    label('New test set accuracy (%)', 0, 0, 43 * z, C)
  })
  c.save()
  c.beginPath()
  c.rect(x0 + 2, b - w, w - 2, w - 1)
  c.clip()
  const slope = E(t, 4079.92, 4082.89)
  dash(X(50), V(50), X(50 + 35 * slope), V(50 + 35 * slope), W, 3.1, E(t, 4080.08, 4081.06))
  const u = mix(f0, 85, E(t, 4081.03, 4084.27))
  line(X(f0), b, X(u), V(reg(u)), R, 4.4, show)
  for (let [j, [a, v]] of cloud.entries()) {
    let x = X(a),
      y = V(v),
      r = (7.1 + 3 * k) * z,
      p = E(t, 4080.79 + j * 0.087, 4081.51 + j * 0.087)
    disk(x, y, r + 2, K, p)
    disk(x, y, r, sky, p)
  }
  const lift = win(t, 4095.43, 4100.41, 0.8) + win(t, 4132.25, 4139.38, 0.88)
  if (lift)
    for (let j of [0, 6, 14, 20]) {
      const [u, v] = cloud[j],
        q = E(t, t < 4110 ? 4095.63 : 4132.65, t < 4110 ? 4098.47 : 4135.32)
      dash(X(u), V(u), X(u), V(mix(u, v, q)), Y, 2.5, lift)
    }
  if (k > 0) {
    for (let [j, a] of [3, 16, 25].entries()) {
      const [u, v] = cloud[a]
      const f = win(t, 4108.5 + j * 1.93, 4129.7, 1.24)
      dash(X(u), V(v), X(u), b, Y, 2.5, f)
      dash(X(u), V(v), x0, V(v), C, 2.5, f)
      ring(X(u), V(v), 17, W, 3.2, f)
    }
  }
  c.restore()
  if (mini > 0.98) return
  const lY = cy - 101
  const xx = cx + 454
  const leader = 1 - E(mini, 0, 0.26)
  scope(leader * show, () => {
    dash(xx, lY, xx + 98, lY, W, 3.5)
    ink('xx', xx + 200, lY, 50, t, 4080.46, 1.25)
    line(xx, lY + 102, xx + 98, lY + 102, R, 5.1)
    label('linear fit', xx + 128, lY + 102, 47, R, 1, { align: 'left' })
    label('Recht et al. (2019)', xx, lY + 245, 41, M, 1, { align: 'left' })
    label('schematic', xx, lY + 300, 38, M, 1, { align: 'left' })
    const approx = E(t, 4165.94, 4167.4)
    ink('delta', xx + 71, lY - 98, 57, t, 4166.2, 0.72, approx)
    label('points', xx + 223, lY - 98, 46, Y, approx)
  })
  mark(
    t,
    [
      [x0 + 33, b + 124],
      [x0 + 201, b + 115],
      [x0 + w - 138, b + 121],
      [x0 + w - 14, b + 115]
    ],
    4084.59,
    4100.38,
    2.13
  )
  mark(
    t,
    [
      [x0 - 161, b - 22],
      [x0 - 153, b - 190],
      [x0 - 146, b - w + 144],
      [x0 - 151, b - w + 34]
    ],
    4087.39,
    4100.39,
    1.87
  )
  mark(
    t,
    [
      [x0 + 7, b - 8],
      [x0 + 227, b - 201],
      [x1 - 223, b - w + 206],
      [x1 - 2, b - w + 2]
    ],
    4090.21,
    4100.39,
    2.46
  )
  mark(
    t,
    [
      [X(80), V(80)],
      [X(80.3), V(76)],
      [X(79.6), V(73)],
      [X(80.1), V(67.5)]
    ],
    4095.12,
    4100.36,
    2.1
  )
  mark(
    t,
    [
      [X(79.7), V(79.7)],
      [X(82.3), V(75)],
      [X(81.5), V(71)],
      [X(80.12), V(67.5)]
    ],
    4132.28,
    4139.16,
    2.24
  )
  mark(
    t,
    [
      [X(66.6), V(50.1)],
      [X(72.4), V(55.09)],
      [X(82.3), V(67.5)],
      [X(85), V(71.4)]
    ],
    4145.53,
    4152.41,
    2.41
  )
}
function together(t) {
  const p = E(t, 4174.34, 4178.32)
  const x = mix(793, 1410, p),
    y = mix(396, 371, p),
    w = mix(666, 536, p)
  accuracy(t, x, y, w, p)
  const v = E(t, 4176.82, 4177.77)
  scope(v, () => {
    ddGraph(t, 181, 626, 716, 502, true)
    label('double descent', 541, 772, 48, C)
    label('robustness', 1410, 772, 48, G, E(t, 4177.44, 4178.66))
    const sx = 181 + 716 * peak
    under(t, 541, 819, 281, 4177.62, 4180.82, C)
    under(t, 1410, 819, 235, 4179.21, 4181.98, G)
    loop(t, sx, 203, 48, 57, 4182.71, 4187, 0.74, Y)
    const q = win(t, 4183.59, 4205.07, 1.11)
    scope(q, () => {
      label('implicit bias', 671, 209, 45, G)
      const e = win(t, 4187.02, 4191.74, 0.9)
      label('regularization', 671, 306, 41, P, e)
      under(t, 671, 341, 213, 4187.49, 4190.32, P)
      ink('pinv', 667, 329, 61, t, 4196.12, 1.79)
      label('SGD', 668, 433, 50, W, E(t, 4200.1, 4201.23))
    })
    plot(
      u => [181 + 716 * u, 626 - 502 * testError(u)],
      peak,
      1,
      G,
      6,
      E(t, 4183.32, 4188.64),
      1 - E(t, 4204, 4206)
    )
    under(t, 1410, 816, 232, 4205.16, 4215.46, G)
    const X = u => x - w / 2 + (w * (u - 50)) / 35,
      V = v => y + w / 2 - (w * (v - 50)) / 35
    mark(
      t,
      [
        [X(80), V(80)],
        [X(80.96), V(76)],
        [X(79.87), V(73)],
        [X(80.1), V(67.5)]
      ],
      4208.42,
      4214.83,
      2.37
    )
    const a = win(t, 4214.29, 4221.77, 1.04)
    plot(u => [X(u), V(reg(u))], f0, 85, G, 5.3, E(t, 4214.29, 4217.42), a)
    if (t > 4225.4) {
      const q = u => [181 + 716 * u, 626 - 502 * testError(u)]
      const p = win(t, 4226.17, 4246.89, 2.06)
      plot(q, 0, peak, Y, 6.1, E(t, 4226.17, 4229.12), p)
      plot(q, peak, 1, G, 6.1, E(t, 4229.12, 4232.39), p)
      const d = E(t, 4234.63, 4239.45)
      plot(u => [X(u), V(reg(u))], f0, 85, G, 5.2, E(t, 4240.21, 4243.52), p)
      for (let index of [3, 16, 25]) {
        let [x, y] = cloud[index]
        dash(X(x), V(x), X(x), V(mix(x, y, d)), Y, 2.45, p * d)
      }
    }
  })
}
function reveal(t, u, v, oldScene, newScene) {
  const x = mix(28, 1892, E(t, u, v))
  for (let [a, w, fn] of [
    [x + 6, 1920 - x - 6, oldScene],
    [0, x - 6, newScene]
  ]) {
    c.save()
    c.beginPath()
    c.rect(a, 0, w, 890)
    c.clip()
    fn(t)
    c.restore()
  }
}
function draw(t) {
  if (t < 3736.44) decomposition(t)
  else if (t < 3737.49) reveal(t, 3736.44, 3737.49, decomposition, mapRidge)
  else if (t < 3749.34) mapRidge(t)
  else if (t < 3750.27) reveal(t, 3749.34, 3750.27, mapRidge, classic)
  else if (t < 3831.43) classic(t)
  else if (t < 3967.16) ddGraph(t, 223, 683, 1472, 575)
  else if (t < 3968.24) reveal(t, 3967.16, 3968.24, u => ddGraph(u, 223, 683, 1472, 575), loopback)
  else if (t < 4079.18) loopback(t)
  else together(t)
}
module.exports = { init, draw }
