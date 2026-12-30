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
const { rev } = require('./f.cjs')
const { feat } = require('./e.cjs')
const J = {
  ...feat,
  jmax: ['\\max', W, -0.04],
  jp: ['p_\\theta(x_0)', Y],
  jl: ['p_\\theta(x)', Y],
  jlog: ['\\log', W, 0.07],
  jz: ['z', P],
  jx: ['x', G],
  jprod: ['p_\\theta(x_{0:T})', Y],
  jint: ['\\int', W],
  jdx: ['\\mathrm dx_1\\cdots\\mathrm dx_T', W, 0.065],
  jqprod: ['q(x_{0:T})', C],
  jqp: ['q(x_{1:T}\\mid x_0)', C],
  jpp: ['p_\\theta(x_{1:T})', Y],
  jKL: ['\\mathrm{KL}', W],
  jsep: ['\\Vert', W],
  jQ: ['Q', C],
  jP: ['P_z', Y, 0.08],
  jcond: ['p(x\\mid z)', Y],
  je: ['\\mathbb E_{z\\sim Q}', C, 0.18],
  jcz: ['Q(z\\mid x)', C],
  jqz: ['Q(z)', C],
  jeq: ['\\mathbb E_q', C, 0.1],
  jpc: ['p_\\theta', Y, 0.09],
  jup: ['x_{1:T}', P, 0.07],
  jrel: ['\\longleftrightarrow', W],
  jarr: ['\\longrightarrow', W],
  jem: ['\\mathrm{EM}', G],
  jphi: ['\\phi', C],
  jdot: ['\\ldots', W, 0.135]
}
const base = 'jlog jl ge je lsq jlog jcond rsq sub jKL left jQ jsep jP right'
const first = 'jlog jp ge jeq lsq jlog jpc left x0 bar jup right rsq'
const second = 'sub jKL left jqp jsep jpp right'
const topMark = ['qc', null, null, 'qnear', 'qfin'],
  botMark = ['pc', null, null, 'anear', 'pfin']
const whole = [1, 1, 1, 1, 1]
async function init() {
  await load(J)
}
function agenda(t) {
  const { u, add, hl, txt, span } = view(t)
  const a = E(t, 3305.47, 3309.67),
    b = E(t, 3327.37, 3330.09),
    m = E(t, 3352.62, 3357.75)
  const w = eq(rev, 960, 376 - 225 * a, 77 - 7 * a, t, -1, 0, 1 - E(b, 0, 0.44))
  under(w[0], t, 3324.51, 3327.56, Y)
  const s = 0.87,
    x = 960,
    y = 421 + 93 * b
  const backward = whole.map((_, i) => E(t, 3309.83 + (4 - i) * 0.99, 3311.3 + (4 - i) * 0.99))
  const on = names.map((_, i) => E(t, 3308.15 + (5 - i) * 0.92, 3309.4 + (5 - i) * 0.92))
  chain(t, { x, y, s, backward, show: on, bottom: botMark, A: 1 - m })
  if (b > 0)
    scope(E(b, 0.47, 1) * (1 - E(m, 0, 0.43)), () => {
      const mid = E(t, 3336.79, 3339.68)
      put('jem', 960, 143, 79, t, 3330.13, 3331.59, 1 - E(t, 3331.48, 3332.08))
      put('elbo', 960 + 248 * mid, 143, 79, t, 3331.82, 3332.97)
      eq('jlog jp ge', 866, 143, 79, t, 3338.68, 3342.43)
      note('evidence lower bound', 960, 254, 44, C, t, 3332.51, 3334.29, 1 - u(1096, 1096.97))
      const off = 1 - u(1100.01, 1101.03)
      scope(E(t, 3339.55, 3341.42) * off, () => {
        const l = 960 + (pos[1] - 960) * s - 99,
          r = 960 + (pos[5] - 960) * s + 99
        brace((l + r) / 2, 366, r - l, -37, P)
        note('hidden variables', (l + r) / 2, 269, 49, P, t, 3339.87, 3341.59)
      })
      under({ x: 1204, y: 143, w: 236, h: 70 }, t, 3342.32, 3351.65, C)
    })
}
function target(t) {
  const b = E(t, 3398.37, 3402.5),
    r = E(t, 3445.36, 3449.33)
  const x = 960,
    y = 399 - 230 * E(t, 3370.75, 3376.61)
  const p = row('jmax jlog jp', x, y, 88 - 14 * r)
  p[0].x -= 20
  item(p[0], t, 3353.74, 3355.34)
  item(p[1], t, 3361.7, 3362.77)
  item(p[2], t, 3362.86, 3366.62)
  under(p[2], t, 3368.81, 3375.72, Y)
  under(p[2], t, 3391.2, 3397.52, Y)
  under(p[0], t, 3397.36, 3399.46, G)
  const bwd = whole.map((_, i) => E(t, 3376.58 + (4 - i) * 1.04, 3377.94 + (4 - i) * 1.04))
  const d = E(t, 3385.41, 3386.98)
  const h = E(t, 3379.81, 3383.41)
  chain(t, {
    s: 0.89 - 0.19 * h,
    y: 435 + 105 * h,
    A: E(t, 3374.58, 3377.49) * (1 - E(b, 0, 0.53)),
    backward: bwd,
    selection: 5 - 5 * E(t, 3380.4, 3387.72),
    bottom: botMark
  })
  if (t > 3380 && b < 1)
    scope(1 - E(b, 0, 0.46), () => {
      const q = row('jp eq jint jprod jdx', 960, 334, 65)
      const start = row('jprod', 960, 334, 69)
      render(q.slice(0, 3), t, 3387.08, 3389.02)
      render(q.slice(4), t, 3388.22, 3390.83)
      if (!d) render(start, t, 3382.33, 3385.38)
      else move(start[0], q[3], d)
      under(q[0], t, 3389.63, 3397.54, Y)
    })
}
function correspondence(t) {
  const { u, hl, add } = view(t)
  const r = E(t, 3445.21, 3449.72),
    s = 94 - 20 * r,
    y = 413 - 81 * r
  const p = row('x0 comma x1 comma jdot comma xT', 960, y, s),
    q = row('x0 comma jdot comma xT', 960, y, s)
  const e = E(t, 3410.95, 3412.24)
  if (t < 3411) render(q, t, 3403.19, 3406.66)
  else {
    move(q[0], p[0], e)
    move(q[1], p[1], e)
    render(q.slice(2), 1, -1, 0, 1 - e)
    render(p.slice(2), t, 3412.67, 3415.73)
  }
  const z = bounds(p, 2)
  const h = y + 197 - 25 * r
  brace(z.x, y + 68, z.w, 43, P, E(t, 3415.82, 3416.93))
  note('latent variable', z.x - 42, h, 49 - 5 * r, P, t, 3417.05, 3420.53)
  const label = put('jz', z.x + 143, h, 73 - 9 * r, t, 3420.62, 3421.71)
  bezier(p[0].x, y + 63, p[0].x - 91, h - 47, E(t, 3427.04, 3427.93), G)
  const x = put('jx', p[0].x - 91, h, 73 - 9 * r, t, 3427.91, 3428.94)
  under(label, t, 3429.32, 3433.49, P)
  under(x, t, 3431.11, 3433.49, G)
  under(label, t, 3550.05, 3554.53, P)
  under(z, t, 3550.93, 3554.53, P)
}
function recall(t) {
  const { u, hl, add } = view(t)
  const r = E(t, 3445.33, 3450.78),
    k = E(t, 3486.64, 3489.98),
    q = E(t, 3528.17, 3537.67)
  scope(1 - E(r, 0, 0.42), () => target(t))
  if (k < 1) scope(1 - E(k, 0, 0.29), () => correspondence(t))
  const y = 697 - 421 * E(k, 0.21, 1) - 132 * q
  if (q > 0) scope(E(q, 0.53, 1), () => correspondence(t))
  const p = row(base, 960, y, 68 + 8 * k - 10 * q, 1722)
  const clk = [
    [3452.51, 3453.88],
    [3453.94, 3458.78],
    [3458.95, 3459.88],
    [3462.64, 3466.08],
    [3466.17, 3467.33],
    [3469.17, 3470.21],
    [3470.31, 3476.69],
    [3476.73, 3477.33],
    [3477.54, 3478.12],
    [3478.17, 3479.2],
    [3479.22, 3479.74],
    [3479.81, 3480.73],
    [3480.77, 3481.73],
    [3481.79, 3484.22],
    [3485.4, 3486.3]
  ]
  p.forEach((v, i) => item(v, t, ...clk[i]))
  if (k > 0 && q < 1)
    scope(1 - E(q, 0, 0.61), () => {
      under(p[11], t, 3490.53, 3496.02, C)
      under(p[3], t, 3496.25, 3500.61, C)
      under(bounds(p, 5, 6), t, 3500.41, 3503.39, Y)
      under(p[13], t, 3504.28, 3511.61, Y)
      under(p[11], t, 3508.31, 3511.61, C)
      const r = bounds(p, 3, 7),
        s = bounds(p, 9, 14)
      note('posterior', 1327, 593, 48, C, t, 3491.37, 3493.6)
      note('prior', 1677, 593, 48, Y, t, 3504.88, 3507.83)
      bezier(1327, 531, p[11].x, y + 82, E(t, 3491.6, 3493.71), C, 0)
      bezier(1677, 531, p[13].x, y + 82, E(t, 3505.36, 3507.45), Y, 0)
      brace(r.x, y + 93, r.w, 48, Y, E(t, 3500.46, 3502.9))
      note('reconstruction', r.x, y + 222, 48, Y, t, 3500.69, 3503.39)
      under(bounds(p, 3), t, 3517.44, 3523.6, C)
    })
  under(p[11], t, 3527.67, 3538.66, C)
}
function mapping(t) {
  const { u, hl, add } = view(t)
  const l = E(t, 3578.17, 3580.93) - E(t, 3592.62, 3595.77)
  const r = E(t, 3600.57, 3605.15)
  const baseRow = eq(base, 960, 144, 66, t, -2, -1, 1, 1722)
  scope(1 - E(r, 0, 0.62), () => {
    correspondence(t)
    const p = row('jqz jrel jqp', 960, 724, 84)
    const q = row('jcz jrel jqp', 960, 724, 84)
    if (l === 0) {
      item(p[0], t, 3539.17, 3542.54)
      item(p[1], t, 3542.57, 3543.81)
      item(p[2], t, 3544.89, 3549.31)
    } else {
      move(p[1], q[1], E(l, 0, 0.64))
      move(p[2], q[2], E(l, 0, 0.64))
      item(p[0], 1, -1, 0, 1 - E(l, 0, 0.46))
      item(q[0], l, 0.53, 1)
    }
    under(baseRow[11], t, 3540.92, 3549.2, C)
    under(p[0], t, 3554.7, 3559.27, C)
    under({ ...p[2], x: p[2].x + p[2].w * 0.31, w: 92 }, t, 3559.1, 3562.99, G)
    under({ ...p[2], x: p[2].x - p[2].w * 0.145, w: p[2].w * 0.4 }, t, 3561.51, 3563.48, P)
    under(p[1], t, 3564.67, 3572.8, W)
    under(q[0], t, 3581.13, 3592.38, C)
  })
}
function specialization(t, y = 398, y2 = 635, size = 73, A = 1) {
  const f = row(first, 960, y, size, 1699),
    g = row(second, 1079, y2, size, 1499)
  const clock = [
    [3612.69, 3614.83],
    [3614.84, 3618.46],
    [3618.55, 3619.83],
    [3638.64, 3640.02],
    [3640.06, 3640.61],
    [3640.69, 3642.53],
    [3642.57, 3644.39],
    [3644.49, 3644.82],
    [3644.91, 3645.67],
    [3645.79, 3646.04],
    [3646.05, 3648.99],
    [3649.11, 3649.56],
    [3649.57, 3650.23]
  ]
  const kt = [
    [3650.38, 3651.27],
    [3651.42, 3652.86],
    [3652.92, 3653.87],
    [3661.59, 3666.66],
    [3666.71, 3667.73],
    [3678.08, 3684.76],
    [3684.81, 3685.37]
  ]
  f.forEach((z, i) => item(z, t, ...clock[i], A))
  g.forEach((z, i) => item(z, t, ...kt[i], A))
  return { f, g }
}
function apply(t) {
  const { u, hl, add } = view(t)
  const z = E(t, 3601.41, 3605.16)
  if (z < 1) mapping(t)
  const b = z === 1 ? eq(base, 960, 144, 66, t, -1, 0, 1, 1722) : row(base, 960, 144, 66, 1722)
  under(bounds(b), t, 3607.61, 3610.84, C)
  under(bounds(b, 0, 1), t, 3611.03, 3619.51, Y)
  const { f, g } = specialization(t)
  under(bounds(b), t, 3631.04, 3637.31, C)
  under(b[3], t, 3638.41, 3640.91, C)
  under(b[6], t, 3641.63, 3648.82, Y)
  under(f[8], t, 3645.25, 3648.83, G)
  under(f[10], t, 3647.01, 3650.12, P)
  under(b[11], t, 3654.54, 3666.12, C)
  under(b[13], t, 3668.33, 3684.23, Y)
  under(g[3], t, 3686.52, 3691.1, C)
  under(g[5], t, 3687.7, 3691.1, Y)
  under(g[3], t, 3698.34, 3701.97, C)
  under(g[5], t, 3700.73, 3703.46, Y)
  under(bounds(g, 1), t, 3703.26, 3708.03, W)
  under(g[3], t, 3719.37, 3724.28, C)
  under(g[5], t, 3720.38, 3724.23, Y)
}
function inquiry(t) {
  const { u, hl, add, span } = view(t)
  const l = E(t, 3723.54, 3728.48),
    r = E(t, 3809.8, 3815.51)
  const v = l - r,
    d = E(v, 0.19, 0.67)
  const f = row(first, 960, 398, 73, 1699)
  const h = 1 - E(v, 0, 0.19)
  if (h > 0)
    scope(h, () => {
      eq(base, 960, 144, 66, t, -1, 0, 1, 1722)
      render(f)
    })
  const z = E(t, 3785.91, 3789.74)
  const p = row(second, 1079 - 119 * d, 635 - 496 * d, 73, 1499)
  render(p)
  hl(p[3], 1196, 1198.98, C)
  hl(p[3], 1213, 1216, C)
  hl(p[5], 1218.11, 1220, Y)
  hl(p[5], 1224, 1225, Y)
  const full = E(v, 0.67, 1)
  if (full <= 0) return
  scope(full, () => {
    const f = whole.map((_, i) => E(t, 3739.77 + i * 0.79, 3741.01 + i * 0.79))
    const b = whole.map((_, i) => E(t, 3787.27 + (4 - i) * 1.42, 3789.15 + (4 - i) * 1.42))
    const selection =
      -2 +
      7 * E(t, 3743.85, 3747.3) -
      4 * E(t, 3759.29, 3762.15) +
      6 * E(t, 3762.27, 3764.23) -
      8 * E(t, 3797.49, 3801.24)
    const cho = E(t, 3748.45, 3751.55) - E(t, 3756.44, 3758.33)
    const sy = 494 - 92 * z
    const sc = 0.82 - 0.057 * z
    chain(t, {
      y: sy,
      s: sc,
      selection,
      forward: f.map(a => a * (1 - z)),
      backward: b,
      show: names.map((_, i) => E(t, 3727.41 + 0.75 * i, 3729.47 + 0.75 * i)),
      bottom: botMark
    })
    const u = E(t, 3736.22, 3740.74)
    const r = put('jqprod', 960, 284, 67, t, 3733.65, 3736.79, (1 - E(z, 0, 0.44)) * (1 - E(cho, 0, 0.46)))
    under(r, t, 3745.04, 3748.51, C)
    const sub = E(t, 3765.77, 3769.52) - E(t, 3771.94, 3774.53)
    put('qrev', 960, 770, 69, t, 3766.08, 3769.62, sub)
    const a = 1 - E(t, 3801.51, 3804.71)
    put('jprod', 960, 771, 67, t, 3795.59, 3797.92, a)
    put('pstep', 960, 771, 67, t, 3804.81, 3807.89)
    if (cho > 0) {
      brace(960, 701, 1401, 51, C, cho)
      put('jqprod', 960, 817, 57, t, -1, 0, cho)
    }
  })
}
function questions(t) {
  const { u, hl, add } = view(t)
  const v = E(t, 3817.01, 3819.89) - E(t, 3883.88, 3886.47)
  const k = E(t, 3863.41, 3866.49) - E(t, 3880.11, 3883.38)
  const b = row(base, 960, 144, 66, 1722)
  const loss = E(t, 3938.07, 3939.82) - E(t, 3958.3, 3961.27)
  b.forEach((p, i) => item(p, t, -1, 0, i <= 2 ? 1 - loss : 1))
  const r = E(t, 3919.02, 3924.29),
    s = E(t, 3978.09, 3985.12)
  if (r > s) {
    const phase = r - s

    // Keep the upper inequality in place as its KL term is discussed.
    if (phase > 0) {
      const add = E(phase, 0.68, 1)
      scope(add, () => sanity(t, b))
    }
  }
  const { f, g } = specialization(t, 398 - 66 * v, 635 - 107 * v, 73, 1 - E(r - s, 0, 0.6))
  under(bounds(g, 1), t, 3817.08, 3819.87, W)
  under(g[3], t, 3819.99, 3824.37, C)
  under(g[5], t, 3824.1, 3828.72, Y)
  if (v > 0)
    scope(E(v, 0.53, 1), () => {
      const left = g[3].x,
        right = g[5].x
      const off = E(k, 0, 0.48)
      const y = 747
      bezier(left, 600, left, 687, E(t, 3820.22, 3822.09), C, 0, 1 - win(t, 3869.33, 3875.87, 0.73))
      bezier(right, 600, right, 687, E(t, 3824.55, 3826.61), Y, 0, 1 - win(t, 3864.27, 3875.19, 0.64))
      note('posterior', left, y, 52, C, t, 3821.19, 3823.47, 1 - E(off, 0, 0.5))
      note('prior', right, y, 52, Y, t, 3825.93, 3828.06, 1 - E(off, 0, 0.5))
      if (off > 0)
        scope(E(off, 0.51, 1), () => {
          const z = E(t, 3877.22, 3879.55)
          put('jphi', left, y, 76, t, 3875.8, 3876.91, 1 - z)
          put('theta', right, y, 76, t, 3875.02, 3875.83)
          note('fixed', left, y, 50, C, t, 3866.62, 3868.88, 1 - E(t, 3869.35, 3870.26))
          note('fixed', left, y, 50, C, t, 3879.6, 3881.11)
          put('vae', 389, y, 59, t, 3869.62, 3871.36, 1 - z)
        })
      under(g[5], t, 3836.4, 3840.81, Y)
      under(g[3], t, 3841.06, 3844.04, C)
      under(g[3], t, 3866.27, 3869.19, C)
    })
  hl(b[11], 1250.59, 1254.66, C)
  hl(b[2], 1255, 1256.88, G)
  hl(bounds(b), 1258, 1261, W)
  hl(bounds(b, 8), 1263, 1268.69, Y)
}
function sanity(t, b) {
  const f = E(t, 3938.81, 3942.29) - E(t, 3958.16, 3962.31)
  const r = bounds(b, 8)
  under(r, t, 3926.91, 3931.6, Y)
  const u = E(t, 3938.41, 3940.77)
  if (f > 0) {
    line(r.x - r.w / 2 - 11, r.y + 18, r.x - r.w / 2 - 11 + (r.w + 22) * u, r.y + 18 - 39 * u, R, 5, f)
    const g = eq('jz eq jx', 960, 401, 95, t, 3945.87, 3948.92, f)
    const a = E(t, 3949.38, 3954.08)
    const x = 960 - 301 * a,
      y = 669
    tile(x, y, 214, 1, 0, E(t, 3946.79, 3948.76) * f)
    tile(960 + 301 * a, y, 214, 1, 0, a * f)
    bezier(837, y, 1083, y, E(t, 3954.27, 3956.09), G, 0, f)
  }
  const q = bounds(b, 9)
  const a = win(t, 3961.36, 3980.28, 0.94)
  if (a > 0) {
    brace(q.x, 238, q.w, 52, Y, a)
    note('regularization', q.x, 355, 51, Y, t, 3963.48, 3966.47, a)

    const h = E(t, 3973.65, 3975.49)
    const d = 323 - 212 * h
    put('jQ', 960 - d, 605, 116, t, 3967.27, 3969.81, a)
    put('jP', 960 + d, 614, 116, t, 3971.58, 3973.62, a)
  }
}
function draw(t) {
  if (t < 3357.75) agenda(t)
  if (t >= 3353.47 && t < 3445.33) target(t)
  if (t >= 3403.19 && t < 3445.33) correspondence(t)
  if (t >= 3445.33 && t < 3537.67) recall(t)
  if (t >= 3537.67 && t < 3601.41) mapping(t)
  if (t >= 3601.41 && t < 3723.54) apply(t)
  if (t >= 3723.54 && t < 3815.51) inquiry(t)
  if (t >= 3815.51) questions(t)
}
module.exports = { J, base, first, second, init, draw, specialization }
