'use strict'
// L03 Spring 2026, time in seconds of the original recording.
// The four formulas below are from the projections at 331 and 646.
const {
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
const token = k => 'b3' + k
const ei = '\\varepsilon^{(i)}',
  ej = '\\varepsilon^{(j)}',
  y = 'y^{(i)}',
  x = 'x^{(i)}',
  th = '\\theta^T'
const expectation = '\\mathbb{E}'
const specs = {
  model: [
    ['obs', y, G],
    ['eq', '=', W],
    ['theta', th, Y],
    ['input', x, C],
    ['plus', '+', W],
    ['err', ei, P]
  ],
  mean: [
    ['left', expectation + '[', W],
    ['e', ei, P],
    ['right', ']', W],
    ['eq', '=', W],
    ['zero', '0', Y]
  ],
  prod: [
    ['lhs', expectation + '[', W],
    ['ei', ei, P],
    ['ej', ej, L],
    ['end', ']', W],
    ['eq', '=', W],
    ['right', expectation + '[', W],
    ['ri', ei, P],
    ['br', ']', W],
    ['other', expectation + '[', W],
    ['rj', ej, L],
    ['last', ']', W],
    ['not', '\\quad i\\ne j', C]
  ],
  second: [
    ['left', expectation + '\\Big[', W],
    ['e', '\\big(' + ei + '\\big)^2', P],
    ['right', '\\Big]', W],
    ['eq', '=', W],
    ['variance', '\\sigma^2', Y]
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
    ['obs', y, G],
    ['input', x, C],
    ['err', ei, P],
    ['det', th + x, C],
    ['noise', '\\varepsilon', P],
    ['zero', '0', Y],
    ['A', 'A', C],
    ['B', 'B', G],
    ['theta', '\\theta', Y],
    ['ei', ei, P],
    ['ej', ej, L],
    ['var', '\\sigma^2', Y],
    ['sig', '\\sigma', Y],
    ['x', 'x', C],
    ['y', 'y', G]
  ])
    await prep(token(k), s, col)
  for (let k = 2; k <= 6; k++)
    await prep(token('order' + k), expectation + '\\big[(' + ei + ')^' + k + '\\big]', k === 2 ? Y : W)
}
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
  356.16: [10, 24, -5, 0, 3.46, -5],
  506.31: [22, 28, 0, 0, 3.3],
  607.87: [17, 24, 0, 0, 3.98],
  611.5: [14, 22, 2, 0, 4.1],
  622.83: [27, 24],
  629.02: [27, 24],
  788.24: [27, 24],
  792.93: [27, 24],
  793.96: [13, 20]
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
// Signed distances for an unnumbered schematic only. The lecturer has
// not specified a realization or measured values for the hidden errors.
const offsets = [46, -54, 75, -21, -62, 40, 66, -72, 32, 35, -28, -100, 67, -57, 50, -42, 27, 12]
function process(t) {
  // The axis, prediction line and observed point are shared with the
  // equipment example; the diagram makes room for the needle on the left.
  const begin = win(t, 327.63, 421.14, 1.3)
  if (!begin) return
  scope(begin, () => {
    const dial = win(t, 381.52, 400.38, 2.38)
    const left = 343 + 537 * dial,
      w = 1195 - 398 * dial
    const X = u => left + w * u,
      base = 777
    const Y0 = u => 701 - 311 * u
    const ink = E(t, 328, 329.61)
    if (ink) {
      arrow(left, base, X(1.035 * ink), base, light, 3.5, ink, 15)
      arrow(left, base, left, base - 464 * ink, light, 3.5, ink, 15)
      glyph('x', X(1.07), base, 50, t, 328.82)
      glyph('y', left - 48, 321, 51, t, 329.25)
    }
    const predict = E(t, 332.76, 337.34)
    if (predict) line(left, Y0(0), X(predict), Y0(predict), C, 5)
    const error = E(t, 364.1, 367.8),
      isolate = win(t, 350.7, 378.24, 1.01)
    const rough = win(t, 400.13, 414.96, 2.11)
    const drift = dial * (7 * sin(15 * t) + 5 * cos(21 * t) + 4 * sin(40 * t))
    for (let i = 0; i < offsets.length; i++) {
      const u = 0.049 + 0.052 * i,
        v = Y0(u),
        distinct = i === 11,
        lift = distinct ? 1 - isolate * (1 - error) : 1
      const y = v + offsets[i] * lift + (distinct ? drift : 0)
      const r = E(t, 329.49 + 0.091 * i, 330.44 + 0.091 * i)
      if (!r) continue
      if (distinct) {
        dashed(left, y, X(u), y, G, isolate * error)
        dashed(X(u), base, X(u), v, C, isolate)
        glyph('input', X(u), 835, 55, t, 351.37, 1.32, isolate)
        glyph('obs', left - 88, y, 57, t, 360.04, 1.22, isolate)
      }
      const guide = distinct ? max(error, rough) : max(rough, E(t, 368.44 + i * 0.11, 369.38 + i * 0.11))
      if (guide) {
        line(X(u), v, X(u), mix(v, y, guide), P, distinct ? 5.4 : 3.3, distinct ? 1 : 0.88)
        disk(X(u), v, distinct ? 8 : 5, C, guide)
      }
      if (distinct) glyph('err', X(u) + 58, (y + v) / 2, 51, t, 366.78, 1.31, win(t, 366.8, 381.77))
      disk(X(u), y, (distinct ? 12 + 3 * isolate : 9) * r, G)
      if (distinct && isolate) ring(X(u), y, 24, G, 3.4, isolate)
    }
    if (dial) gauge(t, dial, drift)
    // Let unmodelled detail drop out while the original line stays visible.
    if (rough) {
      const p = E(t, 400.62, 405.77),
        thin = 1 - E(t, 407.91, 413.28)
      trace(
        v => {
          const u = 0.049 + 0.052 * v * 17,
            k = min(16, Math.floor(v * 17)),
            r = v * 17 - k
          return [X(u), Y0(u) + thin * (mix(offsets[k], offsets[k + 1], r) + 19 * sin(2 * PI * v * 34))]
        },
        360,
        p,
        Y,
        3.2,
        rough
      )
    }
  })
}
function gauge(t, a, jitter) {
  scope(a, () => {
    const x = 419,
      y = 653,
      r = 236
    const f = (q, l) => [x + l * sin(q), y - l * cos(q)]
    c.beginPath()
    c.arc(x, y, r, -PI / 2 - 1.24, -PI / 2 + 1.24)
    stroke(W, 5.5)
    for (let i = -24; i <= 24; i++) {
      const q = i * 0.05,
        big = !(i % 6)
      line(...f(q, r - 9), ...f(q, r - (big ? 48 : 25)), i === 0 ? Y : W, big ? 4.4 : 2.1)
    }
    const theta = 0.11 + E(t, 384.08, 385.9) * jitter * 0.014 - 0.24 * E(t, 388.5, 390.76)
    line(...f(theta, -37), ...f(theta, 199), P, 7)
    disk(x, y, 17, K)
    ring(x, y, 16, P, 5)
    line(151, y + 61, 687, y + 61, C, 5)
    label('Measurement error', 419, 794, 46, C, E(t, 386.32, 388.11))
  })
}
function quote(t) {
  const first = win(t, 424.92, 433.18, 0.84)
  if (first) {
    label('All models are wrong.', 960, 455, 81, W, E(t, 425.87, 427.36) * first)
    label('Some models are useful.', 960, 616, 81, Y, E(t, 428.15, 429.68) * first)
  }
  // The lecturer laughs at his own tiny Beamer box. The line scales
  // down as he says "at the bottom", then returns to the actual model.
  const again = win(t, 452.97, 479.81, 1.18)
  if (!again) return
  const compact = win(t, 468.48, 476.78, 1.78),
    cup = win(t, 458.94, 467.53, 1.18)
  const x = 960 + cup * 202
  label('All models are wrong', x, 481 + 219 * compact, 75 - 27 * compact, W, again)
  label('but some models are useful.', x, 612 + 163 * compact, 75 - 27 * compact, Y, again)
  if (compact) {
    c.beginPath()
    c.roundRect(609, 643, 702, 183, 16)
    stroke(C, 3, E(compact, 0.86, 1))
  }
  if (cup)
    scope(cup, () => {
      // The walk past the coffee shop in Y2E2.
      c.beginPath()
      c.arc(514, 559, 46, -PI / 2, PI / 2)
      stroke(W, 12)
      c.beginPath()
      c.moveTo(307, 503)
      c.bezierCurveTo(307, 702, 514, 702, 514, 503)
      c.closePath()
      c.fillStyle = C
      c.fill()
      c.beginPath()
      c.ellipse(410, 503, 103, 25, 0, 0, 2 * PI)
      c.fillStyle = W
      c.fill()
      c.beginPath()
      c.ellipse(410, 507, 91, 18, 0, 0, 2 * PI)
      c.fillStyle = '#B96032'
      c.fill()
      curve(
        [
          [271, 650],
          [322, 693],
          [496, 693],
          [551, 650]
        ],
        W,
        8
      )
      for (let j = 0; j < 3; j++) {
        let X = 363 + 49 * j,
          h = 13 * cos(t * 3 + j)
        curve(
          [
            [X, 441],
            [X + 31 + h, 415],
            [X - 42 + h, 385],
            [X + 8, 344 + (j % 2) * 29]
          ],
          W,
          4.1,
          0.87
        )
      }
    })
}
function sources(t) {
  const a = win(t, 432.61, 446.85, 1.3)
  if (!a) return
  scope(a, () => {
    for (let j = 0; j < 2; j++) {
      const x = 552 + 816 * j
      const v = { x, y: 632, w: j ? 479 : 457, h: 60 }
      label(j ? 'Measurement errors' : 'Unmodeled effects', x, v.y, 56, j ? C : G)
      under(v, t, 433.51 + 1.85 * j, 439.43, V, 0.48)
      const u = E(t, 438.94, 442.13)
      if (u)
        track(
          [
            [x, 563],
            [x, 473],
            [960, 493],
            [960, 389]
          ],
          t,
          438.93,
          446.9,
          2.02,
          P,
          4
        )
    }
    label('Noise', 960, 316, 61, P, E(t, 439.13, 441.44))
  })
}
function showModel(t) {
  const up = E(t, 324.74, 329.72),
    center = win(t, 445.89, 453.74, 1.92) + win(t, 478.94, 499.45, 2.39)
  const y = 432 - 276 * up + 285 * center + 241 * win(t, 418.6, 427.63, 2.42)
  let z = 133 - 37 * up + 27 * center + 14 * win(t, 418.6, 427.63, 2.42)
  const m = Eq('model', t, 960, y, z, 1, 315.17, 0.43, 1.66)
  under(m.input, t, 352.17, 364.13)
  scribble(m.theta, t, 356.16, 364.11, 0.75, V, 12, 21)
  under(m.obs, t, 360.24, 364.14)
  scribble(m.err, t, 366.26, 370.41, 0.64, V, 15, 19)
  if (t > 476) {
    let p = win(t, 484.62, 493.23, 0.6)
    if (p) {
      let e = m.err
      c.beginPath()
      c.roundRect(e.x - e.w / 2 - 20, e.y - e.h / 2 - 19, e.w + 40, e.h + 38, 13)
      stroke(P, 4.6, p)
    }
    scribble(m.err, t, 493.88, 498.27, 0.74, P, 16, 15)
  }
  if (t < 422) process(t)
  if (t > 421) {
    quote(t)
    sources(t)
  }
}
function errors(t) {
  const dual = E(t, 553.21, 557.62)
  const x = 960 + 98 * dual,
    range = 660 - 112 * dual
  const sources = win(t, 578.05, 596.95, 2)
  const widen = win(t, 579.53, 595.6, 2.04)
  const pool = win(t, 588.75, 594.3, 1.87)
  const separate = win(t, 524, 536.88, 1.82)
  const top = win(t, 512.45, 600.79, 1.85)
  scope(top, () => {
    for (let j = 0; j < 2; j++) {
      if (j && !dual) continue
      const a = j ? E(dual, 0.73, 1) : 1
      const base = 636 + dual * (j ? 107 : -114) + (j ? -1 : 1) * pool * 92
      let center = x + 169 * separate
      const spread = 1 - 0.46 * dual + (j ? 0.47 : -0.24) * widen
      const color = j ? L : P,
        source = j ? G : C
      scope(a, () => {
        const rowfade = 1 - pool * j
        line(x - range, base, x + range, base, light, 3, rowfade)
        line(x, base - 55, x, base + 44, Y, 4, rowfade)
        glyph('zero', x, base + 83, 49, t, 512.71, 0.87, rowfade * (1 - 0.87 * pool))
        if (separate) {
          line(center, base - 35, center, base + 35, P, 4, separate)
          if (center - x > 45) arrow(x, base - 81, center, base - 81, Y, 4, separate, 15)
          label('Offset', (x + center) / 2, base - 136, 45, Y, separate)
        }
        if (dual) {
          const xc = 347,
            y = 636 + dual * (j ? 107 : -114) + (j ? -1 : 1) * pool * 31
          glyph(j ? 'ej' : 'ei', xc, y, 74, t, 556.29 + 0.42 * j, 1.22, dual * (1 - E(sources, 0, 0.52)))
          glyph(j ? 'B' : 'A', xc, y, 60, t, 578.03 + j * 1.34, 1.19, E(sources, 0.5, 1))
        }
        // The two strips have identical geometry until the lecturer warns
        // that distinct sources can have different variance.
        const dist = [
          -1, -0.76, -0.62, -0.49, -0.39, -0.29, -0.19, -0.1, 0.1, 0.19, 0.29, 0.39, 0.49, 0.62, 0.76, 1
        ]
        const sequence = [3, 13, 11, 7, 0, 10, 9, 2, 14, 6, 12, 5, 1, 8, 4, 15]
        for (let i = 0; i < 16; i++) {
          const k = sequence[(i + (j ? 9 : 0)) % 16]
          const grow = E(t, 512.1 + 0.337 * i, 512.94 + 0.337 * i)
          if (!grow) continue
          const u = center + dist[k] * spread * 482,
            v = base - 14 * (1 - pool)
          const r = (12 - dual * 2.9) * grow
          if (sources < 1) disk(u, v, r, color, 1 - sources)
          if (sources > 0) disk(u, v, r, source, sources)
        }
      })
    }
  })
}
function meanAndIid(t) {
  const up = E(t, 551.65, 556.88),
    down = E(t, 599.4, 603.73)
  const open = up - down
  Eq('model', t, 960, 156 - 52 * up, 96 - 18 * up)
  const mean = Eq('mean', t, 960 - 427 * open, 333 - 47 * up, 88 - 12 * up, 1, 503.13, 0.38, 1.31)
  scribble(span(mean.left, mean.zero), t, 506.31, 511.01, 0.79, V, 19, 27)
  under(span(mean.left, mean.zero), t, 505.7, 511.01, V, 0.74)
  label('Unbiased', 960, 467, 53, G, win(t, 518.88, 523.95, 1.22) + win(t, 543.16, 549.69, 1.49))
  if (t > 555) {
    label(
      'Independent and identically distributed',
      1265,
      280,
      46,
      W,
      open * E(t, 559.14, 562.68) * (1 - E(t, 599.4, 601.29))
    )
    label('IID', 1265, 365, 49, C, open * E(t, 558.52, 559.91) * (1 - E(t, 599.4, 601.29)))
  }
  errors(t)
}
// The same epsilon glyphs for i,j leave the left expectation together
// and become arguments of separate expectations. Delimiters stay behind.
function product(t, x, y, z, a = 1) {
  const start = 604.89
  const parts = Eq('prod', t, x, y, z, a, start, 0.18, 1.04, (part, pos) => {
    if (['lhs', 'ei', 'ej', 'end'].includes(part)) return
    if (part === 'ri' || part === 'rj') return false
    const s =
      part === 'not' ? 609.11 : part === 'eq' ? 608.57 : part === 'right' || part === 'br' ? 610.78 : 611.04
    write(pos.key, pos.x, pos.y, z, t, s, s + 1.03, a)
    return false
  })
  for (let j = 0; j < 2; j++) {
    const from = j ? parts.ej : parts.ei,
      to = j ? parts.rj : parts.ri
    const r = E(t, 610.39 + j * 0.17, 611.92 + j * 0.16)
    if (r) {
      tex(
        to.key,
        mix(from.x, to.x, E(r, 0.12, 0.72)),
        mix(from.y, to.y, r) + (j ? 1 : -1) * sin(PI * r) * 97,
        z,
        a * E(r, 0.33, 0.76)
      )
    }
  }
  scribble(span(parts.lhs, parts.end), t, 607.87, 616, 0.73, V, 11, 14)
  under(parts.not, t, 609.9, 616, V, 0.51)
  scribble(span(parts.right, parts.last), t, 611.5, 616, 0.59, V, 12, 16)
  return parts
}
function orders(t, a) {
  if (a < 0.001) return
  for (let j = 2; j <= 6; j++) {
    const x = 960 + (j - 4) * 352
    glyph(
      'order' + j,
      x,
      793,
      51,
      t,
      638.96 + 0.58 * (j - 2),
      1.18,
      a * (1 - E(t, 645.3 + 0.29 * (6 - j), 646.6 + 0.29 * (6 - j)))
    )
  }
}
function markSummary(t, m, b, p, s) {
  under(span(b.left, b.zero), t, 652.29, 654.65, Y)
  under(span(p.right, p.last), t, 654.01, 656.24, C)
  under(s.variance, t, 655.51, 659.59, Y)
  // Second round of marks and arrow on the projection, as the lecturer
  // distinguishes the random term from the deterministic part.
  scribble(span(m.theta, m.input), t, 777.92, 782.6, 0.61)
  scribble(span(m.plus, m.err), t, 784.08, 788.88, 0.51)
  const second = span(s.left, s.variance)
  scribble(second, t, 788.24, 792.75, 0.63)
  scribble(second, t, 792.93, 798.35, 0.49)
  scribble(span(m.theta, m.input), t, 793.96, 798.36, 0.53)
  const route = [
    [s.variance.x + s.variance.w / 2 + 30, s.variance.y],
    [1770, s.variance.y - 10],
    [1744, m.err.y + 65],
    [m.err.x + m.err.w / 2 + 28, m.err.y + 17]
  ]
  track(route, t, 798.44, 806.95, 1.02, V, 5)
  scribble(m.obs, t, 801.95, 807.39, 0.66)
  under(b.zero, t, 812.45, 820.14, Y, 0.79)
  under(s.variance, t, 814.91, 820.13, Y, 0.79)
}
// The bell curve is drawn only after Gaussians are named. Width and
// height change reciprocally, preserving area on the unbounded support.
function family(t, u) {
  if (!u) return
  const x = 1437,
    baseline = 558,
    r = 349,
    soft = E(t, 677.15, 682.39)
  const show = win(t, 659.09, 756.63, 1.82)
  const small = win(t, 661.33, 667.16, 2.26),
    swell = win(t, 691.18, 704.93, 3.13)
  const tighten = win(t, 703.08, 710.28, 2.96)
  const gap = win(t, 725.11, 737.31, 3.18)
  const width = 96 - 41 * small + 34 * swell - 19 * tighten - 29 * gap
  const f = v => [x + v, baseline - (25200 / width) * exp(-0.5 * (v / width) ** 2)]
  scope(show, () => {
    arrow(x - r, baseline, x + r + 9, baseline, W, 3.6, 1, 16)
    line(x, baseline - 25, x, baseline + 19, Y, 4.2)
    glyph('zero', x, baseline + 61, 53, t, 659.17, 0.91)
    glyph('noise', x + r + 48, baseline, 56, t, 659.24, 0.79)
    const dot = 1 - soft
    if (dot)
      for (let i = -7; i <= 7; i++) {
        const p = i * width * 0.428
        const n = Math.floor(8 * exp(-0.5 * (0.428 * i) ** 2))
        for (let j = 0; j <= n; j++) {
          const a = E(t, 659.14 + 0.11 * abs(i) + 0.061 * j, 659.82 + 0.11 * abs(i) + 0.061 * j)
          disk(x + p, baseline - 18 - j * 25, 10, P, dot * a)
        }
      }
    if (soft) {
      scope(soft, () => {
        c.beginPath()
        c.moveTo(x - r, baseline)
        for (let j = 0; j <= 180; j++) c.lineTo(...f(mix(-r, r, j / 180)))
        c.lineTo(x + r, baseline)
        c.closePath()
        const fill = c.createLinearGradient(x - r, 0, x + r, 0)
        fill.addColorStop(0, '#0874C8')
        fill.addColorStop(0.5, '#1C8CAE')
        fill.addColorStop(1, '#059E85')
        c.fillStyle = fill
        c.fill()
        trace(v => f(mix(-r, r, v)), 180, 1, C, 5.1)
        dashed(x, baseline - 5, x, f(0)[1] + 4, Y, 1)
      })
    }
    // Same scale and same family; compare the fit at different widths,
    // without claiming an empirical histogram or an observed loss.
    if (gap) {
      trace(
        v => {
          let p = mix(-r, r, v)
          return [x + p, baseline - (25200 / 136) * exp(-0.5 * (p / 136) ** 2)]
        },
        160,
        1,
        P,
        4.6,
        gap
      )
    }
    const g = E(t, 668.07, 670.19)
    const q = E(t, 688.42, 690.15)
    brace(x + (width * q) / 2, 671, (4.7 - 3.7 * q) * width, 32, Y)
    label('Spread', x, 774, 45, Y, 1 - q)
    glyph('sig', x + width * 0.5, 762, 59, t, 689.64, 1.07, q)
    label('Gaussian', x + 199, 212, 46, C, g)
    if (g)
      track(
        [
          [x + 212, 265],
          [x + 212, 300],
          [x + 139, 290],
          [x + width * 0.66, f(0.66 * width)[1] - 22]
        ],
        t,
        670.18,
        756.01,
        1.54,
        C,
        3.6
      )
  })
}
function summary(t) {
  const spread = win(t, 656.11, 760.51, 4.49)
  const order = win(t, 636.21, 649.21, 2.17)
  const x = 960 - 406 * spread
  const scale = 1 - 0.34 * spread
  const focus = win(t, 767.59, 788.82, 3.14)
  const m = Eq('model', t, x, 104 + 16 * spread + 16 * focus, 78 - 4 * spread + 26 * focus)
  under(m.obs, t, 772.81, 777.16, G)
  const b = Eq('mean', t, x, 286 - 24 * order, 76 - 8 * spread)
  const p = product(t, x, 467 - 36 * order, 68 * scale)
  const scroll = win(t, 619.12, 626.53, 1.88)
  const s = Eq('second', t, x, 703 - 97 * order + 55 * scroll, 78 - 6 * spread, 1, 619.64, 0.4, 1.35)
  const second = span(s.left, s.variance)
  scribble(second, t, 622.83, 624.77, 0.68)
  scribble(second, t, 629.02, 633.81, 0.72)
  orders(t, order)
  markSummary(t, m, b, p, s)
  if (spread) {
    family(t, spread)
    under(b.zero, t, 689.56, 693.92, Y)
    under(s.variance, t, 692.1, 695.17, Y)
  }
}
function draw(t) {
  if (t < 499.45) showModel(t)
  else if (t < 603.73) meanAndIid(t)
  else summary(t)
}
module.exports = { init, draw }
