'use strict'
// Lecture 20, cues 288–450. The lecturer's 10, 11 example and the classroom
// objection are deliberately kept in order. No sampled reward distribution.
const {
  T,
  c,
  W,
  Y,
  C,
  G,
  P,
  B,
  L,
  R,
  M,
  O,
  K,
  mix,
  E,
  win,
  scope,
  curve,
  tip,
  arrow,
  line,
  disk,
  brace,
  label,
  init: load,
  put,
  eq,
  item,
  row,
  move,
  bounds,
  render,
  under,
  mark,
  at,
  use,
  room,
  pass,
  spline
} = require('./policy.cjs')
const { withC } = require('./b.cjs')
const { sumLine, formula, terms: fromC, clock } = require('./c.cjs')
const { max, min, sin, cos, PI } = Math
const terms = {
  ...fromC,
  closeD: [T`\approx`, W],
  baseD: [T`B(s_t)`, C, 0.055],
  blT: [T`\mathrm{baseline}`, C],
  ava: [T`\mathbb E[R_{\ge t}\mid s_t]`, G, 0.018],
  rise: [T`\uparrow`, G],
  lossD: [T`\downarrow`, R],
  ltA: [T`\bigl(`, W],
  rtA: [T`\bigr)`, W],
  t10: ['10', G],
  t11: ['11', G],
  nd: ['10.5', C],
  hh: ['0.5', G],
  halfR: ['-0.5', R],
  halfB: ['0.5', C],
  interval: [T`[10,11]`, G],
  int0: [T`[0,1]`, G],
  intD: [T`[-0.5,0.5]`, G],
  minusD: ['-10.5', C],
  minusH: ['-0.5', C],
  minusT: ['-10', C],
  sD: [T`s_t'`, C],
  sE: [T`s_t''`, C],
  hd: [T`\mathbb E`, W],
  xpD: [T`X`, G],
  ypD: [T`Y`, C],
  claimD: [T`\mathbb E[X-Y]`, W],
  vary: [T`\operatorname{Var}(X-Y)`, C],
  varx: [T`\operatorname{Var}(X)`, G],
  smaller: [T`\stackrel{?}{<}`, W, -0.15],
  ad: [T`A`, P],
  bd: [T`B`, O],
  aq: [T`\mathbb E[A]`, P],
  bq: [T`\mathbb E[B]`, O],
  hv: [T`\mathcal H_t`, C, 0.06],
  histD: [T`s_0,a_0,\ldots,s_{t-1},a_{t-1},s_t`, C, 0.05],
  sameD: [T`\overset{?}{=}`, Y, -0.16],
  midD: [T`\mid`, W],
  midS: [T`\mid`, C],
  bt: [T`B(\mathcal H_t)`, O]
}
async function init() {
  await load(terms)
}
const baseline = (y = 153, s = 74) =>
  row('nar rets eq ep bigl sumt nar log act dot ltA retT sub baseD rtA bigr', 960, y, s, 1692)
const law = (y = 609, s = 83) => row('Epa lsq baseD nar logp rsq eq zero', 960, y, s)
const titleTerm = (t, body, alpha) => {
  const b = body[13],
    z = body[14]
  const f = E(t, 1028.65, 1029.94)
  scope(alpha, () => {
    if (f > 0.013) arrow(b.x, b.y + 146, b.x, b.y + 146 - 88 * f, C, 4, f, 15)
    put('blT', b.x, b.y + 200, 62, t, 1029.95, 1032.42)
  })
}
function interval(t, y, s, e, n, alpha = 1) {
  // All three stages use the same affine coordinate map, so translation
  // alone never shortens the interval. The teacher returns to this point.
  const { x, along, col = G } = n
  scope(alpha, () => {
    const left = x(s),
      right = x(e),
      u = E(t, along, along + 1.45)
    if (u > 0.008) {
      line(left, y, mix(left, right, u), y, col, 11)
      disk(left, y, 11, col)
      disk(right, y, 11, col, E(t, along + 1.18, along + 1.53))
    }
  })
}
function ruler(t, y, a, x) {
  const u = E(t, a, a + 1.68)
  if (u < 0.002) return
  line(179, y, mix(179, 1775, u), y, M, 2.65, u)
  for (let k = -1; k <= 11; k++) {
    const d = x(k),
      v = E(t, a + 0.1 * (k + 1), a + 0.1 * (k + 1) + 0.65)
    line(d, y - 9 * v, d, y + 9 * v, M, 2.7, v)
  }
}
function graph(t, A) {
  const { below, rect, rim } = use(t)
  const x = z => 336 + 120 * z
  const first = E(t, 1069.46, 1073.47),
    again = E(t, 1076.38, 1078.59),
    next = E(t, 1080.32, 1086.7)
  const shift = 10 * first * (1 - again) + 10.5 * next
  const reset = E(t, 1191.54, 1194.42),
    top = E(t, 1197.79, 1199.86)
  const center = E(t, 1206.36, 1208.97),
    lower = E(t, 1209.09, 1211.58)
  const undo = E(t, 1216.49, 1219.02),
    redo = E(t, 1225.27, 1230.11)
  const dist = 1 - undo + redo
  const y = 541 - 107 * top
  const amount = shift * (1 - reset) + 10.5 * center * dist
  const diff = 0.5 * lower * dist
  scope(A, () => {
    ruler(t, y, 1054.95, x)
    put('sD', 121, y, 62, t, 1198.79, 1200.35)
    interval(t, y, 10 - amount, 11 - amount, { x, along: 1058.11 })
    const k = 1 - E(t, 1068.9, 1069.85) + E(t, 1077.78, 1078.9) - E(t, 1080.8, 1081.61)
    const u = E(t, 1072.49, 1073.79) * (1 - E(t, 1076.48, 1077.39))
    const w = E(t, 1085.22, 1087.61) * (1 - reset)
    const old1 = reset * (1 - center + undo - redo)
    for (const [a, key, x0, f] of [
      [10, 't10', 10, k + old1],
      [11, 't11', 11, k + old1],
      [0, 'zero', 0, u],
      [1, 'one', 1, u],
      [-0.5, 'halfR', -0.5, w + center * dist],
      [0.5, 'hh', 0.5, w + center * dist]
    ]) {
      put(
        key,
        x(x0),
        y + 65,
        53,
        t,
        1057.63 + (a === 11 ? 0.6 : 0),
        1058.76 + (a === 11 ? 0.6 : 0),
        f *
          (1 - top * E(t, 1216.4, 1216.47) * win(t, 1216.45, 1218.87, 0.44)) *
          (1 - win(t, 1206.46, 1208.82, 0.47)) *
          (1 - win(t, 1225.34, 1230.1, 0.35))
      )
    }
    const pre = win(t, 1069, 1076.2, 1.16),
      post = E(t, 1079.39, 1081.04) * (1 - reset)
    const outer = 1 - E(t, 1129.02, 1131.47)
    scope(outer, () => {
      const formula0 = row('retT sub baseD', 957, 325, 72)
      render(formula0, t, 1055.5, 1057.87)
      rim(formula0[0], 323.1, 324.92, G)
      rim(formula0[2], 328.67, 330.45, C)
      below(formula0[2], 335, 336.59, C)
      put('minusT', 1012, 453, 60, 1, -2, -1, pre)
      put('minusD', 1012, 453, 60, 1, -2, -1, post)
      render(row('baseD closeD ava', 960, 734, 66), t, 1095.77, 1099.93, win(t, 1094.85, 1118.21, 0.78))
    })
    if (t >= 1198) {
      ruler(t, 686, 1202.81, x)
      put('sE', 121, 686, 62, t, 1202.91, 1204.38)
      interval(t, 686, -diff, 1 - diff, { x, along: 1204.33, col: G })
      for (const [k, z] of [
        ['zero', 0],
        ['one', 1]
      ])
        put(
          k,
          x(z),
          749,
          55,
          t,
          1204.4,
          1205.91,
          (1 - lower * (1 - E(undo, 0.51, 1) + redo)) * (1 - win(t, 1209.13, 1211.57, 0.32))
        )
      for (const [k, z] of [
        ['halfR', -0.5],
        ['hh', 0.5]
      ])
        put(
          k,
          x(z),
          749,
          55,
          t,
          1210.2,
          1211.73,
          lower * (1 - E(undo, 0, 0.49) + redo) * (1 - win(t, 1225.34, 1230.1, 0.33))
        )
      put('minusD', 1012, 346, 63, t, 1206.29, 1207.22, dist)
      put('minusH', 1012, 600, 63, t, 1209.11, 1210.47, dist)
      const join = E(t, 1211.51, 1212.73) * (1 - E(t, 1216.21, 1216.71) + E(t, 1229.88, 1230.86))
      for (let z of [-0.5, 0.5]) {
        const k = x(z)
        scope(join, () => {
          c.setLineDash([7, 12])
          line(k, y + 104, k, 660, C, 2.7)
        })
      }
    }
  })
}
function corr(t) {
  const { below, rim } = use(t)
  const u = win(t, 1132.22, 1178.46, 1.28)
  scope(u, () => {
    const a = row('xpD eq nar log act dot retT', 960, 349, 65),
      b = row('ypD eq nar log act dot baseD', 960, 514, 65)
    render(a, t, 1137.09, 1138.98)
    render(b, t, 1139.02, 1140.93)
    below(a[6], 345.18, 346.1, G)
    below(b[6], 345.59, 346.3, C)
    rim(a[0], 349.01, 350.27, G, 16)
    rim(b[0], 351.02, 352.31, C, 16)
    const l = row('hd lsq ypD rsq eq zero', 533, 727, 75)
    const q = row('vary smaller varx', 1322, 727, 62, 800)
    render(l, t, 1156.02, 1157.44)
    render(q, t, 1157.58, 1160.16)
    below(bounds(q), 357.67, 359.13, P)
  })
}
function condition(t) {
  const { below, rim, rect } = use(t)
  const u = win(t, 1236.96, 1347.04, 1.28)
  scope(u, () => {
    const cancel = E(t, 1289.25, 1292.37)
    const raise = E(t, 1290.97, 1293.11),
      close = E(t, 1343.91, 1345.43)
    const dy = 202 * (1 - raise) + 194 * close
    const a = row('ad eq nar log act', 510, 201 + dy, 67, 835)
    const b = row('bd eq past gp oldr', 1396, 201 + dy, 66, 768)
    render(a, t, 1289.78, 1292.16)
    render(b, t, 1292.61, 1294.7)
    below(bounds(b, 2, 4), 411.32, 412.74, O)
    const left = row('hd lsq ad bd rsq sameD aq bq', 960, 616, 91)
    scope(1 - cancel, () => {
      const l = row('hd lsq nar log act dot past gp oldr rsq eq zero', 960, 380, 63)
      render(l, t, 1237.44, 1243.57, 1 - E(t, 1272.8, 1274.6))
      below(bounds(l, 2, 4), 393.08, 396.77, P)
      below(bounds(l, 6, 8), 398.28, 400.92, O)
      render(left, t, 1245.02, 1251.41)
      below(bounds(left, 0, 4), 403.71, 404.6, C)
      below(bounds(left, 6, 7), 404.98, 405.93, C)
      const r = left[5],
        diag = E(t, 1280.55, 1281.67)
      line(r.x - 48, r.y + 72, r.x - 48 + 96 * diag, r.y + 72 - 129 * diag, R, 6.3, diag)
    })
    if (t >= 1290) {
      const h = row('hv eq left histD right', 960, 443, 67)
      const cond = row('hd lsq ad bd midD hv rsq eq bd hd lsq ad midD hv rsq eq zero', 960, 702, 78, 1590)
      render(h, t, 1292.05, 1296.58, 1 - E(t, 1342.89, 1344.28))
      room(cond, 8, 8, t, 1302.97, 1309.94, 4, 17)
      render(cond, t, 1297.48, 1306.74, 1 - E(t, 1344.29, 1346.68))
      below(bounds(h, 2, 4), 412.1, 413, C)
      rim(cond[8], 413.43, 415.76, O)
    }
  })
}
// Two outward edges in the actual order drawn on the board. Lengths of
// weight indicators remain affine in the numerical labels until a rescale.
function tree(t, alpha = 1) {
  const { below, rim, rect } = use(t)
  scope(alpha, () => {
    const stateX = 307
    put('st', stateX, 536, 87, t, 1349.7, 1351.47)
    const center = E(t, 1398.78, 1402.76)
    const sh = 10.5 * center
    const rescale = E(t, 1402.74, 1404.21)
    const zoom = mix(43, 325, rescale)
    const x = 1237
    const sample = E(t, 1377.55, 1383.21)
    for (let j = 0; j < 2; j++) {
      const y = j ? 375 : 705
      const v = E(t, 1351.56 + 2.1 * j, 1354.6 + 2.08 * j)
      const w = 10 + j - sh
      if (v > 0.006) arrow(397, 536, mix(397, 814, v), mix(536, y, v), Y, 5.6, v, 18)
      put(j ? 't11' : 't10', 891, y, 76, t, 1355.73 + 1.09 * j, 1356.83 + 1.14 * j)
      const col = w < 0 ? R : G
      const lineGrow = E(t, 1382.47 + j * 0.95, 1385.54 + j * 1.13)
      const len = zoom * w * lineGrow
      line(x - 239, y, x + 509, y, M, 2.7, sample)
      line(x, y - 31, x, y + 31, W, 3.5, sample)
      if (lineGrow > 0 && Math.abs(len) > 1.9) line(x, y, x + len, y, col, 11, lineGrow)
      disk(x + len, y, 11, col, lineGrow)
      put(j ? 'hh' : 'halfR', x + len, y - 74, 62, t, 1402.01 + j * 0.23, 1403.02 + j * 0.23)
      if (!j) rim({ x: 891, y, w: 97, h: 75 }, 429.36, 431.88, R)
    }
    put('minusD', x, 540, 70, t, 1398.78, 1400.85)
  })
}
function draw(t) {
  const { below, rim, rect } = use(t)
  const u = E(t, 960.51, 965.71),
    top = sumLine(253 - 102 * u, 82 - 7 * u)
  if (t < 1049.1) {
    const old = 1 - E(t, 1040.95, 1045.03)
    scope(old, () => render(top))
    const p = formula()
    scope(1 - E(t, 961.29, 965.6), () => render(p))
    scope(win(t, 965.72, 1000.63, 1.56), () => {
      const k = withC(),
        m = law()
      room(k, 2, 2, t, 969.96, 974.27, 21, 19)
      const v = E(t, 988.02, 990.67)
      if (t < 988.02) render(k, t, 966.15, 969.69)
      else
        pass(k, m, v, [
          [0, 0],
          [1, 1],
          [3, 3],
          [4, 4],
          [5, 5],
          [6, 6],
          [7, 7]
        ])
      rim(k[2], 293.26, 294.02, C)
      below(k[0], 294.03, 295, Y)
      below(k[2], 297.35, 298.66, C)
      below(m[2], 300, 301.71, C)
      rim(m[7], 301.4, 302.01, G)
    })
  }
  const lead = E(t, 1041.01, 1046.32),
    exit = 1 - E(t, 1417.35, 1421.67)
  const k = baseline(486 - 333 * lead)
  scope(exit * (1 - win(t, 1289.97, 1346.52, 1.13)), () => {
    clock(t, k, [
      [998.12, 999.23],
      [999.14, 1000.87],
      [1000.81, 1001.08],
      [1001.03, 1001.87],
      [1001.68, 1002.27],
      [1002.23, 1003.62],
      [1003.91, 1004.81],
      [1004.79, 1005.59],
      [1005.79, 1009.09],
      [1009.04, 1009.38],
      [1009.28, 1009.64],
      [1009.48, 1010.82],
      [1011.03, 1011.87],
      [1012.12, 1016.78],
      [1017.7, 1018.55],
      [1018.74, 1020.13]
    ])
    below(k[13], 307.1, 308.3, C)
    rim(k[13], 309.39, 310.92, C)
    titleTerm(t, k, 1 - lead)
    below(bounds(k, 11, 13), 314.01, 315.51, C)
    below(k[3], 317.4, 318.75, Y)
    below(k[11], 334.4, 335.05, G)
    if (t > 1157 && t < 1173) {
      below(k[11], 354.01, 355.64, G)
      below(k[13], 354.44, 355.72, C)
    }
    below(k[13], 368.46, 370.99, C)
    below(bounds(k, 6, 8), 378.24, 380.52, P)
    below(k[13], 381.31, 383.04, C)
    below(k[11], 424.07, 425.22, G)
    below(bounds(k, 11, 13), 441, 443.18, P)
  })
  graph(t, win(t, 1054.11, 1135.57, 1.3) + win(t, 1178.91, 1236.02, 1.64))
  condition(t)
  corr(t)
  tree(t, E(t, 1348.22, 1349.65))
}
module.exports = { init, draw, terms, tree, baseline }
