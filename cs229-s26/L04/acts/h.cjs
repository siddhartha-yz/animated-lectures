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
  prep,
  book,
  slot,
  scope,
  stroke,
  disk,
  line,
  write,
  label,
  box,
  arrow,
  tex
} = require('../../core/stage.cjs')
const { cos, sin, exp, PI } = Math
async function init() {
  for (let [k, s, col] of [
    ['p', T`\hat p_j=\frac{\exp(\theta_j^T x)}{\sum_{i=1}^k\exp(\theta_i^T x)}`, C],
    ['logit', T`\frac1{1+e^{-\theta^Tx}}`, Y],
    ['ce', T`-\sum_j p(y=j)\log\hat p(y=j)`, W],
    ['label', T`(1-2\epsilon,\epsilon,\epsilon)`, Y],
    ['p0', '(1,0,0)', G],
    ['z', '0', W],
    ['o', '1', W],
    ['x', 'x', Y],
    ['a', 'A', C],
    ['b', 'B', G],
    ['w', 'w', P],
    ['law', T`P(y;\eta)=b(y)\exp\{\eta^TT(y)-a(\eta)\}`, W],
    ['t', T`T(y)=y`, G],
    ['eta', T`\eta=\theta^Tx`, Y]
  ])
    await prep('h' + k, s, col)
}
function put(k, x, y, s, t, a = 0, d = 1, z = 1) {
  write('h' + k, x, y, s, t, a, a + d, z)
}
function path(xy, col, w, q = 1) {
  c.beginPath()
  for (let i = 0; i <= 140; i++) c.lineTo(...xy((i * q) / 140))
  stroke(col, w)
}
function output(t) {
  let a = E(t, 4094, 4101),
    b = E(t, 4114, 4122),
    d = E(t, 4135, 4144),
    e = E(t, 4160, 4166)
  const u = 1 - b + d
  let v = E(t, 4211.2, 4212.3)
  put('p', 960 - 420 * a, 368 - a * 101, 92 - 16 * a, t, 4078.73, 3.25, 1 - v)
  label('Softmax', 960, 631, 63, C, win(t, 4083, 4098, 1.65))
  scope(E(t, 4098, 4101) * u * (1 - v), () => {
    put('logit', 539, 627, 84, t, 4097.3, 3, 1 - E(t, 4114, 4116.5) + E(t, 4163, 4165.53))
    let x = 1017,
      y = 685,
      w = 695,
      h = 418
    arrow(x, y, x + w + 40, y, W, 3)
    arrow(x, y + 40, x, y - h - 68, W, 3)
    put('z', 964, y, 51, t, 4103.2)
    put('o', 964, y - h, 51, t, 4103.9)
    const curve = q => [x + w * q, y - h / (1 + exp(9 - 18 * q))]
    let r = E(t, 4102.06, 4107.7),
      k = E(t, 4104, 4109.31)
    const hard = E(t, 4146, 4151) - E(t, 4158, 4163.91)
    path(curve, Y, 6, r)
    path(q => [x + w * q, 2 * y - h - curve(q)[1]], C, 5, k)
    let j =
      0.24 +
      0.52 * E(t, 4104.33, 4109.88) -
      0.29 * E(t, 4138, 4146) +
      0.13 * E(t, 4148, 4153) -
      0.38 * E(t, 4160, 4170) +
      0.47 * E(t, 4177, 4195)
    let [xx, yy] = curve(j)
    line(xx, y, xx, y - h, W, 2, 0.66 * r)
    disk(xx, yy, 12, Y, k)
    disk(xx, 2 * y - h - yy, 12, C, k)
    scope(d * (1 - E(t, 4160, 4163)), () => {
      let prob = mix((y - yy) / h, +(j > 0.5), hard)
      box(224, 549, 612 * prob, 69, Y)
      box(224 + 612 * prob, 549, 612 * (1 - prob), 69, C)
      label('Softmax', 530, 712, 56, C, 1 - E(hard, 0.04, 0.4))
      label('Maximum', 530, 712, 56, Y, E(hard, 0.61, 0.96))
    })
  })
  label('Maximum entropy', 1349, 432, 67, Y, win(t, 4121.2, 4136.2, 1.5))
  put('ce', 960, 702 - 313 * E(t, 4212, 4215.4), 78, t, 4212.04, 2.8, E(t, 4212.04, 4212.54))
}
function monkey(x, y, s, blink, look) {
  scope(1, () => {
    c.translate(x, y)
    c.scale(s, s)
    const brown = '#c87943',
      cream = '#ffcf90'
    for (let i of [-1, 1]) {
      disk(i * 79, -5, 39, brown)
      disk(i * 79, -5, 24, '#ffaf8c')
    }
    disk(0, -9, 87, brown)
    for (let i of [-1, 1]) disk(i * 29, -18, 46, cream)
    c.beginPath()
    c.ellipse(0, 26, 67, 48, 0, 0, 2 * PI)
    c.fillStyle = cream
    c.fill()
    for (let i of [-1, 1]) {
      c.save()
      c.translate(i * 31, -19)
      c.scale(1, 1 - 0.98 * blink)
      disk(0, 0, 16, W)
      disk(look, 2, 10, K)
      disk(look - 2, -1, 3, W)
      c.restore()
      disk(i * 5, 13, 2.8, '#703525')
    }
    c.beginPath()
    c.arc(0, 17, 29, 0.34, 2.78)
    stroke('#703525', 4)
  })
}
function smoothing(t) {
  let d = E(t, 4223, 4228),
    r = E(t, 4240.32, 4243.8),
    k = E(t, 4253.9, 4257.55),
    u = E(t, 4263, 4271)
  put('ce', 960, 389 - 171 * d, 78 - 6 * d, t, 0, 1, 1 - r + u)
  put('label', 960, 612 + 129 * r, 79, t, 4228.14, 2.85, 1 - r + k)
  scope(E(t, 4240.12, 4241.28) * (1 - u), () => {
    let x = 960,
      y = 372
    let focus = E(t, 4250, 4252.6)
    let z = E(t, 4244.32, 4246.94)
    scope(1 - z, () => put('p0', 960, 388 - 223 * E(z, 0, 0.63), 88, t, 4240.4, 2.4))
    scope(E(z, 0.48, 1), () => {
      const xx = mix(555, x, focus) + 137 * k,
        yy = y - 187 + 187 * focus - 99 * k
      let s = 1.32 - 0.48 * focus
      monkey(x, y, s, pulse(t, 4258.38, 0.32) + pulse(t, 4260.51, 0.44), -4 + 8 * k)
      // Keep the sample dot on the teacher's path, with x beside the face.
      const side = E(k, 0, 0.38)
      put(
        'x',
        xx - 143 * focus * (1 - side) + 137 * (1 - k) * side,
        yy,
        73,
        t,
        4249.1,
        1,
        1 - E(t, 4251.3, 4252.46) + E(k, 0.38, 1)
      )
      disk(xx, yy + 44, 8, Y, win(t, 4250.18, 4252, 1.1) + k)
      c.beginPath()
      c.arc(x, y, 235, 0, PI * 2 * k)
      stroke(C, 4.5, 1 - E(u, 0, 0.42))
    })
  })
}
function sources(t) {
  let a = E(t, 4283, 4286.8),
    b = E(t, 4295, 4302.15),
    k = E(t, 4334, 4340)
  scope(1 - b, () => {
    put('ce', 960, 218, 72, t)
    put('label', 960, 741, 79, t, 0, 1, 1 - a)
    for (let i = -3; i <= 3; i++) {
      let x = 960 + 163 * i
      let h = (117 + 82 * cos(i * 1.93)) * (1 - 0.6 * E(t, 4286, 4289.5))
      line(x, 642, x, 642 - h, P, 5, a)
      disk(x, 642 - h, 13, P, a)
    }
    put('w', 960, 755, 82, t, 4286.95, 1.4)
  })
  scope(b * (1 - k), () => {
    label('Method of moments', 960, 178, 66, Y, E(t, 4305, 4307.62))
    put('a', 533, 383, 85, t, 4299)
    put('b', 533, 606, 85, t, 4300.15)
    let q = E(t, 4314.06, 4317.98),
      v = E(t, 4317, 4320.47)
    for (let i of [0, 1]) {
      let y = i ? 606 : 383
      line(618, y, 765, y, i ? G : C, 6)
      line(765, y, 1035, 495, i ? G : C, i ? 6 - 3 * q : 6 + 7 * q)
    }
    disk(1035, 495, 12, Y)
    arrow(1076, 495, 1250, 495, W, 4, v)
    box(1291, 462, 330 * (0.5 + 0.2 * q), 66, C, v)
    box(1291 + 330 * (0.5 + 0.2 * q), 462, 330 * (0.5 - 0.2 * q), 66, G, v)
  })
  scope(k, () => {
    put('ce', 960, 282, 72, t)
    put('label', 960, 616, 79, t, 0, 1, E(k, 0.69, 1))
  })
}
function recap(t) {
  const u = E(t, 4381, 4387.2),
    v = E(t, 4398, 4404.1),
    z = E(t, 4422, 4429)
  scope(1 - u, () => {
    put('law', 960, 329 - 160 * E(t, 4381, 4384), 83, t, 4356.03, 4.2)
    put('t', 637, 603, 78, t, 4364, 2.6)
    put('eta', 1270, 603, 78, t, 4366, 2.28)
  })
  let y = 420 - 143 * v + 143 * z
  scope(u, () => {
    put('p', 471, y, 68, t, 4382.02, 4.86)
    put('ce', 1327, y, 62, t, 4383, 4.5)
    put('label', 960, 681, 75, t, 4399.65, 3.21, 1 - z)
    let end = E(t, 4428.03, 4432.52)
    scope(end, () => {
      const sweet = E(t, 4437.8, 4439.61)
      for (let j = 0; j < 7; j++)
        for (let i = 0; i < 4; i++) {
          let x = 418 + 173 * j,
            y = 690 + 51 * (i - 1.5)
          if (j !== 6) for (let m = 0; m < 4; m++) line(x, y, x + 173, 690 + 51 * (m - 1.5), C, 2.1, 0.46)
          disk(x, y, 11, j === 6 ? Y : C)
        }
      for (let i = 0; i < 4; i++)
        box(
          1510,
          690 + 51 * (i - 1.5) - 12,
          218 * mix(0.25, [0.08, 0.74, 0.12, 0.06][i], sweet),
          24,
          [C, Y, G, P][i]
        )
    })
  })
}
function draw(t) {
  if (t < 4218) output(t)
  else if (t < 4277) smoothing(t)
  else if (t < 4357) scope(1 - E(t, 4353.4, 4356.9), () => sources(t))
  if (t > 4356) recap(t)
}
module.exports = { init, draw }
