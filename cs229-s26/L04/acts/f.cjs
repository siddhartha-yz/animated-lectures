// CS229 2026 Spring · 2933.533 – 3486.650 · cue 1331–1595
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
  arc,
  prep,
  book,
  slot,
  scope,
  stroke,
  disk,
  line,
  grad,
  curve,
  tip,
  brace,
  write,
  label,
  arrow,
  box,
  ring,
  path
} = require('../../core/stage.cjs')
const red = '#FF6652',
  mint = '#39E9AD',
  sky = '#67CFFF'
const { cos, sin, PI, exp } = Math
const cls = (k, s) => '\\class{' + k + '}{' + s + '}'
const sets = {}
async function register(id, defs) {
  let latex = '',
    colors = {}
  for (let [k, s, col] of defs) {
    latex += cls(k, s)
    colors[k] = col
  }
  sets[id] = Object.keys(colors)
  await prep('f' + id, latex, colors)
}
function put(id, x, y, s, t, a, d = 1.3, opacity = 1) {
  write('f' + id, x, y, s, t, a, a + d, opacity)
}
function metric(id, x, y, s) {
  const m = book.get('f' + id),
    [a, b] = slot('f' + id, x, y, s)
  return { id, x: a, y: b, w: m.w * s, h: m.h * s, s }
}
function row(id, x, y, s) {
  return Object.fromEntries(sets[id].map(k => [k, metric(id + ':' + k, x, y, s)]))
}
function drawPart(m, t, a, d = 1.05, alpha = 1) {
  put(m.id, m.x, m.y, m.s, t, a, d, alpha)
}
function paint(r, t, a, lag = 0.18, d = 1, alpha = 1) {
  let i = 0
  for (let m of Object.values(r)) drawPart(m, t, a + i++ * lag, d, alpha)
}
function move(a, b, p, dy = 0, dx = 0) {
  const [x, y] = arc([a.x, a.y], [b.x, b.y], p, dy, dx)
  return { ...b, x, y, s: mix(a.s, b.s, p) }
}
function copy(a, b, t, u, v, dy = 0, dx = 0, alpha = 1) {
  let p = E(t, u, v)
  if (p > 0) drawPart(move(a, b, p, dy, dx), t, 0, 1, alpha * E(p, 0.195, 0.462))
}
function underline(m, t, a, b, col = red, dy = 13) {
  const p = E(t, a, a + 0.62),
    x = m.x - m.w * 0.56,
    y = m.y + m.h / 2 + dy
  if (p > 0)
    curve(
      [
        [x, y],
        [x + m.w * 0.32, y + 2],
        [x + m.w * 0.64, y - 3],
        [x + m.w * 1.12, y - 2]
      ],
      col,
      4.6,
      1 - E(t, b - 0.55, b),
      p
    )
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
// Pen onset → horizontal and vertical clearance, centre offset and curvature.
const loopRoom = {
  3104.68: [9, 17, -29, 5, 4.6],
  3150.18: [10, 27, -4, 0, 4.3],
  3340.96: [14, 16, -30, 8, 4.47]
}
function pen(m, t, a, b, pad = 17, col = red) {
  if (t <= a || t >= b) return
  let p = E(t, a, a + 0.74)
  scope(1 - E(t, b - 0.6, b), () => {
    c.beginPath()
    if (loopRoom[a]) {
      const [px, py, dx = 0, dy = 0, n = 3.28, skew = -2] = loopRoom[a]
      inkLoop(m.x + dx, m.y + dy, m.w / 2 + px, m.h / 2 + py, -1.57, -1.57 + 6.53 * p, n, skew)
    } else
      c.ellipse(m.x, m.y, m.w / 2 + pad, m.h / 2 + pad, m.w > 650 ? -0.009 : -0.062, -1.57, -1.57 + 6.53 * p)
    stroke(col, 4.4)
  })
}
function span(a, b) {
  const x1 = Math.min(a.x - a.w / 2, b.x - b.w / 2),
    x2 = Math.max(a.x + a.w / 2, b.x + b.w / 2)
  const y1 = Math.min(a.y - a.h / 2, b.y - b.h / 2),
    y2 = Math.max(a.y + a.h / 2, b.y + b.h / 2)
  return { x: (x1 + x2) / 2, y: (y1 + y2) / 2, w: x2 - x1, h: y2 - y1 }
}
function ray(x, y, u, v, col, t, a, d = 1, alpha = 1) {
  let p = E(t, a, a + d)
  if (p > 0.03) arrow(x, y, mix(x, u, p), mix(y, v, p), col, 4.5, alpha, Math.min(19, p * 80))
}
function segment(x, y, u, v, col, t, a, d = 1, alpha = 1) {
  let p = E(t, a, a + d)
  if (p > 0.001) line(x, y, mix(x, u, p), mix(y, v, p), col, 4, alpha)
}
const { Path2D } = require('@napi-rs/canvas')
const apricot = '#FFAC45',
  cream = '#FFE8BA',
  slate = '#A8BED0',
  sea = '#087D9F',
  ink = '#1B1029'
const cols = [sky, red, mint, Y],
  names = ['cat', 'dog', 'car', 'bus']
const raw = ['2.0', '1.0', '0.5', '0.1'],
  probs = ['0.57', '0.21', '0.13', '0.09']
const exps = ['7.39', '2.72', '1.11'],
  pp = ['0.659', '0.242', '0.099']
const channels = [0, 1, 3]
async function init() {
  for (let [id, s, col] of [
    ['zero', T`\theta_1\cdot x=0`, sky],
    ['dogzero', T`\theta_2\cdot x=0`, red],
    ['one', T`\theta_1\cdot x=1`, sky],
    ['neg', T`\theta_2\cdot x=-2`, red],
    ['normal', T`\theta_1`, sky],
    ['positive', '+', sky],
    ['negative', '-', red],
    ['x', 'x', Y],
    ['cap', 'X', Y],
    ['d', 'd', Y],
    ['tr', T`\theta^\top`, mint],
    ['j', T`\theta_j`, mint],
    ['z', 'z', sky],
    ['zfirst', 'z^{(1)}', sky],
    ['z11', 'z_1^{(1)}', sky],
    ['z21', 'z_2^{(1)}', sky],
    ['zk1', 'z_k^{(1)}', sky],
    ['z1', 'z_1', sky],
    ['z2', 'z_2', sky],
    ['zk', 'z_k', sky],
    ['sv', '\\vdots', sky],
    ['fv', '\\vdots', Y],
    ['cv', '\\vdots', mint],
    ['p', 'p', red],
    ['onev', T`y=[1,0,0]`, Y],
    ['v', T`\theta^\top x`, sky],
    ['s', T`\theta_j^\top x`, sky],
    ['sum', T`\sum_k p_k=1`, red],
    ['dots', T`\cdots`, W],
    ['single', T`\theta^\top x=z`, sky],
    ['stack', T`\theta^\top X`, mint],
    ['oneb', '1', Y],
    ['theta0', T`\theta_{j0}`, mint],
    ['xi', 'x_i', Y],
    ['thetai', T`\theta_i`, mint],
    ['cars', T`\theta_j^\top x\in\mathbb R`, sky],
    ['exp', T`e^{z_k}`, Y],
    ['weight', T`\frac{e^{z_k}}{\sum_j e^{z_j}}`, red],
    ['approx', T`\approx`, W],
    ['equal', '=', W],
    ['total', '11.22', Y],
    ['plus', '+', W],
    ['yes', T`\in\mathbb R`, sky],
    ...[0, 1, 2, 3].map(i => ['level' + i, '' + i, sky]),
    ...raw.map((s, i) => ['raw' + i, s, sky]),
    ...probs.map((s, i) => ['pr' + i, s, red]),
    ...exps.map((s, i) => ['ex' + i, s, Y]),
    ...pp.map((s, i) => ['out' + i, s, red]),
    ...channels.map((j, i) => ['power' + i, 'e^{' + raw[j] + '}', Y]),
    ...[1, 2, 'd'].flatMap((n, i) => [
      ['field' + i, 'x_' + n, Y],
      ['coef' + i, '\\theta_{j' + n + '}', mint]
    ]),
    ...[1, 2, 'n'].flatMap((n, i) => [
      ['sample' + i, 'x^{(' + n + ')}', Y],
      ['score' + i, 'z^{(' + n + ')}', sky]
    ])
  ])
    await prep('f' + id, s, col)
  const eq = ['eq', '=', W]
  await register('soft', [
    ['lhs', T`P(y=j\mid x;\theta)`, W],
    eq,
    ['prob', T`\frac{\exp(\theta_j^\top x)}{\sum_{i=1}^{k}\exp(\theta_i^\top x)}`, sky]
  ])
  await register('set', [
    ['l', T`\{`, W],
    ['x', 'x', Y],
    ['r', T`\in\mathbb R^2`, W],
    ['sep', ':', W],
    ['theta', T`\theta_1`, sky],
    ['prod', T`\cdot x`, sky],
    eq,
    ['zero', '0', sky],
    ['close', T`\}`, W]
  ])
  await register('out', [['p', 'p_k', red], eq, ['fraction', T`\frac{e^{z_k}}{\sum_j e^{z_j}}`, W]])
  await register('score', [['z', 'z_k', sky], eq, ['prod', T`\theta_k^\top x`, W]])
  await register('vector', [['z', 'z', sky], eq, ['prod', T`\theta^\top x`, W]])
  await register('loss', [
    ['l', T`\mathrm{Loss}`, W],
    eq,
    ['log', T`-\log(`, W],
    ['p', pp[0], red],
    ['r', ')', W],
    ['a', T`\approx`, W],
    ['n', '0.417', Y]
  ])
  const inD = ['dim', T`\mathbb R^{d+1}`, W],
    isin = ['in', T`\in`, W]
  await register('dx', [['x', 'x', Y], isin, inD])
  await register('dj', [['j', T`\theta_j`, mint], isin, inD])
  await register('inner', [
    ['x', 'x', Y],
    ['dot', T`\cdot`, W],
    ['j', T`\theta_j`, mint],
    isin,
    ['out', T`\mathbb R`, sky]
  ])
  await register('all', [['tr', T`\theta^\top`, mint], ['x', 'x', Y], eq, ['z', 'z', sky]])
  await register('matrix', [['tr', T`\theta^\top`, mint], ['x', 'X', Y], eq])
}
const paths = {}
function shape(data, col, out, w = 4) {
  const obj = paths[data] ?? (paths[data] = new Path2D(data))
  if (col) {
    c.fillStyle = col
    c.fill(obj)
  }
  if (out) {
    c.strokeStyle = out
    c.lineWidth = w
    c.stroke(obj)
  }
}
function oval(x, y, rx, ry, col, a = 0) {
  c.beginPath()
  c.ellipse(x, y, rx, ry, a, 0, 2 * PI)
  c.fillStyle = col
  c.fill()
}
function eye(x, y, r, u, v, k) {
  oval(x, y, r, r * 1.12 * k, W)
  if (k > 0.09) {
    oval(x + u * r, y + v * r * k, 0.58 * r, 0.71 * r * k, ink)
    disk(x + (u - 0.16) * r, y + (v - 0.27) * r * k, 0.172 * r * k, W)
  }
}
function blink(t, a) {
  return 1 - 0.96 * pulse(t, a, 0.24)
}
// A typewriter advances one escapement at a time. The sheet stays in the carriage.
function typist(t) {
  const time = t - 2953,
    key = time * 3.25,
    hit = Math.max(0, Math.floor(key))
  const focus = win(t, 2960, 2963, 1) + win(t, 2972, 2976, 0.8) + win(t, 2979, 2985, 0.9)
  const work = win(t, 2957, 2964, 0.65) + win(t, 2971, 2989, 0.7) + win(t, 2995, 3003, 0.8)
  const run = Math.max(
    0,
    Math.floor(
      3.25 *
        (Math.min(7, Math.max(0, t - 2957)) +
          Math.min(18, Math.max(0, t - 2971)) +
          Math.min(8, Math.max(0, t - 2995)))
    )
  )
  const down = i => work * Math.max(0, cos((key + i) * PI)) ** 3
  const carriage = 35 - 7 * (run % 12)
  const look = E(t, 2961.9, 2962.8) * (1 - E(t, 2969, 2970)) + win(t, 2990, 2995, 0.55)
  const fur = '#CF6F31',
    mid = '#EB9049',
    sable = '#743429'
  // Curl and shoulders
  const tail = [
    [14, 195],
    [-409, 241],
    [-308, -91],
    [-229, -13]
  ]
  curve(tail, fur, 37)
  curve(
    [
      [-229, -13],
      [-150, 55],
      [-253, 109],
      [-249, 39]
    ],
    fur,
    37
  )
  c.beginPath()
  c.ellipse(0, 72, 135, 174, 0, 0, 2 * PI)
  c.fillStyle = fur
  c.fill()
  oval(0, 77, 96, 132, cream)
  scope(1, () => {
    c.translate(0, -139 + 5 * work * sin(2 * key * PI) + 5 * sin(time * 2))
    c.rotate(-0.14 * look + 0.04 * focus)
    for (let i of [-1, 1]) {
      disk(143 * i, -5, 64, fur)
      disk(148 * i, -3, 43, sable)
      disk(151 * i, 5, 27, mid)
    }
    oval(0, -16, 156, 149, fur)
    shape('M -79 -145 Q -54 -185 -89 -210 Q -20 -207 -5 -172 L -13 -198 Q 42 -194 56 -149', fur)
    shape('M 0 -83 C -54 -158 -155 -84 -116 17 C -197 134 195 147 116 17 C 161 -84 53 -154 0 -83', cream)
    let k =
      blink(t, 2956) *
      blink(t, 2962) *
      blink(t, 2970) *
      blink(t, 2979.3) *
      blink(t, 2989.1) *
      blink(t, 2999.3)
    for (let i of [-1, 1]) {
      eye(53 * i, -21, 40, 0.13 + 0.16 * look - 0.11 * i, 0.28 - 0.42 * look, k)
      curve(
        [
          [82 * i, -76 - 11 * look],
          [68 * i, -96 - 10 * look],
          [38 * i, -98 - 8 * look],
          [22 * i, -83]
        ],
        sable,
        7
      )
      oval(9 * i, 30, 4, 7, sable, 0.38 * i)
    }
    curve(
      [
        [-40, 56],
        [-13, 76 + 16 * look],
        [28, 79],
        [52, 49 - 23 * look]
      ],
      sable,
      6
    )
  })
  // Arms rotate into the keys.
  for (let i of [-1, 1]) {
    let press = down(i === 1 ? 0 : 1)
    curve(
      [
        [116 * i, 76],
        [217 * i, 80],
        [253 * i, 249],
        [155 * i, 267 + 16 * press]
      ],
      mid,
      55
    )
  }
  box(-201, 264, 402, 70, sea, 1, 20)
  box(-183, 307, 367, 31, sky, 1, 8)
  box(-154, 189, 308, 68, sea, 1, 12)
  scope(1, () => {
    c.translate(carriage, 0)
    box(-188, 165, 376, 42, slate, 1, 7)
    box(-173, 153, 346, 55, ink, 1, 14)
    box(-105, 58, 211, 138, W)
    for (let j = 0; j < Math.min(60, run); j++) {
      let index = run - 1 - j,
        y = 167 - 18 * (Math.floor(run / 12) - Math.floor(index / 12))
      box(-85 + (index % 12) * 14, y, 10, 5, index % 12 < 4 ? sea : ink)
    }
  })
  shape('M -144 204 L 144 204 L 207 291 L -207 291 Z', B)
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 11; i++)
      disk((i - 5) * (25 + 3 * j), 217 + 24 * j + (i === hit % 11 ? down(0) * 6 : 0), 8.6, W)
  for (let i of [-1, 1]) {
    const pr = down(i === 1 ? 0 : 1),
      x = i * (142 + 19 * sin(key * 0.47)),
      y = 219 + 27 * pr
    oval(x, y, 48, 30, cream, i * 0.3)
    for (let j = 0; j < 3; j++) oval(x - i * (j * 21 - 5), y + 18 - 2 * j, 12, 21, cream, 0.38 * i)
  }
  box(-87, 302, 174, 12, W, 1, 6)
}
function sampling(t) {
  let arrive = E(t, 2951.87, 2954.23),
    cite = win(t, 2952.8, 2969.64, 0.8),
    samp = E(t, 2977.3, 2980.1)
  let shift = E(t, 2968.6, 2970) * 0.88 + E(t, 2994.5, 2996) * 0.12
  scope(1 - E(t, 3004.16, 3004.94), () => {
    scope(E(arrive, 0.45, 1), () => {
      c.translate(mix(430, 465, arrive), 430)
      c.scale(1.08, 1.08)
      typist(t)
    })
    let x = mix(647, 1079, arrive),
      y = mix(453, 537, cite)
    label('Large Language Monkeys', 1316, 215, 65, W, cite, { weight: 600 })
    let opt = mix(0, 1, E(t, 2936.49, 2941.56)),
      det = E(t, 2969, 2970)
    for (let i of [0, 1]) {
      let y1 = y + (2 * i - 1) * 113,
        x1 = x + 214,
        cc = i ? mint : sky
      const weight = i ? opt : 1
      curve(path([x - 145, y], [x + 20, y1]), cc, 6, 1)
      label(i ? 'picture' : 'images', x + 127, y1, 55, cc)
      const p = win(t, 2933, 2938.9, 0.8) * (1 - i) + win(t, 2939, 2946, 0.8) * i
      line(x + 32, y1 + 45, x + 226, y1 + 45, cc, 4, p)
      for (let j = 0; j < 3; j++) {
        const yy = y + (j - 1) * 130,
          xx = x + mix(335, 350, shift)
        const a = E(t, 2972.68 + j * 0.82, 2973.4 + j * 0.82)
        if (a < 0.001) continue
        let q = j === 1 ? samp : 0,
          choose = i ? q : 1 - q
        curve(path([x1 + 27, y1], [xx - 20, yy]), cc, 4, choose, a)
        if (choose > 0)
          scope(choose, () => {
            let l = xx,
              idx = samp * (j + 1)
            for (let k = 0; k < 5; k++) {
              let w = 35 + 23 * Math.sin(7 * k + idx * 3)
              box(l, yy - 12, w, 24, k === 0 ? cc : W, a, 4)
              l += w + 17
            }
          })
      }
      if (!det) {
        const p = (1 - det) * weight
        for (let j = 0; j < 3; j++) {
          const yy = y1 + (j - 1) * 65,
            xx = x + 367
          curve(path([x1 + 27, y1], [xx - 16, yy]), cc, 3, p)
          for (let k = 0; k < 4; k++)
            box(xx + 52 * k, yy - 7, 32 + 14 * cos(j * 7 + k * 3 + i * 2), 14, k === 0 ? cc : W, p, 2)
        }
      }
    }
    disk(x - 145, y, 15, W)
  })
}
// These are screen positions traced from the professor's four coloured groups.
// The highlighted sample lies on level +1 for class 1 and level -2 for class 2.
const groups = [
  [
    [161, 199],
    [181, 219],
    [155, 226],
    [163, 251]
  ],
  [
    [154, 368],
    [191, 398],
    [154, 401]
  ],
  [
    [348, 373],
    [375, 392],
    [365, 417],
    [342, 422]
  ],
  [
    [423, 239],
    [440, 269],
    [413, 273]
  ]
]
const tag = [
  [139, 113],
  [94, 417],
  [391, 476],
  [466, 202]
]
const cuts = [
  [1, -1, 455],
  [1, 1, 132],
  [0.61, -0.61, 559],
  [1.45, 1.45, -281]
]
function geometry(t, begin, kind = 'base', x = 511, y = 445, s = 1.585) {
  // Classes use affine level sets, with an implicit bias as in the lecture sketch.
  const full = kind === 'explain',
    focus = full ? win(t, 3019.13, 3125.85, 1.22) : 0
  const normal = full ? win(t, 3049.2, 3110.1, 1) : 0
  const chosen = full ? win(t, 3085.42, 3109.8, 1) : kind === 'sample' ? 1 : 0
  const crossing = full ? win(t, 3075.23, 3081.65, 0.6) : 0
  scope(1, () => {
    c.translate(x, y)
    c.scale(s, s)
    c.translate(-273, -317)
    scope(1, () => {
      c.beginPath()
      c.rect(-2, 75, 550, 484)
      c.clip()
      function level(slope, intercept, col, width, amt = 1, alpha = 1, x0 = 0, x1 = 546) {
        let l = Math.max(x0, Math.min((75 - intercept) / slope, (559 - intercept) / slope))
        let r = Math.min(x1, Math.max((75 - intercept) / slope, (559 - intercept) / slope))
        if (amt < 0.001 || r <= l) return
        let end = mix(l, r, amt)
        line(l, l * slope + intercept, end, end * slope + intercept, col, width, alpha)
      }
      for (let i = 3; i >= 0; i--) {
        const [_, m, b] = cuts[i]
        let p = E(t, begin + 0.25 * i, begin + 0.25 * i + 1.1)
        const extended = full ? E(t, 3024.2, 3026.3) : 0
        const a = 1 - (i ? 0.34 * focus : 0)
        level(
          m,
          b,
          cols[i],
          2.2,
          p,
          a,
          i === 0 ? mix(30, 0, extended) : 0,
          i === 0 ? mix(308, 526, extended) : 546
        )
        if (!i && full)
          level(
            m,
            b,
            sky,
            4.7,
            E(t, 3020, 3021.36),
            win(t, 3019, 3026.84, 1),
            mix(30, 0, extended),
            mix(308, 526, extended)
          )
      }
      if (full) {
        for (let i = 1; i <= 3; i++) {
          let start = [0, 3054.1, 3082.2, 3083.16][i]
          let p = E(t, start, start + 1.09),
            fade = 1 - E(t, i === 1 ? 3125.18 : 3085.79, i === 1 ? 3127.1 : 3087.2)
          level(-1, 455 - 55 * i, i === 1 ? sky : C, 2.5, p, fade)
          if (i === 1)
            level(-1, 400, W, 3.7, p, win(t, 3081.1, 3082.04, 0.35) + win(t, 3123.26, 3125.5, 0.51))
        }
        if (chosen) level(1, 38, red, 3, E(t, 3093.21, 3094.86), chosen)
      }
      const origins = [
        [88, 367],
        [330, 462],
        [301, 375.39],
        [446, 365.7]
      ]
      const directions = [
        [-1, -1],
        [-1, 1],
        [0.61, 1],
        [1.45, -1]
      ]
      for (let i = 0; i < 4; i++) {
        let [ox, oy] = origins[i],
          [dx, dy] = directions[i],
          len = (i === 0 ? 67 + 21 * normal : i === 2 ? 39 : 60) / Math.hypot(dx, dy)
        let p = E(t, begin + 0.8 + 0.24 * i, begin + 1.49 + 0.24 * i)
        if (p > 0.035)
          arrow(
            ox,
            oy,
            ox + len * dx * p,
            oy + len * dy * p,
            cols[i],
            3.1 + (!i ? 1.9 * normal : 0),
            1 - (i ? 0.38 * focus : 0),
            Math.min(12, 40 * p)
          )
      }
      if (full) {
        let right = win(t, 3065.2, 3075.5, 0.75)
        line(79, 358, 88, 349, W, 2.5, right)
        line(88, 349, 97, 358, W, 2.5, right)
        let dy = mix(-29, 29, E(t, 3076.6, 3078.72))
        disk(249 - dy, 206 - dy, 7, W, crossing)
        if (chosen) {
          // Orthogonal projections back to each of the zero lines.
          let a = E(t, 3086.17, 3088.23),
            b = E(t, 3094.25, 3097.02)
          if (a > 0.03) arrow(208.5, 246.5, 208.5 - a * 22, 246.5 - a * 22, W, 3.1, chosen, 8)
          if (b > 0.03) arrow(134, 266, 134 + b * 42, 266 - b * 42, red, 3.8, chosen, 9)
        }
      }
    })
    for (let i = 0; i < 4; i++) {
      let col = cols[i]
      for (let j = 0; j < groups[i].length; j++) {
        let [u, v] = groups[i][j],
          p = E(t, begin + 0.05 * i + 0.09 * j, begin + 0.52 + 0.05 * i + 0.09 * j)
        let sel = i === 0 && j === 1 ? chosen : 0
        disk(u, v, (9.3 + sel) * p, K)
        disk(u, v, (6.9 + sel) * p, col)
        if (sel) ring(u, v, 11.4, W, 1.9, sel)
      }
      if (s > 1.2)
        label(names[i], ...tag[i], 30, col, E(t, begin + 0.1 * i, begin + 0.65 + 0.1 * i), { weight: 600 })
    }
  })
  if (full) {
    const X = u => x + (u - 273) * s,
      H = v => y + (v - 317) * s
    for (let i = 0; i <= 3; i++) {
      let a = [3025.84, 3054.5, 3082.52, 3083.43][i],
        fade = 1 - E(t, i <= 1 ? 3125.18 : 3085.79, i <= 1 ? 3127.1 : 3087.2)
      put('level' + i, X(388 - i * 55), H(92), 44, t, a, 0.69, focus * fade)
    }
    put('normal', X(34), H(212), 51, t, 3050.74, 1.06, normal)
    put('positive', X(253), H(173), 48, t, 3075.7, 0.65, crossing)
    put('negative', X(290), H(202), 48, t, 3077.6, 0.65, crossing)
  }
}
function question(t) {
  const shown = win(t, 3004.58, 3131.96, 0.98)
  scope(shown, () => {
    geometry(t, 3004.28, 'explain')
    const r = row('soft', 1415, 243, 51)
    paint(r, t, 3004.75, 0.46, 1.68)
    const prev = 1 - E(t, 3027.16, 3028.91)
    put('zero', 1390, 504, 72, t, 3009.35, 1.61, prev)
    put('dogzero', 1390, 676, 72, t, 3010.58, 1.64, prev)
    underline({ x: 1390, y: 504, w: 363, h: 69 }, t, 3020.6, 3027.92, sky)
    const set = row('set', 1415, 492, 64)
    const later = E(t, 3085.68, 3087.34)
    let times = [3028.65, 3029, 3032.82, 3034.2, 3035.06, 3042.93, 3044.45, 3044.94, 3045.21]
    Object.values(set).forEach((m, i) => drawPart(m, t, times[i], i === 2 ? 1.81 : 0.81, 1 - later))
    underline(set.theta, t, 3037.91, 3041.21, sky)
    pen(set.zero, t, 3045.7, 3048.5, 12, sky)
    const unit = { x: 1415, y: 694 - 188 * later, s: 73 }
    if (t > 3054) {
      put('one', unit.x, unit.y, unit.s, t, 3055.7, 2.96, 1 - E(t, 3110, 3111.52))
      underline({ x: unit.x, y: unit.y, w: 331, h: 64 }, t, 3058.8, 3062.14, sky)
      pen({ x: unit.x, y: unit.y, w: 347, h: 71 }, t, 3088.94, 3092.72, 24, sky)
    }
    put('neg', 1415, 694, 73, t, 3098.85, 2.58, 1 - E(t, 3110, 3111.52))
    // The instructor points to the numerator rather than the denominator.
    pen({ x: r.prob.x + 70, y: r.prob.y - 52, w: 108, h: 48 }, t, 3104.68, 3109.38, 12)
    put('zero', 1415, 506, 73, t, 3111.13, 1.71)
    put('one', 1415, 694, 73, t, 3122.96, 1.01, 1 - E(t, 3125.06, 3125.79))
    put('dogzero', 1415, 694, 73, t, 3125.54, 1.6)
    underline({ x: 1415, y: 506, w: 356, h: 68 }, t, 3114.8, 3122.99, sky)
  })
}
// Two independently posed animals in one field of view. The moving window
// answers the instructor's local, binary question before returning the list.
function pet(t, x, y, s, isDog) {
  scope(1, () => {
    c.translate(x, y)
    c.scale(s, s)
    let fur = isDog ? '#FF8657' : sky,
      dark = isDog ? '#AE4A2D' : '#137FA9',
      light = isDog ? cream : '#D5F7FF'
    const face = isDog ? -1 : 1,
      wag = isDog ? 8 * sin(t * 5) : 13 * sin(t * 1.65)
    const look = win(t, 3142, 3149, 0.71) + win(t, 3165, 3174, 0.93)
    const k =
      blink(t, 3136.2 + isDog) *
      blink(t, 3146.4 + isDog) *
      blink(t, 3154.6 + isDog) *
      blink(t, 3162.5 + isDog) *
      blink(t, 3172.1 + isDog) *
      blink(t, 3181.3 + isDog) *
      blink(t, 3189.2 + isDog)
    const tail = isDog
      ? [
          [62, 143],
          [144, 146],
          [157, 77],
          [149 + wag * 3, 55]
        ]
      : [
          [-45, 150],
          [-226, 190],
          [-179, 13],
          [-144 + wag, 59]
        ]
    curve(tail, fur, 31)
    disk(...tail[3], 16, light)
    oval(0, 77, 97, 116, fur)
    oval(0, 98, 61, 90, light)
    for (let j of [-1, 1]) {
      oval(j * 53, 143, 28, 64, fur)
      oval(j * 55, 187, 35, 17, light)
      line(j * 54, 183, j * 56, 201, dark, 2.5)
    }
    c.translate(0, -63 + 3 * sin(t * 2 + isDog))
    c.rotate((isDog ? 1 : -1) * (0.04 + 0.13 * look))
    if (!isDog)
      for (let j of [-1, 1])
        scope(1, () => {
          c.scale(j, 1)
          shape('M 37 -78 Q 112 -151 118 -139 Q 123 -74 103 -20Z', fur)
          shape('M 62 -78 L 107 -119 L 100 -47Z', P)
        })
    oval(0, 0, 127, 101, fur)
    if (isDog) {
      for (let i of [-1, 1]) oval(i * 107, -27, 47, 91, dark, -i * 0.47)
      oval(-49, -9, 49, 63, cream, 0.32)
      oval(0, 45, 63, 52, cream)
      shape('M -17 66 C -22 123 32 121 19 64Z', P)
      line(0, 71, 0, 93, red, 3)
    } else {
      oval(0, 61, 79, 39, light)
      for (let i = -1; i <= 1; i++) shape('M ' + (i * 29 - 7) + ' -95 l 16 0 -8 ' + (i ? 26 : 36) + 'Z', dark)
      for (let i of [-1, 1]) for (let j of [0, 1, 2]) line(66 * i, 42 + 8 * j, 158 * i, 31 + 22 * j, W, 3.5)
    }
    for (let j of [-1, 1]) eye(45 * j, -6, 26, face * (0.14 + 0.19 * look) - 0.12 * j, 0.12, k)
    oval(0, 32, isDog ? 25 : 15, isDog ? 17 : 10, ink)
    for (let j of [-1, 1])
      curve(
        [
          [0, 40],
          [3 * j, 71],
          [32 * j, 72],
          [40 * j, 53]
        ],
        ink,
        4.7
      )
  })
}
function windowRect(x, y, w, h, col, a = 1, width = 4) {
  scope(a, () => {
    c.beginPath()
    c.rect(x - w / 2, y - h / 2, w, h)
    stroke(col, width)
  })
}
function two(t) {
  const scan = E(t, 3155, 3157.47),
    list = E(t, 3179.67, 3182.06)
  const search = E(t, 3157.47, 3160.35) - E(t, 3162.6, 3165.9) + E(t, 3168.94, 3169.83)
  const zoom = E(t, 3146.77, 3148.12),
    side = mix(949, 673, zoom),
    cy = 453
  scope(win(t, 3131.47, 3193.7, 1), () => {
    const size = mix(1, 0.89, zoom)
    let pictureW = 1342 * size,
      pictureH = 677 * size
    windowRect(side, cy, pictureW, pictureH, W, 1, 3)
    for (let i of [0, 1]) {
      scope(E(t, 3132 + i * 1.5, 3133.72 + i * 1.5), () =>
        pet(t, side + (2 * i - 1) * 299 * size, 475, 1.21 * size, i)
      )
    }
    if (scan < 1) {
      const m = row('soft', 1579, 421, 37)
      paint(m, t, 3147.56, 0.4, 1.38, 1 - E(t, 3154.81, 3155.8))
      pen(m.lhs, t, 3150.18, 3153.32, 14, sky)
    }
    if (scan > 0) {
      const boxX = side + (2 * search - 1) * 299 * size
      const color = search > 0.5 ? apricot : sky
      let start = E(t, 3154.85, 3157.2)
      windowRect(
        mix(side, boxX, start),
        cy,
        mix(pictureW, 471, start),
        mix(pictureH, 560, start),
        color,
        scan,
        6
      )
      let d = win(t, 3168.7, 3170.12, 0.36)
      let a = E(t, 3167.9, 3168.68)
      let neg = win(t, 3169.42, 3179.34, 0.44)
      const labels = win(t, 3155.8, 3163.7, 0.76)
      scope(labels, () => pet(t, 1592, 410, 0.85, search > 0.5 ? 1 : 0))
      scope(win(t, 3163.4, 3168.23, 0.7), () => pet(t, 1592, 408, 0.83, 0))
      label('cat?', 1593, 687, 59, sky, win(t, 3163.7, 3168.2, 0.5))
      label('cat', 1593, 435 - 103 * list, 75, sky, a - E(neg, 0, 0.55))
      label('not cat', 1593, 435, 69, apricot, E(neg, 0.49, 1))
      if (list > 0) {
        windowRect(side - 299 * size, cy, 471, 560, sky, list, 6)
        label('dog', 1593, 542, 75, apricot, list)
        brace(1593, 404, 196, 0, sky, E(list, 0.77, 1))
        brace(1593, 616, 196, 0, apricot, list)
      }
    }
  })
}
const rawBar = i => [390 + 366 * i, 737 - 229 * Number(raw[i]) - 43]
const compactX = [819, 1190, 1561]
function chart(t) {
  const build = E(t, 3193.55, 3196.06),
    norm = E(t, 3205.1, 3207.28),
    again = E(t, 3343.36, 3344.54)
  const compare = win(t, 3230.75, 3242.87, 1.58)
  const second = t > 3335
  const alpha = second ? 1 : win(t, 3193, 3246, 1)
  scope(alpha, () => {
    const fade = second ? win(t, 3344.09, 3350.49, 0.65) : 1 - E(t, 3243.41, 3245.29)
    const headings = second ? win(t, 3343.58, 3350.82, 0.51) : 1 - E(t, 3243.41, 3244.46)
    scope(1, () => {
      c.translate(-108 * compare, 55 * compare)
      c.scale(1 - 0.26 * compare, 1 - 0.1 * compare)
      const f = row('score', mix(940, 577, norm), 125, 69)
      paint(f, t, 3193.56, 0.27, 1.11, headings)
      const r = row('out', 1305, 125, 60)
      paint(r, t, 3205.27, 0.39, 1.48, headings)
      if (second) pen(f.prod, t, 3344.66, 3348.14, 18, sky)
      segment(232, 737, 1751, 737, W, t, 3193.23, 1.5, fade)
      for (let i = 0; i < 4; i++) {
        const a = E(t, 3194.6 + 0.36 * i, 3196.25 + 0.36 * i)
        const p = E(t, 3206.72 + 0.57 * i, 3208.15 + 0.57 * i)
        const [x0, y0] = rawBar(i),
          x = x0 + (1 - norm) * 54
        let h = 229 * Number(raw[i]) * a,
          b = 229 * Number(probs[i]) * p
        const focus =
          win(t, 3197.16 + i * 0.72, 3201.49 + i * 0.66, 0.47) +
          win(t, 3345.2 + i * 0.98, 3347.5 + i * 0.96, 0.5)
        const v = win(t, 3213 + i * 0.87, 3217.51 + i * 0.55, 0.5)
        box(x - 59, 737 - h, 118, h, sky, fade)
        box(x + 59, 737 - b, 118, b, red, fade)
        if (h > 0.1)
          put('raw' + i, x, 737 - h - 43, 50, t, 3196.12 + 0.32 * i, 0.69, second ? fade : headings)
        if (b > 0.1) put('pr' + i, x + 118, 737 - b - 43, 44, t, 3207.82 + 0.57 * i, 0.81, fade)
        ring(x, 737 - h - 43, 49, sky, 4, fade * focus)
        const labelWeight = E(t, 3221.31 + 0.33 * i, 3222.22 + 0.33 * i)
        label('Class ' + (i + 1), x0 + 55, 801, 47, W, fade * a * (1 - E(labelWeight, 0, 0.57)))
        label(names[i], x0 + 55, 801, 50, cols[i], fade * a * E(labelWeight, 0.43, 1), { weight: 600 })
        if (i < 2 && !second) {
          const u = 3209.8 + 2.06 * i,
            k = E(t, u, u + 1.48),
            show = win(t, u, 3216.61, 0.78)
          const ar = [
            [x + 44, 737 - h - 45],
            [x + 146, 737 - h - 45],
            [x + 153, 737 - b - 145],
            [x + 126, 737 - b - 81]
          ]
          if (show > 0.001) {
            curve(ar, red, 4.5, show, k)
            tip(ar, red, 13, show, k)
          }
        }
        if (v > 0) ring(x + 118, 737 - b - 43, 55, red, 4, v)
      }
      const summing = win(t, 3215.5, 3222.14, 0.71) * (1 - E(t, 3221.33, 3221.71))
      if (summing > 0) {
        const targets = [764, 989, 1214, 1439]
        for (let i = 0; i < 4; i++) {
          let [x] = rawBar(i)
          let from = { x: x + 118, y: 737 - 229 * Number(probs[i]) - 43, s: 44 }
          let dest = { x: targets[i], y: 314, id: 'pr' + i, s: 51 }
          copy(from, dest, t, 3215.53 + 0.44 * i, 3217.13 + 0.44 * i, -47, 0, summing)
          if (i) put('plus', targets[i] - 112.5, 314, 45, t, 3216.86 + 0.44 * i, 0.61, summing)
        }
        put('equal', 1549, 314, 50, t, 3218.75, 0.8, summing)
        put('oneb', 1621, 314, 54, t, 3219.33, 0.69, summing)
      }
      if (!second) put('sum', 1214, 299, 57, t, 3221.48, 1.48, fade * (1 - compare))
    })
    if (compare) {
      scope(E(compare, 0.71, 1), () => geometry(t, 3230.75, 'sample', 1509, 447, 1.02))
      put('x', 1338, 293, 61, t, 3234.13, 0.85, E(compare, 0.71, 1))
    }
  })
}
function numeric(t) {
  const returnFromChart = t > 3335
  const band = returnFromChart
    ? E(t, 3350.45, 3351.05) * (1 - E(t, 3368.83, 3369.83))
    : win(t, 3243, 3301.62, 1)
  scope(band, () => {
    const a = returnFromChart ? 0 : E(t, 3243.54, 3245.54)
    const calc = returnFromChart ? 0 : win(t, 3263.6, 3276.78, 1.18)
    const rep = returnFromChart ? 0 : win(t, 3277.3, 3286.4, 1.24)
    const formula = 1 - E(calc, 0, 0.5)
    const r = row('vector', 352, 120, 68)
    const vector = returnFromChart ? E(t, 3350.8, 3351.33) : 1
    paint(r, t, 3244.28, 0.39, 1.04, vector)
    underline(r.prod, t, 3269.74, 3273.8, sky)
    underline(r.prod, t, 3351.32, 3355.72, sky)
    const mid = returnFromChart ? E(t, 3354.67, 3357.17) : 0
    const detail = 1 - E(mid, 0, 0.36)
    if (calc > 0) {
      scope(E(calc, 0.5, 1), () => geometry(t, 3263.6, 'sample', 354, 467, 0.92))
    }
    put('exp', 352, 278, 72, t, 3252.76, 1.12, detail * formula)
    put('weight', 352, 585, 54, t, 3256.48, 1.46, detail * formula)
    put('p', 352, 714, 65, t, 3258.5, 0.8, detail * formula)
    bracket(677, 1706, 120, 51, t, 3245.46, 1, vector)
    put('equal', 587, 120, 56, t, 3245.03, 0.81, vector)
    bracket(677, 1706, 714, 49, t, 3258.73, 1, detail)
    put('approx', 587, 714, 56, t, 3258.51, 0.71, detail * (1 - calc))
    const norm = E(t, 3254, 3255.35)
    const expand = E(t, 3255.15, 3256.12)
    for (let i = 0; i < 3; i++) {
      const x = compactX[i],
        j = channels[i]
      let [u, v] = rawBar(j)
      let p = returnFromChart ? 1 : E(t, 3243.86 + 0.103 * i, 3245.49 + 0.103 * i)
      const [x0, y0] = arc([u, v], [x, 120], p, -33)
      const item = { x: x0, y: y0, s: mix(50, 68, p), id: 'raw' + j }
      drawPart(item, t, 0, 0.1, returnFromChart ? vector : E(p, 0.18, 0.39) * (1 - E(t, 3300.46, 3301.17)))
      pen({ x, y: 120, w: 108, h: 66 }, t, 3249.6 + 0.92 * i, 3251.7 + 0.92 * i, 13, sky)
      let k = E(t, 3252.98 + i * 0.19, 3254.17 + i * 0.19)
      let dest = { x: x - 91, y: 276, s: 60, id: 'power' + i }
      if (k > 0) {
        copy(item, dest, t, 3252.98 + i * 0.19, 3254.17 + i * 0.19, -4, 10, detail * E(k, 0.52, 0.84))
        put('approx', x, 276, 46, t, 3253.87 + i * 0.18, 0.52, detail)
        put('ex' + i, x + 96, 276, 52, t, 3254.19 + i * 0.17, 0.82, detail)
      }
      let num = { x, y: 510, s: 54, id: 'ex' + i },
        den = { x, y: 604, s: 54, id: 'total' }
      copy(
        { x: x + 96, y: 276, s: 52 },
        { x: x - 89, y: 401, s: 48, id: 'ex' + i },
        t,
        3254.74 + 0.17 * i,
        3255.64 + 0.17 * i,
        13,
        0,
        detail
      )
      if (i < 2) put('plus', x + 96, 401, 43, t, 3255.12 + 0.19 * i, 0.6, detail)
      const total = { x: 1730, y: 401, s: 55, id: 'total' }
      if (i === 2) {
        put('equal', x + 56, 401, 41, t, 3255.71, 0.64, detail)
        drawPart(total, t, 3256.04, 0.75, detail)
      }
      const lift = E(t, 3256.19 + i * 0.16, 3257.14 + i * 0.16)
      if (lift > 0.4)
        drawPart(move({ x: x - 89, y: 401, s: 48 }, num, lift), t, 0, 1, detail * E(lift, 0.4, 0.67))
      segment(x - 94, 557, x + 94, 557, W, t, 3256.58 + i * 0.11, 0.5, detail)
      // Drop the common sum outside all three fraction bars. Fan it out
      // on the denominator baseline, after each copy has room to be read.
      const drop = E(t, 3256.76, 3257.31),
        fan = E(t, 3257.25, 3258.35)
      if (drop > 0.23) {
        const corner = { x: 1750, y: 604, s: 54, id: 'total' }
        const travel = fan > 0 ? move(corner, den, fan) : move(total, corner, drop)
        const reveal = i === 0 ? E(drop, 0.23, 0.57) : E(fan, 0.39 + 0.02 * i, 0.56 + 0.055 * i)
        drawPart(travel, t, 0, 1, detail * reveal)
      }
      copy(
        { x, y: 631, s: 50 },
        { x, y: 714, s: 64, id: 'out' + i },
        t,
        3258.08 + 0.21 * i,
        3259.5 + 0.21 * i,
        0,
        0,
        detail
      )
      if (!returnFromChart) {
        const emphasize = (a, b, y, col, w, dy = 13) =>
          underline({ x, y, w, h: 57 }, t, a + i * 0.32, b + i * 0.24, col, dy)
        emphasize(3273.26, 3276.72, 120, sky, 100)
        emphasize(3277.45, 3280.29, 279, Y, 278)
        emphasize(3280.36, 3282.02, 401, Y, 291, 8)
        emphasize(3282.07, 3284.51, 604, Y, 157)
        emphasize(3284.17, 3286.91, 714, red, 171)
      }
    }
    if (!returnFromChart) {
      let loss = row('loss', 1171, 828, 54)
      put('onev', 421, 828, 54, t, 3286.26, 1.41)
      let i = 0
      for (let [k, m] of Object.entries(loss)) {
        if (k === 'p') {
          const p = E(t, 3287.11, 3288.53)
          const arrived = move({ x: compactX[0], y: 714, s: 64 }, m, p)
          arrived.x = mix(compactX[0], m.x, E(p, 0.07, 0.66))
          drawPart(arrived, t, 0, 1, E(p, 0.36, 0.71))
        } else drawPart(m, t, 3287 + i * 0.23, 0.88)
        i++
      }
    }
    if (mid && t < 3368.83) {
      scope(mid, () => {
        const dx = row('dx', 503, 385, 75),
          dj = row('dj', 1375, 385, 75)
        paint(dx, t, 3354.64, 0.25, 0.78)
        paint(dj, t, 3355.11, 0.25, 0.78)
        underline(dx.dim, t, 3359, 3366.74, Y)
        underline(dj.dim, t, 3359.4, 3366.74, mint)
        let dot = row('inner', 960, 677, 84)
        copy(dx.x, dot.x, t, 3362.12, 3364.87, -25, 0, E(t, 3363.24, 3363.92))
        copy(dj.j, dot.j, t, 3362.3, 3365.05, -25, 0, E(t, 3363.42, 3364.1))
        drawPart(dot.dot, t, 3363.87, 0.84)
        drawPart(dot.in, t, 3365.19, 0.79)
        drawPart(dot.out, t, 3365.67, 0.85)
      })
    }
  })
}
function bracket(l, r, y, h, t, a, d = 1, alpha = 1) {
  const p = E(t, a, a + d)
  if (p < 0.002) return
  for (let i of [-1, 1]) {
    const x = i < 0 ? l : r
    line(x, y - h, x, y - h + 2 * h * p, W, 4, alpha)
    line(x, y - h, x - 21 * i * p, y - h, W, 4, alpha)
    line(x, y - h + 2 * h * p, x - 21 * i * p, y - h + 2 * h * p, W, 4, alpha)
  }
}
function dimensions(t) {
  const flip = E(t, 3314.58, 3316.08)
  scope(win(t, 3300.94, 3344.16, 0.9), () => {
    if (flip < 1)
      scope(1 - flip, () => {
        const p = row('all', 970, 191, 109)
        paint(p, t, 3300.98, 0.35, 1.28, 1 - E(flip, 0, 0.53))
        underline(p.tr, t, 3302, 3305.94, mint)
        const inner = row('inner', 602, 479, 69)
        paint(inner, t, 3305.99, 0.42, 1.05)
        pen(inner.out, t, 3308.45, 3312.55, 20, sky)
        for (let i = 0; i < 3; i++) {
          const pos = { x: 1365, y: 430 + i * 140, s: 69, id: 'raw' + channels[i] }
          drawPart(pos, t, 3309.82 + 0.51 * i, 1.05)
        }
        bracket(1225, 1505, 568, 205, t, 3310, 0.98)
        underline(p.tr, t, 3311.18, 3314.61, mint)
        underline(p.x, t, 3311.38, 3314.61, Y)
      })
    if (flip > 0)
      scope(flip, () => {
        scope(1 - E(t, 3343.07, 3343.58), () => geometry(t, 3314.63, 'base'))
        const sm = row('soft', 1415, 195, 52)
        paint(sm, t, 3314.78, 0.28, 1.1, E(flip, 0.43, 0.88) * (1 - E(t, 3343.14, 3343.62)))
        const dx = row('dx', 1415, 388, 68),
          dj = row('dj', 1415, 561, 68),
          dot = row('inner', 1415, 738, 72)
        paint(dx, t, 3317.9, 0.61, 1.4)
        underline(dx.dim, t, 3321.78, 3326.57, Y)
        const bias = win(t, 3323.47, 3327.87, 0.61)
        if (bias) {
          const q = [
              [1143, 438],
              [1209, 446],
              [1221, 433],
              [1243, 412]
            ],
            p = E(t, 3324.2, 3325.3)
          curve(q, Y, 4, bias, p)
          tip(q, Y, 12, bias, p)
          put('oneb', 1114, 430, 57, t, 3324.1, 0.75, bias)
        }
        underline(sm.prob, t, 3328.05, 3331.53, mint)
        paint(dj, t, 3331.1, 0.83, 1.58)
        copy(dx.x, dot.x, t, 3336.4, 3337.92, -3, -141)
        drawPart(dot.dot, t, 3337.13, 0.7)
        copy(dj.j, dot.j, t, 3337.41, 3338.64, 0, 0, E(t, 3337.94, 3338.32))
        drawPart(dot.in, t, 3338.68, 0.62)
        drawPart(dot.out, t, 3339.23, 0.74)
        pen(dot.out, t, 3340.28, 3343.82, 18, sky)
        pen({ x: sm.prob.x + 71, y: sm.prob.y - 55, w: 99, h: 50 }, t, 3340.96, 3343.62, 15, red)
      })
  })
}
function plotHouse(t, x, y, s = 1) {
  let lot = E(t, 3382, 3384),
    floor = E(t, 3381.42, 3382.6)
  scope(1, () => {
    c.translate(x, y)
    c.scale(s, s)
    shape('M -304 88 L -23 -38 L 286 87 L 7 224 Z', '#16584B', mint, 4 + 2 * lot)
    shape('M 70 111 L 117 89 L 241 106 L 192 132 Z', '#76D8A4')
    shape('M -161 87 L -161 -39 L 5 -112 L 5 13 Z', '#27768E', ink, 3)
    shape('M -161 87 L 27 164 L 27 36 L -161 -39 Z', '#117FB5', sky, 3)
    shape('M 27 164 L 163 100 L 163 -36 L 96 -149 L 27 36 Z', '#9AE9FB', sky, 3)
    shape('M -188 -33 L 12 46 L 96 -149 L -112 -219 Z', red, ink, 4)
    for (let i = 0; i < 6; i++)
      line(-169 + 29 * i, -31 + 11.36 * i, -95 + 29 * i, -208 + 9.7 * i, '#A5353B', 3)
    shape('M 8 50 L 96 -149 L 181 -22 L 170 -14 L 100 -112 L 19 60 Z', cream)
    shape('M 63 147 L 63 58 L 106 37 L 106 126Z', sea, ink, 2)
    disk(98, 85, 4, Y)
    for (let i = 0; i < 3; i++)
      scope(1, () => {
        c.translate(-141 + 58 * i, 10 + i * 23)
        c.transform(1, 0.39, 0, 1, 0, 0)
        box(0, 0, 34, 49, cream)
        line(17, 0, 17, 49, sea, 3)
        line(0, 24, 34, 24, sea, 3)
      })
    shape('M -161 87 L 27 164 L 163 100', null, Y, 6 * floor + 0.1)
  })
}
function features(t) {
  const house = E(t, 3377.77, 3379.45),
    close = E(t, 3409.8, 3412.55)
  const link = E(t, 3414.8, 3418.67)
  // Retreat only the row of numerical scores. The two vector dimensions and
  // their scalar inner product are still the expressions he is pointing to.
  scope(1 - E(t, 3427.99, 3428.93), () => {
    const change = E(t, 3368.83, 3370.03),
      s = mix(75, 71, change)
    const r = row('dx', mix(503 + 2 * change, 1082, house), mix(385, 149, house), s)
    const q = row('dj', mix(1375, 1578, house), mix(385, 149, house), s)
    paint(r, t, 0)
    paint(q, t, 0)
    underline(q.j, t, 3369.62, 3374.5, mint)
    underline(q.dim, t, 3375.1, 3377.77, mint)
    underline(r.dim, t, 3376.14, 3377.77, Y)
    paint(row('inner', 960, 677, 84), t, 0, 0.3, 1, 1 - house)
    scope(E(house, 0.65, 1) * (1 - E(close, 0, 0.5)), () => plotHouse(t, 452, 421, 1.17))
    const bg = win(t, 3380.85, 3409.6, 0.53)
    if (bg) {
      label('square footage', 456, 743, 49, Y, bg)
      label('lot size', 455, 816, 49, mint, bg * E(t, 3382.21, 3383.16))
    }
    const ys = [312, 434, 556, 687, 793]
    const fx = 1082,
      ft = 1578
    if (house) {
      bracket(fx - 116, fx + 116, 544, 307, t, 3379.7, 0.9)
      bracket(ft - 116, ft + 116, 544, 307, t, 3391.13, 1.15)
      const fields = ['oneb', 'field0', 'field1', 'fv', 'field2'],
        coefs = ['theta0', 'coef0', 'coef1', 'cv', 'coef2']
      for (let i = 0; i < 5; i++) {
        const shoot = [3379.93, 3381.2, 3382.24, 3383.76, 3385.39][i]
        let y = ys[i]
        put(fields[i], fx, y, 67, t, shoot, 0.82)
        put(coefs[i], ft, y, 65, t, 3391.38 + i * 0.75, 1.01)
        if (i !== 3) {
          let p = win(t, 3393.04 + i * 0.61, 3409.4, 0.83)
          ray(fx + 143, y, ft - 146, y, W, t, 3393.04 + i * 0.61, 0.87, p)
        }
      }
      underline(r.dim, t, 3386.21, 3391.27, Y)
      underline(q.dim, t, 3393.29, 3396.8, mint)
      const more = win(t, 3399.02, 3405.25, 0.75)
      brace(1092, 216, 218, 20, Y, more)
      brace(1578, 216, 218, 20, mint, more)
    }
    if (close > 0) {
      scope(E(close, 0.5, 1), () => {
        pet(t, 448, 329, 0.96, 0)
        label('images', 270, 677, 55, sky)
        label('picture', 496, 677, 55, mint)
      })
      for (let i = 0; i < 2; i++) {
        let qr = path([632, 307 + i * 369], [903, 448 + i * 137])
        const p = E(t, 3414.8 + i * 0.28, 3417 + i * 0.19)
        if (p > 0.01) {
          curve(qr, i ? mint : sky, 4.2, 1, p)
          tip(qr, i ? mint : sky, 13, 1, p)
        }
      }
      for (let i of [0, 1, 2, 4]) {
        const y = ys[i]
        if (link) line(fx + 140, y, ft - 140, y, mint, 3.5, link)
      }
    }
  })
}
function samples(t) {
  const intro = E(t, 3428.08, 3430.22),
    stack = E(t, 3440.22, 3442.78),
    compact = E(t, 3468.85, 3471.08)
  scope(E(t, 3427.93, 3428.84), () => {
    let r = row('all', 946, 162, 103)
    paint(r, t, 3428.2, 0.29, 0.95, 1 - compact)
    underline(r.x, t, 3430.7, 3434.08, Y)
    const x0 = mix(557, 415, stack)
    const data = [x0, x0 + 221, x0 + 600]
    const appear = E(t, 3432.83, 3434.38)
    if (compact < 1) {
      scope(1 - compact, () => {
        put('x', x0, 350, 71, t, 3430.05, 0.7, 1 - stack)
        put('cap', x0 + 290, 325, 75, t, 3440.47, 0.92, stack)
        for (let i = 0; i < 3; i++) {
          let q = i === 0 ? 0 : 3440.96 + i * 0.31
          if (!i && t < 3430) continue
          let xo = data[i]
          const shown = i ? stack : 1
          put('sample' + i, xo, 555, 72, t, i ? q : 3436.57, 1.03, i ? shown : E(stack, 0.45, 0.94))
          if (!i && stack < 1) {
            for (let j = 0; j < 5; j++)
              put(
                ['oneb', 'field0', 'field1', 'fv', 'field2'][j],
                xo,
                416 + j * 68,
                53,
                t,
                3431.27 + 0.22 * j,
                0.75,
                1 - E(stack, 0, 0.49)
              )
          }
        }
        put('dots', x0 + 402, 555, 62, t, 3441.74, 0.69)
        bracket(x0 - 123, mix(x0 + 123, x0 + 718, E(stack, 0, 0.64)), 555, 178, t, 3430.75, 0.84)
        pen({ x: x0, y: 555, w: 134, h: 213 }, t, 3445.63, 3457.51, 13, Y)
        pen({ x: x0, y: 555, w: 134, h: 213 }, t, 3464.01, 3468.46, 13, Y)
        bracket(1311, 1563, 555, 183, t, 3434.16, 0.89)
        for (let i = 0; i < 4; i++) {
          if (i === 2 && t >= 3440.22 && t < 3442.78) {
            put('sv', 1437, 421 + i * 89, 61 - 8 * stack, t, 0)
            continue
          }
          put(
            ['z1', 'z2', 'sv', 'zk'][i],
            1437,
            421 + i * 89,
            61,
            t,
            3434.11 + i * 0.33,
            0.87,
            1 - E(stack, 0.12, 0.5)
          )
          put(
            ['z11', 'z21', 'sv', 'zk1'][i],
            1437,
            421 + i * 89,
            53,
            t,
            3440.68 + i * 0.13,
            0.8,
            E(stack, 0.44, 0.79)
          )
        }
        put('z', 1437, 306, 70, t, 3433.66, 0.69, 1 - E(stack, 0, 0.48))
        put('zfirst', 1437, 306, 70, t, 3441.12, 0.83, E(stack, 0.45, 0.91))
        let edge = win(t, 3434.4, 3440.63, 0.74)
        ray(744, 555, 1231, 555, W, t, 3434.54, 0.96, edge)
        put('tr', 987, 484, 69, t, 3434.59, 0.91, edge)
        scope(win(t, 3447.2, 3450.59, 0.5), () => pet(t, 183, 554, 0.56, 0))
        scope(win(t, 3450.5, 3453.63, 0.6), () => plotHouse(t, 174, 555, 0.36))
        const txt = win(t, 3457.6, 3464.17, 0.75)
        for (let i = 0; i < 4; i++)
          label(names[i], 178, 410 + i * 95, 54, cols[i], txt * E(t, 3458.78 + i * 0.51, 3459.66 + i * 0.51))
      })
    }
    if (compact > 0) {
      scope(compact, () => {
        let m = row('matrix', 484, 421, 90)
        drawPart(move(r.tr, m.tr, compact), t, 0)
        put('cap', mix(x0 + 290, m.x.x, compact), mix(325, m.x.y, compact), m.x.s, t, 0)
        drawPart(m.eq, t, 3470.57, 0.81)
        bracket(836, 1745, 424, 148, t, 3471.14, 1.1)
        for (let i = 0; i < 3; i++) {
          const pos = [971, 1223, 1604][i]
          // Write each score in its own column. The sample row has already left.
          put('score' + i, pos, 421, 75, t, 3471.78 + 0.46 * i, 1.16)
        }
        put('dots', 1404, 421, 64, t, 3472.71, 0.59)
        bracket(836, 1745, 729, 96, t, 3474.79, 0.78)
        put('cap', 568, 729, 75, t, 3474.81, 0.85)
        put('equal', 731, 729, 63, t, 3475.38, 0.78)
        for (let i = 0; i < 3; i++)
          put('sample' + i, [971, 1223, 1604][i], 729, 65, t, 3475.57 + i * 0.35, 0.77)
        put('dots', 1404, 729, 57, t, 3476.63, 0.68)
        for (let i = 0; i < 3; i++) {
          const u = [971, 1223, 1604][i]
          ray(u, 609, u, 478, sky, t, 3477.7 + i * 0.53, 0.83)
        }
      })
    }
  })
}
function draw(t) {
  if (t < 3005.56) sampling(t)
  if (t >= 3004.23 && t < 3132.38) question(t)
  if (t >= 3131.43 && t < 3193.76) two(t)
  if ((t >= 3193 && t < 3246) || (t >= 3343 && t < 3352)) chart(t)
  if ((t >= 3243 && t < 3301.65) || (t >= 3350 && t < 3369.85)) numeric(t)
  if (t >= 3300.92 && t < 3344.17) dimensions(t)
  if (t >= 3368.83 && t < 3428.94) features(t)
  if (t >= 3427.9) samples(t)
}
module.exports = { init, draw }
