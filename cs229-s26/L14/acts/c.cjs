'use strict'
const {
  c,
  K,
  C,
  G,
  O,
  Y,
  W,
  L,
  P,
  M,
  R,
  B,
  scope,
  at,
  view,
  put,
  eq,
  row,
  item,
  move,
  render,
  trace,
  line,
  dot,
  ray,
  dash,
  lerp,
  E,
  mix,
  circ,
  stroke,
  loop,
  bezier,
  book,
  network,
  frame,
  bounds,
  note,
  textFont,
  box,
  under,
  per
} = require('./seq.cjs')
const { init, I, general, compact, bar, schedule } = require('./model.cjs')
const { PI, sin, cos, min, max, abs, exp } = Math
function pipeline(t, alt = 0) {
  const { u, draw, hl, span, txt } = view(t)
  const k = E(t, 1041.24, 1045.11)
  const s = alt ? 0.81 : 1
  const dx = mix(0, 960 - 682 * s, k),
    dy = alt ? 183 : 0
  const A = (1 - E(t, 1041.27, 1044.14)) * (1 - E(t, 1018.79, 1021.77) + E(t, 1032.14, 1033.48))
  const { pos, y, ey } = I.tokenRows(t, s, dx, dy, false)
  if (A > 0)
    scope(A, () => {
      I.eMatrix(t, 1450, 565, 0.84)
      I.embMap(t, 1515, 175, 57)
    })
  if (!alt) {
    I.group(t, 672 + 284 * k, 177 - 89 * E(t, 1041.3, 1045.7), 68 - 10 * k)
    per(
      t,
      1018.79,
      1032.44,
      () => {
        put('vocabulary', 1508, 239, 65, t, 1018.87, 1020.48)
        const p = E(t, 1023.5, 1027.46)
        I.square(t, 1511, 485, 417, 407, 1019.98, 1022.08)
        for (let i = 0; i < 10; i++) {
          const old = E(t, 1020.82 + 0.19 * i, 1021.82 + 0.19 * i)
          const yy = 316 + i * 37.5
          const a = E(p, (9 - i) * 0.21, 0.58 + (9 - i) * 0.21)
          trace([1351, yy], [1671, yy], old, C, 6)
          if (i >= 7) trace([1351, yy], [1671, yy], a, Y, 7.7)
        }
        txt('special tokens', 1511, 781, 50, Y, 361, 362.21)
      },
      2.4
    )
    span(363, 367, () => {
      loop(t, pos[0], 720, 71, 64, 1034.14, 1035.9, Y)
    })
  }
  const cx = dx + 682 * s
  I.trans(t, cx, dy + 380 * s, 1100 * s, 118 * s, 1043.81, 1052.38)
  for (let j of [0, 1, 4]) {
    const [a, b] = [[1060.95, 1063.97], [1064.12, 1066.34], null, null, [1068.27, 1071.49]][j]
    const yy = dy + 210 * s
    ray(
      [pos[j], dy + 321 * s],
      [pos[j], dy + 262 * s],
      E(t, a, a + 1.22),
      L,
      4.6 * s,
      15 * s,
      alt ? 1 : 1 - E(t, 1090.2, 1091.47)
    )
    const ent = put(
      ['u1', 'u2', 0, 0, 'uT1'][j],
      pos[j],
      yy,
      68 * s,
      t,
      a + 0.71,
      b,
      alt ? 1 : j === 0 ? Number(t < 1089.66) : 1 - E(t, 1090.08, 1091.53)
    )
    if (!alt) {
      let g = E(t, 1071.54 + 0.41 * j, 1072.78 + 0.41 * j)
      trace(
        [pos[j] - ent.w / 2, yy - 54],
        [pos[j] + ent.w / 2, yy - 54],
        g,
        L,
        4.2,
        1 - E(t, 1076.75, 1078.59)
      )
    }
  }
  if (alt) {
    const x = pos[1],
      xT = pos[4]
    const q = eq('eq f left xzero1 right', x + 181, dy + 210 * s, 49, t, 1192.85, 1198.74)
    const z = eq('eq f left xzeroT right', xT + 247, dy + 210 * s, 49, t, 1201.44, 1206.19)
    for (let [j, j0] of [1, 4].entries()) {
      const y0 = dy + 771 * s
      trace(
        [pos[0] - 34, y0],
        [pos[j0] + 36, y0],
        E(t, j ? 1200.65 : 1195.3, j ? 1204.39 : 1198.88),
        Y,
        4.5,
        j ? 1 : 1 - E(t, 1199.87, 1200.63)
      )
    }
  }
}
function derivation(t) {
  const { u, hl, box, span } = view(t)
  const v = E(t, 1129.73, 1134.68),
    shift = E(t, 1148.11, 1154.71)
  const adjust = E(t, 1156.26, 1160.51)
  const th = E(t, 1206.35, 1209.24)
  const index = E(t, 1371.65, 1376.91)
  const s = mix(72, 60, shift)
  const y = mix(293, 161, v) - 45 * th
  const x = mix(965, 560, v)
  const a = row('u1 eq f left begin right in rv', x, y, s)
  if (t >= 1089.66 && t < 1093.21) {
    const d = E(t, 1089.66, 1093.21)
    move({ k: 'u1', x: 496, y: 210, s: 68 }, a[0], d)
  }
  schedule(a, t, [
    [0, 1, 1093.2099, 1093.21],
    [1, 3, 1093.14, 1095.09],
    [3, 6, 1095.1, 1097.51],
    [6, 8, 1126.74, 1129.96]
  ])
  const first = row(
    'gen left xs right eq soft left f left begin right right',
    956,
    mix(513, 313, v) - 57 * th,
    s
  )
  scope(1 - E(t, 1188.58, 1189.81) + E(t, 1208.16, 1209.49), () =>
    schedule(first, t, [
      [0, 4, 1098.33, 1100.73],
      [4, 5, 1100.75, 1101.72],
      [5, 6, 1105.88, 1113.09],
      [6, 9, 1113.16, 1115.88],
      [9, 12, 1115.9, 1118.23]
    ])
  )
  const sec = row(
    'gen left x2 part xs right eq soft left u2 right eq soft left f left xzero1 right right',
    960,
    511 - 85 * th,
    60
  )
  scope(1 - E(t, 1189.43, 1190.93) + E(t, 1208.42, 1210.28), () =>
    schedule(sec, t, [
      [0, 3, 1158.42, 1160.08],
      [3, 6, 1160.09, 1161.79],
      [6, 9, 1161.83, 1165.47],
      [9, 11, 1166.86, 1168.47],
      [11, 14, 1174.82, 1179.53],
      [14, 16, 1179.57, 1182.29],
      [16, 19, 1183.18, 1189.54]
    ])
  )
  const desc = row('prob in simplex', 1441, y, 55)
  schedule(desc, t, [
    [0, 1, 1134.61, 1139.41],
    [1, 3, 1139.67, 1142.63]
  ])
  per(t, 1118.22, 1129.67, () => {
    const b = first[9]
    under(b, t, 1121.5, 1126.71, C)
    under(bounds(a, 2, 5), t, 1123.39, 1127.61, Y)
    under(a[0], t, 1125, 1129.76, L)
  })
  per(t, 1130, 1154.62, () => {
    const k = E(t, 1131.32, 1133.61)
    const p = E(t, 1142.64, 1145.38)
    const pts = bar(t, mix(956, 619, p), 732, 708, 143 + 43 * v, k, 1130.03, 1132.38)
    put('norm', 1395, 557, 63, t, 1143.45, 1146.87)
    put('nonneg', 1395, 714, 63, t, 1146.94, 1149.07)
    under(bounds(first, 0, 3), t, 1149.22, 1152.9, P)
  })
  // Class questions. The board is held while the microphone changes.
  per(t, 1247.37, 1268.65, () => {
    under(a[0], t, 1247.42, 1268.55, L)
    under(sec[9], t, 1248.81, 1258.02, L)
    under(bounds(a, 2, 5), t, 1264.51, 1268.93, Y)
  })
  per(t, 1273.22, 1285.58, () => {
    under(sec[9], t, 1273.88, 1285.53, L)
  })
  per(t, 1292.57, 1319.96, () => {
    const p = E(t, 1293.17, 1295.62),
      q = E(t, 1295.43, 1297.93)
    const r = E(t, 1300.46, 1304.26) - E(t, 1309.5, 1311.35) + E(t, 1316.28, 1318.42)
    const x = sec[9].x,
      y = sec[9].y + 65
    const z = bounds(sec, 14, 17)
    trace([x - sec[9].w / 2, y], [x + sec[9].w / 2, y], q, L, 4.1)
    trace([z.x - z.w / 2, y], [z.x + z.w / 2, y], p, Y, 4.1)
    bezier(x + 32, y + 9, z.x - 55, y + 9, r, G, -74)
  })
  per(t, 1325.57, 1366.23, () => {
    under(bounds(first, 0, 3), t, 1326.82, 1334.26, P)
    under(bounds(first, 5, 11), t, 1333.2, 1340.35, G)
    under(first[2], t, 1340.13, 1349.74, C)
    under(a[0], t, 1353.37, 1359.04, L)
    under(bounds(first, 0, 3), t, 1359.41, 1365.69, P)
  })
}
function mainLine(t) {
  const { u } = view(t)
  const rise = E(t, 1370.25, 1374.22)
  const y = mix(672, 132, rise)
  const g = general(t, y, 60)
  const k = E(t, 1376.61, 1379.32)
  const s = bounds(g, 14, 17)
  const q = 1 - E(t, 1459.72, 1462.18)
  trace([s.x - s.w / 2, y + 62], [s.x + s.w / 2, y + 62], k, Y, 4.1, q)
  put('rv', s.x, 267, 57, t, 1379.58, 1382.21, q)
  per(t, 1223.07, 1227.91, () => {
    under(g[9], t, 1223.41, 1227.79, L)
  })
  under(g[9], t, 1477.38, 1486.92, L)
  under(g[16], t, 1479.27, 1488.33, C)
  under(g[14], t, 1495.15, 1501.4, Y)
  return g
}
function indexed(t) {
  const { u, hl } = view(t)
  const a = E(t, 1393.21, 1397.08)
  const p = E(t, 1384.21, 1386.96)
  const b = E(t, 1410.4, 1413.73)
  const px = mix(695, 443, a),
    py = mix(658, 382, a)
  const width = mix(768, 547, a)
  const h = mix(263, 147, a)
  const pts = bar(t, px, py, width, h, p, 1379.42, 1382)
  const ix = E(t, 1425.57, 1429.73)
  const sz = E(t, 1438.43, 1440.68)
  const y0 = 532
  const fade = 1 - E(t, 1393.97, 1396.88)
  put('nonneg', 1375, 503, 64, t, 1388.14, 1391.55, fade)
  put('norm', 1375, 680, 64, t, 1391.63, 1393.28, fade)
  for (let i = 0; i < 2; i++) {
    const d = i ? 2 : 1,
      y = y0 + i * 168
    const parts = row(
      'gen left c' + d + ' part pre right eq soft left f left xzeroPre right idx' + d,
      960,
      y,
      62
    )
    if (!i)
      schedule(parts, t, [
        [0, 2, 1395.03, 1397.93],
        [2, 3, 1397.93, 1399.51],
        [3, 6, 1399.51, 1403.73],
        [6, 7, 1407.94, 1409.77],
        [7, 9, 1412.98, 1416.09],
        [9, 12, 1416.13, 1419.83],
        [12, 14, 1419.83, 1421.83]
      ])
    else
      schedule(parts, t, [
        [7, 9, 1425.98, 1429.84],
        [9, 10, 1429.92, 1431.78],
        [10, 14, 1433.33, 1437.72],
        [6, 7, 1438.28, 1439.02],
        [0, 3, 1439.18, 1443.47],
        [3, 6, 1443.5, 1449.19]
      ])
    const ent = parts[13]
    const k = i ? E(t, 1437.68, 1438.67) : E(t, 1410.36, 1412.87)
    const q = i ? k : b
    const [x1, y1] = pts[i]
    trace([x1, py], [x1, y1], k, Y, (width / 16) * 0.48)
    put('entry' + d, x1, py + 34, 36, t, i ? 1437.93 : 1410.34, i ? 1438.67 : 1411.58)
    under(ent, t, i ? 1437.89 : 1421.4, i ? 1450.19 : 1425.67, Y)
    under(parts[2], t, i ? 1443.39 : 1403.25, i ? 1449.14 : 1408.44, C)
  }
  put('vdots', 960, 811, 51, t, 1449.15, 1451.45)
}
function causality(t) {
  const { u, draw, txt } = view(t)
  const before = ['begin', 'xs', 'x2', 'dots', 'xprev', 'xt', 'dots', 'xT']
  const fade = 1 - E(t, 1507.63, 1512.72)
  for (let [i, k] of before.entries()) {
    const x = 266 + 196 * i
    const past = i < 5
    const q = E(t, 1469.09 + i * 0.438, 1470.73 + i * 0.438)
    const r = E(t, 1483.12, 1486.92)
    const alpha = past ? 1 : 1 - r * 0.5
    const p = put(k, x, 713, 62, t, 1461.8 + 0.46 * i, 1463.36 + 0.46 * i, alpha)
    if (past) {
      ray([x, 656], [x, 562], q, G, 4.4, 14)
      trace([x - 38, 771], [x + 38, 771], E(t, 1479 + i * 0.61, 1480.42 + i * 0.61), C, 4.5)
    } else {
      trace([x - 39, 643], [x + 39, 643], r, R, 5)
      trace([x - 12, 669], [x + 12, 619], r, R, 4.2)
    }
  }
  I.trans(t, 658, 474, 1005, 123, 1467.8, 1473.33)
  ray([658, 411], [658, 344], E(t, 1473.67, 1475.6), L, 4.6, 13)
  put('ut', 658, 285, 73, t, 1475.57, 1478.87)
}
function lookup(t) {
  const { u } = view(t)
  const k = E(t, 1519.7, 1522.06) - E(t, 1524.07, 1525.71)
  const q = E(t, 1524.06, 1525.7) - E(t, 1529.74, 1533.29)
  const r = E(t, 1535.3, 1538.53) - E(t, 1544.08, 1547.22)
  const x = 732,
    y = 522
  I.square(t, x, y, 458, 449, 1513.12, 1515.85)
  const entries = ['ev1', 'ev2', 'vdots', 'vec10', 'vdots', 'evV']
  const gap = 74
  for (let [j, name] of entries.entries()) {
    const Y0 = y + gap * (j - 2.5)
    const h = !j ? k : j === 3 ? q : 0
    const mark = j === 0 ? 'vec1' : j === 3 ? 'vec10' : name
    if (j === 3) name = 'ev10'
    const active = j !== 2 && j !== 4
    put(j === 3 ? 'vec10' : name, x, Y0, active ? 54 : 39, t, 1513.2 + j * 0.29, 1514.51 + 0.44 * j)
    for (let d of [-1, 1])
      if (active)
        trace(
          [x + d * 74, Y0],
          [x + d * 181, Y0],
          E(t, 1514.09 + j * 0.33, 1515.26 + 0.41 * j),
          h > 0.53 ? Y : G,
          3.3
        )
    if (h > 0) {
      const v = E(h, 0, 1)
      const x0 = 260
      put(j ? 'ten' : 'one', x0, Y0, 60, t, -2, -1, v)
      ray([x0 + 61, Y0], [x - 255, Y0], v, Y, 4.2, 14)
      put(mark, 1322, Y0, 68, t, -2, -1, v)
      ray([x + 255, Y0], [1238, Y0], v, Y, 4.2, 14)
    }
  }
  const parts = eq('xt to emb', 1336, 757, 70, t, 1514.46, 1518.18)
  under(parts[0], t, 1529.14, 1532.07, C)
  under(parts[2], t, 1532.49, 1536.56, G)
  const g = E(t, 1535.31, 1538.35)
  I.trans(t, 1358, 396, 624, 120, 1535.71, 1539.23)
  ray([parts[2].x, 707], [parts[2].x, 490], g, G, 4.4, 15)
}
function draw(t) {
  if (t < 1093.28) scope(1 - E(t, 1090.72, 1093.27), () => pipeline(t))
  if (t >= 1089.65 && t < 1373.84) scope(1 - E(t, 1368.31, 1371.08), () => derivation(t))
  if (t >= 1189.02 && t < 1208.94) per(t, 1190.55, 1208.61, () => pipeline(t, 1), 1.93)
  if (t >= 1208) mainLine(t)
  if (t >= 1375.47 && t < 1464.5) scope(1 - E(t, 1460.19, 1461.97), () => indexed(t))
  if (t >= 1461.8 && t < 1513.93) scope(1 - E(t, 1509.52, 1513.91), () => causality(t))
  if (t >= 1513.07) scope(1 - E(t, 1551.37, 1554.43), () => lookup(t))
}
module.exports = { init, draw }
