'use strict'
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
  O,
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
  under,
  mark,
  note,
  frame,
  at,
  use,
  pass,
  spline
} = require('./policy.cjs')
const { max, min, sin, cos, PI, abs, hypot } = Math
const { hand } = require('../../L16/acts/ink.cjs')
const H = require('./h.cjs')
const { terms, numerator } = require('./ratios.cjs')
async function init() {
  await H.init()
  await load({
    ...terms,
    ig: ['\\mathrm{GRPO}', Y],
    i12: ['1.2', L],
    i3: ['3', C],
    i60: ['60', C],
    i06: ['0.6', Y],
    i02: ['0.2', L],
    i001: ['0.01', L],
    iscore: ['\\nabla_\\theta\\log\\pi_\\theta(a_t\\!\\mid\\!s_t)', P]
  })
}
function pair() {
  const p = row('alg alg2', 960, 445, 96)
  p[0].x -= 100
  p[1].x += 100
  return p
}
function outOfH(t) {
  const b = E(t, 3081.64, 3085.33)
  if (b < 1)
    scope(1 - b, () => {
      c.translate(960, 72)
      c.scale(1 - 0.29 * b, 1 - 0.29 * b)
      c.translate(-960, -72)
      H.draw(3080.6)
    })
  const v = E(t, 3096.09, 3100.41)
  const ps = pair(),
    u = row('alg2', 504, 258, 91)
  item(ps[0], t, 3089.42, 3091.23, 1 - v)
  const s = E(t, 3085.27, 3089.28)
  if (v === 0) item({ ...ps[1], x: mix(960, ps[1].x, s), y: mix(805, 445, s) }, t, 3082.53, 3084.39)
  else move(ps[1], u[0], v, -52)
  const p = eq('adv gtR zero', 504, 437, 85, t, 3110.98, 3113.62)
  under(bounds(p), t, 3119.61, 3121.87, Y)
  const r = eq('rat gtR epsh', 504, 597, 85, t, 3113.64, 3117.19)
  under(r[2], t, 3138.88, 3141.03, L)
  scope(win(t, 3141.17, 3155.36, 0.9), () => eq('epsh eq i12', 504, 748, 65, t, 3141.16, 3143.15))
  under(bounds(r), t, 3165.12, 3168.72, L)
  under(u[0], t, 3171.53, 3175.56, C)
}
// Each panel has the same origin convention and both use the same scale.
// The ordinate measures the coefficient of A-hat times the score. It is not
// the objective on the previous board. Indicator cutoffs follow p.265.
function plot(t, x, y, k, neg) {
  scope(1, () => {
    c.translate(x, y)
    c.scale(k, k)
    c.translate(-180, -650)
    const ox = 180,
      oy = 650,
      sx = 300,
      sy = 215
    const X = v => ox + v * sx,
      H = v => oy - v * sy
    function seg(x0, y0, x1, y1, col, w, a, b, al = 1) {
      const v = E(t, a, b)
      line(x0, y0, mix(x0, x1, v), mix(y0, y1, v), col, w, al * v)
    }
    function diag(a, b, col, w, t0, t1, al = 1) {
      seg(X(a), H(a), X(b), H(b), col, w, t0, t1, al)
    }
    function level(a, b, v, col, w, t0, t1) {
      seg(X(a), H(v), X(b), H(v), col, w, t0, t1)
    }
    function post(b, a, e, col = L) {
      scope(1, () => {
        c.setLineDash([10, 9])
        seg(X(b), H(0), X(b), H(b), col, 3.1, a, e)
      })
    }
    function axes(a, b, e, f) {
      const v = E(t, a, b),
        u = E(t, e, f)
      if (v > 0.01) arrow(ox, oy + 8, ox, oy - 455 * v, M, 3.3, v, 14)
      if (u > 0.01) arrow(ox - 8, oy, ox + 645 * u, oy, M, 3.3, u, 14)
      put('rat', 865, oy + 6, 56, t, f - 0.42, f + 0.71)
      note('gradient weight', 278, 151, 39, P, t, a + 0.5, f + 1)
    }
    const sign = row(neg ? 'adv ltR zero' : 'adv gtR zero', 573, 154, 65)
    function tag(v, key, dx, a, b) {
      put(key, X(v) + dx, oy + 64, 46, t, a, b)
      if (abs(dx) > 26) seg(X(v), oy + 7, X(v) + 0.42 * dx, oy + 34, L, 2.8, a, a + 0.52)
    }
    function ends(a, b, low) {
      const pos = low ? [X(0.8), H(0.8)] : [X(1.2), H(1.2)]
      const k = E(t, a, b)
      disk(...pos, 6.1, Y, k)
      disk(pos[0], oy, 7.2, Y, k)
      disk(pos[0], oy, 3.9, K, k)
    }
    const w = 7.7
    if (!neg) {
      axes(3117.84, 3119.32, 3121.48, 3122.61)
      render(sign, t, 3119.56, 3121.69)
      diag(0, 1.93, W, 4.3, 3124.89, 3128.56)
      put('rat', 695, 217, 54, t, 3128.61, 3130.12)
      post(1, 3136.82, 3138.02, M)
      tag(1, 'one', -25, 3138.18, 3139.36)
      post(1.2, 3138.98, 3140.1)
      tag(1.2, 'epsh', 64, 3139.73, 3141.7)
      level(1.2, 1.99, 0, Y, w, 3142.37, 3145.29)
      ends(3142.32, 3143.66, false)
      const p = row('alg', 721, 591, 51)[0]
      put('ig', 721, 591, 51, t, 3147.97, 3149.46, 1 - E(t, 3149.82, 3150.97))
      item(p, t, 3150.99, 3152.21)
      under(p, t, 3156.76, 3159.59, Y)
      diag(0, 1.2, Y, w, 3150.87, 3153.12)
      level(1.2, 1.99, 1.2, C, w, 3171.44, 3173.65)
      put('alg2', 697, 459, 49, t, 3172.8, 3175.02)
      // The two coloured strokes coincide along the ordinary update.
      diag(0, 1.2, Y, 13, 3173.69, 3175.45)
      diag(0, 1.2, C, 6.4, 3173.69, 3175.45)
      disk(X(1.2), H(1.2), 6.7, C, E(t, 3171.39, 3172.19))
      const a = win(t, 3175.66, 3178.04, 0.42) + win(t, 3181, 3185.6, 0.82) + win(t, 3188.79, 3191.55, 0.51)
      line(X(1.2), H(1.2), X(1.99), H(1.2), C, 12.3, a)
      scope(win(t, 3196.94, 3204.23, 1.16), () => {
        const r = mix(1.2, 1.92, E(t, 3196.94, 3201.43))
        line(X(r), H(1.2), X(r), H(r), P, 3.7)
        disk(X(r), H(r), 6.2, W)
        disk(X(r), H(1.2), 6.2, C)
      })
      under(bounds(sign), t, 3241.43, 3244.74, Y)
    } else {
      axes(3209.36, 3211.4, 3213.97, 3216.57)
      render(sign, t, 3211.48, 3214.3)
      post(0.8, 3219.05, 3222.17)
      tag(0.8, 'epsl', -56, 3219.67, 3222.03)
      level(0, 0.8, 0, Y, w, 3222.31, 3224.63)
      ends(3225.47, 3226.2, true)
      diag(0.8, 1.93, Y, w, 3225.74, 3228.79)
      put('alg', 655, 219, 51, t, 3229.11, 3231.22)
      post(1.2, 3245.16, 3247.61)
      tag(1.2, 'epsh', 57, 3247.2, 3249.85)
      level(1.2, 1.99, 1.2, C, w, 3249.35, 3252.67)
      put('alg2', 697, 459, 49, t, 3250.11, 3252.58)
      diag(1.2, 0.8, Y, 13, 3252.46, 3253.75)
      diag(1.2, 0, C, 6.4, 3252.46, 3255.79)
      disk(X(1.2), H(1.2), 6.7, C, E(t, 3249.46, 3250.31))
      under(bounds(sign), t, 3260.43, 3266.42, Y)
      scope(win(t, 3267.54, 3287.76, 1.76), () => {
        const v = E(t, 3268.41, 3273.87)
        diag(0, 0.79, C, 11, 3267.37, 3270.03)
        const r = mix(0.72, 0.09, E(t, 3273.78, 3277.38))
        line(X(r), H(0), X(r), H(r), P, 3.7, v)
        disk(X(r), H(0), 6.5, Y, v)
        disk(X(r), H(r), 6.5, C, v)
        hand('diversity', 676, 559, 45, W, t, 3276.5, 3278.51)
        const h = E(t, 3278.62, 3283.58)
        arrow(817, 511, 817, 511 + h * 70, R, 4.2, h, 12)
      })
      const a = win(t, 3288.17, 3295.14, 0.86)
      line(X(1.2), H(1.2), X(1.99), H(1.2), C, 12.3, a)
    }
  })
}
// Positive and negative signs use the same CISPO importance coefficient.
// The old policy is fixed. d r = r d log p. Only the score carries a
// derivative in the clipped-weight version of (18.9).
function coefficient(t) {
  const a = E(t, 3323.38, 3327.72)
  const y = 734
  const q = row('df rat mul adv eq rat mul adv iscore', 960, y, 73, 1648)
  const p = row('minR lbR rat csep epsh rbR mul adv iscore', 960, y, 73, 1648)
  if (!a) {
    item(q[5], t, 3298.51, 3301.23)
    render(q.slice(6), t, 3301.27, 3305.51)
    render(q.slice(0, 5), t, 3306.81, 3311.88)
    under(q[5], t, 3307.49, 3310.47, C)
    under(bounds(q, 0, 3), t, 3312.02, 3316.27, P)
    under(q[8], t, 3320.6, 3323.37, P)
  } else {
    render(q.slice(0, 5), 1, -2, -1, 1 - E(t, 3323.33, 3324.39))
    const r = E(t, 3324.37, 3326.31)
    for (const [j, k] of [
      [5, 2],
      [6, 6],
      [7, 7],
      [8, 8]
    ])
      move(q[j], p[k], r, j === 5 ? -10 : 0)
    render(p.slice(0, 2), t, 3325.32, 3326.75)
    render(p.slice(3, 6), t, 3326.32, 3328.01)
  }
}
function example(t) {
  const a = E(t, 3332.6, 3334.68)
  const y = 724
  const x = 960 - 570 * a
  const p = row('rat eq ratR', x, y, 77)
  render(p.slice(0, 2), t, 3330.53, 3332.03)
  const n = numerator(t, p[2].x, y, 57, 3332.05, 3333.17, 3333.21, 3334.19)
  under(n.m, t, 3334.28, 3335.63, L)
  under(n.n, t, 3335.72, 3337.01, Y)
  under(n.m, t, 3338.41, 3339.58, L)
  under(n.n, t, 3339.53, 3340.57, Y)
  for (const [j, x, v, m] of [
    [0, 966, 'i02', 'i3'],
    [1, 1491, 'i001', 'i60']
  ]) {
    const b = j ? 3338.42 : 3334.28,
      c = j ? 3339.53 : 3335.51,
      d = j ? 3340.21 : 3337.11
    const s = j ? 3341.52 : 3338.27
    put(v, x, y + 50, 64, t, b, c - 0.06)
    const h = E(t, b + 0.08, b + 0.66)
    line(x - 83, y, x - 83 + 166 * h, y, C, 4, h)
    put('i06', x, y - 54, 64, t, c, d - 0.04)
    const r = eq('eq ' + m, x + 207, y, 81, t, d, s)
    under(r[1], t, s, s + (j ? 4.43 : 1.4), C)
  }
}
function final(t) {
  const a = E(t, 3353.91, 3358.4),
    b = E(t, 3367.43, 3373.49)
  const p = pair(),
    q = row('alg alg2', 960, 753, 82)
  q[0].x -= 377
  q[1].x += 377
  for (let j = 0; j < 2; j++) {
    move(q[j], p[j], b, 0, a)
  }
  scope(win(t, 3360.33, 3368.76, 1.01), () => {
    const u = E(t, 3360.44, 3364.31)
    for (const j of [0, 1]) {
      const v = j ? -1 : 1,
        x = q[j].x + v * (q[j].w / 2 + 35)
      spline(
        [
          [x, 753],
          [x + v * 85, 749],
          [960 - v * 137, 750],
          [960 - v * 36, 753]
        ],
        u,
        W,
        3.7
      )
    }
  })
}
function draw(t) {
  if (t < 3209.47) scope(1 - E(t, 3203.96, 3209.44), () => outOfH(t))
  const d = E(t, 3203.97, 3209.44),
    e = E(t, 3294.61, 3299.49)
  const b = E(t, 3367.45, 3370.14)
  const k = 1.1 - 0.12 * d - 0.18 * e
  if (t > 3117.3 && b < 1)
    scope(1 - b, () => {
      plot(t, 943 + 141 * d + 45 * e, 661 - 162 * e, k, false)
      if (t > 3208.7) plot(t, 132 + 93 * e, 661 - 162 * e, k, true)
    })
  if (t > 3298.4 && t < 3330.81) scope(1 - E(t, 3329.96, 3330.59), () => coefficient(t))
  if (t > 3330.5 && t < 3355.1) scope(1 - E(t, 3352.77, 3355.1), () => example(t))
  if (t > 3353.83) final(t)
}
module.exports = { init, draw }
