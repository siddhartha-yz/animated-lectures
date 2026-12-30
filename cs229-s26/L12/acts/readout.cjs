'use strict'
const tr = require('./transfer.cjs')
const {
  c,
  T,
  Y,
  P,
  G,
  L,
  C,
  M,
  W,
  init: load,
  row,
  render,
  item,
  eq,
  under,
  bounds,
  mix,
  E,
  disk,
  line,
  bezier
} = tr
const preopt = 'mint avg sum elpre left xi sep theta right to hat'
const feat = 'x to phih left x right in rm'
const dot = 'wt phih left x right'
const objective = 'minw fac tot lp yi sub wt phih left ti right rp'
const trained = 'hat to phih'
async function init(extra = {}) {
  await load({
    rm: [T`\mathbb R^m`, W, -0.085],
    phih: [T`\phi_{\hat\theta}`, G, 0.115],
    phit: [T`\phi_\theta`, G, 0.095],
    wt: [T`w^\top`, P, -0.06],
    w: ['w', P],
    mint: [T`\min_\theta`, W, 0.15],
    minw: [T`\min_{w\in\mathbb R^m}`, P, 0.195],
    fac: [T`\frac1{n_{\rm task}}`, G],
    tot: [T`\sum_{i=1}^{n_{\rm task}}`, W],
    lp: [T`\Bigl(`, W],
    rp: [T`\Bigr)^2`, W, -0.14],
    ...extra
  })
}
function probe() {
  const a = eq(dot, 960, 213, 99),
    b = eq(objective, 960, 570, 78)
  return { a, b }
}
function head(x, y, s, p = 1) {
  if (!p) return
  for (let j = -1.5; j < 2; j++) {
    const u = E(p, 0.1 * (j + 1.5), 0.7 + 0.1 * (j + 1.5))
    line(x, y + j * 63 * s, x + 157 * s * u, y + j * 63 * s * (1 - u), P, 4 * s, u)
  }
  disk(x + 157 * s, y, 15 * s * E(p, 0.72, 1), P)
}
module.exports = { ...tr, init, feat, dot, objective, preopt, trained, probe, head }
