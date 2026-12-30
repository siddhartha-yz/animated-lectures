'use strict'
// Geometry, notation and small reusable Write fragments for L06 c–e.
// plot coordinates are the instructor's projected example at 364 s.
const stage = require('../../core/stage.cjs')
const {
  c,
  W,
  Y,
  C,
  G,
  L,
  K,
  prep,
  book,
  write,
  label,
  scope,
  disk,
  line,
  stroke,
  arrow,
  mix,
  E,
  win,
  pulse
} = stage
const { PI, sin, cos, exp, max, min, abs } = Math
const R = '#FF6652',
  M = '#BCCFDC',
  tau = PI * 2
const samples = require('./a-points.json')
const terms = {
  x: ['x', W],
  y: ['y', W, 0.14],
  S: ['S', C],
  eps: ['\\epsilon', L, 0.06],
  sigma: ['\\sigma^2', L, -0.07],
  noise: ['\\epsilon\\sim\\mathcal N(0,\\sigma^2)', L],
  I: ['\\epsilon\\perp S', W],
  zeroE: ['\\mathbb E[\\epsilon]=0', L],
  zeroN: ['\\epsilon=0', L],
  sigma0: ['\\sigma^2=0', L],
  h: ['h^S', R, -0.14],
  star: ['h_\\star', Y, 0.02],
  true: ['h_\\star(x)', Y, 0.01],
  pred: ['h^S(x)', R, -0.04],
  hs: ['h_S', R, 0.04],
  bar: ['\\bar h', G, -0.14],
  avg: ['h^{\\rm avg}(x)', G, -0.04],
  data: ['S=\\{(x^{(i)},y^{(i)})\\}_{i=1}^{n}', C],
  eq: ['=', W],
  plus: ['+', W],
  sub: ['-', W],
  left: ['(', W],
  right: [')', W],
  sq: [')^2', W, -0.09],
  lsq: ['\\big(', W],
  rsq: ['\\big)^2', W, -0.12],
  Es: ['\\mathbb E_S[', W, 0.02],
  Ee: ['\\mathbb E_\\epsilon[', W, 0.02],
  Ees: ['\\mathbb E_{\\epsilon,S}[', W, 0.06],
  Ec: ['2\\,\\mathbb E[', W, 0.02],
  end: [']', W],
  two: ['2', W, -0.08],
  zero: ['0', W, -0.08],
  eps2: ['\\epsilon^2', L, -0.09],
  prod: ['\\cdot', W],
  prior: ['\\mathbb E_\\epsilon[\\epsilon^2]', L],
  mean: ['\\mathbb E_S[h^S(x)]', G],
  bias: ['\\mathrm{Bias}^2', Y],
  var: ['\\mathrm{Var}_S(h_S)', R],
  gap: ['\\mathbb E_S[(h_\\star(x)-h^S(x))^2]', W]
}
for (let j = 1; j <= 3; j++) {
  terms['S' + j] = ['S^{(' + j + ')}', C]
  terms['p' + j] = ['h^{S^{(' + j + ')}}(x)', R]
}
const key = k => 'bv6_' + k
async function init(extra = {}) {
  for (const [k, [s, col]] of Object.entries({ ...terms, ...extra })) {
    if (!book.has(key(k))) await prep(key(k), s, col)
  }
}
function put(k, x, y, s, t = 1, a = -1, b = 0, alpha = 1) {
  const m = book.get(key(k))
  if (!m) throw Error('unknown term ' + k)
  write(key(k), x, y, s, t, a, b, alpha)
  return { x, y, w: s * m.w, h: s * m.h, k, s }
}
function row(keys, x, y, s, maxWidth = 1700) {
  const ks = keys.split(' '),
    ws = ks.map(k => book.get(key(k)).w)
  const gs = ks.map((k, i) =>
    !i ? 0 : [k, ks[i - 1]].some(v => ['plus', 'eq', 'sub', 'prod'].includes(v)) ? 0.228 : 0.093
  )
  const total = ws.reduce((a, w, j) => a + w + gs[j], 0)
  s = min(s, maxWidth / total)
  let u = x - (s * total) / 2
  return ks.map((k, i) => {
    const cx = u + s * (gs[i] + ws[i] / 2)
    u = cx + (s * ws[i]) / 2
    return { k, x: cx, y: y + s * (terms[k]?.[2] || 0), w: s * ws[i], h: s * book.get(key(k)).h, s }
  })
}
function item(p, t = 1, a = -1, b = 0, alpha = 1) {
  return put(p.k, p.x, p.y, p.s, t, a, b, alpha)
}
function render(list, t = 1, a = -2, b = -1, alpha = 1) {
  const step = (b - a) / (list.length + 1.24)
  list.forEach((p, j) => item(p, t, a + j * step, a + (j + 2.24) * step, alpha))
  return list
}
function eq(keys, x, y, s, t = 1, a = -2, b = -1, alpha = 1, maxWidth) {
  return render(row(keys, x, y, s, maxWidth), t, a, b, alpha)
}
// Matched terms retain their location and colour across the derivation.
// Unchanged material is not rasterized a second time or faded to gray.
function move(p, q, r, arc = 0, alpha = 1) {
  return put(
    p.k,
    mix(p.x, q.x, r),
    mix(p.y, q.y, r) + 4 * r * (1 - r) * arc,
    mix(p.s, q.s, r),
    1,
    -1,
    0,
    alpha
  )
}
function bounds(list, a = 0, b = list.length - 1) {
  const p = list[a],
    q = list[b],
    l = p.x - p.w / 2,
    r = q.x + q.w / 2
  return { x: (l + r) / 2, y: (p.y + q.y) / 2, w: r - l, h: max(...list.slice(a, b + 1).map(p => p.h)) }
}
function under(p, t, a, b, col = R) {
  const u = p.y + p.h / 2 + 14
  line(p.x - p.w / 2, u, p.x + p.w * (E(t, a, a + 1.12) - 0.5), u, col, 4, win(t, a, b))
}
function mark(p, t, a, b, col = R, pad = 18) {
  scope(win(t, a, b, 0.47), () => {
    c.beginPath()
    c.ellipse(
      p.x,
      p.y,
      p.w * 0.525 + pad,
      p.h * 0.55 + pad,
      -0.025,
      -PI / 2,
      -PI / 2 + tau * E(t, a, a + 1.12)
    )
    stroke(col, 4)
  })
}
// Keep the stroke inside the inter-atom spaces when a sloping ellipse
// would cut off brackets, exponents, or the next operator.
function enclose(p, t, a, b, col = R, dx = 7, dy = 16, radius = 25, angle = -0.012) {
  if (t <= a || t >= b) return
  const w = p.w + dx * 2,
    h = p.h + dy * 2,
    r = min(w / 2, h / 2, radius)
  const progress = E(t, a, a + 1.12),
    length = 2 * (w + h - 4 * r) + tau * r
  scope(win(t, a, b, 0.47), () => {
    c.translate(p.x, p.y)
    c.rotate(angle)
    if (progress < 1) c.setLineDash([progress * length, length + 40])
    c.beginPath()
    c.roundRect(-w / 2, -h / 2, w, h, r)
    stroke(col, dx < 5 ? 3.2 : 4)
  })
}
const trueY = x => 41 + 0.00745 * (x - 142) ** 2
const fits = new Map()
function fit(j, degree = 1, lambda = 0) {
  const id = j + '/' + degree + '/' + lambda
  if (fits.has(id)) return fits.get(id)
  const points = samples[j],
    n = degree + 1
  const u = x => (x - 118) / 118
  const a = Array.from({ length: n }, (_, p) =>
    Array.from({ length: n + 1 }, (_, q) =>
      points.reduce(
        (sum, [x, y]) => sum + u(x) ** p * (q === n ? y : u(x) ** q),
        p === q && p > 0 ? lambda : 0
      )
    )
  )
  for (let i = 0; i < n; i++) {
    const d = a[i][i]
    if (abs(d) < 1e-12) throw Error('rank')
    a[i] = a[i].map(b => b / d)
    for (let j = 0; j < n; j++) {
      if (j === i) continue
      const l = a[j][i]
      a[j] = a[j].map((v, k) => v - l * a[i][k])
    }
  }
  const f = x => a.reduce((s, r, i) => s + r[n] * u(x) ** i, 0)
  fits.set(id, f)
  return f
}
const meanFit =
  (degree, lambda = 0) =>
  x =>
    (fit(0, degree, lambda)(x) + fit(1, degree, lambda)(x) + fit(2, degree, lambda)(x)) / 3
const fixedX = 103.6
function frame(x, y, w, ratio = 0.736) {
  const h = w * ratio
  return { x, y, w, h, X: a => x + w * (a / 237 - 0.5), V: v => y + h * (v / 176 - 0.5) }
}
function axes(p, t = 1, start = -3, alpha = 1) {
  const { X, V, w } = p
  const r = E(t, start, start + 1.61)
  scope(alpha, () => {
    const a = X(0),
      b = V(176)
    arrow(a, b, X(237) + 16, b, M, 2.7, r)
    arrow(a, b, a, V(0) - 13, M, 2.7, r)
    put('x', X(237) + 13, b + 38, min(48, w * 0.085), 1, -1, 0, r)
    put('y', a - 31, V(0), min(48, w * 0.085), 1, -1, 0, r)
  })
}
function clip(p, fn) {
  c.save()
  c.beginPath()
  c.rect(p.X(0) - 2, p.V(0) - 6, p.w + 6, p.h + 8)
  c.clip()
  fn()
  c.restore()
}
function graph(p, f, col, progress = 1, alpha = 1, width = 5) {
  if (progress < 0.001 || alpha < 0.001) return
  clip(p, () => {
    c.beginPath()
    for (let i = 0; i <= 136; i++) {
      const x = mix(7, 236, (progress * i) / 136)
      const u = p.X(x),
        v = p.V(f(x))
      if (!i) c.moveTo(u, v)
      else c.lineTo(u, v)
    }
    stroke(col, width, alpha)
  })
}
function dots(p, j, t = 1, a = -3, d = 2, alpha = 1, s = 1, noise = 1) {
  scope(alpha, () => {
    for (const [k, [x, y]] of samples[j].entries()) {
      const u = a + (k * d) / 13,
        r = E(t, u, u + d * 0.15)
      if (!r) continue
      const v = p.V(mix(trueY(x), y, noise))
      const b = min(10, p.w / 70) * s * r
      disk(p.X(x), v, b + 2.2, K)
      disk(p.X(x), v, b, C)
    }
  })
}
function guide(p, u = fixedX, a = 1) {
  const x = p.X(u)
  scope(a, () => {
    c.save()
    c.setLineDash([9, 11])
    line(x, p.V(176), x, p.V(0), W, 2, 0.9)
    c.restore()
    put('x', x, p.V(176) + 38, 49)
  })
}
function dot(p, x, y, col, r = 11, alpha = 1) {
  disk(p.X(x), p.V(y), r + 3, K, alpha)
  disk(p.X(x), p.V(y), r, col, alpha)
}
function measure(p, x, a, b, col, opacity = 1) {
  scope(opacity, () => {
    const u = p.X(x),
      lo = p.V(a),
      hi = p.V(b)
    line(u, lo, u, hi, col, 5)
    for (const y of [lo, hi]) line(u - 15, y, u + 15, y, col, 4)
  })
}
function bell(x, y, w, height, t = 1, start = -3, scale = 1) {
  const u = E(t, start, start + 2.1)
  line(x - w * 0.53, y, x + w * 0.53, y, M, 2.8, u)
  c.beginPath()
  for (let i = 0; i <= 104; i++) {
    const z = -3.25 + (6.5 * i * u) / 104
    const a = x + (z * w * scale) / 6.5,
      b = y - height * exp(-0.5 * z * z)
    if (i) c.lineTo(a, b)
    else c.moveTo(a, b)
  }
  stroke(L, 5, u)
  line(x, y, x, y - height, M, 2.6, u)
}
const risk = 'Ees left y sub pred sq end'
const expanded = 'Ees left true plus eps sub pred sq end'
const delta = 'Es left true sub pred sq end'
const cross = 'Ec eps left true sub pred right end'
const clean = 'sigma plus Es left true sub pred sq end'
function per(t, a, b, fn, d = 0.78) {
  if (t > a && t < b) scope(win(t, a, b, d), () => fn(t))
}
module.exports = {
  ...stage,
  R,
  M,
  tau,
  samples,
  init,
  put,
  row,
  item,
  render,
  eq,
  move,
  bounds,
  under,
  mark,
  enclose,
  trueY,
  fit,
  meanFit,
  fixedX,
  frame,
  axes,
  clip,
  graph,
  dots,
  guide,
  dot,
  measure,
  bell,
  risk,
  expanded,
  delta,
  cross,
  clean,
  per
}
