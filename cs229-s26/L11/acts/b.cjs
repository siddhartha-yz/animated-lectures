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
const { twoSteps } = require('./samples.cjs')
const co = {
  cxn: ['\\mathrm{Cov}(x_{t+1})', W],
  indep: ['\\perp', C],
  cx: ['\\mathrm{Cov}(x_t)', W],
  cxp: ['\\mathrm{Cov}(x_{t-1})', W],
  ce: ['\\mathrm{Cov}(\\epsilon_t)', L],
  cx0: ['\\mathrm{Cov}(x_0)', G],
  cx1: ['\\mathrm{Cov}(x_1)', W],
  cx2: ['\\mathrm{Cov}(x_2)', W],
  dif: ['(1-\\beta_t)', G],
  ci: ['I', C],
  tr: ['\\mathrm{tr}', Y],
  covb: ['\\mathrm{Cov}', W],
  iid: ['\\overset{\\rm iid}{\\sim}', W, -0.21],
  varnoise: ['\\mathrm{Cov}(\\sqrt{\\beta_t}\\epsilon_t)', L]
}
async function init() {
  await load({
    ...co,
    anear: ['p_\\theta(x_{T-2}\\mid x_{T-1})', Y],
    qnear: ['q(x_{T-1}\\mid x_{T-2})', C],
    b1: ['\\beta_1', P, 0.08],
    b2: ['\\beta_2', P, 0.08],
    a1: ['\\sqrt{1-\\beta_1}', G, -0.07],
    a2: ['\\sqrt{1-\\beta_2}', G, -0.07],
    d1: ['\\sqrt{\\beta_1}', P],
    d2: ['\\sqrt{\\beta_2}', P],
    e1: ['\\epsilon_1', L, 0.1],
    e2: ['\\epsilon_2', L, 0.1],
    ltb: ['<', W],
    m2: ['10^{-2}', Y, -0.12],
    m4: ['10^{-4}', Y, -0.12],
    ib: ['(\\sqrt{\\beta_t})^2', P, -0.11],
    ia: ['(\\sqrt{1-\\beta_t})^2', G, -0.11],
    neq: ['\\ne', W],
    impl: ['\\Rightarrow', Y]
  })
}
const step = 'xt eq sa xp plus sbe eps',
  cov = 'cxn eq dif cx plus bet ci'
function forward(t) {
  const { fade, u, add, draw, hl, txt } = view(t)
  const v = u(145, 146.66)
  const p = 5 * u(123.59, 125.83) - 5 * u(126, 126.94)
  const k = p + 5 * u(133, 134.7) - 5 * u(135, 135.92) + 5 * u(140.11, 143.76) - 5 * u(144, 144.89)
  const f = [
    [395.35, 396.73],
    [400.6, 401.46],
    [401.06, 401.9],
    [402.02, 402.9],
    [407.26, 408.22]
  ].map(([a, b]) => E(t, a, b))
  const b = [1, 1, 1, 1, 1]
  scope(1 - E(v, 0, 0.22), () => {
    chain(t, {
      y: 426,
      selection:
        k -
        2 +
        2 * u(122, 123.62) -
        2 * u(126.94, 127.63) +
        2 * u(132, 133) -
        2 * u(135.95, 136.61) +
        2 * u(139.11, 140.09),
      forward: f,
      backward: b,
      bottom: ['pc', null, null, 'anear', 'pfin'],
      show: [0, 0, 1, 1, 1, 1]
    })
    bezier(197 + 83, 426 - 128, 503 - 83, 426 - 128, f[0], C, 69)
    bezier(503 - 83, 426 + 240, 197 + 83, 426 + 240, 1, Y, 58)
    put('pc', 350, 767, 46)
    for (const [i, s, a, h] of [
      [0, 'qc', 396.75, 400.58],
      [3, 'qnear', 403.01, 407.28],
      [4, 'qfin', 408.25, 411.76]
    ]) {
      const m = put(s, (pos[i] + pos[i + 1]) / 2, 187, 46, t, a, h)
      hl(m, 133.18, 135, C)
    }
    eq('normal', 883, 189, 55, t, 432.07, 435.92)
    hl({ x: 877, y: 189, h: 56, w: 233 }, 138.93, 139.89, L)
  })
  for (let i = 0; i < 2; i++) {
    const sel =
      k -
      2 +
      2 * u(122, 123.62) -
      2 * u(126.94, 127.63) +
      2 * u(132, 133) -
      2 * u(135.95, 136.61) +
      2 * u(139.11, 140.09)
    tile(
      mix(pos[i], 370 + 636 * i, v),
      426 + 103 * v,
      mix(196 * (1 + 0.1 * max(0, 1 - abs(sel - i))), 356, v),
      mix(signals[i], i ? sqrt(0.99) : 1, v),
      0,
      1,
      i
    )
    put(names[i], mix(pos[i], 370 + i * 636, v), 592 + 181 * v, 67)
  }
}
function steps(t) {
  const { fade, u, add, draw, timed, hl, box, span } = view(t)
  const b = u(166, 167.18),
    r = u(177, 177.9)
  const y = 529 + 46 * b,
    S = 356 - 50 * b,
    delta = 636 - 46 * b
  const x = 370 + 34 * b,
    w = u(171.16, 172.22) - u(176.13, 177.04)
  scope(1 - r, () => {
    tile(x, y, S, 1)
    tile(x + delta, y, S, sqrt(0.99), 0, 1, 1)
    put('x0', x, 773, 67)
    put('x1', x + delta, 773, 67)
    bezier(x + S / 2 + 29, y, x + delta - S / 2 - 29, y, u(147.36, 148.22), C)
    tile(x + 2 * delta, y, S, 0, 0, u(149.45, 150.2) * (1 - E(b, 0, 0.39)), 1)
    draw('e1', x + 2 * delta, 773, 65, 149.65, 150.22, 1 - E(b, 0, 0.4))
    bezier(x + 2 * delta - S / 2 - 29, y, x + delta + S / 2 + 29, y, u(150, 150.85), L, 0, 1 - E(b, 0, 0.4))
    const z = u(167, 168.98)
    twoSteps(x + 2 * delta, y, S, 0.01, 0.01 * z, E(b, 0.45, 1))
    draw('x2', x + 2 * delta, 773, 65, 167, 167.39)
    bezier(x + delta + S / 2 + 29, y, x + 2 * delta - S / 2 - 29, y, z, C)
  })
  const x1 = timed('x1 eq a1 x0 plus d1 e1', 960 - 300 * b, 144 - 11 * b, 85 - 18 * b, [
    [148.04, 148.18],
    [148.18, 148.26],
    [148.48, 148.81],
    [148.81, 148.93],
    [148.93, 148.995],
    [149.21, 149.59],
    [149.59, 149.94]
  ])
  const x2 = timed('x2 eq a2 x1 plus d2 e2', 660, 293, 67, [
    [166.9, 167.11],
    [167.11, 167.24],
    [167.24, 167.93],
    [167.93, 168.07],
    [168.08, 168.21],
    [168.22, 168.58],
    [168.58, 168.98]
  ])
  add('e1 sim normal', 563, 272, 60, 150.36, 150.98, 1 - E(b, 0, 0.31))
  add('e1 sim normal', 1429, 133, 60, 166.61, 167.26, 1 - w)
  const l = add('zero ltb b1 ltb one', 1348, 254, 61, 151.12, 152.63, 1 - E(b, 0, 0.35))
  hl(l[2], 153, 154.89, P)
  span(155, 156.07, () => add('m2 comma m4', 1352, 326, 38, 155.22, 155.8))
  hl(x1[2], 156, 158, G)
  hl(x1[5], 158, 160.99, P)
  hl(x1[3], 161, 164.95, G)
  hl(x1[6], 165, 166.3, L)
  add('e2 sim normal', 1429, 293, 60, 169.47, 170.16, 1 - w)
  hl(x2[2], 170.5, 172.45, G)
  hl(x2[5], 170.56, 172.45, P)
  if (b > 0) add('zero ltb bet ltb one', 1429, 200, 72, 172.1, 173.37, w, 550)
}
function recur(t) {
  const { add, timed, hl, span, draw, box, circle, u } = view(t)
  const r = u(182, 183.77),
    m = E(t, 648.6, 651.09),
    f = E(t, 646.54, 648.72)
  // Keep the radical bars and the adjacent factors apart when the board
  // annotates the two coefficients. Reuse each symbol and its original cue.
  const s = row(step, 960, 458 - 258 * r - 60 * f, 87 - 12 * r, 1660)
  const cue = [
    [178, 178.13],
    [178.14, 178.24],
    [178.25, 178.62],
    [178.62, 178.88],
    [178.9, 179],
    [179, 179.53],
    [179.62, 180.12]
  ]
  const room = E(t, at(197) - 1.15, at(197) + 0.08)
  s.forEach((p, i) => {
    p.x += [-58, -58, -36, -5, -5, 16, 46][i] * room
    item(p, t, at(cue[i][0]), at(cue[i][1]), 1 - m)
  })
  hl(s[2], 182, 185.7, G)
  hl(s[5], 182, 185.7, P)
  circle({ ...s[2], y: s[2].y - 3, h: s[2].h + 9 }, 197, 199.84, G, 24)
  circle({ ...s[5], y: s[5].y - 3, h: s[5].h + 8 }, 198, 200.22, P, 22)
  if (t < at(200.75)) {
    const v = E(t, 565.45, 569.1)
    if (v > 0) {
      const y = 693 - 260 * r
      eq('eps iid normal', 960, y, 69, t, 565.42, 574.05, 1 - f)
      const q = add('varnoise eq bet I', 960, 688, 71, 184, 185.9, 1 - f)
      hl(bounds(q, 2), 185.34, 187, P)
    }
  }
}
function covariance(t) {
  const { u, add, timed, hl, draw, box, span } = view(t)
  // The board resets the local index: the noise for the transition out
  // of t is labelled beta_t here. Retire the incoming-index recurrence.
  const shift = E(t, 670.25, 672.96),
    clear = E(t, 712.69, 715.18)
  const A = row('cxn eq covb left sa xt plus sbe eps right', 960, 450 - 324 * shift, 73 - 11 * shift)
  const q = [
    [648.76, 652.31],
    [652.41, 652.95],
    [652.95, 654.65],
    [654.72, 655.04],
    [655.04, 657.63],
    [657.64, 658.43],
    [658.48, 658.93],
    [659, 660.41],
    [660.48, 661.44],
    [661.46, 661.86]
  ]
  A.forEach((p, i) => item(p, t, ...q[i], i === 0 ? +(clear === 0) : 1 - E(clear, 0, 0.24)))
  hl(bounds(A, 4, 5), 203, 205.16, G)
  hl(bounds(A, 7, 8), 203, 205.16, L)
  const B = eq(
    'eq covb left sa xt right plus covb left sbe eps right',
    1030,
    312,
    57,
    t,
    673.08,
    682.78,
    1 - E(clear, 0, 0.24)
  )
  hl(B[3], 207.12, 209.14, G)
  hl(B[9], 207.33, 209.51, P)
  const D = row('eq dif cx plus bet ce', 1030, 512, 64)
  const dt = [688.07, 688.66, 695.13, 697.77, 698.58, 700.65, 703.6]
  D.forEach((p, i) => item(p, t, dt[i], dt[i + 1], 1 - E(clear, 0, 0.24)))
  hl(bounds(D, 5), 211, 214.9, L)
  const a = row('eq dif cx plus bet ci', 1030, 719, 64)
  const b = row(cov, 960, 350, 72)
  if (clear === 0) render(a, t, 705.83, 712.41)
  else {
    move(A[0], b[0], clear, -48)
    for (let i = 0; i < a.length; i++) move(a[i], b[i + 1], clear)
  }
  if (t >= at(215.12)) {
    hl(bounds(b, 2, 3), 216, 219.52, G)
    hl(bounds(b, 5), 217.46, 219.52, C)
  }
}
function interpolation(t) {
  const { u, add, hl, draw, span, circle, box, fade } = view(t)
  const r = u(220.5, 221.9),
    p = u(233, 234.58)
  const l = 350 + 1220 * u(216.03, 217.54)
  if (!r) {
    line(350, 629, l, 629, W, 5, u(216, 216.42))
    disk(350, 629, 13, G, u(216.39, 216.92))
    draw('cx', 350, 735, 58, 217, 217.85)
    disk(1570, 629, 13, C, u(217.12, 217.8))
    draw('ci', 1570, 735, 58, 218, 218.86)
    const x = 350 + 484 * u(218.5, 219.85)
    disk(x, 629, 12, Y, u(218, 218.77))
    draw('cxn', x, 540, 64, 218.64, 219.72)
  } else if (r < 1)
    scope(1 - r, () => {
      line(350, 629, 1570, 629, W, 5)
      disk(350, 629, 13, G)
      put('cx', 350, 735, 58)
      disk(1570, 629, 13, C)
      put('ci', 1570, 735, 58)
      disk(834, 629, 12, Y)
      put('cxn', 834, 540, 64)
    })
  if (r > 0 && p < 1)
    scope(1 - E(p, 0, 0.63), () => {
      const h = u(228, 230)
      const a = eq('cx0 eq ci impl cx eq ci', 960, 588 - 47 * h, 74 - 12 * h, t, 727.66, 738.53)
      hl(bounds(a, 0, 2), 224, 225.85, G)
      hl(bounds(a, 4), 224, 225.85, C)
      const b = add('dif ci plus bet ci eq ci', 960, 761, 64, 225.82, 226.96, 1 - E(h, 0, 0.54))
      const ti = E(h, 0.5, 1)
      if (ti > 0)
        for (let i = 0; i <= 4; i++) {
          const j = E(u(230.23, 231.96), i / 6, (i + 2) / 6)
          tile(442 + i * 259, 732, 174, mix(1, sqrt(1 - i / 4), j), 0, ti, i)
        }
    })
  if (p > 0) {
    const m = 0
    scope(1 - m, () => {
      const x1 = 300,
        x2 = 1620,
        v = E(t, 776.35, 779.32)
      const h = E(t, 773.21, 774.32),
        d = E(t, 778.18, 779.62)
      const q = add('cx0 neq ci', 1362, 565, 75, 234, 234.75, 1 - u(237, 237.86))
      const m1 = u(241, 241.83),
        m2 = u(242, 242.82),
        m3 = u(243, 243.91)
      const z = mix(x1, x2, 0.23 * m1 + 0.2 * m2 + 0.57 * m3)
      const a = u(245, 246.04) - u(249, 249.88)
      const y = 660
      line(x1, y, mix(x1, x2, v), y, W, 5, v)
      disk(x1, y, 14, G, h)
      disk(x2, y, 14, C, d)
      draw('cx0', x1, 770, 55, 238, 238.84)
      draw('ci', x2, 770, 55, 239, 239.6)
      draw('cx1', 604, 770, 54, 241.03, 241.78)
      draw('cx2', 868, 770, 54, 242.08, 242.78)
      disk(604, y, 10, W, m1)
      disk(868, y, 10, W, m2)
      disk(z, y, 13, Y, m1)
      // The diagonal stays normalized. Only the off-diagonal correlation
      // changes, so the trace in this particular drawing remains constant.
      const rho = ((x2 - z) / (x2 - x1)) * 0.81
      const b = 96
      if (t > at(234)) {
        c.beginPath()
        c.ellipse(
          mix(960, z, u(237.23, 238.84)),
          507,
          b * sqrt(1 + rho),
          b * sqrt(1 - rho),
          -PI / 4,
          0,
          2 * PI * u(234.87, 236.22)
        )
        stroke(Y, 5, u(234.87, 236.22))
      }
      if (a > 0) scope(a, () => eq('tr left dif cx plus bet ci right', 944, 520, 55))
      if (t >= at(249)) {
        const h = add('dif plus bet eq one', 922, 532, 64, 249.8, 250.96, 1 - u(251.82, 252.94))
        hl(h[0], 250.1, 251.99, G)
        hl(h[2], 250.16, 251.99, P)
      }
    })
  }
}
function draw(t) {
  if (t < at(146.66)) forward(t)
  else if (t < at(178.59)) scope(1 - view(t).u(177.97, 178.59), () => steps(t))
  if (t >= at(178) && t < at(200.75)) recur(t)
  if (t >= at(200)) covariance(t)
  if (t >= at(216)) interpolation(t)
}
module.exports = { init, draw, co }
