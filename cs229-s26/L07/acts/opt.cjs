'use strict'
// Shared chalkboard geometry, notation and source-clock writing for b–d.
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
  pulse
} = stage
const { PI, sin, cos, exp, max, min, abs } = Math
const R = '#FF6652',
  O = '#FFA443',
  M = '#B9D2DF',
  tau = PI * 2
const terms = {
  x: ['x', C],
  y: ['y', G, 0.12],
  t: [T`\theta`, Y, -0.08],
  j: ['j', L, 0.04],
  k: ['k', L, -0.07],
  i: ['i', W, -0.07],
  xi: ['x^{(i)}', C, -0.21],
  yi: ['y^{(i)}', G, -0.12],
  h: ['h', B, -0.09],
  ht: [T`h_\theta`, B],
  hb: [T`\bar h_\theta`, B, -0.07],
  theta: [T`(\theta)`, Y],
  J: ['J', P, -0.08],
  Ji: [T`J^{(i)}`, P, -0.19],
  cost: [T`\ell_{\rm cross\text{-}entropy}`, P, 0.05],
  eq: ['=', W],
  plus: ['+', W],
  sub: ['-', W],
  left: ['(', W],
  right: [')', W],
  sq: [')^2', W, -0.13],
  lsq: ['[', W],
  rsq: [']', W],
  comma: [',', W, 0.21],
  in: [T`\in`, W],
  to: [T`\to`, W],
  n: ['n', C],
  avg: [T`\frac1n`, W],
  sum: [T`\sum_{i=1}^{n}`, W],
  grad: [T`\nabla`, O],
  eta: [T`\eta`, O, 0.075],
  upd: [T`\leftarrow`, W],
  dots: [T`\cdots`, M],
  zero: ['0', W, -0.08]
}
const wide = ['plus', 'eq', 'sub', 'in', 'to', 'upd', 'sim', 'prod', 'times', 'lt', 'le']
const tight = ['left', 'right', 'lsq', 'rsq', 'sq', 'comma', 'theta']
const key = k => 'op7_' + k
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
function under(p, t, a, b, col = O) {
  const u = p.y + p.h / 2 + 14
  line(p.x - p.w / 2, u, p.x + p.w * (E(t, a, a + 1.12) - 0.5), u, col, 4, win(t, a, b))
}
function mark(p, t, a, b, col = O, pad = 18) {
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
function frame(p, t, a, b, col = O, pad = 22) {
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
const allLoss = 'J theta eq avg sum cost left hb left xi right comma yi right'
const sumLoss = 'J theta eq avg sum Ji theta'
const update = 't upd t sub eta grad J theta'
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
  allLoss,
  sumLoss,
  update
}
