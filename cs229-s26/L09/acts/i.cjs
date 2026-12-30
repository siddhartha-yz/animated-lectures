'use strict'
const {
  c,
  W,
  Y,
  C,
  G,
  L,
  B,
  P,
  K,
  T,
  scope,
  disk,
  line,
  stroke,
  mix,
  E,
  win,
  R,
  O,
  M,
  tau,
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
  enclose,
  per,
  note,
  frame,
  en,
  arc,
  cycle,
  cross,
  center,
  loop,
  kms
} = require('./em.cjs')
const { PI, cos, sin, log, abs, max, min, sqrt } = Math
const intro = 'iEf ge ifE',
  end = 'iEg le igE'
async function init() {
  await load({
    iEf: ['\\mathbb E[f(x)]', G],
    ifE: ['f(\\mathbb E[x])', G],
    ge: ['\\ge', Y],
    le: ['\\le', Y],
    gt: ['>', Y],
    iEg: ['\\mathbb E[g(x)]', G],
    igE: ['g(\\mathbb E[x])', G],
    iEh: ['\\mathbb E[h(x)]', G],
    ihE: ['h(\\mathbb E[x])', G],
    iprop: ['\\propto', M],
    iL: ['\\ell(\\phi,\\mu,\\sigma)', G],
    iq: ['?', W],
    iel: ['\\sum_{i=1}^n\\log P(x^{(i)};\\phi,\\mu,\\sigma)', G],
    iOm: ['\\Omega', C],
    iab: ['\\forall a,b\\in\\Omega', W],
    ilam: ['\\forall\\lambda\\in[0,1]', W],
    imix: ['\\lambda a+(1-\\lambda)b', Y],
    ia: ['a', W],
    ib: ['b', W],
    iz: ['z', P],
    ix: ['x', C],
    ino: ['\\notin', R],
    igf: ['G_f', C],
    iset: ['\\{(x,y):y\\ge f(x)\\}', W],
    igset: ['\\lambda(a,f(a))+(1-\\lambda)(b,f(b))', Y],
    ifa: ['f(a)', G],
    ifb: ['f(b)', G],
    ifz: ['f(z)', G],
    ifx: ['f(x)', G],
    isq: ['x^2', G],
    ifmix: ['\\lambda f(a)+(1-\\lambda)f(b)', Y],
    it: ["f''(x)", G],
    it2: ["f''(x)=2", G],
    iqa: ['\\forall x', W],
    ilina: ["f'(z)(a-z)", C],
    ilinb: ["f'(z)(b-z)", C],
    ilin: ["f'(z)", C],
    iline: ['(\\lambda a+(1-\\lambda)b-z)', Y],
    ietaA: ['\\eta_a\\in[a,z]', M],
    ietaB: ['\\eta_b\\in[z,b]', M],
    isecA: ["f''(\\eta_a)", L],
    isecB: ["f''(\\eta_b)", L],
    isqa: ['(a-z)^2', L],
    isqb: ['(b-z)^2', L],
    ira: ['R_a', L],
    irb: ['R_b', L],
    ic: ['c', L],
    i12: ['\\tfrac12', Y],
    irsum: ['\\lambda R_a+(1-\\lambda)R_b', L],
    iPa: ['P(x=a)', W],
    iPb: ['P(x=b)', W],
    il: ['\\lambda', Y],
    ilb: ['1-\\lambda', Y],
    iex: ['\\mathbb E[x]', C],
    izmix: ['f(\\lambda a+(1-\\lambda)b)', G],
    ig: ['g', G],
    ing: ['-g', G],
    igx: ['g(x)', G],
    ilog: ['\\log(x)', G],
    inxsq: ['-x^2', G],
    igdd: ["g''(x)=-x^{-2}<0", G],
    ixd: ['x>0', W],
    ihx: ['h(x)', G],
    ihab: ['ax+b', G],
    ihdd: ["h''(x)=0", W]
  })
}
function dot(x, y, col, r = 11, a = 1) {
  if (a > 0) {
    disk(x, y, r * a + 2.5, K)
    disk(x, y, r * a, col)
  }
}
function path(fn, u, v, color, width, p = 1, steps = 145) {
  if (p <= 0) return
  c.beginPath()
  for (let i = 0; i <= steps; i++) c.lineTo(...fn(mix(u, v, (p * i) / steps)))
  stroke(color, width)
}
function dashed(x, y, u, v, col, a = 1) {
  scope(a, () => {
    c.setLineDash([11, 10])
    line(x, y, u, v, col, 3.2)
  })
}
// The circles, inward notch, and all chord positions follow t=3649–3700.
// Local coordinate system of the 376 px wide contact images.
const shape = [
  [
    [183, 138],
    [166, 103],
    [236, 65],
    [266, 104]
  ],
  [
    [266, 104],
    [290, 129],
    [269, 159],
    [245, 141]
  ],
  [
    [245, 141],
    [236, 133],
    [233, 120],
    [224, 119]
  ],
  [
    [224, 119],
    [209, 118],
    [214, 151],
    [198, 148]
  ],
  [
    [198, 148],
    [187, 147],
    [187, 145],
    [183, 138]
  ]
]
function notch(r) {
  const j = min(4, Math.floor(r * 5)),
    u = r * 5 - j,
    w = 1 - u
  const [a, b, c, d] = shape[j]
  return [0, 1].map(k => w * w * w * a[k] + 3 * w * w * u * b[k] + 3 * w * u * u * c[k] + u * u * u * d[k])
}
function sets(t) {
  const rr = E(t, 3648.39, 3650.02),
    n = E(t, 3652.04, 3653.64)
  const fail = E(t, 3692.97, 3695.36)
  const row0 = eq('iab comma ilam', 960, 94, 69, t, 3639.92, 3644.02, 1 - E(t, 3705.71, 3707.17))
  const row1 = eq('imix in iOm', 960, 218, 79, t, 3644.56, 3648.79)
  under(row0[0], t, 3667.17, 3682.55, R)
  frame(row1[0], t, 3678.52, 3682.57, R, 13)
  mark(row1[2], t, 3680.25, 3683.14, R)
  under(row0[0], t, 3690.91, 3696.91, R)
  const D = ([x, y]) => [1335 + (x - 227) * 6.9, 526 + (y - 118) * 6.9]
  const circle = x => [498 + 207 * cos(x), 522 + 207 * sin(x)]
  const shape2 = x => D(notch(x))
  for (let j = 0; j < 2; j++) {
    const fn = j ? shape2 : v => circle(-2.12 + v * tau),
      col = j ? O : C,
      u = j ? n : rr
    path(fn, 0, 1, col, 6.4, u, 252)
    if (u > 0.1)
      scope(0.2 * E(u, 0.4, 1), () => {
        c.beginPath()
        for (let k = 0; k <= 252; k++) c.lineTo(...fn(k / 252))
        c.closePath()
        c.fillStyle = col
        c.fill()
      })
  }
  note('Convex', 498, 812, 63, C, t, 3657.63, 3661.04)
  note('Non-convex', 1335, 812, 63, O, t, 3662, 3664.82)
  const p = E(t, 3675.88, 3677.59)
  const a = [393 + p * 176, 626 - p * 228],
    b = [548 + p * 36, 439 + p * 174]
  const u = 1 - E(t, 3682.83, 3684.51)
  scope(u, () => {
    const r = E(t, 3671.84, 3673.54)
    line(...a, mix(a[0], b[0], r), mix(a[1], b[1], r), Y, 6, r)
    dot(...a, W, 10, E(t, 3669.06, 3669.61))
    dot(...b, W, 10, E(t, 3670.57, 3671.31))
    put('ia', a[0] - 32 - 11 * p, a[1] + 6 + 20 * p, 49, t, 3669.5, 3670.2)
    put('ib', b[0] + 36, b[1] - 26, 49, t, 3670.91, 3671.61)
    const h = E(t, 3678.02, 3680.3)
    dot(mix(a[0], b[0], h), mix(a[1], b[1], h), Y, 8, win(t, 3678.02, 3681.78, 0.4))
  })
  const m = D([mix(200, 204, fail), mix(111, 135, fail)]),
    v = D([mix(226, 243, fail), mix(99, 130, fail)])
  const prog = E(t, 3687.86, 3689.22)
  line(...m, mix(m[0], v[0], prog), mix(m[1], v[1], prog), Y, 6, prog)
  dot(...m, W, 10, E(t, 3685.6, 3686.06))
  dot(...v, W, 10, E(t, 3687.17, 3687.66))
  put('ia', m[0] - 42, m[1] + 8, 50, t, 3685.63, 3686.27)
  put('ib', v[0] + 36, v[1] - 14, 49, t, 3687.17, 3687.89)
  if (fail > 0) {
    c.beginPath()
    for (let k = 0; k <= 252; k++) c.lineTo(...shape2(k / 252))
    c.closePath()
    c.rect(910, 248, 850, 500)
    c.save()
    c.clip('evenodd')
    line(...m, ...v, R, 8, fail)
    c.restore()
  }
}
function bowl(t, x = 544, s = 1, phase = true, offset = 0) {
  const p = (a, b) => (phase ? E(t, a, b) : 1)
  const at = (z, y = z * z) => [x + z * s * 324, 660 - s * 405 * y + offset]
  const a = -0.775,
    b = 0.66
  const l = at(a),
    r = at(b)
  let hull = p(3744.8, 3749.25)
  const h = p(3713.97, 3715.12),
    f = p(3718.94, 3722.86),
    ch = p(3771.43, 3773.88)
  const axis = 660 + offset + 40 * s
  line(x - 392 * s, axis, x - 392 * s + 784 * s * h, axis, M, 3.9, h)
  if (hull > 0) {
    scope(1, () => {
      c.beginPath()
      for (let k = 0; k <= 144; k++) c.lineTo(...at(-1 + (2 * k) / 144))
      c.closePath()
      c.clip()
      c.fillStyle = 'rgba(82,199,232,.27)'
      c.fillRect(x - 340 * s, axis - 470 * s, 680 * s * hull, 470 * s)
      for (let k = 0; k <= 54; k++) {
        const u = x + (-542 + k * 20) * s,
          pr = min(1, max(0, (hull * 54 - k) / 4))
        line(u, axis, u + 228 * pr * s, axis - 470 * s * pr, C, 3.2, 0.47 * pr)
      }
    })
  }
  path(z => at(z), -1, 1, G, 7, f)
  const z = -0.0575
  const q = at(z),
    frac = (z - a) / (b - a),
    hy = mix(l[1], r[1], frac)
  for (let [u, j, k, tm] of [
    [a, 'ia', W, 3726.84],
    [z, 'iz', P, 3724.83],
    [b, 'ib', W, 3728.43]
  ]) {
    let X = at(u)[0]
    line(X, axis - 14, X, axis + 14, k, 4.1, p(tm, tm + 0.69))
    put(j, X, axis + 55 * s, 57 * s, t, phase ? tm + 0.4 : 0, phase ? tm + 1.27 : 1)
  }
  for (let [pt, start] of [
    [l, 3763.23],
    [r, 3765.65]
  ]) {
    const u = p(start, start + 0.83)
    dashed(pt[0], axis - 16, ...pt, M, u)
    dot(...pt, Y, 12, u)
  }
  line(...l, mix(l[0], r[0], ch), mix(l[1], r[1], ch), Y, 6.1, ch)
  const gap = p(3777.18, 3779.73)
  line(...q, q[0], mix(q[1], hy, gap), P, 5.3, gap)
  dot(...q, G, 10, gap)
  dot(q[0], hy, Y, 10, gap)
  const x2 = E(t, 3811.27, 3812.16)
  if (phase) {
    put('ifz', x - 281 * s, 191 + offset, 60 * s, t, 3731.2, 3732.77, 1 - E(t, 3734.15, 3734.96))
    put('ifx', x - 281 * s, 191 + offset, 60 * s, t, 3734.96, 3737.15, 1 - x2)
    put('isq', x - 281 * s, 191 + offset, 66 * s, t, 3812.14, 3814.32)
  }
}
function quartic(t) {
  // The quartic later displayed at 3918 s, recentered so x = 1/2 is central.
  const fn = v => [1395 + 380 * v, 650 - 195 * (4 * v * v - 1) ** 2]
  const u = E(t, 3819.02, 3820.89)
  line(991, 700, 991 + 813 * u, 700, M, 4, u)
  path(fn, -0.79, 0.79, R, 7, E(t, 3820.23, 3823.42))
  const a = fn(-0.431),
    b = fn(0.431),
    q = E(t, 3826.75, 3829.99)
  line(...a, mix(a[0], b[0], q), a[1], Y, 6.6, q)
  dot(...a, Y, 10, E(t, 3826.32, 3826.91))
  dot(...b, Y, 10, E(t, 3829.1, 3829.92))
  note('Non-convex', 1395, 219, 61, R, t, 3831.24, 3834.58)
  if (t > 3841.01) {
    const z = mix(-0.213, 0.3, E(t, 3843.37, 3846.74)),
      pt = fn(z)
    let f = E(t, 3841.41, 3843.21)
    line(...pt, pt[0], a[1], P, 5.4, f)
    dot(...pt, R, 11, f)
    dot(pt[0], a[1], Y, 11, f)
    put('iz', pt[0], 755, 57, t, 3842.6, 3843.82)
  }
}
function functions(t) {
  const g = eq('igf eq iset', 960, 85, 69, t, 3706.95, 3709.73, 1 - E(t, 3853.82, 3855.32))
  under(g[2], t, 3750.44, 3755.41, C)
  under(g[2], t, 3805.64, 3811.15, C)
  const b = E(t, 3758.08, 3762.38)
  bowl(t, mix(960, 507, b), 1)
  per(t, 3759.96, 3819.67, () => {
    const a = eq('iz eq imix', 1394, 298, 66, t, 3759.96, 3764.55)
    const r = eq('igset in igf', 1394, 478, 58, t, 3782.91, 3785.94, 1, 889)
    const d = eq('ifmix ge ifz', 1394, 667, 65, t, 3787.05, 3789.69, 1, 885)
    under(r[0], t, 3794.33, 3796.93, Y)
    enclose(d[2], t, 3797.59, 3801.43, G, 2.8, 13, 23, 0)
    under(r[2], t, 3801.66, 3805.76, C)
  })
  quartic(t)
}
function opening(t) {
  if (t < 3573.09) scope(1 - E(t, 3570.72, 3573.06), cycle.bind(null, t))
  const q = E(t, 3576.41, 3579.98)
  per(t, 3570.96, 3590.87, () => {
    eq(intro, 960, 420 - 255 * q, 102 - 15 * q, t, 3572.19, 3576.28)
    scope(q, () => bowl(t, 960, 0.38 + 0.62 * q, false))
    enclose(row(intro, 960, 165, 87)[1], t, 3583.51, 3587.51, Y, 4, 15, 29)
  })
  per(t, 3590.35, 3599.12, () => {
    cycle(t)
    for (let k = 0; k < 2; k++) {
      let a = 3590.28 + 1.93 * k
      under(row('estep', 479, 348, 87)[0], t, a, a + 1.19, G)
      under(row('mstep', 1431, 348, 87)[0], t, a + 0.93, a + 2.19, Y)
    }
  })
  const r = E(t, 3598.88, 3601.32)
  per(t, 3595.73, 3613.24, () => {
    const settle = E(t, 3603.31, 3604.75),
      part = row('iL eq iel', 960, 644, 74)
    put(
      'iL',
      mix(960, part[0].x, settle),
      mix(134 + 510 * r, 644, settle),
      mix(82, part[0].s, settle),
      t,
      3595.73,
      3598.34
    )
    eq(kms.loss, 960, 280, 76, t, 3601.47, 3604.33, 1, 1560)
    render(part.slice(1), t, 3604.67, 3608.26)
  })
  per(
    t,
    3611.74,
    3641.28,
    () => {
      const v = E(t, 3629.8, 3633.3)
      const a = en(intro, 960, 433 - 272 * v, 102 - 14 * v, t, [3612.3, 3615.1, 3616.19], [2.85, 1.21, 2.87])
      under(a[0], t, 3615.08, 3618.21, G)
      under(a[2], t, 3618.72, 3623.31, G)
      scope(v, () => bowl(t, 960, 0.38 + 0.62 * v, false))
      under(a[1], t, 3630.01, 3634.24, Y)
    },
    1.3
  )
}
function taylor(t, review = false) {
  const ret = review
  const p = ret ? 1 : E(t, 3866.12, 3870.95)
  const drop = E(t, 3857, 3860.71)
  const prop = E(t, 3874.69, 3878.21) * (1 - E(t, 3887.27, 3889.05))
  const condition = eq(
    'iqa it ge zero',
    960,
    91 + 328 * drop * (1 - p),
    90 - 24 * p,
    t,
    3854.73,
    3861.6,
    ret && t < 3930.02 ? 0 : 1 - prop
  )
  if (prop > 0) {
    eq('ira iprop isecA isqa', 556, 86, 56, t, 3876.09, 3879.1, prop)
    const sq = eq('irb iprop isecB isqb', 1364, 86, 56, t, 3876.09, 3879.1, prop)
    enclose(sq[3], t, 3883.61, 3887.08, R, 2.8, 11, 17, 0)
  }
  under(condition[1], t, 3863.15, 3868.13, R)
  const r = ret ? E(t, 3979.66, 3982.91) : 0
  const de = ret ? E(t, 3974.71, 3978.97) : 0

  const x = 960,
    w = 1460
  const names = ['ifa eq ifz plus ilina plus ira', 'ifb eq ifz plus ilinb plus irb']
  for (let j = 0; j < 2; j++) {
    const y = 235 + j * 139
    const a = row(names[j], x, y, 70, w)
    const b = row(names[j].slice(0, -3) + (j ? 'i12 isecB isqb' : 'i12 isecA isqa'), x, y, 66, 1575)
    const st = 3871.04 + 2.74 * j
    const list = []
    for (let i = 0; i < 6; i++) {
      const u = a[i],
        v = b[i]
      const off = st + i * 0.32
      list.push(put(u.k, mix(u.x, v.x, r), mix(u.y, v.y, r), mix(u.s, v.s, r), t, off, off + 0.92))
    }
    const u = a[6],
      v = b[6]
    put(u.k, mix(u.x, v.x, r), u.y, u.s, t, st + 1.96, st + 3.12, 1 - E(t, 3981.94, 3982.98))
    render(b.slice(7), t, 3983.46, 3985.62, r)
    item(b[6], t, 3982.9, 3984.61)
    enclose(b[6], t, 3983.95 + j * 0.5, 3989.62, R, 3.3, 10, 21, 0)
    enclose(b[7], t, 3991.73 + j * 0.8, 3996.42, R, 3.3, 10, 17, 0)
    under(b[6], t, 3996.29 + j * 0.63, 4001.01, Y)
    under(list[2], t, 3938.37 + j * 0.19, 3943.13, G)
    under(list[4], t, 3945.87 + j * 0.87, 3955.52, R)
    mark(a[6], t, 3882.12 + j * 0.41, 3886.82, L, 13)
    mark(a[6], t, 3974.15 + j * 0.34, 3978.89, L, 14)
  }
  scope(1 - de, () => {
    const lin = eq('ilin iline eq zero', 960, 516, 62, t, 3876.26, 3879.19)
    under(lin[1], t, 3948.1, 3955.78, R)
    enclose(lin[0], t, 3951.15, 3955.32, R, 3, 13, 21, 0)
  })
  // During the question only the cancellation line gives way. Retain +c
  // and its definition while the lecturer points to the two remainders.
  const visible = ret ? 1 - E(t, 4007.93, 4008.33) : 1 - E(t, 3887.07, 3887.36)
  const f = eq('ifmix eq ifz plus ic', 960, 656 + 6 * de, 69 + de, t, 3878.51, 3881.74, visible)
  const tail = eq('ic eq irsum ge zero', 960, 789 + 3 * de, 60, t, 3880.98, 3884.42)
  under(bounds(tail, 3), t, 3882.63, 3886.67, R)
  under(f[0], t, 3956.43, 3963.68, Y)
  enclose(f[2], t, 3965.34, 3973.59, G, 9, 12, 27)
  mark(f[4], t, 3968.15, 3973.26, R, 11)
  under(bounds(f), t, 3971.14, 3974.65, R)
  if (ret && de > 0) eq('ietaA comma ietaB', 960, 511, 61, t, 3988.94, 3992.06)
}
function positive(t) {
  const p = E(t, 3916.22, 3919.02)
  const q = E(t, 3926.88, 3928.95),
    a = eq('iqa it gt zero', 960, 230 - 139 * q, 86 - 20 * q, t, 3913.05, 3917.16, t >= 3929.25 ? 0 : 1)
  const d = eq('ifx eq isq', 960, 462, 86, t, 3916.42, 3918.63, 1 - q)
  const r = eq('it2 gt zero', 960, 666, 87, t, 3918.59, 3920.77, 1 - q)
  under(a[2], t, 3918.05, 3922.21, Y)
}
function chord(t, late = false) {
  const q = late ? E(t, 4023.11, 4025.6) : 0
  const x = mix(490, 960, q)
  scope((1 - q) * E(t, late ? 4010.59 : 3889.38, late ? 4011.68 : 3890.71), () => bowl(t, 490, 1, false))
  let u = late ? 4008.69 : 3888.09
  const a = eq('iz eq imix', 1410, 256, 64, t, u, u + 2.15, 1 - q, 841)
  const f = eq(
    'ifmix eq ifz plus ic',
    1410,
    452,
    66,
    t,
    0,
    1,
    (late && t >= 4023.11 ? 0 : 1 - q) * E(t, u + 2.46, u + 2.81),
    862
  )
  const i = eq('ic ge zero', 1410, 613, 69, t, u + 3.91, u + 5.62, 1 - q)
  mark(f[4], t, 4016.46, 4021.56, L, 15)
  under(f[0], t, 4011.94, 4015.88, Y)
  under(bounds(i), t, 3895.16, 3899.48, Y)
  const z = -0.0575,
    pt = [490 + 324 * z, 660 - 405 * z * z],
    hy = 660 - (405 * (0.775 ** 2 + 0.66 ** 2)) / 2
  put('ic', pt[0] - 43, (pt[1] + hy) / 2, 53, t, u + 3.8, u + 5.32, 1 - q)
  if (late && t >= 4023.11) {
    const dst = row('ifmix ge ifz', 960, 443, 91),
      p = E(t, 4023.73, 4026.63)
    for (const k of [0, 2]) move(f[k], dst[k], p)
    for (const k of [1, 3, 4]) item(f[k], t, 0, 1, 1 - E(t, 4023.11, 4024.12))
    const g = dst[1]
    item(
      { ...g, x: mix(f[1].x, g.x, p), y: mix(f[1].y, g.y, p), s: mix(f[1].s, g.s, p) },
      t,
      4024.16,
      4025.64
    )
  }
}
function jensen(t) {
  const j = E(t, 4039.14, 4043.25),
    n = E(t, 4096.51, 4099.91)

  const opening = E(t, 4027.75, 4030.58)
  scope(1 - E(t, 4036.62, 4039.3), () => eq('ifmix ge ifz', 960, 443 - 214 * opening, 91 - 19 * opening))
  const a = en(
    intro,
    960,
    443 - 322 * (j - n),
    105 - 22 * (j - n),
    t,
    [4029.67, 4035.48, 4036.56],
    [4.45, 0.92, 1.76]
  )
  under(a[0], t, 4034.32, 4039.45, R)
  under(a[2], t, 4036.82, 4040.14, R)
  scope(1 - E(t, 4094.99, 4097.27), () => {
    const p = en('iPa eq il', 550, 304, 71, t, [4045.18, 4047.28, 4047.49], [1.81, 0.61, 1.24])
    const q = en('iPb eq ilb', 1370, 304, 71, t, [4049.22, 4050.28, 4050.64], [1.17, 0.79, 1.41])
    under(p[2], t, 4047.93, 4055.11, R)
    under(q[2], t, 4051.52, 4055.64, R)
    const linez = eq('iex eq imix eq iz', 960, 472, 67, t, 4052.54, 4056.04)
    under(linez[2], t, 4054.81, 4059.03, Y)
    const u = eq('ifE eq izmix eq ifz', 960, 633, 67, t, 4058.62, 4061.68)
    const v = eq('iEf eq ifmix', 960, 787, 68, t, 4061.83, 4064.03)
    under(u[4], t, 4059.94, 4064.88, G)
    under(v[2], t, 4064.62, 4069.44, Y)
    under(a[1], t, 4068.36, 4073.03, Y)
    for (let [k, st] of [
      [p, 4073.84],
      [q, 4074.83]
    ])
      under(k[0], t, st, 4078.69, R)
    const st = E(t, 4091.44, 4092.94)
    scope(win(t, 4091.44, 4096.28, 0.56), () => {
      const xx = 1623
      path(
        v =>
          v < 0.22
            ? [xx + (57 * v) / 0.22, 577]
            : v < 0.78
              ? [xx + 57, 577 + (271 * (v - 0.22)) / 0.56]
              : [xx + (57 * (1 - v)) / 0.22, 848],
        0,
        1,
        R,
        4.4,
        st
      )
    })
  })
  under(a[1], t, 4093.2, 4096.51, Y)
  under(a[2], t, 4097.19, 4101.98, G)
}
function concave(t) {
  const init = E(t, 4109.53, 4112.61),
    second = E(t, 4134.91, 4137.79),
    linear = E(t, 4142.1, 4144.81)
  const out = E(t, 4159.94, 4162.84)
  const scale = 1 - 0.23 * init
  scope(1 - E(t, 4115.91, 4118.27), () => {
    let x = mix(957, 1401, init)
    put('ig', x - 222 * scale, 312, 98 * scale, t, 4103.97, 4105.44)
    put('ing', x - 222 * scale, 527, 98 * scale, t, 4106.13, 4107.61)
    note('Concave', x + 70 * scale, 312, 75 * scale, G, t, 4105.09, 4106.77)
    note('Convex', x + 70 * scale, 527, 75 * scale, G, t, 4107.21, 4108.68)
  })
  scope(1 - out, () => {
    const first = [135, 669],
      length = 809,
      bound = 740
    line(111, bound, 111 + 859 * E(t, 4110.87, 4112.32), bound, M, 4.2, E(t, 4110.87, 4111.53))
    const pos = v => [first[0] + v * length, first[1] - mix(156 * log(1 + 17 * v), 414 * v, linear)]
    path(pos, 0, 1, G, 7, E(t, 4112.39, 4115.46))
    let aa = 0.029,
      bb = 0.648,
      dd = E(t, 4121.68, 4124.61)
    const a = pos(aa),
      b = pos(bb),
      m = pos((aa + bb) / 2),
      y = (a[1] + b[1]) / 2
    line(...a, mix(a[0], b[0], dd), mix(a[1], b[1], dd), Y, 6, dd)
    dot(...a, Y, 10, dd)
    dot(...b, Y, 10, dd)
    const pp = E(t, 4135.48, 4137.73)
    line(...m, m[0], mix(m[1], y, pp), P, 5.4, pp)
    dot(...m, G, 10, pp)
    dot(m[0], y, Y, 10, pp)
    put('inxsq', 1404, 128, 68, t, 4115.33, 4116.88, 1 - E(t, 4117.84, 4119.24))
    scope(1 - E(linear, 0, 0.38), () => {
      const g = eq('igx eq ilog', 1404, 245, 78, t, 4117.93, 4120.32)
      under(g[2], t, 4121.72, 4130.22, C)
      eq('igdd', 1404, 409, 70, t, 4127.84, 4131.73)
      eq('ixd', 1404, 525, 64, t, 4131.25, 4133.53)
    })
    eq('ihx eq ihab', 1404, 245, 78, t, 4143.23, 4144.81, E(linear, 0.36, 0.54))
    eq('ihdd', 1404, 442, 82, t, 4144.33, 4146.81, linear * (1 - E(t, 4159.94, 4161.19)))
    const r = eq('iEh eq ihE', 1404, 667, 83, t, 4149.32, 4152.32, 1 - E(t, 4157.98, 4159.84), 790)
    under(r[1], t, 4152.45, 4155.81, Y)
  })
  const r = eq(
    end,
    mix(1404, 960, out),
    mix(667, 440, out),
    mix(83, 112, out),
    t,
    4135.68,
    4139.1,
    1 - E(t, 4147.69, 4149.57) + out,
    mix(790, 1700, out)
  )
  under(bounds(r), t, 4137.92, 4141.63, C)
}
function blend(t, late) {
  const a = late ? 4007.93 : 3887.07,
    b = (late ? 4008.69 : 3888.09) + 2.81
  if (t <= a || t >= b) return
  const from = row('ifmix eq ifz plus ic', 960, late ? 662 : 656, late ? 70 : 69)
  const to = row('ifmix eq ifz plus ic', 1410, 452, 66, 862)
  const p = E(t, a + 1.38, b - 0.42)
  for (let i = 0; i < from.length; i++) move(from[i], to[i], p, 0, win(t, a, b, 0.31))
}
function draw(t) {
  if (t < 3641.3) opening(t)
  per(t, 3639.14, 3708.41, () => sets(t), 1.31)
  per(t, 3706.2, 3857.57, () => functions(t), 1.48)
  per(t, 3851.29, 3888.84, () => taylor(t), 0.9)
  blend(t, false)
  per(t, 3888.86, 3914.03, () => chord(t), 1.14)
  per(t, 3913.39, 3930.02, () => positive(t), 0.6)
  per(t, 3929.25, 4009.43, () => taylor(t, true), 0.71)
  if (t >= 3929.25 && t < 3930.02) {
    const src = row('iqa it gt zero', 960, 91, 66),
      dst = row('iqa it ge zero', 960, 91, 66),
      p = E(t, 3929.25, 3930.02)
    for (const k of [0, 1, 3]) move(src[k], dst[k], p)
    item(src[2], t, 0, 1, 1 - E(p, 0, 0.4))
    item(dst[2], t, 3929.62, 3930.02)
  }
  blend(t, true)
  if (t < 4026.99) per(t, 4009.44, 4027.66, () => chord(t, true), 0.67)
  else per(t, 4026.32, 4104.97, () => jensen(t), 0.67)
  if (t > 4103.71) concave(t)
}
module.exports = { init, draw }
