'use strict'
const {
  c,
  W,
  Y,
  C,
  P,
  G,
  L,
  B,
  K,
  T,
  mix,
  E,
  win,
  pulse,
  arc,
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
const { sin, cos, PI, exp, sqrt, min, max, abs, log } = Math
const { cat, elephant } = require('./animals.cjs'),
  classes = require('./a-points.json')
const orange = '#FFAA39',
  ice = '#D1E1ED',
  sea = '#36DDBB',
  green = '#60F278',
  teal = '#44D4EE'
const cl = x => max(0, min(1, x)),
  centers = [
    [317, 609],
    [616, 365]
  ]
const defs = {
  switch: [
    ['left', 'P(', W],
    ['y', 'y', Y],
    ['bar', T`\mid`, W],
    ['x', 'x', teal],
    ['right', ')', W]
  ],
  reverse: [
    ['left', 'P(', W],
    ['x', 'x', teal],
    ['bar', T`\mid`, W],
    ['y', 'y', Y],
    ['right', ')', W]
  ],
  param: [
    ['left', 'P(', W],
    ['y', 'y', Y],
    ['bar', T`\mid`, W],
    ['x', 'x', teal],
    ['p', T`;\theta`, sea],
    ['right', ')', W]
  ],
  joint: [
    ['left', 'P(', W],
    ['x', 'x', teal],
    ['bar', ',', W],
    ['y', 'y', Y],
    ['right', ')', W]
  ]
}
async function init() {
  for (let [id, parts] of Object.entries(defs))
    await prep(
      id,
      parts.map(([k, s]) => '\\class{' + k + '}{' + s + '}').join(''),
      Object.fromEntries(parts.map(([k, s, col]) => [k, col]))
    )
  for (let [k, s, col] of [
    ['x', 'x', teal],
    ['y', 'y', Y],
    ['theta', T`\theta`, sea],
    ['prior', 'P(y)', Y],
    ['eq', '=', W],
    ['xP', 'P(x)', W],
    ['marginal', T`P(x)=\sum_y P(x\mid y)\,P(y)`, C],
    ['A', 'A', orange],
    ['B', 'B', ice],
    ['q', '?', green],
    ['mu', T`\mu`, Y],
    ['sigma', T`\Sigma`, teal],
    ['phi', T`\phi`, P],
    ['ell', T`\ell`, W],
    ['pxy', T`P(x\mid y)`, teal],
    ['pm', T`P(y\mid x)`, sea],
    ['ca', T`p(x\mid y=\text{cat})`, orange],
    ['el', T`p(x\mid y=\text{elephant})`, ice],
    ['cat', T`p(x\mid y=\text{cat})\,P(y=\text{cat})`, orange],
    ['ele', T`p(x\mid y=\text{elephant})\,P(y=\text{elephant})`, ice]
  ])
    await prep(k, s, col)
}
function swap(id, to, x, y, s, q, t, a = 0, d = 1, alpha = 1) {
  for (let [i, [k]] of defs[id].entries()) {
    let key = id + ':' + k
    let [u, v] = slot(key, x, y, s),
      [f, g] = slot(to + ':' + k, x, y, s)
    write(
      key,
      mix(u, f, q),
      mix(v, g, q) + (k === 'x' ? -1 : k === 'y' ? 1 : 0) * 1.03 * s * 4 * q * (1 - q),
      s,
      t,
      a + i * d * 0.18,
      a + (i + 1.6) * d * 0.18,
      alpha
    )
  }
}
function legend(x, y, s, t, start = 0, end = 1000, alpha = 1) {
  const v = E(t, start + 4.6, start + 6.42),
    leave = 1 - E(t, end - 2, end)
  for (let i = 0; i < 3; i++) {
    let cx = x + (i - 1) * s * mix(0.94, 4.36, v)
    let co = [Y, teal, sea][i]
    label(
      'GPT'[i],
      cx,
      y - s * 0.43 * v,
      s * (1 - 0.16 * v),
      co,
      alpha * leave * E(t, start + 0.26 * i, start + 0.75 + 0.26 * i),
      { weight: 600 }
    )
    label(
      ['Generative', 'Pre-trained', 'Transformer'][i],
      cx,
      y + s * 0.57,
      s * 0.39,
      W,
      alpha * E(v, 0.48, 1) * leave
    )
  }
}
function intro(t) {
  const push = E(t, 6.26, 9.89),
    out = 1 - E(t, 14.67, 16.32),
    s = E(t, 27.8, 33.3)
  scope(out, () => {
    const k = 1.07 - 0.36 * push
    const pt = (x, y) => [960 + (x - 459) * k, 402 - 112 * push + (y - 483) * k]
    for (let j = 0; j < 2; j++) {
      const col = j ? ice : orange
      for (const [i, p] of classes[j].entries()) {
        const u = E(t, 0.03 + 0.019 * i, 0.52 + 0.019 * i)
        const [x, y] = pt(...p),
          r = 5.6 * u
        if (j) box(x - r, y - r, 2 * r, 2 * r, col, u)
        else disk(x, y, r, col, u)
      }
      const [x, y] = pt(...centers[j])
      for (let a = 0; a < 3; a++) {
        const r = E(t, 3.54 + 0.42 * a, 5.33 + 0.42 * a)
        if (r) {
          c.beginPath()
          c.ellipse(x, y, (98 + 62 * a) * k, (54 + 37 * a) * k, -0.568, 0, 2 * PI * r)
          stroke(col, 3.4)
        }
      }
    }
    const on = E(t, 10.02, 12.22)
    label('Gaussian Discriminant Analysis', 960, 711, 79, W, on, { maxWidth: 1560 })
  })
  legend(960, 623 - 194 * E(t, 16.53, 18.14) - 264 * E(t, 28.37, 31.31), 117, t, 15.63, 33.68)
  const separate = E(t, 40.3, 46.3),
    boundary = E(t, 44.66, 48.22),
    side = E(t, 50.9, 54.8)
  let a = s * (1 - E(t, 83.56, 84.24))
  // Points from the two projected populations below, with the same geometry.
  scope(a, () => {
    for (let j = 0; j < 2; j++) {
      let x = 960 + side * (j ? 414 : -414),
        y = 417 - 46 * side
      let baseScale = 0.99 - 0.278 * side - 0.216 * (1 - E(t, 33.45, 36.55))
      const plot = (p, u) => [
        x + baseScale * (p - 459),
        y + baseScale * (u - 483) + 148 * (1 - E(t, 33.45, 36.55))
      ]
      for (let b = 0; b < 2; b++) {
        let color = b ? ice : orange
        for (let [i, [p, u]] of classes[b].entries()) {
          let q = E(t, 30.95 + i * 0.011, 34.07 + i * 0.011)
          if (j && side < 0.002) continue
          let [fx, fy] = plot(p, u)
          let r = 4.9 * (1 - 0.19 * side) * q
          if (!b) disk(fx, fy, r, color, j ? side : 1)
          else box(fx - r, fy - r, 2 * r, 2 * r, color, j ? side : 1)
        }
        if (!j)
          for (let k = 0; k < 3; k++) {
            let p = E(t, 37.26 + k * 0.65, 40.11 + k * 0.65)
            scope(p * (1 - 0.65 * boundary * (1 - side)), () => {
              let [u, v] = plot(...centers[b])
              c.beginPath()
              c.ellipse(u, v, (98 + 62 * k) * baseScale, (54 + 37 * k) * baseScale, -0.568, 0, 2 * PI * p)
              stroke(color, 3.4)
            })
          }
      }
      let edge = boundary * (j ? side : 1 - side)
      if (edge > 0)
        line(...plot(45, 145), ...plot(mix(45, 859, boundary), mix(145, 807, boundary)), green, 5, edge)
      let focus = j ? pulse(t, 55.2, 5.5) : pulse(t, 52.12, 4.8) + pulse(t, 72, 10)
      label(j ? 'Discriminative' : 'Generative', x, 751, 54 + 3 * focus, j ? green : Y, E(side, 0.49, 1))
      line(x - 154, 798, x - 154 + 308 * focus, 798, j ? green : Y, 3, focus)
    }
  })
}
// Project the scalar bell into a 2D density. Sweep the surface back-to-front.
// The last orbit comes to rest vertically above the same two centres.
function terrain(t) {
  const lift = E(t, 88.6, 94.82),
    second = E(t, 109.86, 115.23),
    top = E(t, 150.3, 161.38),
    two = E(t, 165.59, 171.56)
  const turn = lift * (1 - top) * (0.47 + 1.15 * E(t, 98, 132)),
    ang = lift * (0.44 + 0.12 * E(t, 104, 131)) * (1 - top) + (top * PI) / 2
  const left = E(t, 109, 114) * (1 - E(t, 149.9, 159)),
    cx = 960 - 283 * left,
    cy = 611 - 104 * lift - 58 * top
  const s = 151 - 34 * left - 34 * top,
    base = -1.54 * second,
    beta = 0.67 * second
  const proj = (u, v, z) => [cx + s * u, cy + v * s * sin(ang) - 381 * z * cos(ang)]
  let spread = win(t, 97.34, 109, 4.8)
  const var1 = 1 + 0.45 * spread,
    v2 = 1 + 0.655 * two
  function density(x, y, j) {
    let a = j ? -base : base,
      b = j ? -beta : beta,
      v = j ? v2 : 1
    let X = (x - a) / var1,
      Y = (y - b - 0.66 * spread * (x - a)) / v
    return (exp(-0.5 * (X * X + Y * Y)) / (var1 * v)) * (j ? second : 1)
  }
  const A = 4.63,
    D = 2.95
  const coord = (u, v) => [cos(turn) * u + sin(turn) * v, -sin(turn) * u + cos(turn) * v]
  const back = (x, y) => proj(cos(turn) * x - sin(turn) * y, sin(turn) * x + cos(turn) * y, 0)
  for (let i = -4; i <= 4; i++) line(...proj(i, -D * lift, 0), ...proj(i, D * lift, 0), C, 1.6, 0.53 * lift)
  for (let i = -3; i <= 3; i++) line(...proj(-A, i * lift, 0), ...proj(A, i * lift, 0), C, 1.6, 0.53 * lift)
  let l = E(t, 82.95, 85.07)
  line(...proj(-A, 0, 0), ...proj(A * (2 * l - 1), 0, 0), W, 3, 1 - 0.5 * lift)
  if (lift < 1) {
    c.beginPath()
    for (let n = 0; n <= 120; n++) {
      let u = mix(-A, A, (n / 120) * E(t, 84.31, 88.44))
      c.lineTo(...proj(u, 0, density(u, 0, 0)))
    }
    stroke(teal, 6, 1 - lift)
  }
  if (lift > 0.003 && top < 1) {
    // Use a common grid so the height maps intersect at equal density.
    const M = 44,
      N = 30
    let prev = []
    let op = E(lift, 0, 0.2) * (1 - E(top, 0.55, 1))
    for (let j = 0; j <= N; j++) {
      const row = [],
        v = D * ((2 * j) / N - 1) * lift
      for (let i = 0; i <= M; i++) {
        let u = A * ((2 * i) / M - 1),
          [x, y] = coord(u, v)
        let f = density(x, y, 0),
          g = density(x, y, 1),
          z = max(f, g)
        let p = proj(u, v, z)
        row.push({ p, z, e: f >= g })
        if (!i || !j) continue
        let pts = [prev[i - 1], prev[i], row[i], row[i - 1]]
        let h = pts.reduce((a, q) => q.z + a, 0) / 4
        let side = pts.reduce((a, q) => a + q.e, 0) >= 2
        let slope = cl(0.52 + 1.65 * (prev[i - 1].z - z))
        let color = side
          ? [6 + 19 * slope + 32 * h, 95 + 51 * h + 51 * slope, 154 + 54 * slope + 44 * h]
          : [255, 122 + 52 * slope + 53 * h, 34 + 58 * h]
        c.beginPath()
        for (let q of pts) c.lineTo(...q.p)
        c.closePath()
        c.save()
        c.globalAlpha *= op
        color = color.map((v, k) => mix([7, 29, 42][k], v, E(h, 0.001, 0.118)))
        c.fillStyle = 'rgb(' + color.map(Math.round).join(',') + ')'
        c.fill()
        stroke(side ? '#AFEFFA' : '#FFE9A2', 1.32, 0.36 + 0.39 * E(h, 0, 0.1))
        c.restore()
      }
      prev = row
    }
  }
  let q = E(t, 159.7, 163.57)
  if (top > 0.001) {
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 5; k++) {
        let a = j ? -base : base,
          b = j ? -beta : beta,
          r = 0.32 + 0.31 * k
        c.beginPath()
        for (let i = 0; i <= 112; i++) {
          let w = (i * 2 * PI) / 112,
            x = a + r * cos(w),
            y = b + (j ? v2 : 1) * r * sin(w)
          c.lineTo(...back(x, y))
        }
        stroke(j ? orange : teal, 3.5, top)
      }
    // log p1 - log p2 at equal priors, unequal vertical standard deviations.
    c.beginPath()
    for (let i = 0; i <= 90; i++) {
      let y = mix(-D, D, (q * i) / 90)
      let x = ((y - beta) ** 2 - ((y + beta) / v2) ** 2 - 2 * log(v2)) / (4 * base)
      c.lineTo(...back(x, y))
    }
    stroke(green, 5, q)
  }
  const k = E(t, 110.41, 113.46) * (1 - E(t, 149.3, 154.8))
  label('GDA', 1517, 285, 80, Y, k)
  label('Maximum likelihood', 1517, 414, 50, W, k * E(t, 114.2, 116.7))
  for (let [i, m] of ['mu', 'sigma', 'phi'].entries())
    write(m, 1396 + 121 * i, 552, 77, t, 130.8 + 1.31 * i, 132.11 + 1.31 * i, k)
}
function contrast(t) {
  const p = E(t, 173.54, 175.11),
    rev = E(t, 181.33, 185.44),
    back = E(t, 186, 190.36),
    tail = E(t, 195.4, 198.58)
  for (let i = 0; i < 2; i++) {
    let s = i ? 1 : -1,
      hot = i ? rev - back : back
    let x = 960 + 415 * s
    label(i ? 'Logistic regression' : 'GDA', x, 317, 69 + hot * 6, i ? green : Y, p * (1 - tail))
    label(i ? 'Discriminative' : 'Generative', x, 446, 52, W, E(t, 176.9, 179.5) * (1 - tail))
    swap(
      i ? 'switch' : 'reverse',
      i ? 'switch' : 'reverse',
      x,
      592,
      69,
      0,
      t,
      177 + i * 0.8,
      2,
      p * (1 - tail)
    )
    line(x - 212, 380, x + mix(-212, 212, hot), 380, i ? green : Y, 4, hot * (1 - tail))
  }
  const u = E(t, 200.4, 202.19),
    v = E(t, 211.43, 213.05)
  label('Naive Bayes', 960, 427 - 81 * u - 133 * E(t, 209.1, 211.49), 83, Y, tail * (1 - v))
  label('Spam filter', 960, 510 - 187 * E(t, 209.1, 211.49), 59, W, u * (1 - v))
}
function reverse(t) {
  // x and y exchange places on opposing arcs. The bar stays put.
  let swapQ = E(t, 221.59, 225.33) - E(t, 233.61, 237.53),
    shrink = E(t, 236.97, 241.28) - E(t, 260.67, 264.49)
  let condition = E(t, 238.8, 240.06) - E(t, 262, 263.6)
  let spread = E(t, 272.23, 276.38),
    s = 111 - 28 * shrink - 17 * spread,
    x = 960 - 425 * spread,
    y = 407 - 184 * shrink
  if (shrink < 0.001) swap('switch', 'reverse', x, y, s, swapQ, t, 211.74, 2.97, 1)
  else {
    for (let [k] of defs.switch) {
      let [u, v] = slot('switch:' + k, x, y, s),
        [f, g] = slot('param:' + k, x, y, s)
      tex('switch:' + k, mix(u, f, condition), mix(v, g, condition), s)
    }
    write(
      'param:p',
      ...slot('param:p', x, y, s),
      s,
      t,
      239.55,
      242.22,
      E(t, 239.72, 242.41) * (1 - E(t, 261.12, 262.15))
    )
  }
  let first = 1 - E(t, 231.7, 234.31)
  label('Discriminative', 960, 582, 54, sea, win(t, 218, 222.74, 1.45))
  label('Generative', 960, 582, 54, Y, E(t, 223.65, 226.27) * first)
  for (let j = 0; j < 2; j++) {
    let active = E(t, j ? 245.38 : 237.9, j ? 247.72 : 240.48) * shrink
    let px = 576 + 775 * j
    label(j ? 'Logistic regression' : 'Linear regression', px, 409, 55, W, active)
    label(
      j ? 'Bernoulli' : 'Gaussian',
      px,
      523,
      62,
      j ? Y : teal,
      active * E(t, j ? 246.51 : 241.22, j ? 248.3 : 243.66)
    )
    if (!j) {
      c.beginPath()
      for (let i = 0; i <= 92; i++) {
        let z = mix(-3.5, 3.5, (i / 92) * E(t, 242.03, 245))
        c.lineTo(px + z * 56, 706 - 106 * exp(-0.5 * z * z))
      }
      stroke(teal, 4, active)
    } else {
      for (let i of [-1, 1]) {
        let h = (82 + i * 27) * E(t, 246.28, 248.32)
        line(px + 65 * i, 706, px + 65 * i, 706 - h, Y, 10, active)
        disk(px + 65 * i, 706 - h, 10, Y, active)
      }
    }
  }
  label('Exponential family', 960, 804, 48, sea, win(t, 258.17, 263.12, 1.34))
  label('Discriminative', x, 553, 58, sea, win(t, 261.88, 284.56, 1.95))
  swap('joint', 'joint', 1385, 407, 96, 0, t, 273.63, 3.25, spread)
}
function star(x, y, r, col, angle = 0) {
  if (r < 0.1) return
  c.beginPath()
  for (let i = 0; i < 10; i++) {
    let a = (PI * i) / 5 - PI / 2 + angle,
      u = (i % 2 ? 0.435 : 1) * r
    c.lineTo(x + u * cos(a), y + u * sin(a))
  }
  c.closePath()
  stroke(K, 6)
  c.fillStyle = col
  c.fill()
  stroke(W, 1.7)
}
function blink(t, n) {
  let p = (t + n * 2) % 7.34
  return pulse(p, 0.06, 0.21)
}
function formula(t, x, y, s, a = 1, start = 435.51) {
  const q = E(t, start + 0.18, start + 2.23)
  let norm = E(t, start + 0.8, start + 3.4)
  scope(a, () => {
    write('pm', x - 4.06 * s, y, s, t, start, start + 1.1)
    write('eq', x - 1.776 * s, y, s, t, start + 0.73, start + 1.25)
    write('pxy', x + 0.503 * s, y - 0.7 * s, s, t, start + 0.94, start + 2.02)
    write('prior', x + 3.347 * s, y - 0.7 * s, s, t, start + 1.65, start + 2.53)
    line(x - 1.155 * s, y, x - 1.155 * s + 5.48 * s * q, y, W, 3, q)
    write('xP', x + 1.596 * s, y + 0.702 * s, s, t, start + 2.33, start + 3.27)
    write('marginal', x - 0.54 * s, y + 2.24 * s, s * 0.67, t, start + 3.15, start + 5.24, norm)
  })
}
function scatter(t) {
  let initial = 1 - E(t, 307.8, 315.5),
    change = E(t, 315.18, 320.84),
    right = E(t, 398.35, 404.47)
  let t1 = E(t, 315.4, 319.52),
    pull = E(t, 308.84, 313.46)
  let axes = E(t, 332.94, 335.58)
  let center = 960 - 306 * right,
    s = 1.02 - 0.207 * change,
    sy = 416
  let point = (x, y) => [center + s * (x - 452), sy + s * (y - 500)]
  let edge =
    E(t, 298.4, 303.86) * (1 - E(t, 308.15, 312.88)) + E(t, 358.52, 362.74) * (1 - E(t, 399.45, 404.6))
  let zoom = win(t, 379, 398.4, 4.2)
  let re = E(t, 441.2, 447.4)
  if (axes > 0.001) {
    let [a, b] = point(0, 954),
      [p, q] = point(905, 48)
    arrow(a, b, a, q, W, 3, axes)
    arrow(a, b, p, b, W, 3, axes)
    label('Weight (standardized)', center, b + 49, 40, teal, axes)
    c.save()
    c.translate(a - 64, sy)
    c.rotate(-PI / 2)
    label('Height (standardized)', 0, 0, 40, Y, axes)
    c.restore()
    for (let k = 0; k < 5; k++) {
      let [x, y] = point(90.5 + 181 * k, 139 + 181 * k)
      line(x, b - 5, x, b + 7, W, 2.8, axes)
      line(a - 7, y, a + 5, y, W, 2.8, axes)
    }
  }
  // Introduce the same points twice, first by class and then by the actual
  // coordinates of the full classroom scatterplot.
  for (let j = 0; j < 2; j++) {
    let tone = j ? ice : orange,
      coeff = j ? 1 : -1,
      mu = centers[j],
      animal = j ? elephant : cat
    let highlight = j ? pulse(t, 346.97, 4.42) : pulse(t, 343.81, 3.81)
    let show = E(t, j ? 285.83 : 284.19, j ? 290.3 : 288.74)
    const focus = j ? pulse(t, 373.21, 2.25) : pulse(t, 374.75, 2.58)
    let data = 1 - E(t, 307.2, 312) + t1
    // An early schematic temporarily pulls the two classes farther apart.
    for (let [i, [p, u]] of classes[j].entries()) {
      let v = E(show * 2.3 - i * 0.004, 0.1, 1.58)
      let [x, y] = point(p + 125 * coeff * initial, u - 40 * coeff * initial)
      let h = abs(u - (108 + 0.814 * p))
      let boost =
        1 + highlight * 0.75 + zoom * max(0, 1 - h / 95) + 0.86 * focus * cl((j ? p - 605 : 310 - p) / 187)
      let radius = (t < 441 ? 5.9 : 5.9 - 1.5 * re) * boost * v * data
      if (radius < 0.19) continue
      if (j) box(x - radius, y - radius, radius * 2, radius * 2, tone)
      else disk(x, y, radius, tone)
    }
    let [cx, cy] = point(...mu)
    if (initial > 0.001)
      write(j ? 'B' : 'A', 960 + coeff * 688, cy - 96 * coeff, 74, t, 292.11 + j, 293.2 + j, initial)
    let approach = win(t, 382, 389, 2.1)
    let x = mix(960 + 348 * coeff, 960 + 644 * coeff, change)
    let y = mix(430, j ? 270 : 584, change)
    let small = 1 - E(t, 396, 399.41)
    let trunk = pulse(t, 419.61, 4.64) * j
    let s0 = mix(1.51, 1.02, change) + 0.21 * highlight
    s0 += j ? -0.35 * pulse(t, 339.1, 3.9) : 0.44 * pulse(t, 337.4, 4.65)
    let talk = win(t, 413.91, 426.66, 2.8)
    if (approach > 0.001) x -= 58 * coeff * approach
    scope(pull * small, () => {
      animal(x, y, s0, blink(t, j), -coeff)
      label(j ? 'Elephants' : 'Cats', x, y + 159 * s0, 49, tone, E(t, 314.03 + j, 315.94 + j))
    })
    scope(talk, () => {
      let xx = 1458 + coeff * 173,
        yy = 485
      animal(xx, yy, 1.02 + 0.23 * trunk, blink(t, j), -coeff)
      if (trunk) arrow(xx + 126, yy + 178, xx + 68, yy + 114, Y, 4, trunk)
    })
    let early = E(t, 405.4 + j * 0.8, 411.4 + j * 0.5) * (1 - E(t, 433.8, 438.9))
    let active = (j ? E(t, 451.79, 456.15) : E(t, 462.69, 465.41)) + early
    let retrace = j
      ? pulse(t, 496.66, 2.48) + pulse(t, 505.67, 2.98) + pulse(t, 539.58, 2.15)
      : pulse(t, 493.2, 3.48) + pulse(t, 503.06, 2.83) + pulse(t, 537.28, 2.26)
    if (active > 0.001) {
      let sizes = [
        [65, 40],
        [99, 57],
        [131, 78],
        [164, 98],
        [209, 122]
      ]
      for (let k = 0; k < 5; k++) {
        let [rw, rh] = sizes[k],
          l = E(active, 0.083 * k, 0.58 + 0.098 * k)
        if (!l) continue
        c.beginPath()
        c.ellipse(cx, cy, rw * s, rh * s, -0.568, -PI / 2, 2 * PI * l - PI / 2)
        stroke(K, 5.2)
        stroke(j ? '#B2DBF6' : orange, 2.7 + retrace * 1.81)
      }
      let starIn = E(t, 464.46 + j * 0.41, 466.62 + j * 0.39)
      star(cx, cy, 20 * starIn, tone)
    }
  }
  let start = point(0, 108),
    finish = point(905, 845)
  let end = arc(start, finish, edge)
  if (edge > 0.001) {
    line(...start, ...end, K, 8, edge)
    line(...start, ...end, green, 4.8 + 3 * zoom, edge)
  }
  let showRight = right * (1 - E(t, 434.43, 437.88))
  swap('reverse', 'reverse', 1453, 272, 83, 0, t, 405.76, 3.15, showRight)
  write('prior', 1453, 542, 81, t, 426.76, 429.34, showRight)
  label('Prior', 1453, 659, 50, Y, showRight * E(t, 431.92, 433.73))
  formula(t, 1477, 392, 72, win(t, 435.33, 446.42, 1.88))
  let w = win(t, 445.62, 518.41, 2.85)
  let prob = E(t, 498.42, 502.31)
  for (let j of [0, 1]) {
    let s = E(t, j ? 452.02 : 462.61, j ? 454.53 : 464.83)
    let rise = j ? pulse(t, 504.86, 3.45) + pulse(t, 509.23, 6.68) : pulse(t, 502.52, 3.29)
    let cx = 1456,
      cy = 302 + 293 * (1 - j),
      y = cy - 67
    scope(s * w, () => {
      ;(j ? elephant : cat)(cx, y, 0.72 + 0.16 * rise, blink(t, j), -1)
      write(j ? 'el' : 'ca', cx, cy + 85, 59, t, j ? 453.07 : 463.31, j ? 455.51 : 465.32)
      line(cx - 170, cy + 135, cx - 170 + 340 * rise, cy + 135, j ? ice : orange, 4, rise)
    })
  }
  if (prob) {
    let [x, y] = point(480, 491)
    c.save()
    c.translate(x, y)
    c.rotate(PI / 4)
    c.scale(prob, prob)
    box(-19, -19, 38, 38, K)
    box(-14, -14, 28, 28, green)
    c.restore()
    let p = win(t, 499.44, 508.61, 1.73) + win(t, 540.63, 548.19, 1.85)
    arrow(x - 78, y - 82, x - 20, y - 22, green, 3.8, p)
    write('q', x - 89, y - 114, 60, t, 500.19, 501.51, p)
  }
  let q = E(t, 517.85, 521.12) * (1 - E(t, 532.42, 536.52))
  formula(t, 1480, 385, 72, q, 518.34)
  let plan = win(t, 533.54, 550.84, 1.86)
  for (let j of [0, 1]) {
    let active = E(t, j ? 539.3 : 537.19, j ? 540.72 : 538.82)
    let p = E(t, 541.41, 544.48)
    scope(active * plan, () => {
      let x = 1439 + (j ? 178 : -178),
        y = 383 - 110 * p
      ;(j ? elephant : cat)(x, y, 1, blink(t, j), j ? -1 : 1)
      let x0 = 1439,
        y0 = 576
      line(x, y + 138, mix(x, x0, p), mix(y + 138, y0, p), j ? ice : orange, 3.6, p)
    })
  }
  write('q', 1439, 653, 92, t, 542.51, 543.85, plan)
}
function draw(t) {
  if (t < 84.24)
    scope(1, () => {
      c.translate(0, -102 * E(t, 81.1, 83.16))
      intro(t)
    })
  if (t >= 82.95 && t < 175.43)
    scope(win(t, 82.95, 175.43, 0.89), () => {
      let z = E(t, 171.61, 173.74)
      c.translate(960, 446 + 53 * z)
      c.scale(1 - 0.1 * z, 1 - 0.1 * z)
      c.translate(-960, -446)
      terrain(t)
    })
  if (t >= 173 && t < 213.12)
    scope(1, () => {
      c.translate(0, -232 * (1 - E(t, 175.53, 176.91)))
      contrast(t)
    })
  if (t >= 211.7 && t < 288.5)
    scope(1 - E(t, 286.16, 287.15), () => {
      c.translate(0, -264 * E(t, 282.63, 285.03))
      reverse(t)
    })
  if (t >= 284 && t < 554.17) scope(1 - E(t, 547.75, 554.17), () => scatter(t))
  if (t > 549 && t < 568.66) legend(960, 429, 117, t, 552.1, 568.6)
  if (t >= 565.56) {
    scope(E(t, 565.9, 569.43), () => {
      const next = E(t, 578.7, 584.25)
      label('GDA', 960, 231, 71, Y, 1 - next)
      for (let i = 0; i < 2; i++) {
        let x = 960 + (i ? 1 : -1) * 220 * (1 - next)
        c.beginPath()
        for (let n = 0; n <= 120; n++) {
          let u = mix(-4.51, 4.51, (n / 120) * E(t, 567.19 + i, 570.72 + i))
          c.lineTo(x + u * 110, 657 - (255 + 103 * next) * exp(-u * u * 0.5))
        }
        stroke(i ? teal : orange, 5.5, i ? 1 : 1 - next)
      }
      line(231, 657, 1689, 657, W, 3)
    })
  }
}
module.exports = { init, draw }
