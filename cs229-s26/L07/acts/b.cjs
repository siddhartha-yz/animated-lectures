'use strict'
// Original board 621.733–1262.533. Softmax, loss, and three questions.
const {
  c,
  T,
  W,
  C,
  B,
  G,
  Y,
  P,
  L,
  O,
  M,
  R,
  K,
  book,
  E,
  mix,
  win,
  scope,
  stroke,
  line,
  arrow,
  brace,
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
  enclose,
  per,
  note,
  frame,
  allLoss
} = require('./opt.cjs')
const extra = {
  choices: [T`\{1,2,\ldots,k\}`, G],
  rd: [T`\mathbb R^d`, C, -0.1],
  rk: [T`\mathbb R^k`, B, -0.1],
  real: [T`\mathbb R`, W, -0.07],
  colon: [':', W],
  s: ['s', W],
  p: ['p', W, 0.1],
  pp: [T`p_\theta`, Y, 0.18],
  mid: [T`\mid`, W],
  exp: [T`\exp`, W, 0.09],
  su: [T`\sum_{s=1}^k`, W],
  nlog: [T`-\log`, P],
  lb: [T`\Bigg(`, W],
  rb: [T`\Bigg)`, W],
  pt: [T`P_\theta`, Y],
  pst: [T`P^\star`, G, -0.12],
  CE: [T`\operatorname{CrossEntropy}`, W],
  E: [T`\mathbb E`, W, -0.08],
  dist: [T`y\sim P^\star`, G],
  ey: [T`e_y`, G, 0.12],
  eyT: [T`e_y^\top`, G],
  one: ['1', G, -0.08],
  eps: [T`\epsilon`, L],
  N: [T`\mathcal N(0,\sigma^2)`, L],
  sim: [T`\sim`, W],
  scale: [T`\frac{1}{\sqrt{2\pi}\,\sigma}`, L],
  inv: [T`\frac{1}{2\sigma^2}`, L],
  den: [T`2\sigma^2`, L, -0.11],
  con: [T`\mathrm{const}`, M],
  LP: [T`\bigg(`, W],
  RP: [T`\bigg)`, W]
}
async function init() {
  await load(extra)
}
const ce = 'cost left hb left x right comma y right'
const reg = 'left y sub ht left x right sq'
const mse = 'J theta eq ' + reg
const nll = 'nlog pp left y mid x right'
const conditional = 'pp left y eq j mid x right'
const soft = conditional + ' eq'
const eta = 'hb left x right'
function portion(p, a, b) {
  return p.slice(a, b + 1)
}
// Remove just (i), then close the opened space. The base symbol never
// vanishes when the class drops the example index.
function dropIndex(p, z, u, erase) {
  if (!erase) return item(p)
  if (u === 1) return item(z)
  const { drawWrite } = require('../../core/write.cjs')
  const a = book.get('op7_' + p.k),
    b = book.get('op7_' + z.k)
  const X = p.x + (a.shapes[0].X * a.scale - a.ox) * p.s - (b.shapes[0].X * b.scale - b.ox) * z.s
  const Y = p.y + (a.shapes[0].Y * a.scale - a.oy) * p.s - (b.shapes[0].Y * b.scale - b.oy) * z.s
  item({ ...z, x: mix(X, z.x, u), y: mix(Y, z.y, u) })
  if (erase < 1) drawWrite(c, { ...a, shapes: a.shapes.slice(1) }, p.x, p.y, p.s, 1, 1 - erase)
}
function intro(t) {
  const a = E(t, 637.15, 641.14),
    s = E(t, 652.94, 656.32),
    v = E(t, 660.37, 664.71)
  const q = row('left xi comma yi right', 960, 225, 93)
  const z = row('left x comma y right', 960, 225, 93)
  const end = row('y in choices', 566, 198, 84)
  const inp = row('x in rd', 1419, 198, 84)
  const r = E(t, 664.15, 670.64)
  const f = 1 - E(t, 659.82, 663.13)
  for (const [j, k] of [
    [1, inp[0]],
    [3, end[0]]
  ]) {
    if (t < 656.32) dropIndex(q[j], z[j], E(t, 653.34, 656.32), E(t, 652.28, 653.34))
    const arc = (j === 1 ? -116 : 142) * (2 - E(r, 0.08, 0.3))
    if (t >= 656.32) move(z[j], k, r, arc)
    // Circle i itself inside the two superscript parentheses.
    enclose({ x: j === 1 ? 918.5 : 1058.5, y: 188, w: 20, h: 46 }, t, 646.44, 651.45, Y, 3.9, 9, 13, 0)
  }
  for (const i of [0, 2, 4]) move(q[i], z[i], E(t, 653.34, 656.32), 0, 1 - v)
  scope(f, () => {
    const m = row('Ji theta eq left yi sub ht left xi right sq', 960 - 438 * a, 451, 77)
    const n = row(mse, 960 - 438 * a, 451, 77)
    for (let i = 0; i < m.length; i++) {
      if ([0, 4, 8].includes(i)) {
        dropIndex(m[i], n[i], s, E(t, 651.81, 652.94))
      } else move(m[i], n[i], s)
    }
    eq('hb left x right', 1309, 451, 81, t, 641.63, 644.8)
    under(m[6], t, 642.61, 645.62, B)
    const u = E(t, 623.61, 627.13)
    label('Regression', 960 - 438 * u, 684, 57, W, 1)
    note('Multiclass classification', 1309, 684, 57, W, t, 624.02, 635.21)
  })
  under(end[0], t, 671.02, 674.54, G)
  render(end.slice(1), t, 674.32, 681.18)
  render(inp.slice(1), t, 692.38, 694.71)
}
function header(t) {
  const r = E(t, 713.49, 719.23)
  if (t < 670.64) intro(t)
  else {
    const a = row('y in choices', 566 + 39 * r, 198 - 81 * r, 84 - 23 * r)
    const b = row('x in rd', 1419 - 85 * r, 198 - 81 * r, 84 - 23 * r)
    item(a[0])
    render(a.slice(1), t, 674.21, 681.18)
    item(b[0])
    render(b.slice(1), t, 692.21, 694.72)
    under(a[0], t, 671.02, 674.54, G)
    under(bounds(a), t, 695.24, 698.5, G)
    under(bounds(b), t, 694.02, 696.16, C)
  }
  const slide = E(t, 705.68, 709.74)
  const u = row('hb colon rd to rk', 960 - 403 * slide, 458 - 176 * r, 83 - 22 * r)
  render(portion(u, 0, 2), t, 685.27, 690.41)
  render(u.slice(3), t, 699.12, 704.87)
  const b = eq(eta + ' in rk', 1369, 458 - 176 * r, 81 - 20 * r, t, 707.03, 712.37)
  under(bounds(b, 0, 3), t, 741.03, 745.42, B)
  note('logits', 1369, 586 - 211 * r, 55 - 8 * r, B, t, 712.36, 715.15)
}
function frac(t, x, y, s, j = 'j', a = 731.29, b = 745.19, u = 745.64, v = 758.4) {
  // The speaker says "sum of the exponential" at 748; keep the corrected
  // exponent in the denominator and retrace it when he fixes his board.
  const scale = s / 70
  const num = row('exp left ' + eta + ' right', x - 8 * scale, y - 66 * scale, s)
  const den = row('su exp left ' + eta + ' right', x - 8 * scale, y + 109 * scale, s)
  for (const p of [num, den]) p[p.length - 1].x += 0.56 * s
  const arrive = (p, letter, from, end, col) => {
    const q = p[p.length - 2]
    return put(letter, q.x + 0.38 * s, q.y + 0.4 * s, 0.68 * s, t, from, end)
  }
  render(num, t, a, a + (b - a) * 0.54)
  const idx = arrive(num, j, a + (b - a) * 0.49, a + (b - a) * 0.68)
  const w = scale * 564
  line(x - w / 2, y, x + w * (E(t, u, u + 0.88) - 0.5), y, W, 3.8, E(t, u, u + 0.67))
  item(den[0], t, u + 1.07, u + 4.64)
  item(den[1], t, u + 3.14, u + 6.45)
  render(den.slice(2), t, j === 'y' ? 886.05 : u + 5.73, v)
  const ds = arrive(den, 's', v - 1.32, v)
  if (j === 'j') {
    under(idx, t, 738.18, 745.58, L)
    enclose({ ...idx, x: idx.x + 1 }, t, 848.72, 855.51, L, 4, 6, 13)
    under(den[1], t, 881.01, 889.31, Y)
    item(den[1], t, 882.94, 884.75, win(t, 882.84, 885.46))
  }
  if (j === 'y') enclose({ ...idx, x: idx.x + 1 }, t, 867.41, 873.91, G, 4, 7, 15)
  return { num, den, idx, ds }
}
function probability(t, x, y, s, detached = false) {
  const r = s / 70
  const q = row(soft, x - 265 * r, y, s)
  if (!detached) render(q.slice(0, 8), t, 781.22, 785.48)
  item(q[8], t, 779.77, 781.35)
  const p = frac(t, x + 235 * r, y, s)
  const z = { x, y: y + 29 * r, w: 1160 * r, h: 376 * r }
  frame(z, t, 846.57, 863.17, B, 10)
  under(q[0], t, 786.03, 793.23, Y)
  under(q[4], t, 849.32, 855.06, L)
  return { ...p, q }
}
function softmax(t) {
  const f = E(t, 778.36, 781.28),
    up = E(t, 792.71, 796.67)
  scope(1 - E(up, 0, 0.26), () => {
    header(t)
    note('Predicted probability', 576, 548, 50, W, t, 717.75, 724.1, 1 - f)
    note('of class', 535, 642, 49, W, t, 724.13, 727.32, 1 - f)
    put('j', 679, 642, 68, t, 728.39, 730.78, 1 - f)
    note('softmax', 1250, 832, 49, B, t, 758.47, 762.36)
    under({ x: 1250, y: 832, w: 181, h: 45 }, t, 768.67, 773.94, B)
  })
  probability(t, 960, 570 - 355 * up, 70 - 9 * up)
  note('Negative log-likelihood', 960, 577, 65, P, t, 796.08, 803.09)
}
function gaussianRecall(t) {
  const a = eq('ht colon rd to real', 960, 168, 76, 1, -2, -1, win(t, 804.78, 820.96, 0.42))
  const b = eq(mse, 960, 419 + 47 * (1 - win(t, 804.79, 820.96, 0.55)), 83)
  const q = eq('eps sim N', 960, 699, 70, t, 805.55, 808.29)
  under(bounds(a), t, 810.02, 815.24, C)
  mark(q[0], t, 813.64, 816.68, L, 11)
  under(bounds(b, 3), t, 817.93, 820.42, P)
}
function loss(t, detached = false) {
  const push = E(t, 896.19, 901.23)
  const rr = E(t, 824.13, 827.83)
  const model = probability(t, 960, 215 - 43 * push, 61 - 8 * push, detached)
  const yy = 577 - 84 * push
  note('Negative log-likelihood', 960 - 509 * rr, 577, 65 - 21 * rr, P, t, 796.08, 803.09, 1 - rr)
  const z = row(nll + ' eq nlog lb', 537, yy, 66)
  render(z.slice(0, 7), t, 827.15, 832.42)
  render(z.slice(7, 9), t, 833.67, 836.65)
  put('lb', 945, yy + 22, 83, t, 836.08, 837.91)
  put('rb', 1688, yy + 22, 83, t, 838.31, 840.19)
  const low = frac(t, 1315, yy, 64, 'y', 860.31, 870.61, 873.63, 893.33)
  under(z[3], t, 852.86, 861.63, G)
  under(bounds(low.den, 1), t, 876.39, 880.91, B)
  const q = row('eq ' + ce, 960, 782, 68)
  render(q.slice(0, 2), t, 900.23, 907.81)
  item(q[2], t, 911.29, 913.02)
  render(q.slice(3), t, 915.61, 921.54)
  under(bounds(q, 3, 6), t, 921.51, 923.78, B)
  under(q[8], t, 922.32, 924.36, G)
  under(q[1], t, 926.68, 930.12, P)
  under(bounds(q, 3, 8), t, 930.01, 933.26, Y)
  frame({ x: 964, y: 530, w: 1517, h: 318 }, t, 932.74, 936.14, B, 15)
  under(q[1], t, 943.29, 960.1, P)
  under(bounds(model.num, 2, 5), t, 965.8, 972.94, B)
  return model
}
function entropy(t) {
  // Keep the conditional intact while clearing the fraction to its right.
  scope(1 - E(t, 979.33, 981.27), () => loss(t, true))
  const q = row(conditional, 1152, 175, 72)
  if (t < 984.57) {
    const from = row(soft, 960 - 265 * (53 / 70), 172, 53)
    const progress = E(t, 981.27, 984.57)
    q.forEach((p, i) => move(from[i], p, progress))
  } else render(q)
  arrow(811, 175, 663, 175, Y, 4, E(t, 989.33, 992.81))
  put('pt', 565, 175, 80, t, 992.31, 994.44)
  const v = E(t, 1009.18, 1012.87)
  eq('eq CE', 960, 484, 73, t, 1000.25, 1005.61, 1 - v)
  const e = row('E lsq ' + ce + ' rsq', 960, 433, 68)
  render(e.slice(0, 3), t, 1013.19, 1019.74)
  render(e.slice(3), t, 1019.18, 1024.68)
  const d = put('dist', e[0].x, 517, 42, t, 1024.69, 1029.24)
  const r = row('eq CE left pt comma pst right', 960, 684, 68)
  render(r.slice(0, 3), t, 1032.01, 1037.76)
  render(r.slice(3), t, 1038.33, 1042.29)
  under(d, t, 1044.39, 1048.22, G)
  under(r[5], t, 1045.63, 1048.35, G)
  under(r[3], t, 1048.04, 1052.12, Y)
  under(bounds(r), t, 1057.7, 1062.42, P)
}
function onehot(t) {
  const ch = eq('y in choices', 960, 146, 76, 1, -2, -1, E(t, 1068.31, 1068.73))
  const m = eq(ce, 960, 319, 74, 1, -2, -1, 1 - E(t, 1102.3, 1102.56))
  under(ch[0], t, 1073.21, 1078.21, G)
  under(bounds(m, 2, 5), t, 1078.19, 1082.51, B)
  under(m[7], t, 1080.84, 1084.51, G)
  const h = eq(eta, 1097, 536, 70, t, 1078.53, 1081.58)
  const end = h[3]
  put('y', end.x + 34, 566, 51, t, 1081.48, 1083.4)
  const e = eq('eyT ' + eta + ' eq', 804, 536, 70, t, 1092.08, 1096.19)
  const p = eq(
    'ey eq left zero comma dots comma one comma dots comma zero right',
    960,
    736,
    62,
    t,
    1086.45,
    1090.53
  )
  under(p[7], t, 1089.03, 1097.88, G)
  under(bounds(ch), t, 1097.94, 1102.42, G)
}
function callBack(t) {
  const p = eq(mse, 960, 369, 89, 1, -2, -1, 1 - E(t, 1133.94, 1134.12))
  under(bounds(p, 3), t, 1104.17, 1118.63, P)
  eq('eps sim N', 960, 612, 70, t, 1106.43, 1109.11)
  mark({ x: 960, y: 612, w: 483, h: 91 }, t, 1113.66, 1119.47, L)
  under(bounds(p, 0, 1), t, 1120.27, 1126.4, Y)
}
function gaussian(t) {
  const up = E(t, 1134.48, 1138.24),
    dy = 175 * (1 - E(t, 1152.77, 1156.46))
  note('Assume', 960 - 687 * up, 414 - 83 * up - 175 + dy, 56, W, t, 1133.15, 1138.09)
  const m = eq('y eq ht left x right plus eps', 813, 156 + dy, 72, t, 1139.69, 1147.61)
  eq('eps sim N', 1508, 156 + dy, 68, t, 1147.57, 1152.58)
  const middle = 1 - E(t, 1224.34, 1224.58)
  const l = row('p left y mid x right eq scale exp LP sub', 701, 393, 68)
  const a = row(reg, 1315, 345, 60)
  scope(middle, () => {
    render(l.slice(0, 7), t, 1156.92, 1160.93)
    item(l[7], t, 1160.94, 1165.89)
    render(l.slice(8), t, 1166.13, 1168.27)
    render(a, t, 1168.04, 1172.12)
    line(1114, 400, 1114 + 402 * E(t, 1172.28, 1173.03), 400, W, 3, E(t, 1172.16, 1172.8))
    put('den', 1315, 454, 60, t, 1173.02, 1176.83)
    put('RP', 1558, 397, 71, t, 1176.93, 1178.21)
  })
  const b = row('nlog p left y mid x right eq con plus inv ' + reg, 960, 665, 65)
  render(b.slice(0, 8), t, 1181.19, 1188.11)
  item(b[8], t, 1189.37, 1191.82)
  under(l[7], t, 1188.63, 1192.11, L)
  render(portion(b, 9, 10), t, 1192.98, 1196.48)
  const s = E(t, 1196.47, 1200.52)
  for (let i = 0; i < a.length; i++) move(a[i], b[i + 11], s, 0, E(s, 0.44, 0.64))
  under(b[10], t, 1202.83, 1208.64, L)
  under(bounds(b, 11), t, 1206.44, 1210.91, P)
  frame(bounds(b), t, 1210.5, 1224.43, B, 35)
}
function finish(t) {
  const s = E(t, 1233.33, 1236.52)
  const m = eq(ce, 960, 415 - 185 * s, 81)
  const z = row(allLoss, 960, 557, 69)
  const n = E(t, 1259.27, 1261.31)
  note('Final loss', z[0].x + 8, 557, 44, W, t, 1236.92, 1239.44, 1 - n)
  render(z.slice(0, 2), t, 1260.48, 1262.41)
  render(z.slice(2, 5), t, 1239.46, 1244.85)
  render(z.slice(5, 7), t, 1244.81, 1249.08)
  render(z.slice(7), t, 1249.52, 1255.32)
  under(bounds(m, 2, 7), t, 1225.84, 1229.81, B)
  under(bounds(z, 5), t, 1255.87, 1259.26, Y)
  under(bounds(z, 0, 1), t, 1261.03, 1262.89, Y)
}
function draw(t) {
  per(t, 620.91, 804.88, softmax)
  per(t, 804.22, 821.51, gaussianRecall)
  if (t < 979.31) scope(E(t, 820.85, 821.53), () => loss(t))
  if (t >= 979.31 && t < 1068.42) scope(1 - E(t, 1067.73, 1068.42), () => entropy(t))
  per(t, 1067.73, 1103.1, onehot)
  per(t, 1102.43, 1134.76, callBack)
  per(t, 1134.09, 1225.13, gaussian)
  per(t, 1224.47, 1263.52, finish)
}
module.exports = { init, draw }
