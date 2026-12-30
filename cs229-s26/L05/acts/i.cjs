'use strict'
// Spring 2026. Word features come from the original projected table.
// Time denotes seconds in zRdE8A4UZes.
const {
  c,
  W,
  Y,
  C,
  B,
  G,
  L,
  P,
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
  curve
} = require('../../core/stage.cjs')
const { PI, sin, cos, exp, sqrt, min, max, abs } = Math
const amber = '#FFAC42',
  red = '#FE644D',
  sea = '#40DBB4',
  sky = '#5AD1FF',
  lilac = '#BE8DFF'
const terms = [
  ['rr', T`x\in\mathbb R^d`, sky],
  ['zz', T`x\in\{0,1\}^d`, sea],
  ['x', 'x', sky],
  ['cj', 'x_j', sky],
  ['ij', 'j', Y],
  ['p', T`P(x\mid y)`, sky],
  ['py', T`P(y)`, sea],
  ['yp', T`P(y\mid x)`, Y],
  ['cont', T`\eta=\theta^\top x`, Y],
  ['q', T`?`, P],
  ['n', 'n', C],
  ['0', '0', W],
  ['1', '1', Y],
  ['ld', T`\ldots`, W],
  ['1b', '1', C],
  ['2', '2', Y],
  ['d', 'd', sky],
  ['dt', '2^d', Y],
  ['td', '2d', Y],
  ['plus', '+', W],
  ['rule', T`\{`, W],
  ['words', T`d=10{,}000\text{ to }50{,}000`, sky],
  ['all', T`2^{10{,}000}`, Y],
  ['eq', '=', W],
  ['to', T`\longrightarrow`, W],
  ['joint', T`P(x_1,\ldots,x_d\mid y)`, W],
  ['cond', T`P(x_j\mid y)`, sky],
  ['prod', T`\prod_{j=1}^{d}`, Y],
  ['y', 'y', sea],
  ['x1', 'x_1', sky],
  ['x2', 'x_2', sky],
  ['x3', 'x_3', sky],
  ['xd', 'x_d', sky],
  ['p1', T`P(x_1\mid`, sky],
  ['p2', T`P(x_2\mid`, sky],
  ['p3', T`P(x_3\mid`, sky],
  ['x1c', T`x_1,`, amber],
  ['x12c', T`x_1,x_2,`, amber],
  ['cl', 'y)', sea],
  ['mul', T`\cdot`, W],
  ['log', T`\log`, Y],
  ['sum', T`\sum_{j=1}^d`, Y],
  ['est', T`\hat y=\arg\max_y`, W],
  ['nz', T`P(x_j=1\mid y=1)=0`, red],
  ['phiy', T`\phi_y`, Y],
  ['phip', T`\phi_{j\mid y=1}`, sky],
  ['phin', T`\phi_{j\mid y=0}`, sea],
  ['hy', T`\hat\phi_y`, Y],
  ['hp', T`\hat\phi_{j\mid y=1}`, sky],
  ['hn', T`\hat\phi_{j\mid y=0}`, sea],
  ['prior', T`P(y=1)`, W],
  ['sp', T`P(x_j=1\mid y=1)`, W],
  ['nm', T`P(x_j=1\mid y=0)`, W],
  ['ny', T`\#\text{ spam emails}`, Y],
  ['np', T`\#\text{ spam emails containing word }j`, sky],
  ['nn', T`\#\text{ non-spam emails containing word }j`, sea],
  ['neg', T`\#\text{ non-spam emails}`, sea],
  ['pshort', T`\#\text{ spam with word }j`, sky],
  ['sshort', T`\#\text{ spam}`, W],
  ['add1', '+1', Y],
  ['add2', '+2', Y],
  ['bin', T`x_j\in\{0,1\}`, sea],
  ['sig', T`\Sigma`, Y],
  ['nor', T`\mathcal N(\mu,\Sigma)`, sky],
  ['ys', T`\hat y`, Y],
  ['t', T`\theta`, Y],
  ['def', T`x_j=\begin{cases}1&\text{if word }j\text{ appears}\\0&\text{otherwise}\end{cases}`, W],
  ['pair', T`1+2d`, Y],
  ['n2', T`2d+1`, Y],
  ['sim', T`\mathcal N(\mu,\sigma^2)`, sky],
  ['bar', T`\mid`, W]
]
async function init() {
  for (let [k, s, col] of terms) await prep('i' + k, s, col)
}
const key = k => 'i' + k
const width = (k, s) => book.get(key(k)).w * s
function put(k, x, y, s, t, a, b, alpha = 1) {
  write(key(k), x, y, s, t, a, b, alpha)
}
function set(k, x, y, s, alpha = 1) {
  tex(key(k), x, y, s, alpha)
}
function row(keys, x, y, s, gap = 18) {
  let total = keys.reduce((u, k) => u + width(k, s), 0) + gap * (keys.length - 1)
  let v = x - total / 2
  return keys.map(k => {
    let w = width(k, s)
    v += w + gap
    return [k, v - gap - w / 2, y, s]
  })
}
function type(keys, x, y, s, t, a, d, space = 19, alpha = 1) {
  let parts = row(keys, x, y, s, space),
    len = parts.reduce((u, [k]) => u + width(k, s), 0),
    start = a
  for (let item of parts) {
    let dt = (d * width(item[0], s)) / len
    put(...item, t, start, start + dt, alpha)
    start += dt
  }
  return parts
}
function circle(x, y, rx, ry, k, r = 0, col = red) {
  if (k <= 0) return
  c.beginPath()
  for (let n = 0; n <= 64; n++) {
    let u = -1.21 + (6.54 * k * n) / 64
    let a = rx * cos(u) * (1 + 0.032 * sin(5 * u + 1)),
      b = ry * sin(u) * (1 + 0.028 * sin(4 * u))
    c.lineTo(x + a * cos(r) - b * sin(r), y + b * cos(r) + a * sin(r))
  }
  stroke(col, 4.4)
}
function underline(x, y, z, t, a, b, alpha = 1) {
  let k = E(t, a, b)
  if (k > 0.001) {
    c.beginPath()
    for (let i = 0; i <= 46; i++) {
      let q = (k * i) / 46
      c.lineTo(mix(x, z, q), y + 3 * sin(q * 4.24) - 6 * q)
    }
    stroke(red, 4, alpha)
  }
}
function discrete(t) {
  let a = E(t, 4362.5, 4364.54),
    change = E(t, 4365.19, 4367.87),
    f = E(t, 4367.38, 4370.4)
  label('Spam filters', 960, 426 - 106 * change, 67, amber, a * (1 - E(t, 4365.33, 4366.95)))
  label('Naive Bayes', 960 + 354 * f, 437 + 64 * (1 - change), 64, sea, change)
  label('GDA', 604, 437, 64, Y, f)
  put('rr', 604, 598, 77, t, 4368.12, 4371.45)
  put('zz', 1314, 598, 77, t, 4371.31, 4374.26)
}
function unification(t) {
  let a = E(t, 4375.68, 4377.5),
    b = E(t, 4387.4, 4391.86),
    shift = E(t, 4402.8, 4405.64),
    rev = E(t, 4412.81, 4413.94)
  let x = 960 - 392 * b
  label('GLMs', x, 287, 71, Y, a)
  put('cont', x, 452, 78, t, 4380.17, 4383.39)
  let al = E(t, 4385.06, 4388.89)
  label('Inference', x, 606, 59, sky, al * (1 - E(shift, 0, 0.5)))
  scope(E(shift, 0.5, 1), () => {
    for (let i = 0; i < 3; i++) {
      let g = i - 1
      c.beginPath()
      for (let n = 0; n <= 110; n++) {
        let u = (7 * n) / 110 - 3.5,
          h = 0
        if (i === 0) h = 121 / (1 + exp(-u * 1.62))
        else if (i === 1) h = 115 * exp(-u * u * 0.5)
        else h = 9.25 * exp(0.71 * u)
        c.lineTo(x + 221 * g + 25 * u, 695 - h)
      }
      stroke([sky, amber, sea][i], 4.2)
    }
  })
  label('Generative models', 1377, 287, 61, sea, b)
  put('q', 1377, 458, 94, t, 4389.15, 4391.94, 1 - rev)
  type(['p', 'py'], 1377, 451, 68, t, 4413.21, 2.72, 41)
  let q = E(t, 4419.87, 4424.98)
  scope(q, () => {
    arrow(1345, 527, 1213, 616, sky, 4)
    arrow(1409, 527, 1541, 616, sea, 4)
    label('Graphical models', 1187, 710, 46, sky, E(t, 4425.62, 4428.03))
    put('ld', 1539, 693, 63, t, 4429.18, 4431.84)
  })
}
function classify(t) {
  let p = E(t, 4454.78, 4455.73),
    k = E(t, 4463.61, 4467.52),
    s = E(t, 4471.6, 4474.81)
  label('Classifier', 960 + 473 * k, 429, 64, amber, p)
  label('BERT', 509, 429, 72, Y, k)
  let run = E(t, 4466.43, 4470.4)
  if (run > 0) {
    arrow(642, 428, 642 + 112 * run, 428, W, 4, run)
    arrow(1146, 428, 1146 + 105 * run, 428, W, 4, run)
  }
  for (let j = 0; j < 10; j++) {
    let r = E(t, 4466.37 + 0.13 * j, 4467.44 + 0.13 * j)
    let h = 9 + 42 * cos(7.1 * j) ** 2
    box(784 + j * 34, 428 - h * r, 22, 2 * h * r, j % 2 === 0 ? sky : sea, r, 3)
  }
  label('Spam', 1296, 280, 53, red, E(t, 4461.54, 4464.31) * (1 - s))
  label('Non-spam', 1561, 280, 53, sea, E(t, 4462.13, 4464.39) * (1 - s))
  label('Positive', 1281, 584, 57, sea, s)
  label('Negative', 1574, 584, 57, red, s)
}
function rule(t) {
  const [u, v, q] = row(['p', 'py', 'yp'], 960, 432, 87, 213)
  u[1] += 78
  v[1] -= 68
  let a = E(t, 4476, 4479.94)
  put(...u, t, 4477.05, 4480.19)
  put(...v, t, 4480.25, 4481.98)
  arrow(v[1] + 143, 432, q[1] - width('yp', 87) / 2 - 28, 432, W, 4, E(t, 4481.3, 4482.93))
  put(...q, t, 4481.7, 4484.05)
  label('Bayes’ rule', 960, 628, 55, amber, E(t, 4481.27, 4483.75))
}
const words = ['buy', 'free', 'meeting', 'cs229', 'homework']
const bits = [
  [1, 1, 0, 0, 0],
  [0, 0, 0, 1, 1]
]
function dictionary(t) {
  const a = E(t, 4485.74, 4487.06),
    b = E(t, 4493.26, 4496.31),
    reject = E(t, 4498.77, 4502.83)
  let k = E(t, 4505.87, 4508.38)
  label('Dictionary', 960, 420 - 151 * b - 152 * (1 - E(t, 4487.19, 4489.27)), 72, Y, a)
  label('Most informative', 960, 533 - 146 * b, 56, sea, E(t, 4489.99, 4492.68))
  for (let j = 0; j < 3; j++) {
    let x = 960 + (j - 1) * (213 + 85 * reject)
    label(
      ['the', 'a', 'and'][j],
      x,
      564 + 78 * reject,
      65,
      W,
      E(t, 4495.09 + 0.56 * j, 4496.51 + 0.56 * j) * (1 - reject)
    )
  }
  label('Stop words', 960, 701, 48, red, win(t, 4497.11, 4503.95, 1.21))
  scope(k, () => {
    label('“I', 699, 592, 68, W)
    label('hate', 829, 592, 68, red)
    label('this thing.”', 1119, 592, 68, W)
    underline(753, 648, 904, t, 4509.03, 4509.69)
  })
}
function bag(t) {
  let tab = E(t, 4524.34, 4527.1),
    hide = E(t, 4536.61, 4540.83),
    reveal = E(t, 4543.94, 4546.27)
  let switchTo = hide - reveal
  put('zz', 960 - 449 * tab, 273 - 76 * tab, 77 - 6 * tab, t, 4514.83, 4516.56, 1 - E(switchTo, 0, 0.59))
  put('def', 960 + 271 * tab, 504 - 307 * tab, 63 - 10 * tab, t, 4517.68, 4521.97, 1 - E(switchTo, 0, 0.59))
  scope(E(tab, 0.64, 1), () => {
    line(192, 435, 1771, 435, W, 2.7)
    line(628, 307, 628, 726, W, 2.7)
    for (let j = 0; j < 5; j++) {
      let x = 745 + 218 * j,
        g = E(t, 4525.89 + j * 0.62, 4526.88 + j * 0.62)
      label(words[j], x, 378, 49, [sky, sky, W, amber, amber][j], g)
      for (let r = 0; r < 2; r++) {
        let s = 4530.02 + 0.78 * j + 1.12 * r
        let v = bits[r][j]
        let y = 502 + 136 * r
        put(String(v), x, y, 66, t, s, s + 0.53, 1 - switchTo)
        if (switchTo > 0) box(x - 32, y - 8, 64, 16, r === 0 ? sky : amber, switchTo, 5)
      }
    }
    label('“Buy free stuff!”', 394, 502, 52, sky, E(t, 4529.33, 4530.53))
    label('“CS229 homework”', 394, 638, 50, amber, E(t, 4529.92, 4531.37))
    label('Learned features', 960, 193, 66, sea, E(switchTo, 0.41, 1))
  })
}
function dimension(t) {
  let a = E(t, 4560.36, 4563.61),
    b = E(t, 4562.41, 4566.59),
    h = E(t, 4569.67, 4571.65)
  let c0 = E(t, 4575.16, 4579.58)
  let scale = 1 - 0.54 * h
  for (let j = 0; j < 5; j++) {
    const u = 2 ** j,
      v = E(t, 4561.92 + 0.93 * j, 4563.14 + 0.93 * j)
    for (let i = 0; i < u; i++) {
      let x = 432 + j * 193,
        step = 641 / u,
        y = 436 + (i - u / 2 + 0.5) * step
      let at = (x, y) => [mix(x, x * 0.685 - 42, h), 436 + (y - 436) * (1 - 0.18 * h)]
      for (let k = 0; k < 2; k++) {
        let endY = y + ((k ? 1 : -1) * step) / 4
        let col = k ? Y : sky
        let p = at(x, y),
          q = at(x + 193 * v, mix(y, endY, v))
        if (v > 0.001) {
          line(...p, ...q, col, 3.2, v)
          disk(...q, 4.5, col, v)
        }
      }
    }
  }
  put('0', 453 - 128 * h, 364, 46, t, 4562.26, 4563.45, 1 - E(h, 0, 0.2))
  put('1', 453 - 128 * h, 512, 46, t, 4562.51, 4563.68, 1 - E(h, 0, 0.2))
  put('dt', 1538 - 272 * h, 437 - 188 * h, 105, t, 4565.82, 4569.33)
  put('words', 1278, 438, 63, t, 4571.43, 4574.33)
  put('all', 1278, 645, 77, t, 4576.11, 4580.29)
  label('Naive Bayes', 1278, 746, 48, amber, E(t, 4592.63, 4596.08))
}

function early(t) {
  if (t < 4377.95) scope(1 - E(t, 4375.2, 4377.75), () => discrete(t))
  if (t > 4375.63 && t < 4456.3) scope(1 - E(t, 4454.33, 4456.26), () => unification(t))
  if (t > 4454.78 && t < 4478.2)
    scope(1 - E(t, 4477.52, 4478.17), () => {
      c.translate(0, -166 * E(t, 4475.47, 4477.49))
      classify(t)
    })
  if (t > 4476 && t < 4487.11) scope(1 - E(t, 4486.2, 4487.05), () => rule(t))
  if (t > 4485.69 && t < 4516.32)
    scope(1 - E(t, 4514.96, 4515.8), () => {
      c.translate(0, 139 * E(t, 4512.69, 4514.91))
      dictionary(t)
    })
  if (t > 4514.6 && t < 4562.6) scope(1 - E(t, 4561.68, 4562.33), () => bag(t))
  if (t >= 4560.36 && t < 4598.24) scope(1 - E(t, 4596.68, 4598.18), () => dimension(t))
}

function factor(t) {
  let intro = E(t, 4596.52, 4598.61),
    rearr = E(t, 4602.31, 4605.34),
    clear = E(t, 4610.2, 4614.23),
    classY = E(t, 4613.74, 4615.73)
  let p = E(t, 4622.09, 4626.57),
    deduct = E(t, 4629.27, 4633.52),
    up = E(t, 4638.66, 4642.63)
  let y = 249 - 76 * up + 282 * E(t, 4680.46, 4682.8)
  label(
    'Conditional independence',
    960,
    427 - 325 * rearr - 311 * (1 - E(t, 4598.1, 4600.16)),
    62,
    sea,
    intro * (1 - E(t, 4607.55, 4611.5))
  )
  const s = 67
  const r = row(['joint', 'eq', 'prod', 'cond'], 960, y, s, 31)
  put(...r[0], t, 4604.09, 4609.04)
  put(...r[1], t, 4608.95, 4609.65)
  put(...r[2], t, 4609.55, 4611.99)
  put(...r[3], t, 4611.83, 4613.91)
  let X = r[0][1] - width('joint', s) / 2
  underline(X + 14, y + 49, X + 270, t, 4605.82, 4607.12, 1 - clear)
  scope(1 - E(t, 4611.48, 4614.11), () => circle(X + 223, y, 152, 75, E(t, 4607.45, 4609.89), -0.04))
  scope(classY * (1 - E(t, 4636.25, 4640.72)), () => {
    let h = 418
    put('y', 960, h, 76, t, 4613.61, 4614.8)
    for (let j = 0; j < 4; j++) {
      let a = E(t, 4614.62 + 0.49 * j, 4616.06 + 0.49 * j),
        x = 960 + (j - 1.5) * 250
      let target = 636 - 51 * deduct
      let q = E(t, 4614.93 + 0.47 * j, 4616.98 + 0.47 * j)
      if (a > 0)
        arrow(
          960 + (x - 960) * 0.08,
          h + 41,
          mix(960, x, a),
          mix(h + 42, target - 51, a),
          j % 2 ? C : sky,
          3.4,
          a,
          14
        )
      put(['x1', 'x2', 'ld', 'xd'][j], x, target, 59, t, 4615.68 + 0.51 * j, 4616.71 + 0.51 * j)
    }
    let down = E(t, 4629.55, 4631.72)
    put('dt', 810, 776, 61, t, 4628.83, 4630.25)
    arrow(898, 776, 916 + 93 * down, 776, W, 3, down)
    put('d', 1091, 776, 77, t, 4631.23, 4633.23)
  })
  let sel = E(t, 4647.78, 4651.17)
  let y1 = 430 - 12 * sel,
    scale = 58
  scope(1 - E(t, 4678.72, 4680.4), () => {
    const full = ['p1', 'cl', 'mul', 'p2', 'x1c', 'cl', 'mul', 'p3', 'x12c', 'cl', 'ld']
    const short = full.filter(k => !k.endsWith('c'))
    const from = row(full, 960, y1, scale, 10)
    const to = row(short, 960, y1, scale, 10)
    let skip = 0
    for (let [j, r] of from.entries()) {
      let [id, x, y, s] = r
      let drop = id.endsWith('c')
      if (drop) skip++
      let z = drop ? x : to[j - skip][1]
      let delay = [0, 1, 1.64, 1.89, 2.42, 2.84, 3.2, 3.32, 4.16, 4.86, 5.13][j]
      let distance = min(0.88, width(id, s) / 138)
      put(
        id,
        mix(x, z, E(sel, 0.54, 1)),
        y,
        s,
        t,
        4640.86 + delay,
        4641.19 + delay + distance,
        drop ? 1 - E(sel, 0.14, 0.51) : 1
      )
      if (drop)
        underline(
          x - width(id, s) / 2,
          y + 8,
          x + width(id, s) / 2,
          t,
          4647.49,
          4648.45,
          1 - E(sel, 0.33, 0.59)
        )
    }
    underline(from[0][1] - 95, 491, from.at(-1)[1] + 67, t, 4644.19, 4647.29, 1 - E(t, 4650.53, 4653.16))
    label('Conditional independence', 960, 639, 52, sea, win(t, 4647.53, 4656.89, 1.95))
    scope(E(t, 4656.14, 4659.78), () => {
      let pieces = E(t, 4664.34, 4667.45)
      label('“It’s', 681, 647, 71, W, 1 - pieces)
      label('not', 840 - 44 * pieces, 647, 71, amber)
      label('the', 958, 647, 71, W, 1 - pieces)
      label('worst', 1121 + 12 * pieces, 647, 71, red)
      label('.”', 1225, 647, 71, red, 1 - E(pieces, 0, 0.52))
      underline(1042, 701, 1220, t, 4663.82, 4665.21)
      underline(782, 701, 892, t, 4665.3, 4666.31, 1 - pieces)
      put('mul', 949, 647, 96, t, 4666.39, 4667.95)
    })
  })
}
function params(t) {
  const a = E(t, 4681.33, 4683.6),
    b = E(t, 4690.11, 4693.15),
    third = E(t, 4713.21, 4716.64)
  const count = E(t, 4722.05, 4726.88),
    u = E(t, 4737.53, 4743.45)
  const clock = [4682.1, 4689.25, 4713.25]
  const s = 67
  for (let j = 0; j < 3; j++) {
    let x = 597 + 121 * j * (1 - j * 0.5) - 124 * count,
      y = 229 + 176 * j
    let k = clock[j],
      clk = E(t, k, k + 1.67)
    let name = ['phiy', 'phip', 'phin'][j]
    let color = [Y, sky, sea][j]
    let pos = 505 - 88 * count
    scope(j ? 1 - E(t, 4751.51, 4753.29) : 1, () => {
      put(name, pos, y, s, t, k, k + 1.44)
      put('eq', 682 - 71 * count, y, s, t, k + 1.04, k + 1.68)
      let term = ['prior', 'sp', 'nm'][j],
        tx = 749 + width(term, s) / 2 - 72 * count
      put(term, tx, y, s, t, k + 1.65, k + 4.08)
      label(
        ['Spam', 'Spam', 'Non-spam'][j],
        1516 + 79 * (j === 2),
        y,
        50,
        color,
        E(t, k + 2.4, k + 4.11) * (1 - count)
      )
      put(j ? 'd' : '1', 1516, y, 78, t, j ? 4729.93 + j * 0.55 : 4727.03, j ? 4731.34 + j * 0.55 : 4728.48)
    })
    scope(1 - E(t, 4695.49, 4699.19), () => {
      if (j === 0) underline(424, y + 57, 904, t, 4691.05, 4692.22)
      if (j === 1) circle(pos, y, 136, 74, E(t, 4692.07, 4693.93), -0.075)
    })
  }
  label('“faculty meeting”', 960, 723, 56, sea, win(t, 4716.53, 4722.4, 1.02))
  scope(1 - E(t, 4751.43, 4753.55), () => {
    let p = E(t, 4737.44, 4740.94)
    put('pair', 960 - 178 * p, 757, 75, t, 4723.06, 4726.59, 1 - p)
    let seen = E(t, 4741.17, 4744.56)
    put('dt', 703, 750, 85, t, 4741.03, 4742.68)
    arrow(829, 751, 829 + 229 * seen, 751, W, 4, seen)
    put('n2', 1238, 750, 74, t, 4741.76, 4744.84)
  })
}
function estimates(t) {
  let a = E(t, 4752.47, 4755.08),
    intro = E(t, 4760.05, 4762.72)
  let shrink = E(t, 4783.03, 4787.01)
  for (let i = 0; i < 3; i++) {
    let start = [4753.44, 4760.08, 4771.33][i],
      x = 960,
      y = 426 - 222 * intro + 223 * i
    let s = 55,
      rhs = ['ny', 'np', 'nn'][i],
      lhs = ['hy', 'hp', 'hn'][i],
      den = ['n', 'ny', 'neg'][i]
    let length = width(rhs, s) + 52
    let x1 = x + 178 - intro * 13
    let x0 = x1 - length / 2 - 192
    if (i === 0) {
      x0 = mix(593, 387, intro)
      x1 = mix(1124, 1125, intro)
    } else x0 = 387
    let eqx = mix(788, 568, intro)

    scope(1 - E(shrink, 0.31, 0.83), () => {
      put(lhs, x0, y, s, t, start, start + 1.72)
      put('eq', eqx, y, s, t, start + 1.58, start + 2.21)
      let times = [
        [4756.28, 4757.98, 4758.57, 4759.28],
        [4766.3, 4769.97, 4765.43, 4768.15],
        [4772.75, 4775.67, 4774.41, 4776.52]
      ][i]
      put(rhs, x1, y - 51, s, t, times[0], times[1])
      let l = E(
        t,
        i === 0 ? 4757.37 : i === 1 ? 4765.08 : 4773.05,
        i === 0 ? 4758.06 : i === 1 ? 4766.75 : 4774.26
      )
      line(x1 - length / 2, y, x1 - length / 2 + length * l, y, W, 3.3, l)
      put(den, x1, y + 51, s, t, times[2], times[3])
    })
  }
  scope(E(shrink, 0.65, 0.86), () => {
    let f = E(t, 4788.86, 4791.21) - E(t, 4794.05, 4796.66) + E(t, 4798.64, 4800.35)
    type(
      ['est', 'py', 'prod', 'cond'],
      960,
      411 - 110 * f - 173 * E(t, 4799.45, 4802.42),
      77,
      t,
      4784.66,
      4.35,
      20
    )
    type(
      ['log', 'py', 'plus', 'sum', 'log', 'cond'],
      960,
      746,
      62,
      t,
      4788.91,
      2.33,
      18,
      f * (1 - E(t, 4801.12, 4802.43))
    )
  })
}
function smooth(t) {
  let k = E(t, 4806.95, 4809.26),
    z = E(t, 4820.57, 4824.22),
    push = E(t, 4825.29, 4828.76)
  put('nz', 960, 219, 62, t, 4803.33, 4804.83, 1 - E(z, 0, 0.57))
  label('Laplace smoothing', 960, 209, 65, Y, E(z, 0.43, 1))
  put('hp', 405, 459, 71, t, 4802.31, 4804.04)
  put('eq', 621, 459, 69, t, 4803.28, 4804.56)
  let x = 1100 - 47 * k
  put('pshort', x, 398, 65, t, 4803.58, 4805.55)
  put('sshort', x, 522, 65, t, 4804.42, 4806.42)
  let g = E(t, 4804.11, 4805.15)
  line(733 - 49 * k, 458, 733 + (695 + 55 * k) * g, 458, W, 3.4, g)
  put('add1', x + width('pshort', 65) / 2 + 85, 398, 64, t, 4806.79, 4808.06)
  put('add2', x + width('sshort', 65) / 2 + 85, 522, 64, t, 4807.53, 4809.05)
  scope(1 - E(t, 4810.84, 4815.43), () => {
    // Keep both corrections clear of j and of the fraction bar.
    circle(x + width('pshort', 65) / 2 + 85, 398, 54, 46, E(t, 4807.03, 4807.72), -0.06)
    circle(x + width('sshort', 65) / 2 + 85, 522, 54, 46, E(t, 4807.64, 4808.1), -0.06)
  })
  put('bin', 960, 698, 58, t, 4812.31, 4814.65, 1 - E(z, 0, 0.57))
  label('Regularization', 960, 698, 58, sea, E(z, 0.43, 1))
}
function ending(t) {
  const k = E(t, 4844.91, 4848.47),
    q = E(t, 4849.53, 4852.59),
    step = E(t, 4858.72, 4863.22)
  let tail = E(t, 4881.35, 4885.23)
  let dx = 434 * step,
    s = 74 - 12 * step
  type(
    ['p', 'py'],
    960,
    403 - 276 * q - 88 * (1 - E(t, 4841.31, 4843.52)),
    70,
    t,
    4839.96,
    5.26,
    52,
    1 - tail
  )
  underline(698, 450 - 276 * q, 1213, t, 4846.2, 4847.85, 1 - E(t, 4852.56, 4855.66))
  let x = 960 - dx
  scope(E(q, 0.4, 1) * (1 - E(t, 4881.35, 4883.32)), () => {
    let n = E(t, 4850.26, 4853.73)
    if (n < 1) {
      c.beginPath()
      for (let i = 0; i < 180; i++) {
        let u = i / 28 - 3.18
        c.lineTo(x + u * 130, 597 - 239 * exp(-u * u * 0.5))
      }
      stroke(sky, 5, 1 - n)
    }
    for (let j = 0; j < 2; j++) {
      for (let i = 0; i < 4; i++) {
        c.beginPath()
        c.ellipse(
          x + (j ? 1 : -1) * 181,
          490 + (j ? -1 : 1) * 58,
          62 + i * 36,
          31 + i * 20,
          -0.51,
          0,
          2 * PI * n
        )
        stroke(j ? sky : amber, 3.8, n)
      }
    }
    label('GDA', x, 724, 61, Y, E(t, 4852.11, 4854.35))
    let j = E(t, 4855.04, 4857.12)
    line(x - 245, 301, x - 245 + 490 * j, 301 + 378 * j, sea, 4, j)
  })
  scope(step * (1 - tail), () => {
    type(['prod', 'cond'], 1393, 486, 72, t, 4859.61, 2.89)
    label('Naive Bayes', 1393, 724, 61, Y)
  })
  let loop = E(t, 4863.52, 4866.44)
  label('Maximum likelihood', 960, 250, 47, sea, loop * (1 - tail))
  let b = E(t, 4883.76, 4887.27)
  label('Data sets', 960, 449 - 189 * b, 68, sky, E(t, 4883.32, 4884.76))
  line(412, 389, 960, 389, Y, 7, E(b, 0.54, 1))
  line(969, 389, 1508, 389, sea, 7, E(b, 0.54, 1))
  label('Training set', 669, 513, 56, Y, b)
  label('Test set', 1251, 513, 56, sea, b)
}
function draw(t) {
  if (t < 4598.24) early(t)
  if (t > 4596.42 && t < 4687.37) scope(1 - E(t, 4685.14, 4687.29), () => factor(t))
  if (t > 4681 && t < 4758) scope(1 - E(t, 4755.47, 4757.93), () => params(t))
  if (t > 4752.31 && t < 4803.39) scope(1 - E(t, 4802.49, 4803.35), () => estimates(t))
  if (t >= 4802.13 && t < 4841.23) scope(1 - E(t, 4840.84, 4841.17), () => smooth(t))
  if (t >= 4840.19) scope(1 - E(t, 4893.23, 4897.22), () => ending(t))
}
module.exports = { init, draw }
