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
  bezier,
  transit,
  sequence,
  follow,
  box,
  loop,
  curve,
  tip,
  model,
  fan,
  data,
  pre,
  task,
  feat,
  dot,
  objective,
  preopt,
  trained,
  probe,
  head
} = require('./readout.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math

async function init() {
  await load({
    upd: [T`\leftarrow`, W],
    mint2: [T`\min_\theta`, O, 0.195],
    change: [T`\phi_\theta`, O, 0.095],
    rnd: [T`\text{random vector}`, M],
    real: [T`\mathbb R^m`, W],
    w0: [T`w_0`, P, 0.06],
    lo: ['L', W],
    minw2: [T`\min_w`, P, 0.17],
    minwt: [T`\min_{w,\theta}`, O, 0.197],
    linear: [T`\text{Linear probe}`, P],
    ft: [T`\text{Fine-tuning}`, O],
    lpft: [T`\text{LP-FT}`, O],
    Ltrain: [T`L_{\rm train}`, W, 0.07],
    Ltest: [T`L_{\rm test}`, L, 0.07],
    approx: [T`\approx`, W]
  })
}
const full = 'mint2 ' + objective.replace('phih', 'change'),
  fixed = 'minw2 lo left w sep hat right'
const ft = 'minwt lo left w sep theta right'
const relation = 'theta upd hat',
  wr = 'w upd rnd'
const change = (q, d, from, to, a, b) => q.forEach((p, i) => move(p, d[i + 1], from))
function modify(t) {
  const split = E(t, 3292.03, 3297.14),
    v = E(t, 3318.81, 3321.18),
    z = E(t, 3325.36, 3327.61)
  const up = E(t, 3329.23, 3332.06)
  const title = 1 - E(t, 3310.21, 3315.35)
  const s = E(t, 3379.26, 3384.91)
  const x = 960
  const h = 213 - 96 * split,
    g = 99 - 19 * split
  const dots = row(dot, x, h, g)
  const tt = row(dot.replace('phih', 'change'), x, h, g)
  const q = row(objective, x, 570 - 215 * s, 78 - 10 * s)
  const d = row(full, x, 570 - 215 * s, 78 - 10 * s)
  const mid = row('mint2 ' + objective, x, 570 - 215 * s, 78 - 10 * s)
  scope(1 - E(t, 3377.07, 3380.1), () => {
    transit(dots, tt, z, [
      [0, 0],
      [2, 2],
      [3, 3],
      [4, 4]
    ])
    under(dots[0], t, 3304.05, 3306.88, P)
    under(dots[1], t, 3306.45, 3310.53, G)
  })
  put('linear', 591, 331, 61, t, 3298.97, 3301.13, title)
  put('ft', 1333, 331, 61, t, 3293.04, 3297.45, title)
  per(t, 3301.28, 3310.69, () => follow(t, [835, 331], [1090, 331], 3301.28, 3303.89, W))
  for (let [i, p] of q.entries()) {
    if (!z) move(p, mid[i + 1], v)
    else if (i === 7) {
      item(mid[8], 1, -1, 0, 1 - E(z, 0, 0.31))
      item(d[8], t, 3326.73, 3327.67)
    } else move(mid[i + 1], d[i + 1], z)
  }
  if (!z) item(mid[0], t, 3319.84, 3323.36)
  else move(mid[0], d[0], z)
  under(d[0], t, 3323.34, 3325.27, O)
  under(d[8], t, 3327.73, 3330.81, O)
  const tx = 960 - 397 * E(t, 3341.58, 3345.23)
  const th = eq(relation, tx, 313, 74, t, 3332.04, 3335.06, 1 - E(t, 3374.94, 3378.92))
  const head0 = eq(wr, 1330, 313, 68, t, 3344.05, 3352.11, 1 - E(t, 3374.94, 3378.92))
  under(th[2], t, 3335.64, 3339.78, Y)
  under(bounds(d, 0, 1), t, 3340.01, 3342.78, O)
  under(head0[2], t, 3353.85, 3356.76, P)
  under(bounds(d, 0, 1), t, 3358.35, 3362.27, O)
  under(bounds(d, 2, 12), t, 3365.51, 3376.35, C)
  under(d[7], t, 3384.43, 3387.78, P)
  under(d[8], t, 3385.74, 3388.57, O)
}
function alternatives(t) {
  const s = E(t, 3406.87, 3410.85)
  const y = 665 - 474 * s
  const x = 960 - 524 * E(t, 3394.15, 3397.57)
  const w = eq('w sep theta upd rnd', x, y, 65 - 20 * s, t, 3384.27, 3389.85)
  const a = eq(relation, 1484, y, 66 - 14 * s, t, 3396.09, 3399.66)
  under(a[2], t, 3399.68, 3402.46, Y)
  const q = row(full, 960, 355, 68)
  if (t >= 3384.91) {
    render(q, 1, -1, 0, 1 - E(t, 3405.04, 3407.33))
    under(q[8], t, 3396.14, 3399.73, O)
    under(bounds(q), t, 3403.24, 3405.82, C)
  }
}
// A one-dimensional section with several equal minima. No parameter or loss
// values are sampled or attributed to an actual trained model.
function minima(t) {
  const xs = [335, 752, 1169, 1586],
    base = 680
  const x = i => xs[i],
    Yf = x => base - 320 * sin(((x - 335) * PI) / 417) ** 2 * (0.87 + 0.12 * cos(0.009 * x))
  const u = E(t, 3411.54, 3419.83)
  if (!u) return
  c.beginPath()
  for (let j = 0; j <= 380; j++) {
    let p = 143 + ((1634 * j) / 380) * u
    c.lineTo(p, Yf(p))
  }
  stroke(C, 5.4)
  const z = E(t, 3443.15, 3447.12)
  line(120, base, 120 + 1670 * z, base, M, 3, z)
  const v = E(t, 3419.91, 3426.67),
    p = E(t, 3421.54, 3426.31),
    q = E(t, 3427.56, 3434.47)
  for (let [a, b, col, f, g] of [
    [142, 335, P, p, 3420.12],
    [1777, 1586, Y, q, 3427.29]
  ]) {
    if (t < g) continue
    disk(a, Yf(a), 7, col, E(t, g, g + 0.8))
    const u = mix(a, b, f)
    c.beginPath()
    for (let j = 0; j <= 90; j++) {
      let m = mix(a, u, j / 90)
      c.lineTo(m, Yf(m))
    }
    stroke(col, 7)
    disk(u, Yf(u), 15, col, E(t, g, g + 0.81))
  }
  for (let i = 0; i < 4; i++) {
    disk(xs[i], base, 9, M, E(t, 3448.46 + i * 0.57, 3450.54 + i * 0.57))
  }
  eq('Ltrain approx zero', 960, 808, 62, t, 3443.32, 3446.29)
  scope(1 - E(t, 3464.11, 3465.66), () => {
    if (t < 3465.66) note('Test performance', 960, 279, 55, L, t, 3439.12, 3442.97)
    if (t > 3457.32 && t < 3465.66) {
      const z = E(t, 3457.41, 3460.65)
      // Pairwise ordering of the two specified solutions on the test set.
      const l = 658,
        r = 1262
      line(l, 280, l - 107 * z, 280, P, 4, z)
      line(r, 280, r + 107 * z, 280, Y, 4, z)
      note('Better', 1514, 280, 49, Y, t, 3458.07, 3460.86)
      note('Worse', 414, 280, 49, P, t, 3457.47, 3459.83)
      under({ x: 1484, y: 191, w: 195, h: 48 }, t, 3461.11, 3465.53, Y)
    }
  })
}

function repr(t) {
  const v = E(t, 3498.83, 3503.12),
    s = E(t, 3513.41, 3517.71),
    r = E(t, 3520.03, 3523.81)
  const a = row(preopt, 960, 158 + 287 * E(t, 3469.06, 3472.16) - 247 * E(t, 3474.71, 3480.22), 73)
  const m = E(t, 3465.14, 3469.37)
  render(a, t, 3466.11, 3473.93)
  under(a[10], t, 3475.9, 3488.59, Y)
  const px = 935,
    Y0 = 571
  const size = 1.06
  const show = E(t, 3485.26, 3488.9)
  model(px, Y0, size, show)
  const q = E(t, 3480.69, 3484.33)
  if (q) {
    const u = E(t, 3480.69, 3488.66)
    move(a[10], { x: 935, y: 345, s: 67 }, u, 93, E(u, 0.21, 0.46) * (1 - E(t, 3513.13, 3515.88) + r))
  }
  const v1 = E(t, 3490.32, 3492.95)
  put('x', 390, 571, 79, t, 3490.32, 3492.95)
  follow(t, [479, 571], [757, 571], 3492.13, 3495.1, C)
  follow(t, [1113, 571], [1320, 571], 3494.38, 3497.52, G)
  eq('phih left x right', 1495, 571, 69, t, 3495.53, 3498.37)
  under({ x: 1495, y: 574, w: 227, h: 85 }, t, 3500.64, 3506.39, G)
  note('Architecture', 935, 811, 53, Y, t, 3507.19, 3511.73)
  if (t >= 3514 && t < 3523) {
    under({ x: 935, y: 811, w: 330, h: 47 }, t, 3514.03, 3518.79, Y)
    under(a[7], t, 3519.94, 3522.61, Y)
  }
  under({ x: 1495, y: 574, w: 227, h: 85 }, t, 3524.91, 3528.77, G)
}
function linearly(t) {
  const v = E(t, 3554.27, 3558.3)
  const x = 960,
    y = 515
  const s = E(t, 3580.74, 3583.86)
  const a = row(dot, x, 279 - 44 * s, 108 - 12 * s)
  const b = row('x to phih left x right to', 872, y, 84)
  const m = E(t, 3533.2, 3538.45)
  render(a, t, 3532.69, 3536.94)
  under(bounds(a, 1, 4), t, 3537.76, 3539.56, G)
  under(a[0], t, 3539.96, 3543.59, P)
  const l = row(preopt, 960, 711, 68)
  render(l, t, 3546.76, 3556.66, 1 - s)
  under(l[3], t, 3562.17, 3566.92, Y)
  under(a[0], t, 3569.11, 3573.53, P)
  note('Linear', 960, 460, 57, P, t, 3573.7, 3576.18, 1 - s)
}
function comparison(t) {
  const p = E(t, 3593.93, 3596.94)
  const a = eq(dot, 960, 235, 96)
  let b = eq(objective, 960, 554, 75, t, 3583.97, 3590.98)
  if (t >= 3594.13) {
    under(b[0], t, 3596.41, 3599.74, P)
    under(a[1], t, 3598.17, 3600.88, G)
  }
}
function joint(t) {
  const u = E(t, 3600.88, 3603.24),
    v = E(t, 3606.33, 3609.66)
  const a = row(dot, 960, 235, 96),
    b = row(dot.replace('phih', 'change'), 960, 235, 96)
  const q = row(objective, 960, 554, 75),
    d = row(full, 960, 554, 75)
  scope(1 - v, () =>
    transit(a, b, u, [
      [0, 0],
      [2, 2],
      [3, 3],
      [4, 4]
    ])
  )
  for (const i of [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11]) move(q[i], d[i + 1], E(u, 0.19, 0.79))
  item(q[7], 1, -1, 0, 1 - E(u, 0, 0.2))
  item(d[0], t, 3602.17, 3603.24)
  item(d[8], t, 3602.51, 3603.24)
  under(bounds(d, 0, 1), t, 3603.12, 3605.76, O)
}
function plan(t) {
  const p = E(t, 3622.48, 3625.33),
    v = E(t, 3642.67, 3644.73)
  const q = row(full, 960, 554, 75)
  const u = 1 - E(t, 3632.97, 3635.98)
  scope(u, () => {
    render(q)
    under(bounds(q, 0, 1), t, 3616.68, 3620.43, O)
  })
  const pos = put('lpft', 960, 224, 91, t, 3609.5, 3613.14, 1 - p)
  under(pos, t, 3613.04, 3615.84, O)
  put('linear', 624, 208, 69, t, 3626.03, 3629.49, 1 - v)
  follow(t, [876, 208], [1060, 208], 3629.43, 3630.92, M, 0, 1 - v)
  put('ft', 1285, 208, 69, t, 3630.95, 3632.29, 1 - v)
  put('minw2', 631, 555, 92, t, 3635.33, 3638.26, 1 - E(t, 3642.67, 3644.83))
  const l = eq('lo left w sep theta right', 960, 555, 78, t, 3638.68, 3642.86, 1 - E(t, 3647.47, 3650.76))
  under(bounds(l), t, 3643.02, 3644.9, O)
}
function LPFT(t) {
  const top = 315,
    low = 629
  const a = sequence(fixed, 821, top, 88, t, [
    [3645.13, 3647.55],
    [3647.62, 3648.66],
    3648.61,
    3648.86,
    3649.09,
    [3649.67, 3651.61],
    3651.83
  ])
  note('LP', 318, top, 67, P, t, 3652.97, 3655.41)
  const ws = sequence('to w0 sep hat', 1459, top, 81, t, [3656.73, [3658.63, 3662.5], 3662.57, 3662.98])
  under(ws[3], t, 3664.05, 3665.69, Y)
  under(ws[1], t, 3665.36, 3668.58, P)
  note('FT', 318, low, 67, O, t, 3668.84, 3670.66)
  const b = sequence(ft, 821, low, 88, t, [
    [3671.13, 3673.33],
    3673.45,
    3673.94,
    3674.41,
    3674.68,
    3674.93,
    3675.37
  ])
  follow(t, [1493, 401], [1493, 540], 3676.17, 3679.31, M, 0)
  note('Initialize', 1493, 631, 59, W, t, 3679.03, 3681.89)
  under(bounds(ws, 1, 3), t, 3679.81, 3682.77, Y)
  under(a[5], t, 3711.23, 3714.08, Y)
  under(ws[1], t, 3715.78, 3718.71, P)
  under(b[0], t, 3719.06, 3721.55, O)
  under(b[5], t, 3722.57, 3727.3, Y)
}
function distortion(t) {
  const a = eq('w upd rnd', 960, 123, 69, t, 3692.01, 3699.54)
  const q = eq('theta upd hat', 960, 470, 69, t, 3700.58, 3704.3)
  const v = E(t, 3706.08, 3709.53)
  eq('wt phih left x right', 960, 781, 75, t, 3700.21, 3704.75)
  under(a[0], t, 3705.21, 3708.36, P)
  under({ x: 1008, y: 781, w: 241, h: 68 }, t, 3708.23, 3711.47, G)
}
function draw(t) {
  if (t < 3384.91) modify(t)
  if (t >= 3384.27 && t < 3468.58)
    scope(1 - E(t, 3466.39, 3468.58), () => {
      scope(1 - E(t, 3464.11, 3465.72), () => alternatives(t))
      minima(t)
    })
  if (t >= 3465.44 && t < 3533.74) scope(1 - E(t, 3530.42, 3532.84), () => repr(t))
  if (t >= 3530.99 && t < 3583.86) linearly(t)
  if (t >= 3583.86 && t < 3600.88) comparison(t)
  if (t >= 3600.88 && t < 3609.58) joint(t)
  if (t >= 3609.58 && t < 3654.03) plan(t)
  if (t >= 3645.13 && t < 3697.03) scope(1 - E(t, 3693.02, 3697.03), () => LPFT(t))
  if (t >= 3692.01 && t < 3712.95) scope(1 - E(t, 3710.22, 3712.95), () => distortion(t))
  if (t >= 3711.04) scope(E(t, 3711.04, 3713.07), () => LPFT(t))
}
module.exports = { init, draw }
