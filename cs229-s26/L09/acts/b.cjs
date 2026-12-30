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
  data,
  kms,
  plane,
  axes,
  center,
  cross,
  loop,
  tip,
  curve
} = require('./kmeans.cjs')
const { PI, max, min, cos, sin, hypot } = Math
const extra = {
  x4: ['x^{(4)}', W, -0.09],
  c2: ['C^{(2)}', P, -0.15],
  c4: ['C^{(4)}', P, -0.15],
  rd: [T`\mathbb R^d`, W, -0.16],
  mr: [T`\mu^{(1)}`, R],
  mb: [T`\mu^{(2)}`, C],
  mn1: [T`\mu^{(1)}_2`, C],
  mn2: [T`\mu^{(2)}_2`, R],
  vals: [T`i=1,\ldots,n`, M],
  d1: [T`\mu^{(1)}`, Y],
  d2: [T`\mu^{(2)}`, Y],
  four: ['4', Y, -0.08]
}
const carry = require('./a.cjs')
async function init() {
  await carry.init()
  await load(extra)
}
const first = [
  [332, 188],
  [332, 218],
  [360, 209],
  [430, 156],
  [432, 125],
  [463, 146]
]
const second = [
  [326, 132],
  [326, 161],
  [363, 155],
  [444, 67],
  [478, 64],
  [465, 91]
]
const colors = [C, R]
const avg = pts => [0, 1].map(j => pts.reduce((u, p) => u + p[j], 0) / pts.length)
const tween = ([a, b], [x, y], r) => [mix(a, x, r), mix(b, y, r)]
function given(t) {
  const f = E(t, 398, 403.13),
    move = E(t, 444.31, 449.57)
  const x = 960 - 418 * move,
    y = 437 + 7 * move,
    k = 4.69 - 1.09 * move
  const p = ([u, v]) => [x + (u - 393) * k, y + (v - 174) * k]
  const A = first.map(p)
  const X = 960 + 409 * move,
    Y = 440 - 307 * f + 42 * move - 49 * win(t, 443.5, 448.41, 1.23)
  if (t < 396.22) carry.plan(t)
  if (t < 517.62) {
    const part = eq('k eq two', X, Y, 82 - 7 * move, t, 391.27, 393.97)
    mark(bounds(part), t, 410.33, 416.74, R, 29)
  }
  per(t, 415.9, 420.04, () => put('four', X + 213, Y, 73, t, 416.25, 417.03))
  note('Given', x - 48 * k, 126, 56, W, t, 399.18, 402.65, 1 - E(t, 410, 415.55))
  axes(t, ...p([304, 237]), 197 * k, 135 * k, 403.9, 405.82)
  for (let i = 0; i < 6; i++) {
    const j = i < 3 ? 0 : 1
    const a = 405.66 + 0.52 * i,
      s = E(t, a, a + 0.45)
    const color = E(t, 433.61 + j * 3.1, 435.37 + j * 3.1)
    disk(...A[i], 14 * s, W, s)
    disk(...A[i], 14 * s, colors[j], color * (1 - win(t, 474.63, 477.11)))
  }
  for (let j = 0; j < 2; j++) {
    const a = 433.59 + j * 3.07,
      ct = j ? [445, 143] : [344, 203]
    const u = win(t, 474.68, 477.19, 0.61)
    loop(t, ...p(ct), (j ? 43 : 35) * k, (j ? 32 : 27) * k, a, a + 2.2, colors[j], 1 - u, -0.49)
    loop(
      t,
      ...p(ct),
      (j ? 48 : 39) * k,
      (j ? 36 : 32) * k,
      469.01 + 2.05 * j,
      470.22 + 2.05 * j,
      R,
      win(t, 468.93 + j * 2.05, 473.92),
      -0.49
    )
  }
  if (!move) return
  const points = eq('x1 comma dots comma xn in rd', X, 332, 68, t, 448.7, 451.89)
  under(points[0], t, 452, 456.88, C)
  const change = E(t, 491.06, 493.52)
  put('x1', ...p([400, 211]), 58, t, 453.88, 457.46)
  put('x2', ...p([335, 143]), 58, t, 457.96, 459.77, 1 - change)
  put('x4', ...p([335, 143]), 58, t, 492.97, 495.85)
  put('x2', ...p([514, 138]), 58, t, 498.35, 500.75)
  const assign = eq('ci eq j', X, 492, 83, t, 462.07, 465.95)
  frame(bounds(assign), t, 465.63, 474.62, R, 21)
  note('point', X - 234, 626, 49, M, t, 465.96, 466.93)
  put('idx', X - 145, 625, 55, t, 466.81, 467.39)
  arrow(X - 77, 625, X + 57, 625, M, 4, E(t, 467.12, 467.95))
  note('cluster', X + 187, 625, 49, M, t, 467.83, 468.68)
  put('j', X + 298, 624, 55, t, 468.41, 469.12)
  const l = eq('c2 eq two', X - 177, 777, 68, t, 484.37, 486.34)
  const r = eq('c4 eq one', X + 177, 777, 68, t, 485.58, 487.73)
  under(bounds(l), t, 488, 491.86, R)
  under(bounds(r), t, 495.79, 498.47, C)
  under(bounds(l), t, 499.41, 502.67, R)
}
function initial(t) {
  const down = E(t, 579.61, 583.37)
  const x = 960 - 306 * down,
    y = 393 + 35 * down,
    k = 4.11 - 0.53 * down
  const p = ([u, v]) => [x + (u - 398) * k, y + (v - 118) * k]
  const a = second.map(p),
    z = [
      [327, 73],
      [485, 134]
    ].map(p)
  axes(t, ...p([305, 177]), 205 * k, 124 * k, 519.73, 521.91)
  a.forEach(([u, v], i) => disk(u, v, 13, W, E(t, 522.13 + i * 0.59, 522.62 + i * 0.59)))
  const tags = [
    ['mr', R, 529.16],
    ['mb', C, 533.27]
  ]
  for (let j = 0; j < 2; j++) {
    const [key, col, start] = tags[j],
      pt = z[j]
    center(t, ...pt, col, start, start + 0.76)
    put(key, pt[0] + 90, pt[1] - 40, 59, t, start + 0.37, start + 2.34)
    loop(
      t,
      pt[0] + 50,
      pt[1] - 18,
      122,
      75,
      553.2 + 1.87 * j,
      554.83 + 1.87 * j,
      R,
      win(t, 553.18 + j * 1.87, 560.04)
    )
    const [u, v] = a[j ? 5 : 0],
      r = E(t, 546.33 + j * 2.26, 547.74 + j * 2.26)
    line(pt[0], pt[1], mix(pt[0], u, r), mix(pt[1], v, r), col, 4.1, win(t, 546.37 + 2.26 * j, 560.6))
    const pts = a.slice(j * 3, j * 3 + 3),
      m = avg(pts)
    const begin = j ? 562.23 : 568.07
    loop(t, ...m, 161, 123, begin, begin + 1.47, col, win(t, begin, 574.15), -0.28)
    center(t, ...m, col, begin + 2, begin + 2.91, 13, win(t, begin, 574.15))
  }
  const r = eq(
    'mr comma mb',
    960 + 510 * (1 - (1 - down) ** 2.4),
    779 - 352 * down * down,
    72,
    t,
    527.16,
    534.82
  )
  under(r[0], t, 539.02, 544.63, R)
  under(r[2], t, 540.24, 544.63, C)
  const copy = win(t, 586.64, 593.56)
  if (copy)
    scope(copy, () => {
      c.beginPath()
      c.roundRect(x - 451, y - 301, 955, 602, 12)
      c.setLineDash([20, 15])
      stroke(G, 3.4)
      note('Copy', 1468, 612, 54, G, t, 589.26, 590.81)
    })
}
function link(t, a, b, col, start, end, finish) {
  const r = E(t, start, end)
  line(a[0], a[1], mix(a[0], b[0], r), mix(a[1], b[1], r), col, 4.5, win(t, start, finish, 0.41))
}
function arc(q, t, a, b, end, col = R) {
  const r = E(t, a, b),
    alpha = win(t, a, end)
  curve(q, col, 4.7, alpha, r)
  if (r > 0) tip(q, col, 15, alpha, r)
}
function equations(t) {
  const spread = E(t, 605.42, 610.97),
    show = E(t, 598.8, 601.61)
  const x = 960 + 411 * spread,
    y = 418 - 125 * show - 37 * spread
  const a = eq(kms.assignment, x, y, 64, t, 593.33, 597.64, 1, 807)
  const b = eq(kms.update, x, 540, 61, t, 599.66, 603.37, 1, 778)
  const set = eq(kms.group, x, 731, 58, t, 602.76, 605.71, 1, 803)
  const ass = { ...bounds(a), y: y + 12, h: 150 }
  loop(t, x, y + 12, 447, 127, 629.61, 632.85, R, win(t, 629.61, 641.04))
  frame(ass, t, 671.71, 839.8, C, 26)
  under(a[3], t, 675.26, 686.48, C)
  loop(t, a[3].x + a[3].w * 0.473, a[3].y - 20, 18, 26, 677.61, 679.29, Y, win(t, 677.63, 681.46))
  frame({ x, y: 635, w: Math.max(bounds(b).w, bounds(set).w) + 72, h: 345 }, t, 696.74, 839.8, C, 23)
  under(b[0], t, 744.03, 748.12, C)
  under(bounds(b, 3, 4), t, 770.03, 774.31, R)
  under(b[2], t, 771.78, 775.62, R)
  under(bounds(set), t, 749.11, 754.3, C)
  const left = 958
  arc(
    [
      [left + 36, 558],
      [left - 75, 493],
      [left - 68, 320],
      [left + 11, 297]
    ],
    t,
    795.11,
    798.21,
    802
  )
  arc(
    [
      [left + 19, 286],
      [left - 62, 372],
      [left - 58, 517],
      [left + 43, 560]
    ],
    t,
    816.13,
    819.33,
    824.07
  )
  arc(
    [
      [left + 31, 545],
      [left - 65, 464],
      [left - 58, 328],
      [left + 10, 285]
    ],
    t,
    836.43,
    839.4,
    841.21
  )
}
function pointLayout() {
  // Whiteboard drawings are schematic. A single scale factor 1.43 on y
  // makes the two borderline assignments agree with his spoken comparison.
  const pt = ([x, y]) => [477 + (x - 445) * 2.89, 430 + (y - 157) * 2.89 * 1.43]
  const pts = data.points.map(pt),
    init = data.initial.map(pt)
  const by = (j, assign) => pts.filter((p, i) => assign[i] === j)
  const final = [0, 0, 0, 1, 1, 1]
  return {
    pts,
    init,
    pt,
    next: [0, 1].map(j => avg(by(j, data.groups))),
    end: [0, 1].map(j => avg(by(j, final))),
    final
  }
}
function graph(t) {
  const { pts, init, pt, next, end, final } = pointLayout()
  const show = E(t, 607.54, 610.61)
  const drawAt = [610.34, 610.95, 611.55, 612.08, 612.53, 613.14]
  const colorAt = [641.18, 645.51, 651.79, 667.23, 663.16, 664.43]
  const jump = E(t, 808.5, 811.79)
  axes(t, ...pt(data.origin), 674, 647, 607.6, 610.27)
  const preview = E(t, 702, 705.98) - E(t, 730.11, 733.89)
  const swap = E(t, 708.3, 712.71) - E(t, 729.85, 733.36)
  const moved = E(t, 811.87, 815.13)
  const labels = win(t, 614.32, 795.26, 1.46)
  const mid = [E(t, 751.31, 755.31), E(t, 777.23, 780.73)]
  for (const [i, start, finish] of [
    [0, 634, 640.87],
    [1, 644.6, 649.81],
    [2, 650.4, 661.3],
    [4, 663.04, 666.08],
    [5, 664.07, 666.89],
    [3, 666.81, 670.32]
  ]) {
    const lag = i === 2 ? 5.6 : 0
    for (let j = 0; j < 2; j++) {
      const u = start + j * 1.31 + lag
      link(t, pts[i], init[j], colors[j], u, u + 0.98, finish)
    }
  }
  for (let j = 0; j < 2; j++) {
    const col = colors[j],
      z = init[j],
      m = next[j],
      f = end[j]
    const pt = tween(z, tween(f, end[1 - j], swap), preview)
    pt[1] += (j ? 1 : -1) * 4 * swap * (1 - swap) * 154
    const a = j === 0 ? 615.61 : 620.64
    const op = (1 - mid[j]) * (1 - E(t, 786.87, 792.12))
    center(t, ...pt, col, a, a + 0.68, 14, op)
    const labelx = j === 0 ? 36 : 81,
      labely = j === 0 ? -77 : -35
    put(j ? 'm2' : 'm1', pt[0] + labelx, pt[1] + labely, 55, t, a + 0.61, a + 2.57, op * (1 - preview))
    if (preview)
      put(
        j ? 'm2' : 'm1',
        pt[0] + (pt[0] > 470 ? 97 : 60),
        pt[1] + (pt[0] > 470 ? 128 : -180),
        54,
        1,
        -2,
        -1,
        preview * win(t, 705.1, 729.8) * (1 - win(t, 708.38, 712.95, 0.47))
      )
    const dest = tween(m, f, moved)
    if (mid[j] > 0) {
      const begin = j ? 777.44 : 751.37
      const ids = [0, 1, 2, 3, 4, 5].filter(i => data.groups[i] === j)
      const opacity = win(t, begin, j ? 783.7 : 768.92)
      for (const i of ids) {
        let r = mid[j]
        line(...pts[i], ...tween(pts[i], m, r), col, 3.4, 0.72 * opacity)
        disk(...tween(pts[i], m, r), 8, col, opacity)
      }
      center(t, ...dest, col, begin + 1.97, begin + 3.91, 15)
      const q = E(t, 805.99, 810.14)
      const u = dest[0] + (j ? 61 : -62) + (j ? 46 : 0) * q
      const v = dest[1] + (j ? 84 : -85) + (j ? 60 : -53) * q
      put(j ? 'mn2' : 'mn1', u, v, 52, t, j ? 787.05 : 755.71, j ? 790.41 : 759.85, 1 - E(t, 799.61, 802.15))
    }
    const from = pts.slice(j * 3, j * 3 + 3),
      z1 = avg(from)
    loop(
      t,
      ...z1,
      121,
      122,
      800.87 + j * 3.61,
      803.29 + j * 3.61,
      col,
      win(t, 800.86 + j * 3.61, 818.24),
      0.07
    )
  }
  for (let i = 0; i < 6; i++) {
    const [u, v] = pts[i],
      j = data.groups[i],
      q = E(t, colorAt[i], colorAt[i] + 0.79)
    cross(t, u, v, 19, W, drawAt[i], drawAt[i] + 0.63, PI / 4, 1 - q)
    cross(t, u, v, 19, colors[j], -2, -1, PI / 4, q * (1 - jump))
    cross(t, u, v, 19, colors[final[i]], -2, -1, PI / 4, jump)
    if (j === 0) loop(t, u, v, 30, 30, 747.69 + i * 0.44, 748.62 + i * 0.44, C, win(t, 747.6, 754.96))
    if (i >= 3) link(t, pts[i], next[1], R, 790.49 + (i - 3) * 0.46, 791.28 + (i - 3) * 0.61, 794.29)
    if (t > 823.4) {
      const r = win(t, 827.9, 836.45)
      line(u, v, ...end[final[i]], colors[final[i]], 3.3, r * E(t, 828.11 + i * 0.41, 829.7 + i * 0.41))
    }
  }
}
function draw(t) {
  per(t, 386, 518.44, given, 0.82)
  // He can't copy the plot, so let him draw fresh axes and points. The
  // cluster count survives the slide change and makes room for both centers.
  if (t >= 517.62 && t < 527.16) {
    const k = E(t, 518.09, 520.78)
    eq('k eq two', 1369 - 409 * k, 175 + 604 * k, 75 - 3 * k, 1, -2, -1, 1 - E(t, 525.53, 527.16))
  }
  per(t, 517.97, 594.36, initial, 0.77)
  if (t > 592.93) {
    equations(t)
    if (t > 607.32) graph(t)
  }
}
module.exports = { init, draw }
