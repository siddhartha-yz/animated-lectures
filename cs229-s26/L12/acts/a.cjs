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
  tile,
  sy,
  sequence,
  follow,
  surface,
  gaussianPair,
  strip,
  box,
  loop
} = require('./chain.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
async function init() {
  await load({
    mtry: [T`\tilde\mu_t(x_t,\ldots)`, C],
    tmax: [T`\max_\theta`, Y, 0.1],
    dxt: [T`x_t\sim q(\cdot\mid x_0)`, W],
    dif: [T`\Delta\mu`, Y]
  })
}
function agenda(t) {
  const start = 1,
    r = E(t, 11.33, 15.32),
    s = E(t, 45.75, 50.03),
    late = E(t, 80.12, 84.26)
  const end = E(t, 131.63, 138.07)
  const left = 960 - (524 + 55 * s) * r
  const imgX = mix(left, 960, end),
    imgY = 391 - 11 * r + 41 * end
  const z = 381 + 190 * (1 - E(t, 7, 11.31)) - 127 * r + 199 * end
  tile(imgX, imgY, z, E(t, 0.03, 8.97), 0, start)
  scope(1 - E(t, 131.63, 134.91), () => {
    note('Diffusion', imgX, imgY + z / 2 + 71, 54, G, t, 7.63, 10.41)
    follow(t, [588, 380], [762, 380 - 85 * E(t, 21.51, 26.11)], 15.37, 17.25, M, 0, 1 - E(t, 22.3, 26.02))
    const X = 1278,
      a = E(t, 21.51, 26.11),
      y = 380 - a * 233
    note('Foundation models', X, y, 69, W, t, 14.37, 17.83)
    const xr = 892,
      yr = 353,
      xm = 1240,
      xb = 1586
    follow(t, [1136, 213], [959, 301], 25.42, 28.35, C, 27)
    note('Before GPT', xr, yr, 47, C, t, 28.15, 32.12)
    under({ x: xr, y: yr, w: 234, h: 45 }, t, 35.14, 42.77, C)
    follow(t, [1240, 213], [1240, 300], 43.56, 45.72, Y)
    note('GPT', xm, yr, 54, Y, t, 46.24, 49.44)
    follow(t, [1364, 213], [1547, 301], 49.41, 51.93, P, -33)
    note('Post-training', xb, yr, 47, P, t, 51.34, 54.65)
    follow(t, [1550, 539], [1582, 413], 58.15, 61.76, G)
    note('RL', 1551, 586, 55, G, t, 61.62, 64.39)
    follow(t, [1483, 584], [1238, 584], 69.43, 72.31, G)
    note('Robotics', 1108, 586, 47, W, t, 72.19, 75.72)
    const o = E(t, 82.19, 87.63)
    line(240, 755, 240 + 1427 * o, 755, M, 3.4, o)
    note('ML systems', 718, 699, 54, B, t, 83.62, 86.92)
    note('GPUs', 1189, 699, 54, B, t, 87.14, 90.13)
    under({ x: 968, y: 765, w: 678, h: 1 }, t, 97.4, 106.21, B)
    note('Simran', 964, 814, 48, W, t, 115.25, 117.05)
  })
}
function review(t) {
  const scale = E(t, 145.29, 149.21),
    v = E(t, 168.81, 174.11),
    late = E(t, 223.61, 228.23)
  const pos = [mix(960, 181, scale), mix(421, 405, scale)]
  if (t < 149.21) {
    tile(...pos, mix(453, 208, scale), 1, 0)
    put('x0', pos[0], pos[1] + 281 - 122 * scale, 64, t, 145.73, 147.48)
    return
  }
  const show = 1 + 5 * E(t, 149.21, 155.96)
  const scale2 = 1 - 0.29 * v,
    yy = 405 - 143 * v
  const xs = strip(t, {
    present: show,
    forward: 5 * E(t, 149.21, 155.96),
    backward: 0,
    sel: -1 + 6 * E(t, 149.21, 155.8),
    s: scale2,
    y: yy,
    A: 1 - late,
    labels: false
  })
  put('qc', (xs[0] + xs[1]) / 2, yy - 246 * scale2, 59 * scale2, t, 159.91, 164.81, 1 - late)
  put('qstep', (xs[4] + xs[5]) / 2, yy - 246 * scale2, 59 * scale2, t, 165.13, 168.52, 1 - late)
  bezier(
    xs[1] - 47 * scale2,
    yy + 227 * scale2,
    xs[0] + 47 * scale2,
    yy + 227 * scale2,
    E(t, 169, 171.52),
    Y,
    72 * scale2,
    1 - late
  )
  eq('xT sim normal', 1528, 708, 60, t, 155.61, 159.27, 1 - E(t, 159.67, 161.18))
  const m = row(sy.p, 960, 698, 76)
  item(m[0], t, 172.15, 181.37, 1 - late)
  render(m.slice(1, 4), t, 184.46, 189.77, 1 - late)
  item(m[7], t, 218.73, 220.17, 1 - late)
  put('mtry', m[4].x + 38, m[4].y, 68, t, 190.23, 193.95, 1 - E(t, 194.18, 196.72))
  item(m[4], t, 197.32, 204.93, 1 - late)
  item(m[5], t, 205.17, 205.83, 1 - late)
  item(m[6], t, 216.35, 219.94, 1 - late)
  under(m[4], t, 220.08, 223.47, Y)
}
function bound(t) {
  const v = E(t, 242.14, 245.34),
    h = E(t, 318.87, 323.57),
    hh = E(t, 318.87, 321.13)
  const r = row('tmax logp', 960 - 115 * v, 424 - 301 * v, 99 - 25 * v)
  item(r[0], t, 225.66, 229.78, 1 - v)
  item(r[1], t, 226.06, 233.45, 1 - hh)
  under(r[1], t, 235.37, 242.81, W)
  put('ge', 960, 224, 62, t, 245.08, 246.22, 1 - hh)
  const a = row(sy.kl, 960, 363 - h * 202, 69 - 8 * h, 1672)
  const cues = [
    247.88,
    [248.51, 253.48],
    253.58,
    254.24,
    255.32,
    [256.12, 265.36],
    265.49,
    [266.17, 273.23],
    273.27
  ]
  const space = win(t, 313.62, 320.5, 1.18) + win(t, 366.17, 375.17, 1.13)
  a.forEach((p, j) => {
    const u = cues[j],
      [lo, hi] = Array.isArray(u) ? u : [u, u + 0.93]
    p.x += (j < 3 ? -14 : 8) * space
    item(p, t, lo, hi, 1 - E(t, 373.16, 375.17))
  })
  const b = sequence(
    sy.end,
    960,
    567,
    71,
    t,
    [277.45, [278.26, 280.41], 280.54, [281.18, 292.76], 292.89, [293.36, 297.14], 297.13],
    1 - h
  )
  const d = sequence(
    sy.start,
    960,
    741,
    69,
    t,
    [300.83, 301.74, 303.29, 304.79, [306.16, 314.11], 314.14],
    1 - h
  )
  frame(bounds(a, 3, 8), t, 314.9, 318.96, P, 13)
  under(a[7], t, 321.11, 324.62, Y)
  under(a[5], t, 326.13, 332.23, C)
  return a
}
function compare(t) {
  const leave = E(t, 373.73, 378.53),
    late = E(t, 412.14, 417.47),
    end = E(t, 433.7, 440.07)
  const p = row(sy.p, 960, 379 - 237 * leave, 68)
  const q = row(sy.q, 960, 629 - 317 * leave, 68)
  const a = t < 375.17 ? bound(t) : row(sy.kl, 960, 161, 61)
  frame(bounds(a, 3, 8), t, 367.39, 374.36, P, 13)
  const shift = E(t, 321.79, 325.66)
  move(a[7], p[0], shift, 78, E(shift, 0.15, 0.55))
  render(p.slice(1), t, 325.33, 327.24)
  const z = E(t, 327.17, 334.13)
  if (t < 330.04) move(a[5], { ...q[0], s: 42, x: 205, y: 229 }, E(t, 327.17, 330.04), 62, z)
  else if (t < 331.89)
    move({ ...q[0], s: 42, x: 205, y: 229 }, { ...q[0], s: 42, x: 205 }, E(t, 330.04, 331.89), 0, z)
  else move({ ...q[0], s: 42, x: 205 }, q[0], E(t, 331.89, 334.13), 0, z)
  render(q.slice(1, 4), t, 334.25, 337.53)
  item(q[4], t, 341.12, 346.34)
  render(q.slice(5), t, 346.13, 350.79)
  for (let a of [p, q]) {
    under(a[6], t, 356.29, 360.63, P)
    under(a[4], t, 360.51, 367.47, a === q ? C : Y)
  }
  const y = 596 - 125 * late + 125 * end
  const v = row(sy.loss, 960, y, 74)
  const d = row('LL', 1659, 239, 61)[0]
  if (t < 374.74) item(d, t, 371.01, 374.47)
  else if (t < 376.58) move(d, { ...d, y: 598 }, E(t, 374.74, 376.58))
  else move({ ...d, y: 598 }, v[0], E(t, 376.58, 379.43), 47)
  const clocks = [
    379.4,
    383.24,
    384.73,
    [385.06, 390.73],
    391.23,
    [392.11, 397.26],
    397.38,
    [399.48, 405.65],
    [405.91, 409.13],
    409.18
  ]
  clocks.forEach((f, i) => {
    const [a, b] = Array.isArray(f) ? f : [f, f + 0.93]
    item(v[i + 1], t, a, b)
  })
  under(v[2], t, 410.11, 414.91, W)
  per(t, 414.28, 436.3, () => {
    put('dxt', 452, 697, 65, t, 414.41, 418.44)
    gaussianPair(
      t,
      1207,
      798,
      0.89,
      417.37,
      421.92,
      1 - 0.24 * E(t, 423.64, 427.22) + 0.29 * E(t, 429.06, 433.85)
    )
    under(bounds(v, 6, 8), t, 427.61, 433.95, Y)
  })
  under(v[0], t, 439.59, 443.72, P)
}
function draw(t) {
  if (t < 138.07) agenda(t)
  if (t >= 138.07 && t < 228.28) review(t)
  if (t >= 224 && t < 319.11) bound(t)
  if (t >= 319.11) compare(t)
}
module.exports = { init, draw }
