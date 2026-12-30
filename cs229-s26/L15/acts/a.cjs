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
  quad
} = require('./attention.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math

async function init() {
  await load({
    hx: [T`h_t^{\rm out}`, B],
    sq: [T`\sum_{j=1}^t`, P, 0.07],
    ptj: [T`p_{t,j}`, P, 0.105],
    vj: [T`v_j`, G, 0.106],
    qtest: [T`x_{\rm test}`, C, 0.12],
    pmodel: [T`p_\theta`, P, 0.08],
    up: [T`\leftarrow`, W]
  })
}
const names = ['Q', 'KY', 'V']
// Old board already has three horizontal rows at the first spoken syllable.
function review(t) {
  const x = 960 - 411 * E(t, 13.43, 18.18) + 571 * E(t, 83.22, 90.54),
    s = 1.14 - 0.13 * E(t, 13.43, 18.18),
    y = 440 - 224 * s
  const starts = [-1, 0.55, 1.81]
  for (let j = 0; j < 3; j++)
    strip(j, x, y + [0, 260, 458][j] * s, s, '', i => E(t, starts[j] + 0.64 * i, starts[j] + 0.64 * i + 1.71))
  const mask = E(t, 9.28, 13.31)
  links(x, y, s, (i, j) => E(t, 1.93 + i * 0.86, 3.57 + i * 0.82) * (i === 3 ? mask : 1))
  const u = E(t, 15.24, 20.7)
  const tx = 1403,
    ty = 438
  if (t < 51.89) {
    // Reorder the same interactions into the score plane for a GPU.
    const g = E(t, 31.05, 36.98),
      n = 11,
      d = 475
    const spacing = E(t, 33.45, 38.18) * (1 - E(t, 40.08, 44.58))
    const weight = d / n
    for (let i = 0; i < n; i++)
      for (let j = 0; j <= i; j++) {
        const q = E(u, (0.46 * i) / n, 0.54 + (0.45 * i) / n),
          w = weight * q * 0.77
        const ix = tx + (j - 5) * weight + floor(j / 4) * 18 * spacing,
          iy = ty + (i - 5) * weight + floor(i / 4) * 18 * spacing
        if (!w) continue
        box(
          ix - w / 2,
          iy - w / 2,
          w,
          w,
          P,
          (1 - E(t, 45.48, 49.71)) * (0.62 + (0.38 * (1 + cos((i - j) * 0.9))) / 2)
        )
      }
    scope(1 - E(t, 45.48, 49.71), () => {
      put('Q', tx - 299, ty, 65, t, 20, 21.31)
      put('KT', tx, ty - 314, 65, t, 21.3, 22.86)
      note('GPU', tx, 785, 59, M, t, 34.47, 36.67)
    })
  }
  if (t >= 47.28 && t < 88.2) {
    const u = win(t, 50.91, 57.3, 1.73) + win(t, 59.17, 62.73, 1.03)
    const s = E(t, 62.32, 64.63)
    const v = win(t, 48.11, 84.51, 2.83)
    scope(v, () => {
      const m = eq('qtest arr pmodel arr toY', 1401, 453, 65)
      scope(u, () => eq('left t1 sep y1 right ld', 1401, 276, 58))
      const est = eq('theta up hat', 1401, 652, 69, t, 64.1, 68.67)
      under(est[0], t, 68.5, 71.53, Y)
    })
  }
}
function single(t) {
  const shift = E(t, 159.8, 164.71),
    left = E(t, 178.5, 182.48)
  const x = 1120 - 160 * E(t, 125.46, 129.01) - 467 * shift + 467 * left,
    s = 1.15 - 0.08 * shift - 0.39 * left
  const y = 438 - 222 * s - 176 * left
  const marks = [
    [105.36, 106.53, 106.84, 107.29],
    [113.65, 114.49, 114.96, 116.04],
    [119.78, 120.75, 121.76, 122.83]
  ]
  const u = E(t, 90.46, 94.53) * (1 - E(t, 103.37, 105.64))
  for (let j = 0; j < 3; j++) {
    const k = names[j],
      yy = y + [0, 260, 458][j] * s
    strip(j, x, yy, s, '', i => E(t, marks[j][i], marks[j][i] + 1.12))
    put(k, 416, yy, 84, t, 95.2 + j * 0.68, 96.52 + j * 0.68, 1 - E(t, 124.23, 126.36))
  }
  if (t < 144.56) {
    // No edge from a query to a key to its right.
    const m = win(t, 127.69, 135.85, 1.71)
    links(x, y, s, (i, j) => m * (i === 3 ? 1 : 0))
    note('softmax', x, y + 353 * s, 56, P, t, 130.26, 131.84, 1 - E(t, 135.11, 136.63))
    arrow(x + 279, y + 88, x - 292, y + 88, P, 4, win(t, 137.18, 143.83, 1.2), 15)
  }
  links(x, y, s, (i, j) =>
    i === 0
      ? E(t, 145.72, 147.09)
      : i === 1
        ? E(t, 148.69 + 0.89 * j, 150.18 + 0.92 * j)
        : E(t, 153.44 + 0.83 * (3 - j), 155.01 + 0.91 * (3 - j))
  )
  if (shift > 0 && left < 1)
    scope(E(shift, 0.75, 1) * (1 - E(left, 0, 0.31)), () => {
      // q is the horizontal axis here, so the visible triangle is upper.
      const x = 1375,
        y = 422,
        n = 9
      const r = 1 - E(t, 171.92, 173.78)
      grid(x, y, 437, n, shift, {
        allow: (i, j) => i <= j,
        empty: 0.2,
        ink: (i, j) => 0.63 + 0.37 * E(t, 164 + 0.24 * j, 166 + 0.26 * j)
      })
      put('qry', x, y - 283, 70)
      put('key', x - 297, y, 70)
      const a = win(t, 168.4, 172.12, 0.93)
      line(x + 197, y - 206, x + 197, y + 198, C, 4.5, a)
      eq('hx eq sq ptj vj', x, 750, 63, t, 173.26, 178.68)
    })
}
function matrices(t) {
  const u = E(t, 200.62, 203.25),
    s = 1 - 0.075 * u,
    y = 671 - 434 * u
  scope(1 - E(t, 226.24, 229.52), () => {
    for (let j = 0; j < 3; j++) {
      const start = [180.55, 187.21, 192.48][j],
        end = [186.9, 192.26, 198.17][j]
      const x = 378 + 580 * j
      put(names[j], x - 144, y, 80 * s, t, start, start + 1.18)
      put('eq', x - 43, y, 68 * s, t, start + 0.63, start + 1.77)
      mat(j, x + 122, y, s, E(t, start + 0.73, end))
    }
  })
  const r = E(t, 227.46, 231.33)
  const f = row('sf left Q KT plus mask right V', 960 + 456 * r, 607 - 165 * r, 99 - 35 * r)
  const marks = [217.09, 218.71, 203.21, 204.1, 207.65, 208.38, 219.5, 221.54]
  f.forEach((p, j) => item(p, t, marks[j], marks[j] + 1.63))
  under(f[2], t, 205.2, 207.63, C)
  under(f[3], t, 205.62, 207.63, Y)
  const z = win(t, 209.14, 217.62, 1.18)
  if (z)
    scope(z, () => {
      // A disallowed entry in the additive mask is negative infinity.
      const m = row('mask to inf', f[5].x, 791, 67)
      put('inf', f[5].x, 787, 71, t, 213.36, 214.92)
      follow(t, [f[5].x, 680], [f[5].x, 722], 210.62, 212.41, R)
    })
  under(f[0], t, 219.53, 221.73, P)
  under(f[7], t, 222.6, 224.31, G)
}
function draw(t) {
  if (t < 104.83) scope(1 - E(t, 100.81, 104.83), () => review(t))
  if (t >= 95.2 && t < 202.04) scope(1 - E(t, 198.24, 201.06), () => single(t))
  if (t >= 180.51 && t < 240.62) scope(1 - E(t, 236.26, 240.61), () => matrices(t))
  if (t >= 230.61) scope(E(t, 230.61, 233.13), () => duo(t))
}
module.exports = { init, draw }
