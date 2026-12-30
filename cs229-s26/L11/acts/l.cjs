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
  cross,
  loop,
  plot,
  curve,
  tip,
  at,
  view,
  bezier,
  frac,
  transit,
  seeded,
  gauss
} = require('./process.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const { tile, chain, signals, pos, names } = require('./samples.cjs')
const { F } = require('./k.cjs')
const { first, second } = require('./j.cjs')
const pair = 'jKL left kq jsep pstep right'
const unit = 'nrm left mt sep bt I right'
const model = 'nrm left mu sep sg I right'
const explicit = 'nrm left cf x0 plus cg xt sep cv bet I right'
const calc = 'L1 eq jeq lsq jKL left ' + unit + ' jsep ' + model + ' right rsq'
const loss = 'L1 eq jeq lsq iv norm mu sub mt sq rsq'
async function init() {
  await load({
    ...F,
    lpre: ['q(x_t\\mid x_{t-1}', C],
    lpost: [')', C],
    lextra: [',x_0', C, 0.114],
    lq: ['q(x_t\\mid x_{t-1},x_0)', C],
    lprev: ['q(x_{t-1}\\mid x_0)', C],
    lcur: ['q(x_t\\mid x_0)', C],
    lA: ['A', W],
    lB: ['B', W],
    lab: ['P(A\\mid B)', C],
    lboth: ['P(A,B)', C],
    lba: ['P(B\\mid A)', C],
    imp: ['\\Longrightarrow', W],
    cf: ['\\frac{\\sqrt{\\bar\\alpha_{t-1}}\\,\\beta_t}{1-\\bar\\alpha_t}', C, -0.021],
    cg: ['\\frac{\\sqrt{\\alpha_t}\\,(1-\\bar\\alpha_{t-1})}{1-\\bar\\alpha_t}', C, -0.021],
    cv: ['\\frac{1-\\bar\\alpha_{t-1}}{1-\\bar\\alpha_t}', P, -0.023],
    mt: ['\\tilde\\mu_t(x_t,x_0)', C],
    bt: ['\\tilde\\beta_t', P],
    L1: ['L_{t-1}', W, 0.094],
    iv: ['\\frac{1}{2\\tilde\\beta_t}', P, 0.03],
    lm: ['\\mu', Y, 0.121],
    ltm: ['\\tilde\\mu', C, 0.012],
    ls: ['\\sigma^2 I', L, -0.076],
    lS: ['\\Sigma', L],
    lSi: ['\\Sigma^{-1}', L, -0.094],
    norm: ['\\Vert', W],
    normend: ['\\Vert_{\\Sigma^{-1}}^2', W, 0.08],
    half: ['\\tfrac{1}{2}', W],
    tr: [')^\\top', W, -0.057],
    sq: ['\\Vert_2^2', W],
    lMn: ['\\min_\\theta', Y, 0.17]
  })
}
function starts(t) {
  const a = E(t, 4451.93, 4457.62),
    d = E(t, 4492.42, 4496.77),
    e = E(t, 4519.09, 4526.75)
  const p = row(pair, 960, 333, 78, 1720)
  const b = row('kq eq', 369, 297, 77, 578)
  const r = eq('lq', 960 - 407 * d, 187 + 37 * d, 85, t, 4455.5, 4464.77, 1 - E(e, 0, 0.55))
  const q = {
    ...p[2],
    x: mix(p[2].x, 960 - 407 * d, E(a, 0.32, 1)),
    y: mix(p[2].y, 563 - 23 * d, a),
    s: mix(78, 89, a)
  }
  const h = move(q, b[0], e)
  p.forEach((v, j) => {
    if (j !== 2) item(v, 1, -1, 0, 1 - E(a, 0, 0.47))
  })
  under(h, t, 4446, 4451.2, C)
  bezier(
    960 - 407 * d,
    299 + 14 * d,
    960 - 407 * d,
    449 - 8 * d,
    E(t, 4465.39, 4467.14),
    W,
    0,
    1 - E(e, 0, 0.52)
  )
  under(h, t, 4467.31, 4472.8, C)
  const v = r[0]
  under({ ...v, x: v.x + 0.185 * v.w, w: 0.504 * v.w }, t, 4472.61, 4477.5, G)
  under({ ...v, x: v.x - 0.3 * v.w, w: 0.184 * v.w }, t, 4474.69, 4478.78, C)
  const w = win(t, 4478.72, 4493.42, 0.8)
  if (w > 0)
    scope(w, () => {
      const m = E(t, 4485.9, 4489.86)
      put('xp', 646, 741, 71)
      bezier(738, 741, 1179, 741, m, L)
      put('eps', 942, 692, 58, t, 4485.81, 4487.14)
      put('xt', 1260, 741, 71, t, 4488.6, 4489.81)
    })
  if (d > 0)
    scope(1 - E(e, 0, 0.52), () => {
      eq('lab', 1390, 176, 76, t, 4497.26, 4499.98)
      eq('lboth', 1390, 342, 76, t, 4500.13, 4503.39)
      eq('imp lba', 1325, 535, 75, t, 4503.44, 4507.41)
      frame({ x: 1345, y: 346, w: 530, h: 512 }, t, 4507.33, 4519.82, W, 29)
      eq('lA eq xt sep lB eq xp', 1345, 752, 65, t, 4513.91, 4516.69)
    })
}
function bayes(t) {
  const sh = E(t, 4615.28, 4620.63)
  const a = E(t, 4582.23, 4583.91) - E(t, 4591.16, 4592.89) + E(t, 4594.33, 4597.19)
  const w = E(t, 4615.23, 4618.73)
  const x = 1229,
    y = 297 - 103 * sh
  const lhs = row('kq eq', 369, y, 77, 578)
  if (t >= 4526.75) item(lhs[0])
  item(lhs[1], t, 4533.93, 4534.94)
  under(lhs[0], t, 4529.7, 4534.18, C)
  const pos = row('lpre lextra lpost lprev', x, y - 75, 74, 1060)
  const alt = row('lpre lpost lprev', x, y - 75, 74, 1060)
  pos[0].x -= 16
  pos[2].x += 17
  pos[3].x += 17
  // Leave room for two independent outlines on the two numerator factors.
  alt.forEach((p, i) => {
    p.x += i === 2 ? 14 : -14
  })
  const num = bounds(pos, 0, 2),
    num2 = bounds(alt, 0, 1)
  if (!a) {
    item(pos[0], t, 4535.26, 4538.58)
    item(pos[1], t, 4538.53, 4539.67)
    item(pos[2], t, 4539.52, 4539.87)
    item(pos[3], t, 4539.78, 4544.61)
  } else {
    const r = E(a, 0.35, 1)
    move(pos[0], alt[0], r)
    move(pos[2], alt[1], r)
    move(pos[3], alt[2], r)
    item(pos[1], 1, -1, 0, 1 - E(a, 0, 0.33))
  }
  const span = mix(bounds(pos).w, bounds(alt).w, E(a, 0.35, 1)) + 46
  const m = E(t, 4544.57, 4545.61)
  line(x - span / 2, y, x + span * (m - 0.5), y, W, 4, m)
  const den = put('lcur', x, y + 76, 74, t, 4545.41, 4549.17)
  const known = eq('xt eq sbr x0 plus sremain noise', 960, 643, 76, t, 4563.54, 4572.28, 1 - w)
  under(known[0], t, 4572.44, 4575.66, G)
  under(known[3], t, 4572.83, 4575.93, G)
  under(pos[3], t, 4551.12, 4555.54, C)
  under(pos[3], t, 4574.14, 4576.74, C)
  under(num, t, 4576.91, 4581.03, C)
  const tail = { ...pos[1], y: pos[1].y - 3, w: pos[1].w + 14, h: pos[1].h + 9 }
  mark(tail, t, 4579.8, 4582.69, G, 8)
  mark(tail, t, 4592.75, 4595.31, G, 8)
  under(num2, t, 4583.46, 4585.77, C)
  under(den, t, 4585.24, 4590.74, G)
  under(num2, t, 4599.02, 4602.94, C)
  under(alt[2], t, 4599.96, 4603.64, C)
  under(den, t, 4600.62, 4604.17, C)
  ;[num2, alt[2], den].forEach((p, i) => frame(p, t, 4609 + i * 0.57, 4614.1, C, 10))
}
function posterior(t) {
  const f = E(t, 4699.73, 4705.35)
  const p = row(explicit, 960, 514, 85, 1676)
  const z = row('kq eq ' + unit, 960, 391, 78, 1691)
  const show = [
    [4620.22, 4622.02],
    [4622.09, 4623.16],
    [4639.6, 4646.6],
    [4646.81, 4647.53],
    [4647.44, 4647.98],
    [4648.35, 4658.17],
    [4658.1, 4659.23],
    [4659.42, 4660.08],
    [4660.05, 4665.51],
    [4665.32, 4667.67],
    [4669.47, 4670.93],
    [4670.87, 4672.79]
  ]
  const q = bounds(p, 2, 6),
    v = bounds(p, 8, 9)
  const mt = row('mt', q.x, 743, 74)[0],
    bt = row('bt', v.x, 743, 72)[0]
  if (!f) p.forEach((p, j) => item(p, t, ...show[j]))
  else {
    ;[
      [0, 2],
      [1, 3],
      [7, 5],
      [10, 7],
      [11, 8]
    ].forEach(([i, j]) => move(p[i], z[j], E(f, 0.29, 0.8)))
    render(p.slice(2, 7), 1, -1, 0, 1 - E(f, 0, 0.27))
    render(p.slice(8, 10), 1, -1, 0, 1 - E(f, 0, 0.27))
  }
  const a = E(t, 4617.46, 4619.91) * (1 - E(t, 4699.73, 4701.13))
  put('jdot', 960, 357, 69, t, 4617.46, 4619.91, a)
  scope(1 - E(f, 0, 0.47), () => {
    under(p[3], t, 4675.51, 4678.44, G)
    under(p[6], t, 4676.71, 4679.48, C)
    under(p[2], t, 4679.79, 4681.95, C)
    under(p[5], t, 4680.15, 4682.33, C)
    under(q, t, 4681.65, 4684.46, C)
    under(v, t, 4684.22, 4688.41, P)
    brace(q.x, 631, q.w, 34, C, E(t, 4688.94, 4691.83))
    brace(v.x, 631, v.w, 34, P, E(t, 4697.55, 4698.75))
  })
  if (!f) {
    item(mt, t, 4692.35, 4697.33)
    item(bt, t, 4698.41, 4699.73)
  } else {
    render(z.slice(0, 2), f, 0.72, 1)
    for (const [a, b] of [
      [mt, z[4]],
      [bt, z[6]]
    ]) {
      const r = E(f, 0.31, 1)
      put(a.k, mix(a.x, b.x, E(f, 0.31, 0.86)), mix(a.y, b.y, r), mix(a.s, b.s, r))
    }
  }
}
function showing(t) {
  const a = E(t, 4748.5, 4753.33),
    b = E(t, 4756.42, 4760.19),
    d = E(t, 4763.19, 4765.18)
  const x = E(t, 4773.38, 4776.36)
  const shift = -63 * a + 118 * b - 55 * d
  const y = 391 + shift
  const q = eq('kq eq ' + unit, 960, y, 78, t, -1, 0, 1, 1691)
  const p = eq('pstep eq ' + model, 960, 657 + shift, 78, t, 4710.46, 4714.74)
  const k = eq(pair, 960, 139 + shift, 73, t, 4706.34, 4709.73, 1 - E(x, 0, 0.4))
  under(q[0], t, 4707.54, 4710.86, C)
  under(p[0], t, 4710.83, 4712.5, Y)
  ;[q, p].forEach(w => {
    under(w[4], t, 4712.54, 4715.56, C)
    under(bounds(w, 6, 7), t, 4714.2, 4717.09, P)
  })
  under(k[2], t, 4717.33, 4723.17, C)
  under(k[4], t, 4723.04, 4726.91, Y)
  frame(bounds(p, 2, 8), t, 4727.78, 4731.08, Y, 11)
  frame(bounds(q, 2, 8), t, 4730.11, 4733.13, C, 11)
  ;[q, p].forEach(w => {
    under(w[4], t, 4738.76, 4741.49, C)
    under(bounds(w, 6, 7), t, 4739.59, 4742.22, P)
  })
  mark({ ...bounds(k), w: bounds(k).w * 1.06, h: 190 }, t, 4765.44, 4773.8, O, 8)
  const pos = row(calc, 960, 138, 62, 1728)
  if (t < 4773.38) item({ ...pos[0], x: 1732, y: 242 }, t, 4768.72, 4771.26)
  else move({ ...pos[0], x: 1732, y: 242 }, pos[0], x)
  render(pos.slice(1), t, 4776.26, 4784.66)
  under(q[4], t, 4785.88, 4789.86, C)
  under(p[4], t, 4789.63, 4792.82, Y)
}
function compare(t) {
  const y = E(t, 4795.59, 4799.94)
  const m = E(t, 4830.41, 4834.26)
  const p = eq(calc, 960, 138 - 21 * m, 62, t, -1, 0, 1, 1728)
  const q = eq('kq eq ' + unit, 960, 391 - 58 * y - 33 * m, 78 - 9 * y, t, -1, 0, 1 - E(m, 0, 0.35))
  const s = eq('pstep eq ' + model, 960, 657 - 117 * y - 42 * m, 78 - 9 * y, t, -1, 0, 1 - E(m, 0, 0.35))
  const z = row('sg eq bt eq cv bet', 960, 747 - 467 * E(m, 0.25, 1), 77 - 11 * m)
  item(z[0], t, 4799.66, 4801.71)
  under(s[6], t, 4799.17, 4802.24, L)
  under(q[6], t, 4802.75, 4805.11, P)
  frame(bounds(q, 2, 8), t, 4805.44, 4826.67, O, 10)
  frame(bounds(s, 2, 8), t, 4809.72, 4826.67, O, 10)
  render(z.slice(1), t, 4818.52, 4825.12)
  under(q[4], t, 4828, 4830.46, C)
  under(s[4], t, 4828.36, 4830.74, Y)
}
function general(t) {
  const n = 'jKL left nrm left lm sep ls right jsep nrm left ltm sep ls right right'
  const a = E(t, 4853.42, 4855.62)
  const v = E(t, 4879.88, 4885.41)
  const x = E(t, 4889.83, 4895.64)
  const p = row(n, 960, 469, 70, 1531),
    q = row(n.replaceAll(' ls ', ' lS '), 960, 469, 70, 1531)
  const ts = [
    [4834.34, 4836.35],
    [4836.42, 4837.48],
    [4837.56, 4839.48],
    [4839.48, 4840.21],
    [4840.21, 4841.11],
    [4841.15, 4841.64],
    [4841.65, 4842.73],
    [4842.73, 4843.07],
    [4843.07, 4843.29],
    [4843.3, 4843.74],
    [4843.74, 4844.18],
    [4844.22, 4845.6],
    [4845.63, 4846.01],
    [4846.03, 4847.43],
    [4847.43, 4847.91],
    [4847.91, 4848.28]
  ]
  scope(1 - E(v, 0, 0.43), () =>
    p.forEach((b, i) => {
      if (!a) item(b, t, ...ts[i])
      else if (i === 6 || i === 13) {
        item(b, 1, -1, 0, 1 - E(a, 0, 0.48))
        item(q[i], a, 0.52, 1)
      } else move(b, q[i], E(a, 0.45, 0.87))
    })
  )
  const f = row('eq half norm lm sub ltm normend', 960, 626, 74)
  const g = row('eq half left lm sub ltm tr lSi left lm sub ltm right', 960, 777, 68)
  const ht = [
    [4848.24, 4848.93],
    [4858.18, 4859.69],
    [4859.66, 4860.85],
    [4860.87, 4862.47],
    [4862.64, 4863.23],
    [4863.23, 4864.2],
    [4864.57, 4867.83]
  ]
  f.forEach((b, i) => item({ ...b, y: b.y - E(v, 0.4, 1) * 131 }, t, ...ht[i], 1 - E(x, 0, 0.52)))
  render(g, t, 4869.03, 4875.58, 1 - v)
  under(bounds(g, 3, 5), t, 4875.73, 4879.71, C)
  under(bounds(g, 9, 11), t, 4876.06, 4879.72, C)
  const z = row(loss, 960, 722 - 258 * E(x, 0.52, 1), 79, 1687)
  item(z[5], t, 4888.98, 4889.73)
  render(z.slice(0, 4), t, 4892.78, 4895.63)
  under(bounds(f, 3, 5), t, 4876.88, 4879.77, C)
}
function concrete(t) {
  const a = E(t, 4917.86, 4922.29)
  const z = row(loss, 960, 464 + 195 * a, 79, 1687)
  const h = row(calc, 960, 117, 62, 1728)
  const p = row('sg eq bt eq cv bet', 960, 280, 66)
  if (t >= 4895.64) {
    render(h, 1, -1, 0, 1 - a)
    render(p, 1, -1, 0, 1 - a)
    item(z[5])
  }
  under(h[8], t, 4895.85, 4898.17, C)
  under(h[16], t, 4893.67, 4896.29, Y)
  if (t >= 4895.64) render(z.slice(0, 4))
  const times = [
    [4897.99, 4901.56],
    [4901.62, 4902.13],
    [4902.28, 4905.13],
    [4905.24, 4906.71],
    [4906.68, 4907.03]
  ]
  z.slice(6).forEach((p, i) => item(p, t, ...times[i]))
  item(z[4], t, 4909.78, 4913.99)
  under(z[6], t, 4920.6, 4923.47, Y)
  const g = eq(first, 960, 141, 69, t, 4921.92, 4925.54)
  const w = eq(second, 1033, 338, 72, t, 4924.42, 4927.79)
  mark(w[0], t, 4927.19, 4931.83, O, 17)
  under(bounds(g, 3, 12), t, 4930.88, 4934.12, C)
}
function draw(t) {
  if (t < 4526.75) starts(t)
  if (t >= 4526.75 && t < 4705.35) scope(1 - E(t, 4698.92, 4702.75), () => bayes(t))
  if (t >= 4617.46 && t < 4705.35) posterior(t)
  if (t >= 4705.35 && t < 4792.9) showing(t)
  if (t >= 4792.9 && t < 4895.64) compare(t)
  if (t >= 4834.2 && t < 4895.64) general(t)
  if (t >= 4893.65) concrete(t)
}
module.exports = { init, draw }
