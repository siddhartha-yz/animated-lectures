'use strict'
const {
  linkColor,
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
  sequence,
  follow,
  box,
  loop,
  curve,
  tip,
  model,
  fan,
  data,
  pre,
  task,
  cols,
  keys,
  links,
  grid,
  strip,
  mat,
  delims,
  duo,
  quad,
  band,
  groups,
  linksG,
  example,
  orientation,
  cache,
  flow
} = require('./groups.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math

const { init: prior, intuition, output, mapping } = require('./c.cjs')
async function init(extra = {}) {
  const m = {}
  for (let j = 0; j < 4; j++)
    for (let s of ['Q', 'K', 'V'])
      m[s + 'n' + j] = [s + '_{' + (j + 1) + '}', s === 'Q' ? C : s === 'K' ? Y : G, 0.083]
  await prior({
    ...m,
    xtd: ['x_t', W, 0.11],
    xid: ['x_i', W, 0.11],
    qt: ['q_t', C, 0.11],
    ki: ['k_i', Y, 0.11],
    ht: [T`h_t^{\rm in}`, L],
    hi: [T`h_i^{\rm in}`, L],
    ...extra
  })
}
// One query survives each step. The same K and V columns stay in place.
function generate(t) {
  const r = E(t, 1101.75, 1108.19) - E(t, 1113.38, 1114.77) + E(t, 1123.96, 1128.37)
  const u = E(t, 1133.97, 1138.76)
  const x = 960 - u * 337,
    y = 178
  const s = 1.37 - u * 0.22
  const z = E(t, 1149.64, 1154.46)
  const all = win(t, 1155.68, 1162.15, 1.64)
  for (let j = 0; j < 3; j++) {
    const v = y + [0, 242, 431][j] * s + (j === 1 ? 15 * win(t, 1122.06, 1129.09, 1.13) : 0)
    strip(j, x, v, s, '', i => (j === 0 && i < 3 ? 1 - r : 1))
    if (!j) under({ x: x + 251 * s, y: v, w: 105, h: 81 }, t, 1108.31, 1112.93, C)
    under(
      { x: x + (j ? 0 : 251 * s), y: v, w: j ? 705 : 100, h: 72 },
      t,
      1141.36 + j * 1.1,
      1145.62 + j * 0.35,
      [C, Y, G][j]
    )
  }
  links(x, y, s, (i, k) => (i === 3 ? 1 : 1 - r))
  const d = win(t, 1123.22, 1127.71, 1.09)
  if (d) scope(d, () => quad(x - s * 98, y + 82 * s, 531 * s, 252 * s, d, P))
  const a = win(t, 1113.07, 1119.38, 0.83)
  note('Prefill', 684, 82, 54, W, t, 1113.27, 1114.36, a)
  note('Training', 1266, 82, 54, W, t, 1114.77, 1115.87, a)
  const m = win(t, 1119.39, 1125.17, 0.82)
  note('Generation', 969, 80, 50, W, t, 1119.56, 1120.75, m)
  if (u)
    scope(E(u, 0.58, 1), () => {
      const X = 1405
      for (let j = 0; j < 3; j++) {
        const v = y + [0, 242, 431][j] * s,
          r = j ? max(z, all) : all
        put(['Q', 'KY', 'V'][j], X - 227, v, 58)
        for (let i = 0; i < 4; i++) {
          const p = E(t, 1136.23 + j * 0.78 + i * 0.17, 1137.83 + j * 0.82 + i * 0.17)
          const h = 27 * p * (1 - r * (i >= 2 ? 1 : 0))
          if (!h) continue
          for (let k = 0; k < (j ? 13 : 1); k++)
            box(X - 125 + k * 30, v + (i - 1.5) * 35 + 35 * r - h / 2, 25, h, [C, Y, G][j], p)
        }
      }
    })
}
function formula(t) {
  const q = E(t, 1182.1, 1186.83)
  const f = output(t, 960, 438 + 220 * q + 227 * (1 - E(t, 1169.83, 1172.9)), 1)
  under(f[0], t, 1171.92, 1174.87, B)
  under(bounds(f, 4, 5), t, 1178.2, 1181.8, P)
  under(f[4], t, 1188.44, 1190.28, C)
  under(f[5], t, 1190.04, 1196.85, Y)
  under(f[5], t, 1203.93, 1208.38, Y)
  under(bounds(f, 4, 5), t, 1208.55, 1213.29, P)
  under(f[7], t, 1213.45, 1216.43, R)
  under(f[2], t, 1216.41, 1218.19, P)
  under(f[9], t, 1218.14, 1219.93, G)
  if (q)
    scope(q * (1 - E(t, 1219.51, 1221.78)), () => {
      band(0, '1', 496, 123, t, 1183.19, 1184.95)
      band(0, '2', 1424, 123, t, 1184.09, 1185.75)
      band(1, '1', 960, 395, t, 1184.75, 1186.77)
      for (let i = 0; i < 2; i++) {
        const x = 496 + i * 928
        follow(t, [x, 189], [871 + i * 178, 329], 1185.75 + 0.28 * i, 1187.33 + 0.49 * i)
        loop(
          t,
          x,
          123,
          232,
          79,
          1197.91 + 1.83 * i,
          1199.42 + 1.38 * i,
          C,
          win(t, 1197.91 + 1.83 * i, 1204.17, 1)
        )
      }
      loop(t, 960, 395, 241, 85, 1201.25, 1202.94, Y, win(t, 1201.2, 1204.83, 0.98))
    })
}
const baseX = [358, 740, 1180, 1562]
function head(t, x, y, j, key, s = 1) {
  const col = key ? Y : C
  const u = key ? 'Kn' : 'Qn'
  put(u + j, x, y, 82 * s)
}
function ratio(t) {
  const same = win(t, 1240.87, 1265.43, 3.62)
  const one = E(t, 1281.52, 1285.37) * (1 - E(t, 1349.36, 1356.73))
  const norm = E(t, 1258.36, 1262.43)
  const yr = 264 + 14 * same - 145 * norm - 85 * (1 - norm) * (1 - E(t, 1226.56, 1232.3))
  const ky = yr + 297
  const leftX = mix(545, 960, one)
  const sc = E(t, 1222.1, 1228.25)
  const n = 1 - E(t, 1366.28, 1369.33)

  for (let j = 0; j < 4; j++) {
    const x = baseX[j]
    const r = floor(j / 2),
      base = r ? 1920 - leftX : leftX
    const both = mix(base, baseX[r * 2], E(same, 0, 0.59))
    const end = j % 2 ? x : both
    const target = j % 2 ? mix(both, x, E(same, 0.63, 0.94)) : end
    const s = 1 - 0.22 * norm

    const att = win(t, 1232.17 + j * 0.38, 1238.63, 0.96)
    head(t, x, yr, j, false, s)
    under({ x, y: yr, w: 82, h: 81 }, t, 1233.2 + 0.22 * j, 1238.16, C)
    const g = E(sc, 0.15 * j, 0.49 + 0.15 * j)
    bezier(
      x,
      yr + 72,
      target + (1 - same) * (j % 2 ? 19 : -19) + one * (r ? 43 : -43),
      ky - 69,
      g,
      linkColor(att),
      0,
      0.86
    )
    const baseK = h => eq('Kn' + h + ' comma Vn' + h, end, ky, 71 * s)

    const A = j % 2 ? E(same, 0.49, 0.82) : r ? 1 - E(one, 0.24, 0.74) : 1
    if (A)
      scope(A, () => {
        if (j === 2) {
          if (same < 0.49) baseK(1)
          else baseK(2)
        } else baseK(j)
        under({ x: end, y: ky, w: 158, h: 66 }, t, 1229.37, 1232.54, Y)
        under({ x: end, y: ky, w: 158, h: 66 }, t, 1245.18 + j * 0.21, 1249.75, Y)
      })
  }
  if (norm)
    scope(norm * n, () => {
      const h = E(t, 1286.97, 1291.97) * (1 - E(t, 1314.93, 1320.23))
      const x = 960 - 417 * E(t, 1326.43, 1330.04) + 417 * E(t, 1352.82, 1357.86)
      const y = 664 + 79 * h
      const factors = row('nh eq tau ng', x, y, 93)
      const room = win(t, 1259.37, 1267.49, 0.85)
      factors.forEach((p, i) => (p.x += room * [-12, -12, 0, 22][i]))
      render(factors)
      loop(t, factors[2].x, factors[2].y, 45, 60, 1260.23, 1262.15, P, win(t, 1260.23, 1266.54, 1.1))
      for (let i of [0, 2, 3]) under(factors[i], t, 1266.22 + 0.5 * i, 1269.79, [C, M, P, Y][i])
      frame(bounds(factors), t, 1270.41, 1275.09, W)
      under(factors[2], t, 1278.97, 1284.36, P)
      const r = win(t, 1280.91, 1286.47, 1.15)
      if (r) eq('tau eq nh', 1395, 674, 66, t, 1281.63, 1283.74, r)
      if (h)
        scope(h, () => {
          for (let j = 0; j < 23; j++) {
            const v = win(t, 1295.49 + j * 0.13, 1304.52, 0.86)
            const f = E(t, 1312.43 + j * 0.11, 1314.6 + j * 0.13)
            const w = 210 + 62 * j
            box(w, 522, 52, 32, Y, (1 - v * 0.45) * (0.73 + 0.27 * f))
            box(w, 561, 52, 32, G, (1 - v * 0.45) * (0.73 + 0.27 * f))
          }
          arrow(210, 615, 210 + 1419 * E(t, 1310.99, 1316.49), 615, M, 3.5, E(t, 1310.99, 1312.18), 12)
        })
      const z = win(t, 1329.08, 1353.33, 1.55)
      if (z)
        scope(z, () => {
          eq('tau eq nh', 1410, 601, 74, t, 1329.24, 1331.44)
          eq('ng eq one', 1410, 731, 74, t, 1331.53, 1333.45)
          note('Multi-query attention', 548, 792, 51, P, t, 1334.07, 1336.33)
        })
      under(factors[3], t, 1355.85, 1359.27, Y)
      const u = win(t, 1359.45, 1366.62, 1.05)
      eq('ng eq ask', 960, 808, 64, t, 1360.2, 1361.77, u)
    })
}
// Keep links fixed to each moving query. Exchanging two source nodes is
// topologically different from creating the extra edge discussed at 1429 s.
function topology(t) {
  const turn = win(t, 1390.5, 1399.19, 3.44) + win(t, 1403.64, 1410.61, 2.82)
  const tri = win(t, 1413.66, 1421.49, 1.29)
  const near = E(t, 1463.39, 1468.47)
  const cards = E(t, 1476.16, 1485.61)
  const xs = baseX.map((x, i) => mix(x, [383, 695, 1225, 1537][i], near))
  const center = E(t, 1369.66, 1372.18)
  const y = mix(119, 211, center) + 89 * near
  const ky = 416 + 182 * center - 73 * near
  const y2 = [0, 118 * sin(PI * turn), -118 * sin(PI * turn), 0]
  for (let i = 0; i < 2; i++) {
    const middle = 545 + i * 830
    const a = E(t, 1476.92 + 4.58 * i, 1481.44 + 4.26 * i)
    const v = win(t, 1371.67 + 4.41 * i, 1378.56 + 3.74 * i, 1.54)
    const g = win(t, 1443.29, 1458.33, 2)
    loop(t, middle, y, 289, 92, 1372 + 4.56 * i, 1374.43 + 3.82 * i, C, v)
    if (v) put('tau', middle, y - 133, 62, 1, 0, 1, v)
    quad(middle, 438, 770, 506, a, M)
    note('GPU', middle, 771, 66, W, t, 1480.34 + i * 4.42, 1481.65 + i * 4.42)
    if (g && !i) scope(g, () => quad(960, 390, 1574, 677, 1, M))
    eq('Kn' + i + ' comma Vn' + i, middle, ky, mix(71 * 0.78, 76, center))
    under({ x: middle, y: ky, w: 175, h: 71 }, t, 1399.4 + i * 0.83, 1403.87, Y)
  }
  for (let j = 0; j < 4; j++) {
    const cX = j === 1 ? xs[2] : j === 2 ? xs[1] : xs[j]
    const x = mix(xs[j], cX, turn),
      h = y + y2[j]
    const j2 = floor(j / 2),
      end = 545 + j2 * 830
    const p = j === 3 ? 1 - tri : 1
    if (!p) continue
    scope(p, () => {
      head(t, x, h, j, false, 0.78 + 0.22 * center)
      // Q2 passes in front of the Q3 link while the two labels trade places.
      c.save()
      if (j === 2 && turn > 0 && turn < 1) {
        c.beginPath()
        c.rect(0, 0, 1920, 890)
        c.ellipse(mix(xs[1], xs[2], turn), y + y2[1] + 5, 68, 56, 0, 0, 2 * PI, true)
        c.clip('evenodd')
      }
      bezier(
        x,
        h + mix(72, 68, center),
        end + (j % 2 ? 1 : -1) * mix(19, 16, center),
        ky - 69 - center,
        1,
        P,
        0,
        mix(0.86, 0.85, center)
      )
      c.restore()
    })
  }
  const opt = win(t, 1417.9, 1420.88, 0.95) + win(t, 1427.65, 1435.25, 2.03)
  if (opt)
    scope(opt, () => {
      c.save()
      c.setLineDash([15, 13])
      bezier(xs[1] + 64, y + 63, 1296, ky - 105, opt, O, -19)
      c.restore()
      put('ask', 1048, 317, 69)
    })
  note('GPU', 960, 805, 57, W, t, 1443.17, 1444.56, win(t, 1443.17, 1459.71, 1.53))
}
function word(t) {
  const x = i => 238 + 159 * i,
    y = 471
  const w = E(t, 1495.35, 1499.63)
  const z = E(t, 1504.85, 1508.45)
  const p = E(t, 1523.71, 1527.88)
  const q = x(7),
    k = x(3)
  for (let i = 0; i < 10; i++) {
    const chosen = i === 7 || i === 3
    const delay = E(t, 1495.59 + i * 0.22, 1497.56 + i * 0.22)
    const ink = chosen ? 1 : 0.46 + 0.37 * p
    box(x(i) - 57, y - 33, 114, 66, chosen ? (i === 7 ? C : Y) : M, delay * ink, 5)
    if (i < 7) {
      const r = p * E(t, 1523.72 + i * 0.21, 1525.22 + i * 0.24)
      if (r)
        for (let [to, color] of [
          [7, C],
          [3, Y]
        ])
          if (i < to && to - i <= 2) {
            const st = x(i),
              en = x(to)
            c.beginPath()
            c.moveTo(st, y + 49)
            const hh = i === to - 1 ? 132 : 231
            c.bezierCurveTo(st, y + hh, en, y + hh, en, y + 51)
            stroke(color, 4, r)
            arrow(en, y + 73, en, y + 47, color, 4, r, 11)
          }
    }
  }
  const v = E(t, 1493.17, 1497.37)
  const Q = put('Q', q, 249, 88, t, 1494.22, 1495.72, 1 - E(z, 0.21, 0.57))
  const H = put('KY', k, 249, 88, t, 1495.69, 1497.32, 1 - E(z, 0.21, 0.57))
  put('qt', q, 249, 88, t, 1506.54, 1507.64, E(z, 0.57, 1))
  put('ki', k, 249, 88, t, 1506.54, 1507.64, E(z, 0.57, 1))
  put('xtd', q, 730, 68, t, 1500.81, 1502.67)
  put('xid', k, 730, 68, t, 1502.69, 1504.27)
  for (const [u, col] of [
    [q, C],
    [k, Y]
  ])
    follow(t, [u, y - 47], [u, 313], 1507.75, 1510.35, col)
  const h = E(t, 1499.56, 1504.48)
  if (h) bezier(q - 77, 246, k + 75, 246, h, P, 175)
  loop(t, q, y, 91, 83, 1518, 1520.49, C, win(t, 1518, 1522.06, 1))
  loop(t, k, y, 91, 83, 1518.4, 1520.68, Y, win(t, 1518.39, 1522.06, 1))
}

function place(y, z, fn) {
  c.save()
  c.translate(960, y)
  c.scale(z, z)
  c.translate(-960, -439)
  fn()
  c.restore()
}
function draw(t) {
  const a = E(t, 1096.63, 1099.36),
    b = E(t, 1100.77, 1103.54),
    d = E(t, 1164.68, 1167.56)
  if (t < 1100.81)
    scope(1 - E(t, 1099.23, 1100.75), () => place(439 - a * 217, 1 - 0.53 * a, () => intuition(t)))
  if (t >= 1098.33 && t < 1169.94)
    scope(E(t, 1099.24, 1100.86) * (1 - E(t, 1167.49, 1169.83)), () =>
      place(439 + 189 * (1 - b) - 201 * d, 1 - 0.48 * (1 - b) - 0.46 * d, () => generate(t))
    )
  if (t >= 1167.36 && t < 1224.76)
    scope(E(t, 1167.58, 1169.86) * (1 - E(t, 1223.18, 1224.68)), () => formula(t))
  if (t >= 1221 && t < 1369.66) scope(E(t, 1221.23, 1223.92), () => ratio(t))
  if (t >= 1369.66 && t < 1497.63) scope(1 - E(t, 1493.71, 1497.19), () => topology(t))
  if (t >= 1492.6) word(t)
}
module.exports = { init, draw, word }
