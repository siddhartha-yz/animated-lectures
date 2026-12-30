'use strict'
const {
  T,
  c,
  W,
  Y,
  C,
  G,
  P,
  B,
  L,
  R,
  M,
  O,
  K,
  mix,
  E,
  win,
  scope,
  curve,
  tip,
  arrow,
  line,
  disk,
  brace,
  label,
  note,
  init: load,
  put,
  eq,
  item,
  row,
  move,
  bounds,
  render,
  under,
  mark,
  frame,
  at,
  use,
  pass,
  spline,
  per,
  trace,
  path
} = require('./reasoning.cjs')
const { max, min, sin, cos, PI } = Math
const terms = {
  kllm: [T`\mathrm{LLM}`, C],
  kmdp: [T`\mathrm{MDP}`, W],
  kReward: [T`R`, G],
  kbrace: [T`\biggl\{`, G],
  kcomma: [',', W, 0.27],
  kgap: [T`\ldots`, M, 0.26],
  k1: [T`y_1`, Y, 0.08],
  kt: [T`y_t`, Y, 0.08],
  kprev: [T`y_{t-1}`, C, 0.09],
  kn: [T`y_n`, Y, 0.08],
  knext: [T`s_{t+1}`, C, 0.08],
  khist: [T`y_1,\ldots,y_{t-1}`, C, 0.11],
  kall: [T`y_1,\ldots,y_n`, Y, 0.11],
  kq: [T`x_1,\ldots,x_L`, C, 0.11],
  kd: [T`\ldots`, Y, 0.26],
  kyes: [T`1`, G],
  kno: [T`0`, R],
  ktag1: [T`\texttt{<answer>}`, C],
  ktag2: [T`\texttt{</answer>}`, C],
  kw: [T`\text{answer}`, Y],
  km: [T`\text{matches}`, G]
}
async function init() {
  await load(terms)
}
function trajectory(t) {
  const u = E(t, 3761.33, 3765.11),
    v = E(t, 3773.82, 3777.08),
    d = E(t, 3789.34, 3795.92)
  const f = E(t, 3831.19, 3835.31)
  const a = trace(960, 308 + 127 * v - 150 * d, 88)
  const ans = a[2],
    z = a[1],
    l = a[0].x,
    r = ans.x
  render(a)
  if (t < 3765.11) {
    brace(z.x, 235, z.w + 16, -30, L, 1 - u)
    label('supervised fine-tuning', z.x, 132, 60, W, 1 - E(t, 3761.33, 3761.98))
  }
  const pix = 1 - E(v, 0, 0.52)
  if (pix > 0) {
    disk(l, 610, 10, C, pix)
    disk(r, 610, 10, Y, pix)
    path(t, l + 13, 610, r - l - 36, 211, 1, 1, pix)
  }
  const yy = 235 + 127 * v - 150 * d
  brace(ans.x, yy, ans.w + 16, -30, G, u * (1 - v))
  note('reinforcement learning', ans.x, yy - 103, 56, G, t, 3761.76, 3764.31, 1 - v)
  mark({ ...z, h: z.h + 35 }, t, 3768.52, 3771.04, L)
  under(ans, t, 3771.09, 3773.71, G)
  frame(bounds(a), t, 3783.34, 3835.31, Y, 33)

  brace(960, 553 - 150 * d, 1508, 38, G, E(t, 3786.71, 3788.41) * (1 - f))
  put('ret', 960, 673 - 150 * d, 90, t, 3787.48, 3790.28, 1 - f)
  if (t >= 3791.72) {
    under(a[0], t, 3791.79, 3797.36, C)
    const b = row('ja', 960, 744, 77)[0]
    move(ans, b, E(t, 3798.07, 3801.62), 69, E(t, 3798.9, 3799.7) * (1 - f))
    note('based on', 960, 630, 49, W, t, 3807.87, 3810.51, 1 - f)
    under(b, t, 3810.74, 3814.38, Y)
    mark({ ...z, y: z.y - 4, h: z.h + 29 }, t, 3814.52, 3816.96, L)
    mark({ ...b, h: b.h + 33 }, t, 3817.14, 3819.12, G)
    mark({ ...ans, x: ans.x - 3, y: ans.y - 4, h: ans.h + 31 }, t, 3824.83, 3827.23, G)
  }
}
function notation(t) {
  const v = E(t, 3835.31, 3839.48),
    push = E(t, 3845.33, 3848.74)
  const a = trace(960, 285, 88),
    b = trace(518, 429, 47)
  if (t < 3867.95) {
    for (let i = 0; i < 3; i++) move(a[i], b[i], v, 0, 1 - E(t, 3861.56, 3864.81))
    put('ret', 1409, 429, 93, t, 3840.94, 3842.86, 1 - E(t, 3859.29, 3862.73))
  }
  const y = mix(245, 98, E(t, 3864.68, 3869.48))
  put('kllm', 518, y, 77, t, 3836.91, 3838.92, 1 - E(t, 3881.09, 3884.19))
  put('kmdp', 1409, y, 77, t, 3838.66, 3840.78, 1 - E(t, 3881.09, 3884.19))
  const lineY = E(t, 3844.91, 3851.52)
  line(980, 157, 980, 157 + 535 * lineY, M, 2.7, lineY * (1 - E(t, 3877.84, 3881.53)))
  const lift = E(t, 3879.47, 3883.45)
  if (t > 3864.33) {
    const point = row('kq kcomma k1 kcomma kd kcomma kn', 510 + 450 * lift, 429 - 317 * lift, 80, 819)
    const merge = E(t, 3877.57, 3879.42)
    point.forEach((p, i) => {
      p.x += i > 5 ? 24 : -24
      p.x += (i === 6 ? -24 : 24) * merge
    })
    const room = win(t, 3873.59, 3878.25, 0.64)
    point.forEach((p, i) => (p.x += room * (i < 2 ? -15 : i === 5 ? 14 : 0)))
    render(point.slice(0, 2), t, 3864.68, 3867.68)
    render(point.slice(2), t, 3867.93, 3872.47)
    frame(bounds(point, 2, 4), t, 3874.23, 3877.61, L, 11)
    frame(point[6], t, 3872.84, 3877.61, Y, 14)
    under(bounds(point, 2, 6), t, 3877.6, 3879.52, Y)
  }
}
function correspondence(t) {
  const squeeze = E(t, 3977.91, 3981.72),
    s = 80
  const y1 = 312 - 118 * squeeze,
    y2 = 512 - 118 * squeeze,
    y3 = 726 - 132 * squeeze
  const a = row('left jx kcomma khist right', 596, y1, s)
  const b = row('kt', 920, y2, s)
  const next = row('left jx kcomma khist kcomma kt right', 596, y3, s)
  const st = row('st', 1438, y1, 87)[0],
    act = row('at', 1438, y2, 87)[0]
  const after = row('knext', 1438, y3, 87)[0]
  const arrowAt = (y, start, end, col) => {
    const d = E(t, start, end)
    if (d > 0.03) arrow(1324, y, 1324 - 282 * d, y, col, 4.3, d, 20)
  }
  note('state', 1438, y1 - 91, 53, C, t, 3888.42, 3890.54)
  item(st, t, 3890.61, 3891.88)
  arrowAt(y1, 3891.89, 3893.17, C)
  render(a, t, 3894.52, 3899.31)
  under(a[1], t, 3906.98, 3909.16, C)
  under(a[3], t, 3909.36, 3911.49, C)
  note('action', 1438, y2 - 91, 53, Y, t, 3911.78, 3914.2)
  item(act, t, 3919.61, 3920.43)
  arrowAt(y2, 3920.45, 3921.87, Y)
  render(b, t, 3921.97, 3923.75)
  if (t < 3975.79) {
    mark(st, t, 3932.59, 3975.63, C, 15)
    mark(act, t, 3934.19, 3975.71, Y, 15)
    const A = 1 - E(t, 3973.07, 3975.79)
    spline(
      [
        [1508, y1 + 32],
        [1581, y1 + 49],
        [1594, y1 + 71],
        [1602, y1 + 95]
      ],
      E(t, 3935.03, 3936.13),
      C,
      4.1,
      A
    )
    spline(
      [
        [1500, y2 - 26],
        [1546, y2 - 72],
        [1566, y1 + 110],
        [1602, y1 + 95]
      ],
      E(t, 3936.07, 3936.91),
      Y,
      4.1,
      A
    )
    spline(
      [
        [1604, y1 + 95],
        [1733, y1 + 164],
        [1654, y3 - 79],
        [1513, y3 - 37]
      ],
      E(t, 3936.83, 3938.76),
      W,
      4.1,
      A
    )
  }
  item(after, t, 3937.83, 3939.44)
  under(a[3], t, 3942.43, 3944.75, C)
  under(b[0], t, 3944.22, 3946.97, Y)
  arrowAt(y3, 3949.64, 3952.39, C)
  if (t >= 3951.73) {
    for (let i = 0; i < 4; i++) {
      const d = 3952.13 + i * 0.86
      move(a[i], next[i], E(t, d, d + 1.4), 38, E(t, d + 0.33, d + 0.72))
    }
    item(next[4], t, 3956.52, 3957.41)
    move(b[0], next[5], E(t, 3956.91, 3958.81), 25, E(t, 3957.51, 3958.12))
    item(next[6], t, 3958.67, 3959.33)
    under(next[5], t, 3958.44, 3961.41, Y)
    frame(bounds(next), t, 3961.53, 3965.27, C)
    mark(act, t, 3967.03, 3970.05, Y)
  }
}
function terminal(t) {
  const e = E(t, 4003.72, 4008.52)
  const lift = E(t, 4047.35, 4052.03)
  const typed = row(
    'left jx kcomma k1 kcomma kd kcomma kn right',
    mix(596, 960, e),
    776 - 519 * e,
    76 + 15 * e
  )
  const g = row('kReward', mix(1438, 960, e) - 432 * lift, 776 - 156 * e, 87)[0]
  item(g, t, 3984.75, 3986.13)
  put('reward', 1438, 781, 77, t, 3980.82, 3983.68, 1 - E(t, 3983.95, 3984.75))
  const u = E(t, 3994.32, 3996.16)
  if (u > 0.05) arrow(1325, 776, 1325 - 272 * u, 776, G, 4.5, u * (1 - e), 20)
  render(typed, t, 3996.07, 4000.64)
  under(bounds(typed), t, 4000.71, 4003.16, G)
  if (t >= 4007.71) {
    const block = bounds(typed, 5, 7)
    under(block, t, 4008.67, 4044.52, Y)
    brace(block.x, 371, block.w + 16, 28, Y, win(t, 4011.27, 4049.04, 1.12))
    note('answer', block.x, 471, 59, Y, t, 4011.23, 4013.5, 1 - E(t, 4047.35, 4049.04))
    note('matches ground truth?', 960, 776, 63, W, t, 4014.34, 4019.13, 1 - E(t, 4046.78, 4050.08))
    under(g, t, 4034.7, 4037.81, G)
    mark(g, t, 4043.24, 4045.13, G)
  }
}
function reward(t) {
  const lift = E(t, 4050.04, 4054.51)
  const out = E(t, 4130.94, 4133.96)
  const ex = E(t, 4083.21, 4087.42)
  const ty = E(t, 4103.92, 4107.74),
    d = E(t, 4109.27, 4112.17)
  const top = 245 - 64 * ex + 182 * ty
  if (t > 4052.03) put('kReward', 528, 620, 87, 1, -1, 0, 1 - out)
  scope(1 - out, () => {
    put('eq', 652, 620, 78, t, 4056.83, 4058.33)
    put('kbrace', 781, 620, 94, t, 4057.48, 4059.12)
    put('kyes', 902, 550, 80, t, 4058.28, 4060)
    note('if matched', 1163, 550, 61, W, t, 4060.08, 4061.92)
    put('kno', 902, 698, 80, t, 4062.04, 4063.39)
    note('otherwise', 1163, 698, 61, W, t, 4063.19, 4064.47)
    const y = win(t, 4112.69, 4114.92, 0.38)
    const n = win(t, 4114.91, 4116.41, 0.35)
    brace(1100, 618, 466, 23, G, y)
    brace(1100, 762, 466, 23, R, n)
  })
  const seq = row('left jx kcomma k1 kcomma kd kcomma kn right', 960, 257, 91)
  const v = E(t, 4080.68, 4085.82)
  render(seq, t, -1, 0, 1 - E(t, 4080.68, 4083.03))
  if (t < 4085.82) under(bounds(seq, 5, 7), t, 4070.31, 4074.62, Y)
  if (t > 4082.5) {
    const f = E(t, 4118.39, 4123.02),
      tag = 1 - ty + f
    const ans = row('kw', 960, 210 + 92 * ty - 92 * f, 79)[0]
    const a = 1 - E(t, 4133.71, 4135.51)
    scope(a, () => {
      item(ans, t, 4083.02, 4085.51)
      put('ktag1', 541, 210, 70, t, 4088.45, 4091.16, tag)
      put('ktag2', 1379, 210, 70, t, 4092.21, 4095.41, tag)
      under(ans, t, 4099.14, 4103.83, Y)
      note('parser', 960, 107, 56, C, t, 4104.48, 4106.35, 1 - E(t, 4108.15, 4109.21))
      note('ground truth', 960, 97, 59, W, t, 4109.57, 4111.91, 1 - f)
      spline(
        [
          [960, 161],
          [960, 184],
          [960, 200],
          [960, 221]
        ],
        d * (1 - f),
        G,
        4,
        1 - f
      )
    })
  }
  if (t > 4129.44) last(t)
}
function last(t) {
  const a = E(t, 4132.46, 4136.28)
  const p = row('alg alg2', 960, 589, 88)
  p[0].x -= 131
  p[1].x += 131
  const seq = row('left jx kcomma k1 kcomma kd kcomma kn right', 960, 194, 91)
  render(seq, t, 4135.58, 4138.46)
  put('ret', 960, 388, 79, t, 4134.4, 4136.43)
  item(p[0], t, 4134.24, 4135.84)
  item(p[1], t, 4136.04, 4137.61)
  for (let [i, it] of p.entries()) {
    const z = E(t, 4135.02 + 2 * i, 4136.11 + 2 * i)
    spline(
      [
        [960, 451],
        [960, 493],
        [it.x, 480],
        [it.x, 515]
      ],
      z,
      i ? C : Y,
      4
    )
  }
}
function draw(t) {
  if (t < 3835.31) trajectory(t)
  if (t >= 3835.31 && t < 3981.72) scope(1 - E(t, 3977.91, 3981.72), () => notation(t))
  if (t >= 3884.19 && t < 4008.52) scope(1 - E(t, 4002.54, 4005.24), () => correspondence(t))
  if (t > 3976.03 && t <= 4052.03) terminal(t)
  if (t > 4052.03) reward(t)
}
module.exports = { draw, init, last }
