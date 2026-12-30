'use strict'
// L06 Spring 2026, time in seconds of the original recording.
// Regularization, 2552.867 to 2984.150.
const {
  T,
  c,
  W,
  Y,
  C,
  B,
  G,
  L,
  P,
  K,
  mix,
  E,
  win,
  pulse,
  prep,
  slot,
  book,
  tex,
  scope,
  stroke,
  disk,
  line,
  curve,
  tip,
  ring,
  brace,
  write,
  label,
  box,
  arrow
} = require('../../core/stage.cjs')
const { PI, cos, sin, exp, min, max, abs } = Math
const V = '#FF685F',
  light = '#ABBDCA',
  amber = '#FFAE41'
const token = k => 'f6' + k
function glyph(k, x, y, s, t, a, d = 1, alpha = 1) {
  write(token(k), x, y, s, t, a, a + d, alpha)
}
function Eq(id, t, X, Y0, z, a = 1, start = 0, step = 0.26, duration = 0.93, draw = null) {
  const pos = {}
  for (const [j, [part]] of specs[id].entries()) {
    const key = token(id + ':' + part),
      m = book.get(key)
    const [u, v] = slot(key, X, Y0, z)
    pos[part] = { x: u, y: v, w: m.w * z, h: m.h * z, key, size: z }
    const s = start + j * step
    if (!draw || draw(part, pos[part]) !== false) write(key, u, v, z, t, s, s + duration, a)
  }
  return pos
}
function span(...terms) {
  let left = min(...terms.map(o => o.x - o.w * 0.5)),
    right = max(...terms.map(o => o.x + o.w * 0.5))
  let up = min(...terms.map(o => o.y - o.h * 0.5)),
    low = max(...terms.map(o => o.y + o.h * 0.5))
  return { x: (left + right) / 2, y: (up + low) / 2, w: right - left, h: low - up }
}
function scribble(o, t, a, b, d = 0.66, color = V, ex = 21, ey = 17) {
  const q = E(t, a, a + d),
    r = 1 - E(t, b - 0.37, b)
  if (!q || !r) return
  c.beginPath()
  c.ellipse(o.x, o.y, o.w * 0.54 + ex, o.h * 0.55 + ey, -0.036, -1.19, -1.19 + 6.47 * q)
  stroke(color, 4.9, r)
}
// Trace in the inter-atom gaps. Give the shoulders room for indices and fractions.
function loop(o, t, a, b, d = 0.66, dx = 7, dy = 19, radius = 34, tilt = -0.02) {
  const p = E(t, a, a + d),
    fade = 1 - E(t, b - 0.37, b)
  if (!p || !fade) return
  const w = o.w + 2 * dx,
    h = o.h + 2 * dy,
    r = min(w / 2, h / 2, radius)
  const len = 2 * (w + h - 4 * r) + 2 * PI * r
  scope(fade, () => {
    c.translate(o.x, o.y)
    c.rotate(tilt)
    if (p < 1) c.setLineDash([p * len, len + 60])
    c.beginPath()
    c.roundRect(-w / 2, -h / 2, w, h, r)
    stroke(V, 4.25)
  })
}
function under(o, t, a, b, color = V, d = 0.58) {
  const x = o.x,
    y = o.y + o.h / 2 + 13,
    w = o.w + 18
  curve(
    [
      [x - w / 2, y],
      [x - 0.25 * w, y + 5],
      [x + 0.21 * w, y - 4],
      [x + w / 2, y]
    ],
    color,
    5,
    win(t, a, b, 0.31),
    E(t, a, a + d)
  )
}
function track(q, t, a, b, d, col, width = 4) {
  const show = win(t, a, b, 0.56),
    s = E(t, a, a + d)
  curve(q, col, width, show, s)
  if (s > 0.08) tip(q, col, 16, show, s)
}
function dashed(x, y, u, v, col, a, w = 2.75) {
  scope(a, () => {
    c.setLineDash([11, 12])
    line(x, y, u, v, col, w)
  })
}
function trace(curveAt, count, p, col, w, a = 1) {
  if (!p || a < 0.001) return
  c.beginPath()
  for (let i = 0; i <= count; i++) c.lineTo(...curveAt((p * i) / count))
  stroke(col, w, a)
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
function outline(o, t, a, b, d = 0.83, col = V, pad = 17, vpad = 19) {
  const p = E(t, a, a + d),
    fade = 1 - E(t, b - 0.4, b)
  if (!p || !fade) return
  const w = o.w + 2 * pad,
    h = o.h + 2 * vpad,
    corner = min(25, w / 4, h / 4)
  const len = 2 * (w + h - 4 * corner) + 2 * PI * corner
  scope(fade, () => {
    if (p < 1) c.setLineDash([p * len, len + 50])
    c.beginPath()
    c.roundRect(o.x - w / 2, o.y - h / 2, w, h, corner)
    stroke(col, 4.2)
  })
}
const specs = {
  project0: [
    ['X', 'X(', C],
    ['t', '\\theta_0', G],
    ['plus', '+', W],
    ['v', 'v', P],
    ['r', ')', C]
  ],
  residual: [
    ['l', '(', W],
    ['t', '\\theta^\\top', Y],
    ['x', 'x^{(i)}', G],
    ['m', '-', W],
    ['y', 'y^{(i)}', G],
    ['r', ')^2', W]
  ],
  project: [
    ['X', 'X(', C],
    ['t', '\\theta', Y],
    ['plus', '+', W],
    ['v', 'v', P],
    ['r', ')', C]
  ]
}
const atoms = {
  eq: ['=', W],
  plus: ['+', W],
  minus: ['-', W],
  to: ['\\longrightarrow', W],
  arg: ['\\underset{\\theta\\in\\mathbb R^d}{\\arg\\min}', W],
  half: ['\\frac12', W],
  sum: ['\\sum_{i=1}^n', W],
  rho: ['\\rho', P],
  rp: ['\\rho>0', P],
  rge: ['\\rho\\geq 0', P],
  coeff: ['\\frac{\\rho}{2}', P],
  norm: ['\\Vert\\theta\\Vert_2^2', Y],
  mag: ['\\Vert\\theta\\Vert_2', Y],
  theta: ['\\theta', Y],
  ti: ['\\theta_i', Y],
  ptheta: ['p(\\theta)', C],
  zero: ['0', W],
  inf: ['\\infty', W],
  squared: ['\\sum_i\\theta_i^2', Y],
  l2: ['L_2', Y],
  noise: ['\\mathrm{Noise}', L],
  variance: ['\\mathrm{Variance}', C],
  bias: ['\\mathrm{Bias}^2', Y],
  test: ['\\mathrm{Test\\ error}', W],
  X: ['X', C],
  Xdim: ['X\\in\\mathbb R^{n\\times d}', C],
  low: ['n<d', G],
  n: ['n', G],
  d: ['d', C],
  rank: ['\\operatorname{rank}(X^\\top X)<d', W],
  null: ['\\operatorname{Null}(X)', P],
  v: ['v', P],
  inside: ['\\in', W],
  proj0: ['X\\theta_0', C],
  proj: ['X\\theta', C],
  xv: ['Xv', P],
  short: ['\\theta_0', G],
  orth: ['\\perp', W],
  vn: ['\\Vert v\\Vert_2^2', P],
  tn: ['\\Vert\\theta_0\\Vert_2^2', G],
  cross: ['2\\theta_0^\\top v', C],
  neq: ['\\neq', W],
  ax1: ['\\theta_1', Y],
  ax2: ['\\theta_2', Y]
}
async function init() {
  for (const [id, parts] of Object.entries(specs))
    await prep(
      token(id),
      parts.map(([k, latex]) => '\\class{' + k + '}{' + latex + '}').join(''),
      Object.fromEntries(parts.map(([k, _, color]) => [k, color]))
    )
  for (const [k, [s, col]] of Object.entries(atoms)) await prep(token(k), s, col)
}
// Compose short pre-typeset fragments. Distinct copies retain independent trajectories.
function get(k, x, y, s) {
  const m = book.get(token(k))
  if (m) return { x, y, w: m.w * s, h: m.h * s, key: k, size: s }
  const q = Object.values(Eq(k, 0, x, y, s, 0, 0, 0.1, 0.1, () => false))
  return { ...span(...q), x, y, key: k, size: s }
}
function ink(o, t, a = 0, d = 1, opacity = 1) {
  if (specs[o.key])
    return Eq(o.key, t, o.x, o.y, o.size, opacity, a, (d * 0.52) / specs[o.key].length, d * 0.55)
  glyph(o.key, o.x, o.y, o.size, t, a, d, opacity)
}
function layout(x, y, s, seq, gap = 0.18) {
  const q = seq.split(' ').map(k => get(k, 0, y, s))
  const width = q.reduce((p, v) => p + v.w + s * gap, 0) - s * gap
  let pos = x - width / 2
  for (let o of q) {
    o.x = pos + o.w / 2
    pos += o.w + s * gap
  }
  return q
}
function row(t, x, y, s, seq, start = 0, dt = 0.46, d = 1.03, a = 1, gap = 0.18) {
  const q = layout(x, y, s, seq, gap)
  q.forEach((o, i) => ink(o, t, start + dt * i, d, a))
  return q
}
function move(a, b, p, h = 0) {
  return get(a.key, mix(a.x, b.x, p), mix(a.y, b.y, p) + 4 * h * p * (1 - p), mix(a.size, b.size, p))
}
// A qualitative decomposition. Heights have no numerical scale or sample count.
function bias(t) {
  const compare = E(t, 2560.08, 2564.7) * (1 - E(t, 2574.52, 2576.91)) + E(t, 2608.2, 2613.2)
  const balance = E(t, 2567.7, 2573.12) - E(t, 2576.4, 2580) + E(t, 2615.23, 2620.76)
  const bayes = win(t, 2576.28, 2609.1, 2.31)
  // Keep the identity above both figures while the bars and the prior trade places.
  const y = 418 - 181 * E(t, 2560.08, 2564.7) - 48 * bayes
  const terms = row(t, 960, y, 72, 'test eq bias plus variance plus noise', 2552.22, 0.55, 1.28, 1, 0.26)
  under(terms[4], t, 2555.03, 2559.24, C)
  under(terms[2], t, 2562.17, 2565.67, Y)
  under(terms[4], t, 2617, 2621.5, C)
  under(terms[2], t, 2619.21, 2621.5, Y)
  scope(compare, () => {
    const b = 804,
      x = 418
    for (let j = 0; j < 2; j++) {
      const left = x + 733 * j,
        w = 326,
        p = j ? balance : 0
      const h = [95, 82 + 46 * p, 240 - 164 * p]
      let base = b
      for (let i = 0; i < 3; i++) {
        const high = h[i]
        box(left, base - high, w, high - 4, [L, Y, C][i])
        glyph(
          ['noise', 'bias', 'variance'][i],
          left + (j ? w + 169 : -169),
          base - high / 2 - 2,
          48,
          t,
          2560.72 + i * 0.36,
          0.83
        )
        base -= high
      }
      line(left - 23, b + 2, left + w + 23, b + 2, W, 3)
      if (j) {
        dashed(x + w, b - 417, left + w + 72, b - 417, light, 0.94)
        if (p > 0.17) arrow(left + w + 24, b - 410, left + w + 24, base, G, 5, p, 15)
      }
    }
  })
  // A flat-line prior was the only example spoken aloud. Re-use the line,
  // now in parameter space, to show a family of possible shallow slopes.
  scope(bayes, () => {
    const k = E(t, 2585.93, 2590.51)
    const a = E(t, 2583.54, 2585.78)

    let center = 960 - 443 * a
    glyph('ptheta', center, 344, 69, t, 2576.94, 1.15)
    line(center - 327, 726, center + 327, 726, light, 3)
    const value = p => {
      let r = p * 2 - 1
      return [center + 315 * r, 726 - (198 + 119 * k) * exp(-(4 + 9 * k) * r * r)]
    }
    trace(value, 165, E(t, 2577.3, 2580.5), C, 5)
    glyph('ti', center + 344, 763, 52, t, 2592.5, 0.88)
    scope(a, () => {
      arrow(1045, 590, 1758, 590, light, 3.2)
      arrow(1401, 820, 1401, 310, light, 3.2)
      const slope = 0.75 - 0.61 * k
      for (let i = -3; i <= 3; i++) {
        let b = (i / 3) * slope
        if (i === 0) continue
        const z = i === 3 ? 1 : E(t, 2587.78 + abs(i) * 0.24, 2590.3 + abs(i) * 0.24)
        line(
          1085,
          590 + 316 * b,
          1717,
          590 - 316 * b,
          i === 3 ? Y : C,
          i === 3 ? 6 : 3.2,
          z * (i === 3 ? 1 : 0.89)
        )
      }
      const r = (1 - E(t, 2592.98, 2596)) * 190 + 46
      const cl = win(t, 2591.5, 2599.68)
      for (let j of [-1, 1]) disk(center + r * j, 726, 10, Y, cl)
    })
  })
}
// The points and curve in the coefficient demonstration are marks for a
// general vector, without values. There is deliberately no fitted toy dataset.
function weights(t) {
  let sub = win(t, 2682.39, 2689.3, 1.44),
    near = win(t, 2686.82, 2690.3, 0.94)
  const fall = E(t, 2689.5, 2692.4)
  const first = E(t, 2656.9, 2661.35) - E(t, 2664.52, 2668.97)
  const x = 585,
    y = 598
  line(x - 325, y, x + 325, y, light, 3)
  glyph('ti', x + 373, y, 58, t, 2649.53, 1.04)
  let vec = []
  for (let i = 0; i < 15; i++) {
    let u = x - 294 + 42 * i
    const factor =
      ([1, 6, 10].includes(i) ? 1 : 1 - sub + 0.08 * near) * (1 + 0.82 * first) * (1 - 0.41 * fall)
    const v = (87 * sin(1.9 * i) + 63 * cos(0.8 * i)) * factor * E(t, 2646.2 + 0.11 * i, 2647.1 + 0.11 * i)
    let z = y - v
    line(u, y, u, z, Y, 6.3)
    disk(u, z, 8.5, Y)
    vec.push(v)
  }
  glyph('norm', 1275, 575, 84, t, 2647.34, 0.99)
  glyph('eq', 1440, 575, 67, t, 2648.2, 0.57)
  glyph('squared', 1601, 575, 70, t, 2648.56, 1.18)
  const length = vec.reduce((a, b) => a + b * b, 0) / 835
  line(1159, 690, 1159 + length, 690, P, 12, E(t, 2648.7, 2650.6))
  if (t > 2686.82 && t < 2687.76) {
    const { textFont } = require('../../core/stage.cjs')
    c.save()
    c.font = textFont(51)
    const w = c.measureText('nearly sparse').width,
      a = c.measureText('sparse').width
    c.restore()
    label('sparse', 572 + (w - a) * 0.5 * E(near, 0, 0.7), 806, 51, C, 1)
    label('nearly', 572 - w * 0.5, 806, 51, C, E(near, 0.55, 1), { align: 'left' })
  } else {
    label('sparse', 572, 806, 51, C, sub * (1 - near))
    label('nearly sparse', 572, 806, 51, C, near)
  }
}
function nodes(t) {
  const pos = (j, i) => [385 + j * 233, 588 + (i - (j === 1 ? 2 : 1)) * 88]
  const drop = win(t, 2714.72, 2734.35, 1.6)
  const active = (j, i) => (j === 1 && [1, 3].includes(i) ? 1 - drop : 1)
  const scale = E(t, 2717.4, 2725.57)
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 3; i++)
      for (let k = 0; k < 5; k++) {
        const w = (4 + 2 * cos(k * 1.88 + i)) * mix(1, 0.45, scale)
        line(...pos(2 * j, i), ...pos(1, k), C, w, active(1, k) * 0.79)
      }
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < (j === 1 ? 5 : 3); i++) {
      let [x, y] = pos(j, i),
        a = active(j, i)
      disk(x, y, 21, K)
      ring(x, y, 18, W, 4, a)
      disk(x, y, 10, j === 1 ? Y : G, a)
      if (a < 1) for (let b of [-1, 1]) line(x - 13, y + 13 * b, x + 13, y - 13 * b, V, 5, 1 - a)
    }
  label('dropout', 1345, 484, 60, W, drop)
  label('weight decay', 1345, 605, 60, Y, E(t, 2716.97, 2718.62))
  glyph('l2', 1345, 746, 72, t, 2721.18, 1)
}
function ridge(t) {
  let a = E(t, 2639.64, 2642.36)
  let rise = E(t, 2643.63, 2647.46)
  let compact = E(t, 2851.6, 2855.5)
  const y = 426 - 229 * rise + 213 * compact,
    z = 77 - 8 * rise + 7 * compact
  const from = layout(960, y, z, 'arg half sum residual', 0.17)
  const to = layout(960, y, z, 'arg half sum residual plus coeff norm', 0.17)
  const positions = to.map((o, i) => (i < 4 ? move(from[i], o, a) : o))
  // Carry the new terms behind the residual while the first row is still moving left.
  for (let i = 4; i < 7; i++) positions[i].x += positions[3].x - to[3].x
  const [arg, half, sum, res, plus, coeff, norm] = positions
  positions.forEach((o, i) =>
    ink(o, t, [2622.2, 2623.25, 2623.84, 2624.71, 2641.18, 2641.67, 2642.1][i], i === 3 ? 2.69 : 1)
  )
  const loss = span(half, sum, res),
    pen = span(coeff, norm)
  const cond = get('rge', pen.x, y + 145, 53)
  ink(cond, t, 2643.61, 1.72, 1 - compact)
  loop(loss, t, 2640.47, 2651.5, 0.7, 6.5, 37, 60, -0.018)
  loop(pen, t, 2642.36, 2651.5, 0.6, 7, 25, 41)
  under(cond, t, 2644.26, 2651.5)
  track(
    [
      [pen.x + 139, y + 161],
      [pen.x + 176, y + 114],
      [pen.x + 191, y + 76],
      [pen.x + 146, y + 51]
    ],
    t,
    2643.08,
    2651.5,
    0.71,
    V
  )
  loop(pen, t, 2657.02, 2665, 0.51, 7, 25, 41)
  loop(loss, t, 2660.72, 2665, 0.55, 6.5, 34, 58, -0.018)
  loop(pen, t, 2677.5, 2681.94, 0.56, 7, 25, 41)
  scope(win(t, 2646.12, 2707.57, 1.7), () => weights(t))
  scope(win(t, 2706.83, 2736.8, 1.5), () => nodes(t))
  scope(win(t, 2736.4, 2748.53, 0.89), () => {
    let left = span(half, sum, res)
    for (let [o, w] of [
      [left, C],
      [pen, P]
    ]) {
      let center = o.x,
        b = 446
      const x = o.x - o.w / 2,
        h = o.w
      line(x, b, x + h, b, w, 4)
      line(x, b - 24, x, b, w, 4)
      line(x + h, b - 24, x + h, b, w, 4)
      label(o === pen ? 'penalty' : 'least squares', center, b + 69, 53, w)
    }
    under(sum, t, 2738.7, 2743.05, C)
    under(norm, t, 2741.95, 2746.8, P)
  })
  loop(pen, t, 2769.12, 2777.67, 0.44, 6, 20, 36)
  loop({ ...pen, x: pen.x + 3 }, t, 2769.41, 2777.67, 0.45, 11, 27, 44, 0.022)
  loop({ ...pen, x: pen.x + 6 }, t, 2772.26, 2777.67, 0.46, 15, 34, 53, -0.04)
  under(res, t, 2773.46, 2777.67, V, 0.33)
  under(res, t, 2787.36, 2791.5, V, 0.38)
  loop(norm, t, 2799.53, 2801.67, 0.66, 6, 21, 29)
  scope(win(t, 2748.2, 2817.01, 0.97), () => shrink(t))
  scope(win(t, 2816.74, 2853.39, 1.53), () => holdout(t))
}
function shrink(t) {
  // Diagram of the shrinkage factor λ/(λ+ρ) on a single eigendirection.
  // q = ρ/(λ+ρ). The geometric limit at the right is approached smoothly.
  const q =
    0.42 * E(t, 2749, 2753.27) -
    0.42 * E(t, 2756.8, 2759.45) +
    E(t, 2761.18, 2772.13) -
    0.57 * E(t, 2776.2, 2784.9) -
    0.43 * E(t, 2791.5, 2793.44) +
    E(t, 2795.69, 2800.49) -
    0.53 * E(t, 2804.47, 2809.34)
  const x = 536,
    y = 664
  arrow(x - 298, y, x + 354, y, light, 3)
  arrow(x, y + 144, x, y - 305, light, 3)
  const X = x + 274 * (1 - q),
    Y0 = y - 214 * (1 - q)

  // Anchor the dashed extension at its fixed end, leaving the moving label clear.
  if (274 * q > 85) dashed(x + 274, y - 214, X + 85, Y0 - (85 * 214) / 274, Y, 0.79)
  if (q < 0.96) arrow(x, y, X, Y0, Y, 6.2, 1, 18)
  disk(X, Y0, 10, Y)
  glyph('theta', X + 42, Y0 - 37, 65, t, 2748.96, 0.66)
  scribble(get('theta', X + 42, Y0 - 37, 65), t, 2750.58, 2754.67, 0.37, V, 11, 9)
  const x0 = 1088,
    width = 568,
    bar = 526
  line(x0, bar, x0 + width, bar, W, 3)
  line(x0, bar, x0 + width * q, bar, P, 6)
  disk(x0 + width * q, bar, 12, P)
  glyph('rho', x0 + width * q, bar - 56, 61, t, 2749.77, 0.82)
  glyph('zero', x0, bar + 50, 49, t, 2750, 0.78)
  glyph('inf', x0 + width, bar + 50, 54, t, 2751, 0.92)
  let z = win(t, 2756.7, 2761.42) + win(t, 2791.2, 2795.63)
  let k = win(t, 2761.55, 2776.6) + win(t, 2795.76, 2804.72)
  let high = layout(1370, 732, 59, 'rho to inf theta to zero', 0.27)
  high.forEach((o, i) => {
    o.x += i < 3 ? -34 : 34
    ink(o, t, 2761.36 + i * 0.58, 1, k)
  })
  scope(z, () => {
    let low = row(t, 1254, 732, 60, 'rho eq zero', 2756.81, 0.33, 0.73)
    label('OLS', 1506, 732, 59, W)
    under(low[2], t, 2792, 2795.72)
    under({ x: 1506, y: 732, w: 126, h: 46 }, t, 2759.61, 2761.84)
  })
  under(span(...high.slice(0, 3)), t, 2761.67, 2765.67)
  under(span(...high.slice(3)), t, 2796.83, 2801.67)
  label('hyperparameter', 1374, 725, 53, W, win(t, 2811.79, 2816.5, 0.84))
}
function holdout(t) {
  const x = 533,
    y = 496
  const q = E(t, 2837.14, 2843.89),
    k = E(t, 2827.52, 2834.75)
  // The moving split denotes held-out subsets, not additional training.
  for (let j = 0; j < 5; j++) {
    const switched =
      E(t, 2840.61 + j * 1.32, 2840.9 + j * 1.32) - E(t, 2841.65 + j * 1.32, 2841.93 + j * 1.32)
    const color = j === 4 ? 1 - q : 0,
      a = max(switched, color)
    for (let i = 0; i < 24; i++) {
      const u = x + (j - 2) * 120 + (i % 4) * 23,
        v = y + Math.floor(i / 4) * 23 + 41 * a
      disk(u, v, 8, C)
      disk(u, v, 9, G, a)
    }
  }
  label('Train', 461, 411, 52, C, 1 - q)
  label('Dev', 806, 698, 52, G, 1 - q)
  label('cross-validation', 553, 762, 52, W, E(t, 2842.87, 2844.64))
  const start = E(t, 2820.9, 2823.61)
  scope(start, () => {
    for (let j = 0; j < 5; j++) {
      let y = 403 + 67 * j
      glyph('rho', 1129, y, 43, t, 2821.1 + 0.24 * j, 0.68)
      const px = 1202 + 71 * j
      line(1202, y, 1554, y, light, 2)
      disk(px, y, 9, P)
      const progress = E(t, 2823.31 + j * 0.55, 2824.68 + j * 0.55)
      const budget = 1 - k * (j === 2 ? 0 : j % 2 ? 0.48 : 0.78)
      line(1578, y, 1578 + 193 * progress * budget, y, G, 9)
    }
    label('Hyperband', 1431, 762, 52, W, E(t, 2845.2, 2846.51))
  })
}
// The null direction and the row-space component lie in one orthogonal slice.
// The cyan line is an affine family of equal predictions. The green vector is
// its closest point to the origin. Shrinking that component changes the fit.
function family(t) {
  const gather = E(t, 2874.77, 2878.15),
    open = E(t, 2900.02, 2905.12)
  const l = E(t, 2863.61, 2867.61),
    tall = E(t, 2871, 2875.73)
  const out = 1 - E(t, 2899.55, 2901.81)
  scope(out, () => {
    const x = mix(960, 573, gather)
    const inner = layout(x, 236 - 67 * tall, 74 - 12 * gather, 'Xdim low', 1.29)
    inner.forEach((o, i) => ink(o, t, 2864.53 + i * 2, 1.47))
    under(inner[0], t, 2866.41, 2873.51)
    under(inner[1], t, 2868.11, 2873.51)
    const rank = get('rank', mix(960, 1437, gather), mix(753, 169, gather), 70 - 10 * gather)
    ink(rank, t, 2870.76, 1.9)
    under(rank, t, 2871.5, 2873.5)
  })
  scope(1 - E(t, 2874.32, 2875.54), () => {
    const appear = E(t, 2856.4, 2860.26)
    let x = 960,
      y = 438
    glyph('X', x, y, 123, t, 2856.87, 0.74)
    const w = mix(167, 510, l),
      h = 148
    for (let j of [-1, 1]) {
      let side = x + w * j
      line(side - 32 * j, y - h, side, y - h, C, 5, appear)
      line(side, y - h, side, y + h, C, 5, appear)
      line(side - 32 * j, y + h, side, y + h, C, 5, appear)
    }
    glyph('n', x - w - 75, y, 66, t, 2865.43, 0.85)
    glyph('d', x, y + h + 70, 66, t, 2866.02, 0.83, 1 - E(t, 2869.45, 2870.72))
    const k = E(t, 2867.15, 2869.83) * (1 - E(t, 2869.45, 2870.72))
    dashed(x - w + 6, y + h + 70, x - 56, y + h + 70, C, k)
    dashed(x + w - 6, y + h + 70, x + 56, y + h + 70, C, k)
    for (let j of [-1, 1]) dashed(x - w - 75, y + 34 * j, x - w - 75, y + (h + 3) * j, G, k)
  })
  const bend = E(t, 2889.8, 2896.85),
    returning = E(t, 2897.71, 2903.3)
  const factor = 1 - 0.15 * E(t, 2934.03, 2936.56)
  const shrink = E(t, 2942.98, 2945.29)
  const length = (192 - 379 * bend + 390 * returning) * (1 - shrink)
  const scale = 0.97 - 0.075 * open,
    angle = -0.47
  const p = [495, 702],
    d = [cos(angle), sin(angle)],
    n = [sin(angle), -cos(angle)]
  const map = (u, v) => [p[0] + scale * (u * d[0] + v * n[0]), p[1] + scale * (u * d[1] + v * n[1])]
  let amp = factor * 337
  const root = map(0, 0),
    base = map(amp, 0),
    end = map(amp, length)
  const g = E(t, 2876.1, 2879.34)
  const rise = E(t, 2900.46, 2903.54)
  scope(g, () => {
    const q = E(t, 2880, 2886)
    let h = 232 * q + 58 * open
    const z = 1 - E(t, 2952.92, 2957.25)
    line(...map(amp, -h), ...map(amp, h), C, 4, q * (0.8 + 0.2 * z))
    for (let j = -5; j <= 5; j++) {
      const f = j / 5
      const [x, y] = map(amp, f * h)
      disk(x, y, 6, C, q * win(t, 2894.5, 2903.14, 1.59))
    }
    const v = E(t, 2879.32, 2881.68)
    arrow(...root, ...base, G, 5.1, 1, 18)
    disk(...root, 7, W)
    disk(...base, 9, G)
    if (abs(length) > 9) {
      arrow(...root, ...end, Y, 5.6, v, 20)
      arrow(...base, ...end, P, 5.7, v, 17)
      disk(...end, 8, Y, v)
    }
    const foot = map(amp * 0.55, 0)
    // Stay on the outside of both vectors as v passes through zero.
    const offset = 0.55 * max(0, -length) * scale
    glyph(
      open > 0.55 ? 'short' : 'theta',
      foot[0] - offset * sin(angle),
      foot[1] + 51 + offset * cos(angle),
      57,
      t,
      2876.43,
      0.86
    )
    glyph('v', ...map(amp + 94, length * 0.55), 59, t, 2878.41, 0.87, v * min(1, abs(length) / 70))
    glyph(
      'theta',
      ...map(amp * 0.52, length * 0.57 + (length > 0 ? 57 : -57)),
      60,
      t,
      2900.46,
      0.82,
      rise * (1 - E(t, 2943.03, 2944.72))
    )
    let corner = E(t, 2905.07, 2907.78) * (1 - shrink)
    line(...map(amp - 26, 0), ...map(amp - 26, 26), W, 3.2, corner)
    line(...map(amp - 26, 26), ...map(amp, 26), W, 3.2, corner)
    // The hypotenuse is shortest at v=0.
    const norm = scale * Math.hypot(amp, length)
    const r = win(t, 2920.44, 2947.48, 1.8) + win(t, 2963.18, 2986, 1.74)
    trace(
      u => [root[0] + norm * cos(-1.34 + 1.36 * u), root[1] + norm * sin(-1.34 + 1.36 * u)],
      95,
      1,
      Y,
      2.8,
      r
    )
    glyph('zero', root[0] - 28, root[1] + 30, 43, t, 2876.43, 0.76)
  })
  const center = 1363
  const nullV = row(t, center, 355 - 211 * open, 60, 'v inside null', 2878.32, 0.42, 1.13)
  under(nullV[0], t, 2878.83, 2888.33)
  under(nullV[2], t, 2879.06, 2888.33)
  const eq = layout(
    center,
    510 - 166 * open,
    67 - 13 * open,
    open > 0.55 ? 'project0 eq proj0' : 'project eq proj'
  )
  let expr = ink(eq[0], t, 2879.16, 1.31)
  eq.slice(1).forEach((o, i) => ink(o, t, 2880.05 + 0.53 * i, 0.91))
  outline(span(...eq), t, 2881.6, 2888.33, 0.52)
  loop(span(expr.t, expr.v), t, 2891.95, 2895.83, 0.46, 3, 21, 30)
  scope(1 - open, () => {
    row(t, center, 672, 68, 'xv eq zero', 2882.47, 0.52, 0.93)
  })
  scope(open, () => {
    const orth = layout(575, 144, 62, 'short orth v', 0.27)
    orth.forEach((o, j) => ink(o, t, 2903.02 + 0.52 * j, 0.97))
    scribble(span(...orth), t, 2905, 2909, 0.64)
    scribble(orth[2], t, 2912.59, 2916.9)
    const decomp = row(t, center, 473, 70, 'theta eq short plus v', 2902.72, 0.54, 1.23)
    let norm = layout(center, 631, 64, 'norm eq tn plus vn', 0.21)
    norm.forEach((o, j) => ink(o, t, 2912.58 + 0.63 * j, 1.08))
    loop(norm[4], t, 2916.08, 2921.83, 0.55, 7, 14, 23)
    under(span(...norm), t, 2917.71, 2921.83)
    scope(win(t, 2921.04, 2928.75, 0.77), () => {
      row(t, center, 790, 58, 'cross eq zero', 2921.55, 0.9, 1.35)
    })
    const [whole, , main, , extra] = norm
    loop(whole, t, 2929.9, 2947.33, 0.43, 7, 15, 24)
    under(span(main, extra), t, 2933.12, 2947.33)
    loop(main, t, 2936.52, 2947.33, 0.41, 7, 13, 23)
    loop(extra, t, 2937.58, 2947.33, 0.44, 7, 13, 23)
    track(
      [
        [extra.x + 49, 803],
        [extra.x + 44, 778],
        [extra.x + 21, 749],
        [extra.x + 13, 704]
      ],
      t,
      2943.09,
      2947.33,
      0.77,
      V
    )
    loop(extra, t, 2954.94, 2959, 0.44, 7, 17, 26)
    row(t, center, 797, 65, 'v eq zero', 2944.28, 0.34, 0.72)
    label('minimum norm', 537, 838, 56, G, E(t, 2965.17, 2967.75))
    scope(E(t, 2963.51, 2966.45), () => {
      for (let j of [-1, 1]) {
        const z = map(amp, 197 * j)
        dashed(...root, ...z, light, 0.87)
        ring(...z, 9, C, 3)
      }
    })
  })
}
function draw(t) {
  if (t < 2622.78) scope(1 - E(t, 2621.33, 2622.78), () => bias(t))
  if (t > 2622.05 && t < 2857.2) scope(1 - E(t, 2855.5, 2857.2), () => ridge(t))
  if (t > 2856.33) family(t)
}
module.exports = { init, draw }
