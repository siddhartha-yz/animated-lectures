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
const sketch = require('./em.json')
const params = 'phi comma hmu1 comma hv1 comma dots comma muk comma hvk'
const resp = 'ew eq ewide'
const { cos, sin, PI } = Math
async function init() {
  await load({
    hx: ['x^{(1)},\\ldots,x^{(n)}', W],
    hmu1: ['\\mu_1', Y, 0.07],
    hv1: ['\\sigma_1^2', L],
    hvk: ['\\sigma_k^2', L],
    hj: ['P(z^{(i)}=j,x^{(i)};\\phi,\\mu,\\sigma)', W],
    hm: ['P(x^{(i)};\\phi,\\mu,\\sigma)', W],
    hc: ['P(x^{(i)}\\mid z^{(i)}=j;\\phi,\\mu,\\sigma)', C],
    hp: ['P(z^{(i)}=j;\\phi,\\mu,\\sigma)', P],
    hcl: ['P(x^{(i)}\\mid z^{(i)}=\\ell;\\phi,\\mu,\\sigma)', C],
    hpl: ['P(z^{(i)}=\\ell;\\phi,\\mu,\\sigma)', P],
    hs: ['\\sum_{\\ell=1}^k', Y, 0.12],
    hna: ['\\mathcal N(x^{(i)};\\mu_j,\\sigma_j^2)', Y],
    hsx: ['\\sum_{i=1}^n', W, 0.08],
    hn: ['\\frac1n', W],
    h01: ['\\{0,1\\}', W],
    hw1: ['w_1^{(i)}', C],
    hw2: ['w_2^{(i)}', R],
    hw3: ['w_3^{(i)}', Y],
    hf1: ['\\tfrac12', C],
    hf2: ['\\tfrac12', R],
    hsigma: ['\\Sigma_j', L, 0.03],
    hd: ['(x^{(i)}-\\mu_j)(x^{(i)}-\\mu_j)^\\top', W],
    hwx: ['\\sum_{i=1}^n w_j^{(i)}x^{(i)}', G],
    hwt: ['\\sum_{i=1}^n w_j^{(i)}', G],
    hcup: ['\\in', W],
    hfrom: ['\\longleftarrow', M]
  })
}
function ebegin(t) {
  const p = E(t, 3061.47, 3063.58)
  if (p < 1)
    scope(1 - p, () => {
      cycle(t)
      put('km', 960, 147, 72, t, 3054.9, 3057.4, 1 - E(t, 3060.4, 3062.33))
    })
  const q = E(t, 3098.96, 3102.39)
  scope(1 - E(t, 3097.42, 3099.87), () => {
    const data = put('hx', 960, 142, 93, t, 3062.73, 3065.34)
    under(data, t, 3066.29, 3079.09, R)
    const pars = eq(params, 960, 334, 83, t, 3067.43, 3069.78)
    frame(bounds(pars), t, 3068.91, 3079.25, R)
    enclose({ ...pars[0], x: pars[0].x - 3, w: pars[0].w + 6 }, t, 3071.13, 3079.07, R, 2, 13, 26, 0)
    under(bounds(pars, 2, 4), t, 3075.95, 3079.59, R)
    let i = put('eidx', 648, 532, 72, t, 3080.39, 3082.35),
      j = put('ejdx', 1272, 532, 72, t, 3082.38, 3084.52)
    under(i, t, 3082.28, 3096.59, R)
    under(j, t, 3084.35, 3096.59, R)
  })
  const w = en(resp, 960, 735 - 600 * q, 79 - 6 * q, t, [3085.5, 3085.92, 3086.05], [1.16, 0.64, 2.91])
  frame(bounds(w), t, 3087.16, 3096.89, R)
  enclose(w[0], t, 3089.6, 3095.73, R, 8, 10, 26)
  under({ x: w[2].x + w[2].w * 0.354, y: w[2].y, w: w[2].w * 0.252, h: w[2].h }, t, 3090.71, 3096.57, P)
}
function fraction(t, u, v, y, s, a, b = 0, f = 1430) {
  const up = row(u, 1034, y - 78, s, f),
    down = row(v, 1034, y + 84, s, f)
  const width = Math.max(bounds(up).w, bounds(down).w) + 42
  const l = 1034 - width / 2
  const equal = put('eq', l - 66, y, s, t, a, a + 0.61)
  render(up, t, a + 0.37, a + (b ? b : 2.3))
  line(l, y, l + width * E(t, a + 0.76, a + 1.66), y, W, 4.4, E(t, a + 0.76, a + 1))
  render(down, t, a + 1.36, a + (b ? b : 2.8))
  return { up, down, equal }
}
function derive(t) {
  const clear = E(t, 3235.76, 3238.54)
  const a = E(t, 3119.77, 3121.74),
    b = E(t, 3151.52, 3154.49),
    d = E(t, 3179.04, 3182.42)
  const w = eq(resp, 960, 135 - 10 * d, 73 - 7 * d)
  under({ x: w[2].x + w[2].w * 0.25, y: w[2].y, h: w[2].h, w: w[2].w * 0.43 }, t, 3110.04, 3117.9, R)
  enclose(w[0], t, 3165.59, 3168.69, R, 8, 10, 26)
  let f
  scope((1 - E(t, 3150.43, 3152.1)) * (1 - clear), () => {
    f = fraction(t, 'hj', 'hm', 501 - 128 * a, 77 - 9 * a, 3107.95, 3.51)
    under(f.up[0], t, 3112.11, 3117.78, R)
    under(f.down[0], t, 3112.61, 3117.79, R)
    const m = f.up[0]
    for (let [offset, w, dx, r] of [
      [44, 101, 8, 3113.33],
      [-231, 93, 5, 3114.15]
    ])
      enclose({ x: m.x + offset, y: m.y - 9, w, h: 73 }, t, r, 3117.66, R, dx, 10, 19)
  })
  scope((1 - E(t, 3177.91, 3179.73)) * (1 - clear), () => {
    const m = fraction(t, 'hc eprj', 'hm', 683 - 316 * b, 66, t < 3120 ? 3120 : 3121.73, 3.68)
    enclose(m.up[1], t, 3124.3, 3128.67, P, 3.3, 13, 22, 0)
    under(w[2], t, 3132.14, 3136.48, G)
    under(m.up[0], t, 3134.65, 3140.45, C)
    under(m.up[0], t, 3144.67, 3149.82, C)
    under(w[2], t, 3146.81, 3150.84, G)
    enclose(m.down[0], t, 3154.43, 3158.16, Y, 14, 12, 33)
  })
  scope(1 - clear, () => {
    const r = fraction(t, 'hc hp', 'hs hcl hpl', 681 - 323 * d, 60, 3153.88, 3.07, 1530)
    enclose({ ...r.down[0], y: r.down[0].y + 3.3 }, t, 3157.16, 3164.29, R, 3, 5.2, 16, 0)
    under(bounds(r.up), t, 3160.34, 3164.94, Y)
    enclose(r.up[1], t, 3163.31, 3168.62, R, 3, 10, 19, 0)
    frame(bounds(r.down), t, 3169.39, 3179.44, R, 9)
    under(r.down[0], t, 3175.61, 3179.05, Y)
    for (let [i, s] of [
      [0, 3182.25],
      [1, 3183.33]
    ])
      under(r.up[i], t, s, 3189.91, [C, P][i])
    under(bounds(r.down), t, 3184.91, 3189.91, M)
    const z = eq('hc eq hna', 960, 633, 60, t, 3189.18, 3194.75, 1, 1570)
    const p = eq('hp eq phij', 960, 783, 61, t, 3201.65, 3205.34)
    frame(z[0], t, 3192.26, 3202.06, R, 8)
    enclose(z[2], t, 3194.25, 3201.6, R, 7, 14, 23)
    mark(p[2], t, 3204.07, 3208.7, R, 8)
    enclose(w[0], t, 3211.6, 3218.32, R, 8, 10, 26)
    under(bounds(r.up), t, 3214.05, 3218.88, Y)
    under(bounds(r.down), t, 3216.68, 3219.75, Y)
    under(w[2], t, 3227.24, 3232.01, G)
    under(z[0], t, 3231.54, 3235.55, C)
  })
}
function sectors(t, x, y, scale = 1) {
  const p = E(t, 3313.19, 3317.26)
  for (let i = 0; i < 2; i++) {
    const j = i ? 1 : -1,
      cx = x + j * scale * 247 * p
    scope(E(t, 3308.06, 3309.61), () => {
      c.beginPath()
      c.moveTo(cx, y)
      c.arc(cx, y, 47 * scale, PI / 2 + i * PI, 1.5 * PI + i * PI)
      c.closePath()
      c.fillStyle = i ? R : C
      c.fill()
      stroke(K, 3)
    })
  }
}
function priors(t, moveLeft) {
  const sq = eq(
    'phij eq hn hsx ew',
    960 - 500 * moveLeft,
    369 - 29 * moveLeft,
    95 - 16 * moveLeft,
    t,
    3271.54,
    3278.55
  )
  under(bounds(sq, 3), t, 3291.69, 3297.15, R)
  enclose(sq[4], t, 3293.2, 3302.31, R, 4, 12, 23)
  under(sq[0], t, 3295.98, 3303.08, R)
  per(t, 3297.21, 3308.52, () => eq('ew in h01', 960, 667, 91, t, 3297.31, 3299.56))
  per(t, 3307.74, 3322.74, () => {
    sectors(t, 754, 592)
    for (let [j, k, r, v] of [
      [0, 'hw1', 3309.57, 'hf1'],
      [1, 'hw2', 3310.81, 'hf2'],
      [2, 'hw3', 3312.18, 'zero']
    ]) {
      const x = 507 + 494 * j
      const f = row(k + ' eq ' + v, x, 753, 77)
      item(f[0], t, r, r + 1.03)
      render(
        f.slice(1),
        t,
        j === 0 ? 3314.13 : j === 1 ? 3315.62 : 3312.69,
        j === 0 ? 3315.85 : j === 1 ? 3317.93 : 3314.08
      )
    }
  })
  under(sq[0], t, 3357.87, 3363.04, R)
  enclose(sq[4], t, 3360.63, 3365.02, R, 4, 12, 23)
  return sq
}
function mmean(t, x, y, s) {
  const q = row('muj eq', x - (215 * s) / 66, y, s)
  render(q, t, 3323.27, 3325.46)
  const xx = x + (116 * s) / 66,
    ww = (396 * s) / 66
  const u = en('hsx ew xi', xx, y - 96, s, t, [3325.49, 3327.76, 3326.47], [1.29, 1.85, 1.28])
  const d = eq('hsx ew', xx, y + 85, s, t, 3328.31, 3330.26)
  line(xx - ww * 0.5, y + 1, xx - ww * 0.5 + ww * E(t, 3327.39, 3328.82), y + 1, W, 4, E(t, 3327.39, 3327.91))
  enclose({ ...bounds(u), y: y - 97 }, t, 3330.11, 3335.52, R, 13, 9, 19, 0)
  enclose(u[1], t, 3331.71, 3336.71, R, 3.1, 12, 19, 0)
  enclose({ ...bounds(d), y: y + 95.5 }, t, 3344.18, 3350.76, R, 12, 8, 18, 0)
  enclose(u[1], t, 3361.77, 3365.14, R, 3.1, 12, 19, 0)
  enclose(q[0], t, 3407.34, 3413.22, R, 7, 13, 24)
  return q
}
function update(t) {
  const step = E(t, 3245.11, 3247.03),
    mini = E(t, 3320.86, 3324.97),
    pivot = E(t, 3392.54, 3395.15)
  const w = eq(resp, 960, 125 + 325 * step, 66, 1, -2, -1, 1 - E(t, 3251.86, 3254.01))
  const h = row(params, 960, 125, 69)
  const gap = win(t, 3407.76, 3414.62, 0.67)
  h.forEach((o, i) => (o.x += gap * (i < 4 ? -23 : i === 4 ? -7 : i === 10 ? 25 : 9)))
  render(h, t, 3247.08, 3251.83)
  enclose(w[0], t, 3241.05, 3245.65, R, 8, 10, 26)
  per(t, 3252.22, 3270.65, () => {
    const ks = eq(kms.update, 960, 440, 84, t, 3254.09, 3259.35)
    enclose(ks[0], t, 3257.63, 3264.45, Y, 10, 14, 28)
    under(bounds(ks, 3), t, 3259.31, 3263.52, R)
    eq('ci emarr ew', 960, 732, 78, t, 3261.79, 3264.64)
  })
  // Keep the parameter row visible as the update equations make room
  // for the E-step / M-step cycle underneath it.
  scope(1 - E(t, 3426.08, 3427.5), () => {
    priors(t, mini)
    mmean(t, 1269, 381, 63)
  })
  per(t, 3334.27, 3344.32, () => {
    for (let i = 0; i < 2; i++) {
      let start = 3335.7 + 1.16 * i
      scope(E(t, start, start + 0.71), () => {
        const x = 599 + i * 727,
          y = 742
        disk(x, y, 31, L)
        for (let k = 0; k < 2; k++) {
          let q = k ? 1 : -1,
            p = E(t, k ? 3341.74 : 3338.59, k ? 3343.82 : 3340.42)
          line(x + 43 * q, y, x + q * (43 + p * 85), y, k ? R : C, 4, p)
          put(k ? 'hf2' : 'hf1', x + q * 195, y, 84, t, k ? 3341.71 : 3338.56, k ? 3343.35 : 3339.93)
        }
      })
    }
  })
  per(t, 3351.2, 3392.92, () => {
    const l = eq('ew in h01', 458, 735, 70, t, 3351.67, 3353.71)
    const k = eq(kms.update, 1281, 735, 65, t, 3353.49, 3356.65)
    under(l[0], t, 3361.44, 3364.79, R)
    enclose(k[0], t, 3365.3, 3369.1, Y, 7, 13, 24)
  })
  for (let [j, a] of [
    [4, 3408.43],
    [10, 3409.49]
  ])
    enclose(h[j], t, a, 3413.95, R, 8, 12, 18, 0)
  per(t, 3392.55, 3427.48, () => {
    const u = row('hsigma eq', 391, 722, 64)
    const from = E(t, 3410.22, 3412.56)
    put('hsigma', mix(960, u[0].x, from), u[0].y, mix(110, 64, from), t, 3393.14, 3394.97)
    item(u[1], t, 3412.34, 3413.35)
    const v = en('hsx ew hd', 1090, 635, 51, t, [3413.51, 3416.65, 3414.52], [1.52, 1.21, 2.73], 1, 1105)
    line(503, 721, 503 + 1174 * E(t, 3417.79, 3418.64), 721, W, 4, E(t, 3417.72, 3418.11))
    eq('hsx ew', 1090, 799, 53, t, 3417.97, 3419.7)
    under(v[1], t, 3417.04, 3420.76, G)
  })
  under(bounds(h), t, 3423.55, 3427.02, R)
}
function iterate(t) {
  cycle(t)
  const q = win(t, 3428.62, 3429.65, 0.24) + win(t, 3432.82, 3435.28, 0.47)
  const r = win(t, 3429.62, 3431.15, 0.29) + win(t, 3435.16, 3436.81, 0.43)
  scope(q, () => under(row('estep', 479, 348, 87)[0], t, 3427.56, 3437.12, R))
  scope(r, () => under(row('mstep', 1431, 348, 87)[0], t, 3428.45, 3437.03, R))
  for (let i = 0; i < 3; i++) {
    const a = [3436.93, 3437.57, 3438.22][i]
    scope(win(t, a, a + 1.11, 0.32), () => {
      arc(t, 715, 315, 1205, 315, a, 0.37, G, 115)
      arc(t, 1210, 578, 707, 578, a + 0.34, 0.4, Y, 134)
    })
  }
  per(t, 3439.9, 3446.74, () => put('km', 960, 147, 76, t, 3439.94, 3441.43))
}
function colour(a, b, t) {
  const f = p => parseInt(p.slice(1), 16)
  const one = j => Math.round(mix((f(a) >> j) & 255, (f(b) >> j) & 255, t))
  return 'rgb(' + [16, 8, 0].map(one).join(',') + ')'
}
function hand(t) {
  const extend = E(t, 3526.01, 3529.44),
    narrow = E(t, 3532.8, 3543.11)
  const scale = mix(3.65, 2.52, extend)
  const loc = ([x, y]) => [
    960 + (x - mix(356, 295, extend)) * scale,
    425 + (y - mix(212, 181, extend)) * scale
  ]
  const red = sketch.red.map(loc),
    blue = sketch.blue.map(loc),
    q = loc(sketch.query)
  const l = red.length,
    rc = [0, 1].map(k => red.reduce((a, v) => a + v[k], 0) / l)
  const bc = [0, 1].map(k => blue.reduce((a, v) => a + v[k], 0) / blue.length)
  const points = (pts, col, times) =>
    pts.forEach(([x, y], i) => {
      const u = times[i]
      cross(t, x, y, 5.13 * scale, col, u, u + 0.296)
    })
  points(red, R, [3482.13, 3482.58, 3483.08, 3483.52, 3484.78, 3484.49, 3484.19, 3483.94])
  points(blue, C, [3487.92, 3489.16, 3489.63, 3490.03, 3490.4, 3490.78, 3491.17])
  cross(t, ...q, 5.13 * scale, C, 3488.27, 3488.65, PI / 4, 1 - E(t, 3492.87, 3493.81))
  const tint = colour(L, C, E(t, 3543.81, 3545.63))
  disk(...q, 6.25 * scale * E(t, 3492.68, 3494.23), tint)
  const p = 1 - E(t, 3509.44, 3511.23)
  center(t, ...rc, R, 3496.32, 3497.36, 13, p)
  center(t, ...bc, C, 3497.12, 3498.37, 13, p)
  const axis = -0.65
  if (p > 0) {
    for (let i = 0; i < 2; i++) {
      const [x, y] = i ? bc : rc
      const width = i ? 101 : 141,
        height = i ? 25 : 46,
        dir = i ? -0.084 : axis
      scope(p, () => {
        const u = E(t, i ? 3502.53 : 3498.74, i ? 3504.37 : 3499.96)
        scope(0.145 * u, () => {
          c.beginPath()
          c.ellipse(x, y, width * scale, height * scale, dir, 0, tau)
          c.fillStyle = i ? C : R
          c.fill()
        })
        loop(
          t,
          x,
          y,
          width * scale,
          height * scale,
          i ? 3502.53 : 3498.74,
          i ? 3504.37 : 3499.96,
          i ? C : R,
          1,
          dir
        )
      })
    }
    loop(t, ...rc, 144 * scale, 49 * scale, 3501.9, 3503.48, R, p, axis)
    loop(t, ...rc, 149 * scale, 52 * scale, 3506.51, 3507.66, R, p, axis)
  }
  loop(t, ...q, 25 * scale, 20 * scale, 3518.96, 3519.84, R, 1 - E(t, 3525.2, 3526.05))
  loop(t, q[0] - 16 * scale, q[1], 41 * scale, 20 * scale, 3522.18, 3523.08, R, 1 - E(t, 3525.14, 3526.41))
  points(
    sketch.redExtension.map(loc),
    R,
    [3529.03, 3529.48, 3529.88, 3530.28, 3530.57, 3530.82, 3531.1, 3531.72, 3532.12, 3532.63]
  )
  if (t > 3532.65) {
    const a = loc([282, 185]),
      angle = -0.553,
      rx = scale * 282,
      ry = scale * mix(59, 20, narrow),
      p = E(t, 3532.65, 3535.14)
    scope(0.18 * p, () => {
      c.beginPath()
      c.ellipse(...a, rx, ry, angle, 0, tau)
      c.fillStyle = R
      c.fill()
    })
    loop(t, ...a, rx, ry, 3532.68, 3535.09, R, 1, angle)
    const u = [-sin(angle), cos(angle)]
    const d = (q[0] - a[0]) * u[0] + (q[1] - a[1]) * u[1]
    let v = E(t, 3535.03, 3537.29)
    line(q[0] - u[0] * 17, q[1] - u[1] * 17, q[0] - u[0] * d * v, q[1] - u[1] * d * v, R, 5.1, v)
    const foot = [q[0] - u[0] * d, q[1] - u[1] * d]
    for (let k of [-1, 1]) {
      const r = ry * E(t, 3536.65, 3538.26)
      line(...foot, foot[0] + k * u[0] * r, foot[1] + k * u[1] * r, Y, 5.2, E(t, 3536.65, 3538.26))
    }
    arc(t, q[0] + 29, q[1] + 26, q[0] + 158, q[1] + 26, 3543.45, 0.79, R, 0)
  }
}
function draw(t) {
  if (t < 3102.39) ebegin(t)
  if (t >= 3102.39 && t < 3238.65) derive(t)
  if (t >= 3238.65 && t < 3428.85) scope(1 - E(t, 3427.57, 3428.85), () => update(t))
  if (t >= 3426.38 && t < 3482.98)
    scope(E(t, 3427.18, 3428.44) * (1 - E(t, 3480.43, 3482.98)), () => {
      iterate(t)
      frame(row('epost', 479, 505, 69)[0], t, 3454.01, 3457.62, G, 13)
      mark({ x: 1431, y: 505, w: 290, h: 82 }, t, 3455.81, 3458.43, Y)
      under(row('mu comma sg comma phi', 1431, 505, 79)[0], t, 3470.21, 3474.13, Y)
      under(row('epost', 479, 505, 69)[0], t, 3473.15, 3476.78, G)
    })
  if (t >= 3482.05) hand(t)
}
module.exports = { init, draw }
