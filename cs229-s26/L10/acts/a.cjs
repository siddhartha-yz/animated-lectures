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
  loop
} = require('./bound.cjs')
const { PI, sin, cos, hypot, min, max, atan2, log } = Math
const extra = {
  prob: ['P', W, -0.07],
  half1: [T`50\%`, C],
  half2: [T`50\%`, R],
  n1: ['1', C],
  n2: ['2', R],
  km: [T`k\text{-means}`, C],
  gx: [T`g(x)`, C],
  lgx: [T`\log x`, C],
  gz: [T`g(z)`, C],
  a: ['a', Y],
  b: ['b', Y],
  l: [T`\lambda`, G],
  la: [T`\lambda a`, G],
  lb: [T`(1-\lambda)b`, G],
  ga: [T`\lambda g(a)`, G],
  gb: [T`(1-\lambda)g(b)`, G],
  eg: [T`\mathbb E[g(z)]`, G],
  geZ: [T`g(\mathbb E[z])`, C],
  el: [T`\mathbb E[\log z]`, G],
  leZ: [T`\log\mathbb E[z]`, C]
}
async function init() {
  await load(extra)
}
// Photon positions, x and y in a 640 x 480 crop beginning at (540,108).
// The dense group in the top right is traced separately, no parameters inferred.
const cloud = [
  [187, 109],
  [185, 141],
  [217, 137],
  [205, 186],
  [229, 179],
  [187, 195],
  [202, 237],
  [229, 224],
  [216, 285],
  [208, 341],
  [232, 359],
  [274, 351],
  [347, 352],
  [400, 349],
  [410, 373],
  [463, 346],
  [352, 380],
  [314, 385]
]
const times = [
  81.9, 82.28, 82.76, 83.16, 83.55, 83.94, 84.32, 84.73, 85.59, 86.06, 86.54, 87.02, 87.48, 87.96, 88.61,
  89.04, 89.5, 89.91
]
const dense = [
  [499, 51],
  [490, 65],
  [516, 60],
  [506, 76],
  [522, 84],
  [481, 73],
  [536, 68],
  [473, 57],
  [502, 92],
  [531, 50]
]
// The same cloud reprojected onto its first principal direction at the opening.
const [mx, my] = [0, 1].map(i => cloud.reduce((s, p) => s + p[i], 0) / cloud.length)
const corr = (i, j) => cloud.reduce((s, p) => s + (p[i] - [mx, my][i]) * (p[j] - [mx, my][j]), 0)
const angle = 0.5 * atan2(2 * corr(0, 1), corr(0, 0) - corr(1, 1))
function opening(t) {
  const shift = E(t, 18.97, 21.48)
  const points = (cx, cy, r, copy) => {
    if (r <= 0) return
    const S = mix(1.81, 1.56, shift) + 0.45 * (1 - E(t, 6.04, 15.83)),
      pt = (x, y) => [cx + (x - mx) * S, cy + (y - my) * S]
    scope(r, () => {
      if (!copy) {
        loop(t, ...pt(206, 218), 45 * S, 139 * S, 31.4, 33.63, C)
        loop(t, ...pt(334, 361), 156 * S, 42 * S, 32.02, 34.56, R)
      }
      const proj = copy ? E(t, 36.25, 40.49) : 0
      const q = u => [cx + u * cos(angle), cy + u * sin(angle)]
      if (proj > 0) line(...q(-342), ...q(mix(-342, 374, proj)), Y, 4.9, proj)
      cloud.forEach(([u, v], i) => {
        const [x, y] = pt(u, v),
          a = (x - cx) * cos(angle) + (y - cy) * sin(angle),
          [U, V] = q(a)
        const p = copy ? E(t, 40.11 + i * 0.19, 42.94 + i * 0.19) : 0
        if (p > 0) {
          line(x, y, mix(x, U, p), mix(y, V, p), M, 2.2, 0.85)
          const s = E(t, 60 + i * 0.12, 63.92 + i * 0.12)
          disk(mix(x, U, s), mix(y, V, s), 8.5, Y, p)
        }
        const s = E(t, 0.06 + i * 0.244, 0.74 + i * 0.244)
        disk(x, y, (9.1 + 5.34 * (1 - E(t, 6.04, 15.83))) * s, W, s)
        if (!copy) disk(x, y, 9.1, i < 9 ? C : i === 9 ? P : R, E(t, 34 + i * 0.085, 35.12 + i * 0.085))
      })
      note(copy ? 'PCA' : 'EM', cx, 752, 77, copy ? Y : G, t, copy ? 35.76 : 30.72, copy ? 37.5 : 32.54)
    })
  }
  const y = mix(420, 395, shift) + 63 * (1 - E(t, 6.04, 15.83))
  points(960 - 434 * shift, y, 1, false)
  points(1394, y, E(t, 25.91, 26.56), true)
  per(t, 19.98, 25.08, () => note('Copy', 526, 748, 62, W, t, 20.14, 21.05))
  per(t, 20.58, 28.83, () => note('Paste', 1394, 748, 62, W, t, 21, 21.9))
  per(t, 54.62, 68.75, () => note('GMM', 698, 246, 56, W, t, 55.17, 57.75))
  per(t, 28.52, 31.44, () => note('Unsupervised learning', 960, 753, 60, W, t, 28.61, 29.96))
}
function photons(t) {
  const center = E(t, 105.5, 109.72),
    ox = 497 - 301 * center,
    oy = 805,
    s = 1.63
  const pt = (x, y) => [ox + (x - 121) * s, oy + (y - 428) * s]
  const right = 1366
  axes(t, ox, oy, 756, 718, 76.77, 79.87)
  note('Given', ox + 117, 85, 47, W, t, 79.76, 81.4, 1 - E(t, 111, 112.15))
  const levels = win(t, 176.5, 193.38, 1.18)
  const hard = win(t, 236.65, 239.72, 0.38) + win(t, 241.96, 249.53, 0.7)
  const show = 1 - E(t, 144.6, 146) + E(t, 149, 153)
  const [bx, by] = pt(208, 341),
    [cx, cy] = pt(206, 216),
    [dx, dy] = pt(336, 360)
  const fitted = E(t, 148.1, 157.3)
  const rr = 1 + 0.15 * win(t, 214.25, 216.76, 0.86)
  const rx = mix(43, 49, fitted) * s * rr,
    ry = mix(137, 149, fitted) * s * rr
  loop(t, cx, cy, rx, ry, 111.42, 115.12, C, show * (1 - hard), -0.064)
  loop(t, dx, dy, 154 * s * rr, 43 * s * rr, 122.7, 125.08, R, 1 - win(t, 143.37, 199, 0.85) - hard, 0.012)
  if (levels)
    for (const h of [0.52, 0.77, 1.26]) {
      loop(t, cx, cy, rx * h, ry * h, 176.6 + h * 1.6, 178.05 + h * 1.6, C, levels, -0.064)
    }
  const eig = win(t, 182.91, 192.44, 0.76)
  if (eig)
    scope(eig, () => {
      c.translate(cx, cy)
      c.rotate(-0.064)
      const v = E(t, 183.38, 185.25),
        u = E(t, 184.42, 186.22)
      line(0, 0, 0, ry * v, L, 4, v)
      arrow(0, 0, 0, -ry * v, L, 5, v, 18)
      line(0, 0, -rx * u, 0, Y, 4, u)
      arrow(0, 0, rx * u, 0, Y, 5, u, 15)
    })
  cloud.forEach(([x, y], i) => {
    const [u, v] = pt(x, y)
    const col = i < 9 ? C : i === 9 ? P : R
    const s = E(t, 143.7 + 0.19 * i, 145.32 + 0.19 * i)
    cross(t, u, v, 13, W, times[i], times[i] + 0.38)
    cross(t, u, v, 13, col, -1, 0, PI / 4, s)
    if (hard && i === 9) cross(t, u, v, 13, R, -1, 0, PI / 4, hard)
  })
  dense.forEach(([x, y], i) => cross(t, ...pt(x, y), 9, W, 90.56 + i * 0.36, 90.95 + i * 0.36))
  const pop = win(t, 118.46, 143.35, 0.84)
  loop(t, bx, by, 27, 27, 118.46, 119.83, Y, pop)
  loop(t, ...pt(463, 346), 28, 28, 128.55, 129.93, Y, win(t, 128.55, 135.3, 0.71))
  scope(pop, () => {
    const [q, r] = pt(463, 346)
    put('n1', cx - 105, cy, 58, t, 121, 122.38)
    put('n2', q + 78, r, 58, t, 122.94, 124.21)
    line(
      bx - 19,
      by + 20,
      bx - 19 - 46 * E(t, 123.95, 124.92),
      by + 20 + 44 * E(t, 123.95, 124.92),
      C,
      4,
      E(t, 123.95, 124.92)
    )
    put('half1', bx - 68, by + 103, 49, t, 124.42, 126.65)
    line(
      bx + 22,
      by - 18,
      bx + 22 + 95 * E(t, 126.38, 127.13),
      by - 18 - 51 * E(t, 126.38, 127.13),
      R,
      4,
      E(t, 126.38, 127.13)
    )
    put('half2', bx + 178, by - 77, 49, t, 126.83, 128.62)
  })
  const mu = E(t, 154.52, 156.21)
  for (const [x, y, a] of [
    [cx, cy, mu],
    [dx, dy, E(t, 199.07, 200.52)]
  ]) {
    const fact = 1 + 0.36 * (win(t, 211.75, 214.15, 0.64) + win(t, 246.1, 248.93, 0.58))
    disk(x, y, 17.5 * fact, K, a)
    disk(x, y, 12.5 * fact, Y, a)
  }
  const r = E(t, 146.74, 150.64)
  const h = mix(404, 216, r)
  // Mu remains the same point of reference while the other parameters leave.
  const soft = 1 - E(hard, 0, 0.45),
    simple = E(hard, 0.49, 1)
  const i = eq('xi to zi', right, h, 84, t, 106.6, 111.19, soft)
  under(i[2], t, 110.84, 116.29, P)
  const pr = eq('prob left zi eq j right', right, h + 145, 71, t, 115.98, 120.93, soft)
  under(bounds(pr), t, 133.51, 139.2, G)

  const pars = row('mean comma var comma phi', right, h + 306, 82)
  // Leave the commas between the ovals, even when all three parameters are up.
  pars.forEach((p, i) => {
    p.x += (i - 2) * 24
  })
  const m = pars.slice(0, 3)
  if (hard) {
    move(m[0], { x: right, y: h + 306, s: 82 }, E(hard, 0.39, 1))
    render(m.slice(1), 1, -1, 0, 1 - E(hard, 0, 0.39))
  } else render(m, t, 149.17, 154.38)
  const p = render(pars.slice(3), t, 193.5, 195.89, soft)
  mark(m[0], t, 154.4, 157.56, Y)
  mark(m[0], t, 211.23, 214.14, Y)
  mark(m[0], t, 249.6, 252.3, Y)
  mark(m[2], t, 183.8, 190.31, L)
  mark(m[2], t, 214.16, 216.77, L)
  mark(m[2], t, 253.43, 256.95, L)
  mark(p[1], t, 197.37, 201.98, P)
  mark(p[1], t, 216.81, 220.99, P)
  mark(p[1], t, 256.96, 259.16, P)
  if (simple)
    scope(simple, () => {
      put('km', right, h, 74)
      eq('xi to j', right, h + 145, 75)
    })
  const A = win(t, 229.8, 235.52, 0.82) + win(t, 247.65, 249.66, 0.45)
  if (A)
    scope(A, () => {
      c.beginPath()
      c.moveTo(right + 235, 510)
      c.bezierCurveTo(1817, 518, 1824, 232, 1613, 226)
      c.setLineDash([900 * max(E(t, 229.79, 231.8), E(t, 247.65, 248.97)), 1040])
      stroke(G, 5)
      c.setLineDash([])
      arrow(1643, 226, 1613, 226, G, 5, E(t, 231.28, 231.99), 18)
    })
  per(t, 222.86, 229.28, () => note('EM', right, 721, 67, G, t, 223.45, 225.97))
  per(t, 234.17, 264.58, () =>
    label(hard > 0.5 ? 'Hard assignment' : 'Soft assignment', right, 714, 59, hard > 0.5 ? C : G)
  )
  per(t, 68.56, 77.91, () => {
    eq('xi to zi', 960, 305, 88, t, 69.12, 71.08)
    eq('mean comma var comma phi', 960, 532, 82, t, 71.25, 74.61)
  })
}
function jensen(t) {
  const x0 = 164,
    oy = 588
  const X = u => x0 + 139 * u,
    H = v => oy - 244 * v,
    pt = u => [X(u), H(log(u))]
  const A = 1.53 + 1.04 * win(t, 317.16, 320.47, 1.55)
  const B = 6.29 - 0.82 * win(t, 317.16, 320.47, 1.55)
  const l = 0.535 + 0.352 * win(t, 341.7, 344.54, 1.39) - 0.36 * win(t, 344.53, 347.44, 1.43)
  const z = A * l + B * (1 - l),
    [x, y] = pt(z),
    p = H(l * log(A) + (1 - l) * log(B))
  const [a, v] = pt(A),
    [b, w] = pt(B)
  const u = E(t, 272.42, 273.88),
    erase = E(t, 273.93, 274.32)
  scope(u * (1 - erase), () => {
    c.beginPath()
    for (let j = 0; j <= 60; j++) {
      const r = (u * j) / 60
      c.lineTo(mix(x0 - 27, 1144, r), oy - 52 * sin(PI * r))
    }
    stroke(M, 4.5)
  })
  const v0 = E(t, 275.12, 276.73)
  line(x0 - 32, oy, mix(x0 - 32, 1166, v0), oy, M, 4.3, v0)
  put('x', 1182, oy + 43, 59, t, 276.2, 277.24)
  const v1 = E(t, 278.32, 279.18)
  line(x0, oy + 76, x0, mix(oy + 76, 74, v1), M, 4.3, v1)
  put('zero', x0 - 39, oy + 47, 52, t, 279.34, 280.22)
  put('one', X(1), oy + 50, 50, t, 284.47, 285.17)
  line(X(1), oy - 10, X(1), oy + 10, W, 4, E(t, 284.11, 284.8))
  const r = E(t, 285.54, 287.18)
  if (r) {
    c.beginPath()
    for (let i = 0; i <= 200; i++) c.lineTo(...pt(mix(0.49, 7.1, (i / 200) * r)))
    stroke(C, 6)
  }
  put('lgx', 990, 89, 64, t, 287.57, 290.66)
  for (const [U, V, a1, b1, k, col] of [
    [x, y, 293.73, 295.06, 'z', P],
    [a, v, 295.96, 297.07, 'a', Y],
    [b, w, 297.74, 298.99, 'b', Y]
  ]) {
    const f = E(t, a1, b1)
    scope(f, () => {
      c.setLineDash([9, 10])
      line(U, V, U, mix(V, oy, f), col, 2.3, 0.74)
      c.setLineDash([])
      put(k, U, oy + 55, 58, t, a1 + 0.42, b1 + 0.58)
      disk(U, V, 15 * f, K)
      disk(U, V, 10 * f, col)
    })
  }
  const m = E(t, 299.23, 300.78),
    cl = E(t, 303.94, 305.56)
  line(a, v, mix(a, b, m), mix(v, w, m), W, 3.2, m)
  line(a, v, mix(a, b, cl), mix(v, w, cl), G, 6.4, cl)
  const g = E(t, 310.92, 313.8)
  line(x, y, x, mix(y, p, g), Y, 6, g)
  disk(a, v, 10, Y, E(t, 295.96, 297.07))
  disk(b, w, 10, Y, E(t, 297.74, 298.99))
  disk(x, y, 10, P, E(t, 293.73, 295.06))
  disk(x, p, 10, G, E(t, 305.48, 306.68))
  const shift = E(t, 268.82, 272.48)
  eq('gx eq lgx', mix(960, 1484, shift), mix(421, 197, shift), mix(91, 66, shift), t, 266.5, 269.49)
  const e = eq('z eq la plus lb', 1484, 352, 58, t, 281.3, 285.55, 1, 640)
  const f = eq('gz ge ga plus gb', 1484, 509, 56, t, 290.92, 296.2, 1, 692)
  under(f[0], t, 292.36, 296.33, C)
  frame(bounds(f, 2, 4), t, 305.66, 311.43, G, 10)
  const r1 = eq('geZ ge eg', 1484, 652, 57, t, 322.88, 328.82, 1, 628)
  const r2 = eq('leZ ge el', 1484, 775, 58, t, 328.86, 332.67, 1, 648)
  under(r1[0], t, 329, 333.13, C)
  under(e[2], t, 335.98, 338.75, Y)
  under(e[4], t, 338.64, 341.51, Y)
  under(bounds(f, 2, 4), t, 341.57, 347.22, G)
  under(r2[2], t, 352.97, 356.43, G)
}
function draw(t) {
  per(t, -1, 69.57, opening)
  per(t, 68.61, 267.41, photons)
  per(t, 266.17, 372.18, jensen)
}
module.exports = { init, draw }
