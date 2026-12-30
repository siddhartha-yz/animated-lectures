'use strict'
// Source 2023.283–2552.867. The same plotted samples as L06 a–d.
const {
  c,
  W,
  Y,
  C,
  G,
  L,
  K,
  R,
  M,
  mix,
  E,
  win,
  pulse,
  scope,
  disk,
  line,
  stroke,
  arrow,
  box,
  label,
  brace,
  curve,
  tip,
  init: load,
  put,
  row,
  render,
  eq,
  item,
  move,
  bounds,
  under,
  mark,
  enclose,
  trueY,
  fit,
  meanFit,
  samples,
  fixedX: x,
  frame,
  axes,
  clip,
  graph,
  dots,
  guide,
  dot,
  measure,
  bell,
  risk,
  expanded,
  delta,
  clean,
  per
} = require('./bias.cjs')
const { PI, sin, cos, max, min, exp } = Math
const terms = {
  n: ['n=1{,}000', C],
  big: ['n=1{,}000{,}000', C],
  dots: ['\\cdots', M],
  pi: ['P(S)', M],
  def: ['\\triangleq', W],
  err: ['\\mathbb E_{\\epsilon,S}[(y-h_S)^2]', W],
  sqBias: ['(h_\\star-\\bar h)^2', Y],
  shift: ['bx+c+\\text{offset}', G],
  quad: ['ax^2+bx+c', Y],
  label3: ['\\tfrac13\\sum_{j=1}^3h^{S^{(j)}}(x)', G],
  L2: ['L_2', W],
  ef: ['\\mathbb E_S[h_S]', R],
  d1: ['1', R],
  d2: ['2', R],
  d5: ['5', R],
  near: ['\\approx0', G],
  bias2: ['\\mathrm{Bias}^2', Y]
}
async function init() {
  await load(terms)
}
function avgLine(x, y, size) {
  return row('avg def Es pred end', x, y, size)
}
function average(t) {
  const rise = E(t, 2028.99, 2032.56)
  const row1 = row(expanded, 960, 147, 69)
  const row2 = row('eq ' + clean, 960, 492, 75)
  render(row1, 1, -2, -1, 1 - rise)
  render(row2.slice(0, 3), 1, -2, -1, 1 - rise)
  const dst = row(delta, 960, 762, 63)
  for (let i = 0; i < dst.length; i++) move(row2[i + 3], dst[i], rise)
  under(bounds(row2, 3), t, 2021.32, 2029.91)
  const m = avgLine(960, 213, 82)
  render(m, t, 2031.53, 2038.91)
  enclose(bounds(m), t, 2038.11, 2044.94, R, 27, 32, 48)
  const w = win(t, 2042.73, 2059.45, 1.25)
  symbolic(t, w, 2042.17, 517)
  const z = put('n', 960, 351, 52, t, 2047.44, 2049.47, w)
  enclose(m[3], t, 2061.2, 2065.79, R, 4, 21, 25)
  under(bounds(m), t, 2065.77, 2069.7, G)
}
function symbolic(t, a, start, y) {
  // Symbolic draws. No thousand-point or million-point sample is fabricated.
  scope(a, () => {
    const pred = E(t, start + 6.7, start + 9.73)
    for (let j = 0; j < 3; j++) {
      const x = 428 + 425 * j
      const z = start + 1.05 * j
      const from = put('S' + (j + 1), x, y - 3 - 50 * pred, 66, t, z, z + 1.3)
      scope(pred, () => {
        arrow(x, y + 13, x, y + 54, M, 3)
        put('p' + (j + 1), x, y + 107, 53, t, z + 6.32, z + 7.95)
      })
    }
    put('dots', 1584, y + 47, 69, t, start + 3, start + 4)
  })
}
const bare = 'Es left star sub hs sq end'
const split = 'Es lsq left star sub bar right plus left bar sub hs right rsq end'
const joined = 'eq left star sub bar sq plus Es left bar sub hs sq end'
const final = 'err eq sigma plus sqBias plus var'
// In the proof the instructor drops (x) and switches from h^S to h_S.
// Remove only the argument and carry the remaining two glyphs.
function abbreviate(v, q, x, y, font, s) {
  const { book } = require('../../core/stage.cjs'),
    { drawWrite } = require('../../core/write.cjs')
  const a = book.get('bv6_' + v.k),
    b = book.get('bv6_' + q.k)
  const p = E(s, 0.43, 1)
  const shapes = b.shapes.map((g, i) => {
    const h = a.shapes[i]
    if (h.code !== g.code) throw Error(q.k)
    const x0 = (h.X * a.scale - a.ox + b.ox) / b.scale,
      y0 = (h.Y * a.scale - a.oy + b.oy) / b.scale
    return {
      ...g,
      X: mix(x0, g.X, p),
      Y: mix(y0, g.Y, p),
      S: mix((h.S * a.scale) / b.scale, g.S, p),
      T: mix((h.T * a.scale) / b.scale, g.T, p)
    }
  })
  if (s < 0.43)
    drawWrite(c, { ...a, shapes: a.shapes.slice(b.shapes.length) }, x, y, font, 1, 1 - E(s, 0.22, 0.43))
  drawWrite(c, { ...b, shapes }, x, y, font, 1, 1)
}
function proof(t) {
  const first = avgLine(960, 213, 82)
  const shift = E(t, 2069.37, 2072.73)
  const upper = avgLine(960, 99, 60)
  for (let i = 0; i < first.length; i++) move(first[i], upper[i], shift)
  const left = eq('bar eq avg', 416, 245, 57, t, 2071.61, 2074.09)
  const right = eq('hs eq pred', 1469, 245, 57, t, 2074.27, 2076.87)
  eq('star eq true', 957, 245, 57, t, 2074.86, 2077.31)
  under(bounds(left), t, 2072.23, 2077.23)
  under(bounds(right), t, 2075.01, 2078.02)
  scope(1 - E(t, 2147.46, 2147.97), () => {
    const original = row(delta, 960, 762, 63)
    const mid = row(bare, 960, 434, 70)
    const s = E(t, 2072.84, 2077.64)
    const grow = E(t, 2077.73, 2080.22)
    const target = row(split, 960, 423, 64)
    // Center bracket expands before adding and subtracting exactly one h-bar.
    if (t < 2077.73) {
      for (let j = 0; j < mid.length; j++) {
        const q = mid[j]
        // All terms travel on one baseline. Close the gaps only once the
        // long h(x) forms have given way to the short h forms.
        const v = original[j]
        const u = E(s, 0.43, 1),
          x = mix(v.x, q.x, u),
          y = mix(v.y, q.y, s),
          font = mix(v.s, q.s, u)
        if (!s) item(v)
        else if (s === 1) item(q)
        else if (j === 2 || j === 4) abbreviate(v, q, x, y, font, s)
        else put(q.k, x, y, font)
      }
    } else {
      for (const [i, j] of [
        [0, 0],
        [1, 1],
        [2, 3],
        [3, 4],
        [4, 11],
        [5, 13],
        [6, 14]
      ]) {
        if (i === 1 || i === 5) {
          // The outer pair expands with its operands, never across the expectation.
          move(mid[i], target[j], grow, 0, 1 - E(grow, 0.28, 0.53))
          move({ ...mid[i], k: target[j].k }, target[j], grow, 0, E(grow, 0.48, 0.74))
        } else move(mid[i], target[j], grow)
      }
      for (const [j, k] of [2, 5, 6, 7, 8, 9, 10, 12].entries()) {
        const a = 2079.76 + j * 0.173
        item(target[k], t, a, a + 0.88)
      }
    }
    under(bounds(target, 2, 6), t, 2082.1, 2086.87)
    under(bounds(target, 8, 12), t, 2086.32, 2090.63)
    const z = E(t, 2105.19, 2108.42)
    const cross = eq(
      'Es bar sub hs end eq zero',
      960,
      634,
      65,
      t,
      2090.61,
      2095.91,
      1 - E(t, 2105.16, 2105.99)
    )
    enclose(bounds(cross), t, 2093.51, 2105.51, R, 28, 36, 48)
    enclose({ ...cross[1], x: cross[1].x + 3 }, t, 2096.15, 2105.51, R, 7, 13, 19)
    enclose(cross[3], t, 2100.71, 2105.51, R, 3.3, 15, 19)
    under(upper[3], t, 2098.08, 2105.87)
    mark(cross[6], t, 2102.56, 2105.51, R, 10)
    const out = row(joined, 960, 602, 65)
    if (z > 0.002) {
      for (const [i, j] of [
        [2, 1],
        [3, 2],
        [4, 3],
        [5, 4],
        [7, 6],
        [8, 8],
        [9, 9],
        [10, 10],
        [11, 11],
        [14, 13]
      ]) {
        move(target[i], out[j], z, 0, E(z, 0.47, 0.93))
      }
      for (let j of [0, 5, 7, 12])
        item(out[j], t, j === 5 || j === 12 || j === 7 ? 2107.52 : 2106.01, 2108.42)
    }
    for (let j = 0; j < 2; j++) {
      const b = j ? bounds(out, 7) : bounds(out, 1, 5),
        col = j ? R : Y
      const a = 2108.66 + 2.3 * j
      brace(b.x, 662, b.w, 32, col, E(t, a, a + 1.2))
      const cap = put(j ? 'var' : 'bias', b.x, 767, 56, t, a + 0.37, a + 2.63)
      under(cap, t, j ? 2138.04 : 2130.18, j ? 2144.88 : 2133.51, col)
      enclose({ ...b, y: 599 }, t, j ? 2132.97 : 2119.37, j ? 2144.62 : 2133.68, col, 8, 14, 20)
    }
  })
}
function resultLine(t, x = 960, y = 144, size = 68, carry = false) {
  const a = row(final, x, y, size)
  if (!carry && ((t >= 2187.32 && t < 2188.06) || (t >= 2224.16 && t < 2224.93))) return a
  render(a)
  for (const [j, k] of [2, 4, 6].entries()) {
    const col = [L, Y, R][j],
      p = a[k]
    brace(p.x, y + size * 0.91, p.w + 10, 27, col)
    if (j === 1) put('bias2', p.x, y + size * 2.04, 0.69 * size)
    else label(j ? 'Variance' : 'Noise', p.x, y + size * 2.04, 0.64 * size, col)
  }
  return a
}
function result(t) {
  const s = E(t, 2163.23, 2168.53)
  const a = resultLine(t, 960, 365 - 229 * s, 78 - 17 * s)
  under(a[0], t, 2150.02, 2153.02)
  for (const [j, k] of [2, 4, 6].entries()) enclose(a[k], t, 2152.53 + j * 1.53, 2158.69, R, 8, 14, 25)
  const q = E(t, 2173.31, 2176.13)
  scope(s, () => {
    const p = frame(568, 565, 675, 0.557)
    axes(p)
    graph(p, trueY, Y)
    graph(p, meanFit(1), G)
    guide(p, x)
    measure(p, x, trueY(x), meanFit(1)(x), Y, q)
    const left = eq('star sub bar', 1384, 522, 73, t, 2172.82, 2176.19, 1 - E(t, 2187.06, 2187.45))
    under(bounds(left), t, 2176.46, 2181.32)
    put('true', 1384, 677, 61, t, 2181.03, 2183.33, 1 - E(t, 2187.06, 2187.45))
    enclose(a[4], t, 2173.46, 2185.71, R, 7, 13, 21)
    label('3 samples', 562, 322, 40, M, E(s, 0.48, 0.82))
  })
}
function variancePlot(t, start, z, penalty, degreeOnly = false, from = 1) {
  const r = degreeOnly ? 0 : E(t, 2224.16, 2224.93)
  const p =
    from === 1
      ? frame(581 - 25 * r, 555 + 6 * r, 719 - 61 * r, 0.615 + 0.01 * r)
      : frame(mix(573, 581, from), mix(430, 555, from), mix(822, 719, from), mix(0.73, 0.615, from))
  if (degreeOnly || t < 2224.16) axes(p)
  graph(p, trueY, Y)
  const x0 = degreeOnly ? mix(x, 153, from) : 213
  const d = E(t, start + 5.47, start + 7.63)
  const v = E(t, start + 8.52, start + 10.64)
  const value = (j, u) => {
    const a = mix(fit(j, 1)(u), fit(j, 2)(u), d)
    const b = mix(fit(j, 5)(u), fit(j, 5, 0.08)(u), penalty)
    return mix(b, mix(a, b, v), z)
  }
  const avg = u => (value(0, u) + value(1, u) + value(2, u)) / 3
  const minY = min(...[0, 1, 2].map(j => value(j, x0)))
  const maxY = max(...[0, 1, 2].map(j => value(j, x0)))
  guide(p, x0, 0.96)
  for (let j = 0; j < 3; j++) {
    graph(p, u => value(j, u), R, 1, mix(0.76, 0.89, from), mix(3, 3.4, from))
    dot(p, x0, value(j, x0), R, 8, from)
  }
  graph(p, avg, G, 1, 1, mix(5, 4.3, from))
  dot(p, x0, avg(x0), G, 8, from)
  if (from < 1) measure(p, x0, trueY(x0), avg(x0), Y, 1 - from)
  measure(p, x0 + 8, minY, maxY, R, from)
  scope(E(from, 0.36, 1), () => {
    const x1 = 1417
    label('3 samples', x1, 401, 48, W)
    for (let j = 0; j < 3; j++) {
      const x2 = x1 + (j - 1) * 165
      const q = put('S' + (j + 1), x2, 536, 57)
      const y = 682 + (value(j, x0) - avg(x0)) * 2.1
      line(x2, 682, x2, y, R, 4)
      disk(x2, y, 10, R)
    }
    line(x1 - 240, 682, x1 + 240, 682, G, 4)
    put('label3', x1, 806, 49)
  })
}
function variance(t) {
  const a = resultLine(t, 960, 136, 61)
  const z = win(t, 2196.8, 2207.81, 0.81)
  const penalty = E(t, 2208.63, 2214.72)
  variancePlot(t, 2193.74, z, penalty)
  enclose(a[6], t, 2187.32, 2194.93, R, 7, 13, 21)
  enclose(a[6], t, 2209.13, 2217.63, R, 7, 13, 21)
  enclose(a[0], t, 2218.56, 2223.65, R, 7, 13, 21)
}
function clarify(t) {
  const h = E(t, 2228.16, 2231.9)
  let a = row(final, 960, 136, 61)
  scope(1 - E(t, 2269.97, 2270.27), () => {
    a = resultLine(t, 960, 136, 61)
  })
  const r = E(t, 2224.16, 2224.93)
  const p = frame(581 - 25 * r, 555 + 6 * r, 719 - 61 * r, 0.615 + 0.01 * r)
  if (t >= 2224.93) axes(p)
  dots(p, 0)
  graph(p, trueY, Y)
  graph(p, fit(0, 1), R)
  scope(h, () => {
    label('Regression', 1392, 414, 55, W)
    put('L2', 1392, 523, 61, t, 2264.41, 2265.86)
    put('noise', 1392, 682, 58, t, 2266.08, 2269.19)
    enclose(a[4], t, 2248.14, 2257.35, R, 7, 13, 21)
    enclose(a[6], t, 2255.08, 2260.11, R, 7, 13, 21)
    label('Model class', 1392, 573, 51, Y, win(t, 2251.39, 2256.18))
    label('Sample', 1392, 573, 51, R, win(t, 2256.21, 2260.72))
  })
}
function longRun(t, carry = false) {
  const a = avgLine(960, 228, 75)
  if (!carry) render(a)
  const f = E(t, 2286.5, 2289.08)
  const g = E(t, 2298.87, 2301.38)
  const q = win(t, 2271.51, 2286.71, 0.78)
  scope(q, () => {
    const b = eq('Es pred end', 960, 526, 88)
    enclose(b[0], t, 2273.69, 2279.28, R, 4.1, 18, 19)
    under(b[1], t, 2280.28, 2286.51)
  })
  symbolic(t, f, 2286.42, 535)
  put('big', 960, 358, 59, t, 2292.67, 2294.51)
  under(a[3], t, 2302.44, 2307.66)
  put('pi', 960, 795, 56, t, 2299.44, 2301.53)
}
function figure(t) {
  const r = E(t, 2373.11, 2373.82)
  return frame(570 + 3 * r, 423 + 7 * r, 780 + 42 * r, 0.729 + 0.001 * r)
}
function quadratic(t, carry = false) {
  const s = E(t, 2336.36, 2341.14)
  const v = E(t, 2360.42, 2364.87)
  const x0 = 213
  const p = figure(t)
  if (t < 2373.11) axes(p)
  const offset = E(t, 2346.87, 2350.41)
  graph(p, trueY, Y)
  guide(p, x0)

  const swap = E(t, 2331.12, 2332.36),
    last = E(t, 2334.08, 2335.41)
  const mm = [1 - swap, swap - last, last]
  for (let j = 0; j < 3; j++) {
    dots(p, j, 1, -3, 2, mm[j] * (1 - s))
    const f = u => mix(fit(j, 1)(u), fit(j, 5)(u), v)
    graph(p, f, R, 1, mm[j] * (1 - s) + v * 0.91, 4)
    dot(p, x0, f(x0), R, 9, v)
  }
  graph(p, u => mix(meanFit(1)(u), meanFit(5)(u), v), G, 1, s)
  measure(p, x0, trueY(x0), meanFit(1)(x0), Y, s * (1 - v))
  if (t < 2373.11) label('3 samples', 575, 77, 40, M, s)
  if (!carry) eq('Es pred end', 1401, 218, 64, t, 0, 1, 1 - E(t, 2372.97, 2373.2))
  const h = put('quad', 1401, 410, 62, t, 2341.47, 2346.83, 1 - v)
  put('shift', 1401, 594, 61, t, 2346.89, 2351.63, 1 - v)
  const line = put('pred', 1401, 469, 83, t, 2312.05, 2314.51, 1 - E(t, 2339.73, 2341.75))
  put('var', 1401, 495, 75, t, 2362.27, 2368.62, 1 - E(t, 2372.97, 2373.2))
  underlineSample(t)
}
function underlineSample(t) {
  mark({ x: 1401, y: 218, w: 397, h: 70 }, t, 2321.73, 2325.1)
  under({ x: 1401, y: 594, w: 414, h: 69 }, t, 2352.63, 2357.78, G)
}
function surrogate(t) {
  const p = figure(t)
  if (t >= 2373.82) axes(p)
  const q = E(t, 2400.38, 2406.82)
  const peak = E(t, 2422.44, 2426.19)
  const model = u => mix(meanFit(1)(u), meanFit(2)(u), q)
  const avg = u => mix(model(u), meanFit(5, 0.08)(u), peak)
  graph(p, trueY, Y)
  for (let i = 0; i < 3; i++) {
    graph(p, u => mix(mix(fit(i, 1)(u), fit(i, 2)(u), q), fit(i, 5, 0.08)(u), peak), R, 1, 0.76, 3)
  }
  graph(p, avg, G)
  if (t >= 2373.82) label('3 samples', 571, 74, 42, M)
  guide(p, x)
  measure(p, x, trueY(x), avg(x), Y)
  put('true', 1439, 236, 72, t, 0, 1, 1 - E(t, 2432.12, 2432.46))
  put('label3', 1439, 428, 61, t, 0, 1, 1 - E(t, 2432.12, 2432.46))
  const y = eq('bar eq Es pred end', 1439, 653, 60)
  mark({ x: 1439, y: 236, w: 253, h: 86 }, t, 2388.57, 2394.26, Y)
  under(bounds(y), t, 2415.83, 2420.28, G)
  label('Regularization', 1439, 804, 51, W, win(t, 2428.13, 2432.79))
}
function trade(t) {
  let a = row(final, 960, 135, 61)
  scope(1 - E(t, 2459.02, 2459.32), () => {
    a = resultLine(t, 960, 135, 61)
  })
  const z = E(t, 2448.24, 2452.51)
  variancePlot(t, 0, 0, z, true)
  enclose(a[6], t, 2436.69, 2445.31, R, 7, 13, 21)
  enclose(a[4], t, 2447.52, 2451.64, Y, 7, 13, 21)
  enclose(a[6], t, 2450.31, 2456.53, R, 7, 13, 21)
}
function table(t, omitLast = false) {
  const cols = ['Linear', 'Quadratic', 'Degree 5']
  const bias = ['large', 'small', ''],
    varn = ['lowish', 'low', 'high']
  const text = ['Bias', 'Variance']
  const xs = [670, 1114, 1549]
  for (let j = 0; j < 3; j++) {
    const p = frame(xs[j], 295, 345, 0.68)
    if (j !== 2 || !omitLast) {
      axes(p)
      graph(p, trueY, Y)
      for (let k = 0; k < 3; k++) graph(p, fit(k, [1, 2, 5][j]), R, 1, 0.89, 3.4)
    }
    label(cols[j], xs[j], 106, 50, W)
    if (j < 2) label(bias[j], xs[j], 599, 47, Y)
    else put('near', xs[j], 599, 58)
    label(varn[j], xs[j], 741, 47, R)
  }
  line(203, 502, 1723, 502, W, 3)
  for (let j = 0; j < 2; j++) label(text[j], 334, 599 + j * 142, 47, [Y, R][j])
}
function holdout(t) {
  const rise = E(t, 2474.63, 2477.27)
  const a = resultLine(t, 960, 372 - 230 * rise, 76 - 15 * rise)
  const mid = E(t, 2486.72, 2490.91)
  const leak = win(t, 2514.07, 2522.79, 0.87)
  const returnTo = E(t, 2537.31, 2540.16)
  enclose(bounds(a, 4), t, 2472.31, 2478.77, R, 9, 17, 27)
  label('Dev / holdout', 960, 539, 64, G, win(t, 2476.35, 2481.42))
  for (let j = 0; j < 3; j++) {
    const show = E(t, [2480.91, 2486.48, 2484.18][j], [2482.81, 2489.11, 2486.72][j])
    const xx = [mix(537, 433, mid), 960, mix(1383, 1487, mid)][j],
      col = [C, G, L][j]
    scope(show * (1 - E(returnTo, 0, 0.6)), () => {
      const p = frame(xx, 496, 390, 0.569)
      axes(p)
      for (const [u, v] of samples[j === 1 ? 2 : j === 2 ? 1 : 0]) dot(p, u, v, col, 6.5)
      if (j !== 2) graph(p, fit(0, 2), R, E(t, 2490.56, 2494.63))
      label(['Train', 'Dev / holdout', 'Test'][j], xx, 732, 48, col)
      if (j === 1) under({ x: xx, y: 732, w: 289, h: 49 }, t, 2495.01, 2503.11)
      if (j === 2) mark({ x: xx, y: 732, w: 142, h: 53 }, t, 2505.21, 2514.69)
    })
  }
  scope(leak, () => {
    const q = [
      [1490, 416],
      [1253, 235],
      [675, 263],
      [441, 424]
    ]
    const s = E(t, 2514.11, 2517.65)
    curve(q, R, 4, 1, s)
    tip(q, R, 15, 1, s)
  })
  label('Adaptive overfitting', 960, 825, 44, R, win(t, 2529.68, 2537.04))
  label('Regularization', 960, 542, 64, W, E(returnTo, 0.43, 1))
  enclose(a[6], t, 2537.72, 2542.26, R, 7, 13, 21)
  enclose(a[4], t, 2540.55, 2544.84, R, 7, 13, 21)
}
// Leave the expectation on screen, then move its three matching terms
// to the side as the fitted graph is brought back.
function expectation(t) {
  const src = avgLine(960, 228, 75),
    dst = row('Es pred end', 1401, 218, 64)
  const r = E(t, 2310.89, 2312.16),
    off = 1 - E(t, 2310.89, 2311.39)
  scope(off, () => longRun(t, true))
  render(src.slice(0, 2), 1, -2, -1, off)
  for (let j = 0; j < 3; j++) move(src[j + 2], dst[j], r)
  scope(E(t, 2311.51, 2312.16), () => quadratic(t, true))
}
// Reuse the axes, sample fits, and guide. The regularization path
// leads from the end of surrogate to the starting point of trade.
function returnToTrade(t) {
  const r = E(t, 2432.02, 2433.55)
  const off = 1 - E(t, 2432.02, 2432.59)
  label('3 samples', 571, 74, 42, M, off)
  put('true', 1439, 236, 72, t, 0, 1, off)
  put('label3', 1439, 428, 61, t, 0, 1, off)
  eq('bar eq Es pred end', 1439, 653, 60, t, 0, 1, off)
  label('Regularization', 1439, 804, 51, W, win(t, 2428.13, 2432.79))
  variancePlot(t, 0, 0, 0.08 * (1 - r), true, r)
  scope(E(t, 2432.93, 2433.55), () => resultLine(t, 960, 135, 61))
}
// The three degree-five fits move into the rightmost column of the
// comparison. The other two columns enter only after they have room.
function shrinkToColumn(t) {
  const r = E(t, 2459.32, 2460.94),
    leave = 1 - E(t, 2459.32, 2459.69)
  const p = frame(mix(581, 1549, r), mix(555, 295, r), mix(719, 345, r), mix(0.615, 0.68, r))
  scope(leave, () => {
    c.save()
    c.beginPath()
    c.rect(1030, 0, 890, 900)
    c.clip()
    trade(t)
    c.restore()
  })
  axes(p)
  graph(p, trueY, Y)
  for (let j = 0; j < 3; j++) graph(p, fit(j, 5, 0.08 * (1 - r)), R, 1, 0.89, 3.4)
  scope(leave, () => {
    const f = meanFit(5, 0.08 * (1 - r)),
      v = [0, 1, 2].map(j => fit(j, 5, 0.08 * (1 - r))(153))
    graph(p, f, G, 1, 1, 4.3)
    guide(p, 153, 0.96)
    for (const y of v) dot(p, 153, y, R, 8)
    dot(p, 153, f(153), G, 8)
    measure(p, 161, min(...v), max(...v), R)
  })
  scope(E(t, 2460.5, 2460.94), () => table(t, true))
}
// Clear the three plots first. Keep the bias/variance rows in view
// below the returning equation while its braces descend into place.
function leaveTable(t) {
  const a = E(t, 2467.91, 2468.43),
    b = E(t, 2468.72, 2469.33)
  scope(1 - a, () => {
    c.beginPath()
    c.rect(0, 0, 1920, 540)
    c.clip()
    table(t)
  })
  scope(1 - b, () => {
    c.beginPath()
    c.rect(0, 540, 1920, 370)
    c.clip()
    table(t)
  })
  scope(E(t, 2468.43, 2469.1), () => resultLine(t, 960, 288 + 84 * b, 76))
}
function draw(t) {
  if (t >= 2310.89 && t < 2312.16) return expectation(t)
  if (t >= 2432.02 && t < 2433.55) return returnToTrade(t)
  if (t >= 2459.21 && t < 2459.32) return trade(t)
  if (t >= 2459.32 && t < 2460.94) return shrinkToColumn(t)
  if (t >= 2467.91 && t < 2469.33) return leaveTable(t)
  if (t < 2069.29) per(t, 2022.17, 2070.11, average)
  if (t >= 2069.29 && t < 2148.54) {
    scope(1 - E(t, 2147.72, 2148.54), () => proof(t))
    if (t < 2069.7) under(bounds(avgLine(960, 213, 82)), t, 2065.77, 2069.7, G)
  }
  per(t, 2147.82, 2188.06, result)
  if ((t >= 2187.32 && t < 2188.06) || (t >= 2224.16 && t < 2224.93)) resultLine(t, 960, 136, 61, true)
  if (t >= 2224.16 && t < 2224.93) {
    const r = E(t, 2224.16, 2224.93)
    axes(frame(581 - 25 * r, 555 + 6 * r, 719 - 61 * r, 0.615 + 0.01 * r))
  }
  per(t, 2187.32, 2224.93, variance)
  per(t, 2224.16, 2270.99, clarify)
  per(t, 2270.14, 2312.16, longRun)
  per(t, 2311.37, 2373.82, quadratic)
  if (t >= 2373.11 && t < 2373.82) {
    const r = E(t, 2373.11, 2373.82)
    axes(figure(t))
    label('3 samples', 575 - 4 * r, 77 - 3 * r, 40 + 2 * r, M)
  }
  per(t, 2373.11, 2433.07, surrogate)
  per(t, 2432.38, 2459.98, trade)
  per(t, 2459.24, 2469.11, table)
  per(t, 2468.36, 2554, holdout)
}
module.exports = { init, draw }
