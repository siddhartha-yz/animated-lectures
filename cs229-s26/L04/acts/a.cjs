'use strict'
const {
  c,
  W,
  Y,
  C,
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
  book
} = require('../../core/stage.cjs')
const { sin, cos, PI, exp } = Math,
  red = '#FF6652'
const defs = {
  law: [
    ['p', 'P(y;', W],
    ['eta', T`\eta`, Y],
    ['eq', ')=', W],
    ['b', 'b(y)', C],
    ['exp', T`\exp\{\,`, W],
    ['et', T`\eta^T`, Y],
    ['t', 'T(y)', G],
    ['neg', '-', W],
    ['a', T`a(\eta)`, P],
    ['end', T`\,\}`, W]
  ],
  sum: [
    ['one', '1=', W],
    ['p', T`\sum_y P(y;\eta)`, W],
    ['eq', '=', W],
    ['factor', T`e^{-a(\eta)}`, P],
    ['sigma', T`\sum_y`, W],
    ['b', 'b(y)', C],
    ['open', T`\exp\{\,`, W],
    ['prod', T`\eta^T T(y)`, G],
    ['end', T`\,\}`, W]
  ],
  part: [
    ['a', T`a(\eta)`, P],
    ['eq', '=', W],
    ['log', T`\log`, Y],
    ['sigma', T`\sum_y`, W],
    ['b', 'b(y)', C],
    ['open', T`\exp\{\,`, W],
    ['prod', T`\eta^T T(y)`, G],
    ['end', T`\,\}`, W]
  ]
}
async function init() {
  for (let [name, parts] of Object.entries(defs)) {
    await prep(
      name,
      parts.map(([key, s]) => '\\class{' + key + '}{' + s + '}').join(''),
      Object.fromEntries(parts.map(([key, s, col]) => [key, col]))
    )
  }
  for (let [id, s, col] of [
    ['T', 'T(y)', G],
    ['B', 'b(y)', C],
    ['A', T`a(\eta)`, P],
    ['eta', T`\eta`, Y],
    ['y', 'y', W],
    ['identity', 'T(y)=y', G],
    ['norm', T`\sum_y P(y;\eta)=1`, W]
  ])
    await prep(id, s, col)
}
function put(id, x, y, s, t, a, d = 1.5, k = 1) {
  write(id, x, y, s, t, a, a + d, k)
}
function candy(x, y, s, col, r) {
  c.save()
  c.translate(x, y)
  c.rotate(r)
  c.scale(s, s)
  for (let i of [-1, 1]) {
    c.fillStyle = col
    c.beginPath()
    for (let [u, v] of [
      [38, 0],
      [99, -38],
      [92, -14],
      [104, -1],
      [93, 17],
      [100, 40]
    ])
      c.lineTo(i * u, v)
    c.fill()
    line(57 * i, -1, 91 * i, -14, K, 3)
    line(59 * i, 1, 90 * i, 13, K, 3)
  }
  disk(0, 0, 54, K)
  disk(0, 0, 49, col)
  c.beginPath()
  c.arc(0, 0, 35, PI * 1.12, PI * 1.56)
  stroke(W, 5)
  c.restore()
}
function start(t) {
  const f = E(t, 4, 7),
    q = E(t, 16.8, 21.7)
  // Reuse the three unlabeled drawings from 'families'.
  scope(1 - q, () => {
    const lift = E(t, 6.7, 10.61)
    const y = 424 - 112 * lift
    for (let i = 0; i < 3; i++) {
      const x = 437 + 523 * i
      const p = E(t, 0.06 + i * 1.63, 1.93 + i * 1.63)
      if (!i) {
        line(x - 173, y + 83, x - 173 + 348 * p, y + 83 - 166 * p, C, 6, p)
        for (let j = -1; j <= 1; j++)
          disk(x + 122 * j, y - 58 * j, 13, Y, E(p, 0.24 * (j + 1), 0.24 * (j + 1) + 0.49))
      } else if (i === 1) {
        for (let j = -1; j <= 1; j++)
          for (let k = -1; k <= 1; k++)
            for (let u of [-1, 1])
              disk(
                x + u * 96 + j * 31,
                y - u * 48 + k * 31,
                10,
                u === 1 ? G : P,
                E(p, (j + 1) * 0.24, 0.5 + (j + 1) * 0.24)
              )
      } else
        for (let j = 0; j < 6; j++)
          for (let k = 0; k < [1, 3, 6, 5, 3, 1][j]; k++)
            disk(x + (j - 2.5) * 53, y + 87 - k * 34, 13, L, E(p, j * 0.12, j * 0.12 + 0.4))
    }
    label('Exponential family', 960, 626, 86, W, E(t, 9.73, 11.36))
  })
  scope(q, () => {
    const a = E(t, 22.6, 26.6),
      b = E(t, 31.4, 36.7)
    for (let i of [0, 1, 2]) {
      let u = i - 1,
        k = E(t, 19.87 + i * 0.75, 22.14 + i * 0.75)
      let x = 960 + (174 + 250 * a) * u,
        v = 424 + 82 * u * u - 20 * a - 86 * pulse(t, 22.69 + i * 0.33, 3)
      if (k) candy(x, v, k * (1.28 + 0.27 * a), [C, Y, P][i], -0.27 - u * 0.32 + sin(t) * 0.06)
    }
  })
}
function families(t) {
  let r = E(t, 50.3, 55.73),
    h = E(t, 63.66, 70.12),
    p = E(t, 93.86, 96.15)
  label(
    'Exponential family',
    960,
    424 + 323 * r + 286 * (1 - E(t, 38, 40.08)),
    78 - 21 * r,
    Y,
    1 - E(t, 85.5, 87.11)
  )
  scope(r * (1 - E(t, 83, 85.55)), () => {
    for (let i = 0; i < 3; i++) {
      let x = 437 + 523 * i,
        v = 354
      let reveal = E(t, 54.14 + i * 2.4, 56.44 + i * 2.4)
      scope(reveal, () => {
        if (i === 0) {
          line(x - 173, v + 83, x + 175, v - 83, C, 6)
          for (let j = -1; j <= 1; j++) disk(x + 122 * j, v - 58 * j, 13, Y)
        } else if (i === 1) {
          for (let j = -1; j <= 1; j++)
            for (let k = -1; k <= 1; k++)
              for (let u of [-1, 1]) disk(x + u * 96 + j * 31, v - u * 48 + k * 31, 10, u === 1 ? G : P)
        } else
          for (let j = 0; j < 6; j++)
            for (let k = 0; k < [1, 3, 6, 5, 3, 1][j]; k++) disk(x + (j - 2.5) * 53, v + 87 - k * 34, 13, L)
        label(['Regression', 'Classification', 'Counts'][i], x, 570, 52, [C, G, L][i], 1 - h)
        if (i < 2)
          label(
            ['Least squares', 'Logistic regression'][i],
            x,
            570,
            48,
            [C, G][i],
            E(t, 72.68 + i * 2.48, 75.3 + i * 2.48)
          )
      })
    }
  })
  scope(E(t, 85.5, 87.11), () => {
    let a = E(t, 99.58, 102.7)

    label('Distribution', 960 - 360 * p, 447, 65, C)
    // Let the tail follow the label. The shaft stays in the space between labels.
    const link = E(p, 0.44, 1)
    arrow(1019 - 168 * link, 447, 1046, 447, W, 5, link * (1 - E(t, 115.95, 116.88)))
    label('Model', 1320, 447, 65, G, p)
    label('Mean', 465, 658, 50, W, E(t, 95.47, 97.48))
    label('Variance', 756, 658, 50, W, E(t, 97.62, 99.37))
    label('Stochastic gradient descent', 1352, 658, 42, Y, a)
    label('Gradient descent', 1352, 763, 42, Y, E(t, 106.47, 108.43))
  })
}
function softmax(t) {
  let z = E(t, 125.43, 132),
    a = E(t, 149.4, 156.58)
  const x = 960 - 389 * a
  label('Softmax', x, 438 + 305 * E(t, 118.81, 121.45), 66, Y, win(t, 116.21, 122.3, 1.42))
  for (let i = 0; i < 17; i++) {
    let enter = i == 4 || i == 12 ? E(t, 119.72, 122.45) : E(t, 125.62 + i * 0.14, 129 + i * 0.14)
    let h = 43 + [3, 2, 1, 4, 5, 7, 1, 2, 4, 6, 10, 2, 1, 7, 4, 2, 1][i] * 21
    const u = x + (i - 8) * (62 - 13 * a)
    let k = i === 10 ? Y : i === 4 ? G : i === 12 ? P : C
    box(u - 17, 590 - h * enter, 34, h * enter, k, enter, 3)
    if (i == 4 || i == 12) label(i == 4 ? 'cat' : 'dog', u, 687, 52, k, enter * (1 - z))
  }
  label('Tokens', x, 703, 50, W, z * (1 - E(t, 149.4, 152.86)))
  label('Softmax', x, 703, 54, Y, E(t, 152.4, 156.58))
  scope(a, () => {
    let x = 1402
    const u = [-150, -50, 50, 150]
    for (let j of u) for (let i of u) line(x + i, 315, x + j, 602, C, i === j ? 4 : 2, i === j ? 0.83 : 0.37)
    for (let y of [315, 602]) for (let j of u) disk(x + j, y, 14, y === 315 ? Y : G)
    label('Attention', x, 704, 54, G)
  })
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
function oval(x, y, w, h, t, a, b, n = 0) {
  let p = E(t, a, a + 1.14)
  if (p > 0.001 && t < b) {
    c.beginPath()
    if (n) inkLoop(x, y, w, h, -1.66, -1.66 + 2 * PI * p, n, -1)
    else c.ellipse(x, y, w, h, -0.035, -1.66, -1.66 + 2 * PI * p)
    stroke(red, 4, 1 - E(t, b - 0.65, b))
  }
}
// Give both neighbouring loops room at the ηᵀ / T(y) junction.
function lawSlot(k, y, s, t) {
  let [x, v] = slot('law:' + k, 960, y, s)
  const spread = 14 * win(t, 234.67, 260.84, 1.07)
  return [x + (['p', 'eta', 'eq', 'b', 'exp', 'et'].includes(k) ? -spread : spread), v]
}
function law(t, y, s) {
  for (let [i, [k]] of defs.law.entries()) {
    let id = 'law:' + k
    put(id, ...lawSlot(k, y, s, t), s, t, 176.52 + 0.47 * i, 1.3)
  }
}
function symbols(t) {
  const rise = E(t, 207, 212.62),
    sz = 101 - 19 * rise,
    v = 442 - 238 * rise - 247 * (1 - E(t, 177.84, 180.17))
  if (t < 371.6) law(t, v, sz)
  let f = win(t, 182.55, 191.85, 0.86)
  scope(f, () => {
    for (let i of [-1, 1])
      for (let j of [-1, 1]) {
        let x = 960 + 801 * i,
          y = 442 + 108 * j
        line(x, y, x - 68 * i, y, W, 4)
        line(x, y, x, y - 39 * j, W, 4)
      }
  })
  let g = E(t, 213.44, 216.73),
    h = E(t, 219, 222)
  scope(win(t, 208.73, 231.57, 1.54), () => {
    label('Inference', 536, 503, 61, C, g)
    label('Learning', 1384, 503, 61, G, g)
    label('Gradient descent', 960, 683, 48, W, h)
    label('Stochastic gradient descent', 960, 772, 48, Y, E(t, 220.92, 224))
  })
  let spot = k => lawSlot(k, v, sz, t)
  for (let [k, w, a, b] of [
    ['et', 48, 238.01, 259.62],
    ['t', 84, 236.38, 259.62],
    ['b', 80, 254.47, 260.13],
    ['a', 87, 263.02, 278.6],
    ['neg', 41, 336.04, 339.91]
  ])
    oval(...spot(k), w, k === 'neg' ? 48 : 71, t, a, b, 3.16)
  let z = E(t, 279.5, 283.55),
    pos = E(t, 232, 234)
  // The sufficient statistic is already on the board. Keep a single copy.
  put('T', mix(586, 523, z), mix(496, 461, z), mix(84, 77, z), t, 235.65, 1.62)
  scope(pos * (1 - z), () => {
    label('same dimension', 960, 496, 52, W, E(t, 237.68, 240.21))
    put('eta', 1326, 496, 89, t, 238.16)
    oval(960, 496, 529, 99, t, 249.12, 260.4, 3.54)
    put('B', 587, 713, 81, t, 253.69, 1.48, 1 - E(t, 259.2, 261.48))
    label('scalar', 960, 713, 55, C, win(t, 255.4, 261.64, 1.03))
    put('A', 608, 713, 80, t, 262.76)
    label('log partition function', 1165, 713, 54, P, E(t, 274, 277))
  })
  scope(z, () => {
    for (let [i, [k, col, s, a]] of [
      ['T', G, 'sufficient statistic', 280.96],
      ['B', C, 'base measure', 301.08],
      ['A', P, 'log partition function', 312.09]
    ].entries()) {
      let r = 461 + 142 * i
      if (i) put(k, 523, r - 22 * (1 - E(t, a, a + 1.58)), 77, t, a - 0.2, 1.38)
      label(s, 756, r, 52, col, E(t, a + 1.16, a + 2.44), { align: 'left' })
    }
    put('identity', 1537, 461, 60, t, 295.37, 2, 1 - E(t, 300, 301.2))
    put('norm', 1512, 566, 56, t, 322.72, 3.91)
  })
}
function normalize(t) {
  if (t >= 372.65) law(t, 150, 77)
  for (const [i, [k]] of defs.sum.entries()) {
    let id = 'sum:' + k,
      start = 374.14 + [6, 1, 10, 11, 12, 13, 13.7, 14.28, 15][i]
    put(id, ...slot(id, 960, 431, 73), 73, t, start, 1.73)
  }
  let p = E(t, 396.71, 400.43)
  for (let [i, [k]] of defs.part.entries()) {
    let id = 'part:' + k,
      to = slot(id, 960, 716, 76)
    if (i < 3) put(id, ...to, 76, t, 394.31 + i * 0.83, 1.88)
    else {
      let from = slot('sum:' + k, 960, 431, 73)
      if (p) tex(id, mix(from[0], to[0], p), mix(from[1], to[1], p), 73 + 3 * p, E(p, 0.46, 0.83))
    }
  }
  oval(...slot('part:log', 960, 716, 76), 70, 69, t, 404.65, 407.99)
  let [x] = slot('part:sigma', 960, 716, 76)
  line(x - 38, 839, x - 38 + 694 * E(t, 407.46, 410.42), 839, Y, 5, win(t, 407.46, 419.19, 1))
}
function draw(t) {
  if (t >= 371.6 && t < 372.65) {
    const h = E(t, 371.6, 372.65)
    law(t, 204 - 54 * h, 82 - 5 * h)
  }
  for (let [a, b, fn] of [
    [-2, 38, start],
    [37, 117.93, families],
    [116.88, 177.8, softmax],
    [176.36, 372.63, symbols],
    [371.62, 431, normalize]
  ])
    if (t >= a && t < b) scope(win(t, a, b, 1.03), () => fn(t))
}
module.exports = { init, draw }
