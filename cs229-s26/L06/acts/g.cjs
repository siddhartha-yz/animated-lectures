'use strict'
// L06 Spring 2026, time in seconds of the original recording.
// Ridge regression, 2984.150 to 3715.933.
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
  prep,
  slot,
  book,
  tex,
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
  arrow
} = require('../../core/stage.cjs')
const { PI, cos, sin, exp, min, max, abs } = Math
const V = '#FF685F',
  light = '#ABBDCA',
  amber = '#FFAE41'
const token = k => 'g6' + k
function glyph(k, x, y, s, t, a, d = 1, alpha = 1) {
  write(token(k), x, y, s, t, a, a + d, alpha)
}
function Eq(id, t, X, Y0, z, a = 1, start = 0, step = 0.26, duration = 0.93, draw = null) {
  const pos = {}
  for (const [j, [part]] of specs[id].entries()) {
    const key = token(id + ':' + part),
      m = book.get(key)
    const [u, v] = slot(key, X, Y0, z)
    pos[part] = { x: u, y: v, w: m.w * z, h: m.h * z, key, size: z }
    const s = start + j * step
    if (!draw || draw(part, pos[part]) !== false) write(key, u, v, z, t, s, s + duration, a)
  }
  return pos
}
function span(...terms) {
  let left = min(...terms.map(o => o.x - o.w * 0.5)),
    right = max(...terms.map(o => o.x + o.w * 0.5))
  let up = min(...terms.map(o => o.y - o.h * 0.5)),
    low = max(...terms.map(o => o.y + o.h * 0.5))
  return { x: (left + right) / 2, y: (up + low) / 2, w: right - left, h: low - up }
}
function scribble(o, t, a, b, d = 0.66, color = V, ex = 21, ey = 17) {
  const q = E(t, a, a + d),
    r = 1 - E(t, b - 0.37, b)
  if (!q || !r) return
  c.beginPath()
  c.ellipse(o.x, o.y, o.w * 0.54 + ex, o.h * 0.55 + ey, -0.036, -1.19, -1.19 + 6.47 * q)
  stroke(color, 4.9, r)
}
// Trace in the inter-atom gaps. Give the shoulders room for indices and fractions.
function loop(o, t, a, b, d = 0.66, dx = 7, dy = 19, radius = 34, tilt = -0.02) {
  const p = E(t, a, a + d),
    fade = 1 - E(t, b - 0.37, b)
  if (!p || !fade) return
  const w = o.w + 2 * dx,
    h = o.h + 2 * dy,
    r = min(w / 2, h / 2, radius)
  const len = 2 * (w + h - 4 * r) + 2 * PI * r
  scope(fade, () => {
    c.translate(o.x, o.y)
    c.rotate(tilt)
    if (p < 1) c.setLineDash([p * len, len + 60])
    c.beginPath()
    c.roundRect(-w / 2, -h / 2, w, h, r)
    stroke(V, 4.25)
  })
}
function under(o, t, a, b, color = V, d = 0.58) {
  const x = o.x,
    y = o.y + o.h / 2 + 13,
    w = o.w + 18
  curve(
    [
      [x - w / 2, y],
      [x - 0.25 * w, y + 5],
      [x + 0.21 * w, y - 4],
      [x + w / 2, y]
    ],
    color,
    5,
    win(t, a, b, 0.31),
    E(t, a, a + d)
  )
}
function track(q, t, a, b, d, col, width = 4) {
  const show = win(t, a, b, 0.56),
    s = E(t, a, a + d)
  curve(q, col, width, show, s)
  if (s > 0.08) tip(q, col, 16, show, s)
}
function dashed(x, y, u, v, col, a, w = 2.75) {
  scope(a, () => {
    c.setLineDash([11, 12])
    line(x, y, u, v, col, w)
  })
}
function trace(curveAt, count, p, col, w, a = 1) {
  if (!p || a < 0.001) return
  c.beginPath()
  for (let i = 0; i <= count; i++) c.lineTo(...curveAt((p * i) / count))
  stroke(col, w, a)
}
function at(x, y, s, fn, r = 0) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  c.rotate(r)
  fn()
  c.restore()
}
function poly(k, ...verts) {
  c.beginPath()
  for (let i = 0; i < verts.length; i += 2) c.lineTo(verts[i], verts[i + 1])
  c.closePath()
  c.fillStyle = k
  c.fill()
}
function outline(o, t, a, b, d = 0.83, col = V, pad = 17, vpad = 19) {
  const p = E(t, a, a + d),
    fade = 1 - E(t, b - 0.4, b)
  if (!p || !fade) return
  const w = o.w + 2 * pad,
    h = o.h + 2 * vpad,
    corner = min(25, w / 4, h / 4)
  const len = 2 * (w + h - 4 * corner) + 2 * PI * corner
  scope(fade, () => {
    if (p < 1) c.setLineDash([p * len, len + 50])
    c.beginPath()
    c.roundRect(o.x - w / 2, o.y - h / 2, w, h, corner)
    stroke(col, 4.2)
  })
}
const specs = {
  residual: [
    ['l', '(', W],
    ['t', '\\theta^\\top', Y],
    ['x', 'x^{(i)}', G],
    ['m', '-', W],
    ['y', 'y^{(i)}', G],
    ['r', ')^2', W]
  ]
}
const atoms = {
  eq: ['=', W],
  plus: ['+', W],
  minus: ['-', W],
  to: ['\\longrightarrow', W],
  arg: ['\\underset{\\theta\\in\\mathbb R^d}{\\arg\\min}', W],
  half: ['\\frac12', W],
  sum: ['\\sum_{i=1}^n', W],
  rho: ['\\rho', P],
  rp: ['\\rho>0', P],
  rge: ['\\rho\\geq 0', P],
  coeff: ['\\frac{\\rho}{2}', P],
  norm: ['\\Vert\\theta\\Vert_2^2', Y],
  mag: ['\\Vert\\theta\\Vert_2', Y],
  theta: ['\\theta', Y],
  ti: ['\\theta_i', Y],
  X: ['X', C],
  Xt: ['X^\\top', C],
  y: ['y', G],
  x: ['x', C],
  mat: ['X^\\top X', C],
  rhs: ['X^\\top y', G],
  rI: ['\\rho I', P],
  inv: [')^{-1}', W],
  o: ['(', W],
  c: [')', W],
  ll: ['\\big(', W],
  rr: ['\\big)', W],
  B: ['\\big[', W],
  E: ['\\big]', W],
  right: ['\\Rightarrow', W],
  hat: ['\\hat\\theta', Y],
  grad: ['\\nabla_\\theta', W],
  Th: ['\\theta^\\top', Y],
  zero: ['0', W],
  full: ['\\operatorname{rank}(X^\\top X)=d', C],
  pseudo: ['X^+ y', G],
  dots: ['\\lambda_1,\\lambda_2,\\ldots,\\lambda_d', C],
  lam: ['\\lambda_i', C],
  map: ['\\mapsto', W],
  ge: ['\\geq 0', W],
  gt: ['>0', W],
  psd: ['X^\\top X\\succeq0', C],
  var: ['\\operatorname{Var}(\\hat\\theta)', Y],
  ols: ['\\frac1{\\lambda_i}', C],
  ridge: ['\\frac{\\lambda_i}{(\\lambda_i+\\rho)^2}', P],
  ratio: ['\\frac1{\\lambda_i+\\rho}', P],
  small: ['\\lambda_i\\approx0', C],
  s5: ['10^{-5}', C],
  s6: ['10^{-6}', C],
  s10: ['10^{-10}', C],
  h10: ['10^{10}', Y],
  ten: ['10', Y],
  tenth: ['0.1', P],
  s3: ['10^{-3}', C],
  approx: ['\\approx', W],
  loss: ['J(\\theta)', W],
  eig: ['v_i', C],
  delta: ['\\Delta J', W],
  qterm: ['\\tfrac12\\lambda_i t^2', C],
  t: ['t', G],
  eigmove: ['\\theta+tv_i', Y],
  cov: ['\\mathrm{Cov}(Ay)', W],
  covY: ['A\\,\\mathrm{Cov}(y)\\,A^\\top', W],
  defA: ['A=(X^\\top X+\\rho I)^{-1}X^\\top', C],
  A: ['A', C],
  eps: ['\\epsilon', P],
  unk: ['?', W],
  constant: ['4\\times10^{-3}', Y],
  cond: ['\\kappa', C],
  sgn: ['\\gg1', W],
  l2: ['L_2', Y],
  l1: ['L_1', G],
  dx: ['\\Delta y', G],
  dt: ['\\Delta\\theta', Y],
  mul: ['\\times', W],
  noise: ['\\mathrm{Noise}', L],
  variance: ['\\mathrm{Variance}', C],
  bias: ['\\mathrm{Bias}^2', Y],
  test: ['\\mathrm{Test\\ error}', W],
  np: ['\\Vert\\theta\\Vert_p', Y],
  p2: ['p=2', Y],
  p1: ['p=1', G],
  p0: ['p=0', W],
  pl: ['0<p<1', P],
  support: ['\\{i:\\theta_i\\ne0\\}', G],
  n0: ['\\Vert\\theta\\Vert_0', Y],
  n1: ['\\Vert\\theta\\Vert_1', G],
  n2: ['\\Vert\\theta\\Vert_2', Y],
  one: ['1', W],
  pv: ['\\Vert\\theta\\Vert_p=1', P],
  den: ['\\lambda_i+\\rho', P],
  condnum: ['\\frac{\\lambda_{\\max}}{\\lambda_{\\min}}', C],
  olsv: ['\\operatorname{Var}(\\hat\\theta_i)', Y],
  shrink: ['\\lambda_i>0', C]
}
async function init() {
  for (const [id, parts] of Object.entries(specs))
    await prep(
      token(id),
      parts.map(([k, latex]) => '\\class{' + k + '}{' + latex + '}').join(''),
      Object.fromEntries(parts.map(([k, _, color]) => [k, color]))
    )
  for (const [k, [s, col]] of Object.entries(atoms)) await prep(token(k), s, col)
}
// Compose short pre-typeset fragments. Distinct copies retain independent trajectories.
function get(k, x, y, s) {
  const m = book.get(token(k))
  if (m) return { x, y, w: m.w * s, h: m.h * s, key: k, size: s }
  const q = Object.values(Eq(k, 0, x, y, s, 0, 0, 0.1, 0.1, () => false))
  return { ...span(...q), x, y, key: k, size: s }
}
function ink(o, t, a = 0, d = 1, opacity = 1) {
  if (specs[o.key])
    return Eq(o.key, t, o.x, o.y, o.size, opacity, a, (d * 0.52) / specs[o.key].length, d * 0.55)
  glyph(o.key, o.x, o.y, o.size, t, a, d, opacity)
}
function layout(x, y, s, seq, gap = 0.18) {
  const q = seq.split(' ').map(k => get(k, 0, y, s))
  const width = q.reduce((p, v) => p + v.w + s * gap, 0) - s * gap
  let pos = x - width / 2
  for (let o of q) {
    o.x = pos + o.w / 2
    pos += o.w + s * gap
  }
  return q
}
function row(t, x, y, s, seq, start = 0, dt = 0.46, d = 1.03, a = 1, gap = 0.18) {
  const q = layout(x, y, s, seq, gap)
  q.forEach((o, i) => ink(o, t, start + dt * i, d, a))
  return q
}
function move(a, b, p, h = 0) {
  return get(a.key, mix(a.x, b.x, p), mix(a.y, b.y, p) + 4 * h * p * (1 - p), mix(a.size, b.size, p))
}
function solve(t, x, y, z, a = 0, dt = 0.42, opacity = 1) {
  const v = layout(x, y, z, 'theta eq o mat plus rI inv rhs', 0.117)
  v.forEach((o, i) => ink(o, t, a + i * dt, dt * 2.4 + 0.18, opacity))
  return v
}
function ridge(t) {
  const k = E(t, 2988.34, 2992.16),
    back = E(t, 2995.45, 2999.46),
    returning = E(t, 3013.16, 3017.1)

  const old = layout(960, 419 - 179 * k, 88, 'theta eq o mat inv rhs', 0.12)
  old.forEach((o, i) => ink(o, t, 2984.03 + i * 0.61, 1.32, 1 - E(t, 2995.28, 2997.13)))
  glyph('full', 960, old[0].y + 106, 48, t, 2986.4, 1.39, 1 - E(t, 2995.28, 2997.13))
  const answer = solve(
    t,
    960,
    572 + 123 * back - 46 * returning,
    90,
    2990.34,
    0.31,
    t >= 3038.11 ? 0 : 1 - back + returning
  )
  const rp = get('rp', 960, 728, 61)
  ink(rp, t, 2990.49, 0.71, 1 - E(t, 2995.25, 2996.88))
  under(rp, t, 2990.91, 2992.65)
  under(span(...answer.slice(2)), t, 2991.73, 2992.73)
  if (t > 2996) {
    const form = layout(960, 189, 69, 'arg half sum residual plus coeff norm', 0.18)
    const id = layout(960, 189, 66, 'arg half sum residual plus half Th o rI c theta', 0.14)
    const rewrite = E(t, 3001.84, 3004.76)
    // Make the identity explicit and keep 1/2 on the outside of the quadratic.
    const fade = 1 - E(t, 3029.95, 3032.58)
    form.forEach((o, i) => {
      let p = i < 5 ? move(o, id[i], rewrite) : o
      ink(p, t, 2996.83 + i * 0.35, 1.13, back * fade * (i < 5 ? 1 : 1 - E(rewrite, 0, 0.24)))
    })
    id.forEach((o, i) => {
      if (i >= 5) ink(o, t, 3003.47 + (i - 5) * 0.37, 1.1, fade)
    })
    under(id[8], t, 3005.29, 3008.14, P)
    const q = layout(960, 404, 76, 'mat theta minus rhs plus rI theta eq zero', 0.2)
    const grouped = layout(960, 404, 76, 'o mat plus rI c theta eq rhs', 0.14)
    const together = E(t, 3018.57, 3022.61)
    const opacity = 1 - E(t, 3038.1, 3039.8)
    const seq = [1, 5, -1, 7, 2, 3, 5, -1, -1]
    const delay = [3007.17, 3008.41, 3009.08, 3009.6, 3010.31, 3011.38, 3012.12, 3012.82, 3013.32]
    q.forEach((o, i) => {
      const dst = seq[i]
      if (dst === -1 || i === 1) {
        ink(o, t, delay[i], 1.07, opacity * (1 - E(together, 0, 0.36)))
      } else {
        const f = move(o, grouped[dst], together, i === 3 ? -111 : [4, 5].includes(i) ? 80 : 0)
        ink(f, t, delay[i], 1.16, opacity)
      }
    })
    for (let i of [0, 4, 6])
      ink(grouped[i], t, i === 4 ? 3021.93 : i === 6 ? 3021.91 : 3021.48, 0.78, opacity)
    under(answer[5], t, 3015.52, 3019.67)
    loop(answer[5], t, 3021.12, 3025, 0.53, 5.5, 21, 24)
    under(span(id[5], id[10]), t, 3024, 3029.92, P)
    under(grouped[5], t, 3026.07, 3029.82, Y)
    track(
      [
        [grouped[3].x + 10, 467],
        [grouped[3].x, 542],
        [answer[5].x - 14, 515],
        [answer[5].x, 583]
      ],
      t,
      3028.57,
      3033.25,
      1.26,
      V
    )
  }
}
function eigens(t) {
  const rise = E(t, 3038.11, 3042.45),
    end = E(t, 3096.71, 3100.73)
  const answer = solve(
    t,
    960,
    mix(649, 167, rise),
    mix(90, 75, rise),
    0,
    0.42,
    t < 3039.86 ? 0 : 1 - E(t, 3114.86, 3116.18)
  )
  const M = span(answer[3], answer[5])
  const all = layout(960, 373, 67, 'mat map dots', 0.37)
  const shift = E(t, 3046.78, 3048.74)
  all.forEach((o, i) => ink(o, t, 3040.65 + 0.62 * i, 1.45, (1 - E(shift, 0, 0.48)) * (1 - end)))
  loop(all[2], t, 3045.84, 3047.45, 0.66, 14, 25, 48)
  under(M, t, 3048.1, 3053.33)
  loop(M, t, 3057.16, 3065, 0.7, 4.8, 24, 31, -0.011)
  scope(1 - end, () => {
    const terms = layout(960, 369, 78, 'lam map lam plus rho gt', 0.24)
    terms.forEach((o, i) => ink(o, t, 3047.76 + 0.38 * i, 1.02, E(shift, 0.52, 1) * (1 - E(end, 0.03, 0.43))))
    const sum = span(terms[2], terms[4])
    under(terms[4], t, 3049.01, 3053.33)
    loop(span(sum, terms[5]), t, 3060.81, 3065, 0.66, 10, 23, 41)
    loop(sum, t, 3083.2, 3087.33, 0.66, 10, 21, 43)
    under(terms[2], t, 3087.55, 3095.33)
    under(terms[4], t, 3088.52, 3095.33)
    loop(span(sum, terms[5]), t, 3091.19, 3095.33, 0.66, 10, 23, 41)
    const a = E(t, 3041.2, 3043.83)
    // A nonnegative spectrum, including the zero eigenvalue. The same additive
    // displacement is applied to every value. No tick values are inferred.
    const sx = 316,
      cy = 641 - 52 * E(t, 3071.27, 3074.87)
    arrow(sx - 103, cy, 1714, cy, light, 3, a)
    line(sx, cy - 17, sx, cy + 17, W, 4, a)
    glyph('zero', sx, cy + 61, 54, t, 3042.93, 0.6)
    let q = E(t, 3047.33, 3052.8) * (1 - E(t, 3071.75, 3076.09)) + E(t, 3082.03, 3090.75)
    for (let [j, u] of [0, 99, 310, 709, 1001].entries()) {
      const x = sx + u,
        f = E(t, 3042.2 + j * 0.25, 3043.12 + j * 0.25)
      const v = x + 239 * q
      if (j === 0) {
        line(x, cy - 61, v, cy - 61, P, 4, q)
        for (let h of [x, v]) line(h, cy - 72, h, cy - 49, P, 4, q)
        glyph('rho', (x + v) / 2, cy - 101, 48, t, 3048.91, 0.7, q)
      }
      ring(x, cy, 11, C, 3, q)
      disk(v, cy, 11.3, C, f)
      ring(v, cy, 15, P, 3, q)
    }
    scope(E(t, 3071.92, 3075.68), () => {
      let p = row(t, 960, 775, 59, 'psd right lam ge', 3072.14, 1.53, 1.61, 1, 0.32)
      under(p[2], t, 3079.02, 3082.16, C)
    })
  })
  scope(end, () => {
    label('Moore–Penrose', 960, 389, 61, C, E(end, 0.43, 0.82))
    row(t, 960, 560, 84, 'theta eq pseudo', 3101.13, 0.53, 1.18)
    label('minimum norm', 960, 746, 57, G, E(t, 3109.16, 3111.69))
  })
}
// A quadratic loss slice. In the flat limit an entire line has equal loss.
// Mesh strips are projected back to front. The cross section is the exact
// profile at the other eigen-coordinate equal to zero.
function surface(t, x, y, z, flat, amount, travel, azimuth = 0.23) {
  const proj = (u, v) => {
    const X = 363 * u,
      Y0 = 225 * v
    const h = (104 + 18 * amount) * v * v + (148 * amount + flat) * u * u
    return [
      x + z * (X * cos(azimuth) - Y0 * sin(azimuth)),
      y + z * (0.58 * (X * sin(azimuth) + Y0 * cos(azimuth)) - h)
    ]
  }
  for (let j = 0; j < 22; j++) {
    const a = -1 + j / 11,
      b = a + 1 / 11
    let color = amount > 0.5 ? ['#05688A', '#1770A8', '#218BB8'] : ['#055D81', '#127FA3', '#238AB1']
    c.beginPath()
    for (let i = 0; i <= 28; i++) c.lineTo(...proj(i / 14 - 1, a))
    for (let i = 28; i >= 0; i--) c.lineTo(...proj(i / 14 - 1, b))
    c.closePath()
    c.fillStyle = color[j < 8 ? 0 : j < 14 ? 1 : 2]
    c.fill()
    stroke('#55BBDD', 1.55, 0.96)
    for (let i = -8; i <= 8; i++) line(...proj(i / 8, a), ...proj(i / 8, b), C, 1.6, 0.91)
  }
  // A visible section at the minimum. The hot point is on that section.
  trace(p => proj(p * 2 - 1, 0), 95, 1, Y, 6)
  const p = proj(travel, 0)
  disk(...p, 18, K)
  disk(...p, 12, G)
}
function factors(t, y = 161, z = 73, started = 3116.13) {
  const v = layout(960, y, z, 'var ols to ridge', 0.96)
  const invalid = win(t, 3152.98, 3160.47, 1.36)
  v.forEach((o, i) =>
    ink(o, t, started + [0, 4.36, 5.36, 6.6][i], 1.49, i === 1 || i === 2 ? 1 - invalid : 1)
  )
  const edge = (v[0].x + v[0].w / 2 + v[1].x - v[1].w / 2) / 2
  line(edge, y - 66, edge, y + 66, light, 2.6, E(t, started + 3.8, started + 4.43))
  label('OLS', v[1].x, y - 116, 39, C, E(t, started + 4.33, started + 5.3) * (1 - invalid))
  label('ridge', v[3].x, y - 119, 39, P, E(t, started + 6.44, started + 7.38))
  return v
}
function variance(t, f) {
  under(f[0], t, 3118.28, 3126)
  under(f[1], t, 3121.74, 3126)
  under(f[3], t, 3123.55, 3126)
  scribble(f[1], t, 3134.87, 3139, 0.66, V, 21, 8)
  under(f[3], t, 3173.17, 3177.33)
  scribble(f[1], t, 3188.2, 3191.67, 0.66, V, 21, 8)
  const v = E(t, 3138.71, 3144.99),
    reg = E(t, 3171.61, 3178.15)
  const px = 960 - 412 * v,
    y = 665 + 43 * reg
  const small = 1 - E(t, 3130.12, 3136.32)
  const zero = win(t, 3153.3, 3159.96, 1.83)
  const travel =
    -0.83 +
    1.56 * E(t, 3146.88, 3152.6) -
    1.35 * E(t, 3154.6, 3158.98) +
    1.54 * E(t, 3160.1, 3165.16) -
    0.91 * E(t, 3165.69, 3175.01)
  const flat = (97 * small + 7) * (1 - zero)
  let r = E(t, 3118.69, 3122.42)
  scope(r, () => {
    surface(
      t,
      px,
      y,
      1.055 - 0.066 * v,
      flat,
      reg,
      travel,
      0.17 + 0.165 * E(t, 3125, 3149) - 0.52 * E(t, 3154, 3185)
    )
    glyph('loss', px, 357, 56, t, 3122.86, 1.27, 1 - v)
    glyph('eig', px + 410, 805, 54, t, 3144.42, 0.89, v)
  })
  scope(E(v, 0.4, 0.98), () => {
    const prior = 1 - E(t, 3152.96, 3154.23)
    const x = 1435
    const seq = layout(x, 400, 67, 'lam eq s5', 0.28)
    seq.slice(0, 2).forEach((o, i) => ink(o, t, 3141.35 + i * 0.34, 0.93, prior))
    if (t <= 3143.13) ink(seq[2], t, 3142.03, 0.93, prior)
    else if (t >= 3144.7) glyph('s6', seq[2].x, 400, 67, t, 3143.58, 0.87, prior)
    else {
      // Only the last digit of 10^(-5) is replaced.
      const { drawWrite } = require('../../core/write.cjs')
      const a = book.get(token('s5')),
        b = book.get(token('s6'))
      const draw = (m, shapes, u = 1, opacity = 1) =>
        drawWrite(c, { ...m, shapes }, seq[2].x, 400, 67, u, opacity * prior)
      draw(a, a.shapes.slice(0, -1))
      if (t < 3143.71) draw(a, a.shapes.slice(-1), 1, 1 - E(t, 3143.13, 3143.71))
      else draw(b, [{ ...b.shapes.at(-1), start: 0, span: 1 }], (t - 3143.71) / 0.99)
    }
    row(t, x, 400, 63, 'lam eq zero', 3154.25, 0.33, 0.78, zero)
    glyph('small', x, 400, 66, t, 3159.39, 0.98, win(t, 3159.26, 3171.81, 1.7))
    row(t, x, 400, 65, 'lam plus rho gt', 3171.64, 0.45, 1.04, reg)
    const x0 = 1156,
      z = 720,
      half = 281
    arrow(x0, z, x0 + 2 * half + 33, z, light, 3)
    arrow(x0, z, x0, 503, light, 3)
    const point = u => [x0 + half * (u + 1), z - (flat + 148 * reg) * u * u]
    trace(p => point(2 * p - 1), 88, 1, Y, 5)
    disk(...point(travel), 11, G)
    glyph('delta', 1117, 479, 48, t, 3146.24, 1)
    glyph('t', 1754, 754, 53, t, 3146.92, 0.81)
    glyph('qterm', 1435, 812, 51, t, 3148.99, 1.34, 1 - reg)
  })
}
function spread(t) {
  const bars = E(t, 3207.31, 3212.08),
    side = E(t, 3213.62, 3217.68),
    reduce = E(t, 3229.47, 3236.84)
  const matrix = E(t, 3237.2, 3242.81)
  let r = get('full', 960, 482, 73)
  ink(r, t, 3196.43, 2.67, 1 - bars)
  under(r, t, 3198.6, 3203.74)
  scope(bars * (1 - matrix), () => {
    for (let j = 0; j < 2; j++) {
      let x = j ? 1366 : 548
      const d = j ? 0.82 * side : 0
      // Equal trace, changing condition number. A common ridge shift
      // contracts the directional covariance ellipses.
      const lam = [1 - d, 1 + d]
      const sigma = lam.map(v => Math.sqrt(v) / (v + reduce * 0.66))
      const s = 102
      for (let i = 0; i < 3; i++) {
        const b = s * (1 - 0.27 * i)
        c.beginPath()
        c.ellipse(x, 547, sigma[0] * b, sigma[1] * b, 0, 0, PI * 2)
        stroke(i ? C : j ? Y : G, 4.2)
      }
      for (let k of [-1, 1]) {
        line(x - 257, 547, x + 257, 547, light, 1.7, 0.77)
        line(x, 398, x, 696, light, 1.7, 0.77)
        disk(x + k * sigma[0] * s, 547, 8, Y)
      }
      label(j ? 'II' : 'I', x, 322, 49, W)

      if (j) under({ x, y: 322, h: 42, w: 39 }, t, 3224.33, 3229.91, Y)
      for (let i = 0; i < 2; i++) {
        const base = x - 152,
          y = 754 + 50 * i
        line(base, y, base + lam[i] * 167, y, C, 9)
        line(base + lam[i] * 167, y, base + (lam[i] + 0.66 * reduce) * 167, y, P, 9, reduce)
      }
      glyph('lam', x - 215, 772, 47, t, 3210.15, 0.74)
    }
  })
  scope(matrix, () => {
    row(t, 960, 443, 79, 'cov eq covY', 3237.68, 0.92, 1.69)
    glyph('defA', 960, 685, 63, t, 3240.37, 2.34)
  })
}
function improvement(t) {
  const q = E(t, 3266.21, 3272.12)
  const k = E(t, 3263.94, 3267.64)
  const spread = E(t, 3274.99, 3282.56) * (1 - E(t, 3285.17, 3289.63))
  const b = row(t, 960, 435 - 104 * k, 74 - 17 * k, 'bias plus variance', 3252.1, 0.81, 1.46)
  under(span(...b), t, 3254.63, 3259.33)
  under(b[0], t, 3260.97, 3266.33)
  under(b[2], t, 3262.11, 3266.33)
  under(b[0], t, 3309.72, 3314.71, Y)
  under(b[2], t, 3311.72, 3314.71, C)
  scope(1 - k, () => {
    const p = E(t, 3257.21, 3263.9)
    for (let j = 0; j < 2; j++) {
      let x = 960 + (j ? 1 : -1) * 270
      let y = 757
      let h = j ? 228 - 152 * p : 67 + 37 * p
      box(x - 158, y - h, 316, h, j ? C : Y)
      dashed(x - 160, y - (j ? 228 : 67), x + 160, y - (j ? 228 : 67), W, p)
    }
  })
  scope(k, () => {
    const left = layout(960, 497, 73, 's3 to tenth', 0.57)
    left.forEach((o, i) => ink(o, t, 3266.19 + 0.97 * i, 1.13))
    const a = E(t, 3269.2, 3273.96)
    let y = 657
    // Singular values are not shown on this ruler. These are the original
    // and shifted eigenvalues of X^T X, exactly as in the spoken example.
    for (let j of [-1, 1]) {
      const x = 960 + j * 366

      const active = j === 1 ? a : q

      const amount = j === 1 ? 0.1 : 0.001
      const rval = amount / 0.1
      scope(active * (1 - spread), () => {
        line(x - 174, y, x + 174, y, light, 3)
        disk(x - 166 + 327 * rval, y, 12 + 4 * win(t, 3293.31, 3304.28, 2.85), j === 1 ? P : C)
        glyph(j === 1 ? 'ratio' : 'ols', x, 768, 56, t, 3270.7 + (j > 0 ? 1 : 0), 1.27)
      })
    }
    scope(spread, () => {
      const y = 735
      line(446, y, 1474, y, C, 4)
      for (let i = 0; i < 13; i++) disk(480 + 80 * i, y, 10, Y)
      glyph('theta', 1540, y, 61, t, 3278.18, 1.1)
    })
  })
}
function reverse(t) {
  const ans = solve(t, 960, 585 - 408 * E(t, 3317.48, 3321.62), 74 + 10 * E(t, 3317.48, 3321.62))
  const mat = span(ans[3], ans[5])
  const diag = layout(960, 436, 77, 'lam map lam plus rho map ratio', 0.32)
  diag.forEach((o, i) => ink(o, t, [3327.74, 3328.18, 3328.7, 3329.21, 3329.56, 3338.93, 3339.41][i], 1.13))
  const added = span(diag[2], diag[4])
  under(added, t, 3329.94, 3334.03)
  under(mat, t, 3332.66, 3336.73)
  loop(mat, t, 3337.85, 3344, 0.6, 5.5, 26, 34, -0.011)
  loop(added, t, 3337.33, 3344, 0.67, 12, 20, 39)
  track(
    [
      [ans[5].x, 246],
      [ans[5].x + 14, 303],
      [diag[4].x, 313],
      [diag[4].x, 355]
    ],
    t,
    3338.19,
    3343.93,
    0.67,
    V
  )
  // Circle the inverse exponent, leaving the closing parenthesis outside.
  const power = ans[6]
  loop(
    {
      ...power,
      x: power.x + 0.16 * power.w,
      y: power.y - 0.255 * power.h,
      w: 0.67 * power.w,
      h: 0.48 * power.h
    },
    t,
    3339.84,
    3343.98,
    0.56,
    6.5,
    13,
    21
  )
  scribble(diag[0], t, 3345.16, 3353, 0.66, V, 12, 18)
  under(ans[7], t, 3348.82, 3353)
  scribble(ans[0], t, 3356.58, 3363, 0.66, V, 4.5, 14)
  under(ans[7], t, 3357.69, 3363)
  under(mat, t, 3358.85, 3363)
  loop(ans[7], t, 3364.92, 3369, 0.66, 5.5, 23, 31)
  scribble(diag[0], t, 3366.87, 3371, 0.66, V, 12, 18)
  under(mat, t, 3368.18, 3372.2)
  under(added, t, 3372.21, 3376.33)
  scribble(diag[0], t, 3377.13, 3381.33, 0.66, V, 12, 18)
  loop(ans[7], t, 3389.21, 3394.33, 0.66, 5.5, 23, 31)
  under(mat, t, 3390.16, 3394.33)
  loop(ans[7], t, 3399.17, 3404.33, 0.66, 5.5, 23, 31)
  const num = E(t, 3350.59, 3352.1)
  const brighter = E(t, 3379.16, 3382.23)
  scope(1 - E(t, 3331.91, 3335.27), () => {
    row(t, 960, 700, 62, 'mat plus rI', 3317.42, 1.34, 1.47, 1, 0.26)
  })
  scope(num, () => {
    const old = layout(960, 688, 78, 's10 map h10', 0.89)
    const nxt = layout(960, 641, 68, 's10 plus tenth approx tenth map ten', 0.32)
    const v = move(old[0], nxt[0], brighter)
    ink(v, t, 3351.78, 1.27)
    ink(move(old[1], nxt[5], brighter), t, 3353.21, 0.76, 1 - win(t, 3379.84, 3391.81, 0.76))
    ink(old[2], t, 3354.07, 1.1, 1 - E(brighter, 0, 0.24))
    for (let i of [1, 2, 3, 4, 6])
      ink(nxt[i], t, i === 6 ? 3391.43 : 3380.79 + i * 0.78, 1.13, i === 6 ? 1 : E(brighter, 0.38, 0.79))
    under(old[2], t, 3355.61, 3359.14, Y)
    scope(win(t, 3358.07, 3378.81, 1.48), () => {
      const q = E(t, 3371.69, 3377.94)
      line(524, 817, 548, 817, G, 11)
      arrow(618, 817, 804, 817, W, 4)
      line(881, 817, 1497 - 535 * q, 817, Y, 11)
    })
    const a = E(t, 3389.81, 3391.32)
    scope(a, () => row(t, 960, 807, 64, 'h10 to ten', 3390.91, 0.66, 0.91, 1, 0.42))
  })
}
// The instructor's running joke is separated from the epsilon question.
// The guessed step size is never equated to a ridge coefficient.
function epsilon(t) {
  const query = 1 - E(t, 3424.02, 3427.84)
  const y = 360 - 123 * E(t, 3413.21, 3417.63)
  scope(query, () => {
    row(t, 960, y, 110, 'eps eq s5', 3408.44, 1.78, 1.33)
    row(t, 960, 580, 106, 'rho eq unk', 3416.79, 1.17, 1.22)
  })
  const joke = win(t, 3425.35, 3452.88, 1.4)
  scope(joke, () => {
    label('“Karpathy constant”', 960, 291, 79, C, E(t, 3426.62, 3428.38))
    row(t, 960, 484, 101, 'constant unk', 3430.19, 1.32, 1.31)
    label('Adam', 960, 692, 64, Y, win(t, 3446.81, 3451.48, 0.61))
  })
  const z = E(t, 3461.25, 3463.3)
  scope(E(t, 3449.47, 3452.98), () => {
    if (t < 3462.72) row(t, 960, 155 + 77 * E(t, 3453, 3456), 81, 'cond sgn', 3451.12, 0.63, 1.24, 1, 0.44)
    const r = E(t, 3459.32, 3462.67)
    scope(1 - z, () => {
      glyph('dx', 414, 509, 78, t, 3456.79, 1.13)
      glyph('dt', 1374, 509, 78, t, 3459.07, 1.27)
      line(348, 620, 348 + 129 * r, 620, G, 11)
      arrow(569, 620, 975, 620, W, 4.4, E(t, 3458.8, 3460.21))
      line(1067, 620, 1067 + 653 * r, 620, Y, 11)
    })
  })
}
function precision(t) {
  const switch64 = E(t, 3474.14, 3477.6),
    eight = E(t, 3477.86, 3481.2)

  const p = 1 - E(t, 3466.68, 3471.48)
  if (p && t >= 3463.52) scope(p, () => row(t, 960, 232, 81, 'cond sgn'))
  // Count storage bits. The 3+5 gesture is intentionally unlabelled. No
  // implied exponent or significand convention for a specific FP8 format.
  const z = E(t, 3467.7, 3471.33)
  const base = 511 - 78 * z - 41 * switch64
  const all = win(t, 3462.68, 3511.83, 0.92)
  scope(all, () => {
    for (let [i, count, col] of [
      [0, 64, C],
      [1, 32, Y],
      [2, 8, P]
    ]) {
      const t0 = [3474.04, 3463.31, 3478.12][i]
      const active = [switch64, 1, eight][i]
      const y = base + (i - 1) * 181
      const start = 466
      const size = 19
      label('FP' + count, 312, y, 64, col, active)
      for (let j = 0; j < count; j++) {
        const a = E(t, t0 + j * 0.018, t0 + j * 0.018 + 0.68)
        const group = i === 2 && j >= 3 ? 22 * win(t, 3482.26, 3484.84) : 0
        box(start + j * size + group, y - 34, 14, 68, col, a * active)
      }
      if (i === 2) {
        const many = win(t, 3496.21, 3502.18, 0.8)
        for (let k = 1; k <= 6; k++)
          for (let j = 0; j < 8; j++)
            box(
              start + k * 180 + j * size,
              y - 34,
              14,
              68,
              col,
              many * E(t, 3496.21 + 0.43 * k, 3497.16 + 0.43 * k)
            )
      }
      if (i === 0) {
        const q = win(t, 3502.04, 3510.81, 0.7)
        under({ x: start + 32 * size, y, w: count * size, h: 70 }, t, 3504.51, 3509.96, C, 2.81)
        label('R', 1770, y, 62, W, q)
      }
    }
    scope(win(t, 3485.7, 3496.92, 0.76), () => row(t, 960, 753, 66, 'cond sgn', 3486.11, 0.76, 0.93))
  })
}
function normCurve(x, y, r, p, draw, col, w = 5) {
  const spow = u => Math.sign(u) * Math.pow(abs(u), 2 / p)
  trace(t => [x + r * spow(cos(2 * PI * t)), y - r * spow(sin(2 * PI * t))], 184, draw, col, w)
}
function axes(x, y, r) {
  line(x - r, y, x + r, y, light, 2, 0.88)
  line(x, y - r, x, y + r, light, 2, 0.88)
}
// Both contours keep the same label prefix. Change the index only.
function normIndex(t, x, y, s, base, start, d, p, turn) {
  const a = book.get(token(base + '2')),
    b = book.get(token(base + '1'))
  if (!p) return glyph(base + '2', x, y, s, t, start, d)
  if (p === 1) return glyph(base + '1', x, y, s, t, 0)
  const { drawWrite } = require('../../core/write.cjs')
  const r = E(p, 0.19, 0.79),
    dx = (b.shapes[0].X * b.scale - b.ox - (a.shapes[0].X * a.scale - a.ox)) * s
  drawWrite(c, { ...a, col: p > turn ? G : Y, shapes: a.shapes.slice(0, -1) }, x + dx * r, y, s, 1, 1)
  drawWrite(c, { ...a, shapes: a.shapes.slice(-1) }, x, y, s, 1, 1 - E(p, 0.21, 0.43))
  drawWrite(c, { ...b, shapes: b.shapes.slice(-1) }, x, y, s, E(p, 0.43, 0.77), 1)
}
function lasso(t) {
  const x = 594,
    y = 439
  const q = E(t, 3514.42, 3516.81)
  const x0 = 1076
  label('Lasso path', 1371, 189, 59, W, E(t, 3511.62, 3513.35))
  axes(x, y, 264)
  normCurve(x, y, 213, 2 - q, E(t, 3511.8, 3514.27), q > 0.57 ? G : Y, 6)
  normIndex(t, x, 756, 69, 'l', 3512.95, 0.94, q, 0.57)
  // Soft thresholding profiles in orthogonal coordinates.
  const y0 = 482,
    u = E(t, 3513.72, 3519.5)
  arrow(x0, y0, x0 + 604, y0, light, 3)
  line(x0, y0 - 214, x0, y0 + 214, light, 3)
  for (let [a, col] of [
    [0.94, C],
    [-0.73, Y],
    [0.51, P],
    [-0.34, G]
  ]) {
    trace(s => [x0 + 579 * s, y0 - 211 * Math.sign(a) * max(0, abs(a) - s)], 88, u, col, 5)
    if (abs(a) <= u) disk(x0 + 579 * abs(a), y0, 7, col)
  }
  glyph('rho', 1702, 529, 52, t, 3516.59, 0.69)
  glyph('ti', 1048, 237, 53, t, 3515.8, 0.71)
}
// Only the network already being discussed becomes a character. Its face
// appears for the professor's own "AI overlords" aside.
function network(t, x, y, z, drop, face = 0) {
  const pos = (j, i) => [x + (j - 1) * 281 * z, y + (i - (j === 1 ? 2 : 1)) * 86 * z]
  const active = (j, i) => (j === 1 && [1, 3].includes(i) ? 1 - drop : 1)
  for (let i = 0; i < 3; i++)
    for (let k = 0; k < 5; k++)
      for (let j = 0; j < 2; j++) {
        const w = 3.3 + 1.6 * sin(k * 1.8 + i)
        line(...pos(2 * j, i), ...pos(1, k), C, w * z, active(1, k) * (0.86 - 0.43 * face))
      }
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < (j === 1 ? 5 : 3); i++) {
      let [u, v] = pos(j, i),
        a = active(j, i)
      disk(u, v, 22 * z, K)
      ring(u, v, 18 * z, W, 3.61 * z, a)
      disk(u, v, 10 * z, j === 1 ? Y : G, a)
      if (a < 1)
        for (let b of [-1, 1]) line(u - 14 * z, v + 14 * z * b, u + 14 * z, v - 14 * z * b, V, 5 * z, 1 - a)
    }
  scope(face, () =>
    at(x, y, z, () => {
      box(-158, -99, 316, 197, '#0A5072', 1, 48)
      c.beginPath()
      c.roundRect(-158, -99, 316, 197, 48)
      stroke(C, 5)
      const blink = pulse(t, 3569.15, 0.21) + pulse(t, 3572.18, 0.21)
      for (let j of [-1, 1]) {
        at(j * 64, -13, 1, () => {
          c.scale(1, 1 - 0.93 * blink)
          disk(0, 0, 28, W)
          disk(-3 * j, -3, 18, K)
          disk(-6 * j, -9, 5, W)
        })
        line(29 * j, -41, 101 * j, -72, Y, 8)
      }
      curve(
        [
          [-54, 61],
          [-19, 26],
          [21, 26],
          [54, 58]
        ],
        W,
        6
      )
    })
  )
}
const { cat } = require('../../L05/acts/animals.cjs')
function catPicture(t, x, y, size, angle, zoom = 1) {
  at(x, y, size, () => {
    c.beginPath()
    c.roundRect(-156, -156, 312, 312, 12)
    c.clip()
    box(-156, -156, 312, 312, '#105371')
    at(0, 0, zoom, () => cat(0, 1, 1.23, 0, -0.12), angle)
  })
}
function methods(t) {
  const split = E(t, 3528.52, 3531.53),
    three = E(t, 3532.95, 3536.91)
  // Give each incoming column its own space. On the return trip the
  // cat and bars clear first, before the network grows across the row.
  const others = 1 - E(t, 3546.65, 3548.36),
    unite = E(t, 3548.36, 3551.64)
  const x = mix(960 - 379 * split - 208 * three, 960, unite)
  const q = win(t, 3527.27, 3541.41, 1.46) + win(t, 3546.61, 3562.96, 1.89) + win(t, 3567.8, 3576.15, 0.93)
  const face = win(t, 3565.12, 3577.42, 1.17)
  const z = 1.34 - 0.41 * split - 0.19 * three + 0.63 * unite
  network(t, x, 418, z, q, face)
  label('dropout', x, 718, 58, Y, 1 - E(t, 3548.36, 3550.61))
  scope(E(t, 3529.88, 3531.53) * others, () => {
    const X = 1356 - 396 * three
    catPicture(t, X, 418, 1.1, 0.17 * E(t, 3531.62, 3535.31))
    label('data augmentation', X, 718, 53, W)
  })
  scope(E(t, 3535.02, 3536.91) * others, () => {
    const x = 1540
    const w = 0.73 * E(t, 3535.07, 3537.79)
    const f = win(t, 3539.22, 3542.03, 1.16)
    const value = 1 - w + 0.5 * f
    line(x - 190, 457, x + 190, 457, light, 3)
    for (let j = -5; j <= 5; j++) {
      const u = x + 32 * j,
        d = (171 * sin(j * 1.34) + 58 * cos(j * 0.41)) * value
      line(u, 457, u, 457 - d, P, 12)
    }
    label('LayerNorm', x, 718, 56, W)
  })
  label('Optimal Brain Damage', 960, 769, 57, Y, win(t, 3569.46, 3575.07, 0.71))
}
function augmentation(t) {
  let eq = row(
    t,
    960,
    775 - 381 * E(t, 3578.64, 3581.38) - 203 * E(t, 3586.13, 3589.09),
    70,
    'test eq bias plus variance plus noise',
    3577.36,
    0.83,
    1.29,
    1,
    0.24
  )
  under(span(eq[2], eq[4]), t, 3584.09, 3587.07, Y)
  const turns = E(t, 3590.63, 3593.18),
    again = E(t, 3594, 3596.23),
    zoom = E(t, 3597.06, 3598.73)
  const view = E(t, 3587.64, 3589.33)
  scope(view, () => {
    catPicture(t, 960 - 501 * turns, 501, 1.27, 0)
    catPicture(t, 960, 501, 1.27, 0.24 * turns - 0.466 * again)
    scope(zoom, () => catPicture(t, 1461, 501, 1.27, 0, 1 + 0.34 * zoom))
    for (let [x, a] of [
      [459, turns],
      [960, 1],
      [1461, zoom]
    ])
      label('cat', x, 780, 57, Y, a * E(t, 3592.92, 3594))
  })
}
function units(t) {
  const f = E(t, 3610.17, 3614.81)
  const standard = E(t, 3629.05, 3631.67),
    white = E(t, 3631.2, 3634.45)
  const data = E(t, 3642.03, 3645.51)
  let rho = get(
    'rho',
    960 - 441 * f + 441 * data,
    96 + 310 * E(t, 3609.38, 3611.24) - 128 * data,
    110 - 18 * data
  )
  ink(rho, t, 3607.71, 1.19, 1 - data)
  glyph('unk', rho.x + 102, rho.y, 101, t, 3609.78, 0.67, 1 - data)
  scope(f * (1 - data), () => {
    const x = 1275,
      y = 466
    // An anisotropic ellipsoid, with unequal marginal scales and covariance.
    // Normalize the marginals, then remove the remaining correlation.
    const corr = 0.57 * (1 - white),
      sx = 73 + 147 * standard,
      sy = 286 - 66 * standard
    arrow(x - 337, y, x + 349, y, light, 3)
    arrow(x, y + 343, x, y - 359, light, 3)
    glyph('x', x + 367, y + 36, 52, t, 3611.75, 0.7)
    glyph('y', x - 44, y - 366, 53, t, 3611.26, 0.72)
    for (let i = 0; i < 4; i++) {
      let h = 1 - 0.209 * i
      trace(
        p => [
          x + h * sx * cos(p * 2 * PI),
          y - h * sy * (corr * cos(p * 2 * PI) + Math.sqrt(1 - corr * corr) * sin(p * 2 * PI))
        ],
        144,
        1,
        i === 0 ? G : C,
        i === 0 ? 5.2 : 3.5
      )
    }
    label('standardize', 562, 604, 50, C, standard)
    label('whiten', 562, 685, 50, G, white)
  })
  scope(data, () => {
    const v = E(t, 3645.62, 3649.14)
    const y = 269
    line(335, y, 1585, y, light, 3)
    glyph('rho', 253, y, 72, t, 3643.17, 0.87)
    for (let j = 0; j < 6; j++) {
      let x = 367 + 232 * j
      const g = E(t, 3645.06 + 0.61 * j, 3645.73 + 0.61 * j)
      disk(x, y, 12, P, g)
      dashed(x, y + 29, x, 542, G, E(t, 3647.34 + 0.61 * j, 3648.21 + 0.61 * j))
      for (let k = 0; k < 18; k++) {
        let a = E(t, 3648.04 + 0.2 * j, 3649.38 + 0.2 * j)
        disk(x - 69 + 28 * (k % 6), 586 + 27 * Math.floor(k / 6), 8, G, a)
      }
    }
    label('Dev', 960, 761, 56, W, v)
  })
}
function sparse(t) {
  const varying = E(t, 3666.56, 3670.21),
    one = E(t, 3674.79, 3678.83),
    support = E(t, 3679.74, 3684.78)

  const x = 960 - 382 * varying + 18 * support
  const radius = 273 - 56 * varying + 39 * support
  const y = 424
  const z = E(t, 3658.5, 3659.64)
  scope(z, () => {
    axes(x, y, radius + 58)
    normCurve(x, y, radius, 2 - one, E(t, 3657.2, 3661.13), one > 0.47 ? G : Y, 5)
    normIndex(t, x, 788, 65, 'p', 3663.41, 1, one, 0.47)
    const t1 = win(t, 3677.24, 3684.53, 1.1)
    const a = [x - radius, y],
      b = [x, y - radius]
    const travel = E(t, 3677.53, 3680.67)
    disk(...a, 10, Y, t1)
    disk(...b, 10, Y, t1)
    disk(mix(a[0], b[0], travel), mix(a[1], b[1], travel), 11, W, t1)
  })
  scope(varying * (1 - support), () => {
    const X = 1377
    axes(X, y, 273)
    // A continuous range of subunit p, never presented as norms.
    const power = 0.81 - 0.38 * E(t, 3667.62, 3673.51) + 0.21 * E(t, 3673.51, 3677.79)
    normCurve(X, y, 217, power, 1, P, 5)
    glyph('pl', X, 788, 62, t, 3667.39, 1.42)
    const h = win(t, 3671.43, 3679.36, 1.47)
    dashed(X - 217, y, X, y - 217, W, h)
    disk(X - 108.5, y - 108.5, 9, V, h)
  })
  scope(support, () => {
    let q = E(t, 3684.64, 3690.39)
    glyph('support', 1431, 225, 63, t, 3682.2, 1.43)
    line(1127, 478, 1748, 478, light, 3)
    for (let j = 0; j < 12; j++) {
      let x = 1168 + 49 * j
      const on = [1, 4, 7, 10].includes(j)
      const y = 478 - 174 * sin(2.6 * j) * cos(0.65 * j) * (on ? 1 : 1 - q)
      line(x, 478, x, y, on ? G : light, 6)
      disk(x, y, 8, on ? G : light)
      if (on) ring(x, 478, 16, Y, 3, E(t, 3683.47 + j * 0.21, 3684.71 + j * 0.21))
    }
    glyph('n0', 1430, 721, 71, t, 3680.47, 0.92)
  })
}
function end(t) {
  // Return to the decomposition from the start of the lecture.
  const q = row(t, 960, 431, 86, 'test eq bias plus variance plus noise', 3703.99, 0.67, 1.24, 1, 0.26)
  under(q[2], t, 3708.44, 3713.98, Y)
  under(q[4], t, 3708.94, 3713.98, C)
}
function draw(t) {
  const scene = (start, stop, fn, fade = 0.94) => {
    if (t > start && t < stop) scope(win(t, start, stop, fade), () => fn(t))
  }
  scene(2983.13, 3039.86, ridge, 0.72)
  scene(3039.04, 3116.94, eigens, 0.8)
  if (t >= 3038.11 && t < 3039.86) {
    const u = E(t, 3038.11, 3042.45)
    solve(t, 960, mix(649, 167, u), mix(90, 75, u))
  }
  // The OLS and ridge factors remain fixed while the loss surface
  // gives way to the covariance calculation below them.
  if (t > 3115.54 && t < 3317.55)
    scope(E(t, 3115.54, 3116.83) * (1 - E(t, 3316.39, 3317.55)), () => {
      const v = factors(t)
      if (t < 3196.05) scope(1 - E(t, 3194.76, 3196.05), () => variance(t, v))
    })
  if (t >= 3195.06 && t < 3317.55)
    scope(win(t, 3195.06, 3317.55, 1.16), () => {
      if (t < 3252.38) scope(1 - E(t, 3251.6, 3252.38), () => spread(t))
      if (t > 3252.38) scope(E(t, 3252.38, 3253.45), () => improvement(t))
    })
  scene(3316.26, 3409.64, reverse, 1.58)
  scene(3407.48, 3463.36, epsilon, 0.62)
  scene(3462.72, 3511.82, precision, 0.8)
  if (t >= 3462.72 && t < 3463.52)
    row(t, 960, 232, 81, 'cond sgn', 0, 0.46, 1.03, 1, mix(0.44, 0.18, E(t, 3462.72, 3463.52)))
  scene(3510.88, 3526.17, lasso, 1.05)
  scene(3525.3, 3578.67, methods, 0.99)
  scene(3577.23, 3609.42, augmentation, 1.18)
  scene(3607.58, 3658.89, units, 0.62)
  scene(3656.65, 3705.19, sparse, 1.73)
  scene(3703.87, 3717.3, end, 0.76)
}
module.exports = { init, draw }
