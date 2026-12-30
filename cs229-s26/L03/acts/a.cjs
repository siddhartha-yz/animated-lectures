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
  book,
  slot
} = require('../../core/stage.cjs')
const { PI, sin, cos } = Math,
  tan = '#FFAC40',
  red = '#FF6254'
const opt = [
  ['theta', T`\theta`, Y],
  ['eq', '=', W],
  ['arg', T`\mathop{\rm arg\,min}\limits_\theta`, W],
  ['sum', T`\sum_{i=1}^n`, W],
  ['open', T`\big(`, W],
  ['pred', T`h_\theta(x^{(i)})`, C],
  ['minus', '-', W],
  ['y', T`y^{(i)}`, G],
  ['close', T`\big)`, W],
  ['sq', '{}^2', Y]
]
const data = [
  ['a', T`\{(`, W],
  ['x', T`x^{(i)}`, C],
  ['s', ',', W],
  ['y', 'y^{(i)}', G],
  ['b', T`)\}_{i=1}^n`, W]
]
async function init() {
  for (const [k, group] of [
    ['opt', opt],
    ['set', data]
  ]) {
    await prep(
      k,
      group.map(([name, s]) => '\\class{' + name + '}{' + s + '}').join(''),
      Object.fromEntries(group.map(([n, _, col]) => [n, col]))
    )
  }
  for (const [k, s, col] of [
    ['x', T`x^{(i)}\in\mathbb R^{d+1}`, C],
    ['y', T`y^{(i)}\in\mathbb R`, G],
    ['bias', 'x_0^{(i)}=1', Y],
    ['dim', T`\theta\in\mathbb R^{d+1}`, Y],
    ['hyp', T`h_\theta(x)=\theta^T x`, C],
    ['q', '?', Y],
    ['param', T`\theta`, Y]
  ])
    await prep(k, s, col)
}
function at(x, y, s, fn, r = 0) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  c.rotate(r)
  fn()
  c.restore()
}
function poly(k, ...verts) {
  c.beginPath()
  for (let i = 0; i < verts.length; i += 2) c.lineTo(verts[i], verts[i + 1])
  c.closePath()
  c.fillStyle = k
  c.fill()
}
function oval(x, y, u, v, k, r = 0) {
  c.beginPath()
  c.ellipse(x, y, u, v, r, 0, 2 * PI)
  c.fillStyle = k
  c.fill()
}
function pet(x, y, s, t, dog, newCat = false) {
  at(
    x,
    y,
    s,
    () => {
      const fur = dog ? '#D48245' : newCat ? '#92B5CE' : tan,
        cream = '#FFF0CA',
        deep = '#693B28'
      const gaze = 5 * Math.sin(0.79 * t) * (dog ? -1 : 1),
        blink = 1 - 0.95 * pulse((t + (dog ? 1 : 0)) % 3.7, 1.1, 0.18)
      if (dog) {
        for (let j of [-1, 1]) oval(95 * j, -7, 53, 114, deep, -0.32 * j + 0.05 * sin(t * 4))
      } else
        for (let j of [-1, 1]) {
          poly(fur, j * 101, -12, j * (106 + 8 * pulse(t % 4, 0, 0.6)), -135, j * 18, -69)
          poly(P, j * 89, -52, j * 93, -113, j * 45, -69)
        }
      oval(0, 0, 111, 96, fur)
      if (!dog)
        for (let j of [-1, 0, 1])
          poly(
            newCat ? '#344C6F' : '#D57314',
            j * 26 - 10,
            -87,
            j * 26 + 10,
            -87,
            j * 25,
            -48 + 8 * (j === 0)
          )
      if (dog) oval(-43, -19, 47, 55, cream)
      for (let j of [-1, 1]) {
        oval(j * 44, -12, 24, 31 * blink, W)
        oval(j * 42 + gaze, -12, 15, 23 * blink, K)
        if (blink > 0.5) disk(j * 42 + gaze + 5, -20, 5, W)
      }
      if (dog) oval(0, 64, 18, 24 + 6 * sin(t * 6), P)
      for (let j of [-1, 1]) oval(j * 21, 41, 33, 27, cream)
      if (!dog)
        for (let j of [1, -1])
          for (let k of [-1, 0, 1]) line(j * 62, 42 + k * 9, j * 157, 42 + k * 27, cream, 4)
      oval(0, 27, 17, 11, dog ? K : '#AE4456')
    },
    0.09 * sin(t * 0.91 + (dog ? 3 : 0))
  )
}
function opening(t) {
  let start = E(t, 9.01, 10.63),
    split = E(t, 21.3, 25.15),
    show = E(t, 31.31, 33.3),
    more = E(t, 34.5, 36.34)
  // Carry the same two colored outcomes into the two classes below.
  for (let i of [0, 1]) {
    const x = 960 + 441 * split + (i ? 1 : -1) * (247 - 62 * split)
    disk(
      x,
      313 + 82 * split + 114 * show,
      26 - 5 * split - 14 * show,
      i ? G : Y,
      E(t, 0.1 + 1.15 * i, 1.32 + 1.15 * i)
    )
  }
  label('Classification', 960 + 441 * split, 461 + 207 * split, 93 - 37 * split, W, start)
  let X = 960 - 462 * split
  scope(split, () => {
    label('Regression', X, 668, 56, W, E(t, 26.73, 29.1))
    arrow(X - 294, 395, X + 286, 395, C, 6, E(t, 26.82, 28.56))
    disk(X + 225 * sin(0.72 * t), 395, 18, Y, E(t, 27.65, 29.01))
    label('Price', X, 509, 45, C, E(t, 29.53, 31.22))
    for (let i of [0, 1]) {
      const u = 1401 + 185 * (2 * i - 1),
        p = E(t, 22.6 + 1.2 * i, 24.3 + 1.2 * i),
        k = i ? G : Y
      scope(show, () => pet(u, 319, 0.86, t, i))
      label(i ? 'dog' : 'cat', u, 565, 45, k, show)
    }
    label('Words', 1401, 776, 45, G, more)
  })
}
function fit(t) {
  const base = E(t, 41, 46.2),
    r = E(t, 51.8, 56.3),
    x = 960 - 360 * r
  const y = 535
  line(x - 358, 635, x + 358, 635, W, 3, base)
  line(x - 358, 635, x - 358, 167, W, 3, base)
  const q = E(t, 48.16, 51.23)
  line(x - 358, 584, x - 358 + 703 * q, 584 - 315 * q, grad(x - 358, 584, x + 345, 269, C, G), 6, q)
  const fall = E(t, 66, 70.4)
  for (let i = 0; i < 3; i++) {
    let u = x - 240 + i * 217,
      v = 584 - (315 * (u - x + 358)) / 703,
      dy = [-72, 83, -90][i] * fall
    line(u, v, u, v + dy, Y, 5, fall)
    disk(u, v + dy, 14, [Y, G, P][i], base)
  }
  label('Linear regression', x, 755, 52, C, E(t, 48, 49.35))
  scope(r, () => {
    label('Probabilistic model', 1444, 396, 57, W)
    label('Errors', 1444, 522, 61, Y, fall)
  })
}
function layers(t) {
  let a = E(t, 79, 82),
    q = E(t, 82.9, 86.98),
    k = E(t, 91.9, 94.5)
  label('Logistic regression', 960 + 409 * q, 436 + 279 * E(t, 82.9, 85.35), 79 - 28 * q, Y, a)
  let layers = [4, 6, 5, 3].map((n, i) =>
    Array.from({ length: n }, (_, j) => [565 + i * 266, 402 + (j - (n - 1) * 0.5) * 96])
  )
  scope(E(t, 84.94, 86.98), () => {
    for (let i = 1; i < 4; i++) {
      for (let [u, v] of layers[i - 1])
        for (let [x, y] of layers[i]) line(u, v, x, y, i == 3 ? Y : C, i == 3 ? 2.7 : 1.7, 0.48)
    }
    for (let [i, layer] of layers.entries())
      for (let [x, y] of layer) {
        disk(x, y, 22, i == 3 ? Y : [C, G, L][i])
        disk(x, y, 15, K)
        disk(x, y, 10, i == 3 ? Y : [C, G, L][i], pulse(t % 2, i * 0.32, 0.93))
      }
    label('Text', 289, 343, 52, C, E(t, 88, 89))
    label('Code', 289, 465, 52, G, E(t, 88.6, 89.7))
    label('Softmax', 1621, 404, 54, Y, k)
  })
}
function methods(t) {
  const z = E(t, 115.53, 118.43)
  let x = 960 - 356 * z,
    y = 512
  const coords = u => [x + 300 * u, y - 272 * u * u]
  const p = E(t, 97.4, 100.36)
  c.beginPath()
  for (let j = 0; j <= 100; j++) c.lineTo(...coords(-1 + (2 * j * p) / 100))
  stroke(C, 6, p)
  let v = -0.92
  for (let [j, w] of [-0.53, -0.29, -0.15, -0.06, 0].entries()) {
    let a = E(t, 102.9 + j * 1.56, 104.17 + j * 1.56),
      end = mix(v, w, a)
    line(...coords(v), ...coords(end), Y, 3, a)
    disk(...coords(v), 10, Y, a)
    disk(...coords(end), 12, Y, a)
    v = w
  }
  label('Gradient descent', x, 647, 56, Y, E(t, 103.5, 105.1))
  label('Stochastic gradient descent', x, 752, 47, C, E(t, 105.15, 107.54))
  scope(z, () => {
    c.beginPath()
    for (let i = 0; i <= 100; i++) c.lineTo(1390 + (i - 50) * 6, y - 272 * ((i - 50) / 50) ** 2)
    stroke(G, 6)
    disk(1114, y - 272 * 0.92 * 0.92, 11, Y)
    disk(1390, y, 13, Y, E(t, 117.2, 119.25))
    label('Newton’s method', 1390, 647, 55, G)
  })
}
function model(t) {
  const p = E(t, 131, 134.1),
    q = E(t, 138.41, 140.22),
    r = E(t, 150, 153.92)
  label(
    'Maximum likelihood',
    960 + 164 * q,
    436 - 92 * p,
    88 - 48 * p,
    Y,
    E(t, 123.9, 125.93) * (1 - E(t, 131.65, 133.67) + q)
  )
  scope(E(t, 132.46, 134.4), () => {
    label('Probabilistic model', 960 - 373 * q, 465, 66, W)
    // Extend the shaft with the departing text, always clear of “model”.
    arrow(1295 - 350 * q, 465, 1327, 465, C, 5, q)
    write('param', 1395, 465, 96, t, 138.47, 140.42)
  })
  scope(r, () => {
    let k = E(t, 167.94, 169.86)
    line(399, 666, 911, 666, C, 5)
    disk(654 + 177 * sin(t), 666, 15, W)
    for (let i = 0; i < 5; i++) disk(1120 + 97 * i, 666, 16, [C, G, P, Y, L][i])
    label('Continuous', 655, 769, 51, C, 1 - E(t, 166.7, 168.13))
    label('Linear regression', 655, 769, 51, C, k)
    label('Discrete', 1314, 769, 51, G)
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
function ovalPen(x, y, w, h, t, start, duration, alpha, n = 0) {
  const p = E(t, start, start + duration)
  if (p < 0.001) return
  c.beginPath()
  if (n) inkLoop(x, y, w, h, -1.36, -1.36 + 2 * PI * p, n, -2)
  else c.ellipse(x, y, w, h, -0.055, -1.36, -1.36 + 2 * PI * p)
  stroke(red, 4, alpha)
}
function math(t) {
  const z = E(t, 193, 199),
    drop = E(t, 278, 283.5),
    restore = E(t, 290, 294)
  const x = 960,
    y = 427 + 54 * z - 219 * restore,
    s = 86 - 10 * z + 5 * restore
  const pos = part => slot('opt:' + part, x, y, s)
  for (let [i, [key]] of opt.entries()) {
    const a = 178.29 + i * 0.65
    write('opt:' + key, ...pos(key), s, t, a, a + 1.44)
  }
  const [u, v] = pos('pred'),
    [m, n] = pos('y'),
    [j, k] = pos('sq')
  write('q', 960, 676, 100, t, 186, 187.7, 1 - z)
  scope(z * (1 - drop), () => {
    for (let [i, [k]] of data.entries()) {
      const a = 195.66 + i * 0.56
      write('set:' + k, ...slot('set:' + k, 960, 110, 77), 77, t, a, a + 1.1)
    }
    let [a, b] = slot('set:x', 960, 110, 77)
    ovalPen(a + 1, b, 58, 61, t, 201.48, 1.11, win(t, 201, 215, 1), 2.7)
    write('x', 479, 257, 70, t, 200.17, 203.49)
    ovalPen(479, 257, 208, 79, t, 204.22, 1.39, win(t, 204, 211.8, 1))
    write('bias', 482, 737, 76, t, 207.83, 210.92, 1 - E(t, 216.33, 218.71))
    let [o, h] = slot('set:y', 960, 110, 77)
    ovalPen(o - 2, h, 59, 69, t, 218.52, 1.15, win(t, 218, 229.2, 1), 2.7)
    write('y', 1453, 257, 70, t, 219.54, 222.19)
    write('dim', 960, 255, 70, t, 233.6, 237.93)
    ovalPen(841, 261, 38, 59, t, 235.8, 1.15, win(t, 235.5, 246, 1.55))
  })
  const frame = win(t, 240.54, 275.2, 1.42)
  if (frame) {
    let a = E(t, 240.57, 243.67),
      pts = [
        [248, 345],
        [1672, 345],
        [1672, 622],
        [248, 622],
        [248, 345]
      ]
    for (let i = 0; i < 4; i++) {
      let p = Math.max(0, Math.min(1, 4 * a - i))
      if (!p) break
      let [px, py] = pts[i],
        [qx, qy] = pts[i + 1]
      line(px, py, mix(px, qx, p), mix(py, qy, p), red, 3.6, frame)
    }
  }
  ovalPen(u + 6, v, 128, 71, t, 250.6, 1.61, win(t, 250, 260.15, 0.88), 3.5)
  write('hyp', 960, 746, 78, t, 253.4, 258.9, 1 - E(t, 280, 283.25))
  ovalPen((u + m) * 0.5 - 18, v, 276, 85, t, 259.59, 2.15, win(t, 259, 274.84, 1.38), 4.25)
  ovalPen(j + 2, k, 27, 39, t, 267.74, 0.84, win(t, 267.7, 275, 1))
  write('q', 960, 712, 85, t, 281.15, 282.7, 1 - E(t, 288, 290))
  scope(E(t, 291.78, 294), () => {
    label('Where did this model come from?', 960, 502, 65, W)
    label('Probabilistic interpretation', 960, 677, 66, Y, E(t, 301.2, 304.24))
  })
}
function draw(t) {
  for (const [a, b, f] of [
    [-2, 43, opening],
    [40.7, 80.2, fit],
    [78.03, 98.8, layers],
    [96.83, 124.65, methods],
    [121.89, 178.83, model],
    [177.4, 316.8, math]
  ]) {
    if (t >= a && t <= b) scope(win(t, a, b, 1.3), () => f(t))
  }
}
module.exports = { init, draw }
