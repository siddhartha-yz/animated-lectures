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
  box: rect,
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
  at,
  view,
  bezier,
  frac,
  transit,
  seeded,
  gauss
} = require('./mdp.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const { bot, tape } = require('./tape.cjs')
const { hand } = require('./ink.cjs')
const { J, follow } = require('./c.cjs')
const D = {
  ...J,
  real: ['\\mathbb R', W],
  nine: ['9', C],
  r9: ['R(9)', G],
  r7: ['R(7)', G],
  r8: ['R(8)', G],
  val: ['1.0', G],
  cost: ['-0.1', O],
  each: ['\\forall', W],
  diff: ['\\ne', W],
  greater: ['>', W],
  val7: ['0.7', G],
  val8: ['0.8', G],
  val9: ['0.9', G]
}
async function init() {
  await load(D)
}
function reward(t) {
  const a = E(t, 1093.94, 1096.9),
    b = E(t, 1108.37, 1112.33),
    q = E(t, 1145.52, 1148.96),
    v = E(t, 1176.15, 1181.33),
    h = E(t, 1182.8, 1186.82)
  scope(1 - b, () => {
    c.translate(0, -85 * a - 126 * b)
    follow(t)
  })
  scope(1 - E(q, 0, 0.303), () =>
    hand('Reward', 960 - 321 * b, 728 - 263 * b - 150 * E(t, 1133.06, 1136.92), 91, G, t, 1094.21, 1098.89)
  )
  const u = E(t, 1133.06, 1136.92)
  scope(1 - E(t, 1182.82, 1184.32), () => {
    const p = row('rew colon S to real', 1266 - 680 * q + 374 * v, 465 - u * 150, 115)
    const times = [
      [1113.2, 1114.38],
      [1114.27, 1114.64],
      [1114.66, 1115.56],
      [1115.72, 1116.58],
      [1116.71, 1118.29]
    ]
    p.forEach((z, j) => item(z, t, ...times[j]))
    const x = p[4].x,
      y = 654
    scope(win(t, 1119.18, 1133.22, 1.12), () => {
      const z = E(t, 1119.1, 1121.55),
        l = E(t, 1121.5, 1123.2)
      line(x - 278 * l, y, x, y, O, 6, l)
      line(x, y, x + 278 * z, y, G, 6, z)
      disk(x, y, 8, W, z)
      eq('zero', x, y + 64, 57, t, 1119.5, 1121)
      for (let i of [-1, 1]) {
        const X = x + i * 226
        line(X, y - 14, X, y + 14, W, 4, E(t, 1128.09, 1129.1))
        eq(i < 0 ? 'sub one' : 'one', X, y + 64, 57, t, i < 0 ? 1128.11 : 1129, i < 0 ? 1129.28 : 1130.13)
      }
    })
  })
  const p = put(
    'rs',
    960 - 374 * q + 374 * v,
    566 + 51 * h,
    115 - 22 * h,
    t,
    1135.12,
    1139.4,
    1 - E(t, 1206.08, 1209.18)
  )
  under(p, t, 1139.71, 1182.94, C)
  under(p, t, 1195.9, 1205.01, G)
  if (q > 0)
    scope(1 - v, () => {
      const a = eq('rew left s comma a right', 1350, 315, 96, t, 1148.52, 1152.54)
      const b = eq('rew left s comma a comma sp right', 1350, 566, 96, t, 1159.3, 1163.37)
      under(bounds(a, 2, 4), t, 1153.6, 1157.45, Y)
      under(bounds(b), t, 1163.41, 1175.73, Y)
      mark(bounds(a), t, 1173.53, 1175.21, R)
      mark(bounds(b), t, 1174.84, 1176.91, R, 30)
    })
}
const pos = i => 960 + (i - 10.5) * 83
function tapeMotion(t, y) {
  const u = E(t, 1192.52, 1195.45),
    w = 1660 / (1 + u)
  // The right edge of the old tape becomes the tenth boundary.
  if (u >= 1) tape(960, y, 1660, 20, 1, 1)
  else {
    scope(1, () => {
      c.beginPath()
      c.rect(122, y - 192, 1676, 388)
      c.clip()
      tape(130 + w, y, w * 2, 20, 1, 1)
    })
  }
  return i => 130 + ((i - 0.5) * w) / 10
}
const blink = t =>
  max(
    ...[
      1188.4, 1194.81, 1202.3, 1224.65, 1237.61, 1247.22, 1258.82, 1267.75, 1283.2, 1299, 1314, 1323.73, 1342,
      1365.5, 1387.8, 1414.7, 1421.6, 1428, 1442, 1458, 1477.1, 1486.4, 1493.2, 1503.71
    ].map(s => pulse(t, s, 0.18))
  )
function path(t) {
  const fall = E(t, 1259.95, 1264.37),
    tunnel = E(t, 1368.52, 1373.8),
    y = 310 + 254 * fall - 143 * tunnel
  const get = tapeMotion(t, y)
  const A = E(t, 1232.65, 1235.68),
    B = E(t, 1236.77, 1240.58),
    D = E(t, 1240.96, 1243.19),
    F = E(t, 1243.19, 1245.41),
    H = E(t, 1247.33, 1250.48)
  let state = 7 + 2 * A - 3 * B + D - F + 3 * H
  const h = win(t, 1262.5, 1314.03, 2.71),
    u = E(t, 1266.3, 1271.14),
    k = E(t, 1291.71, 1293.81),
    l = E(t, 1296.43, 1300.61)
  state += (-2 * u + k - l) * h
  const ret = E(t, 1372.71, 1375.54),
    jump = E(t, 1391.09, 1393.45)
  state += -2 * ret - 5 * E(t, 1388.4, 1390.95) + 7 * jump
  let X = get(state),
    Y0 = y + 59,
    S = 0.41 - 0.077 * E(t, 1192.48, 1195.5)
  const a = E(t, 1399.41, 1403.5),
    g = E(t, 1375.61, 1378.76)
  const bright = win(t, 1250.31, 1261.78) + win(t, 1393.71, 1398.05)
  if (g > 0) {
    const xx = pos(2),
      U = pos(9)
    const p = [
      [xx, y + 152],
      [xx, y + 410],
      [U, y + 410],
      [U, y + 152]
    ]
    curve(p, L, 5.4, 1, g)
    tip(p, L, 17, g, g)
    if (jump > 0 && jump < 1) {
      const f = E(jump, 0.1, 0.9)
      X = mix(xx, U, f * f * (3 - 2 * f))
      Y0 += min(E(jump, 0, 0.14), 1 - E(jump, 0.86, 1)) * 124 + 775 * f * (1 - f)
    }
  }
  if (t > 1399.39) {
    return [X, Y0, S]
  }
  bot(X, Y0, S, {
    lift: 0.123 + 0.32 * bright,
    blink: blink(t),
    mood: bright - 0.45 * win(t, 1237.6, 1246.88),
    look: 1 - 2 * win(t, 1236.25, 1246.52) - 2 * win(t, 1388, 1391),
    travel: ((state - 7) * 83) / S
  })
}
function payout(t) {
  const f = 1 - E(t, 1259.89, 1262.25)
  if (t > 1209.28 && f > 0)
    scope(f, () => {
      const p = eq('r9 eq val', 525, 655, 89, t, 1209.37, 1216.59)
      const z = eq('rs eq cost', 1168, 655, 86, t, 1218.82, 1224.44)
      eq('each s diff nine', 1582, 655, 73, t, 1224.26, 1228.42)
      under(bounds(p), t, 1231.28, 1236.23, G)
      under(z[2], t, 1236.36, 1244.69, O)
      under(bounds(p), t, 1247.43, 1252.82, G)
      under(z[2], t, 1253.51, 1259.81, O)
    })
}
function shaping(t) {
  const p = E(t, 1262.07, 1266.84)
  if (p <= 0) return
  const on = win(t, 1264.39, 1276.52, 2.42),
    a = win(t, 1287.74, 1315.17, 2.76)
  const b = E(t, 1319.71, 1324.39) - E(t, 1341.23, 1343.27) + E(t, 1344.88, 1348.95)
  const r = max(on, a, b),
    v = E(t, 1368.52, 1373.8)
  const y = 329 - v * 61,
    h = 173 - 66 * v
  // The slope is a qualitative sketch. Only the unsmoothed rewards have numerical labels.
  line(112, y, 112 + 1699 * p, y, M, 3)
  put('rew', 111, y - 97, 59, t, 1262.19, 1263.37)
  for (let i = 1; i <= 20; i++) {
    const x = pos(i),
      u = E(p, (i - 1) / 22, (i + 2) / 22)
    const base = i === 9 ? h : -26
    const H = mix(base, h - (abs(9 - i) * (h + 26)) / 11, r) * u
    const col = H >= 0 ? G : O
    if (u > 0) {
      line(x, y, x, y - H, col, 4, u)
      disk(x, y - H, 9, col, u)
    }
  }
  scope(a, () => eq('r8 greater r7', 1348, 143, 75, t, 1290.42, 1293.87))
  scope(win(t, 1336.59, 1370.75, 1.7), () => hand('Reward shaping', 1391, 130, 67, Y, t, 1336.78, 1340.39))
}
function detour(t) {
  const u = E(t, 1399.43, 1403.84),
    v = E(t, 1449.13, 1456.53),
    q = E(t, 1469.02, 1474.12)
  const X = 1490,
    Y0 = 435,
    x0 = 461
  const i = E(t, 1413.18, 1415.38),
    k = E(t, 1416.09, 1418.42)
  const r = E(t, 1426.74, 1431.93)
  // Occlusion, then the extra path the robot would need to take.
  scope(u * (1 - q), () => {
    for (let j = 0; j < 3; j++) {
      const p = E(t, [1409.18, 1411, 1412][j], [1410.83, 1411.95, 1413.27][j])
      const rad = 322 + 226 * j
      if (!p) continue
      const a = PI - 0.496,
        b = a + 0.992 * p
      scope(p * (1 - v), () => {
        c.beginPath()
        c.arc(X, Y0, rad, a, b)
        stroke(G, 4.7)
        put(['val9', 'val8', 'val7'][j], X - rad * cos(0.496), Y0 + rad * sin(0.496) + 55, 60)
      })
    }
    line(x0 + 117, Y0, X - 83, Y0, W, 4, win(t, 1404.78, 1415.76))
    if (i > 0) {
      const a = Y0 - 218 * i
      rect(1025, a, 60, 436 * i, R, 1, 8)
      for (let j = 0; j < 12 * i - 1; j++) line(1030, a + j * 36 + 24, 1080, a + j * 36 + 8, '#8E2D25', 6)
    }
    const path = [
      [x0 + 105, Y0 - 8],
      [720, -68],
      [1280, -19],
      [X - 82, Y0 - 41]
    ]
    if (k > 0) {
      curve(path, Y, 5, 1, k)
      tip(path, Y, 17, k, k)
    }
  })
  scope(u * (1 - E(t, 1479.16, 1483.56)), () => {
    // Neutral geometric object at the lecturer's indicated target.
    c.translate(X, Y0)
    const p = E(t, 1401.48, 1403.9)
    c.scale(p, p)
    c.rotate(0.155)
    rect(-66, -66, 132, 132, G, 1, 15)
    line(-43, -43, 33, -43, W, 6)
    line(-43, -43, -43, 28, W, 6)
  })
  const z = E(t, 1475.01, 1480.83)
  bot(mix(pos(9), x0, u) + 274 * z, mix(480, 559, u) + 31 * z, mix(0.333, 1.027, u) + 0.14 * z, {
    lift: 0.123 + 0.44 * u + 0.16 * win(t, 1408.14, 1414.56),
    mood: -0.48 * win(t, 1414.65, 1426.76),
    look: 1,
    blink: blink(t)
  })
  if (t > 1476.51) {
    const p = put('rs', 1210, 423, 132, t, 1477.19, 1481.32)
    mark(p, t, 1482.19, 1486.02, L)
    bezier(1022, 441, 911, 441, E(t, 1491.96, 1496.65), G)
  }
}
function draw(t) {
  if (t < 1209.2) reward(t)
  if (t >= 1184.33 && t < 1404.3)
    scope(win(t, 1184.33, 1404.3, t < 1190 ? 2.37 : 4.9) * (1 - E(t, 1399.45, 1401.68)), () => {
      path(t)
      payout(t)
      shaping(t)
    })
  if (t >= 1399.39) detour(t)
}
module.exports = { init, D, draw, detour }
