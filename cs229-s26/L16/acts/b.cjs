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
  box: rect,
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
} = require('./mdp.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const { bot, tape } = require('./tape.cjs')
const { hand } = require('./ink.cjs')
const { training } = require('./a.cjs')
const F = {
  MDP: ['\\mathrm{MDP}', C],
  states: ['\\{1,\\ldots,10\\}', C],
  acts: ['\\{L,R\\}', Y],
  ltAct: ['L', Y],
  rtAct: ['R', Y],
  gconf: ['3^{361}', C, -0.06],
  seven: ['7', C]
}
async function init() {
  await load(F)
}
const blink = t =>
  max(
    ...[
      439, 446.95, 452, 468.6, 482, 494, 503, 513, 525.81, 547.5, 563.75, 589, 602.75, 628.33, 639.2, 658.13,
      678, 692, 701.43
    ].map(s => pulse(t, s, 0.221))
  )
function mdp(t) {
  const r = E(t, 437.74, 443.99),
    p = E(t, 465.93, 470.37)
  training(t, 1 - r, false)
  bot(962 - 431 * r, 525 + 79 * r, 1.06 + 0.11 * r, { lift: 0.19 + 0.3 * r, look: 1, blink: blink(t) })
  const y = 371
  hand('Markov', 1211, y - 70, 87, C, t, 442.78, 446.87)
  hand('decision', 1211, y + 53, 87, Y, t, 447.01, 451.33)
  hand('process', 1211, y + 175, 87, W, t, 467.1, 471.32)
  put('MDP', 1210, y + 292, 71, t, 473.64, 475.83)
  if (r > 0 && p < 1)
    scope(1 - p, () => {
      note('environment', 759, 775, 56, G, t, 450.58, 453.27)
      bezier(627, 662, 751, 729, E(t, 457.46, 461.84), Y, -26)
      bezier(508, 763, 302, 524, E(t, 461.93, 465.9), G, 111)
    })
}
function go(x, y, w, r = 1, a = 1, stone = 0) {
  const d = w / 18,
    l = x - w / 2,
    h = y - w / 2
  scope(a, () => {
    rect(l - 0.66 * d, h - 0.66 * d, w + 1.32 * d, w + 1.32 * d, '#E8B46D', E(r, 0, 0.29), 6)
    for (let i = 0; i < 19; i++) {
      const u = E(r, 0.24 + 0.019 * i, 0.51 + 0.019 * i)
      const v = E(r, 0.34 + 0.019 * i, 0.651 + 0.019 * i)
      line(l, h + d * i, l + w * u, h + d * i, '#4B341C', 1.89, u)
      line(l + d * i, h, l + d * i, h + w * v, '#4B341C', 1.89, v)
    }
    for (let i of [3, 9, 15]) for (let j of [3, 9, 15]) disk(l + d * i, h + d * j, d * 0.12, K, E(r, 0.7, 1))
    // One move, never a recorded game or an evaluation.
    if (stone > 0) disk(l + 15 * d, h + 3 * d, d * 0.473 * stone, K)
  })
}
function strip(t) {
  const a = E(t, 478.35, 484),
    d = E(t, 495.61, 500.22),
    h = E(t, 540.92, 545.34)
  const v = E(t, 518.73, 523.52) - E(t, 531.97, 536.88),
    x = 960 - 378 * v,
    y = 541 - 69 * v - 281 * h,
    w = 1580 - 686 * v
  if (a < 1)
    scope(1 - a, () => {
      const y = 371
      hand('Markov', 1211, y - 70, 87, C, t, 442.78, 446.87)
      hand('decision', 1211, y + 53, 87, Y, t, 447.01, 451.33)
      hand('process', 1211, y + 175, 87, W, t, 467.1, 471.32)
      put('MDP', 1210, y + 292, 71)
    })
  const center = tape(x, y, w, 10, E(t, 484.79, 489.58), E(t, 505.01, 509.89), E(t, 490.76, 494.99))
  const position = center(7),
    dist = position - 818
  const bx = mix(531, 818, a) + d * dist,
    by = 604 - 267 * a + (y + 59 - 337) * d
  bot(bx, by, 1.17 - 0.36 * a - 0.4 * d - 0.071 * v, {
    lift: 0.49 - 0.39 * a,
    look: 1 - 2 * E(t, 502.12, 503.39) + 2 * E(t, 503.61, 504.61),
    travel: (dist * d) / 0.46,
    blink: blink(t)
  })
  if (t > 500 && t < 518.51)
    scope(win(t, 500.97, 518.5, 0.88), () => {
      bezier(position - 42, y - 36, position - 185, y - 106, E(t, 501.83, 503.48), Y, -36)
      bezier(position + 44, y - 48, position + 176, y - 104, E(t, 503.41, 504.7), Y, 29)
    })
  if (v > 0) go(1466, 421, 551, E(t, 519.91, 525.4), E(v, 0.882, 1), E(t, 527.65, 530.33))
}
function real(t, x, y, s, { light = 1, force = 0, cam = 0, A = 1 } = {}) {
  const a = E(t, 581.6, 586.24) - 0.66 * E(t, 589.29, 594.86) + 0.21 * E(t, 636.61, 641.66)
  const lift = 0.123 + 0.66 * a * (1 - E(t, 669.53, 673.08)) + 0.29 * force
  bot(x, y, s, { lift, blink: blink(t), look: 1, alpha: A })
  scope(A, () => {
    c.translate(x, y)
    c.scale(s, s)
    const u = -42 + 85 * cos(-2.37 + 0.85 * lift),
      v = -144 + 85 * sin(-2.37 + 0.85 * lift),
      X = u + 131 * cos(-0.19 - 0.82 * lift),
      D = v + 131 * sin(-0.19 - 0.82 * lift)
    scope(light, () => {
      const on = E(t, 580.12, 583.28)
      for (let [i, j] of [
        [u, v],
        [X, D],
        [-42, -144]
      ]) {
        disk(i, j, 6.3, P, on)
      }
      if (t > 583.56) {
        c.beginPath()
        c.arc(u, v, 48, -0.19 - 0.82 * lift, -2.37 + 0.85 * lift + PI)
        stroke(P, 3.6, E(t, 583.59, 585.91))
        line(u, v, X, D, P, 2.9, E(t, 586.2, 588.77))
        line(u, v, -42, -144, P, 2.9, E(t, 588.67, 590.51))
      }
    })
    if (force > 0) {
      for (const [a, b] of [
        [u, v],
        [X, D]
      ])
        arrow(a - 32, b - 66, a - 11, b - 15, P, 3.5, force, 10)
    }
    if (cam > 0)
      scope(cam, () => {
        rect(69, -129, 33, 49, W, 1, 7)
        rect(95, -123, 18, 37, C, 1, 4)
        disk(104, -104, 6, K)
      })
  })
}
function visual(t, x, y, s, A, k = 1) {
  if (A <= 0) return
  const u = x + s * 114,
    v = y - s * 104,
    X = 1441,
    Y = 467
  scope(A, () => {
    for (let j of [-1, 1]) line(u, v + j * 19, X - 181, Y + j * 162, C, 3.4)
    // View frustum and camera plane. No fabricated image or depth measurement.
    for (let j of [-1, 1]) {
      line(X - 181, Y + j * 162, X + 281, Y + j * 207, C, 3)
      line(X + 50 + j * 231, Y - 184 - j * 22, X + 50 + j * 231, Y + 184 + j * 22, C, 3)
    }
    note('camera', u + 50, v - 176, 50, W, t, 600.12, 601.69, k)
  })
}
function state(t) {
  const p = E(t, 577.68, 581.67),
    q = E(t, 605.88, 609.39),
    r = E(t, 612.86, 616.62)
  const w = E(t, 596.29, 600.29),
    x = 1197 - 581 * p,
    y = 319 + 439 * p
  if (p < 1)
    scope(1 - E(p, 0, 0.12), () => {
      tape(960, 260, 1580, 10, 1, 1, 1)
      bezier(1197, 421, 1191, 496, E(t, 561.34, 564.68), C, 9, 1 - E(t, 565, 567.25))
      put('seven', 1190, 564, 79, t, 562.27, 564.5, win(t, 562.27, 566.27))
    })
  real(t, x, y, 0.41 + 1.38 * p - 0.34 * r, { light: 1 - q, cam: w })
  visual(t, x, y, 1.79 - 0.34 * r, E(w, 0.46, 1) * (1 - E(q, 0, 0.46)))
  const Srow = row('S eq states', 960, 559, 82)
  item({ ...Srow[0], x: mix(516, Srow[0].x, E(t, 567.63, 572.61)) }, t, 548.24, 550.41, 1 - E(p, 0, 0.4))
  note('set of states', 824, 569, 62, C, t, 550.56, 554.78, 1 - E(t, 567.24, 571.94))
  if (!p) render(Srow.slice(1), t, 572.59, 577.26)
  if (p) render(Srow.slice(1), 1, -1, 0, 1 - E(p, 0, 0.39))
  if (p > 0)
    scope(E(p, 0.39, 1) * (1 - E(t, 620.22, 623.55)), () => {
      const a = 1 - q
      note('positions', 1293, 300, 63, W, t, 580.94, 583.25, a * (1 - E(w, 0, 0.47)))
      note('angles', 1293, 446, 63, P, t, 583.59, 585.43, a * (1 - E(w, 0, 0.47)))
      note('joint locations', 1293, 592, 63, C, t, 586.62, 590.28, a * (1 - E(w, 0, 0.47)))
    })
  if (q) {
    go(1356, 455, 549, E(t, 607.4, 609.72), E(q, 0.44, 1), E(t, 609.21, 610.49))
    if (t >= 620.25) put('gconf', 1355, 828, 71, t, 621.56, 624.94)
  }
}
function outside(t) {
  const q = E(t, 627.97, 632.12),
    r = E(t, 653.9, 659.83),
    h = E(t, 672.08, 676.45)
  const x = 616 + 62 * r,
    y = 758 - 25 * r,
    s = 1.45 + 0.15 * r
  if (t < 633.31)
    scope(1 - q, () => {
      go(1356, 455, 549, 1, 1, 1)
      put('gconf', 1355, 828, 71)
    })
  real(t, x, y, s, { cam: 1, light: 0 })
  visual(t, x, y, s, E(q, 0.48, 1), 1)
  const tri = E(t, 636.15, 640.55) - E(t, 648.31, 653.86)
  if (tri > 0)
    scope(tri, () => {
      line(1184, 798, 1772, 798, P, 4)
      put('qm', 1480, 747, 77)
    })
  if (r > 0)
    scope(r * (1 - E(t, 665.43, 669.16)), () => {
      const x = 1479,
        y = 427
      for (let i = -2; i <= 2; i++) {
        const u = x + 110 * i,
          v = x + 76 * i
        line(u, y + 169, v, y - 66, L, 3)
        line(v, y - 66, v, y - 148, L, 3)
        line(u, y + 169, u, y + 64, L, 3)
      }
      for (let i = 0; i <= 4; i++) {
        const a = i / 4,
          dx = mix(220, 152, a),
          v = mix(y + 169, y - 66, a)
        line(x - dx, v, x + dx, v, L, 3)
        line(x - dx, v - 105 + 23 * a, x + dx, v - 105 + 23 * a, L, 3)
      }
    })
}
function actions(t) {
  const v = E(t, 674.02, 679.64),
    j = E(t, 696.39, 699.56),
    r = E(t, 704.49, 707.11),
    g = E(t, 712.32, 716.5)
  const b = 1 - E(j, 0, 0.55) + E(g, 0.49, 1)
  if (v < 1) {
    const u = E(v, 0, 0.24),
      z = E(v, 0.16, 1)
    visual(t, 678, 733, 1.6, 1 - u)
    real(t, 678 + 519 * z, 733 - 448 * z, 1.6 - 1.19 * z, { cam: 1 - u, light: 0 })
  }
  if (v > 0 && b > 0)
    scope(E(v, 0.868, 1) * (1 - E(j, 0, 0.39) + E(g, 0.836, 1)), () => {
      tape(960, 226, 1580, 10, 1, 1)
      const x = 1197

      bezier(x - 42, 174, x - 177, 130, E(t, 687.46, 688.77), Y, -10)
      bezier(x + 52, 174, x + 179, 130, E(t, 688.67, 690.11), Y, 10)
      eq('S eq states', 960, 498, 76)
    })
  const q = E(t, 686.84, 691.52)
  const terms = row('A eq acts', 960, 704, 76)
  scope(E(v, 0.13, 1), () => {
    item(
      { ...terms[0], x: mix(mix(615, terms[0].x, q), 960, E(j, 0.54, 1) - E(g, 0, 0.49)) },
      t,
      678.42,
      679.91
    )
    note('set of actions', 1000, 703, 64, Y, t, 680.14, 684.07, 1 - E(q, 0, 0.58))
    render(terms.slice(1), t, 692.41, 695.12, b)
  })
  if (v >= 1) {
    const y = E(j, 0.21, 1) - g
    real(t, 1197 - 237 * y - 406 * r * (1 - g), 285 + 287 * y, 0.41 + 0.8 * y, {
      light: 0,
      force: E(t, 699.43, 702.51) * (1 - g)
    })
  }
  if (r > 0 && g < 1)
    go(1308, 351, 488, E(t, 706.12, 708.99), E(r, 0.58, 1) * (1 - E(g, 0, 0.31)), E(t, 709.28, 712.18))
}
function draw(t) {
  if (t < 478.35) mdp(t)
  else if (t < 545.34) strip(t)
  else if (t < 625.63) state(t)
  else if (t < 674.02) outside(t)
  else actions(t)
}
module.exports = { init, draw, F, go, real, actions }
