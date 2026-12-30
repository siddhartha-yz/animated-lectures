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
const A = require('./architecture.cjs'),
  S = require('./nll.cjs')
async function init() {
  await S.init()
  await A.init({
    longMLP: ['\\text{Multi-Layer Perceptron}', Y],
    autodiff: ['\\text{automatic differentiation}', W]
  })
}
function blackbox(t) {
  const { u } = view(t)
  const k = E(t, 2368.16, 2370.14)
  const y = 457
  put('f', 960, 224, 91, t, 2341.77, 2343.24, 1 - E(t, 2346.23, 2348.51))
  for (let i = 3; i >= 0; i--) {
    const q = E(t, 2368.67 + i * 0.46, 2370.23 + i * 0.48)
    const Y0 = y - 103 * i * q
    const w = 1464
    if (i === 0) {
      // The occluder is only needed for boxes moving behind the Transformer.
      // Earlier it would erase a strip through the loss derivation.
      if (q > 0) box(958 - w / 2, Y0 - 63, w, 127, K)
      S.I.trans(t, 958, Y0, w, 127, 2343.23, 2346.33)
    } else A.block(958, Y0, w, 78, q, B)
  }
  const pos = A.cols
  for (let [j, x] of pos.entries()) {
    const p = E(t, 2346.17 + j * 0.8, 2347.28 + j * 0.86)
    ray([x, 385], [x, 267], p, L, 4.2, 15, 1 - k)
    put(['u1', 'u2', 'dots', 'uT'][j], x, 219, 64, t, 2347.19 + j * 0.78, 2348.58 + j * 0.78, 1 - k)
    A.vrow(x, 669, 143, p * (1 - k), G)
    ray([x, 612], [x, 528], p, G, 4.4, 13, 1 - k)
  }
}
function draw(t) {
  const { u, txt } = view(t)
  if (t < 2343.47) scope(1 - E(t, 2340.65, 2343.41), () => S.loss(t))
  if (t >= 2341.7 && t < 2377.19) scope(1 - E(t, 2373.47, 2377.18), () => blackbox(t))
  if (t >= 2374.01) A.stack(t)
  per(t, 2403.12, 2409.54, () => put('longMLP', 960, 120, 68, t, 2403.17, 2405.53))
  per(t, 2514.53, 2531.75, () => {
    const k = E(t, 2516.67, 2520.61)
    A.block(958, 442, 1653, 852, k, M)
    trace([133, 823], [133, 71], E(t, 2523.13, 2526.23), O, 6.8)
    ray([1785, 73], [1785, 829], E(t, 2527.21, 2530.48), O, 6, 19)
  })
}
module.exports = { draw, init }
