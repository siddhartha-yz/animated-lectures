'use strict'
// Lecture 5, cue 1575–1881, t=3285.183…3912.65. See g.md for plot registration.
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
  mix,
  E,
  win,
  pulse,
  arc,
  prep,
  book,
  scope,
  stroke,
  disk,
  line,
  curve,
  tip,
  write,
  label,
  box,
  arrow,
  textFont
} = require('../../core/stage.cjs')
const { cat, elephant } = require('./animals.cjs'),
  original = require('./a-points.json')
const { PI, min, max, sqrt, exp, cos, sin, abs } = Math,
  tau = 2 * PI
const red = '#FF7257',
  green = '#7CFFAB',
  silver = '#B7CDDA',
  ice = '#8ADDF8',
  colors = [Y, C]
// Visual estimates of dot centers on the two t=3423.3 diagrams, sorted by x.
// Same scatter locations in both. Only ellipses and separator differ.
const points = [
  [
    [71, 328],
    [76, 261],
    [81, 254],
    [89, 233],
    [89, 351],
    [93, 278],
    [95, 303],
    [96, 285],
    [97, 395],
    [99, 313],
    [99, 332],
    [100, 347],
    [101, 267],
    [101, 365],
    [104, 341],
    [105, 290],
    [107, 246],
    [108, 367],
    [110, 285],
    [110, 345],
    [111, 315],
    [113, 257],
    [114, 372],
    [116, 264],
    [117, 291],
    [119, 353],
    [120, 331],
    [121, 271],
    [121, 373],
    [123, 262],
    [123, 311],
    [125, 221],
    [125, 293],
    [127, 233],
    [127, 333],
    [128, 267],
    [129, 275],
    [129, 287],
    [132, 306],
    [132, 445],
    [133, 243],
    [133, 337],
    [134, 299],
    [134, 313],
    [135, 267],
    [135, 291],
    [135, 320],
    [137, 251],
    [138, 229],
    [138, 342],
    [139, 326],
    [140, 357],
    [141, 221],
    [141, 273],
    [141, 316],
    [141, 377],
    [145, 295],
    [146, 326],
    [147, 251],
    [147, 337],
    [147, 344],
    [148, 258],
    [149, 304],
    [150, 271],
    [153, 313],
    [153, 330],
    [154, 249],
    [154, 299],
    [156, 264],
    [156, 306],
    [156, 361],
    [157, 281],
    [159, 334],
    [159, 345],
    [160, 352],
    [160, 387],
    [162, 288],
    [163, 231],
    [163, 361],
    [165, 324],
    [165, 371],
    [166, 297],
    [166, 336],
    [166, 378],
    [167, 351],
    [168, 269],
    [169, 262],
    [169, 289],
    [169, 311],
    [169, 446],
    [170, 253],
    [170, 319],
    [171, 341],
    [173, 297],
    [174, 304],
    [177, 357],
    [177, 364],
    [178, 236],
    [180, 335],
    [181, 295],
    [183, 277],
    [183, 342],
    [184, 305],
    [185, 312],
    [185, 328],
    [187, 283],
    [187, 351],
    [189, 399],
    [192, 310],
    [192, 335],
    [192, 371],
    [192, 419],
    [193, 254],
    [195, 323],
    [196, 262],
    [199, 211],
    [199, 369],
    [199, 377],
    [201, 328],
    [204, 343],
    [205, 334],
    [207, 313],
    [207, 363],
    [208, 327],
    [210, 291],
    [211, 319],
    [216, 277],
    [223, 276],
    [229, 363],
    [231, 299]
  ],
  [
    [144, 164],
    [161, 185],
    [173, 199],
    [184, 152],
    [185, 165],
    [185, 183],
    [185, 203],
    [188, 158],
    [189, 195],
    [194, 174],
    [195, 160],
    [196, 143],
    [202, 149],
    [207, 135],
    [209, 148],
    [209, 159],
    [210, 223],
    [211, 170],
    [211, 212],
    [216, 207],
    [223, 179],
    [223, 194],
    [225, 223],
    [228, 172],
    [229, 144],
    [229, 188],
    [235, 171],
    [235, 199],
    [239, 163],
    [240, 111],
    [241, 227],
    [243, 169],
    [244, 215],
    [245, 176],
    [246, 183],
    [250, 211],
    [253, 173],
    [254, 194],
    [254, 201],
    [257, 146],
    [257, 165],
    [258, 158],
    [258, 178],
    [261, 123],
    [263, 199],
    [265, 175],
    [265, 244],
    [267, 168],
    [267, 209],
    [272, 175],
    [272, 203],
    [272, 245],
    [275, 226],
    [277, 186],
    [278, 207],
    [280, 159],
    [281, 144],
    [281, 168],
    [281, 178],
    [282, 191],
    [282, 222],
    [283, 151],
    [283, 212],
    [283, 230],
    [288, 187],
    [292, 175],
    [292, 193],
    [293, 153],
    [293, 182],
    [295, 239],
    [297, 159],
    [297, 188],
    [299, 211],
    [300, 168],
    [301, 131],
    [301, 151],
    [302, 193],
    [302, 263],
    [303, 200],
    [304, 184],
    [304, 225],
    [305, 247],
    [307, 167],
    [307, 206],
    [309, 189],
    [311, 181],
    [314, 155],
    [316, 186],
    [316, 193],
    [317, 215],
    [319, 136],
    [319, 234],
    [323, 185],
    [324, 211],
    [325, 153],
    [328, 180],
    [330, 187],
    [332, 145],
    [332, 207],
    [336, 261],
    [338, 149],
    [341, 136],
    [341, 233],
    [345, 203],
    [345, 210],
    [345, 243],
    [351, 178],
    [352, 185],
    [355, 245],
    [362, 252],
    [363, 268],
    [369, 181],
    [371, 165],
    [371, 173],
    [375, 186],
    [375, 227],
    [379, 220],
    [386, 196],
    [387, 187],
    [389, 212],
    [450, 155]
  ]
]
const terms = {
  sig: ['\\Sigma', L],
  shared: ['\\Sigma_0=\\Sigma_1', L],
  different: ['\\Sigma_0\\ne\\Sigma_1', L],
  quad: ['x^T\\Sigma^{-1}x', W],
  general: ['x^T\\!\\left(\\Sigma_0^{-1}-\\Sigma_1^{-1}\\right)x', W],
  six: ['0.6', W],
  two: ['0.2', W],
  gt: ['>', W],
  eq: ['=', W],
  plus: ['+', W],
  q: ['?', green],
  p0: ['P(y=0\\mid x)', Y],
  p1: ['P(y=1\\mid x)', C],
  py: ['P(y\\mid x)', green],
  px: ['P(x\\mid y)', ice],
  map: ['\\underset{y}{\\operatorname{argmax}}\\;P(y\\mid x)', green],
  linear: ['\\theta^T x=0', green],
  z: ['\\theta^T x', Y],
  y0: ['P(x\\mid y=0)\\,P(y=0)', Y],
  y1: ['P(x\\mid y=1)\\,P(y=1)', C],
  one: ['1', W],
  ex: ['\\exp(-\\theta^Tx)', green],
  theta: ['\\theta(\\phi,\\mu_0,\\mu_1,\\Sigma)', ice],
  half: ['\\tfrac12', W],
  zero: ['0', W],
  gauss: ['\\mathcal N(\\mu_y,\\Sigma)', Y],
  poisson: ['\\mathrm{Poisson}(\\lambda_y)', C],
  markedExp: ['\\exp\\big(\\,\\eta^T T(y)-a(\\eta)\\,\\big)', ice],
  exfam: ['\\exp\\big(\\eta^T T(y)-a(\\eta)\\big)', ice],
  ratio: ['\\log\\frac{P(y=1\\mid x)}{P(y=0\\mid x)}', W],
  target: ['x\\mid y', ice],
  twox: ['\\sim', W],
  imp: ['\\Longrightarrow', green],
  nimp: ['\\not\\Longleftarrow', red],
  unlabeled: ['x^{(i)}', W],
  count: ['d\\gg n', W],
  joint: ['(x^{(i)},y^{(i)})', green]
}
for (let j = 0; j < 2; j++) {
  terms['mu' + j] = ['\\mu_' + j, colors[j]]
  terms['s' + j] = ['\\Sigma_' + j, colors[j]]
}
const id = k => 'g05_' + k
async function init() {
  for (const [k, [val, col]] of Object.entries(terms)) await prep(id(k), val, col)
}
function put(k, x, y, s, t = 1, a = -1, b = 0, alpha = 1) {
  const m = book.get(id(k))
  write(id(k), x, y, s, t, a, b, alpha)
  return [x, y, m.w * s, m.h * s]
}
function underline([x, y, w, h], t, a, b, color = red) {
  const u = y + h / 2 + 14
  line(x - w / 2, u, x + w * (E(t, a, a + 1.17) - 0.5), u, color, 4, win(t, a, b))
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
function mark(x, y, rx, ry, t, a, b, color = red, angle = -0.035, n = 0) {
  scope(win(t, a, b, 0.48), () => {
    c.beginPath()
    if (n) inkLoop(x, y, rx, ry, -PI / 2, -PI / 2 + tau * E(t, a, a + 1.12), n, -2)
    else c.ellipse(x, y, rx, ry, angle, -PI / 2, -PI / 2 + tau * E(t, a, a + 1.12))
    stroke(color, 4)
  })
}
function star(x, y, r, color) {
  c.beginPath()
  for (let i = 0; i < 10; i++) {
    const a = (i * PI) / 5 - PI / 2,
      d = i % 2 ? r * 0.44 : r
    c.lineTo(x + d * cos(a), y + d * sin(a))
  }
  c.closePath()
  stroke(K, 8)
  c.fillStyle = color
  c.fill()
  stroke(W, 1.8)
}
function diamond(x, y, s) {
  c.save()
  c.translate(x, y)
  c.rotate(PI / 4)
  c.scale(s, s)
  box(-21, -21, 42, 42, K)
  box(-16, -16, 32, 32, green)
  c.restore()
}
function dot(j, x, y, r, alpha = 1, color = colors[j]) {
  if (j) box(x - r, y - r, r * 2, r * 2, color, alpha, 0.7)
  else disk(x, y, r, color, alpha)
}
function axes(x, y, w, h, a = 1) {
  arrow(x, y, x + w, y, silver, 2.7, a, 13)
  arrow(x, y, x, y - h, silver, 2.7, a, 13)
}
function catPlot(x, y, s, t, style = {}) {
  const { contour = 1, prob = 0, showX = 0, tick = 0, highlight = 0 } = style
  const q = E(t, 3285.42, 3287.63)
  const X = a => x + (a - 458) * s,
    V = b => y + (b - 482) * s
  const yLine = u => 108 + (u * 737) / 905
  const [u, v] = [480, yLine(480)]
  const m = -tick * 61
  if (prob > 0.01)
    scope(prob, () => {
      c.save()
      c.beginPath()
      c.rect(X(14), V(84), 878 * s, 777 * s)
      c.clip()
      const gr = c.createLinearGradient(X(u - 136), V(v + 167), X(u + 136), V(v - 167))
      for (const [st, color] of [
        [0, '#4B3B0A'],
        [0.42, '#251F09'],
        [0.5, '#111315'],
        [0.58, '#0B242B'],
        [1, '#0C3949']
      ])
        gr.addColorStop(st, color)
      box(X(14), V(84), 878 * s, 777 * s, gr, 1)
      c.restore()
    })
  for (let j = 0; j < 2; j++) {
    const [cx, cy] = j ? [616, 365] : [317, 609]
    for (let [a, b] of original[j]) dot(j, X(a), V(b), (5.33 - 0.03 * q) * s, 1 - 0.17 * q)
    scope(contour, () => {
      for (let r of [0.28 + 0.02 * q, 0.52 - 0.05 * q, 0.77 + 0.01 * q, 1]) {
        c.beginPath()
        c.ellipse(X(cx), V(cy), 213 * r * s, 118 * r * s, -0.54, 0, tau)
        stroke(colors[j], mix(3.4 * s + 0.3, 3.1, q))
      }
      if (q > 0)
        scope(q, () => {
          c.beginPath()
          c.ellipse(X(cx), V(cy), 213 * 0.63 * s, 118 * 0.63 * s, -0.54, 0, tau)
          stroke(colors[j], 3.1)
        })
      star(X(cx), V(cy), (20.7 - 1.7 * q) * s, colors[j])
    })
  }
  const a = 20 + 2 * q,
    b = 889 - 11 * q
  line(X(a), V(yLine(a)), X(b), V(yLine(b)), K, mix(8.6 * s, 9, q))
  line(X(a), V(yLine(a)), X(b), V(yLine(b)), green, mix(4.4 * s + 1, 4.7, q) + 3 * highlight)
  if (showX > 0.001) scope(showX, () => diamond(X(u - m * 0.814), V(v + m), 0.91))
}
function initial(t) {
  const h = win(t, 3289.61, 3330.89, 1.38)
  const q = win(t, 3303.5, 3324.21, 1.56)
  const tick =
    E(t, 3296.39, 3299.94) * 0.58 -
    E(t, 3304, 3309.61) * 1.47 +
    E(t, 3320.22, 3325.41) * 0.89 +
    E(t, 3326.36, 3328.58) * 0.84
  const fade = E(t, 3331.51, 3336.37)
  const plotX = 646 + 314 * (1 - win(t, 3290.71, 3332.3, 2.2)) - 314 * E(t, 3344.79, 3348.19)
  catPlot(plotX, 431, 0.98, t, {
    contour: 1 - fade,
    showX: h,
    tick,
    highlight: win(t, 3292.3, 3299.1) + win(t, 3323.84, 3328.24)
  })
  const x = 1450
  const pet = win(t, 3291.88, 3321.93, 1.06)
  const move = E(t, 3311.11, 3313.72)
  scope(pet, () => {
    for (let j = 0; j < 2; j++) {
      const xx = x + (j ? 166 : -166)
      const b =
        pulse(t, 3297.03 + 0.27 * j, 0.23) +
        pulse(t, 3308.53 + 0.46 * j, 0.27) +
        pulse(t, 3315.42 + 0.33 * j, 0.25)
      const s = 0.86 + 0.13 * pulse(t, 3308.11 + j * 1.34, 1.39)
      ;(j ? elephant : cat)(xx, 395 - 142 * move, s, b, j ? -0.6 : 0.6)
    }
    put('q', x, 410 - 142 * move, 74, t, 3292.11, 3293.53)
  })
  put('py', x, 537, 68, t, 3311.24, 3314.2, 1 - E(t, 3316, 3317.18))
  scope(win(t, 3316.53, 3322.47, 0.52), () => {
    label('scores', x, 479, 47, green)
    put('six', x - 127, 602, 68, t, 3317.25, 3318.51)
    put('two', x + 127, 602, 68, t, 3318.71, 3319.9)
    put('gt', x, 602, 67, t, 3320.09, 3321.07)
  })
  scope(win(t, 3322.02, 3331.86, 0.61), () => {
    const a = put('p0', x, 242, 64, t, 3322.28, 3323.75, 1 - E(t, 3326.27, 3326.66))
    put('eq', x, 351, 67, t, 3324.18, 3325.61, 1 - E(t, 3326.27, 3326.66))
    put('p1', x, 459, 64, t, 3323.34, 3325.19, 1 - E(t, 3326.27, 3326.66))
    put('map', x, 674 - 248 * E(t, 3326.15, 3327.41), 58, t, 3326.17, 3328.86)
  })
  scope(1 - E(t, 3358.25, 3359.09), () => {
    label('Logistic regression', x, 354, 58, W, E(t, 3346.03, 3348.61))
    put('linear', x, 520, 73, t, 3347.78, 3351.01)
  })
}
// The original two diagrams are 466-pixel squares. The (u,v) coordinates
// start at (422,214) and (1086,214) respectively. Fit F=0 to the visible
// dashes of the latter. Interpolating the *implicit* equation keeps both
// branches inside the same continuous family of conics.
function conic(u, p) {
  const x = u / 100
  const A = p,
    B = 1 - p + p * (-0.58273195 * x - 1.31617365)
  const D = -(1 - p) * (0.445 + 0.931 * x) + p * (-0.74389062 * x * x + 2.46491722 * x - 1.35876581)
  if (p < 0.0001) return [-D * 100, -10000]
  const disc = B * B - 4 * A * D
  if (disc < 0) return [-10000, -10000]
  return [(50 * (-B + sqrt(disc))) / A, (50 * (-B - sqrt(disc))) / A]
}
function dualPlot(x, y, w, t, p, opt = {}) {
  const { level = 1, pen = 0, shared = false, showAxis = true, cloudAlpha = 1, starAlpha = 0 } = opt
  const s = w / 466,
    X = i => x - w / 2 + s * i,
    V = i => y - w / 2 + s * i
  c.save()
  c.beginPath()
  c.rect(x - w / 2, y - w / 2, w, w)
  c.clip()
  const curves = [[], []]
  for (let i = 0; i <= 156; i++) {
    const u = (466 * i) / 156
    conic(u, p).forEach((v, j) => curves[j].push([X(u), V(v)]))
  }
  for (let j = 0; j < 2; j++) {
    const bottom = j ? V(0) : V(466)
    c.beginPath()
    c.moveTo(X(0), bottom)
    for (const [xx, yy] of curves[j]) c.lineTo(xx, yy)
    c.lineTo(X(466), bottom)
    c.closePath()
    c.fillStyle = '#241B05'
    c.fill()
  }
  for (let j = 0; j < 2; j++) {
    const [u, v] = j ? [288, 190] : [148, 304]
    const ox = X(u),
      oy = V(v)
    for (let [a, b] of points[j]) dot(j, X(a), V(b), 3.39 * s, 0.77 * cloudAlpha)
    const rx = mix(87, j ? 104 : 89, p),
      ry = mix(73, j ? 46 : 55, p)
    const angle = mix(0.43, j ? 0.2 : -1.4, p)
    for (let r of [0.235, 0.495, 0.739, 1]) {
      c.beginPath()
      c.ellipse(ox, oy, rx * r * s, ry * r * s, angle, 0, tau)
      stroke(colors[j], 2.95, level)
    }
    scope(starAlpha, () => star(ox, oy, 17, colors[j]))
  }
  for (const c0 of curves) {
    c.beginPath()
    for (let [xx, yy] of c0) c.lineTo(xx, yy)
    stroke(K, 8)
    stroke(green, 4.6)
  }
  if (pen > 0.001) {
    const a = curves[0]
    c.beginPath()
    for (let i = 0; i < a.length; i++) if (i / (a.length - 1) <= pen) c.lineTo(a[i][0], a[i][1] + 6)
    stroke(red, 4, 1 - E(t, 3385.5, 3388.25))
  }
  c.restore()
  if (showAxis) {
    axes(X(0), V(466), w + 28, w + 22)
    label('Weight', x, V(466) + 38, 36, W)
    c.save()
    c.translate(X(0) - 39, y)
    c.rotate(-PI / 2)
    label('Height', 0, 0, 36, W)
    c.restore()
  }
}
function compare(t) {
  const p = E(t, 3377.05, 3382.49)
  const when = E(t, 3360.32, 3363.91)
  const size = 539
  const left = 517,
    right = 1418
  const first = win(t, 3361.75, 3389.97, 1.06)
  const drop = E(t, 3387.49, 3391.52)
  const y = 423 - 65 * drop
  const stars = win(t, 3403.54, 3412.1, 0.82)
  const z = win(t, 3407.25, 3412.67, 0.91)
  scope(E(t, 3359.82, 3360.53), () => dualPlot(left, y, size, t, 0, { starAlpha: stars }))
  dualPlot(right, y, size, t, p, { starAlpha: stars, pen: E(t, 3380.17, 3384.27) })
  scope(first, () => {
    put('shared', left, 72, 59, t, 3363.55, 3366.44)
    put('different', right, 72, 59, t, 3367.48, 3370.08)
    put('quad', left, 815, 57, t, 3368.48, 3371.4)
    put('general', right, 815, 54, t, 3371.97, 3375.69)
    line(left - 114, 843, left + 114, 786, red, 4, win(t, 3376.69, 3388.66))
    mark(right, 810, 254, 60, t, 3378.31, 3386.57)
  })
  scope(E(drop, 0.45, 1), () => {
    label('GDA', left, 769, 54, W, 1 - E(z, 0, 0.54))
    label('QDA', right, 769, 54, W, 1 - E(z, 0, 0.54))
    put('sig', left, 779, 70, t, 3407.36, 3409.13, E(z, 0.43, 1))
    for (let j = 0; j < 2; j++)
      put('s' + j, right + (j ? 83 : -83), 779, 68, t, 3408.94 + j * 0.6, 3410.51 + j * 0.6, E(z, 0.43, 1))
    underline([left, 766, 133, 51], t, 3389.68, 3393.96)
    underline([right, 766, 133, 51], t, 3392.59, 3397.64)
  })
  scope(win(t, 3414.87, 3423.88, 1.31), () => {
    line(
      left - 270,
      224,
      left - 270 + 526 * E(t, 3415.01, 3418.81),
      224 + 476 * E(t, 3415.01, 3418.81),
      red,
      3,
      0
    )
    for (const xx of [left, right]) {
      const p = E(t, 3415.55 + (xx === right ? 1 : 0), 3419.26 + (xx === right ? 1 : 0))
      c.save()
      c.beginPath()
      c.rect(xx - 270, y - 270, 540, 540)
      c.clip()
      c.beginPath()
      for (let i = 0; i <= 148; i++) {
        const a = (466 * i * p) / 148
        const v = conic(a, xx === left ? 0 : 1)[0]
        c.lineTo(xx - 269.5 + (a * size) / 466, y - 269.5 + (v * size) / 466)
      }
      stroke(green, 7)
      c.restore()
    }
  })
  mark(right - 82, y - 246, 144, 44, t, 3435.22, 3461.92)
  mark(left - 239, y - 201, 72, 47, t, 3465, 3474.73, red, 0.7)
  mark(right - 82, y - 246, 144, 44, t, 3476.87, 3481.52)
}
function sigmoid(x, y, s, t, a = -1, d = 3, show = 0.999) {
  const top = y - s * 1.04,
    bottom = y + s * 0.99
  const denW = ['one', 'plus', 'ex'].reduce((r, k) => r + book.get(id(k)).w * s, 0) + s * 0.47
  let u = x - denW / 2
  scope(show, () => {
    put('one', x, top, s, t, a, a + d * 0.31)
    const lineProgress = E(t, a + d * 0.16, a + d * 0.53)
    line(u - 11, y, mix(u - 11, x + denW / 2 + 11, lineProgress), y, W, 4, lineProgress)
    for (const [i, k] of ['one', 'plus', 'ex'].entries()) {
      const w = book.get(id(k)).w * s
      put(k, u + w / 2, bottom, s, t, a + d * (0.24 + 0.142 * i), a + d * (0.53 + 0.23 * i))
      u += w + s * 0.234
    }
  })
}
function posterior(t) {
  const up = E(t, 3513.45, 3517.62)
  const y = 424 - 181 * up
  const rise = E(t, 3492.02, 3495.71)
  const x = 960 - 592 * rise
  const target = put('p1', x, y, 74 - 13 * rise, t, 3483.39, 3488.21)
  const s = 50
  const width = k => book.get(id(k)).w * s
  const r = width('y1'),
    b = width('y0')
  const l = 648,
    h = 1627,
    w = 1127
  put('eq', 591, y, 62, t, 3495.04, 3496.47)
  const right = l + b + 85 + r
  const middle = (l + right) / 2
  put('y1', middle, y - 84, s, t, 3495.26, 3498.91)
  const u = E(t, 3497.31, 3498.61)
  line(l - 18, y, mix(l - 18, right + 18, u), y, W, 4, u)
  put('y0', l + b / 2, y + 99, s, t, 3498.68, 3501.44)
  put('plus', l + b + 42, y + 99, 57, t, 3500.92, 3502.18)
  put('y1', l + b + 85 + r / 2, y + 99, s, t, 3501.74, 3504.56)
  mark(x, y, target[2] * 0.57, 63, t, 3506.8, 3515.65)
  mark(x, y, target[2] * 0.57, 63, t, 3536.46, 3544.61)
  scope(win(t, 3536.63, 3546.19), () => {
    const q = [
      [542, y + 44],
      [679, y + 267],
      [919, y + 243],
      [915, y + 137]
    ]
    curve(q, red, 4, 1, E(t, 3537.42, 3538.97))
    tip(q, red, 17, E(t, 3538.85, 3539.13))
  })
  const y1 = 646
  put('p1', 587, y1, 67, t, 3517.27, 3520.27)
  put('eq', 844, y1, 68, t, 3520.01, 3521.16)
  sigmoid(1211, y1, 68, t, 3520.91, 3.97)
  mark(1343, y1 + 68, 106, 52, t, 3544.06, 3557.23)
}
function logistic(x, y, w, t, trace = 1, cursor = 0, axis = true) {
  const center = y + 189,
    dy = 310,
    tau = w / 9.6
  const p = z => 1 / (1 + exp(-z))
  const f = z => [x + z * tau, center - dy * p(z)]
  axes(x - w / 2, center, w, dy + 65)
  c.beginPath()
  for (let i = 0; i <= 112; i++) c.lineTo(...f(-4.62 + (9.24 * trace * i) / 112))
  stroke(green, 5)
  line(x, center, x, center - dy * 0.5, silver, 2.6)
  line(x - w / 2, center - dy * 0.5, x, center - dy * 0.5, silver, 2.6)
  put('half', x - w / 2 - 47, center - dy * 0.5, 58)
  put('one', x - w / 2 - 47, center - dy, 39)
  put('zero', x, center + 41, 40)
  if (axis) put('z', x + w / 2 - 42, center + 50, 46)
  if (cursor !== 0) {
    const [a, b] = f(cursor)
    line(a, center, a, b, Y, 3)
    disk(a, b, 11, Y)
  }
}
function link(t) {
  const side = E(t, 3557.35, 3560.57)
  const curve = E(t, 3572.21, 3575.23)
  const cursor = -3 * E(t, 3573.39, 3575.81) + 6 * E(t, 3575.89, 3580.53) - 3 * E(t, 3580.72, 3584.28)
  const x = 960 - 440 * side,
    y = 420 - 87 * side
  const point = win(t, 3573.41, 3584.63)
  if (t < 3594.44)
    catPlot(x, y, 0.77, t, { showX: point, tick: cursor * 0.72, contour: 1 - 0.58 * side, prob: curve })
  const xx = 1436
  scope(side, () => {
    put('linear', xx, 436, 87, t, 3560.02, 3563.46, 1 - E(t, 3571.61, 3573))
    label('Logistic regression', xx, 244, 56, W, win(t, 3565.79, 3572.89))
  })
  if (t < 3594.44) scope(curve, () => logistic(xx, 369, 655, t, curve, cursor))
  const write = E(t, 3583.47, 3586.83)
  put('p1', 442, 768, 65, t, 3583.82, 3586.27)
  put('eq', 714, 768, 69, t, 3586.01, 3586.92)
  if (t < 3594.44) sigmoid(1056, 768, 62, t, 3586.63, 3.28)
  put('theta', 1578, 768, 49, t, 3589.17, 3593.04, 1 - E(t, 3593.72, 3594.58))
}
function expFamily(t) {
  const one = win(t, 3595.04, 3617.52, 1.12) + win(t, 3673.14, 3685.54, 1.17)
  const model = win(t, 3629.34, 3644.17, 1.23) + win(t, 3659.64, 3673.74, 1.13)
  const plot = max(0, 1 - one * 2)
  const x = 1418
  if (t >= 3595.96 && t < 3684.2) {
    logistic(x, 345, 632, t, 1, 0)
    sigmoid(x, 738, 55, t)
  }
  scope(max(0, 2 * one - 1) * (1 - E(t, 3683.41, 3684.25)), () => {
    put('target', 494, 130, 70)
    for (let j = 0; j < 3; j++) {
      const y = 309 + 181 * j
      const a = [3597.57, 3601.8, 3604.7][j]
      const r = E(t, a, a + 1.8)
      if (j < 2) put(j ? 'poisson' : 'gauss', 494, y, 64, t, a, a + 2.9)
      else {
        label('Exponential family', 494, y - 27, 52, L, r)
        label('shared parameters', 494, y + 42, 39, W, r)
      }
      const v = E(t, 3607.53 + j * 1.26, 3609.8 + j * 1.26)
      if (v > 0.01) arrow(812, y, 987, 430 + (j - 1) * 78, colors[j] || L, 4, v)
    }
  })
  scope(plot, () => {
    if (t >= 3595.96) catPlot(494, 382, 0.712, t, { contour: 0, prob: 1 })
    put('linear', 494, 763, 62, t, 3618.18, 3622.36, 1 - (t < 3642.94 ? model : E(model, 0, 0.58)))
    put('markedExp', 494, 764, 56, t, 3630.54, 3634.95, t < 3642.94 ? model : E(model, 0.42, 1))
    mark(457, 764, 90, 57, t, 3633.15, 3642.21, red, 0, 3.73)
    mark(457, 764, 90, 57, t, 3665.1, 3669.42, red, 0, 3.73)
    mark(661, 764, 54, 57, t, 3666.86, 3670.88, red, 0, 3.68)
  })
}
function models(t) {
  const p = E(t, 3701.06, 3707.12)
  const a = E(t, 3708.94, 3713.36)
  const x = 501 + 459 * a
  dualPlot(x, 392, 526, t, 0, { level: 0, showAxis: false })
  label('Logistic regression', x, 744, 57, green, E(t, 3684.62, 3685.12))
  if (t >= 3685.12)
    scope(1 - E(t, 3699.17, 3701.53), () => {
      logistic(1414, 367, 628, t, 1, 2.54 * pulse(t, 3693.5, 5.7))
      sigmoid(1414, 746, 54, t)
    })
  scope(win(t, 3700.51, 3710.79, 1.03), () => {
    dualPlot(1414, 392, 526, t, p, { showAxis: false })
    put('different', 1414, 743, 62, t, 3704.31, 3707.59)
  })
}
function representation(t) {
  const show = E(t, 3737.57, 3741.41)
  const scale = E(t, 3747.61, 3752.99)
  const strip = E(t, 3759.27, 3764.52)
  const shift = show - strip
  const x = 958 - 494 * shift
  const w = 0.76 - 0.05 * shift
  const height = 409
  for (let j = 0; j < 2; j++) {
    for (const [a, b] of original[j]) {
      const u = (a - 456) * w,
        v = (b - 480) * w
      const col = colors[j]
      dot(j, x + u, height + v, 4.6, 1 - strip, col)
      disk(x + u, height + v, 4.63, W, strip)
      scope(shift * (1 - scale), () => dot(j, 1430 + u, height + v, 4.6, 0.91, col))
    }
  }
  put('joint', x, 773, 68, t, 3731.91, 3735.3, 1 - E(t, 3758.31, 3760.36))
  put('unlabeled', x, 765, 71, t, 3760.64, 3763.49)
  scope(shift, () => {
    line(1142, 162, 1718, 638, green, 4, 1 - scale)
    // The lecturer names overcomplete representations. More directions
    // than ambient coordinates, with no new class labels or data.
    for (let i = 0; i < 13; i++) {
      const a = (-2 * PI * i) / 13 - 0.5,
        r = 222 * E(t, 3748.54 + 0.22 * i, 3749.68 + 0.22 * i)
      if (r > 1) arrow(1430, 397, 1430 + r * cos(a), 397 + r * sin(a), [Y, C, L][i % 3], 4, scale)
    }
    put('py', 1430, 773, 68, t, 3741.07, 3743.19, 1 - E(t, 3747.61, 3750.04))
    label('Overcomplete representation', 1430, 773, 43, W, E(t, 3749.72, 3752.99))
  })
}
const phrase = ['It', 'tries', 'to', 'predict', 'the', 'next', 'token']
function tokens(t, reprise = false) {
  const a = E(t, 3787.48, 3791.31)
  const x0 = 960
  const y = reprise ? 694 : 438 - 141 * a
  const scale = reprise ? 0.77 : 1
  const size = 60 * scale
  c.font = textFont(size)
  const widths = phrase.map(s => c.measureText(s).width + 59 * scale)
  let x = x0 - widths.reduce((u, v) => u + v, 0) / 2
  const start = reprise ? 3849.27 : 3773.91
  const velocity = reprise ? 0.33 : 1.38
  for (let i = 0; i < phrase.length; i++) {
    const z = start + i * velocity
    const u = E(t, z, z + velocity * 0.92)
    const pending = win(t, z - velocity, z + 0.42 * velocity, 0.46 * velocity)
    const w = widths[i],
      cx = x + w / 2
    label(phrase[i], cx, y, size, colors[i % 2], u)
    line(x + 9, y + 56 * scale, x + w - 9, y + 56 * scale, green, 4, pending)
    x += w
  }
  if (reprise) return
  label('GPT', 960, 189, 72, W, 1 - a)
  scope(a, () => {
    const b = E(t, 3793.21, 3797.13)
    label('data points', 511, 492, 48, ice)
    label('parameters', 511, 647, 48, Y)
    box(704, 472, 151, 37, ice, 1, 5)
    box(704, 627, 151 + 814 * b, 37, Y, 1, 5)
    put('count', 960, 782, 53, t, 3794.3, 3797.7)
  })
}
function logic(t) {
  const p = E(t, 3818.76, 3821.36)
  const q = E(t, 3824.53, 3828.26)
  const alpha = 1 - E(t, 3847.2, 3848.26)
  const x1 = 485,
    x2 = 1365
  const left = E(t, 3806.2, 3810.31)
  const y = 404 - 197 * p
  label('GDA', x1, y, 64, Y)
  label('Logistic regression', x2, y, 60, ice)
  put('imp', 864, y, 75, t, 3799, 3801.8)
  // Start the second line only once the first one has cleared its footprint.
  scope(E(t, 3819.98, 3821.36) * (1 - E(t, 3852.71, 3853.29)), () => {
    label('GDA', x1, 408, 64, Y)
    label('Logistic regression', x2, 408, 60, ice)
    put('nimp', 864, 408, 75, t, 3820.67, 3823.72)
  })
  scope(alpha, () => {
    put('gauss', x1, 652, 67, t, 3825.19, 3828.05)
    sigmoid(x2, 652, 65, t, 3831.84, 3.45)
  })
  scope(E(t, 3847.59, 3849.23), () => {
    cat(443, 661, 0.75, pulse(t, 3849.82, 0.23), 0.48)
    elephant(664, 661, 0.75, pulse(t, 3850.03, 0.24), -0.5)
    for (let i = 0; i < 7; i++) {
      const u = E(t, 3849.17 + i * 0.26, 3849.64 + i * 0.26)
      label(phrase[i], 1154 + i * 81, 662, 33, colors[i % 2], u, { maxWidth: 77 })
    }
  })
}
function odds(t) {
  const up = E(t, 3857.91, 3861.21)
  const y = 405 - 164 * up
  const a = put('ratio', 716, y, 81, t, 3852.98, 3856.07)
  put('eq', 1133, y, 84, t, 3855.34, 3856.39)
  const p = put('z', 1361, y, 91, t, 3855.53, 3857.64)
  underline(p, t, 3858.23, 3866.58)
  put('exfam', 960, 540, 80, t, 3859, 3863.87)
  label('Maximum entropy', 960, 759, 59, green, win(t, 3868.41, 3878.89))
}
function last(t) {
  const z = E(t, 3896.18, 3901.84)
  const x0 = 494 + 466 * z
  const y = 363 + 54 * z
  scope(E(t, 3879.61, 3880.46), () => catPlot(x0, y, 0.655 + 0.09 * z, t, { contour: 1 }))
  scope(1 - z, () => {
    scope(E(t, 3879.61, 3880.46), () => catPlot(1430, 363, 0.655, t, { contour: 0 }))
    label('GDA', 494, 715, 58, Y)
    label('Logistic regression', 1430, 715, 57, C)
    underline([494, 715, 147, 54], t, 3881.17, 3886.68)
    underline([1430, 715, 437, 54], t, 3886.63, 3891.43)
  })
}
function draw(t) {
  const scene = (a, b, fn, d = 0.87) => {
    if (t > a && t < b) scope(win(t, a, b, d), () => fn(t))
  }
  scene(3284, 3359.82, initial)
  scene(3359.09, 3484.06, compare)
  scene(3483.34, 3557.28, posterior)
  scene(3556.53, 3595.54, link)
  scene(3594.95, 3685.07, expFamily)
  // Carry the original density, logistic curve and fraction into the comparison.
  if (t >= 3594.44 && t < 3595.96) {
    const a = E(t, 3594.44, 3595.96),
      b = E(t, 3594.44, 3595.32)
    scope(1 - E(t, 3594.63, 3595.55), () =>
      catPlot(520 - 26 * b, 333 + 49 * b, 0.77 - 0.058 * b, t, { contour: 0.42 * (1 - b), prob: 1 })
    )
    logistic(1436 - 18 * a, 369 - 24 * a, 655 - 23 * a, t, 1, 0)
    sigmoid(1056 + 362 * a, 768 - 30 * a, 62 - 7 * a, t)
  }
  if (t >= 3684.2 && t < 3685.12) {
    const z = E(t, 3684.2, 3685.12),
      x = 1418 - 4 * z
    logistic(x, 345 + 22 * z, 632 - 4 * z, t, 1, 0)
    sigmoid(x, 738 + 8 * z, 55 - z, t)
  }
  scene(3684.25, 3727.71, models)
  scene(3726.98, 3771.81, representation)
  scene(3771.04, 3798.99, tokens)
  scene(3798.14, 3853.78, logic)
  scene(3852.96, 3879.61, odds)
  scene(3878.86, 3914, last)
}
module.exports = { init, draw }
