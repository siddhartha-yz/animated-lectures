'use strict'
// L05 Spring 2026, time in seconds of the original recording.
// GDA likelihood and estimators, 2080.883 to 2792.067.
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
  box,
  arrow
} = require('../../core/stage.cjs')
const { PI, cos, sin, exp, min, max, abs } = Math
const V = '#FF685F',
  light = '#ABBDCA',
  amber = '#FFAE41'
const token = k => 'e5' + k
function glyph(k, x, y, s, t, a, d = 1, alpha = 1) {
  write(token(k), x, y, s, t, a, a + d, alpha)
}
function Eq(id, t, X, Y0, z, a = 1, start = 0, step = 0.26, duration = 0.93, draw = null) {
  const pos = {}
  for (const [j, [part]] of specs[id].entries()) {
    const key = token(id + ':' + part),
      m = book.get(key)
    const [u, v] = slot(key, X, Y0, z)
    pos[part] = { x: u, y: v, w: m.w * z, h: m.h * z, key, size: z }
    const s = start + j * step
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
  2567: [7, 15, 1, 0, 3.06],
  2579: [6, 13, -3, 0, 3.12],
  2739: [11, 17, 0, 0, 3.22],
  2097.5: [23, 22, 0, 0, 4.65],
  2118.8: [4, 19, 0, 0, 4.62],
  2125.33: [8, 18, 0, 0, 3.7],
  2134.17: [8, 20, 0, 0, 4.5],
  2146.17: [22, 22, 0, 0, 3.52],
  2146.83: [22, 22, 0, 0, 3.52],
  2153.5: [22, 22, 0, 0, 3.52],
  2193.35: [6, 16, 0, 0, 3.54],
  2206.17: [6, 17, 0, 0, 3.56],
  2221.5: [19, 19, 0, 0, 3.65],
  2294.5: [5, 14, 0, 0, 4.53],
  2300.83: [29, 14, 0, -5, 7.82, 0],
  2306.17: [24, 12, 0, 5, 6.48, 0],
  2327.5: [28, 17, 0, 0, 5.3],
  2329.25: [28, 17, 0, 0, 5.3],
  2374.83: [8, 16, 3.5, 0, 3.5],
  2376.17: [5, 16, -3, 0, 3.6],
  2377.8: [8, 16, 3.5, 0, 3.5],
  2378.67: [5, 16, -3, 0, 3.6],
  2382.5: [6.5, 19, 1.5, -1, 3.92, -14],
  2440.07: [5, 16, -3, 0, 3.6],
  2554.67: [8, 21, 0, 0, 4.4],
  2577.5: [6, 13, -3, 0, 3.12],
  2584.5: [8, 18, 0, 0, 3.49],
  2592.83: [8, 17, 0, 0, 3.5],
  2603.33: [8, 17, 0, 0, 3.5],
  2631.83: [8, 17, 0, 0, 3.5],
  2669.33: [20, 16, 0, 0, 5],
  2741.33: [14, 23, 0, 0, 5.25],
  2761.67: [18, 19, 0, 0, 4.55],
  2784.52: [11, 19, 0, 0, 3.5]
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
const { cat, elephant } = require('./animals.cjs'),
  points = require('./a-points.json')
const ice = '#DEEBF8',
  colors = [amber, ice],
  tau = PI * 2
const centers = points.map(set => [0, 1].map(j => set.reduce((r, v) => r + v[j], 0) / set.length))
// All projected observations are reused under translation, including in the pooled cloud.
const scatter = points.flatMap((set, j) => set.map(([x, y]) => [x - centers[j][0], y - centers[j][1]]))
const [xx, xy, yy] = [0, 1, 2].map(
  j => scatter.reduce((r, [u, v]) => r + [u * u, u * v, v * v][j], 0) / scatter.length
)
const rot = 0.5 * Math.atan2(2 * xy, xx - yy),
  ev = Math.hypot(xx - yy, 2 * xy)
const [rx, ry] = [1, -1].map(s => Math.sqrt((xx + yy + s * ev) / 2))
const specs = {
  params: [
    ['l', '(', W],
    ['p', '\\phi', P],
    ['a', ',', W],
    ['m', '\\mu_0', Y],
    ['b', ',', W],
    ['n', '\\mu_1', Y],
    ['c', ',', W],
    ['s', '\\Sigma', C],
    ['r', ')', W]
  ],
  residual: [
    ['l', '(', W],
    ['x', 'x^{(i)}', G],
    ['sub', '-', W],
    ['m', '\\mu_{y^{(i)}}', Y],
    ['r', ')', W]
  ],
  trans: [
    ['l', '(', W],
    ['x', 'x^{(i)}', G],
    ['sub', '-', W],
    ['m', '\\mu_{y^{(i)}}', Y],
    ['r', ')^{T}', W]
  ],
  quadT: [
    ['l', '(', W],
    ['x', 'x^{(i)}', G],
    ['sub', '-', W],
    ['m', '\\mu_1', Y],
    ['r', ')^T', W]
  ],
  quad: [
    ['l', '(', W],
    ['x', 'x^{(i)}', G],
    ['sub', '-', W],
    ['m', '\\mu_1', Y],
    ['r', ')', W]
  ]
}
const atoms = {
  l: ['L', W],
  ell: ['\\ell', W],
  ll: ['\\log L', W],
  eq: ['=', W],
  data: ['\\{(x^{(i)},y^{(i)})\\}_{i=1}^n', G],
  joint: ['P(x^{(i)},y^{(i)})', G],
  param: ['P(x^{(i)},y^{(i)};\\phi,\\mu_0,\\mu_1,\\Sigma)', W],
  prod: ['\\prod_{i=1}^n', W],
  sum: ['\\sum_{i=1}^n', W],
  cond: ['P(x^{(i)}\\mid y^{(i)})', C],
  prior: ['P(y^{(i)})', P],
  plus: ['+', W],
  log: ['\\log', W],
  open: ['\\big[', W],
  close: ['\\big]', W],
  both: ['P(x,y)', G],
  post: ['P(y\\mid x)', C],
  deriv: ['\\nabla\\ell=0', Y],
  gt: ['>0', W],
  phi: ['\\phi', P],
  S: ['\\Sigma', C],
  inv: ['\\Sigma^{-1}', C],
  unit: ['\\frac1n', W],
  ind: ['1', W],
  cat: ['\\{y^{(i)}=0\\}', amber],
  el: ['\\{y^{(i)}=1\\}', ice],
  xi: ['x^{(i)}', G],
  x: ['x', G],
  y: ['y', C],
  wrong: ['x', V],
  one: ['+1', P],
  mu0: ['\\mu_0', Y],
  mu1: ['\\mu_1', Y],
  m0: ['\\hat\\mu_0', Y],
  m1: ['\\hat\\mu_1', Y],
  cl0: ['y^{(i)}=0', amber],
  cl1: ['y^{(i)}=1', ice],
  as: ['\\longmapsto', W],
  arrow: ['\\Longrightarrow', W],
  loss: ['-\\ell', W],
  opt: ['\\max', W],
  subset: ['\\supset', W],
  sum1: ['\\sum_{i:y^{(i)}=1}', W],
  half: ['-\\tfrac{1}{2}', W],
  zero: ['=0', W],
  grad: ['\\nabla_{\\mu_1}\\ell', Y],
  gprior: ['\\nabla_{\\mu_1}\\log P(y^{(i)})', P],
  der: ['\\nabla_{\\mu_1}', Y],
  A: ['A', C],
  full: ['\\operatorname{rank}(A)=d', W],
  fullD: ['A\\in\\mathbb R^{d\\times d}', C],
  low: ['\\operatorname{rank}(A)<d', W],
  null: ['\\ker A', C],
  unk: ['?', W],
  hat: ['\\hat y', Y],
  am: ['\\underset{y}{\\arg\\max}', W],
  px: ['P(x)', W],
  py: ['P(y)', P],
  given: ['P(x\\mid y)', C],
  pp0: ['P(y=0\\mid x)', amber],
  pp1: ['P(y=1\\mid x)', ice],
  less: ['<', W]
}
async function init() {
  for (const [id, parts] of Object.entries(specs))
    await prep(
      token(id),
      parts.map(([k, latex]) => '\\class{' + k + '}{' + latex + '}').join(''),
      Object.fromEntries(parts.map(([k, _, color]) => [k, color]))
    )
  for (const [k, [s, col]] of Object.entries(atoms)) await prep(token(k), s, col)
}
// Compose short pre-typeset fragments. Distinct copies retain independent trajectories.
function get(k, x, y, s) {
  const m = book.get(token(k))
  if (m) return { x, y, w: m.w * s, h: m.h * s, key: k, size: s }
  const q = Object.values(Eq(k, 0, x, y, s, 0, 0, 0.1, 0.1, () => false))
  return { ...span(...q), x, y, key: k, size: s }
}
function ink(o, t, a = 0, d = 1, opacity = 1) {
  if (specs[o.key])
    return Eq(o.key, t, o.x, o.y, o.size, opacity, a, (d * 0.52) / specs[o.key].length, d * 0.55)
  glyph(o.key, o.x, o.y, o.size, t, a, d, opacity)
}
function layout(x, y, s, seq, gap = 0.18) {
  const q = seq.split(' ').map(k => get(k, 0, y, s))
  const width = q.reduce((p, v) => p + v.w + s * gap, 0) - s * gap
  let pos = x - width / 2
  for (let o of q) {
    o.x = pos + o.w / 2
    pos += o.w + s * gap
  }
  return q
}
function row(t, x, y, s, seq, start = 0, dt = 0.46, d = 1.03, a = 1, gap = 0.18) {
  const q = layout(x, y, s, seq, gap)
  q.forEach((o, i) => ink(o, t, start + dt * i, d, a))
  return q
}
function move(a, b, p, h = 0) {
  return get(a.key, mix(a.x, b.x, p), mix(a.y, b.y, p) + 4 * h * p * (1 - p), mix(a.size, b.size, p))
}
function pet(j, x, y, s, t, a = 1, look = j ? -0.68 : 0.68) {
  const blink = [
    2085.5, 2091.1, 2162.4, 2168.9, 2178.2, 2258.6, 2266.8, 2276.4, 2293.9, 2305.8, 2314.5, 2327.8, 2333.9,
    2344.1, 2350.8, 2453.5, 2511, 2731.7, 2749.8, 2754.7, 2759.2, 2789
  ].reduce((r, u) => r + pulse(t, u + 0.73 * j, 0.26), 0)
  scope(a, () => [cat, elephant][j](x, y, s, min(1, blink), look))
}
function cloud(
  j,
  x,
  y,
  s,
  t,
  {
    a = 1,
    start = 0,
    draw = 0,
    r = 4.6,
    collapse = 0,
    count = 0,
    mark = 0,
    col = colors[j],
    contour = C
  } = {}
) {
  const [u, v] = centers[j]
  for (let [i, [px, py]] of points[j].entries()) {
    let k = i / points[j].length,
      q = E(t, start + k * 1.9, start + k * 1.9 + 0.44)
    const f = s * (1 - collapse),
      X = x + f * (px - u),
      Y0 = y + f * (py - v)
    const strong = E(count, k * 0.86, k * 0.86 + 0.14)
    const radius = (r + 1.75 * strong) * q
    if (j) box(X - radius, Y0 - radius, 2 * radius, 2 * radius, strong > 0.6 ? G : col, a)
    else disk(X, Y0, radius, strong > 0.6 ? G : col, a)
  }
  for (let i = 0; draw > 0 && i < 3; i++) {
    let q = E(draw, i * 0.13, 0.74 + i * 0.13)
    const m = (0.8 + i * 0.69) * s
    c.beginPath()
    c.ellipse(x, y, rx * m, ry * m, rot, -PI / 2, -PI / 2 + tau * q)
    stroke(contour, 3.1, a * 0.92)
  }
  if (mark > 0) {
    disk(x, y, 15, K, a * mark)
    disk(x, y, 10, Y, a * mark)
    ring(x, y, 17, Y, 3, a * mark)
  }
}
function clustered(t, x, y, s, start, draw, mark, delta = 1) {
  for (let j = 0; j < 2; j++) {
    let [u, v] = centers[j]
    cloud(j, x + (u - 469) * s * delta, y + (v - 492) * s * delta, s, t, {
      start,
      draw: j ? draw : draw * delta,
      r: 3.7,
      mark
    })
  }
}
function likelihood(t) {
  const drop = E(t, 2091.5, 2093.65),
    into = E(t, 2100, 2102.11),
    cue = E(t, 2140, 2143),
    lift = E(t, 2185.6, 2189)
  const tail = 1 - E(t, 2186, 2189),
    log = E(t, 2189.15, 2190.8),
    diff = E(t, 2191.4, 2193.45),
    prior = E(t, 2248.6, 2250.62)
  const pause = E(t, 2209, 2213),
    down = E(t, 2152, 2156) * (1 - E(t, 2179.3, 2183))
  scope(1 - drop, () => {
    clustered(t, 960, 336, 0.78, 2076, E(t, 2082.6, 2085.9), E(t, 2081, 2083))
    for (let j = 0; j < 2; j++) pet(j, 960 + (j ? 531 : -531), 350, 1.12, t)
  })
  const data = get('data', 960, 123 + 230 * (1 - into) - 48 * cue, 86 - 17 * cue)
  ink(data, t, 2093.4, 2.03, 1 - cue)
  scribble(data, t, 2097.5, 2101.3)
  const A = layout(960, 402 - into * 26 - 97 * cue - 57 * lift, 71 - 6 * cue, 'l params eq prod joint')
  let ext = win(t, 2113.4, 2122.95, 1.4)
  const q2 = layout(960, 376, 59, 'l params eq prod param')
  let p = get('params', 960, 745 - 161 * drop, 98 - 13 * drop)
  let f = move(p, A[1], into),
    l = move(get('l', p.x - p.w / 2 - 50, p.y, p.size), A[0], into)
  const B = layout(960, 146 + 69 * pause, 74, 'ell eq ll'),
    B2 = layout(960, 146 + 69 * pause, 74, 'ell params')
  let newLine = E(t, 2192.3, 2195.35)
  let target = B2[1]
  p = move(move(f, q2[1], ext), target, E(log, 0.47, 1))
  if (prior < 1) {
    let n = Eq(
      'params',
      t,
      p.x,
      p.y,
      p.size,
      (1 - prior) * (1 - E(log, 0, 0.45)) * (1 - newLine) + (1 - prior) * E(newLine, 0.74, 1),
      2081,
      0.26,
      0.65
    )
    scribble(span(n.p, n.s), t, 2118.8, 2122.83)
    under(span(n.p, n.s), t, 2105.8, 2111.9)
    under(n.s, t, 2084.9, 2088.5, C)
  }
  ink(move(l, q2[0], ext), t, 2087.27, 0.82, 1 - E(log, 0, 0.45))
  under(l, t, 2099, 2101.5)
  under(l, t, 2102, 2111.9)
  B.forEach((o, j) =>
    ink(
      move(o, B2[0], j ? 0 : newLine),
      t,
      2189.94 + j * 0.33,
      0.78,
      (1 - prior) * (j ? 1 - E(newLine, 0, 0.41) : 1)
    )
  )
  for (let i = 2; i < 5; i++) {
    let o = move(A[i], q2[i], ext)
    if (i === 4) o.x = mix(A[4].x - A[4].w * 0.5, q2[4].x - q2[4].w * 0.5, ext) + o.w * 0.5
    ink(o, t, 2101.7 + 0.61 * (i - 2), 1.28, (1 - E(log, 0, 0.45)) * (i === 4 ? 1 - ext : 1))
    if (i === 4) ink({ ...o, key: 'param', x: o.x + (q2[4].w - o.w) / 2 }, t, 2114.1, 1.36, E(ext, 0.79, 1))
  }
  scribble(A[3], t, 2125.33, 2129.33)
  under(A[4], t, 2108.1, 2112.17)
  label('i.i.d.', A[3].x, A[3].y - 143, 49, Y, win(t, 2127.2, 2131.1))
  const old = layout(960, 643 - 189 * cue - 39 * lift, 68, 'eq prod cond prior')
  const nxt = layout(960, 399 - 6 * pause, 61, 'eq sum open log cond plus log prior close')
  const starts = [2107, 2107.35, 2107.78, 2108.75]
  old.forEach((o, i) => {
    let v = move(o, nxt[[0, 1, 4, 7][i]], diff)
    ink(
      v,
      t,
      starts[i],
      1.36,
      i === 1 ? 1 - diff : i === 0 ? (1 - win(t, 2189.22, 2194.6, 0.51)) * (1 - prior) : 1 - prior
    )
  })
  const tr = 1 - prior
  for (const j of [1, 2, 3, 5, 6, 8]) ink(nxt[j], t, 2193.05 + 0.16 * j, 0.9, tr * (j === 1 ? diff : 1))
  scribble(span(old[2], old[3]), t, 2134.17, 2138, 0.65, V, 13, 23)
  track(
    [
      [A[4].x, A[4].y + 71],
      [A[4].x + 18, 524],
      [old[3].x, 509],
      [old[3].x, 566]
    ],
    t,
    2108.45,
    2112.17,
    1.1,
    V
  )
  const cmp = layout(960, 708 - 100 * down, 83, 'both post', 3.15)
  for (let j = 0; j < 2; j++) {
    let v = move(cmp[j], get(cmp[j].key, j ? 1565 : 355, 603, 84), down)
    ink(v, t, 2141.7 + j * 3.15, 1.48, tail)
    scribble(v, t, 2146.17 + 0.66 * j, 2150.83)
    if (!j) {
      scribble(v, t, 2153.5, 2157.5)
      under(v, t, 2174.15, 2180, G)
    } else under(v, t, 2182.3, 2185.5, C)
  }
  scope(down, () => {
    const grow = win(t, 2160.24, 2169.2, 2.4)
    scope(1 - grow, () => clustered(t, 960, 656, 0.464, 2151, E(t, 2155, 2158), 0))
    for (let j = 0; j < 2; j++) pet(j, 960 + (j ? 149 : -149), 648, 0.96, t, grow)
  })
  scribble(nxt[1], t, 2193.35, 2197)
  for (let j = 0; j < 2; j++) {
    const group = span(nxt[3 + j * 3], nxt[4 + j * 3])
    under(group, t, 2195.83 + 0.63 * j, 2199.83)
    under(group, t, 2204.5 + 0.5 * j, 2208.7, V, 0.38)
    let f = win(t, 2196.3 + j * 0.3, 2204.27, 1)
    scope(f, () => row(t, group.x, 655, 50, (j ? 'prior' : 'cond') + ' gt', 2196.55 + j * 0.3, 0.56, 1))
  }
  scribble(nxt[7], t, 2206.17, 2210.5)
  scope(win(t, 2216.9, 2249.75, 1.3), () => {
    let o = get('deriv', 960, 629, 84)
    ink(o, t, 2217.52, 1.6)
    under(o, t, 2219.3, 2225.45)
    scribble(o, t, 2221.5, 2225.5)
    for (let j of [0, 1, 2, 3]) {
      let v = get(['phi', 'mu0', 'mu1', 'S'][j], 615 + j * 230, 775, 69)
      ink(v, t, 2221.44 + 0.42 * j, 0.91)
    }
  })
}
// Both class means share the same parts as the class prior. The indicator is
// deliberately a separate "1" so the tip of the lecturer's pen can find it.
function mean(t, j, x, y, z, a = 0, d = 1) {
  const type = j ? 'el' : 'cat'
  const top = layout(x + z * 1.04, y - 1.55 * z, z, 'sum ind ' + type + ' xi', 0.09)
  const bot = layout(x + z * 1.04, y + 1.55 * z, z, 'sum ind ' + type, 0.09)
  const left = span(...top).x - span(...top).w * 0.5 - 0.23 * z
  const right = span(...top).x + span(...top).w * 0.5 + 0.23 * z
  const m = get('mu' + j, left - 1.77 * z, y, 1.18 * z),
    eq = get('eq', left - 0.62 * z, y, 1.1 * z)
  ink(m, t, a, d * 0.79)
  ink(eq, t, a + 0.38 * d, d * 0.6)
  top.forEach((o, i) => ink(o, t, a + (0.77 + 0.32 * i) * d, d * 0.82))
  bot.forEach((o, i) => ink(o, t, a + (2.2 + 0.31 * i) * d, d * 0.84))
  line(
    left,
    y,
    mix(left, right, E(t, a + 1.84 * d, a + 2.37 * d)),
    y,
    W,
    0.055 * z,
    E(t, a + 1.84 * d, a + 2.04 * d)
  )
  return { m, top, bot, all: span(m, ...top, ...bot) }
}
function handwrittenCount(t, q) {
  const a = win(t, 2306.82, 2315.83, 0.33)
  if (!a) return
  const letters = {
    C: ['M29 6 Q6 -8 3 20 Q1 49 31 33'],
    O: ['M15 1 C-7 2 -1 48 19 38 C38 29 34 -4 15 1'],
    U: ['M3 2 Q-1 42 13 39 Q31 43 31 1'],
    N: ['M4 38 L3 3 L30 38 L29 2'],
    T: ['M1 3 L32 1', 'M15 4 L16 39'],
    I: ['M6 2 L25 1', 'M15 2 L15 39', 'M5 39 L25 38'],
    L: ['M3 1 L2 37 L30 38'],
    A: ['M0 40 L16 0 L31 39', 'M7 24 L26 23'],
    S: ['M29 5 C4 -10 -7 14 13 19 C48 30 18 49 1 33'],
    0: ['M15 1 C0 1 -1 49 18 39 C32 28 32 -2 15 1']
  }
  track(
    [
      [q.x - 113, 612],
      [q.x - 99, 592],
      [q.x - 84, 576],
      [q.x - 48, q.y + q.h / 2 + 11]
    ],
    t,
    2306.79,
    2315.83,
    0.54,
    V,
    5
  )
  for (const [word, x, y, b, e] of [
    ['COUNT', q.x - 124, 647, 2307.29, 2308.57],
    ['IN', q.x + 109, 629, 2308.71, 2309.51],
    ['CLASS', q.x - 33, 727, 2310.07, 2311.55],
    ['0', q.x + 185, 704, 2311.69, 2312.17]
  ]) {
    for (let [i, char] of [...word].entries()) {
      let p = letters[char]
      for (let [k, path] of p.entries()) {
        let u = E(
          t,
          b + ((e - b) * (i + k / p.length)) / word.length,
          b + ((e - b) * (i + (k + 1) / p.length)) / word.length
        )
        if (u > 0)
          at(
            x + 41 * i,
            y - 3 * i,
            0.99,
            () => {
              c.transform(1, 0, -0.13, 1, 0, 0)
              if (u < 1) c.setLineDash([u * 142, 207])
              c.lineCap = 'round'
              c.lineJoin = 'round'
              c.strokeStyle = V
              c.lineWidth = 5
              c.globalAlpha *= a
              c.stroke(new Path2D(path))
            },
            -0.076
          )
      }
    }
  }
}
const { Path2D } = require('@napi-rs/canvas')
function estimates(t) {
  const sp = E(t, 2281.5, 2285.1),
    left = E(t, 2281.8, 2284.68),
    split = E(t, 2316.2, 2324.5),
    join = E(t, 2353.2, 2358.6)
  const pointsIn = E(t, 2252.4, 2256.37)
  if (t < 2284)
    scope(1 - E(t, 2280.6, 2282.45), () => {
      let a = layout(960, 218, 90, 'phi eq unit sum ind el', 0.15)
      a.forEach((o, i) => ink(o, t, 2249.28 + i * 0.81, 1.25))
      under(a[0], t, 2253.35, 2257.41, P)
      under(span(...a.slice(3)), t, 2261.16, 2266.45, G, 1.88)
      const lap = win(t, 2271.2, 2281.45, 1)
      label('Laplace', 960, 571, 54, W, lap)
      glyph('one', 960, 674, 97, t, 2274.7, 0.98, lap)
    })
  for (let j = 0; j < 2; j++) {
    const sign = j ? 1 : -1
    let x = 960 + sign * 463,
      y = 614
    const q = j ? E(t, 2280.24, 2284.73) : left
    const collect = E(t, 2299.28, 2305.1)
    x = mix(x, 1413, q)
    x = mix(x, 960 + sign * 458, split)
    y = mix(y, 463, sp)
    y = mix(y, 644, E(t, 2315.68, 2318.86)) - 20 * E(t, 2323.04, 2325.36)
    const center = centers[j]
    x = mix(x, 960 + (center[0] - 469) * 0.99, join)
    y = mix(y, 439 + (center[1] - 492) * 0.99, join)
    const small = E(t, 2324.16, 2327.1) * (1 - E(t, 2341.44, 2344.93)),
      selected = j ? win(t, 2329.2, 2332.4) : win(t, 2327.15, 2329.2)
    const s = mix(0.74 + 0.16 * sp - 0.2 * split, 0.99, join)
    const show = j ? 1 - E(t, 2280.45, 2282.41) + E(t, 2325.36, 2328.47) : 1
    const count = j ? win(t, 2259.2, 2268.98, 3.7) : E(t, 2294.1, 2299.4) * (1 - E(t, 2315.6, 2321))
    cloud(j, x, y, s, t, {
      a: show,
      start: 2252.9 + 0.78 * j,
      count,
      collapse: 0.32 * small,
      draw: join,
      mark: max(collect * (1 - split), split),
      r: 4.74 + selected
    })
    const petX = mix(x + sign * 274, x + sign * 301, sp),
      petY = y - 12
    pet(j, petX, petY, 0.74 + 0.2 * selected, t, show * pointsIn * (1 - join))
    if (t < 2284) glyph('cl' + j, petX, y + 123, 44, t, 2254 + j, 0.91, show * (1 - sp))
    if (collect > 0) {
      // Keep the annotation in the same open patch between samples as they regroup.
      const f = s * (1 - 0.32 * small)
      glyph(
        'mu' + j,
        x + (j ? -216 : 255 * f),
        y - (j ? 91 : 120 * f),
        54,
        t,
        j ? 2328.93 : 2300.67,
        0.91,
        show * collect * (1 - join) * (j ? 1 : 1 - E(t, 2354, 2355.74))
      )
    }
  }
  if (t > 2282.6 && t < 2356.4)
    scope(1 - E(t, 2353.6, 2354.86), () => {
      let q = mean(t, 0, 535, mix(343, 245, E(t, 2315.72, 2318.82)), mix(76, 66, split), 2283.1, 1.2)
      under(q.top[1], t, 2289.5, 2293.87)
      scribble(span(q.top[1], q.top[2]), t, 2294.5, 2299)
      scribble(span(...q.top), t, 2300.83, 2304.95)
      scribble(span(...q.bot), t, 2306.17, 2315.83)
      handwrittenCount(t, span(...q.bot))
      let e = mean(t, 1, 1427, 245, 66, 2325.41, 0.81)
      scribble(q.all, t, 2327.5, 2333.5, 1.04, V, 28, 17)
      scribble(e.all, t, 2329.25, 2333.5, 1.04, V, 28, 17)
      under(q.m, t, 2342.9, 2347.7, Y)
      under(e.m, t, 2343.59, 2347.7, Y)
    })
}
function covariance(t) {
  const prep = E(t, 2364.3, 2369.6),
    pool = E(t, 2385.95, 2392.2),
    key = E(t, 2394.7, 2398.8)
  const split = E(t, 2404.5, 2409.55),
    u = E(t, 2420.9, 2423.5),
    known = E(t, 2425.8, 2433.6)
  let baseY = 439 + 116 * prep,
    baseX = 960 - 386 * key
  const scale = 0.99 - 0.238 * prep
  for (let j = 0; j < 2; j++) {
    const [cx, cy] = centers[j],
      sign = j ? 1 : -1
    const x = baseX + (cx - 469) * scale * (1 - pool + split)
    const y = baseY + (cy - 492) * scale * (1 - pool + split)
    const spread = win(t, 2422.5, 2437.6, 2.3) * (1 - known)
    const active = j ? win(t, 2377.45, 2381.1) : win(t, 2372.99, 2377.43)
    const focus = points[j][j ? 6 : 11]
    const dx = (focus[0] - cx) * scale,
      dy = (focus[1] - cy) * scale
    cloud(j, x, y, scale, t, { draw: j ? 1 : 1 - pool + split, mark: 1 })
    if (active) {
      arrow(x, y, x + dx, y + dy, G, 5, active, 16)
      disk(x + dx, y + dy, 10, G, active)
    }
    if ((j || pool < 1 || split > 0) && t > 2363.14) {
      const h = x + sign * 345 * scale,
        k = y - 61 * sign
      line(
        x + sign * 21,
        y,
        h - sign * 32,
        k + 14 * sign,
        Y,
        2.8,
        (1 - pool + split) * 0.82 * E(t, 2363.14, 2364)
      )
      glyph('mu' + j, h, k, 56, t, 2363.14, 0.88, 1 - pool + split)
    }
    scope(spread, () => {
      ring(x + 47 * sign, y - 57 * sign, 13, W, 4)
      dashed(x + 10 * sign, y - 13 * sign, x + 42 * sign, y - 52 * sign, W, 1)
    })
  }
  const a = layout(960, 167, 80, 'S eq unit sum residual trans', 0.17)
  let sub = []
  a.forEach((o, i) => (sub[i] = ink(o, t, 2367.21 + i * 0.68, 1.56)))
  for (let j = 0; j < 2; j++) {
    const o = sub[j + 4]
    scribble(o.x, t, j ? 2377.8 : 2374.83, 2381.04, 0.58, V, 7, 11)
    scribble(o.m, t, j ? 2378.67 : 2376.17, 2381.04, 0.54, V, 6, 11)
  }
  under(a[3], t, 2381.33, 2386.51)
  let m = sub[4].m
  scribble(
    { x: m.x + m.w * 0.22, y: m.y + m.h * 0.16, w: m.w * 0.59, h: m.h * 0.62 },
    t,
    2382.5,
    2386.5,
    0.53,
    V,
    9,
    11
  )
  scribble(m, t, 2440.07, 2444.46)
  for (let j = 0; j < 2; j++) {
    let q = row(t, 1399, 475 + j * 155, 65, 'cl' + j + ' as mu' + j, 2395.13 + 1.03 * j, 0.42, 0.84, 1, 0.35)
    under(q[2], t, 2407.4 + j * 1.51, 2411.9, Y)
    under(q[2], t, 2414 + j * 0.72, 2417.4, Y)
  }
  scope(win(t, 2421.73, 2437.1, 0.92), () => {
    label('population', 1193, 768, 45, W)
    ring(1034, 768, 12, W, 4)
    label('sample', 1557, 768, 45, Y)
    disk(1440, 768, 11, Y)
  })
}
function sweet(x, y, d, q, col) {
  if (!q) return
  at(
    x,
    y,
    0.81 * q,
    () => {
      for (let sign of [-1, 1]) {
        const u = v => sign * v
        poly(col, u(21), -12, u(70), -34, u(63), -8, u(75), 2, u(67), 13, u(71), 33, u(20), 13)
        line(u(32), -7, u(60), -20, W, 3)
        line(u(32), 8, u(51), 18, W, 3)
      }
      disk(0, 0, 38, K)
      disk(0, 0, 35, col)
      ring(0, 0, 34, W, 3)
      trace(p => [p * 28 * cos(11 * p), p * 28 * sin(11 * p)], 58, 1, W, 6)
    },
    d
  )
}
// Same objective, same extremum. The steps are on the negative log likelihood.
function learn(t) {
  const q = E(t, 2458.4, 2465.3),
    shift = E(t, 2517.73, 2521.8)
  const y = mix(362, 164, q)
  const first = layout(960, y, 84, 'ell params')
  if (t < 2528.24) first.forEach((o, j) => ink(o, t, 2445.76 + 0.63 * j, 1.58))
  const p = E(t, 2447, 2449.4),
    done = E(t, 2456.73, 2458.23)
  scope(1 - done, () => {
    glyph('deriv', 960, 515, 89, t, 2447.65, 1.54)
    label('closed form', 960, 692, 55, W, p)
    for (let i = 0; i < 3; i++)
      sweet(
        1328 + i * 133,
        653 - i * 57,
        0.34 - i * 0.51,
        E(t, 2453.55 + 0.55 * i, 2454.35 + 0.55 * i),
        [P, C, amber][i]
      )
  })
  scope(E(t, 2458.61, 2461.57), () => {
    let x0 = 958,
      y0 = 713,
      s = 637
    const f = x => y0 - 355 * x * x * (1 - 0.17 * x * shift)
    trace(p => [x0 + s * (2 * p - 1), f(2 * p - 1)], 150, E(t, 2458.74, 2462), C, 5)
    glyph('loss', 217, 352, 66, t, 2461.45, 0.98)
    let pos = -0.9
    const start = 2469.47,
      step = E(t, start, start + 1.34)
    const one = 1 - shift
    dashed(x0 + s * pos, f(pos), x0, y0, G, step * one, 4)
    disk(x0 + s * pos * (1 - step), mix(f(pos), y0, step), 14, G, one)
    label('closed form', 523, 715, 49, G, win(t, 2467.13, 2519.4))
    let iter = E(t, 2475.72, 2476.9),
      re = E(t, 2519.79, 2520.5)
    const b = mix(2476.36, 2520.71, re)
    scope(iter * (1 - pulse(t, 2519.13, 1.64)), () => {
      let u = 0.93
      for (let i = 0; i < 6; i++) {
        let v = i === 5 ? 0 : u * 0.54
        const k = E(t, b + 0.71 * i, b + 0.71 * i + 0.59)
        line(x0 + s * u, f(u), x0 + s * mix(u, v, k), mix(f(u), f(v), k), P, 4, k)
        disk(x0 + s * u, f(u), 10, P, i ? E(t, b + 0.71 * i - 0.33, b + 0.71 * i) : 1)
        u = v
      }
      label('gradient descent', 1441, 718, 47, P)
    })
    disk(x0, y0, 13, Y, step)
    scope(win(t, 2506.05, 2516.19, 1.05), () => {
      glyph('data', 644, 281, 51, t, 2506.13, 1.35)
      arrow(856, 281, 1077, 281, W, 4, E(t, 2507.7, 2508.83))
      glyph('hat', 1178, 281, 69, t, 2508.77, 0.85)
    })
  })
}
function proof(t) {
  const rise = E(t, 2538.02, 2540.74),
    only = E(t, 2545.28, 2548.25)
  const q = E(t, 2571.69, 2575.38),
    pull = E(t, 2600.97, 2605.16)
  const compare = E(t, 2607.91, 2612.52),
    finish = E(t, 2624.56, 2627.54)
  const doubt = win(t, 2633.78, 2668.3, 1.8),
    show = E(t, 2664.7, 2668.71)
  const clear = E(t, 2714.83, 2718.27)
  const initial = layout(960, 165, 80, 'ell params')
  if (t >= 2529.38) initial.forEach((o, i) => ink(o, t, 0, 1, 1 - E(t, 2534.51, 2536.48)))
  scope(1 - rise, () => mean(t, 1, 960, 529, 83, 2529.7, 1.48))
  const logs = layout(960, 212, 65, 'ell eq sum open log cond plus log prior close')
  logs.forEach((o, i) => ink(o, t, 2536.49 + 0.49 * i, 1.11, (1 - only) * (1 - E(t, 2545.28, 2546.01))))
  under(logs[5], t, 2542.64, 2546.91, C)
  scope(win(t, 2542.25, 2549.3, 1.76), () => glyph('mu1', 960, 558, 118, t, 2542.68, 0.91))
  const f = layout(960 - 56 * show, 175 - 27 * q, 79 - 10 * q, 'ell subset sum1 half quadT inv quad')
  const deriv = layout(960 - 64 * show, 445 - 52 * finish, 72 - 6 * finish, 'grad eq sum1 inv quad zero')
  const rearranged = layout(960 - 64 * show, 445 - 52 * finish, 72 - 6 * finish, 'grad eq inv sum1 quad zero')
  const selector = win(t, 2551, 2567.25, 1.4)
  scope(selector, () => {
    const prior = row(t, 960, 599, 75, 'gprior zero', 2551.53, 3.41, 1.98)
    scribble(prior[0], t, 2554.67, 2558.7)
    under(prior[1], t, 2564.43, 2566.9, P)
  })
  scope((1 - doubt) * (1 - clear), () => {
    let info = f.map((o, i) => ink(o, t, 2546.01 + 0.53 * i, 1.52, 1 - E(doubt, 0, 0.56)))
    scribble(span(f[0], f[1]), t, 2549.5, 2553.55)
    scribble(f[1], t, 2567, 2571.33)
    outline(span(...f.slice(2)), t, 2559.83, 2563.83, 0.83, V, 8, 19)
    scribble(info[4].m, t, 2577.5, 2583)
    scribble(info[6].m, t, 2579, 2583)
    scribble(f[3], t, 2584.5, 2588.81)
    const perm = [0, 1, 3, 2, 4, 5]
    const current = deriv.map((o, j) => move(o, rearranged[perm[j]], pull, [0, 0, 110, -110, 0, 0][j]))
    current.forEach((o, j) =>
      ink(o, t, 2572.12 + 0.54 * j, 1.32, (1 - E(t, 2714.83, 2715.99)) * (1 - E(doubt, 0, 0.61)))
    )
    under(span(...current.slice(2, 5)), t, 2586, 2590)
    scribble(current[3], t, 2592.83, 2596.83)
    track(
      [
        [current[3].x - 34, 536],
        [current[3].x - 38, 611],
        [current[3].x + 82, 616],
        [current[3].x + 80, 541]
      ],
      t,
      2598.33,
      2600.94,
      1.06,
      V
    )
    scribble(current[3], t, 2603.33, 2608.33)
    const cx = current[3].x
    track(
      [
        [cx + 75, 334],
        [cx + 94, 282],
        [cx - 63, 264],
        [cx - 124, 336]
      ],
      t,
      2604.33,
      2608.33,
      0.93,
      V
    )
    under(current[3], t, 2608.63, 2616.76, C)
    under(span(current[2], current[4]), t, 2611.64, 2616.8, G)
    scribble(current[3], t, 2631.83, 2634.21)
    const ax = layout(960, 695, 76, 'A x zero arrow x zero')
    scope(1 - E(t, 2624.56, 2625.26), () => {
      ax.forEach((o, j) => ink(o, t, [2608.97, 2612.47, 2614.36, 2619.1, 2619.57, 2621.03][j], 0.96, compare))
      glyph('full', 960, 807, 49, t, 2617.23, 1.58)
    })
    const sumEq = layout(960 - 485 * show, 678, 72 - 12 * show, 'sum1 xi eq sum1 mu1')
    sumEq.forEach((o, j) => ink(o, t, 2625.16 + 0.52 * j, 1.09))
    outline(span(...sumEq), t, 2630.83, 2634.13)
    glyph('arrow', 903, 678, 62, t, 2666.25, 0.81, show * E(show, 0.72, 1))
    let result = mean(t, 1, 1365, 678, 56, 2666.81, 0.7)
    scribble(result.all, t, 2669.33, 2673.33, 0.91, V, 19, 9)
    for (let b of [2677, 2693.83]) {
      const x = f[6].x + f[6].w / 2 + 22
      track(
        [
          [x, 143],
          [1878, 18],
          [1837, 653],
          [1691, 733]
        ],
        t,
        b,
        b + 4,
        1.24,
        V,
        5
      )
    }
    for (let [o, b, e, col] of [
      [span(...f), 2682.15, 2684.95, Y],
      [result.all, 2684.94, 2688.36, Y],
      [f[0], 2690.88, 2694.11, W],
      [deriv[0], 2700.9, 2703.31, Y],
      [result.m, 2703.38, 2708.26, Y]
    ])
      under(o, t, b, e, col)
  })
  scope(doubt, () => nullspace(t, doubt))
  scope(clear, () => {
    glyph('deriv', 960, 310, 112, t, 2714.8, 1.7)
    const out = layout(960, 554, 116, 'mu0 mu1 S', 0.84)
    out.forEach((o, i) => ink(o, t, 2717.44 + 0.55 * i, 0.84))
  })
}
function nullspace(t, doubt) {
  const u = E(t, 2639.93, 2643.2)
  const a = layout(960, 145, 73, 'A x zero')
  a.forEach(o => ink(o, t, 0, 1, E(doubt, 0.44, 1)))
  glyph('low', 968, 253, 51, t, 2635, 1.2)
  scope(1 - E(t, 2666.37, 2667.03), () => {
    const p = [535, 564],
      q = [1380, 564]
    for (let [x, y] of [p, q]) {
      line(x - 251, y, x + 251, y, light, 2, 0.61)
      line(x, y - 221, x, y + 221, light, 2, 0.61)
    }
    const project = E(t, 2643.28, 2647.9)
    const theta = -0.642
    const pos = (x, s) => [x + cos(theta) * s, 564 + sin(theta) * s]
    const lineAt = (x, s) => line(...pos(x, -s), ...pos(x, s), C, 4.4, u)
    lineAt(p[0], 259 * u)
    glyph('null', 697, 338, 52, t, 2639.98, 1)
    arrow(843, 564, 1060, 564, W, 4)
    glyph('A', 959, 514, 56, t, 2636.47, 0.81)
    let shift = 173 - 362 * E(t, 2646.6, 2651.9) + 388 * E(t, 2657.25, 2664.33)
    const [cx, cy] = pos(p[0], shift)
    if (abs(shift) > 21) arrow(...p, cx, cy, G, 5, 1, 16)
    disk(cx, cy, 10, G)
    disk(cx - 38, cy - 37, 23, K, win(t, 2647.95, 2650.02, 0.25) + win(t, 2659.8, 2661.94, 0.25))
    glyph('x', cx - 38, cy - 37, 63, t, 2636.54, 0.85, E(doubt, 0.51, 1))
    for (let i = -4; i <= 4; i++) {
      const v = 53 * i
      const from = pos(p[0], v)
      disk(...from, 7, C, project)
      const z = E(t, 2643.32 + abs(i) * 0.21, 2645.13 + abs(i) * 0.21)
      if (z > 0) disk(mix(from[0], q[0], z), mix(from[1], q[1], z), 7, C, 0.7 * z)
    }
    disk(...q, 11, Y)
  })
}
function predict(t) {
  const s = E(t, 2732.43, 2736.78),
    replace = E(t, 2758.83, 2761.97),
    q = E(t, 2766.83, 2772.84)
  const scale = 0.92 - 0.42 * s
  const y = 439 + 101 * s
  scope(1 - E(t, 2743.45, 2746.6), () => {
    scope(E(t, 2722.62, 2723.42), () => clustered(t, 960, y, scale, 2719.81, E(t, 2721.8, 2725.44), 1))
    const k = E(t, 2726.08, 2729.63)
    line(
      960 - 376 * scale,
      y - 310 * scale,
      960 + mix(-376, 376, k) * scale,
      y + mix(-310, 310, k) * scale,
      G,
      5,
      win(t, 2726.02, 2732.6)
    )
    const x = 960 + 49 * scale,
      z = y - 27 * scale
    scope(E(t, 2733.83, 2735.94), () => {
      disk(x, z, 20, K)
      disk(x, z, 13, G)
      line(x - 6, z - 17, x - 66, z - 107, G, 3)
      glyph('x', x - 76, z - 130, 64, t, 2734.14, 0.62)
    })
  })
  const top = layout(960, 182, 86, 'hat eq am post', 0.26)
  const full = layout(960 - 247, 200, 68, 'hat eq am post eq am', 0.29)
  const place = top.map((o, j) => move(o, full[j], E(t, 2758.83, 2760.33)))
  place.forEach((o, j) => ink(o, t, 2736.22 + 0.64 * j, 1.6))
  scribble(place[0], t, 2739, 2742.36)
  scribble(span(place[2], place[3]), t, 2741.33, 2745.33, 0.94)
  for (let j = 0; j < 2; j++) {
    const sign = j ? 1 : -1,
      bright = j ? win(t, 2749.01, 2751.78) : win(t, 2751.28, 2753.65)
    const x = mix(960 + sign * 449, 960 + sign * 344, s)
    let a = 1 - E(t, 2758.9, 2761.46)
    pet(j, mix(x, x + sign * 134, replace), y, 0.9 + 0.22 * bright, t, a)
    const v = get(j ? 'pp1' : 'pp0', x, 737, 62)
    ink(v, t, 2745.18 + j * 0.64, 1.88, a)
    under(v, t, j ? 2749.1 : 2751.48, j ? 2751.44 : 2754.18, colors[j])
  }
  glyph('less', 960, 737, 75, t, 2751.99, 0.73, 1 - replace)
  let left = full[5].x + full[5].w / 2 + 15
  let frac = layout(left + 201, 151, 67, 'given py', 0.18),
    den = get('px', left + 201, 252, 67)
  let end = left + 402
  full.slice(4).forEach((o, j) => ink(o, t, 2760.3 + 0.31 * j, 1.1))
  frac.forEach((o, j) => ink(o, t, 2760.88 + 0.57 * j, 1.26))
  line(left, 200, mix(left, end, E(t, 2761.53, 2762.27)), 200, W, 4, E(t, 2761.53, 2761.72))
  ink(den, t, 2762.08, 1.22)
  scribble(span(...frac, den), t, 2761.67, 2765.8, 0.94)
  under(den, t, 2765.83, 2769.61, G)
  const result = layout(960, 696, 81, 'hat eq am given py', 0.28)
  result.forEach((o, j) => {
    const from = j === 0 ? full[0] : j === 1 ? full[1] : j === 2 ? full[5] : frac[j - 3]
    ink(move(from, o, q), t, 0, 1, E(q, 0.36, 0.54))
  })
  under(result[4], t, 2772.67, 2775.17)
  // Keep the incorrect "x" visible only as the lecturer addresses the typo.
  let note = win(t, 2775.23, 2787.24, 0.96)
  scope(note, () => {
    const x = 1200,
      y = 449
    glyph('px', 648, y, 62, t, 2775.31, 0.73)
    label('doesn’t depend on', 927, y, 52, W)
    glyph('wrong', x, y, 68, t, 2776.32, 0.51)
    const k = E(t, 2783.13, 2783.5)
    line(x - 23, y + 34, mix(x - 23, x + 24, k), mix(y + 34, y - 35, k), V, 6, k)
    const h = E(t, 2783.54, 2783.93)
    line(x - 24, y - 33, mix(x - 24, x + 26, h), mix(y - 33, y + 35, h), V, 5, h)
    glyph('y', 1302, y, 86, t, 2783.88, 0.73)
  })
  scribble(den, t, 2781.67, 2785.71, 0.49)
  scribble(result[4], t, 2784.52, 2791.88, 0.7, P)
  scope(E(t, 2787.24, 2788.55), () => {
    pet(0, 719, 447, 0.75, t)
    pet(0, 929, 447, 0.75, t, 1, -0.78)
    pet(1, 1196, 447, 0.75, t)
  })
}
function draw(t) {
  if (t < 2250.62) likelihood(t)
  if (t >= 2249 && t < 2358.6) estimates(t)
  if (t >= 2358.6 && t < 2446.65) scope(1 - E(t, 2445.11, 2446.32), () => covariance(t))
  if (t >= 2445.76 && t < 2529.22) scope(1 - E(t, 2528.24, 2529.31), () => learn(t))
  if (t >= 2528.24 && t < 2529.38) {
    const z = E(t, 2528.24, 2529.38)
    layout(960, 164 + z, 84 - 4 * z, 'ell params').forEach(o => ink(o, t))
  }
  if (t >= 2528.44 && t < 2722.62) scope(win(t, 2528.44, 2722.62, 0.94), () => proof(t))
  if (t >= 2721.17) scope(E(t, 2721.17, 2722.73), () => predict(t))
}
module.exports = { init, draw }
