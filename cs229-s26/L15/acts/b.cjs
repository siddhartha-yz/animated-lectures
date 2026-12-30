'use strict'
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
  band,
  groups,
  linksG,
  example,
  orientation,
  cache,
  flow
} = require('./groups.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math

async function init() {
  await load({
    lin: [T`O(T)`, W],
    sq: [T`O(T^2)`, P],
    num: [T`n_h`, C],
    headid1: ['1', C],
    headid2: ['2', C]
  })
}
// The same two heads keep all K,V rows; only the current query survives.
function decode(t) {
  const v = E(t, 290.23, 296.75),
    w = E(t, 304.61, 309.19)
  const z = E(t, 316.84, 324.68)
  const scale = 1.044 - 0.29 * v
  const y = 207 - 52 * v
  const r = E(t, 340.78, 347.49)
  const d = E(t, 326.57, 333.84)
  for (let j = 0; j < 2; j++) {
    const x = 509 + 902 * j
    const suffix = String(j + 1)
    const yk = y + 260 * scale,
      yv = y + 458 * scale
    const xT = x + 251 * scale
    scope(1 - E(z, 0.08, 0.91), () => quad(x, y + 211 * scale, 769 * scale, 647 * scale, 1))
    strip(0, x, y, scale, suffix, i => (i === 3 ? 1 : 1 - E(z, 0.15 * i, 0.5 + 0.15 * i)))
    scope(1 - E(z, 0.17, 0.81), () => links(x, y, scale))
    links(x, y, scale, (i, k) => (i === 3 ? E(z, 0.81, 1) : 0))
    strip(1, x, yk, scale, suffix)
    strip(2, x, yv, scale, suffix)
    quad(x, (yk + yv) / 2, 736 * scale, 364 * scale, d, M)
    const a = 1 - E(t, 303.57, 306.01)
    if (a) scope(a, () => grid(x, 678, 221, 10, E(t, 296.01, 300.62), { empty: 0.23 }))
    const size = 1 - E(t, 335.27, 339.65)
    under({ x: xT, y, w: 97, h: 49 }, t, 325.59, 328.61, C)
    under({ x, y: yk, w: 492, h: 47 }, t, 328.61, 331.92, Y)
    if (j === 0 || t > 341) {
      note('KV cache', x, 659, 62, W, t, j ? 341.54 : 337.41, j ? 344.27 : 339.45)
    }
  }
  put('sq', 960, 680, 66, t, 300.41, 303.35, 1 - E(t, 304.99, 306.36))
  put('lin', 960, 680, 66, t, 308.31, 311.76, 1 - E(t, 337.46, 341.82))
}
function kv(x, y, w, h, p, n = 1, nn = 12) {
  if (p <= 0) return
  const dx = w / nn,
    dy = h / n
  for (let i = 0; i < n; i++)
    for (let j = 0; j < nn; j++) {
      const z = E(
        p,
        (0.72 * (i + j * 0.36)) / (n + nn * 0.36),
        0.28 + (0.71 * (i + j * 0.36)) / (n + nn * 0.36)
      )
      const a = x - w / 2 + dx * j,
        b = y - h / 2 + dy * i,
        u = dx * 0.86
      box(a, b + 0.06 * dy, u, dy * 0.39, Y, z)
      box(a, b + 0.48 * dy, u, dy * 0.39, G, z)
    }
}
// The cells are unnumbered occupancy diagrams, not GPU measurements.
function occupancy(t) {
  const x = 960 - 364 * E(t, 400.43, 405.33)
  const y = 406
  const w = 796,
    h = 403
  const slide = E(t, 349.5, 354.11)
  quad(x, y, w, h, slide)
  note('GPU memory', x, 115, 58, W, t, 350.03, 353.19)
  const f = E(t, 376.94, 380.98),
    g = E(t, 380.16, 383.69)
  const shrink = E(t, 443.33, 448.48)
  const mult = E(t, 390.64, 396.79)
  for (let i = 0; i < 10; i++) {
    const hh = i ? 33 : 320 * (1 - E(f, 0, 0.41)) + 33 * E(f, 0, 0.41)
    const p = i ? E(f, 0.4 + i * 0.044, 0.581 + i * 0.045) : E(t, 357.72, 366.28)
    if (!p) continue
    const n = x - w / 2 + 36,
      b = y - 162 + i * 33 + hh / 2
    const ww = 731 - 408 * shrink
    kv(n + ww * 0.5, b, ww, hh, p, 1, 19)
  }
  note('1 sequence', x, 728, 56, W, t, 371.38, 374.25, 1 - E(f, 0, 0.49))
  note('10 sequences', x, 728, 56, W, t, 379.09, 380.39, E(f, 0.49, 1) * (1 - E(g, 0, 0.41)))
  note('100 sequences?', x, 728, 56, W, t, 381.69, 383.19, E(g, 0.41, 1) * (1 - E(t, 383.72, 385.86)))
  note('Batch size', x, 721, 57, W, t, 391.24, 394.01, 1 - E(t, 441.31, 444.57))
  const j = E(t, 400.57, 405.52)
  if (j)
    scope(j, () => {
      const x2 = 1458
      note('Arithmetic intensity', x2, 245, 48, P, t, 401.74, 405.75)
      note('GPU compute', x2, 562, 51, C, t, 413.12, 415.78)
      follow(t, [x + 432, 441], [1186, 441], 409.68, 412.54, M)
      const v = win(t, 423.83, 438.43, 1.6)
      note('MFU', x2, 691, 55, W, t, 424.19, 426.29, v)
      for (let i = 0; i < 10; i++) {
        const p = E(t, 409.38 + i * 0.13, 412.13 + i * 0.18)
        if (p) {
          quad(x2 - 153 + 34 * i, 441, 22, 106, p, C)
          const w =
            E(t, 411.73 + i * 0.24, 413.52 + i * 0.27) *
            (i < 4 ? 1 : 1 - E(t, 415.24 + 0.31 * i, 417.53 + 0.32 * i))
          box(x2 - 161 + 34 * i, 491 - 100 * w, 16, 100 * w, C, w)
        }
      }
    })
}
function returnHeads(t) {
  const w = E(t, 455.38, 461.34)
  const merge = E(t, 490.37, 495.65)
  for (let i = 0; i < 2; i++) {
    const x = 509 + 902 * i,
      h = String(i + 1)
    const y = 237
    const p = E(t, 470.33, 475.29)
    const base = mix(x, 960, merge)
    scope(1 - E(t, 502.33, 506.82), () => strip(0, x, y, 1, h))
    if (i === 0 || merge < 0.83) {
      scope(i ? 1 - E(merge, 0.06, 0.31) : 1, () => {
        strip(1, base, 495, 1, h)
        strip(2, base, 707, 1, h)
      })
    }
    bezier(x, y + 69, base, 426, p, P, 0, 1 - E(t, 502.12, 505.17))
    const tag = put(
      i ? 'headid2' : 'headid1',
      x,
      115,
      65,
      t,
      i ? 483.11 : 481.46,
      i ? 484.55 : 482.83,
      1 - E(t, 501.14, 505.15)
    )
    under(tag, t, 484.92, 487.48, C)
    under({ x, y, w: 582, h: 74 }, t, 475.72, 478.94, C)
    under({ x, y: 495, w: 582, h: 74 }, t, 487.56, 488.62, Y)
    under({ x, y: 707, w: 582, h: 74 }, t, 488.7, 490.45, G)
  }
  note('GQA', 960, 437, 68, P, t, 457.79, 461.74, 1 - E(t, 469.88, 473.66))
}
function draw(t) {
  if (t < 353.51) scope(1 - E(t, 348.46, 352.4), () => decode(t))
  if (t > 349.47 && t < 453.86) scope(1 - E(t, 449.31, 453.86), () => occupancy(t))
  if (t > 449.17 && t < 462.51)
    scope(win(t, 449.17, 462.5, 2.26), () => {
      note('KV cache', 570, 714 + 115 * E(t, 451.04, 453.44), 56, W, t, 449.17, 450.6)
    })
  if (t > 452.84 && t < 516.31) scope(E(t, 452.84, 455.53) * (1 - E(t, 510.2, 516.31)), () => returnHeads(t))
  if (t >= 504.87 && t < 686.31) scope(1 - E(t, 682.35, 684.63), () => groups(t))
  if (t >= 682.91) example(t)
}
module.exports = { init, draw }
