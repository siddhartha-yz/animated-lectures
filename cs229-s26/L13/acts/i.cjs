'use strict'
const {
  Y,
  C,
  G,
  L,
  O,
  W,
  P,
  M,
  R,
  K,
  mix,
  E,
  win,
  c,
  scope,
  at,
  view,
  put,
  eq,
  item,
  render,
  row,
  move,
  line,
  trace,
  ray,
  dot,
  bounds,
  transit,
  frame,
  loop,
  lerp,
  bezier,
  dash,
  circ,
  stroke,
  frac,
  init: load,
  network,
  seeded
} = require('./rep.cjs')
const { object, oval, sample, shape } = require('./art.cjs')
const pairs = require('./pairs.cjs'),
  prev = require('./h.cjs')
const { matrix, prod, formula, tile } = pairs
const { PI, cos, sin } = Math
async function init() {
  await prev.init()
  await load({
    embHi: ['\\phi_\\theta(\\hat x^{(i)})', C],
    bsq: ['B^2', Y],
    n128: ['128', W],
    n1000: ['1{,}000', W],
    n4000: ['4{,}000', W],
    encoder: ['\\phi_\\theta', Y],
    batches: ['\\{128,\\ 1000,\\ 4000,\\ \\ldots\\}', W],
    sel: ['\\mathcal H_i', O],
    subset: ['\\subset', W],
    sk: ['\\{j\\colon j\\ne i\\}', O]
  })
}
function costs(t) {
  const { u, draw, add, hl, box, circle, span, txt } = view(t)
  const s = E(t, 2627.22, 2629.03),
    left = u(886.02, 890.47)
  const d = matrix(988 - 498 * left, 478, 1 - 0.073 * left)
  if (s < 0.75) scope(1 - E(s, 0, 0.75), () => prev.hard(t))
  if (s > 0)
    scope(E(s, 0.24, 0.99), () => {
      d.grid()
      d.heads(1, 1)
      d.content(1, { selector: (i, j) => u(882.11 + 0.128 * i + 0.041 * j, 882.57 + 0.125 * i + 0.068 * j) })
    })
  const width = 1 - left
  const name = draw('bsq', 1484 - 1014 * E(left, 0.42, 1), 423 + 387 * E(left, 0.04, 0.57), 73, 884, 884.87)
  const f = u(890, 891.93)
  const state = 1 - u(899, 900.97)
  if (left) {
    const x = 1171,
      y = 407
    for (let j of [0, 1]) {
      const k = j ? 'ti' : 'hi',
        col = j ? L : C
      const p = d[j ? 'T' : 'H'](1)
      const q = j ? [899, 577] : [899, 235]
      if (f > 0) {
        move({ x: p[0], y: p[1], s: 43, k }, { x: q[0], y: q[1], s: 63, k }, f, j ? 298 : -115, E(f, 0.87, 1))
        bezier(q[0] + 77, q[1], x - 31, y + (j ? 73 : -73), u(892, 893.62), col, j ? -27 : 27)
        const r = j ? 'pti' : 'vi'
        draw(j ? 'pti' : 'embHi', 1694, q[1], 54, 893 + j * 0.34, 893.75 + j * 0.66)
        bezier(1478, y + (j ? 32 : -32), 1558, q[1], u(893 + j * 0.11, 893.78 + j * 0.25), col)
      }
    }
    const p = u(892.34, 893.91)
    network(x, y, 264, 48, p)
    draw('encoder', x + 132, y + 197, 66, 894, 895.34)
    draw('twob', 1291, 748, 82, 892.07, 892.66)
    box({ x: 1303, y: 408, w: 315, h: 306 }, 896, 899, Y, 9)
    box(name, 899.52, 901, Y, 8)
    const compare = E(t, 2672.11, 2673.67)
    if (compare > 0) {
      const ii = Math.min(3, Math.floor(compare * 4))
      for (let j = 0; j < 4; j++) {
        if (j <= ii) frame(d.col(j), t, 2672.11 + 0.33 * j, 2673.45 + 0.33 * j, Y, 1)
      }
    }
  }
}
function aug(t) {
  const { u, draw, add, hl, box, circle, span, txt } = view(t)
  const paths = [u(905, 906.47), u(907, 908.81), u(910.83, 913.2)]
  const center = [381, 410]
  sample('cat', ...center, 279)
  put('rawi', 381, 624, 69)
  for (let j of [0, 1]) {
    const off = j ? 1 : -1,
      col = j ? L : C
    const edge = [1168, 412 + off * 201]
    const A = paths[0],
      B = paths[1],
      D = paths[2]
    bezier(544, 410 + off * 56, edge[0] - 187, edge[1], u(901, 903.73), col, off * 77)
    const p = u(902.21 + j * 0.39, 903.73 + j * 0.21)
    const opts = {
      crop: 1 - 0.27 * A + 0.11 * B - 0.17 * D,
      cx: off * (2 * B - 1),
      cy: -off,
      flip: j ? B : D,
      mono: j ? D : 0,
      blur: j ? 0 : B * (1 - D),
      noise: !j ? D : 0,
      shift: j ? A : 0
    }
    sample('cat', ...edge, 266, p, opts)
    draw(j ? 'ti' : 'hi', 1449, edge[1], 74, 903 + j * 0.21, 903.78 + j * 0.21)
  }
}
function fewer(t) {
  const { u, draw, add, hl, box, circle, span, txt } = view(t)
  const d = matrix(509, 485, 0.978)
  const r = u(917, 918.63) - u(920, 921.46) + u(922, 924)
  scope(1 - E(t, 2756.19, 2756.74), () => {
    d.grid()
    d.heads(1, 1)
    d.content(1, { selector: (i, j) => (i === 1 && j === 0 ? 1 - r : i !== 1 ? 1 - r * 0.42 : 1) })
    box(d.col(1), 916, 932, Y, 4)
    box(d.slot(1, 1), 922, 930, G, 2)
    box(d.slot(1, 3), 923, 930, O, 2)
  })
  const x = 1351
  const f = u(926, 927.93)
  for (let j = 0; j < 2; j++) {
    const y = 248 + j * 350
    const a = u(916 + j * 0.35, 917.44 + j * 0.31)
    tile('h', 1, x - 177, y, 1.35, a * (j ? 1 - E(f, 0, 0.51) : 1), ['dog', 'cat', null, 'plane'])
    if (j === 0) tile('t', 1, x + 177, y, 1.35, a, ['dog', 'cat', null, 'plane'])
    else {
      if (f < 0.5) sample('plane', x + 177, y, 173, a * (1 - 2 * f))
      if (f > 0.5)
        scope(a * (2 * f - 1), () => {
          prev.ballScene(t, x - 221, y, 0.66)
          txt('FIFA World Cup', x + 190, y, 50, L, 926.48, 927.35)
        })
    }
    if (!j) draw('pos', x, y + 146, 57, 922, 923.07)
    else txt('hard negatives', x, y + 169, 58, O, 927, 928)
  }
}
function batch(t) {
  const { u, draw, add, hl, box, circle, span, txt } = view(t)
  const d = matrix(1398, 460, 0.897)
  const subset = u(934.1, 935.79)
  const adv = u(939.3, 940.83)
  const X = 170,
    Y0 = 226
  const w = 95
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 7; i++) {
      const q = i + 7 * j
      const name = ['cat', 'dog', 'plane', 'persian', 'plane2', 'cat2', 'dog'][
        (q * 7 + (q % 3) * 2 + i + j) % 7
      ]
      sample(
        name,
        X + w * i,
        Y0 + w * j,
        79,
        E(t, 2756.5 + q * 0.068, 2757.03 + q * 0.068) * (1 - E(t, 2802.34, 2802.78)),
        { crop: 0.81 + 0.18 * sin(q), cx: i % 2 ? 1 : -1, cy: 1 }
      )
    }
  if (subset) {
    const anchor = [X + w * (1.5 + 3 * adv), Y0 + w * (1 + 2 * adv)]
    const a = 4 * w,
      b = 3 * w
    box({ x: anchor[0], y: anchor[1], w: a - 8, h: b - 8 }, 934.37, 947, Y, 4)
    draw('ba', anchor[0], 114, 64, 935, 935.71)
  }
  const p = u(938.04, 939)
  d.grid(p)
  d.heads(p, 1)
  const r = u(939.72, 940.21)
  d.content(p, {
    selector: (i, j) => (adv ? E(adv, (i + j) * 0.085, (i + j) * 0.085 + 0.41) : u(938.79, 939.5))
  })
  const s = add('ba in batches', 1380, 780, 61, 936.07, 936.81, 1, 781)
}
function building(x, y, s, i, A) {
  const cols = ['#5798CE', '#EA9950', '#A1D3C3', '#E2B58D']
  const sky = '#0D3551'
  scope(A, () => {
    c.translate(x, y)
    c.scale(s, s)
    c.beginPath()
    c.rect(-80, -80, 160, 160)
    c.clip()
    c.fillStyle = sky
    c.fillRect(-80, -80, 160, 160)
    const block = (a, b, w, h, index) => {
      c.save()
      c.translate(a, b)
      const d = w * 0.54,
        e = d * 0.41,
        f = w * 0.12
      shape(cols[index % 4], [0, 0], [w, -f], [w, -f - h], [0, -h])
      shape('#45638D', [w, -f], [w + d, e - f], [w + d, -h + e - f], [w, -h - f])
      shape('#FFF0CE', [0, -h], [w, -f - h], [w + d, e - f - h], [d, e - h])
      for (let j = 0; j < h / 20 - 1; j++)
        for (let k = 0; k <= 1; k++) {
          const x = w * (k * 0.43 + 0.09),
            y = -h + 20 * (j + 1) - x * 0.12
          shape(
            (i + j + k) % 4 ? '#14304B' : '#FFE4AA',
            [x, y],
            [x + w * 0.28, y - w * 0.0336],
            [x + w * 0.28, y - w * 0.0336 + 10],
            [x, y + 10]
          )
        }
      c.restore()
    }
    block(-53, 73, 62, 113 + 20 * sin(i * 4), i)
    block(6, 94, 37, 89 + 33 * cos(i), i + 1)
  })
}
function sources(t) {
  const { u, draw, add, hl, box, circle, span, txt } = view(t)
  const left = 257,
    right = 1127,
    y = 278,
    d = 170
  const k = E(t, 2819.61, 2824.21)
  for (let row = 0; row < 2; row++)
    for (let col = 0; col < 4; col++) {
      const j = 4 * row + col
      const a = E(t, 2802.76 + 0.073 * j, 2803.22 + 0.073 * j)
      const b = u(950 + 0.064 * j, 950.42 + 0.064 * j)
      const pos = [left + col * d, y + row * 193]
      const group = true
      const v = group ? k : 0
      const x = mix(pos[0], 705 + (j % 4) * d, v)
      const y1 = mix(pos[1], y + row * 193 + 161, v)
      if (group) building(x, y1, 0.866, j, a)
      else building(...pos, 0.866, j, a * (1 - k))
      const name = ['cat', 'plane', 'cat2', 'dog', 'plane2', 'persian', 'dog', 'plane'][j]
      sample(name, right + col * d, y + row * 193, 139, b * (1 - E(k, 0, 0.34)))
    }
  txt('buildings', 512 + 136 * k, 664, 59, C, 949, 949.81, 1 - E(k, 0, 0.32))
  txt('web', 1382, 664, 59, L, 950, 950.72, 1 - E(k, 0, 0.32))
  if (k) {
    box({ x: 960, y: 536, w: 683, h: 376 }, 955, 961, Y, 4)
    draw('ba', 960, 243, 83, 955, 956)
  }
}
function code(t) {
  const { u, draw, add, hl, box, circle, span, txt } = view(t)
  const t0 = E(t, 2844.45, 2845.67)
  const active = u(971, 972.87),
    repo = u(973, 974)
  const back = 1 - u(978.44, 979.86)
  const tag = (x, y, r, col, word, i) => {
    const count = [5, 7, 6, 5][i]
    scope(r * (i === 1 || i === 2 ? E(t, 2845.43, 2846.16) : 1), () => {
      txt(word, x, y - 191, 60, col, word === 'Java' ? 966 : 966.55, word === 'Java' ? 966.38 : 966.88)
      const gen = seeded(i + 224)
      let level = 1
      for (let j = 0; j < count; j++) {
        let width = [6, 9, 8, 7, 4, 8, 4][j]
        if (j < count - 2 && gen() > 0.52) level++
        if (j >= count - 2) level--
        let ax = x - 116 + Math.max(level, 0) * 27
        for (let k = 0; k < width; k++) {
          const color = [C, G, Y, L][k % 4]
          const n = gen() * 16 + 8
          if (ax + n > x + 129) break
          line(ax, y + j * 34 - 66, ax + n, y + j * 34 - 66, color, 9)
          ax += n + 7
        }
      }
    })
  }
  const dx = 349
  const b = u(965, 966.21)
  for (let i = 0; i < 4; i++) {
    const x = 433 + i * dx
    const old = i % 2 === 1
    if (old) tag(x, 449, t0 * (1 - E(active, 0, 0.51)), L, 'C++', i)
    if (!old || active) tag(x, 449, t0 * (old ? E(active, 0.51, 1) : 1), C, 'Java', i)
  }

  if (active) {
    box({ x: 960, y: 441, w: 1466, h: 515 }, 972, 984.42, Y, 13)
    draw('ba', 314, 119, 67, 972, 972.77)
    txt('same repository', 960, 754, 59, Y, 973, 973.83)
  }
}
function draw(t) {
  const { u, span } = view(t)
  if (t < at(901.23)) scope(1 - u(900.77, 901.23), () => costs(t))
  span(901, 915.14, () => aug(t))
  if (t >= at(915) && t < 2757.19)
    scope(E(t, at(915), at(915) + 0.65) - E(t, 2756.52, 2757.19), () => fewer(t))
  if (t > 2756.51 && t < 2804.09) scope(1 - E(t, 2803.39, 2804.09), () => batch(t))
  if (t > 2802.76 && t < 2845.53) scope(1 - E(t, 2844.14, 2845.51), () => sources(t))
  if (t > at(965)) code(t)
}
module.exports = { init, draw, code }
