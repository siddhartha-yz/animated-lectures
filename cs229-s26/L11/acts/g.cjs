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
  plot,
  curve,
  tip,
  at,
  view,
  bezier,
  frac,
  transit,
  seeded,
  gauss
} = require('./process.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const { tile, chain, signals, pos, names } = require('./samples.cjs')
const { fwd, rev, scale, bell } = require('./f.cjs')
const plus = 'xt eq sa xp plus sbe eps'
const font = {
  gw: ['W_t', C, 0.08],
  gstep: ['\\Delta t', W],
  gnoise: ['\\Delta x', L],
  gsmall: ['\\cdots', M]
}
async function init() {
  await load(font)
}

// Polyline coordinates traced from class.mp4 2504.8 (x=550..1028,
// y=316..756 resized to 846px wide). Additional pen state before the
// erasure is registered against the axes in the 2466.2 frame.
const upper = [
  [132, 524],
  [142, 517],
  [165, 471],
  [178, 456],
  [189, 472],
  [207, 448],
  [219, 469],
  [231, 460],
  [246, 426],
  [264, 447],
  [283, 386],
  [310, 314],
  [322, 342],
  [329, 428],
  [342, 459],
  [355, 389],
  [374, 339],
  [386, 405],
  [398, 391],
  [410, 352],
  [421, 373],
  [434, 355],
  [450, 314],
  [462, 331],
  [482, 317],
  [510, 263],
  [539, 206],
  [552, 233],
  [573, 278],
  [596, 245],
  [628, 182],
  [647, 162],
  [659, 177],
  [662, 233],
  [681, 268],
  [710, 264],
  [721, 286],
  [721, 338],
  [727, 364],
  [752, 398]
]
const lower = [
  [132, 524],
  [186, 496],
  [217, 494],
  [237, 523],
  [262, 575],
  [284, 622],
  [313, 636],
  [387, 596],
  [417, 646],
  [441, 676],
  [470, 656],
  [497, 562],
  [503, 448],
  [508, 305],
  [511, 219]
]
const mistake = [
  [511, 219],
  [518, 144],
  [533, 94],
  [555, 113],
  [572, 235],
  [583, 394],
  [594, 535],
  [615, 639],
  [647, 665],
  [659, 656],
  [677, 675]
]
const corrected = [
  [511, 219],
  [515, 190],
  [543, 169],
  [558, 180],
  [552, 249],
  [570, 297],
  [610, 326],
  [630, 363],
  [638, 427],
  [697, 480],
  [724, 516],
  [763, 521],
  [784, 557],
  [805, 574]
]
const alt = [
  [132, 524],
  [172, 503],
  [215, 484],
  [277, 462],
  [330, 516],
  [386, 528],
  [453, 501],
  [523, 534],
  [566, 532],
  [625, 501],
  [659, 541],
  [684, 503],
  [718, 438],
  [739, 427],
  [752, 398]
]
function spline(points, r, col, width = 5, alpha = 1) {
  if (r <= 0 || alpha <= 0) return
  const n = points.length - 1
  c.beginPath()
  c.moveTo(...points[0])
  for (let j = 0; j < n && j < n * r; j++) {
    const p = points[max(0, j - 1)],
      q = points[j],
      s = points[j + 1],
      v = points[min(n, j + 2)]
    for (let i = 1; i <= 15; i++) {
      const h = min(i / 15, r * n - j)
      const xy = q.map((x, k) => {
        const a = x,
          b = s[k],
          dp = (b - p[k]) * 0.36,
          dq = (v[k] - a) * 0.36
        return a + h * (dp + h * (3 * (b - a) - 2 * dp - dq + h * (2 * (a - b) + dp + dq)))
      })
      c.lineTo(...xy)
      if (h === r * n - j) break
    }
  }
  stroke(col, width, alpha)
}
function path(t, A = 1, opt = {}) {
  const { u, hl, add, txt, draw, span } = view(t)
  const shrink = opt.s ?? 0,
    shift = opt.offset ?? 0
  const ox = 372 - 232 * shrink,
    oy = 585,
    dx = 1.79 - 0.89 * shrink,
    dy = 0.959 - 0.25 * shrink
  const project = ([x, y]) => [ox + dx * (x - 132), oy + dy * (y - 524) + shift]
  const projectAll = pts => pts.map(project)
  scope(A, () => {
    const horizontal = E(t, 2439.87, 2440.71),
      vertical = E(t, 2447.41, 2448.43)
    if (horizontal) line(ox, oy + shift, ox + dx * 698 * horizontal, oy + shift, M, 3.6, horizontal)
    if (vertical)
      line(ox, oy - 410 * dy + shift, ox, oy + (649 * vertical - 410) * dy + shift, M, 3.5, vertical)
    if (t < 2448.43) return
    disk(ox, oy + shift, 6.1, C, E(t, 2448.41, 2449.45))
    spline(projectAll(upper), 0.46 * E(t, 2449.55, 2451.76) + 0.54 * E(t, 2451.76, 2453.61), C, 5.8)
    spline(projectAll(lower), E(t, 2463.34, 2464.39), Y, 5.2)
    spline(projectAll(mistake), E(t, 2464.39, 2465.39) * (1 - E(t, 2466.94, 2469.29)), Y, 5.2)
    spline(projectAll(corrected), E(t, 2469.39, 2471), Y, 5.2)
    const [x, y] = project(upper.at(-1))
    disk(x, y, 10.6, W, E(t, 2474.23, 2475.28))
    put('xt', x + 68 - 10 * shrink, y + 19, 65 - 11 * shrink, t, 2475.27, 2476.78)
    const [v, z] = project(upper.at(-2))
    disk(v, z, 9.7, C, E(t, 2490.06, 2490.89))
    const r = E(t, 2490.61, 2491.25)
    if (r) line(v, z, mix(v, x, r), mix(z, y, r), C, 5.8)
    put('xp', v + 114, z - 50, 56, t, 2490.95, 2492.21, 1 - u(824, 825.23))
    spline(projectAll(alt), E(t, 2497.74, 2499.53), G, 5.2)
    const [j, k] = project(alt.at(-2))
    disk(j, k, 9.6, G, E(t, 2498.88, 2499.45))
    if (t >= 2499.21) disk(x, y, 10.6, W)
  })
}
function noise(t) {
  const { u, hl, add, txt, draw, span } = view(t)
  const a = u(786.01, 787.18),
    b = u(798.49, 799.61)
  if (a < 1) {
    c.save()
    c.beginPath()
    c.rect(0, 264, 1920, 617)
    c.clip()
    scope(1 - E(a, 0, 0.42), () => scale(2397.12))
    c.restore()
  }
  const p = eq(rev, 960, 155 - 55 * b, 79 - 13 * b)
  const q = add(fwd, 960, 539, 77, 786.51, 787.09, 1 - E(b, 0, 0.58))
  if (t >= 2439.84) path(t)
  hl(q[7], 786.75, 787.51, P)
  hl(bounds(p, 6, 7), 787.52, 789.05, L)
  hl(p[2], 797, 798, Y)
  hl(q[2], 797.28, 798, C)
}
function brownian(t) {
  const { u, hl, add, txt, draw, span } = view(t)
  path(t)
  const k = u(829, 831.24)
  const p = eq(rev, 960, 100, 66, t, -2, -1, 1 - E(k, 0, 0.28))
  hl(bounds(p, 6, 7), 819, 820.92, L)
  hl(p[0], 821, 823.81, Y)
  hl(bounds(p, 6, 7), 827, 829.3, L)
  put('qrev', 960, 100, 79, t, 2511.86, 2513.57)
}
function limit(t) {
  const { u, hl, add, txt, draw, span } = view(t)
  const k = u(833, 835.1),
    q = u(854, 855.88),
    r = u(858, 860.24)
  const p = eq('qrev', 960 - 468 * k, 100 + 50 * k, 79 - 7 * k, t, -1, 0, 1 - E(q, 0, 0.33))
  const s = k - r,
    offset = 30 * k - 61 * r
  if (q < 1) path(t, 1 - E(q, 0.21, 0.61), { s: k, offset })
  if (k > 0)
    scope(k * (1 - E(q, 0.15, 0.74)), () => {
      const y = 531,
        x = 1375
      line(983, y, 1767, y, M, 3.7, E(t, 2545.09, 2548.79))
      put('gnoise', 1820, y, 38, t, 2545.6, 2548.83)
      const L = E(t, 2548.84, 2553.74)
      const v = 1 - u(850, 851.47) + u(853, 854.11)
      bell(x, y, 95, 228, L, C, v)
      const gran = u(838, 841.62) + u(844, 847.74) + u(848, 849.88)

      const odd = 4 * 2 ** min(4, floor(2 * gran)),
        base = 737
      line(983, base, 1767, base, M, 3.9)
      put('ttime', 1814, base, 56, t, 2526.77, 2528.55)
      for (let i = 0; i <= odd; i++) {
        const x = 983 + (784 * i) / odd
        const w = i % (odd / 4) === 0 ? 51 : i % (odd / 2 ** min(5, floor(2 * gran) + 1)) === 0 ? 28 : 15
        line(x, base - w / 2, x, base + w / 2, W, 3)
      }
      const smooth = E(t, 2559.33, 2564.41)
      if (smooth) {
        const d = 196 - 97 * u(846, 848.72)
        line(983, base, 983 + d, base, Y, 5.3, smooth)
        line(983, base, 1152, 627, Y, 2.7, smooth)
        line(983 + d, base, 1650, 627, Y, 2.7, smooth)
        line(1152, 627, 1650, 627, Y, 4, smooth)
        let n = 2 ** (1 + floor(4 * u(845, 849.71)))
        for (let i = 0; i <= n; i++) line(1152 + (498 * i) / n, 612, 1152 + (498 * i) / n, 642, Y, 3, smooth)
      }
    })
  if (q > 0) {
    const a = eq(fwd, 960, 130 + 162 * E(q, 0.72, 1), 75, t, -1, 0, E(q, 0.35, 0.72) * (1 - E(r, 0.17, 0.64)))
    const b = eq(rev, 960, 571, 76, t, -1, 0, E(q, 0.74, 1) * (1 - E(r, 0, 0.42)))
    hl(a[2], 855.82, 857.21, C)
    hl(b[2], 855.82, 857.21, Y)
  }
  if (r > 0) {
    eq(plus, 960, 165, 76, t, -1, 0, E(r, 0.14, 0.58))
    path(t, E(r, 0.65, 1), { s: 0.18, offset: 45 })
  }
}
function draw(t) {
  if (t < at(799.61)) noise(t)
  else if (t < at(832)) brownian(t)
  else limit(t)
}
module.exports = { init, draw, path, plus, spline, upper }
