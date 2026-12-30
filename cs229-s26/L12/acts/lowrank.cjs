'use strict'
const base = require('./readout.cjs')
const {
  c,
  T,
  Y,
  L,
  W,
  O,
  P,
  G,
  M,
  C,
  K,
  row,
  init: load,
  E,
  mix,
  stroke,
  line,
  scope,
  eq,
  put,
  under,
  sequence,
  bounds
} = base
const { sin, cos, PI, max, min } = Math
async function init(extra = {}) {
  await load({
    upd: [T`\leftarrow`, W],
    w0: [T`w_0`, P, 0.06],
    lo: ['L', W],
    minw2: [T`\min_w`, P, 0.17],
    minwt: [T`\min_{w,\theta}`, O, 0.197],
    WW: ['W', Y],
    WW0: [T`W_0`, Y, 0.065],
    AA: ['A', C],
    BB: ['B', L],
    dd: ['d', Y],
    rr: ['r', G, 0.09],
    dd2: ['d^2', Y, -0.123],
    drr: ['2dr', G],
    nD: ['1000', Y],
    nR: ['10', G],
    rank: [T`\operatorname{rank}`, W],
    minbase: [T`\min`, W],
    minAB: [T`\min_{A,B}`, G, 0.2],
    minWW: [T`\min_W`, Y, 0.185],
    rnd: [T`\text{random}`, M],
    ell: [T`\ell`, W],
    ...extra
  })
}
// Each cell stands for a weight, never a measured numerical value.
// Signs and amplitudes are deterministic across all the views of a block.
const cell = (i, j, s = 0) => sin(20.5 * cos(i * 3 + j * 4.5 + s) + 0.4 * j + s)
const a = (i, k, s = 0) => cell(i, k, 1.739 + s),
  b = (k, j, s = 0) => cell(k, j, 9.28 + s)
function block(x, y, w, h, col, p = 1, options = {}) {
  if (!p || w <= 0 || h <= 0) return
  const { n = 16, m = 16, weight = cell, brackets = 1, alpha = 1, emphasis = () => 0 } = options
  const u = x - w / 2,
    v = y - h / 2,
    d = w / n,
    e = h / m,
    s = min(d, e),
    r = min(w * 0.22, h * 0.22, 20)
  scope(alpha, () => {
    for (let i = 0; i < m; i++)
      for (let j = 0; j < n; j++) {
        const f = E(p, (0.66 * (i + j)) / (n + m), 0.31 + (0.66 * (i + j)) / (n + m))
        if (f <= 0) continue
        c.save()
        const z = weight(i, j),
          hi = emphasis(i, j)
        c.globalAlpha *= f * (0.35 + 0.65 * min(1, Math.abs(z)))
        c.fillStyle = hi > 0.5 ? C : col
        const dw = d - s * 0.24,
          dh = e - s * 0.24
        c.fillRect(u + (j + 0.5) * d - (dw * f) / 2, v + (i + 0.5) * e - (dh * f) / 2, dw * f, dh * f)
        c.restore()
      }
    if (!brackets) return
    for (let i of [-1, 1]) {
      const U = x + i * (w / 2 + 8),
        V = v - 7,
        H = h + 14
      c.beginPath()
      c.moveTo(U - i * r, V)
      c.lineTo(U, V)
      c.lineTo(U, V + H)
      c.lineTo(U - i * r, V + H)
      c.setLineDash([(2 * r + H) * p, 2 * r + H + 2])
      stroke(col, min(4, Math.max(2, s * 0.2)), brackets)
      c.setLineDash([])
    }
  })
}
const update = 'WW0 plus AA BB',
  lr = 'minAB ell left ' + update + ' right'
function pair(x, y, d, r, p = 1, q = 1, seed = 0) {
  block(x, y, r, d, C, p, { n: 3, weight: (i, j) => a(i, j, seed) })
  block(x + (r + d) / 2 + 42, y - d / 2 + r / 2, d, r, L, q, { m: 3, weight: (i, j) => b(i, j, seed) })
}
function rankrow(t, x = 960, y = 745, s = 77) {
  const u = eq('rank left AA BB right le rr', x, y, s, t, 4046.52, 4049.19)
  under(u[6], t, 4052.07, 4056.4, G)
}
function compact(t) {
  eq('WW plus AA BB', 960, 94, 89)
  block(518, 439, 368, 368, Y)
  put('plus', 842, 439, 94)
  pair(1052, 439, 368, 72)
  put('rr', 1052, 180, 57)
  put('dd', 518, 180, 57)
  put('dd', 260, 439, 57)
  rankrow(t)
}
module.exports = { ...base, init, block, cell, a, b, pair, rankrow, compact, lr, update }
