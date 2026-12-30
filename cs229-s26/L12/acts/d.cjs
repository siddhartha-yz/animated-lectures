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
    A: ['A', Y, -0.07],
    B: ['B', C, -0.07],
    b: ['b', C, -0.07],
    a: ['a', Y],
    qpair: [T`q(x_{t-1},x_t\mid x_0)`, W],
    xpt: [T`q(x_{t-1}\mid x_0)`, C],
    qhold: [T`x_0\enspace\mathrm{fixed}`, G],
    Acond: [T`A\mid B=b`, Y],
    Bcond: [T`B\mid A=a`, C],
    mA: [T`\mu_A`, Y],
    mB: [T`\mu_B`, C],
    AA: [T`\Sigma_{AA}`, Y],
    BB: [T`\Sigma_{BB}`, C],
    AB: [T`\Sigma_{AB}`, L],
    BA: [T`\Sigma_{BA}`, L],
    ia: [T`\Sigma_{AA}^{-1}`, Y],
    ib: [T`\Sigma_{BB}^{-1}`, C],
    a0: [T`\frac{\sqrt{\bar\alpha_{t-1}}\beta_t}{1-\bar\alpha_t}`, G],
    at: [T`\frac{\sqrt{\alpha_t}(1-\bar\alpha_{t-1})}{1-\bar\alpha_t}`, W],
    ej: [T`\epsilon_1,\ldots,\epsilon_t`, L],
    eT: [T`\hat\epsilon_T`, L],
    ech: [T`\hat\epsilon_2`, L],
    invb: [T`\frac{1}{\sqrt{\bar\alpha_t}}`, G],
    nn: [T`(x_t,t)`, W],
    scale: [T`\frac{\beta_t^2}{2\tilde\beta_t\alpha_t(1-\bar\alpha_t)}`, P]
  })
}
const truth = 'mt eq a0 x0 plus at xt'
const solve = 'x0 eq invb bigl xt sub sremain nht bigr'
const wt = 'LL eq scale evq norm nht sub eno sq'
function drawPath(points, col, w, a = 1) {
  if (!a) return
  scope(a, () => {
    c.beginPath()
    c.moveTo(...points[0])
    for (let i = 1; i < points.length; i++) c.lineTo(...points[i])
    stroke(col, w)
  })
}
// Standardized scalar slice of the conditional joint Gaussian. A fixed B
// gives a curve proportional to the density of A | B, and vice versa.
function bell(t) {
  const yaw = 0.24 + 0.92 * E(t, 1250.29, 1270.87) - 0.42 * E(t, 1270.87, 1288.61),
    cs = cos(yaw),
    sn = sin(yaw)
  const origin = [545, 573],
    rho = 0.69,
    proj = (a, b, z) => [origin[0] + 107 * (cs * a - sn * b), origin[1] + 46 * (sn * a + cs * b) - 318 * z]
  const density = (x, y) => exp((-0.5 * (x * x - 2 * rho * x * y + y * y)) / (1 - rho * rho))
  const build = E(t, 1240.54, 1248.3),
    switchAxis = E(t, 1284.15, 1286.91)
  const range = 3.03
  for (const [i, col] of [Y, C].entries()) {
    const p = i ? [0, range] : [range, 0]
    const [u, v] = p
    const r = E(t, 1239.53, 1242.96)
    if (r) arrow(...proj(-u, -v, 0), ...proj(u * (2 * r - 1), v * (2 * r - 1), 0), col, 3.7, r, 16)
    const key = i ? 'xp' : 'xt'
    put(
      key,
      ...proj(u * 1.18, v * 1.18, 0),
      52,
      t,
      1241 + i * 0.44,
      1242.6 + i * 0.44,
      1 - E(switchAxis, 0, 0.39)
    )
    put(i ? 'B' : 'A', ...proj(u * 1.18, v * 1.18, 0), 58, t, 1285.38, 1286.81, E(switchAxis, 0.39, 0.64))
  }
  for (let j = 0; j <= 24; j++) {
    const x = -range + (2 * range * j) / 24
    if (build < j / 31) continue
    const r = E(build, j / 31, 0.22 + j / 31)
    if (!r) continue
    let a = [],
      b = []
    for (let k = 0; k <= 70; k++) {
      const y = range * ((2 * r * k) / 70 - 1),
        z = density(x, y)
      a.push(proj(x, y, z))
      b.push(proj(y, x, z))
    }
    drawPath(a, '#6192BE', 1.85)
    drawPath(b, '#599BBC', 1.85)
  }
  const w = win(t, 1268.37, 1296.27, 1.2)
  if (!w) return
  const slice =
    -1.22 + 2.47 * E(t, 1268.37, 1276.94) - 1.84 * E(t, 1278.43, 1283.72) + 1.03 * E(t, 1287.08, 1292.76)
  const F = E(t, 1290.46, 1292.13)
  for (let j = 0; j < 2; j++) {
    const w0 = w * (j ? F : 1 - F),
      rgb = j ? C : Y
    if (!w0) continue
    const pt = (u, z) => (j ? proj(slice, u, z) : proj(u, slice, z))
    const path = Array.from({ length: 101 }, (_, k) => {
      const u = range * (k / 50 - 1)
      return pt(u, density(u, slice))
    })
    scope(w0, () => {
      c.beginPath()
      c.moveTo(...pt(-range, 0))
      for (let p of path) c.lineTo(...p)
      c.lineTo(...pt(range, 0))
      c.closePath()
      c.fillStyle = rgb
      scope(0.23, () => c.fill())
      drawPath(path, rgb, 6)
      line(...pt(-range, 0), ...pt(range, 0), rgb, 3.2)
      disk(...pt(slice * rho, density(slice * rho, slice)), 7, W)
    })
  }
}
function condition(t) {
  const a = E(t, 1226.98, 1231.62),
    b = E(t, 1235.08, 1240.41),
    p = E(t, 1280.72, 1284.81)
  const end = E(t, 1293.52, 1296.62)
  eq(sy.simplified, 960, 146, 73, t, -1, 0, 1 - E(a, 0, 0.51))
  const v = eq(sy.post, 960, 527, 84, t, -1, 0, 1 - b)
  under(v[0], t, 1223.29, 1226.63, C)
  const k = eq('qpost', 960 + 448 * b, 201 - 10 * b, 89 - 23 * b, t, 1229.24, 1235.57, 1 - p)
  if (t > 1239.15) scope(1 - end, () => bell(t))
  const x = 1408
  put('qxt', x, 314, 67, t, 1241.33, 1247.55, 1 - p)
  put('xpt', x, 593, 67, t, 1254.16, 1258.94, 1 - p)
  put('qpair', x, 448, 69, t, 1248.46, 1254.66, 1 - p)
  put('qhold', 538, 116, 56, t, 1259.42, 1263.74, 1 - end)
  under(k[0], t, 1269.12, 1274.73, C)
  const a1 = eq('left A sep B right', 1405, 202, 79, t, 1284.05, 1286.71, 1 - end)
  note('Jointly Gaussian', 1405, 331, 56, W, t, 1285.91, 1288.21, 1 - end)
  eq('Acond', 1405, 532, 77, t, 1288.8, 1290.63, 1 - end)
  eq('Bcond', 1405, 662, 77, t, 1291.11, 1293.46, 1 - end)
}
function plug(t) {
  const d = E(t, 1313.71, 1317.66),
    e = E(t, 1351.27, 1355.8)
  const q = eq(sy.q, 960, 143, 68, t, 1295.71, 1302.73, 1 - E(e, 0, 0.55))
  const a = eq('A eq xt', 1412, 442, 82, t, 1303.12, 1306.31, 1 - d)
  const b = eq('B eq xp', 508, 442, 82, t, 1306.41, 1308.67, 1 - d)
  follow(t, [628, 507], [800, 632], 1309.42, 1311.05, C, 42, 1 - d)
  follow(t, [1290, 507], [1120, 632], 1310.13, 1311.45, Y, -42, 1 - d)
  eq('Bcond', 960, 661, 76, t, 1310.37, 1312.51, 1 - d)
  under(q[4], t, 1315.34, 1321.76, C)
  const y = 477 - 302 * e
  const r = row(truth, 960, y, 78)
  const z = E(t, 1317.67, 1322.61)
  move(q[4], r[0], z, 0, z)
  item(r[1], t, 1322.3, 1323.39)
  item(r[2], t, 1327.53, 1333.44)
  item(r[3], t, 1333.47, 1334.42)
  item(r[4], t, 1334.52, 1335.2)
  item(r[5], t, 1335.33, 1342.77)
  item(r[6], t, 1342.82, 1344.06)
  under(r[2], t, 1344.02, 1347.69, G)
  under(r[5], t, 1344.95, 1348.94, W)
  under(r[3], t, 1348.86, 1351.92, G)
  under(r[6], t, 1349.84, 1352.31, W)
}
function substitute(t) {
  const z = E(t, 1396.04, 1402.32),
    r = E(t, 1404.93, 1409.82),
    h = E(t, 1427.37, 1431.41)
  const a = row(sy.noisy, 960, 508, 85)
  const b = row(solve, 960, 508 - 343 * r, 74)
  if (t < 1396.04) {
    sequence(sy.noisy, 960, 508, 85, t, [
      [1353.4, 1358.47],
      1358.41,
      [1359.33, 1363.08],
      1363.46,
      1364.06,
      [1370.51, 1374.14],
      [1373.64, 1376.67]
    ])
    const w = win(t, 1378.8, 1392.14, 1.35)
    const p = eq('ej to nht', 960, 752, 78, t, 1379.27, 1385.79, w)
    under(a[3], t, 1385.92, 1389.77, G)
    under(a[6], t, 1389.88, 1393.74, L)
  } else
    scope(1 - E(t, 1426.17, 1428.99), () => {
      const u = E(z, 0.13, 0.87),
        dy = 158 * (E(z, 0, 0.22) - E(z, 0.79, 1))
      for (const [i, j] of [
        [0, 4],
        [1, 1],
        [3, 0],
        [5, 6],
        [6, 7]
      ]) {
        const v = i === 0 ? -dy : i === 3 ? dy : 0
        move({ ...a[i], y: a[i].y + v }, { ...b[j], y: b[j].y + v }, u)
      }
      for (const i of [2, 4]) item(a[i], 1, -2, -1, 1 - E(z, 0, 0.29))
      for (const j of [2, 3, 5, 8]) item(b[j], z, 0.56, 1)
    })
  const v = eq(truth, 960, 175, 78, 1, -1, 0, 1 - E(r, 0, 0.34))
  under(v[3], t, 1392.53, 1396.51, G)
  if (t < 1405.55) return
  const m = sequence(sy.post, 960, 557 - 304 * h, 79, t, [
    [1405.84, 1407.04],
    1407.08,
    [1415.49, 1418.49],
    1418.49,
    1418.67,
    1419.21,
    [1420.43, 1425.14],
    [1425.31, 1426.87],
    1427.05
  ])
  under(m[0], t, 1443.78, 1446.73, C)
  under(m[4], t, 1446.13, 1450.41, W)
  under(m[7], t, 1447.46, 1450.81, L)
}
function dependence(t) {
  const r = 1 - E(t, 1446.91, 1451.78)
  const a = eq('nht sim std', 960, 526, 76, t, 1429.07, 1434.07, r)
  const v = eq('no1 sep ech sep dots sep eT', 960, 723, 71, t, 1434.76, 1439.62, r)
  if (t < 1450.21)
    scope(win(t, 1437.42, 1448.21, 0.83), () => {
      const u = E(t, 1437.79, 1440.91)
      bezier(v[0].x, 787, v[2].x, 787, u, L, -56)
      bezier(v[2].x, 787, v[6].x, 787, u, L, -56)
    })
}
function param(t) {
  const leave = E(t, 1517.54, 1522.8)
  const ref = eq(sy.post, 960, 253 - 106 * leave, 79 - 13 * leave)
  const branch = row(sy.predict, 960, 589 - 223 * leave, 79 - 13 * leave)
  const known = E(t, 1476.63, 1486.46)
  const inp = eq('nn to mu', 960, 618, 84, t, 1455.81, 1465.5, 1 - E(t, 1472.6, 1476.01))
  under(inp[2], t, 1464.95, 1468.62, Y)
  under(ref[4], t, 1468.36, 1475.85, W)
  item(branch[0], t, 1476.66, 1480.24)
  item(branch[1], t, 1480.29, 1481.74)
  for (let j of [2, 3, 4, 5, 6, 8]) {
    const r = E(t, 1489.42 + (j - 2) * 1.21, 1493.4 + (j - 2) * 1.11)
    move(ref[j], branch[j], r, 17, E(r, j === 2 || j === 6 ? 0.48 : 0.32, 0.74))
  }
  item(branch[7], t, 1500.41, 1504.67)
  under(branch[7], t, 1504.38, 1519.89, Y)
  under(branch[0], t, 1506.94, 1510.56, Y)
  under(branch[2], t, 1511.08, 1514.26, G)
  under(branch[6], t, 1512.31, 1515.71, P)
  under(branch[7], t, 1516.03, 1519.83, Y)
}
function cancel(t) {
  const a = row(sy.post, 960, 147, 66),
    b = row(sy.predict, 960, 366, 66)
  const ell = row(sy.loss, 960, 685, 67)
  if (t < 1543.64) {
    render(ell.slice(0, 6), t, 1520.44, 1523.71)
    const r = E(t, 1522.59, 1526.66),
      s = E(t, 1526.87, 1531.22)
    const m = E(r, 0, 0.69)
    move(
      { ...a[0], x: mix(a[0].x, ell[6].x, m) },
      { ...ell[6], x: mix(a[0].x, ell[6].x, m) },
      r,
      12,
      E(r, 0.57, 0.8)
    )
    item(ell[7], t, 1526.14, 1527.04)
    const x = mix(b[0].x, ell[8].x, E(s, 0, 0.74))
    move({ ...b[0], x }, { ...ell[8], x }, s, 9, E(s, 0.34, 0.75))
    render(ell.slice(9), t, 1530.77, 1533.18)
    for (const pt of [a[4], b[4]]) {
      const n = E(t, 1535.31, 1537.79)
      line(pt.x - 48, pt.y + 44, pt.x - 48 + 96 * n, pt.y + 44 - 81 * n, R, 5, n)
    }
    return
  }
  const p = E(t, 1543.64, 1546.05),
    y = 685 - 287 * E(t, 1556.9, 1561)
  const z = row(wt, 960, y, 74)
  const open = win(t, 1584.33, 1595.27, 1.09)
  z.forEach((p, i) => {
    p.x += (i < 3 ? -8 : 8) * open
  })
  const v = row(sy.target, 960, y, 87)
  if (t < 1594.97) {
    const n = E(t, 1543.64, 1546.04)
    render(ell.slice(2), 1, -1, 0, 1 - n)
    move(ell[0], z[0], n, 0, n < 0.99 ? 1 : 0)
    move(ell[1], z[1], n, 0, n < 0.99 ? 1 : 0)
    if (n >= 0.99) {
      item(z[0])
      item(z[1])
    }
    item(z[2], t, 1546.24, 1555.38)
    item(z[3], t, 1555.68, 1558.26)
    item(z[4], t, 1558.62, 1559.93)
    item(z[5], t, 1559.58, 1561.41)
    item(z[6], t, 1561.68, 1562.61)
    item(z[7], t, 1562.76, 1566.61)
    item(z[8], t, 1566.46, 1567.88)
    under(z[2], t, 1554.03, 1556.85, P)
    under(z[5], t, 1571.43, 1575.93, L)
    under(z[7], t, 1576.31, 1583.59, Y)
    frame(bounds(z, 3, 8), t, 1585.67, 1594, Y, 13)
  } else {
    const h = E(t, 1594.97, 1598.67)
    item(z[2], 1, -2, -1, 1 - E(h, 0, 0.23))
    for (const [i, j] of [
      [0, 0],
      [1, 1],
      [3, 2],
      [4, 3],
      [5, 4],
      [6, 5],
      [7, 6],
      [8, 7]
    ])
      move(z[i], v[j], E(h, 0.19, 1))
    under(v[4], t, 1599.67, 1602.11, L)
    under(v[6], t, 1602.13, 1606.02, Y)
  }
  put('T2', 960, 677, 53, t, 1561.72, 1564.49, 1 - E(t, 1593.27, 1595.37))
}
function draw(t) {
  if (t < 1296.62) condition(t)
  if (t >= 1295.71 && t < 1355.81) plug(t)
  if (t >= 1355.81 && t < 1450.99) substitute(t)
  if (t >= 1428.37 && t < 1451.78) dependence(t)
  if (t >= 1450.99 && t < 1558.37) scope(1 - E(t, 1555.92, 1558.37), () => param(t))
  if (t >= 1520.41) cancel(t)
}
module.exports = { init, draw }
