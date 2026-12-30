'use strict'
const {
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
  glyph: globalGlyph,
  Eq,
  span,
  scribble,
  under,
  track,
  dashed,
  trace,
  at: transform,
  poly,
  outline,
  init: load,
  get,
  ink: globalInk,
  layout,
  row,
  move,
  pen
} = require('./neurons.cjs')
// Keep the shared pen's absolute safe-area check in effect inside local frames.
let world = [0, 0, 1]
function at(x, y, s, draw) {
  const prev = world
  world = [prev[0] + x * prev[2], prev[1] + y * prev[2], s * prev[2]]
  transform(x, y, s, draw)
  world = prev
}
function glyph(k, x, y, s, t, a, d = 1, opacity = 1) {
  const [u, v, z] = world
  c.save()
  c.resetTransform()
  globalGlyph(k, u + x * z, v + y * z, s * z, t, a, d, opacity)
  c.restore()
}
function ink(o, t, a = 0, d = 1, opacity = 1) {
  glyph(o.key, o.x, o.y, o.size, t, a, d, opacity)
}
const h = require('./h.cjs')
async function init() {
  await h.init()
  await load({
    iln: ['\\mathrm{LN}', G],
    irm: ['\\mathrm{RMS}', B],
    ilt: ['\\mathrm{Layer\\ norm}', G],
    iz1: ['z_1', C],
    izm: ['z_m', C],
    izi: ['z_i', C],
    iz2: ['z_i^2', C],
    i2: ['2', C],
    is2: ['2', B],
    imu: ['\\mu', L],
    isg: ['\\sigma', B],
    i1m: ['1', L],
    imm: ['m', L],
    i1s: ['1', B],
    ims: ['m', B],
    imuh: ['\\hat\\mu', L],
    isgh: ['\\hat\\sigma', B],
    isgh2: ['\\hat\\sigma^2', B],
    ibeta: ['\\beta', L],
    igamma: ['\\gamma', Y],
    iam: ['\\frac1m', W],
    isum: ['\\sum', W],
    isumi: ['i=1', W],
    ism: ['m', W],
    isumM: ['\\sum_{i=1}^{m}', W],
    ipi: ['\\big(', W],
    ipf: ['\\big)^2', W],
    ia: ['\\alpha', P],
    iapos: ['\\alpha>0', P],
    iW: ['W', Y],
    immx: ['\\mathrm{MM}', Y],
    ibig: ['10^{20}', V],
    igrad: ['\\nabla', amber],
    iT: ['\\mathrm{Toeplitz}', Y],
    ifil: ['\\mathrm{filter}', Y],
    iconv: ['\\mathrm{Conv1D}', G],
    io: ['0', light]
  })
}
function marks(t, z, times, d = 0.7, a = 1) {
  z.forEach((o, i) => ink(o, t, times[i], Array.isArray(d) ? d[i] : d, a))
  return z
}
function cap(x, y, t, b, col) {
  pen(x - 17, y + 7, x, y - 3, t, b, 0.17, col, 4.2)
  pen(x, y - 3, x + 17, y + 7, t, b + 0.12, 0.18, col, 4.2)
}
function bracket(x, y, h, w, t, start, r, round = false, co = W) {
  const u = r ? -1 : 1,
    up = y - h / 2,
    lo = y + h / 2
  if (round) {
    const q = [
      [x + u * w, up],
      [x - u * w * 0.53, up + h * 0.29],
      [x - u * w * 0.53, lo - h * 0.29],
      [x + u * w, lo]
    ]
    curve(q, co, 4.2, 1, E(t, start, start + 0.74))
  } else {
    pen(x + u * w, up, x, up, t, start, 0.16, co, 4.3)
    pen(x, up, x, lo, t, start + 0.12, 0.46, co, 4.3)
    pen(x, lo, x + u * w, lo, t, start + 0.53, 0.17, co, 4.3)
  }
}
function gap(x, y, t, s) {
  for (let j = -1; j <= 1; j++) disk(x + j * 24, y, 4.6, W, E(t, s + 0.16 * j, s + 0.16 * j + 0.21))
  for (let j of [-1, 1]) glyph('comma', x + j * 62, y + 17, 61, t, s - 0.27 + 0.29 * j, 0.38)
}
// The lower index on mu/sigma is erased individually. Adding hats changes
// neither the numerator's position nor the denominator's scale.
function frac(x, y, t, r, schedule, mode = 'ln', sz = 1) {
  const rms = mode === 'rms',
    base = mode === 'base'
  const [a, b, d, e, f] = schedule,
    sub = base ? E(t, r ? 4386.5 : 4355.8, r ? 4387.03 : 4356.45) : 1
  at(x, y, sz, () => {
    const X = rms ? 0 : -83
    const id = r ? 'izm' : 'iz1'
    if (sub === 0) glyph('z', X, -46, 73, t, a, 0.44)
    else if (sub === 1) glyph(id, X, -46, 73, t, a, 0.59)
    else {
      const [u, v, z] = world,
        cell = k => get(k, u + X * z, v - 46 * z, 73 * z)
      c.save()
      c.resetTransform()
      require('./f.cjs').morph(t, cell('z'), cell(id), r ? 4386.5 : 4355.8, r ? 0.53 : 0.65)
      c.restore()
    }
    if (!rms) {
      glyph('minus', -3, -46, 62, t, b, 0.37)
      glyph('imu', 75, -46, 71, t, d, 0.59)
      if (base)
        glyph(
          r ? 'imm' : 'i1m',
          109,
          -26,
          35,
          t,
          d + 0.37,
          0.28,
          1 - E(t, r ? 4370.84 : 4375.1, r ? 4371.71 : 4376.06)
        )
      cap(75, -88, t, base ? (r ? 4386.59 : 4385.08) : d + 0.43, L)
    }
    const w = rms ? 56 : 136
    pen(-w, 0, w, 0, t, e, 0.36, W, 4.1)
    glyph('isg', 0, 48, 70, t, f, 0.61)
    if (base)
      glyph(
        r ? 'ims' : 'i1s',
        32,
        68,
        35,
        t,
        f + 0.31,
        0.29,
        1 - E(t, r ? 4367.44 : 4376.05, r ? 4370.37 : 4377.15)
      )
    cap(0, 13, t, base ? (r ? 4387.04 : 4385.51) : f + 0.47, B)
  })
  return { x, y, w: (rms ? 112 : 272) * sz, h: 178 * sz }
}
function vector(t, x, y, scale, style) {
  // Keep the math centered while its two coordinate expressions grow.
  at(x, y, scale, () => {
    if (style === 'base') {
      const tick = E(t, 4344.1, 4348.55)
      const z = move(get('z', -240, 0, 104), get('z', -587, 0, 98), tick)
      ink(z, t, 4337.79, 0.92)
      pen(z.x + 63, 0, z.x + 186, 0, t, 4344.35, 2.23, W, 4.3, 17)
      bracket(-348, 0, 243, 27, t, 4355.48, false, true)
      const l = frac(-190, 0, t, false, [4349.05, 4349.47, 4349.78, 4350.51, 4350.91], 'base')
      gap(57, 0, t, 4352.34)
      const r = frac(305, 0, t, true, [4352.84, 4353.37, 4353.73, 4354.54, 4354.83], 'base')
      bracket(461, 0, 243, 27, t, 4387.64, true, true)
      under({ ...span(l, r), h: 244 }, t, 4388.23, 4390.55, G)
      under({ x: l.x + 75, y: -46, w: 65, h: 57 }, t, 4390.68, 4393.97, L)
      under({ x: l.x, y: 48, w: 69, h: 52 }, t, 4397.84, 4402.23, B)
      under({ ...span(l, r), h: 244 }, t, 4411.4, 4417.3, G)
      for (let s of [-1, 1]) under({ x: 57 + s * 247 + 75, y: -46, w: 60, h: 54 }, t, 4424.78, 4426.85, L)
      for (let s of [-1, 1]) under({ x: 57 + s * 247, y: 48, w: 55, h: 52 }, t, 4426.85, 4431.54, B)
    } else if (style === 'ln') {
      bracket(-704, 0, 212, 32, t, 4443.66, false)
      bracket(704, 0, 212, 32, t, 4457.5, true)
      for (let r = 0; r <= 1; r++) {
        const center = r ? 399 : -399
        const v = marks(
          t,
          layout(center - 145, 0, 80, 'ibeta plus igamma', 0.19),
          r ? [4453.2, 4453.94, 4454.33] : [4444.37, 4445.89, 4446.57],
          [0.76, 0.54, 0.71]
        )
        frac(
          center + 130,
          0,
          t,
          r,
          r ? [4454.94, 4455.5, 4455.89, 4456.48, 4456.85] : [4447.72, 4448.63, 4449.18, 4449.93, 4450.65]
        )
        under(v[0], t, 4458.76, 4462.54, L)
        under(v[2], t, 4462.37, 4465, Y)
        under(v[0], t, 4465.91, 4468.6, L)
        under(v[2], t, 4468.54, 4471.1, Y)
      }
      gap(0, 0, t, 4452.38)
    } else if (style === 'rms') {
      glyph('irm', -643, 0, 74, t, 4481.1, 2.71)
      glyph('z', -408, 0, 89, t, 4491.26, 0.82)
      pen(-344, 0, -206, 0, t, 4492.03, 0.9, W, 4.3, 17)
      bracket(-160, 0, 219, 24, t, 4494.34, false)
      frac(-44, 0, t, false, [4495.75, 0, 0, 4496.48, 4496.81], 'rms')
      gap(129, 0, t, 4499.1)
      frac(302, 0, t, true, [4499.86, 0, 0, 4500.62, 4500.99], 'rms')
      bracket(415, 0, 219, 24, t, 4501.78, true)
      for (const u of [-44, 302]) under({ x: u, y: 48, w: 63, h: 51 }, t, 4502.49, 4506.62, B)
    } else {
      const p = E(t, 4563.37, 4565.42)
      for (let r = 0; r <= 1; r++) {
        const mid = (r ? 1 : -1) * mix(286, 222, p)
        bracket(mid + (r ? 1 : -1) * mix(236, 164, p), 0, 216, 26, t, r ? 4557.03 : 4557.93, r)
        const l = layout(mid - 85, 0, 73, 'ibeta plus', 0.14)
        marks(
          t,
          l,
          r ? [4550.21, 4550.94] : [4538.93, 4539.94],
          [0.78, 0.57],
          1 - E(t, r ? 4564.68 : 4560.64, r ? 4565.61 : 4563.36)
        )
        glyph('igamma', mid - 80, 0, 84, t, r ? 4565.75 : 4564.22, 0.77)
        const o = frac(
          mid + mix(97, 43, p),
          0,
          t,
          r,
          r ? [4551.76, 0, 0, 4552.51, 4553.2] : [4542.51, 0, 0, 4543.5, 4544.51],
          'rms'
        )
        under(o, t, 4572.28, 4575.44, B)
        for (const [a, b] of [
          [4566.56, 4569.3],
          [4575.32, 4584.64],
          [4592.92, 4598.96]
        ])
          under({ x: mid - 80, y: 0, h: 65, w: 56 }, t, a, b, Y)
      }
      gap(0, 0, t, 4549.17)
    }
  })
}
function avg(t, x, y, mode, s) {
  const mean = mode === 'mu',
    rms = mode === 'rms',
    a = mean ? 4390.31 : rms ? 4517.51 : 4398.14
  const sum = mean ? 4394.57 : rms ? 4522.15 : 4405.14
  at(x, y, s, () => {
    glyph(mean ? 'imuh' : 'isgh', -249, 0, 84, t, a, rms ? 0.89 : 1.02)
    if (!mean) glyph('is2', -205, -36, 48, t, rms ? 4528.69 : 4402.58, 0.68)
    glyph('eq', -133, 0, 74, t, mean ? 4391.62 : rms ? 4519.31 : 4399.8, 0.59)
    glyph('iam', -15, 0, 78, t, mean ? 4393.17 : rms ? 4521.04 : 4400.64, mean ? 1.35 : rms ? 1.1 : 1.73)
    glyph('isum', 121, 0, 76, t, sum, 0.77)
    glyph('isumi', 121, 80, 40, t, mean ? 4395.65 : rms ? 4529.25 : 4406.06, 0.9)
    glyph('ism', 121, -77, 47, t, mean ? 4396.73 : rms ? 4532.71 : 4406.95, 0.66)
    if (mean) glyph('izi', 252, 0, 79, t, 4395.12, 0.76)
    else if (rms) {
      glyph('izi', 252, 0, 79, t, 4524.05, 0.86)
      glyph('i2', 289, -34, 47, t, 4527.76, 0.69)
    } else {
      const q = layout(397, 0, 74, 'o izi minus imuh c', 0.098)
      marks(t, q, [4410.18, 4407.72, 4408.39, 4408.96, 4410.38], [0.47, 0.78, 0.37, 0.86, 0.42])
      glyph('two', q[4].x + 36, -39, 43, t, 4410.65, 0.51)
      under(span(q[2], q[3]), t, 4507.31, 4516.42, L)
    }
  })
}
function ln(t) {
  const q = E(t, 4334.49, 4337.49)
  scope(1 - E(t, 4341.97, 4345.88), () => {
    const y = 456 + q * 12
    const a = E(t, 4318.96, 4322.53)
    glyph('ilt', mix(960, 1173, q), y - 149 * a * (1 - q), 104, t, 4312.42, 2.06)
    const b = layout(960, 554, 91, 'z to iln o z c', 0.16)
    marks(
      t,
      b,
      [4320.08, 4320.85, 4321.38, 4322.38, 4322.79, 4323.15],
      [0.84, 0.78, 1.24, 0.53, 0.57, 0.52],
      1 - q
    )
    pen(808, y, 910, y, t, 4338.91, 1.01, C, 4, 18)
  })
  const up = E(t, 4387.85, 4390.4),
    slide = E(t, 4418.77, 4422.32),
    compact = E(t, 4477.54, 4481.18)
  const vX = 960 + 81 * up + 58 * slide,
    vY = mix(mix(456, 197, up), 158, slide),
    sz = mix(1, 0.82, slide)
  scope(1 - E(t, 4474.62, 4476.42), () => vector(t, vX, vY, sz, 'base'))
  if (t < 4389.93) return
  const fade = E(t, 4514.89, 4516.8)
  scope(1 - fade, () => {
    scope(1 - E(t, 4474.63, 4476.72), () =>
      avg(t, 960 - 486 * slide, 475 + 28 * slide - 28 * slide * (1 - slide) * 4, 'mu', 1 - 0.16 * slide)
    )

    const a = 1 - win(t, 4474.57, 4483.35, 1.91)
    scope(a, () =>
      avg(
        t,
        815 + 397 * slide - 387 * compact,
        735 - 231 * slide - 163 * compact,
        'var',
        1 - 0.16 * slide + 0.11 * compact
      )
    )
  })
  pen(960, 277, 960, 363, t, 4421.65, 1.45, G, 4, 17, 1 - E(t, 4474.62, 4476.42))
  if (t < 4439.6) return
  const y = 739 - 603 * compact
  scope(1 - E(t, 4533.61, 4535.53), () => {
    vector(t, 960, y, 0.9 - 0.08 * compact, 'ln')
    glyph('iln', 198, y, 69, t, 4478.09, 1.11)
    under({ x: 960, y, w: 1220, h: 192 }, t, 4471.68, 4474.57, G)
  })
}
function rms(t) {
  const p = E(t, 4516.61, 4518.83),
    r = E(t, 4535.54, 4537.48),
    s = E(t, 4567.66, 4572.61)
  const h = E(t, 4601.41, 4604.27)
  const shift = E(s, 0.37, 1)
  const x = 1045 - 315 * p - 256 * p * (1 - p) + 248 * shift
  scope(1 - h, () => {
    vector(t, x, 638 - 226 * E(t, 4515.97, 4518.49) - 196 * r, 0.95 - 0.09 * p + 0.05 * s, 'rms')
    avg(t, 1510 - 560 * shift, 411 - 197 * r + 232 * E(s, 0, 0.77), 'rms', 0.86 + 0.05 * s)
  })
  pen(x + 97, 323, x + 97, 468, t, 4536.71, 1.12, W, 4.2, 17, 1 - E(t, 4567.66, 4570.52))
  vector(t, 960, 648 + 54 * s - 81 * h, 1.08 + 0.1 * h, 'out')
  under({ x: 960, y: 448, w: 572, h: 178 }, t, 4590.43, 4592.84, B)
}
function scale(t) {
  const p = E(t, 4617.6, 4622.57),
    j = E(t, 4654.89, 4659.31),
    q = E(t, 4676.74, 4683.17)
  const y = 421 - 58 * p - 137 * q
  scope(1 - E(t, 4692.23, 4694.16), () => {
    const a = layout(960, y, 91, 'z to iln o z c', 0.159)
    marks(t, a, [4621.34, 4623.26, 4631.08, 4632.06, 4633.55, 4634.56], [0.84, 1.11, 1.19, 0.68, 0.69, 0.66])
    const yy = y + 201
    const b = marks(
      t,
      layout(960, yy, 89, 'ia z to iln o ia z c eq iln o z c', 0.15),
      [
        4638.79, 4640.09, 4641.09, 4641.79, 4642.53, 4642.94, 4643.33, 4643.93, 4647.2, 4647.64, 4648.42,
        4648.88, 4649.35
      ],
      [0.82, 0.69, 0.68, 0.92, 0.6, 0.55, 0.54, 0.49, 0.61, 0.9, 0.48, 0.58, 0.51]
    )
    glyph('iapos', 1589, yy, 63, t, 4649.69, 1.14)
    under(span(...b.slice(0, 2)), t, 4650.5, 4652.98, P)
    under(span(...b.slice(-4)), t, 4652.88, 4655.7, G)
    under(span(...b.slice(3)), t, 4662.3, 4665.14, G)
    under(span(...b.slice(8)), t, 4671.86, 4676.43, G)
  })
  scope(1 - p, () => {
    vector(t, 960, 621, 1.18, 'out')
    glyph('iln', 209, 254, 69, t, 0)
    glyph('irm', 209, 621, 69, t, 0)
  })
  scope(1 - E(t, 4635.42, 4639.13), () => {
    vector(t, 960, 254 - 121 * p, 0.9, 'ln')
  })
  scope(1 - E(t, 4663.65, 4666.32), () => {
    const v = marks(
      t,
      layout(960, 737, 79, 'iln o ia iW z plus ia b c', 0.13),
      [4656.09, 4656.41, 4656.78, 4657.13, 4657.67, 4658.05, 4658.47, 4658.92, 4659.28],
      0.77
    )
    under(span(v[2], v[3]), t, 4658.27, 4659.85, Y)
    under(v[4], t, 4659.91, 4662.25, C)
  })
  const z = marks(
    t,
    layout(960, 752, 77, 'ibeta igamma', 0.44),
    [4666.69, 4667.33],
    0.7,
    1 - E(t, 4670.76, 4673.2)
  )
}
function layers(t) {
  const q = E(t, 4701, 4703.91),
    d = win(t, 4708.88, 4716.39, 2.05),
    r = E(t, 4719.48, 4723.26)
  const norm = q - d
  const y = 704 - 202 * E(t, 4693.19, 4695.71) + 18 * r
  const xx = j => 219 + 291 * j
  const height = j => mix(127, 128 + 522 * (j / 5) ** 2 * E(t, 4691.82, 4695.75), 1 - norm)
  for (let j = 0; j < 6; j++) {
    const x = xx(j),
      h = height(j),
      s = 4686.35 + j * 1.25,
      col = j === 0 ? C : j === 5 ? G : B
    if (j > 0) pen(x - 186, y, x - 108, y, t, s - 0.44, 0.59, W, 4, 17)
    zone(t, j, s, x, y, h, col)
    if (j) glyph('iln', x - 146, y - 53, 45, t, 4701 + 0.26 * j, 0.61, norm)
    if (j < 5 && r) pen(x + 184, y + 168, x + 108, y + 168, t, 4725.32 + (4 - j) * 0.69, 0.7, amber, 5, 18)
  }
  const a = win(t, 4695.57, 4701.48, 0.64)
  glyph('ibig', xx(5), 112, 73, t, 4695.58, 1.09, a)
  if (r) glyph('igrad', xx(5), 670, 71, t, 4725.06, 0.75)
}
function zone(t, j, s, x, y, h, col) {
  const p = E(t, s, s + 1.44)
  if (p <= 0.001) return
  bracket(x - 83, y, h, 20, t, s, false, false, col)
  bracket(x + 83, y, h, 20, t, s + 0.35, true, false, col)
  if (!j) glyph('z', x, y, 72, t, s, 0.88)
  else {
    for (const z of [-1, 0, 1])
      disk(x, y + z * h * 0.21, 6.9, col, E(t, s + 0.18 * z + 0.51, s + 0.18 * z + 0.91))
  }
}
function toeplitz(t) {
  const s = E(t, 4759.69, 4764.64)
  const y = 452,
    ww = mix(219, 954, s),
    hh = mix(210, 639, s)
  const x = mix(817, 727, s)
  const v = layout(x + ww / 2 + 110 + 114 * s, y, 95, 'z plus b', 0.18)
  marks(t, v, [4749.93, 4750.27, 4750.74], 0.76)
  glyph('iW', x, y, 118, t, 4748.97, 1.08, 1 - E(t, 4760.16, 4762.7))
  for (let j = 0; j < 2; j++) bracket(x + ((j ? 1 : -1) * ww) / 2, y, hh, 33, t, 4760.38 + j * 0.69, !!j)
  const p = E(t, 4759.32, 4764.04)
  const nt = get('iT', mix(910, 1481, p), mix(698, 687, p), mix(68, 62, p))
  ink(nt, t, 4754.09, 1.55, 1 - E(t, 4775.93, 4779.62))
  if (t < 4762) return
  const left = 302,
    top = 192,
    dX = 124,
    dY = 103,
    Wd = 232,
    H = 54
  function ribbon(X, Y, u, a) {
    if (u <= 0 || a <= 0) return
    scope(a, () => {
      const end = Wd * u
      box(X, Y - H / 2, end, H, Yc, 0.2, 10)
      const length = 2 * (Wd + H) - 4 * 12 + PI * 12
      c.save()
      if (u < 1) c.setLineDash([u * length, length + 14])
      c.beginPath()
      c.roundRect(X, Y - H / 2, Wd, H, 12)
      stroke(Yc, 4.6)
      c.restore()
      const stop = Math.max(0, Math.min(1, (u - 0.5) * 2))
      if (stop) line(X + 13, Y, X + 13 + (Wd - 26) * stop, Y, Yc, 3.3, 0.69)
    })
  }
  const Yc = Y
  for (let i = 0; i < 6; i++) {
    const X = left + i * dX,
      F = top + i * dY
    ribbon(X, F, E(t, 4766.48 + i * 0.71, 4767.18 + i * 0.71), 1)
    for (const [start, j] of [
      [4773.47, i],
      [4789.17, i],
      [4792.25, i]
    ]) {
      const b = start + (start === 4789.17 ? 0.31 : start === 4792.25 ? 0.92 : 0.71) * i
      if (t > b && t < b + 1.34) {
        const p = E(t, b, b + 0.83)
        if (i && start === 4773.47) ribbon(X - (1 - p) * dX, F - (1 - p) * dY, 1, win(t, b, b + 0.96, 0.22))
        under({ x: X + Wd / 2, y: F, h: H, w: Wd }, t, b, b + 1.31, C, 0.44)
      }
    }
  }
  const t0 = 4778.6
  const mid = left + Wd / 2
  pen(mid, 143, mid, 102, t, t0, 0.59, Y, 3.7)
  glyph('ifil', mid, 68, 54, t, 4779.1, 1.23)
  for (const [x, y] of [
    [907, 305],
    [545, 596]
  ])
    glyph('io', x, y, 104, t, 4782.45 + (y > 400 ? 0.44 : 0), 0.74)
  glyph('iconv', 1466, 681, 66, t, 4797.82, 1.07)
}
function draw(t) {
  if (t < 4315.26) scope(1 - E(t, 4310.66, 4312.71), () => h.draw(4298))
  if (t >= 4312.26 && t < 4537.53) ln(t)
  if (t >= 4479.8 && t < 4608.6) scope(1 - E(t, 4603.77, 4608.56), () => rms(t))
  if (t >= 4603.77 && t < 4696.7) scope(E(t, 4603.77, 4608.56), () => scale(t))
  if (t >= 4685.6 && t < 4750.57) scope(1 - E(t, 4747.31, 4749.12), () => layers(t))
  if (t >= 4747.88) toeplitz(t)
}
module.exports = { init, draw }
