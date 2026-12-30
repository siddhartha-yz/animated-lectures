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
  axes,
  cross,
  loop,
  curve,
  tip,
  at,
  view,
  bezier,
  frac,
  transit,
  seeded,
  gauss,
  dot,
  dash,
  lerp,
  trace,
  ray,
  circ,
  network,
  space,
  classifier,
  lineWords
} = require('./rep.cjs')
const { object, sample } = require('./art.cjs')
const { PI, sin, cos, abs, hypot } = Math
async function init() {
  await load({
    digits: ['0,1,\\ldots,9', W],
    thousand: ['1{,}000', Y],
    embed: ['\\text{embeddings}', G],
    labels: ['\\{1,\\ldots,1000\\}', P],
    logits: ['\\text{logits}', P],
    head: ['W\\phi_\\theta(x)', Y],
    names: ['\\text{cat 1}', C],
    names2: ['\\text{cat 2}', G],
    planeName: ['\\text{airplane}', O],
    yhat: ['\\hat y', P],
    bb: ['\\text{ImageNet}', W],
    mnist: ['\\text{MNIST}', W]
  })
}
function intro(t) {
  const { u, span, fade, draw, txt, add, timed, hl } = view(t)
  const focus = 0.53 + 0.47 * E(t, 0, 3.26),
    rise = u(4, 5.77)
  const bx = mix(960, 514, rise),
    by = mix(789, 678, rise)
  note('Semantic search', bx, by, 62, G, t, 1.42, 5.61, 1 - u(5.1, 6.11))
  const k = u(4.32, 5.72)
  const q = space(
    966 + 371 * k,
    408 + 82 * k,
    364 - 29 * k,
    0.61 - 0.42 * u(2.56, 5.84) + 0.33 * u(24.24, 28.91),
    0.48,
    focus
  )
  const a = q.dot3(-0.38, -0.36, 0.54, C, E(t, 2.04, 4.27))
  const b = q.dot3(-0.25, -0.06, 0.45, G, E(t, 3.18, 5.49))
  const v = q.dot3(0.61, 0.26, 0.18, O, E(t, 4.15, 6.68))
  const sep = u(3.05, 4.35)
  dash(...a, ...lerp(a, b, sep), Y, 4, fade(3.05, 5.7))
  const y = 387
  const grow = E(t, 29.82, 31.15)
  const initX = row('x arr px in dim', 514, y, 85)[0]
  draw('x', mix(514, initX.x, grow), y, mix(108, 85, grow), 6.13, 6.46)
  span(7, 11.11, () => {
    let x = 250
    for (let [j, name] of ['Image', 'Text', 'Audio', 'Video'].entries()) {
      txt(name, 211 + j * 200, 587, 53, [C, W, Y, P][j], [7, 8, 9, 9.45][j], [7.88, 8.9, 9.46, 10.11][j])
    }
  })

  const seq = timed('x arr px in dim', 514, 387, 85, [
    [5000, 5001],
    [9.85, 10.4],
    [11.18, 11.93],
    [11.94, 12.13],
    [12.17, 12.82]
  ])
  put('phi', seq[1].x, 306, 65, t, 32.66, 34.42)
  const hue = seq[2]
  hl(hue, 13, 16.02, G)
  const curve = bezier(hue.x, hue.y + 73, 945, 459, u(12.46, 13.81), G, -61, 1 - u(15.78, 17.83))
  const closeness = u(16, 17.7)
  dash(...a, ...lerp(a, b, closeness), Y, 4, fade(16, 18.26))
  const name = draw('embed', 493, 570, 75, 18.11, 18.94)
  txt('representation', 323, 712, 51, M, 19, 20.03, 1 - u(23.43, 24.55))
  txt('features', 699, 712, 51, M, 21.87, 22.93, 1 - u(23.43, 24.55))
  hl(name, 23.21, 25.37, G)
  const r = u(25.17, 27.77)
  if (r > 0 && t < at(29.2)) {
    let p = lerp([hue.x + 7, 314], a, r)
    dot(...p, G, 12, fade(25.17, 29.2))
  }
}
function objects(t) {
  const { u, fade, draw, txt, span, add, hl } = view(t)
  const z = E(t, 95.4, 98.5),
    k = u(41.74, 43.85)
  const p = space(
    1210 + 99 * z,
    511,
    418 - 37 * z,
    0.28 + 0.18 * u(37.7, 40.88) - 0.19 * u(44.91, 48.28),
    0.47,
    1
  )
  const [p1, p2, p3] = [
    [-0.54, 0.18, 0.31],
    [-0.3, 0.36, 0.17],
    [0.43, -0.5, 0.89]
  ].map((q, i) =>
    p.dot3(...q, [C, G, O][i], [E(t, 104.68, 105.33), E(t, 105.55, 106.24), E(t, 117.75, 118.81)][i], 14)
  )
  const d1 = E(t, 106.2, 107.7),
    d2 = E(t, 118.78, 119.72)
  dash(...p1, ...lerp(p1, p2, d1), G, 4, d1)
  dash(...p2, ...lerp(p2, p3, d2), O, 4, d2 * (1 - k))
  const a = E(t, 95.62, 98.6),
    b = E(t, 100.32, 101.8),
    w = E(t, 109.81, 111.32)
  const y1 = 278 + 90 * w,
    y2 = 567 + 76 * w
  object('cat', 338, y1, 1.13, a, 0.8, pulse(t, at(34.66), 0.35))
  object('cat2', 338, y2, 1.13, b, -0.64, pulse(t, at(43.47), 0.39))
  put('names', 339, y1 + 127, 52, t, 98.7, 100.03)
  put('names2', 339, y2 + 127, 52, t, 101.68, 102.81)
  put('planeName', 337, 158, 63, t, 111.64, 114.42)
  const v = put('phi', 662, 214, 77, t, 91.2, 93.5, 1 - w)
  for (let [y, col, q, prog, amp] of [
    [y1, C, p1, E(t, 102.88, 104.31), 1 - k],
    [y2, G, p2, E(t, 104.32, 105.74), 1 - k],
    [158, O, p3, E(t, 116.64, 118.26), 1 - k]
  ]) {
    ray([501, y], [q[0] - 26, q[1]], prog, col, 3.6, 13, amp)
  }
  const opt = u(44.21, 45.33)
  if (opt > 0) bezier(480, y1, p1[0] - 28, p1[1], opt, C, -54, fade(44.21, 49.72))
  const ratio = u(46.07, 47.75)
  const d = hypot(p1[0] - p2[0], p1[1] - p2[1])
  circ(...p1, d + 12, ratio, G, 4, fade(46.07, 49.56))
  span(49, 54.4, () => {
    txt('Text', 209, 844, 45, W, 49.05, 49.41)
    txt('Audio', 407, 844, 45, C, 49.3, 49.62)
    txt('Video', 629, 844, 45, Y, 49.53, 49.95)
  })
  const vec = add('px in dim', 1259, 785, 69, 54.74, 56.4, 1 - u(56.61, 57.18))
}
function probe(t) {
  const { u, span, fade, draw, add, txt, hl } = view(t)
  const y = 413
  const s = u(58, 60.21),
    p = u(64, 65.92)
  let a = add('px', 960 - 329 * s, y, 90, 57.18, 57.98)
  const f = u(58.83, 60.43) * (1 - u(66.05, 67.78))
  ray([790, y], [1122, y], u(58.83, 60.43), Y, 5, 17, f)
  put('ww', 955, 347, 72, t, at(60), at(61.12), f)
  put('yhat', 1259, y, 79, t, at(59), at(60.23), f)
  txt('Linear probe', 967, 641, 65, W, 61, 61.88, 1 - u(63, 64.19))
  if (p > 0) {
    const a = E(t, at(64), at(65.74))
    const from = [512, 425],
      to = [1339, 425]
    scope(f * a, () => {
      c.beginPath()
      c.roundRect(462, 260, 939, 297, 33)
      stroke(G, 4.1)
    })
    put('x', 304, y, 91, t, at(64), at(65), f)
    ray([356, y], [470, y], a, W, 4.4, 15, f)
  }
  const ar = u(67.32, 68.72)
  ray([779, y], [1130, y], ar, G)
  const d = space(1365, 421, 226, 0.36, 0.38, ar)
  const a0 = d.dot3(-0.4, -0.26, 0.51, C, ar)
  const a1 = d.dot3(-0.19, 0.14, 0.41, G, ar)
  d.dot3(0.64, 0.3, 0.17, O, ar)
  circ(...a0, 79, u(68.3, 69.52), G, 3.5, fade(68.3, 74.21))
  txt('Similarity search', 967, 643, 63, G, 68, 69, 1 - u(72.9, 74.65))
  hl(a[0], 69.4, 73.34, Y)
  object('cat', 344, 407, 1.22, u(74, 75.21))
}
function supervision(t) {
  const { u, span, draw, add, txt, hl, box } = view(t)
  const y = 436
  const q = u(85.41, 87.57),
    k = u(95.21, 96.65),
    e = u(105, 106.72),
    d = u(110, 111.77)
  const no = u(112, 113.94)

  const alpha = 1 - u(103.8, 105.68)
  const x = 367 + 109 * e
  const txtOn = 1 - E(t, 254.55, 256.89)
  note(
    'Supervised',
    960 - 206 * E(t, 241.19, 242.43),
    201 + 231 * E(t, 234.43, 236.08) - 56 * E(t, 245.95, 247.9),
    78,
    W,
    t,
    232.97,
    237.93,
    txtOn
  )
  note('pretraining', 1158, 432 - 56 * E(t, 245.95, 247.9), 78, W, t, 242.28, 246.25, txtOn)
  note('for embeddings', 955, 525, 64, G, t, 246.17, 250.6, txtOn)
  const red = E(t, 257.6, 264.87)
  const item = draw('x', x - 113, y, 88, 87.26, 87.93)
  ray([x - 67, y], [x - 18, y], u(88, 88.73), C)
  const nodes = network(x, y, 635, 72, red)
  const right = x + 635
  const z = E(t, 264.13, 265.2),
    encode = E(t, 279.6, 281.13)
  scope(alpha, () => {
    const r = E(t, 287.37, 289.21)
    ray([right + 54, y], [right + 447, y], z, Y, 4.9, 15, 1 - r)
    note('labels', right + 556, y, 55, P, t, 265.4, 267.44, 1 - r)
    put('bb', right + 551, 225, 55, t, 269.68, 271.29, 1 - u(95, 96.27))
    put('thousand', right + 548, 307, 52, t, 270.05, 271.63, 1 - u(95, 96.27))
    const g = E(t, 285.25, 286.73)
    put('ww', right + 149, y - 66, 70, t, 285.41, 286.71)
    ray([right + 56, y], [right + 265, y], g, Y, 5, 17, r)
    for (let i = -2; i <= 2; i++)
      dot(right + 294, y + i * 49, P, 12, E(t, 291.66 + i * 0.12, 293.1 + i * 0.12))
    put('logits', right + 291, y - 171, 52, t, 292.68, 294.79)
    put('soft', right + 532, y - 61, 51, t, 295.38, 297.66)
    ray([right + 337, y], [right + 738, y], E(t, 294.54, 295.8), W)
    put('yhat', right + 789, y, 71, t, 295.84, 297.93)
    note('labels', right + 782, y + 105, 48, P, t, 295.8, 297.75)
  })
  const vec = { x: right, y, w: 51, h: 254 }
  frame(vec, t, 279.51, 315.31, G, 11)
  ray([right, 674], [right, 601], E(t, 303.41, 304.87), G, 4.1, 14)
  const v = put('px', right, 734, 72, t, 304.48, 307.16, 1 - E(t, 335.04, 335.23))
  hl(v, 103.1, 107.14, G)
  span(107.93, 110.47, () => {
    ray([right + 65, y], [right + 329, y], u(108, 108.65), Y)
    draw('ww', right + 176, 378, 66, 108, 108.66)
    draw('yhat', right + 390, y, 67, 108.44, 109.04)
    txt('Linear probe', right + 273, 593, 48, W, 109, 109.6)
  })
  span(110.46, 113.65, () => {
    const ev = u(110.45, 111.63)
    const pts = space(1535, y, 207, 0.45, 0.37, ev)
    pts.dot3(-0.55, -0.2, 0.47, C, ev)
    pts.dot3(-0.17, -0.06, 0.21, G, ev)
    pts.dot3(0.83, 0.43, 0.04, O, ev)
  })
}
function diversity(t) {
  const { u, draw, txt, add, span, hl, fade } = view(t)
  // Clear ImageNet just before the first stroke of MNIST.
  const stage = u(117, 118.12),
    snap = u(125, 126.23),
    scale = u(133, 134.43)
  const f = 1 - snap + scale
  const phase = E(t, 335.27, 338.43)
  let vec = put(
    'px',
    mix(1111, 460, phase),
    mix(734, 413, E(t, 336.4, 338.43)),
    mix(72, 93, phase),
    1,
    0,
    0.5,
    E(t, 335.04, 335.23)
  )
  const entries = draw('bb', 1410, 276, 67, 114.52, 115.8, 1 - stage + scale)
  const y = 413
  ray([636, y], [1035, y], u(114.28, 115.37), Y)
  draw('ww', 835, 351, 66, 114.55, 115.33)
  draw('mnist', 1395, 293, 63, 118.14, 118.56, 1 - snap)
  const digits = draw('digits', 1395, 455, 78, 118.52, 119.21, 1 - snap)
  hl(digits, 122.16, 124.59, Y)
  span(125.67, 133.66, () => {
    const w = 245
    sample('cat', 1246, 415, w, u(126, 126.91), { mono: 1 })
    sample('cat', 1570, 415, w, u(127.12, 128))
    txt('B&W', 1246, 611, 47, M, 127, 127.81)
    txt('Color', 1570, 611, 48, Y, 127.36, 128.02)
  })
  if (scale > 0) {
    const labels = draw('labels', 1404, 443, 71, 134, 134.94)
    hl(labels, 136.27, 139.93, P)
    const m = u(136.25, 139.78)
    for (let j = 0; j < 4; j++) {
      let z = E(m, 0.17 * j, 0.48 + 0.17 * j)
      for (let i = 0; i < 17; i++) dot(1160 + 31 * i, 593 + 46 * j, P, 6.5, z)
    }
  }
}
function draw(t) {
  if (t < at(29.31)) scope(1 - E(t, at(28.23), at(29.31)), () => intro(t))
  per(t, at(28.96), at(57.46), () => objects(t), 0.99)
  per(t, at(56.57), 235.07, () => probe(t), 0.92)
  per(t, 232.8, 336.93, () => supervision(t), 0.89)
  if (t > 335.04) diversity(t)
}
module.exports = { init, draw, diversity }
