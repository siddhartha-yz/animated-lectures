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
const { U } = require('./unroll.cjs')
const rev = 'pstep eq nrm left mu comma sg I right'
const feat = {
  sbrK: ['\\kappa', Y],
  kap2: ['\\kappa^2', Y, -0.08],
  rest: ['1-\\bar\\alpha_t', L],
  indep: ['\\perp\\!\\!\\!\\perp', Y],
  qnear: ['q(x_{T-1}\\mid x_{T-2})', C],
  anear: ['p_\\theta(x_{T-2}\\mid x_{T-1})', Y],
  sgt: ['\\sigma_t', L],
  vae: ['\\mathrm{VAE}', W],
  el: ['\\longleftarrow', Y],
  er: ['\\longrightarrow', C],
  anet: ['\\mu_\\theta', Y],
  input: ['(x_t,t)', W]
}
async function init() {
  await load({ ...feat, ...U })
}
const no = 'xt eq sa xp plus sbe eps'
function hIntro(t) {
  return E(t, 1744.5, 1753.9)
}
function open(t) {
  const { u, add, draw, txt, hl, box, span } = view(t)
  const p = E(t, 1676.33, 1679.67),
    r = u(550, 551.48),
    v = u(557.24, 558.57),
    b = u(563, 565)
  if (p < 1)
    scope(1 - E(p, 0, 0.52), () => {
      eq('cx0 eq ci impl cx eq ci', 960, 120, 65)
      eq('cx eq alph cx0 plus kap2 ci', 960, 478, 65)
      eq('ci eq alph ci plus kap2 ci', 960, 644, 65)
      eq('kap2 eq rest', 960, 799, 68)
    })
  const first = row('xt eq sbr x0 plus sbrK noise', 960, 302, 78),
    second = row(no, 960, 152, 74)
  scope((1 - E(r, 0, 0.38) + E(v, 0.61, 1)) * (1 - E(hIntro(t), 0, 0.17)), () => {
    transit(first, second, p, [
      [0, 0],
      [1, 1],
      [4, 4]
    ])
    hl(second[2], 544, 545, G)
    hl(second[5], 544.02, 545.2, P)
  })
  const top = [0, 1, 2, 3, 4].map(i => u(539.13 + 0.31 * i, 539.52 + 0.31 * i))
  const bot = top.map((a, i) => u(559.02 + (4 - i) * 0.26, 559.39 + (4 - i) * 0.26))
  const show = names.map((_, i) => u(538.61 + i * 0.17, 539.22 + i * 0.17))
  const m = r - v,
    sel = 5 * u(545, 546.98) - 5 * u(547, 548.95) - 2 * u(549, 550)
  const h = u(562.07, 564.55)
  const y = 508 - 211 * h,
    s = 1 - 0.24 * h
  const f = 1 - E(m, 0, 0.36)
  chain(t, {
    y,
    s,
    show: show.map((a, i) => (i === 0 ? 0 : a * f)),
    selection: sel,
    forward: top.map(z => z * f),
    backward: bot,
    bottom: ['pc', null, null, 'anear', 'pfin']
  })
  tile(960 + (pos[0] - 960) * s + 276 * m, y - 56 * m, 196 * s + 140 * m, 1, 0, show[0])
  put('x0', 960 + (pos[0] - 960) * s + 276 * m, y + 166 * s + 5 * m, 67 * s, show[0], 0, 1, show[0])
  scope(f, () => {
    for (const [i, key] of [
      [0, 'qc'],
      [3, 'qnear'],
      [4, 'qfin']
    ])
      put(key, 960 + ((pos[i] + pos[i + 1]) / 2 - 960) * s, y - 239 * s, 46 * s, t, -2, -1, top[i])
  })
  if (m > 0)
    scope(E(m, 0.39, 1), () => {
      draw('vae', 960, 451, 81, 550.05, 550.71)
      draw('z', 1470, 451, 130, 550.88, 552.21)
      bezier(677, 360, 1351, 360, u(554.01, 554.94), C, 141)
      txt('learned', 1004, 171, 59, C, 555, 555.67)
      bezier(1351, 544, 677, 544, u(556.01, 556.72), Y, 141)
      txt('learned', 1004, 735, 59, Y, 556.38, 556.88)
    })
  scope(f * (1 - E(h, 0, 0.21)), () => txt('fixed', 856, 259, 48, C, 541.74, 542.16))
  if (t > 1749) {
    txt('reverse process', 960, 700, 67, Y, 566.03, 566.91, 1 - u(568, 569))
  }
}
function backward(t) {
  const { u, add, draw, txt, hl, box, span } = view(t)
  const p = u(572, 574.44),
    z = u(582.5, 585.05),
    h = E(t, 1819.72, 1825.17)
  const s = 0.76 + 0.16 * p - 0.18 * E(h, 0, 0.51)
  const forward = [1, 1, 1, 1, 1],
    backward = forward.map((_, i) => 1 - u(575.33, 576.37) + u(577 + 0.14 * (4 - i), 577.27 + 0.14 * (4 - i)))
  const select = -2 + 7 * u(580.2, 581.04) - 5 * u(581.05, 582.91)
  scope(1 - E(h, 0, 0.51), () => {
    chain(t, {
      s,
      y: 297 + 12 * p - 80 * E(h, 0, 0.57),
      forward,
      backward,
      top: ['qc', null, null, 'qnear', 'qfin'],
      selection: select
    })
    scope(1 - p, () => {
      for (const [i, key] of [
        [0, 'pc'],
        [3, 'anear'],
        [4, 'pfin']
      ])
        put(key, 960 + ((pos[i] + pos[i + 1]) / 2 - 960) * s, 297 + 12 * p + 341 * s, 46 * s)
    })
    span(578, 580.33, () => {
      add('xPP indep xT bar xP', 960, 645, 61, 578, 579.47)
    })
  })
  const q = put('qrev', 960 - 120 * z, 723 + 84 * p - 102 * z - 223 * h, 84 - 10 * h, t, 1765.6, 1769.74)
  hl(q, 571, 572.83, C)
  hl(q, 580.05, 582.11, C)
  note('unknown', q.x - 507, q.y, 51, C, t, 1806.96, 1810.72)
  pair(t, E(h, 0.52, 1))
}
function pair(t, A = 1) {
  const { u, hl, add, txt } = view(t)
  const r = u(623, 624.83),
    f = E(t, 1971.6, 1976.82),
    k = 1 - u(625, 628.76) + r
  const v = u(628, 632),
    w = u(645, 648.93),
    x = 478,
    y = 218,
    d = 955
  const b = u(596, 597.88) + u(630, 631.9) - u(599, 601) - u(633, 635.03)
  scope(A, () => {
    for (let i = 0; i < 2; i++) {
      const k = i ? 1 - b : b
      tile(x + d * i, y, 250 + 19 * k, i ? 0.45 : 0.91, 0, 1, i + 2)
      const p = put(i ? 'xt' : 'xp', x + d * i, 396, 64)
      if (i === 1) {
        hl(p, 593, 594, Y)
        hl(p, 596, 597, Y)
        hl(p, 650, 652, C)
      } else {
        hl(p, 594, 595, Y)
        hl(p, 597, 598, Y)
        hl(p, 652, 653.99, C)
      }
    }
    const a = u(591.14, 592.04)
    bezier(x + 172, y + 31, x + d - 172, y + 31, r, C, 155)
    bezier(x + d - 172, y + 73, x + 172, y + 73, a, Y, -58)
    put('qstep', 960, 91, 56, t, 1974.32, 1979.69)
    under({ x: 960, y: 91, w: 346, h: 59 }, t, 1978.6, 1984.55, C)
    bezier(x + d - 172, y + 73, x + 172, y + 73, E(t, 1985.23, 1989.75), C, -58, win(t, 1985.12, 1992.66))
  })
}
function model(t) {
  const { u, add, draw, txt, hl, circle, span } = view(t)
  const q = put('qrev', 840, 482, 74)
  note('unknown', 333, 482, 51, C, t, 1806.96, 1810.72)
  hl(q, 628, 631.95, C)
  under({ ...q, x: q.x - 32, w: 111 }, t, 1961.87, 1968.29, Y)
  under({ ...q, x: q.x + 126, w: 63 }, t, 1962.61, 1968.29, Y)
  under({ ...q, x: q.x - 32, w: 111 }, t, 1984.68, 1990.52, Y)
  under({ ...q, x: q.x + 126, w: 63 }, t, 1984.68, 1990.52, Y)
  pair(t)
  note('parameterize', 334, 685, 50, Y, t, 1822.25, 1827.1)
  const w = row(rev, 1113, 685, 67, 1240),
    D = w[0]
  const clock = [
    [1828.5, 1834.98],
    [1852.84, 1854.32],
    [1854.49, 1857.93],
    [1857.68, 1859.12],
    [1863.62, 1869.58],
    [1870.11, 1871.29],
    [1872.31, 1875.38],
    [1875.19, 1876.15],
    [1876.04, 1876.92]
  ]
  w.forEach((p, j) => item(p, t, ...clock[j]))
  hl(D, 595, 596.31, Y)
  hl(D, 606.02, 607.13, Y)
  hl(w[2], 601, 602.03, C)
  hl(w[6], 604, 606, L)
  under(w[4], t, 1887.65, 1928.51, Y)
  hl(w[6], 610.08, 611.89, L)
  hl(w[6], 613.3, 615.53, L)
  hl(w[6], 616, 617.32, L)
  hl({ x: D.x - 0.31 * D.w, y: D.y + 9, h: D.h * 0.69, w: D.w * 0.15 }, 617, 619.04, Y)
  hl(D, 626, 628, Y)
  txt('neural network', w[4].x, 819, 47, Y, 619.35, 619.93, 1 - u(621.84, 622.54))
  txt('fixed', w[6].x + 64, 820, 46, L, 613.04, 613.9, 1 - u(619.02, 620))
}
function draw(t) {
  if (t < 1765.61) open(t)
  else if (t < 1820.69) backward(t)
  else if (t < 1831.94) {
    backward(t)
    note('parameterize', 334, 685, 50, Y, t, 1822.25, 1827.1)
    item(row(rev, 1113, 685, 67, 1240)[0], t, 1828.5, 1834.98)
  } else model(t)
}
module.exports = { draw, init, feat, model, pair }
