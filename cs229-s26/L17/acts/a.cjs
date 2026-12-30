'use strict'
// Stanford CS229 S26, Lecture 20. REINFORCE, §21.1, eqs. 21.1–8.
// The first chain is the finite-horizon trajectory in the notes. No example reward.
const {
  T,
  c,
  W,
  Y,
  C,
  G,
  P,
  B,
  L,
  R,
  M,
  K,
  mix,
  E,
  win,
  scope,
  curve,
  tip,
  arrow,
  line,
  disk,
  brace,
  label,
  init: load,
  put,
  eq,
  item,
  row,
  move,
  bounds,
  render,
  at,
  use,
  room,
  pass,
  spline
} = require('./policy.cjs')
const { max, min, sin, cos, PI } = Math
const terms = {
  nextp: [T`\pi_\theta(\cdot\!\mid\!s_t)`, Y],
  sample: [T`\sim`, W],
  batch: [T`P_\theta(\tau)`, L],
  ep: [T`\mathbb E_{\tau\sim P_\theta}`, W, 0.125],
  reward0: [T`R(s_0,a_0)`, G],
  reward1: [T`R(s_1,a_1)`, G],
  rewardm: [T`R(s_{T-1},a_{T-1})`, G],
  f: [T`f(\tau)`, G],
  log: [T`\log`, W],
  nineq: [T`\not\equiv`, R],
  req: [T`\stackrel{?}{=}`, R, -0.17],
  up: [T`\uparrow`, G],
  gain: [T`\gamma^t`, L, -0.09],
  no: [T`0`, G],
  dot: [T`\cdot`, W],
  l0: [T`\log \pi_\theta(a_0\!\mid\!s_0)`, Y],
  lm: [T`\log \pi_\theta(a_{T-1}\!\mid\!s_{T-1})`, Y],
  final: [T`\Longrightarrow`, Y],
  tok: [T`a_t`, Y, 0.07]
}
async function init() {
  await load(terms)
}
const base = 'rets eq ep bigl sumt gain reward bigr'
const early = 'nar rets eq ep bigl f sumt nar act bigr'
const grad = 'nar rets eq ep bigl f sumt nar log act bigr'
const alt = 'nar rets eq ep bigl f nar sumt log act bigr'
const result = (y = 302, size = 80) => row(grad, 960, y, size)
const route = [
  [203, 40],
  [556, -14],
  [916, 30],
  [1350, 6],
  [1718, -24]
]
function path(t, center, scale = 1, A = 1) {
  scope(A, () => {
    const focus = 1 - E(t, 0.15, 11.47)
    const zoom = scale * (1 + 0.62 * focus)
    c.translate(960, center)
    c.scale(zoom, zoom)
    c.translate(-960 + 578 * focus, -330)
    const letters = ['rl0', 'rl1', 'rl2', 'sm', 'sf']
    for (let i = 0; i < 5; i++) {
      const [x, dy] = route[i],
        y = dy + 330,
        d = [0.04, 2, 4.24, 7.92, 10.27][i]
      put(letters[i], x, y, 92, t, d, d + 1.1)
      if (i === 2) {
        put('dots', 1121, 345, 89, t, 5.46, 6.64)
      } else if (i < 4) {
        const [u, dv] = route[i + 1],
          v = dv + 330
        const r = E(t, d + 0.79, d + 2.21)
        const sign = i === 1 ? 1 : -1
        const p = [
          [x + 57, y + sign * 18],
          [x + 132, y + sign * 94],
          [u - 121, v + sign * 92],
          [u - 62, v + sign * 20]
        ]
        spline(p, r, Y, 5, 1)
        put(['a0', 'a1', null, 'am'][i], (x + u) / 2, (v + y) / 2 + sign * 145, 72, t, d + 1.43, d + 2.49)
      }
    }
  })
}
// One connected trajectory becomes a row of actions, then returns to the
// policy/world representation. The conditional of the action stays in view.
function opening(t) {
  const { r, wr, run, words } = use(t)
  const slide = r(3.8, 5.2),
    h = r(9.12, 10.88),
    u = r(13, 15.8),
    rev = r(16.68, 18.2)
  const lift = r(21, 23.6),
    m = r(28.3, 30.1),
    fade = r(33.1, 34)
  const y = mix(437, 315, slide) - 90 * lift - 20 * m
  path(t, y, mix(1, 0.86, lift), 1 - fade)
  const s = r(6.6, 7.5)
  const block = row('nar rets', 960 - 267 * s, 630 - lift * 112, 110)
  if (t < at(7.55)) render(block, t, at(4.34), at(5.74))
  else render(block, 1, -1, 0, 1 - E(t, 27.67, 28.91))
  scope(1 - h, () => {
    const x0 = Math.max(935, block[1].x + block[1].w / 2 + 32),
      end = 935 + s * 218
    if (end > x0 + 2) arrow(x0, 630, end, 630, Y, 5, s, Math.min(23, (end - x0) * 0.63))
    wr('alg', 1350, 630, 97, 7, 7.53)
  })
  if (t >= at(9) && t < at(18.6)) {
    scope(h * (1 - rev), () => {
      words('language model', 476, 624, 65, C, 9.18, 10.52)
      const n = 9
      for (let i = 0; i < n; i++) {
        let a = 10.75 + i * 0.4,
          b = a + 0.55
        const x = 810 + i * 110,
          v = r(a, b)
        if (v) line(x, 632, x + 80 * v, 632, i === n - 1 ? G : Y, 9, v)
      }
      const p = r(13.6, 14.67)
      if (p) brace(1234, 672, 850 * p, 30, Y, p)
      words('thinking tokens', 1235, 755, 52, Y, 14.7, 15.86)
    })
  }
  scope(1 - lift, () => {
    run('nar rets', 960, 630, 112, 19.32, 20.95)
  })
  scope(1 - fade, () => {
    run('at sample nextp', 1327, 362, 63, 28.65, 29.64, m * (1 - r(31.89, 32.8)))
  })
}
function draw(t) {
  const { r, wr, run, draw: stamp, below, rim, rect, words } = use(t)
  if (t < at(34.25)) opening(t)
  const settle = r(32.8, 34.6)
  const lift = r(43.28, 45.02)
  const q = row(base, 960, 586 - 192 * settle - 180 * lift, 90)
  room(q, 4, 6, t, 90.31, 97.91, 12, 13)
  room(q, 2, 2, t, 97.33, 107.09, 17, 25)
  if (t < at(62)) {
    scope(1 - r(60.86, 62), () => {
      stamp(q, [
        [23, 24.44],
        [24.35, 24.73],
        [27.81, 28.77],
        [24.65, 25.22],
        [26.93, 27.72],
        [25.65, 26.23],
        [24.83, 25.97],
        [25.97, 26.69]
      ])
      below(q[5], 26.16, 27.11, Y)
      below(q[2], 28.66, 30.72, Y)
      rect(bounds(q, 4, 6), 31, 33.17, Y, 11)
      rim({ ...q[2], h: q[2].h + 40 }, 33.43, 36.7, P, 20)
      const rhs = bounds(q, 4, 6),
        F = win(t, at(34.45), at(43.31), 0.53)
      brace(rhs.x, 246, rhs.w, -27, G, F)
      wr('f', rhs.x, 151, 72, 34.74, 35.4, F)
      const aid = win(t, 133.18, 141.27, 0.66)
      brace(rhs.x, 370, rhs.w, 27, G, aid)
      wr('f', rhs.x, 435, 68, 48.02, 48.9, aid)
      below(bounds(q, 4, 6), 49.23, 50.95, G)
    })
  }
  if (t > at(34.4) && t < at(45.23)) {
    // Show the invalid interchange as a question, followed by a crossed equality.
    const p = row('nar ep bigl f bigr', 531, 685, 74, 768)
    room(p, 1, 1, t, 108.32, 113.3, 23, 24)
    const q2 = row('ep bigl nar f bigr', 1388, 685, 74, 739)
    const starts = [
      [36.43, 37.41],
      [34.66, 35.48],
      [35.38, 35.68],
      [35.52, 36.17],
      [36.08, 36.43]
    ]
    const u = r(39.2, 40.83),
      sz = r(42.93, 44.43)
    scope(1 - sz, () => {
      stamp(p, starts)
      wr('req', 961, 685, 76, 37.3, 37.71, 1 - r(41.41, 41.81))
      wr('nineq', 961, 685, 88, 41.82, 42.66)
      const before = row('nar ep bigl f bigr', 1388, 685, 74, 739)
      if (!u) render(before, t, at(38.16), at(39.08))
      else {
        const lift = E(u, 0, 0.21) - E(u, 0.79, 1)
        const slide = E(u, 0.13, 0.87)
        for (const [i, j] of [
          [0, 2],
          [1, 0],
          [2, 1],
          [3, 3],
          [4, 4]
        ]) {
          const d = i === 0 ? -137 * lift : i <= 2 ? 25 * lift : 0
          move({ ...before[i], y: before[i].y + d }, { ...q2[j], y: q2[j].y + d }, slide)
        }
      }
      below(bounds(q2, 2, 3), 40.87, 43.2, R)
      rim({ ...p[1], h: p[1].h + 33 }, 37.66, 39.12, C, 20)
    })
  }
  if (t < at(45.1)) return
  const top = r(60.97, 62.28)
  const y = mix(619, 302, top)
  const start = row(early, 960, y, 80),
    mid = row(alt, 960, y, 80),
    end = result(y)
  room(end, 7, 7, t, 164.98, 170.21, 18, 18)
  if (t < 151.23) {
    // The blackboard still lacks log. Keep the equality provisional.
    stamp(start, [
      [45.54, 46.4],
      [46.12, 46.91],
      null,
      [47, 47.68],
      [47.5, 47.82],
      [48.61, 49.72],
      [50.86, 51.48],
      [51.42, 51.95],
      [51.8, 53.78],
      [53.67, 54]
    ])
    wr('req', start[2].x, y - 13, start[2].s, 46.93, 47.37)
    below(start[5], 49.71, 51.12, G)
    below(start[8], 52.34, 54.68, Y)
  } else if (t < 155.64) {
    const u = E(t, 151.75, 153.43),
      v = E(t, 154.89, 155.59)
    for (const i of [0, 1, 3, 4, 5, 6, 8, 9]) move(start[i], end[i + (i >= 8 ? 1 : 0)], u)
    item(start[7], 1, -1, 0, 1 - E(t, 151.4, 152.32))
    item(end[7], t, 152.83, 153.72)
    item(end[8], t, 153.58, 155.45)
    put('req', mix(start[2].x, end[2].x, u), y - 13, start[2].s, 1, -1, 0, 1 - v)
    item(end[2], 1, -1, 0, v)
  } else {
    const swap = E(t, 156.13, 157.66) - E(t, 158.87, 160.04)
    const lift = E(swap, 0, 0.22) - E(swap, 0.78, 1)
    const slide = E(swap, 0.14, 0.86)
    for (const i of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
      const j = i === 6 ? 7 : i === 7 ? 6 : i
      const d = i === 6 ? 48 * lift : i === 7 ? -151 * lift : 0
      move({ ...end[i], y: end[i].y + d }, { ...mid[j], y: mid[j].y + d }, slide)
    }
  }
  below(bounds(end, 6, 9), 58.87, 60.72, Y)
  rim({ ...end[7], h: end[7].h + 19 }, 60.73, 62.16, P, 13)
  if (t < at(62.33)) return

  below(end[1], 67, 68.91, G)
  below(bounds(end, 8, 9), 68.78, 70.44, Y)
  rim(end[5], 70.02, 72.82, G)
  below(end[5], 77.95, 81, G)
  const detail = win(t, at(63.3), at(69.5), 0.82)
  scope(detail, () => {
    run('nar log batch eq sumt nar logp', 960, 525, 63, 63.66, 65.09)
    run('eq nar l0 plus dots plus nar lm', 960, 731, 66, 65.2, 67.16)
  })
  // A green scalar multiplies the length of the same score arrow.
  // The baseline is stationary even as the scalar goes to zero.
  if (t > at(69.22)) {
    const rise = r(70.96, 72.12),
      to0 = r(74.13, 75.04),
      again = r(78, 79.43),
      high = r(80.98, 81.81),
      low = r(82, 82.91)
    const v = 0.35 + 0.65 * rise - to0 + again * 0.42 + 0.58 * high - 0.69 * low
    const vanish = r(83.34, 83.95)
    scope(1 - vanish, () => {
      const appear = r(69.26, 70.11)
      const x = 673,
        w = 946
      wr('f', 407, 551, 83, 69.44, 70.28, 1 - E(to0, 0, 0.59) + E(again, 0.47, 1))
      wr('no', 407, 551, 88, 74.64, 75.23, to0 * (1 - E(again, 0, 0.47)))
      line(x, 551, x + w * appear, 551, M, 2.5, appear)
      line(x, 536, x, 566, W, 4.5, appear)
      if (v > 0.001) line(x, 551, x + w * v * appear, 551, G, 10, appear)
      disk(x + w * v * appear, 551, 11, G, appear)
      run('f nar log batch', 383, 711, 57, 70.18, 71.22, 1, 511)
      if (v > 0.008) arrow(x, 711, x + w * v, 711, P, 7, r(70.45, 71.17), 19)
      line(x, 684, x, 738, W, 4, r(70.33, 71.02))
      wr('zero', x, 788, 51, 74.92, 75.57, to0 - again)
    })
  }
}
module.exports = { init, draw, grad, result, terms }
