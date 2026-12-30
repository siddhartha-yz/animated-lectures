'use strict'
const {
  c,
  W,
  Y,
  C,
  B,
  P,
  G,
  L,
  K,
  T,
  mix,
  E,
  win,
  pulse,
  prep,
  book,
  slot,
  scope,
  stroke,
  disk,
  line,
  write,
  label,
  box,
  arrow
} = require('../../core/stage.cjs')
const { exp, sin, PI, pow } = Math,
  red = '#ff6754'
const defs = {
  cg: [
    ['k', 'K(t)', P],
    ['eq', '=', W],
    ['log', T`\,\log`, Y],
    ['M', T`\mathbb E[e^{tX}]`, C]
  ],
  gauss: [
    ['a', T`a(\eta)`, P],
    ['eq', '=', W],
    ['v', T`\tfrac12\eta^2`, Y]
  ],
  law: [
    ['p', T`P(y;\eta)=`, W],
    ['b', 'b(y)', C],
    ['ex', T`\exp\{`, W],
    ['eta', T`\eta^T`, Y],
    ['ty', 'T(y)', G],
    ['minus', '-', W],
    ['a', T`a(\eta)`, P],
    ['r', T`\}`, W]
  ],
  ty: [
    ['ty', 'T(y)', G],
    ['eq', '=', W],
    ['y', 'y', G]
  ],
  first: [
    ['a', T`a'(\eta)`, P],
    ['eq', '=', W],
    ['v', T`\mathbb E[T(y)]`, G]
  ],
  second: [
    ['a', T`a''(\eta)`, P],
    ['eq', '=', W],
    ['v', T`\mathrm{Var}[T(y)]`, C],
    ['pos', T`\geq0`, Y]
  ]
}
async function init() {
  for (const [id, parts] of Object.entries(defs))
    await prep(
      'c' + id,
      parts.map(([k, s]) => '\\class{' + k + '}{' + s + '}').join(''),
      Object.fromEntries(parts.map(([k, s, col]) => [k, col]))
    )
  for (let [key, s, col] of [
    ['eta', T`\eta`, Y],
    ['theta', T`\theta`, Y],
    ['thetaX', T`\theta^Tx`, Y],
    ['cov', T`\mathrm{Cov}[T(y)]\succeq0`, Y],
    ['eps', T`\varepsilon`, P],
    ['x', 'x', C],
    ['y', 'y', G],
    ['zero', '0', W],
    ['one', '1', W],
    ['r', T`\mathbb R_+`, C],
    ['E', T`\mathbb E`, C],
    ['w', 'W', Y],
    ['grad', T`\nabla`, P]
  ])
    await prep('c' + key, s, col)
}
function put(k, x, y, s, t, a, d = 1.3, q = 1) {
  write('c' + k, x, y, s, t, a, a + d, q)
}
function group(id, x, y, s, t, a, step = 0.36, dt = 1.04, omit = []) {
  for (let [i, [k]] of defs[id].entries())
    if (!omit.includes(k)) put(id + ':' + k, ...slot('c' + id + ':' + k, x, y, s), s, t, a + step * i, dt)
}
function trace(x, y, w, t, a, d, col = red, alpha = 1) {
  let q = E(t, a, a + d)
  if (!q) return
  c.beginPath()
  for (let i = 0; i <= 40; i++) {
    let f = (i / 40) * q
    c.lineTo(x + w * f, y + 3 * sin(f * 4) + 1.25 * sin(11 * f) - f * 2)
  }
  stroke(col, 5, alpha)
}
function path(xy, col, w, q = 1) {
  c.beginPath()
  for (let i = 0; i <= 110; i++) c.lineTo(...xy((i / 110) * q))
  stroke(col, w)
}
function transition(k, from, to, p, s, s2 = s, bend = 0) {
  put(k, mix(from[0], to[0], p), mix(from[1], to[1], p) + 4 * p * (1 - p) * bend, mix(s, s2, p), 1, -1)
}
function cumulant(t) {
  const u = E(t, 1089, 1094.8),
    v = E(t, 1140.2, 1146.2),
    z = E(t, 1152, 1159)
  let x = 960,
    y = 431 - 140 * v,
    s = 116 - 30 * v,
    dst = slot('ccg:M', x, y, s)
  const mx = mix(960, dst[0], u),
    my = mix(431, dst[1], u)
  put('cg:M', mx, my, s, t, 1076.4, 3.1)
  label('Moment generating function', mx, 588, 58, C, win(t, 1082, 1092, 1.2))
  group('cg', x, y, s, t, 1094.5, 0.47, 1.36, ['M'])
  label('Cumulant generating function', 960, y + 151, 57, P, E(t, 1096.8, 1099.4) * (1 - v))
  const [lx, ly] = slot('ccg:log', x, y, s)
  trace(lx - 90, ly + 80, 180, t, 1102, 1.6, Y, win(t, 1102, 1113, 1) + win(t, 1134, 1141, 1))
  const [kx, ky] = slot('ccg:k', x, y, s)
  trace(kx - 103, ky + 80, 202, t, 1118, 1.4, P, win(t, 1118, 1132, 1.2))
  group('law', 960, 579, 75, t, 1143.4, 0.39, 1.38, ['a'])
  if (t < 1175.91) put('law:a', ...slot('claw:a', 960, 579, 75), 75, t, 1143.4 + 0.39 * 6, 1.38, 1)
  let [ax, ay] = slot('claw:a', 960, 579, 75)
  trace(ax - 74, ay + 61, 148, t, 1148, 1.4, P, 1 - z)
  let move = E(t, 1167, 1170.6)
  label('mean', 848 - 80 * move, 766, 64, G, move)
  label('variance', 1072 + 80 * move, 766, 64, C, E(t, 1170, 1173.5))
}
function bowl(t) {
  let e = E(t, 1186.2, 1191.9),
    x = 960 - 443 * e,
    y = 423 - 180 * e
  let delta = E(t, 1191.25, 1192.54)
  let [ax, ay] = slot('cgauss:a', x, y, 92)
  // Pull the already written log partition function out of the density.
  const [fromX, fromY] = slot('claw:a', 960, 579, 75),
    pull = E(t, 1177.96, 1179.69)
  if (t >= 1175.91)
    put(
      'gauss:a',
      mix(fromX, mix(x, ax, delta), pull),
      mix(fromY, mix(y, ay, delta), pull),
      mix(75, 116 - 24 * e, pull),
      t,
      1175.21,
      0.41,
      1
    )
  group('gauss', x, y, 92, t, 1192.1, 0.3, 1.55, ['a'])
  scope(e, () => {
    const p = r => [1396 + 370 * r, 675 - 473 * r * r]
    arrow(961, 675, 1828, 675, W, 3, 0.8)
    arrow(1396, 745, 1396, 110, W, 3, 0.8)
    path(f => p(2 * f - 1), P, 7, E(t, 1188, 1192))
    put('eta', 1802, 744, 68, t, 1191)
    let r = mix(-0.81, 0.66, E(t, 1202.1, 1208.5)),
      [xx, yy] = p(r)
    scope(win(t, 1202, 1216.2, 1.3), () => {
      let len = 165 / Math.hypot(1, (946 * r) / 370),
        dx = ((-946 * r) / 370) * len
      line(xx - len, yy - dx, xx + len, yy + dx, G, 6)
      disk(xx, yy, 11, Y)
    })
    let cur = 0.93
    for (let i = 0; i < 4; i++) cur *= 1 - 0.58 * E(t, 1233.02 + i * 0.99, 1233.92 + i * 0.99)
    disk(...p(cur), 13, Y, E(t, 1224, 1227))
  })
  group('first', x, 413, 77, t, 1203.3, 0.52, 1.05)
  group('second', x, 582, 69, t, 1207.25, 0.55, 1.13)
  put('cov', x, 757, 66, t, 1209.5, 2.75, 1 - E(t, 1222, 1227))
}
const families = [
  ['Binary', 'Bernoulli', 1271.9, 1272.55],
  ['Multiple Classes', 'Multinomial', 1273.75, 1274.64],
  ['Real', 'Gaussian', 1278, 1278.85],
  ['Counts', 'Poisson', 1280.25, 1281.5],
  ['', 'Gamma, Exponential', 1283.5, 1285.48],
  ['Distributions', 'Dirichlet', 1289.42, 1291.08]
]
function glyph(i, x, y, s, k) {
  scope(k, () => {
    c.translate(x, y)
    c.scale(s, s)
    line(-115, 41, 115, 41, W, 2.6)
    if (i === 0)
      for (let j of [-1, 1]) {
        line(j * 73, 41, j * 73, 41 - (65 + j * 27) * k, G, 6)
        disk(j * 73, 41 - (65 + j * 27) * k, 10, G)
      }
    if (i === 1)
      for (let j = 0; j < 4; j++) box(-97 + j * 52, 41, 37, -[37, 85, 53, 31][j] * k, [C, Y, G, P][j])
    if (i === 2) path(f => [-115 + 230 * f, 41 - 89 * exp(-((f - 0.5) ** 2) * 28)], C, 5, k)
    if (i === 3) {
      let u = 23
      for (let j = 0; j <= 10; j++) {
        let v = -104 + 20.5 * j
        line(v, 41, v, 41 - k * u, L, 4)
        disk(v, 41 - k * u, 5, L)
        u *= 2.67 / (j + 1)
      }
    }
    if (i === 4) {
      path(f => [-115 + 230 * f, 41 - 89 * exp(-4 * f)], Y, 5, k)
      path(f => [-115 + 230 * f, 41 - 1000 * f * exp(-5 * f)], P, 5, k)
    }
    if (i === 5) {
      for (let j = 0; j < 3; j++)
        for (let h = 0; h < 3; h++)
          box(-108 + j * 82 + h * 16, 41, 12, -[75, 16, 31][(h + j) % 3] * k, [G, Y, C][h])
    }
  })
}
function list(t) {
  const z = E(t, 1294.6, 1301.4),
    r = E(t, 1312.8, 1317.85)
  let y = 136 + 275 * z - 120 * r,
    s = 74 + 11 * r
  group('law', 960, y, s, t, 1240.4, 0.48, 1.42)
  scope(1 - E(t, 1294.6, 1297.02), () => {
    for (let [i, [left, right, a, b]] of families.entries()) {
      let yy = 282 + i * 106
      let k = E(t, 1259.6 + i * 0.94, 1261.9 + i * 0.94)
      if (i === 0 || i === 2) k = E(t, 1249 + i * 0.68, 1251.7 + i * 0.68)
      scope(k, () => {
        glyph(i, 331, yy, 0.84, k)
        if (left) label(left, 936, yy, 55, C, 1, { align: 'right' })
        else put('r', 879, yy, 52, t, 1263.8)
        arrow(1000, yy, 1120, yy, W, 3.5)
        label(right, 1195, yy, 55, G, 1, { align: 'left' })
        let fade = 1 - E(t, 1284.2, 1286)
        if (i === 5) fade = 1 - E(t, 1293, 1294.8)
        if (i < 4 || i === 5) {
          let w = [157, 398, 110, 172, 0, 317][i]
          trace(936 - w, yy + 36, w, t, a, 0.47, red, fade)
          if (i !== 5) trace(1194, yy + 36, [222, 298, 217, 181][i], t, b, 0.6, red, fade)
        }
      })
    }
    let k = win(t, 1266.7, 1271.3, 1)
    line(1750, 215, 1747, mix(215, 856, E(t, 1266.9, 1268.1)), red, 4, k)
    line(1747, 856, mix(1747, 200, E(t, 1268, 1268.87)), 858, red, 4, k)
  })
  const pos = slot('claw:ty', 960, y, s)
  let ty = slot('cty:ty', 960, 608, 99)
  scope(E(r, 0.43, 0.79), () => transition('ty:ty', pos, ty, r, 85, 99, -15))
  group('ty', 960, 608, 99, t, 1316, 0.4, 1, ['ty'])
  trace(796, 690, 163, t, 1329.7, 1.7, G, win(t, 1329.7, 1337, 1))
}
function errors(t) {
  let turn = E(t, 1356.2, 1364.2),
    a = E(t, 1379.1, 1383.5),
    b = E(t, 1385.7, 1389.2),
    v = E(t, 1403.5, 1408),
    k = E(t, 1430.6, 1436.3)
  let ly = 291 - 127 * turn
  scope(1 - E(t, 1399, 1406), () => group('law', 960, ly, 85 - 14 * turn, t, 1240.4))
  scope(1 - turn, () => group('ty', 960, 608, 99, t, 1316))
  const p = E(t, 1364.7, 1368.9)
  let x = 960,
    y = 497 + 214 * a
  scope(turn * (1 - v), () => {
    put('x', x - 326, y, 91, t, 1361.7)
    arrow(x - 243, y, x - 108, y, W, 4, p)
    put('thetaX', x, y, 79, t, 1366)
    arrow(x + 120, y, x + 245, y, W, 4, p)
    put('y', x + 324, y, 91, t, 1368)
    glyph(0, x - 330, 411, 1.63, a)
    glyph(2, x + 330, 411, 1.63, b)
    label('Bernoulli', x - 330, 551, 53, G, E(a, 0.49, 1))
    label('Gaussian', x + 330, 551, 53, C, b)
    trace(x - 90, y + 76, 180, t, 1390.4, 1.5, Y, win(t, 1390, 1398, 1.2))
  })
  scope(v * (1 - k), () => {
    arrow(344, 753, 1536, 753, W, 3)
    arrow(344, 753, 344, 286, W, 3)
    put('x', 1578, 759, 63, t, 1406)
    put('y', 295, 300, 63, t, 1406)
    let x = f => 421 + 1051 * f,
      base = f => 680 - 311 * f
    path(f => [x(f), base(f)], Y, 6, E(t, 1407, 1410))
    put('thetaX', 1583, 344, 66, t, 1409)
    const a = E(t, 1410.2, 1413)
    for (let i = 0; i <= 24; i++) {
      const f = i / 24,
        offset = sin(f * 29) + 0.5 * sin(f * 56),
        h = base(f) - a * offset * 64
      line(x(f), base(f), x(f), h, P, 4, a)
      disk(x(f), h, 8, C, a)
      if (i === 17) put('eps', x(f) + 32, (h + base(f)) / 2, 61, t, 1414.7)
    }
  })
  scope(k, () => {
    c.translate(0, -92)
    for (let j = 0; j <= 4; j++)
      for (let i = 0; i < 5; i++) {
        const x = 602 + j * 181,
          y = 524 + (i - 2) * 69 - 113 * E(t, 1466.45, 1469.2)
        if (j < 4)
          for (let u = 0; u < 5; u++) {
            let h = E(t, 1431.5 + j * 0.76, 1433.4 + j * 0.76)
            line(
              x,
              y,
              x + 181 * h,
              mix(y, 524 + (u - 2) * 69 - 113 * E(t, 1466.45, 1469.2), h),
              [C, G, Y, L][j],
              2.1,
              0.46
            )
          }
        disk(x, y, 12, [C, G, W, Y, L][j])
      }
    label('Neural tangent kernel', 960, 785, 62, C, win(t, 1436.6, 1450.2, 2))
  })
}
function framework(t) {
  let x = 960,
    v = E(t, 1484, 1489.2),
    back = E(t, 1495.66, 1499.2)
  let down = v - back,
    u = E(t, 1501.22, 1505.01),
    s = E(t, 1529.5, 1533.6)
  const y = 426 - 123 * u
  scope(1 - u, () => {
    label('softmax', 960, 627 - 216 * E(t, 1473.28, 1476.05), 78, Y, E(t, 1470.66, 1472.37) * (1 - down))
    label('PyTorch', 697, 594, 60, C, Math.max(back, win(t, 1482, 1488, 1.4)))
    label('TensorFlow', 1224, 594, 60, G, Math.max(back, win(t, 1483.5, 1488, 1.4)))
    label('C', 641, 411, 93, G, down)
    put('grad', 1279, 411, 93, t, 1492, 1.6, down)
  })
  scope(u, () => {
    const wrong = win(t, 1509.38, 1524.5, 1.5)
    const network = (y, alt) => {
      label(alt ? 'reimplementation' : 'paper', 493, y, 54, alt ? C : G, 1, { align: 'right' })
      for (let j = 0; j < 4; j++) {
        const x = 718 + 282 * j
        if (j < 3)
          arrow(x + 65, y, x + 214, y, W, 4, E(t, 1502 + j * 0.52 + alt * 5, 1503 + j * 0.52 + alt * 5))
        if (j === 0) put('x', x, y, 73, t, 1502 + alt * 5)
        if (j === 1) put('w', x, y, 80, t, 1503 + alt * 5)
        if (j === 2)
          for (let h = -1; h <= 1; h++)
            disk(x, y + 43 * h, 12, [C, Y, P][h + 1], E(t, 1504 + alt * 5, 1505 + alt * 5))
        if (j === 3) put('y', x, y, 73, t, 1505 + alt * 5)
      }
      trace(928, y + 61, 149, t, 1510.25, 1.55, alt ? red : G, wrong)
    }
    scope(1 - s, () => {
      network(278, 0)
      scope(E(t, 1506.5, 1508.4), () => network(576, 1))
      label('initialization', 997, 765, 59, red, win(t, 1510.38, 1518.45, 1.85))
      put('E', mix(988, 1564, E(t, 1521.35, 1525.4)), 761, 82, t, 1519, 1.44, 1 - E(t, 1528, 1530))
    })
    scope(s, () => {
      const d = E(t, 1543.1, 1546.73)
      // Leave the forward pass in exactly the position used for the next question.
      const next = E(t, 1551.81, 1553.25),
        y = 352 + 13 * next
      put('x', 506, y, 91, t, 1530)
      put('w', 960, y, 91, t, 1531)
      put('y', 1414, y, 91, t, 1532)
      arrow(610, y, 830, y, G, 5)
      arrow(1080, y, 1310, y, G, 5)
      scope(1 - next, () => {
        put('grad', 960, 541, 76, t, 1533.2)
        label('Automatic differentiation', 960, 736, 60, P, d)
        arrow(1310, 541, mix(1300, 1080, d), 541, P, 5, d)
        arrow(830, 541, mix(821, 610, d), 541, P, 5, d)
      })
    })
  })
}
function draw(t) {
  if (t < 1179) scope(1 - E(t, 1176.11, 1178.51), () => cumulant(t))
  if (t > 1175.21 && t < 1242) scope(1 - E(t, 1238, 1241.25), () => bowl(t))
  if (t > 1240 && t < 1347) list(t)
  if (t >= 1347 && t < 1473.13) scope(1 - E(t, 1469.62, 1473.12), () => errors(t))
  if (t > 1468) framework(t)
}
module.exports = { init, draw }
