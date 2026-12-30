'use strict'
// All times are from this season's class, initially from its cue sheet.
// A fractional cue is a fraction of that utterance, not of the gap following it.
const api = require('../../L10/acts/bound.cjs')
const times = require('./times.json')
const {
  T,
  c,
  W,
  Y,
  C,
  G,
  L,
  B,
  O,
  P,
  M,
  R,
  mix,
  E,
  win,
  scope,
  line,
  disk,
  arrow,
  stroke,
  curve,
  tip,
  put,
  row,
  item,
  render,
  eq,
  move,
  bounds,
  under,
  mark,
  note,
  frame,
  init: load
} = api
const { cos, sin, PI, abs, min, max, hypot, floor } = Math
const common = {
  rl0: ['s_0', C, 0.08],
  rl1: ['s_1', C, 0.08],
  rl2: ['s_2', C, 0.08],
  sf: ['s_T', C, 0.08],
  sm: ['s_{T-1}', C, 0.08],
  st: ['s_t', C, 0.08],
  a0: ['a_0', Y, 0.08],
  a1: ['a_1', Y, 0.08],
  am: ['a_{T-1}', Y, 0.08],
  at: ['a_t', Y, 0.08],
  ap: ['a_{t+1}', Y, 0.08],
  pol: [T`\pi_\theta`, Y, 0.08],
  act: [T`\pi_\theta(a_t\!\mid\!s_t)`, Y],
  traj: [T`\tau`, W],
  rets: [T`\eta(\theta)`, W],
  Epol: [T`\mathbb E_{\tau\sim\pi_\theta}`, W, 0.1],
  Epa: [T`\mathbb E_{a_t\sim\pi_\theta(\cdot\mid s_t)}`, W, 0.15],
  EE: [T`\mathbb E`, W],
  nar: [T`\nabla_\theta`, P, 0.02],
  score: [T`\nabla_\theta\log\pi_\theta(a_t\!\mid\!s_t)`, P],
  wt: [T`\gamma^t`, L, -0.08],
  reward: [T`R(s_t,a_t)`, G],
  ret: [T`R(\tau)`, G],
  sumt: [T`\sum_{t=0}^{T-1}`, W],
  rsum: [T`\sum_{t=0}^{T-1}\gamma^t R(s_t,a_t)`, G],
  bigl: [T`\biggl[`, W],
  bigr: [T`\biggr]`, W],
  logp: [T`\log\pi_\theta(a_t\!\mid\!s_t)`, Y],
  lls: [T`\sum_{t=0}^{T-1}\log\pi_\theta(a_t\!\mid\!s_t)`, Y],
  ltr: [T`\nabla_\theta\sum_{t=0}^{T-1}\log\pi_\theta(a_t\!\mid\!s_t)`, P],
  alg: [T`\mathrm{PPO}`, Y],
  alg2: [T`\mathrm{CISPO}`, C],
  rlver: [T`\mathrm{RLVR}`, G],
  rr: [T`r_t(\theta)`, C],
  ahat: [T`\hat A_t`, Y],
  epsl: [T`1-\epsilon_{\rm low}`, L],
  epsh: [T`1+\epsilon_{\rm high}`, L]
}
async function init(extra = {}) {
  await load({ ...common, ...extra })
}
function at(i) {
  if (i < 1) return -1
  const j = floor(i),
    p = times[j - 1]
  if (!p) throw Error('No cue ' + i)
  return mix(p[0], p[1], i - j) / 60
}
// Open only the two gaps beside an annotated expression. The original
// spacing is restored before the next algebraic step.
function room(list, i, j, t, a, b, left, right, dt = 0.64) {
  const u = win(t, a, b, dt)
  if (u > 0) for (const [n, p] of list.entries()) p.x += u * (n < i ? -left : n > j ? right : 0)
}
function use(t) {
  const r = (a, b) => E(t, at(a), at(b))
  const alpha = (a, b, sec = 0.6) => win(t, at(a), at(b), sec)
  const wr = (key, x, y, s, a, b, f = 1) => put(key, x, y, s, t, at(a), at(b), f)
  const run = (keys, x, y, s, a, b, f = 1, width = 1690) => eq(keys, x, y, s, t, at(a), at(b), f, width)
  function draw(parts, spans, f = 1) {
    if (parts.length !== spans.length) throw Error('unequal stamp count ' + parts.map(p => p.k))
    for (let i = 0; i < parts.length; i++) {
      const stamp = spans[i]
      if (!stamp) continue
      const [a, b] = Array.isArray(stamp) ? stamp : [stamp, stamp + 0.58]
      item(parts[i], t, at(a), at(b), f)
    }
    return parts
  }
  const words = (s, x, y, n, col, a, b, f = 1) => note(s, x, y, n, col, t, at(a), at(b), f)
  const below = (obj, a, b, col = Y) => under(obj, t, at(a), at(b), col)
  const rim = (obj, a, b, col = Y, pad = 16) => mark(obj, t, at(a), at(b), col, pad)
  const rect = (obj, a, b, col = Y, pad = 19) => frame(obj, t, at(a), at(b), col, pad)
  return { r, alpha, wr, run, draw, words, below, rim, rect }
}
// Match old terms to the next line. The stable symbols are drawn exactly once.
function pass(from, to, u, indices, curves = {}, A = 1) {
  const left = new Set(),
    right = new Set()
  for (const [i, j] of indices) {
    const p = from[i],
      q = to[j]
    if (p.k !== q.k || left.has(i) || right.has(j)) throw Error('ambiguous hand-off ' + i + ' ' + j)
    left.add(i)
    right.add(j)
    move(p, q, u, curves[i] || 0, A)
  }
  from.forEach((p, i) => {
    if (!left.has(i)) item(p, 1, -1, 0, A * (1 - E(u, 0, 0.35)))
  })
  to.forEach((p, j) => {
    if (!right.has(j)) item(p, u, 0.55, 0.995, A)
  })
}
// When replacing an interior factor, clear the outgoing ink before closing
// the brackets. Write the new factor only once the brackets have made room.
function replaceTerms(from, to, u, indices, curves = {}, A = 1) {
  const v = E(u, 0.12, 0.85)
  for (const [i, j] of indices) {
    if (from[i].k !== to[j].k) throw Error('unmatched symbol')
    move(from[i], to[j], v, curves[i] || 0, A)
  }
  from.forEach((p, i) => {
    if (!indices.some(pair => pair[0] === i)) item(p, 1, -1, 0, A * (1 - E(u, 0, 0.17)))
  })
  to.forEach((p, j) => {
    if (!indices.some(pair => pair[1] === j)) item(p, u, 0.83, 0.995, A)
  })
}
function spline(pts, u, col, width = 4, A = 1) {
  if (u <= 0.001) return
  curve(pts, col, width, A, u)
  if (u > 0.085) tip(pts, col, 15, A, u)
}
module.exports = { ...api, init, at, use, room, pass, replaceTerms, spline }
