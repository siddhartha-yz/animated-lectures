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
  cols,
  keys,
  links,
  grid,
  strip,
  mat,
  delims,
  duo,
  quad,
  hues,
  expert,
  vector,
  net,
  pool,
  align,
  amount,
  writeText,
  annotation,
  network
} = require('./prompt.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math

const j = require('./j.cjs')
async function init() {
  await j.init()
  await load({
    th1: [T`\theta_1`, P, 0.079],
    th2: [T`\theta_2`, B, 0.079],
    thinit: [T`\theta`, Y],
    descK: [T`x_{\rm task}`, C, 0.071],
    yout: ['y', G]
  })
}
function clip(x, y, w, h, shift, f) {
  c.save()
  c.translate(0, shift)
  c.beginPath()
  c.rect(x, y, w, h)
  c.clip()
  f()
  c.restore()
}
function remove(t) {
  const q = E(t, 3574.33, 3577.48)
  const main = () => j.messages(3566.81)
  clip(0, 0, 1920, 167, 161 * q, main)
  clip(0, 174, 1920 * (1 - E(t, 3573.66, 3576.38)), 515, 0, main)
  clip(0, 687, 1920, 200, -272 * q, main)
  const p = win(t, 3583.66, 3590.69, 1.31)
  if (p) {
    line(1043, 309, 1043 + 167 * p, 309, G, 4, p)
    line(1324, 309, 1324 + 195 * p, 309, Y, 4, p)
  }
}
function abstract(t) {
  const e = E(t, 3594.36, 3599.39)
  const u = E(t, 3607.32, 3612.81),
    w = E(t, 3614.68, 3618.29)
  const x = 595
  const y = 420 - 115 * u
  const s = E(t, 3604.58, 3608.52)
  const a = E(t, 3619.29, 3621.74)
  const lift = E(t, 3624.07, 3628.1)
  note('Zero-shot', 960, 481 - 193 * s, 77, C, t, 3605.61, 3608.72, 1 - lift)
  const z = E(t, 3608.13, 3613.71)
  const yy = 495 - 182 * lift
  note('Task description', x, yy, 66, C, t, 3608.72, 3614.11)
  const v = E(t, 3614.68, 3617.79)
  const input = E(t, 3623.68, 3626.16)
  if (v) line(984, yy + 38, 984 + 664 * v, yy + 38, G, 4, v)
  note('Answer', 1336, yy - 14, 62, G, t, 3619.35, 3621.87)
  if (input) {
    note('Format', x, yy + 190, 61, L, t, 3624.36, 3626.88)
    note('JSON', 1336, yy + 190, 62, L, t, 3627.01, 3628.73)
    writeText('Return JSON.', 386, 682, 58, W, t, 3630.13, 3632.07)
    put('open', 1112, 686, 84, t, 3633.18, 3634.14)
    put('dots', 1324, 686, 72, t, 3633.67, 3634.75)
    put('close', 1537, 686, 84, t, 3634.11, 3635.19)
  }
}
function comparison(t) {
  const p = E(t, 3646.37, 3651.98)
  const x = 960
  const y = 417
  const A = E(t, 3659.43, 3665.79)
  const B = E(t, 3672.41, 3676.97)
  const d = E(t, 3677.55, 3681.66)
  network(t, x, y, 1.03, 1, 3636.4, 3641.74)
  const draw = (i, v) => {
    const y1 = y - 162 * i * p
    const r = !i ? 1 : i === 1 ? p : 1
    const x1 = x - 621
    if (i === 1) {
      vector(x1, y1, 293, 36, L, E(t, 3651.48, 3652.93))
      for (let k = 0; k < 2; k++) {
        vector(x1 - 42, y1 + 53 + k * 43, 190, 24, C, E(t, 3652.63 + k * 0.5, 3653.72 + k * 0.54), 6)
        box(x1 + 86, y1 + 41 + k * 43, 46, 24, G, E(t, 3652.95 + k * 0.56, 3654.04 + k * 0.48))
      }
      note('Few-shot', x1, y1 - 77, 53, L, t, 3652.42, 3654.34)
    } else {
      vector(x1, y1, 293, 36, C, E(t, 3640.52, 3643.3))
      note('Zero-shot', x1, y1 - 77, 53, C, t, 3643.92, 3646.27)
    }
    follow(
      t,
      [x1 + 172, y1],
      [x - 258, y - 89 * i * p],
      i === 1 ? 3653.69 : 3642.49,
      i === 1 ? 3655.34 : 3644.21,
      i === 1 ? L : C
    )
  }
  draw(-1)
  if (p) draw(1)
  note('GPT-3', 960, 75, 63, Y, t, 3656.29, 3658.13)
  follow(t, [x + 267, y], [x + 513, y], 3644.21, 3646.73, G)
  vector(1595, y, 188, 46, G, E(t, 3645.87, 3648.15), 5)
  const r = win(t, 3663.51, 3675.67, 1.21)
  if (r) loop(t, x, 756, 59, 57, 3664.23, 3665.79, Y, r)
  note('fixed', 1170, 756, 54, Y, t, 3665.96, 3667.8)
  const v = win(t, 3677.34, 3683.92, 1.33)
  if (v) scope(v, () => annotation(118, 139, -21, 504, C, 1))
}
function company(t) {
  const a = E(t, 3722.05, 3727.63),
    w = E(t, 3741.62, 3745.78)
  const fade = 1 - E(t, 3741.35, 3743.94)
  const x = 960
  for (let j = 0; j < 2; j++) {
    if (j && a <= 0) continue
    const opp = j ? 1 : -1
    const y = 431 + opp * 185 * a
    const shift = 3727.09 - 3697.61
    const d = E(t, j ? 3727.09 : 3697.61, j ? 3729.62 : 3701.81)
    const mark = E(t, j ? 3728.76 : 3701.76, j ? 3730.24 : 3703.46)
    const train = E(t, j ? 3730.19 : 3704.96, j ? 3731.61 : 3707.53)
    const fine = E(t, j ? 3731.41 : 3712.76, j ? 3733.21 : 3717.9)
    const mixY = E(t, 3743.86, 3747.51)
    const col = j ? B : P
    const start = j ? 3725.44 : 3695.19
    note(j ? 'Company 2' : 'Insurance company', 424, y - 134, 51, col, t, start, j ? 3726.86 : start + 2.57)
    if (d && fade)
      scope(fade, () => {
        for (let i = 0; i < 4; i++) {
          const v = y - 51 + 46 * i
          vector(368, v, 236, 28, C, E(d, 0.132 * i, 0.57 + 0.132 * i), 8)
          if (mark) box(516, v - 14, 53, 28, G, E(mark, 0.17 * i, 0.41 + 0.17 * i))
        }
      })
    note('Train', 653, y - 22, 47, M, t, j ? 3729.38 : 3703.8, j ? 3730.44 : 3705.24, fade)
    note(j ? 'Test' : 'Dev', 653, y + 104, 47, M, t, j ? 3729.84 : 3702.6, j ? 3730.84 : 3703.86, fade)
    if (fade)
      scope(fade, () => {
        bezier(750, y, 963, y, train, col)
        if (t < 3741.35) model(1180, y, 0.82, train, col)
        const k = j ? 'th2' : 'th1'
        put('thinit', 1476, y, 72, 1, -2, -1, train * (1 - E(fine, 0, 0.27)))
        put(k, 1476, y, 72, fine, 0.25, 1)
        follow(t, [1343, y], [1407, y], j ? 3732.34 : 3715.22, j ? 3733.31 : 3716.83, col)
      })
    if (w) {
      const n = E(t, 3745.76 + j * 0.71, 3747.81 + j * 0.94)
      const Y1 = y - 11
      vector(453, Y1, 373, 43, col, n, 14)
      note('Prompt', 451, Y1 + 78, 55, col, t, 3746.18 + j * 0.71, 3748.15 + j * 0.8)
      follow(t, [706, y - 6], [1021, 437 + opp * 116], 3747.04 + j * 0.42, 3749.81 + j * 0.48, col)
      const k = win(t, 3756.34 + j * 0.29, 3762.08, 1.59)
      if (k) vector(448, Y1 + 131, 268, 24, C, k, 9)
    }
  }
  if (t >= 3741.35) {
    const merge = E(t, 3741.35, 3745.45)
    const large = E(t, 3745.45, 3748.59)
    const close = E(merge, 0.01, 0.53),
      ret = E(merge, 0.51, 1)
    if (close < 1) scope(1 - close, () => model(1180, 616, 0.82 - 0.12 * close, 1, B))
    model(mix(1180, 1309, merge), mix(246, 412, ret), 0.82 + 0.8648 * large, 1, ret > 0.55 ? Y : P)
    put('theta', 1309, 754, 75, t, 3745.52, 3747.5)
  }
}
function flow(t) {
  const r = E(t, 3768.75, 3774.56)
  const p = E(t, 3774.85, 3777.29)
  const x = i => 280 + 176 * i
  note('Workflow', 539, 201, 60, L, t, 3760.34, 3762.26, 1 - E(r, 0, 0.63))
  note('Onboarding', 539, 201, 60, L, t, 3772.18, 3774.89)
  for (let i = 0; i < 4; i++) {
    const v = E(t, 3761.77 + i * 0.83, 3763.81 + i * 0.78)
    const xx = mix(x(i), 522, r)
    const y = 447 + (i - 1.5) * 86 * E(r, 0.03, 0.68)
    const w = 84 + 288 * E(r, 0.62, 1)
    vector(xx, y, w, 42, i % 2 ? L : C, v, 4 + i)
    if (i !== 3)
      scope(1 - E(r, 0, 0.18), () =>
        follow(t, [x(i) + 57, 447], [x(i + 1) - 56, 447], 3763.41 + i * 0.68, 3764.8 + i * 0.74, L)
      )
  }
  network(t, 1310, 394, 0.96, 1, 3767.24, 3770.73)
  follow(t, [742, 442], [1046, 442], 3777.69, 3780.73, L)
  vector(1308, 814, 256, 32, G, E(t, 3781.18, 3783.95))
}
function scale(t) {
  const p = E(t, 3806.86, 3813.61),
    small = E(t, 3816.25, 3821.12)
  const move = E(t, 3829.65, 3832.09)
  const shift = E(t, 3794.35, 3798.91)
  const x1 = 535 + 426 * E(t, 3798.92, 3803.84) - 456 * small
  const x2 = 1429
  const y = 403
  const s = 0.88 + 0.56 * p
  if (move < 1)
    scope(1 - move, () => {
      model(x1, y, s, E(t, 3786.5, 3789.24))
      put('testq', x1, y - 237, 83, t, 3789.46, 3791.93, 1 - shift)
      note('Emergence', 959, 765, 63, M, t, 3797.61, 3800.26, 1 - small)
      const data = win(t, 3810.07, 3816.21, 1.34)
      for (let k = 0; k < 8; k++) vector(422, 243 + k * 49, 257, 28, C, data, 8)
    })
  if (small || t < 3799)
    scope(small + 1 - shift, () => model(x2, y, 0.69, t < 3799 ? E(t, 3790.13, 3792.73) : small))
  const v = win(t, 3820.85, 3830.89, 1.59)
  if (v) {
    follow(t, [766, y], [1236, y], 3821.26, 3823.45, Y, 0, v)
    note('Distillation', 1001, 323, 52, Y, t, 3821.45, 3823.96, v)
  }
  const datum = E(t, 3831.4, 3836.42)
  if (datum) {
    const k = win(t, 3842.24, 3848.32, 1.32)
    note('Web text', 516, 232, 58, M, t, 3842.32, 3845.88, E(k, 0.4, 1))
    const rows = ['Task description', 'Answer']
    for (let i = 0; i < 4; i++) {
      const a = E(t, 3832.44 + i * 0.67, 3835.06 + i * 0.72)
      vector(518, 322 + 81 * i, 504, 43, C, a, 16)
      vector(874, 322 + 81 * i, 147, 43, G, a * (1 - k), 5)
    }
    note(rows[0], 525, 217, 48, C, t, 3838.74, 3840.48, 1 - E(k, 0, 0.43))
    note(rows[1], 861, 217, 48, G, t, 3839.92, 3841.78, 1 - k)
    follow(t, [999, 438], [1232, 438], 3849.41, 3852.89, G)
  }
}
function draw(t) {
  const a = win(t, 3601.86, 3611.9, 3.32)
  const b = win(t, 3633.88, 3643.26, 3.47)
  const d = win(t, 3691.55, 3702.61, 3.54)
  const e = win(t, 3757.85, 3768.04, 3.58)
  const f = win(t, 3784.46, 3794.37, 3.92)
  if (t < 3609.28) scope(1 - E(t, 3607.18, 3609.28), () => align(a, -1, () => remove(t)))
  if (t >= 3605.59 && t < 3640.72) scope(1 - E(t, 3638.22, 3640.72), () => align(a + b, 1, () => abstract(t)))
  if (t >= 3636.4 && t < 3700.05)
    scope(1 - E(t, 3698.36, 3700.05), () => align(b + d, -1, () => comparison(t)))
  if (t >= 3695.18 && t < 3766.55) scope(1 - E(t, 3763.25, 3766.55), () => align(d + e, 1, () => company(t)))
  if (t >= 3760.34 && t < 3790.68) scope(1 - E(t, 3787.85, 3790.68), () => align(e + f, -1, () => flow(t)))
  if (t >= 3786.5) align(f, 1, () => scale(t))
}
module.exports = { init, draw, scale }
