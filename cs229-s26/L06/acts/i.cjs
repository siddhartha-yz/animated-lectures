'use strict'
// L06 70:48.417 to the end. Keep the same unbroken video time.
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
  prep,
  tex,
  scope,
  stroke,
  disk,
  line,
  ring,
  write,
  label,
  box,
  arrow,
  book,
  curve,
  tip,
  brace
} = require('../../core/stage.cjs')
const { PI, sin, cos, sqrt, min, max, exp, abs } = Math
const { linear, quad, high, truth, uShape, fit } = require('./curves.cjs')
const ridge = require('./bias.cjs').fit
const { peak, testError, cloud, f0, f1, reg } = require('./a-data.cjs')
const data = require('./a-points.json')
const old = require('./h.cjs')
const R = '#FF6652',
  M = '#C5D3DF',
  U = '#FFAB49',
  N = '#8AEEBE'
const vals = {
  S: ['S', C],
  S0: ['S^{(1)}', C],
  S1: ['S^{(2)}', C],
  S2: ['S^{(3)}', C],
  x: ['x', W],
  y: ['y', W],
  noise: [T`\mathrm{Noise}`, L],
  bs: [T`\mathrm{Bias}^2`, Y],
  var: [T`\mathrm{Variance}`, C],
  error: [T`\mathbb E\!\left[(y-h^S(x))^2\right]`, W],
  eq: ['=', W],
  plus: ['+', W],
  T: ['T', C],
  D: ['D', G],
  d: ['d', Y],
  range: [T`d\in\{1,\ldots,k\}`, Y],
  mod: [T`\mathrm{model}(d)`, Y],
  score: [T`\mathrm{score}_D(d)`, G],
  k: ['k', G],
  rho: [T`\rho`, P],
  p1: [T`\rho_1`, P],
  p2: [T`\rho_2`, P],
  p3: [T`\rho_3`, P],
  comma: [',', W],
  dots: [T`\ldots`, W],
  train: [T`\mathrm{Training\ error}`, C],
  zero: ['0', Y],
  one: ['1', W],
  two: ['2', W],
  pen: [T`\frac{\rho}{2}`, P],
  theta: [T`\lVert\theta\rVert_2^2`, Y],
  ridge: [T`\hat\theta_\rho=(X^\top X+\rho I)^{-1}X^\top y`, W],
  times: [T`\times`, W],
  cross: [T`\times`, R],
  halve: [T`\tfrac12`, G],
  x8: ['8', W],
  days: [T`8\times2=16`, Y],
  r1: ['1', C],
  r2: ['2', B],
  r3: ['4', G],
  r4: ['8', Y],
  cost: [T`8\cdot1=4\cdot2=2\cdot4=1\cdot8`, W],
  sum: [T`1+2+4+8`, Y],
  equal: [T`3\times`, Y],
  b1: ['B', C],
  c0: ['A', Y],
  v1: ['1', C],
  v2: ['2', B],
  v3: ['4', G],
  v4: ['8', Y],
  rr: [T`\mathrm{Ridge}`, P],
  h: [T`h^S`, R]
}
const key = k => 'i6' + k
const width = (k, s) => book.get(key(k)).w * s
async function init() {
  await old.init()
  for (let [k, [s, col]] of Object.entries(vals)) await prep(key(k), s, col)
}
const put = (k, x, y, s, t = 0, a = -2, b = -1, alpha = 1) => write(key(k), x, y, s, t, a, b, alpha)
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
  for (let n = 0; n <= 121; n++) {
    let u = -1.13 + (6.54 * k * n) / 121
    let z = rx * cos(u) * (1 + 0.018 * sin(5 * u + 1)),
      v = ry * sin(u) * (1 + 0.018 * sin(4 * u))
    c.lineTo(x + z * cos(r) - v * sin(r), y + v * cos(r) + z * sin(r))
  }
  stroke(col, 4.5, op)
}
function under(t, x, y, w, a, b, end, col = R) {
  let q = [
    [x - w / 2, y],
    [x - w * 0.15, y + 4],
    [x + w * 0.23, y - 5],
    [x + w / 2, y + 2]
  ]
  curve(q, col, 4.5, 1 - E(t, end - 0.5, end), E(t, a, b))
}
function axis(x, y, w, h) {
  const X = u => x - w / 2 + (w * u) / 237,
    V = v => y - h / 2 + (h * v) / 176
  return { x, y, w, h, X, V }
}
function path(fn, color, w, amount = 1, alpha = 1, n = 476) {
  if (!amount || alpha < 0.001) return
  c.beginPath()
  let r = Math.ceil(n * amount)
  for (let j = 0; j <= r; j++) {
    c.lineTo(...fn((j * amount) / r))
  }
  stroke(color, w, alpha)
}
function graph(p, i, fn, draw = 1, res = 0, points = 1, showTruth = 1, tint = R) {
  const { x, y, w, h, X, V } = p
  const s = min(45, w * 0.089)
  line(X(0), V(176), X(237), V(176), M, 3.4)
  line(X(0), V(176), X(0), V(0), M, 3.4)
  put('x', x, V(176) + 0.89 * s, s)
  put('y', X(0) - 0.78 * s, y, s)
  c.save()
  c.beginPath()
  c.rect(X(0), V(0), w, h)
  c.clip()
  if (showTruth) path(u => [X(6 + 231 * u), V(truth(6 + 231 * u))], Y, 4.8, 1, showTruth)
  if (draw) path(u => [X(237 * u), V(max(-518, min(737, fn(237 * u))))], tint, 5.5, draw, 1, 1094)
  if (res) for (let [a, b] of data[i]) line(X(a), V(b), X(a), V(mix(b, truth(a), res)), L, 4.25, res)
  c.restore()
  for (let [a, b] of data[i]) {
    disk(X(a), V(b), 11.15, K, points)
    disk(X(a), V(b), 9.32, C, points)
  }
}
const exact = fit(data[0], 11)
function overview(t) {
  let m = E(t, 4259.38, 4261.17)
  let left = 566 - 78 * m,
    right = 1351 + 56 * m
  label('Cross-validation', left, 303, 60, G, E(t, 4251.41, 4252.45) * (1 - m))
  label('Successive halving', right, 303, 60, Y, E(t, 4256.19, 4257.21) * (1 - m))
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 5; j++) {
      let y = 422 + 60 * i + 113 * m
      let a = E(t, 4251.61 + i * 0.4, 4252.51 + i * 0.4) * (1 - m)
      box(left - 276 + 111 * j, y, 103, 48, i === j ? G : C, a, 3)
    }
  for (let j = 0; j < 4; j++) {
    let k = 2 ** j,
      a = E(t, 4256.12 + 0.49 * j, 4256.86 + 0.49 * j)
    for (let i = 0; i < 8; i += k)
      box(right - 280 + 37 * (k - 1), 406 + i * 39, (k * 37 - 3) * a, 27, [C, B, G, Y][j], 1 - m, 2)
  }
  label('Hyperband', right, 798, 50, Y, win(t, 4257.38, 4260.96, 0.96))
}
function split(t) {
  // A lengthening training split is schematic. No invented percentages.
  let k = E(t, 4287.89, 4292.34)
  let gap = 68 - 26 * k,
    left = 250,
    all = 1420 - 2 * gap
  let w = [all * (0.48 + 0.29 * k), all * (0.26 - 0.145 * k), all * (0.26 - 0.145 * k)]
  let follow = E(t, 4298.36, 4302.16),
    Y0 = 412 - 184 * follow
  let merge = E(t, 4344.91, 4346.47)
  let shift = [0, 1, 2].map(i => [left + w[0] / 2, left + w[0] + gap + w[1] / 2, 1670 - w[2] / 2][i])
  let pos = [mix(shift[0], 639, follow), mix(shift[1], 1281, follow), shift[2]]
  let widths = [mix(w[0], 564, follow), mix(w[1], 564, follow), w[2]]
  let leak = win(t, 4268.37, 4278.26, 1.12)
  for (let j = 0; j < 3; j++) {
    let u = E(t, 4260.35 + 0.18 * j, 4261.23 + 0.28 * j) * (j === 2 ? 1 - E(t, 4297.56, 4299.88) : 1)
    let col = [C, G, L][j],
      x = pos[j],
      dx = widths[j],
      v = Y0
    let flash = win(t, [4285.42, 4280.01, 4282.82][j], [4287.84, 4282.91, 4285.44][j], 0.83)
    let z = merge * (j === 1 ? -1 : 1)
    x = x + 39 * z
    box(x - 0.5 * dx, v - 34 - 13 * flash, dx, 68 + 26 * flash, col, u * (1 - merge), 3)
    let labelX = x
    label(['Train', 'Dev', 'Test'][j], labelX, v + 112, 59, col, u * (1 - merge))
    if (j < 2) put(j ? 'D' : 'T', x, v - 98, 60, t, 4302.59 + 2.6 * j, 4304.81 + 2.6 * j, u * (1 - merge))
  }
  let x = shift[2]
  ink(t, x, Y0 + 106, 96, 58, 4266.45, 4267.85, 4275.8)
  if (leak > 0) {
    const q = [
      [x, 355],
      [x - 73, 145],
      [shift[1] + 12, 148],
      [shift[1], 355]
    ]
    const k = E(t, 4269.43, 4272.61)
    curve(q, R, 4.72, leak, k)
    if (k > 0.02) tip(q, R, 19, leak, k)
  }
  if (t > 4302 && t < 4346) {
    let a = 1 - E(t, 4319.76, 4320.89)
    under(t, 1281, 382, 130, 4305.6, 4307.09, 4313.5)
    scope(a, () => {
      put('range', 960, 477, 54, t, 4306.22, 4308.26)
      put('mod', 639, 616, 63, t, 4307.85, 4309.44)
      let d = E(t, 4309.01, 4310.27)
      arrow(845, 616, 845 + 213 * d, 616, W, 4.4, d, 16)
      put('score', 1281, 616, 63, t, 4309.4, 4311.37)
      label('Best dev score', 1281, 769, 54, G, E(t, 4311.29, 4312.77))
    })
    // The very same twelve training points can be fit exactly, as in a.
    let g = E(t, 4320.83, 4322.02) * (1 - E(t, 4343.8, 4345.77))
    scope(g, () => {
      const p = axis(649, 589, 491, 311)
      graph(p, 0, exact, E(t, 4335.28, 4339.9))
      let z = E(t, 4337.84, 4340.62)
      put('train', 1260, 562, 57, t, 4325.46, 4327.99)
      type(['eq', 'zero'], 1260, 681, 64, t, 4339.01, 1.4)
      under(t, 640, 383, 187, 4327.59, 4328.62, 4335.11)
    })
  }
}
function validate(t) {
  let k = E(t, 4345.21, 4346.97)
  let spread = E(t, 4352.06, 4356.38),
    drop = E(t, 4357.32, 4362.06),
    out = E(t, 4387.9, 4388.33)
  let v = E(t, 4349.24, 4352.7)
  const w = 1114 - 54 * spread,
    h = 83 - 20 * drop,
    u = w / 5
  let cx = 960,
    cy = 316 + 134 * (1 - k) - 115 * drop
  for (let j = 0; j < 5; j++) {
    let x = cx - 2.5 * u + j * u + (j - 2) * 26 * spread
    box(x, cy - h / 2, u + 1 - 12 * spread, h, C, k * (1 - out), 3 * spread)
  }
  const p = E(t, 4362.96, 4364.73)
  for (let i = 0; i < 5; i++) {
    let y = cy + 98 * i,
      e = i ? E(t, 4367.28 + 1.29 * i, 4368.59 + 1.29 * i) : k
    let test = 4 - i,
      p0 = i ? 1 : E(t, 4365.01, 4367.65)
    let x = cx - 2.5 * u + test * u + (test - 2) * 26 * spread
    if (i > 0)
      for (let j = 0; j < 5; j++) {
        let xx = cx - 2.5 * u + j * u + (j - 2) * 26 * spread
        box(xx, y - h / 2, u - 12 * spread, h, j === test ? G : C, e * (1 - out), 3)
      }
    else box(x, y - h / 2, (u - 12 * spread) * p0, h, G, p0 * (1 - out), 3)
    if (i === 0 && p) {
      let high = E(t, 4363.78, 4365.33) * (1 - E(t, 4374.6, 4376.48))
      let y0 = y - 79
      line(cx - 2.5 * u - 52, y0, x - 43, y0, C, 4.3, high)
      label('Train', cx - 0.5 * u - 32, y0 - 43, 49, C, high)
      label('Dev', x + (u - 12) / 2, y0 - 31, 49, G, p0 * high)
    }
  }
  label('Cross-validation', 960, 746, 66, G, k * (1 - out))
  if (t < 4365) label('5', 960, cy + 177, 67, W, win(t, 4362.76, 4364.86, 0.65))
}

// Four projections at 4445.5, 4470, 4483 and 4486. Empty cells are
// eliminated configurations; nothing is sampled after elimination.
const scores = [
  [0.82, 0.91, 0.73, 0.95, 0.68, 0.88, 0.79, 0.97],
  [0.51, null, 0.55, null, 0.62, null, 0.69, null],
  [0.38, null, 0.45],
  [0.29]
]
const hues = [C, B, G, Y]
function bands(t) {
  const s = E(t, 4386.65, 4387.45),
    h = 1 - E(t, 4396.54, 4400.52)
  if (s * h > 0) {
    label('Hyperband', 960, 310, 87, Y, s * h)
    label('Li,  Jamieson,  DeSalvo,  Rostamizadeh  &  Talwalkar', 960, 488, 54, W, s * h)
    label('2017', 960, 611, 55, C, s * h)
    under(t, 1422, 541, 242, 4392.68, 4393.84, 4397.36)
    under(t, 551, 542, 225, 4394.45, 4395.61, 4397.35)
  }
  const first = 4398.36,
    shift = E(t, 4439.64, 4443.26)
  let scale = E(t, 4419.64, 4422.7) + E(t, 4426.28, 4427.68) + E(t, 4429.39, 4430.66)
  const hgt = 114,
    now = 1 - shift
  let w = 143 + (62 - 143) * shift
  const gap = 28 - 9 * shift
  if (t <= first) return
  // Before the chart, halve a row of candidates twice, keeping the
  // surviving cells' identities. Their extra budget extends downward.
  put('rho', 960, 180, 82, t, 4402.57, 4404.52, 1 - E(t, 4409.94, 4412.02))
  type(
    ['p1', 'comma', 'p2', 'comma', 'p3', 'comma', 'dots'],
    960,
    181,
    63,
    t,
    4412.14,
    4.16,
    13,
    1 - E(t, 4420.01, 4422.34)
  )
  // Begin in the clear space between the citation lines. The candidates
  // settle into their working row before the pen starts writing rho.
  const settle = E(t, 4400.25, 4402.57),
    mode = E(t, 4428.4, 4432.31)
  for (let i = 0; i < 8; i++) {
    const x0 = 960 + (i - 3.5) * (143 + 28),
      dy = 120 + 79 * i
    const yi = mix(400, 348, settle) - 159 * mode
    const enter = first + 0.34 * i,
      u0 = E(t, enter, enter + 1.04)
    let x = mix(x0, 349, shift),
      y = mix(yi, dy, shift)
    let faded = i % 2 ? E(scale, 0, 1) : i % 4 ? E(scale, 1, 2) : i === 4 ? E(scale, 2, 3) : 0
    const a = u0 * (1 - 0.56 * faded * (1 - shift))
    label('ABCDEFGH'[i], x, y, mix(62, 46, settle), i === 0 && scale > 2.6 ? Y : W, a)
    for (let j = 0; j < 4; j++) {
      if (!(scores[j][i] > 0)) continue
      let b = E(t, [4409.14, 4424.16, 4427.92, 4429.26][j], [4411.86, 4426.19, 4429.32, 4431.46][j])
      let h0 = 34
      let yy = y + 54 + (2 ** j - 1) * h0
      box(x - 57, yy, 114, (2 ** j * h0 - 4) * b, hues[j], a * (1 - E(t, 4438.85, 4439.62)), 3)
    }
    if (faded && t < 4439.88) {
      put(
        'cross',
        x,
        y + 41 + 34 * [1, 3, 7][i % 2 ? 0 : i % 4 ? 1 : 2] + 35,
        55,
        t,
        4419.82,
        4420.43,
        faded * (1 - E(t, 4438.19, 4439.73))
      )
    }
  }
  put('cost', 960, 799, 58, t, 4432.72, 4.4 + 4432.72, 1 - E(t, 4439.09, 4440.58))
  if (t < 4441.72) return
  const unit = 78.8,
    y0 = 120,
    left = 419
  let e = E(t, 4442.79, 4443.52)
  line(left - 17, y0 - 37, left - 17, y0 + 7 * 79 + 40, M, 3, e)
  line(left - 17, y0 + 7 * 79 + 40, 1701, y0 + 7 * 79 + 40, M, 3, e)
  const stacked = E(t, 4516.14, 4518.18) - E(t, 4521.1, 4522.72)
  for (let k = 0; k <= 16; k += 2) {
    let x = left + k * unit
    line(x, 710, x, 722, M, 3, e)
    label(k, x, 754, 39, W, e * (1 - stacked))
  }
  label('Cumulative compute', 1055, 823, 45, M, e * (1 - stacked))
  const stages = [
    E(t, 4443.35, 4445.02),
    E(t, 4463.7, 4466.62),
    E(t, 4482.13, 4483.47),
    E(t, 4484.11, 4485.94)
  ]
  const cuts = [4455.39, 4477.54, 4483.72, 4486.4]
  const exit = E(t, 4547.22, 4549.58)
  for (let i = 0; i < 8; i++) {
    const y = y0 + 79 * i
    let to = left,
      col = M
    for (let j = 0; j < 4; j++) {
      if (!scores[j][i]) break
      let z = stages[j],
        next = stages[j + 1] || 0
      let x = left + unit * (2 ** j - 1),
        width = unit * 2 ** j * z
      to = x + width
      const choose = E(t, cuts[j] + 0.36 * i, cuts[j] + 0.36 * i + 0.6)
      let dead = !scores[j + 1]?.[i] && j < 3
      if (width > 3) box(x, y - 24, width - 3, 48, hues[j], 1 - 0.52 * choose * +dead, 3)
      if (z > 0.68) {
        let a = E(z, 0.68, 1) * (1 - (dead ? 0.18 : 1) * E(next, 0, dead ? 0.27 : 0.16 / 2 ** j))
        const score = scores[j][i].toFixed(2)
        label(score, to + 73, y, 46, dead ? W : choose > 0.51 ? G : W, a)
        if (dead) put('cross', to + 159, y, 42, t, cuts[j] + 0.16, cuts[j] + 0.64, a * choose * (1 - next))
        else {
          let v = E(t, cuts[j] + 0.39 * i, cuts[j] + 0.39 * i + 0.59)
          if (v > 0.001) line(to + 27, y + 28, to + 27 + 91 * v, y + 28, G, 3.8, a)
        }
      }
    }
  }
  // Draw where the lecturer underlines, without putting a score on a
  // bar at the wrong stage. The number by its end is the last dev score.
  ink(t, left + unit * 1.5, 120, 130, 39, 4467.03, 4468.86, 4474.28)
  under(t, left + 0.5 * unit, 236, 61, 4469.42, 4469.99, 4474.11)
  if (t > 4490 && t < 4529.94) {
    const x = 1352
    let k = E(t, 4491.78, 4494.92),
      a = 1 - E(t, 4506.6, 4508.62)
    if (k * a) {
      for (let j = 0; j < 8; j++) {
        line(x - 203, 350 + 27 * j, x - 203 + 392 * k, 350 + 27 * j, C, 4, k * a)
        disk(x - 203 + 392 * k, 350 + 27 * j, 5, C, k * a)
      }
      label('In parallel', x, 614, 45, C, k * a)
    }
    let cost = win(t, 4509.21, 4522.64, 1.4)
    put('days', 1369, 429, 64, t, 4514.91, 4517.81, cost)
    label('compute days', 1369, 523, 53, Y, win(t, 4516.74, 4522.61, 1.07))
    if (t > 4522) {
      const y = 432,
        dx = 144
      for (let i = 0; i < 4; i++) {
        const xx = 1146 + dx * i
        let a = E(t, 4524.69 + i * 0.54, 4525.38 + i * 0.54) * (1 - E(t, 4530.6, 4532.66))
        label(scores[i][0].toFixed(2), xx, y + 49 * i, 46, hues[i], a)
        if (i > 0) arrow(xx - dx + 53, y + 49 * (i - 1) + 16, xx - 54, y + 49 * i - 13, W, 3.3, a, 11)
      }
    }
  }
  // The instructor groups every discarded run (B through H), keeping A outside.
  const sweep = E(t, 4536.32, 4539.31)
  if (sweep > 0) {
    c.beginPath()
    for (let j = 0; j <= 280; j++) {
      const u = -1.13 + (6.54 * sweep * j) / 280
      const r = (abs(cos(u)) ** 5 + abs(sin(u)) ** 5) ** -0.2
      c.lineTo(719 + 542 * r * cos(u) + 5 * sin(5 * u + 1), 430 + 271 * r * sin(u) + 3 * sin(4 * u))
    }
    stroke(R, 4.5, 1 - E(t, 4549.11, 4549.64))
  }
  if (t >= 4542) {
    let q = [
      [1262, 404],
      [1421, 440],
      [1497, 305],
      [1508, 170]
    ]
    let z = E(t, 4542.47, 4545.7)
    curve(q, R, 5.3, 1 - exit, z)
    if (z > 0.01) tip(q, R, 20, 1 - exit, z)
  }
}
function zoomWinner(t) {
  // The four colored segments retain the same 1:2:4:8 lengths.
  const dx = 78.8,
    left = 419
  let z = E(t, 4549.83, 4552.87),
    dy = 120 + 266 * z,
    x = left - 45 * z
  for (let i = 0; i < 4; i++) {
    let a = 2 ** i
    const w = dx * a - 3
    box(x + (a - 1) * dx, dy - 24 - 16 * z, w, 48 + 32 * z, hues[i], 1, 3)
    put('r' + (i + 1), x + (a - 1) * dx + w / 2, dy + 108, 54, t, 4552.03 + 0.91 * i, 4552.85 + 0.91 * i, z)
  }
  label('A', x - 70, dy, 46 + 12 * z, Y)
  label('0.29', x + 15 * dx + 73, dy, 46, G)
  label('Successive halving', 960, 204, 65, Y, win(t, 4552.76, 4571.79, 1.4))
  put('cost', 960, 674, 62, t, 4557.18, 4561.26, 1 - E(t, 4569.56, 4571.63))
}
function approaches(t) {
  const z = E(t, 4570.59, 4572.41)
  const list = ['Bayesian optimization', 'Population-based training', 'Gradient-based hyperparameter search']
  for (let i = 0; i < 3; i++) {
    label(list[i], 960, 294 + i * 139, 60, [C, G, Y][i], z * E(t, 4571.74 + 0.53 * i, 4572.26 + 0.53 * i))
  }
  label('Tuning', 960, 763, 56, P, E(t, 4578.57, 4580.24))
}

// Lecturer's recap, using the points, regression paths, error curves and
// ImageNet schematic already seen. Nothing here narrates over the voice.
function recap(t) {
  const x = [379, 981, 1583]
  const grp = E(t, 4582.11, 4585.49),
    sf = E(t, 4605.04, 4609.91)
  const fade = E(t, 4656.19, 4657.64)
  for (let i = 0; i < 3; i++) {
    let a = E(t, 4581.84 + 0.55 * i, 4582.81 + 0.66 * i)
    let p = axis(x[i], 402 - 39 * sf, 504, 374)
    scope(a * (1 - fade), () => {
      put('S' + i, p.x, p.y - 256, 53, t, 4586.62 + i * 0.58, 4587.88 + i * 0.58)
      const choice = E(t, 4588, 4591.47)
      const line = win(t, 4614.03, 4621.02, 1.62)
      const start = E(t, 4623.61, 4627.13)
      const k = E(t, 4631.83, 4636.57)
      const noisy = win(t, 4611.42, 4615.69, 1.3)
      let g = E(t, 4584.73, 4586.11)
      let init = u => (i === 0 ? max(-526, min(726, high(i, u))) : i === 1 ? quad(i, u) : linear(i, u))
      const q = ridge(i, 5, k * 0.15)
      const f = u => {
        let raw = mix(init(u), max(-526, min(726, high(i, u))), choice)
        return mix(mix(raw, linear(i, u), line), q(u), start)
      }
      graph(p, i, f, g, noisy, 1)
      let col = [C, Y, G][i]
      if (i !== 1) {
        label(i ? 'Underfit' : 'Overfit', p.x, 747, 61, i ? Y : C, win(t, 4584.21 + i * 0.63, 4589.21, 1.12))
        under(t, p.x, 804, 217, 4585.02 + i * 0.53, 4585.57 + i * 0.53, 4588.71)
      }
      under(t, p.x, p.y - 211, 102, 4587.35 + i * 0.72, 4588.1 + i * 0.72, 4593.83)
      let v = E(t, 4618.21 + 0.91 * i, 4619.06 + 0.91 * i) * (1 - E(t, 4621.73, 4623.74))
      let px = 72
      let sy = p.V(max(0, min(176, f(px))))
      if (v) {
        const u = p.X(px)
        const { line } = require('../../core/stage.cjs')
        line(u, p.V(176), u, sy, P, 4, v)
        disk(u, sy, 10, P, v)
      }
    })
  }
  scope(1 - E(t, 4623.06, 4625.13), () => {
    let a = row(['error', 'eq', 'noise', 'plus', 'bs', 'plus', 'var'], 960, 746, 59, 21)
    let clock = [4608.11, 4610.07, 4611.15, 4614.18, 4614.81, 4618.09, 4618.67, 4620.22]
    for (let [j, v] of a.entries()) put(...v, t, clock[j], clock[j + 1])
    under(t, a[0][1], 813, width('error', 59), 4610.73, 4611.74, 4616.04)
    under(t, a[2][1], 795, width('noise', 59), 4612.41, 4613.37, 4617.42)
    ink(t, a[4][1], 746, width('bs', 59) / 2 + 17, 57, 4615.01, 4616.35, 4621.11)
    under(t, a[6][1], 795, width('var', 59), 4618.93, 4619.93, 4623.02)
  })
  let r = E(t, 4628.27, 4630.61)
  type(['pen', 'theta'], 960 - 364 * r, 747, 64, t, 4626.15, 1.53, 9, 1 - fade)
  put('ridge', 1223, 747, 56, t, 4629.21, 4632.64, 1 - fade)
}
function modern(t) {
  const z = E(t, 4659.97, 4665.54),
    p = E(t, 4678.54, 4682.96),
    end = E(t, 4693.21, 4696.32)
  let x = 411 - 217 * p,
    y = 704 - 77 * p,
    w = 1132 - 417 * p,
    h = 524 - 17 * p
  let X = u => x + u * w,
    V = v => y - h * v
  let k = E(t, 4654.58, 4655.65)
  line(x, y, x + w * k, y, M, 3.7, k)
  line(x, y, x, y - h * k, M, 3.7, k)
  path(
    u => [X(mix(u, u * peak, z)), V(mix(uShape(u).test, testError(u * peak), z))],
    W,
    5.7,
    E(t, 4654.53, 4657.88)
  )
  let right = E(t, 4664.09, 4668.91)
  path(u => [X(mix(peak, 1, u)), V(testError(mix(peak, 1, u)))], G, 6.2, right)
  const m = E(t, 4666.23, 4668.48)
  line(X(peak), V(testError(peak)), X(peak), y, Y, 3.2, m)
  label('Overparameterized', X(0.655), V(0.704), 52 - 10 * p, G, win(t, 4669.74, 4679.15, 1.72))
  label('Double descent', X(0.5), y + 99, 53, C, E(t, 4676.86, 4678.44))
  if (p) {
    const dx = 1410,
      dy = 371,
      side = 536
    const j = u => dx - side / 2 + ((u - 50) * side) / 35,
      b = v => dy + side / 2 - ((v - 50) * side) / 35
    scope(p, () => {
      line(j(50), b(50), j(85), b(50), M, 3)
      line(j(50), b(50), j(50), b(85), M, 3)
      label('ImageNet', dx, b(50) + 54, 41, W)
      c.translate(j(50) - 41, dy)
      c.rotate(-PI / 2)
      label('ImageNetV2', 0, 0, 41, C)
    })
    let q = E(t, 4681.25, 4683.06)
    line(j(50), b(50), j(50 + 35 * q), b(50 + 35 * q), M, 3, q)
    for (let [u, [x, y0]] of cloud.entries()) {
      let z = E(t, 4682.39 + 0.141 * u, 4683.05 + 0.141 * u)
      disk(j(x), b(y0), 7.6 * z, C, z)
    }
    label('schematic', dx, 62, 38, M, p)
    label('Robustness', dx, 781, 52, G, p)
    let u = mix(f0, 85, E(t, 4689.27, 4692.61))
    line(j(f0), b(50), j(u), b(reg(u)), G, 4, E(t, 4689.27, 4692.61))
  }
}
function closing(t) {
  const z = 1 - E(t, 4702.6, 4705.57)
  scope(z, () => {
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 5; j++) {
        let a = E(t, 4693.51 + i * 0.32, 4694.3 + i * 0.32)
        box(297 + 112 * j, 283 + 69 * i, 105, 54, j === 4 - i ? G : C, a, 3)
      }
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 8; i += 2 ** j) {
        let a = E(t, 4694.62 + 0.59 * j, 4695.59 + 0.59 * j)
        box(1066 + 40 * (2 ** j - 1), 283 + i * 44, (40 * 2 ** j - 3) * a, 32, hues[j], 1, 2)
      }
  })
}
function reveal(t, u, v, a, b) {
  let x = mix(10, 1910, E(t, u, v))
  for (let [left, w, draw] of [
    [x + 5, 1920 - x - 5, a],
    [0, x - 5, b]
  ]) {
    c.save()
    c.beginPath()
    c.rect(left, 0, w, 890)
    c.clip()
    draw(t)
    c.restore()
  }
}
function draw(t) {
  if (t < 4251.98) old.draw(t)
  else if (t < 4253.88) reveal(t, 4251.98, 4253.88, old.draw, overview)
  else if (t < 4263.26) overview(t)
  if (t >= 4259.01 && t < 4348.43) split(t)
  if (t >= 4344.74 && t < 4386.6) validate(t)
  if (t >= 4386.6 && t < 4387.99) reveal(t, 4386.6, 4387.99, validate, bands)
  if (t >= 4387.99 && t < 4550.07) scope(1 - E(t, 4547.83, 4549.85), () => bands(t))
  if (t >= 4548 && t < 4572.64)
    scope(E(t, 4548.07, 4549.62) * (1 - E(t, 4571.72, 4572.64)), () => zoomWinner(t))
  if (t >= 4570.16 && t < 4584.2) scope(1 - E(t, 4581.79, 4582.25), () => approaches(t))
  if (t >= 4581.71 && t < 4655.33) recap(t)
  if (t >= 4655.33 && t < 4656.91) reveal(t, 4655.33, 4656.91, recap, modern)
  if (t >= 4656.91 && t < 4694.29) modern(t)
  if (t >= 4694.29 && t < 4696.32) reveal(t, 4694.29, 4696.32, modern, closing)
  if (t >= 4696.32) closing(t)
}
module.exports = { init, draw }
