'use strict'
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
  arrow,
  PI,
  cos,
  sin,
  exp,
  min,
  max,
  abs,
  V,
  light,
  amber,
  token,
  glyph,
  Eq,
  span,
  scribble,
  under,
  track,
  dashed,
  trace,
  at,
  poly,
  outline,
  init: load,
  get,
  ink,
  layout,
  row,
  move,
  pen,
  unitIcon,
  single
} = require('./neurons.cjs')
const init = () =>
  load(
    {
      batch: [T`\frac1{|B|}\sum_{j=1}^{|B|}`, W],
      all: ['\\frac1n\\sum_{j=1}^n', W],
      grad: ['\\nabla', amber],
      ji: ['J^{(j)}', P],
      th: ['(\\theta)', Y],
      q1: ['Q_1', W],
      q2: ['Q_2', W],
      qm: ['?', W],
      eta: ['\\eta', W],
      hb: ['\\bar h_\\theta(\\cdot)', B],
      hd: ['h_\\theta(\\cdot)', B],
      arr: ['\\leftarrow', W],
      t: ['t', C],
      tn: ['[t]_+', B],
      max: ['\\max', W],
      ct: ['c', G],
      r1: ['\\operatorname{ReLU}(t)', B],
      lb: ['\\{', W],
      rb: ['\\}', W]
    },
    {
      house: [
        ['op', '\\max\\{', B],
        ['w', 'w', Y],
        ['x', 'x', C],
        ['p', '+', W],
        ['b', 'b', L],
        ['z', ',0\\}', B],
        ['pc', '+', W],
        ['ct', 'c', G]
      ],
      relu: [
        ['op', '\\operatorname{ReLU}(', B],
        ['w', 'w', Y],
        ['x', 'x', C],
        ['p', '+', W],
        ['b', 'b', L],
        ['r', ')', B],
        ['pc', '+', W],
        ['ct', 'c', G]
      ],
      relt: [
        ['op', '\\operatorname{ReLU}(', B],
        ['x', 't', C],
        ['r', ')', B],
        ['pc', '+', W],
        ['ct', 'c', G]
      ],
      maxt: [
        ['op', '\\max\\{', B],
        ['t', 't', C],
        ['z', ',0\\}', B]
      ]
    }
  )
// Keep h, the summation sign, numerator and lower limit on the page.
// Changes are confined to the bar accent and the two sample counts.
function substitute(o, k, dy, p) {
  const { book } = require('../../core/stage.cjs'),
    { drawWrite } = require('../../core/write.cjs')
  const a = book.get(token(o.key)),
    b = book.get(token(k)),
    s = o.size
  const outgoing = g => g.code === '7C' || g.code === '1D435'
  const incoming = g => g.code === '1D45B' || g.code === 'AF'
  const fixed = a.shapes.filter(g => !outgoing(g))
  const shapes = b.shapes
    .filter(g => !incoming(g))
    .map((g, i) => {
      const h = fixed[i]
      if (g.code !== h.code) throw Error(k)
      const X = (a.scale * h.X + b.ox - a.ox) / b.scale,
        Y = (a.scale * h.Y + b.oy - a.oy - dy / s) / b.scale
      return {
        ...g,
        X: mix(X, g.X, p),
        Y: mix(Y, g.Y, p),
        bar: g.bar && g.bar.map((v, j) => mix(h.bar[j], v, p))
      }
    })
  const draw = (m, shapes, y, alpha) => drawWrite(c, { ...m, shapes }, o.x, y, s, 1, alpha)
  draw(b, shapes, o.y + dy, 1)
  if (p < 0.44) draw(a, a.shapes.filter(outgoing), o.y, 1 - E(p, 0, 0.44))
  if (p > 0.44) draw(b, b.shapes.filter(incoming), o.y + dy, E(p, 0.44, 1))
}
function questions(t) {
  const rise = E(t, 2120, 2125),
    q = E(t, 2179, 2181.5),
    r = E(t, 2150, 2152)
  const state = layout(
    960,
    mix(428, 174, rise),
    mix(98, 80, rise),
    'theta arr theta minus eta batch grad ji th',
    0.14
  )
  scope(1 - q, () => {
    for (let [i, o] of state.entries()) {
      const u = win(t, 2164.21, 2166.1, 0.42)
      if (i === 5 && u > 0 && u < 1) substitute(o, 'all', 0, u)
      else if (i === 5 && u === 1) glyph('all', o.x, o.y, o.size, t, 0, 1)
      else ink(o, t)
    }
    const one = span(...state.slice(6))
    under(one, t, 2158.51, 2165.06, amber)
    under(span(...state.slice(5)), t, 2165, 2172, amber)
    pen(399, 322, 1521, 322, t, 2123.45, 0.99, light, 3)
  })
  const a = layout(mix(878, 960, q), mix(463, 410, q), mix(93, 138, q), 'q1 hd qm', 0.69)
  ink(a[0], t, 2125.1, 1.4, 1 - q)
  let bar = win(t, 2134, 2147.82, 0.71)
  if (bar > 0 && bar < 1) substitute(a[1], 'hb', -7, bar)
  else if (bar === 1) glyph('hb', a[1].x, a[1].y - 7, a[1].size, t, 2134, 0.65)
  else ink(a[1], t, 2127.5, 1.65)
  ink(a[2], t, 2129.31, 0.6)
  under(a[1], t, 2147.92, 2150.32, B)
  scope(r * (1 - q), () => {
    let b = layout(1049, 675, 93, 'q2 grad ji th qm', 0.2)
    ink({ ...b[0], x: a[0].x }, t, 2150.36, 1.25)
    b.slice(1).forEach((o, i) => ink(o, t, 2155.42 + 1.29 * i, 1.29))
    under(span(...b.slice(1, -1)), t, 2172, 2179.42, amber)
    label('backpropagation', 1098, 814, 56, amber, win(t, 2172.4, 2175.73, 0.54))
    label('automatic differentiation', 1098, 814, 56, amber, E(t, 2175.73, 2176.12))
  })
  label('vision', 960, 639, 64, C, win(t, 2185, 2190.7))
  label('Transformers', 960, 639, 64, Y, win(t, 2195.25, 2199.5))
  label('neural networks', 960, 639, 64, B, E(t, 2204.9, 2205.88))
}
// The nine crosses are picked from the board at 2245 s. No axis units
// or unseen observations. The graphic on the right follows the extra sketch at 2318.
const pts = [
  [31, 25],
  [55, 24],
  [74, 24],
  [88, 24],
  [112, 59],
  [133, 88],
  [152, 111],
  [171, 121],
  [187, 153]
]
function houseGraph(t, x, y, s) {
  at(x, y, s, () => {
    pen(0, 0, 0, -587, t, 2221.14, 1.13, light, 4.5, 21)
    pen(0, 0, 898, 0, t, 2222.24, 1, light, 4.5, 21)
    label('size', 956, 0, 56, C, E(t, 2224.4, 2225.6))
    const r = E(t, 2231.5, 2234.55)
    label('price', -37, -551, 56, G, E(t, 2226.22, 2227.5), { align: 'right' })
    label('house', -37, -618, 56, G, r, { align: 'right' })
    function graph(h, k, m, u, a, d, col, f = 1) {
      trace(p => [p * u * 4, -(h + max(0, p * u - k) * m) * 3.52], 145, E(t, a, a + d), col, 8, f)
    }
    const lin = win(t, 2253.17, 2259.75)
    pen(5, 43, 799, -473, t, 2253.71, 1.17, Y, 6, 0, lin)
    if (lin) for (const [u, v] of pts) dashed(u * 4, -v * 3.52, u * 4, 46 - 2.6 * u, Y, lin)
    graph(24, 84, 1.22, 195, 2259.03, 2.34, B)
    const keep = 1 - E(t, 2289.5, 2291.5)
    graph(45, 140, 0.92, 211, 2268.19, 1.63, B, keep)
    graph(82, 74, 1.05, 130, 2270, 0.97, B, keep)
    for (let [i, [u, v]] of pts.entries()) {
      const p = 2240.16 + i * 0.35
      at(4 * u, -3.52 * v, 1, () => {
        for (const dir of [-1, 1]) {
          pen(-11, -11 * dir, 11, 11 * dir, t, p + (0.13 * (dir + 1)) / 2, 0.16, K, 12)
          pen(-11, -11 * dir, 11, 11 * dir, t, p + (0.13 * (dir + 1)) / 2, 0.16, W, 6.6)
        }
      })
    }
  })
}
function housing(t) {
  const aside = E(t, 2281, 2286),
    r = E(t, 2343, 2348)
  scope(1 - r, () => houseGraph(t, mix(564, 212, aside), mix(747, 732, aside), mix(1.01, 0.79, aside)))
  const x = mix(1423, 960, r),
    y = mix(251, 174, r),
    size = mix(68, 94, r)
  const z = Eq('house', t, x, y, size, 1, 0, 0, 1, (k, o) => {
    let m = {
      op: 2291.61,
      w: 2295.57,
      x: 2296.53,
      p: 2297.08,
      b: 2297.55,
      z: 2300.53,
      pc: 2310.81,
      ct: 2311.54
    }[k]
    write(o.key, o.x, o.y, o.size, t, m, m + (k === 'op' ? 1.97 : k === 'z' ? 1.53 : 0.71), 1)
    return false
  })
  under(span(z.w, z.x, z.p, z.b), t, 2298.2, 2302, Y)
  under(span(z.op, z.w, z.x, z.p, z.b, z.z), t, 2320.51, 2323.41, B)
  under(span(z.pc, z.ct), t, 2323.48, 2329.76, G)
  const lift = E(t, 2323, 2325.21) - 1.56 * E(t, 2326.72, 2329.25) + 0.56 * E(t, 2329.46, 2331.63)
  scope(1 - r, () => {
    pen(1111, 662, 1728, 662, t, 2315.13, 0.78, light, 3.7, 17)
    pen(1181, 712, 1181, 340, t, 2315.75, 0.7, light, 3.7, 17)
    const off = lift * 82
    if (abs(off) > 1) dashed(1349, 662, 1630, 391, B, min(1, abs(off) / 35))
    const cut = E(t, 2330.4, 2332)
    pen(1349, 662 - off, 1630, 391 - off, t, 2316.34, 1.25, B, 8)
    pen(1349, 662 - off, 1117, 662 - off, t, 2317.62, 0.6, B, 8)
    pen(1349, 662, 1161 + 188 * cut, 843 - 181 * cut, t, 2329.57, 0.69, V, 5, 0, 1 - cut)
    if (abs(off) > 14) arrow(1291, 662, 1291, 662 - off, G, 4, 0.98, 14)
    glyph('zero', 1090, 707, 44, t, 2318, 0.62)
  })
}
function roof(t) {
  const q = E(t, 2220, 2224)
  at(mix(960, 342, q), mix(397, 365, q), mix(2.12, 0.75, q), () => {
    const p = [
      [-122, 5],
      [0, -96],
      [62, -43],
      [62, -73],
      [86, -73],
      [86, -23],
      [122, 5],
      [99, 5],
      [99, 92],
      [18, 92],
      [18, 30],
      [-18, 30],
      [-18, 92],
      [-99, 92],
      [-99, 5],
      [-122, 5]
    ]
    for (let i = 1; i < p.length; i++)
      pen(...p[i - 1], ...p[i], t, 2212.53 + i * 0.149, 0.24, i > 6 ? C : W, 4.2)
    for (let x of [-56, 56]) {
      let r = E(t, 2215 + x * 0.005, 2215.7 + x * 0.005)
      box(x - 13, 14, 26, 26, Y, r)
      line(x - 13, 27, x + 13, 27, K, 2)
      line(x, 14, x, 40, K, 2)
    }
  })
}
function chart(t) {
  const into = E(t, 2389.53, 2392.8),
    back = E(t, 2417.88, 2419.98)
  const shift = into - back
  const a = E(t, 2493, 2494.6)
  scope(1 - a, () => {
    const x = mix(932, 498, shift),
      y = mix(738, 600, shift)
    at(x, y, 1 - 0.14 * shift, () => {
      function math(key, a, b, s, t, u, d = 1, v = 1) {
        at(-300, -500, 1, () => glyph(key, a + 300, b + 500, s, t, u, d, v))
      }
      const n = E(t, 2444, 2448),
        d = E(t, 2450.73, 2452.73),
        e = E(t, 2454.79, 2457),
        f = win(t, 2442, 2460)
      pen(-465, 0, 526, 0, t, 2376.42, 1.6, light, 4, 19)
      pen(0, 90, 0, -430, t, 2375.8, 1.35, light, 4, 19)
      math('t', 572, 0, 60, t, 2378.3)
      const r = win(t, 2410.14, 2416.38, 1.02)
      pen(0, 0, 400, -400, t, 2379.44, 1.57, B, 9)
      pen(0, 0, -441 + 150 * r, 291 * r, t, 2381.61, 1.6, B, 9)
      const slope = win(t, 2384.16, 2389, 0.47)
      dashed(126, -126, 318, -126, Y, slope, 4)
      dashed(318, -126, 318, -318, Y, slope, 4)
      math('one', 218, -89, 47, t, 2385.1, 0.55, slope)
      math('one', 354, -226, 47, t, 2386.13, 0.55, slope)
      if (f) {
        const u = -278 + 491 * n - 422 * d + 514 * e,
          h = -max(0, u)
        math('zero', -27, 46, 45, t, 2442, 0.74, f)
        dashed(u, 4, u, h, G, f, 3.8)
        disk(u, h, 13, G, f)
        ring(u, h, 13, W, 2.5, f)
        label('threshold', -152, -101, 47, W, f)
        track(
          [
            [-98, -72],
            [-78, -48],
            [-59, -36],
            [-25, -22]
          ],
          t,
          2444,
          2460,
          0.77,
          W,
          3.2
        )
      }
      let sig = win(t, 2468.42, 2489.23, 1.1)
      trace(
        p => {
          const u = p * 884 - 442
          return [u, -122 / (1 + exp(-u / 122))]
        },
        166,
        E(t, 2469, 2470.81),
        L,
        7,
        sig
      )
      label('sigmoid', -247, -151, 58, L, sig)
    })
  })
}
function activation(t) {
  const i = E(t, 2350, 2353),
    j = E(t, 2372, 2374.5),
    m = E(t, 2389.53, 2392.8),
    n = E(t, 2417.88, 2419.98)
  const right = E(t, 2494.6, 2496.1)
  const h = Eq(
    'house',
    t,
    mix(960, 1406, m),
    mix(mix(174, 563, i), 299, m),
    mix(mix(94, 88, i), 74, m),
    1 - j + E(t, 2392.22, 2393.23) - E(t, 2416.9, 2417.87)
  )
  const u = E(t, 2361, 2363.5)
  const level = mix(305, 139, j)
  const lhs = layout(960, level, 91, 'maxt eq r1', 0.31)
  scope((1 - m + n) * (1 - right), () => {
    const q = Eq('maxt', t, mix(960, lhs[0].x, u), level, 91, 1, 2353.56, 1.36, 1.79)
    ink(lhs[1], t, 2362.9, 0.6)
    glyph('tn', lhs[2].x, level, 91, t, 2363.39, 1.52, 1 - E(t, 2366, 2367.38))
    ink(lhs[2], t, 2368.36, 3.47)
    label('rectified linear unit', 960, 242, 49, B, win(t, 2374.25, 2377.47))
    label('activation function', 960, 243, 51, B, win(t, 2419, 2441.84))
    under(lhs[2], t, 2480.49, 2488.61, B)
  })
  const affine = span(h.w, h.x, h.p, h.b)
  under({ ...affine, w: affine.w - 11, y: affine.y + 11 }, t, 2348.89, 2356.71, C)
  chart(t)
  track(
    [
      [1431, 380],
      [1460, 420],
      [1437, 470],
      [1412, 495]
    ],
    t,
    2391.31,
    2418.25,
    1.07,
    light
  )
  Eq('relt', t, 1406, 589, 74, 1 - E(t, 2399.93, 2401.95), 2393, 0.79, 1.13)
  const k = Eq(
    'relu',
    t,
    mix(1406, 960, right),
    mix(589, 392, right),
    mix(74, 123, right),
    1 - E(t, 2416.88, 2417.85) + right,
    2402.65,
    0.638,
    0.99
  )
  under(span(k.w, k.x, k.p, k.b), t, 2410.22, 2413.65, Y)
  under(k.op, t, 2413.65, 2417.2, B)
  under(k.x, t, 2500, 2503.36, C)
  for (let [j, o] of [k.w, k.b, k.ct].entries()) under(o, t, 2503.4 + j * 0.44, 2506.5, [Y, L, G][j], 0.4)
  scope(right, () => {
    let z = E(t, 2510.92, 2515.68),
      more = win(t, 2515.45, 2524.77, 1.36)
    const X = mix(548, 358, more),
      R = mix(1314, 1560, more)
    glyph('x', X, 650, 90, t, 2498.54, 0.91, 1 - E(z, 0.19, 0.54) + E(t, 2525.91, 2526.62))
    glyph('rd', X, 650, 86, t, 2510.92, 0.91, E(z, 0.44, 0.77) * (1 - E(t, 2525.33, 2526.15)))
    pen(X + 102, 650, 864 - more * 214, 650, t, 2499.6, 0.8, C, 5, 18)
    for (let j = 0; j <= 2; j++) {
      let x = 960 + (j - 1) * 214 * more
      if (j === 1 || more > 0.7)
        unitIcon(x, 650, 81, t, j === 1 ? 2500.2 : 2516.35 + j * 0.43, B, j === 1 ? 1 : E(more, 0.7, 1))
      if (j > 0 && more > 0.9)
        arrow(
          x - 125,
          650,
          x - 89,
          650,
          B,
          4,
          E(more, 0.9, 1) * E(t, 2516.59 + j * 0.43, 2517.01 + j * 0.43),
          15
        )
    }
    pen(1055 + 214 * more, 650, R - 75, 650, t, 2501, 0.73, B, 5, 18)
    glyph('rr', R, 650, 88, t, 2501.67)
    under(k.x, t, 2527.61, 2531.63, C)
  })
}
function vector(t) {
  const q = E(t, 2566.64, 2568.3),
    r = E(t, 2585, 2586.44)
  scope(1 - r, () => {
    const x = mix(960, 388, q),
      size = mix(99, 80, q)
    let a = row(t, x, mix(215, 191, q), size, 'x inD', 2534.5, 0.75, 1.13)
    row(t, x, 408, size, 'w inD', 2545.33, 0.68, 1.36)
    row(t, x, 643, size, 'b inR', 2562.12, 0.63, 1.09)
    label('weight vector', x, 517, 51, Y, E(t, 2550.65, 2553.59))
    label('bias', x, 752, 51, L, E(t, 2565.24, 2566.83))
    under(span(...a), t, 2542.66, 2544.86, C)
  })
  single(t)
}
function draw(t) {
  scope(1 - E(t, 2211.9, 2213.81), () => questions(t))
  scope(1 - E(t, 2225, 2228), () => roof(t))
  if (t > 2220 && t < 2348.001) housing(t)
  if (t > 2348) scope(1 * (1 - E(t, 2533.65, 2536.17)), () => activation(t))
  if (t > 2533.72) vector(t)
}
module.exports = { init, draw }
