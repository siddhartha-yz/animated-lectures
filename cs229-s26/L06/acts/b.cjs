// Spring '26 lecture 6. Source frames 656,700,722,744,788,799,843,
// 865,953,1008,1085,1096,1118,1162. Absolute class clock.
'use strict'
const {
  c,
  W,
  Y,
  C,
  B,
  P,
  G,
  L,
  K,
  T,
  mix,
  E,
  win,
  pulse,
  arc,
  prep,
  book,
  slot,
  scope,
  stroke,
  disk,
  line,
  grad,
  curve,
  tip,
  brace,
  write,
  label,
  arrow,
  box,
  ring,
  path
} = require('../../core/stage.cjs')
const { linear, quad, high, truth, uShape, fit } = require('./curves.cjs')
const pts = require('./a-points.json')
const { PI, min, max, exp, sin, cos, abs } = Math
const R = '#FF6652',
  M = '#BCCFDC',
  A = '#F8A852'
const key = id => 'b6' + id
const formula = {
  x: ['x', W],
  y: ['y', W],
  a: ['x_1', W],
  b: ['x_2', W],
  sq: [T`\mathrm{Bias}^2`, Y],
  h: [T`h^{S}`, R],
  star: [T`h_\star`, Y],
  eps: [T`\epsilon`, L],
  sigma: [T`\sigma^2`, L],
  less: ['d<d^*', C],
  same: ['d=d^*', C],
  more: ['d>d^*', C],
  S0: ['S^{(1)}', C],
  S1: ['S^{(2)}', C],
  S2: ['S^{(3)}', C],
  eq: ['=', W],
  plus: ['+', W],
  n1: [T`d\ge n-1`, C],
  arr: [T`\to 0`, G],
  approx: [T`\approx 0`, Y],
  zero: [T`=0`, Y],
  none: ['0', G],
  d: ['d', R],
  poly: [T`\theta_0+\theta_1 x+\theta_2 x^2`, Y],
  t3: [T`\theta_3`, R],
  td: [T`\theta_d`, R],
  xd: ['x^d', W],
  x3: ['x^3', W],
  dots: [T`+\cdots+`, W]
}
const put = (id, x, y, s, t = 0, a = -2, d = 1, alpha = 1) => write(key(id), x, y, s, t, a, a + d, alpha)
const under = (t, x, y, w, a, b, col = R) =>
  curve(
    [
      [x - w / 2, y],
      [x - w * 0.21, y + 4],
      [x + w * 0.24, y - 5],
      [x + w / 2, y + 2]
    ],
    col,
    4.5,
    1 - E(t, b - 0.53, b),
    E(t, a, a + 0.74)
  )
function ellipse(t, x, y, w, h, a, b, col = R, d = 0.68, ang = -0.057) {
  const p = E(t, a, a + d)
  if (!p || t >= b) return
  c.beginPath()
  c.ellipse(x, y, w, h, ang, -1.51, -1.51 + 6.56 * p)
  stroke(col, 4.5, 1 - E(t, b - 0.53, b))
}
function callout(q, t, u, v, col = R, d = 1.05) {
  const p = E(t, u, u + d),
    a = 1 - E(t, v - 0.59, v)
  curve(q, col, 4.7, a, p)
  if (p > 0.025) tip(q, col, 16, a, p)
}
function dot(x, y, r, col) {
  disk(x, y, r + 1.9, K)
  disk(x, y, r, col)
}
const highVal = (i, x) => min(720, max(-520, high(i, x)))
const interp = fit(pts[0], 11)
const interpVal = (x, map) => min(720, max(-520, map(interp(x))))
const length = 237,
  height = 176
function panel(x, y, w) {
  let s = w / length
  return {
    x,
    y,
    w,
    s,
    left: x - w / 2,
    top: y - (height * s) / 2,
    X: u => x + (u - length / 2) * s,
    Y: v => y + (v - height / 2) * s
  }
}
function axes(p, a = 1) {
  const { X, Y: w } = p
  line(X(0), w(0), X(0), w(height), M, 3, a)
  line(X(0), w(height), X(length), w(height), M, 3, a)
  let r = min(48, p.w * 0.092)
  if (a > 0.001) {
    put('x', p.x, w(height) + 0.87 * r, r, 0, -2, 1, a)
    put('y', X(0) - r * 0.71, p.y, r, 0, -2, 1, a)
  }
}
function clipped(p, fn) {
  c.save()
  c.beginPath()
  c.rect(p.left, p.top, p.w, height * p.s)
  c.clip()
  fn()
  c.restore()
}
function trace(p, f, col, w = 5.4, a = 1, progress = 1, u0 = 0, u1 = 237, n = 684) {
  if (progress <= 0.001 || a < 0.001) return
  const m = max(1, Math.ceil(n * progress))
  c.beginPath()
  for (let j = 0; j <= m; j++) {
    let u = mix(u0, u1, (j * progress) / m)
    c.lineTo(p.X(u), p.Y(f(u)))
  }
  stroke(col, w, a)
}
function graph(
  p,
  i,
  {
    fn,
    show = 1,
    guide = 0,
    res = 0,
    change = 0,
    pt = i,
    poly = 1,
    base = 1,
    thick = 0,
    axis = 1,
    baseProgress = 1,
    map = u => u
  } = {}
) {
  const r = min(10, max(5.6, p.w * 0.017))
  axes(p, axis)
  clipped(p, () => {
    if (base) trace(p, truth, Y, 4.7 + 2 * guide, base, baseProgress, 6, 237, 170)
    if (poly) trace(p, fn, R, 5.1 + thick, poly, show, 0, 237, 1045)
    if (res > 0.001 || change > 0.001) {
      for (let [x, y] of pts[pt]) {
        let yy = fn(x)
        line(p.X(x), p.Y(y), p.X(x), p.Y(mix(y, truth(x), res)), L, 4.2, res)
        if (change > 0.001) line(p.X(x), p.Y(y), p.X(x), p.Y(mix(y, yy, change)), W, 3.4, change)
      }
    }
  })
  for (let [x, y] of pts[pt]) dot(p.X(x), p.Y(map(y)), r, C)
}
const center = [378, 982, 1586]
function triple(t) {
  const compare = win(t, 687.6, 703.2, 1.93),
    fit2 = E(t, 711.7, 715.58),
    dent = win(t, 752.36, 777.3, 1.97)
  const highlit = win(t, 658.4, 661.39, 0.74),
    noise = win(t, 661.13, 665.7, 0.85) + win(t, 741.1, 747.7, 1) + win(t, 756.56, 759.94, 0.61)
  const sv = win(t, 764.46, 770.17, 1.38),
    sl = win(t, 758.89, 765.36, 1.41)
  const v = 1 - fit2 + sv
  for (let i = 0; i < 3; i++) {
    const p = panel(center[i], 443 - 49 * compare - 64 * dent, 508)
    const fn = x => mix(quad(i, x), highVal(i, x), v) + sl * (linear(i, x) - quad(i, x))
    const traceAcross = win(t, 662.82 + 0.76 * i, 665.5 + 0.63 * i, 0.73)
    graph(p, i, { fn, res: noise, guide: highlit, thick: 2.4 * traceAcross })
    if (t > 679 && t < 685.5) {
      const u = E(t, 679.25, 683.55),
        w = win(t, 679.25, 685.45, 0.85)
      clipped(p, () => trace(p, fn, R, 7, w, u, 0, 237, 1045))
      for (let [a, b] of pts[i]) dot(p.X(a), p.Y(b), 8.64, C)
    }
    const pos = p.top - 64
    put('S' + i, p.x, pos, 53)
    if (i < 2) label(i ? 'test' : 'train', p.x, p.Y(height) + 91, 47, i ? Y : G, compare)
    // One traced training curve evaluated on the second sample.
    if (i === 1 && t >= 692 && t < 701) {
      let cp = E(t, 692.69, 695.13),
        s = 1 - E(t, 698.64, 700.59)
      const live = panel(mix(center[0], p.x, cp), p.y + 22 * sin(PI * cp), p.w)
      // As the fitted curve travels, keep the adjacent y clear.
      const yx = p.left - 0.71 * min(48, p.w * 0.092)
      c.save()
      c.beginPath()
      c.rect(-4, -4, 1928, 1088)
      c.moveTo(yx + 21, p.y)
      c.ellipse(yx, p.y, 21, 26, 0, 0, -2 * PI, true)
      c.clip()
      clipped(live, () => trace(live, x => highVal(0, x), G, 5.8, s, 1, 0, 237, 1185))
      c.restore()
      clipped(p, () => {
        const z = win(t, 695.05, 700.41, 0.82)
        for (let [x, y] of pts[1]) line(p.X(x), p.Y(y), p.X(x), p.Y(mix(y, highVal(0, x), z)), G, 3.8, z)
      })
    }
    if (i === 0) ellipse(t, p.x + 6, p.y, 259, 211, 689.55, 702.32, R, 1.43)
    if (i === 0 || i === 2) {
      const h = i ? 737.88 : 732.09
      clipped(p, () =>
        trace(
          p,
          x => quad(i, x) + 12 * sin((PI * x) / 237) + 3.1 * sin(0.1 * x),
          R,
          3.7,
          1 - E(t, 747, 749),
          E(t, h, h + 1.27),
          i ? 63 : 33,
          i ? 201 : 155
        )
      )
    }
    if (i === 0) {
      label('signal', 841, 783, 47, Y, win(t, 656.83, 665.98, 0.71))
      label('noise', 1079, 783, 47, L, win(t, 657.4, 665.98, 0.71))
    }
  }
  callout(
    [
      [653, 611],
      [749, 812],
      [1088, 806],
      [1109, 636]
    ],
    t,
    692.41,
    701.86
  )
  const mode = win(t, 727.64, 737.71, 0.79)
  label('inductive bias', 960, 783, 61, G, mode)
  under(t, 960, 825, 375, 728.58, 735.48, G)
  const recap = [
    ['noise', L, 756.94],
    ['bias', Y, 759.25],
    ['variance', R, 764.83]
  ]
  for (let [i, [word, col, u]] of recap.entries()) {
    let x = 636 + 322 * i
    label(word, x, 750, 52, col, E(t, u, u + 0.61))
    under(t, x, 793, i === 2 ? 210 : 119, 773.73 + i * 0.51, 776 + i * 0.27, col)
  }
}
const uData = Array.from({ length: 241 }, (_, j) => uShape(j / 240))
function uChart(t, review = false) {
  const progress = review ? E(t, 1013.21, 1015.4) : E(t, 777.33, 780.63)
  const left = 288,
    base = 612,
    w = 1322,
    h = 618
  const X = u => left + w * u,
    V = v => base - v * h

  const bias = q => q.bias2 + q.noise
  const gaps = review ? win(t, 1019.32, 1034.25, 1.1) : win(t, 808.2, 838.1, 0.94)
  const b = review ? win(t, 1038.78, 1044.61, 0.76) : win(t, 809.92, 825.91, 0.87)
  const n = review ? win(t, 1035.04, 1038.96, 0.57) : win(t, 797.26, 804.38, 0.9)
  const v = review ? win(t, 1031.86, 1035.54, 0.66) : win(t, 825.95, 833.86, 0.92)
  const train = review
    ? win(t, 1021.12, 1025.08, 0.61) + win(t, 1028.44, 1031.74, 0.55) + win(t, 1044.58, 1056.94, 0.85)
    : 0
  const test = review
    ? win(t, 1025.11, 1027.65, 0.58) + win(t, 1031.81, 1044.49, 0.61) + win(t, 1062.7, 1067.5, 0.71)
    : win(t, 786.06, 791.6, 0.74)
  const lo = review ? 1014.08 : 778.29
  function drawBand(p, q, col) {
    c.beginPath()
    uData.forEach((z, j) => c.lineTo(X(j / 240), V(p(z))))
    for (let j = 240; j >= 0; j--) c.lineTo(X(j / 240), V(q(uData[j])))
    c.closePath()
    c.fillStyle = col
    c.fill()
  }
  function plot(f, col, thick, dash = false) {
    c.save()
    if (dash) c.setLineDash([14, 13])
    c.beginPath()
    uData.forEach((q, j) => c.lineTo(X(j / 240), V(f(q))))
    stroke(col, thick)
    c.restore()
  }
  arrow(X(0), base, X(0), 57, M, 3.6, 1, 14)
  arrow(X(0), base, X(1) + 46, base, M, 3.6, 1, 14)
  label('Error', X(0) - 94, 105, 45, W)
  label('Model complexity', 960, 672, 47, W)
  c.save()
  c.beginPath()
  c.rect(left, 30, w * progress, base - 30)
  c.clip()
  drawBand(
    z => 0,
    z => z.noise,
    grad(0, base - 53, 0, base, '#A566F0', '#6D3FA8')
  )
  drawBand(z => z.noise, bias, grad(0, 222, 0, 590, '#E5B92A', '#A36715'))
  drawBand(bias, z => z.test, grad(0, 262, 0, 566, '#F84D3F', '#A72731'))
  plot(z => z.noise, L, 3 + 5 * n)
  plot(bias, Y, 3.4 + 5 * b)
  plot(z => z.test, W, 4.8 + 3.9 * test)
  plot(z => z.train, K, 9 + train * 3, true)
  plot(z => z.train, '#83E8FF', 4.7 + train * 3, true)
  const opt = 0.543,
    op = uShape(opt)
  scope(1, () => {
    c.setLineDash([7, 11])
    line(X(opt), 158, X(opt), base, G, 3.3)
  })
  disk(X(opt), V(op.test), 7.5, G)
  c.restore()
  const opA = E(t, lo + 1.62, lo + 2.88),
    fp = E(t, lo + 1.98, lo + 3.73)
  label('optimal complexity', X(opt), 122, 40, G, opA)
  label('underfit', X(0.164), 122, 42, M, fp)
  label('overfit', X(0.86), 122, 42, M, fp)
  const right = 1669
  label('test', right, 282, 43, W, fp, { align: 'left' })
  line(right, 314, right + 90 * test, 314, W, 4, test)
  label('training', right, 593, 43, '#83E8FF', fp, { align: 'left' })
  line(right, 628, right + 141 * train, 628, C, 4, train)
  let u = 0.736,
    q = uShape(u)
  const top = V(q.test) + 9,
    bot = V(q.train) - 9
  arrow(X(u), bot, X(u), top, K, 4, gaps, 12)
  arrow(X(u), top, X(u), bot, K, 4, gaps, 12)
  label('gap', X(u) + 53, (bot + top) * 0.5 - 13, 33, W, gaps)
  const freeX = E(t, 810.03, 824.31)
  const cur = review ? 0.18 : mix(0.07, 0.67, freeX)
  if (b > 0 || n > 0 || v > 0) {
    const U = n > 0.01 ? 0.616 : v > 0.01 ? mix(0.58, 0.945, E(t, 826, 832.9)) : cur
    const q = uShape(U),
      x = X(U),
      a = max(n, b, v)
    const low = n > 0.01 ? 0 : v > 0.01 ? bias(q) : q.noise,
      hi = n > 0.01 ? q.noise : v > 0.01 ? q.test : bias(q)
    line(x, V(low) - 1, x, V(hi) + 1, W, 3.5, a)
    for (let y of [low, hi]) line(x - 10, V(y), x + 10, V(y), W, 3.3, a)
  }
  const start = review ? 1018.81 : 780.62
  const x = [433, 611, 781, 950, 1128, 1300, 1448],
    y = 787
  label('Test error', x[0], y, 52, W, E(t, start, start + 0.62))
  put('eq', x[1], y, 55, t, start + 0.1, 0.64)
  const f = review ? 1019.28 : 781.07
  put('sq', x[2], y - 4, 54, t, f, 1.04)
  put('plus', x[3], y, 52, t, f + 0.18, 0.81)
  label('variance', x[4], y, 54, R, E(t, f + 0.34, f + 1.26))
  put('plus', x[5], y, 52, t, f + 0.59, 0.73)
  label('noise', x[6], y, 54, L, E(t, f + 0.76, f + 1.64))
  if (!review) {
    ellipse(t, x[2], y, 117, 54, 784.42, 790.4)
    ellipse(t, x[4], y, 129, 54, 785.29, 790.4)
    ellipse(t, x[6], y, 91, 49, 786.17, 790.4)
    under(t, x[2], y + 47, 159, 810.64, 824.79, Y)
    under(t, x[4], y + 47, 203, 825.99, 834.11, R)
    under(t, x[6], y + 47, 132, 799.01, 804.64, L)
  } else {
    under(t, x[4], y + 47, 203, 1032.54, 1035.03, R)
    under(t, x[6], y + 47, 132, 1035.76, 1039.3, L)
    under(t, x[2], y + 47, 159, 1039.83, 1045.23, Y)
    under(t, 1097, 847, 881, 1063.63, 1069.87, W)
  }
}
function table(t, bridge = false) {
  const y = 339,
    dy = 86,
    xa = 349,
    xs = [614, 976, 1425]

  const u = E(t, 838.41, 840.56),
    mini = 1 - E(t, 994.21, 997.1)

  for (let [j, x] of xs.entries()) {
    const p = panel(x, 173, 317)
    const shrink = win(t, 978.28, 988.61, 2.7)
    const f = [linear, quad, highVal][j]
    const fn = z => mix(f(0, z), quad(0, z), j === 2 ? shrink : 0)
    if (!bridge || j !== 2) scope(u * mini, () => graph(p, 0, { fn, axis: 0.99 }))
    put(['less', 'same', 'more'][j], x, y + 31, 50, t, 838.52 + 0.15 * j, 1.02)
  }
  const cols = [Y, R, W, C],
    r = i => y + 122 + dy * i
  const left = 167
  line(452, y + 70, 452, r(3) + 44, M, 2, u)
  line(left, y + 70, 1761, y + 70, M, 2, u)
  for (let j = 0; j < 4; j++) {
    const a = E(t, 839.44 + 0.15 * j, 840.62 + 0.15 * j),
      v = r(j)
    if (!j) put('sq', 339, v - 3, 43, t, 839.3, 1.3)
    else label(['', 'Variance', 'Test error', 'Train error'][j], 408, v, 43, cols[j], a, { align: 'right' })
    for (let k = 0; k < 3; k++) {
      const x = xs[k]
      if (!j && k) {
        put(k === 1 ? 'approx' : 'zero', x, v, 43, t, 840.04 + 0.23 * k, 1)
        continue
      }
      if (j === 1 && k === 2) {
        label('grows with', x - 20, v, 43, R, a)
        put('d', x + 108, v, 43, t, 840.58, 0.9)
        continue
      }
      if (j === 3 && k === 2) {
        put('arr', x - 241, v, 42, t, 840.47, 0.98)
        label('interpolation', x - 49, v, 42, G, a)
        put('n1', x + 186, v, 40, t, 840.57, 1.1)
        under(t, x - 49, v + 35, 236, 862.47, 868.09)
        continue
      }
      const word = [['large'], ['low', 'low'], ['high', 'best', 'rises'], ['high', 'low']][j][k]
      label(word, x, v, 44, j === 2 && k === 1 ? G : cols[j], a)
    }
  }
  const correct = win(t, 844.18, 849.07, 0.98)
  if (correct) for (let j = 0; j < 4; j++) under(t, 336, r(j) + 33, 140, 844.28 + j * 0.62, 848.93)
  for (let k = 0; k < 3; k++) {
    const a = [855.06, 852.82, 856.17][k]
    under(t, xs[k], y + 62, 143, a, a + 1.82, C)
  }
  ellipse(t, xs[2], y + 31, 110, 32, 944.53, 949.61, R, 0.68, -0.01)
  under(t, xs[1], y + 63, 160, 946.87, 951.92, C)
  ellipse(t, xs[2], r(0), 78, 40, 951.82, 958.88, Y)
  under(t, xs[0], r(0) + 33, 102, 958.41, 960.94, Y)
  under(t, xs[2], r(1) + 36, 247, 960.57, 966.91, R)
  ellipse(t, xs[2], r(0), 78, 40, 993.54, 1000.19, Y)
  if (t >= 997.01) {
    const y = 169,
      s = 58,
      a = 1002.4
    put('poly', 682, y, s, t, a, 2.61)
    put('plus', 960, y, s, t, 1004.05, 0.68)
    put('dots', 1276, y, s, t, 1004.42, 0.99)
    for (let j of [0, 1]) {
      const u = 1006.43 + 0.48 * j,
        x = j ? 1443 : 1039,
        b = E(t, u, u + 0.24)
      put(j ? 'td' : 't3', x, y, s, t, 1004.34 + 0.64 * j, 0.82, 1 - b)
      put(j ? 'xd' : 'x3', x + 69, y - 6, s, t, 1004.53 + 0.64 * j, 0.78)
      put('none', x, y, s, t, u + 0.24, 0.72)
    }
  }
}
// A genuine degree-11 interpolant of the first sample. It must not be
// mistaken for the red degree-9 curve from the previous projection.
function interpolation(t) {
  const opening = E(t, 866.75, 868.58)
  const p = panel(631, 417, 927)

  const change = E(t, 866.81, 870.49) * (1 - E(t, 936.44, 937.73))
  // Reframe the very same interpolant vertically to reveal both extrema.
  const z = win(t, 896.53, 911.41, 4.17)
  const map = y => 66 + 22 * (1 - z) + (y - 88) * exp(-3.22 * z)
  const fig = x => mix(highVal(0, x), interpVal(x, map), change)
  const show = win(t, 899.34, 906.61, 1.1)
  graph(p, 0, { fn: fig, map, base: 1 - win(t, 869.7, 937.73, 1.28), thick: show * 2.6 })
  if (t > 870 && t < 888)
    for (let j = 0; j < 12; j++) {
      const [x, y] = pts[0][j],
        u = 870.59 + j * 0.297,
        a = win(t, u, 876.5, 0.51) + win(t, u + 12.62, u + 13.53, 0.41)
      ring(p.X(x), p.Y(y), 16, G, 3.6, a)
    }
  let x = 1467
  const paper = E(t, 918.16, 922.56),
    lift = win(t, 914.09, 920.26, 0.9)
  scope(1 - E(t, 936.62, 937.73), () => {
    label('interpolation', x, 179, 62, G, opening)
    put('n1', x, 283, 62, t, 866.75, 1.08)
    label('training loss', x - 48, 403, 53, C, opening)
    put('zero', x + 165, 400, 56, t, 869.25, 0.92)
    under(t, x + 165, 448, 101, 869.91, 875.51, G)
    label('deep networks', x, 601, 56, W, win(t, 889.13, 909.4, 1.2))
    under(t, x, 641, 348, 891.01, 895.64, G)
    label('generalization', x, 718, 55, Y, win(t, 893.64, 909.7, 0.92))
    // Keep the instructor's aside low-key, attached to the spoken phrase.
    scope(lift, () => {
      let h = 721 - 146 * E(t, 915.37, 916.31) + 146 * E(t, 917.6, 918.89)
      line(x - 197, h, x + 197, h, M, 10)
      for (let s of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          const hh = [139, 119, 72][i]
          box(x + s * (117 + i * 28) - 11, h - hh / 2, 22, hh, [C, Y, G][i], 1, 6)
        }
      }
    })
    label('Rethinking generalization', x, 619, 45, Y, paper)
    label('Ben Recht', x, 719, 47, W, E(t, 932.34, 933.59))
  })
}
const dotsRed = [
  [52, 174],
  [59, 211],
  [69, 263],
  [76, 203],
  [95, 237],
  [106, 92],
  [107, 168],
  [112, 293],
  [113, 196],
  [117, 366],
  [127, 195],
  [127, 232],
  [129, 209],
  [131, 187],
  [133, 299],
  [143, 130],
  [143, 154],
  [146, 283],
  [147, 174],
  [152, 144],
  [153, 178],
  [154, 27],
  [157, 221],
  [159, 170],
  [160, 234],
  [163, 88],
  [168, 233],
  [172, 146],
  [175, 170],
  [175, 234],
  [176, 219],
  [177, 154],
  [181, 167],
  [181, 200],
  [185, 253],
  [193, 175],
  [207, 155],
  [213, 225],
  [215, 194],
  [215, 217],
  [217, 232],
  [222, 137],
  [226, 194],
  [227, 170],
  [227, 313],
  [234, 232],
  [242, 185],
  [245, 262],
  [253, 273],
  [256, 185],
  [280, 149],
  [292, 81],
  [300, 238],
  [310, 150],
  [316, 155],
  [325, 158],
  [331, 73],
  [332, 219]
]
const dotsBlue = [
  [164, 205],
  [183, 143],
  [190, 192],
  [194, 59],
  [200, 138],
  [202, 161],
  [216, 183],
  [227, 70],
  [231, 102],
  [251, 211],
  [253, 111],
  [256, 150],
  [257, 140],
  [267, 168],
  [271, 55],
  [275, 85],
  [278, 247],
  [282, 96],
  [283, 76],
  [283, 104],
  [287, 130],
  [291, 17],
  [291, 99],
  [296, 170],
  [299, 87],
  [301, 161],
  [303, 135],
  [303, 144],
  [319, 119],
  [320, 142],
  [321, 130],
  [324, 62],
  [328, 125],
  [332, 183],
  [334, 161],
  [336, 93],
  [336, 107],
  [337, 197],
  [338, 138],
  [340, 156],
  [354, 79],
  [356, 43],
  [360, 73],
  [366, 111],
  [368, 119],
  [368, 126],
  [371, 162],
  [372, 150],
  [379, 66],
  [380, 190],
  [381, 158],
  [389, 48],
  [389, 134],
  [395, 123],
  [401, 49],
  [417, 29],
  [444, 73]
]
// Traced from the unmarked classification projection (1085s); coordinates
// relative to the corner of the left plot. Keep isolated regions separate.
const contour = [
  [216, 0],
  [160, 58],
  [197, 91],
  [193, 106],
  [169, 117],
  [167, 123],
  [178, 150],
  [186, 152],
  [191, 163],
  [204, 169],
  [201, 182],
  [217, 188],
  [222, 182],
  [211, 172],
  [206, 169],
  [199, 147],
  [211, 146],
  [208, 116],
  [230, 119],
  [241, 127],
  [224, 152],
  [253, 174],
  [277, 186],
  [288, 204],
  [358, 210],
  [364, 213],
  [447, 329]
]
const islands = [
  [
    [258, 232],
    [237, 219],
    [231, 210],
    [279, 211],
    [281, 215],
    [263, 232],
    [296, 262],
    [308, 289],
    [265, 261],
    [254, 245]
  ],
  [
    [267, 153],
    [271, 141],
    [275, 138],
    [286, 139],
    [293, 148],
    [285, 162],
    [279, 163],
    [269, 157]
  ],
  [
    [305, 154],
    [312, 149],
    [330, 150],
    [326, 168],
    [339, 171],
    [309, 198],
    [304, 199],
    [313, 171]
  ],
  [
    [145, 201],
    [148, 196],
    [165, 191],
    [172, 206],
    [170, 214],
    [151, 214],
    [145, 209]
  ],
  [
    [170, 191],
    [178, 182],
    [201, 190],
    [198, 202],
    [178, 196]
  ],
  [
    [286, 85],
    [300, 62],
    [307, 69],
    [294, 83],
    [290, 87],
    [285, 88]
  ],
  [
    [313, 73],
    [342, 60],
    [345, 65],
    [341, 82],
    [317, 86],
    [313, 80]
  ]
]
const blue = '#49C9FF'
function clsPlot(t, j, x, y, w, ink) {
  const s = w / 483,
    X = u => x + s * (u - 241.5),
    V = v => y + s * (v - 192.5)
  line(X(0), V(0), X(0), V(385), M, 3.1)
  line(X(0), V(385), X(483), V(385), M, 3.1)
  const axisAlpha = E(t, 1086.09, 1086.51) * (j ? 1 - win(t, 1181.28, 1191.76, 0.45) : 1)
  put('a', x, V(385) + 42, 47, t, 1083.55, 0.9, axisAlpha)
  put('b', X(0) - 41, y, 47, t, 1083.68, 0.9, axisAlpha)
  const zoom1 = win(t, 1101.25, 1113.64, 1.89),
    zoom2 = win(t, 1168.29, 1182.71, 2.1)
  const zoom = j ? 1 : 1 + 1.9 * zoom1 + 0.66 * zoom2
  c.save()
  c.beginPath()
  c.rect(X(0), V(0), w, 385 * s)
  c.clip()
  if (zoom > 1) {
    const targetX = zoom1 ? 315 : 251,
      targetY = zoom1 ? 111 : 145
    c.translate(x, y)
    c.scale(zoom, zoom)
    c.translate(-mix(x, X(targetX), zoom1 + zoom2), -mix(y, V(targetY), zoom1 + zoom2))
  }
  const poly = arr => {
    arr.forEach(([u, v], i) => c[i ? 'lineTo' : 'moveTo'](X(u), V(v)))
  }
  const top = j
    ? [
        [127, 0],
        [375, 329]
      ]
    : contour
  box(X(0) + 1, V(0), w - 1, s * 329, '#093C5E')
  c.beginPath()
  poly([...top, [0, 329], [0, 0]])
  c.closePath()
  if (!j)
    for (let island of islands) {
      poly(island)
      c.closePath()
    }
  c.fillStyle = '#692132'
  c.fill('evenodd')
  for (let [dots, col] of [
    [dotsRed, R],
    [dotsBlue, blue]
  ]) {
    for (let [u, v] of dots) dot(X(u), V(v), 4.83 * s, col)
  }
  c.save()
  c.beginPath()
  c.rect(X(0), V(0), w * ink, s * 329)
  c.clip()
  c.beginPath()
  poly(top)
  if (!j)
    for (let island of islands) {
      poly(island)
      c.closePath()
    }
  stroke(K, 6.3)
  stroke(W, 3.3)
  c.restore()
  if (!j) {
    for (let [i, [u, v, r]] of [
      [157, 202, 28],
      [279, 149, 29],
      [293, 78, 25],
      [329, 74, 29],
      [315, 166, 37]
    ].entries()) {
      const a = 1091.33 + i * 0.53
      ellipse(t, X(u), V(v), s * r, s * r * 0.83, a, 1097.57, R, 0.53)
      ellipse(t, X(u), V(v), s * r, s * r * 0.83, 1177.35 + i * 0.37, 1182.08, Y, 0.61)
    }
    // Cross the small pocket, then return to the neighbouring blue area.
    const mark = (a, b) => {
      const z = win(t, a, b, 0.55)
      if (!z) return
      const p = E(t, a + 0.46, a + 1.74) - E(t, b - 2, b - 0.68)
      const f = mix(279, 261, p)
      line(X(279), V(150), X(f), V(150), Y, 4, z)
      ring(X(f), V(150), 14, Y, 3.5, z)
      disk(X(f), V(150), 7, f < 268 ? blue : R, z)
    }
    mark(1098.04, 1102.05)
    mark(1118.71, 1124.86)
    mark(1141.69, 1149.21)
    ellipse(t, X(326), V(75), 31 * s, 23 * s, 1104.08, 1111.71, R)
    ellipse(t, X(326), V(75), 40 * s, 23 * s, 1169.32, 1174.64, R)
    ellipse(t, X(326), V(75), 40 * s, 23 * s, 1190.09, 1197.71, G)
  } else {
    const q = [
      [X(146), V(40)],
      [X(234), V(105)],
      [X(310), V(189)],
      [X(345), V(289)]
    ]
    curve(q, R, 4.1, 1 - E(t, 1122.55, 1124.36), E(t, 1113.26, 1114.81))
    const ink = win(t, 1157.51, 1166.01, 0.72)
    const p = E(t, 1157.69, 1159.29)
    const u = mix(256, 307, p),
      v = mix(216, 191, p)
    line(X(256), V(216), X(u), V(v), R, 6.2, ink)
    disk(X(u), V(v), 9.1, Y, ink)
    const z = win(t, 1159.08, 1165.99, 0.71)
    ring(X(283), V(207), 22, Y, 3.4, z)
  }
  c.restore()
}
function classification(t) {
  const intro = E(t, 1076.59, 1078.24),
    to2 = E(t, 1085.14, 1086.21),
    compare = win(t, 1181.49, 1191.53, 1.2)
  const p = panel(528 + 425 * (1 - intro), 432, 734)
  if (to2 < 1) {
    scope(1 - to2, () => {
      const q = panel(1413, 432, 734)
      const f = E(t, 1078.39, 1082.61)
      graph(p, 0, { fn: x => mix(highVal(0, x), quad(0, x), f) })
      scope(E(intro, 0.79, 0.992), () => graph(q, 0, { fn: x => mix(linear(0, x), quad(0, x), f) }))
    })
  }
  scope(to2, () => {
    const a = E(t, 1085.44, 1088.36)
    clsPlot(t, 0, 523, 417, 794, a)
    scope(1 - compare, () => clsPlot(t, 1, 1422, 417, 794, a))
    scope(compare, () =>
      graph(panel(1422, 417, 765), 0, { fn: x => highVal(0, x), thick: 1, show: E(t, 1181.67, 1185.72) })
    )
  })
}
async function init() {
  for (let id in formula) await prep(key(id), ...formula[id])
}
// Follow the same S^(1) trace out of the right-hand column, and back.
function focusSample(t, p) {
  scope(1 - E(p, 0, 0.22), () => table(t, true))
  let f = E(p, 0.18, 1)
  let q = panel(mix(1425, 631, f), mix(173, 417, f), mix(317, 927, f))
  graph(q, 0, { fn: x => highVal(0, x) })
}
function exchange(t, u, v, oldScene, newScene) {
  const r = E(t, u, v),
    x = mix(42, 1878, r)
  function clipped(x, w, f) {
    c.save()
    c.beginPath()
    c.rect(x, 0, w, 887)
    c.clip()
    f(t)
    c.restore()
  }
  if (r < 1) clipped(x + 8, 1920 - x, oldScene)
  if (r > 0) clipped(0, x - 8, newScene)
}
function draw(t) {
  if (t < 777.89) triple(t)
  else if (t < 778.94) exchange(t, 777.89, 778.94, triple, uChart)
  else if (t < 838.94) uChart(t)
  else if (t < 839.92) exchange(t, 838.94, 839.92, uChart, table)
  else if (t < 864.98) table(t)
  else if (t < 866.75) focusSample(t, (t - 864.98) / 1.77)
  else if (t < 937.73) interpolation(t)
  else if (t < 939.68) focusSample(t, (939.68 - t) / 1.95)
  else if (t < 1013.21) table(t)
  else if (t < 1014.36) exchange(t, 1013.21, 1014.36, table, u => uChart(u, true))
  else if (t < 1076.02) uChart(t, true)
  else if (t < 1077.25) exchange(t, 1076.02, 1077.25, u => uChart(u, true), classification)
  else classification(t)
}
module.exports = { init, draw }
