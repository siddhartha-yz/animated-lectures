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
  axes,
  bezier,
  transit,
  tile,
  sy,
  sequence,
  follow,
  surface,
  gaussianPair,
  strip,
  box,
  loop
} = require('./chain.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
async function init() {
  await load({
    sigt: [T`\sigma_t^2`, L],
    fac: [T`\frac{1}{2\sigma_t^2}`, L],
    tmax: [T`\max_\theta`, Y, 0.11],
    tmin: [T`\min_\theta`, Y, 0.11],
    lt: ['L_t', P, 0.08],
    sumplaceholder: [T`\sum_{t}`, W, 0.04],
    wgt: [T`\frac{1}{2\tilde\beta_t}`, L],
    xtq: [T`x_t\sim q(\cdot\mid x_0)`, W],
    range: [T`\sum_{t=0}^{T-1}`, W, 0.04],
    mminus: [T`-`, W],
    a0: [T`\frac{\sqrt{\bar\alpha_{t-1}}\beta_t}{1-\bar\alpha_t}`, G],
    at: [T`\frac{\sqrt{\alpha_t}(1-\bar\alpha_{t-1})}{1-\bar\alpha_t}`, W],
    mmean: [T`\mathbb E`, W],
    z: [T`x_t`, W, 0.08],
    inv: [T`\frac{1}{\sqrt{1-\bar\alpha_t}}`, L],
    qsub: [T`\mathbb E_q`, C],
    psub: [T`\mathbb E_{p_\theta}`, Y, 0.08],
    learn: [T`\theta`, Y],
    nstep: [T`t`, W],
    sort: [T`\mathcal L`, P]
  })
}
const unified = 'LL eq evq lsq fac norm mt sub mu sq rsq plus ct'
const kp = 'mu eq psub lsq xp bar xt rsq'
const kq = 'mt eq qsub lsq xp bar xt sep x0 rsq'
const truth = 'mt eq a0 x0 plus at xt'
const eps = 'nht eq inv bigl xt sub sbr x0 bigr'
const objective = 'tmin summ1 LL'
function objectiveView(t) {
  const v = E(t, 873.71, 876.59),
    ex = 1 - E(t, 873.68, 875.74)
  eq(sy.post, 960, 188, 74, t, -2, -1, ex)
  eq('T1 sep sigt eq s1sq', 562, 727, 61, t, -2, -1, 1 - E(t, 915.7, 920.04))
  eq('T2 sep sigt eq ab', 1357, 727, 61, t, -2, -1, 1 - E(t, 915.7, 920.04))
  const zero = row('tmax sub sumplaceholder lt', 960, 184, 85)
  const m = row('tmax sub range lt', 960, 184, 85)
  const n = row('tmax sub summ1 LL', 960, 184, 85)
  const k = row(objective, 960, 184, 85)
  if (t < 895.86) render(zero, t, 876.3, 884.14)
  else if (t < 900.11)
    transit(zero, m, E(t, 895.86, 900.11), [
      [0, 0],
      [1, 1],
      [3, 3]
    ])
  else if (t < 905.07)
    transit(
      m,
      n,
      E(t, 900.11, 905.07),
      [
        [0, 0],
        [1, 1]
      ],
      {}
    )
  else
    transit(n, k, E(t, 963.05, 970.27), [
      [2, 1],
      [3, 2]
    ])
  const q = row(unified, 960, 463, 70)
  const p = row(sy.simplified, 960, 485, 88)
  const gap = win(t, 908.81, 926.97, 1.22)
  q.forEach((piece, i) => {
    if (i !== 4) piece.x += (i < 4 ? -28 : 26) * gap
  })
  const inside = win(t, 947.48, 957.05, 1.46)
  p.forEach((piece, i) => {
    piece.x += (i < 3 ? -13 : 10) * inside
  })
  if (t < 924.14) render(q)
  else {
    const clock = [
      [925.64, 929.25],
      [926.07, 929.61],
      [929.22, 932.34],
      [931.62, 934.31],
      [934.52, 940.51],
      [940.78, 941.82],
      [941.75, 945.83],
      [947.43, 949.97]
    ]
    render(q.slice(2), 1, -1, 0, 1 - E(t, 924.15, 926.84))
    for (const [k, i] of [
      [0, 0],
      [1, 1],
      [2, 2],
      [5, 3],
      [6, 4],
      [7, 5],
      [8, 6],
      [9, 7]
    ]) {
      const [a, b] = clock[i],
        u = E(t, a, b)
      if (i <= 1) move(q[k], p[i], E(t, 926.28, 929.61))
      else item(p[i], t, a, b)
    }
  }
  under(q[0], t, 885.23, 888.35, P)
  under(q[0], t, 905.01, 909.98, P)
  frame(q[4], t, 910.04, 914.26, L, 13)
  mark(q[4], t, 919.06, 924.93, R, 18)
  under(q[12], t, 923.21, 925.12, L)
  under(p[2], t, 930.42, 934.57, W)
  under(p[4], t, 935.58, 941.77, C)
  under(p[6], t, 941.72, 946.93, Y)
  frame(bounds(p, 3, 7), t, 949.19, 955.4, P, 12)
  under(p[0], t, 957.34, 962.65, P)
}
function compare(t) {
  const v = E(t, 970.74, 975.94),
    z = E(t, 1017.09, 1021.95)
  const l = eq(objective, 960, 184, 85, t, -1, 0, 1 - E(v, 0, 0.35))
  const a = eq(sy.simplified, 960, 485 - 339 * v, 88 - 15 * v)
  under(a[6], t, 976.34, 980.12, Y)
  const p = row(kp, 960, 411, 79),
    q = row(kq, 960, 670, 77)
  for (let [m, src, a1, b1, a2, b2] of [
    [p, a[6], 978.55, 981.48, 981.41, 986.87],
    [q, a[4], 993.95, 996.74, 997.29, 1003.94]
  ]) {
    const u = E(t, a1, b1)
    if (m === p) move(src, m[0], u, 52, E(u, 0.24, 0.58) * (1 - z))
    else {
      const l = { ...src, s: 40, x: 201, y: 208 },
        r = { ...l, y: 671 }
      if (t < a1 + 1.21) move(src, l, E(t, a1, a1 + 1.21), 31, u * (1 - z))
      else if (t < a1 + 2.08) move(l, r, E(t, a1 + 1.21, a1 + 2.08), 0, u * (1 - z))
      else move(r, m[0], E(t, a1 + 2.08, b1), 12, u * (1 - z))
    }
    render(m.slice(1), t, a2, b2, 1 - z)
  }
  under(p[4], t, 987.32, 991.12, W)
  under(p[6], t, 991.11, 993.77, W)
  under(q[4], t, 1005.37, 1009.53, W)
  under(bounds(q, 6, 8), t, 1009.68, 1013.64, C)
  under(q[6], t, 1013.79, 1017.92, W)
  under(q[8], t, 1013.93, 1018.51, G)
}
function reconstruct(t) {
  const h = E(t, 1071.71, 1076.31)
  const a = row(sy.simplified, 960, 146, 73)
  const space = win(t, 1068.61, 1076.72, 1.14)
  a.forEach((p, i) => {
    if (i < 4 || i > 6) p.x += (i < 4 ? -17 : 17) * space
  })
  render(a)
  const b = eq(sy.post, 960, 406, 73, t, 1025.69, 1039.66, 1 - E(t, 1052.1, 1053.42) + E(h, 0.57, 1))
  const d = eq(eps, 960, 705, 76, t, 1040.16, 1047.61, 1 - E(t, 1051.5, 1054.02))
  if (t < 1025.62)
    scope(win(t, 1021.85, 1025.62, 0.98), () => {
      const p = eq('qpost', 960, 486, 95, t, 1021.82, 1022.78)
      under(p[0], t, 1022.04, 1025.62, C)
    })
  under(b[4], t, 1036.75, 1040.64, W)
  under(b[7], t, 1038.05, 1043.79, L)
  under(bounds(d, 4, 7), t, 1048.89, 1052.54, L)
  const p = eq(truth, 960, 429 + 274 * h, 78 - 18 * h, t, 1053.11, 1058.65)
  under(p[3], t, 1062.17, 1066.69, G)
  under(p[6], t, 1063.68, 1067.38, W)
  scope(1 - E(t, 1069.61, 1071.77), () => {
    const f = E(t, 1059.17, 1062.49),
      d = E(t, 1063.44, 1067.82)
    if (f > 0) tile(417, 711, 189, 1, 0, f)
    if (d > 0) tile(1512, 711, 189, 0.46, 0, d, 4)
    follow(t, [545, 710], [848, 710], 1062.57, 1066.78, G)
    follow(t, [1386, 710], [1078, 710], 1065.68, 1068.36, W)
    put('xp', 960, 705, 75, t, 1067.96, 1069.56)
  })
  frame(bounds(a, 4, 6), t, 1069.98, 1075.54, Y, 11)
}
function train(t) {
  const e = E(t, 1089.51, 1092.19),
    z = E(t, 1128.15, 1132.93)
  const a = eq(sy.simplified, 960, 146, 73)
  const recall = E(t, 1198.22, 1200.09),
    back = E(t, 1220.14, 1223.1)
  const v = row(sy.post, 960, 406 + 121 * z, 73 + 11 * z)
  render(v, 1, -1, 0, (1 - E(e, 0, 0.54) + E(z, 0.49, 1)) * (1 - recall))
  if (t > 1200) {
    item(v[0], t, 1200.06, 1206.39)
    item(v[1], t, 1206.39, 1208.16)
    render(v.slice(2), 1, -1, 0, back)
  }
  const d = eq(truth, 960, 703, 60, t, -1, 0, 1 - E(e, 0, 0.54))
  under(a[2], t, 1093.64, 1099.02, W)
  put('xtq', a[2].x, 245, 42, t, 1096.11, 1099.32, 1 - E(t, 1109.27, 1111.67))
  scope(1 - E(z, 0, 0.5), () => {
    const u = E(t, 1099.76, 1108.26)
    tile(357, 454, 295, 1, 0, E(e, 0.49, 1))
    tile(1553, 454, 295, 1 - 0.54 * u, 0, E(t, 1099.24, 1101.39), 4)
    put('x0', 357, 675, 75, t, 1091.67, 1093.34)
    put('xt', 1553, 675, 75, t, 1095.51, 1098.53)
    follow(t, [551, 456], [1356, 456], 1099.65, 1106.22, C, 0, 1 - E(t, 1117.51, 1118.69))
    put('qxt', 960, 389, 75, t, 1097.01, 1101.5, 1 - E(t, 1117.51, 1118.69))
    const row0 = eq('mt sub mu', 960, 666, 70, t, 1109.32, 1117.35)
    under(row0[0], t, 1110.16, 1114.46, C)
    under(row0[2], t, 1114.74, 1117.77, Y)
    const p = E(t, 1118.02, 1121.05)
    if (p)
      scope(1 - E(t, 1124.51, 1126.93), () => {
        const show = E(p, 0.2, 0.42) * (1 - E(p, 0.7, 0.89))
        move(row0[0], a[4], p, -30, show)
        move(row0[2], a[6], p, 30, show)
      })
  })
  under(a[0], t, 1122.56, 1126.74, P)
  under(v[0], t, 1149.15, 1155.26, C)
  under(v[7], t, 1164.12, 1169.9, L)
  frame(bounds(v), t, 1194.81, 1198.63, C, 21)
  under(v[0], t, 1208.24, 1214.43, C)
}
function draw(t) {
  if (t < 970.74) objectiveView(t)
  else if (t < 1021.95) compare(t)
  else if (t < 1089.51) reconstruct(t)
  else train(t)
}
module.exports = { init, draw }
