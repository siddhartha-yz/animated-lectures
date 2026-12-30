// CS229 Spring 2026, L02, original source clock 1269.067–1956.350.
// The drawings are calibrated to this term's own housing plots. See c.md.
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
  arc,
  prep,
  book,
  slot,
  scope,
  stroke,
  disk,
  line,
  ring,
  brace,
  write,
  label,
  box,
  arrow
} = require('../../core/stage.cjs')
const { Path2D } = require('@napi-rs/canvas')
const PI = Math.PI,
  orange = '#FF7047',
  red = '#FF5467',
  mint = '#37DFB2',
  violet = '#BB95FC'
const left = { align: 'left' },
  right = { align: 'right' },
  it = { weight: 500, italic: true }
const clip = p => Math.max(0, Math.min(1, p))
const cls = (n, v) => '\\class{' + n + '}{' + v + '}'
const groups = {}
async function register(name, defs) {
  let colors = {},
    formula = ''
  for (let [k, v, color] of defs) {
    colors[k] = color
    formula += cls(k, v)
  }
  groups[name] = Object.keys(colors)
  await prep('c' + name, formula, colors)
}
async function init() {
  for (let [id, s, col] of [
    ['n', 'n', Y],
    ['N', 'N', L],
    ['d', 'd', C],
    ['d1', 'd+1', C],
    ['p', 'p', P],
    ['x0', 'x_0=1', Y],
    ['nt', T`i=1,\ldots,n`, Y],
    ['theta', T`\theta`, Y],
    ['thetaV', T`\theta=\begin{pmatrix}\theta_0\\\theta_1\\\theta_2\\\theta_3\end{pmatrix}`, Y],
    [
      'vec',
      T`x^{(1)}=\begin{pmatrix}x_0^{(1)}\\x_1^{(1)}\\x_2^{(1)}\\x_3^{(1)}\end{pmatrix}=\begin{pmatrix}1\\2104\\4\\45\end{pmatrix}`,
      C
    ],
    ['target', 'y^{(1)}=400', G],
    ['x1', 'x^{(1)}', C],
    ['x2', 'x^{(2)}', C],
    ['y1', 'y^{(1)}', G],
    ['y2', 'y^{(2)}', G],
    ['xn', 'x', C],
    ['yn', 'y', G],
    ['tt', T`\theta^\top x`, Y],
    ['1k', '1{,}000', Y],
    ['100k', '100{,}000', Y],
    ['1m', '1{,}000{,}000', Y],
    ['1b', '1{,}000{,}000{,}000', Y],
    ['1t', '1{,}000{,}000{,}000{,}000', Y],
    ['dd', '10{,}000', C],
    ['q', '?', Y],
    ['twenty', '25', red],
    ['twice', '2', Y],
    ['zero', '0', W],
    ['power', '2', Y],
    ['abs', T`\big|h_\theta(x^{(i)})-y^{(i)}\big|`, mint],
    ['cont', T`\theta_j\in\mathbb R`, Y],
    ['error', T`h_\theta(x^{(i)})-y^{(i)}`, W],
    ['J', T`J(\theta)`, Y],
    ['a', '2104', W],
    ['b', '2500', W],
    ['c', '4', W],
    ['e', '3', W],
    ['f', T`45\mathrm{k}`, W],
    ['g', T`30\mathrm{k}`, W],
    ['h', '400', G],
    ['i', '900', G]
  ])
    await prep('c' + id, s, col)
  for (let k of ['plain', 'index']) {
    const suffix = k === 'plain' ? '' : '^{(i)}'
    await register(k, [
      ['l', '(', W],
      ['x', 'x' + suffix, C],
      ['s', ',', W],
      ['y', 'y' + suffix, G],
      ['r', ')', W]
    ])
  }
  await register('hyp', [
    ['h', T`h_\theta(x)`, C],
    ['eq', '=', W],
    ['expanded', T`\sum_{j=0}^{d}\theta_j x_j`, W]
  ])
  await register('approx', [
    ['h', T`h_\theta(x)`, C],
    ['approx', T`\approx`, W],
    ['y', 'y', G]
  ])
  await register('loss', [
    ['J', T`J(\theta)`, Y],
    ['eq', '=', W],
    ['half', T`\frac12`, W],
    ['sum', T`\sum_{i=1}^n`, W],
    ['l', T`\big(`, W],
    ['pred', T`h_\theta(x^{(i)})`, C],
    ['minus', '-', W],
    ['obs', 'y^{(i)}', G],
    ['r', T`\big)`, W],
    ['sq', '{}^{2}', Y]
  ])
  await register('arg', [
    ['opt', T`\theta`, Y],
    ['eq', '=', W],
    ['arg', T`\mathop{\rm arg\,min}\limits_{\theta}`, W],
    ['J', T`\,J(\theta)`, Y]
  ])
}
function put(id, x, y, size, t, a, d = 1, alpha = 1) {
  write('c' + id, x, y, size, t, a, a + d, alpha)
}
function paint(id, x, y, s, t, start, dt = 0.18, duration = 1.1, alpha = 1, mask = {}) {
  for (const [j, k] of groups[id].entries()) {
    let key = 'c' + id + ':' + k
    const a = start + j * dt
    write(key, ...slot(key, x, y, s), s, t, a, a + duration, alpha * (mask[k] ?? 1))
  }
}
function measure(key, x, y, size) {
  let [u, v] = slot('c' + key, x, y, size),
    m = book.get('c' + key)
  return { x: u, y: v, w: size * m.w, h: size * m.h }
}
function seg(x, y, u, v, col, width, p, a = 1) {
  if (p > 0) line(x, y, mix(x, u, p), mix(y, v, p), col, width, a)
}
function ray(x, y, u, v, col, width, p, a = 1) {
  if (p > 0)
    arrow(x, y, mix(x, u, p), mix(y, v, p), col, width, a, Math.min(22, Math.hypot(x - u, y - v) * p * 0.36))
}
function trace(svg, p, col = red, w = 4, a = 1) {
  if (p < 0.0001) return
  scope(a, () => {
    c.strokeStyle = col
    c.lineWidth = w
    c.stroke(new Path2D(svg).trim(0, clip(p), false))
  })
}
function inkLoop(x, y, rx, ry, a, b, n = 3.4, skew = 0) {
  // Let a rounded stroke clear superscripts without changing its pen clock.
  for (let i = 0; i <= 96; i++) {
    const r = a + ((b - a) * i) / 96,
      u = Math.cos(r),
      v = Math.sin(r)
    const k = (Math.abs(u) ** n + Math.abs(v) ** n) ** (-1 / n)
    c.lineTo(x + rx * u * k, y + ry * v * k + skew * u)
  }
}
function circleAround({ x, y, w, h, n = 0, dy = 0 }, p, a = 1, col = red, pad = 14) {
  if (p < 0.0001) return
  scope(a, () => {
    c.beginPath()
    if (n) inkLoop(x, y, w * 0.5 + pad, h * 0.5 + pad, -PI / 2, -PI / 2 + 2.07 * PI * p, n, dy)
    else c.ellipse(x, y, w * 0.5 + pad, h * 0.5 + pad, -0.11, -PI / 2, -PI / 2 + 2.07 * PI * p)
    stroke(col, 4)
  })
}
function underline(x, y, w, p, a = 1, col = red) {
  scope(a, () => {
    c.translate(x, y)
    c.scale(w / 100, 1)
    trace('M-50 1 Q-6 -4 50 0', p, col, 4)
  })
}
// Original table, including the two recorded rows and the lot-size convention.
function samples(t) {
  const e = (a, b) => E(t, a, b),
    focus = win(t, 1293.15, 1299.05, 1.68),
    indexed = e(1291.78, 1292.77)
  const intro = 1 - e(1302.64, 1305.4),
    names = e(1303.59, 1306.6)
  const y = 252 - 111 * names
  const k = e(1270.47, 1273.64),
    x = 960 - 297 * k
  paint('plain', x, 122, 99, t, 1269.06, 0.12, 1.05, (1 - indexed) * intro)
  paint('index', x, 122, 87, t, 1292.47, 0.12, 1.06, intro)
  label('training example', 1185, 122, 55, W, e(1271.43, 1273.64) * intro, it)
  scope(focus, () =>
    trace(
      'M453 188 L448 72 Q441 48 472 48 L1409 49 Q1431 49 1433 68 L1439 167 Q1439 191 1415 191 L464 183',
      e(1294.19, 1296.12)
    )
  )
  // Already on the slide in b. Keep the rows instead of tracing over them.
  for (let i = 0; i < 4; i++) {
    const u = [578, 871, 1174, 1531][i]
    label(['size', 'bedrooms', 'lot size', 'price'][i], u, y, 43, i === 3 ? G : C)
    for (let j = 0; j < 2; j++) put('abcefghi'[2 * i + j], u, y + 95 + 78 * j, 50, t, 0)
  }
  for (let k = 0; k < 2; k++) {
    const a = y + 95 + 78 * k
    put('x' + (k + 1), 300, a, 47, t, 0)
    put('y' + (k + 1), 1374, a, 47, t, 0)
  }
  seg(252, y + 42, 1647, y + 42, W, 2.5, 1)
  for (let x of [399, 1293, 1454]) seg(x, y + 14, x, y + 215, W, 2.5, 1)
  label('training set', 958, 554, 50, W, win(t, 1273.55, 1280.68, 1.76), it)
  scope(win(t, 1273.29, 1281.36, 1.95), () => brace(944, y + 215, 1370, 33, Y))
  const lift = e(1279.88, 1282.45),
    r = mix(0.77, 1, lift)
  const base = mix(724, 652 - 24 * names, lift)
  const out = 1 - e(1305.52, 1308.31)
  scope(out, () => {
    put('thetaV', 378, base, 50 * r, t, 0)
    put('vec', 968, base, 47 * r, t, 0)
    put('target', 1558, base, 54 * r, t, 0)
    const q = win(t, 1286.57, 1292.5, 1.64)
    label('parameters', 383, 845, 34, Y, q, it)
    label('features', 968, 845, 34, C, q, it)
    label('target', 1558, 845, 34, G, q, it)
  })
  const ask = e(1322.84, 1324.21),
    stats = e(1344.67, 1345.82)
  scope(names, () => {
    const a = win(t, 1311.49, 1317.21, 1.2)
    scope(a, () => brace(856, y + 212, 837, 34, C))
    put('n', 365, 511, 87, t, 1307.34, 1.02)
    label('examples', 576, 511, 45, W, e(1308, 1310.43), it)
    put('nt', 528, 674, 58, t, 1309.54, 1.68, 1 - ask)
    put('d', 1132, 511, 87, t, 1311.77, 1.07)
    label('features', 1354, 511, 45, W, e(1312.09, 1314.46), it)
    put('d1', 1131, 674, 65, t, 1314.96, 1.96)
    put('x0', 1447, 674, 65, t, 1319.37, 1.65)
    const compare = 1 - stats
    put('N', 368, 674, 80, t, 1324.42, 1.12, compare)
    label('or', 455, 674, 40, W, e(1324.17, 1325.14) * compare, it)
    put('n', 559, 674, 83, t, 1325.11, 1.42, compare)
    seg(513, 732, 597, 731, Y, 5, e(1327.26, 1329.44), compare)
    put('p', 365, 674, 81, t, 1345.69, 1.17)
    label('parameters', 605, 674, 43, P, e(1346.04, 1348.12), it)
  })
}
function draw(t) {
  const e = (a, b) => E(t, a, b)
  if (t < 1358) scope(1 - e(1355.8, 1357.81), () => samples(t))
  if (t > 1356.2 && t < 1439) scope(1 - e(1436.82, 1438.98), () => plane(t))
  if (t > 1437 && t < 1829.65) scope(1 - e(1827.4, 1829.65), () => board(t))
  if (t > 1827.84) review(t)
}
module.exports = { init, draw }
// Relative to (325,90) of source at t=1370. The flag records visible surface tint.
const projected = [
  [140, 673, 1],
  [178, 688, 0],
  [228, 650, 1],
  [289, 535, 0],
  [324, 510, 0],
  [338, 473, 0],
  [324, 538, 1],
  [315, 556, 1],
  [324, 597, 1],
  [360, 568, 1],
  [372, 526, 1],
  [377, 501, 1],
  [377, 550, 1],
  [395, 521, 1],
  [395, 549, 1],
  [408, 551, 1],
  [421, 519, 1],
  [431, 532, 1],
  [434, 481, 1],
  [440, 541, 1],
  [438, 555, 0],
  [472, 516, 1],
  [480, 448, 1],
  [487, 494, 1],
  [518, 494, 1],
  [524, 439, 1],
  [524, 524, 0],
  [536, 534, 0],
  [536, 493, 1],
  [544, 468, 1],
  [557, 506, 0],
  [559, 370, 0],
  [572, 367, 0],
  [565, 454, 1],
  [580, 397, 1],
  [599, 439, 1],
  [598, 395, 1],
  [610, 383, 1],
  [613, 396, 1],
  [616, 446, 1],
  [619, 424, 1],
  [628, 416, 1],
  [630, 384, 1],
  [658, 387, 1],
  [661, 406, 1],
  [680, 272, 0],
  [690, 342, 1],
  [703, 359, 1],
  [717, 282, 0],
  [727, 307, 0],
  [744, 334, 1],
  [791, 263, 0],
  [809, 284, 1],
  [853, 320, 0],
  [860, 279, 0],
  [874, 290, 0]
]

// Each observed location constrains a viewing ray. Infer only the depth needed
// for slight parallax, guided by visible occlusion and the upright bedroom grid.
const planeZ = (u, v) => (461 * u + 85 * v) / 450
const cloud = projected.map(([x, y, behind], i) => {
  let best
  for (let j = 0; j <= 4; j++) {
    let v = j / 4,
      u = (x - 22 - 306 * v) / 662,
      z = (755 + 142 * u - 180 * v - y) / 450
    if (u < 0 || u > 1 || z < 0 || z > 1.18) continue
    const gap = z - planeZ(u, v)
    let score = Math.abs(gap) + 0.1 * (+(gap < 0) !== behind)
    if (!best || score < best.score) best = { u, v, z, i, score }
  }
  return best
})
function plane(t, review = false) {
  let e = (a, b) => E(t, a, b)
  const shrink = review ? e(1849.87, 1854.57) : e(1395.15, 1401.21)
  const size = 1 - 0.324 * shrink
  const center = 960 - 417 * shrink
  const orbit = review
    ? -0.29 + 0.57 * e(1830.24, 1843.17) - 0.57 * e(1843.39, 1853.89)
    : 0.29 -
      0.29 * e(1357.67, 1369.64) -
      0.22 * e(1372.27, 1385.29) +
      0.31 * e(1386.08, 1395.08) -
      0.09 * e(1401.21, 1419.81)
  const co = Math.cos(orbit),
    si = Math.sin(orbit)
  function at(x, y, z) {
    let u = 0.5 + (x - 0.5) * co + (y - 0.5) * si,
      v = 0.5 + (y - 0.5) * co - (x - 0.5) * si
    return [
      center + (662 * u + 306 * v - 484) * 1.147 * size,
      409 + (142 * u - 180 * v - 450 * z + 284) * 0.78 * size
    ]
  }
  function rule(a, b, col = W, w = 2, alpha = 1, p = 1) {
    seg(...at(...a), ...at(...b), col, w, p, alpha)
  }
  const r = review ? 1 : e(1356.59, 1360.79)
  const rGrid = review ? 1 : e(1357.73, 1363.67)
  const rTicks = review ? e(1828.97, 1830.2) * (1 - e(1876.98, 1878.14)) : e(1361.02, 1363.83)
  const depth = 0.32 * rGrid
  for (let i = 0; i < 7; i++) {
    let u = (i + 0.4) / 6.8
    rule([u, 0, 0], [u, 1, 0], C, 1.8, depth)
    rule([u, 1, 0], [u, 1, 1.13], C, 1.7, depth * 0.68)
    const [x, y] = at(u, 0, 0)
    label(String((i + 1) * 500), x - 7, y + 26, 25 - 2 * shrink, W, rTicks)
  }
  for (let j = 0; j < 5; j++) {
    let v = j / 4
    rule([0, v, 0], [1, v, 0], C, 1.8, depth)
    rule([0, v, 0], [0, v, 1.13], C, 1.7, depth * 0.68)
    const [x, y] = at(1, v, 0)
    label(String(j + 1), x + 23, y + 26, 25, W, rTicks)
  }
  for (let j = 0; j < 5; j++) {
    let z = j / 4
    rule([0, 0, z], [0, 1, z], C, 1.8, depth * 0.74)
    rule([0, 1, z], [1, 1, z], C, 1.8, depth * 0.74)
    const [x, y] = at(1, 1, z)
    label(String(100 + 100 * j), x + 18, y - 9, 26, W, rTicks, left)
  }
  rule([0, 0, 0], [1, 0, 0], W, 3, 1, r)
  rule([1, 0, 0], [1, 1, 0], W, 3, 1, r)
  rule([1, 1, 0], [1, 1, 1.13], W, 3, 1, r)
  const [x, y] = at(0.5, 0, 0),
    [b, d] = at(1, 0.5, 0),
    [u, v] = at(1, 1, 0.52)
  const fields = review ? 1 - e(1876.93, 1878.03) : e(1362.89, 1366.37) * (1 - e(1436.91, 1438.04))
  label('sq. ft.', x - 15, y + 91, 34, C, fields)
  label('bedrooms', b + 114, d + 92, 34, C, fields)
  scope(fields, () => {
    c.translate(u + 131, v)
    c.rotate(-PI * 0.5)
    label('price ($1000s)', 0, 0, 35, G)
  })
  const warp = review ? e(1844.69, 1849.69) * (1 - e(1851.37, 1854.67)) : 0
  const z = (u, v) =>
    planeZ(u, v) +
    warp *
      (0.125 * Math.sin((u + 0.28 * v) * PI * 3) * Math.sin(v * PI) +
        0.088 * Math.sin(u * PI * 4) * Math.cos(v * PI))
  // Rotate the geometry, including the surface and residual, in the same world.
  const face = review ? e(1831, 1834.42) : e(1369.27, 1373.79)
  const mark = review ? 0 : win(t, 1385.17, 1396.18, 1.72)
  const point = (p, back) => {
    const a = (review ? 1 : e(1362.3 + p.i * 0.053, 1364.41 + p.i * 0.053)) * (1 - 0.47 * warp)
    if (a < 0.001) return
    const [x, y] = at(p.u, p.v, p.z)
    const radius = (10 + 2 * size + (p.i === 45 ? 5 * mark : 0)) * a
    disk(x, y, radius + 1.6, K)
    disk(x, y, radius, p.i === 45 && mark > 0.28 ? Y : back ? C : B)
  }
  const upper = p => p.z >= z(p.u, p.v) || p.v > face
  for (let p of cloud) if (!upper(p)) point(p, true)
  function mesh(u, v) {
    return at(u, v, z(u, v))
  }
  if (face > 0.001) {
    const N = warp > 0 ? 28 : 1
    c.beginPath()
    let add = (u, v) => c.lineTo(...mesh(u, v))
    c.moveTo(...mesh(0, 0))
    for (let j = 1; j <= N; j++) add(j / N, 0)
    for (let j = 1; j <= N; j++) add(1, (j / N) * face)
    for (let j = 1; j <= N; j++) add(1 - j / N, face)
    for (let j = 1; j <= N; j++) add(0, (1 - j / N) * face)
    c.closePath()
    scope(0.47, () => {
      c.fillStyle = orange
      c.fill()
    })
    stroke(orange, 3)
    for (let i = 1; i < 11; i++) {
      c.beginPath()
      c.moveTo(...mesh(i / 11, 0))
      for (let j = 1; j <= N; j++) add(i / 11, (j / N) * face)
      stroke(orange, 1.64, 0.8)
    }
    for (let i = 1; i < 8; i++) {
      c.beginPath()
      c.moveTo(...mesh(0, (i / 8) * face))
      for (let j = 1; j <= N; j++) add(j / N, (i / 8) * face)
      stroke(orange, 1.64, 0.8)
    }
  }
  for (let p of cloud) if (upper(p)) point(p, false)
  if (!review)
    scope(mark, () => {
      const { u, v, z } = cloud[45]
      const [x, y] = at(u, v, z),
        [xx, yy] = mesh(u, v),
        [a, b] = at(u, v, 0)
      c.setLineDash([8, 10])
      seg(a, b, xx, yy, Y, 3.3, e(1387.57, 1390.45), 0.8)
      c.setLineDash([])
      disk(a, b, 9, Y, e(1387.33, 1388.7))
      line(x, y, xx, yy, Y, 5)
      disk(xx, yy, 10, K)
      ring(xx, yy, 10, Y, 3)
      seg(x - 9, y + 13, x - 123, y - 53, Y, 3, e(1385.17, 1386.99))
      label('error', x - 145, y - 56, 43, Y, e(1385.21, 1387.1), { ...it, ...right })
    })
  if (review) return
  const scale = win(t, 1398.3, 1410.64, 1.41)
  const choices = ['1k', '100k', '1m', '1b', '1t']
  const times = [1400.32, 1401.53, 1402.42, 1403.22, 1404.02, 1411.48]
  for (let j = 0; j < 5; j++) {
    put(
      choices[j],
      1432,
      405,
      62,
      t,
      times[j],
      j === 4 ? 1.23 : 0.65,
      scale * (1 - e(times[j + 1] - 0.19, times[j + 1] + 0.045))
    )
  }
  label('parameters', 1428, 543, 49, W, scale, it)
  scope(win(t, 1410.19, 1418.04, 1.16), () => {
    put('dd', 1428, 384, 82, t, 1410.54, 1.75)
    label('dimensions', 1428, 519, 51, C, 1, it)
  })
  paint('hyp', 1424, 373, 80, t, 1417.76, 0.55, 2.26)
  put('tt', 1424, 613, 84, t, 1421.16, 2.44)
}
// The red fitted line and scatter are the two-dimensional lot plot at 1450 s,
// relative to (700,142). Keep the two close observations at the bottom visible.
const sales = [
  [98, 293],
  [119, 292],
  [98, 335],
  [151, 349],
  [161, 342],
  [216, 282],
  [244, 325],
  [245, 356],
  [412, 37],
  [459, 127],
  [470, 334],
  [525, 106]
]
const fit = u => 344 - ((u - 98) * 203) / 427
function lotPlot(t, mode = 'main') {
  const e = (a, b) => E(t, a, b),
    end = mode === 'end'
  const x = 186,
    y = 175,
    w = 550,
    h = 467,
    dx = w / 470,
    dy = h / 350
  const ax = a => x + dx * (a - 76),
    by = b => y + dy * (b - 21)
  let intro = end ? e(1877.13, 1879.69) : e(1437.25, 1440.2)
  scope(intro, () => {
    line(x, y, x, y + h, W, 3)
    line(x, y + h, x + w, y + h, W, 3)
    for (let i = 0; i < 4; i++) {
      const u = ax(128 + 117 * i),
        v = by(317 - 79.5 * i)
      line(u, y + h, u, y + h + 9, W, 2)
      label(String(8000 + i * 2000), u, y + h + 34, 26, W)
      line(x - 8, v, x, v, W, 2)
      line(x, v, x + w, v, C, 1.3, 0.24)
      label(String(200000 + i * 50000), x - 18, v, 28, W, 1, right)
    }
    label('lot', x + w / 2, y + h + 98, 43, C, 1, it)
    label('price', x + 10, y - 59, 37, G, 1, it)
  })
  const sq = end ? 0 : win(t, 1503.95, 1517, 2.55) + win(t, 1540.33, 1549.93, 2.34)
  const hi = end ? 0 : win(t, 1490.53, 1515.42, 1.8) + win(t, 1545.95, 1550.4, 1.67)
  const err = end
    ? win(t, 1881.28, 1896.8, 1.8) + win(t, 1931, 1938.65, 2.12)
    : win(t, 1446.58, 1459.4, 2.32) + win(t, 1481.36, 1517.01, 2.11) + win(t, 1531.39, 1552, 2.29)
  const high = 8
  for (let [i, [a, b]] of sales.entries()) {
    const u = ax(a),
      v = by(b),
      z = by(fit(a)),
      mag = Math.abs(v - z),
      chosen = i === high
    const t0 = end ? 1878.81 : 1438.43
    let show = e(t0 + 0.08 * i, t0 + 1.46 + 0.08 * i)
    const fade = chosen ? 1 : 1 - 0.68 * hi
    const q = e(1534.3 + 0.46 * i, 1536.65 + 0.46 * i)
    if (sq > 0.001 && [high, 10].includes(i)) {
      const s = sq * (chosen ? 1 : q)
      const edge = mag * s
      const a = Math.min(z, v)
      scope(s, () => {
        box(u - edge, a, edge, mag, Y, 0.185)
        c.beginPath()
        c.rect(u - edge, a, edge, mag)
        stroke(Y, 3.8)
      })
    }
    seg(u, v, u, z, chosen ? Y : orange, chosen ? 5 : 3, err * show, fade)
    if (err > 0.01) disk(u, z, 6.5, chosen ? Y : C, err * fade)
    if (chosen) {
      ring(u, v, 21, Y, 3.7, hi)
      const stretch = win(t, 1490.32, 1498.1, 1.12)
      seg(u + 7, v + 17, u + 8, v + 33, red, 3, e(1490.65, 1491.22), stretch)
    }
  }
  const start = end ? 1881.39 : 1441.36
  seg(ax(98), by(fit(98)), ax(525), by(fit(525)), orange, 5, e(start, start + 3.13))
  for (let [i, [a, b]] of sales.entries()) {
    const t0 = end ? 1878.81 : 1438.43
    const size = 11.4 * e(t0 + 0.08 * i, t0 + 1.46 + 0.08 * i)
    const p = end ? 0 : pulse(t, 1533.31 + 0.39 * i, 2.11)
    if (size > 0.01) {
      disk(ax(a), by(b), size + 1.5 + 5 * p, K)
      disk(ax(a), by(b), size + 5 * p, p > 0.28 ? Y : B)
    }
  }
}
// Cost curves have no invented scale or data; square and absolute error share
// the same units on either side of zero. A moving tangent is purely geometric.
function penalty(t) {
  const e = (a, b) => E(t, a, b)
  const x = 457,
    y = 664,
    s = 264,
    h = 350
  const later = t > 1700
  const other = later ? win(t, 1780.21, 1786.15, 1.51) : win(t, 1574.61, 1583.68, 1.93)
  const tangent = later ? 0 : win(t, 1587.07, 1598.76, 1.89)
  const start = later ? 1762 : 1553
  const u = 1.04 * e(start, start + 3.1)
  const xx = a => x + s * a,
    yy = a => y - h * a * a
  line(x - 309, y, x + 309, y, W, 2.6)
  line(x, y + 13, x, y - 421, W, 2.6, 0.75)
  label('error', x + 263, y + 51, 36, W, 1, it)
  label('penalty', x - 34, y - 421, 39, Y, 1, { ...it, ...right })
  if (u > 0) {
    c.beginPath()
    c.moveTo(xx(-u), yy(u))
    c.quadraticCurveTo(x, y + h * u * u, xx(u), yy(u))
    stroke(Y, 5.5)
  }
  scope(other, () => {
    line(xx(-1), y - h, x, y, mint, 4.3)
    line(x, y, xx(1), y - h, mint, 4.3)
    put('abs', 450, 135, 55, t, later ? 1780.3 : 1574.75, 2.38)
  })
  scope(tangent, () => {
    const p = mix(-0.81, 0.75, e(1588.43, 1597.11))
    const a = xx(p),
      b = yy(p),
      slope = (-2 * h * p) / s
    line(a - 112, b - 112 * slope, a + 112, b + 112 * slope, C, 4.4)
    disk(a, b, 12, W)
    label('gradient', x, 135, 45, C, 1, it)
  })
  const mark = later ? win(t, 1765.92, 1789.64, 1.65) : win(t, 1556.83, 1574.42, 2.64)
  scope(mark, () => {
    const q = later ? 0.28 + 0.67 * e(1769.24, 1775.01) : 0.37 + 0.49 * e(1562.43, 1567.9)
    c.setLineDash([6, 9])
    line(xx(q), y, xx(q), yy(q), orange, 3.7)
    line(x, yy(q), xx(q), yy(q), orange, 3.7)
    c.setLineDash([])
    disk(xx(q), yy(q), 10, orange)
    if (later) {
      line(xx(0.28), y, xx(0.28), yy(0.28), Y, 3)
      disk(xx(0.28), yy(0.28), 8, Y)
    }
  })
}
function bell(t) {
  const e = (a, b) => E(t, a, b)
  const X = 450,
    Y0 = 647
  const p = e(1617.34, 1621.49)
  const q = e(1599.6, 1605.87)
  const v = 1 - e(1612.84, 1617.96)
  label('Gauss', X, 337, 72, W, q * v, it)
  label('least squares', X, 482, 52, Y, q * v, it)
  const r = e(1615.54, 1618.7)
  scope(r, () => {
    line(X - 320, Y0, X + 320, Y0, W, 3)
    c.beginPath()
    c.moveTo(X - 320, Y0)
    for (let i = 0; i <= 130; i++) {
      const a = 320 * (((2 * i) / 130) * p - 1)
      c.lineTo(X + a, Y0 - 322 * Math.exp((-a * a) / 19200))
    }
    stroke(C, 5.4)
    line(X, Y0, X, Y0 - 322, C, 1.6, p * 0.66)
    label('errors', X, 720, 42, W, 1, it)
    label('approximately normal', X, 196, 45, C, e(1619.44, 1622.24), it)
  })
}
function tradeoff(t) {
  const e = (a, b) => E(t, a, b)
  const mid = 450,
    s = win(t, 1647.28, 1657.16, 2.32)
  paint('hyp', mid, 394, 73, t, 1639.19, 0.56, 2.36)
  const move = e(1657.49, 1661.26)
  scope(s, () => {
    put('q', mid, 674, 93, t, 1650.07, 1.12)
  })
  label('computation', mid, 174, 53, Y, move, it)
  label('prediction', mid, 652, 53, G, e(1660.61, 1663.04), it)
  const z = e(1667.54, 1673.39)
  put('1t', mid, 781, 45, t, 1669.43, 2.51, win(t, 1669.43, 1677.68, 1.78))
  for (let sign of [-1, 1]) {
    const b = 409 + sign * 134
    ray(450, b, 450, b + sign * (35 + 18 * z), sign === 1 ? G : Y, 3.3, e(1660.52, 1663.45))
  }
}
function continuum(t) {
  const e = (a, b) => E(t, a, b)
  const x = 453,
    w = 555,
    left = x - w * 0.5,
    v = 419 - 106 * e(1732.3, 1734.63)
  const p = e(1716.82, 1724.72),
    d = win(t, 1732.51, 1748.97, 1.78)
  label('continuous', x, v - 114, 46, C, e(1722.41, 1725.85), it)
  put('cont', x, v + 102, 65, t, 1725.03, 2.6)
  seg(left, v, left + w, v, C, 5, p)
  const z = e(1725.81, 1733.31) + 0.24 * e(1744.95, 1751.17) - 0.59 * e(1751.17, 1757.33)
  disk(left + w * (0.1 + 0.6 * z), v, 15, Y, e(1723.83, 1726.38))
  scope(d, () => {
    label('discrete', x, 573, 46, P, 1, it)
    for (let i = 0; i < 10; i++) {
      const a = e(1732.78 + 0.18 * i, 1733.51 + 0.18 * i)
      disk(left + (i * w) / 9, 659, 10, P, a)
    }
    label('integer linear programming', x, 783, 39, W, win(t, 1736.49, 1744.09, 1.76), it)
  })
  label('parameter space', x, 629, 43, C, win(t, 1749.29, 1757.71, 1.64), it)
}
// Recreate the lecturer's red pen, including the awkward "Error" that he
// points out. Its short afterlife and the pause while it clears are deliberate.
const penError = [
  'M41 5 C25 -8 0 1 3 19 Q7 34 37 33 Q2 30 7 50 T47 54 M8 24 L31 23',
  'M52 53 Q51 12 56 36 Q69 12 78 28',
  'M81 55 L81 30 Q82 46 95 29 Q103 24 106 33',
  'M125 32 C103 22 101 59 129 52 Q140 51 124 32',
  'M143 53 L142 30 Q147 49 154 35 Q164 30 173 39'
]
function notes(t, x, y, s, a, b, z) {
  const e = (lo, hi) => E(t, lo, hi)
  const m = k => measure('loss:' + k, x, y, s)
  const J = m('J'),
    sum = m('sum'),
    half = m('half'),
    sq = m('sq'),
    l = m('l'),
    r = m('r')
  const arg = measure('arg:J', a, b, z),
    focus = measure('arg:arg', a, b, z)
  const showPen = 1 - e(1497.41, 1499.17)
  circleAround({ ...J, n: 2.7, dy: -4 }, e(1478.35, 1479.85), showPen, red, 18)
  circleAround({ ...J, x: J.x - 2, y: J.y + 4, n: 2.55, dy: -5 }, e(1479.71, 1480.76), showPen, red, 22)
  scope(showPen, () => {
    c.translate(sum.x, sum.y)
    const A = sum.w * 0.5 + 8,
      B = sum.h * 0.5 + 5
    trace(
      'M' +
        -A +
        ' ' +
        B +
        ' L' +
        (-A - 6) +
        ' ' +
        -B +
        ' Q0 ' +
        (-B - 8) +
        ' ' +
        A +
        ' ' +
        -B +
        ' L' +
        (A + 4) +
        ' ' +
        B +
        ' L' +
        (-A + 6) +
        ' ' +
        (B + 4),
      e(1481.23, 1484.3)
    )
  })
  const err = { x: (l.x + r.x) / 2, y: y - 10, w: r.x - l.x, h: s * 1.21 }
  seg(l.x, y + 46, r.x, y + 47, red, 4, e(1485.73, 1488.81), showPen)
  scope(showPen, () => {
    c.translate(err.x - 95, y + 66)
    c.rotate(-0.027)
    c.scale(0.94, 0.83)
    let n = clip((t - 1489.12) / 5.58) * 5
    for (let k = 0; k < penError.length; k++) trace(penError[k], n - k, red, 4.9)
  })
  const theta = win(t, 1514.6, 1521.46, 1.11)
  circleAround({ x: J.x + J.w * 0.21, y: J.y - 1, w: 36, h: 74 }, e(1514.71, 1515.51), theta, red, 5)
  circleAround({ x: arg.x + arg.w * 0.21, y: arg.y - 1, w: 39, h: 84 }, e(1515.49, 1516.67), theta, red, 5)
  const nn = win(t, 1528.34, 1533.25, 0.86)
  circleAround({ x: sum.x, y: sum.y - sum.h * 0.43 - 5, w: 48, h: 32 }, e(1529.02, 1530.29), nn, red, 8)
  const all = win(t, 1687.07, 1704.12, 1.29)
  circleAround({ ...arg, n: 2.8, dy: -3 }, e(1687.23, 1688.73), all, red, 15)
  circleAround({ ...arg, n: 2.75, dy: -5, y: arg.y - 3 }, e(1693.57, 1694.89), all, red, 16)
  // Numerator overwritten as on the projection; keep the spoken "twenty-five"
  // separate from any interpretation of a new coefficient.
  put('twenty', half.x - 66, half.y - 107, 60, t, 1689.39, 1.43, all)
  const cancel = win(t, 1696.38, 1704.29, 1.14)
  circleAround({ ...half, n: 3.23, dy: -1 }, e(1696.87, 1698.03), cancel)
  circleAround(sq, e(1698.43, 1699.62), cancel, red, 10)
  scope(cancel, () => {
    trace(
      'M' +
        sq.x +
        ' ' +
        (sq.y - 28) +
        ' C' +
        (sq.x - 70) +
        ' ' +
        (y - 270) +
        ' ' +
        (half.x + 39) +
        ' ' +
        (y - 273) +
        ' ' +
        half.x +
        ' ' +
        (half.y - half.h / 2 - 14),
      e(1699.63, 1701.06),
      red,
      4
    )
  })
  circleAround(
    { x: focus.x, y: focus.y + 45, w: 47, h: 52 },
    e(1726.28, 1727.67),
    win(t, 1725.44, 1734, 1.24),
    red,
    8
  )
  circleAround(
    { ...err, n: 3.95, dy: -4, h: s * 1.56 },
    e(1770.05, 1773.11),
    win(t, 1769.41, 1775.3, 0.92),
    red,
    17
  )
  circleAround(sq, e(1775.14, 1776.44), win(t, 1775.01, 1795.34, 1.14), red, 15)
}
function board(t) {
  const e = (a, b) => E(t, a, b)
  const gap = win(t, 1678.72, 1717.42, 3.41) + win(t, 1813.01, 1828.05, 3.03)
  const x = 1330 - 370 * gap,
    s = 74 + 9 * gap,
    y = 437,
    z = 80 + 9 * gap,
    b = 721
  const r = 1437.22

  const m = measure('hyp:h', 1325, 235, 77)
  // Let h_theta(x) itself move into the approximation, instead of replacing it.
  const q = e(1442.17, 1445.04)
  const u = measure('approx:h', 1324, 422, 99)
  const depart = e(1462.39, 1465.81),
    j = 1 - e(1465.02, 1465.68)
  const h = measure('loss:pred', x, y, s),
    yv = measure('loss:obs', x, y, s)
  const yu = measure('approx:y', 1324, 422, 99)
  paint('hyp', 1325, 235, 77, t, r, 0.44, 1.7, 1 - q, { h: 0 })
  put(
    'hyp:h',
    mix(mix(m.x, u.x, q), h.x - 18, depart),
    mix(mix(m.y, u.y, q), h.y, depart),
    mix(mix(77, 99, q), s, depart),
    t,
    r,
    1.79,
    j
  )
  put(
    'approx:y',
    mix(yu.x, yv.x - 15, depart),
    mix(yu.y, yv.y, depart),
    mix(99, s, depart),
    t,
    1444.76,
    1.46,
    j
  )
  paint('approx', 1324, 422, 99, t, 1442.74, 1.01, 1.46, 1 - e(1462.26, 1463.97), { h: 0, y: 0 })
  // The slide exposes the complete loss and argmin before the lecturer begins to
  // annotate individual terms. Use that interval for writing, not the Q&A.
  paint('loss', x, y, s, t, 1463.69, 0.52, 2.04, 1, { pred: 0, obs: 0 })
  put('loss:pred', h.x, h.y, s, t, 1465.52, 1.66)
  put('loss:obs', yv.x, yv.y, s, t, 1465.76, 1.64)
  paint('arg', x, b, z, t, 1471.61, 0.63, 1.92, 1 - e(1827.4, 1828.54))
  const two = win(t, 1504.4, 1511.7, 1.18) + win(t, 1567.11, 1577.36, 1.75) + win(t, 1583.16, 1588.31, 1.32)
  if (two > 0.001) {
    let k = measure('loss:sq', x, y, s)
    seg(k.x - 19, k.y + 33, k.x + 21, k.y + 32, Y, 4, e(1504.4, 1505.73), two)
  }
  notes(t, x, y, s, x, b, z)
  if (t < 1554) scope(1 - e(1550.27, 1553.28), () => lotPlot(t))
  if (t >= 1552 && t < 1601) scope(win(t, 1552, 1600.61, 2.18), () => penalty(t))
  if (t > 1598 && t < 1641) scope(win(t, 1598.15, 1640.43, 2.94), () => bell(t))
  if (t > 1637 && t < 1679) scope(win(t, 1637.94, 1678.91, 2.29), () => tradeoff(t))
  if (t > 1715 && t < 1763) scope(win(t, 1715.64, 1762.77, 2.36), () => continuum(t))
  if (t > 1760 && t < 1796) scope(win(t, 1760.38, 1795.21, 2.35), () => penalty(t))
  const end = win(t, 1793.49, 1813.98, 2.33)
  scope(end, () => {
    label('classification', 451, 257, 48, W, e(1794.41, 1795.61), it)
    label('softmax', 451, 459, 80, Y, e(1798.03, 1800.77), it)
    label('ChatGPT', 451, 689, 51, C, e(1806.45, 1809.25), it)
    ray(451, 625, 451, 523, C, 4, e(1809.8, 1812.31))
  })
}
function review(t) {
  const e = (a, b) => E(t, a, b)
  const x = 1426
  scope(win(t, 1827.87, 1879.54, 2.33), () => {
    plane(t, true)
    const m = e(1851.52, 1855.58)
    scope(m, () => {
      paint('hyp', x, 274, 74, t, 1852.32, 0.32, 2.18)
      put('theta', x - 220, 514, 77, t, 1855.42, 1.48)
      put('xn', x - 220, 637, 77, t, 1856.56, 1.48)
      label('parameters', x - 126, 514, 46, Y, e(1856.71, 1858.22), { ...it, ...left })
      label('features', x - 126, 637, 46, C, e(1857.19, 1859.02), { ...it, ...left })
    })
  })
  if (t > 1876)
    scope(1 - e(1940.84, 1943.94), () => {
      lotPlot(t, 'end')
      const move = e(1886.29, 1894.33)
      paint('approx', 1331, 425 - 189 * move, 103, t, 1880.39, 0.73, 2.64)
      label('training set', 1334, 389, 51, W, e(1890.66, 1893.04), it)
      const q = e(1896.84, 1900.67),
        fail = win(t, 1909.22, 1927.44, 3.18)
      label('real world', 1334, 741, 51, G, q * (1 - win(t, 1909.22, 1927.44, 1.63)), it)
      label('test', 1334, 741, 51, C, win(t, 1910.64, 1926.02, 1.76), it)
      scope(q, () => {
        const intact = 1 - fail
        ray(1333, 448, 1333, 657, W, 4.3, intact, 1 - fail)
        scope(fail, () => {
          line(1333, 448, 1333, 504, red, 4.3)
          line(1333, 608, 1333, 653, red, 4.3)
          line(1307, 530, 1359, 582, red, 5.4)
          line(1359, 530, 1307, 582, red, 5.4)
        })
        put('q', 1444, 537, 77, t, 1900.82, 1.34, 1 - 0.67 * fail)
      })
    })
  scope(e(1941.32, 1943.62), () => {
    put('J', 960, 345, 116, t, 1941.46, 2.04)
    label('regression', 592, 640, 55, C, e(1945.57, 1948.56), it)
    label('classification', 1324, 640, 55, G, e(1949.45, 1952.44), it)
  })
}
