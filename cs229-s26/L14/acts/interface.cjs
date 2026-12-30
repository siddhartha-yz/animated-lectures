'use strict'
// Shared geometry across the token, embedding and autoregressive diagrams.
const {
  c,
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
  init: load,
  put,
  row,
  eq,
  item,
  render,
  trace,
  line,
  dot,
  ray,
  lerp,
  E,
  mix,
  frame,
  bounds,
  note,
  view,
  box
} = require('./seq.cjs')
const { min, max, cos, sin, PI } = Math
async function init(extra = {}) {
  await load({
    x2: ['x_2', C, 0.07],
    x3: ['x_3', C, 0.07],
    x5: ['x_5', C, 0.07],
    index: ['x_i', C, 0.07],
    emb: ['e_{x_t}', G, 0.11],
    em0: ['e_{x_0}', G, 0.11],
    em1: ['e_{x_1}', G, 0.11],
    em2: ['e_{x_2}', G, 0.11],
    emT: ['e_{x_T}', G, 0.11],
    ev1: ['e_1', G, 0.08],
    ev2: ['e_2', G, 0.08],
    ev5: ['e_5', Y, 0.08],
    evV: ['e_{|V|}', G, 0.09],
    rd: ['\\mathbb R^{d}', W, -0.14],
    rvd: ['\\mathbb R^{|V|\\times d}', W, -0.16],
    rv: ['\\mathbb R^{|V|}', W, -0.16],
    vdots: ['\\vdots', M],
    transformer: ['\\text{Transformer}', B],
    gen: ['p_\\theta', P, 0.135],
    ind5: ['5', Y],
    ind1: ['1', Y],
    u1: ['u_1', L, 0.07],
    u2: ['u_2', L, 0.07],
    u3: ['u_3', L, 0.07],
    uT1: ['u_{T+1}', L, 0.075],
    bos: ['\\text{BOS}', Y],
    logits: ['\\text{logits}', L],
    prob: ['\\text{probability vector}', P],
    f: ['f_\\theta', Y, 0.08],
    ...extra
  })
}
function group(t, x, y, s = 72, a = 821.5, b = 828.6, A = 1) {
  const parts = row('gen left xt part pre right', x, y, s)
  const k = [0, 0.17, 0.24, 0.45, 0.53, 0.96, 1]
  for (const [i, p] of parts.entries()) item(p, t, mix(a, b, k[i]), mix(a, b, k[i + 1]), A)
  return parts
}
function square(t, x, y, w, h, a, b, A = 1, col = W) {
  const q = E(t, a, b)
  if (!q) return
  for (let side of [-1, 1]) {
    const u = x + w * side * 0.5,
      v = y - h * 0.5,
      edge = u - side * 20
    trace([edge, v], [u, v], E(q, 0, 0.13), col, 4, A)
    trace([u, v], [u, v + h], E(q, 0.1, 0.9), col, 4, A)
    trace([u, v + h], [edge, v + h], E(q, 0.87, 1), col, 4, A)
  }
}
function eMatrix(t, x, y, scale = 1) {
  const { u } = view(t)
  const X = scale
  const d = E(t, 973.9, 975.64) - E(t, 985.2, 986.92)
  const ids = ['ev1', 'ev2', 'vdots', 'ev5', 'vdots', 'evV']
  const initial = [-139, -45, 24, 45, 84, 141],
    final = [-162, -94, -45, 10, 76, 138]
  for (let i = 0; i < ids.length; i++) {
    const Y0 = y + mix(initial[i], final[i], d) * X
    const h = i === 3 ? d : i === 2 ? d : 1
    const col = i === 3 ? Y : G
    const times = [
      [914.38, 915.56],
      [915.68, 916.75],
      [917.28, 918.75],
      [974.35, 975.92],
      [917.28, 918.75],
      [919.09, 921.8]
    ]
    put(ids[i], x, Y0, (i === 4 || i === 2 ? 42 : 65 - 8 * d) * X, t, ...times[i], h)
    if (i === 4 || i === 2) continue
    const k = E(t, 955.58 + i * 0.39, 956.48 + i * 0.39) * h
    for (let side of [-1, 1])
      trace([x + side * (i === 5 ? 68 : 48) * X, Y0], [x + side * 135 * X, Y0], k, col, 3.8 * X, h)
  }
  square(t, x, y, 322 * X, 418 * X, 958.97, 962.46)
  eq('in rvd', x + 339 * X, y, 55 * X, t, 962.78, 966.8)
}
const tokenX = [218, 456, 692, 920, 1146]
function tokenRows(t, scale = 1, Dx = 0, Dy = 0, enabled = true) {
  const pos = tokenX.map(x => Dx + x * scale),
    y = Dy + 720 * scale,
    ey = Dy + 541 * scale
  const add = E(t, 857.37, 860.21)
  if (enabled) group(t, Dx + 672 * scale, Dy + 177 * scale, 68 * scale)
  const xa = pos[1],
    xb = pos[2],
    xd = pos[4]
  put('xs', xa, y, 70 * scale, t, 852.97, 854.46)
  put('x2', xb, y, 70 * scale, t, 858.3, 860.44)
  put('dots', mix((xa + xd) / 2, pos[3], add), y, 65 * scale, t, 854.5, 855.42)
  put('xT', xd, y, 70 * scale, t, 855.61, 857.46)
  const entry = [[998.84, 1000.6], [870.92, 874.56], [989.09, 991.25], null, [991.66, 994.03]]
  if (t > 998.8) {
    put('begin', pos[0], y, 70 * scale, t, 998.92, 1002.31)
    put('bos', pos[0], y + 91 * scale, 47 * scale, t, 1034, 1037.52)
  }
  for (let i of [0, 1, 2, 4]) {
    const [a, b] = i === 0 ? [1011.66, 1014.86] : entry[i]
    const k = E(t, a, a + 0.91)
    ray([pos[i], y - 51 * scale], [pos[i], ey + 60 * scale], k, M, 4 * scale, 15 * scale)
    put(['em0', 'em1', 'em2', '', 'emT'][i], pos[i], ey, 67 * scale, t, a + 0.63, b)
  }
  put('dots', pos[3], ey, 62 * scale, t, 991.39, 992.65)
  return { pos, y, ey }
}
function trans(t, x, y, w, h, a, b, A = 1) {
  const k = E(t, a, mix(a, b, 0.52))
  if (k <= 0) return
  scope(A, () => {
    c.beginPath()
    c.roundRect(x - w / 2, y - h / 2, w, h, 14)
    c.setLineDash([2 * (w + h) * k, 2 * (w + h) + 2])
    c.strokeStyle = B
    c.lineWidth = 4.4
    c.stroke()
    c.setLineDash([])
    put('transformer', x, y, min(h * 0.54, w * 0.143), t, mix(a, b, 0.46), b)
  })
}
function embMap(t, x = 1518, y = 178, s = 57, A = 1) {
  const parts = row('xt to emb in rd', x, y, s)
  for (let [i, p] of parts.entries())
    item(
      p,
      t,
      ...[
        [877.42, 879.89],
        [879.91, 880.87],
        [881.07, 883.27],
        [884.1, 885.37],
        [885.41, 888.21]
      ][i],
      A
    )
  return parts
}
function input(t, scale = 1, Dx = 0, Dy = 0, enabled = true, alpha = 1) {
  const out = tokenRows(t, scale, Dx, Dy, enabled)
  scope(alpha, () => {
    eMatrix(t, Dx + 1450 * scale, Dy + 565 * scale, 0.84 * scale)
    embMap(t, Dx + 1515 * scale, Dy + 175 * scale, 57 * scale)
  })
  return out
}
module.exports = { init, group, square, eMatrix, tokenRows, trans, embMap, input, tokenX }
