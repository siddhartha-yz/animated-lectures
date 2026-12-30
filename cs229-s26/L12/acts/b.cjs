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
  bezier,
  transit,
  tile,
  sy,
  sequence,
  follow,
  surface,
  gaussianPair,
  strip,
  box,
  loop
} = require('./chain.cjs')
const { PI, sin, cos, exp, max, min, abs, hypot, sqrt, log, floor } = Math
async function init() {
  await load({
    oral: ['L_1', R, 0.06],
    ll1: [T`L_{t-1}\big|_{t=1}`, G],
    tmp: [T`\theta`, Y],
    unity: [T`=L_0`, G],
    infinity: [T`T\to\infty`, W],
    approx: [T`\approx`, W],
    lim: [T`\longrightarrow`, M],
    den: [T`(2\pi\sigma_1^2)^{-d/2}`, L],
    e: [T`\exp`, W],
    term: [T`\frac{d}{2}\log(2\pi\sigma_1^2)`, L],
    inv1: [T`\frac{1}{\sqrt{\bar\alpha_1}}`, G],
    inv: [T`\frac{1}{\sqrt{\alpha_1}}`, G],
    v1: [T`\sqrt{1-\bar\alpha_1}`, L, -0.07],
    rootb: [T`\sqrt{\beta_1}`, P, -0.08],
    w1: [T`\bar\alpha_1`, G],
    a1: [T`\alpha_1`, G],
    b1: [T`\beta_1`, P],
    sigt: [T`\sigma_t^2`, L],
    fac: [T`\frac{1}{2\sigma_t^2}`, L]
  })
}
function terminal(t) {
  const enter = E(t, 444.14, 447.8),
    a = E(t, 460.64, 465.91),
    b = E(t, 498.24, 502.84)
  const e = 1 - E(enter, 0, 0.46)
  eq(sy.p, 960, 142, 68, 1, -1, 0, e)
  eq(sy.q, 960, 312, 68, 1, -1, 0, e)
  eq(sy.loss, 960, 596 + 94 * enter, 74 - 12 * enter, 1, -1, 0, 1 - a)
  const d = eq('LT eq kl left qT div pT right', 960, 219 - 92 * a, 72, t, 445.96, 448.64, 1 - b)
  const r = 1 - a + b
  const rec = eq('evq lsq log ptail rsq', 960, 434 - 242 * b, 74, t, 446.42, 449.5, r)
  if (r) callout(t, rec)
  under(d[0], t, 450.02, 454.57, C)
  under(bounds(d, 2, 7), t, 459.58, 465.77, C)
  scope(1 - E(b, 0.15, 0.6), () => {
    const v = eq('infinity', 960, 305, 65, t, 465.76, 469.51, 1 - E(b, 0, 0.22))
    const p = eq('pT eq normal', 1404, 729, 70, t, 469.32, 476.71)
    const q = eq('qT lim normal', 505, 729, 70, t, 479.49, 484.61)
    const r = E(t, 471.34, 476.14),
      s = E(t, 480.5, 488.81)
    for (const x of [1404, 505]) {
      const u = x > 960 ? r : E(t, 478.7, 480.33)
      line(x - 341, 593, x - 341 + 682 * u, 593, M, 3, u)
    }
    surface(1404, 593, 328, 202, null, t, 471.71, 476.78, Y)
    surface(505 - 116 * (1 - s), 593, 241 + 87 * s, (202 * 328) / (241 + 87 * s), null, t, 478.72, 481.1, C)
    const z = E(t, 488.66, 491.23)
    scope(z, () => {
      surface(1404, 593, 328, 202, null, t, -3, -1, C, 0.6)
      surface(505, 593, 328, 202, null, t, -3, -1, Y, 0.5)
    })
    under(d[4], t, 487.13, 491.42, C)
    under(d[6], t, 487.13, 491.42, Y)
    const h = eq('LT lim zero', 960, 472, 61, t, 491.94, 494.87)
    under(h[1], t, 494.74, 498.32, C)
  })
}
const last = 'evq lsq log ptail rsq'
function callout(t, m) {
  const p = bounds(m)
  const v = 1 - E(t, 548.65, 552.49)
  const u = p.x + p.w / 2 + 38
  follow(t, [u + 117, p.y], [u, p.y], 499.73, 501.54, R, 0, v)
  put('oral', u + 196, p.y, 68, t, 501.65, 503.94, v)
}
const markov = 'ptail eq pc'
const kernel = 'pc eq nrm left mth1 sep s1 right'
function first(t) {
  const z = E(t, 534.56, 536.55),
    k = E(t, 571.95, 576.07),
    r = E(t, 604.5, 609.86)
  const base = eq(last, 960, 192 - 48 * z, 74 - 7 * z, 1, -1, 0, 1 - E(r, 0, 0.45))
  callout(t, base)
  const a = eq(sy.loss, 960, 532, 68, t, 505.45, 511.42, 1 - z)
  under(base[3], t, 511.81, 518.42, Y)
  under(bounds(a, 6, 8), t, 514.17, 521.74, Y)
  under(a[0], t, 530.96, 534.31, P)
  const m = row(markov, 960, 363 - 52 * k, 81 - 10 * k)
  const d = E(t, 546.41, 552.74)
  move(base[3], m[0], d, 34, E(d, 0.25, 0.62) * (1 - E(r, 0, 0.45)))
  render(m.slice(1), t, 553.21, 559.81, 1 - E(r, 0, 0.45))
  per(t, 536.29, 575.82, () => {
    const u = E(t, 560.82, 565.32),
      b = E(t, 537.84, 542.73)
    const pos = [266, 721, 1164, 1408, 1658]
    for (const [i, x] of pos.entries()) {
      const show = b * (i > 1 ? 1 - 0.78 * u : 1)
      if (i !== 3) tile(x, 644, 179, [1, 0.987, 0.936, 0, 0][i], 0, show, i)
      put(['x0', 'x1', 'x2', 'dots', 'xT'][i], x, i === 3 ? 644 : 782, 58, t, -2, -1, show)
      if (i > 0) {
        const left = pos[i - 1] + (i === 4 ? 69 : 107),
          right = x - (i === 3 ? 69 : 107)
        arrow(right, 644, left, 644, i === 1 ? Y : M, 4.2, show, 17)
      }
    }
    mark({ x: 721, y: 669, w: 207, h: 265 }, t, 562.37, 570.79, Y, 25)
  })
  const xx = row(kernel, 960, 586 - 441 * r, 74 - 9 * r)
  const p = E(t, 576.71, 581.56)
  move(m[2], xx[0], p, 41, p)
  render(xx.slice(1, 4), t, 589.07, 593.92)
  item(xx[4], t, 593.14, 596.37)
  item(xx[5], t, 596.15, 596.78)
  render(xx.slice(6), t, 596.76, 600.17)
  under(xx[6], t, 600.31, 604.58, L)
}
const expn = 'pc eq den e bigl sub mul1 norm x0 sub mth1 sq bigr'
const logn = 'sub log pc eq mul1 norm x0 sub mth1 sq plus ct'
const l0 = 'L0 eq mul1 evq norm x0 sub mth1 sq plus ct'
const m0 = 'L0 eq mul1 evq norm m1 sub mth1 sq plus ct'
function density(t) {
  const v = E(t, 654.53, 658.13),
    z = E(t, 688.38, 693.39)
  if (t >= 609.86) eq(kernel, 960, 145, 65, 1, -1, 0, 1 - E(v, 0, 0.27))
  const a = eq(expn, 960, 389, 65, t, 609.63, 619.32, 1 - E(v, 0, 0.27))
  const b = row(logn, 960, 677, 65),
    q = row(l0, 960, 215, 68)
  if (t < 654.53) {
    under(a[3], t, 619.18, 623.26, Y)
    render(b.slice(0, 4), t, 625.17, 630.52)
    const d = E(t, 630.89, 635.18)
    move(a[6], b[4], d, 45, E(d, 0.31, 0.7))
    const g = E(t, 635.39, 643.23)
    for (let i = 0; i < 5; i++) move(a[7 + i], b[5 + i], g, 57, E(g, 0.24, 0.56))
    render(b.slice(10), t, 643.9, 647.73)
    under(a[2], t, 647.12, 650.99, L)
    under(b[11], t, 651.08, 653.82, L)
    return
  }
  if (t < 658.13) {
    for (const [i, j] of [
      [3, 1],
      [4, 2],
      [5, 4],
      [6, 5],
      [7, 6],
      [8, 7],
      [9, 8],
      [10, 9],
      [11, 10]
    ])
      move(b[i], q[j], v)
    render(b.slice(0, 3), 1, -2, -1, 1 - E(v, 0, 0.38))
    item(q[0], v, 0.51, 1)
    item(q[3], t, 657.63, 658.13)
    return
  }
  const v1 = 1 - E(t, 670.11, 673.09)
  eq('ll1 unity', 960, 500, 77, t, 658.37, 665.31, v1)
  under(q[5], t, 658.24, 666.89, G)
  const f = row('m1 eq x0', 960, 491 + 114 * z, 92)
  item(f[2], t, 672.9, 674.71)
  item(f[1], t, 674.84, 678.3)
  item(f[0], t, 678.46, 684.77)
  const g = row(m0, 960, 215, 68)
  if (t < 688.38) render(q)
  else {
    q.forEach((p, i) => {
      if (i !== 5) move(p, g[i], E(z, 0, 0.75))
    })
    item(q[5], 1, -2, -1, 1 - E(z, 0, 0.39))
    move(f[0], g[5], z, 36, E(z, 0.34, 0.59))
  }
  under(bounds(g, 5, 7), t, 694.15, 704.73, G)
  under(g[10], t, 704.02, 706.91, L)
}
const xb = 'x0 eq inv1 bigl x1 sub v1 no1 bigr'
const result = 'm1 eq inv bigl x1 sub rootb no1 bigr'
const unified = 'LL eq evq lsq fac norm mt sub mu sq rsq plus ct'
function merge(t) {
  const s = E(t, 706.63, 710.51),
    a = E(t, 723.07, 727.96),
    h = E(t, 764.25, 768.71)
  const g = eq(m0, 960, 215 - 83 * s, 68 - 6 * s, 1, -1, 0, 1 - E(a, 0, 0.5))
  const p = eq(sy.loss, 960, 599, 64, t, 707.36, 710.57, 1 - a)
  eq('m1 eq x0', 960, 605 - 237 * E(s, 0, 0.665) - 230 * a, 92 - 13 * s, 1, -1, 0, 1 - h)
  under(g[5], t, 712.65, 719.71, C)
  under(p[6], t, 713.1, 720.58, C)
  if (t < 723) return

  sequence(
    xb,
    960,
    414,
    83,
    t,
    [729.06, 730.22, [741.19, 745.66], 733.53, 733.87, 734.72, [735.26, 739.33], [739.43, 741.45], 741.64],
    1 - E(h, 0, 0.23)
  )
  const r = E(t, 759.06, 763.1),
    j = E(t, 829.65, 833.46)
  const k = sequence(
    result,
    960,
    690 - 440 * h,
    74,
    t,
    [746.02, 746.51, [754.21, 758.92], 747.08, 747.82, 748.76, [749.05, 751.94], 752.4, 753.59],
    1 - E(j, 0, 0.33)
  )
  under(k[0], t, 759.71, 763.73, C)
  under(k[6], t, 764.02, 768.03, P)
  const v = sequence(sy.post, 960, 575 - 387 * j, 74, t, [
    [769.48, 779.43],
    799.75,
    [800.32, 804.17],
    804.17,
    804.42,
    805.65,
    [806.29, 812.04],
    [819.07, 821.1],
    820.93
  ])
  put('tmp', v[7].x, v[7].y, 64, t, 812.08, 813.52, 1 - E(t, 816.29, 817.24))
  eq('qpost', 960, 451, 67, t, 780.66, 784.32, 1 - E(t, 797, 799.19))
  put('T1', 210, 250, 52, t, 770.53, 772.32, 1 - E(j, 0, 0.33))
  put('T2', 210, 575 - 387 * j, 52, t, 770.86, 773.28, 1 - E(j, 0, 0.33))
  frame(bounds(v, 2, 8), t, 821.47, 825.98, C, 16)
  frame(bounds(k, 2, 8), t, 825.21, 829.48, G, 16)
  const loss = eq(unified, 960, 463, 70, t, 833.48, 839.62)
  const g1 = eq('T1 sep sigt eq s1sq', 562, 727, 61, t, 842.46, 845.54)
  frame(bounds(g1), t, 847.33, 851.8, R, 16)
  const g2 = eq('T2 sep sigt eq ab', 1357, 727, 61, t, 845.65, 848.71)
  frame(bounds(g2), t, 848.43, 851.8, R, 16)
  under(loss[4], t, 858.24, 865.91, L)
  under(bounds(loss, 6, 8), t, 865.33, 869.9, Y)
}
function draw(t) {
  if (t < 502.84) terminal(t)
  else if (t < 609.86) first(t)
  if (t >= 609.63 && t < 706.63) density(t)
  if (t >= 706.63) merge(t)
}
module.exports = { init, draw }
