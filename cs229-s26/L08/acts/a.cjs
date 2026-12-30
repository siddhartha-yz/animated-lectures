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
  circuit,
  net,
  sumLoss
} = require('./circuit.cjs')
const extra = {
  Jk: [T`J^{(i_k)}`, W, -0.18],
  xi: ['x^{(i)}', C, -0.17],
  yi: ['y^{(i)}', G, -0.11],
  y: ['y', G, 0.075],
  div: [T`\div`, W],
  cos: [T`\cos`, G],
  sin: [T`\sin`, G],
  exp: [T`\exp`, G],
  relu: [T`\mathrm{ReLU}`, G, -0.08],
  sigmoid: [T`\mathrm{sigmoid}`, G],
  ik: ['i_k', C],
  set: [T`\{1,\ldots,n\}`, C],
  model: [T`h_\theta(x)`, W]
}
async function init() {
  await load(extra)
}
const { Path2D } = require('@napi-rs/canvas')
const strokes = {
  ' ': [28, ''],
  I: [46, 'M8 6Q25 6 47 3 M29 7Q24 50 18 75 M2 77Q21 74 40 73'],
  "'": [17, 'M9 2Q10 9 5 18'],
  a: [50, 'M41 40C21 15 -7 67 11 73 Q30 79 42 34 Q28 87 50 67'],
  s: [46, 'M38 40 C49 21 9 28 9 43 C9 54 35 51 34 65 C32 79 4 81 4 64'],
  l: [28, 'M15 4 C26 -13 -16 106 26 66'],
  r: [41, 'M11 33 L5 76 C15 45 32 18 38 41'],
  B: [66, 'M9 9Q7 27 5 75 M4 11C56 -18 80 28 17 39C82 21 69 82 4 74'],
  c: [46, 'M37 42C37 16 -1 35 6 64C8 77 21 80 42 62'],
  p: [47, 'M10 34Q9 77 5 105 M9 49C43 1 65 71 14 73'],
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
function opening(t) {
  // He writes the word while recapping the network. Only the backward
  // dependency and its gradient stay when he begins the derivation.
  const push = E(t, 7.68, 11.72),
    next = E(t, 39.6, 42.65)
  scope(1 - E(t, 37.3, 39.62), () =>
    net(t, 960, 428 - 66 * push, 1.18 - 0.18 * push, 4.27 * E(t, 0.37, 8.11), 4.48 * E(t, 26.61, 35.4))
  )
  scope(1 - E(t, 28.48, 31.14), () => hand('Backpropagation', 960, 738, 1.12, t, 9.54, 16.2, P))
  put('dJ', 960, 758 - 342 * next, 85 + 9 * next, t, 31.41, 35.8)
}
const update = 't upd t sub eta grad Jk theta'
const carryStart = 143.27,
  carryEnd = 144.1
function board(t) {
  const down = E(t, 53.12, 58.65),
    right = E(t, 114.62, 119.72) - E(t, 130.53, 133.07)
  const x = 960 + 386 * right,
    sh = E(t, 73.37, 77.27)
  const first = row(sumLoss, x, 416 - 151 * down - 75 * sh, 91 - 16 * down - 15 * right)
  render(first.slice(0, 2), t, 43.32, 46.74)
  render(first.slice(2, 5), t, 47.07, 52.25)
  render(first.slice(5), t, 52, 55.12)
  const second = row('cost left h left xi right comma yi right', x, 557 - 107 * sh, 77 - 19 * right, 1030)
  item(second[0], t, 59.16, 64.46)
  render(second.slice(1, 4), t, 64.32, 67.67)
  item(second[5], t, 68.05, 68.62)
  item(second[6], t, 68.49, 68.94)
  item(second[8], t, 69.37, 70.07)
  for (const [idx, key, a, b, j] of [
    [4, 'x', 67.54, 68.36, 71],
    [7, 'y', 68.77, 69.63, 72.24]
  ]) {
    const p = second[idx],
      y0 = p.y + (idx === 4 ? 0.17 : 0.18) * p.s
    if (t <= j - 0.24) put(key, p.x, y0, p.s, t, a, b)
    else if (t < j + 0.93)
      require('./d.cjs').indexMotion(
        [['circ8_' + key, p.x, y0, p.s]],
        ['circ8_' + p.k, p.x, p.y, p.s],
        (t - j + 0.24) / 1.17
      )
    else item(p, t, j - 0.24, j + 0.93)
  }
  if (t >= carryStart) return // The SGD line now moves independently of the loss above.
  const sgd = row(update, x + 95 - 31 * right, 716, 85 - 21 * right)
  const l = sgd[0].x - sgd[0].w / 2
  note('SGD', l - 126 + 18 * right, 712, 57 - 12 * right, M, t, 75.4, 78.44, 1 - E(t, 140, 143))
  render(sgd.slice(0, 5), t, 79.53, 85.83)
  item(sgd[5], t, 85.58, 86.91)
  render(sgd.slice(6), t, 87.32, 92.52)
  const part = bounds(sgd, 5, 7)
  under(sgd[6], t, 92.79, 97.4, C)
  per(t, 93.17, 98.38, () => eq('ik in set', l - 125, 563, 56, t, 93.2, 96.7))
  under(part, t, 99.3, 115.7, P)
  under(bounds(second, 2, 5), t, 113.14, 130.46, Y)
  if (right) {
    scope(Math.min(right, 1 - E(t, 130.28, 131.54)), () => {
      net(t, 482, 440, 0.701, 4.5 * E(t, 115.15, 124.96))
      put('model', 482, 701, 74, t, 125.74, 128.62)
    })
  }
  under(bounds(first, 5, 6), t, 131.24, 136.87, P)
  under(bounds(second), t, 133.8, 137.35, P)
  under(part, t, 135.5, 144.1, P)
  under(first[1], t, 138.37, 142.73, Y)
}
function automatic(t) {
  const lift = E(t, 152.8, 155.22) - E(t, 163, 166.75)
  const pull = E(t, 191.4, 195),
    zoom = 1 - 0.24 * lift - 0.07 * pull
  const x = 960 - 322 * lift,
    y = 350 + 30 * lift - 48 * pull
  const back =
    4.6 *
    (E(t, 142.91, 149.54) -
      E(t, 166.2, 169.81) +
      E(t, 171.2, 176.62) -
      E(t, 179.24, 182.34) +
      E(t, 186, 191) -
      E(t, 203.65, 210.3))
  net(t, x, y, zoom, 4.4, back)
  const lower = row(update, x, 728 - 121 * pull, 83 - 13 * lift - 7 * pull)
  if (t >= carryEnd) render(lower)
  under(bounds(lower, 5, 7), t, 146, 153.53, P)
  under(lower[4], t, 154, 159.51, Y)
  under(lower[6], t, 158, 163.81, C)
  if (lift)
    scope(Math.min(lift, 1 - E(t, 162.93, 164.84)), () => {
      note('Learning rate', 1443, 325, 61, Y, t, 154.68, 157.24)
      note('Dataset', 1443, 489, 61, C, t, 157.24, 159.31)
    })
  note('Backpropagation', 568, 779, 57, P, t, 192.53, 194.36)
  note('/', 856, 779, 57, W, t, 193.95, 194.54)
  note('Auto-differentiation', 1192, 779, 57, P, t, 194.18, 196.7)
}
function general(t) {
  const spread = E(t, 225, 229.17) - E(t, 238.52, 242.28)
  const x = 960 - 389 * spread,
    p = E(t, 244, 248) - E(t, 249.81, 252.86)
  const q = E(t, 248.76, 252.79)
  const r = E(t, 256.12, 262.1)
  const w = 556 - 68 * spread,
    h = 224 - 31 * spread
  const y = 427 - 123 * r
  const left = x - w / 2,
    right = x + w / 2
  const f = E(t, 218, 222.17)
  scope(f, () => {
    c.beginPath()
    c.roundRect(left, y - h / 2, w, h, 22)
    stroke(M, 4)
    put('f', x, y, 122, t, 220.23, 223.31)
    arrow(left - 107, y, left - 8, y, C, 5, 1, 18)
    put('x', left - 167, y, 84, t, 218, 220.24)
    arrow(right + 6, y, right + 117, y, W, 5, 1, 18)
    put('fn', right + 239, y, 80, t, 223, 226.46)
    line(left, y + h / 2, left, y + h / 2 + 106, P, 4, q)
    arrow(right, y + h / 2 + 106, left, y + h / 2 + 106, P, 5, q, 18)
    line(right, y + h / 2, right, y + h / 2 + 106, P, 4, q)
    arrow(left - 105, y, left - 10, y, G, 6, p, 20)
    arrow(right + 6, y, right + 117, y, G, 6, p, 20)
    put('df', x, y + h / 2 + 191, 72, t, 250.99, 253.19)
  })
  if (spread)
    scope(spread * win(t, 227.67, 239.43, 1), () => {
      net(t, 1512, 427, 0.61, 4.56 * E(t, 227.73, 233.5))
      put('dJ', 1512, 704, 63, t, 234.3, 238.82)
    })
}
function definitions(t) {
  const r = E(t, 275.34, 279.51)
  note(
    'Differentiable circuits',
    960 - 173 * E(t, 268, 270.67),
    425 - 285 * r,
    73 - 12 * r,
    W,
    t,
    261.7,
    268.15
  )
  note('/ networks', 1303 - 70 * r, 425 - 285 * r, 73 - 12 * r, C, t, 270, 274.44)
  note('Composition of', 731, 309, 61, W, t, 277.74, 283.1)
  note('a sequence of', 1152, 309, 61, W, t, 284, 288.73)
  const expand = E(t, 305.98, 308.6)
  note('arithmetic operations', 945 - 395 * expand, 463, 60, W, t, 289.17, 299.5)
  note('and', 612, 600 - 137 * expand, 60, W, t, 299.92, 301.48, 1 - E(expand, 0, 0.55))
  note('elementary functions', 989 + 366 * expand, 600 - 137 * expand, 60, G, t, 301.4, 306.86)
  for (const [k, x, a] of [
    ['plus', 358, 308.57],
    ['sub', 543, 309.94],
    ['div', 728, 310.94]
  ]) {
    let k1 = E(t, a - 0.21, a + 0.58)
    c.beginPath()
    c.arc(x, 672, 65, -Math.PI / 2, Math.PI * (2 * k1 - 0.5))
    stroke(W, 3.6, k1)
    put(k, x, 672, 81, t, a, a + 0.84)
  }
  for (const [k, x, y, a, b] of [
    ['cos', 1146, 632, 316.1, 318.52],
    ['sin', 1346, 632, 318.61, 320.51],
    ['exp', 1546, 632, 320.72, 323.26],
    ['relu', 1182, 776, 325.06, 327.64],
    ['sigmoid', 1492, 776, 328.18, 330.49]
  ]) {
    put(k, x, y, 72, t, a, b)
  }
}
function reuse(t) {
  const q = E(t, 348.4, 352.1),
    over = win(t, 356.47, 361.82, 0.64) + win(t, 374.4, 378.67, 0.71) + win(t, 385.39, 391.2, 0.73)
  circuit(t, 960 - 376 * q, 478 - 4 * q, 1.06 - 0.17 * q, { ink: true, reuse: over })
  const product = eq('left x1 plus x2 right times x3', 1430, 329, 79, t, 351.15, 355.49, 1, 733)
  const sum = eq('left x1 plus x2 right plus x4', 1430, 580, 79, t, 364.44, 368.74, 1, 733)
  under(bounds(product, 1, 3), t, 356.12, 362.39, Y)
  under(bounds(product, 1, 3), t, 378.11, 390.38, Y)
  under(bounds(sum, 1, 3), t, 380.96, 390.38, Y)
}
function draw(t) {
  per(t, -1, 43.65, opening, 1.1)
  per(t, 42.62, 143.72, board, 0.45)
  per(t, 143.62, 218.5, automatic, 0.47)
  if (t >= carryStart && t < carryEnd) {
    const p = E(t, carryStart, carryEnd)
    const sgd = row(update, mix(1055, 960, p), mix(716, 728, p), mix(85, 83, p))
    render(sgd)
    under(bounds(sgd, 5, 7), t, 135.5, 144.1, P)
  }
  per(t, 217.89, 262.43, general, 0.92)
  per(t, 261.32, 331.44, definitions, 0.85)
  if (t > 331.29) reuse(t)
}
module.exports = { init, draw }
