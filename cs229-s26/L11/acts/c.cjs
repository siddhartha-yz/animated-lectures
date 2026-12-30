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
const { U, closed, defn, eterm } = require('./unroll.cjs')
const close = 'alp eq one sub bet',
  from = 'xt eq sbr x0 plus sremain ueps'
const base = [0, 1, 2, 3, 4, 5, 6].map(i => [i, i])
const a = 'xt eq sa xp plus sbe eps',
  b = 'xt eq sal xp plus sbe eps'
const bracket = 'xt eq sal left upre xpp plus ube ue right plus sbe eps'
const combined = 'xt eq sal upre xpp plus sal ube ue plus sbe eps'
const full = 'xt eq uproot x0 plus unoise us ubeS uprS'
async function init() {
  await load({
    ...U,
    cxn: ['\\mathrm{Cov}(x_{t+1})', W],
    cx1: ['\\mathrm{Cov}(x_1)', W],
    cx2: ['\\mathrm{Cov}(x_2)', W],
    uvar1: ['\\beta_1', P, 0.08],
    uvar2: ['\\beta_1^2', P],
    usd: ['\\sqrt{\\beta_1}', P],
    ubeS: ['\\sqrt{\\beta_s}', P],
    uprS: ['\\sqrt{\\prod_{j=s+1}^t\\alpha_j}', G, -0.05],
    limx: ['\\mathrm{Law}(x_t)', W],
    uS: ['\\beta_s', P, 0.08],
    upr0: ['\\prod_{j=s+1}^t\\alpha_j', G],
    upp: ['\\beta_{t-1}', P, 0.08],
    uplain: ['\\alpha_t\\alpha_{t-1}\\cdots\\alpha_1', G, 0.07],
    tail: ['(1-\\bar\\alpha_t)', L],
    sqe: ['(\\sqrt{1-\\bar\\alpha_t})^2', L, -0.06],
    eqQ: ['\\overset{?}{=}', Y, -0.32]
  })
}
// Professor corrects these coefficient groups after a question. Use the
// real 1209–1233 s pen order and leave every other glyph on its baseline.
const old = {
  sal: 'alp',
  sbe: 'bet',
  upre: 'upr',
  ube: 'upp',
  uproot: 'uplain',
  ubeS: 'uS',
  uprS: 'upr0',
  sbr: 'alph'
}
function correct(t, s, x, y, size, rows, fix, A = 1) {
  const a = row(s, x, y, size, 1648)

  scope(A, () =>
    a.forEach((p, j) => {
      const v = fix[j],
        ink = rows[j]
      const q = v ? E(t, v, v + 0.72) : 1
      if (v && q < 1) {
        const source = row(old[p.k], p.x, y, p.s)[0]
        if (ink) item(source, t, ink[0], ink[1], 1 - E(q, 0, 0.17))
        else item(source, 1, -2, -1, 1 - E(q, 0, 0.17))
      }
      if (v && q > 0) item(p, q, 0.17, 1)
      if (!v) {
        if (ink) item(p, t, ink[0], ink[1])
        else item(p)
      }
    })
  )
  return a
}
function earlier(t) {
  const { u, span, hl, add } = view(t)
  const k = E(t, 826.72, 829.82),
    g = E(t, 842.02, 845.93)
  const r = eq('cxn eq dif cx plus bet ci', 960, 350 - 168 * k, 72, t, -2, -1, 1 - E(g, 0, 0.54))
  scope(1 - k, () => {
    line(300, 660, 1620, 660, W, 5)
    put('cx0', 300, 770, 55)
    put('cx1', 604, 770, 54)
    put('cx2', 868, 770, 54)
    put('ci', 1620, 770, 55)
    disk(300, 660, 14, G)
    disk(1620, 660, 14, C)
    disk(604, 660, 10, W)
    disk(868, 660, 10, W)
    disk(1620, 660, 13, Y)
    c.beginPath()
    c.arc(1620, 507, 96, 0, 2 * PI)
    stroke(Y, 5)
    hl({ x: 1620, y: 770, h: 55, w: 57 }, 254.12, 255.91, C)
  })
  hl(r[0], 256.23, 257.64, Y)
  const a = add('cx ilim ci', 960, 417 - 237 * g, 72, 257.64, 259.87, 1 - E(t, 849.22, 851.3))
  const d = add('limx ilim normal', 960, 678 - 271 * g, 69, 258.24, 260.98, 1 - E(t, 854.61, 856.62))
  hl(bounds(a), 260, 261.69, C)
  hl(bounds(d), 261.28, 263.22, G)
}
const A = [
  [864.48, 865.58],
  [865.71, 866.34],
  [866.66, 867.91],
  [867.94, 869.16],
  [869.19, 869.57],
  [870.01, 871.19],
  [871.27, 872.02]
]
const Bt = [
  [873.34, 874.2],
  [874.2, 874.96],
  [875.01, 875.77],
  [875.78, 876.16],
  [876.3, 877.58],
  [877.58, 879.02],
  [879.74, 880.16],
  [881.15, 882.19],
  [882.37, 885.77],
  [885.81, 887.16],
  [887.49, 888.23],
  [888.74, 889.69],
  [889.71, 890.65]
]
const D = [
  [937.47, 938.21],
  [938.88, 939.24],
  [939.52, 940.37],
  [940.38, 941.41],
  [941.48, 943.23],
  [943.35, 944.11],
  [944.84, 945.57],
  [945.69, 946.61],
  [946.62, 947.93],
  [948.29, 948.81],
  [948.91, 950],
  [950.12, 953.22]
]
const F = [
  [900.13, 900.67],
  [900.67, 901.61],
  [902.72, 908.07],
  [908.07, 909.83],
  [909.87, 910.58],
  [911.08, 915.4],
  [915.4, 917.35],
  [917.45, 919.64],
  [922.72, 931.44]
]
const Rt = [
  [1017.09, 1017.46],
  [1017.56, 1018.19],
  [1019.13, 1020.97],
  [1021.18, 1021.72],
  [1022.46, 1023.28],
  [1025.27, 1028.97],
  [1029.4, 1030.94]
]
const ca = { 2: 1209.89, 5: 1210.67 },
  cb = { 2: 1211.35, 4: 1212.37, 7: 1213.23, 11: 1214.34 }
const cd = { 2: 1215.17, 3: 1215.85, 6: 1216.43, 7: 1217.12, 10: 1217.91 }
const cf = { 2: 1218.91, 7: 1220.23, 8: 1221.15 }
function unroll(t) {
  const { u, hl, span } = view(t)
  const q = E(t, 856.97, 859.75),
    open = E(t, 873.42, 874.94),
    wide = E(t, 897.7, 900.2),
    j = E(t, 934.6, 937.47)
  const compact = E(t, 994.55, 997.65),
    lift = E(t, 997.72, 1000.74)
  const top = eq(close, 960 - 519 * q, 644 - 514 * q, 80 - 23 * q, t, 852.76, 856.97, 1 - compact)
  hl(bounds(top, 2), 267, 268.15, G)
  eq('alp approx one', 1427, 130, 62, t, 858.59, 860.83, 1 - E(t, 861.84, 863.78))
  const a = correct(t, b, 960 + 257 * open, 320 - 190 * open, 85 - 19 * open, A, ca, 1 - compact)
  const h = correct(t, bracket, 960, 504 - 152 * wide - 54 * j, 68 - 12 * j, Bt, cb, 1 - compact)
  hl(a[3], 273, 274.45, G)
  hl(bounds(h, 4, 8), 276, 277.77, G)
  if (t >= 890) {
    const v = eq('eq dots', 960, 688 - 193 * wide, 71, t, 892.11, 895.53, 1 - j)
    const x = correct(t, full, 960, 708 - 345 * lift, 63, F, cf)
    const d = correct(t, combined, 960, 488, 61, D, cd, 1 - compact)
    hl(bounds(d, 2, 4), 290, 294.29, G)
    hl(bounds(d, 6), 293.13, 295.42, L)
    hl(bounds(x, 5), 295.31, 302.26, L)
    hl(bounds(x, 2, 3), 303, 307, G)
    hl(d[4], 304, 305.61, G)
  }
}
function reduced(t) {
  const { u, add, hl, box, circle } = view(t)
  const p = E(t, 1080.79, 1083.01),
    q = E(t, 1122.25, 1125.67),
    r = E(t, 1233.66, 1239.09)
  const m = eq(defn, 960 - 401 * r, 129, 63 - 5 * r, t, 1002.99, 1013.26)
  frame(bounds(m), t, 1013.37, 1018.44, G, 18)
  const x = correct(t, full, 960, 363, 63, F, cf, 1 - E(p, 0, 0.52))
  if (t <= 1125.67) {
    const s = correct(t, from, 960, 603 - 264 * E(p, 0.62, 1), 77, Rt, { 2: 1231.21 })
    const v = eq('ueps sim normal', 960, 780, 67, t, 1034.15, 1039.23, 1 - p)
    hl(x[2], 320, 321, G)
    hl(s[2], 320, 321, G)
    hl(bounds(x, 5), 321.06, 324.91, L)
    hl(bounds(s, 5), 321.06, 324.91, L)
    hl(v[2], 325.21, 329.03, C)
    hl(s[5], 330, 333.49, Y)
    if (p > 0)
      scope(1 - q, () => {
        const a = add('cx0 eq ci impl cx eq ci', 960, 554, 66, 333.43, 334.86)
        hl(a[0], 335, 336.14, G)
        hl(a[4], 336, 337.56, C)
        const z = eq('sqe eq tail', 960, 752, 69, t, 1100.59, 1103.36)
        hl(s[5], 338, 341.99, L)
        hl(z[0], 345.28, 347.97, L)
        hl(s[5], 345.04, 348.64, L)
      })
  } else {
    const y = E(t, 1143.31, 1146.11),
      z = E(t, 1199.35, 1202.41)
    const fin = E(t, 1226.37, 1229.21)
    const clear = E(t, 1232.73, 1235.37)
    const s = correct(t, from, 960, 339 + 461 * z - 461 * fin, 77 - 13 * z + 13 * fin, Rt, { 2: 1231.21 })
    if (z < 1)
      scope(1 - E(z, 0, 0.26), () => {
        const k = add(a, 960, 568, 68, 348.5, 350.76)
        const z = correct(t, b, 960, 753, 70, A, ca, y)
        hl(bounds(k, 2), 356, 359.11, C)
        hl(z[2], 357, 360.86, G)
        hl(z[5], 366.09, 368.84, Y)
      })
    if (z > 0)
      scope(E(z, 0.93, 1) * (1 - E(fin, 0, 0.105)), () => {
        correct(t, b, 960, 244, 62, A, ca)
        correct(t, bracket, 960, 343, 51, Bt, cb)
        correct(t, combined, 960, 449, 51, D, cd)
        correct(t, full, 960, 614, 53, F, cf)
      })
    if (t > 1228) {
      hl(s[2], 382.44, 385.03, G)
      hl(m[0], 386, 388, G)
      hl(s[2], 387.09, 389.09, G)
    }
  }
}
function correction(t) {
  const { u, add, hl, circle, box, span, draw, txt } = view(t)
  const m = u(351, 352.07),
    j = u(395, 396.8),
    h = u(404.2, 405.31),
    k = u(413.75, 415.26)
  eq(defn, 559, 129, 58)
  eq(close, 1444, 129, 59, t, 1244.47, 1247.01)
  const r = eq(from, 960, 339, 77)
  hl(r[2], 391, 394, G)
  hl(r[5], 391, 394, L)
  span(396.22, 414, () => {
    txt('Variance', 962, 492, 49, W, 396.57, 397.51)
    txt('Standard deviation', 1417, 492, 49, W, 397.46, 398)
    const p = draw('uvar1', 962, 611, 76, 397, 397.53)
    const r = draw('usd', 1417, 611, 76, 397.43, 398.06)
    draw('uvar2', 962, 767, 76, 400, 401.92, 1 - h)
    draw('uvar1', 1417, 767, 76, 402.04, 402.77, 1 - h)
    const l = draw('usd', 425, 611, 75, 397.3, 398.1)
    const w = draw('uvar1', 425, 767, 75, 402.1, 402.61, 1 - h)
    draw('ufirst', 555, 611, 75, 397.65, 398.53)
    draw('ufirst', 555, 767, 75, 402.37, 402.92, 1 - h)
    hl(r, 403.14, 405.17, P)
    hl(p, 404.23, 406.71, P)
    hl(l, 407.53, 411.82, P)
  })
}
function notation(t) {
  const { u, hl, draw, add, span } = view(t)
  const f = u(417.18, 418.98),
    h = E(t, 1334.15, 1335.82),
    m = u(425.79, 426.08)
  const p = eq(defn, 559 + 401 * E(f, 0.41, 1), 129, 58)
  eq(close, 1444, 129, 59, 1, -2, -1, 1 - E(f, 0, 0.42))
  const a = row(from, 960, 339, 77)
  const z = row(closed, 960, 325, 78)
  transit(a, z, h, base.slice(0, -1))
  hl(a[6], 415.31, 417.11, L)
  hl(z[6], 425, 427.89, L)
  const d = add(eterm + ' eq sremain noise', 960, 594, 71, 423.24, 425.99, 1 - m)
  hl(bounds(d, 0, 2), 425.39, 426.09, L)
  if (t >= at(426)) {
    const s = ['ufirst', 'usecond', 'dots', 'ue', 'eps'].map((k, i) =>
      put(k, 480 + 240 * i, 544, 75, t, 1345.5 + i * 0.42, 1346.47 + i * 0.42)
    )
    const a = ['uh0', 'uh1', 'dots', 'uhp', 'noise'].map((k, i) =>
      put(k, 480 + 240 * i, 762, 75, t, 1349.12 + i * 0.55, 1350.05 + i * 0.55)
    )
    for (const [i, j] of [
      [0, 0],
      [0, 1],
      [1, 1],
      [3, 3],
      [3, 4],
      [4, 4]
    ]) {
      const r = u(428.83 + i * 0.22, 430.26 + i * 0.29)
      bezier(s[i].x, 611, a[j].x, 697, r, i === j ? C : Y, 0)
    }
    hl(bounds(s), 429, 431.96, C)
    hl(bounds(a), 432.36, 433.72, L)
  }
}
function draw(t) {
  if (t < 856.67) earlier(t)
  if (t >= 852 && t < 1000.74) unroll(t)
  if (t >= 1000.74 && t < 1244.47) reduced(t)
  if (t >= 1244.47 && t < at(414)) correction(t)
  if (t >= at(414)) notation(t)
}
module.exports = { init, draw }
