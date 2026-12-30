'use strict'
const {
  c,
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
  at,
  view,
  bezier,
  dot,
  dash,
  lerp,
  trace,
  ray,
  circ,
  network,
  space,
  classifier
} = require('./rep.cjs')
const { object, sample } = require('./art.cjs')
const { sin, cos, PI } = Math
async function init() {
  await load({
    min: ['\\min_\\theta', Y, 0.06],
    norm: ['\\lVert', W],
    end: ['\\rVert', W],
    xz: ['\\phi_\\theta(x)=\\phi_\\theta(z)', W],
    yn: ['\\lVert\\phi_\\theta(\\hat x)-\\phi_\\theta(\\tilde x)\\rVert', W],
    stick: ['\\longleftrightarrow', M],
    same: ['\\text{same image}', G],
    diff: ['\\text{different images}', O]
  })
}
function start(t) {
  const { u, draw, add, txt, hl } = view(t)
  const p = u(268.17, 271.74),
    r = u(273.02, 275.78)
  const x = 544 + 147 * p,
    y = 418
  const v = classifier(x, y, 1.14 - 0.35 * p, 1, 0)
  const right = draw('px', v[0], 678 - 89 * p, 81, 1, 2)
  draw('x', x - 97, y, 74, 1, 2, 1 - E(p, 0, 0.39))
  hl(right, 266, 269.09, G)
  for (let i = 0; i < 4; i++) {
    let x = 299 + 215 * (i % 2),
      y = 309 + 215 * (i >> 1)
    sample(['cat', 'plane', 'dog', 'cat2'][i], x, y, 171, E(p, 0.43 + 0.106 * i, 0.67 + 0.106 * i))
  }
  const m = space(1529, 434, 212, 0.34, 0.38, p)
  for (let [i, v] of [
    [-0.73, -0.35, 0.23],
    [0.52, 0.17, 0.58],
    [0.54, -0.78, 0.31],
    [-0.38, -0.19, 0.21]
  ].entries())
    m.dot3(...v, [C, O, P, G][i], u(272 + i * 0.22, 272.81 + i * 0.29))
}
function encode(t) {
  const { u, draw, txt, add, hl, span } = view(t)
  const split = u(275.25, 277),
    k = u(289.15, 291.17),
    pull = u(295, 298.74),
    intro = u(314.35, 316.3)
  const x = round(957, 263, split),
    y = 427 - 154 * intro
  const size = 339 - 134 * k - 27 * intro
  sample('cat', x, y, size, u(274.04, 275.22))
  draw('x', x, y + size / 2 + 56, 57, 275, 275.93)
  for (let j = 0; j < 2; j++) {
    const dir = 1 - 2 * j
    const X = 1171 - 489 * k
    const Y = 426 - 210 * dir + intro * (dir > 0 ? -63 : -235)
    let f = u(275.4 + j * 0.64, 276.61 + j * 0.5)
    if (!f) continue
    const aug = u(278.16, 279.03)
    const o = {
      cx: dir,
      cy: -dir,
      crop: 1 - 0.28 * aug,
      flip: j ? u(279, 279.43) : 0,
      blur: !j ? u(279.5, 280.39) : 0,
      noise: j ? u(280.27, 281) : 0,
      mono: j ? u(283, 284) : 0,
      shift: !j ? u(284, 285) : 0
    }
    const w = 277 - 80 * k - 33 * intro
    if (o.shift > 0 && o.shift < 1) {
      sample('cat', X, Y, w, f, { ...o, shift: 0 })
      scope(1, () => {
        c.beginPath()
        c.rect(X - w / 2, Y - w / 2, w * o.shift, w)
        c.clip()
        sample('cat', X, Y, w, f, o)
      })
    } else sample('cat', X, Y, w, f, o)
    draw(j ? 'xt' : 'xh', X + 201 - 57 * k, Y, 62, 276 + j * 0.31, 276.77 + j * 0.29)
    bezier(x + size / 2 + 21, y - dir * 42, X - w / 2 - 22, Y, f, j ? L : C, dir * 53)
  }
  const net = E(t, 809.71, 812.1),
    dx = 935,
    r = 254
  for (let j = 0; j < 2; j++)
    bezier(869, j ? 636 : 216, 910, j ? 465 : 387, j ? E(t, 815.81, 817.4) : net, j ? L : C, j ? 22 : -22)
  network(dx, y, r, 43, net)
  put('phi', dx + 124, y + 162, 63, t, 810.46, 812.18)
  const top = [1538, 223],
    bottom = [1538, 621]
  for (let j = 0; j < 2; j++) {
    const X = 1540,
      Y = (j ? 622 : 216) + (j ? -130 : 130) * pull
    const f = j ? E(t, 816.16, 817.54) : E(t, 811.86, 812.75)
    const k = j ? 'pt' : 'ph'
    const col = j ? L : C
    bezier(1216, 429, 1376, Y, f, col, 0, 1 - u(295.1, 296.46))
    put(k, X, Y, 66, t, j ? 817.85 : 812.6, j ? 820.39 : 815.54)
  }
  const M = E(t, 821.45, 823.04)
  const q = E(t, 821.37, 822.98)
  ray([1540, 419], [1540, 280 + 123 * pull], q, G, 4.5, 12)
  ray([1540, 419], [1540, 558 - 123 * pull], q, G, 4.5, 12)
}
function round(a, b, r) {
  return mix(a, b, r)
}
function fadein(t, a, b) {
  return E(t, at(a), at(b))
}
function collapse(t) {
  const { u, draw, txt, add, hl, span } = view(t)
  const f = E(t, 839.97, 843.87) - u(307.51, 311.72)
  const a = u(296, 298.62),
    p = u(299.48, 300.43)
  const parts = add('min norm ph sub pt end', 1034, 800, 64, 296.17, 299.19, 1 - u(311, 312.12))
  scope(p, () => {
    const plane = space(1157, 357, 379, 0.21 + 0.28 * u(304, 309), 0.5)
    for (let j = 0; j < 4; j++) {
      const name = ['cat', 'cat', 'plane', 'dog'][j],
        col = [C, L, O, P][j]
      const [x, y, z] = [
        [-0.39, -0.67, 0.24],
        [-0.54, -0.31, 0.38],
        [0.64, 0.34, 0.49],
        [0.13, 0.8, 0.27]
      ][j]
      const q = plane.dot3(x * (1 - f), y * (1 - f), mix(z, 0.41, f), col, 1)
      const x0 = 322 + (j % 2) * 248,
        y0 = 220 + (j >> 1) * 241
      sample(name, x0, y0, 174, 1, j < 2 ? { crop: 0.73, cx: 1 - 2 * j, cy: 2 * j - 1 } : {})
    }
    const p = plane.pt(0, 0, 0.41)
    dot(...p, W, 14, E(f, 0.83, 1))
    const r = E(f, 0.77, 1)
    circ(...p, 35, r, Y, 4.1, r)
  })
}
function push(t) {
  const { u, draw, txt, hl, span, add } = view(t)
  const extra = u(314, 315.24),
    f = u(325, 327.94),
    z = u(319, 322.36)
  const q = E(t, 963.12, 965.44),
    planes = E(t, 967.61, 969.56),
    near = u(355, 356.82),
    away = u(357, 358.04),
    m = u(359, 361)
  const x0 = 283
  const green = E(t, at(333), at(335))
  for (let j = 0; j < 3; j++) {
    const y = 167 + 261 * j,
      x = 416
    const col = [C, L, O][j]
    const name = j === 2 ? 'plane' : 'cat'
    const W0 = 1 - q + m
    const q0 = j === 2 ? extra : 1
    const tile = { crop: j === 2 ? 1 - z * 0.19 : 0.73, cx: 1 - (j % 2) * 2, cy: (j % 2) * 2 - 1 }
    function swatch(id, opts, l = 0, r = 1) {
      if (r - l <= 0.0001) return
      c.save()
      c.beginPath()
      c.rect(x + 185 * (l - 0.5), y - 93, 185 * (r - l), 186)
      c.clip()
      sample(id, x, y, 185, q0, opts)
      c.restore()
    }
    if (!q || m === 1) sample(name, x, y, 185, q0, tile)
    else {
      swatch(name, tile, q, 1)
      swatch('persian', { dx: j === 2 ? 43 : -36 }, planes, q)
      swatch(j === 2 ? 'plane2' : 'plane', tile, m, planes)
      swatch(name, tile, 0, m)
    }
    if (j === 2) {
      put('z', 125, y, 70, t, 885.26, 886.56)
      ray([158, y], [237, y], E(t, 887.93, 889.12), O, 4, 14)
      note('augmentation', 285, 833, 46, W, t, 889.23, 892.74, 1 - E(t, 904.1, 906.2))
      put('zh', 273, y, 70, t, 899.2, 901.04)
    } else put(j ? 'xt' : 'xh', 273, y, 72)
    const k = j === 2 ? E(t, 901.36, 904.82) : 1
    ray([532, y], [689, y], k, col, 4.7)
    put('phi', 607, y - 58, 55, t, j === 2 ? 903.31 : 1, j === 2 ? 905.52 : 2)
    put(['ph', 'pt', 'pzh'][j], 843, y, 65, t, j === 2 ? 908.48 : 1, j === 2 ? 911.66 : 2)
  }
  const drawLink = (a, b, prog, sign, col) => {
    const ox = 843,
      m = (a + b) / 2
    ray([ox, m], [ox, sign === 1 ? b : a], prog, col, 4.4, 14)
  }
  const beam = 1 - E(t, 931.51, 934.11)
  scope(beam, () => {
    drawLink(234, 364, 1, -1, G)
    drawLink(234, 364, 1, 1, G)
    drawLink(491, 624, E(t, 916.18, 917.31), -1, O)
    drawLink(491, 624, E(t, 916.18, 917.31), 1, O)
    note('far away', 954, 554, 41, O, t, 917.42, 919.75)
    const n = E(t, 920.41, 922.26)
    if (n > 0) {
      c.beginPath()
      for (let i = 0; i <= 100; i++) {
        let a = PI * (0.5 - (n * i) / 100)
        c.lineTo(959 + 161 * cos(a), 428 + 261 * sin(a))
      }
      stroke(O, 3.3)
    }
  })
  const plane = space(1489, 461, 277, 0.35 - 0.25 * u(329, 333), 0.4)
  const pts = [
    [0.22, -0.67, 0.67],
    [-0.27, -0.34, 0.57],
    [0.21, 0.46, 0.42]
  ]
  const [a, b] = pts.map((p, j) => (j < 2 ? plane.dot3(...p, j ? L : C) : null))
  const L0 = Math.max(0, f - (near - away) * 0.92)
  const o = plane.dot3(...lerp([0.02, -0.1, 0.47], [0.76, 0.88, 0.07], L0), O, E(t, 910.51, 912.47))
  dash(...a, ...b, G, 4.6)
  dash(...b, ...o, O, 4.7, E(t, 917.03, 918.86))
  dash(...a, ...o, O, 4.7, u(328, 329.22))
  const p = u(331, 332)
  if (p > 0 && t < at(354)) circ(...lerp(a, b, 0.5), 114, p, G, 4.2, win(t, at(331), at(354), 1.27))
  span(364, 369.5, () => {
    txt('airplane', 1157, 753, 53, O, 364, 364.46)
    txt('chair', 1427, 753, 53, W, 364.42, 365.03)
    txt('building', 1696, 753, 53, W, 365, 366.19)
  })
}
function draw(t) {
  if (t < at(274.74)) scope(1 - E(t, at(273.78), at(274.74)), () => start(t))
  per(t, at(274.06), at(299.49), () => encode(t), 0.89)
  per(t, at(296), at(314.27), () => collapse(t), 0.72)
  if (t > at(313.76)) scope(E(t, at(313.76), at(314.82)), () => push(t))
}
module.exports = { init, draw, push }
