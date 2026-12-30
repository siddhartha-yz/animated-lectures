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
  cross,
  loop,
  plot,
  curve,
  tip,
  scheduled,
  arc,
  pair,
  steps,
  ratio,
  bell,
  scatter,
  pts
} = require('./posterior.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log } = Math
async function init() {
  await load({
    dc: ['c', Y],
    dz: ['\\forall z', P],
    dex: ['\\mathbb E_{z\\sim Q}', C, 0.09],
    dfrac: ['\\frac{P(x,z;\\theta)}{Q(z)}', W],
    dls: ['\\Bigg[', W],
    drs: ['\\Bigg]', W],
    da: ['\\forall Q^{(i)},\\theta', W],
    dt: ['\\theta^{(t)}', Y, -0.08],
    dn: ['\\{1,\\ldots,k\\}', Y],
    dqa: ['?', P],
    ds: ['\\mathcal N', W],
    d5: ['5', Y],
    dlog: ['\\log P(x;\\theta)', G],
    dlc: ['\\log c', Y],
    dcc: ['\\mathrm{constant}', Y],
    dchoice: ['P(z\\mid x^{(i)};\\theta^{(t)})', G],
    dlabel: ['z^{(i)}', P, -0.08],
    didx: ['i=1,\\ldots,n', M]
  })
}
function elbow(t, x, y, s, a = -1, d = 3, A = 1, limit = 1600) {
  const pieces = row('es left x comma q comma th right eq sumz qz log dfrac', x, y, s, limit)
  const emphasis = win(t, 1572.23, 1584.41, 1.14)
  pieces.forEach((p, i) => {
    if (i !== 4) p.x += emphasis * (i < 4 ? -26 : 26)
  })
  return render(pieces, t, a, a + d, A)
}
function jensen(t) {
  const up = E(t, 1254.62, 1259.64),
    lift = E(t, 1277.1, 1281.94),
    out = E(t, 1316.69, 1318.33)
  const v = 1 - E(t, 1276.91, 1277.88)
  // Keep the order of the blackboard. The same ratio moves to the top
  // and writes its numerator and denominator when spoken.
  const w = 72 + 16 * out
  const y = 205 - 54 * lift + 258 * out
  const a = ratio(t, 823, y, w, 'pzt', 'qz', 1260.49, 1265.32)
  const z = eq('eq dc', 1156, y, 91, t, 1266.92, 1269.68)
  const f = put('dz', 1423, y, 64, t, 1269.51, 1271.73)
  under(z[1], t, 1268.09, 1271.81, R)
  under(f, t, 1283.44, 1288.84, R)
  // The handwritten loop carries the moving fraction; round its corners
  // without clipping the capital P or the closing parenthesis.
  scope(win(t, 1315.64, 1318.33, 0.28) * (1 - E(t, 1317.29, 1318.33)), () => {
    c.beginPath()
    for (let i = 0; i <= 140; i++) {
      const angle = -1.18 + (6.49 * E(t, 1315.64, 1316.9) * i) / 140,
        u = cos(angle),
        v = sin(angle)
      const k = (abs(u) ** 3.6 + abs(v) ** 3.6) ** (-1 / 3.6)
      c.lineTo(a.x + (a.w / 2 + 32) * k * u, a.y + (a.h / 2 + 16) * k * v)
    }
    stroke(R, 4.7)
  })
  const yt = 440 + 149 * up
  scope(1 - E(t, 1316.1, 1317.09), () => {
    const q1 = row('log dex dls dfrac drs', 515, yt, 78)
    const q2 = row('dex dls log dfrac drs', 1410, yt, 78)
    const u = row('dex dls log dfrac drs', 803, 432, 72)
    const l = row('log dex dls dfrac drs', 803, 707, 72)
    if (lift > 0 && lift < 1) {
      const ve = E(t, 1277.12, 1279.81),
        hz = E(t, 1279.01, 1281.9)
      for (const [from, to] of [
        [q2, u],
        [q1, l]
      ])
        from.forEach((p, i) => {
          const z = to[i]
          put(p.k, mix(p.x, z.x, hz), mix(p.y, z.y, ve), mix(p.s, z.s, ve))
        })
    } else if (!lift) {
      render(q1)
      render(q2)
    } else {
      showConst(t, u, 1289.64, 1297.31, 1301.4)
      showConst(t, l, 1302.06, 1307.78, 1311.22)
    }
    put('ge', 960, yt, 96, 1, -1, 0, (1 - E(t, 1274.55, 1274.92)) * v)
    put('eq', 960, yt, 96, t, 1274.92, 1276.05, v)
    under({ x: 960, y: yt, w: 107, h: 79 }, t, 1275.02, 1277.25, R)
    note('Jensen', 960, yt + 163, 52, C, t, 1255.53, 1257.27, v)
    const p = eq('eq log dc', 1340, 432, 80, t, 1295.43, 1297.88)
    const q = eq('eq log dc', 1340, 707, 80, t, 1306.37, 1308.94)
    under(p[2], t, 1298.35, 1301.55, R)
    under(q[2], t, 1307.15, 1309.24, R)
  })
}
function showConst(t, arr, a, b, end) {
  const r = win(t, b - 3.12, end, 0.84)
  const edge = a < 1300 ? 3 : 1
  const margin = win(t, a - 1.02, b - 2.48, 0.93)
  arr.forEach((p, i) => {
    if (i < edge) p.x -= margin * 22
  })
  arr.forEach((v, j) => {
    if (j === 3) {
      item(v, 1, -1, 0, 1 - E(r, 0, 0.47))
      put('dc', v.x, v.y, 76, t, b - 2.72, b - 1.47, E(r, 0.47, 1))
    } else put(v.k, v.x + E(r, 0.46, 1) * (j < 3 ? 86 : -86), v.y, v.s)
  })
  if (a < 1300) frame(arr[3], t, a + 1.1, b - 3.08, R, 10)
  else frame(bounds(arr, 1, 4), t, a + 0.27, b - 3.08, R, 15)
}
function choose(t) {
  const early = win(t, 1320.21, 1325.05, 0.43)
  const open = E(t, 1336.71, 1339.42)
  const raised = early + open
  const y = 409 - 239 * raised
  const visible = 1 - E(t, 1360.94, 1361.62)
  const a = ratio(t, 823, y, 88, 'pzt', 'qz', 0, 1, visible)
  const z = eq('eq dc', 1156, y, 91, 1, -1, 0, visible)
  const f = put('dz', 1423, y, 64, 1, -1, 0, visible)
  under(a.V[0], t, 1329.37, 1332.64, R)
  under(f, t, 1332.22, 1335.16, R)
  // Return to Jensen with the same posterior, lifting it out of the way
  // before the two expectations are written. No second copy or opaque cover.
  const rise = E(t, 1383.69, 1386.05)
  const p = eq('qz eq pos', 960, 415 - 276 * rise, 81 + 6 * rise, t, 1319.18, 1320.86, E(raised, 0.68, 1))
  under(p[0], t, 1348.9, 1353.72, R)
  under(p[2], t, 1349.89, 1354.57, R)
  const draw = early + E(t, 1347.95, 1351.33)
  const y2 = 666
  if (draw > 0) {
    scope(draw * (1 - E(t, 1383.05, 1385.77)), () => {
      const d = ratio(t, 821, y2, 72, 'pzt', 'pos', 0, 1)
      put('log', 548, y2, 72)
      const x = eq('eq log px', 1397, y2, 72, t, early ? 0 : 1352.67, early ? 1 : 1358.86)
      under(x[2], t, 1357.07, 1361.7, Y)
    })
  }
  // Show that it is the choice of a distribution that depends only
  // on x and theta. Q(z) itself is generally a function of z.
  const v = E(t, 1361.62, 1363.52) * (1 - E(t, 1383.05, 1383.97))
  scope(v, () => {
    const p = row('qiz eq pai left z bar xi sc th right', 960, 167, 82)
    p.forEach((part, i) => {
      part.x += [-42, -42, -42, -42, -42, -42, -14, 13, 34, 54][i]
    })
    render(p, t, 1361.31, 1366.17)
    under(p[8], t, 1366.1, 1368.17, R)
    under(p[6], t, 1367.21, 1369.7, R)
    under(bounds(p, 0, 9), t, 1370.62, 1374.74, R)
    mark({ ...p[6], h: p[6].h + 23 }, t, 1377.01, 1379.88, R, 17)
    mark(p[8], t, 1379.42, 1382.7, R, 11)
  })
}
function tight(t) {
  if (t >= 1386.05) eq('qz eq pos', 960, 139, 87)
  const l = eq('log dex dls dfrac drs', 532, 419, 76, t, 1385.29, 1388.52)
  const h = eq('dex dls log dfrac drs', 1416, 419, 76, t, 1385.94, 1389.04)
  put('ge', 960, 419, 91, t, 1387.53, 1389.42, 1 - E(t, 1391.23, 1391.71))
  const p = put('eq', 960, 419, 91, t, 1391.71, 1392.75)
  mark({ ...p, h: 79 }, t, 1389.84, 1394.65, R, 18)
  eq('dlog eq sumz qz log dfrac', 960, 711, 76, t, 1391.67, 1395.79)
}
function draw(t) {
  if (t < 1318.33) jensen(t)
  if (t >= 1318.33 && t < 1386.05) choose(t)
  if (t >= 1384 && t < 1403) scope(1 - E(t, 1399.24, 1399.87), () => tight(t))
  if (t >= 1399.59 && t < 1532.2) scope(1 - E(t, 1529.14, 1531.86), () => properties(t))
  if (t >= 1530.13 && t < 1546.04) scope(1 - E(t, 1544.23, 1546.06), () => valleys(t))
  if (t >= 1544.23 && t < 1624.85) scope(1 - E(t, 1617.33, 1622.27), () => question(t))
  if (t >= 1618.54 && t < 1747.18) scope(1 - E(t, 1741.95, 1743.26), () => latent(t))
  if (t >= 1741.95 && t < 1933.12) scope(E(t, 1741.95, 1742.94) * (1 - E(t, 1929.21, 1931.48)), () => em(t))
  if (t >= 1929.43) jump(t)
}
module.exports = { init, draw }
function drawBound(t, x, y, w, h, s, a, b, d, more = false) {
  const graph = plot(x, y, w, h)
  const l1 = E(t, a, b),
    l2 = E(t, b, d)
  scope(E(t, a, a + 0.79), () => graph.axes())
  graph.likelihood(l1)
  graph.lower(0, l2, 0.65)
  const [p, q] = graph.contact(),
    [u, v] = graph.contact(1),
    [l, m] = graph.peak(0)
  put('ll', x + 0.64 * w, y - 0.82 * h, s, t, mix(a, b, 0.55), b + 0.98)
  put('low', x + 0.515 * w, y - 0.225 * h, s, t, b + 0.43, d + 0.47, 1 - win(t, 1874.61, 1884.98, 0.53))
  line(p, y, p, y + (q - y) * l2, M, 3.1, l2)
  scatter(p, q, 10 * l2, Y)
  put('tt', p, y + 54, s, t, d - 0.67, d + 0.55)
  if (more) {
    const r = E(t, d + 0.3, d + 2.41)
    line(l, y, l, y + (m - y) * r, M, 3, r)
    scatter(l, m, 10 * r, C)
    graph.lower(1, E(t, d + 1.41, d + 3.41), 0.26)
    scatter(u, v, 10 * E(t, d + 1.4, d + 1.92), Y)
    put('tn', u + 36, y + 54, s, t, d + 1.07, d + 2.58)
  }
  return graph
}
function properties(t) {
  const v = E(t, 1437.31, 1439.83),
    b = E(t, 1464.77, 1466.92),
    a = E(t, 1400.05, 1402.86)
  const y = 369 - 199 * E(t, 1402.47, 1408.3) - 36 * v
  const head = elbow(t, 960, y, 83 - 9 * v, 1399.77, 4.8, 1 - b)
  const z = E(t, 1429.62, 1432.7)
  const align = E(t, 1437.23, 1439.82)
  const x = 960 - 202 * E(t, 1424.16, 1427.3) + 202 * align + 482 * v
  const l1 = eq(
    'll ge sumi es left xi comma qi comma th right',
    x,
    448 - 61 * z - 63 * v,
    73 - 19 * v,
    t,
    1407.69,
    1412.49,
    1,
    1330 - 449 * v
  )
  frame(bounds(l1), t, 1412.88, 1418.74, R)
  mark(l1[1], t, 1416.18, 1420.23, Y, 14)
  under(l1[5], t, 1421.83, 1425.48, R)
  const e = put('da', 1538, 448 - 61 * z, 54, t, 1424.54, 1426.6, 1 - E(t, 1436.82, 1437.68))
  under(e, t, 1426.08, 1428.65, R)
  const l2 = row(
    'lt eq sumi es left xi comma qi comma dt right',
    x,
    667 - 123 * v,
    73 - 19 * v,
    1330 - 449 * v
  )
  const pad = 1 - E(t, 1438.14, 1439.84)
  l2.forEach((p, i) => {
    p.x += (i < 9 ? -22 : i === 9 ? 3 : 28) * pad
  })
  render(l2, t, 1430.57, 1434.16)
  mark({ ...l2[9], h: l2[9].h + 19 }, t, 1434.33, 1438.14, R, 18)
  frame(bounds(l2), t, 1435.11, 1438.14, R)
  if (v) {
    const w = E(t, 1463.87, 1468.67)
    const graph = drawBound(t, 144, 677 - 74 * w, 779, 392 + 99 * w, 51, 1439.3, 1440.82, 1442.03)
    note('Evidence Lower Bound', 960, 795, 60, C, t, 1445.19, 1447.62, 1 - w)
    under(head[0], t, 1445.15, 1448.41, C)
    const l = eq('low eq sumi es left xi comma qi comma th right', 1420, 142, 54, t, 1494.71, 1498.93, 1, 819)
    under(bounds(l, 2, 10), t, 1498.44, 1501.13, R)
    if (t < 1495) {
      const m = graph.onLower(0.036),
        n = graph.onLower(0.374)
      const f = win(t, 1477.68, 1492.46, 0.68)
      if (f)
        scope(f, () => {
          const y = 751
          arc(t, (m[0] + n[0]) / 2, y, m[0], y, 1479.67, 1.72, C)
          arc(t, (m[0] + n[0]) / 2, y, n[0], y, 1479.67, 1.72, C)
          put('dqa', 0.5 * (m[0] + n[0]), y + 53, 54, t, 1481.54, 1482.93)
        })
    }
    if (t >= 1501.04) {
      const v = eq('qiz eq dchoice', 1394, 737, 52, t, 1506.54, 1511.69, 1, 843)
      under(v[2], t, 1513.23, 1518.37, C)
      mark({ ...l[0], x: l[0].x - 5, h: l[0].h + 25 }, t, 1501.95, 1505.79, R, 10)
      const X = graph.at(0.398)
      loop(t, ...X, 127, 41, 1527.07, 1528.29, Y, 1 - E(t, 1529.21, 1530.71), 0.06)
    }
  }
}
function valleys(t) {
  const r = E(t, 1536.35, 1538.98),
    s = E(t, 1530.86, 1533.97)
  const w = 270 + 371 * r
  const x = 960,
    y = 680
  line(191, y + 48, 1729, y + 48, M, 4, s)
  if (s) {
    c.beginPath()
    for (let j = 0; j <= 172; j++) {
      const q = -1 + (2 * j * s) / 172
      c.lineTo(x + w * q, y - q * q * 492)
    }
    stroke(G, 6)
  }
  for (let j = 0; j < 3; j++) {
    const l = E(t, 1533.84 + 0.49 * j, 1534.62 + 0.61 * j)
    const b = E(t, 1538.28 + j * 0.45, 1539.12 + j * 0.55)
    const z = 0.88 * Math.pow(0.48, j),
      next = 0.48 * z
    const a = mix(z, next, 0.9 * r)
    scope(l * (1 - E(t, 1536.46, 1537.47)) + b, () => {
      arrow(x - w * z, y - 492 * z * z, x - w * next, y - 492 * next * next, Y, 4, 1, 13)
      scatter(x - w * z, y - 492 * z * z, 9, Y)
      if (j === 2) scatter(x - w * next, y - 492 * next * next, 11, Y)
    })
  }
}
function question(t) {
  const z = E(t, 1550.96, 1552.46)
  const y = 419 - 224 * z
  const u = put('tt', 960, 135, 80, t, 1544.61, 1546.81, 1 - z)
  const g = drawBound(t, 447, 703, 1059, 469, 53, 1544.23, 1546.52, 1548.78, true)
  const n = E(t, 1549.14, 1552.2)
  if (t > 1552) {
    per(t, 1552.25, 1566.02, () => {
      put('dlabel', 596, 143, 68, t, 1552.29, 1553.84)
      arc(t, 702, 145, 1222, 145, 1553.09, 1.83, G)
      put('ms', 1305, 143, 74, t, 1554.16, 1555.83)
      arc(t, 1220, 188, 702, 188, 1556.17, 1.58, Y)
    })
  }
  per(t, 1566.02, 1619.46, () => {
    const z = E(t, 1578.2, 1582.64)
    const q = elbow(t, 960, 123, 62, 1566.1, 3.34)
    mark(q[4], t, 1573.43, 1583.17, R, 15)
    under(q[12], t, 1587.06, 1594.01, R)
    under(q[12], t, 1603.24, 1611.97, Y)
  })
}
// Same conditional draw and the same hand-drawn sample abscissae as L09.
// The highlighted sample solves for the spoken posterior. The two components
// have equal mixing weights in this unlabeled vignette.
const normal = (x, m, s) => exp(-0.5 * ((x - m) / s) ** 2) / s
const obs = pts.map(x => 960 + 1.37 * (x - 572))
function pict(t, ox, oy, s, a, b, count, showLabel = true) {
  scope(1, () => {
    c.translate(ox, oy)
    c.scale(s, s)
    line(-691, 0, mix(-691, 691, E(t, a, b)), 0, M, 4, E(t, a, b))
    for (let j of [0, 1]) {
      const color = j ? R : C,
        mu = j ? 302 : -310,
        sd = j ? 121 : 98
      bell(mu, 0, sd, (301 * 98) / sd, color, E(t, a + 0.17 + 0.47 * j, b + 1.25 + 0.46 * j))
      if (showLabel)
        scope(1, () => {
          c.translate(-960, -530)
          put(
            j ? 'm2' : 'm1',
            mu + 960,
            530 - (301 * 98) / sd - 70,
            72,
            t,
            b + 1.4 + 0.41 * j,
            b + 2.6 + 0.34 * j
          )
        })
    }
    for (let i = 0; i < count; i++) {
      const x = obs[i] - 960
      scatter(x, 0, 15 * E(t, b + 2.32 + i * 0.26, b + 2.79 + i * 0.27), W)
    }
  })
}
function latent(t) {
  const prep = E(t, 1636.18, 1640.64),
    back = E(t, 1699.52, 1705.82)
  const y = 157 + 269 * E(t, 1621.32, 1625.12) - 237 * prep,
    yy = 755 - 68 * back
  const p = scheduled(
    'px eq sumz pzt',
    960,
    y,
    95 - 15 * prep,
    t,
    [1619.28, 1624.92, 1626.28, 1628.75],
    [5.31, 1.13, 2.27, 4.07],
    1 - E(t, 1699.52, 1702.1)
  )
  under(p[2], t, 1632.32, 1636.19, P)
  if (t > 1636.74) {
    pict(t, 960, yy, 0.97, 1637.61, 1639.47, 10)
    const a = put('z', 960, 435, 83, t, 1644.03, 1644.79, 1 - E(t, 1648.15, 1649.13))
    per(t, 1648.86, 1659.23, () => {
      const k = eq('z in dn', 960, 359, 66, t, 1649.19, 1653.28)
      under(k[2], t, 1653.23, 1656.09, Y)
      for (let j = 0; j < 2; j++) {
        let m = 960 + (j ? 302 : -310) * 0.97
        let u = (j ? 121 : 98) * 0.97
        let y = yy - 131
        const r = E(t, 1655.13, 1656.64),
          col = j ? R : C
        line(m - u, y, m - u + 2 * u * r, y, col, 5, r)
        line(m - u, y - 8, m - u, y + 8, col, 4, r)
        line(m + u, y - 8, m + u, y + 8, col, 4, r)
      }
    })
    per(t, 1661.1, 1697.48, () => {
      const p = eq('zi to xi', 948, 377, 72, t, 1666.07, 1671.42)
      const r = E(t, 1673.22, 1677.91)
      if (r > 0) {
        const v = obs[4]
        line(v, yy, v, yy - 95 * r, M, 3.9, r)
        put('xi', v, yy - 140, 64, t, 1674.72, 1676.67)
        for (let j = 0; j < 2; j++) {
          arc(
            t,
            v + (j ? 55 : -55),
            yy - 141,
            960 + (j ? 292 : -298),
            yy - 141,
            1685.48 + 0.78 * j,
            1.72,
            j ? R : C,
            84 * (j ? 1 : -1)
          )
        }
      }
      under(p[0], t, 1692.48, 1696.27, P)
    })
    if (t > 1700.4) {
      const q = eq('zi to xi', 960, 146, 93, t, 1702.02, 1707.44)
      note('latent', q[0].x - 224, 146, 54, P, t, 1712.02, 1713.62)
      note('observed', q[2].x + 238, 146, 54, W, t, 1713.58, 1715.78)
      const fade = E(t, 1735.48, 1738.45)
      for (let i = 0; i < obs.length; i++) {
        const x = 960 + (obs[i] - 960) * 0.97
        put('dqa', x, yy + 88, 53, t, 1714.18 + i * 0.17, 1715.13 + i * 0.17, 1 - fade)
      }
      mark(q[0], t, 1723.11, 1727.95, P)
      per(t, 1738.64, 1745.95, () => {
        eq('qz eq dqa', 960, 790, 65, t, 1739.13, 1741.31)
      })
    }
  }
}
function resp(t, x, y, s) {
  const r = win(t, 1810.13, 1837.48, 1.88),
    mixw = mix(0.5, 0.6, r)
  let p = -310,
    q = 302
  const tag = (k, x, y, ...args) =>
    scope(1, () => {
      c.translate(-960, -530)
      put(k, x + 960, y + 530, ...args)
    })
  for (let j = 0; j < 37; j++) {
    let u = (p + q) / 2,
      f = normal(u, -310, 98),
      g = normal(u, 302, 121)
    if (f / (f + g) > mixw) p = u
    else q = u
  }
  scope(1, () => {
    c.translate(x, y)
    c.scale(s, s)
    line(-667, 0, 667, 0, M, 4)
    for (let j = 0; j < 2; j++) {
      const m = j ? 302 : -310,
        sd = j ? 121 : 98,
        h = (301 * 98) / sd,
        col = j ? R : C
      bell(m, 0, sd, h, col, E(t, 1801.25 + 0.51 * j, 1802.74 + 0.48 * j))
      tag(j ? 'm2' : 'm1', m, -h - 51, 69, t, 1806.3 + j * 0.62, 1807.4 + j * 0.71)
      per(t, 1808.17, 1811.67, () => {
        const d = E(t, 1808.64, 1809.79)
        line(m - sd, -h * 0.61, m - sd + 2 * sd * d, -h * 0.61, col, 4.5)
        tag(j ? 's2' : 's1', m, -h * 0.39, 58, t, 1808.87, 1810.03)
      })
    }
    scatter(p, 0, 16 * E(t, 1803.37, 1804.19), W)
    tag('xi', p, -78, 63, t, 1803.97, 1805.49)
    if (t > 1810.17) {
      const a = E(t, 1810.17, 1812.43)
      line(-330, 89, -330 + (660 * mixw - 4) * a, 89, C, 15, a)
      const b = E(t, 1812.21, 1814.37)
      line(-330 + 660 * mixw + 4, 89, mix(-330 + 660 * mixw + 4, 330, b), 89, R, 15, b)
      const shift = E(t, 1835.53, 1837.46)
      scope(1, () => {
        c.translate(-960, 0)
        if (!shift) return eq('left sixty comma forty right', 960, 165, 69, t, 1810.61, 1815.07)
        if (shift === 1) return eq('left fifty comma fifty2 right', 960, 165, 69, t, 1835.92, 1838.16)
        const prev = row('left sixty comma forty right', 960, 165, 69)
        const next = row('left fifty comma fifty2 right', 960, 165, 69)
        for (const j of [0, 2, 4]) move(prev[j], next[j], shift)
        for (const j of [1, 3]) {
          item(prev[j], 1, -1, 0, 1 - E(t, 1835.86, 1836.35))
          const step = (1838.16 - 1835.92) / 6.24
          item(next[j], t, 1835.92 + step * j, 1835.92 + step * (j + 2.24), E(t, 1836.35, 1836.56))
        }
      })
    }
  })
}
function em(t) {
  const side = E(t, 1769.22, 1774.12) - E(t, 1799.28, 1801.82) + E(t, 1854.71, 1857.54)
  const dy = E(t, 1799.33, 1802.08) - E(t, 1854.73, 1857.45)
  const focus = E(t, 1896.46, 1899.29)
  const head = E(t, 1914.07, 1916.84)
  const y = 241 + 257 * side - 122 * dy
  const size = 83 - 23 * side - 3 * dy
  const mY = y + 178 - 15 * side
  const leave = 1 - E(t, 1895.74, 1897.1)
  const stay = 1 - win(t, 1798.1, 1858.87, 1.34)
  put('ees', 306, y, size, t, 1743.14, 1744.14, leave)
  const e = pair(t, 1103 - 53 * dy, y, size, 1743.3, 2.84, leave, 1120)
  put('mms', 306, mY, size, t, 1765.82, 1766.82, leave * stay)
  const m = eq('tn eq arg low', 1103, mY, size, t, 1766.03, 1768.75, leave * stay, 1120)
  const c0 = 1 - E(t, 1767.15, 1770.01)
  mark({ ...e[4], h: e[4].h + 12 }, t, 1749.55, 1754.01, P)
  under(bounds(e, 6, 8), t, 1755.26, 1761.48, G)
  mark({ ...e[0], h: e[0].h + 39 }, t, 1761.05, 1765.49, C, 19)
  under(m[0], t, 1767.89, 1769.54, Y)
  under(bounds(e, 6, 8), t, 1780.24, 1787.81, R)
  under(e[4], t, 1796.04, 1800.67, R)
  mark({ ...e[4], h: e[4].h + 12 }, t, 1815.39, 1818.74, R)
  under(e[0], t, 1818.48, 1821.73, R)
  mark({ ...e[0], h: e[0].h + 39 }, t, 1844.01, 1850.81, C, 19)
  frame(bounds(e), t, 1869.79, 1876.68, R)
  frame(bounds(m), t, 1885.06, 1890.81, R)
  if (t < 1771)
    scope(c0, () => {
      const p = E(t, 1743.36, 1746.03)
      pict(t, 960, 687 + 94 * p, 0.97 - 0.28 * p, 1735.28, 1736.83, 10, false)
      for (let i = 0; i < obs.length; i++)
        put(
          'dqa',
          960 + (obs[i] - 960) * 0.69,
          840,
          49,
          t,
          1744.87 + i * 0.12,
          1745.69 + i * 0.12,
          1 - E(t, 1761.48, 1764.95)
        )
    })
  if (t > 1798.6 && t < 1858.48)
    scope(win(t, 1800.66, 1855.14, 1.55), () => {
      resp(t, 960, 678, 0.84)
    })
  if (t > 1771.87 && t < 1917.1) {
    scope((1 - win(t, 1798.14, 1859.08, 1.53)) * (1 - head), () => {
      const old = win(t, 1875.14, 1884.43, 1)
      scope(1 - old, () => {
        const g = drawBound(
          t,
          507 - 181 * focus,
          361 + 212 * focus,
          912 + 334 * focus,
          294 + 120 * focus,
          41 + 17 * focus,
          1773.42,
          1774.93,
          1776.68,
          true
        )
        if (t > 1906.69) arc(t, ...g.rightTail(), 1748, 65, 1906.69, 1.26, R)
        if (t > 1883.65) {
          const [x, y] = g.peak()
          loop(t, x, y, 23, 23, 1886.06, 1887.37, Y, 1 - E(t, 1890.04, 1891.17))
        }
      })
      if (old) {
        scope(old, () => {
          line(370, 271, 1550, 271, M, 4)
          for (let i = 0; i < obs.length; i++) {
            const p = E(
              t,
              i < 5 ? 1878.12 + i * 0.16 : 1879.96 + (i - 5) * 0.13,
              i < 5 ? 1878.97 + i * 0.17 : 1880.56 + (i - 5) * 0.13
            )
            scatter(obs[i], 271, 13, W)
            scatter(obs[i], 271, 13 * p, i < 5 ? C : R)
          }
          for (let j = 0; j < 2; j++) {
            const m = obs.slice(5 * j, 5 * j + 5).reduce((a, b) => a + b) / 5
            cross(t, m, 219, 21, j ? R : C, 1881.31, 1882.51)
            put(j ? 'm2' : 'm1', m, 135, 60, t, 1881.31, 1882.54, 1 - E(t, 1882.93, 1883.43))
          }
        })
      }
      eq('low eq sumi es left xi comma qi comma th right', 1087, 807, 49, t, 1776.48, 1779.73, leave)
    })
  }
  if (focus > 0) {
    scope(focus * (1 - head), () => {
      const a = eq('ln ge lt', 960, 763, 73, t, 1898.23, 1900.06, 1 - E(t, 1913.32, 1914.84))
      frame(bounds(a), t, 1899.46, 1911.87, R)
    })
    scope(E(t, 1914.71, 1916.49), () => {
      const y = 737 - 301 * E(t, 1916.68, 1918.48) - 276 * E(t, 1927.71, 1929.69)
      put('ees', 298, y, 89)
      pair(t, 1054, y, 89, -2, 1)
    })
  }
}
function jump(t) {
  const r = E(t, 1958.04, 1962.82)
  const a = E(t, 1929.26, 1931.13)
  const x = 235,
    y = 718,
    w = 1413,
    h = 514 - 103 * (1 - E(t, 1931.65, 1933.81))
  const g = plot(x, y, w, h)
  scope(a, () => {
    g.axes()
    // A small local dip can be crossed by a discrete update. Keep the
    // original lower bound and ensure the dip never breaches it.
    c.beginPath()
    for (let k = 0; k <= 420; k++) {
      const u = k / 420,
        [X, Y] = g.at(u),
        m = g.onLower(u)[1]
      const dy =
        r *
        min(0.069 * h, max(0, (m - Y) * 0.91), 1150 * h * (u - g.u0(1)) ** 2) *
        exp(-0.5 * ((u - 0.203) / 0.008) ** 2)
      c.lineTo(X, Y + dy)
    }
    stroke(G, 6)
    g.lower(0, 1, 0.34)
    const p = g.contact(0),
      q = g.peak(0),
      j = g.contact(1)
    line(p[0], y, ...p, M, 3.2)
    line(q[0], y, ...q, M, 3.2)
    scatter(...p, 12, Y)
    scatter(...q, 11, C)
    put('tt', p[0] - 14, y + 66, 59)
    put('tn', q[0] + 35, y + 66, 59)
    put('ll', x + 0.57 * w, y - h * 0.91, 63)
    put('low', x + 0.419 * w, y - h * 0.28, 60)
    arc(t, p[0] + 4, p[1] - 28, j[0], j[1] - 26, 1962.01, 1.82, Y, 130)
    if (t > 1965.58) {
      let progress = E(t, 1965.58, 1967.76)
      c.beginPath()
      for (let i = 0; i <= 200; i++) {
        let u = 0.135 + (0.31 * progress * i) / 200,
          [x, y] = g.onLower(u, 1)
        c.lineTo(
          x,
          y + min(0.069 * h, 1150 * h * (u - g.u0(1)) ** 2) * exp(-0.5 * ((u - 0.203) / 0.008) ** 2)
        )
      }
      stroke(R, 5.6, progress)
      scatter(...j, 12 * E(t, 1965.58, 1966.51), Y)
      put('lnt', x + 0.533 * w, y - h * 0.485, 53, t, 1966.72, 1968.67)
    }
    if (t > 1972.21) {
      const n = E(t, 1973.4, 1975.56)
      arrow(p[0], y - 64, mix(p[0] + 0.01, j[0], n), y - 64, Y, 4, n)
    }
  })
}
