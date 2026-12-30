'use strict'
const {
  c,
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
  T,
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
  cross,
  loop,
  plot,
  curve,
  tip,
  data,
  scheduled,
  dot,
  dash,
  point,
  pc,
  vec,
  project,
  orth,
  objectives,
  projection,
  maxSeq,
  minSeq
} = require('./pca.cjs')
const h = require('./h.cjs')
const { sin, cos, PI, hypot, max, min, sqrt, abs, pow } = Math
async function init() {
  await h.init()
  await load({
    ir: ['\\left\\lVert x-\\sum_{i=1}^k\\alpha_i u_i\\right\\rVert', L],
    im: ['\\mu_j', Y, 0.07],
    is: ['\\sigma_j', L, 0.07],
    iv: ['\\sigma_j^2', L],
    idif: ['x_j^{(i)}-\\mu_j', C],
    iz: ['\\dfrac{x_j^{(i)}-\\mu_j}{\\sigma_j}', C],
    iss: ['(x_j^{(i)}-\\mu_j)^2', C],
    ieps: ['\\varepsilon', L],
    iA: ['A', W],
    iAT: ['A^\\top', W, -0.11],
    iU: ['U', G],
    iUT: ['U^\\top', G, -0.11],
    iI: ['I', W],
    idim: ['\\mathbb R^{d\\times d}', W, -0.12],
    iL: ['\\Lambda', Y],
    iCov: ['\\Sigma', W],
    iL1: ['\\lambda_1', R, 0.035],
    iL2: ['\\lambda_2', B, 0.035],
    iLd: ['\\lambda_d', Y, 0.035],
    iLi: ['\\lambda_i', Y, 0.035],
    iCols: ['[\\,u_1,\\ldots,u_d\\,]', G],
    iE: ['e_i', C, 0.08],
    iLii: ['\\Lambda_{ii}', Y, 0.055],
    iMatrix: ['\\begin{bmatrix}\\lambda_1 & & 0\\\\ &\\ddots&\\\\0&&\\lambda_d\\end{bmatrix}', Y],
    iQ: ['?', W],
    iStart: ['\\lambda_1=\\lambda_2=1', W],
    iEnd1: ['\\lambda_1=3.56', R],
    iEnd2: ['\\lambda_2=0.44', B],
    iNorm: ['\\lVert x\\rVert=1', C],
    iSig: ['\\Sigma x', Y],
    iJ: ['j', W],
    iY: ['y', W],
    imiss: ['x_j^{(i)}', C],
    iest: ['\\widehat{x}_j^{(i)}', Y],
    iVec: ['\\ldots', M],
    iRest: ['x_1^{(i)},\\ldots,', C],
    iRest2: [',\\ldots,x_d^{(i)}', C],
    ift: ['\\mathrm{ft/gal}', Y],
    imi: ['\\mathrm{mi/gal}', C],
    iFive: ['\\times\\,5{,}000', Y],
    iN: ['\\lVert u\\rVert=1', G],
    iProj: ['(u\\cdot x^{(i)})u', Y],
    iX: ['x_j', C],
    iOrth: ['u_i\\cdot u_j', G],
    iV: ['\\operatorname{Var}', W]
  })
}
const res = pc(data.res)
function over(t) {
  const z = E(t, 3706.12, 3708.59)
  scope(1 - E(t, 3714.89, 3717.73), () => {
    h.higher(t)
    const pos = row('parg hres', 1381, 468, 64, 874)[1]
    frame(pos, t, 3706.38, 3714.82, L, 13)
    note('residual', 628, 144, 61, L, t, 3706.82, 3708.76)
    const theta = -0.657 + 1.15 + 0.59 + 0.64,
      beta = 0.77 + 0.285 + 0.085 - 0.32
    const x = 512 + 104 * cos(theta) - 92 * sin(theta),
      y = 486 + (104 * sin(theta) + 92 * cos(theta)) * cos(beta)
    if (z > 0) {
      const dest = [x + 8, y - 111 * sin(beta)]
      arrow(769, 147, ...point([769, 147], dest, z), L, 3.7, z, 13)
    }
    const k = E(t, 3709.18, 3711.84)
    line(x, y - 222 * sin(beta), x, y - 222 * sin(beta) * (1 - k), L, 5.3, k)
  })
}
// For any direction the two lengths add to the same total scatter.
// The plotted mean is taken from the lecture's visible point centres.
function variance(t, x, y, w, theta, begin) {
  const v = cos(theta) ** 2 * res.lambda[0] + sin(theta) ** 2 * res.lambda[1]
  const share = v / (res.lambda[0] + res.lambda[1]),
    x0 = x - w / 2
  const a = E(t, begin, begin + 1.47),
    b = E(t, begin + 1.62, begin + 3.25)
  note('Projected variance', x, y - 118, 46, Y, t, begin, begin + 1.41)
  note('Mean squared residual', x, y + 46, 46, L, t, begin + 1.62, begin + 3.25)
  for (let [r, u, f, col] of [
    [-53, share, a, Y],
    [111, 1 - share, b, L]
  ]) {
    line(x0, y + r, x0 + w * f, y + r, M, 2.6, f)
    line(x0, y + r, x0 + w * u * f, y + r, col, 13, f)
    dot(x0 + w * u * f, y + r, col, 9, f)
  }
}
function scatter(t) {
  const small = E(t, 3725.34, 3728.81),
    down = E(t, 3740.65, 3744.26)
  const x = 960 - 368 * small,
    y = 432 - 34 * small + 77 * down,
    s = 0.925 - 0.312 * small
  const theta =
    0.735 * E(t, 3729.82, 3732.77) -
    0.735 * E(t, 3732.98, 3737.63) +
    0.918 * E(t, 3746.7, 3749.2) -
    1.19 * E(t, 3756.15, 3760.92) +
    0.272 * E(t, 3760.94, 3764.42)
  scope(1 - E(t, 3766.13, 3767.81), () => {
    const orig = data.res.map(([a, b]) => [x + (a - 476) * s * 1.97, y + (b - 229) * s * 1.97])
    const q = [x - 9.50525 * s, y + 54.47 * s]
    const scale = 1.97 * s,
      ax = x - 410 * scale,
      ay = y + 190 * scale
    scope(win(t, 3716.24, 3726.92, 0.6), () => {
      axes(t, ax, ay, 805 * scale, 393 * scale, 3716.25, 3717.74)
      put('px1', ax + 810 * scale, ay + 52, 50, t, 3717.42, 3718.34)
      put('px2', ax - 36, ay - 384 * scale, 50, t, 3717.89, 3718.76)
    })
    const r = E(t, 3719.12, 3720.86),
      p = E(t, 3720.75, 3722.29)
    const d = [cos(res.theta + theta), sin(res.theta + theta)],
      l = vec(q, d, -804 * s),
      rr = vec(q, d, 790 * s)
    line(...l, ...point(l, rr, r), G, 6 * s, r)
    for (let [i, pt] of orig.entries()) {
      const target = project(pt, q, d)
      line(...pt, ...point(pt, target, p), L, 3.8 * s, p)
      dot(...pt, C, 9.6 * s, E(t, 3717.27 + i * 0.023, 3717.95 + i * 0.023))
    }
    for (let pt of orig) dot(...project(pt, q, d), Y, 7.7 * s, p)
    put('pu', rr[0] + 24, rr[1] - 24, 56, t, 3720.34, 3721.27)
    let p1 = orig[34],
      p2 = project(p1, q, d)
    const e = E(t, 3721.24, 3721.96)
    line(...p1, ...point(p1, p2, e), R, 6, win(t, 3721.21, 3727.33, 0.53))
    orth(p2, d, [d[1], -d[0]], 21, win(t, 3722.23, 3727.31, 0.72))
    const z = E(t, 3723.02, 3724.51)
    line(...l, ...point(l, rr, z), R, 5, win(t, 3723.02, 3727.47, 0.6))
    if (t > 3728.06) variance(t, 1490, 411 + 80 * down, 563, theta, 3728.06)
  })
}
const carModel = pc(data.cars)
function feet(t) {
  const z = E(t, 3770.83, 3775.61) - E(t, 3778.73, 3781.54)
  const m = pow(5000, z)
  const pts = data.cars.map(([x, y]) => [(x - carModel.mu[0]) * m, y - carModel.mu[1]])
  const p = pc(pts)
  const o = [954, 543]
  const r = 1.13 / m
  const fit = pts.map(([x, y]) => [o[0] + r * x, o[1] + r * y])
  const d = p.u
  const len = 416
  line(o[0] - len, o[1], o[0] + len, o[1], M, 3.4)
  line(o[0], o[1] - 289, o[0], o[1] + 295, M, 3.4)
  for (let pt of fit) dot(...pt, C, 9.6)
  const u = vec(o, d, -353),
    v = vec(o, d, 353)
  arrow(...u, ...v, G, 5.3, 1, 17)
  put('pu', v[0] + 27, v[1] - 28, 52)
  put('imi', 764, 269, 51, t, 3769.6, 3770.77)
  put('ift', 1466, 564, 53, t, 3769.78, 3771.35)
  put('iFive', 1471, 677, 65, t, 3772.12, 3774.42, 1 - E(t, 3778.88, 3780.51))
}
function projectors(t) {
  if (t < 3769) scatter(t)
  per(t, 3767.61, 3782.63, () => feet(t), 1.25)
  const snap = E(t, 3782.27, 3785.18),
    k = E(t, 3789.76, 3793.68)
  const ask = E(t, 3803.27, 3807.03)
  const above = row(maxSeq, 960, mix(120, 437, snap) - 174 * k - 84 * ask, 70 + 17 * snap - 20 * ask, 1538)
  above[0].x -= 21 * win(t, 3746.88, 3756.43, 0.76)
  const starts = [3743.17, 3745.48, 3747.41, 3750.89],
    stops = [3746.33, 3747.51, 3750.31, 3754.22]
  for (let [i, key] of above.entries()) item(key, t, starts[i], stops[i])
  frame(above[0], t, 3747.66, 3755.63, R, 11)
  under(bounds(above, 1), t, 3750.76, 3755.63, R)
  under(bounds(above, 1), t, 3783.74, 3789.84, R)
  eq(minSeq, 960, 602 + 75 * ask, 81 - 16 * ask, t, 3792.21, 3797.96, 1, 1540)
}
function matrix(t) {
  const q = E(t, 3827.87, 3831.78),
    k = E(t, 3835.08, 3838.35),
    g = E(t, 3848.24, 3851.97)
  const cond = row('iAT eq iA', 960 - 351 * q - 22 * k, 420 - 243 * q - 114 * k, 107 - 29 * q - 19 * k)
  const shift = E(t, 3815.32, 3817.67)
  if (shift < 1) move(row('iA', 960, 428, 103)[0], cond[2], shift)
  else item(cond[2])
  render(cond.slice(0, 2), t, 3816.44, 3818.72)
  const square = eq('iA in idim', 1339, 177 - 114 * k, 79 - 20 * k, t, 3827.04, 3829.79)
  const c = eq('iU comma iL in idim', 960, 481 - 82 * k, 88, t, 3830.77, 3834.78, 1 - k)
  const form = scheduled(
    'iU iL iUT eq iA',
    960 - 449 * g,
    357 - 115 * g,
    94 - 9 * g,
    t,
    [3838.26, 3839.07, 3839.87, 3840.69, 3841.14],
    [1, 1, 1, 0.72, 0.84],
    t >= 3870.34 ? 0 : 1
  )
  under(bounds(form, 0, 2), t, 3840.65, 3844.22, R)
  const ortho = eq('iU iUT eq iI', 960 - 449 * g, 544 - 100 * g, 81 - 11 * g, t, 3843.35, 3845.58)
  mark(bounds(ortho), t, 3844.26, 3849.75, R, 30)
  const cols = eq('iU eq iCols', 596 - 81 * g, 727 - 104 * g, 58, t, 3845.83, 3848.23)
  const dotp = eq(
    'iOrth eq pdelta',
    1360 - 849 * g,
    727 + 48 * g,
    61,
    t,
    3847.07,
    3849.01,
    1 - win(t, 3848.65, 3852.48, 0.96)
  )
  const diag = eq('iL eq iMatrix', 1360, 372, 69, t, 3849.95, 3855.49, 1, 804)
  under(diag[0], t, 3851.04, 3855.87, R)
  const entry = row('iLii eq iLi', 1360, 616, 67)
  entry[2].x += 12
  render(entry, t, 3857.28, 3859.65)
  mark(entry[2], t, 3859.81, 3862.65, Y)
  const vals = eq('iL1 ge iL2 ge dots ge iLd', 1360, 768, 57, t, 3862.52, 3864.55, 1, 841)
  frame(bounds(vals), t, 3863.77, 3869.42, R, 11)
  under(vals[0], t, 3866.26, 3870.96, R)
}
function math(t) {
  const s = E(t, 3870.34, 3874.35),
    z = E(t, 3880.32, 3883.13)
  const form0 = row('iU iL iUT eq iA', 511, 242, 85)
  const form1 = row('iU iL iUT eq iA', 960, 201, 96)
  const form2 = row('iU iL iUT eq iA', 524, 136, 68)
  const form = form1.map((p, i) => (s < 1 ? move(form0[i], p, s) : move(p, form2[i], z)))
  const pair = scheduled(
    'pui comma iLi',
    960 + 392 * z,
    536 - 402 * z,
    103 - 25 * z,
    t,
    [3875.77, 3877.71, 3879.32],
    [1.68, 0.47, 1.15]
  )
  under(pair[0], t, 3877.81, 3883.09, R)
  under(pair[2], t, 3879.43, 3883.47, R)
  const source = row('iA pui eq iU iL iUT pui', 960, 362, 81)
  source.forEach((v, i) => (v.x += i < 5 ? -10 : 12))
  const derived = row('eq iU iL iE eq iLi iU iE eq iLi pui', 960, 571, 78)
  // Reserve space for the selected eigenvalue before copying it down.
  derived.forEach(
    (v, i) => (v.x += i < 2 ? -43 : i < 4 ? -29 : i === 4 ? -13 : i === 5 ? -2 : i < 9 ? 19 : 32)
  )
  const main = row('iA pui eq iLi pui', 960, 771, 83)
  const start = E(t, 3882.76, 3885.94)
  const rear = E(t, 3884.83, 3886.66)
  render(source.slice(0, 3), t, 3881.68, 3884.19)
  if (start > 0) {
    for (let j = 0; j < 3; j++) {
      const p = form2[j],
        goal = source[j + 3]
      put(
        p.k,
        mix(p.x, goal.x, E(start, 0.18, 0.87)),
        mix(p.y, goal.y, start) - 140 * start * (1 - start),
        mix(p.s, goal.s, start),
        1,
        -1,
        0,
        E(start, 0.38, 0.78)
      )
    }
  }
  if (rear > 0) move(source[1], source[6], rear, 119, E(rear, 0.21, 0.73))
  frame(bounds(source, 5), t, 3886.02, 3891.73, R, 12)
  const shrink = E(t, 3887.61, 3889.78)
  if (shrink > 0) {
    for (let j = 0; j < 3; j++) move(source[j + 2], derived[j], shrink, 0, E(shrink, 0.41, 0.75))
    item(derived[3], t, 3889.35, 3890.03)
  }
  const shift = E(t, 3890.83, 3893.02)
  if (shift > 0) {
    for (let [i, j] of [
      [0, 4],
      [1, 6],
      [3, 7]
    ])
      move(derived[i], derived[j], shift, i === 0 ? 171 : 151, E(shift, 0.19, 0.41))
    item(derived[5], t, 3892.71, 3893.69)
  }
  frame(bounds(derived, 2, 3), t, 3890.01, 3894.32, R, 9)
  mark(derived[5], t, 3893.47, 3896.92, R, 12)
  const collapse = E(t, 3895.84, 3897.61)
  if (collapse > 0) {
    move(derived[4], derived[8], collapse, 141, E(collapse, 0.24, 0.58))
    move(derived[5], derived[9], collapse, 141, E(collapse, 0.24, 0.58))
    item(derived[10], t, 3897.47, 3898.79)
  }
  mark(bounds(derived, 9), t, 3898.1, 3902.32, R, 22)
  const answer = E(t, 3899.71, 3901.78)
  if (answer > 0) {
    render(main.slice(0, 3), t, 3899.71, 3901.15)
    for (let i = 3; i < 5; i++) move(derived[i + 6], main[i], answer, 37, answer)
  }
  frame(bounds(main), t, 3901.98, 3907.66, Y, 15)
}
// The plot at 3925 s reports 3.56 and 0.44.  Its two directions are
// orthogonal. Interpolating the eigenvalues applies ((1-s)I+s Sigma) to
// every point of the same circle, retaining its angular parameter.
function transform(t) {
  const R0 = 154,
    base = E(t, 3915.69, 3919.21),
    copy = E(t, 3919.91, 3923.67)
  const k = E(t, 3924.11, 3929.78)
  const [[lambda1, x, y], [lambda2]] = data.ellipse
  const angle = Math.atan2(-y, x)
  const p = E(t, 3918.64, 3920.65)
  const o = [960 - 588 * p, 401],
    dest = [1292, 401],
    q = point(o, dest, copy)
  const a = mix(1, lambda1, k),
    b = mix(1, lambda2, k)
  const d = [cos(angle), sin(angle)],
    e = [sin(angle), -cos(angle)]
  function axes(origin, w, h, col, f) {
    if (f <= 0) return
    let [x, y] = origin
    line(x - w * f, y, x + w * f, y, col, 2.7, f)
    line(x, y - h * f, x, y + h * f, col, 2.7, f)
    for (let i = -3; i <= 3; i++)
      if (i) {
        if (abs(i) * R0 < w) line(x + i * R0, y - 6, x + i * R0, y + 6, col, 2.5, f)
        if (abs(i) * R0 < h) line(x - 6, y + i * R0, x + 6, y + i * R0, col, 2.5, f)
      }
  }
  function circle(o, a, b, v, color) {
    if (!v) return
    c.beginPath()
    c.ellipse(...o, R0 * a, R0 * b, angle, 0, PI * 2 * v)
    stroke(color, 6)
  }
  axes(o, 256, 267, M, E(t, 3909.18, 3912.68))
  put('px1', o[0] + 275, o[1] + 38, 47, t, 3912.57, 3913.8)
  put('px2', o[0] - 42, o[1] - 280, 47, t, 3912.03, 3913.62)
  const one = eq('iStart', o[0], 766, 58, t, 3915.64, 3918.35)
  circle(o, 1, 1, base, C)
  if (copy > 0)
    scope(copy, () => {
      axes(dest, 521, 274, M, E(t, 3922.42, 3924.89))
      put('px1', dest[0] + 12 + 521, dest[1] + 47, 47, t, 3923.21, 3924.54)
      put('px2', dest[0] - 43, dest[1] - 284, 47, t, 3923.61, 3924.64)
      // Pass the moving copy behind the label of the fixed axis.
      c.save()
      if (copy < 1) {
        c.beginPath()
        c.rect(0, 0, 1920, 1080)
        c.rect(o[0] + 310, o[1] + 8, -70, 60)
        c.clip()
      }
      circle(q, a, b, 1, Y)
      c.restore()
    })
  const l = E(t, 3920.22, 3922.91)
  for (let [dir, L0, col] of [
    [d, a, R],
    [e, b, B]
  ]) {
    if (l > 0) arrow(...o, ...vec(o, dir, R0 * l), col, 5.3, l, 16)
    if (copy > 0)
      scope(1, () => {
        if (copy < 1) {
          c.beginPath()
          c.rect(0, 0, 1920, 1080)
          c.rect(o[0] + 310, o[1] + 8, -70, 60)
          c.clip()
        }
        arrow(...q, ...vec(q, dir, R0 * L0), col, 5.3, l * copy, 16)
      })
  }
  const map = eq('px to iSig', 935, 86, 64, t, 3921.66, 3925.35, 1 - E(t, 3934.65, 3936.74))
  const A = eq('iEnd1', 1040, 768, 60, t, 3926.35, 3929.52)
  const V = eq('iEnd2', 1552, 768, 60, t, 3927.18, 3930.81)
  const f = E(t, 3926.26, 3928.34)
  line(...vec(q, d, R0 * a), ...point(vec(q, d, R0 * a), [976, 719], f), R, 2.8, f)
  const g = E(t, 3927.17, 3929.42)
  line(...vec(q, e, R0 * b), ...point(vec(q, e, R0 * b), [1535, 712], g), B, 2.8, g)
  per(t, 3928.72, 3932.76, () => {
    c.beginPath()
    c.ellipse(...q, R0 * lambda1 + 21, R0 * lambda2 + 23, angle, 0, 2 * PI * E(t, 3928.82, 3930.18))
    stroke(R, 4.1)
  })
}
const cloud = pc(data.center)
const spread = [0, 1].map(j =>
  sqrt(data.center.reduce((a, v) => a + (v[j] - cloud.mu[j]) ** 2, 0) / data.center.length)
)
function centering(t) {
  const center = E(t, 3956.64, 3959.74),
    roll = E(t, 3976.81, 3983.29)
  const s = E(t, 3949.17, 3953.42)
  const ox = 301 + center * 252,
    oy = 637 - center * 190
  const origin = [ox, oy]
  const pre = [558, 543.2]
  const o = point(pre, cloud.mu, center)
  const points = data.center.map(([x, y]) => [
    ox + (x - o[0]) * mix(1.235, 147 / spread[0], roll),
    oy + (y - o[1]) * mix(1.235, 147 / spread[1], roll)
  ])
  const call = E(t, 3945.94, 3948.34)
  const x = 841 + 119 * call + 442 * s
  const v = E(t, 3951.67, 3954.55)
  scope(v, () => {
    line(124, oy, 984, oy, M, 3.3)
    line(ox, 133, ox, 806, M, 3.3)
    put('px1', 933, oy + 50, 48, t, 3953.87, 3955.18)
    put('px2', ox + 44, 104, 48, t, 3953.55, 3955.38)
    const p = pc(points, origin)
    const mean = p.mu
    if (center < 1) dash(...origin, ...mean, Y, 3.2, 1 - center)
    for (let n of points) dot(...n, C, 6.8)
    const before = E(t, 3955.56, 3958.92)
    const u = vec(origin, p.u, mix(549, 343, before))
    const w = E(t, 3958.24, 3961.65)
    if (w > 0) arrow(...origin, ...point(origin, u, w), R, 5.4, w, 18)
    put('ppc1', u[0] + 14 + 43 * roll, u[1] - 43, 48, t, 3960.67, 3962.54)
    dot(...mean, Y, 10)
    if (t < 3971.53) {
      const p = pc(points)
      const rec = win(t, 3962.48, 3970.91, 0.72)
      const q = vec(mean, p.u, -323)
      line(...mean, ...point(mean, q, E(t, 3963.69, 3966.48)), R, 4.2, rec)
    }
  })
  const z = eq(
    'pxj pfrom iz',
    x,
    116 + 300 * call - 267 * s,
    60 + 23 * call - 22 * s,
    t,
    3937.27,
    3941.58,
    1,
    844
  )
  const mean = eq('pxi pfrom pxi sub pcent', 1402, 387, 69, t, 3956.08, 3959.78, 1, 828)
  under(bounds(mean, 2), t, 3958.92, 3966.32, Y)
  const def = eq('iv eq pavg psum iss', 1402, 637, 64, t, 3974.41, 3979.62, 1, 801)
  mark(def[0], t, 3976.92, 3982.81, L, 13)
  under(z[2], t, 3980.13, 3986.82, L)
  per(t, 3959.26, 3966.42, () => {
    scope(0.95, () => {
      const p = pc(data.center, pre).u
      const a = vec(origin, p, 323),
        f = 1 - E(t, 3963.62, 3966.42)
      dash(...origin, ...a, O, 4.1, f)
    })
  })
}
function missing(t) {
  const shift = E(t, 4008.34, 4010.83)
  const one = E(t, 4010.78, 4012.58),
    drop = E(t, 4015.84, 4018.42)
  const x = 960,
    y = 434 - 176 * shift
  const entries = 'lsq iRest iQ iRest2 rsq'
  const terms = row(entries, x, y, 90, 1500)
  const q = terms[2]
  terms.forEach((v, i) => (v.x += i < 2 ? -18 : i > 2 ? 18 : 0))

  item(q, t, 4004.43, 4005.33)
  render(terms.slice(0, 2), t, 4005.19, 4006.51)
  render(terms.slice(3), t, 4005.88, 4007.37)
  mark(q, t, 4007.01, 4009.51, R, 16)
  const A = row('lsq iRest iest iRest2 rsq', x, 519, 90, 1500)
  if (one > 0) for (let i of [0, 1, 3, 4]) move(terms[i], A[i], one, 0, E(one, 0.48, 0.79))
  item(A[2], t, 4012.03, 4012.95)
  note('Impute', 342, 524, 52, Y, t, 4009.44, 4011.24)
  const base = row(entries, x, 756, 82, 1500)
  if (drop > 0)
    scope(drop, () => {
      render(base, t, 4015.75, 4016.72, 1 - 0.48 * drop)
      const box = bounds(base)
      line(
        box.x - box.w / 2 - 18,
        box.y + 6,
        box.x - box.w / 2 - 18 + (box.w + 36) * drop,
        box.y + 6 - 15 * drop,
        R,
        5.8
      )
    })
  note('Drop', 342, 756, 52, R, t, 4016.73, 4018.63)
}
function again(t) {
  const s = E(t, 4050.11, 4053.56)
  const angle = 0.757 * E(t, 4029.06, 4032.6) - 0.757 * E(t, 4038.66, 4042.62)
  const r = 0.633
  scope(1 - E(t, 4048.9, 4051.58), () => projection(t, 611, 445, r, angle))
  scope(1 - E(t, 4046.65, 4047.98), () => variance(t, 1488, 434, 549, angle, 4028.08))
  if (t > 4048.03)
    scope(E(t, 4048.03, 4049.52), () => {
      const { a, b } = objectives(t, 1481 - 521 * s, 437, 0.57 + 0.43 * s)
      under(bounds(a, 1), t, 4056.64, 4062.48, Y)
      under(bounds(b, 1), t, 4063.04, 4066.82, L)
      frame(a[3], t, 4068.14, 4072.43, Y, 12)
    })
}
function draw(t) {
  if (t <= 3717.73) over(t)
  if (t > 3716.24 && t < 3815.77) scope(1 - E(t, 3813.98, 3815.77), () => projectors(t))
  if (t > 3806.34 && t <= 3815.32) eq('iA', 960, 428, 103, t, 3807.05, 3809.36)
  if (t > 3815.32 && t < 3873.11) scope(1 - E(t, 3870.29, 3873.11), () => matrix(t))
  if (t >= 3870.34 && t < 3910.4) scope(1 - E(t, 3907.98, 3910.39), () => math(t))
  per(t, 3909.12, 3946.16, () => transform(t), 1.19)
  per(t, 3936.67, 4005.13, () => centering(t), 1.43)
  per(t, 4004.08, 4028.38, () => missing(t), 0.86)
  if (t > 4027.92) scope(E(t, 4027.92, 4029.24), () => again(t))
}
module.exports = { init, draw }
