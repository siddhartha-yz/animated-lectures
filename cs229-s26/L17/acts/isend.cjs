'use strict'
// Both identities share the same p, q and f colours. Lecture 20, 2132.27 s.
const {
  T,
  W,
  Y,
  L,
  G,
  C,
  E,
  win,
  scope,
  init: load,
  put,
  item,
  row,
  move,
  render,
  under,
  line
} = require('./policy.cjs')
const { terms: fromG } = require('./ratios.cjs')
const terms = {
  ...fromG,
  epf: [T`\mathbb E_{x\sim p_\theta}`, Y, 0.16],
  eqf: [T`\mathbb E_{x\sim q_\theta}`, L, 0.16],
  pf: [T`p_\theta(x)`, Y],
  qf: [T`q_\theta(x)`, L],
  ff: [T`f(x)`, G],
  fracf: [T`\frac{p_\theta(x)}{q_\theta(x)}`, C],
  wtx: [T`\gamma^t`, L, -0.062]
}
const upper = 'Snew bigl Aold bigl ratR wtx reward bigr bigr'
const lower = 'epf lsq ff rsq eq eqf bigl fracf ff bigr'
const policyLine = (y = 239, s = 87) => row(upper, 960, y, s, 1705)
const isLine = (y = 625, s = 95) => row(lower, 960, y, s, 1580)
async function init() {
  await load(terms)
}
// Draw numerators and denominators independently for Write and cancellation.
function pieces(p, k1, k2) {
  const s = p.s * 0.88
  const a = row(k1, p.x, p.y - 0.72 * s, s)[0],
    b = row(k2, p.x, p.y + 0.72 * s, s)[0]
  const w = Math.max(a.w, b.w) + 0.16 * s
  return { a, b, w }
}
function ratio(p, k1, k2) {
  const { a, b, w } = pieces(p, k1, k2)
  item(a)
  item(b)
  line(p.x - w / 2, p.y, p.x + w / 2, p.y, C, 4)
  return { a, b, w }
}
function over(p, t) {
  const y = p.y - p.h / 2 - 14
  line(p.x - p.w / 2, y, p.x + p.w * (E(t, 2134.67, 2135.59) - 0.5), y, Y, 4, win(t, 2134.67, 2136.89, 0.48))
}
function endPolicy(t, alpha = 1, dy = 0) {
  scope(alpha, () => {
    const ps = policyLine(239 + dy)
    ps.forEach((p, i) => {
      if (i !== 4) item(p)
    })
    const { a, b } = ratio(ps[4], 'numR', 'denR')
    over(a, t)
    under(b, t, 2136.88, 2138.68, L)
    under(ps[2], t, 2138.21, 2140.09, L)
  })
}
function endIS(t, alpha = 1, dy = 0) {
  scope(alpha, () => {
    const ps = isLine(625 + dy)
    ps.forEach((p, i) => {
      if (i !== 7) item(p)
    })
    const { a, b } = ratio(ps[7], 'pf', 'qf')
    over(a, t)
    under(b, t, 2136.88, 2138.68, L)
    under(ps[5], t, 2138.21, 2140.09, L)
  })
}
function drawEnd(t, alpha = 1) {
  endPolicy(t, alpha)
  endIS(t, alpha)
}
module.exports = { terms, init, policyLine, isLine, pieces, ratio, endPolicy, endIS, drawEnd, draw: drawEnd }
