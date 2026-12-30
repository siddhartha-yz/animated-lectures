'use strict'
const stage = require('./bound.cjs')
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
} = stage
const data = require('./pca.json')
const { sin, cos, atan2, abs, hypot, PI, min, max } = Math
const syms = {
  px: ['x', C],
  pxi: ['x^{(i)}', C, -0.085],
  pxj: ['x_j^{(i)}', C],
  px1: ['x_1', W, 0.08],
  px2: ['x_2', W, 0.08],
  pu: ['u', G],
  pu1: ['u_1', R, 0.07],
  pu2: ['u_2', B, 0.07],
  pui: ['u_i', G, 0.07],
  puj: ['u_j', G, 0.07],
  pa: ['\\alpha', Y],
  pa1: ['\\alpha_1', Y, 0.07],
  pa2: ['\\alpha_2', Y, 0.07],
  pai: ['\\alpha_i', Y, 0.07],
  pmin: ['\\underset{\\alpha}{\\arg\\min}', W, 0.22],
  parg: ['\\underset{\\alpha_1,\\ldots,\\alpha_k}{\\arg\\min}', W, 0.22],
  pmaxu: ['\\underset{\\lVert u\\rVert=1}{\\max}', G, 0.23],
  pminu: ['\\underset{\\lVert u\\rVert=1}{\\min}', G, 0.23],
  pnorm: ['\\lVert x-\\alpha u_1\\rVert^2', L, -0.03],
  psq: ['\\lVert x\\rVert^2', C, -0.05],
  pnorm1: ['\\lVert u_1\\rVert', R, 0.02],
  pnorm2: ['\\lVert u_2\\rVert', B, 0.02],
  psum: ['\\sum_{i=1}^n', W, 0.055],
  pavg: ['\\frac1n', W],
  pk: ['\\sum_{i=1}^k', M, 0.04],
  pvar: ['(u\\cdot x^{(i)})^2', Y],
  pres: ['\\lVert x^{(i)}-(u\\cdot x^{(i)})u\\rVert^2', L],
  pL: ['\\{', W],
  pR: ['\\}', W],
  pt: ['t', W],
  pcond: [':\\ t\\in\\mathbb R', W],
  ptheta: ['\\theta', Y],
  pcent: ['\\mu', Y],
  pn: ['n', W],
  pkdim: ['k', G],
  pldot: ['\\cdot', W],
  prec: ['\\sum_{i=1}^k\\alpha_i u_i', Y],
  presk: ['\\lVert x-\\sum_{i=1}^k\\alpha_i u_i\\rVert', L],
  pfrom: ['\\longleftarrow', M],
  pinner: ['u_1^\\top x', Y],
  pinneri: ['u_i\\cdot x', Y],
  pdot: ['u_i\\cdot u_j', G],
  pdelta: ['\\delta_{ij}', W],
  punit: ['\\lVert u\\rVert=1', G],
  ppc1: ['\\mathrm{PC}_1', R],
  ppc2: ['\\mathrm{PC}_2', B],
  pmu1: ['\\mu_1', Y],
  pmu2: ['\\mu_2', Y]
}
async function init(e = {}) {
  await load({ ...syms, ...e })
}
function scheduled(seq, x, y, s, t, st, d = 1, a = 1, w = 1685) {
  const z = row(seq, x, y, s, w)
  z.forEach((v, i) => item(v, t, st[i], st[i] + (Array.isArray(d) ? d[i] : d), a))
  return z
}
function dot(x, y, col = C, r = 10, alpha = 1) {
  if (alpha > 0) {
    disk(x, y, r + 2, K, alpha)
    disk(x, y, r, col, alpha)
  }
}
function dash(x, y, u, v, col = M, w = 3.4, a = 1) {
  scope(a, () => {
    c.setLineDash([11, 9])
    line(x, y, u, v, col, w)
  })
}
function point(U, V, f) {
  return U.map((x, i) => mix(x, V[i], f))
}
function pc(pts, origin = null) {
  const n = pts.length
  const mu = [0, 1].map(j => pts.reduce((a, b) => a + b[j], 0) / n)
  const m = origin || mu
  let aa = 0,
    ab = 0,
    bb = 0
  for (let p of pts) {
    let x = p[0] - m[0],
      y = p[1] - m[1]
    aa += x * x
    ab += x * y
    bb += y * y
  }
  const theta = atan2(2 * ab, aa - bb) / 2
  const u = [cos(theta), sin(theta)],
    v = [-u[1], u[0]]
  const disc = hypot(aa - bb, 2 * ab),
    lambda = [(aa + bb + disc) / (2 * n), (aa + bb - disc) / (2 * n)]
  return { mu, origin: m, u, v, theta, lambda }
}
function vec(p, u, r) {
  return [p[0] + u[0] * r, p[1] + u[1] * r]
}
function project(v, m, u) {
  return vec(m, u, (v[0] - m[0]) * u[0] + (v[1] - m[1]) * u[1])
}
function orth(foot, d, q, r = 20, a = 1) {
  const u = vec(foot, d, r),
    v = vec(foot, q, r),
    z = vec(u, q, r)
  line(...u, ...z, W, 3.5, a)
  line(...v, ...z, W, 3.5, a)
}
const lineSeq = 'pL pt pu1 pcond pR'
const nearSeq = 'pa1 eq pmin pnorm'
function nearest(t) {
  const [p1, p2, q0] = data.project
  const z = E(t, 3455.1, 3457.81)
  const s = 1.53 - 0.37 * z
  const pt = ([a, b]) => [165 + (a - 131) * s + z * 191, 114 + (b - 42) * s - 40 * z]
  const o = pt(p1),
    end = pt(p2),
    q = pt(q0)
  const d = pc([o, end]).u,
    up = [d[1], -d[0]],
    foot = project(q, o, d)
  const p = E(t, 3407.19, 3409.67)
  if (p > 0) arrow(...o, ...point(o, end, p), R, 6, p, 21)
  dot(...q, C, 13, E(t, 3411.2, 3411.78))
  put('px', q[0] - 41, q[1] - 27, 57, t, 3411.42, 3412.52)
  const m = E(t, 3414.21, 3416.19)
  dash(...q, ...point(q, foot, m), L, 4.4, m)
  dot(...foot, Y, 10, m)
  orth(foot, d, up, 22, E(t, 3416.13, 3417.36))
  const set = scheduled(
    lineSeq,
    1332,
    222 - 83 * z,
    77 - 10 * z,
    t,
    [3433.62, 3434.15, 3436.61, 3438.42, 3440.44],
    [0.61, 1.1, 1.37, 2.09, 0.61],
    1,
    880
  )
  const x = E(t, 3443.74, 3445.28)
  under(set[1], t, 3444.07, 3446.87, Y)
  under(set[2], t, 3446.12, 3448.59, R)
  const a = row(nearSeq, 1050 - 90 * z, 746 - 241 * z, 83 - 17 * z)
  const air = 10 * win(t, 3540.18, 3546.12, 0.63)
  a.forEach((v, i) => (v.x += i < 3 ? -air : air))
  render(a, t, 3396.48, 3401.93)
  return { o, end, q, d, foot, set, a }
}
const maxSeq = 'pmaxu pavg psum pvar',
  minSeq = 'pminu pavg psum pres'
function objectives(t, x = 960, y = 437, s = 1) {
  const a = row(maxSeq, x, y - 174 * s, 87 * s, 1540 * s)
  a[3].x += 18 * win(t, 4067.4, 4073.1, 0.65)
  render(a, t, 3745.2, 3754.62)
  const b = eq(minSeq, x, y + 165 * s, 81 * s, t, 3792.21, 3797.96, 1, 1540 * s)
  return { a, b }
}
function projection(t, x = 960, y = 438, s = 1, theta = 0, drawMode = 1) {
  const pts = data.res,
    m = pc(pts),
    d = [cos(m.theta + theta), sin(m.theta + theta)]
  const loc = ([a, b]) => [x + (a - 476) * s * 1.97, y + (b - 229) * s * 1.97]
  const q = loc(m.mu),
    l = vec(q, d, -804 * s),
    r = vec(q, d, 790 * s)
  const u = drawMode === 1 ? 1 : E(t, 3719.42, 3721.55)
  const p = drawMode === 1 ? 1 : E(t, 3721.28, 3723.88)
  line(...l, ...point(l, r, u), G, 6 * s, u)
  const cache = pts.map(pt => {
    let a = loc(pt),
      b = project(a, q, d)
    line(...a, ...point(a, b, p), L, 3.7 * s, p)
    return { a, b }
  })
  for (let { a } of cache) dot(...a, C, 10 * s, u)
  for (let { b } of cache) dot(...b, Y, 7.5 * s, p)
  put(
    'pu',
    r[0] + 34 * s,
    r[1] - 24 * s,
    61 * s,
    t,
    drawMode === 1 ? 0 : 3721.11,
    drawMode === 1 ? 1 : 3722.29
  )
  return { cache, origin: q, l, r, d }
}
module.exports = {
  ...stage,
  init,
  data,
  scheduled,
  dot,
  dash,
  point,
  pc,
  vec,
  project,
  orth,
  nearest,
  lineSeq,
  nearSeq,
  objectives,
  projection,
  maxSeq,
  minSeq
}
