'use strict'
// Tengyu Ma, Spring 2026, lecture 13. Shared coordinates, Write and geometry.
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
  ge: [T`\geq`, W]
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
const key = k => 'rep13_' + k
async function load(extra = {}) {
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

const { floor, sqrt, log } = Math
const times = require('./times.json')
function at(i) {
  if (i < 1) return -1
  if (i > 1223) return 3700
  const n = floor(i),
    v = times[n - 1]
  if (!v) throw Error('Missing cue ' + i)
  return mix(v[0], v[1], i - n) / 60
}
function view(t) {
  const fade = (i, j, s = 0.67) => win(t, at(i), at(j), s)
  const u = (i, j = i + 0.82) => E(t, at(i), at(j))
  const add = (keys, x, y, s, a = -1, b = 1, A = 1, w = 1678) => eq(keys, x, y, s, t, at(a), at(b), A, w)
  const draw = (key, x, y, s, a = -1, b = 1, A = 1) => put(key, x, y, s, t, at(a), at(b), A)
  const timed = (keys, x, y, s, arr, A = 1, w = 1660) => {
    const parts = row(keys, x, y, s, w)
    parts.forEach((p, i) => {
      const v = arr[i]
      if (v === undefined) throw Error('Missing cue for ' + keys + ' at ' + i)
      const [a, b] = Array.isArray(v) ? v : [v, v + 0.61]
      item(p, t, at(a), at(b), A)
    })
    return parts
  }
  const txt = (str, x, y, s, col, a, b, A = 1) => note(str, x, y, s, col, t, at(a), at(b), A)
  const box = (p, a, b, col = R, d = 14) => frame(p, t, at(a), at(b), col, d)
  const circle = (p, a, b, col = R, d = 13) => mark(p, t, at(a), at(b), col, d)
  const hl = (p, a, b, col = Y) => under(p, t, at(a), at(b), col)
  const span = (a, b, fn, s = 0.67) => {
    if (t >= at(a) && t <= at(b)) scope(fade(a, b, s), fn)
  }
  return { fade, u, add, draw, timed, txt, box, circle, hl, span }
}
function bezier(x, y, u, v, r, col, h = 0, A = 1) {
  if (r <= 0) return
  const d = hypot(v - y, u - x)
  if (d < 0.1) return
  const dx = ((v - y) * h) / d,
    dy = ((x - u) * h) / d
  const z = [
    [x, y],
    [mix(x, u, 0.35) + dx, mix(y, v, 0.35) + dy],
    [mix(x, u, 0.7) + dx, mix(y, v, 0.7) + dy],
    [u, v]
  ]
  curve(z, col, 4.4, A, r)
  if (r > 0.1) tip(z, col, 15, A, r)
}
function frac(t, x, y, s, n, d, start, end, A = 1, w = 1180) {
  const U = row(n, x, y - 0.79 * s, s, w),
    D = row(d, x, y + 0.81 * s, s, w)
  const width = max(bounds(U).w, bounds(D).w) + 0.32 * s
  const a = at(start),
    b = at(end)
  render(U, t, a, mix(a, b, 0.54), A)
  const p = E(t, mix(a, b, 0.34), mix(a, b, 0.57))
  line(x - width / 2, y, x + width * (p - 0.5), y, W, 3.3, p * A)
  render(D, t, mix(a, b, 0.47), b, A)
  return { U, D, w: width, x, y, h: 2.85 * s }
}
function transit(a, b, r, match, bends = {}) {
  const from = new Set(match.map(v => v[0])),
    to = new Set(match.map(v => v[1]))
  a.forEach((p, j) => {
    if (!from.has(j)) item(p, 1, -2, -1, 1 - E(r, 0, 0.38))
  })
  b.forEach((p, j) => {
    if (!to.has(j)) item(p, r, 0.56, 1)
  })
  for (const [i, j] of match) move(a[i], b[j], r, bends[i] || 0)
}
function seeded(seed) {
  let n = seed
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0
    return (n + 0.5) / 4294967296
  }
}
function gauss(rng) {
  return sqrt(-2 * log(rng())) * cos(2 * PI * rng())
}
const common = {
  x: ['x', C],
  z: ['z', O],
  y: ['y', P, 0.09],
  yi: ['y^{(i)}', P, 0.06],
  theta: ['\\theta', Y],
  phi: ['\\phi_\\theta', Y, 0.07],
  px: ['\\phi_\\theta(x)', G],
  pz: ['\\phi_\\theta(z)', O],
  py: ['\\phi_\\theta(y)', P],
  dim: ['\\mathbb R^m', W, -0.09],
  map: ['\\mapsto', M],
  ww: ['W', Y, -0.07],
  soft: ['\\operatorname{softmax}', W],
  xh: ['\\hat x', C, -0.12],
  xt: ['\\tilde x', L, -0.12],
  zh: ['\\hat z', O, -0.12],
  ph: ['\\phi_\\theta(\\hat x)', C],
  pt: ['\\phi_\\theta(\\tilde x)', L],
  pzh: ['\\phi_\\theta(\\hat z)', O],
  ba: ['B', Y],
  twob: ['2B', Y],
  n: ['n', W],
  ii: ['i', C],
  jj: ['j', L],
  sim: ['\\sim', W],
  arr: ['\\longrightarrow', M],
  query: ['q', C],
  pq: ['\\phi_\\theta(q)', C],
  d1: ['d_1', G, 0.08],
  di: ['d_i', G, 0.08],
  dn: ['d_N', G, 0.09],
  D: ['\\mathcal D', G],
  dseq: ['\\{d_1,\\ldots,d_N\\}', G]
}
async function init(extra = {}) {
  await load({ ...common, ...extra })
}
function dot(x, y, col = C, r = 11, A = 1) {
  if (r <= 0 || A <= 0) return
  disk(x, y, r + 2.6, K, A)
  disk(x, y, r, col, A)
}
function dash(x, y, u, v, col = M, w = 3.4, A = 1) {
  scope(A, () => {
    c.setLineDash([10, 8])
    line(x, y, u, v, col, w)
  })
}
function lerp(a, b, r) {
  return a.map((p, i) => mix(p, b[i], r))
}
function plus(a, b, f = 1) {
  return a.map((p, i) => p + f * b[i])
}
function trace(a, b, k, col, w = 5, A = 1) {
  if (k <= 0) return
  line(...a, ...lerp(a, b, k), col, w, A)
}
function ray(a, b, p, col, w = 5, r = 16, A = 1) {
  if (p <= 0) return
  arrow(...a, ...lerp(a, b, p), col, w, A, r)
}
function circ(x, y, r, k, col, w = 4, A = 1) {
  if (r <= 0 || k <= 0) return
  c.beginPath()
  c.arc(x, y, r, -PI / 2, -PI / 2 + 2 * PI * k)
  stroke(col, w, A)
}
function boxGrid(x, y, w, h, n, m, a, col = '#98AAB9', width = 2.4) {
  for (let j = 0; j <= n; j++) trace([x + (w * j) / n, y], [x + (w * j) / n, y + h], a, col, width, a)
  for (let j = 0; j <= m; j++) trace([x, y + (h * j) / m], [x + w, y + (h * j) / m], a, col, width, a)
}
function network(x, y, w, s, p = 1, hold = 1, vec = true) {
  const nodes = [3, 5, 6, 6, 5, 4],
    batch = []
  scope(hold, () => {
    for (let [i, n] of nodes.entries()) {
      const xx = x + (w * i) / (nodes.length - 1)
      const pts = Array.from({ length: n }, (_, j) => [xx, y + s * (j - (n - 1) / 2)])
      const k = E(p, 0.133 * i, 0.33 + 0.133 * i)
      if (k > 0 && i > 0) for (let a of batch[i - 1]) for (let b of pts) trace(a, b, k, C, 2, 0.61)
      batch.push(pts)
    }
    for (let [i, pts] of batch.entries()) {
      const k = E(p, 0.133 * i, 0.33 + 0.133 * i)
      for (let pt of pts)
        dot(...pt, i === 0 ? C : i === nodes.length - 1 && vec ? G : Y, Math.max(10, s * 0.196) * k)
    }
  })
  return batch
}
function amp(t, a, b, x = 1) {
  return E(t, at(a), at(b)) * x
}
function lineWords(t, a, b, str, x, y, s, col, opacity = 1) {
  const w = stage.textFont(s)
  c.save()
  c.font = w
  let width = c.measureText(str).width
  c.restore()
  note(str, x, y, s, col, t, at(a), at(b), opacity)
  return { x, y, s, w: width, h: s * 0.77 }
}
module.exports = {
  ...stage,
  M,
  R,
  O,
  init,
  at,
  view,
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
  bezier,
  frac,
  transit,
  seeded,
  gauss,
  dot,
  dash,
  lerp,
  plus,
  trace,
  ray,
  circ,
  boxGrid,
  network,
  amp,
  lineWords
}
// Orthographic projection of a schematic embedding space. No data values.
function space(x, y, r, a = 0.28, alt = 0.35, draw = 1) {
  const center = [x, y]
  const pt = (u, v, w = 0) => [
    x + r * (u * cos(a) - v * sin(a)),
    y + r * ((u * sin(a) + v * cos(a)) * sin(alt) - w * cos(alt))
  ]
  for (let i = 0; i <= 6; i++) {
    let q = i / 3 - 1
    trace(pt(-1, q), pt(1, q), draw, '#587990', 1.9, 0.67 * draw)
    trace(pt(q, -1), pt(q, 1), draw, '#587990', 1.9, 0.67 * draw)
  }
  for (let [u, v, w] of [
    [1.13, 0, 0],
    [0, 1.16, 0],
    [0, 0, 1.03]
  ])
    ray(center, pt(u, v, w), draw, M, 3.4, 14, draw)
  const dot3 = (u, v, w, col, k = 1, r = 12) => {
    let q = pt(u, v, w),
      p = pt(u, v)
    dash(...p, ...q, col, 2.9, 0.95 * k)
    dot(...p, col, 5.5, k)
    dot(...q, col, r, k)
    return q
  }
  return { pt, dot3, center }
}
function classifier(x, y, scale, p = 1, head = 1, active = 1) {
  const xx = x + 635 * scale,
    f = E(p, 0.49, 1)
  network(x, y, 635 * scale, 72 * scale, p, active)
  scope(head, () => {
    let l = [xx + 47 * scale, y],
      r = [xx + 260 * scale, y]
    ray(l, r, f, Y, 5, 14)
    put('ww', (l[0] + r[0]) / 2, y - 52 * scale, 63 * scale, 1, -2, -1, f)
    for (let j = 0; j < 5; j++) dot(xx + 301 * scale, y + (j - 2) * 61 * scale, P, 12 * scale, f)
  })
  return [xx, y]
}
function branches(t, head, x = 507, y = 446, s = 1) {
  const { u } = view(t)
  const end = classifier(x, y, s, 1, head)
  put('x', x - 93 * s, y, 69 * s)
  put('px', end[0], y + 205 * s, 69 * s)
  return end
}
module.exports = { ...module.exports, space, classifier, branches }
