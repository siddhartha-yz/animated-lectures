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
  feat,
  dot,
  objective,
  preopt,
  trained,
  probe,
  head,
  block,
  cell,
  a,
  b,
  pair,
  rankrow,
  compact,
  lr,
  update
} = require('./lowrank.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math

const fwd = 'left WW0 plus AA BB right x',
  expansion = 'WW0 x plus AA left BB x right'
async function init() {
  await load({
    WT0: [T`W_0^\top`, Y],
    WT: [T`W^\top`, Y],
    gx: [T`\nabla_x\ell`, C],
    gw: [T`\nabla_W\ell`, Y],
    ga: [T`\nabla_A\ell`, C],
    gb: [T`\nabla_B\ell`, L],
    ratio: [T`10\%`, G],
    ask: [T`\text{?}`, W],
    a1: [T`A_1`, C, 0.064],
    a2: [T`A_2`, C, 0.064],
    ak: [T`A_k`, C, 0.064],
    b1: [T`B_1`, L, 0.064],
    b2: [T`B_2`, L, 0.064],
    bk: [T`B_k`, L, 0.064],
    vdot: [T`\vdots`, W]
  })
}
function motivation(t) {
  const r = E(t, 4067.13, 4071.84)
  scope(1 - r, () => rankrow(t))
  const start = row('WW plus AA BB', 960, 94, 89),
    end = row(lr, 960, 100, 76)
  const u = E(t, 4076.53, 4081.72)
  for (const j of [1, 2, 3]) move(start[j], end[j + 3], E(u, 0, 0.78))
  item(start[0], 1, -1, 0, 1 - E(u, 0, 0.35))
  render(end.slice(0, 4), t, 4078.83, 4081.72)
  item(end[7], t, 4080.27, 4081.72)
  const y = 439
  block(518, y, 368, 368, Y)
  put('plus', 842, y, 94)
  pair(1052, 439, 368, 72)
  put('rr', 1052, 180, 57, 1, -1, 0, 1 - u)
  put('dd', 518, 180, 57, 1, -1, 0, 1 - u)
  put('dd', 260, y, 57, 1, -1, 0, 1 - u)
  put('dd2', 518, 742, 80, t, 4069.69, 4071.77)
  put('drr', 1252, 742, 80, t, 4070.66, 4073.22)
  under(end[0], t, 4082.4, 4085.43, G)
  under({ x: 1252, y: 742, w: 130, h: 66 }, t, 4090.73, 4094.92, G)
  under(end[3], t, 4098.86, 4105.25, Y)
}
function forward(t) {
  const pass = E(t, 4119.44, 4122.09),
    o = E(t, 4131.87, 4134.96)
  const original = row(fwd, 960, 436 - 308 * pass, 111 - 19 * pass)
  const parts = row(expansion, 960, 435, 101)
  if (t < 4121.51) {
    const marks = [4111.52, 4112.11, 4113.61, 4114.07, 4114.54, 4115.18, 4116.48]
    original.forEach((v, j) => item(v, t, marks[j], marks[j] + 1.06))
  } else render(original)
  const u = E(t, 4121.61, 4124.14),
    v = E(t, 4127.95, 4130.27)
  if (t >= 4121.61) {
    move(original[1], parts[0], u, 42, u)
    move(original[6], parts[1], u, 56, u)
    ;[
      [2, 2],
      [3, 3],
      [4, 5],
      [6, 6]
    ].forEach(([i, j]) => move(original[i], parts[j], v, 47, E(v, 0.32, 0.64)))
    ;[4, 7].forEach(i => item(parts[i], v, 0.56, 1))
    under(original[1], t, 4122.08, 4132.07, Y)
    under(original[6], t, 4122.62, 4132.07, C)
    under(bounds(parts, 0, 1), t, 4125.77, 4129.43, Y)
    under(bounds(parts, 3, 7), t, 4130.11, 4131.63, G)
    under(bounds(parts, 0, 1), t, 4131.39, 4133.99, Y)
  }
  if (t < 4132) return
  const ax = parts[0].x
  follow(t, [ax - 42, 542], [ax - 42, 643], 4133.51, 4135.86, P, 0)
  const q = put('WT0', ax - 42, 728, 93, t, 4135.34, 4137.44)
  note('Backward', ax + 260, 729, 54, P, t, 4133.63, 4135.12)
  under(parts[0], t, 4137.39, 4139.5, Y)
  under(q, t, 4141.91, 4145.21, Y)
}
function grads(t) {
  const z = E(t, 4161.78, 4165.74),
    s = E(t, 4174.39, 4176.04)
  const r = E(t, 4177.96, 4182.21)
  const x = 960 + 361 * z,
    y = 235
  const ww = put('gw', x, y, 91, t, 4153.34, 4155.43, 1 - s)
  block(x, 535, 371, 371, Y, E(t, 4155.71, 4159.25), { alpha: 1 - s })
  const xx = put('gx', 551, y, 91, t, 4162.56, 4165.39)
  const lineX = E(t, 4163.57, 4166.19)
  block(551, 535, 38, 371, C, lineX, { n: 1 })
  under(xx, t, 4171.56, 4174.94, C)
  if (s > 0) {
    const f = eq('ga sep gb', x, y, 83, t, 4175.83, 4178.73)
    pair(x - 225, 535, 371, 67, E(t, 4176.94, 4179.91), E(t, 4178.42, 4181.44))
    eq('drr', x + 58, 587, 80, t, 4183.51, 4186.5)
    under(bounds(f, 0, 2), t, 4186.38, 4188.73, G)
  }
}
function compute(t) {
  // Keep the factors still while the class decides what costs remain.
  const r = E(t, 4105.69, 4109.07)
  if (t < 4109.07) scope(1 - r, () => motivation(t))
  if (t > 4106.29 && t < 4155.95)
    scope(1 - E(t, 4154.04, 4156.54), () => {
      const u = win(t, 4106.29, 4115.44, 2.19)
      if (u) scope(u, () => eq(update, 960, 201, 87))
      scope(1 - E(t, 4153.02, 4155.18), () => forward(t))
    })
  if (t > 4153.34 && t < 4198.45) scope(1 - E(t, 4195.74, 4198.45), () => grads(t))
}
function storage(t) {
  const u = E(t, 4204.83, 4210.64),
    z = E(t, 4229.85, 4236.78)
  const x = 960 - 480 * u
  const h = 444 + 33 * z,
    d = 362 - 37 * z
  const w0 = put('WW0', x, 154, 85, t, 4194.01, 4196.81)
  block(x, h, d, d, Y, E(t, 4196.89, 4202.43))
  under(w0, t, 4208.14, 4212.35, Y)
  note('Frozen', x, 737, 55, Y, t, 4218.9, 4221.9)
  if (t < 4212.55) return
  const p = E(t, 4213.43, 4217.46),
    v = E(t, 4280.81, 4287.49)
  const r = E(t, 4222.41, 4226.27)
  const qx = 1186 + 69 * z,
    qy = 439 - 205 * z
  const a = eq('AA sep BB', qx, 151 - 34 * z, 67, t, 4213.01, 4216.46)
  function pairline(x, y, p) {
    const u = E(p, 0, 0.7),
      v = E(p, 0.3, 1)
    block(x - 93, y, 61, 128, C, u, { m: 7, n: 3 })
    block(x + 67, y - 34, 139, 60, L, v, { m: 3, n: 7, weight: (i, j) => cell(i, j, 11.3) })
  }
  if (!z) {
    pair(1065, 439, 360, 63, p, p)
    note('Momentum', 1316, 742, 54, P, t, 4224.51, 4227.45, 1 - E(t, 4228.94, 4230.06))
  } else {
    const u = mix(1065, qx - 93, z),
      d = mix(360, 128, z),
      r = mix(63, 61, z)
    block(u, qy, r, d, C, 1, { n: 3, m: 12 })
    block(u + mix(253, 160, z), qy - (d - r) / 2, mix(360, 139, z), r, L, 1, {
      m: 3,
      n: 12,
      weight: (i, j) => cell(i, j, 11.3)
    })
  }
  if (!z) return
  const yy = [234, 456, 678]
  const cols = [G, O, P]
  const labels = ['Parameters', 'Gradient', 'Momentum']
  for (let j = 0; j < 3; j++) {
    const st = [4237.09, 4239.89, 4242.4][j]
    note(labels[j], 918, yy[j], 50, cols[j], t, st, st + 1.94)
    if (!j) continue
    const p = E(t, st + 0.26, st + 2.83),
      w = mix(523, 292, v),
      m = 1352
    const cut = E(t, 4282.4 + j * 0.48, 4286.04 + j * 0.47)
    block(m, yy[j], w * (1 - cut), 100, cols[j], p, {
      m: 4,
      n: 17,
      brackets: 1 - cut,
      alpha: 1 - E(cut, 0, 0.45)
    })
    if (cut) scope(E(cut, 0.45, 1), () => pairline(1255, yy[j], 1))
  }
  under({ x: 918, y: 678, w: 240, h: 44 }, t, 4246.43, 4255.54, P)
  const e = win(t, 4261.13, 4279.49, 0.9)
  // Keep both estimates explicitly interrogative. The lecturer retracts the first.
  note('12 × ?', 1391, 811, 58, P, t, 4261.26, 4263.4, e * (1 - E(t, 4274.8, 4276.4)))
  note('6 × ?', 1391, 811, 58, P, t, 4276.33, 4277.96, e)
  under(w0, t, 4282.87, 4285.68, Y)
  under(bounds(a), t, 4285.62, 4287.9, G)
}

function sharding(t) {
  const y1 = 377,
    y2 = 593
  const x0 = 960
  const labels = ['Gradient', 'Momentum']
  const colors = [O, P]
  const n = 3
  const shard = E(t, 4304.22, 4312.77)
  const e = E(t, 4328.2, 4333.2) - E(t, 4335.01, 4341.48)
  for (let i = 0; i < n; i++) {
    const shift = (i - 1) * (345 + 176 * shard)
    const x = x0 + shift
    for (let j = 0; j < 2; j++) {
      const y = [y1, y2][j] + e * 56
      const offset =
        E(t, 4344.73 + 1.26 * i, 4346.39 + 1.26 * i) * (1 - E(t, 4348.08 + 1.26 * i, 4349.54 + 1.26 * i))
      block(x, y, 315, 124, colors[j], E(t, 4291.46 + j, 4293.28 + j), {
        n: 11,
        m: 4,
        weight: (k, l) => cell(k, l + 11 * i, j + 5),
        brackets: shard
      })
      if (offset) line(x - 148, y + 85, x + 148, y + 85, colors[j], 5.2, offset)
    }
    note('GPU', x, 783, 54, M, t, 4304.27 + i * 0.43, 4306.56 + i * 0.43)
    if (e > 0) scope(e, () => block(x, 205, 129, 129, Y, 1, { m: 9, n: 9 }))
  }
  labels.forEach((label, j) => {
    note(
      label,
      960,
      j ? 199 : 113,
      53,
      colors[j],
      t,
      4289.67 + 1.82 * j,
      4291.6 + 1.82 * j,
      1 - E(t, 4324.45, 4327.55)
    )
  })
}
function threshold(t) {
  const z = E(t, 4388.11, 4394.68)
  const u = E(t, 4395.05, 4402.46)
  const r = E(t, 4412.07, 4415.94)
  const x = 960,
    y = 435
  const width = 794,
    hh = 267,
    gap = 78,
    capacity = width + gap
  const filled = 1.068 * (1 - 0.1 * r)
  const start = x - width / 2
  const b = eq('WW0 x plus AA left BB x right', 960, 231 - 38 * z, 77, t, 4370.94, 4375.32)
  const m = eq(update, 960, 630 + 87 * z, 80, t, 4374.65, 4377.87, 1 - E(z, 0, 0.33))
  under(bounds(b, 0, 1), t, 4379.4, 4384.6, Y)
  if (z > 0)
    scope(z, () => {
      scope(1 - E(t, 4420.92, 4424.01), () => {
        const draw = (x, k) => {
          c.beginPath()
          c.rect(x, y - hh / 2, width, hh)
          stroke(M, 4)
          label('GPU', x + width / 2, y + hh * 0.5 + 67, 57, M, E(z, 0.33, 0.67))
          const fill = max(0, min(1, filled * u - k)) * width
          if (fill > 0) {
            c.save()
            c.beginPath()
            c.rect(x + 7, y - hh / 2 + 6, fill - 10, hh - 12)
            c.clip()
            block(x + width / 2, y, width - 20, hh - 20, k === 0 ? Y : O, 1, { n: 29, m: 8, brackets: 0 })
            c.restore()
          }
        }
        const slide = E(t, 4396.4, 4402.9) * (1 - E(t, 4414.37, 4417.72))
        draw(start - (slide * capacity) / 2, 0)
        if (slide) scope(E(slide, 0.84, 1), () => draw(start + capacity / 2, 1))
        const pct = eq('sub ratio', 960, 776, 72, t, 4411.95, 4413.88)
      })
    })
}
function tenancy(t) {
  const share = E(t, 4427.83, 4432.97),
    ready = E(t, 4449.3, 4453.37)
  const y = 470
  const shrink = E(t, 4523.03, 4527.76)
  const w = 395 - shrink * 39
  const x = 960 - 468 * share
  // The teacher writes a single W0. All the adapter rows address it.
  block(x, y, w, w, Y, E(t, 4423.84, 4427.89))
  const term = put('WW0', x, y - w / 2 - 121, 87, t, 4452.41, 4454.59)
  under(term, t, 4479.55, 4484.21, Y)
  const items = ['a1 b1', 'a2 b2', 'ak bk']
  const stop = [4468.22, 4473.04, 4476.01]
  const start = [4465.02, 4470.71, 4474.39]
  const pulse = win(t, 4495.53, 4501.85, 1.66)
  const route = win(t, 4514.03, 4559.2, 0.75)
  const cold = win(t, 4532.74, 4545.49, 2.06)
  const swap = E(t, 4522.04, 4523.83) - E(t, 4545.59, 4549.28)
  const chosen = 255 + 176 * swap
  const translate = E(t, 4536.31, 4539.45)
  const X = 1168 - 54 * shrink
  if (t < 4459.92) {
    const m = 1 - E(t, 4456.13, 4459.87)
    if (m)
      scope(m, () => {
        for (let j = 0; j < 3; j++) {
          const v = E(t, 4433.89 + 0.52 * j, 4435.72 + 0.57 * j)
          const yy = 244 + 187 * j
          pair(X - 16, yy, 128, 32, v, v, j)
          bezier(x + 252, y + (yy - y) * 0.32, X - 91, yy, v, G, (j - 1) * 68)
        }
      })
    return
  }
  const tag = put('plus', 850, 255, 81, t, 4464.09, 4465.15, 1 - E(t, 4513.18, 4514.61))
  for (let j = 0; j < 3; j++) {
    const yy = [255, 431, 710][j]
    const id = row(items[j], X, yy, 74)
    const p = E(t, start[j], stop[j])
    if (!p) continue
    render(id, t, start[j], stop[j])
    const xx = X + 255
    const u = E(t, start[j] + 0.55, stop[j] + 0.21)
    const shift = cold * (j === 1 ? 1 - translate : 1) * 240
    const xx2 = xx + shift
    pair(xx2, yy, 112, 29, u, u, j)
    if (pulse > 0)
      scope(pulse, () => {
        block(1756, yy, 132, 132, Y, 1, { m: 9, n: 9 })
      })
    if (j === 0) under(bounds(id), t, 4485.23, 4489.58, G)
  }
  put('vdot', X, 555, 65, t, 4473.01, 4474.55)
  put('vdot', X + 318 + cold * 240, 555, 65, t, 4473.01, 4474.55)
  if (route > 0)
    scope(route, () => {
      const q = E(t, 4514.09, 4516.28)
      put('plus', 837, chosen, 78)
      line(741, chosen, 791, chosen, Y, 4, q)
      arrow(988, chosen, 905, chosen, G, 4, q, 15)
      const m = E(t, 4516.03, 4518.76)
      if (m) {
        c.beginPath()
        c.moveTo(741, chosen)
        c.lineTo(741, y)
        c.lineTo(x + w / 2 + 14, y)
        stroke(Y, 3.9, m)
      }
      under({ x: X, y: 255, w: 187, h: 66 }, t, 4519.87, 4522.07, G)
      under({ x: X, y: 431, w: 187, h: 66 }, t, 4522.25, 4525.03, G)
    })
  const load = E(t, 4524.51, 4530.05)
  if (load > 0) {
    const cm = win(t, 4532.63, 4545.72, 2.38)
    const xgpu = X + 329 - 33 * cm
    note('GPU', xgpu, 95, 53, M, t, 4524.77, 4527.72, 1 - E(t, 4545.68, 4548.82))
    note('CPU', X + 585, 95, 53, M, t, 4533.69, 4536.85, cm)
    const lineX = X + 458
    line(lineX, 148, lineX, 816, M, 2.5, E(cm, 0.97, 1) * (1 - win(t, 4535.98, 4539.69, 0.34)))
  }
}
function draw(t) {
  if (t < 4198.45) compute(t)
  if (t >= 4194.01 && t < 4293.54) scope(1 - E(t, 4289.68, 4291.46), () => storage(t))
  if (t >= 4289.67 && t < 4374.77) scope(1 - E(t, 4371.42, 4374.77), () => sharding(t))
  if (t >= 4370.94 && t < 4428.8) scope(1 - E(t, 4425.24, 4427.91), () => threshold(t))
  if (t >= 4423.84) tenancy(t)
}
module.exports = { init, draw }
