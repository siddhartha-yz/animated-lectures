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

async function init(extra = {}) {
  await load({
    pos0: ['+1', C],
    neg0: ['-1', C],
    pos1: ['+1', Y],
    neg1: ['-1', Y],
    qj: [T`Q_j`, C, 0.08],
    ks: [T`K_s`, Y, 0.08],
    vs: [T`V_s`, G, 0.08],
    q1j: [T`q_{1,j}`, C],
    qTj: [T`q_{T,j}`, C],
    k1s: [T`k_{1,s}`, Y],
    kTs: [T`k_{T,s}`, Y],
    v1s: [T`v_{1,s}`, G],
    vTs: [T`v_{T,s}`, G],
    ji: ['j', C, 0.09],
    si: ['s', Y, 0.11],
    gj: [T`g(j)`, Y],
    floor: [T`\left\lfloor\frac{j-1}{\tau}\right\rfloor`, W],
    kg: [T`K_{g(j)}^{\top}`, Y, 0.039],
    vg: [T`V_{g(j)}`, G, 0.11],
    hj: [T`H_j^{\rm out}`, B],
    sl: [T`\Bigg(`, W],
    sr: [T`\Bigg)`, W],
    rootdh: [T`\sqrt{d_h}`, L],
    ap: [T`\approx`, W],
    order: [T`\sim`, W],
    pm: [T`\pm 1`, W],
    va: ['a', C, 0.11],
    vb: ['b', Y],
    vai: [T`a_i`, C, 0.11],
    rdh: [T`\mathbb{R}^{d_h}`, L, -0.12],
    lab: [T`\langle`, W],
    rab: [T`\rangle`, W],
    ...extra
  })
}
function column(t, i, x, y, s = 1) {
  const u = i === 0,
    head = ['qj', 'ks', 'vs'][i],
    k = keys[i],
    sfx = u ? 'j' : 's'
  const [a, b, d, e, g, h] = [
    [740.04, 741.82, 751.72, 759.48, 765.38, 768.86],
    [770.6, 772.54, 773.41, 782.9, 783.78, 787.28],
    [787.77, 789.1, 789.14, 794.88, 795.54, 798.98]
  ][i]
  const X = x + 101 * s
  const arr = eq(head + ' eq', x - 131 * s, y, 76 * s, t, a, b)
  delims(X, y, 213 * s, 324 * s, E(t, d, d + (u ? 2.55 : 1.87)), M, 3.5 * s)
  const start = [754.49, 778.11, 790.42][i]
  const shift = E(t, 746.12, 747.39) * (1 - E(t, 751, 751.43))
  if (i === 0 && shift) scope(shift, () => band(0, 'j', x + 191, y, t, 746.24, 748.41))
  put(k + '1' + sfx, X, y - 101 * s, 72 * s, t, start, start + 1.53)
  put('vd', X, y, 66 * s, t, start + 0.95, start + 2.18)
  put(k + 'T' + sfx, X, y + 101 * s, 72 * s, t, start + 2.27, e)
  if (i === 0) {
    const p = win(t, 759.93, 762.6, 0.94)
    if (p) arrow(X + 151 * s, y - 151 * s, X + 151 * s, y - 151 * s + 302 * s * p, C, 4, p, 14)
    under(arr[0], t, 761.61, 765.12, C)
  }
  const m = eq(
    (u ? 'ji' : 'si') + ' eq one comma ld comma ' + (u ? 'nh' : 'ng'),
    x,
    y + 256 * s,
    61 * s,
    t,
    g,
    h
  )
  under(m[6], t, 803.89, 807.41, cols[i])
  under(m[6], t, 837.61, 841.72, cols[i])
}
function mapping(t, x = 960, y = 466, s = 1) {
  const r = sequence('ji arr gj eq floor plus one in open one sep ld sep ng close', x, y, 69 * s, t, [
    [809.38, 810.27],
    [811.78, 812.65],
    [813.26, 814.74],
    [817.98, 819.02],
    [819.16, 823.72],
    [827.21, 827.94],
    [827.78, 828.61],
    849.5,
    849.94,
    850.3,
    851.1,
    851.45,
    852.11,
    852.53,
    853.05
  ])
  under(r[4], t, 842.16, 844.8, L)
  under(r[2], t, 845.16, 847.71, Y)
  under(bounds(r, 4, 6), t, 847.99, 849.92, P)
  under(bounds(r, 8, 14), t, 853.78, 858.98, Y)
  return r
}
// Insert the fraction bar and denominator under the actual matrix product.
function output(t, x = 960, y = 704, s = 1) {
  const w = E(t, 883.88, 885.24)
  const f = row('hj eq sf sl qj kg plus mask sr vg', x, y, 79 * s, 1643 * s)
  const a = bounds(f, 4, 5),
    left = a.x - a.w / 2 - 7 * s,
    right = a.x + a.w / 2 + 7 * s
  const clocks = [
    [902.36, 905.66],
    [901.62, 902.33],
    [890.61, 893.42],
    [889.91, 890.55],
    [870.03, 871.52],
    [871.86, 877.16],
    [888.41, 888.93],
    [888.81, 889.58],
    [893.69, 894.41],
    [894.58, 897.28]
  ]
  f.forEach((p, j) => {
    if (j === 4 || j === 5) p.y -= 71 * s * w
    if (j < 3) p.x -= 32 * s
    item(p, t, ...clocks[j])
  })
  line(left, y + 9 * s, mix(left, right, E(t, 884.52, 885.37)), y + 9 * s, W, 3.4 * s, E(w, 0.54, 1))
  const d = put('scale', a.x, y + 55 * s, 76 * s, t, 885.22, 886.21)
  under(f[5], t, 877.78, 882.11, Y)
  under(d, t, 886.66, 888.67, L)
  under(f[9], t, 897.31, 901.42, G)
  under(f[0], t, 905.88, 909.25, B)
  under(f[5], t, 909.29, 913.7, Y)
  mark(d, t, 918.36, 921.86, L, 11)
  under(f[2], t, 923.27, 927.35, P)
  under(bounds(f, 4, 5), t, 931.32, 934.3, Y)
  under(f[5], t, 934.55, 938.79, Y)
  return f
}
function boards(t) {
  const z = E(t, 730.55, 739.39),
    z1 = E(t, 751.32, 757.8)
  if (t < 757.8)
    scope(1 - z1, () => {
      c.translate(960 + 381 * z, 429)
      c.scale(1 - 0.43 * z, 1 - 0.43 * z)
      c.translate(-960, -429)
      example(t)
    })
  const u = E(t, 799.37, 805.98),
    v = E(t, 862.15, 869.72)
  const s = 1.08 - 0.32 * u - 0.18 * v
  const y = 389 - 148 * u - 95 * v
  for (let j = 0; j < 3; j++) column(t, j, 960 + (j - 1) * (576 - 53 * v), y, s)
  const g = mapping(t, 960, 654 - 227 * v, 1.18 - 0.27 * v)
  const tau = eq('nh eq tau ng', 960, 820, 58, t, 837.21, 838.89, 1 - E(t, 854.22, 856.14))
  under(tau[2], t, 839.2, 841.88, Y)
  const ran = eq(
    'ji in open one sep ld sep nh close',
    960,
    808 - 251 * v,
    57,
    t,
    859.69,
    862.77,
    1 - E(t, 864.61, 867.75)
  )
}
// Actual row/column geometry of the d_h sum. Counts of cells are schematic.
const sign = (i, k) => (abs(sin((i * 19 + k + 6) * 12.9898) * 43758.5453) % 1 > 0.5 ? 1 : -1)
function scales(t, f) {
  const tr = E(t, 953.42, 956.49),
    sg = E(t, 961.94, 966.58),
    to = E(t, 977.62, 981.53)
  const x = 549 - 69 * tr,
    y = 588
  const nd = 11,
    nt = 7,
    w = 31
  const draw = (i, a, b, col, sel, xx, yy) => {
    const st = i ? 946.83 : 942.41
    const p = E(t, st, st + 2.75)
    const z = E(t, 950.84, 953.68)
    for (let j = 0; j < a; j++)
      for (let k = 0; k < b; k++) {
        const h = E(p, (0.4 * (j + k)) / (nd + nt), 0.54 + (0.4 * (j + k)) / (nd + nt))
        const selected = sel(j, k),
          alpha = h * (selected ? 1 - to : 1 - 0.57 * z)
        if (!alpha) continue
        const u = xx + (k - (b - 1) / 2) * w,
          v = yy + (j - (a - 1) / 2) * w
        // Hand the selected entries to intuition at the exact grid coordinates.
        if (selected && sg && t < 977.55)
          put((sign(i, i ? j : k) > 0 ? 'pos' : 'neg') + i, u, v, 21, -1, -2, -1, E(sg, 0.31, 1) * alpha)
        box(u - 12 * h, v - 12 * h, 24 * h, 24 * h, col, alpha * (selected ? 1 - E(sg, 0, 0.52) : 1))
      }
    const r = eq(i ? 'dh times TT' : 'TT times dh', xx, 811, 54, t, st, st + 3.1)
    under(r[i ? 0 : 2], t, 953.35, 955.55, L)
    const q = i ? f[5] : f[4]
    const ink = win(t, st, st + 3.3, 1.21)
    if (ink) bezier(q.x, 347, xx, 398, ink, col, 0, ink)
  }
  draw(0, nt, nd, C, (j, k) => j === 4, x - 248, y)
  draw(1, nd, nt, Y, (j, k) => k === 2, x + 147, y)
  const x2 = x + 581
  grid(x2, y, nt * w, nt, E(t, 949.13, 951.73), {
    allow: () => true,
    col: P,
    ink: (j, k) => (j === 4 && k === 2 ? 1 : 0.43)
  })
  put('eq', x + 356, y, 67, t, 948.75, 950.66)
  eq('scale eq rootdh', 1566, 493, 81, t, 956.17, 959.95)

  eq('order rootdh', x2, 789, 63, t, 974.66, 977.61)
}
function intuition(t) {
  const n = 11
  const l = E(t, 1017.95, 1020.44),
    a = E(t, 1053.73, 1057.35) * (1 - E(t, 1060.66, 1064.36))
  const x = 550,
    y = 163
  for (let j = 0; j < 2; j++) {
    const yy = y + 151 * j,
      z = E(t, 980.67 + j * 1.17, 981.98 + j * 1.46)
    const e = eq((j ? 'vb' : 'va') + ' in rdh', x, yy, 78, t, j ? 984.61 : 980.25, j ? 987.13 : 984.52)
    under(e[0], t, 1046.32 + j * 0.53, 1049.6, [C, Y][j])
    const X = 1260
    line(X - 341, yy, X - 341 + 682 * z, yy, M, 2.4, z)
    for (let k = 0; k < n; k++) {
      const f = E(z, k * 0.032, k * 0.032 + 0.5),
        w = 61
      const sign1 = sign(0, k),
        sign2 = sign(1, k)
      const val = j ? mix(sign2, sign1, a) : sign1
      const base = yy - 4 * val
      // Lay the two signed vectors side by side before they turn into bars.
      const lift = E(t, 978.1, 979.47)
      const angle = j ? (1 - lift) * PI * 0.5 : 0
      const step = (k - 5) * mix(31, 64, lift)
      const sx = mix(j ? 596 : 232, j ? 1394 : 456, lift) + step * cos(angle)
      const sy = mix(j ? 588 : 619, 508, lift) + step * sin(angle)
      const tx = X + (k - 5) * w * (1 - 0.32 * l)
      const run = j ? E(t, 980.29, 981.74) : E(t, 979.41, 980.64)
      const rise = j ? run : E(t, 979.23, 980.15)
      put(
        (val > 0 ? 'pos' : 'neg') + j,
        mix(sx, tx, run),
        mix(sy, yy, rise),
        mix(21, 43, lift) - 9 * run,
        -1,
        -2,
        -1,
        1 - f
      )
      line(tx, base, tx, base - 41 * val * f, j ? Y : C, 16, f)
    }
    for (let k = 0; k < 6; k++) {
      const t0 = X + (k % 2 ? 1 : -1) * (6 + floor(k / 2)) * 41.48,
        v = mix(sign(j, k + 12), sign(0, k + 12), a)
      line(t0, yy - 4 * v, t0, yy - 4 * v - 41 * v * l, j ? Y : C, 16, l)
    }
  }
  const val = eq('vai ap pm', 1260, 472, 63, t, 992.81, 996.53)
  const mul = eq('lab va comma vb rab order rootdh', x, 536, 82, t, 998.18, 1004.78, 1 - a)
  const sc = eq('scale eq rootdh', x, 722, 83, t, 1008.16, 1010.42, 1 - a)
  under(mul[6], t, 1010.63, 1013.72, L)
  under(sc[2], t, 1026.96, 1030.96, L)
  under(mul[6], t, 1029.66, 1032.52, L)
  const leave = E(t, 1041.81, 1045.78)
  if (t >= 1011.64 && leave < 1)
    scope(1 - leave, () => {
      const p = E(t, 1011.64, 1013.28)
      const xx = 1241
      move(mul[6], row('rootdh', xx, 592, 67)[0], p, -24, p)
      move(sc[2], row('rootdh', xx, 706, 67)[0], p, 22, p)
      const u = E(t, 1012.43, 1013.79)
      line(xx - 93, 651, xx - 93 + 186 * u, 651, W, 3, u)
      const h = E(t, 1013.08, 1014.69)
      for (let p of [647 - 55, 647 + 59]) line(xx - 78, p + 42, xx - 78 + 158 * h, p + 42 - 89 * h, Y, 3.6, h)
      eq('eq one', 1492, 651, 74, t, 1013.29, 1014.68)
    })
  per(t, 1055.24, 1061.66, () => eq('scale eq ask', 550, 648, 73, t, 1055.98, 1057.51))
  under(sc[2], t, 1060.81, 1064.77, G)
  under(sc[0], t, 1068.77, 1074.01, W)
  under(mul[6], t, 1075.69, 1081.85, L)
  under(sc[2], t, 1084.23, 1087.91, G)
}
function draw(t) {
  if (t < 923.6) scope(1 - E(t, 914.79, 919.16), () => boards(t))
  if (t >= 868.14 && t < 981.21) {
    // The formula remains on the board as the selected row and column lift.
    let f
    scope(1 - E(t, 979.06, 979.78), () => {
      f = output(t, 960, 704 - 274 * E(t, 917.91, 923.96) - 222 * E(t, 939.52, 942.71), 1)
    })
    scope(1 - E(t, 977.58, 978.72), () => scales(t, f))
  }
  if (t >= 977.55) intuition(t)
}
module.exports = { init, draw, output, mapping, column, intuition }
