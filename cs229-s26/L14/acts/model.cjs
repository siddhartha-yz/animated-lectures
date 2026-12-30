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
  box
} = require('./seq.cjs')
const I = require('./interface.cjs')
const { PI, sin, cos, min, max, abs, exp } = Math
async function init(extra = {}) {
  await I.init({
    xzero1: ['x_0,x_1', C, 0.07],
    xzeroT: ['x_0,\\ldots,x_T', C, 0.07],
    xzeroPre: ['x_0,\\ldots,x_{t-1}', C, 0.07],
    simplex: ['\\Delta^{|V|}', P, -0.15],
    norm: ['\\sum_i p_i=1', P],
    nonneg: ['p_i\\geq 0', P],
    entry1: ['1', Y],
    entry2: ['2', Y],
    entryN: ['|V|', Y],
    c1: ['x_t=1', C, 0.075],
    c2: ['x_t=2', C, 0.075],
    cN: ['x_t=|V|', C, 0.075],
    idx1: [')_1', W, 0.09],
    idx2: [')_2', W, 0.09],
    idxN: [')_{|V|}', W, 0.09],
    end1: ['1', Y],
    end10: ['10', Y],
    vec10: ['e_{10}', Y, 0.06],
    vec1: ['e_{1}', Y, 0.06],
    ten: ['10', C],
    ...extra
  })
}
const bks = 'gen left xt part pre right eq soft left ut right eq soft left f left xzeroPre right right'
function schedule(parts, t, spec, A = 1) {
  for (let [i, j, a, b] of spec) render(parts.slice(i, j), t, a, b, A)
  return parts
}
function general(t, y = 200, size = 62, a = 1) {
  const parts = row(bks, 960, y, size, 1732)
  return schedule(
    parts,
    t,
    [
      [0, 3, 1209.18, 1211.96],
      [3, 6, 1211.97, 1214.84],
      [6, 9, 1214.87, 1218.37],
      [9, 10, 1219.5, 1220.84],
      [10, 11, 1226.5, 1227.17],
      [11, 14, 1227.31, 1230.62],
      [14, 16, 1230.67, 1232.31],
      [16, 19, 1232.38, 1237.5]
    ],
    a
  )
}
function compact(t, x = 965, y = 441, s = 73, a = 1) {
  const parts = row('gen left xt part pre right eq soft left f left xzeroPre right right', x, y, s, 1650)
  render(parts, t, -1, 0, a)
  return parts
}
function bar(t, x, y, width, h, p = 1, start = 0, end = 1) {
  // Signed logits, mass normalized by the exact exponential sum. Scales are schematic.
  const values = [
    0.82, -0.67, 0.15, 1.01, -0.4, 0.53, -0.76, 0.42, 0.54, -0.24, -0.47, 0.93, 0.58, -0.15, 1.41, -0.04
  ]
  const u = E(t, start, end)
  const den = values.reduce((a, v) => a + exp(v), 0)
  const step = width / values.length
  const pts = []
  for (let [i, z] of values.entries()) {
    const X = x + step * (i + 0.5 - values.length / 2)
    const Y0 = y - mix(h * 0.68 * z, (h * 6.67 * exp(z)) / den, p)
    const color = p > 0.45 ? P : L
    const reveal = E(u, i * 0.046, 0.31 + i * 0.046)
    trace([X, y], [X, Y0], reveal, color, step * 0.44, reveal)
    pts.push([X, Y0])
  }
  trace([x - width * 0.5, y], [x + width * 0.5, y], u, M, 3.6)
  return pts
}
module.exports = { init, I, general, compact, bar, schedule, bks }
