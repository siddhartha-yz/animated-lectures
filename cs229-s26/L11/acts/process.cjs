// Times are keyed to the local Spring 2026 VTT, never to the older edit.
// A fractional cue number specifies a position *within its own utterance*.
// Source verification may override those clocks after real board review.
'use strict'
const api = require('../../L10/acts/bound.cjs')
const times = require('./times.json')
const {
  c,
  T,
  W,
  Y,
  B,
  C,
  G,
  L,
  O,
  M,
  R,
  K,
  P,
  mix,
  E,
  win,
  pulse,
  scope,
  line,
  arrow,
  brace,
  disk,
  stroke,
  label,
  init: load,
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
  plot,
  curve,
  tip
} = api
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const common = {
  x0: ['x_0', G, 0.08],
  x1: ['x_1', W, 0.08],
  x2: ['x_2', W, 0.08],
  xt: ['x_t', W, 0.08],
  xp: ['x_{t-1}', W, 0.08],
  xpp: ['x_{t-2}', W, 0.08],
  xn: ['x_{t+1}', W, 0.08],
  xT: ['x_T', C, 0.08],
  xP: ['x_{T-1}', W, 0.08],
  xPP: ['x_{T-2}', W, 0.08],
  data: ['p_{\\rm data}', G, 0.1],
  sim: ['\\sim', W],
  pth: ['p_\\theta', Y, 0.08],
  qq: ['q', C, 0.09],
  theta: ['\\theta', Y, -0.06],
  pstep: ['p_\\theta(x_{t-1}\\mid x_t)', Y],
  qstep: ['q(x_t\\mid x_{t-1})', C],
  qrev: ['q(x_{t-1}\\mid x_t)', C],
  pc: ['p_\\theta(x_0\\mid x_1)', Y],
  qc: ['q(x_1\\mid x_0)', C],
  pfin: ['p_\\theta(x_{T-1}\\mid x_T)', Y],
  qfin: ['q(x_T\\mid x_{T-1})', C],
  normal: ['\\mathcal N(0,I)', C],
  nrm: ['\\mathcal N', W],
  I: ['I', W],
  sep: [',', W, 0.19],
  bar: ['\\mid', W],
  bet: ['\\beta_t', P, 0.07],
  alp: ['\\alpha_t', G, 0.09],
  alpha: ['\\alpha', G],
  alph: ['\\bar\\alpha_t', G],
  eps: ['\\epsilon_t', L, 0.1],
  noise: ['\\hat\\epsilon_t', L, 0.02],
  sbe: ['\\sqrt{\\beta_t}', P],
  sal: ['\\sqrt{\\alpha_t}', G, -0.08],
  sa: ['\\sqrt{1-\\beta_t}', G, -0.07],
  sbr: ['\\sqrt{\\bar\\alpha_t}', G, -0.07],
  sremain: ['\\sqrt{1-\\bar\\alpha_t}', L, -0.07],
  mu: ['\\mu_\\theta(x_t,t)', Y],
  sg: ['\\sigma_t^2', L],
  ttime: ['t', W],
  bigT: ['T', C],
  question: ['?', Y],
  fwd: ['x_0,\\ldots,x_T', W],
  upto: ['x_{1:T}', W, 0.1],
  full: ['x_{0:T}', W, 0.08]
}
async function init(extra = {}) {
  await load({ ...common, ...extra })
}
function at(i) {
  if (i < 1) return -1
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
module.exports = { ...api, init, at, view, bezier, frac, transit, seeded, gauss }
