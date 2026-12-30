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
const U = require('./model.cjs')
async function init(extra = {}) {
  await U.init({
    given: ['\\text{given}', M],
    prompt: ['\\text{prompt}', G],
    xk1: ['x_{k+1}', C, 0.07],
    xk2: ['x_{k+2}', C, 0.07],
    prefix: ['x_1,\\ldots,x_k', C, 0.055],
    xzeroK: ['x_0,\\ldots,x_k', C, 0.07],
    seqk: ['x_1,\\ldots,x_k', C, 0.07],
    temps: ['\\tau', Y],
    temperature: ['\\text{temperature}', Y],
    ...extra
  })
}
function prompt(t, x = 960, y = 442, s = 73, opacity = 1) {
  const v = E(t, 1711.74, 1715.13)
  const p = row('given prompt prefix', x, y - 218, s)
  p[0].x -= 55
  p[2].x += 61
  p[1].x = mix(x, p[1].x, v)
  item(p[0], t, 1722.37, 1724.1, opacity)
  item(p[1], t, 1704.07, 1707.65, opacity)
  item(p[2], t, 1712.43, 1715.26, opacity)
  const first = row('xk1 sim soft left f left xzeroK right right', x, y, s)
  U.schedule(
    first,
    t,
    [
      [0, 1, 1719.61, 1721.51],
      [1, 2, 1725.23, 1726.32],
      [2, 4, 1726.32, 1729.1],
      [4, 6, 1729.1, 1730.86],
      [6, 9, 1730.9, 1734.47]
    ],
    opacity
  )
  const other = row('xk2 sim dots', x, y + 182, s)
  // Match the left-hand sides and relation sign explicitly.
  for (let j = 0; j < 2; j++) other[j].x = first[j].x
  other[2].x = first[1].x + 139
  render(other, t, 1734.86, 1738.15, opacity)
  put('vdots', other[0].x, y + 325, 57, t, 1738.24, 1739.66, opacity)
  return { p, first, other }
}
module.exports = { ...U, init, prompt }
