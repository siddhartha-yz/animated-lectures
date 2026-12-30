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
const { I, system, gather } = require('./i.cjs')
const { policyMax, valueMax } = require('./g.cjs')
const { bellman } = require('./h.cjs')
const { stochastic, deterministic } = require('./f.cjs')
const J = {
  ...I,
  rein: ['\\mathrm{REINFORCE}', Y],
  slash: ['/', W],
  initDist: ['D_0', L],
  dp: ['\\pi_\\theta(\\cdot\\mid s)', Y],
  pold: ['P_{s_{t-1}a_{t-1}}', L, 0.102],
  mx: ['\\max_\\theta', W, 0.235],
  sumt: ['\\sum_{t=0}^{T-1}', W, 0.034],
  BL: ['\\biggl[', W],
  BR: ['\\biggr]', W],
  uvw: ['w', C, 0.12],
  wx: ['\\mathcal N(0,1)', L],
  ft: ['f(\\theta)', Y],
  ftw: ['f(\\theta,w)', Y],
  Ft: ['F(\\theta)', W],
  pta: ['\\pi_\\theta(a\\mid s)', Y],
  nabla: ['\\nabla', P, 0.007],
  stmt: ['\\pi_\\theta(\\cdot\\mid s_t)', Y]
}
const parameter = 'pol left a bar s right'
const target = 'eta eq ex BL sumt gt rt BR'
const distribution = 'sn sim PST'
const actions = 'at sim stmt'
async function init() {
  await load(J)
}
function introduction(t) {
  const a = E(t, 3346.56, 3350.68),
    b = E(t, 3398.43, 3402.07)
  if (t < 3351) scope(1 - E(t, 3344.87, 3347.91), () => system(t))
  if (t <= 3345.69) gather(t)
  else if (t < 3402)
    scope(1 - b, () => {
      const q = row(bellman, 960, 719, 76, 1660)
      const z = row(valueMax, 960, 285, 95)
      const m = E(t, 3345.71, 3347.52)
      scope(1 - m, () => render(q.slice(1)))
      move(q[0], z[3], a)
      render(z.slice(0, 3), t, 3349.08, 3351.94)
      const e = eq(policyMax, 960, 584, 95, t, 3353.89, 3358.51)
      under(e[0], t, 3357, 3361.5, Y)
      under(bounds(e, 2, 3), t, 3374.56, 3379.31, Y)
      under(e[2], t, 3382.53, 3386.62, P)
    })
  if (t < 3399.55) return
  const r = E(t, 3407.65, 3409.57),
    v = E(t, 3444.23, 3448.79)
  scope(1 - E(t, 3461.22, 3465.12), () => {
    hand('Policy gradient', 960 - 371 * r, 487 - 205 * v, 97 - 15 * v, P, t, 3399.73, 3407.65)
    put('slash', 1031, 454 - 205 * v, 92 - 15 * v, t, 3408.97, 3409.67)
    const s = put('rein', 1376, 454 - 205 * v, 81 - 14 * v, t, 3409.03, 3413.63)
    under(s, t, 3413.57, 3416.09, Y)
    under(s, t, 3423.07, 3426.33, Y)
  })
}
function policy(t) {
  const a = E(t, 3460.32, 3464.17),
    m = E(t, 3462.87, 3466.59),
    b = E(t, 3475.66, 3478.82)
  const d = E(t, 3484.31, 3488.43),
    r = E(t, 3527.32, 3531.65),
    h = E(t, 3552.68, 3556.03),
    z = E(t, 3707.4, 3710.59)
  const y = 530 - 74 * a - 157 * d - 105 * r - 55 * h,
    x = 1395 - 435 * a + 224 * m - 224 * d + 293 * r
  const s = 98 + 29 * d - 29 * r - 16 * h
  if (a < 1)
    scope((1 - a) * E(t, 3446.53, 3449.34), () => {
      const p = eq(deterministic, 525, 530, 98, t, 3446.28, 3449.65)
      note('deterministic', 525, 679, 59, W, t, 3449.07, 3451.04)
      under(bounds(p), t, 3456.38, 3459.84, Y)
    })
  const p = row(stochastic, x, y, s),
    q = row(parameter, x, y, s)
  if (t < 3478.82) scope(E(t, 3446.54, 3449.43) * (1 - b), () => render(p))
  if (a < 1) scope(1 - a, () => note('stochastic', 1395, 679, 59, W, t, 3449.25, 3451.47))
  under(bounds(p), t, 3451.44, 3455.98, Y)
  if (a > 0)
    scope(1 - d + r, () => {
      hand(
        'Stochastic policy',
        594 + 68 * r - 113 * d * (1 - r),
        480 - 157 * d - 105 * r - 55 * h,
        58,
        W,
        t,
        3463.59,
        3469.6
      )
    })
  if (t > 3475.63) {
    item({ ...q[0], k: 'pi', y: q[0].y - 0.02 * s }, t, 3475.69, 3476.39, 1 - E(t, 3478.35, 3479.58))
    item(q[0], t, 3479.39, 3481.36)
    render(q.slice(1), t, 3481.49, 3483.81)
    under(q[0], t, 3484.03, 3487.19, Y)
    under(q[2], t, 3494.03, 3497.66, Y)
    under(q[4], t, 3495.18, 3498.15, C)
    under(bounds(q), t, 3498.77, 3502.67, Y)
    under(q[2], t, 3506.45, 3514.78, Y)
    under(bounds(q), t, 3518.36, 3521.52, Y)
  }
  scope(d * (1 - r), () => {
    const k = E(t, 3519.64, 3522.89)
    const left = eq('s', 467, 596, 102, t, 3486.17, 3487.28)
    bezier(541, 596, 694, 596, E(t, 3487.32, 3489.56), C, 0)
    const q = eq('dp', 960, 596, 94, t, 3489.24, 3493.42)
    const u = bounds(q)
    under(u, t, 3502.78, 3506.71, Y)
    under(u, t, 3512.33, 3516.52, Y)
    bezier(1226, 596, 1383, 596, k, Y, 0)
    put('a', 1450, 607, 102, t, 3522.82, 3524.68)
    under(bounds(q), t, 3525.1, 3528.59, Y)
  })
}
function sampling(t, x, y, s) {
  const h = E(t, 3671.29, 3673.25),
    p = row(distribution, x, y, s)
  const v = row('sn sim pold', x, y, s)
  const q = row(actions, x, y + 1.83 * s, s)
  move(v[0], p[0], h, 0, E(t, 3568, 3569.94))
  move(v[1], p[1], h, 0, E(t, 3569.94, 3570.72))
  if (!h) item(v[2], t, 3570.93, 3577.51)
  else if (t >= 3677.64) item(p[2])
  else {
    // The lecturer corrects only the subscript. Keep P attached to the
    // distribution sign and erase/rewrite just the lower-right corner.
    const old = h < 1,
      term = old ? { ...v[2], x: v[2].x + (p[1].x - v[1].x) * h } : p[2]
    const edge = term.x - term.w / 2 + 0.551 * s,
      base = term.y + 0.022 * s
    c.save()
    c.beginPath()
    c.rect(0, 0, 1920, base)
    c.rect(0, base, edge, 1080 - base)
    c.clip()
    item(term)
    c.restore()
    c.save()
    c.beginPath()
    c.rect(edge, base, 1920 - edge, 1080 - base)
    c.clip()
    if (old) item(term, 1, -1, 0, 1 - h)
    else item(term, t, 3674.53, 3677.64)
    c.restore()
  }
  item(q[0], t, 3583.81, 3585.1)
  item(q[1], t, 3585.23, 3585.78)
  item(q[2], t, 3585.78, 3589.89)
  under(v[2], t, 3664.38, 3670.59, L)
  under(q[2], t, 3700.64, 3705.9, Y)
  under(q[2], t, 3778.29, 3782.07, Y)
  under(q[2], t, 3787.35, 3792.22, Y)
  return { p, q }
}
J.pKeep = ['P', L]
function objective(t) {
  const a = E(t, 3552.92, 3555.84),
    b = E(t, 3626.89, 3629.52),
    k = E(t, 3707.33, 3710.54)
  const x = 960 + 97 * b - 74 * k,
    y = 507 - 145 * a - 201 * k,
    s = 91 - 10 * a - 10 * k
  const q = row(target, x, y, s, 1420)
  const d = E(t, 3769.2, 3771.26)
  if (d > 0) {
    const a = row('nab eta eq nab ex BL sumt gt rt BR', 960, y, s)
    for (let i = 0; i < q.length; i++) q[i].x = mix(q[i].x, a[i + (i < 2 ? 1 : 2)].x, d)
    item(a[0], t, 3770.22, 3771.34)
    item(a[3], t, 3770.51, 3772.17)
  }
  const z = [3532.68, 3534.48, 3539.95, 3541.37, 3542.03, 3549.27, 3552.22, 3554.5, 3555.54]
  q.forEach((p, i) => item(p, t, i === 1 ? 3538.72 : i === 5 ? 3550.89 : z[i], z[i + 1]))
  const first = q[0].x - q[0].w / 2
  const mx = put('mx', first - 1.57 * s, y + 0.27 * s, s, t, 3628.15, 3630.61, 1 - k)
  under(mx, t, 3631.11, 3634.05, W)
  under(q[0], t, 3636.07, 3639.51, W)
  under(q[0], t, 3643.45, 3647.85, P)
  under(bounds(q, 4, 6), t, 3595.21, 3597.54, G)
  under(q[0], t, 3597.69, 3601.41, W)
  under(q[0], t, 3622.65, 3625.87, Y)
  under(q[0], t, 3686.09, 3688.59, Y)
  under(bounds(q, 4, 6), t, 3689.37, 3693.74, W)
  under(q[6], t, 3694.09, 3696.21, G)
  under(q[5], t, 3695.86, 3698.38, L)
  under(bounds(q, 4, 6), t, 3705.31, 3708.19, W)
  under(bounds(q, 4, 6), t, 3774.05, 3777.95, W)
  const { p, q: act } = sampling(t, q[2].x + 12, y + 188 - 19 * k, 66 - 10 * k)
  scope(win(t, 3556.42, 3622.85, 1.81), () => {
    const init = eq('s0 sim initDist', 1396, 543, 69, t, 3557.02, 3562.84)
    under(init[0], t, 3607.06, 3610.28, C)
    const m = eq('s0 eq s', 1396, 679, 69, t, 3610.79, 3614.84, 1 - E(t, 3616.56, 3618.48))
    under(bounds(m), t, 3614.36, 3616.94, C)
    under(bounds(init), t, 3617.64, 3622.01, C)
  })
  return q
}
function comparison(t) {
  const p = objective(t)
  const q = E(t, 3732.75, 3735.67)
  const a = row('ex ft times uvw', 862, 646, 91),
    b = row('ex ftw eq Ft', 960, 646, 84)
  const u = E(t, 3758.68, 3760.7),
    r = E(t, 3755.72, 3757.36)
  const bend = E(t, 3755.72, 3757.36)
  const h = row('nabla ex ftw eq nabla Ft', 960, 646, 84)
  const g = row('ex nabla ftw eq nabla Ft', 960, 646, 84)
  const x = mix(a[0].x, mix(b[0].x, mix(h[1].x, g[0].x, u), r), q)
  item(a[1], t, 3713.68, 3715.59, 1 - q)
  render(a.slice(2), t, 3720.11, 3723.58, 1 - q)
  put('ex', x, 646, 91 - 7 * q, t, 3724.07, 3725.64)
  const z = eq('uvw sim wx', x, 774, 58, t, 3725.67, 3729.21)
  item({ ...b[1], x: mix(b[1].x, h[2].x, r) }, t, 3736.4, 3743.6)
  item({ ...b[2], x: mix(b[2].x, h[3].x, bend) }, t, 3749.42, 3750.11)
  item({ ...b[3], x: mix(b[3].x, h[5].x, bend) }, t, 3750.03, 3752.53)
  under(z[0], t, 3745.94, 3748.28, C)
  under(bounds(z), t, 3762.32, 3767.63, L)
  put('nabla', mix(h[0].x, g[1].x, u), 646 - sin(PI * u) * 112, 84, t, 3756.51, 3757.44)
  item(h[4], t, 3757.32, 3758.03)
}
function draw(t) {
  if (t < 3465.18) introduction(t)
  if (t > 3446.14 && t < 3710.65) scope(1 - E(t, 3706.83, 3708.29), () => policy(t))
  if (t > 3530 && t <= 3707.29) objective(t)
  if (t > 3707.29) comparison(t)
}
module.exports = { J, init, draw, objective, comparison, target, distribution, actions }
