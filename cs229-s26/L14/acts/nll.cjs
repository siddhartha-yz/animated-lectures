'use strict'
const {
  c,
  K,
  C,
  G,
  O,
  Y,
  W,
  L,
  P,
  M,
  R,
  B,
  scope,
  at,
  view,
  put,
  eq,
  row,
  item,
  move,
  render,
  trace,
  line,
  dot,
  ray,
  dash,
  lerp,
  E,
  mix,
  circ,
  stroke,
  loop,
  bezier,
  book,
  network,
  frame,
  bounds,
  note,
  textFont,
  box,
  under,
  per
} = require('./seq.cjs')
const S = require('./sampling.cjs')
const { PI, sin, cos, min, max, abs, exp } = Math
async function init(extra = {}) {
  await S.init({
    nll: ['\\text{NLL}', Y],
    nlllong: ['\\text{negative log likelihood}', Y],
    minus: ['-', W],
    log: ['\\log', W],
    sign: ['\\sum', W],
    signT: ['T', Y],
    sign1: ['t=1', Y],
    signs: ['t', Y],
    first: ['p_\\theta(x_1)', P],
    second: ['p_\\theta(x_2\\mid x_1)', P],
    last: ['p_\\theta(x_T\\mid x_1,\\ldots,x_{T-1})', P],
    sgd: ['\\text{SGD}', C],
    adam: ['\\text{Adam}', G],
    scalar: ['\\text{scalar}', Y],
    sel: [')_{x_t}', Y, 0.15],
    ...extra
  })
}
function loss(t) {
  const { u, hl, span } = view(t)
  const k = E(t, 2194.44, 2198.45)
  const x = 960,
    y = mix(591, 131, E(t, 2197.4, 2203.64))
  const p = E(t, 2198.64, 2200.61)
  put('nlllong', x, 513, 68, t, 2185.61, 2191.37, 1 - k)
  const a = row('nll eq minus log gen xseq', 960, y, 71)
  const z = put('nll', mix(960, a[0].x, p), y, a[0].s, t, 2196.69, 2198.86)
  S.schedule(a, t, [
    [1, 2, 2200.61, 2201.36],
    [2, 4, 2204.72, 2206.83],
    [4, 6, 2206.88, 2211.01]
  ])
  const b = row('eq minus log lsq first second dots last rsq', 960, 315, 65, 1725)
  S.schedule(b, t, [
    [0, 3, 2211.64, 2214.89],
    [4, 5, 2216.56, 2219.43],
    [5, 6, 2219.78, 2223.41],
    [6, 7, 2223.58, 2224.31],
    [7, 8, 2224.45, 2228.88],
    [8, 9, 2229.06, 2229.52],
    [3, 4, 2229.63, 2230.61]
  ])
  const d = row('eq minus sign log gen left xt part pre right', 960, 501, 65)
  const last = row('eq minus sign log soft left f left xzeroPre right sel', 960, 693, 65)
  const low = E(t, 2230.61, 2232.48)
  S.schedule(d, t, [
    [0, 2, 2231.65, 2232.59],
    [2, 3, 2232.59, 2233.86],
    [3, 5, 2233.93, 2235.97],
    [5, 10, 2236.03, 2240.86]
  ])
  const n = E(t, 2240.61, 2243.18)
  S.schedule(last, t, [
    [0, 3, 2241.55, 2244.05],
    [3, 5, 2244.65, 2247.36],
    [5, 7, 2247.46, 2251.28],
    [7, 10, 2251.42, 2256.97]
  ])
  const end = last[10],
    close = put('right', end.x - 14, end.y - 7, 65, t, 2256.78, 2257.42)
  const idx = put('xt', end.x + 19, end.y + 19, 45, t, 2262.91, 2264.49)
  const sigma = last[2],
    v = E(t, 2321.66, 2322.39)
  put('signs', sigma.x - 35 * v, 768, 42, t, 2243.3, 2244.57)
  put('eq', sigma.x, 768, 33, t, 2322.32, 2322.96)
  put('ind1', sigma.x + 32, 768, 39, t, 2322.83, 2323.51)
  put('signT', sigma.x, 612, 42, t, 2323.42, 2324.33)
  const q = E(t, 2259.82, 2265.34)
  for (let [j, key] of ['first', 'second', 'last'].entries()) {
    const p = b[[4, 5, 7][j]]
    under(p, t, 2231.53 + j * 0.82, 2237.82 + j * 0.85, P)
  }
  under(d[2], t, 2233.81, 2238.32, W)
  under(bounds(d, 4, 9), t, 2242.61, 2248.02, P)
  under(d[6], t, 2257.36, 2263.89, C)
  const vct = bounds(last, 4, 9)
  trace([vct.x - vct.w / 2, 751], [end.x - 12, 751], E(t, 2264.38, 2266.21), P, 4.1)
  under(idx, t, 2265.03, 2280.67, Y)
  under(last[3], t, 2280.34, 2283, W)
  under(last[2], t, 2281.63, 2284.67, Y)
  under(a[0], t, 2283.12, 2287.16, Y)
  under(b[7], t, 2309.34, 2318.52, C)
  under(d[6], t, 2324.15, 2326.84, Y)
  under(a[5], t, 2324.75, 2326.97, Y)
  const opt = E(t, 2286.16, 2290.46) - E(t, 2300.41, 2303.12)
  if (opt > 0) {
    put('sgd', 1634, 443, 58, t, 2290.23, 2291.55, opt)
    put('adam', 1634, 553, 58, t, 2291.54, 2292.97, opt)
    ray([1456, 693], [1601, 620], E(t, 2286.74, 2289.14), M, 4, 15, opt)
  }
  return { a, b, d, last }
}
module.exports = { ...S, init, loss }
