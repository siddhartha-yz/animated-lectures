'use strict'
const {
  c,
  K,
  C,
  G,
  O,
  Y,
  W,
  L,
  P,
  M,
  R,
  B,
  scope,
  at,
  view,
  put,
  eq,
  row,
  item,
  move,
  render,
  trace,
  line,
  dot,
  ray,
  dash,
  lerp,
  E,
  win,
  mix,
  circ,
  stroke,
  loop,
  bezier,
  book,
  network,
  frame,
  bounds,
  note,
  textFont,
  box,
  under,
  per,
  transit
} = require('./seq.cjs')
const { init, A, I, WT, plain, masked, formula, cols, stacked, end } = require('./matrix.cjs')
const { PI, sin, cos, min, max, abs, exp } = Math
function organize(t) {
  const a = E(t, 3495.35, 3501.49)
  const b = E(t, 3536.27, 3541.42)
  const m = E(t, 3563.38, 3565.72)
  const rise = E(t, 3501.13, 3506.65)
  const old = 1 - a
  if (old > 0) {
    const q = WT.softmax(t, 960, 152 - 58 * a, 72, old)
    const p = WT.prob(t, 960, 306 - 75 * a, 72, old)
    const z = WT.layer(t, 960, 499 - 96 * a, 77, old)
    under(q[2], t, 3492.2, 3495.87, C)
    under(p[2], t, 3492.91, 3495.83, P)
    under(z[2], t, 3493.29, 3495.92, P)
  }
  for (let [i, k] of ['qt eq hit product wQ', 'kt eq hit product wK', 'vt eq hit product wV'].entries()) {
    const u = E(t, [3504.37, 3519.11, 3524.69][i], [3505.64, 3520.59, 3525.88][i])
    if (u < 1) eq(k, cols[i], 726 - 248 * a, 66, t, -2, -1, 1 - u)
    if (t > [3505.26, 3520.25, 3525.71][i])
      stacked(t, i, cols[i], 478 - 166 * b, 79 - 16 * b, 1 - E(t, 3562.11, 3564.55))
  }
  if (t > 3539.93) formula(t, 960, 694 - 571 * m, 83)
}
function everyEntry(t) {
  const q = formula(t, 960, 123, 83)
  const a = E(t, 3575.46, 3579.9)
  const b = E(t, 3589.76, 3595.71)
  const s = E(t, 3604.84, 3608.21)
  const y = 461
  const r = 1 - E(t, 3595.26, 3597.81)
  if (r > 0) {
    const x = mix(978, 530, a)
    const m = E(t, 3565.43, 3568.03)
    const center = bounds(q, 4, 6)
    ray([center.x, 201], [x + 111, y - 176], m, C, 4, 14, 1 - a)
    I.square(t, x, y, 495, 269, 3566.67, 3568.91, r)
    const p = eq('qi kjtr slashc', x, y, 73, t, 3568.42, 3573.31, r)
    const v = put('V', x + 344, y, 78, t, 3584.51, 3586.42, r)
    under(v, t, 3585.01, 3589.63, G)
    if (a > 0)
      scope(a * (1 - b), () => {
        const soft = WT.softmax(t, 1400, 322, 54)
        const prob = WT.prob(t, 1400, 470, 58)
        const out = WT.layer(t, 1400, 639, 56)
        under(bounds(soft, 2, 4), t, 3577.71, 3580.68, C)
        under(soft[0], t, 3580.24, 3583.74, P)
        under(bounds(out, 2, 11), t, 3584.61, 3588.67, G)
      })
  }
  under(q[2], t, 3579.77, 3583.8, P)
  under(bounds(q, 4, 6), t, 3600.17, 3605.61, C)
  under(q[2], t, 3604.97, 3611.94, P)
  under(q[9], t, 3613.39, 3617.91, G)
  const w = E(t, 3596.97, 3599.56)
  if (w > 0)
    scope(w, () => {
      const rows = 6,
        n = 6,
        y = 525
      const x = 610
      const xStep = 87,
        yStep = 78
      const z = E(t, 3613.05, 3616.34)
      I.square(t, x, y, 588, 507, 3595.81, 3599.12)
      for (let j = 0; j < rows; j++) {
        const u = E(t, 3605.31 + j * 0.84, 3608.12 + j * 0.84)
        const yy = y + (j - (rows - 1) * 0.5) * yStep
        const p = E(t, 3613.07 + j * 0.32, 3615.97 + j * 0.29)
        const r = E(t, 3596.69 + j * 0.58, 3598.74 + j * 0.89)
        const X = x - 2.5 * xStep
        if (u > 0 && u < 1) A.block(x, yy, 538, 68, u, P, Math.sin(u * PI))
        for (let i = 0; i < n; i++) {
          const xx = X + i * xStep
          const f = E(r, i * 0.08, 0.58 + i * 0.08)
          if (f <= 0) continue
          dot(xx, yy, C, 10 * f, 1 - u)
          circ(xx, yy, 17 * f, 1, Y, 3.2, 1 - u)
          dot(xx, yy, P, 14 * u)
        }
        if (p > 0) scope(p, () => A.vrow(1548, yy, 242, 1, B))
        if (p > 0 && p < 1) A.block(1548, yy, 240, 66, p, B, Math.sin(p * PI))
      }
      if (z) {
        I.square(t, 1130, y, 235, 507, 3613.34, 3615.65)
        for (let j = 0; j < 6; j++)
          A.vrow(1130, y + (j - 2.5) * yStep, 201, E(t, 3613.1 + j * 0.26, 3614.74 + j * 0.24), G)
        put('eq', 1324, y, 59, t, 3614.81, 3616.03)
        I.square(t, 1548, y, 270, 507, 3614.68, 3617.37)
      }
    })
}
const fullTerms = 'hot eq p1 v1 plus p2 v2 plus dots plus pt vt plus dots plus pT vT'
const mainTerms = 'hot eq p1 v1 plus p2 v2 plus dots plus pt vt'
function dependencies(t) {
  const p = E(t, 3627.01, 3630.69)
  const rise = E(t, 3678.62, 3684.37)
  const out = E(t, 3736.39, 3744.01)
  const left = E(t, 3690.04, 3691.57)
  const gone = E(t, 3708.67, 3711.13)
  const fit = E(t, 3711.45, 3714.46)
  const y = 214 + 202 * rise + 227 * out
  const beg = row(WT.layerKeys, 960, y, 76)
  const list = row(fullTerms, 960, y, 73)
  const tail = row(mainTerms, 960, y, 76)
  const keep = 1 - E(t, 3735.23, 3740.14)
  const cut = 1 - E(t, 3680.4, 3684.12)
  if (t < 3690.04) render(beg)
  else if (t < 3711.12) {
    for (let [i, q] of list.entries()) {
      if (i < 10) move(beg[i], q, left)
      else if (i >= 15) move(beg[i - 5], q, left, 0, 1 - gone)
      else {
        const start = [3691.38, 3693.29, 3695.72, 3696.44, 3697.12][i - 10]
        item(q, t, start, start + (i === 10 || i === 11 ? 1.89 : 0.96), i >= 12 ? 1 - gone : 1)
      }
    }
    const crossed = bounds(list, 12, 16)
    const a = 1 - gone
    loop(t, crossed.x + 11, y, crossed.w / 2 + 17, 80, 3702.28, 3704.74, R, a)
    trace(
      [crossed.x - crossed.w * 0.49, y - 51],
      [crossed.x + crossed.w * 0.49, y + 51],
      E(t, 3708.35, 3709.56),
      R,
      5,
      a
    )
    trace(
      [crossed.x - crossed.w * 0.36, y + 62],
      [crossed.x + crossed.w * 0.4, y - 55],
      E(t, 3709.39, 3710.41),
      R,
      5,
      a
    )
  } else {
    for (let [i, q] of tail.entries()) {
      const m = move(list[i], q, fit)
      if ([2, 5, 10].includes(i)) under(m, t, 3711.83 + 0.14 * i, 3717.71, P)
      if ([3, 6, 11].includes(i)) under(m, t, 3718.23 + 0.13 * i, 3723.91, G)
    }
    eq('sumToT pi eq one', 960, 174, 70, t, 3713.71, 3717.84, keep)
  }
  if (!cut) return
  const xs = [295, 635, 967, 1298, 1630]
  const ks = ['v1', 'v2', 'vt', 'dots', 'vT']
  const centers = [3, 6, 8, 8, 11]
  const incr = E(t, 3650.17, 3653.51)
  const g = E(t, 3644.71, 3647.22)
  const z = E(t, 3668.46, 3672.51)
  const alpha = 1 - E(t, 3678.41, 3681.28)
  scope(alpha, () => {
    under(beg[0], t, 3628.31, 3635.81, B)
    for (let [i, x] of xs.entries()) {
      const y0 = 593
      const z0 = E(t, 3627.41 + 0.64 * i, 3629.75 + 0.73 * i)
      put(ks[i], x, y0, 79, t, 3625.24 + 0.51 * i, 3627.93 + 0.57 * i)
      const xx = beg[0].x
      if (i !== 3) {
        const bad = i === 4
        const col = bad && g ? R : G
        const k = E(t, 3668.57, 3671.73)
        ray(
          [x, y0 - 74],
          [xx + (i - 1) * 29, 307],
          z0,
          col,
          bad ? 5.8 : 3.9,
          15,
          bad ? 1 - k : 1 - 0.74 * g + 0.65 * k
        )
        if (bad) {
          loop(t, x, y0, 83, 57, 3647.11, 3649.14, R, 1 - k)
          under(beg[11], t, 3646.27, 3654.47, G)
          const q = eq('hiT product wV', x, 782, 72, t, 3651.37, 3655.42)
          ray([x, 722], [x, y0 + 74], incr, L, 4.8, 15)
          under(q[0], t, 3659.37, 3663.41, L)
        }
      }
    }
  })
}
function transition(t) {
  const p = E(t, 3749.44, 3755.14)
  const v = E(t, 3763.66, 3766.58)
  const y = 137
  const f = formula(t, 960, y, 83, v)
  const a = 1 - E(t, 3766.72, 3771.21)
  const first = E(t, 3743.17, 3749.55)
  if (a) {
    const q = eq('qi kjtr slashc', 960, 538, 72, t, 3744.51, 3747.51, a)
    I.square(t, 960, 538, 571, 361, 3743.19, 3745.74, a)
    put('V', 1360, 538, 77, t, 3747.23, 3748.49, a)
    ray([f[5].x, 221], [1034, 329], first, C, 4, 13, a)
    const b = 1 - E(v, 0.01, 0.37)
    const s = eq('plus mask', 1591, 321, 65, t, 3752.69, 3754.96, b)
    ray([1513, 295], [f[6].x + 48, 201], p, O, 4, 15, b)
  }
}
function triangle(t) {
  const s = E(t, 3825.37, 3831.91)
  const red = E(t, 3835.94, 3840.96)
  const y = 558
  const a = E(t, 3772.03, 3776.82)
  const width = 1532
  const xs = [389, 776, 1163, 1550]
  const ys = [340, 479, 618, 757]
  I.square(t, 960, y, 1632, 586, 3772.8, 3776.42)
  const ts = [
    [3776.05, 3779.15, 3805.19, 3781.74],
    [3811.66, 3815.62, 3818.76, 3824.33],
    [3825.63, 3826.37, 3827.14, 3827.94],
    [3828.12, 3828.63, 3829.05, 3829.47]
  ]
  const neg = [
    [0, 3796.4, 3807.42, 3827.86],
    [0, 0, 3822.05, 3827.99],
    [0, 0, 0, 3828.28],
    [0, 0, 0, 0]
  ]
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 4; i++) {
      const x = xs[i],
        Y0 = ys[j]
      const m = j < i
      const start = ts[j][i]
      const add = neg[j][i]
      const grow = E(t, add, add + 1.63)
      const a = 1 - (m ? red : 0)
      if (i < 3 && j < 3) {
        const seq = eq(
          'q' + (j + 1) + ' k' + (i + 1) + 'tr',
          x - 56 * grow * (m ? 1 : 0),
          Y0,
          54,
          t,
          start,
          start + (j >= 2 ? 1.67 : 2.47),
          a
        )
        if (j === 0 && i === 1) under(bounds(seq), t, 3783.68, 3799.71, R)
        if (j === 1 && i === 2) under(bounds(seq), t, 3820.57, 3824.08, R)
        if (i === j) under(bounds(seq), t, 3829.37 + j * 0.4, 3833.81, G)
      } else if (i === 3 && j === 0)
        put('dots', x, Y0, 58, t, start, start + 0.94, 1 - E(t, 3825.11, 3826.68))
      else if (!m) put(j === 3 && i === 3 ? 'dots' : 'vdots', x, Y0, 45, t, start, start + 1.2)
      if (m && grow > 0) {
        const shift = i < 3 ? 92 : 0
        put('ni', x + shift * (1 - red), Y0, 56, t, add, add + 1.57)
      }
    }
  const d = E(t, 3825.13, 3827.86)
  const boundary = [
    [578, 272],
    [578, 409],
    [964, 409],
    [964, 548],
    [1351, 548],
    [1351, 687],
    [1722, 687]
  ]
  for (let j = 0; j < 6; j++) {
    const r0 = E(d, j / 6, (j + 1) / 6)
    if (r0 > 0)
      dash(...boundary[j], ...lerp(boundary[j], boundary[j + 1], r0), O, 3.2, 1 - E(t, 3838.46, 3842.39))
  }
}
function normalize(t) {
  const p = E(t, 3846.03, 3849.07)
  const y = 218 + 125 * (1 - E(t, 3847.05, 3849.15))
  const soft = row(
    'soft left qt k1tr slashc comma dots comma qt kttr slashc comma dots comma qt kTtr slashc right',
    960,
    y,
    62
  )
  const rep = row(
    'soft left qt k1tr slashc comma dots comma qt kttr slashc comma ni comma dots comma ni right',
    960,
    y,
    62
  )
  const h = E(t, 3867.31, 3870.98)
  const a = E(t, 3864.74, 3866.91)
  const q = E(t, 3871.4, 3874.66)
  const r = E(t, 3883.38, 3889.16)
  const room = win(t, 3847.47, 3868.74, 0.69)
  soft.forEach((f, i) => (f.x += room * (i < 12 ? -19 : i > 16 ? 21 : 0)))
  for (let [i, f] of soft.entries()) {
    if (i < 12) move(f, rep[i], h)
    else if (i === 17) move(f, rep[17], h)
    else item(f, t, -1, 0, 1 - E(h, 0.04, 0.38))
  }
  for (let i = 12; i < 17; i++) item(rep[i], h, 0.33 + 0.07 * (i - 12), 0.7 + 0.072 * (i - 12))
  const right = bounds(soft, 12, 16)
  frame(right, t, 3848.16, 3868.03, O, 10)
  put('ni', right.x, 91, 62, t, 3850.13, 3853.17, 1 - h)
  under(bounds(soft, 8, 10), t, 3865.92, 3869.2, C)
  const prob = row('left p1 comma dots comma pt comma dots comma pT right', 960, 441, 65)
  const zero = row('left p1 comma dots comma pt comma zd comma dots comma zd right', 960, 441, 65)
  const cut = 1 - E(t, 3883.94, 3885.18)
  const skip = win(t, 3879.88, 3885.51, 0.75)
  prob.forEach((f, i) => (f.x += skip * (i < 7 ? -21 : i > 9 ? 20 : 0)))
  for (let [i, f] of prob.entries()) {
    if (i < 7) move(f, zero[i], r, 0, q)
    else if (i < 10) item(f, t, -1, 0, cut * q)
    else move(f, zero[12], r, 0, q)
  }
  for (let i = 7; i < 12; i++) item(zero[i], r, 0.2 + 0.06 * (i - 7), 0.73 + 0.06 * (i - 7))
  frame(bounds(prob, 7, 9), t, 3880.64, 3884.76, O, 10)
  under(bounds(zero, 1, 5), t, 3890.4, 3893.34, P)
  eq('eni eq zd', 960, 692, 77, t, 3875.03, 3879.67, 1 - E(t, 3881.17, 3883.02))
  const a1 = E(t, 3882.84, 3886.29)
  const z = row(fullTerms, 960, 693, 64)
  const short = row(mainTerms, 960, 693, 70)
  const v = E(t, 3899.64, 3902.86)
  for (let [i, f] of z.entries()) {
    if (i < 12) move(f, short[i], E(t, 3900.82, 3902.86), 0, a1)
    else item(f, t, -1, 0, a1 * (1 - E(v, 0, 0.36)))
  }
  const d = bounds(z, 12, 16)
  loop(t, d.x + 9, d.y, d.w / 2 + 11, 63, 3893.71, 3895.42, R, 1 - E(v, 0, 0.36))
  trace([d.x - d.w / 2, 650], [d.x + d.w / 2, 733], E(t, 3896.14, 3898.41), R, 4.8, 1 - E(v, 0, 0.36))
}
function answer(t) {
  const z = E(t, 3936.11, 3941.44)
  const p = E(t, 3959.91, 3966.81)
  const a = E(t, 3908.03, 3913.24)
  const r = E(t, 3914.83, 3918.4)
  const ti = E(t, 3922.61, 3928.59)
  const x0 = 298,
    y = 632,
    dx = 259
  const keys = ['xs', 'x2', 'x3', 'dots', 'xt', 'xT']
  const X = j => x0 + dx * j
  if (z < 1) {
    scope(1 - E(z, 0, 0.53), () => {
      for (let i = 0; i < keys.length; i++) {
        const f = E(t, 3908.38 + i * 0.41, 3910.34 + i * 0.42)
        put(keys[i], X(i), y, 74, t, 3908.38 + i * 0.41, 3910.34 + i * 0.42, i === 5 ? 1 - 0.71 * r : 1)
        if (i === 3) continue
        const p = E(t, 3911.39 + 0.44 * i, 3914.23 + 0.44 * i)
        if (i !== 5) ray([X(i), y - 72], [X(4) + (i - 2) * 29, 338], p, C, 4, 14)
        else dash(X(i), y - 72, X(4) + 83, 338, R, 4, p * (1 - r))
      }
      put('hot', X(4), 248, 80, t, 3911.13, 3913.84)
      const u = E(t, 3917.41, 3919.96)
      trace([X(4) + 127, 268], [X(4) + 127, 745], u, O, 4.7)
      frame({ x: X(5), y, w: 125, h: 97 }, t, 3916.04, 3920.32, R)
      under({ x: X(5), y, w: 109, h: 88 }, t, 3925.46, 3928.49, R)
      under({ x: X(2), y, w: X(4) - X(0) + 112, h: 88 }, t, 3930.23, 3935.47, C)
    })
  }
  if (z > 0) {
    const lift = E(t, 3938.52, 3941.44)
    formula(t, 960, 811 - 404 * lift - 276 * p, 78 + 10 * lift - 13 * p, 1, E(t, 3936.11, 3938.67))
  }
}
function draw(t) {
  if (t < 3565.74) organize(t)
  else if (t < 3625.64) scope(1 - E(t, 3621.4, 3625.6), () => everyEntry(t))
  if (t > 3622.39 && t < 3743.51)
    scope(E(t, 3622.41, 3626) * (1 - E(t, 3739.22, 3743.46)), () => dependencies(t))
  if (t > 3738.1 && t < 3848.6)
    scope(E(t, 3738.12, 3743.18) * (1 - E(t, 3846.78, 3848.17)), () => transition(t))
  // Clear the masked entries before reusing the first row's baseline.
  // The full attention equation stays above the emerging single row.
  if (t > 3772.02 && t < 3845.81) scope(1 - E(t, 3844.19, 3845.81), () => triangle(t))
  if (t > 3845.81 && t < 3913.13)
    scope(E(t, 3845.81, 3847.48) * (1 - E(t, 3908.23, 3911.36)), () => normalize(t))
  if (t > 3908.22) answer(t)
}
module.exports = { init, draw }
