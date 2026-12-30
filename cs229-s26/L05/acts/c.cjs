// L05 c · original lecture clock 970.700–1432.300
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
  await prep('c5' + id, latex, colors)
}
function put(id, x, y, s, t, a, d = 1.3, opacity = 1) {
  write('c5' + id, x, y, s, t, a, a + d, opacity)
}
function metric(id, x, y, s) {
  const m = book.get('c5' + id),
    [a, b] = slot('c5' + id, x, y, s)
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
    x = m.x - m.w * 0.56,
    y = m.y + m.h / 2 + dy
  if (p > 0)
    curve(
      [
        [x, y],
        [x + m.w * 0.32, y + 2],
        [x + m.w * 0.64, y - 3],
        [x + m.w * 1.12, y - 2]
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
  1319.34: [7, 20, -1, 0, 3.5]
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
const { sqrt, max, min, abs, hypot, atan2, log } = Math
const tau = 2 * PI,
  grey = '#8BACC9',
  navy = '#173968',
  pink = '#FF7590'
const { createCanvas } = require('../../core/base.cjs')
const previous = require('./b.cjs')
async function init() {
  await previous.init()
  const sig = T`\Sigma`,
    mu = T`\mu`,
    inv = T`\Sigma^{-1}`
  for (let [key, str, col] of [
    ['Sigma', sig, C],
    ['mu', mu, Y],
    ['i', 'i', W],
    ['j', 'j', W],
    ['x', 'x', G],
    ['x1', 'x_1', W],
    ['x2', 'x_2', W],
    ['p', 'p(x)', W],
    ['height', 'p', G],
    ['I', 'I', C],
    ['A', T`\Sigma=I`, C],
    ['diag', T`\Sigma=\operatorname{diag}(3,0.5)`, C],
    ['diagSym', T`\Sigma=\operatorname{diag}(\sigma_1^2,\sigma_2^2)`, C],
    ['hand', T`\Sigma=\operatorname{diag}(1,5)`, C],
    ['unit', T`\sigma`, C],
    ['pos', T`\Sigma_{12}>0`, C],
    ['neg', T`\Sigma_{12}<0`, C],
    ['ok', T`\lambda_1,\lambda_2>0`, Y],
    ['nonneg', T`\Sigma_{ii}\geq 0`, C],
    ['v1', T`\sigma_1^2`, C],
    ['v2', T`\sigma_2^2`, C],
    ['off', T`\Sigma_{12}`, C],
    ['eq', '=', W],
    ['0', '0', W],
    ['z', '0', pink],
    ['ind', T`x_1\perp x_2`, G],
    ['Xi', 'x_i', G],
    ['Xj', 'x_j', G],
    ['prec', inv, C],
    ['sij', T`\Sigma_{ij}`, C],
    ['Sii', T`\Sigma_{ii}`, C],
    ['Sjj', T`\Sigma_{jj}`, C],
    ['var', T`\Sigma_{ii}=\operatorname{Var}(x_i)`, C],
    ['one', '1', C],
    ['five', '5', C],
    ['three', '3', C],
    ['half', '0.5', C],
    ['lambda1', T`\lambda_1`, Y],
    ['lambda2', T`\lambda_2`, Y],
    ['ldots', T`\cdots`, W],
    ['vdots', T`\vdots`, W],
    ['ddots', T`\ddots`, W],
    ['metric', T`(x-\mu)^\top\Sigma^{-1}(x-\mu)`, W],
    ['xi', T`x_i`, G],
    ['xj', T`x_j`, G],
    ['xN', T`x_{-\{i,j\}}`, W],
    ['left', T`\big(`, W],
    ['right', T`\big)`, W],
    ['is', T`(\Sigma^{-1})_{ij}`, C],
    ['zero', T`(\Sigma^{-1})_{ij}=0`, C],
    ['ell', T`\lambda_1,\lambda_2`, C],
    ['same', T`p(x)=\text{constant}`, W],
    ['mark', T`\times`, Y],
    ['sub', 'ij', W],
    ['plus', '+', pink],
    ['minus', '-', pink],
    ['d11', T`\Sigma_{11}`, C],
    ['d22', T`\Sigma_{22}`, C],
    ['d21', T`\Sigma_{21}`, C]
  ])
    await prep('c5' + key, str, col)
  const eq = ['eq', '=', W],
    sv = ['sig', sig, C],
    invT = ['inv', inv, C]
  await register('I', [sv, eq, ['I', 'I', C]])
  await register('M', [['l', T`(x-\mu)^\top`, W], invT, ['r', T`(x-\mu)`, W]])
  await register('cond', [
    ['i', 'x_i', G],
    ['op', T`\perp`, W],
    ['j', 'x_j', G],
    ['bar', T`\mid`, W],
    ['rest', T`x_{-\{i,j\}}`, W]
  ])
  await register('ij', [['head', T`(\Sigma^{-1})_{ij}`, C], eq, ['zero', '0', pink]])
}
const I = [1, 1, 0],
  diag = [3, 0.5, 0],
  tall = [1, 5, 0]
// Screen fits to the two unnumbered panels at 1152 s, not measured data.
// Order: var(x1), var(x2), cov(x1,x2). At unit scale det(I)=1.
const plus = [2, 1, 1.19],
  minus = [2, 1.5, -1.3]
const det = ([u, v, h]) => u * v - h * h
const blend = (a, b, k) => a.map((v, i) => mix(v, b[i], k))
function eig([u, v, h]) {
  const delta = hypot((u - v) * 0.5, h),
    d = (u + v) * 0.5
  return [sqrt(d + delta), sqrt(d - delta), atan2(2 * h, u - v) / 2]
}
function rotated(u, v, a) {
  const r = cos(a),
    s = sin(a)
  return [u * r * r + v * s * s, u * s * s + v * r * r, (u - v) * r * s]
}
function star(x, y, r = 12, col = Y) {
  line(x - r, y, x + r, y, K, 9)
  line(x, y - r, x, y + r, K, 9)
  line(x - r, y, x + r, y, col, 5)
  line(x, y - r, x, y + r, col, 5)
}
function oval(x, y, a, b, theta, col, w = 3, alpha = 1, p = 1, fill = 0) {
  if (p <= 0.001 || alpha <= 0.001) return
  c.beginPath()
  c.ellipse(x, y, a, b, theta, 0, p * tau)
  if (fill)
    scope(fill * alpha, () => {
      c.fillStyle = col
      c.fill()
    })
  if (w) stroke(col, w, alpha)
}
function dash(x, y, u, v, col, w = 3, a = 1) {
  scope(a, () => {
    c.setLineDash([10, 12])
    line(x, y, u, v, col, w)
  })
}
function bracePair(x, y, w, h, t, start, opacity = 1) {
  let p = E(t, start, start + 0.91)
  if (p <= 0.001) return
  for (let i of [-1, 1]) {
    let side = x + (i * w) / 2,
      low = y - h / 2,
      high = y + h / 2
    segment(side - 19 * i, low, side, low, W, t, start, 0.21, opacity)
    segment(side, low, side, high, W, t, start + 0.17, 0.6, opacity)
    segment(side, high, side - 19 * i, high, W, t, start + 0.68, 0.2, opacity)
  }
}
function grid(x, y, s, t, a, opt = {}) {
  const { lim = 4, axes = 1, labels = 1 } = opt
  const p = E(t, a, a + 1.23)
  const range = (lim + 0.18) * s
  scope(p * axes, () => {
    for (let k = -lim; k <= lim; k++) {
      if (!k) continue
      line(x - s * lim, y + s * k, x + s * lim, y + s * k, navy, 1.65)
      line(x + s * k, y - s * lim, x + s * k, y + s * lim, navy, 1.65)
    }
    arrow(x - range, y, x + range, y, grey, 2.7, 1, 15)
    arrow(x, y + range, x, y - range, grey, 2.7, 1, 15)
  })
  const fs = min(52, s * 0.69)
  put('x1', x + range + 37, y, fs, t, a + 0.4, 0.78, axes * labels)
  put('x2', x, y - range - 29, fs, t, a + 0.56, 0.78, axes * labels)
}
// The same level-set parametrisation drives the plan view and all projections.
const radii = [0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map(v => sqrt(-2 * log(v)))
function contours(x, y, s, S, t, start, opt = {}) {
  const {
    mu = [0, 0],
    origin = 1,
    levels = radii,
    hot = -1,
    fill = 0.108,
    lineWidth = 3.6,
    angles = 0,
    offset = 0
  } = opt
  const [a, b, w] = eig(S)
  x += mu[0] * s
  y -= mu[1] * s
  for (let j = 0; j < levels.length; j++) {
    const k = levels[j]
    const onset = start + 0.18 * (5 - j),
      p = E(t, onset, onset + 1.1)
    if (p < 0.001) continue
    const A = a * s * k,
      B = b * s * k
    // Bring the interior in as the trace closes, without flashing the entire disc.
    oval(x, y, A, B, -w, C, lineWidth, p, p, fill * E(t, onset + 0.8, onset + 1.26))
    if (hot === j) oval(x, y, A, B, -w, W, lineWidth + 2, 1)
  }
  function point(r, angle) {
    return [
      x + s * r * (a * cos(angle) * cos(w) - b * sin(angle) * sin(w)),
      y - s * r * (a * cos(angle) * sin(w) + b * sin(angle) * cos(w))
    ]
  }
  if (angles > 0) {
    for (let j = 0; j < 2; j++) {
      const col = j === 0 ? P : sky
      let theta = (j * PI) / 2 + offset
      let [u, v] = point(-1.98, theta),
        [U, V] = point(1.98, theta)
      dash(u, v, x, y, col, 3.4, angles)
      arrow(x, y, U, V, col, 4.6, angles, 19)
    }
  }
  if (origin) scope(origin * E(t, start, start + 0.66), () => star(x, y))
  return { x, y, a, b, w, point }
}
// 3D renderer. Each ribbon is a y=constant section of the analytic density.
// Sweep from back to front for exact occlusion in this azimuth range.
// Colour is absolute within each surface. Camera elevation controls foreshortening.
const ramps = [
  [29, 47, 127],
  [21, 107, 197],
  [12, 180, 202],
  [72, 223, 190],
  [231, 247, 110],
  [255, 199, 56]
]
const stops = [0, 0.072, 0.22, 0.51, 0.84, 1]
function color(v) {
  let n = 0
  while (n + 2 < stops.length && v > stops[n + 1]) n++
  const p = (v - stops[n]) / (stops[n + 1] - stops[n])
  return 'rgb(' + ramps[n].map((u, i) => Math.round(mix(u, ramps[n + 1][i], p))).join(',') + ')'
}
const gradientColors = Array.from({ length: 801 }, (_, i) => color(i / 800))
function frame(x, y, s, peak, theta, el, S) {
  const h = (peak * cos(el)) / sqrt(det(S))
  let dx = [s * cos(theta), s * sin(theta) * sin(el)]
  let dy = [s * sin(theta), -s * cos(theta) * sin(el)]
  let proj = (u, v, z = 0) => [x + dx[0] * u + dy[0] * v, y + dx[1] * u + dy[1] * v - h * z]
  return { x, y, s, theta, el, S, peak, h, dx, dy, proj }
}
function sCanvas(d) {
  return d.s > 62
}
function bellLayer(ctx, d) {
  const { x, y, h, dx, dy, S } = d
  const [u, v, q] = S,
    d2 = 0.5 / det(S)
  const n = abs(q) > 0.1 ? 90 : 60,
    m = 84
  const row = j => {
    let b = 4 - (8 * j) / n,
      y0 = y + dy[1] * b,
      x0 = x + dy[0] * b
    let coords = new Float64Array(3 * (m + 1))
    for (let i = 0; i <= m; i++) {
      let a = -4 + (8 * i) / m,
        z = exp(-d2 * (v * a * a + u * b * b - 2 * q * a * b))
      coords[i * 3] = x0 + dx[0] * a
      coords[i * 3 + 1] = y0 + dx[1] * a - h * z
      coords[i * 3 + 2] = z
    }
    return coords
  }
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  let prev = row(0)
  for (let j = 1; j <= n; j++) {
    let next = row(j)
    let g = ctx.createLinearGradient(next[0], 0, next[m * 3], 0)
    for (let k = 0; k <= m; k += 3) {
      let i = k * 3 + 2,
        z = (next[i] + prev[i]) / 2
      g.addColorStop(k / m, gradientColors[Math.round(z * 800)])
    }
    ctx.beginPath()
    ctx.moveTo(prev[0], prev[1])
    for (let i = 1; i <= m; i++) ctx.lineTo(prev[i * 3], prev[i * 3 + 1])
    for (let i = m; i >= 0; i--) ctx.lineTo(next[i * 3], next[i * 3 + 1])
    ctx.closePath()
    ctx.fillStyle = g
    ctx.fill()
    ctx.strokeStyle = g
    ctx.lineWidth = 1.32
    ctx.stroke()
    ctx.beginPath()
    if ((j - 1) % 5 === 0) {
      ctx.moveTo(prev[0], prev[1])
      for (let i = 1; i <= m; i++) ctx.lineTo(prev[i * 3], prev[i * 3 + 1])
    }
    for (let k = 0; k <= m; k += 6) {
      let i = k * 3
      ctx.moveTo(prev[i], prev[i + 1])
      ctx.lineTo(next[i], next[i + 1])
    }
    ctx.strokeStyle = 'rgba(142,244,255,.52)'
    ctx.lineWidth = 1.54
    ctx.stroke()
    prev = next
  }
}
const cache = new Map()
function surface(d, t, start, alpha = 1, animate = true, labels = true, slot = 0) {
  const { x, y, s, proj, S, theta, el, peak } = d
  const p = E(t, start, start + 1.47),
    fs = min(57, 0.64 * s)
  if (p < 0.001 || alpha < 0.001) return
  scope(p * alpha, () => {
    const curveKey = [theta, el, peak, s, ...S].join('/')
    if (!animate) {
      let o = cache.get(slot)
      if (!o || o.key !== curveKey) {
        const w = Math.ceil(12 * s),
          h = Math.ceil(12 * s + peak * 1.25)
        const layer = createCanvas(w, h)
        const center = Math.floor(6 * s + peak * 1.25)
        bellLayer(layer.getContext('2d'), frame(w / 2, center, s, peak, theta, el, S))
        o = { key: curveKey, layer, cx: w / 2, cy: center }
        cache.set(slot, o)
      }
      c.drawImage(o.layer, x - o.cx, y - o.cy)
    } else bellLayer(c, d)
    for (let i of [0, 1]) {
      let pt = j => (i ? proj(4, j) : proj(j, -4))
      arrow(...pt(-4), ...pt(4.29), W, 3.2, 1, 16)
      for (let j = -4; j <= 4; j++) {
        let [u, v] = pt(j)
        line(u, v, u + (i ? 8 : -6), v + 10, W, 2.2)
      }
      let [u, v] = pt(0.3)
      if (labels) put(i ? 'x2' : 'x1', u + (i ? 42 : -23), v + 61, fs, t, start + 1, 0.82, +labels)
    }
  })
}
function camera(t) {
  const lean = E(t, 971.02, 975.85),
    spin = E(t, 974.45, 989.6),
    right = E(t, 991.39, 995.97)
  const compare = E(t, 1018.72, 1021.33)
  let x = mix(mix(mix(1432, 960, lean), 643, right), 376, compare)
  let y = mix(mix(395, 548, lean), 442, compare)
  let s = mix(mix(69, 91, lean), 46, compare),
    peak = mix(487, 263, compare)
  const theta = mix(mix(0.15, 0.81, spin), 0.46, compare)
  const el = mix(PI / 2, 0.428, lean)
  const f = frame(x, y, s, peak, theta, el, I)
  // The last contour plot of the Mahalanobis example is also our plan
  // view. Keep the same x, direction and four radii until the surface rises.
  if (t < 972.76) {
    const change = E(t, 970.7, 972.48)
    scope(1 - E(t, 970.72, 971.82), () => {
      c.beginPath()
      c.rect(0, 0, 1080, 888)
      c.clip()
      previous.draw(970.7)
    })
    scope(1 - E(t, 971.38, 972.74), () => {
      const z = mix(1, (s * 2.98) / 265, change)
      c.translate(x, y + 53 * (1 - change))
      c.scale(z, z)
      c.translate(-1432, -448)
      c.beginPath()
      c.rect(1080, 0, 840, 888)
      c.clip()
      previous.draw(970.7)
    })
  }
  surface(f, t, 971.25, 1, lean < 1 || spin < 1 || compare > 0, 1 - E(t, 1018.72, 1019.83))
  if (right > 0 && compare < 1) {
    const u = 1494,
      v = 460,
      k = 67
    let show = E(right, 0.68, 1) * (1 - compare)
    scope(show, () => {
      grid(u, v, k, t, 991.42)
      const z = contours(u, v, k, I, t, 991.53, { levels: [0.68, 1.22, 1.69, 2.13, 2.61, 3.22] })
      let activity = win(t, 992, 1001.16, 0.94)
      if (activity) {
        const r = 1.69,
          a = mix(0, 2 * PI, E(t, 992.33, 999.86))
        let [a1, b1] = z.point(r, a)
        const pt = f.proj(r * cos(a), r * sin(a), exp(-0.5 * r * r))
        const v2 = f.proj(r * cos(a), r * sin(a))
        disk(a1, b1, 10, G, activity)
        oval(u, v, r * k, r * k, 0, W, 4.8, activity)
        dash(...pt, ...v2, W, 2.7, activity)
        disk(...pt, 8, G, activity)
      }
      put('A', u, 76, 61, t, 1008.98, 2.72)
      put('ind', u, 791, 67, t, 1015.25, 1.68)
    })
  }
  if (t > 998 && t < 1017.5) {
    const a = win(t, 998, 1015.81, 0.84)
    const [u, v] = f.proj(0, 0, 1)
    ray(x, y, u, v + 3, G, t, 998.51, 2.49, a)
    put('height', u + 57, v, 67, t, 1000.2, 0.93, a)
    for (let i = 0; i <= 1; i++) {
      let [a1, b1] = i ? f.proj(4, -4) : f.proj(-4, -4),
        [a2, b2] = i ? f.proj(4, 4) : f.proj(4, -4)
      let t0 = 1003.33 + i * 0.79
      ray(
        a1 + (i ? 18 : -18),
        b1 + 22,
        a2 + (i ? 18 : -18),
        b2 + 22,
        red,
        t,
        t0,
        0.81,
        win(t, t0, 1007, 0.46)
      )
    }
  }
}
function comparison(t) {
  const recall = t > 1105
  const early = 1 - E(t, 1055.6, 1056.63)
  const enter = E(t, 1018.72, 1021.33)
  const show = recall ? win(t, 1138.17, 1150.19, 0.95) : early
  const lift = win(t, 1021.27, 1033.81, 1.41)
  const pan = E(t, 1036.2, 1043.28)
  const twist = E(t, 1045.41, 1050.83)
  const shift = recall ? E(t, 1145.99, 1149.78) : 0
  if (enter === 0 || show < 0.001) return
  const focus = win(t, 1033.61, 1039.54, 0.82)
  for (let i = 0; i < 3; i++) {
    let x = 376 + 584 * i,
      y = 442 - 36 * lift
    const peak = 263
    const alpha = (i ? E(t, 1018.97 + i * 0.34, 1021.22) : 1) * show
    const phase = mix(0.46, 0.93, pan) - 0.6 * twist
    const theta = mix(phase, 0, shift)
    const el = mix(0.428, PI / 2, shift)
    let wide = win(t, 1041.18, 1049.41, 0.84)
    let S = [I, diag, plus][i]
    const la = recall ? 1138 : 1019.81
    if (i || t >= 1021.34 || recall) {
      const moving = (pan > 0 && pan < 1) || (twist > 0 && twist < 1) || shift > 0
      surface(frame(x, y, 46, peak, theta, el, S), t, 0, alpha, moving, false, i + 1)
    }
    const at = y + 201 + 43 * shift
    put(['A', 'diagSym', 'Sigma'][i], x, at, 45, t, la + i * 0.26, 1.14, alpha)
    if (!recall) {
      if (i === 0) pen({ x, y: at, w: 143, h: 49 }, t, 1034.16, 1039.28, 22, red)
      if (i === 1) {
        underline({ x, y: at, w: 364, h: 61 }, t, 1039.91, 1047.38, red)
        let d = E(t, 1047.21, 1049.53)
        if (d > 0 && t < 1055) {
          let p = win(t, 1047.21, 1054.36, 0.62)
          let f = frame(x, y, 46, peak, theta, el, S)
          for (let j of [-1, 1]) ray(x, y, ...f.proj(3.26 * j, 0), Y, t, 1047.42, 2.41, p)
        }
      }
    }
  }
  if (lift)
    scope(lift, () => {
      let val = E(t, 1022.26, 1025.12),
        sharp = E(t, 1025.19, 1026.43)
      let z = 1 + 0.79 * val - 1.18 * sharp
      segment(343, 818, 1575, 818, W, t, 1021.96, 0.87)
      c.beginPath()
      for (let j = 0; j <= 248; j++) {
        let u = 353 + j * 4.9,
          v = (u - 961) / 119
        c.lineTo(u, 818 - (83 * exp(-0.5 * (v / z) ** 2)) / z)
      }
      stroke(G, 5)
    })
}
function chalk(t) {
  let show = win(t, 1056.02, 1106.11, 0.95)
  scope(show, () => {
    let fit = E(t, 1058.65, 1062.22),
      sketch = E(t, 1066.01, 1070.91)
    let x = 647,
      y = 448
    let d = [1, mix(1, 5, fit), 0]
    // A covariance entry is a variance. The drawn semiaxis is scaled by its square root.
    const k = 65
    grid(x, y, 76, t, 1056.17)
    const z = contours(x, y, k, d, t, 1056.13, {
      levels: [0.4, 0.78, 1.16, 1.53, 1.92, 2.23],
      angles: 1 - E(t, 1065.47, 1066.38)
    })
    let xx = 1401,
      yy = 488
    put('diagSym', xx, mix(402, 186, fit), 72, t, 1056.6, 2.1, 1 - E(t, 1061.96, 1062.62))
    put('hand', xx, 186, 68, t, 1062.68, 1.83)
    const r = 90,
      H = 202
    segment(xx, yy, xx + r, yy - 8, red, t, 1066.49, 1.48)
    segment(xx, yy, xx - 13, yy - H, red, t, 1068.42, 1.09)
    const sq = E(t, 1069.77, 1071.31)
    if (sq > 0) {
      c.beginPath()
      for (let j = 0; j <= 192; j++) {
        let a = (3 * PI) / 2 + (tau * sq * j) / 192
        let r0 = 1 + 0.034 * sin(2 * a) + 0.026 * cos(5 * a) + 0.009 * sin(19 * a)
        c.lineTo(xx + r * cos(a) * r0 + 8 * sin(a), yy + H * sin(a) * r0)
      }
      stroke(red, 5)
    }
    // Keep the deliberately wobbly outline as he jokes about his own drawing.
    if (t > 1071) {
      const w = win(t, 1071.38, 1077.21, 1.083)
      curve(
        [
          [1246, 711],
          [1329, 733],
          [1471, 735],
          [1551, 708]
        ],
        red,
        4.4,
        w,
        E(t, 1071.7, 1073.3)
      )
      let courtesy = win(t, 1100.13, 1105.49, 0.7)
      label('Please', 1287, 788, 53, W, courtesy)
      label('Thank you', 1548, 788, 53, Y, courtesy * E(t, 1100.88, 1101.62))
    }
  })
}
function spin(t) {
  const show = win(t, 1105.65, 1138.68, 0.91)
  scope(show, () => {
    const [a, b, w] = eig(plus)
    const grow = E(t, 1114.96, 1117.74),
      rot = E(t, 1117.43, 1119.75)
    const back = E(t, 1112.27, 1114.58)
    const turn = E(t, 1130.5, 1131.91),
      shrink = E(t, 1131.88, 1133.49)
    let old = 1 - back
    let theta = w * (old + rot) - 0.91 * turn
    let S = rotated(
      mix(1, a * a, old + grow) + shrink * 0.91,
      mix(1, b * b, old + grow) + 0.28 * shrink,
      theta
    )
    const f = frame(590, 546, 82, 413, 0.41, 0.465, S)
    let moving =
      (back > 0 && back < 1) || (grow > 0 && grow < 1) || (rot > 0 && rot < 1) || (turn > 0 && shrink < 1)
    surface(f, t, 0, 1, moving, true, 4)
    const x = 1445,
      y = 438,
      s = 84
    grid(x, y, s, t, 1105.18)
    const e = contours(x, y, s, S, t, 1105.53, { angles: E(t, 1112.92, 1114.16) })
    put('mu', x - 239, y - 226, 54, t, 1128.68, 0.93)
    ray(x - 205, y - 195, x - 16, y - 17, Y, t, 1129.03, 0.98)
    let flash = win(t, 1115.1, 1122.54, 0.81)
    if (flash > 0) {
      put('ell', x, 814, 52, t, 1115.6, 1.13, flash)
      let turn = win(t, 1119.14, 1122.16, 0.55)
      if (turn) dash(...e.point(1.82, 0), ...e.point(-1.82, 0), W, 4, turn)
    }
  })
}
function sections(t) {
  const base = 1181.49
  const stretch = E(t, 1182.4, 1186.1),
    pos = E(t, 1200.52, 1202.83)
  const neg = E(t, 1203.84, 1207.05),
    shift = E(t, 1206.23, 1211.66)
  const compare = E(t, 1214.54, 1217.82)
  scope(win(t, 1149.63, 1217.94, 1.09), () => {
    const x = mix(552, 483, shift),
      y = mix(455, 414, shift),
      s = mix(84, 79, shift)
    const S = blend(blend(blend(I, diag, stretch), plus, pos), minus, neg),
      mu = [1.5 * shift, -shift]
    const start = 1149.94
    const axis = win(t, 1185.6, 1199.44, 1.03)
    grid(x, y, s, t, start)
    const z = contours(x, y, s, S, t, start + 0.34, { mu, lineWidth: 4.4 })
    const following = win(t, 1151.25, 1182.81, 1)
    if (following) {
      const u = 1407,
        v = 652,
        k = 112,
        H = 337
      scope(following, () => {
        // The height is shared by the radial slice and its entire level set.
        const value = a => v - H * exp(-0.5 * a * a)
        const progress = E(t, 1151.75, 1155.56)
        arrow(u - 390, v, u + 390, v, W, 3.6, progress, 17)
        arrow(u, v, u, v - H - 52, W, 3.6, progress, 17)
        c.beginPath()
        for (let i = 0; i < 201; i++) {
          const a = mix(-3.4, 3.4, (i * progress) / 200)
          c.lineTo(u + a * k, value(a))
        }
        stroke(C, 5.4)
        put('p', u - 94, v - H - 62, 59, t, 1153.47, 1)
        put('x1', u + 430, v, 53, t, 1153.9, 0.91)
        for (let i = -3; i <= 3; i++) {
          let a = E(t, 1158.74 + 0.23 * (i + 3), 1159.38 + 0.23 * (i + 3))
          line(u + i * k, v - 9, u + i * k, v + 11, W, 3.7, a)
        }
        const r = mix(-3.2, 1, E(t, 1158.29, 1162.57)) + (radii[2] - 1) * E(t, 1163.5, 1165.73)
        const xi = u + k * r,
          yi = value(r),
          angle = tau * E(t, 1165.35, 1171.25)
        const xy = [x + s * r * cos(angle), y - s * r * sin(angle)]
        const h = win(t, 1162.95, 1173.47, 0.81),
          trace = win(t, 1157.77, 1173.95, 1.03)
        dash(xi, v, xi, yi, G, 3, trace)
        disk(xi, yi, 10, G, trace)
        dash(u, yi, xi, yi, grey, 3, h)
        oval(x, y, abs(r) * s, abs(r) * s, 0, W, 4.1, h, E(t, 1163.92, 1165.64))
        arrow(x, y, ...xy, G, 4.8, trace, 17)
        disk(...xy, 9, G, trace)
        brace(u + k / 2, v + 31, k, 17, C, win(t, 1160.99, 1164.47, 0.5))
        put('unit', u + k / 2, v + 91, 57, t, 1161.35, 0.8, win(t, 1161, 1164.81, 0.57))
        put('same', 1407, 799, 58, t, 1167.18, 1.72, win(t, 1166.8, 1173.86, 0.64))
      })
    }
    const echo = win(t, 1173.39, 1181.74, 1.13)
    if (echo) {
      let r = mix(0, 2.95, E(t, 1173.52, 1178.83)) * s
      for (let j = 0; j < 4; j++) {
        const a = (j * PI) / 2
        if (r > 5) arrow(x, y, x + r * cos(a), y - r * sin(a), G, 4.7, echo, 16)
      }
      oval(x, y, r, r, 0, G, 4.1, echo)
      star(x, y)
    }
    put('A', 1407, 132, 82, t, 1173.3, 1.5, 1 - E(t, 1181.07, 1182.4))
    const val = win(t, 1182.26, 1201.08, 1.02)
    if (val) {
      put('diag', 1409, 296, 69, t, 1182.33, 2.71, val)
      bracePair(1409, 553, 437, 259, t, 1184.8, val)
      let ids = ['three', '0', '0', 'half']
      ids.forEach((id, i) => {
        const xx = 1302 + 214 * (i % 2),
          yy = 492 + 122 * Math.floor(i / 2)
        put(id, xx, yy, 72, t, 1185.26 + i * 0.47, 1.02, val)
        if (!i || i === 3)
          pen(
            { x: xx, y: yy, w: i === 0 ? 65 : 108, h: 63 },
            t,
            i ? 1190.8 : 1192.67,
            1197.8,
            14,
            i ? P : sky
          )
      })
      const r = radii[0]
      if (axis) {
        ray(x, y, x + s * r * z.a, y, sky, t, 1192.66, 1.43, axis)
        ray(x, y, x, y - s * r * z.b, P, t, 1190.76, 1.17, axis)
        star(x, y)
      }
    }
    const sign = win(t, 1200.6, 1204.92, 0.72)
    put('pos', 1386, 398, 86, t, 1200.72, 1.37, sign)
    put('neg', 1386, 352, 86, t, 1205.41, 1.21)
    let circle = E(t, 1201.29, 1202.91)
    oval(x, y, z.a * s * 2.04, z.b * s * 2.04, -z.w, red, 4.5, sign, circle)
    if (shift > 0) {
      dash(x, y, z.x, z.y, Y, 4, shift)
      star(z.x, z.y)
      put('mu', 1386, 552, 93, t, 1207.06, 1)
      ray(1275, 561, z.x + 21, z.y + 13, Y, t, 1209.81, 1.43)
    }
  })
}
function matrix2(t, x, y, size, a, zoom = 1, opt = {}) {
  const { vars = ['d11', 'off', 'd21', 'd22'], hot = -1, alpha = 1 } = opt
  const sx = size * 1.75,
    sy = size * 1.01
  const fields = []
  bracePair(x, y, 5.9 * size, 4 * size, t, a, alpha)
  for (let i = 0; i < 4; i++) {
    let u = x + sx * (2 * (i % 2) - 1),
      v = y + sy * (2 * Math.floor(i / 2) - 1)
    fields.push({ x: u, y: v, w: size * 1.87, h: size * 0.96 })
    put(vars[i], u, v, size, t, a + 0.4 + i * 0.28, 0.86, alpha)
    if ((hot === 0 && (i === 0 || i === 3)) || (hot === 1 && (i === 1 || i === 2)))
      oval(u, v, size * 1.07, size * 0.69, 0, hot === 0 ? Y : pink, 4.7, zoom)
  }
  return fields
}
function explain(t) {
  let slide = E(t, 1226.12, 1229.51)
  const pulseA = win(t, 1218.23, 1220.76, 0.61),
    pulseB = win(t, 1220.75, 1225.21, 0.81)
  if (slide < 1)
    scope(E(t, 1216.65, 1218.64), () => {
      for (let i = 0; i < 3; i++)
        scope(1 - E(t, i ? 1226.12 : 1226.97, i ? 1226.97 : 1227.94), () => {
          const x = 370 + 579 * i,
            y = 414,
            s = 62
          const S = [diag, plus, minus][i]
          const m = contours(x, y, s, S, t, 1216.56, { angles: i ? pulseB : pulseA })
          grid(x, y, s, t, 1216.54, { labels: 0 })
          star(x, y)
          put(['diag', 'pos', 'neg'][i], x, 771, i ? 56 : 47, t, 1217.24 + 0.33 * i, 1.32)
        })
    })
  if (slide > 0)
    scope(E(t, 1226.97, 1227.56) * (1 - E(t, 1279.76, 1281.64)), () => {
      let diagonal = E(t, 1247.82, 1251.67)
      const S = blend(minus, diag, diagonal)
      const x = 561,
        y = 440
      scope(E(t, 1227.94, 1229.51), () => {
        grid(x, y, 83, t, 1226.73)
        const a = win(t, 1231.18, 1245.92, 1.07)
        contours(x, y, 83, S, t, 1226.19, { angles: a })
      })
      let focus = win(t, 1229.37, 1239.88, 0.84),
        diagA = win(t, 1245.81, 1252.25, 0.88)
      let m = matrix2(t, 1483, 425, 83, 1226.54, focus, { hot: 1 })
      put('neg', 1483, 146, 76, t, 1229.28, 1.42, 1 - E(t, 1245.1, 1246.33))
      put('ok', 1483, 729, 76, t, 1231.51, 1.6, 1 - E(t, 1245.1, 1246.33))
      if (diagA) {
        for (let i of [0, 3]) oval(m[i].x, m[i].y, 93, 65, 0, Y, 4.6, diagA)
      }
      const isol = win(t, 1250.44, 1255.23, 0.75)
      if (isol) {
        scope(isol, () => {
          for (let i of [1, 2]) {
            box(m[i].x - 76, m[i].y - 57, 152, 114, K)
            put('0', m[i].x, m[i].y, 80, t, 1250.44, 1.01)
          }
        })
      }
      put('nonneg', 1483, 146, 77, t, 1247.36, 1.71)
      put('var', 1483, 694, 66, t, 1255.53, 2.37)
      for (let i of [0, 3]) underline(m[i], t, 1255.3 + i * 0.56, 1262, Y)
      const dominance = win(t, 1263.01, 1276.74, 0.91)
      if (dominance) {
        label('diagonal dominance', 1483, 812, 46, W, dominance)
        let [l, r] = [m[0], m[3]]
        const h = E(t, 1264.72, 1267.21)
        for (let k of [0, 3]) oval(m[k].x, m[k].y, 92, 62, 0, Y, 4.6, dominance, h)
        for (let i of [1, 2]) underline(m[i], t, 1269.01, 1275.64, pink)
      }
    })
}
function pair(t) {
  const pop = E(t, 1280.13, 1281.97)
  const mid = E(t, 1288.41, 1292.71)
  scope(pop * (1 - E(t, 1297, 1298.88)), () => {
    for (let i of [0, 1]) {
      const x = 511 + i * 898,
        y = 369,
        s = 74
      scope(1 - E(t, i ? 1296.95 : 1296.01, i ? 1297.63 : 1297.05), () => {
        grid(x, y, s, t, 1279.93)
        contours(x, y, s, i ? minus : plus, t, 1280.19, { angles: mid })
        put(i ? 'neg' : 'pos', x, 786, 67, t, 1281.87 + i * 0.93, 1.31)
        underline({ x: x - 60, y: 786, w: 116, h: 70 }, t, 1284.39 + 0.27 * i, 1288.4, pink)
      })
    }
  })
}
// Schematic array, showing positions only. Blank cells are intentionally
// unspecified. No sample covariance matrix is being introduced here.
function array(t, x, y, s, inverse, zeros = 0, mark = 0, announce = 0) {
  const dx = 1.27 * s,
    dy = 1.09 * s,
    r = s * 0.43
  const center = (i, j) => [x + (j - 1.5) * dx, y + (i - 1.5) * dy]
  bracePair(x, y, s * 5.71, s * 4.57, t, announce)
  const show = E(t, announce, announce + 0.95)
  scope(show, () => {
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 4; i++) {
        const [u, v] = center(i, j)
        const sel = (i === 1 && j === 3) || (i === 3 && j === 1)
        const col = sel && inverse ? pink : C
        let w = sel ? 2.8 : 2
        box(u - 0.54 * s, v - 0.45 * s, 1.08 * s, 0.9 * s, i === j ? '#163F5A' : '#09283C')
        if (sel) {
          c.beginPath()
          c.rect(u - 0.54 * s, v - 0.45 * s, 1.08 * s, 0.9 * s)
          stroke(col, w, mark)
          if (zeros) put('z', u, v, s * 0.77, t, 0, 1, zeros)
        }
      }
  })
  let p = center(1, 3),
    q = center(3, 1)
  const sz = s * 0.81
  const labels = mark * show
  for (let [id, u, v] of [
    ['i', x - s * 3.36, p[1]],
    ['j', p[0], y - 2.86 * s]
  ]) {
    put(id, u, v, sz, t, announce + 0.83, 0.6, labels)
  }
  if (mark > 0) {
    const f = mark * 0.8
    dash(x - s * 2.58, p[1], p[0] - s * 0.53, p[1], W, 2, f)
    dash(p[0], y - 2.22 * s, p[0], p[1] - s * 0.45, W, 2, f)
  }
  return { p, q }
}
function circlePair(t, alpha, zero, clock) {
  // Both variables are shown with the remaining coordinates fixed.
  const cx = 1441,
    cy = 490,
    r = 70
  const i = 421,
    j = 421
  const x1 = cx - 197,
    x2 = cx + 197
  const span = E(t, clock, clock + 0.94)
  scope(alpha, () => {
    const show = E(t, clock + 0.76, clock + 1.79)
    function draw(x, y, k, duration = 1) {
      disk(x, y, r, K)
      ring(x, y, r, G, 4.6, span)
      put(k, x, y, 68, t, clock + 0.22, duration)
    }
    draw(x1, cy, 'xi')
    draw(x2, cy, 'xj')
    if (zero < 1) {
      line(x1 + r, cy, x2 - r, cy, W, 4.3, span * (1 - zero))
    }
    if (zero > 0) {
      put('xN', cx, 680, 63, t, clock + 0.57, 1.21, zero)
      brace(cx, 603, 420, 31, W, zero)
    }
  })
}
function inversePart(t) {
  const lap = E(t, 1297.13, 1299.47)
  const again = E(t, 1338.13, 1341.46)
  const slide = E(t, 1332.29, 1333.5) * (1 - E(t, 1339.56, 1340.23))
  const pairwise = win(t, 1340.29, 1364.23, 1.9) + win(t, 1388.44, 1405.62, 1.53)
  const card =
    win(t, 1303.07, 1317.3, 1.12) +
    win(t, 1324.37, 1333.26, 0.77) +
    win(t, 1363.07, 1389.68, 1.16) +
    E(t, 1404.7, 1405.92)
  const derive = win(t, 1316.2, 1325.14, 1.07)
  const marked =
    win(t, 1304.12, 1332.96, 0.75) + win(t, 1343.14, 1356.45, 1.13) + win(t, 1363.82, 1417.93, 0.94)
  const z = E(t, 1307.62, 1309.42)
  const x = 528,
    y = 481
  const final = E(t, 1418.37, 1419.14)
  const sweep = E(t, 1296.54, 1297.61)
  scope(sweep * (1 - final), () => {
    // The inverse stays in view while the teacher returns to the same quadratic.
    let pass = 1 - win(t, 1331.67, 1340.09, 0.64)
    scope(pass, () => {
      const headY = 123
      put('prec', x, headY, 91, t, 1297.05, 1.74)
      const s = 96
      const { p } = array(t, x, y, s, true, z, marked, 1297.19)
      if (marked && t > 1306.5) {
        for (let start of [1308.09, 1349.2, 1368.37, 1405.15]) {
          pen({ x: p[0], y: p[1], w: 66, h: 66 }, t, start, start + 3.2, 16, pink)
        }
      }
      put('zero', x, 802, 63, t, 1308.12, 1.62)
    })
    const alt = 1 - E(t, 1302.33, 1303.97)
    const compare = max(alt, pairwise)
    if (compare > 0)
      scope(compare * E(t, 1297.63, 1298.04), () => {
        const bx = 1400
        let start = t < 1338 ? 1297.36 : t < 1377 ? 1340.15 : 1389.3
        put('Sigma', bx, 123, 86, t, start, 1.21)
        array(t, bx, y, 96, false, 0, marked, start)
        put('sij', bx, 802, 65, t, start + 1.21, 0.88, marked)
        ray(1035, 473, 862, 473, W, t, start + 1.18, 1.15)
        if (t > 1340 && t < 1364) {
          underline({ x: 528, y: 123, w: 186, h: 87 }, t, 1349.09, 1351.84, Y)
          underline({ x: 1400, y: 123, w: 83, h: 85 }, t, 1352.54, 1356.24, Y)
          put('mu', 1234, 123, 77, t, 1353.97, 0.91, win(t, 1353.77, 1357.25, 0.67))
        }
        if (t > 1388) {
          underline({ x: 1400, y: 123, w: 90, h: 86 }, t, 1391.24, 1397.31, Y)
          underline({ x: 528, y: 123, w: 182, h: 86 }, t, 1403.51, 1416.74, Y)
        }
      })
    if (card > 0) {
      const start = t < 1320 ? 1304.06 : t < 1337 ? 1324.69 : t < 1399 ? 1363.63 : 1404.53
      scope(card, () => {
        const m = row('cond', 1441, 269, 68)
        const a = E(t, start + 2.19, start + 3.93) * z
        // Write the conditioning bar with the relation, never an unqualified
        // assertion of marginal independence in higher dimensions.
        paint(m, t, start + 2.26, 0.13, 0.85, a)
        circlePair(t, 1, z, start)
        underline(m.rest, t, 1377.23, 1382.89, pink)
        underline(m.op, t, 1409.24, 1413.72, pink)
        underline({ x: 528, y: 802, w: 331, h: 76 }, t, 1411.73, 1416.74, pink)
      })
    }
    if (derive) {
      scope(derive, () => {
        const m = row('M', 1432, 457, 62)
        paint(m, t, 1316.91, 0.43, 1.52)
        pen(m.inv, t, 1319.34, 1323.74, 16, pink)
        underline(m.r, t, 1321.52, 1324.92, C)
      })
    }
    if (slide) {
      scope(slide, () => {
        const p = E(t, 1333.03, 1336.88)
        const u = 543,
          v = 407,
          k = 76
        scope(E(t, 1332.31, 1333.06) * (1 - E(t, 1338.73, 1339.45)), () => {
          grid(u, v, k, t, 1332.28)
          contours(u, v, k, minus, t, 1332.06, { mu: [1.5 * p, -p] })
          if (p) dash(u, v, u + k * 1.5 * p, v + k * p, Y, 3.7)
        })
        put('mu', 1333, 335, 102, t, 1333.26, 0.76)
        put('Sigma', 1333, 562, 85, t, 1335.47, 1.13)
        scope(1 - E(t, 1338.73, 1339.45), () =>
          ray(1221, 385, u + k * 1.5 + 18, v + k - 3, Y, t, 1333.97, 1.74)
        )
      })
    }
  })
  if (final > 0)
    scope(E(t, 1418.93, 1419.67), () => {
      // End on the contour reading the class will actually use, keeping both
      // signs and the shifted mean in view through the pause before GDA.
      for (let i of [0, 1]) {
        const xx = 499 + 904 * i,
          yy = 405
        grid(xx, yy, 75, t, 1417.37)
        contours(xx, yy, 75, i ? minus : plus, t, 1417.31 + 0.36 * i, { mu: i ? [1.5, -1] : [0, 0] })
        put(i ? 'neg' : 'pos', xx, 814, 66, t, 1419.35 + i * 0.31, 1.35)
      }
    })
}
function draw(t) {
  if (t < 1021.34) camera(t)
  if ((t >= 1018.72 && t < 1059) || (t >= 1137.88 && t < 1150.64)) comparison(t)
  if (t >= 1055.91 && t < 1106.8) chalk(t)
  if (t >= 1105.43 && t < 1139.37) spin(t)
  if (t >= 1149.62 && t < 1218) sections(t)
  if (t >= 1216.62 && t < 1281.65) explain(t)
  if (t >= 1279.91 && t < 1298.9) pair(t)
  if (t >= 1296.53) inversePart(t)
}
module.exports = { init, draw }
