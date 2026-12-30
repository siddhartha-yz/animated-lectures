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
  win,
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
  per
} = require('./seq.cjs')
const {
  init,
  AT,
  A,
  I,
  softKeys,
  probKeys,
  layerKeys,
  softmax,
  prob,
  layer,
  compact
} = require('./weights.cjs')
const { fan, scores, dotProduct, queryGroup } = AT
const { PI, sin, cos, min, max, abs, exp } = Math
function dotToProb(t) {
  const r = E(t, 2978.21, 2985.31)
  const e = E(t, 3000.54, 3006.93)
  const a = 1 - e
  if (a > 0) {
    scores(t, 960 - 96 * r, 174 - 61 * r, 69 - 12 * r, 1 - E(t, 2999.24, 3001.61))
    scope(1 - E(t, 2981.72, 2984.68), () => dotProduct(t))
    fan(t, 1335 + 98 * r, 456 + 46 * r, 175 - 31 * r, 268 - 49 * r, 64 - 9 * r, a)
    ray([696, 220], [696, 287], E(t, 2979.47, 2981.53), W, 4.6, 15, 1 - E(t, 3000.07, 3002.53))
  }
  const u = E(t, 3091.44, 3097.41)
  const z = E(t, 3148.67, 3154.84)
  const top = softmax(t, 679 + 281 * e, 360 - 207 * e - 51 * u + 50 * z, 59 + 8 * e + 5 * z)
  const y = 399 - 136 * u + 43 * z
  const q = row(probKeys, 960, y, 67 + 5 * z)
  const ar = E(t, 3001.58, 3002.83) * (1 - E(t, 3004.03, 3006.16))
  if (ar) eq('in rt', 1592, 387, 59, t, 3000.85, 3002.83, ar)
  const old = 1 - E(t, 3054.01, 3057.84)
  if (old) {
    put('eq', q[0].x, y, 68, t, 3006.87, 3007.43, old)
    for (let i = 1; i < q.length; i++) {
      const p = q[i]
      const a = 3007.27 + 0.34 * i
      if ([2, 4, 8].includes(i)) trace([p.x - 33, y + 7], [p.x + 33, y + 7], E(t, a, a + 0.5), P, 4.6, old)
      else item(p, t, a, a + 0.49, old)
    }
  }
  prob(t, 960, y, 67 + 5 * z)
  const m = E(t, 3022.62, 3024.62)
  const s = E(t, 3025.03, 3027.35)
  const v = E(t, 3053.14, 3055.39)
  const cond = E(t, 3065.64, 3068.84)
  const line1 = bounds(top, 2, 4)
  loop(t, q[2].x, y + 6, 43, 42, 3023.31, 3024.78, P, 1 - v)
  under(line1, t, 3025.16, 3054.48, Y)
  if (t > 3024.66 && t < 3054) {
    const p = E(t, 3028.63, 3031.41)
    bezier(line1.x, line1.y + 85, q[2].x, y - 68, p, C, -14, 1 - v)
    under(top[3], t, 3034.18, 3047.87, Y)
  }
  // The bar lengths represent relative mass only; do not label a made-up example.
  const a0 = E(t, 3011.1, 3014.69) * (1 - E(t, 3066.14, 3069.47))
  if (a0) {
    const xs = [2, 4, 6, 8].map(j => q[j].x)
    const weights = [1 + 3.8 * m * (1 - v), 1, 1, 1]
    const sum = weights.reduce((a, b) => a + b)
    for (let [i, x] of xs.entries()) {
      const H = (425 * weights[i]) / sum
      const width = i === 2 ? 49 : 65
      if (i === 2) {
        put('dots', x, 665, 57, t, 3011.66, 3013.52, a0)
        continue
      }
      const p = E(t, 3011.28 + i * 0.46, 3013.31 + i * 0.46)
      box(x - width * 0.5, 810 - H * p, width, H * p, P, a0)
    }
    trace([xs[0] - 127, 815], [xs[3] + 127, 815], E(t, 3010.86, 3012.08), M, 3, a0)
  }
  const c0 = 1 - E(t, 3092.76, 3096.74)
  if (cond && c0) {
    const a = eq('pi high zero', 590, 659, 72, t, 3070.34, 3072.83, c0)
    const b = eq('sumIt pi eq one', 1237, 659, 72, t, 3072.88, 3077.56, c0)
    under(a[0], t, 3078.24, 3086.33, P)
    under(b[1], t, 3081.04, 3087.81, P)
  }
  frame(q[2], t, 3080.37, 3088.56, P, 12)
  return { q, top }
}
function weighted(t) {
  const { q, top } = dotToProb(t)
  const z = E(t, 3148.67, 3154.84)
  const moveup = E(t, 3125.67, 3129.37)
  const y = mix(677, 494, moveup) + 5 * z
  const seq = layer(t, 960, y, 75 + 2 * z, 1, q)
  for (let [idx, [k, w]] of [
    ['qt', 'wQ'],
    ['kt', 'wK'],
    ['vt', 'wV']
  ].entries()) {
    const start = idx === 2 ? 3108.28 : 3150.88 + 0.48 * idx
    const m = E(t, 3114.96, 3116.72)
    const a = idx === 2 ? 1 - m + E(z, 0.51, 1) : E(t, start, start + 2.83)
    const x = idx === 2 ? mix(960, 1530, z) : 390 + 570 * idx
    const r = row(k + ' eq hit product ' + w, x, mix(454, 726, z), 66)
    r[4].x += 14 * win(t, 3185.77 + idx * 0.36, 3192.56, 0.73)
    render(r, t, start, idx === 2 ? 3113.14 : start + 2.69, a * (1 - E(t, 3198.34, 3200.48)))
    if (idx === 2) under(r[0], t, 3113.33, 3115.7, G)
    if (t > 3153.81) {
      under(r[4], t, 3154.03 + idx * 0.69, 3160.53, [C, Y, G][idx])
      frame(r[4], t, 3186.51 + idx * 0.36, 3191.83, [C, Y, G][idx], 13)
    }
  }
  const a = E(t, 3127.65, 3130.54) * (1 - E(t, 3149.07, 3151.67))
  if (a > 0) {
    const keys = [3, 6, 11]
    const high = E(t, 3140.14, 3143.59)
    for (let [i, key] of keys.entries()) {
      const pos = bounds(seq, key - 1, key)
      const w = i === 1 ? 1 + 4 * high : 1
      const L = 176 * ((3 * w) / (3 + 4 * high)) ** 0.67

      const p = E(t, 3129.37 + i * 0.51, 3131.3 + i * 0.65)
      ray([pos.x, y + 74], [pos.x, y + 119], p, P, 3.9, 13, a)
      scope(a, () => A.vrow(pos.x, y + 195, L, p, G, 5))
    }
    frame(seq[5], t, 3140.04, 3148.87, P, 13)
    under(seq[6], t, 3142.4, 3149.26, G)
    under(seq[0], t, 3144.61, 3149.73, B)
  }
}
function tower(t, x, y, p, a = 1) {
  if (p <= 0 || a <= 0) return
  A.block(x, y, 215, 82, p, Y, a)
  put('mlp', x, y, 52, p, 0.22, 0.97, a)
}
const xs = [275, 618, 960, 1302, 1645]
function towerGroup(t) {
  const z = E(t, 3254.33, 3258.03)
  const w = E(t, 3279.24, 3286)
  const e = E(t, 3296.52, 3303.44)
  const u = E(t, 3304.96, 3308.77)
  const hold = 1 - E(t, 3294.77, 3296.57)
  const xs2 = xs.map(x => mix(x, 960 + (x - 960) * 0.665, e))
  const seq = ['hi1', 'hi2', 'hi3', 'dots', 'hiT']
  const y = 757
  for (let [i, x] of xs2.entries()) {
    const j = i === 3
    const p = E(t, 3200.24 + i * 0.24, 3202.08 + i * 0.24)
    const Z = E(t, 3204.27, 3207.03)
    if (j) put('dots', x, y, 65, t, 3201.33, 3203.14)
    else A.vrow(x, y, 157, p, L)
    put(seq[i], x, y + 69, 59, t, 3200.71 + i * 0.23, 3202.61 + i * 0.25, j ? 0 : 1)
    if (!j && hold > 0) {
      const Y0 = 548 - 18 * z
      const Y1 = 295 + 74 * z - 34 * w
      const v = E(t, 3256.29, 3260.01) - E(t, 3277.17, 3281.53)
      // Retract the attention module before reconnecting the independent paths.
      const bridge = E(z, 0.42, 1)
      ray([x, y - 48], [x, mix(Y0 + 78, Y1 + 65, bridge)], Z, L, 4.2, 15, hold)
      ray([x, Y0 - 63], [x, Y1 + 65], Z, B, 4.2, 15, hold * (1 - E(z, 0, 0.42)))
      ray([x, Y1 - 62], [x, 126], Z, L, 4.2, 15, hold)
      if (v) for (let side of [-1, 1]) dash(x + side * 137, 101, x + side * 137, 790, M, 3, 0.69 * v)
      scope(hold, () => A.vrow(x, 79, 144, Z, B))
      const p = E(t, 3262.74, 3266.73) - E(t, 3278.1, 3282.46)
      tower(t, x, Y1, Z, (1 - E(p, 0.04, 0.47)) * hold)
      A.mlpGrid(t, x, Y1, 31, E(p, 0.36, 1), E(p, 0.36, 0.71) * hold)
      if (w > 0) {
        for (let [k, X] of xs.entries())
          if (k !== 3 && i !== k) trace([x, y - 48], [X, Y1 + 65], w, C, 3.2, hold * 0.85)
      }
    }
  }
  if (hold > 0) {
    const a = 1 - E(z, 0, 0.42)
    const v = E(t, 3203.24, 3206.76)
    const m = E(t, 3220.46, 3222.2) - E(t, 3241.32, 3243.36)
    A.block(960, 548, 1618, 107, v, B, a * hold)
    put('att', 960, 548, 59, t, 3204.33, 3207.31, a * (1 - m) * hold)
    if (t > 3220.46 && t < 3243.05) {
      // W^K shares the old caption's centre. Keep their ink disjoint in time.
      for (let [j, lab] of ['wQ', 'wK', 'wV'].entries())
        put(
          lab,
          524 + j * 436,
          548,
          62,
          t,
          3220.46 + j * 1.75,
          3222.29 + j * 1.75,
          1 - E(t, 3239.81 + abs(j - 1) * 1.73, 3241.32 + abs(j - 1) * 1.73)
        )
    }
  }
  if (e > 0) {
    I.square(t, 960, y, 1330 - 202 * e, 68, 3299.64, 3302.13)
    const m = E(t, 3296.35, 3302.85)
    A.block(960, 362, 1210, 388, m, Y, 1 - u)
    put('mlp', 960, 362, 82, t, 3296.52, 3298.84, 1 - E(t, 3304.66, 3306.37))
    ray([960, 669], [960, 575], m, L, 4, 15)
  }
  if (u > 0) largeMLP(t, u)
}
function largeMLP(t, r = 1) {
  const n = [15, 18, 17, 18, 15],
    dy = 91
  const xs = n.map((k, j) =>
    Array.from({ length: k }, (_, i) => [960 + (i - 0.5 * (k - 1)) * 68, 525 - j * dy])
  )
  scope(r, () => {
    for (let j = 1; j < xs.length; j++) {
      const q = E(t, 3305.32 + 0.64 * j, 3306.61 + 0.72 * j)
      if (q <= 0) continue
      for (let [i, p] of xs[j - 1].entries())
        for (let [l, v] of xs[j].entries()) {
          const a = abs(i - l) <= 1 || l % 3 === 0 ? 0.6 : 0.29
          trace(p, v, q, M, 1.3, a)
        }
    }
    for (let [j, pts] of xs.entries())
      for (let [i, p] of pts.entries()) {
        const g = E(t, 3305.58 + 0.69 * j, 3306.94 + 0.69 * j)
        dot(...p, j === 0 ? L : j === 4 ? B : Y, 8 * g)
      }
  })
}
function compare(t) {
  const z = E(t, 3323.23, 3327.63)
  const r = E(t, 3332.25, 3336.37)
  const c = E(t, 3345.07, 3347.97)
  const s = E(t, 3352.61, 3356.47)
  const u = E(t, 3359.35, 3364.18)
  const back = E(t, 3387.84, 3395.71)
  const avg = E(t, 3406.15, 3408.74) - E(t, 3413.33, 3416.54)
  const alpha = 1 - E(t, 3419.1, 3421.29)
  const nx = mix(960, 540, z)
  const y = 414
  const w = mix(814, 662, z)
  const a = 1 - E(back, 0, 0.52)
  if (a > 0) {
    const size = 443
    const x = nx - 198 * c * (1 - s)
    const N = 14
    const h = 341
    const dims = E(t, 3337.34, 3341.49) - E(t, 3342.71, 3343.88)
    const p = mix(0, 1, c) * (1 - s)
    const ext = 71 * dims + 65 * p
    const cell = h / N
    const X = nx - (h + ext) * 0.5
    const Y0 = y - h * 0.5
    I.square(t, nx, y, h + ext + 71, h + 51, 3320.24, 3322.91, a, Y)
    for (let i = 0; i < N + 3; i++)
      for (let j = 0; j < N; j++) {
        const v = i < N ? 1 : E(ext, cell * (i - N), cell * (i - N + 1))
        if (v === 0) continue
        const u = X + cell * (i + 0.5),
          cy = Y0 + cell * (j + 0.5)
        if (t < 3320.24) {
          // Sample each of 14 × 14 visible connections between the two middle rows
          // of largeMLP. An edge from source i to destination j becomes one entry.
          const lag = 0.006 * (i + j)
          const f = 0.82 - (0.64 * j) / (N - 1)
          const x0 = 960 + 68 * mix(i + 2 - 8.5, j + 1 - 8, f)
          const y0 = mix(434, 343, f)
          const m = E(t, 3317.2 + lag, 3318.02 + lag)
          const r = E(t, 3317.44 + lag, 3319.93 + lag)
          scope(m, () => dot(mix(x0, u, r), mix(y0, cy, r), Y, mix(1.72, 6.7, r), a))
        } else dot(u, cy, i >= N ? R : Y, 6.7 * v, a)
      }
    const pp = eq('million times million', nx, 102, 47, t, 3317.04, 3323.07, a * (1 - r))
    put('mlp', nx, 720, 56, t, 3319.71, 3321.32, a)
    const exam = E(t, 3342.42, 3343.99) - E(t, 3351.09, 3353.69)
    if (exam > 0) {
      const p = eq('train T eq trainT', nx, 110, 51, t, 3342.41, 3344.58, a * exam * (1 - E(c, 0, 0.48)))
      eq('test T eq testT', nx, 110, 51, t, 3345.63, 3347.86, a * exam * E(c, 0.52, 1))
    }
  }
  if (z > 0) {
    const x = mix(1376, 960, back)
    const later = E(t, 3352.14, 3357.48)
    const f = E(t, 3368.21, 3374.17)
    const spread = E(t, 3370.04, 3373.41) + back * (1 - f)
    const count = 3
    const width = 732 + 642 * back
    const wide = width * 0.37
    const holds = 1 - E(t, 3351.13, 3353.21)
    scope(z * holds, () => {
      A.vrow(x, 663, 172, 1, L)
      ray([x, 601], [x, 528], 1, L, 4, 14)
      A.mlpGrid(t, x, 417, 62, 1)
      ray([x, 306], [x, 212], 1, B, 4, 14)
      A.vrow(x, 161, 172, 1, B)
      put('mlp', x, 750, 58)
    })
    if (s > 0) {
      for (let i = 0; i < count; i++) {
        const X = x + (i - 1) * wide
        const wr = E(t, 3352.24 + i * 0.53, 3354.24 + i * 0.63)
        A.mlpGrid(t, X, 251, 31 + 15 * back, wr, s)
        scope(s, () => A.vrow(X, 735, 130 + 43 * back, wr, L))
        const conn = E(t, 3355.83, 3358.71)
        ray([X, 672], [X, 555], wr, L, 4, 14, s)
        ray([X, 412], [X, 335], wr, B, 4, 14, s)
        if (t > 3369 && t < 3407.36 && i !== 1)
          bezier(x, 661, X, 558, spread, C, (i - 1) * 45, s * (1 - E(t, 3405.38, 3407.36)))
        if (avg > 0) {
          // The middle weight shares a baseline with the module name.
          const ink = 1 - E(t, 3413.33, i === 1 ? 3414.79 : 3416.54)
          put(
            'oneOverT',
            X,
            489,
            49,
            t,
            [3406.31, 3407.38, 3407.72][i],
            [3407.48, 3408.47, 3408.74][i],
            s * ink
          )
        }
      }
      A.block(x, 484, width, 133, s, B, s)
      const name = 1 - E(t, 3406.15, 3407.34) + E(t, 3414.79, 3416.54)
      put('att', x, 484, 51, t, 3353.96, 3356.78, s * name)
    }
  }
}

function local(t) {
  const z = E(t, 3432.75, 3437.82)
  const r = E(t, 3439.51, 3444.07)
  const x = E(t, 3445.06, 3450.19) + E(t, 3452.31, 3456.91)
  const w = E(t, 3457.21, 3461.8)
  const n = 7
  const y = 692,
    ys = 236,
    dx = 235
  const xi = k => 960 + (k - 3) * dx
  const slide = mix(3, 1 + x, r)
  for (let i = 0; i < n; i++) {
    const X = xi(i)
    const inWin = abs(i - slide) < 1.41
    const p = E(t, 3431.39 + 0.41 * i, 3433.71 + 0.41 * i)
    A.vrow(X, y, 128, p, L)
    A.mlpGrid(t, X, ys, 28, p, z)
    const act = E(t, 3435.88 + i * 0.09, 3438.42 + i * 0.12)
    if (act) ray([X, y - 67], [X, ys + 71], act, B, 3.7, 13, 1 - r)
  }
  const a = 1 - E(t, 3458.11, 3460.48)
  A.block(xi(slide), y, 679, 124, r, Y, a)
  trace([xi(slide), ys + 71], [xi(slide), y - 78], r, Y, 4, a)
  for (let i = 0; i < n; i++) {
    const X = xi(i)
    const w = E(abs(i - slide), 0.87, 1.48)
    trace([xi(slide), ys + 71], [X, y - 78], r, Y, 4, a * (1 - w))
  }
  if (w > 0) {
    for (let i = 0; i < n; i++) trace([xi(3), ys + 71], [xi(i), y - 78], w, C, 3.8)
    A.block(xi(3), ys, 230, 117, w, B)
  }
}
function draw(t) {
  if (t < 3094.02) dotToProb(t)
  if (t >= 3094.02 && t < 3204.06) scope(1 - E(t, 3200.62, 3203.28), () => weighted(t))
  if (t >= 3200.9 && t < 3319.71) scope(1 - E(t, 3317.54, 3319.5), () => towerGroup(t))
  if (t >= 3315.31 && t < 3434.73) scope(1 - E(t, 3429.86, 3434.71), () => compare(t))
  if (t >= 3431.12 && t < 3468.7) scope(1 - E(t, 3466.36, 3468.69), () => local(t))
  if (t > 3466.91) {
    scope(E(t, 3467.41, 3469.86), () => softmax(t, 960, 152, 72))
    scope(E(t, 3468.43, 3470.68), () => prob(t, 960, 306, 72))
    scope(E(t, 3467.39, 3468.94), () => layer(t, 960, 499, 77))
    scope(E(t, 3468.3, 3471.14), () => {
      for (let [i, k] of ['qt eq hit product wQ', 'kt eq hit product wK', 'vt eq hit product wV'].entries())
        eq(k, 390 + 570 * i, 726, 66)
    })
  }
}
module.exports = { init, draw }
