'use strict'
const api = require('./policy.cjs')
const {
  T,
  c,
  W,
  Y,
  C,
  G,
  P,
  B,
  L,
  R,
  M,
  O,
  K,
  mix,
  E,
  win,
  scope,
  curve,
  tip,
  arrow,
  line,
  disk,
  brace,
  label,
  note,
  init: load,
  put,
  eq,
  item,
  row,
  move,
  bounds,
  render,
  under,
  mark,
  frame,
  at,
  use,
  pass,
  spline,
  per
} = api
const shared = {
  jq: [T`\left(x_1,\ldots,x_L\right)`, C],
  jt: [T`z_1,\ldots,z_n`, L, 0.13],
  ja: [T`y_1,\ldots,y_m`, Y, 0.13],
  jj: [T`\ldots`, L],
  ja1: [T`y_1`, Y, 0.09],
  jam: [T`y_m`, Y, 0.09],
  jx: [T`x`, C],
  jz: [T`z`, L],
  jy: [T`y`, Y]
}
async function init(extra = {}) {
  await load({ ...shared, ...extra })
}
// The lower row on the board at 3490 s. Its answer subscript is m.
// The three groups are independent so they can be matched during a move.
function trace(x = 960, y = 319, s = 88) {
  const d = s / 88
  return ['jq', 'jt', 'ja'].map((k, i) => row(k, x + [-552, 32, 563][i] * d, y, s)[0])
}
// A schematic trace: straight, hand-written work, or the lecturer's "back and forth".
// The segments are symbolic, not a second arithmetic example or sampled output.
function path(t, x, y, w, h, u, f = 1, A = 1) {
  const arcs = [
    [
      [0, 0],
      [0.07, 0],
      [0.1, -0.74],
      [0.2, -0.64]
    ],
    [
      [0.2, -0.64],
      [0.36, -0.48],
      [0.38, 0.97],
      [0.25, 0.82]
    ],
    [
      [0.25, 0.82],
      [0.1, 0.64],
      [0.34, -0.05],
      [0.48, -0.12]
    ],
    [
      [0.48, -0.12],
      [0.67, -0.24],
      [0.73, -1.04],
      [0.57, -0.9]
    ],
    [
      [0.57, -0.9],
      [0.4, -0.75],
      [0.59, 0.29],
      [0.69, 0.44]
    ],
    [
      [0.69, 0.44],
      [0.88, 0.78],
      [0.9, 0.06],
      [1, 0]
    ]
  ]
  const count = arcs.length
  scope(A, () => {
    arcs.forEach((arc, i) => {
      const q = arc.map(([a, b], j) => [x + w * mix((i + j / 3) / count, a, u), y + b * h * u])
      const z = Math.min(1, Math.max(0, f * count - i))
      if (z > 0) {
        curve(q, L, 5.8, 1, z)
        if (z < 1 || i === count - 1) tip(q, L, 19, 1, z)
      }
    })
  })
}
module.exports = { ...api, init, trace, path }
