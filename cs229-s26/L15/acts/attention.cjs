'use strict'
// Tengyu Ma, recording 16. Colors match the preceding Transformer lecture.
const base = require('../../L12/acts/transfer.cjs')
const {
  c,
  T,
  Y,
  L,
  W,
  O,
  G,
  P,
  M,
  C,
  K,
  B,
  R,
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
  bounds,
  bezier,
  arrow,
  box
} = base
const { sin, cos, PI, max, min } = Math
const cols = [C, Y, G],
  keys = ['q', 'k', 'v']
const defs = {
  Q: ['Q', C],
  KY: ['K', Y],
  V: ['V', G],
  qry: ['q', C],
  key: ['k', Y],
  value: ['v', G],
  KT: [T`K^\top`, Y, -0.091],
  sf: [T`\operatorname{softmax}_{\rm row}`, P, 0.053],
  mask: ['M', W],
  out: [T`H^{\rm out}`, B, -0.09],
  scale: ['c', W, 0.12],
  inf: [T`-\infty`, R],
  vd: [T`\vdots`, W],
  TT: ['T', W],
  T2: ['T^2', P, -0.11],
  nh: [T`n_h`, C, 0.09],
  ng: [T`n_g`, Y, 0.09],
  dh: [T`d_h`, L, 0.085],
  tau: [T`\tau`, W],
  arr: [T`\longrightarrow`, W],
  theta: [T`\theta`, Y],
  ask: [T`\text{?}`, W],
  toY: ['y', G]
}
async function init(extra = {}, indices = ['', '1', '2']) {
  const sub = {}
  for (const h of indices)
    for (let j = 0; j < 3; j++)
      for (const i of ['1', '2', 'T']) {
        const s = keys[j]
        sub[s + i + h] = [s + '_{' + i + (h ? ',' + h : '') + '}', cols[j], 0.088]
      }
  await load({ ...defs, ...sub, ...extra })
}
function delims(x, y, w, h, f, col = M, width = 4) {
  if (f <= 0) return
  for (const i of [-1, 1]) {
    const l = x + (i * w) / 2,
      u = y - h / 2,
      g = min(w * 0.15, 23)
    c.save()
    c.beginPath()
    c.moveTo(l - i * g, u)
    c.lineTo(l, u)
    c.lineTo(l, u + h)
    c.lineTo(l - i * g, u + h)
    c.setLineDash([f * (h + 2 * g), 2 * h + 2 * g])
    stroke(col, width)
    c.restore()
  }
}
function mat(j, x, y, s = 1, u = 1, suffix = '') {
  const k = keys[j]
  delims(x, y, 229 * s, 313 * s, E(u, 0, 0.74), M, 4 * s)
  const arr = [k + '1' + suffix, 'vd', k + 'T' + suffix]
  arr.forEach((term, i) => put(term, x, y + 101 * s * (i - 1), 68 * s, u, 0.21 + 0.186 * i, 0.48 + 0.25 * i))
}
function strip(j, x, y, s = 1, h = '', clock = () => 1) {
  const k = keys[j]
  const xx = i => x + [-265, -98, 65, 251][i] * s
  const arr = [k + '1' + h, k + '2' + h, 'dots', k + 'T' + h]
  arr.forEach((text, i) => put(text, xx(i), y, (i === 2 ? 60 : 74) * s, clock(i), 0, 1))
  return xx
}
function links(x, y, s = 1, progress = () => 1, alpha = 1) {
  const xx = i => x + [-265, -98, 65, 251][i] * s
  for (const [i, j] of [
    [0, 0],
    [1, 0],
    [1, 1],
    [3, 0],
    [3, 1],
    [3, 2],
    [3, 3]
  ]) {
    const p = progress(i, j)
    if (p <= 0) continue
    const a = xx(i),
      b = xx(j)
    arrow(a, y + 57 * s, mix(a, b, p), y + 57 * s + p * 145 * s, P, 3.8 * s, alpha * p, 12 * s)
  }
}
function quad(x, y, w, h, f, col = M) {
  if (!f) return
  c.save()
  c.beginPath()
  c.rect(x - w / 2, y - h / 2, w, h)
  c.setLineDash([f * 2 * (w + h), 2 * (w + h) + 0.5])
  stroke(col, 3)
  c.restore()
}
function duo(t, u = 0) {
  const p = E(t, 227.34, 231.39)
  const x = 960 - 451 * p
  const y = 207,
    s = 1.13 - 0.086 * p
  const late = ['1', '2']
  for (let j = 0; j < 3; j++) {
    const z = E(t, 272.49 + 2.44 * j, 274.12 + 2.44 * j)
    const draw = (h, v) => scope(v, () => strip(j, x, y + [0, 260, 458][j] * s, s, h))
    draw('', 1 - E(z, 0, 0.42))
    if (z > 0) draw('1', E(z, 0.42, 1))
  }
  links(x, y, s)
  quad(x, y + 211 * s, 769 * s, 647 * s, E(t, 241.35, 243.62))
  const other = 1411
  quad(other, y + 211 * s, 769 * s, 647 * s, E(t, 243.95, 247.24))
  const starts = [
    [250.81, 253.73, 255.66, 256.71],
    [259.37, 260.62, 261.07, 261.85],
    [263.4, 264.74, 265.44, 266.02]
  ]
  for (let j = 0; j < 3; j++)
    strip(j, other, y + [0, 260, 458][j] * s, s, '2', i => E(t, starts[j][i], starts[j][i] + 1.33))
  links(other, y, s, () => E(t, 267.44, 270.48))
}
function grid(x, y, d, n, f = 1, options = {}) {
  const { allow = (i, j) => j <= i, col = P, ink = () => 1, empty = 0 } = options
  const w = d / n
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const r = E(f, (0.56 * (i + j)) / (2 * n), 0.44 + (0.56 * (i + j)) / (2 * n))
      if (!r) continue
      const u = x - d / 2 + w * (j + 0.5),
        v = y - d / 2 + w * (i + 0.5),
        a = allow(i, j)
      if (!a && !empty) continue
      const h = w * 0.79 * r
      box(u - h / 2, v - h / 2, h, h, a ? col : M, a ? ink(i, j) : empty)
    }
}
module.exports = { ...base, init, keys, cols, delims, mat, strip, links, duo, quad, grid }
