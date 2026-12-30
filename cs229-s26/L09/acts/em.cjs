'use strict'
const km = require('./kmeans.cjs')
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
  tip,
  R,
  O,
  M,
  tau,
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
  frame
} = km
const { initGMM, model1d, bell, scatter, pts } = require('./gmm.cjs')
const sym = {
  zi: ['z^{(i)}', P, -0.09],
  z: ['z', P],
  zj: ['z^{(i)}=j', P, -0.09],
  phi: ['\\phi', P],
  phi1: ['\\phi_1', C, 0.06],
  phi2: ['\\phi_2', R, 0.06],
  phij: ['\\phi_j', P, 0.06],
  phik: ['\\phi_k', P, 0.06],
  phis: ['\\phi_1,\\ldots,\\phi_k', P],
  muj: ['\\mu_j', Y, 0.07],
  muk: ['\\mu_k', Y, 0.07],
  mu: ['\\mu', Y],
  sg: ['\\sigma', L],
  varj: ['\\sigma_j^2', L],
  var: ['\\sigma^2', L],
  params: ['\\phi,\\mu,\\sigma', P],
  dot: ['\\cdot', M],
  emcnt: ['\\{1,\\ldots,k\\}', Y],
  emlaw: ['\\operatorname{Multinomial}', W],
  emd: ['\\sim', W],
  ejoint: ['P(x^{(i)},z^{(i)})', W],
  emarg: ['P(x^{(i)})', W],
  econd: ['P(x^{(i)}\\mid z^{(i)})', W],
  eprior: ['P(z^{(i)})', P],
  eprj: ['P(z^{(i)}=j)', P],
  epost: ['P(z^{(i)}=j\\mid x^{(i)})', G],
  ew: ['w_j^{(i)}', G],
  ewide: ['P(z^{(i)}=j\\mid x^{(i)};\\phi,\\mu,\\sigma)', G],
  emgau: ['\\mathcal N(\\mu_j,\\sigma_j^2)', Y],
  emgn: ['x^{(i)}\\mid z^{(i)}=j', W],
  eidx: ['i=1,\\ldots,n', W],
  ejdx: ['j=1,\\ldots,k', W],
  em1: ['1', W],
  mle: ['\\mathrm{MLE}', G],
  estep: ['\\mathrm{E\\hbox{-}step}', G],
  mstep: ['\\mathrm{M\\hbox{-}step}', Y],
  emarr: ['\\longrightarrow', W]
}
async function init(letters = {}) {
  await load({ ...sym, ...letters })
  await initGMM()
}
function en(seq, x, y, s, t, st, d = 1, a = 1, w = 1660) {
  const z = row(seq, x, y, s, w)
  z.forEach((v, i) => item(v, t, st[i], st[i] + (Array.isArray(d) ? d[i] : d), a))
  return z
}
function arc(t, u, v, w, z, start, d, col, level = 0, alpha = 1) {
  const dx = z - v,
    dy = u - w,
    sz = Math.hypot(dx, dy),
    fill = E(t, start, start + d)
  if (!fill || sz < 0.1) return
  const a = dx / sz,
    b = dy / sz
  const q = [
    [u, v],
    [mix(u, w, 0.37) + a * level, mix(v, z, 0.37) + b * level],
    [mix(u, w, 0.73) + a * level, mix(v, z, 0.73) + b * level],
    [w, z]
  ]
  curve(q, col, 4.6, alpha, fill)
  if (fill > 0.09) tip(q, col, 15, alpha, fill)
}
function cycle(t) {
  const idx = E(t, 3017.9, 3020.16)
  const q = en('estep', 479, 348, 87, t, [3009.74], 1.38)
  const r = en('mstep', 1431, 348, 87, t, [3027.71], 1.3)
  const w = eq('epost', 479, 505, 69, t, 3018.06, 3021.9, 1, 788)
  const p = eq('mu comma sg comma phi', 1431, 505, 79, t, 3031.44, 3034.45)
  put('eidx', 479, 670, 60, t, 3021.14, 3023.43)
  under(q[0], t, 3011.29, 3016.37, R)
  under(w[0], t, 3022.18, 3027.86, R)
  under(r[0], t, 3028.65, 3031.17, R)
  const inc = win(t, 3045.09, 3046.84, 0.39) + win(t, 3048.11, 3049.76, 0.41)
  const out = win(t, 3046.77, 3048.12, 0.42) + win(t, 3049.46, 3051.52, 0.4)
  arc(t, 715, 315, 1205, 315, 3029.37, 1.59, G, 115)
  arc(t, 1210, 578, 707, 578, 3041.37, 2.65, Y, 134)
  scope(inc, () => under(w[0], t, 3044.51, 3052.18, G))
  scope(out, () => under(bounds(p), t, 3046.24, 3052.18, Y))
}
module.exports = { ...km, init, en, arc, cycle, model1d, bell, scatter, pts }
