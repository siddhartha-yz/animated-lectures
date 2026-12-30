'use strict'
const {
  c,
  W,
  Y,
  C,
  B,
  G,
  L,
  P,
  K,
  mix,
  E,
  win,
  pulse,
  scope,
  stroke,
  disk,
  line,
  curve,
  tip,
  ring,
  brace,
  write,
  label,
  box,
  arrow,
  PI,
  cos,
  sin,
  exp,
  min,
  max,
  abs,
  V,
  light,
  amber,
  glyph,
  Eq,
  span,
  scribble,
  under,
  track,
  dashed,
  trace,
  at,
  poly,
  outline,
  init: load,
  get,
  ink,
  layout,
  row,
  move,
  pen,
  timed,
  step,
  block,
  bracket,
  edge
} = require('./modules.cjs')
const D = x => '\\frac{\\partial J}{\\partial ' + x + '}'
const carried = require('./h.cjs')
const { slot, tex } = require('../../core/stage.cjs')
async function init() {
  await carried.init()
  const atoms = {
    iB: ['B[g,z]', P],
    idt: ['\\left(\\frac{\\partial g}{\\partial z}\\right)^\\top', P],
    iwt: ['W^\\top', Y],
    idw: [D('W'), Y],
    izt: ['z^\\top', C],
    isp: ["\\sigma'", G],
    isg: ['\\sigma(\\cdot)', G],
    im: ['m', C],
    in: ['n', C],
    iO: ['O(m)', C],
    iMN: ['O(mn)', Y],
    idd: ['\\ddots', W],
    itimes: ['\\odot', W],
    i0: ['0', W],
    ii: ['i', C],
    ij: ['j', C],
    iiinfo: ['i\\ne j', C],
    iui: ['u_i', W],
    izi: ['z_i', C],
    izj: ['z_j', C],
    ine: ['i\\ne j', C],
    igu: ['\\frac{\\partial g_i}{\\partial z}', W],
    iz1: ['z_1', C],
    izm: ['z_m', C],
    isa: ["\\sigma'(z_1)", G],
    isb: ["\\sigma'(z_m)", G],
    idu1: [D('u_1'), P],
    idum: [D('u_m'), P],
    icnt: ['\\sum_{i=1}^m', W],
    idui: [D('u_i'), P],
    iact: ['\\sigma:\\mathbb R\\to\\mathbb R', G],
    igelu: ['\\mathrm{GELU}', G],
    iw1: ['W_1', Y],
    iw2: ['W_2', Y],
    ib1: ['b_1', L],
    ib2: ['b_2', L],
    ih: ['h', C],
    iglu: ['\\mathrm{GLU}', G],
    igen: ['g', G],
    isilu: ['\\mathrm{SiLU}', B]
  }
  for (const p of ['1', 'm'])
    for (const q of ['1', 'm'])
      atoms['ig' + p + q] = ['\\frac{\\partial g_' + p + '}{\\partial z_' + q + '}', W]
  await load(atoms)
}
function intro(t) {
  const q = E(t, 3350.8, 3356.11)
  const from = layout(960, 345 - 156 * q, 88, 'dz eq iwt du', 0.23)
  const to = layout(960, 189, 88, 'dz eq iB du', 0.25)
  const swap = E(t, 3365.38, 3367.04)
  const top = from.map((o, j) => move(o, to[j], swap))
  // Keep the full answer on the board during the actual wait. Once he
  // starts speaking, carry the four factors from that TeX layout to this one.
  const float = E(t, 3349.88, 3352.83)
  const mid = layout(960, 622 - 168 * q, 88, 'idw eq du izt', 0.23)
  if (t < 3351.68) scope(1 - E(t, 3349.61, 3351.68), () => carried.draw(t, true))
  top.forEach((o, j) => ink(o, t, 0, 1, (j === 2 ? 1 - swap : 1) * E(t, 3351.24, 3353.22)))
  mid.forEach((o, k) => {
    if (float === 1) return ink(o, t, 0, 1, 1 - swap)
    const key = 'm:' + ['a', 'e', 'b', 'z'][k]
    const [x, y] = slot(key, 456, 501, 114)
    tex(key, mix(x, o.x, float), mix(y, o.y, float), mix(114, o.size, float))
  })
  const last = timed(
    t,
    960,
    713,
    89,
    'z to sig to u',
    [3356.47, 3357.1, 3357.5, 3358.39, 3358.99],
    0.93,
    1,
    0.33
  )
  under(last[2], t, 3359.24, 3364.5, G)
  under(top[2], t, 3364.5, 3367.33, Y)
  under(top[0], t, 3362.47, 3366.58, P)
}
function general(t) {
  const v = timed(t, 960, 189, 88, 'dz eq iB du', [0, 0, 3367.62, 0], 1.3, 1, 0.25)
  timed(t, 960, 443, 76, 'iB eq idt', [3372.88, 3373.76, 3374.41], [1.11, 0.64, 2.23], 1, 0.31)
  under(v[2], t, 3376.41, 3379.61, P)
  row(t, 960, 713, 89, 'z to sig to u', 0, 0.1, 0.9, 1 - E(t, 3379.37, 3381.18), 0.33)
}
function activation(t) {
  const b = timed(
    t,
    960,
    713 - 583 * E(t, 3382.74, 3386.15),
    87,
    'u eq sig o z c',
    [3381.22, 3381.86, 3382.53, 3383.04, 3383.49, 3383.99],
    [0.73, 0.64, 0.73, 0.61, 0.63, 0.61],
    1,
    0.14
  )
  under(b[2], t, 3385.06, 3388.61, G)
}
function jacobian(t) {
  const q = E(t, 3466.16, 3468.64)
  const y = 499 - 239 * q,
    scale = 1 - 0.35 * q
  const x = 991,
    dx = 290 * scale,
    dy = 213 * scale
  const lhs = layout(x - 724 * scale, y, 95 * scale, 'dz eq', 0.23)
  ink(lhs[0], t, 3389.51, 5.01)
  ink(lhs[1], t, 3394.72, 0.68)
  // The symbol is written, wiped off and replaced by the four extreme entries.
  if (t < 3418.48) {
    const a = 1 - E(t, 3406.55, 3408.17)
    glyph('ig11', x - dx, y - dy, 84, t, 3399.19, 3.66, a)
    glyph('vd', x - dx, y, 69, t, 3403.09, 1.37, a)
    glyph('igu', x, y, 97, t, 3409.26, 5.02, 1 - E(t, 3415.53, 3416.46))
  }
  for (let j of [-1, 1]) {
    const st = j === 1 ? 3436.24 : 3417.41
    const u = x + j * 514 * scale
    pen(u - 23 * j, y - 316 * scale, u, y - 316 * scale, t, st, 0.19, W)
    pen(u, y - 316 * scale, u, y + 316 * scale, t, st + 0.15, 1.05, W)
    pen(u, y + 316 * scale, u - 23 * j, y + 316 * scale, t, st + 1.18, 0.28, W)
  }
  for (let i = 0; i < 4; i++) {
    const k = ['ig11', 'ig1m', 'igm1', 'igmm'][i],
      u = x + (i < 2 ? -1 : 1) * dx,
      v = y + (i % 2 ? 1 : -1) * dy
    const o = get(k, u, v, 81 * scale)
    ink(o, t, [3418.76, 3423.47, 3429.17, 3433.61][i], [3.59, 4.13, 3.48, 2.84][i])
    if (i == 1 || i == 2) {
      const start = i === 1 ? 3458.76 : 3457.81
      scribble(o, t, start, 3467.88, 1.03, C, 23, 15)
    } else under(o, t, 3466.91, 3473.79, G)
  }
  glyph('vd', x - dx, y, 69 * scale, t, 3422.59, 0.97)
  glyph('dots', x, y, 69 * scale, t, 3428.02, 0.92)
  glyph('vd', x + dx, y, 69 * scale, t, 3433.07, 0.76)
  glyph('du', x + 720 * scale, y, 96 * scale, t, 3440.85, 3.24)
  glyph('ine', 1405, 112, 70, t, 3456.05, 1.29, win(t, 3455.91, 3465.35, 0.47))
  const z = timed(
    t,
    960,
    112,
    77,
    'iui eq sig o izi c',
    [3451.38, 3452.21, 3452.73, 3453.19, 3453.97, 3454.56],
    [0.87, 0.53, 0.62, 0.55, 0.83, 0.49, 0.34, 1.3],
    win(t, 3450.9, 3464.74, 0.66),
    0.13
  )
}
const derivative = 'eq isp o z c itimes du'
function diagonal(t) {
  const shift = E(t, 3505.41, 3508.58),
    shrink = E(t, 3521.24, 3524.33)
  const x = 960 - 361 * shift + 361 * E(t, 3523.02, 3525.17),
    y = 678 - 423 * shift
  const s = 0.78 + 0.04 * shrink
  const f = E(t, 3546.04, 3549.67)

  const left = get('isa', x - 181 * s, y - 104 * s, 72 * s)
  const right = get('isb', x + 181 * s, y + 104 * s, 72 * s)
  const v = layout(x - 521 * s, y, 94 * s, 'dz eq', 0.24)
  const U = get('du', x + 504 * s, y, 87 * s)
  scope(1 - E(t, 3543.98, 3546.02), () => {
    ink(v[1], t, 3468.55, 0.66)
    ink(v[0], t, 3507.3, 1.16)
    bracket(x, y, 734 * s, 393 * s, t, 3472.77, 1.37, W)
    ink(left, t, 3473.81, 2.39)
    glyph('idd', x, y, 89 * s, t, 3476.52, 1.07)
    ink(right, t, 3478.54, 4.77)
    glyph('i0', left.x, right.y, 71 * s, t, 3484.16, 0.78)
    glyph('i0', right.x, left.y, 71 * s, t, 3485.04, 0.75)
    ink(U, t, 3486.55, 2.42)
  })
  under(left, t, 3490.78, 3494.67, G)
  under(right, t, 3491.94, 3494.67, G)
  for (let term of [left, right]) {
    under(term, t, 3502.18, 3505.28, G)
    under(term, t, 3512.09, 3515.15, G)
  }
  if (t >= 3507.44) {
    const xf = 1470 - 510 * E(t, 3522.96, 3525.19),
      yf = 254 + 316 * E(t, 3520.91, 3522.97) - 120 * f
    const m = timed(
      t,
      xf + 93 * f,
      yf,
      79 + 10 * shrink + 23 * f,
      derivative,
      [3507.52, 3509.43, 3510.43, 3511.08, 3511.6, 3515.01, 3517.68],
      [0.66, 1.09, 0.68, 0.69, 0.53, 1.34, 2.94],
      1,
      0.145
    )
    glyph('dz', m[0].x - 148, yf, 108, t, 3546.83, 1.59)
    under(m[1], t, 3513.52, 3516.98, G)
    under(m[6], t, 3518.47, 3521.58, P)
    under(m[5], t, 3522.17, 3528.44, C)
    under(span(...m.slice(1, 5)), t, 3549.14, 3553.31, G)
    if (t > 3525.15 && t < 3536.28) {
      const s = win(t, 3525.39, 3536.28, 0.73),
        j = win(t, 3528.44, 3533.03, 0.71)
      const z = layout(960, 774, 59, 'icnt isp o izi c idui', 0.16)
      z.forEach((o, i) => {
        if (i === 0) ink(o, t, 3528.86, 1.09, j)
        else ink(o, t, 3525.32 + i * 0.16, 0.8, s)
      })
    }
    under(span(...m.slice(1)), t, 3538.32, 3544.61, G)
    under(U, t, 3540.32, 3544.85, P)
  }
}
function cost(t) {
  const q = E(t, 3564.44, 3567.14)
  const x = 960 - 409 * q,
    y = 348 - 132 * q
  const a = layout(x, y, 84, 'u eq ma z plus b', 0.15)
  a.forEach((o, i) => ink(o, t, 3567.05 + i * 0.54, 0.93))
  const tr = timed(
    t,
    520,
    490,
    83,
    'dz eq iwt du',
    [3582.03, 3582.68, 3583.36, 3585.31],
    [1.65, 0.53, 1.38, 1.72],
    1,
    0.19
  )
  const w = timed(
    t,
    520,
    754,
    83,
    'idw eq du izt',
    [3593.06, 3596.43, 3598.95, 3601.31],
    [2.58, 0.73, 2.16, 1.36],
    1,
    0.2
  )
  under(tr[2], t, 3585.57, 3591.63, Y)
  under(a[2], t, 3588.18, 3592.67, Y)
  under(w[0], t, 3603.19, 3608.36, Y)
  under(w[2], t, 3609.87, 3612.15, P)
  under(w[3], t, 3612.08, 3614.61, C)
  const p = E(t, 3604.9, 3610.32)
  const u = 1357,
    H = 361
  matrix(t, u, H, 408, 297, 3571.52, p)
  glyph('iMN', u, 693, 89, t, 3574.54, 1.86)
  under(get('iMN', u, 693, 89), t, 3590.57, 3592.88, Y)
  under(get('iMN', u, 693, 89), t, 3621.41, 3624.77, Y)
}
function matrix(t, x, y, w, h, start, p) {
  // No numeric feature values. Symbolic rows/columns show the work in one product.
  const a = E(t, 3584.22, 3587.63) * (1 - E(t, 3593.25, 3598.72))
  const ww = mix(w, h, a),
    hh = mix(h, w, a)
  bracket(x, y, ww + 64, hh + 48, t, start, 1.11, W)
  glyph(a < 0.5 ? 'im' : 'in', x - ww / 2 - 96, y, 68, t, 3573.1, 0.68, (1 - p) * Math.abs(2 * a - 1))
  glyph(a < 0.5 ? 'in' : 'im', x, y - hh / 2 - 88, 68, t, 3573.73, 0.62, (1 - p) * Math.abs(2 * a - 1))
  for (let j = 0; j < 3; j++)
    for (let k = 0; k < 3; k++) {
      const ix = mix(j, k, a),
        iy = mix(k, j, a)
      let u = x + (ix - 1) * ww * 0.421 + 76 * (k - j) * a * (1 - a),
        v = y + (iy - 1) * hh * 0.421 - 76 * (k - j) * a * (1 - a)
      const appear = E(t, start + 1.24 + 0.34 * j + 0.14 * k, start + 2.12 + 0.34 * j + 0.14 * k)
      const fill = E(t, 3614.32 + 0.83 * k + 0.42 * j, 3615.18 + 0.83 * k + 0.42 * j)
      const base = 1 - E(t, 3608.07, 3610.84)
      disk(u, v, 12, Y, appear * base)
      if (fill) {
        line(u - 21, v - 16, u + 21, v + 16, G, 4.6, fill)
        line(u + 21, v - 16, u - 21, v + 16, G, 4.6, fill)
      }
    }
  const l = E(t, 3610.62, 3611.61),
    r = E(t, 3612.23, 3613.52)
  const x0 = x - ww / 2 - 116,
    y0 = y - hh / 2 - 110
  pen(x0, y - hh / 2, x0, y + hh / 2, t, 3610.57, 0.92, P, 5)
  pen(x - ww / 2, y0, x + ww / 2, y0, t, 3612.04, 1.07, C, 5)
  for (let i = -1; i <= 1; i++) {
    disk(x0, y + i * hh * 0.421, 10, P, l)
    disk(x + i * ww * 0.421, y0, 10, C, r)
  }
}
function compact(t) {
  const s = E(t, 3554.76, 3561.19)
  const a = layout(960, 359 - 89 * s, 99, 'u eq sig o z c', 0.17)
  const b = layout(960, 552 + 61 * s, 95, 'dz ' + derivative, 0.16)
  seq(t, a, 3553.8)
  // Retain the entire derivative from diagonal(), including its last underline.
  if (t < 3554.46) {
    const from = layout(1053, 450, 112, derivative, 0.145)
    from.unshift(get('dz', from[0].x - 148, 450, 108))
    const p = E(t, 3552.45, 3554.46)
    const moving = from.map((v, j) => move(v, b[j], p))
    moving.forEach(v => ink(v, t))
    under(span(...moving.slice(2, 6)), t, 3549.14, 3553.31, G)
  } else b.forEach(v => ink(v, t))
  under(span(...a), t, 3560.83, 3564.12, G)
  under(span(...b), t, 3561.93, 3565.46, P)
}
function seq(t, a, b) {
  a.forEach((o, i) => ink(o, t, b + i * 0.22, 0.87))
}
function linear(t) {
  const x = 791
  const a = timed(
    t,
    x,
    324 - 39 * E(t, 3626.48, 3628.12),
    93,
    'u eq sig o z c',
    [3625.09, 3625.75, 3626.18, 3626.68, 3627.22, 3627.68],
    0.72,
    1,
    0.16
  )
  const b = timed(
    t,
    x,
    628,
    89,
    'dz eq isp o z c itimes du',
    [3638.27, 3639.2, 3639.91, 3640.33, 3640.73, 3641.26, 3645.81, 3646.4],
    [1.11, 0.53, 0.82, 0.57, 0.71, 0.51, 0.87, 1.14],
    1,
    0.18
  )
  glyph('iO', 1492, 285, 85, t, 3633.57, 1.53)
  glyph('iO', 1492, 628, 85, t, 3647.82, 1.45)
  under(a[2], t, 3628.37, 3632.83, G)
  under(b[2], t, 3641.55, 3645.69, G)
  under(b[6], t, 3646.32, 3649.72, C)
}
function question(t) {
  const p = E(t, 3670.17, 3672.23)
  glyph('iact', 960, 451 - 166 * p, 96, t, 3668.18, 1.61, 1 - E(t, 3692.71, 3693.95))
  if (t >= 3671) {
    const q = E(t, 3680.21, 3683.93)
    putCurve(t, 960, 579, 1, q)
    glyph('igelu', 1468, 419, 61, t, 3680.16, 1.09)
  }
}
function putCurve(t, x, y, s, q) {
  // GELU from the lecture notes, Eq. 7.27. Its reference curve is x Phi(x).
  const h = E(t, 3671.92, 3674.74)
  pen(x - 412, y, x + 412, y, t, 3671.38, 0.83, light, 3.5, 15)
  pen(x, y + 175, x, y - 223, t, 3671.89, 0.83, light, 3.5, 15)
  function phi(z) {
    const x = abs(z),
      a = 1 / (1 + 0.2316419 * x)
    const zeta =
      1 -
      0.39894228 *
        exp(-0.5 * x * x) *
        a *
        (0.31938153 + a * (-0.356563782 + a * (1.781477937 + a * (-1.821255978 + 1.330274429 * a))))
    return z >= 0 ? zeta : 1 - zeta
  }
  trace(
    p => {
      let u = 6.8 * p - 3.4
      return [x + 111 * u, y - 52 * u * phi(u)]
    },
    162,
    E(t, 3680.21, 3683.93),
    G,
    6
  )
  const d = win(t, 3686.65, 3692.65, 0.72)
  if (d) {
    const z = mix(-1.74, 1.97, E(t, 3686.75, 3691.58))
    const v = z * phi(z),
      slope = phi(z) + z * 0.39894228 * exp((-z * z) / 2)
    const X = x + 111 * z,
      Y0 = y - 52 * v
    line(X - 98, Y0 + 46 * slope, X + 98, Y0 - 46 * slope, P, 4, d)
    disk(X, Y0, 8, G, d)
  }
}
function gate(t) {
  const y = 494
  const left = timed(
    t,
    565,
    y,
    83,
    'o iw1 ih plus ib1 c',
    [3696.09, 3696.13, 3696.75, 3697.18, 3697.47, 3698.08],
    0.71,
    1,
    0.18
  )
  const right = timed(
    t,
    1421,
    y,
    83,
    'igen o iw2 ih plus ib2 c',
    [3702.42, 3702.79, 3696.68, 3697.22, 3697.81, 3698.41, 3703.55],
    0.72,
    1,
    0.155
  )
  const center = get('itimes', 960, y, 97)
  ink(center, t, 3700.43, 1.08)
  const f = layout(960, 242, 76, 'iglu o ih c', 0.1)
  ink(move(get('iglu', 960, 242, 76), f[0], E(t, 3702.82, 3704.16)), t, 3693.91, 1.27)
  for (let j = 1; j < 4; j++) ink(f[j], t, 3703.82 + j * 0.42, 0.53)
  pen(960, 308, 960, 384, t, 3705.39, 0.63, G, 4, 15)
  under(center, t, 3701.24, 3705.62, G)
  under(span(...right), t, 3710.86, 3714.47, G)
}
function draw(t) {
  if (t < 3367.1) intro(t)
  if (t >= 3367.1 && t < 3383.42) scope(1 - E(t, 3380.76, 3382.93), () => general(t))
  if (t >= 3381 && t < 3468.22)
    scope((1 - E(t, 3450.18, 3451.28)) * (1 - E(t, 3465.56, 3466.62)), () => activation(t))
  if (t >= 3389.41 && t < 3508.18) scope(1 - E(t, 3503.45, 3505.5), () => jacobian(t))
  if (t >= 3468.36 && t < 3552.45) diagonal(t)
  if (t >= 3552.45 && t < 3568.13) scope(1 - E(t, 3566.61, 3568.11), () => compact(t))
  if (t >= 3566.49 && t < 3628.82) scope(1 - E(t, 3625.29, 3626.48), () => cost(t))
  if (t >= 3624.91 && t < 3671.39) scope(1 - E(t, 3668.92, 3670.29), () => linear(t))
  if (t >= 3667.98 && t < 3697.8) scope(1 - E(t, 3695.39, 3696.41), () => question(t))
  if (t >= 3693.93) gate(t)
}
module.exports = { init, draw }
