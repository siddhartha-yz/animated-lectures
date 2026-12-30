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
  arrow
} = require('../../core/stage.cjs')
const it = { italic: true },
  bold = { weight: 620 },
  red = '#FF6754'
const m = [
  ['sum', 'J(\\theta)=\\frac12\\sum_{i=1}^n\\left(h_\\theta(x^{(i)})-y^{(i)}\\right)^2', W],
  ['X', 'X=\\begin{pmatrix} (x^{(1)})^T\\\\(x^{(2)})^T\\\\ \\vdots \\\\(x^{(n)})^T\\end{pmatrix}', C],
  ['size', '\\in\\mathbb{R}^{n\\times(d+1)}', C],
  ['yv', 'y=\\begin{pmatrix} y^{(1)}\\\\y^{(2)}\\\\ \\vdots \\\\y^{(n)}\\end{pmatrix}\\in\\mathbb R^n', Y],
  ['pred', 'X\\theta=\\begin{pmatrix} h(x^{(1)})\\\\h(x^{(2)})\\\\ \\vdots \\\\h(x^{(n)})\\end{pmatrix}', C],
  ['J', 'J(\\theta)=', W],
  ['half', '\\frac12', Y],
  ['part1', '(X\\theta-y)^T', C],
  ['part2', '(X\\theta-y)', G],
  ['map', 'f:\\mathbb R^{n\\times d}\\to\\mathbb R', W],
  ['nabla', '\\nabla_A f(A)=', C],
  [
    'matrix',
    '\\begin{pmatrix}\\frac{\\partial f(A)}{\\partial a_{11}} & \\frac{\\partial f(A)}{\\partial a_{12}} & \\cdots & \\frac{\\partial f(A)}{\\partial a_{1d}}\\\\ \\frac{\\partial f(A)}{\\partial a_{21}} & \\frac{\\partial f(A)}{\\partial a_{22}} & \\cdots & \\frac{\\partial f(A)}{\\partial a_{2d}}\\\\ \\vdots & \\vdots & & \\vdots \\\\ \\frac{\\partial f(A)}{\\partial a_{n1}} & \\frac{\\partial f(A)}{\\partial a_{n2}} & \\cdots & \\frac{\\partial f(A)}{\\partial a_{nd}}\\end{pmatrix}',
    W
  ],
  ['zero', '\\nabla_\\theta J(\\theta)=0', Y],
  ['dJ', '\\nabla_\\theta J(\\theta)=', W],
  ['diff', '\\nabla_\\theta', C],
  ['first', '\\theta^TX^TX\\theta', C],
  ['second', '-\\theta^TX^Ty', P],
  ['third', '-y^TX\\theta', P],
  ['last', '+y^Ty', G],
  ['lp', '(', W],
  ['rp', ')', W],
  ['eq', '=', W],
  ['normal', 'X^TX', C],
  ['theta', '\\theta', Y],
  ['minus', '-', W],
  ['rhs', 'X^Ty', P],
  ['iszero', '=0', G],
  ['inv', '(X^TX)^{-1}', C],
  ['star', '\\theta^\\star', Y],
  ['null', '\\operatorname{null}(X^TX)', C],
  ['hessian', '\\nabla^2_\\theta J(\\theta)=\\nabla_\\theta\\left(X^TX\\theta-X^Ty\\right)=X^TX\\succeq0', G],
  ['linear', 'h_\\theta(x)=\\theta^T x', C]
]
async function init() {
  for (const [id, s, col] of m) await prep('h' + id, s, col)
  // The Write outline for each tall delimiter is joined in core/matrix.cjs.
}
function put(id, x, y, size, t, a, b, alpha = 1) {
  const key = 'h' + id
  write(key, x, y, size, t, a, b, alpha)
}
function span(ids, x, y, size, gap = 18) {
  const ss = ids.map(k => book.get('h' + k).w * size)
  let u = x - (ss.reduce((p, v) => p + v, 0) + (ids.length - 1) * gap) / 2
  return Object.fromEntries(
    ids.map((id, i) => {
      let x = u + ss[i] / 2
      u += ss[i] + gap
      return [id, [x, y, size]]
    })
  )
}
function row(ids, x, y, size, t, a, b, opacity = 1, gap = 18) {
  const o = span(ids, x, y, size, gap)
  for (let [i, id] of ids.entries()) {
    let d = (b - a) / (ids.length + 0.9)
    put(id, ...o[id], t, a + i * d, a + (i + 1.9) * d, opacity)
  }
  return o
}
function pencil(x, y, r, u, t, a, d, alpha = 1) {
  const p = E(t, a, a + d)
  c.beginPath()
  c.ellipse(x, y, r, u, -0.04, -0.3, Math.PI * 2 * p - 0.3)
  stroke(red, 4.6, alpha)
}
// Same slide as g. Keep the marks while the lecturer points to the
// loss and shifts to the matrix. Only its delimiters change TeX sizes.
function heldLoss(p) {
  const y = 155 - 5 * p
  if (p >= 1) return tex('hsum', 960, 150, 72)
  const q = 1 - p
  // Split only in the white space of hsum, then let the two brackets
  // grow about their inner edges. The residual stays centered throughout.
  const strip = (l, r, cx, dx, dy, sx = 1, sy = 1) => {
    c.save()
    c.translate(cx + dx, y + dy)
    c.scale(sx, sy)
    c.translate(-cx, -150)
    c.beginPath()
    c.rect(l, 30, r - l, 240)
    c.clip()
    tex('hsum', 960, 150, 72)
    c.restore()
  }
  strip(440, 906, 0, 10 * q, 0)
  strip(906, 950, 948, 0, -1.7 * q, 1 - 0.28 * q, 1 - q / 3)
  strip(950, 1365, 0, 0, 0)
  strip(1365, 1407, 1369, 0, -1.7 * q, 1 - 0.28 * q, 1 - q / 3)
  strip(1407, 1470, 0, -10 * q, 22 * q)
}
function first(t) {
  let q = E(t, 4334.4, 4336.8),
    p = E(t, 4350.2, 4352),
    r = E(t, 4365.5, 4367.7)
  heldLoss(E(t, 4286.65, 4288.62))
  const terms = 1 - E(t, 4286.68, 4287.78)
  label('rank', 723, 805, 47, C, terms)
  label('inverses', 1160, 805, 47, Y, terms)
  let ink = win(t, 4290.2, 4312.5, 0.6)
  line(381, 269, 381 + 1158 * E(t, 4290.3, 4292.4), 269, red, 5, ink)
  scope(1 - E(t, 4334.4, 4335.24), () => {
    // Split g's single X plate into X and its dimensions at the same ink positions.
    const u = E(t, 4287.32, 4290.22)
    tex('hX', 437 + 27 * u, 519 + 31 * u, 72 - 2 * u)
    tex('hsize', 878.5 + 34.5 * u, 504.5 + 47.5 * u, 72 - 2 * u)
    tex('hyv', 1416 + 16 * u, 519 + 35 * u, 72 + u)
    // The source circles X. Give the wider transposed rows rounded corners.
    const swept = E(t, 4293.72, 4295.27),
      bend = v => Math.sign(v) * Math.pow(Math.abs(v), 0.39)
    if (ink && swept) {
      c.beginPath()
      for (let i = 0; i <= 236; i++) {
        const a = (2 * Math.PI * swept * i) / 236 - 0.3,
          u = bend(Math.cos(a)),
          v = bend(Math.sin(a))
        c.lineTo(468 + 258 * u + 5 * v, 549 + 258 * v - 5 * u)
      }
      stroke(red, 4.6, ink)
    }
    for (const [i, a] of [4295.2, 4296.3, 4305.68].entries()) {
      const y = [426, 534, 778][i]
      line(452, y, 452 + 200 * E(t, a, a + 0.5), y, red, 4, ink)
    }
    label('Design matrix', 643, 831, 48, C, E(t, 4312, 4314.8), it)
  })
  scope(q, () => {
    let k = E(t, 4347, 4351)
    put('pred', 468, 579, 69, t, 4334.8, 4338.4, 1 - E(t, 4347, 4348.63))
    let x = 1269 - 309 * k,
      y = 570 + 31 * k
    row(['J', 'half', 'part1', 'part2'], x, y, 68 + 11 * k, t, 4338.23, 4343.76)
    label('Inner product', 960, 793, 56, Y, p, it)
    pencil(960, 152, 591, 126, t, 4367, 1.2, r)
    pencil(960, 594, 575, 122, t, 4369.3, 1.34, r)
  })
}
function derive(t) {
  let q = E(t, 4403.9, 4407.6)
  put('map', 960 - 403 * q, 104, 72 - 20 * q, t, 4377.4, 4381.6, 1 - E(t, 4444.09, 4444.68))
  row(['nabla', 'matrix'], 960 - 403 * q, 442 - 72 * q, 77 - 26 * q, t, 4382.87, 4394.57)
  put('zero', 960 - 403 * q, 723, 79 - 12 * q, t, 4410.44, 4413.23)
  scope(E(t, 4414, 4416.85), () => {
    const x = 1427,
      y = 630
    c.beginPath()
    for (let u = -337; u <= 337; u += 2) c.lineTo(x + u, y - (u * u) / 313)
    stroke(grad(x - 320, y - 353, x + 320, y - 353, B, G), 7)
    let u = 238 * (1 - E(t, 4421.84, 4424.98)),
      v = (-u * u) / 313,
      dy = (-u * 2) / 313
    line(x + u - 105, y + v - 105 * dy, x + u + 105, y + v + 105 * dy, Y, 6, E(t, 4419, 4421))
    disk(x + u, y + v, 16, P)
  })
}
function morph(p, q, f) {
  return p.map((x, i) => mix(x, q[i], f))
}
function solve(t) {
  const top = ['dJ', 'diff', 'half', 'part1', 'part2']
  const f = E(t, 4496.48, 4498.94),
    z = E(t, 4499.67, 4504.98)
  const r = E(t, 4507.21, 4511.1)
  scope(1 - E(t, 4507.21, 4508.71), () => {
    row(top, 960, 132, 70, t, 4444.4, 4449)
    let terms = ['J', 'half', 'lp', 'first', 'second', 'third', 'last', 'rp']
    const eq = row(terms, 960, 380, 61, t, 4448.4, 4457.24, 1 - f, 10)
    for (let [id, a, b] of [
      ['first', 4465, 4478.8],
      ['last', 4479, 4484.7],
      ['second', 4484.5, 4491.7],
      ['third', 4485.7, 4491.7]
    ]) {
      const [x, y, s] = eq[id],
        w = book.get('h' + id).w * s
      line(
        x - w * 0.5,
        y + 66,
        x + w * (E(t, a, a + 1.2) - 0.5),
        y + 66,
        id === 'last' ? red : Y,
        6,
        win(t, a, b, 0.55)
      )
      if (id === 'last')
        line(
          x - w * 0.59,
          y + 44,
          x + w * (E(t, 4482.71, 4483.7) - 0.5),
          y - 47,
          red,
          5,
          win(t, 4482.5, 4485, 0.5)
        )
    }
    const orig = span(['dJ', 'normal', 'theta', 'minus', 'rhs', 'iszero'], 960, 643, 76)
    const moved = span(['normal', 'theta', 'eq', 'rhs'], 960, 458, 90)
    // Keep the full zero condition through “is equal to zero”. Carry the
    // subtraction sign in the gap until the new equality takes its place.
    const carry = E(t, 4497.56, 4498.94)
    for (let [i, id] of ['dJ', 'normal', 'theta', 'minus', 'rhs', 'iszero'].entries()) {
      let a = [4456.65, 4457.8, 4458.41, 4458.87, 4459.11, 4492.57][i]
      const target = id === 'minus' ? moved.eq : moved[id]
      put(
        id,
        ...(target ? morph(orig[id], target, carry) : orig[id]),
        t,
        a,
        a + 1.25,
        moved[id] ? 1 : id === 'minus' ? 1 - E(carry, 0.15, 0.62) : 1 - E(carry, 0, 0.2)
      )
    }
    put('eq', ...moved.eq, t, 4498.23, 4499)
    const mx = orig.rhs[0]
    pencil(mx, 643, 86, 80, t, 4486.42, 0.9, win(t, 4486, 4492.3, 0.68))
  })
  const result = span(['theta', 'eq', 'inv', 'rhs'], 960, 725 - 575 * r, 83 + 10 * r)
  if (t < 4635.6) {
    const singular = win(t, 4556, 4597, 1.16)
    const from = span(['normal', 'theta', 'eq', 'rhs'], 960, 458, 90)
    for (let id of ['theta', 'eq', 'inv', 'rhs']) {
      let pose = morph(from[id === 'inv' ? 'normal' : id], result[id], z)
      if (id === 'inv') pose = result[id]
      else if (id === 'theta') pose[1] += 46 * Math.sin(z * Math.PI)
      if (id === 'inv') put('inv', ...pose, t, 4503.3, 4505.02, 1 - singular)
      else
        tex(
          'h' + id,
          ...pose,
          (id === 'eq' ? E(t, 4504.16, 4505.14) : E(t, 4501.96, 4502.87)) * (1 - singular)
        )
    }
  }
  row(['normal', 'theta', 'eq', 'rhs'], 960, 150, 89, t, 4556, 4558.6, win(t, 4556.93, 4596.07, 1.27))
  scope(r, () => {
    label(
      'Least squares',
      960,
      352 + 302 * (1 - r),
      64,
      Y,
      E(t, 4509.24, 4510.23) * (1 - E(t, 4514, 4518)),
      it
    )
    const v = E(t, 4521.3, 4524.4),
      h = E(t, 4558.7, 4561.4),
      d = E(t, 4594.67, 4597.22)
    const x = result.inv[0]
    pencil(x + 3, 147, 194, 111, t, 4515.1, 1.78, win(t, 4514.7, 4550.8, 1))
    scope(1 - h, () => {
      put('normal', 782, 442, 84, t, 4519.26, 4522.16)
      label('invertible?', 1228, 442, 61, C, v, it)
      const k = E(t, 4534.7, 4539.62)
      scope(win(t, 4526.6, 4546, 1.25), () => {
        for (let i = 0; i < 4; i++)
          for (let j = 0; j < 14; j++) {
            let a = i * 42 - 63,
              b = j * 39 - 253
            let ang = (k * Math.PI) / 2
            box(
              940 + b * Math.cos(ang) - a * Math.sin(ang),
              665 + (a * Math.cos(ang) + b * Math.sin(ang)) * (1 - 0.47 * k),
              29,
              16,
              C,
              1,
              2
            )
          }
      })
    })
    scope(h * (1 - d), () => {
      put('null', 960, 392, 78, t, 4560.6, 4563.6)
      let g = E(t, 4566, 4571)
      line(960 - 508 * g, 667 + 129 * g, 960 + 508 * g, 667 - 129 * g, G, 6)
      disk(960, 667, 14, Y)
      put('star', 956, 746, 69, t, 4573, 4575)
      disk(960 + 410 * g, 667 - 104 * g, 13, P, g)
    })
    scope(d, () => {
      put('hessian', 960, 461, 68, t, 4595.7, 4602.1)
      label('Positive semidefinite', 960, 669, 59, G, E(t, 4600, 4603.4), it)
    })
  })
}
function recap(t) {
  const p = E(t, 4668.73, 4672.81)
  scope(1 - p, () => {
    if (t >= 4637) row(['theta', 'eq', 'inv', 'rhs'], 960, 157, 83, t, 4634, 4637)
    put('linear', 960, 502, 79, t, 4652.5, 4655)
    label('Stochastic gradient descent', 960, 738, 62, Y, E(t, 4660, 4663), it)
  })
  scope(p, () => {
    label('Classification', 960, 409 + 29 * p, 76, W, 1 - E(t, 4674, 4676), it)
    label('cat', 608, 395, 81, Y, E(t, 4675, 4676), it)
    label('dog', 1312, 395, 81, C, E(t, 4676, 4677), it)
    label('Next word', 960, 610, 58, G, E(t, 4678, 4680), it)
  })
}
function draw(t) {
  if (t >= 4635.6 && t < 4637) {
    const p = E(t, 4635.6, 4637)
    row(['theta', 'eq', 'inv', 'rhs'], 960, 150 + 7 * p, 93 - 10 * p, t, 4630, 4633)
  }
  for (let [a, b, fn] of [
    [4285.5, 4377.6, first],
    [4376.55, 4445.3, derive],
    [4444.32, 4636.49, solve],
    [4635.6, 4692, recap]
  ])
    if (a <= t && t < b) scope(win(t, a, b, 0.96), () => fn(t))
}
module.exports = { init, draw }
