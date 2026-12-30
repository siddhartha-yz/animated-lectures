'use strict'
// §17.3 (17.19)–(17.21). Each time step is a row.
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
const WT = require('./weights.cjs')
const { A, I } = WT
const { PI, sin, cos, min, max, abs, exp } = Math
async function init(extra = {}) {
  await WT.init({
    Hin: ['H^{\\mathrm{in}}', L, -0.12],
    Hout: ['H^{\\mathrm{out}}', B, -0.12],
    shape: ['\\mathbb R^{T\\times d_h}', W, -0.14],
    tdh: ['T\\times d_h', W],
    shapeIn: ['\\mathbb R^{T\\times d}', W, -0.14],
    softRow: ['\\operatorname{softmax}_{\\mathrm{row}}', P, 0.056],
    mask: ['M', O],
    ni: ['-\\infty', O],
    zd: ['0', O, -0.065],
    sumToT: ['\\sum_{i=1}^{t}', W],
    eni: ['e^{-\\infty}', O, -0.09],
    si: ['i', C],
    sj: ['j', Y],
    ptt: ['p_{t,t}', P, 0.125],
    qk: ['QK^\\top', W],
    ...extra
  })
}
const plain = 'Hout eq softRow left Q Ktr slashc right product V'
const masked = 'Hout eq softRow left Q Ktr slashc plus mask right product V'
function formula(t, x = 960, y = 109, s = 83, z = 0, a = 1) {
  const basic = row(plain, x, y, s)
  const full = row(masked, x, y, s)
  const times = [
    3540.1, 3545.49, 3552.48, 3556.81, 3557.31, 3558.47, 3560.11, 3561.04, 3561.39, 3561.61, 3562.41
  ]
  const nodes = []
  for (let [i, p] of basic.entries()) {
    if (!z) nodes.push(item(p, t, times[i], times[i + 1], a))
    else nodes.push(move(p, full[i >= 7 ? i + 2 : i], E(z, 0, 0.5), 0, a))
  }
  if (z) for (let i of [7, 8]) item(full[i], z, (i - 7) * 0.225 + 0.51, i === 7 ? 0.78 : 1, a)
  return nodes
}
const cols = [390, 960, 1530]
function stacked(t, id, x, y, s, a = 1) {
  const k = ['q', 'k', 'v'][id],
    color = [C, Y, G][id]
  const [begin, left, first, ver, last, end] = [
    [3505.49, 3506.98, 3508.26, 3509.43, 3510.67, 3513.18],
    [3520.42, 3521.33, 3522.07, 3522.83, 3523.72, 3525.35],
    [3525.79, 3526.82, 3527.81, 3528.72, 3529.66, 3531.21]
  ][id]
  const pos = [x + 0.82 * s, y]
  const xx = x + 0.88 * s
  const time = E(t, 3510.66 + id * 4.91, 3513.42 + id * 4.91)
  const dx = 1.63 * s
  eq(k.toUpperCase() + ' eq', x - 2.02 * s, y, s, t, begin, left, a)
  I.square(t, xx, y, 3.17 * s, 4.8 * s, left, first + 0.43, a, W)
  const p = put(k + '1', xx, y - 1.44 * s, s * 0.89, t, first, ver, a)
  put('vdots', xx, y, 0.78 * s, t, ver, last, a)
  put(k + 'T', xx, y + 1.44 * s, s * 0.89, t, last, end, a)
  if (!id) under(p, t, 3511.06, 3514.58, color)
  if (!id) eq('in shape', x + 2, y + 3.47 * s, s * 0.82, t, 3516.13, 3520.16, a)
  return p
}
function end(t) {
  formula(t, 960, 131, 75, 1)
}
module.exports = { init, A, I, WT, plain, masked, formula, cols, stacked, end }
