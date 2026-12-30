'use strict'
const base = require('../../L10/acts/bound.cjs')
const { bezier, transit } = require('../../L11/acts/process.cjs')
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
  box,
  loop,
  curve,
  tip
} = base
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const common = {
  xi: [T`x^{(i)}`, C, -0.09],
  fir: [T`x^{(1)}`, C, -0.09],
  last: [T`x^{(n)}`, C, -0.09],
  x: ['x', C],
  y: ['y', G],
  n: ['n', C],
  nt: [T`n_{\rm task}`, G, 0.08],
  theta: [T`\theta`, Y, -0.05],
  hat: [T`\hat\theta`, Y, -0.11],
  open: [T`\{`, W],
  close: [T`\}`, W],
  sep: [',', W, 0.21],
  ld: [T`\ldots`, M, 0.16],
  tiny: [T`\ll`, W],
  t1: [T`x_{\rm task}^{(1)}`, C],
  tn: [T`x_{\rm task}^{(n_{\rm task})}`, C],
  ti: [T`x_{\rm task}^{(i)}`, C],
  y1: [T`y_{\rm task}^{(1)}`, G],
  yn: [T`y_{\rm task}^{(n_{\rm task})}`, G],
  yi: [T`y_{\rm task}^{(i)}`, G],
  Lpre: [T`L_{\rm pre}`, W, 0.07],
  avg: [T`\frac1n`, C],
  sum: [T`\sum_{i=1}^n`, W, 0.07],
  elpre: [T`\ell_{\rm pre}`, W, 0.08]
}
async function init(extra = {}) {
  await load({ ...common, ...extra })
}
const data = 'open fir sep ld sep last close',
  task = 'open left t1 sep y1 right sep ld sep left tn sep yn right close',
  pre = 'Lpre left theta right eq avg sum elpre left xi sep theta right'
function sequence(keys, x, y, s, t, clock, A = 1, w = 1672) {
  const arr = row(keys, x, y, s, w)
  if (arr.length !== clock.length)
    throw Error('time count ' + keys + ' ' + arr.length + ' != ' + clock.length)
  arr.forEach((p, j) => {
    const k = clock[j],
      [a, b] = Array.isArray(k) ? k : [k, k + 0.93]
    item(p, t, a, b, A)
  })
  return arr
}
function follow(t, p, q, a, b, col = Y, h = 0, A = 1) {
  const r = E(t, a, b)
  if (r && A) bezier(...p, ...q, r, col, h, A)
}
// Reuse the same small hidden layers and colors from pretraining through LP-FT.
function model(x, y, s = 1, p = 1, col = Y) {
  if (!p) return
  const node = (u, i) => [x + 80 * s * (u - 1.5), y + 63 * s * (i - ([4, 6, 6, 4][u] - 1) / 2)]
  for (let u = 0; u < 3; u++) {
    const r = E(p, u / 4, (u + 1.43) / 4)
    if (!r) continue
    c.beginPath()
    for (let j = 0; j < [4, 6, 6][u]; j++)
      for (let k = 0; k < [6, 6, 4][u]; k++) {
        if (abs(j - k - (u - 1)) > 2) continue
        const a = node(u, j),
          b = node(u + 1, k)
        c.moveTo(...a)
        c.lineTo(mix(a[0], b[0], r), mix(a[1], b[1], r))
      }
    stroke('#DBAB55', 2.2 * s, r)
  }
  for (let u = 0; u < 4; u++)
    for (let i = 0; i < [4, 6, 6, 4][u]; i++) {
      const a = node(u, i),
        v = E(p, (u + 0.055 * i) / 4, (u + 0.99) / 4)
      if (!v) continue
      disk(...a, 18 * s * v, K)
      disk(...a, 13 * s * v, u === 0 ? C : u === 3 ? G : col)
    }
}
// The finite number of leaves here stands for the teacher's "many tasks".
function fan(x, y, w, h, p = 1, n = 19) {
  for (let i = 0; i < n; i++) {
    const u = (2 * i) / (n - 1) - 1,
      r = E(p, 0.44 * abs(u), 0.55 + 0.44 * abs(u))
    if (!r) continue
    const q = [
      [x, y + 87 * u],
      [x + w * 0.45, y + 87 * u],
      [x + w * 0.47, y + h * u],
      [x + w, y + h * u]
    ]
    const col = [L, G, P, C, Y][i % 5]
    curve(q, col, 3, 1, r)
    disk(x + w + 10, y + h * u, 8 * E(r, 0.91, 1), col)
  }
}
module.exports = { ...base, init, sequence, bezier, follow, transit, model, fan, data, task, pre }
