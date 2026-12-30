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
  head,
  block,
  cell,
  a,
  b,
  pair,
  rankrow,
  compact,
  lr,
  update
} = require('./lowrank.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math

const fixed = 'minw2 lo left w sep hat right',
  ft = 'minwt lo left w sep theta right'
async function init() {
  await load({})
}
function leaving(t) {
  const v = E(t, 3763.36, 3769.23),
    f = E(t, 3766.31, 3773.61),
    w = E(t, 3803.29, 3808.36)
  scope(1 - v, () => {
    c.translate(0, -159 * v)
    eq(fixed, 821, 315, 88)
    label('LP', 318, 315, 67, P)
    eq('to w0 sep hat', 1459, 315, 81)
    label('FT', 318, 629, 67, O)
    follow(t, [1493, 401], [1493, 540], 3676.17, 3679.31, M, 0)
    label('Initialize', 1493, 631, 59, W)
  })
  const x = 821 + 139 * f - 399 * w,
    y = 629 - 70 * f - 225 * w - 125 * win(t, 3768.11, 3781.13, 3.03)
  const h = eq(ft, x, y, 88 + 10 * f - 22 * w)
  under(bounds(h, 1, 6), t, 3793.3, 3798.63)
  under(h[5], t, 3805.45, 3809.68, Y)
  put('theta', x, y + 152, 100, t, 3808.29, 3810.07, 1 - E(t, 3813.74, 3815.29))
  scope(1 - E(w, 0, 0.69), () => {
    note('LoRA', 531, 312, 91, G, t, 3779.07, 3781.38)
    note('Low-rank adaptation', 1152, 312, 76, W, t, 3781.84, 3788.06)
  })
  const nt = eq('nt tiny n', x, 574, 84, t, 3814.74, 3819.37)
  under(nt[0], t, 3834.71, 3838.68, G)
  under(bounds(h, 0, 0), t, 3841.21, 3845.73, O)
  note('Overfitting?', x, 748, 62, O, t, 3846.58, 3849.17, 1 - E(t, 3853.3, 3855.68))
}
function full(t) {
  const p = E(t, 3807.4, 3812.77)
  const amount =
    E(t, 3819.75, 3825.66) * 0.38 + win(t, 3831.59, 3838.67, 2.39) + win(t, 3841.33, 3858.16, 3.43)
  const hold = win(t, 3861.86, 3868, 1.21)
  const limited = E(t, 3875.84, 3880.27)
  const earlier = E(t, 3882.74, 3886.28)
  const whole = win(t, 3887.23, 3893.14, 2.13)
  const z = E(t, 3892.24, 3897.93)
  const d = 514 + 35 * earlier - 181 * z,
    x = 1364 - 404 * earlier - 442 * z,
    y = 452 + 44 * earlier - 57 * z
  const n = 16
  block(x, y, d, d, Y, p, {
    weight: (i, j) => {
      const m = cell(i, j)
      const diff = (a(i, 0) * b(0, j) + a(i, 1) * b(1, j) + a(i, 2) * b(2, j)) / 2
      return m + (amount * (1 - limited) + whole) * cell(i, j, 3.5) + diff * limited * (1 - earlier)
    },
    emphasis: (i, j) => hold * (cell(i, j, 4.7 + floor(E(t, 3863.78, 3866.63) * 2)) > 0.57 ? 1 : 0),
    brackets: E(t, 3897.62, 3901.75)
  })
  const z1 = E(t, 3871.44, 3876.4),
    u = win(t, 3872.96, 3884.18, 2.55)
  if (u)
    scope(u, () => {
      note('Low-rank update', 517, 669, 62, G, t, 3873.87, 3876.66)
      block(516, 381, 349, 349, G, z1, {
        weight: (i, j) => (a(i, 0) * b(0, j) + a(i, 1) * b(1, j) + a(i, 2) * b(2, j)) / 2
      })
      follow(t, [755, 381], [1051, 381], 3878.26, 3880.33, G, 0)
    })
}
function dimensions(t) {
  const q = E(t, 3891.11, 3894.06)
  const w = row('WW plus AA BB', 960, 94, 89)
  put('WW', mix(960, w[0].x, q), 94, 89, t, 3885.13, 3887.46)
  render(w.slice(1), t, 3893.69, 3897.74)
  scope(1 - E(t, 3946.84, 3949.57), () => {
    put('plus', 842, 439, 94, t, 3901.87, 3902.62)
    pair(1052, 439, 368, 72, E(t, 3902.67, 3904.75), E(t, 3904.89, 3906.78))
    put('rr', 1052, 180, 57, t, 3907.35, 3909.88)
    under(w[2], t, 3911.77, 3913.84, C)
    under(w[3], t, 3912.05, 3913.84, L)
    put('dd', 260, 439, 57, t, 3917.36, 3918.51)
    put('dd', 518, 180, 57, t, 3918.37, 3919.26)
    const u = win(t, 3924.72, 3933.17, 1.4)
    const d = put('dd2', 518, 742, 80, t, 3919.48, 3921.1)
    const r = put('drr', 1252, 742, 80, t, 3922.32, 3924.74)
    if (u) {
      eq('dd eq nD', 518, 836, 51, t, 3926.24, 3927.94, u)
      eq('rr eq nR', 1252, 836, 51, t, 3927.87, 3929.16, u)
    }
    under(r, t, 3929.02, 3932.9, G)
    under(d, t, 3929.63, 3932.9, Y)
    under(bounds(w, 2, 3), t, 3935.2, 3941.57, G)
    under(r, t, 3944.24, 3947.59, G)
  })
}
function objectives(t) {
  // On the board the initial minimizations are naked "min". Only afterwards
  // are the subscripts W, A,B and 0 added.
  const upper = row('minWW ell left WW right', 960, 370, 90),
    lower = row(lr, 960, 594, 90)
  const kk = E(t, 4003.87, 4006.59)
  scope(1 - E(t, 4002.91, 4004.12), () => {
    put('minbase', upper[0].x, 370, 90, t, 3949.7, 3950.97)
    put('WW', upper[0].x, 439, 60, t, 3967.27, 3968.72)
    render(upper.slice(1), t, 3950.92, 3953.67)
    put('minbase', lower[0].x, 594, 90, t, 3956.97, 3958.29)
    eq('AA sep BB', lower[0].x, 660, 60, t, 3964.15, 3965.81)
    render(lower.slice(1, 3), t, 3958.23, 3959.69)
    item(lower[7], t, 3961.75, 3962.33)
  })
  const dest = row('WW plus AA BB', 960, 94, 89)
  const V = 1 - E(t, 4003.13, 4003.92)
  put('zero', lower[3].x + 46, 617, 59, t, 3962.58, 3963.82, V)
  ;[3, 4, 5, 6].forEach((k, j) => {
    const p = lower[k],
      q = dest[j]
    put(
      q.k,
      mix(p.x - (j === 0 ? 12 : 0), q.x, kk),
      mix(594, 94, kk),
      90 - kk,
      t,
      3959.53 + 0.49 * j,
      3960.29 + 0.49 * j
    )
  })
  scope(1 - E(t, 4002.91, 4004.12), () => {
    line(440, 484, 440 + 1040 * E(t, 3969.8, 3971.71), 484, M, 3)
    const r = eq('WW upd WW0', 960, 181, 80, t, 3972.08, 3976.37)
    under({ x: upper[0].x, y: 439, w: 60, h: 40 }, t, 3977.09, 3979.59, Y)
    under(lower[3], t, 3980.33, 3983.58, Y)
    follow(t, [333, 592], [483, 592], 3980.61, 3982.42, G, 0, 1 - E(t, 3985.91, 3987.39))
    under({ x: lower[0].x, y: 660, w: 128, h: 44 }, t, 3983.27, 3985.61, G)
    const aa = eq('AA eq zero', 713, 785, 62, t, 3985.57, 3987.44)
    const bb = eq('BB upd rnd', 1144, 785, 62, t, 3987.02, 3989.47)
    under(r[2], t, 3989.68, 3994.81, Y)
    under(lower[3], t, 3990.4, 3994.81, Y)
    under(aa[0], t, 3990.43, 3992.46, C)
    under(bounds(lower, 5, 6), t, 3995.21, 3998.74, G)
  })
}
function question(t) {
  const w = row('WW plus AA BB', 960, 94, 89)
  block(518, 439, 368, 368, Y)
  put('plus', 842, 439, 94)
  pair(1052, 439, 368, 72)
  put('rr', 1052, 180, 57)
  put('dd', 518, 180, 57)
  put('dd', 260, 439, 57)
  const u = 1 - E(t, 4019.89, 4021.31)
  eq('dd times dd', 518, 742, 68, t, 4007.73, 4010.39, u)
  const l = eq('left dd times rr right left rr times dd right', 1242, 742, 62, t, 4012.08, 4017.58, u)
  under(l[3], t, 4017.31, 4020.31, G)
  under(l[6], t, 4017.31, 4020.31, G)
  const m = 1 - E(t, 4031.73, 4034.85)
  const d = put('dd2', 518, 742, 80, t, 4021.3, 4023.6, m)
  const r = put('drr', 1252, 742, 80, t, 4025.13, 4027.76, m)
  under(d, t, 4023.55, 4025.55, Y)
  under(r, t, 4027.58, 4031.59, G)
  under(bounds(w, 2, 3), t, 4034.23, 4038.42, G)
  under(w[2], t, 4042.55, 4045.95, C)
  under(w[3], t, 4042.93, 4045.95, L)
  rankrow(t)
}
function draw(t) {
  if (t < 3874.3) scope(1 - E(t, 3868.37, 3873.43), () => leaving(t))
  if (t >= 3807.4 && t < 3959.39)
    scope(1 - E(t, 3955.91, 3959.39), () => {
      scope(1 - E(t, 3946.84, 3949.57), () => full(t))
      if (t >= 3885.13) dimensions(t)
    })
  if (t >= 3949.69) objectives(t)
  if (t >= 4006.54) scope(E(t, 4006.54, 4008.99), () => question(t))
}
module.exports = { init, draw }
