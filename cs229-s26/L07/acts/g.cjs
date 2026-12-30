'use strict'
const {
  T,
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
  token,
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
  unitIcon,
  single
} = require('./neurons.cjs')
const fromF = require('./f.cjs')
async function init() {
  await fromF.init()
  await load({
    tVec: ['t', C],
    tEntry: ['t_1', C],
    st1: ['\\sigma(t_1)', B],
    stm: ['\\sigma(t_m)', B],
    ma: ['W', Y],
    m1: ['W^{[1]}', Y],
    m2: ['W^{[2]}', Y],
    b1: ['b^{[1]}', L],
    b2: ['b^{[2]}', L],
    t1: ['\\operatorname{ReLU}(t_1)', B],
    tm: ['\\operatorname{ReLU}(t_m)', B],
    rel: ['\\operatorname{ReLU}(t)', B],
    m: ['m', B],
    d: ['d', C],
    md: ['md', Y],
    mb: ['m', L],
    rm: ['\\mathbb R^m', B],
    z: ['z', C],
    mrd: ['\\in\\mathbb R^{m\\times d}', W],
    rd1: ['\\in\\mathbb R^{m_1\\times d}', W],
    rd2: ['\\in\\mathbb R^{\\_\\,\\times m_1}', W],
    rdx: ['\\in\\mathbb R^{\\_\\,\\times d}', W],
    ir1: ['\\in\\mathbb R^{m_1}', W],
    rm1: ['\\mathbb R^{m_1}', B],
    sigmo: ['\\sigma(', B],
    sigmc: [')', B],
    sigmd: ['\\sigma(\\cdot)', B],
    domain: [':\\mathbb R\\to\\mathbb R', W],
    gelu: ['\\operatorname{GELU}(z)', G],
    gela: ['\\frac z2', C],
    gelb: ['\\left(1+\\operatorname{erf}\\left(\\frac z{\\sqrt{2}}\\right)\\right)', G],
    mm: ['\\mathrm{MM}', Y],
    MM: ['\\mathrm{MM}_{W,b}', Y],
    MM1: ['\\mathrm{MM}_{W^{[1]},b^{[1]}}', Y],
    MM2: ['\\mathrm{MM}_{W^{[2]},b^{[2]}}', Y],
    parz: ['(z)', C],
    q: ['?', W],
    count: ['250\\,000', C],
    small: ['2\\,000', B],
    sq: ['256\\times256', W],
    mul: ['\\times', W],
    rgb: ['3', G],
    mlp: ['\\mathrm{MLP}', G]
  })
}
function bar(x, y, w, h, t, a, d = 0.94, col = light) {
  for (const i of [-1, 1]) {
    const X = x + i * w * 0.5,
      Y = y - h / 2
    pen(X - i * 23, Y, X, Y, t, a, 0.2, col)
    pen(X, Y, X, Y + h, t, a + 0.17, d * 0.68, col)
    pen(X, Y + h, X - i * 23, Y + h, t, a + 0.17 + d * 0.68, 0.18, col)
  }
}
function replace(t, q, k, a, d = 1) {
  fromF.morph(t, q, { ...q, key: k }, a, d)
}
function timed(t, x, y, s, keys, times, d = 1.03, g = 0.16) {
  const q = layout(x, y, s, keys, g)
  q.forEach((o, j) => ink(o, t, times[j] ?? 0, d))
  return q
}
function colgroup(x, y, t, a, keys, s, w = 247, h = 289) {
  bar(x, y, w, h, t, a - 0.47)
  keys.forEach(([key, u], i) => glyph(key, x, y + (i - 1) * h * 0.337, s, t, u, 1.36))
}
function compact(t, x, y, size) {
  let z = layout(x, y, size, 'a eq leftRe m1 x plus b1 rightRe', 0.19)
  z[0].x += 332 * win(t, 3077, 3081, 0.7)
  for (let [i, o] of z.entries()) {
    if (i === 3 && t >= 3093) replace(t, { ...o, key: 'ma' }, 'm1', 3095.74, 1.31)
    else if (i === 6 && t >= 3093) replace(t, { ...o, key: 'b' }, 'b1', 3098.11, 1.04)
    else
      ink(
        { ...o, key: i === 3 ? 'ma' : i === 6 ? 'b' : o.key },
        t,
        [3079.59, 3083.5, 3084.04, 3085.62, 3086.78, 3087.4, 3088.29, 3088.88][i],
        i === 2 ? 1.64 : 0.8
      )
  }
  return z
}
function rotateColumn(t) {
  const p = E(t, 3148.73, 3151.66)
  const scale = 1 - 0.39 * E(t, 3152.67, 3155)
  const x = mix(1517, 1202, E(t, 3153, 3155.91)),
    y = mix(502, 391, E(t, 3153, 3155.91))
  scope(win(t, 3129.4, 3155.52, 0.92), () => {
    for (let i = 0; i < 7; i++) {
      const a = 67 * (i - 3) * scale
      const u = x + a * sin((p * PI) / 2),
        v = y + a * cos((p * PI) / 2)
      box(u - 25 * scale, v - 25 * scale, 50 * scale, 50 * scale, Y, 1 - i * 0.057, 3)
    }
    const w = (462 * sin((p * PI) / 2) + 79 * (1 - sin((p * PI) / 2))) * scale,
      h = (462 * cos((p * PI) / 2) + 79 * (1 - cos((p * PI) / 2))) * scale
    bar(x, y, w + 28, h + 28, t, 0, 0.95, W)
    const a = 1 - E(t, 3152.67, 3153.76)
    glyph('wt1', x, 186, 73, t, 3131, 1, a * (1 - p))
    glyph('v1', x, 260, 75, t, 3150.61, 1, a * p)
  })
}
function matrix(t) {
  const p = E(t, 3079.22, 3080.69)
  if (t < 3081.11)
    scope(1 - p, () => {
      at(0, 0, 1, () => fromF.board(t))
      for (let [j, y] of [146, 331, 557].entries())
        under({ x: 1343, y, w: 202, h: 79 }, t, 3054 + j * 0.56, 3062, Y)
    })
  const q = compact(t, 960, mix(446, 138, E(t, 3100, 3105.61)), 94)
  const a = win(t, 3080.64, 3102.05)
  glyph('rm', q[0].x, q[0].y + 161, 69, t, 3081.46, 1.18, a)
  pen(q[0].x, q[0].y + 48, q[0].x, q[0].y + 99, t, 3080.65, 0.72, B, 4, 15, a)
  under(q[3], t, 3101.51, 3107.83, Y)
  const right = E(t, 3151.9, 3155.92),
    v = E(t, 3126.46, 3130)
  const x = 960 - 271 * v,
    y = 496
  const h = E(t, 3127, 3130)
  timed(t, x - 363, y, 79, 'm1 eq', [3102.77, 3104.57], 1.62, 0.29)
  bar(x, y, 433, 328, t, 3110, 1.81)
  for (let [i, k] of ['W1', 'vd', 'Wm'].entries()) {
    let yy = y + (i - 1) * 111
    glyph(k, x, yy, i === 1 ? 54 : 65, t, [3117.59, 3121.31, 3123.52][i], i === 1 ? 1.12 : 2.67)
    if (i !== 1) {
      pen(x - 169, yy, x - 99, yy, t, 3118 + 5 * i * 0.55, 1.29, Y, 3.3)
      pen(x + 99, yy, x + 169, yy, t, 3118 + 5 * i * 0.55, 1.29, Y, 3.3)
    }
  }
  const k = win(t, 3112.06, 3127.81) + E(t, 3214, 3216)
  brace(x, y - 187, 415, -35, C, min(1, k))
  glyph('d', x, y - 260, 58, t, 3113.73, 0.94, k)
  glyph('m', x - 279, y - 97, 58, t, 3112.66, 0.86, k)
  rotateColumn(t)
  const plus = E(t, 3178.43, 3182.02)
  const bx = mix(1480, 1497, plus)
  timed(t, bx - 227, y, 79, 'b1 eq', [3157.16, 3159.66], 1.36)
  colgroup(
    bx,
    y,
    t,
    3160.51,
    [
      ['B1', 3160.73],
      ['vd', 3162.49],
      ['Bm', 3163.91]
    ],
    64,
    148,
    328
  )
  for (const [i, a, b, col] of [
    [4, 3172, 3172.94, C],
    [3, 3172.99, 3174.58, Y],
    [6, 3174.61, 3176.43, L],
    [2, 3176.49, 3179, B],
    [3, 3191.1, 3196.09, Y],
    [6, 3196.14, 3197.73, L],
    [2, 3197.98, 3199.46, B],
    [0, 3199.53, 3202.04, B],
    [4, 3218.76, 3220.12, C],
    [0, 3220.16, 3224.92, B]
  ])
    under(q[i], t, a, b, col, 0.36)
  const sep = E(t, 3178.9, 3180.56)
  scope(win(t, 3178.19, 3211.61, 0.72), () => {
    const xx = 960,
      yy = 782
    timed(t, xx - 274, yy, 62, 'rel eq', [3179.29, 3181.16], 1.44)
    bar(xx + 83, yy, 370, 183, t, 3181.9)
    for (let [j, key] of ['t1', 'vd', 'tm'].entries())
      glyph(
        key,
        xx + 83,
        yy + 60 * (j - 1),
        j === 1 ? 31 : 46,
        t,
        [3182.54, 3184.9, 3186.5][j],
        j === 1 ? 0.99 : 2.27
      )
  })
  outline({ x, y, w: 418, h: 337 }, t, 3224.91, 3227.89, 0.7, Y)
  outline({ x: bx, y, w: 159, h: 326 }, t, 3227.9, 3229.93, 0.66, L)
  const total = timed(t, 1146, 781, 90, 'md plus mb', [3236.22, 3237.75, 3238.68], 1.06)
  label('parameters', 728, 781, 63, W, E(t, 3230.16, 3234.67))
  under({ ...total[0], x: total[0].x + 37, w: 40 }, t, 3240.71, 3244.78, C)
  under({ ...total[0], x: total[0].x - 25, w: 57 }, t, 3241.76, 3244.81, B)
  under(total[2], t, 3242.98, 3245.18, L)
  under(q[6], t, 3248.32, 3258.49, L)
  track(
    [
      [1318, 214],
      [1342, 292],
      [1264, 328],
      [1250, 424]
    ],
    t,
    3253.56,
    3259.73,
    1.42,
    L
  )
}
function mm(t, shift = 0) {
  const k = mix(960, 960, shift)
  let y = mix(434, 164, shift),
    s = mix(111, 78, shift)
  let q = timed(
    t,
    k,
    y,
    s,
    'MM parz eq ma z plus b',
    [3302.64, 3314, 3316.3, 3317.14, 3317.7, 3318.34, 3319.28],
    1,
    0.18
  )
  under(q[0], t, 3308.1, 3314, Y)
  const z = layout(
    960,
    mix(634, 347, shift),
    mix(86, 74, shift),
    'sigmo MM parz c eq sigmo ma z plus b sigmc',
    0.13
  )
  const a = [3325, 3326.7, 3514.6, 3515.37, 3516.04, 3517.39, 3518.26, 3518.84, 3519.4, 3520.03, 3520.64]
  z.forEach((o, i) => ink(o, t, a[i], i === 1 ? 1.28 : 0.77, t > 3500 ? E(t, 3505.25, 3506.28) : 1))
  return q
}
function abstract(t) {
  let p = E(t, 3277.51, 3284.87)
  const u = E(t, 3295.16, 3301.63)
  const v = E(t, 3323.19, 3325.7)
  scope(1 - E(t, 3277, 3279), () => matrix(t))
  scope(win(t, 3277, 3285, 0.8), () => compact(t, 960, mix(138, 434, E(t, 3279, 3284)), mix(94, 100, p)))
  scope(E(t, 3284, 3284.7) * (1 - E(t, 3301.67, 3302.91)), () => {
    const X = mix(960, 960, u),
      y = mix(434, 246, u)
    compact(t, X, y, 100)
    const key = layout(X, y, 100, 'a eq leftRe m1 x plus b1 rightRe', 0.19)
    const spanW = span(...key.slice(3, -1))
    brace(spanW.x, spanW.y + 85, spanW.w, 40, Y, E(t, 3286.24, 3289.38))
    label('matrix multiplication', spanW.x, spanW.y + 198, 60, Y, E(t, 3295.14, 3300.79))
  })
  if (t >= 3302) {
    scope(1 - E(t, 3343.18, 3345), () => mm(t, v * 0.58))
  }
}
function activation(t) {
  let p = E(t, 3367.96, 3370.04),
    u = E(t, 3383, 3386)
  const z = layout(
    mix(1501, 960, E(t, 3357.57, 3363.29)),
    mix(mix(471, 383, E(t, 3357.57, 3363.29)), 111, u),
    mix(112, 78, u),
    're to sigmd domain',
    0.38
  )
  ink(z[0], t, 3343.55, 1.66)
  ink(z[1], t, 3363.08, 1.09)
  ink(z[2], t, 3364.4, 2.12)
  ink(z[3], t, 3369.23, 3.69)
  const m = win(t, 3374.67, 3383.7, 0.8)
  scope(m, () => {
    const frame = layout(880, 636, 74, 'sigmo tVec sigmc eq', 0.18)
    frame.forEach((o, i) => ink(o, t, 3375.37 + i * 0.69, 0.84))
    colgroup(
      1298,
      635,
      t,
      3378.36,
      [
        ['st1', 3378.75],
        ['vd', 3379.85],
        ['stm', 3380.69]
      ],
      55
    )
  })
}
function sig(x) {
  return 1 / (1 + exp(-x))
}
function gelu(z) {
  // For Erf(z/sqrt(2)), use a standard normal CDF approximation.
  let b = abs(z),
    p = 1 / (1 + 0.2316419 * b)
  let r =
    0.3989422804 *
    exp(-b * b * 0.5) *
    p *
    (0.31938153 + p * (-0.356563782 + p * (1.781477937 + p * (-1.821255978 + 1.330274429 * p))))
  return z * (z < 0 ? r : 1 - r)
}
function plots(t) {
  const reveal = E(t, 3412.68, 3416),
    pair = E(t, 3399.41, 3403.36),
    z = E(t, 3444.15, 3449.14)
  const dip = win(t, 3461.59, 3479, 2.85),
    more = E(t, 3483.13, 3485.27)
  const fns = [sig, Math.tanh, z => max(0.15 * z, z), gelu]
  const states = ['sigmoid', 'tanh', 'Leaky ReLU', 'GELU']
  for (let i = 0; i < 4; i++) {
    const a = [3384, 3399.85, 3413.04, 3431.16][i]
    if (t < a) continue
    const X = [mix(960, 538, pair), 1382, 538, 1382][i]
    const y = mix(509, 348, reveal) + 395 * (i > 1)
    const col = [L, C, Y, G][i]
    let xmin = -(i === 3 ? 3.1 : 4.9),
      xmax = i === 3 ? 2.55 : 4.9
    let scale = mix(mix(133, 62, pair), 57, reveal),
      ys = i <= 1 ? mix(166, 98, reveal) : i === 2 ? 31 : 62 + dip * 61
    if (i === 3) {
      scale = 93 + 6 * dip
      xmax -= 1.26 * dip
    }

    const h = i === 0 ? 91 : 0
    const up = y + h,
      ux = X + xmin * scale,
      vx = X + xmax * scale
    const n = E(t, a + 0.23, a + 1.57)
    label(
      states[i],
      X,
      i === 0 || i === 1 ? mix(779, 507, reveal) : 841,
      i === 0 || i === 1 ? 51 : 45,
      col,
      i === 3 ? E(t, 3444.55, 3448.36) : n
    )
    const b = [3388.36, 3401.79, 3417.24, 3431.44][i]
    pen(ux, up, vx + 18, up, t, b, 0.73, light, 3.5, 15)
    pen(X, y + (i >= 2 ? 61 : 119), X, y - (i >= 2 ? 167 : 119), t, b + 0.29, 0.67, light, 3.5, 15)
    trace(
      p => {
        const x = mix(xmin, xmax, p)
        return [X + x * scale, up - ys * fns[i](x)]
      },
      168,
      E(t, b + 0.74, b + 2.64),
      col,
      7
    )
    if (i === 3) {
      const z = win(t, 3439.55, 3444, 0.73) + win(t, 3460.93, 3473.25, 1.36)
      trace(
        p => {
          const x = mix(xmin, 0, p)
          return [X + x * scale, up - ys * gelu(x)]
        },
        95,
        1,
        G,
        8,
        z
      )
      under({ x: X - 1.2 * scale, y: up + 39, w: scale * 2.47, h: 1 }, t, 3462.18, 3471.32, G)
      scope(more, () => {
        trace(
          p => {
            const x = mix(xmin, xmax, p)
            return [X + x * scale, up - ys * max(x, 0)]
          },
          90,
          1,
          B,
          4.5
        )
        label('ReLU', X + 140, y + 86, 41, B)
      })
    }
  }
  const k = E(t, 3448.54, 3450.25),
    j = E(t, 3501, 3504)
  scope(k * (1 - j), () =>
    timed(t, 960, 109, 66, 'gelu eq gela gelb', [3448.9, 3450.11, 3453.19, 3454.83], 1.75)
  )
}
function stacking(t) {
  const q = E(t, 3524.16, 3526.67)
  let z = layout(960, 576, mix(72, 67, q), 'dots mm lo sigmo mm o sigmo MM1 parz c c c rc', 0.14)
  const p = E(t, 3584.77, 3588.03),
    r = E(t, 3588.35, 3592.48),
    s = E(t, 3582.97, 3585.97)
  const to = layout(960, 576, 67, 'dots mm lo sigmo MM2 o sigmo MM1 parz c c c rc', 0.14)
  let a = [
    3542.13, 3539.77, 3539.22, 3537.39, 3527.74, 3528.86, 3529.61, 3531.36, 3535.66, 3536.16, 3536.56,
    3538.62, 3541.72
  ]
  z = z.map((o, i) => move(o, to[i], s))
  z.forEach((o, i) => {
    if (i === 7 && t <= 3584.77) ink({ ...o, key: 'MM' }, t, a[i], 2.93)
    else if (i === 7) replace(t, { ...o, key: 'MM' }, 'MM1', 3584.77, 2.31)
    else if (i === 4 && t > 3588.35) replace(t, o, 'MM2', 3588.35, 3.28)
    else ink(o, t, a[i], 0.87)
  })
  const w = span(...z.slice(6, 10))
  brace(w.x, 667, w.w, 40, B, E(t, 3545.56, 3547.31))
  label('1 layer', w.x, 774, 55, B, E(t, 3547.12, 3548.91))
  under(span(...z.slice(3, 6)), t, 3548.92, 3551.76, B)
  under(span(...z.slice(1, 3)), t, 3551.91, 3554.16, B)
  for (let i of [1, 4, 7]) under(z[i], t, 3555.35 + 0.16 * i, 3558.83, Y)
  under(z[7], t, 3566.48, 3569.45, Y)
  under(z[4], t, 3569.47, 3574.33, Y)
  glyph('q', z[4].x, 716, 72, t, 3569.85, 0.73, 1 - E(t, 3573.43, 3575.12))
  under(z[7], t, 3598.44, 3613.05, Y)
}
function flowLayer(t, x, y, w, h, name, col, start, s = 61) {
  const p = E(t, start, start + 0.81)
  if (!p) return
  const distance = 2 * (w + h)
  scope(1, () => {
    if (p < 1) c.setLineDash([distance * p, distance + 30])
    c.beginPath()
    c.roundRect(x - w / 2, y - h / 2, w, h, 13)
    stroke(col, 4.6)
  })
  if (name) glyph(name, x, y, s, t, start + 0.68, 0.92)
}
function dimension(t) {
  const q = E(t, 3657.61, 3663.23),
    p = E(t, 3690.88, 3693.03),
    r = E(t, 3695, 3699.4)
  const x0 = mix(960, 415, q)
  const y = mix(540, 156, q)
  let z = timed(t, x0, y, 86, 'z inD', [3629.85, 3631.96], 1.52)
  const stub = row(t, 960, 694, 94, 'ma rdx', 3639.45, 2.23, 2.87, 1 - q)
  under(stub[1], t, 3645.6, 3655.48, C)
  let a = layout(mix(734, 947, r), 372, 77, 'sigmo MM1 parz sigmc ir1', 0.19)
  a.forEach((o, i) => {
    if (i === 0 || i === 3) ink(o, t, i === 0 ? 3690.93 : 3692.22, 0.88)
    else ink(o, t, [0, 3664.16, 3672.25, 0, 3685.62][i], i === 1 ? 6 : i === 4 ? 2.3 : 1)
  })
  let b = timed(t, 1495, 157, 69, 'm1 rd1', [3674, 3676.13], 3.16)
  under(b[1], t, 3680.83, 3684, C)
  let low = timed(t, 1389, 702, 76, 'm2 rd2', [3707.67, 3710.2], 3.31)
  let second = timed(t, 515, 702, 73, 'MM2', [3702.87], 4.23)
  track(
    [
      [1153, 431],
      [1149, 539],
      [518, 468],
      [518, 603]
    ],
    t,
    3696,
    3719.68,
    1.39,
    B
  )
  under(a[4], t, 3699, 3701.41, B)
  under({ ...low[1], x: low[1].x - 12, w: 40 }, t, 3715.32, 3718.81, Y)
  under({ ...low[1], x: low[1].x + 91, w: 64 }, t, 3718.86, 3721.37, B)
}
function match(t) {
  const p = E(t, 3740.56, 3744)
  const x = mix(786, 336, p),
    y = 436
  const w = 441,
    h = 276
  const rx = x + w * 0.5 + 244
  const s = mix(86, 69, p)
  const offset = mix(1, 0.82, p)
  const width = w * offset,
    height = h * offset
  const xRight = x + width * 0.5
  bar(x, y, width, height, t, 3728.87, 1.47)
  const rect = (X, Y0, w, h, k, l) => {
    for (let i = 0; i < k; i++)
      for (let j = 0; j < l; j++) {
        const size = min(w / k, h / l)
        box(
          X + (i - 0.5 * (k - 1)) * size - size * 0.4,
          Y0 + (j - 0.5 * (l - 1)) * size - size * 0.4,
          size * 0.8,
          size * 0.8,
          Y,
          0.85,
          4
        )
      }
  }
  scope(E(t, 3730.43, 3731.51), () => rect(x, y, width * 0.83, height * 0.83, 8, 5))
  const z = timed(t, rx, y, s, 'z plus b', [3731.96, 3732.44, 3732.97], 0.69, 0.28)
  let a = E(t, 3733.51, 3734.65),
    b = E(t, 3738.78, 3739.83)
  brace(x, y - height * 0.5 - 24, width, -42, C, a)
  label('input', x, y - height * 0.5 - 116, 54, C, a)
  under(z[0], t, 3735.39, 3738.68, C)
  at(x - width * 0.5 - 20, y, 1, () => brace(0, 0, height, 36, B, b), PI * 0.5)
  label('output', x, y + height * 0.5 + 91, 53, B, b)
  if (p) {
    const xx = 1404
    const wide = height
    const high = 331
    scope(p, () => {
      bar(xx, y, wide, high, t, 3741.28)
      scope(E(t, 3742, 3743.79), () => rect(xx, y, wide * 0.85, high * 0.85, 5, 7))
      brace(xx, y - high * 0.5 - 22, wide, -39, B, E(t, 3742, 3743.54))
      label('input', xx, y - high * 0.5 - 105, 53, B, E(t, 3742.25, 3743.78))
      track(
        [
          [x + 106, y + 183],
          [974, 791],
          [1105, 146],
          [1216, 161]
        ],
        t,
        3741.93,
        3751,
        2.01,
        B,
        4.7
      )
    })
  }
  if (t > 3751) {
    let A = layout(960, 785, 66, 'rd to rm1 to rm1 to dots', 0.38)
    for (let [j, o] of A.entries())
      ink(
        o,
        t,
        [3754, 3758.36, 3759.56, 3761.45, 3763.64, 3765.74, 3766.96][j],
        1.27,
        1 - E(t, 3789.57, 3790.22)
      )
  }
}
function blockDiagram(t) {
  const p = E(t, 3806.06, 3811.5)
  const x = mix(960, 588, p)
  const s = E(t, 3846.11, 3852.71)
  const f = E(t, 3856.9, 3858.6)
  scope(1 - f, () => {
    for (let [i, k] of ['x', 'mm', 'sig', 'mm'].entries()) {
      let y = 754 - i * 192
      let a = [3789.84, 3792.51, 3795.8, 3798.29][i]
      flowLayer(t, x, y, i === 0 ? 377 : mix(377, 248, s), 105, k, [C, Y, B, Y][i], a)
      pen(x, y - 56, x, y - 132, t, a + 1.14, 0.61, W, 4, 17)
    }
    outline({ x, y: 466, w: 378, h: 298 }, t, 3806.43, 3812.56, 0.91, G, 29, 13)
    outline({ x, y: 466, w: 378, h: 298 }, t, 3825.42, 3828.86, 0.85, G, 29, 13)
    outline({ x, y: 370, w: 378, h: 494 }, t, 3828.91, 3832.34, 0.95, G, 29, 13)
    const y = 1335
    flowLayer(t, y, 754, 377, 105, 'x', C, 3811.81)
    pen(y, 694, y, 531, t, 3812.93, 0.76, W, 4, 18)
    flowLayer(t, y, 453, 377, 134, 'mlp', G, 3813.69, 72)
    pen(y, 384, y, 239, t, 3815.04, 0.7, W, 4, 18)
    label('multilayer perceptron', y, 156, 55, G, E(t, 3814.54, 3816.44))
  })
}
function channels(t) {
  const a = E(t, 3869.79, 3872.04)
  const z = layout(960, mix(399, 132, a), mix(113, 74, a), 'count to small to small', 0.42)
  z.forEach((o, i) => ink(o, t, [3862.37, 3865.43, 3866.4, 3867.84, 3868.49][i], i ? 1 : 2.43))
  label(
    'vocabulary',
    mix(960, z[0].x, E(t, 3858.93, 3862.49)),
    mix(538, 245, a),
    mix(60, 48, a),
    C,
    E(t, 3857.01, 3858.09)
  )
  const u = E(t, 3874.76, 3877.94),
    d = E(t, 3882.04, 3885.33)
  const colors = ['#FC6255', '#43DE93', '#5AC6FA']
  for (let i = 2; i >= 0; i--) {
    const x = 627 + (i - 1) * u * 234,
      y = 559 + (i - 1) * u * 44
    const start = 3872.32 + (2 - i) * 0.49
    scope(E(t, start, start + 0.63), () => {
      at(x, y, 1 - 0.28 * d, () => {
        c.transform(0.79, 0.16, -0.17, 0.9, 0, 0)
        box(-165, -165, 330, 330, K)
        for (let j = 0; j < 9; j++)
          for (let k = 0; k < 9; k++) box(-161 + j * 36, -161 + k * 36, 33, 33, colors[i], 0.62)
        c.beginPath()
        c.rect(-165, -165, 330, 330)
        stroke(colors[i], 5)
      })
    })
  }
  timed(t, 1390, 545, 79, 'rgb mul sq', [3876.51, 3877.94, 3878.78], 1.7)
}
function draw(t) {
  if (t < 3345) abstract(t)
  if (t > 3343 && t < 3507) {
    scope(1 - E(t, 3447.07, 3448.86), () => activation(t))
    if (t >= 3384) scope(1 - E(t, 3503.61, 3505.17), () => plots(t))
  }
  if (t > 3502 && t < 3634.1)
    scope(E(t, 3502.66, 3504.99) * (1 - E(t, 3631.46, 3634)), () => {
      mm(t, 1)
      if (t > 3523) scope(E(t, 3505.61, 3507.26) * (1 - E(t, 3628.62, 3629.9)), () => stacking(t))
    })
  if (t >= 3629 && t < 3730) scope(1 - E(t, 3728.37, 3729.94), () => dimension(t))
  if (t >= 3728 && t < 3791.12) scope(1 - E(t, 3789.53, 3790.93), () => match(t))
  if (t > 3788) blockDiagram(t)
  if (t > 3853) channels(t)
}
module.exports = { init, draw }
