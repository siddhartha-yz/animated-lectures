'use strict'
const {
  Y,
  C,
  G,
  L,
  O,
  W,
  P,
  M,
  R,
  mix,
  E,
  win,
  c,
  scope,
  at,
  view,
  put,
  eq,
  item,
  render,
  row,
  move,
  line,
  trace,
  ray,
  dot,
  bounds,
  transit,
  frame,
  loop,
  lerp,
  bezier,
  dash,
  circ,
  stroke,
  frac,
  init: load
} = require('./rep.cjs')
const pairs = require('./column.cjs')
const { matrix, prod, formula, tile } = pairs
async function init() {
  await pairs.init()
  await load({
    vs: ['\\text{vs.}', W],
    valA: ['A', G],
    valB: ['B', O],
    logit: ['(S_{i1},\\ldots,S_{ii},\\ldots,S_{ij},\\ldots)', W],
    prob: ['\\operatorname{softmax}(S_{i1},\\ldots,S_{iB})_i', W],
    t1g: ['\\tilde x^{(1)}', L],
    lp: ['\\bigg(', W],
    rp: ['\\bigg)', W],
    Bpos: ['\\exp(S_{ii})', G],
    Bneg: ['\\sum_{j\\ne i}\\exp(S_{ij})', O, 0.14]
  })
}
const match = ['plane', 'cat', null, 'dog']
function classify(t) {
  const { u, draw, add, hl, box, circle, span, txt } = view(t)
  const grid = matrix(374, 494, 0.684)
  const open = u(715, 717)
  const block = 1 - E(open, 0, 0.55) + u(734.43, 735.89)
  const compact = u(736, 738.8)
  const big = 1 - u(716.64, 718.5) + u(730.71, 731.72)
  const F = formula(t, 'short', 1265, 321, 1.115)
  if (block)
    scope(block, () => {
      grid.base(1, 1)
      box(grid.col(1), 647, 741, Y, 5)
      put('matS', grid.x, grid.y + 2.58 * grid.d, 61)
    })
  if (big)
    scope(big, () => {
      const q = 1 - u(717, 718) * 0.98 + u(734.16, 735.84) * 0.98
      render(F.U)
      render(F.D)
      F.bar()
      if (q > 0) scope(q, () => render(F.pref))
      if (t < at(718))
        scope(1 - u(713, 715), () => {
          eq('Sii up', 1040, 665, 84)
          eq('Sij down', 1500, 665, 84)
        })
      hl(F.U[2], 712, 715.92, G)
      hl(F.D[8], 713.1, 715.92, O)
      hl(F.pref[2], 734.34, 736.6, Y)
      box({ x: F.x, y: F.y + 31, w: F.w, h: 299 }, 732, 734.28, C, 12)
    })
  const zoom = E(t, 2145.85, 2147.81)
  const moving = 1 - u(733.41, 734.52)
  if (t > at(715) && moving)
    scope(moving, () => {
      const x = mix(317, 201, zoom),
        y = 442
      const inp = E(u(715, 716.89), 0.4, 1)
      tile('h', 1, x, y, 1.72 - 0.59 * zoom, inp, match)
      draw('hi', x, y - 170 + 51 * zoom, 69, 717, 718.95)
      const a = u(723, 724.8)
      for (let j of [0, 1, 2, 3]) {
        const off = j !== 1
        const z = j === 0 ? 't1' : j === 1 ? 'ti' : j === 3 ? 'tj' : 'vd'
        const dx = mix(1278, 590, zoom),
          dy = 153 + 196 * j
        const r = u(719.64 + j * 0.08, 720.6 + j * 0.08)
        const active = j === 1 ? u(723, 724.27) : u(724.18, 725.74)
        const col = off ? O : G
        tile('t', j, dx, dy, 1.08, r, match)
        if (j !== 2) draw(z, dx + 172, dy, 56, 720 + 0.12 * j, 720.56 + 0.1 * j)
        if (j === 2) continue
        const path = lerp([x + 144, y], [dx - 119, dy], r)
        if (r) ray([x + 144, y], path, 1, active > 0.5 ? col : M, 4.6, 15, r)
        const cx = mix(905, 463, zoom)
        if (active && j !== 0)
          draw(off ? 'Sij' : 'Sii', dx + 392, dy, 58, 725.82, 727.17, active * (1 - E(zoom, 0, 0.42)))
        if (active) box({ x: dx, y: dy, w: 156, h: 156 }, j === 1 ? 723 : 724.55, 729.7, col, 6)
      }
      if (t > 2130 && t < 2145.81) {
        const cmp = row('ti vs tj', 473, 711, 77)
        cmp[0].x -= 21
        cmp[2].x += 21
        const a = 1 - E(t, 2144.68, 2145.81)
        item(cmp[0], t, 2131.32, 2135.6, a)
        item(cmp[1], t, 2137.11, 2139.67, a)
        item(cmp[2], t, 2140.48, 2144.51, a)
      }
      draw('QA', 800, 232, 81, 720.31, 720.92, 1 - u(723, 724))
    })
  span(730, 734.8, () => {
    draw('logit', 1325, 669, 56, 730.19, 731.68, 1 - u(732, 732.4))
    draw('prob', 1325, 669, 55, 732.37, 733)
  })
}
function total(t) {
  const { u, draw, add, hl, box, circle, span } = view(t)
  const grid = matrix(374, 494, 0.684)
  const slide = u(756, 759.87)
  if (slide < 1)
    scope(1 - E(slide, 0, 0.76), () => {
      grid.base(1, 1)
      put('matS', grid.x, grid.y + 2.58 * grid.d, 61)
      box(grid.col(1), 647, 739.63, Y, 5)
      for (let [i, k] of [
        [0, 739.57],
        [1, 741],
        [3, 742.49]
      ])
        box(grid.col(i), k, k + 1.51, Y, 5)
      box(grid.slot(1, 1), 741, 742, G, 3)
      box(grid.slot(1, 3), 742, 743, O, 3)
    })
  const F = formula(t, 'short', mix(1265, 960, slide), mix(321, 253, slide), mix(1.115, 1.31, slide))
  F.all()
  if (slide < 1)
    scope(1 - slide, () => {
      const v = row('Lpre eq sum rho', 1262, 682, 74)
      render(v.slice(0, 2), t, at(744.07), at(744.89))
      item(v[2], t, at(739), at(740.27))
      const a = u(739.47, 740.93)
      if (a) {
        // Route the copy through the gap above the sum, leaving the definition in place.
        const src = F.pref[0],
          target = v[3]
        const y = mix(src.y, 525, E(a, 0, 0.27)) + (target.y - 525) * E(a, 0.79, 1)
        put(src.k, mix(src.x, target.x, E(a, 0.18, 0.81)), y, mix(src.s, target.s, a), 1, -1, 0, a)
      }
      hl(v[2], 745, 748, Y)
      circle(F.pref[2], 752, 756, R, 13)
    })
  return F
}
function expand(t) {
  const { u, draw, add, hl, box, span } = view(t)
  const F = total(t)
  const change = E(t, 2249.07, 2255.21)
  const k = u(764.87, 765.42)
  const A = bounds(F.U),
    B = bounds(F.D, 0, 3),
    N = bounds(F.D, 5, 9)
  const aa = draw('valA', A.x, A.y - 103, 64, 761.2, 761.5, 1 - change)
  const da = draw('valA', B.x, B.y + 171, 64, 761.56, 761.8, 1 - change)
  const db = draw('valB', N.x, N.y + 171, 64, 761.81, 762.68, 1 - change)
  box(A, 761.07, 764.86, G)
  hl(B, 761.48, 764.86, G)
  hl(N, 761.8, 764.86, O)
  const pref = row('rho eq sub log', 781, 684, 78)
  const numerator = row('valA', 1104, 619, 79)[0]
  const den = row('valA plus valB', 1104, 747, 79)
  render(pref, t, 2249.07, 2251.74)
  item(numerator, t, 2251.57, 2252.82)
  item(den[0], t, 2253.07, 2254.01)
  item(den[2], t, 2254.88, 2255.37)
  item(den[1], t, 2254, 2254.88)
  trace([944, 684], [1266, 684], E(t, 2252.35, 2253.17), W, 4)
}
function ratio(t) {
  const { u, draw, add, hl, box, circle, span } = view(t)
  const side = u(765, 765.9)
  const A = 300 + 192 * u(775, 779),
    B = 161 + 201 * u(767, 769) - 210 * u(772, 774)
  const ratio = A / (A + B)
  const y = 684
  const k = u(774, 775.16)
  const shift = -378 * side - 63 * k
  const up = E(t, at(767), at(767.91)) - u(772, 773.05)
  const pref = row('rho eq sub log', 781 + shift, 684, 78)
  const numerator = row('valA', 1104 + shift, 619, 79)[0]
  const den = row('valA plus valB', 1104 + shift, 747, 79)
  render(pref)
  item(numerator)
  render(den)
  trace([944 + shift, 684], [1266 + shift, 684], 1, W, 4)
  const F = formula(t, 'short', 960, 253, 1.31)
  if (side < 1) scope(1 - E(side, 0, 0.48), () => F.all())
  if (side)
    scope(E(side, 0.47, 1), () => {
      const x = 960 - (A + B) / 2
      line(x, 236, x + A, 236, G, 11)
      line(x + A, 236, x + A + B, 236, O, 11)
      for (let u of [x, x + A, x + A + B]) line(u, 217, u, 255, W, 4.2)
      put('valA', x + A / 2, 167, 69)
      put('valB', x + A + B / 2, 167, 69)
      trace([620, 383], [1300, 383], 1, O, 19)
      trace([620, 383], [1300, 383], ratio, G, 19)
      line(620 + 680 * ratio, 354, 620 + 680 * ratio, 412, W, 5)
    })
  hl(den[2], 766, 768.8, O)
  hl(pref[3], 768, 769, Y)
  hl(pref[2], 769, 770, Y)
  const bl = 1 - u(773.89, 774.83)
  if (bl)
    scope(bl, () => {
      const h = u(772, 773.16)
      draw('valB', 1254, y, 77, 767, 767.58)
      ray([1343, y + 37 - 74 * h], [1343, y - 37 + 74 * h], u(767, 767.61), O, 6, 18)
      ray([1418, y], [1564, y], u(768, 769.21), M, 4.5, 15)
      draw('rho', 1653, y, 77, 769.11, 769.95)
      ray([1750, y + 37 - 74 * h], [1750, y - 37 + 74 * h], u(769, 770.28), P, 6, 18)
    })
  if (k) {
    render(row('eq sub log lp one sub', 1141, 684, 65), t, 2279.98, 2283.48)
    const z = frac(t, 1497, 684, 75, 'valB', 'valA plus valB', 775.55, 776.45)
    draw('rp', 1661, 684, 66, 776.4, 776.58)
    hl(z.D[0], 777, 778, Y)
    box(z, 777, 778, O, 14)
    const pivot = row('eq sub log lp one sub', 1141, 684, 65)
    hl(pivot[5], 778, 778.52, Y)
    hl(pivot[2], 778.67, 780, Y)
    hl(pivot[1], 780, 781.34, Y)
    for (let j of [numerator, den[0]]) hl(j, 781, 783.89, G)
    if (t >= at(780)) {
      draw('up', 475, 382, 77, 780.36, 781)
      draw('valA', 396, 381, 79, 780, 780.69)
      draw('rho', 1515, 382, 81, 781, 781.47)
      ray([1615, 348], [1615, 420], u(781.22, 782.03), P, 6, 18)
    }
  }
}
function draw(t) {
  if (t < at(738)) classify(t)
  else if (t < at(760)) total(t)
  else if (t < at(765)) expand(t)
  else ratio(t)
}
module.exports = { init, draw, ratio }
