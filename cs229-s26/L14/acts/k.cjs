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
  per,
  curve,
  tip
} = require('./seq.cjs')
const heads = require('./heads.cjs')
const { mt, A, I, cols, smallLayer, closed } = heads
const { PI, sin, cos, min, max, abs, exp, pow } = Math
async function init() {
  await heads.init({
    rms: ['\\text{RMSNorm}', G],
    ln: ['\\text{LN}', G],
    preN: ['\\text{PreNorm}', W],
    postN: ['\\text{PostNorm}', W],
    T2: ['T^2', Y, -0.11],
    ord: ['O', W],
    tBig: ['10^6', Y, -0.12],
    tBig2: ['(10^6)^2', Y, -0.11],
    Rdh: ['\\mathbb R^{d_h}', W, -0.13],
    flash: ['\\text{FlashAttention}', B],
    ctx: ['\\text{context}', W],
    linear: ['T', C],
    memory: ['\\text{memory}\\;', W],
    compute: ['\\text{compute}', W],
    mult: ['\\cdot', W],
    qkT: ['QK^{\\top}', W, -0.1]
  })
}
function bypass(t, x, y, u, v, w, a, b, alpha = 1, side = 1) {
  const z = E(t, a, b)
  if (z <= 0) return
  const X = x + w * side
  const up = [
    [x, y],
    [X, y],
    [X, v],
    [u, v]
  ]
  for (let i = 0; i < 3; i++) {
    const p = E(z, i / 3, (i + 1) / 3)
    if (i < 2) trace(up[i], up[i + 1], p, P, 4.1, alpha)
    else ray(up[i], [u + side * 31, v], p, P, 4.1, 13, alpha)
  }
  dot(x, y, P, 6 * z, alpha)
  circ(u, v, 23, E(z, 0.72, 0.95), 1, P, 3.4, alpha)
  put('plus', u, v, 34, z, 0.79, 1, alpha)
}
function norm(t) {
  const a = E(t, 4351.29, 4357.19)
  const spread = E(t, 4363.74, 4371.27)
  const y = 494 + 84 * spread
  const labels = 1 - E(t, 4352.31, 4355.05)
  smallLayer(t, 960, y, 1538, 133, labels, true)
  put('att', 960, y, 54, t, 4355.04, 4357.45)
  A.block(960, y, 1538, 133, 1, B, 1 - labels)
  const ys = y - 88
  const rms = E(t, 4380.08, 4382.64)
  const word = E(t, 4384.11, 4389.22)
  const skip = E(t, 4390.74, 4395.63)
  const next = E(t, 4397.15, 4399.31)
  for (let [i, x] of A.cols.entries()) {
    const key = ['hi1', 'hi2', 'dots', 'hiT'][i]
    const Y1 = 743 + 54 * spread
    put(key, x, Y1, 72)
    ray([x, Y1 - 72], [x, y + 83], 1, L, 4, 16)
    const k = E(t, 4379.97 + (3 - i) * 0.48, 4381.97 + (3 - i) * 0.78)
    const y0 = 240 - 16 * spread
    const r = 1 - E(k, 0, 0.46)
    const up = E(k, 0.05, 1)
    if (r > 0) ray([x, ys + 2], [x, y0 + 66], 1, B, 4, 16, r)
    if (k > 0) {
      ray([x, ys + 2], [x, 443], k, B, 4, 16, k)
      ray([x, 331], [x, y0 + 57], k, G, 4.1, 15, k)
      A.block(x, 385, 224, 74, up, G)
      put('rms', x, 385, 42, t, 4383.67 + (3 - i) * 0.46, 4387.53 + (3 - i) * 0.47)
    }
    A.block(x, y0, 213, 83, 1, Y)
    put('mlp', x, y0, 48)
    if (skip > 0) {
      const m = E(t, 4390.62 + 0.42 * (3 - i), 4394.31 + 0.42 * (3 - i))
      trace([x, y0 - 42], [x, 148], m, Y, 4.2)
      bypass(t, x, 472, x, 123, 153, 4390.51 + 0.43 * (3 - i), 4394.63 + 0.43 * (3 - i), 1)
      ray([x, 86], [x, 42], next, B, 4, 13)
    }
  }
}
function compare(t) {
  const spread = E(t, 4420.31, 4423.28)
  const times = [4407.42, 4409.28]
  for (let j = 0; j < 2; j++) {
    const x = j ? 1374 + 291 * spread : 546 - 291 * spread
    const U = E(t, 4401.22 + j * 1.46, 4402.44 + j * 1.48)
    if (U <= 0) continue
    const low = 781
    const dy = 308
    const side = j ? 1 : -1
    const enter = times[j]
    scope(U, () => {
      for (let i = 0; i < 2; i++) {
        const start = low - i * dy
        const out = start - dy + 36
        const y1 = start - 72
        const y2 = start - 164
        const su = j ? y1 : y2,
          ln = j ? out : y1
        const add = j ? y2 : out
        const merge = E(t, 4404.08, 4406.91)
        const key = i === 0 ? 'att' : 'mlp'
        const col = i === 0 ? B : Y
        A.block(x, su, 223, 67, 1, col)
        put(key, x, su, 42)
        A.block(x, ln, 159, 56, 1, G)
        put('ln', x, ln, 39)
        bypass(t, x, start, x, add, 177, 4397.74, 4401.81, 1, side)
        const bb = [start, y1, y2, out]
        for (let l = 0; l < 3; l++) {
          const p = bb[l],
            q = bb[l + 1]
          const d = l === 0 ? 0 : 28
          const m = abs(q - add) < 1 ? 26 : 35
          ray([x, p - d], [x, q + m], 1, M, 3.4, 11)
        }
        if (i === 0) trace([x, out - 27], [x, start - dy], 1, M, 3.2)
        if (i === 1) ray([x, out - 34], [x, out - 91], 1, B, 4, 14)
      }
      put(j ? 'postN' : 'preN', x, 839, 51, t, enter, enter + 1.32)
    })
  }
}
function grid(t, cx, cy, d, z, u, v, count = 8, dimensions = 1) {
  const step = d / count,
    si = step * 0.34
  const x = j => cx + step * (j - (count - 1) * 0.5),
    y = i => cy + step * (i - (count - 1) * 0.5)

  const change = E(t, 4526.21, 4530.04) - E(t, 4535.91, 4539.17)
  const mark = E(t, 4483.12, 4484.62) - E(t, 4490.17, 4492.33)
  const down = E(t, 4541.63, 4544.38) - E(t, 4569.47, 4574.81)
  for (let i = 0; i < count; i++) {
    const row = E(t, 4464.01 + i * 0.43, 4465.24 + i * 0.54)
    for (let j = 0; j < count; j++) {
      const xx = x(j),
        yy = y(i)
      const a = E(t, 4457.04 + j * 0.58, 4458.71 + j * 0.59)
      const active = i === 3 ? a : row
      if (active <= 0) continue
      const special = i === 3 && j === 2
      const shrunk = j >= count / 2 || i >= count / 2
      const op = shrunk ? 1 - 0.91 * change : 1
      const col = i === 3 ? P : W
      const size = si * active
      box(xx - size, yy - size, size * 2, size * 2, special && mark ? G : col, op * (i === 3 ? 1 : 0.84))
      if (special && mark) A.block(xx, yy, step * 0.92, step * 0.92, mark, G)
    }
  }
  const arm = E(t, 4460.72, 4463.84) * dimensions
  if (arm) {
    const yy = cy - d / 2 - 39
    trace([cx - d / 2, yy], [cx + d / 2, yy], arm, Y, 4)
    put('T', cx, yy - 41, 49, t, 4462.03, 4464.17, dimensions)
  }
  const leg = E(t, 4465.31, 4468.27) * dimensions
  if (leg) {
    const xx = cx - d / 2 - 39
    trace([xx, cy - d / 2], [xx, cy + d / 2], leg, Y, 4)
    put('T', xx - 43, cy, 49, t, 4466.27, 4468.58, dimensions)
  }
  return { x, y, step }
}
function compute(t) {
  const slide = E(t, 4447.11, 4452.91)
  const y = 414 - 291 * slide
  // Let the two norm paths make space before the equation grows.
  const head = mt.formula(t, 960, y, 51 + 32 * E(t, 4421.83, 4426.41), 1)
  under(bounds(head, 4, 6), t, 4440.17, 4443.96, C)
  under(bounds(head, 4, 6), t, 4455.34, 4461.88, Y)
  const label = eq('compute', 635, 633, 55, t, 4431.43, 4434.47, 1 - slide)
  eq('memory', 1285, 633, 55, t, 4435.03, 4437.32, 1 - slide)
  if (t < 4450) return
  const fan = 1 - E(t, 4462.3, 4465.28)
  const xs = [463, 1027, 1660]
  const k = E(t, 4452.07, 4456.74)
  const b = E(t, 4462.18, 4466.34)
  const d = 425 + 49 * b
  const cx = 1297
  const cy = 548
  const Gd = grid(t, cx, cy, d, 1, 1, 1)
  const x = Gd.x,
    y1 = Gd.y
  put('qt', 548, y1(3), 76, t, 4455.24, 4457.13, 1 - E(t, 4463.87, 4467.42))
  for (let i = 0; i < 8; i++) {
    const u = E(t, 4457.03 + i * 0.56, 4458.18 + i * 0.58)
    if (fan && u) bezier(611, y1(3) + i * 4, x(i), y1(3) - 34, u, C, 78 + 24 * i, fan)
  }
  if (t < 4467.65) return
  const rising = E(t, 4484.36, 4488.38)
  const shift = E(t, 4506.11, 4509.56)
  const stay = 1 - E(t, 4534.7, 4539.41)
  const g = E(t, 4573.35, 4578.26)
  const T2 = put('T2', 546, 473, 100, t, 4471.67, 4473.74, 1 - E(t, 4476.47, 4478.38))
  const xmir = eq('T times T', 546, 503, 80, t, 4477.74, 4480.36, 1 - E(t, 4483.96, 4486.77))
  const q = eq('qt in Rdh', 546, 351, 72, t, 4487.53, 4492.17, 1 - g)
  const count = eq('ord left T2 mult dh right', 546, 524, 77, t, 4495.41, 4500.26, 1 - g)
  under(count[2], t, 4499.68, 4506.53, Y)
  // He points to the square term twice, first with his pen and then by hand.
  under(count[2], t, 4541.18, 4544.71, Y)
  under(count[2], t, 4555.62, 4559.43, Y)
  const z = E(t, 4510.89, 4513.22)
  const first = row('T eq tBig', 546, 717, 68)
  const next = row('T2 eq tBig2', 546, 717, 68)
  if (z < 0.38) render(first, t, 4507.58, 4510.39, 1 - E(z, 0, 0.38))
  if (z > 0.38) render(next, z, 0.38, 1, 1 - E(t, 4515.74, 4518.13))
  put('ctx', 546, 716, 58, t, 4517.33, 4519.48, 1 - E(t, 4531.29, 4534.14))
  if (t > 4538 && t < 4576.31) {
    const up = E(t, 4541.11, 4544.61) * (1 - E(t, 4570.43, 4575.11))
    const base = [295, 772]
    trace(base, [295, 633], up, M, 3.5)
    trace(base, [755, 772], up, M, 3.5)
    const v = E(t, 4541.47, 4545.43)
    const fade = 1 - E(t, 4570.43, 4575.11)
    for (let j = 0; j < 93; j++) {
      const p = j / 93,
        q = (j + 1) / 93
      const a = E(v, p * 0.88, 0.12 + p * 0.88)
      trace([295 + 432 * p, 772 - 142 * p * p], [295 + 432 * q, 772 - 142 * q * q], a, Y, 3.9, fade)
    }
    trace(base, [727, 702], up, C, 4.2, fade)
    put('T2', 795, 632, 46, t, 4541.81, 4543.62, fade)
    put('linear', 795, 702, 46, t, 4543.84, 4546.05, fade)
  }
}
function flash(t) {
  const v = E(t, 4587.68, 4592.53)

  const x = 1297 - 777 * v
  const y = 548
  if (t < 4619.06) mt.formula(t, 960, 123, 83, 1)
  if (!v) grid(t, 1297, 548, 474, 1, 1, 1)
  const left = mix(546, 1080, v)
  const a = 1 - E(v, 0, 0.49)
  put('memory', left, 360, 59, t, 4578.37, 4579.91, a)
  put('T2', left, 528, 93, t, 4582.12, 4584.7, a)
  if (v) {
    const n = 8
    const m = E(t, 4596.34, 4599.19)
    const n2 = E(t, 4601.7, 4603.43)
    const g = E(t, 4604.02, 4605.89)
    const done = E(t, 4609.13, 4615.93)
    const u = E(t, 4618.11, 4623.54)
    const s = 59.25
    const out = E(t, 4600.61, 4602.36)
    const x2 = 1076 + 657 * (1 - v)
    const x3 = 1501
    const yy = 492 + 56 * (1 - v)
    const Y0 = j => yy + (j - 3.5) * s
    const X0 = i => x + (i - 3.5) * s
    for (let i = 0; i < n; i++) {
      const top = i < 4
      const read = top ? m * (1 - n2) : g * (1 - done)
      const dim = top ? n2 : done
      for (let j = 0; j < n; j++) {
        const xx = X0(i)
        const w = 20.14
        const marked = j < 4
        box(
          xx - w,
          Y0(j) - w,
          2 * w,
          2 * w,
          j === 3 || v > 0.5 ? P : W,
          1 - 0.65 * m + 0.65 * read - 0.32 * dim
        )
      }
      for (let j = 0; j < 4; j++) {
        const w = 20.14
        box(x2 + (j - 1.5) * s - w, Y0(i) - w, 2 * w, 2 * w, G, v * (1 - 0.65 * m + 0.65 * read))
        box(x3 + (j - 1.5) * s - w, Y0(i) - w, 2 * w, 2 * w, B, out * 0.48 + 0.52 * done)
      }
    }
    put('times', 858, yy, 59, t, 4593.06, 4595.51, v)
    put('V', x2, 770 + 44 * (1 - v), 53, t, 4592.49, 4594.78, v)
    put('to', 1284, yy, 56, t, 4599.39, 4601.53)
    put('Hout', x3, 770, 56, t, 4607.57, 4610.78)
    if (m > 0) {
      for (let j = 0; j < 2; j++) {
        const p = j ? g * (1 - done) : m * (1 - n2)
        A.block(x + (j - 0.5) * s * 4, yy, s * 4, s * 8, p, P, p)
        A.block(x2, yy + (j - 0.5) * s * 4, s * 4, s * 4, p, G, p)
      }
    }
    put('flash', 519, 770, 53, t, 4606.83, 4609.47, 1 - E(t, 4618.1, 4620.06))
  }
}
function close(t) {
  // Recover the left square in place as the value and output blocks leave.
  // Carry it across only after the path is clear. Keep the equation fixed.
  const a = E(t, 4619.06, 4620.52)
  const slide = E(t, 4620.52, 4623.35)
  const show = E(t, 4621.95, 4623.86)
  mt.formula(t, 960, 123, 83, 1)
  scope(a, () => grid(t, mix(520, 1297, slide), mix(492, 548, slide), 474, 1, 1, 1, 8, show))
  scope(show, () => {
    eq('qt in Rdh', 546, 351, 72)
    const op = eq('ord left T2 mult dh right', 546, 524, 77)
    under(op[2], t, 4629.77, 4636.57, Y)
    eq('memory T2', 546, 703, 59, t, 4621.38, 4624.66)
  })
}
function draw(t) {
  if (t < 4404.12) {
    const r = E(t, 4400.08, 4404.08)
    scope(1 - E(t, 4402.69, 4404.11), () => {
      c.beginPath()
      c.rect(r * 1920, 0, (1 - r) * 1920, 900)
      c.clip()
      norm(t)
    })
  }
  if (t >= 4400.67 && t < 4425.32) scope(1 - E(t, 4423.28, 4425.26), () => compare(t))
  if (t > 4421.83 && t < 4578.37) scope(E(t, 4421.83, 4424.17), () => compute(t))
  if (t >= 4578.37 && t < 4620.52) scope(1 - E(t, 4619.06, 4620.52), () => flash(t))
  if (t >= 4619.06) close(t)
}
module.exports = { init, draw }
