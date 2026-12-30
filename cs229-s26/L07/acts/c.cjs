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
  enclose,
  per,
  note,
  frame,
  allLoss,
  sumLoss,
  update
} = require('./opt.cjs')
const { pow, cos, sin, PI, min, max, hypot } = Math
const extra = {
  minimize: [T`\min_\theta`, Y],
  Jj: [T`J^{(j)}`, P, -0.19],
  E: [T`\mathbb E`, W, -0.07],
  indices: [T`\{1,\ldots,n\}`, C],
  sample: [T`j\sim\{1,\dots,n\}`, C],
  batch: ['B', C],
  assign: [':=', W],
  million: [T`10^6`, C, -0.15],
  trillion: [T`10^{12}`, C, -0.15]
}
async function init() {
  await load(extra)
}
const ce = 'cost left hb left x right comma y right'
const gd = update.replace('upd', 'assign'),
  sgd = gd.replace(' J ', ' Jj ')
const unbiased = 'E lsq grad Jj theta rsq eq grad J theta'
const expansion = 'grad J theta eq avg sum grad Ji theta'
function objective(t) {
  const roll = E(t, 1263.86, 1267.85)
  const swing = E(t, 1292.07, 1296.35)
  eq(ce, 960, 230, 81, 1, -2, -1, 1 - roll)
  const q = eq(allLoss, 960, 557 - 207 * roll - 178 * swing, 69)
  under(q[1], t, 1264.81, 1269.36, Y)
  const r = eq('minimize J theta', 960, 164, 72, t, 1265.72, 1267.87, 1 - E(t, 1291.71, 1293.34))
  const names = ['Gradient descent', 'Newton’s method']
  for (let j = 0; j < 2; j++) {
    const x = [572, 1348][j],
      col = j ? M : O
    const a = [1270.43, 1274.35][j]
    note(names[j], x, 595, 57, col, t, a, a + 1.38, 1 - swing)
    if (j) under({ x, y: 595, w: 373, h: 53 }, t, 1278.63, 1284.52, M)
  }
  note('Nonconvex', 960, 465, 48, W, t, 1279.61, 1281.72, 1 - swing)
  note('Stochastic gradient descent', 960, 746, 56, B, t, 1288.54, 1291.43, 1 - swing)
}
function full(t) {
  const v = E(t, 1321.54, 1325.49)
  const up = E(t, 1349.53, 1353.31)
  if (t >= 1296.35) eq(allLoss, 960, 172, 69, 1, -1, 0, 1 - E(t, 1319.19, 1322.41))
  note('Optimization', 960, 421, 56, W, t, 1295.03, 1299.15, 1 - E(t, 1306.15, 1308.61))
  note('Gradient descent', 960 - 501 * v, 605 - 91 * v - 365 * up, 54, W, t, 1301.07, 1306.09)
  const a = row(sumLoss, 960, 390 - 188 * v - 57 * up, 78 - 7 * up)
  render(a, t, 1309.54, 1317.26, 1 - E(t, 1349.5, 1351.08))
  scope(1 - up, () => {
    under(bounds(a, 3), t, 1318.12, 1324.99, P)
    enclose(bounds(a, 0, 1), t, 1325.18, 1327.43, P, 10, 22, 37)
  })
  const z = row(gd, 1218, 514 - 365 * up, 76)
  render(z.slice(0, 2), t, 1328.14, 1331.46)
  render(z.slice(2), t, 1331.64, 1337.81)
  under(z[1], t, 1331.21, 1333.74)
  under(bounds(z, 5), t, 1339.93, 1343.66)
  const b = eq(expansion, 960, 740, 68, t, 1341.55, 1348.11, 1 - E(t, 1349.5, 1351.08))
  under(bounds(b, 6), t, 1346.53, 1349.47, O)
}
function averaged(t) {
  const q = E(t, 1420.81, 1424.28),
    lift = E(t, 1462.71, 1465.44)
  const w = E(t, 1358.51, 1361.43)
  const sx = E(t, 1374.27, 1377.34)
  const z = E(t, 1391.73, 1395.41)
  if (t < 1353.31) full(t)
  else {
    label('Gradient descent', 459, 149, 54, W, 1 - lift)
    const a = eq(gd, 1218, 149, 76, 1, -1, 0, 1 - lift)
    under(bounds(a, 5), t, 1411.69, 1415.77, O)
    under(bounds(a, 5), t, 1455.08, 1459.62, O)
  }
  note(
    'Stochastic gradient descent',
    960 - 469 * z,
    392 - 64 * w - 32 * q + 176 * z,
    54 - 6 * z,
    B,
    t,
    1350.93,
    1358.59,
    (1 - lift) * (1 - win(t, 1392.08, 1394.83, 0.51))
  )
  const fy = 575 - 197 * z - 65 * q
  scope(1 - lift, () => {
    note('Sample', 856 - 136 * sx + 222 * z, fy, 52, W, t, 1360.17, 1362.72)
    put('batch', 1034, fy, 64, t, 1362.83, 1364.22, 1 - E(t, 1372.86, 1374.34))
    put('sample', 1063 + 214 * z, fy, 64, t, 1375.44, 1380.35)
    note('uniformly', 1387 + 210 * z, fy, 46, M, t, 1381.14, 1384.81)
    note('for …', 446, fy, 52, W, t, 1388.74, 1391.82)
    const a = eq(sgd, 1218, 568 - 92 * q, 76, t, 1394.32, 1405.27)
    under(bounds(a, 5), t, 1408.47, 1427.61, B)
    under(bounds(a, 5), t, 1451.8, 1455.47, B)
  })
  const h = row(unbiased, 960 - 317 * E(t, 1463.81, 1465.44), 711 - 269 * E(t, 1463.81, 1465.44), 71)
  const p = bounds(h)
  line(
    p.x - p.w / 2 - 127,
    630,
    p.x - p.w / 2 - 127,
    630 + 215 * E(t, 1421.78, 1422.71),
    M,
    3,
    win(t, 1421.02, 1463.07)
  )
  line(
    p.x - p.w / 2 - 127,
    630,
    p.x - p.w / 2 - 127 + (p.w + 214) * E(t, 1422.68, 1424.02),
    630,
    M,
    3,
    win(t, 1421.02, 1463.07)
  )
  render(h.slice(0, 6), t, 1428.69, 1436.28)
  put('sample', h[0].x + 6, h[0].y + 83, 38, t, 1437.31, 1442.18)
  render(h.slice(6), t, 1443.35, 1447.91)
  under(bounds(h, 7), t, 1457.38, 1460.63, O)
  return h
}
function vector(t, a, b, x, y, u, v, col, width = 5, black = false) {
  const s = E(t, a, b)
  if (s < 0.005) return
  const dx = u - x,
    dy = v - y,
    d = hypot(dx, dy)
  const r = min(1, (d * s) / 26)
  scope(r, () => {
    c.translate(x, y)
    c.rotate(Math.atan2(dy, dx))
    const h = width * 3.55,
      half = width * 0.31
    c.beginPath()
    c.moveTo(0, half)
    c.lineTo(s * d - h * 0.85, half)
    c.lineTo(s * d - h, h * 0.4)
    c.lineTo(s * d, 0)
    c.lineTo(s * d - h, -h * 0.4)
    c.lineTo(s * d - h * 0.85, -half)
    c.lineTo(0, -half)
    c.closePath()
    c.lineJoin = 'round'
    c.fillStyle = black ? K : col
    c.fill()
    stroke(black ? W : col, black ? 3.1 : 2.9)
  })
}
const base = [
  [0, 0],
  [5, -33],
  [27, -54],
  [51, -61],
  [74, -64]
]
const noisy = [
  [0, 0],
  [11, -9],
  [-8, -16],
  [16, -19],
  [35, -13],
  [5, -33],
  [-18, -41]
]
const fan = [
  [-16, -10],
  [18, -3],
  [21, -21],
  [-11, 10],
  [12, 24]
]
function sketch(t) {
  const bridge = E(t, 1483.28, 1483.96)
  const p = t < 1483.28 ? averaged(t) : paths(t, bridge)
  scope(1 - E(bridge, 0, 0.62), () => {
    const x = 1396,
      y = 587
    vector(t, 1465.15, 1466.69, x, y, x + 53, y - 326, W, 8, true)
    for (let i = 0; i < 4; i++)
      vector(t, 1467.09 + i * 0.53, 1467.71 + i * 0.53, x, y, x + fan[i][0] * 9, y - absY(i), W, 6, true)
    function absY(i) {
      return [74, 56, 104, 126][i]
    }
    disk(x, y, 8, W, E(t, 1466.42, 1466.98))
    under(bounds(p, 2, 4), t, 1467.11, 1472.17, B)
    under(bounds(p, 7), t, 1472.32, 1475.21, O)
  })
}
// Preserve the five hand-drawn directions, normalizing schematic
// lengths so that their vector average is the black arrow (48,-160).
const scaled = [
  [-112, -303],
  [245, -227],
  [229, -398],
  [-185, 21],
  [63, 107]
]
function paths(t, r = 1) {
  const slide = E(t, 1507.24, 1510.13)
  const q = E(t, 1487.62, 1489.76)
  const xx = 960 - 473 * slide,
    yy = 648
  const h = eq(unbiased, 960 - 317 * (1 - r), 444 - 344 * q - 2 * (1 - r), 71 - 4 * r)
  put('sample', h[0].x + 6 - 2 * r, h[0].y + 83 - r, 38 + r)
  if (r < 1) return h
  vector(t, 1489.84, 1491.08, xx, yy, xx + 48, yy - 160, W, 11, true)
  eq('grad J theta', xx + 12, 293, 55, t, 1490.93, 1492.72)
  for (let i = 0; i < fan.length; i++) {
    const [dx, dy] = scaled[i],
      a = [1494.09, 1495.44, 1496.23, 1497.49, 1499.21][i]
    vector(t, a, a + 0.77, xx, yy, xx + dx, yy + dy, B, 7.5)
  }
  disk(xx, yy, 8, W, E(t, 1489.84, 1490.36))
  under(bounds(h, 2, 4), t, 1501.42, 1504.19, B)
  under(bounds(h, 7), t, 1504.18, 1506.99, W)
  const ax = 1173,
    ay = 732,
    k = 6.61
  const pt = ([x, y]) => [ax + x * k, ay + y * k]
  const s = E(t, 1540.77, 1543.91)
  for (const [p, a, d, col, black] of [
    [base, 1510.32, 1.12, W, true],
    [noisy, 1517.43, 0.84, B, false]
  ]) {
    for (let i = 0; i + 1 < p.length; i++)
      vector(t, a + i * d, a + i * d + d * 1.18, ...pt(p[i]), ...pt(p[i + 1]), col, black ? 9 : 6.3, black)
  }
  for (const [i, p] of [base, noisy].entries()) {
    const a = i ? 1517.51 : 1510.35
    disk(...pt(p[0]), 7, W, E(t, a, a + 0.35))
  }
  under(bounds(h), t, 1545.14, 1548.95, O)
  const alpha = win(t, 1523.48, 1555.29, 1.44)
  scope(alpha, () => {
    const progress =
      E(t, 1523.45, 1526.77) + E(t, 1526.86, 1530.26) + E(t, 1531.02, 1534.47) + E(t, 1534.19, 1538.63)
    const n = 3 * E(t, 1548.23, 1552.55)
    const u = mix(progress, n, E(t, 1543.83, 1546.65))
    const index = min(3, Math.floor(u))
    function head(path, scale) {
      const v = u * scale,
        i = min(path.length - 2, Math.floor(v)),
        s = v - i
      return pt(path[i].map((x, k) => mix(x, path[i + 1][k], s)))
    }
    const p = head(base, 1),
      r = head(noisy, 1.5)
    c.save()
    c.setLineDash([7, 9])
    line(...p, ...r, M, 2.6)
    c.restore()
    disk(...p, 8, W)
    disk(...r, 8, B)
  })
}
function cost(t) {
  const y = E(t, 1576.83, 1580.16)
  const p = eq(gd, 960 - 468 * y, 314 - 111 * y, 72)
  const q = eq(sgd, 960 + 468 * y, 585 - 382 * y, 72)
  under(bounds(p, 5), t, 1579.61, 1585.74, O)
  const a = eq(expansion, 960, 443, 72, t, 1580.03, 1584.38)
  const col = [C, B]
  for (let j = 0; j < 2; j++) {
    const x = j ? 1301 : 600,
      z = [1585.61, 1589.04][j]
    note(j ? '2026' : '2015', x, 632, 49, W, t, z, z + 0.79)
    put(j ? 'trillion' : 'million', x - 110, 750, 68, t, j ? 1592.5 : 1587.06, j ? 1593.94 : 1588.81)
    note(j ? 'tokens' : 'examples', x + 95, 750, 51, col[j], t, j ? 1593.55 : 1588.32, j ? 1594.41 : 1589.01)
  }
  enclose(a[5], t, 1594.29, 1598.17, C, 3.8, 22, 30)
  under(bounds(a, 6), t, 1597.84, 1601.41, P)
  under(bounds(q, 5), t, 1602.86, 1608.28, B)
}
const aligned = [
  [-2, -26],
  [6, -45],
  [27, -43],
  [33, -28],
  [25, -17]
]
function correlated(t) {
  const enter = E(t, 1609.29, 1612.8)
  const q = eq(expansion, 960, 443 - 225 * enter, 72 + 3 * enter)
  under(bounds(q, 0, 2), t, 1614.18, 1619.75, O)
  under(bounds(q, 6), t, 1620.08, 1623.49, B)
  const x = 842,
    y = 723
  const f = E(t, 1642.31, 1647.42)
  const k = 7.66
  for (const [i, [dx, dy]] of aligned.entries()) {
    const a = 1623.53 + i * 0.59
    const pick = win(t, 1638.69, 1642.86)
    const [u, v] = scaled[i].map(q => q / 9.75)
    scope(i === 1 || i === 3 ? 1 : 1 - pick * 0.69, () => {
      vector(t, a, a + 0.71, x, y - 38 * f, x + mix(dx, u, f) * k, y + mix(dy, v, f) * k - 38 * f, B, 7.8)
    })
  }
  disk(x, y - 38 * f, 9, W, E(t, 1623.42, 1623.84))
  eq('grad Jj theta', 960, 448, 73, t, 1611.35, 1614.72, 1 - E(t, 1621.78, 1624.59))
  eq('grad Jj theta', 1339, 558, 59, t, 1627.16, 1630.87)
  scope(f, () =>
    vector(t, 1644.13, 1647.38, x, 685, x + (48 * k) / 9.75, 685 - (160 * k) / 9.75, W, 10, true)
  )
}
function convex(t) {
  const fade = E(t, 1679.39, 1682.7)
  scope(1 - E(t, 1679.43, 1681.36), () => {
    const p = E(t, 1657.38, 1660.47)
    const xy = u => [960 + 584 * u, 743 - 565 * u * u]
    c.beginPath()
    for (let i = 0; i <= 160; i++) {
      const z = xy(-1 + (i * p) / 80)
      if (i) c.lineTo(...z)
      else c.moveTo(...z)
    }
    stroke(B, 6, p)
    const qs = [0.938, 0.801, 0.681, 0.576, 0.49, 0.407, 0.315, 0.238, 0.153, 0.076]
    for (let j = 0; j < qs.length - 1; j++) {
      const x = qs[j],
        a = [1663.35, 1663.93, 1664.38, 1665.11, 1666.51, 1667.66, 1668.56, 1669.61, 1670.58][j]
      const y = qs[j + 1]
      vector(t, a, a + 0.54, ...xy(x), ...xy(y), C, 5.5)
      if (j > 3 && j < 8) {
        const [u, v] = xy(y),
          [x0, y0] = xy(y + 0.048)
        vector(t, a + 0.19, a + 0.72, u - 6, v - 27, x0 - 7, y0 - 27, Y, 4)
      }
    }
  })
  scope(E(t, 1679.65, 1681.53), () => {
    eq(gd, 960, 223, 72)
    eq(sgd, 960, 431, 72)
    const q = eq(unbiased, 960, 669, 65, 1, -1, 0, E(t, 1681.12, 1682.54))
    put('sample', q[0].x + 5, 747, 40, 1, -1, 0, E(t, 1681.12, 1682.54))
    under(bounds(q, 7), t, 1685.21, 1693.22, O)
  })
}
function draw(t) {
  if (t < 1296.35) objective(t)
  if (t >= 1296.35 && t < 1350.25) full(t)
  if (t >= 1350.25 && t < 1463.03) averaged(t)
  if (t < 1483.28) per(t, 1462.34, 1483.96, sketch)
  else if (t < 1483.96) sketch(t)
  if (t >= 1483.96) per(t, 1483.28, 1557.64, paths)
  per(t, 1556.96, 1609.37, cost)
  per(t, 1608.69, 1658.27, correlated)
  per(t, 1657.59, 1694.76, convex)
}
module.exports = { init, draw }
