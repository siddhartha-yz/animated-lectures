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
  nearest
} = require('./pca.cjs')
const { sin, cos, PI, hypot, max, min, sqrt, abs } = Math
async function init() {
  await load({
    gPCA: ['\\mathrm{PCA}', G],
    gpc: ['\\mathrm{PC}_1', R],
    gpc2: ['\\mathrm{PC}_2', B],
    g1000: ['1000', W],
    g10: ['10', Y],
    gx: ['x^{(1)},\\ldots,x^{(n)}', C],
    gspace: ['\\mathbb R^d', W],
    gmu: ['\\mu_j', Y],
    gmu0: ['\\bar{x}', C],
    gsig: ['\\sigma_j', L],
    gsigsq: ['\\sigma_j^2', L],
    gdeviation: ['(x_j^{(i)}-\\mu_j)^2', C],
    gnormed: ['\\dfrac{x_j^{(i)}-\\mu_j}{\\sigma_j}', C],
    gid: ['u_1^\\top u_2', W],
    gu3: ['u_3', G],
    ga3: ['\\alpha_3', Y],
    gud: ['u_d', G],
    gad: ['\\alpha_d', Y],
    ginc: ['\\approx', W],
    gpt: ['(\\text{Highway MPG},\\,\\text{City MPG})', W],
    gscale: ['\\mathrm{ft/gal}', Y],
    gmiles: ['\\mathrm{mi/gal}', C],
    gproj: ['u_1^\\top x', Y],
    gpx: ['(u_1^\\top x)u_1', R],
    grd: ['\\mathbb R^{1000}', C],
    grk: ['\\mathbb R^{10}', Y],
    gsigc: ['x_j^{(i)}-\\mu_j', C],
    gdiff: ['\\text{City MPG}-\\text{Highway MPG}', B],
    gpsd: ['\\Sigma', L],
    gpsd0: ['\\succeq 0', W]
  })
}
const carFit = pc(data.cars),
  basisFit = pc(data.basis),
  model = pc(data.center),
  unc = pc(data.center, [558, 543.2])
function opening(t) {
  const q = E(t, 2933.07, 2936.25)
  const f = E(t, 2946.55, 2950.94),
    extend = E(t, 2953.31, 2957.92)
  const narrow = E(t, 2967.27, 2972.93)
  const gamma = E(t, 2934.75, 2940.44)
  let x = 960 + q * 500
  const k = put('gPCA', x, 398 - 75 * q, 139 - 24 * q, t, 2935.51, 2938.18)
  note(
    'Principal component analysis',
    x,
    534 - 97 * q,
    56 - 6 * q,
    W,
    t,
    2936.44,
    2939.71,
    1 - E(t, 2942.71, 2945.61)
  )
  const m = [mix(960, 566, q), 443],
    d = basisFit.u
  const pts = data.basis.map(([u, v]) => [m[0] + (u - 249) * 1.68, m[1] + (v - 260) * 1.68])
  let a = vec(m, d, -468),
    b = vec(m, d, 464)
  const r = E(t, 2939, 2942.91)
  if (r > 0) arrow(...a, ...point(a, b, r), R, 5.8, r, 18)
  for (let [i, z] of pts.entries()) {
    const h = E(t, 2933.02 + i * 0.107, 2934.51 + i * 0.107)
    const p = project(z, m, d)
    line(...z, ...point(z, p, f), L, 3, win(t, 2946.55, 2955.57, 1.2))
    dot(...point(z, p, f * (1 - extend) + narrow), C, 10, h)
  }
  put('pu1', b[0] + 44, b[1] - 13, 65, t, 2942.24, 2944.73)
  per(t, 2946.28, 2955.89, () => eq('px to gproj', 1460, 558, 76, t, 2946.44, 2949.04))
  per(t, 2956.16, 2975.93, () => eq('grd to grk', 1460, 548, 75, t, 2964.93, 2970.15))
}
// The ICE aside stays in the same coordinate system. No synthesized motor.
function piston(t, x, y) {
  const angle = E(t, 3004.34, 3008.41) * 6 * PI
  const offset = 44 * cos(angle),
    sx = 44 * sin(angle)
  const h = offset - sqrt(151 ** 2 - sx ** 2)
  const k = E(t, 2999.84, 3002.34)
  scope(k, () => {
    c.translate(x, y)
    const rail = E(t, 2999.86, 3001.44)
    for (const f of [-1, 1]) line(66 * f, -36, 66 * f, -36 - 210 * rail, M, 5.2)
    line(-66, -246, 66, -246, M, 5)
    c.beginPath()
    c.arc(0, 0, 44, 0, 2 * PI * rail)
    stroke(G, 5)
    line(0, 0, sx, offset, G, 12)
    line(sx, offset, 0, h, W, 12)
    dot(sx, offset, Y, 11)
    c.beginPath()
    c.roundRect(-57, h - 33, 114, 66, 6)
    c.fillStyle = C
    c.fill()
    line(-57, h - 18, 57, h - 18, K, 6)
    dot(0, h, W, 11)
  })
}
function cars(t) {
  const centerPhase = E(t, 3096.95, 3101.56),
    initial = E(t, 2985.18, 2989.21)
  const s = 1.59 - 0.18 * centerPhase
  const z = E(t, 3133.39, 3136.61),
    all = E(t, 3138.71, 3142.96)
  const mx = mix(791, 584, centerPhase),
    my = 436
  const shift = [mix(6 + 113 * centerPhase, 112, z) - all * 112, mix(-7, -76, z) + all * 76]
  const o = [mx + shift[0], my + shift[1]]
  function dots([x, y]) {
    return [o[0] + (x - carFit.mu[0]) * s, o[1] + (y - carFit.mu[1]) * s]
  }
  const origin = dots([53, 477]),
    points = data.cars.map(dots)
  const a = E(t, 3125.05, 3128.28),
    fade = E(t, 3127.53, 3129.02)
  const ax = point(origin, [mx, my], a),
    reset = 1 - win(t, 3128.52, 3134.11, 0.84)
  const h = E(t, 2987.06, 2988.63),
    k = E(t, 2988.46, 2989.69)
  const w = mix(747, 681, centerPhase)
  const kx = 1 - z
  scope(reset, () => {
    const top = ax[1] - mix(661, 342, a)
    line(ax[0], ax[1] + 18 + 330 * a, ax[0], mix(ax[1] + 18, top, h), W, 4.5, h)
    const dx = mix(-13, -348, a)
    const slope = -35 * (1 - E(t, 2989.87, 2992.33))
    if (k > 0) arrow(ax[0] + dx, ax[1], ax[0] + dx + w * k, ax[1] + slope, M, 4, k, 15)
    let f = 1 - E(t, 3124.1, 3125.44)
    note('City MPG', ax[0] + 581, ax[1] + 65, 48, W, t, 2993.75, 2997.48, f)
    note('Highway MPG', ax[0] - 191, top + 37, 46, W, t, 2998.89, 3002.71, f)
  })
  const pair = put(
    'gpt',
    960,
    418 - 289 * initial,
    69 - 14 * initial,
    t,
    2977.02,
    2983.69,
    1 - E(t, 2986.13, 2987.44)
  )
  per(t, 2999.61, 3010.37, () => piston(t, 1530, 566), 0.78)
  const starts = [
    3011.55, 3012.19, 3012.64, 3013.08, 3013.64, 3014.11, 3014.53, 3026.59, 3027.16, 3027.38, 3027.73,
    3015.45, 3015.86, 3016.23, 3016.68
  ]
  for (let i = 0; i < points.length; i++) dot(...points[i], C, 10.7, E(t, starts[i], starts[i] + 0.43))
  const show = 1 - E(t, 3098.88, 3101.37)
  const suv = dots([106, 412]),
    hyb = dots([422, 105])
  loop(t, ...hyb, s * 63, s * 39, 3029.1, 3030.21, R, 1 - E(t, 3032.76, 3034.23), -0.52)
  loop(t, ...hyb, s * 63, s * 39, 3037.31, 3038.05, G, show, -0.52)
  loop(t, ...suv, s * 68, s * 43, 3044.39, 3045.51, Y, show, -0.64)
  note('SUVs', suv[0] + 184, suv[1] + 27, 51, Y, t, 3046.51, 3048.77, show)
  note('Hybrids', hyb[0] + 219, hyb[1] - 5, 52, G, t, 3038.62, 3042.96, show)
  const dir = E(t, 3077.48, 3079.84)
  if (dir > 0) {
    let p1 = vec(o, carFit.u, -250 * s),
      p2 = vec(o, carFit.u, 328 * s)
    scope(1 - E(t, 3096.53, 3099.55) + win(t, 3108.52, 3116.26, 0.72), () => {
      arrow(...p1, ...point(p1, p2, dir), R, 5.4, dir, 20)
    })
  }
  per(t, 3052.32, 3075.71, () => {
    put('gpc', 1561, 409, 99, t, 3053.41, 3055.21)
    per(t, 3061.31, 3066.48, () => {
      const u = E(t, 3061.39, 3062.31),
        v = E(t, 3062.25, 3063.4)
      arrow(1452, 662, 1452 + 172 * u, 662, R, 5, u)
      arrow(1452, 662, 1452, 662 - 153 * v, B, 5, v)
      orth([1452, 662], [1, 0], [0, -1], 22, v)
    })
  })
  const m = E(t, 3121.59, 3122.96)
  dot(...o, Y, 11, m)
  put('pcent', o[0] + 127, o[1] - 37, 59, t, 3122.4, 3123.47, 1 - z)
  if (centerPhase > 0) {
    const amp = E(t, 3101.08, 3103.18)
    const transform = eq('pxi pfrom pxi sub pcent', 1418, 327, 71, t, 3101.62, 3105.87)
    const avg = eq('pcent eq pavg psum pxi', 1418, 559, 67, t, 3105.21, 3109.78)
    per(t, 3112.73, 3119.36, () => eq('gmu0 eq zero', 1418, 766, 67, t, 3113.35, 3115.63))
    under(bounds(avg, 2), t, 3120.13, 3124.34, Y)
    mark(avg[0], t, 3143.21, 3147.77, R, 10)
    under(bounds(transform, 2), t, 3145.22, 3149.91, C)
    put('zero', mx + 38, my + 44, 48, t, 3134.37, 3136.49)
    if (z > 0 && all < 1) dash(...o, mx, my, Y, 3.8, z * (1 - all))
  }
}
function cloud(t) {
  const f = E(t, 3152.36, 3157.44)
  const raw = [558, 543.2]
  for (let j = 0; j < 2; j++) {
    const loc = ([x, y]) =>
      j
        ? [1438 + (x - 889) * 1.54, 433 + (y - 286) * 1.54]
        : [165 + (x - 558) * 1.21, 650 + (y - 543.2) * 1.21]
    const mean = loc(model.mu),
      o = loc(raw),
      dir = j ? model.u : unc.u
    const a = j ? 3155.34 : 3152.27
    scope(E(t, a, a + 1.09), () => {
      const x = j ? 1438 : 165
      note(j ? 'Centered' : 'Uncentered', j ? 1438 : 498, 105, 58, W, t, a, a + 1.6)
      if (!j) {
        line(125, 650, 906, 650, M, 3.3)
        line(165, 689, 165, 193, M, 3.3)
        dot(...o, W, 8)
        put('zero', 133, 700, 45)
        dash(...o, ...mean, M, 3.1, f)
      }
      for (const [i, r] of data.center.entries())
        dot(...loc(r), C, 6.3, E(t, a + i * 0.019, a + i * 0.019 + 0.49))
      const origin = j ? mean : o
      const end = vec(origin, dir, j ? -271 : 469),
        b = vec(origin, [dir[1], -dir[0]], j ? 149 : 94)
      let top = E(t, j ? 3157.42 : 3154.12, j ? 3159.23 : 3155.58)
      if (top > 0) {
        arrow(...origin, ...point(origin, end, top), R, 5, top, 18)
        arrow(...origin, ...point(origin, b, top), B, 5, top, 16)
      }
      dot(...mean, Y, 9, E(t, 3158.54, 3160.49))
      put('gpc', end[0] + (j ? -49 : 64), end[1] + (j ? 65 : 103), 49, t, a + 3.2, a + 4.4)
      put('gpc2', b[0] + (j ? 23 : 113), b[1] - 45, 43, t, a + 3.5, a + 4.73)
      if (!j) {
        const q = E(t, 3168.08, 3171.39)
        const u = vec(mean, model.u, -207),
          v = vec(mean, model.u, 256)
        line(...u, ...point(u, v, q), G, 6.4, win(t, 3168.08, 3183.58, 0.58))
        mark({ x: end[0] + 64, y: end[1] + 103, w: 85, h: 48 }, t, 3175.08, 3180.33, R, 12)
      } else {
        const a = eq('gmu0 eq zero', 1438, 726, 71, t, 3183.25, 3186.87)
        under(bounds(a), t, 3187.71, 3194.42, C)
      }
    })
  }
}
function basis(t, again = false) {
  const o = [569, 432],
    s = 1.53,
    loc = ([u, v]) => [o[0] + (u - 240) * s, o[1] + (v - 255) * s]
  const pts = data.basis.map(loc),
    q = loc(data.query),
    d = basisFit.u,
    axis2 = basisFit.v
  const foot = project(q, o, d)
  line(135, o[1], 938, o[1], M, 3.4)
  line(o[0], 65, o[0], 807, M, 3.4)
  note('City', 894, 480, 43, M, t, 3201.76, 3202.97)
  note('Highway', 445, 88, 43, M, t, 3202.02, 3203.29)
  for (let [i, p] of pts.entries()) dot(...p, C, 8.6, E(t, 3200.03 + i * 0.076, 3200.72 + i * 0.076))
  const axisPoint = vec(o, d, 391),
    neg = vec(o, d, -453)
  const f = E(t, 3206.12, 3208.22),
    g = E(t, 3208.39, 3209.71)
  line(...neg, ...axisPoint, R, 3.2, f)
  const unit = 182
  for (let [vecd, j, col, p] of [
    [d, 1, R, f],
    [axis2, 2, B, g]
  ]) {
    const end = vec(o, vecd, unit * p),
      title = vec(o, vecd, unit + 49)
    if (p > 0) arrow(...o, ...end, col, 6.6, p, 20)
    put(
      'pu' + j,
      title[0] + (j === 1 ? -26 : 9),
      title[1] + (j === 1 ? -53 : 27),
      54,
      t,
      j === 1 ? 3207.11 : 3208.39,
      j === 1 ? 3208.44 : 3209.78
    )
  }
  orth(o, d, axis2, 29, E(t, 3244.72, 3247.67))
  dot(...q, Y, 13, E(t, 3236.52, 3238.02))
  put('px', q[0] + 43, q[1], 57, t, 3237.38, 3238.49)
  const m = E(t, 3239.81, 3242.42)
  dash(...q, ...point(q, foot, m), B, 4.6, m)
  dot(...foot, R, 9, m)
  orth(foot, d, axis2, 20, E(t, 3244.72, 3247.67))
  const pa = E(t, 3249.38, 3250.63),
    pb = E(t, 3250.61, 3251.73)
  scope(1 - E(t, 3251.33, 3254.97) + win(t, 3355.71, 3365.74, 0.72), () => {
    if (pa > 0) arrow(...o, ...point(o, foot, pa), Y, 5.5, pa, 16)
    if (pb > 0) arrow(...foot, ...point(foot, q, pb), Y, 5.5, pb, 16)
  })
  const x = 1418
  if (!again) {
    const a = eq('pnorm1 eq pnorm2 eq one', x, 175, 68, t, 3205.91, 3209.81, 1, 788)
    frame(bounds(a), t, 3209.43, 3212.42, R, 12)
    per(t, 3210.29, 3235.82, () => {
      const k = eq('pu1 comma pu2 comma gu3 comma dots', x, 421, 74, t, 3211.51, 3225.69, 1, 782)
      under(k[0], t, 3212.72, 3218.82, R)
      under(k[2], t, 3220.91, 3224.37, B)
      eq('gpsd gpsd0', x, 652, 77, t, 3231.19, 3234.22)
    })
    per(t, 3235.13, 3254.98, () => {
      const form = eq('px eq pa1 pu1 plus pa2 pu2', x, 588, 74, t, 3236.96, 3242.54, 1, 813)
      frame(bounds(form), t, 3242.51, 3247.88, R, 16)
      eq('gid eq zero', x, 372, 70, t, 3243.49, 3247.44)
      under(form[2], t, 3249.57, 3252.23, Y)
      under(form[5], t, 3250.33, 3252.7, Y)
      mark(form[0], t, 3251.52, 3254.09, R, 14)
    })
    if (t > 3253.79) {
      const z = E(t, 3257.96, 3260.11)
      const form = row('pa1 pu1 plus pa2 pu2 plus ga3 gu3', x, 416, 67, 793)
      render(form, t, 3254.57, 3256.65)
      eq('plus dots plus gad gud', x, 578, 67, t, 3256.18, 3257.79, 1 - z)
      frame(bounds(form), t, 3258.93, 3264.21, Y, 13)
      eq('grd to grk', x, 676, 73, t, 3272.98, 3275.55)
    }
  } else {
    const q = row('px eq pa1 pu1 plus pa2 pu2', x, 256, 70, 798)
    // Both basis vectors need the same clearance from their scalar.
    q.forEach((v, i) => (v.x += [-23, -23, -23, -3, 3, 3, 23][i]))
    render(q, t, 3337.04, 3341.32)
    under(q[6], t, 3342.08, 3346.62, B)
    const u = eq('pu2', x, 465, 90, t, 3355.51, 3356.98)
    const diff = eq('gdiff', x, 642, 51, t, 3358.79, 3364.97, 1, 806)
    under(diff[0], t, 3365.13, 3372.57, R)
    mark(q[3], t, 3371.06, 3376.28, R, 15)
    mark(q[6], t, 3377.71, 3382.18, B, 15)
  }
}
function scales(t) {
  const label1 = put('gscale', 623, 185, 89, t, 3280.81, 3283.44)
  const label2 = put('gmiles', 1297, 185, 89, t, 3282.17, 3285.14)
  const r = E(t, 3303.41, 3306.5)
  const fp = E(t, 3287.31, 3291.28),
    again = win(t, 3315.02, 3331.38, 1.28)
  const amp = 1 - E(t, 3291.25, 3293.71) + E(t, 3315.08, 3316.44)
  const v = E(t, 3328.12, 3331.28)
  const z = 1 - fp + again * (1 - v)
  scope(amp, () => {
    const h = E(t, 3283.42, 3285.07)
    const left = 628,
      right = 1297
    for (let [j, x, col] of [
      [0, left, Y],
      [1, right, C]
    ]) {
      const M = 1 + 1.35 * (1 - j) * z
      const ratio = j ? 1 - 0.3 * z : M
      line(x, 289, x, 765, col, 4, h)
      for (let [i, a] of data.cars.entries()) {
        const y = 514 + (a[0] - carFit.mu[0]) * 0.435 * ratio
        dot(x + ((i % 3) - 1) * 24, y, col, 8, h)
      }
    }
  })
  const equations = win(t, 3292.02, 3315.81, 0.9)
  scope(equations, () => {
    const g = eq('gx in gspace', 960, 287, 63, t, 3293.53, 3295.81)
    const u = eq('pxj pfrom gsigc', 960, 477, 70, t, 3296.05, 3299.18, 1 - E(t, 3310.28, 3311.05))
    const v = eq('gsigsq eq pavg psum gdeviation', 960, 707, 65, t, 3306.95, 3310.94)
    const w = eq('pxj pfrom gnormed', 960, 458, 64, t, 3311.11, 3313.38, 1, 820)
    under(v[0], t, 3310.29, 3314.65, L)
  })
}
function draw(t) {
  if (t < 2977.47) scope(1 - E(t, 2974.74, 2977.43), () => opening(t))
  if (t > 2976.41 && t < 3152.77) scope(1 - E(t, 3150.55, 3152.68), () => cars(t))
  if (t > 3151.97 && t < 3201.52) scope(1 - E(t, 3198.6, 3201.49), () => cloud(t))
  per(t, 3199.88, 3281.09, () => basis(t), 1.28)
  per(t, 3279.58, 3336.07, () => scales(t), 1.25)
  per(t, 3335.43, 3398.04, () => basis(t, true), 1.22)
  if (t > 3396.08) nearest(t)
}
module.exports = { init, draw }
