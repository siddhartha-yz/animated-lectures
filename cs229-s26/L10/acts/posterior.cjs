'use strict'
// Spring 2026 L10. The same terms are kept on the screen as generic EM
// specializes to the two-component Gaussian example.
const api = require('./bound.cjs')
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
const { bell, scatter, pts } = require('../../L09/acts/gmm.cjs')
const terms = {
  q: ['Q', C, -0.06],
  qi: [T`Q^{(i)}`, C, -0.14],
  qz: [T`Q(z)`, C],
  qiz: [T`Q^{(i)}(z)`, C, -0.08],
  pos: [T`P(z\mid x;\theta)`, G],
  px: [T`P(x;\theta)`, G],
  pzt: [T`P(x,z;\theta)`, W],
  sumz: [T`\sum_z`, W, 0.18],
  sumi: [T`\sum_{i=1}^n`, W, 0.1],
  psum: [T`\sum_{j=1}^k`, W, 0.11],
  pai: [T`P`, W, -0.06],
  bar: [T`\mid`, W],
  sc: [';', W, 0.15],
  ees: [T`\mathrm{E\text{-}step}`, G],
  mms: [T`\mathrm{M\text{-}step}`, Y],
  idx: [T`i=1,\ldots,n`, W],
  jd: [T`j=1,\ldots,k`, Y],
  wx: [T`w_j^{(i)}`, G],
  zj: [T`z^{(i)}=j`, P, -0.08],
  pzj: [T`P(z^{(i)}=j)`, P, -0.06],
  pzix: [T`P(z^{(i)}=j\mid x^{(i)};\theta^{(t)})`, G, -0.07],
  es: [T`\operatorname{ELBO}`, C],
  freq: [T`\phi`, P],
  ms: [T`\mu`, Y],
  sig: [T`\sigma`, L],
  dk: ['k', Y],
  fj: [T`\phi_j`, P, 0.09],
  fj1: [T`\phi_1`, C, 0.1],
  fj2: [T`\phi_2`, R, 0.1],
  m1: [T`\mu_1`, C, 0.08],
  m2: [T`\mu_2`, R, 0.08],
  s1: [T`\sigma_1`, C, 0.08],
  s2: [T`\sigma_2`, R, 0.08],
  c1: ['1', C],
  c2: ['2', R],
  fifty: [T`0.5`, C],
  fifty2: [T`0.5`, R],
  sixty: [T`0.6`, C],
  forty: [T`0.4`, R]
}
async function init(extra = {}) {
  await load({ ...terms, ...extra })
}
function scheduled(seq, x, y, s, t, clock, cut = 1.1, a = 1, w = 1670) {
  const z = row(seq, x, y, s, w)
  z.forEach((p, j) => item(p, t, clock[j], clock[j] + (Array.isArray(cut) ? cut[j] : cut), a))
  return z
}
function arc(t, x, y, u, v, start, dur, col, k = 0, A = 1) {
  const r = E(t, start, start + dur),
    h = Math.hypot(v - y, u - x)
  if (!r || h < 0.1) return
  const dx = ((v - y) * k) / h,
    dy = ((x - u) * k) / h
  const path = [
    [x, y],
    [mix(x, u, 0.36) + dx, mix(y, v, 0.36) + dy],
    [mix(x, u, 0.74) + dx, mix(y, v, 0.74) + dy],
    [u, v]
  ]
  curve(path, col, 4.3, A, r)
  if (r > 0.12) tip(path, col, 14, A, r)
}
function pair(t, x, y, s, start, duration, A = 1, w = 1370) {
  const left = row('qiz eq pai left zi bar xi sc tt right', x, y, s, w)
  const z = win(t, 1748.41, 1755.13, 1.07) + win(t, 1814.27, 1819.85, 1.05)
  const q = win(t, 1759.92, 1766.61, 1.04) + win(t, 1842.81, 1851.95, 1.13)
  const theta = win(t, 2404.11, 2412.14, 1.12)
  left.forEach((p, i) => {
    p.x +=
      z * (i < 4 ? -28 : i > 4 ? 28 : 0) + q * (i === 0 ? -19 : 3) + theta * (i < 8 ? -23 : i > 8 ? 29 : 3)
  })
  return render(left, t, start, start + duration, A)
}
function steps(t, x, y, s, a = -10, b = -5, A = 1, gap = 179, w = 1120) {
  const s1 = put('ees', x - 671, y, s, t, a, a + 1, A)
  const s2 = put('mms', x - 671, y + gap, s, t, b, b + 1, A)
  const e = pair(t, x + 126, y, s, a + 0.16, 2.84, A, w)
  const m = eq('tn eq arg low', x + 126, y + gap, s, t, b + 0.21, b + 2.93, A, w)
  return { s1, s2, e, m }
}
function ratio(t, x, y, s, up, down, a, b, A = 1, width = 0) {
  const r = E(t, a, a + (b - a) * 0.54)
  const U = row(up, x, y - 0.64 * s, s),
    V = row(down, x, y + 0.65 * s, s)
  const w = width || Math.max(bounds(U).w, bounds(V).w) + s * 0.34
  render(U, t, a, mix(a, b, 0.54), A)
  line(x - w / 2, y, x - w / 2 + r * w, y, W, 3.3, A * r)
  render(V, t, mix(a, b, 0.47), b, A)
  return { U, V, w, h: 2.48 * s, x, y }
}
module.exports = { ...api, init, scheduled, arc, pair, steps, ratio, bell, scatter, pts }
