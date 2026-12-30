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
  box,
  under,
  per
} = require('./seq.cjs')
const { PI, sin, cos, min, max, abs, exp } = Math
const I = require('./interface.cjs')
async function init(extra = {}) {
  await I.init({
    mlp: ['\\text{MLP}', Y],
    att: ['\\text{attention}', B],
    uT: ['u_T', L, 0.075],
    hIn: ['h^{\\text{in}}', L],
    hOut: ['h^{\\text{out}}', B],
    singleHead: ['\\text{single-head attention}', B],
    ...extra
  })
}
function block(x, y, w, h, k, color, a = 1, r = 11) {
  if (!k) return
  scope(a, () => {
    c.beginPath()
    c.roundRect(x - w / 2, y - h / 2, w, h, r)
    c.setLineDash([k * 2 * (w + h), 2 * (w + h) + 1])
    stroke(color, 3.8)
  })
}
function vrow(x, y, s, k, color, n = 6) {
  const d = s / n
  for (let j = 0; j < n; j++)
    dot(x + d * (j - (n - 1) / 2), y, color, E(k, (j * 0.55) / n, 0.45 + (j * 0.55) / n) * d * 0.29)
}
function attentionBar(t, x, y, w, h, k, a = 1, name = 'att', size = 48) {
  block(x, y, w, h, k, B, a)
  put(name, x, y, size, k, 0.34, 1, a)
}
function mlpGrid(t, x, y, s, k, a = 1) {
  if (k <= 0) return
  const rows = [3, 5, 3],
    pts = []
  scope(a, () => {
    for (let [j, n] of rows.entries()) {
      const xx = x - 2 * s * (j - 1)
      const pts2 = Array.from({ length: n }, (_, i) => [x + (i - (n - 1) / 2) * s * 1.51, y + (1 - j) * s])
      if (j > 0)
        for (let p of pts[j - 1]) for (let q of pts2) trace(p, q, E(k, 0.26 * j, 0.62 + 0.26 * j), M, 2.3)
      pts.push(pts2)
    }
    for (let [j, v] of pts.entries())
      for (let q of v) dot(...q, [B, Y, L][j], E(k, j * 0.39, 0.22 + j * 0.39) * s * 0.31)
  })
}
const cols = [371, 762, 1153, 1544]
function stack(t, changing = false) {
  const { u } = view(t)
  const lean = changing ? E(t, 2581.47, 2589.32) : 0
  const extend = E(t, 2437.46, 2442.41),
    raised = E(t, 2413.06, 2416.55)
  const ybase = 636 + 104 * raised + 84 * extend
  const yt0 = ybase - 141
  const dy = mix(166, 128, extend)
  const mlpY = yt0 - dy,
    yt1 = mlpY - dy,
    mlpY1 = yt1 - dy
  const fwd = E(t, 2549.16, 2553.51),
    bwd = E(t, 2556.02, 2559.77)
  const redos =
    E(t, 2471.81, 2475.61) - E(t, 2489.26, 2493.17) + E(t, 2502.68, 2506.78) - E(t, 2509.67, 2511.21)
  const fuse = E(t, 2493.28, 2497.89) - E(t, 2499.34, 2503.31)
  const focus = E(t, 2455.9, 2458.72) - E(t, 2461.8, 2464.8)
  const inspect = E(t, 2463.31, 2467.44) - E(t, 2470.94, 2473.3)
  const layerq = E(t, 2403.38, 2404.74) - E(t, 2409.35, 2411.18)
  const ext = 1 - lean
  const fade = 1 - E(lean, 0, 0.44)
  for (let [i, x] of cols.entries()) {
    const p = E(t, 2374.13 + i * 0.98, 2375.61 + i * 0.98)
    const key = ['em1', 'em2', 'dots', 'emT'][i]
    put(key, x, ybase, 64, t, 2374.04 + i * 0.87, 2375.17 + i * 0.87, fade)
    ray([x, ybase - 46], [x, yt0 + 54], E(t, 2388.11 + i * 0.93, 2389.03 + i * 0.93), G, 4, 14, fade)
  }
  const o = E(t, 2563.42, 2566.61) - E(t, 2569.2, 2571.63)
  const m = E(t, 2568.26, 2571.19) - E(t, 2573, 2576)
  for (let j of [0, 1]) {
    const y = mix(j ? yt1 : yt0, 437, j ? 0 : E(lean, 0.43, 1)),
      Yt = j ? mlpY1 : mlpY
    const step = E(t, j ? 2415.19 : 2378.74, j ? 2417.39 : 2383.83)
    const width = mix(1470, 1511, lean)
    const fac = j ? fade : 1
    block(958, y, width, 81, step, B, fac)
    put('att', 958, y, 48, step, 0.34, 1, fac * (1 - E(o, 0, 0.48)) * (1 - E(fuse, 0, 0.3)))
    if (o > 0.47)
      scope(E(o, 0.47, 1), () => {
        block(958, y, width, 81, 1, B, o)
        for (let i = 0; i < 5; i++) {
          const x = 385 + i * 284
          for (let offset of [-1, 1]) {
            const X = x + offset * 65
            for (let a = 0; a < 3; a++)
              for (let b = 0; b < 3; b++)
                box(X + (a - 1) * 16 - 6, y + (b - 1) * 16 - 6, 12, 12, offset === 1 ? C : Y, o)
          }
          put('times', x, y, 37, t, -1, 0, o)
        }
      })
    if (focus) block(958, y, 1471, 82, focus, C, focus)
    if (t > 2492 && t < 2505) {
      scope(E(fuse, 0.25, 1), () => {
        box(247, y - 33, 1422, 66, K)
        for (let [i, x] of cols.entries())
          for (let [d, X] of cols.entries()) {
            trace(
              [x, y + 34],
              [X, y - 34],
              E(t, 2493.53 + i * 0.22, 2496.87 + i * 0.42),
              i === d ? Y : C,
              3.4,
              1
            )
          }
      })
    }
    for (let [i, x] of cols.entries()) {
      const start = j ? 2421.6 + 0.56 * i : 2393.44 + i * 1.3
      const a = j ? 2424.46 + i * 0.83 : [2399.6, 2401.41, 2411.31, 2413.41][i]
      const reveal = E(t, a, a + (j ? 1.04 : 1.91))
      const lifted = E(t, start, start + 0.94)
      const ax = x + 0
      const grid = i === 0 && !j ? max(layerq, inspect, m) : max(inspect, m)
      const hasOutput = E(t, a - 0.38, a + 0.47)
      const yw = Yt + 51
      scope(fade, () => {
        if (!j && hasOutput < 1) vrow(x, y - 97, 117, lifted * (1 - hasOutput), B)
        const target = mix(y - 66, yw, hasOutput)
        const r = j ? lifted : lifted * hasOutput
        ray([x, y - 42], [x, target], r, B, 4, 13)
        if (grid < 1) {
          block(x, Yt, 198, 76, reveal, Y, 1 - grid)
          put('mlp', x, Yt, 45, t, a + 0.27, a + (j ? 1.2 : 2.23), 1 - E(grid, 0, 0.47))
        }
        if (grid) mlpGrid(t, x, Yt, 30, 1, E(grid, 0.42, 1))
        const k = j ? E(t, 2441.32, 2443.65) : E(t, 2415.36 + i * 0.54, 2416.54 + i * 0.66)
        if (!j) ray([x, Yt - 41], [x, yt1 + 52], k, L, 4, 13)
        else put('vdots', x, 221, 43, t, 2441.08, 2442.45)
        for (let side of [-1, 1])
          if (redos > 0) dash(x + side * 119, Yt + 47, x + side * 119, Yt - 53, Y, 2.7, redos)
        const f = E(fwd, 0.12 + j * 0.4, 0.5 + j * 0.4) - E(bwd, 0.54 - 0.46 * j, 0.98 - 0.46 * j)
        const back = E(bwd, 0.07 + (1 - j) * 0.44, 0.44 + (1 - j) * 0.44) - E(t, 2560.61, 2562.33)
        if (f > 0 && i === 0) ray([1803, y + 33], [1803, Yt - 32], f, G, 5.4, 16, f)
        if (back > 0 && i === 0) ray([114, Yt - 33], [114, y + 33], back, O, 5.4, 16, back)
      })
    }
  }
  scope(fade, () => {
    for (let [i, x] of cols.entries()) {
      const k = E(t, 2441.87 + i * 0.67, 2443.07 + i * 0.67)
      block(x, 140, 189, 59, k, Y)
      put('mlp', x, 140, 42, t, 2442.32 + i * 0.63, 2443.89 + i * 0.63)
      ray([x, 109], [x, 80], E(t, 2445.16 + i * 0.67, 2446.39 + i * 0.67), L, 3.9, 12)
      put(['u1', 'u2', 'dots', 'uT'][i], x, 45, 56, t, 2446.14 + i * 0.96, 2447.56 + i * 0.96)
    }
  })
  return { cols, ybase, yt0, yt1 }
}
module.exports = { init, mlpGrid, vrow, attentionBar, block, cols, stack }
