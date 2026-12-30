'use strict'
// Absolute time on the Spring 2026 master. Poses are illustrative, not logged MuJoCo state.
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
  scope,
  stroke,
  disk,
  line,
  grad,
  ring,
  node,
  path,
  bez,
  curve,
  beam,
  tip,
  brace,
  write,
  label: paint,
  box,
  arrow
} = require('../../core/stage.cjs')
const { sin, cos, PI, sqrt, max, min, abs } = Math,
  TAU = PI * 2
const serif = { italic: true },
  left = { align: 'left' },
  right = { align: 'right' }
// Text leaves its position completely before another phrase takes over.
function label(str, x, y, size, col = W, a = 1, opt = {}) {
  const g = c.globalAlpha
  if (g * a <= 0.5) return
  paint(str, x, y, size, col, E(g * a, 0.5, 1) / g, opt)
}
// Single-line letter skeletons. The i, e and n retain the E08 take's
// proportions. Each pen lift stays visible as Write runs along the contour.
const { Path2D } = require('@napi-rs/canvas')
const strokes = {
  ' ': [28, ''],
  I: [46, 'M8 6Q25 6 47 3 M29 7Q24 50 18 75 M2 77Q21 74 40 73'],
  "'": [17, 'M9 2Q10 9 5 18'],
  m: [73, 'M9 34 L4 75 C22 24 39 19 31 56 L28 75 C44 25 66 16 60 53 Q54 85 69 68'],
  t: [38, 'M23 8C9 51 2 94 32 68 M2 36Q19 33 37 34'],
  h: [50, 'M19 1Q10 32 4 75 C20 31 44 21 38 53 Q32 81 48 68'],
  i: [24, 'M10 36 Q3 74 10 74 Q15 76 21 68 M13 14 L14 11'],
  n: [50, 'M10 34 L4 75 C16 33 46 15 39 50 Q32 87 48 67'],
  k: [51, 'M18 1Q10 32 4 75 M40 33C33 46 18 49 9 56 C28 54 28 81 48 71'],
  g: [49, 'M39 41C20 8 -6 72 11 74Q31 80 41 34 C39 72 24 123 3 106 Q-6 100 13 91L50 70'],
  o: [46, 'M30 35C17 16 -10 75 16 75C41 75 46 21 25 37Q25 50 46 45'],
  d: [52, 'M39 44 C22 13 -7 69 12 75 Q34 79 50 1 Q24 98 50 67'],
  e: [48, 'M5 55 C20 55 41 45 35 36 C27 25 5 39 5 59 C5 80 27 79 44 63'],
  x: [46, 'M9 35Q17 42 39 75 M39 36Q31 43 5 75'],
  '?': [42, 'M5 18 C18 -15 61 7 30 33 Q13 49 14 56 M11 74L12 72']
}
for (const l of Object.values(strokes)) if (l[1]) l[2] = new Path2D(l[1])
function hand(text, x, y, s, t, a, b, col) {
  if (t <= a) return
  const total = [...text].reduce((acc, l) => acc + strokes[l][0] + 4, 0)
  c.save()
  c.translate(x - (total * s) / 2, y - 38 * s)
  c.scale(s, s)
  c.transform(1, 0, -0.08, 1, 0, 0)
  c.strokeStyle = col
  c.lineWidth = 6
  let clock = ((t - a) / (b - a)) * total
  for (const l of text) {
    if (clock <= 0) break
    const [step, d, p] = strokes[l]
    if (p) c.stroke(clock > step ? p : new Path2D(d).trim(0, clock / step, false))
    c.translate(step + 4, 0)
    clock -= step + 4
  }
  c.restore()
}
async function init() {
  for (const n of [10, 20, 80, 210]) await prep('dit' + n, '' + n, Y)
  for (const [id, s, col] of [
    ['twice', '2\\times', Y],
    ['percent', '20\\%', Y],
    ['year', '1', C],
    ['years', '2', G]
  ])
    await prep('d' + id, s, col)
}
function polygon(ps, col) {
  c.beginPath()
  c.moveTo(...ps[0])
  for (const p of ps.slice(1)) c.lineTo(...p)
  c.closePath()
  c.fillStyle = col
  c.fill()
}
function flow(q, col, p, a = 1, w = 5) {
  if (p <= 0 || a < 0.001) return
  curve(q, col, w, a, p * 0.99)
  tip(q, col, 20, a * min(1, p * 5), p)
}
// Linkage in local coordinates. Fixed-length upper and lower legs, planted feet
// for the stance half-cycle. Fall angle is shared by the whole chain.
function walker(x, y, s, f, fall = 0, lurch = 0, arm = 0, leg = 0) {
  const ang = fall * 1.57,
    ph = f * TAU,
    a = mix(0.13 + lurch + 0.035 * sin(ph), -0.145, fall),
    co = cos(ang),
    sn = sin(ang)
  const H = [0, 0],
    S = [142 * sin(a), -142 * cos(a)],
    N = [S[0] + 11, S[1] - 54],
    legs = [],
    arms = []
  const h = 202 - 11 * cos(ph) ** 2 - 11 * lurch
  let down = max(sn * N[0] + co * N[1] + 41, sn * S[0] + co * S[1] + 43)
  for (const j of [-1, 1]) {
    const u = (f + (j === 1 ? 0.5 : 0) + 20) % 1,
      sw = max(0, 2 * u - 1)
    const foot = [
      mix((u < 0.5 ? 1 - 4 * u : -cos(PI * sw)) * 88, 14 * j, fall),
      mix(h - 53 * sin(PI * sw), 219, fall)
    ]
    const d = Math.hypot(...foot),
      k = sqrt(max(0, 112 ** 2 - (d * d) / 4)) / d
    const knee = [foot[0] / 2 + foot[1] * k, foot[1] / 2 - foot[0] * k]
    const b = mix(0.69 * j * cos(ph) - 0.28 + lurch * j, -0.21 + j * 0.14, fall)
    const elbow = [S[0] + 90 * sin(b), S[1] + 90 * cos(b)]
    const hand = [elbow[0] + 82 * sin(b + 0.71 - 0.52 * fall), elbow[1] + 82 * cos(b + 0.71 - 0.52 * fall)]
    legs.push([knee, foot])
    arms.push([elbow, hand])
    for (const [p, r] of [
      [foot, 24],
      [knee, 20],
      [hand, 16],
      [elbow, 17]
    ])
      down = max(down, p[0] * sn + p[1] * co + r)
  }
  c.save()
  c.translate(x, y - s * down)
  c.scale(s, s)
  c.rotate(ang)
  function strut(p, q, d, col) {
    line(...p, ...q, K, d + 7)
    line(...p, ...q, col, d)
    line(...arc(p, q, 0.18), ...arc(p, q, 0.77), W, d * 0.13, 0.63)
  }
  function joint(p, r, col) {
    disk(...p, r + 3, K)
    disk(...p, r, col)
    disk(...p, r * 0.68, '#182942')
    disk(...p, r * 0.32, W)
  }
  function limbs(i) {
    const [knee, foot] = legs[i],
      [elbow, hand] = arms[i]
    const col = i ? (leg > 0.4 ? P : C) : '#367FA7',
      hue = i ? (arm > 0.4 ? P : Y) : '#DC841E'
    strut(H, knee, 36, col)
    strut(knee, foot, 26, col)
    joint(knee, 19, col)
    const [u, v] = foot
    strut([u - 11, v + 11], [u + 33, v + 11], 22, col)
    joint(foot, 13, col)
    strut(S, elbow, 26, hue)
    strut(elbow, hand, 22, hue)
    joint(elbow, 15, hue)
    joint(hand, 14, hue)
  }
  limbs(0)
  strut(H, S, 43, W)
  strut(...[0.12, 0.39].map(u => arc(H, S, u)), 62, B)
  strut(...[0.59, 0.91].map(u => arc(H, S, u)), 85, C)
  strut(S, N, 25, W)
  const [nx, ny] = N
  disk(nx, ny, 45, K)
  disk(nx, ny, 41, W)
  box(nx - 12, ny - 19, 54, 35, '#152A43', 1, 15)
  box(nx + 16, ny - 13, 10, 21, Y, 1, 5)
  disk(nx - 24, ny + 2, 13, B)
  disk(nx - 24, ny + 2, 7, '#152A43')
  limbs(1)
  joint(H, 25, W)
  joint(S, 24, W)
  c.restore()
}
function floor(x, y, w, d, phase) {
  c.save()
  c.beginPath()
  c.rect(x - w / 2, y - d, w, d * 1.63)
  c.clip()
  const pt = (i, j) => [x + (i - (phase - Math.floor(phase))) * d * 1.32 * (1 + 0.15 * j), y + j * d * 0.305]
  for (let j = -3; j < 2; j++)
    for (let i = -11; i < 12; i++)
      polygon(
        [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)],
        (i + j + Math.floor(phase)) % 2 ? '#17425C' : '#347693'
      )
  line(x - w / 2, y, x + w / 2, y, C, 3)
  for (const side of [-1, 1]) {
    const a = x + (w * side) / 2,
      b = a - side * w * 0.135
    box(min(a, b), y - d, abs(b - a), d * 1.63, grad(a, y, b, y, K, '#00000000'))
  }
  c.restore()
}
function poses(t, a, walk = true) {
  scope(a, () => {
    for (let i = 0; i < 5; i++) {
      const m = walk ? 0 : E(i, 2, 4)
      const x = 360 + i * 300
      scope(i === 3 ? E(t, 1800.68, 1801.18) : 1, () => {
        line(x - 111, 756, x + 111, 756, C, 4)
        if (i !== 4 || t >= 1801.2) walker(x, 752, 0.54, 0.14 + i * 0.235, m, walk ? 0.02 : 0.08 * i)
        if (i < 4) arrow(x + 121, 556, x + 180, 556, Y, 4)
      })
    }
  })
}
function bullets(t, again = false) {
  const a = again ? win(t, 1886.46, 1912.8, 1) : win(t, 1707.2, 1740, 1),
    add = again ? 0 : E(t, 1721.05, 1722.52)
  scope(a, () => {
    c.save()
    c.translate(82, 0)
    const h1 = again ? win(t, 1887, 1891.7) : win(t, 1710.6, 1715.8) + win(t, 1724, 1739)
    const h2 = again ? win(t, 1891.2, 1895.3) : win(t, 1715.6, 1723.4)
    const title = again ? 0 : E(t, 1725, 1727.6)
    const b = again ? 1 : E(t, 1707.4, 1709.2),
      y = again ? 222 : mix(446, 321, E(t, 1714.12, 1716.6)) - 91 * title
    disk(327, y, 10 + h1 * 5, C, b)
    label('Learning to make sequential decisions', 380, y, 54, C, b, left)
    line(380, y + 43, 625, y + 43, C, 4, h1)
    scope((again ? 1 : E(t, 1715.6, 1716.45)) * (1 - title), () => {
      const dz = again ? -88 : 31
      c.translate(0, dz)
      c.font = '54px "Film Latin"'
      const xe = 380 + c.measureText('Train').width,
        ext = c.measureText('ing').width
      disk(327, 466, 10 + h2 * 5, Y)
      label('Train', 380, 466, 54, Y, 1, left)
      c.save()
      c.beginPath()
      c.rect(xe, 412, ext * add, 105)
      c.clip()
      label('ing', xe, 466, 54, Y, 1, left)
      c.restore()
      label('stochastic models with rewards', xe + 16 + ext * add, 466, 54, Y, 1, left)
      line(380, 509, xe + ext * add, 509, Y, 4, h2)
    })
    c.restore()
    if (again) {
      for (let i = 0; i < 3; i++) walker(522 + 165 * i, 800, 0.43, i * 0.23 + 0.1)
      arrow(935, 702, 1055, 702, W, 4)
      for (let i = 0; i < 3; i++) token(1120 + i * 153, 703, 112, [Y, G, L][i])
    } else {
      for (let i = 0; i < 5; i++) {
        const x = 360 + i * 300,
          s = E(t, 1726 + i * 1.57, 1727 + i * 1.57)
        scope(s, () => {
          line(x - 116, 758, x + 116, 758, C, 4)
          if (i !== 1 || t < 1738.16) walker(x, 755, 0.64, 0.1 + i * 0.22)
        })
        if (i > 0) arrow(x - 209, 610, x - 111, 610, Y, 4, s)
      }
    }
  })
}
function walking(t) {
  c.save()
  c.translate(0, -72 * win(t, 1739, 1801, 1.85))
  scope(win(t, 1739.12, 1800.79, 0.75), () => {
    const a = t < 1749 ? 1739.5 : t < 1756.15 ? 1749 : t < 1765.2 ? 1756.15 : 1765.2
    const i = [1739.5, 1749, 1756.15, 1765.2].indexOf(a)
    const q = E(t, 1771.9, 1773.45),
      fallTimes = [1742, 1752.25, Infinity, 1790.75],
      b = fallTimes[i]
    const fall = i === 2 ? 0 : E(t, b, b + 2.63)
    const speed = [0.27, 0.33, 0.54, 0.635]
    const f = (min(t, b + 0.93) - a) * speed[i]
    const lurch = [0.13, 0.2, 0.34, 0.13][i] * (0.8 + 0.35 * sin(f * TAU))
    const x = 560 + E(t, a, a + 6) * 330 + fall * 86
    // Keep the checkerboard fixed in world space at the change of iteration.
    const starts = [1739.5, 1749, 1756.15, 1765.2]
    let offset = 0
    for (let k = 0; k < i; k++) {
      const steps = (min(starts[k + 1], fallTimes[k] + 0.93) - starts[k]) * speed[k]
      offset += 366.08 * steps - 330 - (Number.isFinite(fallTimes[k]) ? 86 : 0)
    }
    const move = (offset + 366.08 * f - (x - 560)) / (145 * 1.32)
    scope(1 - q, () => {
      label('Iteration', 1395, 402, 46, Y, 1, right)
      const fade = i === 3 ? 1 : 1 - E(t, starts[i + 1] - 0.29, starts[i + 1])
      write('dit' + [10, 20, 80, 210][i], 1486, 401, 63, t, a, a + 0.69, fade)
    })
    const transition = [1749, 1756.15, 1765.2].reduce((k, v) => k * (1 - pulse(t, v - 0.28, 0.56)), 1)
    scope(1, () => {
      floor(960, 753, 1650, 145, move)
      if (t >= 1740 && t < 1799.62)
        scope(transition, () =>
          walker(x, 753, 1.04, f, fall, lurch, win(t, 1778.85, 1780.9, 0.24), win(t, 1780.92, 1783.2, 0.27))
        )
    })
    const reach = win(t, 1785.15, 1791.4)
    for (let n = 0; n < 2; n++)
      scope(reach * E(t, 1785.3 + 1.5 * n, 1786.2 + 1.5 * n), () => {
        const j = 1220 + 290 * n
        arrow(j - 151, 457, j - 52, 457, Y, 4)
        walker(j + 35, 592, 0.53, f + 0.28 + 0.28 * n, 0, 0.11)
        line(j - 61, 600, j + 126, 600, C, 3)
      })
  })
  c.restore()
}
function token(x, y, w, col, alpha = 1, h = 43) {
  box(x - w / 2, y - h / 2, w, h, col, alpha, h * 0.16)
}
function tokens(x, y, n, s, t, a, d = 0.2) {
  let dx = 0
  for (let i = 0; i < n; i++) {
    const w = [80, 59, 98, 42, 84, 52][i % 6] * s
    const p = E(t, a + d * i, a + d * i + 0.3)
    token(x + dx + w / 2, y, w, [C, G, L, Y, P, B][i % 6], p, 43 * s)
    dx += w + 10 * s
  }
}
function model(x, y, s, hot = 0) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  const layer = [
    [-110, -80, 0, 80],
    [0, -120, -40, 40, 120],
    [110, -80, 0, 80]
  ]
  for (let i = 0; i < 2; i++)
    for (const u of layer[i].slice(1))
      for (const v of layer[i + 1].slice(1))
        line(layer[i][0], u, layer[i + 1][0], v, i ? L : C, 3 + hot * 2, 0.75)
  layer.forEach(([x, ...ys], j) => ys.forEach(y => node(x, y, 19, [C, L, Y][j], 1, hot)))
  c.restore()
}
function sampling(t) {
  c.save()
  c.translate(0, -42 * win(t, 1803, 1887.5, 1.3))
  scope(win(t, 1799.95, 1887.43, 0.94), () => {
    const s = E(t, 1804.5, 1806.5),
      p = E(t, 1834.4, 1837),
      m = E(t, 1876, 1878),
      r = E(t, 1817, 1818.5)
    poses(t, 1 - E(s, 0.06, 0.78), false)
    scope(E(s, 0.24, 0.96), () => {
      const x = mix(432, 367, p)
      label('question', 270, 461, 43, C, r * (1 - p))
      arrow(394, 461, 513, 461, C, 4, r * (1 - p))
      const dx = mix(691, x, p)
      model(dx, 460, 1.03 - 0.14 * p, pulse(t, 1845.5, 2.1))
      label('model', dx, 676, 46, C, 1 - win(t, 1817.5, 1835.5))
      label('ChatGPT  /  Claude', dx, 676, 42, C, win(t, 1817.5, 1835.5))
      scope((1 - p) * E(t, 1810.6, 1812.35), () => {
        const vis = E(t, 1825.5, 1827.8)
        for (let i = 0; i < 3; i++) {
          const yy = 326 + i * 135
          const q = path([846, 460], [1121, yy])
          flow(q, [C, Y, L][i], 1, 0.96)
          scope(1 - E(t, 1817.8, 1819.3), () => tokens(1153, yy, 4, 1, t, 1811 + i * 0.53, 0.38))
          if (i === 0) {
            tokens(1153, yy, 6, 1, t, 1822.25)
          } else if (i === 1) {
            scope(1 - vis, () => tokens(1153, yy, 5, 1, t, 1823.14))
            hand("I'm thinking", 1369, yy, 0.78, t, 1827.02, 1829.31, Y)
          } else tokens(1153, yy, 7, 1, t, 1829.58, 0.53)
        }
        label('stochastic outputs', 1380, 720, 45, W, 1 - r)
        label('tokens', 1380, 720, 45, W, r)
      })
      scope(p, () => {
        const branch = E(t, 1835, 1837.4)
        label('probability distribution', 921, 250, 37, W, branch * (1 - m))
        const choices = [P, C, Y, G, L],
          n = E(t, 1840.68, 1843.15)
        const k = t < 1847.3 ? 2 : t < 1848.7 ? 0 : 3
        for (let i = 0; i < 5; i++) {
          const yy = 322 + i * 69,
            xx = mix(815, 743, m),
            selected = i === k ? 1 : 0
          const q = path([495, 460], [xx - 18, yy])
          curve(q, choices[i], 4 + 2 * selected, 1, branch)
          const w = [123, 186, 234, 157, 104][i] * (1 - 0.36 * m)
          token(xx + w / 2, yy, w, choices[i], branch, 37)
          if (selected) {
            const z = path([xx + w + 13, yy], [1225 - 130 * m, 460])
            flow(z, choices[i], n)
          }
        }
        label('sample', 1195, 296, 37, Y, n * (1 - m))
        const end = 1311 - 134 * m
        token(end, 460, 118, choices[k], n, 52)
        scope(1 - m, () => {
          label('word', end, 553, 37, W, n)
          const q = [
            [end, 590],
            [end, 878],
            [375, 877],
            [375, 720]
          ]
          const u = E(t, 1844.1, 1846.91)
          flow(q, C, u)
          beam(q, E(t, 1847.1, 1848.45), Y, 1.7)
          beam(q, E(t, 1848.45, 1849.8), G, 1.7)

          const v = win(t, 1852, 1866)
          label('not differentiable', 1583, 688, 42, P, v)
          const rev = win(t, 1856, 1865.9)
          flow(
            [
              [1709, 410],
              [1709, 229],
              [1324, 211],
              [1324, 389]
            ],
            P,
            E(t, 1857, 1860.3),
            rev
          )
          line(1299, 397, 1348, 397, P, 6, rev)
          label('Reinforcement learning', 1583, 696, 41, G, win(t, 1866, 1876))
        })
        const move = E(t, 1847.35, 1849)
        token(mix(1554, 1510, m), 460, mix(86, 131, m), L, move, 52)
        arrow(mix(1612, 1600, m), 460, 1714, 460, C, 4, E(t, 1848.7, 1849.58))
        arrow(end + 81, 460, mix(1487, 1414, m), 460, C, 4, move)
        token(1786, 460, 86, C, E(t, 1849, 1850.12), 52)
        label('first word', 1184, 620, 40, G, m * E(t, 1882.1, 1883.2))
        label('second word', 1510, 620, 40, L, m * E(t, 1884.5, 1885.53))
      })
    })
  })
  c.restore()
}
// One diagram persists through the data-set comparison, the robot trace,
// proof generation, and the reward loop. Edges indicate process direction.
function lattice(t) {
  for (let r = 0; r < 5; r++)
    for (let j = 0; j < 9; j++) {
      const i = 9 * r + j,
        inside = r > 0 && r < 4 && j > 1 && j < 7
      const k = win(t, 1923, 1956, 1.25) * (1 - E(t, 1937.9 + 0.14 * r, 1939.22 + 0.14 * r))
      const a = E(t, 1912.74 + i * 0.029, 1913.7 + i * 0.029) * (inside ? 1 : 1 - k)
      const x = 493 + (j - 4) * (48 + 18 * k),
        y = 455 + (r - 2) * (49 + 17 * k)
      const h =
        pulse(t, 1935.15 + 0.2 * j, 1.1) + pulse(t, 1940.6 + 0.12 * j, 1) + pulse(t, 1951.55 + 0.16 * j, 1.3)
      const col = [C, G, B, L, Y, C, B, L, G][(i + 3 * r) % 9]
      disk(x, y, 14 + 6 * k + 3 * h, col, a)
      if (h > 0.01) ring(x, y, 19 + 5 * k, W, 2, a * h)
    }
}
function trace(t, again) {
  const move = again ? 2028.81 : 1965.5
  const collapse = again ? 1 : E(t, 1969.92, 1973.3)
  const dt = max(0, min(2.99, t - move))
  for (let i = 0; i < 5; i++) {
    const lead = i === 4,
      ph = lead ? dt : 0.75 * i
    const fall = again ? 0 : E(ph, 1.63, 2.91)
    const x = mix(348 + dt * 95, 173 + i * 155, collapse)
    const p = lead ? 1 : collapse
    scope(p, () => {
      line(x - 66, 558, x + 61, 558, C, 3)
      walker(x, 555, mix(0.58, 0.269, collapse), ph * 0.46 + 0.04, fall, 0.06)
      if (i < 4) arrow(x + 51, 461, x + 93, 461, G, 3, E(t, move + 0.42 * i, move + 1 + 0.42 * i), 10)
      const y = 571
      if (!again) token(x, y + 13, 70, [C, G, B, L, Y][i], E(t, 1972 + i * 0.9, 1972.72 + i * 0.9), 14)
    })
  }
}
function check(x, y, p) {
  if (!p) return
  const a = min(1, p * 2.3),
    b = max(0, (p - 0.42) / 0.58)
  line(x - 13, y, x - 13 + a * 10, y + 10 * a, G, 6)
  if (b) line(x - 3, y + 10, x - 3 + 20 * b, y + 10 - 22 * b, G, 6)
}
function proving(t) {
  const u = E(t, 1998.13, 1999.3),
    v = E(t, 2003, 2004.71),
    cycle = E(t, 2017.54, 2019.8)
  const fall = E(t, 2007.09, 2008.71) * (1 - cycle)
  // Move the branching point with the statement until both settle.
  c.save()
  c.translate(249 * (1 - v), 0)
  label('statement', 251, 458, 43, C, u)
  label('proofs', 675, 283, 36, Y, v)
  for (let i = 0; i < 4; i++) {
    const yy = 341 + 77 * i
    const q = path([376, 456], [512, yy]),
      a = E(t, 2002.95 + 0.32 * i, 2003.86 + 0.32 * i)
    const b = E(t, 2005.18 + 0.35 * i, 2005.8 + 0.35 * i),
      ok = i === 0 || i === 2
    const alpha = ok ? 1 : 1 - fall
    scope(alpha, () => {
      flow(q, ok ? C : L, a, 1, 3)
      const widths = [0.68, 0.99, 0.82, 0.93]
      for (let j = 0; j < 3; j++)
        token(
          665,
          yy + (j - 1) * 14,
          widths[(i + j) % 4] * 215,
          (ok && b > 0.8) || (i === 1 && cycle > 0.7) ? G : W,
          a,
          8
        )
      if (ok || i === 1) check(807, yy, ok ? b : E(cycle, 0.1, 1))
      if (!ok) {
        const z = b * (i === 1 ? 1 - cycle : 1)
        line(795, yy - 12, 819, yy + 12, P, 5, z)
        line(819, yy - 12, 795, yy + 12, P, 5, z)
      }
    })
  }
  label('verify', 693, 652, 37, Y, win(t, 2005, 2008))
  label('correct proofs', 693, 652, 37, G, E(t, 2007.34, 2008.72))
  c.restore()
}
function interactions(t) {
  const fixed = win(t, 1923, 1955.75, 1.32),
    fall = win(t, 1964.78, 1989.99, 1)
  const proof = win(t, 1989.55, 2028.43, 1),
    again = win(t, 2027.88, 2035.12, 0.73)
  const intro = E(t, 1916.94, 1918.68)
  const a = win(t, 1911.12, 2035.32, 1)
  scope(a, () => {
    const base = win(t, 1911.49, 1998.24, 0.92)
    label('data collection', 499, 272, 40, C, (1 - fixed) * base * (1 - fall))
    label('given data set', 499, 260, 45, C, fixed)
    label('training', 1422, 659, 48, Y, E(t, 1913, 1914.31) * (1 - E(t, 2012.9, 2014.1)))
    label('train the LLM', 1422, 659, 48, Y, E(t, 2012.9, 2014.1) * proof)
    label('training', 1422, 659, 48, Y, again)
    scope((1 - fall) * base, lattice.bind(null, t))
    const go = E(t, 1918.5, 1920.4)
    const top = [
      [834, 304],
      [903, 138 + 454 * fixed],
      [1207, 147 + 300 * fixed],
      [1356, 294]
    ]
    const bot = [
      [1242, 552],
      [1189, 808],
      [685, 826],
      [491, 633]
    ]
    const flip = E(t, 1996.7, 1998.13) * (1 - E(t, 2008.13, 2010))
    const q = top.map((p, i) =>
      arc(
        p,
        [
          [742, 455],
          [942, 455],
          [1109, 455],
          [1234, 455]
        ][i],
        fixed
      )
    )
    const z = win(t, 1913.3, 2034.78, 1.2) * (1 - flip)
    flow(q, G, go, z)
    flow(bot, P, E(t, 1920.23, 1922.6), z * (1 - fixed))
    const runs = [1935.3, 1939.92, 1951.93, 1960.1, 1978.18, 1984.3, 2009.19, 2020.06, 2023.76, 2031.32]
    let hot = 0
    for (const u of runs) {
      const dt = t - u
      if (dt < 0 || dt > 4.5) continue
      beam(q, E(dt, 0, 1.7), W, 1.79)
      hot = max(hot, pulse(dt, 1, 1.8))
      if (!fixed) beam(bot, E(dt, 1.95, 4.1), Y, 1.78, (1 - fixed) * z)
    }

    scope(E(t, 1912.2, 1913.26), () => model(1422, 456, 1.12, hot))
    const v = win(t, 1962.8, 1966)
    label('try a strategy', 917, 797, 36, P, v)
    const caption = win(t, 1965.08, 1972.89)
    label('try to walk', 478, 226, 42, C, caption)
    scope(fall, () => trace(t, false))
    const h = win(t, 1972.73, 1989.9)
    label('trajectory', 453, 313, 42, C, h * (1 - E(t, 1974.62, 1975.54)))
    label('actions and observations', 453, 313, 39, C, h * E(t, 1974.62, 1975.54))
    scope(proof, () => proving(t))

    label('bootstrapping', 912, 818, 40, P, win(t, 2024, 2028))
    scope(again, () => trace(t, true))
    label('good trajectories', 477, 313, 43, C, again)
  })
}
function reward(t) {
  scope(win(t, 2034.4, 2114.898, 0.9), () => {
    const move = E(t, 2035.32, 2042),
      enter = E(t, 2041.28, 2042.6),
      gen = E(t, 2046.74, 2047.56)
    const update = E(t, 2068.3, 2070.84),
      emphasis = E(t, 2082.65, 2084.37),
      methods = E(t, 2094.49, 2095.61)
    const x = mix(1422, 550, move)
    const blend = E(t, 2034.4, 2035.32)
    model(
      x,
      456 - 39 * blend,
      1.12 - 0.08 * blend - 0.17 * move,
      pulse(t, 2046.82, 2.12) + pulse(t, 2070, 2.25)
    )
    label('LLM', x, 618, 47, Y)
    label('Inputs', 213, 423, 48, C, enter)
    label('user prompt', 213, 510, 37, C, E(t, 2044.6, 2045.68), serif)
    arrow(310, 420, 402, 420, C, 5, enter)
    flow(path([690, 420], [801, 420]), Y, gen)
    label('Generated text', 956, 284, 40, W, gen)
    for (let i = 0; i < 3; i++) {
      const a = 2047 + i * 0.4
      tokens(823, 371 + 52 * i, 4, 0.905, t, a, 0.12)
    }
    scope(E(t, 2049, 2050.93), () => {
      const b = E(t, 2053.2, 2054.2),
        d = E(t, 2055.81, 2057.4)
      label('module', 1337, 321, 44, C, 1 - b)
      label('human', 1337, 227, 38, C, b)
      label('reward model', 1337, 288, 38, C, b)
      label('another LLM', 1337, 349, 38, C, d)
      flow(path([1128, 420], [1545, 420]), C, E(t, 2049.4, 2051.2))
      beam(path([1128, 420], [1545, 420]), E(t, 2061.61, 2064.1), W, 1.72)
    })
    label('Reward', 1674, 419, 52, G, E(t, 2063.35, 2064.68))
    scope(1 - E(t, 2068, 2069), () => hand('good text?', 1674, 508, 0.72, t, 2065.25, 2067.24, G))
    const q = [
      [1674, 551],
      [1674, 825],
      [553, 824],
      [553, 677]
    ]
    flow(q, G, update, 1 - methods)
    label('update', 1056, 693, 41, G, update * (1 - emphasis))
    const good = win(t, 2071.43, 2077)
    scope(good, () => {
      for (let i = 0; i < 3; i++) {
        const a = E(t, 2071.5 + i * 0.41, 2072.52 + i * 0.41)
        line(822, 390 + i * 52, 822 + 246 * a, 390 + i * 52, G, 3, a)
      }
    })
    const f = emphasis * (1 - methods)
    label('not end-to-end differentiable', 1100, 668, 43, P, f)
    line(707, 394, 747, 450, P, 5, f)
    line(707, 450, 747, 394, P, 5, f)
    label('stochastic sampling', 913, 560, 36, Y, E(t, 2088.05, 2089.57) * (1 - methods))
    for (const [i, [a, col, s]] of [
      [2094.5, C, 'policy gradient'],
      [2099.23, G, 'RLVR'],
      [2105.1, L, 'RLHF'],
      [2108.73, Y, 'long chain of thought']
    ].entries()) {
      const x = [425, 801, 1060, 1479][i]
      label(s, x, 778, 43, col, E(t, a, a + 0.82))
    }
  })
}
// The internal spreadsheet was an early plan. Keep its original order,
// abbreviate only the content column and deliberately omit session numbers.
const topics = [
  ['Introduction', 'Supervised learning setup. LMS.'],
  ['Weighted least squares. Logistic regression.', 'Exponential family. GLMs. Multi-class classification.'],
  ['Gaussian discriminant analysis', 'Bias-variance tradeoff. Regularization.'],
  ['Neural networks (architecture)', 'Neural networks (backprop)'],
  ['K-Means. GMM. Expectation Maximization', 'GMM (EM). PCA'],
  ['Representation learning. Embeddings.', 'LLMs. Next-word prediction loss. Transformers.'],
  ['Transformers. In-context learning. Prompting.', 'Prompt optimization. RAG. Instruction tuning.'],
  ['ML sys', 'Basic concepts in RL. Policy gradient.'],
  ['RLHF. RLVR. Long CoT. Reasoning models.'],
  ['Representation learning. Diffusion models.', 'Fairness. Algorithmic bias. Explainability. Privacy.']
]
function syllabus(t) {
  const first = win(t, 2114, 2147.73, 0.9),
    second = E(t, 2205.62, 2207.56),
    middle = win(t, 2184.34, 2192.67, 1)
  const visible = max(first, middle, second)
  const l = E(t, 2145.37, 2147.78),
    o = E(t, 2190.82, 2193.12)
  scope(visible, () => {
    const h = E(t, 2124.09, 2125.16)
    label('internal version', 218, 103, 38, Y, h, serif)
    for (let j = 0; j < 2; j++) {
      const x = 122 + j * 892
      const reset = E(t, 2114.08 + j * 2, 2117.27 + j * 2)
      line(x, 212, x, 212 + 534 * reset, C, 3)
      for (let i = 0; i < 5; i++) {
        const k = 5 * j + i,
          y = 211 + i * 132,
          p = E(t, 2114.16 + k * 0.4, 2115.98 + k * 0.4)
        const z = max(win(t, 2142.16, 2147.9) * Number(k === 7), win(t, 2187.15, 2193.4) * Number(k === 9))
        scope(p, () => {
          disk(x, y, 12, K)
          ring(x, y, 12, z ? Y : C, 4)
          disk(x, y, 5 + 6 * z, z ? Y : C)
          topics[k].forEach((s, n) => {
            const u = (k === 7 && n === 0) || (k === 9 && n === 1) ? z : 0
            const a = k === 7 && n === 0 ? 1 - l : k === 9 && n === 1 ? 1 - o : 1
            label(s, x + 39, y + (n - 0.5) * 45 + 10 * (1 - p), 32, u > 0.3 ? Y : n ? C : W, a, {
              ...left,
              maxWidth: 739
            })
            line(
              x + 39,
              y + (n - 0.5) * 45 + 25,
              x + 39 + u * (k === 7 ? 106 : 123),
              y + (n - 0.5) * 45 + 25,
              Y,
              3,
              u
            )
          })
        })
      }
    }
    // Crop corners echo the lecturer's screenshot while he comments on it.
    for (const u of [-1, 1])
      for (const v of [-1, 1]) {
        const x = 960 + 894 * u,
          y = 478 + 338 * v,
          p = win(t, 2125.46, 2134.79, 0.68)
        line(x, y, x - 80 * u * p, y, Y, 4, p)
        line(x, y, x, y - 55 * v * p, Y, 4, p)
      }
  })
}
function compatibility(t, x, y, b, span, dx) {
  const start = x - span / 2,
    spanY = 160
  // Same groups of operations change from a serial order to the chip's layout.
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 4; i++) {
      const col = [Y, P, G, C][j],
        u = start + ((i + 0.5) * span) / 4,
        v = y + ((j - 1.5) * spanY) / 4
      const next = [j, 3 - j, j, 3 - j][i]
      const p = E(b, j * 0.08, 0.76 + j * 0.08)
      const a = mix(start + ((next + 0.5) * span) / 4, u, p),
        h = mix(y + ((i - 1.5) * spanY) / 4, v, p)
      const X = u + dx
      for (let f of [-1, 1]) {
        if (i === 0) line(X - span / 8 - 19, v, X - span / 8, v, col, 4)
        if (i === 3) line(X + span / 8, v, X + span / 8 + 19, v, col, 4)
        if (j === (f === 1 ? 3 : 0)) line(X, v + (f * spanY) / 8, X, v + f * (spanY / 8 + 19), col, 4)
      }
      box(X - span / 8 + 3, v - spanY / 8 + 3, span / 4 - 6, spanY / 4 - 6, col, 0.5 + 0.5 * p, 2)
      box(a - span / 8 + 4, h - spanY / 8 + 4, span / 4 - 8, spanY / 4 - 8, col, 1, 4)
    }
    const yj = y + ((j - 1.5) * spanY) / 4
    const q = path([start + span + 20, yj], [start + dx - 40, yj])
    flow(q, [Y, P, G, C][j], E(t, 2150 + j * 0.27, 2151.86 + j * 0.27), 1, 3.5)
    beam(q, E(t, 2152.63 + j * 0.16, 2154.67 + j * 0.16), W, 1.5)
  }
}
function systems(t) {
  scope(win(t, 2146.83, 2185.31, 0.94), () => {
    const process = E(t, 2146.97, 2148.06),
      change = E(t, 2154.3, 2156.64),
      comparison = E(t, 2171.72, 2173.01)
    scope(process * (1 - change), () => {
      label('software', 570, 311, 48, C)
      label('hardware', 1350, 311, 48, Y)
      compatibility(t, 570, 525, E(t, 2149.51, 2152.58), 309, 780)
    })
    const twice = 1 - win(t, 2162.43, 2171.91, 0.86),
      cents = win(t, 2162.9, 2171.4, 0.75)
    const speed = mix(2, 1.2, cents)
    scope(change, () => {
      const amount = t < 2170 ? 2157 : 2171
      write('dtwice', 897, 280, 82, t, amount, amount + 0.84, twice)
      write('dpercent', 872, 280, 82, t, 2163.1, 2164.15, cents)
      label('faster', 1047, 280, 49, Y, E(t, 2156.46, 2157.91))
      const u = E(t, 2156.46, 2157.91)
      label('algorithm', 960, 280, 46, C, 1 - u)
      const width = 962
      const time = mix(1 / speed, 0.5, comparison)
      label('time', 318, 564, 47, W, 1 - comparison)
      const X = 469
      line(X, 396, X, 715, W, 4)
      for (let j = 0; j < 2; j++) {
        const y = 456 + 193 * j,
          col = j ? G : C
        const p = E(t, j ? 2155.4 : 2157, j ? 2156.57 : 2159.08)
        const dx = width * (j ? 1 : time) * p
        const who = j ? 'you' : 'me'
        label(who, 372, y, 49, col, comparison, right)
        for (let i = 0; i < 12; i++) {
          const x = X + (dx * i) / 12
          box(x + 4, y - 45, max(0.1, dx / 12 - 8), 90, col, p, 4)
        }
        if (j === 0) line(X + dx, y + 56, X + dx, 603, W, 3, comparison)
        const a = j ? 2174.67 : 2173.59
        const n = X + dx + 72
        const unit = 1 - E(t, 2183.97, 2184.68)
        write(j ? 'dyears' : 'dyear', n, y, 70, t, a, a + 0.68, unit)
        label(j ? 'years' : 'year', n + 37, y, 44, col, E(t, a + 0.3, a + 0.92) * unit, left)
      }
    })
  })
}
function impact(t) {
  scope(win(t, 2191.72, 2207.01, 0.95), () => {
    const focus = E(t, 2196.15, 2198.86)
    const up = E(t, 2200, 2203.2)
    label('Fairness', 960 - 431 * focus, 332 - 175 * focus, 66, C, 1 - up)
    label('Social impact of AI', 960 + 266 * focus, 493 - 336 * focus, 66, Y, 1 - up)
    scope(focus, () => {
      label('AI', 609, 522, 83, C)
      const q = path([719, 522], [1210, 522])
      flow(q, C, E(t, 2198.12, 2199.97))
      label('replacing', 966, 464, 43, W, E(t, 2198.15, 2199.51), serif)
      label('jobs', 1350, 522, 83, Y)
      brace(960, 611, 1030, 57, Y, up)
      label('social impact', 960, 738, 47, Y, up)
    })
  })
}
function draw(t) {
  if (t < 1740) bullets(t)
  if (t > 1739 && t < 1802) walking(t)
  if (t > 1799 && t < 1888) sampling(t)
  if (t >= 1738.16 && t < 1740) {
    const z = E(t, 1738.16, 1740),
      f = mix(0.32, 0.135, z)
    walker(
      mix(660, 561.68, z),
      mix(755, 753, z) - 72 * win(t, 1739, 1801, 1.85),
      mix(0.64, 1.04, z),
      f,
      0,
      z * 0.138
    )
  }
  if (t >= 1799.62 && t < 1801.2) {
    const z = E(t, 1799.62, 1800.86)
    walker(mix(976, 1560, z), mix(753 - 72 * win(t, 1739, 1801, 1.85), 752, z), mix(1.04, 0.54, z), 0, 1)
  }
  if (t > 1886 && t < 1913) bullets(t, true)
  if (t > 1911 && t < 2036) interactions(t)
  if (t > 2034 && t < 2115) reward(t)
  if (t > 2113) {
    syllabus(t)
    systems(t)
    impact(t)
  }
}
module.exports = { init, draw }
