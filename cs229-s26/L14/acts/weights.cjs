'use strict'
// E14, §17.3, eq. (17.16)–(17.18). Used again before stacking Q,K,V.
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
  win,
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
const AT = require('./attention.cjs')
const { A, I, fan, scores, dotProduct, queryGroup } = AT
const { PI, sin, cos, min, max, abs, exp } = Math
async function init(extra = {}) {
  await AT.init({
    define: ['\\triangleq', W],
    sumIt: ['\\sum_{i=1}^{T}', W],
    high: ['\\geq', W],
    oneOverT: ['\\frac1T', P],
    train: ['\\text{train}\\;', G],
    test: ['\\text{test}\\;', Y],
    W: ['W', Y],
    trainT: ['1000', G],
    testT: ['1001', Y],
    million: ['1{,}000{,}000', Y],
    ...extra
  })
}
const softKeys = 'soft left qt k1tr slashc comma dots comma qt kTtr slashc right'
const probKeys = 'define left p1 comma p2 comma dots comma pT right'
const layerKeys = 'hot eq p1 v1 plus p2 v2 plus dots plus pT vT'
function softmax(t, x = 960, y = 184, s = 67, a = 1) {
  const q = row(softKeys, x, y, s)
  const times = [
    2985.72, 2988.14, 2989.04, 2990.21, 2991.69, 2992.53, 2992.98, 2993.65, 2994.11, 2995.17, 2996.49,
    2997.29, 2997.66
  ]
  q.forEach((p, i) => item(p, t, times[i], times[i + 1], a))
  return q
}
function prob(t, x = 960, y = 391, s = 67, a = 1) {
  const q = row(probKeys, x, y, s)
  const room = win(t, 3079.64, 3089.33, 0.72)
  q.forEach((p, i) => (p.x += room * (i < 2 ? -21 : i > 2 ? 22 : 0)))
  const times = [
    3057.66, 3058.41, 3059.14, 3061.07, 3061.4, 3063.12, 3063.57, 3064.3, 3064.61, 3066.26, 3066.81
  ]
  q.forEach((p, i) => item(p, t, times[i], times[i + 1], a))
  return q
}
function layer(t, x = 960, y = 712, s = 76, a = 1, origin) {
  const q = row(layerKeys, x, y, s)
  const room = win(t, 3139.24, 3149.7, 0.8)
  q.forEach((p, i) => (p.x += room * (i < 5 ? -7 : i > 5 ? 18 : 0)))
  const times = [
    3097.57, 3100.36, 3101.63, 3118.03, 3119.08, 3119.47, 3120.89, 3121.92, 3122.45, 3123.19, 3123.63,
    3124.97, 3126.1
  ]
  for (let [i, p] of q.entries()) {
    if (origin && [2, 5, 10].includes(i) && t < times[i + 1]) {
      const source = origin[{ 2: 2, 5: 4, 10: 8 }[i]]
      const q0 = i === 2 ? 3116.27 : times[i]
      if (t > q0) move(source, p, E(t, q0, times[i + 1]), 27, E(E(t, q0, times[i + 1]), 0.29, 0.63) * a)
    } else item(p, t, times[i], times[i + 1], a)
  }
  return q
}
function compact(t) {
  softmax(t, 960, 152, 72)
  prob(t, 960, 306, 72)
  layer(t, 960, 499, 77)
  for (let [i, ks] of ['qt eq hit product wQ', 'kt eq hit product wK', 'vt eq hit product wV'].entries()) {
    eq(ks, 390 + 570 * i, 726, 66)
  }
}
module.exports = { init, AT, A, I, softKeys, probKeys, layerKeys, softmax, prob, layer, compact }
