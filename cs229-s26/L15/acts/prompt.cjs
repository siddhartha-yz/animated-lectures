'use strict'
const base = require('./moe.cjs')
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
  bezier,
  transit,
  sequence,
  follow,
  box,
  loop,
  curve,
  tip,
  model,
  fan,
  data,
  pre,
  task,
  cols,
  keys,
  links,
  grid,
  strip,
  mat,
  delims,
  duo,
  quad,
  hues,
  expert,
  vector,
  net,
  pool,
  align,
  amount
} = base
const { textFont } = require('../../core/stage.cjs')
async function init(extra = {}) {
  await load({
    yfir: [T`y^{(1)}`, G, -0.04],
    ylast: [T`y^{(n)}`, G, -0.04],
    xtest: [T`x_{\rm test}`, C, 0.085],
    qlabel: [T`\mathrm{Q}\!:`, W],
    alabel: [T`\mathrm{A}\!:`, W],
    typeA: [T`\mathrm{A}`, G],
    typeB: [T`\mathrm{B}`, Y],
    typeC: [T`\mathrm{C}`, P],
    testq: ['?', W],
    qaSim: [T`\sim`, O],
    qaPlus: ['+', O],
    fixed: [T`\mathrm{fixed}`, Y],
    llm: [T`\mathrm{LLM}`, W],
    ...extra
  })
}
function writeText(text, x, y, size, col, t, start, end, alpha = 1) {
  c.font = textFont(size)
  const w = c.measureText(text).width
  note(text, x + w / 2, y, size, col, t, start, end, alpha)
  return w
}
function annotation(x, y, w, h, col, p = 1) {
  if (!p) return
  const k = w < 0 ? -1 : 1
  line(x, y, x + Math.min(1, p * 4) * w, y, col, 3.5, p)
  line(x + w, y, x + w, y + h * E(p, 0.21, 0.9), col, 3.5, p)
  line(x + w, y + h, x + w * (1 - E(p, 0.78, 1)), y + h, col, 3.5, E(p, 0.74, 1))
}
function network(t, x, y, s, u = 1, a = -1, b = 0) {
  scope(u, () => {
    model(x, y, 1.62 * s, E(t, a, b))
    put('theta', x, y + 329 * s, 75 * s, t, a + 0.65 * (b - a), b)
  })
}
module.exports = { ...base, init, writeText, annotation, network }
