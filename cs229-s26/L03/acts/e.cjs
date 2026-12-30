'use strict'
// L03 Spring 2026, time in seconds of the original recording.
// Classification, logistic probability and likelihood, 2074.73–2682.62.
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
  arrow
} = require('../../core/stage.cjs')
const { PI, cos, sin, exp, min, max, abs } = Math
const V = '#FF685F',
  light = '#ABBDCA',
  amber = '#FFAE41'
const token = k => 'e3' + k
function glyph(k, x, y, s, t, a, d = 1, alpha = 1) {
  write(token(k), x, y, s, t, a, a + d, alpha)
}
function Eq(id, t, X, Y0, z, a = 1, start = 0, step = 0.26, duration = 0.93, draw = null) {
  const pos = {}
  for (const [j, [part]] of specs[id].entries()) {
    const key = token(id + ':' + part),
      m = book.get(key)
    let [u, v] = slot(key, X, Y0, z)
    if (id === 'log' && part === 'left') u -= 8 * win(t, 2564.61, 2571.57, 0.7)
    pos[part] = { x: u, y: v, w: m.w * z, h: m.h * z, key, size: z }
    const s = start + (id === 'log' && j > 6 ? j - 1 : j) * step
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
function inkLoop(x, y, rx, ry, a, b, n = 3.4, skew = 0) {
  // Let a rounded stroke clear superscripts without changing its pen clock.
  for (let i = 0; i <= 96; i++) {
    const r = a + ((b - a) * i) / 96,
      u = Math.cos(r),
      v = Math.sin(r)
    const k = (Math.abs(u) ** n + Math.abs(v) ** n) ** (-1 / n)
    c.lineTo(x + rx * u * k, y + ry * v * k + skew * u)
  }
}
// Pen onset → horizontal and vertical clearance, centre offset and curvature.
const loopRoom = {
  2303.24: [7, 12, 0, 0, 3.52],
  2307.79: [6, 13, -2, 0, 2.68],
  2473.08: [4, 16, 0, 0, 3.98],
  2520.35: [7, 12, 1, 0, 3.86],
  2565.59: [6, 15, 0, 0, 4],
  2566.45: [6, 12, -1, 0, 3.4],
  2578.05: [11, 21, -3, 0, 4],
  2577.45: [11, 21, 0, 0, 4]
}
function scribble(o, t, a, b, d = 0.66, color = V, ex = 21, ey = 17) {
  const q = E(t, a, a + d),
    r = 1 - E(t, b - 0.37, b)
  if (!q || !r) return
  c.beginPath()
  if (loopRoom[a]) {
    const [px, py, dx = 0, dy = 0, n = 3.28, skew = -2] = loopRoom[a]
    inkLoop(o.x + dx, o.y + dy, o.w / 2 + px, o.h / 2 + py, -1.19, -1.19 + 6.47 * q, n, skew)
  } else c.ellipse(o.x, o.y, o.w * 0.54 + ex, o.h * 0.55 + ey, -0.036, -1.19, -1.19 + 6.47 * q)
  stroke(color, 4.9, r)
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
const tan = '#FFAC40',
  red = '#FF6254'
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
function oval(x, y, u, v, k, r = 0) {
  c.beginPath()
  c.ellipse(x, y, u, v, r, 0, 2 * PI)
  c.fillStyle = k
  c.fill()
}
function pet(x, y, s, t, dog, newCat = false) {
  at(
    x,
    y,
    s,
    () => {
      const fur = dog ? '#D48245' : newCat ? '#92B5CE' : tan,
        cream = '#FFF0CA',
        deep = '#693B28'
      const gaze = 5 * Math.sin(0.79 * t) * (dog ? -1 : 1),
        blink = 1 - 0.95 * pulse((t + (dog ? 1 : 0)) % 3.7, 1.1, 0.18)
      if (dog) {
        for (let j of [-1, 1]) oval(95 * j, -7, 53, 114, deep, -0.32 * j + 0.05 * sin(t * 4))
      } else
        for (let j of [-1, 1]) {
          poly(fur, j * 101, -12, j * (106 + 8 * pulse(t % 4, 0, 0.6)), -135, j * 18, -69)
          poly(P, j * 89, -52, j * 93, -113, j * 45, -69)
        }
      oval(0, 0, 111, 96, fur)
      if (!dog)
        for (let j of [-1, 0, 1])
          poly(
            newCat ? '#344C6F' : '#D57314',
            j * 26 - 10,
            -87,
            j * 26 + 10,
            -87,
            j * 25,
            -48 + 8 * (j === 0)
          )
      if (dog) oval(-43, -19, 47, 55, cream)
      for (let j of [-1, 1]) {
        oval(j * 44, -12, 24, 31 * blink, W)
        oval(j * 42 + gaze, -12, 15, 23 * blink, K)
        if (blink > 0.5) disk(j * 42 + gaze + 5, -20, 5, W)
      }
      if (dog) oval(0, 64, 18, 24 + 6 * sin(t * 6), P)
      for (let j of [-1, 1]) oval(j * 21, 41, 33, 27, cream)
      if (!dog)
        for (let j of [1, -1])
          for (let k of [-1, 0, 1]) line(j * 62, 42 + k * 9, j * 157, 42 + k * 27, cream, 4)
      oval(0, 27, 17, 11, dog ? K : '#AE4456')
    },
    0.09 * sin(t * 0.91 + (dog ? 3 : 0))
  )
}
const x = 'x^{(i)}',
  y = 'y^{(i)}',
  theta = '\\theta',
  h = 'h_\\theta(',
  hx = h + 'x)',
  hi = h + x + ')'
const z = theta + '^T x',
  prod = '\\prod_{i=1}^n',
  sum = '\\sum_{i=1}^n',
  ll = 'L(' + theta + ')',
  logll = '\\ell(' + theta + ')'
const cases = k => [
  ['prob', 'P(y=', W],
  ['value', String(k), k ? V : B],
  ['given', '\\mid x;' + theta + ')', W],
  ['eq', '=', W],
  ['probability', (k ? '' : '1-') + hx, k ? V : B]
]
const specs = {
  data: [
    ['open', '\\{(', W],
    ['xx', x, C],
    ['comma', ',', W],
    ['yy', y, G],
    ['close', ')\\}_{i=1}^n', W]
  ],
  binary: [
    ['y', y, G],
    ['in', '\\in \\{', W],
    ['zero', '0', B],
    ['comma', ',', W],
    ['one', '1', V],
    ['close', '\\}', W]
  ],
  least: [
    ['sum', sum, Y],
    ['open', '\\big(', W],
    ['model', hi, C],
    ['minus', '-', W],
    ['target', y, G],
    ['close', '\\big)^2', W]
  ],
  bound: [
    ['h', hx, C],
    ['in', '\\in [', W],
    ['zero', '0', B],
    ['comma', ',', W],
    ['one', '1', V],
    ['close', ']', W]
  ],
  hyp: [
    ['h', hx, C],
    ['eq', '=', W],
    ['g', 'g', G],
    ['open', '(', W],
    ['score', z, Y],
    ['close', ')', W]
  ],
  sigmoid: [
    ['g', 'g(z)', G],
    ['eq', '=', W],
    ['sig', '\\frac{1}{1+e^{-z}}', W]
  ],
  pOne: cases(1),
  pZero: cases(0),
  like: [
    ['L', ll, C],
    ['eq', '=', W],
    ['joint', 'P(y\\mid X;' + theta + ')', W],
    ['eqb', '=', W],
    ['prod', prod, Y],
    ['term', 'p(' + y + '\\mid ' + x + ';' + theta + ')', W]
  ],
  sub: [
    ['eq', '=', W],
    ['prod', prod, Y],
    ['a', hi, V],
    ['u', '{}^{' + y + '}', P],
    ['b', '(1-' + hi + ')', B],
    ['v', '{}^{1-' + y + '}', L]
  ],
  log: [
    ['l', logll, G],
    ['eq', '=', W],
    ['log', '\\log', Y],
    ['L', ll, C],
    ['eqb', '=', W],
    ['sum', sum, Y],
    ['left', '\\big[', W],
    ['u', y, P],
    ['lg', '\\log', W],
    ['a', hi, V],
    ['plus', '+', W],
    ['v', '(1-' + y + ')', L],
    ['lgb', '\\log', W],
    ['b', '(1-' + hi + ')', B],
    ['right', '\\big]', W]
  ]
}
async function init() {
  for (const [id, parts] of Object.entries(specs))
    await prep(
      token(id),
      parts.map(([k, latex]) => '\\class{' + k + '}{' + latex + '}').join(''),
      Object.fromEntries(parts.map(([k, _, color]) => [k, color]))
    )
  for (const [k, s, col] of [
    ['class0', '0', B],
    ['class1', '1', V],
    ['x', 'x', C],
    ['z', 'z', Y],
    ['zero', '0', W],
    ['one', '1', W],
    ['half', '0.5', W],
    ['seven', '7', P],
    ['neg', '-40', P],
    ['question', '?', Y],
    ['small', '1.1', C],
    ['larger', '1.2', C],
    ['g', 'g', G],
    ['almost', '0.999', V],
    ['far', '100', Y],
    ['farz', z + '=100', Y],
    ['yzero', 'y=0', B],
    ['yone', 'y=1', V],
    ['termA', hi, V],
    ['termB', '1-' + hi, B],
    ['equals', '=', W],
    ['times', '\\cdot', W],
    ['ml', ll, C],
    ['final', logll, G],
    ['log', '\\log', Y],
    ['plus', '+', G],
    ['minus', '-', P],
    ['max', '\\max_{\\theta}' + logll, G],
    ['min', '\\min_{\\theta}(-' + logll + ')', Y],
    ['gradient', '\\nabla_{\\theta}' + logll, G],
    ['loss', '-\\ell', Y]
  ])
    await prep(token(k), s, col)
  for (let i = -6; i <= 6; i += 2) await prep(token('tick' + i), '' + i, W)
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
function opening(t) {
  const lift = E(t, 2089.26, 2091.84),
    scene = win(t, 2095.43, 2109.81, 1.56)
  const reveal = E(t, 2109.49, 2112.46),
    exit = 1 - E(t, 2123.73, 2126.13)
  const data = Eq(
    'data',
    t,
    960 - 422 * lift,
    438 - 220 * lift + 69 * reveal,
    121 - 30 * lift,
    exit,
    2074.81,
    0.56,
    1.9
  )
  const binary = Eq(
    'binary',
    t,
    960 + 392 * lift,
    438 - 220 * lift + 69 * reveal,
    94,
    exit,
    2090.76,
    0.42,
    1.13
  )
  under(data.xx, t, 2087.19, 2090.57, C)
  under(data.yy, t, 2090.8, 2093.95, G)
  if (scene) {
    const a = E(t, 2097.88, 2099.13)
    for (let j = 0; j < 2; j++) {
      const x = 960 + (j ? 425 : -425) * a
      scope(scene * (j ? 1 : a), () => {
        pet(x, 531, 1.13, t, !j)
        label(j ? 'Cat' : 'Not cat', x, 756, 55, j ? V : B)
        glyph(j ? 'class1' : 'class0', x + 171, 755, 63, t, 2101.68, 0.71)
      })
    }
  }
  Eq('least', t, 960, 618, 82, exit, 2111.76, 0.41, 1.63)
  glyph('question', 1551, 614, 94, t, 2114.02, 0.82, exit)
}
// The horizontal coordinates are measured in the lecture slide cropped
// from the 800 x 450 source to (100,101)..(700,356), in cache/e/plot2184.
// The lecturer tried 3 pen widths, then drew 5 blue and 5 red examples.
const neg = [250, 279, 302, 324, 338],
  pos = [371, 396, 424, 454, 477],
  tails = [61, 4, 14]
function fit(w) {
  const xs = neg.concat(pos),
    n = 10 + 3 * w,
    add = (a, b) => a + b
  const mu = (xs.reduce(add) + tails.reduce(add) * w) / n,
    nu = 5 / n
  const variance = xs.reduce((s, v) => s + v * v, 0) + w * tails.reduce((s, v) => s + v * v, 0) - n * mu * mu
  const slope = (pos.reduce(add) - n * mu * nu) / variance
  return { mu, nu, slope }
}
function sketch(t) {
  const inView = 1 - win(t, 2240.62, 2259.59, 1.98)
  if (!inView) return
  scope(inView, () => {
    const far = E(t, 2176.66, 2180.33)
    const X = q => mix(208 + (q - 101) * 3.46, 240 + q * 2.82, far)
    const base = 484 + 168 * E(t, 2142.32, 2145.75),
      Y0 = v => base - 353 * v
    const upright = E(t, 2144.16, 2144.95)
    const axis = E(t, 2122.24, 2125.07),
      one = E(t, 2145.46, 2146.88)
    const start = mix(X(101), X(-13), far),
      left = mix(X(215), start, E(t, 2154.66, 2158.18))
    line(start, base, mix(start, X(533), axis), base, light, 4.2, axis)
    line(left, Y0(1), mix(left, X(533), one), Y0(1), light, 4.2, one)
    const sep = E(t, 2155.91, 2159.41)
    const S = X(362 - 7.5 * sep)
    if (upright) {
      line(S, Y0(1) - 117, S, mix(Y0(1) - 117, base + 89, upright), sep > 0.55 ? Y : W, 4 + 2 * sep)
      label('Decision surface', S, 104, 47, Y, win(t, 2156.65, 2177.1, 1.41) + win(t, 2214.48, 2224.33, 1.51))
    }
    glyph('x', X(533) + 52, base, 57, t, 2125.38)
    glyph('class0', start - 56, base, 58, t, 2140.86)
    glyph('class1', left - 56, Y0(1), 58, t, 2151.35)
    const tick = win(t, 2125.45, 2139.62, 0.42)
    line(X(249) - 7, base - 17, X(249) + 7, base + 17, W, 3.8, tick)
    let radius = 67 * win(t, 2129.32, 2133.26, 0.32) + 5 * win(t, 2135.95, 2137.69, 0.24)
    if (radius > 0) disk(X(249), base, radius, B)
    // Red pen moves through the gap before the outlying points are added.
    if (t >= 2158.8 && t < 2166.68) {
      const ink = win(t, 2158.8, 2166.68, 0.57)
      for (let j = 0; j < 3; j++) {
        const p = E(t, 2158.8 + j * 1.04, 2159.68 + j * 1.04)
        const a = [X(335 + j * 2.25), base + 111],
          b = [X(369 + j * 2.25), Y0(1) - 102]
        if (j % 2) [a[0], a[1], b[0], b[1]] = [b[0], b[1], a[0], a[1]]
        line(...a, mix(a[0], b[0], p), mix(a[1], b[1], p), V, 4.2, p * ink)
      }
    }
    if (t > 2190.38) {
      const activate = E(t, 2192.61, 2195.63),
        repeat = win(t, 2200.52, 2205.86, 2.14)
      const w = activate * (1 - repeat)
      const { mu, nu, slope } = fit(w),
        end = E(t, 2190.6, 2192.47)
      const low = max(-12, mu + (-0.36 - nu) / slope),
        high = min(536, mu + (1.39 - nu) / slope)
      const v = u => Y0(nu + (u - mu) * slope)
      const endX = mix(low, high, end)
      line(X(low), v(low), X(endX), v(endX), G, 6, end)
      let mean = win(t, 2210.34, 2224.95, 1.24)
      if (mean) {
        disk(X(mu), Y0(nu), 13, Y, mean)
        ring(X(mu), Y0(nu), 23, Y, 3.4, mean)
        const xx = X(mu) - 379,
          yy = Y0(nu) - 62
        label('Center of mass', xx, yy - 43, 46, Y, mean)
        track(
          [
            [xx + 120, yy - 28],
            [xx + 195, yy - 28],
            [X(mu) - 71, Y0(nu) - 79],
            [X(mu) - 21, Y0(nu) - 24]
          ],
          t,
          2210.63,
          2224.9,
          1.04,
          Y,
          3.7
        )
      }
      const see = win(t, 2191, 2208.58, 0.81) + win(t, 2225.31, 2241.3, 1) + win(t, 2258.9, 2268.2, 0.96)
      label('Least squares', 631, 421, 49, G, see)
      const tx = X(302 - 73 * w),
        ty = v(302 - 73 * w)
      if (see)
        scope(see, () =>
          track(
            [
              [735, 447],
              [778, 495],
              [tx - 81, ty - 94],
              [tx - 12, ty - 24]
            ],
            t,
            2191.72,
            2269.38,
            1.24,
            G,
            3.6
          )
        )
    }
    for (let j = 0; j < 5; j++) {
      const b = E(t, 2139.11 + 0.54 * j, 2139.47 + 0.54 * j)
      const r = E(t, 2150.09 + 0.48 * j, 2150.49 + 0.48 * j)
      if (b) disk(X(neg[j]), base, b * 16, B)
      if (r) disk(X(pos[j]), Y0(1), r * 16, V)
    }
    for (let j = 0; j < 3; j++) {
      const b = E(t, 2180.47 + 0.83 * j, 2180.81 + 0.83 * j)
      const u = X(tails[j])
      if (!b) continue
      disk(u, base, b * (j === 2 ? 10 : 15), B)
      ring(u, base, 23, B, 3.8, win(t, 2236.29 + j * 0.16, 2240.72, 1.04))
    }
  })
}
function dimensions(t) {
  const p = win(t, 2241.11, 2258.93, 1.66)
  if (!p) return
  // Rotating view of radial distances. The rays are a geometric schematic,
  // not a sample or a 3-D simulation claimed to be high-dimensional data.
  scope(p, () => {
    const turn = 0.123 * (t - 2241.7)
    const center = 624
    const xy = (u, v, w) => [center + u * 314, 441 + (v * 0.86 + w * 0.47) * 314]
    const v = E(t, 2247.69, 2252.8)
    const points = []
    for (let i = 0; i < 116; i++) {
      const y = 1 - (i + 0.5) / 58,
        h = Math.sqrt(1 - y * y),
        j = turn + i * 2.399963
      const dist =
        i === 39 ? 0.79 + 0.197 * v : i === 58 ? 1.21 - 0.197 * v : 1 + 0.17 * sin(2.84 * i) * (1 - 0.96 * v)
      const x = cos(j) * h * dist,
        z = sin(j) * h * dist
      points.push([i, ...xy(x, y * dist, z), z * 0.86 - y * 0.47])
    }
    const origin = [center, 441]
    for (let i of [39, 58]) {
      const [_, x, y] = points[i],
        a = i === 39 ? 2247.23 : 2250.04
      const col = i === 39 ? Y : P,
        m = E(t, a, a + 1.13)
      if (m) line(...origin, mix(center, x, m), mix(441, y, m), col, 5, m)
    }
    disk(...origin, 10, W)
    for (let [i, x, y, z] of points.sort((a, b) => a[3] - b[3])) {
      const hot = i === 39 || i === 58
      disk(x, y, hot ? 14 : 7.9 + 3.1 * z, hot ? (i === 39 ? Y : P) : C, hot ? 1 : 0.71 + 0.23 * z)
    }
    for (let j = 0; j < 2; j++) {
      const a = E(t, 2247.23 + j * 2.81, 2248.68 + j * 2.81),
        x = 1116,
        y = 376 + j * 136,
        col = j ? P : Y
      const dist = j ? 1.21 - 0.197 * v : 0.79 + 0.197 * v
      label(j ? 'Farthest' : 'Nearest', x + 95, y - 56, 46, col, a)
      line(x, y, x + 375 * dist * a, y, col, 6, a)
      disk(x + 375 * dist * a, y, 10, col, a)
    }
  })
}
function clipOutput(t) {
  const enter = E(t, 2274.96, 2277.51),
    q = 1 - E(t, 2288.43, 2291.76)
  Eq(
    'bound',
    t,
    960,
    439 - 206 * enter * q,
    113,
    1 - E(t, 2294.03, 2296.13),
    2270.07,
    0.52,
    1.63,
    (key, m) => {
      if (key !== 'h' || t < 2294.03) return
      if (t < 2297.48) {
        const [x, y] = slot(token('hyp:h'), 960, 415, 103),
          p = E(t, 2294.03, 2296.5)
        tex(m.key, mix(m.x, x, p), mix(m.y, y, p), mix(113, 103, p))
      }
      return false
    }
  )
  if (enter)
    scope(q, () => {
      for (let j = 0; j < 2; j++) {
        const u = E(t, 2281.67 + j * 2.85, 2283.72 + j * 2.82)
        const y = 493 + 211 * j
        glyph(j ? 'neg' : 'seven', 960 - 271 * u, y, 97, t, 2277.86 + j * 6.59, 1.12)
        if (u) {
          arrow(1004 - 115 * u, y, 1004 + 88 * u, y, W, 4.7, u, 19)
          glyph(j ? 'class0' : 'class1', 1231, y, 98, t, 2283.16 + j * 2.21, 1.12)
        }
      }
    })
}
function monotone(t) {
  const show = win(t, 2314.04, 2338.99, 1.64)
  if (!show) return
  scope(show, () => {
    const x = 313,
      y = 742,
      w = 1242,
      h = 356
    const ink = E(t, 2314.3, 2315.98)
    arrow(x, y, x + (w + 44) * ink, y, light, 3, ink)
    arrow(x, y, x, y - (h + 38) * ink, light, 3, ink)
    const bad = win(t, 2322.16, 2332.96, 1.51)
    const u = E(t, 2316.36, 2319.88)
    const f = r => [x + 25 + (w - 31) * r, y - 36 - r * (h - 71) - 590 * r * (r - 0.5) * (r - 1)]
    trace(f, 115, u, G, 6, 1 - bad)
    if (bad) {
      const a = x + 458,
        b = a + 342
      const d = E(t, 2325.71, 2327.16)
      glyph('small', a, 820, 56, t, 2324.12, 0.72, bad)
      glyph('larger', b, 820, 56, t, 2325.64, 0.72, bad)
      dashed(a, y, a, y - h + 33, C, bad)
      dashed(b, y, b, y - 66, C, d * bad)
      disk(a, y - h + 33, 13, V, bad)
      disk(b, y - 66, 13, B, d * bad)
      glyph('class1', a - 66, y - h + 33, 58, t, 2327.31, 0.71, bad)
      label('False', b + 103, y - 66, 52, B, E(t, 2328.71, 2329.5) * bad)
      const q = E(t, 2327.15, 2329.52)
      if (q) arrow(a + 23, y - h + 48, mix(a + 23, b - 21, q), mix(y - h + 48, y - 81, q), V, 4, bad * q, 18)
    }
    glyph('z', 1672, y, 55, t, 2315.2)
    glyph('g', 239, y - h - 19, 59, t, 2315.73)
  })
}
function link(t) {
  const open = E(t, 2311.71, 2315.33),
    left = E(t, 2337.06, 2342.77)
  const hyp = Eq(
    'hyp',
    t,
    960 - 448 * left,
    415 - 263 * open,
    103 - 24 * open,
    1 - E(t, 2479.11, 2483.6),
    2295.95,
    0.46,
    1.53,
    k => k !== 'h' || t >= 2297.48
  )
  const whole = span(hyp.h, hyp.close)
  outline(whole, t, 2298.76, 2303.15, 0.91)
  under(hyp.score, t, 2301.68, 2311.82)
  scribble(hyp.score, t, 2303.24, 2308.45, 0.68, V, 13, 13)
  scribble(hyp.g, t, 2307.79, 2311.78, 0.62, V, 7, 9)
  const call = win(t, 2308.45, 2313.57, 1.24)
  label('Link function', hyp.g.x - 122, 654, 54, G, call)
  under({ x: hyp.g.x - 122, y: 654, w: 336, h: 56 }, t, 2310.67, 2313.34)
  if (t < 2339.1) monotone(t)
  if (t >= 2338) {
    Eq('sigmoid', t, 1411, 151, 77, 1 - E(t, 2479.09, 2483.69), 2340.61, 0.52, 1.48)
  }
  outline(whole, t, 2449.88, 2464.13, 0.79)
  under(hyp.score, t, 2454.35, 2464.08)
  scribble(hyp.score, t, 2473.08, 2475.37, 0.71, V, 10, 13)
  if (t > 2471) label('Logit', hyp.score.x, 273, 46, Y, win(t, 2472.73, 2478.94, 1.23))
}
const logistic = x => 1 / (1 + exp(-x))
function graph(t) {
  const a = win(t, 2340.78, 2483.32, 1.71)
  if (!a) return
  scope(a, () => {
    const split = E(t, 2392.45, 2396.71)
    const x = 341 - 165 * split,
      width = 1195 - 426 * split
    const floor = 746,
      ht = 404
    const shift = win(t, 2419.61, 2436.81, 2.47)
    const right = 6 + 2 * shift
    const X = v => x + ((v + 6) * width) / (right + 6),
      Y0 = v => floor - v * ht
    const axis = E(t, 2341.07, 2343.68)
    for (let y = 0; y <= 1; y += 0.5) {
      if (y) line(X(-6), Y0(y), X(right), Y0(y), light, y === 1 ? 2.8 : 2, axis * 0.56)
      glyph(['zero', 'half', 'one'][2 * y], x - 66, Y0(y), 45, t, 2342.34 + 0.66 * y, 0.84)
    }
    if (axis) {
      arrow(X(-6), floor, mix(x, x + width + 51, axis), floor, W, 3.5, axis, 14)
      arrow(X(0), floor + 18, X(0), mix(floor + 18, Y0(1) - 41, axis), W, 3.4, axis, 14)
    }
    for (let i = -6; i <= 6; i += 2) {
      const p = E(t, 2341.44 + 0.087 * (i + 6), 2342.19 + 0.087 * (i + 6))
      line(X(i), floor - 8, X(i), floor + 10, W, 3.5, p)
      if (i) line(X(i), floor - 8, X(i), Y0(1), light, 1.8, 0.43 * p)
      glyph('tick' + i, X(i), floor + 56, 41, t, 2341.86 + 0.087 * (i + 6), 0.7)
    }
    glyph('z', x + width + 88, floor, 52, t, 2342.92, 0.99)
    const f = v => [X(v), Y0(logistic(v))]
    trace(k => f(mix(-6, right, k)), 200, E(t, 2345.05, 2350.6), G, 7)
    trace(k => f(mix(-6, right, k)), 180, E(t, 2349.39, 2350.91), V, 4.1, win(t, 2349.74, 2354.68, 0.65))
    if (t > 2355.5 && t < 2365) {
      const step = win(t, 2355.67, 2363.93, 1.13)
      let q = E(t, 2355.91, 2356.64),
        v = E(t, 2357.21, 2357.89)
      line(X(-6), floor, X(-6 + 6 * q), floor, V, 7, step)
      line(X(0), Y0(1), X(6 * v), Y0(1), V, 7, step * v)
      for (let j of [0, 1]) {
        const p = step * E(t, 2356.46 + 0.83 * j, 2356.91 + 0.83 * j)
        disk(X(0), Y0(j), 11, j ? V : K, p)
        ring(X(0), Y0(j), 11, V, 4, p)
      }
      label('Step function', 1337, 434, 45, V, step * E(t, 2357.91, 2359.13))
    }
    if (t > 2372.32 && t < 2381.44) {
      const p = win(t, 2372.37, 2381.41, 1.09)
      for (let j = 0; j < 2; j++) {
        const x = j ? 1282 : 596,
          y = j ? 634 : 515
        const col = j ? P : Y
        const a = E(t, 2373.63 + 3.59 * j, 2374.86 + 3.59 * j) * p
        line(x - 135, y, x + 153, y, W, 2.6, 0.74 * a)
        line(x, y + 12, x, y - 131, W, 2.6, 0.74 * a)
        if (j) {
          line(x - 108, y - 110, x + 41, y, col, 5.3, a)
          line(x + 41, y, x + 132, y, col, 5.3, a)
        } else {
          line(x - 122, y, x, y, col, 5.3, a)
          line(x, y, x + 107, y - 104, col, 5.3, a)
        }
        label(j ? 'Hinge loss' : 'ReLU', x, y + 45, 41, col, a)
      }
    }
    if (t < 2396.5) label('Logistic regression', 1181, 620, 48, G, win(t, 2388.23, 2394.63, 1.18))
    if (!split) return
    const apply = win(t, 2398.38, 2447.54, 1.57)
    const sample =
      1.23 + E(t, 2416.57, 2422.66) * (Math.log(999) - 1.23) - E(t, 2429.24, 2434.73) * (Math.log(999) - 1.23)
    if (apply) {
      const [u, v] = f(sample)
      const p = E(t, 2398.32, 2401.52)
      const q = E(t, 2405.03, 2407.23)
      line(u, floor, u, mix(floor, v, p), V, 7, apply)
      line(u, Y0(1), u, mix(Y0(1), v, q), B, 7, apply * q)
      disk(u, v, 11, W, apply)
      dashed(X(0), v, u, v, V, apply)
      glyph('almost', x + width - 129, 280, 51, t, 2423.54, 1.32, win(t, 2423.41, 2429.86))
    }
    if (t > 2459 && t < 2464.22)
      trace(k => f(mix(-6, right, k)), 160, E(t, 2459.13, 2460.22), V, 4.4, win(t, 2459.13, 2464.2, 0.52))
    if (t > 2464 && t < 2472) {
      const a = win(t, 2464.32, 2471.74, 1.19)
      glyph('farz', 760, 613, 47, t, 2464.21, 1.29, a)
      track(
        [
          [689, 664],
          [754, 695],
          [884, 692],
          [984, 685]
        ],
        t,
        2466.12,
        2471.49,
        1.1,
        V,
        4.4
      )
    }
  })
}
function probabilities(t) {
  // These exact two lines travel from the right side of the sigmoid to the
  // Bernoulli product and remain above it while the class is substituted.
  const q = E(t, 2480.11, 2485.39),
    row = E(t, 2504.34, 2508.73)
  const y = 455 - 245 * q - 96 * row
  const u = 1444 - 484 * q
  for (let j = 0; j <= 1; j++) {
    const x = u + (j ? 393 : -393) * row
    const top = y + j * (181 - 49 * q) * (1 - E(row, 0.67, 1))
    const group = Eq(
      j ? 'pZero' : 'pOne',
      t,
      x,
      top,
      57 + 8 * q - 14 * row,
      1 - E(t, 2552.71, 2555.19),
      2397.11 + 5.35 * j,
      0.43,
      1.27
    )
    const rect = span(group.prob, group.probability)
    outline(rect, t, j ? 2405.28 : 2401.16, 2409.74, 0.54)
    if (t < 2448) {
      under(group.probability, t, j ? 2429.57 : 2414.21, j ? 2436.26 : 2428.37, j ? B : V)
    }
  }
}
function alternate(t, sub) {
  const q = win(t, 2535.26, 2553.74, 1.28)
  if (!q) return
  const v = E(t, 2544.73, 2546.89)
  // When a factor's exponent is zero, make it shrink to 1. Its partner
  // stays visible. Swap the roles for the second substitution.
  for (let j of [0, 1]) {
    const x = j ? 1267 : 774,
      appear = E(t, 2535.32 + 0.13 * j, 2536.81 + 0.13 * j)
    const active = j ? v : 1 - v
    const y = 767

    const source = j ? sub.b : sub.a
    let lift = E(t, 2536.54, 2539.49)
    const z = mix(source.size, 53, appear)
    glyph(
      j ? 'termB' : 'termA',
      mix(source.x, x, lift),
      mix(source.y, y, lift),
      z,
      t,
      2535.12,
      0.75,
      E(active, 0.49, 1) * E(lift, 0.31, 0.82) * q
    )
    glyph('one', x, y, 66, t, 2537.02, 0.9, (1 - E(active, 0, 0.5)) * q)
  }
  glyph('times', 1003, 767, 62, t, 2537.55, 0.78, q)
  glyph('yone', 408, 767, 58, t, 2538.89, 1.15, (1 - E(t, 2544.73, 2545.55)) * q)
  glyph('yzero', 408, 767, 58, t, 2545.19, 1.34, v * q)
  const arrowAlpha = E(t, 2539.31, 2540.57)
  arrow(532, 767, 610, 767, W, 3.3, arrowAlpha * q)
}
function probabilityProduct(t) {
  const row = E(t, 2505.66, 2509.11)
  const shift = E(t, 2553.09, 2556.52)
  const exit = 1 - E(t, 2588.04, 2590.85)
  const like = Eq(
    'like',
    t,
    960,
    586 - 263 * row - 182 * shift,
    78 - 16 * row - 3 * shift,
    exit,
    2484.63,
    0.77,
    1.34
  )
  outline(span(like.L, like.prod, like.term), t, 2490.16, 2494.9, 1.05)
  outline(span(like.prod, like.term), t, 2499.21, 2503.72, 0.74)
  outline(span(like.prod, like.term), t, 2506.16, 2509.52, 0.73)
  if (t < 2508) return
  const sub = Eq('sub', t, 960, 558 - 174 * shift, 67 - 6 * shift, exit, 2508.78, 0.47, 1.39)
  scribble(sub.u, t, 2520.35, 2525.06, 0.74, V, 10, 12)
  const a = span(sub.a, sub.u),
    b = span(sub.b, sub.v)
  outline(b, t, 2524.76, 2535.39, 0.72, V, 8, 17)
  outline(a, t, 2527.1, 2535.39, 0.76, V, 8, 17)
  glyph('yone', a.x, 766, 59, t, 2528.21, 1.75, 1 - E(t, 2534.37, 2535.38))
  glyph('yzero', b.x, 766, 59, t, 2530.7, 1.09, 1 - E(t, 2534.37, 2535.38))
  if (t < 2554) alternate(t, sub)
  if (t < 2555) return
  scribble(like.prod, t, 2578.05, 2586.32, 0.72, V, 14, 13)
  return { sub, like }
}
function logarithm(t, source) {
  const up = E(t, 2589.45, 2593.02),
    rescale = 1 + 0.095 * up
  const y = 674 - 437 * up
  const final = Eq('log', t, 960, y, 50 * rescale, 1, 2555.21, 0.33, 1.72, (key, dst) => {
    // Each copied term matches a term on the product line. Moving the two
    // exponents into the baseline is the key operation between these lines.
    if (!['u', 'v', 'a', 'b'].includes(key) || t >= 2564) return
    const origin = source.sub[key],
      a = key === 'u' ? 2557.16 : key === 'a' ? 2558.04 : key === 'v' ? 2559.18 : 2560.32
    const r = E(t, a, a + 2.06)
    const power = key === 'u' || key === 'v'
    const u = mix(origin.x, dst.x, E(r, 0, 0.86)),
      v = mix(origin.y, dst.y, r) + sin(PI * r) * (power ? 38 : -19)
    tex(dst.key, u, v, mix((origin.h / dst.h) * dst.size, dst.size, r), E(r, power ? 0.19 : 0.285, 0.63))
    return false
  })
  outline(span(final.l, final.sum, final.right), t, 2562.69, 2570.94, 1.12, V, 27, 23)
  scribble(final.u, t, 2565.59, 2570.87, 0.6, V, 8, 11)
  scribble(final.v, t, 2566.45, 2570.91, 0.63, V, 7, 11)
  scribble(final.sum, t, 2577.45, 2586.19, 0.64, V, 13, 14)
  outline(span(final.left, final.right), t, 2582.21, 2586.39, 0.87, V, 8, 18)
  if (t >= 2590.61 && t < 2602.63)
    glyph('gradient', 960, 591, 112, t, 2591.22, 2.27, 1 - E(t, 2599.21, 2602.39))
  if (t > 2601.23) solve(t, final)
}
// The log is increasing. Only the objective passed to descent changes sign.
function descent(t, x, y, size, start, end, alpha = 1) {
  label('SGD on', x, y + size * 0.105, size, G, E(t, start, end) * alpha, { align: 'left' })
  glyph('loss', x + 4.39 * size, y, 1.36 * size, t, start + 0.24, end - start - 0.21, alpha)
}
function solve(t, final) {
  const story = win(t, 2615.12, 2648.94, 1.56)

  const early = 1 - E(t, 2613.96, 2615.82)
  if (early) {
    glyph('max', 528, 593, 83, t, 2604.89, 1.34, early)
    scope(early, () =>
      track(
        [
          [722, 590],
          [791, 590],
          [797, 590],
          [850, 590]
        ],
        t,
        2605.73,
        2616.71,
        1.11,
        Y,
        4.6
      )
    )
    glyph('gradient', 1061, 584, 73, t, 2606.47, 1.3, early)
    under({ x: 1061, y: 584, h: 83, w: 257 }, t, 2607.09, 2611.37)
    scope(early, () =>
      track(
        [
          [1258, 590],
          [1318, 590],
          [1347, 590],
          [1410, 590]
        ],
        t,
        2607.42,
        2616.77,
        1.15,
        Y,
        4.5
      )
    )
    descent(t, 1454, 590, 61, 2608.21, 2609.39, early)
  }
  if (story) {
    const x = 377,
      y = 559
    scope(story, () => {
      glyph('ml', x, y, 107, t, 2615.13)
      glyph('log', x + 268, y - 98, 63, t, 2617.56, 0.85)
      track(
        [
          [x + 160, y],
          [x + 214, y],
          [x + 277, y],
          [x + 371, y]
        ],
        t,
        2617.37,
        2651,
        1.04,
        Y
      )
      glyph('final', x + 532, y, 107, t, 2618.34, 1.41)
      track(
        [
          [1071, y],
          [1124, y],
          [1174, y],
          [1242, y]
        ],
        t,
        2621.44,
        2651,
        1.05,
        Y
      )
      descent(t, 1301, y, 70, 2622.26, 2623.66)
      under({ x, y, w: 170, h: 111 }, t, 2631.37, 2636.72, C)
      under({ x: x + 268, y: y - 98, w: 90, h: 72 }, t, 2636.32, 2640.42, Y)
      under(final.sum, t, 2641.5, 2648.45, Y)
      brace(960, 688, 486, 41, G, win(t, 2642.16, 2649.62, 1.3))
      label('Minibatch', 960, 794, 53, G, win(t, 2645.29, 2649.2, 0.73))
    })
  }
  const down = E(t, 2668.83, 2672.34)
  const ready = E(t, 2648.33, 2652.18)
  const p = 960 - 435 * down
  const y = 526
  if (ready) {
    // Only the sign is discussed here. The next scene supplies the actual
    // update, exactly when it appears on the projected slide.
    glyph('max', p, y, 84, t, 2648.61, 1.22)
    const v = E(t, 2666.64, 2667.98)
    const sx = p - 251,
      sy = 721
    const minus = E(t, 2665.43, 2666.58)
    if (minus) line(sx - 31, sy, sx - 31 + 62 * minus, sy, G, 5.5)
    if (v) line(sx, sy - 31, sx, sy - 31 + 62 * v, G, 5.5)
    label('Gradient ascent', p, 726, 53, G, E(t, 2657.23, 2659.37))
    if (down) {
      line(960, 445, 960, 765, light, 3.5, E(t, 2670.59, 2671.95))
      glyph('min', 1382, y, 79, t, 2669.12, 1.92)
      glyph('minus', 1111, 721, 85, t, 2670.65, 0.86)
      label('Gradient descent', 1382, 726, 53, Y, down)
    }
  }
}
function draw(t) {
  if (t < 2126.13) opening(t)
  if (t > 2122.23 && t < 2272.31)
    scope(1 - E(t, 2268.84, 2272.29), () => {
      sketch(t)
      dimensions(t)
    })
  if (t >= 2269.51 && t < 2297.93) clipOutput(t)
  if (t >= 2295.85 && t < 2484.45) {
    link(t)
    graph(t)
  }
  if (t >= 2397 && t < 2556.49) probabilities(t)
  if (t >= 2484.48) {
    let s = t < 2602.91 ? probabilityProduct(t) : null
    if (t >= 2555) logarithm(t, s)
  }
}
module.exports = { init, draw }
