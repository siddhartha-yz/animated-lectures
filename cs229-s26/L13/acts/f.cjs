'use strict'
const {
  Y,
  C,
  G,
  L,
  O,
  W,
  P,
  M,
  R,
  mix,
  E,
  win,
  c,
  scope,
  at,
  view,
  note,
  put,
  eq,
  item,
  render,
  row,
  move,
  line,
  trace,
  ray,
  dot,
  bounds,
  transit,
  frame,
  loop,
  lerp,
  bezier,
  dash,
  circ,
  stroke
} = require('./rep.cjs')
const pairs = require('./column.cjs')
const { matrix, prod, formula } = pairs
async function init() {
  await pairs.init()
}
function focus(t, grid) {
  const { u, draw, add, box, circle, hl } = view(t)
  const switchTo = E(t, 1877.21, 1880.31)
  const naming = u(662, 663.93)
  grid.base(1, naming)
  const row = grid.across(1),
    col = grid.col(1)
  const h = mix(row.h, col.h, switchTo),
    w = mix(row.w, col.w, switchTo)
  const x = mix(row.x, col.x, switchTo),
    y = mix(row.y, col.y, switchTo)
  box({ x, y, w, h }, 636, 646.84, Y, 6)
  box(col, 647, 744, Y, 5)
  const dia = grid.slot(1, 1)
  frame(dia, t, 1832.63, 1836.8, G, 2)
  box(dia, 648, 649.66, G, 2)
  box(dia, 664, 668.51, G, 1)
  for (let j of [0, 3]) {
    box(grid.slot(j, 1), 638, 640, O, 1)
    box(grid.slot(1, j), 689.83, 693.28, O, 1)
  }
  draw('matS', grid.x, grid.y + 2.58 * grid.d, 61, 660.33, 662)
}
function long(t) {
  const { u, draw, add, hl, box, span } = view(t)
  const F = formula(t, 'long', 1250, 388, 1.012)
  const { U, D, pref, bar } = F
  const heading = 1 - E(t, 1946.41, 1948.18)
  note('for each', 1030, 161, 59, W, t, 1829.11, 1832.59, heading)
  note('row', 1245, 161, 56, Y, t, 1841.05, 1843.52, 1 - E(t, 1876.44, 1878.42))
  note('column', 1283, 161, 56, Y, t, 1883.9, 1888.31, heading)
  put('colx', mix(1345, 1418, E(t, 1878.63, 1883.62)), 161, 59, t, 1844.79, 1846.27, heading)
  item(pref[2], t, 1847.15, 1847.95)
  item(pref[3], t, 1848.17, 1851.54)
  item(U[0], t, 1853.9, 1856.49)
  item(U[1], t, 1856.3, 1856.97)
  // Board starts with phi_theta(x before he stops and checks the index.
  const w = U[2].w,
    xx = U[2].x - w / 2,
    yy = U[2].y
  const resume = E(t, 1891.41, 1895.65)
  if (t < 1895.65) {
    c.save()
    c.beginPath()
    c.rect(xx - 4, yy - 42, w * 0.382, 101)
    c.rect(xx - 4, yy - 7 - 38 * resume, w * (0.52 + 0.5 * resume) + 4, 108)
    c.clip()
    item(U[2], t, 1857.41, 1863.12)
    c.restore()
  } else item(U[2])
  const wrong = E(t, 1903.17, 1903.77)
  if (wrong < 1) put('ptj', U[3].x, U[3].y, U[3].s, t, 1898.34, 1902.78, 1 - wrong)
  item(U[3], t, 1903.73, 1905.18)
  item(U[4], t, 1904.79, 1905.61)
  bar(0.78 * E(t, 1852, 1854.25) + 0.22 * E(t, 1922.81, 1924.94))
  hl(U[2], 649, 652.22, C)
  hl(U[3], 652.41, 653.83, L)
  for (const [i, [start, end]] of [
    [1906.81, 1909.9],
    [1909.81, 1910.78],
    [1910.67, 1915.38],
    [1915.33, 1919.47],
    [1919.28, 1920.34]
  ].entries()) {
    item(D[i], t, start, end)
  }
  for (const [i, [a, b]] of [
    [1921.63, 1922.73],
    [1924.1, 1928.5],
    [1928.51, 1931.35],
    [1931.59, 1932.21],
    [1932.41, 1937.29],
    [1937.01, 1941.02],
    [1941.03, 1941.65]
  ].entries())
    item(D[i + 5], t, a, b)
  hl(bounds(D, 0, 4), 655, 656.57, G)
  hl(bounds(U, 2, 3), 658, 660, Y)
  if (t > at(662)) {
    const p = prod('i', 'j', 0, 0, 64, 560)
    const s = add('Sij eq vi ptj', 1253, 714, 63, 662, 663.84, 1 - u(664, 664.89))
  }
  return F
}
function compact(t) {
  const { u, draw, add, hl, box, circle, span } = view(t)
  // Keep the precise definition through the first replacement by S in the fraction.
  add('Sij eq vi ptj', 1253, 714, 63, 662, 663.84, 1 - u(664, 664.89))
  const p = u(664.04, 668.14)
  const F = formula(t, 'long', 1250, 388, 1.012)
  const A = formula(t, 'short', 1265, 321, 1.115)
  const split = u(664.22, 665.99),
    dn = u(667, 668.05)
  const { U, D, pref, bar } = A
  for (let i = 2; i < 4; i++) move(F.pref[i], pref[i], p)
  trace(
    [mix(F.x - F.w / 2, A.x - A.w / 2, p), mix(F.y, A.y, p)],
    [mix(F.x + F.w / 2, A.x + A.w / 2, p), mix(F.y, A.y, p)],
    1,
    W,
    3.6
  )
  const shrink = (src, dest, k) => {
    for (let [i, j] of [
      [0, 0],
      [1, 1],
      [4, 3]
    ])
      move(src[i], dest[j], k)
    // Compress the product as a unit inside the moving parentheses.
    const product = bounds(src, 2, 3),
      slot = dest[2],
      r = slot.w / product.w
    for (let j of [2, 3]) {
      const term = src[j]
      const end = { x: slot.x + (term.x - product.x) * r, y: slot.y, s: term.s * r }
      move(term, end, k, 0, 1 - E(k, 0, 0.59))
    }
    item(dest[2], k, 0.58, 0.98)
  }
  const pt = F.U.map(q => ({ ...q, y: q.y + mix(0, A.y - F.y, p) }))
  shrink(pt, U, split)
  const bt = F.D.map(q => ({ ...q, y: q.y + mix(0, A.y - F.y, p) }))
  shrink(bt, D, dn)
  move(bt[5], D[4], dn)
  move(bt[6], D[5], dn)
  shrink(bt.slice(7), D.slice(6), dn)
  hl(U[2], 666, 667.18, G)
  hl(D[2], 667.74, 668.76, G)
  return A
}
function underTerm(last, t) {
  const x = last.x,
    y = 550
  const u = E(t, 2020.25, 2022.58),
    a = 1 - E(t, 2034.41, 2036.47)
  if (u) {
    trace([x - last.w / 2, y], [x + last.w / 2, y], u, O, 3.7, a)
    put('Sij', x, y + 56, 56, t, 2022.66, 2024.18, a)
  }
}
function mono(t) {
  const { u, draw, add, hl, box, circle, span } = view(t)
  const F = formula(t, 'short', 1265, 321, 1.115)
  const { U, D, pref, bar } = F
  render(U)
  render(D)
  bar()
  const ln = 1 - u(674, 674.61) + u(677, 677.73) - u(695, 695.86) + u(699, 699.84)
  const minus = 1 - u(674, 674.61) + u(679, 679.68) - u(695, 695.86) + u(700, 700.63)
  item(pref[0], t, 1983.42, 1984.76, minus)
  item(pref[1], t, 1984.76, 1985.46, minus)
  item(pref[2], 1, -2, -1, minus)
  item(pref[3], 1, -2, -1, ln)
  for (let [k, a, b, col] of [
    [U[2], 669, 673, G],
    [D[2], 669.18, 673, G],
    [U[2], 680, 686, G],
    [D[8], 688, 690, O],
    [bounds(D, 5, 9), 691, 694, O],
    [bounds(D, 5, 9), 697, 698.7, O],
    [pref[3], 699, 700, Y],
    [pref[2], 700, 701, Y]
  ])
    hl(k, a, b, col)
  box({ ...bounds(D, 5, 9), y: F.y + 95, h: 155 }, 686, 688.13, O, 11)
  const last = bounds(D, 5, 9)
  underTerm(last, t)
  const frac = { x: F.x, y: F.y + 31, w: F.w, h: 299 }
  box(frac, 675, 677.12, C)
  box(frac, 695, 698.09, C)
  const first = 1 - u(686, 686.82)
  const positive = u(669.42, 670.56)
  const negative = u(692.01, 693.73)
  const end = u(702.09, 703.88)
  const leftX = mix(1004, 1025, end)
  const rightX = mix(1544, 1518, end)
  const firstY = 676
  span(669, 686.8, () => {
    draw('Sii', leftX, firstY, 76, 669.17, 669.91)
    ray([leftX + 101, firstY + 43], [leftX + 101, firstY - 43], positive, G, 6, 19)
    ray([leftX + 167, firstY], [rightX - 157, firstY], E(t, 1982.73, 1984), M, 4, 14, minus)
    put('rho', rightX, firstY, 80, t, 1983.42, 1984.76, minus)
    const b = 1 - minus
    if (b)
      scope(b, () => {
        put('up', F.x + F.w / 2 + 61, F.y, 96)
      })
    ray([rightX + 94, firstY - 43], [rightX + 94, firstY + 43], E(t, 1984.04, 1985.34), G, 6, 19, minus)
  })
  span(692, 702.14, () => {
    draw('Sij', leftX, firstY, 76, 692.13, 693.18)
    ray([leftX + 101, firstY - 43], [leftX + 101, firstY + 43], negative, O, 6, 19)
    ray(
      [leftX + 167, firstY],
      [rightX - 157, firstY],
      u(693.11, 694),
      M,
      4,
      14,
      1 - u(695, 695.86) + u(700, 700.63)
    )
    const raw = u(695, 695.86) - u(700, 700.63)
    draw('rho', rightX, firstY, 80, 693.41, 694.11, 1 - raw)
    if (raw) put('up', F.x + F.w / 2 + 61, F.y, 96, 1, -1, 0, raw)
    ray([rightX + 94, firstY - 43], [rightX + 94, firstY + 43], u(693.67, 694.61), G, 6, 19, 1 - raw)
  })
  if (end) {
    add('Sii up', 1040, 665, 84, 702, 703)
    add('Sij down', 1500, 665, 84, 703, 703.81)
  }
  box({ ...bounds(D, 0, 9), y: F.y + 95, h: 155 }, 704.15, 706.56, Y, 11)
  return F
}
function draw(t) {
  const { u, span } = view(t)
  const shrink = u(638.41, 640)
  const grid = matrix(mix(516, 374, shrink), 494, 1 - 0.316 * shrink)
  focus(t, grid)
  if (t < at(639.5))
    scope(1 - u(638.23, 639.5), () => {
      const p = prod('i', 'i', 1345, 285, 63, 775)
      const q = prod('i', 'j', 1345, 578, 63, 775)
      render(p)
      render(q)
      ray([1350, 224], [1350, 136], 1, G, 5.7, 16)
      ray([1350, 646], [1350, 734], 1, O, 5.7, 16)
    })
  if (t < at(664)) long(t)
  else if (t < at(668.92)) compact(t)
  else mono(t)
}
module.exports = { init, draw, mono, focus }
