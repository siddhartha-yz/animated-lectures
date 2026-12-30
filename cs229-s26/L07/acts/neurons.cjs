'use strict'
// L07 Spring 2026, time in seconds of the original recording.
// The same glyphs follow the neuron from the first activation to the deep net.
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
const token = k => 'nn7' + k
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
const specs = {
  unit: [
    ['op', '\\operatorname{ReLU}(', B],
    ['w', 'w^\\top', Y],
    ['x', 'x', C],
    ['p', '+', W],
    ['b', 'b', L],
    ['r', ')', B]
  ],
  hx: [
    ['h', 'h_\\theta(', B],
    ['x', 'x', C],
    ['r', ')', B]
  ]
}
const atoms = {
  eq: ['=', W],
  plus: ['+', W],
  minus: ['-', W],
  to: ['\\longrightarrow', W],
  inR: ['\\in\\mathbb R', W],
  inD: ['\\in\\mathbb R^d', W],
  o: ['(', W],
  c: [')', W],
  lo: ['\\big(', W],
  rc: ['\\big)', W],
  dots: ['\\cdots', W],
  vd: ['\\vdots', W],
  comma: [',', W],
  zero: ['0', W],
  one: ['1', W],
  two: ['2', W],
  X: ['X', C],
  x: ['x', C],
  xd: ['x_d', C],
  y: ['y', G],
  a: ['a', B],
  w: ['w', Y],
  b: ['b', L],
  h: ['h_\\theta', B],
  wt: ['w^\\top', Y],
  theta: ['\\theta', Y],
  re: ['\\operatorname{ReLU}', B],
  sig: ['\\sigma', B],
  rd: ['\\mathbb R^d', C],
  rr: ['\\mathbb R', B]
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
function unitIcon(x, y, r, t, a = 0, col = B, p = 1) {
  disk(x, y, r, K, p)
  ring(x, y, r, col, 5 * p, p, E(t, a, a + 0.6))
  pen(x - 0.62 * r, y + 0.24 * r, x - 0.06 * r, y + 0.24 * r, t, a + 0.35, 0.47, col, 6 * p, 0, p)
  pen(x - 0.06 * r, y + 0.24 * r, x + 0.57 * r, y - 0.39 * r, t, a + 0.8, 0.47, col, 6 * p, 0, p)
}
function single(t) {
  const shift = E(t, 2585, 2588.85)
  const line = layout(mix(1250, 960, shift), mix(417, 223, shift), mix(75, 91, shift), 'hx eq unit inR', 0.21)
  ink(line[0], t, 2568.15, 1.77)
  ink(line[1], t, 2569.71, 0.53)
  const z = Eq('unit', t, line[2].x, line[2].y, line[2].size, 1, 2572.24, 0.6, 0.82)
  under(span(z.w, z.x), t, 2576.67, 2581, Y)
  under(span(z.w, z.x, z.p, z.b), t, 2581, 2584.2, L)
  ink(line[3], t, 2584.08, 1.32)
  scope(shift, () => {
    const X = 408,
      D = 928,
      H = 1510,
      M = 558
    glyph('rd', X, M, 93, t, 2586.46, 1.1)
    pen(X + 98, M, D - 138, M, t, 2587.68, 0.96, C, 5, 20)
    unitIcon(D, M, 115, t, 2588)
    pen(D + 138, M, H - 77, M, t, 2589.56, 0.98, B, 5, 20)
    glyph('rr', H, M, 94, t, 2590.39, 1.06)
    under(z.op, t, 2595.37, 2599.24, B)
  })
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
  unitIcon,
  single
}
