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
  enclose,
  per,
  note,
  frame,
  data,
  kms,
  plane,
  axes,
  center,
  cross,
  loop,
  tip,
  curve
} = require('./kmeans.cjs')
const { PI, max, min, cos, sin, hypot, sqrt } = Math,
  tau = 2 * PI
const extra = {
  jl: ['J', P],
  ratio: [T`\frac{\text{cost of solution}}{\text{optimal cost}}`, Y],
  sg: [T`\mu`, Y],
  near: [T`d_{\rm nearest}`, C],
  far: [T`d_{\rm farthest}`, R],
  sim: [T`\approx`, W],
  blue: ['1', C],
  red: ['2', R],
  q: ['?', W],
  z: ['0', W],
  rd: [T`\mathbb R^d`, W],
  usd: [T`\searrow`, Y]
}
async function init() {
  await load(extra)
}
const cols = [C, R],
  sq = ([x, y], [u, v]) => (x - u) ** 2 + (y - v) ** 2
const data6 = data.points.map(([u, v]) => [u - 446, (v - 157) * 1.43])
const init6 = data.initial.map(([u, v]) => [u - 446, (v - 157) * 1.43])
// Same 16 projected points as the next board (1491 s), in its 1152-px space.
const corners = [
  [654, 436],
  [683, 435],
  [656, 468],
  [690, 466],
  [656, 514],
  [687, 511],
  [661, 537],
  [688, 534],
  [777, 424],
  [798, 421],
  [777, 456],
  [801, 451],
  [784, 501],
  [802, 503],
  [789, 530],
  [806, 529]
].map(([x, y]) => [x - 730, y - 479])
const zip = ([x, y], [u, v], r) => [mix(x, u, r), mix(y, v, r)]
function history(pts, start) {
  let out = [],
    Z = start
  for (let j = 0; j < 12; j++) {
    const groups = pts.map(p => (sq(p, Z[0]) <= sq(p, Z[1]) ? 0 : 1))
    const score = pts.reduce((r, p, i) => r + sq(p, Z[groups[i]]), 0)
    const updated = [0, 1].map(i => {
      const arr = pts.filter((p, k) => groups[k] === i)
      if (!arr.length) throw Error('empty cluster in sketch')
      return arr.reduce(([x, y], [u, v]) => [x + u / arr.length, y + v / arr.length], [0, 0])
    })
    out.push({ pts, Z, groups, score, updated })
    if (sq(Z[0], updated[0]) + sq(Z[1], updated[1]) < 1e-9) break
    Z = updated
  }
  return out
}
const six = history(data6, init6)
const paths = [8, 4].map(j => history(corners, [corners[0], corners[j]]))
function dataset(x, y, s, run, progress, opt = {}) {
  const { opacity = 1, split = 1, links = 0, grey = 0, arm = 5.3 * s, radius = 4.7 * s } = opt
  const frame = min(Math.floor(progress), run.length - 1),
    { pts, Z, groups, updated } = run[frame]
  const transform = ([u, v]) => [x + s * u, y + s * v]
  const means = Z.map((z, i) => transform(zip(z, updated[i], progress - frame)))
  pts.forEach((p, i) => {
    const [u, v] = transform(p),
      g = groups[i],
      col = cols[g]
    if (links > 0) {
      const [a, b] = means[g]
      line(u, v, a, b, col, 3.4, 0.82 * links)
    }
    if (split < 1) cross(1, u, v, arm, W, -1, 0, PI / 4, 1 - split)
    cross(1, u, v, arm, col, -1, 0, PI / 4, split)
  })
  means.forEach(([u, v], j) => center(1, u, v, cols[j], -1, 0, radius, opacity))
  return { means, transform, groups }
}
function cycle(t, x, y, s, a, b) {
  const d = (b - a) / 2,
    arr = ['ci', 'mj']
  for (let j = 0; j < 2; j++) {
    const k = j === 0 ? 1 : -1
    put(arr[j], x + k * 169 * s, y, 85 * s)
    const r = E(t, a + j * d, a + (j + 1) * d)
    const q = [
      [x + k * 146 * s, y + k * 77 * s],
      [x + k * 66 * s, y + k * 153 * s],
      [x - k * 66 * s, y + k * 153 * s],
      [x - k * 146 * s, y + k * 77 * s]
    ]
    curve(q, j ? C : P, 5, 1, r)
    if (r > 0) tip(q, j ? C : P, 18, 1, r)
  }
}
function intro(t) {
  const start = E(t, 849.1, 854.88)
  const xpos = 490 + 470 * start
  const y = 425 - 74 * E(t, 853.2, 857.51)
  // b uses x−445, data6 uses x−446. Retain its final six points and
  // update the plotting scale before centring the drawing for the question.
  const r = E(t, 848.96, 850.02)
  if (r < 1) {
    const x = mix(477 + 2.89, xpos, r),
      v = mix(430, y, r),
      s = mix(2.89, 3.31, r)
    const [u0, v0] = data.origin
    scope(1 - E(t, 848.96, 849.71), () =>
      axes(
        t,
        x + (u0 - 446) * s,
        v + (v0 - 157) * 1.43 * s,
        (674 * s) / 2.89,
        (647 * s) / 2.89,
        607.6,
        610.27
      )
    )
    dataset(x, v, s, six, 2, {
      links: 0.88 * r * (1 - start),
      arm: mix(19, 5.3 * 3.31, r),
      radius: mix(15, 4.7 * 3.31, r)
    })
  } else dataset(xpos, y, 3.31, six, 2, { links: 0.88 * (1 - start) })
  scope(1 - E(t, 849.31, 851.37), () => {
    const keep = (tokens, y0, size0, limit, y1, size1) => {
      const to = row(tokens, 1370, y1, size1)
      if (r === 1) return render(to)
      row(tokens, 1371, y0, size0, limit).forEach((p, i) => move(p, to[i], r))
    }
    keep(kms.assignment, 256, 64, 807, 267, 62)
    keep(kms.update, 540, 61, 778, 544, 62)
    keep(kms.group, 731, 58, 803, 734, 57)
  })
  note('Does it terminate?', 960, 782, 67, W, t, 854.61, 856, 1 - E(t, 866.28, 868.23))
}
function reasoning(t) {
  const r = E(t, 868.11, 871.39)
  const x = 960 - 442 * r,
    z = 2 * E(t, 867.12, 880.07)
  const link = win(t, 871, 884.18, 1.2)
  dataset(x, 418, 3.54, six, z, { links: link })
  cycle(t, 1380, 405, 1.19, 868.73, 877.95)
  per(t, 885.03, 890.51, () => {
    const v = E(t, 885.06, 886.68) - E(t, 887.11, 888.37) + E(t, 888.67, 890.01)
    line(1116, 708, 1654, 708, M, 3)
    disk(1116, 708, 11, M)
    disk(1654, 708, 11, M)
    put('sg', 1116 + 538 * v, 641, 61)
  })
}
function dilemma(t) {
  const q = E(t, 897, 902.58)
  const z = 2 * E(t, 890.76, 894.73)
  const fade = 1 - E(t, 893.19, 896.08)
  const { transform, means } = dataset(960, 432, 3.56, six, z, { opacity: fade, split: fade })
  const focus = win(t, 897.34, 911.35) + win(t, 924.14, 941.42)
  for (let j = 0; j < 2; j++) {
    const [u, v] = means[j],
      p = transform(six[1].Z[j])
    const oscillate =
      E(t, 899.1, 901.1) -
      E(t, 901.32, 903.45) +
      E(t, 924.21, 926.02) -
      E(t, 929.45, 932.48) +
      E(t, 933.84, 935.35) -
      E(t, 935.73, 937) +
      E(t, 937.06, 938.58) -
      E(t, 939.41, 941.1)
    const [a, b] = zip([u, v], p, oscillate)
    const sign = j ? 1 : -1
    if (focus) {
      center(t, a, b, cols[j], -1, 0, 14, focus)
      put(j ? 'm2' : 'm1', a + sign * 203, b, 65, t, j ? 898.99 : 897.73, 900.2, focus)
    }
  }
  if (t < 898) return
  loop(t, 754, 670, 236, 170, 911.55, 913.03, C, win(t, 911.52, 919.77))
  loop(t, 1232, 229, 232, 184, 912.41, 914.3, R, win(t, 912.41, 919.77))
}
function formula(t) {
  const side = E(t, 949.45, 953.76),
    sh = E(t, 966.51, 971.52)
  const x = 960 - 411 * side,
    k = 3.21
  const a = eq(
    kms.loss,
    960 + 407 * side,
    336 - 141 * side,
    83 - 26 * side,
    t,
    942.05,
    947.4,
    1,
    1603 - 739 * side
  )
  under(a[0], t, 947.73, 951, P)
  note('decreases monotonically', 960 + 407 * side, 565 + 135 * side, 58 - 5 * side, G, t, 948.13, 951.17)
  const r = E(t, 954.1, 959.87) + E(t, 959.95, 964.73)
  if (side)
    scope(E(t, 953.25, 954.36), () => {
      const p = dataset(x, 432, k, six, r, { links: 1 })
      const chartX = 1077,
        chartY = 580,
        width = 562,
        height = 253
      axes(t, chartX, chartY, width + 39, height + 29, 953.26, 954.62)
      put('jl', chartX - 64, chartY - height + 30, 56, t, 953.42, 954.73)
      const m = six[0].score
      const cc = (i, u) => [chartX + i * width * 0.5, chartY - (height * u) / m]
      // Plot only evaluated objectives, with the graph kept at the same scale.
      for (let j = 0; j < 3; j++) {
        const [u, v] = cc(j, six[j].score),
          show = E(r, j - 0.3, j + 0.035)
        disk(u, v, 11, G, show)
        if (j > 0 && r > j - 1) {
          const [u0, v0] = cc(j - 1, six[j - 1].score)
          line(u0, v0, ...zip([u0, v0], [u, v], min(1, r - j + 1)), G, 4.5)
        }
      }
      under({ x: 1367, y: 700, w: 543, h: 53 }, t, 992.87, 998.3, G)
      if (sh) {
        const q = p.transform(data6[2]),
          u = win(t, 971, 989.71)
        for (const [i, m] of p.means.entries())
          line(...q, ...m, cols[i], 3.7, u * E(t, 970.47 + 1.42 * i, 972.33 + 1.42 * i))
        loop(t, ...q, 44, 41, 972.42, 973.83, Y, u)
      }
    })
}
function optimum(t) {
  const slide = E(t, 1000.82, 1004.21)
  const a = eq(kms.loss, 960, 438 - 171 * slide, 79)
  note('Global minimum?', 960, 532, 65, W, t, 1002.82, 1004.67)
  note('NP-hard', 960, 730, 59, Y, t, 1006.09, 1009.42)
  under(a[0], t, 1014.37, 1021.78, P)
  under({ x: 960, y: 532, w: 504, h: 68 }, t, 1021.23, 1028.47, Y)
  under({ x: 960, y: 730, w: 202, h: 62 }, t, 1031.52, 1037.03, Y)
  const side = win(t, 1037.74, 1054.83)
  if (side)
    scope(side, () => {
      note('verify', 430, 729, 55, G, t, 1040.21, 1042.57)
      note('solve', 1490, 729, 55, C, t, 1042.9, 1045.74)
    })
  under({ x: 960, y: 532, w: 504, h: 68 }, t, 1057.37, 1064.35, Y)
}
function minima(t) {
  const shift = E(t, 1067.92, 1075.72)
  const flip = win(t, 1086.41, 1101.84, 1.72)
  for (let j = 0; j < 2; j++) {
    let x = mix(960, j === 0 ? 496 : 1424, shift)
    let r =
      (1 - flip) * E(t, 1068.74 + j * 5, 1074.81 + j * 5) + E(t, 1093.4 + j * 1.91, 1098.9 + j * 1.67) * flip
    const scale = 3.78
    const show = j ? E(t, 1073.43, 1075.78) : 1
    scope(show, () => {
      dataset(x, 446, scale, paths[j], r, {
        links: win(t, 1079.63, 1088.78, 1.12) + win(t, 1096.82, 1106.66, 1.15),
        split: 1 - flip * 0.77
      })
    })
  }
  note('Local minima', 960, 121, 65, W, t, 1065.47, 1068.33, 1 - E(t, 1086.5, 1088.9))
  note('Initialization', 960, 782, 57, Y, t, 1094.23, 1097.21, 1 - E(t, 1100.32, 1104.96))
}
function algorithm(t, again = false) {
  const x = 960,
    a = again ? 1227.01 : 1105.48
  const d = E(t, a, a + 1.43)
  const p = again ? 1228.49 : 1114.35
  note('Initialize', x - 198, 129, 61, W, t, p, p + 1.46)
  const m = eq('m1 comma m2', x + 148, 129, 67, t, p + 0.48, p + 2.81)
  const ass = eq(kms.assignment, x, 342, 65, t, a, a + 2.63)
  const b = eq(kms.update, x, 588, 61, t, a + 1.65, a + 4.71)
  const low = eq(kms.group, x, 756, 51, t, a + 2.72, a + 5.16)
  if (!again) {
    mark({ x: x - 15, y: 128, w: 716, h: 110 }, t, 1116.49, 1124.47, R)
    under(m[0], t, 1119.94, 1123.33, C)
    under(m[2], t, 1121.73, 1125.62, R)
    return
  }
  const q = win(t, 1235.18, 1245.29) + win(t, 1259.41, 1267.37)
  under({ ...bounds(ass), y: 387 }, t, 1236.46, 1245.83, R)
  under({ ...bounds(b), y: 616 }, t, 1238.29, 1245.52, R)
  const arc = [
      [595, 616],
      [287, 616],
      [287, 356],
      [492, 356]
    ],
    r = E(t, 1240.17, 1242.47)
  curve(arc, R, 4.2, q, r)
  if (r > 0) tip(arc, R, 17, q, r)
  note('Repeat', 216, 472, 47, R, t, 1240.27, 1242.01, q)
  enclose(bounds(low), t, 1248.06, 1253.89, R, 22, 19, 31)
  under(ass[0], t, 1262.93, 1267.79, C)
  mark({ x: x - 15, y: 128, w: 716, h: 110 }, t, 1268.63, 1276.91, R)
}
function seeds(t) {
  const shift = E(t, 1137.61, 1141.57),
    u = E(t, 1144.17, 1148.66)
  const x = 960 - 449 * shift
  const p = dataset(x, 407, 3.88, paths[0], u, {
    opacity: E(t, 1131, 1135.97),
    links: win(t, 1143.25, 1157.88, 1.31),
    split: u
  })
  put('kplus', x, 780, 79, t, 1135.72, 1138.48)
  const xx = 1378
  note('Approximation ratio', xx, 344, 60, W, t, 1143.88, 1146.84, 1 - E(t, 1163.57, 1167.71))
  put('J', xx, 526, 73, t, 1153.76, 1157.41, 1 - E(t, 1163.57, 1167.71))
  note('sklearn', xx, 443, 74, G, t, 1165.22, 1167.46, E(t, 1165.43, 1167.97))
  loop(t, xx, 443, 165, 75, 1166.54, 1169.06, R, win(t, 1166.5, 1171.51))
}
function ratio(t) {
  const x = 960
  note('Approximation ratio', x, 250, 68, W, t, 1179.43, 1181.79)
  put('ratio', x, 482, 87, t, 1183.08, 1194.42)
  under({ x, y: 482, w: 711, h: 193 }, t, 1194.63, 1199.02, Y)
  put('kplus', x, 749, 70, t, 1204.83, 1208.41)
}
function scatter(t, x, y, s, r = 1, blue = 1) {
  const alpha = win(t, 1384.58, 1396.56, 1.86)

  for (let i = 0; i < 6; i++) {
    const point = data6[i]
    const u = x + point[0] * s,
      v = y + point[1] * s
    cross(1, u, v, 5.5 * s, W, -1, 0, 0.785, r)
    if (blue || alpha) cross(1, u, v, 5.5 * s, cols[i < 3 ? 0 : 1], -1, 0, 0.785, r * (blue + alpha))
  }
  for (let j = 0; j < 2; j++) {
    const [u, v] = six[2].Z[j]
    loop(t, x + u * s, y + v * s, 48 * s, 45 * s, 1348.44 + 1.3 * j, 1350.13 + 1.3 * j, cols[j], r * blue)
  }
}
function shell(t) {
  const a = E(t, 1284.16, 1294.07),
    side = E(t, 1315.82, 1320.47)
  const x = 960 - 356 * side,
    y = 427,
    R0 = 306
  const polar = (phi, th) => [
    x + R0 * cos(th) * cos(phi),
    y + R0 * (sin(th) * 0.935 + cos(th) * sin(phi) * 0.356)
  ]
  const spin = 0.136 * (t - 1280)
  const tilt = E(t, 1307.11, 1313.54)
  const boundary = E(t, 1323.73, 1327.57)
  function part(draw, dim) {
    for (const j of [0, 1]) {
      c.beginPath()
      let last = false
      for (let i = 0; i < 220; i++) {
        const [u, v, z] = draw(i / 219)
        const vis = z < 0 ? 0 : 1
        if (vis === j) {
          if (last) c.lineTo(u, v)
          else c.moveTo(u, v)
        }
        last = vis === j
      }
      stroke(dim, j ? 2.65 : 1.75, j ? 0.83 : 0.36)
    }
  }
  scope(a, () => {
    for (let j = 0; j < 8; j++) {
      const phi = spin + (j * PI) / 8
      part(f => [...polar(phi, tau * f), sin(phi) * cos(tau * f) * 0.935 - sin(tau * f) * 0.356], C)
    }
    for (let j = -3; j <= 3; j++) {
      const th = (j * PI) / 8
      part(f => [...polar(f * tau, th), sin(f * tau) * cos(th) * 0.935 - sin(th) * 0.356], j === 0 ? W : B)
    }
    c.beginPath()
    c.arc(x, y, R0 - 6, 0, tau)
    stroke(C, 4.2)
    c.beginPath()
    c.arc(x, y, R0 - 15, 0, tau)
    stroke(Y, 18, boundary)
    disk(x, y, 8.5, Y, side)
  })
  put('rd', 960, 451, 99, t, 1280.02, 1284.51, 1 - E(a, 0.04, 0.54))
  if (side)
    scope(side, () => {
      const u = E(t, 1321.93, 1323.42)
      for (let j = 0; j < 2; j++) {
        const f = j ? -0.99 : 0.76,
          len = j ? 273 : 265
        const p = [x + len * cos(f), y + len * sin(f)],
          q = E(t, 1320.21 + j * 0.83, 1321.47 + j * 0.83)
        line(x, y, ...zip([x, y], p, q), cols[j], 6, q)
        disk(...p, 11, cols[j], q)
      }
      eq('near sim far', 1450, 427, 65, t, 1320.18, 1323.27)
    })
}
function reexamine(t) {
  const x = 960 - 389 * E(t, 1350.07, 1355.8) + 389 * E(t, 1371.25, 1377.36)
  const p = win(t, 1342.28, 1379.14, 3.29) + win(t, 1401.91, 1415.06, 2.03)
  scatter(t, x, 422, 3.45, 1, p)
  note('Gene expression', 1414, 371, 57, G, t, 1354.53, 1359.11, win(t, 1354, 1371.79, 1.2))
  note('Homologs', 1414, 495, 54, M, t, 1361.11, 1364.52, win(t, 1361, 1371.54, 1.2))
}
function astronomy(t) {
  // Projection at 1950s, positions in the 960 px thumbnail, no fabricated sources.
  const pts = [
    [325, 239],
    [326, 256],
    [325, 279],
    [340, 292],
    [331, 311],
    [332, 343],
    [346, 331],
    [366, 330],
    [363, 345],
    [392, 346],
    [410, 345],
    [437, 342],
    [466, 199],
    [470, 187],
    [470, 175],
    [479, 172],
    [487, 178],
    [501, 176],
    [480, 190],
    [491, 189],
    [503, 194],
    [485, 197]
  ]
  const x = 889,
    y = 429,
    s = 3.02
  const f = ([u, v]) => [x + (u - 391) * s, y + (v - 269) * s]
  axes(t, ...f([298, 380]), 739, 677, 1416.63, 1419.48)
  for (let i = 0; i < pts.length; i++) {
    const a = 1418.19 + i * 0.33
    cross(t, ...f(pts[i]), 12.74, W, a, a + 0.49)
  }
  loop(t, ...f([488, 185]), 125, 104, 1425.56, 1428.53, R, 1)
}
function draw(t) {
  per(t, 847, 866.88, intro, 0.77)
  per(t, 866.49, 890.98, reasoning, 0.63)
  per(t, 890.63, 942.72, dilemma, 0.73)
  per(t, 942.05, 1001.63, formula, 0.81)
  per(t, 1000.82, 1065.51, optimum, 0.68)
  per(t, 1065, 1105.67, minima, 0.59)
  per(t, 1104.98, 1129.56, algorithm, 0.77)
  per(t, 1129.01, 1180.66, seeds, 0.71)
  per(t, 1179.94, 1227.85, ratio, 0.74)
  per(t, 1227.18, 1280.8, t => algorithm(t, true), 0.76)
  per(t, 1279.99, 1330.17, shell, 0.89)
  per(t, 1329.57, 1416.87, reexamine, 0.84)
  per(t, 1416.33, 1437.01, astronomy, 0.69)
}
module.exports = { init, draw }
