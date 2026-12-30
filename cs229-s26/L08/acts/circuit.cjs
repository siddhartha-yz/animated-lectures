'use strict'
// Lecture 8: common notation and the actual shared-gate circuit at 386 s.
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
  x: ['x', C],
  x1: ['x_1', C, 0.08],
  x2: ['x_2', C, 0.08],
  x3: ['x_3', C, 0.08],
  x4: ['x_4', C, 0.08],
  f: ['f', W],
  fn: ['f(x)', W],
  df: [T`\nabla f(x)`, P],
  xf: [T`\nabla_x f(x)`, P],
  ell: [T`\ell`, C, -0.07],
  n: ['n', C],
  N: ['N', Y, -0.07],
  On: [T`O(N)`, Y],
  O1: [T`O(1)`, M],
  rd: [T`\mathbb R^\ell`, C, -0.11],
  real: [T`\mathbb R`, W, -0.08],
  colon: [':', W],
  t: [T`\theta`, Y, -0.08],
  W: ['W', Y, -0.08],
  b: ['b', L, -0.08],
  z: ['z', C],
  u: ['u', W],
  sig: [T`\sigma`, G],
  h: [T`h_\theta`, W],
  theta: [T`(\theta)`, Y],
  J: ['J', W, -0.08],
  Ji: [T`J^{(i)}`, W, -0.19],
  cost: [T`\ell_{\rm cross\text{-}entropy}`, W, 0.04],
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
  avg: [T`\frac1n`, W],
  sum: [T`\sum_{i=1}^{n}`, W],
  grad: [T`\nabla`, P],
  eta: [T`\eta`, Y, 0.075],
  upd: [':=', W],
  dots: [T`\cdots`, M],
  zero: ['0', W, -0.08],
  one: ['1', W, -0.08],
  d: [T`d`, C, -0.07],
  d2: [T`d^2`, C, -0.17],
  v: ['v', G],
  dJ: [T`\nabla_\theta J(\theta)`, P],
  dJi: [T`\nabla_\theta J^{(i)}(\theta)`, P]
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
const key = k => 'circ8_' + k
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
// Indices 0..3 correspond to x1,x2,x3,x4; 4 is the reused addition.
// Top node is unlabelled in the lecture, so no invented operation.
const nodes = [
  [-458, 215],
  [-174, 215],
  [128, 215],
  [457, 215],
  [-314, -4],
  [-49, -154],
  [296, -154],
  [113, -318]
]
const ops = ['x1', 'x2', 'x3', 'x4', 'plus', 'times', 'plus', null]
const starting = [331.63, 333.44, 342.91, 359.23, 337.33, 345.54, 361.62, 369.37]
const edges = [
  [0, 4, 336.22],
  [1, 4, 336.73],
  [4, 5, 344.55],
  [2, 5, 349.29],
  [4, 6, 357.85],
  [3, 6, 362.05],
  [5, 7, 369.29],
  [6, 7, 370.12]
]
function circuit(t, x, y, k = 1, opt = {}) {
  const { ink = false, reuse = 0, glance = -1, group = [], back = 0, fore = 0 } = opt
  const p = nodes.map(([u, v]) => [x + k * u, y + k * v])
  for (let i = 0; i < edges.length; i++) {
    const [a, b, start] = edges[i],
      r = ink ? E(t, start, start + 1.13) : 1
    const [[x1, y1], [x2, y2]] = [p[a], p[b]]
    const q = [
      [x1, y1],
      [mix(x1, x2, 0.29), mix(y1, y2, 0.29)],
      [mix(x1, x2, 0.68), mix(y1, y2, 0.68)],
      [x2, y2]
    ]
    if (i === 4) {
      q[1][1] += 95 * k
      q[2][1] += 97 * k
    }
    if (i === 3) {
      q[1][0] += 69 * k
      q[2][0] += 56 * k
    }
    curve(q, M, 4 * k, 0.95, r)
    if (a === 4) curve(q, Y, 6 * k, reuse, r)
    const offset = [0, 0, 1, 1, 1, 1, 2, 2][i]
    if (fore > 0) curve(q, G, 6 * k, 1, min(r, E(fore, offset, offset + 1)))
    if (back > 0) curve(q.slice().reverse(), P, 6 * k, 1, min(r, E(back, 2 - offset, 3 - offset)))
  }
  for (let i = 0; i < 8; i++) {
    const [a, b] = p[i],
      r = ink ? E(t, starting[i], starting[i] + 0.86) : 1,
      col = i < 4 ? C : W
    const active = group.includes(i) ? 1 : glance === i ? 1 : i === 4 ? reuse : 0
    const radius = (i === 7 ? 12 : 57) * k
    disk(a, b, radius + 3, K, r)
    if (i === 7) disk(a, b, radius, W, r)
    else {
      c.beginPath()
      c.arc(a, b, radius, -PI / 2, tau * r - PI / 2)
      stroke(col, 4 * k, r)
      if (active) {
        c.beginPath()
        c.arc(a, b, radius + 2, 0, tau)
        stroke(Y, 6 * k, active)
      }
      put(
        ops[i],
        a,
        b,
        k * (i < 4 ? 57 : 64),
        t,
        ink ? starting[i] + 0.29 : -3,
        ink ? starting[i] + 1.36 : -2
      )
    }
  }
  return p
}
function net(t, x, y, k, progress = 5, back = 0) {
  const sizes = [3, 5, 4, 4, 1],
    colors = [C, G, G, G, W]
  const pos = sizes.map((n, i) =>
    Array.from({ length: n }, (_, j) => [x + (i - 2) * 248 * k, y + (j - (n - 1) / 2) * 102 * k])
  )
  for (let i = 1; i < pos.length; i++) {
    const f = E(progress, i - 1, i),
      b = E(back, 4 - i, 5 - i)
    for (const [x, y] of pos[i - 1])
      for (const [u, v] of pos[i]) {
        line(x, y, mix(x, u, f), mix(y, v, f), i === 1 ? Y : M, 2.65 * k, 0.78 * f)
        if (b) line(u, v, mix(u, x, b), mix(v, y, b), P, 3.6 * k, b)
      }
  }
  for (const [i, pts] of pos.entries())
    for (const [x, y] of pts) {
      const a = E(progress, i - 0.38, i + 0.1)
      disk(x, y, 29 * k, K, a)
      c.beginPath()
      c.arc(x, y, 25 * k, 0, tau)
      stroke(colors[i], 5 * k, a)
      disk(x, y, 13 * k, P, E(back, 4 - i, 4.43 - i))
    }
}
const sumLoss = 'J theta eq avg sum Ji theta'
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
  circuit,
  net,
  sumLoss
}
