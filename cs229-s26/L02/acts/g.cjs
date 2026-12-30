'use strict'
// CS229 Spring 2026 L02 g. Clock is the uncut class recording.
// The slide at 3944.95 s is the source for both axes, levels and paths.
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
  tex,
  book,
  slot,
  scope,
  stroke,
  disk,
  line,
  grad,
  ring,
  curve,
  beam,
  tip,
  brace,
  write,
  label,
  box,
  arrow
} = require('../../core/stage.cjs')
const { Path2D } = require('@napi-rs/canvas')
const { PI, sin, cos, max, min, sqrt } = Math,
  tau = PI * 2
const coral = '#FF6952',
  mint = '#48E6A2',
  blue = '#407DFF',
  ice = '#7FDBFB'
const sat = x => min(1, max(0, x))
const tag = (cls, s) => '\\class{' + cls + '}{' + s + '}'
const rule = [
  ['lead', T`\theta^{(t+1)}=\theta^{(t)}-`, W],
  ['rate', T`\alpha_B`, Y],
  ['sum', T`\sum_{j\in B}`, G],
  ['error', T`\big(h_\theta(x^{(j)})-y^{(j)}\big)`, C],
  ['x', T`x^{(j)}`, W]
]
async function init() {
  await prep(
    'gup',
    rule.map(([id, s]) => tag(id, s)).join(''),
    Object.fromEntries(rule.map(([id, s, col]) => [id, col]))
  )
  for (const [id, s, col] of [
    ['loss', T`J(\theta)=\frac12\sum_{i=1}^{n}\big(h_\theta(x^{(i)})-y^{(i)}\big)^2`, W],
    ['min', T`\theta=\underset{\theta}{\operatorname{argmin}}\,J(\theta)`, Y],
    ['predict', T`h_\theta(x)`, C],
    ['a', T`\alpha`, Y],
    ['n', T`\frac1n`, C],
    ['b', T`\frac1{|B|}`, G],
    ['whole', T`B=\{1,\ldots,n\}`, G],
    ['0', '0', W],
    ['4', '4', W],
    ['l', '-4', W],
    ['h', T`\theta_0`, ice],
    ['v', T`\theta_1`, ice],
    [
      'X',
      T`X=\begin{pmatrix}(x^{(1)})^T\\(x^{(2)})^T\\\vdots\\(x^{(n)})^T\end{pmatrix}\in\mathbb R^{n\times(d+1)}`,
      C
    ],
    ['y', T`y=\begin{pmatrix}y^{(1)}\\y^{(2)}\\\vdots\\y^{(n)}\end{pmatrix}\in\mathbb R^n`, Y],
    ['two', '2', Y]
  ])
    await prep('g' + id, s, col)
  // The Write outline for each tall delimiter is joined in core/matrix.cjs.
}
function dot(x, y, col, r = 8, a = 1) {
  disk(x, y, r + 3, K, a)
  disk(x, y, r, col, a)
}
function flow(q, col, p, a = 1, w = 4) {
  if (p <= 0.001 || a < 0.001) return
  curve(q, col, w, a, p * 0.99)
  tip(q, col, 18, a * min(1, p * 7), p)
}
function update(t, y, s, a = 1, start = 0) {
  scope(a, () => {
    for (const [i, [key]] of rule.entries()) {
      const id = 'gup:' + key,
        [u, v] = slot(id, 960, y, s),
        on = start + i * 0.53
      write(id, u, v, s, t, on, on + 1.2)
    }
  })
}
function network(x, y, t, grow) {
  const cols = 5,
    ns = [3, 4, 5, 4, 3],
    layers = []
  for (let i = 0; i < cols; i++) {
    const n = ns[i]
    const coords = []
    for (let j = 0; j < n; j++) {
      const p = i === 0 || i === 4 ? 1 : grow
      coords.push([x + (i - 2) * (132 + 61 * grow), y + (j - (n - 1) / 2) * (48 + 17 * grow), p])
    }
    layers.push(coords)
  }
  for (let i = 0; i < 4; i++)
    for (const [u, v] of layers[i])
      for (const [X, V] of layers[i + 1]) {
        const hot = pulse(t, 3902 + i * 0.79, 1.8) + pulse(t, 3906.1 + i * 0.65, 1.5)
        line(u, v, X, V, hot > 0.7 ? Y : C, 2 + hot * 2, 0.57 * grow)
      }
  layers.forEach((layer, i) => layer.forEach(([u, v, p]) => dot(u, v, [C, B, L, G, Y][i], 14, p)))
}
function beginning(t) {
  const drop = E(t, 3857.1, 3860.8),
    raise = E(t, 3891.68, 3895.28),
    reset = E(t, 3909.02, 3912.07)
  const y = 433 - 205 * drop - 50 * raise + 81 * reset,
    s = 76 - 4 * raise
  update(t, y, s)
  const add = win(t, 3858.71, 3892.41, 1.64)
  scope(add, () => {
    const dx = E(t, 3874.38, 3878.34)
    write('gloss', 960 - 329 * dx, 556, 80 - 15 * dx, t, 3858.91, 3862.76)
    const u = E(t, 3878.63, 3881.67)
    label('classification', 1481, 556, 52, Y, E(t, 3875.11, 3877.92))
    flow(
      [
        [1087, 551],
        [1139, 540],
        [1208, 535],
        [1275, 550]
      ],
      Y,
      u
    )
    const [ex, ey] = slot('gup:error', 960, y, s)
    const w = book.get('gup:error').w * s
    brace(ex, ey + 68, w, 51, C, win(t, 3862.23, 3871.75, 0.83))
  })
  scope(win(t, 3894.38, 3910.55, 1), () => {
    const [rx, ry] = slot('gup:rate', 960, y, s),
      [bx, by] = slot('gup:sum', 960, y, s)
    label('learning rate', rx - 205, 374, 43, Y, E(t, 3898.27, 3899.23))
    label('batch size', bx + 155, 374, 43, G, E(t, 3896.3, 3897.8))
    arrow(rx - 125, 326, rx, ry + 50, Y, 4, E(t, 3898.24, 3899.48))
    arrow(bx + 110, 326, bx + 52, by + 86, G, 4, E(t, 3896.68, 3898.07))
    scope(E(t, 3900.78, 3902.13), () => network(960, 632, t, E(t, 3901, 3903.16)))
  })
  scope(E(t, 3911.91, 3913.58), () => {
    const [x, Y0] = slot('gup:rate', 960, y, s)
    const z = E(t, 3922.32, 3926.12)
    const a = 1 - E(z, 0.62, 1)
    write('gn', mix(673, x, z), mix(587, Y0 + 87, z), mix(111, 57, z), t, 3913.29, 3915.26, a)
    write(
      'gb',
      mix(1242, x, z),
      mix(587, Y0 + 87, z) + 114 * Math.sin(Math.PI * z),
      mix(111, 57, z),
      t,
      3916.39,
      3919.49,
      a
    )
    const active = win(t, 3919.12, 3926.74, 0.6)
    line(x - 44, Y0 + 47, x + 44, Y0 + 47, Y, 4, active)
    write('gwhole', 960, 581, 77, t, 3926.18, 3929.56)
  })
}
// The centers and source scale below are measured on the original 1920px frame.
// Near the end, points on the stochastic path overlap. Only follow visible
// segments. Do not invent unseen samples or claim an exact order at crossings.
const stochastic = [
  [1575, 241],
  [1350, 252],
  [1326, 270],
  [1331, 283],
  [1323, 278],
  [1308, 297],
  [1326, 306],
  [1322, 309],
  [1316, 314],
  [1313, 321],
  [1316, 315],
  [1299, 326],
  [1321, 354],
  [1321, 347],
  [1326, 332],
  [1308, 336],
  [1327, 354],
  [1343, 366],
  [1351, 365],
  [1342, 384],
  [1302, 385],
  [1305, 388],
  [1339, 370],
  [1320, 398],
  [1316, 395],
  [1295, 401],
  [1328, 401],
  [1338, 411],
  [1325, 426],
  [1326, 409],
  [1312, 425],
  [1300, 417],
  [1315, 418],
  [1304, 401],
  [1314, 406],
  [1321, 405],
  [1336, 410],
  [1324, 427]
].map(([x, y]) => [(x - 1320) / 63.75, (435 - y) / 48.5])
stochastic[0] = [4, 4]
const batch = Array.from({ length: 76 }, (_, i) => [4 * 0.2 ** i, 4 * 0.92 ** i])
const colors = [
  '#8BEAD6',
  '#59D7E0',
  '#41BAD9',
  '#3AA9FF',
  '#428DEC',
  '#486BE6',
  '#525ED5',
  '#6959DF',
  '#835AD9',
  '#9E61DE',
  '#AE69E0',
  '#BE76F9',
  '#D58EEE'
]
const toXY = (x, y, sx, sy) => p => [x + sx * p[0], y - sy * p[1]]
function pathOf(points, to, p, col, w = 4, marks = false) {
  if (p < 0.0001) return
  const end = (points.length - 1) * sat(p)
  c.beginPath()
  c.moveTo(...to(points[0]))
  for (let i = 1; i <= Math.ceil(end); i++) {
    const q = arc(points[i - 1], points[i], sat(end - i + 1))
    c.lineTo(...to(q))
  }
  stroke(col, w)
  if (marks) for (let i = 0; i <= end; i++) disk(...to(points[i]), 4.8, col)
}
function star(x, y) {
  c.beginPath()
  for (let i = 0; i < 10; i++) {
    const a = -PI / 2 + (i * PI) / 5,
      r = i % 2 ? 8 : 19
    const p = [x + r * cos(a), y + r * sin(a)]
    i ? c.lineTo(...p) : c.moveTo(...p)
  }
  c.closePath()
  stroke(K, 6)
  c.fillStyle = W
  c.fill()
}
function ellipses(x, y, sx, sy, h1 = 0, h2 = 0) {
  for (let i = 12; i >= 1; i--) {
    const r = sqrt(2 * i)
    const active = i === 1 ? h1 : i === 2 ? h2 : 0
    c.beginPath()
    c.ellipse(x, y, sx * r, sy * r * sqrt(10), 0, 0, tau)
    stroke(active > 0.22 ? Y : colors[i - 1], 2.65 + 4.61 * active, 0.91)
  }
}
function axes(t, x, y, sx, sy, start) {
  const t0 = start
  const x0 = x - 5 * sx,
    y0 = y + 5 * sy
  line(x0, y0, x + 5 * sx, y0, W, 3)
  line(x0, y0, x0, y - 5 * sy, W, 3)
  for (const v of [-4, 0, 4]) {
    const id = v === -4 ? 'gl' : 'g' + v
    line(x + v * sx, y0, x + v * sx, y0 + 10, W, 3)
    write(id, x + v * sx, y0 + 38, 35, t, t0 + 0.34, t0 + 1.51)
    line(x0, y - v * sy, x0 - 10, y - v * sy, W, 3)
    write(id, x0 - 42, y - v * sy, 35, t, t0 + 0.34, t0 + 1.51)
  }
  write('gh', x, y0 + 94, 48, t, t0 + 0.74, t0 + 2.15)
  write('gv', x0 - 100, y, 48, t, t0 + 0.74, t0 + 2.15)
}
function clip(x, y, w, h, draw) {
  c.save()
  c.beginPath()
  c.rect(x - w / 2, y - h / 2, w, h)
  c.clip()
  draw()
  c.restore()
}
// The source's level sets have horizontal and vertical semiaxes in ratio
// 1:sqrt(10). Raise their level into height and tilt the orthographic camera.
// Each strip is projected in 3D, painted back to front, then stroked in place.
function lift(x, y, sx, sy, p, t, rough = 0) {
  const radius = 2.08
  const ux = mix(sx, 154, p),
    uy = mix(sy, 47, p),
    angle = 0.96 * p
  const base = y + 205 * p
  const projection = (u, v) => {
    const height = (u * u + (v * v) / 10) / radius ** 2
    const ripple = rough * 0.24 * (sin(3.5 * u + 1.6 * v) * cos(2.5 * u - 0.46 * v))
    return [x + u * ux, base - v * uy * cos(angle) - p * 328 * (height + ripple)]
  }
  const angleX = 26,
    steps = 17
  for (let j = 0; j < steps; j++) {
    const v0 = radius * sqrt(10) * cos((PI * j) / steps)
    const v1 = radius * sqrt(10) * cos((PI * (j + 1)) / steps)
    const row = (v, i) => {
      const d = sqrt(max(0, radius * radius - (v * v) / 10))
      return projection(d * ((2 * i) / angleX - 1), v)
    }
    const tone = grad(x - 299, y, x + 296, y, '#4963ED', '#23BCC5')
    for (let i = 0; i < angleX; i++) {
      const q = [row(v0, i), row(v0, i + 1), row(v1, i + 1), row(v1, i)]
      c.beginPath()
      c.moveTo(...q[0])
      c.lineTo(...q[1])
      c.lineTo(...q[2])
      c.lineTo(...q[3])
      c.closePath()
      c.fillStyle = tone
      c.fill()
      const dark = 0.12 + (0.31 * j) / steps
      c.fillStyle = 'rgba(0,13,53,' + dark + ')'
      c.fill()
      stroke('#4DB2F5', 1.2, 0.68)
    }
  }
  for (let i = 1; i <= 5; i++) {
    const u = radius * sqrt(i / 5)
    c.beginPath()
    for (let k = 0; k <= 90; k++) {
      const a = (k * tau) / 90
      const z = projection(u * cos(a), u * sqrt(10) * sin(a))
      if (k === 0) c.moveTo(...z)
      else c.lineTo(...z)
    }
    const h = i === 2 ? win(t, 3974.36, 3981.1) : i === 4 ? win(t, 3978.46, 3982.4) : 0
    stroke(h > 0.3 ? Y : C, 2.6 + 3 * h)
  }
}
function chart(t, i) {
  const x = i ? 1425 : 551,
    y = 435,
    sx = 65,
    sy = 55
  const zoom = i ? win(t, 3996.12, 4023.99, 1.81) : 0
  const lift1 = i ? 0 : win(t, 3971.79, 3983.59, 1.48)
  const lift2 = i ? 0 : win(t, 4026.36, 4036.68, 1.43)
  const p = max(lift1, lift2)
  const to = toXY(x, y + 120 * zoom, sx * (1 + 5.7 * zoom), sy * (1 + 5.7 * zoom))
  const z = E(t, 3933.81, 3936.09)
  const title = i ? 'Stochastic GD' : 'Batch gradient descent'
  const focus = win(t, i ? 4042 : 4036.67, i ? 4055.94 : 4042, 0.58)
  label(title, x, 80, 49, i ? Y : C, 1 - E(p, 0, 0.28))
  if (focus > 0) line(x - 172, 119, x + 172, 119, i ? Y : C, 4, focus)
  scope(z * (1 - p), () => {
    clip(x, y, 10 * sx, 10 * sy, () => {
      ellipses(
        x,
        y + 120 * zoom,
        sx * (1 + 5.7 * zoom),
        sy * (1 + 5.7 * zoom),
        i ? 0 : win(t, 3950.83, 3964.62),
        0
      )
      const points = i ? stochastic : batch
      const anim = i ? win(t, 3989.16, 3996.38, 0.5) : win(t, 3982.91, 3989.18, 0.55)
      const track = i ? E(t, 3989.62, 3995.94) : E(t, 3983.36, 3987.76)
      const col = i ? Y : coral
      const map = to
      const a = E(t, 3935.9, 3941.47)
      scope(1 - 0.69 * anim, () => pathOf(points, map, a, col, 4, i === 1))
      if (anim > 0.001) scope(anim, () => pathOf(points, map, track, col, 6, i === 1))
      if (i && t > 4003) {
        const tail = stochastic.slice(23),
          n = max(1, Math.floor(tail.length * E(t, 4005.38, 4009.99)))
        const mean = [0, 1].map(j => tail.slice(0, n).reduce((s, p) => s + p[j], 0) / n)
        scope(win(t, 4005.42, 4015.8), () => {
          for (const p of tail.slice(0, n)) line(...map(p), ...map(mean), mint, 2)
          dot(...map(mean), mint, 12)
        })
      }
      if (focus > 0)
        scope(focus, () => pathOf(points, map, E(t, i ? 4043 : 4036.85, i ? 4048 : 4041.95), W, 5))
      dot(...map([4, 4]), mint, 11)
      star(...map([0, 0]))
      if (i) ring(x, y - 14, 217, ice, 3, win(t, 3998.11, 4005.23), E(t, 3998.26, 3999.91))
      if (i === 0) ring(x, y, 37, W, 4, win(t, 3987.32, 3995.78), E(t, 3987.71, 3988.84))
    })
    scope(1 - zoom, () => axes(t, x, y, sx, sy, 3934.17))
    scope(win(t, 3936.37, 3949.72, 1), () => {
      // Keep type inside the first contour or outside the chart.
      label('start', x + 394, y - 220, 36, mint)
      arrow(x + 343, y - 220, x + 281, y - 220, mint, 3, 1, 12)
      label('optimum', x, y + 98, 36, W)
      arrow(x, y + 65, x, y + 25, W, 3, 1, 12)
    })
    if (!i) label('equal loss', x + 207, 811, 43, Y, win(t, 3951.1, 3964.7))
    else {
      label('averaging the iterates', x, 785, 42, mint, win(t, 4004.45, 4015.1))
      write('ga', x, 791, 74, t, 4019.82, 4021.12, 1 - E(t, 4022.02, 4022.79))
      flow(
        [
          [x + 43, 792],
          [x + 166, 779],
          [x + 251, 591],
          [x + 148, 401]
        ],
        Y,
        E(t, 4020.15, 4021.3),
        win(t, 4019.9, 4022.16, 0.32)
      )
    }
  })
  scope(p, () => lift(x, y, sx, sy, p, t, win(t, 4031.89, 4036, 1.27)))
}
function compare(t) {
  chart(t, 0)
  chart(t, 1)
}

function batchDots(t, y) {
  const choose = E(t, 4086.9, 4089.88),
    random = E(t, 4102.26, 4104.38)
  const adjust = win(t, 4108.22, 4114.72),
    shrink = win(t, 4109.1, 4111.51)
  const cutoff = 11 + 14 * adjust - 21 * shrink
  const span = 61 + 8 * E(t, 4091, 4094.27)
  const all = E(t, 4068.41, 4072.94)
  for (let i = 0; i < 80; i++) {
    const j = i % 16,
      k = Math.floor(i / 16)
    const x0 = 960 + span * (j - 7.5),
      y0 = y + (k - 2) * 59
    const first = (i * 31 + 18) % 80,
      second = (i * 17 + 63) % 80
    const only = E(choose, 0, 0.83)
    const select = mix(1, mix(Number(first < 10), E(cutoff, second - 0.52, second + 0.52), random), only)
    const a = E(all * 90, i, i + 10)
    const r = 10 + 6 * select
    dot(x0, y0, select > 0.5 ? mint : blue, r, a * (0.55 + 0.45 * select))
    if (select > 0.5) ring(x0, y0, r + 6, Y, 2.8, select * only)
  }
  write('gwhole', 960, y + 235, 58, t, 4073.6, 4075.71, win(t, 4073.23, 4087.14))
  label('a batch', 960, y + 230, 48, mint, win(t, 4087.09, 4097.83))
  label('stochastic gradient descent', 960, y + 230, 49, W, win(t, 4097.88, 4101.97))
  label('at random', 960, y + 230, 47, Y, win(t, 4102.04, 4106.5))
}
function recap(t) {
  const rise = E(t, 4066.97, 4069.68)
  const again = E(t, 4076.21, 4078.85)
  const clear = E(t, 4120.37, 4122.71)
  scope(1 - again, () => {
    write('gmin', 960, 494, 88, t, 4059.28, 4063.76, 1 - rise)
    write('gloss', 960, 292 - 88 * rise, 85, t, 4062.85, 4066.52)
    write('gpredict', 960, 694, 85, t, 4063.95, 4065.77, 1 - rise)
  })
  update(t, 209, 75, 1 - clear, 4078.89)
  scope(1 - clear, () => batchDots(t, 562))
  scope(E(t, 4121.29, 4122.92), () => {
    const x = 960,
      y = 476
    clip(x, y, 990, 644, () => ellipses(x, y, 101, 76))
    const to = toXY(x, y, 101, 76)
    pathOf(batch, to, E(t, 4121.16, 4125.14), coral, 5)
    dot(...to([4, 4]), mint, 12)
    star(x, y)
    pathOf(stochastic, to, E(t, 4126.3, 4130.48), Y, 4, true)
    label('optimum', x, y + 59, 42, W, E(t, 4124.23, 4125.88))
  })
}
// Revisit the same end of the SGD trace during the interruption. The visual
// follows the question instead of proposing a numerical stopping criterion.
function question(t) {
  const zoom = E(t, 4136.97, 4142.33) * (1 - E(t, 4176.28, 4180.18))
  const pivot = E(t, 4149.77, 4153.32)
  const x = 960 - 399 * pivot,
    y = 476 + 101 * zoom
  const sx = mix(101, 559, zoom) * (1 - 0.34 * pivot)
  const sy = mix(76, 408, zoom) * (1 - 0.27 * pivot)
  const to = toXY(x, y, sx, sy)
  const convex = E(t, 4176.69, 4180.07)
  const rough = E(t, 4194.24, 4197.63)
  scope(1 - convex, () => {
    clip(x, 475, 990 - 205 * pivot, 644, () => {
      ellipses(x, y, sx, sy)
      pathOf(batch, to, 1, coral, 5)
      dot(...to([4, 4]), mint, 12)
      pathOf(stochastic, to, 1, Y, 4, true)
      star(x, y)
    })
    label('optimum', x, y + 59, 42, W, 1 - zoom)
  })
  // A color change within one network illustrates the lecturer's "turns on".
  // There is no made-up task, loss trace or success threshold.
  const on = E(t, 4158.42, 4160.28)
  scope(win(t, 4151.83, 4175.81, 1), () => {
    const layers = [
      [3, 1190],
      [4, 1408],
      [3, 1624]
    ]
    for (let i = 0; i < 2; i++) {
      const [m, u] = layers[i],
        [n, v] = layers[i + 1]
      for (let j = 0; j < m; j++)
        for (let k = 0; k < n; k++) {
          const a = [u, 456 + 110 * (j - (m - 1) / 2)],
            b = [v, 456 + 110 * (k - (n - 1) / 2)]
          const hot =
            (i === 0 && j === 1 && (k === 1 || k === 2)) || (i === 1 && k === 0 && (j === 1 || j === 2))
          line(...a, ...b, hot && on > 0.65 ? Y : blue, 3 + 4 * hot * on, 0.89)
        }
    }
    layers.forEach(([n, u], i) => {
      for (let k = 0; k < n; k++) {
        const hot = (i === 0 && k === 1) || (i === 1 && (k === 1 || k === 2)) || (i === 2 && k === 0)
        dot(u, 456 + 110 * (k - (n - 1) / 2), hot && on > 0.65 ? Y : C, 19 + on * hot * 6)
      }
    })
    label('capability', 1408, 754, 46, Y, on)
  })
  scope(convex, () => {
    lift(x, 478, 65, 55, 1, t, rough)
    const p = E(t, 4184.82, 4187.71)
    line(x, 683, x + 172 * p, 683, Y, 4, p * (1 - rough))
    line(x + 172, 683, x + 172, 589, Y, 4, p * (1 - rough))
    point3(x, 683, 1 - rough)
    point3(x + 172, 589, p * (1 - rough))
    label('generalized linear models', 1388, 456, 54, C, E(t, 4181.66, 4183.15) * (1 - rough))
    label('convex', 1388, 327, 46, mint, (1 - rough) * E(t, 4179.94, 4181.76))
    label('neural nets', 1388, 397, 53, C, rough)
    label('unsupervised learning', 1388, 515, 48, C, E(t, 4198.87, 4200.56))
  })
}
function point3(x, y, a) {
  dot(x, y, Y, 9, a)
}
// The instructor's own two time spans (two days, two months) are distinct.
function budget(t) {
  const days = E(t, 4209.29, 4211.09)
  const hold = win(t, 4203.88, 4217.02, 0.81)
  scope(hold, () => {
    const x = 960 - 354 * days,
      y = 421
    // Reuse an observed training path instead of synthesizing an experiment.
    const q = toXY(x, y + 170, 92, 101)
    const progress = E(t, 4204.14, 4214.1)
    clip(x, y, 805, 591, () => {
      ellipses(x, y + 170, 92, 101)
      pathOf(stochastic, q, progress, Y, 5, true)
      star(x, y + 170)
    })
    label('Weights & Biases', x, 802, 44, W, E(t, 4206.53, 4208.41))
    write('gtwo', 1252, 432, 103, t, 4209.86, 4210.65)
    label('more days', 1480, 432, 75, Y, days)
  })
  scope(win(t, 4216.29, 4241.91, 0.98), () => {
    const t0 = E(t, 4221.98, 4224.67),
      len = 884
    label('GPUs', 960, 248, 55, C)
    for (let i = 0; i < 8; i++) {
      const x = 960 + 116 * (i - 3.5)
      const height = 117
      for (const d of [-1, 1])
        for (let j = -3; j <= 3; j++)
          line(x + j * 11, 447 + d * (height / 2 - 4), x + j * 11, 447 + d * (height / 2 + 13), C, 4)
      box(x - 48, 447 - height / 2, 96, height, C, 0.68, 4)
      for (let j = 0; j < 4; j++)
        for (let k = 0; k < 5; k++) {
          const a = E(t, 4228.37 + i * 0.51 + j * 0.12, 4229.11 + i * 0.51 + j * 0.12)
          box(x - 37 + j * 19, 400 + k * 19, 16, 16, a > 0.6 ? mint : '#084A73', 1, 1)
        }
    }
    brace(960, 567, len, 62, Y, t0)
    write('gtwo', 852, 706, 81, t, 4222.65, 4223.68)
    label('months', 1000, 706, 63, Y, t0)
  })
  scope(win(t, 4239.61, 4250.52, 0.74), () => {
    const p = E(t, 4244.33, 4246.08)
    const settle = E(t, 4241.72, 4243.3)
    label('“the same demo”', 960, 127 + 304 * settle - 101 * p, 78, C, E(t, 4240.79, 4241.84))
    label('“now stuff works”', 960, 566, 77, mint, p)
    curve(
      [
        [661, 642],
        [786, 620],
        [1060, 665],
        [1259, 621]
      ],
      mint,
      5,
      1,
      E(t, 4245.16, 4246.37)
    )
  })
}
function normal(t) {
  const move = E(t, 4266.52, 4269.85)
  write('gloss', 960, 396 - 241 * move, 84 - 12 * move, t, 4250.12, 4254.21)
  label('normal equations', 960, 642, 56, Y, win(t, 4257.48, 4267.92, 1.3))
  write('gX', 617, 519, 72, t, 4269.01, 4273.54)
  write('gy', 1416, 519, 72, t, 4272.53, 4275.71)
  label('rank', 723, 805, 47, C, E(t, 4276.38, 4277.71))
  label('inverses', 1160, 805, 47, Y, E(t, 4277.63, 4279.81))
}
function draw(t) {
  if (t < 3934.4) scope(1 - E(t, 3932.73, 3934.36), () => beginning(t))
  if (t > 3933 && t < 4060) scope(win(t, 3933.41, 4059.81, 0.95), () => compare(t))
  if (t > 4059 && t < 4134.4) scope(E(t, 4059, 4060.14), () => recap(t))
  if (t >= 4134.4 && t < 4205.26) scope(1 - E(t, 4202.91, 4205.24), () => question(t))
  if (t > 4203 && t < 4251) budget(t)
  if (t > 4250) normal(t)
}
module.exports = { init, draw }
