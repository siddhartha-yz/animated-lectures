'use strict'
// Lecture 20, cues 84–175. Conditional zero score, notes p.261, fn.2.
const {
  T,
  c,
  W,
  Y,
  C,
  G,
  P,
  B,
  L,
  R,
  M,
  K,
  mix,
  E,
  win,
  scope,
  curve,
  tip,
  arrow,
  line,
  disk,
  brace,
  label,
  init: load,
  put,
  eq,
  item,
  row,
  move,
  bounds,
  render,
  at,
  use,
  room,
  pass,
  replaceTerms,
  spline
} = require('./policy.cjs')
const { result, grad, terms: fromA } = require('./a.cjs')
const { max, min, sin, cos, PI } = Math
const terms = {
  ...fromA,
  bx: ['x', Y],
  pth: [T`p_\theta`, C, 0.1],
  px: [T`p_\theta(x)`, C],
  ex: [T`\mathbb E_{x\sim p_\theta}`, C, 0.18],
  db: [T`\mathrm dx`, W],
  integ: [T`\int`, W],
  logb: [T`\log`, W],
  typ: [T`C(s_t)`, Y],
  theorem: [T`\frac{d}{dt}\log t`, W],
  inv: [T`\frac1t`, G],
  cdot: [T`\cdot`, W],
  nb: [T`\nabla_\theta p_\theta(x)`, P],
  ni: [T`\nabla_\theta\log`, P],
  space: [T`\nabla_\theta p_\theta(x)`, P],
  fracB: [T`\frac{\nabla_\theta p_\theta(x)}{p_\theta(x)}`, P]
}
async function init() {
  await load(terms)
}
const spec = 'Epa lsq nar logp rsq eq zero'
const constSpec = 'Epa lsq typ nar logp rsq eq zero'
const abstract = 'ex lsq nar logb px rsq eq zero'
const lhs = 'integ px nar logb px db'
const num = 'integ px space db'
const right = 'integ nar px db'
const out = 'nar integ px db'
const single = (y = 574, s = 83) => row(spec, 960, y, s)
const withC = (y = 574, s = 83) => row(constSpec, 960, y, s)
// The fraction is drawn in separate parts so the cancellation actually
// removes the density in the denominator, leaving its derivative in place.
function fraction(mid, y, s = 72) {
  const line0 = row(num, 960, y, s),
    bottom = {
      ...line0[1],
      x: line0[2].x,
      y: y + 55,
      s: s * 0.89,
      w: line0[1].w * 0.89,
      h: line0[1].h * 0.89
    }
  const p = { ...line0[2], y: y - 60 }
  const top = row('nar px', p.x, p.y, s * 0.92)
  const half = p.w * 0.487
  return { outer: line0, n: top, d: bottom, x: p.x, half, y }
}
function cross(t, p, a, b, opacity) {
  const u = E(t, at(a), at(b)),
    w = p.w * 0.57,
    h = p.h * 0.52
  line(p.x - w, p.y + h, p.x + w * (2 * u - 1), p.y + h * (1 - 2 * u), Y, 4.7, opacity * u)
}
function draw(t) {
  const { r, wr, run, draw: stamp, below, rim, rect, words } = use(t)
  const prep = r(89.35, 90.91),
    back = E(t, 411.63, 413.48)
  const main = result(mix(302, 198, prep), 80)
  if (t < at(111.91) || t > at(142.66)) {
    const v = 1 - r(109.6, 110.8) + E(t, 412.98, 414.15)
    scope(v, () => {
      if (back > 0) render(main, t, 412.99, 415.39)
      else render(main)
      below(bounds(main, 6, 9), 85.23, 89.45, Y)
      rim(main[5], 147, 150.48, G)
      below(bounds(main, 8, 9), 151.5, 154.61, Y)
    })
  }
  const hot = r(98.22, 99.84),
    cold = r(107.76, 108.71)
  const lift = r(110, 111.73)
  const lower = single(647 - 74 * hot + 20 * cold - 398 * lift)
  room(lower, 2, 2, t, 279.8, 282.6, 19, 22)
  room(lower, 2, 2, t, 287.27, 291.06, 19, 22)
  if (t < at(118.92)) {
    const vis = 1 - r(117.47, 118.19)
    scope(vis, () => {
      if (t < at(100)) {
        const p = row('at sample nextp', 960, 466, 78)
        const u = r(97.98, 99.68)
        scope(1 - u, () =>
          stamp(p, [
            [94.35, 95.23],
            [95.18, 95.38],
            [95.33, 95.92]
          ])
        )
      }
      const handwriting = [
        [255.57, 263.12],
        [265.85, 266.51],
        [266.39, 268.27],
        [268.16, 273.18],
        [273.04, 273.84],
        [291.57, 292.47],
        [292.31, 293.62]
      ]
      lower.forEach((p, j) => item(p, t, ...handwriting[j]))
      below(lower[0], 97.97, 99.99, Y)
      below(lower[3], 99.8, 101.87, C)
      rim({ ...lower[2], h: lower[2].h + 18 }, 102.03, 102.97, P)
      below(lower[3], 103.13, 105.81, Y)
      rim({ ...lower[2], h: lower[2].h + 18 }, 106, 106.99, P)
    })
  }
  const center = r(117.91, 119.31),
    shrink = r(134.7, 135.9)
  const ax = row(abstract, 960, 608 - 408 * center - 60 * shrink, 82 - 12 * shrink)
  if (t >= at(112) && t < 410.83) {
    scope(1 - back, () => {
      c.translate(0, -49 * back)
      const wrap = win(t, at(112), at(117.59), 0.65)
      scope(wrap, () => run('bx sample pth', 960, 392, 76, 112.29, 113.98))
      const abstractTimes = [
        [306.23, 311.16],
        [311.22, 311.96],
        [311.97, 313.41],
        [313.26, 314.76],
        [314.93, 317.81],
        [317.6, 318.37],
        [318.51, 319.61],
        [319.6, 320.75]
      ]
      ax.forEach((p, j) => item(p, t, ...abstractTimes[j]))
      rect(bounds(ax), 118.25, 120.47, Y, 26)
    })
  }
  if (t > at(119.5) && t < 411.14) {
    scope(1 - E(t, 409.54, 411.14), () => {
      const l0 = row(lhs, 960, 435, 76)

      room(l0, 2, 4, t, 361.94, 367.07, 35, 35)
      if (t < at(135.21)) {
        const pass1 = r(134.25, 135.18)
        scope(1 - pass1, () => {
          stamp(l0, [
            [120.67, 121.71],
            [121.95, 123.11],
            [123.93, 124.47],
            [124.38, 124.84],
            [124.74, 125.88],
            [125.93, 126.91]
          ])
          below(l0[1], 122.93, 124.15, C)
          below(bounds(l0, 2, 4), 127, 129, P)
          rim({ ...bounds(l0, 2, 4), h: 163 }, 129.27, 130.68, P, 22)
        })
      }
      const a = E(t, 358.74, 359.63)
      const fly = r(135.01, 135.93)
      const z = fraction(960, 694, 74)
      if (t < at(135.73)) {
        const [i, w, _, d] = z.outer

        const decor = 1 - r(134.91, 135.47)
        scope(decor, () => {
          if (!fly) item(i, t, 350.5, 352.53)
          item(w, t, 352.23, 354.86)
          if (!fly) render(z.n, t, 355.21, 358.87)
          line(z.x - z.half, z.y, z.x + z.half * (2 * a - 1), z.y, W, 3, a)
          item(z.d, t, 359.47, 361.15)
          if (!fly) item(d, t, 361.11, 361.91)
          cross(t, w, 134, 134.39, 1)
          cross(t, z.d, 134.42, 134.83, 1)
        })
        const side = win(t, at(130.45), at(134), 0.44)
        scope(side, () => {
          run('theorem eq inv', 1604, 669, 57, 130.6, 132.72, 1, 380)
        })
      }
      const y = 412,
        inner = row(right, 960, y, 76)
      const u = r(136.22, 137.02)
      if (fly > 0 && u === 0) {
        const sources = [z.outer[0], z.n[0], z.n[1], z.outer[3]]
        for (let j = 0; j < 4; j++) move(sources[j], inner[j], fly, j === 0 ? -48 : 12, 1)
      }
      const reg = row(out, 960, y, 76)
      if (u > 0) {
        pass(
          inner,
          reg,
          u,
          [
            [0, 1],
            [1, 0],
            [2, 2],
            [3, 3]
          ],
          { 1: -150, 0: 98 }
        )
        rim(reg[0], 137.2, 139.1, P, 22)
        below(bounds(reg, 1, 3), 139.45, 141.8, G)
      }
      if (t > at(139.72)) {
        const eval1 = row('nar one eq zero', 960, 658, 94)
        room(eval1, 1, 1, t, 404.67, 409.61, 18, 11)
        stamp(eval1, [
          [139.91, 140.44],
          [140.42, 140.88],
          [141.52, 141.94],
          [142.02, 142.68]
        ])
        rim(eval1[1], 140.99, 142.28, G)
      }
    })
  }
  if (t >= 410.83 && t < 413.62) {
    const u = E(t, 410.83, 413.62),
      y = mix(140, 574, u)
    replaceTerms(row(abstract, 960, y, 70), single(y), u, [
      [1, 1],
      [2, 2],
      [5, 4],
      [6, 5],
      [7, 6]
    ])
  }
  if (t >= 413.62) {
    const low = single()
    const sel = r(166.11, 167.56)
    const c1 = withC()
    room(c1, 2, 2, t, 476.11, 481.07, 21, 19)
    scope(1, () => {
      if (!sel) render(low)
      else
        replaceTerms(low, c1, sel, [
          [0, 0],
          [1, 1],
          [2, 3],
          [3, 4],
          [4, 5],
          [5, 6],
          [6, 7]
        ])
      below(low[3], 145.74, 147.22, C)
      rim(low[6], 150, 151.89, Y)
      below(bounds(low, 2, 3), 156.7, 160.19, P)
      below(low[6], 160.7, 162.16, G)
      rim(c1[2], 167.84, 169.21, Y)
      below(c1[2], 170, 172.59, G)
      rim(c1[7], 171.59, 173.02, G)
      below(c1[0], 173.04, 174.83, C)
    })
  }
}
module.exports = { init, draw, terms, withC, single }
