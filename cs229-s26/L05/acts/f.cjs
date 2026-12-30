// L05 f · Spring 2026 · 2792.067–3285.183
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
const red = '#FF6652',
  mint = '#39E9AD',
  sky = '#67CFFF'
const { cos, sin, PI, exp } = Math
const cls = (k, s) => '\\class{' + k + '}{' + s + '}'
const sets = {}
async function register(id, defs) {
  let latex = '',
    colors = {}
  for (let [k, s, col] of defs) {
    latex += cls(k, s)
    colors[k] = col
  }
  sets[id] = Object.keys(colors)
  await prep('f5' + id, latex, colors)
}
function put(id, x, y, s, t, a, d = 1.3, opacity = 1) {
  write('f5' + id, x, y, s, t, a, a + d, opacity)
}
function metric(id, x, y, s) {
  const m = book.get('f5' + id),
    [a, b] = slot('f5' + id, x, y, s)
  return { id, x: a, y: b, w: m.w * s, h: m.h * s, s }
}
function row(id, x, y, s) {
  return Object.fromEntries(sets[id].map(k => [k, metric(id + ':' + k, x, y, s)]))
}
function drawPart(m, t, a, d = 1.05, alpha = 1) {
  put(m.id, m.x, m.y, m.s, t, a, d, alpha)
}
function paint(r, t, a, lag = 0.18, d = 1, alpha = 1) {
  let i = 0
  for (let m of Object.values(r)) drawPart(m, t, a + i++ * lag, d, alpha)
}
function move(a, b, p, dy = 0, dx = 0) {
  const [x, y] = arc([a.x, a.y], [b.x, b.y], p, dy, dx)
  return { ...b, x, y, s: mix(a.s, b.s, p) }
}
function copy(a, b, t, u, v, dy = 0, dx = 0, alpha = 1) {
  let p = E(t, u, v)
  if (p > 0) drawPart(move(a, b, p, dy, dx), t, 0, 1, alpha * E(p, 0.195, 0.462))
}
function underline(m, t, a, b, col = red, dy = 13) {
  const p = E(t, a, a + 0.62),
    x = m.x - Math.min(m.w * 0.54, m.x - 58, 1862 - m.x),
    y = m.y + m.h / 2 + dy
  if (p > 0)
    curve(
      [
        [x, y],
        [x + m.w * 0.32, y + 2],
        [x + m.w * 0.64, y - 3],
        [2 * m.x - x, y - 2]
      ],
      col,
      4.6,
      1 - E(t, b - 0.55, b),
      p
    )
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
  2849.6: [3, 18, 1, 0, 3.9],
  2874.15: [11, 21, 0, 0, 3.53],
  2896.2: [11, 18, 0, 0, 3.6],
  2928.42: [12, 22, 1, 0, 3.94],
  3081.62: [8, 19, -2],
  3099.02: [11, 18, 0, 0, 3.8],
  3206.61: [11, 18, 0, 0, 3.8]
}
function pen(m, t, a, b, pad = 17, col = red) {
  if (t <= a || t >= b) return
  let p = E(t, a, a + 0.74)
  scope(1 - E(t, b - 0.6, b), () => {
    c.beginPath()
    if (loopRoom[a]) {
      const [px, py, dx = 0, dy = 0, n = 3.28, skew = -2] = loopRoom[a]
      inkLoop(m.x + dx, m.y + dy, m.w / 2 + px, m.h / 2 + py, -1.57, -1.57 + 6.53 * p, n, skew)
    } else
      c.ellipse(m.x, m.y, m.w / 2 + pad, m.h / 2 + pad, m.w > 650 ? -0.009 : -0.062, -1.57, -1.57 + 6.53 * p)
    stroke(col, 4.4)
  })
}
function span(a, b) {
  const x1 = Math.min(a.x - a.w / 2, b.x - b.w / 2),
    x2 = Math.max(a.x + a.w / 2, b.x + b.w / 2)
  const y1 = Math.min(a.y - a.h / 2, b.y - b.h / 2),
    y2 = Math.max(a.y + a.h / 2, b.y + b.h / 2)
  return { x: (x1 + x2) / 2, y: (y1 + y2) / 2, w: x2 - x1, h: y2 - y1 }
}
function ray(x, y, u, v, col, t, a, d = 1, alpha = 1) {
  let p = E(t, a, a + d)
  if (p > 0.03) arrow(x, y, mix(x, u, p), mix(y, v, p), col, 4.5, alpha, Math.min(19, p * 80))
}
function segment(x, y, u, v, col, t, a, d = 1, alpha = 1) {
  let p = E(t, a, a + d)
  if (p > 0.001) line(x, y, mix(x, u, p), mix(y, v, p), col, 4, alpha)
}
const { cat, elephant } = require('./animals.cjs')
const pts = require('./a-points.json')
const { min, max, abs, hypot, sqrt } = Math
const colors = [Y, C],
  tau = 2 * PI,
  ice = '#B6E7FF',
  green = '#7CFFAB',
  slate = '#C1D1E0'
const eq = ['eq', '=', W],
  sig = T`\Sigma^{-1}`,
  half = T`\tfrac12`
const mu = n => '\\mu_' + n,
  lt = n => '(x-' + mu(n) + ')^{\\!T}',
  rt = n => '(x-' + mu(n) + ')'
const pr = j => (j ? T`\log\phi` : T`\log(1-\phi)`)
const quad = 'x^T' + sig + 'x'
async function init() {
  for (let [id, s, col] of [
    ['eq', '=', W],
    ['plus', '+', W],
    ['minus', '-', W],
    ['x', 'x', G],
    ['v', 'w^T', G],
    ['c', 'c', Y],
    ['norm', T`w^T x=c`, W],
    ['query', '?', W],
    ['prior', T`\phi`, P],
    ['m0', mu(0), Y],
    ['m1', mu(1), Y],
    ['sig', T`\Sigma`, C],
    ['inv', sig, C],
    ['q', quad, sky],
    ['half', half, W],
    ['neg', '-' + half, W],
    ['two', '2', W],
    ['p0', pr(0), P],
    ['p1', pr(1), P],
    ['log', T`\log\frac{1-\phi}{\phi}`, P],
    ['q0', lt(0) + sig + rt(0), C],
    ['q1', lt(1) + sig + rt(1), C],
    ['is', T`\Sigma_0=\Sigma_1`, C],
    ['neq', T`\Sigma_0\ne\Sigma_1`, C],
    ['plain', T`P(y=1\mid x)=P(y=0\mid x)`, W],
    ['px', T`P(x\mid y)`, W],
    ['hyper', T`w^Tx=c`, green],
    ['e', T`\exp`, C],
    ['X', 'x^T', sky],
    ['blueX', 'x', sky],
    ['M', T`\mu_1^T`, sky],
    ['blueM', mu(1), sky],
    ['exp', T`\exp\bigl\{-\tfrac12(x-\mu)^T\Sigma^{-1}(x-\mu)\bigr\}`, C],

    ['par', T`\phi,\;\mu_0,\;\mu_1,\;\Sigma`, W],
    ['dot', T`\mu_1^T\Sigma^{-1}x`, G],
    ['dot2', T`x^T\Sigma^{-1}\mu_1`, G]
  ])
    await prep('f5' + id, s, col)
  const p = ['p', '+', W],
    m = ['m', '-', W]
  await register('post', [['l', T`P(y=1\mid x)`, C], eq, ['r', T`P(y=0\mid x)`, Y]])
  await register('joint', [
    ['a', T`P(x\mid y=1)`, C],
    ['b', T`\,P(y=1)`, P],
    eq,
    ['d', T`P(x\mid y=0)`, Y],
    ['e', T`\,P(y=0)`, P]
  ])
  const mx = ['x', 'x', G],
    dd = ['w', T`(\mu_1-\mu_0)^T`, G],
    S = ['s', sig, C]
  const alpha = ['half', half, W],
    add = ['z', T`(\mu_1+\mu_0)^T`, Y],
    c0 = ['c', T`(\mu_1-\mu_0)`, Y]
  await register('w', [dd, S, mx])
  await register('addr', [alpha, add, S, c0])
  await register('const', [alpha, add, S, c0, p, ['prior', T`\log\frac{1-\phi}{\phi}`, P]])
  await register('plane', [['w', 'w^T', green], mx, eq, ['c', 'c', Y]])
  await register('odds', [['a', pr(0), P], m, ['b', pr(1), P], eq, ['c', T`\log\frac{1-\phi}{\phi}`, P]])
  await register('parrow', [
    ['p', T`\phi`, P],
    ['v', ',', W],
    ['m0', mu(0), Y],
    ['q', ',', W],
    ['m1', mu(1), Y],
    ['st', ',', W],
    ['s', T`\Sigma`, C]
  ])
  for (let i of [0, 1]) {
    const mj = mu(i),
      M = mj + '^T'
    const li = ['l', lt(i), W],
      ri = ['r', rt(i), W],
      p1 = ['prior', pr(i), P]
    const l = ['lin', M + sig + 'x', G],
      f = ['const', M + sig + mj, Y]
    await register('log' + i, [['h', '-' + half, W], li, S, ri, p, p1])
    await register('core' + i, [li, S, ri])
    await register('short' + i, [l, m, alpha, f, p, p1])
    await register('out' + i, [['q', '-' + half + quad, sky], ['p1', '+', W], l, m, alpha, f, p, p1])
    await register('blue' + i, [
      ['q', quad, sky],
      m,
      ['a', M + sig + 'x', sky],
      ['m2', '-', W],
      ['b', 'x^T' + sig + mj, sky],
      p,
      ['f', M + sig + mj, sky]
    ])
  }
  await register('same', [['l', T`\mu_1^T\Sigma^{-1}x`, G], eq, ['r', T`x^T\Sigma^{-1}\mu_1`, G]])
  await register('halflin', [
    ['h', T`-\tfrac12`, W],
    ['a', '(', W],
    ['n', '-2', sky],
    ['l', T`\mu_1^T\Sigma^{-1}x`, G],
    ['b', ')', W],
    eq,
    ['r', T`\mu_1^T\Sigma^{-1}x`, G]
  ])
  await register('minusL', [['a', T`\mu_1^T\Sigma^{-1}x`, G], m, ['b', T`\mu_0^T\Sigma^{-1}x`, G]])
  await register('delta', [
    ['a', T`\tfrac12\mu_1^T\Sigma^{-1}\mu_1`, Y],
    m,
    ['b', T`\tfrac12\mu_0^T\Sigma^{-1}\mu_0`, Y]
  ])
  const m1 = ['g1', T`\mu_1^T\Sigma^{-1}x`, G],
    m0 = ['g0', T`\mu_0^T\Sigma^{-1}x`, G]
  const a1 = ['a1', T`\mu_1^T\Sigma^{-1}\mu_1`, Y],
    a0 = ['a0', T`\mu_0^T\Sigma^{-1}\mu_0`, Y]
  const h1 = ['h1', half, W],
    h0 = ['h0', half, W],
    z1 = ['z1', pr(1), P],
    z0 = ['z0', pr(0), P]
  const z0p = [['pz0', '+', W], z0],
    z1p = [['pz1', '+', W], z1]
  const c0m = [['s0', '-', W], h0, a0],
    c1m = [['s1', '-', W], h1, a1]
  const gdiff = [m1, ['gm', '-', W], m0]
  const cdiff = [h1, a1, ...c0m]
  await register('top0', [m1, ...c1m, ...z1p])
  await register('bot0', [m0, ...c0m, ...z0p])
  await register('top1', [m1, ...z1p])
  await register('bot1', [m0, ['s1', '+', W], ...cdiff, ...z0p])
  await register('top2', [...gdiff, ...z1p])
  await register('bot2', [...cdiff, ...z0p])
  await register('top3', gdiff)
  await register('bot3', [...cdiff, ...z0p, ['pz1', '-', W], z1])
}
// Two sides are independently typeset, with a common centre for = and
// the same baseline. This keeps MathJax texture allocations bounded.
function width(id) {
  const ms = Object.values(row(id, 0, 0, 1))
  const x0 = min(...ms.map(m => m.x - m.w / 2)),
    x1 = max(...ms.map(m => m.x + m.w / 2))
  return [x1 - x0, (x0 + x1) / 2]
}
function both(a, b, y, s, space = 63, x = 960) {
  const [wa, oa] = width(a),
    [wb, ob] = width(b)
  const pivot = x + ((wa - wb) * s) / 2
  const one = row(a, pivot - space - (wa / 2 + oa) * s, y, s)
  const zero = row(b, pivot + space + (wb / 2 - ob) * s, y, s)
  return { one, zero, e: { x: pivot, y, s, id: 'eq', w: s * 0.69, h: s * 0.3 } }
}
function fitBoth(a, b, y, maxS = 66, space = 63, x = 960, maxW = 1695) {
  const s = min(maxS, (maxW - space * 2) / (width(a)[0] + width(b)[0]))
  return both(a, b, y, s, space, x)
}
function fit(id, x, y, maxS = 71, maxW = 1695) {
  const [w, off] = width(id),
    s = min(maxS, maxW / w)
  return row(id, x - off * s, y, s)
}
function strokeOver(m, t, a, b, col = red) {
  if (t < a || t > b) return
  const left = m.x - m.w * 0.53,
    right = m.x + m.w * 0.53,
    d = m.h * 0.66,
    v = 1 - E(t, b - 0.6, b)
  segment(left, m.y + d, right, m.y - d, col, t, a, 0.68, v)
  segment(left, m.y - d, right, m.y + d, col, t, a + 0.41, 0.66, v)
}
function replace(src, dst, t, start, dur = 1.4, bend = 0, a = 1) {
  const p = E(t, start, start + dur),
    q = move(src, dst, p, bend)
  if (src.id === dst.id) drawPart(q, t, 0, 0.1, a)
  else {
    const k = E(p, 0.19, 0.69)
    drawPart({ ...q, id: src.id }, t, 0, 0.1, a * (1 - k))
    drawPart(q, t, 0, 0.1, a * k)
  }
}
function select(m, t, a, b, col = red, pad = 18) {
  const x = m.x - m.w / 2 - pad,
    y = m.y - m.h / 2 - pad,
    w = m.w + pad * 2,
    h = m.h + pad * 2
  const q = E(t, a, a + 1.32),
    p = 1 - E(t, b - 0.6, b)
  if (q <= 0 || p <= 0) return
  c.beginPath()
  c.roundRect(x, y, w, h, 16)
  scope(p, () => {
    let perimeter = 2 * (w + h)
    c.setLineDash([perimeter * q, perimeter])
    stroke(col, 4.6)
  })
}
function star(x, y, r, col) {
  c.beginPath()
  for (let j = 0; j < 10; j++) {
    const a = (tau * j) / 10 - PI / 2,
      R = r * (j % 2 ? 0.44 : 1)
    c.lineTo(x + R * cos(a), y + R * sin(a))
  }
  c.closePath()
  stroke(K, 8)
  c.fillStyle = col
  c.fill()
  stroke(W, 1.9)
}
const yLine = u => 108 + (u * 737) / 905
const centers = [
  [317, 609],
  [616, 365]
]
function points(x, y, s, t, start, opt = {}) {
  const { pop = 1, cut = 1, ink = false, spot = 0, march = 0, edge = green, dash = true, shape = 1 } = opt
  const X = u => x + (u - 458) * s,
    V = v => y + (v - 482) * s
  for (let j = 0; j <= 1; j++) {
    const [cx, cy] = centers[j],
      col = colors[j]
    for (let [u, v] of pts[j]) {
      let r = 5.33 * s
      if (j) box(X(u) - r, V(v) - r, 2 * r, 2 * r, col, pop, 0.5)
      else disk(X(u), V(v), r, col, pop)
    }
    scope(shape, () => {
      for (let k of [0.28, 0.52, 0.77, 1]) {
        const p = E(t, start + 0.28 * k, start + 1.23 + 0.28 * k)
        c.beginPath()
        c.ellipse(X(cx), V(cy), 213 * k * s, 118 * k * s, -0.54, 0, tau * p)
        stroke(col, 3.4 * s + 0.3)
      }
      star(X(cx), V(cy), 20.7 * s, col)
    })
  }
  if (cut > 0) {
    let v = mix(20, 889, cut)
    scope(1, () => {
      if (dash) c.setLineDash([19 * s, 12 * s])
      line(X(20), V(yLine(20)), X(v), V(yLine(v)), K, 8.6 * s)
      line(X(20), V(yLine(20)), X(v), V(yLine(v)), edge, 4.4 * s + 1)
    })
    if (ink) {
      const q = [
        [20, 116],
        [286, 310],
        [608, 601],
        [897, 829]
      ].map(([u, v]) => [X(u), V(v)])
      curve(q, red, 4.8, win(t, 2943.8, 2949.55, 0.74), E(t, 2943.95, 2946.63))
    }
  }
  if (spot > 0) {
    let u = mix(123, 765, march),
      v = yLine(u)
    scope(spot, () => {
      c.translate(X(u), V(v))
      c.rotate(PI / 4)
      box(-13, -13, 26, 26, K)
      box(-9, -9, 18, 18, W)
    })
  }
}
function pet(j, x, y, s, t, look) {
  const b = pulse((t + j * 1.16) % 4.55, 0.67, 0.24)
  ;[cat, elephant][j](x, y, s, b, look)
}
// A product gives rise to several factors. Separate columns first,
// keeping the stagger and landing time of each descending term.
function unfold(from, to, t, u, v, bend, alpha = 1) {
  const p = E(t, u, v)
  if (p <= 0.285) return
  const m = move(from, to, p, bend)
  m.x = mix(from.x, to.x, E(p, 0, 0.46))
  if (u < 2820) {
    // Make room for the superscripts while the adjacent factors descend.
    if (to.id === 'log0:s') m.x += 8 * (1 - E(p, 0.43, 0.62))
    if (to.id === 'log0:r' || to.id === 'log1:r') m.x += 9 * (1 - E(p, 0.44, 0.81))
  }
  drawPart(m, t, 0, 1, alpha * E(p, 0.285, 0.54))
}
function opening(t) {
  const lift = E(t, 2795.93, 2798.89)
  const log = E(t, 2816.3, 2818.47)
  const leave = E(t, 2846.61, 2849.05)
  const prior = fit('post', 960, mix(158, 120, log), 74)
  const product = fit('joint', 960, mix(312, 247, log), 62)
  paint(prior, t, 2792.08, 0.56, 1.39, 1 - E(t, 2846.11, 2847.49))
  paint(product, t, 2797.16, 0.71, 1.65, 1 - E(t, 2846.11, 2847.49))
  underline(span(product.a, product.e), t, 2799.41, 2803.22, red)
  const show = 1 - E(t, 2815.18, 2817.07)
  scope(show, () => {
    const cx = 960,
      cy = mix(549, 626, lift),
      s = mix(0.78, 0.593, lift)
    points(cx, cy, s, t, 2792.1, {
      cut: E(t, 2793.48, 2795.81),
      spot: win(t, 2803, 2814.11, 0.72),
      march: E(t, 2804, 2810.49)
    })
    for (let j of [0, 1]) {
      const a = 327 + 1266 * j,
        hh = 563 - 32 * (2 * j - 1)
      const p = E(t, 2805.63 + j * 0.48, 2807.05 + j * 0.48)
      const extra = win(t, 2811.54, 2814.67, 0.59)
      scope(p, () => {
        pet(j, a, hh + 8 * cos(3 * t), 1.01 + 0.14 * extra, t, j ? -1 : 1)
        put('m' + j, a, hh + 193, 57, t, 2811.72 + 0.28 * j, 1.22)
      })
    }
  })
  const f = fitBoth('log1', 'log0', mix(422, 174, leave), 66)

  if (t >= 2816.5) {
    if (t < 2822.8)
      for (let i of [0, 1]) {
        const source = i ? product.a : product.d,
          pr = i ? product.b : product.e
        const target = i ? f.one : f.zero
        const lag = i ? 0 : 0.46
        for (let [j, k] of ['h', 'l', 's', 'r', 'p', 'prior'].entries()) {
          const sec = 2816.92 + 0.18 * j + lag
          unfold(k === 'prior' ? pr : source, target[k], t, sec, sec + 1.38, 18)
        }
      }
    if (t < 2822.8) drawPart(f.e, t, 2817.72, 1.31)
    else {
      paint(f.one, t, 0)
      paint(f.zero, t, 0)
      drawPart(f.e, t, 0)
    }
    underline(span(f.one.h, f.zero.prior), t, 2820.64, 2823.28, red)
  }
  scope(win(t, 2822.64, 2833.68, 1.08), () => {
    // Along a line through its centre the density drops on both sides.
    const u = 960,
      v = 804,
      k = 169,
      h = 229
    const value = r => v - h * exp(-0.5 * r * r)
    line(347, v, 1573, v, slate, 3)
    c.beginPath()
    for (let j = 0; j < 221; j++) {
      let r = (j - 110) / 31
      c.lineTo(u + r * k, value(r))
    }
    stroke(C, 5.2)
    dash(u, v, u, v - h, Y)
    put('m0', u, v + 43, 52, t, 2824.17, 0.87)
    for (let j of [-1, 1]) {
      let r = j * mix(0, 2.66, E(t, 2826.13, 2832.06))
      dash(u + r * k, v, u + r * k, value(r), G)
      disk(u + r * k, value(r), 9, G)
    }
  })
  scope(win(t, 2832.86, 2847.13, 1), () => {
    points(960, 690, 0.458, t, 2832.88, {
      cut: E(t, 2833, 2835.36),
      spot: win(t, 2835, 2839.25, 0.68),
      march: E(t, 2835, 2838.67)
    })
  })
  for (let k of ['a', 'd']) underline(product[k], t, 2840.33, 2842.96, colors[k === 'a' ? 1 : 0])
  for (let k of ['b', 'e']) underline(product[k], t, 2842.74, 2846.51, P)
}
function dash(x, y, u, v, col, alpha = 1) {
  scope(alpha, () => {
    c.setLineDash([9, 10])
    line(x, y, u, v, col, 3.1)
  })
}
function logRow(t, y = 174, a = 1) {
  const r = fitBoth('log1', 'log0', y, 66)
  paint(r.one, t, 0, 0.1, 1, a)
  paint(r.zero, t, 0, 0.1, 1, a)
  drawPart(r.e, t, 0, 1, a)
  return r
}
function expanded(t, orig, mid, start = 2848, alpha = 1) {
  const top = fit('out1', 960, mid - 118, 67, 1610),
    bot = fit('out0', 960, mid + 118, 67, 1610)
  const e = { id: 'eq', x: 960, y: mid, s: 71, w: 52, h: 36 }
  let i = 0
  for (let r of [top, bot]) {
    let src = i ? orig.zero : orig.one
    for (let [j, key] of ['q', 'p1', 'lin', 'm', 'half', 'const', 'p', 'prior'].entries()) {
      const source =
        key === 'prior'
          ? src.prior
          : key === 'p'
            ? src.p
            : key === 'q'
              ? src.l
              : key === 'lin'
                ? src.s
                : src.r
      const u = start + (1 - i) * 2.58 + j * 0.136
      if (t < u + 2.2) unfold(source, r[key], t, u, u + 2.16, i ? -29 : -23, alpha)
      else drawPart(r[key], t, 0, 1, alpha)
    }
    i++
  }
  drawPart(e, t, start + 1.83, 0.95, alpha)
  return { one: top, zero: bot, e }
}
function shrink(t, from, to, a, d, alpha = 1) {
  // Clear the struck terms and the adjoining plus before closing the gap.
  const clear = E(t, a, a + 0.31 * d),
    p = E(t, a + 0.31 * d, a + d)
  for (let k of ['one', 'zero']) {
    for (let [key, m] of Object.entries(from[k])) {
      if (to[k][key]) drawPart(move(m, to[k][key], p), t, 0, 1, alpha)
      else drawPart(m, t, 0, 1, (1 - clear) * alpha)
    }
  }
  drawPart(move(from.e, to.e, p), t, 0, 1, alpha)
}
function compact(y1 = 421, y2 = 679, w = 1571) {
  const one = fit('short1', 960, y1, 73, w),
    zero = fit('short0', 960, y2, 73, w)
  return { one, zero, e: { id: 'eq', x: 960, y: (y1 + y2) / 2, s: 73, w: 58, h: 34 } }
}
function blocks(t) {
  const log = logRow(t, 174, 1 - E(t, 2923.07, 2924.19))
  const show = 1 - E(t, 2918.93, 2920.31)
  const raw = expanded(t, log, 544, 2852.75, show)
  for (let q of [log.one, log.zero]) {
    pen(q.s, t, 2849.6, 2855.65, 14, red)
    underline(q.s, t, 2894.9, 2900.44, C)
  }
  for (let q of [raw.one, raw.zero]) {
    underline(q.q, t, 2856.5, 2864.83, sky)
    strokeOver(q.q, t, 2869.21, 2875.58)
    pen(q.lin, t, 2874.15, 2877.61, 20, green)
    underline(q.const, t, 2877.68, 2881.59, Y)
    underline(q.const, t, 2883.7, 2889.59, Y)
    underline(q.lin, t, 2890.86, 2896.18, green)
    pen(q.q, t, 2896.2, 2900.71, 14)
    strokeOver(q.q, t, 2913.81, 2919.81)
  }
  for (let m of [log.zero.l, log.zero.r])
    underline(m, t, 2880.48 + (m === log.zero.r ? 1.4 : 0), 2884.81, red)
  let s = win(t, 2907.96, 2914, 0.82)
  put('hyper', 960, 815, 67, t, 2908.06, 1.37, s)
}
function finalPair(y = 392) {
  return fitBoth('w', 'const', y, 73, 57, 960, 1712)
}
function drawPair(q, t, a, alpha = 1) {
  paint(q.one, t, a, 0.19, 1.02, alpha)
  paint(q.zero, t, a + 0.88, 0.17, 1.3, alpha)
  drawPart(q.e, t, a + 0.69, 0.78, alpha)
}
function plane(t, y, a, s = 90, opacity = 1) {
  const p = row('plane', 960, y, s)
  paint(p, t, a, 0.34, 1, opacity)
  return p
}
function summary(t) {
  const leave = E(t, 2941.77, 2942.17)
  scope(1 - leave, () => {
    const f = finalPair(349)
    scope(1 - E(t, 2940.67, 2941.56), () => drawPair(f, t, 2919.99))
    const p = plane(t, 624, 2923.28)
    const q = win(t, 2923.88, 2928.71, 0.69)
    const r = span(f.one.w, f.one.s),
      k = span(f.zero.half, f.zero.prior)
    brace(r.x, 458, r.w, 41, G, q)
    brace(k.x, 458, k.w, 41, Y, q)
    if (q) {
      const l = [
        [r.x, 501],
        [r.x + 13, 559],
        [p.w.x - 64, 551],
        [p.w.x, 557]
      ]
      const u = [
        [k.x, 501],
        [k.x, 556],
        [p.c.x + 99, 539],
        [p.c.x, 557]
      ]
      curve(l, G, 3.8, q)
      curve(u, Y, 3.8, q)
    }
    pen(f.zero.prior, t, 2928.42, 2934.75, 20, red)
    underline(f.zero.z, t, 2933.22, 2937.83, red)
    underline(f.zero.c, t, 2934.31, 2937.83, red)
    underline(f.one.w, t, 2935.6, 2939.77, G)
  })
}
function field(t, again = false) {
  const start = again ? 3224.9 : 2941.23,
    end = again ? 3300 : 3018.94
  const alpha = E(t, start, again ? start + 1.13 : 2942.09) * (1 - E(t, end - 1.13, end))
  const reveal = again ? 1 : E(t, 2941.42, 2944.65)
  const fall = again ? 0 : E(t, 3010.63, 3014.8)
  const g = green
  scope(alpha, () => {
    const leave = again ? E(t, 3283.39, 3285.17) : 0
    const axesOut = again ? E(t, 3282.97, 3284.35) : 0
    let cx = mix(965, 631, reveal) + 329 * leave,
      cy = 408 + 23 * leave,
      s = 0.928 + 0.052 * leave
    let left = cx - 430,
      right = cx + 430,
      base = cy + 374
    scope((1 - axesOut) * E(t, 2941.79, 2942.55), () => {
      arrow(left, base, right, base, slate, 2.7, 1, 14)
      arrow(left, base, left, cy - 359, slate, 2.7, 1, 14)
      label('Weight (standardized)', cx, 835, 42, W)
      scope(1, () => {
        c.translate(left - 79, cy)
        c.rotate(-PI / 2)
        label('Height (standardized)', 0, 0, 42, W)
      })
    })
    let question = again ? win(t, 3235.71, 3248.57, 0.96) : 0
    scope(E(t, 2942.17, 2942.85), () =>
      points(cx, cy, s, t, start, {
        cut: E(t, start + 0.46, start + 2.49) * (1 - question),
        ink: !again,
        dash: !again,
        shape: 1 - question
      })
    )
    if (!again) {
      const more = E(t, 2953.81, 2956.44)
      const answer = E(t, 2964.07, 2967.04)
      const recall = E(t, 2978.21, 2980.74)
      let x = 1483
      // Clear the portraits and their means before the boundary reaches them.
      const age = E(t, 2941.56, 2942.29) * (1 - E(t, 2954.5 - 1.42, 2954.5))
      if (age)
        scope(age, () => {
          for (let j = 0; j <= 1; j++) {
            pet(j, x - 183 + j * 366, 359, 0.96, t, j ? -1 : 1)
            put('m' + j, x - 183 + j * 366, 519, 62, t, 2943.07 + 0.5 * j, 0.83)
          }
        })
      put('hyper', x, mix(644, 392, more), 86, t, 2943.64, 1.32, 1 - E(t, 3010.63, 3011.83))
      const v = win(t, 2956, 2968.45, 1.21)
      put('px', x, 187, 69, t, 2956.18, 1.41, v)
      scope(win(t, 2968.16, 2979.17, 0.73), () => {
        label('GDA', x, 197, 58, ice)
        label('logistic regression', x, 577, 54, Y, E(t, 2976.14, 2977.4))
      })
      const pars = fit('parrow', x, 633, 71, 623)
      paint(pars, t, 2979.26, 0.34, 0.88, 1 - fall)
      pen(pars.s, t, 2983.56, 2986.57, 13, red)
      underline(span(pars.p, pars.s), t, 2985.82, 2990.21, P)
      if (fall) scope(fall, () => put('q', x, 446, 86, t, 3011.41, 1.31))
    } else {
      scope(1 - axesOut, () => {
        let x = 1478
        put('hyper', x, 405, 90, t, 3225.28, 1.44, 1 - E(question, 0, 0.48))
        put('query', x, 405, 88, t, 3236.4, 0.77, E(question, 0.44, 0.95))
        scope(win(t, 3231.08, 3249.1, 1.03), () => {
          for (let j = 0; j <= 1; j++) pet(j, x + (j ? 166 : -166), 184, 0.82, t, j ? -1 : 1)
          put('neq', x, 632, 68, t, 3237.03, 1.74)
        })
        scope(E(t, 3249.89, 3251.12), () => {
          label('logistic regression', x, 208, 55, W)
          underline({ x, y: 208, w: 456, h: 53 }, t, 3256.18, 3261.39, Y)
        })
        put('exp', x, 653, 42, t, 3273.16, 2.67)
      })
    }
  })
}
// The instructor goes back a slide. Extract just the left-hand quadratic
// before distributing the common factor of -1/2 or adding the class prior.
function blueBoard(t) {
  const shown = E(t, 3018, 3019.45)
  const h = logRow(t, 174, shown)
  const old = 1 - E(t, 3097.22, 3098.69)
  if (old) {
    const core = fit('core1', 960, 365, 78)
    const pull = E(t, 3024.01, 3026.41)
    for (let [k, m] of Object.entries(core))
      copy(h.one[k], m, t, 3024.01, 3026.41, -13, 0, old * E(pull, 0.4, 0.66))
    const z = span(h.one.l, h.one.r)
    underline(z, t, 3021.57, 3025.36, red)
    const show = win(t, 3030.62, 3059.74, 1.04)
    brace(z.x, 242, z.w, 33, sky, show)
    const q = [
        [z.x, 281],
        [z.x - 169, 357],
        [248, 395],
        [210, 488]
      ],
      progress = E(t, 3030.81, 3033.09)
    if (progress > 0.01) {
      curve(q, sky, 4.1, show, progress)
      tip(q, sky, 15, show, progress)
    }
    const r = fit('blue1', 960, 554, 77, 1602)
    put('eq', 960, 462, 60, t, 3032.15, 0.8, old)
    const schedule = {
      q: [3033.19, 3.8],
      m: [3037.81, 1],
      a: [3038.47, 3.71],
      m2: [3043.47, 0.94],
      b: [3044.27, 6.43],
      p: [3052.62, 1.38],
      f: [3054.15, 4.82]
    }
    for (let k in schedule) drawPart(r[k], t, ...schedule[k], old)
    underline(span(core.l, core.r), t, 3050.71, 3053.97, sky)
    select(r.f, t, 3059.31, 3066.96, Y)
    if (t > 3059) {
      const a = win(t, 3060.32, 3072.56, 0.63)
      const m = span(r.p, r.f)
      brace(r.f.x, 633, r.f.w, 31, Y, a)
      label('constant', r.f.x, 720, 51, Y, a)
    }
    const lin = span(r.a, r.b)
    underline(r.b, t, 3072.72, 3077.33, red)
    underline(r.a, t, 3077.62, 3081.81, red)
    underline(r.b, t, 3077.72, 3081.81, red)
    pen(h.one.h, t, 3081.62, 3085.66, 15, red)
    const alpha = win(t, 3079.16, 3086.06, 0.89)
    if (alpha > 0) {
      const f = fit('halflin', 960, 762, 68)
      // Lower the coefficient through the left gutter, clear of both long products.
      const v = E(t, 3081.74, 3082.97)
      if (v > 0) {
        const a = move(h.one.h, f.h, v)
        a.x = mix(mix(h.one.h.x, 99, E(v, 0, 0.36)), f.h.x, E(v, 0.78, 1))
        drawPart(a, t, 0, 1, alpha * E(v, 0.195, 0.462))
      }
      drawPart(f.a, t, 3080.72, 0.61, alpha)
      drawPart(f.n, t, 3080.97, 0.82, alpha)
      copy(r.a, f.l, t, 3079.16, 3081.31, 7, 0, alpha * E(t, 3080.02, 3080.23))
      // Keep the two equal summands separate while −2 is being written.
      const pair = E(t, 3079.81, 3081.43)
      if (pair && t < 3081.05) {
        const b = move(r.b, f.l, pair, 7)
        b.x = mix(r.b.x + 58 * E(pair, 0, 0.64), f.l.x, E(t, 3080.85, 3081.43))
        drawPart(b, t, 0, 1, alpha * E(pair, 0.285, 0.462) * (1 - E(t, 3080.73, 3081.05)))
      }
      drawPart(f.b, t, 3081.76, 0.61, alpha)
      drawPart(f.eq, t, 3082.44, 0.65, alpha)
      // Move the surviving term in the space between rows, past “) =”.
      const u = E(t, 3082.93, 3084.22)
      if (u > 0) {
        const a = move(f.l, f.r, E(u, 0.25, 0.76))
        a.y -= 103 * (E(u, 0, 0.28) - E(u, 0.73, 1))
        drawPart(a, t, 0, 1, alpha * E(u, 0.12, 0.32))
      }
    }
    if (t > 3085.5) {
      const f = fit('same', 960, 758, 76)
      copy(r.a, f.l, t, 3085.67, 3087.23, -8, 0, old * E(t, 3086.31, 3086.71))
      copy(r.b, f.r, t, 3085.97, 3087.59, -8, 0, old * E(t, 3086.62, 3087.04))
      drawPart(f.eq, t, 3087.23, 0.9, old)
      underline(f.l, t, 3091.03, 3096.1, G)
      underline(f.r, t, 3091.34, 3096.1, G)
    }
  }
  const next = E(t, 3098.07, 3099.21)
  if (next) {
    const top = fit('out1', 960, 426, 67, 1610),
      bot = fit('out0', 960, 662, 67, 1610)
    const e = { id: 'eq', x: 960, y: 544, s: 71, w: 52, h: 36 }
    const raw = { one: top, zero: bot, e }
    const s = compact(426, 662)
    if (t < 3119.16) {
      paint(top, t, 0, 0, 1, next)
      pen(top.q, t, 3099.02, 3106.48, 12, red)
      underline(span(h.zero.l, h.zero.r), t, 3106.62, 3112.96, red)
      // He personifies the quadratic in the original recording.
      const joke = win(t, 3107.89, 3113.5, 0.63)
      if (joke > 0)
        scope(joke, () => {
          const x = top.q.x,
            y = 312,
            blink = 1 - 0.91 * pulse(t, 3110.25, 0.23)
          for (let i of [-1, 1]) {
            c.save()
            c.translate(x + 25 * i, y)
            c.scale(1, blink)
            disk(0, 0, 21, W)
            disk(7, -1, 11, K)
            disk(10, -6, 3.7, W)
            c.restore()
            curve(
              [
                [x + 24 * i - 15, y - 32],
                [x + 24 * i - 9, y - 35],
                [x + 24 * i + 4, y - 42],
                [x + 24 * i + 13, y - 33 - i * 7]
              ],
              sky,
              4
            )
          }
        })
      const back = E(t, 3113.64, 3116)
      drawPart(e, t, 3113.77, 1.13)
      for (let [i, k] of Object.keys(bot).entries()) {
        const st = 3113.67 + 0.176 * i
        drawPart(bot[k], t, st, 1.41)
      }
    } else {
      shrink(t, raw, s, 3119.16, 1.92)
      underline(s.one.lin, t, 3121, 3124.76, G)
      underline(s.one.const, t, 3121.42, 3124.76, Y)
      underline(s.zero.lin, t, 3124.15, 3126.78, G)
      underline(s.zero.const, t, 3124.62, 3126.78, Y)
    }
    for (let m of [top.q, bot.q]) strokeOver(m, t, 3117.41, 3119.55, red)
  }
}
// Finish the regrouped expression below both complete rows. Keep the
// operators, factors of 1/2 and both priors visible while it is written.
function regroup(q, t, a, span) {
  const part = (m, u, v) => drawPart(m, t, a + u * span, (v - u) * span)
  part(q.one.w, 0, 0.37)
  part(q.one.s, 0.12, 0.42)
  part(q.one.x, 0.25, 0.44)
  part(q.e, 0.31, 0.49)
  const r = q.zero
  part(r.half, 0.37, 0.56)
  part(r.z, 0.4, 0.71)
  part(r.s, 0.48, 0.75)
  part(r.c, 0.54, 0.85)
  part(r.p, 0.65, 0.84)
  part(r.prior, 0.68, 1)
}
function boxed(t) {
  const p = E(t, 3127.18, 3129.04)
  if (t < 3129.18) logRow(t, 174, 1 - E(t, 3126.99, 3128.1))
  if (t < 3131.85) {
    const q = compact(mix(426, 146, p), mix(662, 408, p))
    scope(1 - E(t, 3130.95, 3131.85), () => {
      paint(q.one, t, 0)
      paint(q.zero, t, 0)
      drawPart(q.e, t, 0)
    })
  }
  const f = finalPair(mix(721, 349, E(t, 3131.48, 3132.93)))
  regroup(f, t, 3128.43, 2.34)
  const p0 = plane(t, 643, 3137.55)
  const l = span(f.one.w, f.one.s),
    r = span(f.zero.half, f.zero.prior)
  const a = win(t, 3137.21, 3140.82, 0.77)
  brace(l.x, 472, l.w, 33, G, a)
  brace(r.x, 472, r.w, 33, Y, a)
  underline(l, t, 3140.39, 3143.59, G)
  underline(f.one.x, t, 3143.18, 3145.84, green)
  select(r, t, 3145.04, 3150.43, red, 25)
  underline(p0.c, t, 3148.12, 3151.77, Y)
  pen(f.one.x, t, 3155.27, 3160.86, 11, red)
  underline(r, t, 3160.18, 3163.64, red)
}
function phase(k, y1 = 354, y2 = 694) {
  const one = fit('top' + k, 960, y1, 68, 1701),
    zero = fit('bot' + k, 960, y2, 68, 1701)
  return { one, zero, e: { id: 'eq', x: 960, y: (y1 + y2) / 2, s: 70 } }
}
function migrate(t, old, next, start, end, dx) {
  const p = E(t, start, end),
    a = { ...old.one, ...old.zero },
    b = { ...next.one, ...next.zero }
  for (let key of Object.keys(a)) {
    if (!b[key]) {
      drawPart(a[key], t, 0, 1, 1 - E(p, 0.1, 0.58))
      continue
    }
    let m = a[key],
      n = b[key]
    let moving = abs(n.y - m.y) > 139
    const targetRow = dx < 0 ? n.y < 500 : n.y > 500
    // Leave a gap before the travelling term arrives and only close the
    // old gap once the term has lifted off its original row.
    const h = move(m, n, moving ? E(p, 0.17, 0.83) : targetRow ? E(p, 0, 0.49) : E(p, 0.51, 1))
    if (moving) h.y = mix(m.y, n.y, E(p, 0, 1))
    const signFlip = (key === 's1' || key === 'pz1') && moving
    let alpha = signFlip ? E(p, 0.39, 0.57) : 1
    if (alpha < 1) drawPart({ ...h, id: m.id }, t, 0, 0.2, 1 - alpha)
    drawPart(h, t, 0, 0.2, alpha)
  }
  for (let key of Object.keys(b)) if (!a[key]) drawPart(b[key], t, 0, 1, E(p, 0.57, 0.8))
  drawPart(old.e, t, 0, 1, 1 - win(p, 0.12, 0.88, 0.19))
}
function reorder(t) {
  const fade = E(t, 3163.03, 3164.68)
  const held = finalPair(349)
  drawPair(held, t, 0, 1 - fade)
  underline(span(held.zero.half, held.zero.prior), t, 3160.18, 3163.64, red)
  plane(t, 643, 0, 90, 1 - fade)
  if (!fade) return
  const a = phase(0),
    b = phase(1),
    d = phase(2),
    e = phase(3)
  const fixed = E(t, 3187.62, 3190.71)
  const ready = E(t, 3191.31, 3193.55)
  const short = E(t, 3197.7, 3199.56)
  const h = logRow(t, 125, fade * (1 - E(t, 3186.92, 3188.56)))
  underline(h.zero.l, t, 3165.1, 3166.75, red)
  underline(span(h.zero.l, h.zero.r), t, 3166.33, 3170.75, red)
  underline(h.one.prior, t, 3180.85, 3184.88, P)
  underline(h.zero.prior, t, 3181.19, 3184.88, P)
  scope(E(t, 3164.44, 3165.27) * (1 - short), () => {
    if (t <= 3171.91) migrate(t, a, b, 3168.47, 3171.81, 281)
    else if (t <= 3178.3) migrate(t, b, d, 3172.49, 3176.72, -185)
    else if (t < 3187.4) migrate(t, d, e, 3181.63, 3185.52, 69)
    else {
      // Combine the two log terms only after their signs have changed sides.
      const z = phase(3, mix(354, 154, fixed), mix(694, 416, fixed))
      paint(z.one, t, 0)
      paint(z.zero, t, 0)
      drawPart(z.e, t, 0)
      let f = finalPair(728)
      if (ready > 0 && t < 3197.7) {
        const ratio = f.zero.prior
        regroup(f, t, 3191.31, 2.18)
        underline(ratio, t, 3194.12, 3198.01, P)
      }
      underline(span(z.zero.z0, z.zero.z1), t, 3193.41, 3198.01, P)
    }
    underline(a.one.a1, t, 3166.88, 3168.84, Y)
    underline(b.zero.a1, t, 3171.13, 3172.91, Y)
    underline(d.one.g1, t, 3175.21, 3178.45, G)
    underline(d.one.g0, t, 3175.62, 3178.65, G)
    underline(span(d.zero.h1, d.zero.a0), t, 3177.8, 3180.46, Y)
    if (t > 3185.01 && t < 3186.72) {
      underline(e.zero.z1, t, 3185.01, 3186.72, P)
    }
  })
}
function closing(t) {
  const p = E(t, 3199.03, 3200.14)
  const leave = E(t, 3224.44, 3225.42)
  const k = E(t, 3213.98, 3216.4)
  // Keep the completed boundary in view as the two expanded rows change.
  const q = finalPair(mix(728, 665, E(t, 3197.7, 3200.14)) - k * 281)
  drawPair(q, t, 0, 1 - leave)
  if (t < 3198.01) underline(q.zero.prior, t, 3194.12, 3198.01, P)
  scope(p * (1 - leave), () => {
    const raw = {
      one: fit('out1', 960, 164, 66, 1610),
      zero: fit('out0', 960, 411, 66, 1610),
      e: { id: 'eq', x: 960, y: 290, s: 65 }
    }
    const reduced = compact(164, 411)
    if (k < 1) {
      scope(1 - E(t, 3213.73, 3214.87), () => {
        shrink(t, raw, reduced, 3211.1, 2.44)
        for (let m of [raw.one, raw.zero]) {
          strokeOver(m.q, t, 3209.26, 3211.7, red)
          underline(m.lin, t, 3201.21, 3206.19, G)
          underline(m.const, t, 3202.19, 3206.52, Y)
          pen(m.q, t, 3206.61, 3209.9, 14, sky)
        }
      })
    }
    const r = plane(t, 678, 3216.64, 87)
    underline(span(q.one.w, q.one.x), t, 3219.84, 3224.81, G)
    underline(span(q.zero.half, q.zero.prior), t, 3222, 3225.35, Y)
    pen(r.c, t, 3223.36, 3225.53, 11, Y)
  })
}
function draw(t) {
  if (t < 2849.05) opening(t)
  else if (t < 2924.2) blocks(t)
  if (t > 2919.96 && t <= 2942.64) summary(t)
  if (t > 2941.22 && t < 3018.95) field(t)
  if (t >= 3018 && t < 3126.88) blueBoard(t)
  if (t >= 3126.88 && t < 3163.03) boxed(t)
  if (t >= 3163.03 && t < 3199.58) reorder(t)
  if (t >= 3197.7 && t < 3225.88) closing(t)
  if (t >= 3224.85) field(t, true)
}
module.exports = { init, draw }
