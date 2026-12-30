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
  circuit,
  net,
  sumLoss
} = require('./circuit.cjs')
const extra = {
  l: ['L', W, -0.08],
  diff: [T`\frac{d}{d\theta}`, P],
  lf: [T`\Big(`, W],
  rf: [T`\Big)`, W],
  lg: [T`\langle`, W],
  rg: [T`\rangle`, W],
  gx: ['g(x)', W],
  dg: [T`\nabla g(x)`, P],
  hv: [T`\nabla^2 f(x)`, L, -0.08],
  d2f: [T`\nabla^2 f`, L, -0.15],
  dd: [T`\ddots`, M],
  vd: [T`\vdots`, M],
  gn: [T`\nabla g`, P],
  q: ['?', W, -0.08],
  three: ['3', W, -0.08],
  param: [T`\text{\# parameters}`, Y],
  jten: [T`J(\theta_{10})`, W],
  etap: [T`\eta`, Y],
  t0: [T`\theta_0`, Y],
  ...Object.fromEntries(Array.from({ length: 11 }, (_, i) => ['th' + i, [T`\theta_{` + i + '}', Y]]))
}
async function init() {
  await load(extra)
}
function twice(t) {
  const u = E(t, 777, 784)
  const a = E(t, 791.53, 796.65)
  scope(1 - E(t, 776.88, 779.18), () => {
    net(t, 520, 455, 0.733, 4.4, 4.54)
    eq('f colon rd to real', 1382, 247, 79)
    eq('df in rd', 1382, 466, 79)
  })
  for (const [i, k] of ['fn', 'df'].entries()) {
    const x = mix(1382, 960, u),
      y = mix(i ? 808 : 681, (i ? 571 : 318) - 145 * a, u)
    const ly = eq(k + ' to On', x, y, 65 + 27 * u, 1, -2, -1, i === 1 ? 1 - E(t, 809.96, 810.32) : 1)
    if (i === 1) under(ly[0], t, 787.94, 794.62, P)
  }
  const r = E(t, 795.52, 799.13)
  brace(960, 524, 598, 38, L, r)
  put('d2f', 960, 701, 87, t, 798.64, 802.14)
}
function loss(t) {
  const slide = E(t, 821.7, 826.59),
    shift = E(t, 861.31, 866.83),
    meta = E(t, 899.12, 903.84)
  const shrink = E(t, 958.6, 967.72),
    rise = E(t, 883, 888.25)
  const x = 960,
    y = 455 - 252 * shift - 56 * meta + 249 * shrink,
    s = 105 - 13 * shift - 22 * shrink
  const lhs = row('J theta', x - 99, 432 - 214 * slide, 108)
  const swap = E(t, 818.57, 821.56)
  scope(1 - E(t, 860.1, 864), () => {
    put('l', lhs[0].x, lhs[0].y, 108, t, 810.32, 811.48, 1 - swap)
    item(lhs[0], t, 821.26, 822.72)
    item(lhs[1], t, 811.35, 813.49)
    note('loss', x + 154, lhs[1].y, 67, M, t, 813.42, 815.89)
  })
  const push = E(t, 841.86, 847.26)
  const form = row('diff J lf t sub eta grad J theta rf', x - 91 * (1 - push), y + 90 * (1 - shift), s)
  render(form.slice(3, 6), t, 825.53, 830.32)
  render(form.slice(6, 9), t, 830.21, 833.19)
  render(form.slice(1, 3), t, 833.2, 834.64)
  item(form[9], t, 834.33, 835.22)
  const hand = win(t, 864.43, 884.48, 1.01)
  item(form[0], t, 847.28, 850.89, 1 - hand)
  under(form[3], t, 835.85, 837.81, Y)
  under(bounds(form, 4, 8), t, 837.33, 839.68, P)
  under(bounds(form, 1, 9), t, 839.39, 844.73, W)
  for (const i of [3, 8]) under(form[i], t, 854 + (i === 3 ? 0 : 0.76), 857.85, Y)
  under(form[0], t, 857.42, 861.44, P)
  under(form[3], t, 870.02, 872.14, Y)
  under(bounds(form, 6, 8), t, 871.84, 873.96, P)
  under(form[1], t, 873.08, 875.13, W)
  if (shift && !meta)
    scope(shift * (1 - E(t, 890.9, 897.16)), () => {
      const y = 463 + 62 * rise
      const seq = [
        ['t', 226, 869.5],
        ['dJ', 762, 871.36],
        ['J lf t sub eta grad J theta rf', 1468, 872.97]
      ]
      seq.forEach(([k, x, a], j) => {
        eq(k, x, y, j === 2 ? 62 : 74, t, a, a + 1.18, 1, 608)
        if (j === 1) note('Gradient', x, y + 107, 47, P, t, a + 0.36, a + 1.74)
        if (j === 2) note('Loss', x, y + 107, 47, M, t, a + 0.41, a + 1.9)
        if (j > 0) {
          const v = E(t, a - 0.49, a + 0.45),
            l = x - (j === 1 ? 423 : 536)
          arrow(l, y, l + 174 * v, y, M, 4, v, 15)
        }
      })
      eq('three times param', 960, 769, 68, t, 877.58, 881.14, 1 - E(t, 883.54, 884.32))
      if (rise)
        scope(rise, () => {
          const r = E(t, 884, 886.6)
          arrow(1468, 753, 1468 - 1242 * r, 753, P, 6, r, 20)
        })
    })
  under(bounds(form), t, 899.39, 907.84, P)
  under(form[5], t, 921.66, 931.69, Y)
  if (meta) scope(meta * (1 - E(t, 957.78, 961.31)), () => steps(t))
}
const q2 = t => E(t, 934, 937)
function steps(t) {
  const shrink = E(t, 914.93, 917.61),
    lift = E(t, 931.44, 934.31)
  note('Meta-learning', 960, 468 - 138 * shrink, 65, M, t, 903.48, 906.94, 1 - lift)
  const start = 196 + 517 * (1 - q2(t)),
    dx = 147,
    y = 576 - 116 * lift
  const q = E(t, 936.45, 940.85)
  const a = E(t, 915, 921.51)
  const n = 2 + 8 * q
  const back = 1 - E(t, 926, 930.93),
    again = 1 - E(t, 948.61, 953.77)
  for (let i = 0; i < 11; i++) {
    const x = start + i * dx
    const alpha = i === 0 ? E(t, 915, 916.17) : E(a * 2 + q * 8, i - 0.98, i)
    if (i > 0) arrow(x - dx + 43, y, x - 48, y, M, 4, alpha, 12)
    if (i <= 2 || q)
      put(
        'th' + i,
        x,
        y,
        51,
        t,
        i < 3 ? 915 + i * 2.24 : 936.14 + (i - 2) * 0.48,
        i < 3 ? 916.48 + i * 2.24 : 937 + (i - 2) * 0.48,
        alpha
      )
  }
  const m1 = E(t, 918.5, 922.36) - E(t, 935.44, 936.21)
  eq('dots', start + 415, y + 1, 62, t, 919.21, 922.45, m1)
  put('jten', 1655, y + 172, 66, t, 941.17, 943.06)
  arrow(1655, y + 59, 1655, y + 112, W, 4, E(t, 940.79, 942.13), 15)
  const a1 = win(t, 922.47, 933.49, 0.81)
  if (a1)
    scope(a1, () => {
      put('eta', 760, y + 120, 69, t, 922.47, 924.84)
      line(1160, y + 120, 841, y + 120, M, 3, back)
      arrow(1160, y + 120, 1160 - 319 * (1 - back), y + 120, P, 5, 1 - back, 17)
      note('Learning rate', 760, y + 212, 47, Y, t, 922.57, 925.74)
    })
  under({ x: start, y, w: 75, h: 52 }, t, 932.08, 939.06, Y)
  under({ x: 1655, y: y + 172, w: 208, h: 71 }, t, 943.68, 949.51, P)
  arrow(1655, 778, 1655 - 1459 * (1 - again), 778, P, 5, 1 - again, 17)
}
function scalar(t, x, y, s = 85) {
  const a = row('gx eq lg df comma v rg', x, y, s)
  const b = row('dg eq hv v', x, y + 217, s)
  render(a.slice(0, 2), t, 968.52, 972.41)
  render(a.slice(2, 4), t, 972.24, 975.18)
  render(a.slice(4), t, 974.74, 977.63)
  item(b[0], t, 980.72, 984.46)
  item(b[1], t, 984.56, 985.99)
  item(b[2], t, 987.04, 991.79)
  item(b[3], t, 991.45, 992.79)
  return [a, b]
}
function hessian(t) {
  const appear = E(t, 979.51, 982.71),
    lift = E(t, 997.93, 1003.19),
    left = E(t, 1034.57, 1038.24) - E(t, 1048.64, 1052.86)
  const x = 960 - 414 * left,
    y = 424 - 117 * appear - 119 * lift + 69 * left,
    s = 99 - 10 * lift - 11 * left
  const [a, b] = scalar(t, x, y, s)
  under(b[2], t, 997.03, 1003.56, L)
  under(a[3], t, 1004.27, 1007.25, P)
  under(bounds(a, 2), t, 1007.3, 1010.65, C)
  under(a[0], t, 1010.55, 1015.73, G)
  under(b[0], t, 1015.75, 1019.01, P)
  under(bounds(b, 2), t, 1019.1, 1023.87, L)
  const p = b[2],
    v = b[3],
    low = y + 346
  const tag = E(t, 1023.57, 1025.36)
  note('Hessian', p.x - 25, low, 47, L, t, 1023.61, 1026.47)
  note('vector', v.x + 54, low, 46, G, t, 1026.11, 1029.33)
  brace(p.x, p.y + 66, p.w + 2, 20, L, tag)
  line(v.x + 7, v.y + 57, v.x + 40, v.y + 89, G, 3, E(t, 1026.16, 1028.78))
  const cx = 960 - 454 * left
  per(t, 1004.68, 1024.43, () => {
    eq('gx to On', cx, 664, 69, t, 1005.19, 1011.04)
    eq('dg to On', cx, 799, 69, t, 1015.57, 1019.12)
  })
  eq('hv v to On', cx, 766, 74, t, 1029.39, 1035.52)
  if (left) scope(left, () => matrix(t, 1388, 426))
}
function matrix(t, x, y) {
  const start = x - 225,
    top = y - 240,
    sp = 78
  const a = E(t, 1036, 1042.24),
    sweep = E(t, 1045.47, 1050.48)
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < 7; j++) {
      const r = E(a, (i * 7 + j) / 70, (i * 7 + j + 11) / 70)
      const u = start + sp * j,
        v = top + sp * i,
        k = 1 - sweep
      if (i === 5 || j === 5) {
        // Collapse the ellipses along with their columns, then keep only the
        // centre column's vertical dots before the new vector settles.
        const fade = i === 5 && j === 3 ? 1 : 1 - E(sweep, 0.15, 0.53)
        put(i === 5 ? (j === 5 ? 'dd' : 'vd') : 'dots', mix(u, x + 9, sweep), v, 37, 1, -2, -1, r * k * fade)
      } else disk(mix(u, x + 9, sweep), v, 13, i === j ? W : L, r * k)
    }
  put('N', x, y - 341, 67, t, 1042.29, 1043.38)
  put('N', x - 340, y, 67, t, 1043.09, 1044.09, 1 - sweep)
  for (const sign of [-1, 1]) {
    const u = x + 9 + sign * (282 - 228 * sweep)
    line(u, y - 279, u, y + 279, L, 4, a)
    for (const h of [-1, 1]) line(u, y + h * 279, u - sign * 16, y + h * 279, L, 4, a)
  }
  for (let i = 0; i < 7; i++)
    if (i !== 5) disk(x + 9, top + sp * i, 14, P, sweep)
    else put('vd', x + 9, top + sp * i, 37, 1, -2, -1, sweep)
}
function questions(t) {
  const y = 418 - 94 * E(t, 1075.8, 1081.44)
  const s = E(t, 1062.2, 1066.3)
  net(t, 960, y, 1.13, 4.4 * E(t, 1060.89, 1065.99), 4.4 * E(t, 1075.34, 1081.15))
  note('chain rule', 960, 745, 74, W, t, 1080.57, 1082.43)
}
function questions2(t) {
  const q = E(t, 1115.65, 1119.84) - E(t, 1134.48, 1138.13)
  const z = E(t, 1138.11, 1142.68)
  const x = 960 - 363 * q
  const [a, b] = scalar(t, x, 322 - 79 * z, 95 - 18 * q)
  under(b[2], t, 1097.57, 1102.08, L)
  under(a[3], t, 1102.27, 1109.19, P)
  under(b[2], t, 1112.96, 1116.29, L)
  note('AdamW', 1456, 429, 82, Y, t, 1119.51, 1121.75, q)
  under({ x: 1456, y: 429, w: 277, h: 71 }, t, 1123, 1126.17, Y)
  under(bounds(b, 2), t, 1134.88, 1138.41, P)
  under(b[2], t, 1141.43, 1146.05, L)
  eq('hv v to On', 960, 713, 78, t, 1146.01, 1150.8)
  under({ x: 960, y: 713, w: 592, h: 84 }, t, 1150.35, 1154.89, P)
}
function draw(t) {
  per(t, 773, 810.83, twice, 0.87)
  per(t, 809.62, 968.94, loss, 0.84)
  per(t, 968.1, 1062.3, hessian, 0.86)
  per(t, 1061.59, 1097.59, questions, 0.92)
  per(t, 1096.98, 1162.4, questions2, 0.64)
}
module.exports = { init, draw }
