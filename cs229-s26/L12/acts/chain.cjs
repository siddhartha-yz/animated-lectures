'use strict'
// Numbered equations refer to the local 2026 edition. Only use the L11
// drawing primitives and palette. No L11 cue clock is used in this lecture.
const stage = require('../../L11/acts/process.cjs')
const { tile } = require('../../L11/acts/samples.cjs')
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
  bezier,
  transit
} = stage
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const common = {
  kl: [T`\mathrm{KL}`, W, -0.06],
  eqv: [T`\equiv`, W],
  div: [T`\Vert`, W],
  p0: [T`p_\theta(x_0)`, Y],
  pT: [T`p_\theta(x_T)`, Y],
  qT: [T`q(x_T\mid x_0)`, C],
  qpost: [T`q(x_{t-1}\mid x_t,x_0)`, C],
  qxt: [T`q(x_t\mid x_0)`, C],
  ptail: [T`p_\theta(x_0\mid x_{1:T})`, Y],
  logp: [T`\log p_\theta(x_0)`, W],
  summ: [T`\sum_{t=2}^T`, W, 0.055],
  summ1: [T`\sum_{t=1}^T`, W, 0.055],
  L0: ['L_0', G, 0.06],
  LL: ['L_{t-1}', P, 0.055],
  LT: ['L_T', C, 0.05],
  evq: [T`\mathbb E_q`, W],
  ab: [T`\tilde\beta_t`, P, -0.06],
  abI: [T`\tilde\beta_t I`, P, -0.03],
  mt: [T`\tilde\mu_t(x_t,x_0)`, C],
  m1: [T`\tilde\mu_1(x_1,x_0)`, C],
  mth1: [T`\mu_\theta(x_1,1)`, Y],
  s1: [T`\sigma_1^2 I`, L, -0.03],
  s1sq: [T`\sigma_1^2`, L, -0.03],
  mul: [T`\frac{1}{2\tilde\beta_t}`, P],
  mul1: [T`\frac{1}{2\sigma_1^2}`, L],
  norm: [T`\lVert`, W],
  sq: [T`\rVert_2^2`, W],
  std: [T`\mathcal N(0,I)`, L],
  no1: [T`\hat\epsilon_1`, L],
  e0: [T`\epsilon`, L],
  eno: [T`\epsilon_\theta(x_t,t)`, Y],
  nht: [T`\hat\epsilon_t`, L],
  scalar: [T`\frac{1}{\sqrt{\alpha_t}}`, G],
  gain: [T`\frac{\beta_t}{\sqrt{1-\bar\alpha_t}}`, P],
  bigl: [T`\Bigl(`, W],
  bigr: [T`\Bigr)`, W],
  T2: [T`t\ge 2`, M],
  T1: [T`t=1`, M],
  Tany: [T`t=1,\ldots,T`, M],
  ct: [T`\mathrm{const}`, M]
}
async function init(extra = {}) {
  await load({ ...common, ...extra })
}
// Reusable mathematical pieces. Keeping the factors separate lets x_t, the
// posterior mean and the learned mean travel between the displayed lines.
const sy = {
  p: 'pstep eq nrm left mu sep abI right',
  q: 'qpost eq nrm left mt sep abI right',
  kl: 'sub summ evq kl left qpost div pstep right',
  end: 'sub kl left qT div pT right',
  start: 'plus evq lsq log ptail rsq',
  loss: 'LL eq evq lsq mul norm mt sub mu sq rsq',
  simplified: 'LL eq evq norm mt sub mu sq',
  noisy: 'xt eq sbr x0 plus sremain nht',
  post: 'mt eq scalar bigl xt sub gain nht bigr',
  predict: 'mu eq scalar bigl xt sub gain eno bigr',
  target: 'LL eq evq norm nht sub eno sq'
}
function sequence(keys, x, y, s, t, clock, A = 1, w = 1672) {
  const arr = row(keys, x, y, s, w)
  if (arr.length !== clock.length)
    throw Error('time count ' + keys + ' ' + arr.length + ' != ' + clock.length)
  arr.forEach((p, j) => {
    const k = clock[j],
      [a, b] = Array.isArray(k) ? k : [k, k + 0.93]
    item(p, t, a, b, A)
  })
  return arr
}
function follow(t, p, q, a, b, col = Y, h = 0, A = 1) {
  const r = E(t, a, b)
  if (r && A) bezier(...p, ...q, r, col, h, A)
}
function surface(x, y, w, h, id, t, a, b, col = G, A = 1) {
  const f = E(t, a, b)
  if (!f || !A) return
  scope(A, () => {
    c.beginPath()
    for (let i = 0; i <= 124; i++) {
      const u = -3.4 + (6.8 * f * i) / 124
      c.lineTo(x + (w * u) / 3.4, y - h * exp(-0.5 * u * u))
    }
    stroke(col, 5)
    const d = E(f, 0.73, 1)
    line(x, y, x, y - h * d, col, 3.3, d)
    if (id) put(id, x, y + 51, 52, t, mix(a, b, 0.61), b + 0.38)
  })
}
function gaussianPair(t, x, y, s, a, b, delta = 1) {
  const u = E(t, a, a + 0.81)
  line(x - 463 * s, y, x + (926 * u - 463) * s, y, M, 3, u)
  surface(x - 110 * s * delta, y, 352 * s, 182 * s, null, t, a, b, C)
  surface(x + 110 * s * delta, y, 352 * s, 182 * s, null, t, a + 0.54, b + 0.54, Y)
}
const coord = [181, 476, 775, 1023, 1283, 1692],
  sig = [1, 0.983, 0.954, 0.77, 0.34, 0]
function strip(t, opt = {}) {
  const {
    x = 960,
    y = 405,
    s = 1,
    forward = 0,
    backward = 0,
    A = 1,
    present = 6,
    showNames = true,
    sel = -3,
    labels = true
  } = opt
  const positions = coord.map(v => x + s * (v - 960))
  scope(A, () => {
    for (let i = 0; i < 6; i++) {
      const v = positions[i],
        a = E(present, i, i + 1),
        sz = 1 + 0.17 * max(0, 1 - abs(sel - i))
      if (i === 3) put('dots', v, y, 78 * s, 1, -1, 0, a)
      else {
        tile(v, y, 208 * s * sz, sig[i], 0, a, i)
        if (showNames) put(['x0', 'x1', 'x2', null, 'xP', 'xT'][i], v, y + 159 * s, 64 * s, 1, -1, 0, a)
      }
      if (i === 0) continue
      const l = positions[i - 1],
        f = E(forward, i - 1, i),
        g = E(backward, 5 - i, 6 - i),
        middle = (l + v) / 2
      const off = min((v - l) / 4, 73 * s)
      if (f > 0) bezier(l + off, y - 123 * s, v - off, y - 123 * s, f, C, 72 * s)
      if (g > 0) bezier(v - off, y + 227 * s, l + off, y + 227 * s, g, Y, 72 * s)
      if (labels && (i === 1 || i === 5)) {
        put(i === 1 ? 'qc' : 'qfin', middle, y - 246 * s, 50 * s, 1, -1, 0, f)
        put(i === 1 ? 'pc' : 'pfin', middle, y + 345 * s, 50 * s, 1, -1, 0, g)
      }
    }
  })
  return positions
}
module.exports = { ...stage, init, tile, sy, sequence, follow, surface, gaussianPair, strip }
