'use strict'
// Lecture 9, Spring 2026. Coordinates in kmeans.json come from frame 824 s,
// resized to 1100 px wide. Keep the lecturer's two assignments and colours.
const stage = require('../../core/stage.cjs')
const {
  c,
  W,
  Y,
  C,
  G,
  L,
  B,
  P,
  K,
  T,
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
  pulse,
  curve,
  tip
} = stage
const { PI, sin, cos, exp, max, min, abs, hypot } = Math
const R = '#FF6652',
  O = '#FFA443',
  M = '#C5D3DF',
  tau = PI * 2
const data = require('./kmeans.json')
const terms = {
  x: ['x', W],
  y: ['y', W],
  xi: ['x^{(i)}', W, -0.09],
  x1: ['x^{(1)}', W, -0.09],
  x2: ['x^{(2)}', W, -0.09],
  xn: ['x^{(n)}', W, -0.09],
  k: ['k', Y, -0.08],
  kplus: [T`k\text{-means++}`, Y],
  km: [T`k\text{-means}`, Y],
  em: [T`\text{EM}`, Y],
  gmm: [T`\text{GMM}`, G],
  eq: ['=', W],
  plus: ['+', W],
  sub: ['-', W],
  left: ['(', W],
  right: [')', W],
  lsq: ['[', W],
  rsq: [']', W],
  times: [T`\times`, W],
  comma: [',', W, 0.21],
  in: [T`\in`, W],
  to: [T`\to`, W],
  dots: [T`\cdots`, M],
  zero: ['0', W, -0.08],
  one: ['1', C, -0.08],
  two: ['2', R, -0.08],
  ci: [T`C^{(i)}`, P, -0.15],
  m1: [T`\mu^{(1)}`, C],
  m2: [T`\mu^{(2)}`, R],
  mj: [T`\mu^{(j)}`, Y],
  mi: [T`\mu^{(i)}`, Y],
  j: ['j', Y, 0.07],
  idx: ['i', W],
  arg: [T`\underset{j=1,\ldots,k}{\arg\min}`, W, 0.19],
  od: [T`\Omega_j`, P, -0.04],
  norm: [T`\lVert\mu^{(j)}-x^{(i)}\rVert^2`, W, -0.08],
  mean: [T`\frac{1}{|\Omega_j|}`, W],
  sum: [T`\sum_{i\in\Omega_j}`, W, 0.13],
  set: [T`\{i:C^{(i)}=j\}`, W],
  J: [T`J(C,\mu)`, P],
  sn: [T`\sum_{i=1}^n`, W],
  cost: [T`\lVert x^{(i)}-\mu^{(C^{(i)})}\rVert^2`, W, -0.11]
}
const wide = [
  'plus',
  'eq',
  'sub',
  'in',
  'to',
  'upd',
  'sim',
  'prod',
  'times',
  'lt',
  'le',
  'colon',
  'iff',
  'prop',
  'arrow'
]
const tight = ['left', 'right', 'lsq', 'rsq', 'sq', 'comma', 'theta']
const key = k => 'kmeans9_' + k
async function init(extra = {}) {
  Object.assign(terms, extra)
  for (const [k, [s, col]] of Object.entries(terms)) {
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
    !i
      ? 0
      : [k, ks[i - 1]].some(v => wide.includes(v))
        ? 0.245
        : [k, ks[i - 1]].some(v => tight.includes(v))
          ? 0.038
          : 0.098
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
function under(p, t, a, b, col = P) {
  const u = p.y + p.h / 2 + 14
  line(p.x - p.w / 2, u, p.x + p.w * (E(t, a, a + 1.12) - 0.5), u, col, 4, win(t, a, b))
}
function mark(p, t, a, b, col = P, pad = 18) {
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
function enclose(p, t, a, b, col = R, dx = 7, dy = 16, radius = 25, angle = -0.012, duration = 1.12) {
  if (t <= a || t >= b) return
  const w = p.w + dx * 2,
    h = p.h + dy * 2,
    r = min(w / 2, h / 2, radius)
  const progress = E(t, a, a + duration),
    length = 2 * (w + h - 4 * r) + tau * r
  scope(win(t, a, b, 0.47), () => {
    c.translate(p.x, p.y)
    c.rotate(angle)
    if (progress < 1) c.setLineDash([progress * length, length + 40])
    c.beginPath()
    c.roundRect(-w / 2, -h / 2, w, h, r)
    stroke(col, dx < 3 ? 2.65 : dx < 5 ? 3.2 : 4)
  })
}
function per(t, a, b, fn, d = 0.68) {
  if (t > a && t < b) scope(win(t, a, b, d), () => fn(t))
}
function note(text, x, y, size, col, t, a, b, alpha = 1) {
  scope(alpha * E(t, a, a + 0.27), () => {
    c.font = stage.textFont(size)
    const w = c.measureText(text).width
    c.beginPath()
    c.rect(x - w / 2 - 7, y - size, (w + 14) * E(t, a, b), size * 2)
    c.clip()
    label(text, x, y, size, col)
  })
}
function frame(p, t, a, b, col = P, pad = 22) {
  const x = p.x - p.w / 2 - pad,
    y = p.y - p.h / 2 - pad,
    w = p.w + pad * 2,
    h = p.h + pad * 2,
    u = E(t, a, a + 1.57)
  scope(win(t, a, b, 0.42), () => {
    c.beginPath()
    c.roundRect(x, y, w, h, 16)
    c.setLineDash([u * 2 * (w + h), 2 * (w + h)])
    stroke(col, 3.6)
  })
}
function axes(t, ox, oy, w, h, a, b) {
  const n = E(t, a, mix(a, b, 0.57)),
    m = E(t, mix(a, b, 0.43), b)
  line(ox, oy + 26, ox, mix(oy + 26, oy - h, n), M, 4.1, n)
  line(ox - 36, oy, mix(ox - 36, ox + w, m), oy, M, 4.1, m)
}
function cross(t, x, y, r, col, a = -1, b = 0, rotation = PI / 4, A = 1) {
  scope(A, () => {
    c.translate(x, y)
    c.rotate(rotation)
    const f = E(t, a, mix(a, b, 0.61)),
      g = E(t, mix(a, b, 0.41), b)
    line(-r, 0, mix(-r, r, f), 0, col, 5.1, f)
    line(0, -r, 0, mix(-r, r, g), col, 5.1, g)
  })
}
function loop(t, x, y, rx, ry, a, b, col, alpha = 1, angle = 0) {
  const r = E(t, a, b)
  if (!r) return
  scope(alpha, () => {
    c.beginPath()
    for (let j = 0; j <= 110; j++) {
      const u = -1.18 + (6.49 * r * j) / 110
      const U = rx * cos(u) * (1 + 0.014 * sin(4 * u + 0.33)),
        V = ry * sin(u) * (1 - 0.017 * sin(5 * u + 0.22))
      c.lineTo(x + U * cos(angle) - V * sin(angle), y + U * sin(angle) + V * cos(angle))
    }
    stroke(col, 4.7)
  })
}
function center(t, x, y, col, a = -1, b = 0, rad = 15, A = 1) {
  const u = E(t, a, b)
  scope(u * A, () => {
    disk(x, y, rad + 6, K)
    disk(x, y, rad * u, col)
    c.beginPath()
    c.arc(x, y, rad + 5.4, 0, tau * u)
    stroke(W, 2.7)
  })
}
function plane(x = 960, y = 434, s = 3) {
  const pt = ([u, v]) => [x + (u - 448) * s, y + (v - 156) * s]
  return {
    pt,
    x,
    y,
    s,
    origin: pt(data.origin),
    points: data.points.map(pt),
    init: data.initial.map(pt),
    second: data.second.map(pt),
    axes: (t, a = -1, b = 0) => axes(t, ...pt(data.origin), 242 * s, 185 * s, a, b)
  }
}
const kms = {
  assignment: 'ci eq arg norm',
  update: 'mj eq mean sum xi',
  group: 'od eq set',
  loss: 'J eq sn cost'
}
module.exports = {
  ...stage,
  R,
  O,
  M,
  tau,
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
  per,
  note,
  frame,
  data,
  kms,
  plane,
  axes,
  center,
  cross,
  loop
}
