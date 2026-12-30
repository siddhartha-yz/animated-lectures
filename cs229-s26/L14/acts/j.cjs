'use strict'
const {
  c,
  K,
  C,
  G,
  O,
  Y,
  W,
  L,
  P,
  M,
  R,
  B,
  scope,
  at,
  view,
  put,
  eq,
  row,
  item,
  move,
  render,
  trace,
  line,
  dot,
  ray,
  dash,
  lerp,
  E,
  win,
  mix,
  circ,
  stroke,
  loop,
  bezier,
  book,
  network,
  frame,
  bounds,
  note,
  textFont,
  box,
  under,
  per
} = require('./seq.cjs')
const { init, mt, A, I, cols, smallLayer, closed } = require('./heads.cjs')
const { PI, sin, cos, min, max, abs, exp } = Math
function separate(t) {
  const left = E(t, 4000.18, 4006.85)
  const grow = E(t, 4077.81, 4080.49)
  const lift = E(t, 4095.37, 4101.53)
  const size = 77 - 9 * left - 12 * grow
  const y = 500 - 180 * lift
  const dy = 219 - 28 * grow - 12 * lift
  const wide = 960 - 265 * left - 244 * grow
  const mid = E(t, 4123.45, 4127.83)
  const view2 = E(t, 4148.13, 4150.97)
  const keep = 1 - E(t, 4171.82, 4177.34)
  const emphasis = E(t, 4205.11, 4209.11)
  const wait = E(t, 4226.13, 4228.67)
  const points = []
  if (t < 4005.36) scope(1 - E(t, 4001.27, 4005.3), () => mt.end(t))
  const inTime = [
    [3976.21, 3978.24, 3979.53, 3980.83],
    [4017.83, 4019.21, 4020.53, 4022.56],
    [4080.19, 4081.43, 4082.87, 4084.11]
  ]
  const outTime = [
    [3993.42, 3994.84, 3995.76, 3997.18],
    [4023.13, 4024.46, 4026.11, 4028.63],
    [4081.76, 4083.24, 4084.22, 4086.17]
  ]
  for (let i = 0; i < 3; i++) {
    if ((i === 1 && t < 4006.96) || (i === 2 && t < 4079.38)) continue
    const x = i === 2 ? cols[2] : mix(i === 0 ? 960 - 419 * left : 1379, cols[i], grow)
    const p = [3981.14, 4007.13, 4080.01][i]
    const a = E(t, p, p + 2.57)
    const deck = E(t, 4172.76, 4178.59) * (1 - emphasis)
    const w = 1 - E(deck, 0, 0.41)
    const t0 = inTime[i]
    const t1 = outTime[i]
    const n = E(t, 4012.58, 4014.83)
    const ids = ['head1', 'head2', 'headn']
    A.block(x, y, wide, 110, a, B, i === 2 ? grow : 1)
    if (i === 0) put('att1', x, y, 62, t, 3986.27, 3989.34, 1 - E(n, 0, 0.23))
    const start = [4013.41, 4010.04, 4126.12][i]
    const e = [4015.17, 4012.91, 4129.41][i]
    put(ids[i], x, y, 60 - 6 * grow, t, start, e)
    if (i === 2) put('dots', x - 271, y, 37, t, 4128.87, 4130.11)
    const cs = [-1, 0, 1]
    const ps = []
    for (let [j, a] of cs.entries()) {
      const X = x + wide * 0.329 * a
      const kind = ['1', '2', 'T'][j]
      const sec = i === 2 && j === 1 ? 1 : 0
      const orig = j === 1 ? 'dots' : 'hi' + kind
      const label = j === 1 ? 'dots' : 'ho' + kind
      const input = put(orig, X, y + dy, size, t, t0[j], t0[j + 1], w)
      if (j !== 1) {
        ray(
          [X, y + dy - 62],
          [X, y + 73],
          E(t, i === 0 ? 3983.04 : t0[j] + 0.34, i === 0 ? 3984.1 : t0[j + 1] + 0.94),
          L,
          3.9,
          12,
          w
        )
        ray([X, y - 72], [X, y - dy + 63], E(t, t1[j] - 0.87, t1[j] + 0.12), B, 3.9, 12)
      }
      const u = i === 0 ? 4073.12 + j * 0.69 : i === 1 ? 4076.42 + j * 0.6 : 4080.66
      const x2 = i === 2 ? mid : 0
      const id = i === 2 ? (mid > 0.48 ? 'n' : '3') : String(i + 1)
      const key = 'r' + kind + id
      const h = E(t, u, u + 1.24)
      if (i !== 2)
        put(label, X, y - dy, size, t, t1[j], t1[j + 1], j === 1 ? 1 - E(view2, 0, 0.32) : 1 - E(h, 0, 0.27))
      if (i === 2 && j === 1) put('dots', X, y - dy, 50, t, t1[j], t1[j + 1], 1 - E(view2, 0, 0.32))
      const Y0 = y - dy
      let out
      if (j !== 1)
        out = put(
          key,
          X,
          Y0,
          size,
          t,
          i === 2 ? t1[j] : u + 0.44,
          i === 2 ? t1[j + 1] : u + 1.66,
          i === 2 ? 1 - 0.82 * Math.sin(PI * mid) : 1
        )
      else out = put(key, X, Y0, size, t, 4149.29 + 0.92 * i, 4150.69 + 1.26 * i)
      if (j === 0)
        loop(t, X, Y0, 72, 54, 4102.23 + i * 0.91, 4103.83 + i * 0.98, B, 1 - E(t, 4146.67, 4148.75))
      if (j === 1) under(out, t, 4151.81 + i * 0.45, 4158.25, B)
      if (j !== 1 && t > 4019.94) under(input, t, 4020.36 + j * 0.41, 4023.83, L)
      ps.push(out)
    }
    points.push(ps)
    if (i < 2)
      per(t, 4035.03, 4056.14, () => {
        const row0 = row('Q' + (i + 1) + ' comma K' + (i + 1) + ' comma V' + (i + 1), x, 138, 64)
        render(row0, t, 4039.84, 4044.71)
        under(bounds(row0), t, 4046.06, 4050.14, i ? Y : C)
        under({ x, y, w: 193, h: 52 }, t, 4035.12, 4039.67, B)
      })
    if (deck > 0.38)
      scope(E(deck, 0.38, 1), () => {
        const z = E(t, 4183.07 + 7 * i, 4186.79 + 8 * i)
        const Xs = Array.from({ length: 7 }, (_, j) => x + (j - 3) * 62)
        const v = i === 0 ? G : i === 1 ? P : L
        for (let [j, X] of Xs.entries()) {
          const p = (i === 0 && j === 1) || (i === 1 && (j === 3 || j === 4))
          const D = p ? z : 0
          dot(X, 571, p && z > 0.21 ? v : L, 10 + 3 * D)
          trace(
            [X, 550],
            [x, 402],
            E(t, 4176.01 + i * 0.85, 4179.99 + i * 0.75),
            D ? v : L,
            2.5 + 3 * D,
            p ? 1 : 0.35
          )
        }
        if (i < 2)
          put(i === 0 ? 'entity' : 'sentiment', x, 678, 53, t, i ? 4193.39 : 4185.14, i ? 4197.54 : 4188.21)
      })
  }
  return { points, y }
}
function concatenate(t, all) {
  if (all.length < 3) return
  const first = row('cat left r11 comma r12 comma dots comma r1n right product wO to ho1', 960, 725, 68)
  const second = row('cat left r21 comma r22 comma dots comma r2n right product wO to ho2', 960, 725, 68)
  const room = win(t, 4129.67, 4134.63, 0.79) + win(t, 4207.3, 4212.33, 0.8)
  for (const arr of [first, second]) arr.forEach((p, i) => (p.x += room * (i < 2 ? -20 : i > 8 ? 20 : 0)))
  const seq = t < 4149 ? first : second
  const focus = E(t, 4147.55, 4150.03)
  const weights = E(t, 4171.84, 4175.19)
  const w = 1 - weights + E(t, 4207.13, 4209.05)
  const a = [
    4107.26, 4109.06, 4110.11, 4111.66, 4112.2, 4113.72, 4114.27, 4115.87, 4117.04, 4125.21, 4133.58, 4134.56,
    4138.72, 4140.96, 4144.47
  ]
  for (let [i, p] of first.entries()) {
    const q = second[i]
    if (![2, 4, 8, 13].includes(i)) {
      item(p, t, a[i], a[i + 1], w)
      if (i === 11) under(p, t, 4135.39, 4139.52, O)
    } else {
      item(p, t, i === 8 ? 4122.34 : a[i], a[i + 1], w * (1 - focus))
      const j = [2, 4, 8, 13].indexOf(i)
      if (j === 3) item(q, t, 4157.65, 4159.49, w)
      else item(q, t, 4150.86 + j * 1.4, 4152.67 + j * 1.32, w)
    }
  }
  if (t < 4149.12) {
    under(first[13], t, 4145.18, 4148.62, B)
    frame(bounds(first, 2, 8), t, 4130.47, 4133.83, C, 12)
  }
  if (t > 4152.14) {
    under(second[11], t, 4156.31, 4158.91, O)
    under(second[13], t, 4158.21, 4161.19, B)
    frame(bounds(second, 2, 8), t, 4208.12, 4211.52, B, 12)
    under(second[11], t, 4211.59, 4213.5, O)
    under(second[13], t, 4213.34, 4215.49, B)
  }
}
function aggregate(t) {
  const r = E(t, 4229.89, 4230.93)
  const up = E(t, 4237.96, 4241.63)

  const xs = cols

  const inspect = 1 - E(t, 4244.57, 4246.11)

  if (t < 4247.96)
    scope(inspect, () => {
      smallLayer(t, 960, 669, 1514, 114, r, true)
      for (let i = 0; i < 3; i++) {
        const x = cols[i]
        const k = E(t, 4234 + 0.51 * i, 4236.56 + 0.41 * i)
        ray([x, 579], [x, 500], k, B, 4.8, 16)
        A.block(x, 433, 207, 84, k, Y)
        put('mlp', x, 433, 50, t, 4234.68 + 0.46 * i, 4237.11 + 0.33 * i)
        ray([x, 369], [x, 278], up, L, 4.8, 16)
      }
      // The top row is the same object in the compact view. Draw it only once.
    })
  if (t < 4244.52) smallLayer(t, 960, 193, 1514, 114, up, true)
  if (t >= 4244.52) {
    const s1 = E(t, 4244.52, 4246.11)
    const bz = E(t, 4273.18, 4278.38)
    const tall = E(t, 4280.82, 4286.42)
    const x = 960
    const shift = E(t, 4320.13, 4321.44)
    const y = 316 + 178 * E(t, 4314.11, 4319.58)
    const w = 1490 + 48 * shift
    const fade = 1 - E(t, 4312.53, 4314.16) + shift
    if (fade > 0)
      smallLayer(
        t,
        960,
        y - 123 * (1 - E(t, 4244.52, 4247.72)),
        mix(1514, w, s1),
        mix(114, 123 + 10 * shift, s1),
        fade,
        true
      )
    scope(s1, () => {
      const id = put('nH', 960 - 102 * E(t, 4250.01, 4252.11), 578, 83, t, 4244.73, 4247.29, 1 - bz)
      under(id, t, 4248.1, 4250.34, B)
      eq('approx hundred', 1047, 578, 65, t, 4251.43, 4253.61, 1 - bz)
      put('params', 960, 745, 54, t, 4267.16, 4270.27, 1 - bz)
      if (bz > 0 && t < 4314.11) {
        scope(bz * (1 - E(t, 4310.44, 4312.62)), () => {
          const x = 960,
            cy = 645
          const width = 549 + 784 * tall
          const h = 229
          const n = 18 + (16 * Math.round(tall * 5)) / 5
          I.square(t, x, cy, width, h, 4278.92, 4281.4)
          for (let row = 0; row < 5; row++)
            for (let j = 0; j < 18; j++) {
              dot(
                x + ((j - 8.5) * (width - 104)) / 17,
                cy + (row - 2) * 38,
                O,
                7.74 * E(t, 4279.33 + 0.09 * j, 4281.47 + 0.09 * j)
              )
            }
        })
      }
      const big = E(t, 4311.69, 4313.69) - E(t, 4319.4, 4321.14)
      if (big)
        scope(big, () =>
          network(
            354,
            535 - 83 * E(t, 4313, 4315) - 217 * E(t, 4318.17, 4320.64),
            1212,
            54 + 34 * E(t, 4313, 4315) - 26 * E(t, 4318.17, 4320.64),
            1
          )
        )
      if (shift)
        scope(shift, () => {
          for (let [i, x] of A.cols.entries()) {
            const key = ['hi1', 'hi2', 'dots', 'hiT'][i]
            put(key, x, 743, 72, t, 4322.06 + i * 0.42, 4324.36 + i * 0.46)
            const a = E(t, 4323.17 + i * 0.37, 4325.14 + i * 0.39)
            ray([x, 671], [x, 577], a, L, 4, 16)
            const b = E(t, 4324.12 + i * 0.37, 4326.01 + i * 0.39)
            ray([x, 408], [x, 306], b, B, 4, 16)
            A.block(x, 240, 213, 83, b, Y)
            put('mlp', x, 240, 48, t, 4324.17 + i * 0.49, 4326.6 + i * 0.43)
          }
        })
    })
  }
}
function draw(t) {
  if (t < 4231.53)
    scope(1 - E(t, 4229.63, 4231.51), () => {
      const { points, y } = separate(t)
      if (t >= 4106.26) scope(1 - E(t, 4228.51, 4230.11), () => concatenate(t, points))
    })
  if (t >= 4228.54) aggregate(t)
}
module.exports = { init, draw }
