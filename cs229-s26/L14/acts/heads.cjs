'use strict'
// (17.25). Subscript order is position first, head second.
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
const mt = require('./matrix.cjs')
const { A, I } = mt
async function init(extra = {}) {
  const more = {
    att1: ['\\mathrm{att1h}', B],
    cat: ['\\operatorname{Concat}', W],
    nH: ['n_h', B, 0.085],
    entity: ['\\text{entity}', G],
    sentiment: ['\\text{sentiment}', P],
    hundred: ['100', Y],
    approx: ['\\approx', W],
    params: ['100\\text{ billion parameters}', W],
    last: ['\\mathrm{att1h}_{n_h}', B, 0.09]
  }
  for (let head of ['1', '2', '3', 'n']) {
    let n = head === 'n' ? 'n_h' : head
    more['head' + head] = ['\\mathrm{att1h}_{' + n + '}', B, 0.08]
    for (let i of ['1', '2', 'T']) more['r' + i + head] = ['h_{' + i + ',' + n + '}^{\\mathrm{out}}', B, 0.05]
    for (let [key, col] of [
      ['Q', C],
      ['K', Y],
      ['V', G]
    ])
      more[key + head] = ['W_{' + n + '}^{' + key + '}', col]
  }
  await mt.init({ ...more, ...extra })
}
const cols = [417, 960, 1503]
function smallLayer(t, x = 960, y = 486, w = 1514, h = 123, a = 1, bands = false) {
  A.block(x, y, w, h, 1, B, a)
  const step = w * 0.303
  for (let [i, k] of ['head1', 'head2', 'headn'].entries()) {
    const X = x + step * (i - 1)
    put(k, X, y, Math.min(55, h * 0.46), t, -1, 0, a)
    if (i === 2) put('dots', X - step * 0.53, y, 45, t, -1, 0, a)
    if (bands)
      for (let side of [-1, 1])
        line(X + side * step * 0.37, y - h * 0.37, X + side * step * 0.37, y + h * 0.37, C, 2.8, a)
  }
}
function closed(t) {
  const xs = A.cols
  smallLayer(t, 960, 494, 1538, 133, 1, true)
  for (let [i, x] of xs.entries()) {
    const k = ['hi1', 'hi2', 'dots', 'hiT'][i]
    put(k, x, 743, 72)
    ray([x, 671], [x, 577], 1, L, 4, 16)
    ray([x, 408], [x, 306], 1, B, 4, 16)
    A.block(x, 240, 213, 83, 1, Y)
    put('mlp', x, 240, 48)
  }
}
module.exports = { init, mt, A, I, cols, smallLayer, closed }
