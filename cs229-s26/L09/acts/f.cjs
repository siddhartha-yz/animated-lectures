'use strict'
const {
  c,
  W,
  Y,
  C,
  G,
  L,
  B,
  P,
  K,
  T,
  prep,
  book,
  write,
  label,
  scope,
  disk,
  line,
  stroke,
  arrow,
  mix,
  E,
  win,
  pulse,
  curve,
  tip,
  R,
  O,
  M,
  tau,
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
  enclose,
  per,
  note,
  frame,
  en,
  arc,
  cycle,
  model1d,
  bell,
  scatter,
  pts
} = require('./em.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot } = Math
const { labeled } = require('./gmm.cjs')
const { loop, cross } = require('./kmeans.cjs')
const previous = require('./e.cjs')
async function init() {
  await previous.init()
  await load({
    fbp: ['\\phi', B],
    fbm: ['\\mu_j', B],
    fbv: ['\\sigma_j^2', B],
    fR: ['\\mathbb R', W, -0.05],
    fK: ['\\mathbb Z_{>0}', W, 0.03],
    fN: ['\\mathcal N', W],
    fGDA: ['\\mathrm{GDA}', Y],
    fP: ['P', W],
    fif: ['\\mid', W],
    fsep: [';', W, 0.16],
    sim: ['\\sim', W],
    fquote: ['?', P],
    f6: ['60\\%', C],
    f4: ['40\\%', R],
    f9: ['90\\%', C],
    f1: ['10\\%', R],
    f7: ['0.7', C],
    f3: ['0.3', R],
    f1s: ['\\sigma_1^2', C],
    f2s: ['\\sigma_2^2', R],
    fne: ['\\ne', W],
    fvd: ['\\vdots', M],
    fpoint: ['x^{(i)}', W, -0.12],
    fmu: ['\\mu^{(1)}', R],
    fdist: ['\\ell(\\phi,\\mu,\\sigma)', Y],
    fi: ['i=1,\\ldots,n', W],
    fj: ['j=1,\\ldots,k', Y],
    fA: ['A', C],
    fB: ['B', R],
    fprior: ['P(z^{(i)}=j)', G]
  })
}
function flatten(t) {
  const r = E(t, 2175.89, 2181.23),
    q = E(t, 2179.14, 2182.3)
  const carry = E(t, 2174.75, 2176.94)
  if (t < 2175.69) scope(1 - E(t, 2174.59, 2175.69), () => previous.figure(t, true))
  const oy = mix(353, 442, carry) + 179 * r
  for (let j = 0; j < 3; j++) {
    const x = 960 + (j - 1) * (mix(585, 522, carry) - 70 * r),
      col = [C, R, G][j]
    const width = [146, 189, 180][j],
      height = [146, 92, 52][j]
    const w = mix([1.94, 2.73, 3.26][j] * 40, width, carry),
      hh = mix([1.94, 1.37, 0.78][j] * 40, height, carry)
    for (let i = 5; i >= 0; i--) {
      const z = (i + 1) / 6,
        s = mix(z, 0.3 + i * 0.18, carry)
      c.beginPath()
      for (let k = 0; k <= 152; k++) {
        const a = (tau * k) / 152
        const u = w * s * cos(a),
          v = hh * s * sin(a),
          h = j == 2 ? mix(-0.589, -0.58, carry) : 0
        const X = u * cos(h) - v * sin(h),
          V = u * sin(h) + v * cos(h)
        c.lineTo(x + X, oy + V * (1 - r))
      }
      if (carry < 1)
        scope((0.09 + 0.05 * (1 - z)) * (1 - carry), () => {
          c.fillStyle = col
          c.fill()
        })
      stroke(col, mix(0.93 + 1.89 * z, 3.9, carry), (1 - 0.66 * q) * (1 - 0.8 * r))
    }
    cross(t, x, oy, 9, Y, -1, 0, 0, 1 - carry)
    cross(t, x, oy, 11, col, -1, 0, 0, carry * (1 - q))
    bell(x, oy, width * 0.42, (295 * 146) / width, col, E(t, 2177.54 + j * 0.45, 2181.3 + j * 0.4), 5.9)
  }
}
function weights(t, x, y, width, p, a, b, key1, key2, show = false) {
  const u = x - width * 0.5,
    v = u + width * p,
    z = u + width
  const r = E(t, a, (a + b) / 2),
    s = E(t, (a + b) / 2 - 0.29, b)
  line(u, y, mix(u, v - 5, r), y, C, 13, r)
  line(v + 5, y, mix(v + 5, z, s), y, R, 13, s)
  if (show) {
    eq('phi1 eq ' + key1, x - width * 0.266, y - 72, 56, t, a - 0.5, a + 1.28, 1, width * 0.47)
    eq('phi2 eq ' + key2, x + width * 0.266, y - 72, 56, t, a + 0.24, b + 0.41, 1, width * 0.47)
  } else {
    put(key1, (u + v) / 2, y + 56, 53, t, a, a + 1.28)
    put(key2, (v + z) / 2, y + 56, 53, t, a + 0.74, b + 0.44)
  }
}
function sketch(t) {
  let pan = E(t, 2261.86, 2265.46),
    s = 1 + 0.36 * (1 - pan),
    off = 1 - pan
  scope(1 - E(t, 2333.98, 2336.86), () => {
    c.translate(960 * off, (444 - 42 * win(t, 2220.11, 2239.01, 1.73)) * off)
    c.scale(s, s)
    c.translate(-610 * off, -280 * off)
    // A fresh line is drawn on the right before he writes SEE.
    let q =
      t < 2264 ? t : t < 2270.4 ? 2264 + (t - 2264) * 1.53 : t < 2274.4 ? 2273.792 + (t - 2270.4) * 0.152 : t
    model1d(q)
    per(t, 2220.36, 2238.77, () => {
      weights(t, 570, 529, 617, 0.6, 2223.23, 2226.24, 'f6', 'f4')
      arc(t, 394, 510, 368, 437, 2228.54, 1.27, C, 33, 1 - E(t, 2231.96, 2233.05))
      arc(t, 799, 510, 765, 437, 2228.54, 1.27, R, 33, 1 - E(t, 2231.96, 2233.05))
    })
    for (let j = 0; j < 2; j++) {
      const col = j ? R : C,
        x = j ? 761 : 381,
        h = j ? 170 : 271
      const a = j ? 2244.85 : 2240.57
      loop(t, j ? 766 : 323, 410, j ? 191 : 147, 33, a, a + 0.94, col, 1 - E(t, a + 2, a + 3))
      line(x, 410, x, 410 - h * E(t, a + 0.95, a + 2.1), col, 3.6, win(t, a + 0.95, a + 3.5))
      arc(
        t,
        551 + (j ? 19 : -19),
        436,
        j ? 750 : 379,
        436,
        2258.97 + j * 0.77,
        1.63,
        col,
        j ? -76 : 76,
        1 - E(t, 2262.76, 2263.69)
      )
    }
    loop(t, 551, 410, 25, 25, 2249.15, 2249.92, Y, 1 - E(t, 2250.39, 2250.88))
    loop(t, 551, 410, 28, 28, 2255.06, 2255.87, Y, 1 - E(t, 2263.1, 2264.1))
    per(t, 2264.66, 2275.68, () => arc(t, 752, 451, 1440, 451, 2264.76, 1.55, M, -79))
    line(1180, 105, 1180, mix(105, 557, E(t, 2270.3, 2271.52)), M, 3.7, E(t, 2270.3, 2270.9))
    arc(t, 1521, 293, 1521, 370, 2271.4, 1.22, W)
    // Clear both superscripts and the row of observed samples.
    scope(1 - E(t, 2281.3, 2282.4), () =>
      enclose({ x: 665, y: 199, w: 678, h: 324 }, t, 2276.53, 2283, R, 12, 13, 148, 0, 1.74)
    )
    line(551, 513, 551, mix(513, 682, E(t, 2294.73, 2296.1)), C, 3.8, win(t, 2294.73, 2301.36))
    loop(t, 551, 710, 27, 27, 2296.4, 2297.25, C, 1 - E(t, 2299.65, 2300.52))
    const g = put('fGDA', 1512, 696, 89, t, 2301.56, 2303.89)
    mark(g, t, 2303, 2308.23, R, 23)
    arc(t, 1155, 705, 1347, 705, 2301.26, 1.45, Y, -15, 1 - E(t, 2306.1, 2307.4))
    if (t > 2309.36) {
      for (let j = 0; j < 2; j++) {
        const group = labeled.slice(j * 5, j * 5 + 5),
          mean = group.reduce((a, b) => a + b, 0) / 5
        const col = j ? R : C
        loop(t, mean, 710, 171, 40, 2310.17 + 0.67 * j, 2311.52 + 0.77 * j, col, 1 - E(t, 2313.38, 2314.21))
        const fit = E(t, 2319.3, 2329.88)
        const std = Math.sqrt(
          labeled.reduce((s, v, i) => {
            let d = labeled.slice(i < 5 ? 0 : 5, i < 5 ? 5 : 10)
            return s + (v - d.reduce((u, v) => u + v, 0) / 5) ** 2
          }, 0) / 10
        )
        bell(mean, 710, std, mix(52, 151, fit), col, E(t, 2318.53 + j, 2322.24 + j), 5.4)
        line(mean, 710, mean, 710 - 172 * fit, col, 3, fit)
        group.forEach(v => scatter(v, 710, 12, col))
        loop(
          t,
          mean,
          710,
          169,
          31,
          j ? 2323.32 : 2324.53,
          j ? 2324.13 : 2325.32,
          col,
          1 - E(t, 2325.99, 2326.55)
        )
      }
    }
  })
}
// The labels stay unknown. Only the small markers below the axis carry
// the guess. For the probability pass derive every radius from the two
// drawn densities and update each mean by its actual weighted mean.
const xObs = pts.map(u => 960 + 1.4 * (u - 588))
const mu0 = [381, 761].map(u => 960 + 1.4 * (u - 588)),
  sd0 = [67, 107].map(u => 1.4 * u)
function posterior(x, mu, s) {
  let a = mu.map((m, j) => ((j ? 0.4 : 0.6) / s[j]) * exp(-0.5 * ((x - m) / s[j]) ** 2))
  return a.map(v => v / (a[0] + a[1]))
}
const targetMu = mu0.map((m, j) => {
  const w = xObs.map(x => posterior(x, mu0, sd0)[j])
  return w.reduce((s, r, i) => s + r * xObs[i], 0) / w.reduce((s, r) => s + r, 0)
})
function inference(t) {
  const q = E(t, 2334.07, 2337.04),
    rise = E(t, 2363.5, 2365.93),
    toFormal = E(t, 2438.87, 2444.2)
  const y = mix(410, mix(387, 532, rise), q) - E(t, 2421.18, 2424.02) * 168 + 177 * E(t, 2443.16, 2446.19)
  line(mix(120, 281, q), y, mix(1100, 1641, q), y, M, 4)
  const shared = win(t, 2401.3, 2411.1, 2.67),
    gain = E(t, 2386.11, 2388.63)
  const mu = mu0.map((v, j) => mix(v, targetMu[j], gain)),
    s = sd0.map(v => mix(v, 118, shared))
  const fade = 1 - E(t, 2419.5, 2421.12)
  for (let j = 0; j < 2; j++) {
    const col = j ? R : C,
      h = (334 * 93.8) / s[j]
    scope(fade, () => {
      bell(mu[j], y, s[j], h, col, E(t, 2363.93 + j * 0.6, 2366.78 + j * 0.73))
      put(j ? 'm2' : 'm1', mu[j], y - h - 51, 67, t, 2365.1 + j, 2366.71 + j)
      line(mu[j], y, mu[j], y - h, col, 3, win(t, 2372.32, 2380.1))
    })
  }
  xObs.forEach((X, i) => {
    const x = mix(pts[i], X, q),
      r = 1 - E(t, 2443.13, 2447.4)
    scatter(x, y, mix(11.3, 16, q), W)
    const n = E(t, 2336.07 + 0.19 * i, 2336.78 + 0.19 * i) * r
    const guess = win(t, 2346.61 + i * 0.21, 2365.15, 0.82)
    const guess2 = win(t, 2368.43 + i * 0.19, 2419.1, 1.04)
    const p = E(t, 2376.72 + i * 0.47, 2378.89 + i * 0.49)
    const a = 1 - E(max(guess, guess2), 0.08, 0.56)
    put('fquote', x, y + 92, 60, t, 2336.07 + i * 0.19, 2337.36 + i * 0.19, n * a)
    let g = [1, 0, 1, 1, 0, 1, 0, 0, 0, 1][i]
    scatter(x, y + 92, 17 * E(guess, 0.13, 1), g ? R : C)
    const w = posterior(X, mu, s)
    for (let j = 0; j < 2; j++) {
      const v = mix(i <= 4 ? 1 - j : j, w[j], p)
      const show = E(guess2, 0.11, 1)
      const z = show * mix(0, 61 * v, rise)
      if (z < 0.8) continue
      line(x, y + 51 + 81 * j, x, y + 51 + 81 * j + z, j ? R : C, 15, show)
    }
  })
  if (t > 2373 && t < 2381) {
    const x = xObs[4]
    for (let j of [0, 1])
      arc(t, x, y - 54, mu[j], y - 54, 2374.02, 0.98, j ? R : C, j ? 32 : -32, win(t, 2374, 2377.21))
    loop(t, x, y, 33, 33, 2373.96, 2374.6, Y, 1 - E(t, 2379.11, 2380.46))
  }
  per(t, 2394.94, 2400.13, () => put('km', 960, 797, 61, t, 2395.47, 2397.81))
  per(t, 2400.23, 2418.81, () => {
    const a = E(t, 2406.82, 2410.07)
    const m = row('f1s eq f2s', 960, 796, 66)
    for (let i of [0, 2]) item(m[i], t, 2401.03 + i * 0.31, 2402.49 + i * 0.31)
    item(m[1], t, 2401.62, 2403.56, 1 - a)
    put('fne', 960, 796, 59, t, 2406.95, 2409.87, a)
  })
  per(t, 2418.91, 2438.47, () => {
    const a = E(t, 2420.7, 2422.05)
    loop(t, 960, y + 93, 587, 75, 2421.49, 2423.8, R, a, 0)
    label('Cluster labels', 960, y + 221, 54, P, a)
  })
}
function formal(t) {
  const r = E(t, 2467.64, 2470.11)
  const a = row('x1 comma dots comma xn in fR', 645, 210 - 73 * r, 83)
  const b = row('k in fK', 1453, 210 - 73 * r, 80)

  render(a, t, 2444.91, 2448.41)
  render(b, t, 2448.57, 2450.77)
  under(bounds(a, 0, 4), t, 2445.75, 2453.42, R)
  mark(a[6], t, 2447.73, 2453.42, R)
  under(bounds(b), t, 2449.15, 2453.42, R)
  const p = en(
    'fP left zi eq j right',
    960,
    426 - 129 * r,
    92,
    t,
    [2453.39, 2460.15, 2461.2, 2461.52, 2462.01, 2462.34],
    [1.09, 0.83, 1.26, 0.89, 0.84, 0.88]
  )
  mark(p[0], t, 2454.28, 2459.33, R)
  const i = put('fi', 486, 620 - 198 * r, 64, t, 2455.52, 2458.03)
  const j = put('fj', 1435, 620 - 198 * r, 64, t, 2458.06, 2460.51)
  under(i, t, 2456.19, 2461.16, R)
  under(j, t, 2459.05, 2463.97, R)
  note('soft assignment', 960, 781, 60, G, t, 2460.03, 2461.84, 1 - r)
  line(755, 828, mix(755, 1165, E(t, 2460.82, 2462.22)), 828, R, 4, win(t, 2460.78, 2464.49))
  enclose(bounds(p, 2, 4), t, 2465.84, 2469.8, P, 2, 17, 16, 0)
  // Illustrate his k-vector for each point with the existing two peaks.
  if (t >= 2468.4) {
    scope(E(t, 2468.4, 2470.68), () => {
      line(393, 555, 1540, 555, M, 3.6)
      xObs.forEach((x, i) => {
        const v = 960 + (x - 960) * 0.95
        scatter(v, 555, 14, W)
        const w = posterior(x, mu0, sd0)
        for (let j = 0; j < 2; j++) {
          const p = E(t, 2469.28 + 0.37 * i, 2470.57 + 0.41 * i)
          const x2 = v
          if (p * w[j] > 0.003)
            line(x2 - 23, 677 + 81 * j, x2 - 23 + 46 * p * w[j], 677 + 81 * j, j ? R : C, 18, p)
        }
      })
      loop(t, 903, 715, 47, 89, 2471.7, 2473.64, Y, 1 - E(t, 2477.15, 2478.45))
      put('one', 373, 677, 53, t, 2470.15, 2471.23)
      put('two', 373, 758, 53, t, 2470.58, 2471.68)
    })
  }
}
function draw(t) {
  if (t < 2184.36) scope(1 - E(t, 2182.4, 2184.22), () => flatten(t))
  if (t > 2182.53 && t < 2337) sketch(t)
  if (t > 2334.06 && t < 2449.84) scope(1 - E(t, 2445.83, 2449.67), () => inference(t))
  if (t >= 2444.42 && t < 2489) scope(1 - E(t, 2485.4, 2488.31), () => formal(t))
  if (t >= 2486.25 && t < 2503.37) bridge(t)
  if (t > 2500.97 && t < 2706) scope(1 - E(t, 2702.8, 2705.92), () => laws(t))
  if (t > 2658.2 && t < 2708) scope(1 - E(t, 2705.55, 2707.61), () => sample(t))
  if (t >= 2705.6) likelihood(t)
}
module.exports = { init, draw }
function bridge(t) {
  const b = E(t, 2486.25, 2488.17) * (1 - E(t, 2501.22, 2502.46))
  scope(b, () => {
    const x = 960,
      y = 618
    line(331, y, 1589, y, M, 4)
    for (let j of [0, 1]) {
      let X = j ? 1200 : 692,
        k = j ? R : C,
        a = 2486.42 + j * 0.56
      bell(X, y, j ? 121 : 85, j ? 206 : 298, k, E(t, a, a + 2.19))
      put(j ? 'm2' : 'm1', X, y - (j ? 206 : 298) - 68, 73, t, a + 1.68, a + 2.84)
      arc(
        t,
        x + (j ? 138 : -138),
        136,
        X,
        187 + (j ? 90 : 0),
        2491.18 + j * 0.28,
        1.6,
        k,
        j ? -48 : 48,
        1 - E(t, 2495.13, 2496.6)
      )
    }
    put('zi', x, 128, 87, t, 2490.45, 2492.06)
    const s = E(t, 2495.35, 2497.7)
    line(1083, 487, 1083, mix(487, y, s), R, 4.2, win(t, 2495.35, 2498.33))
    scatter(1083, 618, 17 * E(t, 2496.7, 2497.91), W)
    put('xi', 1083, 709, 79, t, 2496.8, 2498.17)
  })
}
// The three blue parameters are indicated together in the original.
// Keep their classes distinct, but turn precisely these glyphs blue on cue.
function laws(t) {
  const rise = E(t, 2649.2, 2654.36)
  const y0 = E(t, 2510.47, 2512.03)
  const y = 347 - 238 * rise
  eq('ejoint eq econd eprior', 960, 385 - 245 * y0, 84, t, 2501.03, 2508.02, 1 - E(t, 2649.45, 2651.07), 1610)
  const q = en(
    'zi sim emlaw left phi right',
    960 - 32 * rise,
    y,
    82 - 14 * rise,
    t,
    [2511.18, 2512.66, 2513.12, 2515.11, 2515.33, 2516],
    [1.09, 1.16, 2.56, 0.82, 1.18, 0.79]
  )
  frame(bounds(q), t, 2512.89, 2518.84, R)
  under(q[2], t, 2517.31, 2520.21, R)
  enclose(bounds(q, 3, 5), t, 2519.18, 2523.71, P, 2, 16, 24, 0)
  const z = en(
    'xi fif zi eq j sim fN left muj comma varj right',
    960,
    565 - 330 * rise,
    79 - 11 * rise,
    t,
    [2533.87, 2534.47, 2534.96, 2536, 2536.54, 2537.13, 2537.32, 2537.93, 2539.16, 2540.17, 2540.61, 2541.95],
    [1.33, 1.07, 1.24, 1, 1, 1, 1.18, 0.93, 1.67, 0.66, 1.83, 0.86]
  )
  under(bounds(z, 0, 4), t, 2535.67, 2542.24, R)
  enclose(bounds(z, 2, 4), t, 2538.48, 2544.39, R, 4, 11, 15, 0)
  under(z[8], t, 2539.82, 2544.8, Y)
  under(z[10], t, 2541.74, 2544.8, L)
  enclose({ ...z[0], x: z[0].x - 4, w: z[0].w + 8 }, t, 2544.41, 2551.38, R, 4, 13, 21, 0)
  const blue = win(t, 2547.16, 2555.42, 1.35)
  if (blue)
    scope(blue, () => {
      for (let [u, k] of [
        [q[4], 'fbp'],
        [z[8], 'fbm'],
        [z[10], 'fbv']
      ])
        put(k, u.x, u.y, u.s)
    })
  enclose(bounds(q, 3, 5), t, 2549.18, 2556.98, R, 2, 16, 24, 0)
  const args = bounds(z, 7, 11)
  // The script N leans into the opening parenthesis. Leave the stroke
  // midway between them, with room to spare after the last parenthesis.
  frame({ ...args, x: args.x + 5.5, w: args.w - 11 }, t, 2546.48, 2556.86, R, 12)
  under(q[0], t, 2559.4, 2566.23, R)
  under(z[2], t, 2561.26, 2566.23, R)
  per(t, 2558.77, 2591.87, () => {
    const pp = eq('zi emarr xi', 960, 764, 78, t, 2559, 2562.12)
    const u = E(t, 2559.41, 2561.87)
    label('Latent', 547, 764, 55, P, u)
    label('Observed', 1373, 764, 55, W, E(t, 2568.53, 2570.41))
    under(pp[0], t, 2570.16, 2577.98, R)
    under(bounds(z, 0, 4), t, 2577.95, 2585.22, R)
    frame(bounds(z, 6, 11), t, 2579.46, 2585.91, R, 14)
    enclose(pp[2], t, 2585.1, 2589.91, W, 3.5, 13, 21, 0)
  })
  enclose(q[4], t, 2602.12, 2607.83, R, 1.85, 13, 21, 0)
  frame(bounds(q), t, 2615.44, 2619.26, R, 17)
  enclose(q[4], t, 2624.22, 2633.03, P, 1.85, 13, 21, 0)
  per(t, 2522.3, 2534.14, () => weights(t, 960, 659, 900, 0.6, 2523.3, 2525.7, 'f6', 'f4', true))
  per(t, 2607.33, 2633.78, () => {
    const a = 1 - E(t, 2628.89, 2631.76)
    scope(a, () => weights(t, 960, 817, 957, 0.9, 2608.93, 2612.04, 'f9', 'f1', true))
  })
  per(t, 2631.35, 2649.98, () => {
    const p = eq('x1 comma dots comma xn', 680, 780, 72, t, 2631.51, 2632.96)
    arc(t, 941, 780, 1113, 780, 2632.17, 1.27, G)
    put('phi', 1211, 780, 88, t, 2632.41, 2633.65)
  })
  under(bounds(q), t, 2671.22, 2686.74, R)
}
function handBell(t, x, y, w, h, col, a, b, j) {
  const r = E(t, a, b),
    s = E(t, 2668.13, 2670.88)
  if (!r) return
  c.beginPath()
  for (let k = 0; k <= 160; k++) {
    const v = 6.04 * ((k * r) / 160 - 0.5)
    const gaussian = exp(-0.5 * v * v)
    const sketched = j
      ? Math.pow(1 - abs(v) / 3.02, 1.65)
      : v < 0
        ? Math.pow(1 + v / 3.02, 1.37)
        : 1 - Math.pow(v / 3.02, 0.33)
    const tiny = sin(3.3 * v) * 0.018 * (1 - s)
    c.lineTo(x + v * w, y - h * (mix(sketched, gaussian, s) + tiny))
  }
  stroke(col, 6.3)
  scope(0.14 * s, () => {
    c.lineTo(x + 3.02 * w, y)
    c.lineTo(x - 3.02 * w, y)
    c.closePath()
    c.fillStyle = col
    c.fill()
  })
}
function sample(t) {
  const y = 698
  line(198, y, mix(198, 1691, E(t, 2658.24, 2659.99)), y, M, 4, E(t, 2658.24, 2658.66))
  const v = E(t, 2698, 2702.81)
  handBell(t, 620, y, 102, 284, C, 2661.83, 2662.9, 0)
  handBell(t, 1190, y, 174, 169, R, 2665.17, 2666.97, 1)
  const q = put('m2', 1254, 456, 70, t, 2667.21, 2668.64)
  line(1190, 501, 1190, 564, R, 4.5, E(t, 2666.61, 2667.03))
  loop(t, q.x - 4, q.y - 4, q.w * 0.5 + 28, 63, 2680.48, 2681.73, R, 1 - E(t, 2686.54, 2687.41))
  // Operand colours follow the first graphic. The teacher writes
  // the red mean with a superscript (1) here, although its initial
  // label was (2). The literal spoken word is simply "mu".
  scope(1 - v, () => {
    const a = eq('phi1 eq f7', 550, 814, 63, t, 2672.83, 2674.26)
    const b = eq('phi2 eq f3', 1328, 814, 63, t, 2673.7, 2675.28)
    const p = put('zi', 945, 814, 66, t, 2675.36, 2676.63)
    mark(p, t, 2676.22, 2687.62, R)
    arc(t, 1046, 814, 1141, 814, 2678.87, 1.3, R, 0, 1 - E(t, 2685.76, 2687.36))
  })
  const x = 1081
  const step = E(t, 2683.71, 2684.82)
  line(x, 563, x, mix(563, 698, step), R, 4.2, win(t, 2683.71, 2689.97))
  scatter(x, y, 16 * step, R)
  put('xi', x + 71, 634, 55, t, 2687.29, 2688.43, 1 - E(t, 2689.36, 2690.26))
  scope(1 - E(t, 2698.62, 2701.08), () => {
    arc(t, 1114, 486, 655, 391, 2694.45, 1.43, R, -95)
    line(1261, 608, 1261, mix(608, 732, E(t, 2696.15, 2696.97)), R, 4.2, E(t, 2696.15, 2696.8))
  })
  for (let [i, n] of pts.entries()) {
    const draw = E(t, 2690.55 + i * 0.27, 2691.17 + i * 0.27)
    if (i !== 6) scatter(960 + (n - 598) * 1.5, y, 14 * draw, W)
  }
}
function likelihood(t) {
  const down = E(t, 2736.62, 2740.19)
  const y = 194 + down * 469
  const turn = 1140 * down * (1 - down)
  const a = eq('phi comma mu comma sg', 960 - turn, y, 97, t, 2705.33, 2709.68)
  const b = eq('x1 comma dots comma xn', 960 + turn, 673 - down * 469, 84, t, 2710.21, 2713.86)

  const back = E(t, 2734.46, 2736.88)
  if (t < 2737)
    scope(1 - back, () => {
      let path = win(t, 2709.78, 2717.61)
      arc(t, 960, 285, 960, 575, 2709.79, 2.3, M, 0, path)
      eq(
        'fP left x1 comma dots comma xn fsep phi comma mu comma sg right',
        960,
        431,
        76,
        t,
        2716.64,
        2720.25,
        1 - E(t, 2726.79, 2727.61),
        1592
      )
      put('fdist', 960, 431, 91, t, 2727.61, 2729.57)
      under(a[2], t, 2721.4, 2723.16, Y)
      under(bounds(b), t, 2724.59, 2727.23, W)
    })
  arc(t, 960, 304, 960, 574, 2739.72, 1.77, G, 0)
}
