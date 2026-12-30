'use strict'
// L05 Spring 2026, time in seconds of the original recording.
// Scalar and multivariate Gaussian, 586.867 to 970.700.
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
const token = k => 'b5' + k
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
  606.46: [5, 16, -1, 0, 2.75],
  759.02: [4, 14, -1, 0, 2.62],
  759.94: [5, 15, 2, 0, 3.6]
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
const { cat, elephant } = require('./animals.cjs')
const m = '\\mu',
  S = '\\Sigma',
  s = '\\sigma',
  s2 = s + '^2',
  iS = S + '^{-1}',
  D = '(x-\\mu)',
  DT = D + '^T'
const mat = '\\mathbb R^{n\\times n}',
  vec = '\\mathbb R^n'
const specs = {
  scalar: [
    ['z', 'z', G],
    ['sign', '\\sim', W],
    ['N', '\\mathcal N(', W],
    ['mu', m, Y],
    ['sep', ',', W],
    ['var', s2, C],
    ['end', ')', W]
  ],
  multi: [
    ['x', 'x', G],
    ['sign', '\\sim', W],
    ['N', '\\mathcal N(', W],
    ['mu', m, Y],
    ['sep', ',', W],
    ['cov', S, C],
    ['end', ')', W]
  ],
  xvec: [
    ['x', 'x', G],
    ['in', '\\in', W],
    ['R', vec, W]
  ],
  muvec: [
    ['mu', m, Y],
    ['in', '\\in', W],
    ['R', vec, W]
  ],
  sigma: [
    ['cov', S, C],
    ['in', '\\in', W],
    ['R', mat, W]
  ],
  den: [
    ['p', 'P(z)=', W],
    ['norm', '\\frac{1}{\\sigma\\sqrt{2\\pi}}', C],
    ['e', '\\exp\\bigg\\{ -', W],
    ['dist', '\\frac{(z-\\mu)^2}{2\\sigma^2}', W],
    ['end', '\\bigg\\}', W]
  ],
  md: [
    ['p', 'p(x;\\mu,\\Sigma)=', W],
    ['norm', '\\frac{1}{(2\\pi)^{n/2}|\\Sigma|^{1/2}}', C],
    ['e', '\\exp\\bigg\\{ -\\frac12', W]
  ],
  quad: [
    ['left', DT, W],
    ['cov', iS, C],
    ['right', D, W],
    ['end', '\\bigg\\}', W]
  ],
  sym: [
    ['A', S, C],
    ['eq', '=', W],
    ['AT', S + '^T', C]
  ],
  psd: [
    ['zT', 'z^T', G],
    ['cov', S, C],
    ['z', 'z', G],
    ['cmp', '\\geq 0', W]
  ],
  pd: [
    ['zT', 'z^T', G],
    ['cov', S, C],
    ['z', 'z', G],
    ['cmp', '>0', W],
    ['nz', ',\\quad z\\neq0', G]
  ],
  eig: [
    ['A', S, C],
    ['eq', '=', W],
    ['Q', 'Q', W],
    ['l', '\\Lambda', P],
    ['QT', 'Q^T', W]
  ],
  inv: [
    ['A', iS, C],
    ['eq', '=', W],
    ['Q', 'Q', W],
    ['l', '\\Lambda^{-1}', P],
    ['QT', 'Q^T', W]
  ],
  det: [
    ['det', '|\\Sigma|', C],
    ['eq', '=', W],
    ['product', '\\lambda_1\\cdots\\lambda_n', P],
    ['pos', '>0', W]
  ],
  metric: [
    ['d', 'd_M^2', Y],
    ['eq', '=', W],
    ['l', DT, W],
    ['cov', iS, C],
    ['r', D, W]
  ]
}
async function init() {
  for (const [id, parts] of Object.entries(specs))
    await prep(
      token(id),
      parts.map(([k, latex]) => '\\class{' + k + '}{' + latex + '}').join(''),
      Object.fromEntries(parts.map(([k, _, color]) => [k, color]))
    )
  for (const [id, str, col] of [
    ['x', 'x', G],
    ['z', 'z', G],
    ['mu', m, Y],
    ['cov', S, C],
    ['var', s2, C],
    ['pdf', 'p(z)', W],
    ['pdfx', 'p(x)', W],
    ['n', 'n=2', Y],
    ['low', '\\sigma=0.5', C],
    ['mid', '\\sigma=1', G],
    ['high', '\\sigma=2', P],
    ['area', '\\int_{-\\infty}^{\\infty}P(z)\\,dz=1', W],
    ['cat', 'P(x\\mid\\mathrm{cat})=0.02', amber],
    ['el', 'P(x\\mid\\mathrm{elephant})=0.14', C],
    ['L0', '\\lambda_i\\geq0', P],
    ['L1', '\\lambda_i>0', P],
    ['recip', '\\lambda_i^{-1}', P],
    ['diag0', '\\sigma_{11}', C],
    ['diag1', '\\sigma_{22}', C],
    ['off0', '\\sigma_{12}', G],
    ['off1', '\\sigma_{21}', G],
    ['vary', '\\sigma^2\\geq0', C],
    ['fixed', '\\sigma^2=0', C],
    ['l', '\\lambda_1', P],
    ['v', '\\lambda_2', P],
    ['detRoot', '|\\Sigma|^{1/2}', C],
    ['zero', '0', W],
    ['nz', '\\lambda_i=0', V],
    ['mean', '\\mathbb E[x]=\\mu', Y],
    ['covar', '\\mathrm{Cov}(x)=\\Sigma', C],
    ['root', 'd_M=\\sqrt{(x-\\mu)^T\\Sigma^{-1}(x-\\mu)}', Y],
    ['sgn', '\\sigma^2>0', C],
    ['equals', '=', W],
    ['slash', '\\ne', V],
    ['y1', '0.2', W],
    ['y2', '0.4', W],
    ['y3', '0.6', W],
    ['y4', '0.8', W]
  ])
    await prep(token(id), str, col)
  for (let k = -6; k <= 6; k += 2) await prep(token('tick' + k), String(k), W)
}
const normal = (z, m, s) => exp(-0.5 * ((z - m) / s) ** 2) / (Math.sqrt(2 * PI) * s)
function panel(X, F, range, base, p, col, a, w = 6, shade = 0.15) {
  if (a <= 0.001 || p <= 0.001) return
  const xy = q => [X((2 * q - 1) * range), F((2 * q - 1) * range)]
  if (shade > 0)
    scope(a * shade, () => {
      c.beginPath()
      c.moveTo(X(-range), base)
      for (let j = 0; j <= 173; j++) c.lineTo(...xy((j * p) / 173))
      c.lineTo(X((2 * p - 1) * range), base)
      c.closePath()
      c.fillStyle = col
      c.fill()
    })
  trace(xy, 230, p, col, w, a)
}
// Stroke order from the lecturer's pen. The only word written here is MEAN.
function pen(t, x, y) {
  const strokes = [
    [612.79, 0.45, [0, 48, 3, 2, 22, 32, 42, -1, 49, 46]],
    [613.24, 0.28, [94, 1, 67, 1, 65, 47, 97, 47]],
    [613.48, 0.1, [66, 23, 88, 23]],
    [613.62, 0.42, [106, 46, 129, -2, 149, 44]],
    [613.99, 0.12, [115, 26, 141, 26]],
    [614.05, 0.45, [166, 45, 164, 0, 202, 43, 201, -4]]
  ]
  at(
    x,
    y,
    1,
    () => {
      for (let [a, d, v] of strokes) {
        const p = E(t, a, a + d) * (v.length / 2 - 1)
        if (p <= 0) continue
        c.beginPath()
        c.moveTo(v[0], v[1])
        for (let j = 0; j < p; j++) {
          const k = 2 * j,
            q = min(1, p - j)
          c.lineTo(mix(v[k], v[k + 2], q), mix(v[k + 1], v[k + 3], q))
        }
        stroke(Y, 5)
      }
    },
    -0.11
  )
}
function scalar(t) {
  const a = E(t, 595.02, 599.13),
    b = E(t, 619.05, 621.69)
  const large = E(t, 631.6, 635.68),
    end = E(t, 667.2, 669.66)
  const y0 = 730 + 19 * large,
    scale = 669 - 220 * a + 96 * large,
    range = 5
  const X = x => 960 + x * (133 + 5 * large)
  const calm = 1 - end
  const notation = Eq(
    'scalar',
    t,
    960,
    191 - 46 * b,
    109 - 14 * b,
    1 - E(t, 630.97, 632.28),
    596.87,
    0.53,
    1.35
  )
  outline(span(...Object.values(notation)), t, 602.23, 609.13, 0.65, V, 27, 23)
  under(notation.N, t, 603.08, 608.97, V)
  scribble(notation.mu, t, 606.46, 609.07, 0.56, V, 10, 14)
  scope(1 - b, () => {
    const x = notation.mu.x,
      y = notation.mu.y
    curve(
      [
        [x, y - 48],
        [x + 21, y - 141],
        [x + 224, y - 130],
        [x + 284, y - 109]
      ],
      Y,
      4,
      1,
      E(t, 612.08, 612.51)
    )
    pen(t, x + 318, y - 125)
    curve(
      [
        [notation.var.x, notation.var.y + 67],
        [x + 165, y + 90],
        [x + 185, y + 91],
        [x + 212, y + 97]
      ],
      C,
      4,
      1,
      E(t, 614.93, 615.39)
    )
  })
  const den = Eq('den', t, 960, 369 - 220 * large, 87 - 9 * large, calm, 619.24, 0.45, 1.23)
  outline(span(...Object.values(den)), t, 621.41, 625.21, 0.85, V, 30, 19)
  const dist = den.dist,
    top = { x: dist.x, y: dist.y - 56, w: dist.w, h: 98 },
    bottom = { x: dist.x, y: dist.y + 66, w: dist.w * 0.76, h: 76 }
  outline(top, t, 626.43, 631.97, 0.48, V, 6, 4)
  outline(bottom, t, 628.12, 631.97, 0.49, V, 8, 3)
  outline({ ...den.norm, x: den.norm.x - 2 }, t, 632.21, 640.78, 0.61, V, 6, 14)
  outline({ ...den.norm, x: den.norm.x - 2 }, t, 662.37, 666.55, 0.58, V, 6, 14)
  scope(calm, () => {
    const d = E(t, 618.65, 621.1) - large
    const Yf = f => y0 - f * (scale - 198 * d),
      axis = E(t, 586.98, 588.62)
    const top = Yf(0.8)
    arrow(X(-5.45), y0, X(5.49), y0, light, 3.5, axis)
    arrow(X(-5.45), y0, X(-5.45), top - 48, light, 3.5, axis)
    for (let j = -4; j <= 4; j += 2) {
      line(X(j), y0 - 8, X(j), y0 + 9, W, 2.5, axis)
      glyph('tick' + j, X(j), y0 + 46, 40, t, 587.34 + 0.08 * (j + 4), 0.66)
    }
    glyph('z', X(5.56), y0 + 52, 60, t, 587.76, 0.69)
    glyph('pdf', X(-5.45) - 59, top - 79, 47, t, 588.03, 0.8, 1 - E(end, 0, 0.53))
    for (let k = 1; k <= 4; k++) {
      const y = Yf(0.2 * k),
        x = X(-5.45)
      line(x - 7, y, x + 8, y, W, 2.7, axis)
      if (k % 2 === 0 || d < 1)
        glyph(
          'y' + k,
          x - 53,
          y,
          37,
          t,
          588.45 + 0.1 * k,
          0.57,
          (k % 2 === 0 ? 1 : 1 - d) * (1 - E(end, 0, 0.29))
        )
    }
    const peaks = []
    for (let [j, sig] of [0.5, 1, 2].entries()) {
      const col = [C, G, P][j],
        sweep = E(t, 589.04 + 1.63 * j, 591.77 + 1.63 * j),
        y = z => Yf(normal(z, 0, sig))
      const more = win(t, 657.66 + j * 0.61, 662.98, 1.04)
      panel(X, y, range, y0, sweep, col, 1, 6 + 0.8 * more, 0.053 + 0.24 * more)
      peaks.push(y(0))
      const lx = 1464,
        ly = top + 45 + 74 * j
      glyph(['low', 'mid', 'high'][j], lx, ly, 47, t, 635.13 + j * 0.66, 0.96)
      under({ x: lx, y: ly, w: 174, h: 49 }, t, 657.68 + 0.57 * j, 660.38, col, 0.4)
    }
    const mark = win(t, 642.01, 646.18, 0.39)
    trace(
      q => [X(3.26 * q - 1.63), Yf(normal(3.26 * q - 1.63, 0, 0.5)) - 11],
      107,
      E(t, 642.05, 642.68),
      V,
      5,
      mark
    )
    dashed(X(0), peaks[0], X(0), y0, Y, win(t, 645.21, 649.32, 0.83))
    const h = win(t, 649.36, 654.74, 0.44)
    line(960, peaks[0], 960, mix(peaks[0], peaks[2], E(t, 649.32, 649.88)), V, 5, h)
    for (let [i, k] of peaks.entries()) disk(960, k, 9, [C, G, P][i], h)
    glyph('area', 491, 442, 56, t, 655.14, 1.84)
  })
}
function pets(t) {
  const enter = E(t, 667.52, 669.68),
    q = E(t, 683.46, 685.15) - E(t, 687.15, 690.27)
  const into = E(t, 728.52, 730.66)
  if (t < 670.28) scalar(t)
  const base = 737,
    center = 936,
    dx = 106
  const X = x => center + x * dx
  const Yf = p => base - p * 970
  const sample = X(1)
  const ys = [Yf(normal(1, -1.5, 1)), Yf(normal(1, 2.5, 1.1))]
  const mp = [-1.5, 2.5],
    sp = [1, 1.1],
    col = [amber, C]
  scope(enter * (1 - into), () => {
    arrow(165, base, 1799, base, light, 3.5)
    arrow(165, base, 165, 307, light, 3.5)
    glyph('pdfx', 163, 246, 56, t, 668.56)
    for (let k = 0; k <= 4; k++) {
      if (k % 2) continue
      const y = Yf(k * 0.1)
      line(154, y, 174, y, W, 3)
      if (k) glyph('y' + k / 2, 106, y, 39, t, 669.31)
    }
    for (let k = -6; k <= 6; k += 2) {
      line(X(k), base - 7, X(k), base + 9, W, 2.8)
      glyph('tick' + k, X(k), base + 47, 42, t, 669 + 0.11 * (k + 6), 0.67)
    }
    label('Weight (standardized)', 955, 848, 48, W, E(t, 673.03, 674.26))
    under({ x: 954, y: 843, w: 456, h: 34 }, t, 677.2, 681.34, V, 0.48)
    for (let j of [0, 1]) {
      const h = z => Yf(normal(z, mp[j], sp[j]))
      panel(X, h, 7, base, E(t, 669.63 + 1.42 * j, 673.37 + 1.42 * j), col[j], 1, 6.7, 0.24)
      const x = X(mp[j]),
        top = h(mp[j])
      const lineA = E(t, 695.25 + j * 1.28, 696.63 + j * 1.28)
      dashed(x, top, x, base, Y, lineA)
      glyph('mu', x - 41, base - 47, 58, t, 695.83 + 1.65 * j)
      const p = E(t, 697.24 + j * 1.4, 697.78 + j * 1.4)
      line(x + 4, top - 49, x - 1, top - 49 + 90 * p, V, 5, win(t, 697.16 + j * 1.4, 702.62, 0.44))
    }
    for (let j of [0, 1]) {
      const a = E(t, 670.38 + j * 1.22, 671.7 + j * 1.22),
        h = 1 + 0.73 * q - 0.22 * E(t, 694.1, 696.1)
      const size = j ? 1 - 0.52 * q - 0.16 * E(t, 694.1, 696.1) : h
      scope(a, () => {
        const x = X(mp[j]),
          y = (j ? 166 : 162) + 27 * q
        const blink = pulse((t + j * 1.8) % 5.1, 1.2, 0.23)
        const eyes = (j ? -1 : 1) * (0.38 + 0.45 * E(t, 681.53, 683.23))
        ;(j ? elephant : cat)(x, y, size, blink, eyes)
      })
    }
    const focus = E(t, 702.84, 704.63)
    dashed(sample, 268, sample, base, G, focus, 4.7)
    scope(focus, () =>
      poly(G, sample - 14, base + 12, sample, base - 3, sample + 14, base + 12, sample, base + 27)
    )
    const labels = [
      { x: 407, y: 355, w: 419, h: 61 },
      { x: 1555, y: 311, w: 555, h: 60 }
    ]
    for (let j of [1, 0]) {
      const a = j ? 704.18 : 705.46,
        target = labels[j]
      glyph(j ? 'el' : 'cat', target.x, target.y, 52, t, a, 1.32)
      under(target, t, a + 0.59, 707.04, V, 0.54)
      outline(target, t, j ? 707.17 : 707.9, 715.37, 0.63, V, 10, 16)
      const d = E(t, a + 0.49, a + 1.71)
      arrow(j ? 1380 : 488, j ? 358 : 399, sample + (j ? 10 : -11), ys[j] - 10, col[j], 3.5, d)
      disk(sample, ys[j], 9, col[j], d)
      scribble({ x: sample, y: ys[j], w: 41, h: 24 }, t, j ? 718.17 : 716.69, 722.36, 0.5, V, 13, 16)
    }
    scribble({ x: sample, y: base + 9, w: 57, h: 26 }, t, 710.28, 715.54, 0.48, V, 19, 19)
  })
}
function star(x, y, r, col) {
  c.beginPath()
  for (let j = 0; j < 10; j++)
    c.lineTo(x + sin((PI * j) / 5) * r * (j % 2 ? 0.45 : 1), y - cos((PI * j) / 5) * r * (j % 2 ? 0.45 : 1))
  c.closePath()
  stroke(K, 6)
  c.fillStyle = col
  c.fill()
}
function ellipse(x, y, a, b, angle, col, opacity = 1, fill = 0, w = 4) {
  c.beginPath()
  c.ellipse(x, y, a, b, angle, 0, PI * 2)
  if (fill)
    scope(fill, () => {
      c.fillStyle = col
      c.fill()
    })
  stroke(col, w, opacity)
}
// In the two-feature slide at 461 s the axes have the same scale.
// The two starred centers are (-1.5,-1.2) and (1.8,1.5); the earlier
// weight-only illustration has different means. Do not project one onto the other.
function stars(t) {
  const a = E(t, 734.09, 738.24),
    s = E(t, 739.57, 744.59),
    z = E(t, 763.98, 767.26)
  const x0 = 955 - 403 * s,
    cy = 306 + 150 * a
  at(x0, cy, 1 - 0.11 * s, () => {
    const x = 95,
      y = 95 * a
    arrow(-418, 327, 428, 327, light, 3.2)
    arrow(-418, 327, -418, -336, light, 3.2, a)
    label('Weight', 0, 377, 48, W, E(t, 730.64, 731.5))
    at(-471, 10, 1, () => label('Height', 0, 0, 48, W, a), -PI / 2)
    for (let i = 0; i < 2; i++) {
      const u = i ? 1.8 : -1.5,
        v = i ? 1.5 : -1.2
      const cx = x * u,
        yy = mix(327, -v * 95, a)
      const col = i ? C : amber
      for (let j of [1, 0.77, 0.606, 0.45, 0.31]) {
        ellipse(cx, yy, 228 * j, 104 * j * a, -0.59 * a, col, a * 0.91, 0.064 * a, 4)
      }
      line(cx, yy, cx, 327, light, 2.5, (1 - a) * 0.62)
      star(cx, yy, 17 + 10 * z, Y)
      const enter = E(t, 729.71, 731.52)
      scope(enter, () => {
        const xx = cx + (i ? 1 : -1) * 114 * a,
          dy = mix(-236, i ? 227 : -227, a)
        ;(i ? elephant : cat)(xx, yy + dy, 0.65, pulse((t + i * 2) % 4.2, 0.1, 0.18), i ? -0.78 : 0.78)
      })
    }
  })
}
function two(t) {
  const start = E(t, 728.67, 731.26),
    split = E(t, 739.57, 744.59)
  if (t < 731.25) pets(t)
  const write = E(t, 746.12, 750.01)
  scope(start * (1 - E(t, 772.34, 773.78)), () => stars(t))
  const shift = E(t, 755.86, 758.71),
    mu = E(t, 761.75, 764.49)
  const y = 394 - 187 * shift
  const v = Eq('xvec', t, 1377, y, 122 - 45 * shift, 1, 746.61, 0.84, 1.55)
  outline(span(...Object.values(v)), t, 749.37, 754.21, 0.55, V, 22, 21)
  glyph('n', 1377, 602, 92, t, 750.71, 1.14, 1 - E(t, 754.69, 757.03))
  const m = Eq('multi', t, 1377, 420, 92, 1, 756.88, 0.44, 1.21)
  under(m.x, t, 757.58, 766.94)
  scribble(m.mu, t, 759.02, 766.94, 0.58, V, 9, 9)
  scribble(m.cov, t, 759.94, 766.94, 0.55, V, 9, 9)
  const q = Eq('muvec', t, 1377, 641, 88, mu, 761.53, 0.33, 0.85)
  under(span(...Object.values(q)), t, 762.94, 766.94)
  scope(E(t, 766.08, 768.26), () => star(1377, 786, 28, Y))
}
function symmetric(t) {
  const x = 1324,
    y = 402,
    u = 103,
    v = 93,
    a = E(t, 773.46, 776.25),
    r = E(t, 779.26, 781.82)
  const rec = E(t, 784.2, 785.75),
    offset = E(t, 802.4, 805.78)
  const size = 79
  const q = Eq('sigma', t, 555, 297, 92, 1 - E(t, 803.15, 804.94), 773.65, 0.75, 1.43)
  const eq = Eq('sym', t, 555, 484, 81, 1, 776.42, 0.47, 1.09)
  under(span(...Object.values(eq)), t, 777.72, 781.85)
  scope(E(t, 775.42, 777.01), () => {
    for (let j of [-1, 1]) {
      const xx = x + j * 206
      line(xx, y - 182, xx, y + 182, W, 5)
      for (let i of [-1, 1]) line(xx, y + i * 182, xx - j * 29, y + i * 182, W, 5)
    }
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 2; k++) {
        const xx = x + (j ? 1 : -1) * u,
          yy = y + (k ? 1 : -1) * v
        glyph((j === k ? 'diag' : 'off') + k, xx, yy, size, t, 774.44 + (0.38 * j + 0.67 * k), 1.06)
        if (j !== k) scribble({ x: xx, y: yy, w: 115, h: 76 }, t, 779.68 + k * 0.91, 784.52, 0.52, Y)
      }
    for (const [l, r] of [
      [-174, -155],
      [-55, 55],
      [155, 174]
    ])
      dashed(x + l, y + (l * 161) / 174, x + r, y + (r * 161) / 174, light, win(t, 777.75, 784.96, 0.83))
  })
  label('Positive definite', 930, 698, 65, W, rec * (1 - E(t, 803.76, 805.05)))
  under({ x: 929, y: 699, w: 443, h: 68 }, t, 784.39, 789.62, V, 1.31)
}
function vectors(t) {
  const enter = E(t, 772.37, 774.36),
    g = E(t, 803.88, 807.12)
  if (t < 775.71) scope(1 - E(t, 774.16, 775.71), () => two(t))
  scope(enter * (1 - g), () => symmetric(t))
  const x = 598,
    y = 449
  const z = E(t, 804.18, 807.03),
    PD = E(t, 820.62, 823.08)
  const x0 = x,
    y0 = y - 134 * E(t, 817.11, 819.74)
  const moving = E(t, 820.72, 823.5)
  const shift = (book.get(token('pd:zT')).ox - book.get(token('psd:zT')).ox) * 72
  const equation = Eq(
    'psd',
    t,
    x0 + shift * moving,
    y0,
    89 - 17 * moving,
    g * (1 - E(t, 857.29, 860.32)),
    809.61,
    1.15,
    1.17,
    (k, o) => {
      if (k !== 'cmp') return true
      glyph('psd:cmp', o.x, o.y, o.size, t, 813.52, 1.06, 1 - E(t, 820.65, 821.95))
      return false
    }
  )
  under(equation.cov, t, 812.11, 816.57, C)
  const vanish = 1 - E(t, 857.29, 860.32)
  const eq = Eq('pd', t, x0, y0, 72, PD * vanish, 820.94, 0.49, 1.02, (k, o) => k === 'cmp' || k === 'nz')
  const lY = y0 + 198
  glyph('L0', x, lY, 94, t, 818.81, 1.46, 1 - E(t, 821.03, 822.47))
  glyph('L1', x, lY, 94, t, 839.78, 1.37, vanish)
  label('Positive definite', x0, y0 - 139, 60, W, g * vanish * (1 - win(t, 814.12, 823.49, 1)))
  label('Positive semidefinite', x0, y0 - 139, 56, W, win(t, 814.72, 822.91, 1.03))
  scope(E(t, 805.95, 807.42) * (1 - E(t, 872.44, 873.35)), () => {
    const cx = 1365,
      cy = 427
    const row = E(t, 819.8, 821.47)
    const drop = 0.68 * (E(t, 824.85, 827.34) - E(t, 829.29, 832.4))
    const black = E(t, 857.83, 860.49)
    const phi = -0.47 * (1 - black),
      a = 339,
      b = 174 * (1 - drop) * (1 - E(t, 864.01, 867.4))
    const q = E(t, 821.78, 824.78)
    const val = E(t, 840.38, 843.86)
    arrow(cx - 390, cy, cx + 403, cy, light, 3, 0.8)
    arrow(cx, cy + 328, cx, cy - 331, light, 3, 0.8)
    const r = E(t, 806.66, 809.16),
      turn = E(t, 810.39, 817.02)
    const angle = -0.18 - 0.95 * turn + 2.41 * E(t, 817.24, 821.06)
    const col = G
    const targetX = cx + 254 * r * cos(angle),
      targetY = cy + 254 * r * sin(angle)
    arrow(cx, cy, targetX, targetY, col, 6, r * (1 - q), 22)
    disk(cx + 310 * cos(angle), cy + 310 * sin(angle), 25, K, win(t, 818.82, 819.31, 0.1))
    glyph('z', cx + 310 * cos(angle), cy + 310 * sin(angle), 65, t, 808.15, 0.82, 1 - q)
    scope(q, () => {
      for (let u of [1, 0.77, 0.55, 0.33]) ellipse(cx, cy, a * u, max(0.35, b * u), phi, C, 1, 0.079)
      star(cx, cy, 14, Y)
      const v = E(t, 832.83, 835.76)
      const hx = cx + a * cos(phi),
        hy = cy + a * sin(phi)
      const vx = cx + b * sin(phi),
        vy = cy - b * cos(phi)
      arrow(cx, cy, hx, hy, P, 5, v, 19)
      arrow(cx, cy, vx, vy, P, 5, v * (1 - E(t, 864.01, 866)), 19)
    })
  })
  const yy = 700 - 255 * E(t, 859.94, 862.24) - 163 * E(t, 870.38, 872.7)
  glyph('sgn', x, yy, 103, t, 859.61, 1.13, 1 - E(t, 862.17, 863.06))
  glyph('vary', x, yy, 103, t, 862.97, 0.89, 1 - E(t, 864.33, 865.15))
  glyph('fixed', x, yy, 103, t, 865.04, 0.89)
}
// The two parts of the full density share a mathematical center line.
// Their separate layout keeps peak raster memory bounded.
function density(t, y) {
  const u = 70
  const a = Eq('md', t, 635, y, u, 1, 872.12, 0.55, 1.18)
  const b = Eq('quad', t, 1526, y, u, 1, 873.39, 0.36, 0.79)
  const det = { x: a.norm.x + 113, y: a.norm.y + 51, w: 169, h: 78 }
  for (let [s, e] of [
    [874.34, 878.53],
    [889.89, 894.92],
    [897.25, 902.45],
    [915.16, 919.31]
  ])
    outline({ ...b.cov, x: b.cov.x + 2 }, t, s, e, 0.42, V, 5, 17)
  for (let [s, e] of [
    [890.67, 894.92],
    [898.34, 902.44],
    [903.9, 908.03],
    [913.1, 919.31]
  ])
    outline(det, t, s, e, 0.54, V, 5, 7)
  return { a, b, det }
}
function spectral(t) {
  const a = E(t, 871.78, 874.69),
    move = E(t, 877.22, 880.12)
  if (t < 874.66) scope(1 - a, () => vectors(t))
  const { a: left, b: right } = density(t, 443 - 225 * move)
  const swap = E(t, 899.69, 902.69)

  const inv = Eq('inv', t, 960, 690, 94, 1 - swap, 881.93, 0.65, 1.29)
  const eig = Eq('eig', t, 960, 470, 94, 1 - swap, 878.59, 0.51, 1.07)
  under(eig.l, t, 881.89, 885.61, P)
  under(inv.l, t, 883.74, 887.08, P)
  under(inv.QT, t, 884.54, 887.08, Y)

  glyph('nz', 1526, 547, 74, t, 892.58, 1.16, win(t, 892.37, 898.97, 1))
  track(
    [
      [1490, 621],
      [1442, 716],
      [1372, 744],
      [1287, 707]
    ],
    t,
    894.71,
    899.02,
    0.96,
    V
  )
  glyph('detRoot', 960, 478, 112, t, 902.16, 1.51, 1 - E(t, 915.7, 918.01))
  const prob = Eq('det', t, 960, 706, 88, 1 - E(t, 915.47, 918.09), 907.8, 0.96, 1.53)
  under(prob.product, t, 910.03, 913.35, P)
}
function metric(t) {
  const move = E(t, 917.55, 921.09),
    a = E(t, 928, 931.85),
    off = E(t, 931.34, 935.48)
  if (t < 921.09) scope(1 - move, () => spectral(t))
  const x = 960 - 382 * off
  const q = Eq('metric', t, x, 470 - 121 * off, 96 - 23 * off, move, 918.13, 0.26, 1.22)
  outline(span(q.l, q.cov, q.r), t, 934.81, 938.96, 0.58, V, 11, 18)
  glyph('mean', 611, 701, 76, t, 929, 0.92, 1 - off)
  glyph('covar', 1322, 701, 76, t, 929.92, 0.91, 1 - off)
  label('Mahalanobis distance', x, 185 + 19 * off, 56, Y, a)
  scope(E(t, 933.65, 935.67), () => {
    const retire = E(t, 956.48, 958.84)
    const left = Eq('inv', t, x, 535, 86, 1 - retire, 936.05, 0.42, 1)
    const val = E(t, 944.81, 949.45),
      repeat = E(t, 950.74, 956.81)
    under(left.l, t, 941.48, 946.21, P)
    glyph('L1', x, 729, 83, t, 940.48, 1.05, 1 - retire)
    glyph('root', x, 573, 65, t, 958.28, 2.12)
    under(q.cov, t, 959.28, 963.35)
    // x-mu is drawn in the eigenbasis. Multiplying each component by
    // the reciprocal standard deviation maps an equal-distance ellipse to a circle.
    const cx = 1432,
      cy = 448
    const r = E(t, 959.94, 964.48)
    const a = mix(318, 265, r),
      b = mix(136, 265, r)
    const angle = -0.47 * (1 - r),
      theta = -1.03 + 1.77 * val + 2.71 * repeat
    const e1 = [cos(angle), sin(angle)],
      e2 = [sin(angle), -cos(angle)]
    const U = (i, j) => [cx + i * e1[0] + j * e2[0], cy + i * e1[1] + j * e2[1]]
    const u = a * cos(theta),
      v = b * sin(theta),
      pt = U(u, v)
    for (let f of [0.35, 0.56, 0.77, 1]) ellipse(cx, cy, a * f, b * f, angle, C, 1, 0.06, 4)
    line(...U(-a - 38, 0), ...U(a + 38, 0), P, 3)
    line(...U(0, -b - 41), ...U(0, b + 41), P, 3)
    dashed(...U(u, 0), ...pt, W, 0.84)
    dashed(...U(0, v), ...pt, W, 0.84)
    arrow(cx, cy, ...pt, G, 6, 1, 20)
    disk(...pt, 10, G)
    star(cx, cy, 13, Y)
    // Leave room at both ends of the short axis as the point rotates.
    const labelScale = 1 + Math.max(0.22, 71 / Math.hypot(u, v))
    glyph('x', ...U(labelScale * u, labelScale * v), 67, t, 933.95, 0.76)
    glyph('mu', cx - 34, cy + 47, 59, t, 934.32, 0.84, 1 - E(t, 951.5, 952.62))
  })
}
function draw(t) {
  if (t < 667.22) scalar(t)
  else if (t < 726.69) pets(t)
  else if (t < 772.37) two(t)
  else if (t < 871.08) vectors(t)
  else if (t < 917.55) spectral(t)
  else metric(t)
}
module.exports = { init, draw }
