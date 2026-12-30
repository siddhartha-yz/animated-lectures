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

const prev = require('./i.cjs')
async function init() {
  await prev.init()
  const ns = {}
  for (const n of [2, 3, 6, 7, 15]) ns['nq' + n] = [String(n), C]
  for (const n of [5, 13, 17]) ns['na' + n] = [String(n), G]
  await load({ ...ns })
}
function intro(t) {
  const w = E(t, 3092.86, 3099.67)
  const x = 960 - 482 * w,
    y = 422
  network(t, x, y, 1.09, 1, 3087.11, 3092.96)
  put('llm', x, 75, 62, t, 3092.39, 3094.47)
  const q = win(t, 3110.26, 3119.83, 2.27)
  follow(t, [x + 265, y], [x + 543, y], 3098.01, 3101.23, C)
  note('Sentiment analysis', 1414, 422, 62, G, t, 3104.37, 3106.69, 1 - E(t, 3117.04, 3121.16))
  put('testq', 1396, 573, 82, t, 3110.27, 3111.93, q)
  note('Downstream task', 1391, 304, 52, M, t, 3101.25, 3104.16)
  note('In-context learning', 1401, 513, 65, C, t, 3123.41, 3128.66)
}
const pair = 'left fir sep yfir right sep ld sep left last sep ylast right'
function examples(t) {
  const leave = E(t, 3168.26, 3176.82)
  const y = 441 - 247 * E(t, 3145.28, 3150.11) - 81 * leave
  const s = 99 - 38 * leave
  const q = sequence(pair, 960, y, s, t, [
    3134.54,
    [3135.01, 3138.36],
    3138.53,
    [3138.91, 3140.08],
    3139.83,
    3140.27,
    3140.71,
    3141.34,
    3141.63,
    3142.03,
    3143.74,
    3144.19,
    3145.03
  ])
  const p = win(t, 3145.81, 3158.34, 2.56)
  if (p)
    scope(p, () => {
      model(960, 587, 1.21, E(t, 3146.47, 3148.38))
      put('x', 454, 588, 98, t, 3150.41, 3151.82)
      put('y', 1463, 588, 98, t, 3150.08, 3151.41)
      follow(t, [540, 587], [741, 587], 3151.23, 3152.36, C)
      follow(t, [1172, 587], [1354, 587], 3151.64, 3153.28, G)
      put('testq', 1582, 588, 82, t, 3152.73, 3154.01)
    })
  if (t > 3157.18 && t < 3176.82) {
    const z = E(t, 3157.17, 3164.19)
    const arr = [1, 3, 6, 9, 11],
      xx = [-552, -318, 0, 317, 552]
    arr.forEach((j, i) => {
      const r = E(z, i * 0.106, 0.54 + i * 0.106)
      const a = q[j],
        b = { x: 960 + xx[i], y: 524, s: 89 }
      if (r) move(a, b, r, 29, E(r, 0.28, 0.63) * (1 - leave))
    })
    const l = win(t, 3163.56, 3176.62, 1.8)
    line(290, 634, 290 + 1340 * l, 634, M, 3.4, l)
    note('Concatenate', 960, 729, 57, M, t, 3164.43, 3168.34, l)
  }
  const gap = E(t, 3172.11, 3175.99)
  if (gap) line(356, 191, 356 + 1208 * gap, 191, M, 3.6, gap)
}
function generic(t) {
  const q = E(t, 3199.28, 3202.72)
  const y = 282 - 137 * q
  const x = 843 - 480 * q
  const list = [
    [0, 'qlabel', 'fir', 3177.06, 3180.04, 3183.83, 3187.65],
    [1, 'alabel', 'yfir', 3188.52, 3190.91, 3191.13, 3193.48],
    [4, 'qlabel', 'xtest', 3238.63, 3240.46, 3240.85, 3242.82],
    [5, 'alabel', null, 3243.54, 3245.05]
  ]
  const f = E(t, 3238.59, 3242.93)
  const y0 = 145
  for (const [j, a, b, a1, b1, a2, b2] of list) {
    const h = y + j * 117
    put(a, x, h, 77, t, a1, b1)
    if (b) put(b, x + 197, h, 78, t, a2, b2)
    else {
      const v = E(t, 3244.71, 3246.26)
      line(x + 115, h + 27, x + 115 + 182 * v, h + 27, G, 4, v)
    }
  }
  put('vd', x + 91, y + 287, 74, t, 3193.51, 3195.67)
}
function arithmetic(t) {
  const center = E(t, 3247.65, 3253.83)
  const s = 1 + 0.11 * center
  const x = 1078 - 396 * center
  const yAt = j => 132 + j * 117
  const rowQ = [
    [2, 3],
    [6, 7],
    [15, 2]
  ]
  const a = [
    [3202.04, 3203.54, 3204.82, 3205.33, 3206.16, 3206.89, 3208.65],
    [3211.83, 3212.61, 3213.25, 3213.91, 3214.64, 3215.19, 3216.49],
    [3221.06, 3222.18, 3223.34, 3223.89, 3224.45, 3224.92, 3225.71]
  ]
  const b = [
    [3208.88, 3210.43, 3211.46],
    [3216.38, 3217.05, 3218.51],
    [3243.49, 3261.84, 3263.28]
  ]
  const exp = []
  for (let j = 0; j < 3; j++) {
    const y = yAt(j * 2),
      q = a[j]
    const [l, r] = rowQ[j]
    const xs = [0, 136, 227, 307, 405, 487]
    const ks = ['qlabel', 'nq' + l, 'qaSim', 'nq' + r, 'eq', 'testq']
    const arr = ks.map((k, i) => put(k, x + xs[i] * s, y, 72 * s, t, q[i], q[i + 1] + 0.17))
    exp.push(arr)
    put('alabel', x, y + 105, 72 * s, t, b[j][0], b[j][0] + 1.16)
    const fill = j === 2
    const start = b[j][1]
    put('na' + [5, 13, 17][j], x + 136 * s, y + 105, 74 * s, t, start, b[j][2])
    if (fill) {
      const u = win(t, 3244.09, 3263.42, 1.51)
      if (u) line(x + 72 * s, y + 148, x + 72 * s + 132 * u, y + 148, G, 3.7, u)
      const arc = win(t, 3226.17, 3247.74, 1.4)
      if (arc) {
        follow(t, [1781, y + 46], [x + 556, y + 46], 3226.33, 3228.54, C, 0, arc)
        put('xtest', 1721, y + 115, 58, t, 3227.32, 3229.81, arc)
      }
    }
  }
  const top = win(t, 3229.66, 3249.12, 1.79)
  if (top) {
    annotation(x + 533, 67, 23, 479, Y, top)
    note('Training', 1753, 312, 45, Y, t, 3231.57, 3234.2, top)
  }
  for (let i = 0; i < 3; i++) {
    const j = exp[i],
      y = yAt(2 * i)
    const a = 3254.96 + i * 1.93
    if (i < 2) under(bounds(j, 1, 3), t, a, a + 1.88, C)
    const guess = win(t, 3264.11, 3302.27, 1.82)
    const switchAt = [3278.72, 3280.88, 3285.82][i]
    const p = E(t, switchAt, switchAt + 1.69)
    mark(j[2], t, 3267.01 + i * 0.67, 3272.67, O, 11)
    if (guess) {
      const u = E(t, 3264.08 + i * 1.12, 3265.68 + i * 1.12)
      const z = win(t, 3271.26, 3287.25, 1.14)
      follow(t, [x + 577 * s, y], [x + 718 * s, y], 3264.39 + i * 1.12, 3265.99 + i * 1.12, O, 0, guess)
      const h = x + 912 * s
      if (u) {
        if (p) {
          put('nq' + rowQ[i][0], h - 98, y, 70, t, switchAt, switchAt + 1.32, guess)
          put('nq' + rowQ[i][1], h + 95, y, 70, t, switchAt + 0.37, switchAt + 1.73, guess)
        }
        put('qaPlus', h, y, 72, t, 3265.12 + i * 1.12, 3266.15 + i * 1.12, guess)
        if (z && !p) put('testq', h + 88, y, 52, t, 3272.83, 3274.82, z)
      }
    }
  }
}
function topics(t) {
  const p = 1 - E(t, 3308.28, 3314.73)
  const x = 462,
    y = 422
  model(x, y, 1.73, E(t, 3303.3, 3306.43))
  const z = E(t, 3306.19, 3308.74)
  follow(t, [736, y], [1198, y], 3306.52, 3308.06, C)
  note('Sentiment', 1455, y, 67, G, t, 3306.18, 3308.43, p)
  const u = E(t, 3310.84, 3313.29)
  const d = E(t, 3316.67, 3319.46)
  for (let i = 0; i < 3; i++) {
    const y1 = [194, 422, 650][i]
    const a = [3312.66, 3314.06, 3315.58][i]
    if (i !== 1) follow(t, [786, y], [1198, y1], a - 0.63, a + 0.92, i ? P : G)
    note(['Billing', 'Technical', 'Accounting'][i], 1460, y1, 63, [G, Y, P][i], t, a, a + 1.27)
  }
  note('Email', 454, 810, 59, C, t, 3310.82, 3312.29)
}
function messages(t, x = 960, sz = 1) {
  // Literal demonstration in the lecture: two unspecified messages and a query.
  // Only when he discusses billing definitions do the first two note examples
  // appear. The third category on his board stays C.
  const l = E(t, 3344.3, 3349.03)
  const known = E(t, 3416.05, 3419.56)
  const firstComma = E(t, 3415.12, 3416.68)
  const demos = win(t, 3436.84, 3469.97, 3.49)
  const y = 412 - 318 * l
  const w = 54
  const u = E(t, 3334.14, 3338.65)
  const X = x - 319 - 303 * u
  const a1 = win(t, 3392.73, 3402.79, 1.51)
  const h = E(t, 3413.88, 3415.46)
  const h2 = E(t, 3416.45, 3417.65)
  writeText('Classify my messages into', X, y, w, W, t, 3327.31, 3336.04)
  const left = x + 118
  const right = x + 519 + 121 * known
  put('open', left - 53, y, 65, t, 3336.81, 3337.89)
  put('close', right, y, 65, t, 3340.54, 3341.31)
  for (let j = 0; j < 3; j++) {
    const tt = [3338.28, 3338.99, 3339.67][j]
    const pos = left + [31, 158 + 31 * firstComma, 308 + 158 * known][j]
    const f = [1 - h, 1 - h2, 1][j]
    put(['typeA', 'typeB', 'typeC'][j], pos, y, 60, t, tt, tt + 0.91, f)
    if (j < 2)
      put('comma', left + (j ? 231 + 174 * known : 103 + 37 * firstComma), y + 13, 63, t, tt + 0.57, tt + 1)
  }
  note('billing', left + 49, y, 53, G, t, 3415.36, 3417.66)
  note('technical', left + 282, y, 53, Y, t, 3417.53, 3420.63)
  const boxW = 1460
  const flex = E(t, 3344.52, 3349.47)
  const X0 = x - 271 - 262 * demos
  const YY = i => 231 + i * 213 + (i === 2 ? 79 : 0)
  const wt = 50
  for (let i = 0; i < 3; i++) {
    const yi = YY(i)
    const t0 = [3349.3, 3359.69, 3370.87][i]
    const t1 = [3356.03, 3363.16, 3374.97][i]
    writeText('Message:', X0, yi, wt, W, t, t0, t0 + 1.79)
    const blank = E(t, t0 + 1.79, t0 + 3.93)
    const dx = X0 + 263
    if (blank) line(dx, yi + 24, dx + 284 * blank, yi + 24, C, 3.7, blank * (i === 2 ? 1 : 1 - demos))
    writeText('Output:', X0, yi + 83, wt, M, t, t1, t1 + 1.56)
    if (i < 2) {
      put(['typeA', 'typeB'][i], dx + 31, yi + 83, 64, t, [3358.23, 3365.49][i], [3359.39, 3366.83][i])
      const show = win(t, [3393.13, 3397.08][i], 3409.64, 1.44) + win(t, 3437.41 + i * 2.26, 3469.44, 1.82)
      if (show) {
        follow(
          t,
          [dx + 91, yi + 83],
          [dx + 248, yi + 83],
          3393.31 + i * 3.95,
          3394.72 + i * 3.92,
          i ? Y : G,
          0,
          show
        )
        note(
          i ? 'Technical' : 'Billing',
          dx + 429,
          yi + 83,
          52,
          i ? Y : G,
          t,
          3394.27 + 3.96 * i,
          3396.11 + 3.89 * i,
          show
        )
      }
      const msg = ['I was charged twice for my subscription.', 'The app crashes when I upload a file.'][i]
      if (demos) writeText(msg, dx, yi, 49, C, t, 3437.34 + i * 2.67, 3440.27 + i * 2.79, demos)
    } else {
      const hold = E(t, 3377.26, 3380.05)
      const generate = E(t, 3382.57, 3386.64)
      line(dx, yi + 109, dx + 284 * hold, yi + 109, G, 4, hold * (1 - generate))
      note('to generate', dx + 153, yi + 83, 48, G, t, 3382.16, 3386.5)
    }
  }
  put('vd', x, 628, 55, t, 3366.65, 3368.59)
  const z = win(t, 3380.21, 3385.37, 1.52)
  if (z) {
    annotation(x - 547, 167, -39, 606, L, z)
    note('Prefill', x - 725, 425, 51, L, t, 3380.45, 3381.97, z)
  }
  const range = win(t, 3343.27, 3347.62, 1.2) + win(t, 3410.02, 3413.33, 1.21)
  if (range) line(left - 49, y + 54, left - 49 + 461 * range, y + 54, Y, 3.5, range)
  const draw = win(t, 3429.57, 3436.29, 1.42)
  if (draw) line(left - 21, y + 51, left - 21 + 134 * draw, y + 51, G, 4, draw)
}
function promptNet(t) {
  const x = 960
  network(t, 960, 412, 1.12, 1, 3493.56, 3498.49)
  const fixed = E(t, 3496.66, 3499.67)
  note('fixed', 1177, 783, 55, Y, t, 3497.52, 3499.77)
  const v = win(t, 3499.21, 3512.3, 2.11)
  for (let j = 0; j < 3; j++) {
    vector(409, 333 + 91 * j, 279, 43, j === 2 ? C : L, E(t, 3499.43 + j * 0.83, 3502.76 + 0.54 * j))
    const a = 3502.41 + j * 1.17
    follow(t, [563, 333 + 91 * j], [681, 421 + 54 * (j - 1)], a, a + 1.87, C)
  }
  note('Context', 417, 609, 55, L, t, 3503.78, 3505.97)
  const u = win(t, 3515.21, 3521.63, 1.79)
  if (u) loop(t, x, 785, 59, 54, 3516.61, 3517.97, Y, u)
  follow(t, [1229, 422], [1402, 422], 3518.49, 3520.31, G)
  put('testq', 1516, 422, 73, t, 3520.42, 3523.61)
}
function medical(t) {
  const s = E(t, 3542.38, 3547.24)
  network(t, 960, 409, 1.09, 1, 3542.31, 3546.15)
  note('Scan', 366, 402, 68, C, t, 3548.93, 3551.28)
  follow(t, [456, 403], [678, 403], 3550.12, 3551.87, C)
  follow(t, [1244, 403], [1411, 403], 3551.03, 3552.57, G)
  note('Cancer?', 1584, 403, 64, W, t, 3551.57, 3553.4)
  const q = win(t, 3555.27, 3563.34, 1.45)
  if (q) loop(t, 960, 767, 55, 51, 3555.73, 3557.64, Y, q)
}
function draw(t) {
  const a = win(t, 3083.69, 3093.22, 3.1)
  if (t < 3090.57) scope(1 - E(t, 3087.47, 3090.57), () => align(a, -1, () => prev.blocks(t)))
  const b = win(t, 3129.06, 3140.74, 3.7)
  if (t >= 3087.11 && t < 3137.84) scope(1 - E(t, 3136.03, 3137.84), () => align(a + b, 1, () => intro(t)))
  if (t >= 3134.54 && t < 3200.68) scope(1 - E(t, 3195.86, 3199.17), () => align(b, -1, () => examples(t)))
  if (t >= 3177.06 && t < 3250.39) scope(1 - E(t, 3247.28, 3250.39), () => generic(t))
  const d = win(t, 3300.6, 3309.52, 3.13)
  if (t >= 3202.04 && t < 3306.83) scope(1 - E(t, 3303.71, 3306.83), () => align(d, -1, () => arithmetic(t)))
  const e = win(t, 3324.36, 3337.18, 3.28)
  if (t >= 3303.3 && t < 3334.22) scope(1 - E(t, 3331.64, 3334.22), () => align(d + e, 1, () => topics(t)))
  const f = win(t, 3468.92, 3494.5, 3.07)
  const g = win(t, 3491.43, 3536.65, 3.07)
  const h = win(t, 3537.76, 3566.73, 3.55)
  if (t >= 3327.31) align(e + f + g + h, -1, () => messages(t))
  if (f > 0) scope(win(t, 3471.01, 3494.45, 1.73), () => align(f + g, 1, () => arithmetic(3293.13)))
  if (g > 0) scope(win(t, 3493.52, 3534.59, 1.76), () => align(g, 1, () => promptNet(t)))
  if (h > 0) scope(win(t, 3541.42, 3563.29, 1.76), () => align(h, 1, () => medical(t)))
}
module.exports = { init, draw, messages }
