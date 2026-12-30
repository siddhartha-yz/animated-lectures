'use strict'
// L02, Spring 2026. Absolute classroom clock.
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
  tex,
  book,
  slot,
  scope,
  stroke,
  disk,
  line,
  grad,
  ring,
  node,
  path,
  bez,
  curve,
  beam,
  tip,
  brace,
  write,
  label,
  box,
  arrow
} = require('../../core/stage.cjs')
const { Path2D } = require('@napi-rs/canvas')
const { cos, sin, abs, min, max, PI } = Math,
  red = '#F76868',
  blue = '#429AF9',
  tau = 2 * PI
const err = T`\big(h_\theta(x^{(i)})-y^{(i)}\big)`
const diff = T`\frac{\partial}{\partial\theta_j}`
const gradient = diff + T`J(\theta^{(t)})`,
  sum = T`\sum_{i=1}^n`
const eqs = {}
async function eq(id, parts) {
  const colors = {},
    order = []
  let s = ''
  for (const [key, col, src] of parts) {
    order.push(key)
    colors[key] = col
    s += '\\class{' + key + '}{' + src + '}'
  }
  eqs[id] = order
  await prep('d' + id, s, colors)
}
async function init() {
  await eq('loss', [
    ['lhs', C, T`J(\theta)`],
    ['rhs', W, T`=\frac{1}{2}` + sum],
    ['err', Y, err + '^2']
  ])
  await eq('min', [
    ['var', W, T`\theta=\underset{\theta}{\operatorname{argmin}}`],
    ['J', C, T`J(\theta)`]
  ])
  await eq('fun', [
    ['f', W, 'f(x)='],
    ['two', Y, '2'],
    ['x', C, 'x^2'],
    ['plus', W, T`+\theta_0`]
  ])
  await eq('taylor', [
    ['v', W, T`f(\theta_0)`],
    ['plus', W, '+'],
    ['der', P, T`f'(\theta_0)`],
    ['delta', Y, T`(\theta-\theta_0)`]
  ])
  await eq('gd', [
    ['next', G, T`\theta_j^{(t+1)}`],
    ['eq', W, '='],
    ['now', C, T`\theta_j^{(t)}`],
    ['minus', W, '-'],
    ['a', Y, T`\alpha`],
    ['g', P, gradient],
    ['j', W, T`\quad\text{for }j=0,\ldots,d`]
  ])
  await eq('d1', [
    ['g', P, gradient],
    ['eq', W, '='],
    ['sum', W, sum],
    ['half', Y, T`\frac12`],
    ['d', C, diff],
    ['err', G, err],
    ['two', Y, '{}^2']
  ])
  await eq('d2', [
    ['eq', W, '='],
    ['sum', W, sum],
    ['err', G, err],
    ['d', C, diff + T`h_\theta(x^{(i)})`]
  ])
  for (const [id, s, col] of [
    ['start', T`\theta^{(0)}=0`, C],
    ['theta', T`\theta^{(0)}`, Y],
    ['zero', T`\theta_0`, Y],
    ['star', T`\theta^\star`, Y],
    ['par', T`\theta`, C],
    ['alpha', T`\alpha`, Y],
    ['lin', T`\frac{\partial}{\partial\theta_j}h_\theta(x)=x_j`, C],
    ['J', T`J(\theta)`, W],
    ['max', '12.5', W],
    ['0', '0', W],
    ['20', '20', W],
    ['40', '40', W],
    ['slow', T`\alpha=0.01`, Y],
    ['ok', T`\alpha=0.15`, G],
    ['fast', T`\alpha=0.95`, red]
  ])
    await prep('d' + id, s, col)
}
function loc(id, k, x, y, s) {
  return slot('d' + id + ':' + k, x, y, s)
}
function dims(id, k, s) {
  let m = book.get('d' + id + ':' + k)
  return [m.w * s, m.h * s]
}
function typeset(id, x, y, s, t, beats = [], params = {}) {
  eqs[id].forEach((k, i) => {
    let key = 'd' + id + ':' + k,
      [u, v] = slot(key, x, y, s)
    let { from, p = 1, alpha = 1, dy = 0, dx = 0 } = params[k] || {}
    if (from) {
      u = mix(from[0], u, p)
      v = mix(from[1], v, p)
    }
    const b = beats[i] || [-2, -1]
    write(key, u + dx, v + dy, s, t, b[0], b[1], alpha)
  })
}
function underline(id, k, x, y, s, t, a, b, col) {
  const [u, v] = loc(id, k, x, y, s),
    [w, h] = dims(id, k, s),
    q = v + h / 2 + 12
  line(u - w / 2, q, u - w / 2 + w * E(t, a, a + 0.43), q, col, 4, win(t, a, b, 0.38))
}
function outline(id, k, x, y, s, t, a, b, col, pad = 14) {
  const [u, v] = loc(id, k, x, y, s),
    [w, h] = dims(id, k, s),
    z = win(t, a, b, 0.37)
  scope(z, () => {
    c.beginPath()
    c.roundRect(u - w / 2 - pad, v - h / 2 - pad, w + pad * 2, h + 2 * pad, pad * 0.88)
    stroke(col, 3)
  })
}
function flow(q, col, p, a = 1, w = 4) {
  if (p < 0.001 || a < 0.001) return
  curve(q, col, w, a, p * 0.99)
  tip(q, col, 17, a * min(1, p * 5), p)
}
// "Our little brick" is the lecturer's own phrase at 1970.3.
function compute(t) {
  const zoom = E(t, 1962, 1968.55),
    brick = win(t, 1970.15, 1976.95, 0.93)
  const reset = win(t, 1985.36, 1990.76, 1.9)
  const size = 1.38 - 0.55 * zoom + 0.24 * reset
  c.save()
  c.translate(960, 468)
  c.scale(size, size)
  for (let i = 0; i < 11; i++)
    for (let j = 0; j < 11; j++) {
      const d = max(abs(i - 5), abs(j - 5)),
        time = 1961 + d * 1.13
      const a = d < 2 ? 1 : E(t, time, time + 1.8) * (1 - reset * (d >= 3 ? 1 : 0))
      const marked = i === 4 && j === 7,
        hot = pulse(t, 1977.45 + (i + j) * 0.22, 1.9) + pulse(t, 1987.4 + (i + j) * 0.13, 1.27)
      scope(a, () => {
        const x = (i - j) * 69,
          y = (i + j - 10) * 32,
          z = marked ? 63 * brick : 7 * hot
        const col = marked && brick > 0.05 ? Y : [C, blue, G][(3 * i + j) % 3]
        function face(ps, hue) {
          c.beginPath()
          c.moveTo(x + ps[0][0], y + ps[0][1] - z)
          for (const [u, v] of ps.slice(1)) c.lineTo(x + u, y + v - z)
          c.closePath()
          c.fillStyle = hue
          c.fill()
        }
        face(
          [
            [-63, 0],
            [0, 29],
            [0, 47],
            [-63, 18]
          ],
          '#184E77'
        )
        face(
          [
            [63, 0],
            [0, 29],
            [0, 47],
            [63, 18]
          ],
          '#36868C'
        )
        face(
          [
            [0, -29],
            [63, 0],
            [0, 29],
            [-63, 0]
          ],
          col
        )
        line(x - 22, y - z, x, y - z + 10, W, 4, hot)
        line(x, y - z + 10, x + 22, y - z, W, 4, hot)
      })
    }
  c.restore()
  scope(brick, () => {
    label('our little brick', 351, 257, 42, Y, 1, { italic: true })
    flow(
      [
        [378, 299],
        [399, 437],
        [563, 456],
        [751, 440]
      ],
      Y,
      1
    )
  })
  label('GPUs', 1564, 657, 48, Y, win(t, 1968, 1971.15))
}
function intro(t) {
  scope(win(t, 1955.96, 1993.35, 1.16), () => compute(t))
  scope(win(t, 1992.78, 2044.2, 0.84), () => {
    const rise = E(t, 1999.71, 2002.81)
    typeset('min', 960, 424 - 248 * rise, 98, t, [
      [1993.5, 1997.7],
      [1997.45, 1999.46]
    ])
    typeset('loss', 960, 447, 85, t, [
      [2001.4, 2002.42],
      [2001.9, 2003.34],
      [2002.99, 2005.74]
    ])
    label('loss function', 960, 678, 48, C, win(t, 2001.07, 2006.18))
    scope(win(t, 2005.76, 2030.27, 0.8), () => {
      const z = E(t, 2006, 2008.78)
      label('optimization', 960 - 318 * z, 698, 48, C)
      arrow(858, 698, 1058, 698, W, 4, E(z, 0.72, 1))
      label('backprop', 1231, 698, 48, Y, z)
      label('derivative', 1231, 809, 41, P, win(t, 2018, 2023))
      label('exact solution', 1231, 808, 41, G, win(t, 2023, 2028))
    })
    scope(E(t, 2030.3, 2031.71), () => {
      label('Friday lectures', 960, 704, 59, Y, 1, { italic: true })
      curve(
        [
          [748, 757],
          [911, 738],
          [1004, 767],
          [1179, 746]
        ],
        Y,
        4,
        1,
        E(t, 2032.84, 2034.5)
      )
    })
  })
}
// Tangents and secants use the derivative and divided difference of this curve.
function bowl(x, y, w, h, p = 1, a = 1) {
  scope(a, () => {
    c.beginPath()
    for (let j = 0; j <= 104; j++) {
      const u = -1 + (2 * j * p) / 104
      if (j === 0) c.moveTo(x + w * u, y - h * u * u)
      else c.lineTo(x + w * u, y - h * u * u)
    }
    stroke(C, 7)
  })
}
function point(x, y, r, col, a = 1) {
  disk(x, y, r + 3, K, a)
  disk(x, y, r, col, a)
}
function valley(x, y, w, h, t, a) {
  const q = [
    [0, 0.08],
    [0.13, 0.32],
    [0.265, 0.2],
    [0.45, 0.31],
    [0.72, 0.57],
    [0.865, 0.91],
    [1, 0.76]
  ]
  const slopes = [2.45, 0, 0, 0.41, 1.7, 0, -1.3]
  const coords = ([u, v]) => [x + u * w, y + v * h]
  const cubics = []
  for (let i = 0; i < q.length - 1; i++) {
    const [u, v] = q[i],
      [U, V] = q[i + 1],
      d = (U - u) / 3
    const b = [q[i], [u + d, v + d * slopes[i]], [U - d, V - d * slopes[i + 1]], q[i + 1]].map(coords)
    cubics.push(b)
    curve(b, L, 7, 1, max(0, min(1, (t - a) * 4.5 - i)))
  }
  const v = E(t, a + 1.7, a + 3.1)
  point(...bez(cubics[0], v), 10, Y, E(t, a + 1.5, a + 1.85))
  ring(...coords(q[1]), 24, P, 4, E(t, a + 3.1, a + 3.5), E(t, a + 3.1, a + 3.7))
}
const stepPaths = [
  [49, 'M42 12 C7 -6 -8 27 22 35 C68 48 26 89 2 63'],
  [34, 'M21 10 Q-1 94 30 62 M1 32 Q19 30 33 29'],
  [42, 'M7 54 C24 52 42 34 27 31 C2 27 -3 95 41 62'],
  [47, 'M12 29 Q4 86 2 98 M7 55 C28 9 56 31 30 63 Q21 75 8 68'],
  [31, ''],
  [38, 'M33 34 C14 18 -5 41 20 48 C55 62 13 82 2 64'],
  [23, 'M10 31 Q3 82 20 66 M12 12 L14 8'],
  [44, 'M6 33 Q26 29 40 31 L4 70 Q24 64 41 70'],
  [42, 'M7 54 C24 52 42 34 27 31 C2 27 -3 95 41 62']
]
function stepSize(x, y, t) {
  c.save()
  c.translate(x - 124, y - 27)
  c.scale(0.66, 0.66)
  c.rotate(-0.034)
  for (let i = 0; i < stepPaths.length; i++) {
    const [w, d] = stepPaths[i],
      a = 2199.15 + i * 0.32,
      p = E(t, a, a + 0.33)
    if (d && p > 0.001) {
      const v = new Path2D(d)
      c.lineWidth = 6
      c.strokeStyle = Y
      c.stroke(p >= 1 ? v : v.trim(0, p, false))
    }
    c.translate(w + 4, 0)
  }
  c.restore()
}

function board(t) {
  const s = 76,
    Yb = 765,
    w = 349,
    x = 512,
    y = 446,
    h = 298
  scope(win(t, 2041.53, 2253.17, 0.77), () => {
    write('dstart', 517, 613, 60, t, 2043.4, 2044.84, 1 - E(t, 2251.86, 2252.65))
    const coords = u => [x + u * w, y - u * u * h]
    const u = -0.71,
      [X, V] = coords(u)
    const trace = E(t, 2050.39, 2051.72)
    if (trace) bowl(x, y, w, h, trace)
    const a = E(t, 2051.86, 2052.73),
      b = E(t, 2053.56, 2054.67)
    line(x - w - 38, y + 52, x - w - 38 + (2 * w + 76) * a, y + 52, '#9FB7C6', 3, a)
    line(x, y - h - 32, x, y - h - 32 + (h + 113) * b, '#9FB7C6', 3, b)
    disk(x, y, 7, C, E(t, 2055.19, 2056.37))
    scope(1 - E(t, 2225.44, 2228.59), () =>
      typeset('fun', 1412, 142, 82, t, [
        [2078.4, 2080.25],
        [2075.46, 2076.52],
        [2069.74, 2071.14],
        [2070.7, 2073.77]
      ])
    )
    const up = E(t, 2086.37, 2088.13)
    const selected = 1 - E(t, 2167, 2168.68)
    point(X, y + 52, 8, Y, E(t, 2085.6, 2086.54) * selected)
    line(X, y + 52, X, mix(y + 52, V, up), Y, 3, up * selected)
    write('dtheta', X, y + 109, 46, t, 2088.12, 2090.1, selected)
    const q = E(t, 2096.56, 2098.44)
    const sec = win(t, 2128.5, 2133.53, 0.43)
    const delta = 0.71 * (1 - E(t, 2129.12, 2132.73)) * sec
    const slope = (-(2 * u + delta) * h) / w
    const tangent = z => [X + z, V + slope * z]
    line(...tangent(-137), ...tangent(-137 + q * 318), P, 5, q * selected)
    point(...coords(u + delta), 10, G, sec)
    point(X, V, 11, Y, up * selected)
    scope(E(t, 2133.69, 2135.21) * (1 - E(t, 2137.28, 2138.2)), () => {
      arrow(...tangent(-18), ...tangent(-130), P, 8, 1, 20)
      label('maximum increase', 1380, 515, 44, P)
    })
    // The lecturer abandons his first factor and writes it again beneath.
    scope(1 - E(t, 2122.6, 2126.69), () => {
      typeset(
        'taylor',
        1397,
        287,
        74,
        t,
        [
          [2101.28, 2104.48],
          [2104.5, 2105.03],
          [2105.03, 2107.91],
          [2108.42, 2111.66]
        ],
        { delta: { alpha: 1 - E(t, 2111.55, 2113.84) } }
      )
    })
    const down = E(t, 2125.54, 2127.53),
      Yt = 421 - 112 * down
    scope(1 - E(t, 2158.2, 2160.03), () => {
      typeset('taylor', 1397, Yt, 79, t, [
        [2116.4, 2117.96],
        [2117.93, 2118.35],
        [2118.3, 2120.66],
        [2120.42, 2122.95]
      ])
      outline('taylor', 'der', 1397, Yt, 79, t, 2142.02, 2156.33, P, 8)
      const [gx, gy] = loc('gd', 'g', 960, Yb, s)
      flow(
        [
          [1397, Yt + 60],
          [1397, 554],
          [gx, 490],
          [gx, gy - 110]
        ],
        P,
        E(t, 2143.46, 2145.72),
        win(t, 2143, 2155.91)
      )
      label('partial derivative', 1480, 538, 42, P, win(t, 2152.21, 2157.97))
    })
    const steps = win(t, 2161.31, 2171.7, 0.7)
    for (let i = 0; i < 4; i++) {
      const U = [u, -0.45, -0.245, -0.1, 0]
      let a = 2161.63 + i * 0.84,
        m = E(t, a, a + 0.76)
      const [x0, y0] = coords(U[i]),
        [x1, y1] = coords(U[i + 1])
      arrow(x0, y0, mix(x0, x1, m), mix(y0, y1, m), G, 5, m * steps, 10)
      point(x1, y1, 7, G, m * steps)
    }
    scope(steps, () => {
      const v = E(t, 2167.28, 2167.98) * (1 - E(t, 2170.43, 2171.22))
      scope(v, () => {
        c.beginPath()
        c.ellipse(517, 612, 132, 51, 0, 0, tau)
        stroke(P, 3)
      })
    })
    label('initial guess', 1371, 353, 48, C, win(t, 2166.26, 2179.36))
    // Replay a single step with the gradient, sign and step size called out.
    scope(win(t, 2180.45, 2226.73), () => {
      const pick = E(t, 2183.58, 2184.92)
      line(...tangent(-137), ...tangent(-137 + pick * 318), P, 5, pick)
      point(X, V, 12, C)
      const q = E(t, 2187.16, 2189.58),
        step = E(t, 2191.98, 2195.29)
      arrow(
        ...tangent(-4),
        ...tangent(mix(-112, 109, q)),
        q > 0.5 ? G : P,
        7,
        pick * (1 - pulse(t, 2187.3, 2.1)),
        19
      )
      const U = mix(u, -0.395, step)
      point(...coords(U), 11, G, step)
      const l = win(t, 2213.12, 2219.07)
      label('line search', 1388, 402, 46, W, l)
      line(1242, 440, 1537, 365, red, 4, l * E(t, 2216.8, 2218.54))
      label('first-order information', 1397, 390, 43, C, win(t, 2206.45, 2212.91))
    })
    scope(win(t, 2198.6, 2226.14), () => {
      const [ax, ay] = loc('gd', 'a', 960, Yb, s)
      stepSize(ax + 71, 592, t)
      arrow(ax + 34, 642, ax, ay - 40, Y, 4, E(t, 2198.75, 2199.78))
    })
    if (t > 2228.59) {
      valley(1041, 202, 699, 367, t, 2228.65)
      label('convex', 521, 86, 45, C, E(t, 2235.17, 2236.57))
      label('non-convex', 1384, 86, 45, L, E(t, 2236.53, 2238.17))
    }
    outline('gd', 'now', 960, Yb, s, t, 2181.54, 2189.84, C)
    outline('gd', 'g', 960, Yb, s, t, 2183.02, 2189.87, P, 7)
    underline('gd', 'minus', 960, Yb, s, t, 2186.74, 2189.84, W)
    outline('gd', 'a', 960, Yb, s, t, 2191.73, 2196.81, Y, 7)
    outline('gd', 'j', 960, Yb, s, t, 2244.56, 2250.08, W)
  })
}
function update(t) {
  const climb = E(t, 2251.86, 2254.98)
  scope(win(t, 2043, 2314.48, 0.8), () => {
    const size = 76 - climb * 11,
      y = 765 - 638 * climb
    typeset('gd', 960, y, size, t, [
      [2044.73, 2046.18],
      [2045.91, 2046.25],
      [2046.23, 2047.06],
      [2046.89, 2047.21],
      [2047.17, 2047.62],
      [2047.52, 2048.92],
      [2048.78, 2050.42]
    ])
    const [ax, ay] = loc('gd', 'a', 960, y, size)
    scope(win(t, 2255.13, 2258.54, 0.61), () => {
      arrow(ax, ay + 94, ax, ay + 42, Y, 4)
      label('learning rate', ax, ay + 130, 43, Y)
      label('step size', ax + 347, ay + 130, 43, Y, E(t, 2255.95, 2256.91))
      line(ax + 196, ay + 109, ax + 174, ay + 151, Y, 4, E(t, 2255.98, 2256.84))
    })
  })
}
function differentiate(t) {
  const s = 70,
    y = 392,
    x = 846,
    X = x + 3.37 * s
  const shift = E(t, 2313.24, 2316.5) * (1 - E(t, 2343, 2347.5))
  const move = E(t, 2347.51, 2349.55)
  const y2 = 657 - 265 * shift - 106 * move
  scope(win(t, 2257.41, 2356.29, 0.82), () => {
    const z = E(t, 2258.29, 2260.31)
    // First lift the copy into free space below the update, then carry it left.
    const start = loc('gd', 'g', 960, 127, 65)
    const from = [start[0], mix(start[1], y, E(t, 2258.29, 2259.18))]

    scope(1 - E(shift, 0, 0.39), () => {
      typeset(
        'd1',
        x,
        y - 86 * move,
        s,
        t,
        [
          null,
          [2260.08, 2260.71],
          [2260.64, 2262.12],
          [2262.16, 2263.18],
          [2263.04, 2264.73],
          [2264.59, 2266.79],
          [2266.79, 2267.4]
        ],
        { g: { from, p: E(t, 2259.02, 2260.31), alpha: E(t, 2258.7, 2259.08) } }
      )
      const [u, v] = loc('d1', 'two', x, y, s),
        [U, V] = loc('d1', 'half', x, y, s),
        a = win(t, 2268.57, 2278.63)
      ring(u, v, 25, Y, 4, a, E(t, 2268.71, 2269.35))
      const q = [
        [u - 24, v - 4],
        [u - 175, v - 168],
        [U + 4, V - 159],
        [U + 4, V + 20]
      ]
      flow(q, Y, E(t, 2269.38, 2270.64), a)
      line(U - 27, V + 71, U + 25, V + 13, red, 6, a * E(t, 2270.66, 2271.45))
      line(u - 18, v + 18, u + 17, v - 18, red, 5, a * E(t, 2270.9, 2271.59))
    })
    const k = E(t, 2271.4, 2273.86),
      params = {}
    for (const part of ['eq', 'sum', 'err'])
      params[part] = { from: loc('d1', part, x, y, s), p: k, alpha: E(k, 0.54, 0.92) }
    typeset('d2', X, y2, s, t, [null, null, null, [2273.21, 2276.54]], params)
    scope(E(shift, 0, 0.39), () => tex('dd1:g', ...loc('d1', 'g', x, y, s), s))
    for (const id of ['err', 'd']) {
      const f = id === 'err',
        col = f ? G : C
      const [u, v] = loc('d2', id, X, y2, s),
        [w, h] = dims('d2', id, s)
      const active = f
        ? win(t, 2273.73, 2280) + win(t, 2288.1, 2310.66)
        : win(t, 2276.09, 2280) + win(t, 2295.14, 2310.66)
      scope(active, () => {
        brace(u, 762, w, 38, col)
        label(f ? 'error' : 'gradient', u, 841, 40, col)
      })
    }
    label('Friday lectures', 960, 829, 44, Y, win(t, 2280.2, 2282.83), { italic: true })
    underline('d2', 'sum', X, y2, s, t, 2311.52, 2315.2, Y)
    scope(E(shift, 0.76, 1), () => {
      label('training set', 960, 142, 51, W, 1 - E(t, 2317, 2317.83))
      label('the entire internet', 960, 142, 51, W, E(t, 2317.83, 2319.19))
      const expand = E(t, 2318.39, 2322.67)
      for (let i = 0; i < 6; i++)
        for (let j = 0; j < 27; j++) {
          const inside = j >= 9 && j < 18 && i > 0 && i < 5
          const w = 36 + 18 * (1 - expand)
          const x0 = 960 + (j - 13) * (w + 12),
            y0 = 663 + (i - 2.5) * 44
          const hot =
            pulse(t, 2322.08 + 0.23 * j + 0.07 * i, 1.61) + pulse(t, 2330.15 + 0.21 * j + 0.06 * i, 1.23)
          box(x0 - w / 2, y0 - 13, w, 26, hot > 0.49 ? Y : [B, C, L, G][(j + i) % 4], inside ? 1 : expand, 3)
        }
      label('gradient descent', 960, 845, 41, W, win(t, 2334.12, 2343.1))
    })
    write('dlin', 960, 774, 61, t, 2348.87, 2351.98)
  })
}
function draw(t) {
  if (t < 2044.2) intro(t)
  if (t > 2041 && t < 2254) board(t)
  if (t > 2043 && t < 2315) update(t)
  if (t > 2257 && t < 2357) differentiate(t)
  if (t > 2355) late(t)
}

// Graphs transcribed from the three panels at 2356 s. Their sampled ordinates
// agree with 12.5 (1 - alpha)^(2k), k = 0 ... 39, to the precision of the image.
// The "too large" curve really does plunge, as the lecturer points out.
function panels(t, again = false) {
  const interval = again ? win(t, 2503.45, 2541, 1) : win(t, 2355.5, 2427.32, 1)
  scope(interval, () => {
    const move = again ? 0 : win(t, 2373.83, 2404.47, 1.4)
    const base = again ? 2503.21 : 2355.81
    const y = 548 - 133 * move,
      h = 289 - 144 * move
    for (let i = 0; i < 3; i++) {
      const rate = [0.01, 0.15, 0.95][i],
        col = [Y, G, red][i]
      const left = 218 + 543 * i,
        w = 406
      const x = left + w / 2
      const u = E(t, base, base + 1.34)
      write(
        ['dslow', 'dok', 'dfast'][i],
        x,
        y - h - 65,
        60,
        t,
        base + 0.19 + i * 0.45,
        base + 1.68 + i * 0.45,
        again ? 1 : 1 - E(t, 2426.22, 2426.97)
      )
      line(left, y, left, y - h - 12, W, 3, u)
      line(left, y, left + w + 13, y, W, 3, u)
      for (const n of [0, 20, 40]) {
        const z = left + (n * w) / 40
        line(z, y, z, y + 9, W, 3, u)
        write('d' + n, z, y + 41, 35, t, base + 0.12, base + 1)
      }
      write('dmax', left - 46, y - h, 35, t, base + 0.12, base + 1.3)
      if (i === 0) write('dJ', left - 95, y - h / 2, 45, t, base + 0.4, base + 1.56)
      const value = k => y - h * (1 - rate) ** (2 * k)
      const pos = Math.min(39, Math.max(0, (39 * (t - base - 0.25 - i * 0.34)) / (again ? 2.4 : 4.5)))
      c.beginPath()
      c.moveTo(left, value(0))
      for (let k = 1; k <= Math.ceil(pos); k++) {
        const v = min(pos, k)
        c.lineTo(left + (w * v) / 40, mix(value(k - 1), value(k), v - k + 1))
      }
      stroke(col, 6)
      label('Iteration', x, y + 101, 32, W, u)
      label(
        ['too small', 'just right', 'too large'][i],
        x,
        y + 186,
        42,
        col,
        (1 - E(move, 0, 0.37)) * E(t, base + 1.52, base + 2.5)
      )
      const ink = i === 0 ? win(t, 2403.49, 2411.37) : i === 2 ? win(t, 2411.42, 2423.03) : 0
      scope(ink, () => {
        const a = i === 0 ? 2403.72 : 2411.54
        const p = E(t, a, a + 0.95)
        c.beginPath()
        c.ellipse(x, y - h - 65, 151, 51, 0, -1.6, -1.6 + p * tau)
        stroke(col, 4)
        const k = E(t, a + 1.12, a + 3.65)
        if (i === 0)
          flow(
            [
              [left + 6, y - h + 14],
              [left + 146, y - h * 0.68],
              [left + 276, y - h * 0.52],
              [left + w, y - h * 0.41]
            ],
            col,
            k,
            1,
            4
          )
        if (i === 2) {
          line(left + 22, y - h + 14, left + 22, y - h + 14 + (h - 35) * min(1, k * 2), red, 4)
          line(left + 22, y - 21, left + 22 + (w - 36) * max(0, 2 * k - 1), y - 21, red, 4)
          line(x - 90, y + 222, x - 90 + 184 * E(t, 2418.71, 2419.93), y + 222, red, 3)
        }
      })
    }
    scope(E(move, 0.46, 0.83), () => {
      const valleyFocus = E(t, 2393.5, 2396.72)
      const x = 960 - 346 * valleyFocus
      bowl(x, 842, 299, 248)
      const p = E(t, 2379.1, 2382.44)
      const u = mix(-0.92, -0.2, p)
      const coord = z => [x + 299 * z, 842 - 248 * z * z]
      line(...coord(-0.92), ...coord(u), G, 4, p)
      point(...coord(-0.92), 9, Y)
      point(...coord(u), 10, G, p)
      if (t >= 2394.5) valley(1090, 583, 571, 279, t, 2394.58)
    })
    if (again) {
      label('Hyperband', 651, 838, 44, C, win(t, 2513.27, 2529.66))
      arrow(813, 838, 1079, 838, W, 4, win(t, 2521.94, 2529.56))
      label('bandits', 1204, 838, 44, Y, win(t, 2521.94, 2529.56))
      label('Choosing', 663, 838, 42, W, E(t, 2530.63, 2531.56))
      write('dalpha', 806, 838, 61, t, 2531, 2531.57)
      label('matters', 922, 838, 42, W, E(t, 2531.03, 2531.72))
      label('sweep over a few values', 1341, 838, 37, C, E(t, 2531.74, 2532.66))
    }
  })
}
// A different drawing for overshoot. Do not attach the slide's 0.95 label
// to an oscillation it does not exhibit.
function overstep(t) {
  const enter = E(t, 2426.17, 2428.15),
    leave = E(t, 2441.91, 2444.78)
  scope(enter * (1 - leave), () => {
    const x = 960,
      y = 712,
      h = 540,
      w = 619
    bowl(x, y, w, h)
    const coord = u => [x + w * u, y - u * u * h]
    const a = [2426.63, 2429.13, 2431.12, 2432.63, 2438.87, 2440.13]
    // Illustrative gradient steps for this parabola, no empirical values.
    const ratio = -0.83
    point(...coord(-0.92), 13, Y)
    for (let i = 0; i < a.length; i++) {
      const p = E(t, a[i], a[i] + 1.18),
        u = -0.92 * ratio ** i
      if (p <= 0) continue
      const A = coord(u),
        D = coord(u * ratio),
        end = arc(A, D, p)
      line(...A, ...end, i % 2 === 0 ? Y : G, 4, p)
      point(...end, 12, i % 2 === 0 ? Y : G, p)
    }
  })
}
// Orthographic projection of a ball. A schematic parameter trajectory, with
// the same points under a change of scale. No fabricated accuracy or scores.
function parameterBall(t) {
  scope(win(t, 2443.11, 2504.21, 1), () => {
    const focus = E(t, 2452.01, 2456.35)
    const rotate = (t - 2443) * 0.137,
      x = mix(960, 1354, focus),
      y = 482
    const scale = 1 - 0.34 * E(t, 2447.51, 2450.39) + 0.14 * E(t, 2451.3, 2454.31)
    const r = 325 * scale
    const points = Array.from({ length: 18 }, (_, i) => {
      const lat = 0.95 * sin(i * 3.94),
        lon = rotate + i * 2.62,
        l = 0.49 + 0.24 * cos(i * 1.071)
      return [lat, lon, l]
    })
    function project(lat, lon, rad = 1) {
      const X = rad * cos(lat) * cos(lon),
        Y = rad * sin(lat),
        Z = rad * cos(lat) * sin(lon)
      return [x + r * X, y - r * (0.928 * Y - 0.372 * Z)]
    }
    function wire(lat, k) {
      const a = rotate + (k * PI) / 6
      c.beginPath()
      for (let j = 0; j <= 80; j++) {
        const v = (tau * j) / 80
        const p = lat ? project(k * 0.365, v) : project(v, a)
        if (!j) c.moveTo(...p)
        else c.lineTo(...p)
      }
      stroke(blue, 2.5, 0.79)
    }
    disk(x, y, r, '#082543')
    for (let k = -3; k <= 3; k++) wire(true, k)
    for (let k = 0; k < 6; k++) wire(false, k)
    ring(x, y, r, C, 4)
    const p = E(t, 2443.71, 2451.97),
      h = E(t, 2452.18, 2456.36)
    for (let i = 0; i < 17; i++) {
      const u = max(0, min(1, p * 17 - i))
      const A = project(...points[i]),
        D = project(...points[i + 1])
      const v = u >= 1 ? D : arc(A, D, u)
      line(...A, ...v, Y, 3.5, u * (1 - h))
      point(...v, 8, Y, u * (1 - h))
    }
    const expand = E(t, 2474.78, 2478.48)
    point(x, y, 11, Y, focus)
    scope(expand, () => points.forEach(q => point(...project(...q), 8, G)))
    label('statistics', 512, 212, 52, W, win(t, 2452.21, 2469.51))
    label('recovery guarantee', 512, 394, 53, Y, win(t, 2459.98, 2469.56))
    write('dzero', 512, 586, 123, t, 2459.82, 2461.25, win(t, 2459.69, 2469.61))
    label('machine learning', 512, 212, 52, W, win(t, 2469.37, 2483.02))
    label('good enough', 512, 590, 47, G, win(t, 2478.03, 2483.02), { italic: true })
    write('dpar', 512, 414, 117, t, 2474.98, 2476.38, win(t, 2474.88, 2483.1))
    label('When do you stop?', 512, 207, 55, W, E(t, 2483, 2484.28) * (1 - E(t, 2503.09, 2503.73)))
    label('statistics', 512, 389, 47, C, win(t, 2484.8, 2494.18))
    write('dstar', 512, 573, 119, t, 2490.98, 2493.09, win(t, 2490.82, 2494.87))
    scope(E(t, 2494.19, 2495.65), () => {
      label('compute credits', 512, 425, 47, Y)
      const remaining = 1 - E(t, 2494.93, 2497.67)
      for (let i = 0; i < 12; i++) {
        const x = 253 + 44 * i
        box(x, 529, 36, 84, '#253549', 1, 2)
        box(x, 529, 36, 84, Y, remaining * 12 - i, 2)
      }
    })
  })
}
function late(t) {
  if (t < 2428) panels(t)
  if (t >= 2426 && t < 2445) overstep(t)
  if (t >= 2443 && t < 2505) parameterBall(t)
  if (t >= 2503) panels(t, true)
}
module.exports = { init, draw }
