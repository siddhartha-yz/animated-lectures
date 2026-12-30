'use strict'
const {
  c,
  W,
  Y,
  C,
  G,
  L,
  K,
  R,
  M,
  mix,
  E,
  win,
  pulse,
  scope,
  disk,
  line,
  stroke,
  arrow,
  label,
  init: load,
  put,
  row,
  render,
  eq,
  item,
  bounds,
  under,
  mark,
  enclose,
  trueY,
  fit,
  samples,
  fixedX: x,
  frame,
  axes,
  clip,
  graph,
  dots,
  guide,
  dot,
  measure,
  bell,
  risk,
  per
} = require('./bias.cjs')
const { PI, sin, cos, max, min } = Math
const observed = samples[1][5][1]
const terms = {
  fix: ['x\\in\\mathbb R^d', W],
  pair: ['(x,y)', W],
  loss: ['(h^S(x)-y)^2', W],
  fit: ['h^S:\\mathbb R^d\\to\\mathbb R', R],
  name: ['h', R],
  poly: ['\\theta_0+\\theta_1x+\\theta_2x^2', Y],
  contains: ['\\mathcal H', M],
  vec: ['x_1,x_2,\\ldots,x_d', W],
  inverse: ['(X^T X)^{-1}X^Ty', W],
  trial: ['h^S(x)=y\\,?', W]
}
async function init() {
  await load(terms)
}
function intro(t) {
  const x0 = 960
  const z = E(t, 1211.44, 1216.91)
  const p = frame(x0, 411, 820)
  axes(p)
  const j = 0
  dots(p, j)
  graph(p, trueY, Y)
  const a = E(t, 1207.8, 1210.64)
  graph(p, u => mix(fit(j, 5)(u), fit(j, 1)(u), a), R)
  if (z > 0) guide(p, x, z)
}
function drawModel(t) {
  const move = E(t, 1220.83, 1224.49)
  const X = 960 + 448 * move
  const Y0 = 421 - 85 * move - 208 * E(t, 1230.01, 1234.01)
  const p = frame(537, 401, 754)
  const start = E(t, 1216.63, 1218.82)
  const test = E(t, 1265.18, 1268.31)
  const a = E(t, 1247.05, 1250.78)
  const loss = E(t, 1280.16, 1283.29)
  const marker = E(t, 1297.82, 1300.63)
  const quadratic = E(t, 1293.47, 1296.48)
  const h = u => mix(fit(0, 1)(u), fit(0, 2)(u), quadratic)
  const f = put('fix', X, Y0, 100 - 37 * move, t, 1216.03, 1219.94)
  under(f, t, 1219.43, 1224.81)
  mark(f, t, 1297.72, 1302.73)
  axes(p, t, 1220.79, move)
  guide(p, x, move)
  dots(p, 0, t, 1233.61, 5.17)
  const s = put('data', X, 311 - 56 * test, 61, t, 1233.67, 1239.74)
  enclose(s, t, 1238.06, 1245.47, R, 27, 24, 45)
  graph(p, h, R, a)
  const d = win(t, 1246.1, 1258.61, 0.86)
  label('Linear regressor', X, 521, 52, R, d)
  line(X - 211, 533, X - 211 + 422 * E(t, 1254.94, 1257.21), 521, R, 5, win(t, 1254.94, 1258.61))
  const g = put('fit', X, 503 - 120 * test, 59, t, 1258.61, 1262.72)
  under(g, t, 1262.32, 1266.05)
  const b = E(t, 1266.01, 1270.47)
  const u = E(t, 1272.36, 1275.51)
  const e = E(t, 1274.87, 1278.94)
  const yy = 547 - 7 * loss
  const pair = put('pair', X, yy, 73, t, 1266.01, 1271.91, 1 - u)
  mark(pair, t, 1269.41, 1272.87)
  graph(p, trueY, Y, u)
  const obj = eq('y eq true plus eps', X, yy, 65, t, 1273.31, 1278.71)
  if (e > 0) measure(p, x, trueY(x), mix(trueY(x), observed, e), L, e)
  dot(p, x, observed, W, 12, b)
  dot(p, x, h(x), R, 12, loss)
  if (marker > 0)
    scope(marker * win(t, 1298.51, 1314.28, 0.84), () => {
      measure(p, x + 14, observed, h(x), R)
      line(p.X(x) + 13, p.V(observed), p.X(x + 14), p.V(observed), M, 2)
      line(p.X(x) + 13, p.V(h(x)), p.X(x + 14), p.V(h(x)), M, 2)
    })
  const at = put('loss', X, 706, 71, t, 1281.56, 1284.8)
  enclose(at, t, 1283.63, 1287.41, R, 24, 23, 49)
  enclose({ x: at.x - 123, y: 700, w: 72, h: 75 }, t, 1287.84, 1292.7, R, 5, 13, 24)
  enclose({ x: at.x - 38, y: 712, w: 86, h: 71 }, t, 1299.66, 1303.1, R, 5, 14, 33)
  enclose(at, t, 1306.71, 1313.51, R, 24, 23, 49)
  label('Statistical risk', X, 824, 45, W, win(t, 1284.68, 1288.03))
  mark(obj[4], t, 1314.87, 1321.84, R, 10)
}
function twoSources(t) {
  const spread = E(t, 1325.76, 1329.04)
  const whole = E(t, 1352.13, 1356.27)
  const z = E(t, 1364.41, 1367.4)
  const a = eq('y eq true plus eps', 960, 393 - 252 * spread, 86 - 17 * spread)
  mark(a[4], t, 1318.71, 1323.54, R, 10)
  mark(a[4], t, 1336.74, 1342.75, R, 10)
  const draw = win(t, 1365.75, 1379.91)
  for (let j = 0; j < 2; j++) {
    const col = j ? L : C,
      x0 = j ? 1404 : 512
    const p = frame(x0, 470 - 24 * whole, 543, 0.58)
    scope(E(spread, 0.55, 1), () => {
      axes(p)
      graph(p, trueY, Y)
      if (j) {
        guide(p, x)
        measure(p, x, trueY(x), observed, L)
        dot(p, x, observed, W, 12)
        put('eps', x0, 745, 70)
        mark({ x: x0, y: 745, w: 60, h: 61 }, t, 1378.39, 1385.06)
      } else {
        const u = E(t, 1365.51, 1367.41)
        const v = E(t, 1367.57, 1369.41)
        const weights = [1 - u, u - v, v]
        for (let k = 0; k < 3; k++) {
          dots(p, k, 1, -3, 2, weights[k])
          graph(p, fit(k, 1), R, 1, weights[k], 4)
        }
        if ((u > 0 && u < 1) || (v > 0 && v < 1)) {
          const { book } = require('../../core/stage.cjs'),
            { drawWrite } = require('../../core/write.cjs')
          const j = v > 0 ? 2 : 1,
            p = v || u
          const before = book.get('bv6_S' + j),
            after = book.get('bv6_S' + (j + 1))
          const draw = (b, shapes, r) => drawWrite(c, { ...b, shapes }, x0, 745, 59, 1, r)
          draw(
            before,
            before.shapes.filter((_, k) => k !== 2),
            1
          )
          if (p < 0.5) draw(before, [before.shapes[2]], 1 - E(p, 0.2, 0.5))
          else draw(after, [after.shapes[2]], E(p, 0.5, 0.8))
        } else put('S' + (1 + u + v), x0, 745, 59)
        mark({ x: x0, y: 745, w: 100, h: 66 }, t, 1371.14, 1378.46)
      }
      label(j ? 'Test' : 'Train', x0, 234, 48, col)
    })
  }
}
function expected(t) {
  const side = E(t, 1394.35, 1398.73)
  const p = frame(511, 457, 726)
  const X = 960 + 399 * side
  const a = eq('y eq true plus eps', X, 379 - 152 * side, 84 - 19 * side)
  const b = put('noise', X, 564 - 172 * side, 70 - 11 * side, t, 1389.04, 1392.61)
  enclose(a[2], t, 1392.49, 1397.48, R, 8, 22, 37)
  mark(a[4], t, 1418.91, 1425.88, R, 10)
  scope(side, () => {
    axes(p)
    guide(p, x)
    graph(p, trueY, Y)
    dots(p, 0, t, 1403, 1407.4 - 1403)
    graph(p, fit(0, 1), R, E(t, 1407.78, 1411.74))
    measure(p, x, trueY(x), observed, L, E(t, 1419.46, 1421.96))
    dot(p, x, observed, W, 12, E(t, 1419.67, 1422.05))
    dot(p, x, fit(0, 1)(x), R, 13, E(t, 1409.47, 1412.11))
  })
  const q = put('poly', X, 632, 57, t, 1397.26, 1403.61, 1 - E(t, 1407.61, 1408.57))
  put('pred', X, 640, 84, t, 1408.57, 1411.18, 1 - E(t, 1413, 1414.94))
  const f = eq(risk, X, 645, 64, t, 1414.04, 1418.47, 1, 777)
  enclose({ ...bounds(f), y: 645 }, t, 1416.91, 1432.38, R, 26, 44, 62)
  enclose(f[0], t, 1418.9, 1428.17, R, 3.4, 16, 15)
  enclose(f[4], t, 1425.64, 1431.94, R, 3.4, 17, 24)
  put('trial', X, 791, 55, t, 1448.51, 1452.61, 1 - E(t, 1455.22, 1457.65))
  under(f[4], t, 1459.1, 1467.14)
}
function functions(t) {
  const m = win(t, 1501.29, 1516.35, 2.22)
  const X = 1173 - 212 * m
  const degree = win(t, 1537.77, 1548.91, 1.27)
  const p = frame(716, 441, 793)
  const targetX = mix(1524, 1104, m)
  const tx = p.X(0) + (targetX - 716)
  const truth = x => trueY(x)
  const line0 = fit(0, 1)
  const fade = E(t, 1498.89, 1501.35)
  scope(1 - degree, () => {
    // The boundary moves behind the symbol as the hypothesis
    // enters and leaves the set. Keep the actual graph continuous.
    c.save()
    if (m > 0 && m < 1) {
      const y = 302 - 44 * m
      c.beginPath()
      c.rect(-4, -4, 1928, 1088)
      c.moveTo(targetX + 56, y)
      c.ellipse(targetX, y, 56, 50, 0, 0, -2 * PI, true)
      c.clip()
    }
    c.beginPath()
    c.ellipse(717, 451, 477 + 149 * m, 304, -0.08, 0, 2 * PI)
    stroke(M, 3.6)
    c.restore()
    put('contains', 300, 139, 71, t, 1476.2, 1478.38)
    const frames = [
      [496, 366, 258],
      [776, 613, 267],
      [773, 304, 255]
    ]
    for (let j = 0; j < 3; j++) {
      const [a, b, w] = frames[j]
      const p = frame(a, b, w, 0.52)
      graph(p, fit(j, 1), R, 1, 1, 4.3)
    }
    put('h', 508, 568, 60)
    const q = frame(targetX, 504 - 37 * m, 304, 0.69)
    graph(q, truth, Y)
    put('star', targetX, 302 - 44 * m, 80)
    mark({ x: targetX, y: 304 - 44 * m, w: 104, h: 82 }, t, 1497.01, 1502.19)
    mark({ x: targetX, y: 304 - 44 * m, w: 104, h: 82 }, t, 1552.57, 1559.37)
  })
  scope(degree, () => {
    const v = put('vec', 488, 430, 75, t, 1538.31, 1540.44)
    const q = put('star', 1040, 430, 81)
    arrow(805, 430, 942, 430, Y, 4)
    arrow(1144, 430, 1360, 430, Y, 4)
    put('y', 1463, 430, 78)
    mark({ x: 376, y: 430, w: 190, h: 84 }, t, 1542.12, 1546.51)
  })
}
function independence(t) {
  const independent = E(t, 1566.41, 1569.38)
  const x0 = 553,
    x1 = 1372
  const d = E(t, 1577.71, 1582.63)
  const h = E(t, 1599.27, 1602.14)
  const learn = E(t, 1616.49, 1619.25)
  const net = win(t, 1608.97, 1616.61, 1.17)
  const average = win(t, 1617.04, 1624.27, 0.86)
  const end = E(t, 1623.61, 1626.37)
  const noise = E(t, 1624.08, 1627.88)
  const main = eq('S', x0, 157, 85, t, 1565.7, 1567.63)
  const eps = put('eps', x1, 157, 90, t, 1568.42, 1571.32)
  put('I', 960, 155, 68, t, 1572.46, 1575.51, 1 - d)
  mark(main[0], t, 1583.71, 1589.44)
  scope(1 - h, () => {
    const p = frame(x0, 428, 586, 0.58)
    axes(p)
    graph(p, trueY, Y)
    const z = E(t, 1592.15, 1594.83)
    for (let j = 0; j < 2; j++) {
      const v = j ? z : 1 - z
      dots(p, j, 1, -3, 2, v)
      graph(p, fit(j, 2), R, E(t, 1578.5, 1581.16), v, 4)
    }
  })
  put('pred', x0, 746, 76, t, 1577.14, 1581.67, 1 - learn)
  mark({ x: x0, y: 744, w: 241, h: 78 }, t, 1583.93, 1589.31)
  const inv = put('inverse', x0, 424, 63, t, 1600.36, 1604.48, 1 - E(t, 1607.16, 1609.25))
  label('Fixed design', x0, 558, 48, W, win(t, 1605.41, 1609.03))
  scope(net, () => {
    const layers = [
      [3, 268],
      [5, 458],
      [4, 644],
      [1, 826]
    ]
    const nodes = layers.map(([n, x]) =>
      Array.from({ length: n }, (_, i) => [x, 425 + 83 * (i - (n - 1) * 0.5)])
    )
    for (let j = 0; j < 3; j++)
      for (let p of nodes[j]) for (let q of nodes[j + 1]) line(...p, ...q, M, 2.3, 0.77)
    for (const [j, layer] of nodes.entries())
      for (let p of layer) {
        disk(...p, 19, K)
        disk(...p, 15, [C, G, Y, R][j])
      }
  })
  const avg = eq('Es pred end', x0, 423, 79, t, 1617.61, 1621.01)
  enclose(bounds(avg), t, 1619.15, 1623.91, R, 20, 27, 39)
  bell(x1, 541, 587, 238)
  put('noise', x1, 710, 63, t, 1575.44, 1579.74)
  mark(eps, t, 1624.07, 1631.64)
  put('zeroE', x1, 826, 54, t, 1631.17, 1634.91)
}
function draw(t) {
  per(t, 1203, 1217.31, intro)
  per(t, 1216.58, 1319.33, drawModel)
  per(t, 1318.56, 1389.36, twoSources)
  per(t, 1388.65, 1477.38, expected)
  per(t, 1476.67, 1565.91, functions)
  per(t, 1565.14, 1637.48, independence)
}
module.exports = { init, draw }
