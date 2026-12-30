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
const { end: before, terms: prior, bracket } = require('./l.cjs')
const terms = {
  ...prior,
  mpositive: [T`R>0`, G],
  mR: [T`R`, G],
  mZ: [T`R=0`, W],
  mrl: [T`\mathrm{RL}`, G],
  msft: [T`\mathrm{SFT}`, L],
  mLLM: [T`\mathrm{LLM}`, C],
  mRxy: [T`R(x,y)`, G],
  mq: [T`?`, W],
  m4: [T`4\mathrm{B}`, C],
  mcheck: [T`\stackrel{?}{=}`, W],
  mPhi: [T`\nabla_\theta`, P],
  mdl: [T`\nabla_\theta\log p_\theta`, P],
  mact: [T`\pi_\theta`, Y],
  mgt: [T`\text{ground truth}`, W],
  manswer: [T`\text{answer}`, Y],
  mformat: [T`\text{format}`, L],
  mstyle: [T`\text{style}`, L],
  m2: [T`y_2`, Y, 0.08],
  m3: [T`y_3`, Y, 0.08],
  m4t: [T`y_4`, Y, 0.08]
}
async function init() {
  await load(terms)
}
function first(t) {
  if (t < 4403.16) {
    before(4398.3)
    return
  }
  const enlarge = E(t, 4404.46, 4406.43)
  const left = E(t, 4406.54, 4410.87)
  const factor = 1 - E(t, 4481.09, 4485.24)
  const old = E(t, 4403.17, 4404.56)
  if (t < 4405.59) {
    scope(1 - old, () => {
      eq('lAi eq lvar', 960, 739, 78)
      put('lsrc', 1453, 739, 52)
    })
  }
  const u = E(t, 4413.67, 4417.03)
  const a = 292 + 95 * left,
    b = 680 + 82 * left
  const shift = 96 * left - 78 * u
  scope(factor, () => {
    c.translate(960 + shift, 335 + 104 * enlarge)
    const sc = 0.73 + 0.27 * enlarge
    c.scale(sc, sc)
    c.translate(-960, -439)
    for (let i = 0; i < 8; i++) {
      const y = 129 + i * 87
      const z = E(t, 4436.57 + 0.27 * i, 4438.16 + 0.27 * i) - E(t, 4457.39, 4459.52)
      const reset = E(z, 0.44, 0.74),
        keep = 1 - E(z, 0.24, 0.5)
      const gap = win(t, 4454.62 + 0.17 * i, 4465.28 + 0.17 * i, 1.09)
      const pending = E(gap, 0.39, 0.74),
        solved = 1 - E(gap, 0.13, 0.47)
      put(i ? 'lzero' : 'lone', a, y + 4, 64, 1, -1, 0, (i ? 1 : keep) * solved)
      put('lo' + (i + 1), a, y + 3, 56, 1, -1, 0, pending)
      put(i ? 'lneg8' : 'lpos8', b, y + 3, 58, 1, -1, 0, keep * solved)
      put('lr' + (i + 1), b, y + 3, 57, 1, -1, 0, pending)
      if (!i) put('lzero', a, y + 4, 64, 1, -1, 0, reset * solved)
      put('lzero', b, y + 3, 64, 1, -1, 0, reset * solved)
      if (i) {
        const fade = win(t, 4470.49 + 0.17 * i, 4474.82 + 0.13 * i, 0.6)
        line(a + 102, y + 4, b - 124, y + 4, P, 4, fade)
      } else {
        const early = win(t, 4421.65, 4429.84, 1)
        line(a + 102, y + 4, b - 124, y + 4, G, 5, early + win(t, 4467.19, 4474.07, 1))
        mark({ x: a, y: y + 4, w: 44, h: 51 }, t, 4418.77, 4423.92, G)
        mark({ x: b, y: y + 4, w: 96, h: 58 }, t, 4468.18, 4471.35, G)
      }
    }
    bracket(a, 439, 149, 719, 1)
    bracket(b, 439, 197, 719, 1)
    arrow(a + 102, 439, b - 124, 439, W, 4.6, 1, 20)
    scope(1 - E(left, 0.04, 0.65), () => {
      const x = 1239,
        xx = 1618
      bracket(x, 439, 149, 720, 1)
      bracket(xx, 439, 240, 720, 1)
      for (let i = 0; i < 8; i++) {
        const y = 129 + 87 * i
        put(i < 4 ? 'lone' : 'lzero', x, y + 3, 64)
        put(i < 4 ? 'lpos' : 'lneg', xx, y + 3, 62)
      }
      arrow(x + 100, 439, xx - 137, 439, W, 4.6, 1, 20)
    })
  })
  if (t < 4408.67) return
  const k = E(t, 4476.24, 4479.31)
  const slide = E(t, 4481.09, 4485.24)
  const pos = 1464 + 104 * (1 - u) - 504 * slide
  const rowY = 421 - 99 * slide
  const pol = row('pol', pos, rowY, 102)[0]
  // The following board uses the glyph center directly.
  pol.y = mix(pol.y, rowY, slide)
  item(pol, t, 4416.66, 4419.21)
  if (t < 4418.13) {
    put('jx', 1343, 430, 84, t, 4409.01, 4411.17, 1 - E(t, 4415.47, 4417.59))
    for (let i = 0; i < 6; i++) {
      let y = 179 + i * 97
      spline(
        [
          [1410, 430],
          [1485, 430],
          [1534, y],
          [1642, y]
        ],
        E(t, 4410.94 + 0.31 * i, 4412.11 + 0.32 * i),
        Y,
        3.7,
        1 - E(t, 4415.47, 4417.59)
      )
    }
  }
  put(
    'mpositive',
    pos,
    rowY + 219,
    78,
    t,
    4420.4,
    4423.69,
    1 - E(t, 4429.43, 4431.36) + E(t, 4466.89, 4468.67)
  )
  put('mZ', pos, rowY + 219, 78, 1, -1, 0, win(t, 4447.12, 4455.03))
  note('Llama 4', pos, rowY - 198, 62, W, t, 4431.36, 4433.54, 1 - E(t, 4454.52, 4457.22))
  note('Qwen, DeepSeek', pos, rowY - 198, 58, W, t, 4457.26, 4459.36, 1 - E(t, 4475.74, 4478.46))
  spline(
    [
      [pos - 118, rowY - 15],
      [pos - 340, rowY - 261],
      [pos + 268, rowY - 269],
      [pos + 112, rowY - 42]
    ],
    k,
    G,
    4.6,
    1 - slide
  )
}
function bootstrap(t) {
  const r = E(t, 4487.71, 4492.42)
  const n = E(t, 4511.58, 4515.73)
  const f = E(t, 4524.9, 4526.38)
  const q = E(t, 4533.58, 4535.32)
  const old = 1 - r
  const seq = trace(960, 387, 88)
  if (t < 4492.42) {
    put('pol', 960, 322, 102, 1, -1, 0, old)
    put('mpositive', 960, 541, 78, 1, -1, 0, old)
  }
  put('msft', 960 - 541 * n, 139, 79, t, 4487.23, 4489.77, 1 - f)
  render(seq, t, 4489.41, 4495.72)
  const a = seq[0].x,
    b = seq[2].x
  const v = E(t, 4498.17, 4503.55)
  const ry = 645
  path(t, a, ry, b - a, 183, v, E(t, 4495.71, 4498.82), 1 - q)
  if (t < 4513.8) {
    const ask = E(t, 4504.46, 4506.74)
    spline(
      [
        [b - 73, ry + 34],
        [b - 392, ry + 247],
        [a + 595, ry + 84],
        [a + 646, ry + 18]
      ],
      ask,
      B,
      4,
      1 - E(t, 4510.77, 4513.34)
    )
    under(seq[2], t, 4504.22, 4507.18, Y)
    under(seq[1], t, 4507.76, 4511.48, L)
  }
  const p = row('mrl', 1503, 139, 79)[0]
  item(p, t, 4514.19, 4516.99, 1 - f)
  const g = row('mpositive', 960, 139, 79)[0]
  item(g, t, 4520.04, 4522.62, 1 - f)
  for (let i = 0; i < 2; i++) {
    const u = i ? E(t, 4521.38, 4522.68) : E(t, 4519.44, 4521.14)
    if (u > 0.02) arrow(560 + i * 538, 139, 560 + i * 538 + 236 * u, 139, W, 4, (1 - f) * u, 20)
  }
  note('pre-training data', 960, 139, 65, C, t, 4526.34, 4528.98, 1 - q)
}
function verify(t) {
  const enter = E(t, 4535.32, 4540.27)
  const q = trace(960, 387 - 184 * enter, 88),
    ans = q[2]
  render(q)
  const focus = E(t, 4546.33, 4549.57),
    alt = E(t, 4555.57, 4559.83)
  const start = row('mRxy', 960, 597, 84)[0]
  const l = row('manswer', 497, 474, 69)[0]
  const cmp = row('mcheck', 960, 474, 74)[0],
    gt = row('mgt', 1409, 474, 69)[0]
  const scale = E(t, 4607.1, 4610.68)
  const x = 960,
    y = 718
  const phase = E(t, 4613.83, 4615.6)
  const show = 1 - phase
  scope(show, () => {
    const lineY = E(t, 4540.51, 4543.46) * (1 - focus)
    brace(ans.x, 316, ans.w, 23, G, lineY)
    if (t < 4549.61) item(start, t, 4543.07, 4545.43, 1 - focus)
    item(gt, t, 4546.37, 4548.48, 1 - alt)
    item(cmp, t, 4548.42, 4550.62, 1 - alt)
    item(l, t, 4549.73, 4552.06, 1 - alt)
    note('program', 960, 687, 64, C, t, 4550.17, 4552.56, 1 - alt)
    const a = row('manswer', 960, 452, 68)[0]
    item(a, t, 4564.91, 4567.23)
    const p = row('mLLM', x, y, 76 + 35 * scale)[0]
    item(p, t, 4559.8, 4562, 1 - E(t, 4602.15, 4602.91) + E(scale, 0.5, 1))
    const u = E(t, 4567.83, 4571.31)
    if (u > 0.05) arrow(960, 528, 960, 528 + 103 * u, G, 4, u, 19)
    mark(p, t, 4572.7, 4580.9, L)
    for (let [i, key] of ['mformat', 'mstyle'].entries()) {
      const z = i ? 1 : -1
      const r = E(t, 4583.33 + i * 1.48, 4584.69 + i * 1.48)
      put(key, x + z * 393, 452, 65, t, 4583.24 + i * 1.32, 4584.73 + i * 1.32)
      spline(
        [
          [x + z * 390, 521],
          [x + z * 309, 621],
          [x + z * 178, 601],
          [x + z * (130 + 37 * scale), 683]
        ],
        r,
        L,
        4
      )
    }
    note('solver', ans.x, 89, 53, Y, t, 4590.18, 4592.87)
    under(ans, t, 4593.56, 4596.31, Y)
    put('mq', x + 222, 755, 76, t, 4596.03, 4598.49, 1 - E(t, 4602.43, 4603.83) + scale)
    put('m4', x, y, 80, t, 4602.84, 4604.8, 1 - E(scale, 0, 0.5))
  })
}
function serial(t) {
  const a = E(t, 4615.6, 4618.91)
  const q = trace(960, 203 + 154 * a, 88)
  render(q)
  const p = E(t, 4627.72, 4631.42)
  const o = E(t, 4639.18, 4640.73)
  const v = 1 - o
  brace(q[1].x, 481, q[1].w, 29, L, E(t, 4620.17, 4622.99) * v)
  put('mq', q[1].x, 611, 89, t, 4624.49, 4626.23, v * (1 - E(p, 0, 0.36)))
  put('pol', q[1].x, 611, 89, t, 4628.71, 4631.78, v)
  if (t < 4640.73) return
}
function cost(t) {
  const early = E(t, 4640.73, 4644.6)
  const shift = E(t, 4651.77, 4654.91)
  const q = trace(960, 357 - 168 * early, 88)
  const late = E(t, 4666.93, 4668.39)
  scope(1 - late, () => {
    render(q)
    put('mRxy', 960 - 282 * shift, 428, 85, t, 4644.73, 4646.32)
    eq('nar rets', 960 - 282 * shift, 691, 86, t, 4647.34, 4651.58)
    note('generation', q[1].x, 80, 56, Y, t, 4652.53, 4654.67)
    note('reward', 1256, 428, 61, G, t, 4654.78, 4656.64)
    note('training', 1256, 691, 61, P, t, 4660.68, 4662.88)
  })
}
function nextTokens(t) {
  const h = E(t, 4691.3, 4695.42)
  const u = 1 - E(t, 4708.17, 4709.47)
  const x = 335
  const keys = ['k1', 'm2', 'm3', 'm4t', 'kd', 'kn']
  const top = 266
  const train = 668 - 29 * h
  note('generation', x, top, 61, Y, t, 4666.55, 4668.77, 1 - E(t, 4706.79, 4707.68))
  note('training', x, train, 61, P, t, 4667.98, 4670.28, u)
  scope(u, () => {
    for (let i = 0; i < 6; i++) {
      const xx = 608 + 204 * i
      const start = 4672.24 + 0.71 * i
      const done = 4673.17 + 0.71 * i
      const f = E(t, start - 0.36, start + 0.31)
      put(keys[i], xx, top, 82, t, start, done)
      if (i > 0 && f > 0.05) arrow(xx - 146, top, xx - 61 * f - 146 * (1 - f), top, Y, 3.1, f, 15)
      const whole = E(t, 4677.98, 4680.54)
      if (whole) move(row(keys[i], xx, top, 82)[0], row(keys[i], xx, train, 82)[0], whole, 0, whole)
      const end = E(t, 4683.93, 4686.29)
      if (end > 0.03) arrow(xx, train - 213, xx, train - 213 + 131 * end, P, 4, end, 16)
    }
    const k = E(t, 4695.11, 4697.28)
    brace(1118, 169, 1131, -23, C, k)
    note('KV cache', 1118, 86, 58, C, t, 4695.69, 4698.6)
    frame({ x: 1118, y: train, w: 1139, h: 102 }, t, 4680.5, 4683.69, P)
    under({ x: 335, y: top, w: 274, h: 58 }, t, 4687.37, 4690.35, Y)
    under({ x: 335, y: train, w: 189, h: 58 }, t, 4690.54, 4692.43, P)
  })
}
function final(t) {
  const a = E(t, 4713.18, 4717.42)
  const h = E(t, 4718.43, 4720.82)
  const y = 285
  note('pre-training', 343, y, 60, W, t, 4707.74, 4709.41)
  const tx = 1539
  note('training', tx, y, 61, P, t, 4709.89, 4711.42)
  note('data', 852, y, 61, C, t, 4711.15, 4713.29)
  eq('jq', 852, y + 99, 65, t, 4712.04, 4714.46)
  eq('mdl', 1539, y + 99, 62, t, 4715.66, 4717.72)
  if (a > 0.05) arrow(995, y, 995 + 337 * a, y, W, 4.3, a, 20)
  const lo = 593
  put('mrl', 343, lo, 78, t, 4717.12, 4719.28)
  note('generation', 852, lo, 61, Y, t, 4718.87, 4720.68)
  if (h > 0.05) arrow(1052, lo, 1052 + 280 * h, lo, W, 4.3, h, 20)
  note('training', tx, lo, 61, P, t, 4719.61, 4721.52)
  eq('jx to pol to jy', 852, lo + 111, 64, t, 4719.2, 4721.91)
  eq('nar rets', 1539, lo + 111, 66, t, 4720.18, 4722.27)
}
function draw(t) {
  if (t < 4485.24) first(t)
  if (t >= 4485.24 && t < 4535.32) bootstrap(t)
  if (t >= 4535.32 && t < 4615.6) verify(t)
  if (t >= 4615.6 && t < 4640.73) serial(t)
  if (t >= 4640.73 && t < 4668.39) cost(t)
  if (t >= 4666.43 && t < 4709.47) nextTokens(t)
  if (t >= 4706.36) final(t)
}
module.exports = { draw, init }
