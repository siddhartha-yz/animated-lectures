'use strict'
const {
  T,
  c,
  W,
  Y,
  C,
  B,
  G,
  L,
  P,
  K,
  mix,
  E,
  win,
  pulse,
  scope,
  stroke,
  disk,
  line,
  curve,
  tip,
  ring,
  brace,
  write,
  label,
  box,
  arrow,
  PI,
  cos,
  sin,
  exp,
  min,
  max,
  abs,
  V,
  light,
  amber,
  token,
  glyph,
  Eq,
  span,
  scribble,
  under,
  track,
  dashed,
  trace,
  at,
  poly,
  outline,
  init: load,
  get,
  ink,
  layout,
  row,
  move,
  pen,
  timed,
  step,
  block,
  bracket,
  edge,
  local
} = require('./modules.cjs')
const init = () =>
  load({
    zi: ['z_i', C],
    uj: ['u_j', W],
    gj: ['g_j', G],
    sumI: ['\\sum_{i=1}^n', W],
    sumJ: ['\\sum_{j=1}^n', W],
    dzi: ['\\frac{\\partial J}{\\partial z_i}', P],
    duj: ['\\frac{\\partial J}{\\partial u_j}', P],
    dgu: ['\\frac{\\partial g_j}{\\partial z_i}', G],
    dJ: ['\\partial J', P],
    duPart: ['\\partial u', P],
    dz1: ['\\frac{\\partial J}{\\partial z_1}', P],
    dzm: ['\\frac{\\partial J}{\\partial z_m}', P],
    dun: ['\\frac{\\partial J}{\\partial u_n}', P],
    dg11: ['\\frac{\\partial g_1}{\\partial z_1}', G],
    dg1m: ['\\frac{\\partial g_1}{\\partial z_m}', G],
    dgn1: ['\\frac{\\partial g_n}{\\partial z_1}', G],
    dgnm: ['\\frac{\\partial g_n}{\\partial z_m}', G],
    dd: ['\\ddots', W],
    jac: ['Dg(z)^\\top', G]
  })
function chain(t) {
  const p = E(t, 1173.7, 1176.16),
    a = E(t, 1202.64, 1206.77)
  const xo = mix(960, 646, a),
    s = mix(105, 88, a)
  scope(1 - E(t, 1174.54, 1176.32), () => {
    label('chain rule', xo, 331, 82, W)
    for (let j = 0; j < 3; j++) {
      const x = 650 + 310 * j
      block(t, x, 537, 116, 87, null, G, 1163.77 + j * 0.75)
      if (j < 2) step(t, x + 67, 537, x + 239, 537, 1164.54 + j * 0.75, 1.19)
      if (j > 0) step(t, x - 67, 601, x - 239, 601, 1167.15 + (2 - j) * 1.15, 1.18, P)
    }
  })
  scope(1 - E(t, 1220.67, 1222), () => {
    timed(t, xo, 258, s, 'z in rm', [1175.38, 1176.57, 1177.63], [0.94, 0.81, 1.59])
    timed(
      t,
      xo,
      451,
      s,
      'u eq g o z c in rn',
      [1183.71, 1186.87, 1188.1, 1189, 1189.78, 1190.51, 1191.31, 1192.04],
      0.93
    )
    timed(
      t,
      xo,
      652,
      s,
      'J eq f o u c in r',
      [1194.86, 1195.95, 1196.94, 1197.79, 1198.47, 1199.12, 1200.23, 1201.35],
      0.92
    )
  })
  if (t > 1222) return
  const X = 1391
  glyph('z', X, 789, 78, t, 1204.68, 0.77)
  step(t, X, 750, X, 693, 1205.35)
  block(t, X, 627, 181, 107, 'g', G, 1206.41, 74)
  step(t, X, 561, X, 483, 1208.64)
  glyph('u', X, 436, 78, t, 1210.23)
  step(t, X, 392, X, 328, 1211.73)
  block(t, X, 261, 181, 107, 'f', G, 1212.6, 77)
  step(t, X, 196, X, 137, 1214.5)
  glyph('J', X, 86, 78, t, 1216, 0.84)
  under(get('u', X, 436, 78), t, 1232.14, 1239.86, W)
  under(get('J', X, 86, 78), t, 1234.1, 1238.36, W)
}
function known(t, x, y, s) {
  const a = timed(t, x, y, s, 'du to dz', [1230.97, 1242.51, 1248.57], [3.34, 2.06, 2.49], 1, 1.05)
  label('given', a[0].x - a[0].w * 0.5 - s * 1.21, y, 0.61 * s, P, E(t, 1228.33, 1230.65))
  label('chain rule', a[1].x, y - 0.72 * s, s * 0.47, W, E(t, 1244.51, 1247.87))
  return a
}
function interpret(t) {
  const p = E(t, 1222.37, 1227.92)
  if (t < 1222) chain(t)
  const X = mix(1391, 665, p)
  if (t >= 1222)
    scope(1 - E(t, 1307.67, 1311.19), () => {
      const x = mix(1391, 499, p)
      const fade = 1 - E(t, 1286.39, 1290.36)
      const y = 436 - 114 * (1 - fade)
      // Keep the chain at its existing coordinates as the right-hand column
      // takes over. Settle the tiny spacings while it begins to slide left.
      const settle = (a, b) => mix(a, b, E(t, 1222, 1223.04))
      glyph('z', x, settle(789, 788), 78, t, 0)
      step(t, x, settle(750, 738), x, settle(693, mix(687, 624, 1 - fade)))
      block(
        t,
        x,
        settle(627, mix(623, 553, 1 - fade)),
        settle(181, 186),
        settle(107, 113),
        'g',
        G,
        0,
        settle(74, 75)
      )
      step(t, x, settle(561, mix(559, 484, 1 - fade)), x, settle(483, y + 54))
      glyph('u', x, y, settle(78, 79), t, 0)
      scope(E(fade, 0.5, 1), () => {
        step(t, x, settle(392, 382), x, settle(328, 330), 0, 0.85, light, 4, E(fade, 0.73, 1))
        block(t, x, settle(261, 264), settle(181, 186), settle(107, 113), 'f', G, 0, settle(77, 75))
        step(t, x, settle(196, 201), x, settle(137, 140))
        glyph('J', x, settle(86, 85), 78, t, 0)
      })
      const first = win(t, 1234.74, 1288),
        h = win(t, 1271, 1286.47)
      step(t, x + 185, 105, x + 185, 411, 1274.4, 2.78, P, 5, h)
      step(t, x + 185, y + 41, x + 185, 754, 1266.64, 3.03, P, 5)
      under(get('u', x, y, 79), t, 1292.17, 1294.22, G)
      under(get('z', x, 788, 78), t, 1294.24, 1295.64, C)
    })
  if (t >= 1227) {
    const e = E(t, 1306.81, 1311.36)
    const a = known(t, mix(1281, 1038, e), mix(431, 199, e), mix(97, 82, e))
    for (let [j, u, v] of [
      [0, 1254.22, 1260.53],
      [2, 1260.59, 1264.39],
      [0, 1297.17, 1300.96],
      [2, 1302.29, 1306.91]
    ])
      under(a[j], t, u, v, P)
  }
}
// Add an index to existing ink. Bring each old path into the new TeX
// coordinates, move it once, and reserve Write for genuinely new glyphs.
// No table writes or preparation here. a and f use their own loaded keys.
function indexMotion(from, [key, x, y, s], p, bar) {
  const { book } = require('../../core/stage.cjs'),
    { drawWrite } = require('../../core/write.cjs')
  const m = book.get(key),
    rate = m.scale * s,
    u = E(p, 0, 0.57)
  const prior = []
  for (const [id, cx, cy, size] of from) {
    const old = book.get(id),
      r = old.scale * size
    for (const g of old.shapes) {
      const X = cx - old.ox * size + r * g.X,
        Y = cy - old.oy * size + r * g.Y
      if (g.bar) {
        const [a, b, w, h] = g.bar
        bar = [X + r * g.S * (a - 7.5), Y + r * g.T * (b - 7.5), r * g.S * (w + 15), r * g.T * (h + 15)]
      } else
        prior.push({
          ...g,
          X: (X - x + m.ox * s) / rate,
          Y: (Y - y + m.oy * s) / rate,
          S: (g.S * r) / rate,
          T: (g.T * r) / rate,
          start: -1,
          span: 1
        })
    }
  }
  const shapes = []
  const extra = m.shapes.filter(g => !g.bar).length - prior.length
  let n = 0
  for (const g of m.shapes) {
    if (g.bar) {
      const [a, b, w, h] = g.bar,
        X = x - m.ox * s + rate * g.X,
        Y = y - m.oy * s + rate * g.Y
      const next = [
        X + rate * g.S * (a - 7.5),
        Y + rate * g.T * (b - 7.5),
        rate * g.S * (w + 15),
        rate * g.T * (h + 15)
      ]
      c.save()
      c.fillStyle = m.col
      c.fillRect(...bar.map((v, j) => mix(v, next[j], u)))
      c.restore()
      continue
    }
    const h = prior.shift()
    if (h && h.code === g.code) {
      shapes.push({
        ...g,
        X: mix(h.X, g.X, u),
        Y: mix(h.Y, g.Y, u),
        S: mix(h.S, g.S, u),
        T: mix(h.T, g.T, u),
        start: -1,
        span: 1
      })
      continue
    }
    if (h) {
      // teacher corrects i to j
      if (h.code !== '1D456' || g.code !== '1D457') throw Error(key)
      if (p < 0.28) drawWrite(c, { ...m, shapes: [h] }, x, y, s, 1, 1 - E(p, 0, 0.28))
    }
    const dt = 0.7 / Math.max(1, extra)
    shapes.push({ ...g, start: 0.296 + dt * n++, span: dt })
  }
  drawWrite(c, { ...m, shapes }, x, y, s, p, 1)
}
function partial(t) {
  const y = mix(562, 123, E(t, 1396.27, 1399.48)),
    s = mix(107, 67, E(t, 1396.27, 1399.48))
  const z = layout(960, y, s, 'dzi eq sumJ duj dgu', 0.47)
  ink(z[0], t, 1313.04, 6.51)
  ink(z[1], t, 1323.55, 1.18)
  const sx = z[2].x,
    x = z[3].x
  if (t <= 1342.35) glyph('sumI', sx, y, s, t, 1325.56, 7.13)
  else if (t < 1344.03)
    indexMotion([[token('sumI'), sx, y, s]], [token('sumJ'), sx, y, s], (t - 1342.35) / 1.68)
  else ink(z[2], t, 1342.47, 1.56)
  if (t <= 1345.27) {
    glyph('dJ', x, y - 73, 86, t, 1334.65, 1.84)
    pen(x - 77, y, x + 77, y, t, 1336.85, 1.02, P, 5)
    glyph('duPart', x, y + 68, 86, t, 1338.37, 1.49)
  } else if (t < 1347.71)
    indexMotion(
      [
        [token('dJ'), x, y - 73, 86],
        [token('duPart'), x, y + 68, 86]
      ],
      [token('duj'), x, y, s],
      (t - 1345.27) / 2.44,
      [x - 77, y + 2.5, 154, -5]
    )
  else ink(z[3], t, 1345.27, 2.44)
  ink(z[4], t, 1352.04, 6.06)
  row(t, 1308, 796, 75, 'uj eq gj o z c', 1359.12, 0.74, 1.16, 1 - E(t, 1367.31, 1368.63), 0.12)
  const b = layout(1038, 199, 82, 'du to dz', 1.05)
  for (let [i, j, a, e] of [
    [3, 0, 1368.78, 1378.38],
    [0, 2, 1372.86, 1380.08]
  ]) {
    scribble(z[i], t, a, e, 0.89, P)
    under(b[j], t, a + 1, e, P)
  }
  track(
    [
      [1102, 402],
      [1068, 339],
      [925, 342],
      [853, 303]
    ],
    t,
    1369.62,
    1374.49,
    0.88,
    P
  )
  under(z[0], t, 1380.07, 1383.65, P)
  under(z[3], t, 1383.72, 1392.6, P)
  under(z[4], t, 1386.77, 1392.41, G)
  if (t > 1390) {
    const f = z[2].x
    brace(1160, 723, 713, 38, W, win(t, 1390.43, 1396.57))
    label('linear combination', 1160, 812, 55, W, win(t, 1390.64, 1396.57))
  }
}
function jacobian(t) {
  const x = 988,
    y = 522
  const xs = [326, 594, 979, 1569],
    ys = [339, 520, 703]
  for (let [i, z] of [
    [0, 'dz1'],
    [1, 'vd'],
    [2, 'dzm']
  ])
    glyph(z, xs[0], ys[i], i === 1 ? 60 : 69, t, [1398.73, 1402.15, 1403.24][i], [3.17, 0.91, 3.39][i])
  bracket(xs[0], y, 204, 555, t, 1406.38, 1.98)
  glyph('eq', xs[1], y, 78, t, 1410.31, 1)
  bracket(xs[2], y, 559, 555, t, 1412.65, 4.04)
  for (let [i, z] of [
    [0, 'du1'],
    [1, 'vd'],
    [2, 'dun']
  ])
    glyph(z, xs[3], ys[i], i === 1 ? 60 : 69, t, [1421.83, 1424.41, 1426.48][i], [2.63, 1.08, 3.24][i])
  bracket(xs[3], y, 204, 555, t, 1429.35, 2.59)
  for (let [i, [j, k, a, d]] of [
    ['dg11', 0, 1434.02, 4.94],
    ['dgn1', 2, 1444.45, 4.52],
    ['dg1m', 6, 1451.23, 3.82],
    ['dgnm', 8, 1455.07, 4.58],
    ['dots', 1, 1439.04, 0.68],
    ['vd', 3, 1449.42, 1.19],
    ['dd', 4, 1459.59, 1.08],
    ['vd', 5, 1458.26, 1.67],
    ['dots', 7, 1454.51, 0.9]
  ].entries())
    glyph(j, xs[2] + ((k % 3) - 1) * 172, ys[Math.floor(k / 3)], i < 4 ? 62 : 46, t, a, d)
  under({ x: xs[2], y, w: 535, h: 567 }, t, 1460.96, 1464.13, G)
  outline({ x: xs[3], y, w: 216, h: 555 }, t, 1464.13, 1469.68, 0.8, P)
  outline({ x: xs[2], y, w: 559, h: 555 }, t, 1469.71, 1473.63, 0.98, G)
  outline({ x: xs[0], y, w: 204, h: 555 }, t, 1473.52, 1478.68, 0.91, P)
}
function localInfo(t) {
  const p = E(t, 1478.14, 1479.25)
  const q = known(t, mix(1039, 1210, E(t, 1558, 1562)), mix(193, 330, p), 94)
  const r = layout(mix(960, 1180, E(t, 1558, 1562)), mix(525, 630, p), 88, 'dz eq jac du', 0.41)
  r.forEach((o, i) => ink(o, t, 1479.81 + 0.53 * i, 1.33))
  under(r[2], t, 1485.45, 1508.23, G)
  const g = timed(t, 1078, 107, 86, 'g comma z', [1497.17, 1501.47, 1502.5])
  under(g[0], t, 1498.77, 1502.19, G)
  under(g[2], t, 1504.21, 1508.38, C)
  track(
    [
      [1077, 165],
      [1074, 199],
      [1079, 202],
      [1073, 225]
    ],
    t,
    1492.46,
    1517,
    0.96,
    G
  )
  const f = win(t, 1508.67, 1526.65, 0.74)
  glyph('f', 1468, 109, 84, t, 1508.78, 0.98, f)
  pen(1419, 156, 1518, 56, t, 1511.49, 0.83, V, 5, 0, f)
  under(r[3], t, 1529.21, 1532.59, P)
  const h = layout(960, 806, 63, 'f1 to f2 to dots', 0.61)
  h.forEach((o, i) => ink(o, t, 1535.41 + i * 0.9, 0.86, 1 - E(t, 1544.76, 1548.02)))
  under(r[3], t, 1542.39, 1554.55, P)
}
function cascade(t) {
  const x = 620,
    y = 503,
    q = 1 - E(t, 1592.78, 1595.48)
  scope(q, () => {
    glyph('J', x, 68, 74, t, 1570.13, 0.85)
    // Erase the boxes in pen order, just ahead of the ascending stroke.
    for (let [j, k] of ['f1', 'f2', 'f3'].entries()) {
      const y = 402 - 119 * j
      const fade = 1 - E(t, [1574.67, 1576.04, 1577.71][j], [1575.93, 1577.42, 1579.1][j])
      scope(fade, () => {
        step(t, x, y + 65, x, y + 41, 1564.43 + j * 1.61, 0.43)
        block(t, x, y, 134, 72, k, G, 1564.67 + j * 1.61, 49)
      })
    }
    step(t, x, 120, x, 104, 1569.09, 0.68, light, 4, 1 - E(t, 1578.8, 1580.64))
    // The remaining u moves up as the discarded upper path clears.
    const cut = (278 * E(t, 1593, 1596.51)) / 325
    const end = E(t, 1575.04, 1581.21)
    if (end > cut)
      trace(
        v => [x + sin((cut + v) * 50) * 12, 451 - 325 * (cut + v)],
        140,
        end - cut,
        G,
        5.3,
        E(t, 1575.61, 1576.87)
      )
    step(t, x, 125, x, 103, 1580.93, 0.76, G)
  })
  local(t)
}
function draw(t) {
  if (t < 1311.4) interpret(t)
  else if (t < 1396.77) scope(1 - E(t, 1395.19, 1396.72), () => known(t, 1038, 199, 82))
  if (t >= 1312 && t < 1482.11) scope(1 - E(t, 1480.22, 1482), () => partial(t))
  if (t >= 1397 && t < 1480.22) scope(1 - E(t, 1478.12, 1480.18), () => jacobian(t))
  if (t > 1478 && t < 1564.61)
    scope(E(t, 1479.94, 1481.73) * (1 - E(t, 1561.96, 1564.61)), () => localInfo(t))
  if (t >= 1560) cascade(t)
}
module.exports = { init, draw, indexMotion }
