'use strict'
const {
  c,
  W,
  Y,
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
  loop,
  space,
  seeded
} = require('./rep.cjs')
const { object, sample } = require('./art.cjs')
const previous = require('./c.cjs')
const { sin, cos, PI, hypot } = Math
async function init() {
  await previous.init()
  await load({
    ask: ['?', Y],
    distxz: ['d(x,z)', G],
    distxy: ['d(x,y)', O],
    closer: ['\\overset{?}{<}', Y, -0.22],
    phiy: ['\\phi_\\theta(y)', P]
  })
}
const colors = [C, G, O, P, L]
const set = ['cat', 'dog', 'plane', 'cat2', 'persian']
const tri = [
  [478, 298],
  [873, 486],
  [1458, 287]
]
function bridge(t) {
  const { u, draw, add, txt, hl, circle } = view(t)
  const h = u(417, 421.64),
    fourth = u(422.18, 423.83),
    addBreed = u(429.71, 431.39)
  const corners = [
    [442, 394],
    [1097, 650],
    [1504, 170],
    [618, 274],
    [267, 583]
  ]
  const pts = tri.map((p, i) => lerp(p, corners[i], h))
  pts.push(lerp([513, 326], corners[3], fourth), lerp([347, 559], corners[4], addBreed))
  const intro = u(375, 375.89)
  const goal = 1 - u(399.15, 400.87) + u(411, 411.81) - u(416.25, 418.79)
  const origin = 1
  const near = lerp(pts[0], pts[1], origin)
  const edges = [
    [pts[0], pts[1], G],
    [near, pts[2], O]
  ]
  for (let [j, [a, b, col]] of edges.entries()) {
    const k = u(375.14 + 0.29 * j, 375.55 + 0.3 * j) * goal
    const d = 133 / hypot(a[0] - b[0], a[1] - b[1])
    if (k > 0) dash(...lerp(a, b, d), ...lerp(a, b, 1 - d), col, 4, k)
  }
  const first = 1 - u(399, 400.53)
  if (first > 0) {
    const contract = add('distxz closer distxy', 961, 728, 74, 377.3, 379.83, first)
    hl(contract[0], 392, 395, G)
  }
  draw('ask', 944, 204, 83, 411.03, 411.7, u(411, 412) - u(413, 414.7))
  for (let [i, p] of pts.entries()) {
    const a = i < 3 ? u(374.77 + 0.18 * i, 375.46 + 0.19 * i) : i === 3 ? fourth : addBreed
    if (!a) continue
    if (i === 3 || i === 4) dash(...pts[0], ...p, L, 3.5, a)
  }
  for (let [i, p] of pts.entries()) {
    const a = i < 3 ? u(374.77 + 0.18 * i, 375.46 + 0.19 * i) : i === 3 ? fourth : addBreed
    const scale = 1.07 - h * 0.39
    object(set[i], ...p, scale, a, Math.max(-1, 1 - i), u(384, 384.06) - u(384.06, 384.15))
    if (i < 3) dot(p[0], p[1] + 117 - 42 * h, colors[i], 10, a * (1 - h))
  }
  let grow = u(425, 427.94)
  if (grow) {
    for (let j = 0; j < 8; j++) {
      const angle = (j * PI) / 4 - 0.08
      let p = [pts[0][0] + 109 * cos(angle), pts[0][1] + 101 * sin(angle)]
      dot(...p, C, 8, E(grow, j / 11, (j + 4) / 11))
    }
    loop(t, 442, 394, 132, 126, at(428), at(429.92), C, 1 - u(434, 435))
    loop(t, 454, 429, 323, 254, at(432), at(433.76), L, u(432, 433) - u(434, 435), -0.72)
    loop(t, 442, 394, 133, 127, at(435), at(436.83), C)
  }
}
function collapse(t) {
  const { u, draw, add, txt, hl, circle } = view(t)
  const toCenter = u(405.03, 406.94) - u(407, 408.5)
  const near = u(401.44, 403.55)
  const cloud = space(1120, 506, 416, 0.38 - 0.58 * u(402, 410), 0.46, u(400, 401))
  for (let j = 0; j < 3; j++) {
    const y = 175 + j * 267
    let a = u(400 + j * 0.27, 400.89 + j * 0.29)
    sample(
      j === 2 ? 'plane' : 'cat',
      297,
      y,
      185,
      a,
      j === 2 ? {} : { crop: 0.74, cx: 1 - 2 * j, cy: 2 * j - 1 }
    )
    const v = draw(
      ['ph', 'pt', 'pzh'][j],
      578,
      y,
      64,
      400 + j * 0.27,
      400.93 + j * 0.28,
      1 - E(t, 1157.97, 1159.21)
    )
    if (j !== 2) hl(v, 401 + j, 404.7, j ? L : C)
    const pt = [
      [-0.72, 0.04, 0.48],
      [0.09, 0.12, 0.65],
      [0.9, 0.54, 0.29]
    ][j]
    const target = [
      [-0.63, -0.15, 0.48],
      [-0.38, -0.11, 0.55],
      [0.96, 0.66, 0.18]
    ][j]
    const p = lerp(lerp(pt, target, near), [0, 0, 0.39], toCenter)
    cloud.dot3(...p, [C, L, O][j], a, 15)
  }
  note('close', 676, 295, 48, G, t, 1127.59, 1130.32, 1 - E(t, 1138.14, 1140.23))
  const p = cloud.pt(0, 0, 0.39)
  circ(...p, 37, E(toCenter, 0.59, 0.95), Y, 4.4, E(toCenter, 0.59, 0.92))
}
const rand = seeded(458)
const groups = Array.from({ length: 18 }, (_, i) => {
  let j = i % 3,
    k = (i / 3) | 0,
    a = (k * PI) / 3
  const center = [
    [551, 291],
    [925, 637],
    [1385, 289]
  ][j]
  const home = [center[0] + 154 * cos(a), center[1] + 121 * sin(a)]
  const rotate = [960 + 325 * cos((i * PI) / 9), 441 + 325 * sin((i * PI) / 9)]
  const displaced = [304 + 259 * (i % 6) + rand() * 70, 149 + 274 * ((i / 6) | 0) + rand() * 51]
  return { home, rotate, displaced, j, k }
})
function circle(t) {
  const { u, draw, add, txt, hl, span } = view(t)
  const roll = u(438.15, 440.86) - u(447, 450.49)
  const random = u(464, 465.97) - u(467, 469.02)
  const scene = 1 - u(472, 474.2)
  const f = u(438.64, 440.3) - u(447, 448)
  const show = u(461.1, 462.08) - u(464, 465.87) + u(468, 469.03)
  circ(960, 441, 325, u(439, 440.5), M, 3.3, f)
  draw('ask', 960, 441, 98, 439, 440.26, f)
  groups.forEach(({ home, rotate, displaced, j, k }, i) => {
    const p = lerp(lerp(home, rotate, roll), displaced, random)
    const color = colors[j]
    const dir = u(440.4, 441.88)
    const active = i < 9 ? 1 : E(dir, (i - 9) / 10, (i - 8) / 10)
    const a = active * (k === 0 ? 1 : scene)
    if (roll > 0.75) trace(lerp([960, 441], p, 0.16), p, active, color, 2.2, 0.59 * a * E(roll, 0.75, 1))
    const end = [
      [437, 375],
      [960, 654],
      [1461, 239]
    ][j]
    const pos = lerp(p, end, 1 - scene)
    dot(...pos, color, 11, a)
    if (!k || k === 3) {
      const name = j === 0 && k ? 'cat2' : j === 2 && k ? 'plane2' : set[j]
      const size = 0.57 + 0.17 * (1 - scene)
      object(name, pos[0], pos[1] - 74, size, a * (1 - roll) * (j === 1 ? scene : 1) * E(t, 1235.53, 1237.07))
    }
  })
  for (let [i, [x, y]] of [
    [551, 291],
    [925, 637],
    [1385, 289]
  ].entries()) {
    const p = show * scene
    const a = [461, 462, 469][i]
    const q = u(a, a + 0.94) - u(464, 465.61) * (i < 2) + u(469, 470) * (i < 2)
    if (q > 0) loop(t, x, y - 44, 237, 196, at(a), at(a + 0.91), colors[i], q * p)
  }
}
function extra(t) {
  const { u, draw, txt, hl, span } = view(t)
  const q = u(476.1, 477.93),
    isCat = u(490.45, 492.38),
    push = u(499.45, 500.85)
  const restore = u(513, 515.92)
  const a = [437, 375],
    b = [1461, 239]
  let e = lerp([960, 654], [678, 675], isCat)
  e = lerp(e, [941, 681], push)
  e = lerp(e, [613, 652], restore)
  const w = u(516, 517.17) - u(518, 519.6)
  const want = u(480, 480.94),
    second = u(481, 481.88)
  const range = u(501, 502.83) - u(505, 506.7)
  const value = lerp(a, b, 0.5)
  if (q > 0) {
    for (let [j, p] of [a, b].entries()) {
      const k = (j ? second : want) * (1 - range) * (j ? 1 - E(t, 1436.66, 1439.52) : 1)
      if (k) dash(...e, ...p, j ? O : P, 3.5, k)
    }
  }
  if (range) dash(...a, ...b, O, 4.2, range)
  if (want > 0) {
    let net = u(499.16, 500.26) - u(501, 501.84) + w
    ray(lerp(a, e, 0.62), lerp(a, e, 0.9), net, R, 6.5, 20, net)
  }
  const show = u(484, 484.63) - u(488, 488.55)
  if (show) draw('ask', e[0], e[1] - 205, 59, 484, 484.71, show)
  for (let [j, p] of [a, b, e].entries()) {
    let A = j === 2 ? q : 1
    let k = j === 2 ? 1 - range : 1
    if (j < 2 || isCat)
      object(['cat', 'plane', 'cat2'][j], p[0], p[1] - 91, 0.74, A * k * (j === 2 ? isCat : 1))
    dot(...p, [C, O, P][j], 13, A * k)
    const r = draw(
      ['x', 'z', 'y'][j],
      p[0] + (j === 1 ? 76 : -76),
      p[1] + 29,
      63,
      j === 2 ? 476.1 : 473.91,
      j === 2 ? 477.32 : 475.01,
      k
    )
    if (j === 2) hl(r, 490, 495, P)
  }
  const A = 1 - E(t, 1400.87, 1402.04)
  note('cat', 437, 171, 53, C, t, 1366.09, 1367.11, A)
  note('airplane', 1455, 345, 49, O, t, 1368.33, 1370.61, A)
  const z = E(t, 1438.33, 1442.91)
  const g = E(t, 1444.85, 1447.24)
  const k = E(t, 1459.88, 1462.09)
  const Y0 = e[1] + 14
  put('phiy', 1151, Y0, 74, t, 1439.15, 1442.94)
  if (g > 0) {
    put('pt', 1151, Y0 - 302, 74, t, 1443.2, 1445.41)
    ray([1151, Y0 - 147], [1151, Y0 - 240], g, O, 5.5, 15)
    ray([1151, Y0 - 147], [1151, Y0 - 54], g, O, 5.5, 15)
    note('far', 1234, Y0 - 147, 51, O, t, 1445.97, 1447.61)
  }
  ray([e[0] + 33, Y0], [1002, Y0], k, P, 4.6, 15)
}
const pool = [
  'cat',
  'plane',
  'dog',
  'cat2',
  'plane2',
  'persian',
  'plane2',
  'dog',
  'plane',
  'cat',
  'dog',
  'plane'
]
function gallery(t) {
  const { u, draw, txt, hl, circle } = view(t)
  const many = u(528, 531) - u(540.66, 543.5) + u(544, 545.86)
  for (let j = 0; j < 12; j++) {
    const x = 426 + (j % 4) * 356,
      y = 179 + ((j / 4) | 0) * 253
    const r = E(many, j * 0.046, j * 0.046 + 0.45)
    const active = u(524 + j * 0.08, 524.77 + j * 0.08)
    const same = ['cat', 'cat2', 'plane', 'plane2'][j % 4]
    const n = pool[j]
    const index = [0, 9, 11].indexOf(j)
    const m = u(549.2, 550.61)
    if (index >= 0 && m > 0) {
      const [px, py] = lerp(
        [x, y],
        [
          [418, 226],
          [504, 633],
          [1467, 405]
        ][index],
        m
      )
      sample(n, px, py, 193 - 10 * m, 1, {
        dx: 13 * cos(j) * (1 - m),
        cx: 1 - 2 * index,
        cy: 2 * index - 1,
        crop: mix(0.89 + 0.1 * sin(j), index < 2 ? 0.73 : 1, m)
      })
      continue
    }
    const w = (same === n ? 193 : 193 * Math.abs(2 * r - 1)) * (1 - u(549.68, 550.32))
    if (w > 0.5)
      sample(r > 0.5 ? n : same, x, y, w, active, {
        dx: 13 * cos(j),
        cy: -1,
        cx: j % 2 ? 1 : -1,
        crop: 0.89 + 0.1 * sin(j)
      })
  }
  for (let [j, q] of ['x', 'y'].entries())
    draw(q, 426 + 356 * j, 304, 48, 525.52 + 0.36 * j, 526.33 + 0.34 * j, 1 - u(528, 528.8))
}
function forces(t) {
  const { u, draw, add, txt, hl } = view(t)
  const p = u(553, 553.9),
    r = u(554, 555.5),
    stop = u(556, 557)
  const x = 698 - 121 * r + 96 * stop,
    y = 439
  const a = [x - 148 + 47 * p, y - 213 + 91 * p - 35 * stop],
    b = [x - 62 - 46 * p, y + 194 - 76 * p + 39 * stop],
    z = [1335 + 124 * r - 61 * stop, 405]
  const pts = [a, b, z]
  const force = (p, q, col, k) => {
    ray(lerp(p, q, 0.075), lerp(p, q, 0.44), k, col, 6, 19)
    ray(lerp(q, p, 0.075), lerp(q, p, 0.44), k, col, 6, 19)
  }
  force(a, b, G, p)
  for (let pt of [a, b]) {
    ray(lerp(pt, z, 0.37), lerp(pt, z, 0.08), r, O, 5.6, 18)
    ray(lerp(pt, z, 0.61), lerp(pt, z, 0.92), r, O, 5.6, 18)
  }
  for (let [j, p] of pts.entries()) {
    dot(...p, [C, L, O][j], 15, E(t, 1544.11, 1544.59))
    if (t >= at(550.61))
      sample(
        j === 2 ? 'plane' : 'cat',
        p[0] + (j === 2 ? 132 : -132),
        p[1],
        183,
        1,
        j < 2 ? { crop: 0.73, cx: 1 - j * 2, cy: j * 2 - 1 } : {}
      )
    put(
      ['ph', 'pt', 'pzh'][j],
      p[0] + (j === 2 ? 132 : -132),
      p[1] + (j === 0 ? -143 : 143),
      58,
      1,
      -1,
      0,
      E(t, 1544.18, 1544.67)
    )
  }
}
function draw(t) {
  const { span, u } = view(t)
  if (t < at(375.34)) scope(1 - u(374.56, 375.12), () => previous.push(t))
  if (t > at(374.38) && t < at(438.82))
    scope((1 - u(399.31, 400.31) + u(410.45, 411.32)) * (1 - u(437.9, 438.8)), () => bridge(t))
  span(400, 411, () => collapse(t))
  span(438, 474.22, () => circle(t))
  span(473.92, 524.22, () => extra(t))
  if (t > at(524) && t < at(550.61)) gallery(t)
  if (t > at(550.2)) scope(u(550.2, 550.48), () => forces(t))
}
module.exports = { init, draw, forces }
