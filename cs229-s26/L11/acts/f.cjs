'use strict'
const {
  c,
  T,
  W,
  Y,
  B,
  C,
  G,
  L,
  O,
  M,
  R,
  K,
  P,
  mix,
  E,
  win,
  pulse,
  scope,
  line,
  arrow,
  brace,
  disk,
  stroke,
  label,
  init: load,
  put,
  row,
  item,
  render,
  eq,
  move,
  bounds,
  under,
  mark,
  per,
  note,
  frame,
  axes,
  cross,
  loop,
  plot,
  curve,
  tip,
  at,
  view,
  bezier,
  frac,
  transit,
  seeded,
  gauss
} = require('./process.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
const { tile, chain, signals, pos, names } = require('./samples.cjs')
const { model, feat } = require('./e.cjs')
const { closed } = require('./unroll.cjs')
const rev = 'pstep eq nrm left mu comma sg I right',
  fwd = 'qstep eq nrm left sa xp comma bet I right'
const F = {
  ...feat,
  thou: ['1{,}000', Y],
  near: ['\\approx', W],
  fnoise: ['\\epsilon', L],
  fcond: ['q(x_T\\mid x_0)', C],
  fy: ['\\approx', W],
  fmu: ['\\mu_\\theta', Y],
  fhalf: ['\\sigma_t', L],
  fsmall: ['\\Delta t', W],
  fmat: [
    '\\begin{pmatrix}\\sigma_t^2&0&\\cdots&0\\\\0&\\sigma_t^2&\\cdots&0\\\\\\vdots&\\vdots&\\ddots&\\vdots\\\\0&0&\\cdots&\\sigma_t^2\\end{pmatrix}',
    L
  ],
  fcin: ['\\beta_t I', P],
  fcout: ['\\sigma_t^2 I', L]
}
async function init() {
  await load(F)
}
function leap(t) {
  const { u, hl, add, txt, draw, span } = view(t)
  const r = u(655, 656.25),
    a = u(661, 662.36),
    b = u(664, 665.92),
    h = u(667, 669.33)
  if (!r) {
    model(2007.55)
    return
  }
  scope(1 - E(r, 0, 0.48), () => {
    for (const [x, y, w, h] of [
      [0, 440, 1920, 449],
      [647, 0, 630, 440]
    ]) {
      c.save()
      c.beginPath()
      c.rect(x, y, w, h)
      c.clip()
      model(2007.55)
      c.restore()
    }
  })
  const y = 218 + 136 * r + 18 * h
  const s = 250 + 45 * r - 99 * h
  const p = E(r, 0.02, 1)
  for (let i = 0; i < 2; i++) {
    const start = i ? 1433 : 478,
      end = i ? 1555 : 365
    const x = mix(mix(start, end, r), pos[i ? 5 : 0], h)
    if (r > 0) {
      tile(x, y, s, i ? 0.45 * (1 - r) : 0.91 + 0.09 * r, 0, 1, i + 2)
      tile(x, y, s, i ? 0 : 1, 0, E(r, 0.53, 1), i ? 5 : 0)
      put(i ? 'xt' : 'xp', x, y + 178, 64, t, -2, -1, 1 - E(r, 0, 0.31))
      put(i ? 'xT' : 'x0', x, y + 55 + s / 2, 76 - 9 * h, t, -2, -1, E(p, 0.39, 1))
    }
  }
  const z = u(657.31, 659.14)
  bezier(548, 368, 1372, 368, p, C, 103, (1 - h) * E(p, 0.59, 1))
  bezier(1372, 423, 548, 423, z, Y, 98, 1 - h)
  const k = add('fcond near normal', 960, 134, 74, 656.32, 656.98, 1 - a)
  span(657.56, 661.25, () => chain(t, { s: 0.54, y: 722, forward: [1, 1, 1, 1, 1] }))
  if (a > 0)
    scope(E(a, 0.34, 1) * (1 - h), () => {
      const c = row(closed, 960, 684, 76),
        d = row('xT eq zero x0 plus fnoise', 960, 684, 77)
      if (b <= 0) render(c, t, 2031.84, 2034.23)
      else {
        const g = E(b, 0.24, 0.83)
        for (let i of [0, 2, 5, 6]) item(c[i], 1, -1, 0, 1 - E(b, 0, 0.24))
        for (let i of [1, 3, 4]) move(c[i], d[i], g)
        for (let i of [0, 2, 5]) item(d[i], b, 0.76, 1)
      }
      hl(c[3], 663, 664.43, G)
      hl(d[2], 665.05, 666.16, Y)
      draw('question', 960, 560, 77, 667, 667.44)
    })
  if (h > 0) {
    const amount = E(h, 0.15, 1)
    const forward = Array.from({ length: 5 }, (_, i) => E(amount, i / 7, (i + 2) / 7))
    const backward = Array.from({ length: 5 }, (_, i) =>
      u(669.34 + (4 - i) * 0.124, 669.54 + (4 - i) * 0.117)
    )
    chain(t, { y: 372, forward, backward, show: [0, amount, amount, amount, amount, 0] })
    bezier(pos[5] - 83, 612, pos[4] + 83, 612, backward[4], Y, 58)
    bezier(pos[4] + 83, 244, pos[5] - 83, 244, forward[4], C, 69)
  }
}
function discrete(t) {
  const { u, hl, add, txt, draw, span } = view(t)
  const h = u(676.6, 678.09) - u(688.69, 690.01),
    s = 1 - h
  const five = u(680, 680.37),
    ten = u(680.39, 680.86)
  const advance = u(684, 686.91)
  const sel = 5 * u(672.14, 672.77) - 5 * u(672.87, 673.86) + 5 * u(690, 691.22) - 5 * u(694.14, 695.02)
  for (let i = 0; i < 2; i++) {
    const x = pos[i ? 5 : 0],
      q = 1 + 0.11 * max(0, 1 - abs(i * 5 - sel))
    tile(x, 372, 196 * q, i ? 0 : 1, 0, 1, i * 5)
    put(i ? 'xT' : 'x0', x, 538, 67)
  }
  scope(E(s, 0.47, 1), () => {
    const forward = [1, 1, 1, 1, 1],
      backward = forward
    chain(t, { y: 372, forward, backward, selection: sel, show: [0, 1, 1, 1, 1, 0] })
    bezier(pos[5] - 83, 612, pos[4] + 83, 612, 1, Y, 58)
    bezier(pos[4] + 83, 244, pos[5] - 83, 244, 1, C, 69)
  })
  scope(E(h, 0.44, 1), () => {
    const k = u(680, 680.63),
      z = 1 - k
    bezier(349, 302, 1570, 302, z, C, 87, z)
    add('xT eq zero x0 plus fnoise', 960, 572, 65, 678.32, 679.66, z)
    for (let i = 0; i < 10; i++) {
      const live = i % 2 === 0 ? five : ten
      const w = 122 + 22 * (1 - ten)
      if (live < 0.001) continue
      const x = 435 + 110 * (i + (1 - ten) * 0.5),
        e = E(advance, i / 11, (i + 1.87) / 11)
      scope(live, () => {
        for (let j = 0; j < 5; j++) {
          const y = 235 + 65 * j
          if (i % 2 === 0 && i < 8 && ten < 1) line(x + 11, y, x + 209, y, C, 3, 1 - ten)
          if (i < 9) line(x + 12, y, x + 98, y, C, 3, ten)
          disk(x, y, 13, Y)
        }
        if (e > 0.001) tile(x, 600, 88, Math.sqrt(1 - (i + 1) / 10), 0, e, 43 + i)
      })
    }
    txt('5 layers', 960, 126, 53, Y, 680.02, 680.33, 1 - E(ten, 0, 0.34))
    txt('10 layers', 960, 126, 53, Y, 680.57, 680.94, E(ten, 0.52, 1))
    txt('VAE', 960, 763, 58, Y, 687, 687.54)
  })
  add('bigT near thou', 960, 125, 71, 692, 692.86, 1 - u(703, 703.73))
  span(695, 697.93, () => {
    bezier(1555, 705, 365, 705, u(695, 695.79), Y, 118)
  })
}
function bell(x, y, w, h, r, col, A = 1) {
  if (!r) return
  scope(A, () => {
    c.beginPath()
    for (let i = 0; i <= 132; i++) {
      const d = (7.4 * i * r) / 132 - 3.7
      c.lineTo(x + w * d, y - h * exp(-0.5 * d * d))
    }
    stroke(col, 5.8)
  })
}
function modelBoard(t, opacity = 1) {
  const { u, hl, add, txt, draw, span, box } = view(t)
  const k = u(754, 757.13)
  const rise = u(703, 705.55)
  const v = (1 - u(710.5, 711.51)) * (1 - u(709.09, 710.33) * 0.5)
  const p = eq(rev, 960, 155 + 144 * v * u(705.44, 706.53), 79, t, -1, 0, opacity)
  hl(p[0], 705, 706.07, Y)
  hl(p[2], 707, 709.62, Y)
  hl(p[4], 714, 716.12, Y)
  hl(bounds(p, 6, 7), 716, 717.02, L)
  hl(p[4], 753, 754, G)
  hl(bounds(p, 6, 7), 754, 756.23, L)
  hl(bounds(p, 6, 7), 761, 766.43, L)
  return p
}
// Keep each tick in place as the timeline is subdivided. The original
// endpoint grids have 65 / 100 intervals respectively, both starting at 4.
function ticks(x0, x1, y, height, n, b, alpha = 1) {
  const layers = Math.ceil(Math.log2(n / 4))
  for (let i = 0; i <= n; i++) {
    let level = 0,
      div = 4
    while (div < n && Math.round((Math.round((i * div) / n) * n) / div) !== i) {
      div *= 2
      level++
    }
    const a = level ? E(b, (level - 1) / (layers + 1), (level + 1) / (layers + 1)) : 1
    if (a <= 0) continue
    const target = x0 + ((x1 - x0) * i) / n
    const x = level ? target : mix(x0 + ((x1 - x0) * Math.round((i * 4) / n)) / 4, target, b)
    line(x, y - height * a, x, y + height * a, W, 3, alpha * a)
  }
}
function why(t) {
  const { u, hl, add, txt, draw, span, box } = view(t)
  const start = u(703, 705.43)
  scope(1 - E(start, 0.47, 1), () => {
    c.translate(0, 87 * E(start, 0, 0.44))
    discrete(t)
  })
  if (!start) return
  const q = E(start, 0.18, 0.91)
  const c1 = u(711, 711.8),
    v = u(718, 720.92),
    k = u(725, 728.43)
  scope(q, () => {
    const z = modelBoard(t)
    draw('question', 960, 563, 110, 707, 708.93, 1 - c1)
    add(fwd, 960, 385, 65, 711.02, 711.96, 1 - E(v, 0, 0.4))
    if (c1 && v < 1)
      scope(c1 * (1 - v), () => {
        const center = 1115 - 360 * u(714, 715.93)
        line(342, 765, 1578, 765, W, 3.4)
        line(center, 747, center, 782, Y, 4.3)
        put('mu', center, 826, 55, t, 2174.8, 2176.93)
        bell(center, 765, 91, 230, E(t, 2177.55, 2179.11), L)
      })
    const A = add('qrev', 960, 384, 82, 719, 721.27)
    span(722, 725.41, () => {
      put('near', 960, 526, 72, t, 2195.68, 2196.82)
      add('nrm left mu comma sg I right', 960, 672, 79, 722.31, 723.78)
    })
    if (k > 0) {
      const y = 786
      const b = E(k, 0.17, 1)
      line(270, y, 1650, y, W, 3.8, k)
      ticks(270, 1650, y, 17, 65, b, k)
      put('zero', 270, y + 49, 51, t, 2204.6, 2205.05)
      put('bigT', 1650, y + 49, 58, t, 2205.1, 2205.85)
      const d = E(k, 0.72, 1)
      const center = 960
      line(386, 669, 1534, 669, M, 3.6, k)
      put('xp', 1626, 665, 56, t, 2205.24, 2205.92)
      bell(center, 667, 135 - 92 * d, 67 + 119 * d, k, C)
      hl(bounds(A), 728.2, 730, Y)
    }
  })
}
function compare(t) {
  const { u, hl, add, txt, draw, span, box } = view(t)
  const r = u(740.42, 742.85),
    a = u(750, 751.85),
    b = u(758, 761)
  if (r < 1) {
    c.save()
    c.beginPath()
    c.rect(0, 256, 1920, 626)
    c.clip()
    scope(1 - E(r, 0, 0.52), () => why(2249.8))
    c.restore()
  }
  modelBoard(t)
  if (r > 0)
    scope(E(r, 0.45, 1), () => {
      if (a < 1)
        scope(1 - E(a, 0, 0.53), () => {
          for (let j = 0; j < 3; j++) {
            const u = 575 + 385 * j,
              y = 566
            put('vae', u, y, 71, t, 2254.1 + 1.2 * j, 2255.6 + 1.36 * j)
            if (j < 2) bezier(u + 105, y, u + 274, y, E(t, 2255.2 + 1.27 * j, 2256.31 + 1.29 * j), Y)
          }
          put('question', 1573, 566, 82, t, 2258.39, 2259.64)
        })
      scope(E(a, 0.48, 1) * (1 - b), () => {
        line(335, 705, 1585, 705, W, 3.7)
        const x = 870 + 160 * u(753, 754)
        bell(x, 705, 112, 277, 1, L)
        line(x, 704, x, 732, Y, 4.2)
        draw('mu', x, 802, 57, 753, 753.77)
        draw('sg', 1282, 504, 63, 754.06, 754.67)
        bezier(1221, 521, x + 132, 558, u(754.17, 754.87), L)
      })
      scope(b, () => {
        add('sg I eq fmat', 960, 552, 75, 761.52, 762.84)
      })
    })
}
function scale(t) {
  const { u, hl, add, txt, draw, span, box } = view(t)
  const s = u(767, 768.54),
    v = u(770, 771.35),
    four = u(772.23, 773.86) - u(774.43, 776.46)
  modelBoard(t)
  if (s < 1) {
    scope(1 - E(s, 0, 0.47), () => eq('sg I eq fmat', 960, 552, 75))
    if (!s) return
  }
  const h = Y
  scope(E(s, 0.47, 1), () => {
    const y = 710,
      x0 = 290,
      x1 = 1630
    line(x0, y, x1, y, W, 3.4)
    ticks(x0, x1, y, 13, 100, (1 - four) * v)
    put('zero', x0, y + 67, 49)
    put('bigT', x1, y + 67, 56)
    const r = u(777.25, 778.63)
    for (let i = 0; i <= 4; i++) {
      const x = mix(x0, x1, i / 4)
      const xh = 1 - 0.78 * v * (1 - four)
      tile(x, 482, 205, i === 0 ? 1 : i === 4 ? 0 : sqrt(1 - i / 4), 0, 1, 40 + i)
      if (i > 0) {
        const u = 1 - E(four, 0, 0.1)
        bezier(x - 123, 482, x - 212, 482, 1, Y, 0, E(four, 0.1, 0.23))
        put('dots', x - 166, 482, 47, t, -1, 0, u)
      }
      if (i === 2 && r > 0) under({ x: x, y: 587, w: 195, h: 5 }, t, 2371.85, 2375.46, Y)
    }
    draw('elbo', 960, 813, 57, 782, 782.71, 1 - u(785.34, 785.99))
  })
}
function draw(t) {
  if (t < at(670)) leap(t)
  else if (t < at(703)) discrete(t)
  else if (t < at(740.42)) why(t)
  else if (t < at(767)) compare(t)
  else scale(t)
}
module.exports = { draw, init, F, fwd, rev, bell, scale, modelBoard }
