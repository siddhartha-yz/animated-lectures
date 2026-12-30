'use strict'
// Lecture 4, 2232.483–2933.533, original classroom clock.
// Cat, Dog, Car and Bus, and the entire driving gag, are the lecturer's.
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
  scope,
  stroke,
  disk,
  line,
  grad,
  curve,
  beam,
  tip,
  brace,
  write,
  label,
  box,
  arrow
} = require('../../core/stage.cjs')
const { PI, sin, cos, exp, log, abs, max, min, pow, sqrt, hypot } = Math
const tau = 2 * PI
const blue = '#48C6FF',
  red = '#FF765B',
  mint = '#52E397',
  gold = '#FFC447',
  ink = '#0D1725',
  cream = '#FFEACA'
const colors = [blue, red, mint, gold],
  names = ['Cat', 'Dog', 'Car', 'Bus'],
  weights = [0.5, 0.3, 0.1, 0.1]
const terms = {
  k: ['k', Y],
  four: ['k=4', Y],
  one: ['1', W],
  eq: ['=', W],
  plus: ['+', W],
  zero: ['0', W],
  oh: ['y\\in\\{0,1\\}^k,\\quad\\sum_{j=1}^ky_j=1', W],
  sum: ['\\sum_{j=1}^{k}p_je_j', ice()],
  ortho: ['e_i^T e_j=0\\quad (i\\ne j)', W],
  two: ['\\begin{pmatrix}p\\\\1-p\\end{pmatrix}', Y],
  all: ['0.5+0.3+0.1+0.1=1', W],
  rest: ['1-0.5-0.3-0.1=0.1', W],
  soft: ['P(y=j\\mid x;\\bar\\theta)=\\frac{\\exp(\\theta_j^Tx)}{\\sum_{i=1}^k\\exp(\\theta_i^Tx)}', W],
  eqp: ['P(y=j\\mid x;\\bar\\theta)', W],
  num: ['\\exp(\\theta_j^T x)', mint],
  den: ['\\sum_{i=1}^{k}\\exp(\\theta_i^T x)', ice()],
  product: ['\\theta_j^T x', mint],
  ex: ['\\exp(\\theta_j^T x)', mint],
  dims: ['x,\\theta_j\\in\\mathbb R^{d+1}', C],
  x: ['x', Y],
  j: ['\\theta_j', Y],
  hyper: ['\\theta_j^Tx=0', W],
  cat1: ['\\theta_1^Tx=1', blue],
  cat0: ['\\theta_1^Tx=0', blue],
  dog0: ['\\theta_2^Tx=0', red],
  dogp: ['\\theta_2^Tx>0', red],
  carp: ['\\theta_3^Tx>0', mint],
  dogn: ['\\theta_2^Tx<0', red],
  carn: ['\\theta_3^Tx<0', mint],
  logit: ['\\frac{1}{1+\\exp(-z)}', Y],
  binary: ['k=2', W],
  exp: ['e^z', mint],
  tiny: ['e^{-5}', mint],
  small: ['\\approx0.0067', mint],
  neg: ['-5', Y],
  z: ['z', W],
  low: ['d=2', C],
  high: ['d=768', Y],
  limit: ['d\\to\\infty', L],
  map: ['\\underset{j}{\\operatorname{argmax}}\\;P(y=j\\mid x;\\bar\\theta)', Y]
}
function ice() {
  return '#96DAFF'
}
for (let i = 0; i < 4; i++) {
  terms['v' + i] = ['e_' + (i + 1), colors[i]]
  terms['c' + i] = ['1', colors[i]]
  terms['p' + i] = [String(weights[i]), colors[i]]
  terms['u' + i] = ['\\theta_' + (i + 1) + '^T x', colors[i]]
  terms['s' + i] = ['\\exp(\\theta_' + (i + 1) + '^T x)', colors[i]]
}
const id = k => 'e04' + k
async function init() {
  for (const [k, [s, col]] of Object.entries(terms)) await prep(id(k), s, col)
}
function put(k, x, y, size, t = 1, a = -1, b = 0, alpha = 1) {
  const m = book.get(id(k))
  write(id(k), x, y, size, t, a, b, alpha)
  return [x, y, m.w * size, m.h * size, size]
}
function underline(p, t, a, b, col = Y) {
  const [x, y, w, h] = p,
    v = y + h / 2 + 13
  line(x - w / 2, v, x + w * (E(t, a, a + 0.7) - 0.5), v, col, 4, win(t, a, b))
}
function oval(x, y, w, h, col, rotation = 0) {
  c.beginPath()
  c.ellipse(x, y, w, h, rotation, 0, tau)
  c.fillStyle = col
  c.fill()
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
function mark(x, y, w, h, t, a, b, col = red, n = 0) {
  scope(win(t, a, b, 0.48), () => {
    c.beginPath()
    if (n) inkLoop(x, y, w, h, -PI * 0.5, PI * (2 * E(t, a, a + 0.81) - 0.5), n, -3)
    else c.ellipse(x, y, w, h, -0.044, -PI * 0.5, PI * (2 * E(t, a, a + 0.81) - 0.5))
    stroke(col, 4)
  })
}
function point(x, y, col, r = 11, a = 1) {
  disk(x, y, r + 3, K, a)
  disk(x, y, r, col, a)
}
function local(x, y, s, fn, angle = 0) {
  c.save()
  c.translate(x, y)
  c.rotate(angle)
  c.scale(s, s)
  fn()
  c.restore()
}
function poly(col, ...points) {
  c.beginPath()
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
  c.closePath()
  c.fillStyle = col
  c.fill()
}
const X = [370, 764, 1156, 1550]
// Original, single-use illustrations. A short change of expression only
// when the lecturer specifically imagines that they are angry at each other.
function face(i, t, angry = 0, look = 0) {
  const cat = i === 0,
    coat = colors[i],
    dark = cat ? '#1D87CD' : '#AE403A'
  const blink =
    1 -
    0.94 *
      max(
        ...[
          2273.18, 2276.96, 2281.61, 2285.74, 2295.57, 2301.36, 2311, 2326, 2338.4, 2352.09, 2361.54, 2370.19,
          2383.57, 2396.08
        ].map(q => pulse(t, q + i * 0.31, 0.238))
      )
  for (const side of [-1, 1]) {
    const s = side
    if (cat) {
      poly(coat, [s * 88, -5], [s * 87, -119], [s * 15, -67])
      poly('#FFABA5', [s * 73, -22], [s * 75, -92], [s * 38, -60])
    } else {
      oval(s * 75, -27, 38, 75, dark, -s * 0.35)
      oval(s * 85, -14, 17, 47, '#D75142', -s * 0.29)
    }
  }
  oval(0, -1, 92, 80, coat)
  if (!cat) {
    oval(0, -9, 20, 60, cream)
    oval(-43, -13, 37, 44, '#D04A3E', -0.24)
  } else {
    for (const s of [-1, 0, 1]) poly(dark, [s * 25 - 8, -76], [s * 25 + 8, -76], [s * 19, -42])
  }
  oval(0, 35, 64, 42, cat ? '#EBF7FC' : cream)
  for (const s of [-1, 1]) {
    oval(s * 37, -11, 20, 24 * blink, W)
    oval(s * 34 + look * 7, -8, 12, 17 * blink, ink)
    oval(s * 35 + look * 7 - 4, -15, 4, 5 * blink, W)
    line(s * 19, -43 + angry * 11, s * 55, -46 - angry * 12, ink, 7, angry)
    if (cat) for (const j of [-1, 0, 1]) line(s * 54, 28 + 9 * j, s * 115, 28 + 20 * j, '#E5F6FF', 3.6)
  }
  oval(0, 18, cat ? 12 : 22, cat ? 9 : 15, ink)
  if (!cat && angry < 0.47) {
    oval(0, 51, 19, 17, '#FF8982')
    line(0, 51, 0, 64, '#CE4840', 2.5)
  }
  for (const s of [-1, 1])
    curve(
      [
        [0, 25],
        [0, 48],
        [s * 19, 54 - angry * 13],
        [s * 25, 40 + 13 * angry]
      ],
      ink,
      4.2
    )
}
function vehicle(i, t, driver) {
  const bus = i === 3,
    col = colors[i],
    w = bus ? 241 : 281,
    b = bus ? -140 : -69
  for (const s of [-1, 1]) {
    const x = s * (w * 0.5 - 30)
    box(x - 21, 53, 42, 69, '#455365', 1, 14)
    line(x, 92, x, 111, '#778992', 4)
  }
  if (bus) {
    box(-121, -152, 242, 246, col, 1, 26)
    box(-94, -140, 188, 27, ink, 1, 8)
    for (const j of [-1, 0, 1]) disk(j * 24, -126, 5, gold)
    box(-103, -103, 206, 131, ink, 1, 13)
    box(-93, -94, 186, 114, '#19466B', 1, 11)
    if (driver < 0.45) line(0, -103, 0, 27, col, 9)
    for (const s of [-1, 1]) {
      line(s * 110, -85, s * 140, -85, col, 8)
      box(s * 140 - 9, -93, 18, 51, col, 1, 6)
    }
  } else {
    poly(col, [-138, 43], [-105, -41], [-83, -79], [74, -79], [110, -38], [138, 43])
    box(-85, -86, 170, 67, col, 1, 13)
    poly(ink, [-113, 21], [-82, -69], [82, -69], [113, 21])
    poly('#183C66', [-100, 19], [-73, -61], [73, -61], [100, 19])
    box(-141, 9, 282, 86, col, 1, 24)
  }
  scope(1 - driver, () => {
    line(-30, bus ? -81 : -54, -79, bus ? -22 : -1, '#4583A1', 10)
    line(-5, bus ? -81 : -54, -54, bus ? -22 : -1, '#4583A1', 4)
  })
  scope(driver, () => {
    const a = win(t, 2283.26, 2286.56, 0.51)
    local(0, bus ? -19 : -9, bus ? 0.6 : 0.54, () => face(bus ? 0 : 1, t, a, bus ? -1 : 1))
    c.beginPath()
    c.arc(0, 41, 39, -PI, 0)
    stroke(ink, 8)
    for (const s of [-1, 1]) disk(s * 35, 26, 11, bus ? blue : red)
  })
  box(-w / 2 + 2, 35, w - 4, 50, col, 1, 8)
  box(-66, 48, 132, 30, ink, 1, 9)
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 28)
    oval(x, 59, 16, 13, '#FFF9D4')
    box(x - 31, 80, 62, 8, '#D4E0EE', 1, 4)
  }
  line(-49, 63, 49, 63, '#90ABB9', 4)
}
function abstract(t) {
  const a = E(t, 2240.15, 2244.32),
    u = E(t, 2251.77, 2254.33)
  const y = 421 - 137 * u
  label('Claude Code', 960, 238, 68, ice(), win(t, 2238.37, 2252.18, 1.25))
  for (let j = 0; j < 4; j++) {
    const x = X[j],
      z = E(t, 2232.54 + j * 0.44, 2234.82 + j * 0.44)
    const h = E(t, 2238.83 + j * 3.13, 2240.47 + j * 3.13)
    scope(z, () => {
      for (let k = 0; k < 4; k++) {
        const w = 124 + h * (k === j ? 42 : -45)
        box(x - 83, y + 50 * k, w, 26, colors[k], k === j ? 1 : 0.84, 6)
      }
      const y0 = y + 236
      const p = E(t, 2240.34 + j * 3.13, 2242.91 + j * 3.13)
      arrow(x, y + 195, x, y0 + 14, W, 3, p)
      box(x - 70, y0 + 42, 140, 47, colors[j], p, 9)
      label('token', x, y0 + 66, 34, ink, p)
    })
  }
}
function people(t) {
  const together = win(t, 2280.38, 2288.16, 1.67)
  const driver = win(t, 2281.02, 2287.65, 1.17)
  const after = E(t, 2288.79, 2292.47)
  const drop = E(t, 2332.34, 2337.34)
  const size = 1 - 0.421 * after - 0.233 * drop
  const y = 409 + 85 * after + 174 * drop
  const recenter = E(t, 2352.16, 2356.79)
  const legend = []
  for (let i = 0; i < 4; i++) {
    const left = i === 1 || i === 2
    const u = mix(X[i], 274 + 281 * i, recenter)
    const x = mix(u, left ? 600 : 1324, together)
    const appear = E(t, 2267.67 + 0.86 * i, 2268.71 + 0.86 * i)
    legend.push(u)
    scope(appear, () => {
      if (i < 2)
        scope(1 - win(t, 2280.29, 2288.17, 0.48), () =>
          local(u, y - 163 * together, size, () => face(i, t, 0, 0))
        )
      else local(x, y + 27 + 78 * together, size + 0.49 * together, () => vehicle(i, t, driver))
      label(names[i], u, 645 + 127 * drop, 57 - 12 * drop, colors[i], 1 - win(t, 2280.31, 2288.09, 0.47))
    })
  }
  return legend
}
function cast(t) {
  put('k', 960, 423, 114, t, 2259.35, 2261.41, 1 - E(t, 2262.91, 2263.77))
  const rise = E(t, 2264.83, 2267.96)
  put('four', 960, 422 - 287 * rise, 95 - 23 * rise, t, 2263.42, 2264.99, 1 - E(t, 2287.22, 2289.39))
  people(t)
}
function delimit(x, y, w, h, t, a, s = 1) {
  const p = E(t, a, a + 1.3)
  for (const side of [-1, 1]) {
    const i = x + (side * w) / 2
    curve(
      [
        [i - side * 25 * s, y - h / 2],
        [i + side * 19 * s, y - h / 3],
        [i + side * 19 * s, y + h / 3],
        [i - side * 25 * s, y + h / 2]
      ],
      W,
      4.6 * s,
      1,
      p
    )
  }
}
function vect(i, x, y, t, size = 1) {
  const a = 2289.33 + i * 0.49,
    s = size
  delimit(x, y, 91 * s, 244 * s, t, a, s)
  for (let j = 0; j < 4; j++) {
    const start = a + 0.27 + j * 0.235
    put(j === i ? 'c' + i : 'zero', x, y + 54 * s * (j - 1.5), 47 * s, t, start, start + 0.88)
  }
}
function probabilityColumn(x, y, t, s = 1) {
  delimit(x, y, 172 * s, 352 * s, t, 2356.69, s)
  for (let i = 0; i < 4; i++) {
    put('p' + i, x, y + s * (i - 1.5) * 79, 64 * s, t, 2358.83 + 1.28 * i, 2360.03 + 1.28 * i)
  }
}
function coding(t) {
  const shift = E(t, 2332.34, 2337.34)
  const a = E(t, 2352.16, 2356.79)
  const x = people(t)
  const y = 218 + 153 * shift
  const s = 1 + 0.32 * shift
  for (let i = 0; i < 4; i++) {
    const k = [2293.22, 2303.1, 2305.37, 2306.98][i]
    vect(i, x[i], y, t, s)
    const p = put(
      'v' + i,
      x[i] + 108 * (1 - E(shift, 0.79, 1)),
      y + 219 * shift,
      59 - 7 * shift,
      t,
      k,
      k + 1.59
    )
    mark(x[i], y + 54 * s * (i - 1.5), 33 * s, 31 * s, t, k + (i ? 0 : 6.44), k + (i ? 2.47 : 9.67))
    mark(x[i], y + 54 * s * (i - 1.5), 33 * s, 31 * s, t, 2346.25 + 2.15 * i, 2352.14)
    if (i === 0) line(x[i] + 23, y - 32, x[i] + 23, y + 83, red, 3, win(t, 2301.25, 2303.15))
  }
  const pause = win(t, 2311.01, 2331.41, 1.36)
  scope(pause, () => {
    label('one-hot', 960, 799, 54, W, 1 - E(t, 2315.48, 2317.43))
    put('oh', 960, 795, 58, t, 2316.65, 2320.19)
  })
  const u = E(t, 2336.12, 2338.56)
  const v = E(t, 2338.91, 2341.41)
  scope(win(t, 2335.47, 2345.54, 0.84), () => {
    const x0 = x[0],
      x1 = x[3]
    // The diagonal connects the four ones. Leave each digit readable.
    const tip = mix(x0, x1, u)
    const height = x => y + 81 * s * ((2 * (x - x0)) / (x1 - x0) - 1)
    for (let i = 0; i < 3; i++) {
      const a = x[i] + 25,
        b = Math.min(tip, x[i + 1] - 25)
      if (b > a) line(a, height(a), b, height(b), red, 3, 1 - v)
    }
    put('ortho', 960, 116, 60, t, 2335.55, 2338.48, 1 - E(v, 0, 0.51))
    put('sum', 960, 116, 62, t, 2339.95, 2342.53)
  })
  for (let i = 0; i < 4; i++) {
    put('p' + i, x[i], 118, 61, t, 2346.32 + i * 2.12, 2348.13 + i * 2.12, 1 - E(t, 2354.88, 2357.45))
  }
  const z = win(t, 2364.71, 2374.02)
  if (t < 2379.31) probabilityColumn(1551, 393, t)
  for (const i of [0, 2]) {
    const on = i ? 2368.47 : 2365.64
    const yy = 393 + (i - 1.5) * 79
    mark(1551, yy, 68, 37, t, on, 2372.46)
    mark(x[i], 772, 62, 39, t, on, 2372.46)
    const p = E(t, on, on + 1.2)
    const a = win(t, on, 2372.62)
    // Routed clear of the basis-vector entries.
    const h = i === 0 ? 865 : 833,
      r = i === 0 ? 1300 : 1362
    const q = [
      [1477, yy],
      [r, yy + 18],
      [r + 120, h],
      [r - 75, h]
    ]
    curve(q, colors[i], 4, a, min(1, 2 * p))
    const l = [
      [r - 75, h],
      [r - 220, h],
      [x[i] + 137, h],
      [x[i] + 17, h]
    ]
    curve(l, colors[i], 4, a, max(0, 2 * p - 1))
    tip(l, colors[i], 17, a * E(t, on + 0.63, on + 0.79), max(0, 2 * p - 1))
  }
  if (t < 2379.31) label('prediction', 1551, 699, 51, mint, win(t, 2375.44, 2381.47))
}
function norm(t) {
  const a = E(t, 2381.72, 2384.19)
  probabilityColumn(1551 - 147 * a, 393 + 51 * a, t)
  scope(1 - a, () => label('prediction', 1551, 699, 51, mint))
  put('two', 547, 412, 89, t, 2381.41, 3.1 + 2381.41, 1 - E(t, 2385.09, 2386.34))
  put('all', 644, 363, 67, t, 2386.25, 3.61 + 2386.25, 1 - E(t, 2399.3, 2399.82))
  put('rest', 644, 550, 67, t, 2391.74, 2395.44)
  mark(1404, 444, 136, 216, t, 2389.36, 2396.31)
  mark(1404, 562, 81, 44, t, 2392.91, 2397.03, Y)
}
function fraction(t, x = 960, y = 375, s = 1) {
  const a = put('eqp', x - 357 * s, y, 75 * s, t, 2399.63, 2401.59)
  put('eq', x + 24 * s, y, 69 * s, t, 2400.91, 2401.73)
  const right = x + 374 * s
  const num = put('num', right, y - 90 * s, 70 * s, t, 2401.12, 2402.87)
  const den = put('den', right, y + 113 * s, 64 * s, t, 2401.54, 2404.75)
  const w = den[2] + 36 * s
  line(right - w / 2, y, right + w * (E(t, 2401.66, 2402.51) - 0.5), y, W, 4, E(t, 2401.6, 2402.32))
  mark(a[0], y, a[2] * 0.5 + 21 * s, a[3] * 0.88, t, 2428.86, 2447.9, red, 4.1)
  mark(num[0] + 61 * s, num[1], 85 * s, 62 * s, t, 2432.48, 2447.9, red, 3.62)
  mark(den[0], den[1], den[2] * 0.55, den[3] * 0.61, t, 2440.89, 2447.9, red, 4.54)
  mark(num[0], num[1], num[2] * 0.59, num[3] * 0.83, t, 2451.78, 2458.57)
}
function softmax(t) {
  const shift = E(t, 2424.31, 2427.93)
  const y = 387 - 88 * shift
  fraction(t, 960, y)
  label('torch.nn.Softmax', 960, 719, 64, Y, win(t, 2410.53, 2424.72, 1.23))
  const change = E(t, 2451.94, 2453.33)
  const drop = E(t, 2458.7, 2459.91)
  scope(1 - drop, () => {
    for (let i = 0; i < 4; i++) {
      const x = X[i]
      put('u' + i, x, 664, 63, t, 2433.21 + i * 1.04, 2435.29 + i * 1.04, 1 - change)
      put('s' + i, x, 664, 58, t, 2453.3 + i * 0.32, 2454.83 + i * 0.32)
      label(names[i], x, 779, 45, colors[i], E(t, 2434.38 + i * 1.07, 2435.91 + i * 1.07))
    }
  })
  put('dims', 960, 690, 65, t, 2459.48, 2463.28, 1 - E(t, 2467.58, 2470.11))
}
// Measured red/green/blue/yellow marks in the actual 1100px frame. Dogs
// are the *lower left red* cluster per the final board, not early guesses.
const pts = [
  [
    [305, 206],
    [297, 233],
    [324, 227],
    [305, 259]
  ],
  [
    [295, 379],
    [295, 414],
    [333, 409]
  ],
  [
    [498, 384],
    [524, 404],
    [490, 435],
    [515, 428]
  ],
  [
    [574, 247],
    [564, 284],
    [591, 278]
  ]
]
// The four hand-drawn separators are straightened in screen coordinates.
// Each triple encodes a positive half-plane ax+by+c > 0, and arrows use
// exactly the same normals. The unit Cat contour passes through (324,227).
const planes = [
  [-1, -1, 606],
  [-1, 1, -27],
  [0.59, 1, -668],
  [1.43, -1, -421]
]
const value = (j, p) => planes[j][0] * p[0] + planes[j][1] * p[1] + planes[j][2]
function pane(t, center = false) {
  const p = E(t, 2468.05, 2474.39)
  const tx = 113,
    ty = 104,
    s = 1.72
  const X = x => tx + (x - 168) * s,
    Y = y => ty + (y - 173) * s
  const P = ([x, y]) => [X(x), Y(y)]
  return { X, Y, P, s }
}
function planeEnds(j, offset = 0) {
  const [a, b, c] = planes[j],
    q = offset - c
  const limits = [
    [158, 763],
    [162, 577]
  ]
  const out = []
  const add = (x, y) => {
    if (x >= 157.95 && x <= 763.05 && y >= 161.95 && y <= 577.05) out.push([x, y])
  }
  for (const x of limits[0]) add(x, (q - a * x) / b)
  for (const y of limits[1]) add((q - b * y) / a, y)
  return out
}
function region(g, ids, color, a) {
  if (a < 0.001) return
  let pts = [
    [158, 162],
    [763, 162],
    [763, 577],
    [158, 577]
  ]
  for (const id of ids) {
    const next = []
    for (let j = 0; j < pts.length; j++) {
      const p = pts[j],
        q = pts[(j + 1) % pts.length],
        u = value(id, p),
        v = value(id, q)
      if (u >= 0) next.push(p)
      if (u * v < 0) next.push(arc(p, q, u / (u - v)))
    }
    pts = next
  }
  if (pts.length > 2) scope(a, () => poly(color, ...pts.map(p => g.P(p))))
}
function segment(g, i, t, start, end, offset = 0, col = colors[i], width = 4) {
  const [l, r] = planeEnds(i, offset)
  if (!(l && r)) throw Error('separator ' + i)
  const a = E(t, start, end)
  if (a > 0.001) line(...g.P(l), ...g.P(arc(l, r, a)), col, width)
}
function normal(g, i, t, at, scale = 1) {
  const [a, b, c] = planes[i],
    z = hypot(a, b),
    d = 78 * scale * E(t, at, at + 1.01)
  const x = [229, 433, 529, 627][i],
    y = -(a * x + c) / b
  const [u, v] = g.P([x, y])
  const w = a / z,
    h = b / z
  scope(E(t, at, at + 0.72), () => {
    arrow(u, v, u + d * w, v + d * h, colors[i], 5.5, 1, 16)
    const a = win(t, 2695, 2705.36)
    line(u + 18 * w, v + 18 * h, u + 18 * (w - h), v + 18 * (w + h), W, 3, a)
    line(u - 18 * h, v + 18 * w, u + 18 * (w - h), v + 18 * (w + h), W, 3, a)
  })
}
function clusters(g, t, labels = 1) {
  const times = [2477.78, 2482.41, 2495.01, 2484.55]
  const fade = E(t, 2478.09, 2481.4)
  for (let i = 0; i < 4; i++) {
    for (const [j, p] of pts[i].entries()) {
      const [u, v] = g.P(p)
      const a = E(t, times[i] + j * 0.69, times[i] + j * 0.69 + 0.51)
      const h = win(t, 2507.65, 2519.27) + win(t, 2651.33, 2655.01)
      point(u, v, colors[i], 10 + (1 - labels) + (i ? 0 : 4 * h), a)
    }
  }
  const tags = [
    [227, 199, 2511.53],
    [285, 456, 2600.4],
    [543, 463, 2641.96],
    [622, 241, 2645.54]
  ]
  for (let i = 0; i < 4; i++) {
    const [x, y, at] = tags[i]
    label(i === 3 ? 'Buses' : names[i] + 's', ...g.P([x, y]), 42, colors[i], labels * E(t, at, at + 1.45))
  }
}
function conflict(t, g) {
  const [x, y] = g.P([382, 521])
  const a = win(t, 2631.02, 2651.24, 0.69) + win(t, 2847.74, 2857.6, 0.64)
  if (a < 0.001) return
  region(g, [1, 2], P, 0.35 * a)
  mark(x, y, 58, 38, t, 2631.34, 2633.65)
  mark(x, y, 58, 38, t, 2636.1, 2651.3)
  mark(x, y, 58, 38, t, 2847.77, 2857.41)
  point(x, y, Y, 10, a)
}
function annotate(t, g) {
  const { P: M } = g
  const at = (k, y, start, end, fade = 1, s = 63) => put(k, 1510, y, s, t, start, end, fade)
  const a = win(t, 2554.31, 2595.09, 1)
  at('cat0', 492, 2556.57, 2562.27, 1 - E(t, 2610.94, 2613.19))
  at('cat1', 646, 2581.03, 2585.48, 1 - E(t, 2593.51, 2595.31))
  at('dog0', 646, 2601.45, 2605.37, 1 - E(t, 2610.94, 2613.19))
  at('dogp', 473, 2638.46, 2640.67, 1 - E(t, 2650.21, 2651.62))
  at('carp', 631, 2641.22, 2643.69, 1 - E(t, 2650.21, 2651.62))
  at('cat1', 442, 2651.48, 2654.63, 1 - E(t, 2679.16, 2682.17))
  at('dogn', 592, 2663.75, 2665.89, 1 - E(t, 2679.16, 2682.17))
  at('carn', 742, 2666.1, 2668.76, 1 - E(t, 2679.16, 2682.17))
  mark(...M(pts[0][2]), 24, 24, t, 2575.3, 2584.93, Y)
  mark(...M(pts[0][2]), 24, 24, t, 2652, 2673.14, Y)
  scope(win(t, 2680.39, 2694.39, 0.84), () => {
    put('x', 1261, 617, 76, t, 2681.65, 2684.49)
    for (let j = 0; j < 4; j++) {
      const y0 = 444 + 112 * j
      const at = 2685.28 + j * 0.83
      arrow(1334, 617, 1482, y0, colors[j], 4, E(t, at, at + 1.31))
      put('u' + j, 1631, y0, 61, t, at, at + 1.56)
    }
  })
  at('hyper', 593, 2693.73, 2696.27, 1 - E(t, 2723.63, 2726.84))
}
function diagram(t, returning = false) {
  const g = pane(t)
  const q = E(t, 2474.39, 2478.37)
  const mixed = win(t, 2607.71, 2611.63, 1.07)
  const pop = win(t, 2765.53, 2771.12, 1)
  const rise = E(t, 2476.24, 2482.09)
  fraction(t, 960 + 543 * q, 299 - 74 * q, 1 - 0.54 * q)
  if (t < 2474) return
  const selected = win(t, 2566.07, 2572.17, 1.56)
  region(g, [0], blue, 0.15 * selected)
  region(g, [1], red, 0.19 * mixed + 0.14 * win(t, 2638.22, 2641.8))
  region(g, [2], mint, 0.19 * win(t, 2641.13, 2647.11))
  if (!returning) {
    scope(win(t, 2525.34, 2533.3, 0.88), () => segment(g, 0, t, 2527.01, 2530.51, -19, red, 7))
    label('hyperplane', 1509, 572, 57, W, win(t, 2531.77, 2540.42))
    scope(win(t, 2542.15, 2551.13, 1), () => {
      const [l, r] = planeEnds(0),
        p = E(t, 2542.21, 2544.93)
      const [x, y] = g.P(l),
        [u, v] = g.P(r)
      curve(
        [
          [x, y],
          [x + 166, y - 187],
          [u - 151, v + 117],
          [u, v]
        ],
        blue,
        4,
        1,
        p
      )
    })
  }
  segment(g, 0, t, 2550.51, 2552.84)
  // Remove the auxiliary separator and the labels before moving the samples.
  const keep = returning ? 1 : 1 - E(t, 2725.49, 2726.98)
  scope(0.84 * keep, () => segment(g, 0, t, 2576.33, 2582.73, 55, ice(), 3.2))
  segment(g, 1, t, 2595.31, 2598.4)
  segment(g, 2, t, 2611.73, 2615.85)
  segment(g, 3, t, 2616.23, 2619.54)
  for (let i = 0; i < 4; i++) {
    const a = [2566.84, 2621.58, 2622.17, 2622.96][i]
    const h = E(t, 2695.19 + i * 0.63, 2696.89 + i * 0.63)
    normal(g, i, t, a, 1 + 0.29 * h * keep)
  }
  if (!returning) scope(win(t, 2701.07, 2707.25, 0.83), () => segment(g, 1, t, 2702.15, 2704.84, 0, red, 7))
  conflict(t, g)
  clusters(g, t, keep)
  if (!returning) annotate(t, g)
}
// High-dimensional volume is shown by radius quantiles. For a uniform
// point in a d-ball, Pr(R<=r)=r^d. This is a deterministic illustration
// of the instructor's statement, not a dataset or sampled experiment.
function shell(t) {
  const depth = E(t, 2754, 2761.09)
  const concentrate = E(t, 2762.38, 2769.51)
  const d = 2 * Math.pow(768 / 2, concentrate)
  const x = 680,
    y = 439,
    r = 313
  const angle0 = 0.41 + depth * 0.67 + 0.61 * E(t, 2772.2, 2789.2)
  const tilt = 0.31 + 0.47 * depth
  const rotate = (u, v, w) => {
    const a = angle0
    const xx = u * cos(a) - v * sin(a),
      yy = u * sin(a) + v * cos(a)
    return [x + r * xx, y + r * (yy * cos(tilt) - w * sin(tilt)), yy * sin(tilt) + w * cos(tilt)]
  }
  const nodes = []
  for (let i = 0; i < 240; i++) {
    const q = (i + 0.5) / 240,
      rad = pow(q, 1 / d)
    const a = i * PI * (3 - sqrt(5)),
      b = (2 * ((i * 107 + 27) % 240)) / 239 - 1
    const h = depth * b
    nodes.push(rotate(rad * cos(a) * sqrt(1 - h * h), rad * sin(a) * sqrt(1 - h * h), rad * h))
  }
  nodes.sort((a, b) => a[2] - b[2])
  for (const [u, v, z] of nodes) point(u, v, z > 0 ? mint : blue, 4.7 + z * 1.54, 0.67 + 0.32 * z)
  {
    c.beginPath()
    for (let j = 0; j <= 128; j++) {
      const a = (j * tau) / 128,
        q = rotate(cos(a), sin(a), 0)
      if (j === 0) c.moveTo(...q.slice(0, 2))
      else c.lineTo(...q.slice(0, 2))
    }
    stroke(blue, 2.2, 0.64)
  }
  c.beginPath()
  c.arc(x, y, r, 0, tau)
  stroke(ice(), 3.1, depth)

  put('high', 1376, 375, 85, t, 2766.04, 2769.73, 1 - E(t, 2789.11, 2790.18))
  label('GPT-2', 1376, 533, 61, mint, win(t, 2776.21, 2786.81, 1.34))
  label('kernels', 1376, 354, 57, C, win(t, 2790.01, 2800.44))
  put('limit', 1376, 547, 80, t, 2793.48, 2796.68)
}
function separated(t) {
  const tilt = E(t, 2731.42, 2737.76) - E(t, 2744.9, 2749.24)
  const g = pane(t)
  fraction(t, 1503, 225, 0.46)
  for (let i = 0; i < 4; i++) {
    segment(g, i, 9, 0, 1)
    normal(g, i, 9, 0)
    pts[i].forEach((p, j) => {
      const target = pts[(i + j + 1) % 4][j % 3]
      const dest = arc(target, p, 0.21)
      if (j === 3) dest[0] -= 45
      point(...g.P(arc(p, dest, tilt)), colors[i])
    })
  }
}
function second(t) {
  const g = pane(t)
  diagram(t, true)
  const x0 = 1491
  const k = E(t, 2833.91, 2835.22)
  const favor = win(t, 2821.44, 2829.73)
  for (let i = 0; i < 4; i++)
    scope(favor * pulse(t, 2822.16 + i * 1.22, 2.5), () => segment(g, i, 9, 0, 1, 0, colors[i], 8))
  scope(win(t, 2833.12, 2842.85, 0.95), () => {
    put('binary', x0, 471, 67, t, 2833.37, 2835.58)
    put('logit', x0, 689, 65, t, 2835.6, 2838.63)
  })
  mark(...g.P([224, 352]), 86, 42, t, 2848.22, 2853.88)
  scope(win(t, 2855.8, 2867.67, 0.8), () => {
    label('images', x0, 496, 64, blue, E(t, 2857.19, 2858.31))
    label('picture', x0, 656, 64, mint, E(t, 2858.67, 2859.91))
    frameWord(x0, 496, t, 2857.86, 2865.53)
    frameWord(x0, 656, t, 2859.04, 2865.53)
  })
}
function frameWord(x, y, t, a, b) {
  scope(win(t, a, b), () => {
    c.beginPath()
    c.roundRect(x - 171, y - 51, 342, 103, 17)
    stroke(red, 4)
  })
}
function expCurve(t) {
  const s = E(t, 2881.27, 2885.71)
  const x = 903,
    y = 666,
    dx = 109
  const u = E(t, 2870.31, 2874.52)
  arrow(198, y, 1156, y, W, 3)
  arrow(x, 785, x, 110, W, 3)
  put('z', 1191, y, 55)
  const f = z => y - 311 * mix(exp(z), 1 / (1 + exp(-z)), s)
  c.beginPath()
  for (let i = 0; i <= 149; i++) {
    const z = mix(-6.24, 0.44 + 1.63 * pow(s, 3), i / 149)
    if (!i) c.moveTo(x + z * dx, f(z))
    else c.lineTo(x + z * dx, f(z))
  }
  stroke(mint, 5.3)
  const z = -5 * u
  line(x + dx * z, y, x + dx * z, f(z), Y, 4)
  point(x + dx * z, f(z), Y)
  put('neg', x - 5 * dx, y + 61, 55, t, 2871.7, 2873.25)
  put('tiny', 1479, 345, 102, t, 2872.9, 2874.27, 1 - E(t, 2881.32, 2883.04))
  put('small', 1479, 507, 74, t, 2874.6, 2876.77, 1 - E(t, 2881.32, 2883.04))
  put('logit', 1472, 419, 67, t, 2883.01, 2885.82)
}
function mapChoice(t) {
  const a = E(t, 2906.54, 2911.16)
  const x = 960 - 319 * a
  const large = E(t, 2925.38, 2927.91)
  const show = win(t, 2910.31, 2924.82, 1.28) + E(t, 2929.51, 2932.02)
  for (let i = 0; i < 4; i++) {
    const y = 201 + 147 * i
    const z = E(t, 2895.09 + i * 0.53, 2897.18 + i * 0.53)
    const v = E(t, 2902.69 + i * 0.39, 2904.49 + i * 0.39)
    scope(z, () => {
      local(x - 283, y, 0.32, () => (i < 2 ? face(i, t) : vehicle(i, t, 0)))
      label(names[i], x - 156, y, 47, colors[i])
      box(x - 51, y - 20, 606 * weights[i] * z, 39, colors[i], 1, 9)
      put('p' + i, x + 332, y, 56, t, 2902.64 + i * 0.49, 2904.49 + i * 0.49)
    })
  }
  mark(x + 100, 201, 174, 48, t, 2897.52, 2899.31, Y)
  mark(x - 211, 201, 134, 68, t, 2914.46, 2923.97)
  scope(a, () => {
    const p = put('map', 1425, 437, 62, t, 2912.17, 2915.09, max(0.0, show))
    label('MAP', 1425, 284, 52, Y, show)
    local(1425, 668, 0.82, () => scope(show, () => face(0, t)))
  })
  scope(win(t, 2924.8, 2929.51, 0.77), () => probabilityColumn(1425, 442, t))
}
function draw(t) {
  if (t < 2260) scope(1 - E(t, 2257.55, 2259.93), () => abstract(t))
  if (t > 2259 && t < 2288.79) cast(t)
  if (t >= 2288.79 && t < 2381.72) scope(1 - E(t, 2379.31, 2381.72), () => coding(t))
  // Keep one copy of the distribution while the one-hot labels leave.
  if (t >= 2379.31 && t < 2400.29) scope(1 - E(t, 2399.51, 2400.29), () => norm(t))
  if (t > 2399.52 && t < 2468.34) softmax(t)
  if (t >= 2468.34 && t < 2727) diagram(t)
  if (t >= 2727 && t < 2753.99) scope(1 - E(t, 2752.39, 2753.93), () => separated(t))
  if (t >= 2746 && t < 2757.44) {
    const carry = E(t, 2752.32, 2754.43)
    put(
      'low',
      1504 - 128 * carry,
      565 - 146 * carry,
      86 + 3 * carry,
      t,
      2746.01,
      2749.47,
      1 - E(t, 2754.3, 2757.44)
    )
  }
  if (t > 2753 && t < 2802.08) scope(win(t, 2753.41, 2802.08, 0.81), () => shell(t))
  if (t > 2801 && t < 2867.65) scope(win(t, 2801.84, 2867.65, 0.87), () => second(t))
  if (t > 2867.41 && t < 2896) scope(win(t, 2867.41, 2895.94, 0.87), () => expCurve(t))
  if (t >= 2895) mapChoice(t)
}
module.exports = { init, draw }
