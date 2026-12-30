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
  data,
  projection,
  objectives,
  dot,
  dash,
  vec,
  point
} = require('./pca.cjs')
const { PI, sin, cos, hypot, min, max, atan2, sqrt, abs, exp } = Math
const extras = {
  A: ['A', W, -0.04],
  U: ['U', G, -0.06],
  Ut: [T`U^\top`, G, -0.14],
  D: [T`\Lambda`, L, -0.06],
  xt: [T`x^\top`, C, -0.14],
  sj: [T`\sum_{j=1}^{d}`, W],
  aj: [T`\alpha_j`, Y, 0.09],
  aj2: [T`\alpha_j^2`, Y, -0.01],
  ej: ['e_j', O, 0.09],
  lj: [T`\lambda_j`, L, 0.03],
  l1: [T`\lambda_1`, R, 0.02],
  l2: [T`\lambda_2`, B, 0.02],
  l3: [T`\lambda_3`, G, 0.02],
  l4: [T`\lambda_4`, L, 0.02],
  open: [T`\Biggl(`, W],
  close: [T`\Biggr)`, W],
  mx: [T`\underset{x:\|x\|^2=1}{\max}`, C, 0.21],
  ma: [T`\underset{\alpha:\|\alpha\|^2=1}{\max}`, Y, 0.21],
  na: [T`\|\alpha\|^2`, Y, -0.06],
  sep: [T`\geq`, W],
  gt: ['>', W],
  far: [T`\gg`, W],
  near: [T`\approx`, W],
  a12: [T`\alpha_1^2`, R],
  a22: [T`\alpha_2^2`, B],
  a32: [T`\alpha_3^2`, G],
  U3: [T`u_3`, G, 0.06],
  h1: ['1', R, -0.1],
  h2: ['0.5', B, -0.1],
  hte: ['1', B, -0.1],
  h3: [T`\alpha_3`, G],
  h12: [T`\alpha_1`, R],
  h22: [T`\alpha_2`, B],
  av: ['A', W],
  ell: [T`\ldots`, M],
  eig: [T`\Sigma`, W],
  rt: [T`u_j=Ue_j`, G],
  rd: [T`\Lambda e_j=\lambda_j e_j`, L],
  tU: [T`U^\top u_j=e_j`, G],
  dx: [T`\mathbb R^d`, W],
  ij: [T`e_i^\top\Lambda e_j=\lambda_j\delta_{ij}`, L]
}
async function init() {
  await load(extras)
}
const formula = 'xt A px',
  vs = 'px eq sj aj puj',
  as = 'A eq U D Ut',
  norm = 'psq eq xt px eq sj aj2 eq na'
const ts = ['xt U D sj aj ej', 'xt U sj lj aj ej', 'xt open sj lj aj puj close', 'sj lj aj2']
const both = 'mx xt A px eq ma sj aj2 lj'
function pair(old, next, r, links, arcs = {}, fade = 0.33) {
  for (let i = 0; i < old.length; i++) {
    if (i in links) move(old[i], next[links[i]], r, arcs[i] || 0)
    else item(old[i], 1, -1, 0, 1 - E(r, 0, fade))
  }
  const used = new Set(Object.values(links))
  for (let j = 0; j < next.length; j++)
    if (!used.has(j)) item(next[j], r, ['lj', 'puj'].includes(next[j].k) ? 0.69 : 0.45, 1)
}
function proof(t) {
  // Keep the preceding two objectives still, clear the upper band for A.
  if (t < 4079.92) {
    const drift = E(t, 4076.9, 4078.23)
    scope(1 - E(t, 4078.03, 4079.92), () => objectives(t, 960, 437 + 126 * drift, 1 - 0.27 * drift))
  }
  const f = E(t, 4087.4, 4092.7),
    r = E(t, 4098.53, 4101.26)
  const ff = E(t, 4160.64, 4162.57)
  const place = 960 - 454 * f
  const v = row(vs, place, 416 - 271 * E(f, 0.17, 1), 95 - 23 * f)
  const d = eq(as, 960 + 461 * f, 176 - 31 * f, 85 - 10 * f, t, 4077.46, 4080.91, 1 - ff)
  item(v[0], t, 4080.89, 4083.45, 1 - ff)
  render(v.slice(1), t, 4083.06, 4086.65, 1 - ff)
  frame(bounds(v, 2, 4), t, 4084.75, 4089.12, R, 17)
  frame(bounds(v, 2, 4), t, 4092.41, 4096.14, R, 10)
  mark(bounds(v), t, 4132.15, 4149.91, R, 17)
  const h = row(formula, 960 - 489 * r, 498 + 36 * r, 102 - 24 * r)
  if (t < 4130.32) {
    render(h, t, 4093.22, 4097.15)
    under(bounds(h), t, 4096.83, 4099.79, R)
    const a0 = row('xt U D Ut px', 1158, 534, 78)
    const q0 = row(ts[0], 1158, 534, 78),
      q1 = row(ts[1], 1158, 534, 78),
      q2 = row(ts[2], 1158, 534, 78)
    q2.forEach((v, i) => (v.x += i < 5 ? -9 : 9))
    put('eq', 693, 534, 76, t, 4100.55, 4101.43)
    if (t < 4101.42) {
      const z = E(t, 4099.4, 4101.42)
      if (z)
        scope(E(z, 0.48, 0.79), () => {
          move(h[0], a0[0], z, 74)
          move(h[2], a0[4], z, 100)
          for (let j = 0; j < 3; j++) move(d[2 + j], a0[j + 1], z, -58)
        })
    } else if (t < 4104.64) {
      pair(a0, q0, E(t, 4101.42, 4104.64), { 0: 0, 1: 1, 2: 2 })
    } else if (t < 4112.46) {
      pair(q0, q1, E(t, 4105.08, 4107.43), { 0: 0, 1: 1, 3: 2, 4: 4, 5: 5 })
      under(q1[3], t, 4109.64, 4112.44, L)
    } else if (t < 4119.96) {
      pair(q1, q2, E(t, 4112.46, 4116.45), { 0: 0, 2: 2, 3: 3, 4: 4 })
      mark(q2[5], t, 4115.69, 4119.62, R, 13)
    } else {
      const u = E(t, 4120.33, 4122.38),
        z = E(t, 4123.04, 4126.32)
      const q3 = row(ts[3], 1158, 534, 89)
      pair(q2, q3, z, { 2: 0, 3: 1 })
      frame(bounds(q3), t, 4125.68, 4130.31, R, 15)
      under(q3[2], t, 4128.42, 4130.43, R)
    }
    per(t, 4100.87, 4106.39, () => put('tU', 1130, 772, 58, t, 4101.2, 4103.81))
    per(t, 4106.12, 4112.76, () => put('rd', 1130, 772, 58, t, 4106.52, 4109.42))
    per(t, 4112.54, 4119.16, () => put('rt', 1130, 772, 58, t, 4113.12, 4115.81))
    per(t, 4118.92, 4130.13, () => eq('pdot eq pdelta', 1130, 772, 59, t, 4119.54, 4122.55))
  } else {
    const spread = E(t, 4130.33, 4132.98)
    const middle = row('xt A px eq xt U D sj aj ej', 958, 419, 65)
    const low = row('eq xt open sj lj aj puj close eq sj lj aj2', 975, 675, 65)
    low.forEach((v, i) => (v.x += i < 9 ? -6 : 6))
    const former = [...h, ...row('eq', 693, 534, 76), ...row(ts[3], 1158, 534, 89)]
    if (spread < 1) {
      for (let j = 0; j < 4; j++) move(former[j], middle[j], spread)
      for (let j = 0; j < 3; j++) move(former[j + 4], low[9 + j], spread)
      render(middle.slice(4), t, 4130.7, 4132.98)
      render(low.slice(0, 9), t, 4131.62, 4133.73)
    } else {
      render(middle, 1, -1, 0, 1 - ff)
      // The last three terms have already arrived from the previous line.
      render(low.slice(0, 9), t, 4131.62, 4133.73, 1 - ff)
      render(low.slice(9), 1, -1, 0, 1 - ff)
    }
    under(middle[4], t, 4135.33, 4143.45, R)
    under(bounds(middle, 7, 9), t, 4137.16, 4143.45, R)
    under(low[1], t, 4133.47, 4142.67, R)
    frame(bounds(low, 9, 11), t, 4151.71, 4159.41, R, 18)
    per(t, 4138.56, 4146.67, () => {
      const orth = eq('pdot eq pdelta', 960, 275, 54, t, 4138.66, 4140.45)
      frame(bounds(orth), t, 4143.12, 4146.22, R, 10)
    })
    per(t, 4146.27, 4152.23, () => put('ij', 960, 274, 53, t, 4146.38, 4149.72))
  }
}
function optimize(t) {
  const up = win(t, 4206.47, 4229.13, 1.26),
    tilt = win(t, 4250.25, 4272.4, 1.55)
  const fold = E(t, 4239.91, 4243.44)
  const gap = up + tilt
  const y = mix(647, 423, fold) - gap * (fold ? 252 : 466)
  const normShow = (1 - fold) * (1 - E(up, 0, 0.5))
  const v = eq(norm, 960, 238, 69, t, 4161.61, 4166.62, normShow)
  const s = 82 - 7 * gap
  const q = row(both, 960, y, s)
  const separate = 18 * win(t, 4282.53, 4289.92, 0.7)
  q.forEach((v, i) => (v.x += i < 6 ? -separate : separate))
  render(q, t, 4167.84, 4175.96)
  frame(bounds(q, 0, 3), t, 4170.96, 4187.38, R, 12)
  frame(bounds(q, 5, 8), t, 4173.88, 4187.38, R, 12)
  under(q[7], t, 4181.27, 4187.36, Y)
  scope(E(up, 0.88, 1), () => {
    const { a, b } = objectives(t, 960, 559, 0.83)
    under(a[3], t, 4214.32, 4216.93, Y)
    under(b[3], t, 4216.31, 4219.12, L)
  })
  frame(bounds(q, 0, 3), t, 4230.74, 4240.86, R, 12)
  frame(bounds(q, 5, 8), t, 4236.03, 4241.93, R, 12)
  scope(E(tilt, 0.83, 1), () => {
    const theta = -0.24 * (1 - E(t, 4256.42, 4264.04))
    projection(t, 960, 556, 0.598, theta)
  })
  frame(bounds(q, 0, 3), t, 4272.62, 4276.42, C, 11)
  frame(q[5], t, 4283.26, 4288.8, R, 13)
  frame(bounds(q, 6, 8), t, 4285.34, 4289.07, R, 12)
  return q
}
// Two weights, summing to one. When the eigenvalues coalesce there is an
// entire circle of maximizers. The vector, area of the weight strips and
// objective all come from a single angle.
function eigenspace(t) {
  const rise = E(t, 4288.73, 4291.66),
    z = E(t, 4308.56, 4312.61)
  const q = row(both, 960, 423 - rise * 261, 82 - 14 * rise)
  const separate = 18 * win(t, 4282.53, 4289.92, 0.7)
  q.forEach((v, i) => (v.x += i < 6 ? -separate : separate))
  render(q)
  frame(q[5], t, 4283.26, 4288.8, R, 13)
  frame(bounds(q, 6, 8), t, 4285.34, 4289.07, R, 12)
  const newview = E(t, 4314.71, 4317.61)
  const same = E(t, 4326.06, 4328.88)
  const close = E(t, 4355.23, 4359.38)
  const slide = E(t, 4309.15, 4313.21)
  const theta =
    1.19 * (1 - E(t, 4294.33, 4296.44)) +
    0.92 * win(t, 4311.72, 4315.53, 1.72) +
    1.18 * win(t, 4320.66, 4326.62, 2.4) +
    2 * PI * E(t, 4328.74, 4339.12) +
    1.67 * win(t, 4350.3, 4359.6, 3.2)
  const d = E(t, 4311.83, 4314.23)
  const alpha = cos(theta) ** 2,
    beta = sin(theta) ** 2
  const X = 535,
    Y0 = 553,
    h = 227
  const alpha1 = 1,
    alpha2 = 0.5 + 0.5 * same - 0.061 * close
  const twist = close * (1.31 * win(t, 4360.92, 4367.24, 2.41) + 0.58 * E(t, 4367.25, 4370.61))
  const value = alpha1 * alpha + alpha2 * beta
  if (rise > 0)
    scope(E(rise, 0.53, 0.84), () => {
      const col = [R, B],
        directions = [-0.46 + twist, -0.46 - PI / 2 + twist]
      const pt = (u, s) => [X + cos(u) * s, Y0 + sin(u) * s]
      if (t > 4310.1) {
        const u = E(t, 4310.1, 4311.48)
        c.beginPath()
        c.arc(X, Y0, h, -0.46, -0.46 + u * 2 * PI)
        stroke(M, 3.3)
        const g = win(t, 4316.7, 4328.15, 1.92) + win(t, 4355.52, 4374.61, 1.37)
        if (g) {
          c.beginPath()
          for (let i = 0; i <= 170; i++) {
            const a = (PI * 2 * i) / 170
            c.lineTo(...pt(-0.46 + twist + a, h * (alpha1 * cos(a) ** 2 + alpha2 * sin(a) ** 2)))
          }
          stroke(Y, 4.4, g)
        }
      }
      const v0 = pt(directions[0], h * cos(theta)),
        v1 = pt(directions[1], h * sin(theta))
      const x = pt(-0.46 + twist - theta, h)
      if (abs(cos(theta) * sin(theta)) > 0.1) {
        dash(...v0, ...x, B, 3)
        dash(...v1, ...x, R, 3)
      }
      directions.forEach((a, i) => {
        line(...pt(a, -h - 13), ...pt(a, h + 20), col[i], 3.5)
        arrow(X, Y0, ...pt(a, h + 22), col[i], 5, 1, 16)
        put(i ? 'pu2' : 'pu1', ...pt(a, h + 74), 59, t, 4289.47 + i * 0.75, 4290.7 + i * 0.75)
      })
      arrow(X, Y0, ...x, C, 7.3, 1, 23)
      disk(X, Y0, 7, W)
      c.beginPath()
      c.arc(X, Y0, h, -0.46 + twist - theta, -0.46 + twist - theta + 0.001)
      stroke(C, 3)
      const xLabel = pt(-0.46 + twist - theta, h * 0.68)
      const n = pt(-0.46 + twist - theta + PI / 2, 46)
      // Keep the annotation beside the shaft throughout each rotation. Mask
      // just the label's footprint where a projection or level curve passes.
      const lx = xLabel[0] + n[0] - X,
        ly = xLabel[1] + n[1] - Y0
      disk(lx, ly, 25, K, E(t, 4291.46, 4291.93))
      put('px', lx, ly, 60, t, 4291.45, 4292.81)
      const xx = 1346
      const cmp =
        close > 0.55 ? 'near' : same > 0.78 ? 'eq' : newview > 0.5 ? 'gt' : t > 4297.94 ? 'eq' : 'sep'
      const cmpList = eq('l1 ' + cmp + ' l2', xx, 329 + 242 * (1 - rise), 79, t, 4289.05, 4292.77)
      const weights = eq('a12 plus a22 eq one', xx, 493, 67, t, 4291.32, 4294.71)
      const a = xx - 301,
        b = xx + 301
      const cut = mix(a, b, alpha)
      const f = E(t, 4292.27, 4294.37)
      if (f)
        scope(f, () => {
          line(a, 582, cut, 582, R, 22)
          line(cut, 582, b, 582, B, 22)
          line(cut, 560, cut, 604, W, 4)
        })
      per(t, 4294.82, 4309.29, () => eq('px eq pu1', xx, 717, 85, t, 4294.97, 4297.21))
      per(t, 4309.12, 4316.63, () => eq('px eq pa1 pu1 plus pa2 pu2', xx, 714, 71, t, 4310.13, 4313.42))
      per(t, 4316.24, 4330.13, () => {
        eq('h1 a12 plus h2 a22', xx, 685, 68, t, 4317.64, 4320.53, 1 - same)
        const y = 782
        line(a, y, b, y, M, 3)
        line(a, y, mix(a, b, value), y, Y, 15, E(t, 4320.43, 4321.14))
        line(b, y - 25, b, y + 25, M, 4)
        put('one', b + 35, y, 51, t, 4320.44, 4321.14)
      })
      per(t, 4327.89, 4374.61, () => {
        eq('px eq pa1 pu1 plus pa2 pu2', xx, 722, 68, t, 4328.55, 4332.79)
      })
    })
}
function spectrum(t) {
  const yy = 747
  const sep = E(t, 4374.25, 4378.45)
  const close = E(t, 4383.05, 4386.95)
  const u = E(t, 4391.32, 4394.35)
  const d = mix(105, 14, close)
  const values = [0.94, 0.94 - d / 565, 0.94 - (2 * d) / 565, 0.126]
  const colors = [R, B, G, L]
  for (let i = 0; i < 4; i++) {
    const x = 191 + i * 201,
      v = values[i],
      h = 544 * v
    const r = E(t, 4373.24 + i * 0.51, 4374.87 + i * 0.51)
    line(x, yy, x, yy - h * r, colors[i], 19, r)
    dot(x, yy - h * r, colors[i], 16, r)
    put('l' + (i + 1), x, yy + 64, 61, t, 4373.54 + i * 0.51, 4374.92 + i * 0.51)
    if (i === 2 || i === 3) dash(x, yy - h * r, 915, yy - h * r, colors[i], 3, sep)
  }
  const a = yy - values[2] * 544,
    b = yy - values[3] * 544
  if (sep) {
    line(915, a + 5, 915, b - 5, W, 3.2, sep)
    line(901, a, 929, a, W, 3.1, sep)
    line(901, b, 929, b, W, 3.1, sep)
  }
  const cx = 1381,
    cy = 494
  eq('l3 far l4', cx, 134, 71, t, 4374.82, 4379.25)
  const phi =
    1.04 * E(t, 4385.12, 4388.59) -
    0.83 * E(t, 4391.3, 4395.96) +
    1.17 * E(t, 4403.51, 4407.25) -
    1.53 * E(t, 4409.14, 4412.04)
  const axes = [0, 1, 2].map(i => {
    const a = phi + (i * PI * 2) / 3
    return [sqrt(2 / 3) * cos(a), sqrt(2 / 3) * sin(a)]
  })

  const pt = (axis, l) => vec([cx, cy], axis, l)
  const s = E(t, 4378.5, 4382.51)
  if (!s) return
  scope(s, () => {
    for (const [i, axis] of axes.entries()) {
      line(...pt(axis, -213), ...pt(axis, 247), colors[i], 2.4)
      arrow(cx, cy, ...pt(axis, 247), colors[i], 5.5, 1, 18)
      put(['pu1', 'pu2', 'U3'][i], ...pt(axis, 302), 55, t, 4378.53 + i * 0.61, 4380.27 + i * 0.61)
    }
    const main = [1, -0.412]
    const alpha = axes.map(([a, b]) => a * main[0] + b * main[1])
    const X = pt(main, 192)
    arrow(cx, cy, ...X, C, 6.5, 1, 22)
    dot(cx, cy, W, 6.3)
    const x0 = 1230,
      y0 = 810
    alpha.forEach((v, j) => {
      const x = x0 + 160 * j
      line(x - 68, y0, x + 68, y0, M, 2, u)
      line(x, y0 - 10, x, y0 + 10, W, 3, u)
      line(x, y0, x + 76 * v, y0, colors[j], 12, u)
      put(['h12', 'h22', 'h3'][j], x, y0 + 47, 46, t, 4391.4 + j * 0.69, 4392.71 + j * 0.69)
    })
  })
}
function draw(t) {
  per(t, 4076.16, 4165.03, proof) // The previous two objectives enter at full opacity.
  if (t < 4288.73) scope(E(t, 4160.96, 4161.64), () => optimize(t))
  else if (t < 4374.49) scope(1 - E(t, 4373.81, 4374.49), () => eigenspace(t))
  per(t, 4374.46, 4420.88, spectrum)
}
module.exports = { init, draw }
