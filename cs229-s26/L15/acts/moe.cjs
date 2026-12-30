'use strict'
const base = require('./attention.cjs')
const {
  c,
  T,
  C,
  W,
  Y,
  G,
  L,
  O,
  P,
  B,
  M,
  R,
  K,
  scope,
  box,
  quad,
  line,
  disk,
  put,
  label,
  model,
  init: load,
  eq,
  arrow,
  E,
  win,
  mix,
  note,
  render,
  row,
  sequence,
  under
} = base
const { sin, cos, PI, floor, min, max, abs } = Math
const hues = [C, Y, G, O, L, B, R, P]
async function init(extra = {}) {
  const m = {}
  for (let j = 0; j < 8; j++) m['exp' + j] = ['E_{' + (j + 1) + '}', hues[j], 0.097]
  await load({
    ...m,
    expi: ['E_i', G, 0.077],
    expk: ['E_k', L, 0.098],
    expm: ['E_m', L, 0.098],
    exps: ['E_s', O, 0.099],
    input: ['v', L, 0.098],
    outm: ['o', B, 0.11],
    hh: ['h', L],
    hid: ['h_t', L, 0.11],
    mlp: [T`\mathrm{MLP}`, W],
    ffn: [T`\mathrm{FFN}`, M],
    dd: ['d', Y],
    k: ['k', O],
    mm: ['m', C],
    sset: ['S', O],
    ss: ['s', O],
    neight: ['8', O],
    ntotal: ['128', C],
    nlarge: ['256', C],
    ntril: [T`10^{12}`, W, -0.11],
    names: [T`30\mathrm{B}`, C],
    active: [T`\mathrm{A}3\mathrm{B}`, O],
    dash: [T`\text{-}`, W],
    ...extra
  })
}
function align(p, j, fn, bias = 446) {
  c.save()
  c.translate(960 + j * bias * p, 439)
  c.scale(1 - 0.51 * p, 1 - 0.51 * p)
  c.translate(-960, -439)
  fn()
  c.restore()
}
// Elongated strokes encode a single vector, not individual experts.
function vector(x, y, w, h, col, progress, n = 11) {
  const a = w / n
  for (let i = 0; i < n; i++) {
    const p = E(progress, (0.61 * i) / n, 0.38 + (0.62 * i) / n)
    if (!p) continue
    box(x - w / 2 + a * (i + 0.07), y - h / 2, a * 0.85, h, col, p)
  }
}
function net(x, y, s = 1, u = 1, col = Y) {
  if (u <= 0) return
  const pt = (i, j) => [x + (j - ([3, 5, 3][i] - 1) / 2) * 39 * s, y - 59 * s * (i - 1)]
  for (let i = 0; i <= 1; i++)
    for (let j = 0; j < [3, 5][i]; j++)
      for (let k = 0; k < [5, 3][i]; k++) {
        const a = pt(i, j),
          b = pt(i + 1, k)
        const z = E(u, i * 0.35 + 0.03 * j, i * 0.35 + 0.03 * j + 0.42)
        if (z) line(...a, mix(a[0], b[0], z), mix(a[1], b[1], z), col, 2.4 * s, z * 0.81)
      }
  for (let i = 0; i <= 2; i++)
    for (let j = 0; j < [3, 5, 3][i]; j++) {
      const a = pt(i, j),
        z = E(u, 0.35 * i, 0.35 * i + 0.29)
      if (z) {
        disk(...a, 13 * z * s, K)
        disk(...a, 9 * z * s, i === 0 ? L : i === 2 ? B : col)
      }
    }
}
function expert(t, x, y, id, s = 1, a = -2, b = -1, z = 1, col) {
  const key = 'exp' + id,
    ink = col ?? (id === 'k' || id === 'm' ? L : id === 's' ? O : hues[id])
  scope(z, () => {
    quad(x, y, 180 * s, 142 * s, E(t, a, b), ink)
    put(key, x, y, 84 * s, t, a + 0.34 * (b - a), b)
  })
}
// Each cell represents ONE expert. No claim about actual physical memory layout.
function pool(t, x, y, n = 128, k = 8, w = 880, h = 413, v = 1, p = 1, z = 0) {
  const m = n === 8 ? 4 : 16,
    r = n / m
  const dx = w / m,
    dy = h / r
  for (let j = 0; j < n; j++) {
    const u = E(v, (0.74 * j) / n, 0.26 + (0.74 * j) / n)
    if (!u) break
    const hot = j % (n / k) === (floor(j / (n / k)) * 7 + 3) % (n / k)
    const f = hot ? p : 0
    const col = f > 0.34 ? O : C
    const X = x + ((j % m) - (m - 1) / 2) * dx,
      Y = y + (floor(j / m) - (r - 1) / 2) * dy
    const rr = E(u, 0, 0.87)
    const ix = j % (n / k) === 0
    box(
      X - 0.413 * dx * rr,
      Y - 0.397 * dy * rr,
      0.826 * dx * rr,
      0.794 * dy * rr,
      col,
      0.49 + 0.32 * (1 - p) + 0.51 * f
    )
    if (hot && p && z) {
      const end = x + (floor(j / (n / k)) - (k - 1) / 2) * dx * 1.25
      box(mix(X, end, z) - 0.413 * dx, mix(Y, y + h / 2 + 128, z) - 0.397 * dy, 0.826 * dx, 0.794 * dy, O, z)
    }
  }
}
function amount(t) {
  const head = sequence('names dash active', 960, 438 - 203 * E(t, 2215.04, 2218.11), 122, t, [
    [2210.68, 2211.69],
    2211.45,
    [2211.71, 2214.56]
  ])
  under(head[0], t, 2216.87, 2222.95, C)
  under(head[2], t, 2223.92, 2227.47, O)
  const p = E(t, 2215.77, 2219.67),
    z = E(t, 2223.71, 2226.37)
  const run = win(t, 2233.83, 2239.13, 1.83)
  for (let i = 0; i < 30; i++) {
    const f = E(p, i * 0.023, 0.33 + i * 0.023)
    const g = i < 3 ? z * (1 - run) : i >= 18 && i < 21 ? run : 0
    const x = 960 + (i - 14.5) * 48
    box(x - 19, 548 - 62 * f, 38, 124 * f, C, 0.98 - 0.51 * z)
    if (g) box(x - 19, 486, 38, 124, O, g)
  }
  const bar = E(t, 2219.97, 2221.77)
  line(246, 451, 246 + 1428 * bar, 451, C, 3.7, bar)
  note('Total', 960, 401, 52, C, t, 2218.31, 2220.24)
  const center = 312 + 18 * 48 * (run > 0.5 ? 1 : 0)
  const A = E(t, 2225.59, 2227.69) * abs(2 * run - 1)
  line(center - 66, 645, center - 66 + 132 * A, 645, O, 3.7, A)
  note('Active', center, 719, 54, O, t, 2226.37, 2228.76, abs(2 * run - 1))
}
module.exports = { ...base, init, hues, expert, vector, net, pool, align, amount }
