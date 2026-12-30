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
  S: ['S', C],
  A: ['A', Y],
  s: ['s', C, 0.09],
  a: ['a', Y, 0.09],
  st: ['s_t', C, 0.12],
  at: ['a_t', Y, 0.12],
  s0: ['s_0', C, 0.12],
  s1: ['s_1', C, 0.12],
  s2: ['s_2', C, 0.12],
  a0: ['a_0', Y, 0.12],
  a1: ['a_1', Y, 0.12],
  a2: ['a_2', Y, 0.12],
  sn: ['s_{t+1}', C, 0.12],
  sp: ["s'", C, -0.043],
  PSA: ['P_{sa}', L, 0.117],
  PR: ['P_{sa}(s^\\prime)', L],
  PST: ['P_{s_ta_t}', L, 0.117],
  P0: ['P_{s_0a_0}', L, 0.117],
  P1: ['P_{s_1a_1}', L, 0.117],
  rew: ['R', G],
  rs: ['R(s)', G],
  rt: ['R(s_t)', G],
  r0: ['R(s_0)', G],
  r1: ['R(s_1)', G],
  r2: ['R(s_2)', G],
  gam: ['\\gamma', L, 0.126],
  g2: ['\\gamma^2', L],
  gt: ['\\gamma^t', L],
  t: ['t', W],
  bar: ['\\mid', W],
  pi: ['\\pi', Y, 0.097],
  pis: ['\\pi(s)', Y],
  pol: ['\\pi_\\theta', Y, 0.12],
  policy: ['\\pi_\\theta(a_t\\mid s_t)', Y],
  Vs: ['V^\\pi(s)', C],
  nab: ['\\nabla_\\theta', P, 0.09],
  eta: ['\\eta(\\theta)', W],
  ex: ['\\mathbb E', W],
  theta: ['\\theta', Y, -0.03],
  sum: ['\\sum_t', W, 0.086],
  mul: ['\\cdot', W],
  sim: ['\\sim', W],
  sep: [',', W, 0.21],
  qm: ['?', W],
  colon: [':', W],
  sem: [';', W, 0.07],
  ell: ['\\ldots', W, 0.19]
}
const formula = 'nab eta eq ex lsq left sum nab log policy right mul left sum gt rt right rsq'
function finalRow(x = 960, y = 445, size = 75) {
  return eq(formula, x, y, size, 1, -1, 0, 1, 1705)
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
module.exports = { ...api, formula, finalRow, init, at, view, bezier, frac, transit, seeded, gauss }
