'use strict'
// L04 Spring 2026, time in seconds of the original recording.
// Generalized linear models and questions, 1553.283 to 2232.483.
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
const token = k => 'd4' + k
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
  1572.5: [19, 29, 0, 0, 3.78],
  1737.44: [22, 29, 0, 0, 3.7],
  1777.62: [8, 16, -4, 0, 2.65],
  1787.94: [8, 16, -4, 0, 2.65],
  1803.41: [8, 16, -4, 0, 2.65],
  1820.83: [16, 25],
  1864.13: [6, 21, 0, 0, 3.93]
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
const th = '\\theta',
  eta = '\\eta',
  z = th + '^T x',
  hx = 'h_\\theta(x)',
  xi = 'x^{(i)}',
  yi = 'y^{(i)}',
  thetaCol = '#FF9B56'
const cond = [
  ['y', 'y', G],
  ['bar', '\\mid', W],
  ['x', 'x', C],
  ['sep', ';', W],
  ['th', th, thetaCol]
]
const prob = [['p', 'p(', W], ...cond, ['close', ')', W]]
const term = 'p(y^{(j)}\\mid x^{(j)};\\theta)',
  total = '\\prod_{j=1}^n',
  sum = '\\sum_{j=1}^n'
const specs = {
  law: [
    ['p', 'P(y;\\eta)=', W],
    ['b', 'b(y)', C],
    ['ex', '\\exp\\{', W],
    ['eta', '\\eta^T', Y],
    ['ty', 'T(y)', G],
    ['minus', '-', W],
    ['a', 'a(\\eta)', P],
    ['r', '\\}', W]
  ],
  cond,
  prob,
  one: [
    ['p', 'P(y=1\\mid x;\\theta)', G],
    ['eq', '=', W],
    ['model', hx, C]
  ],
  pair: [
    ['left', '1-p', B],
    ['comma', ',', W],
    ['right', 'p', G]
  ],
  product: [
    ['prod', total, Y],
    ['term', term, W]
  ],
  lgSum: [
    ['sum', sum, Y],
    ['log', '\\log', P],
    ['term', term, W]
  ],
  xspace: [
    ['x', 'x', C],
    ['in', '\\in', W],
    ['R', '\\mathbb R^{d+1}', W]
  ],
  xinput: [
    ['x', 'x=', C],
    ['l', '(', W],
    ['one', '1', Y],
    ['rest', ',x_1,\\dots,x_d)^T', C]
  ],
  linear: [
    ['eta', eta, Y],
    ['eq', '=', W],
    ['th', th + '^T', thetaCol],
    ['x', 'x', C]
  ],
  params: [
    ['th', th, thetaCol],
    ['comma', ',', W],
    ['x', 'x', C],
    ['in', '\\in', W],
    ['R', '\\mathbb R^{d+1}', W]
  ],
  inf: [['h', hx, C], ['eq', '=', W], ['exp', '\\mathbb E[', Y], ...cond, ['right', ']', Y]],
  learn: [['max', '\\max_\\theta', thetaCol], ['log', '\\log', P], ...prob],
  update: [
    ['new', '\\theta^{(t+1)}', thetaCol],
    ['eq', '=', W],
    ['old', '\\theta^{(t)}', thetaCol],
    ['plus', '+', W],
    ['rate', '\\alpha', Y],
    ['l', '\\big(', W],
    ['target', yi, G],
    ['minus', '-', W],
    ['value', 'h_{\\theta^{(t)}}(' + xi + ')', C],
    ['r', '\\big)', W],
    ['data', xi, C]
  ],
  joint: [
    ['p', 'p(', W],
    ['yj', 'y', G],
    ['j', '{}^{(j)}', G],
    ['bar', '\\mid', W],
    ['xj', 'x', C],
    ['jj', '{}^{(j)}', C],
    ['theta', ';\\theta)', thetaCol]
  ],
  noise: [
    ['E', '\\mathbb E[', Y],
    ['e', '\\varepsilon', P],
    ['r', ']', Y],
    ['eq', '=', W],
    ['zero', '0', W]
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
    ['x', 'x', C],
    ['y', 'y', G],
    ['p', 'p', G],
    ['eta', eta, Y],
    ['theta', th, thetaCol],
    ['z', z, Y],
    ['eps', '\\varepsilon', P],
    ['input', 'W', Y],
    ['h', hx, C],
    ['pTh', 'p_\\theta', thetaCol],
    ['R', '\\mathbb R_+', C],
    ['zero', '0', W],
    ['one', '1', W],
    ['g', 'g', G],
    ['dot', '\\cdots', W],
    ['phi', '\\phi', G],
    ['mu', '\\mu', P],
    ['lambda', '\\lambda', L],
    ['grad', '\\nabla_\\theta', thetaCol],
    ['ll', '\\ell(\\theta)', P],
    ['log', '\\log', P],
    ['pi', '\\prod', Y],
    ['low', 'j=1', Y],
    ['n', 'n', Y],
    ['lowJ', 'j=', Y],
    ['low1', '1', Y],
    ['X', 'x^{(1)},\\dots,x^{(n)}', C],
    ['Y', 'y^{(1)},\\dots,y^{(n)}', G]
  ])
    await prep(token(k), s, col)
}
// The shapes below encode support and geometry, not a made-up data set.
// For the last row, show probability vectors on the simplex.
const names = ['Bernoulli', 'Multinomial', 'Gaussian', 'Poisson', 'Gamma, Exponential', 'Dirichlet']
const kinds = ['Binary', 'Multiple classes', 'Real', 'Counts', '', 'Distributions']
const tint = [G, Y, P, L, C, amber]
function shape(j, x, y, w, h, q = 1, s = 0.69) {
  if (q <= 0.001) return
  let a = x - w * 0.5
  if (j !== 5) line(a, y, a + w * q, y, light, 3)
  if ([0, 1, 3].includes(j)) {
    const vals =
      j === 0
        ? [1 - s, s]
        : j === 1
          ? [0.34, 0.74, 0.26, 0.58, 0.17]
          : [1, 2.7, 3.645, 3.28, 2.21, 1.2, 0.54, 0.21, 0.07].map(v => v / 4.7)
    for (let i = 0; i < vals.length; i++) {
      const p = E(q, (0.5 * i) / vals.length, 0.5 + (0.5 * i) / vals.length),
        cx = a + (w * (i + 0.5)) / vals.length
      const H = h * vals[i] * 1.22 * p
      if (j === 3) {
        line(cx, y, cx, y - H, L, 4, p)
        disk(cx, y - H, min(7, w / 35), L, p)
      } else
        box(
          cx - (0.29 * w) / vals.length,
          y - H,
          (0.58 * w) / vals.length,
          H,
          j === 0 ? (i ? G : B) : [C, Y, L, G, P][i],
          p
        )
    }
  }
  if (j === 2 || j === 4) {
    const graph = (f, u = 0) => [
      a + f * w,
      y - h * (j === 2 ? exp(-21 * (f - 0.5) ** 2) : u ? exp(-6 * f) : 0.95 * 20 * f * f * exp(2 - 9 * f))
    ]
    c.beginPath()
    c.moveTo(a, y)
    for (let i = 0; i <= 90; i++) c.lineTo(...graph((q * i) / 90))
    c.lineTo(a + w * q, y)
    c.closePath()
    scope(0.36, () => {
      c.fillStyle = tint[j]
      c.fill()
    })
    trace(f => graph(f), 80, q, tint[j], 5)
    if (j === 4) trace(f => graph(f, 1), 70, q, amber, 4)
  }
  if (j === 5) {
    scope(q, () => {
      const half = min(w / 2, h * 0.91),
        base = y - 1
      poly('#6B341C', x - half, base, x + half, base, x, base - h)
      for (let i = 1; i < 5; i++) {
        const f = i / 5,
          u = half * (1 - f)
        line(x - u, base - h * f, x + u, base - h * f, amber, 1.8)
        for (const v of [-1, 1])
          line(x + v * half * (2 * f - 1), base, x + v * half * f, base - h * (1 - f), amber, 1.8)
      }
      for (const v of [-1, 1]) line(x + half * v, base, x, base - h, amber, 3)
      line(x - half, base, x + half, base, amber, 3)
    })
  }
}
function onset(t) {
  const moved = E(t, 1558.2, 1562.4),
    rise = E(t, 1566, 1569)
  const y = 365 + 47 * moved - 170 * rise - 31 * E(t, 1585.4, 1588.4),
    modelY = 628 + 84 * rise
  const out = E(t, 1575.2, 1578.6),
    ret = E(t, 1580.77, 1583.25),
    lift = out - ret
  const a = 1 - lift
  scope(a, () => {
    const offset = 370 * moved
    glyph('x', 506 - offset * 0.34, y, 91, t, 0)
    glyph('input', 960, y, 91, t, 0, 1, 1 - E(moved, 0, 0.74))
    if (t < 1586.2) glyph('h', 960, y, 106 - 16 * E(t, 1585.4, 1588.4), t, 1560.69, 1.63)
    glyph('y', 1414 + offset * 0.34, y, 91, t, 0)
    arrow(610 - offset * 0.34, y, 830 - 65 * moved, y, G, 5)
    arrow(1080 + 65 * moved, y, 1310 + offset * 0.34, y, G, 5)
    const learn = win(t, 1562.4, 1567.45, 1)
    glyph('theta', 960, modelY, 101, t, 1562.6, 0.92, learn)
    arrow(960, modelY - 58, 960, y + 84, thetaCol, 4, learn)
    const obj = Eq('prob', t, 960, 582, 136, 1, 1567.2, 0.24, 0.89)
    under(obj.y, t, 1569.43, 1574.16, G)
    scribble(span(obj.p, obj.close), t, 1572.5, 1576, 0.93, Y)
  })
  Eq('law', t, 960, 416, 87, lift, 1576.13, 0.29, 1.17)

  under({ x: 381, y, w: 74, h: 65 }, t, 1580.92, 1583.98, C)
  under({ x: 960, y, w: 221, h: 109 }, t, 1583.59, 1586.92, C)
}
function estimate(t) {
  const bend = E(t, 1586.2, 1589.4),
    toBars = E(t, 1598.27, 1601.7)
  const x = 960,
    base = 718
  const stop = 1 - E(t, 1586.64, 1588.92)
  scope(stop, () => onset(t))
  if (t >= 1586.2 && t < 1589.4) {
    const p = E(t, 1585.4, 1588.4)
    glyph('h', x, 242 - 31 * p, 106 - 16 * p, t, 0)
  }
  scope(bend, () => {
    const X = q => x + (q - 0.5) * 1030
    const H = q => base - 350 * exp(-19 * (q - 0.5) ** 2)
    const point = mix(0.5, 0.712, E(t, 1589.29, 1592.83)) - 0.107 * E(t, 1595.4, 1599.5)
    const q = E(t, 1588.23, 1591.26)
    scope(1 - toBars, () => {
      if (t >= 1589.4) glyph('h', x, 211, 90, t, 0)
      dashed(x, 287, x, base, C, E(t, 1588.31, 1590.13), 4)
      disk(x, base, 12, C)
      arrow(340, base, 1594, base, light, 4)
      trace(k => [X(k), H(k)], 130, q, P, 7)
      const px = X(point),
        py = H(point),
        p = E(t, 1589.99, 1591.97)
      line(px, base, px, py, G, 5, p)
      disk(px, py, 11, G, p)
      glyph('y', px, 790, 79, t, 1590.59, 0.82)
      Eq('prob', t, 1487, 346, 80, p, 1591, 0.13, 0.59)
    })
    const s = 0.55 + 0.17 * E(t, 1602.4, 1605.92)
    shape(0, 960, base, 688, 408, toBars, s)
    const lab = Eq('one', t, 960, 202, 101, toBars, 1600.56, 0.71, 1.55)
    glyph('zero', 788, 785, 52, t, 1600.96)
    glyph('one', 1132, 785, 52, t, 1601.36)
    under(lab.p, t, 1603.8, 1607.6, G)
  })
}
function gallery(t) {
  const shift = E(t, 1607.79, 1611.78)
  const end = E(t, 1622.4, 1626)
  scope(1 - shift, () => estimate(t))
  scope(shift, () => {
    const y = 663 - 156 * end
    // One named category. No probabilities or extra words have been supplied.
    const heights = [0.26, 0.34, 0.56, 0.17, 0.88, 0.42, 0.25, 0.11, 0.52, 0.22, 0.37]
    const scan = E(t, 1613.02, 1618.27)
    const w = 116 - 34 * end
    line(960 - 6 * w, y, 960 + 6 * w, y, W, 3)
    for (let j = 0; j < heights.length; j++) {
      const p = E(t, 1609.9 + 0.32 * j, 1611.96 + 0.32 * j)
      const top = y - (410 - 164 * end) * heights[j] * p,
        x = 960 + w * (j - 5)
      box(x - 0.34 * w, top, 0.68 * w, y - top, j === 4 ? Y : [C, B, G, L][j % 4])
      disk(x, top, 7, W, p * pulse(scan, j / 13, 0.206))
    }
    glyph('dot', 960 - 6.58 * w, y - 17, 67, t, 1613)
    glyph('dot', 960 + 6.58 * w, y - 17, 67, t, 1614)
    const x = 960 - w
    label('gallery', x, y + 68 - 14 * end, 60 - 10 * end, Y, E(t, 1610.56, 1612.32))

    Eq(
      'law',
      t,
      960,
      735 - 100 * E(t, 1627, 1632.6),
      79 + 5 * E(t, 1627, 1632.6),
      E(end, 0.33, 0.86),
      1622.51,
      0.34,
      1.26
    )
  })
}
function qna(t) {
  const a = E(t, 1627, 1632.6),
    q = E(t, 1647.33, 1652.08)

  scope(1 - E(t, 1627, 1630.31), () => gallery(t))
  scope(a, () => {
    if (t < 1664.86)
      scope(1 - E(t, 1662.12, 1664.01), () => {
        for (let j = 0; j < 6; j++) {
          const x = 325 + 255 * j,
            y = 240 + 115 * a - 103 * q,
            h = E(t, 1627.3 + j * 0.72, 1629.08 + j * 0.72)
          shape(j, x, y, 201, 125, h)
          const k = E(t, 1631.03 + 0.52 * j, 1632.49 + 0.52 * j)
          curve(
            [
              [x, y + 35],
              [x, y + 134],
              [960, y + 43],
              [960, y + 164]
            ],
            tint[j],
            3.6,
            k,
            k
          )
        }
      })
    const law = Eq('law', t, 960, 735 - 100 * a - 127 * q, 79 + 5 * a, 1, 1622.6)
    under(law.a, t, 1636.5, 1641, P)
    label('Loss function', 960, 740, 65, Y, q)
  })
}
function loss(t) {
  const a = E(t, 1662.12, 1665.85)
  scope(1 - a, () => qna(t))
  scope(a, () => {
    const prob = Eq('prob', t, 960, 181, 113, 1, 1663.25, 0.18, 0.85)
    const f = E(t, 1667.52, 1669.75),
      go = E(t, 1670.29, 1672.7)
    const clear = 1 - E(t, 1686.63, 1687.84)
    label('i.i.d.', 339, 440, 61, Y, f * clear)
    const prod = Eq('product', t, 960, 442, 87, clear, 1667.63, 0.92, 1.54)
    under(prod.term, t, 1674.88, 1678.98, C)
    glyph('grad', 856, 732, 97, t, 1670.83)
    glyph('ll', 1044, 735, 97, t, 1671.35)
    under({ x: 1044, y: 735, w: 170, h: 89 }, t, 1676.07, 1682.51, P)
  })
}
function table(t, T0 = 1718.6, wipe = 1) {
  const second = T0 > 1900
  const y0 = second ? 151 : 211,
    dy = second ? 119 : 107
  for (let i = 0; i < 6; i++) {
    const a = T0 + i * 0.53,
      p = second
        ? E(wipe, 0.23 * Math.floor(i / 2) + 0.201, 0.489 + 0.229 * Math.floor(i / 2))
        : E(t, a, a + 1.42)
    scope(p, () => {
      const y = y0 + i * dy
      if (i === 4) glyph('R', 574, y, 61, t, a, 0.95)
      else label(kinds[i], 614, y, 54, C, 1, { align: 'right' })
      arrow(684, y, 812, y, light, 4, 1, 18)
      label(names[i], 869, y, 54, tint[i], 1, { align: 'left' })
      shape(i, 1571, y + 35, 226, 77, p)
      if (!i) under({ x: 1001, y, w: 258, h: 53 }, t, 1729.23, 1733.5, Y)
      if (i === 1) {
        under({ x: 435, y, w: 352, h: 53 }, t, 1732.37, 1737, V)
        under({ x: 1032, y, w: 339, h: 53 }, t, 1732.83, 1737, V)
      }
      if (i >= 4 && second)
        under(
          { x: i === 4 ? 574 : 464, y, w: i === 4 ? 85 : 294, h: 55 },
          t,
          1978.17 + (5 - i) * 0.2,
          1982.5,
          V
        )
      if (i === 5 && second) scribble({ x: 979, y, w: 223, h: 55 }, t, 1985.31, 1989.61, 0.92, amber)
    })
  }
}
function setup(t) {
  const a = E(t, 1686.63, 1689.26),
    m = E(t, 1690.3, 1693.8),
    n = E(t, 1705.54, 1708.64)
  const split = E(t, 1716.94, 1720),
    lift = E(t, 1736.23, 1738.52)
  scope(1 - a, () => loss(t))
  scope(a * (1 - split), () => {
    Eq('law', t, 960, 442 - 183 * m, 83, 1 - E(t, 1704.37, 1706.05), 1687.27, 0.29, 1.12)
    const x = 510,
      y = 602 - 75 * n
    glyph('eps', x, y, 117, t, 1692.2, 1.33, 1 - n)
    arrow(633, y, 815, y, light, 4, m * (1 - n))
    Eq('cond', t, 1115, y, 115, 1 - n, 1693.51, 0.28, 1.27)
    under({ x: 510, y, w: 95, h: 80 }, t, 1700.4, 1703.11, P)
    Eq('xspace', t, 748, 266, 111, n, 1706.21, 0.66, 1.63)
    const col = Eq('xinput', t, 960, 598, 89, n, 1711.6, 0.37, 1.13)
    under(col.one, t, 1712.97, 1716.88, Y)
    glyph('y', 1414, 268, 123, t, 1715.38, 1.01)
  })
  scope(1 - E(t, 1735.22, 1736.68), () => table(t))
  const r = E(t, 1755.24, 1758.25),
    y0 = mix(94, 431, lift) - 162 * r
  const con = Eq('cond', t, 960, y0, 91 + 60 * lift - 32 * r, 1 - E(t, 1762.56, 1764.28), 1717, 0.34, 1.05)
  scribble(span(con.y, con.th), t, 1737.44, 1742.76)
  under(con.bar, t, 1739.15, 1748.66, V)
  under(con.x, t, 1741.2, 1744.5, C)
  under(con.y, t, 1742.45, 1745.38, G)
  scribble(con.th, t, 1751.52, 1755.2)
  scope(lift * (1 - r), () => {
    const y = 431
    glyph('x', 310, y, 136, t, 1748.57)
    arrow(415, y, 626, y, C, 5, E(t, 1749.51, 1750.67))
    arrow(1281, y, 1395, y, G, 5, E(t, 1752.24, 1753.73))
    shape(0, 1578, y + 125, 247, 251, E(t, 1752.74, 1756.01))
  })
  const multi = E(t, 1760.53, 1762.48)
  scope(r, () => {
    shape(0, 960, 685, 490, 247, 1 - multi)
    shape(1, 960, 685, 630, 240, multi)
  })
}
function linear(t) {
  const replace = E(t, 1762.53, 1766.28),
    f = E(t, 1766.99, 1770.55)
  const review = E(t, 1780.07, 1784.46),
    move = E(t, 1805.56, 1812.31),
    finish = E(t, 1818.73, 1821.56)
  scope(1 - replace, () => setup(t))
  scope(replace, () => {
    const q = Eq('law', t, 960, 235 - 46 * review, 79, 1 - E(move, 0, 0.68), 1763.65, 0.28, 1.22)
    under(q.eta, t, 1768.24, 1772.83, Y)
    let x = 960,
      y = 515 - 55 * review - 218 * move
    const r = Eq('linear', t, x, y, 133 - 27 * move, 1, 1768.12, 1.46, 1.68)
    const params = Eq('params', t, x, 752 - 38 * review, 86, 1 - move, 1775.28, 0.31, 1.28)
    scribble(r.eta, t, 1769.37, 1773.58)
    scribble(span(r.th, r.x), t, 1774.41, 1778.86)
    for (let j of [1777.62, 1787.94, 1803.41]) scribble(params.th, t, j, j + 3.4)
    const eqbox = span(r.th, r.x)
    outline(eqbox, t, 1789.85, 1796.38, 0.69)
    track(
      [
        [eqbox.x, y + 98],
        [eqbox.x - 22, y + 192],
        [r.eta.x, y + 210],
        [r.eta.x, y + 71]
      ],
      t,
      1790.75,
      1796.38,
      0.97,
      V
    )
    scribble(r.eta, t, 1791.91, 1796.38)
    under(r.eta, t, 1795.12, 1798.44, Y)
    under({ ...params.th, w: params.th.w - 13 }, t, 1798.57, 1802.5, thetaCol)
    label('Model weights', 430, 712, 54, thetaCol, win(t, 1798.71, 1806.38, 1))
    const preview = E(t, 1809.21, 1814.53)
    scope(preview * (1 - finish), () => {
      const ys = [442, 586, 734]
      for (const [i, txt] of ['Inference', 'Learning', 'SGD'].entries()) {
        const p = E(t, 1809.64 + i * 1.23, 1811.57 + i * 1.23)
        label(txt, 541, ys[i], 51, [C, P, G][i], p * (i ? 1 : 1 - E(t, 1818.01, 1819.36)), { align: 'right' })
        if (i || t < 1818.7)
          Eq(
            ['inf', 'learn', 'update'][i],
            t,
            1144,
            ys[i],
            [63, 58, 55][i],
            p,
            1809.74 + i * 1.23,
            0.155,
            0.91
          )
      }
    })
  })
}
function sigmoid(t) {
  const fade = E(t, 1818.7, 1821.21)
  scope(1 - fade, () => linear(t))
  const eq = Eq(
    'inf',
    t,
    1144 - 184 * fade,
    442 + 10 * fade - 238 * E(t, 1825.29, 1828.28),
    63 + 52 * fade - 25 * E(t, 1825.29, 1828.28),
    1,
    1809.74,
    0.155,
    0.91
  )
  const rhs = span(eq.exp, eq.right)
  scribble(eq.h, t, 1820.83, 1826.72)
  outline(rhs, t, 1822.31, 1826.51, 0.84)
  outline(rhs, t, 1836.74, 1843.46, 0.82, V, 13, 17)
  under(eq.h, t, 1839.4, 1843.47)
  const enter = E(t, 1825.67, 1828.92) * (1 - E(t, 1848.95, 1850.36))
  scope(enter, () => {
    const x0 = 205,
      x1 = 1028,
      y0 = 773,
      y1 = 389
    const X = z => x0 + ((z + 5) * (x1 - x0)) / 10,
      F = z => y0 - (y0 - y1) / (1 + exp(-z))
    arrow(x0, y0, x1 + 56, y0, W, 3.6)
    arrow(x0, y0, x0, y1 - 60, W, 3.6)
    glyph('zero', x0 - 51, y0, 46, t, 1826)
    glyph('one', x0 - 51, y1, 46, t, 1826.4)
    glyph('z', x1 + 53, y0 + 56, 52, t, 1827.02)
    dashed(x0, y1, x1, y1, light, 0.69)
    trace(q => [X(q * 10 - 5), F(q * 10 - 5)], 125, E(t, 1826.82, 1831.17), C, 7)
    const p = E(t, 1830.13, 1832.11),
      u = mix(-2.7, 1.12, E(t, 1830.94, 1834.34)),
      x = X(u),
      y = F(u)
    dashed(x, y, x, y0, Y, p, 3.9)
    line(x0, y, x, y, G, 5, p)
    disk(x, y, 12, Y, p)
    glyph('p', x0 - 45, y, 58, t, 1833.79, 0.65)
    const shrink = E(t, 1844.94, 1847.14)
    const cut = E(t, 1841.68, 1843.48)
    const special = Eq('one', t, 1459, 495 + 52 * shrink, 67, 1, 1829.15, 0.56, 1.37)
    under(special.p, t, 1834.44, 1839.51, G)
    const pair = Eq('pair', t, 1473, 700, 81, 1, 1842.87, 0.52, 0.96, (key, o) => {
      if (key === 'right') glyph('pair:right', mix(o.x, 1459, E(shrink, 0.29, 1)), o.y, 81, t, 1843.62, 0.78)
      else glyph('pair:' + key, o.x, o.y, 81, t, 1842.91, 0.94, 1 - E(shrink, 0, 0.42))
      return false
    })
  })
}
function expansion(t) {
  const start = E(t, 1849.01, 1851.52),
    focus = E(t, 1856.93, 1859.52),
    squeeze = E(t, 1872.49, 1875.94)
  const peak = E(t, 1889.5, 1892.48),
    leave = E(t, 1901.83, 1905.6)
  scope(1 - E(t, 1850.45, 1852.84), () => sigmoid(t))
  const y = 438 - 8 * E(t, 1851.54, 1853.9) - 259 * focus + 30 * squeeze + 18 * leave
  const m = Eq('learn', t, 960, y, 119 - 19 * focus - 9 * leave, start, 1850.02, 0.31, 1.26)
  under(m.max, t, 1854.61, 1858.03)
  scribble(span(m.y, m.th), t, 1864.13, 1867.66)
  outline(span(...Object.values(m)), t, 1873.72, 1880.87, 0.92, V, 25, 14)
  outline(span(m.log, m.close), t, 1886.32, 1890.49, 0.92, V, 8, 14)
  outline(m.max, t, 1890.94, 1895.24, 0.69, V, 8, 15)
  under(span(m.log, m.close), t, 1900.26, 1903.7)
  scope(focus * (1 - E(t, 1872.49, 1874.83)), () => {
    label('i.i.d.', 307, 448, 58, Y, E(t, 1858.1, 1860))
    const r = Eq('product', t, 978, 445, 77, 1, 1859, 0.83, 1.52)
    under(r.term, t, 1861.38, 1866.63, C)
    glyph('log', r.prod.x - 117, r.term.y, 73, t, 1864.91, 0.88)
    const s = Eq('lgSum', t, 978, 724, 76, 1, 1865.57, 0.45, 1.44)
    under(r.prod, t, 1868.08, 1870.63, Y)
    under(s.sum, t, 1870.01, 1872.79, Y)
    track(
      [
        [r.term.x + r.term.w * 0.5 + 24, 450],
        [1580, 464],
        [1570, 666],
        [1480, 700]
      ],
      t,
      1869.94,
      1874.49,
      1.45,
      P
    )
  })
  // Same objective, first viewed from above and then as the negative loss.
  scope(squeeze * (1 - leave), () => {
    const inv = E(t, 1895.2, 1898.71)
    const a = E(t, 1875, 1879.45)
    const x0 = 516,
      x1 = 1404,
      mid = 960,
      base = 597,
      stretch = 209
    const point = f => [mid + f * 441, base + (1 - 2 * inv) * stretch * (f * f * 1.68 - 0.78)]
    const k = E(t, 1874.23, 1876.77)
    trace(z => point(z * 2 - 1), 110, k, inv > 0.5 ? G : P, 7)
    arrow(x0 - 88, 814, x1 + 93, 814, W, 3, k)
    glyph('theta', 1558, 809, 68, t, 1876.12, 0.77)
    glyph('ll', 310, 524, 72, t, 1876.27, 1, 1 - E(t, 1895.32, 1896.96))
    label('Loss', 310, 524, 61, G, E(t, 1896.81, 1898.6))
    let f = -0.88 + 0.51 * a + 0.37 * peak
    const cur = point(f)
    dashed(cur[0], cur[1], cur[0], 814, thetaCol, k, 3)
    disk(...cur, 12, thetaCol, k)
    track(
      [point(-0.91), point(-0.67), point(-0.47), point(-0.27)].map(([x, y]) => [x, y - 43]),
      t,
      1890,
      1894.63,
      1.37,
      thetaCol,
      5
    )
  })
}
function summary(t, r = 0) {
  const compact = E(t, 1924.22, 1927.37),
    shift = E(t, 1933.39, 1936.41)
  const adj = E(t, 1945.1, 1947.4),
    q = E(t, 1960.2, 1962.94)
  const lift = 1 - shift + adj
  const early = E(t, 1902.86, 1905.42)
  scope(1 - early, () => expansion(t))
  const x = 960
  const infY = 170 + 129 * shift - 108 * adj
  const inf = Eq('inf', t, x, infY, 76, compact * (1 - E(r, 0, 0.2)), 1925.09, 0.21, 1.12)
  const learnY = mix(201 + 18 * E(t, 1901.83, 1905.6), 419, compact) + 64 * shift - 42 * adj
  const learn = Eq(
    'learn',
    t,
    x,
    learnY,
    100 - 9 * E(t, 1901.83, 1905.6) - 15 * compact,
    early * (1 - E(r, 0.23, 0.43)),
    0
  )
  const pos = Eq(
    'update',
    t,
    x,
    510 + 161 * compact,
    85 - 13 * compact,
    1 - E(r, 0.46, 0.66),
    1904.08,
    0.52,
    1.33
  )
  under(pos.rate, t, 1908.93, 1913.88)
  scribble(pos.old, t, 1910.8, 1915.29)
  const err = span(pos.l, pos.r)
  under(pos.target, t, 1913.08, 1915.86, G)
  under(pos.value, t, 1914.72, 1916.22, C)
  outline(err, t, 1916, 1921.3, 0.87, V, 4, 19)
  under(pos.data, t, 1917.92, 1922.92)
  track(
    [
      [pos.data.x, 610],
      [pos.data.x - 87, 817],
      [pos.new.x, 752],
      [pos.new.x, 601]
    ],
    t,
    1920.01,
    1924.33,
    1.35,
    V,
    5
  )
  scope(shift * (1 - adj), () => {
    for (let j = 0; j < 6; j++)
      shape(j, 355 + 238 * j, 176, 171, 98, E(t, 1933.48 + j * 0.24, 1934.8 + j * 0.24))
    brace(957, 200, 1360, 30, V, win(t, 1936.25, 1940.26, 0.49))
  })
  under(span(...Object.values(inf)), t, 1947.43, 1950.1, C)
  under(span(learn.max, learn.close), t, 1949.78, 1952.09, P)
  under(span(...Object.values(pos)), t, 1952.31, 1956.7, G)
  if (t >= 1990) {
    const X = 1685,
      a = E(t, 1991.9, 1992.48)
    trace(p => [X + 12 * sin(4.2 * p), 99 + 663 * p], 80, a, V, 5, 1)
    line(X - 10, 762, X + 35, 753, V, 5, E(t, 1992.4, 1992.77))
  }
}
function recap(t) {
  const a = E(t, 1960.36, 1963.71),
    b = E(t, 1988.71, 1991.72)
  const p = a - b
  // Replace a row only after its equation has left the scene.
  if (p !== 1) summary(t, p)
  if (p > 0) table(t, 1960.16, p)
}
function terms(t) {
  const begin = E(t, 1997.54, 2000.14),
    open = E(t, 1999.73, 2003.16),
    expand = E(t, 2007.23, 2010.93)
  const p = E(t, 2014.82, 2017),
    spread = E(t, 2044.39, 2047.87) - E(t, 2050.92, 2053.18)
  scope(1 - begin, () => recap(t))
  scope(begin, () => {
    const x = 310,
      y = 478
    const main = (name, rowX, col, date) => label(name, rowX, 229, 49, col, E(t, date, date + 1.38))
    main('Model parameter', x, thetaCol, 2008.13)
    main('Natural parameter', 901, Y, 2009.76)
    main('Canonical', 1507, W, 2011.4)
    const model = { x, y: 470, w: 172, h: 209 },
      nat = { x: 902, y, w: 82, h: 97 }
    glyph('theta', x, y, 134, t, 1998, 1.35)
    glyph('eta', 902, y, 120, t, 2000.55, 1.52)
    glyph('z', 605, y - 91, 74, t, 2001.35, 1.64)
    arrow(484, y, 757, y, W, 4, open, 19)
    arrow(1030, y, 1228, y, W, 4, open, 19)
    glyph('g', 1126, y - 82, 83, t, 2003.35, 1.42)
    const preview = E(t, 2071.48, 2073.67)
    for (let i = 0; i < 3; i++) {
      const yy = 363 + i * 128,
        col = [G, P, L][i],
        k = ['phi', 'mu', 'lambda'][i]
      glyph(k, 1314, yy, 86, t, 2003.93 + i * 1.05, 1.39)
      label(names[[0, 2, 3][i]], 1415, yy, 53, col, expand, { align: 'left' })
      under({ x: 1314, y: yy, w: 67, h: 66 }, t, 2035.11 + i * 0.56, 2044.73)
    }
    scribble(model, t, 2016.2, 2021.86, 0.97)
    glyph('pTh', 310, 716, 100, t, 2020.82, 1.1, 1 - E(t, 2024.55, 2027.02))
    scribble({ x: 601, y: 419, w: 163, h: 178 }, t, 2025.52, 2032.84)
    track(
      [
        [516, 528],
        [583, 566],
        [723, 557],
        [873, 531]
      ],
      t,
      2026.61,
      2032.93,
      0.87,
      V,
      5
    )
    scribble(nat, t, 2028.48, 2032.76)
    track(
      [
        [1044, 547],
        [1088, 427],
        [1192, 395],
        [1268, 393]
      ],
      t,
      2034.47,
      2044.88,
      0.92,
      V
    )
    scribble({ x: 1511, y: 226, w: 229, h: 65 }, t, 2038.08, 2044.85)
    const all = { x: 1482, y: 434, w: 461, h: 551 }
    outline(all, t, 2041.5, 2044.91, 1)
    Eq('pair', t, 913, 729, 92, spread, 2046.29, 0.51, 1.21)
    shape(0, 489, 780, 262, 157, spread)
    scribble({ ...all, w: 506, h: 604 }, t, 2052.91, 2058.41, 0.94)
    under({ x: 1126, y: 395, w: 63, h: 56 }, t, 2054.38, 2058.21)
    scribble(model, t, 2061.19, 2067.51, 0.57)
    scribble({ ...model, w: 215, h: 243 }, t, 2061.82, 2067.54, 0.58)
    scribble({ ...model, x: x - 9, w: 245, h: 267 }, t, 2062.35, 2067.54, 0.57)
    track(
      [
        [589, 618],
        [848, 646],
        [1117, 716],
        [1450, 756]
      ],
      t,
      2064.34,
      2067.51,
      1.11,
      V,
      6
    )
    scope(preview, () => {
      for (let j = 0; j < 3; j++)
        shape([0, 2, 3][j], 383 + j * 539, 808, 232, 126, E(t, 2071.71 + j * 0.43, 2073.03 + j * 0.43))
    })
  })
}
function bookArt(t) {
  const q = E(t, 2107.09, 2109.96),
    f = E(t, 2109.48, 2111.75)
  // Parallel projection of the block, its outer leaves and binding.
  const a = 0.34 + 0.25 * f,
    b = 0.15 + 0.08 * f,
    d = 137 * q
  at(
    1462,
    422,
    0.93,
    () => {
      function page(z, fill) {
        const dx = -z * cos(a),
          dy = z * sin(a)
        poly(
          fill,
          dx - 231,
          dy - 315,
          dx + 231,
          dy - 315 + b * 462,
          dx + 231,
          dy + 298 + b * 462,
          dx - 231,
          dy + 298
        )
      }
      for (let i = 0; i < 4; i++) page(i * 4, '#206F47')
      for (let i = 3; i <= 41; i++) page((d * i) / 41, ['#F4D1A0', '#FFF8D1', '#FFF0CD', '#D8B58B'][i % 4])
      for (let i = 0; i < 4; i++) page(d + 4 * i, '#129562')
      const dx = -(d + 12) * cos(a),
        dy = (d + 12) * sin(a)
      c.translate(dx, dy)
      c.transform(1, b, 0, 1, 0, 0)
      box(-231, -315, 42, 613, '#0A6644')
      box(-189, -315, 11, 613, '#1CC686')
      for (let i of [-213, 218]) line(-142, i, 189, i, '#FFDD84', 4)
      label('Generalized', 19, -112, 57, W)
      label('Linear Models', 19, -39, 56, W)
      const X = f => -119 + 269 * f
      trace(f => [X(f), 166 - 143 / (1 + exp(10 * (0.5 - f)))], 54, 1, '#FFDE84', 7)
    },
    -0.02 - 0.054 * q
  )
}
function again(t) {
  const enter = E(t, 2078.09, 2081.68),
    f = E(t, 2084, 2087.2)
  const book = E(t, 2106.6, 2109.4)
  scope(1 - enter, () => terms(t))
  scope(enter, () => {
    const y = 286 - 103 * f + 61 * book
    scope(1 - E(t, 2106.12, 2107.54), () => {
      for (let i = 0; i < 6; i++) {
        const q = E(t, 2080.52 + i * 0.44, 2082.17 + i * 0.44)
        shape(i, 300 + i * 263, y, 192, 138 - 35 * f, q)
        if (i !== 4) {
          const a = [2096.5, 2098.2, 2095.18, 2100.49, 0, 2099.57][i]
          under({ x: 300 + 263 * i, y, w: 188, h: 17 }, t, a, a + 2.74, tint[i])
        }
      }
    })
    const keep = 1 - E(t, 2119.78, 2121.1)
    const l = Eq('linear', t, 960 - 374 * book, 514 - 162 * f, 141 - 32 * f, keep, 2083, 0.6, 1.37)
    scribble(span(...Object.values(l)), t, 2085.64, 2092.74, 0.89)
    const pairs = keep * E(t, 2088.49, 2090.59)
    Eq('inf', t, 960 - 374 * book, 557, 75, pairs, 2088.91, 0.12, 0.79)
    Eq('learn', t, 960 - 374 * book, 747, 69, pairs, 2090.34, 0.15, 0.83)
    scope(E(t, 2107.36, 2109.51), () => bookArt(t))
  })
}
function noise(t) {
  const q = E(t, 2119.78, 2122.91),
    adj = E(t, 2130.26, 2134.66)
  const types = E(t, 2140.59, 2143.51) - E(t, 2146.64, 2149.17)
  // Clear the old equations before the expectation starts. Composite the
  // book as a unit so its stacked leaves never show through the cover.
  if (q < 1) {
    again(t)
    box(0, 0, 1920, 890, K, q)
  }
  scope(q, () => {
    const y = 327 - 88 * adj
    const formula = Eq('noise', t, 960, y, 140 - 13 * adj, 1, 2121.06, 0.53, 1.29)
    label('i.i.d.', 666, 591, 69, C, win(t, 2124.11, 2133.43, 1.52))
    label('Variance', 1254, 591, 69, P, win(t, 2125.64, 2133.43, 1.52))
    under(formula.e, t, 2134.81, 2138.6, P)
    under(formula.zero, t, 2137.32, 2144.88, Y)
    if (types > 0)
      scope(types, () => {
        for (let j = 0; j < 6; j++) shape(j, 305 + j * 260, 664, 188, 153, types)
      })
    const p = E(t, 2133.94, 2137.68) * (1 - types)
    scope(p, () => {
      const width = 0.156 - 0.035 * E(t, 2150.41, 2155.04),
        x = 960,
        base = 739
      line(344, base, 1576, base, light, 3)
      const X = f => x + 1196 * (f - 0.5)
      const H = f => base - (279 * exp(-0.5 * ((f - 0.5) / width) ** 2) * 0.156) / width
      const v = E(t, 2134.37, 2137.83)
      trace(f => [X(f), H(f)], 138, v, P, 7)
      dashed(x, base, x, H(0.5) - 4, Y, v, 3.5)
      glyph('zero', x, 800, 63, t, 2137.04, 0.86)
      glyph('eps', 1650, 737, 67, t, 2135, 0.92)
      const show = E(t, 2150.71, 2153.94)
      for (const dx of [-0.208, -0.148, -0.058, 0.058, 0.148, 0.208]) {
        const u = 0.5 + show * dx
        line(X(u), base, X(u), H(u), C, 3, show)
        disk(X(u), H(u), 8, C, show)
      }
    })
  })
}
function iid(t) {
  const begin = E(t, 2158.32, 2161.06),
    move = E(t, 2177.33, 2181.51),
    raise = E(t, 2198.19, 2200.84)
  scope(1 - begin, () => noise(t))
  scope(begin, () => {
    const l = Eq('learn', t, 960 - 435 * move, 397 + 39 * move, 105 - 15 * move, 1, 2161.53, 0.29, 1.16)
    const p = Eq('update', t, 960, 737, 76, 1, 2163.76, 0.23, 1.01)
    const tag = E(t, 2168.18, 2171.29),
      shrink = E(t, 2176.92, 2179.63)
    label('i.i.d.', 960 - 468 * move, 127, 72, Y, 1 - tag + E(t, 2178.71, 2180.84))
    glyph('Y', 565, 153, 72, t, 2170.01, 1.61, 1 - shrink)
    glyph('X', 1355, 153, 72, t, 2172.35, 1.6, 1 - shrink)
    under(l.y, t, 2169.94, 2172.79, G)
    under(l.x, t, 2172.68, 2176.9, C)
    outline(span(...Object.values(l)), t, 2165.72, 2172.1, 0.73)
    under(span(l.log, l.p), t, 2167.81, 2172.01)
    const body = span(l.p, l.close)
    outline(body, t, 2182.77, 2184.66, 0.61, V, 7, 14)
    // Faint connecting stroke, then product, lower index, upper limit, probability.
    const link = [
      [body.x, body.y - 81],
      [818, 274],
      [929, 195],
      [1056, 202]
    ]
    curve(link, light, 3, 1, E(t, 2188.41, 2189.01))
    glyph('pi', 1151, 210, 92, t, 2189.09, 0.73)
    glyph('lowJ', 1129, 311, 48, t, 2189.85, 0.61)
    glyph('low1', 1193, 311, 48, t, 2190.62, 0.39)
    glyph('n', 1151, 107, 48, t, 2191.07, 0.51)
    const marks = [
      [2191.72, 1.07],
      [2192.81, 0.91],
      [2193.74, 0.96],
      [2194.84, 0.39],
      [2195.3, 0.77],
      [2196.3, 0.58],
      [2196.92, 1.01]
    ]
    let i = 0
    const joint = Eq('joint', t, 1499, 212, 81, 1, 0, 0.23, 1, (k, o) => {
      const [a, d] = marks[i++]
      glyph('joint:' + k, o.x, o.y, 81, t, a, d)
      return false
    })
    const detail = Eq('lgSum', t, 1387, 476, 75, raise, 2198.51, 0.56, 1.09)
    track(link, t, 2201.08, 2208.33, 0.59, V, 5)
    track(
      [
        [detail.term.x, 551],
        [1425, 623],
        [1324, 579],
        [1201, 663]
      ],
      t,
      2202.12,
      2208.36,
      0.48,
      V,
      5
    )
    outline(span(l.log, l.close), t, 2204.32, 2208.34, 0.69, V, 8, 16)
    track(
      [
        [body.x, body.y - 81],
        [871, 310],
        [933, 247],
        [1086, 242]
      ],
      t,
      2213.12,
      2221.48,
      0.62,
      V,
      5
    )
    under(l.x, t, 2217.4, 2221.5)
    under(joint.xj, t, 2219.39, 2224.66, C)
    under(detail.term, t, 2225.9, 2229.28, P)
  })
}
function draw(t) {
  if (t < 1585.4) onset(t)
  else if (t < 1607.79) estimate(t)
  else if (t < 1627) gallery(t)
  else if (t < 1662.12) qna(t)
  else if (t < 1686.63) loss(t)
  else if (t < 1762.53) setup(t)
  else if (t < 1818.7) linear(t)
  else if (t < 1849.01) sigmoid(t)
  else if (t < 1902.86) expansion(t)
  else if (t < 1997.54) recap(t)
  else if (t < 2078.09) terms(t)
  else if (t < 2119.78) again(t)
  else if (t < 2158.32) noise(t)
  else iid(t)
}
module.exports = { init, draw }
