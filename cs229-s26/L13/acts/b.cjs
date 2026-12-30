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
  lineWords,
  branches,
  boxGrid
} = require('./rep.cjs')
const previous = require('./a.cjs')
const { object, sample } = require('./art.cjs')
const { PI, sin, cos, abs, hypot } = Math
const strip = []
async function init() {
  sample('persian', 511, 422, 454)
  const px = c.getImageData(331, 399, 361, 1).data
  for (let j = 0; j < 13; j++)
    strip[j] = 'rgb(' + [px[120 * j], px[120 * j + 1], px[120 * j + 2]].join(',') + ')'
  await previous.init()
  await load({
    bY: ['y\\in\\{1,\\ldots,1000\\}', P],
    bV: ['\\phi_\\theta(x)\\in\\mathbb R^m', G],
    bT: ['x\\in\\mathbb R^{H\\times W\\times C}', C],
    bvec: ['\\operatorname{vec}(x)', C],
    bqn: ['\\mathbb R^n', W],
    bmean: ['\\operatorname{mean}(x)', Y]
  })
}
function crop(x, y, w, h, k, col) {
  const extent = w * h,
    x0 = x - extent / 2,
    y0 = y - extent / 2
  if (!k) return
  c.save()
  c.beginPath()
  c.rect(x0, y0, extent, extent)
  c.setLineDash([extent * 4 * k, extent * 4])
  stroke(col, 4.7)
  c.restore()
}
function variants(t) {
  const { u, draw, txt, hl, fade, span, add } = view(t)
  const split = u(149, 150.59),
    move = u(154.19, 156.32),
    slide = u(161.42, 162.83)
  const x = 960 - 439 * split,
    y = 422
  const f = E(t, 419.1, 421.8)
  note('Contrastive learning', 960, 144 + 177 * f, 85, W, t, 417.42, 424.64, 1 - E(t, 431.5, 433.74))
  const s = 434 - 64 * move + 80 * slide
  sample('cat', x, y, s, E(t, 438.68, 442.29))
  span(144.14, 147.91, () => {
    draw('x', 392, y, 76, 144.35, 144.71)
    ray([459, y], [667, y], u(145, 145.46), C)
    draw('px', 855, y, 76, 145.23, 145.89)
    ray([1017, y], [1220, y], u(145.46, 145.98), Y)
    draw('labels', 1465, y, 68, 145.56, 146.19)
    trace([1268, y + 57], [1661, y - 54], u(146.15, 146.94), R, 5)
  })
  draw('x', x, 736, 78, 149, 150)
  const mirror = u(157.36, 158.12)
  const b1 = E(t, at(157), at(157.46)),
    b2 = u(158.02, 159.18)
  const v = 1 - 0.31 * b1
  const a = u(167, 168.62),
    p = u(169, 169.79)
  const topX = 1355,
    ya = 217,
    yb = 639,
    w = 279
  for (let [sign, yk, col, j] of [
    [1, ya, C, 0],
    [-1, yb, L, 1]
  ]) {
    let alpha = E(t, 452.28 + 1.57 * j, 453.67 + 1.59 * j)
    const shown = E(t, 454.96 + 1.45 * j, 456.66 + 1.47 * j)
    bezier(x + s / 2 + 18, y + 47 * (2 * j - 1), topX - w / 2 - 42, yk, alpha, col, sign * 66)
    const cx = x + sign * s * (1 - v) * 0.5,
      cy = y - sign * s * (1 - v) * 0.5
    const cu = E(t, at(161.57) + j * 1.1, at(162.83) + j * 0.7)
    crop(cx, cy, s, v, cu, col)
    const mov = j ? p : a
    let shape = {
      crop: v,
      cx: sign,
      cy: -sign,
      flip: j ? u(170, 170.67) : mirror * (1 - mov),
      blur: j ? b2 * (1 - mov) : u(170.56, 171.65),
      noise: j ? u(159, 159.9) * (1 - mov) : 0
    }
    const reset = E(t, at(j ? 168.61 : 166.84), at(j ? 169 : 167.13))
    sample('cat', topX, yk, w, shown * (1 - reset), shape)
    if (reset > 0)
      sample('cat', mix(cx, topX, mov), mix(cy, yk, mov), mix(s * v, w, mov), reset, {
        ...shape,
        flip: j ? u(170, 170.67) : 0,
        blur: j ? 0 : u(170.56, 171.65),
        noise: 0
      })
    put(j ? 'xt' : 'xh', topX + 264, yk, 73, t, 456.57 + 2.43 * j, 458.66 + 1.86 * j)
  }
  note('augmentation', 934, 776, 55, W, t, 461.56, 466.63, 1 - E(t, 476.2, 478.8))
}
function questions(t) {
  const { u, draw, txt, hl, fade, span, add, box } = view(t)
  const k = u(184, 187.73),
    l = u(194.27, 197.45),
    v = u(194.5, 196.3)
  const x = 325 - 39 * l,
    y = 414 - 89 * l
  const head = classifier(x, y, 1.1, u(172.31, 175.51), 1)
  draw('x', x - 126, y, 78, 172.2, 172.85)
  draw('bV', head[0], 664 - 79 * l, 64, 173.71, 175.42)
  const target = draw('bY', 1532, y + 213 - 99 * l, 54, 176.04, 177.64, 1 - u(195, 196.9))
  txt('label', 1487, y, 65, P, 176, 177.33, 1 - u(195, 196.9))
  hl(target, 181, 184.66, P)
  const p = { x: head[0], y, w: 53, h: 314 }
  box(p, 185.56, 191.28, G, 11)
  const q = draw('px', head[0], 814, 65, 185.96, 187.32, 1 - u(189.37, 190.96))
  span(188.17, 191.38, () => {
    txt('ground truth?', head[0] + 308, 815, 58, W, 188.43, 189.65)
  })
  span(197.06, 202.49, () => {
    txt('Cat', 1481, 219, 64, C, 198, 198.34)
    txt('Dog', 1481, 354, 64, O, 198.29, 198.58)
    txt('Bulldog', 1481, 493, 64, W, 198.47, 198.91)
  })
  draw('bb', 622, 747, 53, 200.23, 201.22)
  draw('labels', 1041, 747, 62, 202, 202.91)
  txt('Bulldog', 1506, 217, 63, W, 203, 203.76)
  txt('Persian cat', 1506, 347, 63, W, 204, 204.71)
  txt('Fire truck', 1506, 482, 63, W, 205, 205.72)
}
function pixelViews(t) {
  const { u, draw, txt, hl, fade, span, add } = view(t)
  const n = u(211, 213.84),
    q = u(218.36, 220.6)
  const first = 547,
    second = 1373
  let x = 511 + 34 * q,
    y = 422
  let rot = u(220.31, 221.72)
  const k = u(222.28, 223.85),
    r = u(225, 226.79)
  const w = 454
  const dim = add('bqn', 960, 410 - 289 * n, 88, 206.21, 206.89, 1 - u(211, 212.08))
  const m = u(210.12, 211.93)
  // The same drawing, only translated in its image window.
  const shrink = u(225.17, 226.83)
  sample('persian', x, y - 124 * shrink, w - 78 * shrink, m, { dx: -53 * q })
  showPixels(x, y, w, fade(211.15, 214.42) + fade(222.38, 225.18))
  if (t < at(220.33)) {
    const a = draw('bvec', 1378, 356, 78, 211.14, 211.91, 1 - q)
    const b = draw('bmean', 1378, 595, 65, 212.16, 212.81, 1 - u(213.51, 214.74))
    const top = draw('bT', x, 746, 66, 215, 216.82, 1 - q)
    hl(top, 216.06, 218.1, Y)
    const z = u(211.3, 212.2)
    ray([773, 412], [1120, 371], z, C, 4, 17, z * (1 - q))
    for (let j = 0; j < 13; j++) {
      const col = strip[j],
        tt = E(t, at(217) + 0.13 * j, at(218) + 0.11 * j)
      dot(mix(x - 180 + j * 30, 1170 + j * 36, tt), mix(399, 537, tt), col, 8.7, tt * (1 - q))
    }
  }
  const b = u(220.52, 221.78)
  if (b > 0) sample('persian', second, y - 124 * shrink, w - 78 * shrink, b, { dx: -53 * q + 106 * b })
  showPixels(second, y, w, fade(222.38, 225.18))
  const z = fade(223, 225.11)
  if (z > 0) {
    const h = w / 10
    for (let [i, col] of [
      [0, C],
      [1, O]
    ]) {
      const row = 3 + Math.floor(3 * u(223, 224.91))
      const u0 = (i ? second : x) - w / 2 + h * 3,
        v0 = y - w / 2 + h * row
      crop(u0 + h / 2, v0 + h / 2, h, 1, 1, col)
    }
    dash(x + 230, 408, second - 230, 408, M, 3, z)
  }
  if (r > 0) {
    const a = u(226, 227.6)
    const d = space(960, 663, 209, 0.38, 0.36, a)
    const f = d.dot3(-0.4, -0.14, 0.48, C, a),
      g = d.dot3(-0.11, -0.35, 0.57, G, a)
    bezier(x + 123, 534, f[0] - 18, f[1], a, C, 3)
    bezier(second - 130, 534, g[0] + 24, g[1], a, G, 2)
    draw('phi', 798, 438, 62, 228.01, 229)
    draw('phi', 1122, 438, 62, 228.29, 229.39)
  }
}
function showPixels(x, y, w, alpha) {
  if (alpha > 0) scope(0.78 * alpha, () => boxGrid(x - w / 2, y - w / 2, w, w, 10, 10, 1, M, 2.1))
}
function replay(t) {
  const { u, draw, txt, hl, fade, span, add, box } = view(t)
  const q = u(232.37, 234.51),
    z = u(244.32, 245.73)
  const drop = u(259, 260.76)
  const x = 400 + 144 * drop,
    y = 418
  const active = 1 - u(239.71, 240.38) + u(244.31, 245.06)
  const L = classifier(x, y, 1.14, 1, q * (1 - drop), active)
  draw('x', x - 97, y, 74, 230, 230.91)
  const h = draw('px', L[0], 678, 81, 230.81, 232.02, active)
  const h0 = draw('yhat', L[0] + 490, y, 72, 233, 233.81, 1 - drop)
  const bg = { x: x + 353, y, w: 819, h: 414 }
  box(bg, 249, 251.93, G, 13)
  hl(h, 249.12, 251, G)
  const mg = u(251.91, 253.41)
  note('from scratch', x + 391, 119, 58, Y, t, 716.92, 718.64, 1 - E(t, 727.7, 729.42))
  frame(bg, t, 729.31, 731.51, G, 13)
  under(h, t, 735.41, 738.74, G)
  span(240, 244.48, () => {
    const alpha = u(240, 241.21)
    draw('bvec', L[0] - 312, y, 92, 240.21, 241.13)
    ray([x + 30, y], [L[0] - 564, y], alpha, C, 4.7)
    ray([L[0] - 96, y], [L[0], y], alpha, C, 4.7)
  })
  span(245, 248.47, () => note('frozen?', 772, 119, 59, W, t, 698.58, 700.14))
  if (drop > 0) box({ x: L[0], y, w: 57, h: 322 }, 260.25, 263.18, G, 15)
}
function draw(t) {
  if (t < at(143)) scope(1 - E(t, 417.15, 419.37), () => previous.diversity(t))
  if (t < at(172.99)) scope(1 - E(t, at(172.11), at(172.69)), () => variants(t))
  per(t, at(172), at(206.35), () => questions(t), 0.91)
  per(t, at(205.98), at(230.4), () => pixelViews(t), 1.09)
  if (t > at(229.98)) scope(E(t, at(229.98), at(230.82)), () => replay(t))
}
module.exports = { init, draw, replay }
