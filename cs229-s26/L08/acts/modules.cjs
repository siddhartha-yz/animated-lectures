'use strict'
// L08 Spring 2026, time in seconds of the original recording.
// A single forward edge with its pullback, reused in the chain and the schedule.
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
  amber = '#FFA443'
const token = k => 'bwd8' + k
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
const specs = {}
const atoms = {
  z: ['z', C],
  x: ['x', C],
  u: ['u', W],
  J: ['J', W],
  g: ['g', G],
  f: ['f', G],
  sig: ['\\sigma', G],
  th: ['\\theta', Y],
  b: ['b', L],
  ma: ['W', Y],
  mm: ['\\mathrm{MM}', Y],
  ln: ['\\mathrm{LayerNorm}', G],
  o: ['(', W],
  c: [')', W],
  eq: ['=', W],
  in: ['\\in', W],
  rm: ['\\mathbb R^m', C],
  rn: ['\\mathbb R^n', W],
  r: ['\\mathbb R', W],
  comma: [',', W],
  to: ['\\to', W],
  dots: ['\\cdots', W],
  vd: ['\\vdots', W],
  plus: ['+', W],
  B: ['B', P],
  times: ['\\times', W],
  dt: ['\\partial J/\\partial\\theta', P]
}
for (let k of ['u', 'z', 'x', 'u1', 'u2', 'u3', 'uk', 'th1', 'th2', 'th3', 'thk']) {
  const v = k.replace('th', '\\theta').replace(/([123k])$/, '_$1')
  if (!atoms[k]) atoms[k] = [v, k.startsWith('th') ? Y : W]
  atoms['d' + k] = ['\\frac{\\partial J}{\\partial ' + v + '}', P]
}
for (let j of [1, 2, 3]) {
  atoms['f' + j] = ['f_' + j, G]
  atoms['m' + j] = ['m_' + j, G]
}
async function init(letters = {}, equations = {}) {
  Object.assign(atoms, letters)
  Object.assign(specs, equations)
  for (const [id, parts] of Object.entries(specs))
    if (!book.has(token(id + ':' + parts[0][0])))
      await prep(
        token(id),
        parts.map(([k, latex]) => '\\class{' + k + '}{' + latex + '}').join(''),
        Object.fromEntries(parts.map(([k, _, color]) => [k, color]))
      )
  for (const [k, [s, col]] of Object.entries(atoms)) if (!book.has(token(k))) await prep(token(k), s, col)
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
function pen(x, y, u, v, t, start, d, col, w = 4, head = 0, a = 1) {
  const p = E(t, start, start + d)
  if (!p) return
  const end = [mix(x, u, p), mix(y, v, p)]
  if (head && p > 0.08) arrow(x, y, ...end, col, w, a, head)
  else line(x, y, ...end, col, w, a)
}
function timed(t, x, y, s, seq, starts, d = 1, a = 1, g = 0.19) {
  const q = layout(x, y, s, seq, g)
  q.forEach((o, i) => ink(o, t, starts[i], Array.isArray(d) ? d[i] : d, a))
  return q
}
function block(t, x, y, w, h, key, col, start, size, opacity = 1) {
  const p = E(t, start, start + 0.66)
  if (!p) return
  scope(opacity, () => {
    box(x - w / 2, y - h / 2, w, h, K, p, 14)
    scope(p, () => {
      c.beginPath()
      if (p < 1) c.setLineDash([2 * p * (w + h), 2 * (w + h) + 5])
      c.roundRect(x - w / 2, y - h / 2, w, h, 14)
      stroke(col, 4.4)
    })
    if (key) glyph(key, x, y, size, t, start + 0.48, 0.88)
  })
}
function step(t, x, y, u, v, a = 0, d = 0.85, col = light, w = 4, alpha = 1) {
  pen(x, y, u, v, t, a, d, col, w, 17, alpha)
}
function bracket(x, y, w, h, t, a, d = 1.15, col = light) {
  for (let i of [-1, 1]) {
    let X = x + i * w * 0.5,
      Y = y - h * 0.5
    pen(X - i * 22, Y, X, Y, t, a, 0.2, col)
    pen(X, Y, X, Y + h, t, a + 0.17, d * 0.67, col)
    pen(X, Y + h, X - i * 22, Y + h, t, a + 0.17 + d * 0.67, 0.22, col)
  }
}
function edge(t, q, a = 0, d = 0.77, col = light, w = 4, alpha = 1) {
  const p = E(t, a, a + d)
  curve(q, col, w, alpha, p)
  if (p > 0.1) tip(q, col, 17, alpha, p)
}
function local(t) {
  const X = 620,
    Y0 = 1284
  const s = E(t, 1593, 1596.51)
  const y1 = mix(781, 704, s),
    y2 = mix(503, 225, s),
    ym = (y1 + y2) * 0.5
  glyph('z', X, y1, 85, t, 1561.5, 0.72)
  step(t, X, y1 - 47, X, ym + 68, 1562.14)
  block(t, X, ym, 167, 110, 'g', G, 1562.84, 72)
  step(t, X, ym - 63, X, y2 + 51, 1564)
  glyph('u', X, y2, 84, t, 1564.48, 0.83)
  glyph('du', Y0, y2, 83, t, 1589.94, 2.8)
  step(t, Y0, y2 + 128, Y0, y1 - 124, 1594.88, 1.14, P, 5.5)
  glyph('dz', Y0, y1, 83, t, 1596.42, 2.18)
  label('backward', 1517, ym, 59, P, E(t, 1613.6, 1615.24))
  label('forward', 396, ym, 59, G, E(t, 1639.13, 1640.39))
  under(get('g', X, ym, 72), t, 1625.29, 1633, G)
  under(get('z', X, y1, 85), t, 1626.26, 1633, C)
  edge(
    t,
    [
      [X + 83, ym],
      [851, ym],
      [943, ym],
      [Y0 - 33, ym]
    ],
    1624.29,
    1.57,
    G,
    4,
    win(t, 1624.18, 1633)
  )
  edge(
    t,
    [
      [X + 71, y1],
      [912, y1],
      [949, ym + 54],
      [Y0 - 35, ym + 22]
    ],
    1626.46,
    1.25,
    C,
    4,
    win(t, 1626.46, 1633)
  )
}
module.exports = {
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
  arrow,
  PI,
  cos,
  sin,
  exp,
  min,
  max,
  abs,
  V,
  light,
  amber,
  token,
  glyph,
  Eq,
  span,
  scribble,
  under,
  track,
  dashed,
  trace,
  at,
  poly,
  outline,
  init,
  get,
  ink,
  layout,
  row,
  move,
  pen,
  timed,
  step,
  block,
  bracket,
  edge,
  local
}
