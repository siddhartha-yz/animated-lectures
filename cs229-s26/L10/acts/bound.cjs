'use strict'
// Chris Ré, Spring 2026, lecture 10. Shared coordinates, Write and geometry.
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
const terms = {
  x: ['x', W],
  xi: ['x^{(i)}', W, -0.09],
  z: ['z', P],
  zi: ['z^{(i)}', P, -0.09],
  j: ['j', Y, 0.07],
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
  one: ['1', W, -0.08],
  le: [T`\leq`, W],
  ge: [T`\geq`, W],
  mean: [T`\mu_j`, Y, 0.09],
  cov: [T`\Sigma_j`, L],
  var: [T`\sigma^2_j`, L],
  phi: [T`\phi_j`, P],
  th: [T`\theta`, W, -0.05],
  tt: [T`\theta^{(t)}`, Y, -0.14],
  tn: [T`\theta^{(t+1)}`, R, -0.14],
  ll: [T`\ell(\theta)`, G],
  lt: [T`\ell(\theta^{(t)})`, G, -0.1],
  ln: [T`\ell(\theta^{(t+1)})`, G, -0.1],
  low: [T`L_t(\theta)`, C],
  lot: [T`L_t(\theta^{(t)})`, C, -0.1],
  lon: [T`L_t(\theta^{(t+1)})`, C, -0.1],
  lnt: [T`L_{t+1}(\theta)`, R],
  arg: [T`\underset{\theta}{\arg\max}`, W, 0.19],
  log: [T`\log`, W],
  ev: [T`\mathbb E`, G],
  elbo: [T`\mathrm{ELBO}`, C]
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
  'ge',
  'le',
  'colon',
  'iff',
  'prop',
  'arrow'
]
const tight = ['left', 'right', 'lsq', 'rsq', 'sq', 'comma', 'theta']
const key = k => 'bound10_' + k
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
// Visually traced from 602 s. The two arcs in the sketch must be tangent
// and globally minorize the green curve. On the left, subtract 7.8(u-u_t)^2.
// Past .38, that quadratic is still below the cosine segment by construction.
function plot(x, y, w, h) {
  const pt = (u, v) => [x + w * u, y - h * v]
  const f = u =>
    u < 0.38
      ? 0.98 - 5 * (u - 0.38) ** 2
      : u < 0.76
        ? 0.725 + 0.255 * cos(((u - 0.38) / 0.38) * PI)
        : 0.47 + 6.6 * (u - 0.76) ** 2
  const u0 = j => 0.38 - 0.256 * (1 - 5 / 12.8) ** j
  const lo = (j, u) => 0.98 - 5 * (u - 0.38) ** 2 - 7.8 * (u - u0(j)) ** 2
  function trace(fn, a, b, r, col) {
    if (r <= 0) return
    c.beginPath()
    for (let i = 0; i <= 170; i++) {
      const u = mix(a, b, (i / 170) * r)
      c.lineTo(...pt(u, fn(u)))
    }
    stroke(col, 5.6)
  }
  function lower(j = 0, r = 1, extent = 0) {
    const u = u0(j + 1)
    trace(q => lo(j, q), max(0.01, u - 0.18 - 0.09 * extent), u + 0.122 + 0.122 * extent, r, j === 0 ? C : R)
  }
  return {
    axes: (r = 1) => {
      if (r > 0) arrow(x - 28, y, x - 28 + r * (w + 64), y, M, 3.8, r, 16)
    },
    likelihood: (r = 1) => trace(f, 0, 1, r, G),
    lower,
    contact: (j = 0) => pt(u0(j), f(u0(j))),
    peak: (j = 0) => pt(u0(j + 1), lo(j, u0(j + 1))),
    rightTail: () => pt(0.76, 0.47),
    at: u => pt(u, f(u)),
    onLower: (u, j = 0) => pt(u, lo(j, u)),
    u0
  }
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
  per,
  note,
  frame,
  axes,
  cross,
  loop,
  plot
}
